var Cc=0,tl=1,Rc=2;var na=1,Ic=2,vs=3,bi=0,en=1,Rt=2,Vn=0,xs=1,nl=2,il=3,sl=4,ys=5;var Pn=100,Pc=101,Lc=102,Dc=103,Nc=104,Uc=200,Oi=201,Fc=202,kc=203,al=204,ia=205,zc=206,Oc=207,Bc=208,Vc=209,Gc=210,Hc=211,Wc=212,qc=213,Xc=214,Ya=0,$a=1,Za=2,hs=3,Ja=4,ja=5,us=6,Ka=7,rl=0,Yc=1,$c=2,Ln=0,ol=1,ll=2,cl=3,hl=4,ul=5,dl=6,fl=7;var pl=300,Mi=301,Bi=302,Mr=303,Sr=304,sa=306,di=1e3,_n=1001,Qa=1002,Nt=1003,Zc=1004;var aa=1005;var _t=1006,wr=1007;var wn=1008;var tn=1009,ml=1010,gl=1011,Si=1012,Tr=1013,Dn=1014,dn=1015,fn=1016,Ar=1017,Er=1018,_s=1020,vl=35902,xl=35899,yl=1021,_l=1022,$t=1023,bn=1026,wi=1027,Vi=1028,Cr=1029,Ti=1030,Rr=1031;var Ir=1033,ra=33776,oa=33777,la=33778,ca=33779,Pr=35840,Lr=35841,Dr=35842,Nr=35843,Ur=36196,Fr=37492,kr=37496,zr=37488,Or=37489,ha=37490,Br=37491,Vr=37808,Gr=37809,Hr=37810,Wr=37811,qr=37812,Xr=37813,Yr=37814,$r=37815,Zr=37816,Jr=37817,jr=37818,Kr=37819,Qr=37820,eo=37821,to=36492,no=36494,io=36495,so=36283,ao=36284,ua=36285,ro=36286;var Us=2300,er=2301,qa=2302,Xo=2303,Yo=2400,$o=2401,Zo=2402;var Jc=3200;var bl=0,jc=1,Nn="",hn="srgb",Di="srgb-linear",Fs="linear",pt="srgb";var Xa=7680;var Kc=519,Qc=512,eh=513,th=514,bs=515,nh=516,ih=517,oo=518,sh=519,da=35044,Ml=35048;var Lt="300 es",In=2e3,ks=2001;function qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ah(){let i=zs("canvas");return i.style.display="block",i}var rc={},ds=null;function Os(...i){let e="THREE."+i.shift();ds?ds("log",e,...i):console.log(e,...i)}function rh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=rh(i);let e="THREE."+i.shift();if(ds)ds("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=rh(i);let e="THREE."+i.shift();if(ds)ds("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Li(...i){let e=i.join(" ");e in rc||(rc[e]=!0,Je(...i))}function oh(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var lh={[Ya]:$a,[Za]:us,[Ja]:Ka,[hs]:ja,[$a]:Ya,[us]:Za,[Ka]:Ja,[ja]:hs},zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wo=Math.PI/180,tr=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Yu(i,e){return(i%e+e)%e}function To(i,e,t){return(1-t)*i+t*e}function kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var st=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],h=n[s+1],f=n[s+2],m=n[s+3],u=a[r+0],b=a[r+1],c=a[r+2],I=a[r+3];if(m!==I||l!==u||h!==b||f!==c){let v=l*u+h*b+f*c+m*I;v<0&&(u=-u,b=-b,c=-c,I=-I,v=-v);let p=1-o;if(v<.9995){let V=Math.acos(v),Y=Math.sin(V);p=Math.sin(p*V)/Y,o=Math.sin(o*V)/Y,l=l*p+u*o,h=h*p+b*o,f=f*p+c*o,m=m*p+I*o}else{l=l*p+u*o,h=h*p+b*o,f=f*p+c*o,m=m*p+I*o;let V=1/Math.sqrt(l*l+h*h+f*f+m*m);l*=V,h*=V,f*=V,m*=V}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],l=n[s+1],h=n[s+2],f=n[s+3],m=a[r],u=a[r+1],b=a[r+2],c=a[r+3];return e[t]=o*c+f*m+l*b-h*u,e[t+1]=l*c+f*u+h*m-o*b,e[t+2]=h*c+f*b+o*u-l*m,e[t+3]=f*c-o*m-l*u-h*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,h=o(n/2),f=o(s/2),m=o(a/2),u=l(n/2),b=l(s/2),c=l(a/2);switch(r){case"XYZ":this._x=u*f*m+h*b*c,this._y=h*b*m-u*f*c,this._z=h*f*c+u*b*m,this._w=h*f*m-u*b*c;break;case"YXZ":this._x=u*f*m+h*b*c,this._y=h*b*m-u*f*c,this._z=h*f*c-u*b*m,this._w=h*f*m+u*b*c;break;case"ZXY":this._x=u*f*m-h*b*c,this._y=h*b*m+u*f*c,this._z=h*f*c+u*b*m,this._w=h*f*m-u*b*c;break;case"ZYX":this._x=u*f*m-h*b*c,this._y=h*b*m+u*f*c,this._z=h*f*c-u*b*m,this._w=h*f*m+u*b*c;break;case"YZX":this._x=u*f*m+h*b*c,this._y=h*b*m+u*f*c,this._z=h*f*c-u*b*m,this._w=h*f*m-u*b*c;break;case"XZY":this._x=u*f*m-h*b*c,this._y=h*b*m-u*f*c,this._z=h*f*c+u*b*m,this._w=h*f*m+u*b*c;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],h=t[2],f=t[6],m=t[10],u=n+o+m;if(u>0){let b=.5/Math.sqrt(u+1);this._w=.25/b,this._x=(f-l)*b,this._y=(a-h)*b,this._z=(r-s)*b}else if(n>o&&n>m){let b=2*Math.sqrt(1+n-o-m);this._w=(f-l)/b,this._x=.25*b,this._y=(s+r)/b,this._z=(a+h)/b}else if(o>m){let b=2*Math.sqrt(1+o-n-m);this._w=(a-h)/b,this._x=(s+r)/b,this._y=.25*b,this._z=(l+f)/b}else{let b=2*Math.sqrt(1+m-n-o);this._w=(r-s)/b,this._x=(a+h)/b,this._y=(l+f)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=n*f+r*o+s*h-a*l,this._y=s*f+r*l+a*o-n*h,this._z=a*f+r*h+n*l-s*o,this._w=r*f-n*o-s*l-a*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);l=Math.sin(l*h)/f,t=Math.sin(t*h)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ve=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,h=2*(r*s-o*n),f=2*(o*t-a*s),m=2*(a*n-r*t);return this.x=t+l*h+r*m-o*f,this.y=n+l*f+o*h-a*m,this.z=s+l*m+a*f-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ao.copy(this).projectOnVector(e),this.sub(Ao)}reflect(e){return this.sub(Ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ao=new ve,oc=new Mn,Qe=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,a,r,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,h)}set(e,t,n,s,a,r,o,l,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=a,f[5]=l,f[6]=n,f[7]=r,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],h=n[1],f=n[4],m=n[7],u=n[2],b=n[5],c=n[8],I=s[0],v=s[3],p=s[6],V=s[1],Y=s[4],T=s[7],F=s[2],E=s[5],_=s[8];return a[0]=r*I+o*V+l*F,a[3]=r*v+o*Y+l*E,a[6]=r*p+o*T+l*_,a[1]=h*I+f*V+m*F,a[4]=h*v+f*Y+m*E,a[7]=h*p+f*T+m*_,a[2]=u*I+b*V+c*F,a[5]=u*v+b*Y+c*E,a[8]=u*p+b*T+c*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*r*f-t*o*h-n*a*f+n*o*l+s*a*h-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],f=e[8],m=f*r-o*h,u=o*l-f*a,b=h*a-r*l,c=t*m+n*u+s*b;if(c===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/c;return e[0]=m*I,e[1]=(s*h-f*n)*I,e[2]=(o*n-s*r)*I,e[3]=u*I,e[4]=(f*t-s*l)*I,e[5]=(s*a-o*t)*I,e[6]=b*I,e[7]=(n*l-h*t)*I,e[8]=(r*t-n*a)*I,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let l=Math.cos(a),h=Math.sin(a);return this.set(n*l,n*h,-n*(l*r+h*o)+r+e,-s*h,s*l,-s*(-h*r+l*o)+o+t,0,0,1),this}scale(e,t){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eo=new Qe,lc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $u(){let i={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===pt&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Li("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Li("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Di]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var rt=$u();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ji,nr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=zs("canvas")),Ji.width=e.width,Ji.height=e.height;let s=Ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Kn(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zu=0,fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Co(s[r].image)):a.push(Co(s[r]))}else a=Co(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Ju=0,Ro=new ve,Xt=class i extends zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_n,s=_n,a=_t,r=wn,o=$t,l=tn,h=i.DEFAULT_ANISOTROPY,f=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ui(),this.name="",this.source=new fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=pl;Xt.DEFAULT_ANISOTROPY=1;var dt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,l=e.elements,h=l[0],f=l[4],m=l[8],u=l[1],b=l[5],c=l[9],I=l[2],v=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(m-I)<.01&&Math.abs(c-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(m+I)<.1&&Math.abs(c+v)<.1&&Math.abs(h+b+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let Y=(h+1)/2,T=(b+1)/2,F=(p+1)/2,E=(f+u)/4,_=(m+I)/4,d=(c+v)/4;return Y>T&&Y>F?Y<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(Y),s=E/n,a=_/n):T>F?T<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(T),n=E/s,a=d/s):F<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(F),n=_/a,s=d/a),this.set(n,s,a,t),this}let V=Math.sqrt((v-c)*(v-c)+(m-I)*(m-I)+(u-f)*(u-f));return Math.abs(V)<.001&&(V=1),this.x=(v-c)/V,this.y=(m-I)/V,this.z=(u-f)/V,this.w=Math.acos((h+b+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},a=new Xt(s),r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bs=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sr=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,a,r,o,l,h,f,m,u,b,c,I,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,h,f,m,u,b,c,I,v)}set(e,t,n,s,a,r,o,l,h,f,m,u,b,c,I,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=h,p[6]=f,p[10]=m,p[14]=u,p[3]=b,p[7]=c,p[11]=I,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),a=1/ji.setFromMatrixColumn(e,1).length(),r=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),f=Math.cos(a),m=Math.sin(a);if(e.order==="XYZ"){let u=r*f,b=r*m,c=o*f,I=o*m;t[0]=l*f,t[4]=-l*m,t[8]=h,t[1]=b+c*h,t[5]=u-I*h,t[9]=-o*l,t[2]=I-u*h,t[6]=c+b*h,t[10]=r*l}else if(e.order==="YXZ"){let u=l*f,b=l*m,c=h*f,I=h*m;t[0]=u+I*o,t[4]=c*o-b,t[8]=r*h,t[1]=r*m,t[5]=r*f,t[9]=-o,t[2]=b*o-c,t[6]=I+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*f,b=l*m,c=h*f,I=h*m;t[0]=u-I*o,t[4]=-r*m,t[8]=c+b*o,t[1]=b+c*o,t[5]=r*f,t[9]=I-u*o,t[2]=-r*h,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*f,b=r*m,c=o*f,I=o*m;t[0]=l*f,t[4]=c*h-b,t[8]=u*h+I,t[1]=l*m,t[5]=I*h+u,t[9]=b*h-c,t[2]=-h,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,b=r*h,c=o*l,I=o*h;t[0]=l*f,t[4]=I-u*m,t[8]=c*m+b,t[1]=m,t[5]=r*f,t[9]=-o*f,t[2]=-h*f,t[6]=b*m+c,t[10]=u-I*m}else if(e.order==="XZY"){let u=r*l,b=r*h,c=o*l,I=o*h;t[0]=l*f,t[4]=-m,t[8]=h*f,t[1]=u*m+I,t[5]=r*f,t[9]=b*m-c,t[2]=c*m-b,t[6]=o*f,t[10]=I*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ju,e,Ku)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ai.crossVectors(n,ln),ai.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ai.crossVectors(n,ln)),ai.normalize(),wa.crossVectors(ln,ai),s[0]=ai.x,s[4]=wa.x,s[8]=ln.x,s[1]=ai.y,s[5]=wa.y,s[9]=ln.y,s[2]=ai.z,s[6]=wa.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],h=n[12],f=n[1],m=n[5],u=n[9],b=n[13],c=n[2],I=n[6],v=n[10],p=n[14],V=n[3],Y=n[7],T=n[11],F=n[15],E=s[0],_=s[4],d=s[8],M=s[12],R=s[1],L=s[5],ee=s[9],X=s[13],z=s[2],x=s[6],g=s[10],y=s[14],P=s[3],N=s[7],q=s[11],W=s[15];return a[0]=r*E+o*R+l*z+h*P,a[4]=r*_+o*L+l*x+h*N,a[8]=r*d+o*ee+l*g+h*q,a[12]=r*M+o*X+l*y+h*W,a[1]=f*E+m*R+u*z+b*P,a[5]=f*_+m*L+u*x+b*N,a[9]=f*d+m*ee+u*g+b*q,a[13]=f*M+m*X+u*y+b*W,a[2]=c*E+I*R+v*z+p*P,a[6]=c*_+I*L+v*x+p*N,a[10]=c*d+I*ee+v*g+p*q,a[14]=c*M+I*X+v*y+p*W,a[3]=V*E+Y*R+T*z+F*P,a[7]=V*_+Y*L+T*x+F*N,a[11]=V*d+Y*ee+T*g+F*q,a[15]=V*M+Y*X+T*y+F*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],h=e[13],f=e[2],m=e[6],u=e[10],b=e[14],c=e[3],I=e[7],v=e[11],p=e[15],V=l*b-h*u,Y=o*b-h*m,T=o*u-l*m,F=r*b-h*f,E=r*u-l*f,_=r*m-o*f;return t*(I*V-v*Y+p*T)-n*(c*V-v*F+p*E)+s*(c*Y-I*F+p*_)-a*(c*T-I*E+v*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],h=e[6],f=e[10];return t*(r*f-o*h)-n*(a*f-o*l)+s*(a*h-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],f=e[8],m=e[9],u=e[10],b=e[11],c=e[12],I=e[13],v=e[14],p=e[15],V=t*o-n*r,Y=t*l-s*r,T=t*h-a*r,F=n*l-s*o,E=n*h-a*o,_=s*h-a*l,d=f*I-m*c,M=f*v-u*c,R=f*p-b*c,L=m*v-u*I,ee=m*p-b*I,X=u*p-b*v,z=V*X-Y*ee+T*L+F*R-E*M+_*d;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/z;return e[0]=(o*X-l*ee+h*L)*x,e[1]=(s*ee-n*X-a*L)*x,e[2]=(I*_-v*E+p*F)*x,e[3]=(u*E-m*_-b*F)*x,e[4]=(l*R-r*X-h*M)*x,e[5]=(t*X-s*R+a*M)*x,e[6]=(v*T-c*_-p*Y)*x,e[7]=(f*_-u*T+b*Y)*x,e[8]=(r*ee-o*R+h*d)*x,e[9]=(n*R-t*ee-a*d)*x,e[10]=(c*E-I*T+p*V)*x,e[11]=(m*T-f*E-b*V)*x,e[12]=(o*M-r*L-l*d)*x,e[13]=(t*L-n*M+s*d)*x,e[14]=(I*Y-c*F-v*V)*x,e[15]=(f*F-m*Y+u*V)*x,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,h=a*r,f=a*o;return this.set(h*r+n,h*o-s*l,h*l+s*o,0,h*o+s*l,f*o+n,f*l-s*r,0,h*l-s*o,f*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,h=a+a,f=r+r,m=o+o,u=a*h,b=a*f,c=a*m,I=r*f,v=r*m,p=o*m,V=l*h,Y=l*f,T=l*m,F=n.x,E=n.y,_=n.z;return s[0]=(1-(I+p))*F,s[1]=(b+T)*F,s[2]=(c-Y)*F,s[3]=0,s[4]=(b-T)*E,s[5]=(1-(u+p))*E,s[6]=(v+V)*E,s[7]=0,s[8]=(c+Y)*_,s[9]=(v-V)*_,s[10]=(1-(u+I))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),l=ji.set(s[8],s[9],s[10]).length();a<0&&(r=-r),An.copy(this);let h=1/r,f=1/o,m=1/l;return An.elements[0]*=h,An.elements[1]*=h,An.elements[2]*=h,An.elements[4]*=f,An.elements[5]*=f,An.elements[6]*=f,An.elements[8]*=m,An.elements[9]*=m,An.elements[10]*=m,t.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=In,l=!1){let h=this.elements,f=2*a/(t-e),m=2*a/(n-s),u=(t+e)/(t-e),b=(n+s)/(n-s),c,I;if(l)c=a/(r-a),I=r*a/(r-a);else if(o===In)c=-(r+a)/(r-a),I=-2*r*a/(r-a);else if(o===ks)c=-r/(r-a),I=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=m,h[9]=b,h[13]=0,h[2]=0,h[6]=0,h[10]=c,h[14]=I,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=In,l=!1){let h=this.elements,f=2/(t-e),m=2/(n-s),u=-(t+e)/(t-e),b=-(n+s)/(n-s),c,I;if(l)c=1/(r-a),I=r/(r-a);else if(o===In)c=-2/(r-a),I=-(r+a)/(r-a);else if(o===ks)c=-1/(r-a),I=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=m,h[9]=0,h[13]=b,h[2]=0,h[6]=0,h[10]=c,h[14]=I,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ji=new ve,An=new mt,ju=new ve(0,0,0),Ku=new ve(1,1,1),ai=new ve,wa=new ve,ln=new ve,hc=new mt,uc=new Mn,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],h=s[5],f=s[9],m=s[2],u=s[6],b=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,b),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,b),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,b),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ot(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,b),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(o,b));break;case"XZY":this._z=Math.asin(-ot(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,b),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qu=0,dc=new ve,Ki=new Mn,Xn=new mt,Ta=new ve,Is=new ve,ed=new ve,td=new Mn,fc=new ve(1,0,0),pc=new ve(0,1,0),mc=new ve(0,0,1),gc={type:"added"},nd={type:"removed"},Qi={type:"childadded",child:null},Io={type:"childremoved",child:null},Sn=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ve,t=new fi,n=new Mn,s=new ve(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new Qe}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Is,Ta,this.up):Xn.lookAt(Ta,Is,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Xn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nd),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let m=l[h];a(e.shapes,m)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),h=r(e.textures),f=r(e.images),m=r(e.shapes),u=r(e.skeletons),b=r(e.animations),c=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),b.length>0&&(n.animations=b),c.length>0&&(n.nodes=c)}return n.object=s,n;function r(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Sn.DEFAULT_UP=new ve(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},id={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ve,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ve),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ve,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ve,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(let I of e.hand.values()){let v=t.getJointPose(I,n),p=this._getHandJoint(h,I);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let f=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],u=f.position.distanceTo(m.position),b=.02,c=.005;h.inputState.pinching&&u>b+c?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=b-c&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(id)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function Po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Yu(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Po(r,a,e+1/3),this.g=Po(r,a,e),this.b=Po(r,a,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(a){a!==void 0&&parseFloat(a)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=ch[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return rt.workingToColorSpace(Wt.copy(this),e),Math.round(ot(Wt.r*255,0,255))*65536+Math.round(ot(Wt.g*255,0,255))*256+Math.round(ot(Wt.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,a=Wt.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,h,f=(o+r)/2;if(o===r)l=0,h=0;else{let m=r-o;switch(h=f<=.5?m/(r+o):m/(2-r-o),r){case n:l=(s-a)/m+(s<a?6:0);break;case s:l=(a-n)/m+2;break;case a:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=hn){rt.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Aa);let n=To(ri.h,Aa.h,t),s=To(ri.s,Aa.s,t),a=To(ri.l,Aa.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new ct;ct.NAMES=ch;var Ni=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new ve,Yn=new ve,Lo=new ve,$n=new ve,es=new ve,ts=new ve,vc=new ve,Do=new ve,No=new ve,Uo=new ve,Fo=new dt,ko=new dt,zo=new dt,hi=class i{constructor(e=new ve,t=new ve,n=new ve){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){En.subVectors(s,t),Yn.subVectors(n,t),Lo.subVectors(e,t);let r=En.dot(En),o=En.dot(Yn),l=En.dot(Lo),h=Yn.dot(Yn),f=Yn.dot(Lo),m=r*h-o*o;if(m===0)return a.set(0,0,0),null;let u=1/m,b=(h*l-o*f)*u,c=(r*f-o*l)*u;return a.set(1-b-c,c,b)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,$n.x),l.addScaledVector(r,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Fo.setScalar(0),ko.setScalar(0),zo.setScalar(0),Fo.fromBufferAttribute(e,t),ko.fromBufferAttribute(e,n),zo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Fo,a.x),r.addScaledVector(ko,a.y),r.addScaledVector(zo,a.z),r}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),Yn.subVectors(e,t),En.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),En.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;es.subVectors(s,n),ts.subVectors(a,n),Do.subVectors(e,n);let l=es.dot(Do),h=ts.dot(Do);if(l<=0&&h<=0)return t.copy(n);No.subVectors(e,s);let f=es.dot(No),m=ts.dot(No);if(f>=0&&m<=f)return t.copy(s);let u=l*m-f*h;if(u<=0&&l>=0&&f<=0)return r=l/(l-f),t.copy(n).addScaledVector(es,r);Uo.subVectors(e,a);let b=es.dot(Uo),c=ts.dot(Uo);if(c>=0&&b<=c)return t.copy(a);let I=b*h-l*c;if(I<=0&&h>=0&&c<=0)return o=h/(h-c),t.copy(n).addScaledVector(ts,o);let v=f*c-b*m;if(v<=0&&m-f>=0&&b-c>=0)return vc.subVectors(a,s),o=(m-f)/(m-f+(b-c)),t.copy(s).addScaledVector(vc,o);let p=1/(v+I+u);return r=I*p,o=u*p,t.copy(n).addScaledVector(es,r).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pi=class{constructor(e=new ve(1/0,1/0,1/0),t=new ve(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Cn):Cn.fromBufferAttribute(a,r),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Ca.subVectors(this.max,Ps),ns.subVectors(e.a,Ps),is.subVectors(e.b,Ps),ss.subVectors(e.c,Ps),oi.subVectors(is,ns),li.subVectors(ss,is),Ci.subVectors(ns,ss);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ci.z,Ci.y,oi.z,0,-oi.x,li.z,0,-li.x,Ci.z,0,-Ci.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ci.y,Ci.x,0];return!Oo(t,ns,is,ss,Ca)||(t=[1,0,0,0,1,0,0,0,1],!Oo(t,ns,is,ss,Ca))?!1:(Ra.crossVectors(oi,li),t=[Ra.x,Ra.y,Ra.z],Oo(t,ns,is,ss,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new ve,new ve,new ve,new ve,new ve,new ve,new ve,new ve],Cn=new ve,Ea=new pi,ns=new ve,is=new ve,ss=new ve,oi=new ve,li=new ve,Ci=new ve,Ps=new ve,Ca=new ve,Ra=new ve,Ri=new ve;function Oo(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ri.fromArray(i,a);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),h=t.dot(Ri),f=n.dot(Ri);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var jn=sd();function sd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,f=0;for(;(h&8388608)===0;)h<<=1,f-=8388608;h&=-8388609,f+=947912704,a[l]=h|f}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function ad(i){Math.abs(i)>65504&&Je("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),jn.floatView[0]=i;let e=jn.uint32View[0],t=e>>23&511;return jn.baseTable[t]+((e&8388607)>>jn.shiftTable[t])}function rd(i){let e=i>>10;return jn.uint32View[0]=jn.mantissaTable[jn.offsetTable[e]+(i&1023)]+jn.exponentTable[e],jn.floatView[0]}var Gs=class{static toHalfFloat(e){return ad(e)}static fromHalfFloat(e){return rd(e)}},Ft=new ve,Ia=new st,od=0,It=class extends zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=da,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),a=yt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Hs=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ws=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},ld=new pi,Ls=new ve,Bo=new ve,On=class{constructor(e=new ve,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ld.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);let t=Ls.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(Bo)),this.expandByPoint(Ls.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cd=0,yn=new mt,Vo=new Sn,as=new ve,cn=new pi,Ds=new pi,Vt=new ve,vt=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qu(e)?Ws:Hs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Qe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ve(-1/0,-1/0,-1/0),new ve(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];cn.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ve,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(cn.min,Ds.min),cn.expandByPoint(Vt),Vt.addVectors(cn.max,Ds.max),cn.expandByPoint(Vt)):(cn.expandByPoint(Ds.min),cn.expandByPoint(Ds.max))}cn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Vt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Vt.fromBufferAttribute(o,h),l&&(as.fromBufferAttribute(e,h),Vt.add(as)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[];for(let d=0;d<n.count;d++)o[d]=new ve,l[d]=new ve;let h=new ve,f=new ve,m=new ve,u=new st,b=new st,c=new st,I=new ve,v=new ve;function p(d,M,R){h.fromBufferAttribute(n,d),f.fromBufferAttribute(n,M),m.fromBufferAttribute(n,R),u.fromBufferAttribute(a,d),b.fromBufferAttribute(a,M),c.fromBufferAttribute(a,R),f.sub(h),m.sub(h),b.sub(u),c.sub(u);let L=1/(b.x*c.y-c.x*b.y);isFinite(L)&&(I.copy(f).multiplyScalar(c.y).addScaledVector(m,-b.y).multiplyScalar(L),v.copy(m).multiplyScalar(b.x).addScaledVector(f,-c.x).multiplyScalar(L),o[d].add(I),o[M].add(I),o[R].add(I),l[d].add(v),l[M].add(v),l[R].add(v))}let V=this.groups;V.length===0&&(V=[{start:0,count:e.count}]);for(let d=0,M=V.length;d<M;++d){let R=V[d],L=R.start,ee=R.count;for(let X=L,z=L+ee;X<z;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let Y=new ve,T=new ve,F=new ve,E=new ve;function _(d){F.fromBufferAttribute(s,d),E.copy(F);let M=o[d];Y.copy(M),Y.sub(F.multiplyScalar(F.dot(M))).normalize(),T.crossVectors(E,M);let L=T.dot(l[d])<0?-1:1;r.setXYZW(d,Y.x,Y.y,Y.z,L)}for(let d=0,M=V.length;d<M;++d){let R=V[d],L=R.start,ee=R.count;for(let X=L,z=L+ee;X<z;X+=3)_(e.getX(X+0)),_(e.getX(X+1)),_(e.getX(X+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,b=n.count;u<b;u++)n.setXYZ(u,0,0,0);let s=new ve,a=new ve,r=new ve,o=new ve,l=new ve,h=new ve,f=new ve,m=new ve;if(e)for(let u=0,b=e.count;u<b;u+=3){let c=e.getX(u+0),I=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(t,c),a.fromBufferAttribute(t,I),r.fromBufferAttribute(t,v),f.subVectors(r,a),m.subVectors(s,a),f.cross(m),o.fromBufferAttribute(n,c),l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,v),o.add(f),l.add(f),h.add(f),n.setXYZ(c,o.x,o.y,o.z),n.setXYZ(I,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let u=0,b=t.count;u<b;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),f.subVectors(r,a),m.subVectors(s,a),f.cross(m),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,m=o.normalized,u=new h.constructor(l.length*f),b=0,c=0;for(let I=0,v=l.length;I<v;I++){o.isInterleavedBufferAttribute?b=l[I]*o.data.stride+o.offset:b=l[I]*f;for(let p=0;p<f;p++)u[c++]=h[b++]}return new It(u,f,m)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let a=this.morphAttributes;for(let o in a){let l=[],h=a[o];for(let f=0,m=h.length;f<m;f++){let u=h[f],b=e(u,n);l.push(b)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let h=r[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let m=0,u=h.length;m<u;m++){let b=h[m];f.push(b.toJSON(e.data))}f.length>0&&(s[l]=f,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let a=e.morphAttributes;for(let h in a){let f=[],m=a[h];for(let u=0,b=m.length;u<b;u++)f.push(m[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let h=0,f=r.length;h<f;h++){let m=r[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=da,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},jt=new ve,Qt=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),a=yt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Os("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Os("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Go=new ve,hd=new ve,ud=new Qe,Rn=class{constructor(e=new ve(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Go.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Go),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ud.getNormalMatrix(e),s=this.coplanarPoint(Go).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dd=0,Ui=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=xs,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ia,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Jn=new ve,Ho=new ve,Pa=new ve,La=new ve,ar=class{constructor(e=new ve,t=new ve(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ho.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),La.copy(this.origin).sub(Ho);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Pa),o=La.dot(this.direction),l=-La.dot(Pa),h=La.lengthSq(),f=Math.abs(1-r*r),m,u,b,c;if(f>0)if(m=r*l-o,u=r*o-l,c=a*f,m>=0)if(u>=-c)if(u<=c){let I=1/f;m*=I,u*=I,b=m*(m+r*u+2*o)+u*(r*m+u+2*l)+h}else u=a,m=Math.max(0,-(r*u+o)),b=-m*m+u*(u+2*l)+h;else u=-a,m=Math.max(0,-(r*u+o)),b=-m*m+u*(u+2*l)+h;else u<=-c?(m=Math.max(0,-(-r*a+o)),u=m>0?-a:Math.min(Math.max(-a,-l),a),b=-m*m+u*(u+2*l)+h):u<=c?(m=0,u=Math.min(Math.max(-a,-l),a),b=u*(u+2*l)+h):(m=Math.max(0,-(r*a+o)),u=m>0?a:Math.min(Math.max(-a,-l),a),b=-m*m+u*(u+2*l)+h);else u=r>0?-a:a,m=Math.max(0,-(r*u+o)),b=-m*m+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ho).addScaledVector(Pa,u),b}intersectSphere(e,t){if(e.radius<0)return null;Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l,h=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,u=this.origin;return h>=0?(n=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(n=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),f>=0?(a=(e.min.y-u.y)*f,r=(e.max.y-u.y)*f):(a=(e.max.y-u.y)*f,r=(e.min.y-u.y)*f),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),m>=0?(o=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,a){let r=this.origin,o=this.direction,l=o.x,h=o.y,f=o.z,m=e.x-r.x,u=e.y-r.y,b=e.z-r.z,c=t.x-r.x,I=t.y-r.y,v=t.z-r.z,p=n.x-r.x,V=n.y-r.y,Y=n.z-r.z,T=Math.abs(l),F=Math.abs(h),E=Math.abs(f),_,d,M,R,L,ee,X,z,x,g,y,P;if(T>=F&&T>=E?(M=l,ee=m,x=c,P=p,l>=0?(_=h,d=f,R=u,L=b,X=I,z=v,g=V,y=Y):(_=f,d=h,R=b,L=u,X=v,z=I,g=Y,y=V)):F>=E?(M=h,ee=u,x=I,P=V,h>=0?(_=f,d=l,R=b,L=m,X=v,z=c,g=Y,y=p):(_=l,d=f,R=m,L=b,X=c,z=v,g=p,y=Y)):(M=f,ee=b,x=v,P=Y,f>=0?(_=l,d=h,R=m,L=u,X=c,z=I,g=p,y=V):(_=h,d=l,R=u,L=m,X=I,z=c,g=V,y=p)),M===0)return null;let N=_/M,q=d/M,W=1/M,C=R-N*ee,O=L-q*ee,Z=X-N*x,S=z-q*x,B=g-N*P,k=y-q*P,D=B*S-k*Z,j=C*k-O*B,ne=Z*O-S*C;if(s){if(D<0||j<0||ne<0)return null}else if((D<0||j<0||ne<0)&&(D>0||j>0||ne>0))return null;let K=D+j+ne;if(K===0)return null;let A=W*(D*ee+j*x+ne*P);return(K>0?A<0:A>0)?null:this.at(A/K,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qs=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xc=new mt,Ii=new ar,Da=new On,yc=new ve,Na=new ve,Ua=new ve,Fa=new ve,Wo=new ve,ka=new ve,_c=new ve,za=new ve,ht=class extends Sn{constructor(e=new vt,t=new qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){ka.set(0,0,0);for(let l=0,h=a.length;l<h;l++){let f=o[l],m=a[l];f!==0&&(Wo.fromBufferAttribute(m,e),r?ka.addScaledVector(Wo,f):ka.addScaledVector(Wo.sub(t),f))}t.add(ka)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(a),Ii.copy(e.ray).recast(e.near),!(Da.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Da,yc)===null||Ii.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(xc.copy(a).invert(),Ii.copy(e.ray).applyMatrix4(xc),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,f=a.attributes.uv1,m=a.attributes.normal,u=a.groups,b=a.drawRange;if(o!==null)if(Array.isArray(r))for(let c=0,I=u.length;c<I;c++){let v=u[c],p=r[v.materialIndex],V=Math.max(v.start,b.start),Y=Math.min(o.count,Math.min(v.start+v.count,b.start+b.count));for(let T=V,F=Y;T<F;T+=3){let E=o.getX(T),_=o.getX(T+1),d=o.getX(T+2);s=Oa(this,p,e,n,h,f,m,E,_,d),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let c=Math.max(0,b.start),I=Math.min(o.count,b.start+b.count);for(let v=c,p=I;v<p;v+=3){let V=o.getX(v),Y=o.getX(v+1),T=o.getX(v+2);s=Oa(this,r,e,n,h,f,m,V,Y,T),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let c=0,I=u.length;c<I;c++){let v=u[c],p=r[v.materialIndex],V=Math.max(v.start,b.start),Y=Math.min(l.count,Math.min(v.start+v.count,b.start+b.count));for(let T=V,F=Y;T<F;T+=3){let E=T,_=T+1,d=T+2;s=Oa(this,p,e,n,h,f,m,E,_,d),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let c=Math.max(0,b.start),I=Math.min(l.count,b.start+b.count);for(let v=c,p=I;v<p;v+=3){let V=v,Y=v+1,T=v+2;s=Oa(this,r,e,n,h,f,m,V,Y,T),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function fd(i,e,t,n,s,a,r,o){let l;if(e.side===en?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===bi,o),l===null)return null;za.copy(o),za.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(za);return h<t.near||h>t.far?null:{distance:h,point:za.clone(),object:i}}function Oa(i,e,t,n,s,a,r,o,l,h){i.getVertexPosition(o,Na),i.getVertexPosition(l,Ua),i.getVertexPosition(h,Fa);let f=fd(i,e,t,n,Na,Ua,Fa,_c);if(f){let m=new ve;hi.getBarycoord(_c,Na,Ua,Fa,m),s&&(f.uv=hi.getInterpolatedAttribute(s,o,l,h,m,new st)),a&&(f.uv1=hi.getInterpolatedAttribute(a,o,l,h,m,new st)),r&&(f.normal=hi.getInterpolatedAttribute(r,o,l,h,m,new ve),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new ve,materialIndex:0};hi.getNormal(Na,Ua,Fa,u.normal),f.face=u,f.barycoord=m}return f}var sn=class extends Xt{constructor(e=null,t=1,n=1,s,a,r,o,l,h=Nt,f=Nt,m,u){super(null,r,o,l,h,f,s,a,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=class extends It{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Pi=new On,pd=new st(.5,.5),Ba=new ve,ki=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,a=new Rn,r=new Rn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],h=a[3],f=a[4],m=a[5],u=a[6],b=a[7],c=a[8],I=a[9],v=a[10],p=a[11],V=a[12],Y=a[13],T=a[14],F=a[15];if(s[0].setComponents(h-r,b-f,p-c,F-V).normalize(),s[1].setComponents(h+r,b+f,p+c,F+V).normalize(),s[2].setComponents(h+o,b+m,p+I,F+Y).normalize(),s[3].setComponents(h-o,b-m,p-I,F-Y).normalize(),n)s[4].setComponents(l,u,v,T).normalize(),s[5].setComponents(h-l,b-u,p-v,F-T).normalize();else if(s[4].setComponents(h-l,b-u,p-v,F-T).normalize(),t===In)s[5].setComponents(h+l,b+u,p+v,F+T).normalize();else if(t===ks)s[5].setComponents(l,u,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);let t=pd.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xs=class extends Xt{constructor(e=[],t=Mi,n,s,a,r,o,l,h,f){super(e,t,n,s,a,r,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Bn=class extends Xt{constructor(e,t,n=Dn,s,a,r,o=Nt,l=Nt,h,f=bn,m=1){if(f!==bn&&f!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,a,r,o,l,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rr=class extends Bn{constructor(e,t=Dn,n=Mi,s,a,r=Nt,o=Nt,l,h=bn){let f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,n,s,a,r,o,l,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ys=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ms=class i extends vt{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],h=[],f=[],m=[],u=0,b=0;c("z","y","x",-1,-1,n,t,e,r,a,0),c("z","y","x",1,-1,n,t,-e,r,a,1),c("x","z","y",1,1,e,n,t,s,r,2),c("x","z","y",1,-1,e,n,-t,s,r,3),c("x","y","z",1,-1,e,t,n,s,a,4),c("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(m,2));function c(I,v,p,V,Y,T,F,E,_,d,M){let R=T/_,L=F/d,ee=T/2,X=F/2,z=E/2,x=_+1,g=d+1,y=0,P=0,N=new ve;for(let q=0;q<g;q++){let W=q*L-X;for(let C=0;C<x;C++){let O=C*R-ee;N[I]=O*V,N[v]=W*Y,N[p]=z,h.push(N.x,N.y,N.z),N[I]=0,N[v]=0,N[p]=E>0?1:-1,f.push(N.x,N.y,N.z),m.push(C/_),m.push(1-q/d),y+=1}}for(let q=0;q<d;q++)for(let W=0;W<_;W++){let C=u+W+x*q,O=u+W+x*(q+1),Z=u+(W+1)+x*(q+1),S=u+(W+1)+x*q;l.push(C,O,S),l.push(O,Z,S),P+=6}o.addGroup(b,P,M),b+=P,u+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function md(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,a=hh(i,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,h;if(n&&(a=_d(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let f=o,m=l;for(let u=t;u<s;u+=t){let b=i[u],c=i[u+1];b<o&&(o=b),c<l&&(l=c),b>f&&(f=b),c>m&&(m=c)}h=Math.max(f-o,m-l),h=h!==0?32767/h:0}return $s(a,r,t,o,l,h,0),r}function hh(i,e,t,n,s){let a;if(s===Pd(i,e,t,n)>0)for(let r=e;r<t;r+=n)a=bc(r/n|0,i[r],i[r+1],a);else for(let r=t-n;r>=e;r-=n)a=bc(r/n|0,i[r],i[r+1],a);return a&&gs(a,a.next)&&(Js(a),a=a.next),a}function zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gs(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $s(i,e,t,n,s,a,r){if(!i)return;!r&&a&&Td(i,n,s,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(a?vd(i,n,s,a):gd(i)){e.push(l.i,i.i,h.i),Js(i),i=h.next,o=h.next;continue}if(i=h,i===o){r?r===1?(i=xd(zi(i),e),$s(i,e,t,n,s,a,2)):r===2&&yd(i,e,t,n,s,a):$s(zi(i),e,t,n,s,a,1);break}}}function gd(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,a=t.x,r=n.x,o=e.y,l=t.y,h=n.y,f=Math.min(s,a,r),m=Math.min(o,l,h),u=Math.max(s,a,r),b=Math.max(o,l,h),c=n.next;for(;c!==e;){if(c.x>=f&&c.x<=u&&c.y>=m&&c.y<=b&&Ns(s,o,a,l,r,h,c.x,c.y)&&Pt(c.prev,c,c.next)>=0)return!1;c=c.next}return!0}function vd(i,e,t,n){let s=i.prev,a=i,r=i.next;if(Pt(s,a,r)>=0)return!1;let o=s.x,l=a.x,h=r.x,f=s.y,m=a.y,u=r.y,b=Math.min(o,l,h),c=Math.min(f,m,u),I=Math.max(o,l,h),v=Math.max(f,m,u),p=Jo(b,c,e,t,n),V=Jo(I,v,e,t,n),Y=i.prevZ,T=i.nextZ;for(;Y&&Y.z>=p&&T&&T.z<=V;){if(Y.x>=b&&Y.x<=I&&Y.y>=c&&Y.y<=v&&Y!==s&&Y!==r&&Ns(o,f,l,m,h,u,Y.x,Y.y)&&Pt(Y.prev,Y,Y.next)>=0||(Y=Y.prevZ,T.x>=b&&T.x<=I&&T.y>=c&&T.y<=v&&T!==s&&T!==r&&Ns(o,f,l,m,h,u,T.x,T.y)&&Pt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;Y&&Y.z>=p;){if(Y.x>=b&&Y.x<=I&&Y.y>=c&&Y.y<=v&&Y!==s&&Y!==r&&Ns(o,f,l,m,h,u,Y.x,Y.y)&&Pt(Y.prev,Y,Y.next)>=0)return!1;Y=Y.prevZ}for(;T&&T.z<=V;){if(T.x>=b&&T.x<=I&&T.y>=c&&T.y<=v&&T!==s&&T!==r&&Ns(o,f,l,m,h,u,T.x,T.y)&&Pt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function xd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!gs(n,s)&&dh(n,t,t.next,s)&&Zs(n,s)&&Zs(s,n)&&(e.push(n.i,t.i,s.i),Js(t),Js(t.next),t=i=s),t=t.next}while(t!==i);return zi(t)}function yd(i,e,t,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Cd(r,o)){let l=fh(r,o);r=zi(r,r.next),l=zi(l,l.next),$s(r,e,t,n,s,a,0),$s(l,e,t,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function _d(i,e,t,n){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*n,l=a<r-1?e[a+1]*n:i.length,h=hh(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Ed(h))}s.sort(bd);for(let a=0;a<s.length;a++)t=Md(s[a],t);return t}function bd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Md(i,e){let t=Sd(i,e);if(!t)return e;let n=fh(t,i);return zi(n,n.next),zi(t,t.next)}function Sd(i,e){let t=e,n=i.x,s=i.y,a=-1/0,r;if(gs(i,t))return t;do{if(gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>a&&(a=m,r=t.x<t.next.x?t:t.next,m===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,h=r.y,f=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&uh(s<h?n:a,s,l,h,s<h?a:n,s,t.x,t.y)){let m=Math.abs(s-t.y)/(n-t.x);Zs(t,i)&&(m<f||m===f&&(t.x>r.x||t.x===r.x&&wd(r,t)))&&(r=t,f=m)}t=t.next}while(t!==o);return r}function wd(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Td(i,e,t,n){let s=i;do s.z===0&&(s.z=Jo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ad(s)}function Ad(i){let e,t=1;do{let n=i,s;i=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let h=0;h<t&&(o++,r=r.nextZ,!!r);h++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=r}a.nextZ=null,t*=2}while(e>1);return i}function Jo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ed(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function uh(i,e,t,n,s,a,r,o){return(s-r)*(e-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(n-o)}function Ns(i,e,t,n,s,a,r,o){return!(i===r&&e===o)&&uh(i,e,t,n,s,a,r,o)}function Cd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Rd(i,e)&&(Zs(i,e)&&Zs(e,i)&&Id(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||gs(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gs(i,e){return i.x===e.x&&i.y===e.y}function dh(i,e,t,n){let s=Ga(Pt(i,e,t)),a=Ga(Pt(i,e,n)),r=Ga(Pt(t,n,i)),o=Ga(Pt(t,n,e));return!!(s!==a&&r!==o||s===0&&Va(i,t,e)||a===0&&Va(i,n,e)||r===0&&Va(t,i,n)||o===0&&Va(t,e,n))}function Va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ga(i){return i>0?1:i<0?-1:0}function Rd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zs(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function Id(i,e){let t=i,n=!1,s=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function fh(i,e){let t=jo(i.i,i.x,i.y),n=jo(e.i,e.x,e.y),s=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function bc(i,e,t,n){let s=jo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pd(i,e,t,n){let s=0;for(let a=e,r=t-n;a<t;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}var Ko=class{static triangulate(e,t,n=2){return md(e,t,n)}},js=class i{static area(e){let t=e.length,n=0;for(let s=t-1,a=0;a<t;s=a++)n+=e[s].x*e[a].y-e[a].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],a=[];Mc(e),Sc(n,e);let r=e.length;t.forEach(Mc);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Sc(n,t[l]);let o=Ko.triangulate(n,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Mc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ks=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,f=l+1,m=e/o,u=t/l,b=[],c=[],I=[],v=[];for(let p=0;p<f;p++){let V=p*u-r;for(let Y=0;Y<h;Y++){let T=Y*m-a;c.push(T,-V,0),I.push(0,0,1),v.push(Y/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let V=0;V<o;V++){let Y=V+h*p,T=V+h*(p+1),F=V+1+h*(p+1),E=V+1+h*p;b.push(Y,T,E),b.push(T,F,E)}this.setIndex(b),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(I,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Gi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(wc(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(wc(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Gi(i[t]);for(let s in n)e[s]=n[s]}return e}function wc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ld(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var ph={clone:Gi,merge:Zt},Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=Ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},or=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var lr=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cr=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hr=class extends gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yo,endingEnd:Yo}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case $o:a=e,o=2*t-n;break;case Zo:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $o:r=e,l=2*n-t;break;case Zo:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,b=this._weightNext,c=(n-t)/(s-t),I=c*c,v=I*c,p=-u*v+2*u*I-u*c,V=(1+u)*v+(-1.5-2*u)*I+(-.5+u)*c+1,Y=(-1-b)*v+(1.5+b)*I+.5*c,T=b*v-b*I;for(let F=0;F!==o;++F)a[F]=p*r[f+F]+V*r[h+F]+Y*r[l+F]+T*r[m+F];return a}},ur=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(n-t)/(s-t),m=1-f;for(let u=0;u!==o;++u)a[u]=r[h+u]*m+r[l+u]*f;return a}},dr=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fr=class extends gi{interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let c=(n-t)/(s-t),I=1-c;for(let v=0;v!==o;++v)a[v]=r[h+v]*I+r[l+v]*c;return a}let u=o*2,b=e-1;for(let c=0;c!==o;++c){let I=r[h+c],v=r[l+c],p=b*u+c*2,V=m[p],Y=m[p+1],T=e*u+c*2,F=f[T],E=f[T+1],_=Fd(n,t,V,F,s);a[c]=mh(_,I,Y,E,v)}return a}};function mh(i,e,t,n,s){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function Ud(i,e,t,n,s){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function Fd(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){let o=mh(a,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ud(a,e,t,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qo(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ur(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break;case Xo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qo(this.settings)&&(Tc(this.settings.inTangents,e),Tc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Xu(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Ke("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(s)l=!0;else{let m=o*n,u=m-n,b=m+n;for(let c=0;c!==n;++c){let I=t[m+c];if(I!==t[u+c]||I!==t[b+c]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let m=o*n,u=r*n;for(let b=0;b!==n;++b)t[u+b]=t[m+b]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,h=0;h!==n;++h)t[l+h]=t[o+h];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=er;var vi=class extends un{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Us;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};pr.prototype.ValueTypeName="color";var mr=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};mr.prototype.ValueTypeName="number";var gr=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let f=h+o;h!==f;h+=4)Mn.slerpFlat(a,0,r,h-o,r,h,l);return a}},Qs=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new gr(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends un{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Us;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};vr.prototype.ValueTypeName="vector";var xr=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return h.push(f,m),this},this.removeHandler=function(f){let m=h.indexOf(f);return m!==-1&&h.splice(m,2),this},this.getHandler=function(f){for(let m=0,u=h.length;m<u;m+=2){let b=h[m],c=h[m+1];if(b.global&&(b.lastIndex=0),b.test(f))return c}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gh=new xr,yr=class{constructor(e){this.manager=e!==void 0?e:gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=new ve,Wa=new Mn,Fn=new ve,ea=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Wa,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ha,Wa,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ci=new ve,Ac=new st,Ec=new st,qt=class extends ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Ac,Ec),t.subVectors(Ec,Ac)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/h,s*=r.width/l,n*=r.height/h}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yi=class extends ea{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _i=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var os=-90,ls=1,_r=class extends Sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(os,ls,e,t);s.layers=this.layers,this.add(s);let a=new qt(os,ls,e,t);a.layers=this.layers,this.add(a);let r=new qt(os,ls,e,t);r.layers=this.layers,this.add(r);let o=new qt(os,ls,e,t);o.layers=this.layers,this.add(o);let l=new qt(os,ls,e,t);l.layers=this.layers,this.add(l);let h=new qt(os,ls,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(let h of t)this.remove(h);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,h,f]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),c=e.xr.enabled;e.xr.enabled=!1;let I=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.generateMipmaps=I,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,u,b),e.xr.enabled=c,n.texture.needsPMREMUpdate=!0}},br=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wl="\\[\\]\\.:\\/",kd=new RegExp("["+wl+"]","g"),Tl="[^"+wl+"]",zd="[^"+wl.replace("\\.","")+"]",Od=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Bd=/(WCOD+)?/.source.replace("WCOD",zd),Vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Hd=new RegExp("^"+Od+Bd+Vd+Gd+"$"),Wd=["material","materials","bones","map"],Qo=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kd,"")}static parseTrackName(e){let t=Hd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Wd.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let r=e[s];if(r===void 0){let h=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Qo;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1);var ta=class extends mi{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var el=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};function Al(i,e,t,n){let s=qd(n);switch(t){case yl:return i*e;case Vi:return i*e/s.components*s.byteLength;case Cr:return i*e/s.components*s.byteLength;case Ti:return i*e*2/s.components*s.byteLength;case Rr:return i*e*2/s.components*s.byteLength;case _l:return i*e*3/s.components*s.byteLength;case $t:return i*e*4/s.components*s.byteLength;case Ir:return i*e*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lr:case Nr:return Math.max(i,16)*Math.max(e,8)/4;case Pr:case Dr:return Math.max(i,8)*Math.max(e,8)/2;case Ur:case Fr:case zr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kr:case ha:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $r:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Kr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case to:case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16;case so:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ua:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qd(i){switch(i){case tn:case ml:return{byteLength:1,components:1};case Si:case gl:case fn:return{byteLength:2,components:1};case Ar:case Er:return{byteLength:2,components:4};case Dn:case Tr:case dn:return{byteLength:4,components:1};case vl:case xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function zh(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Yd(i){let e=new WeakMap;function t(o,l){let h=o.array,f=o.usage,m=h.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,h,f),o.onUploadCallback();let b;if(h instanceof Float32Array)b=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)b=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?b=i.HALF_FLOAT:b=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)b=i.SHORT;else if(h instanceof Uint32Array)b=i.UNSIGNED_INT;else if(h instanceof Int32Array)b=i.INT;else if(h instanceof Int8Array)b=i.BYTE;else if(h instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:b,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,h){let f=l.array,m=l.updateRanges;if(i.bindBuffer(h,o),m.length===0)i.bufferSubData(h,0,f);else{m.sort((b,c)=>b.start-c.start);let u=0;for(let b=1;b<m.length;b++){let c=m[u],I=m[b];I.start<=c.start+c.count+1?c.count=Math.max(c.count,I.start+I.count-c.start):(++u,m[u]=I)}m.length=u+1;for(let b=0,c=m.length;b<c;b++){let I=m[b];i.bufferSubData(h,I.start*f.BYTES_PER_ELEMENT,f,I.start,I.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:a,update:r}}var $d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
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
}`,it={alphahash_fragment:$d,alphahash_pars_fragment:Zd,alphamap_fragment:Jd,alphamap_pars_fragment:jd,alphatest_fragment:Kd,alphatest_pars_fragment:Qd,aomap_fragment:ef,aomap_pars_fragment:tf,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:af,beginnormal_vertex:rf,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:vf,common:xf,cube_uv_reflection_fragment:yf,defaultnormal_vertex:_f,displacementmap_pars_vertex:bf,displacementmap_vertex:Mf,emissivemap_fragment:Sf,emissivemap_pars_fragment:wf,colorspace_fragment:Tf,colorspace_pars_fragment:Af,envmap_fragment:Ef,envmap_common_pars_fragment:Cf,envmap_pars_fragment:Rf,envmap_pars_vertex:If,envmap_physical_pars_fragment:Vf,envmap_vertex:Pf,fog_vertex:Lf,fog_pars_vertex:Df,fog_fragment:Nf,fog_pars_fragment:Uf,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:kf,lights_lambert_fragment:zf,lights_lambert_pars_fragment:Of,lights_pars_begin:Bf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Hf,lights_phong_fragment:Wf,lights_phong_pars_fragment:qf,lights_physical_fragment:Xf,lights_physical_pars_fragment:Yf,lights_fragment_begin:$f,lights_fragment_maps:Zf,lights_fragment_end:Jf,lightprobes_pars_fragment:jf,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:ep,logdepthbuf_vertex:tp,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:ap,metalnessmap_fragment:rp,metalnessmap_pars_fragment:op,morphinstance_vertex:lp,morphcolor_vertex:cp,morphnormal_vertex:hp,morphtarget_pars_vertex:up,morphtarget_vertex:dp,normal_fragment_begin:fp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:vp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:yp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:bp,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:wp,premultiplied_alpha_fragment:Tp,project_vertex:Ap,dithering_fragment:Ep,dithering_pars_fragment:Cp,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Np,skinbase_vertex:Up,skinning_pars_vertex:Fp,skinning_vertex:kp,skinnormal_vertex:zp,specularmap_fragment:Op,specularmap_pars_fragment:Bp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Gp,transmission_fragment:Hp,transmission_pars_fragment:Wp,uv_pars_fragment:qp,uv_pars_vertex:Xp,uv_vertex:Yp,worldpos_vertex:$p,background_vert:Zp,background_frag:Jp,backgroundCube_vert:jp,backgroundCube_frag:Kp,cube_vert:Qp,cube_frag:em,depth_vert:tm,depth_frag:nm,distance_vert:im,distance_frag:sm,equirect_vert:am,equirect_frag:rm,linedashed_vert:om,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:dm,meshmatcap_vert:fm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:vm,meshphong_frag:xm,meshphysical_vert:ym,meshphysical_frag:_m,meshtoon_vert:bm,meshtoon_frag:Mm,points_vert:Sm,points_frag:wm,shadow_vert:Tm,shadow_frag:Am,sprite_vert:Em,sprite_frag:Cm},Ve={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ve},probesMax:{value:new ve},probesResolution:{value:new ve}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Hn={basic:{uniforms:Zt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Zt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Zt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Zt([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Zt([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ct(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Zt([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Zt([Ve.points,Ve.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Zt([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Zt([Ve.common,Ve.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Zt([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Zt([Ve.sprite,Ve.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Zt([Ve.common,Ve.displacementmap,{referencePosition:{value:new ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Zt([Ve.lights,Ve.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Hn.physical={uniforms:Zt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var lo={r:0,b:0,g:0},Rm=new mt,Oh=new Qe;Oh.set(-1,0,0,0,1,0,0,0,1);function Im(i,e,t,n,s,a){let r=new ct(0),o=s===!0?0:1,l,h,f=null,m=0,u=null;function b(V){let Y=V.isScene===!0?V.background:null;if(Y&&Y.isTexture){let T=V.backgroundBlurriness>0;Y=e.get(Y,T)}return Y}function c(V){let Y=!1,T=b(V);T===null?v(r,o):T&&T.isColor&&(v(T,1),Y=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||Y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(V,Y){let T=b(Y);T&&(T.isCubeTexture||T.mapping===sa)?(h===void 0&&(h=new ht(new ms(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Gi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=T,h.material.uniforms.backgroundBlurriness.value=Y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=Y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(Y.backgroundRotation)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Oh),h.material.toneMapped=rt.getTransfer(T.colorSpace)!==pt,(f!==T||m!==T.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,m=T.version,u=i.toneMapping),h.layers.enableAll(),V.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ht(new Ks(2,2),new ut({name:"BackgroundMaterial",uniforms:Gi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=Y.backgroundIntensity,l.material.toneMapped=rt.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||m!==T.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=T,m=T.version,u=i.toneMapping),l.layers.enableAll(),V.unshift(l,l.geometry,l.material,0,0,null))}function v(V,Y){V.getRGB(lo,Sl(i)),t.buffers.color.setClear(lo.r,lo.g,lo.b,Y,a)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(V,Y=1){r.set(V),o=Y,v(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(V){o=V,v(r,o)},render:c,addToRenderList:I,dispose:p}}function Pm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),a=s,r=!1;function o(L,ee,X,z,x){let g=!1,y=m(L,z,X,ee);a!==y&&(a=y,h(a.object)),g=b(L,z,X,x),g&&c(L,z,X,x),x!==null&&e.update(x,i.ELEMENT_ARRAY_BUFFER),(g||r)&&(r=!1,T(L,ee,X,z),x!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(x).buffer))}function l(){return i.createVertexArray()}function h(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function m(L,ee,X,z){let x=z.wireframe===!0,g=n[ee.id];g===void 0&&(g={},n[ee.id]=g);let y=L.isInstancedMesh===!0?L.id:0,P=g[y];P===void 0&&(P={},g[y]=P);let N=P[X.id];N===void 0&&(N={},P[X.id]=N);let q=N[x];return q===void 0&&(q=u(l()),N[x]=q),q}function u(L){let ee=[],X=[],z=[];for(let x=0;x<t;x++)ee[x]=0,X[x]=0,z[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:X,attributeDivisors:z,object:L,attributes:{},index:null}}function b(L,ee,X,z){let x=a.attributes,g=ee.attributes,y=0,P=X.getAttributes();for(let N in P)if(P[N].location>=0){let W=x[N],C=g[N];if(C===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(C=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(C=L.instanceColor)),W===void 0||W.attribute!==C||C&&W.data!==C.data)return!0;y++}return a.attributesNum!==y||a.index!==z}function c(L,ee,X,z){let x={},g=ee.attributes,y=0,P=X.getAttributes();for(let N in P)if(P[N].location>=0){let W=g[N];W===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(W=L.instanceColor));let C={};C.attribute=W,W&&W.data&&(C.data=W.data),x[N]=C,y++}a.attributes=x,a.attributesNum=y,a.index=z}function I(){let L=a.newAttributes;for(let ee=0,X=L.length;ee<X;ee++)L[ee]=0}function v(L){p(L,0)}function p(L,ee){let X=a.newAttributes,z=a.enabledAttributes,x=a.attributeDivisors;X[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),x[L]!==ee&&(i.vertexAttribDivisor(L,ee),x[L]=ee)}function V(){let L=a.newAttributes,ee=a.enabledAttributes;for(let X=0,z=ee.length;X<z;X++)ee[X]!==L[X]&&(i.disableVertexAttribArray(X),ee[X]=0)}function Y(L,ee,X,z,x,g,y){y===!0?i.vertexAttribIPointer(L,ee,X,x,g):i.vertexAttribPointer(L,ee,X,z,x,g)}function T(L,ee,X,z){I();let x=z.attributes,g=X.getAttributes(),y=ee.defaultAttributeValues;for(let P in g){let N=g[P];if(N.location>=0){let q=x[P];if(q===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let W=q.normalized,C=q.itemSize,O=e.get(q);if(O===void 0)continue;let Z=O.buffer,S=O.type,B=O.bytesPerElement,k=S===i.INT||S===i.UNSIGNED_INT||q.gpuType===Tr;if(q.isInterleavedBufferAttribute){let D=q.data,j=D.stride,ne=q.offset;if(D.isInstancedInterleavedBuffer){for(let K=0;K<N.locationSize;K++)p(N.location+K,D.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let K=0;K<N.locationSize;K++)v(N.location+K);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let K=0;K<N.locationSize;K++)Y(N.location+K,C/N.locationSize,S,W,j*B,(ne+C/N.locationSize*K)*B,k)}else{if(q.isInstancedBufferAttribute){for(let D=0;D<N.locationSize;D++)p(N.location+D,q.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let D=0;D<N.locationSize;D++)v(N.location+D);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let D=0;D<N.locationSize;D++)Y(N.location+D,C/N.locationSize,S,W,C*B,C/N.locationSize*D*B,k)}}else if(y!==void 0){let W=y[P];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}V()}function F(){M();for(let L in n){let ee=n[L];for(let X in ee){let z=ee[X];for(let x in z){let g=z[x];for(let y in g)f(g[y].object),delete g[y];delete z[x]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let ee=n[L.id];for(let X in ee){let z=ee[X];for(let x in z){let g=z[x];for(let y in g)f(g[y].object),delete g[y];delete z[x]}}delete n[L.id]}function _(L){for(let ee in n){let X=n[ee];for(let z in X){let x=X[z];if(x[L.id]===void 0)continue;let g=x[L.id];for(let y in g)f(g[y].object),delete g[y];delete x[L.id]}}}function d(L){for(let ee in n){let X=n[ee],z=L.isInstancedMesh===!0?L.id:0,x=X[z];if(x!==void 0){for(let g in x){let y=x[g];for(let P in y)f(y[P].object),delete y[P];delete x[g]}delete X[z],Object.keys(X).length===0&&delete n[ee]}}}function M(){R(),r=!0,a!==s&&(a=s,h(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:R,dispose:F,releaseStatesOfGeometry:E,releaseStatesOfObject:d,releaseStatesOfProgram:_,initAttributes:I,enableAttribute:v,disableUnusedAttributes:V}}function Lm(i,e,t){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let b=0;b<f;b++)u+=h[b];t.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Dm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==$t&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let d=_===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==tn&&_!==dn&&!d&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=l(h);f!==h&&(Je("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let m=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let b=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),c=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),V=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),Y=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:b,maxVertexTextures:c,maxTextureSize:I,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:V,maxVaryings:Y,maxFragmentUniforms:T,maxSamples:F,samples:E}}function Nm(i){let e=this,t=null,n=0,s=!1,a=!1,r=new Rn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let b=m.length!==0||u||n!==0||s;return s=u,n=m.length,b},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,u){t=f(m,u,0)},this.setState=function(m,u,b){let c=m.clippingPlanes,I=m.clipIntersection,v=m.clipShadows,p=i.get(m);if(!s||c===null||c.length===0||a&&!v)a?f(null):h();else{let V=a?0:n,Y=V*4,T=p.clippingState||null;l.value=T,T=f(c,u,Y,b);for(let F=0;F!==Y;++F)T[F]=t[F];p.clippingState=T,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=V}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(m,u,b,c){let I=m!==null?m.length:0,v=null;if(I!==0){if(v=l.value,c!==!0||v===null){let p=b+I*4,V=u.matrixWorldInverse;o.getNormalMatrix(V),(v===null||v.length<p)&&(v=new Float32Array(p));for(let Y=0,T=b;Y!==I;++Y,T+=4)r.copy(m[Y]).applyMatrix4(V,o),r.normal.toArray(v,T),v[T+3]=r.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=I,e.numIntersection=0,v}}var Ss=4,Um=6,Fm=20,km=256,fa=new yi,vh=new ct,El=null,Cl=0,Rl=0,Il=!1,zm=new ve,Hi=new ve,ho=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:r=256,position:o=zm}=a;El=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Cl,Rl),this._renderer.xr.enabled=Il,e.scissorTest=!1,Ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:fn,format:$t,colorSpace:Di,depthBuffer:!1},s=xh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xh(e,t,n);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Om(a)),this._blurMaterial=Vm(a,e,t),this._ggxMaterial=Bm(a,e,t)}return s}_compileMaterial(e){let t=new ht(new vt,e);this._renderer.compile(t,fa)}_sceneToCubeUV(e,t,n,s,a){let l=new qt(90,1,t,n),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,b=m.toneMapping;m.getClearColor(vh),m.toneMapping=Ln,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new ms,new qs({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));let I=this._backgroundBox,v=I.material,p=!1,V=e.background;V?V.isColor&&(v.color.copy(V),e.background=null,p=!0):(v.color.copy(vh),p=!0);for(let Y=0;Y<6;Y++){let T=Y%3;T===0?(l.up.set(0,h[Y],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[Y],a.y,a.z)):T===1?(l.up.set(0,0,h[Y]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[Y],a.z)):(l.up.set(0,h[Y],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[Y]));let F=this._cubeSize;Ms(s,T*F,Y>2?F:0,F,F),m.setRenderTarget(s),p&&m.render(I,l),m.render(e,l)}m.toneMapping=b,m.autoClear=u,e.background=V}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Mi||e.mapping===Bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());let a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;let o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;Ms(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,fa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[n];o.material=r;let l=r.uniforms,h=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),m=Math.sqrt(h*h-f*f),u=h*1.25,b=m*u,{_lodMax:c}=this,I=this._sizeLods[n],v=3*I*(n>c-Ss?n-c+Ss:0),p=4*(this._cubeSize-I);l.envMap.value=e.texture,l.roughness.value=b,l.mipInt.value=c-t,Ms(a,v,p,3*I,2*I),s.setRenderTarget(a),s.render(o,fa),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=c-n,Ms(e,v,p,3*I,2*I),s.setRenderTarget(e),s.render(o,fa)}_blur(e,t,n,s){let a=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,n,r),this._blurPass(a,e,n,n,r)}_blurPass(e,t,n,s,a){let r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let h=o.uniforms;h.envMap.value=e.texture,h.sigma.value=a,h.mipInt.value=this._lodMax-n;let f=this._sizeLods[s],m=3*f*(s>this._lodMax-Ss?s-this._lodMax+Ss:0),u=4*(this._cubeSize-f);Ms(t,m,u,3*f,2*f),r.setRenderTarget(t),r.render(l,fa)}};function Om(i){let e=[],t=[],n=i,s=i-Ss+1+Um;for(let a=0;a<s;a++){let r=Math.pow(2,n);e.push(r);let o=1/(r-2),l=-o,h=1+o,f=[l,l,h,l,h,h,l,l,h,h,l,h],m=6,u=6,b=3,c=new Float32Array(b*u*m),I=new Float32Array(b*u*m);for(let p=0;p<m;p++){let V=p%3*2/3-1,Y=p>2?0:-1,T=[V,Y,0,V+2/3,Y,0,V+2/3,Y+1,0,V,Y,0,V+2/3,Y+1,0,V,Y+1,0];c.set(T,b*u*p);for(let F=0;F<u;F++){let E=f[F*2]*2-1,_=f[F*2+1]*2-1;p===0?Hi.set(1,_,E):p===1?Hi.set(-E,1,-_):p===2?Hi.set(-E,_,1):p===3?Hi.set(-1,_,-E):p===4?Hi.set(-E,-1,_):Hi.set(E,_,-1),Hi.toArray(I,(p*u+F)*b)}}let v=new vt;v.setAttribute("position",new It(c,b)),v.setAttribute("outputDirection",new It(I,b)),t.push(new ht(v,null)),n>Ss&&n--}return{lodMeshes:t,sizeLods:e}}function xh(i,e,t){let n=new Yt(i,e,t);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ms(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bm(i,e,t){return new ut({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:km,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:po(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Vm(i,e,t){return new ut({name:"SphericalGaussianBlur",defines:{SAMPLES:Fm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:po(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function yh(){return new ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:po(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function _h(){return new ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function po(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var uo=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),a=new ut({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Vn});a.uniforms.tEquirect.value=t;let r=new ht(s,a),o=t.minFilter;return t.minFilter===wn&&(t.minFilter=_t),new _r(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}};function Gm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,b=!1){return u==null?null:b?r(u):a(u)}function a(u){if(u&&u.isTexture){let b=u.mapping;if(b===Mr||b===Sr)if(e.has(u)){let c=e.get(u).texture;return o(c,u.mapping)}else{let c=u.image;if(c&&c.height>0){let I=new uo(c.height);return I.fromEquirectangularTexture(i,u),e.set(u,I),u.addEventListener("dispose",h),o(I.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){let b=u.mapping,c=b===Mr||b===Sr,I=b===Mi||b===Bi;if(c||I){let v=t.get(u),p=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new ho(i)),v=c?n.fromEquirectangular(u,v):n.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),v.texture;if(v!==void 0)return v.texture;{let V=u.image;return c&&V&&V.height>0||I&&V&&l(V)?(n===null&&(n=new ho(i)),v=c?n.fromEquirectangular(u):n.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),u.addEventListener("dispose",f),v.texture):null}}}return u}function o(u,b){return b===Mr?u.mapping=Mi:b===Sr&&(u.mapping=Bi),u}function l(u){let b=0,c=6;for(let I=0;I<c;I++)u[I]!==void 0&&b++;return b===c}function h(u){let b=u.target;b.removeEventListener("dispose",h);let c=e.get(b);c!==void 0&&(e.delete(b),c.dispose())}function f(u){let b=u.target;b.removeEventListener("dispose",f);let c=t.get(b);c!==void 0&&(t.delete(b),c.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Hm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Li("WebGLRenderer: "+n+" extension not supported."),s}}}function Wm(i,e,t,n){let s={},a=new WeakMap;function r(m){let u=m.target;u.index!==null&&e.remove(u.index);for(let c in u.attributes)e.remove(u.attributes[c]);u.removeEventListener("dispose",r),delete s[u.id];let b=a.get(u);b&&(e.remove(b),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(m,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(m){let u=m.attributes;for(let b in u)e.update(u[b],i.ARRAY_BUFFER)}function h(m){let u=[],b=m.index,c=m.attributes.position,I=0;if(c===void 0)return;if(b!==null){let V=b.array;I=b.version;for(let Y=0,T=V.length;Y<T;Y+=3){let F=V[Y+0],E=V[Y+1],_=V[Y+2];u.push(F,E,E,_,_,F)}}else{let V=c.array;I=c.version;for(let Y=0,T=V.length/3-1;Y<T;Y+=3){let F=Y+0,E=Y+1,_=Y+2;u.push(F,E,E,_,_,F)}}let v=new(c.count>=65535?Ws:Hs)(u,1);v.version=I;let p=a.get(m);p&&e.remove(p),a.set(m,v)}function f(m){let u=a.get(m);if(u){let b=m.index;b!==null&&u.version<b.version&&h(m)}else h(m);return a.get(m)}return{get:o,update:l,getWireframeAttribute:f}}function qm(i,e,t){let n;function s(m){n=m}let a,r;function o(m){a=m.type,r=m.bytesPerElement}function l(m,u){i.drawElements(n,u,a,m*r),t.update(u,n,1)}function h(m,u,b){b!==0&&(i.drawElementsInstanced(n,u,a,m*r,b),t.update(u,n,b))}function f(m,u,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,m,0,b);let I=0;for(let v=0;v<b;v++)I+=u[v];t.update(I,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function Xm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:Ke("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ym(i,e,t){let n=new WeakMap,s=new dt;function a(r,o,l){let h=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==m){let M=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let b=o.morphAttributes.position!==void 0,c=o.morphAttributes.normal!==void 0,I=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],V=o.morphAttributes.color||[],Y=0;b===!0&&(Y=1),c===!0&&(Y=2),I===!0&&(Y=3);let T=o.attributes.position.count*Y,F=1;T>e.maxTextureSize&&(F=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let E=new Float32Array(T*F*4*m),_=new Bs(E,T,F,m);_.type=dn,_.needsUpdate=!0;let d=Y*4;for(let R=0;R<m;R++){let L=v[R],ee=p[R],X=V[R],z=T*F*4*R;for(let x=0;x<L.count;x++){let g=x*d;b===!0&&(s.fromBufferAttribute(L,x),E[z+g+0]=s.x,E[z+g+1]=s.y,E[z+g+2]=s.z,E[z+g+3]=0),c===!0&&(s.fromBufferAttribute(ee,x),E[z+g+4]=s.x,E[z+g+5]=s.y,E[z+g+6]=s.z,E[z+g+7]=0),I===!0&&(s.fromBufferAttribute(X,x),E[z+g+8]=s.x,E[z+g+9]=s.y,E[z+g+10]=s.z,E[z+g+11]=X.itemSize===4?s.w:1)}}u={count:m,texture:_,size:new st(T,F)},n.set(o,u),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let b=0;for(let I=0;I<h.length;I++)b+=h[I];let c=o.morphTargetsRelative?1:1-b;l.getUniforms().setValue(i,"morphTargetBaseInfluence",c),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function $m(i,e,t,n,s){let a=new WeakMap;function r(h){let f=s.render.frame,m=h.geometry,u=e.get(h,m);if(a.get(u)!==f&&(e.update(u),a.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),a.set(h,f))),h.isSkinnedMesh){let b=h.skeleton;a.get(b)!==f&&(b.update(),a.set(b,f))}return u}function o(){a=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:o}}var Zm={[ol]:"LINEAR_TONE_MAPPING",[ll]:"REINHARD_TONE_MAPPING",[cl]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[dl]:"AGX_TONE_MAPPING",[fl]:"NEUTRAL_TONE_MAPPING",[ul]:"CUSTOM_TONE_MAPPING"};function Jm(i,e,t,n,s,a){let r=new Yt(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=new vt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let f=new or({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ht(h,f),u=new yi(-1,1,1,-1,0,1),b=null,c=null,I=!1,v,p=null,V=[],Y=!1;this.setSize=function(T,F){r.setSize(T,F),o!==null&&o.setSize(T,F),l!==null&&l.setSize(T,F);for(let E=0;E<V.length;E++){let _=V[E];_.setSize&&_.setSize(T,F)}},this.setEffects=function(T){V=T,Y=V.length>0&&V[0].isRenderPass===!0;let F=r.width,E=r.height;V.length>0&&o===null&&(o=new Yt(F,E,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new Yt(F,E,{type:fn,depthBuffer:!1,stencilBuffer:!1}));for(let _=0;_<V.length;_++){let d=V[_];d.setSize&&d.setSize(F,E)}},this.begin=function(T,F){if(I||T.toneMapping===Ln&&V.length===0)return!1;if(p=F,F!==null){let E=F.width,_=F.height;(r.width!==E||r.height!==_)&&this.setSize(E,_)}return Y===!1&&T.setRenderTarget(r),v=T.toneMapping,T.toneMapping=Ln,!0},this.hasRenderPass=function(){return Y},this.end=function(T,F){T.toneMapping=v,I=!0;let E=r,_=o;for(let d=0;d<V.length;d++){let M=V[d];M.enabled!==!1&&(M.render(T,_,E,F),M.needsSwap!==!1&&(E=_,_=_===o?l:o))}if(b!==T.outputColorSpace||c!==T.toneMapping){b=T.outputColorSpace,c=T.toneMapping,f.defines={},rt.getTransfer(b)===pt&&(f.defines.SRGB_TRANSFER="");let d=Zm[c];d&&(f.defines[d]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,T.setRenderTarget(p),T.render(m,u),p=null,I=!1},this.isCompositing=function(){return I},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Bh=new Xt,Dl=new Bn(1,1),Vh=new Bs,Gh=new sr,Hh=new Xs,bh=[],Mh=[],Sh=new Float32Array(16),wh=new Float32Array(9),Th=new Float32Array(4);function Ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=bh[s];if(a===void 0&&(a=new Float32Array(s),bh[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mo(i,e){let t=Mh[e];t===void 0&&(t=new Int32Array(e),Mh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function t0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Th.set(n),i.uniformMatrix2fv(this.addr,!1,Th),Bt(t,n)}}function n0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;wh.set(n),i.uniformMatrix3fv(this.addr,!1,wh),Bt(t,n)}}function i0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Sh.set(n),i.uniformMatrix4fv(this.addr,!1,Sh),Bt(t,n)}}function s0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function l0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function h0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function u0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function d0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Dl.compareFunction=t.isReversedDepthBuffer()?oo:bs,a=Dl):a=Bh,t.setTexture2D(e||a,s)}function f0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gh,s)}function p0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hh,s)}function m0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vh,s)}function g0(i){switch(i){case 5126:return jm;case 35664:return Km;case 35665:return Qm;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return a0;case 35668:case 35672:return r0;case 35669:case 35673:return o0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}function v0(i,e){i.uniform1fv(this.addr,e)}function x0(i,e){let t=Ts(e,this.size,2);i.uniform2fv(this.addr,t)}function y0(i,e){let t=Ts(e,this.size,3);i.uniform3fv(this.addr,t)}function _0(i,e){let t=Ts(e,this.size,4);i.uniform4fv(this.addr,t)}function b0(i,e){let t=Ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M0(i,e){let t=Ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S0(i,e){let t=Ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w0(i,e){i.uniform1iv(this.addr,e)}function T0(i,e){i.uniform2iv(this.addr,e)}function A0(i,e){i.uniform3iv(this.addr,e)}function E0(i,e){i.uniform4iv(this.addr,e)}function C0(i,e){i.uniform1uiv(this.addr,e)}function R0(i,e){i.uniform2uiv(this.addr,e)}function I0(i,e){i.uniform3uiv(this.addr,e)}function P0(i,e){i.uniform4uiv(this.addr,e)}function L0(i,e,t){let n=this.cache,s=e.length,a=mo(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Dl:r=Bh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function D0(i,e,t){let n=this.cache,s=e.length,a=mo(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Gh,a[r])}function N0(i,e,t){let n=this.cache,s=e.length,a=mo(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Hh,a[r])}function U0(i,e,t){let n=this.cache,s=e.length,a=mo(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),Bt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Vh,a[r])}function F0(i){switch(i){case 5126:return v0;case 35664:return x0;case 35665:return y0;case 35666:return _0;case 35674:return b0;case 35675:return M0;case 35676:return S0;case 5124:case 35670:return w0;case 35667:case 35671:return T0;case 35668:case 35672:return A0;case 35669:case 35673:return E0;case 5125:return C0;case 36294:return R0;case 36295:return I0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return U0}}var Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g0(t.type)}},Ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F0(t.type)}},Fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Ah(i,e){i.seq.push(e),i.map[e.id]=e}function k0(i,e,t){let n=i.name,s=n.length;for(Pl.lastIndex=0;;){let a=Pl.exec(n),r=Pl.lastIndex,o=a[1],l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===s){Ah(t,h===void 0?new Nl(o,i,e):new Ul(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Fl(o),Ah(t,m)),t=m}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);k0(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Eh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var z0=37297,O0=0;function B0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var Ch=new Qe;function V0(i){rt._getMatrix(Ch,rt.workingColorSpace,i);let e=`mat3( ${Ch.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+B0(i.getShaderSource(e),o)}else return a}function G0(i,e){let t=V0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var H0={[ol]:"Linear",[ll]:"Reinhard",[cl]:"Cineon",[hl]:"ACESFilmic",[dl]:"AgX",[fl]:"Neutral",[ul]:"Custom"};function W0(i,e){let t=H0[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var co=new ve;function q0(){rt.getLuminanceCoefficients(co);let i=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function Y0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function ma(i){return i!==""}function Ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ph(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(Z0,j0)}var J0=new Map;function j0(i,e){let t=it[e];if(t===void 0){let n=J0.get(e);if(n!==void 0)t=it[n],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return kl(t)}var K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(K0,Q0)}function Q0(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var eg={[na]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function tg(i){return eg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ng={[Mi]:"ENVMAP_TYPE_CUBE",[Bi]:"ENVMAP_TYPE_CUBE",[sa]:"ENVMAP_TYPE_CUBE_UV"};function ig(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":ng[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var sg={[Bi]:"ENVMAP_MODE_REFRACTION"};function ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rg={[rl]:"ENVMAP_BLENDING_MULTIPLY",[Yc]:"ENVMAP_BLENDING_MIX",[$c]:"ENVMAP_BLENDING_ADD"};function og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rg[i.combine]||"ENVMAP_BLENDING_NONE"}function lg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cg(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=tg(t),h=ig(t),f=ag(t),m=og(t),u=lg(t),b=X0(t),c=Y0(a),I=s.createProgram(),v,p,V=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ma).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ma).join(`
`),p.length>0&&(p+=`
`)):(v=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),p=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?it.tonemapping_pars_fragment:"",t.toneMapping!==Ln?W0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,G0("linearToOutputTexel",t.outputColorSpace),q0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),r=kl(r),r=Ih(r,t),r=Ph(r,t),o=kl(o),o=Ih(o,t),o=Ph(o,t),r=Lh(r),o=Lh(o),t.isRawShaderMaterial!==!0&&(V=`#version 300 es
`,v=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Lt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let Y=V+v+r,T=V+p+o,F=Eh(s,s.VERTEX_SHADER,Y),E=Eh(s,s.FRAGMENT_SHADER,T);s.attachShader(I,F),s.attachShader(I,E),t.index0AttributeName!==void 0?s.bindAttribLocation(I,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(I,0,"position"),s.linkProgram(I);function _(L){if(i.debug.checkShaderErrors){let ee=s.getProgramInfoLog(I)||"",X=s.getShaderInfoLog(F)||"",z=s.getShaderInfoLog(E)||"",x=ee.trim(),g=X.trim(),y=z.trim(),P=!0,N=!0;if(s.getProgramParameter(I,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,I,F,E);else{let q=Rh(s,F,"vertex"),W=Rh(s,E,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(I,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+x+`
`+q+`
`+W)}else x!==""?Je("WebGLProgram: Program Info Log:",x):(g===""||y==="")&&(N=!1);N&&(L.diagnostics={runnable:P,programLog:x,vertexShader:{log:g,prefix:v},fragmentShader:{log:y,prefix:p}})}s.deleteShader(F),s.deleteShader(E),d=new ws(s,I),M=$0(s,I)}let d;this.getUniforms=function(){return d===void 0&&_(this),d};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(I,z0)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(I),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O0++,this.cacheKey=e,this.usedTimes=1,this.program=I,this.vertexShader=F,this.fragmentShader=E,this}var hg=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ol(e),t.set(e,n)),n}},Ol=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function ug(i){return i===Ti||i===ha||i===ua}function dg(i,e,t,n,s,a){let r=new Vs,o=new zl,l=new Set,h=[],f=new Map,m=n.logarithmicDepthBuffer,u=n.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(d){return l.add(d),d===0?"uv":`uv${d}`}function I(d,M,R,L,ee,X){let z=L.fog,x=ee.geometry,g=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?L.environment:null,y=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,P=e.get(d.envMap||g,y),N=P&&P.mapping===sa?P.image.height:null,q=b[d.type];d.precision!==null&&(u=n.getMaxPrecision(d.precision),u!==d.precision&&Je("WebGLProgram.getParameters:",d.precision,"not supported, using",u,"instead."));let W=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,C=W!==void 0?W.length:0,O=0;x.morphAttributes.position!==void 0&&(O=1),x.morphAttributes.normal!==void 0&&(O=2),x.morphAttributes.color!==void 0&&(O=3);let Z,S,B,k;if(q){let Ze=Hn[q];Z=Ze.vertexShader,S=Ze.fragmentShader}else{Z=d.vertexShader,S=d.fragmentShader;let Ze=o.getVertexShaderStage(d),tt=o.getFragmentShaderStage(d);o.update(d,Ze,tt),B=Ze.id,k=tt.id}let D=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),ne=ee.isInstancedMesh===!0,K=ee.isBatchedMesh===!0,A=!!d.map,U=!!d.matcap,$=!!P,Q=!!d.aoMap,oe=!!d.lightMap,ie=!!d.bumpMap&&d.wireframe===!1,re=!!d.normalMap,he=!!d.displacementMap,ce=!!d.emissiveMap,Me=!!d.metalnessMap,pe=!!d.roughnessMap,se=d.anisotropy>0,Ie=d.clearcoat>0,Ue=d.dispersion>0,G=d.retroreflectivity>0,w=d.iridescence>0,le=d.sheen>0,fe=d.transmission>0,de=se&&!!d.anisotropyMap,Ce=Ie&&!!d.clearcoatMap,Pe=Ie&&!!d.clearcoatNormalMap,be=Ie&&!!d.clearcoatRoughnessMap,Ae=w&&!!d.iridescenceMap,J=w&&!!d.iridescenceThicknessMap,me=le&&!!d.sheenColorMap,ge=le&&!!d.sheenRoughnessMap,Ee=!!d.specularMap,Le=!!d.specularColorMap,De=!!d.specularIntensityMap,ke=fe&&!!d.transmissionMap,ae=fe&&!!d.thicknessMap,Se=!!d.gradientMap,_e=!!d.alphaMap,Ne=d.alphaTest>0,Fe=!!d.alphaHash,Re=!!d.extensions,ze=Ln;d.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ze=i.toneMapping);let Oe={shaderID:q,shaderType:d.type,shaderName:d.name,vertexShader:Z,fragmentShader:S,defines:d.defines,customVertexShaderID:B,customFragmentShaderID:k,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:u,batching:K,batchingColor:K&&ee._colorsTexture!==null,instancing:ne,instancingColor:ne&&ee.instanceColor!==null,instancingMorph:ne&&ee.morphTexture!==null,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:A,matcap:U,envMap:$,envMapMode:$&&P.mapping,envMapCubeUVHeight:N,aoMap:Q,lightMap:oe,bumpMap:ie,normalMap:re,displacementMap:he,emissiveMap:ce,normalMapObjectSpace:re&&d.normalMapType===jc,normalMapTangentSpace:re&&d.normalMapType===bl,packedNormalMap:re&&d.normalMapType===bl&&ug(d.normalMap.format),metalnessMap:Me,roughnessMap:pe,anisotropy:se,anisotropyMap:de,clearcoat:Ie,clearcoatMap:Ce,clearcoatNormalMap:Pe,clearcoatRoughnessMap:be,dispersion:Ue,retroreflection:G,iridescence:w,iridescenceMap:Ae,iridescenceThicknessMap:J,sheen:le,sheenColorMap:me,sheenRoughnessMap:ge,specularMap:Ee,specularColorMap:Le,specularIntensityMap:De,transmission:fe,transmissionMap:ke,thicknessMap:ae,gradientMap:Se,opaque:d.transparent===!1&&d.blending===xs&&d.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ne,alphaHash:Fe,combine:d.combine,mapUv:A&&c(d.map.channel),aoMapUv:Q&&c(d.aoMap.channel),lightMapUv:oe&&c(d.lightMap.channel),bumpMapUv:ie&&c(d.bumpMap.channel),normalMapUv:re&&c(d.normalMap.channel),displacementMapUv:he&&c(d.displacementMap.channel),emissiveMapUv:ce&&c(d.emissiveMap.channel),metalnessMapUv:Me&&c(d.metalnessMap.channel),roughnessMapUv:pe&&c(d.roughnessMap.channel),anisotropyMapUv:de&&c(d.anisotropyMap.channel),clearcoatMapUv:Ce&&c(d.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&c(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&c(d.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&c(d.iridescenceMap.channel),iridescenceThicknessMapUv:J&&c(d.iridescenceThicknessMap.channel),sheenColorMapUv:me&&c(d.sheenColorMap.channel),sheenRoughnessMapUv:ge&&c(d.sheenRoughnessMap.channel),specularMapUv:Ee&&c(d.specularMap.channel),specularColorMapUv:Le&&c(d.specularColorMap.channel),specularIntensityMapUv:De&&c(d.specularIntensityMap.channel),transmissionMapUv:ke&&c(d.transmissionMap.channel),thicknessMapUv:ae&&c(d.thicknessMap.channel),alphaMapUv:_e&&c(d.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(re||se),vertexNormals:!!x.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!x.attributes.uv&&(A||_e),fog:!!z,useFog:d.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||x.attributes.normal===void 0&&re===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:j,skinning:ee.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:O,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:A&&d.map.isVideoTexture===!0&&rt.getTransfer(d.map.colorSpace)===pt,decodeVideoTextureEmissive:ce&&d.emissiveMap.isVideoTexture===!0&&rt.getTransfer(d.emissiveMap.colorSpace)===pt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Rt,flipSided:d.side===en,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Re&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&d.extensions.multiDraw===!0||K)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function v(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let R in d.defines)M.push(R),M.push(d.defines[R]);return d.isRawShaderMaterial===!1&&(p(M,d),V(M,d),M.push(i.outputColorSpace)),M.push(d.customProgramCacheKey),M.join()}function p(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapCubeUVHeight),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.morphAttributeCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbes),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function V(d,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),d.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),d.push(r.mask)}function Y(d){let M=b[d.type],R;if(M){let L=Hn[M];R=ph.clone(L.uniforms)}else R=d.uniforms;return R}function T(d,M){let R=f.get(M);return R!==void 0?++R.usedTimes:(R=new cg(i,M,d,s),h.push(R),f.set(M,R)),R}function F(d){if(--d.usedTimes===0){let M=h.indexOf(d);h[M]=h[h.length-1],h.pop(),f.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function _(){o.dispose()}return{getParameters:I,getProgramCacheKey:v,getUniforms:Y,acquireProgram:T,releaseProgram:F,releaseShaderCache:E,programs:h,dispose:_}}function fg(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uh(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(u){let b=0;return u.isInstancedMesh&&(b+=2),u.isSkinnedMesh&&(b+=1),b}function o(u,b,c,I,v,p){let V=i[e];return V===void 0?(V={id:u.id,object:u,geometry:b,material:c,materialVariant:r(u),groupOrder:I,renderOrder:u.renderOrder,z:v,group:p},i[e]=V):(V.id=u.id,V.object=u,V.geometry=b,V.material=c,V.materialVariant=r(u),V.groupOrder=I,V.renderOrder=u.renderOrder,V.z=v,V.group=p),e++,V}function l(u,b,c,I,v,p,V){V.reversedDepth===!0&&(v=-v);let Y=o(u,b,c,I,v,p);c.transmission>0?n.push(Y):c.transparent===!0?s.push(Y):t.push(Y)}function h(u,b,c,I,v,p){let V=o(u,b,c,I,v,p);c.transmission>0?n.unshift(V):c.transparent===!0?s.unshift(V):t.unshift(V)}function f(u,b){t.length>1&&t.sort(u||pg),n.length>1&&n.sort(b||Nh),s.length>1&&s.sort(b||Nh)}function m(){for(let u=e,b=i.length;u<b;u++){let c=i[u];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:h,finish:m,sort:f}}function mg(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new Uh,i.set(n,[r])):s>=a.length?(r=new Uh,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ve,color:new ct};break;case"SpotLight":t={position:new ve,direction:new ve,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ve,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ve,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new ve,halfWidth:new ve,halfHeight:new ve};break}return i[e.id]=t,t}}}function vg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xg=0;function yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){let e=new gg,t=vg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new ve);let s=new ve,a=new mt,r=new mt;function o(h){let f=0,m=0,u=0;for(let ee=0;ee<9;ee++)n.probe[ee].set(0,0,0);let b=0,c=0,I=0,v=0,p=0,V=0,Y=0,T=0,F=0,E=0,_=0,d=0,M=0,R=0;h.sort(yg);for(let ee=0,X=h.length;ee<X;ee++){let z=h[ee],x=z.color,g=z.intensity,y=z.distance,P=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ti?P=z.shadow.map.texture:P=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=x.r*g,m+=x.g*g,u+=x.b*g;else if(z.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(z.sh.coefficients[N],g);R++}else if(z.isSunLight){let N=e.get(z);if(N.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let q=z.shadow,W=t.get(z);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[c]=W,n.sunShadowMap[c]=P;let C=q.getViewportCount();for(let O=0;O<C;O++)n.sunShadowMatrix[I+O]=q.getMatrix(O),n.sunShadowCascade[I+O]=q._cascadeData[O];I+=C,c++}n.sun[b]=N,b++}else if(z.isDirectionalLight){let N=e.get(z);if(N.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let q=z.shadow,W=t.get(z);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,n.directionalShadow[v]=W,n.directionalShadowMap[v]=P,n.directionalShadowMatrix[v]=z.shadow.matrix,F++}n.directional[v]=N,v++}else if(z.isSpotLight){let N=e.get(z);N.position.setFromMatrixPosition(z.matrixWorld),N.color.copy(x).multiplyScalar(g),N.distance=y,N.coneCos=Math.cos(z.angle),N.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),N.decay=z.decay,n.spot[V]=N;let q=z.shadow;if(z.map&&(n.spotLightMap[d]=z.map,d++,q.updateMatrices(z),z.castShadow&&M++),n.spotLightMatrix[V]=q.matrix,z.castShadow){let W=t.get(z);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,n.spotShadow[V]=W,n.spotShadowMap[V]=P,_++}V++}else if(z.isRectAreaLight){let N=e.get(z);N.color.copy(x).multiplyScalar(g),N.halfWidth.set(z.width*.5,0,0),N.halfHeight.set(0,z.height*.5,0),n.rectArea[Y]=N,Y++}else if(z.isPointLight){let N=e.get(z);if(N.color.copy(z.color).multiplyScalar(z.intensity),N.distance=z.distance,N.decay=z.decay,z.castShadow){let q=z.shadow,W=t.get(z);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=z.shadow.matrix,E++}n.point[p]=N,p++}else if(z.isHemisphereLight){let N=e.get(z);N.skyColor.copy(z.color).multiplyScalar(g),N.groundColor.copy(z.groundColor).multiplyScalar(g),n.hemi[T]=N,T++}}Y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=u;let L=n.hash;(L.sunLength!==b||L.directionalLength!==v||L.pointLength!==p||L.spotLength!==V||L.rectAreaLength!==Y||L.hemiLength!==T||L.numSunShadows!==c||L.numDirectionalShadows!==F||L.numPointShadows!==E||L.numSpotShadows!==_||L.numSpotMaps!==d||L.numLightProbes!==R)&&(n.sun.length=b,n.directional.length=v,n.spot.length=V,n.rectArea.length=Y,n.point.length=p,n.hemi.length=T,n.sunShadow.length=c,n.sunShadowMap.length=c,n.sunShadowMatrix.length=I,n.sunShadowCascade.length=I,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+d-M,n.spotLightMap.length=d,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=R,L.sunLength=b,L.directionalLength=v,L.pointLength=p,L.spotLength=V,L.rectAreaLength=Y,L.hemiLength=T,L.numSunShadows=c,L.numDirectionalShadows=F,L.numPointShadows=E,L.numSpotShadows=_,L.numSpotMaps=d,L.numLightProbes=R,n.version=xg++)}function l(h,f){let m=0,u=0,b=0,c=0,I=0,v=0,p=f.matrixWorldInverse;for(let V=0,Y=h.length;V<Y;V++){let T=h[V];if(T.isSunLight){let F=n.sun[m];F.direction.setFromMatrixPosition(T.matrixWorld),F.direction.transformDirection(p),m++}else if(T.isDirectionalLight){let F=n.directional[u];F.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(p),u++}else if(T.isSpotLight){let F=n.spot[c];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(p),F.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(p),c++}else if(T.isRectAreaLight){let F=n.rectArea[I];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(p),r.identity(),a.copy(T.matrixWorld),a.premultiply(p),r.extractRotation(a),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),F.halfWidth.applyMatrix4(r),F.halfHeight.applyMatrix4(r),I++}else if(T.isPointLight){let F=n.point[b];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(p),b++}else if(T.isHemisphereLight){let F=n.hemi[v];F.direction.setFromMatrixPosition(T.matrixWorld),F.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Fh(i){let e=new _g(i),t=[],n=[],s=[];function a(u){m.camera=u,t.length=0,n.length=0,s.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function l(u){s.push(u)}function h(){e.setup(t)}function f(u){e.setupView(t,u)}let m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:h,setupLightsView:f,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function bg(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Fh(i),e.set(s,[o])):a>=r.length?(o=new Fh(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mg=`void main() {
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
}`,wg=[new ve(1,0,0),new ve(-1,0,0),new ve(0,1,0),new ve(0,-1,0),new ve(0,0,1),new ve(0,0,-1)],Tg=[new ve(0,-1,0),new ve(0,-1,0),new ve(0,0,1),new ve(0,0,-1),new ve(0,-1,0),new ve(0,-1,0)],kh=new mt,pa=new ve,Ll=new ve;function Ag(i,e,t){let n=new ki,s=new st,a=new st,r=new dt,o=new lr,l=new cr,h={},f=t.maxTextureSize,m={[bi]:en,[en]:bi,[Rt]:Rt},u=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),b=u.clone();b.defines.HORIZONTAL_PASS=1;let c=new vt;c.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new ht(c,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let p=this.type;this.render=function(E,_,d){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===Ic&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let M=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(Vn),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let X=p!==this.type;X&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(x=>x.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,x=E.length;z<x;z++){let g=E[z],y=g.shadow;if(y===void 0){Je("WebGLShadowMap:",g,"has no shadow.");continue}if(y.autoUpdate===!1&&y.needsUpdate===!1)continue;s.copy(y.mapSize);let P=y.getFrameExtents();s.multiply(P),a.copy(y.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/P.x),s.x=a.x*P.x,y.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/P.y),s.y=a.y*P.y,y.mapSize.y=a.y));let N=i.state.buffers.depth.getReversed();if(y.camera._reversedDepth=N,y.map===null||X===!0){if(y.map!==null&&(y.map.depthTexture!==null&&(y.map.depthTexture.dispose(),y.map.depthTexture=null),y.map.dispose()),this.type===vs){if(g.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}y.map=new Yt(s.x,s.y,{format:Ti,type:fn,minFilter:_t,magFilter:_t,generateMipmaps:!1}),y.map.texture.name=g.name+".shadowMap",y.map.depthTexture=new Bn(s.x,s.y,dn),y.map.depthTexture.name=g.name+".shadowMapDepth",y.map.depthTexture.format=bn,y.map.depthTexture.compareFunction=null,y.map.depthTexture.minFilter=Nt,y.map.depthTexture.magFilter=Nt}else g.isPointLight?(y.map=new uo(s.x),y.map.depthTexture=new rr(s.x,Dn)):(y.map=new Yt(s.x,s.y),y.map.depthTexture=new Bn(s.x,s.y,Dn)),y.map.depthTexture.name=g.name+".shadowMap",y.map.depthTexture.format=bn,this.type===na?(y.map.depthTexture.compareFunction=N?oo:bs,y.map.depthTexture.minFilter=_t,y.map.depthTexture.magFilter=_t):(y.map.depthTexture.compareFunction=null,y.map.depthTexture.minFilter=Nt,y.map.depthTexture.magFilter=Nt);y.camera.updateProjectionMatrix()}y.map.isWebGLCubeRenderTarget!==!0&&(y.map.width!==s.x||y.map.height!==s.y)&&y.map.setSize(s.x,s.y);let q=y.map.isWebGLCubeRenderTarget?6:y.getViewportCount();g.isPointLight!==!0&&y.updateMatrices(g,d);for(let W=0;W<q;W++){let C=y.getCamera(W);if(g.isPointLight){let O=y.camera,Z=y.matrix,S=g.distance||O.far;S!==O.far&&(O.far=S,O.updateProjectionMatrix()),pa.setFromMatrixPosition(g.matrixWorld),O.position.copy(pa),Ll.copy(O.position),Ll.add(wg[W]),O.up.copy(Tg[W]),O.lookAt(Ll),O.updateMatrixWorld(),Z.makeTranslation(-pa.x,-pa.y,-pa.z),kh.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),y._frustum.setFromProjectionMatrix(kh,O.coordinateSystem,O.reversedDepth)}if(y.map.isWebGLCubeRenderTarget)i.setRenderTarget(y.map,W),i.clear();else{W===0&&(i.setRenderTarget(y.map),i.clear());let O=y.getViewport(W);r.set(a.x*O.x,a.y*O.y,a.x*O.z,a.y*O.w),ee.viewport(r)}n=y.getFrustum(W),T(_,d,C,g,this.type)}y.isPointLightShadow!==!0&&this.type===vs&&V(y,d),y.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(M,R,L)};function V(E,_){let d=e.update(I);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,b.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,b.needsUpdate=!0),E.mapPass===null?E.mapPass=new Yt(s.x,s.y,{format:Ti,type:fn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,d,u,I,null),b.uniforms.shadow_pass.value=E.mapPass.texture,b.uniforms.resolution.value.set(E.map.width,E.map.height),b.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,d,b,I,null)}function Y(E,_,d,M){let R=null,L=d.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)R=L;else if(R=d.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let ee=R.uuid,X=_.uuid,z=h[ee];z===void 0&&(z={},h[ee]=z);let x=z[X];x===void 0&&(x=R.clone(),z[X]=x,_.addEventListener("dispose",F)),R=x}if(R.visible=_.visible,R.wireframe=_.wireframe,M===vs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:m[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,d.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let ee=i.properties.get(R);ee.light=d}return R}function T(E,_,d,M,R){if(E.visible===!1)return;if(E.layers.test(_.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===vs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,E.matrixWorld);let X=e.update(E),z=E.material;if(Array.isArray(z)){let x=X.groups;for(let g=0,y=x.length;g<y;g++){let P=x[g],N=z[P.materialIndex];if(N&&N.visible){let q=Y(E,N,M,R);E.onBeforeShadow(i,E,_,d,X,q,P),i.renderBufferDirect(d,null,X,q,E,P),E.onAfterShadow(i,E,_,d,X,q,P)}}}else if(z.visible){let x=Y(E,z,M,R);E.onBeforeShadow(i,E,_,d,X,x,null),i.renderBufferDirect(d,null,X,x,E,null),E.onAfterShadow(i,E,_,d,X,x,null)}}let ee=E.children;for(let X=0,z=ee.length;X<z;X++)T(ee[X],_,d,M,R)}function F(E){E.target.removeEventListener("dispose",F);for(let d in h){let M=h[d],R=E.target.uuid;R in M&&(M[R].dispose(),delete M[R])}}}function Eg(i,e){function t(){let ae=!1,Se=new dt,_e=null,Ne=new dt(0,0,0,0);return{setMask:function(Fe){_e!==Fe&&!ae&&(i.colorMask(Fe,Fe,Fe,Fe),_e=Fe)},setLocked:function(Fe){ae=Fe},setClear:function(Fe,Re,ze,Oe,Ze){Ze===!0&&(Fe*=Oe,Re*=Oe,ze*=Oe),Se.set(Fe,Re,ze,Oe),Ne.equals(Se)===!1&&(i.clearColor(Fe,Re,ze,Oe),Ne.copy(Se))},reset:function(){ae=!1,_e=null,Ne.set(-1,0,0,0)}}}function n(){let ae=!1,Se=!1,_e=null,Ne=null,Fe=null;return{setReversed:function(Re){if(Se!==Re){let ze=e.get("EXT_clip_control");Re?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Se=Re;let Oe=Fe;Fe=null,this.setClear(Oe)}},getReversed:function(){return Se},setTest:function(Re){Re?D(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Re){_e!==Re&&!ae&&(i.depthMask(Re),_e=Re)},setFunc:function(Re){if(Se&&(Re=lh[Re]),Ne!==Re){switch(Re){case Ya:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case us:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Re}},setLocked:function(Re){ae=Re},setClear:function(Re){Fe!==Re&&(Fe=Re,Se&&(Re=1-Re),i.clearDepth(Re))},reset:function(){ae=!1,_e=null,Ne=null,Fe=null,Se=!1}}}function s(){let ae=!1,Se=null,_e=null,Ne=null,Fe=null,Re=null,ze=null,Oe=null,Ze=null;return{setTest:function(tt){ae||(tt?D(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(tt){Se!==tt&&!ae&&(i.stencilMask(tt),Se=tt)},setFunc:function(tt,zt,vn){(_e!==tt||Ne!==zt||Fe!==vn)&&(i.stencilFunc(tt,zt,vn),_e=tt,Ne=zt,Fe=vn)},setOp:function(tt,zt,vn){(Re!==tt||ze!==zt||Oe!==vn)&&(i.stencilOp(tt,zt,vn),Re=tt,ze=zt,Oe=vn)},setLocked:function(tt){ae=tt},setClear:function(tt){Ze!==tt&&(i.clearStencil(tt),Ze=tt)},reset:function(){ae=!1,Se=null,_e=null,Ne=null,Fe=null,Re=null,ze=null,Oe=null,Ze=null}}}let a=new t,r=new n,o=new s,l=new WeakMap,h=new WeakMap,f={},m={},u={},b=new WeakMap,c=[],I=null,v=!1,p=null,V=null,Y=null,T=null,F=null,E=null,_=null,d=new ct(0,0,0),M=0,R=!1,L=null,ee=null,X=null,z=null,x=null,g=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),y=!1,P=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(N)[1]),y=P>=1):N.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),y=P>=2);let q=null,W={},C=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),Z=new dt().fromArray(C),S=new dt().fromArray(O);function B(ae,Se,_e,Ne){let Fe=new Uint8Array(4),Re=i.createTexture();i.bindTexture(ae,Re),i.texParameteri(ae,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ae,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<_e;ze++)ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(Se+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Re}let k={};k[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),D(i.DEPTH_TEST),r.setFunc(hs),ie(!1),re(tl),D(i.CULL_FACE),Q(Vn);function D(ae){f[ae]!==!0&&(i.enable(ae),f[ae]=!0)}function j(ae){f[ae]!==!1&&(i.disable(ae),f[ae]=!1)}function ne(ae,Se){return u[ae]!==Se?(i.bindFramebuffer(ae,Se),u[ae]=Se,ae===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Se),ae===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function K(ae,Se){let _e=c,Ne=!1;if(ae){_e=b.get(Se),_e===void 0&&(_e=[],b.set(Se,_e));let Fe=ae.textures;if(_e.length!==Fe.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,ze=Fe.length;Re<ze;Re++)_e[Re]=i.COLOR_ATTACHMENT0+Re;_e.length=Fe.length,Ne=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(_e)}function A(ae){return I!==ae?(i.useProgram(ae),I=ae,!0):!1}let U={[Pn]:i.FUNC_ADD,[Pc]:i.FUNC_SUBTRACT,[Lc]:i.FUNC_REVERSE_SUBTRACT};U[Dc]=i.MIN,U[Nc]=i.MAX;let $={[Uc]:i.ZERO,[Oi]:i.ONE,[Fc]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[Gc]:i.SRC_ALPHA_SATURATE,[Bc]:i.DST_COLOR,[zc]:i.DST_ALPHA,[kc]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[Vc]:i.ONE_MINUS_DST_COLOR,[Oc]:i.ONE_MINUS_DST_ALPHA,[Hc]:i.CONSTANT_COLOR,[Wc]:i.ONE_MINUS_CONSTANT_COLOR,[qc]:i.CONSTANT_ALPHA,[Xc]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(ae,Se,_e,Ne,Fe,Re,ze,Oe,Ze,tt){if(ae===Vn){v===!0&&(j(i.BLEND),v=!1);return}if(v===!1&&(D(i.BLEND),v=!0),ae!==ys){if(ae!==p||tt!==R){if((V!==Pn||F!==Pn)&&(i.blendEquation(i.FUNC_ADD),V=Pn,F=Pn),tt)switch(ae){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",ae);break}else switch(ae){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case il:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",ae);break}Y=null,T=null,E=null,_=null,d.set(0,0,0),M=0,p=ae,R=tt}return}Fe=Fe||Se,Re=Re||_e,ze=ze||Ne,(Se!==V||Fe!==F)&&(i.blendEquationSeparate(U[Se],U[Fe]),V=Se,F=Fe),(_e!==Y||Ne!==T||Re!==E||ze!==_)&&(i.blendFuncSeparate($[_e],$[Ne],$[Re],$[ze]),Y=_e,T=Ne,E=Re,_=ze),(Oe.equals(d)===!1||Ze!==M)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Ze),d.copy(Oe),M=Ze),p=ae,R=!1}function oe(ae,Se){ae.side===Rt?j(i.CULL_FACE):D(i.CULL_FACE);let _e=ae.side===en;Se&&(_e=!_e),ie(_e),ae.blending===xs&&ae.transparent===!1?Q(Vn):Q(ae.blending,ae.blendEquation,ae.blendSrc,ae.blendDst,ae.blendEquationAlpha,ae.blendSrcAlpha,ae.blendDstAlpha,ae.blendColor,ae.blendAlpha,ae.premultipliedAlpha),r.setFunc(ae.depthFunc),r.setTest(ae.depthTest),r.setMask(ae.depthWrite),a.setMask(ae.colorWrite);let Ne=ae.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(ae.stencilWriteMask),o.setFunc(ae.stencilFunc,ae.stencilRef,ae.stencilFuncMask),o.setOp(ae.stencilFail,ae.stencilZFail,ae.stencilZPass)),ce(ae.polygonOffset,ae.polygonOffsetFactor,ae.polygonOffsetUnits),ae.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(ae){L!==ae&&(ae?i.frontFace(i.CW):i.frontFace(i.CCW),L=ae)}function re(ae){ae!==Cc?(D(i.CULL_FACE),ae!==ee&&(ae===tl?i.cullFace(i.BACK):ae===Rc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),ee=ae}function he(ae){ae!==X&&(y&&i.lineWidth(ae),X=ae)}function ce(ae,Se,_e){ae?(D(i.POLYGON_OFFSET_FILL),(z!==Se||x!==_e)&&(z=Se,x=_e,r.getReversed()&&(Se=-Se),i.polygonOffset(Se,_e))):j(i.POLYGON_OFFSET_FILL)}function Me(ae){ae?D(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function pe(ae){ae===void 0&&(ae=i.TEXTURE0+g-1),q!==ae&&(i.activeTexture(ae),q=ae)}function se(ae,Se,_e){_e===void 0&&(q===null?_e=i.TEXTURE0+g-1:_e=q);let Ne=W[_e];Ne===void 0&&(Ne={type:void 0,texture:void 0},W[_e]=Ne),(Ne.type!==ae||Ne.texture!==Se)&&(q!==_e&&(i.activeTexture(_e),q=_e),i.bindTexture(ae,Se||k[ae]),Ne.type=ae,Ne.texture=Se)}function Ie(){let ae=W[q];ae!==void 0&&ae.type!==void 0&&(i.bindTexture(ae.type,null),ae.type=void 0,ae.texture=void 0)}function Ue(){try{i.compressedTexImage2D(...arguments)}catch(ae){Ke("WebGLState:",ae)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(ae){Ke("WebGLState:",ae)}}function w(){try{i.texSubImage2D(...arguments)}catch(ae){Ke("WebGLState:",ae)}}function le(){try{i.texSubImage3D(...arguments)}catch(ae){Ke("WebGLState:",ae)}}function fe(){try{i.compressedTexSubImage2D(...arguments)}catch(ae){Ke("WebGLState:",ae)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(ae){Ke("WebGLState:",ae)}}function Ce(){try{i.texStorage2D(...arguments)}catch(ae){Ke("WebGLState:",ae)}}function Pe(){try{i.texStorage3D(...arguments)}catch(ae){Ke("WebGLState:",ae)}}function be(){try{i.texImage2D(...arguments)}catch(ae){Ke("WebGLState:",ae)}}function Ae(){try{i.texImage3D(...arguments)}catch(ae){Ke("WebGLState:",ae)}}function J(ae){return m[ae]!==void 0?m[ae]:i.getParameter(ae)}function me(ae,Se){m[ae]!==Se&&(i.pixelStorei(ae,Se),m[ae]=Se)}function ge(ae){Z.equals(ae)===!1&&(i.scissor(ae.x,ae.y,ae.z,ae.w),Z.copy(ae))}function Ee(ae){S.equals(ae)===!1&&(i.viewport(ae.x,ae.y,ae.z,ae.w),S.copy(ae))}function Le(ae,Se){let _e=h.get(Se);_e===void 0&&(_e=new WeakMap,h.set(Se,_e));let Ne=_e.get(ae);Ne===void 0&&(Ne=i.getUniformBlockIndex(Se,ae.name),_e.set(ae,Ne))}function De(ae,Se){let Ne=h.get(Se).get(ae);l.get(Se)!==Ne&&(i.uniformBlockBinding(Se,Ne,ae.__bindingPointIndex),l.set(Se,Ne))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},q=null,W={},u={},b=new WeakMap,c=[],I=null,v=!1,p=null,V=null,Y=null,T=null,F=null,E=null,_=null,d=new ct(0,0,0),M=0,R=!1,L=null,ee=null,X=null,z=null,x=null,Z.set(0,0,i.canvas.width,i.canvas.height),S.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:D,disable:j,bindFramebuffer:ne,drawBuffers:K,useProgram:A,setBlending:Q,setMaterial:oe,setFlipSided:ie,setCullFace:re,setLineWidth:he,setPolygonOffset:ce,setScissorTest:Me,activeTexture:pe,bindTexture:se,unbindTexture:Ie,compressedTexImage2D:Ue,compressedTexImage3D:G,texImage2D:be,texImage3D:Ae,pixelStorei:me,getParameter:J,updateUBOMapping:Le,uniformBlockBinding:De,texStorage2D:Ce,texStorage3D:Pe,texSubImage2D:w,texSubImage3D:le,compressedTexSubImage2D:fe,compressedTexSubImage3D:de,scissor:ge,viewport:Ee,reset:ke}}function Cg(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new st,f=new WeakMap,m=new Set,u,b=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function I(G,w){return c?new OffscreenCanvas(G,w):zs("canvas")}function v(G,w,le){let fe=1,de=Ue(G);if((de.width>le||de.height>le)&&(fe=le/Math.max(de.width,de.height)),fe<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Ce=Math.floor(fe*de.width),Pe=Math.floor(fe*de.height);u===void 0&&(u=I(Ce,Pe));let be=w?I(Ce,Pe):u;return be.width=Ce,be.height=Pe,be.getContext("2d").drawImage(G,0,0,Ce,Pe),Je("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Ce+"x"+Pe+")."),be}else return"data"in G&&Je("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),G;return G}function p(G){return G.generateMipmaps}function V(G){i.generateMipmap(G)}function Y(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(G,w,le,fe,de,Ce=!1){if(G!==null){if(i[G]!==void 0)return i[G];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Pe;fe&&(Pe=e.get("EXT_texture_norm16"),Pe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let be=w;if(w===i.RED&&(le===i.FLOAT&&(be=i.R32F),le===i.HALF_FLOAT&&(be=i.R16F),le===i.UNSIGNED_BYTE&&(be=i.R8),le===i.UNSIGNED_SHORT&&Pe&&(be=Pe.R16_EXT),le===i.SHORT&&Pe&&(be=Pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(be=i.R8UI),le===i.UNSIGNED_SHORT&&(be=i.R16UI),le===i.UNSIGNED_INT&&(be=i.R32UI),le===i.BYTE&&(be=i.R8I),le===i.SHORT&&(be=i.R16I),le===i.INT&&(be=i.R32I)),w===i.RG&&(le===i.FLOAT&&(be=i.RG32F),le===i.HALF_FLOAT&&(be=i.RG16F),le===i.UNSIGNED_BYTE&&(be=i.RG8),le===i.UNSIGNED_SHORT&&Pe&&(be=Pe.RG16_EXT),le===i.SHORT&&Pe&&(be=Pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(be=i.RG8UI),le===i.UNSIGNED_SHORT&&(be=i.RG16UI),le===i.UNSIGNED_INT&&(be=i.RG32UI),le===i.BYTE&&(be=i.RG8I),le===i.SHORT&&(be=i.RG16I),le===i.INT&&(be=i.RG32I)),w===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(be=i.RGB8UI),le===i.UNSIGNED_SHORT&&(be=i.RGB16UI),le===i.UNSIGNED_INT&&(be=i.RGB32UI),le===i.BYTE&&(be=i.RGB8I),le===i.SHORT&&(be=i.RGB16I),le===i.INT&&(be=i.RGB32I)),w===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(be=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(be=i.RGBA16UI),le===i.UNSIGNED_INT&&(be=i.RGBA32UI),le===i.BYTE&&(be=i.RGBA8I),le===i.SHORT&&(be=i.RGBA16I),le===i.INT&&(be=i.RGBA32I)),w===i.RGB&&(le===i.UNSIGNED_SHORT&&Pe&&(be=Pe.RGB16_EXT),le===i.SHORT&&Pe&&(be=Pe.RGB16_SNORM_EXT),le===i.UNSIGNED_INT_5_9_9_9_REV&&(be=i.RGB9_E5),le===i.UNSIGNED_INT_10F_11F_11F_REV&&(be=i.R11F_G11F_B10F)),w===i.RGBA){let Ae=Ce?Fs:rt.getTransfer(de);le===i.FLOAT&&(be=i.RGBA32F),le===i.HALF_FLOAT&&(be=i.RGBA16F),le===i.UNSIGNED_BYTE&&(be=Ae===pt?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT&&Pe&&(be=Pe.RGBA16_EXT),le===i.SHORT&&Pe&&(be=Pe.RGBA16_SNORM_EXT),le===i.UNSIGNED_SHORT_4_4_4_4&&(be=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(be=i.RGB5_A1)}return(be===i.R16F||be===i.R32F||be===i.RG16F||be===i.RG32F||be===i.RGBA16F||be===i.RGBA32F)&&e.get("EXT_color_buffer_float"),be}function F(G,w){let le;return G?w===null||w===Dn||w===_s?le=i.DEPTH24_STENCIL8:w===dn?le=i.DEPTH32F_STENCIL8:w===Si&&(le=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Dn||w===_s?le=i.DEPTH_COMPONENT24:w===dn?le=i.DEPTH_COMPONENT32F:w===Si&&(le=i.DEPTH_COMPONENT16),le}function E(G,w){return p(G)===!0||G.isFramebufferTexture&&G.minFilter!==Nt&&G.minFilter!==_t?Math.log2(Math.max(w.width,w.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?w.mipmaps.length:1}function _(G){let w=G.target;w.removeEventListener("dispose",_),M(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&m.delete(w)}function d(G){let w=G.target;w.removeEventListener("dispose",d),L(w)}function M(G){let w=n.get(G);if(w.__webglInit===void 0)return;let le=G.source,fe=b.get(le);if(fe){let de=fe[w.__cacheKey];de.usedTimes--,de.usedTimes===0&&R(G),Object.keys(fe).length===0&&b.delete(le)}n.remove(G)}function R(G){let w=n.get(G);i.deleteTexture(w.__webglTexture);let le=G.source,fe=b.get(le);delete fe[w.__cacheKey],r.memory.textures--}function L(G){let w=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(w.__webglFramebuffer[fe]))for(let de=0;de<w.__webglFramebuffer[fe].length;de++)i.deleteFramebuffer(w.__webglFramebuffer[fe][de]);else i.deleteFramebuffer(w.__webglFramebuffer[fe]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[fe])}else{if(Array.isArray(w.__webglFramebuffer))for(let fe=0;fe<w.__webglFramebuffer.length;fe++)i.deleteFramebuffer(w.__webglFramebuffer[fe]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let fe=0;fe<w.__webglColorRenderbuffer.length;fe++)w.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[fe]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let le=G.textures;for(let fe=0,de=le.length;fe<de;fe++){let Ce=n.get(le[fe]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),r.memory.textures--),n.remove(le[fe])}n.remove(G)}let ee=0;function X(){ee=0}function z(){return ee}function x(G){ee=G}function g(){let G=ee;return G>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,G}function y(G){let w=[];return w.push(G.wrapS),w.push(G.wrapT),w.push(G.wrapR||0),w.push(G.magFilter),w.push(G.minFilter),w.push(G.anisotropy),w.push(G.internalFormat),w.push(G.format),w.push(G.type),w.push(G.generateMipmaps),w.push(G.premultiplyAlpha),w.push(G.flipY),w.push(G.unpackAlignment),w.push(G.colorSpace),w.join()}function P(G,w){let le=n.get(G);if(G.isVideoTexture&&se(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&le.__version!==G.version){let fe=G.image;if(fe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{j(le,G,w);return}}else G.isExternalTexture&&(le.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+w)}function N(G,w){let le=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&le.__version!==G.version){j(le,G,w);return}else G.isExternalTexture&&(le.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+w)}function q(G,w){let le=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&le.__version!==G.version){j(le,G,w);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+w)}function W(G,w){let le=n.get(G);if(G.isCubeDepthTexture!==!0&&G.version>0&&le.__version!==G.version){ne(le,G,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+w)}let C={[di]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},O={[Nt]:i.NEAREST,[Zc]:i.NEAREST_MIPMAP_NEAREST,[aa]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[wr]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},Z={[Qc]:i.NEVER,[sh]:i.ALWAYS,[eh]:i.LESS,[bs]:i.LEQUAL,[th]:i.EQUAL,[oo]:i.GEQUAL,[nh]:i.GREATER,[ih]:i.NOTEQUAL};function S(G,w){if(w.type===dn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===_t||w.magFilter===wr||w.magFilter===aa||w.magFilter===wn||w.minFilter===_t||w.minFilter===wr||w.minFilter===aa||w.minFilter===wn)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(G,i.TEXTURE_WRAP_S,C[w.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,C[w.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,C[w.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,O[w.magFilter]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,O[w.minFilter]),w.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,Z[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nt||w.minFilter!==aa&&w.minFilter!==wn||w.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(G,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function B(G,w){let le=!1;G.__webglInit===void 0&&(G.__webglInit=!0,w.addEventListener("dispose",_));let fe=w.source,de=b.get(fe);de===void 0&&(de={},b.set(fe,de));let Ce=y(w);if(Ce!==G.__cacheKey){de[Ce]===void 0&&(de[Ce]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,le=!0),de[Ce].usedTimes++;let Pe=de[G.__cacheKey];Pe!==void 0&&(de[G.__cacheKey].usedTimes--,Pe.usedTimes===0&&R(w)),G.__cacheKey=Ce,G.__webglTexture=de[Ce].texture}return le}function k(G,w,le){return Math.floor(Math.floor(G/le)/w)}function D(G,w,le,fe){let Ce=G.updateRanges;if(Ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,le,fe,w.data);else{Ce.sort((me,ge)=>me.start-ge.start);let Pe=0;for(let me=1;me<Ce.length;me++){let ge=Ce[Pe],Ee=Ce[me],Le=ge.start+ge.count,De=k(Ee.start,w.width,4),ke=k(ge.start,w.width,4);Ee.start<=Le+1&&De===ke&&k(Ee.start+Ee.count-1,w.width,4)===De?ge.count=Math.max(ge.count,Ee.start+Ee.count-ge.start):(++Pe,Ce[Pe]=Ee)}Ce.length=Pe+1;let be=t.getParameter(i.UNPACK_ROW_LENGTH),Ae=t.getParameter(i.UNPACK_SKIP_PIXELS),J=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let me=0,ge=Ce.length;me<ge;me++){let Ee=Ce[me],Le=Math.floor(Ee.start/4),De=Math.ceil(Ee.count/4),ke=Le%w.width,ae=Math.floor(Le/w.width),Se=De,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae),t.texSubImage2D(i.TEXTURE_2D,0,ke,ae,Se,_e,le,fe,w.data)}G.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,be),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,J)}}function j(G,w,le){let fe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(fe=i.TEXTURE_3D);let de=B(G,w),Ce=w.source;t.bindTexture(fe,G.__webglTexture,i.TEXTURE0+le);let Pe=n.get(Ce);if(Ce.version!==Pe.__version||de===!0){if(t.activeTexture(i.TEXTURE0+le),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let _e=rt.getPrimaries(rt.workingColorSpace),Ne=w.colorSpace===Nn?null:rt.getPrimaries(w.colorSpace),Fe=w.colorSpace===Nn||_e===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Ae=v(w.image,!1,s.maxTextureSize);Ae=Ie(w,Ae);let J=a.convert(w.format,w.colorSpace),me=a.convert(w.type),ge=T(w.internalFormat,J,me,w.normalized,w.colorSpace,w.isVideoTexture);S(fe,w);let Ee,Le=w.mipmaps,De=w.isVideoTexture!==!0,ke=Pe.__version===void 0||de===!0,ae=Ce.dataReady,Se=E(w,Ae);if(w.isDepthTexture)ge=F(w.format===wi,w.type),ke&&(De?t.texStorage2D(i.TEXTURE_2D,1,ge,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,ge,Ae.width,Ae.height,0,J,me,null));else if(w.isDataTexture)if(Le.length>0){De&&ke&&t.texStorage2D(i.TEXTURE_2D,Se,ge,Le[0].width,Le[0].height);for(let _e=0,Ne=Le.length;_e<Ne;_e++)Ee=Le[_e],De?ae&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,J,me,Ee.data):t.texImage2D(i.TEXTURE_2D,_e,ge,Ee.width,Ee.height,0,J,me,Ee.data);w.generateMipmaps=!1}else De?(ke&&t.texStorage2D(i.TEXTURE_2D,Se,ge,Ae.width,Ae.height),ae&&D(w,Ae,J,me)):t.texImage2D(i.TEXTURE_2D,0,ge,Ae.width,Ae.height,0,J,me,Ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){De&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ge,Le[0].width,Le[0].height,Ae.depth);for(let _e=0,Ne=Le.length;_e<Ne;_e++)if(Ee=Le[_e],w.format!==$t)if(J!==null)if(De){if(ae)if(w.layerUpdates.size>0){let Fe=Al(Ee.width,Ee.height,w.format,w.type);for(let Re of w.layerUpdates){let ze=Ee.data.subarray(Re*Fe/Ee.data.BYTES_PER_ELEMENT,(Re+1)*Fe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Re,Ee.width,Ee.height,1,J,ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ee.width,Ee.height,Ae.depth,J,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,ge,Ee.width,Ee.height,Ae.depth,0,Ee.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ee.width,Ee.height,Ae.depth,J,me,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,ge,Ee.width,Ee.height,Ae.depth,0,J,me,Ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{De&&ke&&t.texStorage2D(i.TEXTURE_2D,Se,ge,Le[0].width,Le[0].height);for(let _e=0,Ne=Le.length;_e<Ne;_e++)Ee=Le[_e],w.format!==$t?J!==null?De?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,J,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,ge,Ee.width,Ee.height,0,Ee.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?ae&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,J,me,Ee.data):t.texImage2D(i.TEXTURE_2D,_e,ge,Ee.width,Ee.height,0,J,me,Ee.data)}else if(w.isDataArrayTexture)if(De){if(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ge,Ae.width,Ae.height,Ae.depth),ae)if(w.layerUpdates.size>0){let _e=Al(Ae.width,Ae.height,w.format,w.type);for(let Ne of w.layerUpdates){let Fe=Ae.data.subarray(Ne*_e/Ae.data.BYTES_PER_ELEMENT,(Ne+1)*_e/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,Ae.width,Ae.height,1,J,me,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,J,me,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,Ae.width,Ae.height,Ae.depth,0,J,me,Ae.data);else if(w.isData3DTexture)De?(ke&&t.texStorage3D(i.TEXTURE_3D,Se,ge,Ae.width,Ae.height,Ae.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,J,me,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,ge,Ae.width,Ae.height,Ae.depth,0,J,me,Ae.data);else if(w.isFramebufferTexture){if(ke)if(De)t.texStorage2D(i.TEXTURE_2D,Se,ge,Ae.width,Ae.height);else{let _e=Ae.width,Ne=Ae.height;for(let Fe=0;Fe<Se;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,ge,_e,Ne,0,J,me,null),_e>>=1,Ne>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let _e=i.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),Ae.parentNode!==_e){_e.appendChild(Ae),m.add(w),_e.onpaint=Ne=>{let Fe=Ne.changedElements;for(let Re of m)Fe.includes(Re.image)&&(Re.needsUpdate=!0)},_e.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Ae);else{let Fe=i.RGBA,Re=i.RGBA,ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Fe,Re,ze,Ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(De&&ke){let _e=Ue(Le[0]);t.texStorage2D(i.TEXTURE_2D,Se,ge,_e.width,_e.height)}for(let _e=0,Ne=Le.length;_e<Ne;_e++)Ee=Le[_e],De?ae&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,J,me,Ee):t.texImage2D(i.TEXTURE_2D,_e,ge,J,me,Ee);w.generateMipmaps=!1}else if(De){if(ke){let _e=Ue(Ae);t.texStorage2D(i.TEXTURE_2D,Se,ge,_e.width,_e.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J,me,Ae)}else t.texImage2D(i.TEXTURE_2D,0,ge,J,me,Ae);p(w)&&V(fe),Pe.__version=Ce.version,w.onUpdate&&w.onUpdate(w)}G.__version=w.version}function ne(G,w,le){if(w.image.length!==6)return;let fe=B(G,w),de=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+le);let Ce=n.get(de);if(de.version!==Ce.__version||fe===!0){t.activeTexture(i.TEXTURE0+le);let Pe=rt.getPrimaries(rt.workingColorSpace),be=w.colorSpace===Nn?null:rt.getPrimaries(w.colorSpace),Ae=w.colorSpace===Nn||Pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let J=w.isCompressedTexture||w.image[0].isCompressedTexture,me=w.image[0]&&w.image[0].isDataTexture,ge=[];for(let Re=0;Re<6;Re++)!J&&!me?ge[Re]=v(w.image[Re],!0,s.maxCubemapSize):ge[Re]=me?w.image[Re].image:w.image[Re],ge[Re]=Ie(w,ge[Re]);let Ee=ge[0],Le=a.convert(w.format,w.colorSpace),De=a.convert(w.type),ke=T(w.internalFormat,Le,De,w.normalized,w.colorSpace),ae=w.isVideoTexture!==!0,Se=Ce.__version===void 0||fe===!0,_e=de.dataReady,Ne=E(w,Ee);S(i.TEXTURE_CUBE_MAP,w);let Fe;if(J){ae&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,ke,Ee.width,Ee.height);for(let Re=0;Re<6;Re++){Fe=ge[Re].mipmaps;for(let ze=0;ze<Fe.length;ze++){let Oe=Fe[ze];w.format!==$t?Le!==null?ae?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze,0,0,Oe.width,Oe.height,Le,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze,ke,Oe.width,Oe.height,0,Oe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze,0,0,Oe.width,Oe.height,Le,De,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze,ke,Oe.width,Oe.height,0,Le,De,Oe.data)}}}else{if(Fe=w.mipmaps,ae&&Se){Fe.length>0&&Ne++;let Re=Ue(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,ke,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(me){ae?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ge[Re].width,ge[Re].height,Le,De,ge[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ke,ge[Re].width,ge[Re].height,0,Le,De,ge[Re].data);for(let ze=0;ze<Fe.length;ze++){let Ze=Fe[ze].image[Re].image;ae?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze+1,0,0,Ze.width,Ze.height,Le,De,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze+1,ke,Ze.width,Ze.height,0,Le,De,Ze.data)}}else{ae?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Le,De,ge[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ke,Le,De,ge[Re]);for(let ze=0;ze<Fe.length;ze++){let Oe=Fe[ze];ae?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze+1,0,0,Le,De,Oe.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze+1,ke,Le,De,Oe.image[Re])}}}p(w)&&V(i.TEXTURE_CUBE_MAP),Ce.__version=de.version,w.onUpdate&&w.onUpdate(w)}G.__version=w.version}function K(G,w,le,fe,de,Ce){let Pe=a.convert(le.format,le.colorSpace),be=a.convert(le.type),Ae=T(le.internalFormat,Pe,be,le.normalized,le.colorSpace),J=n.get(w),me=n.get(le);if(me.__renderTarget=w,!J.__hasExternalTextures){let ge=Math.max(1,w.width>>Ce),Ee=Math.max(1,w.height>>Ce);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Ce,Ae,ge,Ee,w.depth,0,Pe,be,null):t.texImage2D(de,Ce,Ae,ge,Ee,0,Pe,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,G),pe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,de,me.__webglTexture,0,Me(w)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,de,me.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function A(G,w,le){if(i.bindRenderbuffer(i.RENDERBUFFER,G),w.depthBuffer){let fe=w.depthTexture,de=fe&&fe.isDepthTexture?fe.type:null,Ce=F(w.stencilBuffer,de),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(w),Ce,w.width,w.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(w),Ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,G)}else{let fe=w.textures;for(let de=0;de<fe.length;de++){let Ce=fe[de],Pe=a.convert(Ce.format,Ce.colorSpace),be=a.convert(Ce.type),Ae=T(Ce.internalFormat,Pe,be,Ce.normalized,Ce.colorSpace);pe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(w),Ae,w.width,w.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(w),Ae,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function U(G,w,le){let fe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,G),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(w.depthTexture);if(de.__renderTarget=w,(!de.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),fe){if(de.__webglInit===void 0&&(de.__webglInit=!0,w.depthTexture.addEventListener("dispose",_)),de.__webglTexture===void 0){de.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),S(i.TEXTURE_CUBE_MAP,w.depthTexture);let J=a.convert(w.depthTexture.format),me=a.convert(w.depthTexture.type),ge;w.depthTexture.format===bn?ge=i.DEPTH_COMPONENT24:w.depthTexture.format===wi&&(ge=i.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ge,w.width,w.height,0,J,me,null)}}else P(w.depthTexture,0);let Ce=de.__webglTexture,Pe=Me(w),be=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+le:i.TEXTURE_2D,Ae=w.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===bn)pe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,be,Ce,0,Pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,be,Ce,0);else if(w.depthTexture.format===wi)pe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,be,Ce,0,Pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,be,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $(G){let w=n.get(G),le=G.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==G.depthTexture){let fe=G.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),fe){let de=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,fe.removeEventListener("dispose",de)};fe.addEventListener("dispose",de),w.__depthDisposeCallback=de}w.__boundDepthTexture=fe}if(G.depthTexture&&!w.__autoAllocateDepthBuffer)if(le)for(let fe=0;fe<6;fe++)U(w.__webglFramebuffer[fe],G,fe);else{let fe=G.texture.mipmaps;fe&&fe.length>0?U(w.__webglFramebuffer[0],G,0):U(w.__webglFramebuffer,G,0)}else if(le){w.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[fe]),w.__webglDepthbuffer[fe]===void 0)w.__webglDepthbuffer[fe]=i.createRenderbuffer(),A(w.__webglDepthbuffer[fe],G,!1);else{let de=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=w.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Ce)}}else{let fe=G.texture.mipmaps;if(fe&&fe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),A(w.__webglDepthbuffer,G,!1);else{let de=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(G,w,le){let fe=n.get(G);w!==void 0&&K(fe.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&$(G)}function oe(G){let w=G.texture,le=n.get(G),fe=n.get(w);G.addEventListener("dispose",d);let de=G.textures,Ce=G.isWebGLCubeRenderTarget===!0,Pe=de.length>1;if(Pe||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=w.version,r.memory.textures++),Ce){le.__webglFramebuffer=[];for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0){le.__webglFramebuffer[be]=[];for(let Ae=0;Ae<w.mipmaps.length;Ae++)le.__webglFramebuffer[be][Ae]=i.createFramebuffer()}else le.__webglFramebuffer[be]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){le.__webglFramebuffer=[];for(let be=0;be<w.mipmaps.length;be++)le.__webglFramebuffer[be]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let be=0,Ae=de.length;be<Ae;be++){let J=n.get(de[be]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),r.memory.textures++)}if(G.samples>0&&pe(G)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let be=0;be<de.length;be++){let Ae=de[be];le.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[be]);let J=a.convert(Ae.format,Ae.colorSpace),me=a.convert(Ae.type),ge=T(Ae.internalFormat,J,me,Ae.normalized,Ae.colorSpace,G.isXRRenderTarget===!0),Ee=Me(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,ge,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,le.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),A(le.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),S(i.TEXTURE_CUBE_MAP,w);for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ae=0;Ae<w.mipmaps.length;Ae++)K(le.__webglFramebuffer[be][Ae],G,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae);else K(le.__webglFramebuffer[be],G,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);p(w)&&V(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let be=0,Ae=de.length;be<Ae;be++){let J=de[be],me=n.get(J),ge=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(ge=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,me.__webglTexture),S(ge,J),K(le.__webglFramebuffer,G,J,i.COLOR_ATTACHMENT0+be,ge,0),p(J)&&V(ge)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(be=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,fe.__webglTexture),S(be,w),w.mipmaps&&w.mipmaps.length>0)for(let Ae=0;Ae<w.mipmaps.length;Ae++)K(le.__webglFramebuffer[Ae],G,w,i.COLOR_ATTACHMENT0,be,Ae);else K(le.__webglFramebuffer,G,w,i.COLOR_ATTACHMENT0,be,0);p(w)&&V(be),t.unbindTexture()}G.depthBuffer&&$(G)}function ie(G){let w=G.textures;for(let le=0,fe=w.length;le<fe;le++){let de=w[le];if(p(de)){let Ce=Y(G),Pe=n.get(de).__webglTexture;t.bindTexture(Ce,Pe),V(Ce),t.unbindTexture()}}}let re=[],he=[];function ce(G){if(G.samples>0){if(pe(G)===!1){let w=G.textures,le=G.width,fe=G.height,de=i.COLOR_BUFFER_BIT,Ce=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(G),be=w.length>1;if(be)for(let J=0;J<w.length;J++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Ae=G.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let J=0;J<w.length;J++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[J]);let me=n.get(w[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,le,fe,0,0,le,fe,de,i.NEAREST),l===!0&&(re.length=0,he.length=0,re.push(i.COLOR_ATTACHMENT0+J),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&(re.push(Ce),he.push(Ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let J=0;J<w.length;J++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[J]);let me=n.get(w[J]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){let w=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Me(G){return Math.min(s.maxSamples,G.samples)}function pe(G){let w=n.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function se(G){let w=r.render.frame;f.get(G)!==w&&(f.set(G,w),G.update())}function Ie(G,w){let le=G.colorSpace,fe=G.format,de=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||le!==Di&&le!==Nn&&(rt.getTransfer(le)===pt?(fe!==$t||de!==tn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",le)),w}function Ue(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(h.width=G.naturalWidth||G.width,h.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(h.width=G.displayWidth,h.height=G.displayHeight):(h.width=G.width,h.height=G.height),h}this.allocateTextureUnit=g,this.resetTextureUnits=X,this.getTextureUnits=z,this.setTextureUnits=x,this.setTexture2D=P,this.setTexture2DArray=N,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=Q,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=K,this.useMultisampledRTT=pe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Rg(i,e){function t(n,s=Nn){let a,r=rt.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===Ar)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Er)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ml)return i.BYTE;if(n===gl)return i.SHORT;if(n===Si)return i.UNSIGNED_SHORT;if(n===Tr)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===_l)return i.RGB;if(n===$t)return i.RGBA;if(n===bn)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===Vi)return i.RED;if(n===Cr)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===Rr)return i.RG_INTEGER;if(n===Ir)return i.RGBA_INTEGER;if(n===ra||n===oa||n===la||n===ca)if(r===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ra)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ra)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pr||n===Lr||n===Dr||n===Nr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Pr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ur||n===Fr||n===kr||n===zr||n===Or||n===ha||n===Br)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ur||n===Fr)return r===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===kr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===zr)return a.COMPRESSED_R11_EAC;if(n===Or)return a.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return a.COMPRESSED_RG11_EAC;if(n===Br)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vr||n===Gr||n===Hr||n===Wr||n===qr||n===Xr||n===Yr||n===$r||n===Zr||n===Jr||n===jr||n===Kr||n===Qr||n===eo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Vr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$r)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qr)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===to||n===no||n===io)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===to)return r===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===no)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===io)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===so||n===ao||n===ua||n===ro)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===so)return a.COMPRESSED_RED_RGTC1_EXT;if(n===ao)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ro)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ig=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ys(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:Ig,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends zn{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,h=null,f=null,m=null,u=null,b=null,c=null,I=typeof XRWebGLBinding<"u",v=new Bl,p={},V=t.getContextAttributes(),Y=null,T=null,F=[],E=[],_=new st,d=null,M=null,R=new qt;R.viewport=new dt;let L=new qt;L.viewport=new dt;let ee=[R,L],X=new br,z=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let D=F[k];return D===void 0&&(D=new ps,F[k]=D),D.getTargetRaySpace()},this.getControllerGrip=function(k){let D=F[k];return D===void 0&&(D=new ps,F[k]=D),D.getGripSpace()},this.getHand=function(k){let D=F[k];return D===void 0&&(D=new ps,F[k]=D),D.getHandSpace()};function g(k){let D=E.indexOf(k.inputSource);if(D===-1)return;let j=F[D];j!==void 0&&(j.update(k.inputSource,k.frame,h||r),j.dispatchEvent({type:k.type,data:k.inputSource}))}function y(){s.removeEventListener("select",g),s.removeEventListener("selectstart",g),s.removeEventListener("selectend",g),s.removeEventListener("squeeze",g),s.removeEventListener("squeezestart",g),s.removeEventListener("squeezeend",g),s.removeEventListener("end",y),s.removeEventListener("inputsourceschange",P);for(let k=0;k<F.length;k++){let D=E[k];D!==null&&(E[k]=null,F[k].disconnect(D))}z=null,x=null,v.reset();for(let k in p)delete p[k];if(e.setRenderTarget(Y),b=null,u=null,m=null,s=null,T=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(_.width,_.height,!1),M!==null){let k=M.camera;k.fov=M.fov,k.zoom=M.zoom,k.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){a=k,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return u!==null?u:b},this.getBinding=function(){return m===null&&I&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return c},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(Y=e.getRenderTarget(),s.addEventListener("select",g),s.addEventListener("selectstart",g),s.addEventListener("selectend",g),s.addEventListener("squeeze",g),s.addEventListener("squeezestart",g),s.addEventListener("squeezeend",g),s.addEventListener("end",y),s.addEventListener("inputsourceschange",P),V.xrCompatible!==!0&&await t.makeXRCompatible(),d=e.getPixelRatio(),e.getSize(_),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ne=null,K=null;V.depth&&(K=V.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=V.stencil?wi:bn,ne=V.stencil?_s:Dn);let A={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:a};m=this.getBinding(),u=m.createProjectionLayer(A),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Yt(u.textureWidth,u.textureHeight,{format:$t,type:tn,depthTexture:new Bn(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:V.stencil,colorSpace:e.outputColorSpace,samples:V.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:V.antialias,alpha:!0,depth:V.depth,stencil:V.stencil,framebufferScaleFactor:a};b=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),T=new Yt(b.framebufferWidth,b.framebufferHeight,{format:$t,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:V.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await s.requestReferenceSpace(o),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function P(k){for(let D=0;D<k.removed.length;D++){let j=k.removed[D],ne=E.indexOf(j);ne>=0&&(E[ne]=null,F[ne].disconnect(j))}for(let D=0;D<k.added.length;D++){let j=k.added[D],ne=E.indexOf(j);if(ne===-1){for(let A=0;A<F.length;A++)if(A>=E.length){E.push(j),ne=A;break}else if(E[A]===null){E[A]=j,ne=A;break}if(ne===-1)break}let K=F[ne];K&&K.connect(j)}}let N=new ve,q=new ve;function W(k,D,j){N.setFromMatrixPosition(D.matrixWorld),q.setFromMatrixPosition(j.matrixWorld);let ne=N.distanceTo(q),K=D.projectionMatrix.elements,A=j.projectionMatrix.elements,U=K[14]/(K[10]-1),$=K[14]/(K[10]+1),Q=(K[9]+1)/K[5],oe=(K[9]-1)/K[5],ie=(K[8]-1)/K[0],re=(A[8]+1)/A[0],he=U*ie,ce=U*re,Me=ne/(-ie+re),pe=Me*-ie;if(D.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(pe),k.translateZ(Me),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),K[10]===-1)k.projectionMatrix.copy(D.projectionMatrix),k.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let se=U+Me,Ie=$+Me,Ue=he-pe,G=ce+(ne-pe),w=Q*$/Ie*se,le=oe*$/Ie*se;k.projectionMatrix.makePerspective(Ue,G,w,le,se,Ie),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function C(k,D){D===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(D.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let D=k.near,j=k.far;v.texture!==null&&(v.depthNear>0&&(D=v.depthNear),v.depthFar>0&&(j=v.depthFar)),X.near=L.near=R.near=D,X.far=L.far=R.far=j,(z!==X.near||x!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),z=X.near,x=X.far),X.layers.mask=k.layers.mask|6,R.layers.mask=X.layers.mask&-5,L.layers.mask=X.layers.mask&-3;let ne=k.parent,K=X.cameras;C(X,ne);for(let A=0;A<K.length;A++)C(K[A],ne);K.length===2?W(X,R,L):X.projectionMatrix.copy(R.projectionMatrix),M===null&&k.isPerspectiveCamera&&(M={camera:k,fov:k.fov,zoom:k.zoom}),O(k,X,ne)};function O(k,D,j){j===null?k.matrix.copy(D.matrixWorld):(k.matrix.copy(j.matrixWorld),k.matrix.invert(),k.matrix.multiply(D.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(D.projectionMatrix),k.projectionMatrixInverse.copy(D.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=tr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&b===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(X)},this.getCameraTexture=function(k){return p[k]};let Z=null;function S(k,D){if(f=D.getViewerPose(h||r),c=D,f!==null){let j=f.views;b!==null&&(e.setRenderTargetFramebuffer(T,b.framebuffer),e.setRenderTarget(T));let ne=!1;j.length!==X.cameras.length&&(X.cameras.length=0,ne=!0);for(let $=0;$<j.length;$++){let Q=j[$],oe=null;if(b!==null)oe=b.getViewport(Q);else{let re=m.getViewSubImage(u,Q);oe=re.viewport,$===0&&(e.setRenderTargetTextures(T,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(T))}let ie=ee[$];ie===void 0&&(ie=new qt,ie.layers.enable($),ie.viewport=new dt,ee[$]=ie),ie.matrix.fromArray(Q.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Q.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(oe.x,oe.y,oe.width,oe.height),$===0&&(X.matrix.copy(ie.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ne===!0&&X.cameras.push(ie)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&I){m=n.getBinding();let $=m.getDepthInformation(j[0]);$&&$.isValid&&$.texture&&v.init($,s.renderState)}if(K&&K.includes("camera-access")&&I){e.state.unbindTexture(),m=n.getBinding();for(let $=0;$<j.length;$++){let Q=j[$].camera;if(Q){let oe=p[Q];oe||(oe=new Ys,p[Q]=oe);let ie=m.getCameraImage(Q);oe.sourceTexture=ie}}}}for(let j=0;j<F.length;j++){let ne=E[j],K=F[j];ne!==null&&K!==void 0&&K.update(ne,D,h||r)}Z&&Z(k,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),c=null}let B=new zh;B.setAnimationLoop(S),this.setAnimationLoop=function(k){Z=k},this.dispose=function(){}}},Lg=new mt,Wh=new Qe;Wh.set(-1,0,0,0,1,0,0,0,1);function Dg(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,Sl(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,V,Y,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(v,p):p.isMeshLambertMaterial?(a(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(v,p),m(v,p)):p.isMeshPhongMaterial?(a(v,p),f(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(v,p),u(v,p),p.isMeshPhysicalMaterial&&b(v,p,T)):p.isMeshMatcapMaterial?(a(v,p),c(v,p)):p.isMeshDepthMaterial?a(v,p):p.isMeshDistanceMaterial?(a(v,p),I(v,p)):p.isMeshNormalMaterial?a(v,p):p.isLineBasicMaterial?(r(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?l(v,p,V,Y):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===en&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===en&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let V=e.get(p),Y=V.envMap,T=V.envMapRotation;Y&&(v.envMap.value=Y,v.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(T)).transpose(),Y.isCubeTexture&&Y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Wh),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function r(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,V,Y){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*V,v.scale.value=Y*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function f(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function m(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function u(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function b(v,p,V){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=V.texture,v.transmissionSamplerSize.value.set(V.width,V.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function c(v,p){p.matcap&&(v.matcap.value=p.matcap)}function I(v,p){let V=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(V.matrixWorld),v.nearDistance.value=V.shadow.camera.near,v.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ng(i,e,t,n){let s={},a={},r=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,F){let E=F.program;n.uniformBlockBinding(T,E)}function h(T,F){let E=s[T.id];E===void 0&&(v(T),E=f(T),s[T.id]=E,T.addEventListener("dispose",V));let _=F.program;n.updateUBOMapping(T,_);let d=e.render.frame;a[T.id]!==d&&(u(T),a[T.id]=d)}function f(T){let F=m();T.__bindingPointIndex=F;let E=i.createBuffer(),_=T.__size,d=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,d),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,F,E),E}function m(){for(let T=0;T<o;T++)if(r.indexOf(T)===-1)return r.push(T),T;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let F=s[T.id],E=T.uniforms,_=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let d=0,M=E.length;d<M;d++){let R=E[d];if(Array.isArray(R))for(let L=0,ee=R.length;L<ee;L++)b(R[L],d,L,_);else b(R,d,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function b(T,F,E,_){if(I(T,F,E,_)===!0){let d=T.__offset,M=T.value;if(Array.isArray(M)){let R=0;for(let L=0;L<M.length;L++){let ee=M[L],X=p(ee);c(ee,T.__data,R),typeof ee!="number"&&typeof ee!="boolean"&&!ee.isMatrix3&&!ArrayBuffer.isView(ee)&&(R+=X.storage/Float32Array.BYTES_PER_ELEMENT)}}else c(M,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,d,T.__data)}}function c(T,F,E){typeof T=="number"||typeof T=="boolean"?F[0]=T:T.isMatrix3?(F[0]=T.elements[0],F[1]=T.elements[1],F[2]=T.elements[2],F[3]=0,F[4]=T.elements[3],F[5]=T.elements[4],F[6]=T.elements[5],F[7]=0,F[8]=T.elements[6],F[9]=T.elements[7],F[10]=T.elements[8],F[11]=0):ArrayBuffer.isView(T)?F.set(new T.constructor(T.buffer,T.byteOffset,F.length)):T.toArray(F,E)}function I(T,F,E,_){let d=T.value,M=F+"_"+E;if(_[M]===void 0)return typeof d=="number"||typeof d=="boolean"?_[M]=d:ArrayBuffer.isView(d)?_[M]=d.slice():_[M]=d.clone(),!0;{let R=_[M];if(typeof d=="number"||typeof d=="boolean"){if(R!==d)return _[M]=d,!0}else{if(ArrayBuffer.isView(d))return!0;if(R.equals(d)===!1)return R.copy(d),!0}}return!1}function v(T){let F=T.uniforms,E=0,_=16;for(let M=0,R=F.length;M<R;M++){let L=Array.isArray(F[M])?F[M]:[F[M]];for(let ee=0,X=L.length;ee<X;ee++){let z=L[ee],x=Array.isArray(z.value)?z.value:[z.value];for(let g=0,y=x.length;g<y;g++){let P=x[g],N=p(P),q=E%_,W=q%N.boundary,C=q+W;E+=W,C!==0&&_-C<N.storage&&(E+=_-C),z.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=N.storage}}}let d=E%_;return d>0&&(E+=_-d),T.__size=E,T.__cache={},this}function p(T){let F={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(F.boundary=4,F.storage=4):T.isVector2?(F.boundary=8,F.storage=8):T.isVector3||T.isColor?(F.boundary=16,F.storage=12):T.isVector4?(F.boundary=16,F.storage=16):T.isMatrix3?(F.boundary=48,F.storage=48):T.isMatrix4?(F.boundary=64,F.storage=64):T.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(F.boundary=16,F.storage=T.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",T),F}function V(T){let F=T.target;F.removeEventListener("dispose",V);let E=r.indexOf(F.__bindingPointIndex);r.splice(E,1),i.deleteBuffer(s[F.id]),delete s[F.id],delete a[F.id]}function Y(){for(let T in s)i.deleteBuffer(s[T]);r=[],s={},a={}}return{bind:l,update:h,dispose:Y}}var Ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function Fg(){return Gn===null&&(Gn=new sn(Ug,16,16,Ti,fn),Gn.name="DFG_LUT",Gn.minFilter=_t,Gn.magFilter=_t,Gn.wrapS=_n,Gn.wrapT=_n,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var fo=class{constructor(e={}){let{canvas:t=ah(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:b=tn}=e;this.isWebGLRenderer=!0;let c;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=n.getContextAttributes().alpha}else c=r;let I=b,v=new Set([Ir,Rr,Cr]),p=new Set([tn,Dn,Si,_s,Ar,Er]),V=new Uint32Array(4),Y=new Int32Array(4),T=new ve,F=null,E=null,_=[],d=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,ee=null,X=null,z=null,x=null;this._outputColorSpace=hn;let g=0,y=0,P=null,N=-1,q=null,W=new dt,C=new dt,O=null,Z=new ct(0),S=0,B=t.width,k=t.height,D=1,j=null,ne=null,K=new dt(0,0,B,k),A=new dt(0,0,B,k),U=!1,$=new ki,Q=!1,oe=!1,ie=new mt,re=new ve,he=new dt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function pe(){return P===null?D:1}let se=n;function Ie(H,ue){return t.getContext(H,ue)}let Ue,G,w,le,fe,de,Ce,Pe,be,Ae,J,me,ge,Ee,Le,De,ke,ae,Se,_e,Ne,Fe,Re;try{let H={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",zt,!1),se===null){let ue="webgl2";if(se=Ie(ue,H),se===null)throw Ie(ue)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(H){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",zt,!1),Ke("WebGLRenderer: "+H.message),H}function ze(){Ue=new Hm(se),Ue.init(),Ne=new Rg(se,Ue),G=new Dm(se,Ue,e,Ne),w=new Eg(se,Ue),G.reversedDepthBuffer&&u&&w.buffers.depth.setReversed(!0),X=se.createFramebuffer(),z=se.createFramebuffer(),x=se.createFramebuffer(),le=new Xm(se),fe=new fg,de=new Cg(se,Ue,w,fe,G,Ne,le),Ce=new Gm(R),Pe=new Yd(se),Fe=new Pm(se,Pe),be=new Wm(se,Pe,le,Fe),Ae=new $m(se,be,Pe,Fe,le),ae=new Ym(se,G,de),Le=new Nm(fe),J=new dg(R,Ce,Ue,G,Fe,Le),me=new Dg(R,fe),ge=new mg,Ee=new bg(Ue),ke=new Im(R,Ce,w,Ae,c,l),De=new Ag(R,Ae,G),Re=new Ng(se,le,G,w),Se=new Lm(se,Ue,le),_e=new qm(se,Ue,le),le.programs=J.programs,R.capabilities=G,R.extensions=Ue,R.properties=fe,R.renderLists=ge,R.shadowMap=De,R.state=w,R.info=le}I!==tn&&(M=new Jm(I,t.width,t.height,o,s,a));let Oe=new Vl(R,se);this.xr=Oe,this.getContext=function(){return se},this.getContextAttributes=function(){return se.getContextAttributes()},this.forceContextLoss=function(){let H=Ue.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=Ue.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(H){H!==void 0&&(D=H,this.setSize(B,k,!1))},this.getSize=function(H){return H.set(B,k)},this.setSize=function(H,ue,we=!0){if(Oe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}B=H,k=ue,t.width=Math.floor(H*D),t.height=Math.floor(ue*D),we===!0&&(t.style.width=H+"px",t.style.height=ue+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,H,ue)},this.getDrawingBufferSize=function(H){return H.set(B*D,k*D).floor()},this.setDrawingBufferSize=function(H,ue,we){B=H,k=ue,D=we,t.width=Math.floor(H*we),t.height=Math.floor(ue*we),this.setViewport(0,0,H,ue)},this.setEffects=function(H){if(I===tn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(H){for(let ue=0;ue<H.length;ue++)if(H[ue].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(H||[])},this.getCurrentViewport=function(H){return H.copy(W)},this.getViewport=function(H){return H.copy(K)},this.setViewport=function(H,ue,we,xe){H.isVector4?K.set(H.x,H.y,H.z,H.w):K.set(H,ue,we,xe),w.viewport(W.copy(K).multiplyScalar(D).round())},this.getScissor=function(H){return H.copy(A)},this.setScissor=function(H,ue,we,xe){H.isVector4?A.set(H.x,H.y,H.z,H.w):A.set(H,ue,we,xe),w.scissor(C.copy(A).multiplyScalar(D).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(H){w.setScissorTest(U=H)},this.setOpaqueSort=function(H){j=H},this.setTransparentSort=function(H){ne=H},this.getClearColor=function(H){return H.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(H=!0,ue=!0,we=!0){let xe=0;if(H){let ye=!1;if(P!==null){let He=P.texture.format;ye=v.has(He)}if(ye){let He=P.texture.type,qe=p.has(He),Ge=ke.getClearColor(),Xe=ke.getClearAlpha(),$e=Ge.r,nt=Ge.g,at=Ge.b;qe?(V[0]=$e,V[1]=nt,V[2]=at,V[3]=Xe,se.clearBufferuiv(se.COLOR,0,V)):(Y[0]=$e,Y[1]=nt,Y[2]=at,Y[3]=Xe,se.clearBufferiv(se.COLOR,0,Y))}else xe|=se.COLOR_BUFFER_BIT}ue&&(xe|=se.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),we&&(xe|=se.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),xe!==0&&se.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(H){H.setRenderer(this),ee=H},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",zt,!1),ke.dispose(),ge.dispose(),Ee.dispose(),fe.dispose(),Ce.dispose(),Ae.dispose(),Fe.dispose(),Re.dispose(),J.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",jl),Oe.removeEventListener("sessionend",Kl),Ei.stop()};function Ze(H){H.preventDefault(),Os("WebGLRenderer: Context Lost."),L=!0}function tt(){Os("WebGLRenderer: Context Restored."),L=!1;let H=le.autoReset,ue=De.enabled,we=De.autoUpdate,xe=De.needsUpdate,ye=De.type;ze(),le.autoReset=H,De.enabled=ue,De.autoUpdate=we,De.needsUpdate=xe,De.type=ye}function zt(H){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function vn(H){let ue=H.target;ue.removeEventListener("dispose",vn),_o(ue)}function _o(H){bo(H),fe.remove(H)}function bo(H){let ue=fe.get(H).programs;ue!==void 0&&(ue.forEach(function(we){J.releaseProgram(we)}),H.isShaderMaterial&&J.releaseShaderCache(H))}this.renderBufferDirect=function(H,ue,we,xe,ye,He){ue===null&&(ue=ce);let qe=ye.isMesh&&ye.matrixWorld.determinantAffine()<0,Ge=Gu(H,ue,we,xe,ye);w.setMaterial(xe,qe);let Xe=we.index,$e=1;if(xe.wireframe===!0){if(Xe=be.getWireframeAttribute(we),Xe===void 0)return;$e=2}let nt=we.drawRange,at=we.attributes.position,Ye=nt.start*$e,ft=(nt.start+nt.count)*$e;He!==null&&(Ye=Math.max(Ye,He.start*$e),ft=Math.min(ft,(He.start+He.count)*$e)),Xe!==null?(Ye=Math.max(Ye,0),ft=Math.min(ft,Xe.count)):at!=null&&(Ye=Math.max(Ye,0),ft=Math.min(ft,at.count));let Ut=ft-Ye;if(Ut<0||Ut===1/0)return;Fe.setup(ye,xe,Ge,we,Xe);let Et,Mt=Se;if(Xe!==null&&(Et=Pe.get(Xe),Mt=_e,Mt.setIndex(Et)),ye.isMesh)xe.wireframe===!0?(w.setLineWidth(xe.wireframeLinewidth*pe()),Mt.setMode(se.LINES)):Mt.setMode(se.TRIANGLES);else if(ye.isLine){let Gt=xe.linewidth;Gt===void 0&&(Gt=1),w.setLineWidth(Gt*pe()),ye.isLineSegments?Mt.setMode(se.LINES):ye.isLineLoop?Mt.setMode(se.LINE_LOOP):Mt.setMode(se.LINE_STRIP)}else ye.isPoints?Mt.setMode(se.POINTS):ye.isSprite&&Mt.setMode(se.TRIANGLES);if(ye.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))Mt.renderMultiDraw(ye._multiDrawStarts,ye._multiDrawCounts,ye._multiDrawCount);else{let Gt=ye._multiDrawStarts,We=ye._multiDrawCounts,Jt=ye._multiDrawCount,lt=Xe?Pe.get(Xe).bytesPerElement:1,xn=fe.get(xe).currentProgram.getUniforms();for(let Un=0;Un<Jt;Un++)xn.setValue(se,"_gl_DrawID",Un),Mt.render(Gt[Un]/lt,We[Un])}else if(ye.isInstancedMesh)Mt.renderInstances(Ye,Ut,ye.count);else if(we.isInstancedBufferGeometry){let Gt=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,We=Math.min(we.instanceCount,Gt);Mt.renderInstances(Ye,Ut,We)}else Mt.render(Ye,Ut)};function on(H,ue,we,xe){ee!==null&&H.isNodeMaterial&&ee.setObject(xe,H),Q===!0&&Le.setState(H,we,!1),H.transparent===!0&&H.side===Rt&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,Sa(H,ue,xe),H.side=bi,H.needsUpdate=!0,Sa(H,ue,xe),H.side=Rt):Sa(H,ue,xe)}this.compile=function(H,ue,we=null){we===null&&(we=H),ee!==null&&ee.renderStart(H,ue,we),E=Ee.get(we),E.init(ue),d.push(E),we.traverseVisible(function(ye){ye.isLight&&ye.layers.test(ue.layers)&&(E.pushLight(ye),ye.castShadow&&E.pushShadow(ye))}),H!==we&&H.traverseVisible(function(ye){ye.isLight&&ye.layers.test(ue.layers)&&(E.pushLight(ye),ye.castShadow&&E.pushShadow(ye))}),E.setupLights(),ee!==null&&ee.updateLights(E.state.lightsArray),oe=this.localClippingEnabled,Q=Le.init(this.clippingPlanes,oe),Q===!0&&Le.setGlobalState(this.clippingPlanes,ue),ee!==null&&De.render(E.state.shadowsArray,we,ue);let xe=new Set;return H.traverse(function(ye){if(!(ye.isMesh||ye.isPoints||ye.isLine||ye.isSprite))return;let He=ye.material;if(He)if(Array.isArray(He))for(let qe=0;qe<He.length;qe++){let Ge=He[qe];on(Ge,we,ue,ye),xe.add(Ge)}else on(He,we,ue,ye),xe.add(He)}),E=d.pop(),ee!==null&&ee.renderEnd(),xe},this.compileAsync=function(H,ue,we=null){let xe=this.compile(H,ue,we);return new Promise(ye=>{function He(){if(xe.forEach(function(qe){let Xe=fe.get(qe).currentProgram;(Xe===void 0||Xe.isReady())&&xe.delete(qe)}),xe.size===0){ye(H);return}setTimeout(He,10)}Ue.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Mo=null;function Bu(H){Mo&&Mo(H)}function jl(){Ei.stop()}function Kl(){Ei.start()}let Ei=new zh;Ei.setAnimationLoop(Bu),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(H){Mo=H,Oe.setAnimationLoop(H),H===null?Ei.stop():Ei.start()},Oe.addEventListener("sessionstart",jl),Oe.addEventListener("sessionend",Kl),this.render=function(H,ue){if(ue!==void 0&&ue.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;ee!==null&&ee.renderStart(H,ue);let we=Oe.enabled===!0&&Oe.isPresenting===!0,xe=M!==null&&(P===null||we)&&M.begin(R,P);if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(ue),ue=Oe.getCamera()),H.isScene===!0&&H.onBeforeRender(R,H,ue,P),E=Ee.get(H,d.length),E.init(ue),E.state.textureUnits=de.getTextureUnits(),d.push(E),ie.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),$.setFromProjectionMatrix(ie,In,ue.reversedDepth),oe=this.localClippingEnabled,Q=Le.init(this.clippingPlanes,oe),F=ge.get(H,_.length),F.init(),_.push(F),Oe.enabled===!0&&Oe.isPresenting===!0){let qe=R.xr.getDepthSensingMesh();qe!==null&&So(qe,ue,-1/0,R.sortObjects)}So(H,ue,0,R.sortObjects),F.finish(),ee!==null&&ee.updateLights(E.state.lightsArray),R.sortObjects===!0&&F.sort(j,ne),Me=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,Me&&ke.addToRenderList(F,H),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Q===!0&&Le.beginShadows();let ye=E.state.shadowsArray;if(De.render(ye,H,ue),Q===!0&&Le.endShadows(),(xe&&M.hasRenderPass())===!1){let qe=F.opaque,Ge=F.transmissive;if(E.setupLights(),ue.isArrayCamera){let Xe=ue.cameras;if(Ge.length>0)for(let $e=0,nt=Xe.length;$e<nt;$e++){let at=Xe[$e];ec(qe,Ge,H,at)}Me&&ke.render(H);for(let $e=0,nt=Xe.length;$e<nt;$e++){let at=Xe[$e];Ql(F,H,at,at.viewport)}}else Ge.length>0&&ec(qe,Ge,H,ue),Me&&ke.render(H),Ql(F,H,ue)}P!==null&&y===0&&(de.updateMultisampleRenderTarget(P),de.updateRenderTargetMipmap(P)),xe&&M.end(R),H.isScene===!0&&H.onAfterRender(R,H,ue),Fe.resetDefaultState(),N=-1,q=null,d.pop(),d.length>0?(E=d[d.length-1],de.setTextureUnits(E.state.textureUnits),Q===!0&&Le.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?F=_[_.length-1]:F=null,ee!==null&&ee.renderEnd()};function So(H,ue,we,xe){if(H.visible===!1)return;if(H.layers.test(ue.layers)){if(H.isGroup)we=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(ue);else if(H.isLightProbeGrid)E.pushLightProbeGrid(H);else if(H.isLight)E.pushLight(H),H.castShadow&&E.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||H.intersectsFrustum($)){xe&&he.setFromMatrixPosition(H.matrixWorld).applyMatrix4(ie);let qe=Ae.update(H),Ge=H.material;Ge.visible&&F.push(H,qe,Ge,we,he.z,null,ue)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||H.intersectsFrustum($))){let qe=Ae.update(H),Ge=H.material;if(xe&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),he.copy(H.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),he.copy(qe.boundingSphere.center)),he.applyMatrix4(H.matrixWorld).applyMatrix4(ie)),Array.isArray(Ge)){let Xe=qe.groups;for(let $e=0,nt=Xe.length;$e<nt;$e++){let at=Xe[$e],Ye=Ge[at.materialIndex];Ye&&Ye.visible&&F.push(H,qe,Ye,we,he.z,at,ue)}}else Ge.visible&&F.push(H,qe,Ge,we,he.z,null,ue)}}let He=H.children;for(let qe=0,Ge=He.length;qe<Ge;qe++)So(He[qe],ue,we,xe)}function Ql(H,ue,we,xe){let{opaque:ye,transmissive:He,transparent:qe}=H;E.setupLightsView(we),Q===!0&&Le.setGlobalState(R.clippingPlanes,we),xe&&w.viewport(W.copy(xe)),ye.length>0&&Ma(ye,ue,we),He.length>0&&Ma(He,ue,we),qe.length>0&&Ma(qe,ue,we),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function ec(H,ue,we,xe){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[xe.id]===void 0){let Ye=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[xe.id]=new Yt(1,1,{generateMipmaps:!0,type:Ye?fn:tn,minFilter:wn,samples:Math.max(4,G.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let He=E.state.transmissionRenderTarget[xe.id],qe=xe.viewport||W;He.setSize(qe.z*R.transmissionResolutionScale,qe.w*R.transmissionResolutionScale);let Ge=R.getRenderTarget(),Xe=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(He),R.getClearColor(Z),S=R.getClearAlpha(),S<1&&R.setClearColor(16777215,.5),R.clear(),Me&&ke.render(we);let nt=R.toneMapping;R.toneMapping=Ln;let at=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),E.setupLightsView(xe),Q===!0&&Le.setGlobalState(R.clippingPlanes,xe),Ma(H,we,xe),de.updateMultisampleRenderTarget(He),de.updateRenderTargetMipmap(He),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ft=0,Ut=ue.length;ft<Ut;ft++){let Et=ue[ft],{object:Mt,geometry:Gt,material:We,group:Jt}=Et;if(We.side===Rt&&Mt.layers.test(xe.layers)){let lt=We.side;We.side=en,We.needsUpdate=!0,tc(Mt,we,xe,Gt,We,Jt),We.side=lt,We.needsUpdate=!0,Ye=!0}}Ye===!0&&(de.updateMultisampleRenderTarget(He),de.updateRenderTargetMipmap(He))}R.setRenderTarget(Ge,Xe,$e),R.setClearColor(Z,S),at!==void 0&&(xe.viewport=at),R.toneMapping=nt}function Ma(H,ue,we){let xe=ue.isScene===!0?ue.overrideMaterial:null;for(let ye=0,He=H.length;ye<He;ye++){let qe=H[ye],{object:Ge,geometry:Xe,group:$e}=qe,nt=qe.material;nt.allowOverride===!0&&xe!==null&&(nt=xe),Ge.layers.test(we.layers)&&tc(Ge,ue,we,Xe,nt,$e)}}function tc(H,ue,we,xe,ye,He){ee!==null&&ye.isNodeMaterial&&ee.setObject(H,ye),H.onBeforeRender(R,ue,we,xe,ye,He),H.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),ye.onBeforeRender(R,ue,we,xe,H,He),ye.transparent===!0&&ye.side===Rt&&ye.forceSinglePass===!1?(ye.side=en,ye.needsUpdate=!0,R.renderBufferDirect(we,ue,xe,ye,H,He),ye.side=bi,ye.needsUpdate=!0,R.renderBufferDirect(we,ue,xe,ye,H,He),ye.side=Rt):R.renderBufferDirect(we,ue,xe,ye,H,He),H.onAfterRender(R,ue,we,xe,ye,He)}function Sa(H,ue,we){ue.isScene!==!0&&(ue=ce);let xe=fe.get(H),ye=E.state.lights,He=E.state.shadowsArray,qe=ye.state.version,Ge=J.getParameters(H,ye.state,He,ue,we,E.state.lightProbeGridArray),Xe=J.getProgramCacheKey(Ge),$e=xe.programs;xe.environment=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?ue.environment:null,xe.fog=ue.fog;let nt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap;xe.envMap=Ce.get(H.envMap||xe.environment,nt),xe.envMapRotation=xe.environment!==null&&H.envMap===null?ue.environmentRotation:H.envMapRotation,$e===void 0&&(H.addEventListener("dispose",vn),$e=new Map,xe.programs=$e);let at=$e.get(Xe);if(at!==void 0){if(xe.currentProgram===at&&xe.lightsStateVersion===qe)return ic(H,Ge),at}else Ge.uniforms=J.getUniforms(H),ee!==null&&H.isNodeMaterial&&ee.build(H,we,Ge),H.onBeforeCompile(Ge,R),at=J.acquireProgram(Ge,Xe),$e.set(Xe,at),xe.uniforms=Ge.uniforms;let Ye=xe.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Ye.clippingPlanes=Le.uniform),ic(H,Ge),xe.needsLights=Wu(H),xe.lightsStateVersion=qe,xe.needsLights&&(Ye.ambientLightColor.value=ye.state.ambient,Ye.lightProbe.value=ye.state.probe,Ye.sunLights.value=ye.state.sun,Ye.sunLightShadows.value=ye.state.sunShadow,Ye.directionalLights.value=ye.state.directional,Ye.directionalLightShadows.value=ye.state.directionalShadow,Ye.spotLights.value=ye.state.spot,Ye.spotLightShadows.value=ye.state.spotShadow,Ye.rectAreaLights.value=ye.state.rectArea,Ye.ltc_1.value=ye.state.rectAreaLTC1,Ye.ltc_2.value=ye.state.rectAreaLTC2,Ye.pointLights.value=ye.state.point,Ye.pointLightShadows.value=ye.state.pointShadow,Ye.hemisphereLights.value=ye.state.hemi,Ye.sunShadowMatrix.value=ye.state.sunShadowMatrix,Ye.sunShadowCascade.value=ye.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ye.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ye.state.spotLightMatrix,Ye.spotLightMap.value=ye.state.spotLightMap,Ye.pointShadowMatrix.value=ye.state.pointShadowMatrix),xe.lightProbeGrid=E.state.lightProbeGridArray.length>0,xe.currentProgram=at,xe.uniformsList=null,at}function nc(H){if(H.uniformsList===null){let ue=H.currentProgram.getUniforms();H.uniformsList=ws.seqWithValue(ue.seq,H.uniforms)}return H.uniformsList}function ic(H,ue){let we=fe.get(H);we.outputColorSpace=ue.outputColorSpace,we.batching=ue.batching,we.batchingColor=ue.batchingColor,we.instancing=ue.instancing,we.instancingColor=ue.instancingColor,we.instancingMorph=ue.instancingMorph,we.skinning=ue.skinning,we.morphTargets=ue.morphTargets,we.morphNormals=ue.morphNormals,we.morphColors=ue.morphColors,we.morphTargetsCount=ue.morphTargetsCount,we.numClippingPlanes=ue.numClippingPlanes,we.numIntersection=ue.numClipIntersection,we.vertexAlphas=ue.vertexAlphas,we.vertexTangents=ue.vertexTangents,we.toneMapping=ue.toneMapping}function Vu(H,ue){if(H.length===0)return null;if(H.length===1)return H[0].texture!==null?H[0]:null;T.setFromMatrixPosition(ue.matrixWorld);for(let we=0,xe=H.length;we<xe;we++){let ye=H[we];if(ye.texture!==null&&ye.boundingBox.containsPoint(T))return ye}return null}function Gu(H,ue,we,xe,ye){ue.isScene!==!0&&(ue=ce),de.resetTextureUnits();let He=ue.fog,qe=xe.isMeshStandardMaterial||xe.isMeshLambertMaterial||xe.isMeshPhongMaterial?ue.environment:null,Ge=P===null?R.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:rt.workingColorSpace,Xe=xe.isMeshStandardMaterial||xe.isMeshLambertMaterial&&!xe.envMap||xe.isMeshPhongMaterial&&!xe.envMap,$e=Ce.get(xe.envMap||qe,Xe),nt=xe.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,at=!!we.attributes.tangent&&(!!xe.normalMap||xe.anisotropy>0),Ye=!!we.morphAttributes.position,ft=!!we.morphAttributes.normal,Ut=!!we.morphAttributes.color,Et=Ln;xe.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Et=R.toneMapping);let Mt=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,Gt=Mt!==void 0?Mt.length:0,We=fe.get(xe),Jt=E.state.lights;if(Q===!0&&(oe===!0||H!==q)){let wt=H===q&&xe.id===N;Le.setState(xe,H,wt)}let lt=!1;xe.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Jt.state.version||We.outputColorSpace!==Ge||ye.isBatchedMesh&&We.batching===!1||!ye.isBatchedMesh&&We.batching===!0||ye.isBatchedMesh&&We.batchingColor===!0&&ye._colorsTexture===null||ye.isBatchedMesh&&We.batchingColor===!1&&ye._colorsTexture!==null||ye.isInstancedMesh&&We.instancing===!1||!ye.isInstancedMesh&&We.instancing===!0||ye.isSkinnedMesh&&We.skinning===!1||!ye.isSkinnedMesh&&We.skinning===!0||ye.isInstancedMesh&&We.instancingColor===!0&&ye.instanceColor===null||ye.isInstancedMesh&&We.instancingColor===!1&&ye.instanceColor!==null||ye.isInstancedMesh&&We.instancingMorph===!0&&ye.morphTexture===null||ye.isInstancedMesh&&We.instancingMorph===!1&&ye.morphTexture!==null||We.envMap!==$e||xe.fog===!0&&We.fog!==He||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Le.numPlanes||We.numIntersection!==Le.numIntersection)||We.vertexAlphas!==nt||We.vertexTangents!==at||We.morphTargets!==Ye||We.morphNormals!==ft||We.morphColors!==Ut||We.toneMapping!==Et||We.morphTargetsCount!==Gt||!!We.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(lt=!0):(lt=!0,We.__version=xe.version);let xn=We.currentProgram;lt===!0&&(xn=Sa(xe,ue,ye),ee&&xe.isNodeMaterial&&ee.onUpdateProgram(xe,xn,We));let Un=!1,ni=!1,$i=!1,xt=xn.getUniforms(),Dt=We.uniforms;if(w.useProgram(xn.program)&&(Un=!0,ni=!0,$i=!0),xe.id!==N&&(N=xe.id,ni=!0),We.needsLights){let wt=Vu(E.state.lightProbeGridArray,ye);We.lightProbeGrid!==wt&&(We.lightProbeGrid=wt,ni=!0)}if(Un||q!==H){w.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),xt.setValue(se,"projectionMatrix",H.projectionMatrix),xt.setValue(se,"viewMatrix",H.matrixWorldInverse);let si=xt.map.cameraPosition;si!==void 0&&si.setValue(se,re.setFromMatrixPosition(H.matrixWorld)),G.logarithmicDepthBuffer&&xt.setValue(se,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(xe.isMeshPhongMaterial||xe.isMeshToonMaterial||xe.isMeshLambertMaterial||xe.isMeshBasicMaterial||xe.isMeshStandardMaterial||xe.isShaderMaterial)&&xt.setValue(se,"isOrthographic",H.isOrthographicCamera===!0),q!==H&&(q=H,ni=!0,$i=!0)}if(We.needsLights&&(Jt.state.sunShadowMap.length>0&&xt.setValue(se,"sunShadowMap",Jt.state.sunShadowMap,de),Jt.state.directionalShadowMap.length>0&&xt.setValue(se,"directionalShadowMap",Jt.state.directionalShadowMap,de),Jt.state.spotShadowMap.length>0&&xt.setValue(se,"spotShadowMap",Jt.state.spotShadowMap,de),Jt.state.pointShadowMap.length>0&&xt.setValue(se,"pointShadowMap",Jt.state.pointShadowMap,de)),ye.isSkinnedMesh){xt.setOptional(se,ye,"bindMatrix"),xt.setOptional(se,ye,"bindMatrixInverse");let wt=ye.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),xt.setValue(se,"boneTexture",wt.boneTexture,de))}ye.isBatchedMesh&&(xt.setOptional(se,ye,"batchingTexture"),xt.setValue(se,"batchingTexture",ye._matricesTexture,de),xt.setOptional(se,ye,"batchingIdTexture"),xt.setValue(se,"batchingIdTexture",ye._indirectTexture,de),xt.setOptional(se,ye,"batchingColorTexture"),ye._colorsTexture!==null&&xt.setValue(se,"batchingColorTexture",ye._colorsTexture,de));let ii=we.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ae.update(ye,we,xn),(ni||We.receiveShadow!==ye.receiveShadow)&&(We.receiveShadow=ye.receiveShadow,xt.setValue(se,"receiveShadow",ye.receiveShadow)),(xe.isMeshStandardMaterial||xe.isMeshLambertMaterial||xe.isMeshPhongMaterial)&&xe.envMap===null&&ue.environment!==null&&(Dt.envMapIntensity.value=ue.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=Fg()),ni){if(xt.setValue(se,"toneMappingExposure",R.toneMappingExposure),We.needsLights&&Hu(Dt,$i),He&&xe.fog===!0&&me.refreshFogUniforms(Dt,He),me.refreshMaterialUniforms(Dt,xe,D,k,E.state.transmissionRenderTarget[H.id]),We.needsLights&&We.lightProbeGrid){let wt=We.lightProbeGrid;Dt.probesSH.value=wt.texture,Dt.probesMin.value.copy(wt.boundingBox.min),Dt.probesMax.value.copy(wt.boundingBox.max),Dt.probesResolution.value.copy(wt.resolution)}ws.upload(se,nc(We),Dt,de)}if(xe.isShaderMaterial&&xe.uniformsNeedUpdate===!0&&(ws.upload(se,nc(We),Dt,de),xe.uniformsNeedUpdate=!1),xe.isSpriteMaterial&&xt.setValue(se,"center",ye.center),xt.setValue(se,"modelViewMatrix",ye.modelViewMatrix),xt.setValue(se,"normalMatrix",ye.normalMatrix),xt.setValue(se,"modelMatrix",ye.matrixWorld),xe.uniformsGroups!==void 0){let wt=xe.uniformsGroups;for(let si=0,Zi=wt.length;si<Zi;si++){let ac=wt[si];Re.update(ac,xn),Re.bind(ac,xn)}}return xn}function Hu(H,ue){H.ambientLightColor.needsUpdate=ue,H.lightProbe.needsUpdate=ue,H.sunLights.needsUpdate=ue,H.sunLightShadows.needsUpdate=ue,H.directionalLights.needsUpdate=ue,H.directionalLightShadows.needsUpdate=ue,H.pointLights.needsUpdate=ue,H.pointLightShadows.needsUpdate=ue,H.spotLights.needsUpdate=ue,H.spotLightShadows.needsUpdate=ue,H.rectAreaLights.needsUpdate=ue,H.hemisphereLights.needsUpdate=ue}function Wu(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(H,ue,we){let xe=fe.get(H);xe.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),fe.get(H.texture).__webglTexture=ue,fe.get(H.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:we,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,ue){let we=fe.get(H);we.__webglFramebuffer=ue,we.__useDefaultFramebuffer=ue===void 0},this.setRenderTarget=function(H,ue=0,we=0){P=H,g=ue,y=we;let xe=null,ye=!1,He=!1;if(H){let Ge=fe.get(H);if(Ge.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(se.FRAMEBUFFER,Ge.__webglFramebuffer),W.copy(H.viewport),C.copy(H.scissor),O=H.scissorTest,w.viewport(W),w.scissor(C),w.setScissorTest(O),N=-1;return}else if(Ge.__webglFramebuffer===void 0)de.setupRenderTarget(H);else if(Ge.__hasExternalTextures)de.rebindTextures(H,fe.get(H.texture).__webglTexture,fe.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let nt=H.depthTexture;if(Ge.__boundDepthTexture!==nt){if(nt!==null&&fe.has(nt)&&(H.width!==nt.image.width||H.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(H)}}let Xe=H.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(He=!0);let $e=fe.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray($e[ue])?xe=$e[ue][we]:xe=$e[ue],ye=!0):H.samples>0&&de.useMultisampledRTT(H)===!1?xe=fe.get(H).__webglMultisampledFramebuffer:Array.isArray($e)?xe=$e[we]:xe=$e,W.copy(H.viewport),C.copy(H.scissor),O=H.scissorTest}else W.copy(K).multiplyScalar(D).floor(),C.copy(A).multiplyScalar(D).floor(),O=U;if(we!==0&&(xe=X),w.bindFramebuffer(se.FRAMEBUFFER,xe)&&w.drawBuffers(H,xe),w.viewport(W),w.scissor(C),w.setScissorTest(O),ye){let Ge=fe.get(H.texture);se.framebufferTexture2D(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge.__webglTexture,we)}else if(He){let Ge=ue;for(let Xe=0;Xe<H.textures.length;Xe++){let $e=fe.get(H.textures[Xe]);se.framebufferTextureLayer(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,we,Ge)}}else if(H!==null&&we!==0){let Ge=fe.get(H.texture);se.framebufferTexture2D(se.FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_2D,Ge.__webglTexture,we)}N=-1};function sc(H){let ue=fe.get(H);return(ue.__readFormat!==H.format||ue.__readType!==H.type)&&(ue.__readFormat=H.format,ue.__readType=H.type,ue.__formatReadable=G.textureFormatReadable(H.format),ue.__typeReadable=G.textureTypeReadable(H.type)),ue}this.readRenderTargetPixels=function(H,ue,we,xe,ye,He,qe,Ge=0){if(!(H&&H.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=fe.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&qe!==void 0&&(Xe=Xe[qe]),Xe){w.bindFramebuffer(se.FRAMEBUFFER,Xe);try{let $e=H.textures[Ge],nt=$e.format,at=$e.type;H.textures.length>1&&se.readBuffer(se.COLOR_ATTACHMENT0+Ge);let Ye=sc($e);if(Ye.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ue>=0&&ue<=H.width-xe&&we>=0&&we<=H.height-ye&&se.readPixels(ue,we,xe,ye,Ne.convert(nt),Ne.convert(at),He)}finally{let $e=P!==null?fe.get(P).__webglFramebuffer:null;w.bindFramebuffer(se.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(H,ue,we,xe,ye,He,qe,Ge=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=fe.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&qe!==void 0&&(Xe=Xe[qe]),Xe)if(ue>=0&&ue<=H.width-xe&&we>=0&&we<=H.height-ye){w.bindFramebuffer(se.FRAMEBUFFER,Xe);let $e=H.textures[Ge],nt=$e.format,at=$e.type;H.textures.length>1&&se.readBuffer(se.COLOR_ATTACHMENT0+Ge);let Ye=sc($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=se.createBuffer();se.bindBuffer(se.PIXEL_PACK_BUFFER,ft),se.bufferData(se.PIXEL_PACK_BUFFER,He.byteLength,se.STREAM_READ),se.readPixels(ue,we,xe,ye,Ne.convert(nt),Ne.convert(at),0),se.bindBuffer(se.PIXEL_PACK_BUFFER,null);let Ut=P!==null?fe.get(P).__webglFramebuffer:null;w.bindFramebuffer(se.FRAMEBUFFER,Ut);let Et=se.fenceSync(se.SYNC_GPU_COMMANDS_COMPLETE,0);return se.flush(),await oh(se,Et,4),se.bindBuffer(se.PIXEL_PACK_BUFFER,ft),se.getBufferSubData(se.PIXEL_PACK_BUFFER,0,He),se.bindBuffer(se.PIXEL_PACK_BUFFER,null),se.deleteBuffer(ft),se.deleteSync(Et),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,ue=null,we=0){let xe=Math.pow(2,-we),ye=Math.floor(H.image.width*xe),He=Math.floor(H.image.height*xe),qe=ue!==null?ue.x:0,Ge=ue!==null?ue.y:0;de.setTexture2D(H,0),se.copyTexSubImage2D(se.TEXTURE_2D,we,0,0,qe,Ge,ye,He),w.unbindTexture()},this.copyTextureToTexture=function(H,ue,we=null,xe=null,ye=0,He=0){let qe,Ge,Xe,$e,nt,at,Ye,ft,Ut,Et=H.isCompressedTexture?H.mipmaps[He]:H.image;if(we!==null)qe=we.max.x-we.min.x,Ge=we.max.y-we.min.y,Xe=we.isBox3?we.max.z-we.min.z:1,$e=we.min.x,nt=we.min.y,at=we.isBox3?we.min.z:0;else{let Dt=Math.pow(2,-ye);qe=Math.floor(Et.width*Dt),Ge=Math.floor(Et.height*Dt),H.isDataArrayTexture?Xe=Et.depth:H.isData3DTexture?Xe=Math.floor(Et.depth*Dt):Xe=1,$e=0,nt=0,at=0}xe!==null?(Ye=xe.x,ft=xe.y,Ut=xe.z):(Ye=0,ft=0,Ut=0);let Mt=Ne.convert(ue.format),Gt=Ne.convert(ue.type),We;ue.isData3DTexture?(de.setTexture3D(ue,0),We=se.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(de.setTexture2DArray(ue,0),We=se.TEXTURE_2D_ARRAY):(de.setTexture2D(ue,0),We=se.TEXTURE_2D),w.activeTexture(se.TEXTURE0),w.pixelStorei(se.UNPACK_FLIP_Y_WEBGL,ue.flipY),w.pixelStorei(se.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),w.pixelStorei(se.UNPACK_ALIGNMENT,ue.unpackAlignment);let Jt=w.getParameter(se.UNPACK_ROW_LENGTH),lt=w.getParameter(se.UNPACK_IMAGE_HEIGHT),xn=w.getParameter(se.UNPACK_SKIP_PIXELS),Un=w.getParameter(se.UNPACK_SKIP_ROWS),ni=w.getParameter(se.UNPACK_SKIP_IMAGES);w.pixelStorei(se.UNPACK_ROW_LENGTH,Et.width),w.pixelStorei(se.UNPACK_IMAGE_HEIGHT,Et.height),w.pixelStorei(se.UNPACK_SKIP_PIXELS,$e),w.pixelStorei(se.UNPACK_SKIP_ROWS,nt),w.pixelStorei(se.UNPACK_SKIP_IMAGES,at);let $i=H.isDataArrayTexture||H.isData3DTexture,xt=ue.isDataArrayTexture||ue.isData3DTexture;if(H.isDepthTexture){let Dt=fe.get(H),ii=fe.get(ue),wt=fe.get(Dt.__renderTarget),si=fe.get(ii.__renderTarget);w.bindFramebuffer(se.READ_FRAMEBUFFER,wt.__webglFramebuffer),w.bindFramebuffer(se.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let Zi=0;Zi<Xe;Zi++)$i&&(se.framebufferTextureLayer(se.READ_FRAMEBUFFER,se.COLOR_ATTACHMENT0,fe.get(H).__webglTexture,ye,at+Zi),se.framebufferTextureLayer(se.DRAW_FRAMEBUFFER,se.COLOR_ATTACHMENT0,fe.get(ue).__webglTexture,He,Ut+Zi)),se.blitFramebuffer($e,nt,qe,Ge,Ye,ft,qe,Ge,se.DEPTH_BUFFER_BIT,se.NEAREST);w.bindFramebuffer(se.READ_FRAMEBUFFER,null),w.bindFramebuffer(se.DRAW_FRAMEBUFFER,null)}else if(ye!==0||H.isRenderTargetTexture||fe.has(H)){let Dt=fe.get(H),ii=fe.get(ue);w.bindFramebuffer(se.READ_FRAMEBUFFER,z),w.bindFramebuffer(se.DRAW_FRAMEBUFFER,x);for(let wt=0;wt<Xe;wt++)$i?se.framebufferTextureLayer(se.READ_FRAMEBUFFER,se.COLOR_ATTACHMENT0,Dt.__webglTexture,ye,at+wt):se.framebufferTexture2D(se.READ_FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_2D,Dt.__webglTexture,ye),xt?se.framebufferTextureLayer(se.DRAW_FRAMEBUFFER,se.COLOR_ATTACHMENT0,ii.__webglTexture,He,Ut+wt):se.framebufferTexture2D(se.DRAW_FRAMEBUFFER,se.COLOR_ATTACHMENT0,se.TEXTURE_2D,ii.__webglTexture,He),ye!==0?se.blitFramebuffer($e,nt,qe,Ge,Ye,ft,qe,Ge,se.COLOR_BUFFER_BIT,se.NEAREST):xt?se.copyTexSubImage3D(We,He,Ye,ft,Ut+wt,$e,nt,qe,Ge):se.copyTexSubImage2D(We,He,Ye,ft,$e,nt,qe,Ge);w.bindFramebuffer(se.READ_FRAMEBUFFER,null),w.bindFramebuffer(se.DRAW_FRAMEBUFFER,null)}else xt?H.isDataTexture||H.isData3DTexture?se.texSubImage3D(We,He,Ye,ft,Ut,qe,Ge,Xe,Mt,Gt,Et.data):ue.isCompressedArrayTexture?se.compressedTexSubImage3D(We,He,Ye,ft,Ut,qe,Ge,Xe,Mt,Et.data):se.texSubImage3D(We,He,Ye,ft,Ut,qe,Ge,Xe,Mt,Gt,Et):H.isDataTexture?se.texSubImage2D(se.TEXTURE_2D,He,Ye,ft,qe,Ge,Mt,Gt,Et.data):H.isCompressedTexture?se.compressedTexSubImage2D(se.TEXTURE_2D,He,Ye,ft,Et.width,Et.height,Mt,Et.data):se.texSubImage2D(se.TEXTURE_2D,He,Ye,ft,qe,Ge,Mt,Gt,Et);w.pixelStorei(se.UNPACK_ROW_LENGTH,Jt),w.pixelStorei(se.UNPACK_IMAGE_HEIGHT,lt),w.pixelStorei(se.UNPACK_SKIP_PIXELS,xn),w.pixelStorei(se.UNPACK_SKIP_ROWS,Un),w.pixelStorei(se.UNPACK_SKIP_IMAGES,ni),He===0&&ue.generateMipmaps&&se.generateMipmap(We),w.unbindTexture()},this.initRenderTarget=function(H){fe.get(H).__webglFramebuffer===void 0&&de.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?de.setTextureCube(H,0):H.isData3DTexture?de.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?de.setTexture2DArray(H,0):de.setTexture2D(H,0),w.unbindTexture()},this.resetState=function(){g=0,y=0,P=null,w.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var Tt=`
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
`,an=`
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
`;function qh(i){let{D:e,U:t,tex:n}=i,s=new vt;s.setAttribute("position",new It(e.gp,3)),s.setAttribute("nn",new It(e.gn,4,!0)),s.setAttribute("lv",new It(e.gl,1)),s.setIndex(new It(e.gi,1));let a=Tt+"in vec4 nn;in float lv;out vec3 vW,vN;out float vL;void main(){vW=position;vN=nn.xyz;vL=lv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",r=Tt+an+`
uniform sampler2D tCore,tMask,tRing,tFar,tLit,tGrs,tRok,tSnd;in vec3 vW,vN;in float vL;
vec4 vor(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;vec2 id=vec2(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=h22(n+g)*.8+.1;float d=length(g+o-f);if(d<a){b=a;a=d;id=n+g;}else if(d<b)b=d;}return vec4(a,b,h12(id),h12(id+9.));}
vec3 two(sampler2D t,vec2 p,float s){vec3 a=texture(t,p*s).rgb,b=texture(t,mat2(.8,.6,-.6,.8)*p*s*.37+.3).rgb;return mix(a,b,.42);}
void main(){
  vec2 u=cuv(vW.xz);vec3 n=normalize(vN);float cz=length(vW-uCam),px=length(fwidth(vW.xz))*1.35;vec3 alb;float depth=vL-vW.y;
  vec2 q=vW.xz;if(uWet<.5&&depth>.0){vec2 w=(texture(uRip,q*.11+uTime*.018).rg-.5)+(texture(uRip,q*.27-uTime*.03).rg-.5);q+=w*min(depth,2.)*.42*smoothstep(70.,8.,cz);u=cuv(q);} // the ripples bend what lies under them
  vec2 e=abs(vW.xz)-vec2(556.,636.);float core=smoothstep(3.,-14.,max(e.x,e.y));float sky=1.;vec3 M=vec3(0.,0.,0.);
  vec3 far=vec3(0.);if(core<1.){float r=smoothstep(1615.,1560.,max(abs(vW.x),abs(vW.z)));vec3 a=lin(texture(tFar,vW.xz/7200.+.5).rgb);if(r>0.)a=mix(a,lin(texture(tRing,vW.xz/3240.+.5).rgb),r);float t=fbm(vW.xz*.12);far=a*(.72+.56*t);}
  if(core>0.){alb=lin(texture(tCore,u).rgb);M=texture(tMask,u).rgb;alb=mix(alb,alb*vec3(1.02,1.40,.52)+vec3(.010,.022,.0),M.b*.75*smoothstep(.02,-.10,(M.r*255.-128.)/50.));sky=texture(uCanopy,cuv(vW.xz)).g;}
  float near=smoothstep(95.,18.,cz);float st=(M.r*255.-128.)/50.,di=(M.g*255.-128.)/50.;float jag=(vn(q*3.1)-.5)*.16;st=smoothstep(-.05,.06,st+jag*.6);di=smoothstep(-.35,.35,di+jag*2.2+(vn(q*.9)-.5)*.5);float lw=M.b*(1.-st)*(1.-di);float bump=0.;
  if(near>0.&&core>0.){vec3 d=vec3(1.);float hill=0.;
    if(depth>-.05){float pt=smoothstep(.50,.72,fbm(q*.23+4.));d=two(tSnd,q,.35)*1.75*(.86+.28*vn(q*1.7));vec4 v=vor(q*2.3+vn(q*2.)*.5),w=vor(q*6.1+3.);vec3 stn=two(tRok,q,.6)*2.*(.62+.55*v.z)*mix(.55,1.,smoothstep(.0,.30,v.y-v.x));stn=mix(stn,two(tRok,q,1.1)*2.1*(.6+.6*w.z)*mix(.6,1.,smoothstep(0.,.3,w.y-w.x)),step(.55,v.w));d=mix(d,stn,pt*.9);}
    else{
      if(st<1.){vec3 lt=two(tLit,q,.42)*2.35,gr=two(tGrs,q,.55)*2.2,sd=two(tSnd,q,.5)*vec3(1.55,1.62,1.75)*1.05;float gt=fbm(q*2.3);d=mix(lt,gr*(.72+.55*gt),lw);d=mix(d,mix(sd,two(tRok,q,.8)*2.,.35)*(.86+.3*vn(q*9.)),di);}
      if(st>0.){vec4 v=vor(q*vec2(1.35,1.35)+vn(q*.8)*.5);float j=mix(smoothstep(.015-px*.5,.085+px*.5,v.y-v.x),.88,smoothstep(.07,.30,px));vec3 s=(two(tRok,q,.7)*1.35+.42)*vec3(1.05,.97,.85)*(.76+.42*v.z)*mix(vec3(1.05,1.,.93),vec3(.95,1.,1.04),v.w);s=mix(vec3(.34,.40,.24),s,j);d=mix(d,s,st);bump=(j-1.)*.35*smoothstep(.09,.02,px);}
    }
    if(depth<0.){float g=dot(alb,vec3(.3,.6,.1));vec3 e=mix(vec3(.150,.118,.074),vec3(.085,.118,.030),smoothstep(.46,.66,fbm(q*.11+7.)));alb=mix(alb,e*(.75+g*3.2),near*(1.-st)*(1.-M.b)*(1.-di)*.72*smoothstep(.13,.05,g));} // earth and low green under the trees, where the air photo only sees leaves
    alb*=mix(vec3(1.),d,near*.92);
  }else if(core>0.)alb*=.93+.14*vn(q*.7);
  alb=mix(far,alb,core);
  if(near>0.){vec2 g=vec2(dFdx(bump),dFdy(bump));n=normalize(n-(dFdx(vW)*g.x+dFdy(vW)*g.y)/max(dot(dFdx(vW),dFdx(vW)),1e-5)*.02*near);}
  float s=shadow(vW,n,1.6);float w=sunIn(vW,vL);if(depth>0.)alb*=mix(1.,.78,sat(depth*3.));else if(depth>-.5&&vL>-50.)alb*=mix(.62,1.,sat(-depth*2.6-.1)); // wet edge
  vec3 L=uSunC*.3183*s*max(dot(n,uSun),0.)*w;float ao=mix(.30,1.,sky);L+=mix(uDn,uUp,.5+.5*n.y)*ao*(depth>0.?exp(-depth*.10):1.)*.95;
  vec3 c=alb*(L+lamps(vW));if(vL>-50.)c=through(c,vW,vL);fin(c,vW,1.);}`,o=new ut({glslVersion:Lt,vertexShader:a,fragmentShader:r,uniforms:Object.assign({tCore:{value:n.ground},tMask:{value:n.mask},tRing:{value:n.ring},tFar:{value:n.far},tLit:{value:n.litter},tGrs:{value:n.cover},tRok:{value:n.rock},tSnd:{value:n.sand}},t)}),l=new Kt;for(let m of i.J.ch){let u=new vt;for(let c in s.attributes)u.setAttribute(c,s.attributes[c]);u.setIndex(s.index),u.setDrawRange(m[0],m[1]),u.boundingSphere=new On(new ve(m[2],m[3],m[4]),m[5]+1);let b=new ht(u,o);b.matrixAutoUpdate=!1,b.renderOrder=2,l.add(b)}i.scene.add(l);let h=i.depthMat("in vec3 dummy;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}".replace("in vec3 dummy;","")),f=new ht(s,h);return f.frustumCulled=!1,i.shadowFar.add(f),{group:l,mat:o}}function Xh(){let e=new Uint8Array(262144),t=[],n=7,s=()=>(n=n*16807%2147483647)/2147483647;for(let f=0;f<46;f++){let m=s()*6.283,u=2+Math.pow(s(),1.6)*20,b=Math.round(Math.cos(m)*u),c=Math.round(Math.sin(m)*u),I=Math.hypot(b,c)||1;t.push([b,c,s()*6.283,1/Math.pow(I,.72)])}let a=new Float32Array(256*256),r=new Float32Array(256*256),o=new Float32Array(256*256),l=0;for(let f=0;f<256;f++)for(let m=0;m<256;m++){let u=0,b=0,c=0;for(let v of t){let p=(v[0]*m+v[1]*f)/256*6.2831853+v[2],V=Math.cos(p)*v[3];u+=V*v[0],b+=V*v[1],c+=Math.sin(p)*v[3]}let I=f*256+m;a[I]=u,r[I]=b,o[I]=c,l=Math.max(l,Math.abs(u),Math.abs(b))}for(let f=0;f<256*256;f++)e[f*4]=128+a[f]/l*127,e[f*4+1]=128+r[f]/l*127,e[f*4+2]=128+o[f]*18,e[f*4+3]=255;let h=new sn(e,256,256);return h.wrapS=h.wrapT=di,h.minFilter=wn,h.magFilter=_t,h.generateMipmaps=!0,h.anisotropy=8,h.needsUpdate=!0,h}function Yh(i){let{D:e,U:t}=i,n=Tt+"in vec3 fl;uniform float uCalm;out vec3 vW;out vec3 vF;void main(){vW=position;vF=fl;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",s=Tt+an+`in vec3 vW;in vec3 vF;uniform float uCalm;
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
  vec3 o=agx(haze(sum/max(al,.02),vW)*uExp);float lum=dot(sum,vec3(.33));oC=vec4(o*al+max(vec3(0.),agx(sun*uExp)*(1.-al))*sat(lum*2.),al);}`,a=(o,l)=>new ut({glslVersion:Lt,vertexShader:n,fragmentShader:s,defines:{STEPS:i.phone?9:16,GROW:i.phone?".62":".34"},side:Rt,transparent:!0,depthWrite:!1,blending:ys,blendSrc:Oi,blendDst:ia,blendEquation:Pn,uniforms:Object.assign({uCalm:{value:o}},t)}),r=new Kt;for(let o of i.J.w){let l=e["w_"+o+"_v"],h=new mi(l,6),f=new vt;f.setAttribute("position",new Qt(h,3,0)),f.setAttribute("fl",new Qt(h,3,3)),f.setIndex(new It(e["w_"+o+"_i"],1)),f.computeBoundingSphere();let m=new ht(f,a(o==="river"?1:.34));m.renderOrder=20,m.name="water",r.add(m)}return i.poolMat=a(.42),i.scene.add(r),r}var ga=["pale0","pale1","slim0","wide0","wood0","wood1","big0","big1","big2","shrub0","shrub1","bare0","banana0","cacao0","royal0","royal1"],kg=i=>/big/.test(i)?[42,170,520,1300]:/royal/.test(i)?[60,240,800]:/shrub/.test(i)?[18,62,190,520]:/bare/.test(i)?[36,150,420,1e3]:/banana|cacao/.test(i)?[30,110,300,800]:[34,140,430,1050],As=(i,e,t)=>Math.min(Math.max(i,e),t),Gl=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,$h=Tt+`in vec4 p,o,na,t;in vec2 tuv;in uint iI;uniform highp sampler2D tTree;uniform vec4 uD;uniform float uKind,uS;out vec3 vW,vN;out vec4 vT;out vec2 vU;flat out int vL;flat out vec3 vC;flat out vec2 vF;flat out float vK;out float vY;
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
 vK=0.;if(uClr.w>0.&&h>2.){vec3 a=normalize(uCam-uClr.xyz),b=iA.xyz+vec3(0.,h*.62,0.)-uClr.xyz;float e=length(b-a*max(dot(b,a),0.))-r*.75;vK=smoothstep(uClr.w,uClr.w*.62,e);if(vK>=1.)gl_Position=vec4(2.,2.,2.,1.);}}`,Zh=`uniform sampler2D tLeaf;vec4 leaf(int l,vec2 u){return textureGrad(tLeaf,(clamp(u,.004,.996)+vec2(float(l&1),float(l>>1)))*.5,dFdx(u)*.5,dFdy(u)*.5);}
float frond(vec2 u){float n=u.y*46.,f=abs(fract(n+u.x*.9)-.5)*2.,w=fwidth(n);float a=smoothstep(.10,.32,1.-f-u.x*.42);return mix(a,.62-.3*u.x,smoothstep(.5,1.4,w));}`,zg="if(vK>0.&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy)+7.,vec2(.06711056,.00583715))))<vK)discard;if(vF.x!=0.){float d=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))),f=abs(vF.x)/17.;if(vF.x>0.?d<f*2.-1.:d>=f*2.)discard;}",Og=Tt+an+Zh+`uniform sampler2D tBark;in vec3 vW,vN;in vec4 vT;in vec2 vU;flat in int vL;flat in vec3 vC;flat in vec2 vF;flat in float vK;in float vY;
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
 if(uWet>.5||vW.y<uCamL)c=through(c,vW,max(uCamL,vW.y));fin(c,vW,a);}`,Bg=Tt+Zh+"in vec2 vU;flat in int vL;layout(location=0) out vec4 oC;void main(){if(vL<4&&leaf(vL,vec2(vU.x,1.-vU.y)).a<.42)discard;if(vL==11&&frond(vU)<.4)discard;oC=vec4(1.);}";function Jh(i){let{U:e,tex:t,scene:n}=i,s=i.PJ.m,a=i.PB,r=i.PJ.S,o=i.trees,l=o.n,h=new Float32Array(l*8),f=o.k,m=new Float32Array(l),u=(C,O,Z)=>{let S=B=>Math.round(Math.sqrt(As(B,0,1))*255);return S(C)+S(O)*256+S(Z)*65536};for(let C=0;C<l;C++){let O=o.x[C],Z=o.z[C],S=o.h[C],B=o.r[C],k=f[C],D=Math.abs(Math.sin(O*12.9898+Z*78.233)*43758.5453)%1,j=Me=>D*Me%1,ne=Gl(o.c[C*3]/255),K=Gl(o.c[C*3+1]/255),A=Gl(o.c[C*3+2]/255),U=.3*ne+.6*K+.1*A,$=i.isHill(O,Z),Q=As(ne/Math.max(K,.004)*(.84+.34*j(173)),.6,$?1.18:.94),oe=As(A/Math.max(K,.004)*.6,.28,.5),ie=($?.082:.124)*As(Math.pow(U/.045,.5),.6,1.7)*Math.min(1.4,Math.exp(.95*(j(311)-.55)+.4*(j(911)-.5)));k>=6&&k<=8&&(ie*=.86);let re=ie*Q,he=ie*oe,ce=j(733);!$&&k<9&&(ce<.08?(re=ie*.92,ie*=1.32,he=ie*.3):ce<.17?(re=ie*.78,he=ie*.42,ie*=.86):ce<.32&&(re*=.68,ie*=.7,he*=.68)),h.set([O,i.hAt(O,Z)-.06,Z,D*6.283,B,S,u(re,ie,he),D*.996+.001],C*8),m[C]=Math.max(B*1.2,S*.62)}i.treeA=h,i.treeR=m;let b=Math.ceil(l*2/256),c=new Float32Array(256*b*4);c.set(h);let I=new sn(c,256,b,$t,dn);I.needsUpdate=!0;let v=[];for(let C=0;C<l;){let O=o.cell(C),Z=C,S=1e9,B=-1e9,k=1e9,D=-1e9,j=1e9,ne=-1e9;for(;Z<l&&o.cell(Z)===O;Z++){let K=Z*8,A=m[Z];S=Math.min(S,h[K]-A),B=Math.max(B,h[K]+A),k=Math.min(k,h[K+1]),D=Math.max(D,h[K+1]+h[K+5]),j=Math.min(j,h[K+2]-A),ne=Math.max(ne,h[K+2]+A)}v.push({a:C,b:Z,x:(S+B)/2,y:(k+D)/2,z:(j+ne)/2,r:Math.hypot(B-S,D-k,ne-j)/2,d:0}),C=Z}let p=ga.map(C=>{let O=0;for(;s[C+"_"+O];)O++;return O}),V=C=>{let O=C.v,Z={},S=a.slice(O[0],O[0]+O[1]*28),B=(j,ne,K,A)=>{let U=new j(S),$=new j(O[1]*K),Q=28/j.BYTES_PER_ELEMENT;for(let oe=0;oe<O[1];oe++)for(let ie=0;ie<K;ie++)$[oe*K+ie]=U[oe*Q+ne+ie];return new It($,K,A)};Z.p=B(Int16Array,0,4,!1),Z.o=B(Int16Array,4,4,!0),Z.na=B(Int8Array,16,4,!0),Z.tuv=B(Uint16Array,10,2,!0),Z.t=B(Uint8Array,24,4,!1);let k=C.i,D=a.slice(k[0],k[0]+k[1]*k[2]);return{a:Z,i:new It(k[2]===2?new Uint16Array(D):new Uint32Array(D),1)}},Y=ga.map((C,O)=>Array.from({length:p[O]},(Z,S)=>V(s[C+"_"+S]))),T=new Int32Array(16);for(let C=0;C<l;C++)T[f[C]]++;let F=[2*l+64,l+64,l+64].map((C,O)=>new ta(new Uint32Array(C),1,1).setUsage(O===2?da:Ml)),E=C=>ga.map((O,Z)=>{let S=s[O+"_0"],B=Object.assign({tTree:{value:I},tLeaf:{value:t.leaf},tBark:{value:t.bark},uS:{value:r},uKind:{value:Z>=14?2:0},uD:{value:new dt(S.R,S.H,/pale/.test(O)?.1:0,S.yb||0)}},e),k=C?i.depthMat($h,Bg,B):new ut({glslVersion:Lt,vertexShader:$h,fragmentShader:Og,side:Rt,alphaToCoverage:!0,uniforms:B});return Y[Z].map((D,j)=>{let ne=Math.max(1,Math.min(T[Z]+1,C?1e9:[1400,6e3,1e9,1e9,1e9][j])),K=new Uint32Array(ne),A=new _i;for(let $ in D.a)A.setAttribute($,D.a[$]);A.setIndex(D.i),A.setAttribute("iI",new Qt(F[C],1,0)),A.instanceCount=0,A.boundingSphere=new On(new ve,1e5);let U=new ht(A,k);return U.frustumCulled=!1,U.matrixAutoUpdate=!1,U.renderOrder=1+j*.01,(C===1?i.shadowNear:C===2?i.shadowFar:n).add(U),{b:K,x:U,n:0,cap:ne}})}),_=E(0),d=E(1),M=E(2),R=ga.map(kg),L=C=>{for(let O of C)for(let Z of O)Z.n=0},ee=(C,O,Z,S,B)=>{let k=C[O],D=k[Z=Math.min(Z,k.length-1)];for(;D.n>=D.cap&&Z<k.length-1;)D=k[++Z];D.n>=D.cap||(D.b[D.n++]=S|B+64<<15)},X=(C,O)=>{let Z=0;for(let S of C)for(let B of S)B.x.geometry.instanceCount=B.n,B.x.visible=B.n>0,B.n&&(O.array.set(B.b.subarray(0,B.n),Z),B.x.geometry.setAttribute("iI",new Qt(O,1,Z)),Z+=B.n);O.clearUpdateRanges(),O.addUpdateRange(0,Z),O.needsUpdate=!0};L(M);for(let C=0;C<l;C++)f[C]===9||f[C]===10||i.isHill(h[C*8],h[C*8+2])&&h[C*8+5]<2.6||ee(M,f[C],3,C,0);X(M,F[2]);let z=new ve(1e9,0,0),x=new Mn,g=new ki,y=new mt,P=0,N=0,q=!0,W=C=>h[C*8+5]<1.7;return{show(C){q=C,z.x=1e9;for(let O of M)for(let Z of O)Z.x.visible=C&&Z.n>0},stats:()=>_.map((C,O)=>ga[O]+":"+C.map(Z=>Z.n).join("/")).join(" "),update(C,O){let Z=C.position,S=As((Z.y-i.hAt(Z.x,Z.z))*.025,.4,4);if(!O&&Z.distanceTo(z)<S&&Math.abs(C.quaternion.dot(x))>.9994&&C.fov===P&&C.aspect===N)return!1;z.copy(Z),x.copy(C.quaternion),P=C.fov,N=C.aspect,y.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),g.setFromProjectionMatrix(y);let B=g.planes.slice(0,4).map(D=>[D.normal.x,D.normal.y,D.normal.z,D.constant]),k=Math.tan(C.fov*Math.PI/360)/Math.tan(27*Math.PI/180)/i.quality;L(_);for(let D of v)D.d=(D.x-Z.x)**2+(D.y-Z.y)**2+(D.z-Z.z)**2;v.sort((D,j)=>D.d-j.d);for(let D of v){let j=1;for(let ne of B){let K=ne[0]*D.x+ne[1]*D.y+ne[2]*D.z+ne[3],A=D.r+S+Math.sqrt(D.d)*.075;if(K<-A){j=-1;break}K<A&&(j=0)}if(!(j<0))for(let ne=D.a;ne<D.b;ne++){let K=ne*8,A=h[K],U=h[K+5],$=h[K+1]+U*.5,Q=h[K+2];if(!j){let pe=!0,se=-m[ne]-S-Math.sqrt((A-Z.x)**2+($-Z.y)**2+(Q-Z.z)**2)*.075;for(let Ie of B)if(Ie[0]*A+Ie[1]*$+Ie[2]*Q+Ie[3]<se){pe=!1;break}if(!pe)continue}if(!q&&!W(ne)&&!i.isHill(A,Q))continue;let oe=f[ne],ie=R[oe],re=Math.sqrt((A-Z.x)**2+($-Z.y)**2+(Q-Z.z)**2)*k*(.9+.2*h[K+7]);if(re>2600)continue;let he=0,ce=Math.min(ie.length,p[oe]-1);for(;he<ce&&re>ie[he]*(he<2?1.04:1.012);)he++;let Me=he<2?.04:.012;if(he<ce&&re>ie[he]*(1-Me)){let pe=As(Math.round((re/ie[he]-1+Me)/(2*Me)*17),1,16);ee(_,oe,he,ne,pe),ee(_,oe,he+1,ne,-pe)}else ee(_,oe,he,ne,0)}}return X(_,F[0]),!0},shadow(C,O,Z,S){L(d);let B=S<40?1:S<110?2:3;for(let k of v){let D=k.x-C.x,j=k.y-C.y,ne=k.z-C.z;if(!(Math.abs(D*O.x+j*O.y+ne*O.z)>S+k.r||Math.abs(D*Z.x+j*Z.y+ne*Z.z)>S+k.r))for(let K=k.a;K<k.b;K++){let A=K*8,U=h[A]-C.x,$=h[A+1]+h[A+5]*.5-C.y,Q=h[A+2]-C.z,oe=S+m[K];if(!q&&!W(K))continue;let ie=i.U.uClr.value;ie.w>0&&h[A+5]>2&&Math.hypot(h[A]-ie.x,h[A+2]-ie.z)<ie.w+m[K]*.7||Math.abs(U*O.x+$*O.y+Q*O.z)>oe||Math.abs(U*Z.x+$*Z.y+Q*Z.z)>oe||ee(d,f[K],B,K,0)}}X(d,F[1])}}}var te={plaster:0,tile:1,thatch:2,wood:3,stone:4,canvas:5,metal:6,bamboo:7,pool:8,dark:9,lamp:10,flat:11,rope:12,glass:13},Es=class{constructor(){this.v=[],this.i=[],this.k=[],this.ghost=!1,this.n=0,this.o=[0,0,0],this.c=1,this.s=0}at(e,t,n,s=0){let a=s*Math.PI/180;return this.o=[e,t,n],this.c=Math.cos(a),this.s=Math.sin(a),this}p(e,t,n){return[this.o[0]+e*this.c-n*this.s,this.o[1]+t,this.o[2]+e*this.s+n*this.c]}poly(e,t,n,s,a){let r=e.map(T=>this.p(T[0],T[1],T[2])),o=r[0],l=r[1],h=r[2],f=(l[1]-o[1])*(h[2]-o[2])-(l[2]-o[2])*(h[1]-o[1]),m=(l[2]-o[2])*(h[0]-o[0])-(l[0]-o[0])*(h[2]-o[2]),u=(l[0]-o[0])*(h[1]-o[1])-(l[1]-o[1])*(h[0]-o[0]),b=Math.hypot(f,m,u)||1;f/=b,m/=b,u/=b;let c=e[1].map((T,F)=>T-e[0][F]),I=Math.hypot(...c)||1,v=c.map(T=>T/I),p=[0,0,0];{let T=e[0],F=e[1],E=e[2];p[0]=(F[1]-T[1])*(E[2]-T[2])-(F[2]-T[2])*(E[1]-T[1]),p[1]=(F[2]-T[2])*(E[0]-T[0])-(F[0]-T[0])*(E[2]-T[2]),p[2]=(F[0]-T[0])*(E[1]-T[1])-(F[1]-T[1])*(E[0]-T[0]);let _=Math.hypot(...p)||1;p.forEach((d,M)=>p[M]=d/_)}let V=[p[1]*v[2]-p[2]*v[1],p[2]*v[0]-p[0]*v[2],p[0]*v[1]-p[1]*v[0]],Y=this.n;r.forEach((T,F)=>{let E=[e[F][0]-e[0][0],e[F][1]-e[0][1],e[F][2]-e[0][2]],_=s?s[F]:[E[0]*v[0]+E[1]*v[1]+E[2]*v[2],E[0]*V[0]+E[1]*V[1]+E[2]*V[2]],d=a?a[F]:null;d&&(d=[d[0]*this.c-d[2]*this.s,d[1],d[0]*this.s+d[2]*this.c]),this.v.push(T[0],T[1],T[2],d?d[0]:f,d?d[1]:m,d?d[2]:u,_[0],_[1],n[0],n[1],n[2],t),this.n++});for(let T=1;T<e.length-1;T++)this.i.push(Y,Y+T,Y+T+1),!this.ghost&&t!==te.rope&&t!==te.lamp&&this.k.push(r[0][0],r[0][1],r[0][2],r[T][0],r[T][1],r[T][2],r[T+1][0],r[T+1][1],r[T+1][2]);return this}rail(e,t,n){let s=this.p(...e),a=this.p(...t);return this.k.push(...s,...a,a[0],a[1]+n,a[2],...s,a[0],a[1]+n,a[2],s[0],s[1]+n,s[2]),this}block(e,t,n){for(let s=0;s<e.length;s++){let a=e[s],r=e[(s+1)%e.length];this.rail([a[0],t,a[1]],[r[0],t,r[1]],n-t)}for(let s=1;s<e.length-1;s++)this.k.push(...this.p(e[0][0],n,e[0][1]),...this.p(e[s][0],n,e[s][1]),...this.p(e[s+1][0],n,e[s+1][1]));return this}box(e,t,n,s,a,r,o,l,h=""){let f=e-s/2,m=e+s/2,u=n-r/2,b=n+r/2,c=t+a;return h.includes("s")||this.poly([[f,t,b],[m,t,b],[m,c,b],[f,c,b]],o,l),h.includes("n")||this.poly([[m,t,u],[f,t,u],[f,c,u],[m,c,u]],o,l),h.includes("e")||this.poly([[m,t,b],[m,t,u],[m,c,u],[m,c,b]],o,l),h.includes("w")||this.poly([[f,t,u],[f,t,b],[f,c,b],[f,c,u]],o,l),h.includes("t")||this.poly([[f,c,b],[m,c,b],[m,c,u],[f,c,u]],o,l),!h.includes("b")&&t>.05&&this.poly([[f,t,u],[m,t,u],[m,t,b],[f,t,b]],o,l),this}bar(e,t,n,s,a,r=6,o=n){let l=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],h=Math.hypot(...l)||1;l.forEach((c,I)=>l[I]=c/h);let f=Math.abs(l[1])>.9?[1,0,0]:[0,1,0],m=[l[1]*f[2]-l[2]*f[1],l[2]*f[0]-l[0]*f[2],l[0]*f[1]-l[1]*f[0]],u=Math.hypot(...m);m=m.map(c=>c/u);let b=[m[1]*l[2]-m[2]*l[1],m[2]*l[0]-m[0]*l[2],m[0]*l[1]-m[1]*l[0]];for(let c=0;c<r;c++){let I=c/r*6.2832,v=(c+1)/r*6.2832,p=(Y,T,F)=>[T[0]+(m[0]*Math.cos(Y)+b[0]*Math.sin(Y))*F,T[1]+(m[1]*Math.cos(Y)+b[1]*Math.sin(Y))*F,T[2]+(m[2]*Math.cos(Y)+b[2]*Math.sin(Y))*F],V=Y=>[m[0]*Math.cos(Y)+b[0]*Math.sin(Y),m[1]*Math.cos(Y)+b[1]*Math.sin(Y),m[2]*Math.cos(Y)+b[2]*Math.sin(Y)];this.poly([p(v,e,n),p(I,e,n),p(I,t,o),p(v,t,o)],s,a,[[v*n,0],[I*n,0],[I*n,h],[v*n,h]],[V(v),V(I),V(I),V(v)])}return this}post(e,t,n,s,a,r,o,l=7,h=a){return this.bar([e,n,t],[e,s,t],a,r,o,l,h)}hip(e,t,n,s,a,r,o,l){let h=e/2+a,f=t/2+a,m=e>=t,u=Math.max(m?h-f*.92:f-h*.92,.05),b=m?[-u,n+s,0]:[0,n+s,-u],c=m?[u,n+s,0]:[0,n+s,u],I=n-a*s/(Math.min(e,t)/2+a)*.6,v=[-h,I,f],p=[h,I,f],V=[h,I,-f],Y=[-h,I,-f];return m?(this.poly([v,p,c,b],r,o),this.poly([V,Y,b,c],r,o),this.poly([p,V,c],r,o),this.poly([Y,v,b],r,o)):(this.poly([v,p,c],r,o),this.poly([V,Y,b],r,o),this.poly([p,V,b,c],r,o),this.poly([Y,v,c,b],r,o)),l&&this.poly([Y,V,p,v].map(T=>[T[0],T[1]+.02,T[2]]),te.wood,l),this.fascia([v,p,V,Y],r===te.thatch?.34:.12,r,o),this}gable(e,t,n,s,a,r,o,l,h){let f=e/2+a*.7,m=t/2+a,u=n-a*s/(t/2)*.8;if(!(e>=t)){let I=[this.c,this.s],v=this.c,p=this.s;return this.c=-p,this.s=v,this.gable(t,e,n,s,a,r,o,l,h),this.c=I[0],this.s=I[1],this}if(this.poly([[-f,u,m],[f,u,m],[f,n+s,0],[-f,n+s,0]],r,o),this.poly([[f,u,-m],[-f,u,-m],[-f,n+s,0],[f,n+s,0]],r,o),l&&(this.poly([[-f,n+s-.1,0],[f,n+s-.1,0],[f,u-.1,m],[-f,u-.1,m]],te.wood,l),this.poly([[f,n+s-.1,0],[-f,n+s-.1,0],[-f,u-.1,-m],[f,u-.1,-m]],te.wood,l)),h)for(let I of[1,-1]){let v=e/2*I;this.poly(I>0?[[v,n,t/2],[v,n,-t/2],[v,n+s*.94,0]]:[[v,n,-t/2],[v,n,t/2],[v,n+s*.94,0]],te.plaster,h)}let c=r===te.thatch?.32:.12;for(let I of[1,-1])this.poly(I>0?[[-f,u-c,m],[f,u-c,m],[f,u,m],[-f,u,m]]:[[f,u-c,-m],[-f,u-c,-m],[-f,u,-m],[f,u,-m]],r,o.map(v=>v*.8));for(let I of[1,-1])for(let v of[1,-1]){let p=f*I,V=[[p,u-c,m*v],[p,n+s-c,0],[p,n+s,0],[p,u,m*v]];this.poly(I*v>0?V:V.reverse(),r,o.map(Y=>Y*.8))}return this}fascia(e,t,n,s){for(let a=0;a<e.length;a++){let r=e[a],o=e[(a+1)%e.length];this.poly([[r[0],r[1]-t,r[2]],[o[0],o[1]-t,o[2]],o,r],n,s.map(l=>l*.8))}}cone(e,t,n,s,a,r=20,o=0,l=0,h=0,f=6.2832,m=.1){let u=[[e,t],[e*.62,t+n*(.38-m*.5)],[e*.28,t+n*(.72-m*.3)],[.02,t+n]];for(let b=0;b<r;b++){let c=h+(f-h)*b/r,I=h+(f-h)*(b+1)/r;for(let T=0;T<3;T++){let F=(L,ee)=>[o+Math.cos(L)*ee[0],ee[1],l+Math.sin(L)*ee[0]],E=Math.hypot(u[T][0]-u[T+1][0],u[T+1][1]-u[T][1]),_=(u[T][0]-u[T+1][0])/E,d=(u[T+1][1]-u[T][1])/E,M=L=>[Math.cos(L)*d,_,Math.sin(L)*d],R=T*e*.45;this.poly([F(I,u[T]),F(c,u[T]),F(c,u[T+1]),F(I,u[T+1])],s,a,[[I*e,R],[c*e,R],[c*e,R+E],[I*e,R+E]],[M(I),M(c),M(c),M(I)])}let v=T=>[o+Math.cos(T)*e,t,l+Math.sin(T)*e],p=s===te.thatch?.3:.1,V=v(c),Y=v(I);this.poly([[Y[0],t-p,Y[2]],[V[0],t-p,V[2]],V,Y],s,a.map(T=>T*.75))}return this}disc(e,t,n,s,a=20,r=0,o=0){let l=[];for(let h=0;h<a;h++){let f=-h/a*6.2832;l.push([r+Math.cos(f)*e,t,o+Math.sin(f)*e])}return this.poly(l,n,s)}};var va={luz:[[[-560,11],[-503,-9],[-354,-34],[-215,-60],[-109,-76],[-16,-17],[61,38],[141,241],[162,292],[213,419],[278,634]]],canal:[[[-86.5,-367],[-81.5,-354],[-75.5,-348.5],[-69,-341],[-58,-332],[-52,-323]],[[-68,-398],[-61.5,-385],[-52,-370],[-46,-359.5],[-40,-350],[-33,-338],[-23,-322]],[[-12.5,-234],[-7,-224],[-1.3,-210],[3.8,-196],[8.8,-184],[11.3,-178]],[[152,85.5],[158,102],[162,120],[165.5,136.5],[169,151],[172,167],[173.3,178]],[[77,500.5],[77.6,553.5],[83,595],[90,618]]],zanja:[[[-205,297],[-234,291],[-242,283],[-260,253.5],[-284,226],[-309,197]],[[-255,277],[-263,291],[-268.5,316],[-274,344],[-281,372],[-304,457],[-299,512],[-410,516],[-486,520]]]},jh={luz:[1,.78,.1],canal:[.12,.42,1],zanja:[.45,.78,1]};var Te={ochre:[.6,.4,.17],white:[.8,.77,.7],cream:[.74,.66,.5],stone:[.5,.44,.34],rough:[.56,.42,.31],tile:[.56,.215,.115],tile2:[.62,.27,.15],thatch:[.255,.225,.185],straw:[.34,.25,.135],wood:[.3,.175,.085],dark:[.11,.075,.045],red:[.52,.025,.03],redm:[.5,.03,.022],canvas:[.74,.49,.16],pale:[.74,.66,.52],metal:[.42,.44,.45],white2:[.84,.81,.74],bamboo:[.52,.4,.19],plank:[.42,.31,.2],grey:[.4,.4,.39],pink:[.62,.5,.43],door:[.3,.1,.05],coping:[.72,.63,.48],lounge:[.5,.52,.53]},rn=(i,e)=>i.map(t=>t*e);function Kh(i){let e=i.site,t=i.hAt,n=[],s=(x=>()=>(x=x*16807%2147483647)/2147483647)(4711),a={},r=(x,g)=>{let y=Math.floor((x+560)/150)+"_"+Math.floor((g+640)/150);return a[y]||(a[y]=new Es)},o=(x,g,y,P=1,N=7)=>n.push([x,g,y,P,N]);i.solids=[];let l=x=>{let g=-1e9;for(let[y,P]of[[0,0],[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let N=Math.cos(x.r*Math.PI/180),q=Math.sin(x.r*Math.PI/180);g=Math.max(g,t(x.x+y*x.w*N-P*x.d*q,x.z+y*x.w*q+P*x.d*N))}return g},h=(x,g,y,P,N,q,W,C,O)=>{let Z=Math.cos(P),S=Math.sin(P),B=(D,j,ne)=>[g+D*Z-ne*S,W+j,y+D*S+ne*Z];x.poly([B(-N/2,0,.03),B(N/2,0,.03),B(N/2,q,.03),B(-N/2,q,.03)],C,O);let k=.08;for(let[D,j,ne,K]of[[-N/2-k,0,-N/2,q],[N/2,0,N/2+k,q],[-N/2-k,q,N/2+k,q+k]])x.poly([B(D,j,.06),B(ne,j,.06),B(ne,K,.06),B(D,K,.06)],te.wood,Te.wood);if(C===te.glass){for(let[D,j,ne,K]of[[-.03,0,.03,q],[-N/2,q*.62-.025,N/2,q*.62+.025]])x.poly([B(D,j,.05),B(ne,j,.05),B(ne,K,.05),B(D,K,.05)],te.wood,Te.wood);x.box(...(()=>{let D=B(0,-.1,.1);return[D[0],D[1],D[2]]})(),Math.abs(Z)*(N+.3)+Math.abs(S)*.2,.1,Math.abs(S)*(N+.3)+Math.abs(Z)*.2,te.stone,Te.coping)}else if(C===te.wood)for(let D of[.34,.66])x.poly([B(-N/2+.1,q*D-.32,.045),B(N/2-.1,q*D-.32,.045),B(N/2-.1,q*D+.22,.045),B(-N/2+.1,q*D+.22,.045)],te.wood,O.map(j=>j*.72))},f=(x,g,y,P)=>{let N=g.d/P;for(let q=0;q<P;q++){let W=(q+.5)*N-g.d/2;h(x,-g.w/2,W,Math.PI/2,Math.min(N*.62,2.6),1.25,y+1.05,te.dark,[.045,.038,.032]),x.box(-g.w/2-.22,y+.97,W,.5,.08,Math.min(N*.62,2.6)+.3,te.wood,Te.wood)}},m=(x,g,y,P,N,q=1,W=3.2)=>{let C=y%2?g.d:g.w,O=y%2?g.w/2:g.d/2,Z=Math.max(1,Math.floor((C-1)/W));for(let S=0;S<Z;S++){let B=(S+.5)/Z*C-C/2,k=y*Math.PI/2,D=y===0?B:y===2?-B:y===1?-O:O,j=y===0?O:y===2?-O:y===1?B:-B,ne=q&&S%2===0;h(x,D,j,k,ne?.95:1.1,ne?2.05:1.05,P+(ne?.02:.95),ne?te.wood:te.glass,ne?Te.door:[.05,.07,.08])}},u=(x,g,y,P,N,q=4)=>{x.box(g,y+.7,P,.95,.05,.95,te.wood,Te.plank),x.post(g,P,y,y+.7,.05,te.wood,Te.dark,4);for(let W=0;W<q;W++){let C=W/q*6.2832+.4,O=g+Math.cos(C)*.85,Z=P+Math.sin(C)*.85;x.box(O,y+.42,Z,.44,.05,.44,te.wood,Te.wood,"b");let S=Math.cos(C),B=Math.sin(C);for(let ne of[-.18,.18])for(let K of[-.18,.18])x.box(O+ne,y,Z+K,.045,.42,.045,te.wood,Te.dark,"t");let k=O+S*.2,D=Z+B*.2,j=[[k-B*.2,y+.5,D+S*.2],[k+B*.2,y+.5,D-S*.2],[k+B*.2+S*.07,y+.95,D-S*.2+B*.07],[k-B*.2+S*.07,y+.95,D+S*.2+B*.07]];x.poly(j,te.wood,Te.wood)}N&&b(x,g,y,P)},b=(x,g,y,P,N=1.55,q=Te.red)=>{x.post(g,P,y,y+2.55,.03,te.metal,Te.white2,5),x.cone(N,y+2.15,.55,te.canvas,q,8,g,P,.39,.39+6.2832,-.2)},c=(x,g,y,P,N)=>{let q=Math.cos(N),W=Math.sin(N),C=(O,Z,S)=>[g+O*q-S*W,y+Z,P+O*W+S*q];x.poly([C(-.32,.34,.95),C(.32,.34,.95),C(.32,.34,-.25),C(-.32,.34,-.25)],te.canvas,Te.lounge),x.poly([C(-.32,.34,-.25),C(.32,.34,-.25),C(.32,.86,-.85),C(-.32,.86,-.85)],te.canvas,Te.lounge),x.poly([C(.32,.33,-.25),C(-.32,.33,-.25),C(-.32,.85,-.85),C(.32,.85,-.85)],te.canvas,Te.lounge);for(let O of[-.28,.28])for(let Z of[-.3,.85]){let S=C(O,0,Z),B=C(O,.34,Z);x.bar(S,B,.02,te.metal,Te.white2,4)}x.block([C(-.32,0,.95),C(.32,0,.95),C(.32,0,-.85),C(-.32,0,-.85)].map(O=>[O[0],O[2]]),y,y+.6)},I=(x,g,y,P,N,q=.5)=>{let W=null;for(let C=0;C<=N;C++){let O=C/N,Z=g[0]+(y[0]-g[0])*O,S=g[2]+(y[2]-g[2])*O,B=g[1]+(y[1]-g[1])*O-P*4*O*(1-O),k=[Z,B,S];if(W&&x.bar(W,k,.008,te.rope,[.05,.05,.05],3),C&&C<N&&x.box(Z,B-.09,S,.06,.08,.06,te.lamp,[1,.72,.36]),C%4===2){let D=x.p(Z,B,S);o(D[0],D[1],D[2],q,6)}W=k}},v={tile(x,g,y){let N=g.h,q=g.priv?Te.cream:g.id[0]==="q"?Te.white:g.id.startsWith("fb")?Te.ochre:g.id.startsWith("banos")||g.id.startsWith("camp")?Te.pink:Te.white,W=g.stor||1,C=N+(W-1)*2.7;x.box(0,y-.9,0,g.w+.5,.9+.18,g.d+.5,te.stone,Te.stone);let O=g.w>=g.d;if(g.open){let Z=Math.max(2,Math.round(g.w/4)),S=Math.max(2,Math.round(g.d/4));for(let B=0;B<=Z;B++)for(let k=0;k<=S;k++)if(B===0||k===0||B===Z||k===S){let D=(B/Z-.5)*(g.w-.5),j=(k/S-.5)*(g.d-.5);x.post(D,j,y+.18,y+C,.19,te.stone,Te.pale,8),x.box(D,y+C-.42,j,.62,.42,.62,te.stone,Te.coping)}if(x.hip(g.w,g.d,y+C,g.rise||Math.min(g.w,g.d)*.3,.9,te.tile,Te.tile,Te.wood),g.w>7)for(let B=-Math.floor((g.w-3)/5.2);B<=Math.floor((g.w-3)/5.2);B++)for(let k=-Math.floor((g.d-3)/5.2);k<=Math.floor((g.d-3)/5.2);k++)u(x,B*2.6,y+.18,k*2.6);p(x,0,y+C,0,1.2,11)}else{let Z=g.porch?1.9:0;x.box(0,y+.18,-Z/2,g.w,C,g.d-Z,g.clad?te.stone:te.plaster,g.clad?Te.stone:q,"tb"),x.box(0,y+.18,-Z/2,g.w+.06,.55,g.d-Z+.06,te.stone,g.id.startsWith("fb")||g.id[0]==="q"?Te.rough:Te.stone,"tb");for(let S=0;S<W;S++){let B=Z?{w:g.w,d:g.d-Z}:g,k=x;if(Z){let D=x.o.slice(),j=x.p(0,0,-Z/2);x.o=[j[0],D[1],j[2]],m(x,B,0,y+.18+S*2.7,2.7),m(x,B,2,y+.18+S*2.7,2.7,0,3.6),m(x,B,1,y+.18+S*2.7,2.7,0,4),m(x,B,3,y+.18+S*2.7,2.7,0,4),x.o=D}else for(let D=0;D<4;D++)g.counter&&D===1?f(x,g,y+.18,5):m(x,g,D,y+.18+S*2.7,2.7,D===0||D===2?1:0,3.4)}if(W>1){x.box(0,y+.18+2.75,g.d/2+.55,g.w,.12,1.2,te.wood,Te.wood),x.box(0,y+.18+3.75,g.d/2+1.1,g.w,.07,.07,te.wood,Te.wood);for(let S=0;S<=g.w/2.6;S++)x.post(-g.w/2+S*2.6,g.d/2+1.1,y,y+.18+C,.07,te.wood,Te.wood,5)}if(Z)for(let S=0;S<=Math.round(g.w/3);S++)x.post(-g.w/2+.2+S*(g.w-.4)/Math.round(g.w/3),g.d/2-.2,y+.18,y+.18+C,.1,te.wood,Te.wood,6);!g.rise&&(g.w>14||g.d>14)?x.hip(g.w,g.d,y+.18+C,Math.min(g.w,g.d)*.27,.75,te.tile,s()<.5?Te.tile:Te.tile2,Te.wood):x.gable(g.w,g.d,y+.18+C,g.rise||Math.min(g.w,g.d)*.26,.7,te.tile,s()<.5?Te.tile:Te.tile2,Te.wood,q),p(x,0,y+2.5,g.d/2+1,.8,8),g.w>12&&p(x,g.w/2-1,y+2.5,-g.d/2-1,.6,7)}V(g,!g.open)},thatch(x,g,y){let P=g.bamboo?.32:.16;if(x.box(0,y-1.2,0,g.w+(g.floor?5:.5),1.2+P,g.d+(g.floor?4:.5),g.floor?te.stone:te.stone,Te.stone),g.bamboo){let W=g.stor||1,C=W>1?2.18:2.05,O=C*W,Z=g.d>g.w,S=g.w-2.4,B=g.d-.6,k=g.bal||[1,-1];x.box(0,y+P,0,S,O,B,te.plaster,Te.ochre,"tb");for(let D of[1,-1]){let j=x.c,ne=x.s,K={w:B,d:S};D>0?(x.c=-ne,x.s=j):(x.c=ne,x.s=-j);for(let A=0;A<W;A++)m(x,K,0,y+P+A*C,C,k.includes(D)?1:0,2.9);if(k.includes(D)){if(W>1){x.box(0,y+P+C,S/2+.6,B,.14,1.25,te.wood,Te.wood);for(let A=0;A<4;A++)x.bar([-B/2,y+P+C+.35+A*.22,S/2+1.18],[B/2,y+P+C+.35+A*.22,S/2+1.18],.035,te.bamboo,Te.bamboo,4)}for(let A=0;A<=Math.round(B/2.6);A++)x.post(-B/2+A*B/Math.round(B/2.6),S/2+1.18,y+.1,y+P+O,.085,te.wood,Te.wood,6)}x.c=j,x.s=ne}x.hip(g.w-.6,g.d,y+P+O-.05,(g.ridge||9)-P-O,.9,te.thatch,Te.thatch,Te.wood),p(x,g.w/2+.4,y+2.6,0,.7,8),p(x,-g.w/2-.4,y+2.6,0,.7,8),V(g,!0);return}let N=Math.max(1,Math.round(g.w/4.2)),q=Math.max(1,Math.round(g.d/4.2));for(let W=0;W<=N;W++)for(let C=0;C<=q;C++)(W===0||C===0||W===N||C===q)&&x.post((W/N-.5)*(g.w-.6),(C/q-.5)*(g.d-.6),y+P,y+P+g.h+.3,.13,te.wood,Te.wood,7,.1);if(x.hip(g.w,g.d,y+P+g.h,Math.min(g.w,g.d)*.52,1.1,te.thatch,g.id==="pozaazul"?Te.straw:Te.thatch,Te.wood),g.w>9)for(let W=-2;W<=2;W++)for(let C=-1;C<=1;C++)Math.abs(W*3.6)<g.w/2-1&&Math.abs(C*3.2)<g.d/2-1&&!(g.amate&&W===0&&C===0)&&u(x,W*3.6,y+P,C*3.2);g.w<6&&x.box(0,y+P,0,g.w*.7,1.1,g.d*.5,te.wood,Te.wood),g.w>9?(I(x,[-g.w/2,y+3.1,-g.d/2],[g.w/2,y+3.1,g.d/2],.3,20,.55),I(x,[-g.w/2,y+3.1,g.d/2],[g.w/2,y+3.1,-g.d/2],.3,20,.55)):p(x,0,y+2.7,0,.8,7)},palapa(x,g,y){let P=g.w/2,N=.22;x.disc(P+.6,y+N,te.stone,Te.stone,24);for(let W=0;W<24;W++){let C=W/24*6.2832,O=(W+1)/24*6.2832,Z=(S,B)=>[Math.cos(S)*(P+.6),B,Math.sin(S)*(P+.6)];x.poly([Z(O,y-.8),Z(C,y-.8),Z(C,y+N),Z(O,y+N)],te.stone,Te.stone)}let q=Math.max(6,Math.round(P*1.6));for(let W=0;W<q;W++){let C=W/q*6.2832;x.post(Math.cos(C)*(P-.7),Math.sin(C)*(P-.7),y+N,y+N+g.h+.3,.12,te.wood,Te.wood,7)}if(g.rooms){let W=P-1.6;for(let C=0;C<20;C++){let O=C/20*6.2832,Z=(C+1)/20*6.2832,S=(B,k)=>[Math.cos(B)*W,k,Math.sin(B)*W];x.poly([S(Z,y+N),S(O,y+N),S(O,y+N+2.5),S(Z,y+N+2.5)],C%5===0?te.dark:te.plaster,C%5===0?[.04,.035,.03]:Te.pink)}V(g,!0)}else if(P>6)for(let W=0;W<7;W++){let C=W/7*6.2832;u(x,Math.cos(C)*P*.52,y+N,Math.sin(C)*P*.52)}if(g.steps)for(let W=1;W<g.steps;W++){let C=P+.6+W*.42,O=y+N-W*.15,Z=(S,B)=>[Math.cos(S)*C,B,Math.sin(S)*C];x.disc(C,O,te.stone,Te.stone,24);for(let S=0;S<24;S++){let B=S/24*6.2832,k=(S+1)/24*6.2832;x.poly([Z(k,O-.3),Z(B,O-.3),Z(B,O),Z(k,O)],te.stone,Te.stone)}}x.cone(P+.7,y+N+g.h-.15,g.tip||P*(P<5?1.35:.78),te.thatch,Te.thatch,g.hex?6:26,0,0,0,6.2832,.22),p(x,0,y+2.6,0,1,P+3)},flat(x,g,y){x.box(0,y-.6,0,g.w,.6+g.h,g.d,te.plaster,g.priv?Te.cream:Te.white,"b"),x.box(0,y+g.h,0,g.w+.5,.22,g.d+.5,te.flat,g.id==="staff9"?[.15,.19,.16]:Te.white2),g.counter&&f(x,g,y,3);for(let P=0;P<4;P++)g.counter&&P===1||m(x,g,P,y,2.7,P===0?1:0,4);V(g,!0),p(x,-g.w/2-.6,y+2.6,0,.8,8)},tent(x,g,y){for(let P of[-1,1]){let N=P*g.d/4,q=g.w/2+.6,W=g.d/4+.4,C=y+4.9,O=y+2.7,Z=[-q,O,N+W],S=[q,O,N+W],B=[q,O,N-W],k=[-q,O,N-W],D=[0,C,N];for(let j of[[Z,S,D],[S,B,D],[B,k,D],[k,Z,D]])x.poly(j,te.canvas,Te.white2),x.poly(j.slice().reverse(),te.canvas,Te.white2);for(let j of[Z,S,B,k])x.post(j[0]*.97,j[2],y,O,.05,te.metal,Te.metal,5)}for(let P of[-1,1])x.box(P*(g.w/2-.6),y,0,.8,1.05,g.d*.8,te.wood,Te.plank);for(let P of[-3,0,3])u(x,0,y,P);for(let P of[-4,-1.5,1.5,4])p(x,0,y+2.5,P,.9,7);for(let P of[-4,-2,0,2,4])for(let N of[-1.6,1.6])x.box(N,y+2.2,P,.26,.34,.26,te.lamp,[1,.55,.2])},bell(x,g,y){let P=g.w/2;x.box(1.6,y-.5,0,g.w+4.2,.74,g.d+1.4,te.wood,Te.plank),y+=.24;let N=12;x.cone(P,y+.75,2.15,te.canvas,Te.canvas,N,-1.2,0,0,6.2832,.34);for(let O=0;O<N;O++){let Z=O/N*6.2832,S=(O+1)/N*6.2832,B=(k,D,j)=>[-1.2+Math.cos(k)*j,D,Math.sin(k)*j];x.poly([B(S,y,P*.97),B(Z,y,P*.97),B(Z,y+.77,P),B(S,y+.77,P)],O===0||O===N-1?te.dark:te.canvas,O===0||O===N-1?[.1,.07,.04]:Te.canvas)}let q=P+1.1;for(let O=0;O<7;O++){let Z=-1.9+O*.54,S=(k,D)=>[q+Math.cos(k)*1.35,D,Math.sin(k)*1.6],B=[S(Z+.54,y),S(Z,y),S(Z,y+1.95),S(Z+.54,y+1.95)];x.poly(B,te.wood,Te.pink),x.poly(B.slice().reverse(),te.wood,Te.pink)}for(let O of[-1.4,1.4])for(let Z of[-1.7,1.7])x.post(q+O,Z,y,y+(O<0?2.35:2.85),.05,te.metal,Te.dark,4);let W=[[q-1.8,y+2.3,2.1],[q+1.8,y+2.9,2.1],[q+1.8,y+2.9,-2.1],[q-1.8,y+2.3,-2.1]];x.poly(W,te.wood,Te.wood),x.poly(W.slice().reverse(),te.wood,Te.wood),p(x,-1.2,y+1.4,0,.75,6,.2);let C=x.p(-1.2,0,0);i.solids.push({x:C[0],z:C[2],w:5.4,d:5.4,r:g.r})},fan(x,g,y){let P=g.w/2,N=18,q=.16,W=[];for(let C=0;C<=N;C++){let O=-Math.PI/2+C/N*Math.PI;W.push(O)}for(let C=0;C<N;C++){let O=W[C],Z=W[C+1];x.poly([[0,y+q,0],[Math.cos(Z)*P,y+q,Math.sin(Z)*P],[Math.cos(O)*P,y+q,Math.sin(O)*P]],te.stone,Te.pale);let S=y+3.5,B=y+8.2,k=[0,B,0],D=[Math.cos(O)*(P+1.2),S,Math.sin(O)*(P+1.2)],j=[Math.cos(Z)*(P+1.2),S,Math.sin(Z)*(P+1.2)];if(x.poly([k,j,D],te.metal,rn(Te.redm,C%2?1:.93)),x.poly([[0,B-.15,0],[D[0],D[1]-.15,D[2]],[j[0],j[1]-.15,j[2]]],te.wood,Te.dark),x.poly([[j[0],S-.18,j[2]],[D[0],S-.18,D[2]],D,j],te.metal,rn(Te.redm,.8)),C%2===0){let ne=(O+Z)/2,K=Math.cos(ne)*(P-.8),A=Math.sin(ne)*(P-.8);x.post(K,A,y+q,y+3.3,.26,te.stone,Te.pale,9),x.box(K,y+2.9,A,.86,.6,.86,te.stone,Te.coping)}}{let C=P+.2,O=Z=>[[-.12,y,C],[-.12,y,-C],[-.12,y+3.3,-C],[-.12,y+7.9,0],[-.12,y+3.3,C]];x.poly(O().reverse(),te.plaster,Te.cream),x.poly(O().map(Z=>[Z[0]-.3,Z[1],Z[2]]),te.plaster,Te.cream),x.box(-3.4,y,0,6.2,3.1,g.d*.55,te.plaster,Te.cream),x.box(-3.4,y+3.1,0,6.8,.25,g.d*.58,te.flat,Te.white2)}for(let C=0;C<14;C++){let O=-1.25+C%7*.42,Z=P*(C<7?.42:.68);u(x,Math.cos(O)*Z,y+q,Math.sin(O)*Z)}for(let C of[-1,-.35,.35,1])p(x,Math.cos(C)*P*.6,y+3,Math.sin(C)*P*.6,1.1,10)},green(x,g,y){let N=g.w/2,q=[.3,.36,.3];for(let W=0;W<7;W++){let C=W/7*Math.PI,O=(W+1)/7*Math.PI,Z=(B,k)=>[-Math.cos(B)*N,y+Math.sin(B)*g.h,k],S=[Z(C,g.d/2),Z(O,g.d/2),Z(O,-g.d/2),Z(C,-g.d/2)];x.poly(S,te.canvas,q),x.poly(S.slice().reverse(),te.canvas,q)}for(let W of[-N*.5,0,N*.5])for(let C=-g.d/2+1;C<g.d/2-1;C+=1.1)x.box(W,y,C,.9,.55,.8,te.wood,Te.plank),x.box(W,y+.55,C,.7,.35,.6,te.canvas,[.1,.2,.05])},walk(x,g,y){let P=Math.round(g.w/3);for(let N=0;N<=P;N++)for(let q of[-1,1]){let W=-g.w/2+N*g.w/P,C=x.p(W,0,q*(g.d/2-.1));x.post(W,q*(g.d/2-.1),t(C[0],C[2]),y+g.h,.07,te.wood,Te.wood,5)}x.gable(g.w,g.d,y+g.h,.7,.35,te.thatch,Te.straw,Te.wood);for(let N=0;N<P;N+=2)p(x,-g.w/2+(N+.5)*g.w/P,y+2.4,0,.6,5)},canopy(x,g,y){let P=[.84,.85,.83],N=y+3;for(let q=0;q<=5;q++)for(let W of[-1,1])x.post(W*(g.w/2-.2),-g.d/2+q*g.d/5,y,N,.06,te.metal,Te.metal,5);for(let q=0;q<10;q++){let W=-g.d/2+q*g.d/10,C=W+g.d/10,O=[[-g.w/2,N,C],[0,N+.7,C],[0,N+.7,W],[-g.w/2,N,W]],Z=[[0,N+.7,C],[g.w/2,N,C],[g.w/2,N,W],[0,N+.7,W]];for(let S of[O,Z])x.poly(S,te.canvas,P),x.poly(S.slice().reverse(),te.canvas,P.map(B=>B*.72))}},solar(x,g,y){for(let P=0;P<=5;P++)for(let N of[-1,1])x.post(N*(g.w/2-.3),-g.d/2+P*g.d/5,y,y+3+N*.5,.07,te.metal,Te.metal,5);for(let P=0;P<9;P++)for(let N=0;N<3;N++){let q=-g.w/2+N*g.w/3+.08,W=q+g.w/3-.16,C=-g.d/2+P*g.d/9+.08,O=C+g.d/9-.16,Z=S=>y+3.05+S/g.w;x.poly([[q,Z(q),O],[W,Z(W),O],[W,Z(W),C],[q,Z(q),C]],te.glass,[.03,.05,.11])}},arch(x,g,y){for(let q of[-1,1])x.box(q*(g.w/2-.9),y,0,1.8,4.1,1.5,te.stone,Te.rough);let P=12,N=g.w/2-1.8;for(let q=0;q<P;q++){let W=q/P*Math.PI,C=(q+1)/P*Math.PI,O=(Z,S,B)=>[Math.cos(Z)*(N+S),y+3.4+Math.sin(Z)*(2+S*.8),B];for(let Z of[.6,-.6]){let S=[O(W,0,Z),O(W,1.1,Z),O(C,1.1,Z),O(C,0,Z)];x.poly(Z>0?S:S.reverse(),te.plaster,Te.white)}x.poly([O(W,1.1,.6),O(W,1.1,-.6),O(C,1.1,-.6),O(C,1.1,.6)],te.tile,Te.tile),x.poly([O(C,0,.6),O(C,0,-.6),O(W,0,-.6),O(W,0,.6)],te.plaster,Te.white)}p(x,-g.w/2,y+4.6,0,1,9),p(x,g.w/2,y+4.6,0,1,9)},dome(x,g,y){let P=g.w/2,N=g.h+.35,q=[.4,.315,.295],W=26,C=9,O=(S,B)=>[Math.cos(S)*Math.cos(B)*P,y+Math.pow(Math.sin(B),.92)*N,Math.sin(S)*Math.cos(B)*P];for(let S=0;S<W;S++)for(let B=0;B<C;B++){let k=S/W*6.2832,D=(S+1)/W*6.2832,j=B/C*1.5708,ne=(B+1)/C*1.5708,K=rn(q,.94+.12*s());x.poly(B===C-1?[O(D,j),O(k,j),[0,y+N,0]]:[O(D,j),O(k,j),O(k,ne),O(D,ne)],te.plaster,K)}x.disc(P+1.1,y+.03,te.stone,Te.stone,26);let Z=P+.05;x.box(0,y,P-.42,1.5,1.35,1,te.plaster,q);for(let S=0;S<8;S++){let B=S/8*Math.PI,k=(S+1)/8*Math.PI,D=(j,ne,K)=>[Math.cos(j)*ne,y+1.35+Math.sin(j)*ne*.8,K];x.poly([D(B,.75,Z+.03),D(k,.75,Z+.03),D(k,.75,P-1.6),D(B,.75,P-1.6)].reverse(),te.plaster,rn(q,1.06)),x.poly([[0,y+1.35,Z+.03],D(B,.75,Z+.03),D(k,.75,Z+.03)],te.plaster,rn(q,1.1)),x.poly([[0,y+1.35,Z+.05],D(B,.52,Z+.05),D(k,.52,Z+.05)],te.wood,Te.door)}x.poly([[-.52,y+.06,Z+.05],[.52,y+.06,Z+.05],[.52,y+1.36,Z+.05],[-.52,y+1.36,Z+.05]],te.wood,Te.door);for(let S of[.3,.75,1.2])x.bar([-.55,y+S,Z+.1],[.55,y+S,Z+.1],.02,te.metal,Te.white2,4);for(let S of[-.53,.53])x.bar([S,y+.05,Z+.1],[S,y+1.45,Z+.1],.02,te.metal,Te.white2,4);V(g,!0),p(x,1.6,y+.5,Z+.9,.6,5,.1)},lodge(x,g,y){let N=[.2,.205,.215];x.box(0,y-.9,0,g.w,.9+.14,g.d,te.stone,Te.stone),x.box(0,y+.14,0,g.w-1,g.h,g.d-1,te.plaster,Te.cream,"tb"),x.box(0,y+.14,0,g.w-.94,.5,g.d-.94,te.stone,Te.stone,"tb");let q={w:g.w-1,d:g.d-1};for(let W=0;W<4;W++)m(x,q,W,y+.14,2.7,1,3.6);x.hip(g.w-1,g.d-1,y+.14+g.h,3.1,1.1,te.tile,N,Te.wood),x.box(0,y+.14+g.h+2.55,0,1.9,.85,1.9,te.glass,[.42,.45,.44],"b"),x.hip(1.9,1.9,y+.14+g.h+3.4,.75,.35,te.tile,N,Te.wood),p(x,0,y+2.5,g.d/2+.4,.7,7),V(g,!0)},house(x,g,y){let P=[Te.white,Te.cream,[.62,.42,.3],[.55,.62,.6],[.7,.52,.42]][Math.floor(s()*5)];x.box(0,y-1.5,0,g.w,1.5+g.h,g.d,te.plaster,P,"b");for(let N=0;N<4;N++)m(x,g,N,y,2.7,N===0?1:0,3.4);s()<.42?x.gable(g.w,g.d,y+g.h,1.3,.45,te.tile,Te.tile,null,P):(x.box(0,y+g.h,0,g.w+.2,.35,g.d+.2,te.flat,Te.grey,"t"),x.poly([[-g.w/2,y+g.h+.2,g.d/2],[g.w/2,y+g.h+.2,g.d/2],[g.w/2,y+g.h+.2,-g.d/2],[-g.w/2,y+g.h+.2,-g.d/2]],te.flat,Te.grey),s()<.7&&x.post(g.w*.28,-g.d*.2,y+g.h+.2,y+g.h+1.7,.55,te.flat,[.05,.05,.055],9)),s()<.5&&p(x,0,y+2.6,g.d/2+.8,.55,8),V(g,!0)}};function p(x,g,y,P,N,q,W=.13){let C=x.p(g,y,P);x.box(g,y-.1,P,W,.18,W,te.lamp,[1,.72,.36]),o(C[0],C[1],C[2],N,q)}function V(x,g){g&&i.solids.push(x)}for(let x of e.B){let g=l(x)+.02;x.y=g;let y=r(x.x,x.z);y.at(x.x,0,x.z,x.r),v[x.k](y,x,g)}{let x=e.B.find(P=>P.id==="pozaazul"),g=r(x.x,x.z).at(x.x,0,x.z,0),y=[.33,.165,.085];g.bar([0,x.y-.3,0],[.3,x.y+3,.2],1.25,te.wood,y,12,.85),g.bar([.3,x.y+3,.2],[1.1,x.y+10.5,-.6],.85,te.wood,y,10,.4),g.bar([.4,x.y+4,.2],[-2.6,x.y+11,1.6],.5,te.wood,y,8,.22);for(let P=0;P<7;P++){let N=P*.9+.3;g.bar([Math.cos(N)*.7,x.y+.9,Math.sin(N)*.7],[Math.cos(N)*2.7,x.y+.05,Math.sin(N)*2.7],.42,te.wood,y,6,.1)}}let Y=e.pools;i.poolMesh=[];for(let x of Y){let g=x.p.length/2,y=[];for(let K=0;K<g;K++)y.push([x.p[K*2],x.p[K*2+1]]);let P=0;for(let K=0;K<g;K++){let A=y[K],U=y[(K+1)%g];P+=A[0]*U[1]-U[0]*A[1]}P<0&&y.reverse();let N=0,q=0;for(let K of y)N+=K[0]/g,q+=K[1]/g;let W=r(N,q).at(0,0,0,0),C=x.y+.06,O=C-.16,Z=x.y-x.d;x.top=C,x.lv=O;let S=y.map((K,A)=>{let U=y[(A+g-1)%g],$=y[(A+1)%g],Q=$[1]-U[1],oe=-($[0]-U[0]),ie=Math.hypot(Q,oe)||1;return[K[0]+Q/ie*.55,K[1]+oe/ie*.55]});for(let K=0;K<g;K++){let A=(K+1)%g,U=y[K],$=y[A],Q=S[K],oe=S[A];W.poly([[U[0],C,U[1]],[$[0],C,$[1]],[oe[0],C,oe[1]],[Q[0],C,Q[1]]].reverse(),te.stone,Te.coping),W.poly([[Q[0],C-.4,Q[1]],[Q[0],C,Q[1]],[oe[0],C,oe[1]],[oe[0],C-.4,oe[1]]],te.stone,Te.coping),W.poly([[U[0],Z,U[1]],[$[0],Z,$[1]],[$[0],C,$[1]],[U[0],C,U[1]]],te.pool,[.55,.8,.82])}let B=js.triangulateShape(y.map(K=>new st(K[0],K[1])),[]);for(let K of B){let A=K.map($=>[y[$][0],Z,y[$][1]]),U=(A[1][0]-A[0][0])*(A[2][2]-A[0][2])-(A[1][2]-A[0][2])*(A[2][0]-A[0][0]);W.poly(U<0?A:A.reverse(),te.pool,[.62,.86,.88])}for(let K of x.isl){W.at(K[0],0,K[1],0),W.cone(.01,0,0,te.pool,[.6,.8,.8],3);let A=22;for(let U=0;U<A;U++){let $=U/A*6.2832,Q=(U+1)/A*6.2832,oe=(ie,re,he)=>[Math.cos(ie)*re,he,Math.sin(ie)*re];W.poly([oe(Q,K[2],Z),oe($,K[2],Z),oe($,K[2],O+.24),oe(Q,K[2],O+.24)],te.pool,[.7,.82,.8]),W.poly([oe($,K[2],O+.24),oe($,K[2]-.5,O+.24),oe(Q,K[2]-.5,O+.24),oe(Q,K[2],O+.24)],te.stone,Te.coping)}W.disc(K[2]-.5,O+.1,K[2]>3?te.pool:te.stone,K[2]>3?[.6,.85,.88]:Te.coping,22),K[2]<=3&&b(W,0,O+.1,0,1.7),W.at(0,0,0,0)}let k=new vt,D=[],j=[];y.forEach(K=>D.push(K[0],O,K[1]));for(let K of B)j.push(...K);k.setAttribute("position",new gt(D,3)),k.setAttribute("fl",new gt(y.flatMap(()=>[0,0,9]),3)),k.setIndex(j),k.computeBoundingSphere();let ne=new ht(k,i.poolMat);if(ne.renderOrder=20,ne.name="water",i.scene.add(ne),o(N,O-.4,q,.8,9),!x.id.startsWith("isabel")&&x.id!=="chica"){let K=0,A=x.id==="hotel"?2.2:2.6,U=1.2;for(let $=0;$<g;$++){let Q=y[$],oe=y[($+1)%g],ie=Math.hypot(oe[0]-Q[0],oe[1]-Q[1]);for(;U<K+ie;){let re=(U-K)/ie,he=Q[0]+(oe[0]-Q[0])*re,ce=Q[1]+(oe[1]-Q[1])*re,Me=(oe[1]-Q[1])/ie,pe=-(oe[0]-Q[0])/ie,se=he+Me*2.3,Ie=ce+pe*2.3,Ue=Math.round(U/A);if(s()<.82){let G=(s()-.5)*.14;i.pathGap(se,Ie)>2.2&&(c(W,se,t(se,Ie)+.03,Ie,Math.atan2(Me,-pe)+Math.PI+G),Ue%3===0&&i.pathGap(se+Me*1.1,Ie+pe*1.1)>1&&!e.B.some(w=>Math.abs(w.x-se-Me*1.1)<w.w/2+2.6&&Math.abs(w.z-Ie-pe*1.1)<w.d/2+2.6)&&b(W,se+Me*1.1,t(se+Me,Ie+pe),Ie+pe*1.1,1.5))}U+=A}K+=ie}}}{let x=e.L.find(k=>k.id==="puente1").p,g=x[0],y=x[2],P=Math.hypot(y[0]-g[0],y[1]-g[1]),N=Math.atan2(y[1]-g[1],y[0]-g[0])*180/Math.PI,q=(g[0]+y[0])/2,W=(g[1]+y[1])/2,C=r(q,W).at(q,0,W,N),O=t(g[0],g[1])+.55,Z=t(y[0],y[1])+.55,S=k=>{let D=k/P+.5;return O+(Z-O)*D-.42*4*D*(1-D)},B=k=>{let D=k/P+.5;return O+(Z-O)*D+2.6-1.75*4*D*(1-D)};for(let k=-P/2;k<P/2-.05;k+=.24)C.box(k+.12,S(k+.12)-.05,0,.21,.05,1.9,te.wood,rn(Te.plank,.85+s()*.3));for(let k of[-1,1]){let D=null,j=null;for(let ne=0;ne<=26;ne++){let K=-P/2+P*ne/26,A=[K,B(K),k*1.06],U=[K,S(K)+1.05,k*1.02];if(D&&(C.bar(D,A,.028,te.rope,[.1,.09,.08],5),C.bar(j,U,.018,te.rope,[.34,.28,.18],4),C.rail([D[0],S(D[0]),k*1.02],[K,S(K),k*1.02],1.05),C.bar([D[0],S(D[0]),k*.98],[A[0],S(A[0]),k*.98],.03,te.rope,[.1,.09,.08],4)),C.bar([K,S(K),k*.98],A,.01,te.rope,[.34,.28,.18],3),ne<26)for(let $=0;$<3;$++){let Q=K+P/26*($+.5)/1.5;$<2&&Q<P/2&&C.box(Q,S(Q)+.55+.35*((ne+$)%2),k*1.04,.016,.03,.016,te.lamp,[1,.72,.36])}D=A,j=U}}{let k=(D,j,ne,K,A,U,$,Q,oe)=>{let re=ce=>{let Me=Math.cos(ce),pe=Math.sin(ce),se=K-(ne-1.6),Ie=Math.min(U/Math.max(1e-6,Math.abs(Me)),(pe>0?$-K:se)/Math.max(1e-6,Math.abs(pe)));return[K+pe*Ie,Me*Ie]},he=ce=>{let Me=Math.cos(ce),pe=Math.sin(ce);if(Q||pe>=0)return[K+pe*A,Me*A];let se=Math.min(A/Math.max(1e-6,Math.abs(Me)),(K-ne+.05)/Math.max(1e-6,Math.abs(pe)));return[K+pe*se,Me*se]};for(let ce=0;ce<32;ce++){let Me=ce/32*6.2832,pe=(ce+1)/32*6.2832,se=he(Me),Ie=he(pe),Ue=re(Me),G=re(pe),w=le=>[[le,se[0],se[1]],[le,Ue[0],Ue[1]],[le,G[0],G[1]],[le,Ie[0],Ie[1]]];if(C.poly(w(D),te.stone,oe),C.poly(w(j).reverse(),te.stone,oe),C.poly([[D,se[0],se[1]],[D,Ie[0],Ie[1]],[j,Ie[0],Ie[1]],[j,se[0],se[1]]],te.stone,rn(oe,.92)),C.poly([[D,Ue[0],Ue[1]],[j,Ue[0],Ue[1]],[j,G[0],G[1]],[D,G[0],G[1]]],te.stone,Te.coping),Q)for(let le of[D-.05,j+.05]){let de=[[le,se[0],se[1]],[le,K+(se[0]-K)*1.13,se[1]*1.13],[le,K+(Ie[0]-K)*1.13,Ie[1]*1.13],[le,Ie[0],Ie[1]]];C.poly(le<D?de:de.reverse(),te.plaster,[.5,.4,.3])}}};k(-P/2-1.05,-P/2-.35,O,O+1.25,1.72,2.75,O+3.75,1,Te.rough),k(P/2+.35,P/2+1.05,Z,Z+1.35,.86,1.75,Z+3.35,0,[.5,.33,.23]);for(let D of[P/2+.33,P/2+1.07])for(let j=0;j<9;j++){let ne=j/9*6.2832,K=D<P/2+.5?-1:1,A=($,Q)=>[D+K*.03,Z+2.75+Math.sin($)*Q,Math.cos($)*Q],U=[A(ne-.24,.1),A(ne,.36),A(ne+.24,.1)];C.poly(K<0?U:U.reverse(),te.plaster,[.72,.56,.36])}for(let[D,j]of[[-1,O],[1,Z]])for(let ne=0;ne<3;ne++)C.box(D*(P/2+1.05+.19+ne*.38),j-1.6,0,.4,1.6-.02-ne*.18,1.72+(D<0?1.2:.5),te.stone,Te.coping);o(...C.p(-P/2-1.8,O+1.6,0),.7,6),o(...C.p(P/2+1.7,Z+1.6,0),.7,6)}for(let k of[-1,1]){let D=null;for(let j=0;j<=40;j++){let ne=-P/2+P*j/40,K=[ne,S(ne)+.035,k*.89];D&&C.bar(D,K,.016,te.lamp,[1,.78,.42],4),D=K;let A=2+(j*7+(k>0?3:0))%4;for(let U=0;U<A;U++)C.box(ne+(U%2?.015:-.015),B(ne)-.14-U*.12,k*1.06,.013,.032,.013,te.lamp,[1,.76,.42]);j%5===2&&o(...C.p(ne,S(ne)+.25,k*.89),.3,4.5)}}i.decks.push({x:q,z:W,r:N,w:P+1.4,d:2.1,Y:S})}for(let[x,g,y]of[["puente2",2,3],["puente3",1,2]]){let P=e.L.find(j=>j.id===x).p,N=P[g],q=P[y],W=Math.hypot(q[0]-N[0],q[1]-N[1])+1.5,C=Math.atan2(q[1]-N[1],q[0]-N[0])*180/Math.PI,O=(N[0]+q[0])/2,Z=(N[1]+q[1])/2,S=r(O,Z).at(O,0,Z,C),B=x==="puente2"?2:1.5,k=Math.max(t(N[0],N[1]),t(q[0],q[1]))+.35,D=j=>k+.55*(1-4*j*j/W/W);for(let j=-W/2;j<W/2-.05;j+=.3)S.box(j+.15,D(j+.15)-.07,0,.27,.07,B,te.wood,rn(Te.plank,.85+s()*.3));for(let j of[-1,1]){S.box(0,k-.12,j*(B/2-.15),W,.28,.16,te.wood,Te.dark);let ne=null;for(let K=0;K<=8;K++){let A=-W/2+W*K/8,U=[A,D(A)+1,j*B/2];S.post(A,j*B/2,D(A)-.1,D(A)+1,.05,te.wood,Te.wood,5),ne&&(S.bar(ne,U,.045,te.wood,Te.wood,5),S.bar([ne[0],ne[1]-.45,ne[2]],[U[0],U[1]-.45,U[2]],.03,te.wood,Te.wood,4)),ne=U}}p(S,-W/2,k+1.2,B/2,.7,6),p(S,W/2,k+1.2,-B/2,.7,6),i.decks.push({x:O,z:Z,r:C,w:W,d:B,Y:D})}{let x=e.L.find(B=>B.id==="p_lago").p,g=x[1],y=x[2],P=Math.hypot(y[0]-g[0],y[1]-g[1]),N=Math.atan2(y[1]-g[1],y[0]-g[0])*180/Math.PI,q=(g[0]+y[0])/2,W=(g[1]+y[1])/2,C=r(q,W).at(q,0,W,N),O=Math.max(t(g[0],g[1]),t(y[0],y[1]))+.05,Z=B=>O+.55*(1-4*B*B/P/P),S=18;for(let B=0;B<S;B++){let k=-P/2+P*B/S,D=k+P/S,j=(ne,K,A)=>[ne,K,A];C.poly([j(k,Z(k),1.05),j(D,Z(D),1.05),j(D,Z(D),-1.05),j(k,Z(k),-1.05)],te.stone,Te.coping);for(let ne of[-1,1]){let K=[j(k,O-1.1,ne*1.05),j(D,O-1.1,ne*1.05),j(D,Z(D),ne*1.05),j(k,Z(k),ne*1.05)];C.poly(ne>0?K:K.reverse(),te.stone,Te.stone)}}for(let B of[-1,1]){let k=null;for(let D=0;D<=6;D++){let j=-P/2+P*D/6,ne=[j,Z(j)+.72,B*.98];C.post(j,B*.98,Z(j)-.1,Z(j)+.78,.085,te.wood,Te.wood,6),k&&C.bar(k,ne,.075,te.wood,Te.wood,6),k=ne}}i.decks.push({x:q,z:W,r:N,w:P,d:2.1,Y:Z})}{let y=r(-26,45.5).at(-26,0,45.5,15),P=i.lvAt(-26,45.5);if(P>-20){let N=(W,C,O,Z,S)=>{let k=[];for(let D=0;D<7;D++){let j=D/7*6.2832,ne=O*(.8+s()*.4);k.push([Math.cos(j)*ne,Math.sin(j)*ne])}for(let D=0;D<7;D++){let j=k[D],ne=k[(D+1)%7],K=.62;y.poly([[W+ne[0],P-1,C+ne[1]],[W+j[0],P-1,C+j[1]],[W+j[0]*K,P+Z,C+j[1]*K],[W+ne[0]*K,P+Z,C+ne[1]*K]],te.stone,rn(S,.85+s()*.25)),y.poly([[W,P+Z+.08,C],[W+ne[0]*K,P+Z,C+ne[1]*K],[W+j[0]*K,P+Z,C+j[1]*K]],te.stone,S)}},q=[.4,.35,.29];for(let[W,C,O,Z]of[[0,0,.95,1.9],[.75,.35,.8,1.35],[-.8,.2,.85,1.15],[.2,1.05,.85,.8],[-.35,-.85,.9,1],[1.5,-.45,.75,.65],[-1.7,-.3,.7,.55],[1.1,1.35,.65,.42],[-1.15,1.2,.7,.38],[.9,-1.35,.7,.45],[-1.3,-1.4,.6,.3],[2.2,.5,.55,.22]])N(W,C,O,Z,rn(q,.8+s()*.45));y.ghost=!0;for(let W=0;W<7;W++){let C=-.5+W*.17,O=[.62,.72,.74];y.poly([[C,P+1.85,.95],[C+.15,P+1.85,.95],[C+.19,P+.02,2+s()*.3],[C-.03,P+.02,2+s()*.3]],te.canvas,O)}y.ghost=!1,o(...y.p(0,P+1.2,2.4),.6,6)}}{let y=r(-34.2,82.5).at(-34.2,0,82.5,8),P=t(-34.2,82.5),N=[.56,.49,.39],q=P+2.15;for(let[O,Z,S,B]of[[.7,.9,4.9,.34],[1.1,-.9,4.1,.3],[-.5,1.35,3.6,.26],[.2,-1.5,4.5,.28]])y.bar([O,P-1,Z],[O+.15,P+S,Z+.1],B,te.plaster,N,9,B*.72),y.bar([O+.08,P+S*.72,Z],[O+.75,P+S*.98,Z+(Z>0?.7:-.7)],B*.5,te.plaster,N,7,B*.36);y.box(.4,P-.6,0,2.1,.6+2.15,1.9,te.plaster,N);for(let O=0;O<8;O++)y.box(1.75+O*.3,P-.4,0,.32,.4+2-O*.3,1.1,te.plaster,rn(N,.92));let W=Math.max(i.lvAt(-34.2-5.5,82.5),P-.6),C=[.05,.3,.62];for(let O of[-.48,.48]){let Z=null;for(let S=0;S<=10;S++){let B=S/10,k=-.6-B*4.6,D=q+.05+(W+.12-q)*(1-Math.pow(1-B,1.5))+.1*Math.sin(B*9);if(Z){let j=(K,A,U)=>[K[0],K[1]+U,O+A],ne=[k,D];y.poly([j(ne,-.34,0),j(ne,.34,0),j(Z,.34,0),j(Z,-.34,0)],te.flat,C);for(let K of[-1,1]){let A=[j(Z,K*.34,0),j(ne,K*.34,0),j(ne,K*.42,.26),j(Z,K*.42,.26)];y.poly(A,te.flat,C),y.poly(A.slice().reverse(),te.flat,rn(C,.8))}y.poly([j(Z,-.34,-.03),j(Z,.34,-.03),j(ne,.34,-.03),j(ne,-.34,-.03)],te.flat,rn(C,.7))}Z=[k,D]}}i.solids.push({x:-34.2+.3,z:82.5,w:2.6,d:2.4,r:8})}{let x=(P,N,q=.45,W=Te.stone)=>{let C=Math.max(...P.map(O=>t(O[0],O[1])));for(let O=0;O<P.length-1;O++){let Z=P[O],S=P[O+1],B=Math.hypot(S[0]-Z[0],S[1]-Z[1]),k=(Z[0]+S[0])/2,D=(Z[1]+S[1])/2,j=r(k,D).at(k,0,D,Math.atan2(S[1]-Z[1],S[0]-Z[0])*180/Math.PI),ne=C;j.box(0,ne-2.6,0,B+q*.8,2.6+N,q,te.stone,W)}};x([[14,-20.5],[20,-22.3],[26.4,-21.4],[33,-18],[40,-14.4],[46,-10.4]],.42),x([[46,-10.4],[52,-9],[56,-8.4],[60.6,-14],[60.8,-24]],.34),x([[42.5,-93],[41,-82],[39.5,-75],[43,-67],[51.5,-54]],.12,.6,Te.coping);let g=r(59,-48).at(59,0,-48,6),y=t(60,-48)+.35;for(let P=-5.5;P<5.5;P+=.3)g.box(P+.15,y-.08,0,.27,.08,13,te.wood,rn(Te.plank,.85+s()*.3));for(let P of[-5,0,5])for(let N of[-6,0,6])g.post(P,N,y-3.4,y-.05,.11,te.wood,Te.dark,6);for(let[P,N,q]of[[-6.4,-5.4,-1.8],[-6.4,1.8,5.4],[6.4,-5.4,3.6]]){g.bar([N,y+.95,P],[q,y+.95,P],.045,te.wood,Te.wood,5);for(let W=N;W<=q+.01;W+=1.8)g.post(W,P,y,y+.95,.045,te.wood,Te.wood,5)}for(let P of[-4,0,4])for(let N of[-1.5,2.5]){let q=g.p(N,0,P);i.pathGap(q[0],q[2])>1.9&&c(g,N,y,P,Math.PI/2)}p(g,-5.2,y+1,-6.2,.7,7),p(g,-5.2,y+1,6.2,.7,7),i.decks.push({x:59,z:-48,r:6,w:11,d:13,Y:()=>y})}for(let[x,g,y]of[[47.4,-56.8,324],[-28.6,9,40],[30.8,-130.2,298],[-108.5,172.2,334],[-57.6,-203.9,204]]){let P=r(x,g).at(x,0,g,y),N=t(x,g)+.25;for(let q=0;q<6;q++)P.box(-1+q*-.38,N-.22*q-.5,0,.4,.5,1.6,te.stone,Te.coping);for(let q of[-.8,.8])P.bar([-.6,N+.9,q],[-2.6,N-.35,q],.025,te.metal,Te.white2,5)}{let y=r(10.5,-218.5).at(10.5,0,-218.5,33),P=t(10.5,-218.5);for(let N of[-1,1]){y.box(N*3.1,P-.5,0,.6,3,.6,te.stone,Te.stone),y.box(N*3.1,P+2.5,0,.75,.14,.75,te.stone,Te.coping);for(let q of[.15,1.05,2])y.bar([N*2.8,P+q,0],[N*.04,P+q,0],.03,te.metal,[.06,.07,.07],4);for(let q=0;q<=11;q++)y.bar([N*(.06+q*.249),P+.15,0],[N*(.06+q*.249),P+2,0],.016,te.metal,[.06,.07,.07],4)}i.solids.push({x:10.5,z:-218.5,w:6.8,d:.5,r:33})}{let x=va.luz[0],g=[],y=(C,O)=>{for(let Z of e.B)if(Math.hypot(Z.x-C,Z.z-O)<Math.hypot(Z.w,Z.d)/2+2)return!0;for(let Z of e.L)for(let S=0;S<Z.p.length-1;S++){let B=Z.p[S],k=Z.p[S+1],D=k[0]-B[0],j=k[1]-B[1],ne=Math.max(0,Math.min(1,((C-B[0])*D+(O-B[1])*j)/(D*D+j*j||1)));if(Math.hypot(B[0]+D*ne-C,B[1]+j*ne-O)<Z.w/2+1)return!0}return i.lvAt(C,O)>t(C,O)-.3||C>-206&&C<-150&&O>-130&&O<-66},P=0,N=0;for(let C=0;C<x.length-1;C++){let O=x[C],Z=x[C+1],S=Math.hypot(Z[0]-O[0],Z[1]-O[1]);for(;P<N+S;){let B=(P-N)/S,k=O[0]+(Z[0]-O[0])*B,D=O[1]+(Z[1]-O[1])*B,j=0;for(let ne=0;ne<26&&!j;ne++){let K=(ne%2?1:-1)*Math.ceil(ne/2)*1.6,A=k-(Z[1]-O[1])/S*0+(Z[0]-O[0])/S*K,U=D+(Z[1]-O[1])/S*K;Math.abs(A)<545&&Math.abs(U)<625&&!y(A,U)&&(j=1,g.push([A,U,Math.atan2(Z[1]-O[1],Z[0]-O[0])]))}P+=62}N+=S}let q=[-1.1,0,1.1],W=null;for(let[C,O,Z]of g){let S=r(C,O).at(C,0,O,Z*180/Math.PI),B=t(C,O),k=B+11.2;S.post(0,0,B-.3,k+.25,.15,te.stone,[.46,.45,.42],8,.1);for(let j of[k,k-1.15]){S.box(0,j-.06,0,.1,.12,2.5,te.metal,[.34,.35,.35]);for(let ne of q)S.post(0,ne,j+.06,j+.24,.05,te.plaster,[.3,.16,.11],6)}let D=q.map(j=>S.p(0,k+.24,j));if(W)for(let j=0;j<3;j++){let ne=W[j],K=D[j],A=r((ne[0]+K[0])/2,(ne[2]+K[2])/2).at(0,0,0,0),U=ne;for(let $=1;$<=8;$++){let Q=$/8,oe=[ne[0]+(K[0]-ne[0])*Q,ne[1]+(K[1]-ne[1])*Q-1.1*4*Q*(1-Q),ne[2]+(K[2]-ne[2])*Q];A.bar(U,oe,.014,te.rope,[.07,.07,.07],3),U=oe}}W=D,i.solids.push({x:C,z:O,w:.5,d:.5,r:0})}i.poles=g}{let x=r(-58,334).at(-58,0,334,0),g=-1e9;for(let y=0;y<24;y++)for(let P of[0,6,11])g=Math.max(g,t(-58+Math.cos(y*.2618)*P,334+Math.sin(y*.2618)*P));g+=.05,x.disc(11,g,te.plaster,[.52,.44,.31],40);for(let y=0;y<40;y++){let P=y/40*6.2832,N=(y+1)/40*6.2832,q=(W,C)=>[Math.cos(W)*11,C,Math.sin(W)*11];x.poly([q(N,g-1),q(P,g-1),q(P,g),q(N,g)],te.stone,Te.stone)}i.decks.push({x:-58,z:334,r:0,w:15.5,d:15.5,Y:()=>g})}{let x=e.pitch,g=[(x[0][0]+x[3][0])/2,(x[0][1]+x[3][1])/2],y=[(x[1][0]+x[2][0])/2,(x[1][1]+x[2][1])/2],P=Math.atan2(y[1]-g[1],y[0]-g[0])*180/Math.PI,N=Math.hypot(y[0]-g[0],y[1]-g[1]),q=Math.hypot(x[3][0]-x[0][0],x[3][1]-x[0][1]),W=(g[0]+y[0])/2,C=(g[1]+y[1])/2,O=r(W,C).at(W,0,C,P),Z=t(W,C)+.05,S=(U,$,Q,oe)=>O.poly([[U-Q/2,Z,$+oe/2],[U+Q/2,Z,$+oe/2],[U+Q/2,Z,$-oe/2],[U-Q/2,Z,$-oe/2]],te.flat,[.75,.77,.72]),B=N>=q?N:q,k=N>=q,D=(k?N:q)/2-1.5,j=(k?q:N)/2-1.5;!k&&O.at(W,0,C,P+90),S(0,j,D*2,.12),S(0,-j,D*2,.12),S(D,0,.12,j*2),S(-D,0,.12,j*2),S(0,0,.12,j*2);for(let U of[-1,1]){for(let $ of[-2.8,2.8])O.post(U*D,$,Z,Z+2.3,.06,te.metal,Te.white2,6);O.bar([U*D,Z+2.3,-2.8],[U*D,Z+2.3,2.8],.06,te.metal,Te.white2,6);for(let $=0;$<9;$++){let Q=-2.8+$*.7;O.bar([U*D,Z+2.3,Q],[U*(D+1.4),Z,Q],.012,te.rope,Te.white2,3)}}let K=r(-88,180).at(-88,0,180,8),A=t(-88,180)+.06;for(let U of[-1,1])K.post(U*8.6,0,A,A+3.3,.09,te.metal,Te.metal,6),K.box(U*8.1,A+2.8,0,.06,1.05,1.7,te.flat,Te.white2),K.bar([U*7.9,A+3,-.23],[U*7.9,A+3,.23],.02,te.metal,Te.redm,4);for(let[U,$,Q,oe]of[[0,4.6,17,.07],[0,-4.6,17,.07],[8.5,0,.07,9.2],[-8.5,0,.07,9.2],[0,0,.07,9.2]])K.poly([[U-Q/2,A,$+oe/2],[U+Q/2,A,$+oe/2],[U+Q/2,A,$-oe/2],[U-Q/2,A,$-oe/2]],te.flat,[.75,.77,.72])}{let x=[[.75,.75,.74],[.12,.12,.13],[.4,.42,.44],[.45,.05,.04],[.06,.12,.28],[.62,.6,.55],[.8,.8,.8]],g=(y,P,N)=>{let q=r(y,P).at(y,0,P,N),W=t(y,P)+.04,C=x[Math.floor(s()*7)],O=s()<.35?.25:0;for(let B of[-2,-1,0,1,2]){let k=q.p(0,0,B);if(i.pathGap(k[0],k[2])<2.1)return}q.box(0,W+.28,0,1.78,.55+O*.4,4.2+O,te.metal,C);let Z=[[-.8,W+.83+O*.4,1.15],[.8,W+.83+O*.4,1.15],[.8,W+.83+O*.4,-1.75-O*.3],[-.8,W+.83+O*.4,-1.75-O*.3]],S=[[-.66,W+1.42+O,.45],[.66,W+1.42+O,.45],[.66,W+1.42+O,-1.35-O],[-.66,W+1.42+O,-1.35-O]];for(let B=0;B<4;B++){let k=(B+1)%4;q.poly([Z[B],Z[k],S[k],S[B]],te.glass,[.03,.04,.05])}q.poly(S,te.metal,C);for(let B of[-.82,.82])for(let k of[-1.35,1.3]){q.bar([B-.11,W+.31,k],[B+.11,W+.31,k],.32,te.dark,[.03,.03,.03],10);let D=Math.sign(B),j=10,ne=[];for(let K=0;K<j;K++){let A=K/j*6.2832*-D;ne.push([B+.11*D,W+.31+Math.sin(A)*.32,k+Math.cos(A)*.32])}q.poly(ne,te.dark,[.1,.1,.1])}};for(let[y,P,N]of[[-121,-206,-154],[-104,-206,-154],[-98,-206,-154],[-86,-204,-153],[-80,-204,-153],[-69,-200,-160]])for(let q=P;q<=N;q+=2.7){let W=r(q,y).at(q,0,y,-3),C=t(q,y)+.045;W.poly([[-.06,C,2.4],[.06,C,2.4],[.06,C,-2.4],[-.06,C,-2.4]],te.flat,[.72,.71,.66]),s()<(y<-90?.42:.2)&&q<N-1&&g(q+1.35,y,-3+(s()<.5?180:0))}for(let y=76;y<166;y+=2.8)s()<.42&&g(108.4+(y-76)*.05,y,90+(s()<.5?180:0));for(let[y,P,N]of[[146,60,20],[176,140,-15],[150,28,25],[205,240,-20]])g(y,P,N)}for(let x of e.L){if(x.c!=="stone"&&x.id!=="servicio"&&x.id!=="camp1"&&x.id!=="camp2"&&x.id!=="acceso")continue;let g=5,y=0;for(let P=0;P<x.p.length-1;P++){let N=x.p[P],q=x.p[P+1],W=Math.hypot(q[0]-N[0],q[1]-N[1]);for(;g<y+W;){let C=(g-y)/W,O=Math.round(g/15)%2?1:-1,Z=-(q[1]-N[1])/W*O,S=(q[0]-N[0])/W*O,B=N[0]+(q[0]-N[0])*C+Z*(x.w/2+.45),k=N[1]+(q[1]-N[1])*C+S*(x.w/2+.45);if(i.lvAt(B,k)<t(B,k)-.05){let D=r(B,k).at(B,0,k,0),j=t(B,k);i.posts.push([B,k]),D.post(0,0,j,j+2.35,.045,te.metal,[.05,.05,.05],5),D.box(0,j+2.35,0,.22,.26,.22,te.lamp,[1,.72,.36]),D.box(0,j+2.61,0,.32,.06,.32,te.metal,[.05,.05,.05]),o(B,j+2.4,k,.85,8)}g+=15}y+=W}}let T=(x,g,y)=>{let P=!1;for(let N=0,q=x.length-1;N<x.length;q=N++)x[N][1]>y!=x[q][1]>y&&g<(x[q][0]-x[N][0])*(y-x[N][1])/(x[q][1]-x[N][1])+x[N][0]&&(P=!P);return P},F=(x,g,y)=>{for(let P of e.B)if(Math.hypot(P.x-x,P.z-g)<Math.hypot(P.w,P.d)/2+y)return!1;for(let P of e.pools)for(let N=0;N<P.p.length;N+=2)if(Math.hypot(P.p[N]-x,P.p[N+1]-g)<y+2.5)return!1;for(let P of e.L)for(let N=0;N<P.p.length-1;N++){let q=P.p[N],W=P.p[N+1],C=W[0]-q[0],O=W[1]-q[1],Z=Math.max(0,Math.min(1,((x-q[0])*C+(g-q[1])*O)/(C*C+O*O||1)));if(Math.hypot(q[0]+C*Z-x,q[1]+O*Z-g)<P.w/2+y)return!1}return i.treeFree(x,g,y)&&i.lvAt(x,g)<t(x,g)-.1},E=e.G[1],_=0,d=[[.7,.2,.05],[.1,.28,.45],[.12,.36,.2],[.72,.5,.08],[.4,.42,.42],[.55,.1,.1]];for(let x=0;x<900&&_<26;x++){let g=50+s()*62,y=226+s()*104;if(!T(E,g,y)||!F(g,y,2.2))continue;let P=r(g,y).at(g,0,y,s()*360),N=t(g,y),q=d[Math.floor(s()*6)],W=1.25+s()*.7;P.cone(W,N,1.25+W*.2,te.canvas,q,8,0,0,0,6.2832,-.75),_++,i.extra.push([g,y,W+1])}let M=0;for(let x of[e.G[0],e.G[1],e.G[5],e.G[8]])for(let g=0;g<60;g++){let y=x.map(O=>O[0]),P=x.map(O=>O[1]),N=Math.min(...y)+s()*(Math.max(...y)-Math.min(...y)),q=Math.min(...P)+s()*(Math.max(...P)-Math.min(...P));if(x===e.G[5]||M>46||!T(x,N,q)||!F(N,q,1.8)||i.extra.some(O=>Math.hypot(O[0]-N,O[1]-q)<O[2]+2.5))continue;let W=r(N,q).at(N,0,q,s()*180),C=t(N,q);W.box(0,C+.7,0,1.8,.06,.75,te.wood,Te.plank);for(let O of[-1,1])W.box(0,C+.42,O*.72,1.8,.05,.28,te.wood,Te.plank),W.box(O*.7,C,0,.09,.7,.6,te.wood,Te.wood);i.extra.push([N,q,1.6]),M++}for(let[x,g]of[[63,-26],[64,-18],[71.5,-22],[72,-8],[70,-1],[62,-3],[58,3],[53,2],[73,-15]]){if(i.lvAt(x,g)>t(x,g)-.1||i.poolAt(x,g)||!i.treeFree(x,g,1))continue;let y=r(x,g).at(x,0,g,s()*90);u(y,0,t(x,g)+.02,0,!0)}I(r(66,-8).at(0,0,0,0),[56,t(56,-8)+3.6,-8],[83,t(83,-14)+3.4,-14],.7,30,.6),I(r(66,-8).at(0,0,0,0),[62,t(62,8)+3.6,8],[83,t(83,0)+3.4,0],.6,24,.6);for(let[x,g,y,P,N]of[[-58,-93,-29,-49,1500],[-54,264,-38,300,300],[-42,29,-14,62,130]]){let q=0;for(let W=0;W<N*3&&q<N;W++){let C=x+s()*(y-x),O=g+s()*(P-g),Z=i.lvAt(C,O);if(Z<-20||Z-t(C,O)<.12||Math.sin(C*.35+1)*Math.cos(O*.31)+s()*.9<.12)continue;q++;let S=.13+s()*.21,B=s()*6.28,k=Z+.012+s()*.012,D=r(C,O).at(C,0,O,0),j=[.05+s()*.07,.17+s()*.12,.035+s()*.03];D.ghost=!0;let ne=[];for(let K=0;K<=7;K++){let A=B+K/7*5.7;ne.push([Math.cos(A)*S,k,Math.sin(A)*S])}for(let K=0;K<7;K++)D.poly([[0,k,0],ne[K+1],ne[K]],te.flat,j);if(q%16===0){let K=.1+s()*.05;for(let A=0;A<6;A++){let U=A/6*6.28;D.poly([[Math.cos(U)*.02,k+.06,Math.sin(U)*.02],[Math.cos(U+.45)*K,k+.17,Math.sin(U+.45)*K],[Math.cos(U)*K*1.35,k+.23,Math.sin(U)*K*1.35],[Math.cos(U-.45)*K,k+.17,Math.sin(U-.45)*K]],te.canvas,[.36,.16,.62])}}D.ghost=!1}}let R=Tt+"in vec3 nrm,col;in vec2 suv;in float mt;out vec3 vW,vN,vC;out vec2 vU;flat out int vM;void main(){vW=position;vN=nrm;vC=col;vU=suv;vM=int(mt+.5);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",L=Tt+an+`uniform sampler2D tStraw,tRok;in vec3 vW,vN,vC;in vec2 vU;flat in int vM;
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
 if(pool)c=through(c,vW,lv);else if(vW.y<uCamL||uWet>.5)c=through(c,vW,max(uCamL,vW.y+.0001));fin(c,vW,1.);}`.replace("uniform sampler2D tStraw",`uniform vec4 uPools[${Y.length}];float vBase(vec3 p){return 1.2+max(p.x-150.,0.)*.12;}float uPoolL(vec3 p){float b=1e9,l=-99.;for(int i=0;i<${Y.length};i++){float d=distance(p.xz,uPools[i].xy);if(d<b){b=d;l=uPools[i].z;}}return l;}uniform sampler2D tStraw`),ee=new ut({glslVersion:Lt,vertexShader:R,fragmentShader:L,side:Rt,uniforms:Object.assign({tStraw:{value:i.tex.straw},tRok:{value:i.tex.rock},uPools:{value:Y.map(x=>{let g=0,y=0,P=x.p.length/2;for(let N=0;N<P;N++)g+=x.p[N*2]/P,y+=x.p[N*2+1]/P;return new dt(g,y,x.lv,0)})}},i.U)}),X=i.depthMat("precision highp float;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}"),z=0;i.meshParts=(x,g,y,P)=>{for(let N in x){let q=x[N];if(!q.n)continue;let W=new mi(new Float32Array(q.v),12),C=new vt;C.setAttribute("position",new Qt(W,3,0)),C.setAttribute("nrm",new Qt(W,3,3)),C.setAttribute("suv",new Qt(W,2,6)),C.setAttribute("col",new Qt(W,3,8)),C.setAttribute("mt",new Qt(W,1,11)),C.setIndex(q.i),C.computeBoundingSphere(),z+=q.i.length/3;let O=new ht(C,ee);O.matrixAutoUpdate=!1,O.renderOrder=.5,g.add(O);for(let Z of[y,P]){let S=new ht(C,X);S.matrixAutoUpdate=!1,Z.add(S)}}},i.body.add(a),i.meshParts(a,i.scene,i.shadowNear,i.shadowFar),i.lights=n,i.buildTris=z,i.lampMap=x=>{let P=new Float32Array(4300800),N=new Uint8Array(1120*1280*4);for(let C of[...n,...x]){let O=C[5]||[1,.6,.27],Z=C[4]*1.35,S=C[0]+560,B=C[2]+640,k=Math.min(1.2,C[3]*.62);for(let D=Math.max(0,Math.ceil(B-Z-.5));D<=Math.min(1279,B+Z-.5);D++)for(let j=Math.max(0,Math.ceil(S-Z-.5));j<=Math.min(1119,S+Z-.5);j++){let ne=Math.hypot(j+.5-S,D+.5-B)/Z;if(ne>=1)continue;let K=k*(ne<.25?1-ne*1.52:ne<.6?.62-(ne-.25)*1.2:.2*(1-ne)/.4),A=K*K*1.35,U=(D*1120+j)*3;P[U]+=O[0]*A,P[U+1]+=O[1]*A,P[U+2]+=O[2]*A}}let q=.46;for(let C=0,O=0;C<P.length;C+=3,O+=4){let Z=Math.max(P[C],P[C+1],P[C+2]);if(Z<=0)continue;let S=q*(1-Math.exp(-Z/q))/Z;for(let B=0;B<3;B++)N[O+B]=Math.min(255,255*Math.sqrt(P[C+B]*S)+.5);N[O+3]=255}let W=new sn(N,1120,1280,$t);W.minFilter=W.magFilter=_t,W.generateMipmaps=!1,W.needsUpdate=!0,i.U.uLamp.value?.dispose(),i.U.uLamp.value=W},i.lampMap([])}function Qh(i){let{U:e,tex:t}=i,n={},s=(v,p,V,Y,T,F,E,_={})=>{let d=new _i;d.setAttribute("position",new gt(V,3)),d.setIndex(Y);let M=new Float32Array(v*4),R=99,L=()=>(R=R*16807%2147483647)/2147483647;for(let z=0;z<v;z++)M.set([L()*p,L()*p,L(),L()],z*4);d.setAttribute("io",new Fi(M,4)),d.instanceCount=v;let ee=new ut(Object.assign({glslVersion:Lt,vertexShader:Tt+T,fragmentShader:Tt+an+F,side:Rt,uniforms:Object.assign({uH:{value:i.hTex},uLv:{value:i.lTex},tMask:{value:t.mask},tCore:{value:t.ground},uLn:{value:p}},e)},_)),X=new ht(d,ee);return X.frustumCulled=!1,X.renderOrder=E,X.matrixAutoUpdate=!1,i.scene.add(X),X},a=[],r=[];for(let v=0;v<5;v++){let p=v*1.31,V=Math.cos(p),Y=Math.sin(p),T=Math.cos(v*2.4)*.055*v,F=Math.sin(v*2.4)*.055*v,E=a.length/3,_=.0075;a.push(T-V*_,0,F-Y*_,T+V*_,0,F+Y*_,T+Y*.03-V*_*.7,.55,F-V*.03-Y*_*.7,T+Y*.03+V*_*.7,.55,F-V*.03+Y*_*.7,T+Y*.09,1,F-V*.09),r.push(E,E+1,E+2,E+1,E+3,E+2,E+2,E+3,E+4)}let o=i.phone?17:26;n.grass=s(i.phone?6e3:26e3,o,a,r,`in vec4 io;uniform sampler2D uH,uLv,tMask,tCore;uniform vec4 uBx;uniform vec2 uBh;uniform float uLn;out vec3 vW,vC;out float vY;void main(){vec2 b=io.xy+uLn*floor((uCam.xz-io.xy)/uLn+.5);{vec2 q=b-uBx.xy;if(abs(dot(q,uBx.zw))<uBh.x&&abs(dot(q,vec2(-uBx.w,uBx.z)))<uBh.y){gl_Position=vec4(2.,2.,2.,1.);vY=0.;vW=vC=vec3(0.);return;}}vec2 u=cuv(b);vec3 m=textureLod(tMask,u,0.).rgb;float d=distance(b,uCam.xz),k=smoothstep(uLn*.5,uLn*.36,d);
   float g=step(.30+.5*io.z,m.b)*step(m.r,.47)*step(m.g,.46)*step(textureLod(uLv,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r,textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r-.12);float h=(.035+.045*io.w)*(1.+.7*smoothstep(.6,.85,vn(b*.35)))*k*g;if(h<.01||abs(uCam.y-textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r)>9.){gl_Position=vec4(2.,2.,2.,1.);return;}
   float a=io.z*6.283;vec3 p=position;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz*(1.+h*3.);p.y*=h;float w=sin(uTime*1.9+b.x*.8+b.y*.5)*.5+sin(uTime*3.1+b.x*2.)*.2;p.xz+=vec2(.7,.3)*w*.35*position.y*position.y*h;
   vW=vec3(b.x+p.x,textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r+p.y-.005,b.y+p.z);vC=lin(textureLod(tCore,u,2.).rgb);vC=(vC*vec3(1.02,1.40,.52)+vec3(.010,.022,0.))*mix(vec3(.85,.95,.8),vec3(1.3,1.18,.9),io.w);vY=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,"in vec3 vW,vC;in float vY;void main(){vec3 n=vec3(0.,1.,0.);float s=shadow(vW,n,1.4);float sky=textureLod(uCanopy,cuv(vW.xz),0.).g;vec3 v=normalize(uCam-vW);float bk=pow(sat(dot(-v,uSun)),4.);vec3 a=vC*mix(.62,1.42,vY);vec3 c=a*uSunC*.3183*s*(uSun.y*.9+.18+bk*1.1*vY)+a*uUp*mix(.30,1.,sky)*mix(.55,1.,vY)+a*lamps(vW);fin(c,vW,1.);}",1.5);{let v=i.J.pools[1].p.flat(),p=v.length/2,V=0,Y=0,T=0,F=0,E=0;for(let X=0;X<p;X++)V+=v[X*2]/p,Y+=v[X*2+1]/p;for(let X=0;X<p;X++){let z=v[X*2]-V,x=v[X*2+1]-Y;T+=z*z,F+=x*x,E+=z*x}let _=.5*Math.atan2(2*E,T-F),d=Math.cos(_),M=Math.sin(_),R=0,L=0;for(let X=0;X<p;X++)R=Math.max(R,Math.abs((v[X*2]-V)*d+(v[X*2+1]-Y)*M)),L=Math.max(L,Math.abs(-(v[X*2]-V)*M+(v[X*2+1]-Y)*d));let ee=n.grass.material.uniforms;ee.uBx={value:new dt(V,Y,d,M)},ee.uBh={value:new st(R+.45,L+.45)}}let l=[],h=[];for(let v=0;v<4;v++){let p=v*1.7,V=Math.cos(p),Y=Math.sin(p),T=l.length/3;for(let F=0;F<=5;F++){let E=.022*(1-F/6.5);if(l.push(-V*E+Math.cos(v*2.1)*.09,F/5,-Y*E+Math.sin(v*2.1)*.09,V*E+Math.cos(v*2.1)*.09,F/5,Y*E+Math.sin(v*2.1)*.09),F<5){let _=T+F*2;h.push(_,_+1,_+2,_+1,_+3,_+2)}}}n.weed=s(i.phone?1800:6500,i.phone?30:46,l,h,`in vec4 io;uniform sampler2D uH,uLv,tCore;uniform vec3 uPl[9];uniform float uLn;uniform vec2 uFlow;out vec3 vW,vC;out float vY,vL;void main(){vec2 b=io.xy+uLn*floor((uCam.xz-io.xy)/uLn+.5);vec2 q=vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.);float y=textureLod(uH,q,0.).r,l=textureLod(uLv,q,0.).r;float d=l-y;vec3 col=lin(textureLod(tCore,cuv(b),1.).rgb);float g=smoothstep(.015,.05,col.g-col.r)*step(.45,d)*step(l,20.)*step(-20.,l);float h=min(.35+.75*io.w,d*.62)*g*smoothstep(uLn*.5,uLn*.42,distance(b,uCam.xz));for(int i=0;i<9;i++)if(distance(b,uPl[i].xy)<uPl[i].z)h=0.;
   if(h<.05){gl_Position=vec4(2.,2.,2.,1.);return;}float a=io.z*6.283,t=position.y;vec3 p=position;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;float w=sin(uTime*1.5-t*3.2+b.x*.9+b.y*.7);p.xz+=(uFlow*(.75+.25*w)+vec2(-uFlow.y,uFlow.x)*w*.25)*h*t*t*.95;p.y=t*h*(1.-.22*t);vW=vec3(b.x+p.x,y+p.y-.02,b.y+p.z);vC=mix(vec3(.045,.105,.020),vec3(.10,.17,.035),io.w)*(.55+.75*t);vY=t;vL=l;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,"in vec3 vW,vC;in float vY,vL;void main(){vec3 n=vec3(0.,1.,0.);float s=shadow(vW,n,1.2);float sky=textureLod(uCanopy,cuv(vW.xz),0.).g;vec3 c=vC*(uSunC*.3183*s*sunIn(vW,vL)*1.05+uUp*mix(.35,1.,sky)*exp(-max(vL-vW.y,0.)*.1)+lamps(vW));fin(through(c,vW,vL),vW,1.);}",1.6),n.weed.material.uniforms.uPl={value:Array.from({length:9},(v,p)=>{let V=i.J.pools[p]?.p.flat();if(!V)return new ve(0,0,-1);let Y=1e9,T=-1e9,F=1e9,E=-1e9;for(let _=0;_<V.length;_+=2)Y=Math.min(Y,V[_]),T=Math.max(T,V[_]),F=Math.min(F,V[_+1]),E=Math.max(E,V[_+1]);return new ve((Y+T)/2,(F+E)/2,Math.hypot(T-Y,E-F)/2+.5)})},n.weed.material.uniforms.uFlow={value:new st(.3,.5)};let f=[-.5,0,0,-.18,.16,0,-.18,-.14,0,.25,.1,0,.25,-.08,0,.5,.13,0,.5,-.12,0,.32,0,0],m=[0,2,1,1,2,3,2,4,3,3,4,7,3,7,5,4,6,7],u=i.fish,b=new _i;b.setAttribute("position",new gt(f,3)),b.setIndex(m),b.setAttribute("io",new Fi(u.a,4)),b.setAttribute("id",new Fi(u.b,4)),b.instanceCount=u.n;let c=new ut({glslVersion:Lt,side:Rt,uniforms:Object.assign({},e),vertexShader:Tt+`in vec4 io,id;out vec3 vW;out vec2 vP;out float vL,vS,vK;void main(){vK=id.z;vec3 p=position;float s=id.w;float t=uTime*(.6+.5*fract(s*7.3))+s*50.;p.z+=sin(uTime*(7.+4.*fract(s*3.7))-p.x*5.+s*30.)*.09*(p.x+.35);vec2 f=id.xy,sd=vec2(-f.y,f.x);p*=(.13+.15*fract(s*5.1))*(1.+.9*id.z);float yaw=sin(t*.7)*.35;vec2 h=-f*cos(yaw)+sd*sin(yaw);vec2 w=vec2(-h.y,h.x);/* nose into the current */
   vec3 c=io.xyz;c.xz+=sd*sin(t*.5)*.7+f*sin(t*.31+s*9.)*.9;c.y+=sin(t*.43)*.10;vW=vec3(c.x-h.x*p.x+w.x*p.z,c.y+p.y,c.z-h.y*p.x+w.y*p.z);vP=position.xy;vL=io.w;vS=s;gl_Position=distance(vW,uCam)>70.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:Tt+an+"in vec3 vW;in vec2 vP;in float vL,vS,vK;void main(){float k=smoothstep(-.10,.12,vP.y);vec3 a=mix(vec3(.55,.60,.58),fract(vS*3.1)<.3?vec3(.30,.20,.07):vec3(.13,.17,.14),k);if(vK>.5)a=mix(vec3(.95,.30,.05),vec3(.95,.90,.82),step(.80,fract(vS*5.7+floor(vP.x*3.)*.31)));float s=shadow(vW,vec3(0.,1.,0.),0.);vec3 c=a*(uSunC*.3183*s*sunIn(vW,vL)*.8+uUp*.75+lamps(vW));fin(through(c,vW,vL),vW,1.);}"}),I=new ht(b,c);I.frustumCulled=!1,I.renderOrder=1.55,i.scene.add(I),n.fish=I,n.route=new ht(new vt,new ut({glslVersion:Lt,transparent:!0,depthWrite:!1,side:Rt,uniforms:Object.assign({},e),vertexShader:Tt+"in vec2 ru;out vec2 vR;out vec3 vW;void main(){vR=ru;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position.z-=.0006*gl_Position.w;}",fragmentShader:Tt+an+"uniform float uA;in vec2 vR;in vec3 vW;void main(){float e=abs(vR.x);float a=smoothstep(1.,.82,e);float ch=smoothstep(.12,.0,abs(fract(vR.y*.22-uTime*.55-e*.18)-.5)-.10);vec3 c=mix(vec3(.93,.42,.12),vec3(1.,.93,.80),ch*.85*(1.-e*.5));c=mix(vec3(1.),c,smoothstep(.98,.72,e));oC=vec4(c,a*uA);}"})),n.routeX=new ht(n.route.geometry,n.route.material.clone()),Object.assign(n.routeX.material.uniforms,e),n.routeX.material.depthFunc=us,n.route.material.uniforms.uA={value:.95},n.routeX.material.uniforms.uA={value:.5};for(let v of[n.route,n.routeX])v.renderOrder=22,v.visible=!1,v.frustumCulled=!1,v.matrixAutoUpdate=!1,i.scene.add(v);return n.infra=new ht(new vt,new ut({glslVersion:Lt,transparent:!0,depthWrite:!1,depthTest:!1,side:Rt,vertexShader:"in vec2 ru;in vec3 ink;out vec2 vR;out vec3 vK;void main(){vR=ru;vK=ink;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 vR;in vec3 vK;out vec4 oC;void main(){float e=abs(vR.x);oC=vec4(mix(vK,vec3(.03,.08,.12),smoothstep(.50,.66,e)),smoothstep(1.,.86,e)*.96);}"})),n.infra.renderOrder=21,n.infra.visible=!1,n.infra.frustumCulled=!1,n.infra.matrixAutoUpdate=!1,i.scene.add(n.infra),n}var Wi=(i,e=1)=>new ve(i[0]*e,i[1]*e,i[2]*e),eu=(i,e)=>{let t=i*Math.PI/180,n=e*Math.PI/180;return new ve(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n))},Vg={day:{az:146,el:45,sun:[4.75,4.12,3.15],up:[.62,.73,.86],dn:[.27,.28,.15],zen:[.045,.17,.6],hor:[.36,.56,.82],glow:[.9,.8,.6],fog:[.38,.54,.76],fogK:7e-5,exp:1.3,night:0},gold:{az:250,el:19,sun:[4.5,2.85,1.42],up:[.38,.46,.64],dn:[.2,.15,.08],zen:[.075,.17,.44],hor:[.78,.58,.42],glow:[2.2,1.1,.4],fog:[.56,.47,.4],fogK:12e-5,exp:1.42,night:.12},night:{az:215,el:46,sun:[.225,.3,.43],up:[.034,.054,.094],dn:[.011,.013,.015],zen:[.004,.008,.022],hor:[.016,.026,.046],glow:[.02,.03,.045],fog:[.012,.019,.032],fogK:22e-5,exp:2,night:1}};function tu(i){let{U:e,scene:t,renderer:n}=i,s=2048,a=i.phone?2048:3072,r=_=>{let d=new Bn(_,_,Si);return d.format=bn,d.compareFunction=bs,d.minFilter=d.magFilter=_t,new Yt(_,_,{format:Vi,type:tn,depthTexture:d,generateMipmaps:!1,minFilter:Nt,magFilter:Nt})},o=r(s),l=r(a),h=new yi,f=new yi,m=new mt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);e.uShN.value=o.depthTexture,e.uShF.value=l.depthTexture;let u=(_,d,M,R)=>{_.updateMatrixWorld(),_.updateProjectionMatrix(),n.setRenderTarget(d),n.clear(!0,!0,!1),n.render(M,_),n.setRenderTarget(null),R.multiplyMatrices(m,_.projectionMatrix).multiply(_.matrixWorldInverse)},b=(_,d,M,R)=>{_.left=_.bottom=-M,_.right=_.top=M,_.near=1,_.far=R*2,_.up.set(0,1,0),_.position.copy(d).addScaledVector(e.uSun.value,R),_.lookAt(d)},c={x:1e9,y:0,z:0,R:0},I=new ve,v=new ve,p=new ve,V=new ve,Y={set(_){let d=Vg[_];Y.name=_,e.uSun.value.copy(eu(d.az,d.el)),e.uSunC.value.copy(Wi(d.sun)),e.uUp.value.copy(Wi(d.up)),e.uDn.value.copy(Wi(d.dn)),e.uZen.value.copy(Wi(d.zen)),e.uHor.value.copy(Wi(d.hor)),e.uGlow.value.copy(Wi(d.glow)),e.uFogC.value.copy(Wi(d.fog)),e.uFog.value=d.fogK,e.uExp.value=d.exp,e.uNight.value=d.night,e.uMoon.value.copy(eu(215,46));let M=_==="night"?.03:_==="gold"?.62:1;e.uWs.value.set(.004*M,.172*M,.236*M),Y.far(),c.R=0},far(){b(f,I.set(0,10,0),880,1100),e.uTx.value.y=1760/a,e.uMF.value.identity(),u(f,l,i.shadowFar,e.uMF.value)},near(_,d,M,R){if(c.R===R&&Math.abs(c.x-_)+Math.abs(c.z-M)<R*.1&&Math.abs(c.y-d)<R*.3)return!1;Object.assign(c,{x:_,y:d,z:M,R});let L=2*R/s;e.uTx.value.x=L,b(h,I.set(_,d,M),R,420),h.updateMatrixWorld(),v.setFromMatrixColumn(h.matrixWorld,0),p.setFromMatrixColumn(h.matrixWorld,1);let ee=Math.round(I.dot(v)/L)*L-I.dot(v),X=Math.round(I.dot(p)/L)*L-I.dot(p);return I.addScaledVector(v,ee).addScaledVector(p,X),b(h,I,R,420),i.plants.shadow(I,v,p,R),u(h,o,i.shadowNear,e.uMN.value),!0},stale(){c.R=0},redo(){c.R=0,Y.far()}},T=new vt;T.setAttribute("position",new gt([-1,-1,0,3,-1,0,-1,3,0],3));let F=new ut({glslVersion:Lt,depthWrite:!1,uniforms:Object.assign({uInv:{value:new mt}},e),vertexShader:Tt+"uniform mat4 uInv;out vec3 vD;void main(){vec4 a=uInv*vec4(position.xy,1.,1.);vD=a.xyz/a.w-uCam;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:Tt+an+`in vec3 vD;void main(){vec3 d=normalize(vD);if(uWet>.5){fin(uWs,uCam+d,1.);return;}vec3 c=skyC(d);
    if(d.y>.015){vec2 p=d.xz/(d.y+.16);float n=fbm(p*1.15+uTime*.0022+3.),n2=fbm(p*3.7-uTime*.003);float k=smoothstep(.50,.80,n*.80+n2*.28)*smoothstep(.015,.16,d.y);float th=smoothstep(.55,.95,n*.8+n2*.28);vec3 cl=uUp*1.02+uSunC*(.20+.12*pow(max(dot(d,uSun),0.),4.))*(1.-.45*th);c=mix(c,cl,k*mix(.86,.35,step(.5,uNight)));}
    if(uNight>.5){vec2 s=vec2(atan(d.z,d.x)*90.,asin(clamp(d.y,-1.,1.))*140.);vec2 i=floor(s),f=fract(s)-.5;vec2 o=(h22(i)-.5)*.7;float b=h12(i+5.);float st=step(.965,b)*smoothstep(.16,.0,length((f-o)*vec2(max(cos(asin(d.y)),.2),1.)))*(.7+.3*sin(uTime*2.+b*900.));c+=vec3(.85,.9,1.)*st*.30*smoothstep(.0,.25,d.y);
      float a=dot(d,uMoon);float disc=smoothstep(.99990,.99993,a);c=mix(c,vec3(.95,.93,.85)*.55*(.8+.35*fbm(d.xy*160.)),disc);c+=vec3(.05,.065,.09)*pow(max(a,0.),260.);}
    else{float a=dot(d,uSun);c+=uSunC*1.6*smoothstep(.99985,.99993,a);}
    fin(c,uCam+d,1.);}`}),E=new ht(T,F);return E.frustumCulled=!1,E.renderOrder=10,E.matrixAutoUpdate=!1,t.add(E),Y.sky=F,Y}var nn=1121,xa=1281;function nu(i){let{D:e,J:t}=i,n=_=>{let d=new Float32Array(nn*xa);for(let M=0;M<xa;M++){let R=0;for(let L=0;L<nn;L++)R+=_[M*nn+L],d[M*nn+L]=R/100}return d},s=n(e.hg),a=n(e.lg),r=_=>{let d=new Uint16Array(_.length);for(let R=0;R<_.length;R++)d[R]=Gs.toHalfFloat(_[R]);let M=new sn(d,nn,xa,Vi,fn);return M.minFilter=M.magFilter=_t,M.needsUpdate=!0,M};i.hTex=r(s),i.lTex=r(a);let o=(_,d,M)=>_<d?d:_>M?M:_;for(let _=560;_<660;_++)for(let d=560;d<640;d++){let M=_*nn+d;a[M]>-20&&(s[M]=Math.max(s[M],a[M]-9.9))}i.hAt=(_,d)=>{let M=o(_+560,0,nn-1.001),R=o(d+640,0,xa-1.001),L=M|0,ee=R|0,X=M-L,z=R-ee,x=ee*nn+L;return(s[x]*(1-X)+s[x+1]*X)*(1-z)+(s[x+nn]*(1-X)+s[x+nn+1]*X)*z},i.lvAt=(_,d)=>{let M=o(_+560,0,nn-1.001),R=o(d+640,0,xa-1.001),L=M|0,ee=R|0,X=0,z=0;for(let x of[ee*nn+L,ee*nn+L+1,(ee+1)*nn+L,(ee+1)*nn+L+1])a[x]>-20&&(X+=a[x],z++);return z?X/z:-30};let l=[[-640,-150],[-560,-125],[-480,-110],[-400,-80],[-340,-38],[-280,6],[-200,48],[-120,86],[-60,112],[0,136],[60,152],[120,176],[200,205],[300,222],[420,238],[520,262],[640,280]];i.isHill=(_,d)=>{let M=0;for(;M<l.length-2&&l[M+1][0]<d;)M++;let R=l[M],L=l[M+1],ee=o((d-R[0])/(L[0]-R[0]),0,1);return _>R[1]+(L[1]-R[1])*ee+26};let[h,f]=e.trees,m=new DataView(i.wb,h),u=i.trees={n:f,x:new Float32Array(f),z:new Float32Array(f),h:new Float32Array(f),r:new Float32Array(f),k:new Uint8Array(f),c:new Uint8Array(f*3)};for(let _=0;_<f;_++){let d=_*12;u.x[_]=m.getUint16(d,!0)/40-560,u.z[_]=m.getUint16(d+2,!0)/40-640,u.h[_]=m.getUint8(d+4)/8,u.r[_]=m.getUint8(d+5)/16,u.k[_]=m.getUint8(d+6);for(let ee=0;ee<3;ee++)u.c[_*3+ee]=m.getUint8(d+8+ee);let M=u.x[_]+58,R=u.z[_]-334,L=Math.hypot(M,R);if(L<14){let ee=(12.6+L*.22)/Math.max(L,.1);u.x[_]=-58+M*ee,u.z[_]=334+R*ee}}for(let _ of i.site.L)if(!(_.c==="bridge"||_.walk===!1||_.walk===0))for(let d=1;d<_.p.length;d++){let[M,R]=_.p[d-1],[L,ee]=_.p[d],X=L-M,z=ee-R,x=X*X+z*z||1;for(let g=0;g<f;g++){if(u.h[g]<2.6)continue;let y=Math.min(_.w/2,1.6)+.35+u.h[g]*.022;if(Math.abs(u.x[g]-M)>Math.abs(X)+y||Math.abs(u.z[g]-R)>Math.abs(z)+y)continue;let P=o(((u.x[g]-M)*X+(u.z[g]-R)*z)/x,0,1),N=u.x[g]-M-X*P,q=u.z[g]-R-z*P,W=Math.hypot(N,q);if(W>=y)continue;let C=Math.sqrt(x),O=W>.05?N/W:-z/C,Z=W>.05?q/W:X/C;u.x[g]=M+X*P+O*(y+.05),u.z[g]=R+z*P+Z*(y+.05)}}for(let _ of i.site.B){if(_.k==="arch"||_.amate)continue;let d=Math.cos(_.r*Math.PI/180),M=Math.sin(_.r*Math.PI/180),R=_.w/2+.9,L=_.d/2+.9;for(let ee=0;ee<f;ee++){let X=u.x[ee]-_.x,z=u.z[ee]-_.z;if(Math.abs(X)>25||Math.abs(z)>25)continue;let x=X*d+z*M,g=-X*M+z*d;Math.abs(x)>=R||Math.abs(g)>=L||(R-Math.abs(x)<L-Math.abs(g)?x=x<0?-R:R:g=g<0?-L:L,u.x[ee]=_.x+x*d-g*M,u.z[ee]=_.z+x*M+g*d)}}u.cell=_=>Math.floor((u.z[_]+640)/40)*100+Math.floor((u.x[_]+560)/40);let b=new Map,c=(_,d)=>Math.floor((_+560)/8)+Math.floor((d+640)/8)*200;for(let _=0;_<f;_++){let d=c(u.x[_],u.z[_]);(b.get(d)||b.set(d,[]).get(d)).push(_)}let I=(_,d,M,R)=>{for(let L=-M;L<=M;L+=8)for(let ee=-M;ee<=M;ee+=8){let X=b.get(c(_+L,d+ee));if(X){for(let z of X)if(R(z)===!1)return!1}}return!0},v=_=>_===9||_===10||_===12||_===13;i.trunk=_=>v(u.k[_])||u.h[_]<2.6?0:.16+u.h[_]*.022,i.trunksNear=(_,d,M)=>I(_,d,8,R=>{let L=i.trunk(R);L&&Math.abs(u.x[R]-_)<L+1&&Math.abs(u.z[R]-d)<L+1&&M(u.x[R],u.z[R],L,i.hAt(u.x[R],u.z[R])+u.h[R]*.62)}),i.treeFree=(_,d,M)=>I(_,d,8,R=>Math.hypot(u.x[R]-_,u.z[R]-d)>M+(i.trunk(R)||u.r[R]*.55)),i.topAt=(_,d)=>{let M=0;return I(_,d,8,R=>{Math.hypot(u.x[R]-_,u.z[R]-d)<u.r[R]&&(M=Math.max(M,u.h[R]))}),M};let p=(_,d,M)=>{let R=!1;for(let L=0,ee=_.length-2;L<_.length;ee=L,L+=2)_[L+1]>M!=_[ee+1]>M&&d<(_[ee]-_[L])*(M-_[L+1])/(_[ee+1]-_[L+1])+_[L]&&(R=!R);return R};i.poolAt=(_,d)=>{for(let M of t.pools)if(p(M.p,_,d)){for(let R of M.isl)if(Math.hypot(_-R[0],d-R[1])<R[2])return null;return M}return null};let V=(_,d,M)=>{let R=Math.cos(_.r*Math.PI/180),L=Math.sin(_.r*Math.PI/180),ee=d-_.x,X=M-_.z;return[ee*R+X*L,-ee*L+X*R]},Y=_=>_.k==="tile"&&_.open||_.k==="thatch"&&!_.bamboo||_.k==="palapa"&&!_.rooms||_.k==="tent";i.under=(_,d,M=1e9)=>{let R=i.hAt(_,d),L=-30,ee=i.poolAt(_,d);if(ee)L=ee.lv,R=ee.y-ee.d;else{let X=i.lvAt(_,d);X>-20&&X>R&&(L=X)}for(let X of i.decks){let z=V(X,_,d);if(Math.abs(z[0])<X.w/2&&Math.abs(z[1])<X.d/2){let x=X.Y(z[0]);M>x-.9&&x>R&&(R=x,L=-30)}}for(let X of i.site.B){if(Math.abs(X.x-_)>30||Math.abs(X.z-d)>30)continue;let z=V(X,_,d);Y(X)&&Math.abs(z[0])<X.w/2&&Math.abs(z[1])<X.d/2?(R=Math.max(R,X.y+(X.k==="tent"?0:.18)),L=-30):X.k==="fan"&&z[0]>-.5&&Math.hypot(z[0],z[1])<X.w/2?(R=Math.max(R,X.y+.16),L=-30):X.k==="bell"&&Math.abs(z[0]-1.6)<X.w/2+2.1&&Math.abs(z[1])<X.d/2+.7&&(R=Math.max(R,X.y+.24))}return{g:R,w:L}};let T=null;i.pathGap=(_,d)=>{if(!T){T=[];for(let R of i.site.L)if(R.walk!==!1&&R.walk!==0)for(let L=1;L<R.p.length;L++)T.push([...R.p[L-1],...R.p[L]])}let M=12;for(let[R,L,ee,X]of T){if(Math.min(R,ee)-M>_||Math.max(R,ee)+M<_||Math.min(L,X)-M>d||Math.max(L,X)+M<d)continue;let z=ee-R,x=X-L,g=Math.max(0,Math.min(1,((_-R)*z+(d-L)*x)/(z*z+x*x||1)));M=Math.min(M,Math.hypot(R+z*g-_,L+x*g-d))}return M},i.aside=(_,d,M)=>{for(let R=0;R<=5;R+=.5)for(let L=0;L<(R?16:1);L++){let ee=_+Math.cos(L*.3927)*R,X=d+Math.sin(L*.3927)*R;if(i.pathGap(ee,X)>=M+1.1&&(!R||i.treeFree(ee,X,M*.7)&&!i.wall(ee,X,M)&&!i.poolAt(ee,X)&&i.lvAt(ee,X)<i.hAt(ee,X)))return[ee,X]}return null},i.wall=(_,d,M=0,R)=>i.solids.find(L=>{if(L===R||Math.abs(L.x-_)>40||Math.abs(L.z-d)>40)return!1;let ee=V(L,_,d);return L.k==="palapa"?Math.hypot(ee[0],ee[1])<L.w/2-1.6+M:Math.abs(ee[0])<L.w/2+M&&Math.abs(ee[1])<L.d/2+M}),i.blocked=(_,d,M=.35)=>{for(let R of i.solids){if(Math.abs(R.x-_)>40||Math.abs(R.z-d)>40)continue;let L=V(R,_,d);if(R.k==="palapa"?Math.hypot(L[0],L[1])<R.w/2-1.6+M:Math.abs(L[0])<R.w/2+M&&Math.abs(L[1])<R.d/2+M)return!0}return i.amate&&Math.hypot(i.amate.x-_,i.amate.z-d)<1.5+M?!0:!I(_,d,8,R=>{let L=i.trunk(R);return!L||Math.hypot(u.x[R]-_,u.z[R]-d)>L+M})},i.free=(_,d,M)=>{let R=i.body;for(let L=0;L<60;L+=L<4?.5:1)for(let ee=0;ee<Math.max(1,L*4);ee++){let X=ee/Math.max(1,L*4)*6.2832+.7,z=_+Math.cos(X)*L,x=d+Math.sin(X)*L;if(Math.abs(z)>555||Math.abs(x)>635||i.blocked(z,x,.3))continue;let g=i.under(z,x);if(M){if(g.w-g.g>1.1&&R.clear(z,x,g.w-.2,g.w+.3))return[z,x]}else if(g.w<-20){let y=R.stand(z,x);if(y!==null&&R.leave(z,x,y))return[z,x,y]}}return M?i.free(_,d):[_,d]};let F=e.cl,E=F.length/4;i.river={n:E,at(_){let d=o(_/2,0,E-1.001),M=d|0,R=d-M,L=ee=>F[M*4+ee]*(1-R)+F[M*4+4+ee]*R;return{x:L(0),z:L(1),l:L(2),w:L(3)}},len:(E-1)*2,near(_,d){let M=1e9,R=0;for(let L=0;L<E;L++){let ee=(F[L*4]-_)**2+(F[L*4+1]-d)**2;ee<M&&(M=ee,R=L)}return[R*2,Math.sqrt(M)]}};{let _=i.phone?170:340,d=new Float32Array((_+26)*4),M=new Float32Array((_+26)*4),R=77,L=0,ee=0,X=()=>(R=R*16807%2147483647)/2147483647;for(;L<_&&ee++<4e3;){let z=10+X()*(i.river.len-60),x=(X()-.5)*1.3,g=2+Math.floor(X()*7);for(let y=0;y<g&&L<_;y++){let P=z+(X()-.5)*5,N=i.river.at(P),q=i.river.at(P+3),W=q.x-N.x,C=q.z-N.z,O=Math.hypot(W,C)||1;W/=O,C/=O;let Z=x*N.w*.8+(X()-.5)*2,S=N.x-C*Z,B=N.z+W*Z,k=i.hAt(S,B),D=i.lvAt(S,B);D<-20||D-k<.8||(d.set([S,k+.25+(D-k-.55)*Math.pow(X(),1.5),B,D],L*4),M.set([W,C,0,X()],L*4),L++)}}for(let z=0;z<400&&L<_+26;z++){let x=85+X()*9,g=6+X()*11.5,y=i.hAt(x,g),P=i.lvAt(x,g);if(P<-20||P-y<.35)continue;let N=X()*6.283;d.set([x,P-.12-X()*Math.min(.3,(P-y)*.4),g,P],L*4),M.set([Math.cos(N),Math.sin(N),1,X()],L*4),L++}i.fish={a:d,b:M,n:L}}}function iu(i){let e=[],t=[],n=[],s=(h,f)=>(e.push(h),t.push(f),n.push([]),e.length-1),a=(h,f,m=1)=>{let u=Math.hypot(e[h]-e[f],t[h]-t[f])*m;n[h].push([f,u]),n[f].push([h,u])},r=(h,f,m,u,b)=>{let c=Math.ceil(Math.hypot(m-h,u-f)/.8);for(let I=0;I<=c;I++){let v=h+(m-h)*I/c,p=f+(u-f)*I/c,V=i.under(v,p);if(V.w>-20&&V.w-V.g>.05&&I&&I<c||i.wall(v,p,.25,b))return!0}return!1},o=[];i.site.L.forEach((h,f)=>{if(h.walk===!1||h.walk===0)return;let m=-1;for(let u=0;u<h.p.length;u++){let b=h.p[u];if(u){let c=h.p[u-1],I=Math.max(1,Math.ceil(Math.hypot(b[0]-c[0],b[1]-c[1])/5));for(let v=1;v<=I;v++){let p=s(c[0]+(b[0]-c[0])*v/I,c[1]+(b[1]-c[1])*v/I);o[p]=[f,h.w],r(e[m],t[m],e[p],t[p])||a(m,p),m=p}}else m=s(b[0],b[1]),o[m]=[f,h.w]}});for(let h=0;h<e.length;h++)for(let f=h+1;f<e.length;f++)o[h][0]!==o[f][0]&&Math.hypot(e[h]-e[f],t[h]-t[f])<Math.max(4,(o[h][1]+o[f][1])/2+1.5)&&!r(e[h],t[h],e[f],t[f])&&a(h,f,1.05);let l=(h,f)=>{let m=[];for(let c=0;c<e.length;c++){let I=Math.hypot(e[c]-h,t[c]-f);I<110&&m.push([I,c])}m.sort((c,I)=>c[0]-I[0]);let u=[],b=i.wall(h,f);for(let c of m){if(u.length>5)break;r(h,f,e[c[1]],t[c[1]],b)||u.push(c)}return u.length?u:m.slice(0,1)};return(h,f,m,u)=>{{let d=i.under(h,f);if(d.w>-20&&d.w-d.g>.35){let M=1e9,R=-1;for(let L=0;L<e.length;L++){if(i.site.L[o[L][0]].c==="bridge")continue;let ee=Math.hypot(e[L]-h,t[L]-f);ee<M&&(M=ee,R=L)}R>=0&&(h=e[R],f=t[R])}}let b=l(h,f),c=new Map(l(m,u).map(d=>[d[1],d[0]*1.35])),I=new Float64Array(e.length).fill(1e12),v=new Int32Array(e.length).fill(-1),p=[],V=(d,M)=>{let R=p.length;for(p.push([d,M]);R;){let L=R-1>>1;if(p[L][0]<=d)break;p[R]=p[L],R=L}p[R]=[d,M]},Y=()=>{let d=p[0],M=p.pop();if(p.length){let R=0;for(;;){let L=2*R+1;if(L>=p.length||(L+1<p.length&&p[L+1][0]<p[L][0]&&L++,p[L][0]>=M[0]))break;p[R]=p[L],R=L}p[R]=M}return d};for(let d of b){let M=d[0]*1.35;M<I[d[1]]&&(I[d[1]]=M,V(M,d[1]))}let T=1e12,F=-1;for(;p.length;){let[d,M]=Y();if(!(d>I[M])){if(d>T)break;c.has(M)&&d+c.get(M)<T&&(T=d+c.get(M),F=M);for(let[R,L]of n[M])d+L<I[R]&&(I[R]=d+L,v[R]=M,V(d+L,R))}}if(F<0)return null;let E=[[m,u]];for(let d=F;d>=0;d=v[d])E.push([e[d],t[d]]);for(E.push([h,f]),E.reverse();E.length>2;){let d=E[E.length-1],M=E[E.length-2],R=Math.ceil(Math.hypot(d[0]-M[0],d[1]-M[1])/.6),L=R;for(let ee=1;ee<=R;ee++){let X=M[0]+(d[0]-M[0])*ee/R,z=M[1]+(d[1]-M[1])*ee/R,x=i.under(X,z);if(x.w>-20&&x.w>x.g||i.wall(X,z,.2)){L=ee-1;break}}if(L===R)break;if(L<1){if(E.pop(),i.under(M[0],M[1]).w<-20)break;continue}E[E.length-1]=[M[0]+(d[0]-M[0])*L/R,M[1]+(d[1]-M[1])*L/R];break}let _=0;for(let d=1;d<E.length;d++)_+=Math.hypot(E[d][0]-E[d-1][0],E[d][1]-E[d-1][1]);return{p:E,len:_,min:Math.max(1,Math.round(_/75))}}}var Qn=(i,e,t)=>i<e?e:i>t?t:i;var su=[[0,0],[.17,0],[-.17,0],[0,.17],[0,-.17],[.12,.12],[-.12,.12],[.12,-.12],[-.12,-.12]];function au(i){let e=[],t={};t.add=I=>{let v=0;for(let _ in I)v+=I[_].k.length;let p=new Float32Array(v);v=0;for(let _ in I)p.set(I[_].k,v),v+=I[_].k.length,I[_].k=[];let V=new Uint32Array(700*700+1),Y=_=>{for(let d=0;d<p.length;d+=9){let M=Qn((Math.min(p[d],p[d+3],p[d+6])- -700)/2|0,0,699),R=Qn((Math.max(p[d],p[d+3],p[d+6])- -700)/2|0,0,699),L=Qn((Math.min(p[d+2],p[d+5],p[d+8])- -700)/2|0,0,699),ee=Qn((Math.max(p[d+2],p[d+5],p[d+8])- -700)/2|0,0,699);for(let X=L;X<=ee;X++)for(let z=M;z<=R;z++)_(X*700+z,d)}};Y(_=>{V[_+1]++});for(let _=0;_<700*700;_++)V[_+1]+=V[_];let T=V.slice(0,-1),F=new Uint32Array(V[700*700]);Y((_,d)=>{F[T[_]++]=d});let E={v:p,start:V,list:F,on:!0};return e.push(E),E};let n=(I,v,p,V)=>{let Y=Qn((I-p- -700)/2|0,0,699),T=Qn((I+p- -700)/2|0,0,699),F=Qn((v-p- -700)/2|0,0,699),E=Qn((v+p- -700)/2|0,0,699);for(let _ of e)if(_.on)for(let d=F;d<=E;d++)for(let M=Y;M<=T;M++)for(let R=_.start[d*700+M],L=_.start[d*700+M+1];R<L;R++)V(_.v,_.list[R])};t.land=(I,v)=>{let p=i.poolAt(I,v);if(p)return{g:p.y-p.d,w:p.lv};let V=i.hAt(I,v),Y=i.lvAt(I,v);return{g:V,w:Y>-20&&Y>V?Y:-30}};let s=(I,v,p,V)=>{let Y=-1e9;return n(I,v,0,(T,F)=>{let E=T[F],_=T[F+2],d=T[F+3],M=T[F+5],R=T[F+6],L=T[F+8],ee=(d-E)*(L-_)-(R-E)*(M-_);if(Math.abs(ee)<1e-7)return;let X=((I-E)*(L-_)-(R-E)*(v-_))/ee,z=((d-E)*(v-_)-(I-E)*(M-_))/ee;if(X<-1e-4||z<-1e-4||X+z>1.0001)return;let x=T[F+4]-T[F+1],g=T[F+7]-T[F+1],y=x*(L-_)-(M-_)*g,P=(d-E)*g-x*(R-E);if(Math.abs(ee)<V*Math.hypot(y,ee,P))return;let N=T[F+1]+X*x+z*g;N<=p&&N>Y&&(Y=N)}),Y};t.floor=(I,v,p,V=.34)=>{let Y=-1e9;for(let T of su)Y=Math.max(Y,s(I+T[0],v+T[1],p,V));return Math.max(Y,t.land(I,v).g)},t.roof=(I,v,p)=>{let V=1e9;for(let Y of su)n(I+Y[0],v+Y[1],0,(T,F)=>{let E=I+Y[0],_=v+Y[1],d=T[F],M=T[F+2],R=T[F+3],L=T[F+5],ee=T[F+6],X=T[F+8],z=(R-d)*(X-M)-(ee-d)*(L-M);if(Math.abs(z)<1e-7)return;let x=((E-d)*(X-M)-(ee-d)*(_-M))/z,g=((R-d)*(_-M)-(E-d)*(L-M))/z;if(x<-1e-4||g<-1e-4||x+g>1.0001)return;let y=T[F+1]+x*(T[F+4]-T[F+1])+g*(T[F+7]-T[F+1]);y>=p&&y<V&&(V=y)});return V};let a=[0,0,0],r=new Float64Array(8),o=new Float64Array(8),l=new Float64Array(8),h=new Float64Array(8),f=new Float64Array(8),m=new Float64Array(8),u=(I,v,p,V,Y,T,F,E,_)=>{let d=0;for(let M=0;M<I;M++){let R=(M+1)%I,L=(Y[M]-v)*p,ee=(Y[R]-v)*p;if(L>=0&&(F[d]=V[M],E[d]=Y[M],_[d++]=T[M]),L>=0!=ee>=0){let X=L/(L-ee);F[d]=V[M]+(V[R]-V[M])*X,E[d]=v,_[d++]=T[M]+(T[R]-T[M])*X}}return d},b=(I,v,p,V,Y,T,F)=>{for(let X=0;X<3;X++)r[X]=I[v+X*3],o[X]=I[v+X*3+1],l[X]=I[v+X*3+2];if(Math.min(r[0],r[1],r[2])>p+F||Math.max(r[0],r[1],r[2])<p-F||Math.min(l[0],l[1],l[2])>V+F||Math.max(l[0],l[1],l[2])<V-F||Math.min(o[0],o[1],o[2])>=T||Math.max(o[0],o[1],o[2])<=Y)return!1;let E=u(3,Y,1,r,o,l,h,f,m);if(!E||(E=u(E,T,-1,h,f,m,r,o,l),!E))return!1;let _=1e9,d=0,M=0,R=0,L=0;for(let X=0;X<E;X++){let z=(X+1)%E,x=r[z]-r[X],g=l[z]-l[X],y=x*x+g*g,P=y>1e-12?Qn(((p-r[X])*x+(V-l[X])*g)/y,0,1):0,N=p-r[X]-x*P,q=V-l[X]-g*P,W=N*N+q*q;W<_&&(_=W,d=N,M=q);let C=x*(V-l[X])-g*(p-r[X]);y>1e-12&&(C>1e-9?R++:C<-1e-9&&L++)}_=Math.sqrt(_);let ee=E>2&&!(R&&L)&&(R||L);return!ee&&_>=F?!1:(a[0]=ee?-d:d,a[1]=ee?-M:M,a[2]=ee?-_:_,!0)},c={x:0,z:0};return t.push=(I,v,p,V,Y=.28)=>{c.x=I,c.z=v;for(let T=0;T<6;T++){let F=0;if(n(c.x,c.z,Y+.02,(E,_)=>{if(!b(E,_,c.x,c.z,p,V,Y))return;let d=Y-a[2];if(d<1e-4)return;let M=Math.hypot(a[0],a[1]),R,L;if(M>1e-6)R=a[0]/M,L=a[1]/M;else{let ee=E[_+3]-E[_],X=E[_+5]-E[_+2],z=E[_+6]-E[_],x=E[_+8]-E[_+2];M=Math.hypot(ee,X)>Math.hypot(z,x)?Math.hypot(ee,X):Math.hypot(z,x);let g=Math.hypot(ee,X)>=M;R=-(g?X:x)/(M||1),L=(g?ee:z)/(M||1)}c.x+=R*(d+1e-4),c.z+=L*(d+1e-4),F=Math.max(F,d)}),i.trunksNear(c.x,c.z,(E,_,d,M)=>{if(p>M)return;let R=c.x-E,L=c.z-_,ee=Math.hypot(R,L)||1e-6,X=d+Y-ee;X>1e-4&&(c.x+=R/ee*(X+1e-4),c.z+=L/ee*(X+1e-4),F=Math.max(F,X))}),F<.004)return!0}return!1},t.at=c,t.clear=(I,v,p,V,Y=.28)=>{let T=!0;return n(I,v,Y+.02,(F,E)=>{T&&b(F,E,I,v,p,V,Y)&&Y-a[2]>.006&&(T=!1)}),T&&i.trunksNear(I,v,(F,E,_,d)=>{p<d&&Math.hypot(I-F,v-E)<_+Y-.006&&(T=!1)}),T},t.stand=(I,v,p=1e9)=>{let V=t.floor(I,v,p===1e9?i.under(I,v).g+.3:p);return!t.clear(I,v,V+.46,V+1.72-.03)||t.roof(I,v,V+.9)<V+1.72?null:V},t.leave=(I,v,p)=>{let V=0;for(let Y=0;Y<12;Y++){let T=Math.cos(Y*.5236),F=Math.sin(Y*.5236),E=I,_=v,d=p,M=!0,R=!1;for(let L=1;L<=45&&M;L++){let ee=E+T*.1,X=_+F*.1;if(!t.push(ee,X,d+.46,d+1.72-.03)||(c.x-E)*T+(c.z-_)*F<.02)M=!1;else{E=c.x,_=c.z;let z=t.floor(E,_,d+.46);if(z<d-1.2){R=!0;break}d=z}}if((R||M&&Math.hypot(E-I,_-v)>3.4)&&++V>1)return!0}return!1},t}var St=(i,e,t)=>i<e?e:i>t?t:i,Hl=i=>Math.atan2(Math.sin(i),Math.cos(i)),qi=1.62;function ru(i){let e=i.camera,t=i.canvas,n=i.body,s={},a=new Map,r=new ve,o={mode:"map",speed:1,off:[0,0],want:[0,0]},l={x:10,z:-10,y:2,az:.62,el:.62,d:430},h={...l},f=null,m=0,u=0,b=0,c={x:0,z:0,y:0,yaw:0,pitch:0,vx:0,vy:0,vz:0,swim:!1,fly:!1,fast:!1,on:!0,held:!1,want:0,late:0,sink:0,edge:0,wl:-99,s:0,bob:0,yo:0,fov:0},I=null,v=new Set,p=9,V=1900,Y=(S,B)=>{let k=Math.cos(S.el),D=[Math.sin(S.az),-Math.cos(S.az)];return B.set(S.x-D[0]*k*S.d,S.y+Math.sin(S.el)*S.d,S.z-D[1]*k*S.d),B},T=(S,B,k)=>{B+=o.off[0],k+=o.off[1];let D=Math.tan(e.fov*Math.PI/360),j=(B/innerWidth*2-1)*D*e.aspect,ne=(1-k/innerHeight*2)*D,K=Y(S,r),A=Math.sin(S.az),U=Math.cos(S.az),$=Math.sin(S.el),Q=Math.cos(S.el),oe=[A*Q,-$,-U*Q],ie=[U,0,A],re=[A*$,Q,-U*$],he=[oe[0]+ie[0]*j+re[0]*ne,oe[1]+re[1]*ne,oe[2]+ie[2]*j+re[2]*ne],ce=(S.y-K.y)/he[1];return(!(ce>0)||ce>S.d*3.2)&&(ce=S.d*3.2/Math.hypot(...he)),[K.x+he[0]*ce,K.z+he[2]*ce]},F=S=>{S.x=St(S.x,-620,560),S.z=St(S.z,-690,680),S.d=St(S.d,p,V),S.el=St(S.el,.1,Math.PI/2-5e-4)},E=(S,B,k)=>{let D=St(l.d*S,p,V);S=D/l.d;let j=T(l,B,k);l.x=j[0]+(l.x-j[0])*S,l.z=j[1]+(l.z-j[1])*S,l.d=D,F(l),f=null},_=(S,B)=>{l.az+=S,l.el+=B,F(l),f=null},d=(S,B,k)=>{let D=k?e.fov/innerHeight*Math.PI/180*1.15:.0052;c.yaw+=S*D,c.pitch=St(c.pitch+B*D*(k?1:.68),-1.45,1.45),i.touched()},M=null,R=null;t.addEventListener("contextmenu",S=>S.preventDefault()),t.addEventListener("pointerdown",S=>{t.focus({preventScroll:!0}),S.pointerType!=="mouse"&&S.isPrimary&&a.clear();try{t.setPointerCapture(S.pointerId)}catch{}a.set(S.pointerId,{x:S.clientX,y:S.clientY,x0:S.clientX,y0:S.clientY,t:performance.now(),b:S.button,turn:S.button===2||S.button===1||S.shiftKey||S.ctrlKey||S.metaKey}),m=u=0,i.touched(),o.mode==="map"&&(f=null,Object.assign(l,{...h,y:l.y}),a.size===1&&(R={a:T(l,S.clientX,S.clientY)}),M=null)}),t.addEventListener("pointermove",S=>{let B=a.get(S.pointerId);if(!B)return;let k=S.clientX-B.x,D=S.clientY-B.y,j=a.size===2?[...a.values()].map(ne=>({...ne})):null;if(B.x=S.clientX,B.y=S.clientY,i.touched(),o.mode!=="map"){d(k,D,S.pointerType==="mouse");return}if(a.size===1)if(B.turn)_(k*.0052,D*.0045);else{let ne=T(l,S.clientX,S.clientY),K=R.a[0]-ne[0],A=R.a[1]-ne[1];l.x+=K,l.z+=A,F(l);let U=performance.now(),$=Math.max(U-(R.t||U-16),4)/1e3;R.t=U,m=m*.6+K/$*.4,u=u*.6+A/$*.4}else if(a.size===2){let[ne,K]=[...a.values()],[A,U]=j;M||(M={k:null,x:(ne.x0+K.x0)/2,y:(ne.y0+K.y0)/2});let $=[(ne.x+K.x)/2,(ne.y+K.y)/2],Q=[(A.x+U.x)/2,(A.y+U.y)/2],oe=Math.hypot(ne.x-K.x,ne.y-K.y),ie=Math.hypot(A.x-U.x,A.y-U.y);if(!M.k){let re=[ne.x-ne.x0,ne.y-ne.y0],he=[K.x-K.x0,K.y-K.y0],ce=Math.hypot(...re),Me=Math.hypot(...he);if(Math.min(ce,Me)>4||Math.max(ce,Me)>24){let pe=re[1]*he[1]>0&&Math.abs(re[1])>Math.abs(re[0])*1.4&&Math.abs(he[1])>Math.abs(he[0])*1.4&&Math.abs(re[1]-he[1])<Math.max(Math.abs(re[1]),Math.abs(he[1]))*.7;M.k=pe?"tilt":"zoom"}}if(M.k==="tilt")_(0,($[1]-Q[1])*.0055);else if(M.k==="zoom"){let re=T(l,Q[0],Q[1]);E(ie/Math.max(oe,1),$[0],$[1]);let he=Hl(Math.atan2(K.y-ne.y,K.x-ne.x)-Math.atan2(U.y-A.y,U.x-A.x)),ce=T(l,$[0],$[1]);l.x+=re[0]-ce[0],l.z+=re[1]-ce[1];let Me=Math.cos(-he),pe=Math.sin(-he),se=l.x-re[0],Ie=l.z-re[1];l.x=re[0]+se*Me-Ie*pe,l.z=re[1]+se*pe+Ie*Me,l.az-=he,F(l)}}});let L=S=>{let B=a.get(S.pointerId);if(a.delete(S.pointerId),!!B)if(a.size===1){let k=[...a.values()][0];R={a:T(l,k.x,k.y)},m=u=0,M=null}else a.size||((performance.now()-(R?.t||0)>70||B.turn)&&(m=u=0),Math.hypot(S.clientX-B.x0,S.clientY-B.y0)<6&&performance.now()-B.t<350&&B.b===0&&S.type==="pointerup"&&(m=u=0,o.onTap?.(S.clientX,S.clientY)),R=null)};t.addEventListener("pointerup",L),t.addEventListener("pointercancel",L),t.addEventListener("wheel",S=>{if(S.preventDefault(),i.touched(),o.mode!=="map")return;let B=S.deltaMode===1?18:S.deltaMode===2?400:1;if(S.shiftKey&&!S.ctrlKey){_((S.deltaX||S.deltaY)*B*.003,0);return}E(Math.exp(St(S.deltaY*B*(S.ctrlKey?.011:.0016),-.6,.6)),S.clientX,S.clientY)},{passive:!1}),t.addEventListener("dblclick",S=>{o.mode==="map"&&E(.5,S.clientX,S.clientY)});let ee=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"");addEventListener("keydown",S=>{if(ee()||S.metaKey||S.altKey||S.ctrlKey||S.target.closest?.("dialog"))return;let B=S.code;if(!(/Arrow|Space/.test(B)&&S.target.closest?.("#left"))){if(S.code==="KeyF"&&!S.repeat&&o.mode!=="float"){S.preventDefault(),o.fly();return}if(/^(Key[WASDQECR]|Arrow|Shift|Space|Equal|Minus|Numpad(Add|Subtract))/.test(B)){if(B==="Space"&&o.mode!=="walk"&&document.activeElement?.tagName==="BUTTON")return;s[B]=1,i.touched(),/Arrow|Space/.test(B)&&S.preventDefault()}}}),addEventListener("keyup",S=>{delete s[S.code],S.key==="Shift"&&(delete s.ShiftLeft,delete s.ShiftRight)}),addEventListener("blur",()=>{for(let S in s)delete s[S];a.clear(),I=null,v.clear(),R=null});let X=2.5,z=6.5,x=14,g=5.4,y=1.12,P=(S,B,k)=>{let D=n.floor(S,B,k+.46);return D>k+.02&&(n.roof(S,B,D+.9)<D+1.72||!n.clear(S,B,D+.46,D+1.72-.03,.2))?n.floor(S,B,k+.02):D},N=S=>{if(n.clear(c.x,c.z,S+.46,S+1.72-.03))return!0;if(!n.push(c.x,c.z,S+.46,S+1.72-.03))return!1;let B=n.at.x-c.x,k=n.at.z-c.z,D=Math.hypot(B,k);if(D>1.3)return!1;let j=Math.min(1,.13/D);return c.x+=B*j,c.z+=k*j,!0},q=(S,B,k,D,j,ne)=>{let K=Math.hypot(S,B)||1;for(let A of[.42,.6,.85,1.1]){let U=c.x+S/K*A,$=c.z+B/K*A,Q=n.floor(U,$,k+1.05);if(Q>D&&n.clear(U,$,Q+.46,Q+1.72-.03)&&n.roof(U,$,Q+.9)>Q+1.72)return c.edge+=j,c.edge>(Q>k+.45&&!ne?.35:.12)?(c.x=U,c.z=$,c.yo=c.y-(Q+qi),c.swim=!1,c.on=!0,c.vy=0,c.vx=c.vz=0,c.edge=0,!0):!1}return c.edge=0,!1},W=(S,B,k)=>{let D=B,j=k;I&&(D+=I[0],j-=I[1]);let ne=Math.hypot(D,j);ne>1&&(D/=ne,j/=ne);let K=ne>.02,A=K&&(s.ShiftLeft||s.ShiftRight||o.run||I&&I[2]),U=Math.sin(c.yaw),$=Math.cos(c.yaw),Q=s.Space||v.has("up"),oe=s.KeyC||v.has("down");if(c.fast=!!A&&!c.swim,c.fly){let de=(A?z:X)*2,Ce=Math.cos(c.pitch),Pe=1-Math.exp(-S*9),be=(-U*j*Ce+$*D)*de,Ae=(-$*j*Ce-U*D)*de,J=j*Math.sin(c.pitch)*de+((Q||s.KeyE?1:0)-(oe||s.KeyQ?1:0))*de*.8;c.vx+=(be-c.vx)*Pe,c.vz+=(Ae-c.vz)*Pe,c.vy+=(J-c.vy)*Pe,c.x=St(c.x+c.vx*S,-556,556),c.z=St(c.z+c.vz*S,-636,636);let me=n.land(c.x,c.z).g+.4;c.y=St(c.y+c.vy*S,me,420),c.y===me&&c.vy<0&&(c.vy=0),c.yo=0,c.swim=!1,c.wl=-99;return}let ie=n.land(c.x,c.z);if(c.wl=ie.w,c.swim){let de=A?3.4:1.7,Ce=Math.cos(c.pitch),Pe=c.y<ie.w-.3,be=j>0&&c.pitch<-.38,Ae=Pe?Ce:1,J=(-U*j*Ae+$*D)*de,me=(-$*j*Ae-U*D)*de,ge=0;j&&(Pe||be)&&(ge+=Math.sin(c.pitch)*j*de),(Q||s.KeyE)&&(ge+=1.6),(oe||s.KeyQ)&&(ge-=1.6);let[Ee,Le]=i.river.near(c.x,c.z);if(Le<18){let Re=i.river.at(Ee),ze=i.river.at(Ee+4),Oe=Math.hypot(ze.x-Re.x,ze.z-Re.z)||1,Ze=.28*St(8/Math.max(Re.w,3),.3,1.3)*(K?1:.6);J+=(ze.x-Re.x)/Oe*Ze,me+=(ze.z-Re.z)/Oe*Ze}c.sink>0&&(c.sink-=S,ge+=c.vy,c.vy*=Math.exp(-S*3.2),c.sink<.6&&(ge+=1.8));let De=Math.max(1,Math.ceil(Math.hypot(J,me)*S/.1));for(let Re=0;Re<De;Re++){let ze=c.x+J*S/De,Oe=c.z+me*S/De;if(Math.abs(ze)>556||Math.abs(Oe)>636)break;let Ze=n.land(ze,Oe);if(Ze.w<-20||Ze.g>c.y-.3||!n.push(ze,Oe,c.y-.35,c.y+.1))break;let tt=n.land(n.at.x,n.at.z);if(tt.w<-20||tt.g>c.y-.3)break;c.x=n.at.x,c.z=n.at.z}let ke=n.land(c.x,c.z),ae=ke.w>-20?ke.w:ie.w,Se=ae+.16,_e=c.y+ge*S;_e>Se-.22&&!oe&&!s.KeyQ&&!be&&!(c.sink>0)&&(_e+=(Se-_e)*Math.min(1,S*4));let Ne=n.roof(c.x,c.z,c.y-.1);_e=Math.min(_e,Se,Ne-.14),_e=Math.max(_e,n.floor(c.x,c.z,c.y-.2)+.35),c.y=_e,c.yo=0,c.wl=ae;let Fe=n.floor(c.x,c.z,c.y-.2);ae-Fe<y-.08&&_e>ae-.9&&n.clear(c.x,c.z,Fe+.46,Fe+1.72-.03)?(c.swim=!1,c.on=!0,c.vy=0,c.sink=0,c.yo=c.y-(Fe+qi),c.vx=J,c.vz=me):K&&_e>ae-.6?q(-U*j+$*D,-$*j-U*D,ae,ae-y+.1,S,Q):c.edge=0;return}let re=c.y-qi-c.yo,he=ie.w-re,ce=(A?z:X)*(he>.35?.55:1),Me=1-Math.exp(-S*(c.on?13:3.2)),pe=(-U*j+$*D)*ce,se=(-$*j-U*D)*ce;(c.on||K)&&(c.vx+=(pe-c.vx)*Me,c.vz+=(se-c.vz)*Me),Q&&!c.held&&(c.want=.13),c.held=Q,c.want-=S,c.late=c.on?.1:c.late-S,c.want>0&&c.late>0&&(c.vy=g,c.on=!1,c.late=c.want=0),c.on||(c.vy=Math.max(c.vy-x*S,-32)),c.level=Math.min(c.level??re,re);let Ie=c.x,Ue=c.z,G=Math.max(1,Math.ceil(Math.hypot(c.vx,c.vz)*S/.1)),w=(de,Ce)=>{if(de===c.x&&Ce===c.z||!n.push(de,Ce,re+.46,re+1.72-.03))return!1;let Pe=n.at.x,be=n.at.z;if(Math.hypot(Pe-de,be-Ce)>.3||Math.abs(Pe)>556||Math.abs(be)>636)return!1;let Ae=n.land(Pe,be),J=c.on?P(Pe,be,re):Ae.g,me=c.on&&J>Ae.g+.02&&n.floor(Pe,be,J+.01,.62)<J-.03;return Ae.g>re+.46+.3&&Ae.w<Ae.g||me&&J>re+.002&&J>c.level+.04?!1:(c.on&&!me&&(c.level=J),c.x=Pe,c.z=be,c.on?J<re-.46-.04?(c.on=!1,c.vy=0):(c.yo+=re-J,re=J):Ae.g>re&&(c.yo+=re-Ae.g,re=Ae.g,c.vy<=0&&(c.on=!0,c.vy=0)),!0)};for(let de=0;de<G;de++){let Ce=c.vx*S/G,Pe=c.vz*S/G;if(!w(c.x+Ce,c.z+Pe)&&!(Math.abs(Ce)>Math.abs(Pe)?w(c.x+Ce,c.z)||w(c.x,c.z+Pe):w(c.x,c.z+Pe)||w(c.x+Ce,c.z)))break}let le=Math.hypot(c.x-Ie,c.z-Ue);if(c.on&&K&&ie.w-re>.25&&le<Math.hypot(pe,se)*S*.4){if(q(pe,se,ie.w,re+.46*.8,S,Q))return}else c.edge=0;if(S>0){let de=1-Math.exp(-S*20);c.vx+=((c.x-Ie)/S-c.vx)*de,c.vz+=((c.z-Ue)/S-c.vz)*de}if(c.on){c.bob+=le*2.6;let de=P(c.x,c.z,re);if(de<re-.46-.04)c.on=!1,c.vy=0;else{c.yo+=re-de,re=de,N(re);let Ce=n.land(c.x,c.z).g;Ce>re&&(c.yo+=re-Ce,re=Ce)}}else{let de=re+c.vy*S;if(c.vy>0){let Ce=n.roof(c.x,c.z,re+1.72-.35);de+1.72>Ce&&(de=Math.max(Math.min(de,Ce-1.72),Math.min(re,de)),c.vy=0)}else{let Ce=P(c.x,c.z,re);de<=Ce&&(c.yo+=re-Ce,i.still||(c.yo+=St(c.vy*.013,-.22,0)),de=Ce,c.on=!0,c.vy=0)}!N(de)&&de>re&&(de=re,c.vy=0),re=Math.max(de,n.land(c.x,c.z).g)}let fe=n.land(c.x,c.z);if(c.wl=fe.w,fe.w-re>y&&fe.w-fe.g>y){let de=c.vy;c.y=re+qi+c.yo,c.swim=!0,c.on=!1,c.sink=de<-3?1.3:0,c.vy=de<-3?Math.max(de,-11)*.55:0,c.sink<=0&&(c.y=Math.max(c.y,fe.w-.2)),c.yo=0,c.y=Math.min(c.y,fe.w+.16);return}c.yo=Math.abs(c.yo)<.002?0:c.yo*Math.exp(-S*(c.on?11:7)),c.yo=St(c.yo,-1.1,1.4),c.y=re+qi+c.yo},C=()=>{c.vx=c.vz=c.vy=c.yo=0,c.on=!0,c.sink=c.edge=c.want=0,c.held=!0,c.late=.1},O=(S,B,k)=>{c.x=S,c.z=B;let D=n.land(S,B),j=k??n.floor(S,B,i.under(S,B).g+.3);c.wl=D.w,c.swim=D.w-j>y,c.y=c.swim?D.w+.16:j+qi,C()};o.fly=S=>{if(S=S===void 0?!(o.mode==="walk"&&c.fly):S,S){if(o.mode==="map"){let B=Math.max(i.hAt(h.x,h.z),1);c.x=St(h.x,-540,540),c.z=St(h.z,-620,620),c.y=B+St(h.d*.12,16,46),c.yaw=-h.az,c.pitch=-.24,C()}else o.mode==="float"&&(C(),c.y+=.6);c.fly=!0,c.swim=!1,o.mode="walk",c.vy=c.fly&&c.on?2:0,c.on=!1}else if(c.fly){c.fly=!1;let B=c.y-qi,k=!i.blocked(c.x,c.z,.05)&&n.clear(c.x,c.z,B+.46,B+1.72-.03);if(k){let D=n.land(c.x,c.z);(D.w<-20||D.w-D.g<y)&&(k=n.leave(c.x,c.z,n.floor(c.x,c.z,B+.46)))}if(C(),!k){let D=n.land(c.x,c.z);if(D.w-D.g>y&&c.y<D.w+.3)k=!0;else{let j=i.free(c.x,c.z);O(j[0],j[1],j[2])}}k&&(c.on=!1,c.late=0)}o.onMode?.()},o.flyTo=(S,B,k,D={})=>{let j=D.y??Math.max(i.hAt(S,B),1),ne={x:S,z:B,y:j,d:k,az:D.az??l.az,el:D.el??St(l.el,.55,.95)};ne.az=h.az+Hl(ne.az-h.az);let K=Math.hypot(ne.x-h.x,ne.z-h.z);f={a:{...h},b:ne,t:0,T:D.now?.001:St(.9+K/420,1,2.6),h:St(K*.55,0,420)},Object.assign(l,ne),F(l),i.still&&(f.T=.001)},o.fit=(S,B,k={})=>{let D=o.off;o.off=o.want;let j={x:0,z:0,y:2,az:k.az??l.az,el:k.el??.95,d:60},ne=Math.tan(21*Math.PI/180),K=innerWidth/innerHeight;for(let ie of S)j.x+=ie[0]/S.length,j.z+=ie[1]/S.length;j.y=Math.max(i.hAt(j.x,j.z),1);let A=new ve,U=()=>{let ie=Y(j,A),re=Math.sin(j.az),he=Math.cos(j.az),ce=Math.sin(j.el),Me=Math.cos(j.el),pe=1e9,se=-1e9,Ie=1e9,Ue=-1e9;for(let G of S){let w=G[0]-ie.x,le=Math.max(i.hAt(G[0],G[1]),1)-ie.y,fe=G[1]-ie.z,de=Math.max(w*re*Me-le*ce-fe*he*Me,1),Ce=((w*he+fe*re)/(de*ne*K)+1)/2*innerWidth-o.off[0],Pe=(1-(w*re*ce+le*Me-fe*he*ce)/(de*ne))/2*innerHeight-o.off[1];pe=Math.min(pe,Ce),se=Math.max(se,Ce),Ie=Math.min(Ie,Pe),Ue=Math.max(Ue,Pe)}return[pe,Ie,se,Ue]},$=[(B[0]+B[2])/2,(B[1]+B[3])/2],Q=Math.max(B[2]-B[0],60),oe=Math.max(B[3]-B[1],60);for(let ie=0;ie<24;ie++){let re=U(),he=Math.max((re[2]-re[0])/Q,(re[3]-re[1])/oe);j.d=St(j.d*St(he,.5,2),70,V),re=U();let ce=T(j,(re[0]+re[2])/2,(re[1]+re[3])/2),Me=T(j,$[0],$[1]);j.x+=ce[0]-Me[0],j.z+=ce[1]-Me[1]}o.off=D,o.flyTo(j.x,j.z,j.d*1.03,{az:j.az,el:j.el,y:j.y})},o.home=()=>innerWidth<innerHeight?o.flyTo(-20,40,980,{az:.5,el:.92,y:2}):o.flyTo(14,18,560,{az:.6,el:.6,y:2}),o.plan=()=>o.isPlan()?o.flyTo(l.x,l.z,l.d,{az:l.az,el:.72,y:l.y}):o.flyTo(l.x,l.z,l.d,{az:0,el:Math.PI/2,y:l.y}),o.isPlan=()=>l.el>1.5,o.north=()=>o.flyTo(l.x,l.z,l.d,{az:0,el:l.el,y:l.y}),o.zoom=S=>o.flyTo(l.x,l.z,St(l.d*S,p,V),{az:l.az,el:l.el,y:l.y}),o.walkAt=(S,B,k,D,j)=>{S=St(S,-548,548),B=St(B,-628,628);let ne=i.under(S,B),K=j&&ne.w-ne.g>.3&&n.clear(S,B,ne.w-.2,ne.w+.3)&&(ne.w-ne.g>y||n.stand(S,B)!==null)?[S,B]:i.free(S,B,j);c.fly=!1,O(K[0],K[1],K[2]),c.yaw=k===void 0?-h.az:-Math.atan2(k-c.x,-(D-c.z)),c.pitch=j?-.12:-.03,k!==void 0&&Math.hypot(k-c.x,D-c.z)<2&&(c.yaw=-h.az),o.mode="walk",m=u=0,o.onMode?.()},o.walk=()=>{if(c.fly&&o.mode==="walk"){o.fly(!1);return}if(o.mode==="map")o.walkAt(h.x,h.z);else if(o.mode==="float"){let S=n.land(c.x,c.z);if(S.w-S.g>y)O(c.x,c.z);else{let B=i.free(c.x,c.z);O(B[0],B[1],B[2])}o.mode="walk",o.onMode?.()}},o.float=S=>{c.fly=!1,o.mode="float",c.s=S??12,o.speed=1;let B=i.river.at(c.s),k=i.river.at(c.s+14);c.yaw=-Math.atan2(k.x-B.x,-(k.z-B.z)),c.hd=c.yaw,c.pitch=-.05,o.onMode?.()},o.toMap=()=>{if(o.mode==="map")return;let S=c.x,B=c.z,k=c.fly?St(c.y-i.hAt(S,B),0,400):0;c.fly=!1,o.mode="map",Object.assign(h,{x:S,z:B,y:Math.max(i.hAt(S,B),1),az:-c.yaw,el:k>12?.9:.35,d:Math.max(14,k*1.2)}),o.flyTo(S,B,Math.max(170,k*1.5),{az:-c.yaw,el:.7}),o.onMode?.()},o.stick=S=>{I=S,i.touched()},o.press=(S,B=!0)=>{S?B?v.add(S):v.delete(S):v.clear(),i.touched()},o.state=()=>o.mode==="map"?{x:h.x,z:h.z,az:h.az,d:h.d,el:h.el}:{x:c.x,z:c.z,az:-c.yaw,swim:c.swim,fly:o.mode==="walk"&&c.fly,air:o.mode==="walk"&&!c.on&&!c.swim&&!c.fly,h:c.y,under:o.wet,s:c.s},o.settled=()=>!f,o.goal=l,o.eye=c,o.hit=(S,B)=>T(h,S,B);let Z=S=>S<.5?4*S*S*S:1-Math.pow(-2*S+2,3)/2;return o.update=S=>{let B=Math.min(S,.2);S=Math.min(S,.05);let k=!1,D=(s.KeyD||s.ArrowRight?1:0)-(s.KeyA||s.ArrowLeft?1:0),j=(s.KeyW||s.ArrowUp?1:0)-(s.KeyS||s.ArrowDown?1:0);if(o.mode==="map"){if(D||j){let $=l.d*.75*S,Q=Math.sin(l.az),oe=Math.cos(l.az);l.x+=(oe*D+Q*j)*$,l.z+=(Q*D-oe*j)*$,F(l),f=null}if((s.KeyQ||s.KeyE)&&_(((s.KeyE?1:0)-(s.KeyQ?1:0))*S*1.3,0),(s.Equal||s.NumpadAdd)&&E(Math.exp(-S*1.5),innerWidth/2,innerHeight/2),(s.Minus||s.NumpadSubtract)&&E(Math.exp(S*1.5),innerWidth/2,innerHeight/2),!a.size&&Math.hypot(m,u)>l.d*.01){l.x+=m*S,l.z+=u*S;let $=Math.exp(-S*5);m*=$,u*=$,F(l)}else a.size||(m=u=0);if(!f){let $=Math.max(i.hAt(l.x,l.z),1);l.y+=($-l.y)*(1-Math.exp(-S*2.2))}if(f){f.t+=S/f.T;let $=Z(Math.min(f.t,1)),Q=f.a,oe=f.b;for(let ie of["x","z","y","az","el"])h[ie]=Q[ie]+(oe[ie]-Q[ie])*$;h.d=Math.exp(Math.log(Q.d)+(Math.log(oe.d)-Math.log(Q.d))*$)+f.h*Math.sin(Math.PI*$)*.6,f.t>=1&&(f=null,Object.assign(h,l))}else{let $=1-Math.exp(-S*(a.size?28:13));for(let Q in l)h[Q]+=(l[Q]-h[Q])*$}Y(h,e.position);let A=i.hAt(e.position.x,e.position.z)+1.6;if(e.position.y<A&&(e.position.y=A),h.el>1.45){let $=[Math.sin(h.az),-Math.cos(h.az)];e.up.set($[0],0,$[1])}else e.up.set(0,1,0);e.lookAt(h.x,h.y,h.z);let U=St((e.position.y-i.hAt(e.position.x,e.position.z))*.12,.25,12);e.near=U,e.fov=42,e.far=9e3,o.wet=!1}else if(o.mode==="walk"){for(let Q=B;Q>1e-6;Q-=.034)W(Math.min(Q,.034),D,j);let A=c.fly||i.still?0:c.swim?Math.sin(i.time*1.7)*.035*(c.y>c.wl-.1?1:.4):Math.sin(c.bob)*.022;e.position.set(c.x,c.y+A,c.z),e.up.set(0,1,0),e.rotation.set(c.pitch,c.yaw,0,"YXZ"),e.near=.06,e.far=c.fly?9e3:7e3;let U=(innerWidth<innerHeight?72:62)+(c.fast&&!i.still?5:0);c.fov=c.fov?c.fov+(U-c.fov)*(1-Math.exp(-S*7)):U,e.fov=c.fov;let $=n.land(c.x,c.z);o.wet=$.w>-20&&e.position.y<$.w-.015,o.level=$.w>-20?$.w:-99}else{let A=i.river.at(c.s),U=St(1.05*9/Math.max(A.w,4),.55,1.5)*o.speed;c.s+=U*S;let $=o.rideEnd;c.s>=$?(c.s=$,o.done||(o.done=!0,o.onEnd?.())):o.done=!1;let Q=i.river.at(c.s),oe=i.river.at(c.s+10),ie=-Math.atan2(oe.x-Q.x,-(oe.z-Q.z)),re=Hl(ie-c.hd)*(1-Math.exp(-S*.9*Math.max(1,o.speed*.7)));c.hd+=re,a.size||(c.yaw+=re);let he=Math.sin(c.s*.05)*Math.min(Q.w*.22,2.2),ce=-(oe.z-Q.z)/10,Me=(oe.x-Q.x)/10;c.x=Q.x+ce*he,c.z=Q.z+Me*he,c.y=Q.l+.78+Math.sin(i.time*1.3)*.03,e.position.set(c.x,c.y,c.z),e.up.set(0,1,0),e.rotation.set(c.pitch,c.yaw,Math.sin(i.time*.9)*.008,"YXZ"),e.near=.08,e.far=7e3,e.fov=innerWidth<innerHeight?74:64,o.wet=!1,o.level=Q.l}let ne=1-Math.exp(-S*7),K=o.mode==="map"?o.want:[0,0];for(let A of[0,1])o.off[A]+=(K[A]-o.off[A])*ne,Math.abs(K[A]-o.off[A])<.5&&(o.off[A]=K[A]);return o.off[0]||o.off[1]?e.setViewOffset(innerWidth,innerHeight,o.off[0],o.off[1],innerWidth,innerHeight):e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld(),k},o}var Be=(i,e,t,n,s,a,r={})=>({id:i,c:e,x:t,z:n,en:{n:s[0],t:a[0]},es:{n:s[1]||s[0],t:a[1]},...r}),Ai={water:["Water","Agua","#1b8fa3"],land:["On land","En tierra","#4f8a35"],food:["Food","Comida","#d2662b"],stay:["Stay and events","Hospedaje y eventos","#8a5aa8"],service:["Services and access","Servicios y accesos","#4a5f78"],infra:["Power and canals","Luz y canales","#2f5fd0"],nature:["Trees and animals","\xC1rboles y animales","#8a6412"],event:["Events","Eventos","#b3245f"]},go=[Be("borbollon","water",-88,-331,["Borboll\xF3n"],["The spring. Around 6,700 litres of water come up here each second, at about 23\xA0\xB0C all year. The river starts at this pool, which is up to 6.4 m deep.","El manantial. Aqu\xED brotan unos 6,700 litros de agua por segundo, a unos 23\xA0\xB0C todo el a\xF1o. El r\xEDo empieza en esta poza, que llega a 6.4 m de profundidad."],{p:10,d:70}),Be("brujo","water",-40,-201,["Rinc\xF3n Brujo"],["A bend of the river under the trees, between the spring and La Isla.","Un recodo del r\xEDo bajo los \xE1rboles, entre el manantial y La Isla."],{a:1,p:6,d:65}),Be("chica","water",-2,-150,["Poza Chica"],["Wide, calm water beside La Isla. Up to 3 m deep.","Un tramo ancho y tranquilo junto a La Isla. Hasta 3 m de profundidad."],{a:1,p:8,d:85}),Be("asoleadero","water",49,-72,["Asoleadero"],["A pale stone bank for lying in the sun, a little upstream of Poza Azul.","Una orilla de piedra clara para tomar el sol, un poco r\xEDo arriba de Poza Azul."],{p:6,d:55}),Be("pozaazul","water",42,-27,["Poza Azul"],["The deep blue pool in the middle of the park. The park says it is up to 10 m deep. A 2026 study measured 8.5 m.","La poza azul al centro del parque. El parque dice que llega a 10 m de profundidad. Un estudio de 2026 midi\xF3 8.5 m."],{p:10,d:62}),Be("infantil","water",-57,97,["Lago Infantil"],["A long, shallow lake for small children, always with an adult. Two slides stand in the water on artificial tree trunks.","Un lago largo y poco profundo para ni\xF1os peque\xF1os, siempre con un adulto. En el agua hay dos resbaladillas sobre troncos artificiales."],{p:7,d:100,k:"juegos resbaladilla tobogan slide playground ni\xF1os"}),Be("familiar","water",-34,196,["Alberca familiar"],["Heated pool for all ages. Pools open Monday to Friday 9:00 to 20:00, Saturday 8:00 to 22:00, Sunday 8:00 to 20:00. A day pass ends at 18:00.","Alberca climatizada para todas las edades. Horario de albercas: lunes a viernes 9:00 a 20:00, s\xE1bado 8:00 a 22:00, domingo 8:00 a 20:00. El Daypass termina a las 18:00."],{p:7,d:60,k:"albercas pools swimming pool piscina"}),Be("ninos","water",-87,208,["Small pool","Alberca chica"],["A small pool by the river bend.","Una alberca chica junto al recodo del r\xEDo."],{p:2,d:42,o:1,k:"albercas pools children ni\xF1os"}),Be("mas16","water",25,243,["Alberca +16"],["Heated round pool with red umbrellas. The park marks it \u201C+16 a\xF1os\u201D. Food and drinks here come from the Mercadito. A day pass ends at 18:00.","Alberca redonda y climatizada con sombrillas rojas. El parque la marca como \u201C+16 a\xF1os\u201D. Aqu\xED la comida y las bebidas llegan del Mercadito. El Daypass termina a las 18:00."],{p:7,d:55,s:[33,245,24,241],k:"albercas pools adults adultos"}),Be("estanque","water",-62,297,["Estanque"],["A narrow, still pond near Fuerte Bamb\xFA, with a small footbridge across it. It was once the fishing pond.","Un estanque angosto y quieto cerca de Fuerte Bamb\xFA, con un puente peque\xF1o. Antes se llamaba \u201CPesca recreativa\u201D."],{p:5,d:75,k:"pesca recreativa fishing"}),Be("buceo","water",86,-14,["Diving","Buceo"],["Guided dives in the river and diving courses. A tour lasts about 1 hour with an instructor and all the gear, and costs 1,100 pesos a person.","Buceo guiado en el r\xEDo y cursos. El recorrido dura cerca de 1 hora con instructor y equipo, y cuesta $1,100 por persona."],{p:5,d:40}),Be("rentas","water",84,-1,["Gear rental","Rentas"],["Rent water gear here in person, next to the Cafeter\xEDa and the Mini S\xFAper. There is no online rental. Lockers cost 80 pesos a day plus a 100 peso deposit, and phone lockers 55 (October 2026).","El equipo para el agua se renta aqu\xED en persona, junto a la Cafeter\xEDa y el Mini S\xFAper. No hay renta en l\xEDnea. Los lockers cuestan $80 por d\xEDa m\xE1s $100 de dep\xF3sito, y los de celular $55 (octubre de 2026)."],{p:6,d:40,k:"lockers casilleros kayak chaleco aletas"}),Be("isla","land",-42,-146,["La Isla"],["Shaded ground between two arms of the river, closed to visitors. The park set it aside for plant research.","Terreno con sombra entre dos brazos del r\xEDo, cerrado a los visitantes. El parque lo reserv\xF3 para el estudio de las plantas."],{n:1,p:7,d:90}),Be("spa","land",-18,-68,["Spa Nen\xFAfar"],["Massage and guided relaxation in a round pavilion. There was once a yoga spot between here and the river.","Masajes y relajaci\xF3n guiada en un pabell\xF3n redondo. Antes hab\xEDa un lugar de yoga entre el spa y el r\xEDo."],{p:7,d:45,k:"masaje massage yoga"}),Be("viveros","land",-106,-166,["Viveros"],["Nursery and vegetable garden. The plants go to the gardens and to reforestation.","Vivero y huerto. De aqu\xED salen las plantas para los jardines y la reforestaci\xF3n."],{a:1,p:5,d:55}),Be("futbol","land",-174,-3,["Football pitch","Cancha de f\xFAtbol"],["Grass pitch between the parking and the river.","Cancha de pasto entre el estacionamiento y el r\xEDo."],{p:6,d:95,s:[-164,-5,-146.7,-9],k:"cancha futbol soccer"}),Be("basket","land",-88,180,["Basketball court","Cancha de b\xE1squetbol"],["A hard court beside the small pool.","Una cancha de piso firme junto a la alberca chica."],{p:1,d:42,o:1}),Be("humedales","land",-350,393,["Humedales"],["Wetlands on the west side that shelter birds and other animals.","Humedales al poniente que dan refugio a aves y otros animales."],{n:1,p:6,d:140,s:[-350,431]}),Be("prado","land",56,132,["Central lawn","Jard\xEDn central"],["The largest open lawn on the east bank.","El jard\xEDn abierto m\xE1s grande de la orilla oriente."],{p:3,d:110,o:1}),Be("amates","food",67,33,["Los Amates"],["Restaurant for full meals under a high wooden roof. The park says people spend about 450 pesos each.","Restaurante de comida completa bajo un techo alto de madera. El parque calcula unos $450 por persona."],{p:8,d:48,k:"restaurante los amates restaurant"}),Be("r_pozaazul","food",32,-9.5,["Restaurante Poza Azul"],["Light food on a terrace over the water. A large tree trunk stands inside the dining room. About 250 pesos a person.","Comida ligera en una terraza sobre el agua. Dentro del comedor hay un gran tronco. Unos $250 por persona."],{p:9,d:45,s:[27,-9,42,-26]}),Be("cafeteria","food",84,-19,["Cafeter\xEDa"],["Coffee and snacks in the services building.","Caf\xE9 y antojos en el edificio de servicios."],{p:5,d:40}),Be("mercadito","food",24,192,["Mercadito"],["Several food stalls under one white tent, between the two main pools.","Varios puestos de comida bajo una carpa blanca, entre las dos albercas principales."],{p:7,d:42}),Be("hotel","stay",30,50,["Hotel Las Estacas"],["Rooms and suites from 3,875 pesos a night on weekdays. Arrive from 15:00, leave by 12:00.","Habitaciones y suites desde $3,875 por noche entre semana. Llegada desde las 15:00, salida a las 12:00."],{p:9,d:62}),Be("glamping","stay",191,272,["Glamping"],["Furnished tents, each with its own bathroom and hot water. From 3,125 pesos for two on weekdays. The park also shows films outdoors on a portable screen, at least once on this lawn.","Tiendas de campa\xF1a amuebladas, cada una con ba\xF1o propio y agua caliente. Desde $3,125 para dos entre semana. El parque tambi\xE9n pone pel\xEDculas al aire libre en una pantalla port\xE1til, al menos una vez en este jard\xEDn."],{p:9,d:95,k:"cine movie pelicula bajo las estrellas"}),Be("camping","stay",80,280,["Camping"],["Bring a tent. Daycamp covers a day in the park and a night: 860 pesos, or 615 under 1.25 m tall. The price changes with the date. Arrive between 8:00 and 21:00, leave by 18:00. Quiet from 23:00 to 7:00. There is a camping shop. Ask at the gate where it is. Older plans show a campfire ring here.","Trae tu casa de campa\xF1a. El Daycamp incluye un d\xEDa de parque y una noche: $860, o $615 si mides menos de 1.25 m. El precio cambia seg\xFAn la fecha. Entrada de 8:00 a 21:00, salida a las 18:00. Silencio de 23:00 a 7:00. Hay una tienda de campamento. Pregunta en la entrada d\xF3nde est\xE1. En planos antiguos hay aqu\xED un c\xEDrculo para fogatas."],{p:9,d:100,k:"camp shop tienda de campamento daycamp acampar tents fogata campfire"}),Be("quinta","stay",-208,242,["Quinta Margarita"],["Tile-roofed houses around an oval lawn, with a pool of their own. For groups and schools, 980 pesos a person. Free under 90 cm tall.","Casas de teja alrededor de un jard\xEDn ovalado, con alberca propia. Para grupos y escuelas, $980 por persona. Gratis si mides menos de 90 cm."],{p:9,d:105,k:"quinta margaritas"}),Be("fuerte","stay",-102,345,["Fuerte Bamb\xFA"],["Thatched houses around a garden, for groups. 925 pesos a person, 835 under 1.25 m tall, free under 90 cm.","Casas de palma alrededor de un jard\xEDn, para grupos. $925 por persona, $835 si mides menos de 1.25 m, gratis si mides menos de 90 cm."],{p:9,d:88}),Be("salon_fb","stay",-164,311,["Sal\xF3n Fuerte Bamb\xFA"],["The half-round hall with the red roof, for meals and events. The park\u2019s Mexican Night dinner was here in September 2026.","El sal\xF3n de media luna con techo rojo, para comidas y eventos. Aqu\xED fue la cena de la Noche Mexicana en septiembre de 2026."],{p:5,d:55,o:1,k:"red roofed hall techo rojo noche mexicana salon"}),Be("temazcal","land",-20,-79.5,["Temazcal"],["A sweat lodge: a low clay dome beside the lily pond, where steam and herbs warm the body. The spa offers it.","Una c\xFApula baja de barro junto al estanque de nen\xFAfares, con vapor y hierbas. Lo ofrece el spa."],{a:12,p:7,d:38,s:[-24,-76],k:"sweat lodge sauna vapor spa"}),Be("bioestanque","water",-28,45,["Bioestanque"],["A dark, planted pond with a rock fountain in the middle. Until about 2023 it was the north end of the Lago Infantil. A low arched crossing now separates them.","Un estanque oscuro con plantas y una fuente de roca al centro. Hasta cerca de 2023 era el extremo norte del Lago Infantil. Ahora los separa un paso bajo con arco."],{p:6,d:52,s:[-38,57.6],k:"estanque biologico fuente rock fountain pond"}),Be("peces","water",90,12,["Fish pond","Estanque de peces"],["A small pond with orange fish, beside the round toilet building.","Un estanque chico con peces anaranjados, junto a los ba\xF1os redondos."],{p:3,d:34,o:1,k:"koi carpas peces fish"}),Be("comedor","stay",91,225,["Campers\u2019 dining shelter","Comedor de campamento"],["A long low roof with tables, shared by people who camp.","Un techo largo y bajo con mesas, para quienes acampan."],{a:15,p:4,d:45,k:"dining tables mesas comer campers"}),Be("jardin_o","stay",-40,-26,["Jard\xEDn de la O"],["The paved garden with big trees where the Tlahuilli market stands. We placed it here from photos of the market. It could also be the terrace beside Los Amates.","El jard\xEDn con piso y \xE1rboles grandes donde se pone el mercado de Tlahuilli. Lo ubicamos aqu\xED por las fotos del mercado. Tambi\xE9n podr\xEDa ser la terraza junto a Los Amates."],{a:1,p:7,d:45,k:"mercado market tlahuilli jardin o"}),Be("hamacas","stay",-64,266,["Jard\xEDn de las Hamacas"],["Open lawn by the south footbridge. Tlahuilli\u2019s workshops are here.","Jard\xEDn abierto junto al puente sur. Aqu\xED son los talleres de Tlahuilli."],{a:25,p:6,d:58,k:"hammock hammocks talleres workshops"}),Be("limonar","land",14,362,["Jard\xEDn Limonar"],["The lemon orchard between Fuerte Bamb\xFA and the camping road. It was once called La Huerta.","El huerto de limones entre Fuerte Bamb\xFA y el camino del camping. Antes se llamaba La Huerta."],{a:45,p:4,d:110,s:[41.5,353],k:"huerta lemon orchard limones"}),Be("ruso","land",-103,135,["Rinc\xF3n Ruso"],["A picnic corner with tables and grills by the river. The name is from the park\u2019s older maps.","Un rinc\xF3n para comer junto al r\xEDo, con mesas y asadores. El nombre viene de mapas anteriores del parque."],{a:20,p:4,d:50,k:"picnic asador grill barbecue mesas columpios"}),Be("trapecio","water",-8,5,["Trapecio"],["A rope swing over the river, at the end of the suspension bridge. It is on an older map, so ask if it is still there.","Un columpio de cuerda sobre el r\xEDo, al final del puente colgante. Aparece en un mapa anterior, as\xED que pregunta si sigue ah\xED."],{a:1,p:2,d:38,s:[-13.5,12.5],k:"rope swing columpio cuerda"}),Be("bar_amates","food",62,41,["Bar Los Amates"],["The restaurant\u2019s bar, under a second round roof beside it.","El bar del restaurante, bajo un segundo techo redondo a un lado."],{p:4,d:36,k:"bar drinks bebidas"}),Be("jardin_ev","stay",-58,334,["Jard\xEDn de eventos"],["Round sandy clearing for weddings and events, beside Fuerte Bamb\xFA. It was once called Bodas.","Claro redondo de arena para bodas y eventos, junto a Fuerte Bamb\xFA. Antes se llamaba Bodas."],{a:20,p:6,d:62,s:[-70,334],k:"bodas weddings boda"}),Be("salon","stay",65,188,["Sal\xF3n de usos m\xFAltiples"],["Thatched hall at the south end of the central lawn. It was once called Palapa Grande or Grupos.","Sal\xF3n de palma al sur del jard\xEDn central. Antes se llamaba Palapa Grande o Grupos."],{p:6,d:42,k:"palapa grande grupos hall"}),Be("alb_fuerte","water",-26,430,["Fuerte Bamb\xFA pool","Alberca de Fuerte Bamb\xFA"],["A pool on its own lawn, south of the trees.","Una alberca con su propio jard\xEDn, al sur de los \xE1rboles."],{p:2,d:55,o:1,k:"albercas pools"}),Be("acceso","service",-267,-270,["Main entrance","Acceso \xFAnico"],["The way in. Turn off the Jojutla to Yautepec road at the arch marked \u201CLas Estacas\u201D.","La \xFAnica entrada. Sal de la carretera Jojutla a Yautepec en el arco que dice \u201CLas Estacas\u201D."],{p:10,d:60}),Be("estacionamiento","service",-182,-98,["Parking","Estacionamiento"],["Turn in at the \u201CLas Estacas\u201D arch. The ticket office is on the east side.","Entra por el arco que dice \u201CLas Estacas\u201D. La taquilla est\xE1 del lado oriente."],{p:9,d:120,s:[-157,-126,-185,-95],k:"cars autos coche car park"}),Be("taquilla","service",-151,-143,["Ticket office","Taquilla"],["Day pass 585 pesos, or 370 under 1.25 m tall. The price changes with the date. The park opens 8:00 to 18:00 every day. Ask before you come between 12 and 15 February, when Bahidor\xE1 fills the park. Once you leave you cannot come back in.","Daypass $585, o $370 si mides menos de 1.25 m. El precio cambia seg\xFAn la fecha. El parque abre de 8:00 a 18:00 todos los d\xEDas. Pregunta antes de venir del 12 al 15 de febrero, cuando Bahidor\xE1 ocupa el parque. Si sales, ya no puedes volver a entrar."],{p:10,d:55,s:[-169,-150,-155,-143],k:"tickets boletos"}),Be("cashless","service",66,2,["M\xF3dulo Cashless"],["Load money on a wristband and pay with it around the park. It is free and optional, and the smallest top-up is 100 pesos. Ask for what is left the day you leave. Money loaded by card goes back only to a Mexican bank account. Open Monday to Friday 9:00 to 17:30, Saturday 7:00 to 21:30, Sunday 7:00 to 17:30. The information desk, where you book weekend activities, was here in 2019.","Carga dinero en una pulsera y paga con ella en el parque. Es gratis y opcional, y la recarga m\xEDnima es de $100. El d\xEDa que te vayas, pide tu saldo. Lo que cargues con tarjeta solo se devuelve a una cuenta de banco mexicana. Abre de lunes a viernes de 9:00 a 17:30, s\xE1bado de 7:00 a 21:30 y domingo de 7:00 a 17:30. El m\xF3dulo de informes, donde se reservan las actividades de fin de semana, estaba aqu\xED en 2019."],{p:5,d:38,k:"wristband pulsera informes informacion information desk"}),Be("minisuper","service",87,3,["Mini S\xFAper"],["Drinks, snacks and basics.","Bebidas, botanas y art\xEDculos b\xE1sicos."],{p:6,d:38}),Be("enfermeria","service",86,-25,["First aid","Enfermer\xEDa"],["At the river end of the services building.","En el extremo del edificio de servicios que da al r\xEDo."],{p:9,d:38}),Be("banos_pa","service",102,20,["Toilets, Poza Azul","Ba\xF1os Poza Azul"],["Toilets under the big round thatched roof.","Ba\xF1os bajo la gran palapa redonda."],{p:8,d:42}),Be("banos_av","service",86,129,["Toilets, central lawn","Ba\xF1os \xE1rea verde"],["Toilets on the east side of the central lawn.","Ba\xF1os en el lado oriente del jard\xEDn central."],{p:7,d:42}),Be("banos_camp","service",109,226,["Toilets, camping","Ba\xF1os de camping"],["Hot showers, toilets and changing rooms for campers. The campsite also has lockers. Wheelchair access, according to OpenStreetMap.","Regaderas con agua caliente, ba\xF1os y vestidores para campistas. El campamento tambi\xE9n tiene lockers. Con acceso para silla de ruedas, seg\xFAn OpenStreetMap."],{p:4,d:45,o:1}),Be("estancia","service",-123,-91,["La Estancia, dogs","La Estancia, perros"],["Dogs stay here while you visit. Drop off and pick up 8:00 to 18:00, visit them until 21:30. First day 255 pesos. Bring the vaccination card.","Aqu\xED se quedan los perros mientras visitas el parque. Entrega y recogida de 8:00 a 18:00, visitas hasta las 21:30. Primer d\xEDa $255. Lleva la cartilla de vacunaci\xF3n."],{a:1,p:6,d:48}),Be("puente1","service",-24,-7,["Suspension bridge","Puente colgante"],["Crosses the river between the path from the ticket office and the Lago Infantil. You enter through a round stone gate at one end and leave by a small arched door at the other. Lit at night.","Cruza el r\xEDo entre el camino de la taquilla y el lado del Lago Infantil. En un extremo hay un gran arco redondo de piedra y en el otro una puerta peque\xF1a. De noche se ilumina."],{p:8,d:42,o:1,k:"puente hamaca"}),Be("puente2","service",-112,246,["South footbridge","Puente sur"],["Joins the pools with Quinta Margarita and Fuerte Bamb\xFA.","Une las albercas con Quinta Margarita y Fuerte Bamb\xFA."],{p:5,d:42,o:1}),Be("muelle","service",59,-48,["River deck","Terraza de madera"],["A timber deck on the east bank, upstream of Poza Azul.","Una terraza de madera en la orilla oriente, r\xEDo arriba de Poza Azul."],{p:2,d:40,o:1}),Be("servicio","service",113,140,["Service road","Calle de servicio"],["Paved road from the village side, with cars parked along it.","Calle pavimentada del lado del pueblo, con autos estacionados."],{n:1,p:1,d:90,o:1}),Be("operacion","service",126,125,["Park buildings","Edificios del parque"],["Buildings east of the service road. We do not know what each one is for.","Edificios al oriente de la calle de servicio. No sabemos para qu\xE9 se usa cada uno."],{n:1,p:0,d:85,o:1}),Be("porton","service",9,-221,["North gate","Port\xF3n norte"],["A gate on the old road along the hill. Visitors come in by the main entrance.","Un port\xF3n en el camino viejo junto al cerro. Los visitantes entran por el acceso \xFAnico."],{p:1,d:50,o:1,s:[4,-228,10.5,-218.5]}),Be("sta_isabel","service",-166,-370,["Santa Isabel","Santa Isabel"],["A separate swimming park next door, with its own entrance.","Otro balneario, vecino y con su propia entrada."],{p:1,d:130,o:1}),Be("luz","infra",-215,-60,["Power line","L\xEDnea el\xE9ctrica"],["The overhead cables that bring electricity across the park. They can be 25 m off, and we guessed where each pole stands.","Los cables que llevan la luz por el parque. Pueden variar 25 m y el lugar de cada poste es aproximado."],{p:4,d:420,n:1,ln:"luz",k:"electricidad cfe power cable"}),Be("canal","infra",9,-186,["Irrigation canal","Canal de riego"],["A canal about 2 m wide along the foot of the hill. It takes spring water to the fields in the south. The gaps are under trees or the road.","Un canal de unos 2 m de ancho al pie del cerro. Lleva agua del manantial a los campos del sur. Los huecos quedan bajo \xE1rboles o bajo la calle."],{p:3,d:420,n:1,ln:"canal",k:"riego acequia"}),Be("zanja","infra",-284,226,["Field ditch","Zanja del campo"],["Drains the fields west of Quinta Margarita toward the R\xEDo Yautepec.","Lleva el agua de los campos al poniente de Quinta Margarita hacia el R\xEDo Yautepec."],{p:2,d:380,n:1,ln:"zanja",k:"dren drenaje"}),Be("compuertas","infra",38,655,["Las Compuertas"],["Gates that divide the river. Part goes to the R\xEDo Yautepec and most goes to the irrigation canal.","Compuertas que reparten el r\xEDo. Una parte va al R\xEDo Yautepec y casi toda al canal de riego."],{p:5,d:170,n:1,a:1,o:1}),Be("aforo","infra",-111,78,["River gauge","Estaci\xF3n de aforo"],["The water commission has measured the river here since 1968. The average is 6,700 litres a second, and it hardly changes between seasons.","La Conagua mide el r\xEDo aqu\xED desde 1968. El promedio es de 6,700 litros por segundo y casi no cambia entre secas y lluvias."],{p:2,d:60,n:1,a:1,o:1,k:"conagua hidrometrica 18406"}),Be("bomba","infra",-67,-358,["Old pump","Bomba antigua"],["In 1994 a pump and a gate here sent spring water to the fields. We do not know if they still work.","En 1994, una bomba y una compuerta mandaban de aqu\xED agua a los campos. No sabemos si a\xFAn funcionan."],{p:1,d:55,n:1,a:30,o:1}),Be("nenufares","water",-46,-72,["Water lily pond","Estanque de nen\xFAfares"],["A dark pond covered in lilies beside the spa. Nen\xFAfar means water lily. Green herons and mud turtles have been seen here.","Un estanque oscuro cubierto de nen\xFAfares junto al spa. Aqu\xED se han visto garcitas verdes y tortugas casquito."],{a:1,p:6,d:52,k:"lirios lilies nymphaea garza heron tortuga turtle"}),Be("ceiba","nature",-8,268,["Ceiba","Ceiba"],["A ceiba, the tree the Maya placed at the centre of the world. Its trunk is grey and its cotton-like fibre is called kapok.","Una ceiba, el \xE1rbol que los mayas pusieron en el centro del mundo. De sus frutos sale una fibra parecida al algod\xF3n."],{p:3,d:60,k:"pochote kapok"}),Be("amate_am","nature",-5,-5,["Yellow amate","Amate amarillo"],["A fig tree with yellow bark, by the suspension bridge. Amate paper is made from the bark of trees like this one.","Una higuera de corteza amarilla, junto al puente colgante. El papel amate se hace con la corteza de \xE1rboles como este."],{p:3,d:42,k:"ficus petiolaris higuera fig"}),Be("amate","nature",-111,214,["Amate","Amate"],["A large fig tree by the river bend. Bats and birds eat its small green figs.","Una higuera grande en la curva del r\xEDo. Los murci\xE9lagos y las aves comen sus higos verdes."],{p:3,d:55,k:"ficus insipida higuera fig"}),Be("cuatecomate","nature",-216,-147,["Cuatecomate trees","Cuatecomates"],["Small trees in the car park. Their round, hard fruits grow straight from the trunk and are dried to make cups.","\xC1rboles bajos en el estacionamiento. Sus frutos redondos y duros salen del tronco y secos sirven de j\xEDcara."],{p:3,d:55,k:"crescentia alata jicara gourd"}),Be("palmas","nature",24,-96,["Royal palms","Palmas reales"],["Tall palms with smooth grey trunks. They stand all along the river.","Palmas altas de tronco gris y liso. Hay a todo lo largo del r\xEDo."],{p:2,d:60,k:"roystonea palmera"}),Be("iguana","nature",-68,-237,["Black iguanas","Iguanas negras"],["Black iguanas sun themselves on branches and walls along this stretch. They are native to Mexico and the law protects them.","Las iguanas negras toman el sol en ramas y muros de este tramo. Son propias de M\xE9xico y est\xE1n protegidas por la ley."],{a:1,p:3,d:55,k:"ctenosaura garrobo"}),Be("mapaches","nature",36,40,["Raccoons","Mapaches"],["Raccoons come out near the hotel and the restaurants. The park says they roam more from July to December. Leave no food out.","Los mapaches salen cerca del hotel y los restaurantes. El parque avisa que andan m\xE1s de julio a diciembre. No dejes comida a la vista."],{a:1,p:2,d:45,k:"procyon mapache"}),Be("martin","nature",-106,272,["Green kingfisher","Mart\xEDn pescador verde"],["A small green bird that dives for fish from low branches. Seen here in 2026.","Un ave verde y peque\xF1a que pesca a clavados desde ramas bajas. Se vio aqu\xED en 2026."],{a:1,p:2,d:45,k:"chloroceryle kingfisher ave bird"}),Be("cacique","nature",68,-90,["Yellow-winged caciques","Caciques mexicanos"],["Black and yellow birds with a long crest. They weave hanging nests as long as an arm.","Aves negras y amarillas con una cresta larga. Tejen nidos colgantes tan largos como un brazo."],{a:1,p:2,d:55,k:"cassiculus calandria ave bird"}),Be("chachalaca","nature",-69,-97,["Chachalacas","Chachalacas"],["Long-tailed brown birds that call in loud groups at dawn. This species lives only in western Mexico.","Aves caf\xE9s de cola larga que gritan en grupo al amanecer. Esta especie solo vive en el occidente de M\xE9xico."],{a:1,p:2,d:50,k:"ortalis ave bird"}),Be("zambullidor","nature",-4,-182,["Least grebe","Zambullidor menor"],["A tiny diving bird with a golden eye. It goes under and comes up somewhere else.","Un ave peque\xF1a de ojo dorado que se sumerge y sale en otro lado."],{a:1,p:2,d:45,k:"tachybaptus pato buzo ave bird"})];var ou={title:["Las Estacas","Las Estacas"],sub:["Tlaltizap\xE1n, Morelos, Mexico","Tlaltizap\xE1n, Morelos, M\xE9xico"],find:["Find a place","Buscar un lugar"],all:["All","Todo"],none:["No place with that name.","No hay un lugar con ese nombre."],air:["Map","Mapa"],planl:["Straight down, or tilted","Desde arriba, o inclinado"],walk:["Walk","Caminar"],fly:["Fly","Volar"],flyl:["God mode: fly at twice the speed, through walls and trees","Modo dios: vuela al doble de velocidad, a trav\xE9s de muros y \xE1rboles"],float:["Float","Flotar"],floatl:["Float down the river","Bajar flotando por el r\xEDo"],places:["Places","Lugares"],day:["Day","D\xEDa"],gold:["Late sun","Tarde"],night:["Night","Noche"],light:["Light","Luz"],labels:["Names","Nombres"],treesl:["Trees","\xC1rboles"],about:["About this map","Sobre este mapa"],close:["Close","Cerrar"],back:["Back","Volver"],north:["Turn north up","Girar al norte"],zin:["Zoom in","Acercar"],zout:["Zoom out","Alejar"],route:["Show the way from the ticket office","C\xF3mo llegar desde la taquilla"],stand:["Stand here","Pararse aqu\xED"],swim:["Swim here","Nadar aqu\xED"],approx:["Approximate spot","Lugar aproximado"],routeh:["Show the way from here","C\xF3mo llegar desde aqu\xED"],rideEnd:["The river leaves the park here.","Aqu\xED el r\xEDo sale del parque."],events:["Events","Eventos"],allev:["All events","Todos los eventos"],evnone:["Nothing announced right now.","No hay nada anunciado por ahora."],evmap:["Show it on the map","Ver en el mapa"],evsee:["Back to the map","Volver al mapa"],evtick:["Tickets","Boletos"],evinfo:["Details","Detalles"],evoff:["Hide","Quitar"],evoffl:["Take this event off the map","Quitar este evento del mapa"],min:["min on foot","min a pie"],clear:["Hide route","Quitar ruta"],stop:["Back to the map","Volver al mapa"],faster:["Faster","M\xE1s r\xE1pido"],slower:["Slower","M\xE1s lento"],dive:["Dive","Bucear"],up:["Up","Subir"],down:["Down","Bajar"],jump:["Jump","Saltar"],run:["Run","Correr"],fast:["Fast","R\xE1pido"],hAir:["Drag to move. Right-drag to turn. Scroll to zoom.","Arrastra para moverte. Bot\xF3n derecho para girar. Rueda para acercar."],hAirT:["One finger moves the map. Two fingers turn, tilt and zoom.","Un dedo mueve el mapa. Con dos giras, inclinas y acercas."],hWalk:["W A S D to walk, Shift to run, Space to jump, F to fly. Drag to look. Walk into the river to swim.","W A S D para caminar, Shift para correr, espacio para saltar, F para volar. Arrastra para mirar. Entra al r\xEDo para nadar."],hWalkT:["Left thumb walks, right thumb looks. Walk into the river to swim.","Pulgar izquierdo para caminar, derecho para mirar. Entra al r\xEDo para nadar."],hFly:["W A S D to fly where you look, Shift for speed. Space goes up, C goes down, F puts you back on your feet.","W A S D para volar hacia donde miras, Shift para ir m\xE1s r\xE1pido. Espacio sube, C baja, F te regresa al suelo."],hFlyT:["You fly where you look, through walls and trees. Tap Walk to come down.","Vuelas hacia donde miras, a trav\xE9s de muros y \xE1rboles. Toca Caminar para bajar."],hSwim:["Press C to dive and Space to come up.","C para bucear, espacio para subir."],hSwimT:["Press Dive to go under. Climb out anywhere along the bank.","Presiona Bucear para sumergirte. Sal por cualquier orilla."],hFloat:["The current carries you. Drag to look around.","La corriente te lleva. Arrastra para mirar."],load:["Loading the park","Cargando el parque"],slow:["Still loading. The map is about 9 MB.","Sigue cargando. El mapa pesa unos 9 MB."],nogl:["This browser cannot draw 3D maps. Try a current version of Safari, Chrome or Firefox.","Este navegador no puede dibujar mapas en 3D. Prueba con una versi\xF3n reciente de Safari, Chrome o Firefox."],fail:["The map did not finish loading. Check the connection and load it again.","El mapa no termin\xF3 de cargar. Revisa la conexi\xF3n y vuelve a cargarlo."],again:["Load again","Cargar otra vez"],lost:["The browser dropped the 3D picture.","El navegador perdi\xF3 la imagen 3D."],spring:["from the spring","desde el manantial"],off_site:["Official site and tickets","Sitio oficial y boletos"],guide0:["Events and how to organize one","Eventos y c\xF3mo organizar uno"],directions:["Directions by road","C\xF3mo llegar en auto"],hours:["Open every day, 8:00 to 18:00","Abierto todos los d\xEDas, 8:00 a 18:00"]},lu={en:'<p>This is an independent map. The park did not make it or check it. Prices and hours are from December 2026, in Mexican pesos. Check them before you go.</p><h2>How exact it is</h2><p>The river, ponds, pools, roads, paths and roofs are traced from the INEGI air photo, OpenStreetMap and satellite pictures from 2022 to 2026. Roofs and paths can be a few metres off. Most trees stand where the air photo shows a crown. The depths at Poza Azul (8.5 m) and the Borboll\xF3n (6.4 m) come from a 2026 study, and the 3 m at Poza Chica from the park.</p><p>Building heights, wall colours and furniture follow photos. Tents, tables, cars and power poles are placed by eye. So are the tree species, except about 20 trees that visitors recorded on iNaturalist. The ground level inside the park is an estimate, and so is the river bed between its deep pools.</p><p>The park\u2019s own map marks 36 places. We added the rest from older maps, old plans and photos. If a spot is approximate, its card says so.</p><h2>Not on the map</h2><ul><li>The Zona de la Cruz, where the light walk has its bonfire. It is probably downstream.</li><li>The camping shop.</li><li>Buried pipes and cables, tanks, transformers, gas tanks, the solar panels and the wastewater plant. No public map shows them. The park\u2019s maintenance team would know.</li><li>Two zip lines and some swings that are on older maps only.</li></ul><h2>Events</h2><p>Dates come from the park and the organizers, read on 28 December 2026. Bahidor\xE1 is set out as in February 2026, because the 2027 map is not out yet. Its stages, camps and stalls can be 20 m off.</p><h2>Sources</h2><p>INEGI, digital orthophoto, recoloured, and topographic map 1:50,000, sheet E14A69. \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors (ODbL). Copernicus DEM GLO-30, \xA9 DLR e.V. and Airbus Defence and Space GmbH, provided under Copernicus by the European Union and ESA. Esri World Imagery and its image providers, used only to trace what changed by 2026. <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 and 2017, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, cropped and recoloured here). Names, prices and events: <a href="https://lasestacas.com" target="_blank" rel="noopener">lasestacas.com</a>, <a href="https://bahidora.com" target="_blank" rel="noopener">bahidora.com</a>, <a href="https://www.triestacas.mx" target="_blank" rel="noopener">triestacas.mx</a>, <a href="https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719" target="_blank" rel="noopener">bodas.com.mx</a>. River flow and weather: CONAGUA. River depths: <a href="https://www.frontiersin.org/journals/fish-science/articles/10.3389/frish.2026.1952670/full" target="_blank" rel="noopener">Frontiers in Fish Science</a>, 2026. Animals and trees: observations by visitors on <a href="https://www.inaturalist.org" target="_blank" rel="noopener">iNaturalist</a>. <a href="licenses.txt" target="_blank">Software and font licences</a>.</p>',es:'<p>Este mapa es independiente. El parque no lo hizo ni lo revis\xF3. Los precios y horarios son de diciembre de 2026, en pesos mexicanos. Conf\xEDrmalos antes de ir.</p><h2>Qu\xE9 tan exacto es</h2><p>El r\xEDo, los estanques, las albercas, los caminos y los techos se trazaron con la ortofoto del INEGI, OpenStreetMap e im\xE1genes de sat\xE9lite de 2022 a 2026. Los techos y caminos pueden variar unos metros. La mayor\xEDa de los \xE1rboles est\xE1 donde la foto a\xE9rea muestra una copa. La profundidad de Poza Azul (8.5 m) y del Borboll\xF3n (6.4 m) es de un estudio de 2026, y la de Poza Chica (3 m) la da el parque.</p><p>La altura de los edificios, los colores y los muebles siguen fotos. Las casas de campa\xF1a, las mesas, los autos y los postes de luz est\xE1n puestos a ojo. Tambi\xE9n las especies de \xE1rboles, salvo unos 20 que los visitantes registraron en iNaturalist. El nivel del suelo es estimado, igual que el fondo del r\xEDo entre sus pozas.</p><p>El mapa del parque marca 36 lugares. Los dem\xE1s los agregamos de mapas anteriores, planos antiguos y fotos. Si el lugar es aproximado, su ficha lo dice.</p><h2>Lo que falta en el mapa</h2><ul><li>La Zona de la Cruz, donde el recorrido de luces tiene su fogata. Es probable que est\xE9 r\xEDo abajo.</li><li>La tienda de campamento.</li><li>Tuber\xEDas y cables enterrados, tanques, transformadores, tanques de gas, los paneles solares y la planta de tratamiento. Ning\xFAn mapa p\xFAblico los muestra. El equipo de mantenimiento del parque debe saberlo.</li><li>Dos tirolesas y algunos columpios que solo est\xE1n en mapas anteriores.</li></ul><h2>Eventos</h2><p>Las fechas son del parque y de los organizadores, le\xEDdas el 28 de diciembre de 2026. Bahidor\xE1 aparece como en febrero de 2026, porque el mapa de 2027 a\xFAn no sale. Sus escenarios, campamentos y puestos pueden variar 20 m.</p><h2>Fuentes</h2><p>INEGI, ortofoto digital, con el color ajustado, y carta topogr\xE1fica 1:50,000, hoja E14A69. \xA9 Colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL). Copernicus DEM GLO-30, \xA9 DLR e.V. y Airbus Defence and Space GmbH, provisto por la Uni\xF3n Europea y la ESA. Esri World Imagery y sus proveedores de im\xE1genes, usado solo para trazar lo que cambi\xF3 hasta 2026. <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> de EOX IT Services GmbH (contiene datos Copernicus Sentinel modificados de 2016 y 2017, <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, aqu\xED recortados y con el color ajustado). Nombres, precios y eventos: <a href="https://lasestacas.com" target="_blank" rel="noopener">lasestacas.com</a>, <a href="https://bahidora.com" target="_blank" rel="noopener">bahidora.com</a>, <a href="https://www.triestacas.mx" target="_blank" rel="noopener">triestacas.mx</a>, <a href="https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719" target="_blank" rel="noopener">bodas.com.mx</a>. Caudal del r\xEDo y clima: CONAGUA. Profundidad del r\xEDo: <a href="https://www.frontiersin.org/journals/fish-science/articles/10.3389/frish.2026.1952670/full" target="_blank" rel="noopener">Frontiers in Fish Science</a>, 2026. Animales y \xE1rboles: observaciones de visitantes en <a href="https://www.inaturalist.org" target="_blank" rel="noopener">iNaturalist</a>. <a href="licenses.txt" target="_blank">Licencias de programas y tipograf\xEDas</a>.</p>'};var cu=[{p:["A walk through the lit gardens after the park closes, with workshops, a concert around a bonfire and a night market.","Un recorrido por los jardines iluminados despu\xE9s del cierre del parque, con talleres, un concierto alrededor de una fogata y un mercado nocturno."]},{dl:[[["Ticket","Boleto"],["300 pesos, or 200 under 1.25 m tall. You need a day pass too. Included if you sleep in the park.","$300, o $200 si mides menos de 1.25 m. Tambi\xE9n necesitas entrada al parque. Incluido si te hospedas en el parque."]],[["Workshops","Talleres"],["18:00 to 20:30 in the Jard\xEDn de las Hamacas: wooden ornaments, scented candles and paper lanterns. Places are limited.","18:00 a 20:30 en el Jard\xEDn de las Hamacas: adornos de madera, velas arom\xE1ticas y faroles de papel. Cupo limitado."]],[["Concert","Concierto"],["20:00 to 22:00 at the Zona de la Cruz, acoustic, with a big bonfire.","20:00 a 22:00 en la Zona de la Cruz, ac\xFAstico, con una gran fogata."]],[["Market","Mercado"],["Grilled food, waffles, hot punch and mulled wine in the Jard\xEDn de la O, paid separately.","Parrilla, waffles, ponche y vino caliente en el Jard\xEDn de la O, con costo aparte."]],[["Lights","Luces"],["Tunnels of lit palms, the suspension bridge, and a Tunnel of Wishes.","T\xFAneles de palmas iluminadas, el puente colgante y un T\xFAnel de los Deseos."]]]},{p:["No walk on 24 or 31 December. No food or drink from outside. Bring a jacket.","No hay recorrido el 24 ni el 31 de diciembre. No se permiten alimentos ni bebidas de fuera. Trae chamarra."]},{src:["From lasestacas.com, December 2026. Buy online or at the M\xF3dulo Cashless, 9:00 to 17:00.","De lasestacas.com, diciembre de 2026. Compra en l\xEDnea o en el M\xF3dulo Cashless, de 9:00 a 17:00."]}],hu=[{p:["A race in the river, alone or as a relay. You swim up against the current and come back down with it.","Una carrera en el r\xEDo, individual o por relevos. Se nada contra la corriente y se regresa con ella."]},{dl:[[["3 km"],["Two laps up and one down. Relays of 2 or 3.","Dos vueltas a contracorriente y una a favor. Relevos de 2 o 3."]],[["5 km"],["Three laps up and two down. Relays of 2 to 5. Not for under 12s.","Tres vueltas a contracorriente y dos a favor. Relevos de 2 a 5. No para menores de 12 a\xF1os."]],[["Price","Precio"],["1,070 pesos a person, relays too. Sign up by 4 January at 23:59. Includes a cap, a medal, drinking water and timing.","$1,070 por persona, tambi\xE9n en relevos. Inscripci\xF3n hasta el 4 de enero a las 23:59. Incluye gorra, medalla, agua para beber y cronometraje."]],[["Morning","La ma\xF1ana"],["Gate 6:00. Check in 6:00 to 7:30. Briefing 7:45. First start 8:00. Out of the water by 10:30.","Entrada 6:00. Registro de 6:00 a 7:30. Junta previa 7:45. Primera salida 8:00. Fuera del agua a las 10:30."]],[["Friends and family","Acompa\xF1antes"],["Up to 3 people at 468 pesos, or 296 under 1.25 m tall. Online only, not at the gate.","Hasta 3 personas a $468, o $296 si miden menos de 1.25 m. Solo en l\xEDnea, no en taquilla."]],[["Discounts","Descuentos"],["30% off camping the night before, for the swimmer. Half price park entry on training days before the race, except around Easter. Show your race ticket and ID.","30% en camping la noche anterior, para quien compite. Mitad de precio en la entrada para entrenar antes de la carrera, salvo en Semana Santa y Pascua. Muestra tu boleto de la carrera y tu identificaci\xF3n."]]]},{src:["From lasestacas.com, December 2026. The park does not publish where a lap begins and ends. The line on the map is our estimate of one lap, about 1 km.","De lasestacas.com, diciembre de 2026. El parque no publica d\xF3nde empieza y termina cada vuelta. La l\xEDnea en el mapa es nuestro c\xE1lculo de una vuelta, cerca de 1 km."]}],vo=[{p:["Three days of music and art by the river, the festival\u2019s 15th edition. For people aged 18 and over, with official ID. Only experienced swimmers may go in the water.","Tres d\xEDas de m\xFAsica y arte junto al r\xEDo, en la edici\xF3n 15 del festival. Para mayores de 18 a\xF1os, con identificaci\xF3n oficial. Al agua solo pueden entrar nadadores con experiencia."]},{h:["When you can enter","Horario de entrada"]},{dl:[[["Fri 12 Feb","Vie 12 feb"],["16:00 to 00:00. Music from 18:00.","16:00 a 00:00. M\xFAsica desde las 18:00."]],[["Sat 13 Feb","S\xE1b 13 feb"],["11:00 to 00:00.","11:00 a 00:00."]],[["Sun 14 Feb","Dom 14 feb"],["11:00 to 19:00.","11:00 a 19:00."]],[["3 days, sleeping inside","3 d\xEDas, con camping u hospedaje"],["From Friday 14:00. Out by Monday 10:00.","Desde el viernes a las 14:00. Salida el lunes a las 10:00."]],[["2 days, sleeping inside","2 d\xEDas, con camping u hospedaje"],["From Saturday 11:00. Out by Monday 10:00.","Desde el s\xE1bado a las 11:00. Salida el lunes a las 10:00."]]]},{more:["Who plays","Qui\xE9n toca"],in:[{dl:[[["Friday","Viernes"],["Dekmantel Soundsystem, Marcel Dettmann, Moxie b2b Jennifer Loveless, Octave One, Soul of Hex. Nyege Nyege with Arsenal Mikebe, ASNA, DJ Travella, Kampire and Sandunga.","Dekmantel Soundsystem, Marcel Dettmann, Moxie b2b Jennifer Loveless, Octave One, Soul of Hex. Nyege Nyege con Arsenal Mikebe, ASNA, DJ Travella, Kampire y Sandunga."]],[["Saturday, Sonorama","S\xE1bado, Sonorama"],"Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL, Fuensanta."],[["Saturday, El Cubo","S\xE1bado, El Cubo"],"Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S, Paurro."],[["Saturday, La Estaci\xF3n","S\xE1bado, La Estaci\xF3n"],"BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math, Orestes G\xF3mez."],[["Saturday, vinyl","S\xE1bado, vinilo"],["Coco Mar\xEDa and Siesta Records.","Coco Mar\xEDa y Siesta Records."]],[["Sunday","Domingo"],["Ricardo Villalobos closes. Francesco Del Garda, Acid Pauli, Flavien Berger, Channel One Sound System, Musas Sonideras, Lara Fein, Muallem, Se\xF1or Frog b2b MNTY, Victor.","Cierra Ricardo Villalobos. Francesco Del Garda, Acid Pauli, Flavien Berger, Channel One Sound System, Musas Sonideras, Lara Fein, Muallem, Se\xF1or Frog b2b MNTY, Victor."]]]},{p:["Set times are not out yet.","Los horarios a\xFAn no se publican."]}]},{more:["Tickets","Boletos"],in:[{dl:[[["3 days","3 d\xEDas"],["3,290 pesos","$3,290"]],[["2 days, Sat and Sun","2 d\xEDas, s\xE1b y dom"],["2,590 pesos","$2,590"]],[["Backstage, 3 or 2 days","Backstage, 3 o 2 d\xEDas"],["6,490 or 5,790 pesos","$6,490 o $5,790"]],[["3 days and Camp \xD3nix","3 d\xEDas y Camp \xD3nix"],["4,590 pesos","$4,590"]],[["3 days and Camp Zafiro","3 d\xEDas y Camp Zafiro"],["5,590 pesos","$5,590"]]]},{p:["You can enter and leave once a day. With a tent or a bed inside, once for the whole stay. The general ticket goes up in stages.","Puedes entrar y salir una vez al d\xEDa. Con camping u hospedaje, una vez en toda la estancia. El boleto general sube por etapas."]}]},{more:["Where to sleep","D\xF3nde dormir"],in:[{p:["You also need a festival ticket. \xD3nix and Zafiro are sold with one, for a little less.","Tambi\xE9n necesitas el boleto del festival. \xD3nix y Zafiro se venden junto con \xE9l, por un poco menos."]},{dl:[[["Camp Zafiro"],["2,490 pesos a person, with your own tent. In the middle of the park, with showers and a pool.","$2,490 por persona, con tu propia casa de campa\xF1a. En el centro del parque, con regaderas y alberca."]],[["Camp \xD3nix"],["1,490 pesos a person, then 1,690 when the first batch sells out, with your own tent. Next door in Santa Isabel, with its own pools and spring.","$1,490 por persona, y $1,690 al agotarse la primera etapa, con tu propia casa de campa\xF1a. Al lado, en Santa Isabel, con albercas y manantial propios."]],[["Team Camp"],["1,990 pesos a person for groups of 10 to 25, with your own tents, a lounge and a campfire.","$1,990 por persona para grupos de 10 a 25, con sus propias casas de campa\xF1a, sala y fogata."]],[["Amatista"],["Furnished tents. 19,900 pesos for 2 people, 29,900 for 4, for the whole stay.","Tiendas de campa\xF1a amuebladas. $19,900 para 2 personas, $29,900 para 4, toda la estancia."]],[["Nehir\xE1"],["The park\u2019s glamping. Sold out in October.","El glamping del parque. Se agot\xF3 en octubre."]],[["Hacienda Cocoyoc"],["Hotel 29 km away. From 9,990 pesos a room for 2 people and 2 nights, with a shuttle every 30 minutes. The festival\u2019s terms let hotel guests in and out only once, so ask before you book.","Hotel a 29 km. Desde $9,990 el cuarto para 2 personas y 2 noches, con transporte cada 30 minutos. Los t\xE9rminos del festival solo permiten una entrada y una salida a quien duerme en el hotel, as\xED que pregunta antes de reservar."]]]}]},{more:["Getting there","C\xF3mo llegar"],in:[{dl:[[["Festival bus","Autob\xFAs del festival"],["990 pesos return, from Mariano Escobedo 726 in Mexico City. Friday 13:00 to 16:00, Saturday 10:00 to 12:00. Back on Sunday at 1:00, 3:30, 6:00, 14:00 and 22:00, and Monday at 1:00 and 10:00. The terms say the pick-up point will be announced, so check it before you go.","$990 redondo, desde Mariano Escobedo 726 en la Ciudad de M\xE9xico. Viernes de 13:00 a 16:00, s\xE1bado de 10:00 a 12:00. Regreso el domingo a la 1:00, 3:30, 6:00, 14:00 y 22:00, y el lunes a la 1:00 y 10:00. Los t\xE9rminos dicen que el punto de salida se anunciar\xE1, as\xED que conf\xEDrmalo antes de ir."]],[["Car","Auto"],["Parking is 500 pesos a day, or 700 for the whole stay with a camping or glamping ticket. A car that leaves cannot come back on the same pass.","Estacionamiento a $500 por d\xEDa, o $700 toda la estancia con boleto de camping o glamping. Si el auto sale, no puede volver a entrar con el mismo pase."]]]}]},{more:["What to bring","Qu\xE9 llevar"],in:[{ul:[["Official ID and your tickets saved on the phone","Identificaci\xF3n oficial y los boletos guardados en el tel\xE9fono"],["An empty bottle that is not glass, for the free drinking water","Una botella vac\xEDa que no sea de vidrio, para el agua potable gratis"],["Swimsuit, quick-dry towel, eco-friendly sunscreen and repellent","Traje de ba\xF1o, toalla de secado r\xE1pido, bloqueador y repelente ecol\xF3gicos"],["Something warm. Days are hot and the early morning is very cold","Algo abrigador. De d\xEDa hace calor y la madrugada es muy fr\xEDa"],["Some cash. There is one cash machine","Algo de efectivo. Hay un solo cajero"],["The prescription for any medicine","La receta de tus medicinas"]]},{p:["Not allowed: food and drink, glass, aerosols, chairs, pets, drones, semi-professional cameras, glitter, flames or weapons. Tents only with a camping ticket.","No se permite: comida ni bebida, vidrio, aerosoles, sillas, mascotas, drones, c\xE1maras semiprofesionales, diamantina, fuego ni armas. Casas de campa\xF1a solo con boleto de camping."]}]},{more:["River and safety","R\xEDo y seguridad"],in:[{ul:[["The water is for experienced swimmers only. Stay out of the river from 18:00 to 8:30. Do not swim after alcohol or drugs.","El agua es solo para nadadores con experiencia. No se entra al r\xEDo de 18:00 a 8:30. No nades si tomaste alcohol o drogas."],["Do what the lifeguards say. Medical posts and ambulances work day and night.","Sigue las indicaciones de los guardavidas. Los puestos m\xE9dicos y las ambulancias trabajan d\xEDa y noche."],["Report harassment to any guard, staff member or information point.","Si hay acoso, avisa a cualquier guardia, persona del equipo o punto de informaci\xF3n."],["Most of the ground is flat. You can come in with a wheelchair or crutches.","Casi todo el terreno es plano. Se puede entrar con silla de ruedas y muletas."]]}]},{src:["From bahidora.com, November and December 2026. Prices are from the magazine Yaconic, 22 December. Check them before you pay.","De bahidora.com, noviembre y diciembre de 2026. Los precios son de la revista Yaconic, 22 de diciembre. Conf\xEDrmalos antes de pagar."]}],uu=[{p:["Dinner, bonfires and a DJ in a garden of the park. The theme this year is Alice in Wonderland. Only for people who sleep in the park that night.","Cena, fogatas y DJ en un jard\xEDn del parque. El tema de este a\xF1o es Alicia en el Pa\xEDs de las Maravillas. Solo para hu\xE9spedes de esa noche."]},{dl:[[["Price","Precio"],["2,300 pesos, or 1,999 under 1.25 m tall. The bed and the park entry are separate. Under 90 cm free, without a meal.","$2,300, o $1,999 si mides menos de 1.25 m. El hospedaje y la entrada al parque se pagan aparte. Menos de 90 cm gratis, sin cena."]],[["19:30"],["Welcome and tables. Tables seat 10 to 12 and are shared.","Bienvenida y mesas. Las mesas son compartidas, de 10 a 12 personas."]],[["20:00"],["Buffet dinner until 22:00.","Cena buffet hasta las 22:00."]],[["22:00"],["Bonfires until 2:00.","Fogatas hasta las 2:00."]],[["23:00"],["Quema del A\xF1o Viejo, the burning of the old year.","Quema del A\xF1o Viejo."]],[["00:00"],["Toast, then the DJ until 2:00.","Brindis y DJ hasta las 2:00."]]]},{p:["Dress is formal with a touch of fantasy. No corkage fee for wine you bring. Soft drinks from outside are not allowed, and the park bans glass, so ask how to bring the bottles. Dinner is outdoors, so bring something warm. Write to ventas@lasestacas.com early about allergies, children\u2019s meals or sitting together.","Vestimenta formal con un toque de fantas\xEDa. Descorche sin costo. No se permiten bebidas sin alcohol de fuera y el parque proh\xEDbe el vidrio, as\xED que pregunta c\xF3mo llevar las botellas. La cena es al aire libre, trae algo abrigador. Escribe con tiempo a ventas@lasestacas.com por alergias, men\xFA infantil o para sentarse juntos."]},{src:["From lasestacas.com, 28 December 2026. The park does not say which garden.","De lasestacas.com, 28 de diciembre de 2026. El parque no dice en cu\xE1l jard\xEDn."]}],du=[{p:["Swim in the river, ride the park road, run on the grass.","Nado en el r\xEDo, bicicleta en la carretera del parque y carrera en el pasto."]},{dl:[[["Sat 23 Jan","S\xE1b 23 ene"],["Super sprint, sprint, sprint relays and the first half of the duo. First start 7:30.","S\xFAper sprint, sprint, relevos sprint y la primera mitad del d\xFAo. Primera salida 7:30."]],[["Sun 24 Jan","Dom 24 ene"],["Olympic, relays, the second half of the duo and the duathlon. First start 7:30.","Ol\xEDmpico, relevos, la segunda mitad del d\xFAo y el duatl\xF3n. Primera salida 7:30."]],[["Swim","Nado"],["Super sprint 345 m, down from Poza Chica. Sprint 750 m, down from the Borboll\xF3n. Olympic 1.4 km: from Poza Chica up to the Borboll\xF3n, down past the south footbridge, around the buoys and back up. Everyone gets out beside the football pitch.","S\xFAper sprint 345 m, r\xEDo abajo desde Poza Chica. Sprint 750 m, r\xEDo abajo desde el Borboll\xF3n. Ol\xEDmpico 1.4 km: de Poza Chica sube al Borboll\xF3n, baja hasta pasar el puente sur, da vuelta en las boyas y regresa r\xEDo arriba. Todos salen junto a la cancha de f\xFAtbol."]],[["Bringing your bike in","Ingreso de bicicletas"],["Saturday races: Friday 18:00 to 20:00, or Saturday 5:45 to 7:15. Olympic and duathlon: Saturday 18:00 to 20:00, or Sunday 5:45 to 7:15.","Carreras del s\xE1bado: viernes de 18:00 a 20:00 o s\xE1bado de 5:45 a 7:15. Ol\xEDmpico y duatl\xF3n: s\xE1bado de 18:00 a 20:00 o domingo de 5:45 a 7:15."]],[["Race kit","Kit"],["In Mexico City, at Deportes Mart\xED Eureka, 13:00 to 19:00. The site gives two dates, Wed 20 Jan and Thu 21 Jan, so ask first.","En la Ciudad de M\xE9xico, en Deportes Mart\xED Eureka, de 13:00 a 19:00. El sitio da dos fechas, mi\xE9 20 ene y jue 21 ene, as\xED que pregunta antes."]],[["Body marking","Marcaje"],["5:30 to 7:00, beside the ticket office. You need it before you go in.","De 5:30 a 7:00, junto a la taquilla. Es obligatorio antes de entrar."]],[["Road","Carretera"],["The road past the gate closes at 6:30. After that, come in through Ticum\xE1n.","La carretera frente a la entrada cierra a las 6:30. Despu\xE9s se llega solo por Ticum\xE1n."]]]},{go:["borbollon","chica","futbol"]},{links:[["https://www.triestacas.mx/copia-de-rutas-2",["Official routes","Rutas oficiales"]]]},{src:["From triestacas.mx, December 2026. Spots were read off the 2027 course maps and can be 10 to 30 m off.","De triestacas.mx, diciembre de 2026. Los lugares se leyeron de los planos de 2027 y pueden variar de 10 a 30 m."]}],Cs=["Hours and price are not out yet.","A\xFAn no hay horario ni precio."],fu=(i,e)=>[{p:["A swim in the river after dark, with a light stick on each swimmer. "+i,"Nado en el r\xEDo de noche, con una barra luminosa para cada quien. "+e]},{p:["In September 2026 it was 1, 2 or 4 km with the current. It started at 18:30, cost 1,110 to 1,330 pesos and included a night of camping and a bonfire.","En septiembre de 2026 fue de 1, 2 o 4 km a favor de la corriente. Empez\xF3 a las 18:30, cost\xF3 de $1,110 a $1,330 e incluy\xF3 una noche de camping y fogata."]},{p:["There is no moon that evening. Hours and price are not out yet.","Esa noche no hay luna. A\xFAn no hay horario ni precio."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],pu=fu("Distances: 1, 2 and 4 km.","Distancias: 1, 2 y 4 km."),mu=fu("The park\u2019s list says 1 km and 750 m in the title and 1, 2 or 4 km in the text, so ask before you sign up.","La lista del parque dice 1 km y 750 m en el t\xEDtulo, y 1, 2 o 4 km en el texto. Pregunta antes de inscribirte."),gu=[{p:["Three days of open water training for 18 swimmers, with and against the current, and a swim to the Borboll\xF3n. Run by the swim school Stop Excuses.","Tres d\xEDas de entrenamiento en aguas abiertas para 18 personas, a favor y contra la corriente, y un nado al Borboll\xF3n. Lo organiza la escuela Stop Excuses."]},{dl:[[["Price","Precio"],["1,700 pesos. Travel, food and your bed in the park are separate.","$1,700. El transporte, la comida y el hospedaje en el parque se pagan aparte."]],[["Bed","Hospedaje"],["You have to sleep in the park, because sessions start before it opens. The bed or tent price covers park entry.","Es obligatorio dormir en el parque, porque las sesiones empiezan antes de que abra. El hospedaje ya incluye la entrada."]],[["Level","Nivel"],["For people who swim crawl and breaststroke and can do 500 m to 1 km in a pool without stopping.","Para quien nada crol y pecho y puede hacer de 500 m a 1 km seguidos en alberca."]]]},{src:["From stopexcuses.com.mx, December 2026. The page gives the dates without a year. The weekdays fit 2027, so confirm before you pay.","De stopexcuses.com.mx, diciembre de 2026. La p\xE1gina da las fechas sin a\xF1o. Los d\xEDas de la semana coinciden con 2027, as\xED que confirma antes de pagar."]}],Wl=[{p:["1 km against the current, or 750 m with it. "+Cs[0]+" In 2026 the gate opened at 6:00, the first start was at 8:00 and it cost 915 to 1,070 pesos.","1 km contra la corriente o 750 m a favor. "+Cs[1]+" En 2026 la entrada abri\xF3 a las 6:00, la primera salida fue a las 8:00 y cost\xF3 de $915 a $1,070."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],vu=[{p:["3 or 5 km in the river, alone or as a relay, like the race in January. "+Cs[0]+" In 2026 the gate opened at 6:00, the first start was at 8:00 and it cost 915 to 1,070 pesos.","3 o 5 km en el r\xEDo, individual o por relevos, como la carrera de enero. "+Cs[1]+" En 2026 la entrada abri\xF3 a las 6:00, la primera salida fue a las 8:00 y cost\xF3 de $915 a $1,070."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],ql=[{p:["Swim 1 km in the river, then run 5 km. Alone or as a relay. "+Cs[0]+" In November 2026 the gate opened at 6:00 and the first start was at 8:00.","Nado de 1 km en el r\xEDo y carrera de 5 km. Individual o por relevos. "+Cs[1]+" En noviembre de 2026 la entrada abri\xF3 a las 6:00 y la primera salida fue a las 8:00."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],xu=[{more:["Massage and temazcal","Masaje y temazcal"],in:[{dl:[[["Massage","Masaje"],["990 pesos for 30 minutes","$990 por 30 minutos"]],[["Temazcal","Temazcal"],["990 pesos for about 50 minutes, in groups of 5 to 18","$990 por unos 50 minutos, en grupos de 5 a 18"]]]},{p:["Book both ahead. The hour is on your QR ticket. Where the tents will be is not out yet.","Se reservan antes. La hora viene en tu boleto QR. A\xFAn no se publica d\xF3nde estar\xE1n."]}]},{more:["Weather and light","Clima y luz"],in:[{p:["Days reach 32 to 34\xA0\xB0C and nights drop to about 12\xA0\xB0C. Since 2013 it has rained only at the 2024 festival. The sun goes behind the hills at about 18:10 and sets at 18:36. A half moon sets around midnight on Friday and at 1:00 on Sunday morning.","De d\xEDa hace de 32 a 34\xA0\xB0C y de noche baja a unos 12\xA0\xB0C. Desde 2013, solo llovi\xF3 en el festival de 2024. El sol se esconde tras los cerros cerca de las 18:10 y se pone a las 18:36. La media luna se mete el viernes cerca de medianoche y la madrugada del domingo a la 1:00."]}]},{more:["Past years","A\xF1os anteriores"],in:[{dl:[[["2026"],"Four Tet, Kings of Convenience, Paloma Morphy, BB Trickz"],[["2025"],"Jeff Mills, Ca7riel y Paco Amoroso, Kaytranada, Floating Points"],[["2024"],"Africa Express con Damon Albarn, Bonobo, Fatoumata Diawara, Flying Lotus"],[["2023"],"Little Dragon, Kokoroko, Hiatus Kaiyote"],[["2022"],"James Blake, Kings of Convenience, Koffee, Moodymann"],[["2020"],"Erykah Badu, Sister Nancy, Masters At Work"],[["2019"],"Blood Orange, Roosevelt, Honey Dijon"],[["2018"],"Kamasi Washington, Ariel Pink, Mount Kimbie"],[["2017"],"Mac Miller, Kali Uchis, Mad Professor"],[["2016"],"BadBadNotGood, Rhye, The Internet"],[["2015"],"De La Soul, Modeselektor"],[["2014"],"Kaytranada, Tokimonsta, Bomba Est\xE9reo"],[["2013"],"CocoRosie, Gold Panda"]]}]}],yu=[{h:["The name","El nombre"]},{p:["Estacas are stakes. People drove them into the river bank to raise the water and send it to the fields.","Las estacas se clavaban en la orilla del r\xEDo para subir el agua y llevarla a los campos."]},{h:["1941"]},{p:["This was the orchard of the hacienda of Temilpa. Julio Calder\xF3n Fuentes bought it around 1940 and opened it to bathers in 1941. His family still runs it, now in the fourth generation.","Aqu\xED estaba la huerta de la hacienda de Temilpa. Julio Calder\xF3n Fuentes la compr\xF3 cerca de 1940 y la abri\xF3 a los ba\xF1istas en 1941. Su familia la maneja todav\xEDa, ya en la cuarta generaci\xF3n."]},{h:["Tarzan at Poza Azul","Tarz\xE1n en Poza Azul"]},{p:["The NBC series Tarzan filmed here between 1966 and 1968. In one episode, shown on 12 January 1968, Diana Ross and The Supremes play three nuns. The series Sheena, Queen of the Jungle had filmed here ten years before.","La serie Tarz\xE1n de la NBC film\xF3 aqu\xED entre 1966 y 1968. En un episodio del 12 de enero de 1968, Diana Ross y The Supremes hacen de tres monjas. Diez a\xF1os antes se film\xF3 aqu\xED la serie Sheena, reina de la selva."]},{go:["pozaazul"]},{h:["An Olympic champion","Un campe\xF3n ol\xEDmpico"]},{p:["Felipe \u201CEl Tibio\u201D Mu\xF1oz trained in this river before he won gold in Mexico City in 1968, according to El Universal.","Felipe \u201CEl Tibio\u201D Mu\xF1oz entren\xF3 en este r\xEDo antes de ganar el oro en M\xE9xico 1968, seg\xFAn El Universal."]},{h:["Swimming up the river","Nadar contra la corriente"]},{p:["The Marat\xF3n Contracorriente has crossed the park each February for more than 20 years. Swimmers climb about 1 km to the Borboll\xF3n. The record reported in 2018 was 9 minutes 8 seconds.","El Marat\xF3n Contracorriente cruza el parque cada febrero desde hace m\xE1s de 20 a\xF1os. Se sube cerca de 1 km hasta el Borboll\xF3n. El r\xE9cord que se public\xF3 en 2018 fue de 9 minutos 8 segundos."]},{go:["borbollon"]},{h:["Protected since 1998","Protegida desde 1998"]},{p:["The state made the hills and springs a nature reserve of 652 hectares. The park is 24 of them.","El estado declar\xF3 reserva natural 652 hect\xE1reas de cerros y manantiales. El parque ocupa 24."]},{src:["From M\xE9xico Desconocido, El Financiero, Diario de Morelos, El Universal and the state decree.","De M\xE9xico Desconocido, El Financiero, Diario de Morelos, El Universal y el decreto estatal."]}];var bt=(i,e,t,n,s,a={})=>({id:i,c:"event",x:e,z:t,en:{n:n[0],t:s?s[0]:""},es:{n:n[1]||n[0],t:s?s[1]:""},a:1,p:3,d:70,...a}),Gg=[[-16,136],[-6,166],[20,196],[60,206],[84,196],[84,169],[102,152],[90,96],[80,74],[30,74],[16,80],[-4,102]],Hg=[[20,262],[4,256],[8,274],[41,281],[78,324],[104,300],[112,262],[86,232],[46,244]],Wg=[[84,338],[72,384],[68,414],[98,411],[110,418],[236,379],[222,330],[150,340],[112,322]],qg=[[-212,60],[-192,84],[-164,84],[-78,-6],[-72,-22],[-96,-60],[-112,-55],[-154,-54],[-194,-44],[-202,-44],[-210,-20],[-201,48]],Xg=[[-168,-232],[-112,-222],[-98,-224],[-96,-238],[-120,-288],[-126,-300],[-160,-292]],Yg=[[-164,-372],[-162,-452],[-184,-452],[-200,-452],[-206,-430],[-214,-420],[-208,-409],[-214,-392],[-206,-372]],_u={stages:[{id:"sonorama",x:-441,z:305,w:20,d:11,h:9,r:-139,big:1,hue:0,foh:26},{id:"cubo",x:-303,z:337,w:12,d:10,h:7,r:180,kind:"cube",hue:3},{id:"estacion",x:-197,z:188,w:10,d:6,h:4.2,r:-156,hue:2},{id:"madriguera",x:-345,z:102,w:11,d:8,h:5,r:-37,kind:"den",hue:4},{id:"paradisio",x:-93,z:162,w:6,d:4,h:3,r:-90,hue:1},{id:"medula",x:34,z:315,w:7,d:5,h:3.2,r:120,hue:3}],camps:[{id:"zafiro",p:Gg,r:-15,gap:5.4,max:260},{id:"zafiro2",p:Hg,r:-20,gap:5.4,max:170},{id:"campa",p:Wg,r:-16,gap:5.4,max:330},{id:"amatista",p:qg,r:4,gap:8.4,max:130,bell:1},{id:"teamcamp",p:Xg,r:14,gap:5.6,max:70},{id:"onix",p:Yg,r:4,gap:5.4,max:120}],cars:[{id:"autos",p:[[-388,-22],[-380,44],[-330,48],[-236,38],[-232,8],[-238,-40],[-310,-34]],r:-6,max:560},{id:"autos2",p:[[-392,-108],[-347,-108],[-347,-58],[-386,-52]],r:-6,max:90},{id:"autos3",p:[[-329,-108],[-244,-108],[-262,-78],[-329,-58]],r:-6,max:130}],gates:[{x:-139,z:-146,r:20,w:8,hue:0},{x:-268,z:-274,r:38,w:8,hue:2}],fires:[{x:-421,z:249},{x:-317,z:297},{x:-184,z:122},{x:-107,z:-22},{x:-175,z:-275}],stalls:[{x:-440,z:222,r:0,n:6,hue:1},{x:-303,z:266,r:0,n:5,hue:3},{x:-150,z:176,r:80,n:7,hue:2},{x:-104,z:122,r:60,n:3,hue:0},{x:-196,z:-38,r:0,n:4,hue:4},{x:-146,z:88,r:70,n:5,hue:3},{x:4,z:10,r:30,n:3,hue:1},{x:-279,z:296,r:90,n:2,hue:4},{x:-358,z:68,r:10,n:2,hue:2}],cabins:[{x:-410,z:216,r:0,n:9},{x:-384,z:350,r:180,n:9},{x:-336,z:300,r:90,n:8},{x:-372,z:70,r:0,n:4},{x:-213,z:94,r:90,n:9},{x:-146,z:243,r:60,n:5},{x:-158,z:-54,r:0,n:8},{x:-107,z:-58,r:0,n:4},{x:209,z:330,r:-75,n:8},{x:-190,z:-392,r:90,n:6},{x:-204,z:-250,r:0,n:5}],aid:[{x:-426,z:228,r:0},{x:-292,z:252,r:0},{x:-206,z:58,r:90},{x:-154,z:124,r:80},{x:96,z:203,r:0},{x:87,z:-41,r:-60},{x:-145,z:-344,r:0}],paths:[{w:4,p:[[-139,-140],[-122,-112],[-104,-86],[-90,-50],[-76,-14],[-92,16],[-122,52],[-146,82],[-158,122],[-164,164],[-168,196]]},{w:5,p:[[-160,128],[-196,112],[-240,94],[-290,92],[-336,92]]},{w:5,p:[[-338,112],[-346,140],[-346,196],[-330,238],[-312,272]]},{w:5,p:[[-346,200],[-378,222],[-404,250],[-414,276]]}],keep:[[-420,270,44],[-303,300,34],[-185,160,30]]},ei=(i,e,t,n,s)=>n.map(([a,r,o,l],h)=>bt(i+(h+1),a,r,[`${e[0]}, ${o}`,`${e[1]}, ${l||o}`],t,s)),bu=[bt("sonorama",-441,305,["Sonorama"],["The main stage, for the big bands. On Saturday 13 February 2027: Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL and Fuensanta.","El escenario principal, para los nombres m\xE1s conocidos. El s\xE1bado 13 de febrero de 2027: Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL y Fuensanta."],{p:12,d:110}),bt("cubo",-303,337,["El Cubo"],["The open-air club, for house and techno. On Saturday 13 February 2027: Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S and Paurro.","El club al aire libre, para house y techno. El s\xE1bado 13 de febrero de 2027: Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S y Paurro."],{p:11,d:90}),bt("estacion",-197,188,["La Estaci\xF3n"],["Cumbia, pop, neoperreo and Afro-Caribbean rhythms. On Saturday 13 February 2027: BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math and Orestes G\xF3mez.","Cumbia, pop, neoperreo y ritmos afrocaribe\xF1os. El s\xE1bado 13 de febrero de 2027: BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math y Orestes G\xF3mez."],{p:11,d:85}),bt("paradisio",-93,162,["Paradisio"],["Vinyl only, in the trees, by day.","Solo vinilo, entre los \xE1rboles, de d\xEDa."],{p:10,d:60}),bt("madriguera",-345,102,["La Madriguera"],["A small stage that ran until 4:00 in 2026. It is not on the 2027 list of stages.","Un escenario chico que sigui\xF3 hasta las 4:00 en 2026. No est\xE1 en la lista de escenarios de 2027."],{p:7,d:70}),bt("silent",-321,104,["Silent party"],["Dancing with headphones, in 2026.","Baile con aud\xEDfonos, en 2026."],{p:4,d:60}),bt("medula",34,315,["M\xE9dula"],["Short films, performance, life drawing and workshops beside the river. In 2026 it ran from 14:00, Saturday until 1:00 and Sunday until 22:00.","Cortometrajes, performance, dibujo de modelo y talleres junto al r\xEDo. En 2026 abri\xF3 desde las 14:00, el s\xE1bado hasta la 1:00 y el domingo hasta las 22:00."],{p:6,d:60}),bt("islab",-43,326,["Isla B"],["In 2026, on Saturday and Sunday: meditation at 8:00, breathwork at 9:00, yoga at 10:15, then dance, drums and a concert until 18:00.","En 2026, s\xE1bado y domingo: meditaci\xF3n a las 8:00, respiraci\xF3n a las 9:00, yoga a las 10:15, y luego danza, tambores y un concierto hasta las 18:00."],{p:7,d:60}),bt("spahidora",-37,-74,["Spahidor\xE1"],["Massage. In 2027, 30 minutes cost 990 pesos and you book ahead.","Masajes. En 2027, 30 minutos cuestan $990 y se reservan antes."],{p:6,d:55}),bt("recreo",5,8,["El Recreo"],["A food court under the trees, with juggling, magic and tarot in 2026.","Comedor bajo los \xE1rboles, con malabares, magia y tarot en 2026."],{p:5,d:55}),bt("fmercadito",-146,88,["Festival market","Mercadito del festival"],["Clothes, jewellery and hair. In 2027: Friday 18:00 to 22:00, Saturday 11:00 to 22:00, Sunday 11:00 to 17:00.","Ropa, joyer\xEDa y peinados. En 2027: viernes de 18:00 a 22:00, s\xE1bado de 11:00 a 22:00, domingo de 11:00 a 17:00."],{p:5,d:60}),bt("fcomedor",-156,178,["Comedor"],["Food stalls and long tables by the river.","Puestos de comida y mesas largas junto al r\xEDo."],{p:6,d:65}),bt("zafiro",55,203,["Camp Zafiro"],["Your own tent on the central lawn, with showers, toilets and a pool close by. 2,490 pesos a person in 2027.","Tu propia casa de campa\xF1a en el jard\xEDn central, con regaderas, ba\xF1os y alberca cerca. $2,490 por persona en 2027."],{p:9,d:130}),bt("campa",150,372,["Camp A"],["Tents in 2026. The 2027 list of camps does not name it.","Casas de campa\xF1a en 2026. No aparece en la lista de campamentos de 2027."],{p:6,d:120}),bt("nehira",192,283,["Nehir\xE1"],["The park\u2019s glamping tents. Sold out for 2027.","El glamping del parque. Agotado para 2027."],{p:7,d:90}),bt("amatista",-140,-4,["Amatista"],["Furnished tents on the football pitch, with a campfire. 19,900 pesos for 2 people or 29,900 for 4, for all of 2027.","Tiendas de campa\xF1a amuebladas en la cancha de f\xFAtbol, con fogata. $19,900 para 2 personas o $29,900 para 4, todo el festival de 2027."],{p:8,d:120}),bt("teamcamp",-130,-256,["Team Camp"],["For groups of 10 to 25, with 8 m\xB2 a person. 1,990 pesos each in 2027, with your own tents.","Para grupos de 10 a 25, con 8 m\xB2 por persona. $1,990 cada quien en 2027, con sus propias casas de campa\xF1a."],{p:7,d:90}),bt("onix",-186,-412,["Camp \xD3nix"],["Your own tent next door in Santa Isabel, with its pools and spring. 1,490 or 1,690 pesos a person in 2027.","Tu propia casa de campa\xF1a, al lado, en Santa Isabel, con sus albercas y su manantial. $1,490 o $1,690 por persona en 2027."],{p:7,d:110}),bt("entrada",-139,-146,["Festival entrance","Acceso al festival"],["Everyone is searched here. Have your ID and ticket ready.","Aqu\xED revisan a todas las personas. Ten a la mano tu identificaci\xF3n y tu boleto."],{p:9,d:70}),bt("autos",-267,-270,["Car entrance","Acceso de autos"],["Cars turn in from the road here.","Los autos entran aqu\xED desde la carretera."],{p:7,d:80}),bt("fparking",-280,-14,["Festival parking","Estacionamiento del festival"],["500 pesos a day in 2027, or 700 for the whole stay with a tent or a bed inside.","$500 por d\xEDa en 2027, o $700 toda la estancia con camping u hospedaje."],{p:7,d:170,sg:"P"}),bt("finfo",-69,-12,["Information","Informaci\xF3n"],["Ask here, or report harassment. Any guard can help too.","Pregunta aqu\xED o avisa si hay acoso. Tambi\xE9n ayuda cualquier guardia."],{p:5,d:55,sg:"i"}),bt("nido",-130,84,["Nido"],["A safe, quiet place for anyone going through an emotional crisis. Its spot in 2026 was beside the market.","Un espacio seguro y tranquilo para quien pasa por una crisis emocional. En 2026 estuvo junto al mercadito."],{p:3,d:50}),bt("oasis",64,32,["Restaurante Oasis"],["The festival\u2019s restaurant in 2026, at the park\u2019s Los Amates.","El restaurante del festival en 2026, en Los Amates del parque."],{p:4,d:55}),...ei("flounge",["Oasis Banamex","Oasis Banamex"],["A sponsor\u2019s lounge in 2026.","\xC1rea de descanso de un patrocinador en 2026."],[[-404,304,"Sonorama"],[-343,345,"El Cubo"],[-277,209,"Quinta pool","alberca de la Quinta"]],{p:2,d:50}),bt("flockers",-55,-29,["Lockers"],["Few places. Bring a padlock for your tent.","Hay pocos. Trae candado para tu casa de campa\xF1a."],{p:4,d:50}),bt("tienda26",169,355,["Camp shop","Tienda del campamento"],["Sold camping basics in 2026.","Vend\xEDa lo b\xE1sico para acampar en 2026."],{p:3}),...ei("faid",["First aid","Atenci\xF3n m\xE9dica"],["A medical post in 2026. The 2027 places are not out yet. If someone needs help, tell the nearest guard or staff member.","Un puesto m\xE9dico en 2026. A\xFAn no se publican los lugares de 2027. Si alguien necesita ayuda, avisa al guardia o a la persona del equipo m\xE1s cercana."],[[-426,228,"Sonorama"],[-292,252,"El Cubo"],[-206,58,"parking","estacionamiento"],[-154,124,"Comedor"],[96,203,"Zafiro"],[87,-41,"restaurant","restaurante"],[-145,-344,"Santa Isabel"]],{p:6,d:55,sg:"+",nr:1}),...ei("fagua",["Drinking water","Agua potable"],["Free. Bring an empty bottle that is not glass.","Gratis. Trae una botella vac\xEDa que no sea de vidrio."],[[-316,195,"El Cubo"],[-58,145,"pools","albercas"],[76,202,"Zafiro"],[64,-5,"restaurant","restaurante"]],{p:5,d:50,sg:"~"}),...ei("fwc",["Toilets","Ba\xF1os"],null,[[-410,216,"Sonorama"],[-384,350,"wetland","humedal"],[-336,300,"El Cubo"],[-372,70,"La Madriguera"],[-213,94,"parking","estacionamiento"],[-146,243,"south footbridge","puente sur"],[86,130,"Zafiro"],[-158,-52,"Amatista"]],{p:3,d:50,sg:"WC"}),...ei("fdu",["Toilets and showers","Ba\xF1os y regaderas"],null,[[109,226,"Zafiro"],[209,332,"Camp A"],[104,14,"restaurant","restaurante"],[-107,-58,"Amatista"],[-189,-395,"\xD3nix"],[-206,-256,"Team Camp"]],{p:4,d:50,sg:"WC"}),...ei("fcom",["Food","Comida"],["Food stalls, with vegetarian dishes.","Puestos de comida, con opciones vegetarianas."],[[-448,222,"Sonorama"],[-306,264,"El Cubo"],[-105,122,"lake","lago"],[-206,-38,"Amatista"],[-177,-334,"Santa Isabel"]],{p:4,d:55}),...ei("ftop",["Top up","Recarga"],["Load money on the festival wristband. Visa, Mastercard and Amex.","Carga dinero en la pulsera del festival. Visa, Mastercard y Amex."],[[-172,234,"La Estaci\xF3n"],[-191,-42,"Amatista"],[-83,4,"entrance path","camino de entrada"]],{p:3,d:50,sg:"$"}),...ei("fbar",["Bar","Barra"],null,[[-279,296,"El Cubo"],[-358,68,"La Madriguera"],[-286,176,"Quinta pool","alberca de la Quinta"],[-236,183,"La Estaci\xF3n"],[-28,128,"pools","albercas"],[57,-102,"Asoleadero"],[-175,-47,"Amatista"],[-161,-339,"Santa Isabel"]],{p:2,d:50}),...ei("ffire",["Campfire","Fogata"],null,[[-421,249,"Sonorama"],[-317,297,"El Cubo"],[-184,122,"La Estaci\xF3n"],[-107,-22,"Amatista"],[-175,-275,"Team Camp"]],{p:3,d:45}),...[[-379,108,"Celestial Brizuela"],[-97,257,"Submarina MX"],[-362,137,"SSPHS"],[-223,131,"Pablo Zeta"],[-301,186,"M\xE1scaras de Alambre"],[-355,183,"M\xE1scaras de Alambre"],[19,320,"Mar\xEDa Antonieta de la Rosa"],[-263,95,"Manolo Garibay"]].map(([i,e,t],n)=>bt("arte"+(n+1),i,e,[`Art ${n+1}`,`Arte ${n+1}`],[`In 2026, a piece by ${t}. The 2027 artists are not out yet.`,`En 2026, una pieza de ${t}. A\xFAn no se anuncian los artistas de 2027.`],{p:2,d:45}))],Mu=[-205,85,960,{az:.12,el:.86,y:2}],Su=[-170,-10,1750,{az:.12,el:.98,y:2}];var wu=[{h:["Electricity","Electricidad"]},{p:["One overhead line crosses the park from the road to Bonifacio Garc\xEDa. In 2019 the park said solar panels make 10 percent of its power. We do not know where they are.","Un tendido el\xE9ctrico cruza el parque desde la carretera hacia Bonifacio Garc\xEDa. En 2019 el parque dijo que los paneles solares producen 10 por ciento de su luz. No sabemos d\xF3nde est\xE1n."]},{go:["luz"]},{h:["River and canals","R\xEDo y canales"]},{p:["The river gives about 6,700 litres a second, measured here since 1968. A canal at the foot of the hill takes spring water to the fields. Farther south, Las Compuertas splits the river between the R\xEDo Yautepec and a larger canal.","El r\xEDo da unos 6,700 litros por segundo, medidos aqu\xED desde 1968. Un canal al pie del cerro lleva agua del manantial a los campos. M\xE1s al sur, Las Compuertas reparte el r\xEDo entre el R\xEDo Yautepec y un canal m\xE1s grande."]},{go:["canal","aforo","compuertas"]},{h:["Drinking water","Agua para beber"]},{p:["The park put in drinking fountains in 2021. We do not know where the tap water comes from.","El parque puso bebederos en 2021. No sabemos de d\xF3nde viene el agua de la llave."]},{h:["Wastewater","Aguas residuales"]},{p:["The park treats its own wastewater, according to a 2025 article about Bahidor\xE1. We do not know where the plant is or how big it is.","El parque trata sus propias aguas residuales, seg\xFAn un art\xEDculo de 2025 sobre Bahidor\xE1. No sabemos d\xF3nde est\xE1 la planta ni de qu\xE9 tama\xF1o es."]},{h:["Rubbish","Basura"]},{p:["Foam has been banned since 2019. Rubbish is sorted, and garden waste becomes compost at the nursery.","El unicel est\xE1 prohibido desde 2019. La basura se separa y los restos del jard\xEDn se vuelven composta en el vivero."]},{h:["Phone and wifi","Tel\xE9fono y wifi"]},{p:["Guests say the signal comes and goes, and that wifi works near the restaurant. Save your tickets on the phone before you arrive.","Los visitantes dicen que la se\xF1al va y viene, y que el wifi funciona cerca del restaurante. Guarda tus boletos en el tel\xE9fono antes de llegar."]},{src:["From INEGI, CONAGUA, the park\u2019s blog and Bluewire. The power line and the far end of the field ditch can be 25 m off, and the canals 8 m.","De INEGI, CONAGUA, el blog del parque y Bluewire. La l\xEDnea el\xE9ctrica y el tramo final de la zanja pueden tener 25 m de error, y los canales 8 m."]}];var Tu=[{id:"espacios",name:["Halls and gardens","Salones y jardines"],sub:["Sizes, rents and what each one suits","Tama\xF1os, rentas y para qu\xE9 sirve cada uno"],body:[{p:["These rents are from the wedding site bodas.com.mx, which does not date them. They are the same for 50 guests or 400. The site also says banquets for 100 to 600 people and one event a day. Ask the park for its price in writing.","Estas rentas son del sitio bodas.com.mx, que no les pone fecha. Son iguales para 50 invitados que para 400. El sitio tambi\xE9n dice banquetes de 100 a 600 personas y un evento por d\xEDa. Pide el precio al parque por escrito."]},{dl:[[["Quinta Margarita","Quinta Margarita"],["30,000 pesos","$30,000"]],[["Fuerte Bamb\xFA","Fuerte Bamb\xFA"],["80,000 pesos","$80,000"]],[["Jard\xEDn de la O","Jard\xEDn de la O"],["120,000 pesos","$120,000"]]]},{h:["For a dinner or a party","Para una cena o una fiesta"]},{dl:[[["Sal\xF3n Fuerte Bamb\xFA","Sal\xF3n Fuerte Bamb\xFA"],["Half-round hall under a red roof, about 34 m across. The park\u2019s Mexican Night dinner was here in 2026.","Sal\xF3n de media luna con techo rojo, de unos 34 m de ancho. Aqu\xED fue la cena de la Noche Mexicana de 2026."]],[["Fuerte Bamb\xFA garden","Jard\xEDn de Fuerte Bamb\xFA"],["About 4,000 m\xB2 of lawn, walled, with its own pool and bunk rooms.","Unos 4,000 m\xB2 de jard\xEDn, con barda, alberca propia y cuartos para dormir."]],[["Quinta Margarita","Quinta Margarita"],["About 3,000 m\xB2 of oval lawn, with a pool and eight rooms.","Unos 3,000 m\xB2 de jard\xEDn ovalado, con alberca y ocho cuartos."]],[["Los Amates","Los Amates"],["Restaurant and terrace. The Christmas Eve dinner was here in 2026.","Restaurante y terraza. Aqu\xED fue la cena de Nochebuena de 2026."]]]},{go:["salon_fb","fuerte","quinta","amates"]},{h:["For a ceremony","Para una ceremonia"]},{dl:[[["Jard\xEDn de eventos","Jard\xEDn de eventos"],["Round sandy clearing under the trees. It was once called Bodas.","Claro redondo de arena bajo los \xE1rboles. Antes se llamaba Bodas."]],[["Jard\xEDn de la O","Jard\xEDn de la O"],["Paved garden with big trees. Its spot on the map is approximate.","Jard\xEDn con piso y \xE1rboles grandes. Su lugar en el mapa es aproximado."]]]},{go:["jardin_ev","jardin_o"]},{h:["For a talk, a class or a retreat","Para una charla, una clase o un retiro"]},{dl:[[["Sal\xF3n de usos m\xFAltiples","Sal\xF3n de usos m\xFAltiples"],["Thatched hall, 18 m across. The park offers speakers, a projector and screens.","Sal\xF3n de palma de 18 m de ancho. El parque ofrece bocinas, proyector y pantallas."]],[["Asoleadero","Asoleadero"],["Pale stone bank by the river. A trade fair had yoga here at 7:00.","Orilla de piedra clara junto al r\xEDo. Durante una feria hubo aqu\xED yoga a las 7:00."]]]},{go:["salon","asoleadero"]},{h:["For a crowd","Para mucha gente"]},{p:["The central lawn has about 5,400 m\xB2, the camping lawn 5,000 and the football pitch 2,700. Bahidor\xE1 uses all three.","El jard\xEDn central tiene unos 5,400 m\xB2, el del camping 5,000 y la cancha de f\xFAtbol 2,700. Bahidor\xE1 usa los tres."]},{go:["prado","camping","futbol"]},{src:["Areas are measured on this map. The park publishes no rents and does not say how many people each hall fits.","Las \xE1reas se midieron en este mapa. El parque no publica rentas ni dice cu\xE1nta gente cabe en cada sal\xF3n."]},{links:[["https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719",["Wedding directory","Directorio de bodas"]]]}]},{id:"camas",name:["Food and beds","Comida y camas"],sub:["Where guests eat and sleep","D\xF3nde comen y duermen los invitados"],body:[{h:["Beds","Camas"]},{dl:[[["Fuerte Bamb\xFA","Fuerte Bamb\xFA"],["180 to 186 people in bunk rooms for six, with shared bathrooms","De 180 a 186 personas en cuartos para seis, con literas y ba\xF1os compartidos"]],[["Quinta Margarita","Quinta Margarita"],["About 72 people in eight rooms for nine, each with a bathroom","Unas 72 personas en ocho cuartos para nueve, cada uno con ba\xF1o"]],[["Hotel","Hotel"],["16 rooms for up to four people, and a few suites","16 habitaciones para hasta cuatro personas y algunas suites"]],[["Glamping","Glamping"],["Furnished tents for two to four people. There were 10 in 2018, according to the park, and 35 in about 2025, according to the tent maker.","Tiendas de campa\xF1a amuebladas para dos a cuatro personas. Eran 10 en 2018, seg\xFAn el parque, y 35 hacia 2025, seg\xFAn el fabricante."]],[["Camping","Camping"],["Guests bring their own tents. Quiet from 23:00 to 7:00.","Cada quien lleva su casa de campa\xF1a. Silencio de 23:00 a 7:00."]]]},{go:["fuerte","quinta","hotel","glamping","camping"]},{p:["To book Fuerte Bamb\xFA or Quinta Margarita for a group, call or write on WhatsApp.","Para reservar Fuerte Bamb\xFA o Quinta Margarita para un grupo, llama o escribe por WhatsApp."]},{links:[["https://wa.me/527341142287",["WhatsApp","WhatsApp"]],["tel:+527341202916",["Call (734) 120 2916","Llamar al (734) 120 2916"]]]},{h:["More beds nearby","M\xE1s camas cerca"]},{dl:[[["Hotel Violet","Hotel Violet"],["1.7 km by road","A 1.7 km por carretera"]],[["Grand Hotel Tlaltizap\xE1n","Grand Hotel Tlaltizap\xE1n"],["2.6 km","A 2.6 km"]],[["El Tr\xE9bol","El Tr\xE9bol"],["13 km","A 13 km"]],[["Los Laureles","Los Laureles"],["15 km","A 15 km"]],[["Hacienda Cocoyoc","Hacienda Cocoyoc"],["29 km, about 36 minutes","A 29 km, unos 36 minutos"]]]},{h:["Food","Comida"]},{p:["The park cooks banquets, buffets, three-course meals and coffee breaks. It gives no price per person. Its own dinners in December 2026 cost 1,350 pesos on Christmas Eve and 2,300 on New Year\u2019s Eve.","El parque prepara banquetes, buffets, comidas de tres tiempos y coffee breaks. No publica precio por persona. Sus propias cenas de diciembre de 2026 costaron $1,350 en Nochebuena y $2,300 en A\xF1o Nuevo."]},{p:["The wedding directory says you can bring your own caterer, cake, music and photographer, with free corkage. The park\u2019s own rules are stricter on alcohol and glass, so get this in the contract.","El directorio de bodas dice que puedes llevar banquete, pastel, m\xFAsica y fot\xF3grafo propios, con descorche gratis. El reglamento del parque es m\xE1s estricto con el alcohol y el vidrio, as\xED que p\xEDdelo en el contrato."]},{h:["Extras the park offers","Extras que ofrece el parque"]},{ul:[["A private bonfire with wood, lighting, someone to watch it, and marshmallows","Fogata privada con le\xF1a, encendido, supervisi\xF3n y bombones"],["A romantic dinner","Cena rom\xE1ntica"],["Birthdays","Cumplea\xF1os"],["A certified coach and facilitators for companies","Coach certificado y facilitadores para empresas"]]},{src:["Bed numbers come from pages dated 2002 to 2025. Confirm them with the park. Food and extras from lasestacas.com and bodas.com.mx.","El n\xFAmero de camas viene de p\xE1ginas de 2002 a 2025. Conf\xEDrmalo con el parque. Comida y extras de lasestacas.com y bodas.com.mx."]}]},{id:"permisos",name:["Rules and permits","Reglas y permisos"],sub:["Sound, alcohol, fire and paperwork","Sonido, alcohol, fuego y tr\xE1mites"],body:[{h:["Get these in the contract","Pide esto en el contrato"]},{ul:[["Sound. Speakers over 5 inches need the park\u2019s permission.","Sonido. Las bocinas de m\xE1s de 5 pulgadas necesitan permiso del parque."],["When the music stops. The wedding directory says 23:00, but the park\u2019s own parties ran to 1:00 and 2:00.","Hora de cierre de la m\xFAsica. El directorio de bodas dice 23:00, pero las fiestas del parque terminaron a la 1:00 y a las 2:00."],["Alcohol. The 2022 rules banned it inside Fuerte Bamb\xFA and Quinta Margarita. The current rules do not mention it, and the directory offers free corkage.","Alcohol. El reglamento de 2022 lo prohib\xEDa dentro de Fuerte Bamb\xFA y Quinta Margarita. El actual no lo menciona, y el directorio ofrece descorche gratis."],["Electricity and suppliers. At a trade fair here in 2025 the stands had electricity and internet, and vans drove through the suppliers\u2019 entrance to the garden. Ask what you would get.","Electricidad y proveedores. En una feria de 2025 los stands tuvieron electricidad e internet, y las camionetas entraron por la entrada de proveedores hasta el jard\xEDn. Pregunta qu\xE9 tendr\xEDas t\xFA."],["Rain. The park publishes no plan for it.","Lluvia. El parque no publica ning\xFAn plan."]]},{h:["Rules for every guest","Reglas para todos los invitados"]},{ul:[["Once you leave the park you cannot come back in that day","Si sales del parque ya no puedes volver a entrar ese d\xEDa"],["No glass, polystyrene foam, gas tanks or drones","Nada de vidrio, unicel, tanques de gas ni drones"],["Fires and tents only where the park says, and fires out by 23:00","Fogatas y casas de campa\xF1a solo donde indique el parque, y fogatas apagadas a las 23:00"],["No speakers around the pools","Sin bocinas en la zona de albercas"]]},{p:["The park is inside a state nature reserve. Its rules ban sound or light that disturbs animals or other visitors.","El parque est\xE1 dentro de una reserva natural del estado. Sus reglas proh\xEDben el sonido o la luz que molesten a los animales o a otros visitantes."]},{h:["Town fees","Pagos al municipio"]},{p:["Tlaltizap\xE1n charges by the day. These examples come from its 2025 law, worked out with the 2026 unit of 117.31 pesos. The town decides which one is yours and what it costs this year.","Tlaltizap\xE1n cobra por d\xEDa. Estos ejemplos salen de su ley de 2025, calculados con la UMA de 2026, de $117.31. El municipio decide cu\xE1l te toca y cu\xE1nto cuesta este a\xF1o."]},{dl:[[["Fair, show or similar","Expo, espect\xE1culo o similar"],["938 pesos","$938"]],[["Event with alcohol","Evento con alcohol"],["1,173","$1,173"]],[["Electronic music event or rave","Evento de m\xFAsica electr\xF3nica o rave"],["158,369, with or without alcohol","$158,369, con o sin alcohol"]]]},{p:["Dances, tournaments and other popular events with alcohol pay by the number of people:","Los bailes, torneos y otros eventos populares con alcohol pagan seg\xFAn la asistencia:"]},{dl:[[["Under 50","Menos de 50"],["2,229 pesos","$2,229"]],[["51 to 100","De 51 a 100"],["2,933","$2,933"]],[["101 to 200","De 101 a 200"],["4,106","$4,106"]],[["201 to 500","De 201 a 500"],["5,866","$5,866"]],[["501 to 1,000","De 501 a 1,000"],["11,731","$11,731"]],[["1,001 to 2,000","De 1,001 a 2,000"],["35,193","$35,193"]],[["More than that","M\xE1s de eso"],["58,655","$58,655"]]]},{p:["Fines: 2,346 to 23,462 pesos for an event without a permit, and 5,866 to 11,731 for one that passes 100 decibels over 4 hours.","Multas: de $2,346 a $23,462 por un evento sin permiso, y de $5,866 a $11,731 si pasa de 100 decibeles durante 4 horas."]},{p:["Town office: Hidalgo Sur 2. A 2020 sheet says 9:00 to 16:00.","Oficina del municipio: Hidalgo Sur 2. Una ficha de 2020 dice de 9:00 a 16:00."]},{links:[["tel:+527343450020",["Call the town, 734 345 0020","Llamar al municipio, 734 345 0020"]]]},{h:["Other permits","Otros permisos"]},{dl:[[["Public events, big crowds, risky activities","Eventos p\xFAblicos, mucha gente, actividades de riesgo"],["The organizer applies to the town\u2019s civil protection office before the event, with a safety plan it has to approve. Guards and medics must be registered. Stages, stands and other temporary structures need a signed letter from a qualified expert. Older and disabled guests need places near the exits.","Quien organiza presenta su solicitud a Protecci\xF3n Civil del municipio antes del evento, con un programa de seguridad que debe aprobarse. Los guardias y m\xE9dicos deben estar registrados. Los escenarios, gradas y otras estructuras temporales necesitan una carta responsiva de un perito calificado. Las personas mayores o con discapacidad necesitan lugares cerca de las salidas."]],[["Recorded music","M\xFAsica grabada"],["The authors\u2019 society SACM charges a fee. Its online calculator is only a guide. For a wedding in a party hall it gives 1,050 pesos for up to 100 people, 2,100 for 200 and 3,150 for 400, and in a hotel\u2019s hall 4,200. For a company event, 17,500. Ask the park which one fits and who pays.","La SACM cobra una cuota. Su calculadora en l\xEDnea es solo una gu\xEDa. Para una boda en un sal\xF3n de fiestas da $1,050 hasta 100 personas, $2,100 hasta 200 y $3,150 hasta 400, y en el sal\xF3n de un hotel $4,200. Para un evento de empresa, $17,500. Pregunta al parque cu\xE1l aplica y qui\xE9n paga."]],[["Film and adverts","Cine y publicidad"],["Commercial filming, photos or sound recording with specialist equipment need the state environment office\u2019s approval, because the park is in a nature reserve. It has up to three months to answer. The park also reviews commercial shoots itself. The state film office helps for free: (777) 313 5680, extension 1525.","Filmar, fotografiar o grabar sonido con fines comerciales y equipo especializado necesita autorizaci\xF3n de la secretar\xEDa estatal del medio ambiente, porque el parque est\xE1 en una reserva. Tiene hasta tres meses para contestar. El parque tambi\xE9n revisa las sesiones comerciales. La oficina de cine del estado ayuda gratis: (777) 313 5680, extensi\xF3n 1525."]]]},{src:["From the park\u2019s rules, the Tlaltizap\xE1n income laws for 2025 and 2026, the state civil protection law, the reserve programme of 2016 and SACM. This is a guide and not legal advice.","Del reglamento del parque, las leyes de ingresos de Tlaltizap\xE1n de 2025 y 2026, la ley estatal de protecci\xF3n civil, el programa de la reserva de 2016 y la SACM. Es una gu\xEDa y no asesor\xEDa legal."]}]},{id:"llegar",name:["Getting guests here","C\xF3mo llegan los invitados"],sub:["Roads, buses, weather and help nearby","Carreteras, autobuses, clima y ayuda cerca"],body:[{h:["By car","En auto"]},{dl:[[["Mexico City","Ciudad de M\xE9xico"],["120 km, about 2 hours","120 km, unas 2 horas"]],[["Mexico City airport","Aeropuerto de la Ciudad de M\xE9xico"],["125 km, about 2 hours","125 km, unas 2 horas"]],[["Cuernavaca","Cuernavaca"],["43 km, 52 minutes","43 km, 52 minutos"]],[["Tepoztl\xE1n","Tepoztl\xE1n"],["42 km, 49 minutes","42 km, 49 minutos"]],[["Cuautla","Cuautla"],["30 km, 38 minutes","30 km, 38 minutos"]]]},{p:["Times are without traffic. Tolls from Mexico City are 213 pesos each way. Take highway 95D, La Pera toward Cuautla, the Oacalco exit, Yautepec, then state road 2 south to the \u201CLas Estacas\u201D turn.","Tiempos sin tr\xE1fico. Las casetas desde la Ciudad de M\xE9xico suman $213 por viaje. Toma la 95D, La Pera hacia Cuautla, la salida Oacalco, Yautepec y la carretera estatal 2 al sur hasta la desviaci\xF3n \u201CLas Estacas\u201D."]},{go:["acceso","estacionamiento"]},{p:["Drive in daylight. If guests come from abroad, ask them to read their government\u2019s travel advice for Morelos.","Maneja de d\xEDa. Si vienen invitados de otro pa\xEDs, p\xEDdeles que lean los consejos de viaje de su gobierno sobre Morelos."]},{h:["By bus","En autob\xFAs"]},{p:["Buses from the Taxque\xF1a terminal reach Jojutla in about 2 hours. From there a combi marked \u201CLas Estacas - Santa Isabel\u201D goes to the park. You can also take a bus to Yautepec and a taxi from there, which has cost visitors 100 to 300 pesos. For a group, hire a coach.","Los autobuses de la terminal Taxque\xF1a llegan a Jojutla en unas 2 horas. De ah\xED sale una combi que dice \u201CLas Estacas - Santa Isabel\u201D. Tambi\xE9n puedes ir en autob\xFAs a Yautepec y de ah\xED tomar un taxi, que a otros visitantes les cost\xF3 de $100 a $300. Para un grupo conviene rentar un autob\xFAs."]},{h:["When to come","Cu\xE1ndo venir"]},{p:["Usual day and night temperatures in \xB0C, and days with rain in the month.","Temperaturas normales de d\xEDa y de noche en \xB0C, y d\xEDas de lluvia en el mes."]},{dl:[[["January","Enero"],["31\xB0 / 11\xB0, rain on 1 day","31\xB0 / 11\xB0, lluvia 1 d\xEDa"]],[["February","Febrero"],["34\xB0 / 12\xB0, hardly any rain","34\xB0 / 12\xB0, casi sin lluvia"]],[["March","Marzo"],["35\xB0 / 14\xB0, rain on 1 day","35\xB0 / 14\xB0, lluvia 1 d\xEDa"]],[["April","Abril"],["37\xB0 / 17\xB0, rain on 2 days","37\xB0 / 17\xB0, lluvia 2 d\xEDas"]],[["May","Mayo"],["37\xB0 / 19\xB0, rain on 7 days","37\xB0 / 19\xB0, lluvia 7 d\xEDas"]],[["June","Junio"],["34\xB0 / 19\xB0, rain on 15 days","34\xB0 / 19\xB0, lluvia 15 d\xEDas"]],[["July","Julio"],["32\xB0 / 18\xB0, rain on 14 days","32\xB0 / 18\xB0, lluvia 14 d\xEDas"]],[["August","Agosto"],["32\xB0 / 19\xB0, rain on 17 days","32\xB0 / 19\xB0, lluvia 17 d\xEDas"]],[["September","Septiembre"],["31\xB0 / 19\xB0, rain on 16 days","31\xB0 / 19\xB0, lluvia 16 d\xEDas"]],[["October","Octubre"],["32\xB0 / 17\xB0, rain on 7 days","32\xB0 / 17\xB0, lluvia 7 d\xEDas"]],[["November","Noviembre"],["32\xB0 / 14\xB0, rain on 2 days","32\xB0 / 14\xB0, lluvia 2 d\xEDas"]],[["December","Diciembre"],["31\xB0 / 11\xB0, hardly any rain","31\xB0 / 11\xB0, casi sin lluvia"]]]},{p:["Most rain falls from June to September. The park is busiest at Easter, from mid-July to the end of August, on long weekends and from 19 December to 7 January.","Casi toda la lluvia cae de junio a septiembre. El parque se llena en Semana Santa, de mediados de julio a fin de agosto, en los puentes y del 19 de diciembre al 7 de enero."]},{h:["Close by","Cerca del parque"]},{dl:[[["Shop (OXXO)","Tienda (OXXO)"],["2.4 km","2.4 km"]],[["LP gas","Gas LP"],["5 km","5 km"]],[["Pharmacy","Farmacia"],["5.1 km","5.1 km"]],[["Clinic, Ticum\xE1n","Centro de salud, Ticum\xE1n"],["5.4 km","5.4 km"]],[["Petrol","Gasolinera"],["5.5 km","5.5 km"]],[["Ice","Hielo"],["5.7 km","5.7 km"]],[["Cash machine (Banorte)","Cajero (Banorte)"],["6.5 km","6.5 km"]],[["Hospital, Jojutla","Hospital, Jojutla"],["19 km, 23 minutes","19 km, 23 minutos"]]]},{p:["We found no electric car charger within 20 km. Phone signal at the park comes and goes.","No encontramos cargador para autos el\xE9ctricos en 20 km. En el parque, la se\xF1al del tel\xE9fono va y viene."]},{h:["Emergency","Emergencias"]},{links:[["tel:911",["911","911"]],["tel:+527343441153",["Hospital, 734 344 1153","Hospital, 734 344 1153"]],["tel:+527341209661",["Civil protection, 734 120 9661","Protecci\xF3n Civil, 734 120 9661"]]]},{h:["Tables and chairs to rent","Renta de mesas y sillas"]},{links:[["tel:+527341273731",["Ticum\xE1n, 734 127 3731","Ticum\xE1n, 734 127 3731"]],["tel:+527343451964",["Padilla, 734 345 1964","Padilla, 734 345 1964"]]]},{src:["Distances by road from the park gate, from OpenStreetMap. Shops from INEGI\u2019s business directory of November 2026. Weather from two official stations 3.4 km away, last 30 years. Tolls from CAPUFE, 30 November 2026.","Distancias por carretera desde la entrada, de OpenStreetMap. Negocios del directorio del INEGI de noviembre de 2026. Clima de dos estaciones oficiales a 3.4 km, \xFAltimos 30 a\xF1os. Casetas de CAPUFE, 30 de noviembre de 2026."]}]},{id:"cotizar",name:["Ask for a quote","Pide una cotizaci\xF3n"],sub:["Who to call and what to send","A qui\xE9n llamar y qu\xE9 mandar"],body:[{p:["Las Estacas runs events itself. You send an idea and a date, choose the spaces, sign the rules and the contract, and the park\u2019s team works with you on the day.","Las Estacas organiza los eventos con su propio equipo. Mandas tu idea y una fecha, eliges los espacios, firmas las reglas y el contrato, y ese d\xEDa trabajas con el equipo del parque."]},{links:[["https://lasestacas.com/cotizaciones/",["Quote page","P\xE1gina de cotizaciones"]],["https://wa.me/527341142287",["WhatsApp","WhatsApp"]],["tel:+527341202916",["Call (734) 120 2916","Llamar al (734) 120 2916"]],["mailto:ventas@lasestacas.com",["ventas@lasestacas.com","ventas@lasestacas.com"]]]},{p:["The park answers every day from 8:00 to 22:00. The Mexico City line, (55) 3004 5300, answers Monday to Friday 8:00 to 15:00 and Saturday 8:00 to 13:00. Groups of more than 20 get a discount if they ask.","En el parque contestan todos los d\xEDas de 8:00 a 22:00. La l\xEDnea de la Ciudad de M\xE9xico, (55) 3004 5300, contesta de lunes a viernes de 8:00 a 15:00 y s\xE1bado de 8:00 a 13:00. Los grupos de m\xE1s de 20 personas tienen descuento si lo piden."]},{h:["Send this","Manda esto"]},{ul:[["The date, and a second choice","La fecha y una segunda opci\xF3n"],["How many guests, and how many stay the night","Cu\xE1ntos invitados y cu\xE1ntos se quedan a dormir"],["Which spaces, from this map","Qu\xE9 espacios, seg\xFAn este mapa"],["Food from the park or your own caterer","Comida del parque o banquete propio"],["Music, speakers and the hour you want to end","M\xFAsica, bocinas y a qu\xE9 hora quieres terminar"],["Anything unusual: a stage, a bonfire, filming, boats","Algo especial: escenario, fogata, filmaci\xF3n, balsas"]]},{h:["Ask this","Pregunta esto"]},{ul:[["Does the rent include park entry for guests?","\xBFLa renta incluye la entrada al parque de los invitados?"],["Will other visitors be in the same space?","\xBFHabr\xE1 otros visitantes en el mismo espacio?"],["How many people fit, seated and standing?","\xBFCu\xE1nta gente cabe, sentada y de pie?"],["How much power is there, and do we need a generator?","\xBFCu\xE1nta electricidad hay y hace falta una planta?"],["Where do we go if it rains?","\xBFA d\xF3nde vamos si llueve?"],["When can suppliers set up and clear?","\xBFCu\xE1ndo pueden montar y desmontar los proveedores?"],["Who gets the permits, you or us?","\xBFQui\xE9n tramita los permisos, ustedes o nosotros?"],["What do we lose if we cancel?","\xBFQu\xE9 perdemos si cancelamos?"]]},{h:["Events other people run here","Eventos que otros organizan aqu\xED"]},{dl:[[["Expo Glamping","Expo Glamping"],["A trade fair with stands, talks and dinners, 18 to 20 Nov 2026","Feria con stands, charlas y cenas, 18 a 20 nov 2026"]],[["Santuario","Santuario"],["A yoga day with a picnic for 1,800 pesos, 11 Mar 2023","D\xEDa de yoga con picnic por $1,800, 11 mar 2023"]],[["Triestacas","Triestacas"],["A triathlon, next on 23 and 24 Jan 2027","Triatl\xF3n, el pr\xF3ximo 23 y 24 ene 2027"]],[["Bahidor\xE1","Bahidor\xE1"],["A music festival since 2013, next on 12 to 14 Feb 2027","Festival de m\xFAsica desde 2013, el pr\xF3ximo del 12 al 14 feb 2027"]]]},{src:["Contacts from lasestacas.com, December 2026.","Contactos de lasestacas.com, diciembre de 2026."]}]}];var mn=(i,e,t,n,s,a={})=>({id:i,c:"event",x:e,z:t,en:{n:n[0],t:s[0]},es:{n:n[1]||n[0],t:s[1]},p:10,d:70,...a}),Au=[4,950],ya=(i,e,t,n)=>{let s=[];for(let a=e;a<=t;a+=n){let r=i.river.at(a);s.push([r.x,r.z])}return s},Eu=()=>({view:[-60,-20,760,{az:.4,el:.8}],course:i=>ya(i,...Au,6),set:i=>({buoys:ya(i,...Au,50)})}),Cu=i=>[mn(i+"a",-14,265,["Lower end of the lap","Extremo bajo de la vuelta"],["The race probably starts here, at the last place to get out of the river. Another race started here in 2024.","Lo m\xE1s probable es que la carrera empiece aqu\xED, en el \xFAltimo punto para salir del r\xEDo. Otra empez\xF3 aqu\xED en 2024."],{a:1,nr:1}),mn(i+"b",-88,-326,["Upper end of the lap","Extremo alto de la vuelta"],["Both distances end with a lap up the river, so the finish is probably at the spring.","Las dos distancias terminan con una vuelta r\xEDo arriba, as\xED que la meta debe de estar aqu\xED, en el manantial."],{a:1,p:12,nr:1})],Ru=[-82,246],Xi=(i,e,t,n,s={})=>({id:i,name:e,from:t,to:t,body:n,...s}),Iu=["Night swim","Nado nocturno"],Pu=["Swim and run","Acuatl\xF3n"];var Xl=(i,e)=>i.site.L.find(t=>t.id===e),$g=i=>({arches:[{p:[[-112,-119],[-106,-113],[-73,-72]],gap:5.2}],rails:[{p:Xl(i,"puente1").p,w:1.9}],paths:["jardin1","jardin2","prado"].map(e=>({p:Xl(i,e).p,w:Xl(i,e).w})),fires:[{x:50,z:150,big:1}],festoons:[[[-42.2,-34.2],[-31.7,-26.5]],[[-48.5,-25.6],[-37.9,-18]],[[-42.2,-34.2],[-37.9,-18]],[[-48.5,-25.6],[-31.7,-26.5]],[[-70,261],[-57,260]],[[-57,260],[-58,272]],[[-58,272],[-70,261]]].map(([e,t])=>({a:e,b:t})),huts:[{x:-41.3,z:-32.7,r:36},{x:-38.2,z:-30.5,r:36},{x:-35.1,z:-28.3,r:36},{x:-46.8,z:-25.1,r:216},{x:-43.7,z:-22.9,r:216},{x:-40.7,z:-20.7,r:216}],tables:[[-43.7,-29.8,40],[-42.6,-26.5,30],[-39.1,-26.6,44],[-38,-23.3,33]],mats:[[-66,263,10],[-61,262,-20],[-62,268,35],[-59,266,80]]}),Zg=[mn("mercado",-40,-26,["Night market","Mercado nocturno"],["Food and hot drinks from wooden stalls, in the Jard\xEDn de la O.","Comida y bebidas calientes en puestos de madera, en el Jard\xEDn de la O."],{a:1,p:12,d:60}),mn("talleres",-64,266,["Workshops","Talleres"],["18:00 to 20:30 in the Jard\xEDn de las Hamacas: wooden ornaments, scented candles and paper lanterns.","18:00 a 20:30 en el Jard\xEDn de las Hamacas: adornos de madera, velas arom\xE1ticas y faroles de papel."],{a:1,p:11,d:60}),mn("fogata",50,150,["Bonfire and concert","Fogata y concierto"],["20:00 to 22:00 in the Zona de la Cruz. Ask at the gate where that is. We do not know, and this fire is a stand-in.","20:00 a 22:00 en la Zona de la Cruz. Pregunta en la entrada d\xF3nde queda. No lo sabemos, y esta fogata es solo de muestra."],{a:1,p:12,d:70,nr:1}),mn("arcos",-92,-94,["Arches of light","Arcos de luz"],["Tunnels of lit palms, and a Tunnel of Wishes where visitors hang painted slices of wood.","T\xFAneles de palmas iluminadas y un T\xFAnel de los Deseos donde se cuelgan rodajas de madera pintadas."],{a:1,p:11,d:55,nr:1}),mn("p_luz",-24,-7,["Lit bridge","Puente iluminado"],["Small lights hang from the cables all the way across.","Peque\xF1as luces cuelgan de los cables de lado a lado."],{p:9,d:45})],_a=[{id:"tlahuilli",name:["Tlahuilli, the light walk","Tlahuilli, recorrido de luces"],short:["Tlahuilli","Tlahuilli"],from:"2026-12-19",to:"2027-01-09",off:["2026-12-24","2026-12-31"],hours:["18:00 to 22:00","18:00 a 22:00"],at:"18:00",till:"22:00",tickets:"https://lasestacas.com/tlahuilli/",light:"night",view:[-10,70,430,{az:.3,el:.72}],viewTall:[-10,90,820,{az:.12,el:.8}],set:$g,pins:Zg,body:cu},{id:"finano",name:["New Year\u2019s Eve dinner","Cena de Fin de A\xF1o"],short:["New Year\u2019s dinner","Fin de A\xF1o"],from:"2026-12-31",to:"2026-12-31",hours:["19:30 to 2:00","19:30 a 2:00"],at:"19:30",till:"02:00",tickets:"https://lasestacas.com/fin-de-anio/",body:uu},{id:"nado",name:["River swim, 3 and 5 km","Nado en r\xEDo, 3 y 5 km"],short:["River swim","Nado en r\xEDo"],from:"2027-01-09",to:"2027-01-09",hours:["First start 8:00","Primera salida 8:00"],tickets:"https://lasestacas.com/nado-en-rio-3-km-y-5-km-singles-y-relevos-enero-2027/",...Eu(),pins:Cu("s1"),body:hu},{id:"triestacas",name:["Triestacas triathlon","Triatl\xF3n Triestacas"],short:["Triathlon","Triatl\xF3n"],from:"2027-01-23",to:"2027-01-24",hours:["First start 7:30. Sold out","Primera salida 7:30. Agotado"],view:[-95,22,790,{az:.4,el:.88}],course:i=>ya(i,4,868,6),set:i=>({buoys:[...ya(i,4,700,50),...ya(i,850,872,6)],gates:[{x:-139,z:45,r:8,w:7,hue:2}]}),pins:[mn("t1",-88,-328,["Sprint start","Salida sprint"],["The 750 m swim starts here, at the Borboll\xF3n, and goes down the river.","El nado de 750 m empieza aqu\xED, en el Borboll\xF3n, y va r\xEDo abajo."],{a:1,p:12}),mn("t2",-8,-181,["Olympic start","Salida ol\xEDmpica"],["At Poza Chica. The super sprint starts here too: 345 m, straight down to the exit. The Olympic 1.4 km first goes up to the Borboll\xF3n, then all the way down to the turn.","En Poza Chica. El s\xFAper sprint tambi\xE9n empieza aqu\xED: 345 m, directo hasta la salida del agua. El ol\xEDmpico de 1.4 km primero sube al Borboll\xF3n y luego baja hasta la vuelta."],{a:1}),mn("t6",Ru[0],Ru[1],["Olympic turn","Vuelta ol\xEDmpica"],["Swimmers go around the buoys and back up the river to the exit. This spot is from the course map. The written course says 150 m past the south footbridge, which would be farther down.","Se da vuelta en las boyas y se regresa r\xEDo arriba hasta la salida del agua. Este lugar sale del plano. El texto dice 150 m despu\xE9s del puente sur, que ser\xEDa m\xE1s abajo."],{a:1,nr:1}),mn("t3",-137,88,["Out of the river","Salida del agua"],["Swimmers climb out beside the football pitch. The Saturday and Sunday exits are about 25 m apart.","Se sale del r\xEDo junto a la cancha de f\xFAtbol. Las salidas del s\xE1bado y del domingo est\xE1n a unos 25 m una de otra."],{a:1}),mn("t4",-168,42,["Bikes","Transici\xF3n"],["Swimmers get on their bikes here, beside the pitch. The Saturday and Sunday areas are about 45 m apart.","Aqu\xED se cambia del nado a la bicicleta, junto a la cancha. Las zonas del s\xE1bado y del domingo est\xE1n a unos 45 m una de otra."],{a:1}),mn("t5",-140,28,["Finish","Meta"],["On the river side of the pitch. The Saturday and Sunday finish lines are about 35 m apart.","En el lado de la cancha que da al r\xEDo. Las metas del s\xE1bado y del domingo est\xE1n a unos 35 m una de otra."],{a:1,p:12})],body:du},{id:"bahidora",main:1,name:"Bahidor\xE1",from:"2027-02-12",to:"2027-02-14",tickets:"https://bahidora.com/",set:_u,view:Mu,viewTall:Su,note:["Layout from February 2026","Plano de febrero de 2026"],only:["borbollon","pozaazul"],tag:["Bahidor\xE1, 2026 map","Bahidor\xE1, mapa de 2026"],pins:bu,body:[...vo.slice(0,-1),...xu,vo[vo.length-1]]},Xi("nocturno1",Iu,"2027-03-06",pu),{id:"clinica",name:["Open water clinic","Cl\xEDnica de aguas abiertas"],from:"2027-03-12",to:"2027-03-14",tickets:"https://stopexcuses.com.mx/product/clinica-de-aguas-abiertas/",body:gu},Xi("nado2",["River swim, 1\xA0km or 750\xA0m","Nado en r\xEDo, 1\xA0km o 750\xA0m"],"2027-05-15",Wl),Xi("acuatlon1",Pu,"2027-07-03",ql),Xi("nado3",["River swim, 3 and 5 km","Nado en r\xEDo, 3 y 5 km"],"2027-08-07",vu,{...Eu(),pins:Cu("s4")}),Xi("nocturno2",Iu,"2027-09-25",mu),Xi("nado4",["River swim, 1\xA0km or 750\xA0m","Nado en r\xEDo, 1\xA0km o 750\xA0m"],"2027-10-16",Wl),Xi("acuatlon2",Pu,"2027-11-13",ql)],Yl=[{title:["Organize an event here","Organiza un evento aqu\xED"],pages:Tu},{title:["About the place","Sobre el lugar"],pages:[{id:"historia",name:["Stories of the park","Historias del parque"],sub:["Tarzan, The Supremes and the stakes in the river","Tarz\xE1n, The Supremes y las estacas del r\xEDo"],body:yu},{id:"servicios",name:["Power, water and waste","Luz, agua y basura"],sub:["Electricity, canals, drinking water and rubbish","Electricidad, canales, agua para beber y basura"],body:wu}]}];var et={deck:[.3,.2,.12],skirt:[.05,.05,.055],truss:[.3,.31,.32],black:[.03,.03,.034],cloth:[.8,.74,.6],wood:[.36,.23,.12],bamboo:[.52,.4,.19],fence:[.45,.46,.46],white:[.82,.8,.74]},ti=[[.62,.05,.2],[.05,.34,.42],[.8,.42,.05],[.34,.1,.46],[.1,.36,.16]],Lu=[[.7,.18,.05],[.08,.26,.46],[.1,.36,.2],[.74,.52,.08],[.42,.44,.45],[.55,.08,.12],[.1,.42,.46],[.6,.58,.5]];function Du(i,e,t){let n=!1;for(let s=0,a=i.length-1;s<i.length;a=s++)i[s][1]>t!=i[a][1]>t&&e<(i[a][0]-i[s][0])*(t-i[s][1])/(i[a][1]-i[s][1])+i[s][0]&&(n=!n);return n}function Nu(i,e){let t=i.hAt,n={},s=[],a=[],r=[],o=matchMedia("(prefers-reduced-motion:reduce)").matches,l=4177,h=()=>(l=l*16807%2147483647)/2147483647,f=null,m=i.yAt=(A,U)=>{if(Math.abs(A)<558&&Math.abs(U)<638)return t(A,U);if(!f){f=new Map;let he=i.D.gp;for(let ce=0;ce<he.length;ce+=3){if(Math.abs(he[ce])<540&&Math.abs(he[ce+2])<620||Math.abs(he[ce])>1500||Math.abs(he[ce+2])>1500)continue;let Me=Math.floor(he[ce]/60)+"_"+Math.floor(he[ce+2]/60);(f.get(Me)||f.set(Me,[]).get(Me)).push(ce)}}let $=0,Q=0,oe=i.D.gp,ie=Math.floor(A/60),re=Math.floor(U/60);for(let he=-1;he<=1;he++)for(let ce=-1;ce<=1;ce++)for(let Me of f.get(ie+he+"_"+(re+ce))||[]){let pe=1/((oe[Me]-A)**2+(oe[Me+2]-U)**2+.5)**2;$+=pe,Q+=pe*oe[Me+1]}return $?Q/$:t(A,U)},u=(A,U)=>{let $=Math.floor((A+900)/150)+"_"+Math.floor((U+900)/150);return n[$]||(n[$]=new Es)},b=(A,U,$,Q,oe,ie,re)=>{let he=A.p(U,$,Q);s.push([he[0],he[1],he[2],oe,ie,re])},c=A=>A.map(U=>Math.min(1,U*1.25+.1)),I=(A,U,$,Q,oe)=>{let ie=null;for(let re=0;re<=oe;re++){let he=re/oe,ce=[U[0]+($[0]-U[0])*he,U[1]+($[1]-U[1])*he-Q*4*he*(1-he),U[2]+($[2]-U[2])*he];ie&&A.bar(ie,ce,.01,te.rope,et.black,3),re&&re<oe&&A.box(ce[0],ce[1]-.08,ce[2],.05,.07,.05,te.lamp,[1,.72,.36]),re%5===2&&b(A,ce[0],ce[1],ce[2],.5,6),ie=ce}},v=(A,U,$)=>{let Q=-1e9,oe=Math.cos(A.r*Math.PI/180),ie=Math.sin(A.r*Math.PI/180);for(let re of[-.5,0,.5])for(let he of[-.5,0,.5])Q=Math.max(Q,t(A.x+re*U*oe-he*$*ie,A.z+re*U*ie+he*$*oe));return Q},p=(A,U,$,Q,oe,ie=.42)=>{for(let he of[-1,1])for(let ce of[-1,1])A.post(U+he*ie/2,$+ce*ie/2,Q,oe,.035,te.metal,et.truss,4);let re=Math.max(2,Math.round((oe-Q)/.9));for(let he=0;he<re;he++){let ce=Q+(oe-Q)*he/re,Me=Q+(oe-Q)*(he+1)/re;for(let pe of[-1,1])A.bar([U-ie/2,he%2?Me:ce,$+pe*ie/2],[U+ie/2,he%2?ce:Me,$+pe*ie/2],.018,te.metal,et.truss,3);for(let pe of[-1,1])A.bar([U+pe*ie/2,he%2?Me:ce,$-ie/2],[U+pe*ie/2,he%2?ce:Me,$+ie/2],.018,te.metal,et.truss,3)}},V=(A,U,$,Q=.42)=>{let oe=Math.hypot($[0]-U[0],$[2]-U[2])||1,ie=-($[2]-U[2])/oe*Q/2,re=($[0]-U[0])/oe*Q/2;for(let ce of[-1,1])for(let Me of[0,Q])A.bar([U[0]+ie*ce,U[1]+Me,U[2]+re*ce],[$[0]+ie*ce,$[1]+Me,$[2]+re*ce],.032,te.metal,et.truss,4);let he=Math.round(oe/.8);for(let ce=0;ce<he;ce++){let Me=ce/he,pe=(ce+1)/he,se=(Ie,Ue,G)=>[U[0]+($[0]-U[0])*Ie+ie*G,U[1]+($[1]-U[1])*Ie+Ue,U[2]+($[2]-U[2])*Ie+re*G];for(let Ie of[-1,1])A.bar(se(Me,ce%2?Q:0,Ie),se(pe,ce%2?0:Q,Ie),.016,te.metal,et.truss,3)}},Y=(A,U,$,Q,oe,ie=1.1)=>{for(let re=0;re<oe;re++)A.box(U,$+re*.62,Q,ie,.58,.9,te.flat,et.black),A.poly([[U-ie*.42,$+re*.62+.06,Q+.46],[U+ie*.42,$+re*.62+.06,Q+.46],[U+ie*.42,$+re*.62+.52,Q+.46],[U-ie*.42,$+re*.62+.52,Q+.46]],te.flat,[.09,.09,.1])},T=[],F=A=>{let U=u(A.x,A.z).at(A.x,0,A.z,A.r),$=v(A,A.w,A.d),Q=t(A.x,A.z),oe=ti[(A.hue||0)%ti.length],ie=A.w,re=A.d;if(A.kind==="cube"){let he=$+A.h;U.box(0,Q-.5,0,ie,$+.35-Q+.5,re,te.wood,et.deck);for(let ce of[-1,1])for(let Me of[-1,1])p(U,ce*(ie/2),Me*(re/2),Q-.2,he,.55);for(let ce of[-1,1])V(U,[-ie/2,he,ce*re/2],[ie/2,he,ce*re/2],.55),V(U,[ce*ie/2,he,-re/2],[ce*ie/2,he,re/2],.55);U.box(0,$+.4,-re/2+.1,ie-.8,A.h-.6,.14,te.flat,et.black);for(let ce of[-1,1])U.box(ce*(ie/2-.1),$+.4,-re*.12,.14,A.h-.6,re*.7,te.flat,et.black);for(let ce=0;ce<8;ce++)U.box((ce-3.5)*(ie-2)/8,$+.8+ce%3*.5,-re/2+.24,.16,A.h-2.4,.06,te.lamp,ce%2?[.95,.25,.75]:[.35,.55,1]);U.box(0,$+.35,-re*.12,3,1.05,.9,te.wood,et.wood);for(let ce of[-1,1])Y(U,ce*(ie/2+1.4),Q,re/2-.3,6,1.4),Y(U,ce*(ie/2+1.4),Q,-re/2+.6,4,1.2);for(let ce=0;ce<8;ce++)T.push([U.p((ce/7-.5)*(ie-1),he,(ce%2?1:-1)*re/2),ce%2?0:3,ce,.8].map((Me,pe)=>pe===1?ti[Me]:Me));b(U,0,$+2,re/2+2,1.4,16,c(oe)),b(U,-4,$+2,re/2+10,1.4,17,c(ti[0])),b(U,4,$+2,re/2+17,1.2,17,c(ti[1])),a.push({x:A.x,z:A.z,w:ie+3,d:re,r:A.r})}else if(A.kind==="den"){let Me=(pe,se)=>{let Ie=pe/9*Math.PI,Ue=se/7,G=Math.sin(Math.acos(Math.min(1,Ue*.92)));return[Math.cos(Ie)*ie/2*G,Q-.1+Math.sin(Ie)*A.h*G,re/2-Ue*re]};for(let pe=0;pe<7;pe++)for(let se=0;se<9;se++){let Ie=[Me(se,pe),Me(se+1,pe),Me(se+1,pe+1),Me(se,pe+1)],Ue=[.05+h()*.05,.13+h()*.09,.03+h()*.03];U.poly(Ie,te.canvas,Ue),U.poly(Ie.slice().reverse(),te.canvas,Ue.map(G=>G*.6))}for(let pe of[0,3,5]){let se=null;for(let Ie=0;Ie<=9;Ie++){let Ue=Me(Ie,pe);se&&U.bar(se,Ue,.09,te.bamboo,et.bamboo,5),se=Ue}}U.box(0,Q,-.5,2.6,1.05,.8,te.wood,et.wood);for(let pe of[-1,1])Y(U,pe*(ie/2+.9),Q,re/2-.2,4,1.1);for(let pe=0;pe<9;pe++){let se=Me(pe,0);U.box(se[0]*.94,se[1]*1-.2,se[2]+.05,.12,.12,.12,te.lamp,[1,.72,.36])}for(let pe=0;pe<4;pe++)T.push([U.p((pe/3-.5)*(ie-3),Q+A.h*.7,re/2),oe,pe,.5]);b(U,0,$+2,re/2,1.2,11),b(U,0,$+2,re/2+7,1.4,16,c(oe)),a.push({x:A.x,z:A.z,w:ie,d:re,r:A.r})}else if(A.big){let he=$+1.35,ce=he+A.h;U.box(0,Q-.6,0,ie,he-Q+.6,re,te.wood,et.deck),U.box(0,Q-.6,0,ie+.06,he-Q+.5,re+.06,te.flat,et.skirt,"tb");for(let G of[-1,1])for(let w of[-1,1])p(U,G*(ie/2-.3),w*(re/2-.3),Q-.2,ce,.6);V(U,[-ie/2,ce,re/2-.3],[ie/2,ce,re/2-.3],.6),V(U,[-ie/2,ce,-re/2+.3],[ie/2,ce,-re/2+.3],.6);for(let G of[-1,1])V(U,[G*(ie/2-.3),ce,-re/2],[G*(ie/2-.3),ce,re/2],.6);let Me=[[-ie/2-.8,ce+.75,re/2+1.4],[ie/2+.8,ce+.75,re/2+1.4],[ie/2+.8,ce+.65,-re/2-.4],[-ie/2-.8,ce+.65,-re/2-.4]],pe=[0,ce+2.6,0];for(let G=0;G<4;G++){let w=[Me[G],Me[(G+1)%4],pe];U.poly(w,te.canvas,et.cloth),U.poly(w.slice().reverse(),te.canvas,et.cloth.map(le=>le*.7))}U.box(0,he,-re/2+.5,ie-1.6,A.h-.2,.18,te.flat,et.black);for(let G=0;G<9;G++)for(let w=0;w<4;w++)if((G*7+w*3)%5<3){let le=(G-4)*(ie-3)/9,fe=he+.9+w*(A.h-1.6)/4;U.box(le,fe,-re/2+.66,(ie-3)/9*.82,(A.h-1.6)/4*.8,.06,te.canvas,ti[(G+w)%5].map(de=>de*.9))}U.box(0,he,.2,3.6,1.05,1,te.wood,et.wood);for(let G of[-1,1])Y(U,G*(ie/2+1.3),Q,re/2-.5,8,1.5),p(U,G*(ie/2+1.3),re/2-1.7,Q,ce-.4,.5),U.box(G*(ie*.3),he,re/2-.6,1.1,.42,.7,te.flat,et.black);for(let G=0;G<=16;G++){let w=(G/16-.5)*(ie+4);if(U.post(w,re/2+3,Q,Q+1.15,.03,te.metal,et.fence,4),G<16)for(let le of[.25,1.1])U.bar([w,Q+le,re/2+3],[w+(ie+4)/16,Q+le,re/2+3],.022,te.metal,et.fence,3)}let se=re/2+(A.foh||24),Ie=U.p(0,0,se),Ue=t(Ie[0],Ie[2]);for(let G of[-1,1])for(let w of[-1,1])U.post(G*2,se+w*1.6,Ue,Ue+2.7,.05,te.metal,et.truss,4);for(let[G,w]of[[[-2.2,-1.8],[2.2,-1.8]],[[2.2,-1.8],[2.2,1.8]],[[2.2,1.8],[-2.2,1.8]],[[-2.2,1.8],[-2.2,-1.8]]]){let le=[[w[0],Ue+2.6,se+w[1]],[G[0],Ue+2.6,se+G[1]],[0,Ue+3.6,se]];U.poly(le,te.canvas,et.black),U.poly(le.slice().reverse(),te.canvas,et.black)}U.box(0,Ue,se,3.2,1,.9,te.flat,et.black);for(let G=0;G<7;G++)T.push([U.p((G/6-.5)*(ie-1.5),ce-.1,re/2-.4),oe,G,1]);b(U,0,he+2,re/2+2,1.1,16);for(let[G,w,le]of[[-ie*.55,4,0],[ie*.55,4,3],[-9,18,1],[9,18,0],[0,32,3]])b(U,G,he+2,re/2+w,1.5,19,c(ti[le]));a.push({x:A.x,z:A.z,w:ie+4,d:re,r:A.r})}else{let he=$+.45,ce=he+A.h;U.box(0,Q-.5,0,ie,he-Q+.5,re,te.wood,et.deck);for(let pe of[-1,1])for(let se of[-1,1])U.post(pe*(ie/2-.2),se*(re/2-.2),Q,ce+(se<0?.8:0),.11,te.bamboo,et.bamboo,6);for(let pe of[-1,1])U.bar([-ie/2,ce+(pe<0?.8:0),pe*(re/2-.2)],[ie/2,ce+(pe<0?.8:0),pe*(re/2-.2)],.08,te.bamboo,et.bamboo,6);for(let pe=0;pe<=6;pe++)U.bar([(pe/6-.5)*ie,ce+.8,-re/2],[(pe/6-.5)*ie,ce,re/2+.6],.05,te.bamboo,et.bamboo,4);for(let pe=0;pe<4;pe++){let se=(pe/4-.5)*ie,Ie=((pe+1)/4-.5)*ie,Ue=[[se,ce+.1,re/2+.5],[Ie,ce+.1,re/2+.5],[Ie,ce+.9,-re/2],[se,ce+.9,-re/2]],G=pe%2?oe:et.cloth;U.poly(Ue,te.canvas,G),U.poly(Ue.slice().reverse(),te.canvas,G.map(w=>w*.75))}U.box(0,he,-re*.05,2.6,1.02,.8,te.wood,et.wood),U.box(0,he+1.02,-re*.05,1.5,.12,.5,te.flat,et.black);for(let pe of[-1,1])Y(U,pe*(ie/2+.9),Q,re/2-.2,4,1);let Me=[[-ie/2-3,Q+3.6,re/2+9],[ie/2+3,Q+3.6,re/2+9]];for(let pe of Me){let se=U.p(pe[0],0,pe[2]),Ie=t(se[0],se[2]);i.lvAt(se[0],se[2])<Ie&&!i.poolAt(se[0],se[2])&&(U.post(pe[0],pe[2],Ie,Ie+3.7,.06,te.wood,et.wood,5),I(U,[pe[0]>0?ie/2:-ie/2,ce,re/2],[pe[0],Ie+3.6,pe[2]],.5,14))}for(let pe=0;pe<4;pe++)T.push([U.p((pe/3-.5)*(ie-1),ce,re/2),oe,pe,.55]);b(U,0,he+1.5,re/2+1,.8,8),b(U,0,he+1.5,re/2+4,1.5,16,c(oe)),a.push({x:A.x,z:A.z,w:ie,d:re,r:A.r})}},E=A=>{let U=A.p.map(Ue=>Ue[0]),$=A.p.map(Ue=>Ue[1]),Q=Math.min(...U),oe=Math.max(...U),ie=Math.min(...$),re=Math.max(...$),he=(A.r||0)*Math.PI/180,ce=A.gap||5.2,Me=0,pe=(Q+oe)/2,se=(ie+re)/2,Ie=Math.hypot(oe-Q,re-ie)/2;for(let Ue=-Ie;Ue<Ie;Ue+=ce)for(let G=-Ie;G<Ie;G+=ce*(Math.round((G+Ie)/ce)%3===2?1.5:1)){let w=pe+Ue*Math.cos(he)-G*Math.sin(he)+(h()-.5)*1.1,le=se+Ue*Math.sin(he)+G*Math.cos(he)+(h()-.5)*1.1;if(Me>=(A.max||900)||!Du(A.p,w,le)||h()<.1||Math.abs(w)<552&&Math.abs(le)<632&&(i.lvAt(w,le)>t(w,le)-.15||i.poolAt(w,le)||!i.treeFree(w,le,1.5)||i.wall(w,le,2.2)||i.pathGap(w,le)<(A.bell?3.7:3.1)||e.keep.some(Pe=>Math.hypot(Pe[0]-w,Pe[1]-le)<Pe[2])))continue;let de=u(w,le).at(w,0,le,A.bell?A.r||0:h()*360),Ce=i.yAt(w,le);if(A.bell)de.cone(2.4,Ce+.6,2.1,te.canvas,[.74,.6,.36],10,0,0,0,6.2832,.34),de.poly([[.6,Ce,2.35],[-.6,Ce,2.35],[0,Ce+1.7,1.6]].reverse(),te.dark,[.08,.05,.03]);else{let Pe=1.15+h()*.75,be=Lu[Math.floor(h()*Lu.length)],Ae=1.1+Pe*.22,J=null;for(let me=0;me<=6;me++){let ge=me/6*6.2832,Ee=[[Math.cos(ge)*Pe,Ce,Math.sin(ge)*Pe],[Math.cos(ge)*Pe*.72,Ce+Ae*.72,Math.sin(ge)*Pe*.72]];if(J){let Le=be.map(De=>De*(me%2?1:.82));de.poly([Ee[0],J[0],J[1],Ee[1]],te.canvas,Le),de.poly([Ee[1],J[1],[0,Ce+Ae,0]],te.canvas,Le)}J=Ee}}Me++,Me%9===0&&s.push([w,Ce+1,le,.35,5])}return Me},_=A=>{let U=A.p.map(Me=>Me[0]),$=A.p.map(Me=>Me[1]),Q=(Math.min(...U)+Math.max(...U))/2,oe=(Math.min(...$)+Math.max(...$))/2,ie=Math.hypot(Math.max(...U)-Q,Math.max(...$)-oe),re=(A.r||0)*Math.PI/180,he=[[.75,.75,.74],[.12,.12,.13],[.4,.42,.44],[.45,.05,.04],[.06,.12,.28],[.62,.6,.55]],ce=0;for(let Me=-ie;Me<ie;Me+=Math.round((Me+ie)/8)%2?11:5.2)for(let pe=-ie;pe<ie;pe+=2.75){let se=Q+pe*Math.cos(re)-Me*Math.sin(re),Ie=oe+pe*Math.sin(re)+Me*Math.cos(re);if(ce>=(A.max||700)||!Du(A.p,se,Ie)||h()<.22||Math.abs(se)<552&&Math.abs(Ie)<632&&(!i.treeFree(se,Ie,1.8)||i.lvAt(se,Ie)>t(se,Ie)-.1))continue;let Ue=u(se,Ie).at(se,0,Ie,A.r||0),G=i.yAt(se,Ie)+.04,w=he[Math.floor(h()*6)];Ue.box(0,G+.26,0,1.78,.62,4.2,te.metal,w),Ue.box(0,G+.88,-.25,1.5,.52,2.2,te.glass,[.05,.06,.07],"t"),Ue.poly([[-.75,G+1.4,.85],[.75,G+1.4,.85],[.75,G+1.4,-1.35],[-.75,G+1.4,-1.35]],te.metal,w),ce++}return ce},d=A=>{let U=u(A.x,A.z).at(A.x,0,A.z,A.r),$=i.yAt(A.x,A.z),Q=A.w||7;for(let oe of[-1,1])p(U,oe*Q/2,0,$-.2,$+4.6,.7);V(U,[-Q/2-.3,$+4.5,0],[Q/2+.3,$+4.5,0],.7),U.box(0,$+3.45,0,Q-.8,1.05,.1,te.canvas,ti[A.hue||0]);for(let oe=0;oe<5;oe++)U.box((oe-2)*(Q-2)/5,$+3.7,.09,.7,.5,.06,te.lamp,[1,.72,.36]);b(U,0,$+3,0,1.6,13)},M=A=>{for(let U=0;U<A.n;U++){let $=u(A.x,A.z).at(A.x,0,A.z,A.r),Q=(U-(A.n-1)/2)*4.1,oe=$.p(Q,0,0);if(i.lvAt(oe[0],oe[2])>t(oe[0],oe[2])||i.wall(oe[0],oe[2],1.6)||!i.treeFree(oe[0],oe[2],1)||i.pathGap(oe[0],oe[2])<3)continue;let ie=i.yAt(oe[0],oe[2]),re=U%2?ti[(U+(A.hue||0))%5]:et.cloth;for(let Me of[-1.8,1.8])for(let pe of[-1.4,1.4])$.post(Q+Me,pe,ie,ie+2.5,.04,te.metal,et.white,4);let he=[[Q-2,ie+2.4,1.6],[Q+2,ie+2.4,1.6],[Q+2,ie+2.4,-1.6],[Q-2,ie+2.4,-1.6]],ce=[Q,ie+3.4,0];for(let Me=0;Me<4;Me++){let pe=[he[Me],he[(Me+1)%4],ce];$.poly(pe,te.canvas,re),$.poly(pe.slice().reverse(),te.canvas,re)}$.box(Q,ie,1.1,3.4,1.02,.55,te.wood,et.wood),b($,Q,ie+2.2,0,.9,6)}},R=(A,U,$)=>{let Q=U/2;for(let oe=1;oe<A.length;oe++){let ie=A[oe-1],re=A[oe],he=Math.hypot(re[0]-ie[0],re[1]-ie[1])||1e-6;for(;Q<=he;)$(ie[0]+(re[0]-ie[0])*Q/he,ie[1]+(re[1]-ie[1])*Q/he,Math.atan2(re[0]-ie[0],-(re[1]-ie[1]))),Q+=U;Q-=he}},L=A=>R(A.p,A.gap||5,(U,$,Q)=>{let oe=u(U,$).at(U,0,$,Q*180/Math.PI),ie=t(U,$),re=A.w||1.55,he=2.05,ce=22,Me=se=>{let Ie=se/ce;return Ie<.28?[-re,ie+he*Ie/.28,0]:Ie>.72?[re,ie+he*(1-Ie)/.28,0]:[-re*Math.cos((Ie-.28)/.44*Math.PI),ie+he+re*.86*Math.sin((Ie-.28)/.44*Math.PI),0]},pe=null;for(let se=0;se<=ce;se++){let Ie=Me(se);if(pe){oe.bar(pe,Ie,.13,te.wood,[.17,.13,.07],5);let Ue=[(pe[0]+Ie[0])/2,(pe[1]+Ie[1])/2,0];for(let G=0;G<9;G++){let w=h()*6.28,le=(h()-.5)*1.2,fe=.34+h()*.42,de=Math.cos(w)*fe,Ce=Math.sin(w)*fe*.7,Pe=le*fe+.05,be=.55+h()*.6,Ae=[.4*be,.33*be,.19*be],J=.028+h()*.02,me=[Ue[0]+de,Ue[1]+Pe,Ce],ge=[-Ce/fe*J,J*.8,de/fe*J],Ee=[[Ue[0]-ge[0],Ue[1]-ge[1],-ge[2]],[Ue[0]+ge[0],Ue[1]+ge[1],ge[2]],me];oe.poly(Ee,te.canvas,Ae),oe.poly(Ee.slice().reverse(),te.canvas,Ae)}for(let G of[-1,1]){let w=[pe[0]*.93,pe[1]-.02,G*.15],le=[Ie[0]*.93,Ie[1]-.02,G*.15];oe.bar(w,le,.022,te.lamp,[1,.86,.55],4)}}pe=Ie}b(oe,0,ie+2.3,0,.85,6.5,[1,.84,.55]),b(oe,0,ie+.9,0,.5,4.5,[1,.84,.55])}),ee=A=>{let[U,$]=[A.a,A.b],Q=u(U[0],U[1]).at(0,0,0,0),oe=A.h||3.9;for(let ie of[U,$])A.free||Q.post(ie[0],ie[1],t(ie[0],ie[1]),t(ie[0],ie[1])+oe,.05,te.wood,et.wood,5);I(Q,[U[0],t(...U)+oe,U[1]],[$[0],t(...$)+oe,$[1]],.7,Math.max(8,Math.round(Math.hypot(U[0]-$[0],U[1]-$[1])/.75)))},X=A=>{for(let U=1;U<A.p.length;U++){let $=A.p[U-1],Q=A.p[U],oe=Math.hypot(Q[0]-$[0],Q[1]-$[1])||1,ie=-(Q[1]-$[1])/oe*A.w/2,re=(Q[0]-$[0])/oe*A.w/2,he=Math.max(1,Math.round(oe/.45)),ce=u($[0],$[1]).at(0,0,0,0);for(let Me of[-1,1])for(let pe=0;pe<he;pe++){let se=(pe+.5)/he,Ie=$[0]+(Q[0]-$[0])*se+ie*Me,Ue=$[1]+(Q[1]-$[1])*se+re*Me,G=i.under($[0]+(Q[0]-$[0])*se,$[1]+(Q[1]-$[1])*se).g,w=G+(A.y||1.02)-.1*Math.sin(pe*1.1)**2;ce.box(Ie,w,Ue,.032,.032,.032,te.lamp,[1,.8,.45]),pe%7===3&&b(ce,Ie,w,Ue,.42,5,[1,.8,.45])}}},z=A=>{if(i.pathGap(A.x,A.z)<2.5)return;let U=u(A.x,A.z).at(A.x,0,A.z,A.r),$=t(A.x,A.z),Q=A.w||3.2;for(let ie of[-1,1])for(let re of[-1,1])U.post(ie*Q/2,re*1.1,$-.1,$+2.5,.06,te.wood,et.wood,4);U.box(0,$,1.05,Q,1.02,.09,te.wood,[.4,.25,.12]),U.box(0,$+1.02,1,Q+.12,.06,.42,te.wood,[.48,.32,.17]),U.box(0,$,-1.1,Q,2.4,.06,te.wood,[.42,.28,.15]);for(let ie of[-1,1])U.box(ie*Q/2,$,0,.06,1.05,2.1,te.wood,[.4,.26,.13]);let oe=[[-Q/2-.3,$+2.45,1.5],[Q/2+.3,$+2.45,1.5],[Q/2+.3,$+2.85,-1.4],[-Q/2-.3,$+2.85,-1.4]];U.poly(oe,te.wood,[.36,.23,.12]),U.poly(oe.slice().reverse(),te.wood,[.3,.19,.1]);for(let ie=0;ie<9;ie++)U.box((ie/8-.5)*Q,$+2.36-.05*(ie%2),1.46,.07,.08,.07,te.lamp,[1,.76,.4]);for(let ie=0;ie<7;ie++)U.box((ie/6-.5)*Q*.9,$+1.1,1.18,.05,.05,.05,te.lamp,[1,.8,.46]);b(U,0,$+2.1,.6,1.1,7),a.push({x:A.x,z:A.z,w:Q,d:2.4,r:A.r})},x=A=>{for(let[U,$,Q]of A){let oe=u(U,$).at(U,0,$,Q),ie=t(U,$)+.03,re=[[.62,.18,.12],[.1,.3,.36],[.7,.46,.12]][Math.floor(Math.abs(U*7+$))%3];oe.poly([[-1.5,ie,1.2],[1.5,ie,1.2],[1.5,ie,-1.2],[-1.5,ie,-1.2]],te.canvas,re),oe.box(0,ie+.26,0,1.3,.05,.7,te.wood,[.5,.34,.18]);for(let he of[-.55,.55])for(let ce of[-.25,.25])oe.box(he,ie,ce,.05,.27,.05,te.wood,[.4,.26,.13]);for(let[he,ce]of[[-.4,.75],[.4,.75],[-.4,-.75],[.4,-.75]])oe.box(he,ie,ce,.42,.1,.42,te.canvas,[.74,.66,.5]);oe.box(.2,ie+.31,0,.11,.17,.11,te.lamp,[1,.7,.34]),b(oe,.2,ie+.6,0,.6,4)}},g=A=>{for(let[U,$,Q]of A.p){let oe=i.aside(U,$,1.1);if(!oe)continue;let[ie,re]=oe,he=u(ie,re).at(ie,0,re,Q||0),ce=t(ie,re);he.box(0,ce+.72,0,1.7,.05,.76,te.wood,[.5,.34,.18]);for(let Me of[-1,1]){he.box(0,ce+.42,Me*.72,1.6,.05,.26,te.wood,[.48,.32,.17]);for(let pe of[-1,1])he.bar([Me*.62,ce,pe*.34],[Me*.62,ce+.74,-pe*.3],.045,te.wood,[.42,.28,.15],4);he.box(Me*.55,ce,.72,.06,.42,.2,te.wood,et.wood),he.box(Me*.55,ce,-.72,.06,.42,.2,te.wood,et.wood)}he.box(0,ce+.77,0,.09,.12,.09,te.lamp,[1,.7,.34])}},y=A=>{for(let U=0;U<A.n;U++){let $=u(A.x,A.z).at(A.x,0,A.z,A.r),Q=(U-(A.n-1)/2)*1.22,oe=$.p(Q,0,0);if(i.lvAt(oe[0],oe[2])>t(oe[0],oe[2])||i.wall(oe[0],oe[2],.8)||!i.treeFree(oe[0],oe[2],.5))continue;let ie=i.yAt(oe[0],oe[2]),re=U%4===3?[.42,.46,.48]:[.05,.2,.34];$.box(Q,ie,0,1.12,2.2,1.12,te.canvas,re),$.box(Q,ie+.12,.57,.72,1.86,.04,te.canvas,[.62,.66,.66]),$.box(Q,ie+2.2,0,1.18,.12,1.18,te.canvas,[.7,.72,.7]),(U===0||U===A.n-1)&&b($,Q,ie+2.4,.8,.7,6)}},P=A=>{{let he=i.aside(A.x,A.z,2.4);if(!he)return;A={...A,x:he[0],z:he[1]}}let U=u(A.x,A.z).at(A.x,0,A.z,A.r),$=i.yAt(A.x,A.z);if(i.lvAt(A.x,A.z)>t(A.x,A.z)||!i.treeFree(A.x,A.z,1.2)||i.wall(A.x,A.z,2))return;for(let he of[-2,2])for(let ce of[-1.6,1.6])U.post(he,ce,$,$+2.5,.05,te.metal,et.white,4);let Q=[[-2.2,$+2.4,1.8],[2.2,$+2.4,1.8],[2.2,$+2.4,-1.8],[-2.2,$+2.4,-1.8]],oe=[0,$+3.7,0],ie=[.86,.86,.84];for(let he=0;he<4;he++){let ce=[Q[he],Q[(he+1)%4],oe];U.poly(ce,te.canvas,ie),U.poly(ce.slice().reverse(),te.canvas,ie)}U.box(0,$,-1.75,4.2,2.4,.05,te.canvas,ie);for(let he of[-1,1])U.box(he*2.1,$,-.2,.05,2.4,3,te.canvas,ie);let re=[.72,.03,.03];U.box(0,$+1.95,1.86,.9,.26,.06,te.canvas,re),U.box(0,$+1.63,1.86,.26,.9,.06,te.canvas,re),U.box(0,$+.45,-.4,.8,.12,2,te.canvas,[.5,.56,.6]),b(U,0,$+2.2,1.2,1.3,8,[1,.95,.85])},N=A=>{let U=[];for(let oe=1;oe<A.p.length;oe++){let ie=A.p[oe-1],re=A.p[oe],he=Math.max(1,Math.round(Math.hypot(re[0]-ie[0],re[1]-ie[1])/5));for(let ce=oe>1?1:0;ce<=he;ce++)U.push([ie[0]+(re[0]-ie[0])*ce/he,ie[1]+(re[1]-ie[1])*ce/he])}let $=(A.w||2.6)/2+.5,Q=[null,null];U.forEach((oe,ie)=>{let re=U[Math.max(ie-1,0)],he=U[Math.min(ie+1,U.length-1)],ce=Math.hypot(he[0]-re[0],he[1]-re[1])||1,Me=-(he[1]-re[1])/ce*$,pe=(he[0]-re[0])/ce*$,se=u(oe[0],oe[1]).at(0,0,0,0);[-1,1].forEach((Ie,Ue)=>{let G=oe[0]+Me*Ie,w=oe[1]+pe*Ie,le=i.under(G,w);if(le.w>le.g+.05){Q[Ue]=null;return}let fe=le.g;se.post(G,w,fe,fe+1.5,.03,te.wood,et.wood,4);let de=[G,fe+1.45,w];if(Q[Ue]){let Ce=Q[Ue];for(let Pe=1;Pe<12;Pe++){let be=Pe/12;se.box(Ce[0]+(de[0]-Ce[0])*be,Ce[1]+(de[1]-Ce[1])*be-.34*4*be*(1-be)-.03,Ce[2]+(de[2]-Ce[2])*be,.05,.06,.05,te.lamp,[1,.72,.36])}}Q[Ue]=de}),s.push([oe[0],1,oe[1],.85,6])})},q=A=>{let U=u(A.x,A.z).at(A.x,0,A.z,0),$=i.yAt(A.x,A.z);for(let Q=0;Q<9;Q++){let oe=Q/9*6.283;U.box(Math.cos(oe)*.75,$,Math.sin(oe)*.75,.34,.22,.34,te.stone,[.3,.29,.27])}for(let Q=0;Q<5;Q++){let oe=Q/5*6.283;U.bar([Math.cos(oe)*.5,$+.05,Math.sin(oe)*.5],[0,$+.62,0],.07,te.wood,[.16,.1,.06],5)}{let Q=A.big?1.9:1;if(A.big)for(let oe=0;oe<8;oe++){let ie=oe/8*6.283+.3;U.bar([Math.cos(ie)*.95,$+.05,Math.sin(ie)*.95],[0,$+1.35,0],.09,te.wood,[.16,.1,.06],5)}U.cone(.3*Q,$+.12,.85*Q,te.lamp,[1,.55,.16],7),U.cone(.17*Q,$+.2,1.25*Q,te.lamp,[1,.74,.3],6)}for(let Q=0;Q<10;Q++){let oe=Q/10*6.283+.2,ie=3.6+Q%2*.5;U.box(Math.cos(oe)*ie,$,Math.sin(oe)*ie,.9,.38,.34,te.wood,et.wood)}s.push([A.x,1,A.z,A.big?2.4:1.6,A.big?17:11,[1,.46,.14]])},W=A=>{for(let[U,$]of A){let Q=i.under(U,$);if(Q.w<Q.g)continue;let oe=u(U,$).at(U,0,$,0);oe.cone(.5,Q.w-.02,.55,te.canvas,[.92,.26,.03],9),oe.cone(.5,Q.w+0,-.25,te.canvas,[.92,.26,.03],9)}};e.keep=e.keep||[];let C={};for(let A of e.stages||[])F(A);for(let A of e.camps||[])C[A.id]=E(A);for(let A of e.cars||[])C[A.id]=_(A);for(let A of e.gates||[])d(A);for(let A of e.paths||[])N(A);for(let A of e.fires||[])q(A);e.buoys&&W(e.buoys);for(let A of e.stalls||[])M(A);for(let A of e.cabins||[])y(A);for(let A of e.arches||[])L(A);for(let A of e.festoons||[])ee(A);for(let A of e.rails||[])X(A);for(let A of e.huts||[])z(A);e.tables&&g({p:e.tables}),e.mats&&x(e.mats);for(let A of e.aid||[])P(A);let O=new Kt,Z=new Kt,S=new Kt,B=i.body.add(n);i.meshParts(n,O,Z,S);let k=[],D=[],j=[];for(let[A,U,$,Q]of T){let oe=($*2.4+A[0])%6.28,ie=[Math.cos(oe)*(.2+.16*($%3)),1,Math.sin(oe)*(.2+.16*($%3))],re=34*Q+10;for(let he=0;he<2;he++){let ce=he?[1,0,0]:[0,0,1],Me=.16,pe=3.4*Q+1.5,se=[[A[0]-ce[0]*Me,A[1],A[2]-ce[2]*Me],[A[0]+ce[0]*Me,A[1],A[2]+ce[2]*Me],[A[0]+ie[0]*re+ce[0]*pe,A[1]+re,A[2]+ie[2]*re+ce[2]*pe],[A[0]+ie[0]*re-ce[0]*pe,A[1]+re,A[2]+ie[2]*re-ce[2]*pe]],Ie=[[-1,0],[1,0],[1,1],[-1,1]];for(let Ue of[0,1,2,0,2,3])k.push(...se[Ue]),D.push(...U),j.push(...Ie[Ue],$+A[0]*.1)}}let ne=null;if(k.length){let A=new vt;A.setAttribute("position",new gt(k,3)),A.setAttribute("col",new gt(D,3)),A.setAttribute("ru",new gt(j,3)),A.computeBoundingSphere();let U=new ut({glslVersion:Lt,transparent:!0,depthWrite:!1,side:Rt,blending:ys,blendSrc:Oi,blendDst:Oi,blendEquation:Pn,uniforms:Object.assign({uMove:{value:o?0:1}},i.U),vertexShader:Tt+"in vec3 col,ru;uniform float uMove;out vec3 vC,vR;void main(){vec3 p=position;float a=ru.y*uMove;p.x+=sin(uTime*.35+ru.z*2.)*6.*a;p.z+=cos(uTime*.29+ru.z*3.)*6.*a;vC=col;vR=ru;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Tt+"in vec3 vC,vR;layout(location=0) out vec4 oC;void main(){float e=1.-abs(vR.x);float a=e*e*pow(1.-vR.y,1.6)*uNight*1.15;oC=vec4(sqrt(vC)*a,0.);}"});ne=new ht(A,U),ne.renderOrder=30,ne.matrixAutoUpdate=!1,O.add(ne)}i.scene.add(O),i.shadowNear.add(Z),i.shadowFar.add(S);let K={count:C,lights:s,show(A){O.visible=Z.visible=S.visible=B.on=A;for(let U of a){let $=i.solids.indexOf(U);A&&$<0&&i.solids.push(U),!A&&$>=0&&i.solids.splice($,1)}i.lampMap(A?s:[]),i.env.redo(),i.touched()},ray:ne};return K.show(!1),K}var Yi=i=>document.querySelector(i),At=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},Jg=[["January","February","March","April","May","June","July","August","September","October","November","December"],["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]],Uu=()=>{let i=/[?&]today=(\d{4}-\d\d-\d\d)(?:T(\d\d:\d\d))?/.exec(location.search);if(i)return[i[1],i[2]||"12:00"];try{let e={};for(let t of new Intl.DateTimeFormat("en-US",{timeZone:"America/Mexico_City",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date))e[t.type]=t.value;return[`${e.year}-${e.month}-${e.day}`,`${e.hour}:${e.minute}`]}catch{let e=new Date(Date.now()-216e5).toISOString();return[e.slice(0,10),e.slice(11,16)]}},jg=()=>Uu()[0],xo=i=>Date.parse(i+"T00:00:00Z")/864e5;function $l(i,e){let t=Yi("#ev"),n=Yi("#evh"),s=Yi("#evtext"),a=Yi("#evback"),r=Yi("#evb"),o=Yi("#evbar"),l={active:null,page:null},h=new Map,f=null,m=null,u=E=>E==null?"":typeof E=="string"?E:E[e.lang()]??E[0],b=E=>{let _=e.lang(),[d,M,R]=E.from.split("-").map(Number),[L,ee,X]=E.to.split("-").map(Number),z=Jg[_];if(E.from===E.to)return _?`${R} de ${z[M-1]} de ${d}`:`${R} ${z[M-1]} ${d}`;if(M===ee&&d===L)return _?`${R} al ${X} de ${z[ee-1]} de ${L}`:`${R} to ${X} ${z[ee-1]} ${L}`;let x=d===L?"":_?` de ${d}`:` ${d}`;return _?`${R} de ${z[M-1]}${x} al ${X} de ${z[ee-1]} de ${L}`:`${R} ${z[M-1]}${x} to ${X} ${z[ee-1]} ${L}`},c=E=>{let[_,d]=Uu(),M=xo(_),R=E.till&&E.till<E.at;for(let L=xo(E.from);L<=xo(E.to);L++){let ee=new Date(L*864e5).toISOString().slice(0,10);if((E.off||[]).includes(ee))continue;let X=R?L+1:L;if(!(X<M||X===M&&E.till&&d>=E.till))return{k:L,on:L<M||L===M&&(!E.at||d>=E.at)}}return null},I=E=>{let _=e.lang(),d=c(E);if(!d)return"";let M=d.k-xo(jg());return d.on&&(E.at||E.from!==E.to)?["On now","Ahora"][_]:M<=0?["Today","Hoy"][_]:M===1?["Tomorrow","Ma\xF1ana"][_]:_?`Faltan ${M} d\xEDas`:`In ${M} days`},v=()=>_a.filter(c).sort((E,_)=>E.from<_.from?-1:1),p=()=>v()[0],V=(E,_,d,M)=>{let R=At("button","evrow"),L=At("span");return R.append(At("b","",E)),d&&L.append(At("span","when",d+". ")),L.append(_||""),R.append(L),R.onclick=M,R},Y=(E,_)=>{for(let d of _||[]){if(d.h&&E.append(At("h3","",u(d.h))),d.p&&E.append(At("p","",u(d.p))),d.ul){let M=At("ul");for(let R of d.ul)M.append(At("li","",u(R)));E.append(M)}if(d.dl){let M=At("dl",d.dl.some(([R,L])=>u(L).length>70)?"tall":"");for(let[R,L]of d.dl)M.append(At("dt","",u(R)),At("dd","",u(L)));E.append(M)}if(d.go&&!e.flat){let M=At("div","acts");for(let R of d.go){let L=e.places.find(X=>X.id===R);if(!L)continue;let ee=At("button","",(e.lang()?L.es:L.en).n);ee.onclick=()=>e.pick(L),M.append(ee)}E.append(M)}if(d.more){let M=At("details");M.append(At("summary","",u(d.more))),Y(M,d.in),E.append(M)}if(d.links){let M=At("div","acts");for(let[R,L]of d.links){let ee=At("a","",u(L));ee.href=R,ee.target="_blank",ee.rel="noopener",M.append(ee)}E.append(M)}d.src&&E.append(At("p","src",u(d.src)))}},T=E=>{try{history.replaceState(null,"",E?"#"+E:location.pathname+location.search)}catch{}},F=E=>{let _=l.page;if(_){if(s.replaceChildren(),a.hidden=_==="all",t.querySelector("header").classList.toggle("sub",_!=="all"),_==="all"){n.textContent=e.t("events");let d=v();d.length||s.append(At("p","",e.t("evnone")));for(let M of d)s.append(V(u(M.name),`${b(M)}${M.hours?". "+u(M.hours):""}`,I(M),()=>l.show(M.id)));for(let M of Yl){s.append(At("h3","",u(M.title)));for(let R of M.pages)s.append(V(u(R.name),u(R.sub),"",()=>l.show(R.id)))}}else{let d=l.find(_);if(n.textContent=u(d.name),d.from&&s.append(At("p","when",[b(d),u(d.hours),I(d)].filter(Boolean).join(". "))),d.pins&&!e.flat){let M=At("div","acts"),R=At("button","main",l.active===d?e.t("evsee"):e.t("evmap"));if(R.onclick=()=>{l.put(d),l.hide()},M.append(R),d.tickets){let L=At("a","",e.t("evtick"));L.href=d.tickets,L.target="_blank",L.rel="noopener",M.append(L)}s.append(M)}else if(d.tickets){let M=At("div","acts"),R=At("a","",e.t("evtick"));R.href=d.tickets,R.target="_blank",R.rel="noopener",M.append(R),s.append(M)}Y(s,d.body)}s.scrollTop=0,E&&n.focus({preventScroll:!0})}};return l.show=(E,_=!0)=>{l.page=E,e.openList(!1),e.pick(null,{quiet:1}),document.body.classList.add("ev"),r.setAttribute("aria-expanded","true"),F(_),T(E==="all"?l.active?.id:E),e.touched()},l.hide=()=>{l.page&&(l.page=null,document.body.classList.remove("ev"),r.setAttribute("aria-expanded","false"),T(l.active?.id),e.layout())},l.put=(E,_=!0)=>{l.active===E&&!_||(m&&l.active?.light&&i.env.name!==l.active.light&&(m=null),l.active=E,E&&e.enter(),document.body.classList.toggle("evon",!!E),E?(i.nav.mode!=="map"&&i.nav.toMap(),f?.show(!1),f=null,E.set&&(h.has(E.id)||h.set(E.id,Nu(i,typeof E.set=="function"?E.set(i):E.set)),f=h.get(E.id),f.show(!0)),e.course(E.course?E.course(i):null),E.light&&i.env.name!==E.light?(m=m||i.env.name,e.light(E.light)):!E.light&&m&&(e.light(m),m=null),_&&E.view&&i.nav.flyTo(...innerWidth<innerHeight&&E.viewTall||E.view),T(E.id)):(f?.show(!1),f=null,e.course(null),m&&(e.light(m),m=null),T("")),l.words(),e.layout(),i.touched())},l.words=()=>{let E=p();r.querySelector("small").textContent=E?`${u(E.short||E.name)}, ${I(E).toLowerCase()}`:"",l.active&&(o.querySelector("b").textContent=u(l.active.name),o.querySelector("span").textContent=u(l.active.note)||b(l.active));let _=s.scrollTop,d=[...s.querySelectorAll("details")].map(M=>M.open);F(!1),[...s.querySelectorAll("details")].forEach((M,R)=>{M.open=!!d[R]}),s.scrollTop=_},l.find=E=>_a.find(_=>_.id===E)||Yl.flatMap(_=>_.pages).find(_=>_.id===E),l.tag=E=>{let _=l.find(E);return u(_.tag)||u(_.name)},r.onclick=()=>l.page?l.hide():l.show("all"),Yi("#evx").onclick=()=>{l.hide(),r.focus()},a.onclick=()=>l.show("all"),o.querySelector(".off").onclick=()=>{e.pick(null),l.put(null)},o.querySelector(".more").onclick=o.querySelector(".name").onclick=()=>l.show(l.active.id),l.fest=()=>f,l}var Rs=[...go,..._a.flatMap(i=>(i.pins||[]).map(e=>({...e,ev:i.id})))],je=i=>document.querySelector(i),kt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},ba=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Fu={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},Kg={estacionamiento:"P",enfermeria:"+",banos_pa:"WC",banos_av:"WC",banos_camp:"WC"},qn=i=>Kg[i.id]||i.sg||"";function ku(){let i,e=(Fu.get("estacas-lang")||navigator.language||"en").slice(0,2)==="es"?1:0,t=null,n=null,s=!0,a=!0,r=null,o={},l=0,h=0,f=!1,m=X=>ou[X][e],u=X=>(e?X.es:X.en).n,b=document.body,c=()=>matchMedia("(pointer:coarse)").matches,I=()=>innerWidth<760,v={},p=je("#load"),V=je("#load i"),Y=je("#load p"),T=je("#card"),F=je("#panel"),E=je("#list"),_=je("#find"),d=je("#labels"),M=je("#hint"),R=()=>{document.documentElement.lang=e?"es":"en",document.title=e?"Las Estacas, mapa en 3D":"Las Estacas, 3D map";for(let z of document.querySelectorAll("[data-t]"))z.textContent=m(z.dataset.t);for(let z of document.querySelectorAll("[data-l]")){let x=m(z.dataset.l);z.setAttribute("aria-label",x),z.title=x}_.placeholder=m("find"),_.setAttribute("aria-label",m("find"));let X=je("#lang");X.textContent=e?"English":"Espa\xF1ol",X.lang=e?"en":"es"};v.progress=X=>{V.style.transform=`scaleX(${X})`,p.setAttribute("aria-valuenow",Math.round(X*100))},v.slow=()=>{f||(Y.textContent=m("slow"))},v.fail=X=>{if(f=!0,b.classList.add("failed"),b.classList.remove("ready"),p.hidden=!1,Y.textContent=m(X),X!=="nogl"){let x=je("#again");x.hidden=!1,x.textContent=m("again"),x.onclick=()=>location.reload(),x.focus()}let z=je("#site0");if(z.hidden=!1,z.textContent=m("off_site"),X==="nogl"){let x=()=>{},g=je("#guide0"),y=$l({nav:{mode:"map",toMap:x,flyTo:x},env:{name:"day"},touched:x},{lang:()=>e,t:m,pick:x,openList:x,layout:x,enter:x,places:[],touched:x,light:x,course:x,flat:1}),P=()=>{let N=location.hash.slice(1);y.find(N)&&y.show(N)};b.classList.add("flat"),g.hidden=!1,g.textContent=m("guide0"),g.onclick=()=>y.show("all"),addEventListener("hashchange",P),P()}};let L=X=>{M.textContent=m(X),M.classList.add("on"),clearTimeout(l),l=setTimeout(()=>M.classList.remove("on"),7e3)},ee=(X,z)=>{o[X]||(o[X]=1,L(z))};return R(),v.ready=X=>{i=X;let z=i.nav,x=new ve,g=J=>{let me=oe.active;return J.ev?!!me&&me.id===J.ev:!me||!me.only||me.only.includes(J.id)},y=Rs.map(J=>{let me=kt("div","pin "+J.c+(qn(J)?" sign"+(J.sg==="~"?" drop":""):"")),ge=kt("i","",qn(J)==="~"?"":qn(J)),Ee=kt("span");me.append(ge,Ee),d.append(me);let Le=i.topAt(J.x,J.z),De=0;for(let ae of i.site.B)Math.hypot(ae.x-J.x,ae.z-J.z)<Math.max(ae.w,ae.d)*.55&&(De=Math.max(De,ae.h+3));let ke=Math.max(i.hAt(J.x,J.z),i.under(J.x,J.z).w);return{p:J,e:me,s:Ee,g:ke,hi:ke+Math.max(J.c==="water"?1:2.5,Math.min(Math.max(Le*.9,De),15)),lo:ke+(J.c==="water"?1.1:3.4),x:0,y:0,w:0,on:0,txt:!1}}),P=()=>{for(let J of y)J.s.textContent=u(J.p),J.w=0;requestAnimationFrame(()=>{for(let J of y)J.w=J.s.offsetWidth+(qn(J.p)?34:26)})};P();let N=[...document.querySelectorAll(".sheet:not(dialog)")],q=()=>{let J=z.mode,me=z.state(),ge=J==="map"?me.d:me.fly?Math.max(60,me.h*2.2):60,Ee=t?0:ge>1500?10:ge>950?9:ge>560?7:ge>330?5:ge>170?2:0,Le=[];for(let ae of N)if(ae.offsetWidth){let Se=ae.getBoundingClientRect();Se.width&&Le.push([Se.left,Se.top,Se.right,Se.bottom])}let De=[...y].sort((ae,Se)=>(Se.p===n?99:0)-(ae.p===n?99:0)+(Se.p.p+(Se.txt?1.5:0))-(ae.p.p+(ae.txt?1.5:0))),ke=ae=>Le.some(Se=>ae[0]<Se[2]&&ae[2]>Se[0]&&ae[1]<Se[3]&&ae[3]>Se[1]);for(let ae of De){let Se=ae.p,_e=s&&!z.wet&&ae.vis&&(g(Se)||Se===n||t&&Se.c===t)&&(!t||Se.c===t||Se===n);J!=="map"&&ae.dist>(Se===n?900:me.fly?Math.max(150,me.h*5):150)&&(_e=!1);let Ne=!1;if(_e){let Fe=[ae.x-11,ae.y-11,ae.x+11,ae.y+11],Re=ae.x+ae.w>innerWidth-6&&ae.x-ae.w>0,ze=Re?[ae.x-ae.w+4,ae.y-13,ae.x+11,ae.y+13]:[ae.x-11,ae.y-13,ae.x+ae.w-4,ae.y+13];ae.fl=Re,(Se.p>=Ee||Se===n)&&!ke(Se===n?Fe:ze)?(Ne=!0,Le.push(ze),ae.box=ze):Se.p>=Ee-4&&!ke(Fe)?(Le.push(Fe),ae.box=Fe):_e=!1}ae.on=_e,ae.txt=Ne,ae.e.className="pin "+Se.c+(qn(Se)?" sign"+(qn(Se)==="~"?" drop":""):"")+(_e?" on":"")+(Ne?" txt":"")+(ae.fl?" flip":"")+(Se===n?" sel":"")}},W=()=>{let J=i.camera,me=z.mode==="map",ge=innerWidth,Ee=innerHeight,Le=me&&z.state().d>200;for(let De of y)x.set(De.p.x,me?Le?De.hi:Math.min(De.hi,De.g+7):De.lo,De.p.z),De.dist=x.distanceTo(J.position),x.project(J),De.vis=x.z<1&&x.z>-1&&Math.abs(x.x)<1.05&&Math.abs(x.y)<1.05,De.x=(x.x+1)*ge/2,De.y=(1-x.y)*Ee/2,De.on&&(De.e.style.transform=`translate(${De.x.toFixed(1)}px,${De.y.toFixed(1)}px)`)},C=(J,me)=>y.find(ge=>ge.on&&ge.box&&J>ge.box[0]-7&&J<ge.box[2]+5&&me>ge.box[1]-8&&me<ge.box[3]+8);i.canvas.addEventListener("pointermove",J=>{J.pointerType==="mouse"&&!J.buttons&&(i.canvas.style.cursor=C(J.clientX,J.clientY)?"pointer":"")});let O=J=>J<1e3?Math.round(J/10)*10+" m":(J/1e3).toFixed(1)+" km",Z=go.find(J=>J.id==="taquilla"),S=null,B=()=>{r=null,i.small.route.visible=i.small.routeX.visible=!1,S&&(r=S,k())},k=()=>{if(!r)return;let J=z.mode==="map"?z.state().d:30,me=Math.min(Math.max(J*.0042,.42),4.2),ge=r.p,Ee=[],Le=[],De=[],ke=0;for(let ae=0;ae<ge.length;ae++){let Se=ge[Math.max(ae-1,0)],_e=ge[Math.min(ae+1,ge.length-1)],Ne=Math.hypot(_e[0]-Se[0],_e[1]-Se[1])||1,Fe=-(_e[1]-Se[1])/Ne*me,Re=(_e[0]-Se[0])/Ne*me;ae&&(ke+=Math.hypot(ge[ae][0]-ge[ae-1][0],ge[ae][1]-ge[ae-1][1]));let ze=i.under(ge[ae][0],ge[ae][1]).g,Oe=r.course?Math.max(i.lvAt(ge[ae][0],ge[ae][1]),ze)+.1:Math.max(ze,i.hAt(ge[ae][0],ge[ae][1]))+.14;for(let Ze of[-1,1])Ee.push(ge[ae][0]+Fe*Ze,Oe,ge[ae][1]+Re*Ze),Le.push(Ze,ke/Math.max(me*2.2,1));if(ae){let Ze=ae*2;De.push(Ze-2,Ze-1,Ze,Ze-1,Ze+1,Ze)}}for(let ae of[i.small.route,i.small.routeX]){ae.geometry.dispose();let Se=new vt;Se.setAttribute("position",new gt(Ee,3)),Se.setAttribute("ru",new gt(Le,2)),Se.setIndex(De),ae.geometry=Se,ae.visible=!0}r.w=J},D=0,j="",ne=()=>{let J=s&&!z.wet?n?.ln?n.ln:t==="infra"?Object.keys(va).join():"":"",me=i.small.infra;if(me.visible=!!J,!J)return;let ge=z.mode==="map"?z.state().d:30,Ee=Math.min(Math.max(ge*.0036,.5),5);if(J===j&&Math.abs(Ee/D-1)<.12)return;j=J,D=Ee;let Le=[],De=[],ke=[],ae=[];for(let _e of J.split(","))for(let Ne of va[_e]){let Fe=[];for(let ze=1;ze<Ne.length;ze++){let Oe=Ne[ze-1],Ze=Ne[ze],tt=Math.max(1,Math.ceil(Math.hypot(Ze[0]-Oe[0],Ze[1]-Oe[1])/6));for(let zt=ze>1?1:0;zt<=tt;zt++)Fe.push([Oe[0]+(Ze[0]-Oe[0])*zt/tt,Oe[1]+(Ze[1]-Oe[1])*zt/tt])}let Re=Le.length/3;Fe.forEach((ze,Oe)=>{let Ze=Fe[Math.max(Oe-1,0)],tt=Fe[Math.min(Oe+1,Fe.length-1)],zt=Math.hypot(tt[0]-Ze[0],tt[1]-Ze[1])||1,vn=-(tt[1]-Ze[1])/zt*Ee,_o=(tt[0]-Ze[0])/zt*Ee,bo=Math.max(i.under(ze[0],ze[1]).g,i.lvAt(ze[0],ze[1]))+.3;for(let on of[-1,1])Le.push(ze[0]+vn*on,bo,ze[1]+_o*on),De.push(on,0),ke.push(...jh[_e]);if(Oe){let on=Re+Oe*2;ae.push(on-2,on-1,on,on-1,on+1,on)}})}let Se=new vt;Se.setAttribute("position",new gt(Le,3)),Se.setAttribute("ru",new gt(De,2)),Se.setAttribute("ink",new gt(ke,3)),Se.setIndex(ae),me.geometry.dispose(),me.geometry=Se},K=J=>{if(J.nr)return null;let me=z.state(),ge=z.mode!=="map",Ee=ge?[me.x,me.z]:[-149,-154];if(!ge&&J===Z||J.n||Math.abs(J.z)>640||J.id==="sta_isabel"||J.id==="porton")return null;let Le=i.route(Ee[0],Ee[1],J.x,J.z);return Le&&{...Le,here:ge}},A=()=>{let J=n;if(!J)return;T.replaceChildren();let me=e?J.es:J.en,ge=kt("h2","",me.n),Ee=kt("button","x","\xD7");Ee.setAttribute("aria-label",m("close")),Ee.onclick=()=>Q(null);let Le=kt("p","cat "+J.c,J.c==="event"?["Event","Evento"][e]:Ai[J.c][e]);T.append(Ee,ge,Le,kt("p","",me.t)),J.a&&T.append(kt("p","note",J.a>1?e?`Lugar aproximado, puede variar ${J.a} m.`:`Approximate spot, up to ${J.a} m off.`:m("approx")+"."));let De=kt("div","acts"),ke=r&&r.id===J.id?r:K(J);if(ke){let ae=kt("button","main",r&&r.id===J.id?m("clear"):m(ke.here?"routeh":"route"));ae.onclick=()=>{let _e=!1;if(r&&r.id===J.id?B():(r={...K(J)||ke,id:J.id},k(),_e=z.mode==="map"),A(),$(),_e){let Ne=I()||innerHeight<520,Fe=je("#left").getBoundingClientRect(),Re=T.getBoundingClientRect(),ze=je("#modes").getBoundingClientRect().top;z.fit(r.p,I()?[30,innerHeight<640?74:128,innerWidth-30,Re.top-(innerHeight<640?16:34)]:[Fe.right+40,Ne?76:90,innerWidth-(Ne?90:110),ze-(Ne?20:40)])}T.querySelector(".main")?.focus({preventScroll:!0})},De.append(ae);let Se=kt("span","dist",`${ke.min} ${m("min")}, ${O(ke.len)}`);T.append(Se)}if(Math.abs(J.z)<630&&J.id!=="sta_isabel"){let ae=J.s||[J.x,J.z],Se=i.under(ae[0],ae[1]),_e=J.c==="water"&&J.id!=="buceo"&&J.id!=="rentas"&&J.id!=="asoleadero",Ne=kt("button","",m(_e&&Se.w-Se.g>1.1?"swim":"stand"));Ne.onclick=()=>{let Fe=_e?J.s||[J.x,J.z]:U(J),Re=i.under(Fe[0],Fe[1]);z.walkAt(Fe[0],Fe[1],Fe[2]??J.x,Fe[3]??J.z,_e&&Re.w-Re.g>.3),I()&&Q(null)},De.append(Ne)}T.append(De)},U=J=>{if(J.s)return J.s;let me=null,ge=1e9;for(let Ee of i.site.L)if(Ee.walk)for(let Le=1;Le<Ee.p.length;Le++){let De=Ee.p[Le-1],ke=Ee.p[Le],ae=Math.max(1,Math.ceil(Math.hypot(ke[0]-De[0],ke[1]-De[1])/2));for(let Se=0;Se<=ae;Se++){let _e=De[0]+(ke[0]-De[0])*Se/ae,Ne=De[1]+(ke[1]-De[1])*Se/ae,Fe=Math.abs(Math.hypot(_e-J.x,Ne-J.z)-13);Fe<ge&&!i.blocked(_e,Ne,.6)&&!i.posts.some(Re=>Math.hypot(Re[0]-_e,Re[1]-Ne)<3.5)&&(ge=Fe,me=[_e,Ne])}}return me&&ge<16?me:[J.x,J.z]},$=()=>{I()&&n?z.want=[0,Math.round((T.offsetHeight+78-60)/2)]:z.want=[0,0]};addEventListener("resize",$);let Q=(J,me={})=>{let ge=n;if(n=J,i.clear=J&&J.d<=62?[J.x,Math.max(i.hAt(J.x,J.z),1)+1,J.z,Math.min(Math.max(J.d*.24,9),15)]:null,b.classList.toggle("card",!!J),(!J||ge!==J)&&B(),J&&J.ev&&oe.active?.id!==J.ev&&oe.put(oe.find(J.ev),!1),!me.quiet&&oe.page&&oe.hide(),J?(A(),re(!1),_.blur(),z.mode==="map"&&!me.stay&&z.flyTo(J.x,J.z,Math.max(J.d*(I()?1.5:1.15),34),{az:me.az,y:Math.max(i.hAt(J.x,J.z),i.under(J.x,J.z).w)+1}),ee("card",null)):document.activeElement&&T.contains(document.activeElement)&&i.canvas.focus(),!me.quiet)try{history.replaceState(null,"",J?"#"+J.id:oe.active?"#"+oe.active.id:location.pathname+location.search)}catch{}$(),q();for(let Ee of E.querySelectorAll("button"))Ee.setAttribute("aria-current",Ee._p===J?"true":"false")};o.card=1;let oe=$l(i,{lang:()=>e,t:m,pick:Q,openList:J=>re(J),layout:()=>{he(),q()},enter:()=>{t&&(t=null,Me())},places:Rs,touched:()=>i.touched(),light:J=>Ue(J),course:J=>{!J&&!S||(S=J?{p:J,len:0,id:"~",course:1}:null,B())}}),ie=()=>{let J=location.hash.slice(1);try{J=decodeURIComponent(J)}catch{}if(!J){n&&Q(null),oe.page&&oe.hide(),oe.active&&oe.put(null);return}let me=Rs.find(Ee=>Ee.id===J);if(me){me!==n&&(z.mode!=="map"&&z.toMap(),Q(me));return}let ge=oe.find(J);ge&&oe.active?.id===J&&n&&Q(null),ge&&oe.page!==J&&oe.active?.id!==J&&(ge.set&&oe.put(ge),oe.show(J,!1))};z.onTap=(J,me)=>{let ge=C(J,me);if(ge){Q(ge.p,{stay:z.mode!=="map"});return}if(b.classList.contains("list")){re(!1);return}if(n){Q(null);return}if(z.mode==="map"){let Ee=z.hit(J,me),Le=Math.max(10,z.state().d*.03),De=null,ke=Le;for(let ae of Rs){if(!g(ae))continue;let Se=Math.hypot(ae.x-Ee[0],ae.z-Ee[1]);Se<ke&&(ke=Se,De=ae)}De&&Q(De)}};let re=J=>{b.classList.toggle("list",J),je("#places").setAttribute("aria-expanded",J),J&&(oe.page&&oe.hide(),n&&I()&&Q(null),he())},he=()=>{let J=ba(_.value.trim());E.replaceChildren();let me=0,ge=Le=>{if(!J)return 0;let De=" "+ba(u(Le)),ke=" "+ba(Le.en.n+" "+Le.es.n+" "+Le.id+" "+(Le.k||""));return De.startsWith(" "+J)?0:De.includes(" "+J)?1:ke.includes(" "+J)?2:ke.includes(J)?3:(" "+ba(Ai[Le.c][0]+" "+Ai[Le.c][1]+(qn(Le)?" "+qn(Le):""))).includes(" "+J)?4:J.length>2&&ba(Le.en.t+" "+Le.es.t).includes(J)?5:9},Ee=[];for(let Le in Ai){if(t&&t!==Le&&!J)continue;let De=Rs.filter(ke=>ke.c===Le&&(J||t||g(ke))&&ge(ke)<9).sort((ke,ae)=>ge(ke)-ge(ae)||u(ke).localeCompare(u(ae),e?"es":"en"));De.length&&Ee.push([ge(De[0]),Le,De])}for(let[,Le,De]of Ee.sort((ke,ae)=>ke[0]-ae[0])){let ke=kt("section");ke.append(kt("h3","",Ai[Le][e]));for(let ae of De){me++;let Se=kt("button","row "+Le),_e=kt("i","",qn(ae)==="~"?"":qn(ae)),Ne=kt("span","",u(ae));ae.ev&&Ne.append(kt("small","",oe.tag(ae.ev))),Se.append(_e,Ne),Se._p=ae,Se.setAttribute("aria-current",ae===n?"true":"false"),Se.onclick=()=>{z.mode!=="map"&&z.toMap(),Q(ae)},ke.append(Se)}E.append(ke)}me||E.append(kt("p","none",m("none"))),E.scrollTop=0},ce=je("#chips"),Me=()=>{ce.replaceChildren();for(let J of["",...Object.keys(Ai).filter(me=>me!=="event")]){let me=kt("button",J,J?Ai[J][e]:m("all"));me.setAttribute("aria-pressed",(t||"")===J),me.onclick=()=>{t=J||null,_.value="",Me(),(J||b.classList.contains("list"))&&re(!0),q(),he()},ce.append(me)}};Me(),_.addEventListener("focus",()=>re(!0)),_.addEventListener("input",()=>{t&&_.value.trim()&&(t=null,Me(),q()),re(!0)}),_.addEventListener("keydown",J=>{if(J.key==="Enter"){let me=E.querySelector(".row");me&&me.click()}J.key==="ArrowDown"&&(J.preventDefault(),E.querySelector(".row")?.focus())}),E.addEventListener("keydown",J=>{let me=[...E.querySelectorAll(".row")],ge=me.indexOf(document.activeElement);J.key==="ArrowDown"&&(J.preventDefault(),me[Math.min(ge+1,me.length-1)]?.focus()),J.key==="ArrowUp"&&(J.preventDefault(),ge<=0?_.focus():me[ge-1].focus())}),je("#places").onclick=()=>re(!b.classList.contains("list")),je("#shut").onclick=()=>{re(!1),_.value=""};let pe=()=>{let J=z.mode,me=z.isPlan(),ge=J==="walk"&&z.eye.fly;for(let[Ee,Le]of[["air",J==="map"],["plan",J==="map"&&me],["walk",J==="walk"&&!ge],["fly",ge],["float",J==="float"]])je("#"+Ee).setAttribute("aria-pressed",Le);je("#plan b").textContent=me?"3D":"2D",b.dataset.mode=J,b.classList.toggle("fly",ge)};je("#air").onclick=()=>{z.mode!=="map"?z.toMap():z.home(),n||ee("air",c()?"hAirT":"hAir"),pe()},je("#plan").onclick=()=>{z.plan(),pe()},je("#walk").onclick=()=>{(z.mode!=="walk"||z.eye.fly)&&z.walk(),I()&&b.classList.remove("card")},je("#fly").onclick=()=>{z.fly(),I()&&b.classList.remove("card")},je("#float").onclick=()=>{z.mode!=="float"&&(Q(null),z.float())},z.onMode=()=>{h=0,z.press(null),z.mode==="map"&&n&&b.classList.add("card"),M.classList.remove("on"),z.mode==="float"&&(je("#ride").textContent=`${O(z.eye.s)} ${m("spring")}`),$(),re(!1),pe(),se(),r&&k(),n&&A(),z.mode==="walk"?L((z.eye.fly?"hFly":z.eye.swim?"hSwim":"hWalk")+(c()?"T":"")):z.run=!1,Ie(),document.activeElement?.closest?.("#modes,#thumb")&&i.canvas.focus({preventScroll:!0}),z.mode==="float"&&L("hFloat"),i.touched()},z.onEnd=()=>L("rideEnd");let se=()=>{je("#fast").textContent=m(z.speed>1?"slower":"faster")};je("#fast").onclick=()=>{z.speed=z.speed>1?1:4,se()},je("#out").onclick=()=>z.toMap();let Ie=()=>{let J=z.eye,me=J.fly||J.swim;je("#rise").textContent=m(me?"up":"jump"),je("#dive").textContent=m(J.fly?"down":"dive"),je("#dive").hidden=!me;let ge=je("#run");ge.textContent=m(me?"fast":"run"),ge.setAttribute("aria-pressed",!!z.run)};je("#run").onclick=()=>{z.run=!z.run,Ie()},addEventListener("click",J=>{J.detail&&z.mode!=="map"&&J.target.closest?.("#modes,#side,#light,#thumb")&&i.canvas.focus({preventScroll:!0})}),je("#zin").onclick=()=>z.zoom(.6),je("#zout").onclick=()=>z.zoom(1.67),je("#north").onclick=()=>{z.mode==="map"?z.north():z.eye.yaw=0},je("#names").onclick=J=>{s=!s,J.currentTarget.setAttribute("aria-pressed",s),q()},je("#trees").onclick=J=>{a=!a,J.currentTarget.setAttribute("aria-pressed",a),i.setTrees(a),i.touched()};let Ue=J=>{i.setLight(J),b.dataset.light=J;for(let me of document.querySelectorAll("#light button"))me.setAttribute("aria-pressed",me.dataset.k===J)};for(let J of document.querySelectorAll("#light button"))J.onclick=()=>Ue(J.dataset.k);b.dataset.light="day";let G=je("#about"),w=()=>{je("#abouttext").innerHTML=lu[e?"es":"en"]};w(),je("#info").onclick=()=>{G.showModal(),G.scrollTop=0},je("#aboutx").onclick=()=>G.close(),G.addEventListener("click",J=>{J.target===G&&G.close()}),je("#lang").onclick=()=>{M.classList.remove("on"),e=e?0:1,Fu.set("estacas-lang",e?"es":"en"),R(),P(),oe.words(),Me(),he(),A(),w(),se(),Ie(),requestAnimationFrame(()=>requestAnimationFrame(q))};let le=je("#pad"),fe=je("#pad i"),de=null,Ce=J=>{let me=le.getBoundingClientRect(),ge=(J.clientX-me.left-me.width/2)/(me.width*.32),Ee=(J.clientY-me.top-me.height/2)/(me.width*.32),Le=Math.max(1,Math.hypot(ge,Ee)),De=Math.hypot(J.clientX-me.left-me.width/2,J.clientY-me.top-me.height/2)>me.width*.53;fe.style.transform=`translate(${ge/Le*36}px,${Ee/Le*36}px)`,le.classList.toggle("run",De),z.stick([ge/Le,Ee/Le,De])};le.addEventListener("pointerdown",J=>{de=J.pointerId,le.setPointerCapture(de),Ce(J),J.preventDefault()}),le.addEventListener("pointermove",J=>{J.pointerId===de&&Ce(J)});for(let J of["pointerup","pointercancel"])le.addEventListener(J,()=>{de=null,fe.style.transform="",le.classList.remove("run"),z.stick(null)});for(let[J,me]of[["dive","down"],["rise","up"]]){let ge=je("#"+J);ge.addEventListener("pointerdown",Ee=>{ge.setPointerCapture(Ee.pointerId),z.press(me),Ee.preventDefault()});for(let Ee of["pointerup","pointercancel","lostpointercapture"])ge.addEventListener(Ee,()=>z.press(me,!1))}addEventListener("keydown",J=>{J.key==="Escape"&&!G.open&&(oe.page?oe.hide():b.classList.contains("list")?re(!1):n?Q(null):z.mode!=="map"?z.toMap():oe.active&&oe.put(null)),J.key==="/"&&document.activeElement!==_&&(J.preventDefault(),re(!0),_.focus())}),addEventListener("hashchange",()=>{ie()});let Pe=je("#north svg"),be=9,Ae=null;v.frame=()=>{W(),h++%8===0&&(q(),pe());let J=z.state();Math.abs(J.az-be)>.004&&(be=J.az,Pe.style.transform=`rotate(${-J.az*57.2958}deg)`);let me=z.mode==="walk"&&!!J.swim;me!==Ae&&(Ae=me,b.classList.toggle("swim",me),Ie(),me&&h>9&&ee("swim",c()?"hSwimT":"hSwim")),z.mode==="float"&&h%12===0&&(je("#ride").textContent=`${O(J.s)} ${m("spring")}`),r&&z.mode==="map"&&Math.abs(J.d/r.w-1)>.2&&k(),ne()},v.pick=Q,v.route=()=>r,v.light=Ue,v.places=go,v.all=Rs,v.ev=oe,oe.words(),i.ui=v,pe(),se(),he(),b.classList.add("ready"),p.hidden=!0,ie(),!n&&!oe.page&&ee("air",c()?"hAirT":"hAir")},v.frame=()=>{},v}var Ou=window.FILES,gn=ku(),Qg=i=>new Promise(e=>setTimeout(e,i)),e1=Object.values(Ou).reduce((i,e)=>i+e[1],0),Zl=0;async function Jl(i){let[e,t]=Ou[i];for(let n=0;;n++){let s=0;try{let a=new AbortController,r=setTimeout(()=>a.abort(),3e4),o=await fetch(e,{signal:a.signal});if(!o.ok)throw Object.assign(new Error(i+" "+o.status),{final:o.status===404||o.status===410});let l=o.body.getReader(),h=[];for(;;){let{done:f,value:m}=await l.read();if(clearTimeout(r),f)break;r=setTimeout(()=>a.abort(),3e4),h.push(m),s+=m.length,Zl+=m.length,gn.progress(Math.min(Zl/e1,1)*.86)}return new Blob(h)}catch(a){if(Zl-=s,n>=2||a.final)throw a;await Qg(700*(n+1))}}}var zu=async i=>{let e=await Jl(i),t=new Uint8Array(await e.slice(0,2).arrayBuffer());return t[0]===31&&t[1]===139&&(e=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).blob()),e.arrayBuffer()},t1=async i=>JSON.parse(await(await Jl(i)).text()),n1=async i=>{let e=await Jl(i);try{return await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let t=new Image;return t.src=URL.createObjectURL(e),await t.decode(),t}},yo=()=>new Promise(i=>{let e=new MessageChannel;e.port1.onmessage=i,e.port2.postMessage(0)});async function i1(){let i=document.getElementById("c"),e=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820,t={canvas:i,phone:e,quality:e?.62:1,time:0,solids:[],extra:[],decks:[],posts:[],still:matchMedia("(prefers-reduced-motion:reduce)").matches};window.LE=t;let n;try{let ne=i.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!ne)throw 0;n=new fo({canvas:i,context:ne,antialias:!0,alpha:!1})}catch{gn.fail("nogl");return}t.renderer=n,n.autoClear=!1,n.outputColorSpace=Di,n.info.autoReset=!1,n.sortObjects=!0,i.addEventListener("webglcontextlost",ne=>{ne.preventDefault(),t.lost=!0,gn.fail("lost")}),t.scene=new Ni,t.shadowNear=new Ni,t.shadowFar=new Ni,t.camera=new qt(42,1,.2,9e3);for(let ne of[t.scene,t.shadowNear,t.shadowFar])ne.matrixWorldAutoUpdate=!1;let s=setTimeout(()=>gn.slow(),12e3),a;try{let ne=["world.json","site.json","plants.json"],[K,A,U,$,Q,...oe]=await Promise.all([...ne.map(t1),zu("world.bin"),zu("plants.bin"),...["ground","mask","canopy","ring","far","leaf","bark","s_litter","s_cover","s_rock","s_sand","s_straw"].map(ie=>n1(ie+".webp"))]);a={J:K,site:A,PJ:U,wb:$,pb:Q,im:oe}}catch(ne){clearTimeout(s),console.error(ne),gn.fail("fail");return}clearTimeout(s),gn.progress(.9),await yo();let{J:r,site:o,PJ:l,wb:h,pb:f,im:m}=a;t.J=r,t.PJ=l,t.PB=f,t.wb=h,t.site=o,o.pools=r.pools;let u=t.D={},b={"<f4":Float32Array,"<u4":Uint32Array,"<i2":Int16Array,i1:Int8Array};for(let ne in r.i){let[K,A,U]=r.i[ne];u[ne]=b[U]?new b[U](h,K,A):[K,A]}let c=Math.min(8,n.capabilities.getMaxAnisotropy()),I=(ne,K,A=!0)=>{let U=new Xt(ne);return U.flipY=!1,U.premultiplyAlpha=!1,U.colorSpace=Nn,U.wrapS=U.wrapT=K?di:_n,U.minFilter=A?wn:_t,U.magFilter=_t,U.generateMipmaps=A,U.anisotropy=c,U.needsUpdate=!0,U},[v,p,V,Y,T,F,E,_,d,M,R,L]=m;t.tex={ground:I(v),mask:I(p,!1,!0),canopy:I(V),ring:I(Y),far:I(T),leaf:I(F),bark:I(E,!0),litter:I(_,!0),cover:I(d,!0),rock:I(M,!0),sand:I(R,!0),straw:I(L,!0)};for(let ne in t.tex){let K=t.tex[ne],A=K.image;n.initTexture(K),A.close?.(),await yo()}gn.progress(.91);let ee=()=>({value:new ve}),X=ne=>({value:ne}),z=new sn(new Uint8Array([0,255,128,255]),1,1);z.needsUpdate=!0;let x=t.U={uCam:ee(),uSun:ee(),uSunC:ee(),uUp:ee(),uDn:ee(),uMoon:ee(),uTime:X(0),uNight:X(0),uFog:X(0),uExp:X(1),uWet:X(0),uCamL:X(-99),uClr:X(new dt(0,0,0,0)),uK:X(new ve(.42,.072,.052)),uWs:ee(),uCanopy:X(t.tex.canopy),uLamp:X(null),uRip:X(Xh()),uShN:X(null),uShF:X(null),uMN:X(new mt),uMF:X(new mt),uTx:X(new st(.1,.4)),uZen:ee(),uHor:ee(),uGlow:ee(),uFogC:ee()};t.depthMat=(ne,K,A)=>new ut({glslVersion:Lt,vertexShader:ne,fragmentShader:K||"precision highp float;layout(location=0) out vec4 oC;void main(){oC=vec4(1.);}",uniforms:A||{},side:Rt});let g=0;t.touched=()=>{g=0},nu(t),t.body=au(t),qh(t),gn.progress(.92),await yo(),Yh(t),Kh(t),gn.progress(.95),await yo(),t.plants=Jh(t),t.small=Qh(t);let y=t.env=tu(t);t.route=iu(t);let P=t.nav=ru(t);P.rideEnd=Math.min(t.river.len-6,1180);let N=ne=>{t.trees.on=ne,x.uCanopy.value=ne?t.tex.canopy:z,t.plants.show(ne),y.redo()},q=0,W=1,C=e?1.75:2,O=()=>{let ne=innerWidth,K=innerHeight,A=Math.min(devicePixelRatio||1,C,Math.sqrt((e?22e5:38e5)/(ne*K)))*W;(A!==q||i._w!==ne||i._h!==K)&&(q=A,i._w=ne,i._h=K,n.setPixelRatio(A),n.setSize(ne,K,!1),t.camera.aspect=ne/K,t.camera.updateProjectionMatrix(),t.touched())};t.setLight=ne=>{y.set(ne),t.touched()},t.setTrees=N,y.set("day"),O(),P.home();let Z=performance.now(),S=0,B=0,k=0,D=new mt;function j(ne){if(t.raf=requestAnimationFrame(j),t.lost)return;let K=(ne-Z)/1e3;g+=K,!(g>25&&P.mode!=="float"&&(k^=1))&&(Z=ne,O(),t.time+=Math.min(K,.1),x.uTime.value=t.time,t.draw(K),K<.25&&g<20&&!document.hidden&&(S+=K,++B>=45&&(S/B>.03&&W>.5&&(W=Math.max(.5,W*.84),W<.75&&(t.quality=Math.min(t.quality,.7))),S=B=0)))}t.draw=ne=>{P.update(ne);let K=t.camera,A=K.position;x.uCam.value.copy(A),x.uWet.value=P.wet?1:0,x.uCamL.value=P.wet?P.level:-99,D.copy(K.projectionMatrix).invert().premultiply(K.matrixWorld),y.sky.uniforms.uInv.value.copy(D);let U=P.state(),$=x.uClr.value,Q=t.clear&&P.mode==="map"&&U.d<330?t.clear[3]:0;if(Q&&($.x!==t.clear[0]||$.z!==t.clear[2])&&$.set(t.clear[0],t.clear[1],t.clear[2],0),$.w!==Q){let pe=$.w;$.w=t.still?Q:Q>pe?Math.min(Q,pe+ne*26):Math.max(Q,pe-ne*40),$.w===Q&&y.stale()}let oe=U.fly?U.h-t.hAt(U.x,U.z):0,ie=P.mode==="map"?Math.min(Math.max(U.d*.62,34),230):42+oe*1.3,re=U.x,he=U.z;ie=[34,42,60,90,140,230].find(pe=>pe>=ie)||230;let ce=P.mode==="map"?0:24+oe*.5;y.near(re+Math.sin(U.az)*ce,t.hAt(re,he)+2,he-Math.cos(U.az)*ce,ie),t.plants.update(K);let Me=t.small;if(Me.grass.visible=oe<11&&(P.mode!=="map"||A.y-t.hAt(A.x,A.z)<11),Me.weed.visible=oe<22&&(P.mode!=="map"||A.y-t.hAt(A.x,A.z)<22),Me.fish.visible=Me.weed.visible||U.d<120,Me.weed.visible){let[pe]=t.river.near(A.x,A.z),se=t.river.at(pe),Ie=t.river.at(pe+6),Ue=Math.hypot(Ie.x-se.x,Ie.z-se.z)||1;Me.weed.material.uniforms.uFlow.value.set((Ie.x-se.x)/Ue,(Ie.z-se.z)/Ue)}n.info.reset(),n.setRenderTarget(null),n.clear(!0,!0,!1),n.render(t.scene,K),gn.frame(ne)},document.addEventListener("visibilitychange",()=>{Z=performance.now()}),!t.lost&&(t.draw(.016),!t.lost&&(gn.progress(1),gn.ready(t),requestAnimationFrame(ne=>{Z=ne,j(ne)})))}i1().catch(i=>{console.error(i),gn.fail("fail")});
