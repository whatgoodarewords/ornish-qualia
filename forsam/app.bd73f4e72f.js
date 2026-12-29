var Uc=0,pl=1,Fc=2;var xa=1,kc=2,Es=3,Ti=0,ln=1,Nt=2,Xn=0,Cs=1,ml=2,gl=3,vl=4,Rs=5;var Fn=100,zc=101,Oc=102,Bc=103,Vc=104,Gc=200,Xi=201,Hc=202,Wc=203,xl=204,ya=205,qc=206,Xc=207,Yc=208,$c=209,Zc=210,Jc=211,jc=212,Kc=213,Qc=214,ur=0,dr=1,fr=2,_s=3,pr=4,mr=5,bs=6,gr=7,yl=0,eh=1,th=2,kn=0,_l=1,bl=2,Ml=3,wl=4,Sl=5,Tl=6,Al=7;var El=300,Ai=301,Yi=302,Br=303,Vr=304,_a=306,gi=1e3,Tn=1001,vr=1002,Bt=1003,nh=1004;var ba=1005;var Et=1006,Gr=1007;var Rn=1008;var cn=1009,Cl=1010,Rl=1011,Ei=1012,Hr=1013,zn=1014,xn=1015,yn=1016,Wr=1017,qr=1018,Is=1020,Il=35902,Pl=35899,Ll=1021,Dl=1022,en=1023,An=1026,Ci=1027,$i=1028,Xr=1029,Ri=1030,Yr=1031;var $r=1033,Ma=33776,wa=33777,Sa=33778,Ta=33779,Zr=35840,Jr=35841,jr=35842,Kr=35843,Qr=36196,eo=37492,to=37496,no=37488,io=37489,Aa=37490,so=37491,ao=37808,ro=37809,oo=37810,lo=37811,co=37812,ho=37813,uo=37814,fo=37815,po=37816,mo=37817,go=37818,vo=37819,xo=37820,yo=37821,_o=36492,bo=36494,Mo=36495,wo=36283,So=36284,Ea=36285,To=36286;var js=2300,xr=2301,cr=2302,al=2303,rl=2400,ol=2401,ll=2402;var ih=3200;var Nl=0,sh=1,On="",gn="srgb",Bi="srgb-linear",Ks="linear",_t="srgb";var hr=7680;var ah=519,rh=512,oh=513,lh=514,Ps=515,ch=516,hh=517,Ao=518,uh=519,Ca=35044,Ul=35048;var zt="300 es",Un=2e3,Qs=2001;function Yu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $u(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dh(){let n=ea("canvas");return n.style.display="block",n}var fc={},Ms=null;function ta(...n){let e="THREE."+n.shift();Ms?Ms("log",e,...n):console.log(e,...n)}function fh(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=fh(n);let e="THREE."+n.shift();if(Ms)Ms("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=fh(n);let e="THREE."+n.shift();if(Ms)Ms("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Oi(...n){let e=n.join(" ");e in fc||(fc[e]=!0,nt(...n))}function ph(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var mh={[ur]:dr,[fr]:bs,[pr]:gr,[_s]:mr,[dr]:ur,[bs]:fr,[gr]:pr,[mr]:_s},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ko=Math.PI/180,yr=180/Math.PI;function mi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Zu(n,e){return(n%e+e)%e}function zo(n,e,t){return(1-t)*n+t*e}function Gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function At(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ht=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],h=i[s+1],f=i[s+2],m=i[s+3],u=a[r+0],b=a[r+1],c=a[r+2],D=a[r+3];if(m!==D||l!==u||h!==b||f!==c){let v=l*u+h*b+f*c+m*D;v<0&&(u=-u,b=-b,c=-c,D=-D,v=-v);let p=1-o;if(v<.9995){let H=Math.acos(v),X=Math.sin(H);p=Math.sin(p*H)/X,o=Math.sin(o*H)/X,l=l*p+u*o,h=h*p+b*o,f=f*p+c*o,m=m*p+D*o}else{l=l*p+u*o,h=h*p+b*o,f=f*p+c*o,m=m*p+D*o;let H=1/Math.sqrt(l*l+h*h+f*f+m*m);l*=H,h*=H,f*=H,m*=H}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],h=i[s+2],f=i[s+3],m=a[r],u=a[r+1],b=a[r+2],c=a[r+3];return e[t]=o*c+f*m+l*b-h*u,e[t+1]=l*c+f*u+h*m-o*b,e[t+2]=h*c+f*b+o*u-l*m,e[t+3]=f*c-o*m-l*u-h*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,h=o(i/2),f=o(s/2),m=o(a/2),u=l(i/2),b=l(s/2),c=l(a/2);switch(r){case"XYZ":this._x=u*f*m+h*b*c,this._y=h*b*m-u*f*c,this._z=h*f*c+u*b*m,this._w=h*f*m-u*b*c;break;case"YXZ":this._x=u*f*m+h*b*c,this._y=h*b*m-u*f*c,this._z=h*f*c-u*b*m,this._w=h*f*m+u*b*c;break;case"ZXY":this._x=u*f*m-h*b*c,this._y=h*b*m+u*f*c,this._z=h*f*c+u*b*m,this._w=h*f*m-u*b*c;break;case"ZYX":this._x=u*f*m-h*b*c,this._y=h*b*m+u*f*c,this._z=h*f*c-u*b*m,this._w=h*f*m+u*b*c;break;case"YZX":this._x=u*f*m+h*b*c,this._y=h*b*m+u*f*c,this._z=h*f*c-u*b*m,this._w=h*f*m-u*b*c;break;case"XZY":this._x=u*f*m-h*b*c,this._y=h*b*m-u*f*c,this._z=h*f*c+u*b*m,this._w=h*f*m+u*b*c;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],h=t[2],f=t[6],m=t[10],u=i+o+m;if(u>0){let b=.5/Math.sqrt(u+1);this._w=.25/b,this._x=(f-l)*b,this._y=(a-h)*b,this._z=(r-s)*b}else if(i>o&&i>m){let b=2*Math.sqrt(1+i-o-m);this._w=(f-l)/b,this._x=.25*b,this._y=(s+r)/b,this._z=(a+h)/b}else if(o>m){let b=2*Math.sqrt(1+o-i-m);this._w=(a-h)/b,this._x=(s+r)/b,this._y=.25*b,this._z=(l+f)/b}else{let b=2*Math.sqrt(1+m-i-o);this._w=(r-s)/b,this._x=(a+h)/b,this._y=(l+f)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=i*f+r*o+s*h-a*l,this._y=s*f+r*l+a*o-i*h,this._z=a*f+r*h+i*l-s*o,this._w=r*f-i*o-s*l-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);l=Math.sin(l*h)/f,t=Math.sin(t*h)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xe=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,h=2*(r*s-o*i),f=2*(o*t-a*s),m=2*(a*i-r*t);return this.x=t+l*h+r*m-o*f,this.y=i+l*f+o*h-a*m,this.z=s+l*m+a*f-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oo.copy(this).projectOnVector(e),this.sub(Oo)}reflect(e){return this.sub(Oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new xe,pc=new En,rt=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,s,a,r,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,h)}set(e,t,i,s,a,r,o,l,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],h=i[1],f=i[4],m=i[7],u=i[2],b=i[5],c=i[8],D=s[0],v=s[3],p=s[6],H=s[1],X=s[4],T=s[7],E=s[2],C=s[5],y=s[8];return a[0]=r*D+o*H+l*E,a[3]=r*v+o*X+l*C,a[6]=r*p+o*T+l*y,a[1]=h*D+f*H+m*E,a[4]=h*v+f*X+m*C,a[7]=h*p+f*T+m*y,a[2]=u*D+b*H+c*E,a[5]=u*v+b*X+c*C,a[8]=u*p+b*T+c*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*r*f-t*o*h-i*a*f+i*o*l+s*a*h-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],f=e[8],m=f*r-o*h,u=o*l-f*a,b=h*a-r*l,c=t*m+i*u+s*b;if(c===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/c;return e[0]=m*D,e[1]=(s*h-f*i)*D,e[2]=(o*i-s*r)*D,e[3]=u*D,e[4]=(f*t-s*l)*D,e[5]=(s*a-o*t)*D,e[6]=b*D,e[7]=(i*l-h*t)*D,e[8]=(r*t-i*a)*D,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),h=Math.sin(a);return this.set(i*l,i*h,-i*(l*r+h*o)+r+e,-s*h,s*l,-s*(-h*r+l*o)+o+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bo.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bo.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bo=new rt,mc=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ju(){let n={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===_t&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===_t&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Oi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Oi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bi]:{primaries:e,whitePoint:i,transfer:Ks,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var dt=Ju();function ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rs,_r=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rs===void 0&&(rs=ea("canvas")),rs.width=e.width,rs.height=e.height;let s=rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ni(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ni(t[i]/255)*255):t[i]=ni(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ju=0,ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Vo(s[r].image)):a.push(Vo(s[r]))}else a=Vo(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function Vo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_r.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Ku=0,Go=new xe,Kt=class n extends Hn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Tn,s=Tn,a=Et,r=Rn,o=en,l=cn,h=n.DEFAULT_ANISOTROPY,f=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=mi(),this.name="",this.source=new ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==El)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=El;Kt.DEFAULT_ANISOTROPY=1;var yt=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,h=l[0],f=l[4],m=l[8],u=l[1],b=l[5],c=l[9],D=l[2],v=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(m-D)<.01&&Math.abs(c-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(m+D)<.1&&Math.abs(c+v)<.1&&Math.abs(h+b+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let X=(h+1)/2,T=(b+1)/2,E=(p+1)/2,C=(f+u)/4,y=(m+D)/4,d=(c+v)/4;return X>T&&X>E?X<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(X),s=C/i,a=y/i):T>E?T<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(T),i=C/s,a=d/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=y/a,s=d/a),this.set(i,s,a,t),this}let H=Math.sqrt((v-c)*(v-c)+(m-D)*(m-D)+(u-f)*(u-f));return Math.abs(H)<.001&&(H=1),this.x=(v-c)/H,this.y=(m-D)/H,this.z=(u-f)/H,this.w=Math.acos((h+b+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},br=class extends Hn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},a=new Kt(s),r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends br{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},na=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mr=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bt=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,s,a,r,o,l,h,f,m,u,b,c,D,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,h,f,m,u,b,c,D,v)}set(e,t,i,s,a,r,o,l,h,f,m,u,b,c,D,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=h,p[6]=f,p[10]=m,p[14]=u,p[3]=b,p[7]=c,p[11]=D,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),a=1/os.setFromMatrixColumn(e,1).length(),r=1/os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),f=Math.cos(a),m=Math.sin(a);if(e.order==="XYZ"){let u=r*f,b=r*m,c=o*f,D=o*m;t[0]=l*f,t[4]=-l*m,t[8]=h,t[1]=b+c*h,t[5]=u-D*h,t[9]=-o*l,t[2]=D-u*h,t[6]=c+b*h,t[10]=r*l}else if(e.order==="YXZ"){let u=l*f,b=l*m,c=h*f,D=h*m;t[0]=u+D*o,t[4]=c*o-b,t[8]=r*h,t[1]=r*m,t[5]=r*f,t[9]=-o,t[2]=b*o-c,t[6]=D+u*o,t[10]=r*l}else if(e.order==="ZXY"){let u=l*f,b=l*m,c=h*f,D=h*m;t[0]=u-D*o,t[4]=-r*m,t[8]=c+b*o,t[1]=b+c*o,t[5]=r*f,t[9]=D-u*o,t[2]=-r*h,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let u=r*f,b=r*m,c=o*f,D=o*m;t[0]=l*f,t[4]=c*h-b,t[8]=u*h+D,t[1]=l*m,t[5]=D*h+u,t[9]=b*h-c,t[2]=-h,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let u=r*l,b=r*h,c=o*l,D=o*h;t[0]=l*f,t[4]=D-u*m,t[8]=c*m+b,t[1]=m,t[5]=r*f,t[9]=-o*f,t[2]=-h*f,t[6]=b*m+c,t[10]=u-D*m}else if(e.order==="XZY"){let u=r*l,b=r*h,c=o*l,D=o*h;t[0]=l*f,t[4]=-m,t[8]=h*f,t[1]=u*m+D,t[5]=r*f,t[9]=b*m-c,t[2]=c*m-b,t[6]=o*f,t[10]=D*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qu,e,ed)}lookAt(e,t,i){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),ci.crossVectors(i,pn),ci.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),ci.crossVectors(i,pn)),ci.normalize(),Ga.crossVectors(pn,ci),s[0]=ci.x,s[4]=Ga.x,s[8]=pn.x,s[1]=ci.y,s[5]=Ga.y,s[9]=pn.y,s[2]=ci.z,s[6]=Ga.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],h=i[12],f=i[1],m=i[5],u=i[9],b=i[13],c=i[2],D=i[6],v=i[10],p=i[14],H=i[3],X=i[7],T=i[11],E=i[15],C=s[0],y=s[4],d=s[8],M=s[12],P=s[1],k=s[5],Q=s[9],$=s[13],se=s[2],x=s[6],g=s[10],_=s[14],L=s[3],F=s[7],B=s[11],R=s[15];return a[0]=r*C+o*P+l*se+h*L,a[4]=r*y+o*k+l*x+h*F,a[8]=r*d+o*Q+l*g+h*B,a[12]=r*M+o*$+l*_+h*R,a[1]=f*C+m*P+u*se+b*L,a[5]=f*y+m*k+u*x+b*F,a[9]=f*d+m*Q+u*g+b*B,a[13]=f*M+m*$+u*_+b*R,a[2]=c*C+D*P+v*se+p*L,a[6]=c*y+D*k+v*x+p*F,a[10]=c*d+D*Q+v*g+p*B,a[14]=c*M+D*$+v*_+p*R,a[3]=H*C+X*P+T*se+E*L,a[7]=H*y+X*k+T*x+E*F,a[11]=H*d+X*Q+T*g+E*B,a[15]=H*M+X*$+T*_+E*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],h=e[13],f=e[2],m=e[6],u=e[10],b=e[14],c=e[3],D=e[7],v=e[11],p=e[15],H=l*b-h*u,X=o*b-h*m,T=o*u-l*m,E=r*b-h*f,C=r*u-l*f,y=r*m-o*f;return t*(D*H-v*X+p*T)-i*(c*H-v*E+p*C)+s*(c*X-D*E+p*y)-a*(c*T-D*C+v*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],h=e[6],f=e[10];return t*(r*f-o*h)-i*(a*f-o*l)+s*(a*h-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],f=e[8],m=e[9],u=e[10],b=e[11],c=e[12],D=e[13],v=e[14],p=e[15],H=t*o-i*r,X=t*l-s*r,T=t*h-a*r,E=i*l-s*o,C=i*h-a*o,y=s*h-a*l,d=f*D-m*c,M=f*v-u*c,P=f*p-b*c,k=m*v-u*D,Q=m*p-b*D,$=u*p-b*v,se=H*$-X*Q+T*k+E*P-C*M+y*d;if(se===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/se;return e[0]=(o*$-l*Q+h*k)*x,e[1]=(s*Q-i*$-a*k)*x,e[2]=(D*y-v*C+p*E)*x,e[3]=(u*C-m*y-b*E)*x,e[4]=(l*P-r*$-h*M)*x,e[5]=(t*$-s*P+a*M)*x,e[6]=(v*T-c*y-p*X)*x,e[7]=(f*y-u*T+b*X)*x,e[8]=(r*Q-o*P+h*d)*x,e[9]=(i*P-t*Q-a*d)*x,e[10]=(c*C-D*T+p*H)*x,e[11]=(m*T-f*C-b*H)*x,e[12]=(o*M-r*k-l*d)*x,e[13]=(t*k-i*M+s*d)*x,e[14]=(D*X-c*E-v*H)*x,e[15]=(f*E-m*X+u*H)*x,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,h=a*r,f=a*o;return this.set(h*r+i,h*o-s*l,h*l+s*o,0,h*o+s*l,f*o+i,f*l-s*r,0,h*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,h=a+a,f=r+r,m=o+o,u=a*h,b=a*f,c=a*m,D=r*f,v=r*m,p=o*m,H=l*h,X=l*f,T=l*m,E=i.x,C=i.y,y=i.z;return s[0]=(1-(D+p))*E,s[1]=(b+T)*E,s[2]=(c-X)*E,s[3]=0,s[4]=(b-T)*C,s[5]=(1-(u+p))*C,s[6]=(v+H)*C,s[7]=0,s[8]=(c+X)*y,s[9]=(v-H)*y,s[10]=(1-(u+D))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),l=os.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Pn.copy(this);let h=1/r,f=1/o,m=1/l;return Pn.elements[0]*=h,Pn.elements[1]*=h,Pn.elements[2]*=h,Pn.elements[4]*=f,Pn.elements[5]*=f,Pn.elements[6]*=f,Pn.elements[8]*=m,Pn.elements[9]*=m,Pn.elements[10]*=m,t.setFromRotationMatrix(Pn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=Un,l=!1){let h=this.elements,f=2*a/(t-e),m=2*a/(i-s),u=(t+e)/(t-e),b=(i+s)/(i-s),c,D;if(l)c=a/(r-a),D=r*a/(r-a);else if(o===Un)c=-(r+a)/(r-a),D=-2*r*a/(r-a);else if(o===Qs)c=-r/(r-a),D=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=m,h[9]=b,h[13]=0,h[2]=0,h[6]=0,h[10]=c,h[14]=D,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Un,l=!1){let h=this.elements,f=2/(t-e),m=2/(i-s),u=-(t+e)/(t-e),b=-(i+s)/(i-s),c,D;if(l)c=1/(r-a),D=r/(r-a);else if(o===Un)c=-2/(r-a),D=-(r+a)/(r-a);else if(o===Qs)c=-1/(r-a),D=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=m,h[9]=0,h[13]=b,h[2]=0,h[6]=0,h[10]=c,h[14]=D,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},os=new xe,Pn=new bt,Qu=new xe(0,0,0),ed=new xe(1,1,1),ci=new xe,Ga=new xe,pn=new xe,vc=new bt,xc=new En,vi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],h=s[5],f=s[9],m=s[2],u=s[6],b=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,b),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,b),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,a),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,b),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ft(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,b),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-m,a)):(this._x=0,this._y=Math.atan2(o,b));break;case"XZY":this._z=Math.asin(-ft(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,b),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xc.setFromEuler(this),this.setFromQuaternion(xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},td=0,yc=new xe,ls=new En,Jn=new bt,Ha=new xe,Xs=new xe,nd=new xe,id=new En,_c=new xe(1,0,0),bc=new xe(0,1,0),Mc=new xe(0,0,1),wc={type:"added"},sd={type:"removed"},cs={type:"childadded",child:null},Ho={type:"childremoved",child:null},Cn=class n extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new xe,t=new vi,i=new En,s=new xe(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new rt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(bc,e)}rotateZ(e){return this.rotateOnAxis(Mc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(bc,e)}translateZ(e){return this.translateOnAxis(Mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ha.copy(e):Ha.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Xs,Ha,this.up):Jn.lookAt(Ha,Xs,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(Jn),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wc),cs.child=e,this.dispatchEvent(cs),cs.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sd),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wc),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let m=l[h];a(e.shapes,m)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),h=r(e.textures),f=r(e.images),m=r(e.shapes),u=r(e.skeletons),b=r(e.animations),c=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),b.length>0&&(i.animations=b),c.length>0&&(i.nodes=c)}return i.object=s,i;function r(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Cn.DEFAULT_UP=new xe(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ad={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new xe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new xe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new xe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new xe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(let D of e.hand.values()){let v=t.getJointPose(D,i),p=this._getHandJoint(h,D);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let f=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],u=f.position.distanceTo(m.position),b=.02,c=.005;h.inputState.pinching&&u>b+c?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=b-c&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function Wo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var gt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=Zu(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Wo(r,a,e+1/3),this.g=Wo(r,a,e),this.b=Wo(r,a,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(a){a!==void 0&&parseFloat(a)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let i=gh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return dt.workingToColorSpace(Jt.copy(this),e),Math.round(ft(Jt.r*255,0,255))*65536+Math.round(ft(Jt.g*255,0,255))*256+Math.round(ft(Jt.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Jt.copy(this),t);let i=Jt.r,s=Jt.g,a=Jt.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,h,f=(o+r)/2;if(o===r)l=0,h=0;else{let m=r-o;switch(h=f<=.5?m/(r+o):m/(2-r-o),r){case i:l=(s-a)/m+(s<a?6:0);break;case s:l=(a-i)/m+2;break;case a:l=(i-s)/m+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=gn){dt.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,s=Jt.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Wa);let i=zo(hi.h,Wa.h,t),s=zo(hi.s,Wa.s,t),a=zo(hi.l,Wa.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new gt;gt.NAMES=gh;var Vi=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new xe,jn=new xe,qo=new xe,Kn=new xe,hs=new xe,us=new xe,Sc=new xe,Xo=new xe,Yo=new xe,$o=new xe,Zo=new yt,Jo=new yt,jo=new yt,pi=class n{constructor(e=new xe,t=new xe,i=new xe){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ln.subVectors(e,t),s.cross(Ln);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Ln.subVectors(s,t),jn.subVectors(i,t),qo.subVectors(e,t);let r=Ln.dot(Ln),o=Ln.dot(jn),l=Ln.dot(qo),h=jn.dot(jn),f=jn.dot(qo),m=r*h-o*o;if(m===0)return a.set(0,0,0),null;let u=1/m,b=(h*l-o*f)*u,c=(r*f-o*l)*u;return a.set(1-b-c,c,b)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Kn.x),l.addScaledVector(r,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Zo.setScalar(0),Jo.setScalar(0),jo.setScalar(0),Zo.fromBufferAttribute(e,t),Jo.fromBufferAttribute(e,i),jo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Zo,a.x),r.addScaledVector(Jo,a.y),r.addScaledVector(jo,a.z),r}static isFrontFacing(e,t,i,s){return Ln.subVectors(i,t),jn.subVectors(e,t),Ln.cross(jn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Ln.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;hs.subVectors(s,i),us.subVectors(a,i),Xo.subVectors(e,i);let l=hs.dot(Xo),h=us.dot(Xo);if(l<=0&&h<=0)return t.copy(i);Yo.subVectors(e,s);let f=hs.dot(Yo),m=us.dot(Yo);if(f>=0&&m<=f)return t.copy(s);let u=l*m-f*h;if(u<=0&&l>=0&&f<=0)return r=l/(l-f),t.copy(i).addScaledVector(hs,r);$o.subVectors(e,a);let b=hs.dot($o),c=us.dot($o);if(c>=0&&b<=c)return t.copy(a);let D=b*h-l*c;if(D<=0&&h>=0&&c<=0)return o=h/(h-c),t.copy(i).addScaledVector(us,o);let v=f*c-b*m;if(v<=0&&m-f>=0&&b-c>=0)return Sc.subVectors(a,s),o=(m-f)/(m-f+(b-c)),t.copy(s).addScaledVector(Sc,o);let p=1/(v+D+u);return r=D*p,o=u*p,t.copy(i).addScaledVector(hs,r).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new xe(1/0,1/0,1/0),t=new xe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Dn):Dn.fromBufferAttribute(a,r),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qa.copy(i.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),Xa.subVectors(this.max,Ys),ds.subVectors(e.a,Ys),fs.subVectors(e.b,Ys),ps.subVectors(e.c,Ys),ui.subVectors(fs,ds),di.subVectors(ps,fs),Ui.subVectors(ds,ps);let t=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ui.z,Ui.y,ui.z,0,-ui.x,di.z,0,-di.x,Ui.z,0,-Ui.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ui.y,Ui.x,0];return!Ko(t,ds,fs,ps,Xa)||(t=[1,0,0,0,1,0,0,0,1],!Ko(t,ds,fs,ps,Xa))?!1:(Ya.crossVectors(ui,di),t=[Ya.x,Ya.y,Ya.z],Ko(t,ds,fs,ps,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new xe,new xe,new xe,new xe,new xe,new xe,new xe,new xe],Dn=new xe,qa=new xi,ds=new xe,fs=new xe,ps=new xe,ui=new xe,di=new xe,Ui=new xe,Ys=new xe,Xa=new xe,Ya=new xe,Fi=new xe;function Ko(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Fi.fromArray(n,a);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=e.dot(Fi),h=t.dot(Fi),f=i.dot(Fi);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var ti=rd();function rd(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,f=0;for(;(h&8388608)===0;)h<<=1,f-=8388608;h&=-8388609,f+=947912704,a[l]=h|f}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:a,exponentTable:r,offsetTable:o}}function od(n){Math.abs(n)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),n=ft(n,-65504,65504),ti.floatView[0]=n;let e=ti.uint32View[0],t=e>>23&511;return ti.baseTable[t]+((e&8388607)>>ti.shiftTable[t])}function ld(n){let e=n>>10;return ti.uint32View[0]=ti.mantissaTable[ti.offsetTable[e]+(n&1023)]+ti.exponentTable[e],ti.floatView[0]}var sa=class{static toHalfFloat(e){return od(e)}static fromHalfFloat(e){return ld(e)}},Vt=new xe,$a=new ht,cd=0,Ut=class extends Hn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ca,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$a.fromBufferAttribute(this,t),$a.applyMatrix3(e),this.setXY(t,$a.x,$a.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array),a=At(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var aa=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},hd=new xi,$s=new xe,Qo=new xe,Wn=class{constructor(e=new xe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hd.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($s,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(Qo)),this.expandByPoint($s.copy(e.center).sub(Qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ud=0,Sn=new bt,el=new Cn,ms=new xe,mn=new xi,Zs=new xi,Wt=new xe,St=class n extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yu(e)?ra:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new rt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,i){return Sn.makeTranslation(e,t,i),this.applyMatrix4(Sn),this}scale(e,t,i){return Sn.makeScale(e,t,i),this.applyMatrix4(Sn),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new xe(-1/0,-1/0,-1/0),new xe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];mn.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new xe,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(mn.min,Zs.min),mn.expandByPoint(Wt),Wt.addVectors(mn.max,Zs.max),mn.expandByPoint(Wt)):(mn.expandByPoint(Zs.min),mn.expandByPoint(Zs.max))}mn.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Wt.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Wt.fromBufferAttribute(o,h),l&&(ms.fromBufferAttribute(e,h),Wt.add(ms)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ut(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[];for(let d=0;d<i.count;d++)o[d]=new xe,l[d]=new xe;let h=new xe,f=new xe,m=new xe,u=new ht,b=new ht,c=new ht,D=new xe,v=new xe;function p(d,M,P){h.fromBufferAttribute(i,d),f.fromBufferAttribute(i,M),m.fromBufferAttribute(i,P),u.fromBufferAttribute(a,d),b.fromBufferAttribute(a,M),c.fromBufferAttribute(a,P),f.sub(h),m.sub(h),b.sub(u),c.sub(u);let k=1/(b.x*c.y-c.x*b.y);isFinite(k)&&(D.copy(f).multiplyScalar(c.y).addScaledVector(m,-b.y).multiplyScalar(k),v.copy(m).multiplyScalar(b.x).addScaledVector(f,-c.x).multiplyScalar(k),o[d].add(D),o[M].add(D),o[P].add(D),l[d].add(v),l[M].add(v),l[P].add(v))}let H=this.groups;H.length===0&&(H=[{start:0,count:e.count}]);for(let d=0,M=H.length;d<M;++d){let P=H[d],k=P.start,Q=P.count;for(let $=k,se=k+Q;$<se;$+=3)p(e.getX($+0),e.getX($+1),e.getX($+2))}let X=new xe,T=new xe,E=new xe,C=new xe;function y(d){E.fromBufferAttribute(s,d),C.copy(E);let M=o[d];X.copy(M),X.sub(E.multiplyScalar(E.dot(M))).normalize(),T.crossVectors(C,M);let k=T.dot(l[d])<0?-1:1;r.setXYZW(d,X.x,X.y,X.z,k)}for(let d=0,M=H.length;d<M;++d){let P=H[d],k=P.start,Q=P.count;for(let $=k,se=k+Q;$<se;$+=3)y(e.getX($+0)),y(e.getX($+1)),y(e.getX($+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,b=i.count;u<b;u++)i.setXYZ(u,0,0,0);let s=new xe,a=new xe,r=new xe,o=new xe,l=new xe,h=new xe,f=new xe,m=new xe;if(e)for(let u=0,b=e.count;u<b;u+=3){let c=e.getX(u+0),D=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(t,c),a.fromBufferAttribute(t,D),r.fromBufferAttribute(t,v),f.subVectors(r,a),m.subVectors(s,a),f.cross(m),o.fromBufferAttribute(i,c),l.fromBufferAttribute(i,D),h.fromBufferAttribute(i,v),o.add(f),l.add(f),h.add(f),i.setXYZ(c,o.x,o.y,o.z),i.setXYZ(D,l.x,l.y,l.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let u=0,b=t.count;u<b;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),f.subVectors(r,a),m.subVectors(s,a),f.cross(m),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,m=o.normalized,u=new h.constructor(l.length*f),b=0,c=0;for(let D=0,v=l.length;D<v;D++){o.isInterleavedBufferAttribute?b=l[D]*o.data.stride+o.offset:b=l[D]*f;for(let p=0;p<f;p++)u[c++]=h[b++]}return new Ut(u,f,m)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let a=this.morphAttributes;for(let o in a){let l=[],h=a[o];for(let f=0,m=h.length;f<m;f++){let u=h[f],b=e(u,i);l.push(b)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let h=r[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let m=0,u=h.length;m<u;m++){let b=h[m];f.push(b.toJSON(e.data))}f.length>0&&(s[l]=f,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let a=e.morphAttributes;for(let h in a){let f=[],m=a[h];for(let u=0,b=m.length;u<b;u++)f.push(m[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let h=0,f=r.length;h<f;h++){let m=r[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ca,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},an=new xe,on=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array),a=At(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},tl=new xe,dd=new xe,fd=new rt,Nn=class{constructor(e=new xe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=tl.subVectors(i,t).cross(dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(tl),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fd.getNormalMatrix(e),s=this.coplanarPoint(tl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pd=0,Gi=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Cs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=ya,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Nn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ei=new xe,nl=new xe,Za=new xe,Ja=new xe,wr=class{constructor(e=new xe,t=new xe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){nl.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),Ja.copy(this.origin).sub(nl);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Za),o=Ja.dot(this.direction),l=-Ja.dot(Za),h=Ja.lengthSq(),f=Math.abs(1-r*r),m,u,b,c;if(f>0)if(m=r*l-o,u=r*o-l,c=a*f,m>=0)if(u>=-c)if(u<=c){let D=1/f;m*=D,u*=D,b=m*(m+r*u+2*o)+u*(r*m+u+2*l)+h}else u=a,m=Math.max(0,-(r*u+o)),b=-m*m+u*(u+2*l)+h;else u=-a,m=Math.max(0,-(r*u+o)),b=-m*m+u*(u+2*l)+h;else u<=-c?(m=Math.max(0,-(-r*a+o)),u=m>0?-a:Math.min(Math.max(-a,-l),a),b=-m*m+u*(u+2*l)+h):u<=c?(m=0,u=Math.min(Math.max(-a,-l),a),b=u*(u+2*l)+h):(m=Math.max(0,-(r*a+o)),u=m>0?a:Math.min(Math.max(-a,-l),a),b=-m*m+u*(u+2*l)+h);else u=r>0?-a:a,m=Math.max(0,-(r*u+o)),b=-m*m+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(nl).addScaledVector(Za,u),b}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let i=ei.dot(this.direction),s=ei.dot(ei)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,h=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),f>=0?(a=(e.min.y-u.y)*f,r=(e.max.y-u.y)*f):(a=(e.max.y-u.y)*f,r=(e.min.y-u.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),m>=0?(o=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,l=o.x,h=o.y,f=o.z,m=e.x-r.x,u=e.y-r.y,b=e.z-r.z,c=t.x-r.x,D=t.y-r.y,v=t.z-r.z,p=i.x-r.x,H=i.y-r.y,X=i.z-r.z,T=Math.abs(l),E=Math.abs(h),C=Math.abs(f),y,d,M,P,k,Q,$,se,x,g,_,L;if(T>=E&&T>=C?(M=l,Q=m,x=c,L=p,l>=0?(y=h,d=f,P=u,k=b,$=D,se=v,g=H,_=X):(y=f,d=h,P=b,k=u,$=v,se=D,g=X,_=H)):E>=C?(M=h,Q=u,x=D,L=H,h>=0?(y=f,d=l,P=b,k=m,$=v,se=c,g=X,_=p):(y=l,d=f,P=m,k=b,$=c,se=v,g=p,_=X)):(M=f,Q=b,x=v,L=X,f>=0?(y=l,d=h,P=m,k=u,$=c,se=D,g=p,_=H):(y=h,d=l,P=u,k=m,$=D,se=c,g=H,_=p)),M===0)return null;let F=y/M,B=d/M,R=1/M,I=P-F*Q,V=k-B*Q,W=$-F*x,w=se-B*x,G=g-F*L,O=_-B*L,N=G*w-O*W,Z=I*O-V*G,ee=W*V-w*I;if(s){if(N<0||Z<0||ee<0)return null}else if((N<0||Z<0||ee<0)&&(N>0||Z>0||ee>0))return null;let J=N+Z+ee;if(J===0)return null;let A=R*(N*Q+Z*x+ee*L);return(J>0?A<0:A>0)?null:this.at(A/J,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oa=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tc=new bt,ki=new wr,ja=new Wn,Ac=new xe,Ka=new xe,Qa=new xe,er=new xe,il=new xe,tr=new xe,Ec=new xe,nr=new xe,vt=class extends Cn{constructor(e=new St,t=new oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){tr.set(0,0,0);for(let l=0,h=a.length;l<h;l++){let f=o[l],m=a[l];f!==0&&(il.fromBufferAttribute(m,e),r?tr.addScaledVector(il,f):tr.addScaledVector(il.sub(t),f))}t.add(tr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(a),ki.copy(e.ray).recast(e.near),!(ja.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ja,Ac)===null||ki.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(Tc.copy(a).invert(),ki.copy(e.ray).applyMatrix4(Tc),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,f=a.attributes.uv1,m=a.attributes.normal,u=a.groups,b=a.drawRange;if(o!==null)if(Array.isArray(r))for(let c=0,D=u.length;c<D;c++){let v=u[c],p=r[v.materialIndex],H=Math.max(v.start,b.start),X=Math.min(o.count,Math.min(v.start+v.count,b.start+b.count));for(let T=H,E=X;T<E;T+=3){let C=o.getX(T),y=o.getX(T+1),d=o.getX(T+2);s=ir(this,p,e,i,h,f,m,C,y,d),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let c=Math.max(0,b.start),D=Math.min(o.count,b.start+b.count);for(let v=c,p=D;v<p;v+=3){let H=o.getX(v),X=o.getX(v+1),T=o.getX(v+2);s=ir(this,r,e,i,h,f,m,H,X,T),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let c=0,D=u.length;c<D;c++){let v=u[c],p=r[v.materialIndex],H=Math.max(v.start,b.start),X=Math.min(l.count,Math.min(v.start+v.count,b.start+b.count));for(let T=H,E=X;T<E;T+=3){let C=T,y=T+1,d=T+2;s=ir(this,p,e,i,h,f,m,C,y,d),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let c=Math.max(0,b.start),D=Math.min(l.count,b.start+b.count);for(let v=c,p=D;v<p;v+=3){let H=v,X=v+1,T=v+2;s=ir(this,r,e,i,h,f,m,H,X,T),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function md(n,e,t,i,s,a,r,o){let l;if(e.side===ln?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===Ti,o),l===null)return null;nr.copy(o),nr.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(nr);return h<t.near||h>t.far?null:{distance:h,point:nr.clone(),object:n}}function ir(n,e,t,i,s,a,r,o,l,h){n.getVertexPosition(o,Ka),n.getVertexPosition(l,Qa),n.getVertexPosition(h,er);let f=md(n,e,t,i,Ka,Qa,er,Ec);if(f){let m=new xe;pi.getBarycoord(Ec,Ka,Qa,er,m),s&&(f.uv=pi.getInterpolatedAttribute(s,o,l,h,m,new ht)),a&&(f.uv1=pi.getInterpolatedAttribute(a,o,l,h,m,new ht)),r&&(f.normal=pi.getInterpolatedAttribute(r,o,l,h,m,new xe),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new xe,materialIndex:0};pi.getNormal(Ka,Qa,er,u.normal),f.face=u,f.barycoord=m}return f}var un=class extends Kt{constructor(e=null,t=1,i=1,s,a,r,o,l,h=Bt,f=Bt,m,u){super(null,r,o,l,h,f,s,a,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class extends Ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var zi=new Wn,gd=new ht(.5,.5),sr=new xe,Wi=class{constructor(e=new Nn,t=new Nn,i=new Nn,s=new Nn,a=new Nn,r=new Nn){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],h=a[3],f=a[4],m=a[5],u=a[6],b=a[7],c=a[8],D=a[9],v=a[10],p=a[11],H=a[12],X=a[13],T=a[14],E=a[15];if(s[0].setComponents(h-r,b-f,p-c,E-H).normalize(),s[1].setComponents(h+r,b+f,p+c,E+H).normalize(),s[2].setComponents(h+o,b+m,p+D,E+X).normalize(),s[3].setComponents(h-o,b-m,p-D,E-X).normalize(),i)s[4].setComponents(l,u,v,T).normalize(),s[5].setComponents(h-l,b-u,p-v,E-T).normalize();else if(s[4].setComponents(h-l,b-u,p-v,E-T).normalize(),t===Un)s[5].setComponents(h+l,b+u,p+v,E+T).normalize();else if(t===Qs)s[5].setComponents(l,u,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=gd.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(sr.x=s.normal.x>0?e.max.x:e.min.x,sr.y=s.normal.y>0?e.max.y:e.min.y,sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var la=class extends Kt{constructor(e=[],t=Ai,i,s,a,r,o,l,h,f){super(e,t,i,s,a,r,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var qn=class extends Kt{constructor(e,t,i=zn,s,a,r,o=Bt,l=Bt,h,f=An,m=1){if(f!==An&&f!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,a,r,o,l,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sr=class extends qn{constructor(e,t=zn,i=Ai,s,a,r=Bt,o=Bt,l,h=An){let f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,i,s,a,r,o,l,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ts=class n extends St{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],h=[],f=[],m=[],u=0,b=0;c("z","y","x",-1,-1,i,t,e,r,a,0),c("z","y","x",1,-1,i,t,-e,r,a,1),c("x","z","y",1,1,e,i,t,s,r,2),c("x","z","y",1,-1,e,i,-t,s,r,3),c("x","y","z",1,-1,e,t,i,s,a,4),c("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(m,2));function c(D,v,p,H,X,T,E,C,y,d,M){let P=T/y,k=E/d,Q=T/2,$=E/2,se=C/2,x=y+1,g=d+1,_=0,L=0,F=new xe;for(let B=0;B<g;B++){let R=B*k-$;for(let I=0;I<x;I++){let V=I*P-Q;F[D]=V*H,F[v]=R*X,F[p]=se,h.push(F.x,F.y,F.z),F[D]=0,F[v]=0,F[p]=C>0?1:-1,f.push(F.x,F.y,F.z),m.push(I/y),m.push(1-B/d),_+=1}}for(let B=0;B<d;B++)for(let R=0;R<y;R++){let I=u+R+x*B,V=u+R+x*(B+1),W=u+(R+1)+x*(B+1),w=u+(R+1)+x*B;l.push(I,V,w),l.push(V,W,w),L+=6}o.addGroup(b,L,M),b+=L,u+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vd(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,a=vh(n,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,h;if(i&&(a=Md(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let f=o,m=l;for(let u=t;u<s;u+=t){let b=n[u],c=n[u+1];b<o&&(o=b),c<l&&(l=c),b>f&&(f=b),c>m&&(m=c)}h=Math.max(f-o,m-l),h=h!==0?32767/h:0}return ha(a,r,t,o,l,h,0),r}function vh(n,e,t,i,s){let a;if(s===Dd(n,e,t,i)>0)for(let r=e;r<t;r+=i)a=Cc(r/i|0,n[r],n[r+1],a);else for(let r=t-i;r>=e;r-=i)a=Cc(r/i|0,n[r],n[r+1],a);return a&&As(a,a.next)&&(da(a),a=a.next),a}function qi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(As(t,t.next)||Ft(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ha(n,e,t,i,s,a,r){if(!n)return;!r&&a&&Ed(n,i,s,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,h=n.next;if(a?yd(n,i,s,a):xd(n)){e.push(l.i,n.i,h.i),da(n),n=h.next,o=h.next;continue}if(n=h,n===o){r?r===1?(n=_d(qi(n),e),ha(n,e,t,i,s,a,2)):r===2&&bd(n,e,t,i,s,a):ha(qi(n),e,t,i,s,a,1);break}}}function xd(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let s=e.x,a=t.x,r=i.x,o=e.y,l=t.y,h=i.y,f=Math.min(s,a,r),m=Math.min(o,l,h),u=Math.max(s,a,r),b=Math.max(o,l,h),c=i.next;for(;c!==e;){if(c.x>=f&&c.x<=u&&c.y>=m&&c.y<=b&&Js(s,o,a,l,r,h,c.x,c.y)&&Ft(c.prev,c,c.next)>=0)return!1;c=c.next}return!0}function yd(n,e,t,i){let s=n.prev,a=n,r=n.next;if(Ft(s,a,r)>=0)return!1;let o=s.x,l=a.x,h=r.x,f=s.y,m=a.y,u=r.y,b=Math.min(o,l,h),c=Math.min(f,m,u),D=Math.max(o,l,h),v=Math.max(f,m,u),p=cl(b,c,e,t,i),H=cl(D,v,e,t,i),X=n.prevZ,T=n.nextZ;for(;X&&X.z>=p&&T&&T.z<=H;){if(X.x>=b&&X.x<=D&&X.y>=c&&X.y<=v&&X!==s&&X!==r&&Js(o,f,l,m,h,u,X.x,X.y)&&Ft(X.prev,X,X.next)>=0||(X=X.prevZ,T.x>=b&&T.x<=D&&T.y>=c&&T.y<=v&&T!==s&&T!==r&&Js(o,f,l,m,h,u,T.x,T.y)&&Ft(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;X&&X.z>=p;){if(X.x>=b&&X.x<=D&&X.y>=c&&X.y<=v&&X!==s&&X!==r&&Js(o,f,l,m,h,u,X.x,X.y)&&Ft(X.prev,X,X.next)>=0)return!1;X=X.prevZ}for(;T&&T.z<=H;){if(T.x>=b&&T.x<=D&&T.y>=c&&T.y<=v&&T!==s&&T!==r&&Js(o,f,l,m,h,u,T.x,T.y)&&Ft(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function _d(n,e){let t=n;do{let i=t.prev,s=t.next.next;!As(i,s)&&yh(i,t,t.next,s)&&ua(i,s)&&ua(s,i)&&(e.push(i.i,t.i,s.i),da(t),da(t.next),t=n=s),t=t.next}while(t!==n);return qi(t)}function bd(n,e,t,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Id(r,o)){let l=_h(r,o);r=qi(r,r.next),l=qi(l,l.next),ha(r,e,t,i,s,a,0),ha(l,e,t,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function Md(n,e,t,i){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*i,l=a<r-1?e[a+1]*i:n.length,h=vh(n,o,l,i,!1);h===h.next&&(h.steiner=!0),s.push(Rd(h))}s.sort(wd);for(let a=0;a<s.length;a++)t=Sd(s[a],t);return t}function wd(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Sd(n,e){let t=Td(n,e);if(!t)return e;let i=_h(t,n);return qi(i,i.next),qi(t,t.next)}function Td(n,e){let t=e,i=n.x,s=n.y,a=-1/0,r;if(As(n,t))return t;do{if(As(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=i&&m>a&&(a=m,r=t.x<t.next.x?t:t.next,m===i))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,h=r.y,f=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&xh(s<h?i:a,s,l,h,s<h?a:i,s,t.x,t.y)){let m=Math.abs(s-t.y)/(i-t.x);ua(t,n)&&(m<f||m===f&&(t.x>r.x||t.x===r.x&&Ad(r,t)))&&(r=t,f=m)}t=t.next}while(t!==o);return r}function Ad(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function Ed(n,e,t,i){let s=n;do s.z===0&&(s.z=cl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Cd(s)}function Cd(n){let e,t=1;do{let i=n,s;n=null;let a=null;for(e=0;i;){e++;let r=i,o=0;for(let h=0;h<t&&(o++,r=r.nextZ,!!r);h++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=r}a.nextZ=null,t*=2}while(e>1);return n}function cl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Rd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function xh(n,e,t,i,s,a,r,o){return(s-r)*(e-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(i-o)}function Js(n,e,t,i,s,a,r,o){return!(n===r&&e===o)&&xh(n,e,t,i,s,a,r,o)}function Id(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Pd(n,e)&&(ua(n,e)&&ua(e,n)&&Ld(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||As(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function As(n,e){return n.x===e.x&&n.y===e.y}function yh(n,e,t,i){let s=rr(Ft(n,e,t)),a=rr(Ft(n,e,i)),r=rr(Ft(t,i,n)),o=rr(Ft(t,i,e));return!!(s!==a&&r!==o||s===0&&ar(n,t,e)||a===0&&ar(n,i,e)||r===0&&ar(t,n,i)||o===0&&ar(t,e,i))}function ar(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function rr(n){return n>0?1:n<0?-1:0}function Pd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&yh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ua(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function Ld(n,e){let t=n,i=!1,s=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function _h(n,e){let t=hl(n.i,n.x,n.y),i=hl(e.i,e.x,e.y),s=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Cc(n,e,t,i){let s=hl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dd(n,e,t,i){let s=0;for(let a=e,r=t-i;a<t;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}var ul=class{static triangulate(e,t,i=2){return vd(e,t,i)}},fa=class n{static area(e){let t=e.length,i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],a=[];Rc(e),Ic(i,e);let r=e.length;t.forEach(Rc);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Ic(i,t[l]);let o=ul.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Rc(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ic(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var pa=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,f=l+1,m=e/o,u=t/l,b=[],c=[],D=[],v=[];for(let p=0;p<f;p++){let H=p*u-r;for(let X=0;X<h;X++){let T=X*m-a;c.push(T,-H,0),D.push(0,0,1),v.push(X/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let H=0;H<o;H++){let X=H+h*p,T=H+h*(p+1),E=H+1+h*(p+1),C=H+1+h*p;b.push(X,T,C),b.push(T,E,C)}this.setIndex(b),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(D,3)),this.setAttribute("uv",new Mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Zi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Pc(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Pc(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function tn(n){let e={};for(let t=0;t<n.length;t++){let i=Zi(n[t]);for(let s in i)e[s]=i[s]}return e}function Pc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Nd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var bh={clone:Zi,merge:tn},Ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ud,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Nd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new xe().fromArray(s.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tr=class extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ar=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Er=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _i=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cr=class extends _i{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case ol:a=e,o=2*t-i;break;case ll:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:r=e,l=2*i-t;break;case ll:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,b=this._weightNext,c=(i-t)/(s-t),D=c*c,v=D*c,p=-u*v+2*u*D-u*c,H=(1+u)*v+(-1.5-2*u)*D+(-.5+u)*c+1,X=(-1-b)*v+(1.5+b)*D+.5*c,T=b*v-b*D;for(let E=0;E!==o;++E)a[E]=p*r[f+E]+H*r[h+E]+X*r[l+E]+T*r[m+E];return a}},Rr=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(i-t)/(s-t),m=1-f;for(let u=0;u!==o;++u)a[u]=r[h+u]*m+r[l+u]*f;return a}},Ir=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pr=class extends _i{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let c=(i-t)/(s-t),D=1-c;for(let v=0;v!==o;++v)a[v]=r[h+v]*D+r[l+v]*c;return a}let u=o*2,b=e-1;for(let c=0;c!==o;++c){let D=r[h+c],v=r[l+c],p=b*u+c*2,H=m[p],X=m[p+1],T=e*u+c*2,E=f[T],C=f[T+1],y=zd(i,t,H,E,s);a[c]=Mh(y,D,X,C,v)}return a}};function Mh(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function kd(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function zd(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=Mh(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=kd(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var vn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),sl(e.settings)&&(i.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ir(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case xr:t=this.InterpolantFactoryMethodLinear;break;case cr:t=this.InterpolantFactoryMethodSmooth;break;case al:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return cr;case this.InterpolantFactoryMethodBezier:return al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;sl(this.settings)&&(Lc(this.settings.inTangents,e),Lc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){st("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&$u(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){st("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cr,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(s)l=!0;else{let m=o*i,u=m-i,b=m+i;for(let c=0;c!==i;++c){let D=t[m+c];if(D!==t[u+c]||D!==t[b+c]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let m=o*i,u=r*i;for(let b=0;b!==i;++b)t[u+b]=t[m+b]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,h=0;h!==i;++h)t[l+h]=t[o+h];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lc(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=xr;var bi=class extends vn{constructor(e,t,i){super(e,t,i)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=js;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends vn{constructor(e,t,i,s){super(e,t,i,s)}};Lr.prototype.ValueTypeName="color";var Dr=class extends vn{constructor(e,t,i,s){super(e,t,i,s)}};Dr.prototype.ValueTypeName="number";var Nr=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let f=h+o;h!==f;h+=4)En.slerpFlat(a,0,r,h-o,r,h,l);return a}},ma=class extends vn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Nr(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends vn{constructor(e,t,i){super(e,t,i)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=js;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends vn{constructor(e,t,i,s){super(e,t,i,s)}};Ur.prototype.ValueTypeName="vector";var Fr=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return h.push(f,m),this},this.removeHandler=function(f){let m=h.indexOf(f);return m!==-1&&h.splice(m,2),this},this.getHandler=function(f){for(let m=0,u=h.length;m<u;m+=2){let b=h[m],c=h[m+1];if(b.global&&(b.lastIndex=0),b.test(f))return c}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wh=new Fr,kr=class{constructor(e){this.manager=e!==void 0?e:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=new xe,lr=new En,Vn=new xe,ga=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(or,lr,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(or,lr,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(or,lr,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(or,lr,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fi=new xe,Dc=new ht,Nc=new ht,jt=class extends ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,Dc,Nc),t.subVectors(Nc,Dc)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ko*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/h,s*=r.width/l,i*=r.height/h}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wi=class extends ga{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Si=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vs=-90,xs=1,zr=class extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(vs,xs,e,t);s.layers=this.layers,this.add(s);let a=new jt(vs,xs,e,t);a.layers=this.layers,this.add(a);let r=new jt(vs,xs,e,t);r.layers=this.layers,this.add(r);let o=new jt(vs,xs,e,t);o.layers=this.layers,this.add(o);let l=new jt(vs,xs,e,t);l.layers=this.layers,this.add(l);let h=new jt(vs,xs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let h of t)this.remove(h);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,h,f]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),c=e.xr.enabled;e.xr.enabled=!1;let D=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=D,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,u,b),e.xr.enabled=c,i.texture.needsPMREMUpdate=!0}},Or=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var kl="\\[\\]\\.:\\/",Od=new RegExp("["+kl+"]","g"),zl="[^"+kl+"]",Bd="[^"+kl.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",zl),Gd=/(WCOD+)?/.source.replace("WCOD",Bd),Hd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),Wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),qd=new RegExp("^"+Vd+Gd+Hd+Wd+"$"),Xd=["material","materials","bones","map"],dl=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Od,"")}static parseTrackName(e){let t=qd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);Xd.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let r=e[s];if(r===void 0){let h=t.nodeName;st("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=dl;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1);var va=class extends yi{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var fl=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};function Ol(n,e,t,i){let s=Yd(i);switch(t){case Ll:return n*e;case $i:return n*e/s.components*s.byteLength;case Xr:return n*e/s.components*s.byteLength;case Ri:return n*e*2/s.components*s.byteLength;case Yr:return n*e*2/s.components*s.byteLength;case Dl:return n*e*3/s.components*s.byteLength;case en:return n*e*4/s.components*s.byteLength;case $r:return n*e*4/s.components*s.byteLength;case Ma:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sa:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jr:case Kr:return Math.max(n,16)*Math.max(e,8)/4;case Zr:case jr:return Math.max(n,8)*Math.max(e,8)/2;case Qr:case eo:case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case to:case Aa:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case oo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case co:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ho:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case po:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case go:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _o:case bo:case Mo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wo:case So:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ea:case To:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yd(n){switch(n){case cn:case Cl:return{byteLength:1,components:1};case Ei:case Rl:case yn:return{byteLength:2,components:1};case Wr:case qr:return{byteLength:2,components:4};case zn:case Hr:case xn:return{byteLength:4,components:1};case Il:case Pl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function qh(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Zd(n){let e=new WeakMap;function t(o,l){let h=o.array,f=o.usage,m=h.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,h,f),o.onUploadCallback();let b;if(h instanceof Float32Array)b=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)b=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?b=n.HALF_FLOAT:b=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)b=n.SHORT;else if(h instanceof Uint32Array)b=n.UNSIGNED_INT;else if(h instanceof Int32Array)b=n.INT;else if(h instanceof Int8Array)b=n.BYTE;else if(h instanceof Uint8Array)b=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)b=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:b,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:m}}function i(o,l,h){let f=l.array,m=l.updateRanges;if(n.bindBuffer(h,o),m.length===0)n.bufferSubData(h,0,f);else{m.sort((b,c)=>b.start-c.start);let u=0;for(let b=1;b<m.length;b++){let c=m[u],D=m[b];D.start<=c.start+c.count+1?c.count=Math.max(c.count,D.start+D.count-c.start):(++u,m[u]=D)}m.length=u+1;for(let b=0,c=m.length;b<c;b++){let D=m[b];n.bufferSubData(h,D.start*f.BYTES_PER_ELEMENT,f,D.start,D.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:a,update:r}}var Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nf=`#ifdef USE_AOMAP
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
#endif`,sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hf=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_f=`#define PI 3.141592653589793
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
} // validated`,bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mf=`vec3 transformedNormal = objectNormal;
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
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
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
#endif`,Zf=`uniform sampler2D dfgLUT;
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
}`,Jf=`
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qf=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,am=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,vm=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,ym=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,bm=`#define STANDARD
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
}`,Mm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Sm=`#define TOON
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
}`,Tm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Rm=`uniform float rotation;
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
}`,Im=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Jd,alphahash_pars_fragment:jd,alphamap_fragment:Kd,alphamap_pars_fragment:Qd,alphatest_fragment:ef,alphatest_pars_fragment:tf,aomap_fragment:nf,aomap_pars_fragment:sf,batching_pars_vertex:af,batching_vertex:rf,begin_vertex:of,beginnormal_vertex:lf,bsdfs:cf,iridescence_fragment:hf,bumpmap_pars_fragment:uf,clipping_planes_fragment:df,clipping_planes_pars_fragment:ff,clipping_planes_pars_vertex:pf,clipping_planes_vertex:mf,color_fragment:gf,color_pars_fragment:vf,color_pars_vertex:xf,color_vertex:yf,common:_f,cube_uv_reflection_fragment:bf,defaultnormal_vertex:Mf,displacementmap_pars_vertex:wf,displacementmap_vertex:Sf,emissivemap_fragment:Tf,emissivemap_pars_fragment:Af,colorspace_fragment:Ef,colorspace_pars_fragment:Cf,envmap_fragment:Rf,envmap_common_pars_fragment:If,envmap_pars_fragment:Pf,envmap_pars_vertex:Lf,envmap_physical_pars_fragment:Hf,envmap_vertex:Df,fog_vertex:Nf,fog_pars_vertex:Uf,fog_fragment:Ff,fog_pars_fragment:kf,gradientmap_pars_fragment:zf,lightmap_pars_fragment:Of,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:Vf,lights_pars_begin:Gf,lights_toon_fragment:Wf,lights_toon_pars_fragment:qf,lights_phong_fragment:Xf,lights_phong_pars_fragment:Yf,lights_physical_fragment:$f,lights_physical_pars_fragment:Zf,lights_fragment_begin:Jf,lights_fragment_maps:jf,lights_fragment_end:Kf,lightprobes_pars_fragment:Qf,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:tp,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:ap,map_particle_fragment:rp,map_particle_pars_fragment:op,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphinstance_vertex:hp,morphcolor_vertex:up,morphnormal_vertex:dp,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:vp,normal_pars_vertex:xp,normal_vertex:yp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:Mp,clearcoat_pars_fragment:wp,iridescence_pars_fragment:Sp,opaque_fragment:Tp,packing:Ap,premultiplied_alpha_fragment:Ep,project_vertex:Cp,dithering_fragment:Rp,dithering_pars_fragment:Ip,roughnessmap_fragment:Pp,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Dp,shadowmap_pars_vertex:Np,shadowmap_vertex:Up,shadowmask_pars_fragment:Fp,skinbase_vertex:kp,skinning_pars_vertex:zp,skinning_vertex:Op,skinnormal_vertex:Bp,specularmap_fragment:Vp,specularmap_pars_fragment:Gp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Wp,transmission_fragment:qp,transmission_pars_fragment:Xp,uv_pars_fragment:Yp,uv_pars_vertex:$p,uv_vertex:Zp,worldpos_vertex:Jp,background_vert:jp,background_frag:Kp,backgroundCube_vert:Qp,backgroundCube_frag:em,cube_vert:tm,cube_frag:nm,depth_vert:im,depth_frag:sm,distance_vert:am,distance_frag:rm,equirect_vert:om,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:dm,meshlambert_vert:fm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:vm,meshnormal_frag:xm,meshphong_vert:ym,meshphong_frag:_m,meshphysical_vert:bm,meshphysical_frag:Mm,meshtoon_vert:wm,meshtoon_frag:Sm,points_vert:Tm,points_frag:Am,shadow_vert:Em,shadow_frag:Cm,sprite_vert:Rm,sprite_frag:Im},Ye={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new xe},probesMax:{value:new xe},probesResolution:{value:new xe}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},$n={basic:{uniforms:tn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:tn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:tn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:tn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:tn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new gt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:tn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:tn([Ye.points,Ye.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:tn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:tn([Ye.common,Ye.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:tn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:tn([Ye.sprite,Ye.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:tn([Ye.common,Ye.displacementmap,{referencePosition:{value:new xe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:tn([Ye.lights,Ye.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};$n.physical={uniforms:tn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Eo={r:0,b:0,g:0},Pm=new bt,Xh=new rt;Xh.set(-1,0,0,0,1,0,0,0,1);function Lm(n,e,t,i,s,a){let r=new gt(0),o=s===!0?0:1,l,h,f=null,m=0,u=null;function b(H){let X=H.isScene===!0?H.background:null;if(X&&X.isTexture){let T=H.backgroundBlurriness>0;X=e.get(X,T)}return X}function c(H){let X=!1,T=b(H);T===null?v(r,o):T&&T.isColor&&(v(T,1),X=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||X)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function D(H,X){let T=b(X);T&&(T.isCubeTexture||T.mapping===_a)?(h===void 0&&(h=new vt(new Ts(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Zi($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=T,h.material.uniforms.backgroundBlurriness.value=X.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=X.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(X.backgroundRotation)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Xh),h.material.toneMapped=dt.getTransfer(T.colorSpace)!==_t,(f!==T||m!==T.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,m=T.version,u=n.toneMapping),h.layers.enableAll(),H.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new vt(new pa(2,2),new xt({name:"BackgroundMaterial",uniforms:Zi($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=X.backgroundIntensity,l.material.toneMapped=dt.getTransfer(T.colorSpace)!==_t,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||m!==T.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=T,m=T.version,u=n.toneMapping),l.layers.enableAll(),H.unshift(l,l.geometry,l.material,0,0,null))}function v(H,X){H.getRGB(Eo,Fl(n)),t.buffers.color.setClear(Eo.r,Eo.g,Eo.b,X,a)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(H,X=1){r.set(H),o=X,v(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(H){o=H,v(r,o)},render:c,addToRenderList:D,dispose:p}}function Dm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(k,Q,$,se,x){let g=!1,_=m(k,se,$,Q);a!==_&&(a=_,h(a.object)),g=b(k,se,$,x),g&&c(k,se,$,x),x!==null&&e.update(x,n.ELEMENT_ARRAY_BUFFER),(g||r)&&(r=!1,T(k,Q,$,se),x!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(x).buffer))}function l(){return n.createVertexArray()}function h(k){return n.bindVertexArray(k)}function f(k){return n.deleteVertexArray(k)}function m(k,Q,$,se){let x=se.wireframe===!0,g=i[Q.id];g===void 0&&(g={},i[Q.id]=g);let _=k.isInstancedMesh===!0?k.id:0,L=g[_];L===void 0&&(L={},g[_]=L);let F=L[$.id];F===void 0&&(F={},L[$.id]=F);let B=F[x];return B===void 0&&(B=u(l()),F[x]=B),B}function u(k){let Q=[],$=[],se=[];for(let x=0;x<t;x++)Q[x]=0,$[x]=0,se[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:$,attributeDivisors:se,object:k,attributes:{},index:null}}function b(k,Q,$,se){let x=a.attributes,g=Q.attributes,_=0,L=$.getAttributes();for(let F in L)if(L[F].location>=0){let R=x[F],I=g[F];if(I===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(I=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(I=k.instanceColor)),R===void 0||R.attribute!==I||I&&R.data!==I.data)return!0;_++}return a.attributesNum!==_||a.index!==se}function c(k,Q,$,se){let x={},g=Q.attributes,_=0,L=$.getAttributes();for(let F in L)if(L[F].location>=0){let R=g[F];R===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(R=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(R=k.instanceColor));let I={};I.attribute=R,R&&R.data&&(I.data=R.data),x[F]=I,_++}a.attributes=x,a.attributesNum=_,a.index=se}function D(){let k=a.newAttributes;for(let Q=0,$=k.length;Q<$;Q++)k[Q]=0}function v(k){p(k,0)}function p(k,Q){let $=a.newAttributes,se=a.enabledAttributes,x=a.attributeDivisors;$[k]=1,se[k]===0&&(n.enableVertexAttribArray(k),se[k]=1),x[k]!==Q&&(n.vertexAttribDivisor(k,Q),x[k]=Q)}function H(){let k=a.newAttributes,Q=a.enabledAttributes;for(let $=0,se=Q.length;$<se;$++)Q[$]!==k[$]&&(n.disableVertexAttribArray($),Q[$]=0)}function X(k,Q,$,se,x,g,_){_===!0?n.vertexAttribIPointer(k,Q,$,x,g):n.vertexAttribPointer(k,Q,$,se,x,g)}function T(k,Q,$,se){D();let x=se.attributes,g=$.getAttributes(),_=Q.defaultAttributeValues;for(let L in g){let F=g[L];if(F.location>=0){let B=x[L];if(B===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(B=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(B=k.instanceColor)),B!==void 0){let R=B.normalized,I=B.itemSize,V=e.get(B);if(V===void 0)continue;let W=V.buffer,w=V.type,G=V.bytesPerElement,O=w===n.INT||w===n.UNSIGNED_INT||B.gpuType===Hr;if(B.isInterleavedBufferAttribute){let N=B.data,Z=N.stride,ee=B.offset;if(N.isInstancedInterleavedBuffer){for(let J=0;J<F.locationSize;J++)p(F.location+J,N.meshPerAttribute);k.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let J=0;J<F.locationSize;J++)v(F.location+J);n.bindBuffer(n.ARRAY_BUFFER,W);for(let J=0;J<F.locationSize;J++)X(F.location+J,I/F.locationSize,w,R,Z*G,(ee+I/F.locationSize*J)*G,O)}else{if(B.isInstancedBufferAttribute){for(let N=0;N<F.locationSize;N++)p(F.location+N,B.meshPerAttribute);k.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let N=0;N<F.locationSize;N++)v(F.location+N);n.bindBuffer(n.ARRAY_BUFFER,W);for(let N=0;N<F.locationSize;N++)X(F.location+N,I/F.locationSize,w,R,I*G,I/F.locationSize*N*G,O)}}else if(_!==void 0){let R=_[L];if(R!==void 0)switch(R.length){case 2:n.vertexAttrib2fv(F.location,R);break;case 3:n.vertexAttrib3fv(F.location,R);break;case 4:n.vertexAttrib4fv(F.location,R);break;default:n.vertexAttrib1fv(F.location,R)}}}}H()}function E(){M();for(let k in i){let Q=i[k];for(let $ in Q){let se=Q[$];for(let x in se){let g=se[x];for(let _ in g)f(g[_].object),delete g[_];delete se[x]}}delete i[k]}}function C(k){if(i[k.id]===void 0)return;let Q=i[k.id];for(let $ in Q){let se=Q[$];for(let x in se){let g=se[x];for(let _ in g)f(g[_].object),delete g[_];delete se[x]}}delete i[k.id]}function y(k){for(let Q in i){let $=i[Q];for(let se in $){let x=$[se];if(x[k.id]===void 0)continue;let g=x[k.id];for(let _ in g)f(g[_].object),delete g[_];delete x[k.id]}}}function d(k){for(let Q in i){let $=i[Q],se=k.isInstancedMesh===!0?k.id:0,x=$[se];if(x!==void 0){for(let g in x){let _=x[g];for(let L in _)f(_[L].object),delete _[L];delete x[g]}delete $[se],Object.keys($).length===0&&delete i[Q]}}}function M(){P(),r=!0,a!==s&&(a=s,h(a.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfObject:d,releaseStatesOfProgram:y,initAttributes:D,enableAttribute:v,disableUnusedAttributes:H}}function Nm(n,e,t){let i;function s(l){i=l}function a(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function r(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let b=0;b<f;b++)u+=h[b];t.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Um(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(y){return!(y!==en&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let d=y===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==cn&&y!==xn&&!d&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=l(h);f!==h&&(nt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let m=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let b=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),c=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),H=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),X=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:b,maxVertexTextures:c,maxTextureSize:D,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:H,maxVaryings:X,maxFragmentUniforms:T,maxSamples:E,samples:C}}function Fm(n){let e=this,t=null,i=0,s=!1,a=!1,r=new Nn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let b=m.length!==0||u||i!==0||s;return s=u,i=m.length,b},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,u){t=f(m,u,0)},this.setState=function(m,u,b){let c=m.clippingPlanes,D=m.clipIntersection,v=m.clipShadows,p=n.get(m);if(!s||c===null||c.length===0||a&&!v)a?f(null):h();else{let H=a?0:i,X=H*4,T=p.clippingState||null;l.value=T,T=f(c,u,X,b);for(let E=0;E!==X;++E)T[E]=t[E];p.clippingState=T,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=H}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(m,u,b,c){let D=m!==null?m.length:0,v=null;if(D!==0){if(v=l.value,c!==!0||v===null){let p=b+D*4,H=u.matrixWorldInverse;o.getNormalMatrix(H),(v===null||v.length<p)&&(v=new Float32Array(p));for(let X=0,T=b;X!==D;++X,T+=4)r.copy(m[X]).applyMatrix4(H,o),r.normal.toArray(v,T),v[T+3]=r.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,v}}var Ds=4,km=6,zm=20,Om=256,Ra=new wi,Sh=new gt,Bl=null,Vl=0,Gl=0,Hl=!1,Bm=new xe,Ji=new xe,Ro=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=Bm}=a;Bl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,Vl,Gl),this._renderer.xr.enabled=Hl,e.scissorTest=!1,Ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ai||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:yn,format:en,colorSpace:Bi,depthBuffer:!1},s=Th(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(e,t,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Vm(a)),this._blurMaterial=Hm(a,e,t),this._ggxMaterial=Gm(a,e,t)}return s}_compileMaterial(e){let t=new vt(new St,e);this._renderer.compile(t,Ra)}_sceneToCubeUV(e,t,i,s,a){let l=new jt(90,1,t,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,b=m.toneMapping;m.getClearColor(Sh),m.toneMapping=kn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vt(new Ts,new oa({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let D=this._backgroundBox,v=D.material,p=!1,H=e.background;H?H.isColor&&(v.color.copy(H),e.background=null,p=!0):(v.color.copy(Sh),p=!0);for(let X=0;X<6;X++){let T=X%3;T===0?(l.up.set(0,h[X],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[X],a.y,a.z)):T===1?(l.up.set(0,0,h[X]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[X],a.z)):(l.up.set(0,h[X],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[X]));let E=this._cubeSize;Ls(s,T*E,X>2?E:0,E,E),m.setRenderTarget(s),p&&m.render(D,l),m.render(e,l)}m.toneMapping=b,m.autoClear=u,e.background=H}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ai||e.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;let o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;Ls(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Ra)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;let l=r.uniforms,h=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),m=Math.sqrt(h*h-f*f),u=h*1.25,b=m*u,{_lodMax:c}=this,D=this._sizeLods[i],v=3*D*(i>c-Ds?i-c+Ds:0),p=4*(this._cubeSize-D);l.envMap.value=e.texture,l.roughness.value=b,l.mipInt.value=c-t,Ls(a,v,p,3*D,2*D),s.setRenderTarget(a),s.render(o,Ra),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=c-i,Ls(e,v,p,3*D,2*D),s.setRenderTarget(e),s.render(o,Ra)}_blur(e,t,i,s){let a=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,r),this._blurPass(a,e,i,i,r)}_blurPass(e,t,i,s,a){let r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let h=o.uniforms;h.envMap.value=e.texture,h.sigma.value=a,h.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],m=3*f*(s>this._lodMax-Ds?s-this._lodMax+Ds:0),u=4*(this._cubeSize-f);Ls(t,m,u,3*f,2*f),r.setRenderTarget(t),r.render(l,Ra)}};function Vm(n){let e=[],t=[],i=n,s=n-Ds+1+km;for(let a=0;a<s;a++){let r=Math.pow(2,i);e.push(r);let o=1/(r-2),l=-o,h=1+o,f=[l,l,h,l,h,h,l,l,h,h,l,h],m=6,u=6,b=3,c=new Float32Array(b*u*m),D=new Float32Array(b*u*m);for(let p=0;p<m;p++){let H=p%3*2/3-1,X=p>2?0:-1,T=[H,X,0,H+2/3,X,0,H+2/3,X+1,0,H,X,0,H+2/3,X+1,0,H,X+1,0];c.set(T,b*u*p);for(let E=0;E<u;E++){let C=f[E*2]*2-1,y=f[E*2+1]*2-1;p===0?Ji.set(1,y,C):p===1?Ji.set(-C,1,-y):p===2?Ji.set(-C,y,1):p===3?Ji.set(-1,y,-C):p===4?Ji.set(-C,-1,y):Ji.set(C,y,-1),Ji.toArray(D,(p*u+E)*b)}}let v=new St;v.setAttribute("position",new Ut(c,b)),v.setAttribute("outputDirection",new Ut(D,b)),t.push(new vt(v,null)),i>Ds&&i--}return{lodMeshes:t,sizeLods:e}}function Th(n,e,t){let i=new Qt(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ls(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Gm(n,e,t){return new xt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Om,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Hm(n,e,t){return new xt({name:"SphericalGaussianBlur",defines:{SAMPLES:zm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ah(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Eh(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Lo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Io=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new la(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),a=new xt({name:"CubemapFromEquirect",uniforms:Zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Xn});a.uniforms.tEquirect.value=t;let r=new vt(s,a),o=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Et),new zr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}};function Wm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,b=!1){return u==null?null:b?r(u):a(u)}function a(u){if(u&&u.isTexture){let b=u.mapping;if(b===Br||b===Vr)if(e.has(u)){let c=e.get(u).texture;return o(c,u.mapping)}else{let c=u.image;if(c&&c.height>0){let D=new Io(c.height);return D.fromEquirectangularTexture(n,u),e.set(u,D),u.addEventListener("dispose",h),o(D.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){let b=u.mapping,c=b===Br||b===Vr,D=b===Ai||b===Yi;if(c||D){let v=t.get(u),p=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Ro(n)),v=c?i.fromEquirectangular(u,v):i.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),v.texture;if(v!==void 0)return v.texture;{let H=u.image;return c&&H&&H.height>0||D&&H&&l(H)?(i===null&&(i=new Ro(n)),v=c?i.fromEquirectangular(u):i.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),u.addEventListener("dispose",f),v.texture):null}}}return u}function o(u,b){return b===Br?u.mapping=Ai:b===Vr&&(u.mapping=Yi),u}function l(u){let b=0,c=6;for(let D=0;D<c;D++)u[D]!==void 0&&b++;return b===c}function h(u){let b=u.target;b.removeEventListener("dispose",h);let c=e.get(b);c!==void 0&&(e.delete(b),c.dispose())}function f(u){let b=u.target;b.removeEventListener("dispose",f);let c=t.get(b);c!==void 0&&(t.delete(b),c.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function qm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Oi("WebGLRenderer: "+i+" extension not supported."),s}}}function Xm(n,e,t,i){let s={},a=new WeakMap;function r(m){let u=m.target;u.index!==null&&e.remove(u.index);for(let c in u.attributes)e.remove(u.attributes[c]);u.removeEventListener("dispose",r),delete s[u.id];let b=a.get(u);b&&(e.remove(b),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(m,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(m){let u=m.attributes;for(let b in u)e.update(u[b],n.ARRAY_BUFFER)}function h(m){let u=[],b=m.index,c=m.attributes.position,D=0;if(c===void 0)return;if(b!==null){let H=b.array;D=b.version;for(let X=0,T=H.length;X<T;X+=3){let E=H[X+0],C=H[X+1],y=H[X+2];u.push(E,C,C,y,y,E)}}else{let H=c.array;D=c.version;for(let X=0,T=H.length/3-1;X<T;X+=3){let E=X+0,C=X+1,y=X+2;u.push(E,C,C,y,y,E)}}let v=new(c.count>=65535?ra:aa)(u,1);v.version=D;let p=a.get(m);p&&e.remove(p),a.set(m,v)}function f(m){let u=a.get(m);if(u){let b=m.index;b!==null&&u.version<b.version&&h(m)}else h(m);return a.get(m)}return{get:o,update:l,getWireframeAttribute:f}}function Ym(n,e,t){let i;function s(m){i=m}let a,r;function o(m){a=m.type,r=m.bytesPerElement}function l(m,u){n.drawElements(i,u,a,m*r),t.update(u,i,1)}function h(m,u,b){b!==0&&(n.drawElementsInstanced(i,u,a,m*r,b),t.update(u,i,b))}function f(m,u,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,m,0,b);let D=0;for(let v=0;v<b;v++)D+=u[v];t.update(D,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function $m(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:st("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zm(n,e,t){let i=new WeakMap,s=new yt;function a(r,o,l){let h=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==m){let M=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let b=o.morphAttributes.position!==void 0,c=o.morphAttributes.normal!==void 0,D=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],H=o.morphAttributes.color||[],X=0;b===!0&&(X=1),c===!0&&(X=2),D===!0&&(X=3);let T=o.attributes.position.count*X,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let C=new Float32Array(T*E*4*m),y=new na(C,T,E,m);y.type=xn,y.needsUpdate=!0;let d=X*4;for(let P=0;P<m;P++){let k=v[P],Q=p[P],$=H[P],se=T*E*4*P;for(let x=0;x<k.count;x++){let g=x*d;b===!0&&(s.fromBufferAttribute(k,x),C[se+g+0]=s.x,C[se+g+1]=s.y,C[se+g+2]=s.z,C[se+g+3]=0),c===!0&&(s.fromBufferAttribute(Q,x),C[se+g+4]=s.x,C[se+g+5]=s.y,C[se+g+6]=s.z,C[se+g+7]=0),D===!0&&(s.fromBufferAttribute($,x),C[se+g+8]=s.x,C[se+g+9]=s.y,C[se+g+10]=s.z,C[se+g+11]=$.itemSize===4?s.w:1)}}u={count:m,texture:y,size:new ht(T,E)},i.set(o,u),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let b=0;for(let D=0;D<h.length;D++)b+=h[D];let c=o.morphTargetsRelative?1:1-b;l.getUniforms().setValue(n,"morphTargetBaseInfluence",c),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function Jm(n,e,t,i,s){let a=new WeakMap;function r(h){let f=s.render.frame,m=h.geometry,u=e.get(h,m);if(a.get(u)!==f&&(e.update(u),a.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==f&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),a.set(h,f))),h.isSkinnedMesh){let b=h.skeleton;a.get(b)!==f&&(b.update(),a.set(b,f))}return u}function o(){a=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:o}}var jm={[_l]:"LINEAR_TONE_MAPPING",[bl]:"REINHARD_TONE_MAPPING",[Ml]:"CINEON_TONE_MAPPING",[wl]:"ACES_FILMIC_TONE_MAPPING",[Tl]:"AGX_TONE_MAPPING",[Al]:"NEUTRAL_TONE_MAPPING",[Sl]:"CUSTOM_TONE_MAPPING"};function Km(n,e,t,i,s,a){let r=new Qt(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=new St;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let f=new Tr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new vt(h,f),u=new wi(-1,1,1,-1,0,1),b=null,c=null,D=!1,v,p=null,H=[],X=!1;this.setSize=function(T,E){r.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let C=0;C<H.length;C++){let y=H[C];y.setSize&&y.setSize(T,E)}},this.setEffects=function(T){H=T,X=H.length>0&&H[0].isRenderPass===!0;let E=r.width,C=r.height;H.length>0&&o===null&&(o=new Qt(E,C,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new Qt(E,C,{type:yn,depthBuffer:!1,stencilBuffer:!1}));for(let y=0;y<H.length;y++){let d=H[y];d.setSize&&d.setSize(E,C)}},this.begin=function(T,E){if(D||T.toneMapping===kn&&H.length===0)return!1;if(p=E,E!==null){let C=E.width,y=E.height;(r.width!==C||r.height!==y)&&this.setSize(C,y)}return X===!1&&T.setRenderTarget(r),v=T.toneMapping,T.toneMapping=kn,!0},this.hasRenderPass=function(){return X},this.end=function(T,E){T.toneMapping=v,D=!0;let C=r,y=o;for(let d=0;d<H.length;d++){let M=H[d];M.enabled!==!1&&(M.render(T,y,C,E),M.needsSwap!==!1&&(C=y,y=y===o?l:o))}if(b!==T.outputColorSpace||c!==T.toneMapping){b=T.outputColorSpace,c=T.toneMapping,f.defines={},dt.getTransfer(b)===_t&&(f.defines.SRGB_TRANSFER="");let d=jm[c];d&&(f.defines[d]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(p),T.render(m,u),p=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Yh=new Kt,Xl=new qn(1,1),$h=new na,Zh=new Mr,Jh=new la,Ch=[],Rh=[],Ih=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function Us(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=Ch[s];if(a===void 0&&(a=new Float32Array(s),Ch[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Do(n,e){let t=Rh[e];t===void 0&&(t=new Int32Array(e),Rh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function t0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function i0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,i))return;Lh.set(i),n.uniformMatrix2fv(this.addr,!1,Lh),Ht(t,i)}}function s0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,i))return;Ph.set(i),n.uniformMatrix3fv(this.addr,!1,Ph),Ht(t,i)}}function a0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,i))return;Ih.set(i),n.uniformMatrix4fv(this.addr,!1,Ih),Ht(t,i)}}function r0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function o0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function l0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function c0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function h0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function u0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function d0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function f0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function p0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(Xl.compareFunction=t.isReversedDepthBuffer()?Ao:Ps,a=Xl):a=Yh,t.setTexture2D(e||a,s)}function m0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zh,s)}function g0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Jh,s)}function v0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$h,s)}function x0(n){switch(n){case 5126:return Qm;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return a0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}}function y0(n,e){n.uniform1fv(this.addr,e)}function _0(n,e){let t=Us(e,this.size,2);n.uniform2fv(this.addr,t)}function b0(n,e){let t=Us(e,this.size,3);n.uniform3fv(this.addr,t)}function M0(n,e){let t=Us(e,this.size,4);n.uniform4fv(this.addr,t)}function w0(n,e){let t=Us(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function S0(n,e){let t=Us(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T0(n,e){let t=Us(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function A0(n,e){n.uniform1iv(this.addr,e)}function E0(n,e){n.uniform2iv(this.addr,e)}function C0(n,e){n.uniform3iv(this.addr,e)}function R0(n,e){n.uniform4iv(this.addr,e)}function I0(n,e){n.uniform1uiv(this.addr,e)}function P0(n,e){n.uniform2uiv(this.addr,e)}function L0(n,e){n.uniform3uiv(this.addr,e)}function D0(n,e){n.uniform4uiv(this.addr,e)}function N0(n,e,t){let i=this.cache,s=e.length,a=Do(t,s);Gt(i,a)||(n.uniform1iv(this.addr,a),Ht(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Xl:r=Yh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function U0(n,e,t){let i=this.cache,s=e.length,a=Do(t,s);Gt(i,a)||(n.uniform1iv(this.addr,a),Ht(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Zh,a[r])}function F0(n,e,t){let i=this.cache,s=e.length,a=Do(t,s);Gt(i,a)||(n.uniform1iv(this.addr,a),Ht(i,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Jh,a[r])}function k0(n,e,t){let i=this.cache,s=e.length,a=Do(t,s);Gt(i,a)||(n.uniform1iv(this.addr,a),Ht(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||$h,a[r])}function z0(n){switch(n){case 5126:return y0;case 35664:return _0;case 35665:return b0;case 35666:return M0;case 35674:return w0;case 35675:return S0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return E0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return I0;case 36294:return P0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return k0}}var Yl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x0(t.type)}},$l=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function Dh(n,e){n.seq.push(e),n.map[e.id]=e}function O0(n,e,t){let i=n.name,s=i.length;for(Wl.lastIndex=0;;){let a=Wl.exec(i),r=Wl.lastIndex,o=a[1],l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===s){Dh(t,h===void 0?new Yl(o,n,e):new $l(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new Zl(o),Dh(t,m)),t=m}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);O0(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Nh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var B0=37297,V0=0;function G0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var Uh=new rt;function H0(n){dt._getMatrix(Uh,dt.workingColorSpace,n);let e=`mat3( ${Uh.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ks:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Fh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+G0(n.getShaderSource(e),o)}else return a}function W0(n,e){let t=H0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var q0={[_l]:"Linear",[bl]:"Reinhard",[Ml]:"Cineon",[wl]:"ACESFilmic",[Tl]:"AgX",[Al]:"Neutral",[Sl]:"Custom"};function X0(n,e){let t=q0[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Co=new xe;function Y0(){dt.getLuminanceCoefficients(Co);let n=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function Z0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Pa(n){return n!==""}function kh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(n){return n.replace(j0,Q0)}var K0=new Map;function Q0(n,e){let t=lt[e];if(t===void 0){let i=K0.get(e);if(i!==void 0)t=lt[i],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Jl(t)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(n){return n.replace(eg,tg)}function tg(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Bh(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ng={[xa]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function ig(n){return ng[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sg={[Ai]:"ENVMAP_TYPE_CUBE",[Yi]:"ENVMAP_TYPE_CUBE",[_a]:"ENVMAP_TYPE_CUBE_UV"};function ag(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":sg[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var rg={[Yi]:"ENVMAP_MODE_REFRACTION"};function og(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lg={[yl]:"ENVMAP_BLENDING_MULTIPLY",[eh]:"ENVMAP_BLENDING_MIX",[th]:"ENVMAP_BLENDING_ADD"};function cg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":lg[n.combine]||"ENVMAP_BLENDING_NONE"}function hg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ug(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=ig(t),h=ag(t),f=og(t),m=cg(t),u=hg(t),b=$0(t),c=Z0(a),D=s.createProgram(),v,p,H=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(Pa).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(v=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?lt.tonemapping_pars_fragment:"",t.toneMapping!==kn?X0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,W0("linearToOutputTexel",t.outputColorSpace),Y0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),r=Jl(r),r=kh(r,t),r=zh(r,t),o=Jl(o),o=kh(o,t),o=zh(o,t),r=Oh(r),o=Oh(o),t.isRawShaderMaterial!==!0&&(H=`#version 300 es
`,v=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===zt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let X=H+v+r,T=H+p+o,E=Nh(s,s.VERTEX_SHADER,X),C=Nh(s,s.FRAGMENT_SHADER,T);s.attachShader(D,E),s.attachShader(D,C),t.index0AttributeName!==void 0?s.bindAttribLocation(D,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(D,0,"position"),s.linkProgram(D);function y(k){if(n.debug.checkShaderErrors){let Q=s.getProgramInfoLog(D)||"",$=s.getShaderInfoLog(E)||"",se=s.getShaderInfoLog(C)||"",x=Q.trim(),g=$.trim(),_=se.trim(),L=!0,F=!0;if(s.getProgramParameter(D,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,D,E,C);else{let B=Fh(s,E,"vertex"),R=Fh(s,C,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(D,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+x+`
`+B+`
`+R)}else x!==""?nt("WebGLProgram: Program Info Log:",x):(g===""||_==="")&&(F=!1);F&&(k.diagnostics={runnable:L,programLog:x,vertexShader:{log:g,prefix:v},fragmentShader:{log:_,prefix:p}})}s.deleteShader(E),s.deleteShader(C),d=new Ns(s,D),M=J0(s,D)}let d;this.getUniforms=function(){return d===void 0&&y(this),d};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(D,B0)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(D),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=D,this.vertexShader=E,this.fragmentShader=C,this}var dg=0,jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kl(e),t.set(e,i)),i}},Kl=class{constructor(e){this.id=dg++,this.code=e,this.usedTimes=0}};function fg(n){return n===Ri||n===Aa||n===Ea}function pg(n,e,t,i,s,a){let r=new ia,o=new jl,l=new Set,h=[],f=new Map,m=i.logarithmicDepthBuffer,u=i.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(d){return l.add(d),d===0?"uv":`uv${d}`}function D(d,M,P,k,Q,$){let se=k.fog,x=Q.geometry,g=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?k.environment:null,_=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,L=e.get(d.envMap||g,_),F=L&&L.mapping===_a?L.image.height:null,B=b[d.type];d.precision!==null&&(u=i.getMaxPrecision(d.precision),u!==d.precision&&nt("WebGLProgram.getParameters:",d.precision,"not supported, using",u,"instead."));let R=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,I=R!==void 0?R.length:0,V=0;x.morphAttributes.position!==void 0&&(V=1),x.morphAttributes.normal!==void 0&&(V=2),x.morphAttributes.color!==void 0&&(V=3);let W,w,G,O;if(B){let at=$n[B];W=at.vertexShader,w=at.fragmentShader}else{W=d.vertexShader,w=d.fragmentShader;let at=o.getVertexShaderStage(d),ct=o.getFragmentShaderStage(d);o.update(d,at,ct),G=at.id,O=ct.id}let N=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),ee=Q.isInstancedMesh===!0,J=Q.isBatchedMesh===!0,A=!!d.map,z=!!d.matcap,Y=!!L,j=!!d.aoMap,re=!!d.lightMap,ne=!!d.bumpMap&&d.wireframe===!1,ae=!!d.normalMap,pe=!!d.displacementMap,he=!!d.emissiveMap,_e=!!d.metalnessMap,ve=!!d.roughnessMap,ie=d.anisotropy>0,Ee=d.clearcoat>0,Ue=d.dispersion>0,q=d.retroreflectivity>0,S=d.iridescence>0,ce=d.sheen>0,ge=d.transmission>0,me=ie&&!!d.anisotropyMap,Ae=Ee&&!!d.clearcoatMap,Re=Ee&&!!d.clearcoatNormalMap,ye=Ee&&!!d.clearcoatRoughnessMap,Te=S&&!!d.iridescenceMap,De=S&&!!d.iridescenceThicknessMap,Ge=ce&&!!d.sheenColorMap,Ne=ce&&!!d.sheenRoughnessMap,we=!!d.specularMap,Ke=!!d.specularColorMap,je=!!d.specularIntensityMap,it=ge&&!!d.transmissionMap,fe=ge&&!!d.thicknessMap,Oe=!!d.gradientMap,Se=!!d.alphaMap,Be=d.alphaTest>0,He=!!d.alphaHash,Ie=!!d.extensions,Ze=kn;d.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ze=n.toneMapping);let $e={shaderID:B,shaderType:d.type,shaderName:d.name,vertexShader:W,fragmentShader:w,defines:d.defines,customVertexShaderID:G,customFragmentShaderID:O,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:u,batching:J,batchingColor:J&&Q._colorsTexture!==null,instancing:ee,instancingColor:ee&&Q.instanceColor!==null,instancingMorph:ee&&Q.morphTexture!==null,outputColorSpace:N===null?n.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:A,matcap:z,envMap:Y,envMapMode:Y&&L.mapping,envMapCubeUVHeight:F,aoMap:j,lightMap:re,bumpMap:ne,normalMap:ae,displacementMap:pe,emissiveMap:he,normalMapObjectSpace:ae&&d.normalMapType===sh,normalMapTangentSpace:ae&&d.normalMapType===Nl,packedNormalMap:ae&&d.normalMapType===Nl&&fg(d.normalMap.format),metalnessMap:_e,roughnessMap:ve,anisotropy:ie,anisotropyMap:me,clearcoat:Ee,clearcoatMap:Ae,clearcoatNormalMap:Re,clearcoatRoughnessMap:ye,dispersion:Ue,retroreflection:q,iridescence:S,iridescenceMap:Te,iridescenceThicknessMap:De,sheen:ce,sheenColorMap:Ge,sheenRoughnessMap:Ne,specularMap:we,specularColorMap:Ke,specularIntensityMap:je,transmission:ge,transmissionMap:it,thicknessMap:fe,gradientMap:Oe,opaque:d.transparent===!1&&d.blending===Cs&&d.alphaToCoverage===!1,alphaMap:Se,alphaTest:Be,alphaHash:He,combine:d.combine,mapUv:A&&c(d.map.channel),aoMapUv:j&&c(d.aoMap.channel),lightMapUv:re&&c(d.lightMap.channel),bumpMapUv:ne&&c(d.bumpMap.channel),normalMapUv:ae&&c(d.normalMap.channel),displacementMapUv:pe&&c(d.displacementMap.channel),emissiveMapUv:he&&c(d.emissiveMap.channel),metalnessMapUv:_e&&c(d.metalnessMap.channel),roughnessMapUv:ve&&c(d.roughnessMap.channel),anisotropyMapUv:me&&c(d.anisotropyMap.channel),clearcoatMapUv:Ae&&c(d.clearcoatMap.channel),clearcoatNormalMapUv:Re&&c(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&c(d.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&c(d.iridescenceMap.channel),iridescenceThicknessMapUv:De&&c(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&c(d.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&c(d.sheenRoughnessMap.channel),specularMapUv:we&&c(d.specularMap.channel),specularColorMapUv:Ke&&c(d.specularColorMap.channel),specularIntensityMapUv:je&&c(d.specularIntensityMap.channel),transmissionMapUv:it&&c(d.transmissionMap.channel),thicknessMapUv:fe&&c(d.thicknessMap.channel),alphaMapUv:Se&&c(d.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(ae||ie),vertexNormals:!!x.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!x.attributes.uv&&(A||Se),fog:!!se,useFog:d.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||x.attributes.normal===void 0&&ae===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Z,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:V,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:$.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ze,decodeVideoTexture:A&&d.map.isVideoTexture===!0&&dt.getTransfer(d.map.colorSpace)===_t,decodeVideoTextureEmissive:he&&d.emissiveMap.isVideoTexture===!0&&dt.getTransfer(d.emissiveMap.colorSpace)===_t,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Nt,flipSided:d.side===ln,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ie&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&d.extensions.multiDraw===!0||J)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function v(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)M.push(P),M.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(p(M,d),H(M,d),M.push(n.outputColorSpace)),M.push(d.customProgramCacheKey),M.join()}function p(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapCubeUVHeight),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.morphAttributeCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbes),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function H(d,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),d.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),d.push(r.mask)}function X(d){let M=b[d.type],P;if(M){let k=$n[M];P=bh.clone(k.uniforms)}else P=d.uniforms;return P}function T(d,M){let P=f.get(M);return P!==void 0?++P.usedTimes:(P=new ug(n,M,d,s),h.push(P),f.set(M,P)),P}function E(d){if(--d.usedTimes===0){let M=h.indexOf(d);h[M]=h[h.length-1],h.pop(),f.delete(d.cacheKey),d.destroy()}}function C(d){o.remove(d)}function y(){o.dispose()}return{getParameters:D,getProgramCacheKey:v,getUniforms:X,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:y}}function mg(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Vh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gh(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(u){let b=0;return u.isInstancedMesh&&(b+=2),u.isSkinnedMesh&&(b+=1),b}function o(u,b,c,D,v,p){let H=n[e];return H===void 0?(H={id:u.id,object:u,geometry:b,material:c,materialVariant:r(u),groupOrder:D,renderOrder:u.renderOrder,z:v,group:p},n[e]=H):(H.id=u.id,H.object=u,H.geometry=b,H.material=c,H.materialVariant=r(u),H.groupOrder=D,H.renderOrder=u.renderOrder,H.z=v,H.group=p),e++,H}function l(u,b,c,D,v,p,H){H.reversedDepth===!0&&(v=-v);let X=o(u,b,c,D,v,p);c.transmission>0?i.push(X):c.transparent===!0?s.push(X):t.push(X)}function h(u,b,c,D,v,p){let H=o(u,b,c,D,v,p);c.transmission>0?i.unshift(H):c.transparent===!0?s.unshift(H):t.unshift(H)}function f(u,b){t.length>1&&t.sort(u||gg),i.length>1&&i.sort(b||Vh),s.length>1&&s.sort(b||Vh)}function m(){for(let u=e,b=n.length;u<b;u++){let c=n[u];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:h,finish:m,sort:f}}function vg(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new Gh,n.set(i,[r])):s>=a.length?(r=new Gh,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function xg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new xe,color:new gt};break;case"SpotLight":t={position:new xe,direction:new xe,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new xe,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new xe,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new xe,halfWidth:new xe,halfHeight:new xe};break}return n[e.id]=t,t}}}function yg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _g=0;function bg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Mg(n){let e=new xg,t=yg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new xe);let s=new xe,a=new bt,r=new bt;function o(h){let f=0,m=0,u=0;for(let Q=0;Q<9;Q++)i.probe[Q].set(0,0,0);let b=0,c=0,D=0,v=0,p=0,H=0,X=0,T=0,E=0,C=0,y=0,d=0,M=0,P=0;h.sort(bg);for(let Q=0,$=h.length;Q<$;Q++){let se=h[Q],x=se.color,g=se.intensity,_=se.distance,L=null;if(se.shadow&&se.shadow.map&&(se.shadow.map.texture.format===Ri?L=se.shadow.map.texture:L=se.shadow.map.depthTexture||se.shadow.map.texture),se.isAmbientLight)f+=x.r*g,m+=x.g*g,u+=x.b*g;else if(se.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(se.sh.coefficients[F],g);P++}else if(se.isSunLight){let F=e.get(se);if(F.color.copy(se.color).multiplyScalar(se.intensity),se.castShadow){let B=se.shadow,R=t.get(se);R.shadowIntensity=B.intensity,R.shadowBias=B.bias,R.shadowNormalBias=B.normalBias,R.shadowRadius=B.radius,R.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[c]=R,i.sunShadowMap[c]=L;let I=B.getViewportCount();for(let V=0;V<I;V++)i.sunShadowMatrix[D+V]=B.getMatrix(V),i.sunShadowCascade[D+V]=B._cascadeData[V];D+=I,c++}i.sun[b]=F,b++}else if(se.isDirectionalLight){let F=e.get(se);if(F.color.copy(se.color).multiplyScalar(se.intensity),se.castShadow){let B=se.shadow,R=t.get(se);R.shadowIntensity=B.intensity,R.shadowBias=B.bias,R.shadowNormalBias=B.normalBias,R.shadowRadius=B.radius,R.shadowMapSize=B.mapSize,i.directionalShadow[v]=R,i.directionalShadowMap[v]=L,i.directionalShadowMatrix[v]=se.shadow.matrix,E++}i.directional[v]=F,v++}else if(se.isSpotLight){let F=e.get(se);F.position.setFromMatrixPosition(se.matrixWorld),F.color.copy(x).multiplyScalar(g),F.distance=_,F.coneCos=Math.cos(se.angle),F.penumbraCos=Math.cos(se.angle*(1-se.penumbra)),F.decay=se.decay,i.spot[H]=F;let B=se.shadow;if(se.map&&(i.spotLightMap[d]=se.map,d++,B.updateMatrices(se),se.castShadow&&M++),i.spotLightMatrix[H]=B.matrix,se.castShadow){let R=t.get(se);R.shadowIntensity=B.intensity,R.shadowBias=B.bias,R.shadowNormalBias=B.normalBias,R.shadowRadius=B.radius,R.shadowMapSize=B.mapSize,i.spotShadow[H]=R,i.spotShadowMap[H]=L,y++}H++}else if(se.isRectAreaLight){let F=e.get(se);F.color.copy(x).multiplyScalar(g),F.halfWidth.set(se.width*.5,0,0),F.halfHeight.set(0,se.height*.5,0),i.rectArea[X]=F,X++}else if(se.isPointLight){let F=e.get(se);if(F.color.copy(se.color).multiplyScalar(se.intensity),F.distance=se.distance,F.decay=se.decay,se.castShadow){let B=se.shadow,R=t.get(se);R.shadowIntensity=B.intensity,R.shadowBias=B.bias,R.shadowNormalBias=B.normalBias,R.shadowRadius=B.radius,R.shadowMapSize=B.mapSize,R.shadowCameraNear=B.camera.near,R.shadowCameraFar=B.camera.far,i.pointShadow[p]=R,i.pointShadowMap[p]=L,i.pointShadowMatrix[p]=se.shadow.matrix,C++}i.point[p]=F,p++}else if(se.isHemisphereLight){let F=e.get(se);F.skyColor.copy(se.color).multiplyScalar(g),F.groundColor.copy(se.groundColor).multiplyScalar(g),i.hemi[T]=F,T++}}X>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ye.LTC_FLOAT_1,i.rectAreaLTC2=Ye.LTC_FLOAT_2):(i.rectAreaLTC1=Ye.LTC_HALF_1,i.rectAreaLTC2=Ye.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=u;let k=i.hash;(k.sunLength!==b||k.directionalLength!==v||k.pointLength!==p||k.spotLength!==H||k.rectAreaLength!==X||k.hemiLength!==T||k.numSunShadows!==c||k.numDirectionalShadows!==E||k.numPointShadows!==C||k.numSpotShadows!==y||k.numSpotMaps!==d||k.numLightProbes!==P)&&(i.sun.length=b,i.directional.length=v,i.spot.length=H,i.rectArea.length=X,i.point.length=p,i.hemi.length=T,i.sunShadow.length=c,i.sunShadowMap.length=c,i.sunShadowMatrix.length=D,i.sunShadowCascade.length=D,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+d-M,i.spotLightMap.length=d,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=P,k.sunLength=b,k.directionalLength=v,k.pointLength=p,k.spotLength=H,k.rectAreaLength=X,k.hemiLength=T,k.numSunShadows=c,k.numDirectionalShadows=E,k.numPointShadows=C,k.numSpotShadows=y,k.numSpotMaps=d,k.numLightProbes=P,i.version=_g++)}function l(h,f){let m=0,u=0,b=0,c=0,D=0,v=0,p=f.matrixWorldInverse;for(let H=0,X=h.length;H<X;H++){let T=h[H];if(T.isSunLight){let E=i.sun[m];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(p),m++}else if(T.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(T.isSpotLight){let E=i.spot[c];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),c++}else if(T.isRectAreaLight){let E=i.rectArea[D];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),r.identity(),a.copy(T.matrixWorld),a.premultiply(p),r.extractRotation(a),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),D++}else if(T.isPointLight){let E=i.point[b];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),b++}else if(T.isHemisphereLight){let E=i.hemi[v];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function Hh(n){let e=new Mg(n),t=[],i=[],s=[];function a(u){m.camera=u,t.length=0,i.length=0,s.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function l(u){s.push(u)}function h(){e.setup(t)}function f(u){e.setupView(t,u)}let m={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:h,setupLightsView:f,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function wg(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Hh(n),e.set(s,[o])):a>=r.length?(o=new Hh(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`,Ag=[new xe(1,0,0),new xe(-1,0,0),new xe(0,1,0),new xe(0,-1,0),new xe(0,0,1),new xe(0,0,-1)],Eg=[new xe(0,-1,0),new xe(0,-1,0),new xe(0,0,1),new xe(0,0,-1),new xe(0,-1,0),new xe(0,-1,0)],Wh=new bt,Ia=new xe,ql=new xe;function Cg(n,e,t){let i=new Wi,s=new ht,a=new ht,r=new yt,o=new Ar,l=new Er,h={},f=t.maxTextureSize,m={[Ti]:ln,[ln]:Ti,[Nt]:Nt},u=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Sg,fragmentShader:Tg}),b=u.clone();b.defines.HORIZONTAL_PASS=1;let c=new St;c.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let D=new vt(c,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let p=this.type;this.render=function(C,y,d){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||C.length===0)return;this.type===kc&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);let M=n.getRenderTarget(),P=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),Q=n.state;Q.setBlending(Xn),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let $=p!==this.type;$&&y.traverse(function(se){se.material&&(Array.isArray(se.material)?se.material.forEach(x=>x.needsUpdate=!0):se.material.needsUpdate=!0)});for(let se=0,x=C.length;se<x;se++){let g=C[se],_=g.shadow;if(_===void 0){nt("WebGLShadowMap:",g,"has no shadow.");continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;s.copy(_.mapSize);let L=_.getFrameExtents();s.multiply(L),a.copy(_.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/L.x),s.x=a.x*L.x,_.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/L.y),s.y=a.y*L.y,_.mapSize.y=a.y));let F=n.state.buffers.depth.getReversed();if(_.camera._reversedDepth=F,_.map===null||$===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===Es){if(g.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}_.map=new Qt(s.x,s.y,{format:Ri,type:yn,minFilter:Et,magFilter:Et,generateMipmaps:!1}),_.map.texture.name=g.name+".shadowMap",_.map.depthTexture=new qn(s.x,s.y,xn),_.map.depthTexture.name=g.name+".shadowMapDepth",_.map.depthTexture.format=An,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=Bt,_.map.depthTexture.magFilter=Bt}else g.isPointLight?(_.map=new Io(s.x),_.map.depthTexture=new Sr(s.x,zn)):(_.map=new Qt(s.x,s.y),_.map.depthTexture=new qn(s.x,s.y,zn)),_.map.depthTexture.name=g.name+".shadowMap",_.map.depthTexture.format=An,this.type===xa?(_.map.depthTexture.compareFunction=F?Ao:Ps,_.map.depthTexture.minFilter=Et,_.map.depthTexture.magFilter=Et):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=Bt,_.map.depthTexture.magFilter=Bt);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==s.x||_.map.height!==s.y)&&_.map.setSize(s.x,s.y);let B=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();g.isPointLight!==!0&&_.updateMatrices(g,d);for(let R=0;R<B;R++){let I=_.getCamera(R);if(g.isPointLight){let V=_.camera,W=_.matrix,w=g.distance||V.far;w!==V.far&&(V.far=w,V.updateProjectionMatrix()),Ia.setFromMatrixPosition(g.matrixWorld),V.position.copy(Ia),ql.copy(V.position),ql.add(Ag[R]),V.up.copy(Eg[R]),V.lookAt(ql),V.updateMatrixWorld(),W.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Wh.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),_._frustum.setFromProjectionMatrix(Wh,V.coordinateSystem,V.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)n.setRenderTarget(_.map,R),n.clear();else{R===0&&(n.setRenderTarget(_.map),n.clear());let V=_.getViewport(R);r.set(a.x*V.x,a.y*V.y,a.x*V.z,a.y*V.w),Q.viewport(r)}i=_.getFrustum(R),T(y,d,I,g,this.type)}_.isPointLightShadow!==!0&&this.type===Es&&H(_,d),_.needsUpdate=!1}p=this.type,v.needsUpdate=!1,n.setRenderTarget(M,P,k)};function H(C,y){let d=e.update(D);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,b.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,b.needsUpdate=!0),C.mapPass===null?C.mapPass=new Qt(s.x,s.y,{format:Ri,type:yn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(y,null,d,u,D,null),b.uniforms.shadow_pass.value=C.mapPass.texture,b.uniforms.resolution.value.set(C.map.width,C.map.height),b.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(y,null,d,b,D,null)}function X(C,y,d,M){let P=null,k=d.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(k!==void 0)P=k;else if(P=d.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let Q=P.uuid,$=y.uuid,se=h[Q];se===void 0&&(se={},h[Q]=se);let x=se[$];x===void 0&&(x=P.clone(),se[$]=x,y.addEventListener("dispose",E)),P=x}if(P.visible=y.visible,P.wireframe=y.wireframe,M===Es?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:m[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,d.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let Q=n.properties.get(P);Q.light=d}return P}function T(C,y,d,M,P){if(C.visible===!1)return;if(C.layers.test(y.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&P===Es)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,C.matrixWorld);let $=e.update(C),se=C.material;if(Array.isArray(se)){let x=$.groups;for(let g=0,_=x.length;g<_;g++){let L=x[g],F=se[L.materialIndex];if(F&&F.visible){let B=X(C,F,M,P);C.onBeforeShadow(n,C,y,d,$,B,L),n.renderBufferDirect(d,null,$,B,C,L),C.onAfterShadow(n,C,y,d,$,B,L)}}}else if(se.visible){let x=X(C,se,M,P);C.onBeforeShadow(n,C,y,d,$,x,null),n.renderBufferDirect(d,null,$,x,C,null),C.onAfterShadow(n,C,y,d,$,x,null)}}let Q=C.children;for(let $=0,se=Q.length;$<se;$++)T(Q[$],y,d,M,P)}function E(C){C.target.removeEventListener("dispose",E);for(let d in h){let M=h[d],P=C.target.uuid;P in M&&(M[P].dispose(),delete M[P])}}}function Rg(n,e){function t(){let fe=!1,Oe=new yt,Se=null,Be=new yt(0,0,0,0);return{setMask:function(He){Se!==He&&!fe&&(n.colorMask(He,He,He,He),Se=He)},setLocked:function(He){fe=He},setClear:function(He,Ie,Ze,$e,at){at===!0&&(He*=$e,Ie*=$e,Ze*=$e),Oe.set(He,Ie,Ze,$e),Be.equals(Oe)===!1&&(n.clearColor(He,Ie,Ze,$e),Be.copy(Oe))},reset:function(){fe=!1,Se=null,Be.set(-1,0,0,0)}}}function i(){let fe=!1,Oe=!1,Se=null,Be=null,He=null;return{setReversed:function(Ie){if(Oe!==Ie){let Ze=e.get("EXT_clip_control");Ie?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Oe=Ie;let $e=He;He=null,this.setClear($e)}},getReversed:function(){return Oe},setTest:function(Ie){Ie?N(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(Ie){Se!==Ie&&!fe&&(n.depthMask(Ie),Se=Ie)},setFunc:function(Ie){if(Oe&&(Ie=mh[Ie]),Be!==Ie){switch(Ie){case ur:n.depthFunc(n.NEVER);break;case dr:n.depthFunc(n.ALWAYS);break;case fr:n.depthFunc(n.LESS);break;case _s:n.depthFunc(n.LEQUAL);break;case pr:n.depthFunc(n.EQUAL);break;case mr:n.depthFunc(n.GEQUAL);break;case bs:n.depthFunc(n.GREATER);break;case gr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=Ie}},setLocked:function(Ie){fe=Ie},setClear:function(Ie){He!==Ie&&(He=Ie,Oe&&(Ie=1-Ie),n.clearDepth(Ie))},reset:function(){fe=!1,Se=null,Be=null,He=null,Oe=!1}}}function s(){let fe=!1,Oe=null,Se=null,Be=null,He=null,Ie=null,Ze=null,$e=null,at=null;return{setTest:function(ct){fe||(ct?N(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(ct){Oe!==ct&&!fe&&(n.stencilMask(ct),Oe=ct)},setFunc:function(ct,Xt,Yt){(Se!==ct||Be!==Xt||He!==Yt)&&(n.stencilFunc(ct,Xt,Yt),Se=ct,Be=Xt,He=Yt)},setOp:function(ct,Xt,Yt){(Ie!==ct||Ze!==Xt||$e!==Yt)&&(n.stencilOp(ct,Xt,Yt),Ie=ct,Ze=Xt,$e=Yt)},setLocked:function(ct){fe=ct},setClear:function(ct){at!==ct&&(n.clearStencil(ct),at=ct)},reset:function(){fe=!1,Oe=null,Se=null,Be=null,He=null,Ie=null,Ze=null,$e=null,at=null}}}let a=new t,r=new i,o=new s,l=new WeakMap,h=new WeakMap,f={},m={},u={},b=new WeakMap,c=[],D=null,v=!1,p=null,H=null,X=null,T=null,E=null,C=null,y=null,d=new gt(0,0,0),M=0,P=!1,k=null,Q=null,$=null,se=null,x=null,g=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_=!1,L=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(F)[1]),_=L>=1):F.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),_=L>=2);let B=null,R={},I=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),W=new yt().fromArray(I),w=new yt().fromArray(V);function G(fe,Oe,Se,Be){let He=new Uint8Array(4),Ie=n.createTexture();n.bindTexture(fe,Ie),n.texParameteri(fe,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(fe,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<Se;Ze++)fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?n.texImage3D(Oe,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,He):n.texImage2D(Oe+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,He);return Ie}let O={};O[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),N(n.DEPTH_TEST),r.setFunc(_s),ne(!1),ae(pl),N(n.CULL_FACE),j(Xn);function N(fe){f[fe]!==!0&&(n.enable(fe),f[fe]=!0)}function Z(fe){f[fe]!==!1&&(n.disable(fe),f[fe]=!1)}function ee(fe,Oe){return u[fe]!==Oe?(n.bindFramebuffer(fe,Oe),u[fe]=Oe,fe===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Oe),fe===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Oe),!0):!1}function J(fe,Oe){let Se=c,Be=!1;if(fe){Se=b.get(Oe),Se===void 0&&(Se=[],b.set(Oe,Se));let He=fe.textures;if(Se.length!==He.length||Se[0]!==n.COLOR_ATTACHMENT0){for(let Ie=0,Ze=He.length;Ie<Ze;Ie++)Se[Ie]=n.COLOR_ATTACHMENT0+Ie;Se.length=He.length,Be=!0}}else Se[0]!==n.BACK&&(Se[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Se)}function A(fe){return D!==fe?(n.useProgram(fe),D=fe,!0):!1}let z={[Fn]:n.FUNC_ADD,[zc]:n.FUNC_SUBTRACT,[Oc]:n.FUNC_REVERSE_SUBTRACT};z[Bc]=n.MIN,z[Vc]=n.MAX;let Y={[Gc]:n.ZERO,[Xi]:n.ONE,[Hc]:n.SRC_COLOR,[xl]:n.SRC_ALPHA,[Zc]:n.SRC_ALPHA_SATURATE,[Yc]:n.DST_COLOR,[qc]:n.DST_ALPHA,[Wc]:n.ONE_MINUS_SRC_COLOR,[ya]:n.ONE_MINUS_SRC_ALPHA,[$c]:n.ONE_MINUS_DST_COLOR,[Xc]:n.ONE_MINUS_DST_ALPHA,[Jc]:n.CONSTANT_COLOR,[jc]:n.ONE_MINUS_CONSTANT_COLOR,[Kc]:n.CONSTANT_ALPHA,[Qc]:n.ONE_MINUS_CONSTANT_ALPHA};function j(fe,Oe,Se,Be,He,Ie,Ze,$e,at,ct){if(fe===Xn){v===!0&&(Z(n.BLEND),v=!1);return}if(v===!1&&(N(n.BLEND),v=!0),fe!==Rs){if(fe!==p||ct!==P){if((H!==Fn||E!==Fn)&&(n.blendEquation(n.FUNC_ADD),H=Fn,E=Fn),ct)switch(fe){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ml:n.blendFunc(n.ONE,n.ONE);break;case gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",fe);break}else switch(fe){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ml:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gl:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",fe);break}X=null,T=null,C=null,y=null,d.set(0,0,0),M=0,p=fe,P=ct}return}He=He||Oe,Ie=Ie||Se,Ze=Ze||Be,(Oe!==H||He!==E)&&(n.blendEquationSeparate(z[Oe],z[He]),H=Oe,E=He),(Se!==X||Be!==T||Ie!==C||Ze!==y)&&(n.blendFuncSeparate(Y[Se],Y[Be],Y[Ie],Y[Ze]),X=Se,T=Be,C=Ie,y=Ze),($e.equals(d)===!1||at!==M)&&(n.blendColor($e.r,$e.g,$e.b,at),d.copy($e),M=at),p=fe,P=!1}function re(fe,Oe){fe.side===Nt?Z(n.CULL_FACE):N(n.CULL_FACE);let Se=fe.side===ln;Oe&&(Se=!Se),ne(Se),fe.blending===Cs&&fe.transparent===!1?j(Xn):j(fe.blending,fe.blendEquation,fe.blendSrc,fe.blendDst,fe.blendEquationAlpha,fe.blendSrcAlpha,fe.blendDstAlpha,fe.blendColor,fe.blendAlpha,fe.premultipliedAlpha),r.setFunc(fe.depthFunc),r.setTest(fe.depthTest),r.setMask(fe.depthWrite),a.setMask(fe.colorWrite);let Be=fe.stencilWrite;o.setTest(Be),Be&&(o.setMask(fe.stencilWriteMask),o.setFunc(fe.stencilFunc,fe.stencilRef,fe.stencilFuncMask),o.setOp(fe.stencilFail,fe.stencilZFail,fe.stencilZPass)),he(fe.polygonOffset,fe.polygonOffsetFactor,fe.polygonOffsetUnits),fe.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(fe){k!==fe&&(fe?n.frontFace(n.CW):n.frontFace(n.CCW),k=fe)}function ae(fe){fe!==Uc?(N(n.CULL_FACE),fe!==Q&&(fe===pl?n.cullFace(n.BACK):fe===Fc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),Q=fe}function pe(fe){fe!==$&&(_&&n.lineWidth(fe),$=fe)}function he(fe,Oe,Se){fe?(N(n.POLYGON_OFFSET_FILL),(se!==Oe||x!==Se)&&(se=Oe,x=Se,r.getReversed()&&(Oe=-Oe),n.polygonOffset(Oe,Se))):Z(n.POLYGON_OFFSET_FILL)}function _e(fe){fe?N(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function ve(fe){fe===void 0&&(fe=n.TEXTURE0+g-1),B!==fe&&(n.activeTexture(fe),B=fe)}function ie(fe,Oe,Se){Se===void 0&&(B===null?Se=n.TEXTURE0+g-1:Se=B);let Be=R[Se];Be===void 0&&(Be={type:void 0,texture:void 0},R[Se]=Be),(Be.type!==fe||Be.texture!==Oe)&&(B!==Se&&(n.activeTexture(Se),B=Se),n.bindTexture(fe,Oe||O[fe]),Be.type=fe,Be.texture=Oe)}function Ee(){let fe=R[B];fe!==void 0&&fe.type!==void 0&&(n.bindTexture(fe.type,null),fe.type=void 0,fe.texture=void 0)}function Ue(){try{n.compressedTexImage2D(...arguments)}catch(fe){st("WebGLState:",fe)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(fe){st("WebGLState:",fe)}}function S(){try{n.texSubImage2D(...arguments)}catch(fe){st("WebGLState:",fe)}}function ce(){try{n.texSubImage3D(...arguments)}catch(fe){st("WebGLState:",fe)}}function ge(){try{n.compressedTexSubImage2D(...arguments)}catch(fe){st("WebGLState:",fe)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(fe){st("WebGLState:",fe)}}function Ae(){try{n.texStorage2D(...arguments)}catch(fe){st("WebGLState:",fe)}}function Re(){try{n.texStorage3D(...arguments)}catch(fe){st("WebGLState:",fe)}}function ye(){try{n.texImage2D(...arguments)}catch(fe){st("WebGLState:",fe)}}function Te(){try{n.texImage3D(...arguments)}catch(fe){st("WebGLState:",fe)}}function De(fe){return m[fe]!==void 0?m[fe]:n.getParameter(fe)}function Ge(fe,Oe){m[fe]!==Oe&&(n.pixelStorei(fe,Oe),m[fe]=Oe)}function Ne(fe){W.equals(fe)===!1&&(n.scissor(fe.x,fe.y,fe.z,fe.w),W.copy(fe))}function we(fe){w.equals(fe)===!1&&(n.viewport(fe.x,fe.y,fe.z,fe.w),w.copy(fe))}function Ke(fe,Oe){let Se=h.get(Oe);Se===void 0&&(Se=new WeakMap,h.set(Oe,Se));let Be=Se.get(fe);Be===void 0&&(Be=n.getUniformBlockIndex(Oe,fe.name),Se.set(fe,Be))}function je(fe,Oe){let Be=h.get(Oe).get(fe);l.get(Oe)!==Be&&(n.uniformBlockBinding(Oe,Be,fe.__bindingPointIndex),l.set(Oe,Be))}function it(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},m={},B=null,R={},u={},b=new WeakMap,c=[],D=null,v=!1,p=null,H=null,X=null,T=null,E=null,C=null,y=null,d=new gt(0,0,0),M=0,P=!1,k=null,Q=null,$=null,se=null,x=null,W.set(0,0,n.canvas.width,n.canvas.height),w.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:N,disable:Z,bindFramebuffer:ee,drawBuffers:J,useProgram:A,setBlending:j,setMaterial:re,setFlipSided:ne,setCullFace:ae,setLineWidth:pe,setPolygonOffset:he,setScissorTest:_e,activeTexture:ve,bindTexture:ie,unbindTexture:Ee,compressedTexImage2D:Ue,compressedTexImage3D:q,texImage2D:ye,texImage3D:Te,pixelStorei:Ge,getParameter:De,updateUBOMapping:Ke,uniformBlockBinding:je,texStorage2D:Ae,texStorage3D:Re,texSubImage2D:S,texSubImage3D:ce,compressedTexSubImage2D:ge,compressedTexSubImage3D:me,scissor:Ne,viewport:we,reset:it}}function Ig(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ht,f=new WeakMap,m=new Set,u,b=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function D(q,S){return c?new OffscreenCanvas(q,S):ea("canvas")}function v(q,S,ce){let ge=1,me=Ue(q);if((me.width>ce||me.height>ce)&&(ge=ce/Math.max(me.width,me.height)),ge<1)if(typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&q instanceof ImageBitmap||typeof VideoFrame<"u"&&q instanceof VideoFrame){let Ae=Math.floor(ge*me.width),Re=Math.floor(ge*me.height);u===void 0&&(u=D(Ae,Re));let ye=S?D(Ae,Re):u;return ye.width=Ae,ye.height=Re,ye.getContext("2d").drawImage(q,0,0,Ae,Re),nt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ae+"x"+Re+")."),ye}else return"data"in q&&nt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),q;return q}function p(q){return q.generateMipmaps}function H(q){n.generateMipmap(q)}function X(q){return q.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:q.isWebGL3DRenderTarget?n.TEXTURE_3D:q.isWebGLArrayRenderTarget||q.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(q,S,ce,ge,me,Ae=!1){if(q!==null){if(n[q]!==void 0)return n[q];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+q+"'")}let Re;ge&&(Re=e.get("EXT_texture_norm16"),Re||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ye=S;if(S===n.RED&&(ce===n.FLOAT&&(ye=n.R32F),ce===n.HALF_FLOAT&&(ye=n.R16F),ce===n.UNSIGNED_BYTE&&(ye=n.R8),ce===n.UNSIGNED_SHORT&&Re&&(ye=Re.R16_EXT),ce===n.SHORT&&Re&&(ye=Re.R16_SNORM_EXT)),S===n.RED_INTEGER&&(ce===n.UNSIGNED_BYTE&&(ye=n.R8UI),ce===n.UNSIGNED_SHORT&&(ye=n.R16UI),ce===n.UNSIGNED_INT&&(ye=n.R32UI),ce===n.BYTE&&(ye=n.R8I),ce===n.SHORT&&(ye=n.R16I),ce===n.INT&&(ye=n.R32I)),S===n.RG&&(ce===n.FLOAT&&(ye=n.RG32F),ce===n.HALF_FLOAT&&(ye=n.RG16F),ce===n.UNSIGNED_BYTE&&(ye=n.RG8),ce===n.UNSIGNED_SHORT&&Re&&(ye=Re.RG16_EXT),ce===n.SHORT&&Re&&(ye=Re.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(ce===n.UNSIGNED_BYTE&&(ye=n.RG8UI),ce===n.UNSIGNED_SHORT&&(ye=n.RG16UI),ce===n.UNSIGNED_INT&&(ye=n.RG32UI),ce===n.BYTE&&(ye=n.RG8I),ce===n.SHORT&&(ye=n.RG16I),ce===n.INT&&(ye=n.RG32I)),S===n.RGB_INTEGER&&(ce===n.UNSIGNED_BYTE&&(ye=n.RGB8UI),ce===n.UNSIGNED_SHORT&&(ye=n.RGB16UI),ce===n.UNSIGNED_INT&&(ye=n.RGB32UI),ce===n.BYTE&&(ye=n.RGB8I),ce===n.SHORT&&(ye=n.RGB16I),ce===n.INT&&(ye=n.RGB32I)),S===n.RGBA_INTEGER&&(ce===n.UNSIGNED_BYTE&&(ye=n.RGBA8UI),ce===n.UNSIGNED_SHORT&&(ye=n.RGBA16UI),ce===n.UNSIGNED_INT&&(ye=n.RGBA32UI),ce===n.BYTE&&(ye=n.RGBA8I),ce===n.SHORT&&(ye=n.RGBA16I),ce===n.INT&&(ye=n.RGBA32I)),S===n.RGB&&(ce===n.UNSIGNED_SHORT&&Re&&(ye=Re.RGB16_EXT),ce===n.SHORT&&Re&&(ye=Re.RGB16_SNORM_EXT),ce===n.UNSIGNED_INT_5_9_9_9_REV&&(ye=n.RGB9_E5),ce===n.UNSIGNED_INT_10F_11F_11F_REV&&(ye=n.R11F_G11F_B10F)),S===n.RGBA){let Te=Ae?Ks:dt.getTransfer(me);ce===n.FLOAT&&(ye=n.RGBA32F),ce===n.HALF_FLOAT&&(ye=n.RGBA16F),ce===n.UNSIGNED_BYTE&&(ye=Te===_t?n.SRGB8_ALPHA8:n.RGBA8),ce===n.UNSIGNED_SHORT&&Re&&(ye=Re.RGBA16_EXT),ce===n.SHORT&&Re&&(ye=Re.RGBA16_SNORM_EXT),ce===n.UNSIGNED_SHORT_4_4_4_4&&(ye=n.RGBA4),ce===n.UNSIGNED_SHORT_5_5_5_1&&(ye=n.RGB5_A1)}return(ye===n.R16F||ye===n.R32F||ye===n.RG16F||ye===n.RG32F||ye===n.RGBA16F||ye===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function E(q,S){let ce;return q?S===null||S===zn||S===Is?ce=n.DEPTH24_STENCIL8:S===xn?ce=n.DEPTH32F_STENCIL8:S===Ei&&(ce=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zn||S===Is?ce=n.DEPTH_COMPONENT24:S===xn?ce=n.DEPTH_COMPONENT32F:S===Ei&&(ce=n.DEPTH_COMPONENT16),ce}function C(q,S){return p(q)===!0||q.isFramebufferTexture&&q.minFilter!==Bt&&q.minFilter!==Et?Math.log2(Math.max(S.width,S.height))+1:q.mipmaps!==void 0&&q.mipmaps.length>0?q.mipmaps.length:q.isCompressedTexture&&Array.isArray(q.image)?S.mipmaps.length:1}function y(q){let S=q.target;S.removeEventListener("dispose",y),M(S),S.isVideoTexture&&f.delete(S),S.isHTMLTexture&&m.delete(S)}function d(q){let S=q.target;S.removeEventListener("dispose",d),k(S)}function M(q){let S=i.get(q);if(S.__webglInit===void 0)return;let ce=q.source,ge=b.get(ce);if(ge){let me=ge[S.__cacheKey];me.usedTimes--,me.usedTimes===0&&P(q),Object.keys(ge).length===0&&b.delete(ce)}i.remove(q)}function P(q){let S=i.get(q);n.deleteTexture(S.__webglTexture);let ce=q.source,ge=b.get(ce);delete ge[S.__cacheKey],r.memory.textures--}function k(q){let S=i.get(q);if(q.depthTexture&&(q.depthTexture.dispose(),i.remove(q.depthTexture)),q.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(S.__webglFramebuffer[ge]))for(let me=0;me<S.__webglFramebuffer[ge].length;me++)n.deleteFramebuffer(S.__webglFramebuffer[ge][me]);else n.deleteFramebuffer(S.__webglFramebuffer[ge]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ge])}else{if(Array.isArray(S.__webglFramebuffer))for(let ge=0;ge<S.__webglFramebuffer.length;ge++)n.deleteFramebuffer(S.__webglFramebuffer[ge]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ge=0;ge<S.__webglColorRenderbuffer.length;ge++)S.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ge]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ce=q.textures;for(let ge=0,me=ce.length;ge<me;ge++){let Ae=i.get(ce[ge]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),r.memory.textures--),i.remove(ce[ge])}i.remove(q)}let Q=0;function $(){Q=0}function se(){return Q}function x(q){Q=q}function g(){let q=Q;return q>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(q+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,q}function _(q){let S=[];return S.push(q.wrapS),S.push(q.wrapT),S.push(q.wrapR||0),S.push(q.magFilter),S.push(q.minFilter),S.push(q.anisotropy),S.push(q.internalFormat),S.push(q.format),S.push(q.type),S.push(q.generateMipmaps),S.push(q.premultiplyAlpha),S.push(q.flipY),S.push(q.unpackAlignment),S.push(q.colorSpace),S.join()}function L(q,S){let ce=i.get(q);if(q.isVideoTexture&&ie(q),q.isRenderTargetTexture===!1&&q.isExternalTexture!==!0&&q.version>0&&ce.__version!==q.version){let ge=q.image;if(ge===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(ce,q,S);return}}else q.isExternalTexture&&(ce.__webglTexture=q.sourceTexture?q.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ce.__webglTexture,n.TEXTURE0+S)}function F(q,S){let ce=i.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&ce.__version!==q.version){Z(ce,q,S);return}else q.isExternalTexture&&(ce.__webglTexture=q.sourceTexture?q.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ce.__webglTexture,n.TEXTURE0+S)}function B(q,S){let ce=i.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&ce.__version!==q.version){Z(ce,q,S);return}t.bindTexture(n.TEXTURE_3D,ce.__webglTexture,n.TEXTURE0+S)}function R(q,S){let ce=i.get(q);if(q.isCubeDepthTexture!==!0&&q.version>0&&ce.__version!==q.version){ee(ce,q,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture,n.TEXTURE0+S)}let I={[gi]:n.REPEAT,[Tn]:n.CLAMP_TO_EDGE,[vr]:n.MIRRORED_REPEAT},V={[Bt]:n.NEAREST,[nh]:n.NEAREST_MIPMAP_NEAREST,[ba]:n.NEAREST_MIPMAP_LINEAR,[Et]:n.LINEAR,[Gr]:n.LINEAR_MIPMAP_NEAREST,[Rn]:n.LINEAR_MIPMAP_LINEAR},W={[rh]:n.NEVER,[uh]:n.ALWAYS,[oh]:n.LESS,[Ps]:n.LEQUAL,[lh]:n.EQUAL,[Ao]:n.GEQUAL,[ch]:n.GREATER,[hh]:n.NOTEQUAL};function w(q,S){if(S.type===xn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Et||S.magFilter===Gr||S.magFilter===ba||S.magFilter===Rn||S.minFilter===Et||S.minFilter===Gr||S.minFilter===ba||S.minFilter===Rn)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(q,n.TEXTURE_WRAP_S,I[S.wrapS]),n.texParameteri(q,n.TEXTURE_WRAP_T,I[S.wrapT]),(q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY)&&n.texParameteri(q,n.TEXTURE_WRAP_R,I[S.wrapR]),n.texParameteri(q,n.TEXTURE_MAG_FILTER,V[S.magFilter]),n.texParameteri(q,n.TEXTURE_MIN_FILTER,V[S.minFilter]),S.compareFunction&&(n.texParameteri(q,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(q,n.TEXTURE_COMPARE_FUNC,W[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bt||S.minFilter!==ba&&S.minFilter!==Rn||S.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");n.texParameterf(q,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function G(q,S){let ce=!1;q.__webglInit===void 0&&(q.__webglInit=!0,S.addEventListener("dispose",y));let ge=S.source,me=b.get(ge);me===void 0&&(me={},b.set(ge,me));let Ae=_(S);if(Ae!==q.__cacheKey){me[Ae]===void 0&&(me[Ae]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ce=!0),me[Ae].usedTimes++;let Re=me[q.__cacheKey];Re!==void 0&&(me[q.__cacheKey].usedTimes--,Re.usedTimes===0&&P(S)),q.__cacheKey=Ae,q.__webglTexture=me[Ae].texture}return ce}function O(q,S,ce){return Math.floor(Math.floor(q/ce)/S)}function N(q,S,ce,ge){let Ae=q.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,ce,ge,S.data);else{Ae.sort((Ge,Ne)=>Ge.start-Ne.start);let Re=0;for(let Ge=1;Ge<Ae.length;Ge++){let Ne=Ae[Re],we=Ae[Ge],Ke=Ne.start+Ne.count,je=O(we.start,S.width,4),it=O(Ne.start,S.width,4);we.start<=Ke+1&&je===it&&O(we.start+we.count-1,S.width,4)===je?Ne.count=Math.max(Ne.count,we.start+we.count-Ne.start):(++Re,Ae[Re]=we)}Ae.length=Re+1;let ye=t.getParameter(n.UNPACK_ROW_LENGTH),Te=t.getParameter(n.UNPACK_SKIP_PIXELS),De=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Ge=0,Ne=Ae.length;Ge<Ne;Ge++){let we=Ae[Ge],Ke=Math.floor(we.start/4),je=Math.ceil(we.count/4),it=Ke%S.width,fe=Math.floor(Ke/S.width),Oe=je,Se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,it),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(n.TEXTURE_2D,0,it,fe,Oe,Se,ce,ge,S.data)}q.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ye),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function Z(q,S,ce){let ge=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ge=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ge=n.TEXTURE_3D);let me=G(q,S),Ae=S.source;t.bindTexture(ge,q.__webglTexture,n.TEXTURE0+ce);let Re=i.get(Ae);if(Ae.version!==Re.__version||me===!0){if(t.activeTexture(n.TEXTURE0+ce),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Se=dt.getPrimaries(dt.workingColorSpace),Be=S.colorSpace===On?null:dt.getPrimaries(S.colorSpace),He=S.colorSpace===On||Se===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Te=v(S.image,!1,s.maxTextureSize);Te=Ee(S,Te);let De=a.convert(S.format,S.colorSpace),Ge=a.convert(S.type),Ne=T(S.internalFormat,De,Ge,S.normalized,S.colorSpace,S.isVideoTexture);w(ge,S);let we,Ke=S.mipmaps,je=S.isVideoTexture!==!0,it=Re.__version===void 0||me===!0,fe=Ae.dataReady,Oe=C(S,Te);if(S.isDepthTexture)Ne=E(S.format===Ci,S.type),it&&(je?t.texStorage2D(n.TEXTURE_2D,1,Ne,Te.width,Te.height):t.texImage2D(n.TEXTURE_2D,0,Ne,Te.width,Te.height,0,De,Ge,null));else if(S.isDataTexture)if(Ke.length>0){je&&it&&t.texStorage2D(n.TEXTURE_2D,Oe,Ne,Ke[0].width,Ke[0].height);for(let Se=0,Be=Ke.length;Se<Be;Se++)we=Ke[Se],je?fe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,we.width,we.height,De,Ge,we.data):t.texImage2D(n.TEXTURE_2D,Se,Ne,we.width,we.height,0,De,Ge,we.data);S.generateMipmaps=!1}else je?(it&&t.texStorage2D(n.TEXTURE_2D,Oe,Ne,Te.width,Te.height),fe&&N(S,Te,De,Ge)):t.texImage2D(n.TEXTURE_2D,0,Ne,Te.width,Te.height,0,De,Ge,Te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){je&&it&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,Ne,Ke[0].width,Ke[0].height,Te.depth);for(let Se=0,Be=Ke.length;Se<Be;Se++)if(we=Ke[Se],S.format!==en)if(De!==null)if(je){if(fe)if(S.layerUpdates.size>0){let He=Ol(we.width,we.height,S.format,S.type);for(let Ie of S.layerUpdates){let Ze=we.data.subarray(Ie*He/we.data.BYTES_PER_ELEMENT,(Ie+1)*He/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Ie,we.width,we.height,1,De,Ze)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,we.width,we.height,Te.depth,De,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,Ne,we.width,we.height,Te.depth,0,we.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,we.width,we.height,Te.depth,De,Ge,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,Ne,we.width,we.height,Te.depth,0,De,Ge,we.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{je&&it&&t.texStorage2D(n.TEXTURE_2D,Oe,Ne,Ke[0].width,Ke[0].height);for(let Se=0,Be=Ke.length;Se<Be;Se++)we=Ke[Se],S.format!==en?De!==null?je?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,we.width,we.height,De,we.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,Ne,we.width,we.height,0,we.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?fe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,we.width,we.height,De,Ge,we.data):t.texImage2D(n.TEXTURE_2D,Se,Ne,we.width,we.height,0,De,Ge,we.data)}else if(S.isDataArrayTexture)if(je){if(it&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,Ne,Te.width,Te.height,Te.depth),fe)if(S.layerUpdates.size>0){let Se=Ol(Te.width,Te.height,S.format,S.type);for(let Be of S.layerUpdates){let He=Te.data.subarray(Be*Se/Te.data.BYTES_PER_ELEMENT,(Be+1)*Se/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,Te.width,Te.height,1,De,Ge,He)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,De,Ge,Te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,Te.width,Te.height,Te.depth,0,De,Ge,Te.data);else if(S.isData3DTexture)je?(it&&t.texStorage3D(n.TEXTURE_3D,Oe,Ne,Te.width,Te.height,Te.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,De,Ge,Te.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,Te.width,Te.height,Te.depth,0,De,Ge,Te.data);else if(S.isFramebufferTexture){if(it)if(je)t.texStorage2D(n.TEXTURE_2D,Oe,Ne,Te.width,Te.height);else{let Se=Te.width,Be=Te.height;for(let He=0;He<Oe;He++)t.texImage2D(n.TEXTURE_2D,He,Ne,Se,Be,0,De,Ge,null),Se>>=1,Be>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let Se=n.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),Te.parentNode!==Se){Se.appendChild(Te),m.add(S),Se.onpaint=Be=>{let He=Be.changedElements;for(let Ie of m)He.includes(Ie.image)&&(Ie.needsUpdate=!0)},Se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Te);else{let He=n.RGBA,Ie=n.RGBA,Ze=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,Ie,Ze,Te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ke.length>0){if(je&&it){let Se=Ue(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Oe,Ne,Se.width,Se.height)}for(let Se=0,Be=Ke.length;Se<Be;Se++)we=Ke[Se],je?fe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,De,Ge,we):t.texImage2D(n.TEXTURE_2D,Se,Ne,De,Ge,we);S.generateMipmaps=!1}else if(je){if(it){let Se=Ue(Te);t.texStorage2D(n.TEXTURE_2D,Oe,Ne,Se.width,Se.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,Ge,Te)}else t.texImage2D(n.TEXTURE_2D,0,Ne,De,Ge,Te);p(S)&&H(ge),Re.__version=Ae.version,S.onUpdate&&S.onUpdate(S)}q.__version=S.version}function ee(q,S,ce){if(S.image.length!==6)return;let ge=G(q,S),me=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+ce);let Ae=i.get(me);if(me.version!==Ae.__version||ge===!0){t.activeTexture(n.TEXTURE0+ce);let Re=dt.getPrimaries(dt.workingColorSpace),ye=S.colorSpace===On?null:dt.getPrimaries(S.colorSpace),Te=S.colorSpace===On||Re===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let De=S.isCompressedTexture||S.image[0].isCompressedTexture,Ge=S.image[0]&&S.image[0].isDataTexture,Ne=[];for(let Ie=0;Ie<6;Ie++)!De&&!Ge?Ne[Ie]=v(S.image[Ie],!0,s.maxCubemapSize):Ne[Ie]=Ge?S.image[Ie].image:S.image[Ie],Ne[Ie]=Ee(S,Ne[Ie]);let we=Ne[0],Ke=a.convert(S.format,S.colorSpace),je=a.convert(S.type),it=T(S.internalFormat,Ke,je,S.normalized,S.colorSpace),fe=S.isVideoTexture!==!0,Oe=Ae.__version===void 0||ge===!0,Se=me.dataReady,Be=C(S,we);w(n.TEXTURE_CUBE_MAP,S);let He;if(De){fe&&Oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,it,we.width,we.height);for(let Ie=0;Ie<6;Ie++){He=Ne[Ie].mipmaps;for(let Ze=0;Ze<He.length;Ze++){let $e=He[Ze];S.format!==en?Ke!==null?fe?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ze,0,0,$e.width,$e.height,Ke,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ze,it,$e.width,$e.height,0,$e.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ze,0,0,$e.width,$e.height,Ke,je,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ze,it,$e.width,$e.height,0,Ke,je,$e.data)}}}else{if(He=S.mipmaps,fe&&Oe){He.length>0&&Be++;let Ie=Ue(Ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,it,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Ge){fe?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Ne[Ie].width,Ne[Ie].height,Ke,je,Ne[Ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,it,Ne[Ie].width,Ne[Ie].height,0,Ke,je,Ne[Ie].data);for(let Ze=0;Ze<He.length;Ze++){let at=He[Ze].image[Ie].image;fe?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ze+1,0,0,at.width,at.height,Ke,je,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ze+1,it,at.width,at.height,0,Ke,je,at.data)}}else{fe?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Ke,je,Ne[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,it,Ke,je,Ne[Ie]);for(let Ze=0;Ze<He.length;Ze++){let $e=He[Ze];fe?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ze+1,0,0,Ke,je,$e.image[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Ze+1,it,Ke,je,$e.image[Ie])}}}p(S)&&H(n.TEXTURE_CUBE_MAP),Ae.__version=me.version,S.onUpdate&&S.onUpdate(S)}q.__version=S.version}function J(q,S,ce,ge,me,Ae){let Re=a.convert(ce.format,ce.colorSpace),ye=a.convert(ce.type),Te=T(ce.internalFormat,Re,ye,ce.normalized,ce.colorSpace),De=i.get(S),Ge=i.get(ce);if(Ge.__renderTarget=S,!De.__hasExternalTextures){let Ne=Math.max(1,S.width>>Ae),we=Math.max(1,S.height>>Ae);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Ae,Te,Ne,we,S.depth,0,Re,ye,null):t.texImage2D(me,Ae,Te,Ne,we,0,Re,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,q),ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,me,Ge.__webglTexture,0,_e(S)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ge,me,Ge.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function A(q,S,ce){if(n.bindRenderbuffer(n.RENDERBUFFER,q),S.depthBuffer){let ge=S.depthTexture,me=ge&&ge.isDepthTexture?ge.type:null,Ae=E(S.stencilBuffer,me),Re=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(S),Ae,S.width,S.height):ce?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(S),Ae,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,q)}else{let ge=S.textures;for(let me=0;me<ge.length;me++){let Ae=ge[me],Re=a.convert(Ae.format,Ae.colorSpace),ye=a.convert(Ae.type),Te=T(Ae.internalFormat,Re,ye,Ae.normalized,Ae.colorSpace);ve(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(S),Te,S.width,S.height):ce?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(S),Te,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Te,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function z(q,S,ce){let ge=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,q),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(S.depthTexture);if(me.__renderTarget=S,(!me.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ge){if(me.__webglInit===void 0&&(me.__webglInit=!0,S.depthTexture.addEventListener("dispose",y)),me.__webglTexture===void 0){me.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),w(n.TEXTURE_CUBE_MAP,S.depthTexture);let De=a.convert(S.depthTexture.format),Ge=a.convert(S.depthTexture.type),Ne;S.depthTexture.format===An?Ne=n.DEPTH_COMPONENT24:S.depthTexture.format===Ci&&(Ne=n.DEPTH24_STENCIL8);for(let we=0;we<6;we++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,S.width,S.height,0,De,Ge,null)}}else L(S.depthTexture,0);let Ae=me.__webglTexture,Re=_e(S),ye=ge?n.TEXTURE_CUBE_MAP_POSITIVE_X+ce:n.TEXTURE_2D,Te=S.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===An)ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,ye,Ae,0,Re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,ye,Ae,0);else if(S.depthTexture.format===Ci)ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,ye,Ae,0,Re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,ye,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y(q){let S=i.get(q),ce=q.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==q.depthTexture){let ge=q.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ge){let me=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ge.removeEventListener("dispose",me)};ge.addEventListener("dispose",me),S.__depthDisposeCallback=me}S.__boundDepthTexture=ge}if(q.depthTexture&&!S.__autoAllocateDepthBuffer)if(ce)for(let ge=0;ge<6;ge++)z(S.__webglFramebuffer[ge],q,ge);else{let ge=q.texture.mipmaps;ge&&ge.length>0?z(S.__webglFramebuffer[0],q,0):z(S.__webglFramebuffer,q,0)}else if(ce){S.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ge]),S.__webglDepthbuffer[ge]===void 0)S.__webglDepthbuffer[ge]=n.createRenderbuffer(),A(S.__webglDepthbuffer[ge],q,!1);else{let me=q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=S.__webglDepthbuffer[ge];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ae)}}else{let ge=q.texture.mipmaps;if(ge&&ge.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),A(S.__webglDepthbuffer,q,!1);else{let me=q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function j(q,S,ce){let ge=i.get(q);S!==void 0&&J(ge.__webglFramebuffer,q,q.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ce!==void 0&&Y(q)}function re(q){let S=q.texture,ce=i.get(q),ge=i.get(S);q.addEventListener("dispose",d);let me=q.textures,Ae=q.isWebGLCubeRenderTarget===!0,Re=me.length>1;if(Re||(ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture()),ge.__version=S.version,r.memory.textures++),Ae){ce.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(S.mipmaps&&S.mipmaps.length>0){ce.__webglFramebuffer[ye]=[];for(let Te=0;Te<S.mipmaps.length;Te++)ce.__webglFramebuffer[ye][Te]=n.createFramebuffer()}else ce.__webglFramebuffer[ye]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){ce.__webglFramebuffer=[];for(let ye=0;ye<S.mipmaps.length;ye++)ce.__webglFramebuffer[ye]=n.createFramebuffer()}else ce.__webglFramebuffer=n.createFramebuffer();if(Re)for(let ye=0,Te=me.length;ye<Te;ye++){let De=i.get(me[ye]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),r.memory.textures++)}if(q.samples>0&&ve(q)===!1){ce.__webglMultisampledFramebuffer=n.createFramebuffer(),ce.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer);for(let ye=0;ye<me.length;ye++){let Te=me[ye];ce.__webglColorRenderbuffer[ye]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ce.__webglColorRenderbuffer[ye]);let De=a.convert(Te.format,Te.colorSpace),Ge=a.convert(Te.type),Ne=T(Te.internalFormat,De,Ge,Te.normalized,Te.colorSpace,q.isXRRenderTarget===!0),we=_e(q);n.renderbufferStorageMultisample(n.RENDERBUFFER,we,Ne,q.width,q.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,ce.__webglColorRenderbuffer[ye])}n.bindRenderbuffer(n.RENDERBUFFER,null),q.depthBuffer&&(ce.__webglDepthRenderbuffer=n.createRenderbuffer(),A(ce.__webglDepthRenderbuffer,q,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ge.__webglTexture),w(n.TEXTURE_CUBE_MAP,S);for(let ye=0;ye<6;ye++)if(S.mipmaps&&S.mipmaps.length>0)for(let Te=0;Te<S.mipmaps.length;Te++)J(ce.__webglFramebuffer[ye][Te],q,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Te);else J(ce.__webglFramebuffer[ye],q,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);p(S)&&H(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ye=0,Te=me.length;ye<Te;ye++){let De=me[ye],Ge=i.get(De),Ne=n.TEXTURE_2D;(q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(Ne=q.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,Ge.__webglTexture),w(Ne,De),J(ce.__webglFramebuffer,q,De,n.COLOR_ATTACHMENT0+ye,Ne,0),p(De)&&H(Ne)}t.unbindTexture()}else{let ye=n.TEXTURE_2D;if((q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(ye=q.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,ge.__webglTexture),w(ye,S),S.mipmaps&&S.mipmaps.length>0)for(let Te=0;Te<S.mipmaps.length;Te++)J(ce.__webglFramebuffer[Te],q,S,n.COLOR_ATTACHMENT0,ye,Te);else J(ce.__webglFramebuffer,q,S,n.COLOR_ATTACHMENT0,ye,0);p(S)&&H(ye),t.unbindTexture()}q.depthBuffer&&Y(q)}function ne(q){let S=q.textures;for(let ce=0,ge=S.length;ce<ge;ce++){let me=S[ce];if(p(me)){let Ae=X(q),Re=i.get(me).__webglTexture;t.bindTexture(Ae,Re),H(Ae),t.unbindTexture()}}}let ae=[],pe=[];function he(q){if(q.samples>0){if(ve(q)===!1){let S=q.textures,ce=q.width,ge=q.height,me=n.COLOR_BUFFER_BIT,Ae=q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(q),ye=S.length>1;if(ye)for(let De=0;De<S.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Te=q.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let De=0;De<S.length;De++){if(q.resolveDepthBuffer&&(q.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),q.stencilBuffer&&q.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),ye){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[De]);let Ge=i.get(S[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,ce,ge,0,0,ce,ge,me,n.NEAREST),l===!0&&(ae.length=0,pe.length=0,ae.push(n.COLOR_ATTACHMENT0+De),q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&(ae.push(Ae),pe.push(Ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ye)for(let De=0;De<S.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Re.__webglColorRenderbuffer[De]);let Ge=i.get(S[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&l){let S=q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function _e(q){return Math.min(s.maxSamples,q.samples)}function ve(q){let S=i.get(q);return q.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ie(q){let S=r.render.frame;f.get(q)!==S&&(f.set(q,S),q.update())}function Ee(q,S){let ce=q.colorSpace,ge=q.format,me=q.type;return q.isCompressedTexture===!0||q.isVideoTexture===!0||ce!==Bi&&ce!==On&&(dt.getTransfer(ce)===_t?(ge!==en||me!==cn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",ce)),S}function Ue(q){return typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement?(h.width=q.naturalWidth||q.width,h.height=q.naturalHeight||q.height):typeof VideoFrame<"u"&&q instanceof VideoFrame?(h.width=q.displayWidth,h.height=q.displayHeight):(h.width=q.width,h.height=q.height),h}this.allocateTextureUnit=g,this.resetTextureUnits=$,this.getTextureUnits=se,this.setTextureUnits=x,this.setTexture2D=L,this.setTexture2DArray=F,this.setTexture3D=B,this.setTextureCube=R,this.rebindTextures=j,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Pg(n,e){function t(i,s=On){let a,r=dt.getTransfer(s);if(i===cn)return n.UNSIGNED_BYTE;if(i===Wr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qr)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Il)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cl)return n.BYTE;if(i===Rl)return n.SHORT;if(i===Ei)return n.UNSIGNED_SHORT;if(i===Hr)return n.INT;if(i===zn)return n.UNSIGNED_INT;if(i===xn)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===Ll)return n.ALPHA;if(i===Dl)return n.RGB;if(i===en)return n.RGBA;if(i===An)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===$i)return n.RED;if(i===Xr)return n.RED_INTEGER;if(i===Ri)return n.RG;if(i===Yr)return n.RG_INTEGER;if(i===$r)return n.RGBA_INTEGER;if(i===Ma||i===wa||i===Sa||i===Ta)if(r===_t)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ma)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ma)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zr||i===Jr||i===jr||i===Kr)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Zr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qr||i===eo||i===to||i===no||i===io||i===Aa||i===so)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Qr||i===eo)return r===_t?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===to)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===no)return a.COMPRESSED_R11_EAC;if(i===io)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Aa)return a.COMPRESSED_RG11_EAC;if(i===so)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ao||i===ro||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===xo||i===yo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ao)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ro)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oo)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lo)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===co)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ho)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uo)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fo)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===po)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mo)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===go)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vo)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xo)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yo)return r===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_o||i===bo||i===Mo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===_o)return r===_t?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wo||i===So||i===Ea||i===To)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===wo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===So)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ea)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===To)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xt({vertexShader:Lg,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new pa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ec=class extends Hn{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,h=null,f=null,m=null,u=null,b=null,c=null,D=typeof XRWebGLBinding<"u",v=new Ql,p={},H=t.getContextAttributes(),X=null,T=null,E=[],C=[],y=new ht,d=null,M=null,P=new jt;P.viewport=new yt;let k=new jt;k.viewport=new yt;let Q=[P,k],$=new Or,se=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let N=E[O];return N===void 0&&(N=new Ss,E[O]=N),N.getTargetRaySpace()},this.getControllerGrip=function(O){let N=E[O];return N===void 0&&(N=new Ss,E[O]=N),N.getGripSpace()},this.getHand=function(O){let N=E[O];return N===void 0&&(N=new Ss,E[O]=N),N.getHandSpace()};function g(O){let N=C.indexOf(O.inputSource);if(N===-1)return;let Z=E[N];Z!==void 0&&(Z.update(O.inputSource,O.frame,h||r),Z.dispatchEvent({type:O.type,data:O.inputSource}))}function _(){s.removeEventListener("select",g),s.removeEventListener("selectstart",g),s.removeEventListener("selectend",g),s.removeEventListener("squeeze",g),s.removeEventListener("squeezestart",g),s.removeEventListener("squeezeend",g),s.removeEventListener("end",_),s.removeEventListener("inputsourceschange",L);for(let O=0;O<E.length;O++){let N=C[O];N!==null&&(C[O]=null,E[O].disconnect(N))}se=null,x=null,v.reset();for(let O in p)delete p[O];if(e.setRenderTarget(X),b=null,u=null,m=null,s=null,T=null,G.stop(),i.isPresenting=!1,e.setPixelRatio(d),e.setSize(y.width,y.height,!1),M!==null){let O=M.camera;O.fov=M.fov,O.zoom=M.zoom,O.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){a=O,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(O){h=O},this.getBaseLayer=function(){return u!==null?u:b},this.getBinding=function(){return m===null&&D&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return c},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(X=e.getRenderTarget(),s.addEventListener("select",g),s.addEventListener("selectstart",g),s.addEventListener("selectend",g),s.addEventListener("squeeze",g),s.addEventListener("squeezestart",g),s.addEventListener("squeezeend",g),s.addEventListener("end",_),s.addEventListener("inputsourceschange",L),H.xrCompatible!==!0&&await t.makeXRCompatible(),d=e.getPixelRatio(),e.getSize(y),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ee=null,J=null;H.depth&&(J=H.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=H.stencil?Ci:An,ee=H.stencil?Is:zn);let A={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:a};m=this.getBinding(),u=m.createProjectionLayer(A),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Qt(u.textureWidth,u.textureHeight,{format:en,type:cn,depthTexture:new qn(u.textureWidth,u.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:H.stencil,colorSpace:e.outputColorSpace,samples:H.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Z={antialias:H.antialias,alpha:!0,depth:H.depth,stencil:H.stencil,framebufferScaleFactor:a};b=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),T=new Qt(b.framebufferWidth,b.framebufferHeight,{format:en,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:H.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await s.requestReferenceSpace(o),G.setContext(s),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function L(O){for(let N=0;N<O.removed.length;N++){let Z=O.removed[N],ee=C.indexOf(Z);ee>=0&&(C[ee]=null,E[ee].disconnect(Z))}for(let N=0;N<O.added.length;N++){let Z=O.added[N],ee=C.indexOf(Z);if(ee===-1){for(let A=0;A<E.length;A++)if(A>=C.length){C.push(Z),ee=A;break}else if(C[A]===null){C[A]=Z,ee=A;break}if(ee===-1)break}let J=E[ee];J&&J.connect(Z)}}let F=new xe,B=new xe;function R(O,N,Z){F.setFromMatrixPosition(N.matrixWorld),B.setFromMatrixPosition(Z.matrixWorld);let ee=F.distanceTo(B),J=N.projectionMatrix.elements,A=Z.projectionMatrix.elements,z=J[14]/(J[10]-1),Y=J[14]/(J[10]+1),j=(J[9]+1)/J[5],re=(J[9]-1)/J[5],ne=(J[8]-1)/J[0],ae=(A[8]+1)/A[0],pe=z*ne,he=z*ae,_e=ee/(-ne+ae),ve=_e*-ne;if(N.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ve),O.translateZ(_e),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),J[10]===-1)O.projectionMatrix.copy(N.projectionMatrix),O.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let ie=z+_e,Ee=Y+_e,Ue=pe-ve,q=he+(ee-ve),S=j*Y/Ee*ie,ce=re*Y/Ee*ie;O.projectionMatrix.makePerspective(Ue,q,S,ce,ie,Ee),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function I(O,N){N===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(N.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let N=O.near,Z=O.far;v.texture!==null&&(v.depthNear>0&&(N=v.depthNear),v.depthFar>0&&(Z=v.depthFar)),$.near=k.near=P.near=N,$.far=k.far=P.far=Z,(se!==$.near||x!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),se=$.near,x=$.far),$.layers.mask=O.layers.mask|6,P.layers.mask=$.layers.mask&-5,k.layers.mask=$.layers.mask&-3;let ee=O.parent,J=$.cameras;I($,ee);for(let A=0;A<J.length;A++)I(J[A],ee);J.length===2?R($,P,k):$.projectionMatrix.copy(P.projectionMatrix),M===null&&O.isPerspectiveCamera&&(M={camera:O,fov:O.fov,zoom:O.zoom}),V(O,$,ee)};function V(O,N,Z){Z===null?O.matrix.copy(N.matrixWorld):(O.matrix.copy(Z.matrixWorld),O.matrix.invert(),O.matrix.multiply(N.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(N.projectionMatrix),O.projectionMatrixInverse.copy(N.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=yr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(u===null&&b===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=O)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh($)},this.getCameraTexture=function(O){return p[O]};let W=null;function w(O,N){if(f=N.getViewerPose(h||r),c=N,f!==null){let Z=f.views;b!==null&&(e.setRenderTargetFramebuffer(T,b.framebuffer),e.setRenderTarget(T));let ee=!1;Z.length!==$.cameras.length&&($.cameras.length=0,ee=!0);for(let Y=0;Y<Z.length;Y++){let j=Z[Y],re=null;if(b!==null)re=b.getViewport(j);else{let ae=m.getViewSubImage(u,j);re=ae.viewport,Y===0&&(e.setRenderTargetTextures(T,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(T))}let ne=Q[Y];ne===void 0&&(ne=new jt,ne.layers.enable(Y),ne.viewport=new yt,Q[Y]=ne),ne.matrix.fromArray(j.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(j.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),Y===0&&($.matrix.copy(ne.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),ee===!0&&$.cameras.push(ne)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&D){m=i.getBinding();let Y=m.getDepthInformation(Z[0]);Y&&Y.isValid&&Y.texture&&v.init(Y,s.renderState)}if(J&&J.includes("camera-access")&&D){e.state.unbindTexture(),m=i.getBinding();for(let Y=0;Y<Z.length;Y++){let j=Z[Y].camera;if(j){let re=p[j];re||(re=new ca,p[j]=re);let ne=m.getCameraImage(j);re.sourceTexture=ne}}}}for(let Z=0;Z<E.length;Z++){let ee=C[Z],J=E[Z];ee!==null&&J!==void 0&&J.update(ee,N,h||r)}W&&W(O,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),c=null}let G=new qh;G.setAnimationLoop(w),this.setAnimationLoop=function(O){W=O},this.dispose=function(){}}},Ng=new bt,jh=new rt;jh.set(-1,0,0,0,1,0,0,0,1);function Ug(n,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,Fl(n)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,H,X,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(v,p):p.isMeshLambertMaterial?(a(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(v,p),m(v,p)):p.isMeshPhongMaterial?(a(v,p),f(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(v,p),u(v,p),p.isMeshPhysicalMaterial&&b(v,p,T)):p.isMeshMatcapMaterial?(a(v,p),c(v,p)):p.isMeshDepthMaterial?a(v,p):p.isMeshDistanceMaterial?(a(v,p),D(v,p)):p.isMeshNormalMaterial?a(v,p):p.isLineBasicMaterial?(r(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?l(v,p,H,X):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===ln&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===ln&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let H=e.get(p),X=H.envMap,T=H.envMapRotation;X&&(v.envMap.value=X,v.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(T)).transpose(),X.isCubeTexture&&X.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(jh),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function r(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,H,X){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*H,v.scale.value=X*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function f(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function m(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function u(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function b(v,p,H){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=H.texture,v.transmissionSamplerSize.value.set(H.width,H.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function c(v,p){p.matcap&&(v.matcap.value=p.matcap)}function D(v,p){let H=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(H.matrixWorld),v.nearDistance.value=H.shadow.camera.near,v.farDistance.value=H.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fg(n,e,t,i){let s={},a={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){let C=E.program;i.uniformBlockBinding(T,C)}function h(T,E){let C=s[T.id];C===void 0&&(v(T),C=f(T),s[T.id]=C,T.addEventListener("dispose",H));let y=E.program;i.updateUBOMapping(T,y);let d=e.render.frame;a[T.id]!==d&&(u(T),a[T.id]=d)}function f(T){let E=m();T.__bindingPointIndex=E;let C=n.createBuffer(),y=T.__size,d=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,y,d),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,C),C}function m(){for(let T=0;T<o;T++)if(r.indexOf(T)===-1)return r.push(T),T;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let E=s[T.id],C=T.uniforms,y=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let d=0,M=C.length;d<M;d++){let P=C[d];if(Array.isArray(P))for(let k=0,Q=P.length;k<Q;k++)b(P[k],d,k,y);else b(P,d,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function b(T,E,C,y){if(D(T,E,C,y)===!0){let d=T.__offset,M=T.value;if(Array.isArray(M)){let P=0;for(let k=0;k<M.length;k++){let Q=M[k],$=p(Q);c(Q,T.__data,P),typeof Q!="number"&&typeof Q!="boolean"&&!Q.isMatrix3&&!ArrayBuffer.isView(Q)&&(P+=$.storage/Float32Array.BYTES_PER_ELEMENT)}}else c(M,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,d,T.__data)}}function c(T,E,C){typeof T=="number"||typeof T=="boolean"?E[0]=T:T.isMatrix3?(E[0]=T.elements[0],E[1]=T.elements[1],E[2]=T.elements[2],E[3]=0,E[4]=T.elements[3],E[5]=T.elements[4],E[6]=T.elements[5],E[7]=0,E[8]=T.elements[6],E[9]=T.elements[7],E[10]=T.elements[8],E[11]=0):ArrayBuffer.isView(T)?E.set(new T.constructor(T.buffer,T.byteOffset,E.length)):T.toArray(E,C)}function D(T,E,C,y){let d=T.value,M=E+"_"+C;if(y[M]===void 0)return typeof d=="number"||typeof d=="boolean"?y[M]=d:ArrayBuffer.isView(d)?y[M]=d.slice():y[M]=d.clone(),!0;{let P=y[M];if(typeof d=="number"||typeof d=="boolean"){if(P!==d)return y[M]=d,!0}else{if(ArrayBuffer.isView(d))return!0;if(P.equals(d)===!1)return P.copy(d),!0}}return!1}function v(T){let E=T.uniforms,C=0,y=16;for(let M=0,P=E.length;M<P;M++){let k=Array.isArray(E[M])?E[M]:[E[M]];for(let Q=0,$=k.length;Q<$;Q++){let se=k[Q],x=Array.isArray(se.value)?se.value:[se.value];for(let g=0,_=x.length;g<_;g++){let L=x[g],F=p(L),B=C%y,R=B%F.boundary,I=B+R;C+=R,I!==0&&y-I<F.storage&&(C+=y-I),se.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),se.__offset=C,C+=F.storage}}}let d=C%y;return d>0&&(C+=y-d),T.__size=C,T.__cache={},this}function p(T){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(E.boundary=16,E.storage=T.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",T),E}function H(T){let E=T.target;E.removeEventListener("dispose",H);let C=r.indexOf(E.__bindingPointIndex);r.splice(C,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function X(){for(let T in s)n.deleteBuffer(s[T]);r=[],s={},a={}}return{bind:l,update:h,dispose:X}}var kg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function zg(){return Yn===null&&(Yn=new un(kg,16,16,Ri,yn),Yn.name="DFG_LUT",Yn.minFilter=Et,Yn.magFilter=Et,Yn.wrapS=Tn,Yn.wrapT=Tn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var Po=class{constructor(e={}){let{canvas:t=dh(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:b=cn}=e;this.isWebGLRenderer=!0;let c;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=i.getContextAttributes().alpha}else c=r;let D=b,v=new Set([$r,Yr,Xr]),p=new Set([cn,zn,Ei,Is,Wr,qr]),H=new Uint32Array(4),X=new Int32Array(4),T=new xe,E=null,C=null,y=[],d=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,k=!1,Q=null,$=null,se=null,x=null;this._outputColorSpace=gn;let g=0,_=0,L=null,F=-1,B=null,R=new yt,I=new yt,V=null,W=new gt(0),w=0,G=t.width,O=t.height,N=1,Z=null,ee=null,J=new yt(0,0,G,O),A=new yt(0,0,G,O),z=!1,Y=new Wi,j=!1,re=!1,ne=new bt,ae=new xe,pe=new yt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return L===null?N:1}let ie=i;function Ee(U,le){return t.getContext(U,le)}let Ue,q,S,ce,ge,me,Ae,Re,ye,Te,De,Ge,Ne,we,Ke,je,it,fe,Oe,Se,Be,He,Ie;try{let U={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Xt,!1),ie===null){let le="webgl2";if(ie=Ee(le,U),ie===null)throw Ee(le)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(U){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Xt,!1),st("WebGLRenderer: "+U.message),U}function Ze(){Ue=new qm(ie),Ue.init(),Be=new Pg(ie,Ue),q=new Um(ie,Ue,e,Be),S=new Rg(ie,Ue),q.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),$=ie.createFramebuffer(),se=ie.createFramebuffer(),x=ie.createFramebuffer(),ce=new $m(ie),ge=new mg,me=new Ig(ie,Ue,S,ge,q,Be,ce),Ae=new Wm(P),Re=new Zd(ie),He=new Dm(ie,Re),ye=new Xm(ie,Re,ce,He),Te=new Jm(ie,ye,Re,He,ce),fe=new Zm(ie,q,me),Ke=new Fm(ge),De=new pg(P,Ae,Ue,q,He,Ke),Ge=new Ug(P,ge),Ne=new vg,we=new wg(Ue),it=new Lm(P,Ae,S,Te,c,l),je=new Cg(P,Te,q),Ie=new Fg(ie,ce,q,S),Oe=new Nm(ie,Ue,ce),Se=new Ym(ie,Ue,ce),ce.programs=De.programs,P.capabilities=q,P.extensions=Ue,P.properties=ge,P.renderLists=Ne,P.shadowMap=je,P.state=S,P.info=ce}D!==cn&&(M=new Km(D,t.width,t.height,o,s,a));let $e=new ec(P,ie);this.xr=$e,this.getContext=function(){return ie},this.getContextAttributes=function(){return ie.getContextAttributes()},this.forceContextLoss=function(){let U=Ue.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Ue.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(G,O,!1))},this.getSize=function(U){return U.set(G,O)},this.setSize=function(U,le,de=!0){if($e.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}G=U,O=le,t.width=Math.floor(U*N),t.height=Math.floor(le*N),de===!0&&(t.style.width=U+"px",t.style.height=le+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,U,le)},this.getDrawingBufferSize=function(U){return U.set(G*N,O*N).floor()},this.setDrawingBufferSize=function(U,le,de){G=U,O=le,N=de,t.width=Math.floor(U*de),t.height=Math.floor(le*de),this.setViewport(0,0,U,le)},this.setEffects=function(U){if(D===cn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let le=0;le<U.length;le++)if(U[le].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(R)},this.getViewport=function(U){return U.copy(J)},this.setViewport=function(U,le,de,ue){U.isVector4?J.set(U.x,U.y,U.z,U.w):J.set(U,le,de,ue),S.viewport(R.copy(J).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(A)},this.setScissor=function(U,le,de,ue){U.isVector4?A.set(U.x,U.y,U.z,U.w):A.set(U,le,de,ue),S.scissor(I.copy(A).multiplyScalar(N).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(U){S.setScissorTest(z=U)},this.setOpaqueSort=function(U){Z=U},this.setTransparentSort=function(U){ee=U},this.getClearColor=function(U){return U.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(U=!0,le=!0,de=!0){let ue=0;if(U){let oe=!1;if(L!==null){let Ce=L.texture.format;oe=v.has(Ce)}if(oe){let Ce=L.texture.type,ke=p.has(Ce),Fe=it.getClearColor(),Ve=it.getClearAlpha(),qe=Fe.r,Qe=Fe.g,tt=Fe.b;ke?(H[0]=qe,H[1]=Qe,H[2]=tt,H[3]=Ve,ie.clearBufferuiv(ie.COLOR,0,H)):(X[0]=qe,X[1]=Qe,X[2]=tt,X[3]=Ve,ie.clearBufferiv(ie.COLOR,0,X))}else ue|=ie.COLOR_BUFFER_BIT}le&&(ue|=ie.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(ue|=ie.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&ie.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),Q=U},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Xt,!1),it.dispose(),Ne.dispose(),we.dispose(),ge.dispose(),Ae.dispose(),Te.dispose(),He.dispose(),Ie.dispose(),De.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",Li),$e.removeEventListener("sessionend",ts),nn.stop()};function at(U){U.preventDefault(),ta("WebGLRenderer: Context Lost."),k=!0}function ct(){ta("WebGLRenderer: Context Restored."),k=!1;let U=ce.autoReset,le=je.enabled,de=je.autoUpdate,ue=je.needsUpdate,oe=je.type;Ze(),ce.autoReset=U,je.enabled=le,je.autoUpdate=de,je.needsUpdate=ue,je.type=oe}function Xt(U){st("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Yt(U){let le=U.target;le.removeEventListener("dispose",Yt),Oa(le)}function Oa(U){Ba(U),ge.remove(U)}function Ba(U){let le=ge.get(U).programs;le!==void 0&&(le.forEach(function(de){De.releaseProgram(de)}),U.isShaderMaterial&&De.releaseShaderCache(U))}this.renderBufferDirect=function(U,le,de,ue,oe,Ce){le===null&&(le=he);let ke=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Fe=Me(U,le,de,ue,oe);S.setMaterial(ue,ke);let Ve=de.index,qe=1;if(ue.wireframe===!0){if(Ve=ye.getWireframeAttribute(de),Ve===void 0)return;qe=2}let Qe=de.drawRange,tt=de.attributes.position,Xe=Qe.start*qe,pt=(Qe.start+Qe.count)*qe;Ce!==null&&(Xe=Math.max(Xe,Ce.start*qe),pt=Math.min(pt,(Ce.start+Ce.count)*qe)),Ve!==null?(Xe=Math.max(Xe,0),pt=Math.min(pt,Ve.count)):tt!=null&&(Xe=Math.max(Xe,0),pt=Math.min(pt,tt.count));let kt=pt-Xe;if(kt<0||kt===1/0)return;He.setup(oe,ue,Fe,de,Ve);let Rt,ut=Oe;if(Ve!==null&&(Rt=Re.get(Ve),ut=Se,ut.setIndex(Rt)),oe.isMesh)ue.wireframe===!0?(S.setLineWidth(ue.wireframeLinewidth*ve()),ut.setMode(ie.LINES)):ut.setMode(ie.TRIANGLES);else if(oe.isLine){let $t=ue.linewidth;$t===void 0&&($t=1),S.setLineWidth($t*ve()),oe.isLineSegments?ut.setMode(ie.LINES):oe.isLineLoop?ut.setMode(ie.LINE_LOOP):ut.setMode(ie.LINE_STRIP)}else oe.isPoints?ut.setMode(ie.POINTS):oe.isSprite&&ut.setMode(ie.TRIANGLES);if(oe.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))ut.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let $t=oe._multiDrawStarts,Je=oe._multiDrawCounts,sn=oe._multiDrawCount,mt=Ve?Re.get(Ve).bytesPerElement:1,wn=ge.get(ue).currentProgram.getUniforms();for(let Bn=0;Bn<sn;Bn++)wn.setValue(ie,"_gl_DrawID",Bn),ut.render($t[Bn]/mt,Je[Bn])}else if(oe.isInstancedMesh)ut.renderInstances(Xe,kt,oe.count);else if(de.isInstancedBufferGeometry){let $t=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Je=Math.min(de.instanceCount,$t);ut.renderInstances(Xe,kt,Je)}else ut.render(Xe,kt)};function Va(U,le,de,ue){Q!==null&&U.isNodeMaterial&&Q.setObject(ue,U),j===!0&&Ke.setState(U,de,!1),U.transparent===!0&&U.side===Nt&&U.forceSinglePass===!1?(U.side=ln,U.needsUpdate=!0,Ni(U,le,ue),U.side=Ti,U.needsUpdate=!0,Ni(U,le,ue),U.side=Nt):Ni(U,le,ue)}this.compile=function(U,le,de=null){de===null&&(de=U),Q!==null&&Q.renderStart(U,le,de),C=we.get(de),C.init(le),d.push(C),de.traverseVisible(function(oe){oe.isLight&&oe.layers.test(le.layers)&&(C.pushLight(oe),oe.castShadow&&C.pushShadow(oe))}),U!==de&&U.traverseVisible(function(oe){oe.isLight&&oe.layers.test(le.layers)&&(C.pushLight(oe),oe.castShadow&&C.pushShadow(oe))}),C.setupLights(),Q!==null&&Q.updateLights(C.state.lightsArray),re=this.localClippingEnabled,j=Ke.init(this.clippingPlanes,re),j===!0&&Ke.setGlobalState(this.clippingPlanes,le),Q!==null&&je.render(C.state.shadowsArray,de,le);let ue=new Set;return U.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Ce=oe.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){let Fe=Ce[ke];Va(Fe,de,le,oe),ue.add(Fe)}else Va(Ce,de,le,oe),ue.add(Ce)}),C=d.pop(),Q!==null&&Q.renderEnd(),ue},this.compileAsync=function(U,le,de=null){let ue=this.compile(U,le,de);return new Promise(oe=>{function Ce(){if(ue.forEach(function(ke){let Ve=ge.get(ke).currentProgram;(Ve===void 0||Ve.isReady())&&ue.delete(ke)}),ue.size===0){oe(U);return}setTimeout(Ce,10)}Ue.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ii=null;function Pi(U){Ii&&Ii(U)}function Li(){nn.stop()}function ts(){nn.start()}let nn=new qh;nn.setAnimationLoop(Pi),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(U){Ii=U,$e.setAnimationLoop(U),U===null?nn.stop():nn.start()},$e.addEventListener("sessionstart",Li),$e.addEventListener("sessionend",ts),this.render=function(U,le){if(le!==void 0&&le.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;Q!==null&&Q.renderStart(U,le);let de=$e.enabled===!0&&$e.isPresenting===!0,ue=M!==null&&(L===null||de)&&M.begin(P,L);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(le),le=$e.getCamera()),U.isScene===!0&&U.onBeforeRender(P,U,le,L),C=we.get(U,d.length),C.init(le),C.state.textureUnits=me.getTextureUnits(),d.push(C),ne.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),Y.setFromProjectionMatrix(ne,Un,le.reversedDepth),re=this.localClippingEnabled,j=Ke.init(this.clippingPlanes,re),E=Ne.get(U,y.length),E.init(),y.push(E),$e.enabled===!0&&$e.isPresenting===!0){let ke=P.xr.getDepthSensingMesh();ke!==null&&ns(ke,le,-1/0,P.sortObjects)}ns(U,le,0,P.sortObjects),E.finish(),Q!==null&&Q.updateLights(C.state.lightsArray),P.sortObjects===!0&&E.sort(Z,ee),_e=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,_e&&it.addToRenderList(E,U),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),j===!0&&Ke.beginShadows();let oe=C.state.shadowsArray;if(je.render(oe,U,le),j===!0&&Ke.endShadows(),(ue&&M.hasRenderPass())===!1){let ke=E.opaque,Fe=E.transmissive;if(C.setupLights(),le.isArrayCamera){let Ve=le.cameras;if(Fe.length>0)for(let qe=0,Qe=Ve.length;qe<Qe;qe++){let tt=Ve[qe];Gs(ke,Fe,U,tt)}_e&&it.render(U);for(let qe=0,Qe=Ve.length;qe<Qe;qe++){let tt=Ve[qe];Di(E,U,tt,tt.viewport)}}else Fe.length>0&&Gs(ke,Fe,U,le),_e&&it.render(U),Di(E,U,le)}L!==null&&_===0&&(me.updateMultisampleRenderTarget(L),me.updateRenderTargetMipmap(L)),ue&&M.end(P),U.isScene===!0&&U.onAfterRender(P,U,le),He.resetDefaultState(),F=-1,B=null,d.pop(),d.length>0?(C=d[d.length-1],me.setTextureUnits(C.state.textureUnits),j===!0&&Ke.setGlobalState(P.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,Q!==null&&Q.renderEnd()};function ns(U,le,de,ue){if(U.visible===!1)return;if(U.layers.test(le.layers)){if(U.isGroup)de=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(le);else if(U.isLightProbeGrid)C.pushLightProbeGrid(U);else if(U.isLight)C.pushLight(U),U.castShadow&&C.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||U.intersectsFrustum(Y)){ue&&pe.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ne);let ke=Te.update(U),Fe=U.material;Fe.visible&&E.push(U,ke,Fe,de,pe.z,null,le)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||U.intersectsFrustum(Y))){let ke=Te.update(U),Fe=U.material;if(ue&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),pe.copy(U.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),pe.copy(ke.boundingSphere.center)),pe.applyMatrix4(U.matrixWorld).applyMatrix4(ne)),Array.isArray(Fe)){let Ve=ke.groups;for(let qe=0,Qe=Ve.length;qe<Qe;qe++){let tt=Ve[qe],Xe=Fe[tt.materialIndex];Xe&&Xe.visible&&E.push(U,ke,Xe,de,pe.z,tt,le)}}else Fe.visible&&E.push(U,ke,Fe,de,pe.z,null,le)}}let Ce=U.children;for(let ke=0,Fe=Ce.length;ke<Fe;ke++)ns(Ce[ke],le,de,ue)}function Di(U,le,de,ue){let{opaque:oe,transmissive:Ce,transparent:ke}=U;C.setupLightsView(de),j===!0&&Ke.setGlobalState(P.clippingPlanes,de),ue&&S.viewport(R.copy(ue)),oe.length>0&&is(oe,le,de),Ce.length>0&&is(Ce,le,de),ke.length>0&&is(ke,le,de),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Gs(U,le,de,ue){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[ue.id]===void 0){let Xe=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[ue.id]=new Qt(1,1,{generateMipmaps:!0,type:Xe?yn:cn,minFilter:Rn,samples:Math.max(4,q.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Ce=C.state.transmissionRenderTarget[ue.id],ke=ue.viewport||R;Ce.setSize(ke.z*P.transmissionResolutionScale,ke.w*P.transmissionResolutionScale);let Fe=P.getRenderTarget(),Ve=P.getActiveCubeFace(),qe=P.getActiveMipmapLevel();P.setRenderTarget(Ce),P.getClearColor(W),w=P.getClearAlpha(),w<1&&P.setClearColor(16777215,.5),P.clear(),_e&&it.render(de);let Qe=P.toneMapping;P.toneMapping=kn;let tt=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),C.setupLightsView(ue),j===!0&&Ke.setGlobalState(P.clippingPlanes,ue),is(U,de,ue),me.updateMultisampleRenderTarget(Ce),me.updateRenderTargetMipmap(Ce),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let pt=0,kt=le.length;pt<kt;pt++){let Rt=le[pt],{object:ut,geometry:$t,material:Je,group:sn}=Rt;if(Je.side===Nt&&ut.layers.test(ue.layers)){let mt=Je.side;Je.side=ln,Je.needsUpdate=!0,Hs(ut,de,ue,$t,Je,sn),Je.side=mt,Je.needsUpdate=!0,Xe=!0}}Xe===!0&&(me.updateMultisampleRenderTarget(Ce),me.updateRenderTargetMipmap(Ce))}P.setRenderTarget(Fe,Ve,qe),P.setClearColor(W,w),tt!==void 0&&(ue.viewport=tt),P.toneMapping=Qe}function is(U,le,de){let ue=le.isScene===!0?le.overrideMaterial:null;for(let oe=0,Ce=U.length;oe<Ce;oe++){let ke=U[oe],{object:Fe,geometry:Ve,group:qe}=ke,Qe=ke.material;Qe.allowOverride===!0&&ue!==null&&(Qe=ue),Fe.layers.test(de.layers)&&Hs(Fe,le,de,Ve,Qe,qe)}}function Hs(U,le,de,ue,oe,Ce){Q!==null&&oe.isNodeMaterial&&Q.setObject(U,oe),U.onBeforeRender(P,le,de,ue,oe,Ce),U.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),oe.onBeforeRender(P,le,de,ue,U,Ce),oe.transparent===!0&&oe.side===Nt&&oe.forceSinglePass===!1?(oe.side=ln,oe.needsUpdate=!0,P.renderBufferDirect(de,le,ue,oe,U,Ce),oe.side=Ti,oe.needsUpdate=!0,P.renderBufferDirect(de,le,ue,oe,U,Ce),oe.side=Nt):P.renderBufferDirect(de,le,ue,oe,U,Ce),U.onAfterRender(P,le,de,ue,oe,Ce)}function Ni(U,le,de){le.isScene!==!0&&(le=he);let ue=ge.get(U),oe=C.state.lights,Ce=C.state.shadowsArray,ke=oe.state.version,Fe=De.getParameters(U,oe.state,Ce,le,de,C.state.lightProbeGridArray),Ve=De.getProgramCacheKey(Fe),qe=ue.programs;ue.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?le.environment:null,ue.fog=le.fog;let Qe=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ue.envMap=Ae.get(U.envMap||ue.environment,Qe),ue.envMapRotation=ue.environment!==null&&U.envMap===null?le.environmentRotation:U.envMapRotation,qe===void 0&&(U.addEventListener("dispose",Yt),qe=new Map,ue.programs=qe);let tt=qe.get(Ve);if(tt!==void 0){if(ue.currentProgram===tt&&ue.lightsStateVersion===ke)return qs(U,Fe),tt}else Fe.uniforms=De.getUniforms(U),Q!==null&&U.isNodeMaterial&&Q.build(U,de,Fe),U.onBeforeCompile(Fe,P),tt=De.acquireProgram(Fe,Ve),qe.set(Ve,tt),ue.uniforms=Fe.uniforms;let Xe=ue.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Xe.clippingPlanes=Ke.uniform),qs(U,Fe),ue.needsLights=Le(U),ue.lightsStateVersion=ke,ue.needsLights&&(Xe.ambientLightColor.value=oe.state.ambient,Xe.lightProbe.value=oe.state.probe,Xe.sunLights.value=oe.state.sun,Xe.sunLightShadows.value=oe.state.sunShadow,Xe.directionalLights.value=oe.state.directional,Xe.directionalLightShadows.value=oe.state.directionalShadow,Xe.spotLights.value=oe.state.spot,Xe.spotLightShadows.value=oe.state.spotShadow,Xe.rectAreaLights.value=oe.state.rectArea,Xe.ltc_1.value=oe.state.rectAreaLTC1,Xe.ltc_2.value=oe.state.rectAreaLTC2,Xe.pointLights.value=oe.state.point,Xe.pointLightShadows.value=oe.state.pointShadow,Xe.hemisphereLights.value=oe.state.hemi,Xe.sunShadowMatrix.value=oe.state.sunShadowMatrix,Xe.sunShadowCascade.value=oe.state.sunShadowCascade,Xe.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Xe.spotLightMatrix.value=oe.state.spotLightMatrix,Xe.spotLightMap.value=oe.state.spotLightMap,Xe.pointShadowMatrix.value=oe.state.pointShadowMatrix),ue.lightProbeGrid=C.state.lightProbeGridArray.length>0,ue.currentProgram=tt,ue.uniformsList=null,tt}function Ws(U){if(U.uniformsList===null){let le=U.currentProgram.getUniforms();U.uniformsList=Ns.seqWithValue(le.seq,U.uniforms)}return U.uniformsList}function qs(U,le){let de=ge.get(U);de.outputColorSpace=le.outputColorSpace,de.batching=le.batching,de.batchingColor=le.batchingColor,de.instancing=le.instancing,de.instancingColor=le.instancingColor,de.instancingMorph=le.instancingMorph,de.skinning=le.skinning,de.morphTargets=le.morphTargets,de.morphNormals=le.morphNormals,de.morphColors=le.morphColors,de.morphTargetsCount=le.morphTargetsCount,de.numClippingPlanes=le.numClippingPlanes,de.numIntersection=le.numClipIntersection,de.vertexAlphas=le.vertexAlphas,de.vertexTangents=le.vertexTangents,de.toneMapping=le.toneMapping}function te(U,le){if(U.length===0)return null;if(U.length===1)return U[0].texture!==null?U[0]:null;T.setFromMatrixPosition(le.matrixWorld);for(let de=0,ue=U.length;de<ue;de++){let oe=U[de];if(oe.texture!==null&&oe.boundingBox.containsPoint(T))return oe}return null}function Me(U,le,de,ue,oe){le.isScene!==!0&&(le=he),me.resetTextureUnits();let Ce=le.fog,ke=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?le.environment:null,Fe=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:dt.workingColorSpace,Ve=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,qe=Ae.get(ue.envMap||ke,Ve),Qe=ue.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,tt=!!de.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Xe=!!de.morphAttributes.position,pt=!!de.morphAttributes.normal,kt=!!de.morphAttributes.color,Rt=kn;ue.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let ut=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,$t=ut!==void 0?ut.length:0,Je=ge.get(ue),sn=C.state.lights;if(j===!0&&(re===!0||U!==B)){let Pt=U===B&&ue.id===F;Ke.setState(ue,U,Pt)}let mt=!1;ue.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==sn.state.version||Je.outputColorSpace!==Fe||oe.isBatchedMesh&&Je.batching===!1||!oe.isBatchedMesh&&Je.batching===!0||oe.isBatchedMesh&&Je.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&Je.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&Je.instancing===!1||!oe.isInstancedMesh&&Je.instancing===!0||oe.isSkinnedMesh&&Je.skinning===!1||!oe.isSkinnedMesh&&Je.skinning===!0||oe.isInstancedMesh&&Je.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Je.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Je.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Je.instancingMorph===!1&&oe.morphTexture!==null||Je.envMap!==qe||ue.fog===!0&&Je.fog!==Ce||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ke.numPlanes||Je.numIntersection!==Ke.numIntersection)||Je.vertexAlphas!==Qe||Je.vertexTangents!==tt||Je.morphTargets!==Xe||Je.morphNormals!==pt||Je.morphColors!==kt||Je.toneMapping!==Rt||Je.morphTargetsCount!==$t||!!Je.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,Je.__version=ue.version);let wn=Je.currentProgram;mt===!0&&(wn=Ni(ue,le,oe),Q&&ue.isNodeMaterial&&Q.onUpdateProgram(ue,wn,Je));let Bn=!1,ri=!1,ss=!1,Tt=wn.getUniforms(),Ot=Je.uniforms;if(S.useProgram(wn.program)&&(Bn=!0,ri=!0,ss=!0),ue.id!==F&&(F=ue.id,ri=!0),Je.needsLights){let Pt=te(C.state.lightProbeGridArray,oe);Je.lightProbeGrid!==Pt&&(Je.lightProbeGrid=Pt,ri=!0)}if(Bn||B!==U){S.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Tt.setValue(ie,"projectionMatrix",U.projectionMatrix),Tt.setValue(ie,"viewMatrix",U.matrixWorldInverse);let li=Tt.map.cameraPosition;li!==void 0&&li.setValue(ie,ae.setFromMatrixPosition(U.matrixWorld)),q.logarithmicDepthBuffer&&Tt.setValue(ie,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Tt.setValue(ie,"isOrthographic",U.isOrthographicCamera===!0),B!==U&&(B=U,ri=!0,ss=!0)}if(Je.needsLights&&(sn.state.sunShadowMap.length>0&&Tt.setValue(ie,"sunShadowMap",sn.state.sunShadowMap,me),sn.state.directionalShadowMap.length>0&&Tt.setValue(ie,"directionalShadowMap",sn.state.directionalShadowMap,me),sn.state.spotShadowMap.length>0&&Tt.setValue(ie,"spotShadowMap",sn.state.spotShadowMap,me),sn.state.pointShadowMap.length>0&&Tt.setValue(ie,"pointShadowMap",sn.state.pointShadowMap,me)),oe.isSkinnedMesh){Tt.setOptional(ie,oe,"bindMatrix"),Tt.setOptional(ie,oe,"bindMatrixInverse");let Pt=oe.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),Tt.setValue(ie,"boneTexture",Pt.boneTexture,me))}oe.isBatchedMesh&&(Tt.setOptional(ie,oe,"batchingTexture"),Tt.setValue(ie,"batchingTexture",oe._matricesTexture,me),Tt.setOptional(ie,oe,"batchingIdTexture"),Tt.setValue(ie,"batchingIdTexture",oe._indirectTexture,me),Tt.setOptional(ie,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Tt.setValue(ie,"batchingColorTexture",oe._colorsTexture,me));let oi=de.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&fe.update(oe,de,wn),(ri||Je.receiveShadow!==oe.receiveShadow)&&(Je.receiveShadow=oe.receiveShadow,Tt.setValue(ie,"receiveShadow",oe.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&le.environment!==null&&(Ot.envMapIntensity.value=le.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=zg()),ri){if(Tt.setValue(ie,"toneMappingExposure",P.toneMappingExposure),Je.needsLights&&Pe(Ot,ss),Ce&&ue.fog===!0&&Ge.refreshFogUniforms(Ot,Ce),Ge.refreshMaterialUniforms(Ot,ue,N,O,C.state.transmissionRenderTarget[U.id]),Je.needsLights&&Je.lightProbeGrid){let Pt=Je.lightProbeGrid;Ot.probesSH.value=Pt.texture,Ot.probesMin.value.copy(Pt.boundingBox.min),Ot.probesMax.value.copy(Pt.boundingBox.max),Ot.probesResolution.value.copy(Pt.resolution)}Ns.upload(ie,Ws(Je),Ot,me)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Ns.upload(ie,Ws(Je),Ot,me),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Tt.setValue(ie,"center",oe.center),Tt.setValue(ie,"modelViewMatrix",oe.modelViewMatrix),Tt.setValue(ie,"normalMatrix",oe.normalMatrix),Tt.setValue(ie,"modelMatrix",oe.matrixWorld),ue.uniformsGroups!==void 0){let Pt=ue.uniformsGroups;for(let li=0,as=Pt.length;li<as;li++){let dc=Pt[li];Ie.update(dc,wn),Ie.bind(dc,wn)}}return wn}function Pe(U,le){U.ambientLightColor.needsUpdate=le,U.lightProbe.needsUpdate=le,U.sunLights.needsUpdate=le,U.sunLightShadows.needsUpdate=le,U.directionalLights.needsUpdate=le,U.directionalLightShadows.needsUpdate=le,U.pointLights.needsUpdate=le,U.pointLightShadows.needsUpdate=le,U.spotLights.needsUpdate=le,U.spotLightShadows.needsUpdate=le,U.rectAreaLights.needsUpdate=le,U.hemisphereLights.needsUpdate=le}function Le(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(U,le,de){let ue=ge.get(U);ue.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),ge.get(U.texture).__webglTexture=le,ge.get(U.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:de,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,le){let de=ge.get(U);de.__webglFramebuffer=le,de.__useDefaultFramebuffer=le===void 0},this.setRenderTarget=function(U,le=0,de=0){L=U,g=le,_=de;let ue=null,oe=!1,Ce=!1;if(U){let Fe=ge.get(U);if(Fe.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(ie.FRAMEBUFFER,Fe.__webglFramebuffer),R.copy(U.viewport),I.copy(U.scissor),V=U.scissorTest,S.viewport(R),S.scissor(I),S.setScissorTest(V),F=-1;return}else if(Fe.__webglFramebuffer===void 0)me.setupRenderTarget(U);else if(Fe.__hasExternalTextures)me.rebindTextures(U,ge.get(U.texture).__webglTexture,ge.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Qe=U.depthTexture;if(Fe.__boundDepthTexture!==Qe){if(Qe!==null&&ge.has(Qe)&&(U.width!==Qe.image.width||U.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(U)}}let Ve=U.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ce=!0);let qe=ge.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(qe[le])?ue=qe[le][de]:ue=qe[le],oe=!0):U.samples>0&&me.useMultisampledRTT(U)===!1?ue=ge.get(U).__webglMultisampledFramebuffer:Array.isArray(qe)?ue=qe[de]:ue=qe,R.copy(U.viewport),I.copy(U.scissor),V=U.scissorTest}else R.copy(J).multiplyScalar(N).floor(),I.copy(A).multiplyScalar(N).floor(),V=z;if(de!==0&&(ue=$),S.bindFramebuffer(ie.FRAMEBUFFER,ue)&&S.drawBuffers(U,ue),S.viewport(R),S.scissor(I),S.setScissorTest(V),oe){let Fe=ge.get(U.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe.__webglTexture,de)}else if(Ce){let Fe=le;for(let Ve=0;Ve<U.textures.length;Ve++){let qe=ge.get(U.textures[Ve]);ie.framebufferTextureLayer(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0+Ve,qe.__webglTexture,de,Fe)}}else if(U!==null&&de!==0){let Fe=ge.get(U.texture);ie.framebufferTexture2D(ie.FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,Fe.__webglTexture,de)}F=-1};function ze(U){let le=ge.get(U);return(le.__readFormat!==U.format||le.__readType!==U.type)&&(le.__readFormat=U.format,le.__readType=U.type,le.__formatReadable=q.textureFormatReadable(U.format),le.__typeReadable=q.textureTypeReadable(U.type)),le}this.readRenderTargetPixels=function(U,le,de,ue,oe,Ce,ke,Fe=0){if(!(U&&U.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ge.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve){S.bindFramebuffer(ie.FRAMEBUFFER,Ve);try{let qe=U.textures[Fe],Qe=qe.format,tt=qe.type;U.textures.length>1&&ie.readBuffer(ie.COLOR_ATTACHMENT0+Fe);let Xe=ze(qe);if(Xe.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=U.width-ue&&de>=0&&de<=U.height-oe&&ie.readPixels(le,de,ue,oe,Be.convert(Qe),Be.convert(tt),Ce)}finally{let qe=L!==null?ge.get(L).__webglFramebuffer:null;S.bindFramebuffer(ie.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(U,le,de,ue,oe,Ce,ke,Fe=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ge.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&ke!==void 0&&(Ve=Ve[ke]),Ve)if(le>=0&&le<=U.width-ue&&de>=0&&de<=U.height-oe){S.bindFramebuffer(ie.FRAMEBUFFER,Ve);let qe=U.textures[Fe],Qe=qe.format,tt=qe.type;U.textures.length>1&&ie.readBuffer(ie.COLOR_ATTACHMENT0+Fe);let Xe=ze(qe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=ie.createBuffer();ie.bindBuffer(ie.PIXEL_PACK_BUFFER,pt),ie.bufferData(ie.PIXEL_PACK_BUFFER,Ce.byteLength,ie.STREAM_READ),ie.readPixels(le,de,ue,oe,Be.convert(Qe),Be.convert(tt),0),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,null);let kt=L!==null?ge.get(L).__webglFramebuffer:null;S.bindFramebuffer(ie.FRAMEBUFFER,kt);let Rt=ie.fenceSync(ie.SYNC_GPU_COMMANDS_COMPLETE,0);return ie.flush(),await ph(ie,Rt,4),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,pt),ie.getBufferSubData(ie.PIXEL_PACK_BUFFER,0,Ce),ie.bindBuffer(ie.PIXEL_PACK_BUFFER,null),ie.deleteBuffer(pt),ie.deleteSync(Rt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,le=null,de=0){let ue=Math.pow(2,-de),oe=Math.floor(U.image.width*ue),Ce=Math.floor(U.image.height*ue),ke=le!==null?le.x:0,Fe=le!==null?le.y:0;me.setTexture2D(U,0),ie.copyTexSubImage2D(ie.TEXTURE_2D,de,0,0,ke,Fe,oe,Ce),S.unbindTexture()},this.copyTextureToTexture=function(U,le,de=null,ue=null,oe=0,Ce=0){let ke,Fe,Ve,qe,Qe,tt,Xe,pt,kt,Rt=U.isCompressedTexture?U.mipmaps[Ce]:U.image;if(de!==null)ke=de.max.x-de.min.x,Fe=de.max.y-de.min.y,Ve=de.isBox3?de.max.z-de.min.z:1,qe=de.min.x,Qe=de.min.y,tt=de.isBox3?de.min.z:0;else{let Ot=Math.pow(2,-oe);ke=Math.floor(Rt.width*Ot),Fe=Math.floor(Rt.height*Ot),U.isDataArrayTexture?Ve=Rt.depth:U.isData3DTexture?Ve=Math.floor(Rt.depth*Ot):Ve=1,qe=0,Qe=0,tt=0}ue!==null?(Xe=ue.x,pt=ue.y,kt=ue.z):(Xe=0,pt=0,kt=0);let ut=Be.convert(le.format),$t=Be.convert(le.type),Je;le.isData3DTexture?(me.setTexture3D(le,0),Je=ie.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(me.setTexture2DArray(le,0),Je=ie.TEXTURE_2D_ARRAY):(me.setTexture2D(le,0),Je=ie.TEXTURE_2D),S.activeTexture(ie.TEXTURE0),S.pixelStorei(ie.UNPACK_FLIP_Y_WEBGL,le.flipY),S.pixelStorei(ie.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),S.pixelStorei(ie.UNPACK_ALIGNMENT,le.unpackAlignment);let sn=S.getParameter(ie.UNPACK_ROW_LENGTH),mt=S.getParameter(ie.UNPACK_IMAGE_HEIGHT),wn=S.getParameter(ie.UNPACK_SKIP_PIXELS),Bn=S.getParameter(ie.UNPACK_SKIP_ROWS),ri=S.getParameter(ie.UNPACK_SKIP_IMAGES);S.pixelStorei(ie.UNPACK_ROW_LENGTH,Rt.width),S.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,Rt.height),S.pixelStorei(ie.UNPACK_SKIP_PIXELS,qe),S.pixelStorei(ie.UNPACK_SKIP_ROWS,Qe),S.pixelStorei(ie.UNPACK_SKIP_IMAGES,tt);let ss=U.isDataArrayTexture||U.isData3DTexture,Tt=le.isDataArrayTexture||le.isData3DTexture;if(U.isDepthTexture){let Ot=ge.get(U),oi=ge.get(le),Pt=ge.get(Ot.__renderTarget),li=ge.get(oi.__renderTarget);S.bindFramebuffer(ie.READ_FRAMEBUFFER,Pt.__webglFramebuffer),S.bindFramebuffer(ie.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let as=0;as<Ve;as++)ss&&(ie.framebufferTextureLayer(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ge.get(U).__webglTexture,oe,tt+as),ie.framebufferTextureLayer(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ge.get(le).__webglTexture,Ce,kt+as)),ie.blitFramebuffer(qe,Qe,ke,Fe,Xe,pt,ke,Fe,ie.DEPTH_BUFFER_BIT,ie.NEAREST);S.bindFramebuffer(ie.READ_FRAMEBUFFER,null),S.bindFramebuffer(ie.DRAW_FRAMEBUFFER,null)}else if(oe!==0||U.isRenderTargetTexture||ge.has(U)){let Ot=ge.get(U),oi=ge.get(le);S.bindFramebuffer(ie.READ_FRAMEBUFFER,se),S.bindFramebuffer(ie.DRAW_FRAMEBUFFER,x);for(let Pt=0;Pt<Ve;Pt++)ss?ie.framebufferTextureLayer(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,Ot.__webglTexture,oe,tt+Pt):ie.framebufferTexture2D(ie.READ_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,Ot.__webglTexture,oe),Tt?ie.framebufferTextureLayer(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,oi.__webglTexture,Ce,kt+Pt):ie.framebufferTexture2D(ie.DRAW_FRAMEBUFFER,ie.COLOR_ATTACHMENT0,ie.TEXTURE_2D,oi.__webglTexture,Ce),oe!==0?ie.blitFramebuffer(qe,Qe,ke,Fe,Xe,pt,ke,Fe,ie.COLOR_BUFFER_BIT,ie.NEAREST):Tt?ie.copyTexSubImage3D(Je,Ce,Xe,pt,kt+Pt,qe,Qe,ke,Fe):ie.copyTexSubImage2D(Je,Ce,Xe,pt,qe,Qe,ke,Fe);S.bindFramebuffer(ie.READ_FRAMEBUFFER,null),S.bindFramebuffer(ie.DRAW_FRAMEBUFFER,null)}else Tt?U.isDataTexture||U.isData3DTexture?ie.texSubImage3D(Je,Ce,Xe,pt,kt,ke,Fe,Ve,ut,$t,Rt.data):le.isCompressedArrayTexture?ie.compressedTexSubImage3D(Je,Ce,Xe,pt,kt,ke,Fe,Ve,ut,Rt.data):ie.texSubImage3D(Je,Ce,Xe,pt,kt,ke,Fe,Ve,ut,$t,Rt):U.isDataTexture?ie.texSubImage2D(ie.TEXTURE_2D,Ce,Xe,pt,ke,Fe,ut,$t,Rt.data):U.isCompressedTexture?ie.compressedTexSubImage2D(ie.TEXTURE_2D,Ce,Xe,pt,Rt.width,Rt.height,ut,Rt.data):ie.texSubImage2D(ie.TEXTURE_2D,Ce,Xe,pt,ke,Fe,ut,$t,Rt);S.pixelStorei(ie.UNPACK_ROW_LENGTH,sn),S.pixelStorei(ie.UNPACK_IMAGE_HEIGHT,mt),S.pixelStorei(ie.UNPACK_SKIP_PIXELS,wn),S.pixelStorei(ie.UNPACK_SKIP_ROWS,Bn),S.pixelStorei(ie.UNPACK_SKIP_IMAGES,ri),Ce===0&&le.generateMipmaps&&ie.generateMipmap(Je),S.unbindTexture()},this.initRenderTarget=function(U){ge.get(U).__webglFramebuffer===void 0&&me.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?me.setTextureCube(U,0):U.isData3DTexture?me.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?me.setTexture2DArray(U,0):me.setTexture2D(U,0),S.unbindTexture()},this.resetState=function(){g=0,_=0,L=null,S.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Lt=`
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
`,dn=`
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
`;function Kh(n){let{D:e,U:t,tex:i}=n,s=new St;s.setAttribute("position",new Ut(e.gp,3)),s.setAttribute("nn",new Ut(e.gn,4,!0)),s.setAttribute("lv",new Ut(e.gl,1)),s.setIndex(new Ut(e.gi,1));let a=Lt+"in vec4 nn;in float lv;out vec3 vW,vN;out float vL;void main(){vW=position;vN=nn.xyz;vL=lv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",r=Lt+dn+`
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
  vec3 c=alb*(L+lamps(vW));if(vL>-50.)c=through(c,vW,vL);fin(c,vW,1.);}`,o=new xt({glslVersion:zt,vertexShader:a,fragmentShader:r,uniforms:Object.assign({tCore:{value:i.ground},tMask:{value:i.mask},tRing:{value:i.ring},tFar:{value:i.far},tLit:{value:i.litter},tGrs:{value:i.cover},tRok:{value:i.rock},tSnd:{value:i.sand}},t)}),l=new rn;for(let m of n.J.ch){let u=new St;for(let c in s.attributes)u.setAttribute(c,s.attributes[c]);u.setIndex(s.index),u.setDrawRange(m[0],m[1]),u.boundingSphere=new Wn(new xe(m[2],m[3],m[4]),m[5]+1);let b=new vt(u,o);b.matrixAutoUpdate=!1,b.renderOrder=2,l.add(b)}n.scene.add(l);let h=n.depthMat("in vec3 dummy;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}".replace("in vec3 dummy;","")),f=new vt(s,h);return f.frustumCulled=!1,n.shadowFar.add(f),{group:l,mat:o}}function Qh(){let e=new Uint8Array(262144),t=[],i=7,s=()=>(i=i*16807%2147483647)/2147483647;for(let f=0;f<46;f++){let m=s()*6.283,u=2+Math.pow(s(),1.6)*20,b=Math.round(Math.cos(m)*u),c=Math.round(Math.sin(m)*u),D=Math.hypot(b,c)||1;t.push([b,c,s()*6.283,1/Math.pow(D,.72)])}let a=new Float32Array(256*256),r=new Float32Array(256*256),o=new Float32Array(256*256),l=0;for(let f=0;f<256;f++)for(let m=0;m<256;m++){let u=0,b=0,c=0;for(let v of t){let p=(v[0]*m+v[1]*f)/256*6.2831853+v[2],H=Math.cos(p)*v[3];u+=H*v[0],b+=H*v[1],c+=Math.sin(p)*v[3]}let D=f*256+m;a[D]=u,r[D]=b,o[D]=c,l=Math.max(l,Math.abs(u),Math.abs(b))}for(let f=0;f<256*256;f++)e[f*4]=128+a[f]/l*127,e[f*4+1]=128+r[f]/l*127,e[f*4+2]=128+o[f]*18,e[f*4+3]=255;let h=new un(e,256,256);return h.wrapS=h.wrapT=gi,h.minFilter=Rn,h.magFilter=Et,h.generateMipmaps=!0,h.anisotropy=8,h.needsUpdate=!0,h}function eu(n){let{D:e,U:t}=n,i=Lt+"in vec3 fl;uniform float uCalm;out vec3 vW;out vec3 vF;void main(){vW=position;vF=fl;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",s=Lt+dn+`in vec3 vW;in vec3 vF;uniform float uCalm;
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
  vec3 o=agx(haze(sum/max(al,.02),vW)*uExp);float lum=dot(sum,vec3(.33));oC=vec4(o*al+max(vec3(0.),agx(sun*uExp)*(1.-al))*sat(lum*2.),al);}`,a=(o,l)=>new xt({glslVersion:zt,vertexShader:i,fragmentShader:s,defines:{STEPS:n.phone?9:16,GROW:n.phone?".62":".34"},side:Nt,transparent:!0,depthWrite:!1,blending:Rs,blendSrc:Xi,blendDst:ya,blendEquation:Fn,uniforms:Object.assign({uCalm:{value:o}},t)}),r=new rn;for(let o of n.J.w){let l=e["w_"+o+"_v"],h=new yi(l,6),f=new St;f.setAttribute("position",new on(h,3,0)),f.setAttribute("fl",new on(h,3,3)),f.setIndex(new Ut(e["w_"+o+"_i"],1)),f.computeBoundingSphere();let m=new vt(f,a(o==="river"?1:.34));m.renderOrder=20,m.name="water",r.add(m)}return n.poolMat=a(.42),n.scene.add(r),r}var La=["pale0","pale1","slim0","wide0","wood0","wood1","big0","big1","big2","shrub0","shrub1","bare0","banana0","cacao0","royal0","royal1"],Og=n=>/big/.test(n)?[42,170,520,1300]:/royal/.test(n)?[60,240,800]:/shrub/.test(n)?[18,62,190,520]:/bare/.test(n)?[36,150,420,1e3]:/banana|cacao/.test(n)?[30,110,300,800]:[34,140,430,1050],Fs=(n,e,t)=>Math.min(Math.max(n,e),t),tc=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4,tu=Lt+`in vec4 p,o,na,t;in vec2 tuv;in uint iI;uniform highp sampler2D tTree;uniform vec4 uD;uniform float uKind,uS;out vec3 vW,vN;out vec4 vT;out vec2 vU;flat out int vL;flat out vec3 vC;flat out vec2 vF;flat out float vK;out float vY;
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
 vK=0.;if(uClr.w>0.&&h>2.){vec3 a=normalize(uCam-uClr.xyz),b=iA.xyz+vec3(0.,h*.62,0.)-uClr.xyz;float e=length(b-a*max(dot(b,a),0.))-r*.75;vK=smoothstep(uClr.w,uClr.w-1.2,e);if(vK>=1.)gl_Position=vec4(2.,2.,2.,1.);}}`,nu=`uniform sampler2D tLeaf;vec4 leaf(int l,vec2 u){return textureGrad(tLeaf,(clamp(u,.004,.996)+vec2(float(l&1),float(l>>1)))*.5,dFdx(u)*.5,dFdy(u)*.5);}
float frond(vec2 u){float n=u.y*46.,f=abs(fract(n+u.x*.9)-.5)*2.,w=fwidth(n);float a=smoothstep(.10,.32,1.-f-u.x*.42);return mix(a,.62-.3*u.x,smoothstep(.5,1.4,w));}`,Bg="if(vK>0.&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy)+7.,vec2(.06711056,.00583715))))<vK)discard;if(vF.x!=0.){float d=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))),f=abs(vF.x)/17.;if(vF.x>0.?d<f*2.-1.:d>=f*2.)discard;}",Vg=Lt+dn+nu+`uniform sampler2D tBark;in vec3 vW,vN;in vec4 vT;in vec2 vU;flat in int vL;flat in vec3 vC;flat in vec2 vF;flat in float vK;in float vY;
void main(){${Bg}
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
 if(uWet>.5||vW.y<uCamL)c=through(c,vW,max(uCamL,vW.y));fin(c,vW,a);}`,Gg=Lt+nu+"in vec2 vU;flat in int vL;layout(location=0) out vec4 oC;void main(){if(vL<4&&leaf(vL,vec2(vU.x,1.-vU.y)).a<.42)discard;if(vL==11&&frond(vU)<.4)discard;oC=vec4(1.);}";function iu(n){let{U:e,tex:t,scene:i}=n,s=n.PJ.m,a=n.PB,r=n.PJ.S,o=n.trees,l=o.n,h=new Float32Array(l*8),f=o.k,m=new Float32Array(l),u=(I,V,W)=>{let w=G=>Math.round(Math.sqrt(Fs(G,0,1))*255);return w(I)+w(V)*256+w(W)*65536};for(let I=0;I<l;I++){let V=o.x[I],W=o.z[I],w=o.h[I],G=o.r[I],O=f[I],N=Math.abs(Math.sin(V*12.9898+W*78.233)*43758.5453)%1,Z=_e=>N*_e%1,ee=tc(o.c[I*3]/255),J=tc(o.c[I*3+1]/255),A=tc(o.c[I*3+2]/255),z=.3*ee+.6*J+.1*A,Y=n.isHill(V,W),j=Fs(ee/Math.max(J,.004)*(.84+.34*Z(173)),.6,Y?1.18:.94),re=Fs(A/Math.max(J,.004)*.6,.28,.5),ne=(Y?.082:.124)*Fs(Math.pow(z/.045,.5),.6,1.7)*Math.min(1.4,Math.exp(.95*(Z(311)-.55)+.4*(Z(911)-.5)));O>=6&&O<=8&&(ne*=.86);let ae=ne*j,pe=ne*re,he=Z(733);!Y&&O<9&&(he<.08?(ae=ne*.92,ne*=1.32,pe=ne*.3):he<.17?(ae=ne*.78,pe=ne*.42,ne*=.86):he<.32&&(ae*=.68,ne*=.7,pe*=.68)),h.set([V,n.hAt(V,W)-.06,W,N*6.283,G,w,u(ae,ne,pe),N*.996+.001],I*8),m[I]=Math.max(G*1.2,w*.62)}n.treeA=h,n.treeR=m;let b=Math.ceil(l*2/256),c=new Float32Array(256*b*4);c.set(h);let D=new un(c,256,b,en,xn);D.needsUpdate=!0;let v=[];for(let I=0;I<l;){let V=o.cell(I),W=I,w=1e9,G=-1e9,O=1e9,N=-1e9,Z=1e9,ee=-1e9;for(;W<l&&o.cell(W)===V;W++){let J=W*8,A=m[W];w=Math.min(w,h[J]-A),G=Math.max(G,h[J]+A),O=Math.min(O,h[J+1]),N=Math.max(N,h[J+1]+h[J+5]),Z=Math.min(Z,h[J+2]-A),ee=Math.max(ee,h[J+2]+A)}v.push({a:I,b:W,x:(w+G)/2,y:(O+N)/2,z:(Z+ee)/2,r:Math.hypot(G-w,N-O,ee-Z)/2,d:0}),I=W}let p=La.map(I=>{let V=0;for(;s[I+"_"+V];)V++;return V}),H=I=>{let V=I.v,W={},w=a.slice(V[0],V[0]+V[1]*28),G=(Z,ee,J,A)=>{let z=new Z(w),Y=new Z(V[1]*J),j=28/Z.BYTES_PER_ELEMENT;for(let re=0;re<V[1];re++)for(let ne=0;ne<J;ne++)Y[re*J+ne]=z[re*j+ee+ne];return new Ut(Y,J,A)};W.p=G(Int16Array,0,4,!1),W.o=G(Int16Array,4,4,!0),W.na=G(Int8Array,16,4,!0),W.tuv=G(Uint16Array,10,2,!0),W.t=G(Uint8Array,24,4,!1);let O=I.i,N=a.slice(O[0],O[0]+O[1]*O[2]);return{a:W,i:new Ut(O[2]===2?new Uint16Array(N):new Uint32Array(N),1)}},X=La.map((I,V)=>Array.from({length:p[V]},(W,w)=>H(s[I+"_"+w]))),T=new Int32Array(16);for(let I=0;I<l;I++)T[f[I]]++;let E=[2*l+64,l+64,l+64].map((I,V)=>new va(new Uint32Array(I),1,1).setUsage(V===2?Ca:Ul)),C=I=>La.map((V,W)=>{let w=s[V+"_0"],G=Object.assign({tTree:{value:D},tLeaf:{value:t.leaf},tBark:{value:t.bark},uS:{value:r},uKind:{value:W>=14?2:0},uD:{value:new yt(w.R,w.H,/pale/.test(V)?.1:0,w.yb||0)}},e),O=I?n.depthMat(tu,Gg,G):new xt({glslVersion:zt,vertexShader:tu,fragmentShader:Vg,side:Nt,alphaToCoverage:!0,uniforms:G});return X[W].map((N,Z)=>{let ee=Math.max(1,Math.min(T[W]+1,I?1e9:[1400,6e3,1e9,1e9,1e9][Z])),J=new Uint32Array(ee),A=new Si;for(let Y in N.a)A.setAttribute(Y,N.a[Y]);A.setIndex(N.i),A.setAttribute("iI",new on(E[I],1,0)),A.instanceCount=0,A.boundingSphere=new Wn(new xe,1e5);let z=new vt(A,O);return z.frustumCulled=!1,z.matrixAutoUpdate=!1,z.renderOrder=1+Z*.01,(I===1?n.shadowNear:I===2?n.shadowFar:i).add(z),{b:J,x:z,n:0,cap:ee}})}),y=C(0),d=C(1),M=C(2),P=La.map(Og),k=I=>{for(let V of I)for(let W of V)W.n=0},Q=(I,V,W,w,G)=>{let O=I[V],N=O[W=Math.min(W,O.length-1)];for(;N.n>=N.cap&&W<O.length-1;)N=O[++W];N.n>=N.cap||(N.b[N.n++]=w|G+64<<15)},$=(I,V)=>{let W=0;for(let w of I)for(let G of w)G.x.geometry.instanceCount=G.n,G.x.visible=G.n>0,G.n&&(V.array.set(G.b.subarray(0,G.n),W),G.x.geometry.setAttribute("iI",new on(V,1,W)),W+=G.n);V.clearUpdateRanges(),V.addUpdateRange(0,W),V.needsUpdate=!0};k(M);for(let I=0;I<l;I++)f[I]===9||f[I]===10||n.isHill(h[I*8],h[I*8+2])&&h[I*8+5]<2.6||Q(M,f[I],3,I,0);$(M,E[2]);let se=new xe(1e9,0,0),x=new En,g=new Wi,_=new bt,L=0,F=0,B=!0,R=I=>h[I*8+5]<1.7;return{show(I){B=I,se.x=1e9;for(let V of M)for(let W of V)W.x.visible=I&&W.n>0},stats:()=>y.map((I,V)=>La[V]+":"+I.map(W=>W.n).join("/")).join(" "),update(I,V){let W=I.position,w=Fs((W.y-n.hAt(W.x,W.z))*.025,.4,4);if(!V&&W.distanceTo(se)<w&&Math.abs(I.quaternion.dot(x))>.9994&&I.fov===L&&I.aspect===F)return!1;se.copy(W),x.copy(I.quaternion),L=I.fov,F=I.aspect,_.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),g.setFromProjectionMatrix(_);let G=g.planes.slice(0,4).map(N=>[N.normal.x,N.normal.y,N.normal.z,N.constant]),O=Math.tan(I.fov*Math.PI/360)/Math.tan(27*Math.PI/180)/n.quality;k(y);for(let N of v)N.d=(N.x-W.x)**2+(N.y-W.y)**2+(N.z-W.z)**2;v.sort((N,Z)=>N.d-Z.d);for(let N of v){let Z=1;for(let ee of G){let J=ee[0]*N.x+ee[1]*N.y+ee[2]*N.z+ee[3],A=N.r+w+Math.sqrt(N.d)*.075;if(J<-A){Z=-1;break}J<A&&(Z=0)}if(!(Z<0))for(let ee=N.a;ee<N.b;ee++){let J=ee*8,A=h[J],z=h[J+5],Y=h[J+1]+z*.5,j=h[J+2];if(!Z){let ve=!0,ie=-m[ee]-w-Math.sqrt((A-W.x)**2+(Y-W.y)**2+(j-W.z)**2)*.075;for(let Ee of G)if(Ee[0]*A+Ee[1]*Y+Ee[2]*j+Ee[3]<ie){ve=!1;break}if(!ve)continue}if(!B&&!R(ee)&&!n.isHill(A,j))continue;let re=f[ee],ne=P[re],ae=Math.sqrt((A-W.x)**2+(Y-W.y)**2+(j-W.z)**2)*O*(.9+.2*h[J+7]);if(ae>2600)continue;let pe=0,he=Math.min(ne.length,p[re]-1);for(;pe<he&&ae>ne[pe]*(pe<2?1.04:1.012);)pe++;let _e=pe<2?.04:.012;if(pe<he&&ae>ne[pe]*(1-_e)){let ve=Fs(Math.round((ae/ne[pe]-1+_e)/(2*_e)*17),1,16);Q(y,re,pe,ee,ve),Q(y,re,pe+1,ee,-ve)}else Q(y,re,pe,ee,0)}}return $(y,E[0]),!0},shadow(I,V,W,w){k(d);let G=w<40?1:w<110?2:3;for(let O of v){let N=O.x-I.x,Z=O.y-I.y,ee=O.z-I.z;if(!(Math.abs(N*V.x+Z*V.y+ee*V.z)>w+O.r||Math.abs(N*W.x+Z*W.y+ee*W.z)>w+O.r))for(let J=O.a;J<O.b;J++){let A=J*8,z=h[A]-I.x,Y=h[A+1]+h[A+5]*.5-I.y,j=h[A+2]-I.z,re=w+m[J];if(!B&&!R(J))continue;let ne=n.U.uClr.value;ne.w>0&&h[A+5]>2&&Math.hypot(h[A]-ne.x,h[A+2]-ne.z)<ne.w+m[J]*.7||Math.abs(z*V.x+Y*V.y+j*V.z)>re||Math.abs(z*W.x+Y*W.y+j*W.z)>re||Q(d,f[J],G,J,0)}}$(d,E[1])}}}var K={plaster:0,tile:1,thatch:2,wood:3,stone:4,canvas:5,metal:6,bamboo:7,pool:8,dark:9,lamp:10,flat:11,rope:12,glass:13},ks=class{constructor(){this.v=[],this.i=[],this.k=[],this.ghost=!1,this.n=0,this.o=[0,0,0],this.c=1,this.s=0}at(e,t,i,s=0){let a=s*Math.PI/180;return this.o=[e,t,i],this.c=Math.cos(a),this.s=Math.sin(a),this}p(e,t,i){return[this.o[0]+e*this.c-i*this.s,this.o[1]+t,this.o[2]+e*this.s+i*this.c]}poly(e,t,i,s,a){let r=e.map(T=>this.p(T[0],T[1],T[2])),o=r[0],l=r[1],h=r[2],f=(l[1]-o[1])*(h[2]-o[2])-(l[2]-o[2])*(h[1]-o[1]),m=(l[2]-o[2])*(h[0]-o[0])-(l[0]-o[0])*(h[2]-o[2]),u=(l[0]-o[0])*(h[1]-o[1])-(l[1]-o[1])*(h[0]-o[0]),b=Math.hypot(f,m,u)||1;f/=b,m/=b,u/=b;let c=e[1].map((T,E)=>T-e[0][E]),D=Math.hypot(...c)||1,v=c.map(T=>T/D),p=[0,0,0];{let T=e[0],E=e[1],C=e[2];p[0]=(E[1]-T[1])*(C[2]-T[2])-(E[2]-T[2])*(C[1]-T[1]),p[1]=(E[2]-T[2])*(C[0]-T[0])-(E[0]-T[0])*(C[2]-T[2]),p[2]=(E[0]-T[0])*(C[1]-T[1])-(E[1]-T[1])*(C[0]-T[0]);let y=Math.hypot(...p)||1;p.forEach((d,M)=>p[M]=d/y)}let H=[p[1]*v[2]-p[2]*v[1],p[2]*v[0]-p[0]*v[2],p[0]*v[1]-p[1]*v[0]],X=this.n;r.forEach((T,E)=>{let C=[e[E][0]-e[0][0],e[E][1]-e[0][1],e[E][2]-e[0][2]],y=s?s[E]:[C[0]*v[0]+C[1]*v[1]+C[2]*v[2],C[0]*H[0]+C[1]*H[1]+C[2]*H[2]],d=a?a[E]:null;d&&(d=[d[0]*this.c-d[2]*this.s,d[1],d[0]*this.s+d[2]*this.c]),this.v.push(T[0],T[1],T[2],d?d[0]:f,d?d[1]:m,d?d[2]:u,y[0],y[1],i[0],i[1],i[2],t),this.n++});for(let T=1;T<e.length-1;T++)this.i.push(X,X+T,X+T+1),!this.ghost&&t!==K.rope&&t!==K.lamp&&this.k.push(r[0][0],r[0][1],r[0][2],r[T][0],r[T][1],r[T][2],r[T+1][0],r[T+1][1],r[T+1][2]);return this}rail(e,t,i){let s=this.p(...e),a=this.p(...t);return this.k.push(...s,...a,a[0],a[1]+i,a[2],...s,a[0],a[1]+i,a[2],s[0],s[1]+i,s[2]),this}block(e,t,i){for(let s=0;s<e.length;s++){let a=e[s],r=e[(s+1)%e.length];this.rail([a[0],t,a[1]],[r[0],t,r[1]],i-t)}for(let s=1;s<e.length-1;s++)this.k.push(...this.p(e[0][0],i,e[0][1]),...this.p(e[s][0],i,e[s][1]),...this.p(e[s+1][0],i,e[s+1][1]));return this}box(e,t,i,s,a,r,o,l,h=""){let f=e-s/2,m=e+s/2,u=i-r/2,b=i+r/2,c=t+a;return h.includes("s")||this.poly([[f,t,b],[m,t,b],[m,c,b],[f,c,b]],o,l),h.includes("n")||this.poly([[m,t,u],[f,t,u],[f,c,u],[m,c,u]],o,l),h.includes("e")||this.poly([[m,t,b],[m,t,u],[m,c,u],[m,c,b]],o,l),h.includes("w")||this.poly([[f,t,u],[f,t,b],[f,c,b],[f,c,u]],o,l),h.includes("t")||this.poly([[f,c,b],[m,c,b],[m,c,u],[f,c,u]],o,l),!h.includes("b")&&t>.05&&this.poly([[f,t,u],[m,t,u],[m,t,b],[f,t,b]],o,l),this}bar(e,t,i,s,a,r=6,o=i){let l=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],h=Math.hypot(...l)||1;l.forEach((c,D)=>l[D]=c/h);let f=Math.abs(l[1])>.9?[1,0,0]:[0,1,0],m=[l[1]*f[2]-l[2]*f[1],l[2]*f[0]-l[0]*f[2],l[0]*f[1]-l[1]*f[0]],u=Math.hypot(...m);m=m.map(c=>c/u);let b=[m[1]*l[2]-m[2]*l[1],m[2]*l[0]-m[0]*l[2],m[0]*l[1]-m[1]*l[0]];for(let c=0;c<r;c++){let D=c/r*6.2832,v=(c+1)/r*6.2832,p=(X,T,E)=>[T[0]+(m[0]*Math.cos(X)+b[0]*Math.sin(X))*E,T[1]+(m[1]*Math.cos(X)+b[1]*Math.sin(X))*E,T[2]+(m[2]*Math.cos(X)+b[2]*Math.sin(X))*E],H=X=>[m[0]*Math.cos(X)+b[0]*Math.sin(X),m[1]*Math.cos(X)+b[1]*Math.sin(X),m[2]*Math.cos(X)+b[2]*Math.sin(X)];this.poly([p(v,e,i),p(D,e,i),p(D,t,o),p(v,t,o)],s,a,[[v*i,0],[D*i,0],[D*i,h],[v*i,h]],[H(v),H(D),H(D),H(v)])}return this}post(e,t,i,s,a,r,o,l=7,h=a){return this.bar([e,i,t],[e,s,t],a,r,o,l,h)}hip(e,t,i,s,a,r,o,l){let h=e/2+a,f=t/2+a,m=e>=t,u=Math.max(m?h-f*.92:f-h*.92,.05),b=m?[-u,i+s,0]:[0,i+s,-u],c=m?[u,i+s,0]:[0,i+s,u],D=i-a*s/(Math.min(e,t)/2+a)*.6,v=[-h,D,f],p=[h,D,f],H=[h,D,-f],X=[-h,D,-f];return m?(this.poly([v,p,c,b],r,o),this.poly([H,X,b,c],r,o),this.poly([p,H,c],r,o),this.poly([X,v,b],r,o)):(this.poly([v,p,c],r,o),this.poly([H,X,b],r,o),this.poly([p,H,b,c],r,o),this.poly([X,v,c,b],r,o)),l&&this.poly([X,H,p,v].map(T=>[T[0],T[1]+.02,T[2]]),K.wood,l),this.fascia([v,p,H,X],r===K.thatch?.34:.12,r,o),this}gable(e,t,i,s,a,r,o,l,h){let f=e/2+a*.7,m=t/2+a,u=i-a*s/(t/2)*.8;if(!(e>=t)){let D=[this.c,this.s],v=this.c,p=this.s;return this.c=-p,this.s=v,this.gable(t,e,i,s,a,r,o,l,h),this.c=D[0],this.s=D[1],this}if(this.poly([[-f,u,m],[f,u,m],[f,i+s,0],[-f,i+s,0]],r,o),this.poly([[f,u,-m],[-f,u,-m],[-f,i+s,0],[f,i+s,0]],r,o),l&&(this.poly([[-f,i+s-.1,0],[f,i+s-.1,0],[f,u-.1,m],[-f,u-.1,m]],K.wood,l),this.poly([[f,i+s-.1,0],[-f,i+s-.1,0],[-f,u-.1,-m],[f,u-.1,-m]],K.wood,l)),h)for(let D of[1,-1]){let v=e/2*D;this.poly(D>0?[[v,i,t/2],[v,i,-t/2],[v,i+s*.94,0]]:[[v,i,-t/2],[v,i,t/2],[v,i+s*.94,0]],K.plaster,h)}let c=r===K.thatch?.32:.12;for(let D of[1,-1])this.poly(D>0?[[-f,u-c,m],[f,u-c,m],[f,u,m],[-f,u,m]]:[[f,u-c,-m],[-f,u-c,-m],[-f,u,-m],[f,u,-m]],r,o.map(v=>v*.8));for(let D of[1,-1])for(let v of[1,-1]){let p=f*D,H=[[p,u-c,m*v],[p,i+s-c,0],[p,i+s,0],[p,u,m*v]];this.poly(D*v>0?H:H.reverse(),r,o.map(X=>X*.8))}return this}fascia(e,t,i,s){for(let a=0;a<e.length;a++){let r=e[a],o=e[(a+1)%e.length];this.poly([[r[0],r[1]-t,r[2]],[o[0],o[1]-t,o[2]],o,r],i,s.map(l=>l*.8))}}cone(e,t,i,s,a,r=20,o=0,l=0,h=0,f=6.2832,m=.1){let u=[[e,t],[e*.62,t+i*(.38-m*.5)],[e*.28,t+i*(.72-m*.3)],[.02,t+i]];for(let b=0;b<r;b++){let c=h+(f-h)*b/r,D=h+(f-h)*(b+1)/r;for(let T=0;T<3;T++){let E=(k,Q)=>[o+Math.cos(k)*Q[0],Q[1],l+Math.sin(k)*Q[0]],C=Math.hypot(u[T][0]-u[T+1][0],u[T+1][1]-u[T][1]),y=(u[T][0]-u[T+1][0])/C,d=(u[T+1][1]-u[T][1])/C,M=k=>[Math.cos(k)*d,y,Math.sin(k)*d],P=T*e*.45;this.poly([E(D,u[T]),E(c,u[T]),E(c,u[T+1]),E(D,u[T+1])],s,a,[[D*e,P],[c*e,P],[c*e,P+C],[D*e,P+C]],[M(D),M(c),M(c),M(D)])}let v=T=>[o+Math.cos(T)*e,t,l+Math.sin(T)*e],p=s===K.thatch?.3:.1,H=v(c),X=v(D);this.poly([[X[0],t-p,X[2]],[H[0],t-p,H[2]],H,X],s,a.map(T=>T*.75))}return this}disc(e,t,i,s,a=20,r=0,o=0){let l=[];for(let h=0;h<a;h++){let f=-h/a*6.2832;l.push([r+Math.cos(f)*e,t,o+Math.sin(f)*e])}return this.poly(l,i,s)}};var Da={luz:[[[-560,11],[-503,-9],[-354,-34],[-215,-60],[-109,-76],[-16,-17],[61,38],[141,241],[162,292],[213,419],[278,634]]],canal:[[[-86.5,-367],[-81.5,-354],[-75.5,-348.5],[-69,-341],[-58,-332],[-52,-323]],[[-68,-398],[-61.5,-385],[-52,-370],[-46,-359.5],[-40,-350],[-33,-338],[-23,-322]],[[-12.5,-234],[-7,-224],[-1.3,-210],[3.8,-196],[8.8,-184],[11.3,-178]],[[152,85.5],[158,102],[162,120],[165.5,136.5],[169,151],[172,167],[173.3,178]],[[77,500.5],[77.6,553.5],[83,595],[90,618]]],zanja:[[[-205,297],[-234,291],[-242,283],[-260,253.5],[-284,226],[-309,197]],[[-255,277],[-263,291],[-268.5,316],[-274,344],[-281,372],[-304,457],[-299,512],[-410,516],[-486,520]]]},su={luz:[1,.78,.1],canal:[.12,.42,1],zanja:[.45,.78,1]};var be={ochre:[.6,.4,.17],white:[.8,.77,.7],cream:[.74,.66,.5],stone:[.5,.44,.34],rough:[.56,.42,.31],tile:[.56,.215,.115],tile2:[.62,.27,.15],thatch:[.255,.225,.185],straw:[.34,.25,.135],wood:[.3,.175,.085],dark:[.11,.075,.045],red:[.52,.025,.03],redm:[.5,.03,.022],canvas:[.74,.49,.16],pale:[.74,.66,.52],metal:[.42,.44,.45],white2:[.84,.81,.74],bamboo:[.52,.4,.19],plank:[.42,.31,.2],grey:[.4,.4,.39],pink:[.62,.5,.43],door:[.3,.1,.05],coping:[.72,.63,.48],lounge:[.5,.52,.53]},fn=(n,e)=>n.map(t=>t*e);function au(n){let e=n.site,t=n.hAt,i=[],s=(x=>()=>(x=x*16807%2147483647)/2147483647)(4711),a={},r=(x,g)=>{let _=Math.floor((x+560)/150)+"_"+Math.floor((g+640)/150);return a[_]||(a[_]=new ks)},o=(x,g,_,L=1,F=7)=>i.push([x,g,_,L,F]);n.solids=[];let l=x=>{let g=-1e9;for(let[_,L]of[[0,0],[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let F=Math.cos(x.r*Math.PI/180),B=Math.sin(x.r*Math.PI/180);g=Math.max(g,t(x.x+_*x.w*F-L*x.d*B,x.z+_*x.w*B+L*x.d*F))}return g},h=(x,g,_,L,F,B,R,I,V)=>{let W=Math.cos(L),w=Math.sin(L),G=(N,Z,ee)=>[g+N*W-ee*w,R+Z,_+N*w+ee*W];x.poly([G(-F/2,0,.03),G(F/2,0,.03),G(F/2,B,.03),G(-F/2,B,.03)],I,V);let O=.08;for(let[N,Z,ee,J]of[[-F/2-O,0,-F/2,B],[F/2,0,F/2+O,B],[-F/2-O,B,F/2+O,B+O]])x.poly([G(N,Z,.06),G(ee,Z,.06),G(ee,J,.06),G(N,J,.06)],K.wood,be.wood);if(I===K.glass){for(let[N,Z,ee,J]of[[-.03,0,.03,B],[-F/2,B*.62-.025,F/2,B*.62+.025]])x.poly([G(N,Z,.05),G(ee,Z,.05),G(ee,J,.05),G(N,J,.05)],K.wood,be.wood);x.box(...(()=>{let N=G(0,-.1,.1);return[N[0],N[1],N[2]]})(),Math.abs(W)*(F+.3)+Math.abs(w)*.2,.1,Math.abs(w)*(F+.3)+Math.abs(W)*.2,K.stone,be.coping)}else if(I===K.wood)for(let N of[.34,.66])x.poly([G(-F/2+.1,B*N-.32,.045),G(F/2-.1,B*N-.32,.045),G(F/2-.1,B*N+.22,.045),G(-F/2+.1,B*N+.22,.045)],K.wood,V.map(Z=>Z*.72))},f=(x,g,_,L)=>{let F=g.d/L;for(let B=0;B<L;B++){let R=(B+.5)*F-g.d/2;h(x,-g.w/2,R,Math.PI/2,Math.min(F*.62,2.6),1.25,_+1.05,K.dark,[.045,.038,.032]),x.box(-g.w/2-.22,_+.97,R,.5,.08,Math.min(F*.62,2.6)+.3,K.wood,be.wood)}},m=(x,g,_,L,F,B=1,R=3.2)=>{let I=_%2?g.d:g.w,V=_%2?g.w/2:g.d/2,W=Math.max(1,Math.floor((I-1)/R));for(let w=0;w<W;w++){let G=(w+.5)/W*I-I/2,O=_*Math.PI/2,N=_===0?G:_===2?-G:_===1?-V:V,Z=_===0?V:_===2?-V:_===1?G:-G,ee=B&&w%2===0;h(x,N,Z,O,ee?.95:1.1,ee?2.05:1.05,L+(ee?.02:.95),ee?K.wood:K.glass,ee?be.door:[.05,.07,.08])}},u=(x,g,_,L,F,B=4)=>{x.box(g,_+.7,L,.95,.05,.95,K.wood,be.plank),x.post(g,L,_,_+.7,.05,K.wood,be.dark,4);for(let R=0;R<B;R++){let I=R/B*6.2832+.4,V=g+Math.cos(I)*.85,W=L+Math.sin(I)*.85;x.box(V,_+.42,W,.44,.05,.44,K.wood,be.wood,"b");let w=Math.cos(I),G=Math.sin(I);for(let ee of[-.18,.18])for(let J of[-.18,.18])x.box(V+ee,_,W+J,.045,.42,.045,K.wood,be.dark,"t");let O=V+w*.2,N=W+G*.2,Z=[[O-G*.2,_+.5,N+w*.2],[O+G*.2,_+.5,N-w*.2],[O+G*.2+w*.07,_+.95,N-w*.2+G*.07],[O-G*.2+w*.07,_+.95,N+w*.2+G*.07]];x.poly(Z,K.wood,be.wood)}F&&b(x,g,_,L)},b=(x,g,_,L,F=1.55,B=be.red)=>{x.post(g,L,_,_+2.55,.03,K.metal,be.white2,5),x.cone(F,_+2.15,.55,K.canvas,B,8,g,L,.39,.39+6.2832,-.2)},c=(x,g,_,L,F)=>{let B=Math.cos(F),R=Math.sin(F),I=(V,W,w)=>[g+V*B-w*R,_+W,L+V*R+w*B];x.poly([I(-.32,.34,.95),I(.32,.34,.95),I(.32,.34,-.25),I(-.32,.34,-.25)],K.canvas,be.lounge),x.poly([I(-.32,.34,-.25),I(.32,.34,-.25),I(.32,.86,-.85),I(-.32,.86,-.85)],K.canvas,be.lounge),x.poly([I(.32,.33,-.25),I(-.32,.33,-.25),I(-.32,.85,-.85),I(.32,.85,-.85)],K.canvas,be.lounge);for(let V of[-.28,.28])for(let W of[-.3,.85]){let w=I(V,0,W),G=I(V,.34,W);x.bar(w,G,.02,K.metal,be.white2,4)}x.block([I(-.32,0,.95),I(.32,0,.95),I(.32,0,-.85),I(-.32,0,-.85)].map(V=>[V[0],V[2]]),_,_+.6)},D=(x,g,_,L,F,B=.5)=>{let R=null;for(let I=0;I<=F;I++){let V=I/F,W=g[0]+(_[0]-g[0])*V,w=g[2]+(_[2]-g[2])*V,G=g[1]+(_[1]-g[1])*V-L*4*V*(1-V),O=[W,G,w];if(R&&x.bar(R,O,.008,K.rope,[.05,.05,.05],3),I&&I<F&&x.box(W,G-.09,w,.06,.08,.06,K.lamp,[1,.72,.36]),I%4===2){let N=x.p(W,G,w);o(N[0],N[1],N[2],B,6)}R=O}},v={tile(x,g,_){let F=g.h,B=g.priv?be.cream:g.id[0]==="q"?be.white:g.id.startsWith("fb")?be.ochre:g.id.startsWith("banos")||g.id.startsWith("camp")?be.pink:be.white,R=g.stor||1,I=F+(R-1)*2.7;x.box(0,_-.9,0,g.w+.5,.9+.18,g.d+.5,K.stone,be.stone);let V=g.w>=g.d;if(g.open){let W=Math.max(2,Math.round(g.w/4)),w=Math.max(2,Math.round(g.d/4));for(let G=0;G<=W;G++)for(let O=0;O<=w;O++)if(G===0||O===0||G===W||O===w){let N=(G/W-.5)*(g.w-.5),Z=(O/w-.5)*(g.d-.5);x.post(N,Z,_+.18,_+I,.19,K.stone,be.pale,8),x.box(N,_+I-.42,Z,.62,.42,.62,K.stone,be.coping)}if(x.hip(g.w,g.d,_+I,g.rise||Math.min(g.w,g.d)*.3,.9,K.tile,be.tile,be.wood),g.w>7)for(let G=-Math.floor((g.w-3)/5.2);G<=Math.floor((g.w-3)/5.2);G++)for(let O=-Math.floor((g.d-3)/5.2);O<=Math.floor((g.d-3)/5.2);O++)u(x,G*2.6,_+.18,O*2.6);p(x,0,_+I,0,1.2,11)}else{let W=g.porch?1.9:0;x.box(0,_+.18,-W/2,g.w,I,g.d-W,g.clad?K.stone:K.plaster,g.clad?be.stone:B,"tb"),x.box(0,_+.18,-W/2,g.w+.06,.55,g.d-W+.06,K.stone,g.id.startsWith("fb")||g.id[0]==="q"?be.rough:be.stone,"tb");for(let w=0;w<R;w++){let G=W?{w:g.w,d:g.d-W}:g,O=x;if(W){let N=x.o.slice(),Z=x.p(0,0,-W/2);x.o=[Z[0],N[1],Z[2]],m(x,G,0,_+.18+w*2.7,2.7),m(x,G,2,_+.18+w*2.7,2.7,0,3.6),m(x,G,1,_+.18+w*2.7,2.7,0,4),m(x,G,3,_+.18+w*2.7,2.7,0,4),x.o=N}else for(let N=0;N<4;N++)g.counter&&N===1?f(x,g,_+.18,5):m(x,g,N,_+.18+w*2.7,2.7,N===0||N===2?1:0,3.4)}if(R>1){x.box(0,_+.18+2.75,g.d/2+.55,g.w,.12,1.2,K.wood,be.wood),x.box(0,_+.18+3.75,g.d/2+1.1,g.w,.07,.07,K.wood,be.wood);for(let w=0;w<=g.w/2.6;w++)x.post(-g.w/2+w*2.6,g.d/2+1.1,_,_+.18+I,.07,K.wood,be.wood,5)}if(W)for(let w=0;w<=Math.round(g.w/3);w++)x.post(-g.w/2+.2+w*(g.w-.4)/Math.round(g.w/3),g.d/2-.2,_+.18,_+.18+I,.1,K.wood,be.wood,6);!g.rise&&(g.w>14||g.d>14)?x.hip(g.w,g.d,_+.18+I,Math.min(g.w,g.d)*.27,.75,K.tile,s()<.5?be.tile:be.tile2,be.wood):x.gable(g.w,g.d,_+.18+I,g.rise||Math.min(g.w,g.d)*.26,.7,K.tile,s()<.5?be.tile:be.tile2,be.wood,B),p(x,0,_+2.5,g.d/2+1,.8,8),g.w>12&&p(x,g.w/2-1,_+2.5,-g.d/2-1,.6,7)}H(g,!g.open)},thatch(x,g,_){let L=g.bamboo?.32:.16;if(x.box(0,_-1.2,0,g.w+(g.floor?5:.5),1.2+L,g.d+(g.floor?4:.5),g.floor?K.stone:K.stone,be.stone),g.bamboo){let R=g.stor||1,I=R>1?2.18:2.05,V=I*R,W=g.d>g.w,w=g.w-2.4,G=g.d-.6,O=g.bal||[1,-1];x.box(0,_+L,0,w,V,G,K.plaster,be.ochre,"tb");for(let N of[1,-1]){let Z=x.c,ee=x.s,J={w:G,d:w};N>0?(x.c=-ee,x.s=Z):(x.c=ee,x.s=-Z);for(let A=0;A<R;A++)m(x,J,0,_+L+A*I,I,O.includes(N)?1:0,2.9);if(O.includes(N)){if(R>1){x.box(0,_+L+I,w/2+.6,G,.14,1.25,K.wood,be.wood);for(let A=0;A<4;A++)x.bar([-G/2,_+L+I+.35+A*.22,w/2+1.18],[G/2,_+L+I+.35+A*.22,w/2+1.18],.035,K.bamboo,be.bamboo,4)}for(let A=0;A<=Math.round(G/2.6);A++)x.post(-G/2+A*G/Math.round(G/2.6),w/2+1.18,_+.1,_+L+V,.085,K.wood,be.wood,6)}x.c=Z,x.s=ee}x.hip(g.w-.6,g.d,_+L+V-.05,(g.ridge||9)-L-V,.9,K.thatch,be.thatch,be.wood),p(x,g.w/2+.4,_+2.6,0,.7,8),p(x,-g.w/2-.4,_+2.6,0,.7,8),H(g,!0);return}let F=Math.max(1,Math.round(g.w/4.2)),B=Math.max(1,Math.round(g.d/4.2));for(let R=0;R<=F;R++)for(let I=0;I<=B;I++)(R===0||I===0||R===F||I===B)&&x.post((R/F-.5)*(g.w-.6),(I/B-.5)*(g.d-.6),_+L,_+L+g.h+.3,.13,K.wood,be.wood,7,.1);if(x.hip(g.w,g.d,_+L+g.h,Math.min(g.w,g.d)*.52,1.1,K.thatch,g.id==="pozaazul"?be.straw:be.thatch,be.wood),g.w>9)for(let R=-2;R<=2;R++)for(let I=-1;I<=1;I++)Math.abs(R*3.6)<g.w/2-1&&Math.abs(I*3.2)<g.d/2-1&&!(g.amate&&R===0&&I===0)&&u(x,R*3.6,_+L,I*3.2);g.w<6&&x.box(0,_+L,0,g.w*.7,1.1,g.d*.5,K.wood,be.wood),g.w>9?(D(x,[-g.w/2,_+3.1,-g.d/2],[g.w/2,_+3.1,g.d/2],.3,20,.55),D(x,[-g.w/2,_+3.1,g.d/2],[g.w/2,_+3.1,-g.d/2],.3,20,.55)):p(x,0,_+2.7,0,.8,7)},palapa(x,g,_){let L=g.w/2,F=.22;x.disc(L+.6,_+F,K.stone,be.stone,24);for(let R=0;R<24;R++){let I=R/24*6.2832,V=(R+1)/24*6.2832,W=(w,G)=>[Math.cos(w)*(L+.6),G,Math.sin(w)*(L+.6)];x.poly([W(V,_-.8),W(I,_-.8),W(I,_+F),W(V,_+F)],K.stone,be.stone)}let B=Math.max(6,Math.round(L*1.6));for(let R=0;R<B;R++){let I=R/B*6.2832;x.post(Math.cos(I)*(L-.7),Math.sin(I)*(L-.7),_+F,_+F+g.h+.3,.12,K.wood,be.wood,7)}if(g.rooms){let R=L-1.6;for(let I=0;I<20;I++){let V=I/20*6.2832,W=(I+1)/20*6.2832,w=(G,O)=>[Math.cos(G)*R,O,Math.sin(G)*R];x.poly([w(W,_+F),w(V,_+F),w(V,_+F+2.5),w(W,_+F+2.5)],I%5===0?K.dark:K.plaster,I%5===0?[.04,.035,.03]:be.pink)}H(g,!0)}else if(L>6)for(let R=0;R<7;R++){let I=R/7*6.2832;u(x,Math.cos(I)*L*.52,_+F,Math.sin(I)*L*.52)}if(g.steps)for(let R=1;R<g.steps;R++){let I=L+.6+R*.42,V=_+F-R*.15,W=(w,G)=>[Math.cos(w)*I,G,Math.sin(w)*I];x.disc(I,V,K.stone,be.stone,24);for(let w=0;w<24;w++){let G=w/24*6.2832,O=(w+1)/24*6.2832;x.poly([W(O,V-.3),W(G,V-.3),W(G,V),W(O,V)],K.stone,be.stone)}}x.cone(L+.7,_+F+g.h-.15,g.tip||L*(L<5?1.35:.78),K.thatch,be.thatch,g.hex?6:26,0,0,0,6.2832,.22),p(x,0,_+2.6,0,1,L+3)},flat(x,g,_){x.box(0,_-.6,0,g.w,.6+g.h,g.d,K.plaster,g.priv?be.cream:be.white,"b"),x.box(0,_+g.h,0,g.w+.5,.22,g.d+.5,K.flat,g.id==="staff9"?[.15,.19,.16]:be.white2),g.counter&&f(x,g,_,3);for(let L=0;L<4;L++)g.counter&&L===1||m(x,g,L,_,2.7,L===0?1:0,4);H(g,!0),p(x,-g.w/2-.6,_+2.6,0,.8,8)},tent(x,g,_){for(let L of[-1,1]){let F=L*g.d/4,B=g.w/2+.6,R=g.d/4+.4,I=_+4.9,V=_+2.7,W=[-B,V,F+R],w=[B,V,F+R],G=[B,V,F-R],O=[-B,V,F-R],N=[0,I,F];for(let Z of[[W,w,N],[w,G,N],[G,O,N],[O,W,N]])x.poly(Z,K.canvas,be.white2),x.poly(Z.slice().reverse(),K.canvas,be.white2);for(let Z of[W,w,G,O])x.post(Z[0]*.97,Z[2],_,V,.05,K.metal,be.metal,5)}for(let L of[-1,1])x.box(L*(g.w/2-.6),_,0,.8,1.05,g.d*.8,K.wood,be.plank);for(let L of[-3,0,3])u(x,0,_,L);for(let L of[-4,-1.5,1.5,4])p(x,0,_+2.5,L,.9,7);for(let L of[-4,-2,0,2,4])for(let F of[-1.6,1.6])x.box(F,_+2.2,L,.26,.34,.26,K.lamp,[1,.55,.2])},bell(x,g,_){let L=g.w/2;x.box(1.6,_-.5,0,g.w+4.2,.74,g.d+1.4,K.wood,be.plank),_+=.24;let F=12;x.cone(L,_+.75,2.15,K.canvas,be.canvas,F,-1.2,0,0,6.2832,.34);for(let V=0;V<F;V++){let W=V/F*6.2832,w=(V+1)/F*6.2832,G=(O,N,Z)=>[-1.2+Math.cos(O)*Z,N,Math.sin(O)*Z];x.poly([G(w,_,L*.97),G(W,_,L*.97),G(W,_+.77,L),G(w,_+.77,L)],V===0||V===F-1?K.dark:K.canvas,V===0||V===F-1?[.1,.07,.04]:be.canvas)}let B=L+1.1;for(let V=0;V<7;V++){let W=-1.9+V*.54,w=(O,N)=>[B+Math.cos(O)*1.35,N,Math.sin(O)*1.6],G=[w(W+.54,_),w(W,_),w(W,_+1.95),w(W+.54,_+1.95)];x.poly(G,K.wood,be.pink),x.poly(G.slice().reverse(),K.wood,be.pink)}for(let V of[-1.4,1.4])for(let W of[-1.7,1.7])x.post(B+V,W,_,_+(V<0?2.35:2.85),.05,K.metal,be.dark,4);let R=[[B-1.8,_+2.3,2.1],[B+1.8,_+2.9,2.1],[B+1.8,_+2.9,-2.1],[B-1.8,_+2.3,-2.1]];x.poly(R,K.wood,be.wood),x.poly(R.slice().reverse(),K.wood,be.wood),p(x,-1.2,_+1.4,0,.75,6,.2);let I=x.p(-1.2,0,0);n.solids.push({x:I[0],z:I[2],w:5.4,d:5.4,r:g.r})},fan(x,g,_){let L=g.w/2,F=18,B=.16,R=[];for(let I=0;I<=F;I++){let V=-Math.PI/2+I/F*Math.PI;R.push(V)}for(let I=0;I<F;I++){let V=R[I],W=R[I+1];x.poly([[0,_+B,0],[Math.cos(W)*L,_+B,Math.sin(W)*L],[Math.cos(V)*L,_+B,Math.sin(V)*L]],K.stone,be.pale);let w=_+3.5,G=_+8.2,O=[0,G,0],N=[Math.cos(V)*(L+1.2),w,Math.sin(V)*(L+1.2)],Z=[Math.cos(W)*(L+1.2),w,Math.sin(W)*(L+1.2)];if(x.poly([O,Z,N],K.metal,fn(be.redm,I%2?1:.93)),x.poly([[0,G-.15,0],[N[0],N[1]-.15,N[2]],[Z[0],Z[1]-.15,Z[2]]],K.wood,be.dark),x.poly([[Z[0],w-.18,Z[2]],[N[0],w-.18,N[2]],N,Z],K.metal,fn(be.redm,.8)),I%2===0){let ee=(V+W)/2,J=Math.cos(ee)*(L-.8),A=Math.sin(ee)*(L-.8);x.post(J,A,_+B,_+3.3,.26,K.stone,be.pale,9),x.box(J,_+2.9,A,.86,.6,.86,K.stone,be.coping)}}{let I=L+.2,V=W=>[[-.12,_,I],[-.12,_,-I],[-.12,_+3.3,-I],[-.12,_+7.9,0],[-.12,_+3.3,I]];x.poly(V().reverse(),K.plaster,be.cream),x.poly(V().map(W=>[W[0]-.3,W[1],W[2]]),K.plaster,be.cream),x.box(-3.4,_,0,6.2,3.1,g.d*.55,K.plaster,be.cream),x.box(-3.4,_+3.1,0,6.8,.25,g.d*.58,K.flat,be.white2)}for(let I=0;I<14;I++){let V=-1.25+I%7*.42,W=L*(I<7?.42:.68);u(x,Math.cos(V)*W,_+B,Math.sin(V)*W)}for(let I of[-1,-.35,.35,1])p(x,Math.cos(I)*L*.6,_+3,Math.sin(I)*L*.6,1.1,10)},green(x,g,_){let F=g.w/2,B=[.3,.36,.3];for(let R=0;R<7;R++){let I=R/7*Math.PI,V=(R+1)/7*Math.PI,W=(G,O)=>[-Math.cos(G)*F,_+Math.sin(G)*g.h,O],w=[W(I,g.d/2),W(V,g.d/2),W(V,-g.d/2),W(I,-g.d/2)];x.poly(w,K.canvas,B),x.poly(w.slice().reverse(),K.canvas,B)}for(let R of[-F*.5,0,F*.5])for(let I=-g.d/2+1;I<g.d/2-1;I+=1.1)x.box(R,_,I,.9,.55,.8,K.wood,be.plank),x.box(R,_+.55,I,.7,.35,.6,K.canvas,[.1,.2,.05])},walk(x,g,_){let L=Math.round(g.w/3);for(let F=0;F<=L;F++)for(let B of[-1,1]){let R=-g.w/2+F*g.w/L,I=x.p(R,0,B*(g.d/2-.1));x.post(R,B*(g.d/2-.1),t(I[0],I[2]),_+g.h,.07,K.wood,be.wood,5)}x.gable(g.w,g.d,_+g.h,.7,.35,K.thatch,be.straw,be.wood);for(let F=0;F<L;F+=2)p(x,-g.w/2+(F+.5)*g.w/L,_+2.4,0,.6,5)},canopy(x,g,_){let L=[.84,.85,.83],F=_+3;for(let B=0;B<=5;B++)for(let R of[-1,1])x.post(R*(g.w/2-.2),-g.d/2+B*g.d/5,_,F,.06,K.metal,be.metal,5);for(let B=0;B<10;B++){let R=-g.d/2+B*g.d/10,I=R+g.d/10,V=[[-g.w/2,F,I],[0,F+.7,I],[0,F+.7,R],[-g.w/2,F,R]],W=[[0,F+.7,I],[g.w/2,F,I],[g.w/2,F,R],[0,F+.7,R]];for(let w of[V,W])x.poly(w,K.canvas,L),x.poly(w.slice().reverse(),K.canvas,L.map(G=>G*.72))}},solar(x,g,_){for(let L=0;L<=5;L++)for(let F of[-1,1])x.post(F*(g.w/2-.3),-g.d/2+L*g.d/5,_,_+3+F*.5,.07,K.metal,be.metal,5);for(let L=0;L<9;L++)for(let F=0;F<3;F++){let B=-g.w/2+F*g.w/3+.08,R=B+g.w/3-.16,I=-g.d/2+L*g.d/9+.08,V=I+g.d/9-.16,W=w=>_+3.05+w/g.w;x.poly([[B,W(B),V],[R,W(R),V],[R,W(R),I],[B,W(B),I]],K.glass,[.03,.05,.11])}},arch(x,g,_){for(let B of[-1,1])x.box(B*(g.w/2-.9),_,0,1.8,4.1,1.5,K.stone,be.rough);let L=12,F=g.w/2-1.8;for(let B=0;B<L;B++){let R=B/L*Math.PI,I=(B+1)/L*Math.PI,V=(W,w,G)=>[Math.cos(W)*(F+w),_+3.4+Math.sin(W)*(2+w*.8),G];for(let W of[.6,-.6]){let w=[V(R,0,W),V(R,1.1,W),V(I,1.1,W),V(I,0,W)];x.poly(W>0?w:w.reverse(),K.plaster,be.white)}x.poly([V(R,1.1,.6),V(R,1.1,-.6),V(I,1.1,-.6),V(I,1.1,.6)],K.tile,be.tile),x.poly([V(I,0,.6),V(I,0,-.6),V(R,0,-.6),V(R,0,.6)],K.plaster,be.white)}p(x,-g.w/2,_+4.6,0,1,9),p(x,g.w/2,_+4.6,0,1,9)},dome(x,g,_){let L=g.w/2,F=g.h+.35,B=[.4,.315,.295],R=26,I=9,V=(w,G)=>[Math.cos(w)*Math.cos(G)*L,_+Math.pow(Math.sin(G),.92)*F,Math.sin(w)*Math.cos(G)*L];for(let w=0;w<R;w++)for(let G=0;G<I;G++){let O=w/R*6.2832,N=(w+1)/R*6.2832,Z=G/I*1.5708,ee=(G+1)/I*1.5708,J=fn(B,.94+.12*s());x.poly(G===I-1?[V(N,Z),V(O,Z),[0,_+F,0]]:[V(N,Z),V(O,Z),V(O,ee),V(N,ee)],K.plaster,J)}x.disc(L+1.1,_+.03,K.stone,be.stone,26);let W=L+.05;x.box(0,_,L-.42,1.5,1.35,1,K.plaster,B);for(let w=0;w<8;w++){let G=w/8*Math.PI,O=(w+1)/8*Math.PI,N=(Z,ee,J)=>[Math.cos(Z)*ee,_+1.35+Math.sin(Z)*ee*.8,J];x.poly([N(G,.75,W+.03),N(O,.75,W+.03),N(O,.75,L-1.6),N(G,.75,L-1.6)].reverse(),K.plaster,fn(B,1.06)),x.poly([[0,_+1.35,W+.03],N(G,.75,W+.03),N(O,.75,W+.03)],K.plaster,fn(B,1.1)),x.poly([[0,_+1.35,W+.05],N(G,.52,W+.05),N(O,.52,W+.05)],K.wood,be.door)}x.poly([[-.52,_+.06,W+.05],[.52,_+.06,W+.05],[.52,_+1.36,W+.05],[-.52,_+1.36,W+.05]],K.wood,be.door);for(let w of[.3,.75,1.2])x.bar([-.55,_+w,W+.1],[.55,_+w,W+.1],.02,K.metal,be.white2,4);for(let w of[-.53,.53])x.bar([w,_+.05,W+.1],[w,_+1.45,W+.1],.02,K.metal,be.white2,4);H(g,!0),p(x,1.6,_+.5,W+.9,.6,5,.1)},lodge(x,g,_){let F=[.2,.205,.215];x.box(0,_-.9,0,g.w,.9+.14,g.d,K.stone,be.stone),x.box(0,_+.14,0,g.w-1,g.h,g.d-1,K.plaster,be.cream,"tb"),x.box(0,_+.14,0,g.w-.94,.5,g.d-.94,K.stone,be.stone,"tb");let B={w:g.w-1,d:g.d-1};for(let R=0;R<4;R++)m(x,B,R,_+.14,2.7,1,3.6);x.hip(g.w-1,g.d-1,_+.14+g.h,3.1,1.1,K.tile,F,be.wood),x.box(0,_+.14+g.h+2.55,0,1.9,.85,1.9,K.glass,[.42,.45,.44],"b"),x.hip(1.9,1.9,_+.14+g.h+3.4,.75,.35,K.tile,F,be.wood),p(x,0,_+2.5,g.d/2+.4,.7,7),H(g,!0)},house(x,g,_){let L=[be.white,be.cream,[.62,.42,.3],[.55,.62,.6],[.7,.52,.42]][Math.floor(s()*5)];x.box(0,_-1.5,0,g.w,1.5+g.h,g.d,K.plaster,L,"b");for(let F=0;F<4;F++)m(x,g,F,_,2.7,F===0?1:0,3.4);s()<.42?x.gable(g.w,g.d,_+g.h,1.3,.45,K.tile,be.tile,null,L):(x.box(0,_+g.h,0,g.w+.2,.35,g.d+.2,K.flat,be.grey,"t"),x.poly([[-g.w/2,_+g.h+.2,g.d/2],[g.w/2,_+g.h+.2,g.d/2],[g.w/2,_+g.h+.2,-g.d/2],[-g.w/2,_+g.h+.2,-g.d/2]],K.flat,be.grey),s()<.7&&x.post(g.w*.28,-g.d*.2,_+g.h+.2,_+g.h+1.7,.55,K.flat,[.05,.05,.055],9)),s()<.5&&p(x,0,_+2.6,g.d/2+.8,.55,8),H(g,!0)}};function p(x,g,_,L,F,B,R=.13){let I=x.p(g,_,L);x.box(g,_-.1,L,R,.18,R,K.lamp,[1,.72,.36]),o(I[0],I[1],I[2],F,B)}function H(x,g){g&&n.solids.push(x)}for(let x of e.B){let g=l(x)+.02;x.y=g;let _=r(x.x,x.z);_.at(x.x,0,x.z,x.r),v[x.k](_,x,g)}{let x=e.B.find(L=>L.id==="pozaazul"),g=r(x.x,x.z).at(x.x,0,x.z,0),_=[.33,.165,.085];g.bar([0,x.y-.3,0],[.3,x.y+3,.2],1.25,K.wood,_,12,.85),g.bar([.3,x.y+3,.2],[1.1,x.y+10.5,-.6],.85,K.wood,_,10,.4),g.bar([.4,x.y+4,.2],[-2.6,x.y+11,1.6],.5,K.wood,_,8,.22);for(let L=0;L<7;L++){let F=L*.9+.3;g.bar([Math.cos(F)*.7,x.y+.9,Math.sin(F)*.7],[Math.cos(F)*2.7,x.y+.05,Math.sin(F)*2.7],.42,K.wood,_,6,.1)}}let X=e.pools;n.poolMesh=[];for(let x of X){let g=x.p.length/2,_=[];for(let J=0;J<g;J++)_.push([x.p[J*2],x.p[J*2+1]]);let L=0;for(let J=0;J<g;J++){let A=_[J],z=_[(J+1)%g];L+=A[0]*z[1]-z[0]*A[1]}L<0&&_.reverse();let F=0,B=0;for(let J of _)F+=J[0]/g,B+=J[1]/g;let R=r(F,B).at(0,0,0,0),I=x.y+.06,V=I-.16,W=x.y-x.d;x.top=I,x.lv=V;let w=_.map((J,A)=>{let z=_[(A+g-1)%g],Y=_[(A+1)%g],j=Y[1]-z[1],re=-(Y[0]-z[0]),ne=Math.hypot(j,re)||1;return[J[0]+j/ne*.55,J[1]+re/ne*.55]});for(let J=0;J<g;J++){let A=(J+1)%g,z=_[J],Y=_[A],j=w[J],re=w[A];R.poly([[z[0],I,z[1]],[Y[0],I,Y[1]],[re[0],I,re[1]],[j[0],I,j[1]]].reverse(),K.stone,be.coping),R.poly([[j[0],I-.4,j[1]],[j[0],I,j[1]],[re[0],I,re[1]],[re[0],I-.4,re[1]]],K.stone,be.coping),R.poly([[z[0],W,z[1]],[Y[0],W,Y[1]],[Y[0],I,Y[1]],[z[0],I,z[1]]],K.pool,[.55,.8,.82])}let G=fa.triangulateShape(_.map(J=>new ht(J[0],J[1])),[]);for(let J of G){let A=J.map(Y=>[_[Y][0],W,_[Y][1]]),z=(A[1][0]-A[0][0])*(A[2][2]-A[0][2])-(A[1][2]-A[0][2])*(A[2][0]-A[0][0]);R.poly(z<0?A:A.reverse(),K.pool,[.62,.86,.88])}for(let J of x.isl){R.at(J[0],0,J[1],0),R.cone(.01,0,0,K.pool,[.6,.8,.8],3);let A=22;for(let z=0;z<A;z++){let Y=z/A*6.2832,j=(z+1)/A*6.2832,re=(ne,ae,pe)=>[Math.cos(ne)*ae,pe,Math.sin(ne)*ae];R.poly([re(j,J[2],W),re(Y,J[2],W),re(Y,J[2],V+.24),re(j,J[2],V+.24)],K.pool,[.7,.82,.8]),R.poly([re(Y,J[2],V+.24),re(Y,J[2]-.5,V+.24),re(j,J[2]-.5,V+.24),re(j,J[2],V+.24)],K.stone,be.coping)}R.disc(J[2]-.5,V+.1,J[2]>3?K.pool:K.stone,J[2]>3?[.6,.85,.88]:be.coping,22),J[2]<=3&&b(R,0,V+.1,0,1.7),R.at(0,0,0,0)}let O=new St,N=[],Z=[];_.forEach(J=>N.push(J[0],V,J[1]));for(let J of G)Z.push(...J);O.setAttribute("position",new Mt(N,3)),O.setAttribute("fl",new Mt(_.flatMap(()=>[0,0,9]),3)),O.setIndex(Z),O.computeBoundingSphere();let ee=new vt(O,n.poolMat);if(ee.renderOrder=20,ee.name="water",n.scene.add(ee),o(F,V-.4,B,.8,9),!x.id.startsWith("isabel")&&x.id!=="chica"){let J=0,A=x.id==="hotel"?2.2:2.6,z=1.2;for(let Y=0;Y<g;Y++){let j=_[Y],re=_[(Y+1)%g],ne=Math.hypot(re[0]-j[0],re[1]-j[1]);for(;z<J+ne;){let ae=(z-J)/ne,pe=j[0]+(re[0]-j[0])*ae,he=j[1]+(re[1]-j[1])*ae,_e=(re[1]-j[1])/ne,ve=-(re[0]-j[0])/ne,ie=pe+_e*2.3,Ee=he+ve*2.3,Ue=Math.round(z/A);if(s()<.82){let q=(s()-.5)*.14;n.pathGap(ie,Ee)>2.2&&(c(R,ie,t(ie,Ee)+.03,Ee,Math.atan2(_e,-ve)+Math.PI+q),Ue%3===0&&n.pathGap(ie+_e*1.1,Ee+ve*1.1)>1&&!e.B.some(S=>Math.abs(S.x-ie-_e*1.1)<S.w/2+2.6&&Math.abs(S.z-Ee-ve*1.1)<S.d/2+2.6)&&b(R,ie+_e*1.1,t(ie+_e,Ee+ve),Ee+ve*1.1,1.5))}z+=A}J+=ne}}}{let x=e.L.find(O=>O.id==="puente1").p,g=x[0],_=x[2],L=Math.hypot(_[0]-g[0],_[1]-g[1]),F=Math.atan2(_[1]-g[1],_[0]-g[0])*180/Math.PI,B=(g[0]+_[0])/2,R=(g[1]+_[1])/2,I=r(B,R).at(B,0,R,F),V=t(g[0],g[1])+.55,W=t(_[0],_[1])+.55,w=O=>{let N=O/L+.5;return V+(W-V)*N-.42*4*N*(1-N)},G=O=>{let N=O/L+.5;return V+(W-V)*N+2.6-1.75*4*N*(1-N)};for(let O=-L/2;O<L/2-.05;O+=.24)I.box(O+.12,w(O+.12)-.05,0,.21,.05,1.9,K.wood,fn(be.plank,.85+s()*.3));for(let O of[-1,1]){let N=null,Z=null;for(let ee=0;ee<=26;ee++){let J=-L/2+L*ee/26,A=[J,G(J),O*1.06],z=[J,w(J)+1.05,O*1.02];if(N&&(I.bar(N,A,.028,K.rope,[.1,.09,.08],5),I.bar(Z,z,.018,K.rope,[.34,.28,.18],4),I.rail([N[0],w(N[0]),O*1.02],[J,w(J),O*1.02],1.05),I.bar([N[0],w(N[0]),O*.98],[A[0],w(A[0]),O*.98],.03,K.rope,[.1,.09,.08],4)),I.bar([J,w(J),O*.98],A,.01,K.rope,[.34,.28,.18],3),ee<26)for(let Y=0;Y<3;Y++){let j=J+L/26*(Y+.5)/1.5;Y<2&&j<L/2&&I.box(j,w(j)+.55+.35*((ee+Y)%2),O*1.04,.016,.03,.016,K.lamp,[1,.72,.36])}N=A,Z=z}}{let O=(N,Z,ee,J,A,z,Y,j,re)=>{let ae=he=>{let _e=Math.cos(he),ve=Math.sin(he),ie=J-(ee-1.6),Ee=Math.min(z/Math.max(1e-6,Math.abs(_e)),(ve>0?Y-J:ie)/Math.max(1e-6,Math.abs(ve)));return[J+ve*Ee,_e*Ee]},pe=he=>{let _e=Math.cos(he),ve=Math.sin(he);if(j||ve>=0)return[J+ve*A,_e*A];let ie=Math.min(A/Math.max(1e-6,Math.abs(_e)),(J-ee+.05)/Math.max(1e-6,Math.abs(ve)));return[J+ve*ie,_e*ie]};for(let he=0;he<32;he++){let _e=he/32*6.2832,ve=(he+1)/32*6.2832,ie=pe(_e),Ee=pe(ve),Ue=ae(_e),q=ae(ve),S=ce=>[[ce,ie[0],ie[1]],[ce,Ue[0],Ue[1]],[ce,q[0],q[1]],[ce,Ee[0],Ee[1]]];if(I.poly(S(N),K.stone,re),I.poly(S(Z).reverse(),K.stone,re),I.poly([[N,ie[0],ie[1]],[N,Ee[0],Ee[1]],[Z,Ee[0],Ee[1]],[Z,ie[0],ie[1]]],K.stone,fn(re,.92)),I.poly([[N,Ue[0],Ue[1]],[Z,Ue[0],Ue[1]],[Z,q[0],q[1]],[N,q[0],q[1]]],K.stone,be.coping),j)for(let ce of[N-.05,Z+.05]){let me=[[ce,ie[0],ie[1]],[ce,J+(ie[0]-J)*1.13,ie[1]*1.13],[ce,J+(Ee[0]-J)*1.13,Ee[1]*1.13],[ce,Ee[0],Ee[1]]];I.poly(ce<N?me:me.reverse(),K.plaster,[.5,.4,.3])}}};O(-L/2-1.05,-L/2-.35,V,V+1.25,1.72,2.75,V+3.75,1,be.rough),O(L/2+.35,L/2+1.05,W,W+1.35,.86,1.75,W+3.35,0,[.5,.33,.23]);for(let N of[L/2+.33,L/2+1.07])for(let Z=0;Z<9;Z++){let ee=Z/9*6.2832,J=N<L/2+.5?-1:1,A=(Y,j)=>[N+J*.03,W+2.75+Math.sin(Y)*j,Math.cos(Y)*j],z=[A(ee-.24,.1),A(ee,.36),A(ee+.24,.1)];I.poly(J<0?z:z.reverse(),K.plaster,[.72,.56,.36])}for(let[N,Z]of[[-1,V],[1,W]])for(let ee=0;ee<3;ee++)I.box(N*(L/2+1.05+.19+ee*.38),Z-1.6,0,.4,1.6-.02-ee*.18,1.72+(N<0?1.2:.5),K.stone,be.coping);o(...I.p(-L/2-1.8,V+1.6,0),.7,6),o(...I.p(L/2+1.7,W+1.6,0),.7,6)}for(let O of[-1,1]){let N=null;for(let Z=0;Z<=40;Z++){let ee=-L/2+L*Z/40,J=[ee,w(ee)+.035,O*.89];N&&I.bar(N,J,.016,K.lamp,[1,.78,.42],4),N=J;let A=2+(Z*7+(O>0?3:0))%4;for(let z=0;z<A;z++)I.box(ee+(z%2?.015:-.015),G(ee)-.14-z*.12,O*1.06,.013,.032,.013,K.lamp,[1,.76,.42]);Z%5===2&&o(...I.p(ee,w(ee)+.25,O*.89),.3,4.5)}}n.decks.push({x:B,z:R,r:F,w:L+1.4,d:2.1,Y:w})}for(let[x,g,_]of[["puente2",2,3],["puente3",1,2]]){let L=e.L.find(Z=>Z.id===x).p,F=L[g],B=L[_],R=Math.hypot(B[0]-F[0],B[1]-F[1])+1.5,I=Math.atan2(B[1]-F[1],B[0]-F[0])*180/Math.PI,V=(F[0]+B[0])/2,W=(F[1]+B[1])/2,w=r(V,W).at(V,0,W,I),G=x==="puente2"?2:1.5,O=Math.max(t(F[0],F[1]),t(B[0],B[1]))+.35,N=Z=>O+.55*(1-4*Z*Z/R/R);for(let Z=-R/2;Z<R/2-.05;Z+=.3)w.box(Z+.15,N(Z+.15)-.07,0,.27,.07,G,K.wood,fn(be.plank,.85+s()*.3));for(let Z of[-1,1]){w.box(0,O-.12,Z*(G/2-.15),R,.28,.16,K.wood,be.dark);let ee=null;for(let J=0;J<=8;J++){let A=-R/2+R*J/8,z=[A,N(A)+1,Z*G/2];w.post(A,Z*G/2,N(A)-.1,N(A)+1,.05,K.wood,be.wood,5),ee&&(w.bar(ee,z,.045,K.wood,be.wood,5),w.bar([ee[0],ee[1]-.45,ee[2]],[z[0],z[1]-.45,z[2]],.03,K.wood,be.wood,4)),ee=z}}p(w,-R/2,O+1.2,G/2,.7,6),p(w,R/2,O+1.2,-G/2,.7,6),n.decks.push({x:V,z:W,r:I,w:R,d:G,Y:N})}{let x=e.L.find(G=>G.id==="p_lago").p,g=x[1],_=x[2],L=Math.hypot(_[0]-g[0],_[1]-g[1]),F=Math.atan2(_[1]-g[1],_[0]-g[0])*180/Math.PI,B=(g[0]+_[0])/2,R=(g[1]+_[1])/2,I=r(B,R).at(B,0,R,F),V=Math.max(t(g[0],g[1]),t(_[0],_[1]))+.05,W=G=>V+.55*(1-4*G*G/L/L),w=18;for(let G=0;G<w;G++){let O=-L/2+L*G/w,N=O+L/w,Z=(ee,J,A)=>[ee,J,A];I.poly([Z(O,W(O),1.05),Z(N,W(N),1.05),Z(N,W(N),-1.05),Z(O,W(O),-1.05)],K.stone,be.coping);for(let ee of[-1,1]){let J=[Z(O,V-1.1,ee*1.05),Z(N,V-1.1,ee*1.05),Z(N,W(N),ee*1.05),Z(O,W(O),ee*1.05)];I.poly(ee>0?J:J.reverse(),K.stone,be.stone)}}for(let G of[-1,1]){let O=null;for(let N=0;N<=6;N++){let Z=-L/2+L*N/6,ee=[Z,W(Z)+.72,G*.98];I.post(Z,G*.98,W(Z)-.1,W(Z)+.78,.085,K.wood,be.wood,6),O&&I.bar(O,ee,.075,K.wood,be.wood,6),O=ee}}n.decks.push({x:B,z:R,r:F,w:L,d:2.1,Y:W})}{let _=r(-26,45.5).at(-26,0,45.5,15),L=n.lvAt(-26,45.5);if(L>-20){let F=(R,I,V,W,w)=>{let O=[];for(let N=0;N<7;N++){let Z=N/7*6.2832,ee=V*(.8+s()*.4);O.push([Math.cos(Z)*ee,Math.sin(Z)*ee])}for(let N=0;N<7;N++){let Z=O[N],ee=O[(N+1)%7],J=.62;_.poly([[R+ee[0],L-1,I+ee[1]],[R+Z[0],L-1,I+Z[1]],[R+Z[0]*J,L+W,I+Z[1]*J],[R+ee[0]*J,L+W,I+ee[1]*J]],K.stone,fn(w,.85+s()*.25)),_.poly([[R,L+W+.08,I],[R+ee[0]*J,L+W,I+ee[1]*J],[R+Z[0]*J,L+W,I+Z[1]*J]],K.stone,w)}},B=[.4,.35,.29];for(let[R,I,V,W]of[[0,0,.95,1.9],[.75,.35,.8,1.35],[-.8,.2,.85,1.15],[.2,1.05,.85,.8],[-.35,-.85,.9,1],[1.5,-.45,.75,.65],[-1.7,-.3,.7,.55],[1.1,1.35,.65,.42],[-1.15,1.2,.7,.38],[.9,-1.35,.7,.45],[-1.3,-1.4,.6,.3],[2.2,.5,.55,.22]])F(R,I,V,W,fn(B,.8+s()*.45));_.ghost=!0;for(let R=0;R<7;R++){let I=-.5+R*.17,V=[.62,.72,.74];_.poly([[I,L+1.85,.95],[I+.15,L+1.85,.95],[I+.19,L+.02,2+s()*.3],[I-.03,L+.02,2+s()*.3]],K.canvas,V)}_.ghost=!1,o(..._.p(0,L+1.2,2.4),.6,6)}}{let _=r(-34.2,82.5).at(-34.2,0,82.5,8),L=t(-34.2,82.5),F=[.56,.49,.39],B=L+2.15;for(let[V,W,w,G]of[[.7,.9,4.9,.34],[1.1,-.9,4.1,.3],[-.5,1.35,3.6,.26],[.2,-1.5,4.5,.28]])_.bar([V,L-1,W],[V+.15,L+w,W+.1],G,K.plaster,F,9,G*.72),_.bar([V+.08,L+w*.72,W],[V+.75,L+w*.98,W+(W>0?.7:-.7)],G*.5,K.plaster,F,7,G*.36);_.box(.4,L-.6,0,2.1,.6+2.15,1.9,K.plaster,F);for(let V=0;V<8;V++)_.box(1.75+V*.3,L-.4,0,.32,.4+2-V*.3,1.1,K.plaster,fn(F,.92));let R=Math.max(n.lvAt(-34.2-5.5,82.5),L-.6),I=[.05,.3,.62];for(let V of[-.48,.48]){let W=null;for(let w=0;w<=10;w++){let G=w/10,O=-.6-G*4.6,N=B+.05+(R+.12-B)*(1-Math.pow(1-G,1.5))+.1*Math.sin(G*9);if(W){let Z=(J,A,z)=>[J[0],J[1]+z,V+A],ee=[O,N];_.poly([Z(ee,-.34,0),Z(ee,.34,0),Z(W,.34,0),Z(W,-.34,0)],K.flat,I);for(let J of[-1,1]){let A=[Z(W,J*.34,0),Z(ee,J*.34,0),Z(ee,J*.42,.26),Z(W,J*.42,.26)];_.poly(A,K.flat,I),_.poly(A.slice().reverse(),K.flat,fn(I,.8))}_.poly([Z(W,-.34,-.03),Z(W,.34,-.03),Z(ee,.34,-.03),Z(ee,-.34,-.03)],K.flat,fn(I,.7))}W=[O,N]}}n.solids.push({x:-34.2+.3,z:82.5,w:2.6,d:2.4,r:8})}{let x=(L,F,B=.45,R=be.stone)=>{let I=Math.max(...L.map(V=>t(V[0],V[1])));for(let V=0;V<L.length-1;V++){let W=L[V],w=L[V+1],G=Math.hypot(w[0]-W[0],w[1]-W[1]),O=(W[0]+w[0])/2,N=(W[1]+w[1])/2,Z=r(O,N).at(O,0,N,Math.atan2(w[1]-W[1],w[0]-W[0])*180/Math.PI),ee=I;Z.box(0,ee-2.6,0,G+B*.8,2.6+F,B,K.stone,R)}};x([[14,-20.5],[20,-22.3],[26.4,-21.4],[33,-18],[40,-14.4],[46,-10.4]],.42),x([[46,-10.4],[52,-9],[56,-8.4],[60.6,-14],[60.8,-24]],.34),x([[42.5,-93],[41,-82],[39.5,-75],[43,-67],[51.5,-54]],.12,.6,be.coping);let g=r(59,-48).at(59,0,-48,6),_=t(60,-48)+.35;for(let L=-5.5;L<5.5;L+=.3)g.box(L+.15,_-.08,0,.27,.08,13,K.wood,fn(be.plank,.85+s()*.3));for(let L of[-5,0,5])for(let F of[-6,0,6])g.post(L,F,_-3.4,_-.05,.11,K.wood,be.dark,6);for(let[L,F,B]of[[-6.4,-5.4,-1.8],[-6.4,1.8,5.4],[6.4,-5.4,3.6]]){g.bar([F,_+.95,L],[B,_+.95,L],.045,K.wood,be.wood,5);for(let R=F;R<=B+.01;R+=1.8)g.post(R,L,_,_+.95,.045,K.wood,be.wood,5)}for(let L of[-4,0,4])for(let F of[-1.5,2.5]){let B=g.p(F,0,L);n.pathGap(B[0],B[2])>1.9&&c(g,F,_,L,Math.PI/2)}p(g,-5.2,_+1,-6.2,.7,7),p(g,-5.2,_+1,6.2,.7,7),n.decks.push({x:59,z:-48,r:6,w:11,d:13,Y:()=>_})}for(let[x,g,_]of[[47.4,-56.8,324],[-28.6,9,40],[30.8,-130.2,298],[-108.5,172.2,334],[-57.6,-203.9,204]]){let L=r(x,g).at(x,0,g,_),F=t(x,g)+.25;for(let B=0;B<6;B++)L.box(-1+B*-.38,F-.22*B-.5,0,.4,.5,1.6,K.stone,be.coping);for(let B of[-.8,.8])L.bar([-.6,F+.9,B],[-2.6,F-.35,B],.025,K.metal,be.white2,5)}{let _=r(10.5,-218.5).at(10.5,0,-218.5,33),L=t(10.5,-218.5);for(let F of[-1,1]){_.box(F*3.1,L-.5,0,.6,3,.6,K.stone,be.stone),_.box(F*3.1,L+2.5,0,.75,.14,.75,K.stone,be.coping);for(let B of[.15,1.05,2])_.bar([F*2.8,L+B,0],[F*.04,L+B,0],.03,K.metal,[.06,.07,.07],4);for(let B=0;B<=11;B++)_.bar([F*(.06+B*.249),L+.15,0],[F*(.06+B*.249),L+2,0],.016,K.metal,[.06,.07,.07],4)}n.solids.push({x:10.5,z:-218.5,w:6.8,d:.5,r:33})}{let x=Da.luz[0],g=[],_=(I,V)=>{for(let W of e.B)if(Math.hypot(W.x-I,W.z-V)<Math.hypot(W.w,W.d)/2+2)return!0;for(let W of e.L)for(let w=0;w<W.p.length-1;w++){let G=W.p[w],O=W.p[w+1],N=O[0]-G[0],Z=O[1]-G[1],ee=Math.max(0,Math.min(1,((I-G[0])*N+(V-G[1])*Z)/(N*N+Z*Z||1)));if(Math.hypot(G[0]+N*ee-I,G[1]+Z*ee-V)<W.w/2+1)return!0}return n.lvAt(I,V)>t(I,V)-.3||I>-206&&I<-150&&V>-130&&V<-66},L=0,F=0;for(let I=0;I<x.length-1;I++){let V=x[I],W=x[I+1],w=Math.hypot(W[0]-V[0],W[1]-V[1]);for(;L<F+w;){let G=(L-F)/w,O=V[0]+(W[0]-V[0])*G,N=V[1]+(W[1]-V[1])*G,Z=0;for(let ee=0;ee<26&&!Z;ee++){let J=(ee%2?1:-1)*Math.ceil(ee/2)*1.6,A=O-(W[1]-V[1])/w*0+(W[0]-V[0])/w*J,z=N+(W[1]-V[1])/w*J;Math.abs(A)<545&&Math.abs(z)<625&&!_(A,z)&&(Z=1,g.push([A,z,Math.atan2(W[1]-V[1],W[0]-V[0])]))}L+=62}F+=w}let B=[-1.1,0,1.1],R=null;for(let[I,V,W]of g){let w=r(I,V).at(I,0,V,W*180/Math.PI),G=t(I,V),O=G+11.2;w.post(0,0,G-.3,O+.25,.15,K.stone,[.46,.45,.42],8,.1);for(let Z of[O,O-1.15]){w.box(0,Z-.06,0,.1,.12,2.5,K.metal,[.34,.35,.35]);for(let ee of B)w.post(0,ee,Z+.06,Z+.24,.05,K.plaster,[.3,.16,.11],6)}let N=B.map(Z=>w.p(0,O+.24,Z));if(R)for(let Z=0;Z<3;Z++){let ee=R[Z],J=N[Z],A=r((ee[0]+J[0])/2,(ee[2]+J[2])/2).at(0,0,0,0),z=ee;for(let Y=1;Y<=8;Y++){let j=Y/8,re=[ee[0]+(J[0]-ee[0])*j,ee[1]+(J[1]-ee[1])*j-1.1*4*j*(1-j),ee[2]+(J[2]-ee[2])*j];A.bar(z,re,.014,K.rope,[.07,.07,.07],3),z=re}}R=N,n.solids.push({x:I,z:V,w:.5,d:.5,r:0})}n.poles=g}{let x=r(-58,334).at(-58,0,334,0),g=-1e9;for(let _=0;_<24;_++)for(let L of[0,6,11])g=Math.max(g,t(-58+Math.cos(_*.2618)*L,334+Math.sin(_*.2618)*L));g+=.05,x.disc(11,g,K.plaster,[.52,.44,.31],40);for(let _=0;_<40;_++){let L=_/40*6.2832,F=(_+1)/40*6.2832,B=(R,I)=>[Math.cos(R)*11,I,Math.sin(R)*11];x.poly([B(F,g-1),B(L,g-1),B(L,g),B(F,g)],K.stone,be.stone)}n.decks.push({x:-58,z:334,r:0,w:15.5,d:15.5,Y:()=>g})}{let x=e.pitch,g=[(x[0][0]+x[3][0])/2,(x[0][1]+x[3][1])/2],_=[(x[1][0]+x[2][0])/2,(x[1][1]+x[2][1])/2],L=Math.atan2(_[1]-g[1],_[0]-g[0])*180/Math.PI,F=Math.hypot(_[0]-g[0],_[1]-g[1]),B=Math.hypot(x[3][0]-x[0][0],x[3][1]-x[0][1]),R=(g[0]+_[0])/2,I=(g[1]+_[1])/2,V=r(R,I).at(R,0,I,L),W=t(R,I)+.05,w=(z,Y,j,re)=>V.poly([[z-j/2,W,Y+re/2],[z+j/2,W,Y+re/2],[z+j/2,W,Y-re/2],[z-j/2,W,Y-re/2]],K.flat,[.75,.77,.72]),G=F>=B?F:B,O=F>=B,N=(O?F:B)/2-1.5,Z=(O?B:F)/2-1.5;!O&&V.at(R,0,I,L+90),w(0,Z,N*2,.12),w(0,-Z,N*2,.12),w(N,0,.12,Z*2),w(-N,0,.12,Z*2),w(0,0,.12,Z*2);for(let z of[-1,1]){for(let Y of[-2.8,2.8])V.post(z*N,Y,W,W+2.3,.06,K.metal,be.white2,6);V.bar([z*N,W+2.3,-2.8],[z*N,W+2.3,2.8],.06,K.metal,be.white2,6);for(let Y=0;Y<9;Y++){let j=-2.8+Y*.7;V.bar([z*N,W+2.3,j],[z*(N+1.4),W,j],.012,K.rope,be.white2,3)}}let J=r(-88,180).at(-88,0,180,8),A=t(-88,180)+.06;for(let z of[-1,1])J.post(z*8.6,0,A,A+3.3,.09,K.metal,be.metal,6),J.box(z*8.1,A+2.8,0,.06,1.05,1.7,K.flat,be.white2),J.bar([z*7.9,A+3,-.23],[z*7.9,A+3,.23],.02,K.metal,be.redm,4);for(let[z,Y,j,re]of[[0,4.6,17,.07],[0,-4.6,17,.07],[8.5,0,.07,9.2],[-8.5,0,.07,9.2],[0,0,.07,9.2]])J.poly([[z-j/2,A,Y+re/2],[z+j/2,A,Y+re/2],[z+j/2,A,Y-re/2],[z-j/2,A,Y-re/2]],K.flat,[.75,.77,.72])}{let x=[[.75,.75,.74],[.12,.12,.13],[.4,.42,.44],[.45,.05,.04],[.06,.12,.28],[.62,.6,.55],[.8,.8,.8]],g=(_,L,F)=>{let B=r(_,L).at(_,0,L,F),R=t(_,L)+.04,I=x[Math.floor(s()*7)],V=s()<.35?.25:0;for(let G of[-2,-1,0,1,2]){let O=B.p(0,0,G);if(n.pathGap(O[0],O[2])<2.1)return}B.box(0,R+.28,0,1.78,.55+V*.4,4.2+V,K.metal,I);let W=[[-.8,R+.83+V*.4,1.15],[.8,R+.83+V*.4,1.15],[.8,R+.83+V*.4,-1.75-V*.3],[-.8,R+.83+V*.4,-1.75-V*.3]],w=[[-.66,R+1.42+V,.45],[.66,R+1.42+V,.45],[.66,R+1.42+V,-1.35-V],[-.66,R+1.42+V,-1.35-V]];for(let G=0;G<4;G++){let O=(G+1)%4;B.poly([W[G],W[O],w[O],w[G]],K.glass,[.03,.04,.05])}B.poly(w,K.metal,I);for(let G of[-.82,.82])for(let O of[-1.35,1.3]){B.bar([G-.11,R+.31,O],[G+.11,R+.31,O],.32,K.dark,[.03,.03,.03],10);let N=Math.sign(G),Z=10,ee=[];for(let J=0;J<Z;J++){let A=J/Z*6.2832*-N;ee.push([G+.11*N,R+.31+Math.sin(A)*.32,O+Math.cos(A)*.32])}B.poly(ee,K.dark,[.1,.1,.1])}};for(let[_,L,F]of[[-121,-206,-154],[-104,-206,-154],[-98,-206,-154],[-86,-204,-153],[-80,-204,-153],[-69,-200,-160]])for(let B=L;B<=F;B+=2.7){let R=r(B,_).at(B,0,_,-3),I=t(B,_)+.045;R.poly([[-.06,I,2.4],[.06,I,2.4],[.06,I,-2.4],[-.06,I,-2.4]],K.flat,[.72,.71,.66]),s()<(_<-90?.42:.2)&&B<F-1&&g(B+1.35,_,-3+(s()<.5?180:0))}for(let _=76;_<166;_+=2.8)s()<.42&&g(108.4+(_-76)*.05,_,90+(s()<.5?180:0));for(let[_,L,F]of[[146,60,20],[176,140,-15],[150,28,25],[205,240,-20]])g(_,L,F)}for(let x of e.L){if(x.c!=="stone"&&x.id!=="servicio"&&x.id!=="camp1"&&x.id!=="camp2"&&x.id!=="acceso")continue;let g=5,_=0;for(let L=0;L<x.p.length-1;L++){let F=x.p[L],B=x.p[L+1],R=Math.hypot(B[0]-F[0],B[1]-F[1]);for(;g<_+R;){let I=(g-_)/R,V=Math.round(g/15)%2?1:-1,W=-(B[1]-F[1])/R*V,w=(B[0]-F[0])/R*V,G=F[0]+(B[0]-F[0])*I+W*(x.w/2+.45),O=F[1]+(B[1]-F[1])*I+w*(x.w/2+.45);if(n.lvAt(G,O)<t(G,O)-.05){let N=r(G,O).at(G,0,O,0),Z=t(G,O);n.posts.push([G,O]),N.post(0,0,Z,Z+2.35,.045,K.metal,[.05,.05,.05],5),N.box(0,Z+2.35,0,.22,.26,.22,K.lamp,[1,.72,.36]),N.box(0,Z+2.61,0,.32,.06,.32,K.metal,[.05,.05,.05]),o(G,Z+2.4,O,.85,8)}g+=15}_+=R}}let T=(x,g,_)=>{let L=!1;for(let F=0,B=x.length-1;F<x.length;B=F++)x[F][1]>_!=x[B][1]>_&&g<(x[B][0]-x[F][0])*(_-x[F][1])/(x[B][1]-x[F][1])+x[F][0]&&(L=!L);return L},E=(x,g,_)=>{for(let L of e.B)if(Math.hypot(L.x-x,L.z-g)<Math.hypot(L.w,L.d)/2+_)return!1;for(let L of e.pools)for(let F=0;F<L.p.length;F+=2)if(Math.hypot(L.p[F]-x,L.p[F+1]-g)<_+2.5)return!1;for(let L of e.L)for(let F=0;F<L.p.length-1;F++){let B=L.p[F],R=L.p[F+1],I=R[0]-B[0],V=R[1]-B[1],W=Math.max(0,Math.min(1,((x-B[0])*I+(g-B[1])*V)/(I*I+V*V||1)));if(Math.hypot(B[0]+I*W-x,B[1]+V*W-g)<L.w/2+_)return!1}return n.treeFree(x,g,_)&&n.lvAt(x,g)<t(x,g)-.1},C=e.G[1],y=0,d=[[.7,.2,.05],[.1,.28,.45],[.12,.36,.2],[.72,.5,.08],[.4,.42,.42],[.55,.1,.1]];for(let x=0;x<900&&y<26;x++){let g=50+s()*62,_=226+s()*104;if(!T(C,g,_)||!E(g,_,2.2))continue;let L=r(g,_).at(g,0,_,s()*360),F=t(g,_),B=d[Math.floor(s()*6)],R=1.25+s()*.7;L.cone(R,F,1.25+R*.2,K.canvas,B,8,0,0,0,6.2832,-.75),y++,n.extra.push([g,_,R+1])}let M=0;for(let x of[e.G[0],e.G[1],e.G[5],e.G[8]])for(let g=0;g<60;g++){let _=x.map(V=>V[0]),L=x.map(V=>V[1]),F=Math.min(..._)+s()*(Math.max(..._)-Math.min(..._)),B=Math.min(...L)+s()*(Math.max(...L)-Math.min(...L));if(x===e.G[5]||M>46||!T(x,F,B)||!E(F,B,1.8)||n.extra.some(V=>Math.hypot(V[0]-F,V[1]-B)<V[2]+2.5))continue;let R=r(F,B).at(F,0,B,s()*180),I=t(F,B);R.box(0,I+.7,0,1.8,.06,.75,K.wood,be.plank);for(let V of[-1,1])R.box(0,I+.42,V*.72,1.8,.05,.28,K.wood,be.plank),R.box(V*.7,I,0,.09,.7,.6,K.wood,be.wood);n.extra.push([F,B,1.6]),M++}for(let[x,g]of[[63,-26],[64,-18],[71.5,-22],[72,-8],[70,-1],[62,-3],[58,3],[53,2],[73,-15]]){if(n.lvAt(x,g)>t(x,g)-.1||n.poolAt(x,g)||!n.treeFree(x,g,1))continue;let _=r(x,g).at(x,0,g,s()*90);u(_,0,t(x,g)+.02,0,!0)}D(r(66,-8).at(0,0,0,0),[56,t(56,-8)+3.6,-8],[83,t(83,-14)+3.4,-14],.7,30,.6),D(r(66,-8).at(0,0,0,0),[62,t(62,8)+3.6,8],[83,t(83,0)+3.4,0],.6,24,.6);for(let[x,g,_,L,F]of[[-58,-93,-29,-49,1500],[-54,264,-38,300,300],[-42,29,-14,62,130]]){let B=0;for(let R=0;R<F*3&&B<F;R++){let I=x+s()*(_-x),V=g+s()*(L-g),W=n.lvAt(I,V);if(W<-20||W-t(I,V)<.12||Math.sin(I*.35+1)*Math.cos(V*.31)+s()*.9<.12)continue;B++;let w=.13+s()*.21,G=s()*6.28,O=W+.012+s()*.012,N=r(I,V).at(I,0,V,0),Z=[.05+s()*.07,.17+s()*.12,.035+s()*.03];N.ghost=!0;let ee=[];for(let J=0;J<=7;J++){let A=G+J/7*5.7;ee.push([Math.cos(A)*w,O,Math.sin(A)*w])}for(let J=0;J<7;J++)N.poly([[0,O,0],ee[J+1],ee[J]],K.flat,Z);if(B%16===0){let J=.1+s()*.05;for(let A=0;A<6;A++){let z=A/6*6.28;N.poly([[Math.cos(z)*.02,O+.06,Math.sin(z)*.02],[Math.cos(z+.45)*J,O+.17,Math.sin(z+.45)*J],[Math.cos(z)*J*1.35,O+.23,Math.sin(z)*J*1.35],[Math.cos(z-.45)*J,O+.17,Math.sin(z-.45)*J]],K.canvas,[.36,.16,.62])}}N.ghost=!1}}let P=Lt+"in vec3 nrm,col;in vec2 suv;in float mt;out vec3 vW,vN,vC;out vec2 vU;flat out int vM;void main(){vW=position;vN=nrm;vC=col;vU=suv;vM=int(mt+.5);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",k=Lt+dn+`uniform sampler2D tStraw,tRok;in vec3 vW,vN,vC;in vec2 vU;flat in int vM;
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
 if(pool)c=through(c,vW,lv);else if(vW.y<uCamL||uWet>.5)c=through(c,vW,max(uCamL,vW.y+.0001));fin(c,vW,1.);}`.replace("uniform sampler2D tStraw",`uniform vec4 uPools[${X.length}];float vBase(vec3 p){return 1.2+max(p.x-150.,0.)*.12;}float uPoolL(vec3 p){float b=1e9,l=-99.;for(int i=0;i<${X.length};i++){float d=distance(p.xz,uPools[i].xy);if(d<b){b=d;l=uPools[i].z;}}return l;}uniform sampler2D tStraw`),Q=new xt({glslVersion:zt,vertexShader:P,fragmentShader:k,side:Nt,uniforms:Object.assign({tStraw:{value:n.tex.straw},tRok:{value:n.tex.rock},uPools:{value:X.map(x=>{let g=0,_=0,L=x.p.length/2;for(let F=0;F<L;F++)g+=x.p[F*2]/L,_+=x.p[F*2+1]/L;return new yt(g,_,x.lv,0)})}},n.U)}),$=n.depthMat("precision highp float;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}"),se=0;n.meshParts=(x,g,_,L)=>{for(let F in x){let B=x[F];if(!B.n)continue;let R=new yi(new Float32Array(B.v),12),I=new St;I.setAttribute("position",new on(R,3,0)),I.setAttribute("nrm",new on(R,3,3)),I.setAttribute("suv",new on(R,2,6)),I.setAttribute("col",new on(R,3,8)),I.setAttribute("mt",new on(R,1,11)),I.setIndex(B.i),I.computeBoundingSphere(),se+=B.i.length/3;let V=new vt(I,Q);V.matrixAutoUpdate=!1,V.renderOrder=.5,g.add(V);for(let W of[_,L]){let w=new vt(I,$);w.matrixAutoUpdate=!1,W.add(w)}}},n.body.add(a),n.meshParts(a,n.scene,n.shadowNear,n.shadowFar),n.lights=i,n.buildTris=se,n.lampMap=x=>{let L=new Float32Array(4300800),F=new Uint8Array(1120*1280*4);for(let I of[...i,...x]){let V=I[5]||[1,.6,.27],W=I[4]*1.35,w=I[0]+560,G=I[2]+640,O=Math.min(1.2,I[3]*.62);for(let N=Math.max(0,Math.ceil(G-W-.5));N<=Math.min(1279,G+W-.5);N++)for(let Z=Math.max(0,Math.ceil(w-W-.5));Z<=Math.min(1119,w+W-.5);Z++){let ee=Math.hypot(Z+.5-w,N+.5-G)/W;if(ee>=1)continue;let J=O*(ee<.25?1-ee*1.52:ee<.6?.62-(ee-.25)*1.2:.2*(1-ee)/.4),A=J*J*1.35,z=(N*1120+Z)*3;L[z]+=V[0]*A,L[z+1]+=V[1]*A,L[z+2]+=V[2]*A}}let B=.46;for(let I=0,V=0;I<L.length;I+=3,V+=4){let W=Math.max(L[I],L[I+1],L[I+2]);if(W<=0)continue;let w=B*(1-Math.exp(-W/B))/W;for(let G=0;G<3;G++)F[V+G]=Math.min(255,255*Math.sqrt(L[I+G]*w)+.5);F[V+3]=255}let R=new un(F,1120,1280,en);R.minFilter=R.magFilter=Et,R.generateMipmaps=!1,R.needsUpdate=!0,n.U.uLamp.value?.dispose(),n.U.uLamp.value=R},n.lampMap([])}function ru(n){let{U:e,tex:t}=n,i={},s=(v,p,H,X,T,E,C,y={})=>{let d=new Si;d.setAttribute("position",new Mt(H,3)),d.setIndex(X);let M=new Float32Array(v*4),P=99,k=()=>(P=P*16807%2147483647)/2147483647;for(let se=0;se<v;se++)M.set([k()*p,k()*p,k(),k()],se*4);d.setAttribute("io",new Hi(M,4)),d.instanceCount=v;let Q=new xt(Object.assign({glslVersion:zt,vertexShader:Lt+T,fragmentShader:Lt+dn+E,side:Nt,uniforms:Object.assign({uH:{value:n.hTex},uLv:{value:n.lTex},tMask:{value:t.mask},tCore:{value:t.ground},uLn:{value:p}},e)},y)),$=new vt(d,Q);return $.frustumCulled=!1,$.renderOrder=C,$.matrixAutoUpdate=!1,n.scene.add($),$},a=[],r=[];for(let v=0;v<5;v++){let p=v*1.31,H=Math.cos(p),X=Math.sin(p),T=Math.cos(v*2.4)*.055*v,E=Math.sin(v*2.4)*.055*v,C=a.length/3,y=.0075;a.push(T-H*y,0,E-X*y,T+H*y,0,E+X*y,T+X*.03-H*y*.7,.55,E-H*.03-X*y*.7,T+X*.03+H*y*.7,.55,E-H*.03+X*y*.7,T+X*.09,1,E-H*.09),r.push(C,C+1,C+2,C+1,C+3,C+2,C+2,C+3,C+4)}let o=n.phone?17:26;i.grass=s(n.phone?6e3:26e3,o,a,r,`in vec4 io;uniform sampler2D uH,uLv,tMask,tCore;uniform vec4 uBx;uniform vec2 uBh;uniform float uLn;out vec3 vW,vC;out float vY;void main(){vec2 b=io.xy+uLn*floor((uCam.xz-io.xy)/uLn+.5);{vec2 q=b-uBx.xy;if(abs(dot(q,uBx.zw))<uBh.x&&abs(dot(q,vec2(-uBx.w,uBx.z)))<uBh.y){gl_Position=vec4(2.,2.,2.,1.);vY=0.;vW=vC=vec3(0.);return;}}vec2 u=cuv(b);vec3 m=textureLod(tMask,u,0.).rgb;float d=distance(b,uCam.xz),k=smoothstep(uLn*.5,uLn*.36,d);
   float g=step(.30+.5*io.z,m.b)*step(m.r,.47)*step(m.g,.46)*step(textureLod(uLv,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r,textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r-.12);float h=(.035+.045*io.w)*(1.+.7*smoothstep(.6,.85,vn(b*.35)))*k*g;if(h<.01||abs(uCam.y-textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r)>9.){gl_Position=vec4(2.,2.,2.,1.);return;}
   float a=io.z*6.283;vec3 p=position;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz*(1.+h*3.);p.y*=h;float w=sin(uTime*1.9+b.x*.8+b.y*.5)*.5+sin(uTime*3.1+b.x*2.)*.2;p.xz+=vec2(.7,.3)*w*.35*position.y*position.y*h;
   vW=vec3(b.x+p.x,textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r+p.y-.005,b.y+p.z);vC=lin(textureLod(tCore,u,2.).rgb);vC=(vC*vec3(1.02,1.40,.52)+vec3(.010,.022,0.))*mix(vec3(.85,.95,.8),vec3(1.3,1.18,.9),io.w);vY=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,"in vec3 vW,vC;in float vY;void main(){vec3 n=vec3(0.,1.,0.);float s=shadow(vW,n,1.4);float sky=textureLod(uCanopy,cuv(vW.xz),0.).g;vec3 v=normalize(uCam-vW);float bk=pow(sat(dot(-v,uSun)),4.);vec3 a=vC*mix(.62,1.42,vY);vec3 c=a*uSunC*.3183*s*(uSun.y*.9+.18+bk*1.1*vY)+a*uUp*mix(.30,1.,sky)*mix(.55,1.,vY)+a*lamps(vW);fin(c,vW,1.);}",1.5);{let v=n.J.pools[1].p.flat(),p=v.length/2,H=0,X=0,T=0,E=0,C=0;for(let $=0;$<p;$++)H+=v[$*2]/p,X+=v[$*2+1]/p;for(let $=0;$<p;$++){let se=v[$*2]-H,x=v[$*2+1]-X;T+=se*se,E+=x*x,C+=se*x}let y=.5*Math.atan2(2*C,T-E),d=Math.cos(y),M=Math.sin(y),P=0,k=0;for(let $=0;$<p;$++)P=Math.max(P,Math.abs((v[$*2]-H)*d+(v[$*2+1]-X)*M)),k=Math.max(k,Math.abs(-(v[$*2]-H)*M+(v[$*2+1]-X)*d));let Q=i.grass.material.uniforms;Q.uBx={value:new yt(H,X,d,M)},Q.uBh={value:new ht(P+.45,k+.45)}}let l=[],h=[];for(let v=0;v<4;v++){let p=v*1.7,H=Math.cos(p),X=Math.sin(p),T=l.length/3;for(let E=0;E<=5;E++){let C=.022*(1-E/6.5);if(l.push(-H*C+Math.cos(v*2.1)*.09,E/5,-X*C+Math.sin(v*2.1)*.09,H*C+Math.cos(v*2.1)*.09,E/5,X*C+Math.sin(v*2.1)*.09),E<5){let y=T+E*2;h.push(y,y+1,y+2,y+1,y+3,y+2)}}}i.weed=s(n.phone?1800:6500,n.phone?30:46,l,h,`in vec4 io;uniform sampler2D uH,uLv,tCore;uniform vec3 uPl[9];uniform float uLn;uniform vec2 uFlow;out vec3 vW,vC;out float vY,vL;void main(){vec2 b=io.xy+uLn*floor((uCam.xz-io.xy)/uLn+.5);vec2 q=vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.);float y=textureLod(uH,q,0.).r,l=textureLod(uLv,q,0.).r;float d=l-y;vec3 col=lin(textureLod(tCore,cuv(b),1.).rgb);float g=smoothstep(.015,.05,col.g-col.r)*step(.45,d)*step(l,20.)*step(-20.,l);float h=min(.35+.75*io.w,d*.62)*g*smoothstep(uLn*.5,uLn*.42,distance(b,uCam.xz));for(int i=0;i<9;i++)if(distance(b,uPl[i].xy)<uPl[i].z)h=0.;
   if(h<.05){gl_Position=vec4(2.,2.,2.,1.);return;}float a=io.z*6.283,t=position.y;vec3 p=position;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;float w=sin(uTime*1.5-t*3.2+b.x*.9+b.y*.7);p.xz+=(uFlow*(.75+.25*w)+vec2(-uFlow.y,uFlow.x)*w*.25)*h*t*t*.95;p.y=t*h*(1.-.22*t);vW=vec3(b.x+p.x,y+p.y-.02,b.y+p.z);vC=mix(vec3(.045,.105,.020),vec3(.10,.17,.035),io.w)*(.55+.75*t);vY=t;vL=l;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,"in vec3 vW,vC;in float vY,vL;void main(){vec3 n=vec3(0.,1.,0.);float s=shadow(vW,n,1.2);float sky=textureLod(uCanopy,cuv(vW.xz),0.).g;vec3 c=vC*(uSunC*.3183*s*sunIn(vW,vL)*1.05+uUp*mix(.35,1.,sky)*exp(-max(vL-vW.y,0.)*.1)+lamps(vW));fin(through(c,vW,vL),vW,1.);}",1.6),i.weed.material.uniforms.uPl={value:Array.from({length:9},(v,p)=>{let H=n.J.pools[p]?.p.flat();if(!H)return new xe(0,0,-1);let X=1e9,T=-1e9,E=1e9,C=-1e9;for(let y=0;y<H.length;y+=2)X=Math.min(X,H[y]),T=Math.max(T,H[y]),E=Math.min(E,H[y+1]),C=Math.max(C,H[y+1]);return new xe((X+T)/2,(E+C)/2,Math.hypot(T-X,C-E)/2+.5)})},i.weed.material.uniforms.uFlow={value:new ht(.3,.5)};let f=[-.5,0,0,-.18,.16,0,-.18,-.14,0,.25,.1,0,.25,-.08,0,.5,.13,0,.5,-.12,0,.32,0,0],m=[0,2,1,1,2,3,2,4,3,3,4,7,3,7,5,4,6,7],u=n.fish,b=new Si;b.setAttribute("position",new Mt(f,3)),b.setIndex(m),b.setAttribute("io",new Hi(u.a,4)),b.setAttribute("id",new Hi(u.b,4)),b.instanceCount=u.n;let c=new xt({glslVersion:zt,side:Nt,uniforms:Object.assign({},e),vertexShader:Lt+`in vec4 io,id;out vec3 vW;out vec2 vP;out float vL,vS,vK;void main(){vK=id.z;vec3 p=position;float s=id.w;float t=uTime*(.6+.5*fract(s*7.3))+s*50.;p.z+=sin(uTime*(7.+4.*fract(s*3.7))-p.x*5.+s*30.)*.09*(p.x+.35);vec2 f=id.xy,sd=vec2(-f.y,f.x);p*=(.13+.15*fract(s*5.1))*(1.+.9*id.z);float yaw=sin(t*.7)*.35;vec2 h=-f*cos(yaw)+sd*sin(yaw);vec2 w=vec2(-h.y,h.x);/* nose into the current */
   vec3 c=io.xyz;c.xz+=sd*sin(t*.5)*.7+f*sin(t*.31+s*9.)*.9;c.y+=sin(t*.43)*.10;vW=vec3(c.x-h.x*p.x+w.x*p.z,c.y+p.y,c.z-h.y*p.x+w.y*p.z);vP=position.xy;vL=io.w;vS=s;gl_Position=distance(vW,uCam)>70.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:Lt+dn+"in vec3 vW;in vec2 vP;in float vL,vS,vK;void main(){float k=smoothstep(-.10,.12,vP.y);vec3 a=mix(vec3(.55,.60,.58),fract(vS*3.1)<.3?vec3(.30,.20,.07):vec3(.13,.17,.14),k);if(vK>.5)a=mix(vec3(.95,.30,.05),vec3(.95,.90,.82),step(.80,fract(vS*5.7+floor(vP.x*3.)*.31)));float s=shadow(vW,vec3(0.,1.,0.),0.);vec3 c=a*(uSunC*.3183*s*sunIn(vW,vL)*.8+uUp*.75+lamps(vW));fin(through(c,vW,vL),vW,1.);}"}),D=new vt(b,c);D.frustumCulled=!1,D.renderOrder=1.55,n.scene.add(D),i.fish=D,i.route=new vt(new St,new xt({glslVersion:zt,transparent:!0,depthWrite:!1,side:Nt,uniforms:Object.assign({},e),vertexShader:Lt+"in vec2 ru;out vec2 vR;out vec3 vW;void main(){vR=ru;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position.z-=.0006*gl_Position.w;}",fragmentShader:Lt+dn+"uniform float uA;in vec2 vR;in vec3 vW;void main(){float e=abs(vR.x);float a=smoothstep(1.,.82,e);float ch=smoothstep(.12,.0,abs(fract(vR.y*.22-uTime*.55-e*.18)-.5)-.10);vec3 c=mix(vec3(.784,.078,.118),vec3(1.),ch*.85*(1.-e*.5));c=mix(vec3(1.),c,smoothstep(.98,.72,e));oC=vec4(c,a*uA);}"})),i.routeX=new vt(i.route.geometry,i.route.material.clone()),Object.assign(i.routeX.material.uniforms,e),i.routeX.material.depthFunc=bs,i.route.material.uniforms.uA={value:.95},i.routeX.material.uniforms.uA={value:.5};for(let v of[i.route,i.routeX])v.renderOrder=22,v.visible=!1,v.frustumCulled=!1,v.matrixAutoUpdate=!1,n.scene.add(v);return i.infra=new vt(new St,new xt({glslVersion:zt,transparent:!0,depthWrite:!1,depthTest:!1,side:Nt,vertexShader:"in vec2 ru;in vec3 ink;out vec2 vR;out vec3 vK;void main(){vR=ru;vK=ink;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 vR;in vec3 vK;out vec4 oC;void main(){float e=abs(vR.x);oC=vec4(mix(vK,vec3(.03,.08,.12),smoothstep(.50,.66,e)),smoothstep(1.,.86,e)*.96);}"})),i.infra.renderOrder=21,i.infra.visible=!1,i.infra.frustumCulled=!1,i.infra.matrixAutoUpdate=!1,n.scene.add(i.infra),i}var ji=(n,e=1)=>new xe(n[0]*e,n[1]*e,n[2]*e),ou=(n,e)=>{let t=n*Math.PI/180,i=e*Math.PI/180;return new xe(Math.sin(t)*Math.cos(i),Math.sin(i),-Math.cos(t)*Math.cos(i))},Hg={day:{az:146,el:45,sun:[4.75,4.12,3.15],up:[.62,.73,.86],dn:[.27,.28,.15],zen:[.045,.17,.6],hor:[.36,.56,.82],glow:[.9,.8,.6],fog:[.38,.54,.76],fogK:7e-5,exp:1.3,night:0},gold:{az:250,el:19,sun:[4.5,2.85,1.42],up:[.38,.46,.64],dn:[.2,.15,.08],zen:[.075,.17,.44],hor:[.78,.58,.42],glow:[2.2,1.1,.4],fog:[.56,.47,.4],fogK:12e-5,exp:1.42,night:.12},night:{az:215,el:46,sun:[.225,.3,.43],up:[.034,.054,.094],dn:[.011,.013,.015],zen:[.004,.008,.022],hor:[.016,.026,.046],glow:[.02,.03,.045],fog:[.012,.019,.032],fogK:22e-5,exp:2,night:1}};function lu(n){let{U:e,scene:t,renderer:i}=n,s=2048,a=n.phone?2048:3072,r=y=>{let d=new qn(y,y,Ei);return d.format=An,d.compareFunction=Ps,d.minFilter=d.magFilter=Et,new Qt(y,y,{format:$i,type:cn,depthTexture:d,generateMipmaps:!1,minFilter:Bt,magFilter:Bt})},o=r(s),l=r(a),h=new wi,f=new wi,m=new bt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);e.uShN.value=o.depthTexture,e.uShF.value=l.depthTexture;let u=(y,d,M,P)=>{y.updateMatrixWorld(),y.updateProjectionMatrix(),i.setRenderTarget(d),i.clear(!0,!0,!1),i.render(M,y),i.setRenderTarget(null),P.multiplyMatrices(m,y.projectionMatrix).multiply(y.matrixWorldInverse)},b=(y,d,M,P)=>{y.left=y.bottom=-M,y.right=y.top=M,y.near=1,y.far=P*2,y.up.set(0,1,0),y.position.copy(d).addScaledVector(e.uSun.value,P),y.lookAt(d)},c={x:1e9,y:0,z:0,R:0},D=new xe,v=new xe,p=new xe,H=new xe,X={set(y){let d=Hg[y];X.name=y,e.uSun.value.copy(ou(d.az,d.el)),e.uSunC.value.copy(ji(d.sun)),e.uUp.value.copy(ji(d.up)),e.uDn.value.copy(ji(d.dn)),e.uZen.value.copy(ji(d.zen)),e.uHor.value.copy(ji(d.hor)),e.uGlow.value.copy(ji(d.glow)),e.uFogC.value.copy(ji(d.fog)),e.uFog.value=d.fogK,e.uExp.value=d.exp,e.uNight.value=d.night,e.uMoon.value.copy(ou(215,46));let M=y==="night"?.03:y==="gold"?.62:1;e.uWs.value.set(.004*M,.172*M,.236*M),X.far(),c.R=0},far(){b(f,D.set(0,10,0),880,1100),e.uTx.value.y=1760/a,e.uMF.value.identity(),u(f,l,n.shadowFar,e.uMF.value)},near(y,d,M,P){if(c.R===P&&Math.abs(c.x-y)+Math.abs(c.z-M)<P*.1&&Math.abs(c.y-d)<P*.3)return!1;Object.assign(c,{x:y,y:d,z:M,R:P});let k=2*P/s;e.uTx.value.x=k,b(h,D.set(y,d,M),P,420),h.updateMatrixWorld(),v.setFromMatrixColumn(h.matrixWorld,0),p.setFromMatrixColumn(h.matrixWorld,1);let Q=Math.round(D.dot(v)/k)*k-D.dot(v),$=Math.round(D.dot(p)/k)*k-D.dot(p);return D.addScaledVector(v,Q).addScaledVector(p,$),b(h,D,P,420),n.plants.shadow(D,v,p,P),u(h,o,n.shadowNear,e.uMN.value),!0},stale(){c.R=0},redo(){c.R=0,X.far()}},T=new St;T.setAttribute("position",new Mt([-1,-1,0,3,-1,0,-1,3,0],3));let E=new xt({glslVersion:zt,depthWrite:!1,uniforms:Object.assign({uInv:{value:new bt}},e),vertexShader:Lt+"uniform mat4 uInv;out vec3 vD;void main(){vec4 a=uInv*vec4(position.xy,1.,1.);vD=a.xyz/a.w-uCam;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:Lt+dn+`in vec3 vD;void main(){vec3 d=normalize(vD);if(uWet>.5){fin(uWs,uCam+d,1.);return;}vec3 c=skyC(d);
    if(d.y>.015){vec2 p=d.xz/(d.y+.16);float n=fbm(p*1.15+uTime*.0022+3.),n2=fbm(p*3.7-uTime*.003);float k=smoothstep(.50,.80,n*.80+n2*.28)*smoothstep(.015,.16,d.y);float th=smoothstep(.55,.95,n*.8+n2*.28);vec3 cl=uUp*1.02+uSunC*(.20+.12*pow(max(dot(d,uSun),0.),4.))*(1.-.45*th);c=mix(c,cl,k*mix(.86,.35,step(.5,uNight)));}
    if(uNight>.5){vec2 s=vec2(atan(d.z,d.x)*90.,asin(clamp(d.y,-1.,1.))*140.);vec2 i=floor(s),f=fract(s)-.5;vec2 o=(h22(i)-.5)*.7;float b=h12(i+5.);float st=step(.965,b)*smoothstep(.16,.0,length((f-o)*vec2(max(cos(asin(d.y)),.2),1.)))*(.7+.3*sin(uTime*2.+b*900.));c+=vec3(.85,.9,1.)*st*.30*smoothstep(.0,.25,d.y);
      float a=dot(d,uMoon);float disc=smoothstep(.99990,.99993,a);c=mix(c,vec3(.95,.93,.85)*.55*(.8+.35*fbm(d.xy*160.)),disc);c+=vec3(.05,.065,.09)*pow(max(a,0.),260.);}
    else{float a=dot(d,uSun);c+=uSunC*1.6*smoothstep(.99985,.99993,a);}
    fin(c,uCam+d,1.);}`}),C=new vt(T,E);return C.frustumCulled=!1,C.renderOrder=10,C.matrixAutoUpdate=!1,t.add(C),X.sky=E,X}var hn=1121,Na=1281;function cu(n){let{D:e,J:t}=n,i=y=>{let d=new Float32Array(hn*Na);for(let M=0;M<Na;M++){let P=0;for(let k=0;k<hn;k++)P+=y[M*hn+k],d[M*hn+k]=P/100}return d},s=i(e.hg),a=i(e.lg),r=y=>{let d=new Uint16Array(y.length);for(let P=0;P<y.length;P++)d[P]=sa.toHalfFloat(y[P]);let M=new un(d,hn,Na,$i,yn);return M.minFilter=M.magFilter=Et,M.needsUpdate=!0,M};n.hTex=r(s),n.lTex=r(a);let o=(y,d,M)=>y<d?d:y>M?M:y;for(let y=560;y<660;y++)for(let d=560;d<640;d++){let M=y*hn+d;a[M]>-20&&(s[M]=Math.max(s[M],a[M]-9.9))}n.hAt=(y,d)=>{let M=o(y+560,0,hn-1.001),P=o(d+640,0,Na-1.001),k=M|0,Q=P|0,$=M-k,se=P-Q,x=Q*hn+k;return(s[x]*(1-$)+s[x+1]*$)*(1-se)+(s[x+hn]*(1-$)+s[x+hn+1]*$)*se},n.lvAt=(y,d)=>{let M=o(y+560,0,hn-1.001),P=o(d+640,0,Na-1.001),k=M|0,Q=P|0,$=0,se=0;for(let x of[Q*hn+k,Q*hn+k+1,(Q+1)*hn+k,(Q+1)*hn+k+1])a[x]>-20&&($+=a[x],se++);return se?$/se:-30};let l=[[-640,-150],[-560,-125],[-480,-110],[-400,-80],[-340,-38],[-280,6],[-200,48],[-120,86],[-60,112],[0,136],[60,152],[120,176],[200,205],[300,222],[420,238],[520,262],[640,280]];n.isHill=(y,d)=>{let M=0;for(;M<l.length-2&&l[M+1][0]<d;)M++;let P=l[M],k=l[M+1],Q=o((d-P[0])/(k[0]-P[0]),0,1);return y>P[1]+(k[1]-P[1])*Q+26};let[h,f]=e.trees,m=new DataView(n.wb,h),u=n.trees={n:f,x:new Float32Array(f),z:new Float32Array(f),h:new Float32Array(f),r:new Float32Array(f),k:new Uint8Array(f),c:new Uint8Array(f*3)};for(let y=0;y<f;y++){let d=y*12;u.x[y]=m.getUint16(d,!0)/40-560,u.z[y]=m.getUint16(d+2,!0)/40-640,u.h[y]=m.getUint8(d+4)/8,u.r[y]=m.getUint8(d+5)/16,u.k[y]=m.getUint8(d+6);for(let Q=0;Q<3;Q++)u.c[y*3+Q]=m.getUint8(d+8+Q);let M=u.x[y]+58,P=u.z[y]-334,k=Math.hypot(M,P);if(k<14){let Q=(12.6+k*.22)/Math.max(k,.1);u.x[y]=-58+M*Q,u.z[y]=334+P*Q}}for(let y of n.site.L)if(!(y.c==="bridge"||y.walk===!1||y.walk===0))for(let d=1;d<y.p.length;d++){let[M,P]=y.p[d-1],[k,Q]=y.p[d],$=k-M,se=Q-P,x=$*$+se*se||1;for(let g=0;g<f;g++){if(u.h[g]<2.6)continue;let _=Math.min(y.w/2,1.6)+.35+u.h[g]*.022;if(Math.abs(u.x[g]-M)>Math.abs($)+_||Math.abs(u.z[g]-P)>Math.abs(se)+_)continue;let L=o(((u.x[g]-M)*$+(u.z[g]-P)*se)/x,0,1),F=u.x[g]-M-$*L,B=u.z[g]-P-se*L,R=Math.hypot(F,B);if(R>=_)continue;let I=Math.sqrt(x),V=R>.05?F/R:-se/I,W=R>.05?B/R:$/I;u.x[g]=M+$*L+V*(_+.05),u.z[g]=P+se*L+W*(_+.05)}}for(let y of n.site.B){if(y.k==="arch"||y.amate)continue;let d=Math.cos(y.r*Math.PI/180),M=Math.sin(y.r*Math.PI/180),P=y.w/2+.9,k=y.d/2+.9;for(let Q=0;Q<f;Q++){let $=u.x[Q]-y.x,se=u.z[Q]-y.z;if(Math.abs($)>25||Math.abs(se)>25)continue;let x=$*d+se*M,g=-$*M+se*d;Math.abs(x)>=P||Math.abs(g)>=k||(P-Math.abs(x)<k-Math.abs(g)?x=x<0?-P:P:g=g<0?-k:k,u.x[Q]=y.x+x*d-g*M,u.z[Q]=y.z+x*M+g*d)}}u.cell=y=>Math.floor((u.z[y]+640)/40)*100+Math.floor((u.x[y]+560)/40);let b=new Map,c=(y,d)=>Math.floor((y+560)/8)+Math.floor((d+640)/8)*200;for(let y=0;y<f;y++){let d=c(u.x[y],u.z[y]);(b.get(d)||b.set(d,[]).get(d)).push(y)}let D=(y,d,M,P)=>{for(let k=-M;k<=M;k+=8)for(let Q=-M;Q<=M;Q+=8){let $=b.get(c(y+k,d+Q));if($){for(let se of $)if(P(se)===!1)return!1}}return!0},v=y=>y===9||y===10||y===12||y===13;n.trunk=y=>v(u.k[y])||u.h[y]<2.6?0:.16+u.h[y]*.022,n.trunksNear=(y,d,M)=>D(y,d,8,P=>{let k=n.trunk(P);k&&Math.abs(u.x[P]-y)<k+1&&Math.abs(u.z[P]-d)<k+1&&M(u.x[P],u.z[P],k,n.hAt(u.x[P],u.z[P])+u.h[P]*.62)}),n.treeFree=(y,d,M)=>D(y,d,8,P=>Math.hypot(u.x[P]-y,u.z[P]-d)>M+(n.trunk(P)||u.r[P]*.55)),n.topAt=(y,d)=>{let M=0;return D(y,d,8,P=>{Math.hypot(u.x[P]-y,u.z[P]-d)<u.r[P]&&(M=Math.max(M,u.h[P]))}),M};let p=(y,d,M)=>{let P=!1;for(let k=0,Q=y.length-2;k<y.length;Q=k,k+=2)y[k+1]>M!=y[Q+1]>M&&d<(y[Q]-y[k])*(M-y[k+1])/(y[Q+1]-y[k+1])+y[k]&&(P=!P);return P};n.poolAt=(y,d)=>{for(let M of t.pools)if(p(M.p,y,d)){for(let P of M.isl)if(Math.hypot(y-P[0],d-P[1])<P[2])return null;return M}return null};let H=(y,d,M)=>{let P=Math.cos(y.r*Math.PI/180),k=Math.sin(y.r*Math.PI/180),Q=d-y.x,$=M-y.z;return[Q*P+$*k,-Q*k+$*P]},X=y=>y.k==="tile"&&y.open||y.k==="thatch"&&!y.bamboo||y.k==="palapa"&&!y.rooms||y.k==="tent";n.under=(y,d,M=1e9)=>{let P=n.hAt(y,d),k=-30,Q=n.poolAt(y,d);if(Q)k=Q.lv,P=Q.y-Q.d;else{let $=n.lvAt(y,d);$>-20&&$>P&&(k=$)}for(let $ of n.decks){let se=H($,y,d);if(Math.abs(se[0])<$.w/2&&Math.abs(se[1])<$.d/2){let x=$.Y(se[0]);M>x-.9&&x>P&&(P=x,k=-30)}}for(let $ of n.site.B){if(Math.abs($.x-y)>30||Math.abs($.z-d)>30)continue;let se=H($,y,d);X($)&&Math.abs(se[0])<$.w/2&&Math.abs(se[1])<$.d/2?(P=Math.max(P,$.y+($.k==="tent"?0:.18)),k=-30):$.k==="fan"&&se[0]>-.5&&Math.hypot(se[0],se[1])<$.w/2?(P=Math.max(P,$.y+.16),k=-30):$.k==="bell"&&Math.abs(se[0]-1.6)<$.w/2+2.1&&Math.abs(se[1])<$.d/2+.7&&(P=Math.max(P,$.y+.24))}return{g:P,w:k}};let T=null;n.pathGap=(y,d)=>{if(!T){T=[];for(let P of n.site.L)if(P.walk!==!1&&P.walk!==0)for(let k=1;k<P.p.length;k++)T.push([...P.p[k-1],...P.p[k]])}let M=12;for(let[P,k,Q,$]of T){if(Math.min(P,Q)-M>y||Math.max(P,Q)+M<y||Math.min(k,$)-M>d||Math.max(k,$)+M<d)continue;let se=Q-P,x=$-k,g=Math.max(0,Math.min(1,((y-P)*se+(d-k)*x)/(se*se+x*x||1)));M=Math.min(M,Math.hypot(P+se*g-y,k+x*g-d))}return M},n.aside=(y,d,M)=>{for(let P=0;P<=5;P+=.5)for(let k=0;k<(P?16:1);k++){let Q=y+Math.cos(k*.3927)*P,$=d+Math.sin(k*.3927)*P;if(n.pathGap(Q,$)>=M+1.1&&(!P||n.treeFree(Q,$,M*.7)&&!n.wall(Q,$,M)&&!n.poolAt(Q,$)&&n.lvAt(Q,$)<n.hAt(Q,$)))return[Q,$]}return null},n.wall=(y,d,M=0,P)=>n.solids.find(k=>{if(k===P||Math.abs(k.x-y)>40||Math.abs(k.z-d)>40)return!1;let Q=H(k,y,d);return k.k==="palapa"?Math.hypot(Q[0],Q[1])<k.w/2-1.6+M:Math.abs(Q[0])<k.w/2+M&&Math.abs(Q[1])<k.d/2+M}),n.blocked=(y,d,M=.35)=>{for(let P of n.solids){if(Math.abs(P.x-y)>40||Math.abs(P.z-d)>40)continue;let k=H(P,y,d);if(P.k==="palapa"?Math.hypot(k[0],k[1])<P.w/2-1.6+M:Math.abs(k[0])<P.w/2+M&&Math.abs(k[1])<P.d/2+M)return!0}return n.amate&&Math.hypot(n.amate.x-y,n.amate.z-d)<1.5+M?!0:!D(y,d,8,P=>{let k=n.trunk(P);return!k||Math.hypot(u.x[P]-y,u.z[P]-d)>k+M})},n.free=(y,d,M)=>{let P=n.body;for(let k=0;k<60;k+=k<4?.5:1)for(let Q=0;Q<Math.max(1,k*4);Q++){let $=Q/Math.max(1,k*4)*6.2832+.7,se=y+Math.cos($)*k,x=d+Math.sin($)*k;if(Math.abs(se)>555||Math.abs(x)>635||n.blocked(se,x,.3))continue;let g=n.under(se,x);if(M){if(g.w-g.g>1.1&&P.clear(se,x,g.w-.2,g.w+.3))return[se,x]}else if(g.w<-20){let _=P.stand(se,x);if(_!==null&&P.leave(se,x,_))return[se,x,_]}}return M?n.free(y,d):[y,d]};let E=e.cl,C=E.length/4;n.river={n:C,at(y){let d=o(y/2,0,C-1.001),M=d|0,P=d-M,k=Q=>E[M*4+Q]*(1-P)+E[M*4+4+Q]*P;return{x:k(0),z:k(1),l:k(2),w:k(3)}},len:(C-1)*2,near(y,d){let M=1e9,P=0;for(let k=0;k<C;k++){let Q=(E[k*4]-y)**2+(E[k*4+1]-d)**2;Q<M&&(M=Q,P=k)}return[P*2,Math.sqrt(M)]}};{let y=n.phone?170:340,d=new Float32Array((y+26)*4),M=new Float32Array((y+26)*4),P=77,k=0,Q=0,$=()=>(P=P*16807%2147483647)/2147483647;for(;k<y&&Q++<4e3;){let se=10+$()*(n.river.len-60),x=($()-.5)*1.3,g=2+Math.floor($()*7);for(let _=0;_<g&&k<y;_++){let L=se+($()-.5)*5,F=n.river.at(L),B=n.river.at(L+3),R=B.x-F.x,I=B.z-F.z,V=Math.hypot(R,I)||1;R/=V,I/=V;let W=x*F.w*.8+($()-.5)*2,w=F.x-I*W,G=F.z+R*W,O=n.hAt(w,G),N=n.lvAt(w,G);N<-20||N-O<.8||(d.set([w,O+.25+(N-O-.55)*Math.pow($(),1.5),G,N],k*4),M.set([R,I,0,$()],k*4),k++)}}for(let se=0;se<400&&k<y+26;se++){let x=85+$()*9,g=6+$()*11.5,_=n.hAt(x,g),L=n.lvAt(x,g);if(L<-20||L-_<.35)continue;let F=$()*6.283;d.set([x,L-.12-$()*Math.min(.3,(L-_)*.4),g,L],k*4),M.set([Math.cos(F),Math.sin(F),1,$()],k*4),k++}n.fish={a:d,b:M,n:k}}}function hu(n){let e=[],t=[],i=[],s=(h,f)=>(e.push(h),t.push(f),i.push([]),e.length-1),a=(h,f,m=1)=>{let u=Math.hypot(e[h]-e[f],t[h]-t[f])*m;i[h].push([f,u]),i[f].push([h,u])},r=(h,f,m,u,b)=>{let c=Math.ceil(Math.hypot(m-h,u-f)/.8);for(let D=0;D<=c;D++){let v=h+(m-h)*D/c,p=f+(u-f)*D/c,H=n.under(v,p);if(H.w>-20&&H.w-H.g>.05&&D&&D<c||n.wall(v,p,.25,b))return!0}return!1},o=[];n.site.L.forEach((h,f)=>{if(h.walk===!1||h.walk===0)return;let m=-1;for(let u=0;u<h.p.length;u++){let b=h.p[u];if(u){let c=h.p[u-1],D=Math.max(1,Math.ceil(Math.hypot(b[0]-c[0],b[1]-c[1])/5));for(let v=1;v<=D;v++){let p=s(c[0]+(b[0]-c[0])*v/D,c[1]+(b[1]-c[1])*v/D);o[p]=[f,h.w],r(e[m],t[m],e[p],t[p])||a(m,p),m=p}}else m=s(b[0],b[1]),o[m]=[f,h.w]}});for(let h=0;h<e.length;h++)for(let f=h+1;f<e.length;f++)o[h][0]!==o[f][0]&&Math.hypot(e[h]-e[f],t[h]-t[f])<Math.max(4,(o[h][1]+o[f][1])/2+1.5)&&!r(e[h],t[h],e[f],t[f])&&a(h,f,1.05);let l=(h,f)=>{let m=[];for(let c=0;c<e.length;c++){let D=Math.hypot(e[c]-h,t[c]-f);D<110&&m.push([D,c])}m.sort((c,D)=>c[0]-D[0]);let u=[],b=n.wall(h,f);for(let c of m){if(u.length>5)break;r(h,f,e[c[1]],t[c[1]],b)||u.push(c)}return u.length?u:m.slice(0,1)};return(h,f,m,u)=>{{let d=n.under(h,f);if(d.w>-20&&d.w-d.g>.35){let M=1e9,P=-1;for(let k=0;k<e.length;k++){if(n.site.L[o[k][0]].c==="bridge")continue;let Q=Math.hypot(e[k]-h,t[k]-f);Q<M&&(M=Q,P=k)}P>=0&&(h=e[P],f=t[P])}}let b=l(h,f),c=new Map(l(m,u).map(d=>[d[1],d[0]*1.35])),D=new Float64Array(e.length).fill(1e12),v=new Int32Array(e.length).fill(-1),p=[],H=(d,M)=>{let P=p.length;for(p.push([d,M]);P;){let k=P-1>>1;if(p[k][0]<=d)break;p[P]=p[k],P=k}p[P]=[d,M]},X=()=>{let d=p[0],M=p.pop();if(p.length){let P=0;for(;;){let k=2*P+1;if(k>=p.length||(k+1<p.length&&p[k+1][0]<p[k][0]&&k++,p[k][0]>=M[0]))break;p[P]=p[k],P=k}p[P]=M}return d};for(let d of b){let M=d[0]*1.35;M<D[d[1]]&&(D[d[1]]=M,H(M,d[1]))}let T=1e12,E=-1;for(;p.length;){let[d,M]=X();if(!(d>D[M])){if(d>T)break;c.has(M)&&d+c.get(M)<T&&(T=d+c.get(M),E=M);for(let[P,k]of i[M])d+k<D[P]&&(D[P]=d+k,v[P]=M,H(d+k,P))}}if(E<0)return null;let C=[[m,u]];for(let d=E;d>=0;d=v[d])C.push([e[d],t[d]]);for(C.push([h,f]),C.reverse();C.length>2;){let d=C[C.length-1],M=C[C.length-2],P=Math.ceil(Math.hypot(d[0]-M[0],d[1]-M[1])/.6),k=P;for(let Q=1;Q<=P;Q++){let $=M[0]+(d[0]-M[0])*Q/P,se=M[1]+(d[1]-M[1])*Q/P,x=n.under($,se);if(x.w>-20&&x.w>x.g||n.wall($,se,.2)){k=Q-1;break}}if(k===P)break;if(k<1){if(C.pop(),n.under(M[0],M[1]).w<-20)break;continue}C[C.length-1]=[M[0]+(d[0]-M[0])*k/P,M[1]+(d[1]-M[1])*k/P];break}let y=0;for(let d=1;d<C.length;d++)y+=Math.hypot(C[d][0]-C[d-1][0],C[d][1]-C[d-1][1]);return{p:C,len:y,min:Math.max(1,Math.round(y/75))}}}var ii=(n,e,t)=>n<e?e:n>t?t:n;var uu=[[0,0],[.17,0],[-.17,0],[0,.17],[0,-.17],[.12,.12],[-.12,.12],[.12,-.12],[-.12,-.12]];function du(n){let e=[],t={};t.add=D=>{let v=0;for(let y in D)v+=D[y].k.length;let p=new Float32Array(v);v=0;for(let y in D)p.set(D[y].k,v),v+=D[y].k.length,D[y].k=[];let H=new Uint32Array(700*700+1),X=y=>{for(let d=0;d<p.length;d+=9){let M=ii((Math.min(p[d],p[d+3],p[d+6])- -700)/2|0,0,699),P=ii((Math.max(p[d],p[d+3],p[d+6])- -700)/2|0,0,699),k=ii((Math.min(p[d+2],p[d+5],p[d+8])- -700)/2|0,0,699),Q=ii((Math.max(p[d+2],p[d+5],p[d+8])- -700)/2|0,0,699);for(let $=k;$<=Q;$++)for(let se=M;se<=P;se++)y($*700+se,d)}};X(y=>{H[y+1]++});for(let y=0;y<700*700;y++)H[y+1]+=H[y];let T=H.slice(0,-1),E=new Uint32Array(H[700*700]);X((y,d)=>{E[T[y]++]=d});let C={v:p,start:H,list:E,on:!0};return e.push(C),C};let i=(D,v,p,H)=>{let X=ii((D-p- -700)/2|0,0,699),T=ii((D+p- -700)/2|0,0,699),E=ii((v-p- -700)/2|0,0,699),C=ii((v+p- -700)/2|0,0,699);for(let y of e)if(y.on)for(let d=E;d<=C;d++)for(let M=X;M<=T;M++)for(let P=y.start[d*700+M],k=y.start[d*700+M+1];P<k;P++)H(y.v,y.list[P])};t.land=(D,v)=>{let p=n.poolAt(D,v);if(p)return{g:p.y-p.d,w:p.lv};let H=n.hAt(D,v),X=n.lvAt(D,v);return{g:H,w:X>-20&&X>H?X:-30}};let s=(D,v,p,H)=>{let X=-1e9;return i(D,v,0,(T,E)=>{let C=T[E],y=T[E+2],d=T[E+3],M=T[E+5],P=T[E+6],k=T[E+8],Q=(d-C)*(k-y)-(P-C)*(M-y);if(Math.abs(Q)<1e-7)return;let $=((D-C)*(k-y)-(P-C)*(v-y))/Q,se=((d-C)*(v-y)-(D-C)*(M-y))/Q;if($<-1e-4||se<-1e-4||$+se>1.0001)return;let x=T[E+4]-T[E+1],g=T[E+7]-T[E+1],_=x*(k-y)-(M-y)*g,L=(d-C)*g-x*(P-C);if(Math.abs(Q)<H*Math.hypot(_,Q,L))return;let F=T[E+1]+$*x+se*g;F<=p&&F>X&&(X=F)}),X};t.floor=(D,v,p,H=.34)=>{let X=-1e9;for(let T of uu)X=Math.max(X,s(D+T[0],v+T[1],p,H));return Math.max(X,t.land(D,v).g)},t.roof=(D,v,p)=>{let H=1e9;for(let X of uu)i(D+X[0],v+X[1],0,(T,E)=>{let C=D+X[0],y=v+X[1],d=T[E],M=T[E+2],P=T[E+3],k=T[E+5],Q=T[E+6],$=T[E+8],se=(P-d)*($-M)-(Q-d)*(k-M);if(Math.abs(se)<1e-7)return;let x=((C-d)*($-M)-(Q-d)*(y-M))/se,g=((P-d)*(y-M)-(C-d)*(k-M))/se;if(x<-1e-4||g<-1e-4||x+g>1.0001)return;let _=T[E+1]+x*(T[E+4]-T[E+1])+g*(T[E+7]-T[E+1]);_>=p&&_<H&&(H=_)});return H};let a=[0,0,0],r=new Float64Array(8),o=new Float64Array(8),l=new Float64Array(8),h=new Float64Array(8),f=new Float64Array(8),m=new Float64Array(8),u=(D,v,p,H,X,T,E,C,y)=>{let d=0;for(let M=0;M<D;M++){let P=(M+1)%D,k=(X[M]-v)*p,Q=(X[P]-v)*p;if(k>=0&&(E[d]=H[M],C[d]=X[M],y[d++]=T[M]),k>=0!=Q>=0){let $=k/(k-Q);E[d]=H[M]+(H[P]-H[M])*$,C[d]=v,y[d++]=T[M]+(T[P]-T[M])*$}}return d},b=(D,v,p,H,X,T,E)=>{for(let $=0;$<3;$++)r[$]=D[v+$*3],o[$]=D[v+$*3+1],l[$]=D[v+$*3+2];if(Math.min(r[0],r[1],r[2])>p+E||Math.max(r[0],r[1],r[2])<p-E||Math.min(l[0],l[1],l[2])>H+E||Math.max(l[0],l[1],l[2])<H-E||Math.min(o[0],o[1],o[2])>=T||Math.max(o[0],o[1],o[2])<=X)return!1;let C=u(3,X,1,r,o,l,h,f,m);if(!C||(C=u(C,T,-1,h,f,m,r,o,l),!C))return!1;let y=1e9,d=0,M=0,P=0,k=0;for(let $=0;$<C;$++){let se=($+1)%C,x=r[se]-r[$],g=l[se]-l[$],_=x*x+g*g,L=_>1e-12?ii(((p-r[$])*x+(H-l[$])*g)/_,0,1):0,F=p-r[$]-x*L,B=H-l[$]-g*L,R=F*F+B*B;R<y&&(y=R,d=F,M=B);let I=x*(H-l[$])-g*(p-r[$]);_>1e-12&&(I>1e-9?P++:I<-1e-9&&k++)}y=Math.sqrt(y);let Q=C>2&&!(P&&k)&&(P||k);return!Q&&y>=E?!1:(a[0]=Q?-d:d,a[1]=Q?-M:M,a[2]=Q?-y:y,!0)},c={x:0,z:0};return t.push=(D,v,p,H,X=.28)=>{c.x=D,c.z=v;for(let T=0;T<6;T++){let E=0;if(i(c.x,c.z,X+.02,(C,y)=>{if(!b(C,y,c.x,c.z,p,H,X))return;let d=X-a[2];if(d<1e-4)return;let M=Math.hypot(a[0],a[1]),P,k;if(M>1e-6)P=a[0]/M,k=a[1]/M;else{let Q=C[y+3]-C[y],$=C[y+5]-C[y+2],se=C[y+6]-C[y],x=C[y+8]-C[y+2];M=Math.hypot(Q,$)>Math.hypot(se,x)?Math.hypot(Q,$):Math.hypot(se,x);let g=Math.hypot(Q,$)>=M;P=-(g?$:x)/(M||1),k=(g?Q:se)/(M||1)}c.x+=P*(d+1e-4),c.z+=k*(d+1e-4),E=Math.max(E,d)}),n.trunksNear(c.x,c.z,(C,y,d,M)=>{if(p>M)return;let P=c.x-C,k=c.z-y,Q=Math.hypot(P,k)||1e-6,$=d+X-Q;$>1e-4&&(c.x+=P/Q*($+1e-4),c.z+=k/Q*($+1e-4),E=Math.max(E,$))}),E<.004)return!0}return!1},t.at=c,t.clear=(D,v,p,H,X=.28)=>{let T=!0;return i(D,v,X+.02,(E,C)=>{T&&b(E,C,D,v,p,H,X)&&X-a[2]>.006&&(T=!1)}),T&&n.trunksNear(D,v,(E,C,y,d)=>{p<d&&Math.hypot(D-E,v-C)<y+X-.006&&(T=!1)}),T},t.stand=(D,v,p=1e9)=>{let H=t.floor(D,v,p===1e9?n.under(D,v).g+.3:p);return!t.clear(D,v,H+.46,H+1.72-.03)||t.roof(D,v,H+.9)<H+1.72?null:H},t.leave=(D,v,p)=>{let H=0;for(let X=0;X<12;X++){let T=Math.cos(X*.5236),E=Math.sin(X*.5236),C=D,y=v,d=p,M=!0,P=!1;for(let k=1;k<=45&&M;k++){let Q=C+T*.1,$=y+E*.1;if(!t.push(Q,$,d+.46,d+1.72-.03)||(c.x-C)*T+(c.z-y)*E<.02)M=!1;else{C=c.x,y=c.z;let se=t.floor(C,y,d+.46);if(se<d-1.2){P=!0;break}d=se}}if((P||M&&Math.hypot(C-D,y-v)>3.4)&&++H>1)return!0}return!1},t}var It=(n,e,t)=>n<e?e:n>t?t:n,nc=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ki=1.62;function fu(n){let e=n.camera,t=n.canvas,i=n.body,s={},a=new Map,r=new xe,o={mode:"map",speed:1,off:[0,0],want:[0,0]},l={x:-45,z:-5,y:2,az:-1.2,el:.72,d:560},h={...l},f=null,m=0,u=0,b=0,c={x:0,z:0,y:0,yaw:0,pitch:0,vx:0,vy:0,vz:0,swim:!1,fly:!1,fast:!1,on:!0,held:!1,want:0,late:0,sink:0,edge:0,wl:-99,s:0,bob:0,yo:0,fov:0},D=null,v=new Set,p=9,H=1900,X=(w,G)=>{let O=Math.cos(w.el),N=[Math.sin(w.az),-Math.cos(w.az)];return G.set(w.x-N[0]*O*w.d,w.y+Math.sin(w.el)*w.d,w.z-N[1]*O*w.d),G},T=(w,G,O)=>{G+=o.off[0],O+=o.off[1];let N=Math.tan(e.fov*Math.PI/360),Z=(G/innerWidth*2-1)*N*e.aspect,ee=(1-O/innerHeight*2)*N,J=X(w,r),A=Math.sin(w.az),z=Math.cos(w.az),Y=Math.sin(w.el),j=Math.cos(w.el),re=[A*j,-Y,-z*j],ne=[z,0,A],ae=[A*Y,j,-z*Y],pe=[re[0]+ne[0]*Z+ae[0]*ee,re[1]+ae[1]*ee,re[2]+ne[2]*Z+ae[2]*ee],he=(w.y-J.y)/pe[1];return(!(he>0)||he>w.d*3.2)&&(he=w.d*3.2/Math.hypot(...pe)),[J.x+pe[0]*he,J.z+pe[2]*he]},E=w=>{w.x=It(w.x,-620,560),w.z=It(w.z,-690,680),w.d=It(w.d,p,H),w.el=It(w.el,.1,Math.PI/2-5e-4)},C=(w,G,O)=>{let N=It(l.d*w,p,H);w=N/l.d;let Z=T(l,G,O);l.x=Z[0]+(l.x-Z[0])*w,l.z=Z[1]+(l.z-Z[1])*w,l.d=N,E(l),f=null},y=(w,G)=>{l.az+=w,l.el+=G,E(l),f=null},d=(w,G,O)=>{let N=O?e.fov/innerHeight*Math.PI/180*1.15:.0052;c.yaw+=w*N,c.pitch=It(c.pitch+G*N*(O?1:.68),-1.45,1.45),n.touched()},M=null,P=null;t.addEventListener("contextmenu",w=>w.preventDefault()),t.addEventListener("pointerdown",w=>{t.focus({preventScroll:!0}),w.pointerType!=="mouse"&&w.isPrimary&&a.clear();try{t.setPointerCapture(w.pointerId)}catch{}a.set(w.pointerId,{x:w.clientX,y:w.clientY,x0:w.clientX,y0:w.clientY,t:performance.now(),b:w.button,turn:w.button===2||w.button===1||w.shiftKey||w.ctrlKey||w.metaKey}),m=u=0,n.touched(),o.mode==="map"&&(f=null,Object.assign(l,{...h,y:l.y}),a.size===1&&(P={a:T(l,w.clientX,w.clientY)}),M=null)}),t.addEventListener("pointermove",w=>{let G=a.get(w.pointerId);if(!G)return;let O=w.clientX-G.x,N=w.clientY-G.y,Z=a.size===2?[...a.values()].map(ee=>({...ee})):null;if(G.x=w.clientX,G.y=w.clientY,n.touched(),o.mode!=="map"){d(O,N,w.pointerType==="mouse");return}if(a.size===1)if(G.turn)y(O*.0052,N*.0045);else{let ee=T(l,w.clientX,w.clientY),J=P.a[0]-ee[0],A=P.a[1]-ee[1];l.x+=J,l.z+=A,E(l);let z=performance.now(),Y=Math.max(z-(P.t||z-16),4)/1e3;P.t=z,m=m*.6+J/Y*.4,u=u*.6+A/Y*.4}else if(a.size===2){let[ee,J]=[...a.values()],[A,z]=Z;M||(M={k:null,x:(ee.x0+J.x0)/2,y:(ee.y0+J.y0)/2});let Y=[(ee.x+J.x)/2,(ee.y+J.y)/2],j=[(A.x+z.x)/2,(A.y+z.y)/2],re=Math.hypot(ee.x-J.x,ee.y-J.y),ne=Math.hypot(A.x-z.x,A.y-z.y);if(!M.k){let ae=[ee.x-ee.x0,ee.y-ee.y0],pe=[J.x-J.x0,J.y-J.y0],he=Math.hypot(...ae),_e=Math.hypot(...pe);if(Math.min(he,_e)>4||Math.max(he,_e)>24){let ve=ae[1]*pe[1]>0&&Math.abs(ae[1])>Math.abs(ae[0])*1.4&&Math.abs(pe[1])>Math.abs(pe[0])*1.4&&Math.abs(ae[1]-pe[1])<Math.max(Math.abs(ae[1]),Math.abs(pe[1]))*.7;M.k=ve?"tilt":"zoom"}}if(M.k==="tilt")y(0,(Y[1]-j[1])*.0055);else if(M.k==="zoom"){let ae=T(l,j[0],j[1]);C(ne/Math.max(re,1),Y[0],Y[1]);let pe=nc(Math.atan2(J.y-ee.y,J.x-ee.x)-Math.atan2(z.y-A.y,z.x-A.x)),he=T(l,Y[0],Y[1]);l.x+=ae[0]-he[0],l.z+=ae[1]-he[1];let _e=Math.cos(-pe),ve=Math.sin(-pe),ie=l.x-ae[0],Ee=l.z-ae[1];l.x=ae[0]+ie*_e-Ee*ve,l.z=ae[1]+ie*ve+Ee*_e,l.az-=pe,E(l)}}});let k=w=>{let G=a.get(w.pointerId);if(a.delete(w.pointerId),!!G)if(a.size===1){let O=[...a.values()][0];P={a:T(l,O.x,O.y)},m=u=0,M=null}else a.size||((performance.now()-(P?.t||0)>70||G.turn)&&(m=u=0),Math.hypot(w.clientX-G.x0,w.clientY-G.y0)<6&&performance.now()-G.t<350&&G.b===0&&w.type==="pointerup"&&(m=u=0,o.onTap?.(w.clientX,w.clientY)),P=null)};t.addEventListener("pointerup",k),t.addEventListener("pointercancel",k),t.addEventListener("wheel",w=>{if(w.preventDefault(),n.touched(),o.mode!=="map")return;let G=w.deltaMode===1?18:w.deltaMode===2?400:1;if(w.shiftKey&&!w.ctrlKey){y((w.deltaX||w.deltaY)*G*.003,0);return}C(Math.exp(It(w.deltaY*G*(w.ctrlKey?.011:.0016),-.6,.6)),w.clientX,w.clientY)},{passive:!1}),t.addEventListener("dblclick",w=>{o.mode==="map"&&C(.5,w.clientX,w.clientY)});let Q=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"");addEventListener("keydown",w=>{if(Q()||w.metaKey||w.altKey||w.ctrlKey||w.target.closest?.("dialog"))return;let G=w.code;if(!(/Arrow|Space/.test(G)&&w.target.closest?.("#panel"))){if(w.code==="KeyF"&&!w.repeat&&o.mode!=="float"){w.preventDefault(),o.fly();return}if(/^(Key[WASDQECR]|Arrow|Shift|Space|Equal|Minus|Numpad(Add|Subtract))/.test(G)){if(G==="Space"&&document.activeElement?.tagName==="BUTTON")return;s[G]=1,n.touched(),/Arrow|Space/.test(G)&&w.preventDefault()}}}),addEventListener("keyup",w=>{delete s[w.code],w.key==="Shift"&&(delete s.ShiftLeft,delete s.ShiftRight)}),addEventListener("blur",()=>{for(let w in s)delete s[w];a.clear(),D=null,v.clear(),P=null});let $=2.5,se=6.5,x=14,g=5.4,_=1.12,L=(w,G,O)=>{let N=i.floor(w,G,O+.46);return N>O+.02&&(i.roof(w,G,N+.9)<N+1.72||!i.clear(w,G,N+.46,N+1.72-.03,.2))?i.floor(w,G,O+.02):N},F=w=>{if(i.clear(c.x,c.z,w+.46,w+1.72-.03))return!0;if(!i.push(c.x,c.z,w+.46,w+1.72-.03))return!1;let G=i.at.x-c.x,O=i.at.z-c.z,N=Math.hypot(G,O);if(N>1.3)return!1;let Z=Math.min(1,.13/N);return c.x+=G*Z,c.z+=O*Z,!0},B=(w,G,O,N,Z,ee)=>{let J=Math.hypot(w,G)||1;for(let A of[.42,.6,.85,1.1]){let z=c.x+w/J*A,Y=c.z+G/J*A,j=i.floor(z,Y,O+1.05);if(j>N&&i.clear(z,Y,j+.46,j+1.72-.03)&&i.roof(z,Y,j+.9)>j+1.72)return c.edge+=Z,c.edge>(j>O+.45&&!ee?.35:.12)?(c.x=z,c.z=Y,c.yo=c.y-(j+Ki),c.swim=!1,c.on=!0,c.vy=0,c.vx=c.vz=0,c.edge=0,!0):!1}return c.edge=0,!1},R=(w,G,O)=>{let N=G,Z=O;D&&(N+=D[0],Z-=D[1]);let ee=Math.hypot(N,Z);ee>1&&(N/=ee,Z/=ee);let J=ee>.02,A=J&&(s.ShiftLeft||s.ShiftRight||o.run||D&&D[2]),z=Math.sin(c.yaw),Y=Math.cos(c.yaw),j=s.Space||v.has("up"),re=s.KeyC||v.has("down");if(c.fast=!!A&&!c.swim,c.fly){let me=(A?se:$)*2,Ae=Math.cos(c.pitch),Re=1-Math.exp(-w*9),ye=(-z*Z*Ae+Y*N)*me,Te=(-Y*Z*Ae-z*N)*me,De=Z*Math.sin(c.pitch)*me+((j||s.KeyE?1:0)-(re||s.KeyQ?1:0))*me*.8;c.vx+=(ye-c.vx)*Re,c.vz+=(Te-c.vz)*Re,c.vy+=(De-c.vy)*Re,c.x=It(c.x+c.vx*w,-556,556),c.z=It(c.z+c.vz*w,-636,636);let Ge=i.land(c.x,c.z).g+.4;c.y=It(c.y+c.vy*w,Ge,420),c.y===Ge&&c.vy<0&&(c.vy=0),c.yo=0,c.swim=!1,c.wl=-99;return}let ne=i.land(c.x,c.z);if(c.wl=ne.w,c.swim){let me=A?3.4:1.7,Ae=Math.cos(c.pitch),Re=c.y<ne.w-.3,ye=Z>0&&c.pitch<-.38,Te=Re?Ae:1,De=(-z*Z*Te+Y*N)*me,Ge=(-Y*Z*Te-z*N)*me,Ne=0;Z&&(Re||ye)&&(Ne+=Math.sin(c.pitch)*Z*me),(j||s.KeyE)&&(Ne+=1.6),(re||s.KeyQ)&&(Ne-=1.6);let[we,Ke]=n.river.near(c.x,c.z);if(Ke<18){let Ie=n.river.at(we),Ze=n.river.at(we+4),$e=Math.hypot(Ze.x-Ie.x,Ze.z-Ie.z)||1,at=.28*It(8/Math.max(Ie.w,3),.3,1.3)*(J?1:.6);De+=(Ze.x-Ie.x)/$e*at,Ge+=(Ze.z-Ie.z)/$e*at}c.sink>0&&(c.sink-=w,Ne+=c.vy,c.vy*=Math.exp(-w*3.2),c.sink<.6&&(Ne+=1.8));let je=Math.max(1,Math.ceil(Math.hypot(De,Ge)*w/.1));for(let Ie=0;Ie<je;Ie++){let Ze=c.x+De*w/je,$e=c.z+Ge*w/je;if(Math.abs(Ze)>556||Math.abs($e)>636)break;let at=i.land(Ze,$e);if(at.w<-20||at.g>c.y-.3||!i.push(Ze,$e,c.y-.35,c.y+.1))break;let ct=i.land(i.at.x,i.at.z);if(ct.w<-20||ct.g>c.y-.3)break;c.x=i.at.x,c.z=i.at.z}let it=i.land(c.x,c.z),fe=it.w>-20?it.w:ne.w,Oe=fe+.16,Se=c.y+Ne*w;Se>Oe-.22&&!re&&!s.KeyQ&&!ye&&!(c.sink>0)&&(Se+=(Oe-Se)*Math.min(1,w*4));let Be=i.roof(c.x,c.z,c.y-.1);Se=Math.min(Se,Oe,Be-.14),Se=Math.max(Se,i.floor(c.x,c.z,c.y-.2)+.35),c.y=Se,c.yo=0,c.wl=fe;let He=i.floor(c.x,c.z,c.y-.2);fe-He<_-.08&&Se>fe-.9&&i.clear(c.x,c.z,He+.46,He+1.72-.03)?(c.swim=!1,c.on=!0,c.vy=0,c.sink=0,c.yo=c.y-(He+Ki),c.vx=De,c.vz=Ge):J&&Se>fe-.6?B(-z*Z+Y*N,-Y*Z-z*N,fe,fe-_+.1,w,j):c.edge=0;return}let ae=c.y-Ki-c.yo,pe=ne.w-ae,he=(A?se:$)*(pe>.35?.55:1),_e=1-Math.exp(-w*(c.on?13:3.2)),ve=(-z*Z+Y*N)*he,ie=(-Y*Z-z*N)*he;(c.on||J)&&(c.vx+=(ve-c.vx)*_e,c.vz+=(ie-c.vz)*_e),j&&!c.held&&(c.want=.13),c.held=j,c.want-=w,c.late=c.on?.1:c.late-w,c.want>0&&c.late>0&&(c.vy=g,c.on=!1,c.late=c.want=0),c.on||(c.vy=Math.max(c.vy-x*w,-32)),c.level=Math.min(c.level??ae,ae);let Ee=c.x,Ue=c.z,q=Math.max(1,Math.ceil(Math.hypot(c.vx,c.vz)*w/.1)),S=(me,Ae)=>{if(me===c.x&&Ae===c.z||!i.push(me,Ae,ae+.46,ae+1.72-.03))return!1;let Re=i.at.x,ye=i.at.z;if(Math.hypot(Re-me,ye-Ae)>.3||Math.abs(Re)>556||Math.abs(ye)>636)return!1;let Te=i.land(Re,ye),De=c.on?L(Re,ye,ae):Te.g,Ge=c.on&&De>Te.g+.02&&i.floor(Re,ye,De+.01,.62)<De-.03;return Te.g>ae+.46+.3&&Te.w<Te.g||Ge&&De>ae+.002&&De>c.level+.04?!1:(c.on&&!Ge&&(c.level=De),c.x=Re,c.z=ye,c.on?De<ae-.46-.04?(c.on=!1,c.vy=0):(c.yo+=ae-De,ae=De):Te.g>ae&&(c.yo+=ae-Te.g,ae=Te.g,c.vy<=0&&(c.on=!0,c.vy=0)),!0)};for(let me=0;me<q;me++){let Ae=c.vx*w/q,Re=c.vz*w/q;if(!S(c.x+Ae,c.z+Re)&&!(Math.abs(Ae)>Math.abs(Re)?S(c.x+Ae,c.z)||S(c.x,c.z+Re):S(c.x,c.z+Re)||S(c.x+Ae,c.z)))break}let ce=Math.hypot(c.x-Ee,c.z-Ue);if(c.on&&J&&ne.w-ae>.25&&ce<Math.hypot(ve,ie)*w*.4){if(B(ve,ie,ne.w,ae+.46*.8,w,j))return}else c.edge=0;if(w>0){let me=1-Math.exp(-w*20);c.vx+=((c.x-Ee)/w-c.vx)*me,c.vz+=((c.z-Ue)/w-c.vz)*me}if(c.on){c.bob+=ce*2.6;let me=L(c.x,c.z,ae);if(me<ae-.46-.04)c.on=!1,c.vy=0;else{c.yo+=ae-me,ae=me,F(ae);let Ae=i.land(c.x,c.z).g;Ae>ae&&(c.yo+=ae-Ae,ae=Ae)}}else{let me=ae+c.vy*w;if(c.vy>0){let Ae=i.roof(c.x,c.z,ae+1.72-.35);me+1.72>Ae&&(me=Math.max(Math.min(me,Ae-1.72),Math.min(ae,me)),c.vy=0)}else{let Ae=L(c.x,c.z,ae);me<=Ae&&(c.yo+=ae-Ae,n.still||(c.yo+=It(c.vy*.013,-.22,0)),me=Ae,c.on=!0,c.vy=0)}!F(me)&&me>ae&&(me=ae,c.vy=0),ae=Math.max(me,i.land(c.x,c.z).g)}let ge=i.land(c.x,c.z);if(c.wl=ge.w,ge.w-ae>_&&ge.w-ge.g>_){let me=c.vy;c.y=ae+Ki+c.yo,c.swim=!0,c.on=!1,c.sink=me<-3?1.3:0,c.vy=me<-3?Math.max(me,-11)*.55:0,c.sink<=0&&(c.y=Math.max(c.y,ge.w-.2)),c.yo=0,c.y=Math.min(c.y,ge.w+.16);return}c.yo=Math.abs(c.yo)<.002?0:c.yo*Math.exp(-w*(c.on?11:7)),c.yo=It(c.yo,-1.1,1.4),c.y=ae+Ki+c.yo},I=()=>{c.vx=c.vz=c.vy=c.yo=0,c.on=!0,c.sink=c.edge=c.want=0,c.held=!0,c.late=.1},V=(w,G,O)=>{c.x=w,c.z=G;let N=i.land(w,G),Z=O??i.floor(w,G,n.under(w,G).g+.3);c.wl=N.w,c.swim=N.w-Z>_,c.y=c.swim?N.w+.16:Z+Ki,I()};o.fly=w=>{if(w=w===void 0?!(o.mode==="walk"&&c.fly):w,w){if(o.mode==="map"){let G=Math.max(n.hAt(h.x,h.z),1);c.x=It(h.x,-540,540),c.z=It(h.z,-620,620),c.y=G+It(h.d*.12,16,46),c.yaw=-h.az,c.pitch=-.24,I()}else o.mode==="float"&&(I(),c.y+=.6);c.fly=!0,c.swim=!1,o.mode="walk",c.vy=c.fly&&c.on?2:0,c.on=!1}else if(c.fly){c.fly=!1;let G=c.y-Ki,O=!n.blocked(c.x,c.z,.05)&&i.clear(c.x,c.z,G+.46,G+1.72-.03);if(O){let N=i.land(c.x,c.z);(N.w<-20||N.w-N.g<_)&&(O=i.leave(c.x,c.z,i.floor(c.x,c.z,G+.46)))}if(I(),!O){let N=i.land(c.x,c.z);if(N.w-N.g>_&&c.y<N.w+.3)O=!0;else{let Z=n.free(c.x,c.z);V(Z[0],Z[1],Z[2])}}O&&(c.on=!1,c.late=0)}o.onMode?.()},o.flyTo=(w,G,O,N={})=>{let Z=N.y??Math.max(n.hAt(w,G),1),ee={x:w,z:G,y:Z,d:O,az:N.az??l.az,el:N.el??(l.el>1.5?l.el:It(l.el,.55,.95))};ee.az=h.az+nc(ee.az-h.az);let J=Math.hypot(ee.x-h.x,ee.z-h.z);f={a:{...h},b:ee,t:0,T:N.now?.001:It(.9+J/420,1,2.6),h:It(J*.55,0,420)},Object.assign(l,ee),E(l),n.still&&(f.T=.001)},o.fit=(w,G,O={})=>{let N=o.off;o.off=o.want;let Z={x:0,z:0,y:2,az:O.az??l.az,el:O.el??(l.el>1.5?l.el:.95),d:60},ee=Math.tan(21*Math.PI/180),J=innerWidth/innerHeight;for(let ne of w)Z.x+=ne[0]/w.length,Z.z+=ne[1]/w.length;Z.y=Math.max(n.hAt(Z.x,Z.z),1);let A=new xe,z=()=>{let ne=X(Z,A),ae=Math.sin(Z.az),pe=Math.cos(Z.az),he=Math.sin(Z.el),_e=Math.cos(Z.el),ve=1e9,ie=-1e9,Ee=1e9,Ue=-1e9;for(let q of w){let S=q[0]-ne.x,ce=Math.max(n.hAt(q[0],q[1]),1)-ne.y,ge=q[1]-ne.z,me=Math.max(S*ae*_e-ce*he-ge*pe*_e,1),Ae=((S*pe+ge*ae)/(me*ee*J)+1)/2*innerWidth-o.off[0],Re=(1-(S*ae*he+ce*_e-ge*pe*he)/(me*ee))/2*innerHeight-o.off[1];ve=Math.min(ve,Ae),ie=Math.max(ie,Ae),Ee=Math.min(Ee,Re),Ue=Math.max(Ue,Re)}return[ve,Ee,ie,Ue]},Y=[(G[0]+G[2])/2,(G[1]+G[3])/2],j=Math.max(G[2]-G[0],60),re=Math.max(G[3]-G[1],60);for(let ne=0;ne<24;ne++){let ae=z(),pe=Math.max((ae[2]-ae[0])/j,(ae[3]-ae[1])/re);Z.d=It(Z.d*It(pe,.5,2),70,H),ae=z();let he=T(Z,(ae[0]+ae[2])/2,(ae[1]+ae[3])/2),_e=T(Z,Y[0],Y[1]);Z.x+=he[0]-_e[0],Z.z+=he[1]-_e[1]}o.off=N,o.flyTo(Z.x,Z.z,Z.d*1.03,{az:Z.az,el:Z.el,y:Z.y})},o.home=()=>innerWidth<innerHeight?o.flyTo(-20,40,980,{az:.5,el:.92,y:2}):o.flyTo(-45,-5,660,{az:-1.2,el:.72,y:2}),o.plan=()=>o.isPlan()?o.flyTo(l.x,l.z,l.d,{az:l.az,el:.72,y:l.y}):o.flyTo(l.x,l.z,l.d,{az:0,el:Math.PI/2,y:l.y}),o.isPlan=()=>l.el>1.5,o.north=()=>o.flyTo(l.x,l.z,l.d,{az:0,el:l.el,y:l.y}),o.zoom=w=>o.flyTo(l.x,l.z,It(l.d*w,p,H),{az:l.az,el:l.el,y:l.y}),o.walkAt=(w,G,O,N,Z)=>{w=It(w,-548,548),G=It(G,-628,628);let ee=n.under(w,G),J=Z&&ee.w-ee.g>.3&&i.clear(w,G,ee.w-.2,ee.w+.3)&&(ee.w-ee.g>_||i.stand(w,G)!==null)?[w,G]:n.free(w,G,Z);c.fly=!1,V(J[0],J[1],J[2]),c.yaw=O===void 0?-h.az:-Math.atan2(O-c.x,-(N-c.z)),c.pitch=Z?-.12:-.03,O!==void 0&&Math.hypot(O-c.x,N-c.z)<2&&(c.yaw=-h.az),o.mode="walk",m=u=0,o.onMode?.()},o.walk=()=>{if(c.fly&&o.mode==="walk"){o.fly(!1);return}if(o.mode==="map")o.walkAt(h.x,h.z);else if(o.mode==="float"){let w=i.land(c.x,c.z);if(w.w-w.g>_)V(c.x,c.z);else{let G=n.free(c.x,c.z);V(G[0],G[1],G[2])}o.mode="walk",o.onMode?.()}},o.float=w=>{c.fly=!1,o.mode="float",c.s=w??12,o.speed=1;let G=n.river.at(c.s),O=n.river.at(c.s+14);c.yaw=-Math.atan2(O.x-G.x,-(O.z-G.z)),c.hd=c.yaw,c.pitch=-.05,o.onMode?.()},o.toMap=()=>{if(o.mode==="map")return;let w=c.x,G=c.z,O=c.fly?It(c.y-n.hAt(w,G),0,400):0;c.fly=!1,o.mode="map",Object.assign(h,{x:w,z:G,y:Math.max(n.hAt(w,G),1),az:-c.yaw,el:O>12?.9:.35,d:Math.max(14,O*1.2)}),o.flyTo(w,G,Math.max(170,O*1.5),{az:-c.yaw,el:.7}),o.onMode?.()},o.stick=w=>{D=w,n.touched()},o.press=(w,G=!0)=>{w?G?v.add(w):v.delete(w):v.clear(),n.touched()},o.state=()=>o.mode==="map"?{x:h.x,z:h.z,az:h.az,d:h.d,el:h.el}:{x:c.x,z:c.z,az:-c.yaw,swim:c.swim,fly:o.mode==="walk"&&c.fly,air:o.mode==="walk"&&!c.on&&!c.swim&&!c.fly,h:c.y,under:o.wet,s:c.s},o.settled=()=>!f,o.goal=l,o.eye=c,o.hit=(w,G)=>T(h,w,G);let W=w=>w<.5?4*w*w*w:1-Math.pow(-2*w+2,3)/2;return o.update=w=>{let G=Math.min(w,.2);w=Math.min(w,.05);let O=!1,N=(s.KeyD||s.ArrowRight?1:0)-(s.KeyA||s.ArrowLeft?1:0),Z=(s.KeyW||s.ArrowUp?1:0)-(s.KeyS||s.ArrowDown?1:0);if(o.mode==="map"){if(N||Z){let Y=l.d*.75*w,j=Math.sin(l.az),re=Math.cos(l.az);l.x+=(re*N+j*Z)*Y,l.z+=(j*N-re*Z)*Y,E(l),f=null}if((s.KeyQ||s.KeyE)&&y(((s.KeyE?1:0)-(s.KeyQ?1:0))*w*1.3,0),(s.Equal||s.NumpadAdd)&&C(Math.exp(-w*1.5),innerWidth/2,innerHeight/2),(s.Minus||s.NumpadSubtract)&&C(Math.exp(w*1.5),innerWidth/2,innerHeight/2),!a.size&&Math.hypot(m,u)>l.d*.01){l.x+=m*w,l.z+=u*w;let Y=Math.exp(-w*5);m*=Y,u*=Y,E(l)}else a.size||(m=u=0);if(!f){let Y=Math.max(n.hAt(l.x,l.z),1);l.y+=(Y-l.y)*(1-Math.exp(-w*2.2))}if(f){f.t+=w/f.T;let Y=W(Math.min(f.t,1)),j=f.a,re=f.b;for(let ne of["x","z","y","az","el"])h[ne]=j[ne]+(re[ne]-j[ne])*Y;h.d=Math.exp(Math.log(j.d)+(Math.log(re.d)-Math.log(j.d))*Y)+f.h*Math.sin(Math.PI*Y)*.6,f.t>=1&&(f=null,Object.assign(h,l))}else{let Y=1-Math.exp(-w*(a.size?28:13));for(let j in l)h[j]+=(l[j]-h[j])*Y}X(h,e.position);let A=n.hAt(e.position.x,e.position.z)+1.6;if(e.position.y<A&&(e.position.y=A),h.el>1.45){let Y=[Math.sin(h.az),-Math.cos(h.az)];e.up.set(Y[0],0,Y[1])}else e.up.set(0,1,0);e.lookAt(h.x,h.y,h.z);let z=It((e.position.y-n.hAt(e.position.x,e.position.z))*.12,.25,12);e.near=z,e.fov=42,e.far=9e3,o.wet=!1}else if(o.mode==="walk"){for(let j=G;j>1e-6;j-=.034)R(Math.min(j,.034),N,Z);let A=c.fly||n.still?0:c.swim?Math.sin(n.time*1.7)*.035*(c.y>c.wl-.1?1:.4):Math.sin(c.bob)*.022;e.position.set(c.x,c.y+A,c.z),e.up.set(0,1,0),e.rotation.set(c.pitch,c.yaw,0,"YXZ"),e.near=.06,e.far=c.fly?9e3:7e3;let z=(innerWidth<innerHeight?72:62)+(c.fast&&!n.still?5:0);c.fov=c.fov?c.fov+(z-c.fov)*(1-Math.exp(-w*7)):z,e.fov=c.fov;let Y=i.land(c.x,c.z);o.wet=Y.w>-20&&e.position.y<Y.w-.015,o.level=Y.w>-20?Y.w:-99}else{let A=n.river.at(c.s),z=It(1.05*9/Math.max(A.w,4),.55,1.5)*o.speed;c.s+=z*w;let Y=o.rideEnd;c.s>=Y?(c.s=Y,o.done||(o.done=!0,o.onEnd?.())):o.done=!1;let j=n.river.at(c.s),re=n.river.at(c.s+10),ne=-Math.atan2(re.x-j.x,-(re.z-j.z)),ae=nc(ne-c.hd)*(1-Math.exp(-w*.9*Math.max(1,o.speed*.7)));c.hd+=ae,a.size||(c.yaw+=ae);let pe=Math.sin(c.s*.05)*Math.min(j.w*.22,2.2),he=-(re.z-j.z)/10,_e=(re.x-j.x)/10;c.x=j.x+he*pe,c.z=j.z+_e*pe,c.y=j.l+.78+Math.sin(n.time*1.3)*.03,e.position.set(c.x,c.y,c.z),e.up.set(0,1,0),e.rotation.set(c.pitch,c.yaw,Math.sin(n.time*.9)*.008,"YXZ"),e.near=.08,e.far=7e3,e.fov=innerWidth<innerHeight?74:64,o.wet=!1,o.level=j.l}let ee=1-Math.exp(-w*7),J=o.mode==="map"?o.want:[0,0];for(let A of[0,1])o.off[A]+=(J[A]-o.off[A])*ee,Math.abs(J[A]-o.off[A])<.5&&(o.off[A]=J[A]);return o.off[0]||o.off[1]?e.setViewOffset(innerWidth,innerHeight,o.off[0],o.off[1],innerWidth,innerHeight):e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld(),O},o}var We=(n,e,t,i,s,a,r={})=>({id:n,c:e,x:t,z:i,en:{n:s[0],t:a[0]},es:{n:s[1]||s[0],t:a[1]},...r}),Ua={water:["Water","Agua","#1b8fa3"],land:["On land","En tierra","#4f8a35"],food:["Food","Comida","#d2662b"],stay:["Stay and events","Hospedaje y eventos","#8a5aa8"],service:["Services and access","Servicios y accesos","#4a5f78"],infra:["Power and canals","Luz y canales","#2f5fd0"],nature:["Trees and animals","\xC1rboles y animales","#8a6412"],event:["Events","Eventos","#b3245f"]},Fa=[We("borbollon","water",-88,-331,["Borboll\xF3n"],["The spring. Around 6,700 litres of water come up here each second, at about 23\xA0\xB0C all year. The river starts at this pool, which is up to 6.4 m deep.","El manantial. Aqu\xED brotan unos 6,700 litros de agua por segundo, a unos 23\xA0\xB0C todo el a\xF1o. El r\xEDo empieza en esta poza, que llega a 6.4 m de profundidad."],{p:12,d:70}),We("brujo","water",-40,-201,["Rinc\xF3n Brujo"],["A bend of the river under the trees, between the spring and La Isla.","Un recodo del r\xEDo bajo los \xE1rboles, entre el manantial y La Isla."],{a:1,p:6,d:65}),We("chica","water",-2,-150,["Poza Chica"],["Wide, calm water beside La Isla. Up to 3 m deep.","Un tramo ancho y tranquilo junto a La Isla. Hasta 3 m de profundidad."],{a:1,p:10,d:85}),We("asoleadero","water",49,-72,["Asoleadero"],["A pale stone bank for lying in the sun, a little upstream of Poza Azul.","Una orilla de piedra clara para tomar el sol, un poco r\xEDo arriba de Poza Azul."],{p:6,d:55}),We("pozaazul","water",42,-27,["Poza Azul"],["The deep blue pool in the middle of the park. The park says it is up to 10 m deep. A 2026 study measured 8.5 m.","La poza azul al centro del parque. El parque dice que llega a 10 m de profundidad. Un estudio de 2026 midi\xF3 8.5 m."],{p:12,d:62}),We("infantil","water",-57,97,["Lago Infantil"],["A long, shallow lake for small children, always with an adult. Two slides stand in the water on artificial tree trunks.","Un lago largo y poco profundo para ni\xF1os peque\xF1os, siempre con un adulto. En el agua hay dos resbaladillas sobre troncos artificiales."],{p:9,d:100,k:"juegos resbaladilla tobogan slide playground ni\xF1os"}),We("familiar","water",-34,196,["Alberca familiar"],["Heated pool for all ages. Pools open Monday to Friday 9:00 to 20:00, Saturday 8:00 to 22:00, Sunday 8:00 to 20:00. A day pass ends at 18:00.","Alberca climatizada para todas las edades. Horario de albercas: lunes a viernes 9:00 a 20:00, s\xE1bado 8:00 a 22:00, domingo 8:00 a 20:00. El Daypass termina a las 18:00."],{p:9,d:60,k:"albercas pools swimming pool piscina"}),We("ninos","water",-87,208,["Small pool","Alberca chica"],["A small pool by the river bend.","Una alberca chica junto al recodo del r\xEDo."],{p:2,d:42,o:1,k:"albercas pools children ni\xF1os"}),We("mas16","water",25,243,["Alberca +16"],["Heated round pool with red umbrellas. The park marks it \u201C+16 a\xF1os\u201D. Food and drinks here come from the Mercadito. A day pass ends at 18:00.","Alberca redonda y climatizada con sombrillas rojas. El parque la marca como \u201C+16 a\xF1os\u201D. Aqu\xED la comida y las bebidas llegan del Mercadito. El Daypass termina a las 18:00."],{p:9,d:55,s:[33,245,24,241],k:"albercas pools adults adultos"}),We("estanque","water",-62,297,["Estanque"],["A narrow, still pond near Fuerte Bamb\xFA, with a small footbridge across it. It was once the fishing pond.","Un estanque angosto y quieto cerca de Fuerte Bamb\xFA, con un puente peque\xF1o. Antes se llamaba \u201CPesca recreativa\u201D."],{p:5,d:75,k:"pesca recreativa fishing"}),We("buceo","water",86,-14,["Diving","Buceo"],["Guided dives in the river and diving courses. A tour lasts about 1 hour with an instructor and all the gear, and costs 1,100 pesos a person.","Buceo guiado en el r\xEDo y cursos. El recorrido dura cerca de 1 hora con instructor y equipo, y cuesta $1,100 por persona."],{p:5,d:40}),We("rentas","water",84,-1,["Gear rental","Rentas"],["Rent water gear here in person, next to the Cafeter\xEDa and the Mini S\xFAper. There is no online rental. Lockers cost 80 pesos a day plus a 100 peso deposit, and phone lockers 55 (October 2026).","El equipo para el agua se renta aqu\xED en persona, junto a la Cafeter\xEDa y el Mini S\xFAper. No hay renta en l\xEDnea. Los lockers cuestan $80 por d\xEDa m\xE1s $100 de dep\xF3sito, y los de celular $55 (octubre de 2026)."],{p:6,d:40,k:"lockers casilleros kayak chaleco aletas"}),We("isla","land",-42,-146,["La Isla"],["Shaded ground between two arms of the river, closed to visitors. The park set it aside for plant research.","Terreno con sombra entre dos brazos del r\xEDo, cerrado a los visitantes. El parque lo reserv\xF3 para el estudio de las plantas."],{n:1,p:7,d:90}),We("spa","land",-18,-68,["Spa Nen\xFAfar"],["Massage and guided relaxation in a round pavilion. There was once a yoga spot between here and the river.","Masajes y relajaci\xF3n guiada en un pabell\xF3n redondo. Antes hab\xEDa un lugar de yoga entre el spa y el r\xEDo."],{p:7,d:45,k:"masaje massage yoga"}),We("viveros","land",-106,-166,["Viveros"],["Nursery and vegetable garden. The plants go to the gardens and to reforestation.","Vivero y huerto. De aqu\xED salen las plantas para los jardines y la reforestaci\xF3n."],{a:1,p:5,d:55}),We("futbol","land",-174,-3,["Football pitch","Cancha de f\xFAtbol"],["Grass pitch between the parking and the river.","Cancha de pasto entre el estacionamiento y el r\xEDo."],{p:6,d:95,s:[-164,-5,-146.7,-9],k:"cancha futbol soccer"}),We("basket","land",-88,180,["Basketball court","Cancha de b\xE1squetbol"],["A hard court beside the small pool.","Una cancha de piso firme junto a la alberca chica."],{p:1,d:42,o:1}),We("humedales","land",-350,393,["Humedales"],["Wetlands on the west side that shelter birds and other animals.","Humedales al poniente que dan refugio a aves y otros animales."],{n:1,p:6,d:140,s:[-350,431]}),We("prado","land",56,132,["Central lawn","Jard\xEDn central"],["The largest open lawn on the east bank.","El jard\xEDn abierto m\xE1s grande de la orilla oriente."],{p:3,d:110,o:1}),We("amates","food",67,33,["Los Amates"],["Restaurant for full meals under a high wooden roof. The park says people spend about 450 pesos each.","Restaurante de comida completa bajo un techo alto de madera. El parque calcula unos $450 por persona."],{p:8,d:48,k:"restaurante los amates restaurant"}),We("r_pozaazul","food",32,-9.5,["Restaurante Poza Azul"],["Light food on a terrace over the water. A large tree trunk stands inside the dining room. About 250 pesos a person.","Comida ligera en una terraza sobre el agua. Dentro del comedor hay un gran tronco. Unos $250 por persona."],{p:9,d:45,s:[27,-9,42,-26]}),We("cafeteria","food",84,-19,["Cafeter\xEDa"],["Coffee and snacks in the services building.","Caf\xE9 y antojos en el edificio de servicios."],{p:5,d:40}),We("mercadito","food",24,192,["Mercadito"],["Several food stalls under one white tent, between the two main pools.","Varios puestos de comida bajo una carpa blanca, entre las dos albercas principales."],{p:7,d:42}),We("hotel","stay",30,50,["Hotel Las Estacas"],["Rooms and suites from 3,875 pesos a night on weekdays. Arrive from 15:00, leave by 12:00.","Habitaciones y suites desde $3,875 por noche entre semana. Llegada desde las 15:00, salida a las 12:00."],{p:9,d:62}),We("glamping","stay",191,272,["Glamping"],["Furnished tents, each with its own bathroom and hot water. From 3,125 pesos for two on weekdays. The park also shows films outdoors on a portable screen, at least once on this lawn.","Tiendas de campa\xF1a amuebladas, cada una con ba\xF1o propio y agua caliente. Desde $3,125 para dos entre semana. El parque tambi\xE9n pone pel\xEDculas al aire libre en una pantalla port\xE1til, al menos una vez en este jard\xEDn."],{p:9,d:95,k:"cine movie pelicula bajo las estrellas"}),We("camping","stay",80,280,["Camping"],["Bring a tent. Daycamp covers a day in the park and a night: 860 pesos, or 615 under 1.25 m tall. The price changes with the date. Arrive between 8:00 and 21:00, leave by 18:00. Quiet from 23:00 to 7:00. There is a camping shop. Ask at the gate where it is. Older plans show a campfire ring here.","Trae tu casa de campa\xF1a. El Daycamp incluye un d\xEDa de parque y una noche: $860, o $615 si mides menos de 1.25 m. El precio cambia seg\xFAn la fecha. Entrada de 8:00 a 21:00, salida a las 18:00. Silencio de 23:00 a 7:00. Hay una tienda de campamento. Pregunta en la entrada d\xF3nde est\xE1. En planos antiguos hay aqu\xED un c\xEDrculo para fogatas."],{p:9,d:100,k:"camp shop tienda de campamento daycamp acampar tents fogata campfire"}),We("quinta","stay",-208,242,["Quinta Margarita"],["Tile-roofed houses around an oval lawn, with a pool of their own. For groups and schools, 980 pesos a person. Free under 90 cm tall.","Casas de teja alrededor de un jard\xEDn ovalado, con alberca propia. Para grupos y escuelas, $980 por persona. Gratis si mides menos de 90 cm."],{p:9,d:105,k:"quinta margaritas"}),We("fuerte","stay",-102,345,["Fuerte Bamb\xFA"],["Thatched houses around a garden, for groups. 925 pesos a person, 835 under 1.25 m tall, free under 90 cm.","Casas de palma alrededor de un jard\xEDn, para grupos. $925 por persona, $835 si mides menos de 1.25 m, gratis si mides menos de 90 cm."],{p:9,d:88}),We("salon_fb","stay",-164,311,["Sal\xF3n Fuerte Bamb\xFA"],["The half-round hall with the red roof, for meals and events. The park\u2019s Mexican Night dinner was here in September 2026.","El sal\xF3n de media luna con techo rojo, para comidas y eventos. Aqu\xED fue la cena de la Noche Mexicana en septiembre de 2026."],{p:5,d:55,o:1,k:"red roofed hall techo rojo noche mexicana salon"}),We("temazcal","land",-20,-79.5,["Temazcal"],["A sweat lodge: a low clay dome beside the lily pond, where steam and herbs warm the body. The spa offers it.","Una c\xFApula baja de barro junto al estanque de nen\xFAfares, con vapor y hierbas. Lo ofrece el spa."],{a:12,p:7,d:38,s:[-24,-76],k:"sweat lodge sauna vapor spa"}),We("bioestanque","water",-28,45,["Bioestanque"],["A dark, planted pond with a rock fountain in the middle. Until about 2023 it was the north end of the Lago Infantil. A low arched crossing now separates them.","Un estanque oscuro con plantas y una fuente de roca al centro. Hasta cerca de 2023 era el extremo norte del Lago Infantil. Ahora los separa un paso bajo con arco."],{p:6,d:52,s:[-38,57.6],k:"estanque biologico fuente rock fountain pond"}),We("peces","water",90,12,["Fish pond","Estanque de peces"],["A small pond with orange fish, beside the round toilet building.","Un estanque chico con peces anaranjados, junto a los ba\xF1os redondos."],{p:3,d:34,o:1,k:"koi carpas peces fish"}),We("comedor","stay",91,225,["Campers\u2019 dining shelter","Comedor de campamento"],["A long low roof with tables, shared by people who camp.","Un techo largo y bajo con mesas, para quienes acampan."],{a:15,p:4,d:45,k:"dining tables mesas comer campers"}),We("jardin_o","stay",-40,-26,["Jard\xEDn de la O"],["The paved garden with big trees where the Tlahuilli market stands. We placed it here from photos of the market. It could also be the terrace beside Los Amates.","El jard\xEDn con piso y \xE1rboles grandes donde se pone el mercado de Tlahuilli. Lo ubicamos aqu\xED por las fotos del mercado. Tambi\xE9n podr\xEDa ser la terraza junto a Los Amates."],{a:1,p:7,d:45,k:"mercado market tlahuilli jardin o"}),We("hamacas","stay",-64,266,["Jard\xEDn de las Hamacas"],["Open lawn by the south footbridge. Tlahuilli\u2019s workshops are here.","Jard\xEDn abierto junto al puente sur. Aqu\xED son los talleres de Tlahuilli."],{a:25,p:6,d:58,k:"hammock hammocks talleres workshops"}),We("limonar","land",14,362,["Jard\xEDn Limonar"],["The lemon orchard between Fuerte Bamb\xFA and the camping road. It was once called La Huerta.","El huerto de limones entre Fuerte Bamb\xFA y el camino del camping. Antes se llamaba La Huerta."],{a:45,p:4,d:110,s:[41.5,353],k:"huerta lemon orchard limones"}),We("ruso","land",-103,135,["Rinc\xF3n Ruso"],["A picnic corner with tables and grills by the river. The name is from the park\u2019s older maps.","Un rinc\xF3n para comer junto al r\xEDo, con mesas y asadores. El nombre viene de mapas anteriores del parque."],{a:20,p:4,d:50,k:"picnic asador grill barbecue mesas columpios"}),We("trapecio","water",-8,5,["Trapecio"],["A rope swing over the river, at the end of the suspension bridge. It is on an older map, so ask if it is still there.","Un columpio de cuerda sobre el r\xEDo, al final del puente colgante. Aparece en un mapa anterior, as\xED que pregunta si sigue ah\xED."],{a:1,p:2,d:38,s:[-13.5,12.5],k:"rope swing columpio cuerda"}),We("bar_amates","food",62,41,["Bar Los Amates"],["The restaurant\u2019s bar, under a second round roof beside it.","El bar del restaurante, bajo un segundo techo redondo a un lado."],{p:4,d:36,k:"bar drinks bebidas"}),We("jardin_ev","stay",-58,334,["Jard\xEDn de eventos"],["Round sandy clearing for weddings and events, beside Fuerte Bamb\xFA. It was once called Bodas.","Claro redondo de arena para bodas y eventos, junto a Fuerte Bamb\xFA. Antes se llamaba Bodas."],{a:20,p:6,d:62,s:[-70,334],k:"bodas weddings boda"}),We("salon","stay",65,188,["Sal\xF3n de usos m\xFAltiples"],["Thatched hall at the south end of the central lawn. It was once called Palapa Grande or Grupos.","Sal\xF3n de palma al sur del jard\xEDn central. Antes se llamaba Palapa Grande o Grupos."],{p:6,d:42,k:"palapa grande grupos hall"}),We("alb_fuerte","water",-26,430,["Fuerte Bamb\xFA pool","Alberca de Fuerte Bamb\xFA"],["A pool on its own lawn, south of the trees.","Una alberca con su propio jard\xEDn, al sur de los \xE1rboles."],{p:2,d:55,o:1,k:"albercas pools"}),We("acceso","service",-267,-270,["Main entrance","Acceso \xFAnico"],["The way in. Turn off the Jojutla to Yautepec road at the arch marked \u201CLas Estacas\u201D.","La \xFAnica entrada. Sal de la carretera Jojutla a Yautepec en el arco que dice \u201CLas Estacas\u201D."],{p:10,d:60}),We("estacionamiento","service",-182,-98,["Parking","Estacionamiento"],["Turn in at the \u201CLas Estacas\u201D arch. The ticket office is on the east side.","Entra por el arco que dice \u201CLas Estacas\u201D. La taquilla est\xE1 del lado oriente."],{p:5,d:120,s:[-157,-126,-185,-95],k:"cars autos coche car park"}),We("taquilla","service",-151,-143,["Ticket office","Taquilla"],["Day pass 585 pesos, or 370 under 1.25 m tall. The price changes with the date. The park opens 8:00 to 18:00 every day. Ask before you come between 12 and 15 February, when Bahidor\xE1 fills the park. Once you leave you cannot come back in.","Daypass $585, o $370 si mides menos de 1.25 m. El precio cambia seg\xFAn la fecha. El parque abre de 8:00 a 18:00 todos los d\xEDas. Pregunta antes de venir del 12 al 15 de febrero, cuando Bahidor\xE1 ocupa el parque. Si sales, ya no puedes volver a entrar."],{p:10,d:55,s:[-169,-150,-155,-143],k:"tickets boletos"}),We("cashless","service",66,2,["M\xF3dulo Cashless"],["Load money on a wristband and pay with it around the park. It is free and optional, and the smallest top-up is 100 pesos. Ask for what is left the day you leave. Money loaded by card goes back only to a Mexican bank account. Open Monday to Friday 9:00 to 17:30, Saturday 7:00 to 21:30, Sunday 7:00 to 17:30. The information desk, where you book weekend activities, was here in 2019.","Carga dinero en una pulsera y paga con ella en el parque. Es gratis y opcional, y la recarga m\xEDnima es de $100. El d\xEDa que te vayas, pide tu saldo. Lo que cargues con tarjeta solo se devuelve a una cuenta de banco mexicana. Abre de lunes a viernes de 9:00 a 17:30, s\xE1bado de 7:00 a 21:30 y domingo de 7:00 a 17:30. El m\xF3dulo de informes, donde se reservan las actividades de fin de semana, estaba aqu\xED en 2019."],{p:5,d:38,k:"wristband pulsera informes informacion information desk"}),We("minisuper","service",87,3,["Mini S\xFAper"],["Drinks, snacks and basics.","Bebidas, botanas y art\xEDculos b\xE1sicos."],{p:6,d:38}),We("enfermeria","service",86,-25,["First aid","Enfermer\xEDa"],["At the river end of the services building.","En el extremo del edificio de servicios que da al r\xEDo."],{p:5,d:38}),We("banos_pa","service",102,20,["Toilets, Poza Azul","Ba\xF1os Poza Azul"],["Toilets under the big round thatched roof.","Ba\xF1os bajo la gran palapa redonda."],{p:5,d:42}),We("banos_av","service",86,129,["Toilets, central lawn","Ba\xF1os \xE1rea verde"],["Toilets on the east side of the central lawn.","Ba\xF1os en el lado oriente del jard\xEDn central."],{p:5,d:42}),We("banos_camp","service",109,226,["Toilets, camping","Ba\xF1os de camping"],["Hot showers, toilets and changing rooms for campers. The campsite also has lockers. Wheelchair access, according to OpenStreetMap.","Regaderas con agua caliente, ba\xF1os y vestidores para campistas. El campamento tambi\xE9n tiene lockers. Con acceso para silla de ruedas, seg\xFAn OpenStreetMap."],{p:5,d:45,o:1}),We("estancia","service",-123,-91,["La Estancia, dogs","La Estancia, perros"],["Dogs stay here while you visit. Drop off and pick up 8:00 to 18:00, visit them until 21:30. First day 255 pesos. Bring the vaccination card.","Aqu\xED se quedan los perros mientras visitas el parque. Entrega y recogida de 8:00 a 18:00, visitas hasta las 21:30. Primer d\xEDa $255. Lleva la cartilla de vacunaci\xF3n."],{a:1,p:6,d:48}),We("puente1","service",-24,-7,["Suspension bridge","Puente colgante"],["Crosses the river between the path from the ticket office and the Lago Infantil. You enter through a round stone gate at one end and leave by a small arched door at the other. Lit at night.","Cruza el r\xEDo entre el camino de la taquilla y el lado del Lago Infantil. En un extremo hay un gran arco redondo de piedra y en el otro una puerta peque\xF1a. De noche se ilumina."],{p:8,d:42,o:1,k:"puente hamaca"}),We("puente2","service",-112,246,["South footbridge","Puente sur"],["Joins the pools with Quinta Margarita and Fuerte Bamb\xFA.","Une las albercas con Quinta Margarita y Fuerte Bamb\xFA."],{p:5,d:42,o:1}),We("muelle","service",59,-48,["River deck","Terraza de madera"],["A timber deck on the east bank, upstream of Poza Azul.","Una terraza de madera en la orilla oriente, r\xEDo arriba de Poza Azul."],{p:2,d:40,o:1}),We("servicio","service",113,140,["Service road","Calle de servicio"],["Paved road from the village side, with cars parked along it.","Calle pavimentada del lado del pueblo, con autos estacionados."],{n:1,p:1,d:90,o:1}),We("operacion","service",126,125,["Park buildings","Edificios del parque"],["Buildings east of the service road. We do not know what each one is for.","Edificios al oriente de la calle de servicio. No sabemos para qu\xE9 se usa cada uno."],{n:1,p:0,d:85,o:1}),We("porton","service",9,-221,["North gate","Port\xF3n norte"],["A gate on the old road along the hill. Visitors come in by the main entrance.","Un port\xF3n en el camino viejo junto al cerro. Los visitantes entran por el acceso \xFAnico."],{p:1,d:50,o:1,s:[4,-228,10.5,-218.5]}),We("sta_isabel","service",-166,-370,["Santa Isabel","Santa Isabel"],["A separate swimming park next door, with its own entrance.","Otro balneario, vecino y con su propia entrada."],{p:1,d:130,o:1}),We("luz","infra",-215,-60,["Power line","L\xEDnea el\xE9ctrica"],["The overhead cables that bring electricity across the park. They can be 25 m off, and we guessed where each pole stands.","Los cables que llevan la luz por el parque. Pueden variar 25 m y el lugar de cada poste es aproximado."],{p:4,d:420,n:1,ln:"luz",k:"electricidad cfe power cable"}),We("canal","infra",9,-186,["Irrigation canal","Canal de riego"],["A canal about 2 m wide along the foot of the hill. It takes spring water to the fields in the south. The gaps are under trees or the road.","Un canal de unos 2 m de ancho al pie del cerro. Lleva agua del manantial a los campos del sur. Los huecos quedan bajo \xE1rboles o bajo la calle."],{p:3,d:420,n:1,ln:"canal",k:"riego acequia"}),We("zanja","infra",-284,226,["Field ditch","Zanja del campo"],["Drains the fields west of Quinta Margarita toward the R\xEDo Yautepec.","Lleva el agua de los campos al poniente de Quinta Margarita hacia el R\xEDo Yautepec."],{p:2,d:380,n:1,ln:"zanja",k:"dren drenaje"}),We("compuertas","infra",38,655,["Las Compuertas"],["Gates that divide the river. Part goes to the R\xEDo Yautepec and most goes to the irrigation canal.","Compuertas que reparten el r\xEDo. Una parte va al R\xEDo Yautepec y casi toda al canal de riego."],{p:5,d:170,n:1,a:1,o:1}),We("aforo","infra",-111,78,["River gauge","Estaci\xF3n de aforo"],["The water commission has measured the river here since 1968. The average is 6,700 litres a second, and it hardly changes between seasons.","La Conagua mide el r\xEDo aqu\xED desde 1968. El promedio es de 6,700 litros por segundo y casi no cambia entre secas y lluvias."],{p:2,d:60,n:1,a:1,o:1,k:"conagua hidrometrica 18406"}),We("bomba","infra",-67,-358,["Old pump","Bomba antigua"],["In 1994 a pump and a gate here sent spring water to the fields. We do not know if they still work.","En 1994, una bomba y una compuerta mandaban de aqu\xED agua a los campos. No sabemos si a\xFAn funcionan."],{p:1,d:55,n:1,a:30,o:1}),We("nenufares","water",-46,-72,["Water lily pond","Estanque de nen\xFAfares"],["A dark pond covered in lilies beside the spa. Nen\xFAfar means water lily. Green herons and mud turtles have been seen here.","Un estanque oscuro cubierto de nen\xFAfares junto al spa. Aqu\xED se han visto garcitas verdes y tortugas casquito."],{a:1,p:6,d:52,k:"lirios lilies nymphaea garza heron tortuga turtle"}),We("ceiba","nature",-8,268,["Ceiba","Ceiba"],["A ceiba, the tree the Maya placed at the centre of the world. Its trunk is grey and its cotton-like fibre is called kapok.","Una ceiba, el \xE1rbol que los mayas pusieron en el centro del mundo. De sus frutos sale una fibra parecida al algod\xF3n."],{p:3,d:60,k:"pochote kapok"}),We("amate_am","nature",-5,-5,["Yellow amate","Amate amarillo"],["A fig tree with yellow bark, by the suspension bridge. Amate paper is made from the bark of trees like this one.","Una higuera de corteza amarilla, junto al puente colgante. El papel amate se hace con la corteza de \xE1rboles como este."],{p:3,d:42,k:"ficus petiolaris higuera fig"}),We("amate","nature",-111,214,["Amate","Amate"],["A large fig tree by the river bend. Bats and birds eat its small green figs.","Una higuera grande en la curva del r\xEDo. Los murci\xE9lagos y las aves comen sus higos verdes."],{p:3,d:55,k:"ficus insipida higuera fig"}),We("cuatecomate","nature",-216,-147,["Cuatecomate trees","Cuatecomates"],["Small trees in the car park. Their round, hard fruits grow straight from the trunk and are dried to make cups.","\xC1rboles bajos en el estacionamiento. Sus frutos redondos y duros salen del tronco y secos sirven de j\xEDcara."],{p:3,d:55,k:"crescentia alata jicara gourd"}),We("palmas","nature",24,-96,["Royal palms","Palmas reales"],["Tall palms with smooth grey trunks. They stand all along the river.","Palmas altas de tronco gris y liso. Hay a todo lo largo del r\xEDo."],{p:2,d:60,k:"roystonea palmera"}),We("iguana","nature",-68,-237,["Black iguanas","Iguanas negras"],["Black iguanas sun themselves on branches and walls along this stretch. They are native to Mexico and the law protects them.","Las iguanas negras toman el sol en ramas y muros de este tramo. Son propias de M\xE9xico y est\xE1n protegidas por la ley."],{a:1,p:3,d:55,k:"ctenosaura garrobo"}),We("mapaches","nature",36,40,["Raccoons","Mapaches"],["Raccoons come out near the hotel and the restaurants. The park says they roam more from July to December. Leave no food out.","Los mapaches salen cerca del hotel y los restaurantes. El parque avisa que andan m\xE1s de julio a diciembre. No dejes comida a la vista."],{a:1,p:2,d:45,k:"procyon mapache"}),We("martin","nature",-106,272,["Green kingfisher","Mart\xEDn pescador verde"],["A small green bird that dives for fish from low branches. Seen here in 2026.","Un ave verde y peque\xF1a que pesca a clavados desde ramas bajas. Se vio aqu\xED en 2026."],{a:1,p:2,d:45,k:"chloroceryle kingfisher ave bird"}),We("cacique","nature",68,-90,["Yellow-winged caciques","Caciques mexicanos"],["Black and yellow birds with a long crest. They weave hanging nests as long as an arm.","Aves negras y amarillas con una cresta larga. Tejen nidos colgantes tan largos como un brazo."],{a:1,p:2,d:55,k:"cassiculus calandria ave bird"}),We("chachalaca","nature",-69,-97,["Chachalacas","Chachalacas"],["Long-tailed brown birds that call in loud groups at dawn. This species lives only in western Mexico.","Aves caf\xE9s de cola larga que gritan en grupo al amanecer. Esta especie solo vive en el occidente de M\xE9xico."],{a:1,p:2,d:50,k:"ortalis ave bird"}),We("zambullidor","nature",-4,-182,["Least grebe","Zambullidor menor"],["A tiny diving bird with a golden eye. It goes under and comes up somewhere else.","Un ave peque\xF1a de ojo dorado que se sumerge y sale en otro lado."],{a:1,p:2,d:45,k:"tachybaptus pato buzo ave bird"})];var pu={title:["Las Estacas","Las Estacas"],sub:["Tlaltizap\xE1n, Morelos, Mexico","Tlaltizap\xE1n, Morelos, M\xE9xico"],find:["Find a place","Buscar un lugar"],view:["View","Vista"],parkl:["About Las Estacas","Sobre Las Estacas"],aboutsub:["How exact it is, and what is missing","Qu\xE9 tan exacto es y qu\xE9 falta"],tapel:["How far down the river you are. Drag to move.","Qu\xE9 tan lejos vas por el r\xEDo. Arrastra para moverte."],all:["All","Todo"],none:["No place with that name.","No hay un lugar con ese nombre."],air:["Map","Mapa"],planl:["Straight down, or tilted","Desde arriba, o inclinado"],walk:["Walk","Caminar"],fly:["Fly","Volar"],flyl:["God mode: fly at twice the speed, through walls and trees","Modo dios: vuela al doble de velocidad, a trav\xE9s de muros y \xE1rboles"],float:["Float","Flotar"],floatl:["Float down the river","Bajar flotando por el r\xEDo"],places:["Places","Lugares"],day:["Day","D\xEDa"],gold:["Late sun","Tarde"],night:["Night","Noche"],light:["Light","Luz"],labels:["Names","Nombres"],treesl:["Trees","\xC1rboles"],about:["About this map","Sobre este mapa"],close:["Close","Cerrar"],back:["Back","Volver"],north:["Turn north up","Girar al norte"],zin:["Zoom in","Acercar"],zout:["Zoom out","Alejar"],route:["Show the way","C\xF3mo llegar"],fromt:["min on foot from the ticket office","min a pie desde la taquilla"],fromh:["min on foot from here","min a pie desde aqu\xED"],fromw:["min on foot from where you were","min a pie desde donde estabas"],walkit:["Walk it","Caminar la ruta"],stand:["Stand here","Pararse aqu\xED"],swim:["Swim here","Nadar aqu\xED"],approx:["Approximate spot","Lugar aproximado"],rideEnd:["The river leaves the park here.","Aqu\xED el r\xEDo sale del parque."],events:["Events","Eventos"],allev:["All events","Todos los eventos"],evnone:["Nothing announced right now.","No hay nada anunciado por ahora."],evmap:["Show it on the map","Ver en el mapa"],evsee:["Back to the map","Volver al mapa"],evtick:["Tickets","Boletos"],evinfo:["Details","Detalles"],evoff:["Hide","Quitar"],evoffl:["Take this event off the map","Quitar este evento del mapa"],min:["min on foot","min a pie"],clear:["Hide the way","Quitar ruta"],stop:["Back to the map","Volver al mapa"],faster:["Faster","M\xE1s r\xE1pido"],slower:["Slower","M\xE1s lento"],dive:["Dive","Bucear"],up:["Up","Subir"],down:["Down","Bajar"],jump:["Jump","Saltar"],run:["Run","Correr"],fast:["Fast","R\xE1pido"],hAir:["Drag to move. Right-drag to turn. Scroll to zoom.","Arrastra para moverte. Bot\xF3n derecho para girar. Rueda para acercar."],hAirT:["One finger moves the map. Two fingers turn, tilt and zoom.","Un dedo mueve el mapa. Con dos giras, inclinas y acercas."],hWalk:["[W A S D] walk, [Shift] run, [Space] jump, [F] fly. Drag to look. Walk into the river to swim.","[W A S D] caminar, [Shift] correr, [Espacio] saltar, [F] volar. Arrastra para mirar. Entra al r\xEDo para nadar."],hWalkT:["Left thumb walks, right thumb looks. Walk into the river to swim.","Pulgar izquierdo para caminar, derecho para mirar. Entra al r\xEDo para nadar."],hFly:["[W A S D] fly where you look, [Shift] faster, [Space] up, [C] down, [F] back on your feet.","[W A S D] volar hacia donde miras, [Shift] m\xE1s r\xE1pido, [Espacio] subir, [C] bajar, [F] volver al suelo."],hFlyT:["You fly where you look, through walls and trees. Tap Walk to come down.","Vuelas hacia donde miras, a trav\xE9s de muros y \xE1rboles. Toca Caminar para bajar."],hSwim:["[C] dive, [Space] come up.","[C] bucear, [Espacio] subir."],hSwimT:["Press Dive to go under. Climb out anywhere along the bank.","Presiona Bucear para sumergirte. Sal por cualquier orilla."],hFloat:["The current carries you. Drag to look around.","La corriente te lleva. Arrastra para mirar."],load:["Loading the park","Cargando el parque"],slow:["Still loading. The map is about 9 MB.","Sigue cargando. El mapa pesa unos 9 MB."],nogl:["This browser cannot draw 3D maps. Try a current version of Safari, Chrome or Firefox.","Este navegador no puede dibujar mapas en 3D. Prueba con una versi\xF3n reciente de Safari, Chrome o Firefox."],fail:["The map did not finish loading. Check the connection and load it again.","El mapa no termin\xF3 de cargar. Revisa la conexi\xF3n y vuelve a cargarlo."],again:["Load again","Cargar otra vez"],lost:["The browser dropped the 3D picture.","El navegador perdi\xF3 la imagen 3D."],spring:["from the spring","desde el manantial"],off_site:["Official site and tickets","Sitio oficial y boletos"],guide0:["Events and how to organize one","Eventos y c\xF3mo organizar uno"],directions:["Directions by road","C\xF3mo llegar en auto"],hours:["Open every day, 8:00 to 18:00","Abierto todos los d\xEDas, 8:00 a 18:00"]},ic={en:'<p>This is an independent map. The park did not make it or check it. Prices and hours are from December 2026, in Mexican pesos. Check them before you go.</p><h2>How exact it is</h2><p>The river, ponds, pools, roads, paths and roofs are traced from the INEGI air photo, OpenStreetMap and satellite pictures from 2022 to 2026. Roofs and paths can be a few metres off. Most trees stand where the air photo shows a crown. The depths at Poza Azul (8.5 m) and the Borboll\xF3n (6.4 m) come from a 2026 study, and the 3 m at Poza Chica from the park.</p><p>Building heights, wall colours and furniture follow photos. Tents, tables, cars and power poles are placed by eye. So are the tree species, except about 20 trees that visitors recorded on iNaturalist. The ground level inside the park is an estimate, and so is the river bed between its deep pools.</p><p>The park\u2019s own map marks 36 places. We added the rest from older maps, old plans and photos. If a spot is approximate, its card says so.</p><h2>Not on the map</h2><ul><li>The Zona de la Cruz, where the light walk has its bonfire. It is probably downstream.</li><li>The camping shop.</li><li>Buried pipes and cables, tanks, transformers, gas tanks, the solar panels and the wastewater plant. No public map shows them. The park\u2019s maintenance team would know.</li><li>Two zip lines and some swings that are on older maps only.</li></ul><h2>Events</h2><p>Dates come from the park and the organizers, read on 28 December 2026. Bahidor\xE1 is set out as in February 2026, because the 2027 map is not out yet. Its stages, camps and stalls can be 20 m off.</p><h2>Sources</h2><p>INEGI, digital orthophoto, recoloured, and topographic map 1:50,000, sheet E14A69. \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors (ODbL). Copernicus DEM GLO-30, \xA9 DLR e.V. and Airbus Defence and Space GmbH, provided under Copernicus by the European Union and ESA. Esri World Imagery and its image providers, used only to trace what changed by 2026. <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 and 2017, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, cropped and recoloured here). Names, prices and events: <a href="https://lasestacas.com" target="_blank" rel="noopener">lasestacas.com</a>, <a href="https://bahidora.com" target="_blank" rel="noopener">bahidora.com</a>, <a href="https://www.triestacas.mx" target="_blank" rel="noopener">triestacas.mx</a>, <a href="https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719" target="_blank" rel="noopener">bodas.com.mx</a>. River flow and weather: CONAGUA. River depths: <a href="https://www.frontiersin.org/journals/fish-science/articles/10.3389/frish.2026.1952670/full" target="_blank" rel="noopener">Frontiers in Fish Science</a>, 2026. Animals and trees: observations by visitors on <a href="https://www.inaturalist.org" target="_blank" rel="noopener">iNaturalist</a>. <a href="licenses.txt" target="_blank">Software and font licences</a>.</p>',es:'<p>Este mapa es independiente. El parque no lo hizo ni lo revis\xF3. Los precios y horarios son de diciembre de 2026, en pesos mexicanos. Conf\xEDrmalos antes de ir.</p><h2>Qu\xE9 tan exacto es</h2><p>El r\xEDo, los estanques, las albercas, los caminos y los techos se trazaron con la ortofoto del INEGI, OpenStreetMap e im\xE1genes de sat\xE9lite de 2022 a 2026. Los techos y caminos pueden variar unos metros. La mayor\xEDa de los \xE1rboles est\xE1 donde la foto a\xE9rea muestra una copa. La profundidad de Poza Azul (8.5 m) y del Borboll\xF3n (6.4 m) es de un estudio de 2026, y la de Poza Chica (3 m) la da el parque.</p><p>La altura de los edificios, los colores y los muebles siguen fotos. Las casas de campa\xF1a, las mesas, los autos y los postes de luz est\xE1n puestos a ojo. Tambi\xE9n las especies de \xE1rboles, salvo unos 20 que los visitantes registraron en iNaturalist. El nivel del suelo es estimado, igual que el fondo del r\xEDo entre sus pozas.</p><p>El mapa del parque marca 36 lugares. Los dem\xE1s los agregamos de mapas anteriores, planos antiguos y fotos. Si el lugar es aproximado, su ficha lo dice.</p><h2>Lo que falta en el mapa</h2><ul><li>La Zona de la Cruz, donde el recorrido de luces tiene su fogata. Es probable que est\xE9 r\xEDo abajo.</li><li>La tienda de campamento.</li><li>Tuber\xEDas y cables enterrados, tanques, transformadores, tanques de gas, los paneles solares y la planta de tratamiento. Ning\xFAn mapa p\xFAblico los muestra. El equipo de mantenimiento del parque debe saberlo.</li><li>Dos tirolesas y algunos columpios que solo est\xE1n en mapas anteriores.</li></ul><h2>Eventos</h2><p>Las fechas son del parque y de los organizadores, le\xEDdas el 28 de diciembre de 2026. Bahidor\xE1 aparece como en febrero de 2026, porque el mapa de 2027 a\xFAn no sale. Sus escenarios, campamentos y puestos pueden variar 20 m.</p><h2>Fuentes</h2><p>INEGI, ortofoto digital, con el color ajustado, y carta topogr\xE1fica 1:50,000, hoja E14A69. \xA9 Colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL). Copernicus DEM GLO-30, \xA9 DLR e.V. y Airbus Defence and Space GmbH, provisto por la Uni\xF3n Europea y la ESA. Esri World Imagery y sus proveedores de im\xE1genes, usado solo para trazar lo que cambi\xF3 hasta 2026. <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> de EOX IT Services GmbH (contiene datos Copernicus Sentinel modificados de 2016 y 2017, <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, aqu\xED recortados y con el color ajustado). Nombres, precios y eventos: <a href="https://lasestacas.com" target="_blank" rel="noopener">lasestacas.com</a>, <a href="https://bahidora.com" target="_blank" rel="noopener">bahidora.com</a>, <a href="https://www.triestacas.mx" target="_blank" rel="noopener">triestacas.mx</a>, <a href="https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719" target="_blank" rel="noopener">bodas.com.mx</a>. Caudal del r\xEDo y clima: CONAGUA. Profundidad del r\xEDo: <a href="https://www.frontiersin.org/journals/fish-science/articles/10.3389/frish.2026.1952670/full" target="_blank" rel="noopener">Frontiers in Fish Science</a>, 2026. Animales y \xE1rboles: observaciones de visitantes en <a href="https://www.inaturalist.org" target="_blank" rel="noopener">iNaturalist</a>. <a href="licenses.txt" target="_blank">Licencias de programas y tipograf\xEDas</a>.</p>'};var mu=[{p:["A walk through the lit gardens after the park closes, with workshops, a concert around a bonfire and a night market.","Un recorrido por los jardines iluminados despu\xE9s del cierre del parque, con talleres, un concierto alrededor de una fogata y un mercado nocturno."]},{dl:[[["Ticket","Boleto"],["300 pesos, or 200 under 1.25 m tall. You need a day pass too. Included if you sleep in the park.","$300, o $200 si mides menos de 1.25 m. Tambi\xE9n necesitas entrada al parque. Incluido si te hospedas en el parque."]],[["Workshops","Talleres"],["18:00 to 20:30 in the Jard\xEDn de las Hamacas: wooden ornaments, scented candles and paper lanterns. Places are limited.","18:00 a 20:30 en el Jard\xEDn de las Hamacas: adornos de madera, velas arom\xE1ticas y faroles de papel. Cupo limitado."]],[["Concert","Concierto"],["20:00 to 22:00 at the Zona de la Cruz, acoustic, with a big bonfire.","20:00 a 22:00 en la Zona de la Cruz, ac\xFAstico, con una gran fogata."]],[["Market","Mercado"],["Grilled food, waffles, hot punch and mulled wine in the Jard\xEDn de la O, paid separately.","Parrilla, waffles, ponche y vino caliente en el Jard\xEDn de la O, con costo aparte."]],[["Lights","Luces"],["Tunnels of lit palms, the suspension bridge, and a Tunnel of Wishes.","T\xFAneles de palmas iluminadas, el puente colgante y un T\xFAnel de los Deseos."]]]},{p:["No walk on 24 or 31 December. No food or drink from outside. Bring a jacket.","No hay recorrido el 24 ni el 31 de diciembre. No se permiten alimentos ni bebidas de fuera. Trae chamarra."]},{src:["From lasestacas.com, December 2026. Buy online or at the M\xF3dulo Cashless, 9:00 to 17:00.","De lasestacas.com, diciembre de 2026. Compra en l\xEDnea o en el M\xF3dulo Cashless, de 9:00 a 17:00."]}],gu=[{p:["A race in the river, alone or as a relay. You swim up against the current and come back down with it.","Una carrera en el r\xEDo, individual o por relevos. Se nada contra la corriente y se regresa con ella."]},{dl:[[["3 km"],["Two laps up and one down. Relays of 2 or 3.","Dos vueltas a contracorriente y una a favor. Relevos de 2 o 3."]],[["5 km"],["Three laps up and two down. Relays of 2 to 5. Not for under 12s.","Tres vueltas a contracorriente y dos a favor. Relevos de 2 a 5. No para menores de 12 a\xF1os."]],[["Price","Precio"],["1,070 pesos a person, relays too. Sign up by 4 January at 23:59. Includes a cap, a medal, drinking water and timing.","$1,070 por persona, tambi\xE9n en relevos. Inscripci\xF3n hasta el 4 de enero a las 23:59. Incluye gorra, medalla, agua para beber y cronometraje."]],[["Morning","La ma\xF1ana"],["Gate 6:00. Check in 6:00 to 7:30. Briefing 7:45. First start 8:00. Out of the water by 10:30.","Entrada 6:00. Registro de 6:00 a 7:30. Junta previa 7:45. Primera salida 8:00. Fuera del agua a las 10:30."]],[["Friends and family","Acompa\xF1antes"],["Up to 3 people at 468 pesos, or 296 under 1.25 m tall. Online only, not at the gate.","Hasta 3 personas a $468, o $296 si miden menos de 1.25 m. Solo en l\xEDnea, no en taquilla."]],[["Discounts","Descuentos"],["30% off camping the night before, for the swimmer. Half price park entry on training days before the race, except around Easter. Show your race ticket and ID.","30% en camping la noche anterior, para quien compite. Mitad de precio en la entrada para entrenar antes de la carrera, salvo en Semana Santa y Pascua. Muestra tu boleto de la carrera y tu identificaci\xF3n."]]]},{src:["From lasestacas.com, December 2026. The park does not publish where a lap begins and ends. The line on the map is our estimate of one lap, about 1 km.","De lasestacas.com, diciembre de 2026. El parque no publica d\xF3nde empieza y termina cada vuelta. La l\xEDnea en el mapa es nuestro c\xE1lculo de una vuelta, cerca de 1 km."]}],No=[{p:["Three days of music and art by the river, the festival\u2019s 15th edition. For people aged 18 and over, with official ID. Only experienced swimmers may go in the water.","Tres d\xEDas de m\xFAsica y arte junto al r\xEDo, en la edici\xF3n 15 del festival. A partir de 18 a\xF1os, con identificaci\xF3n oficial. Al agua solo pueden entrar nadadores con experiencia."]},{h:["When you can enter","Horario de entrada"]},{dl:[[["Fri 12 Feb","Vie 12 feb"],["16:00 to 00:00. Music from 18:00.","16:00 a 00:00. M\xFAsica desde las 18:00."]],[["Sat 13 Feb","S\xE1b 13 feb"],["11:00 to 00:00.","11:00 a 00:00."]],[["Sun 14 Feb","Dom 14 feb"],["11:00 to 19:00.","11:00 a 19:00."]],[["3 days, with a tent or a bed inside","3 d\xEDas, con camping u hospedaje"],["From Friday 14:00. Out by Monday 10:00.","Desde el viernes a las 14:00. Salida el lunes a las 10:00."]],[["2 days, with a tent or a bed inside","2 d\xEDas, con camping u hospedaje"],["From Saturday 11:00. Out by Monday 10:00.","Desde el s\xE1bado a las 11:00. Salida el lunes a las 10:00."]]]},{more:["Who plays","Qui\xE9n toca"],in:[{dl:[[["Friday","Viernes"],["Dekmantel Soundsystem, Marcel Dettmann, Moxie b2b Jennifer Loveless, Octave One, Soul of Hex. Nyege Nyege with Arsenal Mikebe, ASNA, DJ Travella, Kampire and Sandunga.","Dekmantel Soundsystem, Marcel Dettmann, Moxie b2b Jennifer Loveless, Octave One, Soul of Hex. Nyege Nyege con Arsenal Mikebe, ASNA, DJ Travella, Kampire y Sandunga."]],[["Saturday, Sonorama","S\xE1bado, Sonorama"],"Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL, Fuensanta."],[["Saturday, El Cubo","S\xE1bado, El Cubo"],"Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S, Paurro."],[["Saturday, La Estaci\xF3n","S\xE1bado, La Estaci\xF3n"],"BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math, Orestes G\xF3mez."],[["Saturday, vinyl","S\xE1bado, vinilo"],["Coco Mar\xEDa and Siesta Records.","Coco Mar\xEDa y Siesta Records."]],[["Sunday","Domingo"],["Ricardo Villalobos closes. Francesco Del Garda, Acid Pauli, Flavien Berger, Channel One Sound System, Musas Sonideras, Lara Fein, Muallem, Se\xF1or Frog b2b MNTY, Victor.","Cierra Ricardo Villalobos. Francesco Del Garda, Acid Pauli, Flavien Berger, Channel One Sound System, Musas Sonideras, Lara Fein, Muallem, Se\xF1or Frog b2b MNTY, Victor."]]]},{p:["Set times are not out yet.","Los horarios a\xFAn no se publican."]}]},{more:["Tickets","Boletos"],in:[{dl:[[["3 days","3 d\xEDas"],["3,290 pesos","$3,290"]],[["2 days, Sat and Sun","2 d\xEDas, s\xE1b y dom"],["2,590 pesos","$2,590"]],[["Backstage, 3 or 2 days","Backstage, 3 o 2 d\xEDas"],["6,490 or 5,790 pesos","$6,490 o $5,790"]],[["3 days and Camp \xD3nix","3 d\xEDas y Camp \xD3nix"],["4,590 pesos","$4,590"]],[["3 days and Camp Zafiro","3 d\xEDas y Camp Zafiro"],["5,590 pesos","$5,590"]]]},{p:["You can enter and leave once a day. With a tent or a bed inside, once for the whole stay. The general ticket goes up in stages.","Puedes entrar y salir una vez al d\xEDa. Con camping u hospedaje, una vez en toda la estancia. El boleto general sube por etapas."]}]},{more:["Where to sleep","D\xF3nde dormir"],in:[{p:["You also need a festival ticket. \xD3nix and Zafiro are sold with one, for a little less.","Tambi\xE9n necesitas el boleto del festival. \xD3nix y Zafiro se venden junto con \xE9l, por un poco menos."]},{dl:[[["Camp Zafiro"],["2,490 pesos a person, with your own tent. In the middle of the park, with showers and a pool.","$2,490 por persona, con tu propia casa de campa\xF1a. En el centro del parque, con regaderas y alberca."]],[["Camp \xD3nix"],["1,490 pesos a person, then 1,690 when the first batch sells out, with your own tent. Next door in Santa Isabel, with its own pools and spring.","$1,490 por persona, y $1,690 al agotarse la primera etapa, con tu propia casa de campa\xF1a. Al lado, en Santa Isabel, con albercas y manantial propios."]],[["Team Camp"],["1,990 pesos a person for groups of 10 to 25, with your own tents, a lounge and a campfire.","$1,990 por persona para grupos de 10 a 25, con sus propias casas de campa\xF1a, sala y fogata."]],[["Amatista"],["Furnished tents. 19,900 pesos for 2 people, 29,900 for 4, for the whole stay.","Tiendas de campa\xF1a amuebladas. $19,900 para 2 personas, $29,900 para 4, toda la estancia."]],[["Nehir\xE1"],["The park\u2019s glamping. Sold out in October.","El glamping del parque. Se agot\xF3 en octubre."]],[["Hacienda Cocoyoc"],["Hotel 29 km away. From 9,990 pesos a room for 2 people and 2 nights, with a shuttle every 30 minutes. The festival\u2019s terms let hotel guests in and out only once, so ask before you book.","Hotel a 29 km. Desde $9,990 el cuarto para 2 personas y 2 noches, con transporte cada 30 minutos. Los t\xE9rminos del festival solo permiten una entrada y una salida a quien duerme en el hotel, as\xED que pregunta antes de reservar."]]]}]},{more:["Getting there","C\xF3mo llegar"],in:[{dl:[[["Festival bus","Autob\xFAs del festival"],["990 pesos return, from Mariano Escobedo 726 in Mexico City. Friday 13:00 to 16:00, Saturday 10:00 to 12:00. Back on Sunday at 1:00, 3:30, 6:00, 14:00 and 22:00, and Monday at 1:00 and 10:00. The terms say the pick-up point will be announced, so check it before you go.","$990 redondo, desde Mariano Escobedo 726 en la Ciudad de M\xE9xico. Viernes de 13:00 a 16:00, s\xE1bado de 10:00 a 12:00. Regreso el domingo a la 1:00, 3:30, 6:00, 14:00 y 22:00, y el lunes a la 1:00 y 10:00. Los t\xE9rminos dicen que el punto de salida se anunciar\xE1, as\xED que conf\xEDrmalo antes de ir."]],[["Car","Auto"],["Parking is 500 pesos a day, or 700 for the whole stay with a camping or glamping ticket. A car that leaves cannot come back on the same pass.","Estacionamiento a $500 por d\xEDa, o $700 toda la estancia con boleto de camping o glamping. Si el auto sale, no puede volver a entrar con el mismo pase."]]]}]},{more:["What to bring","Qu\xE9 llevar"],in:[{ul:[["Official ID and your tickets saved on the phone","Identificaci\xF3n oficial y los boletos guardados en el tel\xE9fono"],["An empty bottle that is not glass, for the free drinking water","Una botella vac\xEDa que no sea de vidrio, para el agua potable gratis"],["Swimsuit, quick-dry towel, eco-friendly sunscreen and repellent","Traje de ba\xF1o, toalla de secado r\xE1pido, bloqueador y repelente ecol\xF3gicos"],["Something warm. Days are hot and the early morning is very cold","Algo abrigador. De d\xEDa hace calor y la madrugada es muy fr\xEDa"],["Some cash. There is one cash machine","Algo de efectivo. Hay un solo cajero"],["The prescription for any medicine","La receta de tus medicinas"]]},{p:["Not allowed: food and drink, glass, aerosols, chairs, pets, drones, semi-professional cameras, glitter, flames or weapons. Tents only with a camping ticket.","No se permite: comida ni bebida, vidrio, aerosoles, sillas, mascotas, drones, c\xE1maras semiprofesionales, diamantina, fuego ni armas. Casas de campa\xF1a solo con boleto de camping."]}]},{more:["River and safety","R\xEDo y seguridad"],in:[{ul:[["The water is for experienced swimmers only. Stay out of the river from 18:00 to 8:30. Do not swim after alcohol or drugs.","El agua es solo para nadadores con experiencia. No se entra al r\xEDo de 18:00 a 8:30. No nades si tomaste alcohol o drogas."],["Do what the lifeguards say. Medical posts and ambulances work day and night.","Sigue las indicaciones de los guardavidas. Los puestos m\xE9dicos y las ambulancias trabajan d\xEDa y noche."],["Report harassment to any guard, staff member or information point.","Si hay acoso, avisa a cualquier guardia, persona del equipo o punto de informaci\xF3n."],["Most of the ground is flat. You can come in with a wheelchair or crutches.","Casi todo el terreno es plano. Se puede entrar con silla de ruedas y muletas."]]}]},{src:["From bahidora.com, November and December 2026. Prices are from the magazine Yaconic, 22 December. Check them before you pay.","De bahidora.com, noviembre y diciembre de 2026. Los precios son de la revista Yaconic, 22 de diciembre. Conf\xEDrmalos antes de pagar."]}],vu=[{p:["Dinner, bonfires and a DJ in a garden of the park. The theme this year is Alice in Wonderland. Only for people who sleep in the park that night.","Cena, fogatas y DJ en un jard\xEDn del parque. El tema de este a\xF1o es Alicia en el Pa\xEDs de las Maravillas. Solo para hu\xE9spedes de esa noche."]},{dl:[[["Price","Precio"],["2,300 pesos, or 1,999 under 1.25 m tall. The bed and the park entry are separate. Under 90 cm free, without a meal.","$2,300, o $1,999 si mides menos de 1.25 m. El hospedaje y la entrada al parque se pagan aparte. Menos de 90 cm gratis, sin cena."]],[["19:30"],["Welcome and tables. Tables seat 10 to 12 and are shared.","Bienvenida y mesas. Las mesas son compartidas, de 10 a 12 personas."]],[["20:00"],["Buffet dinner until 22:00.","Cena buffet hasta las 22:00."]],[["22:00"],["Bonfires until 2:00.","Fogatas hasta las 2:00."]],[["23:00"],["Quema del A\xF1o Viejo, the burning of the old year.","Quema del A\xF1o Viejo."]],[["00:00"],["Toast, then the DJ until 2:00.","Brindis y DJ hasta las 2:00."]]]},{p:["Dress is formal with a touch of fantasy. No corkage fee for wine you bring. Soft drinks from outside are not allowed, and the park bans glass, so ask how to bring the bottles. Dinner is outdoors, so bring something warm. Write to ventas@lasestacas.com early about allergies, children\u2019s meals or sitting together.","Vestimenta formal con un toque de fantas\xEDa. Descorche sin costo. No se permiten bebidas sin alcohol de fuera y el parque proh\xEDbe el vidrio, as\xED que pregunta c\xF3mo llevar las botellas. La cena es al aire libre, trae algo abrigador. Escribe con tiempo a ventas@lasestacas.com por alergias, men\xFA infantil o para sentarse juntos."]},{src:["From lasestacas.com, 28 December 2026. The park does not say which garden.","De lasestacas.com, 28 de diciembre de 2026. El parque no dice en cu\xE1l jard\xEDn."]}],xu=[{p:["Swim in the river, ride the park road, run on the grass.","Nado en el r\xEDo, bicicleta en la carretera del parque y carrera en el pasto."]},{dl:[[["Sat 23 Jan","S\xE1b 23 ene"],["Super sprint, sprint, sprint relays and the first half of the duo. First start 7:30.","S\xFAper sprint, sprint, relevos sprint y la primera mitad del d\xFAo. Primera salida 7:30."]],[["Sun 24 Jan","Dom 24 ene"],["Olympic, relays, the second half of the duo and the duathlon. First start 7:30.","Ol\xEDmpico, relevos, la segunda mitad del d\xFAo y el duatl\xF3n. Primera salida 7:30."]],[["Swim","Nado"],["Super sprint 345 m, down from Poza Chica. Sprint 750 m, down from the Borboll\xF3n. Olympic 1.4 km: from Poza Chica up to the Borboll\xF3n, down past the south footbridge, around the buoys and back up. Everyone gets out beside the football pitch.","S\xFAper sprint 345 m, r\xEDo abajo desde Poza Chica. Sprint 750 m, r\xEDo abajo desde el Borboll\xF3n. Ol\xEDmpico 1.4 km: de Poza Chica sube al Borboll\xF3n, baja hasta pasar el puente sur, da vuelta en las boyas y regresa r\xEDo arriba. Todos salen junto a la cancha de f\xFAtbol."]],[["Bringing your bike in","Ingreso de bicicletas"],["Saturday races: Friday 18:00 to 20:00, or Saturday 5:45 to 7:15. Olympic and duathlon: Saturday 18:00 to 20:00, or Sunday 5:45 to 7:15.","Carreras del s\xE1bado: viernes de 18:00 a 20:00 o s\xE1bado de 5:45 a 7:15. Ol\xEDmpico y duatl\xF3n: s\xE1bado de 18:00 a 20:00 o domingo de 5:45 a 7:15."]],[["Race kit","Kit"],["In Mexico City, at Deportes Mart\xED Eureka, 13:00 to 19:00. The site gives two dates, Wed 20 Jan and Thu 21 Jan, so ask first.","En la Ciudad de M\xE9xico, en Deportes Mart\xED Eureka, de 13:00 a 19:00. El sitio da dos fechas, mi\xE9 20 ene y jue 21 ene, as\xED que pregunta antes."]],[["Body marking","Marcaje"],["5:30 to 7:00, beside the ticket office. You need it before you go in.","De 5:30 a 7:00, junto a la taquilla. Es obligatorio antes de entrar."]],[["Road","Carretera"],["The road past the gate closes at 6:30. After that, come in through Ticum\xE1n.","La carretera frente a la entrada cierra a las 6:30. Despu\xE9s se llega solo por Ticum\xE1n."]]]},{go:["borbollon","chica","futbol"]},{links:[["https://www.triestacas.mx/copia-de-rutas-2",["Official routes","Rutas oficiales"]]]},{src:["From triestacas.mx, December 2026. Spots were read off the 2027 course maps and can be 10 to 30 m off.","De triestacas.mx, diciembre de 2026. Los lugares se leyeron de los planos de 2027 y pueden variar de 10 a 30 m."]}],zs=["Hours and price are not out yet.","A\xFAn no hay horario ni precio."],yu=(n,e)=>[{p:["A swim in the river after dark, with a light stick on each swimmer. "+n,"Nado en el r\xEDo de noche, con una barra luminosa para cada quien. "+e]},{p:["In September 2026 it was 1, 2 or 4 km with the current. It started at 18:30, cost 1,110 to 1,330 pesos and included a night of camping and a bonfire.","En septiembre de 2026 fue de 1, 2 o 4 km a favor de la corriente. Empez\xF3 a las 18:30, cost\xF3 de $1,110 a $1,330 e incluy\xF3 una noche de camping y fogata."]},{p:["There is no moon that evening. Hours and price are not out yet.","Esa noche no hay luna. A\xFAn no hay horario ni precio."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],_u=yu("Distances: 1, 2 and 4 km.","Distancias: 1, 2 y 4 km."),bu=yu("The park\u2019s list says 1 km and 750 m in the title and 1, 2 or 4 km in the text, so ask before you sign up.","La lista del parque dice 1 km y 750 m en el t\xEDtulo, y 1, 2 o 4 km en el texto. Pregunta antes de inscribirte."),Mu=[{p:["Three days of open water training for 18 swimmers, with and against the current, and a swim to the Borboll\xF3n. Run by the swim school Stop Excuses.","Tres d\xEDas de entrenamiento en aguas abiertas para 18 personas, a favor y contra la corriente, y un nado al Borboll\xF3n. Lo organiza la escuela Stop Excuses."]},{dl:[[["Price","Precio"],["1,700 pesos. Travel, food and your bed in the park are separate.","$1,700. El transporte, la comida y el hospedaje en el parque se pagan aparte."]],[["Bed","Hospedaje"],["You have to sleep in the park, because sessions start before it opens. The bed or tent price covers park entry.","Es obligatorio dormir en el parque, porque las sesiones empiezan antes de que abra. El hospedaje ya incluye la entrada."]],[["Level","Nivel"],["For people who swim crawl and breaststroke and can do 500 m to 1 km in a pool without stopping.","Para quien nada crol y pecho y puede hacer de 500 m a 1 km seguidos en alberca."]]]},{src:["From stopexcuses.com.mx, December 2026. The page gives the dates without a year. The weekdays fit 2027, so confirm before you pay.","De stopexcuses.com.mx, diciembre de 2026. La p\xE1gina da las fechas sin a\xF1o. Los d\xEDas de la semana coinciden con 2027, as\xED que confirma antes de pagar."]}],sc=[{p:["1 km against the current, or 750 m with it. "+zs[0]+" In 2026 the gate opened at 6:00, the first start was at 8:00 and it cost 915 to 1,070 pesos.","1 km contra la corriente o 750 m a favor. "+zs[1]+" En 2026 la entrada abri\xF3 a las 6:00, la primera salida fue a las 8:00 y cost\xF3 de $915 a $1,070."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],wu=[{p:["3 or 5 km in the river, alone or as a relay, like the race in January. "+zs[0]+" In 2026 the gate opened at 6:00, the first start was at 8:00 and it cost 915 to 1,070 pesos.","3 o 5 km en el r\xEDo, individual o por relevos, como la carrera de enero. "+zs[1]+" En 2026 la entrada abri\xF3 a las 6:00, la primera salida fue a las 8:00 y cost\xF3 de $915 a $1,070."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],ac=[{p:["Swim 1 km in the river, then run 5 km. Alone or as a relay. "+zs[0]+" In November 2026 the gate opened at 6:00 and the first start was at 8:00.","Nado de 1 km en el r\xEDo y carrera de 5 km. Individual o por relevos. "+zs[1]+" En noviembre de 2026 la entrada abri\xF3 a las 6:00 y la primera salida fue a las 8:00."]},{src:["Date from lasestacas.com, December 2026.","Fecha de lasestacas.com, diciembre de 2026."]}],Su=[{more:["Massage and temazcal","Masaje y temazcal"],in:[{dl:[[["Massage","Masaje"],["990 pesos for 30 minutes","$990 por 30 minutos"]],[["Temazcal","Temazcal"],["990 pesos for about 50 minutes, in groups of 5 to 18","$990 por unos 50 minutos, en grupos de 5 a 18"]]]},{p:["Book both ahead. The hour is on your QR ticket. Where the tents will be is not out yet.","Se reservan antes. La hora viene en tu boleto QR. A\xFAn no se publica d\xF3nde estar\xE1n."]}]},{more:["Weather and light","Clima y luz"],in:[{p:["Days reach 32 to 34\xA0\xB0C and nights drop to about 12\xA0\xB0C. Since 2013 it has rained only at the 2024 festival. The sun goes behind the hills at about 18:10 and sets at 18:36. A half moon sets around midnight on Friday and at 1:00 on Sunday morning.","De d\xEDa hace de 32 a 34\xA0\xB0C y de noche baja a unos 12\xA0\xB0C. Desde 2013, solo llovi\xF3 en el festival de 2024. El sol se esconde tras los cerros cerca de las 18:10 y se pone a las 18:36. La media luna se mete el viernes cerca de medianoche y la madrugada del domingo a la 1:00."]}]},{more:["Past years","A\xF1os anteriores"],in:[{dl:[[["2026"],"Four Tet, Kings of Convenience, Paloma Morphy, BB Trickz"],[["2025"],"Jeff Mills, Ca7riel y Paco Amoroso, Kaytranada, Floating Points"],[["2024"],"Africa Express con Damon Albarn, Bonobo, Fatoumata Diawara, Flying Lotus"],[["2023"],"Little Dragon, Kokoroko, Hiatus Kaiyote"],[["2022"],"James Blake, Kings of Convenience, Koffee, Moodymann"],[["2020"],"Erykah Badu, Sister Nancy, Masters At Work"],[["2019"],"Blood Orange, Roosevelt, Honey Dijon"],[["2018"],"Kamasi Washington, Ariel Pink, Mount Kimbie"],[["2017"],"Mac Miller, Kali Uchis, Mad Professor"],[["2016"],"BadBadNotGood, Rhye, The Internet"],[["2015"],"De La Soul, Modeselektor"],[["2014"],"Kaytranada, Tokimonsta, Bomba Est\xE9reo"],[["2013"],"CocoRosie, Gold Panda"]]}]}],Tu=[{h:["The name","El nombre"]},{p:["Estacas are stakes. People drove them into the river bank to raise the water and send it to the fields.","Las estacas se clavaban en la orilla del r\xEDo para subir el agua y llevarla a los campos."]},{h:["1941"]},{p:["This was the orchard of the hacienda of Temilpa. Julio Calder\xF3n Fuentes bought it around 1940 and opened it to bathers in 1941. His family still runs it, now in the fourth generation.","Aqu\xED estaba la huerta de la hacienda de Temilpa. Julio Calder\xF3n Fuentes la compr\xF3 cerca de 1940 y la abri\xF3 a los ba\xF1istas en 1941. Su familia la maneja todav\xEDa, ya en la cuarta generaci\xF3n."]},{h:["Tarzan at Poza Azul","Tarz\xE1n en Poza Azul"]},{p:["The NBC series Tarzan filmed here between 1966 and 1968. In one episode, shown on 12 January 1968, Diana Ross and The Supremes play three nuns. The series Sheena, Queen of the Jungle had filmed here ten years before.","La serie Tarz\xE1n de la NBC film\xF3 aqu\xED entre 1966 y 1968. En un episodio del 12 de enero de 1968, Diana Ross y The Supremes hacen de tres monjas. Diez a\xF1os antes se film\xF3 aqu\xED la serie Sheena, reina de la selva."]},{go:["pozaazul"]},{h:["An Olympic champion","Un campe\xF3n ol\xEDmpico"]},{p:["Felipe \u201CEl Tibio\u201D Mu\xF1oz trained in this river before he won gold in Mexico City in 1968, according to El Universal.","Felipe \u201CEl Tibio\u201D Mu\xF1oz entren\xF3 en este r\xEDo antes de ganar el oro en M\xE9xico 1968, seg\xFAn El Universal."]},{h:["Swimming up the river","Nadar contra la corriente"]},{p:["The Marat\xF3n Contracorriente has crossed the park each February for more than 20 years. Swimmers climb about 1 km to the Borboll\xF3n. The record reported in 2018 was 9 minutes 8 seconds.","El Marat\xF3n Contracorriente cruza el parque cada febrero desde hace m\xE1s de 20 a\xF1os. Se sube cerca de 1 km hasta el Borboll\xF3n. El r\xE9cord que se public\xF3 en 2018 fue de 9 minutos 8 segundos."]},{go:["borbollon"]},{h:["Protected since 1998","Protegida desde 1998"]},{p:["The state made the hills and springs a nature reserve of 652 hectares. The park is 24 of them.","El estado declar\xF3 reserva natural 652 hect\xE1reas de cerros y manantiales. El parque ocupa 24."]},{src:["From M\xE9xico Desconocido, El Financiero, Diario de Morelos, El Universal and the state decree.","De M\xE9xico Desconocido, El Financiero, Diario de Morelos, El Universal y el decreto estatal."]}];var Ct=(n,e,t,i,s,a={})=>({id:n,c:"event",x:e,z:t,en:{n:i[0],t:s?s[0]:""},es:{n:i[1]||i[0],t:s?s[1]:""},a:1,p:3,d:70,...a}),Wg=[[-16,136],[-6,166],[20,196],[60,206],[84,196],[84,169],[102,152],[90,96],[80,74],[30,74],[16,80],[-4,102]],qg=[[20,262],[4,256],[8,274],[41,281],[78,324],[104,300],[112,262],[86,232],[46,244]],Xg=[[84,338],[72,384],[68,414],[98,411],[110,418],[236,379],[222,330],[150,340],[112,322]],Yg=[[-212,60],[-192,84],[-164,84],[-78,-6],[-72,-22],[-96,-60],[-112,-55],[-154,-54],[-194,-44],[-202,-44],[-210,-20],[-201,48]],$g=[[-168,-232],[-112,-222],[-98,-224],[-96,-238],[-120,-288],[-126,-300],[-160,-292]],Zg=[[-164,-372],[-162,-452],[-184,-452],[-200,-452],[-206,-430],[-214,-420],[-208,-409],[-214,-392],[-206,-372]],Au={stages:[{id:"sonorama",x:-441,z:305,w:20,d:11,h:9,r:-139,big:1,hue:0,foh:26},{id:"cubo",x:-303,z:337,w:12,d:10,h:7,r:180,kind:"cube",hue:3},{id:"estacion",x:-197,z:188,w:10,d:6,h:4.2,r:-156,hue:2},{id:"madriguera",x:-345,z:102,w:11,d:8,h:5,r:-37,kind:"den",hue:4},{id:"paradisio",x:-93,z:162,w:6,d:4,h:3,r:-90,hue:1},{id:"medula",x:34,z:315,w:7,d:5,h:3.2,r:120,hue:3}],camps:[{id:"zafiro",p:Wg,r:-15,gap:5.4,max:260},{id:"zafiro2",p:qg,r:-20,gap:5.4,max:170},{id:"campa",p:Xg,r:-16,gap:5.4,max:330},{id:"amatista",p:Yg,r:4,gap:8.4,max:130,bell:1},{id:"teamcamp",p:$g,r:14,gap:5.6,max:70},{id:"onix",p:Zg,r:4,gap:5.4,max:120}],cars:[{id:"autos",p:[[-388,-22],[-380,44],[-330,48],[-236,38],[-232,8],[-238,-40],[-310,-34]],r:-6,max:560},{id:"autos2",p:[[-392,-108],[-347,-108],[-347,-58],[-386,-52]],r:-6,max:90},{id:"autos3",p:[[-329,-108],[-244,-108],[-262,-78],[-329,-58]],r:-6,max:130}],gates:[{x:-139,z:-146,r:20,w:8,hue:0},{x:-268,z:-274,r:38,w:8,hue:2}],fires:[{x:-421,z:249},{x:-317,z:297},{x:-184,z:122},{x:-107,z:-22},{x:-175,z:-275}],stalls:[{x:-440,z:222,r:0,n:6,hue:1},{x:-303,z:266,r:0,n:5,hue:3},{x:-150,z:176,r:80,n:7,hue:2},{x:-104,z:122,r:60,n:3,hue:0},{x:-196,z:-38,r:0,n:4,hue:4},{x:-146,z:88,r:70,n:5,hue:3},{x:4,z:10,r:30,n:3,hue:1},{x:-279,z:296,r:90,n:2,hue:4},{x:-358,z:68,r:10,n:2,hue:2}],cabins:[{x:-410,z:216,r:0,n:9},{x:-384,z:350,r:180,n:9},{x:-336,z:300,r:90,n:8},{x:-372,z:70,r:0,n:4},{x:-213,z:94,r:90,n:9},{x:-146,z:243,r:60,n:5},{x:-158,z:-54,r:0,n:8},{x:-107,z:-58,r:0,n:4},{x:209,z:330,r:-75,n:8},{x:-190,z:-392,r:90,n:6},{x:-204,z:-250,r:0,n:5}],aid:[{x:-426,z:228,r:0},{x:-292,z:252,r:0},{x:-206,z:58,r:90},{x:-154,z:124,r:80},{x:96,z:203,r:0},{x:87,z:-41,r:-60},{x:-145,z:-344,r:0}],paths:[{w:4,p:[[-139,-140],[-122,-112],[-104,-86],[-90,-50],[-76,-14],[-92,16],[-122,52],[-146,82],[-158,122],[-164,164],[-168,196]]},{w:5,p:[[-160,128],[-196,112],[-240,94],[-290,92],[-336,92]]},{w:5,p:[[-338,112],[-346,140],[-346,196],[-330,238],[-312,272]]},{w:5,p:[[-346,200],[-378,222],[-404,250],[-414,276]]}],keep:[[-420,270,44],[-303,300,34],[-185,160,30]]},si=(n,e,t,i,s)=>i.map(([a,r,o,l],h)=>Ct(n+(h+1),a,r,[`${e[0]}, ${o}`,`${e[1]}, ${l||o}`],t,s)),Eu=[Ct("sonorama",-441,305,["Sonorama"],["The main stage, for the big bands. On Saturday 13 February 2027: Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL and Fuensanta.","El escenario principal, para los nombres m\xE1s conocidos. El s\xE1bado 13 de febrero de 2027: Mochakk, Thundercat, Tokischa, RY X, Nu Genea, Brunello, A.CHAL y Fuensanta."],{p:12,d:110}),Ct("cubo",-303,337,["El Cubo"],["The open-air club, for house and techno. On Saturday 13 February 2027: Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S and Paurro.","El club al aire libre, para house y techno. El s\xE1bado 13 de febrero de 2027: Avalon Emerson, DJ Nobu, Gilles Peterson, HAAi, Milow, Omar S y Paurro."],{p:11,d:90}),Ct("estacion",-197,188,["La Estaci\xF3n"],["Cumbia, pop, neoperreo and Afro-Caribbean rhythms. On Saturday 13 February 2027: BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math and Orestes G\xF3mez.","Cumbia, pop, neoperreo y ritmos afrocaribe\xF1os. El s\xE1bado 13 de febrero de 2027: BADSISTA, Daoud, Immasoul, La Corea\xF1era, Los Thuthanaka, Marie Davidson, Matias Aguayo, Meth Math y Orestes G\xF3mez."],{p:11,d:85}),Ct("paradisio",-93,162,["Paradisio"],["Vinyl only, in the trees, by day.","Solo vinilo, entre los \xE1rboles, de d\xEDa."],{p:10,d:60}),Ct("madriguera",-345,102,["La Madriguera"],["A small stage that ran until 4:00 in 2026. It is not on the 2027 list of stages.","Un escenario chico que sigui\xF3 hasta las 4:00 en 2026. No est\xE1 en la lista de escenarios de 2027."],{p:7,d:70}),Ct("silent",-321,104,["Silent party"],["Dancing with headphones, in 2026.","Baile con aud\xEDfonos, en 2026."],{p:4,d:60}),Ct("medula",34,315,["M\xE9dula"],["Short films, performance, life drawing and workshops beside the river. In 2026 it ran from 14:00, Saturday until 1:00 and Sunday until 22:00.","Cortometrajes, performance, dibujo de modelo y talleres junto al r\xEDo. En 2026 abri\xF3 desde las 14:00, el s\xE1bado hasta la 1:00 y el domingo hasta las 22:00."],{p:6,d:60}),Ct("islab",-43,326,["Isla B"],["In 2026, on Saturday and Sunday: meditation at 8:00, breathwork at 9:00, yoga at 10:15, then dance, drums and a concert until 18:00.","En 2026, s\xE1bado y domingo: meditaci\xF3n a las 8:00, respiraci\xF3n a las 9:00, yoga a las 10:15, y luego danza, tambores y un concierto hasta las 18:00."],{p:7,d:60}),Ct("spahidora",-37,-74,["Spahidor\xE1"],["Massage. In 2027, 30 minutes cost 990 pesos and you book ahead.","Masajes. En 2027, 30 minutos cuestan $990 y se reservan antes."],{p:6,d:55}),Ct("recreo",5,8,["El Recreo"],["A food court under the trees, with juggling, magic and tarot in 2026.","Comedor bajo los \xE1rboles, con malabares, magia y tarot en 2026."],{p:5,d:55}),Ct("fmercadito",-146,88,["Festival market","Mercadito del festival"],["Clothes, jewellery and hair. In 2027: Friday 18:00 to 22:00, Saturday 11:00 to 22:00, Sunday 11:00 to 17:00.","Ropa, joyer\xEDa y peinados. En 2027: viernes de 18:00 a 22:00, s\xE1bado de 11:00 a 22:00, domingo de 11:00 a 17:00."],{p:5,d:60}),Ct("fcomedor",-156,178,["Comedor"],["Food stalls and long tables by the river.","Puestos de comida y mesas largas junto al r\xEDo."],{p:6,d:65}),Ct("zafiro",55,203,["Camp Zafiro"],["Your own tent on the central lawn, with showers, toilets and a pool close by. 2,490 pesos a person in 2027.","Tu propia casa de campa\xF1a en el jard\xEDn central, con regaderas, ba\xF1os y alberca cerca. $2,490 por persona en 2027."],{p:9,d:130}),Ct("campa",150,372,["Camp A"],["Tents in 2026. The 2027 list of camps does not name it.","Casas de campa\xF1a en 2026. No aparece en la lista de campamentos de 2027."],{p:6,d:120}),Ct("nehira",192,283,["Nehir\xE1"],["The park\u2019s glamping tents. Sold out for 2027.","El glamping del parque. Agotado para 2027."],{p:7,d:90}),Ct("amatista",-140,-4,["Amatista"],["Furnished tents on the football pitch, with a campfire. 19,900 pesos for 2 people or 29,900 for 4, for the whole festival in 2027.","Tiendas de campa\xF1a amuebladas en la cancha de f\xFAtbol, con fogata. $19,900 para 2 personas o $29,900 para 4, todo el festival de 2027."],{p:8,d:120}),Ct("teamcamp",-130,-256,["Team Camp"],["For groups of 10 to 25, with 8 m\xB2 a person. 1,990 pesos each in 2027, with your own tents.","Para grupos de 10 a 25, con 8 m\xB2 por persona. $1,990 cada quien en 2027, con sus propias casas de campa\xF1a."],{p:7,d:90}),Ct("onix",-186,-412,["Camp \xD3nix"],["Your own tent next door in Santa Isabel, with its pools and spring. 1,490 or 1,690 pesos a person in 2027.","Tu propia casa de campa\xF1a, al lado, en Santa Isabel, con sus albercas y su manantial. $1,490 o $1,690 por persona en 2027."],{p:7,d:110}),Ct("entrada",-139,-146,["Festival entrance","Acceso al festival"],["Everyone is searched here. Have your ID and ticket ready.","Aqu\xED revisan a todas las personas. Ten a la mano tu identificaci\xF3n y tu boleto."],{p:9,d:70}),Ct("autos",-267,-270,["Car entrance","Acceso de autos"],["Cars turn in from the road here.","Los autos entran aqu\xED desde la carretera."],{p:7,d:80}),Ct("fparking",-280,-14,["Festival parking","Estacionamiento del festival"],["500 pesos a day in 2027, or 700 for the whole stay with a tent or a bed inside.","$500 por d\xEDa en 2027, o $700 toda la estancia con camping u hospedaje."],{p:7,d:170,sg:"P"}),Ct("finfo",-69,-12,["Information","Informaci\xF3n"],["Ask here, or report harassment. Any guard can help too.","Pregunta aqu\xED o avisa si hay acoso. Tambi\xE9n ayuda cualquier guardia."],{p:5,d:55,sg:"i"}),Ct("nido",-130,84,["Nido"],["A safe, quiet place for anyone going through an emotional crisis. Its spot in 2026 was beside the market.","Un espacio seguro y tranquilo para quien pasa por una crisis emocional. En 2026 estuvo junto al mercadito."],{p:3,d:50}),Ct("oasis",64,32,["Restaurante Oasis"],["The festival\u2019s restaurant in 2026, at the park\u2019s Los Amates.","El restaurante del festival en 2026, en Los Amates del parque."],{p:4,d:55}),...si("flounge",["Oasis Banamex","Oasis Banamex"],["A sponsor\u2019s lounge in 2026.","\xC1rea de descanso de un patrocinador en 2026."],[[-404,304,"Sonorama"],[-343,345,"El Cubo"],[-277,209,"Quinta pool","alberca de la Quinta"]],{p:2,d:50}),Ct("flockers",-55,-29,["Lockers"],["Few places. Bring a padlock for your tent.","Hay pocos. Trae candado para tu casa de campa\xF1a."],{p:4,d:50}),Ct("tienda26",169,355,["Camp shop","Tienda del campamento"],["Sold camping basics in 2026.","Vend\xEDa lo b\xE1sico para acampar en 2026."],{p:3}),...si("faid",["First aid","Atenci\xF3n m\xE9dica"],["A medical post in 2026. The 2027 places are not out yet. If someone needs help, tell the nearest guard or staff member.","Un puesto m\xE9dico en 2026. A\xFAn no se publican los lugares de 2027. Si alguien necesita ayuda, avisa al guardia o a la persona del equipo m\xE1s cercana."],[[-426,228,"Sonorama"],[-292,252,"El Cubo"],[-206,58,"parking","estacionamiento"],[-154,124,"Comedor"],[96,203,"Zafiro"],[87,-41,"restaurant","restaurante"],[-145,-344,"Santa Isabel"]],{p:6,d:55,sg:"+",nr:1}),...si("fagua",["Drinking water","Agua potable"],["Free. Bring an empty bottle that is not glass.","Gratis. Trae una botella vac\xEDa que no sea de vidrio."],[[-316,195,"El Cubo"],[-58,145,"pools","albercas"],[76,202,"Zafiro"],[64,-5,"restaurant","restaurante"]],{p:5,d:50,sg:"~"}),...si("fwc",["Toilets","Ba\xF1os"],null,[[-410,216,"Sonorama"],[-384,350,"wetland","humedal"],[-336,300,"El Cubo"],[-372,70,"La Madriguera"],[-213,94,"parking","estacionamiento"],[-146,243,"south footbridge","puente sur"],[86,130,"Zafiro"],[-158,-52,"Amatista"]],{p:3,d:50,sg:"WC"}),...si("fdu",["Toilets and showers","Ba\xF1os y regaderas"],null,[[109,226,"Zafiro"],[209,332,"Camp A"],[104,14,"restaurant","restaurante"],[-107,-58,"Amatista"],[-189,-395,"\xD3nix"],[-206,-256,"Team Camp"]],{p:4,d:50,sg:"WC"}),...si("fcom",["Food","Comida"],["Food stalls, with vegetarian dishes.","Puestos de comida, con opciones vegetarianas."],[[-448,222,"Sonorama"],[-306,264,"El Cubo"],[-105,122,"lake","lago"],[-206,-38,"Amatista"],[-177,-334,"Santa Isabel"]],{p:4,d:55}),...si("ftop",["Top up","Recarga"],["Load money on the festival wristband. Visa, Mastercard and Amex.","Carga dinero en la pulsera del festival. Visa, Mastercard y Amex."],[[-172,234,"La Estaci\xF3n"],[-191,-42,"Amatista"],[-83,4,"entrance path","camino de entrada"]],{p:3,d:50,sg:"$"}),...si("fbar",["Bar","Barra"],null,[[-279,296,"El Cubo"],[-358,68,"La Madriguera"],[-286,176,"Quinta pool","alberca de la Quinta"],[-236,183,"La Estaci\xF3n"],[-28,128,"pools","albercas"],[57,-102,"Asoleadero"],[-175,-47,"Amatista"],[-161,-339,"Santa Isabel"]],{p:2,d:50}),...si("ffire",["Campfire","Fogata"],null,[[-421,249,"Sonorama"],[-317,297,"El Cubo"],[-184,122,"La Estaci\xF3n"],[-107,-22,"Amatista"],[-175,-275,"Team Camp"]],{p:3,d:45}),...[[-379,108,"Celestial Brizuela"],[-97,257,"Submarina MX"],[-362,137,"SSPHS"],[-223,131,"Pablo Zeta"],[-301,186,"M\xE1scaras de Alambre"],[-355,183,"M\xE1scaras de Alambre"],[19,320,"Mar\xEDa Antonieta de la Rosa"],[-263,95,"Manolo Garibay"]].map(([n,e,t],i)=>Ct("arte"+(i+1),n,e,[`Art ${i+1}`,`Arte ${i+1}`],[`In 2026, a piece by ${t}. The 2027 artists are not out yet.`,`En 2026, una pieza de ${t}. A\xFAn no se anuncian los artistas de 2027.`],{p:2,d:45}))],Cu=[-205,85,960,{az:.12,el:.86,y:2}],Ru=[-170,-10,1750,{az:.12,el:.98,y:2}];var Iu=[{h:["Electricity","Electricidad"]},{p:["One overhead line crosses the park from the road to Bonifacio Garc\xEDa. In 2019 the park said solar panels make 10 percent of its power. We do not know where they are.","Un tendido el\xE9ctrico cruza el parque desde la carretera hacia Bonifacio Garc\xEDa. En 2019 el parque dijo que los paneles solares producen 10 por ciento de su luz. No sabemos d\xF3nde est\xE1n."]},{go:["luz"]},{h:["River and canals","R\xEDo y canales"]},{p:["The river gives about 6,700 litres a second, measured here since 1968. A canal at the foot of the hill takes spring water to the fields. Farther south, Las Compuertas splits the river between the R\xEDo Yautepec and a larger canal.","El r\xEDo da unos 6,700 litros por segundo, medidos aqu\xED desde 1968. Un canal al pie del cerro lleva agua del manantial a los campos. M\xE1s al sur, Las Compuertas reparte el r\xEDo entre el R\xEDo Yautepec y un canal m\xE1s grande."]},{go:["canal","aforo","compuertas"]},{h:["Drinking water","Agua para beber"]},{p:["The park put in drinking fountains in 2021. We do not know where the tap water comes from.","El parque puso bebederos en 2021. No sabemos de d\xF3nde viene el agua de la llave."]},{h:["Wastewater","Aguas residuales"]},{p:["The park treats its own wastewater, according to a 2025 article about Bahidor\xE1. We do not know where the plant is or how big it is.","El parque trata sus propias aguas residuales, seg\xFAn un art\xEDculo de 2025 sobre Bahidor\xE1. No sabemos d\xF3nde est\xE1 la planta ni de qu\xE9 tama\xF1o es."]},{h:["Rubbish","Basura"]},{p:["Foam has been banned since 2019. Rubbish is sorted, and garden waste becomes compost at the nursery.","El unicel est\xE1 prohibido desde 2019. La basura se separa y los restos del jard\xEDn se vuelven composta en el vivero."]},{h:["Phone and wifi","Tel\xE9fono y wifi"]},{p:["Guests say the signal comes and goes, and that wifi works near the restaurant. Save your tickets on the phone before you arrive.","Los visitantes dicen que la se\xF1al va y viene, y que el wifi funciona cerca del restaurante. Guarda tus boletos en el tel\xE9fono antes de llegar."]},{src:["From INEGI, CONAGUA, the park\u2019s blog and Bluewire. The power line and the far end of the field ditch can be 25 m off, and the canals 8 m.","De INEGI, CONAGUA, el blog del parque y Bluewire. La l\xEDnea el\xE9ctrica y el tramo final de la zanja pueden tener 25 m de error, y los canales 8 m."]}];var Pu=[{id:"espacios",name:["Halls and gardens","Salones y jardines"],sub:["Sizes, rents and what each one suits","Tama\xF1os, rentas y para qu\xE9 sirve cada uno"],body:[{p:["These rents are from the wedding site bodas.com.mx, which does not date them. They are the same for 50 guests or 400. The site also says banquets for 100 to 600 people and one event a day. Ask the park for its price in writing.","Estas rentas son del sitio bodas.com.mx, que no les pone fecha. Son iguales para 50 invitados que para 400. El sitio tambi\xE9n dice banquetes de 100 a 600 personas y un evento por d\xEDa. Pide el precio al parque por escrito."]},{dl:[[["Quinta Margarita","Quinta Margarita"],["30,000 pesos","$30,000"]],[["Fuerte Bamb\xFA","Fuerte Bamb\xFA"],["80,000 pesos","$80,000"]],[["Jard\xEDn de la O","Jard\xEDn de la O"],["120,000 pesos","$120,000"]]]},{h:["For a dinner or a party","Para una cena o una fiesta"]},{dl:[[["Sal\xF3n Fuerte Bamb\xFA","Sal\xF3n Fuerte Bamb\xFA"],["Half-round hall under a red roof, about 34 m across. The park\u2019s Mexican Night dinner was here in 2026.","Sal\xF3n de media luna con techo rojo, de unos 34 m de ancho. Aqu\xED fue la cena de la Noche Mexicana de 2026."]],[["Fuerte Bamb\xFA garden","Jard\xEDn de Fuerte Bamb\xFA"],["About 4,000 m\xB2 of lawn, walled, with its own pool and bunk rooms.","Unos 4,000 m\xB2 de jard\xEDn, con barda, alberca propia y cuartos para dormir."]],[["Quinta Margarita","Quinta Margarita"],["About 3,000 m\xB2 of oval lawn, with a pool and eight rooms.","Unos 3,000 m\xB2 de jard\xEDn ovalado, con alberca y ocho cuartos."]],[["Los Amates","Los Amates"],["Restaurant and terrace. The Christmas Eve dinner was here in 2026.","Restaurante y terraza. Aqu\xED fue la cena de Nochebuena de 2026."]]]},{go:["salon_fb","fuerte","quinta","amates"]},{h:["For a ceremony","Para una ceremonia"]},{dl:[[["Jard\xEDn de eventos","Jard\xEDn de eventos"],["Round sandy clearing under the trees. It was once called Bodas.","Claro redondo de arena bajo los \xE1rboles. Antes se llamaba Bodas."]],[["Jard\xEDn de la O","Jard\xEDn de la O"],["Paved garden with big trees. Its spot on the map is approximate.","Jard\xEDn con piso y \xE1rboles grandes. Su lugar en el mapa es aproximado."]]]},{go:["jardin_ev","jardin_o"]},{h:["For a talk, a class or a retreat","Para una charla, una clase o un retiro"]},{dl:[[["Sal\xF3n de usos m\xFAltiples","Sal\xF3n de usos m\xFAltiples"],["Thatched hall, 18 m across. The park offers speakers, a projector and screens.","Sal\xF3n de palma de 18 m de ancho. El parque ofrece bocinas, proyector y pantallas."]],[["Asoleadero","Asoleadero"],["Pale stone bank by the river. A trade fair had yoga here at 7:00.","Orilla de piedra clara junto al r\xEDo. Durante una feria hubo aqu\xED yoga a las 7:00."]]]},{go:["salon","asoleadero"]},{h:["For a crowd","Para mucha gente"]},{p:["The central lawn has about 5,400 m\xB2, the camping lawn 5,000 and the football pitch 2,700. Bahidor\xE1 uses all three.","El jard\xEDn central tiene unos 5,400 m\xB2, el del camping 5,000 y la cancha de f\xFAtbol 2,700. Bahidor\xE1 usa los tres."]},{go:["prado","camping","futbol"]},{src:["Areas are measured on this map. The park publishes no rents and does not say how many people each hall fits.","Las \xE1reas se midieron en este mapa. El parque no publica rentas ni dice cu\xE1nta gente cabe en cada sal\xF3n."]},{links:[["https://www.bodas.com.mx/hoteles-para-bodas/las-estacas--e133719",["Wedding directory","Directorio de bodas"]]]}]},{id:"camas",name:["Food and beds","Comida y camas"],sub:["Where guests eat and sleep","D\xF3nde comen y duermen los invitados"],body:[{h:["Beds","Camas"]},{dl:[[["Fuerte Bamb\xFA","Fuerte Bamb\xFA"],["180 to 186 people in bunk rooms for six, with shared bathrooms","De 180 a 186 personas en cuartos para seis, con literas y ba\xF1os compartidos"]],[["Quinta Margarita","Quinta Margarita"],["About 72 people in eight rooms for nine, each with a bathroom","Unas 72 personas en ocho cuartos para nueve, cada uno con ba\xF1o"]],[["Hotel","Hotel"],["16 rooms for up to four people, and a few suites","16 habitaciones para hasta cuatro personas y algunas suites"]],[["Glamping","Glamping"],["Furnished tents for two to four people. There were 10 in 2018, according to the park, and 35 in about 2025, according to the tent maker.","Tiendas de campa\xF1a amuebladas para dos a cuatro personas. Eran 10 en 2018, seg\xFAn el parque, y 35 hacia 2025, seg\xFAn el fabricante."]],[["Camping","Camping"],["Guests bring their own tents. Quiet from 23:00 to 7:00.","Cada quien lleva su casa de campa\xF1a. Silencio de 23:00 a 7:00."]]]},{go:["fuerte","quinta","hotel","glamping","camping"]},{p:["To book Fuerte Bamb\xFA or Quinta Margarita for a group, call or write on WhatsApp.","Para reservar Fuerte Bamb\xFA o Quinta Margarita para un grupo, llama o escribe por WhatsApp."]},{links:[["https://wa.me/527341142287",["WhatsApp","WhatsApp"]],["tel:+527341202916",["Call (734) 120 2916","Llamar al (734) 120 2916"]]]},{h:["More beds nearby","M\xE1s camas cerca"]},{dl:[[["Hotel Violet","Hotel Violet"],["1.7 km by road","A 1.7 km por carretera"]],[["Grand Hotel Tlaltizap\xE1n","Grand Hotel Tlaltizap\xE1n"],["2.6 km","A 2.6 km"]],[["El Tr\xE9bol","El Tr\xE9bol"],["13 km","A 13 km"]],[["Los Laureles","Los Laureles"],["15 km","A 15 km"]],[["Hacienda Cocoyoc","Hacienda Cocoyoc"],["29 km, about 36 minutes","A 29 km, unos 36 minutos"]]]},{h:["Food","Comida"]},{p:["The park cooks banquets, buffets, three-course meals and coffee breaks. It gives no price per person. Its own dinners in December 2026 cost 1,350 pesos on Christmas Eve and 2,300 on New Year\u2019s Eve.","El parque prepara banquetes, buffets, comidas de tres tiempos y coffee breaks. No publica precio por persona. Sus propias cenas de diciembre de 2026 costaron $1,350 en Nochebuena y $2,300 en A\xF1o Nuevo."]},{p:["The wedding directory says you can bring your own caterer, cake, music and photographer, with free corkage. The park\u2019s own rules are stricter on alcohol and glass, so get this in the contract.","El directorio de bodas dice que puedes llevar banquete, pastel, m\xFAsica y fot\xF3grafo propios, con descorche gratis. El reglamento del parque es m\xE1s estricto con el alcohol y el vidrio, as\xED que p\xEDdelo en el contrato."]},{h:["Extras the park offers","Extras que ofrece el parque"]},{ul:[["A private bonfire with wood, lighting, someone to watch it, and marshmallows","Fogata privada con le\xF1a, encendido, supervisi\xF3n y bombones"],["A romantic dinner","Cena rom\xE1ntica"],["Birthdays","Cumplea\xF1os"],["A certified coach and facilitators for companies","Coach certificado y facilitadores para empresas"]]},{src:["Bed numbers come from pages dated 2002 to 2025. Confirm them with the park. Food and extras from lasestacas.com and bodas.com.mx.","El n\xFAmero de camas viene de p\xE1ginas de 2002 a 2025. Conf\xEDrmalo con el parque. Comida y extras de lasestacas.com y bodas.com.mx."]}]},{id:"permisos",name:["Rules and permits","Reglas y permisos"],sub:["Sound, alcohol, fire and paperwork","Sonido, alcohol, fuego y tr\xE1mites"],body:[{h:["Get these in the contract","Pide esto en el contrato"]},{ul:[["Sound. Speakers over 5 inches need the park\u2019s permission.","Sonido. Las bocinas de m\xE1s de 5 pulgadas necesitan permiso del parque."],["When the music stops. The wedding directory says 23:00, but the park\u2019s own parties ran to 1:00 and 2:00.","Hora de cierre de la m\xFAsica. El directorio de bodas dice 23:00, pero las fiestas del parque terminaron a la 1:00 y a las 2:00."],["Alcohol. The 2022 rules banned it inside Fuerte Bamb\xFA and Quinta Margarita. The current rules do not mention it, and the directory offers free corkage.","Alcohol. El reglamento de 2022 lo prohib\xEDa dentro de Fuerte Bamb\xFA y Quinta Margarita. El actual no lo menciona, y el directorio ofrece descorche gratis."],["Electricity and suppliers. At a trade fair here in 2025 the stands had electricity and internet, and vans drove through the suppliers\u2019 entrance to the garden. Ask what you would get.","Electricidad y proveedores. En una feria de 2025 los stands tuvieron electricidad e internet, y las camionetas entraron por la entrada de proveedores hasta el jard\xEDn. Pregunta qu\xE9 tendr\xEDas t\xFA."],["Rain. The park publishes no plan for it.","Lluvia. El parque no publica ning\xFAn plan."]]},{h:["Rules for every guest","Reglas para todos los invitados"]},{ul:[["Once you leave the park you cannot come back in that day","Si sales del parque ya no puedes volver a entrar ese d\xEDa"],["No glass, polystyrene foam, gas tanks or drones","Nada de vidrio, unicel, tanques de gas ni drones"],["Fires and tents only where the park says, and fires out by 23:00","Fogatas y casas de campa\xF1a solo donde indique el parque, y fogatas apagadas a las 23:00"],["No speakers around the pools","Sin bocinas en la zona de albercas"]]},{p:["The park is inside a state nature reserve. Its rules ban sound or light that disturbs animals or other visitors.","El parque est\xE1 dentro de una reserva natural del estado. Sus reglas proh\xEDben el sonido o la luz que molesten a los animales o a otros visitantes."]},{h:["Town fees","Pagos al municipio"]},{p:["Tlaltizap\xE1n charges by the day. These examples come from its 2025 law, worked out with the 2026 unit of 117.31 pesos. The town decides which one is yours and what it costs this year.","Tlaltizap\xE1n cobra por d\xEDa. Estos ejemplos salen de su ley de 2025, calculados con la UMA de 2026, de $117.31. El municipio decide cu\xE1l te toca y cu\xE1nto cuesta este a\xF1o."]},{dl:[[["Fair, show or similar","Expo, espect\xE1culo o similar"],["938 pesos","$938"]],[["Event with alcohol","Evento con alcohol"],["1,173","$1,173"]],[["Electronic music event or rave","Evento de m\xFAsica electr\xF3nica o rave"],["158,369, with or without alcohol","$158,369, con o sin alcohol"]]]},{p:["Dances, tournaments and other popular events with alcohol pay by the number of people:","Los bailes, torneos y otros eventos populares con alcohol pagan seg\xFAn la asistencia:"]},{dl:[[["Under 50","Menos de 50"],["2,229 pesos","$2,229"]],[["51 to 100","De 51 a 100"],["2,933","$2,933"]],[["101 to 200","De 101 a 200"],["4,106","$4,106"]],[["201 to 500","De 201 a 500"],["5,866","$5,866"]],[["501 to 1,000","De 501 a 1,000"],["11,731","$11,731"]],[["1,001 to 2,000","De 1,001 a 2,000"],["35,193","$35,193"]],[["More than that","M\xE1s de eso"],["58,655","$58,655"]]]},{p:["Fines: 2,346 to 23,462 pesos for an event without a permit, and 5,866 to 11,731 for one that passes 100 decibels over 4 hours.","Multas: de $2,346 a $23,462 por un evento sin permiso, y de $5,866 a $11,731 si pasa de 100 decibeles durante 4 horas."]},{p:["Town office: Hidalgo Sur 2. A 2020 sheet says 9:00 to 16:00.","Oficina del municipio: Hidalgo Sur 2. Una ficha de 2020 dice de 9:00 a 16:00."]},{links:[["tel:+527343450020",["Call the town, 734 345 0020","Llamar al municipio, 734 345 0020"]]]},{h:["Other permits","Otros permisos"]},{dl:[[["Public events, big crowds, risky activities","Eventos p\xFAblicos, mucha gente, actividades de riesgo"],["The organizer applies to the town\u2019s civil protection office before the event, with a safety plan it has to approve. Guards and medics must be registered. Stages, stands and other temporary structures need a signed letter from a qualified expert. Older and disabled guests need places near the exits.","Quien organiza presenta su solicitud a Protecci\xF3n Civil del municipio antes del evento, con un programa de seguridad que debe aprobarse. Los guardias y m\xE9dicos deben estar registrados. Los escenarios, gradas y otras estructuras temporales necesitan una carta responsiva de un perito calificado. Las personas mayores o con discapacidad necesitan lugares cerca de las salidas."]],[["Recorded music","M\xFAsica grabada"],["The authors\u2019 society SACM charges a fee. Its online calculator is only a guide. For a wedding in a party hall it gives 1,050 pesos for up to 100 people, 2,100 for 200 and 3,150 for 400, and in a hotel\u2019s hall 4,200. For a company event, 17,500. Ask the park which one fits and who pays.","La SACM cobra una cuota. Su calculadora en l\xEDnea es solo una gu\xEDa. Para una boda en un sal\xF3n de fiestas da $1,050 hasta 100 personas, $2,100 hasta 200 y $3,150 hasta 400, y en el sal\xF3n de un hotel $4,200. Para un evento de empresa, $17,500. Pregunta al parque cu\xE1l aplica y qui\xE9n paga."]],[["Film and adverts","Cine y publicidad"],["Commercial filming, photos or sound recording with specialist equipment need the state environment office\u2019s approval, because the park is in a nature reserve. It has up to three months to answer. The park also reviews commercial shoots itself. The state film office helps for free: (777) 313 5680, extension 1525.","Filmar, fotografiar o grabar sonido con fines comerciales y equipo especializado necesita autorizaci\xF3n de la secretar\xEDa estatal del medio ambiente, porque el parque est\xE1 en una reserva. Tiene hasta tres meses para contestar. El parque tambi\xE9n revisa las sesiones comerciales. La oficina de cine del estado ayuda gratis: (777) 313 5680, extensi\xF3n 1525."]]]},{src:["From the park\u2019s rules, the Tlaltizap\xE1n income laws for 2025 and 2026, the state civil protection law, the reserve programme of 2016 and SACM. This is a guide and not legal advice.","Del reglamento del parque, las leyes de ingresos de Tlaltizap\xE1n de 2025 y 2026, la ley estatal de protecci\xF3n civil, el programa de la reserva de 2016 y la SACM. Es una gu\xEDa y no asesor\xEDa legal."]}]},{id:"llegar",name:["Getting guests here","C\xF3mo llegan los invitados"],sub:["Roads, buses, weather and help nearby","Carreteras, autobuses, clima y ayuda cerca"],body:[{h:["By car","En auto"]},{dl:[[["Mexico City","Ciudad de M\xE9xico"],["120 km, about 2 hours","120 km, unas 2 horas"]],[["Mexico City airport","Aeropuerto de la Ciudad de M\xE9xico"],["125 km, about 2 hours","125 km, unas 2 horas"]],[["Cuernavaca","Cuernavaca"],["43 km, 52 minutes","43 km, 52 minutos"]],[["Tepoztl\xE1n","Tepoztl\xE1n"],["42 km, 49 minutes","42 km, 49 minutos"]],[["Cuautla","Cuautla"],["30 km, 38 minutes","30 km, 38 minutos"]]]},{p:["Times are without traffic. Tolls from Mexico City are 213 pesos each way. Take highway 95D, La Pera toward Cuautla, the Oacalco exit, Yautepec, then state road 2 south to the \u201CLas Estacas\u201D turn.","Tiempos sin tr\xE1fico. Las casetas desde la Ciudad de M\xE9xico suman $213 por viaje. Toma la 95D, La Pera hacia Cuautla, la salida Oacalco, Yautepec y la carretera estatal 2 al sur hasta la desviaci\xF3n \u201CLas Estacas\u201D."]},{go:["acceso","estacionamiento"]},{p:["Drive in daylight. If guests come from abroad, ask them to read their government\u2019s travel advice for Morelos.","Maneja de d\xEDa. Si vienen invitados de otro pa\xEDs, p\xEDdeles que lean los consejos de viaje de su gobierno sobre Morelos."]},{h:["By bus","En autob\xFAs"]},{p:["Buses from the Taxque\xF1a terminal reach Jojutla in about 2 hours. From there a combi marked \u201CLas Estacas - Santa Isabel\u201D goes to the park. You can also take a bus to Yautepec and a taxi from there, which has cost visitors 100 to 300 pesos. For a group, hire a coach.","Los autobuses de la terminal Taxque\xF1a llegan a Jojutla en unas 2 horas. De ah\xED sale una combi que dice \u201CLas Estacas - Santa Isabel\u201D. Tambi\xE9n puedes ir en autob\xFAs a Yautepec y de ah\xED tomar un taxi, que a otros visitantes les cost\xF3 de $100 a $300. Para un grupo conviene rentar un autob\xFAs."]},{h:["When to come","Cu\xE1ndo venir"]},{p:["Usual day and night temperatures in \xB0C, and days with rain in the month.","Temperaturas normales de d\xEDa y de noche en \xB0C, y d\xEDas de lluvia en el mes."]},{dl:[[["January","Enero"],["31\xB0 / 11\xB0, rain on 1 day","31\xB0 / 11\xB0, lluvia 1 d\xEDa"]],[["February","Febrero"],["34\xB0 / 12\xB0, hardly any rain","34\xB0 / 12\xB0, casi sin lluvia"]],[["March","Marzo"],["35\xB0 / 14\xB0, rain on 1 day","35\xB0 / 14\xB0, lluvia 1 d\xEDa"]],[["April","Abril"],["37\xB0 / 17\xB0, rain on 2 days","37\xB0 / 17\xB0, lluvia 2 d\xEDas"]],[["May","Mayo"],["37\xB0 / 19\xB0, rain on 7 days","37\xB0 / 19\xB0, lluvia 7 d\xEDas"]],[["June","Junio"],["34\xB0 / 19\xB0, rain on 15 days","34\xB0 / 19\xB0, lluvia 15 d\xEDas"]],[["July","Julio"],["32\xB0 / 18\xB0, rain on 14 days","32\xB0 / 18\xB0, lluvia 14 d\xEDas"]],[["August","Agosto"],["32\xB0 / 19\xB0, rain on 17 days","32\xB0 / 19\xB0, lluvia 17 d\xEDas"]],[["September","Septiembre"],["31\xB0 / 19\xB0, rain on 16 days","31\xB0 / 19\xB0, lluvia 16 d\xEDas"]],[["October","Octubre"],["32\xB0 / 17\xB0, rain on 7 days","32\xB0 / 17\xB0, lluvia 7 d\xEDas"]],[["November","Noviembre"],["32\xB0 / 14\xB0, rain on 2 days","32\xB0 / 14\xB0, lluvia 2 d\xEDas"]],[["December","Diciembre"],["31\xB0 / 11\xB0, hardly any rain","31\xB0 / 11\xB0, casi sin lluvia"]]]},{p:["Most rain falls from June to September. The park is busiest at Easter, from mid-July to the end of August, on long weekends and from 19 December to 7 January.","Casi toda la lluvia cae de junio a septiembre. El parque se llena en Semana Santa, de mediados de julio a fin de agosto, en los puentes y del 19 de diciembre al 7 de enero."]},{h:["Close by","Cerca del parque"]},{dl:[[["Shop (OXXO)","Tienda (OXXO)"],["2.4 km","2.4 km"]],[["LP gas","Gas LP"],["5 km","5 km"]],[["Pharmacy","Farmacia"],["5.1 km","5.1 km"]],[["Clinic, Ticum\xE1n","Centro de salud, Ticum\xE1n"],["5.4 km","5.4 km"]],[["Petrol","Gasolinera"],["5.5 km","5.5 km"]],[["Ice","Hielo"],["5.7 km","5.7 km"]],[["Cash machine (Banorte)","Cajero (Banorte)"],["6.5 km","6.5 km"]],[["Hospital, Jojutla","Hospital, Jojutla"],["19 km, 23 minutes","19 km, 23 minutos"]]]},{p:["We found no electric car charger within 20 km. Phone signal at the park comes and goes.","No encontramos cargador para autos el\xE9ctricos en 20 km. En el parque, la se\xF1al del tel\xE9fono va y viene."]},{h:["Emergency","Emergencias"]},{links:[["tel:911",["911","911"]],["tel:+527343441153",["Hospital, 734 344 1153","Hospital, 734 344 1153"]],["tel:+527341209661",["Civil protection, 734 120 9661","Protecci\xF3n Civil, 734 120 9661"]]]},{h:["Tables and chairs to rent","Renta de mesas y sillas"]},{links:[["tel:+527341273731",["Ticum\xE1n, 734 127 3731","Ticum\xE1n, 734 127 3731"]],["tel:+527343451964",["Padilla, 734 345 1964","Padilla, 734 345 1964"]]]},{src:["Distances by road from the park gate, from OpenStreetMap. Shops from INEGI\u2019s business directory of November 2026. Weather from two official stations 3.4 km away, last 30 years. Tolls from CAPUFE, 30 November 2026.","Distancias por carretera desde la entrada, de OpenStreetMap. Negocios del directorio del INEGI de noviembre de 2026. Clima de dos estaciones oficiales a 3.4 km, \xFAltimos 30 a\xF1os. Casetas de CAPUFE, 30 de noviembre de 2026."]}]},{id:"cotizar",name:["Ask for a quote","Pide una cotizaci\xF3n"],sub:["Who to call and what to send","A qui\xE9n llamar y qu\xE9 mandar"],body:[{p:["Las Estacas runs events itself. You send an idea and a date, choose the spaces, sign the rules and the contract, and the park\u2019s team works with you on the day.","Las Estacas organiza los eventos con su propio equipo. Mandas tu idea y una fecha, eliges los espacios, firmas las reglas y el contrato, y ese d\xEDa trabajas con el equipo del parque."]},{links:[["https://lasestacas.com/cotizaciones/",["Quote page","P\xE1gina de cotizaciones"]],["https://wa.me/527341142287",["WhatsApp","WhatsApp"]],["tel:+527341202916",["Call (734) 120 2916","Llamar al (734) 120 2916"]],["mailto:ventas@lasestacas.com",["ventas@lasestacas.com","ventas@lasestacas.com"]]]},{p:["The park answers every day from 8:00 to 22:00. The Mexico City line, (55) 3004 5300, answers Monday to Friday 8:00 to 15:00 and Saturday 8:00 to 13:00. Groups of more than 20 get a discount if they ask.","En el parque contestan todos los d\xEDas de 8:00 a 22:00. La l\xEDnea de la Ciudad de M\xE9xico, (55) 3004 5300, contesta de lunes a viernes de 8:00 a 15:00 y s\xE1bado de 8:00 a 13:00. Los grupos de m\xE1s de 20 personas tienen descuento si lo piden."]},{h:["Send this","Manda esto"]},{ul:[["The date, and a second choice","La fecha y una segunda opci\xF3n"],["How many guests, and how many stay the night","Cu\xE1ntos invitados y cu\xE1ntos se quedan a dormir"],["Which spaces, from this map","Qu\xE9 espacios, seg\xFAn este mapa"],["Food from the park or your own caterer","Comida del parque o banquete propio"],["Music, speakers and the hour you want to end","M\xFAsica, bocinas y a qu\xE9 hora quieres terminar"],["Anything unusual: a stage, a bonfire, filming, boats","Algo especial: escenario, fogata, filmaci\xF3n, balsas"]]},{h:["Ask this","Pregunta esto"]},{ul:[["Does the rent include park entry for guests?","\xBFLa renta incluye la entrada al parque de los invitados?"],["Will other visitors be in the same space?","\xBFHabr\xE1 otros visitantes en el mismo espacio?"],["How many people fit, seated and standing?","\xBFCu\xE1nta gente cabe, sentada y de pie?"],["How much power is there, and do we need a generator?","\xBFCu\xE1nta electricidad hay y hace falta una planta?"],["Where do we go if it rains?","\xBFA d\xF3nde vamos si llueve?"],["When can suppliers set up and clear?","\xBFCu\xE1ndo pueden montar y desmontar los proveedores?"],["Who gets the permits, you or us?","\xBFQui\xE9n tramita los permisos, ustedes o nosotros?"],["What do we lose if we cancel?","\xBFQu\xE9 perdemos si cancelamos?"]]},{h:["Events other people run here","Eventos que otros organizan aqu\xED"]},{dl:[[["Expo Glamping","Expo Glamping"],["A trade fair with stands, talks and dinners, 18 to 20 Nov 2026","Feria con stands, charlas y cenas, 18 a 20 nov 2026"]],[["Santuario","Santuario"],["A yoga day with a picnic for 1,800 pesos, 11 Mar 2023","D\xEDa de yoga con picnic por $1,800, 11 mar 2023"]],[["Triestacas","Triestacas"],["A triathlon, next on 23 and 24 Jan 2027","Triatl\xF3n, el pr\xF3ximo 23 y 24 ene 2027"]],[["Bahidor\xE1","Bahidor\xE1"],["A music festival since 2013, next on 12 to 14 Feb 2027","Festival de m\xFAsica desde 2013, el pr\xF3ximo del 12 al 14 feb 2027"]]]},{src:["Contacts from lasestacas.com, December 2026.","Contactos de lasestacas.com, diciembre de 2026."]}]}];var bn=(n,e,t,i,s,a={})=>({id:n,c:"event",x:e,z:t,en:{n:i[0],t:s[0]},es:{n:i[1]||i[0],t:s[1]},p:10,d:70,...a}),Lu=[4,950],ka=(n,e,t,i)=>{let s=[];for(let a=e;a<=t;a+=i){let r=n.river.at(a);s.push([r.x,r.z])}return s},Du=()=>({view:[-60,-20,760,{az:.4,el:.8}],course:n=>ka(n,...Lu,6),set:n=>({buoys:ka(n,...Lu,50)})}),Nu=n=>[bn(n+"a",-14,265,["Lower end of the lap","Extremo bajo de la vuelta"],["The race probably starts here, at the last place to get out of the river. Another race started here in 2024.","Lo m\xE1s probable es que la carrera empiece aqu\xED, en el \xFAltimo punto para salir del r\xEDo. Otra empez\xF3 aqu\xED en 2024."],{a:1,nr:1}),bn(n+"b",-88,-326,["Upper end of the lap","Extremo alto de la vuelta"],["Both distances end with a lap up the river, so the finish is probably at the spring.","Las dos distancias terminan con una vuelta r\xEDo arriba, as\xED que la meta debe de estar aqu\xED, en el manantial."],{a:1,p:12,nr:1})],Uu=[-82,246],Qi=(n,e,t,i,s={})=>({id:n,name:e,from:t,to:t,body:i,...s}),Fu=["Night swim","Nado nocturno"],ku=["Swim and run","Acuatl\xF3n"];var rc=(n,e)=>n.site.L.find(t=>t.id===e),Jg=n=>({arches:[{p:[[-112,-119],[-106,-113],[-73,-72]],gap:5.2}],rails:[{p:rc(n,"puente1").p,w:1.9}],paths:["jardin1","jardin2","prado"].map(e=>({p:rc(n,e).p,w:rc(n,e).w})),fires:[{x:50,z:150,big:1}],festoons:[[[-42.2,-34.2],[-31.7,-26.5]],[[-48.5,-25.6],[-37.9,-18]],[[-42.2,-34.2],[-37.9,-18]],[[-48.5,-25.6],[-31.7,-26.5]],[[-70,261],[-57,260]],[[-57,260],[-58,272]],[[-58,272],[-70,261]]].map(([e,t])=>({a:e,b:t})),huts:[{x:-41.3,z:-32.7,r:36},{x:-38.2,z:-30.5,r:36},{x:-35.1,z:-28.3,r:36},{x:-46.8,z:-25.1,r:216},{x:-43.7,z:-22.9,r:216},{x:-40.7,z:-20.7,r:216}],tables:[[-43.7,-29.8,40],[-42.6,-26.5,30],[-39.1,-26.6,44],[-38,-23.3,33]],mats:[[-66,263,10],[-61,262,-20],[-62,268,35],[-59,266,80]]}),jg=[bn("mercado",-40,-26,["Night market","Mercado nocturno"],["Food and hot drinks from wooden stalls, in the Jard\xEDn de la O.","Comida y bebidas calientes en puestos de madera, en el Jard\xEDn de la O."],{a:1,p:12,d:60}),bn("talleres",-64,266,["Workshops","Talleres"],["18:00 to 20:30 in the Jard\xEDn de las Hamacas: wooden ornaments, scented candles and paper lanterns.","18:00 a 20:30 en el Jard\xEDn de las Hamacas: adornos de madera, velas arom\xE1ticas y faroles de papel."],{a:1,p:11,d:60}),bn("fogata",50,150,["Bonfire and concert","Fogata y concierto"],["20:00 to 22:00 in the Zona de la Cruz. Ask at the gate where that is. We do not know, and this fire is a stand-in.","20:00 a 22:00 en la Zona de la Cruz. Pregunta en la entrada d\xF3nde queda. No lo sabemos, y esta fogata es solo de muestra."],{a:1,p:12,d:70,nr:1}),bn("arcos",-92,-94,["Arches of light","Arcos de luz"],["Tunnels of lit palms, and a Tunnel of Wishes where visitors hang painted slices of wood.","T\xFAneles de palmas iluminadas y un T\xFAnel de los Deseos donde se cuelgan rodajas de madera pintadas."],{a:1,p:11,d:55,nr:1}),bn("p_luz",-24,-7,["Lit bridge","Puente iluminado"],["Small lights hang from the cables all the way across.","Peque\xF1as luces cuelgan de los cables de lado a lado."],{p:9,d:45})],Os=[{id:"tlahuilli",name:["Tlahuilli, the light walk","Tlahuilli, recorrido de luces"],short:["Tlahuilli","Tlahuilli"],from:"2026-12-19",to:"2027-01-09",off:["2026-12-24","2026-12-31"],hours:["18:00 to 22:00","18:00 a 22:00"],at:"18:00",till:"22:00",tickets:"https://lasestacas.com/tlahuilli/",light:"night",view:[-10,70,430,{az:.3,el:.72}],viewTall:[-10,90,820,{az:.12,el:.8}],set:Jg,pins:jg,body:mu},{id:"finano",name:["New Year\u2019s Eve dinner","Cena de Fin de A\xF1o"],short:["New Year\u2019s dinner","Fin de A\xF1o"],from:"2026-12-31",to:"2026-12-31",hours:["19:30 to 2:00","19:30 a 2:00"],at:"19:30",till:"02:00",tickets:"https://lasestacas.com/fin-de-anio/",body:vu},{id:"nado",name:["River swim, 3 and 5 km","Nado en r\xEDo, 3 y 5 km"],short:["River swim","Nado en r\xEDo"],from:"2027-01-09",to:"2027-01-09",hours:["First start 8:00","Primera salida 8:00"],tickets:"https://lasestacas.com/nado-en-rio-3-km-y-5-km-singles-y-relevos-enero-2027/",...Du(),pins:Nu("s1"),body:gu},{id:"triestacas",name:["Triestacas triathlon","Triatl\xF3n Triestacas"],short:["Triathlon","Triatl\xF3n"],from:"2027-01-23",to:"2027-01-24",hours:["First start 7:30. Sold out","Primera salida 7:30. Agotado"],view:[-95,22,790,{az:.4,el:.88}],course:n=>ka(n,4,868,6),set:n=>({buoys:[...ka(n,4,700,50),...ka(n,850,872,6)],gates:[{x:-139,z:45,r:8,w:7,hue:2}]}),pins:[bn("t1",-88,-328,["Sprint start","Salida sprint"],["The 750 m swim starts here, at the Borboll\xF3n, and goes down the river.","El nado de 750 m empieza aqu\xED, en el Borboll\xF3n, y va r\xEDo abajo."],{a:1,p:12}),bn("t2",-8,-181,["Olympic start","Salida ol\xEDmpica"],["At Poza Chica. The super sprint starts here too: 345 m, straight down to the exit. The Olympic 1.4 km first goes up to the Borboll\xF3n, then all the way down to the turn.","En Poza Chica. El s\xFAper sprint tambi\xE9n empieza aqu\xED: 345 m, directo hasta la salida del agua. El ol\xEDmpico de 1.4 km primero sube al Borboll\xF3n y luego baja hasta la vuelta."],{a:1}),bn("t6",Uu[0],Uu[1],["Olympic turn","Vuelta ol\xEDmpica"],["Swimmers go around the buoys and back up the river to the exit. This spot is from the course map. The written course says 150 m past the south footbridge, which would be farther down.","Se da vuelta en las boyas y se regresa r\xEDo arriba hasta la salida del agua. Este lugar sale del plano. El texto dice 150 m despu\xE9s del puente sur, que ser\xEDa m\xE1s abajo."],{a:1,nr:1}),bn("t3",-137,88,["Out of the river","Salida del agua"],["Swimmers climb out beside the football pitch. The Saturday and Sunday exits are about 25 m apart.","Se sale del r\xEDo junto a la cancha de f\xFAtbol. Las salidas del s\xE1bado y del domingo est\xE1n a unos 25 m una de otra."],{a:1}),bn("t4",-168,42,["Bikes","Transici\xF3n"],["Swimmers get on their bikes here, beside the pitch. The Saturday and Sunday areas are about 45 m apart.","Aqu\xED se cambia del nado a la bicicleta, junto a la cancha. Las zonas del s\xE1bado y del domingo est\xE1n a unos 45 m una de otra."],{a:1}),bn("t5",-140,28,["Finish","Meta"],["On the river side of the pitch. The Saturday and Sunday finish lines are about 35 m apart.","En el lado de la cancha que da al r\xEDo. Las metas del s\xE1bado y del domingo est\xE1n a unos 35 m una de otra."],{a:1,p:12})],body:xu},{id:"bahidora",main:1,name:"Bahidor\xE1",from:"2027-02-12",to:"2027-02-14",tickets:"https://bahidora.com/",set:Au,view:Cu,viewTall:Ru,note:["Layout from February 2026","Plano de febrero de 2026"],only:["borbollon","pozaazul"],tag:["Bahidor\xE1, 2026 map","Bahidor\xE1, mapa de 2026"],pins:Eu,body:[...No.slice(0,-1),...Su,No[No.length-1]]},Qi("nocturno1",Fu,"2027-03-06",_u),{id:"clinica",name:["Open water clinic","Cl\xEDnica de aguas abiertas"],from:"2027-03-12",to:"2027-03-14",tickets:"https://stopexcuses.com.mx/product/clinica-de-aguas-abiertas/",body:Mu},Qi("nado2",["River swim, 1\xA0km or 750\xA0m","Nado en r\xEDo, 1\xA0km o 750\xA0m"],"2027-05-15",sc),Qi("acuatlon1",ku,"2027-07-03",ac),Qi("nado3",["River swim, 3 and 5 km","Nado en r\xEDo, 3 y 5 km"],"2027-08-07",wu,{...Du(),pins:Nu("s4")}),Qi("nocturno2",Fu,"2027-09-25",bu),Qi("nado4",["River swim, 1\xA0km or 750\xA0m","Nado en r\xEDo, 1\xA0km o 750\xA0m"],"2027-10-16",sc),Qi("acuatlon2",ku,"2027-11-13",ac)],Bs=[{title:["Organize an event here","Organiza un evento aqu\xED"],pages:Pu},{title:["About the place","Sobre el lugar"],pages:[{id:"historia",name:["Stories of the park","Historias del parque"],sub:["Tarzan, The Supremes and the stakes in the river","Tarz\xE1n, The Supremes y las estacas del r\xEDo"],body:Tu},{id:"servicios",name:["Power, water and waste","Luz, agua y basura"],sub:["Electricity, canals, drinking water and rubbish","Electricidad, canales, agua para beber y basura"],body:Iu}]}];var ot={deck:[.3,.2,.12],skirt:[.05,.05,.055],truss:[.3,.31,.32],black:[.03,.03,.034],cloth:[.8,.74,.6],wood:[.36,.23,.12],bamboo:[.52,.4,.19],fence:[.45,.46,.46],white:[.82,.8,.74]},ai=[[.62,.05,.2],[.05,.34,.42],[.8,.42,.05],[.34,.1,.46],[.1,.36,.16]],zu=[[.7,.18,.05],[.08,.26,.46],[.1,.36,.2],[.74,.52,.08],[.42,.44,.45],[.55,.08,.12],[.1,.42,.46],[.6,.58,.5]];function Ou(n,e,t){let i=!1;for(let s=0,a=n.length-1;s<n.length;a=s++)n[s][1]>t!=n[a][1]>t&&e<(n[a][0]-n[s][0])*(t-n[s][1])/(n[a][1]-n[s][1])+n[s][0]&&(i=!i);return i}function Bu(n,e){let t=n.hAt,i={},s=[],a=[],r=[],o=matchMedia("(prefers-reduced-motion:reduce)").matches,l=4177,h=()=>(l=l*16807%2147483647)/2147483647,f=null,m=n.yAt=(A,z)=>{if(Math.abs(A)<558&&Math.abs(z)<638)return t(A,z);if(!f){f=new Map;let pe=n.D.gp;for(let he=0;he<pe.length;he+=3){if(Math.abs(pe[he])<540&&Math.abs(pe[he+2])<620||Math.abs(pe[he])>1500||Math.abs(pe[he+2])>1500)continue;let _e=Math.floor(pe[he]/60)+"_"+Math.floor(pe[he+2]/60);(f.get(_e)||f.set(_e,[]).get(_e)).push(he)}}let Y=0,j=0,re=n.D.gp,ne=Math.floor(A/60),ae=Math.floor(z/60);for(let pe=-1;pe<=1;pe++)for(let he=-1;he<=1;he++)for(let _e of f.get(ne+pe+"_"+(ae+he))||[]){let ve=1/((re[_e]-A)**2+(re[_e+2]-z)**2+.5)**2;Y+=ve,j+=ve*re[_e+1]}return Y?j/Y:t(A,z)},u=(A,z)=>{let Y=Math.floor((A+900)/150)+"_"+Math.floor((z+900)/150);return i[Y]||(i[Y]=new ks)},b=(A,z,Y,j,re,ne,ae)=>{let pe=A.p(z,Y,j);s.push([pe[0],pe[1],pe[2],re,ne,ae])},c=A=>A.map(z=>Math.min(1,z*1.25+.1)),D=(A,z,Y,j,re)=>{let ne=null;for(let ae=0;ae<=re;ae++){let pe=ae/re,he=[z[0]+(Y[0]-z[0])*pe,z[1]+(Y[1]-z[1])*pe-j*4*pe*(1-pe),z[2]+(Y[2]-z[2])*pe];ne&&A.bar(ne,he,.01,K.rope,ot.black,3),ae&&ae<re&&A.box(he[0],he[1]-.08,he[2],.05,.07,.05,K.lamp,[1,.72,.36]),ae%5===2&&b(A,he[0],he[1],he[2],.5,6),ne=he}},v=(A,z,Y)=>{let j=-1e9,re=Math.cos(A.r*Math.PI/180),ne=Math.sin(A.r*Math.PI/180);for(let ae of[-.5,0,.5])for(let pe of[-.5,0,.5])j=Math.max(j,t(A.x+ae*z*re-pe*Y*ne,A.z+ae*z*ne+pe*Y*re));return j},p=(A,z,Y,j,re,ne=.42)=>{for(let pe of[-1,1])for(let he of[-1,1])A.post(z+pe*ne/2,Y+he*ne/2,j,re,.035,K.metal,ot.truss,4);let ae=Math.max(2,Math.round((re-j)/.9));for(let pe=0;pe<ae;pe++){let he=j+(re-j)*pe/ae,_e=j+(re-j)*(pe+1)/ae;for(let ve of[-1,1])A.bar([z-ne/2,pe%2?_e:he,Y+ve*ne/2],[z+ne/2,pe%2?he:_e,Y+ve*ne/2],.018,K.metal,ot.truss,3);for(let ve of[-1,1])A.bar([z+ve*ne/2,pe%2?_e:he,Y-ne/2],[z+ve*ne/2,pe%2?he:_e,Y+ne/2],.018,K.metal,ot.truss,3)}},H=(A,z,Y,j=.42)=>{let re=Math.hypot(Y[0]-z[0],Y[2]-z[2])||1,ne=-(Y[2]-z[2])/re*j/2,ae=(Y[0]-z[0])/re*j/2;for(let he of[-1,1])for(let _e of[0,j])A.bar([z[0]+ne*he,z[1]+_e,z[2]+ae*he],[Y[0]+ne*he,Y[1]+_e,Y[2]+ae*he],.032,K.metal,ot.truss,4);let pe=Math.round(re/.8);for(let he=0;he<pe;he++){let _e=he/pe,ve=(he+1)/pe,ie=(Ee,Ue,q)=>[z[0]+(Y[0]-z[0])*Ee+ne*q,z[1]+(Y[1]-z[1])*Ee+Ue,z[2]+(Y[2]-z[2])*Ee+ae*q];for(let Ee of[-1,1])A.bar(ie(_e,he%2?j:0,Ee),ie(ve,he%2?0:j,Ee),.016,K.metal,ot.truss,3)}},X=(A,z,Y,j,re,ne=1.1)=>{for(let ae=0;ae<re;ae++)A.box(z,Y+ae*.62,j,ne,.58,.9,K.flat,ot.black),A.poly([[z-ne*.42,Y+ae*.62+.06,j+.46],[z+ne*.42,Y+ae*.62+.06,j+.46],[z+ne*.42,Y+ae*.62+.52,j+.46],[z-ne*.42,Y+ae*.62+.52,j+.46]],K.flat,[.09,.09,.1])},T=[],E=A=>{let z=u(A.x,A.z).at(A.x,0,A.z,A.r),Y=v(A,A.w,A.d),j=t(A.x,A.z),re=ai[(A.hue||0)%ai.length],ne=A.w,ae=A.d;if(A.kind==="cube"){let pe=Y+A.h;z.box(0,j-.5,0,ne,Y+.35-j+.5,ae,K.wood,ot.deck);for(let he of[-1,1])for(let _e of[-1,1])p(z,he*(ne/2),_e*(ae/2),j-.2,pe,.55);for(let he of[-1,1])H(z,[-ne/2,pe,he*ae/2],[ne/2,pe,he*ae/2],.55),H(z,[he*ne/2,pe,-ae/2],[he*ne/2,pe,ae/2],.55);z.box(0,Y+.4,-ae/2+.1,ne-.8,A.h-.6,.14,K.flat,ot.black);for(let he of[-1,1])z.box(he*(ne/2-.1),Y+.4,-ae*.12,.14,A.h-.6,ae*.7,K.flat,ot.black);for(let he=0;he<8;he++)z.box((he-3.5)*(ne-2)/8,Y+.8+he%3*.5,-ae/2+.24,.16,A.h-2.4,.06,K.lamp,he%2?[.95,.25,.75]:[.35,.55,1]);z.box(0,Y+.35,-ae*.12,3,1.05,.9,K.wood,ot.wood);for(let he of[-1,1])X(z,he*(ne/2+1.4),j,ae/2-.3,6,1.4),X(z,he*(ne/2+1.4),j,-ae/2+.6,4,1.2);for(let he=0;he<8;he++)T.push([z.p((he/7-.5)*(ne-1),pe,(he%2?1:-1)*ae/2),he%2?0:3,he,.8].map((_e,ve)=>ve===1?ai[_e]:_e));b(z,0,Y+2,ae/2+2,1.4,16,c(re)),b(z,-4,Y+2,ae/2+10,1.4,17,c(ai[0])),b(z,4,Y+2,ae/2+17,1.2,17,c(ai[1])),a.push({x:A.x,z:A.z,w:ne+3,d:ae,r:A.r})}else if(A.kind==="den"){let _e=(ve,ie)=>{let Ee=ve/9*Math.PI,Ue=ie/7,q=Math.sin(Math.acos(Math.min(1,Ue*.92)));return[Math.cos(Ee)*ne/2*q,j-.1+Math.sin(Ee)*A.h*q,ae/2-Ue*ae]};for(let ve=0;ve<7;ve++)for(let ie=0;ie<9;ie++){let Ee=[_e(ie,ve),_e(ie+1,ve),_e(ie+1,ve+1),_e(ie,ve+1)],Ue=[.05+h()*.05,.13+h()*.09,.03+h()*.03];z.poly(Ee,K.canvas,Ue),z.poly(Ee.slice().reverse(),K.canvas,Ue.map(q=>q*.6))}for(let ve of[0,3,5]){let ie=null;for(let Ee=0;Ee<=9;Ee++){let Ue=_e(Ee,ve);ie&&z.bar(ie,Ue,.09,K.bamboo,ot.bamboo,5),ie=Ue}}z.box(0,j,-.5,2.6,1.05,.8,K.wood,ot.wood);for(let ve of[-1,1])X(z,ve*(ne/2+.9),j,ae/2-.2,4,1.1);for(let ve=0;ve<9;ve++){let ie=_e(ve,0);z.box(ie[0]*.94,ie[1]*1-.2,ie[2]+.05,.12,.12,.12,K.lamp,[1,.72,.36])}for(let ve=0;ve<4;ve++)T.push([z.p((ve/3-.5)*(ne-3),j+A.h*.7,ae/2),re,ve,.5]);b(z,0,Y+2,ae/2,1.2,11),b(z,0,Y+2,ae/2+7,1.4,16,c(re)),a.push({x:A.x,z:A.z,w:ne,d:ae,r:A.r})}else if(A.big){let pe=Y+1.35,he=pe+A.h;z.box(0,j-.6,0,ne,pe-j+.6,ae,K.wood,ot.deck),z.box(0,j-.6,0,ne+.06,pe-j+.5,ae+.06,K.flat,ot.skirt,"tb");for(let q of[-1,1])for(let S of[-1,1])p(z,q*(ne/2-.3),S*(ae/2-.3),j-.2,he,.6);H(z,[-ne/2,he,ae/2-.3],[ne/2,he,ae/2-.3],.6),H(z,[-ne/2,he,-ae/2+.3],[ne/2,he,-ae/2+.3],.6);for(let q of[-1,1])H(z,[q*(ne/2-.3),he,-ae/2],[q*(ne/2-.3),he,ae/2],.6);let _e=[[-ne/2-.8,he+.75,ae/2+1.4],[ne/2+.8,he+.75,ae/2+1.4],[ne/2+.8,he+.65,-ae/2-.4],[-ne/2-.8,he+.65,-ae/2-.4]],ve=[0,he+2.6,0];for(let q=0;q<4;q++){let S=[_e[q],_e[(q+1)%4],ve];z.poly(S,K.canvas,ot.cloth),z.poly(S.slice().reverse(),K.canvas,ot.cloth.map(ce=>ce*.7))}z.box(0,pe,-ae/2+.5,ne-1.6,A.h-.2,.18,K.flat,ot.black);for(let q=0;q<9;q++)for(let S=0;S<4;S++)if((q*7+S*3)%5<3){let ce=(q-4)*(ne-3)/9,ge=pe+.9+S*(A.h-1.6)/4;z.box(ce,ge,-ae/2+.66,(ne-3)/9*.82,(A.h-1.6)/4*.8,.06,K.canvas,ai[(q+S)%5].map(me=>me*.9))}z.box(0,pe,.2,3.6,1.05,1,K.wood,ot.wood);for(let q of[-1,1])X(z,q*(ne/2+1.3),j,ae/2-.5,8,1.5),p(z,q*(ne/2+1.3),ae/2-1.7,j,he-.4,.5),z.box(q*(ne*.3),pe,ae/2-.6,1.1,.42,.7,K.flat,ot.black);for(let q=0;q<=16;q++){let S=(q/16-.5)*(ne+4);if(z.post(S,ae/2+3,j,j+1.15,.03,K.metal,ot.fence,4),q<16)for(let ce of[.25,1.1])z.bar([S,j+ce,ae/2+3],[S+(ne+4)/16,j+ce,ae/2+3],.022,K.metal,ot.fence,3)}let ie=ae/2+(A.foh||24),Ee=z.p(0,0,ie),Ue=t(Ee[0],Ee[2]);for(let q of[-1,1])for(let S of[-1,1])z.post(q*2,ie+S*1.6,Ue,Ue+2.7,.05,K.metal,ot.truss,4);for(let[q,S]of[[[-2.2,-1.8],[2.2,-1.8]],[[2.2,-1.8],[2.2,1.8]],[[2.2,1.8],[-2.2,1.8]],[[-2.2,1.8],[-2.2,-1.8]]]){let ce=[[S[0],Ue+2.6,ie+S[1]],[q[0],Ue+2.6,ie+q[1]],[0,Ue+3.6,ie]];z.poly(ce,K.canvas,ot.black),z.poly(ce.slice().reverse(),K.canvas,ot.black)}z.box(0,Ue,ie,3.2,1,.9,K.flat,ot.black);for(let q=0;q<7;q++)T.push([z.p((q/6-.5)*(ne-1.5),he-.1,ae/2-.4),re,q,1]);b(z,0,pe+2,ae/2+2,1.1,16);for(let[q,S,ce]of[[-ne*.55,4,0],[ne*.55,4,3],[-9,18,1],[9,18,0],[0,32,3]])b(z,q,pe+2,ae/2+S,1.5,19,c(ai[ce]));a.push({x:A.x,z:A.z,w:ne+4,d:ae,r:A.r})}else{let pe=Y+.45,he=pe+A.h;z.box(0,j-.5,0,ne,pe-j+.5,ae,K.wood,ot.deck);for(let ve of[-1,1])for(let ie of[-1,1])z.post(ve*(ne/2-.2),ie*(ae/2-.2),j,he+(ie<0?.8:0),.11,K.bamboo,ot.bamboo,6);for(let ve of[-1,1])z.bar([-ne/2,he+(ve<0?.8:0),ve*(ae/2-.2)],[ne/2,he+(ve<0?.8:0),ve*(ae/2-.2)],.08,K.bamboo,ot.bamboo,6);for(let ve=0;ve<=6;ve++)z.bar([(ve/6-.5)*ne,he+.8,-ae/2],[(ve/6-.5)*ne,he,ae/2+.6],.05,K.bamboo,ot.bamboo,4);for(let ve=0;ve<4;ve++){let ie=(ve/4-.5)*ne,Ee=((ve+1)/4-.5)*ne,Ue=[[ie,he+.1,ae/2+.5],[Ee,he+.1,ae/2+.5],[Ee,he+.9,-ae/2],[ie,he+.9,-ae/2]],q=ve%2?re:ot.cloth;z.poly(Ue,K.canvas,q),z.poly(Ue.slice().reverse(),K.canvas,q.map(S=>S*.75))}z.box(0,pe,-ae*.05,2.6,1.02,.8,K.wood,ot.wood),z.box(0,pe+1.02,-ae*.05,1.5,.12,.5,K.flat,ot.black);for(let ve of[-1,1])X(z,ve*(ne/2+.9),j,ae/2-.2,4,1);let _e=[[-ne/2-3,j+3.6,ae/2+9],[ne/2+3,j+3.6,ae/2+9]];for(let ve of _e){let ie=z.p(ve[0],0,ve[2]),Ee=t(ie[0],ie[2]);n.lvAt(ie[0],ie[2])<Ee&&!n.poolAt(ie[0],ie[2])&&(z.post(ve[0],ve[2],Ee,Ee+3.7,.06,K.wood,ot.wood,5),D(z,[ve[0]>0?ne/2:-ne/2,he,ae/2],[ve[0],Ee+3.6,ve[2]],.5,14))}for(let ve=0;ve<4;ve++)T.push([z.p((ve/3-.5)*(ne-1),he,ae/2),re,ve,.55]);b(z,0,pe+1.5,ae/2+1,.8,8),b(z,0,pe+1.5,ae/2+4,1.5,16,c(re)),a.push({x:A.x,z:A.z,w:ne,d:ae,r:A.r})}},C=A=>{let z=A.p.map(Ue=>Ue[0]),Y=A.p.map(Ue=>Ue[1]),j=Math.min(...z),re=Math.max(...z),ne=Math.min(...Y),ae=Math.max(...Y),pe=(A.r||0)*Math.PI/180,he=A.gap||5.2,_e=0,ve=(j+re)/2,ie=(ne+ae)/2,Ee=Math.hypot(re-j,ae-ne)/2;for(let Ue=-Ee;Ue<Ee;Ue+=he)for(let q=-Ee;q<Ee;q+=he*(Math.round((q+Ee)/he)%3===2?1.5:1)){let S=ve+Ue*Math.cos(pe)-q*Math.sin(pe)+(h()-.5)*1.1,ce=ie+Ue*Math.sin(pe)+q*Math.cos(pe)+(h()-.5)*1.1;if(_e>=(A.max||900)||!Ou(A.p,S,ce)||h()<.1||Math.abs(S)<552&&Math.abs(ce)<632&&(n.lvAt(S,ce)>t(S,ce)-.15||n.poolAt(S,ce)||!n.treeFree(S,ce,1.5)||n.wall(S,ce,2.2)||n.pathGap(S,ce)<(A.bell?3.7:3.1)||e.keep.some(Re=>Math.hypot(Re[0]-S,Re[1]-ce)<Re[2])))continue;let me=u(S,ce).at(S,0,ce,A.bell?A.r||0:h()*360),Ae=n.yAt(S,ce);if(A.bell)me.cone(2.4,Ae+.6,2.1,K.canvas,[.74,.6,.36],10,0,0,0,6.2832,.34),me.poly([[.6,Ae,2.35],[-.6,Ae,2.35],[0,Ae+1.7,1.6]].reverse(),K.dark,[.08,.05,.03]);else{let Re=1.15+h()*.75,ye=zu[Math.floor(h()*zu.length)],Te=1.1+Re*.22,De=null;for(let Ge=0;Ge<=6;Ge++){let Ne=Ge/6*6.2832,we=[[Math.cos(Ne)*Re,Ae,Math.sin(Ne)*Re],[Math.cos(Ne)*Re*.72,Ae+Te*.72,Math.sin(Ne)*Re*.72]];if(De){let Ke=ye.map(je=>je*(Ge%2?1:.82));me.poly([we[0],De[0],De[1],we[1]],K.canvas,Ke),me.poly([we[1],De[1],[0,Ae+Te,0]],K.canvas,Ke)}De=we}}_e++,_e%9===0&&s.push([S,Ae+1,ce,.35,5])}return _e},y=A=>{let z=A.p.map(_e=>_e[0]),Y=A.p.map(_e=>_e[1]),j=(Math.min(...z)+Math.max(...z))/2,re=(Math.min(...Y)+Math.max(...Y))/2,ne=Math.hypot(Math.max(...z)-j,Math.max(...Y)-re),ae=(A.r||0)*Math.PI/180,pe=[[.75,.75,.74],[.12,.12,.13],[.4,.42,.44],[.45,.05,.04],[.06,.12,.28],[.62,.6,.55]],he=0;for(let _e=-ne;_e<ne;_e+=Math.round((_e+ne)/8)%2?11:5.2)for(let ve=-ne;ve<ne;ve+=2.75){let ie=j+ve*Math.cos(ae)-_e*Math.sin(ae),Ee=re+ve*Math.sin(ae)+_e*Math.cos(ae);if(he>=(A.max||700)||!Ou(A.p,ie,Ee)||h()<.22||Math.abs(ie)<552&&Math.abs(Ee)<632&&(!n.treeFree(ie,Ee,1.8)||n.lvAt(ie,Ee)>t(ie,Ee)-.1))continue;let Ue=u(ie,Ee).at(ie,0,Ee,A.r||0),q=n.yAt(ie,Ee)+.04,S=pe[Math.floor(h()*6)];Ue.box(0,q+.26,0,1.78,.62,4.2,K.metal,S),Ue.box(0,q+.88,-.25,1.5,.52,2.2,K.glass,[.05,.06,.07],"t"),Ue.poly([[-.75,q+1.4,.85],[.75,q+1.4,.85],[.75,q+1.4,-1.35],[-.75,q+1.4,-1.35]],K.metal,S),he++}return he},d=A=>{let z=u(A.x,A.z).at(A.x,0,A.z,A.r),Y=n.yAt(A.x,A.z),j=A.w||7;for(let re of[-1,1])p(z,re*j/2,0,Y-.2,Y+4.6,.7);H(z,[-j/2-.3,Y+4.5,0],[j/2+.3,Y+4.5,0],.7),z.box(0,Y+3.45,0,j-.8,1.05,.1,K.canvas,ai[A.hue||0]);for(let re=0;re<5;re++)z.box((re-2)*(j-2)/5,Y+3.7,.09,.7,.5,.06,K.lamp,[1,.72,.36]);b(z,0,Y+3,0,1.6,13)},M=A=>{for(let z=0;z<A.n;z++){let Y=u(A.x,A.z).at(A.x,0,A.z,A.r),j=(z-(A.n-1)/2)*4.1,re=Y.p(j,0,0);if(n.lvAt(re[0],re[2])>t(re[0],re[2])||n.wall(re[0],re[2],1.6)||!n.treeFree(re[0],re[2],1)||n.pathGap(re[0],re[2])<3)continue;let ne=n.yAt(re[0],re[2]),ae=z%2?ai[(z+(A.hue||0))%5]:ot.cloth;for(let _e of[-1.8,1.8])for(let ve of[-1.4,1.4])Y.post(j+_e,ve,ne,ne+2.5,.04,K.metal,ot.white,4);let pe=[[j-2,ne+2.4,1.6],[j+2,ne+2.4,1.6],[j+2,ne+2.4,-1.6],[j-2,ne+2.4,-1.6]],he=[j,ne+3.4,0];for(let _e=0;_e<4;_e++){let ve=[pe[_e],pe[(_e+1)%4],he];Y.poly(ve,K.canvas,ae),Y.poly(ve.slice().reverse(),K.canvas,ae)}Y.box(j,ne,1.1,3.4,1.02,.55,K.wood,ot.wood),b(Y,j,ne+2.2,0,.9,6)}},P=(A,z,Y)=>{let j=z/2;for(let re=1;re<A.length;re++){let ne=A[re-1],ae=A[re],pe=Math.hypot(ae[0]-ne[0],ae[1]-ne[1])||1e-6;for(;j<=pe;)Y(ne[0]+(ae[0]-ne[0])*j/pe,ne[1]+(ae[1]-ne[1])*j/pe,Math.atan2(ae[0]-ne[0],-(ae[1]-ne[1]))),j+=z;j-=pe}},k=A=>P(A.p,A.gap||5,(z,Y,j)=>{let re=u(z,Y).at(z,0,Y,j*180/Math.PI),ne=t(z,Y),ae=A.w||1.55,pe=2.05,he=22,_e=ie=>{let Ee=ie/he;return Ee<.28?[-ae,ne+pe*Ee/.28,0]:Ee>.72?[ae,ne+pe*(1-Ee)/.28,0]:[-ae*Math.cos((Ee-.28)/.44*Math.PI),ne+pe+ae*.86*Math.sin((Ee-.28)/.44*Math.PI),0]},ve=null;for(let ie=0;ie<=he;ie++){let Ee=_e(ie);if(ve){re.bar(ve,Ee,.13,K.wood,[.17,.13,.07],5);let Ue=[(ve[0]+Ee[0])/2,(ve[1]+Ee[1])/2,0];for(let q=0;q<9;q++){let S=h()*6.28,ce=(h()-.5)*1.2,ge=.34+h()*.42,me=Math.cos(S)*ge,Ae=Math.sin(S)*ge*.7,Re=ce*ge+.05,ye=.55+h()*.6,Te=[.4*ye,.33*ye,.19*ye],De=.028+h()*.02,Ge=[Ue[0]+me,Ue[1]+Re,Ae],Ne=[-Ae/ge*De,De*.8,me/ge*De],we=[[Ue[0]-Ne[0],Ue[1]-Ne[1],-Ne[2]],[Ue[0]+Ne[0],Ue[1]+Ne[1],Ne[2]],Ge];re.poly(we,K.canvas,Te),re.poly(we.slice().reverse(),K.canvas,Te)}for(let q of[-1,1]){let S=[ve[0]*.93,ve[1]-.02,q*.15],ce=[Ee[0]*.93,Ee[1]-.02,q*.15];re.bar(S,ce,.022,K.lamp,[1,.86,.55],4)}}ve=Ee}b(re,0,ne+2.3,0,.85,6.5,[1,.84,.55]),b(re,0,ne+.9,0,.5,4.5,[1,.84,.55])}),Q=A=>{let[z,Y]=[A.a,A.b],j=u(z[0],z[1]).at(0,0,0,0),re=A.h||3.9;for(let ne of[z,Y])A.free||j.post(ne[0],ne[1],t(ne[0],ne[1]),t(ne[0],ne[1])+re,.05,K.wood,ot.wood,5);D(j,[z[0],t(...z)+re,z[1]],[Y[0],t(...Y)+re,Y[1]],.7,Math.max(8,Math.round(Math.hypot(z[0]-Y[0],z[1]-Y[1])/.75)))},$=A=>{for(let z=1;z<A.p.length;z++){let Y=A.p[z-1],j=A.p[z],re=Math.hypot(j[0]-Y[0],j[1]-Y[1])||1,ne=-(j[1]-Y[1])/re*A.w/2,ae=(j[0]-Y[0])/re*A.w/2,pe=Math.max(1,Math.round(re/.45)),he=u(Y[0],Y[1]).at(0,0,0,0);for(let _e of[-1,1])for(let ve=0;ve<pe;ve++){let ie=(ve+.5)/pe,Ee=Y[0]+(j[0]-Y[0])*ie+ne*_e,Ue=Y[1]+(j[1]-Y[1])*ie+ae*_e,q=n.under(Y[0]+(j[0]-Y[0])*ie,Y[1]+(j[1]-Y[1])*ie).g,S=q+(A.y||1.02)-.1*Math.sin(ve*1.1)**2;he.box(Ee,S,Ue,.032,.032,.032,K.lamp,[1,.8,.45]),ve%7===3&&b(he,Ee,S,Ue,.42,5,[1,.8,.45])}}},se=A=>{if(n.pathGap(A.x,A.z)<2.5)return;let z=u(A.x,A.z).at(A.x,0,A.z,A.r),Y=t(A.x,A.z),j=A.w||3.2;for(let ne of[-1,1])for(let ae of[-1,1])z.post(ne*j/2,ae*1.1,Y-.1,Y+2.5,.06,K.wood,ot.wood,4);z.box(0,Y,1.05,j,1.02,.09,K.wood,[.4,.25,.12]),z.box(0,Y+1.02,1,j+.12,.06,.42,K.wood,[.48,.32,.17]),z.box(0,Y,-1.1,j,2.4,.06,K.wood,[.42,.28,.15]);for(let ne of[-1,1])z.box(ne*j/2,Y,0,.06,1.05,2.1,K.wood,[.4,.26,.13]);let re=[[-j/2-.3,Y+2.45,1.5],[j/2+.3,Y+2.45,1.5],[j/2+.3,Y+2.85,-1.4],[-j/2-.3,Y+2.85,-1.4]];z.poly(re,K.wood,[.36,.23,.12]),z.poly(re.slice().reverse(),K.wood,[.3,.19,.1]);for(let ne=0;ne<9;ne++)z.box((ne/8-.5)*j,Y+2.36-.05*(ne%2),1.46,.07,.08,.07,K.lamp,[1,.76,.4]);for(let ne=0;ne<7;ne++)z.box((ne/6-.5)*j*.9,Y+1.1,1.18,.05,.05,.05,K.lamp,[1,.8,.46]);b(z,0,Y+2.1,.6,1.1,7),a.push({x:A.x,z:A.z,w:j,d:2.4,r:A.r})},x=A=>{for(let[z,Y,j]of A){let re=u(z,Y).at(z,0,Y,j),ne=t(z,Y)+.03,ae=[[.62,.18,.12],[.1,.3,.36],[.7,.46,.12]][Math.floor(Math.abs(z*7+Y))%3];re.poly([[-1.5,ne,1.2],[1.5,ne,1.2],[1.5,ne,-1.2],[-1.5,ne,-1.2]],K.canvas,ae),re.box(0,ne+.26,0,1.3,.05,.7,K.wood,[.5,.34,.18]);for(let pe of[-.55,.55])for(let he of[-.25,.25])re.box(pe,ne,he,.05,.27,.05,K.wood,[.4,.26,.13]);for(let[pe,he]of[[-.4,.75],[.4,.75],[-.4,-.75],[.4,-.75]])re.box(pe,ne,he,.42,.1,.42,K.canvas,[.74,.66,.5]);re.box(.2,ne+.31,0,.11,.17,.11,K.lamp,[1,.7,.34]),b(re,.2,ne+.6,0,.6,4)}},g=A=>{for(let[z,Y,j]of A.p){let re=n.aside(z,Y,1.1);if(!re)continue;let[ne,ae]=re,pe=u(ne,ae).at(ne,0,ae,j||0),he=t(ne,ae);pe.box(0,he+.72,0,1.7,.05,.76,K.wood,[.5,.34,.18]);for(let _e of[-1,1]){pe.box(0,he+.42,_e*.72,1.6,.05,.26,K.wood,[.48,.32,.17]);for(let ve of[-1,1])pe.bar([_e*.62,he,ve*.34],[_e*.62,he+.74,-ve*.3],.045,K.wood,[.42,.28,.15],4);pe.box(_e*.55,he,.72,.06,.42,.2,K.wood,ot.wood),pe.box(_e*.55,he,-.72,.06,.42,.2,K.wood,ot.wood)}pe.box(0,he+.77,0,.09,.12,.09,K.lamp,[1,.7,.34])}},_=A=>{for(let z=0;z<A.n;z++){let Y=u(A.x,A.z).at(A.x,0,A.z,A.r),j=(z-(A.n-1)/2)*1.22,re=Y.p(j,0,0);if(n.lvAt(re[0],re[2])>t(re[0],re[2])||n.wall(re[0],re[2],.8)||!n.treeFree(re[0],re[2],.5))continue;let ne=n.yAt(re[0],re[2]),ae=z%4===3?[.42,.46,.48]:[.05,.2,.34];Y.box(j,ne,0,1.12,2.2,1.12,K.canvas,ae),Y.box(j,ne+.12,.57,.72,1.86,.04,K.canvas,[.62,.66,.66]),Y.box(j,ne+2.2,0,1.18,.12,1.18,K.canvas,[.7,.72,.7]),(z===0||z===A.n-1)&&b(Y,j,ne+2.4,.8,.7,6)}},L=A=>{{let pe=n.aside(A.x,A.z,2.4);if(!pe)return;A={...A,x:pe[0],z:pe[1]}}let z=u(A.x,A.z).at(A.x,0,A.z,A.r),Y=n.yAt(A.x,A.z);if(n.lvAt(A.x,A.z)>t(A.x,A.z)||!n.treeFree(A.x,A.z,1.2)||n.wall(A.x,A.z,2))return;for(let pe of[-2,2])for(let he of[-1.6,1.6])z.post(pe,he,Y,Y+2.5,.05,K.metal,ot.white,4);let j=[[-2.2,Y+2.4,1.8],[2.2,Y+2.4,1.8],[2.2,Y+2.4,-1.8],[-2.2,Y+2.4,-1.8]],re=[0,Y+3.7,0],ne=[.86,.86,.84];for(let pe=0;pe<4;pe++){let he=[j[pe],j[(pe+1)%4],re];z.poly(he,K.canvas,ne),z.poly(he.slice().reverse(),K.canvas,ne)}z.box(0,Y,-1.75,4.2,2.4,.05,K.canvas,ne);for(let pe of[-1,1])z.box(pe*2.1,Y,-.2,.05,2.4,3,K.canvas,ne);let ae=[.72,.03,.03];z.box(0,Y+1.95,1.86,.9,.26,.06,K.canvas,ae),z.box(0,Y+1.63,1.86,.26,.9,.06,K.canvas,ae),z.box(0,Y+.45,-.4,.8,.12,2,K.canvas,[.5,.56,.6]),b(z,0,Y+2.2,1.2,1.3,8,[1,.95,.85])},F=A=>{let z=[];for(let re=1;re<A.p.length;re++){let ne=A.p[re-1],ae=A.p[re],pe=Math.max(1,Math.round(Math.hypot(ae[0]-ne[0],ae[1]-ne[1])/5));for(let he=re>1?1:0;he<=pe;he++)z.push([ne[0]+(ae[0]-ne[0])*he/pe,ne[1]+(ae[1]-ne[1])*he/pe])}let Y=(A.w||2.6)/2+.5,j=[null,null];z.forEach((re,ne)=>{let ae=z[Math.max(ne-1,0)],pe=z[Math.min(ne+1,z.length-1)],he=Math.hypot(pe[0]-ae[0],pe[1]-ae[1])||1,_e=-(pe[1]-ae[1])/he*Y,ve=(pe[0]-ae[0])/he*Y,ie=u(re[0],re[1]).at(0,0,0,0);[-1,1].forEach((Ee,Ue)=>{let q=re[0]+_e*Ee,S=re[1]+ve*Ee,ce=n.under(q,S);if(ce.w>ce.g+.05){j[Ue]=null;return}let ge=ce.g;ie.post(q,S,ge,ge+1.5,.03,K.wood,ot.wood,4);let me=[q,ge+1.45,S];if(j[Ue]){let Ae=j[Ue];for(let Re=1;Re<12;Re++){let ye=Re/12;ie.box(Ae[0]+(me[0]-Ae[0])*ye,Ae[1]+(me[1]-Ae[1])*ye-.34*4*ye*(1-ye)-.03,Ae[2]+(me[2]-Ae[2])*ye,.05,.06,.05,K.lamp,[1,.72,.36])}}j[Ue]=me}),s.push([re[0],1,re[1],.85,6])})},B=A=>{let z=u(A.x,A.z).at(A.x,0,A.z,0),Y=n.yAt(A.x,A.z);for(let j=0;j<9;j++){let re=j/9*6.283;z.box(Math.cos(re)*.75,Y,Math.sin(re)*.75,.34,.22,.34,K.stone,[.3,.29,.27])}for(let j=0;j<5;j++){let re=j/5*6.283;z.bar([Math.cos(re)*.5,Y+.05,Math.sin(re)*.5],[0,Y+.62,0],.07,K.wood,[.16,.1,.06],5)}{let j=A.big?1.9:1;if(A.big)for(let re=0;re<8;re++){let ne=re/8*6.283+.3;z.bar([Math.cos(ne)*.95,Y+.05,Math.sin(ne)*.95],[0,Y+1.35,0],.09,K.wood,[.16,.1,.06],5)}z.cone(.3*j,Y+.12,.85*j,K.lamp,[1,.55,.16],7),z.cone(.17*j,Y+.2,1.25*j,K.lamp,[1,.74,.3],6)}for(let j=0;j<10;j++){let re=j/10*6.283+.2,ne=3.6+j%2*.5;z.box(Math.cos(re)*ne,Y,Math.sin(re)*ne,.9,.38,.34,K.wood,ot.wood)}s.push([A.x,1,A.z,A.big?2.4:1.6,A.big?17:11,[1,.46,.14]])},R=A=>{for(let[z,Y]of A){let j=n.under(z,Y);if(j.w<j.g)continue;let re=u(z,Y).at(z,0,Y,0);re.cone(.5,j.w-.02,.55,K.canvas,[.92,.26,.03],9),re.cone(.5,j.w+0,-.25,K.canvas,[.92,.26,.03],9)}};e.keep=e.keep||[];let I={};for(let A of e.stages||[])E(A);for(let A of e.camps||[])I[A.id]=C(A);for(let A of e.cars||[])I[A.id]=y(A);for(let A of e.gates||[])d(A);for(let A of e.paths||[])F(A);for(let A of e.fires||[])B(A);e.buoys&&R(e.buoys);for(let A of e.stalls||[])M(A);for(let A of e.cabins||[])_(A);for(let A of e.arches||[])k(A);for(let A of e.festoons||[])Q(A);for(let A of e.rails||[])$(A);for(let A of e.huts||[])se(A);e.tables&&g({p:e.tables}),e.mats&&x(e.mats);for(let A of e.aid||[])L(A);let V=new rn,W=new rn,w=new rn,G=n.body.add(i);n.meshParts(i,V,W,w);let O=[],N=[],Z=[];for(let[A,z,Y,j]of T){let re=(Y*2.4+A[0])%6.28,ne=[Math.cos(re)*(.2+.16*(Y%3)),1,Math.sin(re)*(.2+.16*(Y%3))],ae=34*j+10;for(let pe=0;pe<2;pe++){let he=pe?[1,0,0]:[0,0,1],_e=.16,ve=3.4*j+1.5,ie=[[A[0]-he[0]*_e,A[1],A[2]-he[2]*_e],[A[0]+he[0]*_e,A[1],A[2]+he[2]*_e],[A[0]+ne[0]*ae+he[0]*ve,A[1]+ae,A[2]+ne[2]*ae+he[2]*ve],[A[0]+ne[0]*ae-he[0]*ve,A[1]+ae,A[2]+ne[2]*ae-he[2]*ve]],Ee=[[-1,0],[1,0],[1,1],[-1,1]];for(let Ue of[0,1,2,0,2,3])O.push(...ie[Ue]),N.push(...z),Z.push(...Ee[Ue],Y+A[0]*.1)}}let ee=null;if(O.length){let A=new St;A.setAttribute("position",new Mt(O,3)),A.setAttribute("col",new Mt(N,3)),A.setAttribute("ru",new Mt(Z,3)),A.computeBoundingSphere();let z=new xt({glslVersion:zt,transparent:!0,depthWrite:!1,side:Nt,blending:Rs,blendSrc:Xi,blendDst:Xi,blendEquation:Fn,uniforms:Object.assign({uMove:{value:o?0:1}},n.U),vertexShader:Lt+"in vec3 col,ru;uniform float uMove;out vec3 vC,vR;void main(){vec3 p=position;float a=ru.y*uMove;p.x+=sin(uTime*.35+ru.z*2.)*6.*a;p.z+=cos(uTime*.29+ru.z*3.)*6.*a;vC=col;vR=ru;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:Lt+"in vec3 vC,vR;layout(location=0) out vec4 oC;void main(){float e=1.-abs(vR.x);float a=e*e*pow(1.-vR.y,1.6)*uNight*1.15;oC=vec4(sqrt(vC)*a,0.);}"});ee=new vt(A,z),ee.renderOrder=30,ee.matrixAutoUpdate=!1,V.add(ee)}n.scene.add(V),n.shadowNear.add(W),n.shadowFar.add(w);let J={count:I,lights:s,show(A){V.visible=W.visible=w.visible=G.on=A;for(let z of a){let Y=n.solids.indexOf(z);A&&Y<0&&n.solids.push(z),!A&&Y>=0&&n.solids.splice(Y,1)}n.lampMap(A?s:[]),n.env.redo(),n.touched()},ray:ee};return J.show(!1),J}var oc=n=>document.querySelector(n),wt=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i},Vs=[["January","February","March","April","May","June","July","August","September","October","November","December"],["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]],Gu=()=>{let n=/[?&]today=(\d{4}-\d\d-\d\d)(?:T(\d\d:\d\d))?/.exec(location.search);if(n)return[n[1],n[2]||"12:00"];try{let e={};for(let t of new Intl.DateTimeFormat("en-US",{timeZone:"America/Mexico_City",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date))e[t.type]=t.value;return[`${e.year}-${e.month}-${e.day}`,`${e.hour}:${e.minute}`]}catch{let e=new Date(Date.now()-216e5).toISOString();return[e.slice(0,10),e.slice(11,16)]}},Vu=()=>Gu()[0],Uo=n=>Date.parse(n+"T00:00:00Z")/864e5;function lc(n,e){let t=oc("#evtext"),i=oc("#evbar"),s={active:null,page:null},a=new Map,r=null,o=null,l=E=>E==null?"":typeof E=="string"?E:E[e.lang()]??E[0],h=E=>{let C=e.lang(),[y,d,M]=E.from.split("-").map(Number),[P,k,Q]=E.to.split("-").map(Number),$=Vs[C];if(E.from===E.to)return C?`${M} de ${$[d-1]} de ${y}`:`${M} ${$[d-1]} ${y}`;if(d===k&&y===P)return C?`${M} al ${Q} de ${$[k-1]} de ${P}`:`${M} to ${Q} ${$[k-1]} ${P}`;let se=y===P?"":C?` de ${y}`:` ${y}`;return C?`${M} de ${$[d-1]}${se} al ${Q} de ${$[k-1]} de ${P}`:`${M} ${$[d-1]}${se} to ${Q} ${$[k-1]} ${P}`},f=E=>{let[C,y]=Gu(),d=Uo(C),M=E.till&&E.till<E.at;for(let P=Uo(E.from);P<=Uo(E.to);P++){let k=new Date(P*864e5).toISOString().slice(0,10);if((E.off||[]).includes(k))continue;let Q=M?P+1:P;if(!(Q<d||Q===d&&E.till&&y>=E.till))return{k:P,on:P<d||P===d&&(!E.at||y>=E.at)}}return null},m=E=>{let C=e.lang(),y=f(E);if(!y)return"";let d=y.k-Uo(Vu());return y.on&&E.at?["On now","Ahora"][C]:d<=0?["Today","Hoy"][C]:d===1?["Tomorrow","Ma\xF1ana"][C]:""},u=()=>Os.filter(f).sort((E,C)=>E.from<C.from?-1:1),b=E=>E.filter(Boolean).join(". "),c=(E,C,y,d,M)=>{let P=wt("button","evrow");d&&P.append(wt("i","",d));let k=wt("div");k.append(wt("b","",E));let Q=wt("span");return M&&Q.append(wt("em","",M+(C?". ":""))),Q.append(C||""),(M||C)&&k.append(Q),P.append(k),P.onclick=y,P},D=(E,C)=>{for(let y of C||[]){if(y.h&&E.append(wt("h3","",l(y.h))),y.p&&E.append(wt("p","",l(y.p))),y.ul){let d=wt("ul");for(let M of y.ul)d.append(wt("li","",l(M)));E.append(d)}if(y.dl){let d=wt("dl",y.dl.some(([M,P])=>l(P).length>70)?"tall":"");for(let[M,P]of y.dl)d.append(wt("dt","",l(M)),wt("dd","",l(P)));E.append(d)}if(y.go&&!e.flat){let d=wt("div","acts");for(let M of y.go){let P=e.places.find(Q=>Q.id===M);if(!P)continue;let k=wt("button","",(e.lang()?P.es:P.en).n);k.onclick=()=>e.visit(P),d.append(k)}E.append(d)}if(y.more){let d=wt("details");d.append(wt("summary","",l(y.more))),D(d,y.in),E.append(d)}if(y.links){let d=wt("div","acts");for(let[M,P]of y.links){let k=wt("a","",l(P));k.href=M,k.target="_blank",k.rel="noopener",d.append(k)}E.append(d)}y.src&&E.append(wt("p","src",l(y.src)))}},v=E=>{try{history.replaceState(null,"",E?"#"+E:location.pathname+location.search)}catch{}},p=(E,C)=>{let y=wt("a","",C);return y.href=E,y.target="_blank",y.rel="noopener",y},H={id:"about",name:[e.t("about",0),e.t("about",1)]};s.root=E=>E==="all"||E==="park"?null:E==="about"||Bs[1].pages.some(C=>C.id===E)?"park":"all";let X=E=>{t.append(wt("h3","",l(E.title)));for(let C of E.pages)t.append(c(l(C.name),l(C.sub),()=>s.show(C.id)))},T=()=>{let E=s.page;if(E){if(t.replaceChildren(),E==="all"){e.title(e.t("events"));let C=u(),y=Vu();C.length||t.append(wt("p","",e.t("evnone")));let d="";for(let M of C){let P=M.from<y,k=Number(M.from.slice(8)),[Q,$]=(P?y:M.from).split("-").map(Number),se=(e.lang()?Vs[1][$-1][0].toUpperCase()+Vs[1][$-1].slice(1):Vs[0][$-1])+" "+Q;se!==d&&(t.append(wt("h3","",se)),d=se);let[x,g,_]=M.to.split("-").map(Number),L=M.from!==M.to?e.lang()?`Hasta el ${_} de ${Vs[1][g-1]}`:`Until ${_} ${Vs[0][g-1]}`:"";t.append(c(l(M.name),b([L,l(M.hours)]),()=>s.show(M.id),P?" ":String(k),m(M)))}X(Bs[0]),e.flat&&(X(Bs[1]),t.append(c(e.t("about"),e.t("aboutsub"),()=>s.show("about"))))}else if(E==="park"){e.title("Las Estacas"),t.append(wt("p","",e.t("sub")+". "+e.t("hours")+"."));let C=wt("div","acts");C.append(p("https://lasestacas.com",e.t("off_site"))),t.append(C);let y=[c(e.t("events"),"",()=>s.show("all"))];for(let d of Bs[1].pages)y.push(c(l(d.name),l(d.sub),()=>s.show(d.id)));y.push(c(e.t("about"),e.t("aboutsub"),()=>s.show("about"))),y[0].style.marginTop="18px",t.append(...y)}else if(E==="about"){e.title(e.t("about"));let C=wt("div");C.innerHTML=e.about(),t.append(...C.childNodes)}else{let C=s.find(E);e.title(l(C.name)),C.from&&t.append(wt("p","when",b([m(C),h(C),l(C.hours)])));let y=wt("div","acts");if(C.pins&&!e.flat){let d=wt("button","main",s.active===C?e.t("evsee"):e.t("evmap"));d.onclick=()=>{s.active!==C&&s.put(C),s.hide()},y.append(d)}C.tickets&&y.append(p(C.tickets,e.t("evtick"))),y.childNodes.length&&t.append(y),D(t,C.body)}t.scrollTop=0}};return s.show=(E,C=!0)=>{s.page=E,e.pick(null,{quiet:1}),e.open("ev"),T(),C&&oc("#ph").focus({preventScroll:!0}),v(E==="all"?s.active?.id:E),e.touched()},s.hide=()=>{s.page&&(s.page=null,e.open(null),v(s.active?.id),e.layout())},s.put=(E,C=!0)=>{s.active===E&&!C||(o&&s.active?.light&&n.env.name!==s.active.light&&(o=null),s.active=E,E&&e.enter(),document.body.classList.toggle("evon",!!E),E?(n.nav.mode!=="map"&&n.nav.toMap(),r?.show(!1),r=null,E.set&&(a.has(E.id)||a.set(E.id,Bu(n,typeof E.set=="function"?E.set(n):E.set)),r=a.get(E.id),r.show(!0)),e.course(E.course?E.course(n):null),E.light&&n.env.name!==E.light?(o=o||n.env.name,e.light(E.light)):!E.light&&o&&(e.light(o),o=null),C&&E.view&&n.nav.flyTo(...innerWidth<innerHeight&&E.viewTall||E.view),v(E.id)):(r?.show(!1),r=null,e.course(null),o&&(e.light(o),o=null),v("")),s.words(),e.layout(),n.touched())},s.words=()=>{s.active&&(i.querySelector("b").textContent=l(s.active.name),i.querySelector("span").textContent=l(s.active.note)||h(s.active));let E=t.scrollTop,C=[...t.querySelectorAll("details")].map(y=>y.open);T(),[...t.querySelectorAll("details")].forEach((y,d)=>{y.open=!!C[d]}),t.scrollTop=E},s.find=E=>Os.find(C=>C.id===E)||Bs.flatMap(C=>C.pages).find(C=>C.id===E)||(E==="about"?H:E==="park"?{id:E,name:"Las Estacas"}:null),s.tag=E=>{let C=s.find(E);return l(C.tag)||l(C.name)+(Os.some(y=>y!==C&&l(y.name)===l(C.name))?", "+h(C):"")},i.querySelector(".off").onclick=()=>{e.pick(null),s.put(null)},i.querySelector(".more").onclick=()=>s.show(s.active.id),s.fest=()=>r,s}var es=[...Fa,...Os.flatMap(n=>(n.pins||[]).map(e=>({...e,ev:n.id})))],et=n=>document.querySelector(n),qt=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i},za=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Hu={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,e){try{localStorage.setItem(n,e)}catch{}}},Kg={estacionamiento:"P",enfermeria:"+",banos_pa:"WC",banos_av:"WC",banos_camp:"WC"},cc=n=>Kg[n.id]||n.sg||"";function Wu(){let n,e=(Hu.get("estacas-lang")||navigator.language||"en").slice(0,2)==="es"?1:0,t=null,i=null,s=!0,a=!0,r=null,o={},l=0,h=0,f=!1,m=(B,R=e)=>pu[B][R],u=B=>(e?B.es:B.en).n,b=document.body,c=()=>matchMedia("(pointer:coarse)").matches,D=()=>innerWidth<760,v={},p=et("#load"),H=et("#load i"),X=et("#load p"),T=et("#card"),E=et("#panel"),C=et("#list"),y=et("#find"),d=et("#labels"),M=et("#hint"),P=et("#ph"),k=et("#back"),Q=()=>{document.documentElement.lang=e?"es":"en",document.title=e?"Las Estacas, mapa en 3D":"Las Estacas, 3D map";for(let B of document.querySelectorAll("[data-t]"))B.textContent=m(B.dataset.t);for(let B of document.querySelectorAll("[data-l]")){let R=m(B.dataset.l);B.setAttribute("aria-label",R),B.title=R}y.placeholder=m("find"),y.setAttribute("aria-label",m("find"));for(let B of document.querySelectorAll("#lang,#lang2"))B.textContent=e?"English":"Espa\xF1ol",B.lang=e?"en":"es"};v.progress=B=>{H.style.transform=`scaleX(${B})`,p.setAttribute("aria-valuenow",Math.round(B*100))},v.slow=()=>{f||(X.textContent=m("slow"))},v.fail=B=>{if(f=!0,b.classList.add("failed"),b.classList.remove("ready"),p.hidden=!1,X.textContent=m(B),B!=="nogl"){let I=et("#again");I.hidden=!1,I.textContent=m("again"),I.onclick=()=>location.reload(),I.focus()}let R=et("#site0");if(R.hidden=!1,R.textContent=m("off_site"),B==="nogl"){let I=()=>{},V=et("#guide0"),W=lc({nav:{mode:"map",toMap:I,flyTo:I},env:{name:"day"},touched:I},{lang:()=>e,t:m,pick:I,open:L,title:F,about:()=>ic[e?"es":"en"],layout:I,enter:I,places:[],touched:I,light:I,course:I,flat:1}),w=()=>{let O=location.hash.slice(1);W.find(O)&&W.show(O)};b.classList.add("flat"),V.hidden=!1,V.textContent=m("guide0"),V.onclick=()=>W.show("all");let G=et("#back");G.onclick=()=>W.show(W.root(W.page)),et("#shut").onclick=()=>W.hide(),new MutationObserver(()=>{G.hidden=!W.page||!W.root(W.page)}).observe(P,{childList:!0}),addEventListener("hashchange",w),addEventListener("keydown",O=>{O.key==="Escape"&&W.hide()}),w()}};let $=B=>{M.replaceChildren(...m(B).split(/(\[[^\]]+\])/).filter(Boolean).map(R=>R[0]==="["?qt("kbd","",R.slice(1,-1)):R)),M.classList.add("on"),clearTimeout(l),l=setTimeout(()=>M.classList.remove("on"),B.startsWith("hWalk")||B.startsWith("hFly")?12e3:7e3)},se=(B,R)=>{o[B]||(o[B]=1,$(R))},x=null,g=null,_={list:"places",ev:"evb",view:"viewb"},L=B=>{x=B;for(let R of["list","card","ev","view"])b.classList.toggle(R,R===B);b.classList.toggle("open",!!B);for(let R in _)et("#"+_[R]).setAttribute("aria-expanded",R===B&&(R!=="ev"||v.ev?.page!=="park"&&v.ev?.root(v.ev.page)!=="park"))},F=B=>{P.textContent=B};return Q(),v.ready=B=>{n=B;let R=n.nav,I=new xe,V=te=>{let Me=we.active;return te.ev?!!Me&&Me.id===te.ev:!Me||!Me.only||Me.only.includes(te.id)},W=es.map(te=>{let Me=qt("div","pin"),Pe=qt("span"),Le=cc(te);Me.append(Pe),Le&&Me.append(qt("b","",Le==="~"?"":Le)),Me.append(qt("i")),d.append(Me);let ze=0,U=5;for(let ue of n.site.B)Math.hypot(ue.x-te.x,ue.z-te.z)<Math.max(ue.w,ue.d)*.55&&(ze=Math.max(ze,ue.h),U=Math.max(U,Math.max(ue.w,ue.d)*.75));let le=Math.max(n.hAt(te.x,te.z),n.under(te.x,te.z).w),de=te.c==="water";return{p:te,e:Me,s:Pe,own:U,wet:de,g:!!Le,cls:"pin"+(de?" water":"")+(Le?" sign":"")+(Le==="~"?" drop":""),st:Le?42:de?26:18,hi:le+(ze?ze+.5:de?0:1),lo:le+(de?1:2.6),x:0,y:0,w:0,on:0,txt:!1}}),w=()=>{for(let te of W)te.s.textContent=u(te.p),te.w=0;requestAnimationFrame(()=>{for(let te of W)te.w=te.s.offsetWidth})};w(),document.fonts?.ready.then(w);let G=te=>{let Me=R.eye,Pe=te.p.x-Me.x,Le=te.p.z-Me.z,ze=Math.hypot(Pe,Le),U=Math.floor((ze-te.own)/1.2);for(let le=2;le<U;le++)if(n.blocked(Me.x+Pe/ze*le*1.2,Me.z+Le/ze*le*1.2,0))return!1;return!0},O=[...document.querySelectorAll(".sheet,#name,#hint,#pad,#thumb button,#evbar")],N=()=>{let te=R.mode,Me=R.state(),Pe=te!=="map"&&!Me.fly,Le=te==="map"?Me.d:Me.fly?Math.max(60,Me.h*2.2):60,ze=t?0:Le>1500?11:Le>1150?10:Le>560?8:Le>330?6:Le>170?3:0,U=[];for(let oe of O)if(oe.offsetWidth&&(oe!==M||oe.classList.contains("on"))){let Ce=oe.getBoundingClientRect();Ce.width&&U.push([Ce.left-3,Ce.top-3,Ce.right+3,Ce.bottom+3])}let le=[...W].sort((oe,Ce)=>(Ce.p===i)-(oe.p===i)||(Pe?oe.dist-Ce.dist:Ce.p.p+(Ce.txt?1.5:0)-oe.p.p-(oe.txt?1.5:0))),de=oe=>oe[0]<6||oe[2]>innerWidth-6||oe[1]<4||U.some(Ce=>oe[0]<Ce[2]&&oe[2]>Ce[0]&&oe[1]<Ce[3]&&oe[3]>Ce[1]),ue=0;for(let oe of le){let Ce=oe.p,ke=Ce===i,Fe=s&&!R.wet&&oe.vis&&(V(Ce)||ke||t&&Ce.c===t&&(!Ce.ev||we.active?.id===Ce.ev))&&(!t||Ce.c===t||ke);Fe&&te!=="map"&&!ke&&(Fe=oe.dist<(Me.fly?Math.max(150,Me.h*5):60)),Fe&&Pe&&!ke&&(Fe=ue<4&&oe.dist>3&&G(oe));let Ve=!1;if(Fe){let qe=oe.w/2+(ke?5:1),Qe=oe.wet?25:21,tt=[oe.x-qe,oe.y-oe.st-Qe,oe.x+qe,oe.y-oe.st+3],Xe=[oe.x-13,oe.y-41,oe.x+13,oe.y+2];(ke||Ce.p>=ze&&(!oe.g||Le<=170||t))&&(ke||!de(tt)&&!de([oe.x-2,oe.y-oe.st,oe.x+2,oe.y]))?(Ve=!0,U.push(tt,Xe),oe.box=[tt,[oe.x-5,oe.y-oe.st,oe.x+5,oe.y+4]]):oe.g&&Le<=560&&Ce.p>=ze-2&&!de(Xe)?(U.push(Xe),oe.box=[Xe]):t&&!de([oe.x-3,oe.y-oe.st,oe.x+3,oe.y])?oe.box=[[oe.x-9,oe.y-oe.st,oe.x+9,oe.y+3]]:Fe=!1}Fe&&ue++,oe.on=Fe,oe.txt=Ve,oe.e.className=oe.cls+(Fe?" on":"")+(Ve?" txt":"")+(ke?" sel":"")}},Z=()=>{let te=n.camera,Me=R.mode==="map"||R.eye.fly&&R.mode==="walk",Pe=innerWidth,Le=innerHeight;for(let ze of W)I.set(ze.p.x,Me?ze.hi:ze.lo,ze.p.z),ze.dist=I.distanceTo(te.position),I.project(te),ze.vis=I.z<1&&I.z>-1&&Math.abs(I.x)<1.05&&Math.abs(I.y)<1.05,ze.x=(I.x+1)*Pe/2,ze.y=(1-I.y)*Le/2,ze.on&&(ze.e.style.transform=`translate(${ze.x.toFixed(1)}px,${ze.y.toFixed(1)}px)`)},ee=(te,Me)=>{let Pe=null,Le=c()?12:8;for(let ze of W)if(ze.on&&ze.box)for(let U of ze.box){let le=Math.max(U[0]-te,te-U[2],U[1]-Me,Me-U[3],0);le<Le&&(Le=le,Pe=ze)}return Pe};n.canvas.addEventListener("pointermove",te=>{te.pointerType==="mouse"&&!te.buttons&&(n.canvas.style.cursor=ee(te.clientX,te.clientY)?"pointer":"")});let J=te=>te<1e3?Math.round(te/10)*10+" m":(te/1e3).toFixed(1)+" km",A=Fa.find(te=>te.id==="taquilla"),z=null,Y=()=>{r=null,n.small.route.visible=n.small.routeX.visible=!1,z&&(r=z,j())},j=()=>{if(!r)return;let te=R.mode==="map"?R.state().d:30,Me=R.mode!=="map"&&!r.course?.2:Math.min(Math.max(te*.0042,.42),4.2),Pe=r.p,Le=[],ze=[],U=[],le=0;for(let de=0;de<Pe.length;de++){let ue=Pe[Math.max(de-1,0)],oe=Pe[Math.min(de+1,Pe.length-1)],Ce=Math.hypot(oe[0]-ue[0],oe[1]-ue[1])||1,ke=-(oe[1]-ue[1])/Ce*Me,Fe=(oe[0]-ue[0])/Ce*Me;de&&(le+=Math.hypot(Pe[de][0]-Pe[de-1][0],Pe[de][1]-Pe[de-1][1]));let Ve=n.under(Pe[de][0],Pe[de][1]).g,qe=r.course?Math.max(n.lvAt(Pe[de][0],Pe[de][1]),Ve)+.1:Math.max(Ve,n.hAt(Pe[de][0],Pe[de][1]))+.14;for(let Qe of[-1,1])Le.push(Pe[de][0]+ke*Qe,qe,Pe[de][1]+Fe*Qe),ze.push(Qe,le/Math.max(Me*2.2,1));if(de){let Qe=de*2;U.push(Qe-2,Qe-1,Qe,Qe-1,Qe+1,Qe)}}for(let de of[n.small.route,n.small.routeX]){de.geometry.dispose();let ue=new St;ue.setAttribute("position",new Mt(Le,3)),ue.setAttribute("ru",new Mt(ze,2)),ue.setIndex(U),de.geometry=ue,de.visible=!0}r.w=te},re=0,ne="",ae=()=>{let te=s&&!R.wet?i?.ln?i.ln:t==="infra"?Object.keys(Da).join():"":"",Me=n.small.infra;if(Me.visible=!!te,!te)return;let Pe=R.mode==="map"?R.state().d:30,Le=Math.min(Math.max(Pe*.0036,.5),5);if(te===ne&&Math.abs(Le/re-1)<.12)return;ne=te,re=Le;let ze=[],U=[],le=[],de=[];for(let oe of te.split(","))for(let Ce of Da[oe]){let ke=[];for(let Ve=1;Ve<Ce.length;Ve++){let qe=Ce[Ve-1],Qe=Ce[Ve],tt=Math.max(1,Math.ceil(Math.hypot(Qe[0]-qe[0],Qe[1]-qe[1])/6));for(let Xe=Ve>1?1:0;Xe<=tt;Xe++)ke.push([qe[0]+(Qe[0]-qe[0])*Xe/tt,qe[1]+(Qe[1]-qe[1])*Xe/tt])}let Fe=ze.length/3;ke.forEach((Ve,qe)=>{let Qe=ke[Math.max(qe-1,0)],tt=ke[Math.min(qe+1,ke.length-1)],Xe=Math.hypot(tt[0]-Qe[0],tt[1]-Qe[1])||1,pt=-(tt[1]-Qe[1])/Xe*Le,kt=(tt[0]-Qe[0])/Xe*Le,Rt=Math.max(n.under(Ve[0],Ve[1]).g,n.lvAt(Ve[0],Ve[1]))+.3;for(let ut of[-1,1])ze.push(Ve[0]+pt*ut,Rt,Ve[1]+kt*ut),U.push(ut,0),le.push(...su[oe]);if(qe){let ut=Fe+qe*2;de.push(ut-2,ut-1,ut,ut-1,ut+1,ut)}})}let ue=new St;ue.setAttribute("position",new Mt(ze,3)),ue.setAttribute("ru",new Mt(U,2)),ue.setAttribute("ink",new Mt(le,3)),ue.setIndex(de),Me.geometry.dispose(),Me.geometry=ue},pe=te=>{if(te.nr)return null;let Me=R.state(),Pe=R.mode!=="map",Le=Pe?[Me.x,Me.z]:[-149,-154];if(!Pe&&te===A||te.n||Math.abs(te.z)>640||te.id==="sta_isabel"||te.id==="porton")return null;let ze=n.route(Le[0],Le[1],te.x,te.z);return ze&&{...ze,here:Pe}},he=(te,Me,Pe)=>{let Le=qt("button",te,m(Me));return Le.onclick=Pe,Le},_e=()=>{let te=i;if(!te||x!=="card")return;let Me=e?te.es:te.en;F(Me.n),k.hidden=!g,T.replaceChildren(qt("p","",Me.t));let Pe=[te.ev?we.tag(te.ev)+".":"",te.a?te.a>1?e?`Lugar aproximado, puede variar ${te.a} m.`:`Approximate spot, up to ${te.a} m off.`:m("approx")+".":""].filter(Boolean).join(" ");Pe&&T.append(qt("p","note",Pe));let Le=qt("div","acts"),ze=r&&r.id===te.id,U=ze?r:pe(te);U&&T.append(qt("p","dist",`${U.min} ${m(U.here?R.mode==="map"?"fromw":"fromh":"fromt")}, ${J(U.len).replace(" ","\xA0")}`));let le=ze&&R.mode==="map";if(Math.abs(te.z)<630&&te.id!=="sta_isabel"){let de=te.s||[te.x,te.z],ue=n.under(de[0],de[1]),oe=te.c==="water"&&te.id!=="buceo"&&te.id!=="rentas"&&te.id!=="asoleadero";Le.append(he(le?"go":"main go",oe&&ue.w-ue.g>1.1?"swim":"stand",()=>{let Ce=oe?te.s||[te.x,te.z]:ge(te),ke=n.under(Ce[0],Ce[1]);R.walkAt(Ce[0],Ce[1],Ce[2]??te.x,Ce[3]??te.z,oe&&ke.w-ke.g>.3),S()&&Ne(null)}))}if(U){let de=he("way",ze?"clear":"route",ue=>{let oe=!1;r&&r.id===te.id?Y():(r={...pe(te)||U,id:te.id},j(),oe=R.mode==="map"),_e(),me(),oe?R.fit(r.p,ce()):r&&S()&&Ie(),(ue.detail&&R.mode!=="map"?n.canvas:T.querySelector(".way"))?.focus({preventScroll:!0})});ze&&de.setAttribute("aria-pressed","true"),Le.append(de)}le&&Le.append(he("main walkit","walkit",ve)),Le.childNodes.length&&T.append(Le)},ve=()=>{let te=r.p,Me=te[0],Pe=1;for(;Pe<te.length-1&&Math.hypot(te[Pe][0]-Me[0],te[Pe][1]-Me[1])<6;)Pe++;R.walkAt(Me[0],Me[1],te[Pe][0],te[Pe][1]),Ie()},ie=0,Ee=0,Ue=0,q=()=>{let te=R.state(),Me=performance.now(),Pe=r&&r.id===i?.id&&r.here;if(!(R.mode!=="walk"||!i||!Pe&&x!=="card"||Me-Ue<900||Math.hypot(te.x-ie,te.z-Ee)<10)){if(ie=te.x,Ee=te.z,Ue=Me,Pe){let Le=pe(i);Le&&(r={...Le,id:i.id},j())}x==="card"&&!T.contains(document.activeElement)&&_e()}},S=()=>D()||c()&&innerHeight<=520,ce=()=>{let te=x?E.getBoundingClientRect():null,Me=innerWidth,Pe=innerHeight;return D()&&innerHeight>innerWidth?[28,96,Me-28,(te?te.top:Pe-70)-24]:[96,110,(te?te.left:Me)-50,Pe-110]},ge=te=>{if(te.s)return te.s;let Me=null,Pe=1e9;for(let Le of n.site.L)if(Le.walk)for(let ze=1;ze<Le.p.length;ze++){let U=Le.p[ze-1],le=Le.p[ze],de=Math.max(1,Math.ceil(Math.hypot(le[0]-U[0],le[1]-U[1])/2));for(let ue=0;ue<=de;ue++){let oe=U[0]+(le[0]-U[0])*ue/de,Ce=U[1]+(le[1]-U[1])*ue/de,ke=Math.abs(Math.hypot(oe-te.x,Ce-te.z)-13);ke<Pe&&!n.blocked(oe,Ce,.6)&&!n.posts.some(Fe=>Math.hypot(Fe[0]-oe,Fe[1]-Ce)<3.5)&&(Pe=ke,Me=[oe,Ce])}}return Me&&Pe<16?Me:[te.x,te.z]},me=()=>{!x||R.mode!=="map"?R.want=[0,0]:D()&&innerHeight>innerWidth?R.want=[0,Math.round((E.offsetHeight-60)/2)]:R.want=[Math.round((E.offsetWidth+24)/2),0]};addEventListener("resize",me);let Ae=et("#evtext"),Re=null,ye=()=>x==="ev"?{page:we.page,y:Ae.scrollTop,open:[...Ae.querySelectorAll("details")].map(te=>te.open)}:x==="list"?{cat:t,q:y.value,y:C.scrollTop}:null,Te=(te,Me)=>{te.page?(we.show(te.page,!1),[...Ae.querySelectorAll("details")].forEach((Pe,Le)=>{Pe.open=!!te.open[Le]}),Ae.scrollTop=te.y,P.focus({preventScroll:!0})):(je(!0),t=te.cat,y.value=te.q,Se(),N(),C.scrollTop=te.y,([...C.querySelectorAll(".row")].find(Le=>Le._p===Me)||et("#shut")).focus({preventScroll:!0}))},De=te=>{let Me=ye();R.mode!=="map"&&R.toMap(),Ne(te,{from:Me})},Ge=()=>{let te=i?i.id:we.page&&we.page!=="all"?we.page:we.active?.id;try{history.replaceState(null,"",te?"#"+te:location.pathname+location.search)}catch{}},Ne=(te,Me={})=>{let Pe=i,Le=Me.from!==void 0?Me.from:te===Pe?g:ye();if(i=te,n.clear=te&&te.d<=62?[te.x,Math.max(n.hAt(te.x,te.z),1)+1,te.z,Math.min(Math.max(te.d*.24,9),15)]:null,(!te||Pe!==te)&&Y(),te&&te.ev&&we.active?.id!==te.ev&&we.put(we.find(te.ev),!1),te){g=Le;let ze=document.activeElement?.closest?.("#list,#evtext");we.page=null,L("card"),_e(),T.scrollTop=0,y.blur(),ze&&P.focus({preventScroll:!0}),R.mode==="map"&&!Me.stay&&R.flyTo(te.x,te.z,Math.max(te.d*(D()?1.5:1.15),34),{az:Me.az,y:Math.max(n.hAt(te.x,te.z),n.under(te.x,te.z).w)+1})}else x==="card"&&(E.contains(document.activeElement)&&n.canvas.focus({preventScroll:!0}),L(null),t&&(t=null,Se()));Me.quiet||Ge(),me(),N();for(let ze of C.querySelectorAll(".row"))ze.setAttribute("aria-current",ze._p===te?"true":"false")};G.card=1;let we=lc(n,{lang:()=>e,t:m,pick:Ne,open:te=>{te&&t&&(t=null,Se()),L(te),k.hidden=!(we.page&&we.root(we.page)),me(),N()},title:F,about:()=>ic[e?"es":"en"],layout:()=>{t==="event"&&!we.active&&(t=null),Se(),N()},visit:te=>De(te),enter:()=>{t=null},places:es,touched:()=>n.touched(),light:te=>ts(te),course:te=>{!te&&!z||(z=te?{p:te,len:0,id:"~",course:1}:null,Y())}}),Ke=()=>{let te=location.hash.slice(1);try{te=decodeURIComponent(te)}catch{}if(!te){i&&Ne(null),we.page&&we.hide(),we.active&&we.put(null);return}let Me=es.find(Le=>Le.id===te);if(Me){Me!==i&&(R.mode!=="map"&&R.toMap(),Ne(Me));return}let Pe=we.find(te);Pe&&we.active?.id===te&&i&&Ne(null),Pe&&we.page!==te&&we.active?.id!==te&&(Pe.set&&we.put(Pe),we.show(te,!1))};R.onTap=(te,Me)=>{let Pe=ee(te,Me);if(Pe){Ne(Pe.p,{stay:R.mode!=="map"});return}if(x){it();return}if(R.mode==="map"){let Le=R.hit(te,Me),ze=Math.max(10,R.state().d*.03),U=null,le=ze;for(let de of es){if(!V(de))continue;let ue=Math.hypot(de.x-Le[0],de.z-Le[1]);ue<le&&(le=ue,U=de)}U&&Ne(U)}};let je=te=>{te?(i&&Ne(null),we.page=null,Ge(),F(m("places")),L("list"),k.hidden=!0,!t&&we.active&&(t=""),Se()):x==="list"&&(y.blur(),L(null),y.value="",t&&(t=null),Se()),me(),N()},it=()=>{if(x==="list")je(!1);else if(x==="card")Ne(null);else if(x==="ev")we.hide();else if(x==="view"){let te=Re;Re=null,L(null),te?Te(te):i&&(L("card"),_e()),me(),N()}},fe=te=>es.filter(Me=>Me.c===te&&(te!=="event"||V(Me))).sort((Me,Pe)=>u(Me).localeCompare(u(Pe),e?"es":"en")),Oe=te=>{let Me=qt("button","row"),Pe=qt("span","",u(te));return te.ev&&Pe.append(qt("small","",we.tag(te.ev))),Me.append(Pe),Me._p=te,Me.setAttribute("aria-current",te===i?"true":"false"),Me.onclick=()=>De(te),Me},Se=()=>{let te=za(y.value.trim());if(C.replaceChildren(),!te){let Le=Object.keys(Ua);we.active&&Le.sort((ze,U)=>(U==="event")-(ze==="event"));for(let ze of Le){let U=fe(ze);if(!U.length)continue;let le=qt("section"),de=qt("button","sec",Ua[ze][e]),ue=t===ze;de.append(qt("span","",U.length)),de.setAttribute("aria-expanded",ue),de._k=ze,de.onclick=()=>{t=ue?null:ze,Se(),N(),!ue&&R.mode==="map"&&R.fit(U.map(Ce=>[Ce.x,Ce.z]),ce());let oe=[...C.querySelectorAll(".sec")].find(Ce=>Ce._k===ze);oe.focus({preventScroll:!0}),oe.scrollIntoView({block:ue?"nearest":"start"})},le.append(de),ue&&le.append(...U.map(Oe)),C.append(le)}return}let Me=Le=>{let ze=" "+za(u(Le)),U=" "+za(Le.en.n+" "+Le.es.n+" "+Le.id+" "+(Le.k||""));return ze.startsWith(" "+te)?0:ze.includes(" "+te)?1:U.includes(" "+te)?2:U.includes(te)?3:(" "+za(Ua[Le.c][0]+" "+Ua[Le.c][1]+(cc(Le)?" "+cc(Le):""))).includes(" "+te)?4:te.length>2&&za(Le.en.t+" "+Le.es.t).includes(te)?5:9},Pe=es.map(Le=>[Me(Le),Le]).filter(Le=>Le[0]<9).sort((Le,ze)=>Le[0]-ze[0]||u(Le[1]).localeCompare(u(ze[1]),e?"es":"en"));Pe.length?C.append(...Pe.map(Le=>Oe(Le[1]))):C.append(qt("p","none",m("none"))),C.scrollTop=0};y.addEventListener("focus",()=>b.classList.add("typing")),y.addEventListener("blur",()=>b.classList.remove("typing")),C.addEventListener("touchmove",()=>y.blur(),{passive:!0}),y.addEventListener("input",()=>{y.value.trim()&&(t=null),Se(),N()});let Be=window.visualViewport,He=()=>b.style.setProperty("--vv",Math.round(Be.height)+"px");Be&&(Be.addEventListener("resize",He),He()),y.addEventListener("keydown",te=>{if(te.key==="Enter"){let Me=C.querySelector(".row");Me&&Me.click()}te.key==="ArrowDown"&&(te.preventDefault(),C.querySelector("button")?.focus())}),C.addEventListener("keydown",te=>{let Me=[...C.querySelectorAll("button")],Pe=Me.indexOf(document.activeElement);te.key==="ArrowDown"&&(te.preventDefault(),Me[Math.min(Pe+1,Me.length-1)]?.focus()),te.key==="ArrowUp"&&(te.preventDefault(),Pe<=0?y.focus():Me[Pe-1].focus())}),et("#places").onclick=()=>{x==="list"?je(!1):(je(!0),c()||y.focus())},et("#evb").onclick=()=>x==="ev"&&(we.page==="all"||we.root(we.page)==="all")?we.hide():we.show("all"),et("#plate").onclick=()=>we.page==="park"?we.hide():we.show("park"),et("#viewb").onclick=()=>{if(x==="view"){it();return}Re=ye(),x==="list"&&je(!1),we.page=null,Ge(),F(m("view")),L("view"),k.hidden=!0,me(),N()},et("#shut").onclick=()=>{let te=x==="ev"&&(we.page==="park"||we.root(we.page)==="park")?"plate":_[x];it(),(te&&R.mode==="map"?et("#"+te):n.canvas).focus({preventScroll:!0})},k.onclick=()=>{x==="card"?Te(g,i):we.show(we.root(we.page))};let Ie=()=>{S()&&x&&(Re=null,x==="list"?je(!1):x==="ev"?we.hide():L(null),me(),N())},Ze=()=>{let te=R.mode,Me=R.isPlan(),Pe=te==="walk"&&R.eye.fly;for(let[Le,ze]of[["air",te==="map"],["plan",te==="map"&&Me],["walk",te==="walk"&&!Pe],["fly",Pe],["float",te==="float"]])et("#"+Le).setAttribute("aria-pressed",ze);et("#plan b").textContent=Me?"3D":"2D",b.dataset.mode=te,b.classList.toggle("fly",Pe)};et("#air").onclick=()=>{R.mode!=="map"?R.toMap():R.home(),i||se("air",c()?"hAirT":"hAir"),Ze()},et("#plan").onclick=()=>{R.plan(),Ze()},et("#walk").onclick=()=>{if(R.mode==="map"&&r&&!r.course)return ve();(R.mode!=="walk"||R.eye.fly)&&R.walk(),Ie()},et("#fly").onclick=()=>{R.fly(),Ie()},et("#float").onclick=()=>{R.mode!=="float"&&(Ne(null),R.float())},R.onMode=()=>{h=0,R.press(null),R.mode==="map"&&i&&!x&&L("card"),M.classList.remove("on"),x==="list"&&je(!1),me(),Ze(),$e(),r&&j(),i&&_e(),R.mode==="walk"?$((R.eye.fly?"hFly":R.eye.swim?"hSwim":"hWalk")+(c()?"T":"")):R.run=!1,Li(),document.activeElement?.closest?.("#modes,#thumb")&&n.canvas.focus({preventScroll:!0}),R.mode==="float"&&$("hFloat"),n.touched()},R.onEnd=()=>$("rideEnd");let $e=()=>{et("#fast").textContent=m(R.speed>1?"slower":"faster")};et("#fast").onclick=()=>{R.speed=R.speed>1?1:4,$e()};let at=et("#tape"),ct=et("#tape div"),Xt=4,Yt=R.rideEnd;ct.style.setProperty("--len",Math.round(Yt*Xt)+"px"),at.setAttribute("aria-valuemax",Math.round(Yt));let Oa=["borbollon","brujo","chica","asoleadero","pozaazul","puente1","aforo","amate","puente2"].map(te=>Fa.find(Me=>Me.id===te)).map(te=>[te,n.river.near(te.x,te.z)[0]]),Ba=()=>{ct.replaceChildren();let te=(Me,Pe,Le)=>{let ze=qt("span",Le,Pe);ze.style.left=Me*Xt+"px",ct.append(ze)};for(let[Me,Pe]of Oa)te(Pe,u(Me));for(let Me=100;Me<Yt;Me+=100)Oa.some(Pe=>Math.abs(Pe[1]-Me)<34)||te(Me,Me+" m","n")};Ba();let Va=()=>{let te=R.eye.s,Me=at.clientWidth/2-4;for(let Le of ct.children){Le._w??=Le.offsetWidth/2;let ze=Math.abs(parseFloat(Le.style.left)-te*Xt);Le.style.visibility=ze+Le._w>Me?"hidden":""}ct.style.transform=`translateX(${(-te*Xt).toFixed(1)}px)`;let Pe=Math.round(te/10)*10;at._m!==Pe&&(at._m=Pe,at.setAttribute("aria-valuenow",Math.round(te)),at.setAttribute("aria-valuetext",`${J(te)} ${m("spring")}`))},Ii=te=>{R.eye.s=Math.min(Math.max(te,0),Yt),n.touched()},Pi=null;at.addEventListener("pointerdown",te=>{Pi=te.clientX,at.setPointerCapture(te.pointerId),te.preventDefault(),at.focus({preventScroll:!0})}),at.addEventListener("pointermove",te=>{Pi!==null&&(Ii(R.eye.s-(te.clientX-Pi)/Xt),Pi=te.clientX)});for(let te of["pointerup","pointercancel"])at.addEventListener(te,()=>{Pi=null});at.addEventListener("keydown",te=>{let Me={ArrowRight:20,ArrowUp:20,ArrowLeft:-20,ArrowDown:-20}[te.key];Me?(te.preventDefault(),te.stopPropagation(),Ii(R.eye.s+Me)):(te.key==="Home"||te.key==="End")&&(te.preventDefault(),Ii(te.key==="Home"?0:Yt))});let Li=()=>{let te=R.eye,Me=te.fly||te.swim;et("#rise").textContent=m(Me?"up":"jump"),et("#dive").textContent=m(te.fly?"down":"dive"),et("#dive").hidden=!Me;let Pe=et("#run");Pe.textContent=m(Me?"fast":"run"),Pe.setAttribute("aria-pressed",!!R.run)};et("#run").onclick=()=>{R.run=!R.run,Li()},addEventListener("click",te=>{te.detail&&R.mode!=="map"&&te.target.closest?.("#modes,#side,#thumb,#fast,#viewb,#viewp,#evbar,#lang")&&n.canvas.focus({preventScroll:!0})}),et("#zin").onclick=()=>R.zoom(.6),et("#zout").onclick=()=>R.zoom(1.67),et("#north").onclick=()=>{R.mode==="map"?R.north():R.eye.yaw=0},et("#names").onclick=te=>{s=!s,te.currentTarget.setAttribute("aria-pressed",s),N()},et("#trees").onclick=te=>{a=!a,te.currentTarget.setAttribute("aria-pressed",a),n.setTrees(a),n.touched()};let ts=te=>{n.setLight(te),b.dataset.light=te;for(let Me of document.querySelectorAll("#light button"))Me.setAttribute("aria-pressed",Me.dataset.k===te)};for(let te of document.querySelectorAll("#light button"))te.onclick=()=>ts(te.dataset.k);b.dataset.light="day",et("#lang").onclick=et("#lang2").onclick=()=>{M.classList.remove("on"),e=e?0:1,Hu.set("estacas-lang",e?"es":"en"),Q(),w(),we.words(),Se(),_e(),Ba(),(x==="view"||x==="list")&&F(m(x==="view"?"view":"places")),at._m=-1,$e(),Li(),requestAnimationFrame(()=>requestAnimationFrame(N))};let nn=et("#pad"),ns=et("#pad i"),Di=null,Gs=te=>{let Me=nn.getBoundingClientRect(),Pe=(te.clientX-Me.left-Me.width/2)/(Me.width*.32),Le=(te.clientY-Me.top-Me.height/2)/(Me.width*.32),ze=Math.max(1,Math.hypot(Pe,Le)),U=Math.hypot(te.clientX-Me.left-Me.width/2,te.clientY-Me.top-Me.height/2)>Me.width*.53;ns.style.transform=`translate(${Pe/ze*36}px,${Le/ze*36}px)`,nn.classList.toggle("run",U),R.stick([Pe/ze,Le/ze,U])};nn.addEventListener("pointerdown",te=>{Di=te.pointerId,nn.setPointerCapture(Di),Gs(te),te.preventDefault()}),nn.addEventListener("pointermove",te=>{te.pointerId===Di&&Gs(te)});for(let te of["pointerup","pointercancel"])nn.addEventListener(te,()=>{Di=null,ns.style.transform="",nn.classList.remove("run"),R.stick(null)});for(let[te,Me]of[["dive","down"],["rise","up"]]){let Pe=et("#"+te);Pe.addEventListener("pointerdown",Le=>{Pe.setPointerCapture(Le.pointerId),R.press(Me),Le.preventDefault()});for(let Le of["pointerup","pointercancel","lostpointercapture"])Pe.addEventListener(Le,()=>R.press(Me,!1))}addEventListener("keydown",te=>{te.key==="Escape"&&(x?et("#shut").click():R.mode!=="map"?R.toMap():we.active&&we.put(null)),te.key==="/"&&document.activeElement!==y&&(te.preventDefault(),je(!0),y.focus())}),addEventListener("hashchange",()=>{Ke()});let is=et("#north svg"),Hs=9,Ni=null,Ws="",qs=0;v.frame=()=>{Z();let te=R.state();h++%(R.mode==="map"?4:8)===0&&(N(),Ze());let Me=n.camera.matrixWorld.elements.map(Le=>Le.toFixed(3)).join();Me!==Ws&&(Ws=Me,clearTimeout(qs),qs=setTimeout(N,90)),Math.abs(te.az-Hs)>.004&&(Hs=te.az,is.style.transform=`rotate(${-te.az*57.2958}deg)`);let Pe=R.mode==="walk"&&!!te.swim;Pe!==Ni&&(Ni=Pe,b.classList.toggle("swim",Pe),Li(),Pe&&h>9&&se("swim",c()?"hSwimT":"hSwim")),R.mode==="float"&&Va(),q(),r&&R.mode==="map"&&Math.abs(te.d/r.w-1)>.2&&j(),ae()},v.pick=Ne,v.route=()=>r,v.light=ts,v.places=Fa,v.all=es,v.ev=we,we.words(),n.ui=v,Ze(),$e(),Se(),b.classList.add("ready"),p.hidden=!0,Ke(),x||se("air",c()?"hAirT":"hAir")},v.frame=()=>{},v}var Xu=window.FILES,Mn=Wu(),Qg=n=>new Promise(e=>setTimeout(e,n)),e1=Object.values(Xu).reduce((n,e)=>n+e[1],0),hc=0;async function uc(n){let[e,t]=Xu[n];for(let i=0;;i++){let s=0;try{let a=new AbortController,r=setTimeout(()=>a.abort(),3e4),o=await fetch(e,{signal:a.signal});if(!o.ok)throw Object.assign(new Error(n+" "+o.status),{final:o.status===404||o.status===410});let l=o.body.getReader(),h=[];for(;;){let{done:f,value:m}=await l.read();if(clearTimeout(r),f)break;r=setTimeout(()=>a.abort(),3e4),h.push(m),s+=m.length,hc+=m.length,Mn.progress(Math.min(hc/e1,1)*.86)}return new Blob(h)}catch(a){if(hc-=s,i>=2||a.final)throw a;await Qg(700*(i+1))}}}var qu=async n=>{let e=await uc(n),t=new Uint8Array(await e.slice(0,2).arrayBuffer());return t[0]===31&&t[1]===139&&(e=await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).blob()),e.arrayBuffer()},t1=async n=>JSON.parse(await(await uc(n)).text()),n1=async n=>{let e=await uc(n);try{return await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let t=new Image;return t.src=URL.createObjectURL(e),await t.decode(),t}},Fo=()=>new Promise(n=>{let e=new MessageChannel;e.port1.onmessage=n,e.port2.postMessage(0)});async function i1(){let n=document.getElementById("c"),e=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820,t={canvas:n,phone:e,quality:e?.62:1,time:0,solids:[],extra:[],decks:[],posts:[],still:matchMedia("(prefers-reduced-motion:reduce)").matches};window.LE=t;let i;try{let ee=n.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!ee)throw 0;i=new Po({canvas:n,context:ee,antialias:!0,alpha:!1})}catch{Mn.fail("nogl");return}t.renderer=i,i.autoClear=!1,i.outputColorSpace=Bi,i.info.autoReset=!1,i.sortObjects=!0,n.addEventListener("webglcontextlost",ee=>{ee.preventDefault(),t.lost=!0,Mn.fail("lost")}),t.scene=new Vi,t.shadowNear=new Vi,t.shadowFar=new Vi,t.camera=new jt(42,1,.2,9e3);for(let ee of[t.scene,t.shadowNear,t.shadowFar])ee.matrixWorldAutoUpdate=!1;let s=setTimeout(()=>Mn.slow(),12e3),a;try{let ee=["world.json","site.json","plants.json"],[J,A,z,Y,j,...re]=await Promise.all([...ee.map(t1),qu("world.bin"),qu("plants.bin"),...["ground","mask","canopy","ring","far","leaf","bark","s_litter","s_cover","s_rock","s_sand","s_straw"].map(ne=>n1(ne+".webp"))]);a={J,site:A,PJ:z,wb:Y,pb:j,im:re}}catch(ee){clearTimeout(s),console.error(ee),Mn.fail("fail");return}clearTimeout(s),Mn.progress(.9),await Fo();let{J:r,site:o,PJ:l,wb:h,pb:f,im:m}=a;t.J=r,t.PJ=l,t.PB=f,t.wb=h,t.site=o,o.pools=r.pools;let u=t.D={},b={"<f4":Float32Array,"<u4":Uint32Array,"<i2":Int16Array,i1:Int8Array};for(let ee in r.i){let[J,A,z]=r.i[ee];u[ee]=b[z]?new b[z](h,J,A):[J,A]}let c=Math.min(8,i.capabilities.getMaxAnisotropy()),D=(ee,J,A=!0)=>{let z=new Kt(ee);return z.flipY=!1,z.premultiplyAlpha=!1,z.colorSpace=On,z.wrapS=z.wrapT=J?gi:Tn,z.minFilter=A?Rn:Et,z.magFilter=Et,z.generateMipmaps=A,z.anisotropy=c,z.needsUpdate=!0,z},[v,p,H,X,T,E,C,y,d,M,P,k]=m;t.tex={ground:D(v),mask:D(p,!1,!0),canopy:D(H),ring:D(X),far:D(T),leaf:D(E),bark:D(C,!0),litter:D(y,!0),cover:D(d,!0),rock:D(M,!0),sand:D(P,!0),straw:D(k,!0)};for(let ee in t.tex){let J=t.tex[ee],A=J.image;i.initTexture(J),A.close?.(),await Fo()}Mn.progress(.91);let Q=()=>({value:new xe}),$=ee=>({value:ee}),se=new un(new Uint8Array([0,255,128,255]),1,1);se.needsUpdate=!0;let x=t.U={uCam:Q(),uSun:Q(),uSunC:Q(),uUp:Q(),uDn:Q(),uMoon:Q(),uTime:$(0),uNight:$(0),uFog:$(0),uExp:$(1),uWet:$(0),uCamL:$(-99),uClr:$(new yt(0,0,0,0)),uK:$(new xe(.42,.072,.052)),uWs:Q(),uCanopy:$(t.tex.canopy),uLamp:$(null),uRip:$(Qh()),uShN:$(null),uShF:$(null),uMN:$(new bt),uMF:$(new bt),uTx:$(new ht(.1,.4)),uZen:Q(),uHor:Q(),uGlow:Q(),uFogC:Q()};t.depthMat=(ee,J,A)=>new xt({glslVersion:zt,vertexShader:ee,fragmentShader:J||"precision highp float;layout(location=0) out vec4 oC;void main(){oC=vec4(1.);}",uniforms:A||{},side:Nt});let g=0;t.touched=()=>{g=0},cu(t),t.body=du(t),Kh(t),Mn.progress(.92),await Fo(),eu(t),au(t),Mn.progress(.95),await Fo(),t.plants=iu(t),t.small=ru(t);let _=t.env=lu(t);t.route=hu(t);let L=t.nav=fu(t);L.rideEnd=Math.min(t.river.len-6,1180);let F=ee=>{t.trees.on=ee,x.uCanopy.value=ee?t.tex.canopy:se,t.plants.show(ee),_.redo()},B=0,R=1,I=e?1.75:2,V=()=>{let ee=innerWidth,J=innerHeight,A=Math.min(devicePixelRatio||1,I,Math.sqrt((e?22e5:38e5)/(ee*J)))*R;(A!==B||n._w!==ee||n._h!==J)&&(B=A,n._w=ee,n._h=J,i.setPixelRatio(A),i.setSize(ee,J,!1),t.camera.aspect=ee/J,t.camera.updateProjectionMatrix(),t.touched())};t.setLight=ee=>{_.set(ee),t.touched()},t.setTrees=F,_.set("day"),V(),L.home();let W=performance.now(),w=0,G=0,O=0,N=new bt;function Z(ee){if(t.raf=requestAnimationFrame(Z),t.lost)return;let J=(ee-W)/1e3;g+=J,!(g>25&&L.mode!=="float"&&(O^=1))&&(W=ee,V(),t.time+=Math.min(J,.1),x.uTime.value=t.time,t.draw(J),J<.25&&g<20&&!document.hidden&&(w+=J,++G>=45&&(w/G>.03&&R>.5&&(R=Math.max(.5,R*.84),R<.75&&(t.quality=Math.min(t.quality,.7))),w=G=0)))}t.draw=ee=>{L.update(ee);let J=t.camera,A=J.position;x.uCam.value.copy(A),x.uWet.value=L.wet?1:0,x.uCamL.value=L.wet?L.level:-99,N.copy(J.projectionMatrix).invert().premultiply(J.matrixWorld),_.sky.uniforms.uInv.value.copy(N);let z=L.state(),Y=x.uClr.value,j=t.clear&&L.mode==="map"&&z.d<330?t.clear[3]:0;if(j&&(Y.x!==t.clear[0]||Y.z!==t.clear[2])&&Y.set(t.clear[0],t.clear[1],t.clear[2],0),Y.w!==j){let ve=Y.w;Y.w=t.still?j:j>ve?Math.min(j,ve+ee*26):Math.max(j,ve-ee*40),Y.w===j&&_.stale()}let re=z.fly?z.h-t.hAt(z.x,z.z):0,ne=L.mode==="map"?Math.min(Math.max(z.d*.62,34),230):42+re*1.3,ae=z.x,pe=z.z;ne=[34,42,60,90,140,230].find(ve=>ve>=ne)||230;let he=L.mode==="map"?0:24+re*.5;_.near(ae+Math.sin(z.az)*he,t.hAt(ae,pe)+2,pe-Math.cos(z.az)*he,ne),t.plants.update(J);let _e=t.small;if(_e.grass.visible=re<11&&(L.mode!=="map"||A.y-t.hAt(A.x,A.z)<11),_e.weed.visible=re<22&&(L.mode!=="map"||A.y-t.hAt(A.x,A.z)<22),_e.fish.visible=_e.weed.visible||z.d<120,_e.weed.visible){let[ve]=t.river.near(A.x,A.z),ie=t.river.at(ve),Ee=t.river.at(ve+6),Ue=Math.hypot(Ee.x-ie.x,Ee.z-ie.z)||1;_e.weed.material.uniforms.uFlow.value.set((Ee.x-ie.x)/Ue,(Ee.z-ie.z)/Ue)}i.info.reset(),i.setRenderTarget(null),i.clear(!0,!0,!1),i.render(t.scene,J),Mn.frame(ee)},document.addEventListener("visibilitychange",()=>{W=performance.now()}),!t.lost&&(t.draw(.016),!t.lost&&(Mn.progress(1),Mn.ready(t),requestAnimationFrame(ee=>{W=ee,Z(ee)})))}i1().catch(n=>{console.error(n),Mn.fail("fail")});
