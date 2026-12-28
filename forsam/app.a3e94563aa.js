var Cc=0,tl=1,Rc=2;var ia=1,Ic=2,xs=3,Mi=0,tn=1,Rt=2,Gn=0,ys=1,nl=2,il=3,sl=4,_s=5;var Pn=100,Pc=101,Lc=102,Dc=103,Nc=104,Uc=200,Bi=201,Fc=202,kc=203,al=204,sa=205,zc=206,Oc=207,Bc=208,Vc=209,Gc=210,Hc=211,Wc=212,qc=213,Xc=214,$a=0,Ja=1,Za=2,us=3,ja=4,Ka=5,ds=6,Qa=7,rl=0,Yc=1,$c=2,Ln=0,ol=1,ll=2,cl=3,hl=4,ul=5,dl=6,fl=7;var pl=300,Si=301,Vi=302,Sr=303,wr=304,aa=306,fi=1e3,yn=1001,er=1002,Ut=1003,Jc=1004;var ra=1005;var _t=1006,Tr=1007;var Sn=1008;var nn=1009,ml=1010,gl=1011,wi=1012,Ar=1013,Dn=1014,fn=1015,pn=1016,Er=1017,Cr=1018,bs=1020,vl=35902,xl=35899,yl=1021,_l=1022,Jt=1023,_n=1026,Ti=1027,Gi=1028,Rr=1029,Ai=1030,Ir=1031;var Pr=1033,oa=33776,la=33777,ca=33778,ha=33779,Lr=35840,Dr=35841,Nr=35842,Ur=35843,Fr=36196,kr=37492,zr=37496,Or=37488,Br=37489,ua=37490,Vr=37491,Gr=37808,Hr=37809,Wr=37810,qr=37811,Xr=37812,Yr=37813,$r=37814,Jr=37815,Zr=37816,jr=37817,Kr=37818,Qr=37819,eo=37820,to=37821,no=36492,io=36494,so=36495,ao=36283,ro=36284,da=36285,oo=36286;var Fs=2300,tr=2301,Xa=2302,Xo=2303,Yo=2400,$o=2401,Jo=2402;var Zc=3200;var bl=0,jc=1,Nn="",un="srgb",Ni="srgb-linear",ks="linear",pt="srgb";var Ya=7680;var Kc=519,Qc=512,eh=513,th=514,Ms=515,nh=516,ih=517,lo=518,sh=519,fa=35044,Ml=35048;var Dt="300 es",In=2e3,zs=2001;function qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ah(){let i=Os("canvas");return i.style.display="block",i}var rc={},fs=null;function Bs(...i){let e="THREE."+i.shift();fs?fs("log",e,...i):console.log(e,...i)}function rh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=rh(i);let e="THREE."+i.shift();if(fs)fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=rh(i);let e="THREE."+i.shift();if(fs)fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Di(...i){let e=i.join(" ");e in rc||(rc[e]=!0,Ze(...i))}function oh(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var lh={[$a]:Ja,[Za]:ds,[ja]:Qa,[us]:Ka,[Ja]:$a,[ds]:Za,[Qa]:ja,[Ka]:us},On=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wo=Math.PI/180,nr=180/Math.PI;function di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Yu(i,e){return(i%e+e)%e}function To(i,e,t){return(1-t)*i+t*e}function zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var st=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],h=n[s+1],f=n[s+2],m=n[s+3],u=a[r+0],_=a[r+1],c=a[r+2],R=a[r+3];if(m!==R||l!==u||h!==_||f!==c){let v=l*u+h*_+f*c+m*R;v<0&&(u=-u,_=-_,c=-c,R=-R,v=-v);let p=1-o;if(v<.9995){let z=Math.acos(v),X=Math.sin(z);p=Math.sin(p*z)/X,o=Math.sin(o*z)/X,l=l*p+u*o,h=h*p+_*o,f=f*p+c*o,m=m*p+R*o}else{l=l*p+u*o,h=h*p+_*o,f=f*p+c*o,m=m*p+R*o;let z=1/Math.sqrt(l*l+h*h+f*f+m*m);l*=z,h*=z,f*=z,m*=z}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],l=n[s+1],h=n[s+2],f=n[s+3],m=a[r],u=a[r+1],_=a[r+2],c=a[r+3];return e[t]=o*c+f*m+l*_-h*u,e[t+1]=l*c+f*u+h*m-o*_,e[t+2]=h*c+f*_+o*u-l*m,e[t+3]=f*c-o*m-l*u-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,h=o(n/2),f=o(s/2),m=o(a/2),u=l(n/2),_=l(s/2),c=l(a/2);switch(r){case"XYZ":this._x=u*f*m+h*_*c,this._y=h*_*m-u*f*c,this._z=h*f*c+u*_*m,this._w=h*f*m-u*_*c;break;case"YXZ":this._x=u*f*m+h*_*c,this._y=h*_*m-u*f*c,this._z=h*f*c-u*_*m,this._w=h*f*m+u*_*c;break;case"ZXY":this._x=u*f*m-h*_*c,this._y=h*_*m+u*f*c,this._z=h*f*c+u*_*m,this._w=h*f*m-u*_*c;break;case"ZYX":this._x=u*f*m-h*_*c,this._y=h*_*m+u*f*c,this._z=h*f*c-u*_*m,this._w=h*f*m+u*_*c;break;case"YZX":this._x=u*f*m+h*_*c,this._y=h*_*m+u*f*c,this._z=h*f*c-u*_*m,this._w=h*f*m-u*_*c;break;case"XZY":this._x=u*f*m-h*_*c,this._y=h*_*m-u*f*c,this._z=h*f*c+u*_*m,this._w=h*f*m+u*_*c;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],h=t[2],f=t[6],m=t[10],u=n+o+m;if(u>0){let _=.5/Math.sqrt(u+1);this._w=.25/_,this._x=(f-l)*_,this._y=(a-h)*_,this._z=(r-s)*_}else if(n>o&&n>m){let _=2*Math.sqrt(1+n-o-m);this._w=(f-l)/_,this._x=.25*_,this._y=(s+r)/_,this._z=(a+h)/_}else if(o>m){let _=2*Math.sqrt(1+o-n-m);this._w=(a-h)/_,this._x=(s+r)/_,this._y=.25*_,this._z=(l+f)/_}else{let _=2*Math.sqrt(1+m-n-o);this._w=(r-s)/_,this._x=(a+h)/_,this._y=(l+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=n*f+r*o+s*h-a*l,this._y=s*f+r*l+a*o-n*h,this._z=a*f+r*h+n*l-s*o,this._w=r*f-n*o-s*l-a*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);l=Math.sin(l*h)/f,t=Math.sin(t*h)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pe=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,h=2*(r*s-o*n),f=2*(o*t-a*s),m=2*(a*n-r*t);return this.x=t+l*h+r*m-o*f,this.y=n+l*f+o*h-a*m,this.z=s+l*m+a*f-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ao.copy(this).projectOnVector(e),this.sub(Ao)}reflect(e){return this.sub(Ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ao=new pe,oc=new bn,Qe=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,a,r,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,h)}set(e,t,n,s,a,r,o,l,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=a,f[5]=l,f[6]=n,f[7]=r,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],h=n[1],f=n[4],m=n[7],u=n[2],_=n[5],c=n[8],R=s[0],v=s[3],p=s[6],z=s[1],X=s[4],w=s[7],U=s[2],g=s[5],T=s[8];return a[0]=r*R+o*z+l*U,a[3]=r*v+o*X+l*g,a[6]=r*p+o*w+l*T,a[1]=h*R+f*z+m*U,a[4]=h*v+f*X+m*g,a[7]=h*p+f*w+m*T,a[2]=u*R+_*z+c*U,a[5]=u*v+_*X+c*g,a[8]=u*p+_*w+c*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*r*f-t*o*h-n*a*f+n*o*l+s*a*h-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],f=e[8],m=f*r-o*h,u=o*l-f*a,_=h*a-r*l,c=t*m+n*u+s*_;if(c===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/c;return e[0]=m*R,e[1]=(s*h-f*n)*R,e[2]=(o*n-s*r)*R,e[3]=u*R,e[4]=(f*t-s*l)*R,e[5]=(s*a-o*t)*R,e[6]=_*R,e[7]=(n*l-h*t)*R,e[8]=(r*t-n*a)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let l=Math.cos(a),h=Math.sin(a);return this.set(n*l,n*h,-n*(l*r+h*o)+r+e,-s*h,s*l,-s*(-h*r+l*o)+o+t,0,0,1),this}scale(e,t){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new Qe,lc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $u(){let i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===pt&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Di("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Di("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:e,whitePoint:n,transfer:ks,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var rt=$u();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,ir=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=Os("canvas")),ji.width=e.width,ji.height=e.height;let s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Qn(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ju=0,ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Co(s[r].image)):a.push(Co(s[r]))}else a=Co(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ir.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Zu=0,Ro=new pe,Yt=class i extends On{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,s=yn,a=_t,r=Sn,o=Jt,l=nn,h=i.DEFAULT_ANISOTROPY,f=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=di(),this.name="",this.source=new ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=pl;Yt.DEFAULT_ANISOTROPY=1;var dt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,l=e.elements,h=l[0],f=l[4],m=l[8],u=l[1],_=l[5],c=l[9],R=l[2],v=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(m-R)<.01&&Math.abs(c-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(m+R)<.1&&Math.abs(c+v)<.1&&Math.abs(h+_+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let X=(h+1)/2,w=(_+1)/2,U=(p+1)/2,g=(f+u)/4,T=(m+R)/4,d=(c+v)/4;return X>w&&X>U?X<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(X),s=g/n,a=T/n):w>U?w<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),n=g/s,a=d/s):U<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(U),n=T/a,s=d/a),this.set(n,s,a,t),this}let z=Math.sqrt((v-c)*(v-c)+(m-R)*(m-R)+(u-f)*(u-f));return Math.abs(z)<.001&&(z=1),this.x=(v-c)/z,this.y=(m-R)/z,this.z=(u-f)/z,this.w=Math.acos((h+_+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends On{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},a=new Yt(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ps(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vs=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ar=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,a,r,o,l,h,f,m,u,_,c,R,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,h,f,m,u,_,c,R,v)}set(e,t,n,s,a,r,o,l,h,f,m,u,_,c,R,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=h,p[6]=f,p[10]=m,p[14]=u,p[3]=_,p[7]=c,p[11]=R,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),a=1/Ki.setFromMatrixColumn(e,1).length(),r=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),f=Math.cos(a),m=Math.sin(a);if(e.order==="XYZ"){let u=r*f,_=r*m,c=o*f,R=o*m;t[0]=l*f,t[4]=-l*m,t[8]=h,t[1]=_+c*h,t[5]=u-R*h,t[9]=-o*l,t[2]=R-u*h,t[6]=c+_*h,t[10]=r*l}else if(e.order==="YXZ"){let u=l*f,_=l*m,c=h*f,R=h*m;t[0]=u+R*o,t[4]=c*o-_,t[8]=r*h,t[1]=r*m,t[5]=r*f,t[9]=-o,t[2]=_*o-c,t[6]=R+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*f,_=l*m,c=h*f,R=h*m;t[0]=u-R*o,t[4]=-r*m,t[8]=c+_*o,t[1]=_+c*o,t[5]=r*f,t[9]=R-u*o,t[2]=-r*h,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*f,_=r*m,c=o*f,R=o*m;t[0]=l*f,t[4]=c*h-_,t[8]=u*h+R,t[1]=l*m,t[5]=R*h+u,t[9]=_*h-c,t[2]=-h,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,_=r*h,c=o*l,R=o*h;t[0]=l*f,t[4]=R-u*m,t[8]=c*m+_,t[1]=m,t[5]=r*f,t[9]=-o*f,t[2]=-h*f,t[6]=_*m+c,t[10]=u-R*m}else if(e.order==="XZY"){let u=r*l,_=r*h,c=o*l,R=o*h;t[0]=l*f,t[4]=-m,t[8]=h*f,t[1]=u*m+R,t[5]=r*f,t[9]=_*m-c,t[2]=c*m-_,t[6]=o*f,t[10]=R*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ju,e,Ku)}lookAt(e,t,n){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ri.crossVectors(n,cn),ri.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ri.crossVectors(n,cn)),ri.normalize(),Ta.crossVectors(cn,ri),s[0]=ri.x,s[4]=Ta.x,s[8]=cn.x,s[1]=ri.y,s[5]=Ta.y,s[9]=cn.y,s[2]=ri.z,s[6]=Ta.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],h=n[12],f=n[1],m=n[5],u=n[9],_=n[13],c=n[2],R=n[6],v=n[10],p=n[14],z=n[3],X=n[7],w=n[11],U=n[15],g=s[0],T=s[4],d=s[8],S=s[12],P=s[1],B=s[5],ee=s[9],j=s[13],H=s[2],y=s[6],x=s[10],b=s[14],I=s[3],N=s[7],q=s[11],W=s[15];return a[0]=r*g+o*P+l*H+h*I,a[4]=r*T+o*B+l*y+h*N,a[8]=r*d+o*ee+l*x+h*q,a[12]=r*S+o*j+l*b+h*W,a[1]=f*g+m*P+u*H+_*I,a[5]=f*T+m*B+u*y+_*N,a[9]=f*d+m*ee+u*x+_*q,a[13]=f*S+m*j+u*b+_*W,a[2]=c*g+R*P+v*H+p*I,a[6]=c*T+R*B+v*y+p*N,a[10]=c*d+R*ee+v*x+p*q,a[14]=c*S+R*j+v*b+p*W,a[3]=z*g+X*P+w*H+U*I,a[7]=z*T+X*B+w*y+U*N,a[11]=z*d+X*ee+w*x+U*q,a[15]=z*S+X*j+w*b+U*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],h=e[13],f=e[2],m=e[6],u=e[10],_=e[14],c=e[3],R=e[7],v=e[11],p=e[15],z=l*_-h*u,X=o*_-h*m,w=o*u-l*m,U=r*_-h*f,g=r*u-l*f,T=r*m-o*f;return t*(R*z-v*X+p*w)-n*(c*z-v*U+p*g)+s*(c*X-R*U+p*T)-a*(c*w-R*g+v*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],h=e[6],f=e[10];return t*(r*f-o*h)-n*(a*f-o*l)+s*(a*h-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],f=e[8],m=e[9],u=e[10],_=e[11],c=e[12],R=e[13],v=e[14],p=e[15],z=t*o-n*r,X=t*l-s*r,w=t*h-a*r,U=n*l-s*o,g=n*h-a*o,T=s*h-a*l,d=f*R-m*c,S=f*v-u*c,P=f*p-_*c,B=m*v-u*R,ee=m*p-_*R,j=u*p-_*v,H=z*j-X*ee+w*B+U*P-g*S+T*d;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/H;return e[0]=(o*j-l*ee+h*B)*y,e[1]=(s*ee-n*j-a*B)*y,e[2]=(R*T-v*g+p*U)*y,e[3]=(u*g-m*T-_*U)*y,e[4]=(l*P-r*j-h*S)*y,e[5]=(t*j-s*P+a*S)*y,e[6]=(v*w-c*T-p*X)*y,e[7]=(f*T-u*w+_*X)*y,e[8]=(r*ee-o*P+h*d)*y,e[9]=(n*P-t*ee-a*d)*y,e[10]=(c*g-R*w+p*z)*y,e[11]=(m*w-f*g-_*z)*y,e[12]=(o*S-r*B-l*d)*y,e[13]=(t*B-n*S+s*d)*y,e[14]=(R*X-c*U-v*z)*y,e[15]=(f*U-m*X+u*z)*y,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,h=a*r,f=a*o;return this.set(h*r+n,h*o-s*l,h*l+s*o,0,h*o+s*l,f*o+n,f*l-s*r,0,h*l-s*o,f*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,h=a+a,f=r+r,m=o+o,u=a*h,_=a*f,c=a*m,R=r*f,v=r*m,p=o*m,z=l*h,X=l*f,w=l*m,U=n.x,g=n.y,T=n.z;return s[0]=(1-(R+p))*U,s[1]=(_+w)*U,s[2]=(c-X)*U,s[3]=0,s[4]=(_-w)*g,s[5]=(1-(u+p))*g,s[6]=(v+z)*g,s[7]=0,s[8]=(c+X)*T,s[9]=(v-z)*T,s[10]=(1-(u+R))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),l=Ki.set(s[8],s[9],s[10]).length();a<0&&(r=-r),An.copy(this);let h=1/r,f=1/o,m=1/l;return An.elements[0]*=h,An.elements[1]*=h,An.elements[2]*=h,An.elements[4]*=f,An.elements[5]*=f,An.elements[6]*=f,An.elements[8]*=m,An.elements[9]*=m,An.elements[10]*=m,t.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=In,l=!1){let h=this.elements,f=2*a/(t-e),m=2*a/(n-s),u=(t+e)/(t-e),_=(n+s)/(n-s),c,R;if(l)c=a/(r-a),R=r*a/(r-a);else if(o===In)c=-(r+a)/(r-a),R=-2*r*a/(r-a);else if(o===zs)c=-r/(r-a),R=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=m,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=c,h[14]=R,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=In,l=!1){let h=this.elements,f=2/(t-e),m=2/(n-s),u=-(t+e)/(t-e),_=-(n+s)/(n-s),c,R;if(l)c=1/(r-a),R=r/(r-a);else if(o===In)c=-2/(r-a),R=-(r+a)/(r-a);else if(o===zs)c=-1/(r-a),R=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=m,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=c,h[14]=R,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ki=new pe,An=new mt,ju=new pe(0,0,0),Ku=new pe(1,1,1),ri=new pe,Ta=new pe,cn=new pe,hc=new mt,uc=new bn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],h=s[5],f=s[9],m=s[2],u=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ot(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,_),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-ot(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,_),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qu=0,dc=new pe,Qi=new bn,Yn=new mt,Aa=new pe,Ps=new pe,ed=new pe,td=new bn,fc=new pe(1,0,0),pc=new pe(0,1,0),mc=new pe(0,0,1),gc={type:"added"},nd={type:"removed"},es={type:"childadded",child:null},Io={type:"childremoved",child:null},Mn=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new pe,t=new pi,n=new bn,s=new pe(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new Qe}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ps,Aa,this.up):Yn.lookAt(Aa,Ps,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),es.child=e,this.dispatchEvent(es),es.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nd),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let m=l[h];a(e.shapes,m)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),h=r(e.textures),f=r(e.images),m=r(e.shapes),u=r(e.skeletons),_=r(e.animations),c=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),_.length>0&&(n.animations=_),c.length>0&&(n.nodes=c)}return n.object=s,n;function r(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new pe(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},id={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new pe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new pe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new pe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new pe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(let R of e.hand.values()){let v=t.getJointPose(R,n),p=this._getHandJoint(h,R);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let f=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],u=f.position.distanceTo(m.position),_=.02,c=.005;h.inputState.pinching&&u>_+c?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=_-c&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(id)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Yu(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Po(r,a,e+1/3),this.g=Po(r,a,e),this.b=Po(r,a,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(a){a!==void 0&&parseFloat(a)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=ch[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return rt.workingToColorSpace(qt.copy(this),e),Math.round(ot(qt.r*255,0,255))*65536+Math.round(ot(qt.g*255,0,255))*256+Math.round(ot(qt.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,a=qt.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,h,f=(o+r)/2;if(o===r)l=0,h=0;else{let m=r-o;switch(h=f<=.5?m/(r+o):m/(2-r-o),r){case n:l=(s-a)/m+(s<a?6:0);break;case s:l=(a-n)/m+2;break;case a:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=un){rt.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Ea);let n=To(oi.h,Ea.h,t),s=To(oi.s,Ea.s,t),a=To(oi.l,Ea.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new ct;ct.NAMES=ch;var Ui=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new pe,$n=new pe,Lo=new pe,Jn=new pe,ts=new pe,ns=new pe,vc=new pe,Do=new pe,No=new pe,Uo=new pe,Fo=new dt,ko=new dt,zo=new dt,ui=class i{constructor(e=new pe,t=new pe,n=new pe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){En.subVectors(s,t),$n.subVectors(n,t),Lo.subVectors(e,t);let r=En.dot(En),o=En.dot($n),l=En.dot(Lo),h=$n.dot($n),f=$n.dot(Lo),m=r*h-o*o;if(m===0)return a.set(0,0,0),null;let u=1/m,_=(h*l-o*f)*u,c=(r*f-o*l)*u;return a.set(1-_-c,c,_)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Jn.x),l.addScaledVector(r,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Fo.setScalar(0),ko.setScalar(0),zo.setScalar(0),Fo.fromBufferAttribute(e,t),ko.fromBufferAttribute(e,n),zo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Fo,a.x),r.addScaledVector(ko,a.y),r.addScaledVector(zo,a.z),r}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),$n.subVectors(e,t),En.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),En.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;ts.subVectors(s,n),ns.subVectors(a,n),Do.subVectors(e,n);let l=ts.dot(Do),h=ns.dot(Do);if(l<=0&&h<=0)return t.copy(n);No.subVectors(e,s);let f=ts.dot(No),m=ns.dot(No);if(f>=0&&m<=f)return t.copy(s);let u=l*m-f*h;if(u<=0&&l>=0&&f<=0)return r=l/(l-f),t.copy(n).addScaledVector(ts,r);Uo.subVectors(e,a);let _=ts.dot(Uo),c=ns.dot(Uo);if(c>=0&&_<=c)return t.copy(a);let R=_*h-l*c;if(R<=0&&h>=0&&c<=0)return o=h/(h-c),t.copy(n).addScaledVector(ns,o);let v=f*c-_*m;if(v<=0&&m-f>=0&&_-c>=0)return vc.subVectors(a,s),o=(m-f)/(m-f+(_-c)),t.copy(s).addScaledVector(vc,o);let p=1/(v+R+u);return r=R*p,o=u*p,t.copy(n).addScaledVector(ts,r).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new pe(1/0,1/0,1/0),t=new pe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Cn):Cn.fromBufferAttribute(a,r),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Ra.subVectors(this.max,Ls),is.subVectors(e.a,Ls),ss.subVectors(e.b,Ls),as.subVectors(e.c,Ls),li.subVectors(ss,is),ci.subVectors(as,ss),Ri.subVectors(is,as);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ri.z,Ri.y,li.z,0,-li.x,ci.z,0,-ci.x,Ri.z,0,-Ri.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ri.y,Ri.x,0];return!Oo(t,is,ss,as,Ra)||(t=[1,0,0,0,1,0,0,0,1],!Oo(t,is,ss,as,Ra))?!1:(Ia.crossVectors(li,ci),t=[Ia.x,Ia.y,Ia.z],Oo(t,is,ss,as,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new pe,new pe,new pe,new pe,new pe,new pe,new pe,new pe],Cn=new pe,Ca=new mi,is=new pe,ss=new pe,as=new pe,li=new pe,ci=new pe,Ri=new pe,Ls=new pe,Ra=new pe,Ia=new pe,Ii=new pe;function Oo(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ii.fromArray(i,a);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=e.dot(Ii),h=t.dot(Ii),f=n.dot(Ii);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var Kn=sd();function sd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,f=0;for(;(h&8388608)===0;)h<<=1,f-=8388608;h&=-8388609,f+=947912704,a[l]=h|f}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function ad(i){Math.abs(i)>65504&&Ze("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),Kn.floatView[0]=i;let e=Kn.uint32View[0],t=e>>23&511;return Kn.baseTable[t]+((e&8388607)>>Kn.shiftTable[t])}function rd(i){let e=i>>10;return Kn.uint32View[0]=Kn.mantissaTable[Kn.offsetTable[e]+(i&1023)]+Kn.exponentTable[e],Kn.floatView[0]}var Hs=class{static toHalfFloat(e){return ad(e)}static fromHalfFloat(e){return rd(e)}},kt=new pe,Pa=new st,od=0,Pt=class extends On{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fa,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),a=yt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ws=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qs=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ld=new mi,Ds=new pe,Bo=new pe,Bn=class{constructor(e=new pe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ld.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);let t=Ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(Bo)),this.expandByPoint(Ds.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cd=0,xn=new mt,Vo=new Mn,rs=new pe,hn=new mi,Ns=new mi,Vt=new pe,vt=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qu(e)?qs:Ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Qe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new pe(-1/0,-1/0,-1/0),new pe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];hn.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new pe,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(hn.min,Ns.min),hn.expandByPoint(Vt),Vt.addVectors(hn.max,Ns.max),hn.expandByPoint(Vt)):(hn.expandByPoint(Ns.min),hn.expandByPoint(Ns.max))}hn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Vt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Vt.fromBufferAttribute(o,h),l&&(rs.fromBufferAttribute(e,h),Vt.add(rs)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[];for(let d=0;d<n.count;d++)o[d]=new pe,l[d]=new pe;let h=new pe,f=new pe,m=new pe,u=new st,_=new st,c=new st,R=new pe,v=new pe;function p(d,S,P){h.fromBufferAttribute(n,d),f.fromBufferAttribute(n,S),m.fromBufferAttribute(n,P),u.fromBufferAttribute(a,d),_.fromBufferAttribute(a,S),c.fromBufferAttribute(a,P),f.sub(h),m.sub(h),_.sub(u),c.sub(u);let B=1/(_.x*c.y-c.x*_.y);isFinite(B)&&(R.copy(f).multiplyScalar(c.y).addScaledVector(m,-_.y).multiplyScalar(B),v.copy(m).multiplyScalar(_.x).addScaledVector(f,-c.x).multiplyScalar(B),o[d].add(R),o[S].add(R),o[P].add(R),l[d].add(v),l[S].add(v),l[P].add(v))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let d=0,S=z.length;d<S;++d){let P=z[d],B=P.start,ee=P.count;for(let j=B,H=B+ee;j<H;j+=3)p(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let X=new pe,w=new pe,U=new pe,g=new pe;function T(d){U.fromBufferAttribute(s,d),g.copy(U);let S=o[d];X.copy(S),X.sub(U.multiplyScalar(U.dot(S))).normalize(),w.crossVectors(g,S);let B=w.dot(l[d])<0?-1:1;r.setXYZW(d,X.x,X.y,X.z,B)}for(let d=0,S=z.length;d<S;++d){let P=z[d],B=P.start,ee=P.count;for(let j=B,H=B+ee;j<H;j+=3)T(e.getX(j+0)),T(e.getX(j+1)),T(e.getX(j+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,_=n.count;u<_;u++)n.setXYZ(u,0,0,0);let s=new pe,a=new pe,r=new pe,o=new pe,l=new pe,h=new pe,f=new pe,m=new pe;if(e)for(let u=0,_=e.count;u<_;u+=3){let c=e.getX(u+0),R=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(t,c),a.fromBufferAttribute(t,R),r.fromBufferAttribute(t,v),f.subVectors(r,a),m.subVectors(s,a),f.cross(m),o.fromBufferAttribute(n,c),l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,v),o.add(f),l.add(f),h.add(f),n.setXYZ(c,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let u=0,_=t.count;u<_;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),f.subVectors(r,a),m.subVectors(s,a),f.cross(m),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,m=o.normalized,u=new h.constructor(l.length*f),_=0,c=0;for(let R=0,v=l.length;R<v;R++){o.isInterleavedBufferAttribute?_=l[R]*o.data.stride+o.offset:_=l[R]*f;for(let p=0;p<f;p++)u[c++]=h[_++]}return new Pt(u,f,m)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let a=this.morphAttributes;for(let o in a){let l=[],h=a[o];for(let f=0,m=h.length;f<m;f++){let u=h[f],_=e(u,n);l.push(_)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let h=r[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let m=0,u=h.length;m<u;m++){let _=h[m];f.push(_.toJSON(e.data))}f.length>0&&(s[l]=f,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let a=e.morphAttributes;for(let h in a){let f=[],m=a[h];for(let u=0,_=m.length;u<_;u++)f.push(m[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let h=0,f=r.length;h<f;h++){let m=r[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fa,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Kt=new pe,en=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),a=yt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Bs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Bs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Go=new pe,hd=new pe,ud=new Qe,Rn=class{constructor(e=new pe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Go.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Go),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ud.getNormalMatrix(e),s=this.coplanarPoint(Go).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dd=0,Fi=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=di(),this.name="",this.type="Material",this.blending=ys,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=sa,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var jn=new pe,Ho=new pe,La=new pe,Da=new pe,rr=class{constructor(e=new pe,t=new pe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ho.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Da.copy(this.origin).sub(Ho);let a=e.distanceTo(t)*.5,r=-this.direction.dot(La),o=Da.dot(this.direction),l=-Da.dot(La),h=Da.lengthSq(),f=Math.abs(1-r*r),m,u,_,c;if(f>0)if(m=r*l-o,u=r*o-l,c=a*f,m>=0)if(u>=-c)if(u<=c){let R=1/f;m*=R,u*=R,_=m*(m+r*u+2*o)+u*(r*m+u+2*l)+h}else u=a,m=Math.max(0,-(r*u+o)),_=-m*m+u*(u+2*l)+h;else u=-a,m=Math.max(0,-(r*u+o)),_=-m*m+u*(u+2*l)+h;else u<=-c?(m=Math.max(0,-(-r*a+o)),u=m>0?-a:Math.min(Math.max(-a,-l),a),_=-m*m+u*(u+2*l)+h):u<=c?(m=0,u=Math.min(Math.max(-a,-l),a),_=u*(u+2*l)+h):(m=Math.max(0,-(r*a+o)),u=m>0?a:Math.min(Math.max(-a,-l),a),_=-m*m+u*(u+2*l)+h);else u=r>0?-a:a,m=Math.max(0,-(r*u+o)),_=-m*m+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ho).addScaledVector(La,u),_}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l,h=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,u=this.origin;return h>=0?(n=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(n=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),f>=0?(a=(e.min.y-u.y)*f,r=(e.max.y-u.y)*f):(a=(e.max.y-u.y)*f,r=(e.min.y-u.y)*f),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),m>=0?(o=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,a){let r=this.origin,o=this.direction,l=o.x,h=o.y,f=o.z,m=e.x-r.x,u=e.y-r.y,_=e.z-r.z,c=t.x-r.x,R=t.y-r.y,v=t.z-r.z,p=n.x-r.x,z=n.y-r.y,X=n.z-r.z,w=Math.abs(l),U=Math.abs(h),g=Math.abs(f),T,d,S,P,B,ee,j,H,y,x,b,I;if(w>=U&&w>=g?(S=l,ee=m,y=c,I=p,l>=0?(T=h,d=f,P=u,B=_,j=R,H=v,x=z,b=X):(T=f,d=h,P=_,B=u,j=v,H=R,x=X,b=z)):U>=g?(S=h,ee=u,y=R,I=z,h>=0?(T=f,d=l,P=_,B=m,j=v,H=c,x=X,b=p):(T=l,d=f,P=m,B=_,j=c,H=v,x=p,b=X)):(S=f,ee=_,y=v,I=X,f>=0?(T=l,d=h,P=m,B=u,j=c,H=R,x=p,b=z):(T=h,d=l,P=u,B=m,j=R,H=c,x=z,b=p)),S===0)return null;let N=T/S,q=d/S,W=1/S,C=P-N*ee,V=B-q*ee,M=j-N*y,k=H-q*y,K=x-N*I,F=b-q*I,L=K*k-F*M,te=C*F-V*K,ae=M*V-k*C;if(s){if(L<0||te<0||ae<0)return null}else if((L<0||te<0||ae<0)&&(L>0||te>0||ae>0))return null;let J=L+te+ae;if(J===0)return null;let E=W*(L*ee+te*y+ae*I);return(J>0?E<0:E>0)?null:this.at(E/J,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xs=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xc=new mt,Pi=new rr,Na=new Bn,yc=new pe,Ua=new pe,Fa=new pe,ka=new pe,Wo=new pe,za=new pe,_c=new pe,Oa=new pe,ht=class extends Mn{constructor(e=new vt,t=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){za.set(0,0,0);for(let l=0,h=a.length;l<h;l++){let f=o[l],m=a[l];f!==0&&(Wo.fromBufferAttribute(m,e),r?za.addScaledVector(Wo,f):za.addScaledVector(Wo.sub(t),f))}t.add(za)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(a),Pi.copy(e.ray).recast(e.near),!(Na.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Na,yc)===null||Pi.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(xc.copy(a).invert(),Pi.copy(e.ray).applyMatrix4(xc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,f=a.attributes.uv1,m=a.attributes.normal,u=a.groups,_=a.drawRange;if(o!==null)if(Array.isArray(r))for(let c=0,R=u.length;c<R;c++){let v=u[c],p=r[v.materialIndex],z=Math.max(v.start,_.start),X=Math.min(o.count,Math.min(v.start+v.count,_.start+_.count));for(let w=z,U=X;w<U;w+=3){let g=o.getX(w),T=o.getX(w+1),d=o.getX(w+2);s=Ba(this,p,e,n,h,f,m,g,T,d),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let c=Math.max(0,_.start),R=Math.min(o.count,_.start+_.count);for(let v=c,p=R;v<p;v+=3){let z=o.getX(v),X=o.getX(v+1),w=o.getX(v+2);s=Ba(this,r,e,n,h,f,m,z,X,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let c=0,R=u.length;c<R;c++){let v=u[c],p=r[v.materialIndex],z=Math.max(v.start,_.start),X=Math.min(l.count,Math.min(v.start+v.count,_.start+_.count));for(let w=z,U=X;w<U;w+=3){let g=w,T=w+1,d=w+2;s=Ba(this,p,e,n,h,f,m,g,T,d),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let c=Math.max(0,_.start),R=Math.min(l.count,_.start+_.count);for(let v=c,p=R;v<p;v+=3){let z=v,X=v+1,w=v+2;s=Ba(this,r,e,n,h,f,m,z,X,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function fd(i,e,t,n,s,a,r,o){let l;if(e.side===tn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===Mi,o),l===null)return null;Oa.copy(o),Oa.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Oa);return h<t.near||h>t.far?null:{distance:h,point:Oa.clone(),object:i}}function Ba(i,e,t,n,s,a,r,o,l,h){i.getVertexPosition(o,Ua),i.getVertexPosition(l,Fa),i.getVertexPosition(h,ka);let f=fd(i,e,t,n,Ua,Fa,ka,_c);if(f){let m=new pe;ui.getBarycoord(_c,Ua,Fa,ka,m),s&&(f.uv=ui.getInterpolatedAttribute(s,o,l,h,m,new st)),a&&(f.uv1=ui.getInterpolatedAttribute(a,o,l,h,m,new st)),r&&(f.normal=ui.getInterpolatedAttribute(r,o,l,h,m,new pe),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new pe,materialIndex:0};ui.getNormal(Ua,Fa,ka,u.normal),f.face=u,f.barycoord=m}return f}var an=class extends Yt{constructor(e=null,t=1,n=1,s,a,r,o,l,h=Ut,f=Ut,m,u){super(null,r,o,l,h,f,s,a,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Li=new Bn,pd=new st(.5,.5),Va=new pe,zi=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,a=new Rn,r=new Rn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],h=a[3],f=a[4],m=a[5],u=a[6],_=a[7],c=a[8],R=a[9],v=a[10],p=a[11],z=a[12],X=a[13],w=a[14],U=a[15];if(s[0].setComponents(h-r,_-f,p-c,U-z).normalize(),s[1].setComponents(h+r,_+f,p+c,U+z).normalize(),s[2].setComponents(h+o,_+m,p+R,U+X).normalize(),s[3].setComponents(h-o,_-m,p-R,U-X).normalize(),n)s[4].setComponents(l,u,v,w).normalize(),s[5].setComponents(h-l,_-u,p-v,U-w).normalize();else if(s[4].setComponents(h-l,_-u,p-v,U-w).normalize(),t===In)s[5].setComponents(h+l,_+u,p+v,U+w).normalize();else if(t===zs)s[5].setComponents(l,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);let t=pd.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ys=class extends Yt{constructor(e=[],t=Si,n,s,a,r,o,l,h,f){super(e,t,n,s,a,r,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Vn=class extends Yt{constructor(e,t,n=Dn,s,a,r,o=Ut,l=Ut,h,f=_n,m=1){if(f!==_n&&f!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,a,r,o,l,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},or=class extends Vn{constructor(e,t=Dn,n=Si,s,a,r=Ut,o=Ut,l,h=_n){let f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,n,s,a,r,o,l,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$s=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gs=class i extends vt{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],h=[],f=[],m=[],u=0,_=0;c("z","y","x",-1,-1,n,t,e,r,a,0),c("z","y","x",1,-1,n,t,-e,r,a,1),c("x","z","y",1,1,e,n,t,s,r,2),c("x","z","y",1,-1,e,n,-t,s,r,3),c("x","y","z",1,-1,e,t,n,s,a,4),c("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(m,2));function c(R,v,p,z,X,w,U,g,T,d,S){let P=w/T,B=U/d,ee=w/2,j=U/2,H=g/2,y=T+1,x=d+1,b=0,I=0,N=new pe;for(let q=0;q<x;q++){let W=q*B-j;for(let C=0;C<y;C++){let V=C*P-ee;N[R]=V*z,N[v]=W*X,N[p]=H,h.push(N.x,N.y,N.z),N[R]=0,N[v]=0,N[p]=g>0?1:-1,f.push(N.x,N.y,N.z),m.push(C/T),m.push(1-q/d),b+=1}}for(let q=0;q<d;q++)for(let W=0;W<T;W++){let C=u+W+y*q,V=u+W+y*(q+1),M=u+(W+1)+y*(q+1),k=u+(W+1)+y*q;l.push(C,V,k),l.push(V,M,k),I+=6}o.addGroup(_,I,S),_+=I,u+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function md(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,a=hh(i,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,h;if(n&&(a=_d(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let f=o,m=l;for(let u=t;u<s;u+=t){let _=i[u],c=i[u+1];_<o&&(o=_),c<l&&(l=c),_>f&&(f=_),c>m&&(m=c)}h=Math.max(f-o,m-l),h=h!==0?32767/h:0}return Js(a,r,t,o,l,h,0),r}function hh(i,e,t,n,s){let a;if(s===Pd(i,e,t,n)>0)for(let r=e;r<t;r+=n)a=bc(r/n|0,i[r],i[r+1],a);else for(let r=t-n;r>=e;r-=n)a=bc(r/n|0,i[r],i[r+1],a);return a&&vs(a,a.next)&&(js(a),a=a.next),a}function Oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vs(t,t.next)||Lt(t.prev,t,t.next)===0)){if(js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Js(i,e,t,n,s,a,r){if(!i)return;!r&&a&&Td(i,n,s,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(a?vd(i,n,s,a):gd(i)){e.push(l.i,i.i,h.i),js(i),i=h.next,o=h.next;continue}if(i=h,i===o){r?r===1?(i=xd(Oi(i),e),Js(i,e,t,n,s,a,2)):r===2&&yd(i,e,t,n,s,a):Js(Oi(i),e,t,n,s,a,1);break}}}function gd(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let s=e.x,a=t.x,r=n.x,o=e.y,l=t.y,h=n.y,f=Math.min(s,a,r),m=Math.min(o,l,h),u=Math.max(s,a,r),_=Math.max(o,l,h),c=n.next;for(;c!==e;){if(c.x>=f&&c.x<=u&&c.y>=m&&c.y<=_&&Us(s,o,a,l,r,h,c.x,c.y)&&Lt(c.prev,c,c.next)>=0)return!1;c=c.next}return!0}function vd(i,e,t,n){let s=i.prev,a=i,r=i.next;if(Lt(s,a,r)>=0)return!1;let o=s.x,l=a.x,h=r.x,f=s.y,m=a.y,u=r.y,_=Math.min(o,l,h),c=Math.min(f,m,u),R=Math.max(o,l,h),v=Math.max(f,m,u),p=Zo(_,c,e,t,n),z=Zo(R,v,e,t,n),X=i.prevZ,w=i.nextZ;for(;X&&X.z>=p&&w&&w.z<=z;){if(X.x>=_&&X.x<=R&&X.y>=c&&X.y<=v&&X!==s&&X!==r&&Us(o,f,l,m,h,u,X.x,X.y)&&Lt(X.prev,X,X.next)>=0||(X=X.prevZ,w.x>=_&&w.x<=R&&w.y>=c&&w.y<=v&&w!==s&&w!==r&&Us(o,f,l,m,h,u,w.x,w.y)&&Lt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;X&&X.z>=p;){if(X.x>=_&&X.x<=R&&X.y>=c&&X.y<=v&&X!==s&&X!==r&&Us(o,f,l,m,h,u,X.x,X.y)&&Lt(X.prev,X,X.next)>=0)return!1;X=X.prevZ}for(;w&&w.z<=z;){if(w.x>=_&&w.x<=R&&w.y>=c&&w.y<=v&&w!==s&&w!==r&&Us(o,f,l,m,h,u,w.x,w.y)&&Lt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function xd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!vs(n,s)&&dh(n,t,t.next,s)&&Zs(n,s)&&Zs(s,n)&&(e.push(n.i,t.i,s.i),js(t),js(t.next),t=i=s),t=t.next}while(t!==i);return Oi(t)}function yd(i,e,t,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Cd(r,o)){let l=fh(r,o);r=Oi(r,r.next),l=Oi(l,l.next),Js(r,e,t,n,s,a,0),Js(l,e,t,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function _d(i,e,t,n){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*n,l=a<r-1?e[a+1]*n:i.length,h=hh(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Ed(h))}s.sort(bd);for(let a=0;a<s.length;a++)t=Md(s[a],t);return t}function bd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Md(i,e){let t=Sd(i,e);if(!t)return e;let n=fh(t,i);return Oi(n,n.next),Oi(t,t.next)}function Sd(i,e){let t=e,n=i.x,s=i.y,a=-1/0,r;if(vs(i,t))return t;do{if(vs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>a&&(a=m,r=t.x<t.next.x?t:t.next,m===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,h=r.y,f=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&uh(s<h?n:a,s,l,h,s<h?a:n,s,t.x,t.y)){let m=Math.abs(s-t.y)/(n-t.x);Zs(t,i)&&(m<f||m===f&&(t.x>r.x||t.x===r.x&&wd(r,t)))&&(r=t,f=m)}t=t.next}while(t!==o);return r}function wd(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function Td(i,e,t,n){let s=i;do s.z===0&&(s.z=Zo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ad(s)}function Ad(i){let e,t=1;do{let n=i,s;i=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let h=0;h<t&&(o++,r=r.nextZ,!!r);h++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=r}a.nextZ=null,t*=2}while(e>1);return i}function Zo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ed(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function uh(i,e,t,n,s,a,r,o){return(s-r)*(e-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(n-o)}function Us(i,e,t,n,s,a,r,o){return!(i===r&&e===o)&&uh(i,e,t,n,s,a,r,o)}function Cd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Rd(i,e)&&(Zs(i,e)&&Zs(e,i)&&Id(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||vs(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vs(i,e){return i.x===e.x&&i.y===e.y}function dh(i,e,t,n){let s=Ha(Lt(i,e,t)),a=Ha(Lt(i,e,n)),r=Ha(Lt(t,n,i)),o=Ha(Lt(t,n,e));return!!(s!==a&&r!==o||s===0&&Ga(i,t,e)||a===0&&Ga(i,n,e)||r===0&&Ga(t,i,n)||o===0&&Ga(t,e,n))}function Ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ha(i){return i>0?1:i<0?-1:0}function Rd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zs(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Id(i,e){let t=i,n=!1,s=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function fh(i,e){let t=jo(i.i,i.x,i.y),n=jo(e.i,e.x,e.y),s=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function bc(i,e,t,n){let s=jo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pd(i,e,t,n){let s=0;for(let a=e,r=t-n;a<t;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}var Ko=class{static triangulate(e,t,n=2){return md(e,t,n)}},Ks=class i{static area(e){let t=e.length,n=0;for(let s=t-1,a=0;a<t;s=a++)n+=e[s].x*e[a].y-e[a].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],a=[];Mc(e),Sc(n,e);let r=e.length;t.forEach(Mc);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Sc(n,t[l]);let o=Ko.triangulate(n,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Mc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qs=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,f=l+1,m=e/o,u=t/l,_=[],c=[],R=[],v=[];for(let p=0;p<f;p++){let z=p*u-r;for(let X=0;X<h;X++){let w=X*m-a;c.push(w,-z,0),R.push(0,0,1),v.push(X/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let z=0;z<o;z++){let X=z+h*p,w=z+h*(p+1),U=z+1+h*(p+1),g=z+1+h*p;_.push(X,w,g),_.push(w,U,g)}this.setIndex(_),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(R,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Hi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(wc(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(wc(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Hi(i[t]);for(let s in n)e[s]=n[s]}return e}function wc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ld(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var ph={clone:Hi,merge:Zt},Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=Ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lr=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var cr=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hr=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ur=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yo,endingEnd:Yo}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case $o:a=e,o=2*t-n;break;case Jo:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $o:r=e,l=2*n-t;break;case Jo:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,_=this._weightNext,c=(n-t)/(s-t),R=c*c,v=R*c,p=-u*v+2*u*R-u*c,z=(1+u)*v+(-1.5-2*u)*R+(-.5+u)*c+1,X=(-1-_)*v+(1.5+_)*R+.5*c,w=_*v-_*R;for(let U=0;U!==o;++U)a[U]=p*r[f+U]+z*r[h+U]+X*r[l+U]+w*r[m+U];return a}},dr=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(n-t)/(s-t),m=1-f;for(let u=0;u!==o;++u)a[u]=r[h+u]*m+r[l+u]*f;return a}},fr=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pr=class extends vi{interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let c=(n-t)/(s-t),R=1-c;for(let v=0;v!==o;++v)a[v]=r[h+v]*R+r[l+v]*c;return a}let u=o*2,_=e-1;for(let c=0;c!==o;++c){let R=r[h+c],v=r[l+c],p=_*u+c*2,z=m[p],X=m[p+1],w=e*u+c*2,U=f[w],g=f[w+1],T=Fd(n,t,z,U,s);a[c]=mh(T,R,X,g,v)}return a}};function mh(i,e,t,n,s){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function Ud(i,e,t,n,s){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function Fd(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){let o=mh(a,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ud(a,e,t,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=os(t,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:os(e.times,Array),values:os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qo(e.settings)&&(n.settings={inTangents:os(e.settings.inTangents,Array),outTangents:os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ur(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case tr:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break;case Xo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return tr;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qo(this.settings)&&(Tc(this.settings.inTangents,e),Tc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Xu(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Ke("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(s)l=!0;else{let m=o*n,u=m-n,_=m+n;for(let c=0;c!==n;++c){let R=t[m+c];if(R!==t[u+c]||R!==t[_+c]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let m=o*n,u=r*n;for(let _=0;_!==n;++_)t[u+_]=t[m+_]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,h=0;h!==n;++h)t[l+h]=t[o+h];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=tr;var xi=class extends dn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Fs;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};mr.prototype.ValueTypeName="color";var gr=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};gr.prototype.ValueTypeName="number";var vr=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let f=h+o;h!==f;h+=4)bn.slerpFlat(a,0,r,h-o,r,h,l);return a}},ea=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vr(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends dn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Fs;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};xr.prototype.ValueTypeName="vector";var yr=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return h.push(f,m),this},this.removeHandler=function(f){let m=h.indexOf(f);return m!==-1&&h.splice(m,2),this},this.getHandler=function(f){for(let m=0,u=h.length;m<u;m+=2){let _=h[m],c=h[m+1];if(_.global&&(_.lastIndex=0),_.test(f))return c}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gh=new yr,_r=class{constructor(e){this.manager=e!==void 0?e:gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=new pe,qa=new bn,kn=new pe,ta=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wa,qa,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,qa,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wa,qa,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,qa,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hi=new pe,Ac=new st,Ec=new st,Xt=class extends ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Ac,Ec),t.subVectors(Ec,Ac)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/h,s*=r.width/l,n*=r.height/h}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _i=class extends ta{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var bi=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ls=-90,cs=1,br=class extends Mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(ls,cs,e,t);s.layers=this.layers,this.add(s);let a=new Xt(ls,cs,e,t);a.layers=this.layers,this.add(a);let r=new Xt(ls,cs,e,t);r.layers=this.layers,this.add(r);let o=new Xt(ls,cs,e,t);o.layers=this.layers,this.add(o);let l=new Xt(ls,cs,e,t);l.layers=this.layers,this.add(l);let h=new Xt(ls,cs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(let h of t)this.remove(h);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,h,f]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),c=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.generateMipmaps=R,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,u,_),e.xr.enabled=c,n.texture.needsPMREMUpdate=!0}},Mr=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wl="\\[\\]\\.:\\/",kd=new RegExp("["+wl+"]","g"),Tl="[^"+wl+"]",zd="[^"+wl.replace("\\.","")+"]",Od=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Bd=/(WCOD+)?/.source.replace("WCOD",zd),Vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Hd=new RegExp("^"+Od+Bd+Vd+Gd+"$"),Wd=["material","materials","bones","map"],Qo=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kd,"")}static parseTrackName(e){let t=Hd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Wd.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let r=e[s];if(r===void 0){let h=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Qo;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1);var na=class extends gi{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var el=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};function Al(i,e,t,n){let s=qd(n);switch(t){case yl:return i*e;case Gi:return i*e/s.components*s.byteLength;case Rr:return i*e/s.components*s.byteLength;case Ai:return i*e*2/s.components*s.byteLength;case Ir:return i*e*2/s.components*s.byteLength;case _l:return i*e*3/s.components*s.byteLength;case Jt:return i*e*4/s.components*s.byteLength;case Pr:return i*e*4/s.components*s.byteLength;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dr:case Ur:return Math.max(i,16)*Math.max(e,8)/4;case Lr:case Nr:return Math.max(i,8)*Math.max(e,8)/2;case Fr:case kr:case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zr:case ua:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $r:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case no:case io:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ao:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case da:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qd(i){switch(i){case nn:case ml:return{byteLength:1,components:1};case wi:case gl:case pn:return{byteLength:2,components:1};case Er:case Cr:return{byteLength:2,components:4};case Dn:case Ar:case fn:return{byteLength:4,components:1};case vl:case xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function zh(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Yd(i){let e=new WeakMap;function t(o,l){let h=o.array,f=o.usage,m=h.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,h,f),o.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,h){let f=l.array,m=l.updateRanges;if(i.bindBuffer(h,o),m.length===0)i.bufferSubData(h,0,f);else{m.sort((_,c)=>_.start-c.start);let u=0;for(let _=1;_<m.length;_++){let c=m[u],R=m[_];R.start<=c.start+c.count+1?c.count=Math.max(c.count,R.start+R.count-c.start):(++u,m[u]=R)}m.length=u+1;for(let _=0,c=m.length;_<c;_++){let R=m[_];i.bufferSubData(h,R.start*f.BYTES_PER_ELEMENT,f,R.start,R.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:a,update:r}}var $d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,Zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ff=`#ifdef USE_GRADIENTMAP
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
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,Yf=`uniform sampler2D dfgLUT;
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
}`,$f=`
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ap=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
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
#endif`,dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Np=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,ym=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,Mm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:$d,alphahash_pars_fragment:Jd,alphamap_fragment:Zd,alphamap_pars_fragment:jd,alphatest_fragment:Kd,alphatest_pars_fragment:Qd,aomap_fragment:ef,aomap_pars_fragment:tf,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:af,beginnormal_vertex:rf,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:vf,common:xf,cube_uv_reflection_fragment:yf,defaultnormal_vertex:_f,displacementmap_pars_vertex:bf,displacementmap_vertex:Mf,emissivemap_fragment:Sf,emissivemap_pars_fragment:wf,colorspace_fragment:Tf,colorspace_pars_fragment:Af,envmap_fragment:Ef,envmap_common_pars_fragment:Cf,envmap_pars_fragment:Rf,envmap_pars_vertex:If,envmap_physical_pars_fragment:Vf,envmap_vertex:Pf,fog_vertex:Lf,fog_pars_vertex:Df,fog_fragment:Nf,fog_pars_fragment:Uf,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:kf,lights_lambert_fragment:zf,lights_lambert_pars_fragment:Of,lights_pars_begin:Bf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Hf,lights_phong_fragment:Wf,lights_phong_pars_fragment:qf,lights_physical_fragment:Xf,lights_physical_pars_fragment:Yf,lights_fragment_begin:$f,lights_fragment_maps:Jf,lights_fragment_end:Zf,lightprobes_pars_fragment:jf,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:ep,logdepthbuf_vertex:tp,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:ap,metalnessmap_fragment:rp,metalnessmap_pars_fragment:op,morphinstance_vertex:lp,morphcolor_vertex:cp,morphnormal_vertex:hp,morphtarget_pars_vertex:up,morphtarget_vertex:dp,normal_fragment_begin:fp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:vp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:yp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:bp,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:wp,premultiplied_alpha_fragment:Tp,project_vertex:Ap,dithering_fragment:Ep,dithering_pars_fragment:Cp,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Np,skinbase_vertex:Up,skinning_pars_vertex:Fp,skinning_vertex:kp,skinnormal_vertex:zp,specularmap_fragment:Op,specularmap_pars_fragment:Bp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Gp,transmission_fragment:Hp,transmission_pars_fragment:Wp,uv_pars_fragment:qp,uv_pars_vertex:Xp,uv_vertex:Yp,worldpos_vertex:$p,background_vert:Jp,background_frag:Zp,backgroundCube_vert:jp,backgroundCube_frag:Kp,cube_vert:Qp,cube_frag:em,depth_vert:tm,depth_frag:nm,distance_vert:im,distance_frag:sm,equirect_vert:am,equirect_frag:rm,linedashed_vert:om,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:dm,meshmatcap_vert:fm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:vm,meshphong_frag:xm,meshphysical_vert:ym,meshphysical_frag:_m,meshtoon_vert:bm,meshtoon_frag:Mm,points_vert:Sm,points_frag:wm,shadow_vert:Tm,shadow_frag:Am,sprite_vert:Em,sprite_frag:Cm},Ve={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new pe},probesMax:{value:new pe},probesResolution:{value:new pe}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Wn={basic:{uniforms:Zt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Zt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Zt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Zt([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Zt([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ct(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Zt([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Zt([Ve.points,Ve.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Zt([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Zt([Ve.common,Ve.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Zt([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Zt([Ve.sprite,Ve.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Zt([Ve.common,Ve.displacementmap,{referencePosition:{value:new pe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Zt([Ve.lights,Ve.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Wn.physical={uniforms:Zt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var co={r:0,b:0,g:0},Rm=new mt,Oh=new Qe;Oh.set(-1,0,0,0,1,0,0,0,1);function Im(i,e,t,n,s,a){let r=new ct(0),o=s===!0?0:1,l,h,f=null,m=0,u=null;function _(z){let X=z.isScene===!0?z.background:null;if(X&&X.isTexture){let w=z.backgroundBlurriness>0;X=e.get(X,w)}return X}function c(z){let X=!1,w=_(z);w===null?v(r,o):w&&w.isColor&&(v(w,1),X=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||X)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(z,X){let w=_(X);w&&(w.isCubeTexture||w.mapping===aa)?(h===void 0&&(h=new ht(new gs(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Hi(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,g,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=w,h.material.uniforms.backgroundBlurriness.value=X.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=X.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(X.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Oh),h.material.toneMapped=rt.getTransfer(w.colorSpace)!==pt,(f!==w||m!==w.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=w,m=w.version,u=i.toneMapping),h.layers.enableAll(),z.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ht(new Qs(2,2),new ut({name:"BackgroundMaterial",uniforms:Hi(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=X.backgroundIntensity,l.material.toneMapped=rt.getTransfer(w.colorSpace)!==pt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||m!==w.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,m=w.version,u=i.toneMapping),l.layers.enableAll(),z.unshift(l,l.geometry,l.material,0,0,null))}function v(z,X){z.getRGB(co,Sl(i)),t.buffers.color.setClear(co.r,co.g,co.b,X,a)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(z,X=1){r.set(z),o=X,v(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(z){o=z,v(r,o)},render:c,addToRenderList:R,dispose:p}}function Pm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),a=s,r=!1;function o(B,ee,j,H,y){let x=!1,b=m(B,H,j,ee);a!==b&&(a=b,h(a.object)),x=_(B,H,j,y),x&&c(B,H,j,y),y!==null&&e.update(y,i.ELEMENT_ARRAY_BUFFER),(x||r)&&(r=!1,w(B,ee,j,H),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))}function l(){return i.createVertexArray()}function h(B){return i.bindVertexArray(B)}function f(B){return i.deleteVertexArray(B)}function m(B,ee,j,H){let y=H.wireframe===!0,x=n[ee.id];x===void 0&&(x={},n[ee.id]=x);let b=B.isInstancedMesh===!0?B.id:0,I=x[b];I===void 0&&(I={},x[b]=I);let N=I[j.id];N===void 0&&(N={},I[j.id]=N);let q=N[y];return q===void 0&&(q=u(l()),N[y]=q),q}function u(B){let ee=[],j=[],H=[];for(let y=0;y<t;y++)ee[y]=0,j[y]=0,H[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:j,attributeDivisors:H,object:B,attributes:{},index:null}}function _(B,ee,j,H){let y=a.attributes,x=ee.attributes,b=0,I=j.getAttributes();for(let N in I)if(I[N].location>=0){let W=y[N],C=x[N];if(C===void 0&&(N==="instanceMatrix"&&B.instanceMatrix&&(C=B.instanceMatrix),N==="instanceColor"&&B.instanceColor&&(C=B.instanceColor)),W===void 0||W.attribute!==C||C&&W.data!==C.data)return!0;b++}return a.attributesNum!==b||a.index!==H}function c(B,ee,j,H){let y={},x=ee.attributes,b=0,I=j.getAttributes();for(let N in I)if(I[N].location>=0){let W=x[N];W===void 0&&(N==="instanceMatrix"&&B.instanceMatrix&&(W=B.instanceMatrix),N==="instanceColor"&&B.instanceColor&&(W=B.instanceColor));let C={};C.attribute=W,W&&W.data&&(C.data=W.data),y[N]=C,b++}a.attributes=y,a.attributesNum=b,a.index=H}function R(){let B=a.newAttributes;for(let ee=0,j=B.length;ee<j;ee++)B[ee]=0}function v(B){p(B,0)}function p(B,ee){let j=a.newAttributes,H=a.enabledAttributes,y=a.attributeDivisors;j[B]=1,H[B]===0&&(i.enableVertexAttribArray(B),H[B]=1),y[B]!==ee&&(i.vertexAttribDivisor(B,ee),y[B]=ee)}function z(){let B=a.newAttributes,ee=a.enabledAttributes;for(let j=0,H=ee.length;j<H;j++)ee[j]!==B[j]&&(i.disableVertexAttribArray(j),ee[j]=0)}function X(B,ee,j,H,y,x,b){b===!0?i.vertexAttribIPointer(B,ee,j,y,x):i.vertexAttribPointer(B,ee,j,H,y,x)}function w(B,ee,j,H){R();let y=H.attributes,x=j.getAttributes(),b=ee.defaultAttributeValues;for(let I in x){let N=x[I];if(N.location>=0){let q=y[I];if(q===void 0&&(I==="instanceMatrix"&&B.instanceMatrix&&(q=B.instanceMatrix),I==="instanceColor"&&B.instanceColor&&(q=B.instanceColor)),q!==void 0){let W=q.normalized,C=q.itemSize,V=e.get(q);if(V===void 0)continue;let M=V.buffer,k=V.type,K=V.bytesPerElement,F=k===i.INT||k===i.UNSIGNED_INT||q.gpuType===Ar;if(q.isInterleavedBufferAttribute){let L=q.data,te=L.stride,ae=q.offset;if(L.isInstancedInterleavedBuffer){for(let J=0;J<N.locationSize;J++)p(N.location+J,L.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let J=0;J<N.locationSize;J++)v(N.location+J);i.bindBuffer(i.ARRAY_BUFFER,M);for(let J=0;J<N.locationSize;J++)X(N.location+J,C/N.locationSize,k,W,te*K,(ae+C/N.locationSize*J)*K,F)}else{if(q.isInstancedBufferAttribute){for(let L=0;L<N.locationSize;L++)p(N.location+L,q.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let L=0;L<N.locationSize;L++)v(N.location+L);i.bindBuffer(i.ARRAY_BUFFER,M);for(let L=0;L<N.locationSize;L++)X(N.location+L,C/N.locationSize,k,W,C*K,C/N.locationSize*L*K,F)}}else if(b!==void 0){let W=b[I];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}z()}function U(){S();for(let B in n){let ee=n[B];for(let j in ee){let H=ee[j];for(let y in H){let x=H[y];for(let b in x)f(x[b].object),delete x[b];delete H[y]}}delete n[B]}}function g(B){if(n[B.id]===void 0)return;let ee=n[B.id];for(let j in ee){let H=ee[j];for(let y in H){let x=H[y];for(let b in x)f(x[b].object),delete x[b];delete H[y]}}delete n[B.id]}function T(B){for(let ee in n){let j=n[ee];for(let H in j){let y=j[H];if(y[B.id]===void 0)continue;let x=y[B.id];for(let b in x)f(x[b].object),delete x[b];delete y[B.id]}}}function d(B){for(let ee in n){let j=n[ee],H=B.isInstancedMesh===!0?B.id:0,y=j[H];if(y!==void 0){for(let x in y){let b=y[x];for(let I in b)f(b[I].object),delete b[I];delete y[x]}delete j[H],Object.keys(j).length===0&&delete n[ee]}}}function S(){P(),r=!0,a!==s&&(a=s,h(a.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:P,dispose:U,releaseStatesOfGeometry:g,releaseStatesOfObject:d,releaseStatesOfProgram:T,initAttributes:R,enableAttribute:v,disableUnusedAttributes:z}}function Lm(i,e,t){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let _=0;_<f;_++)u+=h[_];t.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Dm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==Jt&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let d=T===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==nn&&T!==fn&&!d&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=l(h);f!==h&&(Ze("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let m=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),c=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),z=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),X=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),g=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:_,maxVertexTextures:c,maxTextureSize:R,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:z,maxVaryings:X,maxFragmentUniforms:w,maxSamples:U,samples:g}}function Nm(i){let e=this,t=null,n=0,s=!1,a=!1,r=new Rn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let _=m.length!==0||u||n!==0||s;return s=u,n=m.length,_},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,u){t=f(m,u,0)},this.setState=function(m,u,_){let c=m.clippingPlanes,R=m.clipIntersection,v=m.clipShadows,p=i.get(m);if(!s||c===null||c.length===0||a&&!v)a?f(null):h();else{let z=a?0:n,X=z*4,w=p.clippingState||null;l.value=w,w=f(c,u,X,_);for(let U=0;U!==X;++U)w[U]=t[U];p.clippingState=w,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=z}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(m,u,_,c){let R=m!==null?m.length:0,v=null;if(R!==0){if(v=l.value,c!==!0||v===null){let p=_+R*4,z=u.matrixWorldInverse;o.getNormalMatrix(z),(v===null||v.length<p)&&(v=new Float32Array(p));for(let X=0,w=_;X!==R;++X,w+=4)r.copy(m[X]).applyMatrix4(z,o),r.normal.toArray(v,w),v[w+3]=r.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,v}}var ws=4,Um=6,Fm=20,km=256,pa=new _i,vh=new ct,El=null,Cl=0,Rl=0,Il=!1,zm=new pe,Wi=new pe,uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:r=256,position:o=zm}=a;El=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Cl,Rl),this._renderer.xr.enabled=Il,e.scissorTest=!1,Ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Si||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:pn,format:Jt,colorSpace:Ni,depthBuffer:!1},s=xh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xh(e,t,n);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Om(a)),this._blurMaterial=Vm(a,e,t),this._ggxMaterial=Bm(a,e,t)}return s}_compileMaterial(e){let t=new ht(new vt,e);this._renderer.compile(t,pa)}_sceneToCubeUV(e,t,n,s,a){let l=new Xt(90,1,t,n),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,_=m.toneMapping;m.getClearColor(vh),m.toneMapping=Ln,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new gs,new Xs({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let R=this._backgroundBox,v=R.material,p=!1,z=e.background;z?z.isColor&&(v.color.copy(z),e.background=null,p=!0):(v.color.copy(vh),p=!0);for(let X=0;X<6;X++){let w=X%3;w===0?(l.up.set(0,h[X],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[X],a.y,a.z)):w===1?(l.up.set(0,0,h[X]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[X],a.z)):(l.up.set(0,h[X],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[X]));let U=this._cubeSize;Ss(s,w*U,X>2?U:0,U,U),m.setRenderTarget(s),p&&m.render(R,l),m.render(e,l)}m.toneMapping=_,m.autoClear=u,e.background=z}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Si||e.mapping===Vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());let a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;let o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;Ss(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,pa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;let l=r.uniforms,h=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),m=Math.sqrt(h*h-f*f),u=h*1.25,_=m*u,{_lodMax:c}=this,R=this._sizeLods[n],v=3*R*(n>c-ws?n-c+ws:0),p=4*(this._cubeSize-R);l.envMap.value=e.texture,l.roughness.value=_,l.mipInt.value=c-t,Ss(a,v,p,3*R,2*R),s.setRenderTarget(a),s.render(o,pa),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=c-n,Ss(e,v,p,3*R,2*R),s.setRenderTarget(e),s.render(o,pa)}_blur(e,t,n,s){let a=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,n,r),this._blurPass(a,e,n,n,r)}_blurPass(e,t,n,s,a){let r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let h=o.uniforms;h.envMap.value=e.texture,h.sigma.value=a,h.mipInt.value=this._lodMax-n;let f=this._sizeLods[s],m=3*f*(s>this._lodMax-ws?s-this._lodMax+ws:0),u=4*(this._cubeSize-f);Ss(t,m,u,3*f,2*f),r.setRenderTarget(t),r.render(l,pa)}};function Om(i){let e=[],t=[],n=i,s=i-ws+1+Um;for(let a=0;a<s;a++){let r=Math.pow(2,n);e.push(r);let o=1/(r-2),l=-o,h=1+o,f=[l,l,h,l,h,h,l,l,h,h,l,h],m=6,u=6,_=3,c=new Float32Array(_*u*m),R=new Float32Array(_*u*m);for(let p=0;p<m;p++){let z=p%3*2/3-1,X=p>2?0:-1,w=[z,X,0,z+2/3,X,0,z+2/3,X+1,0,z,X,0,z+2/3,X+1,0,z,X+1,0];c.set(w,_*u*p);for(let U=0;U<u;U++){let g=f[U*2]*2-1,T=f[U*2+1]*2-1;p===0?Wi.set(1,T,g):p===1?Wi.set(-g,1,-T):p===2?Wi.set(-g,T,1):p===3?Wi.set(-1,T,-g):p===4?Wi.set(-g,-1,T):Wi.set(g,T,-1),Wi.toArray(R,(p*u+U)*_)}}let v=new vt;v.setAttribute("position",new Pt(c,_)),v.setAttribute("outputDirection",new Pt(R,_)),t.push(new ht(v,null)),n>ws&&n--}return{lodMeshes:t,sizeLods:e}}function xh(i,e,t){let n=new $t(i,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ss(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bm(i,e,t){return new ut({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:km,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:mo(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Vm(i,e,t){return new ut({name:"SphericalGaussianBlur",defines:{SAMPLES:Fm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:mo(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function yh(){return new ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mo(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function _h(){return new ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function mo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var fo=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ys(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),a=new ut({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Gn});a.uniforms.tEquirect.value=t;let r=new ht(s,a),o=t.minFilter;return t.minFilter===Sn&&(t.minFilter=_t),new br(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}};function Gm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,_=!1){return u==null?null:_?r(u):a(u)}function a(u){if(u&&u.isTexture){let _=u.mapping;if(_===Sr||_===wr)if(e.has(u)){let c=e.get(u).texture;return o(c,u.mapping)}else{let c=u.image;if(c&&c.height>0){let R=new fo(c.height);return R.fromEquirectangularTexture(i,u),e.set(u,R),u.addEventListener("dispose",h),o(R.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){let _=u.mapping,c=_===Sr||_===wr,R=_===Si||_===Vi;if(c||R){let v=t.get(u),p=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new uo(i)),v=c?n.fromEquirectangular(u,v):n.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),v.texture;if(v!==void 0)return v.texture;{let z=u.image;return c&&z&&z.height>0||R&&z&&l(z)?(n===null&&(n=new uo(i)),v=c?n.fromEquirectangular(u):n.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),u.addEventListener("dispose",f),v.texture):null}}}return u}function o(u,_){return _===Sr?u.mapping=Si:_===wr&&(u.mapping=Vi),u}function l(u){let _=0,c=6;for(let R=0;R<c;R++)u[R]!==void 0&&_++;return _===c}function h(u){let _=u.target;_.removeEventListener("dispose",h);let c=e.get(_);c!==void 0&&(e.delete(_),c.dispose())}function f(u){let _=u.target;_.removeEventListener("dispose",f);let c=t.get(_);c!==void 0&&(t.delete(_),c.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Hm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function Wm(i,e,t,n){let s={},a=new WeakMap;function r(m){let u=m.target;u.index!==null&&e.remove(u.index);for(let c in u.attributes)e.remove(u.attributes[c]);u.removeEventListener("dispose",r),delete s[u.id];let _=a.get(u);_&&(e.remove(_),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(m,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(m){let u=m.attributes;for(let _ in u)e.update(u[_],i.ARRAY_BUFFER)}function h(m){let u=[],_=m.index,c=m.attributes.position,R=0;if(c===void 0)return;if(_!==null){let z=_.array;R=_.version;for(let X=0,w=z.length;X<w;X+=3){let U=z[X+0],g=z[X+1],T=z[X+2];u.push(U,g,g,T,T,U)}}else{let z=c.array;R=c.version;for(let X=0,w=z.length/3-1;X<w;X+=3){let U=X+0,g=X+1,T=X+2;u.push(U,g,g,T,T,U)}}let v=new(c.count>=65535?qs:Ws)(u,1);v.version=R;let p=a.get(m);p&&e.remove(p),a.set(m,v)}function f(m){let u=a.get(m);if(u){let _=m.index;_!==null&&u.version<_.version&&h(m)}else h(m);return a.get(m)}return{get:o,update:l,getWireframeAttribute:f}}function qm(i,e,t){let n;function s(m){n=m}let a,r;function o(m){a=m.type,r=m.bytesPerElement}function l(m,u){i.drawElements(n,u,a,m*r),t.update(u,n,1)}function h(m,u,_){_!==0&&(i.drawElementsInstanced(n,u,a,m*r,_),t.update(u,n,_))}function f(m,u,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,m,0,_);let R=0;for(let v=0;v<_;v++)R+=u[v];t.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function Xm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:Ke("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ym(i,e,t){let n=new WeakMap,s=new dt;function a(r,o,l){let h=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==m){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let _=o.morphAttributes.position!==void 0,c=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],z=o.morphAttributes.color||[],X=0;_===!0&&(X=1),c===!0&&(X=2),R===!0&&(X=3);let w=o.attributes.position.count*X,U=1;w>e.maxTextureSize&&(U=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let g=new Float32Array(w*U*4*m),T=new Vs(g,w,U,m);T.type=fn,T.needsUpdate=!0;let d=X*4;for(let P=0;P<m;P++){let B=v[P],ee=p[P],j=z[P],H=w*U*4*P;for(let y=0;y<B.count;y++){let x=y*d;_===!0&&(s.fromBufferAttribute(B,y),g[H+x+0]=s.x,g[H+x+1]=s.y,g[H+x+2]=s.z,g[H+x+3]=0),c===!0&&(s.fromBufferAttribute(ee,y),g[H+x+4]=s.x,g[H+x+5]=s.y,g[H+x+6]=s.z,g[H+x+7]=0),R===!0&&(s.fromBufferAttribute(j,y),g[H+x+8]=s.x,g[H+x+9]=s.y,g[H+x+10]=s.z,g[H+x+11]=j.itemSize===4?s.w:1)}}u={count:m,texture:T,size:new st(w,U)},n.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let _=0;for(let R=0;R<h.length;R++)_+=h[R];let c=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",c),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function $m(i,e,t,n,s){let a=new WeakMap;function r(h){let f=s.render.frame,m=h.geometry,u=e.get(h,m);if(a.get(u)!==f&&(e.update(u),a.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),a.set(h,f))),h.isSkinnedMesh){let _=h.skeleton;a.get(_)!==f&&(_.update(),a.set(_,f))}return u}function o(){a=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:o}}var Jm={[ol]:"LINEAR_TONE_MAPPING",[ll]:"REINHARD_TONE_MAPPING",[cl]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[dl]:"AGX_TONE_MAPPING",[fl]:"NEUTRAL_TONE_MAPPING",[ul]:"CUSTOM_TONE_MAPPING"};function Zm(i,e,t,n,s,a){let r=new $t(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=new vt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let f=new lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ht(h,f),u=new _i(-1,1,1,-1,0,1),_=null,c=null,R=!1,v,p=null,z=[],X=!1;this.setSize=function(w,U){r.setSize(w,U),o!==null&&o.setSize(w,U),l!==null&&l.setSize(w,U);for(let g=0;g<z.length;g++){let T=z[g];T.setSize&&T.setSize(w,U)}},this.setEffects=function(w){z=w,X=z.length>0&&z[0].isRenderPass===!0;let U=r.width,g=r.height;z.length>0&&o===null&&(o=new $t(U,g,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new $t(U,g,{type:pn,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<z.length;T++){let d=z[T];d.setSize&&d.setSize(U,g)}},this.begin=function(w,U){if(R||w.toneMapping===Ln&&z.length===0)return!1;if(p=U,U!==null){let g=U.width,T=U.height;(r.width!==g||r.height!==T)&&this.setSize(g,T)}return X===!1&&w.setRenderTarget(r),v=w.toneMapping,w.toneMapping=Ln,!0},this.hasRenderPass=function(){return X},this.end=function(w,U){w.toneMapping=v,R=!0;let g=r,T=o;for(let d=0;d<z.length;d++){let S=z[d];S.enabled!==!1&&(S.render(w,T,g,U),S.needsSwap!==!1&&(g=T,T=T===o?l:o))}if(_!==w.outputColorSpace||c!==w.toneMapping){_=w.outputColorSpace,c=w.toneMapping,f.defines={},rt.getTransfer(_)===pt&&(f.defines.SRGB_TRANSFER="");let d=Jm[c];d&&(f.defines[d]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(p),w.render(m,u),p=null,R=!1},this.isCompositing=function(){return R},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Bh=new Yt,Dl=new Vn(1,1),Vh=new Vs,Gh=new ar,Hh=new Ys,bh=[],Mh=[],Sh=new Float32Array(16),wh=new Float32Array(9),Th=new Float32Array(4);function As(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=bh[s];if(a===void 0&&(a=new Float32Array(s),bh[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function go(i,e){let t=Mh[e];t===void 0&&(t=new Int32Array(e),Mh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function t0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Th.set(n),i.uniformMatrix2fv(this.addr,!1,Th),Bt(t,n)}}function n0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;wh.set(n),i.uniformMatrix3fv(this.addr,!1,wh),Bt(t,n)}}function i0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Sh.set(n),i.uniformMatrix4fv(this.addr,!1,Sh),Bt(t,n)}}function s0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function l0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function h0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function u0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function d0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Dl.compareFunction=t.isReversedDepthBuffer()?lo:Ms,a=Dl):a=Bh,t.setTexture2D(e||a,s)}function f0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gh,s)}function p0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hh,s)}function m0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vh,s)}function g0(i){switch(i){case 5126:return jm;case 35664:return Km;case 35665:return Qm;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return a0;case 35668:case 35672:return r0;case 35669:case 35673:return o0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}function v0(i,e){i.uniform1fv(this.addr,e)}function x0(i,e){let t=As(e,this.size,2);i.uniform2fv(this.addr,t)}function y0(i,e){let t=As(e,this.size,3);i.uniform3fv(this.addr,t)}function _0(i,e){let t=As(e,this.size,4);i.uniform4fv(this.addr,t)}function b0(i,e){let t=As(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M0(i,e){let t=As(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S0(i,e){let t=As(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w0(i,e){i.uniform1iv(this.addr,e)}function T0(i,e){i.uniform2iv(this.addr,e)}function A0(i,e){i.uniform3iv(this.addr,e)}function E0(i,e){i.uniform4iv(this.addr,e)}function C0(i,e){i.uniform1uiv(this.addr,e)}function R0(i,e){i.uniform2uiv(this.addr,e)}function I0(i,e){i.uniform3uiv(this.addr,e)}function P0(i,e){i.uniform4uiv(this.addr,e)}function L0(i,e,t){let n=this.cache,s=e.length,a=go(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Dl:r=Bh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function D0(i,e,t){let n=this.cache,s=e.length,a=go(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Gh,a[r])}function N0(i,e,t){let n=this.cache,s=e.length,a=go(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Hh,a[r])}function U0(i,e,t){let n=this.cache,s=e.length,a=go(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Vh,a[r])}function F0(i){switch(i){case 5126:return v0;case 35664:return x0;case 35665:return y0;case 35666:return _0;case 35674:return b0;case 35675:return M0;case 35676:return S0;case 5124:case 35670:return w0;case 35667:case 35671:return T0;case 35668:case 35672:return A0;case 35669:case 35673:return E0;case 5125:return C0;case 36294:return R0;case 36295:return I0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return U0}}var Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g0(t.type)}},Ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F0(t.type)}},Fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Ah(i,e){i.seq.push(e),i.map[e.id]=e}function k0(i,e,t){let n=i.name,s=n.length;for(Pl.lastIndex=0;;){let a=Pl.exec(n),r=Pl.lastIndex,o=a[1],l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===s){Ah(t,h===void 0?new Nl(o,i,e):new Ul(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Fl(o),Ah(t,m)),t=m}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);k0(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Eh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var z0=37297,O0=0;function B0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var Ch=new Qe;function V0(i){rt._getMatrix(Ch,rt.workingColorSpace,i);let e=`mat3( ${Ch.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case ks:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+B0(i.getShaderSource(e),o)}else return a}function G0(i,e){let t=V0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var H0={[ol]:"Linear",[ll]:"Reinhard",[cl]:"Cineon",[hl]:"ACESFilmic",[dl]:"AgX",[fl]:"Neutral",[ul]:"Custom"};function W0(i,e){let t=H0[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ho=new pe;function q0(){rt.getLuminanceCoefficients(ho);let i=ho.x.toFixed(4),e=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Y0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function ga(i){return i!==""}function Ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ph(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(J0,j0)}var Z0=new Map;function j0(i,e){let t=it[e];if(t===void 0){let n=Z0.get(e);if(n!==void 0)t=it[n],Ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return kl(t)}var K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(K0,Q0)}function Q0(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var eg={[ia]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function tg(i){return eg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ng={[Si]:"ENVMAP_TYPE_CUBE",[Vi]:"ENVMAP_TYPE_CUBE",[aa]:"ENVMAP_TYPE_CUBE_UV"};function ig(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":ng[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var sg={[Vi]:"ENVMAP_MODE_REFRACTION"};function ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rg={[rl]:"ENVMAP_BLENDING_MULTIPLY",[Yc]:"ENVMAP_BLENDING_MIX",[$c]:"ENVMAP_BLENDING_ADD"};function og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rg[i.combine]||"ENVMAP_BLENDING_NONE"}function lg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cg(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=tg(t),h=ig(t),f=ag(t),m=og(t),u=lg(t),_=X0(t),c=Y0(a),R=s.createProgram(),v,p,z=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ga).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(v=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?it.tonemapping_pars_fragment:"",t.toneMapping!==Ln?W0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,G0("linearToOutputTexel",t.outputColorSpace),q0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),r=kl(r),r=Ih(r,t),r=Ph(r,t),o=kl(o),o=Ih(o,t),o=Ph(o,t),r=Lh(r),o=Lh(o),t.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,v=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Dt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let X=z+v+r,w=z+p+o,U=Eh(s,s.VERTEX_SHADER,X),g=Eh(s,s.FRAGMENT_SHADER,w);s.attachShader(R,U),s.attachShader(R,g),t.index0AttributeName!==void 0?s.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(R,0,"position"),s.linkProgram(R);function T(B){if(i.debug.checkShaderErrors){let ee=s.getProgramInfoLog(R)||"",j=s.getShaderInfoLog(U)||"",H=s.getShaderInfoLog(g)||"",y=ee.trim(),x=j.trim(),b=H.trim(),I=!0,N=!0;if(s.getProgramParameter(R,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,R,U,g);else{let q=Rh(s,U,"vertex"),W=Rh(s,g,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(R,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+y+`
`+q+`
`+W)}else y!==""?Ze("WebGLProgram: Program Info Log:",y):(x===""||b==="")&&(N=!1);N&&(B.diagnostics={runnable:I,programLog:y,vertexShader:{log:x,prefix:v},fragmentShader:{log:b,prefix:p}})}s.deleteShader(U),s.deleteShader(g),d=new Ts(s,R),S=$0(s,R)}let d;this.getUniforms=function(){return d===void 0&&T(this),d};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(R,z0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O0++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=U,this.fragmentShader=g,this}var hg=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ol(e),t.set(e,n)),n}},Ol=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function ug(i){return i===Ai||i===ua||i===da}function dg(i,e,t,n,s,a){let r=new Gs,o=new zl,l=new Set,h=[],f=new Map,m=n.logarithmicDepthBuffer,u=n.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(d){return l.add(d),d===0?"uv":`uv${d}`}function R(d,S,P,B,ee,j){let H=B.fog,y=ee.geometry,x=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?B.environment:null,b=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,I=e.get(d.envMap||x,b),N=I&&I.mapping===aa?I.image.height:null,q=_[d.type];d.precision!==null&&(u=n.getMaxPrecision(d.precision),u!==d.precision&&Ze("WebGLProgram.getParameters:",d.precision,"not supported, using",u,"instead."));let W=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,C=W!==void 0?W.length:0,V=0;y.morphAttributes.position!==void 0&&(V=1),y.morphAttributes.normal!==void 0&&(V=2),y.morphAttributes.color!==void 0&&(V=3);let M,k,K,F;if(q){let Je=Wn[q];M=Je.vertexShader,k=Je.fragmentShader}else{M=d.vertexShader,k=d.fragmentShader;let Je=o.getVertexShaderStage(d),tt=o.getFragmentShaderStage(d);o.update(d,Je,tt),K=Je.id,F=tt.id}let L=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),ae=ee.isInstancedMesh===!0,J=ee.isBatchedMesh===!0,E=!!d.map,D=!!d.matcap,$=!!I,ne=!!d.aoMap,re=!!d.lightMap,Y=!!d.bumpMap&&d.wireframe===!1,oe=!!d.normalMap,de=!!d.displacementMap,ue=!!d.emissiveMap,Ae=!!d.metalnessMap,me=!!d.roughnessMap,ie=d.anisotropy>0,Ie=d.clearcoat>0,Ue=d.dispersion>0,G=d.retroreflectivity>0,A=d.iridescence>0,le=d.sheen>0,ce=d.transmission>0,fe=ie&&!!d.anisotropyMap,Re=Ie&&!!d.clearcoatMap,De=Ie&&!!d.clearcoatNormalMap,_e=Ie&&!!d.clearcoatRoughnessMap,Te=A&&!!d.iridescenceMap,Z=A&&!!d.iridescenceThicknessMap,ve=le&&!!d.sheenColorMap,ge=le&&!!d.sheenRoughnessMap,Ee=!!d.specularMap,Pe=!!d.specularColorMap,Ne=!!d.specularIntensityMap,ke=ce&&!!d.transmissionMap,se=ce&&!!d.thicknessMap,be=!!d.gradientMap,Me=!!d.alphaMap,Le=d.alphaTest>0,Fe=!!d.alphaHash,Ce=!!d.extensions,ze=Ln;d.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ze=i.toneMapping);let Oe={shaderID:q,shaderType:d.type,shaderName:d.name,vertexShader:M,fragmentShader:k,defines:d.defines,customVertexShaderID:K,customFragmentShaderID:F,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:u,batching:J,batchingColor:J&&ee._colorsTexture!==null,instancing:ae,instancingColor:ae&&ee.instanceColor!==null,instancingMorph:ae&&ee.morphTexture!==null,outputColorSpace:L===null?i.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:E,matcap:D,envMap:$,envMapMode:$&&I.mapping,envMapCubeUVHeight:N,aoMap:ne,lightMap:re,bumpMap:Y,normalMap:oe,displacementMap:de,emissiveMap:ue,normalMapObjectSpace:oe&&d.normalMapType===jc,normalMapTangentSpace:oe&&d.normalMapType===bl,packedNormalMap:oe&&d.normalMapType===bl&&ug(d.normalMap.format),metalnessMap:Ae,roughnessMap:me,anisotropy:ie,anisotropyMap:fe,clearcoat:Ie,clearcoatMap:Re,clearcoatNormalMap:De,clearcoatRoughnessMap:_e,dispersion:Ue,retroreflection:G,iridescence:A,iridescenceMap:Te,iridescenceThicknessMap:Z,sheen:le,sheenColorMap:ve,sheenRoughnessMap:ge,specularMap:Ee,specularColorMap:Pe,specularIntensityMap:Ne,transmission:ce,transmissionMap:ke,thicknessMap:se,gradientMap:be,opaque:d.transparent===!1&&d.blending===ys&&d.alphaToCoverage===!1,alphaMap:Me,alphaTest:Le,alphaHash:Fe,combine:d.combine,mapUv:E&&c(d.map.channel),aoMapUv:ne&&c(d.aoMap.channel),lightMapUv:re&&c(d.lightMap.channel),bumpMapUv:Y&&c(d.bumpMap.channel),normalMapUv:oe&&c(d.normalMap.channel),displacementMapUv:de&&c(d.displacementMap.channel),emissiveMapUv:ue&&c(d.emissiveMap.channel),metalnessMapUv:Ae&&c(d.metalnessMap.channel),roughnessMapUv:me&&c(d.roughnessMap.channel),anisotropyMapUv:fe&&c(d.anisotropyMap.channel),clearcoatMapUv:Re&&c(d.clearcoatMap.channel),clearcoatNormalMapUv:De&&c(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&c(d.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&c(d.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&c(d.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&c(d.sheenColorMap.channel),sheenRoughnessMapUv:ge&&c(d.sheenRoughnessMap.channel),specularMapUv:Ee&&c(d.specularMap.channel),specularColorMapUv:Pe&&c(d.specularColorMap.channel),specularIntensityMapUv:Ne&&c(d.specularIntensityMap.channel),transmissionMapUv:ke&&c(d.transmissionMap.channel),thicknessMapUv:se&&c(d.thicknessMap.channel),alphaMapUv:Me&&c(d.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(oe||ie),vertexNormals:!!y.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!y.attributes.uv&&(E||Me),fog:!!H,useFog:d.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||y.attributes.normal===void 0&&oe===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:te,skinning:ee.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:V,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:j.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:E&&d.map.isVideoTexture===!0&&rt.getTransfer(d.map.colorSpace)===pt,decodeVideoTextureEmissive:ue&&d.emissiveMap.isVideoTexture===!0&&rt.getTransfer(d.emissiveMap.colorSpace)===pt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Rt,flipSided:d.side===tn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ce&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&d.extensions.multiDraw===!0||J)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function v(d){let S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)S.push(P),S.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(p(S,d),z(S,d),S.push(i.outputColorSpace)),S.push(d.customProgramCacheKey),S.join()}function p(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapCubeUVHeight),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.morphAttributeCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbes),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function z(d,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),d.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),d.push(r.mask)}function X(d){let S=_[d.type],P;if(S){let B=Wn[S];P=ph.clone(B.uniforms)}else P=d.uniforms;return P}function w(d,S){let P=f.get(S);return P!==void 0?++P.usedTimes:(P=new cg(i,S,d,s),h.push(P),f.set(S,P)),P}function U(d){if(--d.usedTimes===0){let S=h.indexOf(d);h[S]=h[h.length-1],h.pop(),f.delete(d.cacheKey),d.destroy()}}function g(d){o.remove(d)}function T(){o.dispose()}return{getParameters:R,getProgramCacheKey:v,getUniforms:X,acquireProgram:w,releaseProgram:U,releaseShaderCache:g,programs:h,dispose:T}}function fg(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uh(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(u){let _=0;return u.isInstancedMesh&&(_+=2),u.isSkinnedMesh&&(_+=1),_}function o(u,_,c,R,v,p){let z=i[e];return z===void 0?(z={id:u.id,object:u,geometry:_,material:c,materialVariant:r(u),groupOrder:R,renderOrder:u.renderOrder,z:v,group:p},i[e]=z):(z.id=u.id,z.object=u,z.geometry=_,z.material=c,z.materialVariant=r(u),z.groupOrder=R,z.renderOrder=u.renderOrder,z.z=v,z.group=p),e++,z}function l(u,_,c,R,v,p,z){z.reversedDepth===!0&&(v=-v);let X=o(u,_,c,R,v,p);c.transmission>0?n.push(X):c.transparent===!0?s.push(X):t.push(X)}function h(u,_,c,R,v,p){let z=o(u,_,c,R,v,p);c.transmission>0?n.unshift(z):c.transparent===!0?s.unshift(z):t.unshift(z)}function f(u,_){t.length>1&&t.sort(u||pg),n.length>1&&n.sort(_||Nh),s.length>1&&s.sort(_||Nh)}function m(){for(let u=e,_=i.length;u<_;u++){let c=i[u];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:h,finish:m,sort:f}}function mg(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new Uh,i.set(n,[r])):s>=a.length?(r=new Uh,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new pe,color:new ct};break;case"SpotLight":t={position:new pe,direction:new pe,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new pe,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new pe,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new pe,halfWidth:new pe,halfHeight:new pe};break}return i[e.id]=t,t}}}function vg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xg=0;function yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){let e=new gg,t=vg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new pe);let s=new pe,a=new mt,r=new mt;function o(h){let f=0,m=0,u=0;for(let ee=0;ee<9;ee++)n.probe[ee].set(0,0,0);let _=0,c=0,R=0,v=0,p=0,z=0,X=0,w=0,U=0,g=0,T=0,d=0,S=0,P=0;h.sort(yg);for(let ee=0,j=h.length;ee<j;ee++){let H=h[ee],y=H.color,x=H.intensity,b=H.distance,I=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Ai?I=H.shadow.map.texture:I=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)f+=y.r*x,m+=y.g*x,u+=y.b*x;else if(H.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(H.sh.coefficients[N],x);P++}else if(H.isSunLight){let N=e.get(H);if(N.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let q=H.shadow,W=t.get(H);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[c]=W,n.sunShadowMap[c]=I;let C=q.getViewportCount();for(let V=0;V<C;V++)n.sunShadowMatrix[R+V]=q.getMatrix(V),n.sunShadowCascade[R+V]=q._cascadeData[V];R+=C,c++}n.sun[_]=N,_++}else if(H.isDirectionalLight){let N=e.get(H);if(N.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let q=H.shadow,W=t.get(H);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,n.directionalShadow[v]=W,n.directionalShadowMap[v]=I,n.directionalShadowMatrix[v]=H.shadow.matrix,U++}n.directional[v]=N,v++}else if(H.isSpotLight){let N=e.get(H);N.position.setFromMatrixPosition(H.matrixWorld),N.color.copy(y).multiplyScalar(x),N.distance=b,N.coneCos=Math.cos(H.angle),N.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),N.decay=H.decay,n.spot[z]=N;let q=H.shadow;if(H.map&&(n.spotLightMap[d]=H.map,d++,q.updateMatrices(H),H.castShadow&&S++),n.spotLightMatrix[z]=q.matrix,H.castShadow){let W=t.get(H);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,n.spotShadow[z]=W,n.spotShadowMap[z]=I,T++}z++}else if(H.isRectAreaLight){let N=e.get(H);N.color.copy(y).multiplyScalar(x),N.halfWidth.set(H.width*.5,0,0),N.halfHeight.set(0,H.height*.5,0),n.rectArea[X]=N,X++}else if(H.isPointLight){let N=e.get(H);if(N.color.copy(H.color).multiplyScalar(H.intensity),N.distance=H.distance,N.decay=H.decay,H.castShadow){let q=H.shadow,W=t.get(H);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=I,n.pointShadowMatrix[p]=H.shadow.matrix,g++}n.point[p]=N,p++}else if(H.isHemisphereLight){let N=e.get(H);N.skyColor.copy(H.color).multiplyScalar(x),N.groundColor.copy(H.groundColor).multiplyScalar(x),n.hemi[w]=N,w++}}X>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=u;let B=n.hash;(B.sunLength!==_||B.directionalLength!==v||B.pointLength!==p||B.spotLength!==z||B.rectAreaLength!==X||B.hemiLength!==w||B.numSunShadows!==c||B.numDirectionalShadows!==U||B.numPointShadows!==g||B.numSpotShadows!==T||B.numSpotMaps!==d||B.numLightProbes!==P)&&(n.sun.length=_,n.directional.length=v,n.spot.length=z,n.rectArea.length=X,n.point.length=p,n.hemi.length=w,n.sunShadow.length=c,n.sunShadowMap.length=c,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=g,n.pointShadowMap.length=g,n.pointShadowMatrix.length=g,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+d-S,n.spotLightMap.length=d,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=P,B.sunLength=_,B.directionalLength=v,B.pointLength=p,B.spotLength=z,B.rectAreaLength=X,B.hemiLength=w,B.numSunShadows=c,B.numDirectionalShadows=U,B.numPointShadows=g,B.numSpotShadows=T,B.numSpotMaps=d,B.numLightProbes=P,n.version=xg++)}function l(h,f){let m=0,u=0,_=0,c=0,R=0,v=0,p=f.matrixWorldInverse;for(let z=0,X=h.length;z<X;z++){let w=h[z];if(w.isSunLight){let U=n.sun[m];U.direction.setFromMatrixPosition(w.matrixWorld),U.direction.transformDirection(p),m++}else if(w.isDirectionalLight){let U=n.directional[u];U.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(p),u++}else if(w.isSpotLight){let U=n.spot[c];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(p),U.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(p),c++}else if(w.isRectAreaLight){let U=n.rectArea[R];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(p),r.identity(),a.copy(w.matrixWorld),a.premultiply(p),r.extractRotation(a),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),U.halfWidth.applyMatrix4(r),U.halfHeight.applyMatrix4(r),R++}else if(w.isPointLight){let U=n.point[_];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(p),_++}else if(w.isHemisphereLight){let U=n.hemi[v];U.direction.setFromMatrixPosition(w.matrixWorld),U.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Fh(i){let e=new _g(i),t=[],n=[],s=[];function a(u){m.camera=u,t.length=0,n.length=0,s.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function h(){e.setup(t)}function f(u){e.setupView(t,u)}let m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:h,setupLightsView:f,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function bg(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Fh(i),e.set(s,[o])):a>=r.length?(o=new Fh(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`,wg=[new pe(1,0,0),new pe(-1,0,0),new pe(0,1,0),new pe(0,-1,0),new pe(0,0,1),new pe(0,0,-1)],Tg=[new pe(0,-1,0),new pe(0,-1,0),new pe(0,0,1),new pe(0,0,-1),new pe(0,-1,0),new pe(0,-1,0)],kh=new mt,ma=new pe,Ll=new pe;function Ag(i,e,t){let n=new zi,s=new st,a=new st,r=new dt,o=new cr,l=new hr,h={},f=t.maxTextureSize,m={[Mi]:tn,[tn]:Mi,[Rt]:Rt},u=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),_=u.clone();_.defines.HORIZONTAL_PASS=1;let c=new vt;c.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new ht(c,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let p=this.type;this.render=function(g,T,d){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||g.length===0)return;this.type===Ic&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ia);let S=i.getRenderTarget(),P=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(Gn),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let j=p!==this.type;j&&T.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(y=>y.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,y=g.length;H<y;H++){let x=g[H],b=x.shadow;if(b===void 0){Ze("WebGLShadowMap:",x,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);let I=b.getFrameExtents();s.multiply(I),a.copy(b.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/I.x),s.x=a.x*I.x,b.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/I.y),s.y=a.y*I.y,b.mapSize.y=a.y));let N=i.state.buffers.depth.getReversed();if(b.camera._reversedDepth=N,b.map===null||j===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===xs){if(x.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new $t(s.x,s.y,{format:Ai,type:pn,minFilter:_t,magFilter:_t,generateMipmaps:!1}),b.map.texture.name=x.name+".shadowMap",b.map.depthTexture=new Vn(s.x,s.y,fn),b.map.depthTexture.name=x.name+".shadowMapDepth",b.map.depthTexture.format=_n,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Ut,b.map.depthTexture.magFilter=Ut}else x.isPointLight?(b.map=new fo(s.x),b.map.depthTexture=new or(s.x,Dn)):(b.map=new $t(s.x,s.y),b.map.depthTexture=new Vn(s.x,s.y,Dn)),b.map.depthTexture.name=x.name+".shadowMap",b.map.depthTexture.format=_n,this.type===ia?(b.map.depthTexture.compareFunction=N?lo:Ms,b.map.depthTexture.minFilter=_t,b.map.depthTexture.magFilter=_t):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Ut,b.map.depthTexture.magFilter=Ut);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==s.x||b.map.height!==s.y)&&b.map.setSize(s.x,s.y);let q=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();x.isPointLight!==!0&&b.updateMatrices(x,d);for(let W=0;W<q;W++){let C=b.getCamera(W);if(x.isPointLight){let V=b.camera,M=b.matrix,k=x.distance||V.far;k!==V.far&&(V.far=k,V.updateProjectionMatrix()),ma.setFromMatrixPosition(x.matrixWorld),V.position.copy(ma),Ll.copy(V.position),Ll.add(wg[W]),V.up.copy(Tg[W]),V.lookAt(Ll),V.updateMatrixWorld(),M.makeTranslation(-ma.x,-ma.y,-ma.z),kh.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),b._frustum.setFromProjectionMatrix(kh,V.coordinateSystem,V.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)i.setRenderTarget(b.map,W),i.clear();else{W===0&&(i.setRenderTarget(b.map),i.clear());let V=b.getViewport(W);r.set(a.x*V.x,a.y*V.y,a.x*V.z,a.y*V.w),ee.viewport(r)}n=b.getFrustum(W),w(T,d,C,x,this.type)}b.isPointLightShadow!==!0&&this.type===xs&&z(b,d),b.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(S,P,B)};function z(g,T){let d=e.update(R);u.defines.VSM_SAMPLES!==g.blurSamples&&(u.defines.VSM_SAMPLES=g.blurSamples,_.defines.VSM_SAMPLES=g.blurSamples,u.needsUpdate=!0,_.needsUpdate=!0),g.mapPass===null?g.mapPass=new $t(s.x,s.y,{format:Ai,type:pn}):(g.mapPass.width!==g.map.width||g.mapPass.height!==g.map.height)&&g.mapPass.setSize(g.map.width,g.map.height),u.uniforms.shadow_pass.value=g.map.depthTexture,u.uniforms.resolution.value.set(g.map.width,g.map.height),u.uniforms.radius.value=g.radius,i.setRenderTarget(g.mapPass),i.clear(),i.renderBufferDirect(T,null,d,u,R,null),_.uniforms.shadow_pass.value=g.mapPass.texture,_.uniforms.resolution.value.set(g.map.width,g.map.height),_.uniforms.radius.value=g.radius,i.setRenderTarget(g.map),i.clear(),i.renderBufferDirect(T,null,d,_,R,null)}function X(g,T,d,S){let P=null,B=d.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(B!==void 0)P=B;else if(P=d.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let ee=P.uuid,j=T.uuid,H=h[ee];H===void 0&&(H={},h[ee]=H);let y=H[j];y===void 0&&(y=P.clone(),H[j]=y,T.addEventListener("dispose",U)),P=y}if(P.visible=T.visible,P.wireframe=T.wireframe,S===xs?P.side=T.shadowSide!==null?T.shadowSide:T.side:P.side=T.shadowSide!==null?T.shadowSide:m[T.side],P.alphaMap=T.alphaMap,P.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,P.map=T.map,P.clipShadows=T.clipShadows,P.clippingPlanes=T.clippingPlanes,P.clipIntersection=T.clipIntersection,P.displacementMap=T.displacementMap,P.displacementScale=T.displacementScale,P.displacementBias=T.displacementBias,P.wireframeLinewidth=T.wireframeLinewidth,P.linewidth=T.linewidth,d.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let ee=i.properties.get(P);ee.light=d}return P}function w(g,T,d,S,P){if(g.visible===!1)return;if(g.layers.test(T.layers)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&P===xs)&&(!g.frustumCulled||g.intersectsFrustum(n))){g.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,g.matrixWorld);let j=e.update(g),H=g.material;if(Array.isArray(H)){let y=j.groups;for(let x=0,b=y.length;x<b;x++){let I=y[x],N=H[I.materialIndex];if(N&&N.visible){let q=X(g,N,S,P);g.onBeforeShadow(i,g,T,d,j,q,I),i.renderBufferDirect(d,null,j,q,g,I),g.onAfterShadow(i,g,T,d,j,q,I)}}}else if(H.visible){let y=X(g,H,S,P);g.onBeforeShadow(i,g,T,d,j,y,null),i.renderBufferDirect(d,null,j,y,g,null),g.onAfterShadow(i,g,T,d,j,y,null)}}let ee=g.children;for(let j=0,H=ee.length;j<H;j++)w(ee[j],T,d,S,P)}function U(g){g.target.removeEventListener("dispose",U);for(let d in h){let S=h[d],P=g.target.uuid;P in S&&(S[P].dispose(),delete S[P])}}}function Eg(i,e){function t(){let se=!1,be=new dt,Me=null,Le=new dt(0,0,0,0);return{setMask:function(Fe){Me!==Fe&&!se&&(i.colorMask(Fe,Fe,Fe,Fe),Me=Fe)},setLocked:function(Fe){se=Fe},setClear:function(Fe,Ce,ze,Oe,Je){Je===!0&&(Fe*=Oe,Ce*=Oe,ze*=Oe),be.set(Fe,Ce,ze,Oe),Le.equals(be)===!1&&(i.clearColor(Fe,Ce,ze,Oe),Le.copy(be))},reset:function(){se=!1,Me=null,Le.set(-1,0,0,0)}}}function n(){let se=!1,be=!1,Me=null,Le=null,Fe=null;return{setReversed:function(Ce){if(be!==Ce){let ze=e.get("EXT_clip_control");Ce?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),be=Ce;let Oe=Fe;Fe=null,this.setClear(Oe)}},getReversed:function(){return be},setTest:function(Ce){Ce?L(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Ce){Me!==Ce&&!se&&(i.depthMask(Ce),Me=Ce)},setFunc:function(Ce){if(be&&(Ce=lh[Ce]),Le!==Ce){switch(Ce){case $a:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case ds:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=Ce}},setLocked:function(Ce){se=Ce},setClear:function(Ce){Fe!==Ce&&(Fe=Ce,be&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){se=!1,Me=null,Le=null,Fe=null,be=!1}}}function s(){let se=!1,be=null,Me=null,Le=null,Fe=null,Ce=null,ze=null,Oe=null,Je=null;return{setTest:function(tt){se||(tt?L(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(tt){be!==tt&&!se&&(i.stencilMask(tt),be=tt)},setFunc:function(tt,It,Gt){(Me!==tt||Le!==It||Fe!==Gt)&&(i.stencilFunc(tt,It,Gt),Me=tt,Le=It,Fe=Gt)},setOp:function(tt,It,Gt){(Ce!==tt||ze!==It||Oe!==Gt)&&(i.stencilOp(tt,It,Gt),Ce=tt,ze=It,Oe=Gt)},setLocked:function(tt){se=tt},setClear:function(tt){Je!==tt&&(i.clearStencil(tt),Je=tt)},reset:function(){se=!1,be=null,Me=null,Le=null,Fe=null,Ce=null,ze=null,Oe=null,Je=null}}}let a=new t,r=new n,o=new s,l=new WeakMap,h=new WeakMap,f={},m={},u={},_=new WeakMap,c=[],R=null,v=!1,p=null,z=null,X=null,w=null,U=null,g=null,T=null,d=new ct(0,0,0),S=0,P=!1,B=null,ee=null,j=null,H=null,y=null,x=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,I=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(N)[1]),b=I>=1):N.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),b=I>=2);let q=null,W={},C=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),M=new dt().fromArray(C),k=new dt().fromArray(V);function K(se,be,Me,Le){let Fe=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(se,Ce),i.texParameteri(se,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(se,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<Me;ze++)se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(be+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ce}let F={};F[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),L(i.DEPTH_TEST),r.setFunc(us),Y(!1),oe(tl),L(i.CULL_FACE),ne(Gn);function L(se){f[se]!==!0&&(i.enable(se),f[se]=!0)}function te(se){f[se]!==!1&&(i.disable(se),f[se]=!1)}function ae(se,be){return u[se]!==be?(i.bindFramebuffer(se,be),u[se]=be,se===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=be),se===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=be),!0):!1}function J(se,be){let Me=c,Le=!1;if(se){Me=_.get(be),Me===void 0&&(Me=[],_.set(be,Me));let Fe=se.textures;if(Me.length!==Fe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,ze=Fe.length;Ce<ze;Ce++)Me[Ce]=i.COLOR_ATTACHMENT0+Ce;Me.length=Fe.length,Le=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Me)}function E(se){return R!==se?(i.useProgram(se),R=se,!0):!1}let D={[Pn]:i.FUNC_ADD,[Pc]:i.FUNC_SUBTRACT,[Lc]:i.FUNC_REVERSE_SUBTRACT};D[Dc]=i.MIN,D[Nc]=i.MAX;let $={[Uc]:i.ZERO,[Bi]:i.ONE,[Fc]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[Gc]:i.SRC_ALPHA_SATURATE,[Bc]:i.DST_COLOR,[zc]:i.DST_ALPHA,[kc]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[Vc]:i.ONE_MINUS_DST_COLOR,[Oc]:i.ONE_MINUS_DST_ALPHA,[Hc]:i.CONSTANT_COLOR,[Wc]:i.ONE_MINUS_CONSTANT_COLOR,[qc]:i.CONSTANT_ALPHA,[Xc]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(se,be,Me,Le,Fe,Ce,ze,Oe,Je,tt){if(se===Gn){v===!0&&(te(i.BLEND),v=!1);return}if(v===!1&&(L(i.BLEND),v=!0),se!==_s){if(se!==p||tt!==P){if((z!==Pn||U!==Pn)&&(i.blendEquation(i.FUNC_ADD),z=Pn,U=Pn),tt)switch(se){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",se);break}else switch(se){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case il:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",se);break}X=null,w=null,g=null,T=null,d.set(0,0,0),S=0,p=se,P=tt}return}Fe=Fe||be,Ce=Ce||Me,ze=ze||Le,(be!==z||Fe!==U)&&(i.blendEquationSeparate(D[be],D[Fe]),z=be,U=Fe),(Me!==X||Le!==w||Ce!==g||ze!==T)&&(i.blendFuncSeparate($[Me],$[Le],$[Ce],$[ze]),X=Me,w=Le,g=Ce,T=ze),(Oe.equals(d)===!1||Je!==S)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Je),d.copy(Oe),S=Je),p=se,P=!1}function re(se,be){se.side===Rt?te(i.CULL_FACE):L(i.CULL_FACE);let Me=se.side===tn;be&&(Me=!Me),Y(Me),se.blending===ys&&se.transparent===!1?ne(Gn):ne(se.blending,se.blendEquation,se.blendSrc,se.blendDst,se.blendEquationAlpha,se.blendSrcAlpha,se.blendDstAlpha,se.blendColor,se.blendAlpha,se.premultipliedAlpha),r.setFunc(se.depthFunc),r.setTest(se.depthTest),r.setMask(se.depthWrite),a.setMask(se.colorWrite);let Le=se.stencilWrite;o.setTest(Le),Le&&(o.setMask(se.stencilWriteMask),o.setFunc(se.stencilFunc,se.stencilRef,se.stencilFuncMask),o.setOp(se.stencilFail,se.stencilZFail,se.stencilZPass)),ue(se.polygonOffset,se.polygonOffsetFactor,se.polygonOffsetUnits),se.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(se){B!==se&&(se?i.frontFace(i.CW):i.frontFace(i.CCW),B=se)}function oe(se){se!==Cc?(L(i.CULL_FACE),se!==ee&&(se===tl?i.cullFace(i.BACK):se===Rc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),ee=se}function de(se){se!==j&&(b&&i.lineWidth(se),j=se)}function ue(se,be,Me){se?(L(i.POLYGON_OFFSET_FILL),(H!==be||y!==Me)&&(H=be,y=Me,r.getReversed()&&(be=-be),i.polygonOffset(be,Me))):te(i.POLYGON_OFFSET_FILL)}function Ae(se){se?L(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function me(se){se===void 0&&(se=i.TEXTURE0+x-1),q!==se&&(i.activeTexture(se),q=se)}function ie(se,be,Me){Me===void 0&&(q===null?Me=i.TEXTURE0+x-1:Me=q);let Le=W[Me];Le===void 0&&(Le={type:void 0,texture:void 0},W[Me]=Le),(Le.type!==se||Le.texture!==be)&&(q!==Me&&(i.activeTexture(Me),q=Me),i.bindTexture(se,be||F[se]),Le.type=se,Le.texture=be)}function Ie(){let se=W[q];se!==void 0&&se.type!==void 0&&(i.bindTexture(se.type,null),se.type=void 0,se.texture=void 0)}function Ue(){try{i.compressedTexImage2D(...arguments)}catch(se){Ke("WebGLState:",se)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(se){Ke("WebGLState:",se)}}function A(){try{i.texSubImage2D(...arguments)}catch(se){Ke("WebGLState:",se)}}function le(){try{i.texSubImage3D(...arguments)}catch(se){Ke("WebGLState:",se)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(se){Ke("WebGLState:",se)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(se){Ke("WebGLState:",se)}}function Re(){try{i.texStorage2D(...arguments)}catch(se){Ke("WebGLState:",se)}}function De(){try{i.texStorage3D(...arguments)}catch(se){Ke("WebGLState:",se)}}function _e(){try{i.texImage2D(...arguments)}catch(se){Ke("WebGLState:",se)}}function Te(){try{i.texImage3D(...arguments)}catch(se){Ke("WebGLState:",se)}}function Z(se){return m[se]!==void 0?m[se]:i.getParameter(se)}function ve(se,be){m[se]!==be&&(i.pixelStorei(se,be),m[se]=be)}function ge(se){M.equals(se)===!1&&(i.scissor(se.x,se.y,se.z,se.w),M.copy(se))}function Ee(se){k.equals(se)===!1&&(i.viewport(se.x,se.y,se.z,se.w),k.copy(se))}function Pe(se,be){let Me=h.get(be);Me===void 0&&(Me=new WeakMap,h.set(be,Me));let Le=Me.get(se);Le===void 0&&(Le=i.getUniformBlockIndex(be,se.name),Me.set(se,Le))}function Ne(se,be){let Le=h.get(be).get(se);l.get(be)!==Le&&(i.uniformBlockBinding(be,Le,se.__bindingPointIndex),l.set(be,Le))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},q=null,W={},u={},_=new WeakMap,c=[],R=null,v=!1,p=null,z=null,X=null,w=null,U=null,g=null,T=null,d=new ct(0,0,0),S=0,P=!1,B=null,ee=null,j=null,H=null,y=null,M.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:L,disable:te,bindFramebuffer:ae,drawBuffers:J,useProgram:E,setBlending:ne,setMaterial:re,setFlipSided:Y,setCullFace:oe,setLineWidth:de,setPolygonOffset:ue,setScissorTest:Ae,activeTexture:me,bindTexture:ie,unbindTexture:Ie,compressedTexImage2D:Ue,compressedTexImage3D:G,texImage2D:_e,texImage3D:Te,pixelStorei:ve,getParameter:Z,updateUBOMapping:Pe,uniformBlockBinding:Ne,texStorage2D:Re,texStorage3D:De,texSubImage2D:A,texSubImage3D:le,compressedTexSubImage2D:ce,compressedTexSubImage3D:fe,scissor:ge,viewport:Ee,reset:ke}}function Cg(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new st,f=new WeakMap,m=new Set,u,_=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(G,A){return c?new OffscreenCanvas(G,A):Os("canvas")}function v(G,A,le){let ce=1,fe=Ue(G);if((fe.width>le||fe.height>le)&&(ce=le/Math.max(fe.width,fe.height)),ce<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Re=Math.floor(ce*fe.width),De=Math.floor(ce*fe.height);u===void 0&&(u=R(Re,De));let _e=A?R(Re,De):u;return _e.width=Re,_e.height=De,_e.getContext("2d").drawImage(G,0,0,Re,De),Ze("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Re+"x"+De+")."),_e}else return"data"in G&&Ze("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),G;return G}function p(G){return G.generateMipmaps}function z(G){i.generateMipmap(G)}function X(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(G,A,le,ce,fe,Re=!1){if(G!==null){if(i[G]!==void 0)return i[G];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let De;ce&&(De=e.get("EXT_texture_norm16"),De||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _e=A;if(A===i.RED&&(le===i.FLOAT&&(_e=i.R32F),le===i.HALF_FLOAT&&(_e=i.R16F),le===i.UNSIGNED_BYTE&&(_e=i.R8),le===i.UNSIGNED_SHORT&&De&&(_e=De.R16_EXT),le===i.SHORT&&De&&(_e=De.R16_SNORM_EXT)),A===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(_e=i.R8UI),le===i.UNSIGNED_SHORT&&(_e=i.R16UI),le===i.UNSIGNED_INT&&(_e=i.R32UI),le===i.BYTE&&(_e=i.R8I),le===i.SHORT&&(_e=i.R16I),le===i.INT&&(_e=i.R32I)),A===i.RG&&(le===i.FLOAT&&(_e=i.RG32F),le===i.HALF_FLOAT&&(_e=i.RG16F),le===i.UNSIGNED_BYTE&&(_e=i.RG8),le===i.UNSIGNED_SHORT&&De&&(_e=De.RG16_EXT),le===i.SHORT&&De&&(_e=De.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(_e=i.RG8UI),le===i.UNSIGNED_SHORT&&(_e=i.RG16UI),le===i.UNSIGNED_INT&&(_e=i.RG32UI),le===i.BYTE&&(_e=i.RG8I),le===i.SHORT&&(_e=i.RG16I),le===i.INT&&(_e=i.RG32I)),A===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(_e=i.RGB8UI),le===i.UNSIGNED_SHORT&&(_e=i.RGB16UI),le===i.UNSIGNED_INT&&(_e=i.RGB32UI),le===i.BYTE&&(_e=i.RGB8I),le===i.SHORT&&(_e=i.RGB16I),le===i.INT&&(_e=i.RGB32I)),A===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(_e=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(_e=i.RGBA16UI),le===i.UNSIGNED_INT&&(_e=i.RGBA32UI),le===i.BYTE&&(_e=i.RGBA8I),le===i.SHORT&&(_e=i.RGBA16I),le===i.INT&&(_e=i.RGBA32I)),A===i.RGB&&(le===i.UNSIGNED_SHORT&&De&&(_e=De.RGB16_EXT),le===i.SHORT&&De&&(_e=De.RGB16_SNORM_EXT),le===i.UNSIGNED_INT_5_9_9_9_REV&&(_e=i.RGB9_E5),le===i.UNSIGNED_INT_10F_11F_11F_REV&&(_e=i.R11F_G11F_B10F)),A===i.RGBA){let Te=Re?ks:rt.getTransfer(fe);le===i.FLOAT&&(_e=i.RGBA32F),le===i.HALF_FLOAT&&(_e=i.RGBA16F),le===i.UNSIGNED_BYTE&&(_e=Te===pt?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT&&De&&(_e=De.RGBA16_EXT),le===i.SHORT&&De&&(_e=De.RGBA16_SNORM_EXT),le===i.UNSIGNED_SHORT_4_4_4_4&&(_e=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(_e=i.RGB5_A1)}return(_e===i.R16F||_e===i.R32F||_e===i.RG16F||_e===i.RG32F||_e===i.RGBA16F||_e===i.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function U(G,A){let le;return G?A===null||A===Dn||A===bs?le=i.DEPTH24_STENCIL8:A===fn?le=i.DEPTH32F_STENCIL8:A===wi&&(le=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Dn||A===bs?le=i.DEPTH_COMPONENT24:A===fn?le=i.DEPTH_COMPONENT32F:A===wi&&(le=i.DEPTH_COMPONENT16),le}function g(G,A){return p(G)===!0||G.isFramebufferTexture&&G.minFilter!==Ut&&G.minFilter!==_t?Math.log2(Math.max(A.width,A.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?A.mipmaps.length:1}function T(G){let A=G.target;A.removeEventListener("dispose",T),S(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&m.delete(A)}function d(G){let A=G.target;A.removeEventListener("dispose",d),B(A)}function S(G){let A=n.get(G);if(A.__webglInit===void 0)return;let le=G.source,ce=_.get(le);if(ce){let fe=ce[A.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&P(G),Object.keys(ce).length===0&&_.delete(le)}n.remove(G)}function P(G){let A=n.get(G);i.deleteTexture(A.__webglTexture);let le=G.source,ce=_.get(le);delete ce[A.__cacheKey],r.memory.textures--}function B(G){let A=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(A.__webglFramebuffer[ce]))for(let fe=0;fe<A.__webglFramebuffer[ce].length;fe++)i.deleteFramebuffer(A.__webglFramebuffer[ce][fe]);else i.deleteFramebuffer(A.__webglFramebuffer[ce]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ce])}else{if(Array.isArray(A.__webglFramebuffer))for(let ce=0;ce<A.__webglFramebuffer.length;ce++)i.deleteFramebuffer(A.__webglFramebuffer[ce]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ce=0;ce<A.__webglColorRenderbuffer.length;ce++)A.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ce]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let le=G.textures;for(let ce=0,fe=le.length;ce<fe;ce++){let Re=n.get(le[ce]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),r.memory.textures--),n.remove(le[ce])}n.remove(G)}let ee=0;function j(){ee=0}function H(){return ee}function y(G){ee=G}function x(){let G=ee;return G>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,G}function b(G){let A=[];return A.push(G.wrapS),A.push(G.wrapT),A.push(G.wrapR||0),A.push(G.magFilter),A.push(G.minFilter),A.push(G.anisotropy),A.push(G.internalFormat),A.push(G.format),A.push(G.type),A.push(G.generateMipmaps),A.push(G.premultiplyAlpha),A.push(G.flipY),A.push(G.unpackAlignment),A.push(G.colorSpace),A.join()}function I(G,A){let le=n.get(G);if(G.isVideoTexture&&ie(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&le.__version!==G.version){let ce=G.image;if(ce===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{te(le,G,A);return}}else G.isExternalTexture&&(le.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+A)}function N(G,A){let le=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&le.__version!==G.version){te(le,G,A);return}else G.isExternalTexture&&(le.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+A)}function q(G,A){let le=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&le.__version!==G.version){te(le,G,A);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+A)}function W(G,A){let le=n.get(G);if(G.isCubeDepthTexture!==!0&&G.version>0&&le.__version!==G.version){ae(le,G,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+A)}let C={[fi]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[er]:i.MIRRORED_REPEAT},V={[Ut]:i.NEAREST,[Jc]:i.NEAREST_MIPMAP_NEAREST,[ra]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[Tr]:i.LINEAR_MIPMAP_NEAREST,[Sn]:i.LINEAR_MIPMAP_LINEAR},M={[Qc]:i.NEVER,[sh]:i.ALWAYS,[eh]:i.LESS,[Ms]:i.LEQUAL,[th]:i.EQUAL,[lo]:i.GEQUAL,[nh]:i.GREATER,[ih]:i.NOTEQUAL};function k(G,A){if(A.type===fn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===_t||A.magFilter===Tr||A.magFilter===ra||A.magFilter===Sn||A.minFilter===_t||A.minFilter===Tr||A.minFilter===ra||A.minFilter===Sn)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,C[A.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,C[A.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,C[A.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,V[A.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,V[A.minFilter]),A.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,M[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ut||A.minFilter!==ra&&A.minFilter!==Sn||A.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(G,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function K(G,A){let le=!1;G.__webglInit===void 0&&(G.__webglInit=!0,A.addEventListener("dispose",T));let ce=A.source,fe=_.get(ce);fe===void 0&&(fe={},_.set(ce,fe));let Re=b(A);if(Re!==G.__cacheKey){fe[Re]===void 0&&(fe[Re]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,le=!0),fe[Re].usedTimes++;let De=fe[G.__cacheKey];De!==void 0&&(fe[G.__cacheKey].usedTimes--,De.usedTimes===0&&P(A)),G.__cacheKey=Re,G.__webglTexture=fe[Re].texture}return le}function F(G,A,le){return Math.floor(Math.floor(G/le)/A)}function L(G,A,le,ce){let Re=G.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,le,ce,A.data);else{Re.sort((ve,ge)=>ve.start-ge.start);let De=0;for(let ve=1;ve<Re.length;ve++){let ge=Re[De],Ee=Re[ve],Pe=ge.start+ge.count,Ne=F(Ee.start,A.width,4),ke=F(ge.start,A.width,4);Ee.start<=Pe+1&&Ne===ke&&F(Ee.start+Ee.count-1,A.width,4)===Ne?ge.count=Math.max(ge.count,Ee.start+Ee.count-ge.start):(++De,Re[De]=Ee)}Re.length=De+1;let _e=t.getParameter(i.UNPACK_ROW_LENGTH),Te=t.getParameter(i.UNPACK_SKIP_PIXELS),Z=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ve=0,ge=Re.length;ve<ge;ve++){let Ee=Re[ve],Pe=Math.floor(Ee.start/4),Ne=Math.ceil(Ee.count/4),ke=Pe%A.width,se=Math.floor(Pe/A.width),be=Ne,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,se),t.texSubImage2D(i.TEXTURE_2D,0,ke,se,be,Me,le,ce,A.data)}G.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,_e),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Z)}}function te(G,A,le){let ce=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ce=i.TEXTURE_3D);let fe=K(G,A),Re=A.source;t.bindTexture(ce,G.__webglTexture,i.TEXTURE0+le);let De=n.get(Re);if(Re.version!==De.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+le),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Me=rt.getPrimaries(rt.workingColorSpace),Le=A.colorSpace===Nn?null:rt.getPrimaries(A.colorSpace),Fe=A.colorSpace===Nn||Me===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let Te=v(A.image,!1,s.maxTextureSize);Te=Ie(A,Te);let Z=a.convert(A.format,A.colorSpace),ve=a.convert(A.type),ge=w(A.internalFormat,Z,ve,A.normalized,A.colorSpace,A.isVideoTexture);k(ce,A);let Ee,Pe=A.mipmaps,Ne=A.isVideoTexture!==!0,ke=De.__version===void 0||fe===!0,se=Re.dataReady,be=g(A,Te);if(A.isDepthTexture)ge=U(A.format===Ti,A.type),ke&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,ge,Te.width,Te.height):t.texImage2D(i.TEXTURE_2D,0,ge,Te.width,Te.height,0,Z,ve,null));else if(A.isDataTexture)if(Pe.length>0){Ne&&ke&&t.texStorage2D(i.TEXTURE_2D,be,ge,Pe[0].width,Pe[0].height);for(let Me=0,Le=Pe.length;Me<Le;Me++)Ee=Pe[Me],Ne?se&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,Z,ve,Ee.data):t.texImage2D(i.TEXTURE_2D,Me,ge,Ee.width,Ee.height,0,Z,ve,Ee.data);A.generateMipmaps=!1}else Ne?(ke&&t.texStorage2D(i.TEXTURE_2D,be,ge,Te.width,Te.height),se&&L(A,Te,Z,ve)):t.texImage2D(i.TEXTURE_2D,0,ge,Te.width,Te.height,0,Z,ve,Te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ne&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,ge,Pe[0].width,Pe[0].height,Te.depth);for(let Me=0,Le=Pe.length;Me<Le;Me++)if(Ee=Pe[Me],A.format!==Jt)if(Z!==null)if(Ne){if(se)if(A.layerUpdates.size>0){let Fe=Al(Ee.width,Ee.height,A.format,A.type);for(let Ce of A.layerUpdates){let ze=Ee.data.subarray(Ce*Fe/Ee.data.BYTES_PER_ELEMENT,(Ce+1)*Fe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ce,Ee.width,Ee.height,1,Z,ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ee.width,Ee.height,Te.depth,Z,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ge,Ee.width,Ee.height,Te.depth,0,Ee.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ee.width,Ee.height,Te.depth,Z,ve,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ge,Ee.width,Ee.height,Te.depth,0,Z,ve,Ee.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ne&&ke&&t.texStorage2D(i.TEXTURE_2D,be,ge,Pe[0].width,Pe[0].height);for(let Me=0,Le=Pe.length;Me<Le;Me++)Ee=Pe[Me],A.format!==Jt?Z!==null?Ne?se&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,Z,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ge,Ee.width,Ee.height,0,Ee.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?se&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ee.width,Ee.height,Z,ve,Ee.data):t.texImage2D(i.TEXTURE_2D,Me,ge,Ee.width,Ee.height,0,Z,ve,Ee.data)}else if(A.isDataArrayTexture)if(Ne){if(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,ge,Te.width,Te.height,Te.depth),se)if(A.layerUpdates.size>0){let Me=Al(Te.width,Te.height,A.format,A.type);for(let Le of A.layerUpdates){let Fe=Te.data.subarray(Le*Me/Te.data.BYTES_PER_ELEMENT,(Le+1)*Me/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Le,Te.width,Te.height,1,Z,ve,Fe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Z,ve,Te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,Te.width,Te.height,Te.depth,0,Z,ve,Te.data);else if(A.isData3DTexture)Ne?(ke&&t.texStorage3D(i.TEXTURE_3D,be,ge,Te.width,Te.height,Te.depth),se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Z,ve,Te.data)):t.texImage3D(i.TEXTURE_3D,0,ge,Te.width,Te.height,Te.depth,0,Z,ve,Te.data);else if(A.isFramebufferTexture){if(ke)if(Ne)t.texStorage2D(i.TEXTURE_2D,be,ge,Te.width,Te.height);else{let Me=Te.width,Le=Te.height;for(let Fe=0;Fe<be;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,ge,Me,Le,0,Z,ve,null),Me>>=1,Le>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),Te.parentNode!==Me){Me.appendChild(Te),m.add(A),Me.onpaint=Le=>{let Fe=Le.changedElements;for(let Ce of m)Fe.includes(Ce.image)&&(Ce.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Te);else{let Fe=i.RGBA,Ce=i.RGBA,ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Fe,Ce,ze,Te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Ne&&ke){let Me=Ue(Pe[0]);t.texStorage2D(i.TEXTURE_2D,be,ge,Me.width,Me.height)}for(let Me=0,Le=Pe.length;Me<Le;Me++)Ee=Pe[Me],Ne?se&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Z,ve,Ee):t.texImage2D(i.TEXTURE_2D,Me,ge,Z,ve,Ee);A.generateMipmaps=!1}else if(Ne){if(ke){let Me=Ue(Te);t.texStorage2D(i.TEXTURE_2D,be,ge,Me.width,Me.height)}se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Z,ve,Te)}else t.texImage2D(i.TEXTURE_2D,0,ge,Z,ve,Te);p(A)&&z(ce),De.__version=Re.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function ae(G,A,le){if(A.image.length!==6)return;let ce=K(G,A),fe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+le);let Re=n.get(fe);if(fe.version!==Re.__version||ce===!0){t.activeTexture(i.TEXTURE0+le);let De=rt.getPrimaries(rt.workingColorSpace),_e=A.colorSpace===Nn?null:rt.getPrimaries(A.colorSpace),Te=A.colorSpace===Nn||De===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Z=A.isCompressedTexture||A.image[0].isCompressedTexture,ve=A.image[0]&&A.image[0].isDataTexture,ge=[];for(let Ce=0;Ce<6;Ce++)!Z&&!ve?ge[Ce]=v(A.image[Ce],!0,s.maxCubemapSize):ge[Ce]=ve?A.image[Ce].image:A.image[Ce],ge[Ce]=Ie(A,ge[Ce]);let Ee=ge[0],Pe=a.convert(A.format,A.colorSpace),Ne=a.convert(A.type),ke=w(A.internalFormat,Pe,Ne,A.normalized,A.colorSpace),se=A.isVideoTexture!==!0,be=Re.__version===void 0||ce===!0,Me=fe.dataReady,Le=g(A,Ee);k(i.TEXTURE_CUBE_MAP,A);let Fe;if(Z){se&&be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,ke,Ee.width,Ee.height);for(let Ce=0;Ce<6;Ce++){Fe=ge[Ce].mipmaps;for(let ze=0;ze<Fe.length;ze++){let Oe=Fe[ze];A.format!==Jt?Pe!==null?se?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ze,0,0,Oe.width,Oe.height,Pe,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ze,ke,Oe.width,Oe.height,0,Oe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ze,0,0,Oe.width,Oe.height,Pe,Ne,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ze,ke,Oe.width,Oe.height,0,Pe,Ne,Oe.data)}}}else{if(Fe=A.mipmaps,se&&be){Fe.length>0&&Le++;let Ce=Ue(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,ke,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(ve){se?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ge[Ce].width,ge[Ce].height,Pe,Ne,ge[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ke,ge[Ce].width,ge[Ce].height,0,Pe,Ne,ge[Ce].data);for(let ze=0;ze<Fe.length;ze++){let Je=Fe[ze].image[Ce].image;se?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ze+1,0,0,Je.width,Je.height,Pe,Ne,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ze+1,ke,Je.width,Je.height,0,Pe,Ne,Je.data)}}else{se?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Pe,Ne,ge[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ke,Pe,Ne,ge[Ce]);for(let ze=0;ze<Fe.length;ze++){let Oe=Fe[ze];se?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ze+1,0,0,Pe,Ne,Oe.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ze+1,ke,Pe,Ne,Oe.image[Ce])}}}p(A)&&z(i.TEXTURE_CUBE_MAP),Re.__version=fe.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function J(G,A,le,ce,fe,Re){let De=a.convert(le.format,le.colorSpace),_e=a.convert(le.type),Te=w(le.internalFormat,De,_e,le.normalized,le.colorSpace),Z=n.get(A),ve=n.get(le);if(ve.__renderTarget=A,!Z.__hasExternalTextures){let ge=Math.max(1,A.width>>Re),Ee=Math.max(1,A.height>>Re);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Re,Te,ge,Ee,A.depth,0,De,_e,null):t.texImage2D(fe,Re,Te,ge,Ee,0,De,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,G),me(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,fe,ve.__webglTexture,0,Ae(A)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,fe,ve.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function E(G,A,le){if(i.bindRenderbuffer(i.RENDERBUFFER,G),A.depthBuffer){let ce=A.depthTexture,fe=ce&&ce.isDepthTexture?ce.type:null,Re=U(A.stencilBuffer,fe),De=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(A),Re,A.width,A.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(A),Re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,G)}else{let ce=A.textures;for(let fe=0;fe<ce.length;fe++){let Re=ce[fe],De=a.convert(Re.format,Re.colorSpace),_e=a.convert(Re.type),Te=w(Re.internalFormat,De,_e,Re.normalized,Re.colorSpace);me(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(A),Te,A.width,A.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(A),Te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Te,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function D(G,A,le){let ce=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,G),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(A.depthTexture);if(fe.__renderTarget=A,(!fe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ce){if(fe.__webglInit===void 0&&(fe.__webglInit=!0,A.depthTexture.addEventListener("dispose",T)),fe.__webglTexture===void 0){fe.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),k(i.TEXTURE_CUBE_MAP,A.depthTexture);let Z=a.convert(A.depthTexture.format),ve=a.convert(A.depthTexture.type),ge;A.depthTexture.format===_n?ge=i.DEPTH_COMPONENT24:A.depthTexture.format===Ti&&(ge=i.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,A.width,A.height,0,Z,ve,null)}}else I(A.depthTexture,0);let Re=fe.__webglTexture,De=Ae(A),_e=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+le:i.TEXTURE_2D,Te=A.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===_n)me(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,_e,Re,0,De):i.framebufferTexture2D(i.FRAMEBUFFER,Te,_e,Re,0);else if(A.depthTexture.format===Ti)me(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,_e,Re,0,De):i.framebufferTexture2D(i.FRAMEBUFFER,Te,_e,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $(G){let A=n.get(G),le=G.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==G.depthTexture){let ce=G.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ce){let fe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ce.removeEventListener("dispose",fe)};ce.addEventListener("dispose",fe),A.__depthDisposeCallback=fe}A.__boundDepthTexture=ce}if(G.depthTexture&&!A.__autoAllocateDepthBuffer)if(le)for(let ce=0;ce<6;ce++)D(A.__webglFramebuffer[ce],G,ce);else{let ce=G.texture.mipmaps;ce&&ce.length>0?D(A.__webglFramebuffer[0],G,0):D(A.__webglFramebuffer,G,0)}else if(le){A.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ce]),A.__webglDepthbuffer[ce]===void 0)A.__webglDepthbuffer[ce]=i.createRenderbuffer(),E(A.__webglDepthbuffer[ce],G,!1);else{let fe=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=A.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Re)}}else{let ce=G.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),E(A.__webglDepthbuffer,G,!1);else{let fe=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(G,A,le){let ce=n.get(G);A!==void 0&&J(ce.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&$(G)}function re(G){let A=G.texture,le=n.get(G),ce=n.get(A);G.addEventListener("dispose",d);let fe=G.textures,Re=G.isWebGLCubeRenderTarget===!0,De=fe.length>1;if(De||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=A.version,r.memory.textures++),Re){le.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0){le.__webglFramebuffer[_e]=[];for(let Te=0;Te<A.mipmaps.length;Te++)le.__webglFramebuffer[_e][Te]=i.createFramebuffer()}else le.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){le.__webglFramebuffer=[];for(let _e=0;_e<A.mipmaps.length;_e++)le.__webglFramebuffer[_e]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(De)for(let _e=0,Te=fe.length;_e<Te;_e++){let Z=n.get(fe[_e]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),r.memory.textures++)}if(G.samples>0&&me(G)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let _e=0;_e<fe.length;_e++){let Te=fe[_e];le.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[_e]);let Z=a.convert(Te.format,Te.colorSpace),ve=a.convert(Te.type),ge=w(Te.internalFormat,Z,ve,Te.normalized,Te.colorSpace,G.isXRRenderTarget===!0),Ee=Ae(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,ge,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,le.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),E(le.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),k(i.TEXTURE_CUBE_MAP,A);for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0)for(let Te=0;Te<A.mipmaps.length;Te++)J(le.__webglFramebuffer[_e][Te],G,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Te);else J(le.__webglFramebuffer[_e],G,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);p(A)&&z(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let _e=0,Te=fe.length;_e<Te;_e++){let Z=fe[_e],ve=n.get(Z),ge=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(ge=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ve.__webglTexture),k(ge,Z),J(le.__webglFramebuffer,G,Z,i.COLOR_ATTACHMENT0+_e,ge,0),p(Z)&&z(ge)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(_e=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,ce.__webglTexture),k(_e,A),A.mipmaps&&A.mipmaps.length>0)for(let Te=0;Te<A.mipmaps.length;Te++)J(le.__webglFramebuffer[Te],G,A,i.COLOR_ATTACHMENT0,_e,Te);else J(le.__webglFramebuffer,G,A,i.COLOR_ATTACHMENT0,_e,0);p(A)&&z(_e),t.unbindTexture()}G.depthBuffer&&$(G)}function Y(G){let A=G.textures;for(let le=0,ce=A.length;le<ce;le++){let fe=A[le];if(p(fe)){let Re=X(G),De=n.get(fe).__webglTexture;t.bindTexture(Re,De),z(Re),t.unbindTexture()}}}let oe=[],de=[];function ue(G){if(G.samples>0){if(me(G)===!1){let A=G.textures,le=G.width,ce=G.height,fe=i.COLOR_BUFFER_BIT,Re=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(G),_e=A.length>1;if(_e)for(let Z=0;Z<A.length;Z++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Te=G.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Z=0;Z<A.length;Z++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Z]);let ve=n.get(A[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,le,ce,0,0,le,ce,fe,i.NEAREST),l===!0&&(oe.length=0,de.length=0,oe.push(i.COLOR_ATTACHMENT0+Z),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&(oe.push(Re),de.push(Re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,de)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Z=0;Z<A.length;Z++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,De.__webglColorRenderbuffer[Z]);let ve=n.get(A[Z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let A=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ae(G){return Math.min(s.maxSamples,G.samples)}function me(G){let A=n.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ie(G){let A=r.render.frame;f.get(G)!==A&&(f.set(G,A),G.update())}function Ie(G,A){let le=G.colorSpace,ce=G.format,fe=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||le!==Ni&&le!==Nn&&(rt.getTransfer(le)===pt?(ce!==Jt||fe!==nn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",le)),A}function Ue(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(h.width=G.naturalWidth||G.width,h.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(h.width=G.displayWidth,h.height=G.displayHeight):(h.width=G.width,h.height=G.height),h}this.allocateTextureUnit=x,this.resetTextureUnits=j,this.getTextureUnits=H,this.setTextureUnits=y,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=ne,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=J,this.useMultisampledRTT=me,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Rg(i,e){function t(n,s=Nn){let a,r=rt.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===Er)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ml)return i.BYTE;if(n===gl)return i.SHORT;if(n===wi)return i.UNSIGNED_SHORT;if(n===Ar)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===_l)return i.RGB;if(n===Jt)return i.RGBA;if(n===_n)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Gi)return i.RED;if(n===Rr)return i.RED_INTEGER;if(n===Ai)return i.RG;if(n===Ir)return i.RG_INTEGER;if(n===Pr)return i.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===ha)if(r===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===oa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===oa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lr||n===Dr||n===Nr||n===Ur)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Lr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ur)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fr||n===kr||n===zr||n===Or||n===Br||n===ua||n===Vr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Fr||n===kr)return r===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===zr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Or)return a.COMPRESSED_R11_EAC;if(n===Br)return a.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return a.COMPRESSED_RG11_EAC;if(n===Vr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gr||n===Hr||n===Wr||n===qr||n===Xr||n===Yr||n===$r||n===Jr||n===Zr||n===jr||n===Kr||n===Qr||n===eo||n===to)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Gr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$r)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eo)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===to)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===io||n===so)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===no)return r===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===io)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===so)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ao||n===ro||n===da||n===oo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===ao)return a.COMPRESSED_RED_RGTC1_EXT;if(n===ro)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $s(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:Ig,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Qs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends On{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,h=null,f=null,m=null,u=null,_=null,c=null,R=typeof XRWebGLBinding<"u",v=new Bl,p={},z=t.getContextAttributes(),X=null,w=null,U=[],g=[],T=new st,d=null,S=null,P=new Xt;P.viewport=new dt;let B=new Xt;B.viewport=new dt;let ee=[P,B],j=new Mr,H=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let L=U[F];return L===void 0&&(L=new ms,U[F]=L),L.getTargetRaySpace()},this.getControllerGrip=function(F){let L=U[F];return L===void 0&&(L=new ms,U[F]=L),L.getGripSpace()},this.getHand=function(F){let L=U[F];return L===void 0&&(L=new ms,U[F]=L),L.getHandSpace()};function x(F){let L=g.indexOf(F.inputSource);if(L===-1)return;let te=U[L];te!==void 0&&(te.update(F.inputSource,F.frame,h||r),te.dispatchEvent({type:F.type,data:F.inputSource}))}function b(){s.removeEventListener("select",x),s.removeEventListener("selectstart",x),s.removeEventListener("selectend",x),s.removeEventListener("squeeze",x),s.removeEventListener("squeezestart",x),s.removeEventListener("squeezeend",x),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",I);for(let F=0;F<U.length;F++){let L=g[F];L!==null&&(g[F]=null,U[F].disconnect(L))}H=null,y=null,v.reset();for(let F in p)delete p[F];if(e.setRenderTarget(X),_=null,u=null,m=null,s=null,w=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(T.width,T.height,!1),S!==null){let F=S.camera;F.fov=S.fov,F.zoom=S.zoom,F.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){a=F,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(F){h=F},this.getBaseLayer=function(){return u!==null?u:_},this.getBinding=function(){return m===null&&R&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return c},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(X=e.getRenderTarget(),s.addEventListener("select",x),s.addEventListener("selectstart",x),s.addEventListener("selectend",x),s.addEventListener("squeeze",x),s.addEventListener("squeezestart",x),s.addEventListener("squeezeend",x),s.addEventListener("end",b),s.addEventListener("inputsourceschange",I),z.xrCompatible!==!0&&await t.makeXRCompatible(),d=e.getPixelRatio(),e.getSize(T),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ae=null,J=null;z.depth&&(J=z.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=z.stencil?Ti:_n,ae=z.stencil?bs:Dn);let E={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:a};m=this.getBinding(),u=m.createProjectionLayer(E),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new $t(u.textureWidth,u.textureHeight,{format:Jt,type:nn,depthTexture:new Vn(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:z.stencil,colorSpace:e.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let te={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new $t(_.framebufferWidth,_.framebufferHeight,{format:Jt,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(F){for(let L=0;L<F.removed.length;L++){let te=F.removed[L],ae=g.indexOf(te);ae>=0&&(g[ae]=null,U[ae].disconnect(te))}for(let L=0;L<F.added.length;L++){let te=F.added[L],ae=g.indexOf(te);if(ae===-1){for(let E=0;E<U.length;E++)if(E>=g.length){g.push(te),ae=E;break}else if(g[E]===null){g[E]=te,ae=E;break}if(ae===-1)break}let J=U[ae];J&&J.connect(te)}}let N=new pe,q=new pe;function W(F,L,te){N.setFromMatrixPosition(L.matrixWorld),q.setFromMatrixPosition(te.matrixWorld);let ae=N.distanceTo(q),J=L.projectionMatrix.elements,E=te.projectionMatrix.elements,D=J[14]/(J[10]-1),$=J[14]/(J[10]+1),ne=(J[9]+1)/J[5],re=(J[9]-1)/J[5],Y=(J[8]-1)/J[0],oe=(E[8]+1)/E[0],de=D*Y,ue=D*oe,Ae=ae/(-Y+oe),me=Ae*-Y;if(L.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(me),F.translateZ(Ae),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),J[10]===-1)F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse);else{let ie=D+Ae,Ie=$+Ae,Ue=de-me,G=ue+(ae-me),A=ne*$/Ie*ie,le=re*$/Ie*ie;F.projectionMatrix.makePerspective(Ue,G,A,le,ie,Ie),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function C(F,L){L===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(L.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let L=F.near,te=F.far;v.texture!==null&&(v.depthNear>0&&(L=v.depthNear),v.depthFar>0&&(te=v.depthFar)),j.near=B.near=P.near=L,j.far=B.far=P.far=te,(H!==j.near||y!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),H=j.near,y=j.far),j.layers.mask=F.layers.mask|6,P.layers.mask=j.layers.mask&-5,B.layers.mask=j.layers.mask&-3;let ae=F.parent,J=j.cameras;C(j,ae);for(let E=0;E<J.length;E++)C(J[E],ae);J.length===2?W(j,P,B):j.projectionMatrix.copy(P.projectionMatrix),S===null&&F.isPerspectiveCamera&&(S={camera:F,fov:F.fov,zoom:F.zoom}),V(F,j,ae)};function V(F,L,te){te===null?F.matrix.copy(L.matrixWorld):(F.matrix.copy(te.matrixWorld),F.matrix.invert(),F.matrix.multiply(L.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(L.projectionMatrix),F.projectionMatrixInverse.copy(L.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=nr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(u===null&&_===null))return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=F)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(j)},this.getCameraTexture=function(F){return p[F]};let M=null;function k(F,L){if(f=L.getViewerPose(h||r),c=L,f!==null){let te=f.views;_!==null&&(e.setRenderTargetFramebuffer(w,_.framebuffer),e.setRenderTarget(w));let ae=!1;te.length!==j.cameras.length&&(j.cameras.length=0,ae=!0);for(let $=0;$<te.length;$++){let ne=te[$],re=null;if(_!==null)re=_.getViewport(ne);else{let oe=m.getViewSubImage(u,ne);re=oe.viewport,$===0&&(e.setRenderTargetTextures(w,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(w))}let Y=ee[$];Y===void 0&&(Y=new Xt,Y.layers.enable($),Y.viewport=new dt,ee[$]=Y),Y.matrix.fromArray(ne.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ne.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(re.x,re.y,re.width,re.height),$===0&&(j.matrix.copy(Y.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),ae===!0&&j.cameras.push(Y)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){m=n.getBinding();let $=m.getDepthInformation(te[0]);$&&$.isValid&&$.texture&&v.init($,s.renderState)}if(J&&J.includes("camera-access")&&R){e.state.unbindTexture(),m=n.getBinding();for(let $=0;$<te.length;$++){let ne=te[$].camera;if(ne){let re=p[ne];re||(re=new $s,p[ne]=re);let Y=m.getCameraImage(ne);re.sourceTexture=Y}}}}for(let te=0;te<U.length;te++){let ae=g[te],J=U[te];ae!==null&&J!==void 0&&J.update(ae,L,h||r)}M&&M(F,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),c=null}let K=new zh;K.setAnimationLoop(k),this.setAnimationLoop=function(F){M=F},this.dispose=function(){}}},Lg=new mt,Wh=new Qe;Wh.set(-1,0,0,0,1,0,0,0,1);function Dg(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,Sl(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,z,X,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(v,p):p.isMeshLambertMaterial?(a(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(v,p),m(v,p)):p.isMeshPhongMaterial?(a(v,p),f(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(v,p),u(v,p),p.isMeshPhysicalMaterial&&_(v,p,w)):p.isMeshMatcapMaterial?(a(v,p),c(v,p)):p.isMeshDepthMaterial?a(v,p):p.isMeshDistanceMaterial?(a(v,p),R(v,p)):p.isMeshNormalMaterial?a(v,p):p.isLineBasicMaterial?(r(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?l(v,p,z,X):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===tn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===tn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let z=e.get(p),X=z.envMap,w=z.envMapRotation;X&&(v.envMap.value=X,v.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(w)).transpose(),X.isCubeTexture&&X.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Wh),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function r(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,z,X){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*z,v.scale.value=X*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function f(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function m(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function u(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function _(v,p,z){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=z.texture,v.transmissionSamplerSize.value.set(z.width,z.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function c(v,p){p.matcap&&(v.matcap.value=p.matcap)}function R(v,p){let z=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(z.matrixWorld),v.nearDistance.value=z.shadow.camera.near,v.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ng(i,e,t,n){let s={},a={},r=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,U){let g=U.program;n.uniformBlockBinding(w,g)}function h(w,U){let g=s[w.id];g===void 0&&(v(w),g=f(w),s[w.id]=g,w.addEventListener("dispose",z));let T=U.program;n.updateUBOMapping(w,T);let d=e.render.frame;a[w.id]!==d&&(u(w),a[w.id]=d)}function f(w){let U=m();w.__bindingPointIndex=U;let g=i.createBuffer(),T=w.__size,d=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,T,d),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,g),g}function m(){for(let w=0;w<o;w++)if(r.indexOf(w)===-1)return r.push(w),w;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let U=s[w.id],g=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let d=0,S=g.length;d<S;d++){let P=g[d];if(Array.isArray(P))for(let B=0,ee=P.length;B<ee;B++)_(P[B],d,B,T);else _(P,d,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(w,U,g,T){if(R(w,U,g,T)===!0){let d=w.__offset,S=w.value;if(Array.isArray(S)){let P=0;for(let B=0;B<S.length;B++){let ee=S[B],j=p(ee);c(ee,w.__data,P),typeof ee!="number"&&typeof ee!="boolean"&&!ee.isMatrix3&&!ArrayBuffer.isView(ee)&&(P+=j.storage/Float32Array.BYTES_PER_ELEMENT)}}else c(S,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,d,w.__data)}}function c(w,U,g){typeof w=="number"||typeof w=="boolean"?U[0]=w:w.isMatrix3?(U[0]=w.elements[0],U[1]=w.elements[1],U[2]=w.elements[2],U[3]=0,U[4]=w.elements[3],U[5]=w.elements[4],U[6]=w.elements[5],U[7]=0,U[8]=w.elements[6],U[9]=w.elements[7],U[10]=w.elements[8],U[11]=0):ArrayBuffer.isView(w)?U.set(new w.constructor(w.buffer,w.byteOffset,U.length)):w.toArray(U,g)}function R(w,U,g,T){let d=w.value,S=U+"_"+g;if(T[S]===void 0)return typeof d=="number"||typeof d=="boolean"?T[S]=d:ArrayBuffer.isView(d)?T[S]=d.slice():T[S]=d.clone(),!0;{let P=T[S];if(typeof d=="number"||typeof d=="boolean"){if(P!==d)return T[S]=d,!0}else{if(ArrayBuffer.isView(d))return!0;if(P.equals(d)===!1)return P.copy(d),!0}}return!1}function v(w){let U=w.uniforms,g=0,T=16;for(let S=0,P=U.length;S<P;S++){let B=Array.isArray(U[S])?U[S]:[U[S]];for(let ee=0,j=B.length;ee<j;ee++){let H=B[ee],y=Array.isArray(H.value)?H.value:[H.value];for(let x=0,b=y.length;x<b;x++){let I=y[x],N=p(I),q=g%T,W=q%N.boundary,C=q+W;g+=W,C!==0&&T-C<N.storage&&(g+=T-C),H.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=g,g+=N.storage}}}let d=g%T;return d>0&&(g+=T-d),w.__size=g,w.__cache={},this}function p(w){let U={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(U.boundary=4,U.storage=4):w.isVector2?(U.boundary=8,U.storage=8):w.isVector3||w.isColor?(U.boundary=16,U.storage=12):w.isVector4?(U.boundary=16,U.storage=16):w.isMatrix3?(U.boundary=48,U.storage=48):w.isMatrix4?(U.boundary=64,U.storage=64):w.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(U.boundary=16,U.storage=w.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",w),U}function z(w){let U=w.target;U.removeEventListener("dispose",z);let g=r.indexOf(U.__bindingPointIndex);r.splice(g,1),i.deleteBuffer(s[U.id]),delete s[U.id],delete a[U.id]}function X(){for(let w in s)i.deleteBuffer(s[w]);r=[],s={},a={}}return{bind:l,update:h,dispose:X}}var Ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function Fg(){return Hn===null&&(Hn=new an(Ug,16,16,Ai,pn),Hn.name="DFG_LUT",Hn.minFilter=_t,Hn.magFilter=_t,Hn.wrapS=yn,Hn.wrapT=yn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var po=class{constructor(e={}){let{canvas:t=ah(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:_=nn}=e;this.isWebGLRenderer=!0;let c;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=n.getContextAttributes().alpha}else c=r;let R=_,v=new Set([Pr,Ir,Rr]),p=new Set([nn,Dn,wi,bs,Er,Cr]),z=new Uint32Array(4),X=new Int32Array(4),w=new pe,U=null,g=null,T=[],d=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,ee=null,j=null,H=null,y=null;this._outputColorSpace=un;let x=0,b=0,I=null,N=-1,q=null,W=new dt,C=new dt,V=null,M=new ct(0),k=0,K=t.width,F=t.height,L=1,te=null,ae=null,J=new dt(0,0,K,F),E=new dt(0,0,K,F),D=!1,$=new zi,ne=!1,re=!1,Y=new mt,oe=new pe,de=new dt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function me(){return I===null?L:1}let ie=n;function Ie(O,he){return t.getContext(O,he)}let Ue,G,A,le,ce,fe,Re,De,_e,Te,Z,ve,ge,Ee,Pe,Ne,ke,se,be,Me,Le,Fe,Ce;try{let O={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",It,!1),ie===null){let he="webgl2";if(ie=Ie(he,O),ie===null)throw Ie(he)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(O){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",It,!1),Ke("WebGLRenderer: "+O.message),O}function ze(){Ue=new Hm(ie),Ue.init(),Le=new Rg(ie,Ue),G=new Dm(ie,Ue,e,Le),A=new Eg(ie,Ue),G.reversedDepthBuffer&&u&&A.buffers.depth.setReversed(!0),j=ie.createFramebuffer(),H=ie.createFramebuffer(),y=ie.createFramebuffer(),le=new Xm(ie),ce=new fg,fe=new Cg(ie,Ue,A,ce,G,Le,le),Re=new Gm(P),De=new Yd(ie),Fe=new Pm(ie,De),_e=new Wm(ie,De,le,Fe),Te=new $m(ie,_e,De,Fe,le),se=new Ym(ie,G,fe),Pe=new Nm(ce),Z=new dg(P,Re,Ue,G,Fe,Pe),ve=new Dg(P,ce),ge=new mg,Ee=new bg(Ue),ke=new Im(P,Re,A,Te,c,l),Ne=new Ag(P,Te,G),Ce=new Ng(ie,le,G,A),be=new Lm(ie,Ue,le),Me=new qm(ie,Ue,le),le.programs=Z.programs,P.capabilities=G,P.extensions=Ue,P.properties=ce,P.renderLists=ge,P.shadowMap=Ne,P.state=A,P.info=le}R!==nn&&(S=new Zm(R,t.width,t.height,o,s,a));let Oe=new Vl(P,ie);this.xr=Oe,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){let O=Ue.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Ue.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(O){O!==void 0&&(L=O,this.setSize(K,F,!1))},this.getSize=function(O){return O.set(K,F)},this.setSize=function(O,he,Se=!0){if(Oe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}K=O,F=he,t.width=Math.floor(O*L),t.height=Math.floor(he*L),Se===!0&&(t.style.width=O+"px",t.style.height=he+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,O,he)},this.getDrawingBufferSize=function(O){return O.set(K*L,F*L).floor()},this.setDrawingBufferSize=function(O,he,Se){K=O,F=he,L=Se,t.width=Math.floor(O*Se),t.height=Math.floor(he*Se),this.setViewport(0,0,O,he)},this.setEffects=function(O){if(R===nn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let he=0;he<O.length;he++)if(O[he].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(W)},this.getViewport=function(O){return O.copy(J)},this.setViewport=function(O,he,Se,xe){O.isVector4?J.set(O.x,O.y,O.z,O.w):J.set(O,he,Se,xe),A.viewport(W.copy(J).multiplyScalar(L).round())},this.getScissor=function(O){return O.copy(E)},this.setScissor=function(O,he,Se,xe){O.isVector4?E.set(O.x,O.y,O.z,O.w):E.set(O,he,Se,xe),A.scissor(C.copy(E).multiplyScalar(L).round())},this.getScissorTest=function(){return D},this.setScissorTest=function(O){A.setScissorTest(D=O)},this.setOpaqueSort=function(O){te=O},this.setTransparentSort=function(O){ae=O},this.getClearColor=function(O){return O.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(O=!0,he=!0,Se=!0){let xe=0;if(O){let ye=!1;if(I!==null){let He=I.texture.format;ye=v.has(He)}if(ye){let He=I.texture.type,qe=p.has(He),Ge=ke.getClearColor(),Xe=ke.getClearAlpha(),$e=Ge.r,nt=Ge.g,at=Ge.b;qe?(z[0]=$e,z[1]=nt,z[2]=at,z[3]=Xe,ie.clearBufferuiv(ie.COLOR,0,z)):(X[0]=$e,X[1]=nt,X[2]=at,X[3]=Xe,ie.clearBufferiv(ie.COLOR,0,X))}else xe|=ie.COLOR_BUFFER_BIT}he&&(xe|=ie.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Se&&(xe|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),xe!==0&&ie.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),ee=O},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",It,!1),ke.dispose(),ge.dispose(),Ee.dispose(),ce.dispose(),Re.dispose(),Te.dispose(),Fe.dispose(),Ce.dispose(),Z.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",jl),Oe.removeEventListener("sessionend",Kl),Ci.stop()};function Je(O){O.preventDefault(),Bs("WebGLRenderer: Context Lost."),B=!0}function tt(){Bs("WebGLRenderer: Context Restored."),B=!1;let O=le.autoReset,he=Ne.enabled,Se=Ne.autoUpdate,xe=Ne.needsUpdate,ye=Ne.type;ze(),le.autoReset=O,Ne.enabled=he,Ne.autoUpdate=Se,Ne.needsUpdate=xe,Ne.type=ye}function It(O){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Gt(O){let he=O.target;he.removeEventListener("dispose",Gt),Tn(he)}function Tn(O){bo(O),ce.remove(O)}function bo(O){let he=ce.get(O).programs;he!==void 0&&(he.forEach(function(Se){Z.releaseProgram(Se)}),O.isShaderMaterial&&Z.releaseShaderCache(O))}this.renderBufferDirect=function(O,he,Se,xe,ye,He){he===null&&(he=ue);let qe=ye.isMesh&&ye.matrixWorld.determinantAffine()<0,Ge=Gu(O,he,Se,xe,ye);A.setMaterial(xe,qe);let Xe=Se.index,$e=1;if(xe.wireframe===!0){if(Xe=_e.getWireframeAttribute(Se),Xe===void 0)return;$e=2}let nt=Se.drawRange,at=Se.attributes.position,Ye=nt.start*$e,ft=(nt.start+nt.count)*$e;He!==null&&(Ye=Math.max(Ye,He.start*$e),ft=Math.min(ft,(He.start+He.count)*$e)),Xe!==null?(Ye=Math.max(Ye,0),ft=Math.min(ft,Xe.count)):at!=null&&(Ye=Math.max(Ye,0),ft=Math.min(ft,at.count));let Ft=ft-Ye;if(Ft<0||Ft===1/0)return;Fe.setup(ye,xe,Ge,Se,Xe);let Et,Mt=be;if(Xe!==null&&(Et=De.get(Xe),Mt=Me,Mt.setIndex(Et)),ye.isMesh)xe.wireframe===!0?(A.setLineWidth(xe.wireframeLinewidth*me()),Mt.setMode(ie.LINES)):Mt.setMode(ie.TRIANGLES);else if(ye.isLine){let Ht=xe.linewidth;Ht===void 0&&(Ht=1),A.setLineWidth(Ht*me()),ye.isLineSegments?Mt.setMode(ie.LINES):ye.isLineLoop?Mt.setMode(ie.LINE_LOOP):Mt.setMode(ie.LINE_STRIP)}else ye.isPoints?Mt.setMode(ie.POINTS):ye.isSprite&&Mt.setMode(ie.TRIANGLES);if(ye.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))Mt.renderMultiDraw(ye._multiDrawStarts,ye._multiDrawCounts,ye._multiDrawCount);else{let Ht=ye._multiDrawStarts,We=ye._multiDrawCounts,jt=ye._multiDrawCount,lt=Xe?De.get(Xe).bytesPerElement:1,vn=ce.get(xe).currentProgram.getUniforms();for(let Fn=0;Fn<jt;Fn++)vn.setValue(ie,"_gl_DrawID",Fn),Mt.render(Ht[Fn]/lt,We[Fn])}else if(ye.isInstancedMesh)Mt.renderInstances(Ye,Ft,ye.count);else if(Se.isInstancedBufferGeometry){let Ht=Se._maxInstanceCount!==void 0?Se._maxInstanceCount:1/0,We=Math.min(Se.instanceCount,Ht);Mt.renderInstances(Ye,Ft,We)}else Mt.render(Ye,Ft)};function ln(O,he,Se,xe){ee!==null&&O.isNodeMaterial&&ee.setObject(xe,O),ne===!0&&Pe.setState(O,Se,!1),O.transparent===!0&&O.side===Rt&&O.forceSinglePass===!1?(O.side=tn,O.needsUpdate=!0,wa(O,he,xe),O.side=Mi,O.needsUpdate=!0,wa(O,he,xe),O.side=Rt):wa(O,he,xe)}this.compile=function(O,he,Se=null){Se===null&&(Se=O),ee!==null&&ee.renderStart(O,he,Se),g=Ee.get(Se),g.init(he),d.push(g),Se.traverseVisible(function(ye){ye.isLight&&ye.layers.test(he.layers)&&(g.pushLight(ye),ye.castShadow&&g.pushShadow(ye))}),O!==Se&&O.traverseVisible(function(ye){ye.isLight&&ye.layers.test(he.layers)&&(g.pushLight(ye),ye.castShadow&&g.pushShadow(ye))}),g.setupLights(),ee!==null&&ee.updateLights(g.state.lightsArray),re=this.localClippingEnabled,ne=Pe.init(this.clippingPlanes,re),ne===!0&&Pe.setGlobalState(this.clippingPlanes,he),ee!==null&&Ne.render(g.state.shadowsArray,Se,he);let xe=new Set;return O.traverse(function(ye){if(!(ye.isMesh||ye.isPoints||ye.isLine||ye.isSprite))return;let He=ye.material;if(He)if(Array.isArray(He))for(let qe=0;qe<He.length;qe++){let Ge=He[qe];ln(Ge,Se,he,ye),xe.add(Ge)}else ln(He,Se,he,ye),xe.add(He)}),g=d.pop(),ee!==null&&ee.renderEnd(),xe},this.compileAsync=function(O,he,Se=null){let xe=this.compile(O,he,Se);return new Promise(ye=>{function He(){if(xe.forEach(function(qe){let Xe=ce.get(qe).currentProgram;(Xe===void 0||Xe.isReady())&&xe.delete(qe)}),xe.size===0){ye(O);return}setTimeout(He,10)}Ue.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Mo=null;function Bu(O){Mo&&Mo(O)}function jl(){Ci.stop()}function Kl(){Ci.start()}let Ci=new zh;Ci.setAnimationLoop(Bu),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(O){Mo=O,Oe.setAnimationLoop(O),O===null?Ci.stop():Ci.start()},Oe.addEventListener("sessionstart",jl),Oe.addEventListener("sessionend",Kl),this.render=function(O,he){if(he!==void 0&&he.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;ee!==null&&ee.renderStart(O,he);let Se=Oe.enabled===!0&&Oe.isPresenting===!0,xe=S!==null&&(I===null||Se)&&S.begin(P,I);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(he),he=Oe.getCamera()),O.isScene===!0&&O.onBeforeRender(P,O,he,I),g=Ee.get(O,d.length),g.init(he),g.state.textureUnits=fe.getTextureUnits(),d.push(g),Y.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),$.setFromProjectionMatrix(Y,In,he.reversedDepth),re=this.localClippingEnabled,ne=Pe.init(this.clippingPlanes,re),U=ge.get(O,T.length),U.init(),T.push(U),Oe.enabled===!0&&Oe.isPresenting===!0){let qe=P.xr.getDepthSensingMesh();qe!==null&&So(qe,he,-1/0,P.sortObjects)}So(O,he,0,P.sortObjects),U.finish(),ee!==null&&ee.updateLights(g.state.lightsArray),P.sortObjects===!0&&U.sort(te,ae),Ae=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Ae&&ke.addToRenderList(U,O),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ne===!0&&Pe.beginShadows();let ye=g.state.shadowsArray;if(Ne.render(ye,O,he),ne===!0&&Pe.endShadows(),(xe&&S.hasRenderPass())===!1){let qe=U.opaque,Ge=U.transmissive;if(g.setupLights(),he.isArrayCamera){let Xe=he.cameras;if(Ge.length>0)for(let $e=0,nt=Xe.length;$e<nt;$e++){let at=Xe[$e];ec(qe,Ge,O,at)}Ae&&ke.render(O);for(let $e=0,nt=Xe.length;$e<nt;$e++){let at=Xe[$e];Ql(U,O,at,at.viewport)}}else Ge.length>0&&ec(qe,Ge,O,he),Ae&&ke.render(O),Ql(U,O,he)}I!==null&&b===0&&(fe.updateMultisampleRenderTarget(I),fe.updateRenderTargetMipmap(I)),xe&&S.end(P),O.isScene===!0&&O.onAfterRender(P,O,he),Fe.resetDefaultState(),N=-1,q=null,d.pop(),d.length>0?(g=d[d.length-1],fe.setTextureUnits(g.state.textureUnits),ne===!0&&Pe.setGlobalState(P.clippingPlanes,g.state.camera)):g=null,T.pop(),T.length>0?U=T[T.length-1]:U=null,ee!==null&&ee.renderEnd()};function So(O,he,Se,xe){if(O.visible===!1)return;if(O.layers.test(he.layers)){if(O.isGroup)Se=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(he);else if(O.isLightProbeGrid)g.pushLightProbeGrid(O);else if(O.isLight)g.pushLight(O),O.castShadow&&g.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||O.intersectsFrustum($)){xe&&de.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Y);let qe=Te.update(O),Ge=O.material;Ge.visible&&U.push(O,qe,Ge,Se,de.z,null,he)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||O.intersectsFrustum($))){let qe=Te.update(O),Ge=O.material;if(xe&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),de.copy(O.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),de.copy(qe.boundingSphere.center)),de.applyMatrix4(O.matrixWorld).applyMatrix4(Y)),Array.isArray(Ge)){let Xe=qe.groups;for(let $e=0,nt=Xe.length;$e<nt;$e++){let at=Xe[$e],Ye=Ge[at.materialIndex];Ye&&Ye.visible&&U.push(O,qe,Ye,Se,de.z,at,he)}}else Ge.visible&&U.push(O,qe,Ge,Se,de.z,null,he)}}let He=O.children;for(let qe=0,Ge=He.length;qe<Ge;qe++)So(He[qe],he,Se,xe)}function Ql(O,he,Se,xe){let{opaque:ye,transmissive:He,transparent:qe}=O;g.setupLightsView(Se),ne===!0&&Pe.setGlobalState(P.clippingPlanes,Se),xe&&A.viewport(W.copy(xe)),ye.length>0&&Sa(ye,he,Se),He.length>0&&Sa(He,he,Se),qe.length>0&&Sa(qe,he,Se),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function ec(O,he,Se,xe){if((Se.isScene===!0?Se.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[xe.id]===void 0){let Ye=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");g.state.transmissionRenderTarget[xe.id]=new $t(1,1,{generateMipmaps:!0,type:Ye?pn:nn,minFilter:Sn,samples:Math.max(4,G.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let He=g.state.transmissionRenderTarget[xe.id],qe=xe.viewport||W;He.setSize(qe.z*P.transmissionResolutionScale,qe.w*P.transmissionResolutionScale);let Ge=P.getRenderTarget(),Xe=P.getActiveCubeFace(),$e=P.getActiveMipmapLevel();P.setRenderTarget(He),P.getClearColor(M),k=P.getClearAlpha(),k<1&&P.setClearColor(16777215,.5),P.clear(),Ae&&ke.render(Se);let nt=P.toneMapping;P.toneMapping=Ln;let at=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),g.setupLightsView(xe),ne===!0&&Pe.setGlobalState(P.clippingPlanes,xe),Sa(O,Se,xe),fe.updateMultisampleRenderTarget(He),fe.updateRenderTargetMipmap(He),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ft=0,Ft=he.length;ft<Ft;ft++){let Et=he[ft],{object:Mt,geometry:Ht,material:We,group:jt}=Et;if(We.side===Rt&&Mt.layers.test(xe.layers)){let lt=We.side;We.side=tn,We.needsUpdate=!0,tc(Mt,Se,xe,Ht,We,jt),We.side=lt,We.needsUpdate=!0,Ye=!0}}Ye===!0&&(fe.updateMultisampleRenderTarget(He),fe.updateRenderTargetMipmap(He))}P.setRenderTarget(Ge,Xe,$e),P.setClearColor(M,k),at!==void 0&&(xe.viewport=at),P.toneMapping=nt}function Sa(O,he,Se){let xe=he.isScene===!0?he.overrideMaterial:null;for(let ye=0,He=O.length;ye<He;ye++){let qe=O[ye],{object:Ge,geometry:Xe,group:$e}=qe,nt=qe.material;nt.allowOverride===!0&&xe!==null&&(nt=xe),Ge.layers.test(Se.layers)&&tc(Ge,he,Se,Xe,nt,$e)}}function tc(O,he,Se,xe,ye,He){ee!==null&&ye.isNodeMaterial&&ee.setObject(O,ye),O.onBeforeRender(P,he,Se,xe,ye,He),O.modelViewMatrix.multiplyMatrices(Se.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ye.onBeforeRender(P,he,Se,xe,O,He),ye.transparent===!0&&ye.side===Rt&&ye.forceSinglePass===!1?(ye.side=tn,ye.needsUpdate=!0,P.renderBufferDirect(Se,he,xe,ye,O,He),ye.side=Mi,ye.needsUpdate=!0,P.renderBufferDirect(Se,he,xe,ye,O,He),ye.side=Rt):P.renderBufferDirect(Se,he,xe,ye,O,He),O.onAfterRender(P,he,Se,xe,ye,He)}function wa(O,he,Se){he.isScene!==!0&&(he=ue);let xe=ce.get(O),ye=g.state.lights,He=g.state.shadowsArray,qe=ye.state.version,Ge=Z.getParameters(O,ye.state,He,he,Se,g.state.lightProbeGridArray),Xe=Z.getProgramCacheKey(Ge),$e=xe.programs;xe.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?he.environment:null,xe.fog=he.fog;let nt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;xe.envMap=Re.get(O.envMap||xe.environment,nt),xe.envMapRotation=xe.environment!==null&&O.envMap===null?he.environmentRotation:O.envMapRotation,$e===void 0&&(O.addEventListener("dispose",Gt),$e=new Map,xe.programs=$e);let at=$e.get(Xe);if(at!==void 0){if(xe.currentProgram===at&&xe.lightsStateVersion===qe)return ic(O,Ge),at}else Ge.uniforms=Z.getUniforms(O),ee!==null&&O.isNodeMaterial&&ee.build(O,Se,Ge),O.onBeforeCompile(Ge,P),at=Z.acquireProgram(Ge,Xe),$e.set(Xe,at),xe.uniforms=Ge.uniforms;let Ye=xe.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ye.clippingPlanes=Pe.uniform),ic(O,Ge),xe.needsLights=Wu(O),xe.lightsStateVersion=qe,xe.needsLights&&(Ye.ambientLightColor.value=ye.state.ambient,Ye.lightProbe.value=ye.state.probe,Ye.sunLights.value=ye.state.sun,Ye.sunLightShadows.value=ye.state.sunShadow,Ye.directionalLights.value=ye.state.directional,Ye.directionalLightShadows.value=ye.state.directionalShadow,Ye.spotLights.value=ye.state.spot,Ye.spotLightShadows.value=ye.state.spotShadow,Ye.rectAreaLights.value=ye.state.rectArea,Ye.ltc_1.value=ye.state.rectAreaLTC1,Ye.ltc_2.value=ye.state.rectAreaLTC2,Ye.pointLights.value=ye.state.point,Ye.pointLightShadows.value=ye.state.pointShadow,Ye.hemisphereLights.value=ye.state.hemi,Ye.sunShadowMatrix.value=ye.state.sunShadowMatrix,Ye.sunShadowCascade.value=ye.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ye.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ye.state.spotLightMatrix,Ye.spotLightMap.value=ye.state.spotLightMap,Ye.pointShadowMatrix.value=ye.state.pointShadowMatrix),xe.lightProbeGrid=g.state.lightProbeGridArray.length>0,xe.currentProgram=at,xe.uniformsList=null,at}function nc(O){if(O.uniformsList===null){let he=O.currentProgram.getUniforms();O.uniformsList=Ts.seqWithValue(he.seq,O.uniforms)}return O.uniformsList}function ic(O,he){let Se=ce.get(O);Se.outputColorSpace=he.outputColorSpace,Se.batching=he.batching,Se.batchingColor=he.batchingColor,Se.instancing=he.instancing,Se.instancingColor=he.instancingColor,Se.instancingMorph=he.instancingMorph,Se.skinning=he.skinning,Se.morphTargets=he.morphTargets,Se.morphNormals=he.morphNormals,Se.morphColors=he.morphColors,Se.morphTargetsCount=he.morphTargetsCount,Se.numClippingPlanes=he.numClippingPlanes,Se.numIntersection=he.numClipIntersection,Se.vertexAlphas=he.vertexAlphas,Se.vertexTangents=he.vertexTangents,Se.toneMapping=he.toneMapping}function Vu(O,he){if(O.length===0)return null;if(O.length===1)return O[0].texture!==null?O[0]:null;w.setFromMatrixPosition(he.matrixWorld);for(let Se=0,xe=O.length;Se<xe;Se++){let ye=O[Se];if(ye.texture!==null&&ye.boundingBox.containsPoint(w))return ye}return null}function Gu(O,he,Se,xe,ye){he.isScene!==!0&&(he=ue),fe.resetTextureUnits();let He=he.fog,qe=xe.isMeshStandardMaterial||xe.isMeshLambertMaterial||xe.isMeshPhongMaterial?he.environment:null,Ge=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:rt.workingColorSpace,Xe=xe.isMeshStandardMaterial||xe.isMeshLambertMaterial&&!xe.envMap||xe.isMeshPhongMaterial&&!xe.envMap,$e=Re.get(xe.envMap||qe,Xe),nt=xe.vertexColors===!0&&!!Se.attributes.color&&Se.attributes.color.itemSize===4,at=!!Se.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),Ye=!!Se.morphAttributes.position,ft=!!Se.morphAttributes.normal,Ft=!!Se.morphAttributes.color,Et=Ln;xe.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Et=P.toneMapping);let Mt=Se.morphAttributes.position||Se.morphAttributes.normal||Se.morphAttributes.color,Ht=Mt!==void 0?Mt.length:0,We=ce.get(xe),jt=g.state.lights;if(ne===!0&&(re===!0||O!==q)){let wt=O===q&&xe.id===N;Pe.setState(xe,O,wt)}let lt=!1;xe.version===We.__version?(We.needsLights&&We.lightsStateVersion!==jt.state.version||We.outputColorSpace!==Ge||ye.isBatchedMesh&&We.batching===!1||!ye.isBatchedMesh&&We.batching===!0||ye.isBatchedMesh&&We.batchingColor===!0&&ye._colorsTexture===null||ye.isBatchedMesh&&We.batchingColor===!1&&ye._colorsTexture!==null||ye.isInstancedMesh&&We.instancing===!1||!ye.isInstancedMesh&&We.instancing===!0||ye.isSkinnedMesh&&We.skinning===!1||!ye.isSkinnedMesh&&We.skinning===!0||ye.isInstancedMesh&&We.instancingColor===!0&&ye.instanceColor===null||ye.isInstancedMesh&&We.instancingColor===!1&&ye.instanceColor!==null||ye.isInstancedMesh&&We.instancingMorph===!0&&ye.morphTexture===null||ye.isInstancedMesh&&We.instancingMorph===!1&&ye.morphTexture!==null||We.envMap!==$e||xe.fog===!0&&We.fog!==He||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Pe.numPlanes||We.numIntersection!==Pe.numIntersection)||We.vertexAlphas!==nt||We.vertexTangents!==at||We.morphTargets!==Ye||We.morphNormals!==ft||We.morphColors!==Ft||We.toneMapping!==Et||We.morphTargetsCount!==Ht||!!We.lightProbeGrid!=g.state.lightProbeGridArray.length>0)&&(lt=!0):(lt=!0,We.__version=xe.version);let vn=We.currentProgram;lt===!0&&(vn=wa(xe,he,ye),ee&&xe.isNodeMaterial&&ee.onUpdateProgram(xe,vn,We));let Fn=!1,ii=!1,Ji=!1,xt=vn.getUniforms(),Nt=We.uniforms;if(A.useProgram(vn.program)&&(Fn=!0,ii=!0,Ji=!0),xe.id!==N&&(N=xe.id,ii=!0),We.needsLights){let wt=Vu(g.state.lightProbeGridArray,ye);We.lightProbeGrid!==wt&&(We.lightProbeGrid=wt,ii=!0)}if(Fn||q!==O){A.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),xt.setValue(ie,"projectionMatrix",O.projectionMatrix),xt.setValue(ie,"viewMatrix",O.matrixWorldInverse);let ai=xt.map.cameraPosition;ai!==void 0&&ai.setValue(ie,oe.setFromMatrixPosition(O.matrixWorld)),G.logarithmicDepthBuffer&&xt.setValue(ie,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&xt.setValue(ie,"isOrthographic",O.isOrthographicCamera===!0),q!==O&&(q=O,ii=!0,Ji=!0)}if(We.needsLights&&(jt.state.sunShadowMap.length>0&&xt.setValue(ie,"sunShadowMap",jt.state.sunShadowMap,fe),jt.state.directionalShadowMap.length>0&&xt.setValue(ie,"directionalShadowMap",jt.state.directionalShadowMap,fe),jt.state.spotShadowMap.length>0&&xt.setValue(ie,"spotShadowMap",jt.state.spotShadowMap,fe),jt.state.pointShadowMap.length>0&&xt.setValue(ie,"pointShadowMap",jt.state.pointShadowMap,fe)),ye.isSkinnedMesh){xt.setOptional(ie,ye,"bindMatrix"),xt.setOptional(ie,ye,"bindMatrixInverse");let wt=ye.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),xt.setValue(ie,"boneTexture",wt.boneTexture,fe))}ye.isBatchedMesh&&(xt.setOptional(ie,ye,"batchingTexture"),xt.setValue(ie,"batchingTexture",ye._matricesTexture,fe),xt.setOptional(ie,ye,"batchingIdTexture"),xt.setValue(ie,"batchingIdTexture",ye._indirectTexture,fe),xt.setOptional(ie,ye,"batchingColorTexture"),ye._colorsTexture!==null&&xt.setValue(ie,"batchingColorTexture",ye._colorsTexture,fe));let si=Se.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&se.update(ye,Se,vn),(ii||We.receiveShadow!==ye.receiveShadow)&&(We.receiveShadow=ye.receiveShadow,xt.setValue(ie,"receiveShadow",ye.receiveShadow)),(xe.isMeshStandardMaterial||xe.isMeshLambertMaterial||xe.isMeshPhongMaterial)&&xe.envMap===null&&he.environment!==null&&(Nt.envMapIntensity.value=he.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Fg()),ii){if(xt.setValue(ie,"toneMappingExposure",P.toneMappingExposure),We.needsLights&&Hu(Nt,Ji),He&&xe.fog===!0&&ve.refreshFogUniforms(Nt,He),ve.refreshMaterialUniforms(Nt,xe,L,F,g.state.transmissionRenderTarget[O.id]),We.needsLights&&We.lightProbeGrid){let wt=We.lightProbeGrid;Nt.probesSH.value=wt.texture,Nt.probesMin.value.copy(wt.boundingBox.min),Nt.probesMax.value.copy(wt.boundingBox.max),Nt.probesResolution.value.copy(wt.resolution)}Ts.upload(ie,nc(We),Nt,fe)}if(xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(Ts.upload(ie,nc(We),Nt,fe),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&xt.setValue(ie,"center",ye.center),xt.setValue(ie,"modelViewMatrix",ye.modelViewMatrix),xt.setValue(ie,"normalMatrix",ye.normalMatrix),xt.setValue(ie,"modelMatrix",ye.matrixWorld),xe.uniformsGroups!==void 0){let wt=xe.uniformsGroups;for(let ai=0,Zi=wt.length;ai<Zi;ai++){let ac=wt[ai];Ce.update(ac,vn),Ce.bind(ac,vn)}}return vn}function Hu(O,he){O.ambientLightColor.needsUpdate=he,O.lightProbe.needsUpdate=he,O.sunLights.needsUpdate=he,O.sunLightShadows.needsUpdate=he,O.directionalLights.needsUpdate=he,O.directionalLightShadows.needsUpdate=he,O.pointLights.needsUpdate=he,O.pointLightShadows.needsUpdate=he,O.spotLights.needsUpdate=he,O.spotLightShadows.needsUpdate=he,O.rectAreaLights.needsUpdate=he,O.hemisphereLights.needsUpdate=he}function Wu(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(O,he,Se){let xe=ce.get(O);xe.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),ce.get(O.texture).__webglTexture=he,ce.get(O.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:Se,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,he){let Se=ce.get(O);Se.__webglFramebuffer=he,Se.__useDefaultFramebuffer=he===void 0},this.setRenderTarget=function(O,he=0,Se=0){I=O,x=he,b=Se;let xe=null,ye=!1,He=!1;if(O){let Ge=ce.get(O);if(Ge.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(ie.FRAMEBUFFER,Ge.__webglFramebuffer),W.copy(O.viewport),C.copy(O.scissor),V=O.scissorTest,A.viewport(W),A.scissor(C),A.setScissorTest(V),N=-1;return}else if(Ge.__webglFramebuffer===void 0)fe.setupRenderTarget(O);else if(Ge.__hasExternalTextures)fe.rebindTextures(O,ce.get(O.texture).__webglTexture,ce.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let nt=O.depthTexture;if(Ge.__boundDepthTexture!==nt){if(nt!==null&&ce.has(nt)&&(O.width!==nt.image.width||O.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(O)}}let Xe=O.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(He=!0);let $e=ce.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray($e[he])?xe=$e[he][Se]:xe=$e[he],ye=!0):O.samples>0&&fe.useMultisampledRTT(O)===!1?xe=ce.get(O).__webglMultisampledFramebuffer:Array.isArray($e)?xe=$e[Se]:xe=$e,W.copy(O.viewport),C.copy(O.scissor),V=O.scissorTest}else W.copy(J).multiplyScalar(L).floor(),C.copy(E).multiplyScalar(L).floor(),V=D;if(Se!==0&&(xe=j),A.bindFramebuffer(ie.FRAMEBUFFER,xe)&&A.drawBuffers(O,xe),A.viewport(W),A.scissor(C),A.setScissorTest(V),ye){let Ge=ce.get(O.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge.__webglTexture,Se)}else if(He){let Ge=he;for(let Xe=0;Xe<O.textures.length;Xe++){let $e=ce.get(O.textures[Xe]);ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,Se,Ge)}}else if(O!==null&&Se!==0){let Ge=ce.get(O.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,Ge.__webglTexture,Se)}N=-1};function sc(O){let he=ce.get(O);return(he.__readFormat!==O.format||he.__readType!==O.type)&&(he.__readFormat=O.format,he.__readType=O.type,he.__formatReadable=G.textureFormatReadable(O.format),he.__typeReadable=G.textureTypeReadable(O.type)),he}this.readRenderTargetPixels=function(O,he,Se,xe,ye,He,qe,Ge=0){if(!(O&&O.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ce.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&qe!==void 0&&(Xe=Xe[qe]),Xe){A.bindFramebuffer(ie.FRAMEBUFFER,Xe);try{let $e=O.textures[Ge],nt=$e.format,at=$e.type;O.textures.length>1&&ie.readBuffer(ie.COLOR_ATTACHMENT0+Ge);let Ye=sc($e);if(Ye.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he>=0&&he<=O.width-xe&&Se>=0&&Se<=O.height-ye&&ie.readPixels(he,Se,xe,ye,Le.convert(nt),Le.convert(at),He)}finally{let $e=I!==null?ce.get(I).__webglFramebuffer:null;A.bindFramebuffer(ie.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(O,he,Se,xe,ye,He,qe,Ge=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ce.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&qe!==void 0&&(Xe=Xe[qe]),Xe)if(he>=0&&he<=O.width-xe&&Se>=0&&Se<=O.height-ye){A.bindFramebuffer(ie.FRAMEBUFFER,Xe);let $e=O.textures[Ge],nt=$e.format,at=$e.type;O.textures.length>1&&ie.readBuffer(ie.COLOR_ATTACHMENT0+Ge);let Ye=sc($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=ie.createBuffer();ie.bindBuffer(ie.PIXEL_PACK_BUFFER,ft),ie.bufferData(ie.PIXEL_PACK_BUFFER,He.byteLength,ie.STREAM_READ),ie.readPixels(he,Se,xe,ye,Le.convert(nt),Le.convert(at),0),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,null);let Ft=I!==null?ce.get(I).__webglFramebuffer:null;A.bindFramebuffer(ie.FRAMEBUFFER,Ft);let Et=ie.fenceSync(ie.SYNC_GPU_COMMANDS_COMPLETE,0);return ie.flush(),await oh(ie,Et,4),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,ft),ie.getBufferSubData(ie.PIXEL_PACK_BUFFER,0,He),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,null),ie.deleteBuffer(ft),ie.deleteSync(Et),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,he=null,Se=0){let xe=Math.pow(2,-Se),ye=Math.floor(O.image.width*xe),He=Math.floor(O.image.height*xe),qe=he!==null?he.x:0,Ge=he!==null?he.y:0;fe.setTexture2D(O,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,Se,0,0,qe,Ge,ye,He),A.unbindTexture()},this.copyTextureToTexture=function(O,he,Se=null,xe=null,ye=0,He=0){let qe,Ge,Xe,$e,nt,at,Ye,ft,Ft,Et=O.isCompressedTexture?O.mipmaps[He]:O.image;if(Se!==null)qe=Se.max.x-Se.min.x,Ge=Se.max.y-Se.min.y,Xe=Se.isBox3?Se.max.z-Se.min.z:1,$e=Se.min.x,nt=Se.min.y,at=Se.isBox3?Se.min.z:0;else{let Nt=Math.pow(2,-ye);qe=Math.floor(Et.width*Nt),Ge=Math.floor(Et.height*Nt),O.isDataArrayTexture?Xe=Et.depth:O.isData3DTexture?Xe=Math.floor(Et.depth*Nt):Xe=1,$e=0,nt=0,at=0}xe!==null?(Ye=xe.x,ft=xe.y,Ft=xe.z):(Ye=0,ft=0,Ft=0);let Mt=Le.convert(he.format),Ht=Le.convert(he.type),We;he.isData3DTexture?(fe.setTexture3D(he,0),We=ie.TEXTURE_3D):he.isDataArrayTexture||he.isCompressedArrayTexture?(fe.setTexture2DArray(he,0),We=ie.TEXTURE_2D_ARRAY):(fe.setTexture2D(he,0),We=ie.TEXTURE_2D),A.activeTexture(ie.TEXTURE0),A.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,he.flipY),A.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),A.pixelStorei(ie.UNPACK_ALIGNMENT,he.unpackAlignment);let jt=A.getParameter(ie.UNPACK_ROW_LENGTH),lt=A.getParameter(ie.UNPACK_IMAGE_HEIGHT),vn=A.getParameter(ie.UNPACK_SKIP_PIXELS),Fn=A.getParameter(ie.UNPACK_SKIP_ROWS),ii=A.getParameter(ie.UNPACK_SKIP_IMAGES);A.pixelStorei(ie.UNPACK_ROW_LENGTH,Et.width),A.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,Et.height),A.pixelStorei(ie.UNPACK_SKIP_PIXELS,$e),A.pixelStorei(ie.UNPACK_SKIP_ROWS,nt),A.pixelStorei(ie.UNPACK_SKIP_IMAGES,at);let Ji=O.isDataArrayTexture||O.isData3DTexture,xt=he.isDataArrayTexture||he.isData3DTexture;if(O.isDepthTexture){let Nt=ce.get(O),si=ce.get(he),wt=ce.get(Nt.__renderTarget),ai=ce.get(si.__renderTarget);A.bindFramebuffer(ie.READ_FRAMEBUFFER,wt.__webglFramebuffer),A.bindFramebuffer(ie.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let Zi=0;Zi<Xe;Zi++)Ji&&(ie.framebufferTextureLayer(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ce.get(O).__webglTexture,ye,at+Zi),ie.framebufferTextureLayer(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ce.get(he).__webglTexture,He,Ft+Zi)),ie.blitFramebuffer($e,nt,qe,Ge,Ye,ft,qe,Ge,ie.DEPTH_BUFFER_BIT,ie.NEAREST);A.bindFramebuffer(ie.READ_FRAMEBUFFER,null),A.bindFramebuffer(ie.DRAW_FRAMEBUFFER,null)}else if(ye!==0||O.isRenderTargetTexture||ce.has(O)){let Nt=ce.get(O),si=ce.get(he);A.bindFramebuffer(ie.READ_FRAMEBUFFER,H),A.bindFramebuffer(ie.DRAW_FRAMEBUFFER,y);for(let wt=0;wt<Xe;wt++)Ji?ie.framebufferTextureLayer(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,Nt.__webglTexture,ye,at+wt):ie.framebufferTexture2D(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,Nt.__webglTexture,ye),xt?ie.framebufferTextureLayer(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,si.__webglTexture,He,Ft+wt):ie.framebufferTexture2D(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,si.__webglTexture,He),ye!==0?ie.blitFramebuffer($e,nt,qe,Ge,Ye,ft,qe,Ge,ie.COLOR_BUFFER_BIT,ie.NEAREST):xt?ie.copyTexSubImage3D(We,He,Ye,ft,Ft+wt,$e,nt,qe,Ge):ie.copyTexSubImage2D(We,He,Ye,ft,$e,nt,qe,Ge);A.bindFramebuffer(ie.READ_FRAMEBUFFER,null),A.bindFramebuffer(ie.DRAW_FRAMEBUFFER,null)}else xt?O.isDataTexture||O.isData3DTexture?ie.texSubImage3D(We,He,Ye,ft,Ft,qe,Ge,Xe,Mt,Ht,Et.data):he.isCompressedArrayTexture?ie.compressedTexSubImage3D(We,He,Ye,ft,Ft,qe,Ge,Xe,Mt,Et.data):ie.texSubImage3D(We,He,Ye,ft,Ft,qe,Ge,Xe,Mt,Ht,Et):O.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,He,Ye,ft,qe,Ge,Mt,Ht,Et.data):O.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,He,Ye,ft,Et.width,Et.height,Mt,Et.data):ie.texSubImage2D(ie.TEXTURE_2D,He,Ye,ft,qe,Ge,Mt,Ht,Et);A.pixelStorei(ie.UNPACK_ROW_LENGTH,jt),A.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,lt),A.pixelStorei(ie.UNPACK_SKIP_PIXELS,vn),A.pixelStorei(ie.UNPACK_SKIP_ROWS,Fn),A.pixelStorei(ie.UNPACK_SKIP_IMAGES,ii),He===0&&he.generateMipmaps&&ie.generateMipmap(We),A.unbindTexture()},this.initRenderTarget=function(O){ce.get(O).__webglFramebuffer===void 0&&fe.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?fe.setTextureCube(O,0):O.isData3DTexture?fe.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?fe.setTexture2DArray(O,0):fe.setTexture2D(O,0),A.unbindTexture()},this.resetState=function(){x=0,b=0,I=null,A.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Tt=`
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
`,rn=`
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
`;function qh(i){let{D:e,U:t,tex:n}=i,s=new vt;s.setAttribute("position",new Pt(e.gp,3)),s.setAttribute("nn",new Pt(e.gn,4,!0)),s.setAttribute("lv",new Pt(e.gl,1)),s.setIndex(new Pt(e.gi,1));let a=Tt+"in vec4 nn;in float lv;out vec3 vW,vN;out float vL;void main(){vW=position;vN=nn.xyz;vL=lv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",r=Tt+rn+`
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
  vec3 c=alb*(L+lamps(vW));if(vL>-50.)c=through(c,vW,vL);fin(c,vW,1.);}`,o=new ut({glslVersion:Dt,vertexShader:a,fragmentShader:r,uniforms:Object.assign({tCore:{value:n.ground},tMask:{value:n.mask},tRing:{value:n.ring},tFar:{value:n.far},tLit:{value:n.litter},tGrs:{value:n.cover},tRok:{value:n.rock},tSnd:{value:n.sand}},t)}),l=new Qt;for(let m of i.J.ch){let u=new vt;for(let c in s.attributes)u.setAttribute(c,s.attributes[c]);u.setIndex(s.index),u.setDrawRange(m[0],m[1]),u.boundingSphere=new Bn(new pe(m[2],m[3],m[4]),m[5]+1);let _=new ht(u,o);_.matrixAutoUpdate=!1,_.renderOrder=2,l.add(_)}i.scene.add(l);let h=i.depthMat("in vec3 dummy;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}".replace("in vec3 dummy;","")),f=new ht(s,h);return f.frustumCulled=!1,i.shadowFar.add(f),{group:l,mat:o}}function Xh(){let e=new Uint8Array(262144),t=[],n=7,s=()=>(n=n*16807%2147483647)/2147483647;for(let f=0;f<46;f++){let m=s()*6.283,u=2+Math.pow(s(),1.6)*20,_=Math.round(Math.cos(m)*u),c=Math.round(Math.sin(m)*u),R=Math.hypot(_,c)||1;t.push([_,c,s()*6.283,1/Math.pow(R,.72)])}let a=new Float32Array(256*256),r=new Float32Array(256*256),o=new Float32Array(256*256),l=0;for(let f=0;f<256;f++)for(let m=0;m<256;m++){let u=0,_=0,c=0;for(let v of t){let p=(v[0]*m+v[1]*f)/256*6.2831853+v[2],z=Math.cos(p)*v[3];u+=z*v[0],_+=z*v[1],c+=Math.sin(p)*v[3]}let R=f*256+m;a[R]=u,r[R]=_,o[R]=c,l=Math.max(l,Math.abs(u),Math.abs(_))}for(let f=0;f<256*256;f++)e[f*4]=128+a[f]/l*127,e[f*4+1]=128+r[f]/l*127,e[f*4+2]=128+o[f]*18,e[f*4+3]=255;let h=new an(e,256,256);return h.wrapS=h.wrapT=fi,h.minFilter=Sn,h.magFilter=_t,h.generateMipmaps=!0,h.anisotropy=8,h.needsUpdate=!0,h}function Yh(i){let{D:e,U:t}=i,n=Tt+"in vec3 fl;uniform float uCalm;out vec3 vW;out vec3 vF;void main(){vW=position;vF=fl;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",s=Tt+rn+`in vec3 vW;in vec3 vF;uniform float uCalm;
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
  vec3 o=agx(haze(sum/max(al,.02),vW)*uExp);float lum=dot(sum,vec3(.33));oC=vec4(o*al+max(vec3(0.),agx(sun*uExp)*(1.-al))*sat(lum*2.),al);}`,a=(o,l)=>new ut({glslVersion:Dt,vertexShader:n,fragmentShader:s,defines:{STEPS:i.phone?9:16,GROW:i.phone?".62":".34"},side:Rt,transparent:!0,depthWrite:!1,blending:_s,blendSrc:Bi,blendDst:sa,blendEquation:Pn,uniforms:Object.assign({uCalm:{value:o}},t)}),r=new Qt;for(let o of i.J.w){let l=e["w_"+o+"_v"],h=new gi(l,6),f=new vt;f.setAttribute("position",new en(h,3,0)),f.setAttribute("fl",new en(h,3,3)),f.setIndex(new Pt(e["w_"+o+"_i"],1)),f.computeBoundingSphere();let m=new ht(f,a(o==="river"?1:.34));m.renderOrder=20,m.name="water",r.add(m)}return i.poolMat=a(.42),i.scene.add(r),r}var va=["pale0","pale1","slim0","wide0","wood0","wood1","big0","big1","big2","shrub0","shrub1","bare0","banana0","cacao0","royal0","royal1"],kg=i=>/big/.test(i)?[42,170,520,1300]:/royal/.test(i)?[60,240,800]:/shrub/.test(i)?[18,62,190,520]:/bare/.test(i)?[36,150,420,1e3]:/banana|cacao/.test(i)?[30,110,300,800]:[34,140,430,1050],Es=(i,e,t)=>Math.min(Math.max(i,e),t),Gl=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,$h=Tt+`in vec4 p,o,na,t;in vec2 tuv;in uint iI;uniform highp sampler2D tTree;uniform vec4 uD;uniform float uKind,uS;out vec3 vW,vN;out vec4 vT;out vec2 vU;flat out int vL;flat out vec3 vC;flat out vec2 vF;flat out float vK;out float vY;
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
 vK=0.;if(uClr.w>0.&&h>2.){vec3 a=normalize(uCam-uClr.xyz),b=iA.xyz+vec3(0.,h*.62,0.)-uClr.xyz;float e=length(b-a*max(dot(b,a),0.))-r*.75;vK=smoothstep(uClr.w,uClr.w*.62,e);if(vK>=1.)gl_Position=vec4(2.,2.,2.,1.);}}`,Jh=`uniform sampler2D tLeaf;vec4 leaf(int l,vec2 u){return textureGrad(tLeaf,(clamp(u,.004,.996)+vec2(float(l&1),float(l>>1)))*.5,dFdx(u)*.5,dFdy(u)*.5);}
float frond(vec2 u){float n=u.y*46.,f=abs(fract(n+u.x*.9)-.5)*2.,w=fwidth(n);float a=smoothstep(.10,.32,1.-f-u.x*.42);return mix(a,.62-.3*u.x,smoothstep(.5,1.4,w));}`,zg="if(vK>0.&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy)+7.,vec2(.06711056,.00583715))))<vK)discard;if(vF.x!=0.){float d=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))),f=abs(vF.x)/17.;if(vF.x>0.?d<f*2.-1.:d>=f*2.)discard;}",Og=Tt+rn+Jh+`uniform sampler2D tBark;in vec3 vW,vN;in vec4 vT;in vec2 vU;flat in int vL;flat in vec3 vC;flat in vec2 vF;flat in float vK;in float vY;
void main(){${zg}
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
 if(uWet>.5||vW.y<uCamL)c=through(c,vW,max(uCamL,vW.y));fin(c,vW,a);}`,Bg=Tt+Jh+"in vec2 vU;flat in int vL;layout(location=0) out vec4 oC;void main(){if(vL<4&&leaf(vL,vec2(vU.x,1.-vU.y)).a<.42)discard;if(vL==11&&frond(vU)<.4)discard;oC=vec4(1.);}";function Zh(i){let{U:e,tex:t,scene:n}=i,s=i.PJ.m,a=i.PB,r=i.PJ.S,o=i.trees,l=o.n,h=new Float32Array(l*8),f=o.k,m=new Float32Array(l),u=(C,V,M)=>{let k=K=>Math.round(Math.sqrt(Es(K,0,1))*255);return k(C)+k(V)*256+k(M)*65536};for(let C=0;C<l;C++){let V=o.x[C],M=o.z[C],k=o.h[C],K=o.r[C],F=f[C],L=Math.abs(Math.sin(V*12.9898+M*78.233)*43758.5453)%1,te=Ae=>L*Ae%1,ae=Gl(o.c[C*3]/255),J=Gl(o.c[C*3+1]/255),E=Gl(o.c[C*3+2]/255),D=.3*ae+.6*J+.1*E,$=i.isHill(V,M),ne=Es(ae/Math.max(J,.004)*(.84+.34*te(173)),.6,$?1.18:.94),re=Es(E/Math.max(J,.004)*.6,.28,.5),Y=($?.082:.124)*Es(Math.pow(D/.045,.5),.6,1.7)*Math.min(1.4,Math.exp(.95*(te(311)-.55)+.4*(te(911)-.5)));F>=6&&F<=8&&(Y*=.86);let oe=Y*ne,de=Y*re,ue=te(733);!$&&F<9&&(ue<.08?(oe=Y*.92,Y*=1.32,de=Y*.3):ue<.17?(oe=Y*.78,de=Y*.42,Y*=.86):ue<.32&&(oe*=.68,Y*=.7,de*=.68)),h.set([V,i.hAt(V,M)-.06,M,L*6.283,K,k,u(oe,Y,de),L*.996+.001],C*8),m[C]=Math.max(K*1.2,k*.62)}i.treeA=h,i.treeR=m;let _=Math.ceil(l*2/256),c=new Float32Array(256*_*4);c.set(h);let R=new an(c,256,_,Jt,fn);R.needsUpdate=!0;let v=[];for(let C=0;C<l;){let V=o.cell(C),M=C,k=1e9,K=-1e9,F=1e9,L=-1e9,te=1e9,ae=-1e9;for(;M<l&&o.cell(M)===V;M++){let J=M*8,E=m[M];k=Math.min(k,h[J]-E),K=Math.max(K,h[J]+E),F=Math.min(F,h[J+1]),L=Math.max(L,h[J+1]+h[J+5]),te=Math.min(te,h[J+2]-E),ae=Math.max(ae,h[J+2]+E)}v.push({a:C,b:M,x:(k+K)/2,y:(F+L)/2,z:(te+ae)/2,r:Math.hypot(K-k,L-F,ae-te)/2,d:0}),C=M}let p=va.map(C=>{let V=0;for(;s[C+"_"+V];)V++;return V}),z=C=>{let V=C.v,M={},k=a.slice(V[0],V[0]+V[1]*28),K=(te,ae,J,E)=>{let D=new te(k),$=new te(V[1]*J),ne=28/te.BYTES_PER_ELEMENT;for(let re=0;re<V[1];re++)for(let Y=0;Y<J;Y++)$[re*J+Y]=D[re*ne+ae+Y];return new Pt($,J,E)};M.p=K(Int16Array,0,4,!1),M.o=K(Int16Array,4,4,!0),M.na=K(Int8Array,16,4,!0),M.tuv=K(Uint16Array,10,2,!0),M.t=K(Uint8Array,24,4,!1);let F=C.i,L=a.slice(F[0],F[0]+F[1]*F[2]);return{a:M,i:new Pt(F[2]===2?new Uint16Array(L):new Uint32Array(L),1)}},X=va.map((C,V)=>Array.from({length:p[V]},(M,k)=>z(s[C+"_"+k]))),w=new Int32Array(16);for(let C=0;C<l;C++)w[f[C]]++;let U=[2*l+64,l+64,l+64].map((C,V)=>new na(new Uint32Array(C),1,1).setUsage(V===2?fa:Ml)),g=C=>va.map((V,M)=>{let k=s[V+"_0"],K=Object.assign({tTree:{value:R},tLeaf:{value:t.leaf},tBark:{value:t.bark},uS:{value:r},uKind:{value:M>=14?2:0},uD:{value:new dt(k.R,k.H,/pale/.test(V)?.1:0,k.yb||0)}},e),F=C?i.depthMat($h,Bg,K):new ut({glslVersion:Dt,vertexShader:$h,fragmentShader:Og,side:Rt,alphaToCoverage:!0,uniforms:K});return X[M].map((L,te)=>{let ae=Math.max(1,Math.min(w[M]+1,C?1e9:[1400,6e3,1e9,1e9,1e9][te])),J=new Uint32Array(ae),E=new bi;for(let $ in L.a)E.setAttribute($,L.a[$]);E.setIndex(L.i),E.setAttribute("iI",new en(U[C],1,0)),E.instanceCount=0,E.boundingSphere=new Bn(new pe,1e5);let D=new ht(E,F);return D.frustumCulled=!1,D.matrixAutoUpdate=!1,D.renderOrder=1+te*.01,(C===1?i.shadowNear:C===2?i.shadowFar:n).add(D),{b:J,x:D,n:0,cap:ae}})}),T=g(0),d=g(1),S=g(2),P=va.map(kg),B=C=>{for(let V of C)for(let M of V)M.n=0},ee=(C,V,M,k,K)=>{let F=C[V],L=F[M=Math.min(M,F.length-1)];for(;L.n>=L.cap&&M<F.length-1;)L=F[++M];L.n>=L.cap||(L.b[L.n++]=k|K+64<<15)},j=(C,V)=>{let M=0;for(let k of C)for(let K of k)K.x.geometry.instanceCount=K.n,K.x.visible=K.n>0,K.n&&(V.array.set(K.b.subarray(0,K.n),M),K.x.geometry.setAttribute("iI",new en(V,1,M)),M+=K.n);V.clearUpdateRanges(),V.addUpdateRange(0,M),V.needsUpdate=!0};B(S);for(let C=0;C<l;C++)f[C]===9||f[C]===10||i.isHill(h[C*8],h[C*8+2])&&h[C*8+5]<2.6||ee(S,f[C],3,C,0);j(S,U[2]);let H=new pe(1e9,0,0),y=new bn,x=new zi,b=new mt,I=0,N=0,q=!0,W=C=>h[C*8+5]<1.7;return{show(C){q=C,H.x=1e9;for(let V of S)for(let M of V)M.x.visible=C&&M.n>0},stats:()=>T.map((C,V)=>va[V]+":"+C.map(M=>M.n).join("/")).join(" "),update(C,V){let M=C.position,k=Es((M.y-i.hAt(M.x,M.z))*.025,.4,4);if(!V&&M.distanceTo(H)<k&&Math.abs(C.quaternion.dot(y))>.9994&&C.fov===I&&C.aspect===N)return!1;H.copy(M),y.copy(C.quaternion),I=C.fov,N=C.aspect,b.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),x.setFromProjectionMatrix(b);let K=x.planes.slice(0,4).map(L=>[L.normal.x,L.normal.y,L.normal.z,L.constant]),F=Math.tan(C.fov*Math.PI/360)/Math.tan(27*Math.PI/180)/i.quality;B(T);for(let L of v)L.d=(L.x-M.x)**2+(L.y-M.y)**2+(L.z-M.z)**2;v.sort((L,te)=>L.d-te.d);for(let L of v){let te=1;for(let ae of K){let J=ae[0]*L.x+ae[1]*L.y+ae[2]*L.z+ae[3],E=L.r+k+Math.sqrt(L.d)*.075;if(J<-E){te=-1;break}J<E&&(te=0)}if(!(te<0))for(let ae=L.a;ae<L.b;ae++){let J=ae*8,E=h[J],D=h[J+5],$=h[J+1]+D*.5,ne=h[J+2];if(!te){let me=!0,ie=-m[ae]-k-Math.sqrt((E-M.x)**2+($-M.y)**2+(ne-M.z)**2)*.075;for(let Ie of K)if(Ie[0]*E+Ie[1]*$+Ie[2]*ne+Ie[3]<ie){me=!1;break}if(!me)continue}if(!q&&!W(ae)&&!i.isHill(E,ne))continue;let re=f[ae],Y=P[re],oe=Math.sqrt((E-M.x)**2+($-M.y)**2+(ne-M.z)**2)*F*(.9+.2*h[J+7]);if(oe>2600)continue;let de=0,ue=Math.min(Y.length,p[re]-1);for(;de<ue&&oe>Y[de]*(de<2?1.04:1.012);)de++;let Ae=de<2?.04:.012;if(de<ue&&oe>Y[de]*(1-Ae)){let me=Es(Math.round((oe/Y[de]-1+Ae)/(2*Ae)*17),1,16);ee(T,re,de,ae,me),ee(T,re,de+1,ae,-me)}else ee(T,re,de,ae,0)}}return j(T,U[0]),!0},shadow(C,V,M,k){B(d);let K=k<40?1:k<110?2:3;for(let F of v){let L=F.x-C.x,te=F.y-C.y,ae=F.z-C.z;if(!(Math.abs(L*V.x+te*V.y+ae*V.z)>k+F.r||Math.abs(L*M.x+te*M.y+ae*M.z)>k+F.r))for(let J=F.a;J<F.b;J++){let E=J*8,D=h[E]-C.x,$=h[E+1]+h[E+5]*.5-C.y,ne=h[E+2]-C.z,re=k+m[J];if(!q&&!W(J))continue;let Y=i.U.uClr.value;Y.w>0&&h[E+5]>2&&Math.hypot(h[E]-Y.x,h[E+2]-Y.z)<Y.w+m[J]*.7||Math.abs(D*V.x+$*V.y+ne*V.z)>re||Math.abs(D*M.x+$*M.y+ne*M.z)>re||ee(d,f[J],K,J,0)}}j(d,U[1])}}}var Q={plaster:0,tile:1,thatch:2,wood:3,stone:4,canvas:5,metal:6,bamboo:7,pool:8,dark:9,lamp:10,flat:11,rope:12,glass:13},Cs=class{constructor(){this.v=[],this.i=[],this.k=[],this.ghost=!1,this.n=0,this.o=[0,0,0],this.c=1,this.s=0}at(e,t,n,s=0){let a=s*Math.PI/180;return this.o=[e,t,n],this.c=Math.cos(a),this.s=Math.sin(a),this}p(e,t,n){return[this.o[0]+e*this.c-n*this.s,this.o[1]+t,this.o[2]+e*this.s+n*this.c]}poly(e,t,n,s,a){let r=e.map(w=>this.p(w[0],w[1],w[2])),o=r[0],l=r[1],h=r[2],f=(l[1]-o[1])*(h[2]-o[2])-(l[2]-o[2])*(h[1]-o[1]),m=(l[2]-o[2])*(h[0]-o[0])-(l[0]-o[0])*(h[2]-o[2]),u=(l[0]-o[0])*(h[1]-o[1])-(l[1]-o[1])*(h[0]-o[0]),_=Math.hypot(f,m,u)||1;f/=_,m/=_,u/=_;let c=e[1].map((w,U)=>w-e[0][U]),R=Math.hypot(...c)||1,v=c.map(w=>w/R),p=[0,0,0];{let w=e[0],U=e[1],g=e[2];p[0]=(U[1]-w[1])*(g[2]-w[2])-(U[2]-w[2])*(g[1]-w[1]),p[1]=(U[2]-w[2])*(g[0]-w[0])-(U[0]-w[0])*(g[2]-w[2]),p[2]=(U[0]-w[0])*(g[1]-w[1])-(U[1]-w[1])*(g[0]-w[0]);let T=Math.hypot(...p)||1;p.forEach((d,S)=>p[S]=d/T)}let z=[p[1]*v[2]-p[2]*v[1],p[2]*v[0]-p[0]*v[2],p[0]*v[1]-p[1]*v[0]],X=this.n;r.forEach((w,U)=>{let g=[e[U][0]-e[0][0],e[U][1]-e[0][1],e[U][2]-e[0][2]],T=s?s[U]:[g[0]*v[0]+g[1]*v[1]+g[2]*v[2],g[0]*z[0]+g[1]*z[1]+g[2]*z[2]],d=a?a[U]:null;d&&(d=[d[0]*this.c-d[2]*this.s,d[1],d[0]*this.s+d[2]*this.c]),this.v.push(w[0],w[1],w[2],d?d[0]:f,d?d[1]:m,d?d[2]:u,T[0],T[1],n[0],n[1],n[2],t),this.n++});for(let w=1;w<e.length-1;w++)this.i.push(X,X+w,X+w+1),!this.ghost&&t!==Q.rope&&t!==Q.lamp&&this.k.push(r[0][0],r[0][1],r[0][2],r[w][0],r[w][1],r[w][2],r[w+1][0],r[w+1][1],r[w+1][2]);return this}rail(e,t,n){let s=this.p(...e),a=this.p(...t);return this.k.push(...s,...a,a[0],a[1]+n,a[2],...s,a[0],a[1]+n,a[2],s[0],s[1]+n,s[2]),this}box(e,t,n,s,a,r,o,l,h=""){let f=e-s/2,m=e+s/2,u=n-r/2,_=n+r/2,c=t+a;return h.includes("s")||this.poly([[f,t,_],[m,t,_],[m,c,_],[f,c,_]],o,l),h.includes("n")||this.poly([[m,t,u],[f,t,u],[f,c,u],[m,c,u]],o,l),h.includes("e")||this.poly([[m,t,_],[m,t,u],[m,c,u],[m,c,_]],o,l),h.includes("w")||this.poly([[f,t,u],[f,t,_],[f,c,_],[f,c,u]],o,l),h.includes("t")||this.poly([[f,c,_],[m,c,_],[m,c,u],[f,c,u]],o,l),!h.includes("b")&&t>.05&&this.poly([[f,t,u],[m,t,u],[m,t,_],[f,t,_]],o,l),this}bar(e,t,n,s,a,r=6,o=n){let l=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],h=Math.hypot(...l)||1;l.forEach((c,R)=>l[R]=c/h);let f=Math.abs(l[1])>.9?[1,0,0]:[0,1,0],m=[l[1]*f[2]-l[2]*f[1],l[2]*f[0]-l[0]*f[2],l[0]*f[1]-l[1]*f[0]],u=Math.hypot(...m);m=m.map(c=>c/u);let _=[m[1]*l[2]-m[2]*l[1],m[2]*l[0]-m[0]*l[2],m[0]*l[1]-m[1]*l[0]];for(let c=0;c<r;c++){let R=c/r*6.2832,v=(c+1)/r*6.2832,p=(X,w,U)=>[w[0]+(m[0]*Math.cos(X)+_[0]*Math.sin(X))*U,w[1]+(m[1]*Math.cos(X)+_[1]*Math.sin(X))*U,w[2]+(m[2]*Math.cos(X)+_[2]*Math.sin(X))*U],z=X=>[m[0]*Math.cos(X)+_[0]*Math.sin(X),m[1]*Math.cos(X)+_[1]*Math.sin(X),m[2]*Math.cos(X)+_[2]*Math.sin(X)];this.poly([p(v,e,n),p(R,e,n),p(R,t,o),p(v,t,o)],s,a,[[v*n,0],[R*n,0],[R*n,h],[v*n,h]],[z(v),z(R),z(R),z(v)])}return this}post(e,t,n,s,a,r,o,l=7,h=a){return this.bar([e,n,t],[e,s,t],a,r,o,l,h)}hip(e,t,n,s,a,r,o,l){let h=e/2+a,f=t/2+a,m=e>=t,u=Math.max(m?h-f*.92:f-h*.92,.05),_=m?[-u,n+s,0]:[0,n+s,-u],c=m?[u,n+s,0]:[0,n+s,u],R=n-a*s/(Math.min(e,t)/2+a)*.6,v=[-h,R,f],p=[h,R,f],z=[h,R,-f],X=[-h,R,-f];return m?(this.poly([v,p,c,_],r,o),this.poly([z,X,_,c],r,o),this.poly([p,z,c],r,o),this.poly([X,v,_],r,o)):(this.poly([v,p,c],r,o),this.poly([z,X,_],r,o),this.poly([p,z,_,c],r,o),this.poly([X,v,c,_],r,o)),l&&this.poly([X,z,p,v].map(w=>[w[0],w[1]+.02,w[2]]),Q.wood,l),this.fascia([v,p,z,X],r===Q.thatch?.34:.12,r,o),this}gable(e,t,n,s,a,r,o,l,h){let f=e/2+a*.7,m=t/2+a,u=n-a*s/(t/2)*.8;if(!(e>=t)){let R=[this.c,this.s],v=this.c,p=this.s;return this.c=-p,this.s=v,this.gable(t,e,n,s,a,r,o,l,h),this.c=R[0],this.s=R[1],this}if(this.poly([[-f,u,m],[f,u,m],[f,n+s,0],[-f,n+s,0]],r,o),this.poly([[f,u,-m],[-f,u,-m],[-f,n+s,0],[f,n+s,0]],r,o),l&&(this.poly([[-f,n+s-.1,0],[f,n+s-.1,0],[f,u-.1,m],[-f,u-.1,m]],Q.wood,l),this.poly([[f,n+s-.1,0],[-f,n+s-.1,0],[-f,u-.1,-m],[f,u-.1,-m]],Q.wood,l)),h)for(let R of[1,-1]){let v=e/2*R;this.poly(R>0?[[v,n,t/2],[v,n,-t/2],[v,n+s*.94,0]]:[[v,n,-t/2],[v,n,t/2],[v,n+s*.94,0]],Q.plaster,h)}let c=r===Q.thatch?.32:.12;for(let R of[1,-1])this.poly(R>0?[[-f,u-c,m],[f,u-c,m],[f,u,m],[-f,u,m]]:[[f,u-c,-m],[-f,u-c,-m],[-f,u,-m],[f,u,-m]],r,o.map(v=>v*.8));for(let R of[1,-1])for(let v of[1,-1]){let p=f*R,z=[[p,u-c,m*v],[p,n+s-c,0],[p,n+s,0],[p,u,m*v]];this.poly(R*v>0?z:z.reverse(),r,o.map(X=>X*.8))}return this}fascia(e,t,n,s){for(let a=0;a<e.length;a++){let r=e[a],o=e[(a+1)%e.length];this.poly([[r[0],r[1]-t,r[2]],[o[0],o[1]-t,o[2]],o,r],n,s.map(l=>l*.8))}}cone(e,t,n,s,a,r=20,o=0,l=0,h=0,f=6.2832,m=.1){let u=[[e,t],[e*.62,t+n*(.38-m*.5)],[e*.28,t+n*(.72-m*.3)],[.02,t+n]];for(let _=0;_<r;_++){let c=h+(f-h)*_/r,R=h+(f-h)*(_+1)/r;for(let w=0;w<3;w++){let U=(B,ee)=>[o+Math.cos(B)*ee[0],ee[1],l+Math.sin(B)*ee[0]],g=Math.hypot(u[w][0]-u[w+1][0],u[w+1][1]-u[w][1]),T=(u[w][0]-u[w+1][0])/g,d=(u[w+1][1]-u[w][1])/g,S=B=>[Math.cos(B)*d,T,Math.sin(B)*d],P=w*e*.45;this.poly([U(R,u[w]),U(c,u[w]),U(c,u[w+1]),U(R,u[w+1])],s,a,[[R*e,P],[c*e,P],[c*e,P+g],[R*e,P+g]],[S(R),S(c),S(c),S(R)])}let v=w=>[o+Math.cos(w)*e,t,l+Math.sin(w)*e],p=s===Q.thatch?.3:.1,z=v(c),X=v(R);this.poly([[X[0],t-p,X[2]],[z[0],t-p,z[2]],z,X],s,a.map(w=>w*.75))}return this}disc(e,t,n,s,a=20,r=0,o=0){let l=[];for(let h=0;h<a;h++){let f=-h/a*6.2832;l.push([r+Math.cos(f)*e,t,o+Math.sin(f)*e])}return this.poly(l,n,s)}};var xa={luz:[[[-560,11],[-503,-9],[-354,-34],[-215,-60],[-109,-76],[-16,-17],[61,38],[141,241],[162,292],[213,419],[278,634]]],canal:[[[-86.5,-367],[-81.5,-354],[-75.5,-348.5],[-69,-341],[-58,-332],[-52,-323]],[[-68,-398],[-61.5,-385],[-52,-370],[-46,-359.5],[-40,-350],[-33,-338],[-23,-322]],[[-12.5,-234],[-7,-224],[-1.3,-210],[3.8,-196],[8.8,-184],[11.3,-178]],[[152,85.5],[158,102],[162,120],[165.5,136.5],[169,151],[172,167],[173.3,178]],[[77,500.5],[77.6,553.5],[83,595],[90,618]]],zanja:[[[-205,297],[-234,291],[-242,283],[-260,253.5],[-284,226],[-309,197]],[[-255,277],[-263,291],[-268.5,316],[-274,344],[-281,372],[-304,457],[-299,512],[-410,516],[-486,520]]]},jh={luz:[1,.78,.1],canal:[.12,.42,1],zanja:[.45,.78,1]};var we={ochre:[.6,.4,.17],white:[.8,.77,.7],cream:[.74,.66,.5],stone:[.5,.44,.34],rough:[.56,.42,.31],tile:[.56,.215,.115],tile2:[.62,.27,.15],thatch:[.255,.225,.185],straw:[.34,.25,.135],wood:[.3,.175,.085],dark:[.11,.075,.045],red:[.52,.025,.03],redm:[.5,.03,.022],canvas:[.74,.49,.16],pale:[.74,.66,.52],metal:[.42,.44,.45],white2:[.84,.81,.74],bamboo:[.52,.4,.19],plank:[.42,.31,.2],grey:[.4,.4,.39],pink:[.62,.5,.43],door:[.3,.1,.05],coping:[.72,.63,.48],lounge:[.5,.52,.53]},on=(i,e)=>i.map(t=>t*e);function Kh(i){let e=i.site,t=i.hAt,n=[],s=(y=>()=>(y=y*16807%2147483647)/2147483647)(4711),a={},r=(y,x)=>{let b=Math.floor((y+560)/150)+"_"+Math.floor((x+640)/150);return a[b]||(a[b]=new Cs)},o=(y,x,b,I=1,N=7)=>n.push([y,x,b,I,N]);i.solids=[];let l=y=>{let x=-1e9;for(let[b,I]of[[0,0],[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let N=Math.cos(y.r*Math.PI/180),q=Math.sin(y.r*Math.PI/180);x=Math.max(x,t(y.x+b*y.w*N-I*y.d*q,y.z+b*y.w*q+I*y.d*N))}return x},h=(y,x,b,I,N,q,W,C,V)=>{let M=Math.cos(I),k=Math.sin(I),K=(L,te,ae)=>[x+L*M-ae*k,W+te,b+L*k+ae*M];y.poly([K(-N/2,0,.03),K(N/2,0,.03),K(N/2,q,.03),K(-N/2,q,.03)],C,V);let F=.08;for(let[L,te,ae,J]of[[-N/2-F,0,-N/2,q],[N/2,0,N/2+F,q],[-N/2-F,q,N/2+F,q+F]])y.poly([K(L,te,.06),K(ae,te,.06),K(ae,J,.06),K(L,J,.06)],Q.wood,we.wood);if(C===Q.glass){for(let[L,te,ae,J]of[[-.03,0,.03,q],[-N/2,q*.62-.025,N/2,q*.62+.025]])y.poly([K(L,te,.05),K(ae,te,.05),K(ae,J,.05),K(L,J,.05)],Q.wood,we.wood);y.box(...(()=>{let L=K(0,-.1,.1);return[L[0],L[1],L[2]]})(),Math.abs(M)*(N+.3)+Math.abs(k)*.2,.1,Math.abs(k)*(N+.3)+Math.abs(M)*.2,Q.stone,we.coping)}else if(C===Q.wood)for(let L of[.34,.66])y.poly([K(-N/2+.1,q*L-.32,.045),K(N/2-.1,q*L-.32,.045),K(N/2-.1,q*L+.22,.045),K(-N/2+.1,q*L+.22,.045)],Q.wood,V.map(te=>te*.72))},f=(y,x,b,I)=>{let N=x.d/I;for(let q=0;q<I;q++){let W=(q+.5)*N-x.d/2;h(y,-x.w/2,W,Math.PI/2,Math.min(N*.62,2.6),1.25,b+1.05,Q.dark,[.045,.038,.032]),y.box(-x.w/2-.22,b+.97,W,.5,.08,Math.min(N*.62,2.6)+.3,Q.wood,we.wood)}},m=(y,x,b,I,N,q=1,W=3.2)=>{let C=b%2?x.d:x.w,V=b%2?x.w/2:x.d/2,M=Math.max(1,Math.floor((C-1)/W));for(let k=0;k<M;k++){let K=(k+.5)/M*C-C/2,F=b*Math.PI/2,L=b===0?K:b===2?-K:b===1?-V:V,te=b===0?V:b===2?-V:b===1?K:-K,ae=q&&k%2===0;h(y,L,te,F,ae?.95:1.1,ae?2.05:1.05,I+(ae?.02:.95),ae?Q.wood:Q.glass,ae?we.door:[.05,.07,.08])}},u=(y,x,b,I,N,q=4)=>{y.box(x,b+.7,I,.95,.05,.95,Q.wood,we.plank),y.post(x,I,b,b+.7,.05,Q.wood,we.dark,4);for(let W=0;W<q;W++){let C=W/q*6.2832+.4,V=x+Math.cos(C)*.85,M=I+Math.sin(C)*.85;y.box(V,b+.42,M,.44,.05,.44,Q.wood,we.wood,"b");let k=Math.cos(C),K=Math.sin(C);for(let ae of[-.18,.18])for(let J of[-.18,.18])y.box(V+ae,b,M+J,.045,.42,.045,Q.wood,we.dark,"t");let F=V+k*.2,L=M+K*.2,te=[[F-K*.2,b+.5,L+k*.2],[F+K*.2,b+.5,L-k*.2],[F+K*.2+k*.07,b+.95,L-k*.2+K*.07],[F-K*.2+k*.07,b+.95,L+k*.2+K*.07]];y.poly(te,Q.wood,we.wood)}N&&_(y,x,b,I)},_=(y,x,b,I,N=1.55,q=we.red)=>{y.post(x,I,b,b+2.55,.03,Q.metal,we.white2,5),y.cone(N,b+2.15,.55,Q.canvas,q,8,x,I,.39,.39+6.2832,-.2)},c=(y,x,b,I,N)=>{let q=Math.cos(N),W=Math.sin(N),C=(V,M,k)=>[x+V*q-k*W,b+M,I+V*W+k*q];y.poly([C(-.32,.34,.95),C(.32,.34,.95),C(.32,.34,-.25),C(-.32,.34,-.25)],Q.canvas,we.lounge),y.poly([C(-.32,.34,-.25),C(.32,.34,-.25),C(.32,.86,-.85),C(-.32,.86,-.85)],Q.canvas,we.lounge),y.poly([C(.32,.33,-.25),C(-.32,.33,-.25),C(-.32,.85,-.85),C(.32,.85,-.85)],Q.canvas,we.lounge);for(let V of[-.28,.28])for(let M of[-.3,.85]){let k=C(V,0,M),K=C(V,.34,M);y.bar(k,K,.02,Q.metal,we.white2,4)}},R=(y,x,b,I,N,q=.5)=>{let W=null;for(let C=0;C<=N;C++){let V=C/N,M=x[0]+(b[0]-x[0])*V,k=x[2]+(b[2]-x[2])*V,K=x[1]+(b[1]-x[1])*V-I*4*V*(1-V),F=[M,K,k];if(W&&y.bar(W,F,.008,Q.rope,[.05,.05,.05],3),C&&C<N&&y.box(M,K-.09,k,.06,.08,.06,Q.lamp,[1,.72,.36]),C%4===2){let L=y.p(M,K,k);o(L[0],L[1],L[2],q,6)}W=F}},v={tile(y,x,b){let N=x.h,q=x.priv?we.cream:x.id[0]==="q"?we.white:x.id.startsWith("fb")?we.ochre:x.id.startsWith("banos")||x.id.startsWith("camp")?we.pink:we.white,W=x.stor||1,C=N+(W-1)*2.7;y.box(0,b-.9,0,x.w+.5,.9+.18,x.d+.5,Q.stone,we.stone);let V=x.w>=x.d;if(x.open){let M=Math.max(2,Math.round(x.w/4)),k=Math.max(2,Math.round(x.d/4));for(let K=0;K<=M;K++)for(let F=0;F<=k;F++)if(K===0||F===0||K===M||F===k){let L=(K/M-.5)*(x.w-.5),te=(F/k-.5)*(x.d-.5);y.post(L,te,b+.18,b+C,.19,Q.stone,we.pale,8),y.box(L,b+C-.42,te,.62,.42,.62,Q.stone,we.coping)}if(y.hip(x.w,x.d,b+C,x.rise||Math.min(x.w,x.d)*.3,.9,Q.tile,we.tile,we.wood),x.w>7)for(let K=-Math.floor((x.w-3)/5.2);K<=Math.floor((x.w-3)/5.2);K++)for(let F=-Math.floor((x.d-3)/5.2);F<=Math.floor((x.d-3)/5.2);F++)u(y,K*2.6,b+.18,F*2.6);p(y,0,b+C,0,1.2,11)}else{let M=x.porch?1.9:0;y.box(0,b+.18,-M/2,x.w,C,x.d-M,x.clad?Q.stone:Q.plaster,x.clad?we.stone:q,"tb"),y.box(0,b+.18,-M/2,x.w+.06,.55,x.d-M+.06,Q.stone,x.id.startsWith("fb")||x.id[0]==="q"?we.rough:we.stone,"tb");for(let k=0;k<W;k++){let K=M?{w:x.w,d:x.d-M}:x,F=y;if(M){let L=y.o.slice(),te=y.p(0,0,-M/2);y.o=[te[0],L[1],te[2]],m(y,K,0,b+.18+k*2.7,2.7),m(y,K,2,b+.18+k*2.7,2.7,0,3.6),m(y,K,1,b+.18+k*2.7,2.7,0,4),m(y,K,3,b+.18+k*2.7,2.7,0,4),y.o=L}else for(let L=0;L<4;L++)x.counter&&L===1?f(y,x,b+.18,5):m(y,x,L,b+.18+k*2.7,2.7,L===0||L===2?1:0,3.4)}if(W>1){y.box(0,b+.18+2.75,x.d/2+.55,x.w,.12,1.2,Q.wood,we.wood),y.box(0,b+.18+3.75,x.d/2+1.1,x.w,.07,.07,Q.wood,we.wood);for(let k=0;k<=x.w/2.6;k++)y.post(-x.w/2+k*2.6,x.d/2+1.1,b,b+.18+C,.07,Q.wood,we.wood,5)}if(M)for(let k=0;k<=Math.round(x.w/3);k++)y.post(-x.w/2+.2+k*(x.w-.4)/Math.round(x.w/3),x.d/2-.2,b+.18,b+.18+C,.1,Q.wood,we.wood,6);!x.rise&&(x.w>14||x.d>14)?y.hip(x.w,x.d,b+.18+C,Math.min(x.w,x.d)*.27,.75,Q.tile,s()<.5?we.tile:we.tile2,we.wood):y.gable(x.w,x.d,b+.18+C,x.rise||Math.min(x.w,x.d)*.26,.7,Q.tile,s()<.5?we.tile:we.tile2,we.wood,q),p(y,0,b+2.5,x.d/2+1,.8,8),x.w>12&&p(y,x.w/2-1,b+2.5,-x.d/2-1,.6,7)}z(x,!x.open)},thatch(y,x,b){let I=x.bamboo?.42:.16;if(y.box(0,b-1.2,0,x.w+(x.floor?5:.5),1.2+I,x.d+(x.floor?4:.5),x.floor?Q.stone:Q.stone,we.stone),x.bamboo){let W=x.stor||1,C=W>1?2.18:2.05,V=C*W,M=x.d>x.w,k=x.w-2.4,K=x.d-.6,F=x.bal||[1,-1];y.box(0,b+I,0,k,V,K,Q.plaster,we.ochre,"tb");for(let L of[1,-1]){let te=y.c,ae=y.s,J={w:K,d:k};L>0?(y.c=-ae,y.s=te):(y.c=ae,y.s=-te);for(let E=0;E<W;E++)m(y,J,0,b+I+E*C,C,F.includes(L)?1:0,2.9);if(F.includes(L)){if(W>1){y.box(0,b+I+C,k/2+.6,K,.14,1.25,Q.wood,we.wood);for(let E=0;E<4;E++)y.bar([-K/2,b+I+C+.35+E*.22,k/2+1.18],[K/2,b+I+C+.35+E*.22,k/2+1.18],.035,Q.bamboo,we.bamboo,4)}for(let E=0;E<=Math.round(K/2.6);E++)y.post(-K/2+E*K/Math.round(K/2.6),k/2+1.18,b+.1,b+I+V,.085,Q.wood,we.wood,6)}y.c=te,y.s=ae}y.hip(x.w-.6,x.d,b+I+V-.05,(x.ridge||9)-I-V,.9,Q.thatch,we.thatch,we.wood),p(y,x.w/2+.4,b+2.6,0,.7,8),p(y,-x.w/2-.4,b+2.6,0,.7,8),z(x,!0);return}let N=Math.max(1,Math.round(x.w/4.2)),q=Math.max(1,Math.round(x.d/4.2));for(let W=0;W<=N;W++)for(let C=0;C<=q;C++)(W===0||C===0||W===N||C===q)&&y.post((W/N-.5)*(x.w-.6),(C/q-.5)*(x.d-.6),b+I,b+I+x.h+.3,.13,Q.wood,we.wood,7,.1);if(y.hip(x.w,x.d,b+I+x.h,Math.min(x.w,x.d)*.52,1.1,Q.thatch,x.id==="pozaazul"?we.straw:we.thatch,we.wood),x.w>9)for(let W=-2;W<=2;W++)for(let C=-1;C<=1;C++)Math.abs(W*3.6)<x.w/2-1&&Math.abs(C*3.2)<x.d/2-1&&!(x.amate&&W===0&&C===0)&&u(y,W*3.6,b+I,C*3.2);x.w<6&&y.box(0,b+I,0,x.w*.7,1.1,x.d*.5,Q.wood,we.wood),x.w>9?(R(y,[-x.w/2,b+3.1,-x.d/2],[x.w/2,b+3.1,x.d/2],.3,20,.55),R(y,[-x.w/2,b+3.1,x.d/2],[x.w/2,b+3.1,-x.d/2],.3,20,.55)):p(y,0,b+2.7,0,.8,7)},palapa(y,x,b){let I=x.w/2,N=.22;y.disc(I+.6,b+N,Q.stone,we.stone,24);for(let W=0;W<24;W++){let C=W/24*6.2832,V=(W+1)/24*6.2832,M=(k,K)=>[Math.cos(k)*(I+.6),K,Math.sin(k)*(I+.6)];y.poly([M(V,b-.8),M(C,b-.8),M(C,b+N),M(V,b+N)],Q.stone,we.stone)}let q=Math.max(6,Math.round(I*1.6));for(let W=0;W<q;W++){let C=W/q*6.2832;y.post(Math.cos(C)*(I-.7),Math.sin(C)*(I-.7),b+N,b+N+x.h+.3,.12,Q.wood,we.wood,7)}if(x.rooms){let W=I-1.6;for(let C=0;C<20;C++){let V=C/20*6.2832,M=(C+1)/20*6.2832,k=(K,F)=>[Math.cos(K)*W,F,Math.sin(K)*W];y.poly([k(M,b+N),k(V,b+N),k(V,b+N+2.5),k(M,b+N+2.5)],C%5===0?Q.dark:Q.plaster,C%5===0?[.04,.035,.03]:we.pink)}z(x,!0)}else if(I>6)for(let W=0;W<7;W++){let C=W/7*6.2832;u(y,Math.cos(C)*I*.52,b+N,Math.sin(C)*I*.52)}if(x.steps)for(let W=1;W<x.steps;W++){let C=I+.6+W*.42,V=b+N-W*.15,M=(k,K)=>[Math.cos(k)*C,K,Math.sin(k)*C];y.disc(C,V,Q.stone,we.stone,24);for(let k=0;k<24;k++){let K=k/24*6.2832,F=(k+1)/24*6.2832;y.poly([M(F,V-.3),M(K,V-.3),M(K,V),M(F,V)],Q.stone,we.stone)}}y.cone(I+.7,b+N+x.h-.15,x.tip||I*(I<5?1.35:.78),Q.thatch,we.thatch,x.hex?6:26,0,0,0,6.2832,.22),p(y,0,b+2.6,0,1,I+3)},flat(y,x,b){y.box(0,b-.6,0,x.w,.6+x.h,x.d,Q.plaster,x.priv?we.cream:we.white,"b"),y.box(0,b+x.h,0,x.w+.5,.22,x.d+.5,Q.flat,x.id==="staff9"?[.15,.19,.16]:we.white2),x.counter&&f(y,x,b,3);for(let I=0;I<4;I++)x.counter&&I===1||m(y,x,I,b,2.7,I===0?1:0,4);z(x,!0),p(y,-x.w/2-.6,b+2.6,0,.8,8)},tent(y,x,b){for(let I of[-1,1]){let N=I*x.d/4,q=x.w/2+.6,W=x.d/4+.4,C=b+4.9,V=b+2.7,M=[-q,V,N+W],k=[q,V,N+W],K=[q,V,N-W],F=[-q,V,N-W],L=[0,C,N];for(let te of[[M,k,L],[k,K,L],[K,F,L],[F,M,L]])y.poly(te,Q.canvas,we.white2),y.poly(te.slice().reverse(),Q.canvas,we.white2);for(let te of[M,k,K,F])y.post(te[0]*.97,te[2],b,V,.05,Q.metal,we.metal,5)}for(let I of[-1,1])y.box(I*(x.w/2-.6),b,0,.8,1.05,x.d*.8,Q.wood,we.plank);for(let I of[-3,0,3])u(y,0,b,I);for(let I of[-4,-1.5,1.5,4])p(y,0,b+2.5,I,.9,7);for(let I of[-4,-2,0,2,4])for(let N of[-1.6,1.6])y.box(N,b+2.2,I,.26,.34,.26,Q.lamp,[1,.55,.2])},bell(y,x,b){let I=x.w/2;y.box(1.6,b-.5,0,x.w+4.2,.74,x.d+1.4,Q.wood,we.plank),b+=.24;let N=12;y.cone(I,b+.75,2.15,Q.canvas,we.canvas,N,-1.2,0,0,6.2832,.34);for(let C=0;C<N;C++){let V=C/N*6.2832,M=(C+1)/N*6.2832,k=(K,F,L)=>[-1.2+Math.cos(K)*L,F,Math.sin(K)*L];y.poly([k(M,b,I*.97),k(V,b,I*.97),k(V,b+.77,I),k(M,b+.77,I)],C===0||C===N-1?Q.dark:Q.canvas,C===0||C===N-1?[.1,.07,.04]:we.canvas)}let q=I+1.1;for(let C=0;C<7;C++){let V=-1.9+C*.54,M=(K,F)=>[q+Math.cos(K)*1.35,F,Math.sin(K)*1.6],k=[M(V+.54,b),M(V,b),M(V,b+1.95),M(V+.54,b+1.95)];y.poly(k,Q.wood,we.pink),y.poly(k.slice().reverse(),Q.wood,we.pink)}for(let C of[-1.4,1.4])for(let V of[-1.7,1.7])y.post(q+C,V,b,b+(C<0?2.35:2.85),.05,Q.metal,we.dark,4);let W=[[q-1.8,b+2.3,2.1],[q+1.8,b+2.9,2.1],[q+1.8,b+2.9,-2.1],[q-1.8,b+2.3,-2.1]];y.poly(W,Q.wood,we.wood),y.poly(W.slice().reverse(),Q.wood,we.wood),p(y,-1.2,b+1.4,0,.75,6,.2)},fan(y,x,b){let I=x.w/2,N=18,q=.16,W=[];for(let C=0;C<=N;C++){let V=-Math.PI/2+C/N*Math.PI;W.push(V)}for(let C=0;C<N;C++){let V=W[C],M=W[C+1];y.poly([[0,b+q,0],[Math.cos(M)*I,b+q,Math.sin(M)*I],[Math.cos(V)*I,b+q,Math.sin(V)*I]],Q.stone,we.pale);let k=b+3.5,K=b+8.2,F=[0,K,0],L=[Math.cos(V)*(I+1.2),k,Math.sin(V)*(I+1.2)],te=[Math.cos(M)*(I+1.2),k,Math.sin(M)*(I+1.2)];if(y.poly([F,te,L],Q.metal,on(we.redm,C%2?1:.93)),y.poly([[0,K-.15,0],[L[0],L[1]-.15,L[2]],[te[0],te[1]-.15,te[2]]],Q.wood,we.dark),y.poly([[te[0],k-.18,te[2]],[L[0],k-.18,L[2]],L,te],Q.metal,on(we.redm,.8)),C%2===0){let ae=(V+M)/2,J=Math.cos(ae)*(I-.8),E=Math.sin(ae)*(I-.8);y.post(J,E,b+q,b+3.3,.26,Q.stone,we.pale,9),y.box(J,b+2.9,E,.86,.6,.86,Q.stone,we.coping)}}{let C=I+.2,V=M=>[[-.12,b,C],[-.12,b,-C],[-.12,b+3.3,-C],[-.12,b+7.9,0],[-.12,b+3.3,C]];y.poly(V().reverse(),Q.plaster,we.cream),y.poly(V().map(M=>[M[0]-.3,M[1],M[2]]),Q.plaster,we.cream),y.box(-3.4,b,0,6.2,3.1,x.d*.55,Q.plaster,we.cream),y.box(-3.4,b+3.1,0,6.8,.25,x.d*.58,Q.flat,we.white2)}for(let C=0;C<14;C++){let V=-1.25+C%7*.42,M=I*(C<7?.42:.68);u(y,Math.cos(V)*M,b+q,Math.sin(V)*M)}for(let C of[-1,-.35,.35,1])p(y,Math.cos(C)*I*.6,b+3,Math.sin(C)*I*.6,1.1,10)},green(y,x,b){let N=x.w/2,q=[.3,.36,.3];for(let W=0;W<7;W++){let C=W/7*Math.PI,V=(W+1)/7*Math.PI,M=(K,F)=>[-Math.cos(K)*N,b+Math.sin(K)*x.h,F],k=[M(C,x.d/2),M(V,x.d/2),M(V,-x.d/2),M(C,-x.d/2)];y.poly(k,Q.canvas,q),y.poly(k.slice().reverse(),Q.canvas,q)}for(let W of[-N*.5,0,N*.5])for(let C=-x.d/2+1;C<x.d/2-1;C+=1.1)y.box(W,b,C,.9,.55,.8,Q.wood,we.plank),y.box(W,b+.55,C,.7,.35,.6,Q.canvas,[.1,.2,.05])},walk(y,x,b){let I=Math.round(x.w/3);for(let N=0;N<=I;N++)for(let q of[-1,1]){let W=-x.w/2+N*x.w/I,C=y.p(W,0,q*(x.d/2-.1));y.post(W,q*(x.d/2-.1),t(C[0],C[2]),b+x.h,.07,Q.wood,we.wood,5)}y.gable(x.w,x.d,b+x.h,.7,.35,Q.thatch,we.straw,we.wood);for(let N=0;N<I;N+=2)p(y,-x.w/2+(N+.5)*x.w/I,b+2.4,0,.6,5)},canopy(y,x,b){let I=[.84,.85,.83],N=b+3;for(let q=0;q<=5;q++)for(let W of[-1,1])y.post(W*(x.w/2-.2),-x.d/2+q*x.d/5,b,N,.06,Q.metal,we.metal,5);for(let q=0;q<10;q++){let W=-x.d/2+q*x.d/10,C=W+x.d/10,V=[[-x.w/2,N,C],[0,N+.7,C],[0,N+.7,W],[-x.w/2,N,W]],M=[[0,N+.7,C],[x.w/2,N,C],[x.w/2,N,W],[0,N+.7,W]];for(let k of[V,M])y.poly(k,Q.canvas,I),y.poly(k.slice().reverse(),Q.canvas,I.map(K=>K*.72))}},solar(y,x,b){for(let I=0;I<=5;I++)for(let N of[-1,1])y.post(N*(x.w/2-.3),-x.d/2+I*x.d/5,b,b+3+N*.5,.07,Q.metal,we.metal,5);for(let I=0;I<9;I++)for(let N=0;N<3;N++){let q=-x.w/2+N*x.w/3+.08,W=q+x.w/3-.16,C=-x.d/2+I*x.d/9+.08,V=C+x.d/9-.16,M=k=>b+3.05+k/x.w;y.poly([[q,M(q),V],[W,M(W),V],[W,M(W),C],[q,M(q),C]],Q.glass,[.03,.05,.11])}},arch(y,x,b){for(let q of[-1,1])y.box(q*(x.w/2-.9),b,0,1.8,4.1,1.5,Q.stone,we.rough);let I=12,N=x.w/2-1.8;for(let q=0;q<I;q++){let W=q/I*Math.PI,C=(q+1)/I*Math.PI,V=(M,k,K)=>[Math.cos(M)*(N+k),b+3.4+Math.sin(M)*(2+k*.8),K];for(let M of[.6,-.6]){let k=[V(W,0,M),V(W,1.1,M),V(C,1.1,M),V(C,0,M)];y.poly(M>0?k:k.reverse(),Q.plaster,we.white)}y.poly([V(W,1.1,.6),V(W,1.1,-.6),V(C,1.1,-.6),V(C,1.1,.6)],Q.tile,we.tile),y.poly([V(C,0,.6),V(C,0,-.6),V(W,0,-.6),V(W,0,.6)],Q.plaster,we.white)}p(y,-x.w/2,b+4.6,0,1,9),p(y,x.w/2,b+4.6,0,1,9)},dome(y,x,b){let I=x.w/2,N=x.h+.35,q=[.4,.315,.295],W=26,C=9,V=(k,K)=>[Math.cos(k)*Math.cos(K)*I,b+Math.pow(Math.sin(K),.92)*N,Math.sin(k)*Math.cos(K)*I];for(let k=0;k<W;k++)for(let K=0;K<C;K++){let F=k/W*6.2832,L=(k+1)/W*6.2832,te=K/C*1.5708,ae=(K+1)/C*1.5708,J=on(q,.94+.12*s());y.poly(K===C-1?[V(L,te),V(F,te),[0,b+N,0]]:[V(L,te),V(F,te),V(F,ae),V(L,ae)],Q.plaster,J)}y.disc(I+1.1,b+.03,Q.stone,we.stone,26);let M=I+.05;y.box(0,b,I-.42,1.5,1.35,1,Q.plaster,q);for(let k=0;k<8;k++){let K=k/8*Math.PI,F=(k+1)/8*Math.PI,L=(te,ae,J)=>[Math.cos(te)*ae,b+1.35+Math.sin(te)*ae*.8,J];y.poly([L(K,.75,M+.03),L(F,.75,M+.03),L(F,.75,I-1.6),L(K,.75,I-1.6)].reverse(),Q.plaster,on(q,1.06)),y.poly([[0,b+1.35,M+.03],L(K,.75,M+.03),L(F,.75,M+.03)],Q.plaster,on(q,1.1)),y.poly([[0,b+1.35,M+.05],L(K,.52,M+.05),L(F,.52,M+.05)],Q.wood,we.door)}y.poly([[-.52,b+.06,M+.05],[.52,b+.06,M+.05],[.52,b+1.36,M+.05],[-.52,b+1.36,M+.05]],Q.wood,we.door);for(let k of[.3,.75,1.2])y.bar([-.55,b+k,M+.1],[.55,b+k,M+.1],.02,Q.metal,we.white2,4);for(let k of[-.53,.53])y.bar([k,b+.05,M+.1],[k,b+1.45,M+.1],.02,Q.metal,we.white2,4);z(x,!0),p(y,1.6,b+.5,M+.9,.6,5,.1)},lodge(y,x,b){let N=[.2,.205,.215];y.box(0,b-.9,0,x.w,.9+.14,x.d,Q.stone,we.stone),y.box(0,b+.14,0,x.w-1,x.h,x.d-1,Q.plaster,we.cream,"tb"),y.box(0,b+.14,0,x.w-.94,.5,x.d-.94,Q.stone,we.stone,"tb");let q={w:x.w-1,d:x.d-1};for(let W=0;W<4;W++)m(y,q,W,b+.14,2.7,1,3.6);y.hip(x.w-1,x.d-1,b+.14+x.h,3.1,1.1,Q.tile,N,we.wood),y.box(0,b+.14+x.h+2.55,0,1.9,.85,1.9,Q.glass,[.42,.45,.44],"b"),y.hip(1.9,1.9,b+.14+x.h+3.4,.75,.35,Q.tile,N,we.wood),p(y,0,b+2.5,x.d/2+.4,.7,7),z(x,!0)},house(y,x,b){let I=[we.white,we.cream,[.62,.42,.3],[.55,.62,.6],[.7,.52,.42]][Math.floor(s()*5)];y.box(0,b-1.5,0,x.w,1.5+x.h,x.d,Q.plaster,I,"b");for(let N=0;N<4;N++)m(y,x,N,b,2.7,N===0?1:0,3.4);s()<.42?y.gable(x.w,x.d,b+x.h,1.3,.45,Q.tile,we.tile,null,I):(y.box(0,b+x.h,0,x.w+.2,.35,x.d+.2,Q.flat,we.grey,"t"),y.poly([[-x.w/2,b+x.h+.2,x.d/2],[x.w/2,b+x.h+.2,x.d/2],[x.w/2,b+x.h+.2,-x.d/2],[-x.w/2,b+x.h+.2,-x.d/2]],Q.flat,we.grey),s()<.7&&y.post(x.w*.28,-x.d*.2,b+x.h+.2,b+x.h+1.7,.55,Q.flat,[.05,.05,.055],9)),s()<.5&&p(y,0,b+2.6,x.d/2+.8,.55,8)}};function p(y,x,b,I,N,q,W=.13){let C=y.p(x,b,I);y.box(x,b-.1,I,W,.18,W,Q.lamp,[1,.72,.36]),o(C[0],C[1],C[2],N,q)}function z(y,x){x&&i.solids.push(y)}for(let y of e.B){let x=l(y)+.02;y.y=x;let b=r(y.x,y.z);b.at(y.x,0,y.z,y.r),v[y.k](b,y,x)}{let y=e.B.find(I=>I.id==="pozaazul"),x=r(y.x,y.z).at(y.x,0,y.z,0),b=[.33,.165,.085];x.bar([0,y.y-.3,0],[.3,y.y+3,.2],1.25,Q.wood,b,12,.85),x.bar([.3,y.y+3,.2],[1.1,y.y+10.5,-.6],.85,Q.wood,b,10,.4),x.bar([.4,y.y+4,.2],[-2.6,y.y+11,1.6],.5,Q.wood,b,8,.22);for(let I=0;I<7;I++){let N=I*.9+.3;x.bar([Math.cos(N)*.7,y.y+.9,Math.sin(N)*.7],[Math.cos(N)*2.7,y.y+.05,Math.sin(N)*2.7],.42,Q.wood,b,6,.1)}}let X=e.pools;i.poolMesh=[];for(let y of X){let x=y.p.length/2,b=[];for(let J=0;J<x;J++)b.push([y.p[J*2],y.p[J*2+1]]);let I=0;for(let J=0;J<x;J++){let E=b[J],D=b[(J+1)%x];I+=E[0]*D[1]-D[0]*E[1]}I<0&&b.reverse();let N=0,q=0;for(let J of b)N+=J[0]/x,q+=J[1]/x;let W=r(N,q).at(0,0,0,0),C=y.y+.06,V=C-.16,M=y.y-y.d;y.top=C,y.lv=V;let k=b.map((J,E)=>{let D=b[(E+x-1)%x],$=b[(E+1)%x],ne=$[1]-D[1],re=-($[0]-D[0]),Y=Math.hypot(ne,re)||1;return[J[0]+ne/Y*.55,J[1]+re/Y*.55]});for(let J=0;J<x;J++){let E=(J+1)%x,D=b[J],$=b[E],ne=k[J],re=k[E];W.poly([[D[0],C,D[1]],[$[0],C,$[1]],[re[0],C,re[1]],[ne[0],C,ne[1]]].reverse(),Q.stone,we.coping),W.poly([[ne[0],C-.4,ne[1]],[ne[0],C,ne[1]],[re[0],C,re[1]],[re[0],C-.4,re[1]]],Q.stone,we.coping),W.poly([[D[0],M,D[1]],[$[0],M,$[1]],[$[0],C,$[1]],[D[0],C,D[1]]],Q.pool,[.55,.8,.82])}let K=Ks.triangulateShape(b.map(J=>new st(J[0],J[1])),[]);for(let J of K){let E=J.map($=>[b[$][0],M,b[$][1]]),D=(E[1][0]-E[0][0])*(E[2][2]-E[0][2])-(E[1][2]-E[0][2])*(E[2][0]-E[0][0]);W.poly(D<0?E:E.reverse(),Q.pool,[.62,.86,.88])}for(let J of y.isl){W.at(J[0],0,J[1],0),W.cone(.01,0,0,Q.pool,[.6,.8,.8],3);let E=22;for(let D=0;D<E;D++){let $=D/E*6.2832,ne=(D+1)/E*6.2832,re=(Y,oe,de)=>[Math.cos(Y)*oe,de,Math.sin(Y)*oe];W.poly([re(ne,J[2],M),re($,J[2],M),re($,J[2],V+.24),re(ne,J[2],V+.24)],Q.pool,[.7,.82,.8]),W.poly([re($,J[2],V+.24),re($,J[2]-.5,V+.24),re(ne,J[2]-.5,V+.24),re(ne,J[2],V+.24)],Q.stone,we.coping)}W.disc(J[2]-.5,V+.1,J[2]>3?Q.pool:Q.stone,J[2]>3?[.6,.85,.88]:we.coping,22),J[2]<=3&&_(W,0,V+.1,0,1.7),W.at(0,0,0,0)}let F=new vt,L=[],te=[];b.forEach(J=>L.push(J[0],V,J[1]));for(let J of K)te.push(...J);F.setAttribute("position",new gt(L,3)),F.setAttribute("fl",new gt(b.flatMap(()=>[0,0,9]),3)),F.setIndex(te),F.computeBoundingSphere();let ae=new ht(F,i.poolMat);if(ae.renderOrder=20,ae.name="water",i.scene.add(ae),o(N,V-.4,q,.8,9),!y.id.startsWith("isabel")&&y.id!=="chica"){let J=0,E=y.id==="hotel"?2.2:2.6,D=1.2;for(let $=0;$<x;$++){let ne=b[$],re=b[($+1)%x],Y=Math.hypot(re[0]-ne[0],re[1]-ne[1]);for(;D<J+Y;){let oe=(D-J)/Y,de=ne[0]+(re[0]-ne[0])*oe,ue=ne[1]+(re[1]-ne[1])*oe,Ae=(re[1]-ne[1])/Y,me=-(re[0]-ne[0])/Y,ie=de+Ae*2.3,Ie=ue+me*2.3,Ue=Math.round(D/E);s()<.82&&(c(W,ie,t(ie,Ie)+.03,Ie,Math.atan2(Ae,-me)+Math.PI+(s()-.5)*.14),Ue%3===0&&_(W,ie+Ae*1.1,t(ie+Ae,Ie+me),Ie+me*1.1,1.5)),D+=E}J+=Y}}}{let y=e.L.find(F=>F.id==="puente1").p,x=y[0],b=y[2],I=Math.hypot(b[0]-x[0],b[1]-x[1]),N=Math.atan2(b[1]-x[1],b[0]-x[0])*180/Math.PI,q=(x[0]+b[0])/2,W=(x[1]+b[1])/2,C=r(q,W).at(q,0,W,N),V=t(x[0],x[1])+.55,M=t(b[0],b[1])+.55,k=F=>{let L=F/I+.5;return V+(M-V)*L-.42*4*L*(1-L)},K=F=>{let L=F/I+.5;return V+(M-V)*L+2.6-1.75*4*L*(1-L)};for(let F=-I/2;F<I/2-.05;F+=.24)C.box(F+.12,k(F+.12)-.05,0,.21,.05,1.9,Q.wood,on(we.plank,.85+s()*.3));for(let F of[-1,1]){let L=null,te=null;for(let ae=0;ae<=26;ae++){let J=-I/2+I*ae/26,E=[J,K(J),F*1.06],D=[J,k(J)+1.05,F*1.02];if(L&&(C.bar(L,E,.028,Q.rope,[.1,.09,.08],5),C.bar(te,D,.018,Q.rope,[.34,.28,.18],4),C.rail([L[0],k(L[0]),F*1.02],[J,k(J),F*1.02],1.05),C.bar([L[0],k(L[0]),F*.98],[E[0],k(E[0]),F*.98],.03,Q.rope,[.1,.09,.08],4)),C.bar([J,k(J),F*.98],E,.01,Q.rope,[.34,.28,.18],3),ae<26)for(let $=0;$<3;$++){let ne=J+I/26*($+.5)/1.5;$<2&&ne<I/2&&C.box(ne,k(ne)+.55+.35*((ae+$)%2),F*1.04,.016,.03,.016,Q.lamp,[1,.72,.36])}L=E,te=D}}{let F=(L,te,ae,J,E,D,$,ne,re)=>{let oe=ue=>{let Ae=Math.cos(ue),me=Math.sin(ue),ie=J-(ae-1.6),Ie=Math.min(D/Math.max(1e-6,Math.abs(Ae)),(me>0?$-J:ie)/Math.max(1e-6,Math.abs(me)));return[J+me*Ie,Ae*Ie]},de=ue=>{let Ae=Math.cos(ue),me=Math.sin(ue);if(ne||me>=0)return[J+me*E,Ae*E];let ie=Math.min(E/Math.max(1e-6,Math.abs(Ae)),(J-ae+.05)/Math.max(1e-6,Math.abs(me)));return[J+me*ie,Ae*ie]};for(let ue=0;ue<32;ue++){let Ae=ue/32*6.2832,me=(ue+1)/32*6.2832,ie=de(Ae),Ie=de(me),Ue=oe(Ae),G=oe(me),A=le=>[[le,ie[0],ie[1]],[le,Ue[0],Ue[1]],[le,G[0],G[1]],[le,Ie[0],Ie[1]]];if(C.poly(A(L),Q.stone,re),C.poly(A(te).reverse(),Q.stone,re),C.poly([[L,ie[0],ie[1]],[L,Ie[0],Ie[1]],[te,Ie[0],Ie[1]],[te,ie[0],ie[1]]],Q.stone,on(re,.92)),C.poly([[L,Ue[0],Ue[1]],[te,Ue[0],Ue[1]],[te,G[0],G[1]],[L,G[0],G[1]]],Q.stone,we.coping),ne)for(let le of[L-.05,te+.05]){let fe=[[le,ie[0],ie[1]],[le,J+(ie[0]-J)*1.13,ie[1]*1.13],[le,J+(Ie[0]-J)*1.13,Ie[1]*1.13],[le,Ie[0],Ie[1]]];C.poly(le<L?fe:fe.reverse(),Q.plaster,[.5,.4,.3])}}};F(-I/2-1.05,-I/2-.35,V,V+1.25,1.72,2.75,V+3.75,1,we.rough),F(I/2+.35,I/2+1.05,M,M+1.35,.86,1.75,M+3.35,0,[.5,.33,.23]);for(let L of[I/2+.33,I/2+1.07])for(let te=0;te<9;te++){let ae=te/9*6.2832,J=L<I/2+.5?-1:1,E=($,ne)=>[L+J*.03,M+2.75+Math.sin($)*ne,Math.cos($)*ne],D=[E(ae-.24,.1),E(ae,.36),E(ae+.24,.1)];C.poly(J<0?D:D.reverse(),Q.plaster,[.72,.56,.36])}for(let[L,te]of[[-1,V],[1,M]])for(let ae=0;ae<3;ae++)C.box(L*(I/2+1.05+.19+ae*.38),te-1.6,0,.4,1.6-.02-ae*.18,1.72+(L<0?1.2:.5),Q.stone,we.coping);o(...C.p(-I/2-1.8,V+1.6,0),.7,6),o(...C.p(I/2+1.7,M+1.6,0),.7,6)}for(let F of[-1,1]){let L=null;for(let te=0;te<=40;te++){let ae=-I/2+I*te/40,J=[ae,k(ae)+.035,F*.89];L&&C.bar(L,J,.016,Q.lamp,[1,.78,.42],4),L=J;let E=2+(te*7+(F>0?3:0))%4;for(let D=0;D<E;D++)C.box(ae+(D%2?.015:-.015),K(ae)-.14-D*.12,F*1.06,.013,.032,.013,Q.lamp,[1,.76,.42]);te%5===2&&o(...C.p(ae,k(ae)+.25,F*.89),.3,4.5)}}i.decks.push({x:q,z:W,r:N,w:I+1.4,d:2.1,Y:k})}for(let[y,x,b]of[["puente2",2,3],["puente3",1,2]]){let I=e.L.find(te=>te.id===y).p,N=I[x],q=I[b],W=Math.hypot(q[0]-N[0],q[1]-N[1])+1.5,C=Math.atan2(q[1]-N[1],q[0]-N[0])*180/Math.PI,V=(N[0]+q[0])/2,M=(N[1]+q[1])/2,k=r(V,M).at(V,0,M,C),K=y==="puente2"?2:1.5,F=Math.max(t(N[0],N[1]),t(q[0],q[1]))+.35,L=te=>F+.55*(1-4*te*te/W/W);for(let te=-W/2;te<W/2-.05;te+=.3)k.box(te+.15,L(te+.15)-.07,0,.27,.07,K,Q.wood,on(we.plank,.85+s()*.3));for(let te of[-1,1]){k.box(0,F-.12,te*(K/2-.15),W,.28,.16,Q.wood,we.dark);let ae=null;for(let J=0;J<=8;J++){let E=-W/2+W*J/8,D=[E,L(E)+1,te*K/2];k.post(E,te*K/2,L(E)-.1,L(E)+1,.05,Q.wood,we.wood,5),ae&&(k.bar(ae,D,.045,Q.wood,we.wood,5),k.bar([ae[0],ae[1]-.45,ae[2]],[D[0],D[1]-.45,D[2]],.03,Q.wood,we.wood,4)),ae=D}}p(k,-W/2,F+1.2,K/2,.7,6),p(k,W/2,F+1.2,-K/2,.7,6),i.decks.push({x:V,z:M,r:C,w:W,d:K,Y:L})}{let y=e.L.find(K=>K.id==="p_lago").p,x=y[1],b=y[2],I=Math.hypot(b[0]-x[0],b[1]-x[1]),N=Math.atan2(b[1]-x[1],b[0]-x[0])*180/Math.PI,q=(x[0]+b[0])/2,W=(x[1]+b[1])/2,C=r(q,W).at(q,0,W,N),V=Math.max(t(x[0],x[1]),t(b[0],b[1]))+.05,M=K=>V+.55*(1-4*K*K/I/I),k=18;for(let K=0;K<k;K++){let F=-I/2+I*K/k,L=F+I/k,te=(ae,J,E)=>[ae,J,E];C.poly([te(F,M(F),1.05),te(L,M(L),1.05),te(L,M(L),-1.05),te(F,M(F),-1.05)],Q.stone,we.coping);for(let ae of[-1,1]){let J=[te(F,V-1.1,ae*1.05),te(L,V-1.1,ae*1.05),te(L,M(L),ae*1.05),te(F,M(F),ae*1.05)];C.poly(ae>0?J:J.reverse(),Q.stone,we.stone)}}for(let K of[-1,1]){let F=null;for(let L=0;L<=6;L++){let te=-I/2+I*L/6,ae=[te,M(te)+.72,K*.98];C.post(te,K*.98,M(te)-.1,M(te)+.78,.085,Q.wood,we.wood,6),F&&C.bar(F,ae,.075,Q.wood,we.wood,6),F=ae}}i.decks.push({x:q,z:W,r:N,w:I,d:2.1,Y:M})}{let b=r(-26,45.5).at(-26,0,45.5,15),I=i.lvAt(-26,45.5);if(I>-20){let N=(W,C,V,M,k)=>{let F=[];for(let L=0;L<7;L++){let te=L/7*6.2832,ae=V*(.8+s()*.4);F.push([Math.cos(te)*ae,Math.sin(te)*ae])}for(let L=0;L<7;L++){let te=F[L],ae=F[(L+1)%7],J=.62;b.poly([[W+ae[0],I-1,C+ae[1]],[W+te[0],I-1,C+te[1]],[W+te[0]*J,I+M,C+te[1]*J],[W+ae[0]*J,I+M,C+ae[1]*J]],Q.stone,on(k,.85+s()*.25)),b.poly([[W,I+M+.08,C],[W+ae[0]*J,I+M,C+ae[1]*J],[W+te[0]*J,I+M,C+te[1]*J]],Q.stone,k)}},q=[.4,.35,.29];for(let[W,C,V,M]of[[0,0,.95,1.9],[.75,.35,.8,1.35],[-.8,.2,.85,1.15],[.2,1.05,.85,.8],[-.35,-.85,.9,1],[1.5,-.45,.75,.65],[-1.7,-.3,.7,.55],[1.1,1.35,.65,.42],[-1.15,1.2,.7,.38],[.9,-1.35,.7,.45],[-1.3,-1.4,.6,.3],[2.2,.5,.55,.22]])N(W,C,V,M,on(q,.8+s()*.45));for(let W=0;W<7;W++){let C=-.5+W*.17,V=[.62,.72,.74];b.poly([[C,I+1.85,.95],[C+.15,I+1.85,.95],[C+.19,I+.02,2+s()*.3],[C-.03,I+.02,2+s()*.3]],Q.canvas,V)}o(...b.p(0,I+1.2,2.4),.6,6)}}{let b=r(-34.2,82.5).at(-34.2,0,82.5,8),I=t(-34.2,82.5),N=[.56,.49,.39],q=I+2.15;for(let[V,M,k,K]of[[.7,.9,4.9,.34],[1.1,-.9,4.1,.3],[-.5,1.35,3.6,.26],[.2,-1.5,4.5,.28]])b.bar([V,I-1,M],[V+.15,I+k,M+.1],K,Q.plaster,N,9,K*.72),b.bar([V+.08,I+k*.72,M],[V+.75,I+k*.98,M+(M>0?.7:-.7)],K*.5,Q.plaster,N,7,K*.36);b.box(.4,I-.6,0,2.1,.6+2.15,1.9,Q.plaster,N);for(let V=0;V<7;V++)b.box(1.75+V*.3,I-.4,0,.32,.4+2-V*.3,1.1,Q.plaster,on(N,.92));let W=Math.max(i.lvAt(-34.2-5.5,82.5),I-.6),C=[.05,.3,.62];for(let V of[-.48,.48]){let M=null;for(let k=0;k<=10;k++){let K=k/10,F=-.6-K*4.6,L=q+.05+(W+.12-q)*(1-Math.pow(1-K,1.5))+.1*Math.sin(K*9);if(M){let te=(J,E,D)=>[J[0],J[1]+D,V+E],ae=[F,L];b.poly([te(ae,-.34,0),te(ae,.34,0),te(M,.34,0),te(M,-.34,0)],Q.flat,C);for(let J of[-1,1]){let E=[te(M,J*.34,0),te(ae,J*.34,0),te(ae,J*.42,.26),te(M,J*.42,.26)];b.poly(E,Q.flat,C),b.poly(E.slice().reverse(),Q.flat,on(C,.8))}b.poly([te(M,-.34,-.03),te(M,.34,-.03),te(ae,.34,-.03),te(ae,-.34,-.03)],Q.flat,on(C,.7))}M=[F,L]}}i.solids.push({x:-34.2+.3,z:82.5,w:2.6,d:2.4,r:8})}{let y=(I,N,q=.45,W=we.stone)=>{let C=Math.max(...I.map(V=>t(V[0],V[1])));for(let V=0;V<I.length-1;V++){let M=I[V],k=I[V+1],K=Math.hypot(k[0]-M[0],k[1]-M[1]),F=(M[0]+k[0])/2,L=(M[1]+k[1])/2,te=r(F,L).at(F,0,L,Math.atan2(k[1]-M[1],k[0]-M[0])*180/Math.PI),ae=C;te.box(0,ae-2.6,0,K+q*.8,2.6+N,q,Q.stone,W)}};y([[14,-20.5],[20,-22.3],[26.4,-21.4],[33,-18],[40,-14.4],[46,-10.4]],.42),y([[46,-10.4],[52,-9],[56,-8.4],[60.6,-14],[60.8,-24]],.34),y([[42.5,-93],[41,-82],[39.5,-75],[43,-67],[51.5,-54]],.12,.6,we.coping);let x=r(59,-48).at(59,0,-48,6),b=t(60,-48)+.35;for(let I=-5.5;I<5.5;I+=.3)x.box(I+.15,b-.08,0,.27,.08,13,Q.wood,on(we.plank,.85+s()*.3));for(let I of[-5,0,5])for(let N of[-6,0,6])x.post(I,N,b-3.4,b-.05,.11,Q.wood,we.dark,6);for(let I of[-6.4,6.4]){x.bar([-5.4,b+.95,I],[5.4,b+.95,I],.045,Q.wood,we.wood,5);for(let N=-5.4;N<=5.5;N+=1.8)x.post(N,I,b,b+.95,.045,Q.wood,we.wood,5)}for(let I of[-4,0,4])for(let N of[-1.5,2.5])c(x,N,b,I,Math.PI/2);p(x,-5.2,b+1,-6.2,.7,7),p(x,5.2,b+1,6.2,.7,7),i.decks.push({x:59,z:-48,r:6,w:11,d:13,Y:()=>b})}for(let[y,x,b]of[[51.8,-60,150],[21,-23,-65],[-28,9.5,-25],[36,-140,180],[-104,170,180],[-60,-205,90]]){let I=r(y,x).at(y,0,x,b),N=t(y,x)+.25;for(let q=0;q<6;q++)I.box(-1+q*-.38,N-.22*q-.5,0,.4,.5,1.6,Q.stone,we.coping);for(let q of[-.8,.8])I.bar([-.6,N+.9,q],[-2.6,N-.35,q],.025,Q.metal,we.white2,5)}{let b=r(10.5,-218.5).at(10.5,0,-218.5,33),I=t(10.5,-218.5);for(let N of[-1,1]){b.box(N*3.1,I-.5,0,.6,3,.6,Q.stone,we.stone),b.box(N*3.1,I+2.5,0,.75,.14,.75,Q.stone,we.coping);for(let q of[.15,1.05,2])b.bar([N*2.8,I+q,0],[N*.04,I+q,0],.03,Q.metal,[.06,.07,.07],4);for(let q=0;q<=11;q++)b.bar([N*(.06+q*.249),I+.15,0],[N*(.06+q*.249),I+2,0],.016,Q.metal,[.06,.07,.07],4)}i.solids.push({x:10.5,z:-218.5,w:6.8,d:.5,r:33})}{let y=xa.luz[0],x=[],b=(C,V)=>{for(let M of e.B)if(Math.hypot(M.x-C,M.z-V)<Math.hypot(M.w,M.d)/2+2)return!0;for(let M of e.L)for(let k=0;k<M.p.length-1;k++){let K=M.p[k],F=M.p[k+1],L=F[0]-K[0],te=F[1]-K[1],ae=Math.max(0,Math.min(1,((C-K[0])*L+(V-K[1])*te)/(L*L+te*te||1)));if(Math.hypot(K[0]+L*ae-C,K[1]+te*ae-V)<M.w/2+1)return!0}return i.lvAt(C,V)>t(C,V)-.3||C>-206&&C<-150&&V>-130&&V<-66},I=0,N=0;for(let C=0;C<y.length-1;C++){let V=y[C],M=y[C+1],k=Math.hypot(M[0]-V[0],M[1]-V[1]);for(;I<N+k;){let K=(I-N)/k,F=V[0]+(M[0]-V[0])*K,L=V[1]+(M[1]-V[1])*K,te=0;for(let ae=0;ae<26&&!te;ae++){let J=(ae%2?1:-1)*Math.ceil(ae/2)*1.6,E=F-(M[1]-V[1])/k*0+(M[0]-V[0])/k*J,D=L+(M[1]-V[1])/k*J;Math.abs(E)<545&&Math.abs(D)<625&&!b(E,D)&&(te=1,x.push([E,D,Math.atan2(M[1]-V[1],M[0]-V[0])]))}I+=62}N+=k}let q=[-1.1,0,1.1],W=null;for(let[C,V,M]of x){let k=r(C,V).at(C,0,V,M*180/Math.PI),K=t(C,V),F=K+11.2;k.post(0,0,K-.3,F+.25,.15,Q.stone,[.46,.45,.42],8,.1);for(let te of[F,F-1.15]){k.box(0,te-.06,0,.1,.12,2.5,Q.metal,[.34,.35,.35]);for(let ae of q)k.post(0,ae,te+.06,te+.24,.05,Q.plaster,[.3,.16,.11],6)}let L=q.map(te=>k.p(0,F+.24,te));if(W)for(let te=0;te<3;te++){let ae=W[te],J=L[te],E=r((ae[0]+J[0])/2,(ae[2]+J[2])/2).at(0,0,0,0),D=ae;for(let $=1;$<=8;$++){let ne=$/8,re=[ae[0]+(J[0]-ae[0])*ne,ae[1]+(J[1]-ae[1])*ne-1.1*4*ne*(1-ne),ae[2]+(J[2]-ae[2])*ne];E.bar(D,re,.014,Q.rope,[.07,.07,.07],3),D=re}}W=L,i.solids.push({x:C,z:V,w:.5,d:.5,r:0})}i.poles=x}{let y=r(-58,334).at(-58,0,334,0),x=-1e9;for(let b=0;b<24;b++)for(let I of[0,6,11])x=Math.max(x,t(-58+Math.cos(b*.2618)*I,334+Math.sin(b*.2618)*I));x+=.05,y.disc(11,x,Q.plaster,[.52,.44,.31],40);for(let b=0;b<40;b++){let I=b/40*6.2832,N=(b+1)/40*6.2832,q=(W,C)=>[Math.cos(W)*11,C,Math.sin(W)*11];y.poly([q(N,x-1),q(I,x-1),q(I,x),q(N,x)],Q.stone,we.stone)}i.decks.push({x:-58,z:334,r:0,w:15.5,d:15.5,Y:()=>x})}{let y=e.pitch,x=[(y[0][0]+y[3][0])/2,(y[0][1]+y[3][1])/2],b=[(y[1][0]+y[2][0])/2,(y[1][1]+y[2][1])/2],I=Math.atan2(b[1]-x[1],b[0]-x[0])*180/Math.PI,N=Math.hypot(b[0]-x[0],b[1]-x[1]),q=Math.hypot(y[3][0]-y[0][0],y[3][1]-y[0][1]),W=(x[0]+b[0])/2,C=(x[1]+b[1])/2,V=r(W,C).at(W,0,C,I),M=t(W,C)+.05,k=(D,$,ne,re)=>V.poly([[D-ne/2,M,$+re/2],[D+ne/2,M,$+re/2],[D+ne/2,M,$-re/2],[D-ne/2,M,$-re/2]],Q.flat,[.75,.77,.72]),K=N>=q?N:q,F=N>=q,L=(F?N:q)/2-1.5,te=(F?q:N)/2-1.5;!F&&V.at(W,0,C,I+90),k(0,te,L*2,.12),k(0,-te,L*2,.12),k(L,0,.12,te*2),k(-L,0,.12,te*2),k(0,0,.12,te*2);for(let D of[-1,1]){for(let $ of[-2.8,2.8])V.post(D*L,$,M,M+2.3,.06,Q.metal,we.white2,6);V.bar([D*L,M+2.3,-2.8],[D*L,M+2.3,2.8],.06,Q.metal,we.white2,6);for(let $=0;$<9;$++){let ne=-2.8+$*.7;V.bar([D*L,M+2.3,ne],[D*(L+1.4),M,ne],.012,Q.rope,we.white2,3)}}let J=r(-88,180).at(-88,0,180,8),E=t(-88,180)+.06;for(let D of[-1,1])J.post(D*8.6,0,E,E+3.3,.09,Q.metal,we.metal,6),J.box(D*8.1,E+2.8,0,.06,1.05,1.7,Q.flat,we.white2),J.bar([D*7.9,E+3,-.23],[D*7.9,E+3,.23],.02,Q.metal,we.redm,4);for(let[D,$,ne,re]of[[0,4.6,17,.07],[0,-4.6,17,.07],[8.5,0,.07,9.2],[-8.5,0,.07,9.2],[0,0,.07,9.2]])J.poly([[D-ne/2,E,$+re/2],[D+ne/2,E,$+re/2],[D+ne/2,E,$-re/2],[D-ne/2,E,$-re/2]],Q.flat,[.75,.77,.72])}{let y=[[.75,.75,.74],[.12,.12,.13],[.4,.42,.44],[.45,.05,.04],[.06,.12,.28],[.62,.6,.55],[.8,.8,.8]],x=(b,I,N)=>{let q=r(b,I).at(b,0,I,N),W=t(b,I)+.04,C=y[Math.floor(s()*7)],V=s()<.35?.25:0;q.box(0,W+.28,0,1.78,.55+V*.4,4.2+V,Q.metal,C);let M=[[-.8,W+.83+V*.4,1.15],[.8,W+.83+V*.4,1.15],[.8,W+.83+V*.4,-1.75-V*.3],[-.8,W+.83+V*.4,-1.75-V*.3]],k=[[-.66,W+1.42+V,.45],[.66,W+1.42+V,.45],[.66,W+1.42+V,-1.35-V],[-.66,W+1.42+V,-1.35-V]];for(let K=0;K<4;K++){let F=(K+1)%4;q.poly([M[K],M[F],k[F],k[K]],Q.glass,[.03,.04,.05])}q.poly(k,Q.metal,C);for(let K of[-.82,.82])for(let F of[-1.35,1.3]){q.bar([K-.11,W+.31,F],[K+.11,W+.31,F],.32,Q.dark,[.03,.03,.03],10);let L=Math.sign(K),te=10,ae=[];for(let J=0;J<te;J++){let E=J/te*6.2832*-L;ae.push([K+.11*L,W+.31+Math.sin(E)*.32,F+Math.cos(E)*.32])}q.poly(ae,Q.dark,[.1,.1,.1])}};for(let[b,I,N]of[[-121,-206,-154],[-104,-206,-154],[-98,-206,-154],[-86,-204,-153],[-80,-204,-153],[-69,-200,-160]])for(let q=I;q<=N;q+=2.7){let W=r(q,b).at(q,0,b,-3),C=t(q,b)+.045;W.poly([[-.06,C,2.4],[.06,C,2.4],[.06,C,-2.4],[-.06,C,-2.4]],Q.flat,[.72,.71,.66]),s()<(b<-90?.42:.2)&&q<N-1&&x(q+1.35,b,-3+(s()<.5?180:0))}for(let b=76;b<166;b+=2.8)s()<.42&&x(104.6+(b-76)*.05,b,90+(s()<.5?180:0));for(let[b,I,N]of[[146,60,20],[176,140,-15],[150,28,25],[205,240,-20]])x(b,I,N)}for(let y of e.L){if(y.c!=="stone"&&y.id!=="servicio"&&y.id!=="camp1"&&y.id!=="camp2"&&y.id!=="acceso")continue;let x=5,b=0;for(let I=0;I<y.p.length-1;I++){let N=y.p[I],q=y.p[I+1],W=Math.hypot(q[0]-N[0],q[1]-N[1]);for(;x<b+W;){let C=(x-b)/W,V=Math.round(x/15)%2?1:-1,M=-(q[1]-N[1])/W*V,k=(q[0]-N[0])/W*V,K=N[0]+(q[0]-N[0])*C+M*(y.w/2+.45),F=N[1]+(q[1]-N[1])*C+k*(y.w/2+.45);if(i.lvAt(K,F)<t(K,F)-.05){let L=r(K,F).at(K,0,F,0),te=t(K,F);i.posts.push([K,F]),L.post(0,0,te,te+2.35,.045,Q.metal,[.05,.05,.05],5),L.box(0,te+2.35,0,.22,.26,.22,Q.lamp,[1,.72,.36]),L.box(0,te+2.61,0,.32,.06,.32,Q.metal,[.05,.05,.05]),o(K,te+2.4,F,.85,8)}x+=15}b+=W}}let w=(y,x,b)=>{let I=!1;for(let N=0,q=y.length-1;N<y.length;q=N++)y[N][1]>b!=y[q][1]>b&&x<(y[q][0]-y[N][0])*(b-y[N][1])/(y[q][1]-y[N][1])+y[N][0]&&(I=!I);return I},U=(y,x,b)=>{for(let I of e.B)if(Math.hypot(I.x-y,I.z-x)<Math.hypot(I.w,I.d)/2+b)return!1;for(let I of e.pools)for(let N=0;N<I.p.length;N+=2)if(Math.hypot(I.p[N]-y,I.p[N+1]-x)<b+2.5)return!1;for(let I of e.L)for(let N=0;N<I.p.length-1;N++){let q=I.p[N],W=I.p[N+1],C=W[0]-q[0],V=W[1]-q[1],M=Math.max(0,Math.min(1,((y-q[0])*C+(x-q[1])*V)/(C*C+V*V||1)));if(Math.hypot(q[0]+C*M-y,q[1]+V*M-x)<I.w/2+b)return!1}return i.treeFree(y,x,b)&&i.lvAt(y,x)<t(y,x)-.1},g=e.G[1],T=0,d=[[.7,.2,.05],[.1,.28,.45],[.12,.36,.2],[.72,.5,.08],[.4,.42,.42],[.55,.1,.1]];for(let y=0;y<900&&T<26;y++){let x=50+s()*62,b=226+s()*104;if(!w(g,x,b)||!U(x,b,2.2))continue;let I=r(x,b).at(x,0,b,s()*360),N=t(x,b),q=d[Math.floor(s()*6)],W=1.25+s()*.7;I.cone(W,N,1.25+W*.2,Q.canvas,q,8,0,0,0,6.2832,-.75),T++,i.extra.push([x,b,W+1])}let S=0;for(let y of[e.G[0],e.G[1],e.G[5],e.G[8]])for(let x=0;x<60;x++){let b=y.map(V=>V[0]),I=y.map(V=>V[1]),N=Math.min(...b)+s()*(Math.max(...b)-Math.min(...b)),q=Math.min(...I)+s()*(Math.max(...I)-Math.min(...I));if(y===e.G[5]||S>46||!w(y,N,q)||!U(N,q,1.8)||i.extra.some(V=>Math.hypot(V[0]-N,V[1]-q)<V[2]+2.5))continue;let W=r(N,q).at(N,0,q,s()*180),C=t(N,q);W.box(0,C+.7,0,1.8,.06,.75,Q.wood,we.plank);for(let V of[-1,1])W.box(0,C+.42,V*.72,1.8,.05,.28,Q.wood,we.plank),W.box(V*.7,C,0,.09,.7,.6,Q.wood,we.wood);i.extra.push([N,q,1.6]),S++}for(let[y,x]of[[63,-26],[64,-18],[69,-22],[72,-8],[70,-1],[62,-3],[58,3],[53,2],[73,-15]]){if(i.lvAt(y,x)>t(y,x)-.1||i.poolAt(y,x)||!i.treeFree(y,x,1))continue;let b=r(y,x).at(y,0,x,s()*90);u(b,0,t(y,x)+.02,0,!0)}R(r(66,-8).at(0,0,0,0),[56,t(56,-8)+3.6,-8],[83,t(83,-14)+3.4,-14],.7,30,.6),R(r(66,-8).at(0,0,0,0),[62,t(62,8)+3.6,8],[83,t(83,0)+3.4,0],.6,24,.6);for(let[y,x,b,I,N]of[[-58,-93,-29,-49,1500],[-54,264,-38,300,300],[-42,29,-14,62,130]]){let q=0;for(let W=0;W<N*3&&q<N;W++){let C=y+s()*(b-y),V=x+s()*(I-x),M=i.lvAt(C,V);if(M<-20||M-t(C,V)<.12||Math.sin(C*.35+1)*Math.cos(V*.31)+s()*.9<.12)continue;q++;let k=.13+s()*.21,K=s()*6.28,F=M+.012+s()*.012,L=r(C,V).at(C,0,V,0),te=[.05+s()*.07,.17+s()*.12,.035+s()*.03];L.ghost=!0;let ae=[];for(let J=0;J<=7;J++){let E=K+J/7*5.7;ae.push([Math.cos(E)*k,F,Math.sin(E)*k])}for(let J=0;J<7;J++)L.poly([[0,F,0],ae[J+1],ae[J]],Q.flat,te);if(q%16===0){let J=.1+s()*.05;for(let E=0;E<6;E++){let D=E/6*6.28;L.poly([[Math.cos(D)*.02,F+.06,Math.sin(D)*.02],[Math.cos(D+.45)*J,F+.17,Math.sin(D+.45)*J],[Math.cos(D)*J*1.35,F+.23,Math.sin(D)*J*1.35],[Math.cos(D-.45)*J,F+.17,Math.sin(D-.45)*J]],Q.canvas,[.36,.16,.62])}}L.ghost=!1}}let P=Tt+"in vec3 nrm,col;in vec2 suv;in float mt;out vec3 vW,vN,vC;out vec2 vU;flat out int vM;void main(){vW=position;vN=nrm;vC=col;vU=suv;vM=int(mt+.5);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",B=Tt+rn+`uniform sampler2D tStraw,tRok;in vec3 vW,vN,vC;in vec2 vU;flat in int vM;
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
 if(pool)c=through(c,vW,lv);else if(vW.y<uCamL||uWet>.5)c=through(c,vW,max(uCamL,vW.y+.0001));fin(c,vW,1.);}`.replace("uniform sampler2D tStraw",`uniform vec4 uPools[${X.length}];float vBase(vec3 p){return 1.2+max(p.x-150.,0.)*.12;}float uPoolL(vec3 p){float b=1e9,l=-99.;for(int i=0;i<${X.length};i++){float d=distance(p.xz,uPools[i].xy);if(d<b){b=d;l=uPools[i].z;}}return l;}uniform sampler2D tStraw`),ee=new ut({glslVersion:Dt,vertexShader:P,fragmentShader:B,side:Rt,uniforms:Object.assign({tStraw:{value:i.tex.straw},tRok:{value:i.tex.rock},uPools:{value:X.map(y=>{let x=0,b=0,I=y.p.length/2;for(let N=0;N<I;N++)x+=y.p[N*2]/I,b+=y.p[N*2+1]/I;return new dt(x,b,y.lv,0)})}},i.U)}),j=i.depthMat("precision highp float;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}"),H=0;i.meshParts=(y,x,b,I)=>{for(let N in y){let q=y[N];if(!q.n)continue;let W=new gi(new Float32Array(q.v),12),C=new vt;C.setAttribute("position",new en(W,3,0)),C.setAttribute("nrm",new en(W,3,3)),C.setAttribute("suv",new en(W,2,6)),C.setAttribute("col",new en(W,3,8)),C.setAttribute("mt",new en(W,1,11)),C.setIndex(q.i),C.computeBoundingSphere(),H+=q.i.length/3;let V=new ht(C,ee);V.matrixAutoUpdate=!1,V.renderOrder=.5,x.add(V);for(let M of[b,I]){let k=new ht(C,j);k.matrixAutoUpdate=!1,M.add(k)}}},i.body.add(a),i.meshParts(a,i.scene,i.shadowNear,i.shadowFar),i.lights=n,i.buildTris=H,i.lampMap=y=>{let I=new Float32Array(4300800),N=new Uint8Array(1120*1280*4);for(let C of[...n,...y]){let V=C[5]||[1,.6,.27],M=C[4]*1.35,k=C[0]+560,K=C[2]+640,F=Math.min(1.2,C[3]*.62);for(let L=Math.max(0,Math.ceil(K-M-.5));L<=Math.min(1279,K+M-.5);L++)for(let te=Math.max(0,Math.ceil(k-M-.5));te<=Math.min(1119,k+M-.5);te++){let ae=Math.hypot(te+.5-k,L+.5-K)/M;if(ae>=1)continue;let J=F*(ae<.25?1-ae*1.52:ae<.6?.62-(ae-.25)*1.2:.2*(1-ae)/.4),E=J*J*1.35,D=(L*1120+te)*3;I[D]+=V[0]*E,I[D+1]+=V[1]*E,I[D+2]+=V[2]*E}}let q=.46;for(let C=0,V=0;C<I.length;C+=3,V+=4){let M=Math.max(I[C],I[C+1],I[C+2]);if(M<=0)continue;let k=q*(1-Math.exp(-M/q))/M;for(let K=0;K<3;K++)N[V+K]=Math.min(255,255*Math.sqrt(I[C+K]*k)+.5);N[V+3]=255}let W=new an(N,1120,1280,Jt);W.minFilter=W.magFilter=_t,W.generateMipmaps=!1,W.needsUpdate=!0,i.U.uLamp.value?.dispose(),i.U.uLamp.value=W},i.lampMap([])}function Qh(i){let{U:e,tex:t}=i,n={},s=(v,p,z,X,w,U,g,T={})=>{let d=new bi;d.setAttribute("position",new gt(z,3)),d.setIndex(X);let S=new Float32Array(v*4),P=99,B=()=>(P=P*16807%2147483647)/2147483647;for(let H=0;H<v;H++)S.set([B()*p,B()*p,B(),B()],H*4);d.setAttribute("io",new ki(S,4)),d.instanceCount=v;let ee=new ut(Object.assign({glslVersion:Dt,vertexShader:Tt+w,fragmentShader:Tt+rn+U,side:Rt,uniforms:Object.assign({uH:{value:i.hTex},uLv:{value:i.lTex},tMask:{value:t.mask},tCore:{value:t.ground},uLn:{value:p}},e)},T)),j=new ht(d,ee);return j.frustumCulled=!1,j.renderOrder=g,j.matrixAutoUpdate=!1,i.scene.add(j),j},a=[],r=[];for(let v=0;v<5;v++){let p=v*1.31,z=Math.cos(p),X=Math.sin(p),w=Math.cos(v*2.4)*.055*v,U=Math.sin(v*2.4)*.055*v,g=a.length/3,T=.0075;a.push(w-z*T,0,U-X*T,w+z*T,0,U+X*T,w+X*.03-z*T*.7,.55,U-z*.03-X*T*.7,w+X*.03+z*T*.7,.55,U-z*.03+X*T*.7,w+X*.09,1,U-z*.09),r.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4)}let o=i.phone?17:26;n.grass=s(i.phone?6e3:26e3,o,a,r,`in vec4 io;uniform sampler2D uH,uLv,tMask,tCore;uniform vec4 uBx;uniform vec2 uBh;uniform float uLn;out vec3 vW,vC;out float vY;void main(){vec2 b=io.xy+uLn*floor((uCam.xz-io.xy)/uLn+.5);{vec2 q=b-uBx.xy;if(abs(dot(q,uBx.zw))<uBh.x&&abs(dot(q,vec2(-uBx.w,uBx.z)))<uBh.y){gl_Position=vec4(2.,2.,2.,1.);vY=0.;vW=vC=vec3(0.);return;}}vec2 u=cuv(b);vec3 m=textureLod(tMask,u,0.).rgb;float d=distance(b,uCam.xz),k=smoothstep(uLn*.5,uLn*.36,d);
   float g=step(.30+.5*io.z,m.b)*step(m.r,.47)*step(m.g,.46)*step(textureLod(uLv,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r,textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r-.12);float h=(.035+.045*io.w)*(1.+.7*smoothstep(.6,.85,vn(b*.35)))*k*g;if(h<.01||abs(uCam.y-textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r)>9.){gl_Position=vec4(2.,2.,2.,1.);return;}
   float a=io.z*6.283;vec3 p=position;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz*(1.+h*3.);p.y*=h;float w=sin(uTime*1.9+b.x*.8+b.y*.5)*.5+sin(uTime*3.1+b.x*2.)*.2;p.xz+=vec2(.7,.3)*w*.35*position.y*position.y*h;
   vW=vec3(b.x+p.x,textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r+p.y-.005,b.y+p.z);vC=lin(textureLod(tCore,u,2.).rgb);vC=(vC*vec3(1.02,1.40,.52)+vec3(.010,.022,0.))*mix(vec3(.85,.95,.8),vec3(1.3,1.18,.9),io.w);vY=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,"in vec3 vW,vC;in float vY;void main(){vec3 n=vec3(0.,1.,0.);float s=shadow(vW,n,1.4);float sky=textureLod(uCanopy,cuv(vW.xz),0.).g;vec3 v=normalize(uCam-vW);float bk=pow(sat(dot(-v,uSun)),4.);vec3 a=vC*mix(.62,1.42,vY);vec3 c=a*uSunC*.3183*s*(uSun.y*.9+.18+bk*1.1*vY)+a*uUp*mix(.30,1.,sky)*mix(.55,1.,vY)+a*lamps(vW);fin(c,vW,1.);}",1.5);{let v=i.J.pools[1].p.flat(),p=v.length/2,z=0,X=0,w=0,U=0,g=0;for(let j=0;j<p;j++)z+=v[j*2]/p,X+=v[j*2+1]/p;for(let j=0;j<p;j++){let H=v[j*2]-z,y=v[j*2+1]-X;w+=H*H,U+=y*y,g+=H*y}let T=.5*Math.atan2(2*g,w-U),d=Math.cos(T),S=Math.sin(T),P=0,B=0;for(let j=0;j<p;j++)P=Math.max(P,Math.abs((v[j*2]-z)*d+(v[j*2+1]-X)*S)),B=Math.max(B,Math.abs(-(v[j*2]-z)*S+(v[j*2+1]-X)*d));let ee=n.grass.material.uniforms;ee.uBx={value:new dt(z,X,d,S)},ee.uBh={value:new st(P+.45,B+.45)}}let l=[],h=[];for(let v=0;v<4;v++){let p=v*1.7,z=Math.cos(p),X=Math.sin(p),w=l.length/3;for(let U=0;U<=5;U++){let g=.022*(1-U/6.5);if(l.push(-z*g+Math.cos(v*2.1)*.09,U/5,-X*g+Math.sin(v*2.1)*.09,z*g+Math.cos(v*2.1)*.09,U/5,X*g+Math.sin(v*2.1)*.09),U<5){let T=w+U*2;h.push(T,T+1,T+2,T+1,T+3,T+2)}}}n.weed=s(i.phone?1800:6500,i.phone?30:46,l,h,`in vec4 io;uniform sampler2D uH,uLv,tCore;uniform vec3 uPl[9];uniform float uLn;uniform vec2 uFlow;out vec3 vW,vC;out float vY,vL;void main(){vec2 b=io.xy+uLn*floor((uCam.xz-io.xy)/uLn+.5);vec2 q=vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.);float y=textureLod(uH,q,0.).r,l=textureLod(uLv,q,0.).r;float d=l-y;vec3 col=lin(textureLod(tCore,cuv(b),1.).rgb);float g=smoothstep(.015,.05,col.g-col.r)*step(.45,d)*step(l,20.)*step(-20.,l);float h=min(.35+.75*io.w,d*.62)*g*smoothstep(uLn*.5,uLn*.42,distance(b,uCam.xz));for(int i=0;i<9;i++)if(distance(b,uPl[i].xy)<uPl[i].z)h=0.;
   if(h<.05){gl_Position=vec4(2.,2.,2.,1.);return;}float a=io.z*6.283,t=position.y;vec3 p=position;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;float w=sin(uTime*1.5-t*3.2+b.x*.9+b.y*.7);p.xz+=(uFlow*(.75+.25*w)+vec2(-uFlow.y,uFlow.x)*w*.25)*h*t*t*.95;p.y=t*h*(1.-.22*t);vW=vec3(b.x+p.x,y+p.y-.02,b.y+p.z);vC=mix(vec3(.045,.105,.020),vec3(.10,.17,.035),io.w)*(.55+.75*t);vY=t;vL=l;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,"in vec3 vW,vC;in float vY,vL;void main(){vec3 n=vec3(0.,1.,0.);float s=shadow(vW,n,1.2);float sky=textureLod(uCanopy,cuv(vW.xz),0.).g;vec3 c=vC*(uSunC*.3183*s*sunIn(vW,vL)*1.05+uUp*mix(.35,1.,sky)*exp(-max(vL-vW.y,0.)*.1)+lamps(vW));fin(through(c,vW,vL),vW,1.);}",1.6),n.weed.material.uniforms.uPl={value:Array.from({length:9},(v,p)=>{let z=i.J.pools[p]?.p.flat();if(!z)return new pe(0,0,-1);let X=1e9,w=-1e9,U=1e9,g=-1e9;for(let T=0;T<z.length;T+=2)X=Math.min(X,z[T]),w=Math.max(w,z[T]),U=Math.min(U,z[T+1]),g=Math.max(g,z[T+1]);return new pe((X+w)/2,(U+g)/2,Math.hypot(w-X,g-U)/2+.5)})},n.weed.material.uniforms.uFlow={value:new st(.3,.5)};let f=[-.5,0,0,-.18,.16,0,-.18,-.14,0,.25,.1,0,.25,-.08,0,.5,.13,0,.5,-.12,0,.32,0,0],m=[0,2,1,1,2,3,2,4,3,3,4,7,3,7,5,4,6,7],u=i.fish,_=new bi;_.setAttribute("position",new gt(f,3)),_.setIndex(m),_.setAttribute("io",new ki(u.a,4)),_.setAttribute("id",new ki(u.b,4)),_.instanceCount=u.n;let c=new ut({glslVersion:Dt,side:Rt,uniforms:Object.assign({},e),vertexShader:Tt+`in vec4 io,id;out vec3 vW;out vec2 vP;out float vL,vS,vK;void main(){vK=id.z;vec3 p=position;float s=id.w;float t=uTime*(.6+.5*fract(s*7.3))+s*50.;p.z+=sin(uTime*(7.+4.*fract(s*3.7))-p.x*5.+s*30.)*.09*(p.x+.35);vec2 f=id.xy,sd=vec2(-f.y,f.x);p*=(.13+.15*fract(s*5.1))*(1.+.9*id.z);float yaw=sin(t*.7)*.35;vec2 h=-f*cos(yaw)+sd*sin(yaw);vec2 w=vec2(-h.y,h.x);/* nose into the current */
   vec3 c=io.xyz;c.xz+=sd*sin(t*.5)*.7+f*sin(t*.31+s*9.)*.9;c.y+=sin(t*.43)*.10;vW=vec3(c.x-h.x*p.x+w.x*p.z,c.y+p.y,c.z-h.y*p.x+w.y*p.z);vP=position.xy;vL=io.w;vS=s;gl_Position=distance(vW,uCam)>70.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:Tt+rn+"in vec3 vW;in vec2 vP;in float vL,vS,vK;void main(){float k=smoothstep(-.10,.12,vP.y);vec3 a=mix(vec3(.55,.60,.58),fract(vS*3.1)<.3?vec3(.30,.20,.07):vec3(.13,.17,.14),k);if(vK>.5)a=mix(vec3(.95,.30,.05),vec3(.95,.90,.82),step(.80,fract(vS*5.7+floor(vP.x*3.)*.31)));float s=shadow(vW,vec3(0.,1.,0.),0.);vec3 c=a*(uSunC*.3183*s*sunIn(vW,vL)*.8+uUp*.75+lamps(vW));fin(through(c,vW,vL),vW,1.);}"}),R=new ht(_,c);R.frustumCulled=!1,R.renderOrder=1.55,i.scene.add(R),n.fish=R,n.route=new ht(new vt,new ut({glslVersion:Dt,transparent:!0,depthWrite:!1,side:Rt,uniforms:Object.assign({},e),vertexShader:Tt+"in vec2 ru;out vec2 vR;out vec3 vW;void main(){vR=ru;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position.z-=.0006*gl_Position.w;}",fragmentShader:Tt+rn+"uniform float uA;in vec2 vR;in vec3 vW;void main(){float e=abs(vR.x);float a=smoothstep(1.,.82,e);float ch=smoothstep(.12,.0,abs(fract(vR.y*.22-uTime*.55-e*.18)-.5)-.10);vec3 c=mix(vec3(.93,.42,.12),vec3(1.,.93,.80),ch*.85*(1.-e*.5));c=mix(vec3(1.),c,smoothstep(.98,.72,e));oC=vec4(c,a*uA);}"})),n.routeX=new ht(n.route.geometry,n.route.material.clone()),Object.assign(n.routeX.material.uniforms,e),n.routeX.material.depthFunc=ds,n.route.material.uniforms.uA={value:.95},n.routeX.material.uniforms.uA={value:.5};for(let v of[n.route,n.routeX])v.renderOrder=22,v.visible=!1,v.frustumCulled=!1,v.matrixAutoUpdate=!1,i.scene.add(v);return n.infra=new ht(new vt,new ut({glslVersion:Dt,transparent:!0,depthWrite:!1,depthTest:!1,side:Rt,vertexShader:"in vec2 ru;in vec3 ink;out vec2 vR;out vec3 vK;void main(){vR=ru;vK=ink;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 vR;in vec3 vK;out vec4 oC;void main(){float e=abs(vR.x);oC=vec4(mix(vK,vec3(.03,.08,.12),smoothstep(.50,.66,e)),smoothstep(1.,.86,e)*.96);}"})),n.infra.renderOrder=21,n.infra.visible=!1,n.infra.frustumCulled=!1,n.infra.matrixAutoUpdate=!1,i.scene.add(n.infra),n}var qi=(i,e=1)=>new pe(i[0]*e,i[1]*e,i[2]*e),eu=(i,e)=>{let t=i*Math.PI/180,n=e*Math.PI/180;return new pe(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n))},Vg={day:{az:146,el:45,sun:[4.75,4.12,3.15],up:[.62,.73,.86],dn:[.27,.28,.15],zen:[.045,.17,.6],hor:[.36,.56,.82],glow:[.9,.8,.6],fog:[.38,.54,.76],fogK:7e-5,exp:1.3,night:0},gold:{az:250,el:19,sun:[4.5,2.85,1.42],up:[.38,.46,.64],dn:[.2,.15,.08],zen:[.075,.17,.44],hor:[.78,.58,.42],glow:[2.2,1.1,.4],fog:[.56,.47,.4],fogK:12e-5,exp:1.42,night:.12},night:{az:215,el:46,sun:[.225,.3,.43],up:[.034,.054,.094],dn:[.011,.013,.015],zen:[.004,.008,.022],hor:[.016,.026,.046],glow:[.02,.03,.045],fog:[.012,.019,.032],fogK:22e-5,exp:2,night:1}};function tu(i){let{U:e,scene:t,renderer:n}=i,s=2048,a=i.phone?2048:3072,r=T=>{let d=new Vn(T,T,wi);return d.format=_n,d.compareFunction=Ms,d.minFilter=d.magFilter=_t,new $t(T,T,{format:Gi,type:nn,depthTexture:d,generateMipmaps:!1,minFilter:Ut,magFilter:Ut})},o=r(s),l=r(a),h=new _i,f=new _i,m=new mt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);e.uShN.value=o.depthTexture,e.uShF.value=l.depthTexture;let u=(T,d,S,P)=>{T.updateMatrixWorld(),T.updateProjectionMatrix(),n.setRenderTarget(d),n.clear(!0,!0,!1),n.render(S,T),n.setRenderTarget(null),P.multiplyMatrices(m,T.projectionMatrix).multiply(T.matrixWorldInverse)},_=(T,d,S,P)=>{T.left=T.bottom=-S,T.right=T.top=S,T.near=1,T.far=P*2,T.up.set(0,1,0),T.position.copy(d).addScaledVector(e.uSun.value,P),T.lookAt(d)},c={x:1e9,y:0,z:0,R:0},R=new pe,v=new pe,p=new pe,z=new pe,X={set(T){let d=Vg[T];X.name=T,e.uSun.value.copy(eu(d.az,d.el)),e.uSunC.value.copy(qi(d.sun)),e.uUp.value.copy(qi(d.up)),e.uDn.value.copy(qi(d.dn)),e.uZen.value.copy(qi(d.zen)),e.uHor.value.copy(qi(d.hor)),e.uGlow.value.copy(qi(d.glow)),e.uFogC.value.copy(qi(d.fog)),e.uFog.value=d.fogK,e.uExp.value=d.exp,e.uNight.value=d.night,e.uMoon.value.copy(eu(215,46));let S=T==="night"?.03:T==="gold"?.62:1;e.uWs.value.set(.004*S,.172*S,.236*S),X.far(),c.R=0},far(){_(f,R.set(0,10,0),880,1100),e.uTx.value.y=1760/a,e.uMF.value.identity(),u(f,l,i.shadowFar,e.uMF.value)},near(T,d,S,P){if(c.R===P&&Math.abs(c.x-T)+Math.abs(c.z-S)<P*.1&&Math.abs(c.y-d)<P*.3)return!1;Object.assign(c,{x:T,y:d,z:S,R:P});let B=2*P/s;e.uTx.value.x=B,_(h,R.set(T,d,S),P,420),h.updateMatrixWorld(),v.setFromMatrixColumn(h.matrixWorld,0),p.setFromMatrixColumn(h.matrixWorld,1);let ee=Math.round(R.dot(v)/B)*B-R.dot(v),j=Math.round(R.dot(p)/B)*B-R.dot(p);return R.addScaledVector(v,ee).addScaledVector(p,j),_(h,R,P,420),i.plants.shadow(R,v,p,P),u(h,o,i.shadowNear,e.uMN.value),!0},stale(){c.R=0},redo(){c.R=0,X.far()}},w=new vt;w.setAttribute("position",new gt([-1,-1,0,3,-1,0,-1,3,0],3));let U=new ut({glslVersion:Dt,depthWrite:!1,uniforms:Object.assign({uInv:{value:new mt}},e),vertexShader:Tt+"uniform mat4 uInv;out vec3 vD;void main(){vec4 a=uInv*vec4(position.xy,1.,1.);vD=a.xyz/a.w-uCam;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:Tt+rn+`in vec3 vD;void main(){vec3 d=normalize(vD);if(uWet>.5){fin(uWs,uCam+d,1.);return;}vec3 c=skyC(d);
    if(d.y>.015){vec2 p=d.xz/(d.y+.16);float n=fbm(p*1.15+uTime*.0022+3.),n2=fbm(p*3.7-uTime*.003);float k=smoothstep(.50,.80,n*.80+n2*.28)*smoothstep(.015,.16,d.y);float th=smoothstep(.55,.95,n*.8+n2*.28);vec3 cl=uUp*1.02+uSunC*(.20+.12*pow(max(dot(d,uSun),0.),4.))*(1.-.45*th);c=mix(c,cl,k*mix(.86,.35,step(.5,uNight)));}
    if(uNight>.5){vec2 s=vec2(atan(d.z,d.x)*90.,asin(clamp(d.y,-1.,1.))*140.);vec2 i=floor(s),f=fract(s)-.5;vec2 o=(h22(i)-.5)*.7;float b=h12(i+5.);float st=step(.965,b)*smoothstep(.16,.0,length((f-o)*vec2(max(cos(asin(d.y)),.2),1.)))*(.7+.3*sin(uTime*2.+b*900.));c+=vec3(.85,.9,1.)*st*.30*smoothstep(.0,.25,d.y);
      float a=dot(d,uMoon);float disc=smoothstep(.99990,.99993,a);c=mix(c,vec3(.95,.93,.85)*.55*(.8+.35*fbm(d.xy*160.)),disc);c+=vec3(.05,.065,.09)*pow(max(a,0.),260.);}
    else{float a=dot(d,uSun);c+=uSunC*1.6*smoothstep(.99985,.99993,a);}
    fin(c,uCam+d,1.);}`}),g=new ht(w,U);return g.frustumCulled=!1,g.renderOrder=10,g.matrixAutoUpdate=!1,t.add(g),X.sky=U,X}var sn=1121,ya=1281;function nu(i){let{D:e,J:t}=i,n=g=>{let T=new Float32Array(sn*ya);for(let d=0;d<ya;d++){let S=0;for(let P=0;P<sn;P++)S+=g[d*sn+P],T[d*sn+P]=S/100}return T},s=n(e.hg),a=n(e.lg),r=g=>{let T=new Uint16Array(g.length);for(let S=0;S<g.length;S++)T[S]=Hs.toHalfFloat(g[S]);let d=new an(T,sn,ya,Gi,pn);return d.minFilter=d.magFilter=_t,d.needsUpdate=!0,d};i.hTex=r(s),i.lTex=r(a);let o=(g,T,d)=>g<T?T:g>d?d:g;for(let g=560;g<660;g++)for(let T=560;T<640;T++){let d=g*sn+T;a[d]>-20&&(s[d]=Math.max(s[d],a[d]-9.9))}i.hAt=(g,T)=>{let d=o(g+560,0,sn-1.001),S=o(T+640,0,ya-1.001),P=d|0,B=S|0,ee=d-P,j=S-B,H=B*sn+P;return(s[H]*(1-ee)+s[H+1]*ee)*(1-j)+(s[H+sn]*(1-ee)+s[H+sn+1]*ee)*j},i.lvAt=(g,T)=>{let d=o(g+560,0,sn-1.001),S=o(T+640,0,ya-1.001),P=d|0,B=S|0,ee=0,j=0;for(let H of[B*sn+P,B*sn+P+1,(B+1)*sn+P,(B+1)*sn+P+1])a[H]>-20&&(ee+=a[H],j++);return j?ee/j:-30};let l=[[-640,-150],[-560,-125],[-480,-110],[-400,-80],[-340,-38],[-280,6],[-200,48],[-120,86],[-60,112],[0,136],[60,152],[120,176],[200,205],[300,222],[420,238],[520,262],[640,280]];i.isHill=(g,T)=>{let d=0;for(;d<l.length-2&&l[d+1][0]<T;)d++;let S=l[d],P=l[d+1],B=o((T-S[0])/(P[0]-S[0]),0,1);return g>S[1]+(P[1]-S[1])*B+26};let[h,f]=e.trees,m=new DataView(i.wb,h),u=i.trees={n:f,x:new Float32Array(f),z:new Float32Array(f),h:new Float32Array(f),r:new Float32Array(f),k:new Uint8Array(f),c:new Uint8Array(f*3)};for(let g=0;g<f;g++){let T=g*12;u.x[g]=m.getUint16(T,!0)/40-560,u.z[g]=m.getUint16(T+2,!0)/40-640,u.h[g]=m.getUint8(T+4)/8,u.r[g]=m.getUint8(T+5)/16,u.k[g]=m.getUint8(T+6);for(let B=0;B<3;B++)u.c[g*3+B]=m.getUint8(T+8+B);let d=u.x[g]+58,S=u.z[g]-334,P=Math.hypot(d,S);if(P<14){let B=(12.6+P*.22)/Math.max(P,.1);u.x[g]=-58+d*B,u.z[g]=334+S*B}}for(let g of i.site.L)if(!(g.c==="bridge"||g.walk===!1||g.walk===0))for(let T=1;T<g.p.length;T++){let[d,S]=g.p[T-1],[P,B]=g.p[T],ee=P-d,j=B-S,H=ee*ee+j*j||1;for(let y=0;y<f;y++){if(u.h[y]<2.6)continue;let x=Math.min(g.w/2,1.6)+.35+u.h[y]*.022;if(Math.abs(u.x[y]-d)>Math.abs(ee)+x||Math.abs(u.z[y]-S)>Math.abs(j)+x)continue;let b=o(((u.x[y]-d)*ee+(u.z[y]-S)*j)/H,0,1),I=u.x[y]-d-ee*b,N=u.z[y]-S-j*b,q=Math.hypot(I,N);if(q>=x)continue;let W=Math.sqrt(H),C=q>.05?I/q:-j/W,V=q>.05?N/q:ee/W;u.x[y]=d+ee*b+C*(x+.05),u.z[y]=S+j*b+V*(x+.05)}}for(let g of i.site.B){if(g.k==="arch"||g.amate)continue;let T=Math.cos(g.r*Math.PI/180),d=Math.sin(g.r*Math.PI/180),S=g.w/2+.9,P=g.d/2+.9;for(let B=0;B<f;B++){let ee=u.x[B]-g.x,j=u.z[B]-g.z;if(Math.abs(ee)>25||Math.abs(j)>25)continue;let H=ee*T+j*d,y=-ee*d+j*T;Math.abs(H)>=S||Math.abs(y)>=P||(S-Math.abs(H)<P-Math.abs(y)?H=H<0?-S:S:y=y<0?-P:P,u.x[B]=g.x+H*T-y*d,u.z[B]=g.z+H*d+y*T)}}u.cell=g=>Math.floor((u.z[g]+640)/40)*100+Math.floor((u.x[g]+560)/40);let _=new Map,c=(g,T)=>Math.floor((g+560)/8)+Math.floor((T+640)/8)*200;for(let g=0;g<f;g++){let T=c(u.x[g],u.z[g]);(_.get(T)||_.set(T,[]).get(T)).push(g)}let R=(g,T,d,S)=>{for(let P=-d;P<=d;P+=8)for(let B=-d;B<=d;B+=8){let ee=_.get(c(g+P,T+B));if(ee){for(let j of ee)if(S(j)===!1)return!1}}return!0},v=g=>g===9||g===10||g===12||g===13;i.trunk=g=>v(u.k[g])||u.h[g]<2.6?0:.16+u.h[g]*.022,i.trunksNear=(g,T,d)=>R(g,T,8,S=>{let P=i.trunk(S);P&&Math.abs(u.x[S]-g)<P+1&&Math.abs(u.z[S]-T)<P+1&&d(u.x[S],u.z[S],P,i.hAt(u.x[S],u.z[S])+u.h[S]*.62)}),i.treeFree=(g,T,d)=>R(g,T,8,S=>Math.hypot(u.x[S]-g,u.z[S]-T)>d+(i.trunk(S)||u.r[S]*.55)),i.topAt=(g,T)=>{let d=0;return R(g,T,8,S=>{Math.hypot(u.x[S]-g,u.z[S]-T)<u.r[S]&&(d=Math.max(d,u.h[S]))}),d};let p=(g,T,d)=>{let S=!1;for(let P=0,B=g.length-2;P<g.length;B=P,P+=2)g[P+1]>d!=g[B+1]>d&&T<(g[B]-g[P])*(d-g[P+1])/(g[B+1]-g[P+1])+g[P]&&(S=!S);return S};i.poolAt=(g,T)=>{for(let d of t.pools)if(p(d.p,g,T)){for(let S of d.isl)if(Math.hypot(g-S[0],T-S[1])<S[2])return null;return d}return null};let z=(g,T,d)=>{let S=Math.cos(g.r*Math.PI/180),P=Math.sin(g.r*Math.PI/180),B=T-g.x,ee=d-g.z;return[B*S+ee*P,-B*P+ee*S]},X=g=>g.k==="tile"&&g.open||g.k==="thatch"&&!g.bamboo||g.k==="palapa"&&!g.rooms||g.k==="tent";i.under=(g,T,d=1e9)=>{let S=i.hAt(g,T),P=-30,B=i.poolAt(g,T);if(B)P=B.lv,S=B.y-B.d;else{let ee=i.lvAt(g,T);ee>-20&&ee>S&&(P=ee)}for(let ee of i.decks){let j=z(ee,g,T);if(Math.abs(j[0])<ee.w/2&&Math.abs(j[1])<ee.d/2){let H=ee.Y(j[0]);d>H-.9&&H>S&&(S=H,P=-30)}}for(let ee of i.site.B){if(Math.abs(ee.x-g)>30||Math.abs(ee.z-T)>30)continue;let j=z(ee,g,T);X(ee)&&Math.abs(j[0])<ee.w/2&&Math.abs(j[1])<ee.d/2?(S=Math.max(S,ee.y+(ee.k==="tent"?0:.18)),P=-30):ee.k==="fan"&&j[0]>-.5&&Math.hypot(j[0],j[1])<ee.w/2?(S=Math.max(S,ee.y+.16),P=-30):ee.k==="bell"&&Math.abs(j[0]-1.6)<ee.w/2+2.1&&Math.abs(j[1])<ee.d/2+.7&&(S=Math.max(S,ee.y+.24))}return{g:S,w:P}},i.wall=(g,T,d=0,S)=>i.solids.find(P=>{if(P===S||Math.abs(P.x-g)>40||Math.abs(P.z-T)>40)return!1;let B=z(P,g,T);return P.k==="palapa"?Math.hypot(B[0],B[1])<P.w/2-1.6+d:Math.abs(B[0])<P.w/2+d&&Math.abs(B[1])<P.d/2+d}),i.blocked=(g,T,d=.35)=>{for(let S of i.solids){if(Math.abs(S.x-g)>40||Math.abs(S.z-T)>40)continue;let P=z(S,g,T);if(S.k==="palapa"?Math.hypot(P[0],P[1])<S.w/2-1.6+d:Math.abs(P[0])<S.w/2+d&&Math.abs(P[1])<S.d/2+d)return!0}return i.amate&&Math.hypot(i.amate.x-g,i.amate.z-T)<1.5+d?!0:!R(g,T,8,S=>{let P=i.trunk(S);return!P||Math.hypot(u.x[S]-g,u.z[S]-T)>P+d})},i.free=(g,T,d)=>{let S=i.body;for(let P=0;P<60;P+=P<4?.5:1)for(let B=0;B<Math.max(1,P*4);B++){let ee=B/Math.max(1,P*4)*6.2832+.7,j=g+Math.cos(ee)*P,H=T+Math.sin(ee)*P;if(Math.abs(j)>555||Math.abs(H)>635||i.blocked(j,H,.3))continue;let y=i.under(j,H);if(d){if(y.w-y.g>1.1&&S.clear(j,H,y.w-.2,y.w+.3))return[j,H]}else if(y.w<-20){let x=S.stand(j,H);if(x!==null&&S.leave(j,H,x))return[j,H,x]}}return d?i.free(g,T):[g,T]};let w=e.cl,U=w.length/4;i.river={n:U,at(g){let T=o(g/2,0,U-1.001),d=T|0,S=T-d,P=B=>w[d*4+B]*(1-S)+w[d*4+4+B]*S;return{x:P(0),z:P(1),l:P(2),w:P(3)}},len:(U-1)*2,near(g,T){let d=1e9,S=0;for(let P=0;P<U;P++){let B=(w[P*4]-g)**2+(w[P*4+1]-T)**2;B<d&&(d=B,S=P)}return[S*2,Math.sqrt(d)]}};{let g=i.phone?170:340,T=new Float32Array((g+26)*4),d=new Float32Array((g+26)*4),S=77,P=0,B=0,ee=()=>(S=S*16807%2147483647)/2147483647;for(;P<g&&B++<4e3;){let j=10+ee()*(i.river.len-60),H=(ee()-.5)*1.3,y=2+Math.floor(ee()*7);for(let x=0;x<y&&P<g;x++){let b=j+(ee()-.5)*5,I=i.river.at(b),N=i.river.at(b+3),q=N.x-I.x,W=N.z-I.z,C=Math.hypot(q,W)||1;q/=C,W/=C;let V=H*I.w*.8+(ee()-.5)*2,M=I.x-W*V,k=I.z+q*V,K=i.hAt(M,k),F=i.lvAt(M,k);F<-20||F-K<.8||(T.set([M,K+.25+(F-K-.55)*Math.pow(ee(),1.5),k,F],P*4),d.set([q,W,0,ee()],P*4),P++)}}for(let j=0;j<400&&P<g+26;j++){let H=85+ee()*9,y=6+ee()*11.5,x=i.hAt(H,y),b=i.lvAt(H,y);if(b<-20||b-x<.35)continue;let I=ee()*6.283;T.set([H,b-.12-ee()*Math.min(.3,(b-x)*.4),y,b],P*4),d.set([Math.cos(I),Math.sin(I),1,ee()],P*4),P++}i.fish={a:T,b:d,n:P}}}function iu(i){let e=[],t=[],n=[],s=(h,f)=>(e.push(h),t.push(f),n.push([]),e.length-1),a=(h,f,m=1)=>{let u=Math.hypot(e[h]-e[f],t[h]-t[f])*m;n[h].push([f,u]),n[f].push([h,u])},r=(h,f,m,u,_)=>{let c=Math.ceil(Math.hypot(m-h,u-f)/.8);for(let R=0;R<=c;R++){let v=h+(m-h)*R/c,p=f+(u-f)*R/c,z=i.under(v,p);if(z.w>-20&&z.w-z.g>.05&&R&&R<c||i.wall(v,p,.25,_))return!0}return!1},o=[];i.site.L.forEach((h,f)=>{if(h.walk===!1||h.walk===0)return;let m=-1;for(let u=0;u<h.p.length;u++){let _=h.p[u];if(u){let c=h.p[u-1],R=Math.max(1,Math.ceil(Math.hypot(_[0]-c[0],_[1]-c[1])/5));for(let v=1;v<=R;v++){let p=s(c[0]+(_[0]-c[0])*v/R,c[1]+(_[1]-c[1])*v/R);o[p]=[f,h.w],r(e[m],t[m],e[p],t[p])||a(m,p),m=p}}else m=s(_[0],_[1]),o[m]=[f,h.w]}});for(let h=0;h<e.length;h++)for(let f=h+1;f<e.length;f++)o[h][0]!==o[f][0]&&Math.hypot(e[h]-e[f],t[h]-t[f])<Math.max(4,(o[h][1]+o[f][1])/2+1.5)&&!r(e[h],t[h],e[f],t[f])&&a(h,f,1.05);let l=(h,f)=>{let m=[];for(let c=0;c<e.length;c++){let R=Math.hypot(e[c]-h,t[c]-f);R<110&&m.push([R,c])}m.sort((c,R)=>c[0]-R[0]);let u=[],_=i.wall(h,f);for(let c of m){if(u.length>5)break;r(h,f,e[c[1]],t[c[1]],_)||u.push(c)}return u.length?u:m.slice(0,1)};return(h,f,m,u)=>{{let d=i.under(h,f);if(d.w>-20&&d.w-d.g>.35){let S=1e9,P=-1;for(let B=0;B<e.length;B++){if(i.site.L[o[B][0]].c==="bridge")continue;let ee=Math.hypot(e[B]-h,t[B]-f);ee<S&&(S=ee,P=B)}P>=0&&(h=e[P],f=t[P])}}let _=l(h,f),c=new Map(l(m,u).map(d=>[d[1],d[0]*1.35])),R=new Float64Array(e.length).fill(1e12),v=new Int32Array(e.length).fill(-1),p=[],z=(d,S)=>{let P=p.length;for(p.push([d,S]);P;){let B=P-1>>1;if(p[B][0]<=d)break;p[P]=p[B],P=B}p[P]=[d,S]},X=()=>{let d=p[0],S=p.pop();if(p.length){let P=0;for(;;){let B=2*P+1;if(B>=p.length||(B+1<p.length&&p[B+1][0]<p[B][0]&&B++,p[B][0]>=S[0]))break;p[P]=p[B],P=B}p[P]=S}return d};for(let d of _){let S=d[0]*1.35;S<R[d[1]]&&(R[d[1]]=S,z(S,d[1]))}let w=1e12,U=-1;for(;p.length;){let[d,S]=X();if(!(d>R[S])){if(d>w)break;c.has(S)&&d+c.get(S)<w&&(w=d+c.get(S),U=S);for(let[P,B]of n[S])d+B<R[P]&&(R[P]=d+B,v[P]=S,z(d+B,P))}}if(U<0)return null;let g=[[m,u]];for(let d=U;d>=0;d=v[d])g.push([e[d],t[d]]);for(g.push([h,f]),g.reverse();g.length>2;){let d=g[g.length-1],S=g[g.length-2],P=Math.ceil(Math.hypot(d[0]-S[0],d[1]-S[1])/.6),B=P;for(let ee=1;ee<=P;ee++){let j=S[0]+(d[0]-S[0])*ee/P,H=S[1]+(d[1]-S[1])*ee/P,y=i.under(j,H);if(y.w>-20&&y.w>y.g||i.wall(j,H,.2)){B=ee-1;break}}if(B===P)break;if(B<1){if(g.pop(),i.under(S[0],S[1]).w<-20)break;continue}g[g.length-1]=[S[0]+(d[0]-S[0])*B/P,S[1]+(d[1]-S[1])*B/P];break}let T=0;for(let d=1;d<g.length;d++)T+=Math.hypot(g[d][0]-g[d-1][0],g[d][1]-g[d-1][1]);return{p:g,len:T,min:Math.max(1,Math.round(T/75))}}}var ei=(i,e,t)=>i<e?e:i>t?t:i;var su=[[0,0],[.17,0],[-.17,0],[0,.17],[0,-.17],[.12,.12],[-.12,.12],[.12,-.12],[-.12,-.12]];function au(i){let e=[],t={};t.add=R=>{let v=0;for(let T in R)v+=R[T].k.length;let p=new Float32Array(v);v=0;for(let T in R)p.set(R[T].k,v),v+=R[T].k.length,R[T].k=[];let z=new Uint32Array(700*700+1),X=T=>{for(let d=0;d<p.length;d+=9){let S=ei((Math.min(p[d],p[d+3],p[d+6])- -700)/2|0,0,699),P=ei((Math.max(p[d],p[d+3],p[d+6])- -700)/2|0,0,699),B=ei((Math.min(p[d+2],p[d+5],p[d+8])- -700)/2|0,0,699),ee=ei((Math.max(p[d+2],p[d+5],p[d+8])- -700)/2|0,0,699);for(let j=B;j<=ee;j++)for(let H=S;H<=P;H++)T(j*700+H,d)}};X(T=>{z[T+1]++});for(let T=0;T<700*700;T++)z[T+1]+=z[T];let w=z.slice(0,-1),U=new Uint32Array(z[700*700]);X((T,d)=>{U[w[T]++]=d});let g={v:p,start:z,list:U,on:!0};return e.push(g),g};let n=(R,v,p,z)=>{let X=ei((R-p- -700)/2|0,0,699),w=ei((R+p- -700)/2|0,0,699),U=ei((v-p- -700)/2|0,0,699),g=ei((v+p- -700)/2|0,0,699);for(let T of e)if(T.on)for(let d=U;d<=g;d++)for(let S=X;S<=w;S++)for(let P=T.start[d*700+S],B=T.start[d*700+S+1];P<B;P++)z(T.v,T.list[P])};t.land=(R,v)=>{let p=i.poolAt(R,v);if(p)return{g:p.y-p.d,w:p.lv};let z=i.hAt(R,v),X=i.lvAt(R,v);return{g:z,w:X>-20&&X>z?X:-30}};let s=(R,v,p,z)=>{let X=-1e9;return n(R,v,0,(w,U)=>{let g=w[U],T=w[U+2],d=w[U+3],S=w[U+5],P=w[U+6],B=w[U+8],ee=(d-g)*(B-T)-(P-g)*(S-T);if(Math.abs(ee)<1e-7)return;let j=((R-g)*(B-T)-(P-g)*(v-T))/ee,H=((d-g)*(v-T)-(R-g)*(S-T))/ee;if(j<-1e-4||H<-1e-4||j+H>1.0001)return;let y=w[U+4]-w[U+1],x=w[U+7]-w[U+1],b=y*(B-T)-(S-T)*x,I=(d-g)*x-y*(P-g);if(Math.abs(ee)<z*Math.hypot(b,ee,I))return;let N=w[U+1]+j*y+H*x;N<=p&&N>X&&(X=N)}),X};t.floor=(R,v,p,z=.34)=>{let X=-1e9;for(let w of su)X=Math.max(X,s(R+w[0],v+w[1],p,z));return Math.max(X,t.land(R,v).g)},t.roof=(R,v,p)=>{let z=1e9;for(let X of su)n(R+X[0],v+X[1],0,(w,U)=>{let g=R+X[0],T=v+X[1],d=w[U],S=w[U+2],P=w[U+3],B=w[U+5],ee=w[U+6],j=w[U+8],H=(P-d)*(j-S)-(ee-d)*(B-S);if(Math.abs(H)<1e-7)return;let y=((g-d)*(j-S)-(ee-d)*(T-S))/H,x=((P-d)*(T-S)-(g-d)*(B-S))/H;if(y<-1e-4||x<-1e-4||y+x>1.0001)return;let b=w[U+1]+y*(w[U+4]-w[U+1])+x*(w[U+7]-w[U+1]);b>=p&&b<z&&(z=b)});return z};let a=[0,0,0],r=new Float64Array(8),o=new Float64Array(8),l=new Float64Array(8),h=new Float64Array(8),f=new Float64Array(8),m=new Float64Array(8),u=(R,v,p,z,X,w,U,g,T)=>{let d=0;for(let S=0;S<R;S++){let P=(S+1)%R,B=(X[S]-v)*p,ee=(X[P]-v)*p;if(B>=0&&(U[d]=z[S],g[d]=X[S],T[d++]=w[S]),B>=0!=ee>=0){let j=B/(B-ee);U[d]=z[S]+(z[P]-z[S])*j,g[d]=v,T[d++]=w[S]+(w[P]-w[S])*j}}return d},_=(R,v,p,z,X,w,U)=>{for(let j=0;j<3;j++)r[j]=R[v+j*3],o[j]=R[v+j*3+1],l[j]=R[v+j*3+2];if(Math.min(r[0],r[1],r[2])>p+U||Math.max(r[0],r[1],r[2])<p-U||Math.min(l[0],l[1],l[2])>z+U||Math.max(l[0],l[1],l[2])<z-U||Math.min(o[0],o[1],o[2])>=w||Math.max(o[0],o[1],o[2])<=X)return!1;let g=u(3,X,1,r,o,l,h,f,m);if(!g||(g=u(g,w,-1,h,f,m,r,o,l),!g))return!1;let T=1e9,d=0,S=0,P=0,B=0;for(let j=0;j<g;j++){let H=(j+1)%g,y=r[H]-r[j],x=l[H]-l[j],b=y*y+x*x,I=b>1e-12?ei(((p-r[j])*y+(z-l[j])*x)/b,0,1):0,N=p-r[j]-y*I,q=z-l[j]-x*I,W=N*N+q*q;W<T&&(T=W,d=N,S=q);let C=y*(z-l[j])-x*(p-r[j]);b>1e-12&&(C>1e-9?P++:C<-1e-9&&B++)}T=Math.sqrt(T);let ee=g>2&&!(P&&B)&&(P||B);return!ee&&T>=U?!1:(a[0]=ee?-d:d,a[1]=ee?-S:S,a[2]=ee?-T:T,!0)},c={x:0,z:0};return t.push=(R,v,p,z,X=.28)=>{c.x=R,c.z=v;for(let w=0;w<6;w++){let U=0;if(n(c.x,c.z,X+.02,(g,T)=>{if(!_(g,T,c.x,c.z,p,z,X))return;let d=X-a[2];if(d<1e-4)return;let S=Math.hypot(a[0],a[1]),P,B;if(S>1e-6)P=a[0]/S,B=a[1]/S;else{let ee=g[T+3]-g[T],j=g[T+5]-g[T+2],H=g[T+6]-g[T],y=g[T+8]-g[T+2];S=Math.hypot(ee,j)>Math.hypot(H,y)?Math.hypot(ee,j):Math.hypot(H,y);let x=Math.hypot(ee,j)>=S;P=-(x?j:y)/(S||1),B=(x?ee:H)/(S||1)}c.x+=P*(d+1e-4),c.z+=B*(d+1e-4),U=Math.max(U,d)}),i.trunksNear(c.x,c.z,(g,T,d,S)=>{if(p>S)return;let P=c.x-g,B=c.z-T,ee=Math.hypot(P,B)||1e-6,j=d+X-ee;j>1e-4&&(c.x+=P/ee*(j+1e-4),c.z+=B/ee*(j+1e-4),U=Math.max(U,j))}),U<.004)return!0}return!1},t.at=c,t.clear=(R,v,p,z,X=.28)=>{let w=!0;return n(R,v,X+.02,(U,g)=>{w&&_(U,g,R,v,p,z,X)&&X-a[2]>.006&&(w=!1)}),w&&i.trunksNear(R,v,(U,g,T,d)=>{p<d&&Math.hypot(R-U,v-g)<T+X-.006&&(w=!1)}),w},t.stand=(R,v,p=1e9)=>{let z=t.floor(R,v,p===1e9?i.under(R,v).g+.3:p);return!t.clear(R,v,z+.46,z+1.72-.03)||t.roof(R,v,z+.9)<z+1.72?null:z},t.leave=(R,v,p)=>{let z=0;for(let X=0;X<12;X++){let w=Math.cos(X*.5236),U=Math.sin(X*.5236),g=R,T=v,d=p,S=!0;for(let P=1;P<=24&&S;P++){let B=g+w*.1,ee=T+U*.1;if(!t.push(B,ee,d+.46,d+1.72-.03)||(c.x-g)*w+(c.z-T)*U<.02)S=!1;else{g=c.x,T=c.z;let j=t.floor(g,T,d+.46);if(j<d-1.2)break;d=j}}if(S&&Math.hypot(g-R,T-v)>1.6&&++z>1)return!0}return!1},t}var St=(i,e,t)=>i<e?e:i>t?t:i,Hl=i=>Math.atan2(Math.sin(i),Math.cos(i)),Xi=1.62;function ru(i){let e=i.camera,t=i.canvas,n=i.body,s={},a=new Map,r=new pe,o={mode:"map",speed:1,off:[0,0],want:[0,0]},l={x:10,z:-10,y:2,az:.62,el:.62,d:430},h={...l},f=null,m=0,u=0,_=0,c={x:0,z:0,y:0,yaw:0,pitch:0,vx:0,vy:0,vz:0,swim:!1,fly:!1,fast:!1,on:!0,held:!1,want:0,late:0,sink:0,edge:0,wl:-99,s:0,bob:0,yo:0,fov:0},R=null,v=null,p=9,z=1900,X=(M,k)=>{let K=Math.cos(M.el),F=[Math.sin(M.az),-Math.cos(M.az)];return k.set(M.x-F[0]*K*M.d,M.y+Math.sin(M.el)*M.d,M.z-F[1]*K*M.d),k},w=(M,k,K)=>{k+=o.off[0],K+=o.off[1];let F=Math.tan(e.fov*Math.PI/360),L=(k/innerWidth*2-1)*F*e.aspect,te=(1-K/innerHeight*2)*F,ae=X(M,r),J=Math.sin(M.az),E=Math.cos(M.az),D=Math.sin(M.el),$=Math.cos(M.el),ne=[J*$,-D,-E*$],re=[E,0,J],Y=[J*D,$,-E*D],oe=[ne[0]+re[0]*L+Y[0]*te,ne[1]+Y[1]*te,ne[2]+re[2]*L+Y[2]*te],de=(M.y-ae.y)/oe[1];return(!(de>0)||de>M.d*3.2)&&(de=M.d*3.2/Math.hypot(...oe)),[ae.x+oe[0]*de,ae.z+oe[2]*de]},U=M=>{M.x=St(M.x,-620,560),M.z=St(M.z,-690,680),M.d=St(M.d,p,z),M.el=St(M.el,.1,Math.PI/2-5e-4)},g=(M,k,K)=>{let F=St(l.d*M,p,z);M=F/l.d;let L=w(l,k,K);l.x=L[0]+(l.x-L[0])*M,l.z=L[1]+(l.z-L[1])*M,l.d=F,U(l),f=null},T=(M,k)=>{l.az+=M,l.el+=k,U(l),f=null},d=(M,k)=>{let K=e.fov/innerHeight*Math.PI/180*1.15;c.yaw+=M*K,c.pitch=St(c.pitch+k*K,-1.45,1.45),i.touched()},S=null,P=null;t.addEventListener("contextmenu",M=>M.preventDefault()),t.addEventListener("pointerdown",M=>{t.focus({preventScroll:!0}),M.pointerType!=="mouse"&&M.isPrimary&&a.clear();try{t.setPointerCapture(M.pointerId)}catch{}a.set(M.pointerId,{x:M.clientX,y:M.clientY,x0:M.clientX,y0:M.clientY,t:performance.now(),b:M.button,turn:M.button===2||M.button===1||M.shiftKey||M.ctrlKey||M.metaKey}),m=u=0,i.touched(),o.mode==="map"&&(f=null,Object.assign(l,{...h,y:l.y}),a.size===1&&(P={a:w(l,M.clientX,M.clientY)}),S=null)}),t.addEventListener("pointermove",M=>{let k=a.get(M.pointerId);if(!k)return;let K=M.clientX-k.x,F=M.clientY-k.y,L=a.size===2?[...a.values()].map(te=>({...te})):null;if(k.x=M.clientX,k.y=M.clientY,i.touched(),o.mode!=="map"){d(K,F);return}if(a.size===1)if(k.turn)T(K*.0052,F*.0045);else{let te=w(l,M.clientX,M.clientY),ae=P.a[0]-te[0],J=P.a[1]-te[1];l.x+=ae,l.z+=J,U(l);let E=performance.now(),D=Math.max(E-(P.t||E-16),4)/1e3;P.t=E,m=m*.6+ae/D*.4,u=u*.6+J/D*.4}else if(a.size===2){let[te,ae]=[...a.values()],[J,E]=L;S||(S={k:null,x:(te.x0+ae.x0)/2,y:(te.y0+ae.y0)/2});let D=[(te.x+ae.x)/2,(te.y+ae.y)/2],$=[(J.x+E.x)/2,(J.y+E.y)/2],ne=Math.hypot(te.x-ae.x,te.y-ae.y),re=Math.hypot(J.x-E.x,J.y-E.y);if(!S.k){let Y=[te.x-te.x0,te.y-te.y0],oe=[ae.x-ae.x0,ae.y-ae.y0],de=Math.hypot(...Y),ue=Math.hypot(...oe);if(Math.min(de,ue)>4||Math.max(de,ue)>24){let Ae=Y[1]*oe[1]>0&&Math.abs(Y[1])>Math.abs(Y[0])*1.4&&Math.abs(oe[1])>Math.abs(oe[0])*1.4&&Math.abs(Y[1]-oe[1])<Math.max(Math.abs(Y[1]),Math.abs(oe[1]))*.7;S.k=Ae?"tilt":"zoom"}}if(S.k==="tilt")T(0,(D[1]-$[1])*.0055);else if(S.k==="zoom"){let Y=w(l,$[0],$[1]);g(re/Math.max(ne,1),D[0],D[1]);let oe=Hl(Math.atan2(ae.y-te.y,ae.x-te.x)-Math.atan2(E.y-J.y,E.x-J.x)),de=w(l,D[0],D[1]);l.x+=Y[0]-de[0],l.z+=Y[1]-de[1];let ue=Math.cos(-oe),Ae=Math.sin(-oe),me=l.x-Y[0],ie=l.z-Y[1];l.x=Y[0]+me*ue-ie*Ae,l.z=Y[1]+me*Ae+ie*ue,l.az-=oe,U(l)}}});let B=M=>{let k=a.get(M.pointerId);if(a.delete(M.pointerId),!!k)if(a.size===1){let K=[...a.values()][0];P={a:w(l,K.x,K.y)},m=u=0,S=null}else a.size||((performance.now()-(P?.t||0)>70||k.turn)&&(m=u=0),Math.hypot(M.clientX-k.x0,M.clientY-k.y0)<6&&performance.now()-k.t<350&&k.b===0&&M.type==="pointerup"&&(m=u=0,o.onTap?.(M.clientX,M.clientY)),P=null)};t.addEventListener("pointerup",B),t.addEventListener("pointercancel",B),t.addEventListener("wheel",M=>{if(M.preventDefault(),i.touched(),o.mode!=="map")return;let k=M.deltaMode===1?18:M.deltaMode===2?400:1;if(M.shiftKey&&!M.ctrlKey){T((M.deltaX||M.deltaY)*k*.003,0);return}g(Math.exp(St(M.deltaY*k*(M.ctrlKey?.011:.0016),-.6,.6)),M.clientX,M.clientY)},{passive:!1}),t.addEventListener("dblclick",M=>{o.mode==="map"&&g(.5,M.clientX,M.clientY)});let ee=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"");addEventListener("keydown",M=>{if(ee()||M.metaKey||M.altKey||M.ctrlKey||M.target.closest?.("dialog"))return;let k=M.code;if(!(/Arrow|Space/.test(k)&&M.target.closest?.("#left"))){if(M.code==="KeyF"&&!M.repeat&&o.mode!=="float"){M.preventDefault(),o.fly();return}if(/^(Key[WASDQECR]|Arrow|Shift|Space|Equal|Minus|Numpad(Add|Subtract))/.test(k)){if(k==="Space"&&o.mode!=="walk"&&document.activeElement?.tagName==="BUTTON")return;s[k]=1,i.touched(),/Arrow|Space/.test(k)&&M.preventDefault()}}}),addEventListener("keyup",M=>{delete s[M.code],M.key==="Shift"&&(delete s.ShiftLeft,delete s.ShiftRight)}),addEventListener("blur",()=>{for(let M in s)delete s[M];a.clear(),R=null,v=null,P=null});let j=2.5,H=6.5,y=14,x=5.4,b=1.12,I=(M,k,K)=>{let F=n.floor(M,k,K+.46);return F>K+.02&&(n.roof(M,k,F+.9)<F+1.72||!n.clear(M,k,F+.46,F+1.72-.03,.2))?n.floor(M,k,K+.02):F},N=M=>{if(n.clear(c.x,c.z,M+.46,M+1.72-.03))return!0;if(!n.push(c.x,c.z,M+.46,M+1.72-.03))return!1;let k=n.at.x-c.x,K=n.at.z-c.z,F=Math.hypot(k,K);if(F>1.3)return!1;let L=Math.min(1,.13/F);return c.x+=k*L,c.z+=K*L,!0},q=(M,k,K)=>{let F=k,L=K;R&&(F+=R[0],L-=R[1]);let te=Math.hypot(F,L);te>1&&(F/=te,L/=te);let ae=te>.02,J=ae&&(s.ShiftLeft||s.ShiftRight||o.run||R&&Math.hypot(...R)>.97),E=Math.sin(c.yaw),D=Math.cos(c.yaw),$=s.Space||v==="up",ne=s.KeyC||v==="down";if(c.fast=!!J&&!c.swim,c.fly){let ce=(J?H:j)*2,fe=Math.cos(c.pitch),Re=1-Math.exp(-M*9),De=(-E*L*fe+D*F)*ce,_e=(-D*L*fe-E*F)*ce,Te=L*Math.sin(c.pitch)*ce+(($||s.KeyE?1:0)-(ne||s.KeyQ?1:0))*ce*.8;c.vx+=(De-c.vx)*Re,c.vz+=(_e-c.vz)*Re,c.vy+=(Te-c.vy)*Re,c.x=St(c.x+c.vx*M,-556,556),c.z=St(c.z+c.vz*M,-636,636);let Z=n.land(c.x,c.z).g+.4;c.y=St(c.y+c.vy*M,Z,420),c.y===Z&&c.vy<0&&(c.vy=0),c.yo=0,c.swim=!1,c.wl=-99;return}let re=n.land(c.x,c.z);if(c.wl=re.w,c.swim){let ce=J?3.4:1.7,fe=Math.cos(c.pitch),Re=c.y<re.w-.3,De=L>0&&c.pitch<-.38,_e=Re?fe:1,Te=(-E*L*_e+D*F)*ce,Z=(-D*L*_e-E*F)*ce,ve=0;L&&(Re||De)&&(ve+=Math.sin(c.pitch)*L*ce),($||s.KeyE)&&(ve+=1.6),(ne||s.KeyQ)&&(ve-=1.6);let[ge,Ee]=i.river.near(c.x,c.z);if(Ee<18){let Fe=i.river.at(ge),Ce=i.river.at(ge+4),ze=Math.hypot(Ce.x-Fe.x,Ce.z-Fe.z)||1,Oe=.28*St(8/Math.max(Fe.w,3),.3,1.3)*(ae?1:.6);Te+=(Ce.x-Fe.x)/ze*Oe,Z+=(Ce.z-Fe.z)/ze*Oe}c.sink>0&&(c.sink-=M,ve+=c.vy,c.vy*=Math.exp(-M*3.2),c.sink<.6&&(ve+=1.8));let Pe=Math.max(1,Math.ceil(Math.hypot(Te,Z)*M/.1));for(let Fe=0;Fe<Pe;Fe++){let Ce=c.x+Te*M/Pe,ze=c.z+Z*M/Pe;if(Math.abs(Ce)>556||Math.abs(ze)>636)break;let Oe=n.land(Ce,ze);if(Oe.w<-20||Oe.g>c.y-.3||!n.push(Ce,ze,c.y-.35,c.y+.1))break;let Je=n.land(n.at.x,n.at.z);if(Je.w<-20||Je.g>c.y-.3)break;c.x=n.at.x,c.z=n.at.z}let Ne=n.land(c.x,c.z),ke=Ne.w>-20?Ne.w:re.w,se=ke+.16,be=c.y+ve*M;be>se-.22&&!ne&&!s.KeyQ&&!De&&!(c.sink>0)&&(be+=(se-be)*Math.min(1,M*4));let Me=n.roof(c.x,c.z,c.y-.1);be=Math.min(be,se,Me-.14),be=Math.max(be,n.floor(c.x,c.z,c.y-.2)+.35),c.y=be,c.yo=0,c.wl=ke;let Le=n.floor(c.x,c.z,c.y-.2);if(ke-Le<b-.08&&be>ke-.9&&n.clear(c.x,c.z,Le+.46,Le+1.72-.03))c.swim=!1,c.on=!0,c.vy=0,c.sink=0,c.yo=c.y-(Le+Xi),c.vx=Te,c.vz=Z;else if(ae&&be>ke-.6){let Fe=Math.hypot(Te,Z)||1,Ce=-E*L+D*F,ze=-D*L-E*F,Oe=Math.hypot(Ce,ze)||1,Je=!1;for(let tt of[.42,.6,.85,1.1]){let It=c.x+Ce/Oe*tt,Gt=c.z+ze/Oe*tt,Tn=n.floor(It,Gt,ke+1.05);if(Tn>ke-b+.1&&n.clear(It,Gt,Tn+.46,Tn+1.72-.03)&&n.roof(It,Gt,Tn+.9)>Tn+1.72){c.edge+=M,Je=!0,c.edge>(Tn>ke+.45&&!$?.35:.12)&&(c.x=It,c.z=Gt,c.yo=c.y-(Tn+Xi),c.swim=!1,c.on=!0,c.vy=0,c.vx=c.vz=0,c.edge=0);break}}Je||(c.edge=0)}else c.edge=0;return}let Y=c.y-Xi-c.yo,oe=re.w-Y,de=(J?H:j)*(oe>.35?.55:1),ue=1-Math.exp(-M*(c.on?13:3.2)),Ae=(-E*L+D*F)*de,me=(-D*L-E*F)*de;(c.on||ae)&&(c.vx+=(Ae-c.vx)*ue,c.vz+=(me-c.vz)*ue),$&&!c.held&&(c.want=.13),c.held=$,c.want-=M,c.late=c.on?.1:c.late-M,c.want>0&&c.late>0&&(c.vy=x,c.on=!1,c.late=c.want=0),c.on||(c.vy=Math.max(c.vy-y*M,-32));let ie=c.x,Ie=c.z,Ue=Math.max(1,Math.ceil(Math.hypot(c.vx,c.vz)*M/.1)),G=(ce,fe)=>{if(ce===c.x&&fe===c.z||!n.push(ce,fe,Y+.46,Y+1.72-.03))return!1;let Re=n.at.x,De=n.at.z;if(Math.hypot(Re-ce,De-fe)>.3||Math.abs(Re)>556||Math.abs(De)>636)return!1;let _e=n.land(Re,De),Te=c.on?I(Re,De,Y):_e.g;return _e.g>Y+.46+.3&&_e.w<_e.g||c.on&&Te>Y+.04&&Te>_e.g+.02&&n.floor(Re,De,Te+.01,.62)<Te-.03?!1:(c.x=Re,c.z=De,c.on?Te<Y-.46-.04?(c.on=!1,c.vy=0):(c.yo+=Y-Te,Y=Te):_e.g>Y&&(c.yo+=Y-_e.g,Y=_e.g,c.vy<=0&&(c.on=!0,c.vy=0)),!0)};for(let ce=0;ce<Ue;ce++){let fe=c.vx*M/Ue,Re=c.vz*M/Ue;if(!G(c.x+fe,c.z+Re)&&!(Math.abs(fe)>Math.abs(Re)?G(c.x+fe,c.z)||G(c.x,c.z+Re):G(c.x,c.z+Re)||G(c.x+fe,c.z)))break}let A=Math.hypot(c.x-ie,c.z-Ie);if(M>0){let ce=1-Math.exp(-M*20);c.vx+=((c.x-ie)/M-c.vx)*ce,c.vz+=((c.z-Ie)/M-c.vz)*ce}if(c.on){c.bob+=A*2.6;let ce=I(c.x,c.z,Y);if(ce<Y-.46-.04)c.on=!1,c.vy=0;else{c.yo+=Y-ce,Y=ce,N(Y);let fe=n.land(c.x,c.z).g;fe>Y&&(c.yo+=Y-fe,Y=fe)}}else{let ce=Y+c.vy*M;if(c.vy>0){let fe=n.roof(c.x,c.z,Y+1.72-.35);ce+1.72>fe&&(ce=Math.max(Math.min(ce,fe-1.72),Math.min(Y,ce)),c.vy=0)}else{let fe=I(c.x,c.z,Y);ce<=fe&&(c.yo+=Y-fe,i.still||(c.yo+=St(c.vy*.013,-.22,0)),ce=fe,c.on=!0,c.vy=0)}!N(ce)&&ce>Y&&(ce=Y,c.vy=0),Y=Math.max(ce,n.land(c.x,c.z).g)}let le=n.land(c.x,c.z);if(c.wl=le.w,le.w-Y>b&&le.w-le.g>b){let ce=c.vy;c.y=Y+Xi+c.yo,c.swim=!0,c.on=!1,c.sink=ce<-3?1.3:0,c.vy=ce<-3?Math.max(ce,-11)*.55:0,c.sink<=0&&(c.y=Math.max(c.y,le.w-.2)),c.yo=0,c.y=Math.min(c.y,le.w+.16);return}c.yo=Math.abs(c.yo)<.002?0:c.yo*Math.exp(-M*(c.on?11:7)),c.yo=St(c.yo,-1.1,1.4),c.y=Y+Xi+c.yo},W=()=>{c.vx=c.vz=c.vy=c.yo=0,c.on=!0,c.sink=c.edge=c.want=0,c.held=!0,c.late=.1},C=(M,k,K)=>{c.x=M,c.z=k;let F=n.land(M,k),L=K??n.floor(M,k,i.under(M,k).g+.3);c.wl=F.w,c.swim=F.w-L>b,c.y=c.swim?F.w+.16:L+Xi,W()};o.fly=M=>{if(M=M===void 0?!(o.mode==="walk"&&c.fly):M,M){if(o.mode==="map"){let k=Math.max(i.hAt(h.x,h.z),1);c.x=St(h.x,-540,540),c.z=St(h.z,-620,620),c.y=k+St(h.d*.12,16,46),c.yaw=-h.az,c.pitch=-.24,W()}else o.mode==="float"&&(W(),c.y+=.6);c.fly=!0,c.swim=!1,o.mode="walk",c.vy=c.fly&&c.on?2:0,c.on=!1}else if(c.fly){c.fly=!1;let k=c.y-Xi,K=!i.blocked(c.x,c.z,.05)&&n.clear(c.x,c.z,k+.46,k+1.72-.03);if(W(),!K){let F=n.land(c.x,c.z);if(F.w-F.g>b&&c.y<F.w+.3)K=!0;else{let L=i.free(c.x,c.z);C(L[0],L[1],L[2])}}K&&(c.on=!1,c.late=0)}o.onMode?.()},o.flyTo=(M,k,K,F={})=>{let L=F.y??Math.max(i.hAt(M,k),1),te={x:M,z:k,y:L,d:K,az:F.az??l.az,el:F.el??St(l.el,.55,.95)};te.az=h.az+Hl(te.az-h.az);let ae=Math.hypot(te.x-h.x,te.z-h.z);f={a:{...h},b:te,t:0,T:F.now?.001:St(.9+ae/420,1,2.6),h:St(ae*.55,0,420)},Object.assign(l,te),U(l),i.still&&(f.T=.001)},o.fit=(M,k,K={})=>{let F=o.off;o.off=o.want;let L={x:0,z:0,y:2,az:K.az??l.az,el:K.el??.95,d:60},te=Math.tan(21*Math.PI/180),ae=innerWidth/innerHeight;for(let re of M)L.x+=re[0]/M.length,L.z+=re[1]/M.length;L.y=Math.max(i.hAt(L.x,L.z),1);let J=new pe,E=()=>{let re=X(L,J),Y=Math.sin(L.az),oe=Math.cos(L.az),de=Math.sin(L.el),ue=Math.cos(L.el),Ae=1e9,me=-1e9,ie=1e9,Ie=-1e9;for(let Ue of M){let G=Ue[0]-re.x,A=Math.max(i.hAt(Ue[0],Ue[1]),1)-re.y,le=Ue[1]-re.z,ce=Math.max(G*Y*ue-A*de-le*oe*ue,1),fe=((G*oe+le*Y)/(ce*te*ae)+1)/2*innerWidth-o.off[0],Re=(1-(G*Y*de+A*ue-le*oe*de)/(ce*te))/2*innerHeight-o.off[1];Ae=Math.min(Ae,fe),me=Math.max(me,fe),ie=Math.min(ie,Re),Ie=Math.max(Ie,Re)}return[Ae,ie,me,Ie]},D=[(k[0]+k[2])/2,(k[1]+k[3])/2],$=Math.max(k[2]-k[0],60),ne=Math.max(k[3]-k[1],60);for(let re=0;re<24;re++){let Y=E(),oe=Math.max((Y[2]-Y[0])/$,(Y[3]-Y[1])/ne);L.d=St(L.d*St(oe,.5,2),70,z),Y=E();let de=w(L,(Y[0]+Y[2])/2,(Y[1]+Y[3])/2),ue=w(L,D[0],D[1]);L.x+=de[0]-ue[0],L.z+=de[1]-ue[1]}o.off=F,o.flyTo(L.x,L.z,L.d*1.03,{az:L.az,el:L.el,y:L.y})},o.home=()=>innerWidth<innerHeight?o.flyTo(-20,40,980,{az:.5,el:.92,y:2}):o.flyTo(14,18,560,{az:.6,el:.6,y:2}),o.plan=()=>o.isPlan()?o.flyTo(l.x,l.z,l.d,{az:l.az,el:.72,y:l.y}):o.flyTo(l.x,l.z,l.d,{az:0,el:Math.PI/2,y:l.y}),o.isPlan=()=>l.el>1.5,o.north=()=>o.flyTo(l.x,l.z,l.d,{az:0,el:l.el,y:l.y}),o.zoom=M=>o.flyTo(l.x,l.z,St(l.d*M,p,z),{az:l.az,el:l.el,y:l.y}),o.walkAt=(M,k,K,F,L)=>{M=St(M,-548,548),k=St(k,-628,628);let te=i.under(M,k),ae=L&&te.w-te.g>.3&&n.clear(M,k,te.w-.2,te.w+.3)&&(te.w-te.g>b||n.stand(M,k)!==null)?[M,k]:i.free(M,k,L);c.fly=!1,C(ae[0],ae[1],ae[2]),c.yaw=K===void 0?-h.az:-Math.atan2(K-c.x,-(F-c.z)),c.pitch=L?-.12:-.03,K!==void 0&&Math.hypot(K-c.x,F-c.z)<2&&(c.yaw=-h.az),o.mode="walk",m=u=0,o.onMode?.()},o.walk=()=>{if(c.fly&&o.mode==="walk"){o.fly(!1);return}if(o.mode==="map")o.walkAt(h.x,h.z);else if(o.mode==="float"){let M=n.land(c.x,c.z);if(M.w-M.g>b)C(c.x,c.z);else{let k=i.free(c.x,c.z);C(k[0],k[1],k[2])}o.mode="walk",o.onMode?.()}},o.float=M=>{c.fly=!1,o.mode="float",c.s=M??12,o.speed=1;let k=i.river.at(c.s),K=i.river.at(c.s+14);c.yaw=-Math.atan2(K.x-k.x,-(K.z-k.z)),c.hd=c.yaw,c.pitch=-.05,o.onMode?.()},o.toMap=()=>{if(o.mode==="map")return;let M=c.x,k=c.z,K=c.fly?St(c.y-i.hAt(M,k),0,400):0;c.fly=!1,o.mode="map",Object.assign(h,{x:M,z:k,y:Math.max(i.hAt(M,k),1),az:-c.yaw,el:K>12?.9:.35,d:Math.max(14,K*1.2)}),o.flyTo(M,k,Math.max(170,K*1.5),{az:-c.yaw,el:.7}),o.onMode?.()},o.stick=M=>{R=M,i.touched()},o.press=M=>{v=M,i.touched()},o.state=()=>o.mode==="map"?{x:h.x,z:h.z,az:h.az,d:h.d,el:h.el}:{x:c.x,z:c.z,az:-c.yaw,swim:c.swim,fly:o.mode==="walk"&&c.fly,air:o.mode==="walk"&&!c.on&&!c.swim&&!c.fly,h:c.y,under:o.wet,s:c.s},o.settled=()=>!f,o.goal=l,o.eye=c,o.hit=(M,k)=>w(h,M,k);let V=M=>M<.5?4*M*M*M:1-Math.pow(-2*M+2,3)/2;return o.update=M=>{let k=Math.min(M,.2);M=Math.min(M,.05);let K=!1,F=(s.KeyD||s.ArrowRight?1:0)-(s.KeyA||s.ArrowLeft?1:0),L=(s.KeyW||s.ArrowUp?1:0)-(s.KeyS||s.ArrowDown?1:0);if(o.mode==="map"){if(F||L){let D=l.d*.75*M,$=Math.sin(l.az),ne=Math.cos(l.az);l.x+=(ne*F+$*L)*D,l.z+=($*F-ne*L)*D,U(l),f=null}if((s.KeyQ||s.KeyE)&&T(((s.KeyE?1:0)-(s.KeyQ?1:0))*M*1.3,0),(s.Equal||s.NumpadAdd)&&g(Math.exp(-M*1.5),innerWidth/2,innerHeight/2),(s.Minus||s.NumpadSubtract)&&g(Math.exp(M*1.5),innerWidth/2,innerHeight/2),!a.size&&Math.hypot(m,u)>l.d*.01){l.x+=m*M,l.z+=u*M;let D=Math.exp(-M*5);m*=D,u*=D,U(l)}else a.size||(m=u=0);if(!f){let D=Math.max(i.hAt(l.x,l.z),1);l.y+=(D-l.y)*(1-Math.exp(-M*2.2))}if(f){f.t+=M/f.T;let D=V(Math.min(f.t,1)),$=f.a,ne=f.b;for(let re of["x","z","y","az","el"])h[re]=$[re]+(ne[re]-$[re])*D;h.d=Math.exp(Math.log($.d)+(Math.log(ne.d)-Math.log($.d))*D)+f.h*Math.sin(Math.PI*D)*.6,f.t>=1&&(f=null,Object.assign(h,l))}else{let D=1-Math.exp(-M*(a.size?28:13));for(let $ in l)h[$]+=(l[$]-h[$])*D}X(h,e.position);let J=i.hAt(e.position.x,e.position.z)+1.6;if(e.position.y<J&&(e.position.y=J),h.el>1.45){let D=[Math.sin(h.az),-Math.cos(h.az)];e.up.set(D[0],0,D[1])}else e.up.set(0,1,0);e.lookAt(h.x,h.y,h.z);let E=St((e.position.y-i.hAt(e.position.x,e.position.z))*.12,.25,12);e.near=E,e.fov=42,e.far=9e3,o.wet=!1}else if(o.mode==="walk"){for(let $=k;$>1e-6;$-=.034)q(Math.min($,.034),F,L);let J=c.fly||i.still?0:c.swim?Math.sin(i.time*1.7)*.035*(c.y>c.wl-.1?1:.4):Math.sin(c.bob)*.022;e.position.set(c.x,c.y+J,c.z),e.up.set(0,1,0),e.rotation.set(c.pitch,c.yaw,0,"YXZ"),e.near=.06,e.far=c.fly?9e3:7e3;let E=(innerWidth<innerHeight?72:62)+(c.fast&&!i.still?5:0);c.fov=c.fov?c.fov+(E-c.fov)*(1-Math.exp(-M*7)):E,e.fov=c.fov;let D=n.land(c.x,c.z);o.wet=D.w>-20&&e.position.y<D.w-.015,o.level=D.w>-20?D.w:-99}else{let J=i.river.at(c.s),E=St(1.05*9/Math.max(J.w,4),.55,1.5)*o.speed;c.s+=E*M;let D=o.rideEnd;c.s>=D?(c.s=D,o.done||(o.done=!0,o.onEnd?.())):o.done=!1;let $=i.river.at(c.s),ne=i.river.at(c.s+10),re=-Math.atan2(ne.x-$.x,-(ne.z-$.z)),Y=Hl(re-c.hd)*(1-Math.exp(-M*.9*Math.max(1,o.speed*.7)));c.hd+=Y,a.size||(c.yaw+=Y);let oe=Math.sin(c.s*.05)*Math.min($.w*.22,2.2),de=-(ne.z-$.z)/10,ue=(ne.x-$.x)/10;c.x=$.x+de*oe,c.z=$.z+ue*oe,c.y=$.l+.78+Math.sin(i.time*1.3)*.03,e.position.set(c.x,c.y,c.z),e.up.set(0,1,0),e.rotation.set(c.pitch,c.yaw,Math.sin(i.time*.9)*.008,"YXZ"),e.near=.08,e.far=7e3,e.fov=innerWidth<innerHeight?74:64,o.wet=!1,o.level=$.l}let te=1-Math.exp(-M*7),ae=o.mode==="map"?o.want:[0,0];for(let J of[0,1])o.off[J]+=(ae[J]-o.off[J])*te,Math.abs(ae[J]-o.off[J])<.5&&(o.off[J]=ae[J]);return o.off[0]||o.off[1]?e.setViewOffset(innerWidth,innerHeight,o.off[0],o.off[1],innerWidth,innerHeight):e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld(),K},o}var Be=(i,e,t,n,s,a,r={})=>({id:i,c:e,x:t,z:n,en:{n:s[0],t:a[0]},es:{n:s[1]||s[0],t:a[1]},...r}),Ei={water:["Water","Agua","#1b8fa3"],land:["On land","En tierra","#4f8a35"],food:["Food","Comida","#d2662b"],stay:["Stay and events","Hospedaje y eventos","#8a5aa8"],service:["Services and access","Servicios y accesos","#4a5f78"],infra:["Power and canals","Luz y canales","#2f5fd0"],nature:["Trees and animals","\xC1rboles y animales","#8a6412"],event:["Events","Eventos","#b3245f"]},vo=[Be("borbollon","water",-88,-331,["Borboll\xF3n"],["The spring. Around 6,700 litres of water come up here each second, at about 23\xA0\xB0C all year. The river starts at this pool, which is up to 6.4 m deep.","El manantial. Aqu\xED brotan unos 6,700 litros de agua por segundo, a unos 23\xA0\xB0C todo el a\xF1o. El r\xEDo empieza en esta poza, que llega a 6.4 m de profundidad."],{p:10,d:70}),Be("brujo","water",-40,-201,["Rinc\xF3n Brujo"],["A bend of the river under the trees, between the spring and La Isla.","Un recodo del r\xEDo bajo los \xE1rboles, entre el manantial y La Isla."],{a:1,p:6,d:65}),Be("chica","water",-2,-150,["Poza Chica"],["Wide, calm water beside La Isla. Up to 3 m deep.","Un tramo ancho y tranquilo junto a La Isla. Hasta 3 m de profundidad."],{a:1,p:8,d:85}),Be("asoleadero","water",49,-72,["Asoleadero"],["A pale stone bank for lying in the sun, a little upstream of Poza Azul.","Una orilla de piedra clara para tomar el sol, un poco r\xEDo arriba de Poza Azul."],{p:6,d:55}),Be("pozaazul","water",42,-27,["Poza Azul"],["The deep blue pool in the middle of the park. The park says it is up to 10 m deep. A 2026 study measured 8.5 m.","La poza azul al centro del parque. El parque dice que llega a 10 m de profundidad. Un estudio de 2026 midi\xF3 8.5 m."],{p:10,d:62}),Be("infantil","water",-57,97,["Lago Infantil"],["A long, shallow lake for small children, always with an adult. Two slides stand in the water on artificial tree trunks.","Un lago largo y poco profundo para ni\xF1os peque\xF1os, siempre con un adulto. En el agua hay dos resbaladillas sobre troncos artificiales."],{p:7,d:100,k:"juegos resbaladilla tobogan slide playground ni\xF1os"}),Be("familiar","water",-34,196,["Alberca familiar"],["Heated pool for all ages. Pools open Monday to Friday 9:00 to 20:00, Saturday 8:00 to 22:00, Sunday 8:00 to 20:00. A day pass ends at 18:00.","Alberca climatizada para todas las edades. Horario de albercas: lunes a viernes 9:00 a 20:00, s\xE1bado 8:00 a 22:00, domingo 8:00 a 20:00. El Daypass termina a las 18:00."],{p:7,d:60,k:"albercas pools swimming pool piscina"}),Be("ninos","water",-87,208,["Small pool","Alberca chica"],["A small pool by the river bend.","Una alberca chica junto al recodo del r\xEDo."],{p:2,d:42,o:1,k:"albercas pools children ni\xF1os"}),Be("mas16","water",25,243,["Alberca +16"],["Heated round pool with red umbrellas. The park marks it \u201C+16 a\xF1os\u201D. Food and drinks here come from the Mercadito. A day pass ends at 18:00.","Alberca redonda y climatizada con sombrillas rojas. El parque la marca como \u201C+16 a\xF1os\u201D. Aqu\xED la comida y las bebidas llegan del Mercadito. El Daypass termina a las 18:00."],{p:7,d:55,s:[33,245,24,241],k:"albercas pools adults adultos"}),Be("estanque","water",-62,297,["Estanque"],["A narrow, still pond near Fuerte Bamb\xFA, with a small footbridge across it. It was once the fishing pond.","Un estanque angosto y quieto cerca de Fuerte Bamb\xFA, con un puente peque\xF1o. Antes se llamaba \u201CPesca recreativa\u201D."],{p:5,d:75,k:"pesca recreativa fishing"}),Be("buceo","water",86,-14,["Diving","Buceo"],["Guided dives in the river and diving courses. A tour lasts about 1 hour with an instructor and all the gear, and costs 1,100 pesos a person.","Buceo guiado en el r\xEDo y cursos. El recorrido dura cerca de 1 hora con instructor y equipo, y cuesta $1,100 por persona."],{p:5,d:40}),Be("rentas","water",84,-1,["Gear rental","Rentas"],["Rent water gear here in person, next to the Cafeter\xEDa and the Mini S\xFAper. There is no online rental. Lockers cost 80 pesos a day plus a 100 peso deposit, and phone lockers 55 (October 2026).","El equipo para el agua se renta aqu\xED en persona, junto a la Cafeter\xEDa y el Mini S\xFAper. No hay renta en l\xEDnea. Los lockers cuestan $80 por d\xEDa m\xE1s $100 de dep\xF3sito, y los de celular $55 (octubre de 2026)."],{p:6,d:40,k:"lockers casilleros kayak chaleco aletas"}),Be("isla","land",-42,-146,["La Isla"],["Shaded ground between two arms of the river, closed to visitors. The park set it aside for plant research.","Terreno con sombra entre dos brazos del r\xEDo, cerrado a los visitantes. El parque lo reserv\xF3 para el estudio de las plantas."],{n:1,p:7,d:90}),Be("spa","land",-18,-68,["Spa Nen\xFAfar"],["Massage and guided relaxation in a round pavilion. There was once a yoga spot between here and the river.","Masajes y relajaci\xF3n guiada en un pabell\xF3n redondo. Antes hab\xEDa un lugar de yoga entre el spa y el r\xEDo."],{p:7,d:45,k:"masaje massage yoga"}),Be("viveros","land",-106,-166,["Viveros"],["Nursery and vegetable garden. The plants go to the gardens and to reforestation.","Vivero y huerto. De aqu\xED salen las plantas para los jardines y la reforestaci\xF3n."],{a:1,p:5,d:55}),Be("futbol","land",-174,-3,["Football pitch","Cancha de f\xFAtbol"],["Grass pitch between the parking and the river.","Cancha de pasto entre el estacionamiento y el r\xEDo."],{p:6,d:95,s:[-164,-5,-146.7,-9],k:"cancha futbol soccer"}),Be("basket","land",-88,180,["Basketball court","Cancha de b\xE1squetbol"],["A hard court beside the small pool.","Una cancha de piso firme junto a la alberca chica."],{p:1,d:42,o:1}),Be("humedales","land",-350,393,["Humedales"],["Wetlands on the west side that shelter birds and other animals.","Humedales al poniente que dan refugio a aves y otros animales."],{n:1,p:6,d:140,s:[-350,431]}),Be("prado","land",56,132,["Central lawn","Jard\xEDn central"],["The largest open lawn on the east bank.","El jard\xEDn abierto m\xE1s grande de la orilla oriente."],{p:3,d:110,o:1}),Be("amates","food",67,33,["Los Amates"],["Restaurant for full meals under a high wooden roof. The park says people spend about 450 pesos each.","Restaurante de comida completa bajo un techo alto de madera. El parque calcula unos $450 por persona."],{p:8,d:48,k:"restaurante los amates restaurant"}),Be("r_pozaazul","food",32,-9.5,["Restaurante Poza Azul"],["Light food on a terrace over the water. A large tree trunk stands inside the dining room. About 250 pesos a person.","Comida ligera en una terraza sobre el agua. Dentro del comedor hay un gran tronco. Unos $250 por persona."],{p:9,d:45,s:[27,-9,42,-26]}),Be("cafeteria","food",84,-19,["Cafeter\xEDa"],["Coffee and snacks in the services building.","Caf\xE9 y antojos en el edificio de servicios."],{p:5,d:40}),Be("mercadito","food",24,192,["Mercadito"],["Several food stalls under one white tent, between the two main pools.","Varios puestos de comida bajo una carpa blanca, entre las dos albercas principales."],{p:7,d:42}),Be("hotel","stay",30,50,["Hotel Las Estacas"],["Rooms and suites from 3,875 pesos a night on weekdays. Arrive from 15:00, leave by 12:00.","Habitaciones y suites desde $3,875 por noche entre semana. Llegada desde las 15:00, salida a las 12:00."],{p:9,d:62}),Be("glamping","stay",191,272,["Glamping"],["Furnished tents, each with its own bathroom and hot water. From 3,125 pesos for two on weekdays. The park also shows films outdoors on a portable screen, at least once on this lawn.","Tiendas de campa\xF1a amuebladas, cada una con ba\xF1o propio y agua caliente. Desde $3,125 para dos entre semana. El parque tambi\xE9n pone pel\xEDculas al aire libre en una pantalla port\xE1til, al menos una vez en este jard\xEDn."],{p:9,d:95,k:"cine movie pelicula bajo las estrellas"}),Be("camping","stay",80,280,["Camping"],["Bring a tent. Daycamp covers a day in the park and a night: 860 pesos, or 615 under 1.25 m tall. The price changes with the date. Arrive between 8:00 and 21:00, leave by 18:00. Quiet from 23:00 to 7:00. There is a camping shop. Ask at the gate where it is. Older plans show a campfire ring here.","Trae tu casa de campa\xF1a. El Daycamp incluye un d\xEDa de parque y una noche: $860, o $615 si mides menos de 1.25 m. El precio cambia seg\xFAn la fecha. Entrada de 8:00 a 21:00, salida a las 18:00. Silencio de 23:00 a 7:00. Hay una tienda de campamento. Pregunta en la entrada d\xF3nde est\xE1. En planos antiguos hay aqu\xED un c\xEDrculo para fogatas."],{p:9,d:100,k:"camp shop tienda de campamento daycamp acampar tents fogata campfire"}),Be("quinta","stay",-208,242,["Quinta Margarita"],["Tile-roofed houses around an oval lawn, with a pool of their own. For groups and schools, 980 pesos a person. Free under 90 cm tall.","Casas de teja alrededor de un jard\xEDn ovalado, con alberca propia. Para grupos y escuelas, $980 por persona. Gratis si mides menos de 90 cm."],{p:9,d:105,k:"quinta margaritas"}),Be("fuerte","stay",-102,345,["Fuerte Bamb\xFA"],["Thatched houses around a garden, for groups. 925 pesos a person, 835 under 1.25 m tall, free under 90 cm.","Casas de palma alrededor de un jard\xEDn, para grupos. $925 por persona, $835 si mides menos de 1.25 m, gratis si mides menos de 90 cm."],{p:9,d:88}),Be("salon_fb","stay",-164,311,["Sal\xF3n Fuerte Bamb\xFA"],["The half-round hall with the red roof, for meals and events. The park\u2019s Mexican Night dinner was here in September 2026.","El sal\xF3n de media luna con techo rojo, para comidas y eventos. Aqu\xED fue la cena de la Noche Mexicana en septiembre de 2026."],{p:5,d:55,o:1,k:"red roofed hall techo rojo noche mexicana salon"}),Be("temazcal","land",-20,-79.5,["Temazcal"],["A sweat lodge: a low clay dome beside the lily pond, where steam and herbs warm the body. The spa offers it.","Una c\xFApula baja de barro junto al estanque de nen\xFAfares, con vapor y hierbas. Lo ofrece el spa."],{a:12,p:7,d:38,s:[-24,-76],k:"sweat lodge sauna vapor spa"}),Be("bioestanque","water",-28,45,["Bioestanque"],["A dark, planted pond with a rock fountain in the middle. Until about 2023 it was the north end of the Lago Infantil. A low arched crossing now separates them.","Un estanque oscuro con plantas y una fuente de roca al centro. Hasta cerca de 2023 era el extremo norte del Lago Infantil. Ahora los separa un paso bajo con arco."],{p:6,d:52,s:[-38,57.6],k:"estanque biologico fuente rock fountain pond"}),Be("peces","water",90,12,["Fish pond","Estanque de peces"],["A small pond with orange fish, beside the round toilet building.","Un estanque chico con peces anaranjados, junto a los ba\xF1os redondos."],{p:3,d:34,o:1,k:"koi carpas peces fish"}),Be("comedor","stay",91,225,["Campers\u2019 dining shelter","Comedor de campamento"],["A long low roof with tables, shared by people who camp.","Un techo largo y bajo con mesas, para quienes acampan."],{a:15,p:4,d:45,k:"dining tables mesas comer campers"}),Be("jardin_o","stay",-40,-26,["Jard\xEDn de la O"],["The paved garden with big trees where the Tlahuilli market stands. We placed it here from photos of the market. It could also be the terrace beside Los Amates.","El jard\xEDn con piso y \xE1rboles grandes donde se pone el mercado de Tlahuilli. Lo ubicamos aqu\xED por las fotos del mercado. Tambi\xE9n podr\xEDa ser la terraza junto a Los Amates."],{a:1,p:7,d:45,k:"mercado market tlahuilli jardin o"}),Be("hamacas","stay",-64,266,["Jard\xEDn de las Hamacas"],["Open lawn by the south footbridge. Tlahuilli\u2019s workshops are here.","Jard\xEDn abierto junto al puente sur. Aqu\xED son los talleres de Tlahuilli."],{a:25,p:6,d:58,k:"hammock hammocks talleres workshops"}),Be("limonar","land",14,362,["Jard\xEDn Limonar"],["The lemon orchard between Fuerte Bamb\xFA and the camping road. It was once called La Huerta.","El huerto de limones entre Fuerte Bamb\xFA y el camino del camping. Antes se llamaba La Huerta."],{a:45,p:4,d:110,s:[41.5,353],k:"huerta lemon orchard limones"}),Be("ruso","land",-103,135,["Rinc\xF3n Ruso"],["A picnic corner with tables and grills by the river. The name is from the park\u2019s older maps.","Un rinc\xF3n para comer junto al r\xEDo, con mesas y asadores. El nombre viene de mapas anteriores del parque."],{a:20,p:4,d:50,k:"picnic asador grill barbecue mesas columpios"}),Be("trapecio","water",-8,5,["Trapecio"],["A rope swing over the river, at the end of the suspension bridge. It is on an older map, so ask if it is still there.","Un columpio de cuerda sobre el r\xEDo, al final del puente colgante. Aparece en un mapa anterior, as\xED que pregunta si sigue ah\xED."],{a:1,p:2,d:38,s:[-13.5,12.5],k:"rope swing columpio cuerda"}),Be("bar_amates","food",62,41,["Bar Los Amates"],["The restaurant\u2019s bar, under a second round roof beside it.","El bar del restaurante, bajo un segundo techo redondo a un lado."],{p:4,d:36,k:"bar drinks bebidas"}),Be("jardin_ev","stay",-58,334,["Jard\xEDn de eventos"],["Round sandy clearing for weddings and events, beside Fuerte Bamb\xFA. It was once called Bodas.","Claro redondo de arena para bodas y eventos, junto a Fuerte Bamb\xFA. Antes se llamaba Bodas."],{a:20,p:6,d:62,s:[-70,334],k:"bodas weddings boda"}),Be("salon","stay",65,188,["Sal\xF3n de usos m\xFAltiples"],["Thatched hall at the south end of the central lawn. It was once called Palapa Grande or Grupos.","Sal\xF3n de palma al sur del jard\xEDn central. Antes se llamaba Palapa Grande o Grupos."],{p:6,d:42,k:"palapa grande grupos hall"}),Be("alb_fuerte","water",-26,430,["Fuerte Bamb\xFA pool","Alberca de Fuerte Bamb\xFA"],["A pool on its own lawn, south of the trees.","Una alberca con su propio jard\xEDn, al sur de los \xE1rboles."],{p:2,d:55,o:1,k:"albercas pools"}),Be("acceso","service",-267,-270,["Main entrance","Acceso \xFAnico"],["The way in. Turn off the Jojutla to Yautepec road at the arch marked \u201CLas Estacas\u201D.","La \xFAnica entrada. Sal de la carretera Jojutla a Yautepec en el arco que dice \u201CLas Estacas\u201D."],{p:10,d:60}),Be("estacionamiento","service",-182,-98,["Parking","Estacionamiento"],["Turn in at the \u201CLas Estacas\u201D arch. The ticket office is on the east side.","Entra por el arco que dice \u201CLas Estacas\u201D. La taquilla est\xE1 del lado oriente."],{p:9,d:120,s:[-157,-126,-185,-95],k:"cars autos coche car park"}),Be("taquilla","service",-151,-143,["Ticket office","Taquilla"],["Day pass 585 pesos, or 370 under 1.25 m tall. The price changes with the date. The park opens 8:00 to 18:00 every day. Ask before you come between 12 and 15 February, when Bahidor\xE1 fills the park. Once you leave you cannot come back in.","Daypass $585, o $370 si mides menos de 1.25 m. El precio cambia seg\xFAn la fecha. El parque abre de 8:00 a 18:00 todos los d\xEDas. Pregunta antes de venir del 12 al 15 de febrero, cuando Bahidor\xE1 ocupa el parque. Si sales, ya no puedes volver a entrar."],{p:10,d:55,s:[-169,-150,-155,-143],k:"tickets boletos"}),Be("cashless","service",66,2,["M\xF3dulo Cashless"],["Load money on a wristband and pay with it around the park. It is free and optional, and the smallest top-up is 100 pesos. Ask for what is left the day you leave. Money loaded by card goes back only to a Mexican bank account. Open Monday to Friday 9:00 to 17:30, Saturday 7:00 to 21:30, Sunday 7:00 to 17:30. The information desk, where you book weekend activities, was here in 2019.","Carga dinero en una pulsera y paga con ella en el parque. Es gratis y opcional, y la recarga m\xEDnima es de $100. El d\xEDa que te vayas, pide tu saldo. Lo que cargues con tarjeta solo se devuelve a una cuenta de banco mexicana. Abre de lunes a viernes de 9:00 a 17:30, s\xE1bado de 7:00 a 21:30 y domingo de 7:00 a 17:30. El m\xF3dulo de informes, donde se reservan las actividades de fin de semana, estaba aqu\xED en 2019."],{p:5,d:38,k:"wristband pulsera informes informacion information desk"}),Be("minisuper","service",87,3,["Mini S\xFAper"],["Drinks, snacks and basics.","Bebidas, botanas y art\xEDculos b\xE1sicos."],{p:6,d:38}),Be("enfermeria","service",86,-25,["First aid","Enfermer\xEDa"],["At the river end of the services building.","En el extremo del edificio de servicios que da al r\xEDo."],{p:9,d:38}),Be("banos_pa","service",102,20,["Toilets, Poza Azul","Ba\xF1os Poza Azul"],["Toilets under the big round thatched roof.","Ba\xF1os bajo la gran palapa redonda."],{p:8,d:42}),Be("banos_av","service",86,129,["Toilets, central lawn","Ba\xF1os \xE1rea verde"],["Toilets on the east side of the central lawn.","Ba\xF1os en el lado oriente del jard\xEDn central."],{p:7,d:42}),Be("banos_camp","service",109,226,["Toilets, camping","Ba\xF1os de camping"],["Hot showers, toilets and changing rooms for campers. The campsite also has lockers. Wheelchair access, according to OpenStreetMap.","Regaderas con agua caliente, ba\xF1os y vestidores para campistas. El campamento tambi\xE9n tiene lockers. Con acceso para silla de ruedas, seg\xFAn OpenStreetMap."],{p:4,d:45,o:1}),Be("estancia","service",-123,-91,["La Estancia, dogs","La Estancia, perros"],["Dogs stay here while you visit. Drop off and pick up 8:00 to 18:00, visit them until 21:30. First day 255 pesos. Bring the vaccination card.","Aqu\xED se quedan los perros mientras visitas el parque. Entrega y recogida de 8:00 a 18:00, visitas hasta las 21:30. Primer d\xEDa $255. Lleva la cartilla de vacunaci\xF3n."],{a:1,p:6,d:48}),Be("puente1","service",-24,-7,["Suspension bridge","Puente colgante"],["Crosses the river between the path from the ticket office and the Lago Infantil. You enter through a round stone gate at one end and leave by a small arched door at the other. Lit at night.","Cruza el r\xEDo entre el camino de la taquilla y el lado del Lago Infantil. En un extremo hay un gran arco redondo de piedra y en el otro una puerta peque\xF1a. De noche se ilumina."],{p:8,d:42,o:1,k:"puente hamaca"}),Be("puente2","service",-112,246,["South footbridge","Puente sur"],["Joins the pools with Quinta Margarita and Fuerte Bamb\xFA.","Une las albercas con Quinta Margarita y Fuerte Bamb\xFA."],{p:5,d:42,o:1}),Be("muelle","service",59,-48,["River deck","Terraza de madera"],["A timber deck on the east bank, upstream of Poza Azul.","Una terraza de madera en la orilla oriente, r\xEDo arriba de Poza Azul."],{p:2,d:40,o:1}),Be("servicio","service",113,140,["Service road","Calle de servicio"],["Paved road from the village side, with cars parked along it.","Calle pavimentada del lado del pueblo, con autos estacionados."],{n:1,p:1,d:90,o:1}),Be("operacion","service",126,125,["Park buildings","Edificios del parque"],["Buildings east of the service road. We do not know what each one is for.","Edificios al oriente de la calle de servicio. No sabemos para qu\xE9 se usa cada uno."],{n:1,p:0,d:85,o:1}),Be("porton","service",9,-221,["North gate","Port\xF3n norte"],["A gate on the old road along the hill. Visitors come in by the main entrance.","Un port\xF3n en el camino viejo junto al cerro. Los visitantes entran por el acceso \xFAnico."],{p:1,d:50,o:1,s:[4,-228,10.5,-218.5]}),Be("sta_isabel","service",-166,-370,["Santa Isabel","Santa Isabel"],["A separate swimming park next door, with its own entrance.","Otro balneario, vecino y con su propia entrada."],{p:1,d:130,o:1}),Be("luz","infra",-215,-60,["Power line","L\xEDnea el\xE9ctrica"],["The overhead cables that bring electricity across the park. They can be 25 m off, and we guessed where each pole stands.","Los cables que llevan la luz por el parque. Pueden variar 25 m y el lugar de cada poste es aproximado."],{p:4,d:420,n:1,ln:"luz",k:"electricidad cfe power cable"}),Be("canal","infra",9,-186,["Irrigation canal","Canal de riego"],["A canal about 2 m wide along the foot of the hill. It takes spring water to the fields in the south. The gaps are under trees or the road.","Un canal de unos 2 m de ancho al pie del cerro. Lleva agua del manantial a los campos del sur. Los huecos quedan bajo \xE1rboles o bajo la calle."],{p:3,d:420,n:1,ln:"canal",k:"riego acequia"}),Be("zanja","infra",-284,226,["Field ditch","Zanja del campo"],["Drains the fields west of Quinta Margarita toward the R\xEDo Yautepec.","Lleva el agua de los campos al poniente de Quinta Margarita hacia el R\xEDo Yautepec."],{p:2,d:380,n:1,ln:"zanja",k:"dren drenaje"}),Be("compuertas","infra",38,655,["Las Compuertas"],["Gates that divide the river. Part goes to the R\xEDo Yautepec and most goes to the irrigation canal.","Compuertas que reparten el r\xEDo. Una parte va al R\xEDo Yautepec y casi toda al canal de riego."],{p:5,d:170,n:1,a:1,o:1}),Be("aforo","infra",-111,78,["River gauge","Estaci\xF3n de aforo"],["The water commission has measured the river here since 1968. The average is 6,700 litres a second, and it hardly changes between seasons.","La Conagua mide el r\xEDo aqu\xED desde 1968. El promedio es de 6,700 litros por segundo y casi no cambia entre secas y lluvias."],{p:2,d:60,n:1,a:1,o:1,k:"conagua hidrometrica 18406"}),Be("bomba","infra",-67,-358,["Old pump","Bomba antigua"],["In 1994 a pump and a gate here sent spring water to the fields. We do not know if they still work.","En 1994, una bomba y una compuerta mandaban de aqu\xED agua a los campos. No sabemos si a\xFAn funcionan."],{p:1,d:55,n:1,a:30,o:1}),Be("nenufares","water",-46,-72,["Water lily pond","Estanque de nen\xFAfares"],["A dark pond covered in lilies beside the spa. Nen\xFAfar means water lily. Green herons and mud turtles have been seen here.","Un estanque oscuro cubierto de nen\xFAfares junto al spa. Aqu\xED se han visto garcitas verdes y tortugas casquito."],{a:1,p:6,d:52,k:"lirios lilies nymphaea garza heron tortuga turtle"}),Be("ceiba","nature",-8,268,["Ceiba","Ceiba"],["A ceiba, the tree the Maya placed at the centre of the world. Its trunk is grey and its cotton-like fibre is called kapok.","Una ceiba, el \xE1rbol que los mayas pusieron en el centro del mundo. De sus frutos sale una fibra parecida al algod\xF3n."],{p:3,d:60,k:"pochote kapok"}),Be("amate_am","nature",-5,-5,["Yellow amate","Amate amarillo"],["A fig tree with yellow bark, by the suspension bridge. Amate paper is made from the bark of trees like this one.","Una higuera de corteza amarilla, junto al puente colgante. El papel amate se hace con la corteza de \xE1rboles como este."],{p:3,d:42,k:"ficus petiolaris higuera fig"}),Be("amate","nature",-111,214,["Amate","Amate"],["A large fig tree by the river bend. Bats and birds eat its small green figs.","Una higuera grande en la curva del r\xEDo. Los murci\xE9lagos y las aves comen sus higos verdes."],{p:3,d:55,k:"ficus insipida higuera fig"}),Be("cuatecomate","nature",-216,-147,["Cuatecomate trees","Cuatecomates"],["Small trees in the car park. Their round, hard fruits grow straight from the trunk and are dried to make cups.","\xC1rboles bajos en el estacionamiento. Sus frutos redondos y duros salen del tronco y secos sirven de j\xEDcara."],{p:3,d:55,k:"crescentia alata jicara gourd"}),Be("palmas","nature",24,-96,["Royal palms","Palmas reales"],["Tall palms with smooth grey trunks. They stand all along the river.","Palmas altas de tronco gris y liso. Hay a todo lo largo del r\xEDo."],{p:2,d:60,k:"roystonea palmera"}),Be("iguana","nature",-68,-237,["Black iguanas","Iguanas negras"],["Black iguanas sun themselves on branches and walls along this stretch. They are native to Mexico and the law protects them.","Las iguanas negras toman el sol en ramas y muros de este tramo. Son propias de M\xE9xico y est\xE1n protegidas por la ley."],{a:1,p:3,d:55,k:"ctenosaura garrobo"}),Be("mapaches","nature",36,40,["Raccoons","Mapaches"],["Raccoons come out near the hotel and the restaurants. The park says they roam more from July to December. Leave no food out.","Los mapaches salen cerca del hotel y los restaurantes. El parque avisa que andan m\xE1s de julio a diciembre. No dejes comida a la vista."],{a:1,p:2,d:45,k:"procyon mapache"}),Be("martin","nature",-106,272,["Green kingfisher","Mart\xEDn pescador verde"],["A small green bird that dives for fish from low branches. Seen here in 2026.","Un ave verde y peque\xF1a que pesca a clavados desde ramas bajas. Se vio aqu\xED en 2026."],{a:1,p:2,d:45,k:"chloroceryle kingfisher ave bird"}),Be("cacique","nature",68,-90,["Yellow-winged caciques","Caciques mexicanos"],["Black and yellow birds with a long crest. They weave hanging nests as long as an arm.","Aves negras y amarillas con una cresta larga. Tejen nidos colgantes tan largos como un brazo."],{a:1,p:2,d:55,k:"cassiculus calandria ave bird"}),Be("chachalaca","nature",-69,-97,["Chachalacas","Chachalacas"],["Long-tailed brown birds that call in loud groups at dawn. This species lives only in western Mexico.","Aves caf\xE9s de cola larga que gritan en grupo al amanecer. Esta especie solo vive en el occidente de M\xE9xico."],{a:1,p:2,d:50,k:"ortalis ave bird"}),Be("zambullidor","nature",-4,-182,["Least grebe","Zambullidor menor"],["A tiny diving bird with a golden eye. It goes under and comes up somewhere else.","Un ave peque\xF1a de ojo dorado que se sumerge y sale en otro lado."],{a:1,p:2,d:45,k:"tachybaptus pato buzo ave bird"})];var ou={title:["Las Estacas","Las Estacas"],sub:["Tlaltizap\xE1n, Morelos, Mexico","Tlaltizap\xE1n, Morelos, M\xE9xico"],find:["Find a place","Buscar un lugar"],all:["All","Todo"],none:["No place with that name.","No hay un lugar con ese nombre."],air:["Map","Mapa"],planl:["Straight down, or tilted","Desde arriba, o inclinado"],walk:["Walk","Caminar"],fly:["Fly","Volar"],flyl:["God mode: fly at twice the speed, through walls and trees","Modo dios: vuela al doble de velocidad, a trav\xE9s de muros y \xE1rboles"],float:["Float","Flotar"],floatl:["Float down the river","Bajar flotando por el r\xEDo"],places:["Places","Lugares"],day:["Day","D\xEDa"],gold:["Late sun","Tarde"],night:["Night","Noche"],light:["Light","Luz"],labels:["Names","Nombres"],treesl:["Trees","\xC1rboles"],about:["About this map","Sobre este mapa"],close:["Close","Cerrar"],back:["Back","Volver"],north:["Turn north up","Girar al norte"],zin:["Zoom in","Acercar"],zout:["Zoom out","Alejar"],route:["Show the way from the ticket office","C\xF3mo llegar desde la taquilla"],stand:["Stand here","Pararse aqu\xED"],swim:["Swim here","Nadar aqu\xED"],approx:["Approximate spot","Lugar aproximado"],routeh:["Show the way from here","C\xF3mo llegar desde aqu\xED"],rideEnd:["The river leaves the park here.","Aqu\xED el r\xEDo sale del parque."],events:["Events","Eventos"],allev:["All events","Todos los eventos"],evnone:["Nothing announced right now.","No hay nada anunciado por ahora."],evmap:["Show it on the map","Ver en el mapa"],evsee:["Back to the map","Volver al mapa"],evtick:["Tickets","Boletos"],evinfo:["Details","Detalles"],evoff:["Hide","Quitar"],evoffl:["Take this event off the map","Quitar este evento del mapa"],min:["min on foot","min a pie"],clear:["Hide route","Quitar ruta"],stop:["Back to the map","Volver al mapa"],faster:["Faster","M\xE1s r\xE1pido"],slower:["Slower","M\xE1s lento"],dive:["Dive","Bucear"],up:["Up","Subir"],down:["Down","Bajar"],jump:["Jump","Saltar"],run:["Run","Correr"],fast:["Fast","R\xE1pido"],hAir:["Drag to move. Right-drag to turn. Scroll to zoom.","Arrastra para moverte. Bot\xF3n derecho para girar. Rueda para acercar."],hAirT:["One finger moves the map. Two fingers turn, tilt and zoom.","Un dedo mueve el mapa. Con dos giras, inclinas y acercas."],hWalk:["W A S D to walk, Shift to run, Space to jump, F to fly. Drag to look. Walk into the river to swim.","W A S D para caminar, Shift para correr, espacio para saltar, F para volar. Arrastra para mirar. Entra al r\xEDo para nadar."],hWalkT:["Left thumb walks, right thumb looks. Walk into the river to swim.","Pulgar izquierdo para caminar, derecho para mirar. Entra al r\xEDo para nadar."],hFly:["W A S D to fly where you look, Shift for speed. Space goes up, C goes down, F puts you back on your feet.","W A S D para volar hacia donde miras, Shift para ir m\xE1s r\xE1pido. Espacio sube, C baja, F te regresa al suelo."],hFlyT:["You fly where you look, through walls and trees. Tap Walk to come down.","Vuelas hacia donde miras, a trav\xE9s de muros y \xE1rboles. Toca Caminar para bajar."],hSwim:["Press C to dive and Space to come up.","C para bucear, espacio para subir."],hSwimT:["Press Dive to go under. Climb out anywhere along the bank.","Presiona Bucear para sumergirte. Sal por cualquier orilla."],hFloat:["The current carries you. Drag to look around.","La corriente te lleva. Arrastra para mirar."],load:["Loading the park","Cargando el parque"],slow:["Still loading. The map is about 9 MB.","Sigue cargando. El mapa pesa unos 9 MB."],nogl:["This browser cannot draw 3D maps. Try a current version of Safari, Chrome or Firefox.","Este navegador no puede dibujar mapas en 3D. Prueba con una versi\xF3n reciente de Safari, Chrome o Firefox."],fail:["The map did not finish loading. Check the connection and load it again.","El mapa no termin\xF3 de cargar. Revisa la conexi\xF3n y vuelve a cargarlo."],again:["Load again","Cargar otra vez"],lost:["The browser dropped the 3D picture.","El navegador perdi\xF3 la imagen 3D."],spring:["from the spring","desde el manantial"],off_site:["Official site and tickets","Sitio oficial y boletos"],guide0:["Events and how to organize one","Eventos y c\xF3mo organizar uno"],directions:["Directions by road","C\xF3mo llegar en auto"],hours:["Open every day, 8:00 to 18:00","Abierto todos los d\xEDas, 8:00 a 18:00"]},lu={en:'<p>This is an independent map. The park did not make it or check it. Prices and hours are from December 2026, in Mexican pesos. Check them before you go.</p><h2>How exact it is</h2><p>The river, ponds, pools, roads, paths and roofs are traced from the INEGI air photo, OpenStreetMap and satellite pictures from 2022 to 2026. Roofs and paths can be a few metres off. Most trees stand where the air photo shows a crown. The depths at Poza Azul (8.5 m) and the Borboll\xF3n (6.4 m) come from a 2026 study, and the 3 m at Poza Chica from the park.</p><p>Building heights, wall colours and furniture follow photos. Tents, tables, cars and power poles are placed by eye. So are the tree species, except about 20 trees that visitors recorded on iNaturalist. The ground level inside the park is an estimate, and so is the river bed between its deep pools.</p><p>The park\u2019s own map marks 36 places. We added the rest from older maps, old plans and photos. If a spot is approximate, its card says so.</p><h2>Not on the map</h2><ul><li>The Zona de la Cruz, where the light walk has its bonfire. It is probably downstream.</li><li>The camping shop.</li><li>Buried pipes and cables, tanks, transformers, gas tanks, the solar panels and the wastewater plant. No public map shows them. The park\u2019s maintenance team would know.</li><li>Two zip lines and some swings that are on older maps only.</li></ul><h2>Events</h2><p>Dates come from the park and the organizers, read on 28 December 2026. Bahidor\xE1 is set out as in February 2026, because the 2027 map is not out yet. Its stages, camps and stalls can be 20 m off.</p><h2>Sources</h2><p>INEGI, digital orthophoto, recoloured, and topographic map 1:50,000, sheet E14A69. \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors (ODbL). Copernicus DEM GLO-30, \xA9 DLR e.V. and Airbus Defence and Space GmbH, provided under Copernicus by the European Union and ESA. Esri World Imagery and its image providers, used only to trace what changed by 2026. <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 and 2017, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, cropped and recoloured here). Names, prices and events: <a href="https://lasestacas.com" target="_blank" rel="noopener">lasestacas.com</a>, <a href="https://bahidora.com" target="_blank" rel="noopener">bahidora.com</a>, <a href="https://www.triestacas.mx" target="_blank" rel="noopener">triestacas.mx</a>, <a href="https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719" target="_blank" rel="noopener">bodas.com.mx</a>. River flow and weather: CONAGUA. River depths: <a href="https://www.frontiersin.org/journals/fish-science/articles/10.3389/frish.2026.1952670/full" target="_blank" rel="noopener">Frontiers in Fish Science</a>, 2026. Animals and trees: observations by visitors on <a href="https://www.inaturalist.org" target="_blank" rel="noopener">iNaturalist</a>. <a href="licenses.txt" target="_blank">Software and font licences</a>.</p>',es:'<p>Este mapa es independiente. El parque no lo hizo ni lo revis\xF3. Los precios y horarios son de diciembre de 2026, en pesos mexicanos. Conf\xEDrmalos antes de ir.</p><h2>Qu\xE9 tan exacto es</h2><p>El r\xEDo, los estanques, las albercas, los caminos y los techos se trazaron con la ortofoto del INEGI, OpenStreetMap e im\xE1genes de sat\xE9lite de 2022 a 2026. Los techos y caminos pueden variar unos metros. La mayor\xEDa de los \xE1rboles est\xE1 donde la foto a\xE9rea muestra una copa. La profundidad de Poza Azul (8.5 m) y del Borboll\xF3n (6.4 m) es de un estudio de 2026, y la de Poza Chica (3 m) la da el parque.</p><p>La altura de los edificios, los colores y los muebles siguen fotos. Las casas de campa\xF1a, las mesas, los autos y los postes de luz est\xE1n puestos a ojo. Tambi\xE9n las especies de \xE1rboles, salvo unos 20 que los visitantes registraron en iNaturalist. El nivel del suelo es estimado, igual que el fondo del r\xEDo entre sus pozas.</p><p>El mapa del parque marca 36 lugares. Los dem\xE1s los agregamos de mapas anteriores, planos antiguos y fotos. Si el lugar es aproximado, su ficha lo dice.</p><h2>Lo que falta en el mapa</h2><ul><li>La Zona de la Cruz, donde el recorrido de luces tiene su fogata. Es probable que est\xE9 r\xEDo abajo.</li><li>La tienda de campamento.</li><li>Tuber\xEDas y cables enterrados, tanques, transformadores, tanques de gas, los paneles solares y la planta de tratamiento. Ning\xFAn mapa p\xFAblico los muestra. El equipo de mantenimiento del parque debe saberlo.</li><li>Dos tirolesas y algunos columpios que solo est\xE1n en mapas anteriores.</li></ul><h2>Eventos</h2><p>Las fechas son del parque y de los organizadores, le\xEDdas el 28 de diciembre de 2026. Bahidor\xE1 aparece como en febrero de 2026, porque el mapa de 2027 a\xFAn no sale. Sus escenarios, campamentos y puestos pueden variar 20 m.</p><h2>Fuentes</h2><p>INEGI, ortofoto digital, con el color ajustado, y carta topogr\xE1fica 1:50,000, hoja E14A69. \xA9 Colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL). Copernicus DEM GLO-30, \xA9 DLR e.V. y Airbus Defence and Space GmbH, provisto por la Uni\xF3n Europea y la ESA. Esri World Imagery y sus proveedores de im\xE1genes, usado solo para trazar lo que cambi\xF3 hasta 2026. <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> de EOX IT Services GmbH (contiene datos Copernicus Sentinel modificados de 2016 y 2017, <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, aqu\xED recortados y con el color ajustado). Nombres, precios y eventos: <a href="https://lasestacas.com" target="_blank" rel="noopener">lasestacas.com</a>, <a href="https://bahidora.com" target="_blank" rel="noopener">bahidora.com</a>, <a href="https://www.triestacas.mx" target="_blank" rel="noopener">triestacas.mx</a>, <a href="https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719" target="_blank" rel="noopener">bodas.com.mx</a>. Caudal del r\xEDo y clima: CONAGUA. Profundidad del r\xEDo: <a href="https://www.frontiersin.org/journals/fish-science/articles/10.3389/frish.2026.1952670/full" target="_blank" rel="noopener">Frontiers in Fish Science</a>, 2026. Animales y \xE1rboles: observaciones de visitantes en <a href="https://www.inaturalist.org" target="_blank" rel="noopener">iNaturalist</a>. <a href="licenses.txt" target="_blank">Licencias de programas y tipograf\xEDas</a>.</p>'};var cu=[{p:["A walk through the lit gardens after the park closes, with workshops, a concert around a bonfire and a night market.","Un recorrido por los jardines iluminados despu\xE9s del cierre del parque, con talleres, un concierto alrededor de una fogata y un mercado nocturno."]},{dl:[[["Ticket","Boleto"],["300 pesos, or 200 under 1.25 m tall. You need a day pass too. Included if you sleep in the park.","$300, o $200 si mides menos de 1.25 m. Tambi\xE9n necesitas entrada al parque. Incluido si te hospedas en el parque."]],[["Workshops","Talleres"],["18:00 to 20:30 in the Jard\xEDn de las Hamacas: wooden ornaments, scented candles and paper lanterns. Places are limited.","18:00 a 20:30 en el Jard\xEDn de las Hamacas: adornos de madera, velas arom\xE1ticas y faroles de papel. Cupo limitado."]],[["Concert","Concierto"],["20:00 to 22:00 at the Zona de la Cruz, acoustic, with a big bonfire.","20:00 a 22:00 en la Zona de la Cruz, ac\xFAstico, con una gran fogata."]],[["Market","Mercado"],["Grilled food, waffles, hot punch and mulled wine in the Jard\xEDn de la O, paid separately.","Parrilla, waffles, ponche y vino caliente en el Jard\xEDn de la O, con costo aparte."]],[["Lights","Luces"],["Tunnels of lit palms, the suspension bridge, and a Tunnel of Wishes.","T\xFAneles de palmas iluminadas, el puente colgante y un T\xFAnel de los Deseos."]]]},{p:["No walk on 24 or 31 December. No food or drink from outside. Bring a jacket.","No hay recorrido el 24 ni el 31 de diciembre. No se permiten alimentos ni bebidas de fuera. Trae chamarra."]},{src:["From lasestacas.com, December 2026. Buy online or at the M\xF3dulo Cashless, 9:00 to 17:00.","De lasestacas.com, diciembre de 2026. Compra en l\xEDnea o en el M\xF3dulo Cashless, de 9:00 a 17:00."]}],hu=[{p:["A race in the river, alone or as a relay. You swim up against the current and come back down with it.","Una carrera en el r\xEDo, individual o por relevos. Se nada contra la corriente y se regresa con ella."]},{dl:[[["3 km"],["Two laps up and one down. Relays of 2 or 3.","Dos vueltas a contracorriente y una a favor. Relevos de 2 o 3."]],[["5 km"],["Three laps up and two down. Relays of 2 to 5. Not for under 12s.","Tres vueltas a contracorriente y dos a favor. Relevos de 2 a 5. No para menores de 12 a\xF1os."]],[["Price","Precio"],["1,070 pesos a person, relays too. Sign up by 4 January at 23:59. Includes a cap, a medal, drinking water and timing.","$1,070 por persona, tambi\xE9n en relevos. Inscripci\xF3n hasta el 4 de enero a las 23:59. Incluye gorra, medalla, agua para beber y cronometraje."]],[["Morning","La ma\xF1ana"],["Gate 6:00. Check in 6:00 to 7:30. Briefing 7:45. First start 8:00. Out of the water by 10:30.","Entrada 6:00. Registro de 6:00 a 7:30. Junta previa 7:45. Primera salida 8:00. Fuera del agua a las 10:30."]],[["Friends and family","Acompa\xF1antes"],["Up to 3 people at 468 pesos, or 296 under 1.25 m tall. Online only, not at the gate.","Hasta 3 personas a $468, o $296 si miden menos de 1.25 m. Solo en l\xEDnea, no en taquilla."]],[["Discounts","Descuentos"],["30% off camping the night before, for the swimmer. Half price park entry on training days before the race, except around Easter. Show your race ticket and ID.","30% en camping la noche anterior, para quien compite. Mitad de precio en la entrada para entrenar antes de la carrera, salvo en Semana Santa y Pascua. Muestra tu boleto de la carrera y tu identificaci\xF3n."]]]},{src:["From lasestacas.com, December 2026. The park does not publish where a lap begins and ends. The line on the map is our estimate of one lap, about 1 km.","De lasestacas.com, diciembre de 2026. El parque no publica d\xF3nde empieza y termina cada vuelta. La l\xEDnea en el mapa es nuestro c\xE1lculo de una vuelta, cerca de 1 km."]}],xo=[{p:["Three days of music and art by the river, the festival\u2019s 15th edition. For people aged 18 and over, with official ID. Only experienced swimmers may go in the water.","Tres d\xEDas de m\xFAsica y arte junto al r\xEDo, en la edici\xF3n 15 del festival. Para mayores de 18 a\xF1os, con identificaci\xF3n oficial. Al agua solo pueden entrar nadadores con experiencia."]},{h:["When you can enter","Horario de entrada"]},{dl:[[["Fri 12 Feb","Vie 12 feb"],["16:00 to 00:00. Music from 18:00.","16:00 a 00:00. M\xFAsica desde las 18:00."]],[["Sat 13 Feb","S\xE1b 13 feb"],["11:00 to 00:00.","11:00 a 00:00."]],[["Sun 14 Feb","Dom 14 feb"],["11:00 to 19:00.","11:00 a 19:00."]],[["3 days, sleeping inside","3 d\xEDas, con camping u hospedaje"],["From Friday 14:00. Out by Monday 10:00.","Desde el viernes a las 14:00. Salida el lunes a las 10:00."]],[["2 days, sleeping inside","2 d\xEDas, con camping u hospedaje"],["From Saturday 11:00. Out by Monday 10:00.","Desde el s\xE1bado a las 11:00. Salida el lunes a las 10:00."]]]},{more:["Who plays","Qui\xE9n toca"],in:[{dl:[[["Friday","Viernes"],["Dekmantel Soundsystem, Marcel Dettmann, Moxie b2b Jennifer Loveless, Octave One, Soul of Hex. Nyege Nyege with Arsenal Mikebe, ASNA, DJ Travella, Kampire and Sandunga.","Dekmantel Soundsystem, Marcel Dettmann, Moxie b2b Jennifer Loveless, Octave One, Soul of Hex. Nyege Nyege con Arsenal Mikebe, ASNA, DJ Travella, Kampire y Sandunga."]],[["Saturday, Sonorama","S\xE1bado, Sonorama"],"Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL, Fuensanta."],[["Saturday, El Cubo","S\xE1bado, El Cubo"],"Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S, Paurro."],[["Saturday, La Estaci\xF3n","S\xE1bado, La Estaci\xF3n"],"BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math, Orestes G\xF3mez."],[["Saturday, vinyl","S\xE1bado, vinilo"],["Coco Mar\xEDa and Siesta Records.","Coco Mar\xEDa y Siesta Records."]],[["Sunday","Domingo"],["Ricardo Villalobos closes. Francesco Del Garda, Acid Pauli, Flavien Berger, Channel One Sound System, Musas Sonideras, Lara Fein, Muallem, Se\xF1or Frog b2b MNTY, Victor.","Cierra Ricardo Villalobos. Francesco Del Garda, Acid Pauli, Flavien Berger, Channel One Sound System, Musas Sonideras, Lara Fein, Muallem, Se\xF1or Frog b2b MNTY, Victor."]]]},{p:["Set times are not out yet.","Los horarios a\xFAn no se publican."]}]},{more:["Tickets","Boletos"],in:[{dl:[[["3 days","3 d\xEDas"],["3,290 pesos","$3,290"]],[["2 days, Sat and Sun","2 d\xEDas, s\xE1b y dom"],["2,590 pesos","$2,590"]],[["Backstage, 3 or 2 days","Backstage, 3 o 2 d\xEDas"],["6,490 or 5,790 pesos","$6,490 o $5,790"]],[["3 days and Camp \xD3nix","3 d\xEDas y Camp \xD3nix"],["4,590 pesos","$4,590"]],[["3 days and Camp Zafiro","3 d\xEDas y Camp Zafiro"],["5,590 pesos","$5,590"]]]},{p:["You can enter and leave once a day. With a tent or a bed inside, once for the whole stay. The general ticket goes up in stages.","Puedes entrar y salir una vez al d\xEDa. Con camping u hospedaje, una vez en toda la estancia. El boleto general sube por etapas."]}]},{more:["Where to sleep","D\xF3nde dormir"],in:[{p:["You also need a festival ticket. \xD3nix and Zafiro are sold with one, for a little less.","Tambi\xE9n necesitas el boleto del festival. \xD3nix y Zafiro se venden junto con \xE9l, por un poco menos."]},{dl:[[["Camp Zafiro"],["2,490 pesos a person, with your own tent. In the middle of the park, with showers and a pool.","$2,490 por persona, con tu propia casa de campa\xF1a. En el centro del parque, con regaderas y alberca."]],[["Camp \xD3nix"],["1,490 pesos a person, then 1,690 when the first batch sells out, with your own tent. Next door in Santa Isabel, with its own pools and spring.","$1,490 por persona, y $1,690 al agotarse la primera etapa, con tu propia casa de campa\xF1a. Al lado, en Santa Isabel, con albercas y manantial propios."]],[["Team Camp"],["1,990 pesos a person for groups of 10 to 25, with your own tents, a lounge and a campfire.","$1,990 por persona para grupos de 10 a 25, con sus propias casas de campa\xF1a, sala y fogata."]],[["Amatista"],["Furnished tents. 19,900 pesos for 2 people, 29,900 for 4, for the whole stay.","Tiendas de campa\xF1a amuebladas. $19,900 para 2 personas, $29,900 para 4, toda la estancia."]],[["Nehir\xE1"],["The park\u2019s glamping. Sold out in October.","El glamping del parque. Se agot\xF3 en octubre."]],[["Hacienda Cocoyoc"],["Hotel 29 km away. From 9,990 pesos a room for 2 people and 2 nights, with a shuttle every 30 minutes. The festival\u2019s terms let hotel guests in and out only once, so ask before you book.","Hotel a 29 km. Desde $9,990 el cuarto para 2 personas y 2 noches, con transporte cada 30 minutos. Los t\xE9rminos del festival solo permiten una entrada y una salida a quien duerme en el hotel, as\xED que pregunta antes de reservar."]]]}]},{more:["Getting there","C\xF3mo llegar"],in:[{dl:[[["Festival bus","Autob\xFAs del festival"],["990 pesos return, from Mariano Escobedo 726 in Mexico City. Friday 13:00 to 16:00, Saturday 10:00 to 12:00. Back on Sunday at 1:00, 3:30, 6:00, 14:00 and 22:00, and Monday at 1:00 and 10:00. The terms say the pick-up point will be announced, so check it before you go.","$990 redondo, desde Mariano Escobedo 726 en la Ciudad de M\xE9xico. Viernes de 13:00 a 16:00, s\xE1bado de 10:00 a 12:00. Regreso el domingo a la 1:00, 3:30, 6:00, 14:00 y 22:00, y el lunes a la 1:00 y 10:00. Los t\xE9rminos dicen que el punto de salida se anunciar\xE1, as\xED que conf\xEDrmalo antes de ir."]],[["Car","Auto"],["Parking is 500 pesos a day, or 700 for the whole stay with a camping or glamping ticket. A car that leaves cannot come back on the same pass.","Estacionamiento a $500 por d\xEDa, o $700 toda la estancia con boleto de camping o glamping. Si el auto sale, no puede volver a entrar con el mismo pase."]]]}]},{more:["What to bring","Qu\xE9 llevar"],in:[{ul:[["Official ID and your tickets saved on the phone","Identificaci\xF3n oficial y los boletos guardados en el tel\xE9fono"],["An empty bottle that is not glass, for the free drinking water","Una botella vac\xEDa que no sea de vidrio, para el agua potable gratis"],["Swimsuit, quick-dry towel, eco-friendly sunscreen and repellent","Traje de ba\xF1o, toalla de secado r\xE1pido, bloqueador y repelente ecol\xF3gicos"],["Something warm. Days are hot and the early morning is very cold","Algo abrigador. De d\xEDa hace calor y la madrugada es muy fr\xEDa"],["Some cash. There is one cash machine","Algo de efectivo. Hay un solo cajero"],["The prescription for any medicine","La receta de tus medicinas"]]},{p:["Not allowed: food and drink, glass, aerosols, chairs, pets, drones, semi-professional cameras, glitter, flames or weapons. Tents only with a camping ticket.","No se permite: comida ni bebida, vidrio, aerosoles, sillas, mascotas, drones, c\xE1maras semiprofesionales, diamantina, fuego ni armas. Casas de campa\xF1a solo con boleto de camping."]}]},{more:["River and safety","R\xEDo y seguridad"],in:[{ul:[["The water is for experienced swimmers only. Stay out of the river from 18:00 to 8:30. Do not swim after alcohol or drugs.","El agua es solo para nadadores con experiencia. No se entra al r\xEDo de 18:00 a 8:30. No nades si tomaste alcohol o drogas."],["Do what the lifeguards say. Medical posts and ambulances work day and night.","Sigue las indicaciones de los guardavidas. Los puestos m\xE9dicos y las ambulancias trabajan d\xEDa y noche."],["Report harassment to any guard, staff member or information point.","Si hay acoso, avisa a cualquier guardia, persona del equipo o punto de informaci\xF3n."],["Most of the ground is flat. You can come in with a wheelchair or crutches.","Casi todo el terreno es plano. Se puede entrar con silla de ruedas y muletas."]]}]},{src:["From bahidora.com, November and December 2026. Prices are from the magazine Yaconic, 22 December. Check them before you pay.","De bahidora.com, noviembre y diciembre de 2026. Los precios son de la revista Yaconic, 22 de diciembre. Conf\xEDrmalos antes de pagar."]}],uu=[{p:["Dinner, bonfires and a DJ in a garden of the park. The theme this year is Alice in Wonderland. Only for people who sleep in the park that night.","Cena, fogatas y DJ en un jard\xEDn del parque. El tema de este a\xF1o es Alicia en el Pa\xEDs de las Maravillas. Solo para hu\xE9spedes de esa noche."]},{dl:[[["Price","Precio"],["2,300 pesos, or 1,999 under 1.25 m tall. The bed and the park entry are separate. Under 90 cm free, without a meal.","$2,300, o $1,999 si mides menos de 1.25 m. El hospedaje y la entrada al parque se pagan aparte. Menos de 90 cm gratis, sin cena."]],[["19:30"],["Welcome and tables. Tables seat 10 to 12 and are shared.","Bienvenida y mesas. Las mesas son compartidas, de 10 a 12 personas."]],[["20:00"],["Buffet dinner until 22:00.","Cena buffet hasta las 22:00."]],[["22:00"],["Bonfires until 2:00.","Fogatas hasta las 2:00."]],[["23:00"],["Quema del A\xF1o Viejo, the burning of the old year.","Quema del A\xF1o Viejo."]],[["00:00"],["Toast, then the DJ until 2:00.","Brindis y DJ hasta las 2:00."]]]},{p:["Dress is formal with a touch of fantasy. No corkage fee for wine you bring. Soft drinks from outside are not allowed, and the park bans glass, so ask how to bring the bottles. Dinner is outdoors, so bring something warm. Write to ventas@lasestacas.com early about allergies, children\u2019s meals or sitting together.","Vestimenta formal con un toque de fantas\xEDa. Descorche sin costo. No se permiten bebidas sin alcohol de fuera y el parque proh\xEDbe el vidrio, as\xED que pregunta c\xF3mo llevar las botellas. La cena es al aire libre, trae algo abrigador. Escribe con tiempo a ventas@lasestacas.com por alergias, men\xFA infantil o para sentarse juntos."]},{src:["From lasestacas.com, 28 December 2026. The park does not say which garden.","De lasestacas.com, 28 de diciembre de 2026. El parque no dice en cu\xE1l jard\xEDn."]}],du=[{p:["Swim in the river, ride the park road, run on the grass.","Nado en el r\xEDo, bicicleta en la carretera del parque y carrera en el pasto."]},{dl:[[["Sat 23 Jan","S\xE1b 23 ene"],["Super sprint, sprint, sprint relays and the first half of the duo. First start 7:30.","S\xFAper sprint, sprint, relevos sprint y la primera mitad del d\xFAo. Primera salida 7:30."]],[["Sun 24 Jan","Dom 24 ene"],["Olympic, relays, the second half of the duo and the duathlon. First start 7:30.","Ol\xEDmpico, relevos, la segunda mitad del d\xFAo y el duatl\xF3n. Primera salida 7:30."]],[["Swim","Nado"],["Super sprint 345 m, down from Poza Chica. Sprint 750 m, down from the Borboll\xF3n. Olympic 1.4 km: from Poza Chica up to the Borboll\xF3n, down past the south footbridge, around the buoys and back up. Everyone gets out beside the football pitch.","S\xFAper sprint 345 m, r\xEDo abajo desde Poza Chica. Sprint 750 m, r\xEDo abajo desde el Borboll\xF3n. Ol\xEDmpico 1.4 km: de Poza Chica sube al Borboll\xF3n, baja hasta pasar el puente sur, da vuelta en las boyas y regresa r\xEDo arriba. Todos salen junto a la cancha de f\xFAtbol."]],[["Bringing your bike in","Ingreso de bicicletas"],["Saturday races: Friday 18:00 to 20:00, or Saturday 5:45 to 7:15. Olympic and duathlon: Saturday 18:00 to 20:00, or Sunday 5:45 to 7:15.","Carreras del s\xE1bado: viernes de 18:00 a 20:00 o s\xE1bado de 5:45 a 7:15. Ol\xEDmpico y duatl\xF3n: s\xE1bado de 18:00 a 20:00 o domingo de 5:45 a 7:15."]],[["Race kit","Kit"],["In Mexico City, at Deportes Mart\xED Eureka, 13:00 to 19:00. The site gives two dates, Wed 20 Jan and Thu 21 Jan, so ask first.","En la Ciudad de M\xE9xico, en Deportes Mart\xED Eureka, de 13:00 a 19:00. El sitio da dos fechas, mi\xE9 20 ene y jue 21 ene, as\xED que pregunta antes."]],[["Body marking","Marcaje"],["5:30 to 7:00, beside the ticket office. You need it before you go in.","De 5:30 a 7:00, junto a la taquilla. Es obligatorio antes de entrar."]],[["Road","Carretera"],["The road past the gate closes at 6:30. After that, come in through Ticum\xE1n.","La carretera frente a la entrada cierra a las 6:30. Despu\xE9s se llega solo por Ticum\xE1n."]]]},{go:["borbollon","chica","futbol"]},{links:[["https://www.triestacas.mx/copia-de-rutas-2",["Official routes","Rutas oficiales"]]]},{src:["From triestacas.mx, December 2026. Spots were read off the 2027 course maps and can be 10 to 30 m off.","De triestacas.mx, diciembre de 2026. Los lugares se leyeron de los planos de 2027 y pueden variar de 10 a 30 m."]}],Rs=["Hours and price are not out yet.","A\xFAn no hay horario ni precio."],fu=(i,e)=>[{p:["A swim in the river after dark, with a light stick on each swimmer. "+i,"Nado en el r\xEDo de noche, con una barra luminosa para cada quien. "+e]},{p:["In September 2026 it was 1, 2 or 4 km with the current. It started at 18:30, cost 1,110 to 1,330 pesos and included a night of camping and a bonfire.","En septiembre de 2026 fue de 1, 2 o 4 km a favor de la corriente. Empez\xF3 a las 18:30, cost\xF3 de $1,110 a $1,330 e incluy\xF3 una noche de camping y fogata."]},{p:["There is no moon that evening. Hours and price are not out yet.","Esa noche no hay luna. A\xFAn no hay horario ni precio."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],pu=fu("Distances: 1, 2 and 4 km.","Distancias: 1, 2 y 4 km."),mu=fu("The park\u2019s list says 1 km and 750 m in the title and 1, 2 or 4 km in the text, so ask before you sign up.","La lista del parque dice 1 km y 750 m en el t\xEDtulo, y 1, 2 o 4 km en el texto. Pregunta antes de inscribirte."),gu=[{p:["Three days of open water training for 18 swimmers, with and against the current, and a swim to the Borboll\xF3n. Run by the swim school Stop Excuses.","Tres d\xEDas de entrenamiento en aguas abiertas para 18 personas, a favor y contra la corriente, y un nado al Borboll\xF3n. Lo organiza la escuela Stop Excuses."]},{dl:[[["Price","Precio"],["1,700 pesos. Travel, food and your bed in the park are separate.","$1,700. El transporte, la comida y el hospedaje en el parque se pagan aparte."]],[["Bed","Hospedaje"],["You have to sleep in the park, because sessions start before it opens. The bed or tent price covers park entry.","Es obligatorio dormir en el parque, porque las sesiones empiezan antes de que abra. El hospedaje ya incluye la entrada."]],[["Level","Nivel"],["For people who swim crawl and breaststroke and can do 500 m to 1 km in a pool without stopping.","Para quien nada crol y pecho y puede hacer de 500 m a 1 km seguidos en alberca."]]]},{src:["From stopexcuses.com.mx, December 2026. The page gives the dates without a year. The weekdays fit 2027, so confirm before you pay.","De stopexcuses.com.mx, diciembre de 2026. La p\xE1gina da las fechas sin a\xF1o. Los d\xEDas de la semana coinciden con 2027, as\xED que confirma antes de pagar."]}],Wl=[{p:["1 km against the current, or 750 m with it. "+Rs[0]+" In 2026 the gate opened at 6:00, the first start was at 8:00 and it cost 915 to 1,070 pesos.","1 km contra la corriente o 750 m a favor. "+Rs[1]+" En 2026 la entrada abri\xF3 a las 6:00, la primera salida fue a las 8:00 y cost\xF3 de $915 a $1,070."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],vu=[{p:["3 or 5 km in the river, alone or as a relay, like the race in January. "+Rs[0]+" In 2026 the gate opened at 6:00, the first start was at 8:00 and it cost 915 to 1,070 pesos.","3 o 5 km en el r\xEDo, individual o por relevos, como la carrera de enero. "+Rs[1]+" En 2026 la entrada abri\xF3 a las 6:00, la primera salida fue a las 8:00 y cost\xF3 de $915 a $1,070."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],ql=[{p:["Swim 1 km in the river, then run 5 km. Alone or as a relay. "+Rs[0]+" In November 2026 the gate opened at 6:00 and the first start was at 8:00.","Nado de 1 km en el r\xEDo y carrera de 5 km. Individual o por relevos. "+Rs[1]+" En noviembre de 2026 la entrada abri\xF3 a las 6:00 y la primera salida fue a las 8:00."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],xu=[{more:["Massage and temazcal","Masaje y temazcal"],in:[{dl:[[["Massage","Masaje"],["990 pesos for 30 minutes","$990 por 30 minutos"]],[["Temazcal","Temazcal"],["990 pesos for about 50 minutes, in groups of 5 to 18","$990 por unos 50 minutos, en grupos de 5 a 18"]]]},{p:["Book both ahead. The hour is on your QR ticket. Where the tents will be is not out yet.","Se reservan antes. La hora viene en tu boleto QR. A\xFAn no se publica d\xF3nde estar\xE1n."]}]},{more:["Weather and light","Clima y luz"],in:[{p:["Days reach 32 to 34\xA0\xB0C and nights drop to about 12\xA0\xB0C. Since 2013 it has rained only at the 2024 festival. The sun goes behind the hills at about 18:10 and sets at 18:36. A half moon sets around midnight on Friday and at 1:00 on Sunday morning.","De d\xEDa hace de 32 a 34\xA0\xB0C y de noche baja a unos 12\xA0\xB0C. Desde 2013, solo llovi\xF3 en el festival de 2024. El sol se esconde tras los cerros cerca de las 18:10 y se pone a las 18:36. La media luna se mete el viernes cerca de medianoche y la madrugada del domingo a la 1:00."]}]},{more:["Past years","A\xF1os anteriores"],in:[{dl:[[["2026"],"Four Tet, Kings of Convenience, Paloma Morphy, BB Trickz"],[["2025"],"Jeff Mills, Ca7riel y Paco Amoroso, Kaytranada, Floating Points"],[["2024"],"Africa Express con Damon Albarn, Bonobo, Fatoumata Diawara, Flying Lotus"],[["2023"],"Little Dragon, Kokoroko, Hiatus Kaiyote"],[["2022"],"James Blake, Kings of Convenience, Koffee, Moodymann"],[["2020"],"Erykah Badu, Sister Nancy, Masters At Work"],[["2019"],"Blood Orange, Roosevelt, Honey Dijon"],[["2018"],"Kamasi Washington, Ariel Pink, Mount Kimbie"],[["2017"],"Mac Miller, Kali Uchis, Mad Professor"],[["2016"],"BadBadNotGood, Rhye, The Internet"],[["2015"],"De La Soul, Modeselektor"],[["2014"],"Kaytranada, Tokimonsta, Bomba Est\xE9reo"],[["2013"],"CocoRosie, Gold Panda"]]}]}],yu=[{h:["The name","El nombre"]},{p:["Estacas are stakes. People drove them into the river bank to raise the water and send it to the fields.","Las estacas se clavaban en la orilla del r\xEDo para subir el agua y llevarla a los campos."]},{h:["1941"]},{p:["This was the orchard of the hacienda of Temilpa. Julio Calder\xF3n Fuentes bought it around 1940 and opened it to bathers in 1941. His family still runs it, now in the fourth generation.","Aqu\xED estaba la huerta de la hacienda de Temilpa. Julio Calder\xF3n Fuentes la compr\xF3 cerca de 1940 y la abri\xF3 a los ba\xF1istas en 1941. Su familia la maneja todav\xEDa, ya en la cuarta generaci\xF3n."]},{h:["Tarzan at Poza Azul","Tarz\xE1n en Poza Azul"]},{p:["The NBC series Tarzan filmed here between 1966 and 1968. In one episode, shown on 12 January 1968, Diana Ross and The Supremes play three nuns. The series Sheena, Queen of the Jungle had filmed here ten years before.","La serie Tarz\xE1n de la NBC film\xF3 aqu\xED entre 1966 y 1968. En un episodio del 12 de enero de 1968, Diana Ross y The Supremes hacen de tres monjas. Diez a\xF1os antes se film\xF3 aqu\xED la serie Sheena, reina de la selva."]},{go:["pozaazul"]},{h:["An Olympic champion","Un campe\xF3n ol\xEDmpico"]},{p:["Felipe \u201CEl Tibio\u201D Mu\xF1oz trained in this river before he won gold in Mexico City in 1968, according to El Universal.","Felipe \u201CEl Tibio\u201D Mu\xF1oz entren\xF3 en este r\xEDo antes de ganar el oro en M\xE9xico 1968, seg\xFAn El Universal."]},{h:["Swimming up the river","Nadar contra la corriente"]},{p:["The Marat\xF3n Contracorriente has crossed the park each February for more than 20 years. Swimmers climb about 1 km to the Borboll\xF3n. The record reported in 2018 was 9 minutes 8 seconds.","El Marat\xF3n Contracorriente cruza el parque cada febrero desde hace m\xE1s de 20 a\xF1os. Se sube cerca de 1 km hasta el Borboll\xF3n. El r\xE9cord que se public\xF3 en 2018 fue de 9 minutos 8 segundos."]},{go:["borbollon"]},{h:["Protected since 1998","Protegida desde 1998"]},{p:["The state made the hills and springs a nature reserve of 652 hectares. The park is 24 of them.","El estado declar\xF3 reserva natural 652 hect\xE1reas de cerros y manantiales. El parque ocupa 24."]},{src:["From M\xE9xico Desconocido, El Financiero, Diario de Morelos, El Universal and the state decree.","De M\xE9xico Desconocido, El Financiero, Diario de Morelos, El Universal y el decreto estatal."]}];var bt=(i,e,t,n,s,a={})=>({id:i,c:"event",x:e,z:t,en:{n:n[0],t:s?s[0]:""},es:{n:n[1]||n[0],t:s?s[1]:""},a:1,p:3,d:70,...a}),Gg=[[-16,136],[-6,166],[20,196],[60,206],[84,196],[84,169],[102,152],[90,96],[80,74],[30,74],[16,80],[-4,102]],Hg=[[20,262],[4,256],[8,274],[41,281],[78,324],[104,300],[112,262],[86,232],[46,244]],Wg=[[84,338],[72,384],[68,414],[98,411],[110,418],[236,379],[222,330],[150,340],[112,322]],qg=[[-212,60],[-192,84],[-164,84],[-78,-6],[-72,-22],[-96,-60],[-112,-55],[-154,-54],[-194,-44],[-202,-44],[-210,-20],[-201,48]],Xg=[[-168,-232],[-112,-222],[-98,-224],[-96,-238],[-120,-288],[-126,-300],[-160,-292]],Yg=[[-164,-372],[-162,-452],[-184,-452],[-200,-452],[-206,-430],[-214,-420],[-208,-409],[-214,-392],[-206,-372]],_u={stages:[{id:"sonorama",x:-441,z:305,w:20,d:11,h:9,r:-139,big:1,hue:0,foh:26},{id:"cubo",x:-303,z:337,w:12,d:10,h:7,r:180,kind:"cube",hue:3},{id:"estacion",x:-197,z:188,w:10,d:6,h:4.2,r:-156,hue:2},{id:"madriguera",x:-345,z:102,w:11,d:8,h:5,r:-37,kind:"den",hue:4},{id:"paradisio",x:-93,z:162,w:6,d:4,h:3,r:-90,hue:1},{id:"medula",x:34,z:315,w:7,d:5,h:3.2,r:120,hue:3}],camps:[{id:"zafiro",p:Gg,r:-15,gap:5.4,max:260},{id:"zafiro2",p:Hg,r:-20,gap:5.4,max:170},{id:"campa",p:Wg,r:-16,gap:5.4,max:330},{id:"amatista",p:qg,r:4,gap:8.4,max:130,bell:1},{id:"teamcamp",p:Xg,r:14,gap:5.6,max:70},{id:"onix",p:Yg,r:4,gap:5.4,max:120}],cars:[{id:"autos",p:[[-388,-22],[-380,44],[-330,48],[-236,38],[-232,8],[-238,-40],[-310,-34]],r:-6,max:560},{id:"autos2",p:[[-392,-108],[-347,-108],[-347,-58],[-386,-52]],r:-6,max:90},{id:"autos3",p:[[-329,-108],[-244,-108],[-262,-78],[-329,-58]],r:-6,max:130}],gates:[{x:-139,z:-146,r:20,w:8,hue:0},{x:-268,z:-274,r:38,w:8,hue:2}],fires:[{x:-421,z:249},{x:-317,z:297},{x:-184,z:122},{x:-107,z:-22},{x:-175,z:-275}],stalls:[{x:-440,z:222,r:0,n:6,hue:1},{x:-303,z:266,r:0,n:5,hue:3},{x:-150,z:176,r:80,n:7,hue:2},{x:-104,z:122,r:60,n:3,hue:0},{x:-196,z:-38,r:0,n:4,hue:4},{x:-146,z:88,r:70,n:5,hue:3},{x:4,z:10,r:30,n:3,hue:1},{x:-279,z:296,r:90,n:2,hue:4},{x:-358,z:68,r:10,n:2,hue:2}],cabins:[{x:-410,z:216,r:0,n:9},{x:-384,z:350,r:180,n:9},{x:-336,z:300,r:90,n:8},{x:-372,z:70,r:0,n:4},{x:-213,z:94,r:90,n:9},{x:-146,z:243,r:60,n:5},{x:-158,z:-54,r:0,n:8},{x:-107,z:-58,r:0,n:4},{x:209,z:330,r:-75,n:8},{x:-190,z:-392,r:90,n:6},{x:-204,z:-250,r:0,n:5}],aid:[{x:-426,z:228,r:0},{x:-292,z:252,r:0},{x:-206,z:58,r:90},{x:-154,z:124,r:80},{x:96,z:203,r:0},{x:87,z:-41,r:-60},{x:-145,z:-344,r:0}],paths:[{w:4,p:[[-139,-140],[-122,-112],[-104,-86],[-90,-50],[-76,-14],[-92,16],[-122,52],[-146,82],[-158,122],[-164,164],[-168,196]]},{w:5,p:[[-160,128],[-196,112],[-240,94],[-290,92],[-336,92]]},{w:5,p:[[-338,112],[-346,140],[-346,196],[-330,238],[-312,272]]},{w:5,p:[[-346,200],[-378,222],[-404,250],[-414,276]]}],keep:[[-420,270,44],[-303,300,34],[-185,160,30]]},ti=(i,e,t,n,s)=>n.map(([a,r,o,l],h)=>bt(i+(h+1),a,r,[`${e[0]}, ${o}`,`${e[1]}, ${l||o}`],t,s)),bu=[bt("sonorama",-441,305,["Sonorama"],["The main stage, for the big bands. On Saturday 13 February 2027: Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL and Fuensanta.","El escenario principal, para los nombres m\xE1s conocidos. El s\xE1bado 13 de febrero de 2027: Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL y Fuensanta."],{p:12,d:110}),bt("cubo",-303,337,["El Cubo"],["The open-air club, for house and techno. On Saturday 13 February 2027: Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S and Paurro.","El club al aire libre, para house y techno. El s\xE1bado 13 de febrero de 2027: Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S y Paurro."],{p:11,d:90}),bt("estacion",-197,188,["La Estaci\xF3n"],["Cumbia, pop, neoperreo and Afro-Caribbean rhythms. On Saturday 13 February 2027: BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math and Orestes G\xF3mez.","Cumbia, pop, neoperreo y ritmos afrocaribe\xF1os. El s\xE1bado 13 de febrero de 2027: BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math y Orestes G\xF3mez."],{p:11,d:85}),bt("paradisio",-93,162,["Paradisio"],["Vinyl only, in the trees, by day.","Solo vinilo, entre los \xE1rboles, de d\xEDa."],{p:10,d:60}),bt("madriguera",-345,102,["La Madriguera"],["A small stage that ran until 4:00 in 2026. It is not on the 2027 list of stages.","Un escenario chico que sigui\xF3 hasta las 4:00 en 2026. No est\xE1 en la lista de escenarios de 2027."],{p:7,d:70}),bt("silent",-321,104,["Silent party"],["Dancing with headphones, in 2026.","Baile con aud\xEDfonos, en 2026."],{p:4,d:60}),bt("medula",34,315,["M\xE9dula"],["Short films, performance, life drawing and workshops beside the river. In 2026 it ran from 14:00, Saturday until 1:00 and Sunday until 22:00.","Cortometrajes, performance, dibujo de modelo y talleres junto al r\xEDo. En 2026 abri\xF3 desde las 14:00, el s\xE1bado hasta la 1:00 y el domingo hasta las 22:00."],{p:6,d:60}),bt("islab",-43,326,["Isla B"],["In 2026, on Saturday and Sunday: meditation at 8:00, breathwork at 9:00, yoga at 10:15, then dance, drums and a concert until 18:00.","En 2026, s\xE1bado y domingo: meditaci\xF3n a las 8:00, respiraci\xF3n a las 9:00, yoga a las 10:15, y luego danza, tambores y un concierto hasta las 18:00."],{p:7,d:60}),bt("spahidora",-37,-74,["Spahidor\xE1"],["Massage. In 2027, 30 minutes cost 990 pesos and you book ahead.","Masajes. En 2027, 30 minutos cuestan $990 y se reservan antes."],{p:6,d:55}),bt("recreo",5,8,["El Recreo"],["A food court under the trees, with juggling, magic and tarot in 2026.","Comedor bajo los \xE1rboles, con malabares, magia y tarot en 2026."],{p:5,d:55}),bt("fmercadito",-146,88,["Festival market","Mercadito del festival"],["Clothes, jewellery and hair. In 2027: Friday 18:00 to 22:00, Saturday 11:00 to 22:00, Sunday 11:00 to 17:00.","Ropa, joyer\xEDa y peinados. En 2027: viernes de 18:00 a 22:00, s\xE1bado de 11:00 a 22:00, domingo de 11:00 a 17:00."],{p:5,d:60}),bt("fcomedor",-156,178,["Comedor"],["Food stalls and long tables by the river.","Puestos de comida y mesas largas junto al r\xEDo."],{p:6,d:65}),bt("zafiro",55,203,["Camp Zafiro"],["Your own tent on the central lawn, with showers, toilets and a pool close by. 2,490 pesos a person in 2027.","Tu propia casa de campa\xF1a en el jard\xEDn central, con regaderas, ba\xF1os y alberca cerca. $2,490 por persona en 2027."],{p:9,d:130}),bt("campa",150,372,["Camp A"],["Tents in 2026. The 2027 list of camps does not name it.","Casas de campa\xF1a en 2026. No aparece en la lista de campamentos de 2027."],{p:6,d:120}),bt("nehira",192,283,["Nehir\xE1"],["The park\u2019s glamping tents. Sold out for 2027.","El glamping del parque. Agotado para 2027."],{p:7,d:90}),bt("amatista",-140,-4,["Amatista"],["Furnished tents on the football pitch, with a campfire. 19,900 pesos for 2 people or 29,900 for 4, for all of 2027.","Tiendas de campa\xF1a amuebladas en la cancha de f\xFAtbol, con fogata. $19,900 para 2 personas o $29,900 para 4, todo el festival de 2027."],{p:8,d:120}),bt("teamcamp",-130,-256,["Team Camp"],["For groups of 10 to 25, with 8 m\xB2 a person. 1,990 pesos each in 2027, with your own tents.","Para grupos de 10 a 25, con 8 m\xB2 por persona. $1,990 cada quien en 2027, con sus propias casas de campa\xF1a."],{p:7,d:90}),bt("onix",-186,-412,["Camp \xD3nix"],["Your own tent next door in Santa Isabel, with its pools and spring. 1,490 or 1,690 pesos a person in 2027.","Tu propia casa de campa\xF1a, al lado, en Santa Isabel, con sus albercas y su manantial. $1,490 o $1,690 por persona en 2027."],{p:7,d:110}),bt("entrada",-139,-146,["Festival entrance","Acceso al festival"],["Everyone is searched here. Have your ID and ticket ready.","Aqu\xED revisan a todas las personas. Ten a la mano tu identificaci\xF3n y tu boleto."],{p:9,d:70}),bt("autos",-267,-270,["Car entrance","Acceso de autos"],["Cars turn in from the road here.","Los autos entran aqu\xED desde la carretera."],{p:7,d:80}),bt("fparking",-280,-14,["Festival parking","Estacionamiento del festival"],["500 pesos a day in 2027, or 700 for the whole stay with a tent or a bed inside.","$500 por d\xEDa en 2027, o $700 toda la estancia con camping u hospedaje."],{p:7,d:170,sg:"P"}),bt("finfo",-69,-12,["Information","Informaci\xF3n"],["Ask here, or report harassment. Any guard can help too.","Pregunta aqu\xED o avisa si hay acoso. Tambi\xE9n ayuda cualquier guardia."],{p:5,d:55,sg:"i"}),bt("nido",-130,84,["Nido"],["A safe, quiet place for anyone going through an emotional crisis. Its spot in 2026 was beside the market.","Un espacio seguro y tranquilo para quien pasa por una crisis emocional. En 2026 estuvo junto al mercadito."],{p:3,d:50}),bt("oasis",64,32,["Restaurante Oasis"],["The festival\u2019s restaurant in 2026, at the park\u2019s Los Amates.","El restaurante del festival en 2026, en Los Amates del parque."],{p:4,d:55}),...ti("flounge",["Oasis Banamex","Oasis Banamex"],["A sponsor\u2019s lounge in 2026.","\xC1rea de descanso de un patrocinador en 2026."],[[-404,304,"Sonorama"],[-343,345,"El Cubo"],[-277,209,"Quinta pool","alberca de la Quinta"]],{p:2,d:50}),bt("flockers",-55,-29,["Lockers"],["Few places. Bring a padlock for your tent.","Hay pocos. Trae candado para tu casa de campa\xF1a."],{p:4,d:50}),bt("tienda26",169,355,["Camp shop","Tienda del campamento"],["Sold camping basics in 2026.","Vend\xEDa lo b\xE1sico para acampar en 2026."],{p:3}),...ti("faid",["First aid","Atenci\xF3n m\xE9dica"],["A medical post in 2026. The 2027 places are not out yet. If someone needs help, tell the nearest guard or staff member.","Un puesto m\xE9dico en 2026. A\xFAn no se publican los lugares de 2027. Si alguien necesita ayuda, avisa al guardia o a la persona del equipo m\xE1s cercana."],[[-426,228,"Sonorama"],[-292,252,"El Cubo"],[-206,58,"parking","estacionamiento"],[-154,124,"Comedor"],[96,203,"Zafiro"],[87,-41,"restaurant","restaurante"],[-145,-344,"Santa Isabel"]],{p:6,d:55,sg:"+",nr:1}),...ti("fagua",["Drinking water","Agua potable"],["Free. Bring an empty bottle that is not glass.","Gratis. Trae una botella vac\xEDa que no sea de vidrio."],[[-316,195,"El Cubo"],[-58,145,"pools","albercas"],[76,202,"Zafiro"],[64,-5,"restaurant","restaurante"]],{p:5,d:50,sg:"~"}),...ti("fwc",["Toilets","Ba\xF1os"],null,[[-410,216,"Sonorama"],[-384,350,"wetland","humedal"],[-336,300,"El Cubo"],[-372,70,"La Madriguera"],[-213,94,"parking","estacionamiento"],[-146,243,"south footbridge","puente sur"],[86,130,"Zafiro"],[-158,-52,"Amatista"]],{p:3,d:50,sg:"WC"}),...ti("fdu",["Toilets and showers","Ba\xF1os y regaderas"],null,[[109,226,"Zafiro"],[209,332,"Camp A"],[104,14,"restaurant","restaurante"],[-107,-58,"Amatista"],[-189,-395,"\xD3nix"],[-206,-256,"Team Camp"]],{p:4,d:50,sg:"WC"}),...ti("fcom",["Food","Comida"],["Food stalls, with vegetarian dishes.","Puestos de comida, con opciones vegetarianas."],[[-448,222,"Sonorama"],[-306,264,"El Cubo"],[-105,122,"lake","lago"],[-206,-38,"Amatista"],[-177,-334,"Santa Isabel"]],{p:4,d:55}),...ti("ftop",["Top up","Recarga"],["Load money on the festival wristband. Visa, Mastercard and Amex.","Carga dinero en la pulsera del festival. Visa, Mastercard y Amex."],[[-172,234,"La Estaci\xF3n"],[-191,-42,"Amatista"],[-83,4,"entrance path","camino de entrada"]],{p:3,d:50,sg:"$"}),...ti("fbar",["Bar","Barra"],null,[[-279,296,"El Cubo"],[-358,68,"La Madriguera"],[-286,176,"Quinta pool","alberca de la Quinta"],[-236,183,"La Estaci\xF3n"],[-28,128,"pools","albercas"],[57,-102,"Asoleadero"],[-175,-47,"Amatista"],[-161,-339,"Santa Isabel"]],{p:2,d:50}),...ti("ffire",["Campfire","Fogata"],null,[[-421,249,"Sonorama"],[-317,297,"El Cubo"],[-184,122,"La Estaci\xF3n"],[-107,-22,"Amatista"],[-175,-275,"Team Camp"]],{p:3,d:45}),...[[-379,108,"Celestial Brizuela"],[-97,257,"Submarina MX"],[-362,137,"SSPHS"],[-223,131,"Pablo Zeta"],[-301,186,"M\xE1scaras de Alambre"],[-355,183,"M\xE1scaras de Alambre"],[19,320,"Mar\xEDa Antonieta de la Rosa"],[-263,95,"Manolo Garibay"]].map(([i,e,t],n)=>bt("arte"+(n+1),i,e,[`Art ${n+1}`,`Arte ${n+1}`],[`In 2026, a piece by ${t}. The 2027 artists are not out yet.`,`En 2026, una pieza de ${t}. A\xFAn no se anuncian los artistas de 2027.`],{p:2,d:45}))],Mu=[-205,85,960,{az:.12,el:.86,y:2}],Su=[-170,-10,1750,{az:.12,el:.98,y:2}];var wu=[{h:["Electricity","Electricidad"]},{p:["One overhead line crosses the park from the road to Bonifacio Garc\xEDa. In 2019 the park said solar panels make 10 percent of its power. We do not know where they are.","Un tendido el\xE9ctrico cruza el parque desde la carretera hacia Bonifacio Garc\xEDa. En 2019 el parque dijo que los paneles solares producen 10 por ciento de su luz. No sabemos d\xF3nde est\xE1n."]},{go:["luz"]},{h:["River and canals","R\xEDo y canales"]},{p:["The river gives about 6,700 litres a second, measured here since 1968. A canal at the foot of the hill takes spring water to the fields. Farther south, Las Compuertas splits the river between the R\xEDo Yautepec and a larger canal.","El r\xEDo da unos 6,700 litros por segundo, medidos aqu\xED desde 1968. Un canal al pie del cerro lleva agua del manantial a los campos. M\xE1s al sur, Las Compuertas reparte el r\xEDo entre el R\xEDo Yautepec y un canal m\xE1s grande."]},{go:["canal","aforo","compuertas"]},{h:["Drinking water","Agua para beber"]},{p:["The park put in drinking fountains in 2021. We do not know where the tap water comes from.","El parque puso bebederos en 2021. No sabemos de d\xF3nde viene el agua de la llave."]},{h:["Wastewater","Aguas residuales"]},{p:["The park treats its own wastewater, according to a 2025 article about Bahidor\xE1. We do not know where the plant is or how big it is.","El parque trata sus propias aguas residuales, seg\xFAn un art\xEDculo de 2025 sobre Bahidor\xE1. No sabemos d\xF3nde est\xE1 la planta ni de qu\xE9 tama\xF1o es."]},{h:["Rubbish","Basura"]},{p:["Foam has been banned since 2019. Rubbish is sorted, and garden waste becomes compost at the nursery.","El unicel est\xE1 prohibido desde 2019. La basura se separa y los restos del jard\xEDn se vuelven composta en el vivero."]},{h:["Phone and wifi","Tel\xE9fono y wifi"]},{p:["Guests say the signal comes and goes, and that wifi works near the restaurant. Save your tickets on the phone before you arrive.","Los visitantes dicen que la se\xF1al va y viene, y que el wifi funciona cerca del restaurante. Guarda tus boletos en el tel\xE9fono antes de llegar."]},{src:["From INEGI, CONAGUA, the park\u2019s blog and Bluewire. The power line and the far end of the field ditch can be 25 m off, and the canals 8 m.","De INEGI, CONAGUA, el blog del parque y Bluewire. La l\xEDnea el\xE9ctrica y el tramo final de la zanja pueden tener 25 m de error, y los canales 8 m."]}];var Tu=[{id:"espacios",name:["Halls and gardens","Salones y jardines"],sub:["Sizes, rents and what each one suits","Tama\xF1os, rentas y para qu\xE9 sirve cada uno"],body:[{p:["These rents are from the wedding site bodas.com.mx, which does not date them. They are the same for 50 guests or 400. The site also says banquets for 100 to 600 people and one event a day. Ask the park for its price in writing.","Estas rentas son del sitio bodas.com.mx, que no les pone fecha. Son iguales para 50 invitados que para 400. El sitio tambi\xE9n dice banquetes de 100 a 600 personas y un evento por d\xEDa. Pide el precio al parque por escrito."]},{dl:[[["Quinta Margarita","Quinta Margarita"],["30,000 pesos","$30,000"]],[["Fuerte Bamb\xFA","Fuerte Bamb\xFA"],["80,000 pesos","$80,000"]],[["Jard\xEDn de la O","Jard\xEDn de la O"],["120,000 pesos","$120,000"]]]},{h:["For a dinner or a party","Para una cena o una fiesta"]},{dl:[[["Sal\xF3n Fuerte Bamb\xFA","Sal\xF3n Fuerte Bamb\xFA"],["Half-round hall under a red roof, about 34 m across. The park\u2019s Mexican Night dinner was here in 2026.","Sal\xF3n de media luna con techo rojo, de unos 34 m de ancho. Aqu\xED fue la cena de la Noche Mexicana de 2026."]],[["Fuerte Bamb\xFA garden","Jard\xEDn de Fuerte Bamb\xFA"],["About 4,000 m\xB2 of lawn, walled, with its own pool and bunk rooms.","Unos 4,000 m\xB2 de jard\xEDn, con barda, alberca propia y cuartos para dormir."]],[["Quinta Margarita","Quinta Margarita"],["About 3,000 m\xB2 of oval lawn, with a pool and eight rooms.","Unos 3,000 m\xB2 de jard\xEDn ovalado, con alberca y ocho cuartos."]],[["Los Amates","Los Amates"],["Restaurant and terrace. The Christmas Eve dinner was here in 2026.","Restaurante y terraza. Aqu\xED fue la cena de Nochebuena de 2026."]]]},{go:["salon_fb","fuerte","quinta","amates"]},{h:["For a ceremony","Para una ceremonia"]},{dl:[[["Jard\xEDn de eventos","Jard\xEDn de eventos"],["Round sandy clearing under the trees. It was once called Bodas.","Claro redondo de arena bajo los \xE1rboles. Antes se llamaba Bodas."]],[["Jard\xEDn de la O","Jard\xEDn de la O"],["Paved garden with big trees. Its spot on the map is approximate.","Jard\xEDn con piso y \xE1rboles grandes. Su lugar en el mapa es aproximado."]]]},{go:["jardin_ev","jardin_o"]},{h:["For a talk, a class or a retreat","Para una charla, una clase o un retiro"]},{dl:[[["Sal\xF3n de usos m\xFAltiples","Sal\xF3n de usos m\xFAltiples"],["Thatched hall, 18 m across. The park offers speakers, a projector and screens.","Sal\xF3n de palma de 18 m de ancho. El parque ofrece bocinas, proyector y pantallas."]],[["Asoleadero","Asoleadero"],["Pale stone bank by the river. A trade fair had yoga here at 7:00.","Orilla de piedra clara junto al r\xEDo. Durante una feria hubo aqu\xED yoga a las 7:00."]]]},{go:["salon","asoleadero"]},{h:["For a crowd","Para mucha gente"]},{p:["The central lawn has about 5,400 m\xB2, the camping lawn 5,000 and the football pitch 2,700. Bahidor\xE1 uses all three.","El jard\xEDn central tiene unos 5,400 m\xB2, el del camping 5,000 y la cancha de f\xFAtbol 2,700. Bahidor\xE1 usa los tres."]},{go:["prado","camping","futbol"]},{src:["Areas are measured on this map. The park publishes no rents and does not say how many people each hall fits.","Las \xE1reas se midieron en este mapa. El parque no publica rentas ni dice cu\xE1nta gente cabe en cada sal\xF3n."]},{links:[["https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719",["Wedding directory","Directorio de bodas"]]]}]},{id:"camas",name:["Food and beds","Comida y camas"],sub:["Where guests eat and sleep","D\xF3nde comen y duermen los invitados"],body:[{h:["Beds","Camas"]},{dl:[[["Fuerte Bamb\xFA","Fuerte Bamb\xFA"],["180 to 186 people in bunk rooms for six, with shared bathrooms","De 180 a 186 personas en cuartos para seis, con literas y ba\xF1os compartidos"]],[["Quinta Margarita","Quinta Margarita"],["About 72 people in eight rooms for nine, each with a bathroom","Unas 72 personas en ocho cuartos para nueve, cada uno con ba\xF1o"]],[["Hotel","Hotel"],["16 rooms for up to four people, and a few suites","16 habitaciones para hasta cuatro personas y algunas suites"]],[["Glamping","Glamping"],["Furnished tents for two to four people. There were 10 in 2018, according to the park, and 35 in about 2025, according to the tent maker.","Tiendas de campa\xF1a amuebladas para dos a cuatro personas. Eran 10 en 2018, seg\xFAn el parque, y 35 hacia 2025, seg\xFAn el fabricante."]],[["Camping","Camping"],["Guests bring their own tents. Quiet from 23:00 to 7:00.","Cada quien lleva su casa de campa\xF1a. Silencio de 23:00 a 7:00."]]]},{go:["fuerte","quinta","hotel","glamping","camping"]},{p:["To book Fuerte Bamb\xFA or Quinta Margarita for a group, call or write on WhatsApp.","Para reservar Fuerte Bamb\xFA o Quinta Margarita para un grupo, llama o escribe por WhatsApp."]},{links:[["https://wa.me/527341142287",["WhatsApp","WhatsApp"]],["tel:+527341202916",["Call (734) 120 2916","Llamar al (734) 120 2916"]]]},{h:["More beds nearby","M\xE1s camas cerca"]},{dl:[[["Hotel Violet","Hotel Violet"],["1.7 km by road","A 1.7 km por carretera"]],[["Grand Hotel Tlaltizap\xE1n","Grand Hotel Tlaltizap\xE1n"],["2.6 km","A 2.6 km"]],[["El Tr\xE9bol","El Tr\xE9bol"],["13 km","A 13 km"]],[["Los Laureles","Los Laureles"],["15 km","A 15 km"]],[["Hacienda Cocoyoc","Hacienda Cocoyoc"],["29 km, about 36 minutes","A 29 km, unos 36 minutos"]]]},{h:["Food","Comida"]},{p:["The park cooks banquets, buffets, three-course meals and coffee breaks. It gives no price per person. Its own dinners in December 2026 cost 1,350 pesos on Christmas Eve and 2,300 on New Year\u2019s Eve.","El parque prepara banquetes, buffets, comidas de tres tiempos y coffee breaks. No publica precio por persona. Sus propias cenas de diciembre de 2026 costaron $1,350 en Nochebuena y $2,300 en A\xF1o Nuevo."]},{p:["The wedding directory says you can bring your own caterer, cake, music and photographer, with free corkage. The park\u2019s own rules are stricter on alcohol and glass, so get this in the contract.","El directorio de bodas dice que puedes llevar banquete, pastel, m\xFAsica y fot\xF3grafo propios, con descorche gratis. El reglamento del parque es m\xE1s estricto con el alcohol y el vidrio, as\xED que p\xEDdelo en el contrato."]},{h:["Extras the park offers","Extras que ofrece el parque"]},{ul:[["A private bonfire with wood, lighting, someone to watch it, and marshmallows","Fogata privada con le\xF1a, encendido, supervisi\xF3n y bombones"],["A romantic dinner","Cena rom\xE1ntica"],["Birthdays","Cumplea\xF1os"],["A certified coach and facilitators for companies","Coach certificado y facilitadores para empresas"]]},{src:["Bed numbers come from pages dated 2002 to 2025. Confirm them with the park. Food and extras from lasestacas.com and bodas.com.mx.","El n\xFAmero de camas viene de p\xE1ginas de 2002 a 2025. Conf\xEDrmalo con el parque. Comida y extras de lasestacas.com y bodas.com.mx."]}]},{id:"permisos",name:["Rules and permits","Reglas y permisos"],sub:["Sound, alcohol, fire and paperwork","Sonido, alcohol, fuego y tr\xE1mites"],body:[{h:["Get these in the contract","Pide esto en el contrato"]},{ul:[["Sound. Speakers over 5 inches need the park\u2019s permission.","Sonido. Las bocinas de m\xE1s de 5 pulgadas necesitan permiso del parque."],["When the music stops. The wedding directory says 23:00, but the park\u2019s own parties ran to 1:00 and 2:00.","Hora de cierre de la m\xFAsica. El directorio de bodas dice 23:00, pero las fiestas del parque terminaron a la 1:00 y a las 2:00."],["Alcohol. The 2022 rules banned it inside Fuerte Bamb\xFA and Quinta Margarita. The current rules do not mention it, and the directory offers free corkage.","Alcohol. El reglamento de 2022 lo prohib\xEDa dentro de Fuerte Bamb\xFA y Quinta Margarita. El actual no lo menciona, y el directorio ofrece descorche gratis."],["Electricity and suppliers. At a trade fair here in 2025 the stands had electricity and internet, and vans drove through the suppliers\u2019 entrance to the garden. Ask what you would get.","Electricidad y proveedores. En una feria de 2025 los stands tuvieron electricidad e internet, y las camionetas entraron por la entrada de proveedores hasta el jard\xEDn. Pregunta qu\xE9 tendr\xEDas t\xFA."],["Rain. The park publishes no plan for it.","Lluvia. El parque no publica ning\xFAn plan."]]},{h:["Rules for every guest","Reglas para todos los invitados"]},{ul:[["Once you leave the park you cannot come back in that day","Si sales del parque ya no puedes volver a entrar ese d\xEDa"],["No glass, polystyrene foam, gas tanks or drones","Nada de vidrio, unicel, tanques de gas ni drones"],["Fires and tents only where the park says, and fires out by 23:00","Fogatas y casas de campa\xF1a solo donde indique el parque, y fogatas apagadas a las 23:00"],["No speakers around the pools","Sin bocinas en la zona de albercas"]]},{p:["The park is inside a state nature reserve. Its rules ban sound or light that disturbs animals or other visitors.","El parque est\xE1 dentro de una reserva natural del estado. Sus reglas proh\xEDben el sonido o la luz que molesten a los animales o a otros visitantes."]},{h:["Town fees","Pagos al municipio"]},{p:["Tlaltizap\xE1n charges by the day. These examples come from its 2025 law, worked out with the 2026 unit of 117.31 pesos. The town decides which one is yours and what it costs this year.","Tlaltizap\xE1n cobra por d\xEDa. Estos ejemplos salen de su ley de 2025, calculados con la UMA de 2026, de $117.31. El municipio decide cu\xE1l te toca y cu\xE1nto cuesta este a\xF1o."]},{dl:[[["Fair, show or similar","Expo, espect\xE1culo o similar"],["938 pesos","$938"]],[["Event with alcohol","Evento con alcohol"],["1,173","$1,173"]],[["Electronic music event or rave","Evento de m\xFAsica electr\xF3nica o rave"],["158,369, with or without alcohol","$158,369, con o sin alcohol"]]]},{p:["Dances, tournaments and other popular events with alcohol pay by the number of people:","Los bailes, torneos y otros eventos populares con alcohol pagan seg\xFAn la asistencia:"]},{dl:[[["Under 50","Menos de 50"],["2,229 pesos","$2,229"]],[["51 to 100","De 51 a 100"],["2,933","$2,933"]],[["101 to 200","De 101 a 200"],["4,106","$4,106"]],[["201 to 500","De 201 a 500"],["5,866","$5,866"]],[["501 to 1,000","De 501 a 1,000"],["11,731","$11,731"]],[["1,001 to 2,000","De 1,001 a 2,000"],["35,193","$35,193"]],[["More than that","M\xE1s de eso"],["58,655","$58,655"]]]},{p:["Fines: 2,346 to 23,462 pesos for an event without a permit, and 5,866 to 11,731 for one that passes 100 decibels over 4 hours.","Multas: de $2,346 a $23,462 por un evento sin permiso, y de $5,866 a $11,731 si pasa de 100 decibeles durante 4 horas."]},{p:["Town office: Hidalgo Sur 2. A 2020 sheet says 9:00 to 16:00.","Oficina del municipio: Hidalgo Sur 2. Una ficha de 2020 dice de 9:00 a 16:00."]},{links:[["tel:+527343450020",["Call the town, 734 345 0020","Llamar al municipio, 734 345 0020"]]]},{h:["Other permits","Otros permisos"]},{dl:[[["Public events, big crowds, risky activities","Eventos p\xFAblicos, mucha gente, actividades de riesgo"],["The organizer applies to the town\u2019s civil protection office before the event, with a safety plan it has to approve. Guards and medics must be registered. Stages, stands and other temporary structures need a signed letter from a qualified expert. Older and disabled guests need places near the exits.","Quien organiza presenta su solicitud a Protecci\xF3n Civil del municipio antes del evento, con un programa de seguridad que debe aprobarse. Los guardias y m\xE9dicos deben estar registrados. Los escenarios, gradas y otras estructuras temporales necesitan una carta responsiva de un perito calificado. Las personas mayores o con discapacidad necesitan lugares cerca de las salidas."]],[["Recorded music","M\xFAsica grabada"],["The authors\u2019 society SACM charges a fee. Its online calculator is only a guide. For a wedding in a party hall it gives 1,050 pesos for up to 100 people, 2,100 for 200 and 3,150 for 400, and in a hotel\u2019s hall 4,200. For a company event, 17,500. Ask the park which one fits and who pays.","La SACM cobra una cuota. Su calculadora en l\xEDnea es solo una gu\xEDa. Para una boda en un sal\xF3n de fiestas da $1,050 hasta 100 personas, $2,100 hasta 200 y $3,150 hasta 400, y en el sal\xF3n de un hotel $4,200. Para un evento de empresa, $17,500. Pregunta al parque cu\xE1l aplica y qui\xE9n paga."]],[["Film and adverts","Cine y publicidad"],["Commercial filming, photos or sound recording with specialist equipment need the state environment office\u2019s approval, because the park is in a nature reserve. It has up to three months to answer. The park also reviews commercial shoots itself. The state film office helps for free: (777) 313 5680, extension 1525.","Filmar, fotografiar o grabar sonido con fines comerciales y equipo especializado necesita autorizaci\xF3n de la secretar\xEDa estatal del medio ambiente, porque el parque est\xE1 en una reserva. Tiene hasta tres meses para contestar. El parque tambi\xE9n revisa las sesiones comerciales. La oficina de cine del estado ayuda gratis: (777) 313 5680, extensi\xF3n 1525."]]]},{src:["From the park\u2019s rules, the Tlaltizap\xE1n income laws for 2025 and 2026, the state civil protection law, the reserve programme of 2016 and SACM. This is a guide and not legal advice.","Del reglamento del parque, las leyes de ingresos de Tlaltizap\xE1n de 2025 y 2026, la ley estatal de protecci\xF3n civil, el programa de la reserva de 2016 y la SACM. Es una gu\xEDa y no asesor\xEDa legal."]}]},{id:"llegar",name:["Getting guests here","C\xF3mo llegan los invitados"],sub:["Roads, buses, weather and help nearby","Carreteras, autobuses, clima y ayuda cerca"],body:[{h:["By car","En auto"]},{dl:[[["Mexico City","Ciudad de M\xE9xico"],["120 km, about 2 hours","120 km, unas 2 horas"]],[["Mexico City airport","Aeropuerto de la Ciudad de M\xE9xico"],["125 km, about 2 hours","125 km, unas 2 horas"]],[["Cuernavaca","Cuernavaca"],["43 km, 52 minutes","43 km, 52 minutos"]],[["Tepoztl\xE1n","Tepoztl\xE1n"],["42 km, 49 minutes","42 km, 49 minutos"]],[["Cuautla","Cuautla"],["30 km, 38 minutes","30 km, 38 minutos"]]]},{p:["Times are without traffic. Tolls from Mexico City are 213 pesos each way. Take highway 95D, La Pera toward Cuautla, the Oacalco exit, Yautepec, then state road 2 south to the \u201CLas Estacas\u201D turn.","Tiempos sin tr\xE1fico. Las casetas desde la Ciudad de M\xE9xico suman $213 por viaje. Toma la 95D, La Pera hacia Cuautla, la salida Oacalco, Yautepec y la carretera estatal 2 al sur hasta la desviaci\xF3n \u201CLas Estacas\u201D."]},{go:["acceso","estacionamiento"]},{p:["Drive in daylight. If guests come from abroad, ask them to read their government\u2019s travel advice for Morelos.","Maneja de d\xEDa. Si vienen invitados de otro pa\xEDs, p\xEDdeles que lean los consejos de viaje de su gobierno sobre Morelos."]},{h:["By bus","En autob\xFAs"]},{p:["Buses from the Taxque\xF1a terminal reach Jojutla in about 2 hours. From there a combi marked \u201CLas Estacas - Santa Isabel\u201D goes to the park. You can also take a bus to Yautepec and a taxi from there, which has cost visitors 100 to 300 pesos. For a group, hire a coach.","Los autobuses de la terminal Taxque\xF1a llegan a Jojutla en unas 2 horas. De ah\xED sale una combi que dice \u201CLas Estacas - Santa Isabel\u201D. Tambi\xE9n puedes ir en autob\xFAs a Yautepec y de ah\xED tomar un taxi, que a otros visitantes les cost\xF3 de $100 a $300. Para un grupo conviene rentar un autob\xFAs."]},{h:["When to come","Cu\xE1ndo venir"]},{p:["Usual day and night temperatures in \xB0C, and days with rain in the month.","Temperaturas normales de d\xEDa y de noche en \xB0C, y d\xEDas de lluvia en el mes."]},{dl:[[["January","Enero"],["31\xB0 / 11\xB0, rain on 1 day","31\xB0 / 11\xB0, lluvia 1 d\xEDa"]],[["February","Febrero"],["34\xB0 / 12\xB0, hardly any rain","34\xB0 / 12\xB0, casi sin lluvia"]],[["March","Marzo"],["35\xB0 / 14\xB0, rain on 1 day","35\xB0 / 14\xB0, lluvia 1 d\xEDa"]],[["April","Abril"],["37\xB0 / 17\xB0, rain on 2 days","37\xB0 / 17\xB0, lluvia 2 d\xEDas"]],[["May","Mayo"],["37\xB0 / 19\xB0, rain on 7 days","37\xB0 / 19\xB0, lluvia 7 d\xEDas"]],[["June","Junio"],["34\xB0 / 19\xB0, rain on 15 days","34\xB0 / 19\xB0, lluvia 15 d\xEDas"]],[["July","Julio"],["32\xB0 / 18\xB0, rain on 14 days","32\xB0 / 18\xB0, lluvia 14 d\xEDas"]],[["August","Agosto"],["32\xB0 / 19\xB0, rain on 17 days","32\xB0 / 19\xB0, lluvia 17 d\xEDas"]],[["September","Septiembre"],["31\xB0 / 19\xB0, rain on 16 days","31\xB0 / 19\xB0, lluvia 16 d\xEDas"]],[["October","Octubre"],["32\xB0 / 17\xB0, rain on 7 days","32\xB0 / 17\xB0, lluvia 7 d\xEDas"]],[["November","Noviembre"],["32\xB0 / 14\xB0, rain on 2 days","32\xB0 / 14\xB0, lluvia 2 d\xEDas"]],[["December","Diciembre"],["31\xB0 / 11\xB0, hardly any rain","31\xB0 / 11\xB0, casi sin lluvia"]]]},{p:["Most rain falls from June to September. The park is busiest at Easter, from mid-July to the end of August, on long weekends and from 19 December to 7 January.","Casi toda la lluvia cae de junio a septiembre. El parque se llena en Semana Santa, de mediados de julio a fin de agosto, en los puentes y del 19 de diciembre al 7 de enero."]},{h:["Close by","Cerca del parque"]},{dl:[[["Shop (OXXO)","Tienda (OXXO)"],["2.4 km","2.4 km"]],[["LP gas","Gas LP"],["5 km","5 km"]],[["Pharmacy","Farmacia"],["5.1 km","5.1 km"]],[["Clinic, Ticum\xE1n","Centro de salud, Ticum\xE1n"],["5.4 km","5.4 km"]],[["Petrol","Gasolinera"],["5.5 km","5.5 km"]],[["Ice","Hielo"],["5.7 km","5.7 km"]],[["Cash machine (Banorte)","Cajero (Banorte)"],["6.5 km","6.5 km"]],[["Hospital, Jojutla","Hospital, Jojutla"],["19 km, 23 minutes","19 km, 23 minutos"]]]},{p:["We found no electric car charger within 20 km. Phone signal at the park comes and goes.","No encontramos cargador para autos el\xE9ctricos en 20 km. En el parque, la se\xF1al del tel\xE9fono va y viene."]},{h:["Emergency","Emergencias"]},{links:[["tel:911",["911","911"]],["tel:+527343441153",["Hospital, 734 344 1153","Hospital, 734 344 1153"]],["tel:+527341209661",["Civil protection, 734 120 9661","Protecci\xF3n Civil, 734 120 9661"]]]},{h:["Tables and chairs to rent","Renta de mesas y sillas"]},{links:[["tel:+527341273731",["Ticum\xE1n, 734 127 3731","Ticum\xE1n, 734 127 3731"]],["tel:+527343451964",["Padilla, 734 345 1964","Padilla, 734 345 1964"]]]},{src:["Distances by road from the park gate, from OpenStreetMap. Shops from INEGI\u2019s business directory of November 2026. Weather from two official stations 3.4 km away, last 30 years. Tolls from CAPUFE, 30 November 2026.","Distancias por carretera desde la entrada, de OpenStreetMap. Negocios del directorio del INEGI de noviembre de 2026. Clima de dos estaciones oficiales a 3.4 km, \xFAltimos 30 a\xF1os. Casetas de CAPUFE, 30 de noviembre de 2026."]}]},{id:"cotizar",name:["Ask for a quote","Pide una cotizaci\xF3n"],sub:["Who to call and what to send","A qui\xE9n llamar y qu\xE9 mandar"],body:[{p:["Las Estacas runs events itself. You send an idea and a date, choose the spaces, sign the rules and the contract, and the park\u2019s team works with you on the day.","Las Estacas organiza los eventos con su propio equipo. Mandas tu idea y una fecha, eliges los espacios, firmas las reglas y el contrato, y ese d\xEDa trabajas con el equipo del parque."]},{links:[["https://lasestacas.com/cotizaciones/",["Quote page","P\xE1gina de cotizaciones"]],["https://wa.me/527341142287",["WhatsApp","WhatsApp"]],["tel:+527341202916",["Call (734) 120 2916","Llamar al (734) 120 2916"]],["mailto:ventas@lasestacas.com",["ventas@lasestacas.com","ventas@lasestacas.com"]]]},{p:["The park answers every day from 8:00 to 22:00. The Mexico City line, (55) 3004 5300, answers Monday to Friday 8:00 to 15:00 and Saturday 8:00 to 13:00. Groups of more than 20 get a discount if they ask.","En el parque contestan todos los d\xEDas de 8:00 a 22:00. La l\xEDnea de la Ciudad de M\xE9xico, (55) 3004 5300, contesta de lunes a viernes de 8:00 a 15:00 y s\xE1bado de 8:00 a 13:00. Los grupos de m\xE1s de 20 personas tienen descuento si lo piden."]},{h:["Send this","Manda esto"]},{ul:[["The date, and a second choice","La fecha y una segunda opci\xF3n"],["How many guests, and how many stay the night","Cu\xE1ntos invitados y cu\xE1ntos se quedan a dormir"],["Which spaces, from this map","Qu\xE9 espacios, seg\xFAn este mapa"],["Food from the park or your own caterer","Comida del parque o banquete propio"],["Music, speakers and the hour you want to end","M\xFAsica, bocinas y a qu\xE9 hora quieres terminar"],["Anything unusual: a stage, a bonfire, filming, boats","Algo especial: escenario, fogata, filmaci\xF3n, balsas"]]},{h:["Ask this","Pregunta esto"]},{ul:[["Does the rent include park entry for guests?","\xBFLa renta incluye la entrada al parque de los invitados?"],["Will other visitors be in the same space?","\xBFHabr\xE1 otros visitantes en el mismo espacio?"],["How many people fit, seated and standing?","\xBFCu\xE1nta gente cabe, sentada y de pie?"],["How much power is there, and do we need a generator?","\xBFCu\xE1nta electricidad hay y hace falta una planta?"],["Where do we go if it rains?","\xBFA d\xF3nde vamos si llueve?"],["When can suppliers set up and clear?","\xBFCu\xE1ndo pueden montar y desmontar los proveedores?"],["Who gets the permits, you or us?","\xBFQui\xE9n tramita los permisos, ustedes o nosotros?"],["What do we lose if we cancel?","\xBFQu\xE9 perdemos si cancelamos?"]]},{h:["Events other people run here","Eventos que otros organizan aqu\xED"]},{dl:[[["Expo Glamping","Expo Glamping"],["A trade fair with stands, talks and dinners, 18 to 20 Nov 2026","Feria con stands, charlas y cenas, 18 a 20 nov 2026"]],[["Santuario","Santuario"],["A yoga day with a picnic for 1,800 pesos, 11 Mar 2023","D\xEDa de yoga con picnic por $1,800, 11 mar 2023"]],[["Triestacas","Triestacas"],["A triathlon, next on 23 and 24 Jan 2027","Triatl\xF3n, el pr\xF3ximo 23 y 24 ene 2027"]],[["Bahidor\xE1","Bahidor\xE1"],["A music festival since 2013, next on 12 to 14 Feb 2027","Festival de m\xFAsica desde 2013, el pr\xF3ximo del 12 al 14 feb 2027"]]]},{src:["Contacts from lasestacas.com, December 2026.","Contactos de lasestacas.com, diciembre de 2026."]}]}];var mn=(i,e,t,n,s,a={})=>({id:i,c:"event",x:e,z:t,en:{n:n[0],t:s[0]},es:{n:n[1]||n[0],t:s[1]},p:10,d:70,...a}),Au=[4,950],_a=(i,e,t,n)=>{let s=[];for(let a=e;a<=t;a+=n){let r=i.river.at(a);s.push([r.x,r.z])}return s},Eu=()=>({view:[-60,-20,760,{az:.4,el:.8}],course:i=>_a(i,...Au,6),set:i=>({buoys:_a(i,...Au,50)})}),Cu=i=>[mn(i+"a",-14,265,["Lower end of the lap","Extremo bajo de la vuelta"],["The race probably starts here, at the last place to get out of the river. Another race started here in 2024.","Lo m\xE1s probable es que la carrera empiece aqu\xED, en el \xFAltimo punto para salir del r\xEDo. Otra empez\xF3 aqu\xED en 2024."],{a:1,nr:1}),mn(i+"b",-88,-326,["Upper end of the lap","Extremo alto de la vuelta"],["Both distances end with a lap up the river, so the finish is probably at the spring.","Las dos distancias terminan con una vuelta r\xEDo arriba, as\xED que la meta debe de estar aqu\xED, en el manantial."],{a:1,p:12,nr:1})],Ru=[-82,246],Yi=(i,e,t,n,s={})=>({id:i,name:e,from:t,to:t,body:n,...s}),Iu=["Night swim","Nado nocturno"],Pu=["Swim and run","Acuatl\xF3n"];var Xl=(i,e)=>i.site.L.find(t=>t.id===e),$g=i=>({arches:[{p:[[-112,-119],[-106,-113],[-73,-72]],gap:5.2}],rails:[{p:Xl(i,"puente1").p,w:1.9}],paths:["jardin1","jardin2","prado"].map(e=>({p:Xl(i,e).p,w:Xl(i,e).w})),fires:[{x:50,z:150,big:1}],festoons:[[[-42.2,-34.2],[-31.7,-26.5]],[[-48.5,-25.6],[-37.9,-18]],[[-42.2,-34.2],[-37.9,-18]],[[-48.5,-25.6],[-31.7,-26.5]],[[-70,261],[-57,260]],[[-57,260],[-58,272]],[[-58,272],[-70,261]]].map(([e,t])=>({a:e,b:t})),huts:[{x:-41.3,z:-32.7,r:36},{x:-38.2,z:-30.5,r:36},{x:-35.1,z:-28.3,r:36},{x:-46.8,z:-25.1,r:216},{x:-43.7,z:-22.9,r:216},{x:-40.7,z:-20.7,r:216}],tables:[[-43.7,-29.8,40],[-42.6,-26.5,30],[-39.1,-26.6,44],[-38,-23.3,33]],mats:[[-66,263,10],[-61,262,-20],[-62,268,35],[-59,266,80]]}),Jg=[mn("mercado",-40,-26,["Night market","Mercado nocturno"],["Food and hot drinks from wooden stalls, in the Jard\xEDn de la O.","Comida y bebidas calientes en puestos de madera, en el Jard\xEDn de la O."],{a:1,p:12,d:60}),mn("talleres",-64,266,["Workshops","Talleres"],["18:00 to 20:30 in the Jard\xEDn de las Hamacas: wooden ornaments, scented candles and paper lanterns.","18:00 a 20:30 en el Jard\xEDn de las Hamacas: adornos de madera, velas arom\xE1ticas y faroles de papel."],{a:1,p:11,d:60}),mn("fogata",50,150,["Bonfire and concert","Fogata y concierto"],["20:00 to 22:00 in the Zona de la Cruz. Ask at the gate where that is. We do not know, and this fire is a stand-in.","20:00 a 22:00 en la Zona de la Cruz. Pregunta en la entrada d\xF3nde queda. No lo sabemos, y esta fogata es solo de muestra."],{a:1,p:12,d:70,nr:1}),mn("arcos",-92,-94,["Arches of light","Arcos de luz"],["Tunnels of lit palms, and a Tunnel of Wishes where visitors hang painted slices of wood.","T\xFAneles de palmas iluminadas y un T\xFAnel de los Deseos donde se cuelgan rodajas de madera pintadas."],{a:1,p:11,d:55,nr:1}),mn("p_luz",-24,-7,["Lit bridge","Puente iluminado"],["Small lights hang from the cables all the way across.","Peque\xF1as luces cuelgan de los cables de lado a lado."],{p:9,d:45})],ba=[{id:"tlahuilli",name:["Tlahuilli, the light walk","Tlahuilli, recorrido de luces"],short:["Tlahuilli","Tlahuilli"],from:"2026-12-19",to:"2027-01-09",off:["2026-12-24","2026-12-31"],hours:["18:00 to 22:00","18:00 a 22:00"],at:"18:00",till:"22:00",tickets:"https://lasestacas.com/tlahuilli/",light:"night",view:[-10,70,430,{az:.3,el:.72}],viewTall:[-10,90,820,{az:.12,el:.8}],set:$g,pins:Jg,body:cu},{id:"finano",name:["New Year\u2019s Eve dinner","Cena de Fin de A\xF1o"],short:["New Year\u2019s dinner","Fin de A\xF1o"],from:"2026-12-31",to:"2026-12-31",hours:["19:30 to 2:00","19:30 a 2:00"],at:"19:30",till:"02:00",tickets:"https://lasestacas.com/fin-de-anio/",body:uu},{id:"nado",name:["River swim, 3 and 5 km","Nado en r\xEDo, 3 y 5 km"],short:["River swim","Nado en r\xEDo"],from:"2027-01-09",to:"2027-01-09",hours:["First start 8:00","Primera salida 8:00"],tickets:"https://lasestacas.com/nado-en-rio-3-km-y-5-km-singles-y-relevos-enero-2027/",...Eu(),pins:Cu("s1"),body:hu},{id:"triestacas",name:["Triestacas triathlon","Triatl\xF3n Triestacas"],short:["Triathlon","Triatl\xF3n"],from:"2027-01-23",to:"2027-01-24",hours:["First start 7:30. Sold out","Primera salida 7:30. Agotado"],view:[-95,22,790,{az:.4,el:.88}],course:i=>_a(i,4,868,6),set:i=>({buoys:[..._a(i,4,700,50),..._a(i,850,872,6)],gates:[{x:-139,z:45,r:8,w:7,hue:2}]}),pins:[mn("t1",-88,-328,["Sprint start","Salida sprint"],["The 750 m swim starts here, at the Borboll\xF3n, and goes down the river.","El nado de 750 m empieza aqu\xED, en el Borboll\xF3n, y va r\xEDo abajo."],{a:1,p:12}),mn("t2",-8,-181,["Olympic start","Salida ol\xEDmpica"],["At Poza Chica. The super sprint starts here too: 345 m, straight down to the exit. The Olympic 1.4 km first goes up to the Borboll\xF3n, then all the way down to the turn.","En Poza Chica. El s\xFAper sprint tambi\xE9n empieza aqu\xED: 345 m, directo hasta la salida del agua. El ol\xEDmpico de 1.4 km primero sube al Borboll\xF3n y luego baja hasta la vuelta."],{a:1}),mn("t6",Ru[0],Ru[1],["Olympic turn","Vuelta ol\xEDmpica"],["Swimmers go around the buoys and back up the river to the exit. This spot is from the course map. The written course says 150 m past the south footbridge, which would be farther down.","Se da vuelta en las boyas y se regresa r\xEDo arriba hasta la salida del agua. Este lugar sale del plano. El texto dice 150 m despu\xE9s del puente sur, que ser\xEDa m\xE1s abajo."],{a:1,nr:1}),mn("t3",-137,88,["Out of the river","Salida del agua"],["Swimmers climb out beside the football pitch. The Saturday and Sunday exits are about 25 m apart.","Se sale del r\xEDo junto a la cancha de f\xFAtbol. Las salidas del s\xE1bado y del domingo est\xE1n a unos 25 m una de otra."],{a:1}),mn("t4",-168,42,["Bikes","Transici\xF3n"],["Swimmers get on their bikes here, beside the pitch. The Saturday and Sunday areas are about 45 m apart.","Aqu\xED se cambia del nado a la bicicleta, junto a la cancha. Las zonas del s\xE1bado y del domingo est\xE1n a unos 45 m una de otra."],{a:1}),mn("t5",-140,28,["Finish","Meta"],["On the river side of the pitch. The Saturday and Sunday finish lines are about 35 m apart.","En el lado de la cancha que da al r\xEDo. Las metas del s\xE1bado y del domingo est\xE1n a unos 35 m una de otra."],{a:1,p:12})],body:du},{id:"bahidora",main:1,name:"Bahidor\xE1",from:"2027-02-12",to:"2027-02-14",tickets:"https://bahidora.com/",set:_u,view:Mu,viewTall:Su,note:["Layout from February 2026","Plano de febrero de 2026"],only:["borbollon","pozaazul"],tag:["Bahidor\xE1, 2026 map","Bahidor\xE1, mapa de 2026"],pins:bu,body:[...xo.slice(0,-1),...xu,xo[xo.length-1]]},Yi("nocturno1",Iu,"2027-03-06",pu),{id:"clinica",name:["Open water clinic","Cl\xEDnica de aguas abiertas"],from:"2027-03-12",to:"2027-03-14",tickets:"https://stopexcuses.com.mx/product/clinica-de-aguas-abiertas/",body:gu},Yi("nado2",["River swim, 1\xA0km or 750\xA0m","Nado en r\xEDo, 1\xA0km o 750\xA0m"],"2027-05-15",Wl),Yi("acuatlon1",Pu,"2027-07-03",ql),Yi("nado3",["River swim, 3 and 5 km","Nado en r\xEDo, 3 y 5 km"],"2027-08-07",vu,{...Eu(),pins:Cu("s4")}),Yi("nocturno2",Iu,"2027-09-25",mu),Yi("nado4",["River swim, 1\xA0km or 750\xA0m","Nado en r\xEDo, 1\xA0km o 750\xA0m"],"2027-10-16",Wl),Yi("acuatlon2",Pu,"2027-11-13",ql)],Yl=[{title:["Organize an event here","Organiza un evento aqu\xED"],pages:Tu},{title:["About the place","Sobre el lugar"],pages:[{id:"historia",name:["Stories of the park","Historias del parque"],sub:["Tarzan, The Supremes and the stakes in the river","Tarz\xE1n, The Supremes y las estacas del r\xEDo"],body:yu},{id:"servicios",name:["Power, water and waste","Luz, agua y basura"],sub:["Electricity, canals, drinking water and rubbish","Electricidad, canales, agua para beber y basura"],body:wu}]}];var et={deck:[.3,.2,.12],skirt:[.05,.05,.055],truss:[.3,.31,.32],black:[.03,.03,.034],cloth:[.8,.74,.6],wood:[.36,.23,.12],bamboo:[.52,.4,.19],fence:[.45,.46,.46],white:[.82,.8,.74]},ni=[[.62,.05,.2],[.05,.34,.42],[.8,.42,.05],[.34,.1,.46],[.1,.36,.16]],Lu=[[.7,.18,.05],[.08,.26,.46],[.1,.36,.2],[.74,.52,.08],[.42,.44,.45],[.55,.08,.12],[.1,.42,.46],[.6,.58,.5]];function Du(i,e,t){let n=!1;for(let s=0,a=i.length-1;s<i.length;a=s++)i[s][1]>t!=i[a][1]>t&&e<(i[a][0]-i[s][0])*(t-i[s][1])/(i[a][1]-i[s][1])+i[s][0]&&(n=!n);return n}function Nu(i,e){let t=i.hAt,n={},s=[],a=[],r=[],o=matchMedia("(prefers-reduced-motion:reduce)").matches,l=4177,h=()=>(l=l*16807%2147483647)/2147483647,f=null,m=i.yAt=(E,D)=>{if(Math.abs(E)<558&&Math.abs(D)<638)return t(E,D);if(!f){f=new Map;let de=i.D.gp;for(let ue=0;ue<de.length;ue+=3){if(Math.abs(de[ue])<540&&Math.abs(de[ue+2])<620||Math.abs(de[ue])>1500||Math.abs(de[ue+2])>1500)continue;let Ae=Math.floor(de[ue]/60)+"_"+Math.floor(de[ue+2]/60);(f.get(Ae)||f.set(Ae,[]).get(Ae)).push(ue)}}let $=0,ne=0,re=i.D.gp,Y=Math.floor(E/60),oe=Math.floor(D/60);for(let de=-1;de<=1;de++)for(let ue=-1;ue<=1;ue++)for(let Ae of f.get(Y+de+"_"+(oe+ue))||[]){let me=1/((re[Ae]-E)**2+(re[Ae+2]-D)**2+.5)**2;$+=me,ne+=me*re[Ae+1]}return $?ne/$:t(E,D)},u=(E,D)=>{let $=Math.floor((E+900)/150)+"_"+Math.floor((D+900)/150);return n[$]||(n[$]=new Cs)},_=(E,D,$,ne,re,Y,oe)=>{let de=E.p(D,$,ne);s.push([de[0],de[1],de[2],re,Y,oe])},c=E=>E.map(D=>Math.min(1,D*1.25+.1)),R=(E,D,$,ne,re)=>{let Y=null;for(let oe=0;oe<=re;oe++){let de=oe/re,ue=[D[0]+($[0]-D[0])*de,D[1]+($[1]-D[1])*de-ne*4*de*(1-de),D[2]+($[2]-D[2])*de];Y&&E.bar(Y,ue,.01,Q.rope,et.black,3),oe&&oe<re&&E.box(ue[0],ue[1]-.08,ue[2],.05,.07,.05,Q.lamp,[1,.72,.36]),oe%5===2&&_(E,ue[0],ue[1],ue[2],.5,6),Y=ue}},v=(E,D,$)=>{let ne=-1e9,re=Math.cos(E.r*Math.PI/180),Y=Math.sin(E.r*Math.PI/180);for(let oe of[-.5,0,.5])for(let de of[-.5,0,.5])ne=Math.max(ne,t(E.x+oe*D*re-de*$*Y,E.z+oe*D*Y+de*$*re));return ne},p=(E,D,$,ne,re,Y=.42)=>{for(let de of[-1,1])for(let ue of[-1,1])E.post(D+de*Y/2,$+ue*Y/2,ne,re,.035,Q.metal,et.truss,4);let oe=Math.max(2,Math.round((re-ne)/.9));for(let de=0;de<oe;de++){let ue=ne+(re-ne)*de/oe,Ae=ne+(re-ne)*(de+1)/oe;for(let me of[-1,1])E.bar([D-Y/2,de%2?Ae:ue,$+me*Y/2],[D+Y/2,de%2?ue:Ae,$+me*Y/2],.018,Q.metal,et.truss,3);for(let me of[-1,1])E.bar([D+me*Y/2,de%2?Ae:ue,$-Y/2],[D+me*Y/2,de%2?ue:Ae,$+Y/2],.018,Q.metal,et.truss,3)}},z=(E,D,$,ne=.42)=>{let re=Math.hypot($[0]-D[0],$[2]-D[2])||1,Y=-($[2]-D[2])/re*ne/2,oe=($[0]-D[0])/re*ne/2;for(let ue of[-1,1])for(let Ae of[0,ne])E.bar([D[0]+Y*ue,D[1]+Ae,D[2]+oe*ue],[$[0]+Y*ue,$[1]+Ae,$[2]+oe*ue],.032,Q.metal,et.truss,4);let de=Math.round(re/.8);for(let ue=0;ue<de;ue++){let Ae=ue/de,me=(ue+1)/de,ie=(Ie,Ue,G)=>[D[0]+($[0]-D[0])*Ie+Y*G,D[1]+($[1]-D[1])*Ie+Ue,D[2]+($[2]-D[2])*Ie+oe*G];for(let Ie of[-1,1])E.bar(ie(Ae,ue%2?ne:0,Ie),ie(me,ue%2?0:ne,Ie),.016,Q.metal,et.truss,3)}},X=(E,D,$,ne,re,Y=1.1)=>{for(let oe=0;oe<re;oe++)E.box(D,$+oe*.62,ne,Y,.58,.9,Q.flat,et.black),E.poly([[D-Y*.42,$+oe*.62+.06,ne+.46],[D+Y*.42,$+oe*.62+.06,ne+.46],[D+Y*.42,$+oe*.62+.52,ne+.46],[D-Y*.42,$+oe*.62+.52,ne+.46]],Q.flat,[.09,.09,.1])},w=[],U=E=>{let D=u(E.x,E.z).at(E.x,0,E.z,E.r),$=v(E,E.w,E.d),ne=t(E.x,E.z),re=ni[(E.hue||0)%ni.length],Y=E.w,oe=E.d;if(E.kind==="cube"){let de=$+E.h;D.box(0,ne-.5,0,Y,$+.35-ne+.5,oe,Q.wood,et.deck);for(let ue of[-1,1])for(let Ae of[-1,1])p(D,ue*(Y/2),Ae*(oe/2),ne-.2,de,.55);for(let ue of[-1,1])z(D,[-Y/2,de,ue*oe/2],[Y/2,de,ue*oe/2],.55),z(D,[ue*Y/2,de,-oe/2],[ue*Y/2,de,oe/2],.55);D.box(0,$+.4,-oe/2+.1,Y-.8,E.h-.6,.14,Q.flat,et.black);for(let ue of[-1,1])D.box(ue*(Y/2-.1),$+.4,-oe*.12,.14,E.h-.6,oe*.7,Q.flat,et.black);for(let ue=0;ue<8;ue++)D.box((ue-3.5)*(Y-2)/8,$+.8+ue%3*.5,-oe/2+.24,.16,E.h-2.4,.06,Q.lamp,ue%2?[.95,.25,.75]:[.35,.55,1]);D.box(0,$+.35,-oe*.12,3,1.05,.9,Q.wood,et.wood);for(let ue of[-1,1])X(D,ue*(Y/2+1.4),ne,oe/2-.3,6,1.4),X(D,ue*(Y/2+1.4),ne,-oe/2+.6,4,1.2);for(let ue=0;ue<8;ue++)w.push([D.p((ue/7-.5)*(Y-1),de,(ue%2?1:-1)*oe/2),ue%2?0:3,ue,.8].map((Ae,me)=>me===1?ni[Ae]:Ae));_(D,0,$+2,oe/2+2,1.4,16,c(re)),_(D,-4,$+2,oe/2+10,1.4,17,c(ni[0])),_(D,4,$+2,oe/2+17,1.2,17,c(ni[1])),a.push({x:E.x,z:E.z,w:Y+3,d:oe,r:E.r})}else if(E.kind==="den"){let Ae=(me,ie)=>{let Ie=me/9*Math.PI,Ue=ie/7,G=Math.sin(Math.acos(Math.min(1,Ue*.92)));return[Math.cos(Ie)*Y/2*G,ne-.1+Math.sin(Ie)*E.h*G,oe/2-Ue*oe]};for(let me=0;me<7;me++)for(let ie=0;ie<9;ie++){let Ie=[Ae(ie,me),Ae(ie+1,me),Ae(ie+1,me+1),Ae(ie,me+1)],Ue=[.05+h()*.05,.13+h()*.09,.03+h()*.03];D.poly(Ie,Q.canvas,Ue),D.poly(Ie.slice().reverse(),Q.canvas,Ue.map(G=>G*.6))}for(let me of[0,3,5]){let ie=null;for(let Ie=0;Ie<=9;Ie++){let Ue=Ae(Ie,me);ie&&D.bar(ie,Ue,.09,Q.bamboo,et.bamboo,5),ie=Ue}}D.box(0,ne,-.5,2.6,1.05,.8,Q.wood,et.wood);for(let me of[-1,1])X(D,me*(Y/2+.9),ne,oe/2-.2,4,1.1);for(let me=0;me<9;me++){let ie=Ae(me,0);D.box(ie[0]*.94,ie[1]*1-.2,ie[2]+.05,.12,.12,.12,Q.lamp,[1,.72,.36])}for(let me=0;me<4;me++)w.push([D.p((me/3-.5)*(Y-3),ne+E.h*.7,oe/2),re,me,.5]);_(D,0,$+2,oe/2,1.2,11),_(D,0,$+2,oe/2+7,1.4,16,c(re)),a.push({x:E.x,z:E.z,w:Y,d:oe,r:E.r})}else if(E.big){let de=$+1.35,ue=de+E.h;D.box(0,ne-.6,0,Y,de-ne+.6,oe,Q.wood,et.deck),D.box(0,ne-.6,0,Y+.06,de-ne+.5,oe+.06,Q.flat,et.skirt,"tb");for(let G of[-1,1])for(let A of[-1,1])p(D,G*(Y/2-.3),A*(oe/2-.3),ne-.2,ue,.6);z(D,[-Y/2,ue,oe/2-.3],[Y/2,ue,oe/2-.3],.6),z(D,[-Y/2,ue,-oe/2+.3],[Y/2,ue,-oe/2+.3],.6);for(let G of[-1,1])z(D,[G*(Y/2-.3),ue,-oe/2],[G*(Y/2-.3),ue,oe/2],.6);let Ae=[[-Y/2-.8,ue+.75,oe/2+1.4],[Y/2+.8,ue+.75,oe/2+1.4],[Y/2+.8,ue+.65,-oe/2-.4],[-Y/2-.8,ue+.65,-oe/2-.4]],me=[0,ue+2.6,0];for(let G=0;G<4;G++){let A=[Ae[G],Ae[(G+1)%4],me];D.poly(A,Q.canvas,et.cloth),D.poly(A.slice().reverse(),Q.canvas,et.cloth.map(le=>le*.7))}D.box(0,de,-oe/2+.5,Y-1.6,E.h-.2,.18,Q.flat,et.black);for(let G=0;G<9;G++)for(let A=0;A<4;A++)if((G*7+A*3)%5<3){let le=(G-4)*(Y-3)/9,ce=de+.9+A*(E.h-1.6)/4;D.box(le,ce,-oe/2+.66,(Y-3)/9*.82,(E.h-1.6)/4*.8,.06,Q.canvas,ni[(G+A)%5].map(fe=>fe*.9))}D.box(0,de,.2,3.6,1.05,1,Q.wood,et.wood);for(let G of[-1,1])X(D,G*(Y/2+1.3),ne,oe/2-.5,8,1.5),p(D,G*(Y/2+1.3),oe/2-1.7,ne,ue-.4,.5),D.box(G*(Y*.3),de,oe/2-.6,1.1,.42,.7,Q.flat,et.black);for(let G=0;G<=16;G++){let A=(G/16-.5)*(Y+4);if(D.post(A,oe/2+3,ne,ne+1.15,.03,Q.metal,et.fence,4),G<16)for(let le of[.25,1.1])D.bar([A,ne+le,oe/2+3],[A+(Y+4)/16,ne+le,oe/2+3],.022,Q.metal,et.fence,3)}let ie=oe/2+(E.foh||24),Ie=D.p(0,0,ie),Ue=t(Ie[0],Ie[2]);for(let G of[-1,1])for(let A of[-1,1])D.post(G*2,ie+A*1.6,Ue,Ue+2.7,.05,Q.metal,et.truss,4);for(let[G,A]of[[[-2.2,-1.8],[2.2,-1.8]],[[2.2,-1.8],[2.2,1.8]],[[2.2,1.8],[-2.2,1.8]],[[-2.2,1.8],[-2.2,-1.8]]]){let le=[[A[0],Ue+2.6,ie+A[1]],[G[0],Ue+2.6,ie+G[1]],[0,Ue+3.6,ie]];D.poly(le,Q.canvas,et.black),D.poly(le.slice().reverse(),Q.canvas,et.black)}D.box(0,Ue,ie,3.2,1,.9,Q.flat,et.black);for(let G=0;G<7;G++)w.push([D.p((G/6-.5)*(Y-1.5),ue-.1,oe/2-.4),re,G,1]);_(D,0,de+2,oe/2+2,1.1,16);for(let[G,A,le]of[[-Y*.55,4,0],[Y*.55,4,3],[-9,18,1],[9,18,0],[0,32,3]])_(D,G,de+2,oe/2+A,1.5,19,c(ni[le]));a.push({x:E.x,z:E.z,w:Y+4,d:oe,r:E.r})}else{let de=$+.45,ue=de+E.h;D.box(0,ne-.5,0,Y,de-ne+.5,oe,Q.wood,et.deck);for(let me of[-1,1])for(let ie of[-1,1])D.post(me*(Y/2-.2),ie*(oe/2-.2),ne,ue+(ie<0?.8:0),.11,Q.bamboo,et.bamboo,6);for(let me of[-1,1])D.bar([-Y/2,ue+(me<0?.8:0),me*(oe/2-.2)],[Y/2,ue+(me<0?.8:0),me*(oe/2-.2)],.08,Q.bamboo,et.bamboo,6);for(let me=0;me<=6;me++)D.bar([(me/6-.5)*Y,ue+.8,-oe/2],[(me/6-.5)*Y,ue,oe/2+.6],.05,Q.bamboo,et.bamboo,4);for(let me=0;me<4;me++){let ie=(me/4-.5)*Y,Ie=((me+1)/4-.5)*Y,Ue=[[ie,ue+.1,oe/2+.5],[Ie,ue+.1,oe/2+.5],[Ie,ue+.9,-oe/2],[ie,ue+.9,-oe/2]],G=me%2?re:et.cloth;D.poly(Ue,Q.canvas,G),D.poly(Ue.slice().reverse(),Q.canvas,G.map(A=>A*.75))}D.box(0,de,-oe*.05,2.6,1.02,.8,Q.wood,et.wood),D.box(0,de+1.02,-oe*.05,1.5,.12,.5,Q.flat,et.black);for(let me of[-1,1])X(D,me*(Y/2+.9),ne,oe/2-.2,4,1);let Ae=[[-Y/2-3,ne+3.6,oe/2+9],[Y/2+3,ne+3.6,oe/2+9]];for(let me of Ae){let ie=D.p(me[0],0,me[2]),Ie=t(ie[0],ie[2]);i.lvAt(ie[0],ie[2])<Ie&&!i.poolAt(ie[0],ie[2])&&(D.post(me[0],me[2],Ie,Ie+3.7,.06,Q.wood,et.wood,5),R(D,[me[0]>0?Y/2:-Y/2,ue,oe/2],[me[0],Ie+3.6,me[2]],.5,14))}for(let me=0;me<4;me++)w.push([D.p((me/3-.5)*(Y-1),ue,oe/2),re,me,.55]);_(D,0,de+1.5,oe/2+1,.8,8),_(D,0,de+1.5,oe/2+4,1.5,16,c(re)),a.push({x:E.x,z:E.z,w:Y,d:oe,r:E.r})}},g=E=>{let D=E.p.map(Ue=>Ue[0]),$=E.p.map(Ue=>Ue[1]),ne=Math.min(...D),re=Math.max(...D),Y=Math.min(...$),oe=Math.max(...$),de=(E.r||0)*Math.PI/180,ue=E.gap||5.2,Ae=0,me=(ne+re)/2,ie=(Y+oe)/2,Ie=Math.hypot(re-ne,oe-Y)/2;for(let Ue=-Ie;Ue<Ie;Ue+=ue)for(let G=-Ie;G<Ie;G+=ue*(Math.round((G+Ie)/ue)%3===2?1.5:1)){let A=me+Ue*Math.cos(de)-G*Math.sin(de)+(h()-.5)*1.1,le=ie+Ue*Math.sin(de)+G*Math.cos(de)+(h()-.5)*1.1;if(Ae>=(E.max||900)||!Du(E.p,A,le)||h()<.1||Math.abs(A)<552&&Math.abs(le)<632&&(i.lvAt(A,le)>t(A,le)-.15||i.poolAt(A,le)||!i.treeFree(A,le,1.5)||i.wall(A,le,2.2)||e.keep.some(De=>Math.hypot(De[0]-A,De[1]-le)<De[2])))continue;let fe=u(A,le).at(A,0,le,E.bell?E.r||0:h()*360),Re=i.yAt(A,le);if(E.bell)fe.cone(2.4,Re+.6,2.1,Q.canvas,[.74,.6,.36],10,0,0,0,6.2832,.34),fe.poly([[.6,Re,2.35],[-.6,Re,2.35],[0,Re+1.7,1.6]].reverse(),Q.dark,[.08,.05,.03]);else{let De=1.15+h()*.75,_e=Lu[Math.floor(h()*Lu.length)],Te=1.1+De*.22,Z=null;for(let ve=0;ve<=6;ve++){let ge=ve/6*6.2832,Ee=[[Math.cos(ge)*De,Re,Math.sin(ge)*De],[Math.cos(ge)*De*.72,Re+Te*.72,Math.sin(ge)*De*.72]];if(Z){let Pe=_e.map(Ne=>Ne*(ve%2?1:.82));fe.poly([Ee[0],Z[0],Z[1],Ee[1]],Q.canvas,Pe),fe.poly([Ee[1],Z[1],[0,Re+Te,0]],Q.canvas,Pe)}Z=Ee}}Ae++,Ae%9===0&&s.push([A,Re+1,le,.35,5])}return Ae},T=E=>{let D=E.p.map(Ae=>Ae[0]),$=E.p.map(Ae=>Ae[1]),ne=(Math.min(...D)+Math.max(...D))/2,re=(Math.min(...$)+Math.max(...$))/2,Y=Math.hypot(Math.max(...D)-ne,Math.max(...$)-re),oe=(E.r||0)*Math.PI/180,de=[[.75,.75,.74],[.12,.12,.13],[.4,.42,.44],[.45,.05,.04],[.06,.12,.28],[.62,.6,.55]],ue=0;for(let Ae=-Y;Ae<Y;Ae+=Math.round((Ae+Y)/8)%2?11:5.2)for(let me=-Y;me<Y;me+=2.75){let ie=ne+me*Math.cos(oe)-Ae*Math.sin(oe),Ie=re+me*Math.sin(oe)+Ae*Math.cos(oe);if(ue>=(E.max||700)||!Du(E.p,ie,Ie)||h()<.22||Math.abs(ie)<552&&Math.abs(Ie)<632&&(!i.treeFree(ie,Ie,1.8)||i.lvAt(ie,Ie)>t(ie,Ie)-.1))continue;let Ue=u(ie,Ie).at(ie,0,Ie,E.r||0),G=i.yAt(ie,Ie)+.04,A=de[Math.floor(h()*6)];Ue.box(0,G+.26,0,1.78,.62,4.2,Q.metal,A),Ue.box(0,G+.88,-.25,1.5,.52,2.2,Q.glass,[.05,.06,.07],"t"),Ue.poly([[-.75,G+1.4,.85],[.75,G+1.4,.85],[.75,G+1.4,-1.35],[-.75,G+1.4,-1.35]],Q.metal,A),ue++}return ue},d=E=>{let D=u(E.x,E.z).at(E.x,0,E.z,E.r),$=i.yAt(E.x,E.z),ne=E.w||7;for(let re of[-1,1])p(D,re*ne/2,0,$-.2,$+4.6,.7);z(D,[-ne/2-.3,$+4.5,0],[ne/2+.3,$+4.5,0],.7),D.box(0,$+3.45,0,ne-.8,1.05,.1,Q.canvas,ni[E.hue||0]);for(let re=0;re<5;re++)D.box((re-2)*(ne-2)/5,$+3.7,.09,.7,.5,.06,Q.lamp,[1,.72,.36]);_(D,0,$+3,0,1.6,13)},S=E=>{for(let D=0;D<E.n;D++){let $=u(E.x,E.z).at(E.x,0,E.z,E.r),ne=(D-(E.n-1)/2)*4.1,re=$.p(ne,0,0);if(i.lvAt(re[0],re[2])>t(re[0],re[2])||i.wall(re[0],re[2],1.6)||!i.treeFree(re[0],re[2],1))continue;let Y=i.yAt(re[0],re[2]),oe=D%2?ni[(D+(E.hue||0))%5]:et.cloth;for(let Ae of[-1.8,1.8])for(let me of[-1.4,1.4])$.post(ne+Ae,me,Y,Y+2.5,.04,Q.metal,et.white,4);let de=[[ne-2,Y+2.4,1.6],[ne+2,Y+2.4,1.6],[ne+2,Y+2.4,-1.6],[ne-2,Y+2.4,-1.6]],ue=[ne,Y+3.4,0];for(let Ae=0;Ae<4;Ae++){let me=[de[Ae],de[(Ae+1)%4],ue];$.poly(me,Q.canvas,oe),$.poly(me.slice().reverse(),Q.canvas,oe)}$.box(ne,Y,1.1,3.4,1.02,.55,Q.wood,et.wood),_($,ne,Y+2.2,0,.9,6)}},P=(E,D,$)=>{let ne=D/2;for(let re=1;re<E.length;re++){let Y=E[re-1],oe=E[re],de=Math.hypot(oe[0]-Y[0],oe[1]-Y[1])||1e-6;for(;ne<=de;)$(Y[0]+(oe[0]-Y[0])*ne/de,Y[1]+(oe[1]-Y[1])*ne/de,Math.atan2(oe[0]-Y[0],-(oe[1]-Y[1]))),ne+=D;ne-=de}},B=E=>P(E.p,E.gap||5,(D,$,ne)=>{let re=u(D,$).at(D,0,$,ne*180/Math.PI),Y=t(D,$),oe=E.w||1.55,de=2.05,ue=22,Ae=ie=>{let Ie=ie/ue;return Ie<.28?[-oe,Y+de*Ie/.28,0]:Ie>.72?[oe,Y+de*(1-Ie)/.28,0]:[-oe*Math.cos((Ie-.28)/.44*Math.PI),Y+de+oe*.86*Math.sin((Ie-.28)/.44*Math.PI),0]},me=null;for(let ie=0;ie<=ue;ie++){let Ie=Ae(ie);if(me){re.bar(me,Ie,.13,Q.wood,[.17,.13,.07],5);let Ue=[(me[0]+Ie[0])/2,(me[1]+Ie[1])/2,0];for(let G=0;G<9;G++){let A=h()*6.28,le=(h()-.5)*1.2,ce=.34+h()*.42,fe=Math.cos(A)*ce,Re=Math.sin(A)*ce*.7,De=le*ce+.05,_e=.55+h()*.6,Te=[.4*_e,.33*_e,.19*_e],Z=.028+h()*.02,ve=[Ue[0]+fe,Ue[1]+De,Re],ge=[-Re/ce*Z,Z*.8,fe/ce*Z],Ee=[[Ue[0]-ge[0],Ue[1]-ge[1],-ge[2]],[Ue[0]+ge[0],Ue[1]+ge[1],ge[2]],ve];re.poly(Ee,Q.canvas,Te),re.poly(Ee.slice().reverse(),Q.canvas,Te)}for(let G of[-1,1]){let A=[me[0]*.93,me[1]-.02,G*.15],le=[Ie[0]*.93,Ie[1]-.02,G*.15];re.bar(A,le,.022,Q.lamp,[1,.86,.55],4)}}me=Ie}_(re,0,Y+2.3,0,.85,6.5,[1,.84,.55]),_(re,0,Y+.9,0,.5,4.5,[1,.84,.55])}),ee=E=>{let[D,$]=[E.a,E.b],ne=u(D[0],D[1]).at(0,0,0,0),re=E.h||3.9;for(let Y of[D,$])E.free||ne.post(Y[0],Y[1],t(Y[0],Y[1]),t(Y[0],Y[1])+re,.05,Q.wood,et.wood,5);R(ne,[D[0],t(...D)+re,D[1]],[$[0],t(...$)+re,$[1]],.7,Math.max(8,Math.round(Math.hypot(D[0]-$[0],D[1]-$[1])/.75)))},j=E=>{for(let D=1;D<E.p.length;D++){let $=E.p[D-1],ne=E.p[D],re=Math.hypot(ne[0]-$[0],ne[1]-$[1])||1,Y=-(ne[1]-$[1])/re*E.w/2,oe=(ne[0]-$[0])/re*E.w/2,de=Math.max(1,Math.round(re/.45)),ue=u($[0],$[1]).at(0,0,0,0);for(let Ae of[-1,1])for(let me=0;me<de;me++){let ie=(me+.5)/de,Ie=$[0]+(ne[0]-$[0])*ie+Y*Ae,Ue=$[1]+(ne[1]-$[1])*ie+oe*Ae,G=i.under($[0]+(ne[0]-$[0])*ie,$[1]+(ne[1]-$[1])*ie).g,A=G+(E.y||1.02)-.1*Math.sin(me*1.1)**2;ue.box(Ie,A,Ue,.032,.032,.032,Q.lamp,[1,.8,.45]),me%7===3&&_(ue,Ie,A,Ue,.42,5,[1,.8,.45])}}},H=E=>{let D=u(E.x,E.z).at(E.x,0,E.z,E.r),$=t(E.x,E.z),ne=E.w||3.2;for(let Y of[-1,1])for(let oe of[-1,1])D.post(Y*ne/2,oe*1.1,$-.1,$+2.5,.06,Q.wood,et.wood,4);D.box(0,$,1.05,ne,1.02,.09,Q.wood,[.4,.25,.12]),D.box(0,$+1.02,1,ne+.12,.06,.42,Q.wood,[.48,.32,.17]),D.box(0,$,-1.1,ne,2.4,.06,Q.wood,[.42,.28,.15]);for(let Y of[-1,1])D.box(Y*ne/2,$,0,.06,1.05,2.1,Q.wood,[.4,.26,.13]);let re=[[-ne/2-.3,$+2.45,1.5],[ne/2+.3,$+2.45,1.5],[ne/2+.3,$+2.85,-1.4],[-ne/2-.3,$+2.85,-1.4]];D.poly(re,Q.wood,[.36,.23,.12]),D.poly(re.slice().reverse(),Q.wood,[.3,.19,.1]);for(let Y=0;Y<9;Y++)D.box((Y/8-.5)*ne,$+2.36-.05*(Y%2),1.46,.07,.08,.07,Q.lamp,[1,.76,.4]);for(let Y=0;Y<7;Y++)D.box((Y/6-.5)*ne*.9,$+1.1,1.18,.05,.05,.05,Q.lamp,[1,.8,.46]);_(D,0,$+2.1,.6,1.1,7),a.push({x:E.x,z:E.z,w:ne,d:2.4,r:E.r})},y=E=>{for(let[D,$,ne]of E){let re=u(D,$).at(D,0,$,ne),Y=t(D,$)+.03,oe=[[.62,.18,.12],[.1,.3,.36],[.7,.46,.12]][Math.floor(Math.abs(D*7+$))%3];re.poly([[-1.5,Y,1.2],[1.5,Y,1.2],[1.5,Y,-1.2],[-1.5,Y,-1.2]],Q.canvas,oe),re.box(0,Y+.26,0,1.3,.05,.7,Q.wood,[.5,.34,.18]);for(let de of[-.55,.55])for(let ue of[-.25,.25])re.box(de,Y,ue,.05,.27,.05,Q.wood,[.4,.26,.13]);for(let[de,ue]of[[-.4,.75],[.4,.75],[-.4,-.75],[.4,-.75]])re.box(de,Y,ue,.42,.1,.42,Q.canvas,[.74,.66,.5]);re.box(.2,Y+.31,0,.11,.17,.11,Q.lamp,[1,.7,.34]),_(re,.2,Y+.6,0,.6,4)}},x=E=>{for(let[D,$,ne]of E.p){let re=u(D,$).at(D,0,$,ne||0),Y=t(D,$);re.box(0,Y+.72,0,1.7,.05,.76,Q.wood,[.5,.34,.18]);for(let oe of[-1,1]){re.box(0,Y+.42,oe*.72,1.6,.05,.26,Q.wood,[.48,.32,.17]);for(let de of[-1,1])re.bar([oe*.62,Y,de*.34],[oe*.62,Y+.74,-de*.3],.045,Q.wood,[.42,.28,.15],4);re.box(oe*.55,Y,.72,.06,.42,.2,Q.wood,et.wood),re.box(oe*.55,Y,-.72,.06,.42,.2,Q.wood,et.wood)}re.box(0,Y+.77,0,.09,.12,.09,Q.lamp,[1,.7,.34])}},b=E=>{for(let D=0;D<E.n;D++){let $=u(E.x,E.z).at(E.x,0,E.z,E.r),ne=(D-(E.n-1)/2)*1.22,re=$.p(ne,0,0);if(i.lvAt(re[0],re[2])>t(re[0],re[2])||i.wall(re[0],re[2],.8)||!i.treeFree(re[0],re[2],.5))continue;let Y=i.yAt(re[0],re[2]),oe=D%4===3?[.42,.46,.48]:[.05,.2,.34];$.box(ne,Y,0,1.12,2.2,1.12,Q.canvas,oe),$.box(ne,Y+.12,.57,.72,1.86,.04,Q.canvas,[.62,.66,.66]),$.box(ne,Y+2.2,0,1.18,.12,1.18,Q.canvas,[.7,.72,.7]),(D===0||D===E.n-1)&&_($,ne,Y+2.4,.8,.7,6)}},I=E=>{let D=u(E.x,E.z).at(E.x,0,E.z,E.r),$=i.yAt(E.x,E.z);if(i.lvAt(E.x,E.z)>t(E.x,E.z)||!i.treeFree(E.x,E.z,1.2)||i.wall(E.x,E.z,2))return;for(let de of[-2,2])for(let ue of[-1.6,1.6])D.post(de,ue,$,$+2.5,.05,Q.metal,et.white,4);let ne=[[-2.2,$+2.4,1.8],[2.2,$+2.4,1.8],[2.2,$+2.4,-1.8],[-2.2,$+2.4,-1.8]],re=[0,$+3.7,0],Y=[.86,.86,.84];for(let de=0;de<4;de++){let ue=[ne[de],ne[(de+1)%4],re];D.poly(ue,Q.canvas,Y),D.poly(ue.slice().reverse(),Q.canvas,Y)}D.box(0,$,-1.75,4.2,2.4,.05,Q.canvas,Y);for(let de of[-1,1])D.box(de*2.1,$,-.2,.05,2.4,3,Q.canvas,Y);let oe=[.72,.03,.03];D.box(0,$+1.95,1.86,.9,.26,.06,Q.canvas,oe),D.box(0,$+1.63,1.86,.26,.9,.06,Q.canvas,oe),D.box(0,$+.45,-.4,.8,.12,2,Q.canvas,[.5,.56,.6]),_(D,0,$+2.2,1.2,1.3,8,[1,.95,.85])},N=E=>{let D=[];for(let re=1;re<E.p.length;re++){let Y=E.p[re-1],oe=E.p[re],de=Math.max(1,Math.round(Math.hypot(oe[0]-Y[0],oe[1]-Y[1])/5));for(let ue=re>1?1:0;ue<=de;ue++)D.push([Y[0]+(oe[0]-Y[0])*ue/de,Y[1]+(oe[1]-Y[1])*ue/de])}let $=(E.w||2.6)/2+.5,ne=[null,null];D.forEach((re,Y)=>{let oe=D[Math.max(Y-1,0)],de=D[Math.min(Y+1,D.length-1)],ue=Math.hypot(de[0]-oe[0],de[1]-oe[1])||1,Ae=-(de[1]-oe[1])/ue*$,me=(de[0]-oe[0])/ue*$,ie=u(re[0],re[1]).at(0,0,0,0);[-1,1].forEach((Ie,Ue)=>{let G=re[0]+Ae*Ie,A=re[1]+me*Ie,le=i.under(G,A);if(le.w>le.g+.05){ne[Ue]=null;return}let ce=le.g;ie.post(G,A,ce,ce+1.5,.03,Q.wood,et.wood,4);let fe=[G,ce+1.45,A];if(ne[Ue]){let Re=ne[Ue];for(let De=1;De<12;De++){let _e=De/12;ie.box(Re[0]+(fe[0]-Re[0])*_e,Re[1]+(fe[1]-Re[1])*_e-.34*4*_e*(1-_e)-.03,Re[2]+(fe[2]-Re[2])*_e,.05,.06,.05,Q.lamp,[1,.72,.36])}}ne[Ue]=fe}),s.push([re[0],1,re[1],.85,6])})},q=E=>{let D=u(E.x,E.z).at(E.x,0,E.z,0),$=i.yAt(E.x,E.z);for(let ne=0;ne<9;ne++){let re=ne/9*6.283;D.box(Math.cos(re)*.75,$,Math.sin(re)*.75,.34,.22,.34,Q.stone,[.3,.29,.27])}for(let ne=0;ne<5;ne++){let re=ne/5*6.283;D.bar([Math.cos(re)*.5,$+.05,Math.sin(re)*.5],[0,$+.62,0],.07,Q.wood,[.16,.1,.06],5)}{let ne=E.big?1.9:1;if(E.big)for(let re=0;re<8;re++){let Y=re/8*6.283+.3;D.bar([Math.cos(Y)*.95,$+.05,Math.sin(Y)*.95],[0,$+1.35,0],.09,Q.wood,[.16,.1,.06],5)}D.cone(.3*ne,$+.12,.85*ne,Q.lamp,[1,.55,.16],7),D.cone(.17*ne,$+.2,1.25*ne,Q.lamp,[1,.74,.3],6)}for(let ne=0;ne<10;ne++){let re=ne/10*6.283+.2,Y=3.6+ne%2*.5;D.box(Math.cos(re)*Y,$,Math.sin(re)*Y,.9,.38,.34,Q.wood,et.wood)}s.push([E.x,1,E.z,E.big?2.4:1.6,E.big?17:11,[1,.46,.14]])},W=E=>{for(let[D,$]of E){let ne=i.under(D,$);if(ne.w<ne.g)continue;let re=u(D,$).at(D,0,$,0);re.cone(.5,ne.w-.02,.55,Q.canvas,[.92,.26,.03],9),re.cone(.5,ne.w+0,-.25,Q.canvas,[.92,.26,.03],9)}};e.keep=e.keep||[];let C={};for(let E of e.stages||[])U(E);for(let E of e.camps||[])C[E.id]=g(E);for(let E of e.cars||[])C[E.id]=T(E);for(let E of e.gates||[])d(E);for(let E of e.paths||[])N(E);for(let E of e.fires||[])q(E);e.buoys&&W(e.buoys);for(let E of e.stalls||[])S(E);for(let E of e.cabins||[])b(E);for(let E of e.arches||[])B(E);for(let E of e.festoons||[])ee(E);for(let E of e.rails||[])j(E);for(let E of e.huts||[])H(E);e.tables&&x({p:e.tables}),e.mats&&y(e.mats);for(let E of e.aid||[])I(E);let V=new Qt,M=new Qt,k=new Qt,K=i.body.add(n);i.meshParts(n,V,M,k);let F=[],L=[],te=[];for(let[E,D,$,ne]of w){let re=($*2.4+E[0])%6.28,Y=[Math.cos(re)*(.2+.16*($%3)),1,Math.sin(re)*(.2+.16*($%3))],oe=34*ne+10;for(let de=0;de<2;de++){let ue=de?[1,0,0]:[0,0,1],Ae=.16,me=3.4*ne+1.5,ie=[[E[0]-ue[0]*Ae,E[1],E[2]-ue[2]*Ae],[E[0]+ue[0]*Ae,E[1],E[2]+ue[2]*Ae],[E[0]+Y[0]*oe+ue[0]*me,E[1]+oe,E[2]+Y[2]*oe+ue[2]*me],[E[0]+Y[0]*oe-ue[0]*me,E[1]+oe,E[2]+Y[2]*oe-ue[2]*me]],Ie=[[-1,0],[1,0],[1,1],[-1,1]];for(let Ue of[0,1,2,0,2,3])F.push(...ie[Ue]),L.push(...D),te.push(...Ie[Ue],$+E[0]*.1)}}let ae=null;if(F.length){let E=new vt;E.setAttribute("position",new gt(F,3)),E.setAttribute("col",new gt(L,3)),E.setAttribute("ru",new gt(te,3)),E.computeBoundingSphere();let D=new ut({glslVersion:Dt,transparent:!0,depthWrite:!1,side:Rt,blending:_s,blendSrc:Bi,blendDst:Bi,blendEquation:Pn,uniforms:Object.assign({uMove:{value:o?0:1}},i.U),vertexShader:Tt+"in vec3 col,ru;uniform float uMove;out vec3 vC,vR;void main(){vec3 p=position;float a=ru.y*uMove;p.x+=sin(uTime*.35+ru.z*2.)*6.*a;p.z+=cos(uTime*.29+ru.z*3.)*6.*a;vC=col;vR=ru;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Tt+"in vec3 vC,vR;layout(location=0) out vec4 oC;void main(){float e=1.-abs(vR.x);float a=e*e*pow(1.-vR.y,1.6)*uNight*1.15;oC=vec4(sqrt(vC)*a,0.);}"});ae=new ht(E,D),ae.renderOrder=30,ae.matrixAutoUpdate=!1,V.add(ae)}i.scene.add(V),i.shadowNear.add(M),i.shadowFar.add(k);let J={count:C,lights:s,show(E){V.visible=M.visible=k.visible=K.on=E;for(let D of a){let $=i.solids.indexOf(D);E&&$<0&&i.solids.push(D),!E&&$>=0&&i.solids.splice($,1)}i.lampMap(E?s:[]),i.env.redo(),i.touched()},ray:ae};return J.show(!1),J}var $i=i=>document.querySelector(i),At=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},Zg=[["January","February","March","April","May","June","July","August","September","October","November","December"],["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]],Uu=()=>{let i=/[?&]today=(\d{4}-\d\d-\d\d)(?:T(\d\d:\d\d))?/.exec(location.search);if(i)return[i[1],i[2]||"12:00"];try{let e={};for(let t of new Intl.DateTimeFormat("en-US",{timeZone:"America/Mexico_City",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date))e[t.type]=t.value;return[`${e.year}-${e.month}-${e.day}`,`${e.hour}:${e.minute}`]}catch{let e=new Date(Date.now()-216e5).toISOString();return[e.slice(0,10),e.slice(11,16)]}},jg=()=>Uu()[0],yo=i=>Date.parse(i+"T00:00:00Z")/864e5;function $l(i,e){let t=$i("#ev"),n=$i("#evh"),s=$i("#evtext"),a=$i("#evback"),r=$i("#evb"),o=$i("#evbar"),l={active:null,page:null},h=new Map,f=null,m=null,u=g=>g==null?"":typeof g=="string"?g:g[e.lang()]??g[0],_=g=>{let T=e.lang(),[d,S,P]=g.from.split("-").map(Number),[B,ee,j]=g.to.split("-").map(Number),H=Zg[T];if(g.from===g.to)return T?`${P} de ${H[S-1]} de ${d}`:`${P} ${H[S-1]} ${d}`;if(S===ee&&d===B)return T?`${P} al ${j} de ${H[ee-1]} de ${B}`:`${P} to ${j} ${H[ee-1]} ${B}`;let y=d===B?"":T?` de ${d}`:` ${d}`;return T?`${P} de ${H[S-1]}${y} al ${j} de ${H[ee-1]} de ${B}`:`${P} ${H[S-1]}${y} to ${j} ${H[ee-1]} ${B}`},c=g=>{let[T,d]=Uu(),S=yo(T),P=g.till&&g.till<g.at;for(let B=yo(g.from);B<=yo(g.to);B++){let ee=new Date(B*864e5).toISOString().slice(0,10);if((g.off||[]).includes(ee))continue;let j=P?B+1:B;if(!(j<S||j===S&&g.till&&d>=g.till))return{k:B,on:B<S||B===S&&(!g.at||d>=g.at)}}return null},R=g=>{let T=e.lang(),d=c(g);if(!d)return"";let S=d.k-yo(jg());return d.on&&(g.at||g.from!==g.to)?["On now","Ahora"][T]:S<=0?["Today","Hoy"][T]:S===1?["Tomorrow","Ma\xF1ana"][T]:T?`Faltan ${S} d\xEDas`:`In ${S} days`},v=()=>ba.filter(c).sort((g,T)=>g.from<T.from?-1:1),p=()=>v()[0],z=(g,T,d,S)=>{let P=At("button","evrow"),B=At("span");return P.append(At("b","",g)),d&&B.append(At("span","when",d+". ")),B.append(T||""),P.append(B),P.onclick=S,P},X=(g,T)=>{for(let d of T||[]){if(d.h&&g.append(At("h3","",u(d.h))),d.p&&g.append(At("p","",u(d.p))),d.ul){let S=At("ul");for(let P of d.ul)S.append(At("li","",u(P)));g.append(S)}if(d.dl){let S=At("dl",d.dl.some(([P,B])=>u(B).length>70)?"tall":"");for(let[P,B]of d.dl)S.append(At("dt","",u(P)),At("dd","",u(B)));g.append(S)}if(d.go&&!e.flat){let S=At("div","acts");for(let P of d.go){let B=e.places.find(j=>j.id===P);if(!B)continue;let ee=At("button","",(e.lang()?B.es:B.en).n);ee.onclick=()=>e.pick(B),S.append(ee)}g.append(S)}if(d.more){let S=At("details");S.append(At("summary","",u(d.more))),X(S,d.in),g.append(S)}if(d.links){let S=At("div","acts");for(let[P,B]of d.links){let ee=At("a","",u(B));ee.href=P,ee.target="_blank",ee.rel="noopener",S.append(ee)}g.append(S)}d.src&&g.append(At("p","src",u(d.src)))}},w=g=>{try{history.replaceState(null,"",g?"#"+g:location.pathname+location.search)}catch{}},U=g=>{let T=l.page;if(T){if(s.replaceChildren(),a.hidden=T==="all",t.querySelector("header").classList.toggle("sub",T!=="all"),T==="all"){n.textContent=e.t("events");let d=v();d.length||s.append(At("p","",e.t("evnone")));for(let S of d)s.append(z(u(S.name),`${_(S)}${S.hours?". "+u(S.hours):""}`,R(S),()=>l.show(S.id)));for(let S of Yl){s.append(At("h3","",u(S.title)));for(let P of S.pages)s.append(z(u(P.name),u(P.sub),"",()=>l.show(P.id)))}}else{let d=l.find(T);if(n.textContent=u(d.name),d.from&&s.append(At("p","when",[_(d),u(d.hours),R(d)].filter(Boolean).join(". "))),d.pins&&!e.flat){let S=At("div","acts"),P=At("button","main",l.active===d?e.t("evsee"):e.t("evmap"));if(P.onclick=()=>{l.put(d),l.hide()},S.append(P),d.tickets){let B=At("a","",e.t("evtick"));B.href=d.tickets,B.target="_blank",B.rel="noopener",S.append(B)}s.append(S)}else if(d.tickets){let S=At("div","acts"),P=At("a","",e.t("evtick"));P.href=d.tickets,P.target="_blank",P.rel="noopener",S.append(P),s.append(S)}X(s,d.body)}s.scrollTop=0,g&&n.focus({preventScroll:!0})}};return l.show=(g,T=!0)=>{l.page=g,e.openList(!1),e.pick(null,{quiet:1}),document.body.classList.add("ev"),r.setAttribute("aria-expanded","true"),U(T),w(g==="all"?l.active?.id:g),e.touched()},l.hide=()=>{l.page&&(l.page=null,document.body.classList.remove("ev"),r.setAttribute("aria-expanded","false"),w(l.active?.id),e.layout())},l.put=(g,T=!0)=>{l.active===g&&!T||(m&&l.active?.light&&i.env.name!==l.active.light&&(m=null),l.active=g,g&&e.enter(),document.body.classList.toggle("evon",!!g),g?(i.nav.mode!=="map"&&i.nav.toMap(),f?.show(!1),f=null,g.set&&(h.has(g.id)||h.set(g.id,Nu(i,typeof g.set=="function"?g.set(i):g.set)),f=h.get(g.id),f.show(!0)),e.course(g.course?g.course(i):null),g.light&&i.env.name!==g.light?(m=m||i.env.name,e.light(g.light)):!g.light&&m&&(e.light(m),m=null),T&&g.view&&i.nav.flyTo(...innerWidth<innerHeight&&g.viewTall||g.view),w(g.id)):(f?.show(!1),f=null,e.course(null),m&&(e.light(m),m=null),w("")),l.words(),e.layout(),i.touched())},l.words=()=>{let g=p();r.querySelector("small").textContent=g?`${u(g.short||g.name)}, ${R(g).toLowerCase()}`:"",l.active&&(o.querySelector("b").textContent=u(l.active.name),o.querySelector("span").textContent=u(l.active.note)||_(l.active));let T=s.scrollTop,d=[...s.querySelectorAll("details")].map(S=>S.open);U(!1),[...s.querySelectorAll("details")].forEach((S,P)=>{S.open=!!d[P]}),s.scrollTop=T},l.find=g=>ba.find(T=>T.id===g)||Yl.flatMap(T=>T.pages).find(T=>T.id===g),l.tag=g=>{let T=l.find(g);return u(T.tag)||u(T.name)},r.onclick=()=>l.page?l.hide():l.show("all"),$i("#evx").onclick=()=>{l.hide(),r.focus()},a.onclick=()=>l.show("all"),o.querySelector(".off").onclick=()=>{e.pick(null),l.put(null)},o.querySelector(".more").onclick=o.querySelector(".name").onclick=()=>l.show(l.active.id),l.fest=()=>f,l}var Is=[...vo,...ba.flatMap(i=>(i.pins||[]).map(e=>({...e,ev:i.id})))],je=i=>document.querySelector(i),zt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},Ma=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Fu={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},Kg={estacionamiento:"P",enfermeria:"+",banos_pa:"WC",banos_av:"WC",banos_camp:"WC"},Xn=i=>Kg[i.id]||i.sg||"";function ku(){let i,e=(Fu.get("estacas-lang")||navigator.language||"en").slice(0,2)==="es"?1:0,t=null,n=null,s=!0,a=!0,r=null,o={},l=0,h=0,f=!1,m=j=>ou[j][e],u=j=>(e?j.es:j.en).n,_=document.body,c=()=>matchMedia("(pointer:coarse)").matches,R=()=>innerWidth<760,v={},p=je("#load"),z=je("#load i"),X=je("#load p"),w=je("#card"),U=je("#panel"),g=je("#list"),T=je("#find"),d=je("#labels"),S=je("#hint"),P=()=>{document.documentElement.lang=e?"es":"en",document.title=e?"Las Estacas, mapa en 3D":"Las Estacas, 3D map";for(let H of document.querySelectorAll("[data-t]"))H.textContent=m(H.dataset.t);for(let H of document.querySelectorAll("[data-l]")){let y=m(H.dataset.l);H.setAttribute("aria-label",y),H.title=y}T.placeholder=m("find"),T.setAttribute("aria-label",m("find"));let j=je("#lang");j.textContent=e?"English":"Espa\xF1ol",j.lang=e?"en":"es"};v.progress=j=>{z.style.transform=`scaleX(${j})`,p.setAttribute("aria-valuenow",Math.round(j*100))},v.slow=()=>{f||(X.textContent=m("slow"))},v.fail=j=>{if(f=!0,_.classList.add("failed"),_.classList.remove("ready"),p.hidden=!1,X.textContent=m(j),j!=="nogl"){let y=je("#again");y.hidden=!1,y.textContent=m("again"),y.onclick=()=>location.reload(),y.focus()}let H=je("#site0");if(H.hidden=!1,H.textContent=m("off_site"),j==="nogl"){let y=()=>{},x=je("#guide0"),b=$l({nav:{mode:"map",toMap:y,flyTo:y},env:{name:"day"},touched:y},{lang:()=>e,t:m,pick:y,openList:y,layout:y,enter:y,places:[],touched:y,light:y,course:y,flat:1}),I=()=>{let N=location.hash.slice(1);b.find(N)&&b.show(N)};_.classList.add("flat"),x.hidden=!1,x.textContent=m("guide0"),x.onclick=()=>b.show("all"),addEventListener("hashchange",I),I()}};let B=j=>{S.textContent=m(j),S.classList.add("on"),clearTimeout(l),l=setTimeout(()=>S.classList.remove("on"),7e3)},ee=(j,H)=>{o[j]||(o[j]=1,B(H))};return P(),v.ready=j=>{i=j;let H=i.nav,y=new pe,x=Z=>{let ve=re.active;return Z.ev?!!ve&&ve.id===Z.ev:!ve||!ve.only||ve.only.includes(Z.id)},b=Is.map(Z=>{let ve=zt("div","pin "+Z.c+(Xn(Z)?" sign"+(Z.sg==="~"?" drop":""):"")),ge=zt("i","",Xn(Z)==="~"?"":Xn(Z)),Ee=zt("span");ve.append(ge,Ee),d.append(ve);let Pe=i.topAt(Z.x,Z.z),Ne=0;for(let se of i.site.B)Math.hypot(se.x-Z.x,se.z-Z.z)<Math.max(se.w,se.d)*.55&&(Ne=Math.max(Ne,se.h+3));let ke=Math.max(i.hAt(Z.x,Z.z),i.under(Z.x,Z.z).w);return{p:Z,e:ve,s:Ee,g:ke,hi:ke+Math.max(Z.c==="water"?1:2.5,Math.min(Math.max(Pe*.9,Ne),15)),lo:ke+(Z.c==="water"?1.1:3.4),x:0,y:0,w:0,on:0,txt:!1}}),I=()=>{for(let Z of b)Z.s.textContent=u(Z.p),Z.w=0;requestAnimationFrame(()=>{for(let Z of b)Z.w=Z.s.offsetWidth+(Xn(Z.p)?34:26)})};I();let N=[...document.querySelectorAll(".sheet:not(dialog)")],q=()=>{let Z=H.mode,ve=H.state(),ge=Z==="map"?ve.d:ve.fly?Math.max(60,ve.h*2.2):60,Ee=t?0:ge>1500?10:ge>950?9:ge>560?7:ge>330?5:ge>170?2:0,Pe=[];for(let se of N)if(se.offsetWidth){let be=se.getBoundingClientRect();be.width&&Pe.push([be.left,be.top,be.right,be.bottom])}let Ne=[...b].sort((se,be)=>(be.p===n?99:0)-(se.p===n?99:0)+(be.p.p+(be.txt?1.5:0))-(se.p.p+(se.txt?1.5:0))),ke=se=>Pe.some(be=>se[0]<be[2]&&se[2]>be[0]&&se[1]<be[3]&&se[3]>be[1]);for(let se of Ne){let be=se.p,Me=s&&!H.wet&&se.vis&&(x(be)||be===n||t&&be.c===t)&&(!t||be.c===t||be===n);Z!=="map"&&se.dist>(be===n?900:ve.fly?Math.max(150,ve.h*5):150)&&(Me=!1);let Le=!1;if(Me){let Fe=[se.x-11,se.y-11,se.x+11,se.y+11],Ce=se.x+se.w>innerWidth-6&&se.x-se.w>0,ze=Ce?[se.x-se.w+4,se.y-13,se.x+11,se.y+13]:[se.x-11,se.y-13,se.x+se.w-4,se.y+13];se.fl=Ce,(be.p>=Ee||be===n)&&!ke(be===n?Fe:ze)?(Le=!0,Pe.push(ze),se.box=ze):be.p>=Ee-4&&!ke(Fe)?(Pe.push(Fe),se.box=Fe):Me=!1}se.on=Me,se.txt=Le,se.e.className="pin "+be.c+(Xn(be)?" sign"+(Xn(be)==="~"?" drop":""):"")+(Me?" on":"")+(Le?" txt":"")+(se.fl?" flip":"")+(be===n?" sel":"")}},W=()=>{let Z=i.camera,ve=H.mode==="map",ge=innerWidth,Ee=innerHeight,Pe=ve&&H.state().d>200;for(let Ne of b)y.set(Ne.p.x,ve?Pe?Ne.hi:Math.min(Ne.hi,Ne.g+7):Ne.lo,Ne.p.z),Ne.dist=y.distanceTo(Z.position),y.project(Z),Ne.vis=y.z<1&&y.z>-1&&Math.abs(y.x)<1.05&&Math.abs(y.y)<1.05,Ne.x=(y.x+1)*ge/2,Ne.y=(1-y.y)*Ee/2,Ne.on&&(Ne.e.style.transform=`translate(${Ne.x.toFixed(1)}px,${Ne.y.toFixed(1)}px)`)},C=(Z,ve)=>b.find(ge=>ge.on&&ge.box&&Z>ge.box[0]-7&&Z<ge.box[2]+5&&ve>ge.box[1]-8&&ve<ge.box[3]+8);i.canvas.addEventListener("pointermove",Z=>{Z.pointerType==="mouse"&&!Z.buttons&&(i.canvas.style.cursor=C(Z.clientX,Z.clientY)?"pointer":"")});let V=Z=>Z<1e3?Math.round(Z/10)*10+" m":(Z/1e3).toFixed(1)+" km",M=vo.find(Z=>Z.id==="taquilla"),k=null,K=()=>{r=null,i.small.route.visible=i.small.routeX.visible=!1,k&&(r=k,F())},F=()=>{if(!r)return;let Z=H.mode==="map"?H.state().d:30,ve=Math.min(Math.max(Z*.0042,.42),4.2),ge=r.p,Ee=[],Pe=[],Ne=[],ke=0;for(let se=0;se<ge.length;se++){let be=ge[Math.max(se-1,0)],Me=ge[Math.min(se+1,ge.length-1)],Le=Math.hypot(Me[0]-be[0],Me[1]-be[1])||1,Fe=-(Me[1]-be[1])/Le*ve,Ce=(Me[0]-be[0])/Le*ve;se&&(ke+=Math.hypot(ge[se][0]-ge[se-1][0],ge[se][1]-ge[se-1][1]));let ze=i.under(ge[se][0],ge[se][1]).g,Oe=r.course?Math.max(i.lvAt(ge[se][0],ge[se][1]),ze)+.1:Math.max(ze,i.hAt(ge[se][0],ge[se][1]))+.14;for(let Je of[-1,1])Ee.push(ge[se][0]+Fe*Je,Oe,ge[se][1]+Ce*Je),Pe.push(Je,ke/Math.max(ve*2.2,1));if(se){let Je=se*2;Ne.push(Je-2,Je-1,Je,Je-1,Je+1,Je)}}for(let se of[i.small.route,i.small.routeX]){se.geometry.dispose();let be=new vt;be.setAttribute("position",new gt(Ee,3)),be.setAttribute("ru",new gt(Pe,2)),be.setIndex(Ne),se.geometry=be,se.visible=!0}r.w=Z},L=0,te="",ae=()=>{let Z=s&&!H.wet?n?.ln?n.ln:t==="infra"?Object.keys(xa).join():"":"",ve=i.small.infra;if(ve.visible=!!Z,!Z)return;let ge=H.mode==="map"?H.state().d:30,Ee=Math.min(Math.max(ge*.0036,.5),5);if(Z===te&&Math.abs(Ee/L-1)<.12)return;te=Z,L=Ee;let Pe=[],Ne=[],ke=[],se=[];for(let Me of Z.split(","))for(let Le of xa[Me]){let Fe=[];for(let ze=1;ze<Le.length;ze++){let Oe=Le[ze-1],Je=Le[ze],tt=Math.max(1,Math.ceil(Math.hypot(Je[0]-Oe[0],Je[1]-Oe[1])/6));for(let It=ze>1?1:0;It<=tt;It++)Fe.push([Oe[0]+(Je[0]-Oe[0])*It/tt,Oe[1]+(Je[1]-Oe[1])*It/tt])}let Ce=Pe.length/3;Fe.forEach((ze,Oe)=>{let Je=Fe[Math.max(Oe-1,0)],tt=Fe[Math.min(Oe+1,Fe.length-1)],It=Math.hypot(tt[0]-Je[0],tt[1]-Je[1])||1,Gt=-(tt[1]-Je[1])/It*Ee,Tn=(tt[0]-Je[0])/It*Ee,bo=Math.max(i.under(ze[0],ze[1]).g,i.lvAt(ze[0],ze[1]))+.3;for(let ln of[-1,1])Pe.push(ze[0]+Gt*ln,bo,ze[1]+Tn*ln),Ne.push(ln,0),ke.push(...jh[Me]);if(Oe){let ln=Ce+Oe*2;se.push(ln-2,ln-1,ln,ln-1,ln+1,ln)}})}let be=new vt;be.setAttribute("position",new gt(Pe,3)),be.setAttribute("ru",new gt(Ne,2)),be.setAttribute("ink",new gt(ke,3)),be.setIndex(se),ve.geometry.dispose(),ve.geometry=be},J=Z=>{if(Z.nr)return null;let ve=H.state(),ge=H.mode!=="map",Ee=ge?[ve.x,ve.z]:[-149,-154];if(!ge&&Z===M||Z.n||Math.abs(Z.z)>640||Z.id==="sta_isabel"||Z.id==="porton")return null;let Pe=i.route(Ee[0],Ee[1],Z.x,Z.z);return Pe&&{...Pe,here:ge}},E=()=>{let Z=n;if(!Z)return;w.replaceChildren();let ve=e?Z.es:Z.en,ge=zt("h2","",ve.n),Ee=zt("button","x","\xD7");Ee.setAttribute("aria-label",m("close")),Ee.onclick=()=>ne(null);let Pe=zt("p","cat "+Z.c,Z.c==="event"?["Event","Evento"][e]:Ei[Z.c][e]);w.append(Ee,ge,Pe,zt("p","",ve.t)),Z.a&&w.append(zt("p","note",Z.a>1?e?`Lugar aproximado, puede variar ${Z.a} m.`:`Approximate spot, up to ${Z.a} m off.`:m("approx")+"."));let Ne=zt("div","acts"),ke=r&&r.id===Z.id?r:J(Z);if(ke){let se=zt("button","main",r&&r.id===Z.id?m("clear"):m(ke.here?"routeh":"route"));se.onclick=()=>{let Me=!1;if(r&&r.id===Z.id?K():(r={...J(Z)||ke,id:Z.id},F(),Me=H.mode==="map"),E(),$(),Me){let Le=R()||innerHeight<520,Fe=je("#left").getBoundingClientRect(),Ce=w.getBoundingClientRect(),ze=je("#modes").getBoundingClientRect().top;H.fit(r.p,R()?[30,innerHeight<640?74:128,innerWidth-30,Ce.top-(innerHeight<640?16:34)]:[Fe.right+40,Le?76:90,innerWidth-(Le?90:110),ze-(Le?20:40)])}w.querySelector(".main")?.focus({preventScroll:!0})},Ne.append(se);let be=zt("span","dist",`${ke.min} ${m("min")}, ${V(ke.len)}`);w.append(be)}if(Math.abs(Z.z)<630&&Z.id!=="sta_isabel"){let se=Z.s||[Z.x,Z.z],be=i.under(se[0],se[1]),Me=Z.c==="water"&&Z.id!=="buceo"&&Z.id!=="rentas"&&Z.id!=="asoleadero",Le=zt("button","",m(Me&&be.w-be.g>1.1?"swim":"stand"));Le.onclick=()=>{let Fe=Me?Z.s||[Z.x,Z.z]:D(Z),Ce=i.under(Fe[0],Fe[1]);H.walkAt(Fe[0],Fe[1],Fe[2]??Z.x,Fe[3]??Z.z,Me&&Ce.w-Ce.g>.3),R()&&ne(null)},Ne.append(Le)}w.append(Ne)},D=Z=>{if(Z.s)return Z.s;let ve=null,ge=1e9;for(let Ee of i.site.L)if(Ee.walk)for(let Pe=1;Pe<Ee.p.length;Pe++){let Ne=Ee.p[Pe-1],ke=Ee.p[Pe],se=Math.max(1,Math.ceil(Math.hypot(ke[0]-Ne[0],ke[1]-Ne[1])/2));for(let be=0;be<=se;be++){let Me=Ne[0]+(ke[0]-Ne[0])*be/se,Le=Ne[1]+(ke[1]-Ne[1])*be/se,Fe=Math.abs(Math.hypot(Me-Z.x,Le-Z.z)-13);Fe<ge&&!i.blocked(Me,Le,.6)&&!i.posts.some(Ce=>Math.hypot(Ce[0]-Me,Ce[1]-Le)<3.5)&&(ge=Fe,ve=[Me,Le])}}return ve&&ge<16?ve:[Z.x,Z.z]},$=()=>{R()&&n?H.want=[0,Math.round((w.offsetHeight+78-60)/2)]:H.want=[0,0]};addEventListener("resize",$);let ne=(Z,ve={})=>{let ge=n;if(n=Z,i.clear=Z&&Z.d<=62?[Z.x,Math.max(i.hAt(Z.x,Z.z),1)+1,Z.z,Math.min(Math.max(Z.d*.24,9),15)]:null,_.classList.toggle("card",!!Z),(!Z||ge!==Z)&&K(),Z&&Z.ev&&re.active?.id!==Z.ev&&re.put(re.find(Z.ev),!1),!ve.quiet&&re.page&&re.hide(),Z?(E(),oe(!1),T.blur(),H.mode==="map"&&!ve.stay&&H.flyTo(Z.x,Z.z,Math.max(Z.d*(R()?1.5:1.15),34),{az:ve.az,y:Math.max(i.hAt(Z.x,Z.z),i.under(Z.x,Z.z).w)+1}),ee("card",null)):document.activeElement&&w.contains(document.activeElement)&&i.canvas.focus(),!ve.quiet)try{history.replaceState(null,"",Z?"#"+Z.id:re.active?"#"+re.active.id:location.pathname+location.search)}catch{}$(),q();for(let Ee of g.querySelectorAll("button"))Ee.setAttribute("aria-current",Ee._p===Z?"true":"false")};o.card=1;let re=$l(i,{lang:()=>e,t:m,pick:ne,openList:Z=>oe(Z),layout:()=>{de(),q()},enter:()=>{t&&(t=null,Ae())},places:Is,touched:()=>i.touched(),light:Z=>Ue(Z),course:Z=>{!Z&&!k||(k=Z?{p:Z,len:0,id:"~",course:1}:null,K())}}),Y=()=>{let Z=location.hash.slice(1);try{Z=decodeURIComponent(Z)}catch{}if(!Z){n&&ne(null),re.page&&re.hide(),re.active&&re.put(null);return}let ve=Is.find(Ee=>Ee.id===Z);if(ve){ve!==n&&(H.mode!=="map"&&H.toMap(),ne(ve));return}let ge=re.find(Z);ge&&re.active?.id===Z&&n&&ne(null),ge&&re.page!==Z&&re.active?.id!==Z&&(ge.set&&re.put(ge),re.show(Z,!1))};H.onTap=(Z,ve)=>{let ge=C(Z,ve);if(ge){ne(ge.p,{stay:H.mode!=="map"});return}if(_.classList.contains("list")){oe(!1);return}if(n){ne(null);return}if(H.mode==="map"){let Ee=H.hit(Z,ve),Pe=Math.max(10,H.state().d*.03),Ne=null,ke=Pe;for(let se of Is){if(!x(se))continue;let be=Math.hypot(se.x-Ee[0],se.z-Ee[1]);be<ke&&(ke=be,Ne=se)}Ne&&ne(Ne)}};let oe=Z=>{_.classList.toggle("list",Z),je("#places").setAttribute("aria-expanded",Z),Z&&(re.page&&re.hide(),n&&R()&&ne(null),de())},de=()=>{let Z=Ma(T.value.trim());g.replaceChildren();let ve=0,ge=Pe=>{if(!Z)return 0;let Ne=" "+Ma(u(Pe)),ke=" "+Ma(Pe.en.n+" "+Pe.es.n+" "+Pe.id+" "+(Pe.k||""));return Ne.startsWith(" "+Z)?0:Ne.includes(" "+Z)?1:ke.includes(" "+Z)?2:ke.includes(Z)?3:(" "+Ma(Ei[Pe.c][0]+" "+Ei[Pe.c][1]+(Xn(Pe)?" "+Xn(Pe):""))).includes(" "+Z)?4:Z.length>2&&Ma(Pe.en.t+" "+Pe.es.t).includes(Z)?5:9},Ee=[];for(let Pe in Ei){if(t&&t!==Pe&&!Z)continue;let Ne=Is.filter(ke=>ke.c===Pe&&(Z||t||x(ke))&&ge(ke)<9).sort((ke,se)=>ge(ke)-ge(se)||u(ke).localeCompare(u(se),e?"es":"en"));Ne.length&&Ee.push([ge(Ne[0]),Pe,Ne])}for(let[,Pe,Ne]of Ee.sort((ke,se)=>ke[0]-se[0])){let ke=zt("section");ke.append(zt("h3","",Ei[Pe][e]));for(let se of Ne){ve++;let be=zt("button","row "+Pe),Me=zt("i","",Xn(se)==="~"?"":Xn(se)),Le=zt("span","",u(se));se.ev&&Le.append(zt("small","",re.tag(se.ev))),be.append(Me,Le),be._p=se,be.setAttribute("aria-current",se===n?"true":"false"),be.onclick=()=>{H.mode!=="map"&&H.toMap(),ne(se)},ke.append(be)}g.append(ke)}ve||g.append(zt("p","none",m("none"))),g.scrollTop=0},ue=je("#chips"),Ae=()=>{ue.replaceChildren();for(let Z of["",...Object.keys(Ei).filter(ve=>ve!=="event")]){let ve=zt("button",Z,Z?Ei[Z][e]:m("all"));ve.setAttribute("aria-pressed",(t||"")===Z),ve.onclick=()=>{t=Z||null,T.value="",Ae(),(Z||_.classList.contains("list"))&&oe(!0),q(),de()},ue.append(ve)}};Ae(),T.addEventListener("focus",()=>oe(!0)),T.addEventListener("input",()=>{t&&T.value.trim()&&(t=null,Ae(),q()),oe(!0)}),T.addEventListener("keydown",Z=>{if(Z.key==="Enter"){let ve=g.querySelector(".row");ve&&ve.click()}Z.key==="ArrowDown"&&(Z.preventDefault(),g.querySelector(".row")?.focus())}),g.addEventListener("keydown",Z=>{let ve=[...g.querySelectorAll(".row")],ge=ve.indexOf(document.activeElement);Z.key==="ArrowDown"&&(Z.preventDefault(),ve[Math.min(ge+1,ve.length-1)]?.focus()),Z.key==="ArrowUp"&&(Z.preventDefault(),ge<=0?T.focus():ve[ge-1].focus())}),je("#places").onclick=()=>oe(!_.classList.contains("list")),je("#shut").onclick=()=>{oe(!1),T.value=""};let me=()=>{let Z=H.mode,ve=H.isPlan(),ge=Z==="walk"&&H.eye.fly;for(let[Ee,Pe]of[["air",Z==="map"],["plan",Z==="map"&&ve],["walk",Z==="walk"&&!ge],["fly",ge],["float",Z==="float"]])je("#"+Ee).setAttribute("aria-pressed",Pe);je("#plan b").textContent=ve?"3D":"2D",_.dataset.mode=Z,_.classList.toggle("fly",ge)};je("#air").onclick=()=>{H.mode!=="map"?H.toMap():H.home(),n||ee("air",c()?"hAirT":"hAir"),me()},je("#plan").onclick=()=>{H.plan(),me()},je("#walk").onclick=()=>{(H.mode!=="walk"||H.eye.fly)&&H.walk(),R()&&_.classList.remove("card")},je("#fly").onclick=()=>{H.fly(),R()&&_.classList.remove("card")},je("#float").onclick=()=>{H.mode!=="float"&&(ne(null),H.float())},H.onMode=()=>{h=0,H.mode==="map"&&n&&_.classList.add("card"),S.classList.remove("on"),H.mode==="float"&&(je("#ride").textContent=`${V(H.eye.s)} ${m("spring")}`),$(),oe(!1),me(),ie(),r&&F(),n&&E(),H.mode==="walk"?B((H.eye.fly?"hFly":H.eye.swim?"hSwim":"hWalk")+(c()?"T":"")):H.run=!1,Ie(),document.activeElement?.closest?.("#modes,#thumb")&&i.canvas.focus({preventScroll:!0}),H.mode==="float"&&B("hFloat"),i.touched()},H.onEnd=()=>B("rideEnd");let ie=()=>{je("#fast").textContent=m(H.speed>1?"slower":"faster")};je("#fast").onclick=()=>{H.speed=H.speed>1?1:4,ie()},je("#out").onclick=()=>H.toMap();let Ie=()=>{let Z=H.eye,ve=Z.fly||Z.swim;je("#rise").textContent=m(ve?"up":"jump"),je("#dive").textContent=m(Z.fly?"down":"dive"),je("#dive").hidden=!ve;let ge=je("#run");ge.textContent=m(ve?"fast":"run"),ge.setAttribute("aria-pressed",!!H.run)};je("#run").onclick=()=>{H.run=!H.run,Ie()},addEventListener("click",Z=>{Z.detail&&H.mode!=="map"&&Z.target.closest?.("#modes,#side,#light,#thumb")&&i.canvas.focus({preventScroll:!0})}),je("#zin").onclick=()=>H.zoom(.6),je("#zout").onclick=()=>H.zoom(1.67),je("#north").onclick=()=>{H.mode==="map"?H.north():H.eye.yaw=0},je("#names").onclick=Z=>{s=!s,Z.currentTarget.setAttribute("aria-pressed",s),q()},je("#trees").onclick=Z=>{a=!a,Z.currentTarget.setAttribute("aria-pressed",a),i.setTrees(a),i.touched()};let Ue=Z=>{i.setLight(Z),_.dataset.light=Z;for(let ve of document.querySelectorAll("#light button"))ve.setAttribute("aria-pressed",ve.dataset.k===Z)};for(let Z of document.querySelectorAll("#light button"))Z.onclick=()=>Ue(Z.dataset.k);_.dataset.light="day";let G=je("#about"),A=()=>{je("#abouttext").innerHTML=lu[e?"es":"en"]};A(),je("#info").onclick=()=>{G.showModal(),G.scrollTop=0},je("#aboutx").onclick=()=>G.close(),G.addEventListener("click",Z=>{Z.target===G&&G.close()}),je("#lang").onclick=()=>{S.classList.remove("on"),e=e?0:1,Fu.set("estacas-lang",e?"es":"en"),P(),I(),re.words(),Ae(),de(),E(),A(),ie(),Ie(),requestAnimationFrame(()=>requestAnimationFrame(q))};let le=je("#pad"),ce=je("#pad i"),fe=null,Re=Z=>{let ve=le.getBoundingClientRect(),ge=(Z.clientX-ve.left-ve.width/2)/(ve.width*.42),Ee=(Z.clientY-ve.top-ve.height/2)/(ve.width*.42),Pe=Math.max(1,Math.hypot(ge,Ee));ce.style.transform=`translate(${ge/Pe*34}px,${Ee/Pe*34}px)`,H.stick([ge/Pe,Ee/Pe])};le.addEventListener("pointerdown",Z=>{fe=Z.pointerId,le.setPointerCapture(fe),Re(Z),Z.preventDefault()}),le.addEventListener("pointermove",Z=>{Z.pointerId===fe&&Re(Z)});for(let Z of["pointerup","pointercancel"])le.addEventListener(Z,()=>{fe=null,ce.style.transform="",H.stick(null)});for(let[Z,ve]of[["dive","down"],["rise","up"]]){let ge=je("#"+Z);ge.addEventListener("pointerdown",Ee=>{ge.setPointerCapture(Ee.pointerId),H.press(ve),Ee.preventDefault()});for(let Ee of["pointerup","pointercancel"])ge.addEventListener(Ee,()=>H.press(null))}addEventListener("keydown",Z=>{Z.key==="Escape"&&!G.open&&(re.page?re.hide():_.classList.contains("list")?oe(!1):n?ne(null):H.mode!=="map"?H.toMap():re.active&&re.put(null)),Z.key==="/"&&document.activeElement!==T&&(Z.preventDefault(),oe(!0),T.focus())}),addEventListener("hashchange",()=>{Y()});let De=je("#north svg"),_e=9,Te=null;v.frame=()=>{W(),h++%8===0&&(q(),me());let Z=H.state();Math.abs(Z.az-_e)>.004&&(_e=Z.az,De.style.transform=`rotate(${-Z.az*57.2958}deg)`);let ve=H.mode==="walk"&&!!Z.swim;ve!==Te&&(Te=ve,_.classList.toggle("swim",ve),Ie(),ve&&h>9&&ee("swim",c()?"hSwimT":"hSwim")),H.mode==="float"&&h%12===0&&(je("#ride").textContent=`${V(Z.s)} ${m("spring")}`),r&&H.mode==="map"&&Math.abs(Z.d/r.w-1)>.2&&F(),ae()},v.pick=ne,v.route=()=>r,v.light=Ue,v.places=vo,v.all=Is,v.ev=re,re.words(),i.ui=v,me(),ie(),de(),_.classList.add("ready"),p.hidden=!0,Y(),!n&&!re.page&&ee("air",c()?"hAirT":"hAir")},v.frame=()=>{},v}var Ou=window.FILES,gn=ku(),Qg=i=>new Promise(e=>setTimeout(e,i)),e1=Object.values(Ou).reduce((i,e)=>i+e[1],0),Jl=0;async function Zl(i){let[e,t]=Ou[i];for(let n=0;;n++){let s=0;try{let a=new AbortController,r=setTimeout(()=>a.abort(),3e4),o=await fetch(e,{signal:a.signal});if(!o.ok)throw Object.assign(new Error(i+" "+o.status),{final:o.status===404||o.status===410});let l=o.body.getReader(),h=[];for(;;){let{done:f,value:m}=await l.read();if(clearTimeout(r),f)break;r=setTimeout(()=>a.abort(),3e4),h.push(m),s+=m.length,Jl+=m.length,gn.progress(Math.min(Jl/e1,1)*.86)}return new Blob(h)}catch(a){if(Jl-=s,n>=2||a.final)throw a;await Qg(700*(n+1))}}}var zu=async i=>{let e=await Zl(i),t=new Uint8Array(await e.slice(0,2).arrayBuffer());return t[0]===31&&t[1]===139&&(e=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).blob()),e.arrayBuffer()},t1=async i=>JSON.parse(await(await Zl(i)).text()),n1=async i=>{let e=await Zl(i);try{return await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let t=new Image;return t.src=URL.createObjectURL(e),await t.decode(),t}},_o=()=>new Promise(i=>{let e=new MessageChannel;e.port1.onmessage=i,e.port2.postMessage(0)});async function i1(){let i=document.getElementById("c"),e=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820,t={canvas:i,phone:e,quality:e?.62:1,time:0,solids:[],extra:[],decks:[],posts:[],still:matchMedia("(prefers-reduced-motion:reduce)").matches};window.LE=t;let n;try{let ae=i.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!ae)throw 0;n=new po({canvas:i,context:ae,antialias:!0,alpha:!1})}catch{gn.fail("nogl");return}t.renderer=n,n.autoClear=!1,n.outputColorSpace=Ni,n.info.autoReset=!1,n.sortObjects=!0,i.addEventListener("webglcontextlost",ae=>{ae.preventDefault(),t.lost=!0,gn.fail("lost")}),t.scene=new Ui,t.shadowNear=new Ui,t.shadowFar=new Ui,t.camera=new Xt(42,1,.2,9e3);for(let ae of[t.scene,t.shadowNear,t.shadowFar])ae.matrixWorldAutoUpdate=!1;let s=setTimeout(()=>gn.slow(),12e3),a;try{let ae=["world.json","site.json","plants.json"],[J,E,D,$,ne,...re]=await Promise.all([...ae.map(t1),zu("world.bin"),zu("plants.bin"),...["ground","mask","canopy","ring","far","leaf","bark","s_litter","s_cover","s_rock","s_sand","s_straw"].map(Y=>n1(Y+".webp"))]);a={J,site:E,PJ:D,wb:$,pb:ne,im:re}}catch(ae){clearTimeout(s),console.error(ae),gn.fail("fail");return}clearTimeout(s),gn.progress(.9),await _o();let{J:r,site:o,PJ:l,wb:h,pb:f,im:m}=a;t.J=r,t.PJ=l,t.PB=f,t.wb=h,t.site=o,o.pools=r.pools;let u=t.D={},_={"<f4":Float32Array,"<u4":Uint32Array,"<i2":Int16Array,i1:Int8Array};for(let ae in r.i){let[J,E,D]=r.i[ae];u[ae]=_[D]?new _[D](h,J,E):[J,E]}let c=Math.min(8,n.capabilities.getMaxAnisotropy()),R=(ae,J,E=!0)=>{let D=new Yt(ae);return D.flipY=!1,D.premultiplyAlpha=!1,D.colorSpace=Nn,D.wrapS=D.wrapT=J?fi:yn,D.minFilter=E?Sn:_t,D.magFilter=_t,D.generateMipmaps=E,D.anisotropy=c,D.needsUpdate=!0,D},[v,p,z,X,w,U,g,T,d,S,P,B]=m;t.tex={ground:R(v),mask:R(p,!1,!0),canopy:R(z),ring:R(X),far:R(w),leaf:R(U),bark:R(g,!0),litter:R(T,!0),cover:R(d,!0),rock:R(S,!0),sand:R(P,!0),straw:R(B,!0)};for(let ae in t.tex){let J=t.tex[ae],E=J.image;n.initTexture(J),E.close?.(),await _o()}gn.progress(.91);let ee=()=>({value:new pe}),j=ae=>({value:ae}),H=new an(new Uint8Array([0,255,128,255]),1,1);H.needsUpdate=!0;let y=t.U={uCam:ee(),uSun:ee(),uSunC:ee(),uUp:ee(),uDn:ee(),uMoon:ee(),uTime:j(0),uNight:j(0),uFog:j(0),uExp:j(1),uWet:j(0),uCamL:j(-99),uClr:j(new dt(0,0,0,0)),uK:j(new pe(.42,.072,.052)),uWs:ee(),uCanopy:j(t.tex.canopy),uLamp:j(null),uRip:j(Xh()),uShN:j(null),uShF:j(null),uMN:j(new mt),uMF:j(new mt),uTx:j(new st(.1,.4)),uZen:ee(),uHor:ee(),uGlow:ee(),uFogC:ee()};t.depthMat=(ae,J,E)=>new ut({glslVersion:Dt,vertexShader:ae,fragmentShader:J||"precision highp float;layout(location=0) out vec4 oC;void main(){oC=vec4(1.);}",uniforms:E||{},side:Rt});let x=0;t.touched=()=>{x=0},nu(t),t.body=au(t),qh(t),gn.progress(.92),await _o(),Yh(t),Kh(t),gn.progress(.95),await _o(),t.plants=Zh(t),t.small=Qh(t);let b=t.env=tu(t);t.route=iu(t);let I=t.nav=ru(t);I.rideEnd=Math.min(t.river.len-6,1180);let N=ae=>{t.trees.on=ae,y.uCanopy.value=ae?t.tex.canopy:H,t.plants.show(ae),b.redo()},q=0,W=1,C=e?1.75:2,V=()=>{let ae=innerWidth,J=innerHeight,E=Math.min(devicePixelRatio||1,C,Math.sqrt((e?22e5:38e5)/(ae*J)))*W;(E!==q||i._w!==ae||i._h!==J)&&(q=E,i._w=ae,i._h=J,n.setPixelRatio(E),n.setSize(ae,J,!1),t.camera.aspect=ae/J,t.camera.updateProjectionMatrix(),t.touched())};t.setLight=ae=>{b.set(ae),t.touched()},t.setTrees=N,b.set("day"),V(),I.home();let M=performance.now(),k=0,K=0,F=0,L=new mt;function te(ae){if(t.raf=requestAnimationFrame(te),t.lost)return;let J=(ae-M)/1e3;x+=J,!(x>25&&I.mode!=="float"&&(F^=1))&&(M=ae,V(),t.time+=Math.min(J,.1),y.uTime.value=t.time,t.draw(J),J<.25&&x<20&&!document.hidden&&(k+=J,++K>=45&&(k/K>.03&&W>.5&&(W=Math.max(.5,W*.84),W<.75&&(t.quality=Math.min(t.quality,.7))),k=K=0)))}t.draw=ae=>{I.update(ae);let J=t.camera,E=J.position;y.uCam.value.copy(E),y.uWet.value=I.wet?1:0,y.uCamL.value=I.wet?I.level:-99,L.copy(J.projectionMatrix).invert().premultiply(J.matrixWorld),b.sky.uniforms.uInv.value.copy(L);let D=I.state(),$=y.uClr.value,ne=t.clear&&I.mode==="map"&&D.d<330?t.clear[3]:0;if(ne&&($.x!==t.clear[0]||$.z!==t.clear[2])&&$.set(t.clear[0],t.clear[1],t.clear[2],0),$.w!==ne){let me=$.w;$.w=t.still?ne:ne>me?Math.min(ne,me+ae*26):Math.max(ne,me-ae*40),$.w===ne&&b.stale()}let re=D.fly?D.h-t.hAt(D.x,D.z):0,Y=I.mode==="map"?Math.min(Math.max(D.d*.62,34),230):42+re*1.3,oe=D.x,de=D.z;Y=[34,42,60,90,140,230].find(me=>me>=Y)||230;let ue=I.mode==="map"?0:24+re*.5;b.near(oe+Math.sin(D.az)*ue,t.hAt(oe,de)+2,de-Math.cos(D.az)*ue,Y),t.plants.update(J);let Ae=t.small;if(Ae.grass.visible=re<11&&(I.mode!=="map"||E.y-t.hAt(E.x,E.z)<11),Ae.weed.visible=re<22&&(I.mode!=="map"||E.y-t.hAt(E.x,E.z)<22),Ae.fish.visible=Ae.weed.visible||D.d<120,Ae.weed.visible){let[me]=t.river.near(E.x,E.z),ie=t.river.at(me),Ie=t.river.at(me+6),Ue=Math.hypot(Ie.x-ie.x,Ie.z-ie.z)||1;Ae.weed.material.uniforms.uFlow.value.set((Ie.x-ie.x)/Ue,(Ie.z-ie.z)/Ue)}n.info.reset(),n.setRenderTarget(null),n.clear(!0,!0,!1),n.render(t.scene,J),gn.frame(ae)},document.addEventListener("visibilitychange",()=>{M=performance.now()}),!t.lost&&(t.draw(.016),!t.lost&&(gn.progress(1),gn.ready(t),requestAnimationFrame(ae=>{M=ae,te(ae)})))}i1().catch(i=>{console.error(i),gn.fail("fail")});
