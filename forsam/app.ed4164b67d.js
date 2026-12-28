var Tc=0,jo=1,Ac=2;var Qs=1,Ec=2,ps=3,xi=0,Qt=1,Ct=2,Bn=0,ms=1,Ko=2,Qo=3,el=4,gs=5;var Rn=100,Cc=101,Rc=102,Ic=103,Pc=104,Lc=200,Fi=201,Dc=202,Nc=203,tl=204,ea=205,Uc=206,Fc=207,Oc=208,kc=209,Bc=210,zc=211,Vc=212,Gc=213,Hc=214,Wa=0,qa=1,Xa=2,os=3,Ya=4,$a=5,ls=6,Ja=7,nl=0,Wc=1,qc=2,In=0,il=1,sl=2,al=3,rl=4,ol=5,ll=6,cl=7;var hl=300,yi=301,Oi=302,yr=303,_r=304,ta=306,ci=1e3,yn=1001,Za=1002,Dt=1003,Xc=1004;var na=1005;var _t=1006,br=1007;var Sn=1008;var en=1009,ul=1010,dl=1011,_i=1012,Mr=1013,Pn=1014,un=1015,dn=1016,Sr=1017,wr=1018,vs=1020,fl=35902,pl=35899,ml=1021,gl=1022,Yt=1023,_n=1026,bi=1027,ki=1028,Tr=1029,Mi=1030,Ar=1031;var Er=1033,ia=33776,sa=33777,aa=33778,ra=33779,Cr=35840,Rr=35841,Ir=35842,Pr=35843,Lr=36196,Dr=37492,Nr=37496,Ur=37488,Fr=37489,oa=37490,Or=37491,kr=37808,Br=37809,zr=37810,Vr=37811,Gr=37812,Hr=37813,Wr=37814,qr=37815,Xr=37816,Yr=37817,$r=37818,Jr=37819,Zr=37820,jr=37821,Kr=36492,Qr=36494,eo=36495,to=36283,no=36284,la=36285,io=36286;var Ls=2300,ja=2301,Ga=2302,Go=2303,Ho=2400,Wo=2401,qo=2402;var Yc=3200;var vl=0,$c=1,Ln="",cn="srgb",Ii="srgb-linear",Ds="linear",pt="srgb";var Ha=7680;var Jc=519,Zc=512,jc=513,Kc=514,xs=515,Qc=516,eh=517,so=518,th=519,ca=35044,xl=35048;var Pt="300 es",Cn=2e3,Ns=2001;function zu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nh(){let i=Us("canvas");return i.style.display="block",i}var ic={},cs=null;function Fs(...i){let e="THREE."+i.shift();cs?cs("log",e,...i):console.log(e,...i)}function ih(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=ih(i);let e="THREE."+i.shift();if(cs)cs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=ih(i);let e="THREE."+i.shift();if(cs)cs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ri(...i){let e=i.join(" ");e in ic||(ic[e]=!0,Je(...i))}function sh(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var ah={[Wa]:qa,[Xa]:ls,[Ya]:Ja,[os]:$a,[qa]:Wa,[ls]:Xa,[Ja]:Ya,[$a]:os},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _o=Math.PI/180,Ka=180/Math.PI;function li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Gu(i,e){return(i%e+e)%e}function bo(i,e,t){return(1-t)*i+t*e}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var nt=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],d=n[s+2],p=n[s+3],h=a[r+0],u=a[r+1],M=a[r+2],L=a[r+3];if(p!==L||l!==h||c!==u||d!==M){let _=l*h+c*u+d*M+p*L;_<0&&(h=-h,u=-u,M=-M,L=-L,_=-_);let v=1-o;if(_<.9995){let $=Math.acos(_),j=Math.sin($);v=Math.sin(v*$)/j,o=Math.sin(o*$)/j,l=l*v+h*o,c=c*v+u*o,d=d*v+M*o,p=p*v+L*o}else{l=l*v+h*o,c=c*v+u*o,d=d*v+M*o,p=p*v+L*o;let $=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=$,c*=$,d*=$,p*=$}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],p=a[r],h=a[r+1],u=a[r+2],M=a[r+3];return e[t]=o*M+d*p+l*u-c*h,e[t+1]=l*M+d*h+c*p-o*u,e[t+2]=c*M+d*u+o*h-l*p,e[t+3]=d*M-o*p-l*h-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),p=o(a/2),h=l(n/2),u=l(s/2),M=l(a/2);switch(r){case"XYZ":this._x=h*d*p+c*u*M,this._y=c*u*p-h*d*M,this._z=c*d*M+h*u*p,this._w=c*d*p-h*u*M;break;case"YXZ":this._x=h*d*p+c*u*M,this._y=c*u*p-h*d*M,this._z=c*d*M-h*u*p,this._w=c*d*p+h*u*M;break;case"ZXY":this._x=h*d*p-c*u*M,this._y=c*u*p+h*d*M,this._z=c*d*M+h*u*p,this._w=c*d*p-h*u*M;break;case"ZYX":this._x=h*d*p-c*u*M,this._y=c*u*p+h*d*M,this._z=c*d*M-h*u*p,this._w=c*d*p+h*u*M;break;case"YZX":this._x=h*d*p+c*u*M,this._y=c*u*p+h*d*M,this._z=c*d*M-h*u*p,this._w=c*d*p-h*u*M;break;case"XZY":this._x=h*d*p-c*u*M,this._y=c*u*p-h*d*M,this._z=c*d*M+h*u*p,this._w=c*d*p+h*u*M;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],d=t[6],p=t[10],h=n+o+p;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-l)*u,this._y=(a-c)*u,this._z=(r-s)*u}else if(n>o&&n>p){let u=2*Math.sqrt(1+n-o-p);this._w=(d-l)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(a+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-n-p);this._w=(a-c)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(l+d)/u}else{let u=2*Math.sqrt(1+p-n-o);this._w=(r-s)/u,this._x=(a+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-s*o,this._w=r*d-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},de=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),d=2*(o*t-a*s),p=2*(a*n-r*t);return this.x=t+l*c+r*p-o*d,this.y=n+l*d+o*c-a*p,this.z=s+l*p+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mo=new de,sc=new bn,je=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],p=n[7],h=n[2],u=n[5],M=n[8],L=s[0],_=s[3],v=s[6],$=s[1],j=s[4],C=s[7],H=s[2],y=s[5],P=s[8];return a[0]=r*L+o*$+l*H,a[3]=r*_+o*j+l*y,a[6]=r*v+o*C+l*P,a[1]=c*L+d*$+p*H,a[4]=c*_+d*j+p*y,a[7]=c*v+d*C+p*P,a[2]=h*L+u*$+M*H,a[5]=h*_+u*j+M*y,a[8]=h*v+u*C+M*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-n*a*d+n*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=d*r-o*c,h=o*l-d*a,u=c*a-r*l,M=t*p+n*h+s*u;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/M;return e[0]=p*L,e[1]=(s*c-d*n)*L,e[2]=(o*n-s*r)*L,e[3]=h*L,e[4]=(d*t-s*l)*L,e[5]=(s*a-o*t)*L,e[6]=u*L,e[7]=(n*l-c*t)*L,e[8]=(r*t-n*a)*L,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(e,t)),this}rotate(e){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},So=new je,ac=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hu(){let i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===pt&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Ri("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Ri("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:e,whitePoint:n,transfer:Ds,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var at=Hu();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yi,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yi===void 0&&(Yi=Us("canvas")),Yi.width=e.width,Yi.height=e.height;let s=Yi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Zn(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wu=0,hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(wo(s[r].image)):a.push(wo(s[r]))}else a=wo(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var qu=0,To=new de,qt=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,s=yn,a=_t,r=Sn,o=Yt,l=en,c=i.DEFAULT_ANISOTROPY,d=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=li(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case Za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case Za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=hl;qt.DEFAULT_ANISOTROPY=1;var dt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,l=e.elements,c=l[0],d=l[4],p=l[8],h=l[1],u=l[5],M=l[9],L=l[2],_=l[6],v=l[10];if(Math.abs(d-h)<.01&&Math.abs(p-L)<.01&&Math.abs(M-_)<.01){if(Math.abs(d+h)<.1&&Math.abs(p+L)<.1&&Math.abs(M+_)<.1&&Math.abs(c+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let j=(c+1)/2,C=(u+1)/2,H=(v+1)/2,y=(d+h)/4,P=(p+L)/4,f=(M+_)/4;return j>C&&j>H?j<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(j),s=y/n,a=P/n):C>H?C<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(C),n=y/s,a=f/s):H<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(H),n=P/a,s=f/a),this.set(n,s,a,t),this}let $=Math.sqrt((_-M)*(_-M)+(p-L)*(p-L)+(h-d)*(h-d));return Math.abs($)<.001&&($=1),this.x=(_-M)/$,this.y=(p-L)/$,this.z=(h-d)/$,this.w=Math.acos((c+u+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},er=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},a=new qt(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tr=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,a,r,o,l,c,d,p,h,u,M,L,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,d,p,h,u,M,L,_)}set(e,t,n,s,a,r,o,l,c,d,p,h,u,M,L,_){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=a,v[5]=r,v[9]=o,v[13]=l,v[2]=c,v[6]=d,v[10]=p,v[14]=h,v[3]=u,v[7]=M,v[11]=L,v[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),a=1/$i.setFromMatrixColumn(e,1).length(),r=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let h=r*d,u=r*p,M=o*d,L=o*p;t[0]=l*d,t[4]=-l*p,t[8]=c,t[1]=u+M*c,t[5]=h-L*c,t[9]=-o*l,t[2]=L-h*c,t[6]=M+u*c,t[10]=r*l}else if(e.order==="YXZ"){let h=l*d,u=l*p,M=c*d,L=c*p;t[0]=h+L*o,t[4]=M*o-u,t[8]=r*c,t[1]=r*p,t[5]=r*d,t[9]=-o,t[2]=u*o-M,t[6]=L+h*o,t[10]=r*l}else if(e.order==="ZXY"){let h=l*d,u=l*p,M=c*d,L=c*p;t[0]=h-L*o,t[4]=-r*p,t[8]=M+u*o,t[1]=u+M*o,t[5]=r*d,t[9]=L-h*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let h=r*d,u=r*p,M=o*d,L=o*p;t[0]=l*d,t[4]=M*c-u,t[8]=h*c+L,t[1]=l*p,t[5]=L*c+h,t[9]=u*c-M,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let h=r*l,u=r*c,M=o*l,L=o*c;t[0]=l*d,t[4]=L-h*p,t[8]=M*p+u,t[1]=p,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=u*p+M,t[10]=h-L*p}else if(e.order==="XZY"){let h=r*l,u=r*c,M=o*l,L=o*c;t[0]=l*d,t[4]=-p,t[8]=c*d,t[1]=h*p+L,t[5]=r*d,t[9]=u*p-M,t[2]=M*p-u,t[6]=o*d,t[10]=L*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xu,e,Yu)}lookAt(e,t,n){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ni.crossVectors(n,on),ni.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ni.crossVectors(n,on)),ni.normalize(),ba.crossVectors(on,ni),s[0]=ni.x,s[4]=ba.x,s[8]=on.x,s[1]=ni.y,s[5]=ba.y,s[9]=on.y,s[2]=ni.z,s[6]=ba.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],p=n[5],h=n[9],u=n[13],M=n[2],L=n[6],_=n[10],v=n[14],$=n[3],j=n[7],C=n[11],H=n[15],y=s[0],P=s[4],f=s[8],w=s[12],O=s[1],X=s[5],te=s[9],R=s[13],N=s[2],m=s[6],g=s[10],x=s[14],A=s[3],E=s[7],F=s[11],D=s[15];return a[0]=r*y+o*O+l*N+c*A,a[4]=r*P+o*X+l*m+c*E,a[8]=r*f+o*te+l*g+c*F,a[12]=r*w+o*R+l*x+c*D,a[1]=d*y+p*O+h*N+u*A,a[5]=d*P+p*X+h*m+u*E,a[9]=d*f+p*te+h*g+u*F,a[13]=d*w+p*R+h*x+u*D,a[2]=M*y+L*O+_*N+v*A,a[6]=M*P+L*X+_*m+v*E,a[10]=M*f+L*te+_*g+v*F,a[14]=M*w+L*R+_*x+v*D,a[3]=$*y+j*O+C*N+H*A,a[7]=$*P+j*X+C*m+H*E,a[11]=$*f+j*te+C*g+H*F,a[15]=$*w+j*R+C*x+H*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],p=e[6],h=e[10],u=e[14],M=e[3],L=e[7],_=e[11],v=e[15],$=l*u-c*h,j=o*u-c*p,C=o*h-l*p,H=r*u-c*d,y=r*h-l*d,P=r*p-o*d;return t*(L*$-_*j+v*C)-n*(M*$-_*H+v*y)+s*(M*j-L*H+v*P)-a*(M*C-L*y+_*P)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(r*d-o*c)-n*(a*d-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=e[9],h=e[10],u=e[11],M=e[12],L=e[13],_=e[14],v=e[15],$=t*o-n*r,j=t*l-s*r,C=t*c-a*r,H=n*l-s*o,y=n*c-a*o,P=s*c-a*l,f=d*L-p*M,w=d*_-h*M,O=d*v-u*M,X=p*_-h*L,te=p*v-u*L,R=h*v-u*_,N=$*R-j*te+C*X+H*O-y*w+P*f;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let m=1/N;return e[0]=(o*R-l*te+c*X)*m,e[1]=(s*te-n*R-a*X)*m,e[2]=(L*P-_*y+v*H)*m,e[3]=(h*y-p*P-u*H)*m,e[4]=(l*O-r*R-c*w)*m,e[5]=(t*R-s*O+a*w)*m,e[6]=(_*C-M*P-v*j)*m,e[7]=(d*P-h*C+u*j)*m,e[8]=(r*te-o*O+c*f)*m,e[9]=(n*O-t*te-a*f)*m,e[10]=(M*y-L*C+v*$)*m,e[11]=(p*C-d*y-u*$)*m,e[12]=(o*w-r*X-l*f)*m,e[13]=(t*X-n*w+s*f)*m,e[14]=(L*j-M*H-_*$)*m,e[15]=(d*H-p*j+h*$)*m,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,d=r+r,p=o+o,h=a*c,u=a*d,M=a*p,L=r*d,_=r*p,v=o*p,$=l*c,j=l*d,C=l*p,H=n.x,y=n.y,P=n.z;return s[0]=(1-(L+v))*H,s[1]=(u+C)*H,s[2]=(M-j)*H,s[3]=0,s[4]=(u-C)*y,s[5]=(1-(h+v))*y,s[6]=(_+$)*y,s[7]=0,s[8]=(M+j)*P,s[9]=(_-$)*P,s[10]=(1-(h+L))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=$i.set(s[0],s[1],s[2]).length(),o=$i.set(s[4],s[5],s[6]).length(),l=$i.set(s[8],s[9],s[10]).length();a<0&&(r=-r),wn.copy(this);let c=1/r,d=1/o,p=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=d,wn.elements[5]*=d,wn.elements[6]*=d,wn.elements[8]*=p,wn.elements[9]*=p,wn.elements[10]*=p,t.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=Cn,l=!1){let c=this.elements,d=2*a/(t-e),p=2*a/(n-s),h=(t+e)/(t-e),u=(n+s)/(n-s),M,L;if(l)M=a/(r-a),L=r*a/(r-a);else if(o===Cn)M=-(r+a)/(r-a),L=-2*r*a/(r-a);else if(o===Ns)M=-r/(r-a),L=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=M,c[14]=L,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=Cn,l=!1){let c=this.elements,d=2/(t-e),p=2/(n-s),h=-(t+e)/(t-e),u=-(n+s)/(n-s),M,L;if(l)M=1/(r-a),L=r/(r-a);else if(o===Cn)M=-2/(r-a),L=-(r+a)/(r-a);else if(o===Ns)M=-1/(r-a),L=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=M,c[14]=L,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$i=new de,wn=new mt,Xu=new de(0,0,0),Yu=new de(1,1,1),ni=new de,ba=new de,on=new de,oc=new mt,lc=new bn,hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],h=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-rt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-rt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$u=0,cc=new de,Ji=new bn,Wn=new mt,Ma=new de,Es=new de,Ju=new de,Zu=new bn,hc=new de(1,0,0),uc=new de(0,1,0),dc=new de(0,0,1),fc={type:"added"},ju={type:"removed"},Zi={type:"childadded",child:null},Ao={type:"childremoved",child:null},Mn=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new de,t=new hi,n=new bn,s=new de(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new je}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(hc,e)}rotateY(e){return this.rotateOnAxis(uc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return cc.copy(e).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hc,e)}translateY(e){return this.translateOnAxis(uc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Es,Ma,this.up):Wn.lookAt(Ma,Es,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Wn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ju),Ao.child=e,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),p=r(e.shapes),h=r(e.skeletons),u=r(e.animations),M=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),M.length>0&&(n.nodes=M)}return n.object=s,n;function r(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new de(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ku={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new de,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new de),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new de,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new de,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let L of e.hand.values()){let _=t.getJointPose(L,n),v=this._getHandJoint(c,L);_!==null&&(v.matrix.fromArray(_.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=_.radius),v.visible=_!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=d.position.distanceTo(p.position),u=.02,M=.005;c.inputState.pinching&&h>u+M?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=u-M&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ku)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Eo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Gu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Eo(r,a,e+1/3),this.g=Eo(r,a,e),this.b=Eo(r,a,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(a){a!==void 0&&parseFloat(a)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return at.workingToColorSpace(Ht.copy(this),e),Math.round(rt(Ht.r*255,0,255))*65536+Math.round(rt(Ht.g*255,0,255))*256+Math.round(rt(Ht.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,a=Ht.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,c,d=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=d<=.5?p/(r+o):p/(2-r-o),r){case n:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-n)/p+2;break;case a:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=cn){at.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(Sa);let n=bo(ii.h,Sa.h,t),s=bo(ii.s,Sa.s,t),a=bo(ii.l,Sa.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new ct;ct.NAMES=rh;var Pi=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tn=new de,qn=new de,Co=new de,Xn=new de,ji=new de,Ki=new de,pc=new de,Ro=new de,Io=new de,Po=new de,Lo=new dt,Do=new dt,No=new dt,oi=class i{constructor(e=new de,t=new de,n=new de){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Tn.subVectors(s,t),qn.subVectors(n,t),Co.subVectors(e,t);let r=Tn.dot(Tn),o=Tn.dot(qn),l=Tn.dot(Co),c=qn.dot(qn),d=qn.dot(Co),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let h=1/p,u=(c*l-o*d)*h,M=(r*d-o*l)*h;return a.set(1-u-M,M,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Xn.x),l.addScaledVector(r,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Lo.setScalar(0),Do.setScalar(0),No.setScalar(0),Lo.fromBufferAttribute(e,t),Do.fromBufferAttribute(e,n),No.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Lo,a.x),r.addScaledVector(Do,a.y),r.addScaledVector(No,a.z),r}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),qn.subVectors(e,t),Tn.cross(qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Tn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;ji.subVectors(s,n),Ki.subVectors(a,n),Ro.subVectors(e,n);let l=ji.dot(Ro),c=Ki.dot(Ro);if(l<=0&&c<=0)return t.copy(n);Io.subVectors(e,s);let d=ji.dot(Io),p=Ki.dot(Io);if(d>=0&&p<=d)return t.copy(s);let h=l*p-d*c;if(h<=0&&l>=0&&d<=0)return r=l/(l-d),t.copy(n).addScaledVector(ji,r);Po.subVectors(e,a);let u=ji.dot(Po),M=Ki.dot(Po);if(M>=0&&u<=M)return t.copy(a);let L=u*c-l*M;if(L<=0&&c>=0&&M<=0)return o=c/(c-M),t.copy(n).addScaledVector(Ki,o);let _=d*M-u*p;if(_<=0&&p-d>=0&&u-M>=0)return pc.subVectors(a,s),o=(p-d)/(p-d+(u-M)),t.copy(s).addScaledVector(pc,o);let v=1/(_+L+h);return r=L*v,o=h*v,t.copy(n).addScaledVector(ji,r).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new de(1/0,1/0,1/0),t=new de(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,An):An.fromBufferAttribute(a,r),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),Ta.subVectors(this.max,Cs),Qi.subVectors(e.a,Cs),es.subVectors(e.b,Cs),ts.subVectors(e.c,Cs),si.subVectors(es,Qi),ai.subVectors(ts,es),Ti.subVectors(Qi,ts);let t=[0,-si.z,si.y,0,-ai.z,ai.y,0,-Ti.z,Ti.y,si.z,0,-si.x,ai.z,0,-ai.x,Ti.z,0,-Ti.x,-si.y,si.x,0,-ai.y,ai.x,0,-Ti.y,Ti.x,0];return!Uo(t,Qi,es,ts,Ta)||(t=[1,0,0,0,1,0,0,0,1],!Uo(t,Qi,es,ts,Ta))?!1:(Aa.crossVectors(si,ai),t=[Aa.x,Aa.y,Aa.z],Uo(t,Qi,es,ts,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new de,new de,new de,new de,new de,new de,new de,new de],An=new de,wa=new ui,Qi=new de,es=new de,ts=new de,si=new de,ai=new de,Ti=new de,Cs=new de,Ta=new de,Aa=new de,Ai=new de;function Uo(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ai.fromArray(i,a);let o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),d=n.dot(Ai);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Jn=Qu();function Qu(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,a[l]=c|d}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function ed(i){Math.abs(i)>65504&&Je("DataUtils.toHalfFloat(): Value out of range."),i=rt(i,-65504,65504),Jn.floatView[0]=i;let e=Jn.uint32View[0],t=e>>23&511;return Jn.baseTable[t]+((e&8388607)>>Jn.shiftTable[t])}function td(i){let e=i>>10;return Jn.uint32View[0]=Jn.mantissaTable[Jn.offsetTable[e]+(i&1023)]+Jn.exponentTable[e],Jn.floatView[0]}var Bs=class{static toHalfFloat(e){return ed(e)}static fromHalfFloat(e){return td(e)}},Ut=new de,Ea=new nt,nd=0,Rt=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ca,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),a=yt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var zs=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vs=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},id=new ui,Rs=new de,Fo=new de,On=class{constructor(e=new de,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):id.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Fo)),this.expandByPoint(Rs.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sd=0,xn=new mt,Oo=new Mn,ns=new de,ln=new ui,Is=new ui,Bt=new de,vt=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zu(e)?Vs:zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new je().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Oo.lookAt(e),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new de(-1/0,-1/0,-1/0),new de(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];ln.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new de,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(ln.min,Is.min),ln.expandByPoint(Bt),Bt.addVectors(ln.max,Is.max),ln.expandByPoint(Bt)):(ln.expandByPoint(Is.min),ln.expandByPoint(Is.max))}ln.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Bt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Bt.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(e,c),Bt.add(ns)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[];for(let f=0;f<n.count;f++)o[f]=new de,l[f]=new de;let c=new de,d=new de,p=new de,h=new nt,u=new nt,M=new nt,L=new de,_=new de;function v(f,w,O){c.fromBufferAttribute(n,f),d.fromBufferAttribute(n,w),p.fromBufferAttribute(n,O),h.fromBufferAttribute(a,f),u.fromBufferAttribute(a,w),M.fromBufferAttribute(a,O),d.sub(c),p.sub(c),u.sub(h),M.sub(h);let X=1/(u.x*M.y-M.x*u.y);isFinite(X)&&(L.copy(d).multiplyScalar(M.y).addScaledVector(p,-u.y).multiplyScalar(X),_.copy(p).multiplyScalar(u.x).addScaledVector(d,-M.x).multiplyScalar(X),o[f].add(L),o[w].add(L),o[O].add(L),l[f].add(_),l[w].add(_),l[O].add(_))}let $=this.groups;$.length===0&&($=[{start:0,count:e.count}]);for(let f=0,w=$.length;f<w;++f){let O=$[f],X=O.start,te=O.count;for(let R=X,N=X+te;R<N;R+=3)v(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let j=new de,C=new de,H=new de,y=new de;function P(f){H.fromBufferAttribute(s,f),y.copy(H);let w=o[f];j.copy(w),j.sub(H.multiplyScalar(H.dot(w))).normalize(),C.crossVectors(y,w);let X=C.dot(l[f])<0?-1:1;r.setXYZW(f,j.x,j.y,j.z,X)}for(let f=0,w=$.length;f<w;++f){let O=$[f],X=O.start,te=O.count;for(let R=X,N=X+te;R<N;R+=3)P(e.getX(R+0)),P(e.getX(R+1)),P(e.getX(R+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new de,a=new de,r=new de,o=new de,l=new de,c=new de,d=new de,p=new de;if(e)for(let h=0,u=e.count;h<u;h+=3){let M=e.getX(h+0),L=e.getX(h+1),_=e.getX(h+2);s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,L),r.fromBufferAttribute(t,_),d.subVectors(r,a),p.subVectors(s,a),d.cross(p),o.fromBufferAttribute(n,M),l.fromBufferAttribute(n,L),c.fromBufferAttribute(n,_),o.add(d),l.add(d),c.add(d),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(L,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let h=0,u=t.count;h<u;h+=3)s.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),d.subVectors(r,a),p.subVectors(s,a),d.cross(p),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,p=o.normalized,h=new c.constructor(l.length*d),u=0,M=0;for(let L=0,_=l.length;L<_;L++){o.isInterleavedBufferAttribute?u=l[L]*o.data.stride+o.offset:u=l[L]*d;for(let v=0;v<d;v++)h[M++]=c[u++]}return new Rt(h,d,p)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let d=0,p=c.length;d<p;d++){let h=c[d],u=e(h,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,h=c.length;p<h;p++){let u=c[p];d.push(u.toJSON(e.data))}d.length>0&&(s[l]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let a=e.morphAttributes;for(let c in a){let d=[],p=a[c];for(let h=0,u=p.length;h<u;h++)d.push(p[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,d=r.length;c<d;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ca,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Zt=new de,Kt=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),a=yt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Fs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ko=new de,ad=new de,rd=new je,En=class{constructor(e=new de(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ko.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ko),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rd.getNormalMatrix(e),s=this.coplanarPoint(ko).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},od=0,Li=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=li(),this.name="",this.type="Material",this.blending=ms,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=ea,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $n=new de,Bo=new de,Ca=new de,Ra=new de,nr=class{constructor(e=new de,t=new de(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bo.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),Ra.copy(this.origin).sub(Bo);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Ca),o=Ra.dot(this.direction),l=-Ra.dot(Ca),c=Ra.lengthSq(),d=Math.abs(1-r*r),p,h,u,M;if(d>0)if(p=r*l-o,h=r*o-l,M=a*d,p>=0)if(h>=-M)if(h<=M){let L=1/d;p*=L,h*=L,u=p*(p+r*h+2*o)+h*(r*p+h+2*l)+c}else h=a,p=Math.max(0,-(r*h+o)),u=-p*p+h*(h+2*l)+c;else h=-a,p=Math.max(0,-(r*h+o)),u=-p*p+h*(h+2*l)+c;else h<=-M?(p=Math.max(0,-(-r*a+o)),h=p>0?-a:Math.min(Math.max(-a,-l),a),u=-p*p+h*(h+2*l)+c):h<=M?(p=0,h=Math.min(Math.max(-a,-l),a),u=h*(h+2*l)+c):(p=Math.max(0,-(r*a+o)),h=p>0?a:Math.min(Math.max(-a,-l),a),u=-p*p+h*(h+2*l)+c);else h=r>0?-a:a,p=Math.max(0,-(r*h+o)),u=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Bo).addScaledVector(Ca,h),u}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(a=(e.min.y-h.y)*d,r=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,r=(e.min.y-h.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=e.x-r.x,h=e.y-r.y,u=e.z-r.z,M=t.x-r.x,L=t.y-r.y,_=t.z-r.z,v=n.x-r.x,$=n.y-r.y,j=n.z-r.z,C=Math.abs(l),H=Math.abs(c),y=Math.abs(d),P,f,w,O,X,te,R,N,m,g,x,A;if(C>=H&&C>=y?(w=l,te=p,m=M,A=v,l>=0?(P=c,f=d,O=h,X=u,R=L,N=_,g=$,x=j):(P=d,f=c,O=u,X=h,R=_,N=L,g=j,x=$)):H>=y?(w=c,te=h,m=L,A=$,c>=0?(P=d,f=l,O=u,X=p,R=_,N=M,g=j,x=v):(P=l,f=d,O=p,X=u,R=M,N=_,g=v,x=j)):(w=d,te=u,m=_,A=j,d>=0?(P=l,f=c,O=p,X=h,R=M,N=L,g=v,x=$):(P=c,f=l,O=h,X=p,R=L,N=M,g=$,x=v)),w===0)return null;let E=P/w,F=f/w,D=1/w,S=O-E*te,U=X-F*te,z=R-E*m,J=N-F*m,K=g-E*A,G=x-F*A,k=K*J-G*z,ne=S*G-U*K,ae=z*U-J*S;if(s){if(k<0||ne<0||ae<0)return null}else if((k<0||ne<0||ae<0)&&(k>0||ne>0||ae>0))return null;let b=k+ne+ae;if(b===0)return null;let I=D*(k*te+ne*m+ae*A);return(b>0?I<0:I>0)?null:this.at(I/b,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gs=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mc=new mt,Ei=new nr,Ia=new On,gc=new de,Pa=new de,La=new de,Da=new de,zo=new de,Na=new de,vc=new de,Ua=new de,ht=class extends Mn{constructor(e=new vt,t=new Gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Na.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let d=o[l],p=a[l];d!==0&&(zo.fromBufferAttribute(p,e),r?Na.addScaledVector(zo,d):Na.addScaledVector(zo.sub(t),d))}t.add(Na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(a),Ei.copy(e.ray).recast(e.near),!(Ia.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Ia,gc)===null||Ei.origin.distanceToSquared(gc)>(e.far-e.near)**2))&&(mc.copy(a).invert(),Ei.copy(e.ray).applyMatrix4(mc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,h=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(r))for(let M=0,L=h.length;M<L;M++){let _=h[M],v=r[_.materialIndex],$=Math.max(_.start,u.start),j=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let C=$,H=j;C<H;C+=3){let y=o.getX(C),P=o.getX(C+1),f=o.getX(C+2);s=Fa(this,v,e,n,c,d,p,y,P,f),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let M=Math.max(0,u.start),L=Math.min(o.count,u.start+u.count);for(let _=M,v=L;_<v;_+=3){let $=o.getX(_),j=o.getX(_+1),C=o.getX(_+2);s=Fa(this,r,e,n,c,d,p,$,j,C),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let M=0,L=h.length;M<L;M++){let _=h[M],v=r[_.materialIndex],$=Math.max(_.start,u.start),j=Math.min(l.count,Math.min(_.start+_.count,u.start+u.count));for(let C=$,H=j;C<H;C+=3){let y=C,P=C+1,f=C+2;s=Fa(this,v,e,n,c,d,p,y,P,f),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let M=Math.max(0,u.start),L=Math.min(l.count,u.start+u.count);for(let _=M,v=L;_<v;_+=3){let $=_,j=_+1,C=_+2;s=Fa(this,r,e,n,c,d,p,$,j,C),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function ld(i,e,t,n,s,a,r,o){let l;if(e.side===Qt?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===xi,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,e,t,n,s,a,r,o,l,c){i.getVertexPosition(o,Pa),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);let d=ld(i,e,t,n,Pa,La,Da,vc);if(d){let p=new de;oi.getBarycoord(vc,Pa,La,Da,p),s&&(d.uv=oi.getInterpolatedAttribute(s,o,l,c,p,new nt)),a&&(d.uv1=oi.getInterpolatedAttribute(a,o,l,c,p,new nt)),r&&(d.normal=oi.getInterpolatedAttribute(r,o,l,c,p,new de),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new de,materialIndex:0};oi.getNormal(Pa,La,Da,h.normal),d.face=h,d.barycoord=p}return d}var nn=class extends qt{constructor(e=null,t=1,n=1,s,a,r,o,l,c=Dt,d=Dt,p,h){super(null,r,o,l,c,d,s,a,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ci=new On,cd=new nt(.5,.5),Oa=new de,Ni=class{constructor(e=new En,t=new En,n=new En,s=new En,a=new En,r=new En){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],p=a[5],h=a[6],u=a[7],M=a[8],L=a[9],_=a[10],v=a[11],$=a[12],j=a[13],C=a[14],H=a[15];if(s[0].setComponents(c-r,u-d,v-M,H-$).normalize(),s[1].setComponents(c+r,u+d,v+M,H+$).normalize(),s[2].setComponents(c+o,u+p,v+L,H+j).normalize(),s[3].setComponents(c-o,u-p,v-L,H-j).normalize(),n)s[4].setComponents(l,h,_,C).normalize(),s[5].setComponents(c-l,u-h,v-_,H-C).normalize();else if(s[4].setComponents(c-l,u-h,v-_,H-C).normalize(),t===Cn)s[5].setComponents(c+l,u+h,v+_,H+C).normalize();else if(t===Ns)s[5].setComponents(l,h,_,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);let t=cd.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oa.x=s.normal.x>0?e.max.x:e.min.x,Oa.y=s.normal.y>0?e.max.y:e.min.y,Oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends qt{constructor(e=[],t=yi,n,s,a,r,o,l,c,d){super(e,t,n,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var kn=class extends qt{constructor(e,t,n=Pn,s,a,r,o=Dt,l=Dt,c,d=_n,p=1){if(d!==_n&&d!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,s,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ir=class extends kn{constructor(e,t=Pn,n=yi,s,a,r=Dt,o=Dt,l,c=_n){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,n,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ws=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ds=class i extends vt{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],d=[],p=[],h=0,u=0;M("z","y","x",-1,-1,n,t,e,r,a,0),M("z","y","x",1,-1,n,t,-e,r,a,1),M("x","z","y",1,1,e,n,t,s,r,2),M("x","z","y",1,-1,e,n,-t,s,r,3),M("x","y","z",1,-1,e,t,n,s,a,4),M("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function M(L,_,v,$,j,C,H,y,P,f,w){let O=C/P,X=H/f,te=C/2,R=H/2,N=y/2,m=P+1,g=f+1,x=0,A=0,E=new de;for(let F=0;F<g;F++){let D=F*X-R;for(let S=0;S<m;S++){let U=S*O-te;E[L]=U*$,E[_]=D*j,E[v]=N,c.push(E.x,E.y,E.z),E[L]=0,E[_]=0,E[v]=y>0?1:-1,d.push(E.x,E.y,E.z),p.push(S/P),p.push(1-F/f),x+=1}}for(let F=0;F<f;F++)for(let D=0;D<P;D++){let S=h+D+m*F,U=h+D+m*(F+1),z=h+(D+1)+m*(F+1),J=h+(D+1)+m*F;l.push(S,U,J),l.push(U,z,J),A+=6}o.addGroup(u,A,w),u+=A,h+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,a=oh(i,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(n&&(a=md(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let d=o,p=l;for(let h=t;h<s;h+=t){let u=i[h],M=i[h+1];u<o&&(o=u),M<l&&(l=M),u>d&&(d=u),M>p&&(p=M)}c=Math.max(d-o,p-l),c=c!==0?32767/c:0}return qs(a,r,t,o,l,c,0),r}function oh(i,e,t,n,s){let a;if(s===Ad(i,e,t,n)>0)for(let r=e;r<t;r+=n)a=xc(r/n|0,i[r],i[r+1],a);else for(let r=t-n;r>=e;r-=n)a=xc(r/n|0,i[r],i[r+1],a);return a&&fs(a,a.next)&&(Ys(a),a=a.next),a}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fs(t,t.next)||It(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qs(i,e,t,n,s,a,r){if(!i)return;!r&&a&&_d(i,n,s,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?dd(i,n,s,a):ud(i)){e.push(l.i,i.i,c.i),Ys(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=fd(Ui(i),e),qs(i,e,t,n,s,a,2)):r===2&&pd(i,e,t,n,s,a):qs(Ui(i),e,t,n,s,a,1);break}}}function ud(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,a=t.x,r=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,a,r),p=Math.min(o,l,c),h=Math.max(s,a,r),u=Math.max(o,l,c),M=n.next;for(;M!==e;){if(M.x>=d&&M.x<=h&&M.y>=p&&M.y<=u&&Ps(s,o,a,l,r,c,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function dd(i,e,t,n){let s=i.prev,a=i,r=i.next;if(It(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,d=s.y,p=a.y,h=r.y,u=Math.min(o,l,c),M=Math.min(d,p,h),L=Math.max(o,l,c),_=Math.max(d,p,h),v=Xo(u,M,e,t,n),$=Xo(L,_,e,t,n),j=i.prevZ,C=i.nextZ;for(;j&&j.z>=v&&C&&C.z<=$;){if(j.x>=u&&j.x<=L&&j.y>=M&&j.y<=_&&j!==s&&j!==r&&Ps(o,d,l,p,c,h,j.x,j.y)&&It(j.prev,j,j.next)>=0||(j=j.prevZ,C.x>=u&&C.x<=L&&C.y>=M&&C.y<=_&&C!==s&&C!==r&&Ps(o,d,l,p,c,h,C.x,C.y)&&It(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;j&&j.z>=v;){if(j.x>=u&&j.x<=L&&j.y>=M&&j.y<=_&&j!==s&&j!==r&&Ps(o,d,l,p,c,h,j.x,j.y)&&It(j.prev,j,j.next)>=0)return!1;j=j.prevZ}for(;C&&C.z<=$;){if(C.x>=u&&C.x<=L&&C.y>=M&&C.y<=_&&C!==s&&C!==r&&Ps(o,d,l,p,c,h,C.x,C.y)&&It(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function fd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fs(n,s)&&ch(n,t,t.next,s)&&Xs(n,s)&&Xs(s,n)&&(e.push(n.i,t.i,s.i),Ys(t),Ys(t.next),t=i=s),t=t.next}while(t!==i);return Ui(t)}function pd(i,e,t,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Sd(r,o)){let l=hh(r,o);r=Ui(r,r.next),l=Ui(l,l.next),qs(r,e,t,n,s,a,0),qs(l,e,t,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function md(i,e,t,n){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*n,l=a<r-1?e[a+1]*n:i.length,c=oh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Md(c))}s.sort(gd);for(let a=0;a<s.length;a++)t=vd(s[a],t);return t}function gd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function vd(i,e){let t=xd(i,e);if(!t)return e;let n=hh(t,i);return Ui(n,n.next),Ui(t,t.next)}function xd(i,e){let t=e,n=i.x,s=i.y,a=-1/0,r;if(fs(i,t))return t;do{if(fs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>a&&(a=p,r=t.x<t.next.x?t:t.next,p===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,d=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&lh(s<c?n:a,s,l,c,s<c?a:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);Xs(t,i)&&(p<d||p===d&&(t.x>r.x||t.x===r.x&&yd(r,t)))&&(r=t,d=p)}t=t.next}while(t!==o);return r}function yd(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function _d(i,e,t,n){let s=i;do s.z===0&&(s.z=Xo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bd(s)}function bd(i){let e,t=1;do{let n=i,s;i=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=r}a.nextZ=null,t*=2}while(e>1);return i}function Xo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Md(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lh(i,e,t,n,s,a,r,o){return(s-r)*(e-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(n-o)}function Ps(i,e,t,n,s,a,r,o){return!(i===r&&e===o)&&lh(i,e,t,n,s,a,r,o)}function Sd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wd(i,e)&&(Xs(i,e)&&Xs(e,i)&&Td(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||fs(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fs(i,e){return i.x===e.x&&i.y===e.y}function ch(i,e,t,n){let s=Ba(It(i,e,t)),a=Ba(It(i,e,n)),r=Ba(It(t,n,i)),o=Ba(It(t,n,e));return!!(s!==a&&r!==o||s===0&&ka(i,t,e)||a===0&&ka(i,n,e)||r===0&&ka(t,i,n)||o===0&&ka(t,e,n))}function ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ba(i){return i>0?1:i<0?-1:0}function wd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ch(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xs(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Td(i,e){let t=i,n=!1,s=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hh(i,e){let t=Yo(i.i,i.x,i.y),n=Yo(e.i,e.x,e.y),s=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function xc(i,e,t,n){let s=Yo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ad(i,e,t,n){let s=0;for(let a=e,r=t-n;a<t;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}var $o=class{static triangulate(e,t,n=2){return hd(e,t,n)}},$s=class i{static area(e){let t=e.length,n=0;for(let s=t-1,a=0;a<t;s=a++)n+=e[s].x*e[a].y-e[a].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],a=[];yc(e),_c(n,e);let r=e.length;t.forEach(yc);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,_c(n,t[l]);let o=$o.triangulate(n,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function yc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _c(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Js=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,p=e/o,h=t/l,u=[],M=[],L=[],_=[];for(let v=0;v<d;v++){let $=v*h-r;for(let j=0;j<c;j++){let C=j*p-a;M.push(C,-$,0),L.push(0,0,1),_.push(j/o),_.push(1-v/l)}}for(let v=0;v<l;v++)for(let $=0;$<o;$++){let j=$+c*v,C=$+c*(v+1),H=$+1+c*(v+1),y=$+1+c*v;u.push(j,C,y),u.push(C,H,y)}this.setIndex(u),this.setAttribute("position",new gt(M,3)),this.setAttribute("normal",new gt(L,3)),this.setAttribute("uv",new gt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Bi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bc(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bc(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=Bi(i[t]);for(let s in n)e[s]=n[s]}return e}function bc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ed(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var uh={clone:Bi,merge:$t},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bi(e.uniforms),this.uniformsGroups=Ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new de().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sr=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ar=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rr=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},or=class extends fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Wo:a=e,o=2*t-n;break;case qo:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wo:r=e,l=2*n-t;break;case qo:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*d,this._offsetNext=r*d}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,u=this._weightNext,M=(n-t)/(s-t),L=M*M,_=L*M,v=-h*_+2*h*L-h*M,$=(1+h)*_+(-1.5-2*h)*L+(-.5+h)*M+1,j=(-1-u)*_+(1.5+u)*L+.5*M,C=u*_-u*L;for(let H=0;H!==o;++H)a[H]=v*r[d+H]+$*r[c+H]+j*r[l+H]+C*r[p+H];return a}},lr=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),p=1-d;for(let h=0;h!==o;++h)a[h]=r[c+h]*p+r[l+h]*d;return a}},cr=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hr=class extends fi{interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let M=(n-t)/(s-t),L=1-M;for(let _=0;_!==o;++_)a[_]=r[c+_]*L+r[l+_]*M;return a}let h=o*2,u=e-1;for(let M=0;M!==o;++M){let L=r[c+M],_=r[l+M],v=u*h+M*2,$=p[v],j=p[v+1],C=e*h+M*2,H=d[C],y=d[C+1],P=Pd(n,t,$,H,s);a[M]=dh(P,L,j,y,_)}return a}};function dh(i,e,t,n,s){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function Id(i,e,t,n,s){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function Pd(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){let o=dh(a,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Id(a,e,t,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Vo(e.settings)&&(n.settings={inTangents:is(e.settings.inTangents,Array),outTangents:is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new or(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case Go:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return Go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Vo(this.settings)&&(Mc(this.settings.inTangents,e),Mc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Vu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,h=p-n,u=p+n;for(let M=0;M!==n;++M){let L=t[p+M];if(L!==t[h+M]||L!==t[u+M]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*n,h=r*n;for(let u=0;u!==n;++u)t[h+u]=t[p+u]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Vo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=ja;var pi=class extends hn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Ls;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};ur.prototype.ValueTypeName="color";var dr=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};dr.prototype.ValueTypeName="number";var fr=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)bn.slerpFlat(a,0,r,c-o,r,c,l);return a}},Zs=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fr(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends hn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Ls;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};pr.prototype.ValueTypeName="vector";var mr=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,h=c.length;p<h;p+=2){let u=c[p],M=c[p+1];if(u.global&&(u.lastIndex=0),u.test(d))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fh=new mr,gr=class{constructor(e){this.manager=e!==void 0?e:fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=new de,Va=new bn,Nn=new de,js=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Va,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Va,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(za,Va,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Va,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ri=new de,Sc=new nt,wc=new nt,Wt=class extends js{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Sc,wc),t.subVectors(wc,Sc)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gi=class extends js{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var vi=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ss=-90,as=1,vr=class extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(ss,as,e,t);s.layers=this.layers,this.add(s);let a=new Wt(ss,as,e,t);a.layers=this.layers,this.add(a);let r=new Wt(ss,as,e,t);r.layers=this.layers,this.add(r);let o=new Wt(ss,as,e,t);o.layers=this.layers,this.add(o);let l=new Wt(ss,as,e,t);l.layers=this.layers,this.add(l);let c=new Wt(ss,as,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,d]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let L=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=L,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,h,u),e.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},xr=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _l="\\[\\]\\.:\\/",Ld=new RegExp("["+_l+"]","g"),bl="[^"+_l+"]",Dd="[^"+_l.replace("\\.","")+"]",Nd=/((?:WC+[\/:])*)/.source.replace("WC",bl),Ud=/(WCOD+)?/.source.replace("WCOD",Dd),Fd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bl),Od=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bl),kd=new RegExp("^"+Nd+Ud+Fd+Od+"$"),Bd=["material","materials","bones","map"],Jo=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ld,"")}static parseTrackName(e){let t=kd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Bd.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Jo;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qg=new Float32Array(1);var Ks=class extends di{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Zo=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};function Ml(i,e,t,n){let s=zd(n);switch(t){case ml:return i*e;case ki:return i*e/s.components*s.byteLength;case Tr:return i*e/s.components*s.byteLength;case Mi:return i*e*2/s.components*s.byteLength;case Ar:return i*e*2/s.components*s.byteLength;case gl:return i*e*3/s.components*s.byteLength;case Yt:return i*e*4/s.components*s.byteLength;case Er:return i*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rr:case Pr:return Math.max(i,16)*Math.max(e,8)/4;case Cr:case Ir:return Math.max(i,8)*Math.max(e,8)/2;case Lr:case Dr:case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nr:case oa:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Br:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Hr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $r:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kr:case Qr:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*8;case la:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zd(i){switch(i){case en:case ul:return{byteLength:1,components:1};case _i:case dl:case dn:return{byteLength:2,components:1};case Sr:case wr:return{byteLength:2,components:4};case Pn:case Mr:case un:return{byteLength:4,components:1};case fl:case pl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Uh(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Gd(i){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,p=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let d=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,d);else{p.sort((u,M)=>u.start-M.start);let h=0;for(let u=1;u<p.length;u++){let M=p[h],L=p[u];L.start<=M.start+M.count+1?M.count=Math.max(M.count,L.start+L.count-M.start):(++h,p[h]=L)}p.length=h+1;for(let u=0,M=p.length;u<M;u++){let L=p[u];i.bufferSubData(c,L.start*d.BYTES_PER_ELEMENT,d,L.start,L.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,Kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ff=`#define PI 3.141592653589793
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
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Ff=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Gf=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hf=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ep=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,Kp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,am=`uniform vec3 diffuse;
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
}`,rm=`#define LAMBERT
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
}`,om=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,lm=`#define MATCAP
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
}`,cm=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,um=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,fm=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
}`,gm=`#define TOON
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
}`,vm=`#define TOON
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
}`,xm=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,Mm=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Hd,alphahash_pars_fragment:Wd,alphamap_fragment:qd,alphamap_pars_fragment:Xd,alphatest_fragment:Yd,alphatest_pars_fragment:$d,aomap_fragment:Jd,aomap_pars_fragment:Zd,batching_pars_vertex:jd,batching_vertex:Kd,begin_vertex:Qd,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:af,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:of,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:hf,color_pars_vertex:uf,color_vertex:df,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:vf,emissivemap_fragment:xf,emissivemap_pars_fragment:yf,colorspace_fragment:_f,colorspace_pars_fragment:bf,envmap_fragment:Mf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:wf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Ff,envmap_vertex:Af,fog_vertex:Ef,fog_pars_vertex:Cf,fog_fragment:Rf,fog_pars_fragment:If,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Lf,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Nf,lights_pars_begin:Uf,lights_toon_fragment:Of,lights_toon_pars_fragment:kf,lights_phong_fragment:Bf,lights_phong_pars_fragment:zf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Hf,lights_fragment_maps:Wf,lights_fragment_end:qf,lightprobes_pars_fragment:Xf,logdepthbuf_fragment:Yf,logdepthbuf_pars_fragment:$f,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Zf,map_fragment:jf,map_pars_fragment:Kf,map_particle_fragment:Qf,map_particle_pars_fragment:ep,metalnessmap_fragment:tp,metalnessmap_pars_fragment:np,morphinstance_vertex:ip,morphcolor_vertex:sp,morphnormal_vertex:ap,morphtarget_pars_vertex:rp,morphtarget_vertex:op,normal_fragment_begin:lp,normal_fragment_maps:cp,normal_pars_fragment:hp,normal_pars_vertex:up,normal_vertex:dp,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:vp,opaque_fragment:xp,packing:yp,premultiplied_alpha_fragment:_p,project_vertex:bp,dithering_fragment:Mp,dithering_pars_fragment:Sp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:Ep,shadowmap_vertex:Cp,shadowmask_pars_fragment:Rp,skinbase_vertex:Ip,skinning_pars_vertex:Pp,skinning_vertex:Lp,skinnormal_vertex:Dp,specularmap_fragment:Np,specularmap_pars_fragment:Up,tonemapping_fragment:Fp,tonemapping_pars_fragment:Op,transmission_fragment:kp,transmission_pars_fragment:Bp,uv_pars_fragment:zp,uv_pars_vertex:Vp,uv_vertex:Gp,worldpos_vertex:Hp,background_vert:Wp,background_frag:qp,backgroundCube_vert:Xp,backgroundCube_frag:Yp,cube_vert:$p,cube_frag:Jp,depth_vert:Zp,depth_frag:jp,distance_vert:Kp,distance_frag:Qp,equirect_vert:em,equirect_frag:tm,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:am,meshlambert_vert:rm,meshlambert_frag:om,meshmatcap_vert:lm,meshmatcap_frag:cm,meshnormal_vert:hm,meshnormal_frag:um,meshphong_vert:dm,meshphong_frag:fm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:vm,points_vert:xm,points_frag:ym,shadow_vert:_m,shadow_frag:bm,sprite_vert:Mm,sprite_frag:Sm},ze={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new de},probesMax:{value:new de},probesResolution:{value:new de}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Vn={basic:{uniforms:$t([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:$t([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:$t([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:$t([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:$t([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ct(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:$t([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:$t([ze.points,ze.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:$t([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:$t([ze.common,ze.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:$t([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:$t([ze.sprite,ze.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:$t([ze.common,ze.displacementmap,{referencePosition:{value:new de},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:$t([ze.lights,ze.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Vn.physical={uniforms:$t([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ao={r:0,b:0,g:0},wm=new mt,Fh=new je;Fh.set(-1,0,0,0,1,0,0,0,1);function Tm(i,e,t,n,s,a){let r=new ct(0),o=s===!0?0:1,l,c,d=null,p=0,h=null;function u($){let j=$.isScene===!0?$.background:null;if(j&&j.isTexture){let C=$.backgroundBlurriness>0;j=e.get(j,C)}return j}function M($){let j=!1,C=u($);C===null?_(r,o):C&&C.isColor&&(_(C,1),j=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?t.buffers.color.setClear(0,0,0,1,a):H==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||j)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function L($,j){let C=u(j);C&&(C.isCubeTexture||C.mapping===ta)?(c===void 0&&(c=new ht(new ds(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Bi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(H,y,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=C,c.material.uniforms.backgroundBlurriness.value=j.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=j.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(j.backgroundRotation)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fh),c.material.toneMapped=at.getTransfer(C.colorSpace)!==pt,(d!==C||p!==C.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=C,p=C.version,h=i.toneMapping),c.layers.enableAll(),$.unshift(c,c.geometry,c.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new ht(new Js(2,2),new ut({name:"BackgroundMaterial",uniforms:Bi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=j.backgroundIntensity,l.material.toneMapped=at.getTransfer(C.colorSpace)!==pt,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||p!==C.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=C,p=C.version,h=i.toneMapping),l.layers.enableAll(),$.unshift(l,l.geometry,l.material,0,0,null))}function _($,j){$.getRGB(ao,yl(i)),t.buffers.color.setClear(ao.r,ao.g,ao.b,j,a)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function($,j=1){r.set($),o=j,_(r,o)},getClearAlpha:function(){return o},setClearAlpha:function($){o=$,_(r,o)},render:M,addToRenderList:L,dispose:v}}function Am(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),a=s,r=!1;function o(X,te,R,N,m){let g=!1,x=p(X,N,R,te);a!==x&&(a=x,c(a.object)),g=u(X,N,R,m),g&&M(X,N,R,m),m!==null&&e.update(m,i.ELEMENT_ARRAY_BUFFER),(g||r)&&(r=!1,C(X,te,R,N),m!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(m).buffer))}function l(){return i.createVertexArray()}function c(X){return i.bindVertexArray(X)}function d(X){return i.deleteVertexArray(X)}function p(X,te,R,N){let m=N.wireframe===!0,g=n[te.id];g===void 0&&(g={},n[te.id]=g);let x=X.isInstancedMesh===!0?X.id:0,A=g[x];A===void 0&&(A={},g[x]=A);let E=A[R.id];E===void 0&&(E={},A[R.id]=E);let F=E[m];return F===void 0&&(F=h(l()),E[m]=F),F}function h(X){let te=[],R=[],N=[];for(let m=0;m<t;m++)te[m]=0,R[m]=0,N[m]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:R,attributeDivisors:N,object:X,attributes:{},index:null}}function u(X,te,R,N){let m=a.attributes,g=te.attributes,x=0,A=R.getAttributes();for(let E in A)if(A[E].location>=0){let D=m[E],S=g[E];if(S===void 0&&(E==="instanceMatrix"&&X.instanceMatrix&&(S=X.instanceMatrix),E==="instanceColor"&&X.instanceColor&&(S=X.instanceColor)),D===void 0||D.attribute!==S||S&&D.data!==S.data)return!0;x++}return a.attributesNum!==x||a.index!==N}function M(X,te,R,N){let m={},g=te.attributes,x=0,A=R.getAttributes();for(let E in A)if(A[E].location>=0){let D=g[E];D===void 0&&(E==="instanceMatrix"&&X.instanceMatrix&&(D=X.instanceMatrix),E==="instanceColor"&&X.instanceColor&&(D=X.instanceColor));let S={};S.attribute=D,D&&D.data&&(S.data=D.data),m[E]=S,x++}a.attributes=m,a.attributesNum=x,a.index=N}function L(){let X=a.newAttributes;for(let te=0,R=X.length;te<R;te++)X[te]=0}function _(X){v(X,0)}function v(X,te){let R=a.newAttributes,N=a.enabledAttributes,m=a.attributeDivisors;R[X]=1,N[X]===0&&(i.enableVertexAttribArray(X),N[X]=1),m[X]!==te&&(i.vertexAttribDivisor(X,te),m[X]=te)}function $(){let X=a.newAttributes,te=a.enabledAttributes;for(let R=0,N=te.length;R<N;R++)te[R]!==X[R]&&(i.disableVertexAttribArray(R),te[R]=0)}function j(X,te,R,N,m,g,x){x===!0?i.vertexAttribIPointer(X,te,R,m,g):i.vertexAttribPointer(X,te,R,N,m,g)}function C(X,te,R,N){L();let m=N.attributes,g=R.getAttributes(),x=te.defaultAttributeValues;for(let A in g){let E=g[A];if(E.location>=0){let F=m[A];if(F===void 0&&(A==="instanceMatrix"&&X.instanceMatrix&&(F=X.instanceMatrix),A==="instanceColor"&&X.instanceColor&&(F=X.instanceColor)),F!==void 0){let D=F.normalized,S=F.itemSize,U=e.get(F);if(U===void 0)continue;let z=U.buffer,J=U.type,K=U.bytesPerElement,G=J===i.INT||J===i.UNSIGNED_INT||F.gpuType===Mr;if(F.isInterleavedBufferAttribute){let k=F.data,ne=k.stride,ae=F.offset;if(k.isInstancedInterleavedBuffer){for(let b=0;b<E.locationSize;b++)v(E.location+b,k.meshPerAttribute);X.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let b=0;b<E.locationSize;b++)_(E.location+b);i.bindBuffer(i.ARRAY_BUFFER,z);for(let b=0;b<E.locationSize;b++)j(E.location+b,S/E.locationSize,J,D,ne*K,(ae+S/E.locationSize*b)*K,G)}else{if(F.isInstancedBufferAttribute){for(let k=0;k<E.locationSize;k++)v(E.location+k,F.meshPerAttribute);X.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let k=0;k<E.locationSize;k++)_(E.location+k);i.bindBuffer(i.ARRAY_BUFFER,z);for(let k=0;k<E.locationSize;k++)j(E.location+k,S/E.locationSize,J,D,S*K,S/E.locationSize*k*K,G)}}else if(x!==void 0){let D=x[A];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(E.location,D);break;case 3:i.vertexAttrib3fv(E.location,D);break;case 4:i.vertexAttrib4fv(E.location,D);break;default:i.vertexAttrib1fv(E.location,D)}}}}$()}function H(){w();for(let X in n){let te=n[X];for(let R in te){let N=te[R];for(let m in N){let g=N[m];for(let x in g)d(g[x].object),delete g[x];delete N[m]}}delete n[X]}}function y(X){if(n[X.id]===void 0)return;let te=n[X.id];for(let R in te){let N=te[R];for(let m in N){let g=N[m];for(let x in g)d(g[x].object),delete g[x];delete N[m]}}delete n[X.id]}function P(X){for(let te in n){let R=n[te];for(let N in R){let m=R[N];if(m[X.id]===void 0)continue;let g=m[X.id];for(let x in g)d(g[x].object),delete g[x];delete m[X.id]}}}function f(X){for(let te in n){let R=n[te],N=X.isInstancedMesh===!0?X.id:0,m=R[N];if(m!==void 0){for(let g in m){let x=m[g];for(let A in x)d(x[A].object),delete x[A];delete m[g]}delete R[N],Object.keys(R).length===0&&delete n[te]}}}function w(){O(),r=!0,a!==s&&(a=s,c(a.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:O,dispose:H,releaseStatesOfGeometry:y,releaseStatesOfObject:f,releaseStatesOfProgram:P,initAttributes:L,enableAttribute:_,disableUnusedAttributes:$}}function Em(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let u=0;u<d;u++)h+=c[u];t.update(h,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Cm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==Yt&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let f=P===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==en&&P!==un&&!f&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Je("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),$=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),j=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:M,maxTextureSize:L,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:$,maxVaryings:j,maxFragmentUniforms:C,maxSamples:H,samples:y}}function Rm(i){let e=this,t=null,n=0,s=!1,a=!1,r=new En,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let u=p.length!==0||h||n!==0||s;return s=h,n=p.length,u},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,h){t=d(p,h,0)},this.setState=function(p,h,u){let M=p.clippingPlanes,L=p.clipIntersection,_=p.clipShadows,v=i.get(p);if(!s||M===null||M.length===0||a&&!_)a?d(null):c();else{let $=a?0:n,j=$*4,C=v.clippingState||null;l.value=C,C=d(M,h,j,u);for(let H=0;H!==j;++H)C[H]=t[H];v.clippingState=C,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=$}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(p,h,u,M){let L=p!==null?p.length:0,_=null;if(L!==0){if(_=l.value,M!==!0||_===null){let v=u+L*4,$=h.matrixWorldInverse;o.getNormalMatrix($),(_===null||_.length<v)&&(_=new Float32Array(v));for(let j=0,C=u;j!==L;++j,C+=4)r.copy(p[j]).applyMatrix4($,o),r.normal.toArray(_,C),_[C+3]=r.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=L,e.numIntersection=0,_}}var _s=4,Im=6,Pm=20,Lm=256,ha=new gi,ph=new ct,Sl=null,wl=0,Tl=0,Al=!1,Dm=new de,zi=new de,oo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:r=256,position:o=Dm}=a;Sl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Sl,wl,Tl),this._renderer.xr.enabled=Al,e.scissorTest=!1,ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yi||e.mapping===Oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:dn,format:Yt,colorSpace:Ii,depthBuffer:!1},s=mh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(e,t,n);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Nm(a)),this._blurMaterial=Fm(a,e,t),this._ggxMaterial=Um(a,e,t)}return s}_compileMaterial(e){let t=new ht(new vt,e);this._renderer.compile(t,ha)}_sceneToCubeUV(e,t,n,s,a){let l=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,u=p.toneMapping;p.getClearColor(ph),p.toneMapping=In,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new ds,new Gs({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1})));let L=this._backgroundBox,_=L.material,v=!1,$=e.background;$?$.isColor&&(_.color.copy($),e.background=null,v=!0):(_.color.copy(ph),v=!0);for(let j=0;j<6;j++){let C=j%3;C===0?(l.up.set(0,c[j],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[j],a.y,a.z)):C===1?(l.up.set(0,0,c[j]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[j],a.z)):(l.up.set(0,c[j],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[j]));let H=this._cubeSize;ys(s,C*H,j>2?H:0,H,H),p.setRenderTarget(s),v&&p.render(L,l),p.render(e,l)}p.toneMapping=u,p.autoClear=h,e.background=$}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===yi||e.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;let o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;ys(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,ha)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;let l=r.uniforms,c=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),p=Math.sqrt(c*c-d*d),h=c*1.25,u=p*h,{_lodMax:M}=this,L=this._sizeLods[n],_=3*L*(n>M-_s?n-M+_s:0),v=4*(this._cubeSize-L);l.envMap.value=e.texture,l.roughness.value=u,l.mipInt.value=M-t,ys(a,_,v,3*L,2*L),s.setRenderTarget(a),s.render(o,ha),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=M-n,ys(e,_,v,3*L,2*L),s.setRenderTarget(e),s.render(o,ha)}_blur(e,t,n,s){let a=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,n,r),this._blurPass(a,e,n,n,r)}_blurPass(e,t,n,s,a){let r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-n;let d=this._sizeLods[s],p=3*d*(s>this._lodMax-_s?s-this._lodMax+_s:0),h=4*(this._cubeSize-d);ys(t,p,h,3*d,2*d),r.setRenderTarget(t),r.render(l,ha)}};function Nm(i){let e=[],t=[],n=i,s=i-_s+1+Im;for(let a=0;a<s;a++){let r=Math.pow(2,n);e.push(r);let o=1/(r-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],p=6,h=6,u=3,M=new Float32Array(u*h*p),L=new Float32Array(u*h*p);for(let v=0;v<p;v++){let $=v%3*2/3-1,j=v>2?0:-1,C=[$,j,0,$+2/3,j,0,$+2/3,j+1,0,$,j,0,$+2/3,j+1,0,$,j+1,0];M.set(C,u*h*v);for(let H=0;H<h;H++){let y=d[H*2]*2-1,P=d[H*2+1]*2-1;v===0?zi.set(1,P,y):v===1?zi.set(-y,1,-P):v===2?zi.set(-y,P,1):v===3?zi.set(-1,P,-y):v===4?zi.set(-y,-1,P):zi.set(y,P,-1),zi.toArray(L,(v*h+H)*u)}}let _=new vt;_.setAttribute("position",new Rt(M,u)),_.setAttribute("outputDirection",new Rt(L,u)),t.push(new ht(_,null)),n>_s&&n--}return{lodMeshes:t,sizeLods:e}}function mh(i,e,t){let n=new Xt(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ys(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Um(i,e,t){return new ut({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Lm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ho(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Fm(i,e,t){return new ut({name:"SphericalGaussianBlur",defines:{SAMPLES:Pm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ho(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function gh(){return new ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ho(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function vh(){return new ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function ho(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var lo=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ds(5,5,5),a=new ut({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Bn});a.uniforms.tEquirect.value=t;let r=new ht(s,a),o=t.minFilter;return t.minFilter===Sn&&(t.minFilter=_t),new vr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}};function Om(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?r(h):a(h)}function a(h){if(h&&h.isTexture){let u=h.mapping;if(u===yr||u===_r)if(e.has(h)){let M=e.get(h).texture;return o(M,h.mapping)}else{let M=h.image;if(M&&M.height>0){let L=new lo(M.height);return L.fromEquirectangularTexture(i,h),e.set(h,L),h.addEventListener("dispose",c),o(L.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture){let u=h.mapping,M=u===yr||u===_r,L=u===yi||u===Oi;if(M||L){let _=t.get(h),v=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return n===null&&(n=new oo(i)),_=M?n.fromEquirectangular(h,_):n.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),_.texture;if(_!==void 0)return _.texture;{let $=h.image;return M&&$&&$.height>0||L&&$&&l($)?(n===null&&(n=new oo(i)),_=M?n.fromEquirectangular(h):n.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),h.addEventListener("dispose",d),_.texture):null}}}return h}function o(h,u){return u===yr?h.mapping=yi:u===_r&&(h.mapping=Oi),h}function l(h){let u=0,M=6;for(let L=0;L<M;L++)h[L]!==void 0&&u++;return u===M}function c(h){let u=h.target;u.removeEventListener("dispose",c);let M=e.get(u);M!==void 0&&(e.delete(u),M.dispose())}function d(h){let u=h.target;u.removeEventListener("dispose",d);let M=t.get(u);M!==void 0&&(t.delete(u),M.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function km(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ri("WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,e,t,n){let s={},a=new WeakMap;function r(p){let h=p.target;h.index!==null&&e.remove(h.index);for(let M in h.attributes)e.remove(h.attributes[M]);h.removeEventListener("dispose",r),delete s[h.id];let u=a.get(h);u&&(e.remove(u),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(p,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,t.memory.geometries++),h}function l(p){let h=p.attributes;for(let u in h)e.update(h[u],i.ARRAY_BUFFER)}function c(p){let h=[],u=p.index,M=p.attributes.position,L=0;if(M===void 0)return;if(u!==null){let $=u.array;L=u.version;for(let j=0,C=$.length;j<C;j+=3){let H=$[j+0],y=$[j+1],P=$[j+2];h.push(H,y,y,P,P,H)}}else{let $=M.array;L=M.version;for(let j=0,C=$.length/3-1;j<C;j+=3){let H=j+0,y=j+1,P=j+2;h.push(H,y,y,P,P,H)}}let _=new(M.count>=65535?Vs:zs)(h,1);_.version=L;let v=a.get(p);v&&e.remove(v),a.set(p,_)}function d(p){let h=a.get(p);if(h){let u=p.index;u!==null&&h.version<u.version&&c(p)}else c(p);return a.get(p)}return{get:o,update:l,getWireframeAttribute:d}}function zm(i,e,t){let n;function s(p){n=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,h){i.drawElements(n,h,a,p*r),t.update(h,n,1)}function c(p,h,u){u!==0&&(i.drawElementsInstanced(n,h,a,p*r,u),t.update(h,n,u))}function d(p,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,p,0,u);let L=0;for(let _=0;_<u;_++)L+=h[_];t.update(L,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Vm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:Ze("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,e,t){let n=new WeakMap,s=new dt;function a(r,o,l){let c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==p){let w=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,L=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],$=o.morphAttributes.color||[],j=0;u===!0&&(j=1),M===!0&&(j=2),L===!0&&(j=3);let C=o.attributes.position.count*j,H=1;C>e.maxTextureSize&&(H=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let y=new Float32Array(C*H*4*p),P=new Os(y,C,H,p);P.type=un,P.needsUpdate=!0;let f=j*4;for(let O=0;O<p;O++){let X=_[O],te=v[O],R=$[O],N=C*H*4*O;for(let m=0;m<X.count;m++){let g=m*f;u===!0&&(s.fromBufferAttribute(X,m),y[N+g+0]=s.x,y[N+g+1]=s.y,y[N+g+2]=s.z,y[N+g+3]=0),M===!0&&(s.fromBufferAttribute(te,m),y[N+g+4]=s.x,y[N+g+5]=s.y,y[N+g+6]=s.z,y[N+g+7]=0),L===!0&&(s.fromBufferAttribute(R,m),y[N+g+8]=s.x,y[N+g+9]=s.y,y[N+g+10]=s.z,y[N+g+11]=R.itemSize===4?s.w:1)}}h={count:p,texture:P,size:new nt(C,H)},n.set(o,h),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let u=0;for(let L=0;L<c.length;L++)u+=c[L];let M=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function Hm(i,e,t,n,s){let a=new WeakMap;function r(c){let d=s.render.frame,p=c.geometry,h=e.get(c,p);if(a.get(h)!==d&&(e.update(h),a.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){let u=c.skeleton;a.get(u)!==d&&(u.update(),a.set(u,d))}return h}function o(){a=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}var Wm={[il]:"LINEAR_TONE_MAPPING",[sl]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[ll]:"AGX_TONE_MAPPING",[cl]:"NEUTRAL_TONE_MAPPING",[ol]:"CUSTOM_TONE_MAPPING"};function qm(i,e,t,n,s,a){let r=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new vt;c.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new gt([0,2,0,0,2,0],2));let d=new sr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ht(c,d),h=new gi(-1,1,1,-1,0,1),u=null,M=null,L=!1,_,v=null,$=[],j=!1;this.setSize=function(C,H){r.setSize(C,H),o!==null&&o.setSize(C,H),l!==null&&l.setSize(C,H);for(let y=0;y<$.length;y++){let P=$[y];P.setSize&&P.setSize(C,H)}},this.setEffects=function(C){$=C,j=$.length>0&&$[0].isRenderPass===!0;let H=r.width,y=r.height;$.length>0&&o===null&&(o=new Xt(H,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(H,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}));for(let P=0;P<$.length;P++){let f=$[P];f.setSize&&f.setSize(H,y)}},this.begin=function(C,H){if(L||C.toneMapping===In&&$.length===0)return!1;if(v=H,H!==null){let y=H.width,P=H.height;(r.width!==y||r.height!==P)&&this.setSize(y,P)}return j===!1&&C.setRenderTarget(r),_=C.toneMapping,C.toneMapping=In,!0},this.hasRenderPass=function(){return j},this.end=function(C,H){C.toneMapping=_,L=!0;let y=r,P=o;for(let f=0;f<$.length;f++){let w=$[f];w.enabled!==!1&&(w.render(C,P,y,H),w.needsSwap!==!1&&(y=P,P=P===o?l:o))}if(u!==C.outputColorSpace||M!==C.toneMapping){u=C.outputColorSpace,M=C.toneMapping,d.defines={},at.getTransfer(u)===pt&&(d.defines.SRGB_TRANSFER="");let f=Wm[M];f&&(d.defines[f]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,C.setRenderTarget(v),C.render(p,h),v=null,L=!1},this.isCompositing=function(){return L},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var Oh=new qt,Rl=new kn(1,1),kh=new Os,Bh=new tr,zh=new Hs,xh=[],yh=[],_h=new Float32Array(16),bh=new Float32Array(9),Mh=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=xh[s];if(a===void 0&&(a=new Float32Array(s),xh[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uo(i,e){let t=yh[e];t===void 0&&(t=new Int32Array(e),yh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),kt(t,n)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;bh.set(n),i.uniformMatrix3fv(this.addr,!1,bh),kt(t,n)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;_h.set(n),i.uniformMatrix4fv(this.addr,!1,_h),kt(t,n)}}function Qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function i0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function o0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Rl.compareFunction=t.isReversedDepthBuffer()?so:xs,a=Rl):a=Oh,t.setTexture2D(e||a,s)}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bh,s)}function c0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zh,s)}function h0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kh,s)}function u0(i){switch(i){case 5126:return Xm;case 35664:return Ym;case 35665:return $m;case 35666:return Jm;case 35674:return Zm;case 35675:return jm;case 35676:return Km;case 5124:case 35670:return Qm;case 35667:case 35671:return e0;case 35668:case 35672:return t0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return a0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}}function d0(i,e){i.uniform1fv(this.addr,e)}function f0(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function p0(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function m0(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function g0(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function v0(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x0(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y0(i,e){i.uniform1iv(this.addr,e)}function _0(i,e){i.uniform2iv(this.addr,e)}function b0(i,e){i.uniform3iv(this.addr,e)}function M0(i,e){i.uniform4iv(this.addr,e)}function S0(i,e){i.uniform1uiv(this.addr,e)}function w0(i,e){i.uniform2uiv(this.addr,e)}function T0(i,e){i.uniform3uiv(this.addr,e)}function A0(i,e){i.uniform4uiv(this.addr,e)}function E0(i,e,t){let n=this.cache,s=e.length,a=uo(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Rl:r=Oh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function C0(i,e,t){let n=this.cache,s=e.length,a=uo(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Bh,a[r])}function R0(i,e,t){let n=this.cache,s=e.length,a=uo(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||zh,a[r])}function I0(i,e,t){let n=this.cache,s=e.length,a=uo(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),kt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||kh,a[r])}function P0(i){switch(i){case 5126:return d0;case 35664:return f0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return v0;case 35676:return x0;case 5124:case 35670:return y0;case 35667:case 35671:return _0;case 35668:case 35672:return b0;case 35669:case 35673:return M0;case 5125:return S0;case 36294:return w0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return I0}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u0(t.type)}},Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P0(t.type)}},Ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},El=/(\w+)(\])?(\[|\.)?/g;function Sh(i,e){i.seq.push(e),i.map[e.id]=e}function L0(i,e,t){let n=i.name,s=n.length;for(El.lastIndex=0;;){let a=El.exec(n),r=El.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Sh(t,c===void 0?new Il(o,i,e):new Pl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Ll(o),Sh(t,p)),t=p}}}var bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);L0(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function wh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var D0=37297,N0=0;function U0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var Th=new je;function F0(i){at._getMatrix(Th,at.workingColorSpace,i);let e=`mat3( ${Th.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Ds:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ah(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+U0(i.getShaderSource(e),o)}else return a}function O0(i,e){let t=F0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var k0={[il]:"Linear",[sl]:"Reinhard",[al]:"Cineon",[rl]:"ACESFilmic",[ll]:"AgX",[cl]:"Neutral",[ol]:"Custom"};function B0(i,e){let t=k0[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ro=new de;function z0(){at.getLuminanceCoefficients(ro);let i=ro.x.toFixed(4),e=ro.y.toFixed(4),t=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function G0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function da(i){return i!==""}function Eh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ch(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(W0,X0)}var q0=new Map;function X0(i,e){let t=tt[e];if(t===void 0){let n=q0.get(e);if(n!==void 0)t=tt[n],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Dl(t)}var Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(Y0,$0)}function $0(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ih(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var J0={[Qs]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function Z0(i){return J0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j0={[yi]:"ENVMAP_TYPE_CUBE",[Oi]:"ENVMAP_TYPE_CUBE",[ta]:"ENVMAP_TYPE_CUBE_UV"};function K0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":j0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Q0={[Oi]:"ENVMAP_MODE_REFRACTION"};function eg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tg={[nl]:"ENVMAP_BLENDING_MULTIPLY",[Wc]:"ENVMAP_BLENDING_MIX",[qc]:"ENVMAP_BLENDING_ADD"};function ng(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tg[i.combine]||"ENVMAP_BLENDING_NONE"}function ig(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sg(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Z0(t),c=K0(t),d=eg(t),p=ng(t),h=ig(t),u=V0(t),M=G0(a),L=s.createProgram(),_,v,$=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(da).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(da).join(`
`),v.length>0&&(v+=`
`)):(_=[Ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),v=[Ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?tt.tonemapping_pars_fragment:"",t.toneMapping!==In?B0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,O0("linearToOutputTexel",t.outputColorSpace),z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),r=Dl(r),r=Eh(r,t),r=Ch(r,t),o=Dl(o),o=Eh(o,t),o=Ch(o,t),r=Rh(r),o=Rh(o),t.isRawShaderMaterial!==!0&&($=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===Pt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let j=$+_+r,C=$+v+o,H=wh(s,s.VERTEX_SHADER,j),y=wh(s,s.FRAGMENT_SHADER,C);s.attachShader(L,H),s.attachShader(L,y),t.index0AttributeName!==void 0?s.bindAttribLocation(L,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(L,0,"position"),s.linkProgram(L);function P(X){if(i.debug.checkShaderErrors){let te=s.getProgramInfoLog(L)||"",R=s.getShaderInfoLog(H)||"",N=s.getShaderInfoLog(y)||"",m=te.trim(),g=R.trim(),x=N.trim(),A=!0,E=!0;if(s.getProgramParameter(L,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,L,H,y);else{let F=Ah(s,H,"vertex"),D=Ah(s,y,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(L,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+m+`
`+F+`
`+D)}else m!==""?Je("WebGLProgram: Program Info Log:",m):(g===""||x==="")&&(E=!1);E&&(X.diagnostics={runnable:A,programLog:m,vertexShader:{log:g,prefix:_},fragmentShader:{log:x,prefix:v}})}s.deleteShader(H),s.deleteShader(y),f=new bs(s,L),w=H0(s,L)}let f;this.getUniforms=function(){return f===void 0&&P(this),f};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(L,D0)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(L),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N0++,this.cacheKey=e,this.usedTimes=1,this.program=L,this.vertexShader=H,this.fragmentShader=y,this}var ag=0,Nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ul(e),t.set(e,n)),n}},Ul=class{constructor(e){this.id=ag++,this.code=e,this.usedTimes=0}};function rg(i){return i===Mi||i===oa||i===la}function og(i,e,t,n,s,a){let r=new ks,o=new Nl,l=new Set,c=[],d=new Map,p=n.logarithmicDepthBuffer,h=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(f){return l.add(f),f===0?"uv":`uv${f}`}function L(f,w,O,X,te,R){let N=X.fog,m=te.geometry,g=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?X.environment:null,x=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,A=e.get(f.envMap||g,x),E=A&&A.mapping===ta?A.image.height:null,F=u[f.type];f.precision!==null&&(h=n.getMaxPrecision(f.precision),h!==f.precision&&Je("WebGLProgram.getParameters:",f.precision,"not supported, using",h,"instead."));let D=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,S=D!==void 0?D.length:0,U=0;m.morphAttributes.position!==void 0&&(U=1),m.morphAttributes.normal!==void 0&&(U=2),m.morphAttributes.color!==void 0&&(U=3);let z,J,K,G;if(F){let ot=Vn[F];z=ot.vertexShader,J=ot.fragmentShader}else{z=f.vertexShader,J=f.fragmentShader;let ot=o.getVertexShaderStage(f),it=o.getFragmentShaderStage(f);o.update(f,ot,it),K=ot.id,G=it.id}let k=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),ae=te.isInstancedMesh===!0,b=te.isBatchedMesh===!0,I=!!f.map,q=!!f.matcap,ee=!!A,se=!!f.aoMap,W=!!f.lightMap,ie=!!f.bumpMap&&f.wireframe===!1,he=!!f.normalMap,ce=!!f.displacementMap,Re=!!f.emissiveMap,fe=!!f.metalnessMap,Ae=!!f.roughnessMap,Q=f.anisotropy>0,De=f.clearcoat>0,Ce=f.dispersion>0,Y=f.retroreflectivity>0,T=f.iridescence>0,oe=f.sheen>0,ue=f.transmission>0,ve=Q&&!!f.anisotropyMap,Le=De&&!!f.clearcoatMap,Fe=De&&!!f.clearcoatNormalMap,Se=De&&!!f.clearcoatRoughnessMap,V=T&&!!f.iridescenceMap,pe=T&&!!f.iridescenceThicknessMap,Me=oe&&!!f.sheenColorMap,we=oe&&!!f.sheenRoughnessMap,Te=!!f.specularMap,Ie=!!f.specularColorMap,Ue=!!f.specularIntensityMap,ye=ue&&!!f.transmissionMap,re=ue&&!!f.thicknessMap,Pe=!!f.gradientMap,xe=!!f.alphaMap,Ne=f.alphaTest>0,Oe=!!f.alphaHash,Ee=!!f.extensions,He=In;f.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(He=i.toneMapping);let ke={shaderID:F,shaderType:f.type,shaderName:f.name,vertexShader:z,fragmentShader:J,defines:f.defines,customVertexShaderID:K,customFragmentShaderID:G,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:h,batching:b,batchingColor:b&&te._colorsTexture!==null,instancing:ae,instancingColor:ae&&te.instanceColor!==null,instancingMorph:ae&&te.morphTexture!==null,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:I,matcap:q,envMap:ee,envMapMode:ee&&A.mapping,envMapCubeUVHeight:E,aoMap:se,lightMap:W,bumpMap:ie,normalMap:he,displacementMap:ce,emissiveMap:Re,normalMapObjectSpace:he&&f.normalMapType===$c,normalMapTangentSpace:he&&f.normalMapType===vl,packedNormalMap:he&&f.normalMapType===vl&&rg(f.normalMap.format),metalnessMap:fe,roughnessMap:Ae,anisotropy:Q,anisotropyMap:ve,clearcoat:De,clearcoatMap:Le,clearcoatNormalMap:Fe,clearcoatRoughnessMap:Se,dispersion:Ce,retroreflection:Y,iridescence:T,iridescenceMap:V,iridescenceThicknessMap:pe,sheen:oe,sheenColorMap:Me,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ie,specularIntensityMap:Ue,transmission:ue,transmissionMap:ye,thicknessMap:re,gradientMap:Pe,opaque:f.transparent===!1&&f.blending===ms&&f.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ne,alphaHash:Oe,combine:f.combine,mapUv:I&&M(f.map.channel),aoMapUv:se&&M(f.aoMap.channel),lightMapUv:W&&M(f.lightMap.channel),bumpMapUv:ie&&M(f.bumpMap.channel),normalMapUv:he&&M(f.normalMap.channel),displacementMapUv:ce&&M(f.displacementMap.channel),emissiveMapUv:Re&&M(f.emissiveMap.channel),metalnessMapUv:fe&&M(f.metalnessMap.channel),roughnessMapUv:Ae&&M(f.roughnessMap.channel),anisotropyMapUv:ve&&M(f.anisotropyMap.channel),clearcoatMapUv:Le&&M(f.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&M(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&M(f.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&M(f.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&M(f.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&M(f.sheenColorMap.channel),sheenRoughnessMapUv:we&&M(f.sheenRoughnessMap.channel),specularMapUv:Te&&M(f.specularMap.channel),specularColorMapUv:Ie&&M(f.specularColorMap.channel),specularIntensityMapUv:Ue&&M(f.specularIntensityMap.channel),transmissionMapUv:ye&&M(f.transmissionMap.channel),thicknessMapUv:re&&M(f.thicknessMap.channel),alphaMapUv:xe&&M(f.alphaMap.channel),vertexTangents:!!m.attributes.tangent&&(he||Q),vertexNormals:!!m.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!m.attributes.uv&&(I||xe),fog:!!N,useFog:f.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||m.attributes.normal===void 0&&he===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ne,skinning:te.isSkinnedMesh===!0,hasPositionAttribute:m.attributes.position!==void 0,morphTargets:m.morphAttributes.position!==void 0,morphNormals:m.morphAttributes.normal!==void 0,morphColors:m.morphAttributes.color!==void 0,morphTargetsCount:S,morphTextureStride:U,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:R.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:I&&f.map.isVideoTexture===!0&&at.getTransfer(f.map.colorSpace)===pt,decodeVideoTextureEmissive:Re&&f.emissiveMap.isVideoTexture===!0&&at.getTransfer(f.emissiveMap.colorSpace)===pt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ct,flipSided:f.side===Qt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ee&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&f.extensions.multiDraw===!0||b)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function _(f){let w=[];if(f.shaderID?w.push(f.shaderID):(w.push(f.customVertexShaderID),w.push(f.customFragmentShaderID)),f.defines!==void 0)for(let O in f.defines)w.push(O),w.push(f.defines[O]);return f.isRawShaderMaterial===!1&&(v(w,f),$(w,f),w.push(i.outputColorSpace)),w.push(f.customProgramCacheKey),w.join()}function v(f,w){f.push(w.precision),f.push(w.outputColorSpace),f.push(w.envMapMode),f.push(w.envMapCubeUVHeight),f.push(w.mapUv),f.push(w.alphaMapUv),f.push(w.lightMapUv),f.push(w.aoMapUv),f.push(w.bumpMapUv),f.push(w.normalMapUv),f.push(w.displacementMapUv),f.push(w.emissiveMapUv),f.push(w.metalnessMapUv),f.push(w.roughnessMapUv),f.push(w.anisotropyMapUv),f.push(w.clearcoatMapUv),f.push(w.clearcoatNormalMapUv),f.push(w.clearcoatRoughnessMapUv),f.push(w.iridescenceMapUv),f.push(w.iridescenceThicknessMapUv),f.push(w.sheenColorMapUv),f.push(w.sheenRoughnessMapUv),f.push(w.specularMapUv),f.push(w.specularColorMapUv),f.push(w.specularIntensityMapUv),f.push(w.transmissionMapUv),f.push(w.thicknessMapUv),f.push(w.combine),f.push(w.fogExp2),f.push(w.sizeAttenuation),f.push(w.morphTargetsCount),f.push(w.morphAttributeCount),f.push(w.numSunLights),f.push(w.numDirLights),f.push(w.numPointLights),f.push(w.numSpotLights),f.push(w.numSpotLightMaps),f.push(w.numHemiLights),f.push(w.numRectAreaLights),f.push(w.numSunLightShadows),f.push(w.numDirLightShadows),f.push(w.numPointLightShadows),f.push(w.numSpotLightShadows),f.push(w.numSpotLightShadowsWithMaps),f.push(w.numLightProbes),f.push(w.shadowMapType),f.push(w.toneMapping),f.push(w.numClippingPlanes),f.push(w.numClipIntersection),f.push(w.depthPacking)}function $(f,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),f.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),f.push(r.mask)}function j(f){let w=u[f.type],O;if(w){let X=Vn[w];O=uh.clone(X.uniforms)}else O=f.uniforms;return O}function C(f,w){let O=d.get(w);return O!==void 0?++O.usedTimes:(O=new sg(i,w,f,s),c.push(O),d.set(w,O)),O}function H(f){if(--f.usedTimes===0){let w=c.indexOf(f);c[w]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function y(f){o.remove(f)}function P(){o.dispose()}return{getParameters:L,getProgramCacheKey:_,getUniforms:j,acquireProgram:C,releaseProgram:H,releaseShaderCache:y,programs:c,dispose:P}}function lg(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function cg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ph(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lh(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,M,L,_,v){let $=i[e];return $===void 0?($={id:h.id,object:h,geometry:u,material:M,materialVariant:r(h),groupOrder:L,renderOrder:h.renderOrder,z:_,group:v},i[e]=$):($.id=h.id,$.object=h,$.geometry=u,$.material=M,$.materialVariant=r(h),$.groupOrder=L,$.renderOrder=h.renderOrder,$.z=_,$.group=v),e++,$}function l(h,u,M,L,_,v,$){$.reversedDepth===!0&&(_=-_);let j=o(h,u,M,L,_,v);M.transmission>0?n.push(j):M.transparent===!0?s.push(j):t.push(j)}function c(h,u,M,L,_,v){let $=o(h,u,M,L,_,v);M.transmission>0?n.unshift($):M.transparent===!0?s.unshift($):t.unshift($)}function d(h,u){t.length>1&&t.sort(h||cg),n.length>1&&n.sort(u||Ph),s.length>1&&s.sort(u||Ph)}function p(){for(let h=e,u=i.length;h<u;h++){let M=i[h];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:p,sort:d}}function hg(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new Lh,i.set(n,[r])):s>=a.length?(r=new Lh,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function ug(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new de,color:new ct};break;case"SpotLight":t={position:new de,direction:new de,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new de,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new de,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new de,halfWidth:new de,halfHeight:new de};break}return i[e.id]=t,t}}}function dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fg=0;function pg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mg(i){let e=new ug,t=dg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new de);let s=new de,a=new mt,r=new mt;function o(c){let d=0,p=0,h=0;for(let te=0;te<9;te++)n.probe[te].set(0,0,0);let u=0,M=0,L=0,_=0,v=0,$=0,j=0,C=0,H=0,y=0,P=0,f=0,w=0,O=0;c.sort(pg);for(let te=0,R=c.length;te<R;te++){let N=c[te],m=N.color,g=N.intensity,x=N.distance,A=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Mi?A=N.shadow.map.texture:A=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=m.r*g,p+=m.g*g,h+=m.b*g;else if(N.isLightProbe){for(let E=0;E<9;E++)n.probe[E].addScaledVector(N.sh.coefficients[E],g);O++}else if(N.isSunLight){let E=e.get(N);if(E.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,D=t.get(N);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[M]=D,n.sunShadowMap[M]=A;let S=F.getViewportCount();for(let U=0;U<S;U++)n.sunShadowMatrix[L+U]=F.getMatrix(U),n.sunShadowCascade[L+U]=F._cascadeData[U];L+=S,M++}n.sun[u]=E,u++}else if(N.isDirectionalLight){let E=e.get(N);if(E.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let F=N.shadow,D=t.get(N);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.directionalShadow[_]=D,n.directionalShadowMap[_]=A,n.directionalShadowMatrix[_]=N.shadow.matrix,H++}n.directional[_]=E,_++}else if(N.isSpotLight){let E=e.get(N);E.position.setFromMatrixPosition(N.matrixWorld),E.color.copy(m).multiplyScalar(g),E.distance=x,E.coneCos=Math.cos(N.angle),E.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),E.decay=N.decay,n.spot[$]=E;let F=N.shadow;if(N.map&&(n.spotLightMap[f]=N.map,f++,F.updateMatrices(N),N.castShadow&&w++),n.spotLightMatrix[$]=F.matrix,N.castShadow){let D=t.get(N);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,n.spotShadow[$]=D,n.spotShadowMap[$]=A,P++}$++}else if(N.isRectAreaLight){let E=e.get(N);E.color.copy(m).multiplyScalar(g),E.halfWidth.set(N.width*.5,0,0),E.halfHeight.set(0,N.height*.5,0),n.rectArea[j]=E,j++}else if(N.isPointLight){let E=e.get(N);if(E.color.copy(N.color).multiplyScalar(N.intensity),E.distance=N.distance,E.decay=N.decay,N.castShadow){let F=N.shadow,D=t.get(N);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,D.shadowCameraNear=F.camera.near,D.shadowCameraFar=F.camera.far,n.pointShadow[v]=D,n.pointShadowMap[v]=A,n.pointShadowMatrix[v]=N.shadow.matrix,y++}n.point[v]=E,v++}else if(N.isHemisphereLight){let E=e.get(N);E.skyColor.copy(N.color).multiplyScalar(g),E.groundColor.copy(N.groundColor).multiplyScalar(g),n.hemi[C]=E,C++}}j>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=h;let X=n.hash;(X.sunLength!==u||X.directionalLength!==_||X.pointLength!==v||X.spotLength!==$||X.rectAreaLength!==j||X.hemiLength!==C||X.numSunShadows!==M||X.numDirectionalShadows!==H||X.numPointShadows!==y||X.numSpotShadows!==P||X.numSpotMaps!==f||X.numLightProbes!==O)&&(n.sun.length=u,n.directional.length=_,n.spot.length=$,n.rectArea.length=j,n.point.length=v,n.hemi.length=C,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=L,n.sunShadowCascade.length=L,n.directionalShadow.length=H,n.directionalShadowMap.length=H,n.directionalShadowMatrix.length=H,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=P,n.spotShadowMap.length=P,n.spotLightMatrix.length=P+f-w,n.spotLightMap.length=f,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=O,X.sunLength=u,X.directionalLength=_,X.pointLength=v,X.spotLength=$,X.rectAreaLength=j,X.hemiLength=C,X.numSunShadows=M,X.numDirectionalShadows=H,X.numPointShadows=y,X.numSpotShadows=P,X.numSpotMaps=f,X.numLightProbes=O,n.version=fg++)}function l(c,d){let p=0,h=0,u=0,M=0,L=0,_=0,v=d.matrixWorldInverse;for(let $=0,j=c.length;$<j;$++){let C=c[$];if(C.isSunLight){let H=n.sun[p];H.direction.setFromMatrixPosition(C.matrixWorld),H.direction.transformDirection(v),p++}else if(C.isDirectionalLight){let H=n.directional[h];H.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),H.direction.sub(s),H.direction.transformDirection(v),h++}else if(C.isSpotLight){let H=n.spot[M];H.position.setFromMatrixPosition(C.matrixWorld),H.position.applyMatrix4(v),H.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),H.direction.sub(s),H.direction.transformDirection(v),M++}else if(C.isRectAreaLight){let H=n.rectArea[L];H.position.setFromMatrixPosition(C.matrixWorld),H.position.applyMatrix4(v),r.identity(),a.copy(C.matrixWorld),a.premultiply(v),r.extractRotation(a),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),H.halfWidth.applyMatrix4(r),H.halfHeight.applyMatrix4(r),L++}else if(C.isPointLight){let H=n.point[u];H.position.setFromMatrixPosition(C.matrixWorld),H.position.applyMatrix4(v),u++}else if(C.isHemisphereLight){let H=n.hemi[_];H.direction.setFromMatrixPosition(C.matrixWorld),H.direction.transformDirection(v),_++}}}return{setup:o,setupView:l,state:n}}function Dh(i){let e=new mg(i),t=[],n=[],s=[];function a(h){p.camera=h,t.length=0,n.length=0,s.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function d(h){e.setupView(t,h)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:c,setupLightsView:d,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function gg(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Dh(i),e.set(s,[o])):a>=r.length?(o=new Dh(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yg=[new de(1,0,0),new de(-1,0,0),new de(0,1,0),new de(0,-1,0),new de(0,0,1),new de(0,0,-1)],_g=[new de(0,-1,0),new de(0,-1,0),new de(0,0,1),new de(0,0,-1),new de(0,-1,0),new de(0,-1,0)],Nh=new mt,ua=new de,Cl=new de;function bg(i,e,t){let n=new Ni,s=new nt,a=new nt,r=new dt,o=new ar,l=new rr,c={},d=t.maxTextureSize,p={[xi]:Qt,[Qt]:xi,[Ct]:Ct},h=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:vg,fragmentShader:xg}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let M=new vt;M.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new ht(M,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let v=this.type;this.render=function(y,P,f){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||y.length===0)return;this.type===Ec&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let w=i.getRenderTarget(),O=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),te=i.state;te.setBlending(Bn),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let R=v!==this.type;R&&P.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(m=>m.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,m=y.length;N<m;N++){let g=y[N],x=g.shadow;if(x===void 0){Je("WebGLShadowMap:",g,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;s.copy(x.mapSize);let A=x.getFrameExtents();s.multiply(A),a.copy(x.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/A.x),s.x=a.x*A.x,x.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/A.y),s.y=a.y*A.y,x.mapSize.y=a.y));let E=i.state.buffers.depth.getReversed();if(x.camera._reversedDepth=E,x.map===null||R===!0){if(x.map!==null&&(x.map.depthTexture!==null&&(x.map.depthTexture.dispose(),x.map.depthTexture=null),x.map.dispose()),this.type===ps){if(g.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}x.map=new Xt(s.x,s.y,{format:Mi,type:dn,minFilter:_t,magFilter:_t,generateMipmaps:!1}),x.map.texture.name=g.name+".shadowMap",x.map.depthTexture=new kn(s.x,s.y,un),x.map.depthTexture.name=g.name+".shadowMapDepth",x.map.depthTexture.format=_n,x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=Dt,x.map.depthTexture.magFilter=Dt}else g.isPointLight?(x.map=new lo(s.x),x.map.depthTexture=new ir(s.x,Pn)):(x.map=new Xt(s.x,s.y),x.map.depthTexture=new kn(s.x,s.y,Pn)),x.map.depthTexture.name=g.name+".shadowMap",x.map.depthTexture.format=_n,this.type===Qs?(x.map.depthTexture.compareFunction=E?so:xs,x.map.depthTexture.minFilter=_t,x.map.depthTexture.magFilter=_t):(x.map.depthTexture.compareFunction=null,x.map.depthTexture.minFilter=Dt,x.map.depthTexture.magFilter=Dt);x.camera.updateProjectionMatrix()}x.map.isWebGLCubeRenderTarget!==!0&&(x.map.width!==s.x||x.map.height!==s.y)&&x.map.setSize(s.x,s.y);let F=x.map.isWebGLCubeRenderTarget?6:x.getViewportCount();g.isPointLight!==!0&&x.updateMatrices(g,f);for(let D=0;D<F;D++){let S=x.getCamera(D);if(g.isPointLight){let U=x.camera,z=x.matrix,J=g.distance||U.far;J!==U.far&&(U.far=J,U.updateProjectionMatrix()),ua.setFromMatrixPosition(g.matrixWorld),U.position.copy(ua),Cl.copy(U.position),Cl.add(yg[D]),U.up.copy(_g[D]),U.lookAt(Cl),U.updateMatrixWorld(),z.makeTranslation(-ua.x,-ua.y,-ua.z),Nh.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),x._frustum.setFromProjectionMatrix(Nh,U.coordinateSystem,U.reversedDepth)}if(x.map.isWebGLCubeRenderTarget)i.setRenderTarget(x.map,D),i.clear();else{D===0&&(i.setRenderTarget(x.map),i.clear());let U=x.getViewport(D);r.set(a.x*U.x,a.y*U.y,a.x*U.z,a.y*U.w),te.viewport(r)}n=x.getFrustum(D),C(P,f,S,g,this.type)}x.isPointLightShadow!==!0&&this.type===ps&&$(x,f),x.needsUpdate=!1}v=this.type,_.needsUpdate=!1,i.setRenderTarget(w,O,X)};function $(y,P){let f=e.update(L);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new Xt(s.x,s.y,{format:Mi,type:dn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(P,null,f,h,L,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(P,null,f,u,L,null)}function j(y,P,f,w){let O=null,X=f.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(X!==void 0)O=X;else if(O=f.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let te=O.uuid,R=P.uuid,N=c[te];N===void 0&&(N={},c[te]=N);let m=N[R];m===void 0&&(m=O.clone(),N[R]=m,P.addEventListener("dispose",H)),O=m}if(O.visible=P.visible,O.wireframe=P.wireframe,w===ps?O.side=P.shadowSide!==null?P.shadowSide:P.side:O.side=P.shadowSide!==null?P.shadowSide:p[P.side],O.alphaMap=P.alphaMap,O.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,O.map=P.map,O.clipShadows=P.clipShadows,O.clippingPlanes=P.clippingPlanes,O.clipIntersection=P.clipIntersection,O.displacementMap=P.displacementMap,O.displacementScale=P.displacementScale,O.displacementBias=P.displacementBias,O.wireframeLinewidth=P.wireframeLinewidth,O.linewidth=P.linewidth,f.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let te=i.properties.get(O);te.light=f}return O}function C(y,P,f,w,O){if(y.visible===!1)return;if(y.layers.test(P.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&O===ps)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(f.matrixWorldInverse,y.matrixWorld);let R=e.update(y),N=y.material;if(Array.isArray(N)){let m=R.groups;for(let g=0,x=m.length;g<x;g++){let A=m[g],E=N[A.materialIndex];if(E&&E.visible){let F=j(y,E,w,O);y.onBeforeShadow(i,y,P,f,R,F,A),i.renderBufferDirect(f,null,R,F,y,A),y.onAfterShadow(i,y,P,f,R,F,A)}}}else if(N.visible){let m=j(y,N,w,O);y.onBeforeShadow(i,y,P,f,R,m,null),i.renderBufferDirect(f,null,R,m,y,null),y.onAfterShadow(i,y,P,f,R,m,null)}}let te=y.children;for(let R=0,N=te.length;R<N;R++)C(te[R],P,f,w,O)}function H(y){y.target.removeEventListener("dispose",H);for(let f in c){let w=c[f],O=y.target.uuid;O in w&&(w[O].dispose(),delete w[O])}}}function Mg(i,e){function t(){let re=!1,Pe=new dt,xe=null,Ne=new dt(0,0,0,0);return{setMask:function(Oe){xe!==Oe&&!re&&(i.colorMask(Oe,Oe,Oe,Oe),xe=Oe)},setLocked:function(Oe){re=Oe},setClear:function(Oe,Ee,He,ke,ot){ot===!0&&(Oe*=ke,Ee*=ke,He*=ke),Pe.set(Oe,Ee,He,ke),Ne.equals(Pe)===!1&&(i.clearColor(Oe,Ee,He,ke),Ne.copy(Pe))},reset:function(){re=!1,xe=null,Ne.set(-1,0,0,0)}}}function n(){let re=!1,Pe=!1,xe=null,Ne=null,Oe=null;return{setReversed:function(Ee){if(Pe!==Ee){let He=e.get("EXT_clip_control");Ee?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Pe=Ee;let ke=Oe;Oe=null,this.setClear(ke)}},getReversed:function(){return Pe},setTest:function(Ee){Ee?k(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(Ee){xe!==Ee&&!re&&(i.depthMask(Ee),xe=Ee)},setFunc:function(Ee){if(Pe&&(Ee=ah[Ee]),Ne!==Ee){switch(Ee){case Wa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case ls:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Ee}},setLocked:function(Ee){re=Ee},setClear:function(Ee){Oe!==Ee&&(Oe=Ee,Pe&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){re=!1,xe=null,Ne=null,Oe=null,Pe=!1}}}function s(){let re=!1,Pe=null,xe=null,Ne=null,Oe=null,Ee=null,He=null,ke=null,ot=null;return{setTest:function(it){re||(it?k(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(it){Pe!==it&&!re&&(i.stencilMask(it),Pe=it)},setFunc:function(it,rn,mn){(xe!==it||Ne!==rn||Oe!==mn)&&(i.stencilFunc(it,rn,mn),xe=it,Ne=rn,Oe=mn)},setOp:function(it,rn,mn){(Ee!==it||He!==rn||ke!==mn)&&(i.stencilOp(it,rn,mn),Ee=it,He=rn,ke=mn)},setLocked:function(it){re=it},setClear:function(it){ot!==it&&(i.clearStencil(it),ot=it)},reset:function(){re=!1,Pe=null,xe=null,Ne=null,Oe=null,Ee=null,He=null,ke=null,ot=null}}}let a=new t,r=new n,o=new s,l=new WeakMap,c=new WeakMap,d={},p={},h={},u=new WeakMap,M=[],L=null,_=!1,v=null,$=null,j=null,C=null,H=null,y=null,P=null,f=new ct(0,0,0),w=0,O=!1,X=null,te=null,R=null,N=null,m=null,g=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),x=!1,A=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(E)[1]),x=A>=1):E.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),x=A>=2);let F=null,D={},S=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),z=new dt().fromArray(S),J=new dt().fromArray(U);function K(re,Pe,xe,Ne){let Oe=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(re,Ee),i.texParameteri(re,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(re,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<xe;He++)re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Pe+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return Ee}let G={};G[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),k(i.DEPTH_TEST),r.setFunc(os),ie(!1),he(jo),k(i.CULL_FACE),se(Bn);function k(re){d[re]!==!0&&(i.enable(re),d[re]=!0)}function ne(re){d[re]!==!1&&(i.disable(re),d[re]=!1)}function ae(re,Pe){return h[re]!==Pe?(i.bindFramebuffer(re,Pe),h[re]=Pe,re===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Pe),re===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function b(re,Pe){let xe=M,Ne=!1;if(re){xe=u.get(Pe),xe===void 0&&(xe=[],u.set(Pe,xe));let Oe=re.textures;if(xe.length!==Oe.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,He=Oe.length;Ee<He;Ee++)xe[Ee]=i.COLOR_ATTACHMENT0+Ee;xe.length=Oe.length,Ne=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(xe)}function I(re){return L!==re?(i.useProgram(re),L=re,!0):!1}let q={[Rn]:i.FUNC_ADD,[Cc]:i.FUNC_SUBTRACT,[Rc]:i.FUNC_REVERSE_SUBTRACT};q[Ic]=i.MIN,q[Pc]=i.MAX;let ee={[Lc]:i.ZERO,[Fi]:i.ONE,[Dc]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[Bc]:i.SRC_ALPHA_SATURATE,[Oc]:i.DST_COLOR,[Uc]:i.DST_ALPHA,[Nc]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[kc]:i.ONE_MINUS_DST_COLOR,[Fc]:i.ONE_MINUS_DST_ALPHA,[zc]:i.CONSTANT_COLOR,[Vc]:i.ONE_MINUS_CONSTANT_COLOR,[Gc]:i.CONSTANT_ALPHA,[Hc]:i.ONE_MINUS_CONSTANT_ALPHA};function se(re,Pe,xe,Ne,Oe,Ee,He,ke,ot,it){if(re===Bn){_===!0&&(ne(i.BLEND),_=!1);return}if(_===!1&&(k(i.BLEND),_=!0),re!==gs){if(re!==v||it!==O){if(($!==Rn||H!==Rn)&&(i.blendEquation(i.FUNC_ADD),$=Rn,H=Rn),it)switch(re){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case Qo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",re);break}else switch(re){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qo:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case el:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",re);break}j=null,C=null,y=null,P=null,f.set(0,0,0),w=0,v=re,O=it}return}Oe=Oe||Pe,Ee=Ee||xe,He=He||Ne,(Pe!==$||Oe!==H)&&(i.blendEquationSeparate(q[Pe],q[Oe]),$=Pe,H=Oe),(xe!==j||Ne!==C||Ee!==y||He!==P)&&(i.blendFuncSeparate(ee[xe],ee[Ne],ee[Ee],ee[He]),j=xe,C=Ne,y=Ee,P=He),(ke.equals(f)===!1||ot!==w)&&(i.blendColor(ke.r,ke.g,ke.b,ot),f.copy(ke),w=ot),v=re,O=!1}function W(re,Pe){re.side===Ct?ne(i.CULL_FACE):k(i.CULL_FACE);let xe=re.side===Qt;Pe&&(xe=!xe),ie(xe),re.blending===ms&&re.transparent===!1?se(Bn):se(re.blending,re.blendEquation,re.blendSrc,re.blendDst,re.blendEquationAlpha,re.blendSrcAlpha,re.blendDstAlpha,re.blendColor,re.blendAlpha,re.premultipliedAlpha),r.setFunc(re.depthFunc),r.setTest(re.depthTest),r.setMask(re.depthWrite),a.setMask(re.colorWrite);let Ne=re.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(re.stencilWriteMask),o.setFunc(re.stencilFunc,re.stencilRef,re.stencilFuncMask),o.setOp(re.stencilFail,re.stencilZFail,re.stencilZPass)),Re(re.polygonOffset,re.polygonOffsetFactor,re.polygonOffsetUnits),re.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(re){X!==re&&(re?i.frontFace(i.CW):i.frontFace(i.CCW),X=re)}function he(re){re!==Tc?(k(i.CULL_FACE),re!==te&&(re===jo?i.cullFace(i.BACK):re===Ac?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),te=re}function ce(re){re!==R&&(x&&i.lineWidth(re),R=re)}function Re(re,Pe,xe){re?(k(i.POLYGON_OFFSET_FILL),(N!==Pe||m!==xe)&&(N=Pe,m=xe,r.getReversed()&&(Pe=-Pe),i.polygonOffset(Pe,xe))):ne(i.POLYGON_OFFSET_FILL)}function fe(re){re?k(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function Ae(re){re===void 0&&(re=i.TEXTURE0+g-1),F!==re&&(i.activeTexture(re),F=re)}function Q(re,Pe,xe){xe===void 0&&(F===null?xe=i.TEXTURE0+g-1:xe=F);let Ne=D[xe];Ne===void 0&&(Ne={type:void 0,texture:void 0},D[xe]=Ne),(Ne.type!==re||Ne.texture!==Pe)&&(F!==xe&&(i.activeTexture(xe),F=xe),i.bindTexture(re,Pe||G[re]),Ne.type=re,Ne.texture=Pe)}function De(){let re=D[F];re!==void 0&&re.type!==void 0&&(i.bindTexture(re.type,null),re.type=void 0,re.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(re){Ze("WebGLState:",re)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(re){Ze("WebGLState:",re)}}function T(){try{i.texSubImage2D(...arguments)}catch(re){Ze("WebGLState:",re)}}function oe(){try{i.texSubImage3D(...arguments)}catch(re){Ze("WebGLState:",re)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(re){Ze("WebGLState:",re)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(re){Ze("WebGLState:",re)}}function Le(){try{i.texStorage2D(...arguments)}catch(re){Ze("WebGLState:",re)}}function Fe(){try{i.texStorage3D(...arguments)}catch(re){Ze("WebGLState:",re)}}function Se(){try{i.texImage2D(...arguments)}catch(re){Ze("WebGLState:",re)}}function V(){try{i.texImage3D(...arguments)}catch(re){Ze("WebGLState:",re)}}function pe(re){return p[re]!==void 0?p[re]:i.getParameter(re)}function Me(re,Pe){p[re]!==Pe&&(i.pixelStorei(re,Pe),p[re]=Pe)}function we(re){z.equals(re)===!1&&(i.scissor(re.x,re.y,re.z,re.w),z.copy(re))}function Te(re){J.equals(re)===!1&&(i.viewport(re.x,re.y,re.z,re.w),J.copy(re))}function Ie(re,Pe){let xe=c.get(Pe);xe===void 0&&(xe=new WeakMap,c.set(Pe,xe));let Ne=xe.get(re);Ne===void 0&&(Ne=i.getUniformBlockIndex(Pe,re.name),xe.set(re,Ne))}function Ue(re,Pe){let Ne=c.get(Pe).get(re);l.get(Pe)!==Ne&&(i.uniformBlockBinding(Pe,Ne,re.__bindingPointIndex),l.set(Pe,Ne))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},F=null,D={},h={},u=new WeakMap,M=[],L=null,_=!1,v=null,$=null,j=null,C=null,H=null,y=null,P=null,f=new ct(0,0,0),w=0,O=!1,X=null,te=null,R=null,N=null,m=null,z.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:k,disable:ne,bindFramebuffer:ae,drawBuffers:b,useProgram:I,setBlending:se,setMaterial:W,setFlipSided:ie,setCullFace:he,setLineWidth:ce,setPolygonOffset:Re,setScissorTest:fe,activeTexture:Ae,bindTexture:Q,unbindTexture:De,compressedTexImage2D:Ce,compressedTexImage3D:Y,texImage2D:Se,texImage3D:V,pixelStorei:Me,getParameter:pe,updateUBOMapping:Ie,uniformBlockBinding:Ue,texStorage2D:Le,texStorage3D:Fe,texSubImage2D:T,texSubImage3D:oe,compressedTexSubImage2D:ue,compressedTexSubImage3D:ve,scissor:we,viewport:Te,reset:ye}}function Sg(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,d=new WeakMap,p=new Set,h,u=new WeakMap,M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function L(Y,T){return M?new OffscreenCanvas(Y,T):Us("canvas")}function _(Y,T,oe){let ue=1,ve=Ce(Y);if((ve.width>oe||ve.height>oe)&&(ue=oe/Math.max(ve.width,ve.height)),ue<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let Le=Math.floor(ue*ve.width),Fe=Math.floor(ue*ve.height);h===void 0&&(h=L(Le,Fe));let Se=T?L(Le,Fe):h;return Se.width=Le,Se.height=Fe,Se.getContext("2d").drawImage(Y,0,0,Le,Fe),Je("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+Le+"x"+Fe+")."),Se}else return"data"in Y&&Je("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),Y;return Y}function v(Y){return Y.generateMipmaps}function $(Y){i.generateMipmap(Y)}function j(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(Y,T,oe,ue,ve,Le=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let Fe;ue&&(Fe=e.get("EXT_texture_norm16"),Fe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Se=T;if(T===i.RED&&(oe===i.FLOAT&&(Se=i.R32F),oe===i.HALF_FLOAT&&(Se=i.R16F),oe===i.UNSIGNED_BYTE&&(Se=i.R8),oe===i.UNSIGNED_SHORT&&Fe&&(Se=Fe.R16_EXT),oe===i.SHORT&&Fe&&(Se=Fe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Se=i.R8UI),oe===i.UNSIGNED_SHORT&&(Se=i.R16UI),oe===i.UNSIGNED_INT&&(Se=i.R32UI),oe===i.BYTE&&(Se=i.R8I),oe===i.SHORT&&(Se=i.R16I),oe===i.INT&&(Se=i.R32I)),T===i.RG&&(oe===i.FLOAT&&(Se=i.RG32F),oe===i.HALF_FLOAT&&(Se=i.RG16F),oe===i.UNSIGNED_BYTE&&(Se=i.RG8),oe===i.UNSIGNED_SHORT&&Fe&&(Se=Fe.RG16_EXT),oe===i.SHORT&&Fe&&(Se=Fe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Se=i.RG8UI),oe===i.UNSIGNED_SHORT&&(Se=i.RG16UI),oe===i.UNSIGNED_INT&&(Se=i.RG32UI),oe===i.BYTE&&(Se=i.RG8I),oe===i.SHORT&&(Se=i.RG16I),oe===i.INT&&(Se=i.RG32I)),T===i.RGB_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Se=i.RGB8UI),oe===i.UNSIGNED_SHORT&&(Se=i.RGB16UI),oe===i.UNSIGNED_INT&&(Se=i.RGB32UI),oe===i.BYTE&&(Se=i.RGB8I),oe===i.SHORT&&(Se=i.RGB16I),oe===i.INT&&(Se=i.RGB32I)),T===i.RGBA_INTEGER&&(oe===i.UNSIGNED_BYTE&&(Se=i.RGBA8UI),oe===i.UNSIGNED_SHORT&&(Se=i.RGBA16UI),oe===i.UNSIGNED_INT&&(Se=i.RGBA32UI),oe===i.BYTE&&(Se=i.RGBA8I),oe===i.SHORT&&(Se=i.RGBA16I),oe===i.INT&&(Se=i.RGBA32I)),T===i.RGB&&(oe===i.UNSIGNED_SHORT&&Fe&&(Se=Fe.RGB16_EXT),oe===i.SHORT&&Fe&&(Se=Fe.RGB16_SNORM_EXT),oe===i.UNSIGNED_INT_5_9_9_9_REV&&(Se=i.RGB9_E5),oe===i.UNSIGNED_INT_10F_11F_11F_REV&&(Se=i.R11F_G11F_B10F)),T===i.RGBA){let V=Le?Ds:at.getTransfer(ve);oe===i.FLOAT&&(Se=i.RGBA32F),oe===i.HALF_FLOAT&&(Se=i.RGBA16F),oe===i.UNSIGNED_BYTE&&(Se=V===pt?i.SRGB8_ALPHA8:i.RGBA8),oe===i.UNSIGNED_SHORT&&Fe&&(Se=Fe.RGBA16_EXT),oe===i.SHORT&&Fe&&(Se=Fe.RGBA16_SNORM_EXT),oe===i.UNSIGNED_SHORT_4_4_4_4&&(Se=i.RGBA4),oe===i.UNSIGNED_SHORT_5_5_5_1&&(Se=i.RGB5_A1)}return(Se===i.R16F||Se===i.R32F||Se===i.RG16F||Se===i.RG32F||Se===i.RGBA16F||Se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Se}function H(Y,T){let oe;return Y?T===null||T===Pn||T===vs?oe=i.DEPTH24_STENCIL8:T===un?oe=i.DEPTH32F_STENCIL8:T===_i&&(oe=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Pn||T===vs?oe=i.DEPTH_COMPONENT24:T===un?oe=i.DEPTH_COMPONENT32F:T===_i&&(oe=i.DEPTH_COMPONENT16),oe}function y(Y,T){return v(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==Dt&&Y.minFilter!==_t?Math.log2(Math.max(T.width,T.height))+1:Y.mipmaps!==void 0&&Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?T.mipmaps.length:1}function P(Y){let T=Y.target;T.removeEventListener("dispose",P),w(T),T.isVideoTexture&&d.delete(T),T.isHTMLTexture&&p.delete(T)}function f(Y){let T=Y.target;T.removeEventListener("dispose",f),X(T)}function w(Y){let T=n.get(Y);if(T.__webglInit===void 0)return;let oe=Y.source,ue=u.get(oe);if(ue){let ve=ue[T.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&O(Y),Object.keys(ue).length===0&&u.delete(oe)}n.remove(Y)}function O(Y){let T=n.get(Y);i.deleteTexture(T.__webglTexture);let oe=Y.source,ue=u.get(oe);delete ue[T.__cacheKey],r.memory.textures--}function X(Y){let T=n.get(Y);if(Y.depthTexture&&(Y.depthTexture.dispose(),n.remove(Y.depthTexture)),Y.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let ve=0;ve<T.__webglFramebuffer[ue].length;ve++)i.deleteFramebuffer(T.__webglFramebuffer[ue][ve]);else i.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)i.deleteFramebuffer(T.__webglFramebuffer[ue]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let oe=Y.textures;for(let ue=0,ve=oe.length;ue<ve;ue++){let Le=n.get(oe[ue]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),r.memory.textures--),n.remove(oe[ue])}n.remove(Y)}let te=0;function R(){te=0}function N(){return te}function m(Y){te=Y}function g(){let Y=te;return Y>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(Y+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,Y}function x(Y){let T=[];return T.push(Y.wrapS),T.push(Y.wrapT),T.push(Y.wrapR||0),T.push(Y.magFilter),T.push(Y.minFilter),T.push(Y.anisotropy),T.push(Y.internalFormat),T.push(Y.format),T.push(Y.type),T.push(Y.generateMipmaps),T.push(Y.premultiplyAlpha),T.push(Y.flipY),T.push(Y.unpackAlignment),T.push(Y.colorSpace),T.join()}function A(Y,T){let oe=n.get(Y);if(Y.isVideoTexture&&Q(Y),Y.isRenderTargetTexture===!1&&Y.isExternalTexture!==!0&&Y.version>0&&oe.__version!==Y.version){let ue=Y.image;if(ue===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(oe,Y,T);return}}else Y.isExternalTexture&&(oe.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture,i.TEXTURE0+T)}function E(Y,T){let oe=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&oe.__version!==Y.version){ne(oe,Y,T);return}else Y.isExternalTexture&&(oe.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,oe.__webglTexture,i.TEXTURE0+T)}function F(Y,T){let oe=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&oe.__version!==Y.version){ne(oe,Y,T);return}t.bindTexture(i.TEXTURE_3D,oe.__webglTexture,i.TEXTURE0+T)}function D(Y,T){let oe=n.get(Y);if(Y.isCubeDepthTexture!==!0&&Y.version>0&&oe.__version!==Y.version){ae(oe,Y,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture,i.TEXTURE0+T)}let S={[ci]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},U={[Dt]:i.NEAREST,[Xc]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[br]:i.LINEAR_MIPMAP_NEAREST,[Sn]:i.LINEAR_MIPMAP_LINEAR},z={[Zc]:i.NEVER,[th]:i.ALWAYS,[jc]:i.LESS,[xs]:i.LEQUAL,[Kc]:i.EQUAL,[so]:i.GEQUAL,[Qc]:i.GREATER,[eh]:i.NOTEQUAL};function J(Y,T){if(T.type===un&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===_t||T.magFilter===br||T.magFilter===na||T.magFilter===Sn||T.minFilter===_t||T.minFilter===br||T.minFilter===na||T.minFilter===Sn)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,S[T.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,S[T.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,S[T.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,U[T.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,U[T.minFilter]),T.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Dt||T.minFilter!==na&&T.minFilter!==Sn||T.type===un&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function K(Y,T){let oe=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,T.addEventListener("dispose",P));let ue=T.source,ve=u.get(ue);ve===void 0&&(ve={},u.set(ue,ve));let Le=x(T);if(Le!==Y.__cacheKey){ve[Le]===void 0&&(ve[Le]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,oe=!0),ve[Le].usedTimes++;let Fe=ve[Y.__cacheKey];Fe!==void 0&&(ve[Y.__cacheKey].usedTimes--,Fe.usedTimes===0&&O(T)),Y.__cacheKey=Le,Y.__webglTexture=ve[Le].texture}return oe}function G(Y,T,oe){return Math.floor(Math.floor(Y/oe)/T)}function k(Y,T,oe,ue){let Le=Y.updateRanges;if(Le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,oe,ue,T.data);else{Le.sort((Me,we)=>Me.start-we.start);let Fe=0;for(let Me=1;Me<Le.length;Me++){let we=Le[Fe],Te=Le[Me],Ie=we.start+we.count,Ue=G(Te.start,T.width,4),ye=G(we.start,T.width,4);Te.start<=Ie+1&&Ue===ye&&G(Te.start+Te.count-1,T.width,4)===Ue?we.count=Math.max(we.count,Te.start+Te.count-we.start):(++Fe,Le[Fe]=Te)}Le.length=Fe+1;let Se=t.getParameter(i.UNPACK_ROW_LENGTH),V=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Me=0,we=Le.length;Me<we;Me++){let Te=Le[Me],Ie=Math.floor(Te.start/4),Ue=Math.ceil(Te.count/4),ye=Ie%T.width,re=Math.floor(Ie/T.width),Pe=Ue,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,re),t.texSubImage2D(i.TEXTURE_2D,0,ye,re,Pe,xe,oe,ue,T.data)}Y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,V),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function ne(Y,T,oe){let ue=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=i.TEXTURE_3D);let ve=K(Y,T),Le=T.source;t.bindTexture(ue,Y.__webglTexture,i.TEXTURE0+oe);let Fe=n.get(Le);if(Le.version!==Fe.__version||ve===!0){if(t.activeTexture(i.TEXTURE0+oe),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let xe=at.getPrimaries(at.workingColorSpace),Ne=T.colorSpace===Ln?null:at.getPrimaries(T.colorSpace),Oe=T.colorSpace===Ln||xe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let V=_(T.image,!1,s.maxTextureSize);V=De(T,V);let pe=a.convert(T.format,T.colorSpace),Me=a.convert(T.type),we=C(T.internalFormat,pe,Me,T.normalized,T.colorSpace,T.isVideoTexture);J(ue,T);let Te,Ie=T.mipmaps,Ue=T.isVideoTexture!==!0,ye=Fe.__version===void 0||ve===!0,re=Le.dataReady,Pe=y(T,V);if(T.isDepthTexture)we=H(T.format===bi,T.type),ye&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,we,V.width,V.height):t.texImage2D(i.TEXTURE_2D,0,we,V.width,V.height,0,pe,Me,null));else if(T.isDataTexture)if(Ie.length>0){Ue&&ye&&t.texStorage2D(i.TEXTURE_2D,Pe,we,Ie[0].width,Ie[0].height);for(let xe=0,Ne=Ie.length;xe<Ne;xe++)Te=Ie[xe],Ue?re&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Te.width,Te.height,pe,Me,Te.data):t.texImage2D(i.TEXTURE_2D,xe,we,Te.width,Te.height,0,pe,Me,Te.data);T.generateMipmaps=!1}else Ue?(ye&&t.texStorage2D(i.TEXTURE_2D,Pe,we,V.width,V.height),re&&k(T,V,pe,Me)):t.texImage2D(i.TEXTURE_2D,0,we,V.width,V.height,0,pe,Me,V.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ue&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,we,Ie[0].width,Ie[0].height,V.depth);for(let xe=0,Ne=Ie.length;xe<Ne;xe++)if(Te=Ie[xe],T.format!==Yt)if(pe!==null)if(Ue){if(re)if(T.layerUpdates.size>0){let Oe=Ml(Te.width,Te.height,T.format,T.type);for(let Ee of T.layerUpdates){let He=Te.data.subarray(Ee*Oe/Te.data.BYTES_PER_ELEMENT,(Ee+1)*Oe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ee,Te.width,Te.height,1,pe,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Te.width,Te.height,V.depth,pe,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,we,Te.width,Te.height,V.depth,0,Te.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Te.width,Te.height,V.depth,pe,Me,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,we,Te.width,Te.height,V.depth,0,pe,Me,Te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ue&&ye&&t.texStorage2D(i.TEXTURE_2D,Pe,we,Ie[0].width,Ie[0].height);for(let xe=0,Ne=Ie.length;xe<Ne;xe++)Te=Ie[xe],T.format!==Yt?pe!==null?Ue?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Te.width,Te.height,pe,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,we,Te.width,Te.height,0,Te.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?re&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Te.width,Te.height,pe,Me,Te.data):t.texImage2D(i.TEXTURE_2D,xe,we,Te.width,Te.height,0,pe,Me,Te.data)}else if(T.isDataArrayTexture)if(Ue){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,we,V.width,V.height,V.depth),re)if(T.layerUpdates.size>0){let xe=Ml(V.width,V.height,T.format,T.type);for(let Ne of T.layerUpdates){let Oe=V.data.subarray(Ne*xe/V.data.BYTES_PER_ELEMENT,(Ne+1)*xe/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,V.width,V.height,1,pe,Me,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,pe,Me,V.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,V.width,V.height,V.depth,0,pe,Me,V.data);else if(T.isData3DTexture)Ue?(ye&&t.texStorage3D(i.TEXTURE_3D,Pe,we,V.width,V.height,V.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,pe,Me,V.data)):t.texImage3D(i.TEXTURE_3D,0,we,V.width,V.height,V.depth,0,pe,Me,V.data);else if(T.isFramebufferTexture){if(ye)if(Ue)t.texStorage2D(i.TEXTURE_2D,Pe,we,V.width,V.height);else{let xe=V.width,Ne=V.height;for(let Oe=0;Oe<Pe;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,we,xe,Ne,0,pe,Me,null),xe>>=1,Ne>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),V.parentNode!==xe){xe.appendChild(V),p.add(T),xe.onpaint=Ne=>{let Oe=Ne.changedElements;for(let Ee of p)Oe.includes(Ee.image)&&(Ee.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,V);else{let Oe=i.RGBA,Ee=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Oe,Ee,He,V)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Ue&&ye){let xe=Ce(Ie[0]);t.texStorage2D(i.TEXTURE_2D,Pe,we,xe.width,xe.height)}for(let xe=0,Ne=Ie.length;xe<Ne;xe++)Te=Ie[xe],Ue?re&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,pe,Me,Te):t.texImage2D(i.TEXTURE_2D,xe,we,pe,Me,Te);T.generateMipmaps=!1}else if(Ue){if(ye){let xe=Ce(V);t.texStorage2D(i.TEXTURE_2D,Pe,we,xe.width,xe.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Me,V)}else t.texImage2D(i.TEXTURE_2D,0,we,pe,Me,V);v(T)&&$(ue),Fe.__version=Le.version,T.onUpdate&&T.onUpdate(T)}Y.__version=T.version}function ae(Y,T,oe){if(T.image.length!==6)return;let ue=K(Y,T),ve=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+oe);let Le=n.get(ve);if(ve.version!==Le.__version||ue===!0){t.activeTexture(i.TEXTURE0+oe);let Fe=at.getPrimaries(at.workingColorSpace),Se=T.colorSpace===Ln?null:at.getPrimaries(T.colorSpace),V=T.colorSpace===Ln||Fe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let pe=T.isCompressedTexture||T.image[0].isCompressedTexture,Me=T.image[0]&&T.image[0].isDataTexture,we=[];for(let Ee=0;Ee<6;Ee++)!pe&&!Me?we[Ee]=_(T.image[Ee],!0,s.maxCubemapSize):we[Ee]=Me?T.image[Ee].image:T.image[Ee],we[Ee]=De(T,we[Ee]);let Te=we[0],Ie=a.convert(T.format,T.colorSpace),Ue=a.convert(T.type),ye=C(T.internalFormat,Ie,Ue,T.normalized,T.colorSpace),re=T.isVideoTexture!==!0,Pe=Le.__version===void 0||ue===!0,xe=ve.dataReady,Ne=y(T,Te);J(i.TEXTURE_CUBE_MAP,T);let Oe;if(pe){re&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,ye,Te.width,Te.height);for(let Ee=0;Ee<6;Ee++){Oe=we[Ee].mipmaps;for(let He=0;He<Oe.length;He++){let ke=Oe[He];T.format!==Yt?Ie!==null?re?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He,0,0,ke.width,ke.height,Ie,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He,ye,ke.width,ke.height,0,ke.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He,0,0,ke.width,ke.height,Ie,Ue,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He,ye,ke.width,ke.height,0,Ie,Ue,ke.data)}}}else{if(Oe=T.mipmaps,re&&Pe){Oe.length>0&&Ne++;let Ee=Ce(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,ye,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Me){re?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,we[Ee].width,we[Ee].height,Ie,Ue,we[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ye,we[Ee].width,we[Ee].height,0,Ie,Ue,we[Ee].data);for(let He=0;He<Oe.length;He++){let ot=Oe[He].image[Ee].image;re?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He+1,0,0,ot.width,ot.height,Ie,Ue,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He+1,ye,ot.width,ot.height,0,Ie,Ue,ot.data)}}else{re?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Ie,Ue,we[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ye,Ie,Ue,we[Ee]);for(let He=0;He<Oe.length;He++){let ke=Oe[He];re?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He+1,0,0,Ie,Ue,ke.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,He+1,ye,Ie,Ue,ke.image[Ee])}}}v(T)&&$(i.TEXTURE_CUBE_MAP),Le.__version=ve.version,T.onUpdate&&T.onUpdate(T)}Y.__version=T.version}function b(Y,T,oe,ue,ve,Le){let Fe=a.convert(oe.format,oe.colorSpace),Se=a.convert(oe.type),V=C(oe.internalFormat,Fe,Se,oe.normalized,oe.colorSpace),pe=n.get(T),Me=n.get(oe);if(Me.__renderTarget=T,!pe.__hasExternalTextures){let we=Math.max(1,T.width>>Le),Te=Math.max(1,T.height>>Le);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,Le,V,we,Te,T.depth,0,Fe,Se,null):t.texImage2D(ve,Le,V,we,Te,0,Fe,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,Y),Ae(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ve,Me.__webglTexture,0,fe(T)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ve,Me.__webglTexture,Le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function I(Y,T,oe){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),T.depthBuffer){let ue=T.depthTexture,ve=ue&&ue.isDepthTexture?ue.type:null,Le=H(T.stencilBuffer,ve),Fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(T),Le,T.width,T.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(T),Le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Le,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,Y)}else{let ue=T.textures;for(let ve=0;ve<ue.length;ve++){let Le=ue[ve],Fe=a.convert(Le.format,Le.colorSpace),Se=a.convert(Le.type),V=C(Le.internalFormat,Fe,Se,Le.normalized,Le.colorSpace);Ae(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(T),V,T.width,T.height):oe?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(T),V,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,V,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(Y,T,oe){let ue=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,Y),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ve=n.get(T.depthTexture);if(ve.__renderTarget=T,(!ve.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ue){if(ve.__webglInit===void 0&&(ve.__webglInit=!0,T.depthTexture.addEventListener("dispose",P)),ve.__webglTexture===void 0){ve.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),J(i.TEXTURE_CUBE_MAP,T.depthTexture);let pe=a.convert(T.depthTexture.format),Me=a.convert(T.depthTexture.type),we;T.depthTexture.format===_n?we=i.DEPTH_COMPONENT24:T.depthTexture.format===bi&&(we=i.DEPTH24_STENCIL8);for(let Te=0;Te<6;Te++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,T.width,T.height,0,pe,Me,null)}}else A(T.depthTexture,0);let Le=ve.__webglTexture,Fe=fe(T),Se=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+oe:i.TEXTURE_2D,V=T.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===_n)Ae(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,Se,Le,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,V,Se,Le,0);else if(T.depthTexture.format===bi)Ae(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,Se,Le,0,Fe):i.framebufferTexture2D(i.FRAMEBUFFER,V,Se,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(Y){let T=n.get(Y),oe=Y.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==Y.depthTexture){let ue=Y.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){let ve=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",ve)};ue.addEventListener("dispose",ve),T.__depthDisposeCallback=ve}T.__boundDepthTexture=ue}if(Y.depthTexture&&!T.__autoAllocateDepthBuffer)if(oe)for(let ue=0;ue<6;ue++)q(T.__webglFramebuffer[ue],Y,ue);else{let ue=Y.texture.mipmaps;ue&&ue.length>0?q(T.__webglFramebuffer[0],Y,0):q(T.__webglFramebuffer,Y,0)}else if(oe){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=i.createRenderbuffer(),I(T.__webglDepthbuffer[ue],Y,!1);else{let ve=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=T.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Le)}}else{let ue=Y.texture.mipmaps;if(ue&&ue.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),I(T.__webglDepthbuffer,Y,!1);else{let ve=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Le)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(Y,T,oe){let ue=n.get(Y);T!==void 0&&b(ue.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),oe!==void 0&&ee(Y)}function W(Y){let T=Y.texture,oe=n.get(Y),ue=n.get(T);Y.addEventListener("dispose",f);let ve=Y.textures,Le=Y.isWebGLCubeRenderTarget===!0,Fe=ve.length>1;if(Fe||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=T.version,r.memory.textures++),Le){oe.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(T.mipmaps&&T.mipmaps.length>0){oe.__webglFramebuffer[Se]=[];for(let V=0;V<T.mipmaps.length;V++)oe.__webglFramebuffer[Se][V]=i.createFramebuffer()}else oe.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){oe.__webglFramebuffer=[];for(let Se=0;Se<T.mipmaps.length;Se++)oe.__webglFramebuffer[Se]=i.createFramebuffer()}else oe.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let Se=0,V=ve.length;Se<V;Se++){let pe=n.get(ve[Se]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),r.memory.textures++)}if(Y.samples>0&&Ae(Y)===!1){oe.__webglMultisampledFramebuffer=i.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let Se=0;Se<ve.length;Se++){let V=ve[Se];oe.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,oe.__webglColorRenderbuffer[Se]);let pe=a.convert(V.format,V.colorSpace),Me=a.convert(V.type),we=C(V.internalFormat,pe,Me,V.normalized,V.colorSpace,Y.isXRRenderTarget===!0),Te=fe(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,we,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,oe.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(oe.__webglDepthRenderbuffer=i.createRenderbuffer(),I(oe.__webglDepthRenderbuffer,Y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Le){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),J(i.TEXTURE_CUBE_MAP,T);for(let Se=0;Se<6;Se++)if(T.mipmaps&&T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)b(oe.__webglFramebuffer[Se][V],Y,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,V);else b(oe.__webglFramebuffer[Se],Y,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);v(T)&&$(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let Se=0,V=ve.length;Se<V;Se++){let pe=ve[Se],Me=n.get(pe),we=i.TEXTURE_2D;(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(we=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,Me.__webglTexture),J(we,pe),b(oe.__webglFramebuffer,Y,pe,i.COLOR_ATTACHMENT0+Se,we,0),v(pe)&&$(we)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Se=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ue.__webglTexture),J(Se,T),T.mipmaps&&T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)b(oe.__webglFramebuffer[V],Y,T,i.COLOR_ATTACHMENT0,Se,V);else b(oe.__webglFramebuffer,Y,T,i.COLOR_ATTACHMENT0,Se,0);v(T)&&$(Se),t.unbindTexture()}Y.depthBuffer&&ee(Y)}function ie(Y){let T=Y.textures;for(let oe=0,ue=T.length;oe<ue;oe++){let ve=T[oe];if(v(ve)){let Le=j(Y),Fe=n.get(ve).__webglTexture;t.bindTexture(Le,Fe),$(Le),t.unbindTexture()}}}let he=[],ce=[];function Re(Y){if(Y.samples>0){if(Ae(Y)===!1){let T=Y.textures,oe=Y.width,ue=Y.height,ve=i.COLOR_BUFFER_BIT,Le=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(Y),Se=T.length>1;if(Se)for(let pe=0;pe<T.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let V=Y.texture.mipmaps;V&&V.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[pe]);let Me=n.get(T[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,oe,ue,0,0,oe,ue,ve,i.NEAREST),l===!0&&(he.length=0,ce.length=0,he.push(i.COLOR_ATTACHMENT0+pe),Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&(he.push(Le),ce.push(Le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let pe=0;pe<T.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[pe]);let Me=n.get(T[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&l){let T=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function fe(Y){return Math.min(s.maxSamples,Y.samples)}function Ae(Y){let T=n.get(Y);return Y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Q(Y){let T=r.render.frame;d.get(Y)!==T&&(d.set(Y,T),Y.update())}function De(Y,T){let oe=Y.colorSpace,ue=Y.format,ve=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||oe!==Ii&&oe!==Ln&&(at.getTransfer(oe)===pt?(ue!==Yt||ve!==en)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",oe)),T}function Ce(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=g,this.resetTextureUnits=R,this.getTextureUnits=N,this.setTextureUnits=m,this.setTexture2D=A,this.setTexture2DArray=E,this.setTexture3D=F,this.setTextureCube=D,this.rebindTextures=se,this.setupRenderTarget=W,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=b,this.useMultisampledRTT=Ae,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function wg(i,e){function t(n,s=Ln){let a,r=at.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===Sr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ul)return i.BYTE;if(n===dl)return i.SHORT;if(n===_i)return i.UNSIGNED_SHORT;if(n===Mr)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===ml)return i.ALPHA;if(n===gl)return i.RGB;if(n===Yt)return i.RGBA;if(n===_n)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===ki)return i.RED;if(n===Tr)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===Ar)return i.RG_INTEGER;if(n===Er)return i.RGBA_INTEGER;if(n===ia||n===sa||n===aa||n===ra)if(r===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ia)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ia)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cr||n===Rr||n===Ir||n===Pr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Cr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ir)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lr||n===Dr||n===Nr||n===Ur||n===Fr||n===oa||n===Or)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Lr||n===Dr)return r===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Nr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ur)return a.COMPRESSED_R11_EAC;if(n===Fr)return a.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return a.COMPRESSED_RG11_EAC;if(n===Or)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kr||n===Br||n===zr||n===Vr||n===Gr||n===Hr||n===Wr||n===qr||n===Xr||n===Yr||n===$r||n===Jr||n===Zr||n===jr)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===kr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Br)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$r)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kr||n===Qr||n===eo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Kr)return r===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===to||n===no||n===la||n===io)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===to)return a.COMPRESSED_RED_RGTC1_EXT;if(n===no)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===io)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Fn{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,p=null,h=null,u=null,M=null,L=typeof XRWebGLBinding<"u",_=new Fl,v={},$=t.getContextAttributes(),j=null,C=null,H=[],y=[],P=new nt,f=null,w=null,O=new Wt;O.viewport=new dt;let X=new Wt;X.viewport=new dt;let te=[O,X],R=new xr,N=null,m=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let k=H[G];return k===void 0&&(k=new us,H[G]=k),k.getTargetRaySpace()},this.getControllerGrip=function(G){let k=H[G];return k===void 0&&(k=new us,H[G]=k),k.getGripSpace()},this.getHand=function(G){let k=H[G];return k===void 0&&(k=new us,H[G]=k),k.getHandSpace()};function g(G){let k=y.indexOf(G.inputSource);if(k===-1)return;let ne=H[k];ne!==void 0&&(ne.update(G.inputSource,G.frame,c||r),ne.dispatchEvent({type:G.type,data:G.inputSource}))}function x(){s.removeEventListener("select",g),s.removeEventListener("selectstart",g),s.removeEventListener("selectend",g),s.removeEventListener("squeeze",g),s.removeEventListener("squeezestart",g),s.removeEventListener("squeezeend",g),s.removeEventListener("end",x),s.removeEventListener("inputsourceschange",A);for(let G=0;G<H.length;G++){let k=y[G];k!==null&&(y[G]=null,H[G].disconnect(k))}N=null,m=null,_.reset();for(let G in v)delete v[G];if(e.setRenderTarget(j),u=null,h=null,p=null,s=null,C=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(f),e.setSize(P.width,P.height,!1),w!==null){let G=w.camera;G.fov=w.fov,G.zoom=w.zoom,G.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){a=G,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return p===null&&L&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(j=e.getRenderTarget(),s.addEventListener("select",g),s.addEventListener("selectstart",g),s.addEventListener("selectend",g),s.addEventListener("squeeze",g),s.addEventListener("squeezestart",g),s.addEventListener("squeezeend",g),s.addEventListener("end",x),s.addEventListener("inputsourceschange",A),$.xrCompatible!==!0&&await t.makeXRCompatible(),f=e.getPixelRatio(),e.getSize(P),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ae=null,b=null;$.depth&&(b=$.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=$.stencil?bi:_n,ae=$.stencil?vs:Pn);let I={colorFormat:t.RGBA8,depthFormat:b,scaleFactor:a};p=this.getBinding(),h=p.createProjectionLayer(I),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),C=new Xt(h.textureWidth,h.textureHeight,{format:Yt,type:en,depthTexture:new kn(h.textureWidth,h.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:$.stencil,colorSpace:e.outputColorSpace,samples:$.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:$.antialias,alpha:!0,depth:$.depth,stencil:$.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),C=new Xt(u.framebufferWidth,u.framebufferHeight,{format:Yt,type:en,colorSpace:e.outputColorSpace,stencilBuffer:$.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function A(G){for(let k=0;k<G.removed.length;k++){let ne=G.removed[k],ae=y.indexOf(ne);ae>=0&&(y[ae]=null,H[ae].disconnect(ne))}for(let k=0;k<G.added.length;k++){let ne=G.added[k],ae=y.indexOf(ne);if(ae===-1){for(let I=0;I<H.length;I++)if(I>=y.length){y.push(ne),ae=I;break}else if(y[I]===null){y[I]=ne,ae=I;break}if(ae===-1)break}let b=H[ae];b&&b.connect(ne)}}let E=new de,F=new de;function D(G,k,ne){E.setFromMatrixPosition(k.matrixWorld),F.setFromMatrixPosition(ne.matrixWorld);let ae=E.distanceTo(F),b=k.projectionMatrix.elements,I=ne.projectionMatrix.elements,q=b[14]/(b[10]-1),ee=b[14]/(b[10]+1),se=(b[9]+1)/b[5],W=(b[9]-1)/b[5],ie=(b[8]-1)/b[0],he=(I[8]+1)/I[0],ce=q*ie,Re=q*he,fe=ae/(-ie+he),Ae=fe*-ie;if(k.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ae),G.translateZ(fe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),b[10]===-1)G.projectionMatrix.copy(k.projectionMatrix),G.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let Q=q+fe,De=ee+fe,Ce=ce-Ae,Y=Re+(ae-Ae),T=se*ee/De*Q,oe=W*ee/De*Q;G.projectionMatrix.makePerspective(Ce,Y,T,oe,Q,De),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function S(G,k){k===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(k.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let k=G.near,ne=G.far;_.texture!==null&&(_.depthNear>0&&(k=_.depthNear),_.depthFar>0&&(ne=_.depthFar)),R.near=X.near=O.near=k,R.far=X.far=O.far=ne,(N!==R.near||m!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,m=R.far),R.layers.mask=G.layers.mask|6,O.layers.mask=R.layers.mask&-5,X.layers.mask=R.layers.mask&-3;let ae=G.parent,b=R.cameras;S(R,ae);for(let I=0;I<b.length;I++)S(b[I],ae);b.length===2?D(R,O,X):R.projectionMatrix.copy(O.projectionMatrix),w===null&&G.isPerspectiveCamera&&(w={camera:G,fov:G.fov,zoom:G.zoom}),U(G,R,ae)};function U(G,k,ne){ne===null?G.matrix.copy(k.matrixWorld):(G.matrix.copy(ne.matrixWorld),G.matrix.invert(),G.matrix.multiply(k.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(k.projectionMatrix),G.projectionMatrixInverse.copy(k.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ka*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(G){l=G,h!==null&&(h.fixedFoveation=G),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(R)},this.getCameraTexture=function(G){return v[G]};let z=null;function J(G,k){if(d=k.getViewerPose(c||r),M=k,d!==null){let ne=d.views;u!==null&&(e.setRenderTargetFramebuffer(C,u.framebuffer),e.setRenderTarget(C));let ae=!1;ne.length!==R.cameras.length&&(R.cameras.length=0,ae=!0);for(let ee=0;ee<ne.length;ee++){let se=ne[ee],W=null;if(u!==null)W=u.getViewport(se);else{let he=p.getViewSubImage(h,se);W=he.viewport,ee===0&&(e.setRenderTargetTextures(C,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(C))}let ie=te[ee];ie===void 0&&(ie=new Wt,ie.layers.enable(ee),ie.viewport=new dt,te[ee]=ie),ie.matrix.fromArray(se.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(se.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(W.x,W.y,W.width,W.height),ee===0&&(R.matrix.copy(ie.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ae===!0&&R.cameras.push(ie)}let b=s.enabledFeatures;if(b&&b.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&L){p=n.getBinding();let ee=p.getDepthInformation(ne[0]);ee&&ee.isValid&&ee.texture&&_.init(ee,s.renderState)}if(b&&b.includes("camera-access")&&L){e.state.unbindTexture(),p=n.getBinding();for(let ee=0;ee<ne.length;ee++){let se=ne[ee].camera;if(se){let W=v[se];W||(W=new Ws,v[se]=W);let ie=p.getCameraImage(se);W.sourceTexture=ie}}}}for(let ne=0;ne<H.length;ne++){let ae=y[ne],b=H[ne];ae!==null&&b!==void 0&&b.update(ae,k,c||r)}z&&z(G,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),M=null}let K=new Uh;K.setAnimationLoop(J),this.setAnimationLoop=function(G){z=G},this.dispose=function(){}}},Eg=new mt,Vh=new je;Vh.set(-1,0,0,0,1,0,0,0,1);function Cg(i,e){function t(_,v){_.matrixAutoUpdate===!0&&_.updateMatrix(),v.value.copy(_.matrix)}function n(_,v){v.color.getRGB(_.fogColor.value,yl(i)),v.isFog?(_.fogNear.value=v.near,_.fogFar.value=v.far):v.isFogExp2&&(_.fogDensity.value=v.density)}function s(_,v,$,j,C){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?a(_,v):v.isMeshLambertMaterial?(a(_,v),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(a(_,v),p(_,v)):v.isMeshPhongMaterial?(a(_,v),d(_,v),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(a(_,v),h(_,v),v.isMeshPhysicalMaterial&&u(_,v,C)):v.isMeshMatcapMaterial?(a(_,v),M(_,v)):v.isMeshDepthMaterial?a(_,v):v.isMeshDistanceMaterial?(a(_,v),L(_,v)):v.isMeshNormalMaterial?a(_,v):v.isLineBasicMaterial?(r(_,v),v.isLineDashedMaterial&&o(_,v)):v.isPointsMaterial?l(_,v,$,j):v.isSpriteMaterial?c(_,v):v.isShadowMaterial?(_.color.value.copy(v.color),_.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function a(_,v){_.opacity.value=v.opacity,v.color&&_.diffuse.value.copy(v.color),v.emissive&&_.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.bumpMap&&(_.bumpMap.value=v.bumpMap,t(v.bumpMap,_.bumpMapTransform),_.bumpScale.value=v.bumpScale,v.side===Qt&&(_.bumpScale.value*=-1)),v.normalMap&&(_.normalMap.value=v.normalMap,t(v.normalMap,_.normalMapTransform),_.normalScale.value.copy(v.normalScale),v.side===Qt&&_.normalScale.value.negate()),v.displacementMap&&(_.displacementMap.value=v.displacementMap,t(v.displacementMap,_.displacementMapTransform),_.displacementScale.value=v.displacementScale,_.displacementBias.value=v.displacementBias),v.emissiveMap&&(_.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,_.emissiveMapTransform)),v.specularMap&&(_.specularMap.value=v.specularMap,t(v.specularMap,_.specularMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest);let $=e.get(v),j=$.envMap,C=$.envMapRotation;j&&(_.envMap.value=j,_.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(C)).transpose(),j.isCubeTexture&&j.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Vh),_.reflectivity.value=v.reflectivity,_.ior.value=v.ior,_.refractionRatio.value=v.refractionRatio),v.lightMap&&(_.lightMap.value=v.lightMap,_.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,_.lightMapTransform)),v.aoMap&&(_.aoMap.value=v.aoMap,_.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,_.aoMapTransform))}function r(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform))}function o(_,v){_.dashSize.value=v.dashSize,_.totalSize.value=v.dashSize+v.gapSize,_.scale.value=v.scale}function l(_,v,$,j){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.size.value=v.size*$,_.scale.value=j*.5,v.map&&(_.map.value=v.map,t(v.map,_.uvTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function c(_,v){_.diffuse.value.copy(v.color),_.opacity.value=v.opacity,_.rotation.value=v.rotation,v.map&&(_.map.value=v.map,t(v.map,_.mapTransform)),v.alphaMap&&(_.alphaMap.value=v.alphaMap,t(v.alphaMap,_.alphaMapTransform)),v.alphaTest>0&&(_.alphaTest.value=v.alphaTest)}function d(_,v){_.specular.value.copy(v.specular),_.shininess.value=Math.max(v.shininess,1e-4)}function p(_,v){v.gradientMap&&(_.gradientMap.value=v.gradientMap)}function h(_,v){_.metalness.value=v.metalness,v.metalnessMap&&(_.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,_.metalnessMapTransform)),_.roughness.value=v.roughness,v.roughnessMap&&(_.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,_.roughnessMapTransform)),v.envMap&&(_.envMapIntensity.value=v.envMapIntensity)}function u(_,v,$){_.ior.value=v.ior,v.sheen>0&&(_.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),_.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(_.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,_.sheenColorMapTransform)),v.sheenRoughnessMap&&(_.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,_.sheenRoughnessMapTransform))),v.clearcoat>0&&(_.clearcoat.value=v.clearcoat,_.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(_.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,_.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(_.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Qt&&_.clearcoatNormalScale.value.negate())),v.dispersion>0&&(_.dispersion.value=v.dispersion),v.retroreflectivity>0&&(_.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(_.iridescence.value=v.iridescence,_.iridescenceIOR.value=v.iridescenceIOR,_.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(_.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,_.iridescenceMapTransform)),v.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),v.transmission>0&&(_.transmission.value=v.transmission,_.transmissionSamplerMap.value=$.texture,_.transmissionSamplerSize.value.set($.width,$.height),v.transmissionMap&&(_.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,_.transmissionMapTransform)),_.thickness.value=v.thickness,v.thicknessMap&&(_.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=v.attenuationDistance,_.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(_.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(_.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=v.specularIntensity,_.specularColor.value.copy(v.specularColor),v.specularColorMap&&(_.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,_.specularColorMapTransform)),v.specularIntensityMap&&(_.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,_.specularIntensityMapTransform))}function M(_,v){v.matcap&&(_.matcap.value=v.matcap)}function L(_,v){let $=e.get(v).light;_.referencePosition.value.setFromMatrixPosition($.matrixWorld),_.nearDistance.value=$.shadow.camera.near,_.farDistance.value=$.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,e,t,n){let s={},a={},r=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,H){let y=H.program;n.uniformBlockBinding(C,y)}function c(C,H){let y=s[C.id];y===void 0&&(_(C),y=d(C),s[C.id]=y,C.addEventListener("dispose",$));let P=H.program;n.updateUBOMapping(C,P);let f=e.render.frame;a[C.id]!==f&&(h(C),a[C.id]=f)}function d(C){let H=p();C.__bindingPointIndex=H;let y=i.createBuffer(),P=C.__size,f=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,f),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,H,y),y}function p(){for(let C=0;C<o;C++)if(r.indexOf(C)===-1)return r.push(C),C;return Ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(C){let H=s[C.id],y=C.uniforms,P=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,H);for(let f=0,w=y.length;f<w;f++){let O=y[f];if(Array.isArray(O))for(let X=0,te=O.length;X<te;X++)u(O[X],f,X,P);else u(O,f,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(C,H,y,P){if(L(C,H,y,P)===!0){let f=C.__offset,w=C.value;if(Array.isArray(w)){let O=0;for(let X=0;X<w.length;X++){let te=w[X],R=v(te);M(te,C.__data,O),typeof te!="number"&&typeof te!="boolean"&&!te.isMatrix3&&!ArrayBuffer.isView(te)&&(O+=R.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(w,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,f,C.__data)}}function M(C,H,y){typeof C=="number"||typeof C=="boolean"?H[0]=C:C.isMatrix3?(H[0]=C.elements[0],H[1]=C.elements[1],H[2]=C.elements[2],H[3]=0,H[4]=C.elements[3],H[5]=C.elements[4],H[6]=C.elements[5],H[7]=0,H[8]=C.elements[6],H[9]=C.elements[7],H[10]=C.elements[8],H[11]=0):ArrayBuffer.isView(C)?H.set(new C.constructor(C.buffer,C.byteOffset,H.length)):C.toArray(H,y)}function L(C,H,y,P){let f=C.value,w=H+"_"+y;if(P[w]===void 0)return typeof f=="number"||typeof f=="boolean"?P[w]=f:ArrayBuffer.isView(f)?P[w]=f.slice():P[w]=f.clone(),!0;{let O=P[w];if(typeof f=="number"||typeof f=="boolean"){if(O!==f)return P[w]=f,!0}else{if(ArrayBuffer.isView(f))return!0;if(O.equals(f)===!1)return O.copy(f),!0}}return!1}function _(C){let H=C.uniforms,y=0,P=16;for(let w=0,O=H.length;w<O;w++){let X=Array.isArray(H[w])?H[w]:[H[w]];for(let te=0,R=X.length;te<R;te++){let N=X[te],m=Array.isArray(N.value)?N.value:[N.value];for(let g=0,x=m.length;g<x;g++){let A=m[g],E=v(A),F=y%P,D=F%E.boundary,S=F+D;y+=D,S!==0&&P-S<E.storage&&(y+=P-S),N.__data=new Float32Array(E.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=E.storage}}}let f=y%P;return f>0&&(y+=P-f),C.__size=y,C.__cache={},this}function v(C){let H={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(H.boundary=4,H.storage=4):C.isVector2?(H.boundary=8,H.storage=8):C.isVector3||C.isColor?(H.boundary=16,H.storage=12):C.isVector4?(H.boundary=16,H.storage=16):C.isMatrix3?(H.boundary=48,H.storage=48):C.isMatrix4?(H.boundary=64,H.storage=64):C.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(H.boundary=16,H.storage=C.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",C),H}function $(C){let H=C.target;H.removeEventListener("dispose",$);let y=r.indexOf(H.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[H.id]),delete s[H.id],delete a[H.id]}function j(){for(let C in s)i.deleteBuffer(s[C]);r=[],s={},a={}}return{bind:l,update:c,dispose:j}}var Ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zn=null;function Pg(){return zn===null&&(zn=new nn(Ig,16,16,Mi,dn),zn.name="DFG_LUT",zn.minFilter=_t,zn.magFilter=_t,zn.wrapS=yn,zn.wrapT=yn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}var co=class{constructor(e={}){let{canvas:t=nh(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:u=en}=e;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=r;let L=u,_=new Set([Er,Ar,Tr]),v=new Set([en,Pn,_i,vs,Sr,wr]),$=new Uint32Array(4),j=new Int32Array(4),C=new de,H=null,y=null,P=[],f=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,X=!1,te=null,R=null,N=null,m=null;this._outputColorSpace=cn;let g=0,x=0,A=null,E=-1,F=null,D=new dt,S=new dt,U=null,z=new ct(0),J=0,K=t.width,G=t.height,k=1,ne=null,ae=null,b=new dt(0,0,K,G),I=new dt(0,0,K,G),q=!1,ee=new Ni,se=!1,W=!1,ie=new mt,he=new de,ce=new dt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Ae(){return A===null?k:1}let Q=n;function De(B,le){return t.getContext(B,le)}let Ce,Y,T,oe,ue,ve,Le,Fe,Se,V,pe,Me,we,Te,Ie,Ue,ye,re,Pe,xe,Ne,Oe,Ee;try{let B={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",rn,!1),Q===null){let le="webgl2";if(Q=De(le,B),Q===null)throw De(le)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(B){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",rn,!1),Ze("WebGLRenderer: "+B.message),B}function He(){Ce=new km(Q),Ce.init(),Ne=new wg(Q,Ce),Y=new Cm(Q,Ce,e,Ne),T=new Mg(Q,Ce),Y.reversedDepthBuffer&&h&&T.buffers.depth.setReversed(!0),R=Q.createFramebuffer(),N=Q.createFramebuffer(),m=Q.createFramebuffer(),oe=new Vm(Q),ue=new lg,ve=new Sg(Q,Ce,T,ue,Y,Ne,oe),Le=new Om(O),Fe=new Gd(Q),Oe=new Am(Q,Fe),Se=new Bm(Q,Fe,oe,Oe),V=new Hm(Q,Se,Fe,Oe,oe),re=new Gm(Q,Y,ve),Ie=new Rm(ue),pe=new og(O,Le,Ce,Y,Oe,Ie),Me=new Cg(O,ue),we=new hg,Te=new gg(Ce),ye=new Tm(O,Le,T,V,M,l),Ue=new bg(O,V,Y),Ee=new Rg(Q,oe,Y,T),Pe=new Em(Q,Ce,oe),xe=new zm(Q,Ce,oe),oe.programs=pe.programs,O.capabilities=Y,O.extensions=Ce,O.properties=ue,O.renderLists=we,O.shadowMap=Ue,O.state=T,O.info=oe}L!==en&&(w=new qm(L,t.width,t.height,o,s,a));let ke=new Ol(O,Q);this.xr=ke,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let B=Ce.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Ce.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(B){B!==void 0&&(k=B,this.setSize(K,G,!1))},this.getSize=function(B){return B.set(K,G)},this.setSize=function(B,le,_e=!0){if(ke.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}K=B,G=le,t.width=Math.floor(B*k),t.height=Math.floor(le*k),_e===!0&&(t.style.width=B+"px",t.style.height=le+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,B,le)},this.getDrawingBufferSize=function(B){return B.set(K*k,G*k).floor()},this.setDrawingBufferSize=function(B,le,_e){K=B,G=le,k=_e,t.width=Math.floor(B*_e),t.height=Math.floor(le*_e),this.setViewport(0,0,B,le)},this.setEffects=function(B){if(L===en){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let le=0;le<B.length;le++)if(B[le].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(D)},this.getViewport=function(B){return B.copy(b)},this.setViewport=function(B,le,_e,me){B.isVector4?b.set(B.x,B.y,B.z,B.w):b.set(B,le,_e,me),T.viewport(D.copy(b).multiplyScalar(k).round())},this.getScissor=function(B){return B.copy(I)},this.setScissor=function(B,le,_e,me){B.isVector4?I.set(B.x,B.y,B.z,B.w):I.set(B,le,_e,me),T.scissor(S.copy(I).multiplyScalar(k).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(B){T.setScissorTest(q=B)},this.setOpaqueSort=function(B){ne=B},this.setTransparentSort=function(B){ae=B},this.getClearColor=function(B){return B.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(B=!0,le=!0,_e=!0){let me=0;if(B){let ge=!1;if(A!==null){let Ge=A.texture.format;ge=_.has(Ge)}if(ge){let Ge=A.texture.type,qe=v.has(Ge),Ve=ye.getClearColor(),Xe=ye.getClearAlpha(),$e=Ve.r,et=Ve.g,st=Ve.b;qe?($[0]=$e,$[1]=et,$[2]=st,$[3]=Xe,Q.clearBufferuiv(Q.COLOR,0,$)):(j[0]=$e,j[1]=et,j[2]=st,j[3]=Xe,Q.clearBufferiv(Q.COLOR,0,j))}else me|=Q.COLOR_BUFFER_BIT}le&&(me|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_e&&(me|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),me!==0&&Q.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),te=B},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",rn,!1),ye.dispose(),we.dispose(),Te.dispose(),ue.dispose(),Le.dispose(),V.dispose(),Oe.dispose(),Ee.dispose(),pe.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",$l),ke.removeEventListener("sessionend",Jl),wi.stop()};function ot(B){B.preventDefault(),Fs("WebGLRenderer: Context Lost."),X=!0}function it(){Fs("WebGLRenderer: Context Restored."),X=!1;let B=oe.autoReset,le=Ue.enabled,_e=Ue.autoUpdate,me=Ue.needsUpdate,ge=Ue.type;He(),oe.autoReset=B,Ue.enabled=le,Ue.autoUpdate=_e,Ue.needsUpdate=me,Ue.type=ge}function rn(B){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function mn(B){let le=B.target;le.removeEventListener("dispose",mn),vo(le)}function vo(B){gn(B),ue.remove(B)}function gn(B){let le=ue.get(B).programs;le!==void 0&&(le.forEach(function(_e){pe.releaseProgram(_e)}),B.isShaderMaterial&&pe.releaseShaderCache(B))}this.renderBufferDirect=function(B,le,_e,me,ge,Ge){le===null&&(le=Re);let qe=ge.isMesh&&ge.matrixWorld.determinantAffine()<0,Ve=Ou(B,le,_e,me,ge);T.setMaterial(me,qe);let Xe=_e.index,$e=1;if(me.wireframe===!0){if(Xe=Se.getWireframeAttribute(_e),Xe===void 0)return;$e=2}let et=_e.drawRange,st=_e.attributes.position,Ye=et.start*$e,ft=(et.start+et.count)*$e;Ge!==null&&(Ye=Math.max(Ye,Ge.start*$e),ft=Math.min(ft,(Ge.start+Ge.count)*$e)),Xe!==null?(Ye=Math.max(Ye,0),ft=Math.min(ft,Xe.count)):st!=null&&(Ye=Math.max(Ye,0),ft=Math.min(ft,st.count));let Nt=ft-Ye;if(Nt<0||Nt===1/0)return;Oe.setup(ge,me,Ve,_e,Xe);let At,Mt=Pe;if(Xe!==null&&(At=Fe.get(Xe),Mt=xe,Mt.setIndex(At)),ge.isMesh)me.wireframe===!0?(T.setLineWidth(me.wireframeLinewidth*Ae()),Mt.setMode(Q.LINES)):Mt.setMode(Q.TRIANGLES);else if(ge.isLine){let Vt=me.linewidth;Vt===void 0&&(Vt=1),T.setLineWidth(Vt*Ae()),ge.isLineSegments?Mt.setMode(Q.LINES):ge.isLineLoop?Mt.setMode(Q.LINE_LOOP):Mt.setMode(Q.LINE_STRIP)}else ge.isPoints?Mt.setMode(Q.POINTS):ge.isSprite&&Mt.setMode(Q.TRIANGLES);if(ge.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Mt.renderMultiDraw(ge._multiDrawStarts,ge._multiDrawCounts,ge._multiDrawCount);else{let Vt=ge._multiDrawStarts,We=ge._multiDrawCounts,Jt=ge._multiDrawCount,lt=Xe?Fe.get(Xe).bytesPerElement:1,vn=ue.get(me).currentProgram.getUniforms();for(let Dn=0;Dn<Jt;Dn++)vn.setValue(Q,"_gl_DrawID",Dn),Mt.render(Vt[Dn]/lt,We[Dn])}else if(ge.isInstancedMesh)Mt.renderInstances(Ye,Nt,ge.count);else if(_e.isInstancedBufferGeometry){let Vt=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,We=Math.min(_e.instanceCount,Vt);Mt.renderInstances(Ye,Nt,We)}else Mt.render(Ye,Nt)};function Yl(B,le,_e,me){te!==null&&B.isNodeMaterial&&te.setObject(me,B),se===!0&&Ie.setState(B,_e,!1),B.transparent===!0&&B.side===Ct&&B.forceSinglePass===!1?(B.side=Qt,B.needsUpdate=!0,_a(B,le,me),B.side=xi,B.needsUpdate=!0,_a(B,le,me),B.side=Ct):_a(B,le,me)}this.compile=function(B,le,_e=null){_e===null&&(_e=B),te!==null&&te.renderStart(B,le,_e),y=Te.get(_e),y.init(le),f.push(y),_e.traverseVisible(function(ge){ge.isLight&&ge.layers.test(le.layers)&&(y.pushLight(ge),ge.castShadow&&y.pushShadow(ge))}),B!==_e&&B.traverseVisible(function(ge){ge.isLight&&ge.layers.test(le.layers)&&(y.pushLight(ge),ge.castShadow&&y.pushShadow(ge))}),y.setupLights(),te!==null&&te.updateLights(y.state.lightsArray),W=this.localClippingEnabled,se=Ie.init(this.clippingPlanes,W),se===!0&&Ie.setGlobalState(this.clippingPlanes,le),te!==null&&Ue.render(y.state.shadowsArray,_e,le);let me=new Set;return B.traverse(function(ge){if(!(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite))return;let Ge=ge.material;if(Ge)if(Array.isArray(Ge))for(let qe=0;qe<Ge.length;qe++){let Ve=Ge[qe];Yl(Ve,_e,le,ge),me.add(Ve)}else Yl(Ge,_e,le,ge),me.add(Ge)}),y=f.pop(),te!==null&&te.renderEnd(),me},this.compileAsync=function(B,le,_e=null){let me=this.compile(B,le,_e);return new Promise(ge=>{function Ge(){if(me.forEach(function(qe){let Xe=ue.get(qe).currentProgram;(Xe===void 0||Xe.isReady())&&me.delete(qe)}),me.size===0){ge(B);return}setTimeout(Ge,10)}Ce.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let xo=null;function Uu(B){xo&&xo(B)}function $l(){wi.stop()}function Jl(){wi.start()}let wi=new Uh;wi.setAnimationLoop(Uu),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(B){xo=B,ke.setAnimationLoop(B),B===null?wi.stop():wi.start()},ke.addEventListener("sessionstart",$l),ke.addEventListener("sessionend",Jl),this.render=function(B,le){if(le!==void 0&&le.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;te!==null&&te.renderStart(B,le);let _e=ke.enabled===!0&&ke.isPresenting===!0,me=w!==null&&(A===null||_e)&&w.begin(O,A);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(le),le=ke.getCamera()),B.isScene===!0&&B.onBeforeRender(O,B,le,A),y=Te.get(B,f.length),y.init(le),y.state.textureUnits=ve.getTextureUnits(),f.push(y),ie.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),ee.setFromProjectionMatrix(ie,Cn,le.reversedDepth),W=this.localClippingEnabled,se=Ie.init(this.clippingPlanes,W),H=we.get(B,P.length),H.init(),P.push(H),ke.enabled===!0&&ke.isPresenting===!0){let qe=O.xr.getDepthSensingMesh();qe!==null&&yo(qe,le,-1/0,O.sortObjects)}yo(B,le,0,O.sortObjects),H.finish(),te!==null&&te.updateLights(y.state.lightsArray),O.sortObjects===!0&&H.sort(ne,ae),fe=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,fe&&ye.addToRenderList(H,B),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),se===!0&&Ie.beginShadows();let ge=y.state.shadowsArray;if(Ue.render(ge,B,le),se===!0&&Ie.endShadows(),(me&&w.hasRenderPass())===!1){let qe=H.opaque,Ve=H.transmissive;if(y.setupLights(),le.isArrayCamera){let Xe=le.cameras;if(Ve.length>0)for(let $e=0,et=Xe.length;$e<et;$e++){let st=Xe[$e];jl(qe,Ve,B,st)}fe&&ye.render(B);for(let $e=0,et=Xe.length;$e<et;$e++){let st=Xe[$e];Zl(H,B,st,st.viewport)}}else Ve.length>0&&jl(qe,Ve,B,le),fe&&ye.render(B),Zl(H,B,le)}A!==null&&x===0&&(ve.updateMultisampleRenderTarget(A),ve.updateRenderTargetMipmap(A)),me&&w.end(O),B.isScene===!0&&B.onAfterRender(O,B,le),Oe.resetDefaultState(),E=-1,F=null,f.pop(),f.length>0?(y=f[f.length-1],ve.setTextureUnits(y.state.textureUnits),se===!0&&Ie.setGlobalState(O.clippingPlanes,y.state.camera)):y=null,P.pop(),P.length>0?H=P[P.length-1]:H=null,te!==null&&te.renderEnd()};function yo(B,le,_e,me){if(B.visible===!1)return;if(B.layers.test(le.layers)){if(B.isGroup)_e=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(le);else if(B.isLightProbeGrid)y.pushLightProbeGrid(B);else if(B.isLight)y.pushLight(B),B.castShadow&&y.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||B.intersectsFrustum(ee)){me&&ce.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ie);let qe=V.update(B),Ve=B.material;Ve.visible&&H.push(B,qe,Ve,_e,ce.z,null,le)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||B.intersectsFrustum(ee))){let qe=V.update(B),Ve=B.material;if(me&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),ce.copy(B.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),ce.copy(qe.boundingSphere.center)),ce.applyMatrix4(B.matrixWorld).applyMatrix4(ie)),Array.isArray(Ve)){let Xe=qe.groups;for(let $e=0,et=Xe.length;$e<et;$e++){let st=Xe[$e],Ye=Ve[st.materialIndex];Ye&&Ye.visible&&H.push(B,qe,Ye,_e,ce.z,st,le)}}else Ve.visible&&H.push(B,qe,Ve,_e,ce.z,null,le)}}let Ge=B.children;for(let qe=0,Ve=Ge.length;qe<Ve;qe++)yo(Ge[qe],le,_e,me)}function Zl(B,le,_e,me){let{opaque:ge,transmissive:Ge,transparent:qe}=B;y.setupLightsView(_e),se===!0&&Ie.setGlobalState(O.clippingPlanes,_e),me&&T.viewport(D.copy(me)),ge.length>0&&ya(ge,le,_e),Ge.length>0&&ya(Ge,le,_e),qe.length>0&&ya(qe,le,_e),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function jl(B,le,_e,me){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[me.id]===void 0){let Ye=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[me.id]=new Xt(1,1,{generateMipmaps:!0,type:Ye?dn:en,minFilter:Sn,samples:Math.max(4,Y.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Ge=y.state.transmissionRenderTarget[me.id],qe=me.viewport||D;Ge.setSize(qe.z*O.transmissionResolutionScale,qe.w*O.transmissionResolutionScale);let Ve=O.getRenderTarget(),Xe=O.getActiveCubeFace(),$e=O.getActiveMipmapLevel();O.setRenderTarget(Ge),O.getClearColor(z),J=O.getClearAlpha(),J<1&&O.setClearColor(16777215,.5),O.clear(),fe&&ye.render(_e);let et=O.toneMapping;O.toneMapping=In;let st=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),y.setupLightsView(me),se===!0&&Ie.setGlobalState(O.clippingPlanes,me),ya(B,_e,me),ve.updateMultisampleRenderTarget(Ge),ve.updateRenderTargetMipmap(Ge),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ft=0,Nt=le.length;ft<Nt;ft++){let At=le[ft],{object:Mt,geometry:Vt,material:We,group:Jt}=At;if(We.side===Ct&&Mt.layers.test(me.layers)){let lt=We.side;We.side=Qt,We.needsUpdate=!0,Kl(Mt,_e,me,Vt,We,Jt),We.side=lt,We.needsUpdate=!0,Ye=!0}}Ye===!0&&(ve.updateMultisampleRenderTarget(Ge),ve.updateRenderTargetMipmap(Ge))}O.setRenderTarget(Ve,Xe,$e),O.setClearColor(z,J),st!==void 0&&(me.viewport=st),O.toneMapping=et}function ya(B,le,_e){let me=le.isScene===!0?le.overrideMaterial:null;for(let ge=0,Ge=B.length;ge<Ge;ge++){let qe=B[ge],{object:Ve,geometry:Xe,group:$e}=qe,et=qe.material;et.allowOverride===!0&&me!==null&&(et=me),Ve.layers.test(_e.layers)&&Kl(Ve,le,_e,Xe,et,$e)}}function Kl(B,le,_e,me,ge,Ge){te!==null&&ge.isNodeMaterial&&te.setObject(B,ge),B.onBeforeRender(O,le,_e,me,ge,Ge),B.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ge.onBeforeRender(O,le,_e,me,B,Ge),ge.transparent===!0&&ge.side===Ct&&ge.forceSinglePass===!1?(ge.side=Qt,ge.needsUpdate=!0,O.renderBufferDirect(_e,le,me,ge,B,Ge),ge.side=xi,ge.needsUpdate=!0,O.renderBufferDirect(_e,le,me,ge,B,Ge),ge.side=Ct):O.renderBufferDirect(_e,le,me,ge,B,Ge),B.onAfterRender(O,le,_e,me,ge,Ge)}function _a(B,le,_e){le.isScene!==!0&&(le=Re);let me=ue.get(B),ge=y.state.lights,Ge=y.state.shadowsArray,qe=ge.state.version,Ve=pe.getParameters(B,ge.state,Ge,le,_e,y.state.lightProbeGridArray),Xe=pe.getProgramCacheKey(Ve),$e=me.programs;me.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?le.environment:null,me.fog=le.fog;let et=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;me.envMap=Le.get(B.envMap||me.environment,et),me.envMapRotation=me.environment!==null&&B.envMap===null?le.environmentRotation:B.envMapRotation,$e===void 0&&(B.addEventListener("dispose",mn),$e=new Map,me.programs=$e);let st=$e.get(Xe);if(st!==void 0){if(me.currentProgram===st&&me.lightsStateVersion===qe)return ec(B,Ve),st}else Ve.uniforms=pe.getUniforms(B),te!==null&&B.isNodeMaterial&&te.build(B,_e,Ve),B.onBeforeCompile(Ve,O),st=pe.acquireProgram(Ve,Xe),$e.set(Xe,st),me.uniforms=Ve.uniforms;let Ye=me.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Ye.clippingPlanes=Ie.uniform),ec(B,Ve),me.needsLights=Bu(B),me.lightsStateVersion=qe,me.needsLights&&(Ye.ambientLightColor.value=ge.state.ambient,Ye.lightProbe.value=ge.state.probe,Ye.sunLights.value=ge.state.sun,Ye.sunLightShadows.value=ge.state.sunShadow,Ye.directionalLights.value=ge.state.directional,Ye.directionalLightShadows.value=ge.state.directionalShadow,Ye.spotLights.value=ge.state.spot,Ye.spotLightShadows.value=ge.state.spotShadow,Ye.rectAreaLights.value=ge.state.rectArea,Ye.ltc_1.value=ge.state.rectAreaLTC1,Ye.ltc_2.value=ge.state.rectAreaLTC2,Ye.pointLights.value=ge.state.point,Ye.pointLightShadows.value=ge.state.pointShadow,Ye.hemisphereLights.value=ge.state.hemi,Ye.sunShadowMatrix.value=ge.state.sunShadowMatrix,Ye.sunShadowCascade.value=ge.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ge.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ge.state.spotLightMatrix,Ye.spotLightMap.value=ge.state.spotLightMap,Ye.pointShadowMatrix.value=ge.state.pointShadowMatrix),me.lightProbeGrid=y.state.lightProbeGridArray.length>0,me.currentProgram=st,me.uniformsList=null,st}function Ql(B){if(B.uniformsList===null){let le=B.currentProgram.getUniforms();B.uniformsList=bs.seqWithValue(le.seq,B.uniforms)}return B.uniformsList}function ec(B,le){let _e=ue.get(B);_e.outputColorSpace=le.outputColorSpace,_e.batching=le.batching,_e.batchingColor=le.batchingColor,_e.instancing=le.instancing,_e.instancingColor=le.instancingColor,_e.instancingMorph=le.instancingMorph,_e.skinning=le.skinning,_e.morphTargets=le.morphTargets,_e.morphNormals=le.morphNormals,_e.morphColors=le.morphColors,_e.morphTargetsCount=le.morphTargetsCount,_e.numClippingPlanes=le.numClippingPlanes,_e.numIntersection=le.numClipIntersection,_e.vertexAlphas=le.vertexAlphas,_e.vertexTangents=le.vertexTangents,_e.toneMapping=le.toneMapping}function Fu(B,le){if(B.length===0)return null;if(B.length===1)return B[0].texture!==null?B[0]:null;C.setFromMatrixPosition(le.matrixWorld);for(let _e=0,me=B.length;_e<me;_e++){let ge=B[_e];if(ge.texture!==null&&ge.boundingBox.containsPoint(C))return ge}return null}function Ou(B,le,_e,me,ge){le.isScene!==!0&&(le=Re),ve.resetTextureUnits();let Ge=le.fog,qe=me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial?le.environment:null,Ve=A===null?O.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:at.workingColorSpace,Xe=me.isMeshStandardMaterial||me.isMeshLambertMaterial&&!me.envMap||me.isMeshPhongMaterial&&!me.envMap,$e=Le.get(me.envMap||qe,Xe),et=me.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,st=!!_e.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),Ye=!!_e.morphAttributes.position,ft=!!_e.morphAttributes.normal,Nt=!!_e.morphAttributes.color,At=In;me.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(At=O.toneMapping);let Mt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,Vt=Mt!==void 0?Mt.length:0,We=ue.get(me),Jt=y.state.lights;if(se===!0&&(W===!0||B!==F)){let St=B===F&&me.id===E;Ie.setState(me,B,St)}let lt=!1;me.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Jt.state.version||We.outputColorSpace!==Ve||ge.isBatchedMesh&&We.batching===!1||!ge.isBatchedMesh&&We.batching===!0||ge.isBatchedMesh&&We.batchingColor===!0&&ge._colorsTexture===null||ge.isBatchedMesh&&We.batchingColor===!1&&ge._colorsTexture!==null||ge.isInstancedMesh&&We.instancing===!1||!ge.isInstancedMesh&&We.instancing===!0||ge.isSkinnedMesh&&We.skinning===!1||!ge.isSkinnedMesh&&We.skinning===!0||ge.isInstancedMesh&&We.instancingColor===!0&&ge.instanceColor===null||ge.isInstancedMesh&&We.instancingColor===!1&&ge.instanceColor!==null||ge.isInstancedMesh&&We.instancingMorph===!0&&ge.morphTexture===null||ge.isInstancedMesh&&We.instancingMorph===!1&&ge.morphTexture!==null||We.envMap!==$e||me.fog===!0&&We.fog!==Ge||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Ie.numPlanes||We.numIntersection!==Ie.numIntersection)||We.vertexAlphas!==et||We.vertexTangents!==st||We.morphTargets!==Ye||We.morphNormals!==ft||We.morphColors!==Nt||We.toneMapping!==At||We.morphTargetsCount!==Vt||!!We.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(lt=!0):(lt=!0,We.__version=me.version);let vn=We.currentProgram;lt===!0&&(vn=_a(me,le,ge),te&&me.isNodeMaterial&&te.onUpdateProgram(me,vn,We));let Dn=!1,Qn=!1,qi=!1,xt=vn.getUniforms(),Lt=We.uniforms;if(T.useProgram(vn.program)&&(Dn=!0,Qn=!0,qi=!0),me.id!==E&&(E=me.id,Qn=!0),We.needsLights){let St=Fu(y.state.lightProbeGridArray,ge);We.lightProbeGrid!==St&&(We.lightProbeGrid=St,Qn=!0)}if(Dn||F!==B){T.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),xt.setValue(Q,"projectionMatrix",B.projectionMatrix),xt.setValue(Q,"viewMatrix",B.matrixWorldInverse);let ti=xt.map.cameraPosition;ti!==void 0&&ti.setValue(Q,he.setFromMatrixPosition(B.matrixWorld)),Y.logarithmicDepthBuffer&&xt.setValue(Q,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&xt.setValue(Q,"isOrthographic",B.isOrthographicCamera===!0),F!==B&&(F=B,Qn=!0,qi=!0)}if(We.needsLights&&(Jt.state.sunShadowMap.length>0&&xt.setValue(Q,"sunShadowMap",Jt.state.sunShadowMap,ve),Jt.state.directionalShadowMap.length>0&&xt.setValue(Q,"directionalShadowMap",Jt.state.directionalShadowMap,ve),Jt.state.spotShadowMap.length>0&&xt.setValue(Q,"spotShadowMap",Jt.state.spotShadowMap,ve),Jt.state.pointShadowMap.length>0&&xt.setValue(Q,"pointShadowMap",Jt.state.pointShadowMap,ve)),ge.isSkinnedMesh){xt.setOptional(Q,ge,"bindMatrix"),xt.setOptional(Q,ge,"bindMatrixInverse");let St=ge.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),xt.setValue(Q,"boneTexture",St.boneTexture,ve))}ge.isBatchedMesh&&(xt.setOptional(Q,ge,"batchingTexture"),xt.setValue(Q,"batchingTexture",ge._matricesTexture,ve),xt.setOptional(Q,ge,"batchingIdTexture"),xt.setValue(Q,"batchingIdTexture",ge._indirectTexture,ve),xt.setOptional(Q,ge,"batchingColorTexture"),ge._colorsTexture!==null&&xt.setValue(Q,"batchingColorTexture",ge._colorsTexture,ve));let ei=_e.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&re.update(ge,_e,vn),(Qn||We.receiveShadow!==ge.receiveShadow)&&(We.receiveShadow=ge.receiveShadow,xt.setValue(Q,"receiveShadow",ge.receiveShadow)),(me.isMeshStandardMaterial||me.isMeshLambertMaterial||me.isMeshPhongMaterial)&&me.envMap===null&&le.environment!==null&&(Lt.envMapIntensity.value=le.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=Pg()),Qn){if(xt.setValue(Q,"toneMappingExposure",O.toneMappingExposure),We.needsLights&&ku(Lt,qi),Ge&&me.fog===!0&&Me.refreshFogUniforms(Lt,Ge),Me.refreshMaterialUniforms(Lt,me,k,G,y.state.transmissionRenderTarget[B.id]),We.needsLights&&We.lightProbeGrid){let St=We.lightProbeGrid;Lt.probesSH.value=St.texture,Lt.probesMin.value.copy(St.boundingBox.min),Lt.probesMax.value.copy(St.boundingBox.max),Lt.probesResolution.value.copy(St.resolution)}bs.upload(Q,Ql(We),Lt,ve)}if(me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(bs.upload(Q,Ql(We),Lt,ve),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&xt.setValue(Q,"center",ge.center),xt.setValue(Q,"modelViewMatrix",ge.modelViewMatrix),xt.setValue(Q,"normalMatrix",ge.normalMatrix),xt.setValue(Q,"modelMatrix",ge.matrixWorld),me.uniformsGroups!==void 0){let St=me.uniformsGroups;for(let ti=0,Xi=St.length;ti<Xi;ti++){let nc=St[ti];Ee.update(nc,vn),Ee.bind(nc,vn)}}return vn}function ku(B,le){B.ambientLightColor.needsUpdate=le,B.lightProbe.needsUpdate=le,B.sunLights.needsUpdate=le,B.sunLightShadows.needsUpdate=le,B.directionalLights.needsUpdate=le,B.directionalLightShadows.needsUpdate=le,B.pointLights.needsUpdate=le,B.pointLightShadows.needsUpdate=le,B.spotLights.needsUpdate=le,B.spotLightShadows.needsUpdate=le,B.rectAreaLights.needsUpdate=le,B.hemisphereLights.needsUpdate=le}function Bu(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(B,le,_e){let me=ue.get(B);me.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),ue.get(B.texture).__webglTexture=le,ue.get(B.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:_e,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,le){let _e=ue.get(B);_e.__webglFramebuffer=le,_e.__useDefaultFramebuffer=le===void 0},this.setRenderTarget=function(B,le=0,_e=0){A=B,g=le,x=_e;let me=null,ge=!1,Ge=!1;if(B){let Ve=ue.get(B);if(Ve.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(Q.FRAMEBUFFER,Ve.__webglFramebuffer),D.copy(B.viewport),S.copy(B.scissor),U=B.scissorTest,T.viewport(D),T.scissor(S),T.setScissorTest(U),E=-1;return}else if(Ve.__webglFramebuffer===void 0)ve.setupRenderTarget(B);else if(Ve.__hasExternalTextures)ve.rebindTextures(B,ue.get(B.texture).__webglTexture,ue.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let et=B.depthTexture;if(Ve.__boundDepthTexture!==et){if(et!==null&&ue.has(et)&&(B.width!==et.image.width||B.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(B)}}let Xe=B.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ge=!0);let $e=ue.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray($e[le])?me=$e[le][_e]:me=$e[le],ge=!0):B.samples>0&&ve.useMultisampledRTT(B)===!1?me=ue.get(B).__webglMultisampledFramebuffer:Array.isArray($e)?me=$e[_e]:me=$e,D.copy(B.viewport),S.copy(B.scissor),U=B.scissorTest}else D.copy(b).multiplyScalar(k).floor(),S.copy(I).multiplyScalar(k).floor(),U=q;if(_e!==0&&(me=R),T.bindFramebuffer(Q.FRAMEBUFFER,me)&&T.drawBuffers(B,me),T.viewport(D),T.scissor(S),T.setScissorTest(U),ge){let Ve=ue.get(B.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ve.__webglTexture,_e)}else if(Ge){let Ve=le;for(let Xe=0;Xe<B.textures.length;Xe++){let $e=ue.get(B.textures[Xe]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,_e,Ve)}}else if(B!==null&&_e!==0){let Ve=ue.get(B.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ve.__webglTexture,_e)}E=-1};function tc(B){let le=ue.get(B);return(le.__readFormat!==B.format||le.__readType!==B.type)&&(le.__readFormat=B.format,le.__readType=B.type,le.__formatReadable=Y.textureFormatReadable(B.format),le.__typeReadable=Y.textureTypeReadable(B.type)),le}this.readRenderTargetPixels=function(B,le,_e,me,ge,Ge,qe,Ve=0){if(!(B&&B.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ue.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&qe!==void 0&&(Xe=Xe[qe]),Xe){T.bindFramebuffer(Q.FRAMEBUFFER,Xe);try{let $e=B.textures[Ve],et=$e.format,st=$e.type;B.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ve);let Ye=tc($e);if(Ye.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=B.width-me&&_e>=0&&_e<=B.height-ge&&Q.readPixels(le,_e,me,ge,Ne.convert(et),Ne.convert(st),Ge)}finally{let $e=A!==null?ue.get(A).__webglFramebuffer:null;T.bindFramebuffer(Q.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(B,le,_e,me,ge,Ge,qe,Ve=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ue.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&qe!==void 0&&(Xe=Xe[qe]),Xe)if(le>=0&&le<=B.width-me&&_e>=0&&_e<=B.height-ge){T.bindFramebuffer(Q.FRAMEBUFFER,Xe);let $e=B.textures[Ve],et=$e.format,st=$e.type;B.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ve);let Ye=tc($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ft),Q.bufferData(Q.PIXEL_PACK_BUFFER,Ge.byteLength,Q.STREAM_READ),Q.readPixels(le,_e,me,ge,Ne.convert(et),Ne.convert(st),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);let Nt=A!==null?ue.get(A).__webglFramebuffer:null;T.bindFramebuffer(Q.FRAMEBUFFER,Nt);let At=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await sh(Q,At,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,ft),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Ge),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(ft),Q.deleteSync(At),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,le=null,_e=0){let me=Math.pow(2,-_e),ge=Math.floor(B.image.width*me),Ge=Math.floor(B.image.height*me),qe=le!==null?le.x:0,Ve=le!==null?le.y:0;ve.setTexture2D(B,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,_e,0,0,qe,Ve,ge,Ge),T.unbindTexture()},this.copyTextureToTexture=function(B,le,_e=null,me=null,ge=0,Ge=0){let qe,Ve,Xe,$e,et,st,Ye,ft,Nt,At=B.isCompressedTexture?B.mipmaps[Ge]:B.image;if(_e!==null)qe=_e.max.x-_e.min.x,Ve=_e.max.y-_e.min.y,Xe=_e.isBox3?_e.max.z-_e.min.z:1,$e=_e.min.x,et=_e.min.y,st=_e.isBox3?_e.min.z:0;else{let Lt=Math.pow(2,-ge);qe=Math.floor(At.width*Lt),Ve=Math.floor(At.height*Lt),B.isDataArrayTexture?Xe=At.depth:B.isData3DTexture?Xe=Math.floor(At.depth*Lt):Xe=1,$e=0,et=0,st=0}me!==null?(Ye=me.x,ft=me.y,Nt=me.z):(Ye=0,ft=0,Nt=0);let Mt=Ne.convert(le.format),Vt=Ne.convert(le.type),We;le.isData3DTexture?(ve.setTexture3D(le,0),We=Q.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(ve.setTexture2DArray(le,0),We=Q.TEXTURE_2D_ARRAY):(ve.setTexture2D(le,0),We=Q.TEXTURE_2D),T.activeTexture(Q.TEXTURE0),T.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,le.flipY),T.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),T.pixelStorei(Q.UNPACK_ALIGNMENT,le.unpackAlignment);let Jt=T.getParameter(Q.UNPACK_ROW_LENGTH),lt=T.getParameter(Q.UNPACK_IMAGE_HEIGHT),vn=T.getParameter(Q.UNPACK_SKIP_PIXELS),Dn=T.getParameter(Q.UNPACK_SKIP_ROWS),Qn=T.getParameter(Q.UNPACK_SKIP_IMAGES);T.pixelStorei(Q.UNPACK_ROW_LENGTH,At.width),T.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,At.height),T.pixelStorei(Q.UNPACK_SKIP_PIXELS,$e),T.pixelStorei(Q.UNPACK_SKIP_ROWS,et),T.pixelStorei(Q.UNPACK_SKIP_IMAGES,st);let qi=B.isDataArrayTexture||B.isData3DTexture,xt=le.isDataArrayTexture||le.isData3DTexture;if(B.isDepthTexture){let Lt=ue.get(B),ei=ue.get(le),St=ue.get(Lt.__renderTarget),ti=ue.get(ei.__renderTarget);T.bindFramebuffer(Q.READ_FRAMEBUFFER,St.__webglFramebuffer),T.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let Xi=0;Xi<Xe;Xi++)qi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ue.get(B).__webglTexture,ge,st+Xi),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ue.get(le).__webglTexture,Ge,Nt+Xi)),Q.blitFramebuffer($e,et,qe,Ve,Ye,ft,qe,Ve,Q.DEPTH_BUFFER_BIT,Q.NEAREST);T.bindFramebuffer(Q.READ_FRAMEBUFFER,null),T.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ge!==0||B.isRenderTargetTexture||ue.has(B)){let Lt=ue.get(B),ei=ue.get(le);T.bindFramebuffer(Q.READ_FRAMEBUFFER,N),T.bindFramebuffer(Q.DRAW_FRAMEBUFFER,m);for(let St=0;St<Xe;St++)qi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Lt.__webglTexture,ge,st+St):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Lt.__webglTexture,ge),xt?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ei.__webglTexture,Ge,Nt+St):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ei.__webglTexture,Ge),ge!==0?Q.blitFramebuffer($e,et,qe,Ve,Ye,ft,qe,Ve,Q.COLOR_BUFFER_BIT,Q.NEAREST):xt?Q.copyTexSubImage3D(We,Ge,Ye,ft,Nt+St,$e,et,qe,Ve):Q.copyTexSubImage2D(We,Ge,Ye,ft,$e,et,qe,Ve);T.bindFramebuffer(Q.READ_FRAMEBUFFER,null),T.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else xt?B.isDataTexture||B.isData3DTexture?Q.texSubImage3D(We,Ge,Ye,ft,Nt,qe,Ve,Xe,Mt,Vt,At.data):le.isCompressedArrayTexture?Q.compressedTexSubImage3D(We,Ge,Ye,ft,Nt,qe,Ve,Xe,Mt,At.data):Q.texSubImage3D(We,Ge,Ye,ft,Nt,qe,Ve,Xe,Mt,Vt,At):B.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Ge,Ye,ft,qe,Ve,Mt,Vt,At.data):B.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Ge,Ye,ft,At.width,At.height,Mt,At.data):Q.texSubImage2D(Q.TEXTURE_2D,Ge,Ye,ft,qe,Ve,Mt,Vt,At);T.pixelStorei(Q.UNPACK_ROW_LENGTH,Jt),T.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,lt),T.pixelStorei(Q.UNPACK_SKIP_PIXELS,vn),T.pixelStorei(Q.UNPACK_SKIP_ROWS,Dn),T.pixelStorei(Q.UNPACK_SKIP_IMAGES,Qn),Ge===0&&le.generateMipmaps&&Q.generateMipmap(We),T.unbindTexture()},this.initRenderTarget=function(B){ue.get(B).__webglFramebuffer===void 0&&ve.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ve.setTextureCube(B,0):B.isData3DTexture?ve.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ve.setTexture2DArray(B,0):ve.setTexture2D(B,0),T.unbindTexture()},this.resetState=function(){g=0,x=0,A=null,T.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var wt=`
precision highp float;precision highp int;precision highp sampler2DShadow;
uniform vec3 uCam,uSun,uSunC,uUp,uDn,uMoon;
uniform float uTime,uNight,uFog,uExp,uWet; // uWet: 1 while the camera is under water
uniform float uCamL; // water level at the camera
uniform vec4 uClr; // the chosen place and how wide to open the trees in front of it
uniform vec3 uK,uWs; // how fast water takes each colour, and the colour it gives back
uniform sampler2D uCanopy,uLamp,uRip;
uniform sampler2DShadow uShN,uShF;uniform mat4 uMN,uMF;uniform vec2 uTx; // metres per shadow pixel, near and far
float sat(float x){return clamp(x,0.,1.);}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
vec2 cuv(vec2 p){return vec2((p.x+560.)/1120.,(p.y+640.)/1280.);}
bool inC(vec2 u){return u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.;}
vec3 lin(vec3 c){return c*(c*(c*.305306011+.682171111)+.012522878);}
`,sn=`
uniform vec3 uZen,uHor,uGlow;
vec3 skyC(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uZen,pow(h,.42));float g=max(dot(d,uSun),0.);return c+uGlow*(pow(g,6.)*.22+pow(g,48.)*.5)*(1.-.6*h);}
float tap(int c,vec3 p){return c==0?texture(uShN,p):texture(uShF,p);}
float shCas(int c,vec3 wp,vec3 n,float k){float t=c==0?uTx.x:uTx.y;vec4 q=(c==0?uMN:uMF)*vec4(wp+n*t*1.7+uSun*t*1.4,1.);vec3 p=q.xyz;float e=k/(c==0?2048.:float(textureSize(uShF,0).x));
  if(k<=0.)return tap(c,p);
  float s=tap(c,p)*2.+tap(c,p+vec3(e,e*.4,0.))+tap(c,p+vec3(-e*.4,e,0.))+tap(c,p+vec3(-e,-e*.4,0.))+tap(c,p+vec3(e*.4,-e,0.));return s/6.;}
float shadow(vec3 wp,vec3 n,float k){vec3 a=(uMN*vec4(wp,1.)).xyz;vec2 b=abs(a.xy-.5);float m=max(b.x,b.y);
  vec3 f=(uMF*vec4(wp,1.)).xyz;vec2 g=abs(f.xy-.5);float far=(max(g.x,g.y)<.498&&f.z<1.)?1.:0.;
  if(m<.49&&a.z<1.&&a.z>0.){float s=shCas(0,wp,n,k),w=smoothstep(.40,.49,m);if(w>0.&&far>0.)s=mix(s,shCas(1,wp,n,k),w);return s;}
  return far>0.?shCas(1,wp,n,k*.8):1.;}
float caust(vec2 p,float t){mat2 r=mat2(.8,.6,-.6,.8);vec2 i=p;float c=1.;for(int n=0;n<5;n++){float q=t*(1.-3.5/float(n+1));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)/.005),p.y/(cos(i.y+q)/.005)));}
  c/=5.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
// sunlight that reaches a point below the surface: weaker with depth, drawn into moving lines
float sunIn(vec3 wp,float lv){float d=lv-wp.y;if(d<=0.)return 1.;vec2 q=wp.xz+uSun.xz/max(uSun.y,.2)*d*.75;float far=length(wp-uCam);float k=smoothstep(130.,25.,far)*smoothstep(.02,.35,d)*exp(-d*.14);
  float c=k>.01?caust(mod(q*1.05,6.2831853)-250.,uTime*.55+3.):0.;return exp(-d*.07)*(1.-.42*k+c*k*2.1);}
// colour seen through water
vec3 through(vec3 c,vec3 wp,float lv){float d=lv-wp.y;vec3 v=wp-uCam;float L=length(v);float p;
  if(uWet>.5)p=L*.5;else{if(d<=0.)return c;float cs=max(-v.y/L,.02);cs=sqrt(1.-(1.-cs*cs)*.5653);p=d/cs;}
  vec3 T=exp(-uK*p);return c*T+uWs*(1.-exp(-uK*p*1.15-vec3(.012)*p));}
uniform vec3 uFogC;
vec3 haze(vec3 c,vec3 wp){if(uWet>.5)return c;vec3 d=wp-uCam;float L=length(d);float f=1.-exp(-L*uFog*exp(-max(.5*(wp.y+uCam.y),0.)/420.));return mix(c,mix(uFogC,uFogC+uGlow*.10,pow(max(dot(d/L,uSun),0.),5.)),f);}
vec3 lamps(vec3 wp){if(uNight<=0.)return vec3(0.);vec2 u=cuv(wp.xz);if(!inC(u))return vec3(0.);vec3 l=texture(uLamp,u).rgb;return l*l*2.6*uNight*exp(-max(wp.y-4.5,0.)*.35);}
vec3 agx(vec3 v){const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
  const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
  v=A*max(v,1e-6);v=clamp((log2(v)+12.47393)/16.5,0.,1.);vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
  v=pow(max(v,0.),vec3(1.16));float l=dot(v,vec3(.2126,.7152,.0722));v=l+(v-l)*1.36;return clamp(B*v,0.,1.);}
layout(location=0) out vec4 oC;
void fin(vec3 c,vec3 wp,float a){c=agx(haze(c,wp)*uExp);oC=vec4(c+(h12(gl_FragCoord.xy)-.5)/255.,a);}
`;function Gh(i){let{D:e,U:t,tex:n}=i,s=new vt;s.setAttribute("position",new Rt(e.gp,3)),s.setAttribute("nn",new Rt(e.gn,4,!0)),s.setAttribute("lv",new Rt(e.gl,1)),s.setIndex(new Rt(e.gi,1));let a=wt+"in vec4 nn;in float lv;out vec3 vW,vN;out float vL;void main(){vW=position;vN=nn.xyz;vL=lv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",r=wt+sn+`
uniform sampler2D tCore,tMask,tRing,tFar,tLit,tGrs,tRok,tSnd;in vec3 vW,vN;in float vL;
vec4 vor(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;vec2 id=vec2(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=h22(n+g)*.8+.1;float d=length(g+o-f);if(d<a){b=a;a=d;id=n+g;}else if(d<b)b=d;}return vec4(a,b,h12(id),h12(id+9.));}
vec3 two(sampler2D t,vec2 p,float s){vec3 a=texture(t,p*s).rgb,b=texture(t,mat2(.8,.6,-.6,.8)*p*s*.37+.3).rgb;return mix(a,b,.42);}
void main(){
  vec2 u=cuv(vW.xz);vec3 n=normalize(vN);float cz=length(vW-uCam);vec3 alb;float depth=vL-vW.y;
  vec2 q=vW.xz;if(uWet<.5&&depth>.0){vec2 w=(texture(uRip,q*.11+uTime*.018).rg-.5)+(texture(uRip,q*.27-uTime*.03).rg-.5);q+=w*min(depth,2.)*.42*smoothstep(70.,8.,cz);u=cuv(q);} // the ripples bend what lies under them
  vec2 e=abs(vW.xz)-vec2(556.,636.);float core=smoothstep(3.,-14.,max(e.x,e.y));float sky=1.;vec3 M=vec3(0.,0.,0.);
  vec3 far=vec3(0.);if(core<1.){float r=smoothstep(1615.,1560.,max(abs(vW.x),abs(vW.z)));vec3 a=lin(texture(tFar,vW.xz/7200.+.5).rgb);if(r>0.)a=mix(a,lin(texture(tRing,vW.xz/3240.+.5).rgb),r);float t=fbm(vW.xz*.12);far=a*(.72+.56*t);}
  if(core>0.){alb=lin(texture(tCore,u).rgb);M=texture(tMask,u).rgb;alb=mix(alb,alb*vec3(1.02,1.40,.52)+vec3(.010,.022,.0),M.b*.75*smoothstep(.02,-.10,(M.r*255.-128.)/50.));sky=texture(uCanopy,cuv(vW.xz)).g;}
  float near=smoothstep(95.,18.,cz);float st=(M.r*255.-128.)/50.,di=(M.g*255.-128.)/50.;float jag=(vn(q*3.1)-.5)*.16;st=smoothstep(-.05,.06,st+jag*.6);di=smoothstep(-.35,.35,di+jag*2.2+(vn(q*.9)-.5)*.5);float lw=M.b*(1.-st)*(1.-di);float bump=0.;
  if(near>0.&&core>0.){vec3 d=vec3(1.);float hill=0.;
    if(depth>-.05){float pt=smoothstep(.50,.72,fbm(q*.23+4.));d=two(tSnd,q,.35)*1.75*(.86+.28*vn(q*1.7));vec4 v=vor(q*2.3+vn(q*2.)*.5),w=vor(q*6.1+3.);vec3 stn=two(tRok,q,.6)*2.*(.62+.55*v.z)*mix(.55,1.,smoothstep(.0,.30,v.y-v.x));stn=mix(stn,two(tRok,q,1.1)*2.1*(.6+.6*w.z)*mix(.6,1.,smoothstep(0.,.3,w.y-w.x)),step(.55,v.w));d=mix(d,stn,pt*.9);}
    else{
      if(st<1.){vec3 lt=two(tLit,q,.42)*2.35,gr=two(tGrs,q,.55)*2.2,sd=two(tSnd,q,.5)*vec3(1.55,1.62,1.75)*1.05;float gt=fbm(q*2.3);d=mix(lt,gr*(.72+.55*gt),lw);d=mix(d,mix(sd,two(tRok,q,.8)*2.,.35)*(.86+.3*vn(q*9.)),di);}
      if(st>0.){vec4 v=vor(q*vec2(1.35,1.35)+vn(q*.8)*.5);float j=smoothstep(.015,.085,v.y-v.x);vec3 s=(two(tRok,q,.7)*1.35+.42)*vec3(1.05,.97,.85)*(.76+.42*v.z)*mix(vec3(1.05,1.,.93),vec3(.95,1.,1.04),v.w);s=mix(vec3(.34,.40,.24),s,j);d=mix(d,s,st);bump=(j-1.)*.35;}
    }
    if(depth<0.){float g=dot(alb,vec3(.3,.6,.1));vec3 e=mix(vec3(.150,.118,.074),vec3(.085,.118,.030),smoothstep(.46,.66,fbm(q*.11+7.)));alb=mix(alb,e*(.75+g*3.2),near*(1.-st)*(1.-M.b)*(1.-di)*.72*smoothstep(.13,.05,g));} // earth and low green under the trees, where the air photo only sees leaves
    alb*=mix(vec3(1.),d,near*.92);
  }else if(core>0.)alb*=.93+.14*vn(q*.7);
  alb=mix(far,alb,core);
  if(near>0.){vec2 g=vec2(dFdx(bump),dFdy(bump));n=normalize(n-(dFdx(vW)*g.x+dFdy(vW)*g.y)/max(dot(dFdx(vW),dFdx(vW)),1e-5)*.02*near);}
  float s=shadow(vW,n,1.6);float w=sunIn(vW,vL);if(depth>0.)alb*=mix(1.,.78,sat(depth*3.));else if(depth>-.5&&vL>-50.)alb*=mix(.62,1.,sat(-depth*2.6-.1)); // wet edge
  vec3 L=uSunC*.3183*s*max(dot(n,uSun),0.)*w;float ao=mix(.30,1.,sky);L+=mix(uDn,uUp,.5+.5*n.y)*ao*(depth>0.?exp(-depth*.10):1.)*.95;
  vec3 c=alb*(L+lamps(vW));if(vL>-50.)c=through(c,vW,vL);fin(c,vW,1.);}`,o=new ut({glslVersion:Pt,vertexShader:a,fragmentShader:r,uniforms:Object.assign({tCore:{value:n.ground},tMask:{value:n.mask},tRing:{value:n.ring},tFar:{value:n.far},tLit:{value:n.litter},tGrs:{value:n.cover},tRok:{value:n.rock},tSnd:{value:n.sand}},t)}),l=new jt;for(let p of i.J.ch){let h=new vt;for(let M in s.attributes)h.setAttribute(M,s.attributes[M]);h.setIndex(s.index),h.setDrawRange(p[0],p[1]),h.boundingSphere=new On(new de(p[2],p[3],p[4]),p[5]+1);let u=new ht(h,o);u.matrixAutoUpdate=!1,u.renderOrder=2,l.add(u)}i.scene.add(l);let c=i.depthMat("in vec3 dummy;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}".replace("in vec3 dummy;","")),d=new ht(s,c);return d.frustumCulled=!1,i.shadowFar.add(d),{group:l,mat:o}}function Hh(){let e=new Uint8Array(262144),t=[],n=7,s=()=>(n=n*16807%2147483647)/2147483647;for(let d=0;d<46;d++){let p=s()*6.283,h=2+Math.pow(s(),1.6)*20,u=Math.round(Math.cos(p)*h),M=Math.round(Math.sin(p)*h),L=Math.hypot(u,M)||1;t.push([u,M,s()*6.283,1/Math.pow(L,.72)])}let a=new Float32Array(256*256),r=new Float32Array(256*256),o=new Float32Array(256*256),l=0;for(let d=0;d<256;d++)for(let p=0;p<256;p++){let h=0,u=0,M=0;for(let _ of t){let v=(_[0]*p+_[1]*d)/256*6.2831853+_[2],$=Math.cos(v)*_[3];h+=$*_[0],u+=$*_[1],M+=Math.sin(v)*_[3]}let L=d*256+p;a[L]=h,r[L]=u,o[L]=M,l=Math.max(l,Math.abs(h),Math.abs(u))}for(let d=0;d<256*256;d++)e[d*4]=128+a[d]/l*127,e[d*4+1]=128+r[d]/l*127,e[d*4+2]=128+o[d]*18,e[d*4+3]=255;let c=new nn(e,256,256);return c.wrapS=c.wrapT=ci,c.minFilter=Sn,c.magFilter=_t,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}function Wh(i){let{D:e,U:t}=i,n=wt+"in vec3 fl;uniform float uCalm;out vec3 vW;out vec3 vF;void main(){vW=position;vF=fl;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",s=wt+sn+`in vec3 vW;in vec3 vF;uniform float uCalm;
vec2 slope(vec2 p,vec2 f,float cz){float a=fract(uTime*.16),b=fract(uTime*.16+.5),w=abs(a*2.-1.);vec2 F=f*6.25;
  vec2 A=texture(uRip,(p-F*(a-.5))*.085).rg-.5,B=texture(uRip,(p-F*(b-.5))*.085+.37).rg-.5;vec2 s=mix(A,B,w);
  float k=smoothstep(75.,14.,cz);if(k>0.){A=texture(uRip,(p-F*(a-.5))*.31+.11).rg-.5;B=texture(uRip,(p-F*(b-.5))*.31+.61).rg-.5;s+=mix(A,B,w)*.8*k;}return s;}
vec3 mirror(vec3 p,vec3 r){vec3 sk=skyC(vec3(r.x,abs(r.y),r.z));float t=.9;float hit=0.;vec3 col=vec3(0.);
  for(int i=0;i<STEPS;i++){vec3 q=p+r*t;vec2 u=cuv(q.xz);if(!inC(u)||q.y-p.y>27.)break;float h=textureLod(uCanopy,u,t>18.?1.:0.).r*31.9;float y=q.y-p.y-.6;
    if(y<h){float d=sat((h-y)/max(h,1.));float v=vn(q.xz*1.7+q.y*1.3);col=vec3(.078,.118,.036)*(.45+.95*v)*(uUp*(1.-.62*d)*1.25+uSunC*.13*(1.-d))+lamps(q)*.05;hit=1.;break;}t*=1.+GROW;}
  return mix(sk,mix(col,uFogC,1.-exp(-t*uFog)),hit);}
void main(){vec3 v=uCam-vW;float cz=length(v);v/=cz;vec2 f=vF.xy;float sp=length(f);vec2 s=slope(vW.xz,f,cz);
  float amp=uCalm*(.16+.55*sat(sp*1.25))*mix(1.,.22,smoothstep(20.,260.,cz));vec3 n=normalize(vec3(-s.x*amp,1.,-s.y*amp));
  if(uCam.y<vW.y){ // from below: a bright window straight up, a mirror of the river around it
    vec3 nn=-normalize(vec3(-s.x*amp*2.4,1.,-s.y*amp*2.4));vec3 i=-v;vec3 r=refract(i,nn,1.333);vec3 c;vec3 deep=uWs*1.05;
    if(dot(r,r)<.01)c=deep*1.15;else{float F=pow(1.-sat(dot(-i,nn)),3.);vec3 sk=skyC(normalize(vec3(r.x,abs(r.y)+.05,r.z)));vec2 u=cuv(vW.xz+r.xz/max(r.y,.15)*9.);float h=texture(uCanopy,u).r*31.9;sk=mix(sk*1.25,vec3(.09,.15,.05)*(uUp+uSunC*.16),smoothstep(2.,11.,h)*.85);sk+=uSunC*pow(sat(dot(r,uSun)),180.)*2.;c=mix(sk*vec3(.80,.97,.98),deep*1.2,sat(F*1.6));}
    vec3 T_=exp(-uK*cz);c=c*T_+uWs*(1.-T_);fin(c,vW,1.);return;}
  vec3 r=reflect(-v,n);r.y=abs(r.y)+.004;float F=.02+.98*pow(1.-sat(dot(n,v)),5.);F=min(F,mix(.46,.72,sat(uCalm*1.2-.4)));
  vec3 c=mirror(vW,normalize(r));float sh=shadow(vW,vec3(0.,1.,0.),1.);vec3 h=normalize(v+uSun);float nh=sat(dot(n,h));float a=.0016+.02*amp;float dn=nh*nh*(a-1.)+1.;vec3 sun=uSunC*sh*min(a/(3.14159*dn*dn)*F*.25,4.);
  float edge=smoothstep(.55,.0,vF.z);float fo=edge*smoothstep(.35,.9,sp)*smoothstep(.55,.8,vn(vW.xz*5.-f*uTime*4.)); // white water only where the current meets the bank
  vec3 foam=vec3(.75)*(uUp+uSunC*.3*sh);fo*=.35*smoothstep(60.,10.,cz);
  vec3 sum=c*F+sun+lamps(vW)*.012;float al=F;sum=mix(sum,foam,fo);al=mix(al,1.,fo);
  vec3 o=agx(haze(sum/max(al,.02),vW)*uExp);float lum=dot(sum,vec3(.33));oC=vec4(o*al+max(vec3(0.),agx(sun*uExp)*(1.-al))*sat(lum*2.),al);}`,a=(o,l)=>new ut({glslVersion:Pt,vertexShader:n,fragmentShader:s,defines:{STEPS:i.phone?9:16,GROW:i.phone?".62":".34"},side:Ct,transparent:!0,depthWrite:!1,blending:gs,blendSrc:Fi,blendDst:ea,blendEquation:Rn,uniforms:Object.assign({uCalm:{value:o}},t)}),r=new jt;for(let o of i.J.w){let l=e["w_"+o+"_v"],c=new di(l,6),d=new vt;d.setAttribute("position",new Kt(c,3,0)),d.setAttribute("fl",new Kt(c,3,3)),d.setIndex(new Rt(e["w_"+o+"_i"],1)),d.computeBoundingSphere();let p=new ht(d,a(o==="river"?1:.34));p.renderOrder=20,p.name="water",r.add(p)}return i.poolMat=a(.42),i.scene.add(r),r}var fa=["pale0","pale1","slim0","wide0","wood0","wood1","big0","big1","big2","shrub0","shrub1","bare0","banana0","cacao0","royal0","royal1"],Lg=i=>/big/.test(i)?[42,170,520,1300]:/royal/.test(i)?[60,240,800]:/shrub/.test(i)?[18,62,190,520]:/bare/.test(i)?[36,150,420,1e3]:/banana|cacao/.test(i)?[30,110,300,800]:[34,140,430,1050],Ss=(i,e,t)=>Math.min(Math.max(i,e),t),kl=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,qh=wt+`in vec4 p,o,na,t;in vec2 tuv;in uint iI;uniform highp sampler2D tTree;uniform vec4 uD;uniform float uKind,uS;out vec3 vW,vN;out vec4 vT;out vec2 vU;flat out int vL;flat out vec3 vC;flat out vec2 vF;flat out float vK;out float vY;
void main(){int id=int(iI&32767u)*2;vec4 iA=texelFetch(tTree,ivec2(id&255,id>>8),0),iB=texelFetch(tTree,ivec2((id+1)&255,id>>8),0);vec3 P=p.xyz/uS;float cy=cos(iA.w),sy=sin(iA.w),r=iB.x,h=iB.y,cd=float(int(iI>>15u)-64),sd=iB.w;int l=int(t.w+.5);float kr=r/uD.x,kh=h/uD.y;vec3 q;float y=max(P.y,0.);
 if(uKind>1.5){q=P*kh;y=max(P.y/uD.y,0.);}
 else{q=P*vec3(r,h,r);
  if(uD.w>0.){float kd=min(kr*mix(1.2,1.6,smoothstep(55.,170.,distance(iA.xyz,uCam))),(h-min(uD.w<.4&&h<5.6?.6:2.4,h*.40))/((1.-uD.w)*uD.y)),Yb=h-(1.-uD.w)*uD.y*kd;q.y=P.y<uD.w?P.y/uD.w*Yb:Yb+(P.y-uD.w)*uD.y*kd;}
  float a=atan(P.z,P.x),k=smoothstep(uD.w>0.?uD.w*.9:-.1,uD.w+.25,P.y)*(uD.w>0.?1.:1.2),a1=sd*41.,a2=sd*97.,ho=1.;
  if(l<4||l==8){float m=1.+k*(.13*sin(2.*a+a1)+.10*sin(3.*a+a2)+.07*sin(5.*a+a1+a2)),hd=h*(1.-uD.w)*k,rl=clamp(length(P.xz)*1.6,0.,1.),bn=vn(P.xz*3.3+vec2(sd*57.,P.y*1.7+sd*91.));q.xz*=m;q.y+=hd*(.11*(sin(a*2.+a2)+sin(a+a1))*rl+.26*(bn-.45));ho=uD.w>0.?bn:1.;if(l==8)q.xz*=mix(.66,1.,smoothstep(.17,.36,ho));}
  float s=l<4&&ho<.16?0.:l<3||l==8?clamp(pow(kr,.62),.55,1.8):l==3?kr*1.12:l==9||l==10||l==6?clamp(kh,.5,1.6):clamp(sqrt(kh*kr),.45,1.8);if(uD.z>0.&&l<4&&fract(sin(dot(P,vec3(127.1,311.7,74.7))+sd*61.)*43758.5)<.10)s=0.;q+=o.xyz*4.*s;}
 q.xz=mat2(cy,sy,-sy,cy)*q.xz;vec3 n=na.xyz;n.xz=mat2(cy,sy,-sy,cy)*n.xz;
 if(uD.z>0.){float a=vn(iA.xz*.045)*12.6;q.xz+=vec2(cos(a),sin(a))*h*uD.z*(.15+1.1*fract(sd*5.77)*fract(sd*3.1))*pow(y,1.3);}
 float g=sin(uTime*.7+iA.x*.05+iA.z*.03)+.5*sin(uTime*1.7+sd*40.);q.xz+=vec2(-.9,.35)*g*.0042*h*y*y;
 if(l==7||l==11)q+=vec3(-.5,.8,.3)*sin(uTime*1.6+dot(P,vec3(1.1,.7,.9))*1.3+sd*30.)*.055*tuv.y;else q+=vec3(-.5,1.,.3)*sin(uTime*2.2+dot(P,vec3(9.,5.,7.))+sd*30.)*.014*o.w*min(r,3.);
 vW=iA.xyz+q;vN=n;vT=vec4(t.rgb/255.*2.,na.w);vU=tuv*(uKind>1.5?1.:4.);vL=l;vC=vec3(mod(iB.z,256.),mod(floor(iB.z/256.),256.),floor(iB.z/65536.))/255.;vC*=vC;vF=vec2(cd,sd);vY=q.y;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
 vK=0.;if(uClr.w>0.&&h>2.){vec3 a=normalize(uCam-uClr.xyz),b=iA.xyz+vec3(0.,h*.62,0.)-uClr.xyz;float e=length(b-a*max(dot(b,a),0.))-r*.75;vK=smoothstep(uClr.w,uClr.w*.62,e);if(vK>=1.)gl_Position=vec4(2.,2.,2.,1.);}}`,Xh=`uniform sampler2D tLeaf;vec4 leaf(int l,vec2 u){return textureGrad(tLeaf,(clamp(u,.004,.996)+vec2(float(l&1),float(l>>1)))*.5,dFdx(u)*.5,dFdy(u)*.5);}
float frond(vec2 u){float n=u.y*46.,f=abs(fract(n+u.x*.9)-.5)*2.,w=fwidth(n);float a=smoothstep(.10,.32,1.-f-u.x*.42);return mix(a,.62-.3*u.x,smoothstep(.5,1.4,w));}`,Dg="if(vK>0.&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy)+7.,vec2(.06711056,.00583715))))<vK)discard;if(vF.x!=0.){float d=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))),f=abs(vF.x)/17.;if(vF.x>0.?d<f*2.-1.:d>=f*2.)discard;}",Ng=wt+sn+Xh+`uniform sampler2D tBark;in vec3 vW,vN;in vec4 vT;in vec2 vU;flat in int vL;flat in vec3 vC;flat in vec2 vF;flat in float vK;in float vY;
void main(){${Dg}
 vec3 v=normalize(uCam-vW),n=normalize(vN),S=uSunC*.3183,alb,c;float ao=vT.w,a=1.,cz=length(uCam-vW);vec3 dx=dFdx(vW),dy=dFdy(vW);
 if(vL<4){
  vec4 t=leaf(vL,vec2(vU.x,1.-vU.y));a=clamp((t.a-.45)/max(fwidth(t.a),.02)+.5,0.,1.);a*=smoothstep(.35,.9,cz);if(a<.02)discard;
  vec2 ux=dFdx(vU),uy=dFdy(vU);float sg=sign(ux.x*uy.y-ux.y*uy.x);vec3 tx=normalize((dx*uy.y-dy*ux.y)*sg+1e-9),ty=normalize((dy*ux.x-dx*uy.x)*sg+1e-9),tz=normalize(cross(dx,dy));float ed=dot(tz,v);tz*=sign(ed);a*=smoothstep(.03,.24,abs(ed));if(a<.02)discard;
  vec2 m=(t.gb-.5)*2.;vec3 lf=normalize(tx*m.x+ty*m.y+tz*sqrt(max(1.-dot(m,m),.06)));float b=t.r*2.;alb=vC*vT.rgb*b*mix(vec3(.94,.99,1.03),vec3(1.03,1.05,.88),sat(b*.9-.4));
  vec3 nn=normalize(n*.74+lf*.52);float s=shadow(vW+uSun*.22,n*.25,cz<70.?1.8:0.);float nl=dot(nn,uSun),w=sat((nl+.10)/1.10),bk=sat(-dot(lf,uSun)),fw=pow(sat(dot(-v,uSun)),5.);
  ao*=mix(1.,.55+.45*ao,smoothstep(35.,120.,cz));c=alb*S*s*w+alb*vec3(.98,1.58,.42)*S*s*(bk*.50+fw*.9)*(.35+.65*ao);
  c+=alb*mix(uDn*1.15,uUp,.5+.5*nn.y)*(ao*(.70+.30*ao)+.06)*.95+alb*vec3(.72,.98,.34)*dot(uSunC,vec3(.3,.6,.1))*.016*(1.-.7*ao);
  vec3 h=normalize(v+uSun);float nh=sat(dot(nn,h)),dd=nh*nh*(.035-1.)+1.;c+=uSunC*s*w*min(.035/(3.1416*dd*dd)*.05*.25,1.5)*ao*.8*mix(1.,.3,smoothstep(20.,90.,cz));c+=uUp*(.035+.3*pow(1.-sat(dot(lf,v)),5.))*ao*ao*.32*mix(1.,.3,smoothstep(20.,90.,cz));
  c+=alb*lamps(vW)*(.4+.6*ao);
 }else if(vL==8){float k=vn(vW.xz*2.3+vW.y*1.7)*.6+vn(vW.zy*5.1+vW.x*3.)*.4;alb=vC*vT.rgb*(.46+.92*k);float nk=smoothstep(80.,40.,cz);
  if(nk>0.){vec3 e=abs(n);int j=e.y>e.x&&e.y>e.z?0:e.x>e.z?1:2;vec2 w=(j==0?vW.xz:j==1?vW.zy:vW.xy)*.85+vF.y*7.,gx=(j==0?dx.xz:j==1?dx.zy:dx.xy)*.85,gy=(j==0?dy.xz:j==1?dy.zy:dy.xy)*.85;vec4 t=textureGrad(tLeaf,clamp(fract(w),.004,.996)*.5,gx*.5,gy*.5);float a1=smoothstep(.3,.6,t.a);alb*=mix(1.,mix(.5,t.r*2.3,a1),nk);n=normalize(n+vec3(t.g-.5,(t.b-.5)*.6,t.b-.5)*1.5*a1*nk);}
  n=normalize(n+(vec3(vn(vW.xy*2.9),vn(vW.yz*2.9+7.),vn(vW.zx*2.9+3.))-.5)*1.1);float s=shadow(vW+uSun*.4,n*.4,0.);c=alb*S*s*sat((dot(n,uSun)+.15)/1.15)+alb*(mix(uDn,uUp,.5+.5*n.y)*ao*.8+vec3(.72,.98,.34)*dot(uSunC,vec3(.3,.6,.1))*.008+lamps(vW)*.6);
 }else if(vL==7||vL==11||vL==6||vL==9||vL==10){
  vec3 g=normalize(cross(dx,dy));g*=sign(dot(g,v));if(vL==11){a=frond(vU);a=clamp((a-.42)/max(fwidth(a),.05)+.5,0.,1.);if(a<.03)discard;}
  if(vL==9){float ed=abs(vU.x-.5)*2.,vp=vU.y*1.8;alb=mix(vC,vec3(.062,.112,.024),.6)*vT.rgb*(1.+.17*sin(vp*560.)*smoothstep(1.6,.4,fwidth(vp*560.))+.24*(vn(vec2(vp*9.+vF.y*31.,ed*2.1))-.5));alb*=1.+1.1*smoothstep(.034,.018,abs(vU.x-.5));g=normalize(g*.3+n*(dot(n,g)<0.?-1.:1.)*.8);}
  else if(vL==10)alb=vec3(.19,.145,.095)*dot(vT.rgb,vec3(.3,.5,.2))*(.7+.6*vn(vU*vec2(22.,5.)));
  else if(vL==6){alb=vT.rgb*vec3(.16,.19,.12);g=n;}
  else{alb=vT.rgb*vec3(.105,.145,.075)*(.86+.28*vn(vU*vec2(3.,9.)+vF.y*13.));alb*=mix(.72,1.12,sat(ao));}
  float s=shadow(vW+uSun*.12,g*.3,cz<60.?1.5:0.),nl=dot(g,uSun);c=alb*S*s*max(nl,0.)+(vL==6?vec3(0.):alb*vec3(1.0,1.45,.42)*S*s*max(-nl,0.)*.6);c+=alb*(mix(uDn,uUp,.5+.5*g.y)*(.35+.65*ao)+lamps(vW));
  if(vL!=6&&vL!=10){vec3 h=normalize(v+uSun);c+=uSunC*s*pow(sat(abs(dot(g,h))),42.)*.022;c+=uUp*(.03+.25*pow(1.-sat(dot(g,v)),5.))*ao*.35;}
 }else{
  vec2 q=vec2(vU.x*(vL==5?2.:3.)+vF.y*7.,vU.y*(vL==5?9.:2.6)+vF.y*3.);vec3 t=texture(tBark,q).rgb;if(vL==5){float rg=vU.y*92.;alb=mix(vec3(.30,.285,.255),vec3(.46,.44,.40),t.r)*(.9+.16*sin(rg)*smoothstep(1.4,.4,fwidth(rg)));alb=mix(alb,vec3(.16,.155,.10),smoothstep(1.6,.1,vY)*.5);}else{float fl=.5+.5*sin(vU.x*37.7+vF.y*9.+vn(vec2(vU.x*9.,vU.y*3.))*2.2);float b=sat(.26+.34*t.b+.30*t.g*t.g+.16*fl);alb=mix(vec3(.175,.155,.125),vec3(.43,.39,.315),b)*mix(vec3(1.),vec3(.86,1.,.80),.7*smoothstep(1.7,.0,vY)*t.r)*vT.rgb;}
  float s=shadow(vW+uSun*.10,n,1.5);ao*=mix(.45,1.,smoothstep(-.05,.7,vY));c=alb*S*s*max(dot(n,uSun),0.)+alb*(mix(uDn*1.2,uUp,.5+.5*n.y)*ao*.85+vec3(.70,.95,.45)*dot(uSunC,vec3(.3,.6,.1))*.006+lamps(vW)*1.2);}
 if(uWet>.5||vW.y<uCamL)c=through(c,vW,max(uCamL,vW.y));fin(c,vW,a);}`,Ug=wt+Xh+"in vec2 vU;flat in int vL;layout(location=0) out vec4 oC;void main(){if(vL<4&&leaf(vL,vec2(vU.x,1.-vU.y)).a<.42)discard;if(vL==11&&frond(vU)<.4)discard;oC=vec4(1.);}";function Yh(i){let{U:e,tex:t,scene:n}=i,s=i.PJ.m,a=i.PB,r=i.PJ.S,o=i.trees,l=o.n,c=new Float32Array(l*8),d=o.k,p=new Float32Array(l),h=(S,U,z)=>{let J=K=>Math.round(Math.sqrt(Ss(K,0,1))*255);return J(S)+J(U)*256+J(z)*65536};for(let S=0;S<l;S++){let U=o.x[S],z=o.z[S],J=o.h[S],K=o.r[S],G=d[S],k=Math.abs(Math.sin(U*12.9898+z*78.233)*43758.5453)%1,ne=fe=>k*fe%1,ae=kl(o.c[S*3]/255),b=kl(o.c[S*3+1]/255),I=kl(o.c[S*3+2]/255),q=.3*ae+.6*b+.1*I,ee=i.isHill(U,z),se=Ss(ae/Math.max(b,.004)*(.84+.34*ne(173)),.6,ee?1.18:.94),W=Ss(I/Math.max(b,.004)*.6,.28,.5),ie=(ee?.082:.124)*Ss(Math.pow(q/.045,.5),.6,1.7)*Math.min(1.4,Math.exp(.95*(ne(311)-.55)+.4*(ne(911)-.5)));G>=6&&G<=8&&(ie*=.86);let he=ie*se,ce=ie*W,Re=ne(733);!ee&&G<9&&(Re<.08?(he=ie*.92,ie*=1.32,ce=ie*.3):Re<.17?(he=ie*.78,ce=ie*.42,ie*=.86):Re<.32&&(he*=.68,ie*=.7,ce*=.68)),c.set([U,i.hAt(U,z)-.06,z,k*6.283,K,J,h(he,ie,ce),k*.996+.001],S*8),p[S]=Math.max(K*1.2,J*.62)}i.treeA=c,i.treeR=p;let u=Math.ceil(l*2/256),M=new Float32Array(256*u*4);M.set(c);let L=new nn(M,256,u,Yt,un);L.needsUpdate=!0;let _=[];for(let S=0;S<l;){let U=o.cell(S),z=S,J=1e9,K=-1e9,G=1e9,k=-1e9,ne=1e9,ae=-1e9;for(;z<l&&o.cell(z)===U;z++){let b=z*8,I=p[z];J=Math.min(J,c[b]-I),K=Math.max(K,c[b]+I),G=Math.min(G,c[b+1]),k=Math.max(k,c[b+1]+c[b+5]),ne=Math.min(ne,c[b+2]-I),ae=Math.max(ae,c[b+2]+I)}_.push({a:S,b:z,x:(J+K)/2,y:(G+k)/2,z:(ne+ae)/2,r:Math.hypot(K-J,k-G,ae-ne)/2,d:0}),S=z}let v=fa.map(S=>{let U=0;for(;s[S+"_"+U];)U++;return U}),$=S=>{let U=S.v,z={},J=a.slice(U[0],U[0]+U[1]*28),K=(ne,ae,b,I)=>{let q=new ne(J),ee=new ne(U[1]*b),se=28/ne.BYTES_PER_ELEMENT;for(let W=0;W<U[1];W++)for(let ie=0;ie<b;ie++)ee[W*b+ie]=q[W*se+ae+ie];return new Rt(ee,b,I)};z.p=K(Int16Array,0,4,!1),z.o=K(Int16Array,4,4,!0),z.na=K(Int8Array,16,4,!0),z.tuv=K(Uint16Array,10,2,!0),z.t=K(Uint8Array,24,4,!1);let G=S.i,k=a.slice(G[0],G[0]+G[1]*G[2]);return{a:z,i:new Rt(G[2]===2?new Uint16Array(k):new Uint32Array(k),1)}},j=fa.map((S,U)=>Array.from({length:v[U]},(z,J)=>$(s[S+"_"+J]))),C=new Int32Array(16);for(let S=0;S<l;S++)C[d[S]]++;let H=[2*l+64,l+64,l+64].map((S,U)=>new Ks(new Uint32Array(S),1,1).setUsage(U===2?ca:xl)),y=S=>fa.map((U,z)=>{let J=s[U+"_0"],K=Object.assign({tTree:{value:L},tLeaf:{value:t.leaf},tBark:{value:t.bark},uS:{value:r},uKind:{value:z>=14?2:0},uD:{value:new dt(J.R,J.H,/pale/.test(U)?.1:0,J.yb||0)}},e),G=S?i.depthMat(qh,Ug,K):new ut({glslVersion:Pt,vertexShader:qh,fragmentShader:Ng,side:Ct,alphaToCoverage:!0,uniforms:K});return j[z].map((k,ne)=>{let ae=Math.max(1,Math.min(C[z]+1,S?1e9:[1400,6e3,1e9,1e9,1e9][ne])),b=new Uint32Array(ae),I=new vi;for(let ee in k.a)I.setAttribute(ee,k.a[ee]);I.setIndex(k.i),I.setAttribute("iI",new Kt(H[S],1,0)),I.instanceCount=0,I.boundingSphere=new On(new de,1e5);let q=new ht(I,G);return q.frustumCulled=!1,q.matrixAutoUpdate=!1,q.renderOrder=1+ne*.01,(S===1?i.shadowNear:S===2?i.shadowFar:n).add(q),{b,x:q,n:0,cap:ae}})}),P=y(0),f=y(1),w=y(2),O=fa.map(Lg),X=S=>{for(let U of S)for(let z of U)z.n=0},te=(S,U,z,J,K)=>{let G=S[U],k=G[z=Math.min(z,G.length-1)];for(;k.n>=k.cap&&z<G.length-1;)k=G[++z];k.n>=k.cap||(k.b[k.n++]=J|K+64<<15)},R=(S,U)=>{let z=0;for(let J of S)for(let K of J)K.x.geometry.instanceCount=K.n,K.x.visible=K.n>0,K.n&&(U.array.set(K.b.subarray(0,K.n),z),K.x.geometry.setAttribute("iI",new Kt(U,1,z)),z+=K.n);U.clearUpdateRanges(),U.addUpdateRange(0,z),U.needsUpdate=!0};X(w);for(let S=0;S<l;S++)d[S]===9||d[S]===10||i.isHill(c[S*8],c[S*8+2])&&c[S*8+5]<2.6||te(w,d[S],3,S,0);R(w,H[2]);let N=new de(1e9,0,0),m=new bn,g=new Ni,x=new mt,A=0,E=0,F=!0,D=S=>c[S*8+5]<1.7;return{show(S){F=S,N.x=1e9;for(let U of w)for(let z of U)z.x.visible=S&&z.n>0},stats:()=>P.map((S,U)=>fa[U]+":"+S.map(z=>z.n).join("/")).join(" "),update(S,U){let z=S.position,J=Ss((z.y-i.hAt(z.x,z.z))*.025,.4,4);if(!U&&z.distanceTo(N)<J&&Math.abs(S.quaternion.dot(m))>.9994&&S.fov===A&&S.aspect===E)return!1;N.copy(z),m.copy(S.quaternion),A=S.fov,E=S.aspect,x.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),g.setFromProjectionMatrix(x);let K=g.planes.slice(0,4).map(k=>[k.normal.x,k.normal.y,k.normal.z,k.constant]),G=Math.tan(S.fov*Math.PI/360)/Math.tan(27*Math.PI/180)/i.quality;X(P);for(let k of _)k.d=(k.x-z.x)**2+(k.y-z.y)**2+(k.z-z.z)**2;_.sort((k,ne)=>k.d-ne.d);for(let k of _){let ne=1;for(let ae of K){let b=ae[0]*k.x+ae[1]*k.y+ae[2]*k.z+ae[3],I=k.r+J+Math.sqrt(k.d)*.075;if(b<-I){ne=-1;break}b<I&&(ne=0)}if(!(ne<0))for(let ae=k.a;ae<k.b;ae++){let b=ae*8,I=c[b],q=c[b+5],ee=c[b+1]+q*.5,se=c[b+2];if(!ne){let Ae=!0,Q=-p[ae]-J-Math.sqrt((I-z.x)**2+(ee-z.y)**2+(se-z.z)**2)*.075;for(let De of K)if(De[0]*I+De[1]*ee+De[2]*se+De[3]<Q){Ae=!1;break}if(!Ae)continue}if(!F&&!D(ae)&&!i.isHill(I,se))continue;let W=d[ae],ie=O[W],he=Math.sqrt((I-z.x)**2+(ee-z.y)**2+(se-z.z)**2)*G*(.9+.2*c[b+7]);if(he>2600)continue;let ce=0,Re=Math.min(ie.length,v[W]-1);for(;ce<Re&&he>ie[ce]*(ce<2?1.04:1.012);)ce++;let fe=ce<2?.04:.012;if(ce<Re&&he>ie[ce]*(1-fe)){let Ae=Ss(Math.round((he/ie[ce]-1+fe)/(2*fe)*17),1,16);te(P,W,ce,ae,Ae),te(P,W,ce+1,ae,-Ae)}else te(P,W,ce,ae,0)}}return R(P,H[0]),!0},shadow(S,U,z,J){X(f);let K=J<40?1:J<110?2:3;for(let G of _){let k=G.x-S.x,ne=G.y-S.y,ae=G.z-S.z;if(!(Math.abs(k*U.x+ne*U.y+ae*U.z)>J+G.r||Math.abs(k*z.x+ne*z.y+ae*z.z)>J+G.r))for(let b=G.a;b<G.b;b++){let I=b*8,q=c[I]-S.x,ee=c[I+1]+c[I+5]*.5-S.y,se=c[I+2]-S.z,W=J+p[b];if(!F&&!D(b))continue;let ie=i.U.uClr.value;ie.w>0&&c[I+5]>2&&Math.hypot(c[I]-ie.x,c[I+2]-ie.z)<ie.w+p[b]*.7||Math.abs(q*U.x+ee*U.y+se*U.z)>W||Math.abs(q*z.x+ee*z.y+se*z.z)>W||te(f,d[b],K,b,0)}}R(f,H[1])}}}var Z={plaster:0,tile:1,thatch:2,wood:3,stone:4,canvas:5,metal:6,bamboo:7,pool:8,dark:9,lamp:10,flat:11,rope:12,glass:13},ws=class{constructor(){this.v=[],this.i=[],this.n=0,this.o=[0,0,0],this.c=1,this.s=0}at(e,t,n,s=0){let a=s*Math.PI/180;return this.o=[e,t,n],this.c=Math.cos(a),this.s=Math.sin(a),this}p(e,t,n){return[this.o[0]+e*this.c-n*this.s,this.o[1]+t,this.o[2]+e*this.s+n*this.c]}poly(e,t,n,s,a){let r=e.map(C=>this.p(C[0],C[1],C[2])),o=r[0],l=r[1],c=r[2],d=(l[1]-o[1])*(c[2]-o[2])-(l[2]-o[2])*(c[1]-o[1]),p=(l[2]-o[2])*(c[0]-o[0])-(l[0]-o[0])*(c[2]-o[2]),h=(l[0]-o[0])*(c[1]-o[1])-(l[1]-o[1])*(c[0]-o[0]),u=Math.hypot(d,p,h)||1;d/=u,p/=u,h/=u;let M=e[1].map((C,H)=>C-e[0][H]),L=Math.hypot(...M)||1,_=M.map(C=>C/L),v=[0,0,0];{let C=e[0],H=e[1],y=e[2];v[0]=(H[1]-C[1])*(y[2]-C[2])-(H[2]-C[2])*(y[1]-C[1]),v[1]=(H[2]-C[2])*(y[0]-C[0])-(H[0]-C[0])*(y[2]-C[2]),v[2]=(H[0]-C[0])*(y[1]-C[1])-(H[1]-C[1])*(y[0]-C[0]);let P=Math.hypot(...v)||1;v.forEach((f,w)=>v[w]=f/P)}let $=[v[1]*_[2]-v[2]*_[1],v[2]*_[0]-v[0]*_[2],v[0]*_[1]-v[1]*_[0]],j=this.n;r.forEach((C,H)=>{let y=[e[H][0]-e[0][0],e[H][1]-e[0][1],e[H][2]-e[0][2]],P=s?s[H]:[y[0]*_[0]+y[1]*_[1]+y[2]*_[2],y[0]*$[0]+y[1]*$[1]+y[2]*$[2]],f=a?a[H]:null;f&&(f=[f[0]*this.c-f[2]*this.s,f[1],f[0]*this.s+f[2]*this.c]),this.v.push(C[0],C[1],C[2],f?f[0]:d,f?f[1]:p,f?f[2]:h,P[0],P[1],n[0],n[1],n[2],t),this.n++});for(let C=1;C<e.length-1;C++)this.i.push(j,j+C,j+C+1);return this}box(e,t,n,s,a,r,o,l,c=""){let d=e-s/2,p=e+s/2,h=n-r/2,u=n+r/2,M=t+a;return c.includes("s")||this.poly([[d,t,u],[p,t,u],[p,M,u],[d,M,u]],o,l),c.includes("n")||this.poly([[p,t,h],[d,t,h],[d,M,h],[p,M,h]],o,l),c.includes("e")||this.poly([[p,t,u],[p,t,h],[p,M,h],[p,M,u]],o,l),c.includes("w")||this.poly([[d,t,h],[d,t,u],[d,M,u],[d,M,h]],o,l),c.includes("t")||this.poly([[d,M,u],[p,M,u],[p,M,h],[d,M,h]],o,l),!c.includes("b")&&t>.05&&this.poly([[d,t,h],[p,t,h],[p,t,u],[d,t,u]],o,l),this}bar(e,t,n,s,a,r=6,o=n){let l=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],c=Math.hypot(...l)||1;l.forEach((M,L)=>l[L]=M/c);let d=Math.abs(l[1])>.9?[1,0,0]:[0,1,0],p=[l[1]*d[2]-l[2]*d[1],l[2]*d[0]-l[0]*d[2],l[0]*d[1]-l[1]*d[0]],h=Math.hypot(...p);p=p.map(M=>M/h);let u=[p[1]*l[2]-p[2]*l[1],p[2]*l[0]-p[0]*l[2],p[0]*l[1]-p[1]*l[0]];for(let M=0;M<r;M++){let L=M/r*6.2832,_=(M+1)/r*6.2832,v=(j,C,H)=>[C[0]+(p[0]*Math.cos(j)+u[0]*Math.sin(j))*H,C[1]+(p[1]*Math.cos(j)+u[1]*Math.sin(j))*H,C[2]+(p[2]*Math.cos(j)+u[2]*Math.sin(j))*H],$=j=>[p[0]*Math.cos(j)+u[0]*Math.sin(j),p[1]*Math.cos(j)+u[1]*Math.sin(j),p[2]*Math.cos(j)+u[2]*Math.sin(j)];this.poly([v(_,e,n),v(L,e,n),v(L,t,o),v(_,t,o)],s,a,[[_*n,0],[L*n,0],[L*n,c],[_*n,c]],[$(_),$(L),$(L),$(_)])}return this}post(e,t,n,s,a,r,o,l=7,c=a){return this.bar([e,n,t],[e,s,t],a,r,o,l,c)}hip(e,t,n,s,a,r,o,l){let c=e/2+a,d=t/2+a,p=e>=t,h=Math.max(p?c-d*.92:d-c*.92,.05),u=p?[-h,n+s,0]:[0,n+s,-h],M=p?[h,n+s,0]:[0,n+s,h],L=n-a*s/(Math.min(e,t)/2+a)*.6,_=[-c,L,d],v=[c,L,d],$=[c,L,-d],j=[-c,L,-d];return p?(this.poly([_,v,M,u],r,o),this.poly([$,j,u,M],r,o),this.poly([v,$,M],r,o),this.poly([j,_,u],r,o)):(this.poly([_,v,M],r,o),this.poly([$,j,u],r,o),this.poly([v,$,u,M],r,o),this.poly([j,_,M,u],r,o)),l&&this.poly([j,$,v,_].map(C=>[C[0],C[1]+.02,C[2]]),Z.wood,l),this.fascia([_,v,$,j],r===Z.thatch?.34:.12,r,o),this}gable(e,t,n,s,a,r,o,l,c){let d=e/2+a*.7,p=t/2+a,h=n-a*s/(t/2)*.8;if(!(e>=t)){let L=[this.c,this.s],_=this.c,v=this.s;return this.c=-v,this.s=_,this.gable(t,e,n,s,a,r,o,l,c),this.c=L[0],this.s=L[1],this}if(this.poly([[-d,h,p],[d,h,p],[d,n+s,0],[-d,n+s,0]],r,o),this.poly([[d,h,-p],[-d,h,-p],[-d,n+s,0],[d,n+s,0]],r,o),l&&(this.poly([[-d,n+s-.1,0],[d,n+s-.1,0],[d,h-.1,p],[-d,h-.1,p]],Z.wood,l),this.poly([[d,n+s-.1,0],[-d,n+s-.1,0],[-d,h-.1,-p],[d,h-.1,-p]],Z.wood,l)),c)for(let L of[1,-1]){let _=e/2*L;this.poly(L>0?[[_,n,t/2],[_,n,-t/2],[_,n+s*.94,0]]:[[_,n,-t/2],[_,n,t/2],[_,n+s*.94,0]],Z.plaster,c)}let M=r===Z.thatch?.32:.12;for(let L of[1,-1])this.poly(L>0?[[-d,h-M,p],[d,h-M,p],[d,h,p],[-d,h,p]]:[[d,h-M,-p],[-d,h-M,-p],[-d,h,-p],[d,h,-p]],r,o.map(_=>_*.8));for(let L of[1,-1])for(let _ of[1,-1]){let v=d*L,$=[[v,h-M,p*_],[v,n+s-M,0],[v,n+s,0],[v,h,p*_]];this.poly(L*_>0?$:$.reverse(),r,o.map(j=>j*.8))}return this}fascia(e,t,n,s){for(let a=0;a<e.length;a++){let r=e[a],o=e[(a+1)%e.length];this.poly([[r[0],r[1]-t,r[2]],[o[0],o[1]-t,o[2]],o,r],n,s.map(l=>l*.8))}}cone(e,t,n,s,a,r=20,o=0,l=0,c=0,d=6.2832,p=.1){let h=[[e,t],[e*.62,t+n*(.38-p*.5)],[e*.28,t+n*(.72-p*.3)],[.02,t+n]];for(let u=0;u<r;u++){let M=c+(d-c)*u/r,L=c+(d-c)*(u+1)/r;for(let C=0;C<3;C++){let H=(X,te)=>[o+Math.cos(X)*te[0],te[1],l+Math.sin(X)*te[0]],y=Math.hypot(h[C][0]-h[C+1][0],h[C+1][1]-h[C][1]),P=(h[C][0]-h[C+1][0])/y,f=(h[C+1][1]-h[C][1])/y,w=X=>[Math.cos(X)*f,P,Math.sin(X)*f],O=C*e*.45;this.poly([H(L,h[C]),H(M,h[C]),H(M,h[C+1]),H(L,h[C+1])],s,a,[[L*e,O],[M*e,O],[M*e,O+y],[L*e,O+y]],[w(L),w(M),w(M),w(L)])}let _=C=>[o+Math.cos(C)*e,t,l+Math.sin(C)*e],v=s===Z.thatch?.3:.1,$=_(M),j=_(L);this.poly([[j[0],t-v,j[2]],[$[0],t-v,$[2]],$,j],s,a.map(C=>C*.75))}return this}disc(e,t,n,s,a=20,r=0,o=0){let l=[];for(let c=0;c<a;c++){let d=-c/a*6.2832;l.push([r+Math.cos(d)*e,t,o+Math.sin(d)*e])}return this.poly(l,n,s)}};var pa={luz:[[[-560,11],[-503,-9],[-354,-34],[-215,-60],[-109,-76],[-16,-17],[61,38],[141,241],[162,292],[213,419],[278,634]]],canal:[[[-86.5,-367],[-81.5,-354],[-75.5,-348.5],[-69,-341],[-58,-332],[-52,-323]],[[-68,-398],[-61.5,-385],[-52,-370],[-46,-359.5],[-40,-350],[-33,-338],[-23,-322]],[[-12.5,-234],[-7,-224],[-1.3,-210],[3.8,-196],[8.8,-184],[11.3,-178]],[[152,85.5],[158,102],[162,120],[165.5,136.5],[169,151],[172,167],[173.3,178]],[[77,500.5],[77.6,553.5],[83,595],[90,618]]],zanja:[[[-205,297],[-234,291],[-242,283],[-260,253.5],[-284,226],[-309,197]],[[-255,277],[-263,291],[-268.5,316],[-274,344],[-281,372],[-304,457],[-299,512],[-410,516],[-486,520]]]},$h={luz:[1,.78,.1],canal:[.12,.42,1],zanja:[.45,.78,1]};var be={ochre:[.6,.4,.17],white:[.8,.77,.7],cream:[.74,.66,.5],stone:[.5,.44,.34],rough:[.56,.42,.31],tile:[.56,.215,.115],tile2:[.62,.27,.15],thatch:[.255,.225,.185],straw:[.34,.25,.135],wood:[.3,.175,.085],dark:[.11,.075,.045],red:[.52,.025,.03],redm:[.5,.03,.022],canvas:[.74,.49,.16],pale:[.74,.66,.52],metal:[.42,.44,.45],white2:[.84,.81,.74],bamboo:[.52,.4,.19],plank:[.42,.31,.2],grey:[.4,.4,.39],pink:[.62,.5,.43],door:[.3,.1,.05],coping:[.72,.63,.48],lounge:[.5,.52,.53]},an=(i,e)=>i.map(t=>t*e);function Jh(i){let e=i.site,t=i.hAt,n=[],s=(m=>()=>(m=m*16807%2147483647)/2147483647)(4711),a={},r=(m,g)=>{let x=Math.floor((m+560)/150)+"_"+Math.floor((g+640)/150);return a[x]||(a[x]=new ws)},o=(m,g,x,A=1,E=7)=>n.push([m,g,x,A,E]);i.solids=[];let l=m=>{let g=-1e9;for(let[x,A]of[[0,0],[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let E=Math.cos(m.r*Math.PI/180),F=Math.sin(m.r*Math.PI/180);g=Math.max(g,t(m.x+x*m.w*E-A*m.d*F,m.z+x*m.w*F+A*m.d*E))}return g},c=(m,g,x,A,E,F,D,S,U)=>{let z=Math.cos(A),J=Math.sin(A),K=(k,ne,ae)=>[g+k*z-ae*J,D+ne,x+k*J+ae*z];m.poly([K(-E/2,0,.03),K(E/2,0,.03),K(E/2,F,.03),K(-E/2,F,.03)],S,U);let G=.08;for(let[k,ne,ae,b]of[[-E/2-G,0,-E/2,F],[E/2,0,E/2+G,F],[-E/2-G,F,E/2+G,F+G]])m.poly([K(k,ne,.06),K(ae,ne,.06),K(ae,b,.06),K(k,b,.06)],Z.wood,be.wood);if(S===Z.glass){for(let[k,ne,ae,b]of[[-.03,0,.03,F],[-E/2,F*.62-.025,E/2,F*.62+.025]])m.poly([K(k,ne,.05),K(ae,ne,.05),K(ae,b,.05),K(k,b,.05)],Z.wood,be.wood);m.box(...(()=>{let k=K(0,-.1,.1);return[k[0],k[1],k[2]]})(),Math.abs(z)*(E+.3)+Math.abs(J)*.2,.1,Math.abs(J)*(E+.3)+Math.abs(z)*.2,Z.stone,be.coping)}else if(S===Z.wood)for(let k of[.34,.66])m.poly([K(-E/2+.1,F*k-.32,.045),K(E/2-.1,F*k-.32,.045),K(E/2-.1,F*k+.22,.045),K(-E/2+.1,F*k+.22,.045)],Z.wood,U.map(ne=>ne*.72))},d=(m,g,x,A)=>{let E=g.d/A;for(let F=0;F<A;F++){let D=(F+.5)*E-g.d/2;c(m,-g.w/2,D,Math.PI/2,Math.min(E*.62,2.6),1.25,x+1.05,Z.dark,[.045,.038,.032]),m.box(-g.w/2-.22,x+.97,D,.5,.08,Math.min(E*.62,2.6)+.3,Z.wood,be.wood)}},p=(m,g,x,A,E,F=1,D=3.2)=>{let S=x%2?g.d:g.w,U=x%2?g.w/2:g.d/2,z=Math.max(1,Math.floor((S-1)/D));for(let J=0;J<z;J++){let K=(J+.5)/z*S-S/2,G=x*Math.PI/2,k=x===0?K:x===2?-K:x===1?-U:U,ne=x===0?U:x===2?-U:x===1?K:-K,ae=F&&J%2===0;c(m,k,ne,G,ae?.95:1.1,ae?2.05:1.05,A+(ae?.02:.95),ae?Z.wood:Z.glass,ae?be.door:[.05,.07,.08])}},h=(m,g,x,A,E,F=4)=>{m.box(g,x+.7,A,.95,.05,.95,Z.wood,be.plank),m.post(g,A,x,x+.7,.05,Z.wood,be.dark,4);for(let D=0;D<F;D++){let S=D/F*6.2832+.4,U=g+Math.cos(S)*.85,z=A+Math.sin(S)*.85;m.box(U,x+.42,z,.44,.05,.44,Z.wood,be.wood,"b");let J=Math.cos(S),K=Math.sin(S);for(let ae of[-.18,.18])for(let b of[-.18,.18])m.box(U+ae,x,z+b,.045,.42,.045,Z.wood,be.dark,"t");let G=U+J*.2,k=z+K*.2,ne=[[G-K*.2,x+.5,k+J*.2],[G+K*.2,x+.5,k-J*.2],[G+K*.2+J*.07,x+.95,k-J*.2+K*.07],[G-K*.2+J*.07,x+.95,k+J*.2+K*.07]];m.poly(ne,Z.wood,be.wood)}E&&u(m,g,x,A)},u=(m,g,x,A,E=1.55,F=be.red)=>{m.post(g,A,x,x+2.55,.03,Z.metal,be.white2,5),m.cone(E,x+2.15,.55,Z.canvas,F,8,g,A,.39,.39+6.2832,-.2)},M=(m,g,x,A,E)=>{let F=Math.cos(E),D=Math.sin(E),S=(U,z,J)=>[g+U*F-J*D,x+z,A+U*D+J*F];m.poly([S(-.32,.34,.95),S(.32,.34,.95),S(.32,.34,-.25),S(-.32,.34,-.25)],Z.canvas,be.lounge),m.poly([S(-.32,.34,-.25),S(.32,.34,-.25),S(.32,.86,-.85),S(-.32,.86,-.85)],Z.canvas,be.lounge),m.poly([S(.32,.33,-.25),S(-.32,.33,-.25),S(-.32,.85,-.85),S(.32,.85,-.85)],Z.canvas,be.lounge);for(let U of[-.28,.28])for(let z of[-.3,.85]){let J=S(U,0,z),K=S(U,.34,z);m.bar(J,K,.02,Z.metal,be.white2,4)}},L=(m,g,x,A,E,F=.5)=>{let D=null;for(let S=0;S<=E;S++){let U=S/E,z=g[0]+(x[0]-g[0])*U,J=g[2]+(x[2]-g[2])*U,K=g[1]+(x[1]-g[1])*U-A*4*U*(1-U),G=[z,K,J];if(D&&m.bar(D,G,.008,Z.rope,[.05,.05,.05],3),S&&S<E&&m.box(z,K-.09,J,.06,.08,.06,Z.lamp,[1,.72,.36]),S%4===2){let k=m.p(z,K,J);o(k[0],k[1],k[2],F,6)}D=G}},_={tile(m,g,x){let E=g.h,F=g.priv?be.cream:g.id[0]==="q"?be.white:g.id.startsWith("fb")?be.ochre:g.id.startsWith("banos")||g.id.startsWith("camp")?be.pink:be.white,D=g.stor||1,S=E+(D-1)*2.7;m.box(0,x-.9,0,g.w+.5,.9+.18,g.d+.5,Z.stone,be.stone);let U=g.w>=g.d;if(g.open){let z=Math.max(2,Math.round(g.w/4)),J=Math.max(2,Math.round(g.d/4));for(let K=0;K<=z;K++)for(let G=0;G<=J;G++)if(K===0||G===0||K===z||G===J){let k=(K/z-.5)*(g.w-.5),ne=(G/J-.5)*(g.d-.5);m.post(k,ne,x+.18,x+S,.19,Z.stone,be.pale,8),m.box(k,x+S-.42,ne,.62,.42,.62,Z.stone,be.coping)}if(m.hip(g.w,g.d,x+S,g.rise||Math.min(g.w,g.d)*.3,.9,Z.tile,be.tile,be.wood),g.w>7)for(let K=-Math.floor((g.w-3)/5.2);K<=Math.floor((g.w-3)/5.2);K++)for(let G=-Math.floor((g.d-3)/5.2);G<=Math.floor((g.d-3)/5.2);G++)h(m,K*2.6,x+.18,G*2.6);v(m,0,x+S,0,1.2,11)}else{let z=g.porch?1.9:0;m.box(0,x+.18,-z/2,g.w,S,g.d-z,g.clad?Z.stone:Z.plaster,g.clad?be.stone:F,"tb"),m.box(0,x+.18,-z/2,g.w+.06,.55,g.d-z+.06,Z.stone,g.id.startsWith("fb")||g.id[0]==="q"?be.rough:be.stone,"tb");for(let J=0;J<D;J++){let K=z?{w:g.w,d:g.d-z}:g,G=m;if(z){let k=m.o.slice(),ne=m.p(0,0,-z/2);m.o=[ne[0],k[1],ne[2]],p(m,K,0,x+.18+J*2.7,2.7),p(m,K,2,x+.18+J*2.7,2.7,0,3.6),p(m,K,1,x+.18+J*2.7,2.7,0,4),p(m,K,3,x+.18+J*2.7,2.7,0,4),m.o=k}else for(let k=0;k<4;k++)g.counter&&k===1?d(m,g,x+.18,5):p(m,g,k,x+.18+J*2.7,2.7,k===0||k===2?1:0,3.4)}if(D>1){m.box(0,x+.18+2.75,g.d/2+.55,g.w,.12,1.2,Z.wood,be.wood),m.box(0,x+.18+3.75,g.d/2+1.1,g.w,.07,.07,Z.wood,be.wood);for(let J=0;J<=g.w/2.6;J++)m.post(-g.w/2+J*2.6,g.d/2+1.1,x,x+.18+S,.07,Z.wood,be.wood,5)}if(z)for(let J=0;J<=Math.round(g.w/3);J++)m.post(-g.w/2+.2+J*(g.w-.4)/Math.round(g.w/3),g.d/2-.2,x+.18,x+.18+S,.1,Z.wood,be.wood,6);!g.rise&&(g.w>14||g.d>14)?m.hip(g.w,g.d,x+.18+S,Math.min(g.w,g.d)*.27,.75,Z.tile,s()<.5?be.tile:be.tile2,be.wood):m.gable(g.w,g.d,x+.18+S,g.rise||Math.min(g.w,g.d)*.26,.7,Z.tile,s()<.5?be.tile:be.tile2,be.wood,F),v(m,0,x+2.5,g.d/2+1,.8,8),g.w>12&&v(m,g.w/2-1,x+2.5,-g.d/2-1,.6,7)}$(g,!g.open)},thatch(m,g,x){let A=g.bamboo?.42:.16;if(m.box(0,x-1.2,0,g.w+(g.floor?5:.5),1.2+A,g.d+(g.floor?4:.5),g.floor?Z.stone:Z.stone,be.stone),g.bamboo){let D=g.stor||1,S=D>1?2.18:2.05,U=S*D,z=g.d>g.w,J=g.w-2.4,K=g.d-.6,G=g.bal||[1,-1];m.box(0,x+A,0,J,U,K,Z.plaster,be.ochre,"tb");for(let k of[1,-1]){let ne=m.c,ae=m.s,b={w:K,d:J};k>0?(m.c=-ae,m.s=ne):(m.c=ae,m.s=-ne);for(let I=0;I<D;I++)p(m,b,0,x+A+I*S,S,G.includes(k)?1:0,2.9);if(G.includes(k)){if(D>1){m.box(0,x+A+S,J/2+.6,K,.14,1.25,Z.wood,be.wood);for(let I=0;I<4;I++)m.bar([-K/2,x+A+S+.35+I*.22,J/2+1.18],[K/2,x+A+S+.35+I*.22,J/2+1.18],.035,Z.bamboo,be.bamboo,4)}for(let I=0;I<=Math.round(K/2.6);I++)m.post(-K/2+I*K/Math.round(K/2.6),J/2+1.18,x+.1,x+A+U,.085,Z.wood,be.wood,6)}m.c=ne,m.s=ae}m.hip(g.w-.6,g.d,x+A+U-.05,(g.ridge||9)-A-U,.9,Z.thatch,be.thatch,be.wood),v(m,g.w/2+.4,x+2.6,0,.7,8),v(m,-g.w/2-.4,x+2.6,0,.7,8),$(g,!0);return}let E=Math.max(1,Math.round(g.w/4.2)),F=Math.max(1,Math.round(g.d/4.2));for(let D=0;D<=E;D++)for(let S=0;S<=F;S++)(D===0||S===0||D===E||S===F)&&m.post((D/E-.5)*(g.w-.6),(S/F-.5)*(g.d-.6),x+A,x+A+g.h+.3,.13,Z.wood,be.wood,7,.1);if(m.hip(g.w,g.d,x+A+g.h,Math.min(g.w,g.d)*.52,1.1,Z.thatch,g.id==="pozaazul"?be.straw:be.thatch,be.wood),g.w>9)for(let D=-2;D<=2;D++)for(let S=-1;S<=1;S++)Math.abs(D*3.6)<g.w/2-1&&Math.abs(S*3.2)<g.d/2-1&&!(g.amate&&D===0&&S===0)&&h(m,D*3.6,x+A,S*3.2);g.w<6&&m.box(0,x+A,0,g.w*.7,1.1,g.d*.5,Z.wood,be.wood),g.w>9?(L(m,[-g.w/2,x+3.1,-g.d/2],[g.w/2,x+3.1,g.d/2],.3,20,.55),L(m,[-g.w/2,x+3.1,g.d/2],[g.w/2,x+3.1,-g.d/2],.3,20,.55)):v(m,0,x+2.7,0,.8,7)},palapa(m,g,x){let A=g.w/2,E=.22;m.disc(A+.6,x+E,Z.stone,be.stone,24);for(let D=0;D<24;D++){let S=D/24*6.2832,U=(D+1)/24*6.2832,z=(J,K)=>[Math.cos(J)*(A+.6),K,Math.sin(J)*(A+.6)];m.poly([z(U,x-.8),z(S,x-.8),z(S,x+E),z(U,x+E)],Z.stone,be.stone)}let F=Math.max(6,Math.round(A*1.6));for(let D=0;D<F;D++){let S=D/F*6.2832;m.post(Math.cos(S)*(A-.7),Math.sin(S)*(A-.7),x+E,x+E+g.h+.3,.12,Z.wood,be.wood,7)}if(g.rooms){let D=A-1.6;for(let S=0;S<20;S++){let U=S/20*6.2832,z=(S+1)/20*6.2832,J=(K,G)=>[Math.cos(K)*D,G,Math.sin(K)*D];m.poly([J(z,x+E),J(U,x+E),J(U,x+E+2.5),J(z,x+E+2.5)],S%5===0?Z.dark:Z.plaster,S%5===0?[.04,.035,.03]:be.pink)}$(g,!0)}else if(A>6)for(let D=0;D<7;D++){let S=D/7*6.2832;h(m,Math.cos(S)*A*.52,x+E,Math.sin(S)*A*.52)}if(g.steps)for(let D=1;D<g.steps;D++){let S=A+.6+D*.42,U=x+E-D*.15,z=(J,K)=>[Math.cos(J)*S,K,Math.sin(J)*S];m.disc(S,U,Z.stone,be.stone,24);for(let J=0;J<24;J++){let K=J/24*6.2832,G=(J+1)/24*6.2832;m.poly([z(G,U-.3),z(K,U-.3),z(K,U),z(G,U)],Z.stone,be.stone)}}m.cone(A+.7,x+E+g.h-.15,g.tip||A*(A<5?1.35:.78),Z.thatch,be.thatch,g.hex?6:26,0,0,0,6.2832,.22),v(m,0,x+2.6,0,1,A+3)},flat(m,g,x){m.box(0,x-.6,0,g.w,.6+g.h,g.d,Z.plaster,g.priv?be.cream:be.white,"b"),m.box(0,x+g.h,0,g.w+.5,.22,g.d+.5,Z.flat,g.id==="staff9"?[.15,.19,.16]:be.white2),g.counter&&d(m,g,x,3);for(let A=0;A<4;A++)g.counter&&A===1||p(m,g,A,x,2.7,A===0?1:0,4);$(g,!0),v(m,-g.w/2-.6,x+2.6,0,.8,8)},tent(m,g,x){for(let A of[-1,1]){let E=A*g.d/4,F=g.w/2+.6,D=g.d/4+.4,S=x+4.9,U=x+2.7,z=[-F,U,E+D],J=[F,U,E+D],K=[F,U,E-D],G=[-F,U,E-D],k=[0,S,E];for(let ne of[[z,J,k],[J,K,k],[K,G,k],[G,z,k]])m.poly(ne,Z.canvas,be.white2),m.poly(ne.slice().reverse(),Z.canvas,be.white2);for(let ne of[z,J,K,G])m.post(ne[0]*.97,ne[2],x,U,.05,Z.metal,be.metal,5)}for(let A of[-1,1])m.box(A*(g.w/2-.6),x,0,.8,1.05,g.d*.8,Z.wood,be.plank);for(let A of[-3,0,3])h(m,0,x,A);for(let A of[-4,-1.5,1.5,4])v(m,0,x+2.5,A,.9,7);for(let A of[-4,-2,0,2,4])for(let E of[-1.6,1.6])m.box(E,x+2.2,A,.26,.34,.26,Z.lamp,[1,.55,.2])},bell(m,g,x){let A=g.w/2;m.box(1.6,x-.5,0,g.w+4.2,.74,g.d+1.4,Z.wood,be.plank),x+=.24;let E=12;m.cone(A,x+.75,2.15,Z.canvas,be.canvas,E,-1.2,0,0,6.2832,.34);for(let S=0;S<E;S++){let U=S/E*6.2832,z=(S+1)/E*6.2832,J=(K,G,k)=>[-1.2+Math.cos(K)*k,G,Math.sin(K)*k];m.poly([J(z,x,A*.97),J(U,x,A*.97),J(U,x+.77,A),J(z,x+.77,A)],S===0||S===E-1?Z.dark:Z.canvas,S===0||S===E-1?[.1,.07,.04]:be.canvas)}let F=A+1.1;for(let S=0;S<7;S++){let U=-1.9+S*.54,z=(K,G)=>[F+Math.cos(K)*1.35,G,Math.sin(K)*1.6],J=[z(U+.54,x),z(U,x),z(U,x+1.95),z(U+.54,x+1.95)];m.poly(J,Z.wood,be.pink),m.poly(J.slice().reverse(),Z.wood,be.pink)}for(let S of[-1.4,1.4])for(let U of[-1.7,1.7])m.post(F+S,U,x,x+(S<0?2.35:2.85),.05,Z.metal,be.dark,4);let D=[[F-1.8,x+2.3,2.1],[F+1.8,x+2.9,2.1],[F+1.8,x+2.9,-2.1],[F-1.8,x+2.3,-2.1]];m.poly(D,Z.wood,be.wood),m.poly(D.slice().reverse(),Z.wood,be.wood),v(m,-1.2,x+1.4,0,.75,6,.2)},fan(m,g,x){let A=g.w/2,E=18,F=.16,D=[];for(let S=0;S<=E;S++){let U=-Math.PI/2+S/E*Math.PI;D.push(U)}for(let S=0;S<E;S++){let U=D[S],z=D[S+1];m.poly([[0,x+F,0],[Math.cos(z)*A,x+F,Math.sin(z)*A],[Math.cos(U)*A,x+F,Math.sin(U)*A]],Z.stone,be.pale);let J=x+3.5,K=x+8.2,G=[0,K,0],k=[Math.cos(U)*(A+1.2),J,Math.sin(U)*(A+1.2)],ne=[Math.cos(z)*(A+1.2),J,Math.sin(z)*(A+1.2)];if(m.poly([G,ne,k],Z.metal,an(be.redm,S%2?1:.93)),m.poly([[0,K-.15,0],[k[0],k[1]-.15,k[2]],[ne[0],ne[1]-.15,ne[2]]],Z.wood,be.dark),m.poly([[ne[0],J-.18,ne[2]],[k[0],J-.18,k[2]],k,ne],Z.metal,an(be.redm,.8)),S%2===0){let ae=(U+z)/2,b=Math.cos(ae)*(A-.8),I=Math.sin(ae)*(A-.8);m.post(b,I,x+F,x+3.3,.26,Z.stone,be.pale,9),m.box(b,x+2.9,I,.86,.6,.86,Z.stone,be.coping)}}{let S=A+.2,U=z=>[[-.12,x,S],[-.12,x,-S],[-.12,x+3.3,-S],[-.12,x+7.9,0],[-.12,x+3.3,S]];m.poly(U().reverse(),Z.plaster,be.cream),m.poly(U().map(z=>[z[0]-.3,z[1],z[2]]),Z.plaster,be.cream),m.box(-3.4,x,0,6.2,3.1,g.d*.55,Z.plaster,be.cream),m.box(-3.4,x+3.1,0,6.8,.25,g.d*.58,Z.flat,be.white2)}for(let S=0;S<14;S++){let U=-1.25+S%7*.42,z=A*(S<7?.42:.68);h(m,Math.cos(U)*z,x+F,Math.sin(U)*z)}for(let S of[-1,-.35,.35,1])v(m,Math.cos(S)*A*.6,x+3,Math.sin(S)*A*.6,1.1,10)},green(m,g,x){let E=g.w/2,F=[.3,.36,.3];for(let D=0;D<7;D++){let S=D/7*Math.PI,U=(D+1)/7*Math.PI,z=(K,G)=>[-Math.cos(K)*E,x+Math.sin(K)*g.h,G],J=[z(S,g.d/2),z(U,g.d/2),z(U,-g.d/2),z(S,-g.d/2)];m.poly(J,Z.canvas,F),m.poly(J.slice().reverse(),Z.canvas,F)}for(let D of[-E*.5,0,E*.5])for(let S=-g.d/2+1;S<g.d/2-1;S+=1.1)m.box(D,x,S,.9,.55,.8,Z.wood,be.plank),m.box(D,x+.55,S,.7,.35,.6,Z.canvas,[.1,.2,.05])},walk(m,g,x){let A=Math.round(g.w/3);for(let E=0;E<=A;E++)for(let F of[-1,1]){let D=-g.w/2+E*g.w/A,S=m.p(D,0,F*(g.d/2-.1));m.post(D,F*(g.d/2-.1),t(S[0],S[2]),x+g.h,.07,Z.wood,be.wood,5)}m.gable(g.w,g.d,x+g.h,.7,.35,Z.thatch,be.straw,be.wood);for(let E=0;E<A;E+=2)v(m,-g.w/2+(E+.5)*g.w/A,x+2.4,0,.6,5)},canopy(m,g,x){let A=[.84,.85,.83],E=x+3;for(let F=0;F<=5;F++)for(let D of[-1,1])m.post(D*(g.w/2-.2),-g.d/2+F*g.d/5,x,E,.06,Z.metal,be.metal,5);for(let F=0;F<10;F++){let D=-g.d/2+F*g.d/10,S=D+g.d/10,U=[[-g.w/2,E,S],[0,E+.7,S],[0,E+.7,D],[-g.w/2,E,D]],z=[[0,E+.7,S],[g.w/2,E,S],[g.w/2,E,D],[0,E+.7,D]];for(let J of[U,z])m.poly(J,Z.canvas,A),m.poly(J.slice().reverse(),Z.canvas,A.map(K=>K*.72))}},solar(m,g,x){for(let A=0;A<=5;A++)for(let E of[-1,1])m.post(E*(g.w/2-.3),-g.d/2+A*g.d/5,x,x+3+E*.5,.07,Z.metal,be.metal,5);for(let A=0;A<9;A++)for(let E=0;E<3;E++){let F=-g.w/2+E*g.w/3+.08,D=F+g.w/3-.16,S=-g.d/2+A*g.d/9+.08,U=S+g.d/9-.16,z=J=>x+3.05+J/g.w;m.poly([[F,z(F),U],[D,z(D),U],[D,z(D),S],[F,z(F),S]],Z.glass,[.03,.05,.11])}},arch(m,g,x){for(let F of[-1,1])m.box(F*(g.w/2-.9),x,0,1.8,4.1,1.5,Z.stone,be.rough);let A=12,E=g.w/2-1.8;for(let F=0;F<A;F++){let D=F/A*Math.PI,S=(F+1)/A*Math.PI,U=(z,J,K)=>[Math.cos(z)*(E+J),x+3.4+Math.sin(z)*(2+J*.8),K];for(let z of[.6,-.6]){let J=[U(D,0,z),U(D,1.1,z),U(S,1.1,z),U(S,0,z)];m.poly(z>0?J:J.reverse(),Z.plaster,be.white)}m.poly([U(D,1.1,.6),U(D,1.1,-.6),U(S,1.1,-.6),U(S,1.1,.6)],Z.tile,be.tile),m.poly([U(S,0,.6),U(S,0,-.6),U(D,0,-.6),U(D,0,.6)],Z.plaster,be.white)}v(m,-g.w/2,x+4.6,0,1,9),v(m,g.w/2,x+4.6,0,1,9)},dome(m,g,x){let A=g.w/2,E=g.h+.35,F=[.4,.315,.295],D=26,S=9,U=(J,K)=>[Math.cos(J)*Math.cos(K)*A,x+Math.pow(Math.sin(K),.92)*E,Math.sin(J)*Math.cos(K)*A];for(let J=0;J<D;J++)for(let K=0;K<S;K++){let G=J/D*6.2832,k=(J+1)/D*6.2832,ne=K/S*1.5708,ae=(K+1)/S*1.5708,b=an(F,.94+.12*s());m.poly(K===S-1?[U(k,ne),U(G,ne),[0,x+E,0]]:[U(k,ne),U(G,ne),U(G,ae),U(k,ae)],Z.plaster,b)}m.disc(A+1.1,x+.03,Z.stone,be.stone,26);let z=A+.05;m.box(0,x,A-.42,1.5,1.35,1,Z.plaster,F);for(let J=0;J<8;J++){let K=J/8*Math.PI,G=(J+1)/8*Math.PI,k=(ne,ae,b)=>[Math.cos(ne)*ae,x+1.35+Math.sin(ne)*ae*.8,b];m.poly([k(K,.75,z+.03),k(G,.75,z+.03),k(G,.75,A-1.6),k(K,.75,A-1.6)].reverse(),Z.plaster,an(F,1.06)),m.poly([[0,x+1.35,z+.03],k(K,.75,z+.03),k(G,.75,z+.03)],Z.plaster,an(F,1.1)),m.poly([[0,x+1.35,z+.05],k(K,.52,z+.05),k(G,.52,z+.05)],Z.wood,be.door)}m.poly([[-.52,x+.06,z+.05],[.52,x+.06,z+.05],[.52,x+1.36,z+.05],[-.52,x+1.36,z+.05]],Z.wood,be.door);for(let J of[.3,.75,1.2])m.bar([-.55,x+J,z+.1],[.55,x+J,z+.1],.02,Z.metal,be.white2,4);for(let J of[-.53,.53])m.bar([J,x+.05,z+.1],[J,x+1.45,z+.1],.02,Z.metal,be.white2,4);$(g,!0),v(m,1.6,x+.5,z+.9,.6,5,.1)},lodge(m,g,x){let E=[.2,.205,.215];m.box(0,x-.9,0,g.w,.9+.14,g.d,Z.stone,be.stone),m.box(0,x+.14,0,g.w-1,g.h,g.d-1,Z.plaster,be.cream,"tb"),m.box(0,x+.14,0,g.w-.94,.5,g.d-.94,Z.stone,be.stone,"tb");let F={w:g.w-1,d:g.d-1};for(let D=0;D<4;D++)p(m,F,D,x+.14,2.7,1,3.6);m.hip(g.w-1,g.d-1,x+.14+g.h,3.1,1.1,Z.tile,E,be.wood),m.box(0,x+.14+g.h+2.55,0,1.9,.85,1.9,Z.glass,[.42,.45,.44],"b"),m.hip(1.9,1.9,x+.14+g.h+3.4,.75,.35,Z.tile,E,be.wood),v(m,0,x+2.5,g.d/2+.4,.7,7),$(g,!0)},house(m,g,x){let A=[be.white,be.cream,[.62,.42,.3],[.55,.62,.6],[.7,.52,.42]][Math.floor(s()*5)];m.box(0,x-1.5,0,g.w,1.5+g.h,g.d,Z.plaster,A,"b");for(let E=0;E<4;E++)p(m,g,E,x,2.7,E===0?1:0,3.4);s()<.42?m.gable(g.w,g.d,x+g.h,1.3,.45,Z.tile,be.tile,null,A):(m.box(0,x+g.h,0,g.w+.2,.35,g.d+.2,Z.flat,be.grey,"t"),m.poly([[-g.w/2,x+g.h+.2,g.d/2],[g.w/2,x+g.h+.2,g.d/2],[g.w/2,x+g.h+.2,-g.d/2],[-g.w/2,x+g.h+.2,-g.d/2]],Z.flat,be.grey),s()<.7&&m.post(g.w*.28,-g.d*.2,x+g.h+.2,x+g.h+1.7,.55,Z.flat,[.05,.05,.055],9)),s()<.5&&v(m,0,x+2.6,g.d/2+.8,.55,8)}};function v(m,g,x,A,E,F,D=.13){let S=m.p(g,x,A);m.box(g,x-.1,A,D,.18,D,Z.lamp,[1,.72,.36]),o(S[0],S[1],S[2],E,F)}function $(m,g){g&&i.solids.push(m)}for(let m of e.B){let g=l(m)+.02;m.y=g;let x=r(m.x,m.z);x.at(m.x,0,m.z,m.r),_[m.k](x,m,g)}{let m=e.B.find(A=>A.id==="pozaazul"),g=r(m.x,m.z).at(m.x,0,m.z,0),x=[.33,.165,.085];g.bar([0,m.y-.3,0],[.3,m.y+3,.2],1.25,Z.wood,x,12,.85),g.bar([.3,m.y+3,.2],[1.1,m.y+10.5,-.6],.85,Z.wood,x,10,.4),g.bar([.4,m.y+4,.2],[-2.6,m.y+11,1.6],.5,Z.wood,x,8,.22);for(let A=0;A<7;A++){let E=A*.9+.3;g.bar([Math.cos(E)*.7,m.y+.9,Math.sin(E)*.7],[Math.cos(E)*2.7,m.y+.05,Math.sin(E)*2.7],.42,Z.wood,x,6,.1)}}let j=e.pools;i.poolMesh=[];for(let m of j){let g=m.p.length/2,x=[];for(let b=0;b<g;b++)x.push([m.p[b*2],m.p[b*2+1]]);let A=0;for(let b=0;b<g;b++){let I=x[b],q=x[(b+1)%g];A+=I[0]*q[1]-q[0]*I[1]}A<0&&x.reverse();let E=0,F=0;for(let b of x)E+=b[0]/g,F+=b[1]/g;let D=r(E,F).at(0,0,0,0),S=m.y+.06,U=S-.16,z=m.y-m.d;m.top=S,m.lv=U;let J=x.map((b,I)=>{let q=x[(I+g-1)%g],ee=x[(I+1)%g],se=ee[1]-q[1],W=-(ee[0]-q[0]),ie=Math.hypot(se,W)||1;return[b[0]+se/ie*.55,b[1]+W/ie*.55]});for(let b=0;b<g;b++){let I=(b+1)%g,q=x[b],ee=x[I],se=J[b],W=J[I];D.poly([[q[0],S,q[1]],[ee[0],S,ee[1]],[W[0],S,W[1]],[se[0],S,se[1]]].reverse(),Z.stone,be.coping),D.poly([[se[0],S-.4,se[1]],[se[0],S,se[1]],[W[0],S,W[1]],[W[0],S-.4,W[1]]],Z.stone,be.coping),D.poly([[q[0],z,q[1]],[ee[0],z,ee[1]],[ee[0],S,ee[1]],[q[0],S,q[1]]],Z.pool,[.55,.8,.82])}let K=$s.triangulateShape(x.map(b=>new nt(b[0],b[1])),[]);for(let b of K){let I=b.map(ee=>[x[ee][0],z,x[ee][1]]),q=(I[1][0]-I[0][0])*(I[2][2]-I[0][2])-(I[1][2]-I[0][2])*(I[2][0]-I[0][0]);D.poly(q<0?I:I.reverse(),Z.pool,[.62,.86,.88])}for(let b of m.isl){D.at(b[0],0,b[1],0),D.cone(.01,0,0,Z.pool,[.6,.8,.8],3);let I=22;for(let q=0;q<I;q++){let ee=q/I*6.2832,se=(q+1)/I*6.2832,W=(ie,he,ce)=>[Math.cos(ie)*he,ce,Math.sin(ie)*he];D.poly([W(se,b[2],z),W(ee,b[2],z),W(ee,b[2],U+.24),W(se,b[2],U+.24)],Z.pool,[.7,.82,.8]),D.poly([W(ee,b[2],U+.24),W(ee,b[2]-.5,U+.24),W(se,b[2]-.5,U+.24),W(se,b[2],U+.24)],Z.stone,be.coping)}D.disc(b[2]-.5,U+.1,b[2]>3?Z.pool:Z.stone,b[2]>3?[.6,.85,.88]:be.coping,22),b[2]<=3&&u(D,0,U+.1,0,1.7),D.at(0,0,0,0)}let G=new vt,k=[],ne=[];x.forEach(b=>k.push(b[0],U,b[1]));for(let b of K)ne.push(...b);G.setAttribute("position",new gt(k,3)),G.setAttribute("fl",new gt(x.flatMap(()=>[0,0,9]),3)),G.setIndex(ne),G.computeBoundingSphere();let ae=new ht(G,i.poolMat);if(ae.renderOrder=20,ae.name="water",i.scene.add(ae),o(E,U-.4,F,.8,9),!m.id.startsWith("isabel")&&m.id!=="chica"){let b=0,I=m.id==="hotel"?2.2:2.6,q=1.2;for(let ee=0;ee<g;ee++){let se=x[ee],W=x[(ee+1)%g],ie=Math.hypot(W[0]-se[0],W[1]-se[1]);for(;q<b+ie;){let he=(q-b)/ie,ce=se[0]+(W[0]-se[0])*he,Re=se[1]+(W[1]-se[1])*he,fe=(W[1]-se[1])/ie,Ae=-(W[0]-se[0])/ie,Q=ce+fe*2.3,De=Re+Ae*2.3,Ce=Math.round(q/I);s()<.82&&(M(D,Q,t(Q,De)+.03,De,Math.atan2(fe,-Ae)+Math.PI+(s()-.5)*.14),Ce%3===0&&u(D,Q+fe*1.1,t(Q+fe,De+Ae),De+Ae*1.1,1.5)),q+=I}b+=ie}}}{let m=e.L.find(G=>G.id==="puente1").p,g=m[0],x=m[2],A=Math.hypot(x[0]-g[0],x[1]-g[1]),E=Math.atan2(x[1]-g[1],x[0]-g[0])*180/Math.PI,F=(g[0]+x[0])/2,D=(g[1]+x[1])/2,S=r(F,D).at(F,0,D,E),U=t(g[0],g[1])+.55,z=t(x[0],x[1])+.55,J=G=>{let k=G/A+.5;return U+(z-U)*k-.42*4*k*(1-k)},K=G=>{let k=G/A+.5;return U+(z-U)*k+2.6-1.75*4*k*(1-k)};for(let G=-A/2;G<A/2-.05;G+=.24)S.box(G+.12,J(G+.12)-.05,0,.21,.05,1.9,Z.wood,an(be.plank,.85+s()*.3));for(let G of[-1,1]){let k=null,ne=null;for(let ae=0;ae<=26;ae++){let b=-A/2+A*ae/26,I=[b,K(b),G*1.06],q=[b,J(b)+1.05,G*1.02];if(k&&(S.bar(k,I,.028,Z.rope,[.1,.09,.08],5),S.bar(ne,q,.018,Z.rope,[.34,.28,.18],4),S.bar([k[0],J(k[0]),G*.98],[I[0],J(I[0]),G*.98],.03,Z.rope,[.1,.09,.08],4)),S.bar([b,J(b),G*.98],I,.01,Z.rope,[.34,.28,.18],3),ae<26)for(let ee=0;ee<3;ee++){let se=b+A/26*(ee+.5)/1.5;ee<2&&se<A/2&&S.box(se,J(se)+.55+.35*((ae+ee)%2),G*1.04,.016,.03,.016,Z.lamp,[1,.72,.36])}k=I,ne=q}}{let G=(k,ne,ae,b,I,q,ee,se,W)=>{let he=Re=>{let fe=Math.cos(Re),Ae=Math.sin(Re),Q=b-(ae-1.6),De=Math.min(q/Math.max(1e-6,Math.abs(fe)),(Ae>0?ee-b:Q)/Math.max(1e-6,Math.abs(Ae)));return[b+Ae*De,fe*De]},ce=Re=>{let fe=Math.cos(Re),Ae=Math.sin(Re);if(se||Ae>=0)return[b+Ae*I,fe*I];let Q=Math.min(I/Math.max(1e-6,Math.abs(fe)),(b-ae+.05)/Math.max(1e-6,Math.abs(Ae)));return[b+Ae*Q,fe*Q]};for(let Re=0;Re<32;Re++){let fe=Re/32*6.2832,Ae=(Re+1)/32*6.2832,Q=ce(fe),De=ce(Ae),Ce=he(fe),Y=he(Ae),T=oe=>[[oe,Q[0],Q[1]],[oe,Ce[0],Ce[1]],[oe,Y[0],Y[1]],[oe,De[0],De[1]]];if(S.poly(T(k),Z.stone,W),S.poly(T(ne).reverse(),Z.stone,W),S.poly([[k,Q[0],Q[1]],[k,De[0],De[1]],[ne,De[0],De[1]],[ne,Q[0],Q[1]]],Z.stone,an(W,.92)),S.poly([[k,Ce[0],Ce[1]],[ne,Ce[0],Ce[1]],[ne,Y[0],Y[1]],[k,Y[0],Y[1]]],Z.stone,be.coping),se)for(let oe of[k-.05,ne+.05]){let ve=[[oe,Q[0],Q[1]],[oe,b+(Q[0]-b)*1.13,Q[1]*1.13],[oe,b+(De[0]-b)*1.13,De[1]*1.13],[oe,De[0],De[1]]];S.poly(oe<k?ve:ve.reverse(),Z.plaster,[.5,.4,.3])}}};G(-A/2-1.05,-A/2-.35,U,U+1.25,1.72,2.75,U+3.75,1,be.rough),G(A/2+.35,A/2+1.05,z,z+1.35,.86,1.75,z+3.35,0,[.5,.33,.23]);for(let k of[A/2+.33,A/2+1.07])for(let ne=0;ne<9;ne++){let ae=ne/9*6.2832,b=k<A/2+.5?-1:1,I=(ee,se)=>[k+b*.03,z+2.75+Math.sin(ee)*se,Math.cos(ee)*se],q=[I(ae-.24,.1),I(ae,.36),I(ae+.24,.1)];S.poly(b<0?q:q.reverse(),Z.plaster,[.72,.56,.36])}for(let[k,ne]of[[-1,U],[1,z]])for(let ae=0;ae<3;ae++)S.box(k*(A/2+1.05+.19+ae*.38),ne-1.6,0,.4,1.6-.02-ae*.18,1.72+(k<0?1.2:.5),Z.stone,be.coping);o(...S.p(-A/2-1.8,U+1.6,0),.7,6),o(...S.p(A/2+1.7,z+1.6,0),.7,6)}for(let G of[-1,1]){let k=null;for(let ne=0;ne<=40;ne++){let ae=-A/2+A*ne/40,b=[ae,J(ae)+.035,G*.89];k&&S.bar(k,b,.016,Z.lamp,[1,.78,.42],4),k=b;let I=2+(ne*7+(G>0?3:0))%4;for(let q=0;q<I;q++)S.box(ae+(q%2?.015:-.015),K(ae)-.14-q*.12,G*1.06,.013,.032,.013,Z.lamp,[1,.76,.42]);ne%5===2&&o(...S.p(ae,J(ae)+.25,G*.89),.3,4.5)}}i.decks.push({x:F,z:D,r:E,w:A+1.4,d:2.1,Y:J})}for(let[m,g,x]of[["puente2",2,3],["puente3",1,2]]){let A=e.L.find(ne=>ne.id===m).p,E=A[g],F=A[x],D=Math.hypot(F[0]-E[0],F[1]-E[1])+1.5,S=Math.atan2(F[1]-E[1],F[0]-E[0])*180/Math.PI,U=(E[0]+F[0])/2,z=(E[1]+F[1])/2,J=r(U,z).at(U,0,z,S),K=m==="puente2"?2:1.5,G=Math.max(t(E[0],E[1]),t(F[0],F[1]))+.35,k=ne=>G+.55*(1-4*ne*ne/D/D);for(let ne=-D/2;ne<D/2-.05;ne+=.3)J.box(ne+.15,k(ne+.15)-.07,0,.27,.07,K,Z.wood,an(be.plank,.85+s()*.3));for(let ne of[-1,1]){J.box(0,G-.12,ne*(K/2-.15),D,.28,.16,Z.wood,be.dark);let ae=null;for(let b=0;b<=8;b++){let I=-D/2+D*b/8,q=[I,k(I)+1,ne*K/2];J.post(I,ne*K/2,k(I)-.1,k(I)+1,.05,Z.wood,be.wood,5),ae&&(J.bar(ae,q,.045,Z.wood,be.wood,5),J.bar([ae[0],ae[1]-.45,ae[2]],[q[0],q[1]-.45,q[2]],.03,Z.wood,be.wood,4)),ae=q}}v(J,-D/2,G+1.2,K/2,.7,6),v(J,D/2,G+1.2,-K/2,.7,6),i.decks.push({x:U,z,r:S,w:D,d:K,Y:k})}{let m=e.L.find(K=>K.id==="p_lago").p,g=m[1],x=m[2],A=Math.hypot(x[0]-g[0],x[1]-g[1]),E=Math.atan2(x[1]-g[1],x[0]-g[0])*180/Math.PI,F=(g[0]+x[0])/2,D=(g[1]+x[1])/2,S=r(F,D).at(F,0,D,E),U=Math.max(t(g[0],g[1]),t(x[0],x[1]))+.05,z=K=>U+.55*(1-4*K*K/A/A),J=18;for(let K=0;K<J;K++){let G=-A/2+A*K/J,k=G+A/J,ne=(ae,b,I)=>[ae,b,I];S.poly([ne(G,z(G),1.05),ne(k,z(k),1.05),ne(k,z(k),-1.05),ne(G,z(G),-1.05)],Z.stone,be.coping);for(let ae of[-1,1]){let b=[ne(G,U-1.1,ae*1.05),ne(k,U-1.1,ae*1.05),ne(k,z(k),ae*1.05),ne(G,z(G),ae*1.05)];S.poly(ae>0?b:b.reverse(),Z.stone,be.stone)}}for(let K of[-1,1]){let G=null;for(let k=0;k<=6;k++){let ne=-A/2+A*k/6,ae=[ne,z(ne)+.72,K*.98];S.post(ne,K*.98,z(ne)-.1,z(ne)+.78,.085,Z.wood,be.wood,6),G&&S.bar(G,ae,.075,Z.wood,be.wood,6),G=ae}}i.decks.push({x:F,z:D,r:E,w:A,d:2.1,Y:z})}{let x=r(-26,45.5).at(-26,0,45.5,15),A=i.lvAt(-26,45.5);if(A>-20){let E=(D,S,U,z,J)=>{let G=[];for(let k=0;k<7;k++){let ne=k/7*6.2832,ae=U*(.8+s()*.4);G.push([Math.cos(ne)*ae,Math.sin(ne)*ae])}for(let k=0;k<7;k++){let ne=G[k],ae=G[(k+1)%7],b=.62;x.poly([[D+ae[0],A-1,S+ae[1]],[D+ne[0],A-1,S+ne[1]],[D+ne[0]*b,A+z,S+ne[1]*b],[D+ae[0]*b,A+z,S+ae[1]*b]],Z.stone,an(J,.85+s()*.25)),x.poly([[D,A+z+.08,S],[D+ae[0]*b,A+z,S+ae[1]*b],[D+ne[0]*b,A+z,S+ne[1]*b]],Z.stone,J)}},F=[.4,.35,.29];for(let[D,S,U,z]of[[0,0,.95,1.9],[.75,.35,.8,1.35],[-.8,.2,.85,1.15],[.2,1.05,.85,.8],[-.35,-.85,.9,1],[1.5,-.45,.75,.65],[-1.7,-.3,.7,.55],[1.1,1.35,.65,.42],[-1.15,1.2,.7,.38],[.9,-1.35,.7,.45],[-1.3,-1.4,.6,.3],[2.2,.5,.55,.22]])E(D,S,U,z,an(F,.8+s()*.45));for(let D=0;D<7;D++){let S=-.5+D*.17,U=[.62,.72,.74];x.poly([[S,A+1.85,.95],[S+.15,A+1.85,.95],[S+.19,A+.02,2+s()*.3],[S-.03,A+.02,2+s()*.3]],Z.canvas,U)}o(...x.p(0,A+1.2,2.4),.6,6)}}{let x=r(-34.2,82.5).at(-34.2,0,82.5,8),A=t(-34.2,82.5),E=[.56,.49,.39],F=A+2.15;for(let[U,z,J,K]of[[.7,.9,4.9,.34],[1.1,-.9,4.1,.3],[-.5,1.35,3.6,.26],[.2,-1.5,4.5,.28]])x.bar([U,A-1,z],[U+.15,A+J,z+.1],K,Z.plaster,E,9,K*.72),x.bar([U+.08,A+J*.72,z],[U+.75,A+J*.98,z+(z>0?.7:-.7)],K*.5,Z.plaster,E,7,K*.36);x.box(.4,A-.6,0,2.1,.6+2.15,1.9,Z.plaster,E);for(let U=0;U<7;U++)x.box(1.75+U*.3,A-.4,0,.32,.4+2-U*.3,1.1,Z.plaster,an(E,.92));let D=Math.max(i.lvAt(-34.2-5.5,82.5),A-.6),S=[.05,.3,.62];for(let U of[-.48,.48]){let z=null;for(let J=0;J<=10;J++){let K=J/10,G=-.6-K*4.6,k=F+.05+(D+.12-F)*(1-Math.pow(1-K,1.5))+.1*Math.sin(K*9);if(z){let ne=(b,I,q)=>[b[0],b[1]+q,U+I],ae=[G,k];x.poly([ne(ae,-.34,0),ne(ae,.34,0),ne(z,.34,0),ne(z,-.34,0)],Z.flat,S);for(let b of[-1,1]){let I=[ne(z,b*.34,0),ne(ae,b*.34,0),ne(ae,b*.42,.26),ne(z,b*.42,.26)];x.poly(I,Z.flat,S),x.poly(I.slice().reverse(),Z.flat,an(S,.8))}x.poly([ne(z,-.34,-.03),ne(z,.34,-.03),ne(ae,.34,-.03),ne(ae,-.34,-.03)],Z.flat,an(S,.7))}z=[G,k]}}i.solids.push({x:-34.2+.3,z:82.5,w:2.6,d:2.4,r:8})}{let m=(A,E,F=.45,D=be.stone)=>{let S=Math.max(...A.map(U=>t(U[0],U[1])));for(let U=0;U<A.length-1;U++){let z=A[U],J=A[U+1],K=Math.hypot(J[0]-z[0],J[1]-z[1]),G=(z[0]+J[0])/2,k=(z[1]+J[1])/2,ne=r(G,k).at(G,0,k,Math.atan2(J[1]-z[1],J[0]-z[0])*180/Math.PI),ae=S;ne.box(0,ae-2.6,0,K+F*.8,2.6+E,F,Z.stone,D)}};m([[14,-20.5],[20,-22.3],[26.4,-21.4],[33,-18],[40,-14.4],[46,-10.4]],.42),m([[46,-10.4],[52,-9],[56,-8.4],[60.6,-14],[60.8,-24]],.34),m([[42.5,-93],[41,-82],[39.5,-75],[43,-67],[51.5,-54]],.12,.6,be.coping);let g=r(59,-48).at(59,0,-48,6),x=t(60,-48)+.35;for(let A=-5.5;A<5.5;A+=.3)g.box(A+.15,x-.08,0,.27,.08,13,Z.wood,an(be.plank,.85+s()*.3));for(let A of[-5,0,5])for(let E of[-6,0,6])g.post(A,E,x-3.4,x-.05,.11,Z.wood,be.dark,6);for(let A of[-6.4,6.4]){g.bar([-5.4,x+.95,A],[5.4,x+.95,A],.045,Z.wood,be.wood,5);for(let E=-5.4;E<=5.5;E+=1.8)g.post(E,A,x,x+.95,.045,Z.wood,be.wood,5)}for(let A of[-4,0,4])for(let E of[-1.5,2.5])M(g,E,x,A,Math.PI/2);v(g,-5.2,x+1,-6.2,.7,7),v(g,5.2,x+1,6.2,.7,7),i.decks.push({x:59,z:-48,r:6,w:11,d:13,Y:()=>x})}for(let[m,g,x]of[[51.8,-60,150],[21,-23,-65],[-28,9.5,-25],[36,-140,180],[-104,170,180],[-60,-205,90]]){let A=r(m,g).at(m,0,g,x),E=t(m,g)+.25;for(let F=0;F<6;F++)A.box(-1+F*-.38,E-.22*F-.5,0,.4,.5,1.6,Z.stone,be.coping);for(let F of[-.8,.8])A.bar([-.6,E+.9,F],[-2.6,E-.35,F],.025,Z.metal,be.white2,5)}{let x=r(10.5,-218.5).at(10.5,0,-218.5,33),A=t(10.5,-218.5);for(let E of[-1,1]){x.box(E*3.1,A-.5,0,.6,3,.6,Z.stone,be.stone),x.box(E*3.1,A+2.5,0,.75,.14,.75,Z.stone,be.coping);for(let F of[.15,1.05,2])x.bar([E*2.8,A+F,0],[E*.04,A+F,0],.03,Z.metal,[.06,.07,.07],4);for(let F=0;F<=11;F++)x.bar([E*(.06+F*.249),A+.15,0],[E*(.06+F*.249),A+2,0],.016,Z.metal,[.06,.07,.07],4)}i.solids.push({x:10.5,z:-218.5,w:6.8,d:.5,r:33})}{let m=pa.luz[0],g=[],x=(S,U)=>{for(let z of e.B)if(Math.hypot(z.x-S,z.z-U)<Math.hypot(z.w,z.d)/2+2)return!0;for(let z of e.L)for(let J=0;J<z.p.length-1;J++){let K=z.p[J],G=z.p[J+1],k=G[0]-K[0],ne=G[1]-K[1],ae=Math.max(0,Math.min(1,((S-K[0])*k+(U-K[1])*ne)/(k*k+ne*ne||1)));if(Math.hypot(K[0]+k*ae-S,K[1]+ne*ae-U)<z.w/2+1)return!0}return i.lvAt(S,U)>t(S,U)-.3||S>-206&&S<-150&&U>-130&&U<-66},A=0,E=0;for(let S=0;S<m.length-1;S++){let U=m[S],z=m[S+1],J=Math.hypot(z[0]-U[0],z[1]-U[1]);for(;A<E+J;){let K=(A-E)/J,G=U[0]+(z[0]-U[0])*K,k=U[1]+(z[1]-U[1])*K,ne=0;for(let ae=0;ae<26&&!ne;ae++){let b=(ae%2?1:-1)*Math.ceil(ae/2)*1.6,I=G-(z[1]-U[1])/J*0+(z[0]-U[0])/J*b,q=k+(z[1]-U[1])/J*b;Math.abs(I)<545&&Math.abs(q)<625&&!x(I,q)&&(ne=1,g.push([I,q,Math.atan2(z[1]-U[1],z[0]-U[0])]))}A+=62}E+=J}let F=[-1.1,0,1.1],D=null;for(let[S,U,z]of g){let J=r(S,U).at(S,0,U,z*180/Math.PI),K=t(S,U),G=K+11.2;J.post(0,0,K-.3,G+.25,.15,Z.stone,[.46,.45,.42],8,.1);for(let ne of[G,G-1.15]){J.box(0,ne-.06,0,.1,.12,2.5,Z.metal,[.34,.35,.35]);for(let ae of F)J.post(0,ae,ne+.06,ne+.24,.05,Z.plaster,[.3,.16,.11],6)}let k=F.map(ne=>J.p(0,G+.24,ne));if(D)for(let ne=0;ne<3;ne++){let ae=D[ne],b=k[ne],I=r((ae[0]+b[0])/2,(ae[2]+b[2])/2).at(0,0,0,0),q=ae;for(let ee=1;ee<=8;ee++){let se=ee/8,W=[ae[0]+(b[0]-ae[0])*se,ae[1]+(b[1]-ae[1])*se-1.1*4*se*(1-se),ae[2]+(b[2]-ae[2])*se];I.bar(q,W,.014,Z.rope,[.07,.07,.07],3),q=W}}D=k,i.solids.push({x:S,z:U,w:.5,d:.5,r:0})}i.poles=g}{let m=r(-58,334).at(-58,0,334,0),g=-1e9;for(let x=0;x<24;x++)for(let A of[0,6,11])g=Math.max(g,t(-58+Math.cos(x*.2618)*A,334+Math.sin(x*.2618)*A));g+=.05,m.disc(11,g,Z.plaster,[.52,.44,.31],40);for(let x=0;x<40;x++){let A=x/40*6.2832,E=(x+1)/40*6.2832,F=(D,S)=>[Math.cos(D)*11,S,Math.sin(D)*11];m.poly([F(E,g-1),F(A,g-1),F(A,g),F(E,g)],Z.stone,be.stone)}i.decks.push({x:-58,z:334,r:0,w:15.5,d:15.5,Y:()=>g})}{let m=e.pitch,g=[(m[0][0]+m[3][0])/2,(m[0][1]+m[3][1])/2],x=[(m[1][0]+m[2][0])/2,(m[1][1]+m[2][1])/2],A=Math.atan2(x[1]-g[1],x[0]-g[0])*180/Math.PI,E=Math.hypot(x[0]-g[0],x[1]-g[1]),F=Math.hypot(m[3][0]-m[0][0],m[3][1]-m[0][1]),D=(g[0]+x[0])/2,S=(g[1]+x[1])/2,U=r(D,S).at(D,0,S,A),z=t(D,S)+.05,J=(q,ee,se,W)=>U.poly([[q-se/2,z,ee+W/2],[q+se/2,z,ee+W/2],[q+se/2,z,ee-W/2],[q-se/2,z,ee-W/2]],Z.flat,[.75,.77,.72]),K=E>=F?E:F,G=E>=F,k=(G?E:F)/2-1.5,ne=(G?F:E)/2-1.5;!G&&U.at(D,0,S,A+90),J(0,ne,k*2,.12),J(0,-ne,k*2,.12),J(k,0,.12,ne*2),J(-k,0,.12,ne*2),J(0,0,.12,ne*2);for(let q of[-1,1]){for(let ee of[-2.8,2.8])U.post(q*k,ee,z,z+2.3,.06,Z.metal,be.white2,6);U.bar([q*k,z+2.3,-2.8],[q*k,z+2.3,2.8],.06,Z.metal,be.white2,6);for(let ee=0;ee<9;ee++){let se=-2.8+ee*.7;U.bar([q*k,z+2.3,se],[q*(k+1.4),z,se],.012,Z.rope,be.white2,3)}}let b=r(-88,180).at(-88,0,180,8),I=t(-88,180)+.06;for(let q of[-1,1])b.post(q*8.6,0,I,I+3.3,.09,Z.metal,be.metal,6),b.box(q*8.1,I+2.8,0,.06,1.05,1.7,Z.flat,be.white2),b.bar([q*7.9,I+3,-.23],[q*7.9,I+3,.23],.02,Z.metal,be.redm,4);for(let[q,ee,se,W]of[[0,4.6,17,.07],[0,-4.6,17,.07],[8.5,0,.07,9.2],[-8.5,0,.07,9.2],[0,0,.07,9.2]])b.poly([[q-se/2,I,ee+W/2],[q+se/2,I,ee+W/2],[q+se/2,I,ee-W/2],[q-se/2,I,ee-W/2]],Z.flat,[.75,.77,.72])}{let m=[[.75,.75,.74],[.12,.12,.13],[.4,.42,.44],[.45,.05,.04],[.06,.12,.28],[.62,.6,.55],[.8,.8,.8]],g=(x,A,E)=>{let F=r(x,A).at(x,0,A,E),D=t(x,A)+.04,S=m[Math.floor(s()*7)],U=s()<.35?.25:0;F.box(0,D+.28,0,1.78,.55+U*.4,4.2+U,Z.metal,S);let z=[[-.8,D+.83+U*.4,1.15],[.8,D+.83+U*.4,1.15],[.8,D+.83+U*.4,-1.75-U*.3],[-.8,D+.83+U*.4,-1.75-U*.3]],J=[[-.66,D+1.42+U,.45],[.66,D+1.42+U,.45],[.66,D+1.42+U,-1.35-U],[-.66,D+1.42+U,-1.35-U]];for(let K=0;K<4;K++){let G=(K+1)%4;F.poly([z[K],z[G],J[G],J[K]],Z.glass,[.03,.04,.05])}F.poly(J,Z.metal,S);for(let K of[-.82,.82])for(let G of[-1.35,1.3]){F.bar([K-.11,D+.31,G],[K+.11,D+.31,G],.32,Z.dark,[.03,.03,.03],10);let k=Math.sign(K),ne=10,ae=[];for(let b=0;b<ne;b++){let I=b/ne*6.2832*-k;ae.push([K+.11*k,D+.31+Math.sin(I)*.32,G+Math.cos(I)*.32])}F.poly(ae,Z.dark,[.1,.1,.1])}};for(let[x,A,E]of[[-121,-206,-154],[-104,-206,-154],[-98,-206,-154],[-86,-204,-153],[-80,-204,-153],[-69,-200,-160]])for(let F=A;F<=E;F+=2.7){let D=r(F,x).at(F,0,x,-3),S=t(F,x)+.045;D.poly([[-.06,S,2.4],[.06,S,2.4],[.06,S,-2.4],[-.06,S,-2.4]],Z.flat,[.72,.71,.66]),s()<(x<-90?.42:.2)&&F<E-1&&g(F+1.35,x,-3+(s()<.5?180:0))}for(let x=76;x<166;x+=2.8)s()<.42&&g(104.6+(x-76)*.05,x,90+(s()<.5?180:0));for(let[x,A,E]of[[146,60,20],[176,140,-15],[150,28,25],[205,240,-20]])g(x,A,E)}for(let m of e.L){if(m.c!=="stone"&&m.id!=="servicio"&&m.id!=="camp1"&&m.id!=="camp2"&&m.id!=="acceso")continue;let g=5,x=0;for(let A=0;A<m.p.length-1;A++){let E=m.p[A],F=m.p[A+1],D=Math.hypot(F[0]-E[0],F[1]-E[1]);for(;g<x+D;){let S=(g-x)/D,U=Math.round(g/15)%2?1:-1,z=-(F[1]-E[1])/D*U,J=(F[0]-E[0])/D*U,K=E[0]+(F[0]-E[0])*S+z*(m.w/2+.45),G=E[1]+(F[1]-E[1])*S+J*(m.w/2+.45);if(i.lvAt(K,G)<t(K,G)-.05){let k=r(K,G).at(K,0,G,0),ne=t(K,G);i.posts.push([K,G]),k.post(0,0,ne,ne+2.35,.045,Z.metal,[.05,.05,.05],5),k.box(0,ne+2.35,0,.22,.26,.22,Z.lamp,[1,.72,.36]),k.box(0,ne+2.61,0,.32,.06,.32,Z.metal,[.05,.05,.05]),o(K,ne+2.4,G,.85,8)}g+=15}x+=D}}let C=(m,g,x)=>{let A=!1;for(let E=0,F=m.length-1;E<m.length;F=E++)m[E][1]>x!=m[F][1]>x&&g<(m[F][0]-m[E][0])*(x-m[E][1])/(m[F][1]-m[E][1])+m[E][0]&&(A=!A);return A},H=(m,g,x)=>{for(let A of e.B)if(Math.hypot(A.x-m,A.z-g)<Math.hypot(A.w,A.d)/2+x)return!1;for(let A of e.pools)for(let E=0;E<A.p.length;E+=2)if(Math.hypot(A.p[E]-m,A.p[E+1]-g)<x+2.5)return!1;for(let A of e.L)for(let E=0;E<A.p.length-1;E++){let F=A.p[E],D=A.p[E+1],S=D[0]-F[0],U=D[1]-F[1],z=Math.max(0,Math.min(1,((m-F[0])*S+(g-F[1])*U)/(S*S+U*U||1)));if(Math.hypot(F[0]+S*z-m,F[1]+U*z-g)<A.w/2+x)return!1}return i.treeFree(m,g,x)&&i.lvAt(m,g)<t(m,g)-.1},y=e.G[1],P=0,f=[[.7,.2,.05],[.1,.28,.45],[.12,.36,.2],[.72,.5,.08],[.4,.42,.42],[.55,.1,.1]];for(let m=0;m<900&&P<26;m++){let g=50+s()*62,x=226+s()*104;if(!C(y,g,x)||!H(g,x,2.2))continue;let A=r(g,x).at(g,0,x,s()*360),E=t(g,x),F=f[Math.floor(s()*6)],D=1.25+s()*.7;A.cone(D,E,1.25+D*.2,Z.canvas,F,8,0,0,0,6.2832,-.75),P++,i.extra.push([g,x,D+1])}let w=0;for(let m of[e.G[0],e.G[1],e.G[5],e.G[8]])for(let g=0;g<60;g++){let x=m.map(U=>U[0]),A=m.map(U=>U[1]),E=Math.min(...x)+s()*(Math.max(...x)-Math.min(...x)),F=Math.min(...A)+s()*(Math.max(...A)-Math.min(...A));if(m===e.G[5]||w>46||!C(m,E,F)||!H(E,F,1.8)||i.extra.some(U=>Math.hypot(U[0]-E,U[1]-F)<U[2]+2.5))continue;let D=r(E,F).at(E,0,F,s()*180),S=t(E,F);D.box(0,S+.7,0,1.8,.06,.75,Z.wood,be.plank);for(let U of[-1,1])D.box(0,S+.42,U*.72,1.8,.05,.28,Z.wood,be.plank),D.box(U*.7,S,0,.09,.7,.6,Z.wood,be.wood);i.extra.push([E,F,1.6]),w++}for(let[m,g]of[[63,-26],[64,-18],[69,-22],[72,-8],[70,-1],[62,-3],[58,3],[53,2],[73,-15]]){if(i.lvAt(m,g)>t(m,g)-.1||i.poolAt(m,g)||!i.treeFree(m,g,1))continue;let x=r(m,g).at(m,0,g,s()*90);h(x,0,t(m,g)+.02,0,!0)}L(r(66,-8).at(0,0,0,0),[56,t(56,-8)+3.6,-8],[83,t(83,-14)+3.4,-14],.7,30,.6),L(r(66,-8).at(0,0,0,0),[62,t(62,8)+3.6,8],[83,t(83,0)+3.4,0],.6,24,.6);for(let[m,g,x,A,E]of[[-58,-93,-29,-49,1500],[-54,264,-38,300,300],[-42,29,-14,62,130]]){let F=0;for(let D=0;D<E*3&&F<E;D++){let S=m+s()*(x-m),U=g+s()*(A-g),z=i.lvAt(S,U);if(z<-20||z-t(S,U)<.12||Math.sin(S*.35+1)*Math.cos(U*.31)+s()*.9<.12)continue;F++;let J=.13+s()*.21,K=s()*6.28,G=z+.012+s()*.012,k=r(S,U).at(S,0,U,0),ne=[.05+s()*.07,.17+s()*.12,.035+s()*.03],ae=[];for(let b=0;b<=7;b++){let I=K+b/7*5.7;ae.push([Math.cos(I)*J,G,Math.sin(I)*J])}for(let b=0;b<7;b++)k.poly([[0,G,0],ae[b+1],ae[b]],Z.flat,ne);if(F%16===0){let b=.1+s()*.05;for(let I=0;I<6;I++){let q=I/6*6.28;k.poly([[Math.cos(q)*.02,G+.06,Math.sin(q)*.02],[Math.cos(q+.45)*b,G+.17,Math.sin(q+.45)*b],[Math.cos(q)*b*1.35,G+.23,Math.sin(q)*b*1.35],[Math.cos(q-.45)*b,G+.17,Math.sin(q-.45)*b]],Z.canvas,[.36,.16,.62])}}}}let O=wt+"in vec3 nrm,col;in vec2 suv;in float mt;out vec3 vW,vN,vC;out vec2 vU;flat out int vM;void main(){vW=position;vN=nrm;vC=col;vU=suv;vM=int(mt+.5);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",X=wt+sn+`uniform sampler2D tStraw,tRok;in vec3 vW,vN,vC;in vec2 vU;flat in int vM;
vec2 vorE(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=h22(n+g)*.8+.1;float d=length(g+o-f);if(d<a){b=a;a=d;id=h12(n+g);}else if(d<b)b=d;}return vec2(b-a,id);}
void main(){vec3 n=normalize(vN),v=uCam-vW;float cz=length(v);v/=cz;if(!gl_FrontFacing)n=-n;vec3 a=vC;float gl=0.,hgt=0.,nr=smoothstep(60.,14.,cz),md=smoothstep(170.,50.,cz);vec3 em=vec3(0.);float tr=0.;
 if(vM==0){float k=fbm(vU*1.3+vW.xz*.2)-.5;a*=1.+k*.22;if(vC.b<.25){vec2 b=vec2(vU.x/.42+floor(vU.y/.16)*.5,vU.y/.16),f=fract(b);float j=smoothstep(0.,.07,f.x)*smoothstep(0.,.16,f.y);a*=mix(1.,mix(.72,.93+.16*h12(floor(b)),j),nr);}a*=mix(.72,1.,smoothstep(.0,.8,vW.y-(vW.y-vU.y)));}
 else if(vM==1){vec2 b=vec2(vU.x/.21,vU.y/.36);float f=fract(b.x)-.5,r=fract(b.y);hgt=(sqrt(max(.25-f*f,0.))*1.1+r*.22);a*=mix(1.,(.62+.75*hgt)*(.84+.32*h12(floor(b))),md);n=normalize(n+vec3(dFdx(vU.x),0.,0.)*0.);a*=mix(.96,1.,vn(vW.xz*.7));vec3 ax=normalize(cross(n,vec3(0.,1.,0.))+1e-5);n=normalize(n+ax*f*1.25*md);}
 else if(vM==2){vec3 t=texture(tStraw,vU*vec2(.55,.32)).rgb,t2=texture(tStraw,vU*vec2(1.7,.8)+.4).rgb;float k=dot(t,vec3(.33))*2.1,k2=dot(t2,vec3(.33))*2.1;float row=fract(vU.y/.55);a*=mix(1.,k*.6+k2*.5,.85)*(.80+.30*row)*(.86+.28*fbm(vU*.8));hgt=k2;}
 else if(vM==3||vM==7){float g=vn(vec2(vU.x*1.4,vU.y*26.))*.5+vn(vec2(vU.x*5.,vU.y*70.))*.3;a*=mix(1.,.72+.62*g,nr*.8+.2);if(vM==7)a*=.9+.2*smoothstep(.03,.0,abs(fract(vU.y/.34)-.5)-.46);}
 else if(vM==4){vec2 c=vorE(vU*2.3+vn(vU*2.)*.35);float j=smoothstep(.02,.10,c.x);a*=mix(1.,mix(.60,.80+.36*c.y,j),md)*(.86+.28*fbm(vU*4.));}
 else if(vM==5){a*=.96+.08*vn(vU*9.);tr=.45;}
 else if(vM==6){a*=.97+.06*step(.5,fract(vU.x/.32))*nr;gl=.10;}
 else if(vM==8){vec2 f=fract(vU/.30);float j=smoothstep(0.,.05,f.x)*smoothstep(0.,.05,f.y);a*=mix(1.,.86+.14*j,smoothstep(25.,6.,cz));}
 else if(vM==9)a*=.6;
 else if(vM==10){em=vec3(1.,.62,.28)*(uNight*5.5+.10);a=vec3(.75,.68,.55);}
 else if(vM==11)a*=.92+.16*fbm(vU*2.);
 else if(vM==13){gl=1.;}
 bool pool=vM==8;float lv=-99.;if(pool)lv=uPoolL(vW);
 float s=shadow(vW,n,1.6),nl=dot(n,uSun);vec2 cu=cuv(vW.xz);float ca=1.;if(inC(cu)){vec3 K=textureLod(uCanopy,cu,1.).rgb;ca=mix(1.,mix(.42,1.,K.g),smoothstep(K.r*31.9+1.,K.r*31.9*.55,vW.y-vBase(vW)));}
 float ao=(vM==9?.5:1.)*ca*(n.y<-.3?.45:1.);vec3 S=uSunC*.3183*(pool?sunIn(vW,lv):1.);vec3 c=a*S*s*max(nl,0.)+a*tr*vec3(1.,.82,.6)*S*s*max(-nl,0.)+a*mix(uDn*(1.+.4*s),uUp,.5+.5*n.y)*ao*.92+a*lamps(vW)*1.3+em;
 if(gl>0.){vec3 r=reflect(-v,n);float F=.04+.6*pow(1.-sat(dot(n,v)),5.);c+=(vM==13?mix(vec3(.10,.15,.07)*uUp,skyC(vec3(r.x,abs(r.y),r.z)),.10+.35*smoothstep(.1,.6,abs(r.y))):skyC(vec3(r.x,abs(r.y),r.z)))*F*gl*ao;c+=uSunC*pow(sat(dot(r,uSun)),220.)*s*gl*.6;if(vM==13)c+=vec3(1.,.55,.22)*uNight*.55*step(.45,h12(floor(vW.xz*.31)+floor(vW.y*.35)));}
 if(pool)c=through(c,vW,lv);else if(vW.y<uCamL||uWet>.5)c=through(c,vW,max(uCamL,vW.y+.0001));fin(c,vW,1.);}`.replace("uniform sampler2D tStraw",`uniform vec4 uPools[${j.length}];float vBase(vec3 p){return 1.2+max(p.x-150.,0.)*.12;}float uPoolL(vec3 p){float b=1e9,l=-99.;for(int i=0;i<${j.length};i++){float d=distance(p.xz,uPools[i].xy);if(d<b){b=d;l=uPools[i].z;}}return l;}uniform sampler2D tStraw`),te=new ut({glslVersion:Pt,vertexShader:O,fragmentShader:X,side:Ct,uniforms:Object.assign({tStraw:{value:i.tex.straw},tRok:{value:i.tex.rock},uPools:{value:j.map(m=>{let g=0,x=0,A=m.p.length/2;for(let E=0;E<A;E++)g+=m.p[E*2]/A,x+=m.p[E*2+1]/A;return new dt(g,x,m.lv,0)})}},i.U)}),R=i.depthMat("precision highp float;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}"),N=0;i.meshParts=(m,g,x,A)=>{for(let E in m){let F=m[E];if(!F.n)continue;let D=new di(new Float32Array(F.v),12),S=new vt;S.setAttribute("position",new Kt(D,3,0)),S.setAttribute("nrm",new Kt(D,3,3)),S.setAttribute("suv",new Kt(D,2,6)),S.setAttribute("col",new Kt(D,3,8)),S.setAttribute("mt",new Kt(D,1,11)),S.setIndex(F.i),S.computeBoundingSphere(),N+=F.i.length/3;let U=new ht(S,te);U.matrixAutoUpdate=!1,U.renderOrder=.5,g.add(U);for(let z of[x,A]){let J=new ht(S,R);J.matrixAutoUpdate=!1,z.add(J)}}},i.meshParts(a,i.scene,i.shadowNear,i.shadowFar),i.lights=n,i.buildTris=N,i.lampMap=m=>{let A=new Float32Array(4300800),E=new Uint8Array(1120*1280*4);for(let S of[...n,...m]){let U=S[5]||[1,.6,.27],z=S[4]*1.35,J=S[0]+560,K=S[2]+640,G=Math.min(1.2,S[3]*.62);for(let k=Math.max(0,Math.ceil(K-z-.5));k<=Math.min(1279,K+z-.5);k++)for(let ne=Math.max(0,Math.ceil(J-z-.5));ne<=Math.min(1119,J+z-.5);ne++){let ae=Math.hypot(ne+.5-J,k+.5-K)/z;if(ae>=1)continue;let b=G*(ae<.25?1-ae*1.52:ae<.6?.62-(ae-.25)*1.2:.2*(1-ae)/.4),I=b*b*1.35,q=(k*1120+ne)*3;A[q]+=U[0]*I,A[q+1]+=U[1]*I,A[q+2]+=U[2]*I}}let F=.46;for(let S=0,U=0;S<A.length;S+=3,U+=4){let z=Math.max(A[S],A[S+1],A[S+2]);if(z<=0)continue;let J=F*(1-Math.exp(-z/F))/z;for(let K=0;K<3;K++)E[U+K]=Math.min(255,255*Math.sqrt(A[S+K]*J)+.5);E[U+3]=255}let D=new nn(E,1120,1280,Yt);D.minFilter=D.magFilter=_t,D.generateMipmaps=!1,D.needsUpdate=!0,i.U.uLamp.value?.dispose(),i.U.uLamp.value=D},i.lampMap([])}function Zh(i){let{U:e,tex:t}=i,n={},s=(_,v,$,j,C,H,y,P={})=>{let f=new vi;f.setAttribute("position",new gt($,3)),f.setIndex(j);let w=new Float32Array(_*4),O=99,X=()=>(O=O*16807%2147483647)/2147483647;for(let N=0;N<_;N++)w.set([X()*v,X()*v,X(),X()],N*4);f.setAttribute("io",new Di(w,4)),f.instanceCount=_;let te=new ut(Object.assign({glslVersion:Pt,vertexShader:wt+C,fragmentShader:wt+sn+H,side:Ct,uniforms:Object.assign({uH:{value:i.hTex},uLv:{value:i.lTex},tMask:{value:t.mask},tCore:{value:t.ground},uLn:{value:v}},e)},P)),R=new ht(f,te);return R.frustumCulled=!1,R.renderOrder=y,R.matrixAutoUpdate=!1,i.scene.add(R),R},a=[],r=[];for(let _=0;_<5;_++){let v=_*1.31,$=Math.cos(v),j=Math.sin(v),C=Math.cos(_*2.4)*.055*_,H=Math.sin(_*2.4)*.055*_,y=a.length/3,P=.0075;a.push(C-$*P,0,H-j*P,C+$*P,0,H+j*P,C+j*.03-$*P*.7,.55,H-$*.03-j*P*.7,C+j*.03+$*P*.7,.55,H-$*.03+j*P*.7,C+j*.09,1,H-$*.09),r.push(y,y+1,y+2,y+1,y+3,y+2,y+2,y+3,y+4)}let o=i.phone?17:26;n.grass=s(i.phone?6e3:26e3,o,a,r,`in vec4 io;uniform sampler2D uH,uLv,tMask,tCore;uniform vec4 uBx;uniform vec2 uBh;uniform float uLn;out vec3 vW,vC;out float vY;void main(){vec2 b=io.xy+uLn*floor((uCam.xz-io.xy)/uLn+.5);{vec2 q=b-uBx.xy;if(abs(dot(q,uBx.zw))<uBh.x&&abs(dot(q,vec2(-uBx.w,uBx.z)))<uBh.y){gl_Position=vec4(2.,2.,2.,1.);vY=0.;vW=vC=vec3(0.);return;}}vec2 u=cuv(b);vec3 m=textureLod(tMask,u,0.).rgb;float d=distance(b,uCam.xz),k=smoothstep(uLn*.5,uLn*.36,d);
   float g=step(.30+.5*io.z,m.b)*step(m.r,.47)*step(m.g,.46)*step(textureLod(uLv,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r,textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r-.12);float h=(.035+.045*io.w)*(1.+.7*smoothstep(.6,.85,vn(b*.35)))*k*g;if(h<.01||abs(uCam.y-textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r)>9.){gl_Position=vec4(2.,2.,2.,1.);return;}
   float a=io.z*6.283;vec3 p=position;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz*(1.+h*3.);p.y*=h;float w=sin(uTime*1.9+b.x*.8+b.y*.5)*.5+sin(uTime*3.1+b.x*2.)*.2;p.xz+=vec2(.7,.3)*w*.35*position.y*position.y*h;
   vW=vec3(b.x+p.x,textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r+p.y-.005,b.y+p.z);vC=lin(textureLod(tCore,u,2.).rgb);vC=(vC*vec3(1.02,1.40,.52)+vec3(.010,.022,0.))*mix(vec3(.85,.95,.8),vec3(1.3,1.18,.9),io.w);vY=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,"in vec3 vW,vC;in float vY;void main(){vec3 n=vec3(0.,1.,0.);float s=shadow(vW,n,1.4);float sky=textureLod(uCanopy,cuv(vW.xz),0.).g;vec3 v=normalize(uCam-vW);float bk=pow(sat(dot(-v,uSun)),4.);vec3 a=vC*mix(.62,1.42,vY);vec3 c=a*uSunC*.3183*s*(uSun.y*.9+.18+bk*1.1*vY)+a*uUp*mix(.30,1.,sky)*mix(.55,1.,vY)+a*lamps(vW);fin(c,vW,1.);}",1.5);{let _=i.J.pools[1].p.flat(),v=_.length/2,$=0,j=0,C=0,H=0,y=0;for(let R=0;R<v;R++)$+=_[R*2]/v,j+=_[R*2+1]/v;for(let R=0;R<v;R++){let N=_[R*2]-$,m=_[R*2+1]-j;C+=N*N,H+=m*m,y+=N*m}let P=.5*Math.atan2(2*y,C-H),f=Math.cos(P),w=Math.sin(P),O=0,X=0;for(let R=0;R<v;R++)O=Math.max(O,Math.abs((_[R*2]-$)*f+(_[R*2+1]-j)*w)),X=Math.max(X,Math.abs(-(_[R*2]-$)*w+(_[R*2+1]-j)*f));let te=n.grass.material.uniforms;te.uBx={value:new dt($,j,f,w)},te.uBh={value:new nt(O+.45,X+.45)}}let l=[],c=[];for(let _=0;_<4;_++){let v=_*1.7,$=Math.cos(v),j=Math.sin(v),C=l.length/3;for(let H=0;H<=5;H++){let y=.022*(1-H/6.5);if(l.push(-$*y+Math.cos(_*2.1)*.09,H/5,-j*y+Math.sin(_*2.1)*.09,$*y+Math.cos(_*2.1)*.09,H/5,j*y+Math.sin(_*2.1)*.09),H<5){let P=C+H*2;c.push(P,P+1,P+2,P+1,P+3,P+2)}}}n.weed=s(i.phone?1800:6500,i.phone?30:46,l,c,`in vec4 io;uniform sampler2D uH,uLv,tCore;uniform vec3 uPl[9];uniform float uLn;uniform vec2 uFlow;out vec3 vW,vC;out float vY,vL;void main(){vec2 b=io.xy+uLn*floor((uCam.xz-io.xy)/uLn+.5);vec2 q=vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.);float y=textureLod(uH,q,0.).r,l=textureLod(uLv,q,0.).r;float d=l-y;vec3 col=lin(textureLod(tCore,cuv(b),1.).rgb);float g=smoothstep(.015,.05,col.g-col.r)*step(.45,d)*step(l,20.)*step(-20.,l);float h=min(.35+.75*io.w,d*.62)*g*smoothstep(uLn*.5,uLn*.42,distance(b,uCam.xz));for(int i=0;i<9;i++)if(distance(b,uPl[i].xy)<uPl[i].z)h=0.;
   if(h<.05){gl_Position=vec4(2.,2.,2.,1.);return;}float a=io.z*6.283,t=position.y;vec3 p=position;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;float w=sin(uTime*1.5-t*3.2+b.x*.9+b.y*.7);p.xz+=(uFlow*(.75+.25*w)+vec2(-uFlow.y,uFlow.x)*w*.25)*h*t*t*.95;p.y=t*h*(1.-.22*t);vW=vec3(b.x+p.x,y+p.y-.02,b.y+p.z);vC=mix(vec3(.045,.105,.020),vec3(.10,.17,.035),io.w)*(.55+.75*t);vY=t;vL=l;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,"in vec3 vW,vC;in float vY,vL;void main(){vec3 n=vec3(0.,1.,0.);float s=shadow(vW,n,1.2);float sky=textureLod(uCanopy,cuv(vW.xz),0.).g;vec3 c=vC*(uSunC*.3183*s*sunIn(vW,vL)*1.05+uUp*mix(.35,1.,sky)*exp(-max(vL-vW.y,0.)*.1)+lamps(vW));fin(through(c,vW,vL),vW,1.);}",1.6),n.weed.material.uniforms.uPl={value:Array.from({length:9},(_,v)=>{let $=i.J.pools[v]?.p.flat();if(!$)return new de(0,0,-1);let j=1e9,C=-1e9,H=1e9,y=-1e9;for(let P=0;P<$.length;P+=2)j=Math.min(j,$[P]),C=Math.max(C,$[P]),H=Math.min(H,$[P+1]),y=Math.max(y,$[P+1]);return new de((j+C)/2,(H+y)/2,Math.hypot(C-j,y-H)/2+.5)})},n.weed.material.uniforms.uFlow={value:new nt(.3,.5)};let d=[-.5,0,0,-.18,.16,0,-.18,-.14,0,.25,.1,0,.25,-.08,0,.5,.13,0,.5,-.12,0,.32,0,0],p=[0,2,1,1,2,3,2,4,3,3,4,7,3,7,5,4,6,7],h=i.fish,u=new vi;u.setAttribute("position",new gt(d,3)),u.setIndex(p),u.setAttribute("io",new Di(h.a,4)),u.setAttribute("id",new Di(h.b,4)),u.instanceCount=h.n;let M=new ut({glslVersion:Pt,side:Ct,uniforms:Object.assign({},e),vertexShader:wt+`in vec4 io,id;out vec3 vW;out vec2 vP;out float vL,vS,vK;void main(){vK=id.z;vec3 p=position;float s=id.w;float t=uTime*(.6+.5*fract(s*7.3))+s*50.;p.z+=sin(uTime*(7.+4.*fract(s*3.7))-p.x*5.+s*30.)*.09*(p.x+.35);vec2 f=id.xy,sd=vec2(-f.y,f.x);p*=(.13+.15*fract(s*5.1))*(1.+.9*id.z);float yaw=sin(t*.7)*.35;vec2 h=-f*cos(yaw)+sd*sin(yaw);vec2 w=vec2(-h.y,h.x);/* nose into the current */
   vec3 c=io.xyz;c.xz+=sd*sin(t*.5)*.7+f*sin(t*.31+s*9.)*.9;c.y+=sin(t*.43)*.10;vW=vec3(c.x-h.x*p.x+w.x*p.z,c.y+p.y,c.z-h.y*p.x+w.y*p.z);vP=position.xy;vL=io.w;vS=s;gl_Position=distance(vW,uCam)>70.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:wt+sn+"in vec3 vW;in vec2 vP;in float vL,vS,vK;void main(){float k=smoothstep(-.10,.12,vP.y);vec3 a=mix(vec3(.55,.60,.58),fract(vS*3.1)<.3?vec3(.30,.20,.07):vec3(.13,.17,.14),k);if(vK>.5)a=mix(vec3(.95,.30,.05),vec3(.95,.90,.82),step(.80,fract(vS*5.7+floor(vP.x*3.)*.31)));float s=shadow(vW,vec3(0.,1.,0.),0.);vec3 c=a*(uSunC*.3183*s*sunIn(vW,vL)*.8+uUp*.75+lamps(vW));fin(through(c,vW,vL),vW,1.);}"}),L=new ht(u,M);L.frustumCulled=!1,L.renderOrder=1.55,i.scene.add(L),n.fish=L,n.route=new ht(new vt,new ut({glslVersion:Pt,transparent:!0,depthWrite:!1,side:Ct,uniforms:Object.assign({},e),vertexShader:wt+"in vec2 ru;out vec2 vR;out vec3 vW;void main(){vR=ru;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position.z-=.0006*gl_Position.w;}",fragmentShader:wt+sn+"uniform float uA;in vec2 vR;in vec3 vW;void main(){float e=abs(vR.x);float a=smoothstep(1.,.82,e);float ch=smoothstep(.12,.0,abs(fract(vR.y*.22-uTime*.55-e*.18)-.5)-.10);vec3 c=mix(vec3(.93,.42,.12),vec3(1.,.93,.80),ch*.85*(1.-e*.5));c=mix(vec3(1.),c,smoothstep(.98,.72,e));oC=vec4(c,a*uA);}"})),n.routeX=new ht(n.route.geometry,n.route.material.clone()),Object.assign(n.routeX.material.uniforms,e),n.routeX.material.depthFunc=ls,n.route.material.uniforms.uA={value:.95},n.routeX.material.uniforms.uA={value:.5};for(let _ of[n.route,n.routeX])_.renderOrder=22,_.visible=!1,_.frustumCulled=!1,_.matrixAutoUpdate=!1,i.scene.add(_);return n.infra=new ht(new vt,new ut({glslVersion:Pt,transparent:!0,depthWrite:!1,depthTest:!1,side:Ct,vertexShader:"in vec2 ru;in vec3 ink;out vec2 vR;out vec3 vK;void main(){vR=ru;vK=ink;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 vR;in vec3 vK;out vec4 oC;void main(){float e=abs(vR.x);oC=vec4(mix(vK,vec3(.03,.08,.12),smoothstep(.50,.66,e)),smoothstep(1.,.86,e)*.96);}"})),n.infra.renderOrder=21,n.infra.visible=!1,n.infra.frustumCulled=!1,n.infra.matrixAutoUpdate=!1,i.scene.add(n.infra),n}var Vi=(i,e=1)=>new de(i[0]*e,i[1]*e,i[2]*e),jh=(i,e)=>{let t=i*Math.PI/180,n=e*Math.PI/180;return new de(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n))},Fg={day:{az:146,el:45,sun:[4.75,4.12,3.15],up:[.62,.73,.86],dn:[.27,.28,.15],zen:[.045,.17,.6],hor:[.36,.56,.82],glow:[.9,.8,.6],fog:[.38,.54,.76],fogK:7e-5,exp:1.3,night:0},gold:{az:250,el:19,sun:[4.5,2.85,1.42],up:[.38,.46,.64],dn:[.2,.15,.08],zen:[.075,.17,.44],hor:[.78,.58,.42],glow:[2.2,1.1,.4],fog:[.56,.47,.4],fogK:12e-5,exp:1.42,night:.12},night:{az:215,el:46,sun:[.225,.3,.43],up:[.034,.054,.094],dn:[.011,.013,.015],zen:[.004,.008,.022],hor:[.016,.026,.046],glow:[.02,.03,.045],fog:[.012,.019,.032],fogK:22e-5,exp:2,night:1}};function Kh(i){let{U:e,scene:t,renderer:n}=i,s=2048,a=i.phone?2048:3072,r=P=>{let f=new kn(P,P,_i);return f.format=_n,f.compareFunction=xs,f.minFilter=f.magFilter=_t,new Xt(P,P,{format:ki,type:en,depthTexture:f,generateMipmaps:!1,minFilter:Dt,magFilter:Dt})},o=r(s),l=r(a),c=new gi,d=new gi,p=new mt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);e.uShN.value=o.depthTexture,e.uShF.value=l.depthTexture;let h=(P,f,w,O)=>{P.updateMatrixWorld(),P.updateProjectionMatrix(),n.setRenderTarget(f),n.clear(!0,!0,!1),n.render(w,P),n.setRenderTarget(null),O.multiplyMatrices(p,P.projectionMatrix).multiply(P.matrixWorldInverse)},u=(P,f,w,O)=>{P.left=P.bottom=-w,P.right=P.top=w,P.near=1,P.far=O*2,P.up.set(0,1,0),P.position.copy(f).addScaledVector(e.uSun.value,O),P.lookAt(f)},M={x:1e9,y:0,z:0,R:0},L=new de,_=new de,v=new de,$=new de,j={set(P){let f=Fg[P];j.name=P,e.uSun.value.copy(jh(f.az,f.el)),e.uSunC.value.copy(Vi(f.sun)),e.uUp.value.copy(Vi(f.up)),e.uDn.value.copy(Vi(f.dn)),e.uZen.value.copy(Vi(f.zen)),e.uHor.value.copy(Vi(f.hor)),e.uGlow.value.copy(Vi(f.glow)),e.uFogC.value.copy(Vi(f.fog)),e.uFog.value=f.fogK,e.uExp.value=f.exp,e.uNight.value=f.night,e.uMoon.value.copy(jh(215,46));let w=P==="night"?.03:P==="gold"?.62:1;e.uWs.value.set(.004*w,.172*w,.236*w),j.far(),M.R=0},far(){u(d,L.set(0,10,0),880,1100),e.uTx.value.y=1760/a,e.uMF.value.identity(),h(d,l,i.shadowFar,e.uMF.value)},near(P,f,w,O){if(M.R===O&&Math.abs(M.x-P)+Math.abs(M.z-w)<O*.1&&Math.abs(M.y-f)<O*.3)return!1;Object.assign(M,{x:P,y:f,z:w,R:O});let X=2*O/s;e.uTx.value.x=X,u(c,L.set(P,f,w),O,420),c.updateMatrixWorld(),_.setFromMatrixColumn(c.matrixWorld,0),v.setFromMatrixColumn(c.matrixWorld,1);let te=Math.round(L.dot(_)/X)*X-L.dot(_),R=Math.round(L.dot(v)/X)*X-L.dot(v);return L.addScaledVector(_,te).addScaledVector(v,R),u(c,L,O,420),i.plants.shadow(L,_,v,O),h(c,o,i.shadowNear,e.uMN.value),!0},stale(){M.R=0},redo(){M.R=0,j.far()}},C=new vt;C.setAttribute("position",new gt([-1,-1,0,3,-1,0,-1,3,0],3));let H=new ut({glslVersion:Pt,depthWrite:!1,uniforms:Object.assign({uInv:{value:new mt}},e),vertexShader:wt+"uniform mat4 uInv;out vec3 vD;void main(){vec4 a=uInv*vec4(position.xy,1.,1.);vD=a.xyz/a.w-uCam;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:wt+sn+`in vec3 vD;void main(){vec3 d=normalize(vD);if(uWet>.5){fin(uWs,uCam+d,1.);return;}vec3 c=skyC(d);
    if(d.y>.015){vec2 p=d.xz/(d.y+.16);float n=fbm(p*1.15+uTime*.0022+3.),n2=fbm(p*3.7-uTime*.003);float k=smoothstep(.50,.80,n*.80+n2*.28)*smoothstep(.015,.16,d.y);float th=smoothstep(.55,.95,n*.8+n2*.28);vec3 cl=uUp*1.02+uSunC*(.20+.12*pow(max(dot(d,uSun),0.),4.))*(1.-.45*th);c=mix(c,cl,k*mix(.86,.35,step(.5,uNight)));}
    if(uNight>.5){vec2 s=vec2(atan(d.z,d.x)*90.,asin(clamp(d.y,-1.,1.))*140.);vec2 i=floor(s),f=fract(s)-.5;vec2 o=(h22(i)-.5)*.7;float b=h12(i+5.);float st=step(.965,b)*smoothstep(.16,.0,length((f-o)*vec2(max(cos(asin(d.y)),.2),1.)))*(.7+.3*sin(uTime*2.+b*900.));c+=vec3(.85,.9,1.)*st*.30*smoothstep(.0,.25,d.y);
      float a=dot(d,uMoon);float disc=smoothstep(.99990,.99993,a);c=mix(c,vec3(.95,.93,.85)*.55*(.8+.35*fbm(d.xy*160.)),disc);c+=vec3(.05,.065,.09)*pow(max(a,0.),260.);}
    else{float a=dot(d,uSun);c+=uSunC*1.6*smoothstep(.99985,.99993,a);}
    fin(c,uCam+d,1.);}`}),y=new ht(C,H);return y.frustumCulled=!1,y.renderOrder=10,y.matrixAutoUpdate=!1,t.add(y),j.sky=H,j}var tn=1121,ma=1281;function Qh(i){let{D:e,J:t}=i,n=y=>{let P=new Float32Array(tn*ma);for(let f=0;f<ma;f++){let w=0;for(let O=0;O<tn;O++)w+=y[f*tn+O],P[f*tn+O]=w/100}return P},s=n(e.hg),a=n(e.lg),r=y=>{let P=new Uint16Array(y.length);for(let w=0;w<y.length;w++)P[w]=Bs.toHalfFloat(y[w]);let f=new nn(P,tn,ma,ki,dn);return f.minFilter=f.magFilter=_t,f.needsUpdate=!0,f};i.hTex=r(s),i.lTex=r(a);let o=(y,P,f)=>y<P?P:y>f?f:y;for(let y=560;y<660;y++)for(let P=560;P<640;P++){let f=y*tn+P;a[f]>-20&&(s[f]=Math.max(s[f],a[f]-9.9))}i.hAt=(y,P)=>{let f=o(y+560,0,tn-1.001),w=o(P+640,0,ma-1.001),O=f|0,X=w|0,te=f-O,R=w-X,N=X*tn+O;return(s[N]*(1-te)+s[N+1]*te)*(1-R)+(s[N+tn]*(1-te)+s[N+tn+1]*te)*R},i.lvAt=(y,P)=>{let f=o(y+560,0,tn-1.001),w=o(P+640,0,ma-1.001),O=f|0,X=w|0,te=0,R=0;for(let N of[X*tn+O,X*tn+O+1,(X+1)*tn+O,(X+1)*tn+O+1])a[N]>-20&&(te+=a[N],R++);return R?te/R:-30};let l=[[-640,-150],[-560,-125],[-480,-110],[-400,-80],[-340,-38],[-280,6],[-200,48],[-120,86],[-60,112],[0,136],[60,152],[120,176],[200,205],[300,222],[420,238],[520,262],[640,280]];i.isHill=(y,P)=>{let f=0;for(;f<l.length-2&&l[f+1][0]<P;)f++;let w=l[f],O=l[f+1],X=o((P-w[0])/(O[0]-w[0]),0,1);return y>w[1]+(O[1]-w[1])*X+26};let[c,d]=e.trees,p=new DataView(i.wb,c),h=i.trees={n:d,x:new Float32Array(d),z:new Float32Array(d),h:new Float32Array(d),r:new Float32Array(d),k:new Uint8Array(d),c:new Uint8Array(d*3)};for(let y=0;y<d;y++){let P=y*12;h.x[y]=p.getUint16(P,!0)/40-560,h.z[y]=p.getUint16(P+2,!0)/40-640,h.h[y]=p.getUint8(P+4)/8,h.r[y]=p.getUint8(P+5)/16,h.k[y]=p.getUint8(P+6);for(let X=0;X<3;X++)h.c[y*3+X]=p.getUint8(P+8+X);let f=h.x[y]+58,w=h.z[y]-334,O=Math.hypot(f,w);if(O<14){let X=(12.6+O*.22)/Math.max(O,.1);h.x[y]=-58+f*X,h.z[y]=334+w*X}}for(let y of i.site.L)if(!(y.c==="bridge"||y.walk===!1||y.walk===0))for(let P=1;P<y.p.length;P++){let[f,w]=y.p[P-1],[O,X]=y.p[P],te=O-f,R=X-w,N=te*te+R*R||1;for(let m=0;m<d;m++){if(h.h[m]<2.6)continue;let g=Math.min(y.w/2,1.6)+.35+h.h[m]*.022;if(Math.abs(h.x[m]-f)>Math.abs(te)+g||Math.abs(h.z[m]-w)>Math.abs(R)+g)continue;let x=o(((h.x[m]-f)*te+(h.z[m]-w)*R)/N,0,1),A=h.x[m]-f-te*x,E=h.z[m]-w-R*x,F=Math.hypot(A,E);if(F>=g)continue;let D=Math.sqrt(N),S=F>.05?A/F:-R/D,U=F>.05?E/F:te/D;h.x[m]=f+te*x+S*(g+.05),h.z[m]=w+R*x+U*(g+.05)}}for(let y of i.site.B){if(y.k==="arch"||y.amate)continue;let P=Math.cos(y.r*Math.PI/180),f=Math.sin(y.r*Math.PI/180),w=y.w/2+.9,O=y.d/2+.9;for(let X=0;X<d;X++){let te=h.x[X]-y.x,R=h.z[X]-y.z;if(Math.abs(te)>25||Math.abs(R)>25)continue;let N=te*P+R*f,m=-te*f+R*P;Math.abs(N)>=w||Math.abs(m)>=O||(w-Math.abs(N)<O-Math.abs(m)?N=N<0?-w:w:m=m<0?-O:O,h.x[X]=y.x+N*P-m*f,h.z[X]=y.z+N*f+m*P)}}h.cell=y=>Math.floor((h.z[y]+640)/40)*100+Math.floor((h.x[y]+560)/40);let u=new Map,M=(y,P)=>Math.floor((y+560)/8)+Math.floor((P+640)/8)*200;for(let y=0;y<d;y++){let P=M(h.x[y],h.z[y]);(u.get(P)||u.set(P,[]).get(P)).push(y)}let L=(y,P,f,w)=>{for(let O=-f;O<=f;O+=8)for(let X=-f;X<=f;X+=8){let te=u.get(M(y+O,P+X));if(te){for(let R of te)if(w(R)===!1)return!1}}return!0},_=y=>y===9||y===10||y===12||y===13;i.trunk=y=>_(h.k[y])||h.h[y]<2.6?0:.16+h.h[y]*.022,i.treeFree=(y,P,f)=>L(y,P,8,w=>Math.hypot(h.x[w]-y,h.z[w]-P)>f+(i.trunk(w)||h.r[w]*.55)),i.topAt=(y,P)=>{let f=0;return L(y,P,8,w=>{Math.hypot(h.x[w]-y,h.z[w]-P)<h.r[w]&&(f=Math.max(f,h.h[w]))}),f};let v=(y,P,f)=>{let w=!1;for(let O=0,X=y.length-2;O<y.length;X=O,O+=2)y[O+1]>f!=y[X+1]>f&&P<(y[X]-y[O])*(f-y[O+1])/(y[X+1]-y[O+1])+y[O]&&(w=!w);return w};i.poolAt=(y,P)=>{for(let f of t.pools)if(v(f.p,y,P)){for(let w of f.isl)if(Math.hypot(y-w[0],P-w[1])<w[2])return null;return f}return null};let $=(y,P,f)=>{let w=Math.cos(y.r*Math.PI/180),O=Math.sin(y.r*Math.PI/180),X=P-y.x,te=f-y.z;return[X*w+te*O,-X*O+te*w]},j=y=>y.k==="tile"&&y.open||y.k==="thatch"&&!y.bamboo||y.k==="palapa"&&!y.rooms||y.k==="tent";i.under=(y,P,f=1e9)=>{let w=i.hAt(y,P),O=-30,X=i.poolAt(y,P);if(X)O=X.lv,w=X.y-X.d;else{let te=i.lvAt(y,P);te>-20&&te>w&&(O=te)}for(let te of i.decks){let R=$(te,y,P);if(Math.abs(R[0])<te.w/2&&Math.abs(R[1])<te.d/2){let N=te.Y(R[0]);f>N-.9&&N>w&&(w=N,O=-30)}}for(let te of i.site.B){if(Math.abs(te.x-y)>30||Math.abs(te.z-P)>30)continue;let R=$(te,y,P);j(te)&&Math.abs(R[0])<te.w/2&&Math.abs(R[1])<te.d/2?(w=Math.max(w,te.y+(te.k==="tent"?0:.18)),O=-30):te.k==="fan"&&R[0]>-.5&&Math.hypot(R[0],R[1])<te.w/2?(w=Math.max(w,te.y+.16),O=-30):te.k==="bell"&&Math.abs(R[0]-1.6)<te.w/2+2.1&&Math.abs(R[1])<te.d/2+.7&&(w=Math.max(w,te.y+.24))}return{g:w,w:O}},i.wall=(y,P,f=0,w)=>i.solids.find(O=>{if(O===w||Math.abs(O.x-y)>40||Math.abs(O.z-P)>40)return!1;let X=$(O,y,P);return O.k==="palapa"?Math.hypot(X[0],X[1])<O.w/2-1.6+f:Math.abs(X[0])<O.w/2+f&&Math.abs(X[1])<O.d/2+f}),i.blocked=(y,P,f=.35)=>{for(let w of i.solids){if(Math.abs(w.x-y)>40||Math.abs(w.z-P)>40)continue;let O=$(w,y,P);if(w.k==="palapa"?Math.hypot(O[0],O[1])<w.w/2-1.6+f:Math.abs(O[0])<w.w/2+f&&Math.abs(O[1])<w.d/2+f)return!0}return i.amate&&Math.hypot(i.amate.x-y,i.amate.z-P)<1.5+f?!0:!L(y,P,8,w=>{let O=i.trunk(w);return!O||Math.hypot(h.x[w]-y,h.z[w]-P)>O+f})},i.free=(y,P,f)=>{for(let w=0;w<60;w+=1)for(let O=0;O<Math.max(1,w*4);O++){let X=O/Math.max(1,w*4)*6.2832+.7,te=y+Math.cos(X)*w,R=P+Math.sin(X)*w;if(Math.abs(te)>555||Math.abs(R)>635||i.blocked(te,R,.6))continue;let N=i.under(te,R);if(f?N.w-N.g>1.1:N.w<-20)return[te,R]}return[y,P]};let C=e.cl,H=C.length/4;i.river={n:H,at(y){let P=o(y/2,0,H-1.001),f=P|0,w=P-f,O=X=>C[f*4+X]*(1-w)+C[f*4+4+X]*w;return{x:O(0),z:O(1),l:O(2),w:O(3)}},len:(H-1)*2,near(y,P){let f=1e9,w=0;for(let O=0;O<H;O++){let X=(C[O*4]-y)**2+(C[O*4+1]-P)**2;X<f&&(f=X,w=O)}return[w*2,Math.sqrt(f)]}};{let y=i.phone?170:340,P=new Float32Array((y+26)*4),f=new Float32Array((y+26)*4),w=77,O=0,X=0,te=()=>(w=w*16807%2147483647)/2147483647;for(;O<y&&X++<4e3;){let R=10+te()*(i.river.len-60),N=(te()-.5)*1.3,m=2+Math.floor(te()*7);for(let g=0;g<m&&O<y;g++){let x=R+(te()-.5)*5,A=i.river.at(x),E=i.river.at(x+3),F=E.x-A.x,D=E.z-A.z,S=Math.hypot(F,D)||1;F/=S,D/=S;let U=N*A.w*.8+(te()-.5)*2,z=A.x-D*U,J=A.z+F*U,K=i.hAt(z,J),G=i.lvAt(z,J);G<-20||G-K<.8||(P.set([z,K+.25+(G-K-.55)*Math.pow(te(),1.5),J,G],O*4),f.set([F,D,0,te()],O*4),O++)}}for(let R=0;R<400&&O<y+26;R++){let N=85+te()*9,m=6+te()*11.5,g=i.hAt(N,m),x=i.lvAt(N,m);if(x<-20||x-g<.35)continue;let A=te()*6.283;P.set([N,x-.12-te()*Math.min(.3,(x-g)*.4),m,x],O*4),f.set([Math.cos(A),Math.sin(A),1,te()],O*4),O++}i.fish={a:P,b:f,n:O}}}function eu(i){let e=[],t=[],n=[],s=(c,d)=>(e.push(c),t.push(d),n.push([]),e.length-1),a=(c,d,p=1)=>{let h=Math.hypot(e[c]-e[d],t[c]-t[d])*p;n[c].push([d,h]),n[d].push([c,h])},r=(c,d,p,h,u)=>{let M=Math.ceil(Math.hypot(p-c,h-d)/.8);for(let L=0;L<=M;L++){let _=c+(p-c)*L/M,v=d+(h-d)*L/M,$=i.under(_,v);if($.w>-20&&$.w-$.g>.05&&L&&L<M||i.wall(_,v,.25,u))return!0}return!1},o=[];i.site.L.forEach((c,d)=>{if(c.walk===!1||c.walk===0)return;let p=-1;for(let h=0;h<c.p.length;h++){let u=c.p[h];if(h){let M=c.p[h-1],L=Math.max(1,Math.ceil(Math.hypot(u[0]-M[0],u[1]-M[1])/5));for(let _=1;_<=L;_++){let v=s(M[0]+(u[0]-M[0])*_/L,M[1]+(u[1]-M[1])*_/L);o[v]=[d,c.w],r(e[p],t[p],e[v],t[v])||a(p,v),p=v}}else p=s(u[0],u[1]),o[p]=[d,c.w]}});for(let c=0;c<e.length;c++)for(let d=c+1;d<e.length;d++)o[c][0]!==o[d][0]&&Math.hypot(e[c]-e[d],t[c]-t[d])<Math.max(4,(o[c][1]+o[d][1])/2+1.5)&&!r(e[c],t[c],e[d],t[d])&&a(c,d,1.05);let l=(c,d)=>{let p=[];for(let M=0;M<e.length;M++){let L=Math.hypot(e[M]-c,t[M]-d);L<110&&p.push([L,M])}p.sort((M,L)=>M[0]-L[0]);let h=[],u=i.wall(c,d);for(let M of p){if(h.length>5)break;r(c,d,e[M[1]],t[M[1]],u)||h.push(M)}return h.length?h:p.slice(0,1)};return(c,d,p,h)=>{{let f=i.under(c,d);if(f.w>-20&&f.w-f.g>.35){let w=1e9,O=-1;for(let X=0;X<e.length;X++){if(i.site.L[o[X][0]].c==="bridge")continue;let te=Math.hypot(e[X]-c,t[X]-d);te<w&&(w=te,O=X)}O>=0&&(c=e[O],d=t[O])}}let u=l(c,d),M=new Map(l(p,h).map(f=>[f[1],f[0]*1.35])),L=new Float64Array(e.length).fill(1e12),_=new Int32Array(e.length).fill(-1),v=[],$=(f,w)=>{let O=v.length;for(v.push([f,w]);O;){let X=O-1>>1;if(v[X][0]<=f)break;v[O]=v[X],O=X}v[O]=[f,w]},j=()=>{let f=v[0],w=v.pop();if(v.length){let O=0;for(;;){let X=2*O+1;if(X>=v.length||(X+1<v.length&&v[X+1][0]<v[X][0]&&X++,v[X][0]>=w[0]))break;v[O]=v[X],O=X}v[O]=w}return f};for(let f of u){let w=f[0]*1.35;w<L[f[1]]&&(L[f[1]]=w,$(w,f[1]))}let C=1e12,H=-1;for(;v.length;){let[f,w]=j();if(!(f>L[w])){if(f>C)break;M.has(w)&&f+M.get(w)<C&&(C=f+M.get(w),H=w);for(let[O,X]of n[w])f+X<L[O]&&(L[O]=f+X,_[O]=w,$(f+X,O))}}if(H<0)return null;let y=[[p,h]];for(let f=H;f>=0;f=_[f])y.push([e[f],t[f]]);for(y.push([c,d]),y.reverse();y.length>2;){let f=y[y.length-1],w=y[y.length-2],O=Math.ceil(Math.hypot(f[0]-w[0],f[1]-w[1])/.6),X=O;for(let te=1;te<=O;te++){let R=w[0]+(f[0]-w[0])*te/O,N=w[1]+(f[1]-w[1])*te/O,m=i.under(R,N);if(m.w>-20&&m.w>m.g||i.wall(R,N,.2)){X=te-1;break}}if(X===O)break;if(X<1){if(y.pop(),i.under(w[0],w[1]).w<-20)break;continue}y[y.length-1]=[w[0]+(f[0]-w[0])*X/O,w[1]+(f[1]-w[1])*X/O];break}let P=0;for(let f=1;f<y.length;f++)P+=Math.hypot(y[f][0]-y[f-1][0],y[f][1]-y[f-1][1]);return{p:y,len:P,min:Math.max(1,Math.round(P/75))}}}var zt=(i,e,t)=>i<e?e:i>t?t:i,Bl=i=>Math.atan2(Math.sin(i),Math.cos(i)),Gi=1.62;function tu(i){let e=i.camera,t=i.canvas,n={},s=new Map,a=new de,r={mode:"map",speed:1,off:[0,0],want:[0,0]},o={x:10,z:-10,y:2,az:.62,el:.62,d:430},l={...o},c=null,d=0,p=0,h=0,u={x:0,z:0,y:0,yaw:0,pitch:0,vy:0,swim:!1,s:0,bob:0,yo:0},M=null,L=null,_=9,v=1900,$=(R,N)=>{let m=Math.cos(R.el),g=[Math.sin(R.az),-Math.cos(R.az)];return N.set(R.x-g[0]*m*R.d,R.y+Math.sin(R.el)*R.d,R.z-g[1]*m*R.d),N},j=(R,N,m)=>{N+=r.off[0],m+=r.off[1];let g=Math.tan(e.fov*Math.PI/360),x=(N/innerWidth*2-1)*g*e.aspect,A=(1-m/innerHeight*2)*g,E=$(R,a),F=Math.sin(R.az),D=Math.cos(R.az),S=Math.sin(R.el),U=Math.cos(R.el),z=[F*U,-S,-D*U],J=[D,0,F],K=[F*S,U,-D*S],G=[z[0]+J[0]*x+K[0]*A,z[1]+K[1]*A,z[2]+J[2]*x+K[2]*A],k=(R.y-E.y)/G[1];return(!(k>0)||k>R.d*3.2)&&(k=R.d*3.2/Math.hypot(...G)),[E.x+G[0]*k,E.z+G[2]*k]},C=R=>{R.x=zt(R.x,-620,560),R.z=zt(R.z,-690,680),R.d=zt(R.d,_,v),R.el=zt(R.el,.1,Math.PI/2-5e-4)},H=(R,N,m)=>{let g=zt(o.d*R,_,v);R=g/o.d;let x=j(o,N,m);o.x=x[0]+(o.x-x[0])*R,o.z=x[1]+(o.z-x[1])*R,o.d=g,C(o),c=null},y=(R,N)=>{o.az+=R,o.el+=N,C(o),c=null},P=(R,N)=>{let m=e.fov/innerHeight*Math.PI/180*1.15;u.yaw+=R*m,u.pitch=zt(u.pitch+N*m,-1.45,1.45),i.touched()},f=null,w=null;t.addEventListener("contextmenu",R=>R.preventDefault()),t.addEventListener("pointerdown",R=>{t.focus({preventScroll:!0}),R.pointerType!=="mouse"&&R.isPrimary&&s.clear();try{t.setPointerCapture(R.pointerId)}catch{}s.set(R.pointerId,{x:R.clientX,y:R.clientY,x0:R.clientX,y0:R.clientY,t:performance.now(),b:R.button,turn:R.button===2||R.button===1||R.shiftKey||R.ctrlKey||R.metaKey}),d=p=0,i.touched(),r.mode==="map"&&(c=null,Object.assign(o,{...l,y:o.y}),s.size===1&&(w={a:j(o,R.clientX,R.clientY)}),f=null)}),t.addEventListener("pointermove",R=>{let N=s.get(R.pointerId);if(!N)return;let m=R.clientX-N.x,g=R.clientY-N.y,x=s.size===2?[...s.values()].map(A=>({...A})):null;if(N.x=R.clientX,N.y=R.clientY,i.touched(),r.mode!=="map"){P(m,g);return}if(s.size===1)if(N.turn)y(m*.0052,g*.0045);else{let A=j(o,R.clientX,R.clientY),E=w.a[0]-A[0],F=w.a[1]-A[1];o.x+=E,o.z+=F,C(o);let D=performance.now(),S=Math.max(D-(w.t||D-16),4)/1e3;w.t=D,d=d*.6+E/S*.4,p=p*.6+F/S*.4}else if(s.size===2){let[A,E]=[...s.values()],[F,D]=x;f||(f={k:null,x:(A.x0+E.x0)/2,y:(A.y0+E.y0)/2});let S=[(A.x+E.x)/2,(A.y+E.y)/2],U=[(F.x+D.x)/2,(F.y+D.y)/2],z=Math.hypot(A.x-E.x,A.y-E.y),J=Math.hypot(F.x-D.x,F.y-D.y);if(!f.k){let K=[A.x-A.x0,A.y-A.y0],G=[E.x-E.x0,E.y-E.y0],k=Math.hypot(...K),ne=Math.hypot(...G);if(Math.min(k,ne)>4||Math.max(k,ne)>24){let ae=K[1]*G[1]>0&&Math.abs(K[1])>Math.abs(K[0])*1.4&&Math.abs(G[1])>Math.abs(G[0])*1.4&&Math.abs(K[1]-G[1])<Math.max(Math.abs(K[1]),Math.abs(G[1]))*.7;f.k=ae?"tilt":"zoom"}}if(f.k==="tilt")y(0,(S[1]-U[1])*.0055);else if(f.k==="zoom"){let K=j(o,U[0],U[1]);H(J/Math.max(z,1),S[0],S[1]);let G=Bl(Math.atan2(E.y-A.y,E.x-A.x)-Math.atan2(D.y-F.y,D.x-F.x)),k=j(o,S[0],S[1]);o.x+=K[0]-k[0],o.z+=K[1]-k[1];let ne=Math.cos(-G),ae=Math.sin(-G),b=o.x-K[0],I=o.z-K[1];o.x=K[0]+b*ne-I*ae,o.z=K[1]+b*ae+I*ne,o.az-=G,C(o)}}});let O=R=>{let N=s.get(R.pointerId);if(s.delete(R.pointerId),!!N)if(s.size===1){let m=[...s.values()][0];w={a:j(o,m.x,m.y)},d=p=0,f=null}else s.size||((performance.now()-(w?.t||0)>70||N.turn)&&(d=p=0),Math.hypot(R.clientX-N.x0,R.clientY-N.y0)<6&&performance.now()-N.t<350&&N.b===0&&R.type==="pointerup"&&(d=p=0,r.onTap?.(R.clientX,R.clientY)),w=null)};t.addEventListener("pointerup",O),t.addEventListener("pointercancel",O),t.addEventListener("wheel",R=>{if(R.preventDefault(),i.touched(),r.mode!=="map")return;let N=R.deltaMode===1?18:R.deltaMode===2?400:1;if(R.shiftKey&&!R.ctrlKey){y((R.deltaX||R.deltaY)*N*.003,0);return}H(Math.exp(zt(R.deltaY*N*(R.ctrlKey?.011:.0016),-.6,.6)),R.clientX,R.clientY)},{passive:!1}),t.addEventListener("dblclick",R=>{r.mode==="map"&&H(.5,R.clientX,R.clientY)});let X=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"");addEventListener("keydown",R=>{if(X()||R.metaKey||R.altKey||R.ctrlKey||R.target.closest?.("dialog"))return;let N=R.code;if(!(/Arrow|Space/.test(N)&&R.target.closest?.("#left"))&&/^(Key[WASDQECR]|Arrow|Shift|Space|Equal|Minus|Numpad(Add|Subtract))/.test(N)){if(N==="Space"&&document.activeElement?.tagName==="BUTTON")return;n[N]=1,i.touched(),/Arrow|Space/.test(N)&&R.preventDefault()}}),addEventListener("keyup",R=>{delete n[R.code],R.key==="Shift"&&(delete n.ShiftLeft,delete n.ShiftRight)}),addEventListener("blur",()=>{for(let R in n)delete n[R];s.clear(),M=null,L=null,w=null}),r.flyTo=(R,N,m,g={})=>{let x=g.y??Math.max(i.hAt(R,N),1),A={x:R,z:N,y:x,d:m,az:g.az??o.az,el:g.el??zt(o.el,.55,.95)};A.az=l.az+Bl(A.az-l.az);let E=Math.hypot(A.x-l.x,A.z-l.z);c={a:{...l},b:A,t:0,T:g.now?.001:zt(.9+E/420,1,2.6),h:zt(E*.55,0,420)},Object.assign(o,A),C(o),i.still&&(c.T=.001)},r.fit=(R,N,m={})=>{let g=r.off;r.off=r.want;let x={x:0,z:0,y:2,az:m.az??o.az,el:m.el??.95,d:60},A=Math.tan(21*Math.PI/180),E=innerWidth/innerHeight;for(let J of R)x.x+=J[0]/R.length,x.z+=J[1]/R.length;x.y=Math.max(i.hAt(x.x,x.z),1);let F=new de,D=()=>{let J=$(x,F),K=Math.sin(x.az),G=Math.cos(x.az),k=Math.sin(x.el),ne=Math.cos(x.el),ae=1e9,b=-1e9,I=1e9,q=-1e9;for(let ee of R){let se=ee[0]-J.x,W=Math.max(i.hAt(ee[0],ee[1]),1)-J.y,ie=ee[1]-J.z,he=Math.max(se*K*ne-W*k-ie*G*ne,1),ce=((se*G+ie*K)/(he*A*E)+1)/2*innerWidth-r.off[0],Re=(1-(se*K*k+W*ne-ie*G*k)/(he*A))/2*innerHeight-r.off[1];ae=Math.min(ae,ce),b=Math.max(b,ce),I=Math.min(I,Re),q=Math.max(q,Re)}return[ae,I,b,q]},S=[(N[0]+N[2])/2,(N[1]+N[3])/2],U=Math.max(N[2]-N[0],60),z=Math.max(N[3]-N[1],60);for(let J=0;J<24;J++){let K=D(),G=Math.max((K[2]-K[0])/U,(K[3]-K[1])/z);x.d=zt(x.d*zt(G,.5,2),70,v),K=D();let k=j(x,(K[0]+K[2])/2,(K[1]+K[3])/2),ne=j(x,S[0],S[1]);x.x+=k[0]-ne[0],x.z+=k[1]-ne[1]}r.off=g,r.flyTo(x.x,x.z,x.d*1.03,{az:x.az,el:x.el,y:x.y})},r.home=()=>innerWidth<innerHeight?r.flyTo(-20,40,980,{az:.5,el:.92,y:2}):r.flyTo(14,18,560,{az:.6,el:.6,y:2}),r.plan=()=>r.flyTo(-60,20,innerWidth<innerHeight?1500:1180,{az:0,el:Math.PI/2,y:2}),r.isPlan=()=>o.el>1.5,r.north=()=>r.flyTo(o.x,o.z,o.d,{az:0,el:o.el,y:o.y}),r.zoom=R=>r.flyTo(o.x,o.z,zt(o.d*R,_,v),{az:o.az,el:o.el,y:o.y}),r.walkAt=(R,N,m,g,x)=>{R=zt(R,-548,548),N=zt(N,-628,628);let A=i.under(R,N),E=x&&A.w-A.g>.3&&!i.blocked(R,N)?[R,N]:i.free(R,N,x);u.x=E[0],u.z=E[1];let F=i.under(u.x,u.z);u.swim=F.w-F.g>1.1,u.y=u.swim?F.w+.16:F.g+Gi,u.yo=0,u.yaw=m===void 0?-l.az:-Math.atan2(m-u.x,-(g-u.z)),u.pitch=x?-.12:-.03,m!==void 0&&Math.hypot(m-u.x,g-u.z)<2&&(u.yaw=-l.az),r.mode="walk",d=p=0,r.onMode?.()},r.walk=()=>{if(r.mode==="map")r.walkAt(l.x,l.z);else{r.mode="walk";let R=i.under(u.x,u.z);u.swim=R.w-R.g>1.1,r.onMode?.()}},r.float=R=>{r.mode="float",u.s=R??12,r.speed=1;let N=i.river.at(u.s),m=i.river.at(u.s+14);u.yaw=-Math.atan2(m.x-N.x,-(m.z-N.z)),u.hd=u.yaw,u.pitch=-.05,r.onMode?.()},r.toMap=()=>{if(r.mode==="map")return;let R=u.x,N=u.z;r.mode="map",Object.assign(l,{x:R,z:N,y:Math.max(i.hAt(R,N),1),az:-u.yaw,el:.35,d:14}),r.flyTo(R,N,170,{az:-u.yaw,el:.7}),r.onMode?.()},r.stick=R=>{M=R,i.touched()},r.press=R=>{L=R,i.touched()},r.state=()=>r.mode==="map"?{x:l.x,z:l.z,az:l.az,d:l.d,el:l.el}:{x:u.x,z:u.z,az:-u.yaw,swim:u.swim,under:r.wet,s:u.s},r.settled=()=>!c,r.goal=o,r.eye=u,r.hit=(R,N)=>j(l,R,N);let te=R=>R<.5?4*R*R*R:1-Math.pow(-2*R+2,3)/2;return r.update=R=>{R=Math.min(R,.05);let N=!1,m=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0),g=(n.KeyW||n.ArrowUp?1:0)-(n.KeyS||n.ArrowDown?1:0);if(r.mode==="map"){if(m||g){let D=o.d*.75*R,S=Math.sin(o.az),U=Math.cos(o.az);o.x+=(U*m+S*g)*D,o.z+=(S*m-U*g)*D,C(o),c=null}if((n.KeyQ||n.KeyE)&&y(((n.KeyE?1:0)-(n.KeyQ?1:0))*R*1.3,0),(n.Equal||n.NumpadAdd)&&H(Math.exp(-R*1.5),innerWidth/2,innerHeight/2),(n.Minus||n.NumpadSubtract)&&H(Math.exp(R*1.5),innerWidth/2,innerHeight/2),!s.size&&Math.hypot(d,p)>o.d*.01){o.x+=d*R,o.z+=p*R;let D=Math.exp(-R*5);d*=D,p*=D,C(o)}else s.size||(d=p=0);if(!c){let D=Math.max(i.hAt(o.x,o.z),1);o.y+=(D-o.y)*(1-Math.exp(-R*2.2))}if(c){c.t+=R/c.T;let D=te(Math.min(c.t,1)),S=c.a,U=c.b;for(let z of["x","z","y","az","el"])l[z]=S[z]+(U[z]-S[z])*D;l.d=Math.exp(Math.log(S.d)+(Math.log(U.d)-Math.log(S.d))*D)+c.h*Math.sin(Math.PI*D)*.6,c.t>=1&&(c=null,Object.assign(l,o))}else{let D=1-Math.exp(-R*(s.size?28:13));for(let S in o)l[S]+=(o[S]-l[S])*D}$(l,e.position);let E=i.hAt(e.position.x,e.position.z)+1.6;if(e.position.y<E&&(e.position.y=E),l.el>1.45){let D=[Math.sin(l.az),-Math.cos(l.az)];e.up.set(D[0],0,D[1])}else e.up.set(0,1,0);e.lookAt(l.x,l.y,l.z);let F=zt((e.position.y-i.hAt(e.position.x,e.position.z))*.12,.25,12);e.near=F,e.fov=42,e.far=9e3,r.wet=!1}else if(r.mode==="walk"){let E=m,F=g;M&&(E+=M[0],F+=-M[1]);let D=Math.hypot(E,F);D>1&&(E/=D,F/=D);let S=n.ShiftLeft||n.ShiftRight||M&&Math.hypot(...M)>.93,U=Math.sin(u.yaw),z=Math.cos(u.yaw),J=i.under(u.x,u.z,u.y-(u.swim?0:Gi)+.6),K=J.w-J.g,G=n.Space||n.KeyE||L==="up",k=n.KeyC||n.KeyQ||L==="down";if(u.swim){let b=(S?3.4:1.7)*R,I=Math.cos(u.pitch),q=u.y<J.w-.3,ee=F*b,se=u.x-U*ee*(q?I:1)+z*E*b,W=u.z-z*ee*(q?I:1)-U*E*b,ie=u.y;F&&(q||u.pitch<-.38)&&(ie+=Math.sin(u.pitch)*ee),G&&(ie+=1.5*R),k&&(ie-=1.5*R);let[he,ce]=i.river.near(u.x,u.z);if(ce<18){let Ae=i.river.at(he),Q=i.river.at(he+4),De=Math.hypot(Q.x-Ae.x,Q.z-Ae.z)||1,Ce=.28*R*zt(8/Math.max(Ae.w,3),.3,1.3)*(F||E?1:.6);se+=(Q.x-Ae.x)/De*Ce,W+=(Q.z-Ae.z)/De*Ce}let Re=J.w+.16;ie>Re-.22&&!k&&!(F>0&&u.pitch<-.38)&&(ie+=(Re-ie)*Math.min(1,R*4)),ie=Math.min(ie,Re);let fe=i.under(se,W,ie+.6);if(fe.w<-20||fe.w-fe.g<1.05)if(ie>J.w-.7&&fe.g<J.w+.9&&!i.blocked(se,W))u.x=se,u.z=W,u.swim=!1,u.yo=ie-(fe.g+Gi);else{let Ae=i.under(se,u.z,ie+.6),Q=i.under(u.x,W,ie+.6);Ae.w>-20&&Ae.g<ie-.3&&!i.blocked(se,u.z)?u.x=se:Q.w>-20&&Q.g<ie-.3&&!i.blocked(u.x,W)&&(u.z=W)}else(fe.g<ie-.3||fe.g<u.y-.05)&&(!i.blocked(se,W)||i.blocked(u.x,u.z))&&(u.x=se,u.z=W,ie=Math.max(ie,fe.g+.35));u.swim&&(u.y=Math.max(ie,i.under(u.x,u.z,ie+.6).g+.35))}else{let b=(S?6.5:2.5)*R*(K>.35?.55:1),I=u.x+(-U*F+z*E)*b,q=u.z+(-z*F-U*E)*b,ee=u.y-Gi-u.yo,se=(W,ie)=>{if(Math.abs(W)>556||Math.abs(ie)>636||i.blocked(W,ie))return!1;let he=i.under(W,ie,ee+Gi);return he.g-ee<.75||he.g-ee<Math.hypot(W-u.x,ie-u.z)*2.2};if((E||F)&&(se(I,q)?(u.x=I,u.z=q):se(I,u.z)?u.x=I:se(u.x,q)&&(u.z=q),u.bob+=b*2.6),J=i.under(u.x,u.z,ee+Gi),J.w-J.g>1.12)u.swim=!0,u.y=Math.min(u.y,Math.max(J.w+.16,u.y-3*R));else{let W=J.g+Gi,ie=u.y-W;(ie<-.02||ie>.02)&&(ie*=Math.exp(-R*9)),u.y=W+ie,u.yo=ie}}let ne=u.swim?Math.sin(i.time*1.7)*.035*(u.y>J.w-.1?1:.4):Math.sin(u.bob)*.022;e.position.set(u.x,u.y+ne,u.z),e.up.set(0,1,0),e.rotation.set(u.pitch,u.yaw,0,"YXZ"),e.near=.06,e.far=7e3,e.fov=innerWidth<innerHeight?72:62;let ae=i.under(u.x,u.z,u.y+.6);r.wet=ae.w>-20&&e.position.y<ae.w-.015,r.level=ae.w>-20?ae.w:-99}else{let E=i.river.at(u.s),F=zt(1.05*9/Math.max(E.w,4),.55,1.5)*r.speed;u.s+=F*R;let D=r.rideEnd;u.s>=D?(u.s=D,r.done||(r.done=!0,r.onEnd?.())):r.done=!1;let S=i.river.at(u.s),U=i.river.at(u.s+10),z=-Math.atan2(U.x-S.x,-(U.z-S.z)),J=Bl(z-u.hd)*(1-Math.exp(-R*.9*Math.max(1,r.speed*.7)));u.hd+=J,s.size||(u.yaw+=J);let K=Math.sin(u.s*.05)*Math.min(S.w*.22,2.2),G=-(U.z-S.z)/10,k=(U.x-S.x)/10;u.x=S.x+G*K,u.z=S.z+k*K,u.y=S.l+.78+Math.sin(i.time*1.3)*.03,e.position.set(u.x,u.y,u.z),e.up.set(0,1,0),e.rotation.set(u.pitch,u.yaw,Math.sin(i.time*.9)*.008,"YXZ"),e.near=.08,e.far=7e3,e.fov=innerWidth<innerHeight?74:64,r.wet=!1,r.level=S.l}let x=1-Math.exp(-R*7),A=r.mode==="map"?r.want:[0,0];for(let E of[0,1])r.off[E]+=(A[E]-r.off[E])*x,Math.abs(A[E]-r.off[E])<.5&&(r.off[E]=A[E]);return r.off[0]||r.off[1]?e.setViewOffset(innerWidth,innerHeight,r.off[0],r.off[1],innerWidth,innerHeight):e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld(),N},r}var Be=(i,e,t,n,s,a,r={})=>({id:i,c:e,x:t,z:n,en:{n:s[0],t:a[0]},es:{n:s[1]||s[0],t:a[1]},...r}),Si={water:["Water","Agua","#1b8fa3"],land:["On land","En tierra","#4f8a35"],food:["Food","Comida","#d2662b"],stay:["Stay and events","Hospedaje y eventos","#8a5aa8"],service:["Services and access","Servicios y accesos","#4a5f78"],infra:["Power and canals","Luz y canales","#2f5fd0"],nature:["Trees and animals","\xC1rboles y animales","#8a6412"],event:["Festival","Festival","#b3245f"]},fo=[Be("borbollon","water",-88,-331,["Borboll\xF3n"],["The spring. Around 6,700 litres of water come up here each second, at about 23\xA0\xB0C all year. The river starts at this pool, which is up to 6.4 m deep.","El manantial. Aqu\xED brotan unos 6,700 litros de agua por segundo, a unos 23\xA0\xB0C todo el a\xF1o. El r\xEDo empieza en esta poza, que llega a 6.4 m de profundidad."],{p:10,d:70}),Be("brujo","water",-40,-201,["Rinc\xF3n Brujo"],["A bend of the river under the trees, between the spring and La Isla.","Un recodo del r\xEDo bajo los \xE1rboles, entre el manantial y La Isla."],{a:1,p:6,d:65}),Be("chica","water",-2,-150,["Poza Chica"],["Wide, calm water beside La Isla. Up to 3 m deep.","Agua ancha y tranquila junto a La Isla. Hasta 3 m de profundidad."],{a:1,p:8,d:85}),Be("asoleadero","water",49,-72,["Asoleadero"],["A pale stone bank for lying in the sun, a little upstream of Poza Azul.","Una orilla de piedra clara para tomar el sol, un poco r\xEDo arriba de Poza Azul."],{p:6,d:55}),Be("pozaazul","water",42,-27,["Poza Azul"],["The deep blue pool in the middle of the park. The park says it is up to 10 m deep. A 2026 study measured 8.5 m.","La poza azul al centro del parque. El parque dice que llega a 10 m de profundidad. Un estudio de 2026 midi\xF3 8.5 m."],{p:10,d:62}),Be("infantil","water",-57,97,["Lago Infantil"],["A long shallow lake for small children, with an adult next to them. Two slides stand in the water on made-up tree trunks.","Un lago largo y poco profundo para ni\xF1os peque\xF1os, siempre con un adulto. En el agua hay dos resbaladillas sobre troncos artificiales."],{p:7,d:100,k:"juegos resbaladilla tobogan slide playground ni\xF1os"}),Be("familiar","water",-34,196,["Alberca familiar"],["Heated pool for all ages. Pools open Monday to Friday 9:00 to 20:00, Saturday 8:00 to 22:00, Sunday 8:00 to 20:00. A day pass ends at 18:00.","Alberca climatizada para todas las edades. Horario de albercas: lunes a viernes 9:00 a 20:00, s\xE1bado 8:00 a 22:00, domingo 8:00 a 20:00. El Daypass termina a las 18:00."],{p:7,d:60,k:"albercas pools swimming pool piscina"}),Be("ninos","water",-87,208,["Small pool","Alberca chica"],["A small pool by the river bend. The park\u2019s map gives it no name.","Una alberca chica junto al recodo del r\xEDo. El mapa del parque no le pone nombre."],{p:2,d:42,o:1,k:"albercas pools children ni\xF1os"}),Be("mas16","water",25,243,["Alberca +16"],["Heated round pool with red umbrellas. The park marks it \u201C+16 a\xF1os\u201D. Food and drinks here come from the Mercadito. A day pass ends at 18:00.","Alberca redonda y climatizada con sombrillas rojas. El parque la marca como \u201C+16 a\xF1os\u201D. Aqu\xED la comida y las bebidas llegan del Mercadito. El Daypass termina a las 18:00."],{p:7,d:55,s:[33,245,24,241],k:"albercas pools adults adultos"}),Be("estanque","water",-62,297,["Estanque"],["A narrow, still pond near the Fuerte Bamb\xFA buildings. A small footbridge crosses it. An older plan calls it the fishing pond.","Un estanque angosto y quieto cerca de Fuerte Bamb\xFA. Lo cruza un puente peque\xF1o. Un plano antiguo lo llama \u201CPesca recreativa\u201D."],{p:5,d:75,k:"pesca recreativa fishing"}),Be("buceo","water",86,-14,["Diving","Buceo"],["Guided dives in the river and diving courses. A tour lasts about 1 hour with an instructor and all the gear, and costs 1,100 pesos a person.","Buceo guiado en el r\xEDo y cursos. El recorrido dura cerca de 1 hora con instructor y equipo, y cuesta $1,100 por persona."],{p:5,d:40}),Be("rentas","water",84,-1,["Gear rental","Rentas"],["Rent water gear here in person, next to the Cafeter\xEDa and the Mini S\xFAper. There is no online rental. Lockers cost 80 pesos a day plus a 100 peso deposit, and phone lockers 55 (October 2026).","El equipo para el agua se renta aqu\xED en persona, junto a la Cafeter\xEDa y el Mini S\xFAper. No hay renta en l\xEDnea. Los lockers cuestan $80 por d\xEDa m\xE1s $100 de dep\xF3sito, y los de celular $55 (octubre de 2026)."],{p:6,d:40,k:"lockers casilleros kayak chaleco aletas"}),Be("isla","land",-42,-146,["La Isla"],["Shaded ground between two arms of the river, closed to visitors. The park set it aside for plant research.","Terreno con sombra entre dos brazos del r\xEDo, cerrado a los visitantes. El parque lo reserv\xF3 para el estudio de las plantas."],{n:1,p:7,d:90}),Be("spa","land",-18,-68,["Spa Nen\xFAfar"],["Massage and guided relaxation in a round pavilion. An older park map marks a yoga spot between here and the river.","Masajes y relajaci\xF3n guiada en un pabell\xF3n redondo. Un mapa anterior del parque marca un lugar de yoga entre el spa y el r\xEDo."],{p:7,d:45,k:"masaje massage yoga"}),Be("viveros","land",-106,-166,["Viveros"],["Nursery and vegetable garden. The plants go to the gardens and to reforestation.","Vivero y huerto. Las plantas van a los jardines y a la reforestaci\xF3n."],{a:1,p:5,d:55}),Be("futbol","land",-174,-3,["Football pitch","Cancha de f\xFAtbol"],["Grass pitch between the parking and the river.","Cancha de pasto entre el estacionamiento y el r\xEDo."],{p:6,d:95,s:[-164,-5,-146.7,-9],k:"cancha futbol soccer"}),Be("basket","land",-88,180,["Basketball court","Cancha de b\xE1squetbol"],["A hard court beside the small pool.","Una cancha de piso firme junto a la alberca chica."],{p:1,d:42,o:1}),Be("humedales","land",-350,393,["Humedales"],["Wetlands on the west side that shelter birds and other animals.","Humedales al poniente que dan refugio a aves y otros animales."],{n:1,p:6,d:140,s:[-350,431]}),Be("prado","land",56,132,["Central lawn","Jard\xEDn central"],["The largest open lawn on the east bank.","El jard\xEDn abierto m\xE1s grande de la orilla oriente."],{p:3,d:110,o:1}),Be("amates","food",67,33,["Los Amates"],["Restaurant for full meals under a high wooden roof. The park says people spend about 450 pesos each.","Restaurante de comida completa bajo un techo alto de madera. El parque calcula unos $450 por persona."],{p:8,d:48,k:"restaurante los amates restaurant"}),Be("r_pozaazul","food",32,-9.5,["Restaurante Poza Azul"],["Light food on a terrace over the water. A large tree trunk stands inside the dining room. About 250 pesos a person.","Comida ligera en una terraza sobre el agua. Dentro del comedor hay un gran tronco. Unos $250 por persona."],{p:9,d:45,s:[27,-9,42,-26]}),Be("cafeteria","food",84,-19,["Cafeter\xEDa"],["Coffee and snacks in the services building.","Caf\xE9 y antojos en el edificio de servicios."],{p:5,d:40}),Be("mercadito","food",24,192,["Mercadito"],["Several food stalls under one white tent, between the two main pools.","Varios puestos de comida bajo una carpa blanca, entre las dos albercas principales."],{p:7,d:42}),Be("hotel","stay",30,50,["Hotel Las Estacas"],["Rooms and suites from 3,875 pesos a night on weekdays. Arrive from 15:00, leave by 12:00.","Habitaciones y suites desde $3,875 por noche entre semana. Llegada desde las 15:00, salida a las 12:00."],{p:9,d:62}),Be("glamping","stay",191,272,["Glamping"],["Furnished tents, each with its own bathroom and hot water. From 3,125 pesos for two on weekdays. The park also shows films outdoors on a portable screen, and one photo has it on this lawn.","Tiendas amuebladas, cada una con ba\xF1o propio y agua caliente. Desde $3,125 para dos entre semana. El parque tambi\xE9n ofrece pel\xEDculas al aire libre en una pantalla port\xE1til. Una foto las muestra en este jard\xEDn."],{p:9,d:95,k:"cine movie pelicula bajo las estrellas"}),Be("camping","stay",80,280,["Camping"],["Bring a tent. Daycamp covers a day in the park and a night: 860 pesos, or 615 under 1.25 m tall. The price changes with the date. Arrive between 8:00 and 21:00, leave by 18:00. Quiet from 23:00 to 7:00. There is a camping shop, but we found no map that shows it. Two older plans draw a campfire ring here.","Trae tu tienda. El Daycamp incluye un d\xEDa de parque y una noche: $860, o $615 si mides menos de 1.25 m. El precio cambia seg\xFAn la fecha. Entrada de 8:00 a 21:00, salida a las 18:00. Silencio de 23:00 a 7:00. Hay una tienda de campamento, pero no encontramos ning\xFAn mapa que la muestre. Dos planos antiguos dibujan aqu\xED un c\xEDrculo para fogatas."],{p:9,d:100,k:"camp shop tienda de campamento daycamp acampar tents fogata campfire"}),Be("quinta","stay",-208,242,["Quinta Margarita"],["Tile-roofed houses around an oval lawn, with a pool of their own. For groups and schools, 980 pesos a person. Free under 90 cm tall.","Casas de teja alrededor de un jard\xEDn ovalado, con alberca propia. Para grupos y escuelas, $980 por persona. Gratis si mides menos de 90 cm."],{p:9,d:105,k:"quinta margaritas"}),Be("fuerte","stay",-102,345,["Fuerte Bamb\xFA"],["Thatched houses around a garden, for groups. 925 pesos a person, 835 under 1.25 m tall, free under 90 cm.","Casas de palma alrededor de un jard\xEDn, para grupos. $925 por persona, $835 si mides menos de 1.25 m, gratis si mides menos de 90 cm."],{p:9,d:88}),Be("salon_fb","stay",-164,311,["Sal\xF3n Fuerte Bamb\xFA"],["The half-round hall with the red roof, for meals and events. The park\u2019s Mexican Night dinner was here in September 2026.","El sal\xF3n de media luna con techo rojo, para comidas y eventos. Aqu\xED fue la cena de la Noche Mexicana en septiembre de 2026."],{p:5,d:55,o:1,k:"red roofed hall techo rojo noche mexicana salon"}),Be("temazcal","land",-20,-79.5,["Temazcal"],["A sweat lodge: a low clay dome beside the lily pond, where steam and herbs warm the body. The spa offers it. The spot is from a satellite picture and may be 12 m off.","Una c\xFApula baja de barro junto al estanque de nen\xFAfares, con vapor y hierbas. Lo ofrece el spa. El lugar sale de una imagen de sat\xE9lite y puede estar a 12 m."],{a:1,p:7,d:38,s:[-24,-76],k:"sweat lodge sauna vapor spa"}),Be("bioestanque","water",-28,45,["Bioestanque"],["A dark, planted pond with a rock fountain in the middle. Until about 2023 it was the north end of the children\u2019s lake. A low arched crossing now divides the two.","Un estanque oscuro con plantas y una fuente de roca al centro. Hasta cerca de 2023 era el extremo norte del lago infantil. Un paso bajo en arco divide los dos."],{p:6,d:52,s:[-38,57.6],k:"estanque biologico fuente rock fountain pond"}),Be("peces","water",90,12,["Fish pond","Estanque de peces"],["A small pond with orange fish, beside the round toilet building.","Un estanque chico con peces anaranjados, junto a los ba\xF1os redondos."],{p:3,d:34,o:1,k:"koi carpas peces fish"}),Be("comedor","stay",91,225,["Campers\u2019 dining shelter","Comedor de campamento"],["A long low roof with tables, shared by people who camp. The spot comes from a visitor\u2019s photo and can be 15 m off.","Un techo largo y bajo con mesas, para quienes acampan. El lugar sale de una foto de un visitante y puede variar 15 m."],{a:1,p:4,d:45,k:"dining tables mesas comer campers"}),Be("jardin_o","stay",-40,-26,["Jard\xEDn de la O"],["The paved garden where the Tlahuilli market stands. No map prints this name. We put it at the round stone gate of the suspension bridge because the paving and the big trees match the market photos. The paved terrace beside Los Amates could also be it.","El jard\xEDn donde se pone el mercado de Tlahuilli. Ning\xFAn mapa trae este nombre. Lo ubicamos junto al arco redondo del puente colgante porque el piso y los \xE1rboles coinciden con las fotos del mercado. Tambi\xE9n podr\xEDa ser la terraza junto a Los Amates."],{a:1,p:7,d:45,k:"mercado market tlahuilli jardin o"}),Be("hamacas","stay",-64,266,["Jard\xEDn de las Hamacas"],["Open lawn by the lower footbridge. Tlahuilli\u2019s workshops are here. An older park map gives the name, and the spot may be 25 m off.","Jard\xEDn abierto junto al puente sur. Aqu\xED son los talleres de Tlahuilli. El nombre viene de un mapa anterior del parque y el lugar puede estar a 25 m."],{a:1,p:6,d:58,k:"hammock hammocks talleres workshops"}),Be("limonar","land",14,362,["Jard\xEDn Limonar"],["The lemon orchard between Fuerte Bamb\xFA and the camping road. An older plan calls it La Huerta. The spot can be 45 m off.","El huerto de limones entre Fuerte Bamb\xFA y el camino del camping. Un plano antiguo lo llama La Huerta. El lugar puede variar 45 m."],{a:1,p:4,d:110,s:[41.5,353],k:"huerta lemon orchard limones"}),Be("ruso","land",-103,135,["Rinc\xF3n Ruso"],["A picnic corner with tables and grills by the river. Two older maps name it, but the current one does not. The spot can be 20 m off.","Un rinc\xF3n para comer junto al r\xEDo, con mesas y asadores. Lo nombran dos mapas anteriores, pero no el actual. El lugar puede variar 20 m."],{a:1,p:4,d:50,k:"picnic asador grill barbecue mesas columpios"}),Be("trapecio","water",-8,5,["Trapecio"],["A rope swing over the river, at the end of the suspension bridge. It is on the park\u2019s older map. Ask if it is still there.","Un columpio de cuerda sobre el r\xEDo, al final del puente colgante. Est\xE1 en el mapa anterior del parque. Pregunta si sigue ah\xED."],{a:1,p:2,d:38,s:[-13.5,12.5],k:"rope swing columpio cuerda"}),Be("bar_amates","food",62,41,["Bar Los Amates"],["The restaurant\u2019s bar, under a second round roof beside it. The building on this map is simplified.","El bar del restaurante, bajo un segundo techo redondo a un lado. El edificio de este mapa est\xE1 simplificado."],{p:4,d:36,k:"bar drinks bebidas"}),Be("jardin_ev","stay",-58,334,["Jard\xEDn de eventos"],["Round sandy clearing for weddings and events, beside Fuerte Bamb\xFA. The park\u2019s older map calls it Bodas. The air photos show only trees here, so it may be 20 m off.","Claro redondo de arena para bodas y eventos, junto a Fuerte Bamb\xFA. El mapa anterior del parque lo llama Bodas. En las fotos a\xE9reas solo se ven \xE1rboles, as\xED que puede estar a 20 m."],{a:1,p:6,d:62,s:[-70,334],k:"bodas weddings boda"}),Be("salon","stay",65,188,["Sal\xF3n de usos m\xFAltiples"],["Thatched hall at the south end of the central lawn. The older maps call it Palapa Grande or Grupos.","Sal\xF3n de palma al sur del jard\xEDn central. Los mapas anteriores lo llaman Palapa Grande o Grupos."],{p:6,d:42,k:"palapa grande grupos hall"}),Be("alb_fuerte","water",-26,430,["Fuerte Bamb\xFA pool","Alberca de Fuerte Bamb\xFA"],["A pool on its own lawn, south of the trees.","Una alberca con su propio jard\xEDn, al sur de los \xE1rboles."],{p:2,d:55,o:1,k:"albercas pools"}),Be("acceso","service",-267,-270,["Main entrance","Acceso \xFAnico"],["The way in. Turn off the Jojutla to Yautepec road at the arch marked \u201CLas Estacas\u201D.","La \xFAnica entrada. Sal de la carretera Jojutla a Yautepec en el arco que dice \u201CLas Estacas\u201D."],{p:10,d:60}),Be("estacionamiento","service",-182,-98,["Parking","Estacionamiento"],["Turn in at the \u201CLas Estacas\u201D arch. The tickets are at the east side of the car park.","Entra por el arco que dice \u201CLas Estacas\u201D. La taquilla est\xE1 al oriente del estacionamiento."],{p:9,d:120,s:[-157,-126,-185,-95],k:"cars autos coche car park"}),Be("taquilla","service",-151,-143,["Tickets","Taquilla"],["Day pass 585 pesos, or 370 under 1.25 m tall. The price changes with the date. The park opens 8:00 to 18:00 every day. Ask before you come between 12 and 15 February, when Bahidor\xE1 fills the park. Once you leave you cannot come back in.","Daypass $585, o $370 si mides menos de 1.25 m. El precio cambia seg\xFAn la fecha. El parque abre de 8:00 a 18:00 todos los d\xEDas. Pregunta antes de venir del 12 al 15 de febrero, cuando Bahidor\xE1 ocupa el parque. Si sales, ya no puedes volver a entrar."],{p:10,d:55,s:[-169,-150,-155,-143]}),Be("cashless","service",66,2,["M\xF3dulo Cashless and information","M\xF3dulo Cashless e informes"],["The information desk was here in 2019, and the lodging page still says to book weekend activities at the desk. Load money on a wristband and pay with it around the park. The band is free and optional, and the smallest top-up is 100 pesos. Ask for what is left on the day you leave. Money loaded by card only goes back to a Mexican bank account. Monday to Friday 9:00 to 17:30, Saturday 7:00 to 21:30, Sunday 7:00 to 17:30.","Aqu\xED estaba el m\xF3dulo de informes en 2019, y la p\xE1gina de hospedaje a\xFAn pide reservar en el m\xF3dulo las actividades de fin de semana. Carga dinero en una pulsera y paga con ella en el parque. La pulsera es gratis y opcional, y la recarga m\xEDnima es de $100. Pide lo que sobre el d\xEDa de tu salida. Lo cargado con tarjeta solo se devuelve a una cuenta de banco mexicana. Lunes a viernes 9:00 a 17:30, s\xE1bado 7:00 a 21:30, domingo 7:00 a 17:30."],{p:5,d:38,k:"wristband pulsera informes informacion information desk"}),Be("minisuper","service",87,3,["Mini S\xFAper"],["Drinks, snacks and basics.","Bebidas, botanas y art\xEDculos b\xE1sicos."],{p:6,d:38}),Be("enfermeria","service",86,-25,["First aid","Enfermer\xEDa"],["First aid, at the river end of the services building.","Primeros auxilios, en el extremo del edificio de servicios que da al r\xEDo."],{p:9,d:38}),Be("banos_pa","service",102,20,["Toilets, Poza Azul","Ba\xF1os Poza Azul"],["Toilets under the big round thatched roof.","Ba\xF1os bajo la gran palapa redonda."],{p:8,d:42}),Be("banos_av","service",86,129,["Toilets, central lawn","Ba\xF1os \xE1rea verde"],["Toilets on the east side of the central lawn.","Ba\xF1os en el lado oriente del jard\xEDn central."],{p:7,d:42}),Be("banos_camp","service",109,226,["Toilets, camping","Ba\xF1os de camping"],["Hot showers, toilets and changing rooms for campers. The campsite also has lockers. OpenStreetMap lists wheelchair access.","Regaderas con agua caliente, ba\xF1os y vestidores para campistas. El campamento tambi\xE9n tiene lockers. OpenStreetMap indica acceso para silla de ruedas."],{p:4,d:45,o:1}),Be("estancia","service",-123,-91,["La Estancia, dogs","La Estancia, perros"],["Dogs stay here while you visit. Drop off and pick up 8:00 to 18:00, visit them until 21:30. First day 255 pesos. Bring the vaccination card.","Aqu\xED se quedan los perros mientras visitas el parque. Entrega y recogida de 8:00 a 18:00, visitas hasta las 21:30. Primer d\xEDa $255. Lleva la cartilla de vacunaci\xF3n."],{a:1,p:6,d:48}),Be("puente1","service",-24,-7,["Suspension bridge","Puente colgante"],["Crosses the river between the ticket path and the Lago Infantil side. You enter through a round stone gate at one end and leave by a small arched door at the other. Lit at night.","Cruza el r\xEDo entre el camino de la taquilla y el lado del Lago Infantil. En un extremo hay un gran arco redondo de piedra y en el otro una puerta peque\xF1a. De noche se ilumina."],{p:8,d:42,o:1,k:"puente hamaca"}),Be("puente2","service",-112,246,["South footbridge","Puente sur"],["Joins the pools with Quinta Margarita and Fuerte Bamb\xFA.","Une las albercas con Quinta Margarita y Fuerte Bamb\xFA."],{p:5,d:42,o:1}),Be("muelle","service",59,-48,["River deck","Terraza de madera"],["A timber deck on the east bank, upstream of Poza Azul.","Una terraza de madera en la orilla oriente, r\xEDo arriba de Poza Azul."],{p:2,d:40,o:1}),Be("servicio","service",113,140,["Service road","Calle de servicio"],["Paved road from the village side. Cars stand along it in the photos.","Calle pavimentada del lado del pueblo. En las fotos hay autos estacionados."],{n:1,p:1,d:90,o:1}),Be("operacion","service",126,125,["Park buildings","Edificios del parque"],["Roofs east of the service road. The photos do not show what each one is for.","Techos al oriente de la calle de servicio. Las fotos no muestran para qu\xE9 se usa cada uno."],{n:1,p:0,d:85,o:1}),Be("porton","service",9,-221,["North gate","Port\xF3n norte"],["A gate on the old road along the hill. Visitors come in by the main entrance.","Un port\xF3n en el camino viejo junto al cerro. Los visitantes entran por el acceso \xFAnico."],{p:1,d:50,o:1,s:[4,-228,10.5,-218.5]}),Be("sta_isabel","service",-166,-370,["Santa Isabel","Santa Isabel"],["A separate swimming park next door, with its own entrance.","Otro balneario, vecino y con su propia entrada."],{p:1,d:130,o:1}),Be("luz","infra",-215,-60,["Power line","L\xEDnea el\xE9ctrica"],["The overhead line that brings electricity across the park. The line is from the national map and can be 25 m off. Where each pole stands is a guess.","La l\xEDnea a\xE9rea que lleva la electricidad por el parque. La l\xEDnea viene del mapa nacional y puede tener 25 m de error. El lugar de cada poste es una suposici\xF3n."],{p:4,d:420,n:1,ln:"luz",k:"electricidad cfe power cable"}),Be("canal","infra",9,-186,["Irrigation canal","Canal de riego"],["A canal about 2 m wide along the foot of the hill. It takes spring water to the fields in the south. The gaps are under trees or the road.","Un canal de unos 2 m de ancho al pie del cerro. Lleva agua del manantial a los campos del sur. Los huecos quedan bajo \xE1rboles o bajo la calle."],{p:3,d:420,n:1,ln:"canal",k:"riego acequia"}),Be("zanja","infra",-284,226,["Field ditch","Zanja del campo"],["Drains the fields west of Quinta Margarita toward the R\xEDo Yautepec.","Lleva el agua de los campos al poniente de Quinta Margarita hacia el R\xEDo Yautepec."],{p:2,d:380,n:1,ln:"zanja",k:"dren drenaje"}),Be("compuertas","infra",38,655,["Las Compuertas"],["Gates that divide the river. Part goes to the R\xEDo Yautepec and most goes to the irrigation canal.","Compuertas que reparten el r\xEDo. Una parte va al R\xEDo Yautepec y casi toda al canal de riego."],{p:5,d:170,n:1,a:1,o:1}),Be("aforo","infra",-111,78,["River gauge","Medici\xF3n del r\xEDo"],["The water commission has measured the river here since 1968. The average is 6,700 litres a second, and it hardly changes between seasons.","La Conagua mide el r\xEDo aqu\xED desde 1968. El promedio es de 6,700 litros por segundo y casi no cambia entre temporadas."],{p:2,d:60,n:1,a:1,o:1,k:"conagua hidrometrica 18406"}),Be("bomba","infra",-67,-358,["Old pump","Bomba antigua"],["A 1994 drawing shows a pump and a gate here that sent spring water to the fields. No public page says whether they still work. The spot can be 30 m off.","Un dibujo de 1994 muestra aqu\xED una bomba y una compuerta que mandaban agua a los campos. Ninguna p\xE1gina p\xFAblica dice si a\xFAn funcionan. El lugar puede variar 30 m."],{p:1,d:55,n:1,a:1,o:1}),Be("nenufares","water",-46,-72,["Water lily pond","Estanque de nen\xFAfares"],["A dark pond covered in lilies beside the spa. Nen\xFAfar means water lily. Green herons and mud turtles have been seen here.","Un estanque oscuro cubierto de nen\xFAfares junto al spa. Aqu\xED se han visto garcitas verdes y tortugas casquito."],{a:1,p:6,d:52,k:"lirios lilies nymphaea garza heron tortuga turtle"}),Be("ceiba","nature",-8,268,["Ceiba","Ceiba"],["A ceiba, the tree the Maya placed at the centre of the world. Its trunk is grey and its cotton-like fibre is called kapok.","Una ceiba, el \xE1rbol que los mayas pusieron en el centro del mundo. De sus frutos sale una fibra parecida al algod\xF3n."],{p:3,d:60,k:"pochote kapok"}),Be("amate_am","nature",-5,-5,["Yellow amate","Amate amarillo"],["A fig tree with yellow bark, by the suspension bridge. Amate paper is made from the bark of trees like this one.","Una higuera de corteza amarilla, junto al puente colgante. El papel amate se hace con la corteza de \xE1rboles como este."],{p:3,d:42,k:"ficus petiolaris higuera fig"}),Be("amate","nature",-111,214,["Amate","Amate"],["A large fig tree by the river bend. Bats and birds eat its small green figs.","Una higuera grande en la curva del r\xEDo. Los murci\xE9lagos y las aves comen sus higos verdes."],{p:3,d:55,k:"ficus insipida higuera fig"}),Be("cuatecomate","nature",-216,-147,["Cuatecomate trees","Cuatecomates"],["Small trees in the car park. Their round, hard fruits grow straight from the trunk and are dried to make cups.","\xC1rboles bajos en el estacionamiento. Sus frutos redondos y duros salen del tronco y secos sirven de j\xEDcara."],{p:3,d:55,k:"crescentia alata jicara gourd"}),Be("palmas","nature",24,-96,["Royal palms","Palmas reales"],["Tall palms with smooth grey trunks. They stand all along the river.","Palmas altas de tronco gris y liso. Hay a todo lo largo del r\xEDo."],{p:2,d:60,k:"roystonea palmera"}),Be("iguana","nature",-68,-237,["Black iguanas","Iguanas negras"],["Black iguanas sun themselves on branches and walls along this stretch. They are native to Mexico and the law protects them.","Las iguanas negras toman el sol en ramas y muros de este tramo. Son propias de M\xE9xico y est\xE1n protegidas por la ley."],{a:1,p:3,d:55,k:"ctenosaura garrobo"}),Be("mapaches","nature",36,40,["Raccoons","Mapaches"],["Raccoons come out near the hotel and the restaurants. The park says they roam more from July to December. Leave no food out.","Los mapaches salen cerca del hotel y los restaurantes. El parque avisa que andan m\xE1s de julio a diciembre. No dejes comida a la vista."],{a:1,p:2,d:45,k:"procyon mapache"}),Be("martin","nature",-106,272,["Green kingfisher","Mart\xEDn pescador verde"],["A small green bird that dives for fish from low branches. Seen here in 2026.","Un ave verde y peque\xF1a que se clava por peces desde ramas bajas. Visto aqu\xED en 2026."],{a:1,p:2,d:45,k:"chloroceryle kingfisher ave bird"}),Be("cacique","nature",68,-90,["Yellow-winged caciques","Caciques mexicanos"],["Black and yellow birds with a long crest. They weave hanging nests as long as an arm.","Aves negras y amarillas con una cresta larga. Tejen nidos colgantes tan largos como un brazo."],{a:1,p:2,d:55,k:"cassiculus calandria ave bird"}),Be("chachalaca","nature",-69,-97,["Chachalacas","Chachalacas"],["Long-tailed brown birds that call in loud groups at dawn. This species lives only in western Mexico.","Aves caf\xE9s de cola larga que gritan en grupo al amanecer. Esta especie solo vive en el occidente de M\xE9xico."],{a:1,p:2,d:50,k:"ortalis ave bird"}),Be("zambullidor","nature",-4,-182,["Least grebe","Zambullidor menor"],["A tiny diving bird with a golden eye. It goes under and comes up somewhere else.","Un ave peque\xF1a de ojo dorado que se sumerge y sale en otro lado."],{a:1,p:2,d:45,k:"tachybaptus pato buzo ave bird"})];var nu={title:["Las Estacas","Las Estacas"],sub:["Tlaltizap\xE1n, Morelos, Mexico","Tlaltizap\xE1n, Morelos, M\xE9xico"],find:["Find a place","Buscar un lugar"],all:["All","Todo"],none:["No place with that name.","No hay un lugar con ese nombre."],air:["From the air","Desde el aire"],plan:["Plan","Plano"],walk:["Walk","Caminar"],float:["Float the river","Flotar el r\xEDo"],places:["Places","Lugares"],day:["Day","D\xEDa"],gold:["Late sun","Tarde"],night:["Night","Noche"],light:["Light","Luz"],labels:["Names","Nombres"],treesl:["Trees","\xC1rboles"],about:["About this map","Sobre este mapa"],close:["Close","Cerrar"],back:["Back","Volver"],north:["Turn north up","Girar al norte"],zin:["Zoom in","Acercar"],zout:["Zoom out","Alejar"],route:["Walk there from the tickets","C\xF3mo llegar desde la taquilla"],stand:["Stand here","Pararse aqu\xED"],swim:["Swim here","Nadar aqu\xED"],approx:["Approximate spot","Lugar aproximado"],off:["No marker on the park\u2019s own map","Sin marcador en el mapa del parque"],routeh:["Show the way from here","C\xF3mo llegar desde aqu\xED"],rideEnd:["The river leaves the park here.","Aqu\xED el r\xEDo sale del parque."],events:["Events","Eventos"],allev:["All events","Todos los eventos"],evnone:["Nothing announced right now.","No hay nada anunciado por ahora."],evmap:["Show it on the map","Ver en el mapa"],evsee:["Back to the map","Volver al mapa"],evtick:["Tickets","Boletos"],evinfo:["Details","Detalles"],evoff:["Leave","Salir"],min:["min on foot","min a pie"],clear:["Hide route","Quitar ruta"],stop:["Get out","Salir"],faster:["Faster","M\xE1s r\xE1pido"],slower:["Slower","M\xE1s lento"],dive:["Dive","Bucear"],up:["Come up","Subir"],hAir:["Drag to move. Right-drag to turn. Scroll to zoom.","Arrastra para moverte. Bot\xF3n derecho para girar. Rueda para acercar."],hAirT:["One finger moves the map. Two fingers turn, tilt and zoom.","Un dedo mueve el mapa. Con dos giras, inclinas y acercas."],hWalk:["W A S D to walk, Shift to run, drag to look. Walk into the river to swim.","W A S D para caminar, Shift para correr, arrastra para mirar. Entra al r\xEDo para nadar."],hWalkT:["Left thumb walks, right thumb looks. Walk into the river to swim.","Pulgar izquierdo camina, derecho mira. Entra al r\xEDo para nadar."],hSwim:["Look down and swim to dive.","Mira hacia abajo y nada para bucear."],hFloat:["The current carries you. Drag to look around.","La corriente te lleva. Arrastra para mirar."],load:["Loading the park","Cargando el parque"],slow:["Still loading. The map is about 9 MB.","Sigue cargando. El mapa pesa unos 9 MB."],nogl:["This browser cannot draw 3D maps. Try a current version of Safari, Chrome or Firefox.","Este navegador no puede dibujar mapas en 3D. Prueba con una versi\xF3n reciente de Safari, Chrome o Firefox."],fail:["The map did not finish loading. Check the connection and load it again.","El mapa no termin\xF3 de cargar. Revisa la conexi\xF3n y vuelve a cargarlo."],again:["Load again","Cargar otra vez"],lost:["The browser dropped the 3D picture.","El navegador perdi\xF3 la imagen 3D."],spring:["from the spring","desde el manantial"],off_site:["Official site and tickets","Sitio oficial y boletos"],guide0:["Events and how to organize one","Eventos y c\xF3mo organizar uno"],directions:["Directions by road","C\xF3mo llegar en auto"],hours:["Open every day, 8:00 to 18:00","Abierto todos los d\xEDas, 8:00 a 18:00"]},iu={en:'<h2>What is measured</h2><p>The river, ponds, pools, roads, paths and roofs are traced from the INEGI air photo, OpenStreetMap and satellite pictures from 2022 to 2026. Expect roofs and paths to be a few metres off. Most trees stand where the air photo shows a crown.</p><h2>What is a guess</h2><p>Building heights, wall colours and furniture follow photos. Tree species, tents, tables, cars and power poles are filled in, except about 20 trees that visitors recorded on iNaturalist. The ground level inside the park is an estimate, and so is the river bed between its deep pools. A 2026 study gives 8.5 m at Poza Azul and 6.4 m at the Borboll\xF3n. The park gives 3 m for Poza Chica.</p><p>Some places come only from the park\u2019s two illustrated maps, old plans or a single photo. Their cards say how far off they may be. The Jard\xEDn de la O is our best match and no map names it.</p><h2>What we could not find</h2><ul><li>The Zona de la Cruz, where the light walk has its bonfire. It is probably downstream.</li><li>The camping shop, which the park mentions once.</li><li>Buried pipes and cables, tanks, transformers, the solar panels and the wastewater plant. No public map shows them.</li></ul><p>Two zip lines and some swings are on older maps only, so they are not drawn.</p><h2>Events</h2><p>Dates come from the park and the organizers, read on 28 December 2026. Bahidor\xE1 is set out as it was in February 2026, because the 2027 map is not out yet. Stages, camps and stalls are traced from its published maps and can be 20 m off.</p><h2>Prices and hours</h2><p>In Mexican pesos, as published in December 2026. Check them before you go.</p><h2>Sources</h2><p>INEGI, digital orthophoto, recoloured, and topographic map 1:50,000, sheet E14A69. \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors (ODbL). Copernicus DEM GLO-30, \xA9 DLR e.V. and Airbus Defence and Space GmbH, provided under Copernicus by the European Union and ESA. Esri World Imagery and its image providers, used only to trace what changed by 2026. <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 and 2017, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, cropped and recoloured here). Names, prices and events: <a href="https://lasestacas.com" target="_blank" rel="noopener">lasestacas.com</a>, <a href="https://bahidora.com" target="_blank" rel="noopener">bahidora.com</a>, <a href="https://www.triestacas.mx" target="_blank" rel="noopener">triestacas.mx</a>, <a href="https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719" target="_blank" rel="noopener">bodas.com.mx</a>. River flow and weather: CONAGUA. River depths: <a href="https://www.frontiersin.org/journals/fish-science/articles/10.3389/frish.2026.1952670/full" target="_blank" rel="noopener">Frontiers in Fish Science</a>, 2026. Animals and trees: observations by visitors on <a href="https://www.inaturalist.org" target="_blank" rel="noopener">iNaturalist</a>. This is an independent map. The park did not make it or check it. <a href="licenses.txt" target="_blank">Software and font licences</a>.</p>',es:'<h2>Lo que est\xE1 medido</h2><p>El r\xEDo, los estanques, las albercas, los caminos y los techos se trazaron con la ortofoto del INEGI, OpenStreetMap e im\xE1genes de sat\xE9lite de 2022 a 2026. Los techos y caminos pueden estar movidos unos metros. La mayor\xEDa de los \xE1rboles est\xE1 donde la foto a\xE9rea muestra una copa.</p><h2>Lo que es aproximado</h2><p>La altura de los edificios, los colores y los muebles siguen fotos. Las especies de \xE1rboles, las tiendas, las mesas, los autos y los postes de luz son de relleno, salvo unos 20 \xE1rboles que los visitantes registraron en iNaturalist. El nivel del suelo es estimado, igual que el fondo del r\xEDo entre sus pozas. Un estudio de 2026 da 8.5 m en Poza Azul y 6.4 m en el Borboll\xF3n. El parque da 3 m para Poza Chica.</p><p>Algunos lugares salen solo de los dos mapas ilustrados del parque, de planos antiguos o de una sola foto. Su ficha dice cu\xE1nto pueden estar movidos. El Jard\xEDn de la O es nuestra mejor suposici\xF3n y ning\xFAn mapa lo nombra.</p><h2>Lo que no encontramos</h2><ul><li>La Zona de la Cruz, donde el recorrido de luces tiene su fogata. Es probable que est\xE9 r\xEDo abajo.</li><li>La tienda de campamento, que el parque menciona una vez.</li><li>Tuber\xEDas y cables enterrados, tanques, transformadores, los paneles solares y la planta de tratamiento. Ning\xFAn mapa p\xFAblico los muestra.</li></ul><p>Dos tirolesas y algunos columpios solo est\xE1n en mapas anteriores, as\xED que no se dibujaron.</p><h2>Eventos</h2><p>Las fechas son del parque y de los organizadores, le\xEDdas el 28 de diciembre de 2026. Bahidor\xE1 aparece como en febrero de 2026, porque el mapa de 2027 a\xFAn no sale. Los escenarios, campamentos y puestos se trazaron con sus mapas publicados y pueden estar movidos 20 m.</p><h2>Precios y horarios</h2><p>En pesos mexicanos, publicados en diciembre de 2026. Conf\xEDrmalos antes de ir.</p><h2>Fuentes</h2><p>INEGI, ortofoto digital, con el color ajustado, y carta topogr\xE1fica 1:50,000, hoja E14A69. \xA9 Colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL). Copernicus DEM GLO-30, \xA9 DLR e.V. y Airbus Defence and Space GmbH, provisto por la Uni\xF3n Europea y la ESA. Esri World Imagery y sus proveedores de im\xE1genes, usado solo para trazar lo que cambi\xF3 hasta 2026. <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> de EOX IT Services GmbH (contiene datos Copernicus Sentinel modificados de 2016 y 2017, <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, aqu\xED recortados y con el color ajustado). Nombres, precios y eventos: <a href="https://lasestacas.com" target="_blank" rel="noopener">lasestacas.com</a>, <a href="https://bahidora.com" target="_blank" rel="noopener">bahidora.com</a>, <a href="https://www.triestacas.mx" target="_blank" rel="noopener">triestacas.mx</a>, <a href="https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719" target="_blank" rel="noopener">bodas.com.mx</a>. Caudal del r\xEDo y clima: CONAGUA. Profundidad del r\xEDo: <a href="https://www.frontiersin.org/journals/fish-science/articles/10.3389/frish.2026.1952670/full" target="_blank" rel="noopener">Frontiers in Fish Science</a>, 2026. Animales y \xE1rboles: observaciones de visitantes en <a href="https://www.inaturalist.org" target="_blank" rel="noopener">iNaturalist</a>. Este mapa es independiente. El parque no lo hizo ni lo revis\xF3. <a href="licenses.txt" target="_blank">Licencias de programas y tipograf\xEDas</a>.</p>'};var su=[{p:["A walk through the lit gardens after the park closes, with workshops, a concert around a bonfire and a night market.","Un recorrido por los jardines iluminados despu\xE9s del cierre del parque, con talleres, un concierto alrededor de una fogata y un mercado nocturno."]},{dl:[[["Ticket","Boleto"],["300 pesos, or 200 under 1.25 m tall. You need a day pass too. Included if you sleep in the park.","$300, o $200 si mides menos de 1.25 m. Tambi\xE9n necesitas entrada al parque. Incluido si te hospedas en el parque."]],[["Workshops","Talleres"],["18:00 to 20:30 in the Jard\xEDn de las Hamacas: wooden ornaments, scented candles and paper lanterns. Places are limited.","18:00 a 20:30 en el Jard\xEDn de las Hamacas: adornos de madera, velas arom\xE1ticas y faroles de papel. Cupo limitado."]],[["Concert","Concierto"],["20:00 to 22:00 at the Zona de la Cruz, acoustic, with a big bonfire.","20:00 a 22:00 en la Zona de la Cruz, ac\xFAstico, con una gran fogata."]],[["Market","Mercado"],["Grilled food, waffles, hot punch and mulled wine in the Jard\xEDn de la O, paid separately.","Parrilla, waffles, ponche y vino caliente en el Jard\xEDn de la O, con costo aparte."]],[["Lights","Luces"],["Tunnels of lit palms, the suspension bridge, and a Tunnel of Wishes.","T\xFAneles de palmas iluminadas, el puente colgante y un T\xFAnel de los Deseos."]]]},{p:["No walk on 24 or 31 December. No food or drink from outside. Bring a jacket.","No hay recorrido el 24 ni el 31 de diciembre. No se permiten alimentos ni bebidas de fuera. Trae chamarra."]},{src:["From lasestacas.com, December 2026. Buy online or at the M\xF3dulo Cashless, 9:00 to 17:00.","De lasestacas.com, diciembre de 2026. Compra en l\xEDnea o en el M\xF3dulo Cashless, de 9:00 a 17:00."]}],au=[{p:["A race in the river, alone or as a relay. You swim up against the current and come back down with it.","Una carrera en el r\xEDo, individual o por relevos. Se nada contra la corriente y se regresa con ella."]},{dl:[[["3 km"],["Two laps up and one down. Relays of 2 or 3.","Dos vueltas a contracorriente y una a favor. Relevos de 2 o 3."]],[["5 km"],["Three laps up and two down. Relays of 2 to 5. Not for under 12s.","Tres vueltas a contracorriente y dos a favor. Relevos de 2 a 5. No para menores de 12 a\xF1os."]],[["Price","Precio"],["1,070 pesos a person, relays too. Sign up by 4 January at 23:59. Includes a cap, a medal, drinking water and timing.","$1,070 por persona, tambi\xE9n en relevos. Inscripci\xF3n hasta el 4 de enero a las 23:59. Incluye gorra, medalla, agua para beber y cronometraje."]],[["Morning","La ma\xF1ana"],["Gate 6:00. Check in 6:00 to 7:30. Briefing 7:45. First start 8:00. Out of the water by 10:30.","Entrada 6:00. Registro de 6:00 a 7:30. Junta previa 7:45. Primera salida 8:00. Fuera del agua a las 10:30."]],[["Friends and family","Acompa\xF1antes"],["Up to 3 people at 468 pesos, or 296 under 1.25 m tall. Online only, not at the gate.","Hasta 3 personas a $468, o $296 si miden menos de 1.25 m. Solo en l\xEDnea, no en taquilla."]],[["Discounts","Descuentos"],["30% off camping the night before, for the swimmer. Half price park entry on training days before the race, except around Easter. Show your race ticket and ID.","30% en camping la noche anterior, para quien compite. Mitad de precio en la entrada para entrenar antes de la carrera, salvo en Semana Santa y Pascua. Muestra tu boleto de la carrera y tu identificaci\xF3n."]]]},{src:["From lasestacas.com, December 2026. The park does not publish where a lap begins and ends. The line on the map is our estimate of one lap, about 1 km.","De lasestacas.com, diciembre de 2026. El parque no publica d\xF3nde empieza y termina cada vuelta. La l\xEDnea en el mapa es nuestro c\xE1lculo de una vuelta, cerca de 1 km."]}],po=[{p:["Three days of music and art by the river. For people aged 18 and over, with official ID. The festival counts it as its 15th. Only experienced swimmers may go in the water.","Tres d\xEDas de m\xFAsica y arte junto al r\xEDo. Para mayores de 18 a\xF1os con identificaci\xF3n oficial. El festival la cuenta como la edici\xF3n 15. Solo pueden entrar al agua nadadores con experiencia."]},{h:["When you can enter","Horario de entrada"]},{dl:[[["Fri 12 Feb","Vie 12 feb"],["16:00 to 00:00. Music from 18:00.","16:00 a 00:00. M\xFAsica desde las 18:00."]],[["Sat 13 Feb","S\xE1b 13 feb"],["11:00 to 00:00.","11:00 a 00:00."]],[["Sun 14 Feb","Dom 14 feb"],["11:00 to 19:00.","11:00 a 19:00."]],[["3 days, sleeping inside","3 d\xEDas, con camping u hospedaje"],["From Friday 14:00. Out by Monday 10:00.","Desde el viernes a las 14:00. Salida el lunes a las 10:00."]],[["2 days, sleeping inside","2 d\xEDas, con camping u hospedaje"],["From Saturday 11:00. Out by Monday 10:00.","Desde el s\xE1bado a las 11:00. Salida el lunes a las 10:00."]]]},{more:["Who plays","Qui\xE9n toca"],in:[{dl:[[["Friday","Viernes"],["Dekmantel Soundsystem, Marcel Dettmann, Moxie b2b Jennifer Loveless, Octave One, Soul of Hex. Nyege Nyege with Arsenal Mikebe, ASNA, DJ Travella, Kampire and Sandunga.","Dekmantel Soundsystem, Marcel Dettmann, Moxie b2b Jennifer Loveless, Octave One, Soul of Hex. Nyege Nyege con Arsenal Mikebe, ASNA, DJ Travella, Kampire y Sandunga."]],[["Saturday, Sonorama","S\xE1bado, Sonorama"],"Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL, Fuensanta."],[["Saturday, El Cubo","S\xE1bado, El Cubo"],"Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S, Paurro."],[["Saturday, La Estaci\xF3n","S\xE1bado, La Estaci\xF3n"],"BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math, Orestes G\xF3mez."],[["Saturday, vinyl","S\xE1bado, vinilo"],["Coco Mar\xEDa and Siesta Records.","Coco Mar\xEDa y Siesta Records."]],[["Sunday","Domingo"],["Ricardo Villalobos closes. Francesco Del Garda, Acid Pauli, Flavien Berger, Channel One Sound System, Musas Sonideras, Lara Fein, Muallem, Se\xF1or Frog b2b MNTY, Victor.","Cierra Ricardo Villalobos. Francesco Del Garda, Acid Pauli, Flavien Berger, Channel One Sound System, Musas Sonideras, Lara Fein, Muallem, Se\xF1or Frog b2b MNTY, Victor."]]]},{p:["Set times are not out yet.","Los horarios a\xFAn no se publican."]}]},{more:["Tickets","Boletos"],in:[{dl:[[["3 days","3 d\xEDas"],["3,290 pesos","$3,290"]],[["2 days, Sat and Sun","2 d\xEDas, s\xE1b y dom"],["2,590 pesos","$2,590"]],[["Backstage, 3 or 2 days","Backstage, 3 o 2 d\xEDas"],["6,490 or 5,790 pesos","$6,490 o $5,790"]],[["3 days and Camp \xD3nix","3 d\xEDas y Camp \xD3nix"],["4,590 pesos","$4,590"]],[["3 days and Camp Zafiro","3 d\xEDas y Camp Zafiro"],["5,590 pesos","$5,590"]]]},{p:["You can enter and leave once a day. With a tent or a bed inside, once for the whole stay. The general ticket goes up in stages.","Puedes entrar y salir una vez al d\xEDa. Con camping u hospedaje, una vez en toda la estancia. El boleto general sube por etapas."]}]},{more:["Where to sleep","D\xF3nde dormir"],in:[{p:["You also need a festival ticket. \xD3nix and Zafiro are sold with one, for a little less.","Tambi\xE9n necesitas el boleto del festival. \xD3nix y Zafiro se venden junto con \xE9l, por un poco menos."]},{dl:[[["Camp Zafiro"],["2,490 pesos a person, with your own tent. In the middle of the park, with showers and a pool.","$2,490 por persona, con tu propia tienda. En el centro del parque, con regaderas y alberca."]],[["Camp \xD3nix"],["1,490 pesos a person, then 1,690 when the first batch sells out, with your own tent. Next door in Santa Isabel, with its own pools and spring.","$1,490 por persona, y $1,690 al agotarse la primera etapa, con tu propia tienda. Al lado, en Santa Isabel, con albercas y manantial propios."]],[["Team Camp"],["1,990 pesos a person for groups of 10 to 25, with your own tents, a lounge and a campfire.","$1,990 por persona para grupos de 10 a 25, con sus propias tiendas, sala y fogata."]],[["Amatista"],["Furnished tents. 19,900 pesos for 2 people, 29,900 for 4, for the whole stay.","Tiendas amuebladas. $19,900 para 2 personas, $29,900 para 4, toda la estancia."]],[["Nehir\xE1"],["The park\u2019s glamping. Sold out in October.","El glamping del parque. Se agot\xF3 en octubre."]],[["Hacienda Cocoyoc"],["Hotel 29 km away. From 9,990 pesos a room for 2 people and 2 nights, with a shuttle every 30 minutes. The festival\u2019s terms let hotel guests in and out only once, so ask before you book.","Hotel a 29 km. Desde $9,990 el cuarto para 2 personas y 2 noches, con transporte cada 30 minutos. Los t\xE9rminos del festival solo permiten una entrada y una salida a quien duerme en el hotel, as\xED que pregunta antes de reservar."]]]}]},{more:["Getting there","C\xF3mo llegar"],in:[{dl:[[["Festival bus","Autob\xFAs del festival"],["990 pesos return, from Mariano Escobedo 726 in Mexico City. Friday 13:00 to 16:00, Saturday 10:00 to 12:00. Back on Sunday at 1:00, 3:30, 6:00, 14:00 and 22:00, and Monday at 1:00 and 10:00. The terms say the pick-up point will be announced, so check it before you go.","$990 redondo, desde Mariano Escobedo 726 en la Ciudad de M\xE9xico. Viernes de 13:00 a 16:00, s\xE1bado de 10:00 a 12:00. Regreso el domingo a la 1:00, 3:30, 6:00, 14:00 y 22:00, y el lunes a la 1:00 y 10:00. Los t\xE9rminos dicen que el punto de salida se anunciar\xE1, as\xED que conf\xEDrmalo antes de ir."]],[["Car","Auto"],["Parking is 500 pesos a day, or 700 for the whole stay with a camping or glamping ticket. A car that leaves cannot come back on the same pass.","Estacionamiento a $500 por d\xEDa, o $700 toda la estancia con boleto de camping o glamping. Si el auto sale, no puede volver a entrar con el mismo pase."]]]}]},{more:["What to bring","Qu\xE9 llevar"],in:[{ul:[["Official ID and your tickets saved on the phone","Identificaci\xF3n oficial y los boletos guardados en el tel\xE9fono"],["An empty bottle that is not glass, for the free drinking water","Una botella vac\xEDa que no sea de vidrio, para el agua potable gratis"],["Swimsuit, quick-dry towel, eco-friendly sunscreen and repellent","Traje de ba\xF1o, toalla de secado r\xE1pido, bloqueador y repelente ecol\xF3gicos"],["Something warm. Days are hot and the early morning is very cold","Algo abrigador. De d\xEDa hace calor y la madrugada es muy fr\xEDa"],["Some cash. There is one cash machine","Algo de efectivo. Hay un solo cajero"],["The prescription for any medicine","La receta de tus medicinas"]]},{p:["Not allowed: food and drink, glass, aerosols, chairs, pets, drones, semi-professional cameras, glitter, flames or weapons. Tents only with a camping ticket.","No se permite: comida ni bebida, vidrio, aerosoles, sillas, mascotas, drones, c\xE1maras semiprofesionales, diamantina, fuego ni armas. Tiendas solo con boleto de camping."]}]},{more:["River and safety","R\xEDo y seguridad"],in:[{ul:[["The water is for experienced swimmers only. Stay out of the river from 18:00 to 8:30. Nobody swims after alcohol or drugs.","El agua es solo para nadadores con experiencia. No se entra al r\xEDo de 18:00 a 8:30. Nadie nada despu\xE9s de tomar alcohol o drogas."],["Do what the lifeguards say. Medical posts and ambulances work day and night.","Sigue las indicaciones de los guardavidas. Los puestos m\xE9dicos y las ambulancias trabajan d\xEDa y noche."],["Report harassment to any guard, staff member or information point.","Si hay acoso, avisa a cualquier guardia, persona del equipo o punto de informaci\xF3n."],["Most of the ground is flat. Wheelchairs and crutches are welcome.","Casi todo el terreno es plano. Se puede entrar con silla de ruedas y muletas."]]}]},{src:["From bahidora.com, November and December 2026. Prices as the magazine Yaconic saw them on 22 December. Check them before you pay.","De bahidora.com, noviembre y diciembre de 2026. Precios vistos por la revista Yaconic el 22 de diciembre. Conf\xEDrmalos antes de pagar."]}],ru=[{p:["Dinner, bonfires and a DJ in a garden of the park. The theme this year is Alice in Wonderland. Only for people who sleep in the park that night.","Cena, fogatas y DJ en un jard\xEDn del parque. El tema de este a\xF1o es Alicia en el Pa\xEDs de las Maravillas. Solo para hu\xE9spedes de esa noche."]},{dl:[[["Price","Precio"],["2,300 pesos, or 1,999 under 1.25 m tall. The bed and the park entry are separate. Under 90 cm free, without a meal.","$2,300, o $1,999 si mides menos de 1.25 m. El hospedaje y la entrada al parque se pagan aparte. Menos de 90 cm gratis, sin cena."]],[["19:30"],["Welcome and tables. Tables seat 10 to 12 and are shared.","Bienvenida y mesas. Las mesas son compartidas, de 10 a 12 personas."]],[["20:00"],["Buffet dinner until 22:00.","Cena buffet hasta las 22:00."]],[["22:00"],["Bonfires until 2:00.","Fogatas hasta las 2:00."]],[["23:00"],["Quema del A\xF1o Viejo, the burning of the old year.","Quema del A\xF1o Viejo."]],[["00:00"],["Toast, then the DJ until 2:00.","Brindis y DJ hasta las 2:00."]]]},{p:["Dress is formal with a touch of fantasy. No corkage fee for wine you bring. Soft drinks from outside are not allowed, and the park bans glass, so ask how to bring the bottles. Dinner is outdoors, so bring something warm. Write to ventas@lasestacas.com early about allergies, children\u2019s meals or sitting together.","Vestimenta formal con un toque de fantas\xEDa. Descorche sin costo. No se permiten bebidas sin alcohol de fuera y el parque proh\xEDbe el vidrio, as\xED que pregunta c\xF3mo llevar las botellas. La cena es al aire libre, trae algo abrigador. Escribe con tiempo a ventas@lasestacas.com por alergias, men\xFA infantil o para sentarse juntos."]},{src:["From lasestacas.com, 28 December 2026. The park does not say which garden.","De lasestacas.com, 28 de diciembre de 2026. El parque no dice en cu\xE1l jard\xEDn."]}],ou=[{p:["Swim in the river, ride the park road, run on the grass. All places are sold.","Nado en el r\xEDo, bicicleta en la carretera del parque y carrera en el pasto. Ya no hay lugares."]},{dl:[[["Sat 23 Jan","S\xE1b 23 ene"],["Super sprint, sprint, sprint relays and the first half of the duo. First start 7:30.","S\xFAper sprint, sprint, relevos sprint y la primera mitad del d\xFAo. Primera salida 7:30."]],[["Sun 24 Jan","Dom 24 ene"],["Olympic, relays, the second half of the duo and the duathlon. First start 7:30.","Ol\xEDmpico, relevos, la segunda mitad del d\xFAo y el duatl\xF3n. Primera salida 7:30."]],[["Swim","Nado"],["Super sprint 345 m, down from Poza Chica. Sprint 750 m, down from the Borboll\xF3n. Olympic 1.4 km: from Poza Chica up to the Borboll\xF3n, down past the second footbridge, around the buoys and back up. Everyone gets out beside the football pitch.","S\xFAper sprint 345 m, r\xEDo abajo desde Poza Chica. Sprint 750 m, r\xEDo abajo desde el Borboll\xF3n. Ol\xEDmpico 1.4 km: de Poza Chica sube al Borboll\xF3n, baja hasta pasar el segundo puente, da vuelta en las boyas y regresa r\xEDo arriba. Todos salen junto a la cancha de f\xFAtbol."]],[["Bringing your bike in","Ingreso de bicicletas"],["Saturday races: Friday 18:00 to 20:00, or Saturday 5:45 to 7:15. Olympic and duathlon: Saturday 18:00 to 20:00, or Sunday 5:45 to 7:15.","Carreras del s\xE1bado: viernes de 18:00 a 20:00 o s\xE1bado de 5:45 a 7:15. Ol\xEDmpico y duatl\xF3n: s\xE1bado de 18:00 a 20:00 o domingo de 5:45 a 7:15."]],[["Race kit","Kit"],["In Mexico City, at Deportes Mart\xED Eureka, 13:00 to 19:00. The site gives two dates, Wed 20 Jan and Thu 21 Jan, so ask first.","En la Ciudad de M\xE9xico, en Deportes Mart\xED Eureka, de 13:00 a 19:00. El sitio da dos fechas, mi\xE9 20 ene y jue 21 ene, as\xED que pregunta antes."]],[["Body marking","Marcaje"],["5:30 to 7:00, beside the ticket office. You need it before you go in.","De 5:30 a 7:00, junto a la taquilla. Es obligatorio antes de entrar."]],[["Road","Carretera"],["The road past the gate closes at 6:30. After that, come in through Ticum\xE1n.","La carretera frente a la entrada cierra a las 6:30. Despu\xE9s se llega solo por Ticum\xE1n."]]]},{go:["borbollon","chica","futbol"]},{links:[["https://www.triestacas.mx/copia-de-rutas-2",["Official routes","Rutas oficiales"]]]},{src:["From triestacas.mx, December 2026. Spots were read off the 2027 course maps and can be 10 to 30 m off.","De triestacas.mx, diciembre de 2026. Los lugares se leyeron de los planos de 2027 y pueden variar de 10 a 30 m."]}],Ts=["Hours and price are not out yet.","A\xFAn no hay horario ni precio."],lu=(i,e)=>[{p:["A swim in the river after dark, with a light stick on each swimmer. "+i,"Nado en el r\xEDo de noche, con una luz en cada nadador. "+e]},{p:["In September 2026 it was 1, 2 or 4 km with the current. It started at 18:30, cost 1,110 to 1,330 pesos and included a night of camping and a bonfire.","En septiembre de 2026 fue de 1, 2 o 4 km a favor de la corriente. Empez\xF3 a las 18:30, cost\xF3 de $1,110 a $1,330 e incluy\xF3 una noche de camping y fogata."]},{p:["There is no moon that evening. Hours and price are not out yet.","Esa noche no hay luna. A\xFAn no hay horario ni precio."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],cu=lu("Distances: 1, 2 and 4 km.","Distancias: 1, 2 y 4 km."),hu=lu("The park\u2019s list says 1 km and 750 m in the title and 1, 2 or 4 km in the text, so ask before you sign up.","La lista del parque dice 1 km y 750 m en el t\xEDtulo, y 1, 2 o 4 km en el texto. Pregunta antes de inscribirte."),uu=[{p:["Three days of open water training for 18 swimmers, with and against the current, and a swim to the Borboll\xF3n. Run by the swim school Stop Excuses.","Tres d\xEDas de entrenamiento en aguas abiertas para 18 personas, a favor y contra la corriente, y un nado al Borboll\xF3n. Lo organiza la escuela Stop Excuses."]},{dl:[[["Price","Precio"],["1,700 pesos. Travel, food and your bed in the park are separate.","$1,700. El transporte, la comida y el hospedaje en el parque se pagan aparte."]],[["Bed","Hospedaje"],["You have to sleep in the park, because sessions start before it opens. The bed or tent price covers park entry.","Es obligatorio dormir en el parque, porque las sesiones empiezan antes de que abra. El hospedaje ya incluye la entrada."]],[["Level","Nivel"],["For people who swim crawl and breaststroke and can do 500 m to 1 km in a pool without stopping.","Para quien nada crol y pecho y puede hacer de 500 m a 1 km seguidos en alberca."]]]},{src:["From stopexcuses.com.mx, December 2026. The page gives no year. The weekdays match 2027.","De stopexcuses.com.mx, diciembre de 2026. La p\xE1gina no dice el a\xF1o. Los d\xEDas de la semana coinciden con 2027."]}],zl=[{p:["1 km against the current, or 750 m with it. "+Ts[0]+" In 2026 the gate opened at 6:00, the first start was at 8:00 and it cost 915 to 1,070 pesos.","1 km contra la corriente o 750 m a favor. "+Ts[1]+" En 2026 la entrada abri\xF3 a las 6:00, la primera salida fue a las 8:00 y cost\xF3 de $915 a $1,070."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],du=[{p:["3 or 5 km in the river, alone or as a relay, like the race in January. "+Ts[0]+" In 2026 the gate opened at 6:00, the first start was at 8:00 and it cost 915 to 1,070 pesos.","3 o 5 km en el r\xEDo, individual o por relevos, como la carrera de enero. "+Ts[1]+" En 2026 la entrada abri\xF3 a las 6:00, la primera salida fue a las 8:00 y cost\xF3 de $915 a $1,070."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],Vl=[{p:["Swim 1 km in the river, then run 5 km. Alone or as a relay. "+Ts[0]+" In November 2026 the gate opened at 6:00 and the first start was at 8:00.","Nado de 1 km en el r\xEDo y carrera de 5 km. Individual o por relevos. "+Ts[1]+" En noviembre de 2026 la entrada abri\xF3 a las 6:00 y la primera salida fue a las 8:00."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],fu=[{more:["Massage and temazcal","Masaje y temazcal"],in:[{dl:[[["Massage","Masaje"],["990 pesos for 30 minutes","$990 por 30 minutos"]],[["Temazcal","Temazcal"],["990 pesos for about 50 minutes, in groups of 5 to 18","$990 por unos 50 minutos, en grupos de 5 a 18"]]]},{p:["Book both ahead. The hour is on your QR ticket. Where the tents will be is not out yet.","Se reservan antes. La hora viene en tu boleto QR. A\xFAn no se publica d\xF3nde estar\xE1n."]}]},{more:["Weather and light","Clima y luz"],in:[{p:["Days reach 32 to 34\xA0\xB0C and nights drop to about 12\xA0\xB0C. Of 13 editions, only 2024 had rain. The sun goes behind the hills at about 18:10 and sets at 18:36. A half moon sets around midnight on Friday and at 1:00 after Saturday.","De d\xEDa hace de 32 a 34\xA0\xB0C y de noche baja a unos 12\xA0\xB0C. De 13 ediciones, solo la de 2024 tuvo lluvia. El sol se esconde tras los cerros cerca de las 18:10 y se pone a las 18:36. La media luna se mete cerca de medianoche el viernes y a la 1:00 despu\xE9s del s\xE1bado."]}]},{more:["Past years","A\xF1os anteriores"],in:[{dl:[[["2026"],"Four Tet, Kings of Convenience, Paloma Morphy, BB Trickz"],[["2025"],"Jeff Mills, Ca7riel y Paco Amoroso, Kaytranada, Floating Points"],[["2024"],"Africa Express con Damon Albarn, Bonobo, Fatoumata Diawara, Flying Lotus"],[["2023"],"Little Dragon, Kokoroko, Hiatus Kaiyote"],[["2022"],"James Blake, Kings of Convenience, Koffee, Moodymann"],[["2020"],"Erykah Badu, Sister Nancy, Masters At Work"],[["2019"],"Blood Orange, Roosevelt, Honey Dijon"],[["2018"],"Kamasi Washington, Ariel Pink, Mount Kimbie"],[["2017"],"Mac Miller, Kali Uchis, Mad Professor"],[["2016"],"BadBadNotGood, Rhye, The Internet"],[["2015"],"De La Soul, Modeselektor"],[["2014"],"Kaytranada, Tokimonsta, Bomba Est\xE9reo"],[["2013"],"CocoRosie, Gold Panda"]]}]}],pu=[{h:["The name","El nombre"]},{p:["Estacas are stakes. People drove them into the river bank to raise the water and send it to the fields.","Las estacas se clavaban en la orilla del r\xEDo para subir el agua y llevarla a los campos."]},{h:["1941"]},{p:["This was the orchard of the hacienda of Temilpa. Julio Calder\xF3n Fuentes bought it around 1940 and opened it to bathers in 1941. His family still runs it, now in the fourth generation.","Aqu\xED estaba la huerta de la hacienda de Temilpa. Julio Calder\xF3n Fuentes la compr\xF3 cerca de 1940 y la abri\xF3 a los ba\xF1istas en 1941. Su familia la maneja todav\xEDa, ya en la cuarta generaci\xF3n."]},{h:["Tarzan at Poza Azul","Tarz\xE1n en Poza Azul"]},{p:["The NBC series Tarzan filmed here between 1966 and 1968. In one episode, shown on 12 January 1968, Diana Ross and The Supremes play three nuns. The series Sheena, Queen of the Jungle had filmed here ten years before.","La serie Tarz\xE1n de la NBC film\xF3 aqu\xED entre 1966 y 1968. En un episodio del 12 de enero de 1968, Diana Ross y The Supremes hacen de tres monjas. Diez a\xF1os antes se film\xF3 aqu\xED la serie Sheena, reina de la selva."]},{go:["pozaazul"]},{h:["An Olympic champion","Un campe\xF3n ol\xEDmpico"]},{p:["Felipe \u201CEl Tibio\u201D Mu\xF1oz trained in this river before he won gold in Mexico City in 1968, according to El Universal.","Felipe \u201CEl Tibio\u201D Mu\xF1oz entren\xF3 en este r\xEDo antes de ganar el oro en M\xE9xico 1968, seg\xFAn El Universal."]},{h:["Swimming up the river","Nadar contra la corriente"]},{p:["The Marat\xF3n Contracorriente has crossed the park each February for more than 20 years. Swimmers climb about 1 km to the Borboll\xF3n. The record reported in 2018 was 9 minutes 8 seconds.","El Marat\xF3n Contracorriente cruza el parque cada febrero desde hace m\xE1s de 20 a\xF1os. Se sube cerca de 1 km hasta el Borboll\xF3n. El r\xE9cord que se public\xF3 en 2018 fue de 9 minutos 8 segundos."]},{go:["borbollon"]},{h:["Protected since 1998","Protegida desde 1998"]},{p:["The state made the hills and springs a nature reserve of 652 hectares. The park is 24 of them.","El estado declar\xF3 reserva natural 652 hect\xE1reas de cerros y manantiales. El parque ocupa 24."]},{src:["From M\xE9xico Desconocido, El Financiero, Diario de Morelos, El Universal and the state decree.","De M\xE9xico Desconocido, El Financiero, Diario de Morelos, El Universal y el decreto estatal."]}];var bt=(i,e,t,n,s,a={})=>({id:i,c:"event",x:e,z:t,en:{n:n[0],t:s?s[0]:""},es:{n:n[1]||n[0],t:s?s[1]:""},a:1,p:3,d:70,...a}),Og=[[-16,136],[-6,166],[20,196],[60,206],[84,196],[84,169],[102,152],[90,96],[80,74],[30,74],[16,80],[-4,102]],kg=[[20,262],[4,256],[8,274],[41,281],[78,324],[104,300],[112,262],[86,232],[46,244]],Bg=[[84,338],[72,384],[68,414],[98,411],[110,418],[236,379],[222,330],[150,340],[112,322]],zg=[[-212,60],[-192,84],[-164,84],[-78,-6],[-72,-22],[-96,-60],[-112,-55],[-154,-54],[-194,-44],[-202,-44],[-210,-20],[-201,48]],Vg=[[-168,-232],[-112,-222],[-98,-224],[-96,-238],[-120,-288],[-126,-300],[-160,-292]],Gg=[[-164,-372],[-162,-452],[-184,-452],[-200,-452],[-206,-430],[-214,-420],[-208,-409],[-214,-392],[-206,-372]],mu={stages:[{id:"sonorama",x:-441,z:305,w:20,d:11,h:9,r:-139,big:1,hue:0,foh:26},{id:"cubo",x:-303,z:337,w:12,d:10,h:7,r:180,kind:"cube",hue:3},{id:"estacion",x:-197,z:188,w:10,d:6,h:4.2,r:-156,hue:2},{id:"madriguera",x:-345,z:102,w:11,d:8,h:5,r:-37,kind:"den",hue:4},{id:"paradisio",x:-93,z:162,w:6,d:4,h:3,r:-90,hue:1},{id:"medula",x:34,z:315,w:7,d:5,h:3.2,r:120,hue:3}],camps:[{id:"zafiro",p:Og,r:-15,gap:5.4,max:260},{id:"zafiro2",p:kg,r:-20,gap:5.4,max:170},{id:"campa",p:Bg,r:-16,gap:5.4,max:330},{id:"amatista",p:zg,r:4,gap:8.4,max:130,bell:1},{id:"teamcamp",p:Vg,r:14,gap:5.6,max:70},{id:"onix",p:Gg,r:4,gap:5.4,max:120}],cars:[{id:"autos",p:[[-388,-22],[-380,44],[-330,48],[-236,38],[-232,8],[-238,-40],[-310,-34]],r:-6,max:560},{id:"autos2",p:[[-392,-108],[-347,-108],[-347,-58],[-386,-52]],r:-6,max:90},{id:"autos3",p:[[-329,-108],[-244,-108],[-262,-78],[-329,-58]],r:-6,max:130}],gates:[{x:-139,z:-146,r:20,w:8,hue:0},{x:-268,z:-274,r:38,w:8,hue:2}],fires:[{x:-421,z:249},{x:-317,z:297},{x:-184,z:122},{x:-107,z:-22},{x:-175,z:-275}],stalls:[{x:-440,z:222,r:0,n:6,hue:1},{x:-303,z:266,r:0,n:5,hue:3},{x:-150,z:176,r:80,n:7,hue:2},{x:-104,z:122,r:60,n:3,hue:0},{x:-196,z:-38,r:0,n:4,hue:4},{x:-146,z:88,r:70,n:5,hue:3},{x:4,z:10,r:30,n:3,hue:1},{x:-279,z:296,r:90,n:2,hue:4},{x:-358,z:68,r:10,n:2,hue:2}],cabins:[{x:-410,z:216,r:0,n:9},{x:-384,z:350,r:180,n:9},{x:-336,z:300,r:90,n:8},{x:-372,z:70,r:0,n:4},{x:-213,z:94,r:90,n:9},{x:-146,z:243,r:60,n:5},{x:-158,z:-54,r:0,n:8},{x:-107,z:-58,r:0,n:4},{x:209,z:330,r:-75,n:8},{x:-190,z:-392,r:90,n:6},{x:-204,z:-250,r:0,n:5}],aid:[{x:-426,z:228,r:0},{x:-292,z:252,r:0},{x:-206,z:58,r:90},{x:-154,z:124,r:80},{x:96,z:203,r:0},{x:87,z:-41,r:-60},{x:-145,z:-344,r:0}],paths:[{w:4,p:[[-139,-140],[-122,-112],[-104,-86],[-90,-50],[-76,-14],[-92,16],[-122,52],[-146,82],[-158,122],[-164,164],[-168,196]]},{w:5,p:[[-160,128],[-196,112],[-240,94],[-290,92],[-336,92]]},{w:5,p:[[-338,112],[-346,140],[-346,196],[-330,238],[-312,272]]},{w:5,p:[[-346,200],[-378,222],[-404,250],[-414,276]]}],keep:[[-420,270,44],[-303,300,34],[-185,160,30]]},jn=(i,e,t,n,s)=>n.map(([a,r,o,l],c)=>bt(i+(c+1),a,r,[`${e[0]}, ${o}`,`${e[1]}, ${l||o}`],t,s)),gu=[bt("sonorama",-441,305,["Sonorama"],["The main stage, for the big bands. Saturday in 2027: Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL and Fuensanta.","El escenario principal, para las bandas grandes. S\xE1bado de 2027: Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL y Fuensanta."],{p:12,d:110}),bt("cubo",-303,337,["El Cubo"],["The open-air club, for house and techno. Saturday in 2027: Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S and Paurro.","El club al aire libre, para house y techno. S\xE1bado de 2027: Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S y Paurro."],{p:11,d:90}),bt("estacion",-197,188,["La Estaci\xF3n"],["Cumbia, pop, neoperreo and Afro-Caribbean rhythms. Saturday in 2027: BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math and Orestes G\xF3mez.","Cumbia, pop, neoperreo y ritmos afrocaribe\xF1os. S\xE1bado de 2027: BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math y Orestes G\xF3mez."],{p:11,d:85}),bt("paradisio",-93,162,["Paradisio"],["Vinyl only, in the trees, by day.","Solo vinilo, entre los \xE1rboles, de d\xEDa."],{p:10,d:60}),bt("madriguera",-345,102,["La Madriguera"],["A small stage that ran until 4:00 in 2026. It is not on the 2027 list of stages.","Un escenario chico que sigui\xF3 hasta las 4:00 en 2026. No est\xE1 en la lista de escenarios de 2027."],{p:7,d:70}),bt("silent",-321,104,["Silent party"],["Dancing with headphones, in 2026.","Baile con aud\xEDfonos, en 2026."],{p:4,d:60}),bt("medula",34,315,["M\xE9dula"],["Short films, performance, life drawing and workshops beside the river. In 2026 it ran from 14:00, Saturday until 1:00 and Sunday until 22:00.","Cortometrajes, performance, dibujo de modelo y talleres junto al r\xEDo. En 2026 abri\xF3 desde las 14:00, el s\xE1bado hasta la 1:00 y el domingo hasta las 22:00."],{p:6,d:60}),bt("islab",-43,326,["Isla B"],["In 2026, on Saturday and Sunday: meditation at 8:00, breathwork at 9:00, yoga at 10:15, then dance, drums and a concert until 18:00.","En 2026, s\xE1bado y domingo: meditaci\xF3n a las 8:00, respiraci\xF3n a las 9:00, yoga a las 10:15, y luego danza, tambores y un concierto hasta las 18:00."],{p:7,d:60}),bt("spahidora",-37,-74,["Spahidor\xE1"],["Massage. In 2027, 30 minutes cost 990 pesos and you book ahead.","Masajes. En 2027, 30 minutos cuestan $990 y se reservan antes."],{p:6,d:55}),bt("recreo",5,8,["El Recreo"],["A food court under the trees, with juggling, magic and tarot in 2026.","Comedor bajo los \xE1rboles, con malabares, magia y tarot en 2026."],{p:5,d:55}),bt("fmercadito",-146,88,["Festival market","Mercadito del festival"],["Clothes, jewellery and hair. In 2027: Friday 18:00 to 22:00, Saturday 11:00 to 22:00, Sunday 11:00 to 17:00.","Ropa, joyer\xEDa y peinados. En 2027: viernes de 18:00 a 22:00, s\xE1bado de 11:00 a 22:00, domingo de 11:00 a 17:00."],{p:5,d:60}),bt("fcomedor",-156,178,["Comedor"],["Food stalls and long tables by the river.","Puestos de comida y mesas largas junto al r\xEDo."],{p:6,d:65}),bt("zafiro",55,203,["Camp Zafiro"],["Your own tent on the central lawn, with showers, toilets and a pool close by. 2,490 pesos a person in 2027.","Tu propia tienda en el jard\xEDn central, con regaderas, ba\xF1os y alberca cerca. $2,490 por persona en 2027."],{p:9,d:130}),bt("campa",150,372,["Camp A"],["Tents in 2026. The 2027 list of camps does not name it.","Tiendas en 2026. No aparece en la lista de campamentos de 2027."],{p:6,d:120}),bt("nehira",192,283,["Nehir\xE1"],["The park\u2019s glamping tents. Sold out for 2027.","Las tiendas de glamping del parque. Agotado para 2027."],{p:7,d:90}),bt("amatista",-140,-4,["Amatista"],["Furnished tents on the football pitch, with a campfire. 19,900 pesos for 2 people or 29,900 for 4, for all of 2027.","Tiendas amuebladas en la cancha de f\xFAtbol, con fogata. $19,900 para 2 personas o $29,900 para 4, todo el festival de 2027."],{p:8,d:120}),bt("teamcamp",-130,-256,["Team Camp"],["For groups of 10 to 25, with 8 m\xB2 a person. 1,990 pesos each in 2027, with your own tents.","Para grupos de 10 a 25, con 8 m\xB2 por persona. $1,990 cada quien en 2027, con sus propias tiendas."],{p:7,d:90}),bt("onix",-186,-412,["Camp \xD3nix"],["Your own tent next door in Santa Isabel, with its pools and spring. 1,490 or 1,690 pesos a person in 2027.","Tu propia tienda al lado, en Santa Isabel, con sus albercas y su manantial. $1,490 o $1,690 por persona en 2027."],{p:7,d:110}),bt("entrada",-139,-146,["Festival entrance","Acceso al festival"],["Everyone is searched here. Have your ID and ticket ready.","Aqu\xED revisan a todas las personas. Ten a la mano tu identificaci\xF3n y tu boleto."],{p:9,d:70}),bt("autos",-267,-270,["Cars in","Acceso de autos"],["Cars turn in from the road here.","Los autos entran aqu\xED desde la carretera."],{p:7,d:80}),bt("fparking",-280,-14,["Festival parking","Estacionamiento del festival"],["500 pesos a day in 2027, or 700 for the whole stay with a tent or a bed inside.","$500 por d\xEDa en 2027, o $700 toda la estancia con camping u hospedaje."],{p:7,d:170,sg:"P"}),bt("finfo",-69,-12,["Information","Informaci\xF3n"],["Ask here, or report harassment. Any guard can help too.","Pregunta aqu\xED o avisa si hay acoso. Tambi\xE9n ayuda cualquier guardia."],{p:5,d:55,sg:"i"}),bt("nido",-130,84,["Nido"],["A safe, quiet place for anyone going through an emotional crisis. Its spot in 2026 was beside the market.","Un espacio seguro y tranquilo para quien pasa por una crisis emocional. En 2026 estuvo junto al mercadito."],{p:3,d:50}),bt("oasis",64,32,["Restaurante Oasis"],["The festival\u2019s restaurant in 2026, at the park\u2019s Los Amates.","El restaurante del festival en 2026, en Los Amates del parque."],{p:4,d:55}),...jn("flounge",["Oasis Banamex","Oasis Banamex"],["A sponsor\u2019s lounge in 2026.","\xC1rea de descanso de un patrocinador en 2026."],[[-404,304,"Sonorama"],[-343,345,"El Cubo"],[-277,209,"Quinta pool","alberca de la Quinta"]],{p:2,d:50}),bt("flockers",-55,-29,["Lockers"],["Few places. Bring a padlock for your tent.","Hay pocos. Trae candado para tu tienda."],{p:4,d:50}),bt("tienda26",169,355,["Camp shop","Tienda del campamento"],["Sold camping basics in 2026.","Vend\xEDa lo b\xE1sico para acampar en 2026."],{p:3}),...jn("faid",["First aid","Atenci\xF3n m\xE9dica"],["A medical post in 2026. The 2027 places are not out yet. If someone needs help, tell the nearest guard or staff member.","Un puesto m\xE9dico en 2026. A\xFAn no se publican los lugares de 2027. Si alguien necesita ayuda, avisa al guardia o a la persona del equipo m\xE1s cercana."],[[-426,228,"Sonorama"],[-292,252,"El Cubo"],[-206,58,"parking","estacionamiento"],[-154,124,"Comedor"],[96,203,"Zafiro"],[87,-41,"restaurant","restaurante"],[-145,-344,"Santa Isabel"]],{p:6,d:55,sg:"+",nr:1}),...jn("fagua",["Drinking water","Agua potable"],["Free. Bring an empty bottle that is not glass.","Gratis. Trae una botella vac\xEDa que no sea de vidrio."],[[-316,195,"El Cubo"],[-58,145,"pools","albercas"],[76,202,"Zafiro"],[64,-5,"restaurant","restaurante"]],{p:5,d:50,sg:"~"}),...jn("fwc",["Toilets","Ba\xF1os"],null,[[-410,216,"Sonorama"],[-384,350,"wetland","humedal"],[-336,300,"El Cubo"],[-372,70,"La Madriguera"],[-213,94,"parking","estacionamiento"],[-146,243,"south footbridge","puente sur"],[86,130,"Zafiro"],[-158,-52,"Amatista"]],{p:3,d:50,sg:"WC"}),...jn("fdu",["Toilets and showers","Ba\xF1os y regaderas"],null,[[109,226,"Zafiro"],[209,332,"Camp A"],[104,14,"restaurant","restaurante"],[-107,-58,"Amatista"],[-189,-395,"\xD3nix"],[-206,-256,"Team Camp"]],{p:4,d:50,sg:"WC"}),...jn("fcom",["Food","Comida"],["Food stalls, with vegetarian dishes.","Puestos de comida, con opciones vegetarianas."],[[-448,222,"Sonorama"],[-306,264,"El Cubo"],[-105,122,"lake","lago"],[-206,-38,"Amatista"],[-177,-334,"Santa Isabel"]],{p:4,d:55}),...jn("ftop",["Top up","Recarga"],["Load money on the festival wristband. Visa, Mastercard and Amex.","Carga dinero en la pulsera del festival. Visa, Mastercard y Amex."],[[-172,234,"La Estaci\xF3n"],[-191,-42,"Amatista"],[-83,4,"entrance path","camino de entrada"]],{p:3,d:50,sg:"$"}),...jn("fbar",["Bar","Barra"],null,[[-279,296,"El Cubo"],[-358,68,"La Madriguera"],[-286,176,"Quinta pool","alberca de la Quinta"],[-236,183,"La Estaci\xF3n"],[-28,128,"pools","albercas"],[57,-102,"Asoleadero"],[-175,-47,"Amatista"],[-161,-339,"Santa Isabel"]],{p:2,d:50}),...jn("ffire",["Campfire","Fogata"],null,[[-421,249,"Sonorama"],[-317,297,"El Cubo"],[-184,122,"La Estaci\xF3n"],[-107,-22,"Amatista"],[-175,-275,"Team Camp"]],{p:3,d:45}),...[[-379,108,"Celestial Brizuela"],[-97,257,"Submarina MX"],[-362,137,"SSPHS"],[-223,131,"Pablo Zeta"],[-301,186,"M\xE1scaras de Alambre"],[-355,183,"M\xE1scaras de Alambre"],[19,320,"Mar\xEDa Antonieta de la Rosa"],[-263,95,"Manolo Garibay"]].map(([i,e,t],n)=>bt("arte"+(n+1),i,e,[`Art ${n+1}`,`Arte ${n+1}`],[`In 2026, a piece by ${t}. The 2027 artists are not out yet.`,`En 2026, una pieza de ${t}. A\xFAn no se anuncian los artistas de 2027.`],{p:2,d:45}))],vu=[-205,85,960,{az:.12,el:.86,y:2}],xu=[-170,-10,1750,{az:.12,el:.98,y:2}];var yu=[{h:["Electricity","Electricidad"]},{p:["One overhead line crosses the park from the road to Bonifacio Garc\xEDa. In 2019 the park said solar panels make 10 percent of its power. It does not say where they are, and none show on the satellite pictures.","Una l\xEDnea a\xE9rea cruza el parque desde la carretera hacia Bonifacio Garc\xEDa. En 2019 el parque dijo que los paneles solares producen 10 por ciento de su luz. No dice d\xF3nde est\xE1n y no se ven en las fotos de sat\xE9lite."]},{go:["luz"]},{h:["River and canals","R\xEDo y canales"]},{p:["The river gives about 6,700 litres a second, measured here since 1968. A canal at the foot of the hill takes spring water to the fields. Farther south, Las Compuertas splits the river between the R\xEDo Yautepec and a larger canal.","El r\xEDo da unos 6,700 litros por segundo, medidos aqu\xED desde 1968. Un canal al pie del cerro lleva agua del manantial a los campos. M\xE1s al sur, Las Compuertas reparte el r\xEDo entre el R\xEDo Yautepec y un canal m\xE1s grande."]},{go:["canal","aforo","compuertas"]},{h:["Drinking water","Agua para beber"]},{p:["The park put in drinking fountains in 2021. No public page says where the tap water comes from.","El parque puso bebederos en 2021. Ninguna p\xE1gina p\xFAblica dice de d\xF3nde viene el agua de la llave."]},{h:["Wastewater","Aguas residuales"]},{p:["The park treats its own wastewater, according to a 2025 article about Bahidor\xE1. The plant\u2019s spot and size are not public.","El parque trata sus propias aguas residuales, seg\xFAn un art\xEDculo de 2025 sobre Bahidor\xE1. No se publica d\xF3nde est\xE1 la planta ni su tama\xF1o."]},{h:["Rubbish","Basura"]},{p:["Foam has been banned since 2019. Rubbish is sorted, and garden waste becomes compost at the nursery.","El unicel est\xE1 prohibido desde 2019. La basura se separa y los restos del jard\xEDn se vuelven composta en el vivero."]},{h:["Phone and wifi","Tel\xE9fono y wifi"]},{p:["Guests say the signal comes and goes, and that wifi works near the restaurant. Save your tickets on the phone before you arrive.","Los visitantes dicen que la se\xF1al va y viene, y que el wifi funciona cerca del restaurante. Guarda tus boletos en el tel\xE9fono antes de llegar."]},{h:["What we could not find","Lo que no encontramos"]},{p:["Buried pipes and cables, tanks, transformers, gas tanks and the solar panels. The park\u2019s maintenance team would know.","Tuber\xEDas y cables enterrados, tanques, transformadores, gas y los paneles solares. El equipo de mantenimiento del parque lo sabe."]},{src:["From INEGI, CONAGUA, the park\u2019s blog and Bluewire. The power line and the far end of the field ditch can be 25 m off, and the canals 8 m.","De INEGI, CONAGUA, el blog del parque y Bluewire. La l\xEDnea el\xE9ctrica y el tramo final de la zanja pueden tener 25 m de error, y los canales 8 m."]}];var _u=[{id:"espacios",name:["Halls and gardens","Salones y jardines"],sub:["Sizes, rents and what each one suits","Tama\xF1os, rentas y para qu\xE9 sirve cada uno"],body:[{p:["A wedding directory gives a rent for three gardens, the same for 50 guests or 400. It also says banquets for 100 to 600 people and one event a day. The page has no date and the park itself publishes no rent, so ask for the price in writing.","Un directorio de bodas da la renta de tres jardines, igual para 50 invitados que para 400. Tambi\xE9n dice banquetes de 100 a 600 personas y un solo evento por d\xEDa. La p\xE1gina no tiene fecha y el parque no publica rentas, as\xED que pide el precio por escrito."]},{dl:[[["Quinta Margarita","Quinta Margarita"],["30,000 pesos","$30,000"]],[["Fuerte Bamb\xFA","Fuerte Bamb\xFA"],["80,000 pesos","$80,000"]],[["Jard\xEDn de la O","Jard\xEDn de la O"],["120,000 pesos","$120,000"]]]},{h:["For a dinner or a party","Para una cena o una fiesta"]},{dl:[[["Sal\xF3n Fuerte Bamb\xFA","Sal\xF3n Fuerte Bamb\xFA"],["Half-round hall under a red roof, about 34 m across. The park\u2019s Mexican Night dinner was here in 2026.","Sal\xF3n de media luna con techo rojo, de unos 34 m de ancho. Aqu\xED fue la cena de la Noche Mexicana de 2026."]],[["Fuerte Bamb\xFA garden","Jard\xEDn de Fuerte Bamb\xFA"],["About 4,000 m\xB2 of lawn, walled, with its own pool and beds.","Unos 4,000 m\xB2 de jard\xEDn, con barda, alberca y camas propias."]],[["Quinta Margarita","Quinta Margarita"],["About 3,000 m\xB2 of round lawn, with a pool and eight rooms.","Unos 3,000 m\xB2 de jard\xEDn redondo, con alberca y ocho habitaciones."]],[["Los Amates","Los Amates"],["Restaurant and terrace. The Christmas Eve dinner was here in 2026.","Restaurante y terraza. Aqu\xED fue la cena de Nochebuena de 2026."]]]},{go:["salon_fb","fuerte","quinta","amates"]},{h:["For a ceremony","Para una ceremonia"]},{dl:[[["Jard\xEDn de eventos","Jard\xEDn de eventos"],["Round sandy clearing under the trees. The park\u2019s older map calls it Bodas.","Claro redondo de arena bajo los \xE1rboles. El mapa anterior del parque lo llama Bodas."]],[["Jard\xEDn de la O","Jard\xEDn de la O"],["Paved garden with big trees. We are not sure of its spot.","Jard\xEDn con piso y \xE1rboles grandes. No estamos seguros de su lugar."]]]},{go:["jardin_ev","jardin_o"]},{h:["For a talk, a class or a retreat","Para una charla, una clase o un retiro"]},{dl:[[["Sal\xF3n de usos m\xFAltiples","Sal\xF3n de usos m\xFAltiples"],["Thatched hall, 18 m across. The park offers speakers, a projector and screens.","Sal\xF3n de palma de 18 m de ancho. El parque ofrece bocinas, proyector y pantallas."]],[["Asoleadero","Asoleadero"],["Pale stone bank by the river. A trade fair had yoga here at 7:00.","Orilla de piedra clara junto al r\xEDo. Durante una feria hubo aqu\xED yoga a las 7:00."]]]},{go:["salon","asoleadero"]},{h:["For a crowd","Para mucha gente"]},{p:["The central lawn has about 5,400 m\xB2, the camping lawn 5,000 and the football pitch 2,700. Bahidor\xE1 uses all three. No rent is published for them, or for the whole park.","El jard\xEDn central tiene unos 5,400 m\xB2, el del camping 5,000 y la cancha de f\xFAtbol 2,700. Bahidor\xE1 usa los tres. No hay renta publicada para ellos ni para todo el parque."]},{go:["prado","camping","futbol"]},{src:["Rents and guest numbers from bodas.com.mx, with no date on the page. Areas are measured on this map. The park publishes no capacity for any hall.","Rentas y n\xFAmero de invitados de bodas.com.mx, sin fecha en la p\xE1gina. Las \xE1reas se midieron en este mapa. El parque no publica la capacidad de ning\xFAn sal\xF3n."]},{links:[["https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719",["Wedding directory","Directorio de bodas"]]]}]},{id:"camas",name:["Food and beds","Comida y camas"],sub:["Where guests eat and sleep","D\xF3nde comen y duermen los invitados"],body:[{h:["Beds","Camas"]},{dl:[[["Fuerte Bamb\xFA","Fuerte Bamb\xFA"],["180 to 186 people in bunk rooms for six, with shared bathrooms","De 180 a 186 personas en cuartos de seis con literas y ba\xF1os compartidos"]],[["Quinta Margarita","Quinta Margarita"],["About 72 people in eight rooms for nine, each with a bathroom","Unas 72 personas en ocho cuartos de nueve, cada uno con ba\xF1o"]],[["Hotel","Hotel"],["16 rooms for up to four people, and a few suites","16 habitaciones para hasta cuatro personas y algunas suites"]],[["Glamping","Glamping"],["Furnished tents for two to four people. The park listed 10 in 2018, and the tent maker said 35 in about 2025.","Tiendas amuebladas para dos a cuatro personas. El parque mencion\xF3 10 en 2018 y el fabricante, 35 hacia 2025."]],[["Camping","Camping"],["Guests bring their own tents. Quiet from 23:00 to 7:00.","Cada quien lleva su tienda. Silencio de 23:00 a 7:00."]]]},{go:["fuerte","quinta","hotel","glamping","camping"]},{p:["To book Fuerte Bamb\xFA or Quinta Margarita for a group, call or write on WhatsApp.","Para reservar Fuerte Bamb\xFA o Quinta Margarita para un grupo, llama o escribe por WhatsApp."]},{h:["More beds nearby","M\xE1s camas cerca"]},{dl:[[["Hotel Violet","Hotel Violet"],["1.7 km by road","A 1.7 km por carretera"]],[["Grand Hotel Tlaltizap\xE1n","Grand Hotel Tlaltizap\xE1n"],["2.6 km","A 2.6 km"]],[["El Tr\xE9bol","El Tr\xE9bol"],["13 km","A 13 km"]],[["Los Laureles","Los Laureles"],["15 km","A 15 km"]],[["Hacienda Cocoyoc","Hacienda Cocoyoc"],["29 km, about 36 minutes","A 29 km, unos 36 minutos"]]]},{h:["Food","Comida"]},{p:["The park cooks banquets, buffets, three-course meals and coffee breaks. It gives no price per person. Its own dinners in December 2026 cost 1,350 pesos on Christmas Eve and 2,300 on New Year\u2019s Eve.","El parque prepara banquetes, bufets, comidas de tres tiempos y coffee breaks. No publica precio por persona. Sus propias cenas de diciembre de 2026 costaron $1,350 en Nochebuena y $2,300 en A\xF1o Nuevo."]},{p:["The wedding directory says you can bring your own caterer, cake, music and photographer, with free corkage. The park\u2019s own rules are stricter on alcohol and glass, so get this in the contract.","El directorio de bodas dice que puedes llevar banquete, pastel, m\xFAsica y fot\xF3grafo propios, con descorche gratis. El reglamento del parque es m\xE1s estricto con el alcohol y el vidrio, as\xED que p\xEDdelo en el contrato."]},{h:["Extras the park offers","Extras que ofrece el parque"]},{ul:[["A private bonfire with wood, lighting, someone to watch it, and marshmallows","Fogata privada con le\xF1a, encendido, supervisi\xF3n y bombones"],["A romantic dinner","Cena rom\xE1ntica"],["Birthdays","Cumplea\xF1os"],["A certified coach and facilitators for companies","Coach certificado y facilitadores para empresas"]]},{src:["Bed numbers come from pages dated 2002 to 2025. Confirm them with the park. Food and extras from lasestacas.com and bodas.com.mx.","El n\xFAmero de camas viene de p\xE1ginas de 2002 a 2025. Conf\xEDrmalo con el parque. Comida y extras de lasestacas.com y bodas.com.mx."]}]},{id:"permisos",name:["Rules and permits","Reglas y permisos"],sub:["Sound, alcohol, fire and paperwork","Sonido, alcohol, fuego y tr\xE1mites"],body:[{h:["Get these in the contract","Pide esto en el contrato"]},{ul:[["Sound. Speakers over 5 inches need the park\u2019s permission.","Sonido. Las bocinas de m\xE1s de 5 pulgadas necesitan permiso del parque."],["When the music stops. The wedding directory says 23:00, but the park\u2019s own parties ran to 1:00 and 2:00.","Hora de cierre de la m\xFAsica. El directorio de bodas dice 23:00, pero las fiestas del parque terminaron a la 1:00 y a las 2:00."],["Alcohol. The 2022 rules banned it inside Fuerte Bamb\xFA and Quinta Margarita. The current rules do not mention it, and the directory offers free corkage.","Alcohol. El reglamento de 2022 lo prohib\xEDa dentro de Fuerte Bamb\xFA y Quinta Margarita. El actual no lo menciona, y el directorio ofrece descorche gratis."],["Electricity and suppliers. At a trade fair here in 2025 the stands had electricity and internet, and vans drove through the suppliers\u2019 entrance to the garden. Ask what you would get.","Electricidad y proveedores. En una feria de 2025 los stands tuvieron electricidad e internet, y las camionetas entraron por la entrada de proveedores hasta el jard\xEDn. Pregunta qu\xE9 tendr\xEDas t\xFA."],["Rain. The park publishes no plan for it.","Lluvia. El parque no publica ning\xFAn plan."]]},{h:["Rules for every guest","Reglas para todos los invitados"]},{ul:[["Once you leave the park you cannot come back in that day","Si sales del parque ya no puedes volver a entrar ese d\xEDa"],["No glass, polystyrene foam, gas tanks or drones","Nada de vidrio, unicel, tanques de gas ni drones"],["Fires and tents only where the park says, and fires out by 23:00","Fogatas y tiendas solo donde indique el parque, y fogatas apagadas a las 23:00"],["No speakers around the pools","Sin bocinas en la zona de albercas"]]},{p:["The park is inside a state nature reserve. Its rules ban sound or light that disturbs animals or other visitors.","El parque est\xE1 dentro de una reserva natural del estado. Sus reglas proh\xEDben el sonido o la luz que molesten a los animales o a otros visitantes."]},{h:["Town fees","Pagos al municipio"]},{p:["Tlaltizap\xE1n charges by the day. These examples come from its 2025 law, worked out with the 2026 unit of 117.31 pesos. The town decides which one is yours and what it costs this year.","Tlaltizap\xE1n cobra por d\xEDa. Estos ejemplos salen de su ley de 2025, calculados con la UMA de 2026, de $117.31. El municipio decide cu\xE1l te toca y cu\xE1nto cuesta este a\xF1o."]},{dl:[[["Fair, show or similar","Expo, espect\xE1culo o similar"],["938 pesos","$938"]],[["Event with alcohol","Evento con alcohol"],["1,173","$1,173"]],[["Electronic music event or rave","Evento de m\xFAsica electr\xF3nica o rave"],["158,369, with or without alcohol","$158,369, con o sin alcohol"]]]},{p:["Dances, tournaments and other popular events with alcohol pay by the number of people:","Los bailes, torneos y otros eventos populares con alcohol pagan seg\xFAn la asistencia:"]},{dl:[[["Under 50","Menos de 50"],["2,229 pesos","$2,229"]],[["51 to 100","De 51 a 100"],["2,933","$2,933"]],[["101 to 200","De 101 a 200"],["4,106","$4,106"]],[["201 to 500","De 201 a 500"],["5,866","$5,866"]],[["501 to 1,000","De 501 a 1,000"],["11,731","$11,731"]],[["1,001 to 2,000","De 1,001 a 2,000"],["35,193","$35,193"]],[["More than that","M\xE1s de eso"],["58,655","$58,655"]]]},{p:["Fines: 2,346 to 23,462 pesos for an event without a permit, and 5,866 to 11,731 for one that passes 100 decibels over 4 hours.","Multas: de $2,346 a $23,462 por un evento sin permiso, y de $5,866 a $11,731 si pasa de 100 decibeles durante 4 horas."]},{p:["Town office: Hidalgo Sur 2. A 2020 sheet says 9:00 to 16:00.","Oficina del municipio: Hidalgo Sur 2. Una ficha de 2020 dice de 9:00 a 16:00."]},{links:[["tel:+527343450020",["Call the town, 734 345 0020","Llamar al municipio, 734 345 0020"]]]},{h:["Other permits","Otros permisos"]},{dl:[[["Public events, big crowds, risky activities","Eventos p\xFAblicos, mucha gente, actividades de riesgo"],["The organizer applies to the town\u2019s civil protection office before the event, with a safety plan it has to approve. Guards and medics must be registered. Stages, stands and other temporary structures need a signed letter from a qualified expert. Older and disabled guests need places near the exits.","Quien organiza presenta su solicitud a Protecci\xF3n Civil del municipio antes del evento, con un programa de seguridad que debe aprobarse. Los guardias y m\xE9dicos deben estar registrados. Los escenarios, gradas y otras estructuras temporales necesitan una carta responsiva de un perito calificado. Las personas mayores o con discapacidad necesitan lugares cerca de las salidas."]],[["Recorded music","M\xFAsica grabada"],["The authors\u2019 society SACM charges a fee. Its online calculator is only a guide. For a wedding in a party hall it gives 1,050 pesos for up to 100 people, 2,100 for 200 and 3,150 for 400, and in a hotel\u2019s hall 4,200. For a company event, 17,500. Ask the park which one fits and who pays.","La SACM cobra una cuota. Su calculadora en l\xEDnea es solo una gu\xEDa. Para una boda en un sal\xF3n de fiestas da $1,050 hasta 100 personas, $2,100 hasta 200 y $3,150 hasta 400, y en el sal\xF3n de un hotel $4,200. Para un evento de empresa, $17,500. Pregunta al parque cu\xE1l aplica y qui\xE9n paga."]],[["Film and adverts","Cine y publicidad"],["Commercial filming, photos or sound recording with specialist equipment need the state environment office\u2019s approval, because the park is in a nature reserve. It has up to three months to answer. The park also reviews commercial shoots itself. The state film office helps for free: (777) 313 5680, extension 1525.","Filmar, fotografiar o grabar sonido con fines comerciales y equipo especializado necesita autorizaci\xF3n de la secretar\xEDa estatal del medio ambiente, porque el parque est\xE1 en una reserva. Tiene hasta tres meses para contestar. El parque tambi\xE9n revisa las sesiones comerciales. La oficina de cine del estado ayuda gratis: (777) 313 5680, extensi\xF3n 1525."]]]},{src:["From the park\u2019s rules, the Tlaltizap\xE1n income laws for 2025 and 2026, the state civil protection law, the reserve programme of 2016 and SACM. This is a guide and not legal advice.","Del reglamento del parque, las leyes de ingresos de Tlaltizap\xE1n de 2025 y 2026, la ley estatal de protecci\xF3n civil, el programa de la reserva de 2016 y la SACM. Es una gu\xEDa y no asesor\xEDa legal."]}]},{id:"llegar",name:["Getting guests here","C\xF3mo llegan los invitados"],sub:["Roads, buses, weather and help nearby","Carreteras, autobuses, clima y ayuda cerca"],body:[{h:["By car","En auto"]},{dl:[[["Mexico City","Ciudad de M\xE9xico"],["120 km, about 2 hours","120 km, unas 2 horas"]],[["Mexico City airport","Aeropuerto de la Ciudad de M\xE9xico"],["125 km, about 2 hours","125 km, unas 2 horas"]],[["Cuernavaca","Cuernavaca"],["43 km, 52 minutes","43 km, 52 minutos"]],[["Tepoztl\xE1n","Tepoztl\xE1n"],["42 km, 49 minutes","42 km, 49 minutos"]],[["Cuautla","Cuautla"],["30 km, 38 minutes","30 km, 38 minutos"]]]},{p:["Times are without traffic. Tolls from Mexico City are 213 pesos each way. Take highway 95D, La Pera toward Cuautla, the Oacalco exit, Yautepec, then state road 2 south to the \u201CLas Estacas\u201D turn.","Tiempos sin tr\xE1fico. Las casetas desde la Ciudad de M\xE9xico suman $213 por viaje. Toma la 95D, La Pera hacia Cuautla, la salida Oacalco, Yautepec y la carretera estatal 2 al sur hasta la desviaci\xF3n \u201CLas Estacas\u201D."]},{go:["acceso","estacionamiento"]},{p:["Drive in daylight. If guests come from abroad, ask them to read their government\u2019s travel advice for Morelos.","Maneja de d\xEDa. Si vienen invitados de otro pa\xEDs, p\xEDdeles que lean los consejos de viaje de su gobierno sobre Morelos."]},{h:["By bus","En autob\xFAs"]},{p:["Buses from the Taxque\xF1a terminal reach Jojutla in about 2 hours. From there a combi marked \u201CLas Estacas - Santa Isabel\u201D goes to the park. A bus to Yautepec and a taxi also works. Visitors reported paying from 100 to 300 pesos. For a group, hire a coach.","Los autobuses de la terminal Taxque\xF1a llegan a Jojutla en unas 2 horas. De ah\xED sale una combi que dice \u201CLas Estacas - Santa Isabel\u201D. Tambi\xE9n puedes ir en autob\xFAs a Yautepec y tomar un taxi. Otros visitantes pagaron de $100 a $300. Para un grupo conviene rentar un autob\xFAs."]},{h:["When to come","Cu\xE1ndo venir"]},{p:["Usual day and night temperatures in \xB0C, and days with rain in the month.","Temperaturas normales de d\xEDa y de noche en \xB0C, y d\xEDas de lluvia en el mes."]},{dl:[[["January","Enero"],["31\xB0 / 11\xB0, rain on 1 day","31\xB0 / 11\xB0, lluvia 1 d\xEDa"]],[["February","Febrero"],["34\xB0 / 12\xB0, hardly any rain","34\xB0 / 12\xB0, casi sin lluvia"]],[["March","Marzo"],["35\xB0 / 14\xB0, rain on 1 day","35\xB0 / 14\xB0, lluvia 1 d\xEDa"]],[["April","Abril"],["37\xB0 / 17\xB0, rain on 2 days","37\xB0 / 17\xB0, lluvia 2 d\xEDas"]],[["May","Mayo"],["37\xB0 / 19\xB0, rain on 7 days","37\xB0 / 19\xB0, lluvia 7 d\xEDas"]],[["June","Junio"],["34\xB0 / 19\xB0, rain on 15 days","34\xB0 / 19\xB0, lluvia 15 d\xEDas"]],[["July","Julio"],["32\xB0 / 18\xB0, rain on 14 days","32\xB0 / 18\xB0, lluvia 14 d\xEDas"]],[["August","Agosto"],["32\xB0 / 19\xB0, rain on 17 days","32\xB0 / 19\xB0, lluvia 17 d\xEDas"]],[["September","Septiembre"],["31\xB0 / 19\xB0, rain on 16 days","31\xB0 / 19\xB0, lluvia 16 d\xEDas"]],[["October","Octubre"],["32\xB0 / 17\xB0, rain on 7 days","32\xB0 / 17\xB0, lluvia 7 d\xEDas"]],[["November","Noviembre"],["32\xB0 / 14\xB0, rain on 2 days","32\xB0 / 14\xB0, lluvia 2 d\xEDas"]],[["December","Diciembre"],["31\xB0 / 11\xB0, hardly any rain","31\xB0 / 11\xB0, casi sin lluvia"]]]},{p:["Most rain falls from June to September. The park is busiest at Easter, from mid-July to the end of August, on long weekends and from 19 December to 7 January.","Casi toda la lluvia cae de junio a septiembre. El parque se llena en Semana Santa, de mediados de julio a fin de agosto, en los puentes y del 19 de diciembre al 7 de enero."]},{h:["Close by","Cerca del parque"]},{dl:[[["Shop (OXXO)","Tienda (OXXO)"],["2.4 km","2.4 km"]],[["LP gas","Gas LP"],["5 km","5 km"]],[["Pharmacy","Farmacia"],["5.1 km","5.1 km"]],[["Clinic, Ticum\xE1n","Centro de salud, Ticum\xE1n"],["5.4 km","5.4 km"]],[["Petrol","Gasolinera"],["5.5 km","5.5 km"]],[["Ice","Hielo"],["5.7 km","5.7 km"]],[["Cash machine (Banorte)","Cajero (Banorte)"],["6.5 km","6.5 km"]],[["Hospital, Jojutla","Hospital, Jojutla"],["19 km, 23 minutes","19 km, 23 minutos"]]]},{p:["We found no electric car charger within 20 km, and phone signal at the park comes and goes.","No encontramos cargador para autos el\xE9ctricos en 20 km, y la se\xF1al de tel\xE9fono en el parque va y viene."]},{h:["Emergency","Emergencias"]},{links:[["tel:911",["911","911"]],["tel:+527343441153",["Hospital, 734 344 1153","Hospital, 734 344 1153"]],["tel:+527341209661",["Civil protection, 734 120 9661","Protecci\xF3n Civil, 734 120 9661"]]]},{h:["Tables and chairs to rent","Renta de mesas y sillas"]},{links:[["tel:+527341273731",["Ticum\xE1n, 734 127 3731","Ticum\xE1n, 734 127 3731"]],["tel:+527343451964",["Padilla, 734 345 1964","Padilla, 734 345 1964"]]]},{src:["Distances by road from the park gate, from OpenStreetMap. Shops from INEGI\u2019s business directory of November 2026. Weather from two official stations 3.4 km away, last 30 years. Tolls from CAPUFE, 30 November 2026. We called nobody.","Distancias por carretera desde la entrada, de OpenStreetMap. Negocios del directorio del INEGI de noviembre de 2026. Clima de dos estaciones oficiales a 3.4 km, \xFAltimos 30 a\xF1os. Casetas de CAPUFE, 30 de noviembre de 2026. No llamamos a nadie."]}]},{id:"cotizar",name:["Ask for a quote","Pide una cotizaci\xF3n"],sub:["Who to call and what to send","A qui\xE9n llamar y qu\xE9 mandar"],body:[{p:["Las Estacas runs events itself. You send an idea and a date, choose the spaces, sign the rules and the contract, and the park\u2019s team works with you on the day.","Las Estacas organiza los eventos directamente. Mandas tu idea y una fecha, eliges los espacios, firmas las reglas y el contrato, y el equipo del parque te acompa\xF1a ese d\xEDa."]},{links:[["https://lasestacas.com/cotizaciones/",["Quote page","P\xE1gina de cotizaciones"]],["https://wa.me/527341142287",["WhatsApp","WhatsApp"]],["tel:+527341202916",["Call (734) 120 2916","Llamar al (734) 120 2916"]],["mailto:ventas@lasestacas.com",["ventas@lasestacas.com","ventas@lasestacas.com"]]]},{p:["The park answers every day from 8:00 to 22:00. The Mexico City line, (55) 3004 5300, answers Monday to Friday 8:00 to 15:00 and Saturday 8:00 to 13:00. Groups of more than 20 get a discount if they ask.","En el parque contestan todos los d\xEDas de 8:00 a 22:00. La l\xEDnea de la Ciudad de M\xE9xico, (55) 3004 5300, contesta de lunes a viernes de 8:00 a 15:00 y s\xE1bado de 8:00 a 13:00. Los grupos de m\xE1s de 20 personas tienen descuento si lo piden."]},{h:["Send this","Manda esto"]},{ul:[["The date, and a second choice","La fecha y una segunda opci\xF3n"],["How many guests, and how many stay the night","Cu\xE1ntos invitados y cu\xE1ntos se quedan a dormir"],["Which spaces, from this map","Qu\xE9 espacios, seg\xFAn este mapa"],["Food from the park or your own caterer","Comida del parque o banquete propio"],["Music, speakers and the hour you want to end","M\xFAsica, bocinas y a qu\xE9 hora quieres terminar"],["Anything unusual: a stage, a bonfire, filming, boats","Algo especial: escenario, fogata, filmaci\xF3n, balsas"]]},{h:["Ask this","Pregunta esto"]},{ul:[["Does the rent include park entry for guests?","\xBFLa renta incluye la entrada al parque de los invitados?"],["Will other visitors be in the same space?","\xBFHabr\xE1 otros visitantes en el mismo espacio?"],["How many people fit, seated and standing?","\xBFCu\xE1nta gente cabe, sentada y de pie?"],["How much power is there, and do we need a generator?","\xBFCu\xE1nta electricidad hay y hace falta una planta?"],["Where do we go if it rains?","\xBFA d\xF3nde vamos si llueve?"],["When can suppliers set up and clear?","\xBFCu\xE1ndo pueden montar y desmontar los proveedores?"],["Who gets the permits, you or us?","\xBFQui\xE9n tramita los permisos, ustedes o nosotros?"],["What do we lose if we cancel?","\xBFQu\xE9 perdemos si cancelamos?"]]},{h:["Events other people run here","Eventos que otros organizan aqu\xED"]},{dl:[[["Expo Glamping","Expo Glamping"],["A trade fair with stands, talks and dinners, 18 to 20 Nov 2026","Feria con stands, charlas y cenas, 18 a 20 nov 2026"]],[["Santuario","Santuario"],["A yoga day with a picnic for 1,800 pesos, 11 Mar 2023","D\xEDa de yoga con picnic por $1,800, 11 mar 2023"]],[["Triestacas","Triestacas"],["A triathlon, next on 23 and 24 Jan 2027","Triatl\xF3n, el pr\xF3ximo 23 y 24 ene 2027"]],[["Bahidor\xE1","Bahidor\xE1"],["A music festival since 2013, next on 12 to 14 Feb 2027","Festival de m\xFAsica desde 2013, el pr\xF3ximo del 12 al 14 feb 2027"]]]},{src:["Contacts from lasestacas.com, December 2026.","Contactos de lasestacas.com, diciembre de 2026."]}]}];var fn=(i,e,t,n,s,a={})=>({id:i,c:"event",x:e,z:t,en:{n:n[0],t:s[0]},es:{n:n[1]||n[0],t:s[1]},p:10,d:70,...a}),bu=[4,950],ga=(i,e,t,n)=>{let s=[];for(let a=e;a<=t;a+=n){let r=i.river.at(a);s.push([r.x,r.z])}return s},Mu=()=>({view:[-60,-20,760,{az:.4,el:.8}],course:i=>ga(i,...bu,6),set:i=>({buoys:ga(i,...bu,50)})}),Su=i=>[fn(i+"a",-14,265,["Lower end of the lap","Extremo bajo de la vuelta"],["The park does not publish the start. Another race in this river began here in 2024, at the last river exit.","El parque no publica la salida. Otra carrera en este r\xEDo empez\xF3 aqu\xED en 2024, en la \xFAltima salida del r\xEDo."],{a:1,nr:1}),fn(i+"b",-88,-326,["Upper end of the lap","Extremo alto de la vuelta"],["Both distances end with a lap up the river, so the finish is probably here, at the spring.","Las dos distancias terminan con una vuelta r\xEDo arriba, as\xED que la meta est\xE1 probablemente aqu\xED, en el manantial."],{a:1,p:12,nr:1})],wu=[-82,246],Hi=(i,e,t,n,s={})=>({id:i,name:e,from:t,to:t,body:n,...s}),Tu=["Night swim","Nado nocturno"],Au=["Swim and run","Acuatl\xF3n"];var Gl=(i,e)=>i.site.L.find(t=>t.id===e),Hg=i=>({arches:[{p:[[-112,-119],[-106,-113],[-73,-72]],gap:5.2}],rails:[{p:Gl(i,"puente1").p,w:1.9}],paths:["jardin1","jardin2","prado"].map(e=>({p:Gl(i,e).p,w:Gl(i,e).w})),fires:[{x:50,z:150,big:1}],festoons:[[[-42.2,-34.2],[-31.7,-26.5]],[[-48.5,-25.6],[-37.9,-18]],[[-42.2,-34.2],[-37.9,-18]],[[-48.5,-25.6],[-31.7,-26.5]],[[-70,261],[-57,260]],[[-57,260],[-58,272]],[[-58,272],[-70,261]]].map(([e,t])=>({a:e,b:t})),huts:[{x:-41.3,z:-32.7,r:36},{x:-38.2,z:-30.5,r:36},{x:-35.1,z:-28.3,r:36},{x:-46.8,z:-25.1,r:216},{x:-43.7,z:-22.9,r:216},{x:-40.7,z:-20.7,r:216}],tables:[[-43.7,-29.8,40],[-42.6,-26.5,30],[-39.1,-26.6,44],[-38,-23.3,33]],mats:[[-66,263,10],[-61,262,-20],[-62,268,35],[-59,266,80]]}),Wg=[fn("mercado",-40,-26,["Night market","Mercado nocturno"],["Food and hot drinks from wooden stalls, in the Jard\xEDn de la O. The park does not map this garden. We put it at the round gate of the bridge, where the paving matches the photos.","Comida y bebidas calientes en puestos de madera, en el Jard\xEDn de la O. El parque no lo marca en su mapa. Lo ubicamos junto al arco redondo del puente, donde el piso coincide con las fotos."],{a:1,p:12,d:60}),fn("talleres",-64,266,["Workshops","Talleres"],["18:00 to 20:30 in the Jard\xEDn de las Hamacas: wooden ornaments, scented candles and paper lanterns.","18:00 a 20:30 en el Jard\xEDn de las Hamacas: adornos de madera, velas arom\xE1ticas y faroles de papel."],{a:1,p:11,d:60}),fn("fogata",50,150,["Bonfire and concert","Fogata y concierto"],["20:00 to 22:00 in the Zona de la Cruz. We found no map that shows where that is. The fire on this lawn is only a drawing. Ask at the gate.","20:00 a 22:00 en la Zona de la Cruz. No encontramos ning\xFAn mapa que diga d\xF3nde est\xE1. La fogata en este jard\xEDn es solo un dibujo. Pregunta en la entrada."],{a:1,p:12,d:70,nr:1}),fn("arcos",-92,-94,["Arches of light","Arcos de luz"],["Tunnels of lit palms, and a Tunnel of Wishes where visitors hang painted slices of wood. The spot is a guess.","T\xFAneles de palmas iluminadas y un T\xFAnel de los Deseos donde se cuelgan rodajas de madera pintadas. El lugar es una suposici\xF3n."],{a:1,p:11,d:55,nr:1}),fn("p_luz",-24,-7,["Lit bridge","Puente iluminado"],["Small lights hang from the cables all the way across.","Peque\xF1as luces cuelgan de los cables de lado a lado."],{p:9,d:45})],va=[{id:"tlahuilli",name:["Tlahuilli, the light walk","Tlahuilli, recorrido de luces"],short:["Tlahuilli","Tlahuilli"],from:"2026-12-19",to:"2027-01-09",off:["2026-12-24","2026-12-31"],hours:["18:00 to 22:00","18:00 a 22:00"],at:"18:00",till:"22:00",tickets:"https://lasestacas.com/tlahuilli/",light:"night",view:[-10,70,430,{az:.3,el:.72}],viewTall:[-10,90,820,{az:.12,el:.8}],set:Hg,pins:Wg,body:su},{id:"finano",name:["New Year\u2019s Eve dinner","Cena de Fin de A\xF1o"],short:["New Year\u2019s dinner","Fin de A\xF1o"],from:"2026-12-31",to:"2026-12-31",hours:["19:30 to 2:00","19:30 a 2:00"],at:"19:30",till:"02:00",tickets:"https://lasestacas.com/fin-de-anio/",body:ru},{id:"nado",name:["River swim, 3 and 5 km","Nado en r\xEDo, 3 y 5 km"],short:["River swim","Nado en r\xEDo"],from:"2027-01-09",to:"2027-01-09",hours:["First start 8:00","Primera salida 8:00"],tickets:"https://lasestacas.com/nado-en-rio-3-km-y-5-km-singles-y-relevos-enero-2027/",...Mu(),pins:Su("s1"),body:au},{id:"triestacas",name:["Triestacas triathlon","Triatl\xF3n Triestacas"],short:["Triathlon","Triatl\xF3n"],from:"2027-01-23",to:"2027-01-24",hours:["First start 7:30. Sold out","Primera salida 7:30. Agotado"],view:[-95,22,790,{az:.4,el:.88}],course:i=>ga(i,4,868,6),set:i=>({buoys:[...ga(i,4,700,50),...ga(i,850,872,6)],gates:[{x:-139,z:45,r:8,w:7,hue:2}]}),pins:[fn("t1",-88,-328,["Sprint start","Salida sprint"],["The 750 m swim starts here, at the Borboll\xF3n, and goes down the river.","El nado de 750 m empieza aqu\xED, en el Borboll\xF3n, y va r\xEDo abajo."],{a:1,p:12}),fn("t2",-8,-181,["Olympic start","Salida ol\xEDmpica"],["At Poza Chica. The super sprint starts here too: 345 m, straight down to the exit. The Olympic 1.4 km first goes up to the Borboll\xF3n, then all the way down to the turn.","En Poza Chica. El s\xFAper sprint tambi\xE9n empieza aqu\xED: 345 m, directo hasta la salida del agua. El ol\xEDmpico de 1.4 km primero sube al Borboll\xF3n y luego baja hasta la vuelta."],{a:1}),fn("t6",wu[0],wu[1],["Olympic turn","Vuelta ol\xEDmpica"],["Swimmers go around the buoys and back up the river to the exit. This spot is from the course map. The written course says 150 m past the second footbridge, which would be farther down.","Se da vuelta en las boyas y se regresa r\xEDo arriba hasta la salida del agua. Este lugar sale del plano. El texto dice 150 m despu\xE9s del segundo puente, que ser\xEDa m\xE1s abajo."],{a:1,nr:1}),fn("t3",-137,88,["Out of the river","Salida del agua"],["Swimmers climb out beside the football pitch. The Saturday and Sunday exits are about 25 m apart.","Se sale del r\xEDo junto a la cancha de f\xFAtbol. Las salidas del s\xE1bado y del domingo est\xE1n a unos 25 m una de otra."],{a:1}),fn("t4",-168,42,["Bikes","Transici\xF3n"],["Swimmers become cyclists beside the pitch. The Saturday and Sunday areas are about 45 m apart.","Del nado a la bicicleta, junto a la cancha. Las zonas del s\xE1bado y del domingo est\xE1n a unos 45 m una de otra."],{a:1}),fn("t5",-140,28,["Finish","Meta"],["On the river side of the pitch. The Saturday and Sunday finish lines are about 35 m apart.","Del lado del r\xEDo de la cancha. Las metas del s\xE1bado y del domingo est\xE1n a unos 35 m una de otra."],{a:1,p:12})],body:ou},{id:"bahidora",main:1,name:"Bahidor\xE1",from:"2027-02-12",to:"2027-02-14",tickets:"https://bahidora.com/",set:mu,view:vu,viewTall:xu,note:["Set out as in February 2026","Como en febrero de 2026"],only:["borbollon","pozaazul"],tag:["Bahidor\xE1, 2026 map","Bahidor\xE1, mapa de 2026"],pins:gu,body:[...po.slice(0,-1),...fu,po[po.length-1]]},Hi("nocturno1",Tu,"2027-03-06",cu),{id:"clinica",name:["Open water clinic","Cl\xEDnica de aguas abiertas"],from:"2027-03-12",to:"2027-03-14",tickets:"https://stopexcuses.com.mx/product/clinica-de-aguas-abiertas/",body:uu},Hi("nado2",["River swim, 1\xA0km or 750\xA0m","Nado en r\xEDo, 1\xA0km o 750\xA0m"],"2027-05-15",zl),Hi("acuatlon1",Au,"2027-07-03",Vl),Hi("nado3",["River swim, 3 and 5 km","Nado en r\xEDo, 3 y 5 km"],"2027-08-07",du,{...Mu(),pins:Su("s4")}),Hi("nocturno2",Tu,"2027-09-25",hu),Hi("nado4",["River swim, 1\xA0km or 750\xA0m","Nado en r\xEDo, 1\xA0km o 750\xA0m"],"2027-10-16",zl),Hi("acuatlon2",Au,"2027-11-13",Vl)],Hl=[{title:["Organize an event here","Organiza un evento aqu\xED"],pages:_u},{title:["About the place","Sobre el lugar"],pages:[{id:"historia",name:["Stories of the park","Historias del parque"],sub:["Tarzan, The Supremes and the stakes in the river","Tarz\xE1n, The Supremes y las estacas del r\xEDo"],body:pu},{id:"servicios",name:["Power, water and waste","Luz, agua y basura"],sub:["The line, the canals and what is not public","La l\xEDnea, los canales y lo que no es p\xFAblico"],body:yu}]}];var Ke={deck:[.3,.2,.12],skirt:[.05,.05,.055],truss:[.3,.31,.32],black:[.03,.03,.034],cloth:[.8,.74,.6],wood:[.36,.23,.12],bamboo:[.52,.4,.19],fence:[.45,.46,.46],white:[.82,.8,.74]},Kn=[[.62,.05,.2],[.05,.34,.42],[.8,.42,.05],[.34,.1,.46],[.1,.36,.16]],Eu=[[.7,.18,.05],[.08,.26,.46],[.1,.36,.2],[.74,.52,.08],[.42,.44,.45],[.55,.08,.12],[.1,.42,.46],[.6,.58,.5]];function Cu(i,e,t){let n=!1;for(let s=0,a=i.length-1;s<i.length;a=s++)i[s][1]>t!=i[a][1]>t&&e<(i[a][0]-i[s][0])*(t-i[s][1])/(i[a][1]-i[s][1])+i[s][0]&&(n=!n);return n}function Ru(i,e){let t=i.hAt,n={},s=[],a=[],r=[],o=matchMedia("(prefers-reduced-motion:reduce)").matches,l=4177,c=()=>(l=l*16807%2147483647)/2147483647,d=null,p=i.yAt=(b,I)=>{if(Math.abs(b)<558&&Math.abs(I)<638)return t(b,I);if(!d){d=new Map;let he=i.D.gp;for(let ce=0;ce<he.length;ce+=3){if(Math.abs(he[ce])<540&&Math.abs(he[ce+2])<620||Math.abs(he[ce])>1500||Math.abs(he[ce+2])>1500)continue;let Re=Math.floor(he[ce]/60)+"_"+Math.floor(he[ce+2]/60);(d.get(Re)||d.set(Re,[]).get(Re)).push(ce)}}let q=0,ee=0,se=i.D.gp,W=Math.floor(b/60),ie=Math.floor(I/60);for(let he=-1;he<=1;he++)for(let ce=-1;ce<=1;ce++)for(let Re of d.get(W+he+"_"+(ie+ce))||[]){let fe=1/((se[Re]-b)**2+(se[Re+2]-I)**2+.5)**2;q+=fe,ee+=fe*se[Re+1]}return q?ee/q:t(b,I)},h=(b,I)=>{let q=Math.floor((b+900)/150)+"_"+Math.floor((I+900)/150);return n[q]||(n[q]=new ws)},u=(b,I,q,ee,se,W,ie)=>{let he=b.p(I,q,ee);s.push([he[0],he[1],he[2],se,W,ie])},M=b=>b.map(I=>Math.min(1,I*1.25+.1)),L=(b,I,q,ee,se)=>{let W=null;for(let ie=0;ie<=se;ie++){let he=ie/se,ce=[I[0]+(q[0]-I[0])*he,I[1]+(q[1]-I[1])*he-ee*4*he*(1-he),I[2]+(q[2]-I[2])*he];W&&b.bar(W,ce,.01,Z.rope,Ke.black,3),ie&&ie<se&&b.box(ce[0],ce[1]-.08,ce[2],.05,.07,.05,Z.lamp,[1,.72,.36]),ie%5===2&&u(b,ce[0],ce[1],ce[2],.5,6),W=ce}},_=(b,I,q)=>{let ee=-1e9,se=Math.cos(b.r*Math.PI/180),W=Math.sin(b.r*Math.PI/180);for(let ie of[-.5,0,.5])for(let he of[-.5,0,.5])ee=Math.max(ee,t(b.x+ie*I*se-he*q*W,b.z+ie*I*W+he*q*se));return ee},v=(b,I,q,ee,se,W=.42)=>{for(let he of[-1,1])for(let ce of[-1,1])b.post(I+he*W/2,q+ce*W/2,ee,se,.035,Z.metal,Ke.truss,4);let ie=Math.max(2,Math.round((se-ee)/.9));for(let he=0;he<ie;he++){let ce=ee+(se-ee)*he/ie,Re=ee+(se-ee)*(he+1)/ie;for(let fe of[-1,1])b.bar([I-W/2,he%2?Re:ce,q+fe*W/2],[I+W/2,he%2?ce:Re,q+fe*W/2],.018,Z.metal,Ke.truss,3);for(let fe of[-1,1])b.bar([I+fe*W/2,he%2?Re:ce,q-W/2],[I+fe*W/2,he%2?ce:Re,q+W/2],.018,Z.metal,Ke.truss,3)}},$=(b,I,q,ee=.42)=>{let se=Math.hypot(q[0]-I[0],q[2]-I[2])||1,W=-(q[2]-I[2])/se*ee/2,ie=(q[0]-I[0])/se*ee/2;for(let ce of[-1,1])for(let Re of[0,ee])b.bar([I[0]+W*ce,I[1]+Re,I[2]+ie*ce],[q[0]+W*ce,q[1]+Re,q[2]+ie*ce],.032,Z.metal,Ke.truss,4);let he=Math.round(se/.8);for(let ce=0;ce<he;ce++){let Re=ce/he,fe=(ce+1)/he,Ae=(Q,De,Ce)=>[I[0]+(q[0]-I[0])*Q+W*Ce,I[1]+(q[1]-I[1])*Q+De,I[2]+(q[2]-I[2])*Q+ie*Ce];for(let Q of[-1,1])b.bar(Ae(Re,ce%2?ee:0,Q),Ae(fe,ce%2?0:ee,Q),.016,Z.metal,Ke.truss,3)}},j=(b,I,q,ee,se,W=1.1)=>{for(let ie=0;ie<se;ie++)b.box(I,q+ie*.62,ee,W,.58,.9,Z.flat,Ke.black),b.poly([[I-W*.42,q+ie*.62+.06,ee+.46],[I+W*.42,q+ie*.62+.06,ee+.46],[I+W*.42,q+ie*.62+.52,ee+.46],[I-W*.42,q+ie*.62+.52,ee+.46]],Z.flat,[.09,.09,.1])},C=[],H=b=>{let I=h(b.x,b.z).at(b.x,0,b.z,b.r),q=_(b,b.w,b.d),ee=t(b.x,b.z),se=Kn[(b.hue||0)%Kn.length],W=b.w,ie=b.d;if(b.kind==="cube"){let he=q+b.h;I.box(0,ee-.5,0,W,q+.35-ee+.5,ie,Z.wood,Ke.deck);for(let ce of[-1,1])for(let Re of[-1,1])v(I,ce*(W/2),Re*(ie/2),ee-.2,he,.55);for(let ce of[-1,1])$(I,[-W/2,he,ce*ie/2],[W/2,he,ce*ie/2],.55),$(I,[ce*W/2,he,-ie/2],[ce*W/2,he,ie/2],.55);I.box(0,q+.4,-ie/2+.1,W-.8,b.h-.6,.14,Z.flat,Ke.black);for(let ce of[-1,1])I.box(ce*(W/2-.1),q+.4,-ie*.12,.14,b.h-.6,ie*.7,Z.flat,Ke.black);for(let ce=0;ce<8;ce++)I.box((ce-3.5)*(W-2)/8,q+.8+ce%3*.5,-ie/2+.24,.16,b.h-2.4,.06,Z.lamp,ce%2?[.95,.25,.75]:[.35,.55,1]);I.box(0,q+.35,-ie*.12,3,1.05,.9,Z.wood,Ke.wood);for(let ce of[-1,1])j(I,ce*(W/2+1.4),ee,ie/2-.3,6,1.4),j(I,ce*(W/2+1.4),ee,-ie/2+.6,4,1.2);for(let ce=0;ce<8;ce++)C.push([I.p((ce/7-.5)*(W-1),he,(ce%2?1:-1)*ie/2),ce%2?0:3,ce,.8].map((Re,fe)=>fe===1?Kn[Re]:Re));u(I,0,q+2,ie/2+2,1.4,16,M(se)),u(I,-4,q+2,ie/2+10,1.4,17,M(Kn[0])),u(I,4,q+2,ie/2+17,1.2,17,M(Kn[1])),a.push({x:b.x,z:b.z,w:W+3,d:ie,r:b.r})}else if(b.kind==="den"){let Re=(fe,Ae)=>{let Q=fe/9*Math.PI,De=Ae/7,Ce=Math.sin(Math.acos(Math.min(1,De*.92)));return[Math.cos(Q)*W/2*Ce,ee-.1+Math.sin(Q)*b.h*Ce,ie/2-De*ie]};for(let fe=0;fe<7;fe++)for(let Ae=0;Ae<9;Ae++){let Q=[Re(Ae,fe),Re(Ae+1,fe),Re(Ae+1,fe+1),Re(Ae,fe+1)],De=[.05+c()*.05,.13+c()*.09,.03+c()*.03];I.poly(Q,Z.canvas,De),I.poly(Q.slice().reverse(),Z.canvas,De.map(Ce=>Ce*.6))}for(let fe of[0,3,5]){let Ae=null;for(let Q=0;Q<=9;Q++){let De=Re(Q,fe);Ae&&I.bar(Ae,De,.09,Z.bamboo,Ke.bamboo,5),Ae=De}}I.box(0,ee,-.5,2.6,1.05,.8,Z.wood,Ke.wood);for(let fe of[-1,1])j(I,fe*(W/2+.9),ee,ie/2-.2,4,1.1);for(let fe=0;fe<9;fe++){let Ae=Re(fe,0);I.box(Ae[0]*.94,Ae[1]*1-.2,Ae[2]+.05,.12,.12,.12,Z.lamp,[1,.72,.36])}for(let fe=0;fe<4;fe++)C.push([I.p((fe/3-.5)*(W-3),ee+b.h*.7,ie/2),se,fe,.5]);u(I,0,q+2,ie/2,1.2,11),u(I,0,q+2,ie/2+7,1.4,16,M(se)),a.push({x:b.x,z:b.z,w:W,d:ie,r:b.r})}else if(b.big){let he=q+1.35,ce=he+b.h;I.box(0,ee-.6,0,W,he-ee+.6,ie,Z.wood,Ke.deck),I.box(0,ee-.6,0,W+.06,he-ee+.5,ie+.06,Z.flat,Ke.skirt,"tb");for(let Ce of[-1,1])for(let Y of[-1,1])v(I,Ce*(W/2-.3),Y*(ie/2-.3),ee-.2,ce,.6);$(I,[-W/2,ce,ie/2-.3],[W/2,ce,ie/2-.3],.6),$(I,[-W/2,ce,-ie/2+.3],[W/2,ce,-ie/2+.3],.6);for(let Ce of[-1,1])$(I,[Ce*(W/2-.3),ce,-ie/2],[Ce*(W/2-.3),ce,ie/2],.6);let Re=[[-W/2-.8,ce+.75,ie/2+1.4],[W/2+.8,ce+.75,ie/2+1.4],[W/2+.8,ce+.65,-ie/2-.4],[-W/2-.8,ce+.65,-ie/2-.4]],fe=[0,ce+2.6,0];for(let Ce=0;Ce<4;Ce++){let Y=[Re[Ce],Re[(Ce+1)%4],fe];I.poly(Y,Z.canvas,Ke.cloth),I.poly(Y.slice().reverse(),Z.canvas,Ke.cloth.map(T=>T*.7))}I.box(0,he,-ie/2+.5,W-1.6,b.h-.2,.18,Z.flat,Ke.black);for(let Ce=0;Ce<9;Ce++)for(let Y=0;Y<4;Y++)if((Ce*7+Y*3)%5<3){let T=(Ce-4)*(W-3)/9,oe=he+.9+Y*(b.h-1.6)/4;I.box(T,oe,-ie/2+.66,(W-3)/9*.82,(b.h-1.6)/4*.8,.06,Z.canvas,Kn[(Ce+Y)%5].map(ue=>ue*.9))}I.box(0,he,.2,3.6,1.05,1,Z.wood,Ke.wood);for(let Ce of[-1,1])j(I,Ce*(W/2+1.3),ee,ie/2-.5,8,1.5),v(I,Ce*(W/2+1.3),ie/2-1.7,ee,ce-.4,.5),I.box(Ce*(W*.3),he,ie/2-.6,1.1,.42,.7,Z.flat,Ke.black);for(let Ce=0;Ce<=16;Ce++){let Y=(Ce/16-.5)*(W+4);if(I.post(Y,ie/2+3,ee,ee+1.15,.03,Z.metal,Ke.fence,4),Ce<16)for(let T of[.25,1.1])I.bar([Y,ee+T,ie/2+3],[Y+(W+4)/16,ee+T,ie/2+3],.022,Z.metal,Ke.fence,3)}let Ae=ie/2+(b.foh||24),Q=I.p(0,0,Ae),De=t(Q[0],Q[2]);for(let Ce of[-1,1])for(let Y of[-1,1])I.post(Ce*2,Ae+Y*1.6,De,De+2.7,.05,Z.metal,Ke.truss,4);for(let[Ce,Y]of[[[-2.2,-1.8],[2.2,-1.8]],[[2.2,-1.8],[2.2,1.8]],[[2.2,1.8],[-2.2,1.8]],[[-2.2,1.8],[-2.2,-1.8]]]){let T=[[Y[0],De+2.6,Ae+Y[1]],[Ce[0],De+2.6,Ae+Ce[1]],[0,De+3.6,Ae]];I.poly(T,Z.canvas,Ke.black),I.poly(T.slice().reverse(),Z.canvas,Ke.black)}I.box(0,De,Ae,3.2,1,.9,Z.flat,Ke.black);for(let Ce=0;Ce<7;Ce++)C.push([I.p((Ce/6-.5)*(W-1.5),ce-.1,ie/2-.4),se,Ce,1]);u(I,0,he+2,ie/2+2,1.1,16);for(let[Ce,Y,T]of[[-W*.55,4,0],[W*.55,4,3],[-9,18,1],[9,18,0],[0,32,3]])u(I,Ce,he+2,ie/2+Y,1.5,19,M(Kn[T]));a.push({x:b.x,z:b.z,w:W+4,d:ie,r:b.r})}else{let he=q+.45,ce=he+b.h;I.box(0,ee-.5,0,W,he-ee+.5,ie,Z.wood,Ke.deck);for(let fe of[-1,1])for(let Ae of[-1,1])I.post(fe*(W/2-.2),Ae*(ie/2-.2),ee,ce+(Ae<0?.8:0),.11,Z.bamboo,Ke.bamboo,6);for(let fe of[-1,1])I.bar([-W/2,ce+(fe<0?.8:0),fe*(ie/2-.2)],[W/2,ce+(fe<0?.8:0),fe*(ie/2-.2)],.08,Z.bamboo,Ke.bamboo,6);for(let fe=0;fe<=6;fe++)I.bar([(fe/6-.5)*W,ce+.8,-ie/2],[(fe/6-.5)*W,ce,ie/2+.6],.05,Z.bamboo,Ke.bamboo,4);for(let fe=0;fe<4;fe++){let Ae=(fe/4-.5)*W,Q=((fe+1)/4-.5)*W,De=[[Ae,ce+.1,ie/2+.5],[Q,ce+.1,ie/2+.5],[Q,ce+.9,-ie/2],[Ae,ce+.9,-ie/2]],Ce=fe%2?se:Ke.cloth;I.poly(De,Z.canvas,Ce),I.poly(De.slice().reverse(),Z.canvas,Ce.map(Y=>Y*.75))}I.box(0,he,-ie*.05,2.6,1.02,.8,Z.wood,Ke.wood),I.box(0,he+1.02,-ie*.05,1.5,.12,.5,Z.flat,Ke.black);for(let fe of[-1,1])j(I,fe*(W/2+.9),ee,ie/2-.2,4,1);let Re=[[-W/2-3,ee+3.6,ie/2+9],[W/2+3,ee+3.6,ie/2+9]];for(let fe of Re){let Ae=I.p(fe[0],0,fe[2]),Q=t(Ae[0],Ae[2]);i.lvAt(Ae[0],Ae[2])<Q&&!i.poolAt(Ae[0],Ae[2])&&(I.post(fe[0],fe[2],Q,Q+3.7,.06,Z.wood,Ke.wood,5),L(I,[fe[0]>0?W/2:-W/2,ce,ie/2],[fe[0],Q+3.6,fe[2]],.5,14))}for(let fe=0;fe<4;fe++)C.push([I.p((fe/3-.5)*(W-1),ce,ie/2),se,fe,.55]);u(I,0,he+1.5,ie/2+1,.8,8),u(I,0,he+1.5,ie/2+4,1.5,16,M(se)),a.push({x:b.x,z:b.z,w:W,d:ie,r:b.r})}},y=b=>{let I=b.p.map(De=>De[0]),q=b.p.map(De=>De[1]),ee=Math.min(...I),se=Math.max(...I),W=Math.min(...q),ie=Math.max(...q),he=(b.r||0)*Math.PI/180,ce=b.gap||5.2,Re=0,fe=(ee+se)/2,Ae=(W+ie)/2,Q=Math.hypot(se-ee,ie-W)/2;for(let De=-Q;De<Q;De+=ce)for(let Ce=-Q;Ce<Q;Ce+=ce*(Math.round((Ce+Q)/ce)%3===2?1.5:1)){let Y=fe+De*Math.cos(he)-Ce*Math.sin(he)+(c()-.5)*1.1,T=Ae+De*Math.sin(he)+Ce*Math.cos(he)+(c()-.5)*1.1;if(Re>=(b.max||900)||!Cu(b.p,Y,T)||c()<.1||Math.abs(Y)<552&&Math.abs(T)<632&&(i.lvAt(Y,T)>t(Y,T)-.15||i.poolAt(Y,T)||!i.treeFree(Y,T,1.5)||i.wall(Y,T,2.2)||e.keep.some(Le=>Math.hypot(Le[0]-Y,Le[1]-T)<Le[2])))continue;let ue=h(Y,T).at(Y,0,T,b.bell?b.r||0:c()*360),ve=i.yAt(Y,T);if(b.bell)ue.cone(2.4,ve+.6,2.1,Z.canvas,[.74,.6,.36],10,0,0,0,6.2832,.34),ue.poly([[.6,ve,2.35],[-.6,ve,2.35],[0,ve+1.7,1.6]].reverse(),Z.dark,[.08,.05,.03]);else{let Le=1.15+c()*.75,Fe=Eu[Math.floor(c()*Eu.length)],Se=1.1+Le*.22,V=null;for(let pe=0;pe<=6;pe++){let Me=pe/6*6.2832,we=[[Math.cos(Me)*Le,ve,Math.sin(Me)*Le],[Math.cos(Me)*Le*.72,ve+Se*.72,Math.sin(Me)*Le*.72]];if(V){let Te=Fe.map(Ie=>Ie*(pe%2?1:.82));ue.poly([we[0],V[0],V[1],we[1]],Z.canvas,Te),ue.poly([we[1],V[1],[0,ve+Se,0]],Z.canvas,Te)}V=we}}Re++,Re%9===0&&s.push([Y,ve+1,T,.35,5])}return Re},P=b=>{let I=b.p.map(Re=>Re[0]),q=b.p.map(Re=>Re[1]),ee=(Math.min(...I)+Math.max(...I))/2,se=(Math.min(...q)+Math.max(...q))/2,W=Math.hypot(Math.max(...I)-ee,Math.max(...q)-se),ie=(b.r||0)*Math.PI/180,he=[[.75,.75,.74],[.12,.12,.13],[.4,.42,.44],[.45,.05,.04],[.06,.12,.28],[.62,.6,.55]],ce=0;for(let Re=-W;Re<W;Re+=Math.round((Re+W)/8)%2?11:5.2)for(let fe=-W;fe<W;fe+=2.75){let Ae=ee+fe*Math.cos(ie)-Re*Math.sin(ie),Q=se+fe*Math.sin(ie)+Re*Math.cos(ie);if(ce>=(b.max||700)||!Cu(b.p,Ae,Q)||c()<.22||Math.abs(Ae)<552&&Math.abs(Q)<632&&(!i.treeFree(Ae,Q,1.8)||i.lvAt(Ae,Q)>t(Ae,Q)-.1))continue;let De=h(Ae,Q).at(Ae,0,Q,b.r||0),Ce=i.yAt(Ae,Q)+.04,Y=he[Math.floor(c()*6)];De.box(0,Ce+.26,0,1.78,.62,4.2,Z.metal,Y),De.box(0,Ce+.88,-.25,1.5,.52,2.2,Z.glass,[.05,.06,.07],"t"),De.poly([[-.75,Ce+1.4,.85],[.75,Ce+1.4,.85],[.75,Ce+1.4,-1.35],[-.75,Ce+1.4,-1.35]],Z.metal,Y),ce++}return ce},f=b=>{let I=h(b.x,b.z).at(b.x,0,b.z,b.r),q=i.yAt(b.x,b.z),ee=b.w||7;for(let se of[-1,1])v(I,se*ee/2,0,q-.2,q+4.6,.7);$(I,[-ee/2-.3,q+4.5,0],[ee/2+.3,q+4.5,0],.7),I.box(0,q+3.45,0,ee-.8,1.05,.1,Z.canvas,Kn[b.hue||0]);for(let se=0;se<5;se++)I.box((se-2)*(ee-2)/5,q+3.7,.09,.7,.5,.06,Z.lamp,[1,.72,.36]);u(I,0,q+3,0,1.6,13)},w=b=>{for(let I=0;I<b.n;I++){let q=h(b.x,b.z).at(b.x,0,b.z,b.r),ee=(I-(b.n-1)/2)*4.1,se=q.p(ee,0,0);if(i.lvAt(se[0],se[2])>t(se[0],se[2])||i.wall(se[0],se[2],1.6)||!i.treeFree(se[0],se[2],1))continue;let W=i.yAt(se[0],se[2]),ie=I%2?Kn[(I+(b.hue||0))%5]:Ke.cloth;for(let Re of[-1.8,1.8])for(let fe of[-1.4,1.4])q.post(ee+Re,fe,W,W+2.5,.04,Z.metal,Ke.white,4);let he=[[ee-2,W+2.4,1.6],[ee+2,W+2.4,1.6],[ee+2,W+2.4,-1.6],[ee-2,W+2.4,-1.6]],ce=[ee,W+3.4,0];for(let Re=0;Re<4;Re++){let fe=[he[Re],he[(Re+1)%4],ce];q.poly(fe,Z.canvas,ie),q.poly(fe.slice().reverse(),Z.canvas,ie)}q.box(ee,W,1.1,3.4,1.02,.55,Z.wood,Ke.wood),u(q,ee,W+2.2,0,.9,6)}},O=(b,I,q)=>{let ee=I/2;for(let se=1;se<b.length;se++){let W=b[se-1],ie=b[se],he=Math.hypot(ie[0]-W[0],ie[1]-W[1])||1e-6;for(;ee<=he;)q(W[0]+(ie[0]-W[0])*ee/he,W[1]+(ie[1]-W[1])*ee/he,Math.atan2(ie[0]-W[0],-(ie[1]-W[1]))),ee+=I;ee-=he}},X=b=>O(b.p,b.gap||5,(I,q,ee)=>{let se=h(I,q).at(I,0,q,ee*180/Math.PI),W=t(I,q),ie=b.w||1.55,he=2.05,ce=22,Re=Ae=>{let Q=Ae/ce;return Q<.28?[-ie,W+he*Q/.28,0]:Q>.72?[ie,W+he*(1-Q)/.28,0]:[-ie*Math.cos((Q-.28)/.44*Math.PI),W+he+ie*.86*Math.sin((Q-.28)/.44*Math.PI),0]},fe=null;for(let Ae=0;Ae<=ce;Ae++){let Q=Re(Ae);if(fe){se.bar(fe,Q,.13,Z.wood,[.17,.13,.07],5);let De=[(fe[0]+Q[0])/2,(fe[1]+Q[1])/2,0];for(let Ce=0;Ce<9;Ce++){let Y=c()*6.28,T=(c()-.5)*1.2,oe=.34+c()*.42,ue=Math.cos(Y)*oe,ve=Math.sin(Y)*oe*.7,Le=T*oe+.05,Fe=.55+c()*.6,Se=[.4*Fe,.33*Fe,.19*Fe],V=.028+c()*.02,pe=[De[0]+ue,De[1]+Le,ve],Me=[-ve/oe*V,V*.8,ue/oe*V],we=[[De[0]-Me[0],De[1]-Me[1],-Me[2]],[De[0]+Me[0],De[1]+Me[1],Me[2]],pe];se.poly(we,Z.canvas,Se),se.poly(we.slice().reverse(),Z.canvas,Se)}for(let Ce of[-1,1]){let Y=[fe[0]*.93,fe[1]-.02,Ce*.15],T=[Q[0]*.93,Q[1]-.02,Ce*.15];se.bar(Y,T,.022,Z.lamp,[1,.86,.55],4)}}fe=Q}u(se,0,W+2.3,0,.85,6.5,[1,.84,.55]),u(se,0,W+.9,0,.5,4.5,[1,.84,.55])}),te=b=>{let[I,q]=[b.a,b.b],ee=h(I[0],I[1]).at(0,0,0,0),se=b.h||3.9;for(let W of[I,q])b.free||ee.post(W[0],W[1],t(W[0],W[1]),t(W[0],W[1])+se,.05,Z.wood,Ke.wood,5);L(ee,[I[0],t(...I)+se,I[1]],[q[0],t(...q)+se,q[1]],.7,Math.max(8,Math.round(Math.hypot(I[0]-q[0],I[1]-q[1])/.75)))},R=b=>{for(let I=1;I<b.p.length;I++){let q=b.p[I-1],ee=b.p[I],se=Math.hypot(ee[0]-q[0],ee[1]-q[1])||1,W=-(ee[1]-q[1])/se*b.w/2,ie=(ee[0]-q[0])/se*b.w/2,he=Math.max(1,Math.round(se/.45)),ce=h(q[0],q[1]).at(0,0,0,0);for(let Re of[-1,1])for(let fe=0;fe<he;fe++){let Ae=(fe+.5)/he,Q=q[0]+(ee[0]-q[0])*Ae+W*Re,De=q[1]+(ee[1]-q[1])*Ae+ie*Re,Ce=i.under(q[0]+(ee[0]-q[0])*Ae,q[1]+(ee[1]-q[1])*Ae).g,Y=Ce+(b.y||1.02)-.1*Math.sin(fe*1.1)**2;ce.box(Q,Y,De,.032,.032,.032,Z.lamp,[1,.8,.45]),fe%7===3&&u(ce,Q,Y,De,.42,5,[1,.8,.45])}}},N=b=>{let I=h(b.x,b.z).at(b.x,0,b.z,b.r),q=t(b.x,b.z),ee=b.w||3.2;for(let W of[-1,1])for(let ie of[-1,1])I.post(W*ee/2,ie*1.1,q-.1,q+2.5,.06,Z.wood,Ke.wood,4);I.box(0,q,1.05,ee,1.02,.09,Z.wood,[.4,.25,.12]),I.box(0,q+1.02,1,ee+.12,.06,.42,Z.wood,[.48,.32,.17]),I.box(0,q,-1.1,ee,2.4,.06,Z.wood,[.42,.28,.15]);for(let W of[-1,1])I.box(W*ee/2,q,0,.06,1.05,2.1,Z.wood,[.4,.26,.13]);let se=[[-ee/2-.3,q+2.45,1.5],[ee/2+.3,q+2.45,1.5],[ee/2+.3,q+2.85,-1.4],[-ee/2-.3,q+2.85,-1.4]];I.poly(se,Z.wood,[.36,.23,.12]),I.poly(se.slice().reverse(),Z.wood,[.3,.19,.1]);for(let W=0;W<9;W++)I.box((W/8-.5)*ee,q+2.36-.05*(W%2),1.46,.07,.08,.07,Z.lamp,[1,.76,.4]);for(let W=0;W<7;W++)I.box((W/6-.5)*ee*.9,q+1.1,1.18,.05,.05,.05,Z.lamp,[1,.8,.46]);u(I,0,q+2.1,.6,1.1,7),a.push({x:b.x,z:b.z,w:ee,d:2.4,r:b.r})},m=b=>{for(let[I,q,ee]of b){let se=h(I,q).at(I,0,q,ee),W=t(I,q)+.03,ie=[[.62,.18,.12],[.1,.3,.36],[.7,.46,.12]][Math.floor(Math.abs(I*7+q))%3];se.poly([[-1.5,W,1.2],[1.5,W,1.2],[1.5,W,-1.2],[-1.5,W,-1.2]],Z.canvas,ie),se.box(0,W+.26,0,1.3,.05,.7,Z.wood,[.5,.34,.18]);for(let he of[-.55,.55])for(let ce of[-.25,.25])se.box(he,W,ce,.05,.27,.05,Z.wood,[.4,.26,.13]);for(let[he,ce]of[[-.4,.75],[.4,.75],[-.4,-.75],[.4,-.75]])se.box(he,W,ce,.42,.1,.42,Z.canvas,[.74,.66,.5]);se.box(.2,W+.31,0,.11,.17,.11,Z.lamp,[1,.7,.34]),u(se,.2,W+.6,0,.6,4)}},g=b=>{for(let[I,q,ee]of b.p){let se=h(I,q).at(I,0,q,ee||0),W=t(I,q);se.box(0,W+.72,0,1.7,.05,.76,Z.wood,[.5,.34,.18]);for(let ie of[-1,1]){se.box(0,W+.42,ie*.72,1.6,.05,.26,Z.wood,[.48,.32,.17]);for(let he of[-1,1])se.bar([ie*.62,W,he*.34],[ie*.62,W+.74,-he*.3],.045,Z.wood,[.42,.28,.15],4);se.box(ie*.55,W,.72,.06,.42,.2,Z.wood,Ke.wood),se.box(ie*.55,W,-.72,.06,.42,.2,Z.wood,Ke.wood)}se.box(0,W+.77,0,.09,.12,.09,Z.lamp,[1,.7,.34])}},x=b=>{for(let I=0;I<b.n;I++){let q=h(b.x,b.z).at(b.x,0,b.z,b.r),ee=(I-(b.n-1)/2)*1.22,se=q.p(ee,0,0);if(i.lvAt(se[0],se[2])>t(se[0],se[2])||i.wall(se[0],se[2],.8)||!i.treeFree(se[0],se[2],.5))continue;let W=i.yAt(se[0],se[2]),ie=I%4===3?[.42,.46,.48]:[.05,.2,.34];q.box(ee,W,0,1.12,2.2,1.12,Z.canvas,ie),q.box(ee,W+.12,.57,.72,1.86,.04,Z.canvas,[.62,.66,.66]),q.box(ee,W+2.2,0,1.18,.12,1.18,Z.canvas,[.7,.72,.7]),(I===0||I===b.n-1)&&u(q,ee,W+2.4,.8,.7,6)}},A=b=>{let I=h(b.x,b.z).at(b.x,0,b.z,b.r),q=i.yAt(b.x,b.z);if(i.lvAt(b.x,b.z)>t(b.x,b.z)||!i.treeFree(b.x,b.z,1.2)||i.wall(b.x,b.z,2))return;for(let he of[-2,2])for(let ce of[-1.6,1.6])I.post(he,ce,q,q+2.5,.05,Z.metal,Ke.white,4);let ee=[[-2.2,q+2.4,1.8],[2.2,q+2.4,1.8],[2.2,q+2.4,-1.8],[-2.2,q+2.4,-1.8]],se=[0,q+3.7,0],W=[.86,.86,.84];for(let he=0;he<4;he++){let ce=[ee[he],ee[(he+1)%4],se];I.poly(ce,Z.canvas,W),I.poly(ce.slice().reverse(),Z.canvas,W)}I.box(0,q,-1.75,4.2,2.4,.05,Z.canvas,W);for(let he of[-1,1])I.box(he*2.1,q,-.2,.05,2.4,3,Z.canvas,W);let ie=[.72,.03,.03];I.box(0,q+1.95,1.86,.9,.26,.06,Z.canvas,ie),I.box(0,q+1.63,1.86,.26,.9,.06,Z.canvas,ie),I.box(0,q+.45,-.4,.8,.12,2,Z.canvas,[.5,.56,.6]),u(I,0,q+2.2,1.2,1.3,8,[1,.95,.85])},E=b=>{let I=[];for(let se=1;se<b.p.length;se++){let W=b.p[se-1],ie=b.p[se],he=Math.max(1,Math.round(Math.hypot(ie[0]-W[0],ie[1]-W[1])/5));for(let ce=se>1?1:0;ce<=he;ce++)I.push([W[0]+(ie[0]-W[0])*ce/he,W[1]+(ie[1]-W[1])*ce/he])}let q=(b.w||2.6)/2+.5,ee=[null,null];I.forEach((se,W)=>{let ie=I[Math.max(W-1,0)],he=I[Math.min(W+1,I.length-1)],ce=Math.hypot(he[0]-ie[0],he[1]-ie[1])||1,Re=-(he[1]-ie[1])/ce*q,fe=(he[0]-ie[0])/ce*q,Ae=h(se[0],se[1]).at(0,0,0,0);[-1,1].forEach((Q,De)=>{let Ce=se[0]+Re*Q,Y=se[1]+fe*Q,T=i.under(Ce,Y);if(T.w>T.g+.05){ee[De]=null;return}let oe=T.g;Ae.post(Ce,Y,oe,oe+1.5,.03,Z.wood,Ke.wood,4);let ue=[Ce,oe+1.45,Y];if(ee[De]){let ve=ee[De];for(let Le=1;Le<12;Le++){let Fe=Le/12;Ae.box(ve[0]+(ue[0]-ve[0])*Fe,ve[1]+(ue[1]-ve[1])*Fe-.34*4*Fe*(1-Fe)-.03,ve[2]+(ue[2]-ve[2])*Fe,.05,.06,.05,Z.lamp,[1,.72,.36])}}ee[De]=ue}),s.push([se[0],1,se[1],.85,6])})},F=b=>{let I=h(b.x,b.z).at(b.x,0,b.z,0),q=i.yAt(b.x,b.z);for(let ee=0;ee<9;ee++){let se=ee/9*6.283;I.box(Math.cos(se)*.75,q,Math.sin(se)*.75,.34,.22,.34,Z.stone,[.3,.29,.27])}for(let ee=0;ee<5;ee++){let se=ee/5*6.283;I.bar([Math.cos(se)*.5,q+.05,Math.sin(se)*.5],[0,q+.62,0],.07,Z.wood,[.16,.1,.06],5)}{let ee=b.big?1.9:1;if(b.big)for(let se=0;se<8;se++){let W=se/8*6.283+.3;I.bar([Math.cos(W)*.95,q+.05,Math.sin(W)*.95],[0,q+1.35,0],.09,Z.wood,[.16,.1,.06],5)}I.cone(.3*ee,q+.12,.85*ee,Z.lamp,[1,.55,.16],7),I.cone(.17*ee,q+.2,1.25*ee,Z.lamp,[1,.74,.3],6)}for(let ee=0;ee<10;ee++){let se=ee/10*6.283+.2,W=3.6+ee%2*.5;I.box(Math.cos(se)*W,q,Math.sin(se)*W,.9,.38,.34,Z.wood,Ke.wood)}s.push([b.x,1,b.z,b.big?2.4:1.6,b.big?17:11,[1,.46,.14]])},D=b=>{for(let[I,q]of b){let ee=i.under(I,q);if(ee.w<ee.g)continue;let se=h(I,q).at(I,0,q,0);se.cone(.5,ee.w-.02,.55,Z.canvas,[.92,.26,.03],9),se.cone(.5,ee.w+0,-.25,Z.canvas,[.92,.26,.03],9)}};e.keep=e.keep||[];let S={};for(let b of e.stages||[])H(b);for(let b of e.camps||[])S[b.id]=y(b);for(let b of e.cars||[])S[b.id]=P(b);for(let b of e.gates||[])f(b);for(let b of e.paths||[])E(b);for(let b of e.fires||[])F(b);e.buoys&&D(e.buoys);for(let b of e.stalls||[])w(b);for(let b of e.cabins||[])x(b);for(let b of e.arches||[])X(b);for(let b of e.festoons||[])te(b);for(let b of e.rails||[])R(b);for(let b of e.huts||[])N(b);e.tables&&g({p:e.tables}),e.mats&&m(e.mats);for(let b of e.aid||[])A(b);let U=new jt,z=new jt,J=new jt;i.meshParts(n,U,z,J);let K=[],G=[],k=[];for(let[b,I,q,ee]of C){let se=(q*2.4+b[0])%6.28,W=[Math.cos(se)*(.2+.16*(q%3)),1,Math.sin(se)*(.2+.16*(q%3))],ie=34*ee+10;for(let he=0;he<2;he++){let ce=he?[1,0,0]:[0,0,1],Re=.16,fe=3.4*ee+1.5,Ae=[[b[0]-ce[0]*Re,b[1],b[2]-ce[2]*Re],[b[0]+ce[0]*Re,b[1],b[2]+ce[2]*Re],[b[0]+W[0]*ie+ce[0]*fe,b[1]+ie,b[2]+W[2]*ie+ce[2]*fe],[b[0]+W[0]*ie-ce[0]*fe,b[1]+ie,b[2]+W[2]*ie-ce[2]*fe]],Q=[[-1,0],[1,0],[1,1],[-1,1]];for(let De of[0,1,2,0,2,3])K.push(...Ae[De]),G.push(...I),k.push(...Q[De],q+b[0]*.1)}}let ne=null;if(K.length){let b=new vt;b.setAttribute("position",new gt(K,3)),b.setAttribute("col",new gt(G,3)),b.setAttribute("ru",new gt(k,3)),b.computeBoundingSphere();let I=new ut({glslVersion:Pt,transparent:!0,depthWrite:!1,side:Ct,blending:gs,blendSrc:Fi,blendDst:Fi,blendEquation:Rn,uniforms:Object.assign({uMove:{value:o?0:1}},i.U),vertexShader:wt+"in vec3 col,ru;uniform float uMove;out vec3 vC,vR;void main(){vec3 p=position;float a=ru.y*uMove;p.x+=sin(uTime*.35+ru.z*2.)*6.*a;p.z+=cos(uTime*.29+ru.z*3.)*6.*a;vC=col;vR=ru;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:wt+"in vec3 vC,vR;layout(location=0) out vec4 oC;void main(){float e=1.-abs(vR.x);float a=e*e*pow(1.-vR.y,1.6)*uNight*1.15;oC=vec4(sqrt(vC)*a,0.);}"});ne=new ht(b,I),ne.renderOrder=30,ne.matrixAutoUpdate=!1,U.add(ne)}i.scene.add(U),i.shadowNear.add(z),i.shadowFar.add(J);let ae={count:S,lights:s,show(b){U.visible=z.visible=J.visible=b;for(let I of a){let q=i.solids.indexOf(I);b&&q<0&&i.solids.push(I),!b&&q>=0&&i.solids.splice(q,1)}i.lampMap(b?s:[]),i.env.redo(),i.touched()},ray:ne};return ae.show(!1),ae}var Wi=i=>document.querySelector(i),Tt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},qg=[["January","February","March","April","May","June","July","August","September","October","November","December"],["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]],Iu=()=>{let i=/[?&]today=(\d{4}-\d\d-\d\d)(?:T(\d\d:\d\d))?/.exec(location.search);if(i)return[i[1],i[2]||"12:00"];try{let e={};for(let t of new Intl.DateTimeFormat("en-US",{timeZone:"America/Mexico_City",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date))e[t.type]=t.value;return[`${e.year}-${e.month}-${e.day}`,`${e.hour}:${e.minute}`]}catch{let e=new Date(Date.now()-216e5).toISOString();return[e.slice(0,10),e.slice(11,16)]}},Xg=()=>Iu()[0],mo=i=>Date.parse(i+"T00:00:00Z")/864e5;function Wl(i,e){let t=Wi("#ev"),n=Wi("#evh"),s=Wi("#evtext"),a=Wi("#evback"),r=Wi("#evb"),o=Wi("#evbar"),l={active:null,page:null},c=new Map,d=null,p=null,h=y=>y==null?"":typeof y=="string"?y:y[e.lang()]??y[0],u=y=>{let P=e.lang(),[f,w,O]=y.from.split("-").map(Number),[X,te,R]=y.to.split("-").map(Number),N=qg[P];if(y.from===y.to)return P?`${O} de ${N[w-1]} de ${f}`:`${O} ${N[w-1]} ${f}`;if(w===te&&f===X)return P?`${O} al ${R} de ${N[te-1]} de ${X}`:`${O} to ${R} ${N[te-1]} ${X}`;let m=f===X?"":P?` de ${f}`:` ${f}`;return P?`${O} de ${N[w-1]}${m} al ${R} de ${N[te-1]} de ${X}`:`${O} ${N[w-1]}${m} to ${R} ${N[te-1]} ${X}`},M=y=>{let[P,f]=Iu(),w=mo(P),O=y.till&&y.till<y.at;for(let X=mo(y.from);X<=mo(y.to);X++){let te=new Date(X*864e5).toISOString().slice(0,10);if((y.off||[]).includes(te))continue;let R=O?X+1:X;if(!(R<w||R===w&&y.till&&f>=y.till))return{k:X,on:X<w||X===w&&(!y.at||f>=y.at)}}return null},L=y=>{let P=e.lang(),f=M(y);if(!f)return"";let w=f.k-mo(Xg());return f.on&&(y.at||y.from!==y.to)?["On now","En curso"][P]:w<=0?["Today","Hoy"][P]:w===1?["Tomorrow","Ma\xF1ana"][P]:P?`Faltan ${w} d\xEDas`:`In ${w} days`},_=()=>va.filter(M).sort((y,P)=>y.from<P.from?-1:1),v=()=>_()[0],$=(y,P,f,w)=>{let O=Tt("button","evrow");return f&&O.append(Tt("span","when",f)),O.append(Tt("b","",y)),P&&O.append(Tt("span","",P)),O.onclick=w,O},j=(y,P)=>{for(let f of P||[]){if(f.h&&y.append(Tt("h3","",h(f.h))),f.p&&y.append(Tt("p","",h(f.p))),f.ul){let w=Tt("ul");for(let O of f.ul)w.append(Tt("li","",h(O)));y.append(w)}if(f.dl){let w=Tt("dl",f.dl.some(([O,X])=>h(X).length>70)?"tall":"");for(let[O,X]of f.dl)w.append(Tt("dt","",h(O)),Tt("dd","",h(X)));y.append(w)}if(f.go&&!e.flat){let w=Tt("div","acts");for(let O of f.go){let X=e.places.find(R=>R.id===O);if(!X)continue;let te=Tt("button","",(e.lang()?X.es:X.en).n);te.onclick=()=>e.pick(X),w.append(te)}y.append(w)}if(f.more){let w=Tt("details");w.append(Tt("summary","",h(f.more))),j(w,f.in),y.append(w)}if(f.links){let w=Tt("div","acts");for(let[O,X]of f.links){let te=Tt("a","",h(X));te.href=O,te.target="_blank",te.rel="noopener",w.append(te)}y.append(w)}f.src&&y.append(Tt("p","src",h(f.src)))}},C=y=>{try{history.replaceState(null,"",y?"#"+y:location.pathname+location.search)}catch{}},H=y=>{let P=l.page;if(P){if(s.replaceChildren(),a.hidden=P==="all",t.querySelector("header").classList.toggle("sub",P!=="all"),P==="all"){n.textContent=e.t("events");let f=_();f.length||s.append(Tt("p","",e.t("evnone")));for(let w of f)s.append($(h(w.name),`${u(w)}${w.hours?". "+h(w.hours):""}`,L(w),()=>l.show(w.id)));for(let w of Hl){s.append(Tt("h3","",h(w.title)));for(let O of w.pages)s.append($(h(O.name),h(O.sub),"",()=>l.show(O.id)))}}else{let f=l.find(P);if(n.textContent=h(f.name),f.from&&s.append(Tt("p","when",[u(f),h(f.hours),L(f)].filter(Boolean).join(". "))),f.pins&&!e.flat){let w=Tt("div","acts"),O=Tt("button","main",l.active===f?e.t("evsee"):e.t("evmap"));if(O.onclick=()=>{l.put(f),l.hide()},w.append(O),f.tickets){let X=Tt("a","",e.t("evtick"));X.href=f.tickets,X.target="_blank",X.rel="noopener",w.append(X)}s.append(w)}else if(f.tickets){let w=Tt("div","acts"),O=Tt("a","",e.t("evtick"));O.href=f.tickets,O.target="_blank",O.rel="noopener",w.append(O),s.append(w)}j(s,f.body)}s.scrollTop=0,y&&n.focus({preventScroll:!0})}};return l.show=(y,P=!0)=>{l.page=y,e.openList(!1),e.pick(null,{quiet:1}),document.body.classList.add("ev"),r.setAttribute("aria-expanded","true"),H(P),C(y==="all"?l.active?.id:y),e.touched()},l.hide=()=>{l.page&&(l.page=null,document.body.classList.remove("ev"),r.setAttribute("aria-expanded","false"),C(l.active?.id),e.layout())},l.put=(y,P=!0)=>{l.active===y&&!P||(p&&l.active?.light&&i.env.name!==l.active.light&&(p=null),l.active=y,y&&e.enter(),document.body.classList.toggle("evon",!!y),y?(i.nav.mode!=="map"&&i.nav.toMap(),d?.show(!1),d=null,y.set&&(c.has(y.id)||c.set(y.id,Ru(i,typeof y.set=="function"?y.set(i):y.set)),d=c.get(y.id),d.show(!0)),e.course(y.course?y.course(i):null),y.light&&i.env.name!==y.light?(p=p||i.env.name,e.light(y.light)):!y.light&&p&&(e.light(p),p=null),P&&y.view&&i.nav.flyTo(...innerWidth<innerHeight&&y.viewTall||y.view),C(y.id)):(d?.show(!1),d=null,e.course(null),p&&(e.light(p),p=null),C("")),l.words(),e.layout(),i.touched())},l.words=()=>{let y=v();r.querySelector("small").textContent=y?`${h(y.short||y.name)}, ${L(y).toLowerCase()}`:"",l.active&&(o.querySelector("b").textContent=h(l.active.name),o.querySelector("span").textContent=h(l.active.note)||u(l.active));let P=s.scrollTop,f=[...s.querySelectorAll("details")].map(w=>w.open);H(!1),[...s.querySelectorAll("details")].forEach((w,O)=>{w.open=!!f[O]}),s.scrollTop=P},l.find=y=>va.find(P=>P.id===y)||Hl.flatMap(P=>P.pages).find(P=>P.id===y),l.tag=y=>{let P=l.find(y);return h(P.tag)||h(P.name)},r.onclick=()=>l.page?l.hide():l.show("all"),Wi("#evx").onclick=()=>{l.hide(),r.focus()},a.onclick=()=>l.show("all"),o.querySelector(".off").onclick=()=>{e.pick(null),l.put(null)},o.querySelector(".more").onclick=o.querySelector(".name").onclick=()=>l.show(l.active.id),l.fest=()=>d,l}var As=[...fo,...va.flatMap(i=>(i.pins||[]).map(e=>({...e,ev:i.id})))],Qe=i=>document.querySelector(i),Ft=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},xa=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Pu={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},Yg={estacionamiento:"P",enfermeria:"+",banos_pa:"WC",banos_av:"WC",banos_camp:"WC"},Hn=i=>Yg[i.id]||i.sg||"";function Lu(){let i,e=(Pu.get("estacas-lang")||navigator.language||"en").slice(0,2)==="es"?1:0,t=null,n=null,s=!0,a=!0,r=null,o={},l=0,c=0,d=!1,p=R=>nu[R][e],h=R=>(e?R.es:R.en).n,u=document.body,M=()=>matchMedia("(pointer:coarse)").matches,L=()=>innerWidth<760,_={},v=Qe("#load"),$=Qe("#load i"),j=Qe("#load p"),C=Qe("#card"),H=Qe("#panel"),y=Qe("#list"),P=Qe("#find"),f=Qe("#labels"),w=Qe("#hint"),O=()=>{document.documentElement.lang=e?"es":"en",document.title=e?"Las Estacas, mapa en 3D":"Las Estacas, 3D map";for(let N of document.querySelectorAll("[data-t]"))N.textContent=p(N.dataset.t);for(let N of document.querySelectorAll("[data-l]")){let m=p(N.dataset.l);N.setAttribute("aria-label",m),N.title=m}P.placeholder=p("find"),P.setAttribute("aria-label",p("find"));let R=Qe("#lang");R.textContent=e?"English":"Espa\xF1ol",R.lang=e?"en":"es"};_.progress=R=>{$.style.transform=`scaleX(${R})`,v.setAttribute("aria-valuenow",Math.round(R*100))},_.slow=()=>{d||(j.textContent=p("slow"))},_.fail=R=>{if(d=!0,u.classList.add("failed"),u.classList.remove("ready"),v.hidden=!1,j.textContent=p(R),R!=="nogl"){let m=Qe("#again");m.hidden=!1,m.textContent=p("again"),m.onclick=()=>location.reload(),m.focus()}let N=Qe("#site0");if(N.hidden=!1,N.textContent=p("off_site"),R==="nogl"){let m=()=>{},g=Qe("#guide0"),x=Wl({nav:{mode:"map",toMap:m,flyTo:m},env:{name:"day"},touched:m},{lang:()=>e,t:p,pick:m,openList:m,layout:m,enter:m,places:[],touched:m,light:m,course:m,flat:1}),A=()=>{let E=location.hash.slice(1);x.find(E)&&x.show(E)};u.classList.add("flat"),g.hidden=!1,g.textContent=p("guide0"),g.onclick=()=>x.show("all"),addEventListener("hashchange",A),A()}};let X=R=>{w.textContent=p(R),w.classList.add("on"),clearTimeout(l),l=setTimeout(()=>w.classList.remove("on"),7e3)},te=(R,N)=>{o[R]||(o[R]=1,X(N))};return O(),_.ready=R=>{i=R;let N=i.nav,m=new de,g=V=>{let pe=W.active;return V.ev?!!pe&&pe.id===V.ev:!pe||!pe.only||pe.only.includes(V.id)},x=As.map(V=>{let pe=Ft("div","pin "+V.c+(Hn(V)?" sign"+(V.sg==="~"?" drop":""):"")),Me=Ft("i","",Hn(V)==="~"?"":Hn(V)),we=Ft("span");pe.append(Me,we),f.append(pe);let Te=i.topAt(V.x,V.z),Ie=0;for(let ye of i.site.B)Math.hypot(ye.x-V.x,ye.z-V.z)<Math.max(ye.w,ye.d)*.55&&(Ie=Math.max(Ie,ye.h+3));let Ue=Math.max(i.hAt(V.x,V.z),i.under(V.x,V.z).w);return{p:V,e:pe,s:we,g:Ue,hi:Ue+Math.max(V.c==="water"?1:2.5,Math.min(Math.max(Te*.9,Ie),15)),lo:Ue+(V.c==="water"?1.1:3.4),x:0,y:0,w:0,on:0,txt:!1}}),A=()=>{for(let V of x)V.s.textContent=h(V.p),V.w=0;requestAnimationFrame(()=>{for(let V of x)V.w=V.s.offsetWidth+(Hn(V.p)?34:26)})};A();let E=[...document.querySelectorAll(".sheet:not(dialog)")],F=()=>{let V=N.mode,pe=N.state(),Me=V==="map"?pe.d:60,we=t?0:Me>1500?10:Me>950?9:Me>560?7:Me>330?5:Me>170?2:0,Te=[];for(let ye of E)if(ye.offsetWidth){let re=ye.getBoundingClientRect();re.width&&Te.push([re.left,re.top,re.right,re.bottom])}let Ie=[...x].sort((ye,re)=>(re.p===n?99:0)-(ye.p===n?99:0)+(re.p.p+(re.txt?1.5:0))-(ye.p.p+(ye.txt?1.5:0))),Ue=ye=>Te.some(re=>ye[0]<re[2]&&ye[2]>re[0]&&ye[1]<re[3]&&ye[3]>re[1]);for(let ye of Ie){let re=ye.p,Pe=s&&!N.wet&&ye.vis&&(g(re)||re===n||t&&re.c===t)&&(!t||re.c===t||re===n);V!=="map"&&ye.dist>(re===n?900:150)&&(Pe=!1);let xe=!1;if(Pe){let Ne=[ye.x-11,ye.y-11,ye.x+11,ye.y+11],Oe=ye.x+ye.w>innerWidth-6&&ye.x-ye.w>0,Ee=Oe?[ye.x-ye.w+4,ye.y-13,ye.x+11,ye.y+13]:[ye.x-11,ye.y-13,ye.x+ye.w-4,ye.y+13];ye.fl=Oe,(re.p>=we||re===n)&&!Ue(re===n?Ne:Ee)?(xe=!0,Te.push(Ee),ye.box=Ee):re.p>=we-4&&!Ue(Ne)?(Te.push(Ne),ye.box=Ne):Pe=!1}ye.on=Pe,ye.txt=xe,ye.e.className="pin "+re.c+(Hn(re)?" sign"+(Hn(re)==="~"?" drop":""):"")+(Pe?" on":"")+(xe?" txt":"")+(ye.fl?" flip":"")+(re===n?" sel":"")}},D=()=>{let V=i.camera,pe=N.mode==="map",Me=innerWidth,we=innerHeight,Te=pe&&N.state().d>200;for(let Ie of x)m.set(Ie.p.x,pe?Te?Ie.hi:Math.min(Ie.hi,Ie.g+7):Ie.lo,Ie.p.z),Ie.dist=m.distanceTo(V.position),m.project(V),Ie.vis=m.z<1&&m.z>-1&&Math.abs(m.x)<1.05&&Math.abs(m.y)<1.05,Ie.x=(m.x+1)*Me/2,Ie.y=(1-m.y)*we/2,Ie.on&&(Ie.e.style.transform=`translate(${Ie.x.toFixed(1)}px,${Ie.y.toFixed(1)}px)`)},S=(V,pe)=>x.find(Me=>Me.on&&Me.box&&V>Me.box[0]-7&&V<Me.box[2]+5&&pe>Me.box[1]-8&&pe<Me.box[3]+8);i.canvas.addEventListener("pointermove",V=>{V.pointerType==="mouse"&&!V.buttons&&(i.canvas.style.cursor=S(V.clientX,V.clientY)?"pointer":"")});let U=V=>V<1e3?Math.round(V/10)*10+" m":(V/1e3).toFixed(1)+" km",z=fo.find(V=>V.id==="taquilla"),J=null,K=()=>{r=null,i.small.route.visible=i.small.routeX.visible=!1,J&&(r=J,G())},G=()=>{if(!r)return;let V=N.mode==="map"?N.state().d:30,pe=Math.min(Math.max(V*.0042,.42),4.2),Me=r.p,we=[],Te=[],Ie=[],Ue=0;for(let ye=0;ye<Me.length;ye++){let re=Me[Math.max(ye-1,0)],Pe=Me[Math.min(ye+1,Me.length-1)],xe=Math.hypot(Pe[0]-re[0],Pe[1]-re[1])||1,Ne=-(Pe[1]-re[1])/xe*pe,Oe=(Pe[0]-re[0])/xe*pe;ye&&(Ue+=Math.hypot(Me[ye][0]-Me[ye-1][0],Me[ye][1]-Me[ye-1][1]));let Ee=i.under(Me[ye][0],Me[ye][1]).g,He=r.course?Math.max(i.lvAt(Me[ye][0],Me[ye][1]),Ee)+.1:Math.max(Ee,i.hAt(Me[ye][0],Me[ye][1]))+.14;for(let ke of[-1,1])we.push(Me[ye][0]+Ne*ke,He,Me[ye][1]+Oe*ke),Te.push(ke,Ue/Math.max(pe*2.2,1));if(ye){let ke=ye*2;Ie.push(ke-2,ke-1,ke,ke-1,ke+1,ke)}}for(let ye of[i.small.route,i.small.routeX]){ye.geometry.dispose();let re=new vt;re.setAttribute("position",new gt(we,3)),re.setAttribute("ru",new gt(Te,2)),re.setIndex(Ie),ye.geometry=re,ye.visible=!0}r.w=V},k=0,ne="",ae=()=>{let V=s&&!N.wet?n?.ln?n.ln:t==="infra"?Object.keys(pa).join():"":"",pe=i.small.infra;if(pe.visible=!!V,!V)return;let Me=N.mode==="map"?N.state().d:30,we=Math.min(Math.max(Me*.0036,.5),5);if(V===ne&&Math.abs(we/k-1)<.12)return;ne=V,k=we;let Te=[],Ie=[],Ue=[],ye=[];for(let Pe of V.split(","))for(let xe of pa[Pe]){let Ne=[];for(let Ee=1;Ee<xe.length;Ee++){let He=xe[Ee-1],ke=xe[Ee],ot=Math.max(1,Math.ceil(Math.hypot(ke[0]-He[0],ke[1]-He[1])/6));for(let it=Ee>1?1:0;it<=ot;it++)Ne.push([He[0]+(ke[0]-He[0])*it/ot,He[1]+(ke[1]-He[1])*it/ot])}let Oe=Te.length/3;Ne.forEach((Ee,He)=>{let ke=Ne[Math.max(He-1,0)],ot=Ne[Math.min(He+1,Ne.length-1)],it=Math.hypot(ot[0]-ke[0],ot[1]-ke[1])||1,rn=-(ot[1]-ke[1])/it*we,mn=(ot[0]-ke[0])/it*we,vo=Math.max(i.under(Ee[0],Ee[1]).g,i.lvAt(Ee[0],Ee[1]))+.3;for(let gn of[-1,1])Te.push(Ee[0]+rn*gn,vo,Ee[1]+mn*gn),Ie.push(gn,0),Ue.push(...$h[Pe]);if(He){let gn=Oe+He*2;ye.push(gn-2,gn-1,gn,gn-1,gn+1,gn)}})}let re=new vt;re.setAttribute("position",new gt(Te,3)),re.setAttribute("ru",new gt(Ie,2)),re.setAttribute("ink",new gt(Ue,3)),re.setIndex(ye),pe.geometry.dispose(),pe.geometry=re},b=V=>{if(V.nr)return null;let pe=N.state(),Me=N.mode!=="map",we=Me?[pe.x,pe.z]:[-149,-154];if(!Me&&V===z||V.n||Math.abs(V.z)>640||V.id==="sta_isabel"||V.id==="porton")return null;let Te=i.route(we[0],we[1],V.x,V.z);return Te&&{...Te,here:Me}},I=()=>{let V=n;if(!V)return;C.replaceChildren();let pe=e?V.es:V.en,Me=Ft("h2","",pe.n),we=Ft("button","x","\xD7");we.setAttribute("aria-label",p("close")),we.onclick=()=>se(null);let Te=Ft("p","cat "+V.c,Si[V.c][e]);C.append(we,Me,Te,Ft("p","",pe.t)),(V.a||V.o)&&C.append(Ft("p","note",[V.a?p("approx"):"",V.o?p("off"):""].filter(Boolean).join(". ")+"."));let Ie=Ft("div","acts"),Ue=r&&r.id===V.id?r:b(V);if(Ue){let ye=Ft("button","main",r&&r.id===V.id?p("clear"):p(Ue.here?"routeh":"route"));ye.onclick=()=>{let Pe=!1;if(r&&r.id===V.id?K():(r={...b(V)||Ue,id:V.id},G(),Pe=N.mode==="map"),I(),ee(),Pe){let xe=L()||innerHeight<520,Ne=Qe("#left").getBoundingClientRect(),Oe=C.getBoundingClientRect(),Ee=Qe("#modes").getBoundingClientRect().top;N.fit(r.p,L()?[30,innerHeight<640?74:128,innerWidth-30,Oe.top-(innerHeight<640?16:34)]:[Ne.right+40,xe?76:90,innerWidth-(xe?90:110),Ee-(xe?20:40)])}C.querySelector(".main")?.focus({preventScroll:!0})},Ie.append(ye);let re=Ft("span","dist",`${Ue.min} ${p("min")}, ${U(Ue.len)}`);C.append(re)}if(Math.abs(V.z)<630&&V.id!=="sta_isabel"){let ye=V.s||[V.x,V.z],re=i.under(ye[0],ye[1]),Pe=V.c==="water"&&V.id!=="buceo"&&V.id!=="rentas"&&V.id!=="asoleadero",xe=Ft("button","",p(Pe&&re.w-re.g>1.1?"swim":"stand"));xe.onclick=()=>{let Ne=Pe?V.s||[V.x,V.z]:q(V),Oe=i.under(Ne[0],Ne[1]);N.walkAt(Ne[0],Ne[1],Ne[2]??V.x,Ne[3]??V.z,Pe&&Oe.w-Oe.g>.3),L()&&se(null)},Ie.append(xe)}C.append(Ie)},q=V=>{if(V.s)return V.s;let pe=null,Me=1e9;for(let we of i.site.L)if(we.walk)for(let Te=1;Te<we.p.length;Te++){let Ie=we.p[Te-1],Ue=we.p[Te],ye=Math.max(1,Math.ceil(Math.hypot(Ue[0]-Ie[0],Ue[1]-Ie[1])/2));for(let re=0;re<=ye;re++){let Pe=Ie[0]+(Ue[0]-Ie[0])*re/ye,xe=Ie[1]+(Ue[1]-Ie[1])*re/ye,Ne=Math.abs(Math.hypot(Pe-V.x,xe-V.z)-13);Ne<Me&&!i.blocked(Pe,xe,.6)&&!i.posts.some(Oe=>Math.hypot(Oe[0]-Pe,Oe[1]-xe)<3.5)&&(Me=Ne,pe=[Pe,xe])}}return pe&&Me<16?pe:[V.x,V.z]},ee=()=>{L()&&n?N.want=[0,Math.round((C.offsetHeight+78-60)/2)]:N.want=[0,0]};addEventListener("resize",ee);let se=(V,pe={})=>{let Me=n;if(n=V,i.clear=V&&V.d<=62?[V.x,Math.max(i.hAt(V.x,V.z),1)+1,V.z,Math.min(Math.max(V.d*.24,9),15)]:null,u.classList.toggle("card",!!V),(!V||Me!==V)&&K(),V&&V.ev&&W.active?.id!==V.ev&&W.put(W.find(V.ev),!1),!pe.quiet&&W.page&&W.hide(),V?(I(),he(!1),P.blur(),N.mode==="map"&&!pe.stay&&N.flyTo(V.x,V.z,Math.max(V.d*(L()?1.5:1.15),34),{az:pe.az,y:Math.max(i.hAt(V.x,V.z),i.under(V.x,V.z).w)+1}),te("card",null)):document.activeElement&&C.contains(document.activeElement)&&i.canvas.focus(),!pe.quiet)try{history.replaceState(null,"",V?"#"+V.id:W.active?"#"+W.active.id:location.pathname+location.search)}catch{}ee(),F();for(let we of y.querySelectorAll("button"))we.setAttribute("aria-current",we._p===V?"true":"false")};o.card=1;let W=Wl(i,{lang:()=>e,t:p,pick:se,openList:V=>he(V),layout:()=>{ce(),F()},enter:()=>{t&&(t=null,fe())},places:As,touched:()=>i.touched(),light:V=>De(V),course:V=>{!V&&!J||(J=V?{p:V,len:0,id:"~",course:1}:null,K())}}),ie=()=>{let V=location.hash.slice(1);try{V=decodeURIComponent(V)}catch{}if(!V){n&&se(null),W.page&&W.hide(),W.active&&W.put(null);return}let pe=As.find(we=>we.id===V);if(pe){pe!==n&&(N.mode!=="map"&&N.toMap(),se(pe));return}let Me=W.find(V);Me&&W.active?.id===V&&n&&se(null),Me&&W.page!==V&&W.active?.id!==V&&(Me.set&&W.put(Me),W.show(V,!1))};N.onTap=(V,pe)=>{let Me=S(V,pe);if(Me){se(Me.p,{stay:N.mode!=="map"});return}if(u.classList.contains("list")){he(!1);return}if(n){se(null);return}if(N.mode==="map"){let we=N.hit(V,pe),Te=Math.max(10,N.state().d*.03),Ie=null,Ue=Te;for(let ye of As){if(!g(ye))continue;let re=Math.hypot(ye.x-we[0],ye.z-we[1]);re<Ue&&(Ue=re,Ie=ye)}Ie&&se(Ie)}};let he=V=>{u.classList.toggle("list",V),Qe("#places").setAttribute("aria-expanded",V),V&&(W.page&&W.hide(),n&&L()&&se(null),ce())},ce=()=>{let V=xa(P.value.trim());y.replaceChildren();let pe=0,Me=Te=>{if(!V)return 0;let Ie=" "+xa(h(Te)),Ue=" "+xa(Te.en.n+" "+Te.es.n+" "+Te.id+" "+(Te.k||""));return Ie.startsWith(" "+V)?0:Ie.includes(" "+V)?1:Ue.includes(" "+V)?2:Ue.includes(V)?3:(" "+xa(Si[Te.c][0]+" "+Si[Te.c][1]+(Hn(Te)?" "+Hn(Te):""))).includes(" "+V)?4:V.length>2&&xa(Te.en.t+" "+Te.es.t).includes(V)?5:9},we=[];for(let Te in Si){if(t&&t!==Te&&!V)continue;let Ie=As.filter(Ue=>Ue.c===Te&&(V||t||g(Ue))&&Me(Ue)<9).sort((Ue,ye)=>Me(Ue)-Me(ye)||h(Ue).localeCompare(h(ye),e?"es":"en"));Ie.length&&we.push([Me(Ie[0]),Te,Ie])}for(let[,Te,Ie]of we.sort((Ue,ye)=>Ue[0]-ye[0])){let Ue=Ft("section");Ue.append(Ft("h3","",Si[Te][e]));for(let ye of Ie){pe++;let re=Ft("button","row "+Te),Pe=Ft("i","",Hn(ye)==="~"?"":Hn(ye)),xe=Ft("span","",h(ye));ye.ev&&xe.append(Ft("small","",W.tag(ye.ev))),re.append(Pe,xe),re._p=ye,re.setAttribute("aria-current",ye===n?"true":"false"),re.onclick=()=>{N.mode!=="map"&&N.toMap(),se(ye)},Ue.append(re)}y.append(Ue)}pe||y.append(Ft("p","none",p("none"))),y.scrollTop=0},Re=Qe("#chips"),fe=()=>{Re.replaceChildren();for(let V of["",...Object.keys(Si).filter(pe=>pe!=="event")]){let pe=Ft("button",V,V?Si[V][e]:p("all"));pe.setAttribute("aria-pressed",(t||"")===V),pe.onclick=()=>{t=V||null,P.value="",fe(),(V||u.classList.contains("list"))&&he(!0),F(),ce()},Re.append(pe)}};fe(),P.addEventListener("focus",()=>he(!0)),P.addEventListener("input",()=>{t&&P.value.trim()&&(t=null,fe(),F()),he(!0)}),P.addEventListener("keydown",V=>{if(V.key==="Enter"){let pe=y.querySelector(".row");pe&&pe.click()}V.key==="ArrowDown"&&(V.preventDefault(),y.querySelector(".row")?.focus())}),y.addEventListener("keydown",V=>{let pe=[...y.querySelectorAll(".row")],Me=pe.indexOf(document.activeElement);V.key==="ArrowDown"&&(V.preventDefault(),pe[Math.min(Me+1,pe.length-1)]?.focus()),V.key==="ArrowUp"&&(V.preventDefault(),Me<=0?P.focus():pe[Me-1].focus())}),Qe("#places").onclick=()=>he(!u.classList.contains("list")),Qe("#shut").onclick=()=>{he(!1),P.value=""};let Ae=()=>{let V=N.mode,pe=N.isPlan();for(let[Me,we]of[["air",V==="map"&&!pe],["plan",V==="map"&&pe],["walk",V==="walk"],["float",V==="float"]])Qe("#"+Me).setAttribute("aria-pressed",we);u.dataset.mode=V};Qe("#air").onclick=()=>{N.mode!=="map"?N.toMap():N.home(),n||te("air",M()?"hAirT":"hAir"),Ae()},Qe("#plan").onclick=()=>{N.mode!=="map"&&N.toMap(),N.plan(),Ae()},Qe("#walk").onclick=()=>{N.mode!=="walk"&&N.walk(),L()&&u.classList.remove("card")},Qe("#float").onclick=()=>{N.mode!=="float"&&(se(null),N.float())},N.onMode=()=>{c=0,N.mode==="map"&&n&&u.classList.add("card"),w.classList.remove("on"),N.mode==="float"&&(Qe("#ride").textContent=`${U(N.eye.s)} ${p("spring")}`),ee(),he(!1),Ae(),Q(),r&&G(),n&&I(),N.mode==="walk"&&X(N.eye.swim?"hSwim":M()?"hWalkT":"hWalk"),N.mode==="float"&&X("hFloat"),i.touched()},N.onEnd=()=>X("rideEnd");let Q=()=>{Qe("#fast").textContent=p(N.speed>1?"slower":"faster")};Qe("#fast").onclick=()=>{N.speed=N.speed>1?1:4,Q()},Qe("#out").onclick=()=>N.toMap(),Qe("#zin").onclick=()=>N.zoom(.6),Qe("#zout").onclick=()=>N.zoom(1.67),Qe("#north").onclick=()=>{N.mode==="map"?N.north():N.eye.yaw=0},Qe("#names").onclick=V=>{s=!s,V.currentTarget.setAttribute("aria-pressed",s),F()},Qe("#trees").onclick=V=>{a=!a,V.currentTarget.setAttribute("aria-pressed",a),i.setTrees(a),i.touched()};let De=V=>{i.setLight(V),u.dataset.light=V;for(let pe of document.querySelectorAll("#light button"))pe.setAttribute("aria-pressed",pe.dataset.k===V)};for(let V of document.querySelectorAll("#light button"))V.onclick=()=>De(V.dataset.k);u.dataset.light="day";let Ce=Qe("#about"),Y=()=>{Qe("#abouttext").innerHTML=iu[e?"es":"en"]};Y(),Qe("#info").onclick=()=>{Ce.showModal(),Ce.scrollTop=0},Qe("#aboutx").onclick=()=>Ce.close(),Ce.addEventListener("click",V=>{V.target===Ce&&Ce.close()}),Qe("#lang").onclick=()=>{w.classList.remove("on"),e=e?0:1,Pu.set("estacas-lang",e?"es":"en"),O(),A(),W.words(),fe(),ce(),I(),Y(),Q(),requestAnimationFrame(()=>requestAnimationFrame(F))};let T=Qe("#pad"),oe=Qe("#pad i"),ue=null,ve=V=>{let pe=T.getBoundingClientRect(),Me=(V.clientX-pe.left-pe.width/2)/(pe.width*.42),we=(V.clientY-pe.top-pe.height/2)/(pe.width*.42),Te=Math.max(1,Math.hypot(Me,we));oe.style.transform=`translate(${Me/Te*34}px,${we/Te*34}px)`,N.stick([Me/Te,we/Te])};T.addEventListener("pointerdown",V=>{ue=V.pointerId,T.setPointerCapture(ue),ve(V),V.preventDefault()}),T.addEventListener("pointermove",V=>{V.pointerId===ue&&ve(V)});for(let V of["pointerup","pointercancel"])T.addEventListener(V,()=>{ue=null,oe.style.transform="",N.stick(null)});for(let[V,pe]of[["dive","down"],["rise","up"]]){let Me=Qe("#"+V);Me.addEventListener("pointerdown",we=>{Me.setPointerCapture(we.pointerId),N.press(pe),we.preventDefault()});for(let we of["pointerup","pointercancel"])Me.addEventListener(we,()=>N.press(null))}addEventListener("keydown",V=>{V.key==="Escape"&&!Ce.open&&(W.page?W.hide():u.classList.contains("list")?he(!1):n?se(null):N.mode!=="map"?N.toMap():W.active&&W.put(null)),V.key==="/"&&document.activeElement!==P&&(V.preventDefault(),he(!0),P.focus())}),addEventListener("hashchange",()=>{ie()});let Le=Qe("#north svg"),Fe=9,Se=null;_.frame=()=>{D(),c++%8===0&&(F(),Ae());let V=N.state();Math.abs(V.az-Fe)>.004&&(Fe=V.az,Le.style.transform=`rotate(${-V.az*57.2958}deg)`);let pe=N.mode==="walk"&&!!V.swim;pe!==Se&&(Se=pe,u.classList.toggle("swim",pe),pe&&c>9&&te("swim","hSwim")),N.mode==="float"&&c%12===0&&(Qe("#ride").textContent=`${U(V.s)} ${p("spring")}`),r&&N.mode==="map"&&Math.abs(V.d/r.w-1)>.2&&G(),ae()},_.pick=se,_.route=()=>r,_.light=De,_.places=fo,_.all=As,_.ev=W,W.words(),i.ui=_,Ae(),Q(),ce(),u.classList.add("ready"),v.hidden=!0,ie(),!n&&!W.page&&te("air",M()?"hAirT":"hAir")},_.frame=()=>{},_}var Nu=window.FILES,pn=Lu(),$g=i=>new Promise(e=>setTimeout(e,i)),Jg=Object.values(Nu).reduce((i,e)=>i+e[1],0),ql=0;async function Xl(i){let[e,t]=Nu[i];for(let n=0;;n++){let s=0;try{let a=new AbortController,r=setTimeout(()=>a.abort(),3e4),o=await fetch(e,{signal:a.signal});if(!o.ok)throw Object.assign(new Error(i+" "+o.status),{final:o.status===404||o.status===410});let l=o.body.getReader(),c=[];for(;;){let{done:d,value:p}=await l.read();if(clearTimeout(r),d)break;r=setTimeout(()=>a.abort(),3e4),c.push(p),s+=p.length,ql+=p.length,pn.progress(Math.min(ql/Jg,1)*.86)}return new Blob(c)}catch(a){if(ql-=s,n>=2||a.final)throw a;await $g(700*(n+1))}}}var Du=async i=>{let e=await Xl(i),t=new Uint8Array(await e.slice(0,2).arrayBuffer());return t[0]===31&&t[1]===139&&(e=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).blob()),e.arrayBuffer()},Zg=async i=>JSON.parse(await(await Xl(i)).text()),jg=async i=>{let e=await Xl(i);try{return await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let t=new Image;return t.src=URL.createObjectURL(e),await t.decode(),t}},go=()=>new Promise(i=>{let e=new MessageChannel;e.port1.onmessage=i,e.port2.postMessage(0)});async function Kg(){let i=document.getElementById("c"),e=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820,t={canvas:i,phone:e,quality:e?.62:1,time:0,solids:[],extra:[],decks:[],posts:[],still:matchMedia("(prefers-reduced-motion:reduce)").matches};window.LE=t;let n;try{let ae=i.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!ae)throw 0;n=new co({canvas:i,context:ae,antialias:!0,alpha:!1})}catch{pn.fail("nogl");return}t.renderer=n,n.autoClear=!1,n.outputColorSpace=Ii,n.info.autoReset=!1,n.sortObjects=!0,i.addEventListener("webglcontextlost",ae=>{ae.preventDefault(),t.lost=!0,pn.fail("lost")}),t.scene=new Pi,t.shadowNear=new Pi,t.shadowFar=new Pi,t.camera=new Wt(42,1,.2,9e3);for(let ae of[t.scene,t.shadowNear,t.shadowFar])ae.matrixWorldAutoUpdate=!1;let s=setTimeout(()=>pn.slow(),12e3),a;try{let ae=["world.json","site.json","plants.json"],[b,I,q,ee,se,...W]=await Promise.all([...ae.map(Zg),Du("world.bin"),Du("plants.bin"),...["ground","mask","canopy","ring","far","leaf","bark","s_litter","s_cover","s_rock","s_sand","s_straw"].map(ie=>jg(ie+".webp"))]);a={J:b,site:I,PJ:q,wb:ee,pb:se,im:W}}catch(ae){clearTimeout(s),console.error(ae),pn.fail("fail");return}clearTimeout(s),pn.progress(.9),await go();let{J:r,site:o,PJ:l,wb:c,pb:d,im:p}=a;t.J=r,t.PJ=l,t.PB=d,t.wb=c,t.site=o,o.pools=r.pools;let h=t.D={},u={"<f4":Float32Array,"<u4":Uint32Array,"<i2":Int16Array,i1:Int8Array};for(let ae in r.i){let[b,I,q]=r.i[ae];h[ae]=u[q]?new u[q](c,b,I):[b,I]}let M=Math.min(8,n.capabilities.getMaxAnisotropy()),L=(ae,b,I=!0)=>{let q=new qt(ae);return q.flipY=!1,q.premultiplyAlpha=!1,q.colorSpace=Ln,q.wrapS=q.wrapT=b?ci:yn,q.minFilter=I?Sn:_t,q.magFilter=_t,q.generateMipmaps=I,q.anisotropy=M,q.needsUpdate=!0,q},[_,v,$,j,C,H,y,P,f,w,O,X]=p;t.tex={ground:L(_),mask:L(v,!1,!0),canopy:L($),ring:L(j),far:L(C),leaf:L(H),bark:L(y,!0),litter:L(P,!0),cover:L(f,!0),rock:L(w,!0),sand:L(O,!0),straw:L(X,!0)};for(let ae in t.tex){let b=t.tex[ae],I=b.image;n.initTexture(b),I.close?.(),await go()}pn.progress(.91);let te=()=>({value:new de}),R=ae=>({value:ae}),N=new nn(new Uint8Array([0,255,128,255]),1,1);N.needsUpdate=!0;let m=t.U={uCam:te(),uSun:te(),uSunC:te(),uUp:te(),uDn:te(),uMoon:te(),uTime:R(0),uNight:R(0),uFog:R(0),uExp:R(1),uWet:R(0),uCamL:R(-99),uClr:R(new dt(0,0,0,0)),uK:R(new de(.42,.072,.052)),uWs:te(),uCanopy:R(t.tex.canopy),uLamp:R(null),uRip:R(Hh()),uShN:R(null),uShF:R(null),uMN:R(new mt),uMF:R(new mt),uTx:R(new nt(.1,.4)),uZen:te(),uHor:te(),uGlow:te(),uFogC:te()};t.depthMat=(ae,b,I)=>new ut({glslVersion:Pt,vertexShader:ae,fragmentShader:b||"precision highp float;layout(location=0) out vec4 oC;void main(){oC=vec4(1.);}",uniforms:I||{},side:Ct});let g=0;t.touched=()=>{g=0},Qh(t),Gh(t),pn.progress(.92),await go(),Wh(t),Jh(t),pn.progress(.95),await go(),t.plants=Yh(t),t.small=Zh(t);let x=t.env=Kh(t);t.route=eu(t);let A=t.nav=tu(t);A.rideEnd=Math.min(t.river.len-6,1180);let E=ae=>{t.trees.on=ae,m.uCanopy.value=ae?t.tex.canopy:N,t.plants.show(ae),x.redo()},F=0,D=1,S=e?1.75:2,U=()=>{let ae=innerWidth,b=innerHeight,I=Math.min(devicePixelRatio||1,S,Math.sqrt((e?22e5:38e5)/(ae*b)))*D;(I!==F||i._w!==ae||i._h!==b)&&(F=I,i._w=ae,i._h=b,n.setPixelRatio(I),n.setSize(ae,b,!1),t.camera.aspect=ae/b,t.camera.updateProjectionMatrix(),t.touched())};t.setLight=ae=>{x.set(ae),t.touched()},t.setTrees=E,x.set("day"),U(),A.home();let z=performance.now(),J=0,K=0,G=0,k=new mt;function ne(ae){if(t.raf=requestAnimationFrame(ne),t.lost)return;let b=(ae-z)/1e3;g+=b,!(g>25&&A.mode!=="float"&&(G^=1))&&(z=ae,U(),t.time+=Math.min(b,.1),m.uTime.value=t.time,t.draw(b),b<.25&&g<20&&!document.hidden&&(J+=b,++K>=45&&(J/K>.03&&D>.5&&(D=Math.max(.5,D*.84),D<.75&&(t.quality=Math.min(t.quality,.7))),J=K=0)))}t.draw=ae=>{A.update(ae);let b=t.camera,I=b.position;m.uCam.value.copy(I),m.uWet.value=A.wet?1:0,m.uCamL.value=A.wet?A.level:-99,k.copy(b.projectionMatrix).invert().premultiply(b.matrixWorld),x.sky.uniforms.uInv.value.copy(k);let q=A.state(),ee=m.uClr.value,se=t.clear&&A.mode==="map"&&q.d<330?t.clear[3]:0;if(se&&(ee.x!==t.clear[0]||ee.z!==t.clear[2])&&ee.set(t.clear[0],t.clear[1],t.clear[2],0),ee.w!==se){let fe=ee.w;ee.w=t.still?se:se>fe?Math.min(se,fe+ae*26):Math.max(se,fe-ae*40),ee.w===se&&x.stale()}let W=A.mode==="map"?Math.min(Math.max(q.d*.62,34),230):42,ie=q.x,he=q.z;W=[34,42,60,90,140,230].find(fe=>fe>=W)||230;let ce=A.mode==="map"?0:24;x.near(ie+Math.sin(q.az)*ce,t.hAt(ie,he)+2,he-Math.cos(q.az)*ce,W),t.plants.update(b);let Re=t.small;if(Re.grass.visible=A.mode!=="map"||I.y-t.hAt(I.x,I.z)<11,Re.weed.visible=A.mode!=="map"||I.y-t.hAt(I.x,I.z)<22,Re.fish.visible=Re.weed.visible||q.d<120,Re.weed.visible){let[fe]=t.river.near(I.x,I.z),Ae=t.river.at(fe),Q=t.river.at(fe+6),De=Math.hypot(Q.x-Ae.x,Q.z-Ae.z)||1;Re.weed.material.uniforms.uFlow.value.set((Q.x-Ae.x)/De,(Q.z-Ae.z)/De)}n.info.reset(),n.setRenderTarget(null),n.clear(!0,!0,!1),n.render(t.scene,b),pn.frame(ae)},document.addEventListener("visibilitychange",()=>{z=performance.now()}),!t.lost&&(t.draw(.016),!t.lost&&(pn.progress(1),pn.ready(t),requestAnimationFrame(ae=>{z=ae,ne(ae)})))}Kg().catch(i=>{console.error(i),pn.fail("fail")});
