var sc=0,No=1,rc=2;var ks=1,ac=2,ss=3,ci=0,Ze=1,Ee=2,Ln=0,rs=1,Fo=2,Oo=3,Bo=4,sa=5;var Gn=100,oc=101,lc=102,cc=103,hc=104,uc=200,ra=201,dc=202,fc=203,zo=204,Vs=205,pc=206,mc=207,gc=208,xc=209,vc=210,_c=211,yc=212,Mc=213,bc=214,Rr=0,Ir=1,Pr=2,Ki=3,Lr=4,Dr=5,ji=6,Ur=7,ko=0,Sc=1,wc=2,bn=0,Vo=1,Go=2,Ho=3,Wo=4,Xo=5,qo=6,Yo=7;var Zo=300,hi=301,Ci=302,aa=303,oa=304,Gs=306,ti=1e3,cn=1001,Nr=1002,Re=1003,Tc=1004;var Hs=1005;var ge=1006,la=1007;var pn=1008;var Je=1009,Jo=1010,$o=1011,ui=1012,ca=1013,Sn=1014,sn=1015,rn=1016,ha=1017,ua=1018,as=1020,Ko=35902,jo=35899,Qo=1021,tl=1022,Ke=1023,hn=1026,di=1027,Ri=1028,da=1029,fi=1030,fa=1031;var pa=1033,Ws=33776,Xs=33777,qs=33778,Ys=33779,ma=35840,ga=35841,xa=35842,va=35843,_a=36196,ya=37492,Ma=37496,ba=37488,Sa=37489,Zs=37490,wa=37491,Ta=37808,Aa=37809,Ea=37810,Ca=37811,Ra=37812,Ia=37813,Pa=37814,La=37815,Da=37816,Ua=37817,Na=37818,Fa=37819,Oa=37820,Ba=37821,za=36492,ka=36494,Va=36495,Ga=36283,Ha=36284,Js=36285,Wa=36286;var vs=2300,Fr=2301,Er=2302,Ao=2303,Eo=2400,Co=2401,Ro=2402;var Ac=3200;var el=0,Ec=1,wn="",en="srgb",bi="srgb-linear",_s="linear",he="srgb";var Cr=7680;var Cc=519,Rc=512,Ic=513,Pc=514,os=515,Lc=516,Dc=517,Xa=518,Uc=519,$s=35044,nl=35048;var Le="300 es",yn=2e3,ys=2001;function Yh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nc(){let i=Ms("canvas");return i.style.display="block",i}var Fl={},Qi=null;function bs(...i){let t="THREE."+i.shift();Qi?Qi("log",t,...i):console.log(t,...i)}function Fc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=Fc(i);let t="THREE."+i.shift();if(Qi)Qi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Fc(i);let t="THREE."+i.shift();if(Qi)Qi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Mi(...i){let t=i.join(" ");t in Fl||(Fl[t]=!0,Xt(...i))}function Oc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bc={[Rr]:Ir,[Pr]:ji,[Lr]:Ur,[Ki]:Dr,[Ir]:Rr,[ji]:Pr,[Ur]:Lr,[Dr]:Ki},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var io=Math.PI/180,Or=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Jh(i,t){return(i%t+t)%t}function so(i,t,e){return(1-e)*i+e*t}function Cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Qt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],y=r[a+2],R=r[a+3];if(f!==R||l!==h||c!==d||u!==y){let g=l*h+c*d+u*y+f*R;g<0&&(h=-h,d=-d,y=-y,R=-R,g=-g);let p=1-o;if(g<.9995){let B=Math.acos(g),V=Math.sin(B);p=Math.sin(p*B)/V,o=Math.sin(o*B)/V,l=l*p+h*o,c=c*p+d*o,u=u*p+y*o,f=f*p+R*o}else{l=l*p+h*o,c=c*p+d*o,u=u*p+y*o,f=f*p+R*o;let B=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=B,c*=B,u*=B,f*=B}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],y=r[a+3];return t[e]=o*y+u*f+l*d-c*h,t[e+1]=l*y+u*h+c*f-o*d,t[e+2]=c*y+u*d+o*h-l*f,t[e+3]=u*y-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*y,this._y=c*d*f-h*u*y,this._z=c*u*y+h*d*f,this._w=c*u*f-h*d*y;break;case"YXZ":this._x=h*u*f+c*d*y,this._y=c*d*f-h*u*y,this._z=c*u*y-h*d*f,this._w=c*u*f+h*d*y;break;case"ZXY":this._x=h*u*f-c*d*y,this._y=c*d*f+h*u*y,this._z=c*u*y+h*d*f,this._w=c*u*f-h*d*y;break;case"ZYX":this._x=h*u*f-c*d*y,this._y=c*d*f+h*u*y,this._z=c*u*y-h*d*f,this._w=c*u*f+h*d*y;break;case"YZX":this._x=h*u*f+c*d*y,this._y=c*d*f+h*u*y,this._z=c*u*y-h*d*f,this._w=c*u*f-h*d*y;break;case"XZY":this._x=h*u*f-c*d*y,this._y=c*d*f-h*u*y,this._z=c*u*y+h*d*f,this._w=c*u*f+h*d*y;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rt=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ro.copy(this).projectOnVector(t),this.sub(ro)}reflect(t){return this.sub(ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ro=new rt,Ol=new un,Zt=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],y=n[8],R=s[0],g=s[3],p=s[6],B=s[1],V=s[4],S=s[7],O=s[2],M=s[5],I=s[8];return r[0]=a*R+o*B+l*O,r[3]=a*g+o*V+l*M,r[6]=a*p+o*S+l*I,r[1]=c*R+u*B+f*O,r[4]=c*g+u*V+f*M,r[7]=c*p+u*S+f*I,r[2]=h*R+d*B+y*O,r[5]=h*g+d*V+y*M,r[8]=h*p+d*S+y*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,y=e*f+n*h+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/y;return t[0]=f*R,t[1]=(s*c-u*n)*R,t[2]=(o*n-s*a)*R,t[3]=h*R,t[4]=(u*e-s*l)*R,t[5]=(s*r-o*e)*R,t[6]=d*R,t[7]=(n*l-c*e)*R,t[8]=(a*e-n*r)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ao.makeScale(t,e)),this}rotate(t){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ao.makeRotation(-t)),this}translate(t,e){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ao=new Zt,Bl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $h(){let i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wn?_s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bi]:{primaries:t,whitePoint:n,transfer:_s,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ne=$h();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oi,Br=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oi===void 0&&(Oi=Ms("canvas")),Oi.width=t.width,Oi.height=t.height;let s=Oi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kh=0,ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oo(s[a].image)):r.push(oo(s[a]))}else r=oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Br.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var jh=0,lo=new rt,Be=class i extends Rn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=cn,s=cn,r=ge,a=pn,o=Ke,l=Je,c=i.DEFAULT_ANISOTROPY,u=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Qn(),this.name="",this.source=new ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(lo).x}get height(){return this.source.getSize(lo).y}get depth(){return this.source.getSize(lo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case Nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case Nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Zo;Be.DEFAULT_ANISOTROPY=1;var oe=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],y=l[9],R=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-R)<.01&&Math.abs(y-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+R)<.1&&Math.abs(y+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let V=(c+1)/2,S=(d+1)/2,O=(p+1)/2,M=(u+h)/4,I=(f+R)/4,m=(y+g)/4;return V>S&&V>O?V<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(V),s=M/n,r=I/n):S>O?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=m/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=I/r,s=m/r),this.set(n,s,r,e),this}let B=Math.sqrt((g-y)*(g-y)+(f-R)*(f-R)+(h-u)*(h-u));return Math.abs(B)<.001&&(B=1),this.x=(g-y)/B,this.y=(f-R)/B,this.z=(h-u)/B,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zr=class extends Rn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Be(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ts(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends zr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kr=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,h,d,y,R,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,d,y,R,g)}set(t,e,n,s,r,a,o,l,c,u,f,h,d,y,R,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=y,p[11]=R,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,y=o*u,R=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+y*c,e[5]=h-R*c,e[9]=-o*l,e[2]=R-h*c,e[6]=y+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,y=c*u,R=c*f;e[0]=h+R*o,e[4]=y*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-y,e[6]=R+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,y=c*u,R=c*f;e[0]=h-R*o,e[4]=-a*f,e[8]=y+d*o,e[1]=d+y*o,e[5]=a*u,e[9]=R-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,y=o*u,R=o*f;e[0]=l*u,e[4]=y*c-d,e[8]=h*c+R,e[1]=l*f,e[5]=R*c+h,e[9]=d*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,y=o*l,R=o*c;e[0]=l*u,e[4]=R-h*f,e[8]=y*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+y,e[10]=h-R*f}else if(t.order==="XZY"){let h=a*l,d=a*c,y=o*l,R=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+R,e[5]=a*u,e[9]=d*f-y,e[2]=y*f-d,e[6]=o*u,e[10]=R*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qh,t,tu)}lookAt(t,e,n){let s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Yn.crossVectors(n,Qe),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Yn.crossVectors(n,Qe)),Yn.normalize(),ar.crossVectors(Qe,Yn),s[0]=Yn.x,s[4]=ar.x,s[8]=Qe.x,s[1]=Yn.y,s[5]=ar.y,s[9]=Qe.y,s[2]=Yn.z,s[6]=ar.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],y=n[2],R=n[6],g=n[10],p=n[14],B=n[3],V=n[7],S=n[11],O=n[15],M=s[0],I=s[4],m=s[8],w=s[12],U=s[1],G=s[5],q=s[9],T=s[13],P=s[2],x=s[6],v=s[10],_=s[14],E=s[3],A=s[7],N=s[11],F=s[15];return r[0]=a*M+o*U+l*P+c*E,r[4]=a*I+o*G+l*x+c*A,r[8]=a*m+o*q+l*v+c*N,r[12]=a*w+o*T+l*_+c*F,r[1]=u*M+f*U+h*P+d*E,r[5]=u*I+f*G+h*x+d*A,r[9]=u*m+f*q+h*v+d*N,r[13]=u*w+f*T+h*_+d*F,r[2]=y*M+R*U+g*P+p*E,r[6]=y*I+R*G+g*x+p*A,r[10]=y*m+R*q+g*v+p*N,r[14]=y*w+R*T+g*_+p*F,r[3]=B*M+V*U+S*P+O*E,r[7]=B*I+V*G+S*x+O*A,r[11]=B*m+V*q+S*v+O*N,r[15]=B*w+V*T+S*_+O*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],y=t[3],R=t[7],g=t[11],p=t[15],B=l*d-c*h,V=o*d-c*f,S=o*h-l*f,O=a*d-c*u,M=a*h-l*u,I=a*f-o*u;return e*(R*B-g*V+p*S)-n*(y*B-g*O+p*M)+s*(y*V-R*O+p*I)-r*(y*S-R*M+g*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],y=t[12],R=t[13],g=t[14],p=t[15],B=e*o-n*a,V=e*l-s*a,S=e*c-r*a,O=n*l-s*o,M=n*c-r*o,I=s*c-r*l,m=u*R-f*y,w=u*g-h*y,U=u*p-d*y,G=f*g-h*R,q=f*p-d*R,T=h*p-d*g,P=B*T-V*q+S*G+O*U-M*w+I*m;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/P;return t[0]=(o*T-l*q+c*G)*x,t[1]=(s*q-n*T-r*G)*x,t[2]=(R*I-g*M+p*O)*x,t[3]=(h*M-f*I-d*O)*x,t[4]=(l*U-a*T-c*w)*x,t[5]=(e*T-s*U+r*w)*x,t[6]=(g*S-y*I-p*V)*x,t[7]=(u*I-h*S+d*V)*x,t[8]=(a*q-o*U+c*m)*x,t[9]=(n*U-e*q-r*m)*x,t[10]=(y*M-R*S+p*B)*x,t[11]=(f*S-u*M-d*B)*x,t[12]=(o*w-a*G-l*m)*x,t[13]=(e*G-n*w+s*m)*x,t[14]=(R*V-y*O-g*B)*x,t[15]=(u*O-f*V+h*B)*x,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,y=r*f,R=a*u,g=a*f,p=o*f,B=l*c,V=l*u,S=l*f,O=n.x,M=n.y,I=n.z;return s[0]=(1-(R+p))*O,s[1]=(d+S)*O,s[2]=(y-V)*O,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(h+p))*M,s[6]=(g+B)*M,s[7]=0,s[8]=(y+V)*I,s[9]=(g-B)*I,s[10]=(1-(h+R))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bi.set(s[0],s[1],s[2]).length(),o=Bi.set(s[4],s[5],s[6]).length(),l=Bi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,u=1/o,f=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=f,gn.elements[9]*=f,gn.elements[10]*=f,e.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=yn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),y,R;if(l)y=r/(a-r),R=a*r/(a-r);else if(o===yn)y=-(a+r)/(a-r),R=-2*a*r/(a-r);else if(o===ys)y=-a/(a-r),R=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=R,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=yn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),y,R;if(l)y=1/(a-r),R=a/(a-r);else if(o===yn)y=-2/(a-r),R=-(a+r)/(a-r);else if(o===ys)y=-1/(a-r),R=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=y,c[14]=R,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bi=new rt,gn=new ue,Qh=new rt(0,0,0),tu=new rt(1,1,1),Yn=new rt,ar=new rt,Qe=new rt,kl=new ue,Vl=new un,ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eu=0,Gl=new rt,zi=new un,Nn=new ue,or=new rt,fs=new rt,nu=new rt,iu=new un,Hl=new rt(1,0,0),Wl=new rt(0,1,0),Xl=new rt(0,0,1),ql={type:"added"},su={type:"removed"},ki={type:"childadded",child:null},co={type:"childremoved",child:null},dn=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new ei,n=new un,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Zt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Hl,t)}rotateY(t){return this.rotateOnAxis(Wl,t)}rotateZ(t){return this.rotateOnAxis(Xl,t)}translateOnAxis(t,e){return Gl.copy(t).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hl,t)}translateY(t){return this.translateOnAxis(Wl,t)}translateZ(t){return this.translateOnAxis(Xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(fs,or,this.up):Nn.lookAt(or,fs,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Nn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ql),ki.child=t,this.dispatchEvent(ki),ki.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(su),co.child=t,this.dispatchEvent(co),co.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ql),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,nu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new rt(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ru={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let R of t.hand.values()){let g=e.getJointPose(R,n),p=this._getHandJoint(c,R);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,y=.005;c.inputState.pinching&&h>d+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ru)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},lr={h:0,s:0,l:0};function ho(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Jh(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ho(a,r,t+1/3),this.g=ho(a,r,t),this.b=ho(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=zc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ne.workingToColorSpace(Ve.copy(this),t),Math.round(ie(Ve.r*255,0,255))*65536+Math.round(ie(Ve.g*255,0,255))*256+Math.round(ie(Ve.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=en){ne.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(lr);let n=so(Zn.h,lr.h,e),s=so(Zn.s,lr.s,e),r=so(Zn.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new ae;ae.NAMES=zc;var Si=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new rt,Fn=new rt,uo=new rt,On=new rt,Vi=new rt,Gi=new rt,Yl=new rt,fo=new rt,po=new rt,mo=new rt,go=new oe,xo=new oe,vo=new oe,jn=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Fn.subVectors(n,e),uo.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Fn),l=xn.dot(uo),c=Fn.dot(Fn),u=Fn.dot(uo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,y=(a*u-o*l)*h;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return go.setScalar(0),xo.setScalar(0),vo.setScalar(0),go.fromBufferAttribute(t,e),xo.fromBufferAttribute(t,n),vo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(go,r.x),a.addScaledVector(xo,r.y),a.addScaledVector(vo,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Fn.subVectors(t,e),xn.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),xn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vi.subVectors(s,n),Gi.subVectors(r,n),fo.subVectors(t,n);let l=Vi.dot(fo),c=Gi.dot(fo);if(l<=0&&c<=0)return e.copy(n);po.subVectors(t,s);let u=Vi.dot(po),f=Gi.dot(po);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Vi,a);mo.subVectors(t,r);let d=Vi.dot(mo),y=Gi.dot(mo);if(y>=0&&d<=y)return e.copy(r);let R=d*c-l*y;if(R<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(Gi,o);let g=u*y-d*f;if(g<=0&&f-u>=0&&d-y>=0)return Yl.subVectors(r,s),o=(f-u)/(f-u+(d-y)),e.copy(s).addScaledVector(Yl,o);let p=1/(g+R+h);return a=R*p,o=h*p,e.copy(n).addScaledVector(Vi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),hr.subVectors(this.max,ps),Hi.subVectors(t.a,ps),Wi.subVectors(t.b,ps),Xi.subVectors(t.c,ps),Jn.subVectors(Wi,Hi),$n.subVectors(Xi,Wi),xi.subVectors(Hi,Xi);let e=[0,-Jn.z,Jn.y,0,-$n.z,$n.y,0,-xi.z,xi.y,Jn.z,0,-Jn.x,$n.z,0,-$n.x,xi.z,0,-xi.x,-Jn.y,Jn.x,0,-$n.y,$n.x,0,-xi.y,xi.x,0];return!_o(e,Hi,Wi,Xi,hr)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,Hi,Wi,Xi,hr))?!1:(ur.crossVectors(Jn,$n),e=[ur.x,ur.y,ur.z],_o(e,Hi,Wi,Xi,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bn=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],vn=new rt,cr=new ni,Hi=new rt,Wi=new rt,Xi=new rt,Jn=new rt,$n=new rt,xi=new rt,ps=new rt,hr=new rt,ur=new rt,vi=new rt;function _o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),u=n.dot(vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var kn=au();function au(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function ou(i){Math.abs(i)>65504&&Xt("DataUtils.toHalfFloat(): Value out of range."),i=ie(i,-65504,65504),kn.floatView[0]=i;let t=kn.uint32View[0],e=t>>23&511;return kn.baseTable[e]+((t&8388607)>>kn.shiftTable[e])}function lu(i){let t=i>>10;return kn.uint32View[0]=kn.mantissaTable[kn.offsetTable[t]+(i&1023)]+kn.exponentTable[t],kn.floatView[0]}var Ts=class{static toHalfFloat(t){return ou(t)}static fromHalfFloat(t){return lu(t)}},Pe=new rt,dr=new Qt,cu=0,Se=class extends Rn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$s,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var As=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Es=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}},hu=new ni,ms=new rt,yo=new rt,In=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);let e=ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(yo)),this.expandByPoint(ms.copy(t.center).sub(yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},uu=0,ln=new ue,Mo=new dn,qi=new rt,tn=new ni,gs=new ni,Fe=new rt,be=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?Es:As)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Mo.lookAt(t),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(tn.min,gs.min),tn.expandByPoint(Fe),Fe.addVectors(tn.max,gs.max),tn.expandByPoint(Fe)):(tn.expandByPoint(gs.min),tn.expandByPoint(gs.max))}tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Fe.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(t,c),Fe.add(qi)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Se(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let m=0;m<n.count;m++)o[m]=new rt,l[m]=new rt;let c=new rt,u=new rt,f=new rt,h=new Qt,d=new Qt,y=new Qt,R=new rt,g=new rt;function p(m,w,U){c.fromBufferAttribute(n,m),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,U),h.fromBufferAttribute(r,m),d.fromBufferAttribute(r,w),y.fromBufferAttribute(r,U),u.sub(c),f.sub(c),d.sub(h),y.sub(h);let G=1/(d.x*y.y-y.x*d.y);isFinite(G)&&(R.copy(u).multiplyScalar(y.y).addScaledVector(f,-d.y).multiplyScalar(G),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-y.x).multiplyScalar(G),o[m].add(R),o[w].add(R),o[U].add(R),l[m].add(g),l[w].add(g),l[U].add(g))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let m=0,w=B.length;m<w;++m){let U=B[m],G=U.start,q=U.count;for(let T=G,P=G+q;T<P;T+=3)p(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let V=new rt,S=new rt,O=new rt,M=new rt;function I(m){O.fromBufferAttribute(s,m),M.copy(O);let w=o[m];V.copy(w),V.sub(O.multiplyScalar(O.dot(w))).normalize(),S.crossVectors(M,w);let G=S.dot(l[m])<0?-1:1;a.setXYZW(m,V.x,V.y,V.z,G)}for(let m=0,w=B.length;m<w;++m){let U=B[m],G=U.start,q=U.count;for(let T=G,P=G+q;T<P;T+=3)I(t.getX(T+0)),I(t.getX(T+1)),I(t.getX(T+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new rt,r=new rt,a=new rt,o=new rt,l=new rt,c=new rt,u=new rt,f=new rt;if(t)for(let h=0,d=t.count;h<d;h+=3){let y=t.getX(h+0),R=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,R),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,R),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(R,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,y=0;for(let R=0,g=l.length;R<g;R++){o.isInterleavedBufferAttribute?d=l[R]*o.data.stride+o.offset:d=l[R]*u;for(let p=0;p<u;p++)h[y++]=c[d++]}return new Se(h,u,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$s,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},qe=new rt,Ye=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){bs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){bs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bo=new rt,du=new rt,fu=new Zt,_n=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bo.subVectors(n,e).cross(du.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fu.getNormalMatrix(t),s=this.coplanarPoint(bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pu=0,wi=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=rs,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vs,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zn=new rt,So=new rt,fr=new rt,pr=new rt,Vr=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){So.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),pr.copy(this.origin).sub(So);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fr),o=pr.dot(this.direction),l=-pr.dot(fr),c=pr.lengthSq(),u=Math.abs(1-a*a),f,h,d,y;if(u>0)if(f=a*l-o,h=a*o-l,y=r*u,f>=0)if(h>=-y)if(h<=y){let R=1/u;f*=R,h*=R,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-y?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=y?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(So).addScaledVector(fr,h),d}intersectSphere(t,e){if(t.radius<0)return null;zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,y=e.x-a.x,R=e.y-a.y,g=e.z-a.z,p=n.x-a.x,B=n.y-a.y,V=n.z-a.z,S=Math.abs(l),O=Math.abs(c),M=Math.abs(u),I,m,w,U,G,q,T,P,x,v,_,E;if(S>=O&&S>=M?(w=l,q=f,x=y,E=p,l>=0?(I=c,m=u,U=h,G=d,T=R,P=g,v=B,_=V):(I=u,m=c,U=d,G=h,T=g,P=R,v=V,_=B)):O>=M?(w=c,q=h,x=R,E=B,c>=0?(I=u,m=l,U=d,G=f,T=g,P=y,v=V,_=p):(I=l,m=u,U=f,G=d,T=y,P=g,v=p,_=V)):(w=u,q=d,x=g,E=V,u>=0?(I=l,m=c,U=f,G=h,T=y,P=R,v=p,_=B):(I=c,m=l,U=h,G=f,T=R,P=y,v=B,_=p)),w===0)return null;let A=I/w,N=m/w,F=1/w,C=U-A*q,z=G-N*q,X=T-A*x,Z=P-N*x,$=v-A*E,k=_-N*E,H=$*Z-k*X,nt=C*k-z*$,Q=X*z-Z*C;if(s){if(H<0||nt<0||Q<0)return null}else if((H<0||nt<0||Q<0)&&(H>0||nt>0||Q>0))return null;let Y=H+nt+Q;if(Y===0)return null;let it=F*(H*q+nt*x+Q*E);return(Y>0?it<0:it>0)?null:this.at(it/Y,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cs=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zl=new ue,_i=new Vr,mr=new In,Jl=new rt,gr=new rt,xr=new rt,vr=new rt,wo=new rt,_r=new rt,$l=new rt,yr=new rt,de=class extends dn{constructor(t=new be,e=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(wo.fromBufferAttribute(f,t),a?_r.addScaledVector(wo,u):_r.addScaledVector(wo.sub(e),u))}e.add(_r)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(mr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(mr,Jl)===null||_i.origin.distanceToSquared(Jl)>(t.far-t.near)**2))&&(Zl.copy(r).invert(),_i.copy(t.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,R=h.length;y<R;y++){let g=h[y],p=a[g.materialIndex],B=Math.max(g.start,d.start),V=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=B,O=V;S<O;S+=3){let M=o.getX(S),I=o.getX(S+1),m=o.getX(S+2);s=Mr(this,p,t,n,c,u,f,M,I,m),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),R=Math.min(o.count,d.start+d.count);for(let g=y,p=R;g<p;g+=3){let B=o.getX(g),V=o.getX(g+1),S=o.getX(g+2);s=Mr(this,a,t,n,c,u,f,B,V,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,R=h.length;y<R;y++){let g=h[y],p=a[g.materialIndex],B=Math.max(g.start,d.start),V=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=B,O=V;S<O;S+=3){let M=S,I=S+1,m=S+2;s=Mr(this,p,t,n,c,u,f,M,I,m),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),R=Math.min(l.count,d.start+d.count);for(let g=y,p=R;g<p;g+=3){let B=g,V=g+1,S=g+2;s=Mr(this,a,t,n,c,u,f,B,V,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function mu(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ci,o),l===null)return null;yr.copy(o),yr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yr);return c<e.near||c>e.far?null:{distance:c,point:yr.clone(),object:i}}function Mr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,gr),i.getVertexPosition(l,xr),i.getVertexPosition(c,vr);let u=mu(i,t,e,n,gr,xr,vr,$l);if(u){let f=new rt;jn.getBarycoord($l,gr,xr,vr,f),s&&(u.uv=jn.getInterpolatedAttribute(s,o,l,c,f,new Qt)),r&&(u.uv1=jn.getInterpolatedAttribute(r,o,l,c,f,new Qt)),a&&(u.normal=jn.getInterpolatedAttribute(a,o,l,c,f,new rt),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new rt,materialIndex:0};jn.getNormal(gr,xr,vr,h.normal),u.face=h,u.barycoord=f}return u}var fn=class extends Be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Re,u=Re,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var yi=new In,gu=new Qt(.5,.5),br=new rt,Ai=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,a=new _n){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],y=r[8],R=r[9],g=r[10],p=r[11],B=r[12],V=r[13],S=r[14],O=r[15];if(s[0].setComponents(c-a,d-u,p-y,O-B).normalize(),s[1].setComponents(c+a,d+u,p+y,O+B).normalize(),s[2].setComponents(c+o,d+f,p+R,O+V).normalize(),s[3].setComponents(c-o,d-f,p-R,O-V).normalize(),n)s[4].setComponents(l,h,g,S).normalize(),s[5].setComponents(c-l,d-h,p-g,O-S).normalize();else if(s[4].setComponents(c-l,d-h,p-g,O-S).normalize(),e===yn)s[5].setComponents(c+l,d+h,p+g,O+S).normalize();else if(e===ys)s[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);let e=gu.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rs=class extends Be{constructor(t=[],e=hi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Is=class extends Be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends Be{constructor(t,e,n=Sn,s,r,a,o=Re,l=Re,c,u=hn,f=1){if(u!==hn&&u!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends Pn{constructor(t,e=Sn,n=hi,s,r,a=Re,o=Re,l,c=hn){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ps=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ns=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2));function y(R,g,p,B,V,S,O,M,I,m,w){let U=S/I,G=O/m,q=S/2,T=O/2,P=M/2,x=I+1,v=m+1,_=0,E=0,A=new rt;for(let N=0;N<v;N++){let F=N*G-T;for(let C=0;C<x;C++){let z=C*U-q;A[R]=z*B,A[g]=F*V,A[p]=P,c.push(A.x,A.y,A.z),A[R]=0,A[g]=0,A[p]=M>0?1:-1,u.push(A.x,A.y,A.z),f.push(C/I),f.push(1-N/m),_+=1}}for(let N=0;N<m;N++)for(let F=0;F<I;F++){let C=h+F+x*N,z=h+F+x*(N+1),X=h+(F+1)+x*(N+1),Z=h+(F+1)+x*N;l.push(C,z,Z),l.push(z,X,Z),E+=6}o.addGroup(d,E,w),d+=E,h+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xu(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=kc(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=bu(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let h=e;h<s;h+=e){let d=i[h],y=i[h+1];d<o&&(o=d),y<l&&(l=y),d>u&&(u=d),y>f&&(f=y)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Ls(r,a,e,o,l,c,0),a}function kc(i,t,e,n,s){let r;if(s===Du(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Kl(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Kl(a/n|0,i[a],i[a+1],r);return r&&is(r,r.next)&&(Us(r),r=r.next),r}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(is(e,e.next)||we(e.prev,e,e.next)===0)){if(Us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ls(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Eu(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?_u(i,n,s,r):vu(i)){t.push(l.i,i.i,c.i),Us(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=yu(Ei(i),t),Ls(i,t,e,n,s,r,2)):a===2&&Mu(i,t,e,n,s,r):Ls(Ei(i),t,e,n,s,r,1);break}}}function vu(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=h&&y.y>=f&&y.y<=d&&xs(s,o,r,l,a,c,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function _u(i,t,e,n){let s=i.prev,r=i,a=i.next;if(we(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),y=Math.min(u,f,h),R=Math.max(o,l,c),g=Math.max(u,f,h),p=Io(d,y,t,e,n),B=Io(R,g,t,e,n),V=i.prevZ,S=i.nextZ;for(;V&&V.z>=p&&S&&S.z<=B;){if(V.x>=d&&V.x<=R&&V.y>=y&&V.y<=g&&V!==s&&V!==a&&xs(o,u,l,f,c,h,V.x,V.y)&&we(V.prev,V,V.next)>=0||(V=V.prevZ,S.x>=d&&S.x<=R&&S.y>=y&&S.y<=g&&S!==s&&S!==a&&xs(o,u,l,f,c,h,S.x,S.y)&&we(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;V&&V.z>=p;){if(V.x>=d&&V.x<=R&&V.y>=y&&V.y<=g&&V!==s&&V!==a&&xs(o,u,l,f,c,h,V.x,V.y)&&we(V.prev,V,V.next)>=0)return!1;V=V.prevZ}for(;S&&S.z<=B;){if(S.x>=d&&S.x<=R&&S.y>=y&&S.y<=g&&S!==s&&S!==a&&xs(o,u,l,f,c,h,S.x,S.y)&&we(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function yu(i,t){let e=i;do{let n=e.prev,s=e.next.next;!is(n,s)&&Gc(n,e,e.next,s)&&Ds(n,s)&&Ds(s,n)&&(t.push(n.i,e.i,s.i),Us(e),Us(e.next),e=i=s),e=e.next}while(e!==i);return Ei(e)}function Mu(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Iu(a,o)){let l=Hc(a,o);a=Ei(a,a.next),l=Ei(l,l.next),Ls(a,t,e,n,s,r,0),Ls(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function bu(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=kc(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ru(c))}s.sort(Su);for(let r=0;r<s.length;r++)e=wu(s[r],e);return e}function Su(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wu(i,t){let e=Tu(i,t);if(!e)return t;let n=Hc(e,i);return Ei(n,n.next),Ei(e,e.next)}function Tu(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(is(i,e))return e;do{if(is(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vc(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ds(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&Au(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function Au(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function Eu(i,t,e,n){let s=i;do s.z===0&&(s.z=Io(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cu(s)}function Cu(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Io(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ru(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vc(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function xs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Vc(i,t,e,n,s,r,a,o)}function Iu(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pu(i,t)&&(Ds(i,t)&&Ds(t,i)&&Lu(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||is(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function is(i,t){return i.x===t.x&&i.y===t.y}function Gc(i,t,e,n){let s=wr(we(i,t,e)),r=wr(we(i,t,n)),a=wr(we(e,n,i)),o=wr(we(e,n,t));return!!(s!==r&&a!==o||s===0&&Sr(i,e,t)||r===0&&Sr(i,n,t)||a===0&&Sr(e,i,n)||o===0&&Sr(e,t,n))}function Sr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wr(i){return i>0?1:i<0?-1:0}function Pu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ds(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function Lu(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hc(i,t){let e=Po(i.i,i.x,i.y),n=Po(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kl(i,t,e,n){let s=Po(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Po(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Du(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Lo=class{static triangulate(t,e,n=2){return xu(t,e,n)}},Ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jl(t),Ql(n,t);let a=t.length;e.forEach(jl);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ql(n,e[l]);let o=Lo.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function jl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ql(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fs=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],y=[],R=[],g=[];for(let p=0;p<u;p++){let B=p*h-a;for(let V=0;V<c;V++){let S=V*f-r;y.push(S,-B,0),R.push(0,0,1),g.push(V/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let B=0;B<o;B++){let V=B+c*p,S=B+c*(p+1),O=B+1+c*(p+1),M=B+1+c*p;d.push(V,S,M),d.push(S,O,M)}this.setIndex(d),this.setAttribute("position",new Te(y,3)),this.setAttribute("normal",new Te(R,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ii(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tc(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=Ii(i[e]);for(let s in n)t[s]=n[s]}return t}function tc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Uu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function il(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Wc={clone:Ii,merge:We},Nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nu,this.fragmentShader=Fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Uu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hr=class extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wr=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ac,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xr=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function To(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var si=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qr=class extends si{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eo,endingEnd:Eo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Co:r=t,o=2*e-n;break;case Ro:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Co:a=t,l=2*n-e;break;case Ro:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),R=y*y,g=R*y,p=-h*g+2*h*R-h*y,B=(1+h)*g+(-1.5-2*h)*R+(-.5+h)*y+1,V=(-1-d)*g+(1.5+d)*R+.5*y,S=d*g-d*R;for(let O=0;O!==o;++O)r[O]=p*a[u+O]+B*a[c+O]+V*a[l+O]+S*a[f+O];return r}},Yr=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Zr=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jr=class extends si{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let y=(n-e)/(s-e),R=1-y;for(let g=0;g!==o;++g)r[g]=a[c+g]*R+a[l+g]*y;return r}let h=o*2,d=t-1;for(let y=0;y!==o;++y){let R=a[c+y],g=a[l+y],p=d*h+y*2,B=f[p],V=f[p+1],S=t*h+y*2,O=u[S],M=u[S+1],I=Bu(n,e,B,O,s);r[y]=Xc(I,R,V,M,g)}return r}};function Xc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ou(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Xc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ou(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yi(e,this.TimeBufferType),this.values=Yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yi(t.times,Array),values:Yi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),To(t.settings)&&(n.settings={inTangents:Yi(t.settings.inTangents,Array),outTangents:Yi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case Fr:e=this.InterpolantFactoryMethodLinear;break;case Er:e=this.InterpolantFactoryMethodSmooth;break;case Ao:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return Er;case this.InterpolantFactoryMethodBezier:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;To(this.settings)&&(ec(this.settings.inTangents,t),ec(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Er,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let y=0;y!==n;++y){let R=e[f+y];if(R!==e[h+y]||R!==e[d+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ec(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Fr;var ri=class extends nn{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=vs;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};$r.prototype.ValueTypeName="color";var Kr=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Kr.prototype.ValueTypeName="number";var jr=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},Os=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jr(this.times,this.values,this.getValueSize(),t)}};Os.prototype.ValueTypeName="quaternion";Os.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends nn{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=vs;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Qr.prototype.ValueTypeName="vector";var ta=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],y=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qc=new ta,ea=class{constructor(t){this.manager=t!==void 0?t:qc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=new rt,Ar=new un,En=new rt,Bs=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tr,Ar,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tr,Ar,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Tr,Ar,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tr,Ar,En.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Kn=new rt,nc=new Qt,ic=new Qt,Ge=class extends Bs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,nc,ic),e.subVectors(ic,nc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oi=class extends Bs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var li=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zi=-90,Ji=1,na=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Zi,Ji,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Zi,Ji,t,e);r.layers=this.layers,this.add(r);let a=new Ge(Zi,Ji,t,e);a.layers=this.layers,this.add(a);let o=new Ge(Zi,Ji,t,e);o.layers=this.layers,this.add(o);let l=new Ge(Zi,Ji,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Zi,Ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let R=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=R,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},ia=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var sl="\\[\\]\\.:\\/",zu=new RegExp("["+sl+"]","g"),rl="[^"+sl+"]",ku="[^"+sl.replace("\\.","")+"]",Vu=/((?:WC+[\/:])*)/.source.replace("WC",rl),Gu=/(WCOD+)?/.source.replace("WCOD",ku),Hu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rl),Wu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rl),Xu=new RegExp("^"+Vu+Gu+Hu+Wu+"$"),qu=["material","materials","bones","map"],Do=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zu,"")}static parseTrackName(t){let e=Xu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Do;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J0=new Float32Array(1);var zs=class extends ii{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Uo=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function al(i,t,e,n){let s=Yu(n);switch(e){case Qo:return i*t;case Ri:return i*t/s.components*s.byteLength;case da:return i*t/s.components*s.byteLength;case fi:return i*t*2/s.components*s.byteLength;case fa:return i*t*2/s.components*s.byteLength;case tl:return i*t*3/s.components*s.byteLength;case Ke:return i*t*4/s.components*s.byteLength;case pa:return i*t*4/s.components*s.byteLength;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:case va:return Math.max(i,16)*Math.max(t,8)/4;case ma:case xa:return Math.max(i,8)*Math.max(t,8)/2;case _a:case ya:case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Zs:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case za:case ka:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ga:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Js:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yu(i){switch(i){case Je:case Jo:return{byteLength:1,components:1};case ui:case $o:case rn:return{byteLength:2,components:1};case ha:case ua:return{byteLength:2,components:4};case Sn:case ca:case sn:return{byteLength:4,components:1};case Ko:case jo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function ph(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ju(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,y)=>d.start-y.start);let h=0;for(let d=1;d<f.length;d++){let y=f[h],R=f[d];R.start<=y.start+y.count+1?y.count=Math.max(y.count,R.start+R.count-y.start):(++h,f[h]=R)}f.length=h+1;for(let d=0,y=f.length;d<y;d++){let R=f[d];i.bufferSubData(c,R.start*u.BYTES_PER_ELEMENT,u,R.start,R.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var $u=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ku=`#ifdef USE_ALPHAHASH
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
#endif`,ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nd=`#ifdef USE_AOMAP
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
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sd=`#ifdef USE_BATCHING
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
#endif`,rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cd=`#ifdef USE_IRIDESCENCE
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
#endif`,hd=`#ifdef USE_BUMPMAP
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_d=`#define PI 3.141592653589793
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
} // validated`,yd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Od=`#ifdef USE_GRADIENTMAP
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
}`,Bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yd=`PhysicalMaterial material;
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
#endif`,Zd=`uniform sampler2D dfgLUT;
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
}`,Jd=`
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jd=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ef=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,af=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,of=`#if defined( USE_POINTS_UV )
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
#endif`,lf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,df=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ff=`#ifdef USE_MORPHTARGETS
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
#endif`,pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yf=`#ifdef USE_NORMALMAP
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
#endif`,Mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ef=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,If=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ff=`float getShadowMask() {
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
}`,Of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xf=`#ifdef USE_TRANSMISSION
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
#endif`,qf=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jf=`uniform sampler2D t2D;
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`#include <common>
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
}`,sp=`#if DEPTH_PACKING == 3200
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
}`,rp=`#define DISTANCE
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
}`,ap=`#define DISTANCE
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`uniform float scale;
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
}`,hp=`uniform vec3 diffuse;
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
}`,up=`#include <common>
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
}`,dp=`uniform vec3 diffuse;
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
}`,fp=`#define LAMBERT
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define MATCAP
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
}`,gp=`#define MATCAP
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
}`,xp=`#define NORMAL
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
}`,vp=`#define NORMAL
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
}`,_p=`#define PHONG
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
}`,yp=`#define PHONG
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
}`,Mp=`#define STANDARD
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
}`,bp=`#define STANDARD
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
}`,Sp=`#define TOON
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
}`,wp=`#define TOON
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
}`,Tp=`uniform float size;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Cp=`uniform vec3 color;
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
}`,Rp=`uniform float rotation;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:$u,alphahash_pars_fragment:Ku,alphamap_fragment:ju,alphamap_pars_fragment:Qu,alphatest_fragment:td,alphatest_pars_fragment:ed,aomap_fragment:nd,aomap_pars_fragment:id,batching_pars_vertex:sd,batching_vertex:rd,begin_vertex:ad,beginnormal_vertex:od,bsdfs:ld,iridescence_fragment:cd,bumpmap_pars_fragment:hd,clipping_planes_fragment:ud,clipping_planes_pars_fragment:dd,clipping_planes_pars_vertex:fd,clipping_planes_vertex:pd,color_fragment:md,color_pars_fragment:gd,color_pars_vertex:xd,color_vertex:vd,common:_d,cube_uv_reflection_fragment:yd,defaultnormal_vertex:Md,displacementmap_pars_vertex:bd,displacementmap_vertex:Sd,emissivemap_fragment:wd,emissivemap_pars_fragment:Td,colorspace_fragment:Ad,colorspace_pars_fragment:Ed,envmap_fragment:Cd,envmap_common_pars_fragment:Rd,envmap_pars_fragment:Id,envmap_pars_vertex:Pd,envmap_physical_pars_fragment:Gd,envmap_vertex:Ld,fog_vertex:Dd,fog_pars_vertex:Ud,fog_fragment:Nd,fog_pars_fragment:Fd,gradientmap_pars_fragment:Od,lightmap_pars_fragment:Bd,lights_lambert_fragment:zd,lights_lambert_pars_fragment:kd,lights_pars_begin:Vd,lights_toon_fragment:Hd,lights_toon_pars_fragment:Wd,lights_phong_fragment:Xd,lights_phong_pars_fragment:qd,lights_physical_fragment:Yd,lights_physical_pars_fragment:Zd,lights_fragment_begin:Jd,lights_fragment_maps:$d,lights_fragment_end:Kd,lightprobes_pars_fragment:jd,logdepthbuf_fragment:Qd,logdepthbuf_pars_fragment:tf,logdepthbuf_pars_vertex:ef,logdepthbuf_vertex:nf,map_fragment:sf,map_pars_fragment:rf,map_particle_fragment:af,map_particle_pars_fragment:of,metalnessmap_fragment:lf,metalnessmap_pars_fragment:cf,morphinstance_vertex:hf,morphcolor_vertex:uf,morphnormal_vertex:df,morphtarget_pars_vertex:ff,morphtarget_vertex:pf,normal_fragment_begin:mf,normal_fragment_maps:gf,normal_pars_fragment:xf,normal_pars_vertex:vf,normal_vertex:_f,normalmap_pars_fragment:yf,clearcoat_normal_fragment_begin:Mf,clearcoat_normal_fragment_maps:bf,clearcoat_pars_fragment:Sf,iridescence_pars_fragment:wf,opaque_fragment:Tf,packing:Af,premultiplied_alpha_fragment:Ef,project_vertex:Cf,dithering_fragment:Rf,dithering_pars_fragment:If,roughnessmap_fragment:Pf,roughnessmap_pars_fragment:Lf,shadowmap_pars_fragment:Df,shadowmap_pars_vertex:Uf,shadowmap_vertex:Nf,shadowmask_pars_fragment:Ff,skinbase_vertex:Of,skinning_pars_vertex:Bf,skinning_vertex:zf,skinnormal_vertex:kf,specularmap_fragment:Vf,specularmap_pars_fragment:Gf,tonemapping_fragment:Hf,tonemapping_pars_fragment:Wf,transmission_fragment:Xf,transmission_pars_fragment:qf,uv_pars_fragment:Yf,uv_pars_vertex:Zf,uv_vertex:Jf,worldpos_vertex:$f,background_vert:Kf,background_frag:jf,backgroundCube_vert:Qf,backgroundCube_frag:tp,cube_vert:ep,cube_frag:np,depth_vert:ip,depth_frag:sp,distance_vert:rp,distance_frag:ap,equirect_vert:op,equirect_frag:lp,linedashed_vert:cp,linedashed_frag:hp,meshbasic_vert:up,meshbasic_frag:dp,meshlambert_vert:fp,meshlambert_frag:pp,meshmatcap_vert:mp,meshmatcap_frag:gp,meshnormal_vert:xp,meshnormal_frag:vp,meshphong_vert:_p,meshphong_frag:yp,meshphysical_vert:Mp,meshphysical_frag:bp,meshtoon_vert:Sp,meshtoon_frag:wp,points_vert:Tp,points_frag:Ap,shadow_vert:Ep,shadow_frag:Cp,sprite_vert:Rp,sprite_frag:Ip},Et={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new rt},probesMax:{value:new rt},probesResolution:{value:new rt}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Un={basic:{uniforms:We([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:We([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:We([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:We([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:We([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ae(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:We([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:We([Et.points,Et.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:We([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:We([Et.common,Et.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:We([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:We([Et.sprite,Et.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:We([Et.common,Et.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:We([Et.lights,Et.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Un.physical={uniforms:We([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var qa={r:0,b:0,g:0},Pp=new ue,mh=new Zt;mh.set(-1,0,0,0,1,0,0,0,1);function Lp(i,t,e,n,s,r){let a=new ae(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function d(B){let V=B.isScene===!0?B.background:null;if(V&&V.isTexture){let S=B.backgroundBlurriness>0;V=t.get(V,S)}return V}function y(B){let V=!1,S=d(B);S===null?g(a,o):S&&S.isColor&&(g(S,1),V=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?e.buffers.color.setClear(0,0,0,1,r):O==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||V)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(B,V){let S=d(V);S&&(S.isCubeTexture||S.mapping===Gs)?(c===void 0&&(c=new de(new ns(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:Ii(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(O,M,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=V.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(V.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mh),c.material.toneMapped=ne.getTransfer(S.colorSpace)!==he,(u!==S||f!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),c.layers.enableAll(),B.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new de(new Fs(2,2),new fe({name:"BackgroundMaterial",uniforms:Ii(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,l.material.toneMapped=ne.getTransfer(S.colorSpace)!==he,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),l.layers.enableAll(),B.unshift(l,l.geometry,l.material,0,0,null))}function g(B,V){B.getRGB(qa,il(i)),e.buffers.color.setClear(qa.r,qa.g,qa.b,V,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(B,V=1){a.set(B),o=V,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(B){o=B,g(a,o)},render:y,addToRenderList:R,dispose:p}}function Dp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(G,q,T,P,x){let v=!1,_=f(G,P,T,q);r!==_&&(r=_,c(r.object)),v=d(G,P,T,x),v&&y(G,P,T,x),x!==null&&t.update(x,i.ELEMENT_ARRAY_BUFFER),(v||a)&&(a=!1,S(G,q,T,P),x!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(x).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function u(G){return i.deleteVertexArray(G)}function f(G,q,T,P){let x=P.wireframe===!0,v=n[q.id];v===void 0&&(v={},n[q.id]=v);let _=G.isInstancedMesh===!0?G.id:0,E=v[_];E===void 0&&(E={},v[_]=E);let A=E[T.id];A===void 0&&(A={},E[T.id]=A);let N=A[x];return N===void 0&&(N=h(l()),A[x]=N),N}function h(G){let q=[],T=[],P=[];for(let x=0;x<e;x++)q[x]=0,T[x]=0,P[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:T,attributeDivisors:P,object:G,attributes:{},index:null}}function d(G,q,T,P){let x=r.attributes,v=q.attributes,_=0,E=T.getAttributes();for(let A in E)if(E[A].location>=0){let F=x[A],C=v[A];if(C===void 0&&(A==="instanceMatrix"&&G.instanceMatrix&&(C=G.instanceMatrix),A==="instanceColor"&&G.instanceColor&&(C=G.instanceColor)),F===void 0||F.attribute!==C||C&&F.data!==C.data)return!0;_++}return r.attributesNum!==_||r.index!==P}function y(G,q,T,P){let x={},v=q.attributes,_=0,E=T.getAttributes();for(let A in E)if(E[A].location>=0){let F=v[A];F===void 0&&(A==="instanceMatrix"&&G.instanceMatrix&&(F=G.instanceMatrix),A==="instanceColor"&&G.instanceColor&&(F=G.instanceColor));let C={};C.attribute=F,F&&F.data&&(C.data=F.data),x[A]=C,_++}r.attributes=x,r.attributesNum=_,r.index=P}function R(){let G=r.newAttributes;for(let q=0,T=G.length;q<T;q++)G[q]=0}function g(G){p(G,0)}function p(G,q){let T=r.newAttributes,P=r.enabledAttributes,x=r.attributeDivisors;T[G]=1,P[G]===0&&(i.enableVertexAttribArray(G),P[G]=1),x[G]!==q&&(i.vertexAttribDivisor(G,q),x[G]=q)}function B(){let G=r.newAttributes,q=r.enabledAttributes;for(let T=0,P=q.length;T<P;T++)q[T]!==G[T]&&(i.disableVertexAttribArray(T),q[T]=0)}function V(G,q,T,P,x,v,_){_===!0?i.vertexAttribIPointer(G,q,T,x,v):i.vertexAttribPointer(G,q,T,P,x,v)}function S(G,q,T,P){R();let x=P.attributes,v=T.getAttributes(),_=q.defaultAttributeValues;for(let E in v){let A=v[E];if(A.location>=0){let N=x[E];if(N===void 0&&(E==="instanceMatrix"&&G.instanceMatrix&&(N=G.instanceMatrix),E==="instanceColor"&&G.instanceColor&&(N=G.instanceColor)),N!==void 0){let F=N.normalized,C=N.itemSize,z=t.get(N);if(z===void 0)continue;let X=z.buffer,Z=z.type,$=z.bytesPerElement,k=Z===i.INT||Z===i.UNSIGNED_INT||N.gpuType===ca;if(N.isInterleavedBufferAttribute){let H=N.data,nt=H.stride,Q=N.offset;if(H.isInstancedInterleavedBuffer){for(let Y=0;Y<A.locationSize;Y++)p(A.location+Y,H.meshPerAttribute);G.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Y=0;Y<A.locationSize;Y++)g(A.location+Y);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Y=0;Y<A.locationSize;Y++)V(A.location+Y,C/A.locationSize,Z,F,nt*$,(Q+C/A.locationSize*Y)*$,k)}else{if(N.isInstancedBufferAttribute){for(let H=0;H<A.locationSize;H++)p(A.location+H,N.meshPerAttribute);G.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let H=0;H<A.locationSize;H++)g(A.location+H);i.bindBuffer(i.ARRAY_BUFFER,X);for(let H=0;H<A.locationSize;H++)V(A.location+H,C/A.locationSize,Z,F,C*$,C/A.locationSize*H*$,k)}}else if(_!==void 0){let F=_[E];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(A.location,F);break;case 3:i.vertexAttrib3fv(A.location,F);break;case 4:i.vertexAttrib4fv(A.location,F);break;default:i.vertexAttrib1fv(A.location,F)}}}}B()}function O(){w();for(let G in n){let q=n[G];for(let T in q){let P=q[T];for(let x in P){let v=P[x];for(let _ in v)u(v[_].object),delete v[_];delete P[x]}}delete n[G]}}function M(G){if(n[G.id]===void 0)return;let q=n[G.id];for(let T in q){let P=q[T];for(let x in P){let v=P[x];for(let _ in v)u(v[_].object),delete v[_];delete P[x]}}delete n[G.id]}function I(G){for(let q in n){let T=n[q];for(let P in T){let x=T[P];if(x[G.id]===void 0)continue;let v=x[G.id];for(let _ in v)u(v[_].object),delete v[_];delete x[G.id]}}}function m(G){for(let q in n){let T=n[q],P=G.isInstancedMesh===!0?G.id:0,x=T[P];if(x!==void 0){for(let v in x){let _=x[v];for(let E in _)u(_[E].object),delete _[E];delete x[v]}delete T[P],Object.keys(T).length===0&&delete n[q]}}}function w(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:U,dispose:O,releaseStatesOfGeometry:M,releaseStatesOfObject:m,releaseStatesOfProgram:I,initAttributes:R,enableAttribute:g,disableUnusedAttributes:B}}function Up(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Np(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Ke&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let m=I===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Je&&I!==sn&&!m&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Xt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),B=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),V=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:y,maxTextureSize:R,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:B,maxVaryings:V,maxFragmentUniforms:S,maxSamples:O,samples:M}}function Fp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new _n,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let y=f.clippingPlanes,R=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||y===null||y.length===0||r&&!g)r?u(null):c();else{let B=r?0:n,V=B*4,S=p.clippingState||null;l.value=S,S=u(y,h,V,d);for(let O=0;O!==V;++O)S[O]=e[O];p.clippingState=S,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,y){let R=f!==null?f.length:0,g=null;if(R!==0){if(g=l.value,y!==!0||g===null){let p=d+R*4,B=h.matrixWorldInverse;o.getNormalMatrix(B),(g===null||g.length<p)&&(g=new Float32Array(p));for(let V=0,S=d;V!==R;++V,S+=4)a.copy(f[V]).applyMatrix4(B,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,g}}var cs=4,Op=6,Bp=20,zp=256,Ks=new oi,Yc=new ae,ol=null,ll=0,cl=0,hl=!1,kp=new rt,Pi=new rt,Za=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=kp}=r;ol=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ol,ll,cl),this._renderer.xr.enabled=hl,t.scissorTest=!1,ls(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hi||t.mapping===Ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ol=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ge,minFilter:ge,generateMipmaps:!1,type:rn,format:Ke,colorSpace:bi,depthBuffer:!1},s=Zc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Vp(r)),this._blurMaterial=Hp(r,t,e),this._ggxMaterial=Gp(r,t,e)}return s}_compileMaterial(t){let e=new de(new be,t);this._renderer.compile(e,Ks)}_sceneToCubeUV(t,e,n,s,r){let l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Yc),f.toneMapping=bn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new de(new ns,new Cs({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1})));let R=this._backgroundBox,g=R.material,p=!1,B=t.background;B?B.isColor&&(g.color.copy(B),t.background=null,p=!0):(g.color.copy(Yc),p=!0);for(let V=0;V<6;V++){let S=V%3;S===0?(l.up.set(0,c[V],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[V],r.y,r.z)):S===1?(l.up.set(0,0,c[V]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[V],r.z)):(l.up.set(0,c[V],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[V]));let O=this._cubeSize;ls(s,S*O,V>2?O:0,O,O),f.setRenderTarget(s),p&&f.render(R,l),f.render(t,l)}f.toneMapping=d,f.autoClear=h,t.background=B}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===hi||t.mapping===Ci;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ls(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ks)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=c*1.25,d=f*h,{_lodMax:y}=this,R=this._sizeLods[n],g=3*R*(n>y-cs?n-y+cs:0),p=4*(this._cubeSize-R);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=y-e,ls(r,g,p,3*R,2*R),s.setRenderTarget(r),s.render(o,Ks),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=y-n,ls(t,g,p,3*R,2*R),s.setRenderTarget(t),s.render(o,Ks)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],f=3*u*(s>this._lodMax-cs?s-this._lodMax+cs:0),h=4*(this._cubeSize-u);ls(e,f,h,3*u,2*u),a.setRenderTarget(e),a.render(l,Ks)}};function Vp(i){let t=[],e=[],n=i,s=i-cs+1+Op;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,h=6,d=3,y=new Float32Array(d*h*f),R=new Float32Array(d*h*f);for(let p=0;p<f;p++){let B=p%3*2/3-1,V=p>2?0:-1,S=[B,V,0,B+2/3,V,0,B+2/3,V+1,0,B,V,0,B+2/3,V+1,0,B,V+1,0];y.set(S,d*h*p);for(let O=0;O<h;O++){let M=u[O*2]*2-1,I=u[O*2+1]*2-1;p===0?Pi.set(1,I,M):p===1?Pi.set(-M,1,-I):p===2?Pi.set(-M,I,1):p===3?Pi.set(-1,I,-M):p===4?Pi.set(-M,-1,I):Pi.set(M,I,-1),Pi.toArray(R,(p*h+O)*d)}}let g=new be;g.setAttribute("position",new Se(y,d)),g.setAttribute("outputDirection",new Se(R,d)),e.push(new de(g,null)),n>cs&&n--}return{lodMeshes:e,sizeLods:t}}function Zc(i,t,e){let n=new He(i,t,e);return n.texture.mapping=Gs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ls(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Gp(i,t,e){return new fe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:zp,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Hp(i,t,e){return new fe({name:"SphericalGaussianBlur",defines:{SAMPLES:Bp,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Jc(){return new fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function $c(){return new fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Ka(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ja=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Ln});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===pn&&(e.minFilter=ge),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Wp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===aa||d===oa)if(t.has(h)){let y=t.get(h).texture;return o(y,h.mapping)}else{let y=h.image;if(y&&y.height>0){let R=new Ja(y.height);return R.fromEquirectangularTexture(i,h),t.set(h,R),h.addEventListener("dispose",c),o(R.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let d=h.mapping,y=d===aa||d===oa,R=d===hi||d===Ci;if(y||R){let g=e.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Za(i)),g=y?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let B=h.image;return y&&B&&B.height>0||R&&B&&l(B)?(n===null&&(n=new Za(i)),g=y?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===aa?h.mapping=hi:d===oa&&(h.mapping=Ci),h}function l(h){let d=0,y=6;for(let R=0;R<y;R++)h[R]!==void 0&&d++;return d===y}function c(h){let d=h.target;d.removeEventListener("dispose",c);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Xp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function qp(i,t,e,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let y in h.attributes)t.remove(h.attributes[y]);h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let d in h)t.update(h[d],i.ARRAY_BUFFER)}function c(f){let h=[],d=f.index,y=f.attributes.position,R=0;if(y===void 0)return;if(d!==null){let B=d.array;R=d.version;for(let V=0,S=B.length;V<S;V+=3){let O=B[V+0],M=B[V+1],I=B[V+2];h.push(O,M,M,I,I,O)}}else{let B=y.array;R=y.version;for(let V=0,S=B.length/3-1;V<S;V+=3){let O=V+0,M=V+1,I=V+2;h.push(O,M,M,I,I,O)}}let g=new(y.count>=65535?Es:As)(h,1);g.version=R;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Yp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let R=0;for(let g=0;g<d;g++)R+=h[g];e.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Zp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jp(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let w=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],B=o.morphAttributes.color||[],V=0;d===!0&&(V=1),y===!0&&(V=2),R===!0&&(V=3);let S=o.attributes.position.count*V,O=1;S>t.maxTextureSize&&(O=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*O*4*f),I=new Ss(M,S,O,f);I.type=sn,I.needsUpdate=!0;let m=V*4;for(let U=0;U<f;U++){let G=g[U],q=p[U],T=B[U],P=S*O*4*U;for(let x=0;x<G.count;x++){let v=x*m;d===!0&&(s.fromBufferAttribute(G,x),M[P+v+0]=s.x,M[P+v+1]=s.y,M[P+v+2]=s.z,M[P+v+3]=0),y===!0&&(s.fromBufferAttribute(q,x),M[P+v+4]=s.x,M[P+v+5]=s.y,M[P+v+6]=s.z,M[P+v+7]=0),R===!0&&(s.fromBufferAttribute(T,x),M[P+v+8]=s.x,M[P+v+9]=s.y,M[P+v+10]=s.z,M[P+v+11]=T.itemSize===4?s.w:1)}}h={count:f,texture:I,size:new Qt(S,O)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let R=0;R<c.length;R++)d+=c[R];let y=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function $p(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Kp={[Vo]:"LINEAR_TONE_MAPPING",[Go]:"REINHARD_TONE_MAPPING",[Ho]:"CINEON_TONE_MAPPING",[Wo]:"ACES_FILMIC_TONE_MAPPING",[qo]:"AGX_TONE_MAPPING",[Yo]:"NEUTRAL_TONE_MAPPING",[Xo]:"CUSTOM_TONE_MAPPING"};function jp(i,t,e,n,s,r){let a=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new be;c.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Te([0,2,0,0,2,0],2));let u=new Hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new de(c,u),h=new oi(-1,1,1,-1,0,1),d=null,y=null,R=!1,g,p=null,B=[],V=!1;this.setSize=function(S,O){a.setSize(S,O),o!==null&&o.setSize(S,O),l!==null&&l.setSize(S,O);for(let M=0;M<B.length;M++){let I=B[M];I.setSize&&I.setSize(S,O)}},this.setEffects=function(S){B=S,V=B.length>0&&B[0].isRenderPass===!0;let O=a.width,M=a.height;B.length>0&&o===null&&(o=new He(O,M,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new He(O,M,{type:rn,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<B.length;I++){let m=B[I];m.setSize&&m.setSize(O,M)}},this.begin=function(S,O){if(R||S.toneMapping===bn&&B.length===0)return!1;if(p=O,O!==null){let M=O.width,I=O.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return V===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=bn,!0},this.hasRenderPass=function(){return V},this.end=function(S,O){S.toneMapping=g,R=!0;let M=a,I=o;for(let m=0;m<B.length;m++){let w=B[m];w.enabled!==!1&&(w.render(S,I,M,O),w.needsSwap!==!1&&(M=I,I=I===o?l:o))}if(d!==S.outputColorSpace||y!==S.toneMapping){d=S.outputColorSpace,y=S.toneMapping,u.defines={},ne.getTransfer(d)===he&&(u.defines.SRGB_TRANSFER="");let m=Kp[y];m&&(u.defines[m]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(p),S.render(f,h),p=null,R=!1},this.isCompositing=function(){return R},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var gh=new Be,fl=new Pn(1,1),xh=new Ss,vh=new kr,_h=new Rs,Kc=[],jc=[],Qc=new Float32Array(16),th=new Float32Array(9),eh=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ja(i,t){let e=jc[t];e===void 0&&(e=new Int32Array(t),jc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),Ue(e,n)}}function sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),Ue(e,n)}}function rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Qc.set(n),i.uniformMatrix4fv(this.addr,!1,Qc),Ue(e,n)}}function am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fl.compareFunction=e.isReversedDepthBuffer()?Xa:os,r=fl):r=gh,e.setTexture2D(t||r,s)}function mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vh,s)}function gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_h,s)}function xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xh,s)}function vm(i){switch(i){case 5126:return Qp;case 35664:return tm;case 35665:return em;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return xm}}function _m(i,t){i.uniform1fv(this.addr,t)}function ym(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function Mm(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function bm(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function Sm(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wm(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tm(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Am(i,t){i.uniform1iv(this.addr,t)}function Em(i,t){i.uniform2iv(this.addr,t)}function Cm(i,t){i.uniform3iv(this.addr,t)}function Rm(i,t){i.uniform4iv(this.addr,t)}function Im(i,t){i.uniform1uiv(this.addr,t)}function Pm(i,t){i.uniform2uiv(this.addr,t)}function Lm(i,t){i.uniform3uiv(this.addr,t)}function Dm(i,t){i.uniform4uiv(this.addr,t)}function Um(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fl:a=gh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Nm(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vh,r[a])}function Fm(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_h,r[a])}function Om(i,t,e){let n=this.cache,s=t.length,r=ja(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xh,r[a])}function Bm(i){switch(i){case 5126:return _m;case 35664:return ym;case 35665:return Mm;case 35666:return bm;case 35674:return Sm;case 35675:return wm;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return Em;case 35668:case 35672:return Cm;case 35669:case 35673:return Rm;case 5125:return Im;case 36294:return Pm;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}var pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}},ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bm(e.type)}},gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ul=/(\w+)(\])?(\[|\.)?/g;function nh(i,t){i.seq.push(t),i.map[t.id]=t}function zm(i,t,e){let n=i.name,s=n.length;for(ul.lastIndex=0;;){let r=ul.exec(n),a=ul.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nh(e,c===void 0?new pl(o,i,t):new ml(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new gl(o),nh(e,f)),e=f}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ih(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var km=37297,Vm=0;function Gm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var sh=new Zt;function Hm(i){ne._getMatrix(sh,ne.workingColorSpace,i);let t=`mat3( ${sh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case _s:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gm(i.getShaderSource(t),o)}else return r}function Wm(i,t){let e=Hm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Xm={[Vo]:"Linear",[Go]:"Reinhard",[Ho]:"Cineon",[Wo]:"ACESFilmic",[qo]:"AgX",[Yo]:"Neutral",[Xo]:"Custom"};function qm(i,t){let e=Xm[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ya=new rt;function Ym(){ne.getLuminanceCoefficients(Ya);let i=Ya.x.toFixed(4),t=Ya.y.toFixed(4),e=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function Jm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $m(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Qs(i){return i!==""}function ah(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(i){return i.replace(Km,Qm)}var jm=new Map;function Qm(i,t){let e=jt[t];if(e===void 0){let n=jm.get(t);if(n!==void 0)e=jt[n],Xt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return xl(e)}var t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(i){return i.replace(t0,e0)}function e0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ch(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var n0={[ks]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function i0(i){return n0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s0={[hi]:"ENVMAP_TYPE_CUBE",[Ci]:"ENVMAP_TYPE_CUBE",[Gs]:"ENVMAP_TYPE_CUBE_UV"};function r0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":s0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var a0={[Ci]:"ENVMAP_MODE_REFRACTION"};function o0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l0={[ko]:"ENVMAP_BLENDING_MULTIPLY",[Sc]:"ENVMAP_BLENDING_MIX",[wc]:"ENVMAP_BLENDING_ADD"};function c0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":l0[i.combine]||"ENVMAP_BLENDING_NONE"}function h0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function u0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=i0(e),c=r0(e),u=o0(e),f=c0(e),h=h0(e),d=Zm(e),y=Jm(r),R=s.createProgram(),g,p,B=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Qs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(g=[ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?jt.tonemapping_pars_fragment:"",e.toneMapping!==bn?qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Wm("linearToOutputTexel",e.outputColorSpace),Ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),a=xl(a),a=ah(a,e),a=oh(a,e),o=xl(o),o=ah(o,e),o=oh(o,e),a=lh(a),o=lh(o),e.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Le?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Le?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let V=B+g+a,S=B+p+o,O=ih(s,s.VERTEX_SHADER,V),M=ih(s,s.FRAGMENT_SHADER,S);s.attachShader(R,O),s.attachShader(R,M),e.index0AttributeName!==void 0?s.bindAttribLocation(R,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(R,0,"position"),s.linkProgram(R);function I(G){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(R)||"",T=s.getShaderInfoLog(O)||"",P=s.getShaderInfoLog(M)||"",x=q.trim(),v=T.trim(),_=P.trim(),E=!0,A=!0;if(s.getProgramParameter(R,s.LINK_STATUS)===!1)if(E=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,R,O,M);else{let N=rh(s,O,"vertex"),F=rh(s,M,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(R,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+x+`
`+N+`
`+F)}else x!==""?Xt("WebGLProgram: Program Info Log:",x):(v===""||_==="")&&(A=!1);A&&(G.diagnostics={runnable:E,programLog:x,vertexShader:{log:v,prefix:g},fragmentShader:{log:_,prefix:p}})}s.deleteShader(O),s.deleteShader(M),m=new hs(s,R),w=$m(s,R)}let m;this.getUniforms=function(){return m===void 0&&I(this),m};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(R,km)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(R),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vm++,this.cacheKey=t,this.usedTimes=1,this.program=R,this.vertexShader=O,this.fragmentShader=M,this}var d0=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _l(t),e.set(t,n)),n}},_l=class{constructor(t){this.id=d0++,this.code=t,this.usedTimes=0}};function f0(i){return i===fi||i===Zs||i===Js}function p0(i,t,e,n,s,r){let a=new ws,o=new vl,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(m){return l.add(m),m===0?"uv":`uv${m}`}function R(m,w,U,G,q,T){let P=G.fog,x=q.geometry,v=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?G.environment:null,_=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,E=t.get(m.envMap||v,_),A=E&&E.mapping===Gs?E.image.height:null,N=d[m.type];m.precision!==null&&(h=n.getMaxPrecision(m.precision),h!==m.precision&&Xt("WebGLProgram.getParameters:",m.precision,"not supported, using",h,"instead."));let F=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,C=F!==void 0?F.length:0,z=0;x.morphAttributes.position!==void 0&&(z=1),x.morphAttributes.normal!==void 0&&(z=2),x.morphAttributes.color!==void 0&&(z=3);let X,Z,$,k;if(N){let ve=Un[N];X=ve.vertexShader,Z=ve.fragmentShader}else{X=m.vertexShader,Z=m.fragmentShader;let ve=o.getVertexShaderStage(m),le=o.getFragmentShaderStage(m);o.update(m,ve,le),$=ve.id,k=le.id}let H=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),Q=q.isInstancedMesh===!0,Y=q.isBatchedMesh===!0,it=!!m.map,ft=!!m.matcap,dt=!!E,pt=!!m.aoMap,yt=!!m.lightMap,vt=!!m.bumpMap&&m.wireframe===!1,Ot=!!m.normalMap,Gt=!!m.displacementMap,Jt=!!m.emissiveMap,Vt=!!m.metalnessMap,Ht=!!m.roughnessMap,K=m.anisotropy>0,se=m.clearcoat>0,te=m.dispersion>0,W=m.retroreflectivity>0,b=m.iridescence>0,L=m.sheen>0,J=m.transmission>0,tt=K&&!!m.anisotropyMap,mt=se&&!!m.clearcoatMap,gt=se&&!!m.clearcoatNormalMap,st=se&&!!m.clearcoatRoughnessMap,ht=b&&!!m.iridescenceMap,at=b&&!!m.iridescenceThicknessMap,Mt=L&&!!m.sheenColorMap,St=L&&!!m.sheenRoughnessMap,wt=!!m.specularMap,Ct=!!m.specularColorMap,Ft=!!m.specularIntensityMap,Wt=J&&!!m.transmissionMap,et=J&&!!m.thicknessMap,Tt=!!m.gradientMap,_t=!!m.alphaMap,At=m.alphaTest>0,Pt=!!m.alphaHash,bt=!!m.extensions,kt=bn;m.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(kt=i.toneMapping);let Bt={shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:X,fragmentShader:Z,defines:m.defines,customVertexShaderID:$,customFragmentShaderID:k,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:h,batching:Y,batchingColor:Y&&q._colorsTexture!==null,instancing:Q,instancingColor:Q&&q.instanceColor!==null,instancingMorph:Q&&q.morphTexture!==null,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:it,matcap:ft,envMap:dt,envMapMode:dt&&E.mapping,envMapCubeUVHeight:A,aoMap:pt,lightMap:yt,bumpMap:vt,normalMap:Ot,displacementMap:Gt,emissiveMap:Jt,normalMapObjectSpace:Ot&&m.normalMapType===Ec,normalMapTangentSpace:Ot&&m.normalMapType===el,packedNormalMap:Ot&&m.normalMapType===el&&f0(m.normalMap.format),metalnessMap:Vt,roughnessMap:Ht,anisotropy:K,anisotropyMap:tt,clearcoat:se,clearcoatMap:mt,clearcoatNormalMap:gt,clearcoatRoughnessMap:st,dispersion:te,retroreflection:W,iridescence:b,iridescenceMap:ht,iridescenceThicknessMap:at,sheen:L,sheenColorMap:Mt,sheenRoughnessMap:St,specularMap:wt,specularColorMap:Ct,specularIntensityMap:Ft,transmission:J,transmissionMap:Wt,thicknessMap:et,gradientMap:Tt,opaque:m.transparent===!1&&m.blending===rs&&m.alphaToCoverage===!1,alphaMap:_t,alphaTest:At,alphaHash:Pt,combine:m.combine,mapUv:it&&y(m.map.channel),aoMapUv:pt&&y(m.aoMap.channel),lightMapUv:yt&&y(m.lightMap.channel),bumpMapUv:vt&&y(m.bumpMap.channel),normalMapUv:Ot&&y(m.normalMap.channel),displacementMapUv:Gt&&y(m.displacementMap.channel),emissiveMapUv:Jt&&y(m.emissiveMap.channel),metalnessMapUv:Vt&&y(m.metalnessMap.channel),roughnessMapUv:Ht&&y(m.roughnessMap.channel),anisotropyMapUv:tt&&y(m.anisotropyMap.channel),clearcoatMapUv:mt&&y(m.clearcoatMap.channel),clearcoatNormalMapUv:gt&&y(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&y(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&y(m.iridescenceMap.channel),iridescenceThicknessMapUv:at&&y(m.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&y(m.sheenColorMap.channel),sheenRoughnessMapUv:St&&y(m.sheenRoughnessMap.channel),specularMapUv:wt&&y(m.specularMap.channel),specularColorMapUv:Ct&&y(m.specularColorMap.channel),specularIntensityMapUv:Ft&&y(m.specularIntensityMap.channel),transmissionMapUv:Wt&&y(m.transmissionMap.channel),thicknessMapUv:et&&y(m.thicknessMap.channel),alphaMapUv:_t&&y(m.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(Ot||K),vertexNormals:!!x.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!x.attributes.uv&&(it||_t),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||x.attributes.normal===void 0&&Ot===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:z,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:T.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:it&&m.map.isVideoTexture===!0&&ne.getTransfer(m.map.colorSpace)===he,decodeVideoTextureEmissive:Jt&&m.emissiveMap.isVideoTexture===!0&&ne.getTransfer(m.emissiveMap.colorSpace)===he,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ee,flipSided:m.side===Ze,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:bt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&m.extensions.multiDraw===!0||Y)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function g(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let U in m.defines)w.push(U),w.push(m.defines[U]);return m.isRawShaderMaterial===!1&&(p(w,m),B(w,m),w.push(i.outputColorSpace)),w.push(m.customProgramCacheKey),w.join()}function p(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapCubeUVHeight),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.morphAttributeCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbes),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function B(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function V(m){let w=d[m.type],U;if(w){let G=Un[w];U=Wc.clone(G.uniforms)}else U=m.uniforms;return U}function S(m,w){let U=u.get(w);return U!==void 0?++U.usedTimes:(U=new u0(i,w,m,s),c.push(U),u.set(w,U)),U}function O(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function M(m){o.remove(m)}function I(){o.dispose()}return{getParameters:R,getProgramCacheKey:g,getUniforms:V,acquireProgram:S,releaseProgram:O,releaseShaderCache:M,programs:c,dispose:I}}function m0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,y,R,g,p){let B=i[t];return B===void 0?(B={id:h.id,object:h,geometry:d,material:y,materialVariant:a(h),groupOrder:R,renderOrder:h.renderOrder,z:g,group:p},i[t]=B):(B.id=h.id,B.object=h,B.geometry=d,B.material=y,B.materialVariant=a(h),B.groupOrder=R,B.renderOrder=h.renderOrder,B.z=g,B.group=p),t++,B}function l(h,d,y,R,g,p,B){B.reversedDepth===!0&&(g=-g);let V=o(h,d,y,R,g,p);y.transmission>0?n.push(V):y.transparent===!0?s.push(V):e.push(V)}function c(h,d,y,R,g,p){let B=o(h,d,y,R,g,p);y.transmission>0?n.unshift(B):y.transparent===!0?s.unshift(B):e.unshift(B)}function u(h,d){e.length>1&&e.sort(h||g0),n.length>1&&n.sort(d||hh),s.length>1&&s.sort(d||hh)}function f(){for(let h=t,d=i.length;h<d;h++){let y=i[h];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function x0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new uh,i.set(n,[a])):s>=r.length?(a=new uh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function v0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new ae};break;case"SpotLight":e={position:new rt,direction:new rt,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function _0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var y0=0;function M0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b0(i){let t=new v0,e=_0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new rt);let s=new rt,r=new ue,a=new ue;function o(c){let u=0,f=0,h=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let d=0,y=0,R=0,g=0,p=0,B=0,V=0,S=0,O=0,M=0,I=0,m=0,w=0,U=0;c.sort(M0);for(let q=0,T=c.length;q<T;q++){let P=c[q],x=P.color,v=P.intensity,_=P.distance,E=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===fi?E=P.shadow.map.texture:E=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=x.r*v,f+=x.g*v,h+=x.b*v;else if(P.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(P.sh.coefficients[A],v);U++}else if(P.isSunLight){let A=t.get(P);if(A.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let N=P.shadow,F=e.get(P);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[y]=F,n.sunShadowMap[y]=E;let C=N.getViewportCount();for(let z=0;z<C;z++)n.sunShadowMatrix[R+z]=N.getMatrix(z),n.sunShadowCascade[R+z]=N._cascadeData[z];R+=C,y++}n.sun[d]=A,d++}else if(P.isDirectionalLight){let A=t.get(P);if(A.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let N=P.shadow,F=e.get(P);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,n.directionalShadow[g]=F,n.directionalShadowMap[g]=E,n.directionalShadowMatrix[g]=P.shadow.matrix,O++}n.directional[g]=A,g++}else if(P.isSpotLight){let A=t.get(P);A.position.setFromMatrixPosition(P.matrixWorld),A.color.copy(x).multiplyScalar(v),A.distance=_,A.coneCos=Math.cos(P.angle),A.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),A.decay=P.decay,n.spot[B]=A;let N=P.shadow;if(P.map&&(n.spotLightMap[m]=P.map,m++,N.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[B]=N.matrix,P.castShadow){let F=e.get(P);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,n.spotShadow[B]=F,n.spotShadowMap[B]=E,I++}B++}else if(P.isRectAreaLight){let A=t.get(P);A.color.copy(x).multiplyScalar(v),A.halfWidth.set(P.width*.5,0,0),A.halfHeight.set(0,P.height*.5,0),n.rectArea[V]=A,V++}else if(P.isPointLight){let A=t.get(P);if(A.color.copy(P.color).multiplyScalar(P.intensity),A.distance=P.distance,A.decay=P.decay,P.castShadow){let N=P.shadow,F=e.get(P);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,F.shadowCameraNear=N.camera.near,F.shadowCameraFar=N.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=E,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=A,p++}else if(P.isHemisphereLight){let A=t.get(P);A.skyColor.copy(P.color).multiplyScalar(v),A.groundColor.copy(P.groundColor).multiplyScalar(v),n.hemi[S]=A,S++}}V>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let G=n.hash;(G.sunLength!==d||G.directionalLength!==g||G.pointLength!==p||G.spotLength!==B||G.rectAreaLength!==V||G.hemiLength!==S||G.numSunShadows!==y||G.numDirectionalShadows!==O||G.numPointShadows!==M||G.numSpotShadows!==I||G.numSpotMaps!==m||G.numLightProbes!==U)&&(n.sun.length=d,n.directional.length=g,n.spot.length=B,n.rectArea.length=V,n.point.length=p,n.hemi.length=S,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=I,n.spotShadowMap.length=I,n.spotLightMatrix.length=I+m-w,n.spotLightMap.length=m,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=U,G.sunLength=d,G.directionalLength=g,G.pointLength=p,G.spotLength=B,G.rectAreaLength=V,G.hemiLength=S,G.numSunShadows=y,G.numDirectionalShadows=O,G.numPointShadows=M,G.numSpotShadows=I,G.numSpotMaps=m,G.numLightProbes=U,n.version=y0++)}function l(c,u){let f=0,h=0,d=0,y=0,R=0,g=0,p=u.matrixWorldInverse;for(let B=0,V=c.length;B<V;B++){let S=c[B];if(S.isSunLight){let O=n.sun[f];O.direction.setFromMatrixPosition(S.matrixWorld),O.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let O=n.directional[h];O.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(p),h++}else if(S.isSpotLight){let O=n.spot[y];O.position.setFromMatrixPosition(S.matrixWorld),O.position.applyMatrix4(p),O.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(p),y++}else if(S.isRectAreaLight){let O=n.rectArea[R];O.position.setFromMatrixPosition(S.matrixWorld),O.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),O.halfWidth.set(S.width*.5,0,0),O.halfHeight.set(0,S.height*.5,0),O.halfWidth.applyMatrix4(a),O.halfHeight.applyMatrix4(a),R++}else if(S.isPointLight){let O=n.point[d];O.position.setFromMatrixPosition(S.matrixWorld),O.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let O=n.hemi[g];O.direction.setFromMatrixPosition(S.matrixWorld),O.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function dh(i){let t=new b0(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function u(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function S0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dh(i),t.set(s,[o])):r>=a.length?(o=new dh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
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
}`,A0=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],E0=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],fh=new ue,js=new rt,dl=new rt;function C0(i,t,e){let n=new Ai,s=new Qt,r=new Qt,a=new oe,o=new Wr,l=new Xr,c={},u=e.maxTextureSize,f={[ci]:Ze,[Ze]:ci,[Ee]:Ee},h=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:w0,fragmentShader:T0}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let y=new be;y.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new de(y,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let p=this.type;this.render=function(M,I,m){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===ac&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let w=i.getRenderTarget(),U=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Ln),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let T=p!==this.type;T&&I.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(x=>x.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,x=M.length;P<x;P++){let v=M[P],_=v.shadow;if(_===void 0){Xt("WebGLShadowMap:",v,"has no shadow.");continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;s.copy(_.mapSize);let E=_.getFrameExtents();s.multiply(E),r.copy(_.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/E.x),s.x=r.x*E.x,_.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/E.y),s.y=r.y*E.y,_.mapSize.y=r.y));let A=i.state.buffers.depth.getReversed();if(_.camera._reversedDepth=A,_.map===null||T===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===ss){if(v.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}_.map=new He(s.x,s.y,{format:fi,type:rn,minFilter:ge,magFilter:ge,generateMipmaps:!1}),_.map.texture.name=v.name+".shadowMap",_.map.depthTexture=new Pn(s.x,s.y,sn),_.map.depthTexture.name=v.name+".shadowMapDepth",_.map.depthTexture.format=hn,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=Re,_.map.depthTexture.magFilter=Re}else v.isPointLight?(_.map=new Ja(s.x),_.map.depthTexture=new Gr(s.x,Sn)):(_.map=new He(s.x,s.y),_.map.depthTexture=new Pn(s.x,s.y,Sn)),_.map.depthTexture.name=v.name+".shadowMap",_.map.depthTexture.format=hn,this.type===ks?(_.map.depthTexture.compareFunction=A?Xa:os,_.map.depthTexture.minFilter=ge,_.map.depthTexture.magFilter=ge):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=Re,_.map.depthTexture.magFilter=Re);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==s.x||_.map.height!==s.y)&&_.map.setSize(s.x,s.y);let N=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();v.isPointLight!==!0&&_.updateMatrices(v,m);for(let F=0;F<N;F++){let C=_.getCamera(F);if(v.isPointLight){let z=_.camera,X=_.matrix,Z=v.distance||z.far;Z!==z.far&&(z.far=Z,z.updateProjectionMatrix()),js.setFromMatrixPosition(v.matrixWorld),z.position.copy(js),dl.copy(z.position),dl.add(A0[F]),z.up.copy(E0[F]),z.lookAt(dl),z.updateMatrixWorld(),X.makeTranslation(-js.x,-js.y,-js.z),fh.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),_._frustum.setFromProjectionMatrix(fh,z.coordinateSystem,z.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)i.setRenderTarget(_.map,F),i.clear();else{F===0&&(i.setRenderTarget(_.map),i.clear());let z=_.getViewport(F);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),q.viewport(a)}n=_.getFrustum(F),S(I,m,C,v,this.type)}_.isPointLightShadow!==!0&&this.type===ss&&B(_,m),_.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,U,G)};function B(M,I){let m=t.update(R);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new He(s.x,s.y,{format:fi,type:rn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(I,null,m,h,R,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(I,null,m,d,R,null)}function V(M,I,m,w){let U=null,G=m.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(G!==void 0)U=G;else if(U=m.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let q=U.uuid,T=I.uuid,P=c[q];P===void 0&&(P={},c[q]=P);let x=P[T];x===void 0&&(x=U.clone(),P[T]=x,I.addEventListener("dispose",O)),U=x}if(U.visible=I.visible,U.wireframe=I.wireframe,w===ss?U.side=I.shadowSide!==null?I.shadowSide:I.side:U.side=I.shadowSide!==null?I.shadowSide:f[I.side],U.alphaMap=I.alphaMap,U.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,U.map=I.map,U.clipShadows=I.clipShadows,U.clippingPlanes=I.clippingPlanes,U.clipIntersection=I.clipIntersection,U.displacementMap=I.displacementMap,U.displacementScale=I.displacementScale,U.displacementBias=I.displacementBias,U.wireframeLinewidth=I.wireframeLinewidth,U.linewidth=I.linewidth,m.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let q=i.properties.get(U);q.light=m}return U}function S(M,I,m,w,U){if(M.visible===!1)return;if(M.layers.test(I.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===ss)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,M.matrixWorld);let T=t.update(M),P=M.material;if(Array.isArray(P)){let x=T.groups;for(let v=0,_=x.length;v<_;v++){let E=x[v],A=P[E.materialIndex];if(A&&A.visible){let N=V(M,A,w,U);M.onBeforeShadow(i,M,I,m,T,N,E),i.renderBufferDirect(m,null,T,N,M,E),M.onAfterShadow(i,M,I,m,T,N,E)}}}else if(P.visible){let x=V(M,P,w,U);M.onBeforeShadow(i,M,I,m,T,x,null),i.renderBufferDirect(m,null,T,x,M,null),M.onAfterShadow(i,M,I,m,T,x,null)}}let q=M.children;for(let T=0,P=q.length;T<P;T++)S(q[T],I,m,w,U)}function O(M){M.target.removeEventListener("dispose",O);for(let m in c){let w=c[m],U=M.target.uuid;U in w&&(w[U].dispose(),delete w[U])}}}function R0(i,t){function e(){let et=!1,Tt=new oe,_t=null,At=new oe(0,0,0,0);return{setMask:function(Pt){_t!==Pt&&!et&&(i.colorMask(Pt,Pt,Pt,Pt),_t=Pt)},setLocked:function(Pt){et=Pt},setClear:function(Pt,bt,kt,Bt,ve){ve===!0&&(Pt*=Bt,bt*=Bt,kt*=Bt),Tt.set(Pt,bt,kt,Bt),At.equals(Tt)===!1&&(i.clearColor(Pt,bt,kt,Bt),At.copy(Tt))},reset:function(){et=!1,_t=null,At.set(-1,0,0,0)}}}function n(){let et=!1,Tt=!1,_t=null,At=null,Pt=null;return{setReversed:function(bt){if(Tt!==bt){let kt=t.get("EXT_clip_control");bt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Tt=bt;let Bt=Pt;Pt=null,this.setClear(Bt)}},getReversed:function(){return Tt},setTest:function(bt){bt?H(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(bt){_t!==bt&&!et&&(i.depthMask(bt),_t=bt)},setFunc:function(bt){if(Tt&&(bt=Bc[bt]),At!==bt){switch(bt){case Rr:i.depthFunc(i.NEVER);break;case Ir:i.depthFunc(i.ALWAYS);break;case Pr:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case Lr:i.depthFunc(i.EQUAL);break;case Dr:i.depthFunc(i.GEQUAL);break;case ji:i.depthFunc(i.GREATER);break;case Ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=bt}},setLocked:function(bt){et=bt},setClear:function(bt){Pt!==bt&&(Pt=bt,Tt&&(bt=1-bt),i.clearDepth(bt))},reset:function(){et=!1,_t=null,At=null,Pt=null,Tt=!1}}}function s(){let et=!1,Tt=null,_t=null,At=null,Pt=null,bt=null,kt=null,Bt=null,ve=null;return{setTest:function(le){et||(le?H(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(le){Tt!==le&&!et&&(i.stencilMask(le),Tt=le)},setFunc:function(le,mn,Tn){(_t!==le||At!==mn||Pt!==Tn)&&(i.stencilFunc(le,mn,Tn),_t=le,At=mn,Pt=Tn)},setOp:function(le,mn,Tn){(bt!==le||kt!==mn||Bt!==Tn)&&(i.stencilOp(le,mn,Tn),bt=le,kt=mn,Bt=Tn)},setLocked:function(le){et=le},setClear:function(le){ve!==le&&(i.clearStencil(le),ve=le)},reset:function(){et=!1,Tt=null,_t=null,At=null,Pt=null,bt=null,kt=null,Bt=null,ve=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},h={},d=new WeakMap,y=[],R=null,g=!1,p=null,B=null,V=null,S=null,O=null,M=null,I=null,m=new ae(0,0,0),w=0,U=!1,G=null,q=null,T=null,P=null,x=null,v=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_=!1,E=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(E=parseFloat(/^WebGL (\d)/.exec(A)[1]),_=E>=1):A.indexOf("OpenGL ES")!==-1&&(E=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),_=E>=2);let N=null,F={},C=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),X=new oe().fromArray(C),Z=new oe().fromArray(z);function $(et,Tt,_t,At){let Pt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(et,bt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<_t;kt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(Tt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return bt}let k={};k[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(i.DEPTH_TEST),a.setFunc(Ki),vt(!1),Ot(No),H(i.CULL_FACE),pt(Ln);function H(et){u[et]!==!0&&(i.enable(et),u[et]=!0)}function nt(et){u[et]!==!1&&(i.disable(et),u[et]=!1)}function Q(et,Tt){return h[et]!==Tt?(i.bindFramebuffer(et,Tt),h[et]=Tt,et===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Tt),et===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Y(et,Tt){let _t=y,At=!1;if(et){_t=d.get(Tt),_t===void 0&&(_t=[],d.set(Tt,_t));let Pt=et.textures;if(_t.length!==Pt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,kt=Pt.length;bt<kt;bt++)_t[bt]=i.COLOR_ATTACHMENT0+bt;_t.length=Pt.length,At=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,At=!0);At&&i.drawBuffers(_t)}function it(et){return R!==et?(i.useProgram(et),R=et,!0):!1}let ft={[Gn]:i.FUNC_ADD,[oc]:i.FUNC_SUBTRACT,[lc]:i.FUNC_REVERSE_SUBTRACT};ft[cc]=i.MIN,ft[hc]=i.MAX;let dt={[uc]:i.ZERO,[ra]:i.ONE,[dc]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[vc]:i.SRC_ALPHA_SATURATE,[gc]:i.DST_COLOR,[pc]:i.DST_ALPHA,[fc]:i.ONE_MINUS_SRC_COLOR,[Vs]:i.ONE_MINUS_SRC_ALPHA,[xc]:i.ONE_MINUS_DST_COLOR,[mc]:i.ONE_MINUS_DST_ALPHA,[_c]:i.CONSTANT_COLOR,[yc]:i.ONE_MINUS_CONSTANT_COLOR,[Mc]:i.CONSTANT_ALPHA,[bc]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(et,Tt,_t,At,Pt,bt,kt,Bt,ve,le){if(et===Ln){g===!0&&(nt(i.BLEND),g=!1);return}if(g===!1&&(H(i.BLEND),g=!0),et!==sa){if(et!==p||le!==U){if((B!==Gn||O!==Gn)&&(i.blendEquation(i.FUNC_ADD),B=Gn,O=Gn),le)switch(et){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fo:i.blendFunc(i.ONE,i.ONE);break;case Oo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",et);break}else switch(et){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oo:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bo:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",et);break}V=null,S=null,M=null,I=null,m.set(0,0,0),w=0,p=et,U=le}return}Pt=Pt||Tt,bt=bt||_t,kt=kt||At,(Tt!==B||Pt!==O)&&(i.blendEquationSeparate(ft[Tt],ft[Pt]),B=Tt,O=Pt),(_t!==V||At!==S||bt!==M||kt!==I)&&(i.blendFuncSeparate(dt[_t],dt[At],dt[bt],dt[kt]),V=_t,S=At,M=bt,I=kt),(Bt.equals(m)===!1||ve!==w)&&(i.blendColor(Bt.r,Bt.g,Bt.b,ve),m.copy(Bt),w=ve),p=et,U=!1}function yt(et,Tt){et.side===Ee?nt(i.CULL_FACE):H(i.CULL_FACE);let _t=et.side===Ze;Tt&&(_t=!_t),vt(_t),et.blending===rs&&et.transparent===!1?pt(Ln):pt(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),a.setFunc(et.depthFunc),a.setTest(et.depthTest),a.setMask(et.depthWrite),r.setMask(et.colorWrite);let At=et.stencilWrite;o.setTest(At),At&&(o.setMask(et.stencilWriteMask),o.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),o.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),Jt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(et){G!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),G=et)}function Ot(et){et!==sc?(H(i.CULL_FACE),et!==q&&(et===No?i.cullFace(i.BACK):et===rc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),q=et}function Gt(et){et!==T&&(_&&i.lineWidth(et),T=et)}function Jt(et,Tt,_t){et?(H(i.POLYGON_OFFSET_FILL),(P!==Tt||x!==_t)&&(P=Tt,x=_t,a.getReversed()&&(Tt=-Tt),i.polygonOffset(Tt,_t))):nt(i.POLYGON_OFFSET_FILL)}function Vt(et){et?H(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Ht(et){et===void 0&&(et=i.TEXTURE0+v-1),N!==et&&(i.activeTexture(et),N=et)}function K(et,Tt,_t){_t===void 0&&(N===null?_t=i.TEXTURE0+v-1:_t=N);let At=F[_t];At===void 0&&(At={type:void 0,texture:void 0},F[_t]=At),(At.type!==et||At.texture!==Tt)&&(N!==_t&&(i.activeTexture(_t),N=_t),i.bindTexture(et,Tt||k[et]),At.type=et,At.texture=Tt)}function se(){let et=F[N];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(et){Yt("WebGLState:",et)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(et){Yt("WebGLState:",et)}}function b(){try{i.texSubImage2D(...arguments)}catch(et){Yt("WebGLState:",et)}}function L(){try{i.texSubImage3D(...arguments)}catch(et){Yt("WebGLState:",et)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(et){Yt("WebGLState:",et)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(et){Yt("WebGLState:",et)}}function mt(){try{i.texStorage2D(...arguments)}catch(et){Yt("WebGLState:",et)}}function gt(){try{i.texStorage3D(...arguments)}catch(et){Yt("WebGLState:",et)}}function st(){try{i.texImage2D(...arguments)}catch(et){Yt("WebGLState:",et)}}function ht(){try{i.texImage3D(...arguments)}catch(et){Yt("WebGLState:",et)}}function at(et){return f[et]!==void 0?f[et]:i.getParameter(et)}function Mt(et,Tt){f[et]!==Tt&&(i.pixelStorei(et,Tt),f[et]=Tt)}function St(et){X.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),X.copy(et))}function wt(et){Z.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),Z.copy(et))}function Ct(et,Tt){let _t=c.get(Tt);_t===void 0&&(_t=new WeakMap,c.set(Tt,_t));let At=_t.get(et);At===void 0&&(At=i.getUniformBlockIndex(Tt,et.name),_t.set(et,At))}function Ft(et,Tt){let At=c.get(Tt).get(et);l.get(Tt)!==At&&(i.uniformBlockBinding(Tt,At,et.__bindingPointIndex),l.set(Tt,At))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},N=null,F={},h={},d=new WeakMap,y=[],R=null,g=!1,p=null,B=null,V=null,S=null,O=null,M=null,I=null,m=new ae(0,0,0),w=0,U=!1,G=null,q=null,T=null,P=null,x=null,X.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:nt,bindFramebuffer:Q,drawBuffers:Y,useProgram:it,setBlending:pt,setMaterial:yt,setFlipSided:vt,setCullFace:Ot,setLineWidth:Gt,setPolygonOffset:Jt,setScissorTest:Vt,activeTexture:Ht,bindTexture:K,unbindTexture:se,compressedTexImage2D:te,compressedTexImage3D:W,texImage2D:st,texImage3D:ht,pixelStorei:Mt,getParameter:at,updateUBOMapping:Ct,uniformBlockBinding:Ft,texStorage2D:mt,texStorage3D:gt,texSubImage2D:b,texSubImage3D:L,compressedTexSubImage2D:J,compressedTexSubImage3D:tt,scissor:St,viewport:wt,reset:Wt}}function I0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,u=new WeakMap,f=new Set,h,d=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(W,b){return y?new OffscreenCanvas(W,b):Ms("canvas")}function g(W,b,L){let J=1,tt=te(W);if((tt.width>L||tt.height>L)&&(J=L/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let mt=Math.floor(J*tt.width),gt=Math.floor(J*tt.height);h===void 0&&(h=R(mt,gt));let st=b?R(mt,gt):h;return st.width=mt,st.height=gt,st.getContext("2d").drawImage(W,0,0,mt,gt),Xt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+mt+"x"+gt+")."),st}else return"data"in W&&Xt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),W;return W}function p(W){return W.generateMipmaps}function B(W){i.generateMipmap(W)}function V(W){return W.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?i.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(W,b,L,J,tt,mt=!1){if(W!==null){if(i[W]!==void 0)return i[W];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let gt;J&&(gt=t.get("EXT_texture_norm16"),gt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=b;if(b===i.RED&&(L===i.FLOAT&&(st=i.R32F),L===i.HALF_FLOAT&&(st=i.R16F),L===i.UNSIGNED_BYTE&&(st=i.R8),L===i.UNSIGNED_SHORT&&gt&&(st=gt.R16_EXT),L===i.SHORT&&gt&&(st=gt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(st=i.R8UI),L===i.UNSIGNED_SHORT&&(st=i.R16UI),L===i.UNSIGNED_INT&&(st=i.R32UI),L===i.BYTE&&(st=i.R8I),L===i.SHORT&&(st=i.R16I),L===i.INT&&(st=i.R32I)),b===i.RG&&(L===i.FLOAT&&(st=i.RG32F),L===i.HALF_FLOAT&&(st=i.RG16F),L===i.UNSIGNED_BYTE&&(st=i.RG8),L===i.UNSIGNED_SHORT&&gt&&(st=gt.RG16_EXT),L===i.SHORT&&gt&&(st=gt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(st=i.RG8UI),L===i.UNSIGNED_SHORT&&(st=i.RG16UI),L===i.UNSIGNED_INT&&(st=i.RG32UI),L===i.BYTE&&(st=i.RG8I),L===i.SHORT&&(st=i.RG16I),L===i.INT&&(st=i.RG32I)),b===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(st=i.RGB8UI),L===i.UNSIGNED_SHORT&&(st=i.RGB16UI),L===i.UNSIGNED_INT&&(st=i.RGB32UI),L===i.BYTE&&(st=i.RGB8I),L===i.SHORT&&(st=i.RGB16I),L===i.INT&&(st=i.RGB32I)),b===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),L===i.UNSIGNED_INT&&(st=i.RGBA32UI),L===i.BYTE&&(st=i.RGBA8I),L===i.SHORT&&(st=i.RGBA16I),L===i.INT&&(st=i.RGBA32I)),b===i.RGB&&(L===i.UNSIGNED_SHORT&&gt&&(st=gt.RGB16_EXT),L===i.SHORT&&gt&&(st=gt.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),b===i.RGBA){let ht=mt?_s:ne.getTransfer(tt);L===i.FLOAT&&(st=i.RGBA32F),L===i.HALF_FLOAT&&(st=i.RGBA16F),L===i.UNSIGNED_BYTE&&(st=ht===he?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&gt&&(st=gt.RGBA16_EXT),L===i.SHORT&&gt&&(st=gt.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function O(W,b){let L;return W?b===null||b===Sn||b===as?L=i.DEPTH24_STENCIL8:b===sn?L=i.DEPTH32F_STENCIL8:b===ui&&(L=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Sn||b===as?L=i.DEPTH_COMPONENT24:b===sn?L=i.DEPTH_COMPONENT32F:b===ui&&(L=i.DEPTH_COMPONENT16),L}function M(W,b){return p(W)===!0||W.isFramebufferTexture&&W.minFilter!==Re&&W.minFilter!==ge?Math.log2(Math.max(b.width,b.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?b.mipmaps.length:1}function I(W){let b=W.target;b.removeEventListener("dispose",I),w(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&f.delete(b)}function m(W){let b=W.target;b.removeEventListener("dispose",m),G(b)}function w(W){let b=n.get(W);if(b.__webglInit===void 0)return;let L=W.source,J=d.get(L);if(J){let tt=J[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&U(W),Object.keys(J).length===0&&d.delete(L)}n.remove(W)}function U(W){let b=n.get(W);i.deleteTexture(b.__webglTexture);let L=W.source,J=d.get(L);delete J[b.__cacheKey],a.memory.textures--}function G(W){let b=n.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),n.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let tt=0;tt<b.__webglFramebuffer[J].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[J][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let L=W.textures;for(let J=0,tt=L.length;J<tt;J++){let mt=n.get(L[J]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(L[J])}n.remove(W)}let q=0;function T(){q=0}function P(){return q}function x(W){q=W}function v(){let W=q;return W>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,W}function _(W){let b=[];return b.push(W.wrapS),b.push(W.wrapT),b.push(W.wrapR||0),b.push(W.magFilter),b.push(W.minFilter),b.push(W.anisotropy),b.push(W.internalFormat),b.push(W.format),b.push(W.type),b.push(W.generateMipmaps),b.push(W.premultiplyAlpha),b.push(W.flipY),b.push(W.unpackAlignment),b.push(W.colorSpace),b.join()}function E(W,b){let L=n.get(W);if(W.isVideoTexture&&K(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&L.__version!==W.version){let J=W.image;if(J===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(L,W,b);return}}else W.isExternalTexture&&(L.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+b)}function A(W,b){let L=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&L.__version!==W.version){nt(L,W,b);return}else W.isExternalTexture&&(L.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+b)}function N(W,b){let L=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&L.__version!==W.version){nt(L,W,b);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+b)}function F(W,b){let L=n.get(W);if(W.isCubeDepthTexture!==!0&&W.version>0&&L.__version!==W.version){Q(L,W,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+b)}let C={[ti]:i.REPEAT,[cn]:i.CLAMP_TO_EDGE,[Nr]:i.MIRRORED_REPEAT},z={[Re]:i.NEAREST,[Tc]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[ge]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[pn]:i.LINEAR_MIPMAP_LINEAR},X={[Rc]:i.NEVER,[Uc]:i.ALWAYS,[Ic]:i.LESS,[os]:i.LEQUAL,[Pc]:i.EQUAL,[Xa]:i.GEQUAL,[Lc]:i.GREATER,[Dc]:i.NOTEQUAL};function Z(W,b){if(b.type===sn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ge||b.magFilter===la||b.magFilter===Hs||b.magFilter===pn||b.minFilter===ge||b.minFilter===la||b.minFilter===Hs||b.minFilter===pn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(W,i.TEXTURE_WRAP_S,C[b.wrapS]),i.texParameteri(W,i.TEXTURE_WRAP_T,C[b.wrapT]),(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)&&i.texParameteri(W,i.TEXTURE_WRAP_R,C[b.wrapR]),i.texParameteri(W,i.TEXTURE_MAG_FILTER,z[b.magFilter]),i.texParameteri(W,i.TEXTURE_MIN_FILTER,z[b.minFilter]),b.compareFunction&&(i.texParameteri(W,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(W,i.TEXTURE_COMPARE_FUNC,X[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Re||b.minFilter!==Hs&&b.minFilter!==pn||b.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");i.texParameterf(W,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $(W,b){let L=!1;W.__webglInit===void 0&&(W.__webglInit=!0,b.addEventListener("dispose",I));let J=b.source,tt=d.get(J);tt===void 0&&(tt={},d.set(J,tt));let mt=_(b);if(mt!==W.__cacheKey){tt[mt]===void 0&&(tt[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),tt[mt].usedTimes++;let gt=tt[W.__cacheKey];gt!==void 0&&(tt[W.__cacheKey].usedTimes--,gt.usedTimes===0&&U(b)),W.__cacheKey=mt,W.__webglTexture=tt[mt].texture}return L}function k(W,b,L){return Math.floor(Math.floor(W/L)/b)}function H(W,b,L,J){let mt=W.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,L,J,b.data);else{mt.sort((Mt,St)=>Mt.start-St.start);let gt=0;for(let Mt=1;Mt<mt.length;Mt++){let St=mt[gt],wt=mt[Mt],Ct=St.start+St.count,Ft=k(wt.start,b.width,4),Wt=k(St.start,b.width,4);wt.start<=Ct+1&&Ft===Wt&&k(wt.start+wt.count-1,b.width,4)===Ft?St.count=Math.max(St.count,wt.start+wt.count-St.start):(++gt,mt[gt]=wt)}mt.length=gt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Mt=0,St=mt.length;Mt<St;Mt++){let wt=mt[Mt],Ct=Math.floor(wt.start/4),Ft=Math.ceil(wt.count/4),Wt=Ct%b.width,et=Math.floor(Ct/b.width),Tt=Ft,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,et),e.texSubImage2D(i.TEXTURE_2D,0,Wt,et,Tt,_t,L,J,b.data)}W.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function nt(W,b,L){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let tt=$(W,b),mt=b.source;e.bindTexture(J,W.__webglTexture,i.TEXTURE0+L);let gt=n.get(mt);if(mt.version!==gt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let _t=ne.getPrimaries(ne.workingColorSpace),At=b.colorSpace===wn?null:ne.getPrimaries(b.colorSpace),Pt=b.colorSpace===wn||_t===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ht=g(b.image,!1,s.maxTextureSize);ht=se(b,ht);let at=r.convert(b.format,b.colorSpace),Mt=r.convert(b.type),St=S(b.internalFormat,at,Mt,b.normalized,b.colorSpace,b.isVideoTexture);Z(J,b);let wt,Ct=b.mipmaps,Ft=b.isVideoTexture!==!0,Wt=gt.__version===void 0||tt===!0,et=mt.dataReady,Tt=M(b,ht);if(b.isDepthTexture)St=O(b.format===di,b.type),Wt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,St,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,St,ht.width,ht.height,0,at,Mt,null));else if(b.isDataTexture)if(Ct.length>0){Ft&&Wt&&e.texStorage2D(i.TEXTURE_2D,Tt,St,Ct[0].width,Ct[0].height);for(let _t=0,At=Ct.length;_t<At;_t++)wt=Ct[_t],Ft?et&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,wt.width,wt.height,at,Mt,wt.data):e.texImage2D(i.TEXTURE_2D,_t,St,wt.width,wt.height,0,at,Mt,wt.data);b.generateMipmaps=!1}else Ft?(Wt&&e.texStorage2D(i.TEXTURE_2D,Tt,St,ht.width,ht.height),et&&H(b,ht,at,Mt)):e.texImage2D(i.TEXTURE_2D,0,St,ht.width,ht.height,0,at,Mt,ht.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ft&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,St,Ct[0].width,Ct[0].height,ht.depth);for(let _t=0,At=Ct.length;_t<At;_t++)if(wt=Ct[_t],b.format!==Ke)if(at!==null)if(Ft){if(et)if(b.layerUpdates.size>0){let Pt=al(wt.width,wt.height,b.format,b.type);for(let bt of b.layerUpdates){let kt=wt.data.subarray(bt*Pt/wt.data.BYTES_PER_ELEMENT,(bt+1)*Pt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,bt,wt.width,wt.height,1,at,kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,wt.width,wt.height,ht.depth,at,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,St,wt.width,wt.height,ht.depth,0,wt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,wt.width,wt.height,ht.depth,at,Mt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,St,wt.width,wt.height,ht.depth,0,at,Mt,wt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ft&&Wt&&e.texStorage2D(i.TEXTURE_2D,Tt,St,Ct[0].width,Ct[0].height);for(let _t=0,At=Ct.length;_t<At;_t++)wt=Ct[_t],b.format!==Ke?at!==null?Ft?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,wt.width,wt.height,at,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,St,wt.width,wt.height,0,wt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?et&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,wt.width,wt.height,at,Mt,wt.data):e.texImage2D(i.TEXTURE_2D,_t,St,wt.width,wt.height,0,at,Mt,wt.data)}else if(b.isDataArrayTexture)if(Ft){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,St,ht.width,ht.height,ht.depth),et)if(b.layerUpdates.size>0){let _t=al(ht.width,ht.height,b.format,b.type);for(let At of b.layerUpdates){let Pt=ht.data.subarray(At*_t/ht.data.BYTES_PER_ELEMENT,(At+1)*_t/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,ht.width,ht.height,1,at,Mt,Pt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,at,Mt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,ht.width,ht.height,ht.depth,0,at,Mt,ht.data);else if(b.isData3DTexture)Ft?(Wt&&e.texStorage3D(i.TEXTURE_3D,Tt,St,ht.width,ht.height,ht.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,at,Mt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,St,ht.width,ht.height,ht.depth,0,at,Mt,ht.data);else if(b.isFramebufferTexture){if(Wt)if(Ft)e.texStorage2D(i.TEXTURE_2D,Tt,St,ht.width,ht.height);else{let _t=ht.width,At=ht.height;for(let Pt=0;Pt<Tt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,St,_t,At,0,at,Mt,null),_t>>=1,At>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),ht.parentNode!==_t){_t.appendChild(ht),f.add(b),_t.onpaint=At=>{let Pt=At.changedElements;for(let bt of f)Pt.includes(bt.image)&&(bt.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let Pt=i.RGBA,bt=i.RGBA,kt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pt,bt,kt,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Ft&&Wt){let _t=te(Ct[0]);e.texStorage2D(i.TEXTURE_2D,Tt,St,_t.width,_t.height)}for(let _t=0,At=Ct.length;_t<At;_t++)wt=Ct[_t],Ft?et&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,at,Mt,wt):e.texImage2D(i.TEXTURE_2D,_t,St,at,Mt,wt);b.generateMipmaps=!1}else if(Ft){if(Wt){let _t=te(ht);e.texStorage2D(i.TEXTURE_2D,Tt,St,_t.width,_t.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,Mt,ht)}else e.texImage2D(i.TEXTURE_2D,0,St,at,Mt,ht);p(b)&&B(J),gt.__version=mt.version,b.onUpdate&&b.onUpdate(b)}W.__version=b.version}function Q(W,b,L){if(b.image.length!==6)return;let J=$(W,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+L);let mt=n.get(tt);if(tt.version!==mt.__version||J===!0){e.activeTexture(i.TEXTURE0+L);let gt=ne.getPrimaries(ne.workingColorSpace),st=b.colorSpace===wn?null:ne.getPrimaries(b.colorSpace),ht=b.colorSpace===wn||gt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let at=b.isCompressedTexture||b.image[0].isCompressedTexture,Mt=b.image[0]&&b.image[0].isDataTexture,St=[];for(let bt=0;bt<6;bt++)!at&&!Mt?St[bt]=g(b.image[bt],!0,s.maxCubemapSize):St[bt]=Mt?b.image[bt].image:b.image[bt],St[bt]=se(b,St[bt]);let wt=St[0],Ct=r.convert(b.format,b.colorSpace),Ft=r.convert(b.type),Wt=S(b.internalFormat,Ct,Ft,b.normalized,b.colorSpace),et=b.isVideoTexture!==!0,Tt=mt.__version===void 0||J===!0,_t=tt.dataReady,At=M(b,wt);Z(i.TEXTURE_CUBE_MAP,b);let Pt;if(at){et&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Wt,wt.width,wt.height);for(let bt=0;bt<6;bt++){Pt=St[bt].mipmaps;for(let kt=0;kt<Pt.length;kt++){let Bt=Pt[kt];b.format!==Ke?Ct!==null?et?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,0,0,Bt.width,Bt.height,Ct,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,Wt,Bt.width,Bt.height,0,Bt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,0,0,Bt.width,Bt.height,Ct,Ft,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,Wt,Bt.width,Bt.height,0,Ct,Ft,Bt.data)}}}else{if(Pt=b.mipmaps,et&&Tt){Pt.length>0&&At++;let bt=te(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Wt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Mt){et?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,St[bt].width,St[bt].height,Ct,Ft,St[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Wt,St[bt].width,St[bt].height,0,Ct,Ft,St[bt].data);for(let kt=0;kt<Pt.length;kt++){let ve=Pt[kt].image[bt].image;et?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,0,0,ve.width,ve.height,Ct,Ft,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,Wt,ve.width,ve.height,0,Ct,Ft,ve.data)}}else{et?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Ct,Ft,St[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Wt,Ct,Ft,St[bt]);for(let kt=0;kt<Pt.length;kt++){let Bt=Pt[kt];et?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,0,0,Ct,Ft,Bt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,Wt,Ct,Ft,Bt.image[bt])}}}p(b)&&B(i.TEXTURE_CUBE_MAP),mt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}W.__version=b.version}function Y(W,b,L,J,tt,mt){let gt=r.convert(L.format,L.colorSpace),st=r.convert(L.type),ht=S(L.internalFormat,gt,st,L.normalized,L.colorSpace),at=n.get(b),Mt=n.get(L);if(Mt.__renderTarget=b,!at.__hasExternalTextures){let St=Math.max(1,b.width>>mt),wt=Math.max(1,b.height>>mt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,mt,ht,St,wt,b.depth,0,gt,st,null):e.texImage2D(tt,mt,ht,St,wt,0,gt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,W),Ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,tt,Mt.__webglTexture,0,Vt(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,tt,Mt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(W,b,L){if(i.bindRenderbuffer(i.RENDERBUFFER,W),b.depthBuffer){let J=b.depthTexture,tt=J&&J.isDepthTexture?J.type:null,mt=O(b.stencilBuffer,tt),gt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(b),mt,b.width,b.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(b),mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,mt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,W)}else{let J=b.textures;for(let tt=0;tt<J.length;tt++){let mt=J[tt],gt=r.convert(mt.format,mt.colorSpace),st=r.convert(mt.type),ht=S(mt.internalFormat,gt,st,mt.normalized,mt.colorSpace);Ht(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(b),ht,b.width,b.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(b),ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(W,b,L){let J=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,W),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(b.depthTexture);if(tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J){if(tt.__webglInit===void 0&&(tt.__webglInit=!0,b.depthTexture.addEventListener("dispose",I)),tt.__webglTexture===void 0){tt.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Z(i.TEXTURE_CUBE_MAP,b.depthTexture);let at=r.convert(b.depthTexture.format),Mt=r.convert(b.depthTexture.type),St;b.depthTexture.format===hn?St=i.DEPTH_COMPONENT24:b.depthTexture.format===di&&(St=i.DEPTH24_STENCIL8);for(let wt=0;wt<6;wt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,b.width,b.height,0,at,Mt,null)}}else E(b.depthTexture,0);let mt=tt.__webglTexture,gt=Vt(b),st=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ht=b.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===hn)Ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,st,mt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,ht,st,mt,0);else if(b.depthTexture.format===di)Ht(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,st,mt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,ht,st,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(W){let b=n.get(W),L=W.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==W.depthTexture){let J=W.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=J}if(W.depthTexture&&!b.__autoAllocateDepthBuffer)if(L)for(let J=0;J<6;J++)ft(b.__webglFramebuffer[J],W,J);else{let J=W.texture.mipmaps;J&&J.length>0?ft(b.__webglFramebuffer[0],W,0):ft(b.__webglFramebuffer,W,0)}else if(L){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),it(b.__webglDepthbuffer[J],W,!1);else{let tt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,mt)}}else{let J=W.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),it(b.__webglDepthbuffer,W,!1);else{let tt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,mt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(W,b,L){let J=n.get(W);b!==void 0&&Y(J.__webglFramebuffer,W,W.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&dt(W)}function yt(W){let b=W.texture,L=n.get(W),J=n.get(b);W.addEventListener("dispose",m);let tt=W.textures,mt=W.isWebGLCubeRenderTarget===!0,gt=tt.length>1;if(gt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),mt){L.__webglFramebuffer=[];for(let st=0;st<6;st++)if(b.mipmaps&&b.mipmaps.length>0){L.__webglFramebuffer[st]=[];for(let ht=0;ht<b.mipmaps.length;ht++)L.__webglFramebuffer[st][ht]=i.createFramebuffer()}else L.__webglFramebuffer[st]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){L.__webglFramebuffer=[];for(let st=0;st<b.mipmaps.length;st++)L.__webglFramebuffer[st]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(gt)for(let st=0,ht=tt.length;st<ht;st++){let at=n.get(tt[st]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(W.samples>0&&Ht(W)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let st=0;st<tt.length;st++){let ht=tt[st];L.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[st]);let at=r.convert(ht.format,ht.colorSpace),Mt=r.convert(ht.type),St=S(ht.internalFormat,at,Mt,ht.normalized,ht.colorSpace,W.isXRRenderTarget===!0),wt=Vt(W);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,St,W.width,W.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,L.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),W.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),it(L.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Z(i.TEXTURE_CUBE_MAP,b);for(let st=0;st<6;st++)if(b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)Y(L.__webglFramebuffer[st][ht],W,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht);else Y(L.__webglFramebuffer[st],W,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);p(b)&&B(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let st=0,ht=tt.length;st<ht;st++){let at=tt[st],Mt=n.get(at),St=i.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(St=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,Mt.__webglTexture),Z(St,at),Y(L.__webglFramebuffer,W,at,i.COLOR_ATTACHMENT0+st,St,0),p(at)&&B(St)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(st=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,J.__webglTexture),Z(st,b),b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)Y(L.__webglFramebuffer[ht],W,b,i.COLOR_ATTACHMENT0,st,ht);else Y(L.__webglFramebuffer,W,b,i.COLOR_ATTACHMENT0,st,0);p(b)&&B(st),e.unbindTexture()}W.depthBuffer&&dt(W)}function vt(W){let b=W.textures;for(let L=0,J=b.length;L<J;L++){let tt=b[L];if(p(tt)){let mt=V(W),gt=n.get(tt).__webglTexture;e.bindTexture(mt,gt),B(mt),e.unbindTexture()}}}let Ot=[],Gt=[];function Jt(W){if(W.samples>0){if(Ht(W)===!1){let b=W.textures,L=W.width,J=W.height,tt=i.COLOR_BUFFER_BIT,mt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(W),st=b.length>1;if(st)for(let at=0;at<b.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let ht=W.texture.mipmaps;ht&&ht.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let at=0;at<b.length;at++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[at]);let Mt=n.get(b[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,L,J,0,0,L,J,tt,i.NEAREST),l===!0&&(Ot.length=0,Gt.length=0,Ot.push(i.COLOR_ATTACHMENT0+at),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&(Ot.push(mt),Gt.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Gt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let at=0;at<b.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,gt.__webglColorRenderbuffer[at]);let Mt=n.get(b[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){let b=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Vt(W){return Math.min(s.maxSamples,W.samples)}function Ht(W){let b=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function K(W){let b=a.render.frame;u.get(W)!==b&&(u.set(W,b),W.update())}function se(W,b){let L=W.colorSpace,J=W.format,tt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||L!==bi&&L!==wn&&(ne.getTransfer(L)===he?(J!==Ke||tt!==Je)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",L)),b}function te(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=v,this.resetTextureUnits=T,this.getTextureUnits=P,this.setTextureUnits=x,this.setTexture2D=E,this.setTexture2DArray=A,this.setTexture3D=N,this.setTextureCube=F,this.rebindTextures=pt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Ht,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function P0(i,t){function e(n,s=wn){let r,a=ne.getTransfer(s);if(n===Je)return i.UNSIGNED_BYTE;if(n===ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ko)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jo)return i.BYTE;if(n===$o)return i.SHORT;if(n===ui)return i.UNSIGNED_SHORT;if(n===ca)return i.INT;if(n===Sn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===Qo)return i.ALPHA;if(n===tl)return i.RGB;if(n===Ke)return i.RGBA;if(n===hn)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Ri)return i.RED;if(n===da)return i.RED_INTEGER;if(n===fi)return i.RG;if(n===fa)return i.RG_INTEGER;if(n===pa)return i.RGBA_INTEGER;if(n===Ws||n===Xs||n===qs||n===Ys)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===xa||n===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===ya||n===Ma||n===ba||n===Sa||n===Zs||n===wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_a||n===ya)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ma)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ba)return r.COMPRESSED_R11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zs)return r.COMPRESSED_RG11_EAC;if(n===wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ta||n===Aa||n===Ea||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ta)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Aa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ca)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Da)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ua)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ba)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===za||n===ka||n===Va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===za)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Ha||n===Js||n===Wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var L0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D0=`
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

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ps(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fe({vertexShader:L0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ml=class extends Rn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,y=null,R=typeof XRWebGLBinding<"u",g=new yl,p={},B=e.getContextAttributes(),V=null,S=null,O=[],M=[],I=new Qt,m=null,w=null,U=new Ge;U.viewport=new oe;let G=new Ge;G.viewport=new oe;let q=[U,G],T=new ia,P=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let H=O[k];return H===void 0&&(H=new es,O[k]=H),H.getTargetRaySpace()},this.getControllerGrip=function(k){let H=O[k];return H===void 0&&(H=new es,O[k]=H),H.getGripSpace()},this.getHand=function(k){let H=O[k];return H===void 0&&(H=new es,O[k]=H),H.getHandSpace()};function v(k){let H=M.indexOf(k.inputSource);if(H===-1)return;let nt=O[H];nt!==void 0&&(nt.update(k.inputSource,k.frame,c||a),nt.dispatchEvent({type:k.type,data:k.inputSource}))}function _(){s.removeEventListener("select",v),s.removeEventListener("selectstart",v),s.removeEventListener("selectend",v),s.removeEventListener("squeeze",v),s.removeEventListener("squeezestart",v),s.removeEventListener("squeezeend",v),s.removeEventListener("end",_),s.removeEventListener("inputsourceschange",E);for(let k=0;k<O.length;k++){let H=M[k];H!==null&&(M[k]=null,O[k].disconnect(H))}P=null,x=null,g.reset();for(let k in p)delete p[k];if(t.setRenderTarget(V),d=null,h=null,f=null,s=null,S=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(m),t.setSize(I.width,I.height,!1),w!==null){let k=w.camera;k.fov=w.fov,k.zoom=w.zoom,k.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&R&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(V=t.getRenderTarget(),s.addEventListener("select",v),s.addEventListener("selectstart",v),s.addEventListener("selectend",v),s.addEventListener("squeeze",v),s.addEventListener("squeezestart",v),s.addEventListener("squeezeend",v),s.addEventListener("end",_),s.addEventListener("inputsourceschange",E),B.xrCompatible!==!0&&await e.makeXRCompatible(),m=t.getPixelRatio(),t.getSize(I),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,Q=null,Y=null;B.depth&&(Y=B.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=B.stencil?di:hn,Q=B.stencil?as:Sn);let it={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(it),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new He(h.textureWidth,h.textureHeight,{format:Ke,type:Je,depthTexture:new Pn(h.textureWidth,h.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:B.stencil,colorSpace:t.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let nt={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new He(d.framebufferWidth,d.framebufferHeight,{format:Ke,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function E(k){for(let H=0;H<k.removed.length;H++){let nt=k.removed[H],Q=M.indexOf(nt);Q>=0&&(M[Q]=null,O[Q].disconnect(nt))}for(let H=0;H<k.added.length;H++){let nt=k.added[H],Q=M.indexOf(nt);if(Q===-1){for(let it=0;it<O.length;it++)if(it>=M.length){M.push(nt),Q=it;break}else if(M[it]===null){M[it]=nt,Q=it;break}if(Q===-1)break}let Y=O[Q];Y&&Y.connect(nt)}}let A=new rt,N=new rt;function F(k,H,nt){A.setFromMatrixPosition(H.matrixWorld),N.setFromMatrixPosition(nt.matrixWorld);let Q=A.distanceTo(N),Y=H.projectionMatrix.elements,it=nt.projectionMatrix.elements,ft=Y[14]/(Y[10]-1),dt=Y[14]/(Y[10]+1),pt=(Y[9]+1)/Y[5],yt=(Y[9]-1)/Y[5],vt=(Y[8]-1)/Y[0],Ot=(it[8]+1)/it[0],Gt=ft*vt,Jt=ft*Ot,Vt=Q/(-vt+Ot),Ht=Vt*-vt;if(H.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ht),k.translateZ(Vt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Y[10]===-1)k.projectionMatrix.copy(H.projectionMatrix),k.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let K=ft+Vt,se=dt+Vt,te=Gt-Ht,W=Jt+(Q-Ht),b=pt*dt/se*K,L=yt*dt/se*K;k.projectionMatrix.makePerspective(te,W,b,L,K,se),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function C(k,H){H===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(H.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let H=k.near,nt=k.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(nt=g.depthFar)),T.near=G.near=U.near=H,T.far=G.far=U.far=nt,(P!==T.near||x!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),P=T.near,x=T.far),T.layers.mask=k.layers.mask|6,U.layers.mask=T.layers.mask&-5,G.layers.mask=T.layers.mask&-3;let Q=k.parent,Y=T.cameras;C(T,Q);for(let it=0;it<Y.length;it++)C(Y[it],Q);Y.length===2?F(T,U,G):T.projectionMatrix.copy(U.projectionMatrix),w===null&&k.isPerspectiveCamera&&(w={camera:k,fov:k.fov,zoom:k.zoom}),z(k,T,Q)};function z(k,H,nt){nt===null?k.matrix.copy(H.matrixWorld):(k.matrix.copy(nt.matrixWorld),k.matrix.invert(),k.matrix.multiply(H.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(H.projectionMatrix),k.projectionMatrixInverse.copy(H.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Or*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(T)},this.getCameraTexture=function(k){return p[k]};let X=null;function Z(k,H){if(u=H.getViewerPose(c||a),y=H,u!==null){let nt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Q=!1;nt.length!==T.cameras.length&&(T.cameras.length=0,Q=!0);for(let dt=0;dt<nt.length;dt++){let pt=nt[dt],yt=null;if(d!==null)yt=d.getViewport(pt);else{let Ot=f.getViewSubImage(h,pt);yt=Ot.viewport,dt===0&&(t.setRenderTargetTextures(S,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(S))}let vt=q[dt];vt===void 0&&(vt=new Ge,vt.layers.enable(dt),vt.viewport=new oe,q[dt]=vt),vt.matrix.fromArray(pt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(pt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(yt.x,yt.y,yt.width,yt.height),dt===0&&(T.matrix.copy(vt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Q===!0&&T.cameras.push(vt)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){f=n.getBinding();let dt=f.getDepthInformation(nt[0]);dt&&dt.isValid&&dt.texture&&g.init(dt,s.renderState)}if(Y&&Y.includes("camera-access")&&R){t.state.unbindTexture(),f=n.getBinding();for(let dt=0;dt<nt.length;dt++){let pt=nt[dt].camera;if(pt){let yt=p[pt];yt||(yt=new Ps,p[pt]=yt);let vt=f.getCameraImage(pt);yt.sourceTexture=vt}}}}for(let nt=0;nt<O.length;nt++){let Q=M[nt],Y=O[nt];Q!==null&&Y!==void 0&&Y.update(Q,H,c||a)}X&&X(k,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),y=null}let $=new ph;$.setAnimationLoop(Z),this.setAnimationLoop=function(k){X=k},this.dispose=function(){}}},U0=new ue,yh=new Zt;yh.set(-1,0,0,0,1,0,0,0,1);function N0(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,il(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,B,V,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),y(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),R(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,B,V):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ze&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ze&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let B=t.get(p),V=B.envMap,S=B.envMapRotation;V&&(g.envMap.value=V,g.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(S)).transpose(),V.isCubeTexture&&V.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(yh),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,B,V){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*B,g.scale.value=V*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,B){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=B.texture,g.transmissionSamplerSize.value.set(B.width,B.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,p){p.matcap&&(g.matcap.value=p.matcap)}function R(g,p){let B=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(B.matrixWorld),g.nearDistance.value=B.shadow.camera.near,g.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,O){let M=O.program;n.uniformBlockBinding(S,M)}function c(S,O){let M=s[S.id];M===void 0&&(g(S),M=u(S),s[S.id]=M,S.addEventListener("dispose",B));let I=O.program;n.updateUBOMapping(S,I);let m=t.render.frame;r[S.id]!==m&&(h(S),r[S.id]=m)}function u(S){let O=f();S.__bindingPointIndex=O;let M=i.createBuffer(),I=S.__size,m=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,m),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,O,M),M}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let O=s[S.id],M=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let m=0,w=M.length;m<w;m++){let U=M[m];if(Array.isArray(U))for(let G=0,q=U.length;G<q;G++)d(U[G],m,G,I);else d(U,m,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,O,M,I){if(R(S,O,M,I)===!0){let m=S.__offset,w=S.value;if(Array.isArray(w)){let U=0;for(let G=0;G<w.length;G++){let q=w[G],T=p(q);y(q,S.__data,U),typeof q!="number"&&typeof q!="boolean"&&!q.isMatrix3&&!ArrayBuffer.isView(q)&&(U+=T.storage/Float32Array.BYTES_PER_ELEMENT)}}else y(w,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,m,S.__data)}}function y(S,O,M){typeof S=="number"||typeof S=="boolean"?O[0]=S:S.isMatrix3?(O[0]=S.elements[0],O[1]=S.elements[1],O[2]=S.elements[2],O[3]=0,O[4]=S.elements[3],O[5]=S.elements[4],O[6]=S.elements[5],O[7]=0,O[8]=S.elements[6],O[9]=S.elements[7],O[10]=S.elements[8],O[11]=0):ArrayBuffer.isView(S)?O.set(new S.constructor(S.buffer,S.byteOffset,O.length)):S.toArray(O,M)}function R(S,O,M,I){let m=S.value,w=O+"_"+M;if(I[w]===void 0)return typeof m=="number"||typeof m=="boolean"?I[w]=m:ArrayBuffer.isView(m)?I[w]=m.slice():I[w]=m.clone(),!0;{let U=I[w];if(typeof m=="number"||typeof m=="boolean"){if(U!==m)return I[w]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(U.equals(m)===!1)return U.copy(m),!0}}return!1}function g(S){let O=S.uniforms,M=0,I=16;for(let w=0,U=O.length;w<U;w++){let G=Array.isArray(O[w])?O[w]:[O[w]];for(let q=0,T=G.length;q<T;q++){let P=G[q],x=Array.isArray(P.value)?P.value:[P.value];for(let v=0,_=x.length;v<_;v++){let E=x[v],A=p(E),N=M%I,F=N%A.boundary,C=N+F;M+=F,C!==0&&I-C<A.storage&&(M+=I-C),P.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=A.storage}}}let m=M%I;return m>0&&(M+=I-m),S.__size=M,S.__cache={},this}function p(S){let O={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(O.boundary=4,O.storage=4):S.isVector2?(O.boundary=8,O.storage=8):S.isVector3||S.isColor?(O.boundary=16,O.storage=12):S.isVector4?(O.boundary=16,O.storage=16):S.isMatrix3?(O.boundary=48,O.storage=48):S.isMatrix4?(O.boundary=64,O.storage=64):S.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(O.boundary=16,O.storage=S.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",S),O}function B(S){let O=S.target;O.removeEventListener("dispose",B);let M=a.indexOf(O.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function V(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:V}}var O0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function B0(){return Dn===null&&(Dn=new fn(O0,16,16,fi,rn),Dn.name="DFG_LUT",Dn.minFilter=ge,Dn.magFilter=ge,Dn.wrapS=cn,Dn.wrapT=cn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var $a=class{constructor(t={}){let{canvas:e=Nc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Je}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let R=d,g=new Set([pa,fa,da]),p=new Set([Je,Sn,ui,as,ha,ua]),B=new Uint32Array(4),V=new Int32Array(4),S=new rt,O=null,M=null,I=[],m=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,G=!1,q=null,T=null,P=null,x=null;this._outputColorSpace=en;let v=0,_=0,E=null,A=-1,N=null,F=new oe,C=new oe,z=null,X=new ae(0),Z=0,$=e.width,k=e.height,H=1,nt=null,Q=null,Y=new oe(0,0,$,k),it=new oe(0,0,$,k),ft=!1,dt=new Ai,pt=!1,yt=!1,vt=new ue,Ot=new rt,Gt=new oe,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function Ht(){return E===null?H:1}let K=n;function se(D,j){return e.getContext(D,j)}let te,W,b,L,J,tt,mt,gt,st,ht,at,Mt,St,wt,Ct,Ft,Wt,et,Tt,_t,At,Pt,bt;try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",mn,!1),K===null){let j="webgl2";if(K=se(j,D),K===null)throw se(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(D){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",mn,!1),Yt("WebGLRenderer: "+D.message),D}function kt(){te=new Xp(K),te.init(),At=new P0(K,te),W=new Np(K,te,t,At),b=new R0(K,te),W.reversedDepthBuffer&&h&&b.buffers.depth.setReversed(!0),T=K.createFramebuffer(),P=K.createFramebuffer(),x=K.createFramebuffer(),L=new Zp(K),J=new m0,tt=new I0(K,te,b,J,W,At,L),mt=new Wp(U),gt=new Ju(K),Pt=new Dp(K,gt),st=new qp(K,gt,L,Pt),ht=new $p(K,st,gt,Pt,L),et=new Jp(K,W,tt),Ct=new Fp(J),at=new p0(U,mt,te,W,Pt,Ct),Mt=new N0(U,J),St=new x0,wt=new S0(te),Wt=new Lp(U,mt,b,ht,y,l),Ft=new C0(U,ht,W),bt=new F0(K,L,W,b),Tt=new Up(K,te,L),_t=new Yp(K,te,L),L.programs=at.programs,U.capabilities=W,U.extensions=te,U.properties=J,U.renderLists=St,U.shadowMap=Ft,U.state=b,U.info=L}R!==Je&&(w=new jp(R,e.width,e.height,o,s,r));let Bt=new Ml(U,K);this.xr=Bt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let D=te.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=te.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(D){D!==void 0&&(H=D,this.setSize($,k,!1))},this.getSize=function(D){return D.set($,k)},this.setSize=function(D,j,ut=!0){if(Bt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}$=D,k=j,e.width=Math.floor(D*H),e.height=Math.floor(j*H),ut===!0&&(e.style.width=D+"px",e.style.height=j+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,D,j)},this.getDrawingBufferSize=function(D){return D.set($*H,k*H).floor()},this.setDrawingBufferSize=function(D,j,ut){$=D,k=j,H=ut,e.width=Math.floor(D*ut),e.height=Math.floor(j*ut),this.setViewport(0,0,D,j)},this.setEffects=function(D){if(R===Je){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let j=0;j<D.length;j++)if(D[j].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(Y)},this.setViewport=function(D,j,ut,ot){D.isVector4?Y.set(D.x,D.y,D.z,D.w):Y.set(D,j,ut,ot),b.viewport(F.copy(Y).multiplyScalar(H).round())},this.getScissor=function(D){return D.copy(it)},this.setScissor=function(D,j,ut,ot){D.isVector4?it.set(D.x,D.y,D.z,D.w):it.set(D,j,ut,ot),b.scissor(C.copy(it).multiplyScalar(H).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(D){b.setScissorTest(ft=D)},this.setOpaqueSort=function(D){nt=D},this.setTransparentSort=function(D){Q=D},this.getClearColor=function(D){return D.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(D=!0,j=!0,ut=!0){let ot=0;if(D){let lt=!1;if(E!==null){let It=E.texture.format;lt=g.has(It)}if(lt){let It=E.texture.type,Dt=p.has(It),Rt=Wt.getClearColor(),Ut=Wt.getClearAlpha(),zt=Rt.r,Kt=Rt.g,ee=Rt.b;Dt?(B[0]=zt,B[1]=Kt,B[2]=ee,B[3]=Ut,K.clearBufferuiv(K.COLOR,0,B)):(V[0]=zt,V[1]=Kt,V[2]=ee,V[3]=Ut,K.clearBufferiv(K.COLOR,0,V))}else ot|=K.COLOR_BUFFER_BIT}j&&(ot|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(ot|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&K.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),q=D},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",mn,!1),Wt.dispose(),St.dispose(),wt.dispose(),J.dispose(),mt.dispose(),ht.dispose(),Pt.dispose(),bt.dispose(),at.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",El),Bt.removeEventListener("sessionend",Cl),gi.stop()};function ve(D){D.preventDefault(),bs("WebGLRenderer: Context Lost."),G=!0}function le(){bs("WebGLRenderer: Context Restored."),G=!1;let D=L.autoReset,j=Ft.enabled,ut=Ft.autoUpdate,ot=Ft.needsUpdate,lt=Ft.type;kt(),L.autoReset=D,Ft.enabled=j,Ft.autoUpdate=ut,Ft.needsUpdate=ot,Ft.type=lt}function mn(D){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Tn(D){let j=D.target;j.removeEventListener("dispose",Tn),kh(j)}function kh(D){Vh(D),J.remove(D)}function Vh(D){let j=J.get(D).programs;j!==void 0&&(j.forEach(function(ut){at.releaseProgram(ut)}),D.isShaderMaterial&&at.releaseShaderCache(D))}this.renderBufferDirect=function(D,j,ut,ot,lt,It){j===null&&(j=Jt);let Dt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Rt=Wh(D,j,ut,ot,lt);b.setMaterial(ot,Dt);let Ut=ut.index,zt=1;if(ot.wireframe===!0){if(Ut=st.getWireframeAttribute(ut),Ut===void 0)return;zt=2}let Kt=ut.drawRange,ee=ut.attributes.position,Nt=Kt.start*zt,ce=(Kt.start+Kt.count)*zt;It!==null&&(Nt=Math.max(Nt,It.start*zt),ce=Math.min(ce,(It.start+It.count)*zt)),Ut!==null?(Nt=Math.max(Nt,0),ce=Math.min(ce,Ut.count)):ee!=null&&(Nt=Math.max(Nt,0),ce=Math.min(ce,ee.count));let Ie=ce-Nt;if(Ie<0||Ie===1/0)return;Pt.setup(lt,ot,Rt,ut,Ut);let ye,xe=Tt;if(Ut!==null&&(ye=gt.get(Ut),xe=_t,xe.setIndex(ye)),lt.isMesh)ot.wireframe===!0?(b.setLineWidth(ot.wireframeLinewidth*Ht()),xe.setMode(K.LINES)):xe.setMode(K.TRIANGLES);else if(lt.isLine){let ze=ot.linewidth;ze===void 0&&(ze=1),b.setLineWidth(ze*Ht()),lt.isLineSegments?xe.setMode(K.LINES):lt.isLineLoop?xe.setMode(K.LINE_LOOP):xe.setMode(K.LINE_STRIP)}else lt.isPoints?xe.setMode(K.POINTS):lt.isSprite&&xe.setMode(K.TRIANGLES);if(lt.isBatchedMesh)if(te.get("WEBGL_multi_draw"))xe.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let ze=lt._multiDrawStarts,Lt=lt._multiDrawCounts,Xe=lt._multiDrawCount,re=Ut?gt.get(Ut).bytesPerElement:1,on=J.get(ot).currentProgram.getUniforms();for(let An=0;An<Xe;An++)on.setValue(K,"_gl_DrawID",An),xe.render(ze[An]/re,Lt[An])}else if(lt.isInstancedMesh)xe.renderInstances(Nt,Ie,lt.count);else if(ut.isInstancedBufferGeometry){let ze=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Lt=Math.min(ut.instanceCount,ze);xe.renderInstances(Nt,Ie,Lt)}else xe.render(Nt,Ie)};function Al(D,j,ut,ot){q!==null&&D.isNodeMaterial&&q.setObject(ot,D),pt===!0&&Ct.setState(D,ut,!1),D.transparent===!0&&D.side===Ee&&D.forceSinglePass===!1?(D.side=Ze,D.needsUpdate=!0,rr(D,j,ot),D.side=ci,D.needsUpdate=!0,rr(D,j,ot),D.side=Ee):rr(D,j,ot)}this.compile=function(D,j,ut=null){ut===null&&(ut=D),q!==null&&q.renderStart(D,j,ut),M=wt.get(ut),M.init(j),m.push(M),ut.traverseVisible(function(lt){lt.isLight&&lt.layers.test(j.layers)&&(M.pushLight(lt),lt.castShadow&&M.pushShadow(lt))}),D!==ut&&D.traverseVisible(function(lt){lt.isLight&&lt.layers.test(j.layers)&&(M.pushLight(lt),lt.castShadow&&M.pushShadow(lt))}),M.setupLights(),q!==null&&q.updateLights(M.state.lightsArray),yt=this.localClippingEnabled,pt=Ct.init(this.clippingPlanes,yt),pt===!0&&Ct.setGlobalState(this.clippingPlanes,j),q!==null&&Ft.render(M.state.shadowsArray,ut,j);let ot=new Set;return D.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let It=lt.material;if(It)if(Array.isArray(It))for(let Dt=0;Dt<It.length;Dt++){let Rt=It[Dt];Al(Rt,ut,j,lt),ot.add(Rt)}else Al(It,ut,j,lt),ot.add(It)}),M=m.pop(),q!==null&&q.renderEnd(),ot},this.compileAsync=function(D,j,ut=null){let ot=this.compile(D,j,ut);return new Promise(lt=>{function It(){if(ot.forEach(function(Dt){let Ut=J.get(Dt).currentProgram;(Ut===void 0||Ut.isReady())&&ot.delete(Dt)}),ot.size===0){lt(D);return}setTimeout(It,10)}te.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let eo=null;function Gh(D){eo&&eo(D)}function El(){gi.stop()}function Cl(){gi.start()}let gi=new ph;gi.setAnimationLoop(Gh),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(D){eo=D,Bt.setAnimationLoop(D),D===null?gi.stop():gi.start()},Bt.addEventListener("sessionstart",El),Bt.addEventListener("sessionend",Cl),this.render=function(D,j){if(j!==void 0&&j.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;q!==null&&q.renderStart(D,j);let ut=Bt.enabled===!0&&Bt.isPresenting===!0,ot=w!==null&&(E===null||ut)&&w.begin(U,E);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(j),j=Bt.getCamera()),D.isScene===!0&&D.onBeforeRender(U,D,j,E),M=wt.get(D,m.length),M.init(j),M.state.textureUnits=tt.getTextureUnits(),m.push(M),vt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),dt.setFromProjectionMatrix(vt,yn,j.reversedDepth),yt=this.localClippingEnabled,pt=Ct.init(this.clippingPlanes,yt),O=St.get(D,I.length),O.init(),I.push(O),Bt.enabled===!0&&Bt.isPresenting===!0){let Dt=U.xr.getDepthSensingMesh();Dt!==null&&no(Dt,j,-1/0,U.sortObjects)}no(D,j,0,U.sortObjects),O.finish(),q!==null&&q.updateLights(M.state.lightsArray),U.sortObjects===!0&&O.sort(nt,Q),Vt=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,Vt&&Wt.addToRenderList(O,D),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),pt===!0&&Ct.beginShadows();let lt=M.state.shadowsArray;if(Ft.render(lt,D,j),pt===!0&&Ct.endShadows(),(ot&&w.hasRenderPass())===!1){let Dt=O.opaque,Rt=O.transmissive;if(M.setupLights(),j.isArrayCamera){let Ut=j.cameras;if(Rt.length>0)for(let zt=0,Kt=Ut.length;zt<Kt;zt++){let ee=Ut[zt];Il(Dt,Rt,D,ee)}Vt&&Wt.render(D);for(let zt=0,Kt=Ut.length;zt<Kt;zt++){let ee=Ut[zt];Rl(O,D,ee,ee.viewport)}}else Rt.length>0&&Il(Dt,Rt,D,j),Vt&&Wt.render(D),Rl(O,D,j)}E!==null&&_===0&&(tt.updateMultisampleRenderTarget(E),tt.updateRenderTargetMipmap(E)),ot&&w.end(U),D.isScene===!0&&D.onAfterRender(U,D,j),Pt.resetDefaultState(),A=-1,N=null,m.pop(),m.length>0?(M=m[m.length-1],tt.setTextureUnits(M.state.textureUnits),pt===!0&&Ct.setGlobalState(U.clippingPlanes,M.state.camera)):M=null,I.pop(),I.length>0?O=I[I.length-1]:O=null,q!==null&&q.renderEnd()};function no(D,j,ut,ot){if(D.visible===!1)return;if(D.layers.test(j.layers)){if(D.isGroup)ut=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(j);else if(D.isLightProbeGrid)M.pushLightProbeGrid(D);else if(D.isLight)M.pushLight(D),D.castShadow&&M.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||D.intersectsFrustum(dt)){ot&&Gt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(vt);let Dt=ht.update(D),Rt=D.material;Rt.visible&&O.push(D,Dt,Rt,ut,Gt.z,null,j)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||D.intersectsFrustum(dt))){let Dt=ht.update(D),Rt=D.material;if(ot&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Gt.copy(D.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Gt.copy(Dt.boundingSphere.center)),Gt.applyMatrix4(D.matrixWorld).applyMatrix4(vt)),Array.isArray(Rt)){let Ut=Dt.groups;for(let zt=0,Kt=Ut.length;zt<Kt;zt++){let ee=Ut[zt],Nt=Rt[ee.materialIndex];Nt&&Nt.visible&&O.push(D,Dt,Nt,ut,Gt.z,ee,j)}}else Rt.visible&&O.push(D,Dt,Rt,ut,Gt.z,null,j)}}let It=D.children;for(let Dt=0,Rt=It.length;Dt<Rt;Dt++)no(It[Dt],j,ut,ot)}function Rl(D,j,ut,ot){let{opaque:lt,transmissive:It,transparent:Dt}=D;M.setupLightsView(ut),pt===!0&&Ct.setGlobalState(U.clippingPlanes,ut),ot&&b.viewport(F.copy(ot)),lt.length>0&&sr(lt,j,ut),It.length>0&&sr(It,j,ut),Dt.length>0&&sr(Dt,j,ut),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function Il(D,j,ut,ot){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ot.id]===void 0){let Nt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ot.id]=new He(1,1,{generateMipmaps:!0,type:Nt?rn:Je,minFilter:pn,samples:Math.max(4,W.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let It=M.state.transmissionRenderTarget[ot.id],Dt=ot.viewport||F;It.setSize(Dt.z*U.transmissionResolutionScale,Dt.w*U.transmissionResolutionScale);let Rt=U.getRenderTarget(),Ut=U.getActiveCubeFace(),zt=U.getActiveMipmapLevel();U.setRenderTarget(It),U.getClearColor(X),Z=U.getClearAlpha(),Z<1&&U.setClearColor(16777215,.5),U.clear(),Vt&&Wt.render(ut);let Kt=U.toneMapping;U.toneMapping=bn;let ee=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),M.setupLightsView(ot),pt===!0&&Ct.setGlobalState(U.clippingPlanes,ot),sr(D,ut,ot),tt.updateMultisampleRenderTarget(It),tt.updateRenderTargetMipmap(It),te.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ce=0,Ie=j.length;ce<Ie;ce++){let ye=j[ce],{object:xe,geometry:ze,material:Lt,group:Xe}=ye;if(Lt.side===Ee&&xe.layers.test(ot.layers)){let re=Lt.side;Lt.side=Ze,Lt.needsUpdate=!0,Pl(xe,ut,ot,ze,Lt,Xe),Lt.side=re,Lt.needsUpdate=!0,Nt=!0}}Nt===!0&&(tt.updateMultisampleRenderTarget(It),tt.updateRenderTargetMipmap(It))}U.setRenderTarget(Rt,Ut,zt),U.setClearColor(X,Z),ee!==void 0&&(ot.viewport=ee),U.toneMapping=Kt}function sr(D,j,ut){let ot=j.isScene===!0?j.overrideMaterial:null;for(let lt=0,It=D.length;lt<It;lt++){let Dt=D[lt],{object:Rt,geometry:Ut,group:zt}=Dt,Kt=Dt.material;Kt.allowOverride===!0&&ot!==null&&(Kt=ot),Rt.layers.test(ut.layers)&&Pl(Rt,j,ut,Ut,Kt,zt)}}function Pl(D,j,ut,ot,lt,It){q!==null&&lt.isNodeMaterial&&q.setObject(D,lt),D.onBeforeRender(U,j,ut,ot,lt,It),D.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),lt.onBeforeRender(U,j,ut,ot,D,It),lt.transparent===!0&&lt.side===Ee&&lt.forceSinglePass===!1?(lt.side=Ze,lt.needsUpdate=!0,U.renderBufferDirect(ut,j,ot,lt,D,It),lt.side=ci,lt.needsUpdate=!0,U.renderBufferDirect(ut,j,ot,lt,D,It),lt.side=Ee):U.renderBufferDirect(ut,j,ot,lt,D,It),D.onAfterRender(U,j,ut,ot,lt,It)}function rr(D,j,ut){j.isScene!==!0&&(j=Jt);let ot=J.get(D),lt=M.state.lights,It=M.state.shadowsArray,Dt=lt.state.version,Rt=at.getParameters(D,lt.state,It,j,ut,M.state.lightProbeGridArray),Ut=at.getProgramCacheKey(Rt),zt=ot.programs;ot.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?j.environment:null,ot.fog=j.fog;let Kt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;ot.envMap=mt.get(D.envMap||ot.environment,Kt),ot.envMapRotation=ot.environment!==null&&D.envMap===null?j.environmentRotation:D.envMapRotation,zt===void 0&&(D.addEventListener("dispose",Tn),zt=new Map,ot.programs=zt);let ee=zt.get(Ut);if(ee!==void 0){if(ot.currentProgram===ee&&ot.lightsStateVersion===Dt)return Dl(D,Rt),ee}else Rt.uniforms=at.getUniforms(D),q!==null&&D.isNodeMaterial&&q.build(D,ut,Rt),D.onBeforeCompile(Rt,U),ee=at.acquireProgram(Rt,Ut),zt.set(Ut,ee),ot.uniforms=Rt.uniforms;let Nt=ot.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Nt.clippingPlanes=Ct.uniform),Dl(D,Rt),ot.needsLights=qh(D),ot.lightsStateVersion=Dt,ot.needsLights&&(Nt.ambientLightColor.value=lt.state.ambient,Nt.lightProbe.value=lt.state.probe,Nt.sunLights.value=lt.state.sun,Nt.sunLightShadows.value=lt.state.sunShadow,Nt.directionalLights.value=lt.state.directional,Nt.directionalLightShadows.value=lt.state.directionalShadow,Nt.spotLights.value=lt.state.spot,Nt.spotLightShadows.value=lt.state.spotShadow,Nt.rectAreaLights.value=lt.state.rectArea,Nt.ltc_1.value=lt.state.rectAreaLTC1,Nt.ltc_2.value=lt.state.rectAreaLTC2,Nt.pointLights.value=lt.state.point,Nt.pointLightShadows.value=lt.state.pointShadow,Nt.hemisphereLights.value=lt.state.hemi,Nt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Nt.sunShadowCascade.value=lt.state.sunShadowCascade,Nt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Nt.spotLightMatrix.value=lt.state.spotLightMatrix,Nt.spotLightMap.value=lt.state.spotLightMap,Nt.pointShadowMatrix.value=lt.state.pointShadowMatrix),ot.lightProbeGrid=M.state.lightProbeGridArray.length>0,ot.currentProgram=ee,ot.uniformsList=null,ee}function Ll(D){if(D.uniformsList===null){let j=D.currentProgram.getUniforms();D.uniformsList=hs.seqWithValue(j.seq,D.uniforms)}return D.uniformsList}function Dl(D,j){let ut=J.get(D);ut.outputColorSpace=j.outputColorSpace,ut.batching=j.batching,ut.batchingColor=j.batchingColor,ut.instancing=j.instancing,ut.instancingColor=j.instancingColor,ut.instancingMorph=j.instancingMorph,ut.skinning=j.skinning,ut.morphTargets=j.morphTargets,ut.morphNormals=j.morphNormals,ut.morphColors=j.morphColors,ut.morphTargetsCount=j.morphTargetsCount,ut.numClippingPlanes=j.numClippingPlanes,ut.numIntersection=j.numClipIntersection,ut.vertexAlphas=j.vertexAlphas,ut.vertexTangents=j.vertexTangents,ut.toneMapping=j.toneMapping}function Hh(D,j){if(D.length===0)return null;if(D.length===1)return D[0].texture!==null?D[0]:null;S.setFromMatrixPosition(j.matrixWorld);for(let ut=0,ot=D.length;ut<ot;ut++){let lt=D[ut];if(lt.texture!==null&&lt.boundingBox.containsPoint(S))return lt}return null}function Wh(D,j,ut,ot,lt){j.isScene!==!0&&(j=Jt),tt.resetTextureUnits();let It=j.fog,Dt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?j.environment:null,Rt=E===null?U.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ne.workingColorSpace,Ut=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,zt=mt.get(ot.envMap||Dt,Ut),Kt=ot.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ee=!!ut.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Nt=!!ut.morphAttributes.position,ce=!!ut.morphAttributes.normal,Ie=!!ut.morphAttributes.color,ye=bn;ot.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ye=U.toneMapping);let xe=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,ze=xe!==void 0?xe.length:0,Lt=J.get(ot),Xe=M.state.lights;if(pt===!0&&(yt===!0||D!==N)){let _e=D===N&&ot.id===A;Ct.setState(ot,D,_e)}let re=!1;ot.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Xe.state.version||Lt.outputColorSpace!==Rt||lt.isBatchedMesh&&Lt.batching===!1||!lt.isBatchedMesh&&Lt.batching===!0||lt.isBatchedMesh&&Lt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Lt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Lt.instancing===!1||!lt.isInstancedMesh&&Lt.instancing===!0||lt.isSkinnedMesh&&Lt.skinning===!1||!lt.isSkinnedMesh&&Lt.skinning===!0||lt.isInstancedMesh&&Lt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Lt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Lt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Lt.instancingMorph===!1&&lt.morphTexture!==null||Lt.envMap!==zt||ot.fog===!0&&Lt.fog!==It||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Ct.numPlanes||Lt.numIntersection!==Ct.numIntersection)||Lt.vertexAlphas!==Kt||Lt.vertexTangents!==ee||Lt.morphTargets!==Nt||Lt.morphNormals!==ce||Lt.morphColors!==Ie||Lt.toneMapping!==ye||Lt.morphTargetsCount!==ze||!!Lt.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(re=!0):(re=!0,Lt.__version=ot.version);let on=Lt.currentProgram;re===!0&&(on=rr(ot,j,lt),q&&ot.isNodeMaterial&&q.onUpdateProgram(ot,on,Lt));let An=!1,Wn=!1,Ni=!1,pe=on.getUniforms(),Ce=Lt.uniforms;if(b.useProgram(on.program)&&(An=!0,Wn=!0,Ni=!0),ot.id!==A&&(A=ot.id,Wn=!0),Lt.needsLights){let _e=Hh(M.state.lightProbeGridArray,lt);Lt.lightProbeGrid!==_e&&(Lt.lightProbeGrid=_e,Wn=!0)}if(An||N!==D){b.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),pe.setValue(K,"projectionMatrix",D.projectionMatrix),pe.setValue(K,"viewMatrix",D.matrixWorldInverse);let qn=pe.map.cameraPosition;qn!==void 0&&qn.setValue(K,Ot.setFromMatrixPosition(D.matrixWorld)),W.logarithmicDepthBuffer&&pe.setValue(K,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&pe.setValue(K,"isOrthographic",D.isOrthographicCamera===!0),N!==D&&(N=D,Wn=!0,Ni=!0)}if(Lt.needsLights&&(Xe.state.sunShadowMap.length>0&&pe.setValue(K,"sunShadowMap",Xe.state.sunShadowMap,tt),Xe.state.directionalShadowMap.length>0&&pe.setValue(K,"directionalShadowMap",Xe.state.directionalShadowMap,tt),Xe.state.spotShadowMap.length>0&&pe.setValue(K,"spotShadowMap",Xe.state.spotShadowMap,tt),Xe.state.pointShadowMap.length>0&&pe.setValue(K,"pointShadowMap",Xe.state.pointShadowMap,tt)),lt.isSkinnedMesh){pe.setOptional(K,lt,"bindMatrix"),pe.setOptional(K,lt,"bindMatrixInverse");let _e=lt.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),pe.setValue(K,"boneTexture",_e.boneTexture,tt))}lt.isBatchedMesh&&(pe.setOptional(K,lt,"batchingTexture"),pe.setValue(K,"batchingTexture",lt._matricesTexture,tt),pe.setOptional(K,lt,"batchingIdTexture"),pe.setValue(K,"batchingIdTexture",lt._indirectTexture,tt),pe.setOptional(K,lt,"batchingColorTexture"),lt._colorsTexture!==null&&pe.setValue(K,"batchingColorTexture",lt._colorsTexture,tt));let Xn=ut.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&et.update(lt,ut,on),(Wn||Lt.receiveShadow!==lt.receiveShadow)&&(Lt.receiveShadow=lt.receiveShadow,pe.setValue(K,"receiveShadow",lt.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&j.environment!==null&&(Ce.envMapIntensity.value=j.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=B0()),Wn){if(pe.setValue(K,"toneMappingExposure",U.toneMappingExposure),Lt.needsLights&&Xh(Ce,Ni),It&&ot.fog===!0&&Mt.refreshFogUniforms(Ce,It),Mt.refreshMaterialUniforms(Ce,ot,H,k,M.state.transmissionRenderTarget[D.id]),Lt.needsLights&&Lt.lightProbeGrid){let _e=Lt.lightProbeGrid;Ce.probesSH.value=_e.texture,Ce.probesMin.value.copy(_e.boundingBox.min),Ce.probesMax.value.copy(_e.boundingBox.max),Ce.probesResolution.value.copy(_e.resolution)}hs.upload(K,Ll(Lt),Ce,tt)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(hs.upload(K,Ll(Lt),Ce,tt),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&pe.setValue(K,"center",lt.center),pe.setValue(K,"modelViewMatrix",lt.modelViewMatrix),pe.setValue(K,"normalMatrix",lt.normalMatrix),pe.setValue(K,"modelMatrix",lt.matrixWorld),ot.uniformsGroups!==void 0){let _e=ot.uniformsGroups;for(let qn=0,Fi=_e.length;qn<Fi;qn++){let Nl=_e[qn];bt.update(Nl,on),bt.bind(Nl,on)}}return on}function Xh(D,j){D.ambientLightColor.needsUpdate=j,D.lightProbe.needsUpdate=j,D.sunLights.needsUpdate=j,D.sunLightShadows.needsUpdate=j,D.directionalLights.needsUpdate=j,D.directionalLightShadows.needsUpdate=j,D.pointLights.needsUpdate=j,D.pointLightShadows.needsUpdate=j,D.spotLights.needsUpdate=j,D.spotLightShadows.needsUpdate=j,D.rectAreaLights.needsUpdate=j,D.hemisphereLights.needsUpdate=j}function qh(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,j,ut){let ot=J.get(D);ot.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),J.get(D.texture).__webglTexture=j,J.get(D.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ut,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,j){let ut=J.get(D);ut.__webglFramebuffer=j,ut.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(D,j=0,ut=0){E=D,v=j,_=ut;let ot=null,lt=!1,It=!1;if(D){let Rt=J.get(D);if(Rt.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(K.FRAMEBUFFER,Rt.__webglFramebuffer),F.copy(D.viewport),C.copy(D.scissor),z=D.scissorTest,b.viewport(F),b.scissor(C),b.setScissorTest(z),A=-1;return}else if(Rt.__webglFramebuffer===void 0)tt.setupRenderTarget(D);else if(Rt.__hasExternalTextures)tt.rebindTextures(D,J.get(D.texture).__webglTexture,J.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Kt=D.depthTexture;if(Rt.__boundDepthTexture!==Kt){if(Kt!==null&&J.has(Kt)&&(D.width!==Kt.image.width||D.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(D)}}let Ut=D.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(It=!0);let zt=J.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(zt[j])?ot=zt[j][ut]:ot=zt[j],lt=!0):D.samples>0&&tt.useMultisampledRTT(D)===!1?ot=J.get(D).__webglMultisampledFramebuffer:Array.isArray(zt)?ot=zt[ut]:ot=zt,F.copy(D.viewport),C.copy(D.scissor),z=D.scissorTest}else F.copy(Y).multiplyScalar(H).floor(),C.copy(it).multiplyScalar(H).floor(),z=ft;if(ut!==0&&(ot=T),b.bindFramebuffer(K.FRAMEBUFFER,ot)&&b.drawBuffers(D,ot),b.viewport(F),b.scissor(C),b.setScissorTest(z),lt){let Rt=J.get(D.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+j,Rt.__webglTexture,ut)}else if(It){let Rt=j;for(let Ut=0;Ut<D.textures.length;Ut++){let zt=J.get(D.textures[Ut]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ut,zt.__webglTexture,ut,Rt)}}else if(D!==null&&ut!==0){let Rt=J.get(D.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Rt.__webglTexture,ut)}A=-1};function Ul(D){let j=J.get(D);return(j.__readFormat!==D.format||j.__readType!==D.type)&&(j.__readFormat=D.format,j.__readType=D.type,j.__formatReadable=W.textureFormatReadable(D.format),j.__typeReadable=W.textureTypeReadable(D.type)),j}this.readRenderTargetPixels=function(D,j,ut,ot,lt,It,Dt,Rt=0){if(!(D&&D.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=J.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut){b.bindFramebuffer(K.FRAMEBUFFER,Ut);try{let zt=D.textures[Rt],Kt=zt.format,ee=zt.type;D.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Rt);let Nt=Ul(zt);if(Nt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=D.width-ot&&ut>=0&&ut<=D.height-lt&&K.readPixels(j,ut,ot,lt,At.convert(Kt),At.convert(ee),It)}finally{let zt=E!==null?J.get(E).__webglFramebuffer:null;b.bindFramebuffer(K.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(D,j,ut,ot,lt,It,Dt,Rt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=J.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut)if(j>=0&&j<=D.width-ot&&ut>=0&&ut<=D.height-lt){b.bindFramebuffer(K.FRAMEBUFFER,Ut);let zt=D.textures[Rt],Kt=zt.format,ee=zt.type;D.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Rt);let Nt=Ul(zt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ce),K.bufferData(K.PIXEL_PACK_BUFFER,It.byteLength,K.STREAM_READ),K.readPixels(j,ut,ot,lt,At.convert(Kt),At.convert(ee),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let Ie=E!==null?J.get(E).__webglFramebuffer:null;b.bindFramebuffer(K.FRAMEBUFFER,Ie);let ye=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Oc(K,ye,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ce),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,It),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(ce),K.deleteSync(ye),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,j=null,ut=0){let ot=Math.pow(2,-ut),lt=Math.floor(D.image.width*ot),It=Math.floor(D.image.height*ot),Dt=j!==null?j.x:0,Rt=j!==null?j.y:0;tt.setTexture2D(D,0),K.copyTexSubImage2D(K.TEXTURE_2D,ut,0,0,Dt,Rt,lt,It),b.unbindTexture()},this.copyTextureToTexture=function(D,j,ut=null,ot=null,lt=0,It=0){let Dt,Rt,Ut,zt,Kt,ee,Nt,ce,Ie,ye=D.isCompressedTexture?D.mipmaps[It]:D.image;if(ut!==null)Dt=ut.max.x-ut.min.x,Rt=ut.max.y-ut.min.y,Ut=ut.isBox3?ut.max.z-ut.min.z:1,zt=ut.min.x,Kt=ut.min.y,ee=ut.isBox3?ut.min.z:0;else{let Ce=Math.pow(2,-lt);Dt=Math.floor(ye.width*Ce),Rt=Math.floor(ye.height*Ce),D.isDataArrayTexture?Ut=ye.depth:D.isData3DTexture?Ut=Math.floor(ye.depth*Ce):Ut=1,zt=0,Kt=0,ee=0}ot!==null?(Nt=ot.x,ce=ot.y,Ie=ot.z):(Nt=0,ce=0,Ie=0);let xe=At.convert(j.format),ze=At.convert(j.type),Lt;j.isData3DTexture?(tt.setTexture3D(j,0),Lt=K.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(tt.setTexture2DArray(j,0),Lt=K.TEXTURE_2D_ARRAY):(tt.setTexture2D(j,0),Lt=K.TEXTURE_2D),b.activeTexture(K.TEXTURE0),b.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,j.flipY),b.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),b.pixelStorei(K.UNPACK_ALIGNMENT,j.unpackAlignment);let Xe=b.getParameter(K.UNPACK_ROW_LENGTH),re=b.getParameter(K.UNPACK_IMAGE_HEIGHT),on=b.getParameter(K.UNPACK_SKIP_PIXELS),An=b.getParameter(K.UNPACK_SKIP_ROWS),Wn=b.getParameter(K.UNPACK_SKIP_IMAGES);b.pixelStorei(K.UNPACK_ROW_LENGTH,ye.width),b.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ye.height),b.pixelStorei(K.UNPACK_SKIP_PIXELS,zt),b.pixelStorei(K.UNPACK_SKIP_ROWS,Kt),b.pixelStorei(K.UNPACK_SKIP_IMAGES,ee);let Ni=D.isDataArrayTexture||D.isData3DTexture,pe=j.isDataArrayTexture||j.isData3DTexture;if(D.isDepthTexture){let Ce=J.get(D),Xn=J.get(j),_e=J.get(Ce.__renderTarget),qn=J.get(Xn.__renderTarget);b.bindFramebuffer(K.READ_FRAMEBUFFER,_e.__webglFramebuffer),b.bindFramebuffer(K.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Fi=0;Fi<Ut;Fi++)Ni&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,J.get(D).__webglTexture,lt,ee+Fi),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,J.get(j).__webglTexture,It,Ie+Fi)),K.blitFramebuffer(zt,Kt,Dt,Rt,Nt,ce,Dt,Rt,K.DEPTH_BUFFER_BIT,K.NEAREST);b.bindFramebuffer(K.READ_FRAMEBUFFER,null),b.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(lt!==0||D.isRenderTargetTexture||J.has(D)){let Ce=J.get(D),Xn=J.get(j);b.bindFramebuffer(K.READ_FRAMEBUFFER,P),b.bindFramebuffer(K.DRAW_FRAMEBUFFER,x);for(let _e=0;_e<Ut;_e++)Ni?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ce.__webglTexture,lt,ee+_e):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ce.__webglTexture,lt),pe?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Xn.__webglTexture,It,Ie+_e):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Xn.__webglTexture,It),lt!==0?K.blitFramebuffer(zt,Kt,Dt,Rt,Nt,ce,Dt,Rt,K.COLOR_BUFFER_BIT,K.NEAREST):pe?K.copyTexSubImage3D(Lt,It,Nt,ce,Ie+_e,zt,Kt,Dt,Rt):K.copyTexSubImage2D(Lt,It,Nt,ce,zt,Kt,Dt,Rt);b.bindFramebuffer(K.READ_FRAMEBUFFER,null),b.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else pe?D.isDataTexture||D.isData3DTexture?K.texSubImage3D(Lt,It,Nt,ce,Ie,Dt,Rt,Ut,xe,ze,ye.data):j.isCompressedArrayTexture?K.compressedTexSubImage3D(Lt,It,Nt,ce,Ie,Dt,Rt,Ut,xe,ye.data):K.texSubImage3D(Lt,It,Nt,ce,Ie,Dt,Rt,Ut,xe,ze,ye):D.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,It,Nt,ce,Dt,Rt,xe,ze,ye.data):D.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,It,Nt,ce,ye.width,ye.height,xe,ye.data):K.texSubImage2D(K.TEXTURE_2D,It,Nt,ce,Dt,Rt,xe,ze,ye);b.pixelStorei(K.UNPACK_ROW_LENGTH,Xe),b.pixelStorei(K.UNPACK_IMAGE_HEIGHT,re),b.pixelStorei(K.UNPACK_SKIP_PIXELS,on),b.pixelStorei(K.UNPACK_SKIP_ROWS,An),b.pixelStorei(K.UNPACK_SKIP_IMAGES,Wn),It===0&&j.generateMipmaps&&K.generateMipmap(Lt),b.unbindTexture()},this.initRenderTarget=function(D){J.get(D).__webglFramebuffer===void 0&&tt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?tt.setTextureCube(D,0):D.isData3DTexture?tt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?tt.setTexture2DArray(D,0):tt.setTexture2D(D,0),b.unbindTexture()},this.resetState=function(){v=0,_=0,E=null,b.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Ae=`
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
`,je=`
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
vec3 lamps(vec3 wp){if(uNight<=0.)return vec3(0.);vec2 u=cuv(wp.xz);if(!inC(u))return vec3(0.);float l=texture(uLamp,u).r;return vec3(1.,.60,.27)*l*l*2.6*uNight*exp(-max(wp.y-4.5,0.)*.35);}
vec3 agx(vec3 v){const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
  const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);
  v=A*max(v,1e-6);v=clamp((log2(v)+12.47393)/16.5,0.,1.);vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
  v=pow(max(v,0.),vec3(1.16));float l=dot(v,vec3(.2126,.7152,.0722));v=l+(v-l)*1.26;return clamp(B*v,0.,1.);}
layout(location=0) out vec4 oC;
void fin(vec3 c,vec3 wp,float a){c=agx(haze(c,wp)*uExp);oC=vec4(c+(h12(gl_FragCoord.xy)-.5)/255.,a);}
`;function Mh(i){let{D:t,U:e,tex:n}=i,s=new be;s.setAttribute("position",new Se(t.gp,3)),s.setAttribute("nn",new Se(t.gn,4,!0)),s.setAttribute("lv",new Se(t.gl,1)),s.setIndex(new Se(t.gi,1));let r=Ae+"in vec4 nn;in float lv;out vec3 vW,vN;out float vL;void main(){vW=position;vN=nn.xyz;vL=lv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",a=Ae+je+`
uniform sampler2D tCore,tMask,tRing,tFar,tLit,tGrs,tRok,tSnd;in vec3 vW,vN;in float vL;
vec4 vor(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;vec2 id=vec2(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=h22(n+g)*.8+.1;float d=length(g+o-f);if(d<a){b=a;a=d;id=n+g;}else if(d<b)b=d;}return vec4(a,b,h12(id),h12(id+9.));}
vec3 two(sampler2D t,vec2 p,float s){vec3 a=texture(t,p*s).rgb,b=texture(t,mat2(.8,.6,-.6,.8)*p*s*.37+.3).rgb;return mix(a,b,.42);}
void main(){
  vec2 u=cuv(vW.xz);vec3 n=normalize(vN);float cz=length(vW-uCam);vec3 alb;float depth=vL-vW.y;
  vec2 q=vW.xz;if(uWet<.5&&depth>.0){vec2 w=(texture(uRip,q*.11+uTime*.018).rg-.5)+(texture(uRip,q*.27-uTime*.03).rg-.5);q+=w*min(depth,2.)*.42*smoothstep(70.,8.,cz);u=cuv(q);} // the ripples bend what lies under them
  vec2 e=abs(vW.xz)-vec2(556.,636.);float core=smoothstep(3.,-14.,max(e.x,e.y));float sky=1.;vec3 M=vec3(0.,0.,0.);
  vec3 far=vec3(0.);if(core<1.){float r=smoothstep(1615.,1560.,max(abs(vW.x),abs(vW.z)));vec3 a=lin(texture(tFar,vW.xz/7200.+.5).rgb);if(r>0.)a=mix(a,lin(texture(tRing,vW.xz/3240.+.5).rgb),r);float t=fbm(vW.xz*.12);far=a*(.72+.56*t);}
  if(core>0.){alb=lin(texture(tCore,u).rgb);M=texture(tMask,u).rgb;alb=mix(alb,alb*vec3(.88,1.26,.52)+vec3(.006,.016,.0),M.b*.75*smoothstep(.02,-.10,(M.r*255.-128.)/50.));sky=texture(uCanopy,cuv(vW.xz)).g;}
  float near=smoothstep(95.,18.,cz);float st=(M.r*255.-128.)/50.,di=(M.g*255.-128.)/50.;float jag=(vn(q*3.1)-.5)*.16;st=smoothstep(-.05,.06,st+jag*.6);di=smoothstep(-.35,.35,di+jag*2.2+(vn(q*.9)-.5)*.5);float lw=M.b*(1.-st)*(1.-di);float bump=0.;
  if(near>0.&&core>0.){vec3 d=vec3(1.);float hill=0.;
    if(depth>-.05){float pt=smoothstep(.50,.72,fbm(q*.23+4.));d=two(tSnd,q,.35)*1.75*(.86+.28*vn(q*1.7));vec4 v=vor(q*2.3+vn(q*2.)*.5),w=vor(q*6.1+3.);vec3 stn=two(tRok,q,.6)*2.*(.62+.55*v.z)*mix(.55,1.,smoothstep(.0,.30,v.y-v.x));stn=mix(stn,two(tRok,q,1.1)*2.1*(.6+.6*w.z)*mix(.6,1.,smoothstep(0.,.3,w.y-w.x)),step(.55,v.w));d=mix(d,stn,pt*.9);}
    else{
      if(st<1.){vec3 lt=two(tLit,q,.42)*2.35,gr=two(tGrs,q,.55)*2.2,sd=two(tSnd,q,.5)*vec3(1.55,1.62,1.75)*1.05;float gt=fbm(q*2.3);d=mix(lt,gr*(.72+.55*gt),lw);d=mix(d,mix(sd,two(tRok,q,.8)*2.,.35)*(.86+.3*vn(q*9.)),di);}
      if(st>0.){vec4 v=vor(q*vec2(1.35,1.35)+vn(q*.8)*.5);float j=smoothstep(.015,.085,v.y-v.x);vec3 s=(two(tRok,q,.7)*1.35+.42)*vec3(1.05,.97,.85)*(.76+.42*v.z)*mix(vec3(1.05,1.,.93),vec3(.95,1.,1.04),v.w);s=mix(vec3(.34,.40,.24),s,j);d=mix(d,s,st);bump=(j-1.)*.35;}
    }
    alb*=mix(vec3(1.),d,near*.92);
  }else if(core>0.)alb*=.93+.14*vn(q*.7);
  alb=mix(far,alb,core);
  if(near>0.){vec2 g=vec2(dFdx(bump),dFdy(bump));n=normalize(n-(dFdx(vW)*g.x+dFdy(vW)*g.y)/max(dot(dFdx(vW),dFdx(vW)),1e-5)*.02*near);}
  float s=shadow(vW,n,1.6);float w=sunIn(vW,vL);if(depth>0.)alb*=mix(1.,.78,sat(depth*3.));else if(depth>-.5&&vL>-50.)alb*=mix(.62,1.,sat(-depth*2.6-.1)); // wet edge
  vec3 L=uSunC*.3183*s*max(dot(n,uSun),0.)*w;float ao=mix(.30,1.,sky);L+=mix(uDn,uUp,.5+.5*n.y)*ao*(depth>0.?exp(-depth*.10):1.)*.95;
  vec3 c=alb*(L+lamps(vW));if(vL>-50.)c=through(c,vW,vL);fin(c,vW,1.);}`,o=new fe({glslVersion:Le,vertexShader:r,fragmentShader:a,uniforms:Object.assign({tCore:{value:n.ground},tMask:{value:n.mask},tRing:{value:n.ring},tFar:{value:n.far},tLit:{value:n.litter},tGrs:{value:n.cover},tRok:{value:n.rock},tSnd:{value:n.sand}},e)}),l=new Mn;for(let f of i.J.ch){let h=new be;for(let y in s.attributes)h.setAttribute(y,s.attributes[y]);h.setIndex(s.index),h.setDrawRange(f[0],f[1]),h.boundingSphere=new In(new rt(f[2],f[3],f[4]),f[5]+1);let d=new de(h,o);d.matrixAutoUpdate=!1,d.renderOrder=2,l.add(d)}i.scene.add(l);let c=i.depthMat("in vec3 dummy;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}".replace("in vec3 dummy;","")),u=new de(s,c);return u.frustumCulled=!1,i.shadowFar.add(u),{group:l,mat:o}}function bh(){let t=new Uint8Array(262144),e=[],n=7,s=()=>(n=n*16807%2147483647)/2147483647;for(let u=0;u<46;u++){let f=s()*6.283,h=2+Math.pow(s(),1.6)*20,d=Math.round(Math.cos(f)*h),y=Math.round(Math.sin(f)*h),R=Math.hypot(d,y)||1;e.push([d,y,s()*6.283,1/Math.pow(R,.72)])}let r=new Float32Array(256*256),a=new Float32Array(256*256),o=new Float32Array(256*256),l=0;for(let u=0;u<256;u++)for(let f=0;f<256;f++){let h=0,d=0,y=0;for(let g of e){let p=(g[0]*f+g[1]*u)/256*6.2831853+g[2],B=Math.cos(p)*g[3];h+=B*g[0],d+=B*g[1],y+=Math.sin(p)*g[3]}let R=u*256+f;r[R]=h,a[R]=d,o[R]=y,l=Math.max(l,Math.abs(h),Math.abs(d))}for(let u=0;u<256*256;u++)t[u*4]=128+r[u]/l*127,t[u*4+1]=128+a[u]/l*127,t[u*4+2]=128+o[u]*18,t[u*4+3]=255;let c=new fn(t,256,256);return c.wrapS=c.wrapT=ti,c.minFilter=pn,c.magFilter=ge,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}function Sh(i){let{D:t,U:e}=i,n=Ae+"in vec3 fl;uniform float uCalm;out vec3 vW;out vec3 vF;void main(){vW=position;vF=fl;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",s=Ae+je+`in vec3 vW;in vec3 vF;uniform float uCalm;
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
  vec3 o=agx(haze(sum/max(al,.02),vW)*uExp);float lum=dot(sum,vec3(.33));oC=vec4(o*al+max(vec3(0.),agx(sun*uExp)*(1.-al))*sat(lum*2.),al);}`,r=(o,l)=>new fe({glslVersion:Le,vertexShader:n,fragmentShader:s,defines:{STEPS:i.phone?9:16,GROW:i.phone?".62":".34"},side:Ee,transparent:!0,depthWrite:!1,blending:sa,blendSrc:ra,blendDst:Vs,blendEquation:Gn,uniforms:Object.assign({uCalm:{value:o}},e)}),a=new Mn;for(let o of i.J.w){let l=t["w_"+o+"_v"],c=new ii(l,6),u=new be;u.setAttribute("position",new Ye(c,3,0)),u.setAttribute("fl",new Ye(c,3,3)),u.setIndex(new Se(t["w_"+o+"_i"],1)),u.computeBoundingSphere();let f=new de(u,r(o==="river"?1:.34));f.renderOrder=20,f.name="water",a.add(f)}return i.poolMat=r(.42),i.scene.add(a),a}var tr=["pale0","pale1","slim0","wide0","wood0","wood1","big0","big1","big2","shrub0","shrub1","bare0","banana0","cacao0","royal0","royal1"],z0=i=>/big/.test(i)?[42,170,520,1300]:/royal/.test(i)?[60,240,800]:/shrub/.test(i)?[18,62,190,520]:/bare/.test(i)?[36,150,420,1e3]:/banana|cacao/.test(i)?[30,110,300,800]:[34,140,430,1050],ds=(i,t,e)=>Math.min(Math.max(i,t),e),bl=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,wh=Ae+`in vec4 p,o,na,t;in vec2 tuv;in uint iI;uniform highp sampler2D tTree;uniform vec4 uD;uniform float uKind,uS;out vec3 vW,vN;out vec4 vT;out vec2 vU;flat out int vL;flat out vec3 vC;flat out vec2 vF;flat out float vK;out float vY;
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
 vK=0.;if(uClr.w>0.&&h>2.){vec3 a=normalize(uCam-uClr.xyz),b=iA.xyz+vec3(0.,h*.62,0.)-uClr.xyz;float e=length(b-a*max(dot(b,a),0.))-r*.75;vK=smoothstep(uClr.w,uClr.w*.62,e);if(vK>=1.)gl_Position=vec4(2.,2.,2.,1.);}}`,Th=`uniform sampler2D tLeaf;vec4 leaf(int l,vec2 u){return textureGrad(tLeaf,(clamp(u,.004,.996)+vec2(float(l&1),float(l>>1)))*.5,dFdx(u)*.5,dFdy(u)*.5);}
float frond(vec2 u){float n=u.y*46.,f=abs(fract(n+u.x*.9)-.5)*2.,w=fwidth(n);float a=smoothstep(.10,.32,1.-f-u.x*.42);return mix(a,.62-.3*u.x,smoothstep(.5,1.4,w));}`,k0="if(vK>0.&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy)+7.,vec2(.06711056,.00583715))))<vK)discard;if(vF.x!=0.){float d=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))),f=abs(vF.x)/17.;if(vF.x>0.?d<f*2.-1.:d>=f*2.)discard;}",V0=Ae+je+Th+`uniform sampler2D tBark;in vec3 vW,vN;in vec4 vT;in vec2 vU;flat in int vL;flat in vec3 vC;flat in vec2 vF;flat in float vK;in float vY;
void main(){${k0}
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
 }else if(vL==8){float k=vn(vW.xz*2.3+vW.y*1.7)*.6+vn(vW.zy*5.1+vW.x*3.)*.4;alb=vC*vT.rgb*(.38+.78*k);float nk=smoothstep(80.,40.,cz);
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
  vec2 q=vec2(vU.x*(vL==5?2.:3.)+vF.y*7.,vU.y*(vL==5?9.:7.)+vF.y*3.);vec3 t=texture(tBark,q).rgb;if(vL==5){float rg=vU.y*92.;alb=mix(vec3(.30,.285,.255),vec3(.46,.44,.40),t.r)*(.9+.16*sin(rg)*smoothstep(1.4,.4,fwidth(rg)));alb=mix(alb,vec3(.16,.155,.10),smoothstep(1.6,.1,vY)*.5);}else alb=mix(vec3(.13,.112,.09),vec3(.27,.235,.19),t.g*t.g*1.3)*vT.rgb;
  float s=shadow(vW+uSun*.10,n,1.5);ao*=mix(.45,1.,smoothstep(-.05,.7,vY));c=alb*S*s*max(dot(n,uSun),0.)+alb*(mix(uDn*1.2,uUp,.5+.5*n.y)*ao*.85+vec3(.70,.95,.45)*dot(uSunC,vec3(.3,.6,.1))*.006+lamps(vW)*1.2);}
 if(uWet>.5||vW.y<uCamL)c=through(c,vW,max(uCamL,vW.y));fin(c,vW,a);}`,G0=Ae+Th+"in vec2 vU;flat in int vL;layout(location=0) out vec4 oC;void main(){if(vL<4&&leaf(vL,vec2(vU.x,1.-vU.y)).a<.42)discard;if(vL==11&&frond(vU)<.4)discard;oC=vec4(1.);}";function Ah(i){let{U:t,tex:e,scene:n}=i,s=i.PJ.m,r=i.PB,a=i.PJ.S,o=i.trees,l=o.n,c=new Float32Array(l*8),u=o.k,f=new Float32Array(l),h=(C,z,X)=>{let Z=$=>Math.round(Math.sqrt(ds($,0,1))*255);return Z(C)+Z(z)*256+Z(X)*65536};for(let C=0;C<l;C++){let z=o.x[C],X=o.z[C],Z=o.h[C],$=o.r[C],k=u[C],H=Math.abs(Math.sin(z*12.9898+X*78.233)*43758.5453)%1,nt=Vt=>H*Vt%1,Q=bl(o.c[C*3]/255),Y=bl(o.c[C*3+1]/255),it=bl(o.c[C*3+2]/255),ft=.3*Q+.6*Y+.1*it,dt=i.isHill(z,X),pt=ds(Q/Math.max(Y,.004)*(.84+.34*nt(173)),.6,dt?1.18:.94),yt=ds(it/Math.max(Y,.004)*.6,.28,.5),vt=(dt?.08:.105)*ds(Math.pow(ft/.045,.5),.6,1.7)*Math.min(1.4,Math.exp(.95*(nt(311)-.55)+.4*(nt(911)-.5)));k>=6&&k<=8&&(vt*=.86);let Ot=vt*pt,Gt=vt*yt,Jt=nt(733);!dt&&k<9&&(Jt<.05?(Ot=vt*.98,vt*=1.2,Gt=vt*.33):Jt<.17?(Ot=vt*.78,Gt=vt*.42,vt*=.86):Jt<.32&&(Ot*=.68,vt*=.7,Gt*=.68)),c.set([z,i.hAt(z,X)-.06,X,H*6.283,$,Z,h(Ot,vt,Gt),H*.996+.001],C*8),f[C]=Math.max($*1.2,Z*.62)}i.treeA=c,i.treeR=f;let d=Math.ceil(l*2/256),y=new Float32Array(256*d*4);y.set(c);let R=new fn(y,256,d,Ke,sn);R.needsUpdate=!0;let g=[];for(let C=0;C<l;){let z=o.cell(C),X=C,Z=1e9,$=-1e9,k=1e9,H=-1e9,nt=1e9,Q=-1e9;for(;X<l&&o.cell(X)===z;X++){let Y=X*8,it=f[X];Z=Math.min(Z,c[Y]-it),$=Math.max($,c[Y]+it),k=Math.min(k,c[Y+1]),H=Math.max(H,c[Y+1]+c[Y+5]),nt=Math.min(nt,c[Y+2]-it),Q=Math.max(Q,c[Y+2]+it)}g.push({a:C,b:X,x:(Z+$)/2,y:(k+H)/2,z:(nt+Q)/2,r:Math.hypot($-Z,H-k,Q-nt)/2,d:0}),C=X}let p=tr.map(C=>{let z=0;for(;s[C+"_"+z];)z++;return z}),B=C=>{let z=C.v,X={},Z=r.slice(z[0],z[0]+z[1]*28),$=(nt,Q,Y,it)=>{let ft=new nt(Z),dt=new nt(z[1]*Y),pt=28/nt.BYTES_PER_ELEMENT;for(let yt=0;yt<z[1];yt++)for(let vt=0;vt<Y;vt++)dt[yt*Y+vt]=ft[yt*pt+Q+vt];return new Se(dt,Y,it)};X.p=$(Int16Array,0,4,!1),X.o=$(Int16Array,4,4,!0),X.na=$(Int8Array,16,4,!0),X.tuv=$(Uint16Array,10,2,!0),X.t=$(Uint8Array,24,4,!1);let k=C.i,H=r.slice(k[0],k[0]+k[1]*k[2]);return{a:X,i:new Se(k[2]===2?new Uint16Array(H):new Uint32Array(H),1)}},V=tr.map((C,z)=>Array.from({length:p[z]},(X,Z)=>B(s[C+"_"+Z]))),S=new Int32Array(16);for(let C=0;C<l;C++)S[u[C]]++;let O=[2*l+64,l+64,l+64].map((C,z)=>new zs(new Uint32Array(C),1,1).setUsage(z===2?$s:nl)),M=C=>tr.map((z,X)=>{let Z=s[z+"_0"],$=Object.assign({tTree:{value:R},tLeaf:{value:e.leaf},tBark:{value:e.bark},uS:{value:a},uKind:{value:X>=14?2:0},uD:{value:new oe(Z.R,Z.H,/pale/.test(z)?.1:0,Z.yb||0)}},t),k=C?i.depthMat(wh,G0,$):new fe({glslVersion:Le,vertexShader:wh,fragmentShader:V0,side:Ee,alphaToCoverage:!0,uniforms:$});return V[X].map((H,nt)=>{let Q=Math.max(1,Math.min(S[X]+1,C?1e9:[1400,6e3,1e9,1e9,1e9][nt])),Y=new Uint32Array(Q),it=new li;for(let dt in H.a)it.setAttribute(dt,H.a[dt]);it.setIndex(H.i),it.setAttribute("iI",new Ye(O[C],1,0)),it.instanceCount=0,it.boundingSphere=new In(new rt,1e5);let ft=new de(it,k);return ft.frustumCulled=!1,ft.matrixAutoUpdate=!1,ft.renderOrder=1+nt*.01,(C===1?i.shadowNear:C===2?i.shadowFar:n).add(ft),{b:Y,x:ft,n:0,cap:Q}})}),I=M(0),m=M(1),w=M(2),U=tr.map(z0),G=C=>{for(let z of C)for(let X of z)X.n=0},q=(C,z,X,Z,$)=>{let k=C[z],H=k[X=Math.min(X,k.length-1)];for(;H.n>=H.cap&&X<k.length-1;)H=k[++X];H.n>=H.cap||(H.b[H.n++]=Z|$+64<<15)},T=(C,z)=>{let X=0;for(let Z of C)for(let $ of Z)$.x.geometry.instanceCount=$.n,$.x.visible=$.n>0,$.n&&(z.array.set($.b.subarray(0,$.n),X),$.x.geometry.setAttribute("iI",new Ye(z,1,X)),X+=$.n);z.clearUpdateRanges(),z.addUpdateRange(0,X),z.needsUpdate=!0};G(w);for(let C=0;C<l;C++)u[C]===9||u[C]===10||i.isHill(c[C*8],c[C*8+2])&&c[C*8+5]<2.6||q(w,u[C],3,C,0);T(w,O[2]);let P=new rt(1e9,0,0),x=new un,v=new Ai,_=new ue,E=0,A=0,N=!0,F=C=>c[C*8+5]<1.7;return{show(C){N=C,P.x=1e9;for(let z of w)for(let X of z)X.x.visible=C&&X.n>0},stats:()=>I.map((C,z)=>tr[z]+":"+C.map(X=>X.n).join("/")).join(" "),update(C,z){let X=C.position,Z=ds((X.y-i.hAt(X.x,X.z))*.025,.4,4);if(!z&&X.distanceTo(P)<Z&&Math.abs(C.quaternion.dot(x))>.9994&&C.fov===E&&C.aspect===A)return!1;P.copy(X),x.copy(C.quaternion),E=C.fov,A=C.aspect,_.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),v.setFromProjectionMatrix(_);let $=v.planes.slice(0,4).map(H=>[H.normal.x,H.normal.y,H.normal.z,H.constant]),k=Math.tan(C.fov*Math.PI/360)/Math.tan(27*Math.PI/180)/i.quality;G(I);for(let H of g)H.d=(H.x-X.x)**2+(H.y-X.y)**2+(H.z-X.z)**2;g.sort((H,nt)=>H.d-nt.d);for(let H of g){let nt=1;for(let Q of $){let Y=Q[0]*H.x+Q[1]*H.y+Q[2]*H.z+Q[3],it=H.r+Z+Math.sqrt(H.d)*.075;if(Y<-it){nt=-1;break}Y<it&&(nt=0)}if(!(nt<0))for(let Q=H.a;Q<H.b;Q++){let Y=Q*8,it=c[Y],ft=c[Y+5],dt=c[Y+1]+ft*.5,pt=c[Y+2];if(!nt){let Ht=!0,K=-f[Q]-Z-Math.sqrt((it-X.x)**2+(dt-X.y)**2+(pt-X.z)**2)*.075;for(let se of $)if(se[0]*it+se[1]*dt+se[2]*pt+se[3]<K){Ht=!1;break}if(!Ht)continue}if(!N&&!F(Q)&&!i.isHill(it,pt))continue;let yt=u[Q],vt=U[yt],Ot=Math.sqrt((it-X.x)**2+(dt-X.y)**2+(pt-X.z)**2)*k*(.9+.2*c[Y+7]);if(Ot>2600)continue;let Gt=0,Jt=Math.min(vt.length,p[yt]-1);for(;Gt<Jt&&Ot>vt[Gt]*(Gt<2?1.04:1.012);)Gt++;let Vt=Gt<2?.04:.012;if(Gt<Jt&&Ot>vt[Gt]*(1-Vt)){let Ht=ds(Math.round((Ot/vt[Gt]-1+Vt)/(2*Vt)*17),1,16);q(I,yt,Gt,Q,Ht),q(I,yt,Gt+1,Q,-Ht)}else q(I,yt,Gt,Q,0)}}return T(I,O[0]),!0},shadow(C,z,X,Z){G(m);let $=Z<40?1:Z<110?2:3;for(let k of g){let H=k.x-C.x,nt=k.y-C.y,Q=k.z-C.z;if(!(Math.abs(H*z.x+nt*z.y+Q*z.z)>Z+k.r||Math.abs(H*X.x+nt*X.y+Q*X.z)>Z+k.r))for(let Y=k.a;Y<k.b;Y++){let it=Y*8,ft=c[it]-C.x,dt=c[it+1]+c[it+5]*.5-C.y,pt=c[it+2]-C.z,yt=Z+f[Y];if(!N&&!F(Y))continue;let vt=i.U.uClr.value;vt.w>0&&c[it+5]>2&&Math.hypot(c[it]-vt.x,c[it+2]-vt.z)<vt.w+f[Y]*.7||Math.abs(ft*z.x+dt*z.y+pt*z.z)>yt||Math.abs(ft*X.x+dt*X.y+pt*X.z)>yt||q(m,u[Y],$,Y,0)}}T(m,O[1])}}}var ct={plaster:0,tile:1,thatch:2,wood:3,stone:4,canvas:5,metal:6,bamboo:7,pool:8,dark:9,lamp:10,flat:11,rope:12,glass:13},Qa=class{constructor(){this.v=[],this.i=[],this.n=0,this.o=[0,0,0],this.c=1,this.s=0}at(t,e,n,s=0){let r=s*Math.PI/180;return this.o=[t,e,n],this.c=Math.cos(r),this.s=Math.sin(r),this}p(t,e,n){return[this.o[0]+t*this.c-n*this.s,this.o[1]+e,this.o[2]+t*this.s+n*this.c]}poly(t,e,n,s,r){let a=t.map(S=>this.p(S[0],S[1],S[2])),o=a[0],l=a[1],c=a[2],u=(l[1]-o[1])*(c[2]-o[2])-(l[2]-o[2])*(c[1]-o[1]),f=(l[2]-o[2])*(c[0]-o[0])-(l[0]-o[0])*(c[2]-o[2]),h=(l[0]-o[0])*(c[1]-o[1])-(l[1]-o[1])*(c[0]-o[0]),d=Math.hypot(u,f,h)||1;u/=d,f/=d,h/=d;let y=t[1].map((S,O)=>S-t[0][O]),R=Math.hypot(...y)||1,g=y.map(S=>S/R),p=[0,0,0];{let S=t[0],O=t[1],M=t[2];p[0]=(O[1]-S[1])*(M[2]-S[2])-(O[2]-S[2])*(M[1]-S[1]),p[1]=(O[2]-S[2])*(M[0]-S[0])-(O[0]-S[0])*(M[2]-S[2]),p[2]=(O[0]-S[0])*(M[1]-S[1])-(O[1]-S[1])*(M[0]-S[0]);let I=Math.hypot(...p)||1;p.forEach((m,w)=>p[w]=m/I)}let B=[p[1]*g[2]-p[2]*g[1],p[2]*g[0]-p[0]*g[2],p[0]*g[1]-p[1]*g[0]],V=this.n;a.forEach((S,O)=>{let M=[t[O][0]-t[0][0],t[O][1]-t[0][1],t[O][2]-t[0][2]],I=s?s[O]:[M[0]*g[0]+M[1]*g[1]+M[2]*g[2],M[0]*B[0]+M[1]*B[1]+M[2]*B[2]],m=r?r[O]:null;m&&(m=[m[0]*this.c-m[2]*this.s,m[1],m[0]*this.s+m[2]*this.c]),this.v.push(S[0],S[1],S[2],m?m[0]:u,m?m[1]:f,m?m[2]:h,I[0],I[1],n[0],n[1],n[2],e),this.n++});for(let S=1;S<t.length-1;S++)this.i.push(V,V+S,V+S+1);return this}box(t,e,n,s,r,a,o,l,c=""){let u=t-s/2,f=t+s/2,h=n-a/2,d=n+a/2,y=e+r;return c.includes("s")||this.poly([[u,e,d],[f,e,d],[f,y,d],[u,y,d]],o,l),c.includes("n")||this.poly([[f,e,h],[u,e,h],[u,y,h],[f,y,h]],o,l),c.includes("e")||this.poly([[f,e,d],[f,e,h],[f,y,h],[f,y,d]],o,l),c.includes("w")||this.poly([[u,e,h],[u,e,d],[u,y,d],[u,y,h]],o,l),c.includes("t")||this.poly([[u,y,d],[f,y,d],[f,y,h],[u,y,h]],o,l),!c.includes("b")&&e>.05&&this.poly([[u,e,h],[f,e,h],[f,e,d],[u,e,d]],o,l),this}bar(t,e,n,s,r,a=6,o=n){let l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=Math.hypot(...l)||1;l.forEach((y,R)=>l[R]=y/c);let u=Math.abs(l[1])>.9?[1,0,0]:[0,1,0],f=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],h=Math.hypot(...f);f=f.map(y=>y/h);let d=[f[1]*l[2]-f[2]*l[1],f[2]*l[0]-f[0]*l[2],f[0]*l[1]-f[1]*l[0]];for(let y=0;y<a;y++){let R=y/a*6.2832,g=(y+1)/a*6.2832,p=(V,S,O)=>[S[0]+(f[0]*Math.cos(V)+d[0]*Math.sin(V))*O,S[1]+(f[1]*Math.cos(V)+d[1]*Math.sin(V))*O,S[2]+(f[2]*Math.cos(V)+d[2]*Math.sin(V))*O],B=V=>[f[0]*Math.cos(V)+d[0]*Math.sin(V),f[1]*Math.cos(V)+d[1]*Math.sin(V),f[2]*Math.cos(V)+d[2]*Math.sin(V)];this.poly([p(g,t,n),p(R,t,n),p(R,e,o),p(g,e,o)],s,r,[[g*n,0],[R*n,0],[R*n,c],[g*n,c]],[B(g),B(R),B(R),B(g)])}return this}post(t,e,n,s,r,a,o,l=7,c=r){return this.bar([t,n,e],[t,s,e],r,a,o,l,c)}hip(t,e,n,s,r,a,o,l){let c=t/2+r,u=e/2+r,f=t>=e,h=Math.max(f?c-u*.92:u-c*.92,.05),d=f?[-h,n+s,0]:[0,n+s,-h],y=f?[h,n+s,0]:[0,n+s,h],R=n-r*s/(Math.min(t,e)/2+r)*.6,g=[-c,R,u],p=[c,R,u],B=[c,R,-u],V=[-c,R,-u];return f?(this.poly([g,p,y,d],a,o),this.poly([B,V,d,y],a,o),this.poly([p,B,y],a,o),this.poly([V,g,d],a,o)):(this.poly([g,p,y],a,o),this.poly([B,V,d],a,o),this.poly([p,B,d,y],a,o),this.poly([V,g,y,d],a,o)),l&&this.poly([V,B,p,g].map(S=>[S[0],S[1]+.02,S[2]]),ct.wood,l),this.fascia([g,p,B,V],a===ct.thatch?.34:.12,a,o),this}gable(t,e,n,s,r,a,o,l,c){let u=t/2+r*.7,f=e/2+r,h=n-r*s/(e/2)*.8;if(!(t>=e)){let R=[this.c,this.s],g=this.c,p=this.s;return this.c=-p,this.s=g,this.gable(e,t,n,s,r,a,o,l,c),this.c=R[0],this.s=R[1],this}if(this.poly([[-u,h,f],[u,h,f],[u,n+s,0],[-u,n+s,0]],a,o),this.poly([[u,h,-f],[-u,h,-f],[-u,n+s,0],[u,n+s,0]],a,o),l&&(this.poly([[-u,n+s-.1,0],[u,n+s-.1,0],[u,h-.1,f],[-u,h-.1,f]],ct.wood,l),this.poly([[u,n+s-.1,0],[-u,n+s-.1,0],[-u,h-.1,-f],[u,h-.1,-f]],ct.wood,l)),c)for(let R of[1,-1]){let g=t/2*R;this.poly(R>0?[[g,n,e/2],[g,n,-e/2],[g,n+s*.94,0]]:[[g,n,-e/2],[g,n,e/2],[g,n+s*.94,0]],ct.plaster,c)}let y=a===ct.thatch?.32:.12;for(let R of[1,-1])this.poly(R>0?[[-u,h-y,f],[u,h-y,f],[u,h,f],[-u,h,f]]:[[u,h-y,-f],[-u,h-y,-f],[-u,h,-f],[u,h,-f]],a,o.map(g=>g*.8));for(let R of[1,-1])for(let g of[1,-1]){let p=u*R,B=[[p,h-y,f*g],[p,n+s-y,0],[p,n+s,0],[p,h,f*g]];this.poly(R*g>0?B:B.reverse(),a,o.map(V=>V*.8))}return this}fascia(t,e,n,s){for(let r=0;r<t.length;r++){let a=t[r],o=t[(r+1)%t.length];this.poly([[a[0],a[1]-e,a[2]],[o[0],o[1]-e,o[2]],o,a],n,s.map(l=>l*.8))}}cone(t,e,n,s,r,a=20,o=0,l=0,c=0,u=6.2832,f=.1){let h=[[t,e],[t*.62,e+n*(.38-f*.5)],[t*.28,e+n*(.72-f*.3)],[.02,e+n]];for(let d=0;d<a;d++){let y=c+(u-c)*d/a,R=c+(u-c)*(d+1)/a;for(let S=0;S<3;S++){let O=(G,q)=>[o+Math.cos(G)*q[0],q[1],l+Math.sin(G)*q[0]],M=Math.hypot(h[S][0]-h[S+1][0],h[S+1][1]-h[S][1]),I=(h[S][0]-h[S+1][0])/M,m=(h[S+1][1]-h[S][1])/M,w=G=>[Math.cos(G)*m,I,Math.sin(G)*m],U=S*t*.45;this.poly([O(R,h[S]),O(y,h[S]),O(y,h[S+1]),O(R,h[S+1])],s,r,[[R*t,U],[y*t,U],[y*t,U+M],[R*t,U+M]],[w(R),w(y),w(y),w(R)])}let g=S=>[o+Math.cos(S)*t,e,l+Math.sin(S)*t],p=s===ct.thatch?.3:.1,B=g(y),V=g(R);this.poly([[V[0],e-p,V[2]],[B[0],e-p,B[2]],B,V],s,r.map(S=>S*.75))}return this}disc(t,e,n,s,r=20,a=0,o=0){let l=[];for(let c=0;c<r;c++){let u=-c/r*6.2832;l.push([a+Math.cos(u)*t,e,o+Math.sin(u)*t])}return this.poly(l,n,s)}};var xt={ochre:[.6,.4,.17],white:[.8,.77,.7],cream:[.74,.66,.5],stone:[.5,.44,.34],rough:[.56,.42,.31],tile:[.56,.215,.115],tile2:[.62,.27,.15],thatch:[.255,.225,.185],straw:[.34,.25,.135],wood:[.3,.175,.085],dark:[.11,.075,.045],red:[.52,.025,.03],redm:[.5,.03,.022],canvas:[.74,.49,.16],pale:[.74,.66,.52],metal:[.42,.44,.45],white2:[.84,.81,.74],bamboo:[.52,.4,.19],plank:[.42,.31,.2],grey:[.4,.4,.39],pink:[.62,.5,.43],door:[.3,.1,.05],coping:[.72,.63,.48],lounge:[.5,.52,.53]},er=(i,t)=>i.map(e=>e*t);function Eh(i){let t=i.site,e=i.hAt,n=[],s=(x=>()=>(x=x*16807%2147483647)/2147483647)(4711),r={},a=(x,v)=>{let _=Math.floor((x+560)/150)+"_"+Math.floor((v+640)/150);return r[_]||(r[_]=new Qa)},o=(x,v,_,E=1,A=7)=>n.push([x,v,_,E,A]);i.solids=[];let l=x=>{let v=-1e9;for(let[_,E]of[[0,0],[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let A=Math.cos(x.r*Math.PI/180),N=Math.sin(x.r*Math.PI/180);v=Math.max(v,e(x.x+_*x.w*A-E*x.d*N,x.z+_*x.w*N+E*x.d*A))}return v},c=(x,v,_,E,A,N,F,C,z)=>{let X=Math.cos(E),Z=Math.sin(E),$=(H,nt,Q)=>[v+H*X-Q*Z,F+nt,_+H*Z+Q*X];x.poly([$(-A/2,0,.03),$(A/2,0,.03),$(A/2,N,.03),$(-A/2,N,.03)],C,z);let k=.08;for(let[H,nt,Q,Y]of[[-A/2-k,0,-A/2,N],[A/2,0,A/2+k,N],[-A/2-k,N,A/2+k,N+k]])x.poly([$(H,nt,.06),$(Q,nt,.06),$(Q,Y,.06),$(H,Y,.06)],ct.wood,xt.wood)},u=(x,v,_,E)=>{let A=v.d/E;for(let N=0;N<E;N++){let F=(N+.5)*A-v.d/2;c(x,-v.w/2,F,Math.PI/2,Math.min(A*.62,2.6),1.25,_+1.05,ct.dark,[.045,.038,.032]),x.box(-v.w/2-.22,_+.97,F,.5,.08,Math.min(A*.62,2.6)+.3,ct.wood,xt.wood)}},f=(x,v,_,E,A,N=1,F=3.2)=>{let C=_%2?v.d:v.w,z=_%2?v.w/2:v.d/2,X=Math.max(1,Math.floor((C-1)/F));for(let Z=0;Z<X;Z++){let $=(Z+.5)/X*C-C/2,k=_*Math.PI/2,H=_===0?$:_===2?-$:_===1?-z:z,nt=_===0?z:_===2?-z:_===1?$:-$,Q=N&&Z%2===0;c(x,H,nt,k,Q?.95:1.1,Q?2.05:1.05,E+(Q?.02:.95),Q?ct.wood:ct.glass,Q?xt.door:[.05,.07,.08])}},h=(x,v,_,E,A,N=4)=>{x.box(v,_+.7,E,.95,.05,.95,ct.wood,xt.plank),x.post(v,E,_,_+.7,.05,ct.wood,xt.dark,4);for(let F=0;F<N;F++){let C=F/N*6.2832+.4,z=v+Math.cos(C)*.85,X=E+Math.sin(C)*.85;x.box(z,_+.42,X,.44,.05,.44,ct.wood,xt.wood,"b");let Z=Math.cos(C),$=Math.sin(C);for(let Q of[-.18,.18])for(let Y of[-.18,.18])x.box(z+Q,_,X+Y,.045,.42,.045,ct.wood,xt.dark,"t");let k=z+Z*.2,H=X+$*.2,nt=[[k-$*.2,_+.5,H+Z*.2],[k+$*.2,_+.5,H-Z*.2],[k+$*.2+Z*.07,_+.95,H-Z*.2+$*.07],[k-$*.2+Z*.07,_+.95,H+Z*.2+$*.07]];x.poly(nt,ct.wood,xt.wood)}A&&d(x,v,_,E)},d=(x,v,_,E,A=1.55,N=xt.red)=>{x.post(v,E,_,_+2.55,.03,ct.metal,xt.white2,5),x.cone(A,_+2.15,.55,ct.canvas,N,8,v,E,.39,.39+6.2832,-.2)},y=(x,v,_,E,A)=>{let N=Math.cos(A),F=Math.sin(A),C=(z,X,Z)=>[v+z*N-Z*F,_+X,E+z*F+Z*N];x.poly([C(-.32,.34,.95),C(.32,.34,.95),C(.32,.34,-.25),C(-.32,.34,-.25)],ct.canvas,xt.lounge),x.poly([C(-.32,.34,-.25),C(.32,.34,-.25),C(.32,.86,-.85),C(-.32,.86,-.85)],ct.canvas,xt.lounge),x.poly([C(.32,.33,-.25),C(-.32,.33,-.25),C(-.32,.85,-.85),C(.32,.85,-.85)],ct.canvas,xt.lounge);for(let z of[-.28,.28])for(let X of[-.3,.85]){let Z=C(z,0,X),$=C(z,.34,X);x.bar(Z,$,.02,ct.metal,xt.white2,4)}},R=(x,v,_,E,A,N=.5)=>{let F=null;for(let C=0;C<=A;C++){let z=C/A,X=v[0]+(_[0]-v[0])*z,Z=v[2]+(_[2]-v[2])*z,$=v[1]+(_[1]-v[1])*z-E*4*z*(1-z),k=[X,$,Z];if(F&&x.bar(F,k,.008,ct.rope,[.05,.05,.05],3),C&&C<A&&x.box(X,$-.09,Z,.06,.08,.06,ct.lamp,[1,.72,.36]),C%4===2){let H=x.p(X,$,Z);o(H[0],H[1],H[2],N,6)}F=k}},g={tile(x,v,_){let A=v.h,N=v.priv?xt.cream:v.id[0]==="q"?xt.white:v.id.startsWith("fb")?xt.ochre:v.id.startsWith("banos")||v.id.startsWith("camp")?xt.pink:xt.white,F=v.stor||1,C=A+(F-1)*2.7;x.box(0,_-.9,0,v.w+.5,.9+.18,v.d+.5,ct.stone,xt.stone);let z=v.w>=v.d;if(v.open){let X=Math.max(2,Math.round(v.w/4)),Z=Math.max(2,Math.round(v.d/4));for(let $=0;$<=X;$++)for(let k=0;k<=Z;k++)if($===0||k===0||$===X||k===Z){let H=($/X-.5)*(v.w-.5),nt=(k/Z-.5)*(v.d-.5);x.post(H,nt,_+.18,_+C,.19,ct.stone,xt.pale,8),x.box(H,_+C-.42,nt,.62,.42,.62,ct.stone,xt.coping)}if(x.hip(v.w,v.d,_+C,Math.min(v.w,v.d)*.3,.9,ct.tile,xt.tile,xt.wood),v.w>7)for(let $=-Math.floor((v.w-3)/5.2);$<=Math.floor((v.w-3)/5.2);$++)for(let k=-Math.floor((v.d-3)/5.2);k<=Math.floor((v.d-3)/5.2);k++)h(x,$*2.6,_+.18,k*2.6);p(x,0,_+C,0,1.2,11)}else{let X=v.porch?1.9:0;x.box(0,_+.18,-X/2,v.w,C,v.d-X,ct.plaster,N,"tb"),x.box(0,_+.18,-X/2,v.w+.06,.55,v.d-X+.06,ct.stone,v.id.startsWith("fb")||v.id[0]==="q"?xt.rough:xt.stone,"tb");for(let Z=0;Z<F;Z++){let $=X?{w:v.w,d:v.d-X}:v,k=x;if(X){let H=x.o.slice(),nt=x.p(0,0,-X/2);x.o=[nt[0],H[1],nt[2]],f(x,$,0,_+.18+Z*2.7,2.7),f(x,$,2,_+.18+Z*2.7,2.7,0,3.6),f(x,$,1,_+.18+Z*2.7,2.7,0,4),f(x,$,3,_+.18+Z*2.7,2.7,0,4),x.o=H}else for(let H=0;H<4;H++)v.counter&&H===1?u(x,v,_+.18,5):f(x,v,H,_+.18+Z*2.7,2.7,H===0||H===2?1:0,3.4)}if(F>1){x.box(0,_+.18+2.75,v.d/2+.55,v.w,.12,1.2,ct.wood,xt.wood),x.box(0,_+.18+3.75,v.d/2+1.1,v.w,.07,.07,ct.wood,xt.wood);for(let Z=0;Z<=v.w/2.6;Z++)x.post(-v.w/2+Z*2.6,v.d/2+1.1,_,_+.18+C,.07,ct.wood,xt.wood,5)}if(X)for(let Z=0;Z<=Math.round(v.w/3);Z++)x.post(-v.w/2+.2+Z*(v.w-.4)/Math.round(v.w/3),v.d/2-.2,_+.18,_+.18+C,.1,ct.wood,xt.wood,6);v.w>14||v.d>14?x.hip(v.w,v.d,_+.18+C,Math.min(v.w,v.d)*.27,.75,ct.tile,s()<.5?xt.tile:xt.tile2,xt.wood):x.gable(v.w,v.d,_+.18+C,Math.min(v.w,v.d)*.26,.7,ct.tile,s()<.5?xt.tile:xt.tile2,xt.wood,N),p(x,0,_+2.5,v.d/2+1,.8,8),v.w>12&&p(x,v.w/2-1,_+2.5,-v.d/2-1,.6,7)}B(v,!v.open)},thatch(x,v,_){let E=v.bamboo?.55:.16;if(x.box(0,_-1.2,0,v.w+(v.floor?5:.5),1.2+E,v.d+(v.floor?4:.5),v.floor?ct.stone:ct.stone,xt.stone),v.bamboo){let C=v.d>v.w,z=v.w-2.4,X=v.d-.6;x.box(0,_+E,0,z,2.7*2,X,ct.plaster,xt.ochre,"tb");for(let Z of[1,-1]){let $=x.c,k=x.s,H={w:X,d:z};Z>0?(x.c=-k,x.s=$):(x.c=k,x.s=-$),f(x,H,0,_+E,2.7,1,2.9),f(x,H,0,_+E+2.7,2.7,1,2.9),x.box(0,_+E+2.7,z/2+.6,X,.14,1.25,ct.wood,xt.wood);for(let nt=0;nt<4;nt++)x.bar([-X/2,_+E+2.7+.35+nt*.22,z/2+1.18],[X/2,_+E+2.7+.35+nt*.22,z/2+1.18],.035,ct.bamboo,xt.bamboo,4);for(let nt=0;nt<=Math.round(X/2.6);nt++)x.post(-X/2+nt*X/Math.round(X/2.6),z/2+1.18,_+.1,_+E+2.7*2,.085,ct.wood,xt.wood,6);x.c=$,x.s=k}x.hip(v.w-.6,v.d,_+E+2.7*2-.1,v.w*.62,.9,ct.thatch,xt.thatch,xt.wood),p(x,v.w/2+.4,_+2.6,0,.7,8),p(x,-v.w/2-.4,_+2.6,0,.7,8),B(v,!0);return}let A=Math.max(1,Math.round(v.w/4.2)),N=Math.max(1,Math.round(v.d/4.2));for(let F=0;F<=A;F++)for(let C=0;C<=N;C++)(F===0||C===0||F===A||C===N)&&x.post((F/A-.5)*(v.w-.6),(C/N-.5)*(v.d-.6),_+E,_+E+v.h+.3,.13,ct.wood,xt.wood,7,.1);if(x.hip(v.w,v.d,_+E+v.h,Math.min(v.w,v.d)*.52,1.1,ct.thatch,v.id==="pozaazul"?xt.straw:xt.thatch,xt.wood),v.w>9)for(let F=-2;F<=2;F++)for(let C=-1;C<=1;C++)Math.abs(F*3.6)<v.w/2-1&&Math.abs(C*3.2)<v.d/2-1&&!(v.amate&&F===0&&C===0)&&h(x,F*3.6,_+E,C*3.2);v.w<6&&x.box(0,_+E,0,v.w*.7,1.1,v.d*.5,ct.wood,xt.wood),v.w>9?(R(x,[-v.w/2,_+3.1,-v.d/2],[v.w/2,_+3.1,v.d/2],.3,20,.55),R(x,[-v.w/2,_+3.1,v.d/2],[v.w/2,_+3.1,-v.d/2],.3,20,.55)):p(x,0,_+2.7,0,.8,7)},palapa(x,v,_){let E=v.w/2,A=.22;x.disc(E+.6,_+A,ct.stone,xt.stone,24);for(let F=0;F<24;F++){let C=F/24*6.2832,z=(F+1)/24*6.2832,X=(Z,$)=>[Math.cos(Z)*(E+.6),$,Math.sin(Z)*(E+.6)];x.poly([X(z,_-.8),X(C,_-.8),X(C,_+A),X(z,_+A)],ct.stone,xt.stone)}let N=Math.max(6,Math.round(E*1.6));for(let F=0;F<N;F++){let C=F/N*6.2832;x.post(Math.cos(C)*(E-.7),Math.sin(C)*(E-.7),_+A,_+A+v.h+.3,.12,ct.wood,xt.wood,7)}if(v.rooms){let F=E-1.6;for(let C=0;C<20;C++){let z=C/20*6.2832,X=(C+1)/20*6.2832,Z=($,k)=>[Math.cos($)*F,k,Math.sin($)*F];x.poly([Z(X,_+A),Z(z,_+A),Z(z,_+A+2.5),Z(X,_+A+2.5)],C%5===0?ct.dark:ct.plaster,C%5===0?[.04,.035,.03]:xt.pink)}B(v,!0)}else if(E>6)for(let F=0;F<7;F++){let C=F/7*6.2832;h(x,Math.cos(C)*E*.52,_+A,Math.sin(C)*E*.52)}x.cone(E+.7,_+A+v.h-.15,E*(E<5?1.35:.78),ct.thatch,xt.thatch,v.hex?6:26,0,0,0,6.2832,.22),p(x,0,_+2.6,0,1,E+3)},flat(x,v,_){x.box(0,_-.6,0,v.w,.6+v.h,v.d,ct.plaster,v.priv?xt.cream:xt.white,"b"),x.box(0,_+v.h,0,v.w+.5,.22,v.d+.5,ct.flat,xt.white2),v.counter&&u(x,v,_,3);for(let E=0;E<4;E++)v.counter&&E===1||f(x,v,E,_,2.7,E===0?1:0,4);B(v,!0),p(x,-v.w/2-.6,_+2.6,0,.8,8)},tent(x,v,_){for(let E of[-1,1]){let A=E*v.d/4,N=v.w/2+.6,F=v.d/4+.4,C=_+4.9,z=_+2.7,X=[-N,z,A+F],Z=[N,z,A+F],$=[N,z,A-F],k=[-N,z,A-F],H=[0,C,A];for(let nt of[[X,Z,H],[Z,$,H],[$,k,H],[k,X,H]])x.poly(nt,ct.canvas,xt.white2),x.poly(nt.slice().reverse(),ct.canvas,xt.white2);for(let nt of[X,Z,$,k])x.post(nt[0]*.97,nt[2],_,z,.05,ct.metal,xt.metal,5)}for(let E of[-1,1])x.box(E*(v.w/2-.6),_,0,.8,1.05,v.d*.8,ct.wood,xt.plank);for(let E of[-3,0,3])h(x,0,_,E);for(let E of[-4,-1.5,1.5,4])p(x,0,_+2.5,E,.9,7);for(let E of[-4,-2,0,2,4])for(let A of[-1.6,1.6])x.box(A,_+2.2,E,.26,.34,.26,ct.lamp,[1,.55,.2])},bell(x,v,_){let E=v.w/2;x.box(1.6,_-.5,0,v.w+4.2,.74,v.d+1.4,ct.wood,xt.plank),_+=.24;let A=12;x.cone(E,_+.75,2.15,ct.canvas,xt.canvas,A,-1.2,0,0,6.2832,.34);for(let C=0;C<A;C++){let z=C/A*6.2832,X=(C+1)/A*6.2832,Z=($,k,H)=>[-1.2+Math.cos($)*H,k,Math.sin($)*H];x.poly([Z(X,_,E*.97),Z(z,_,E*.97),Z(z,_+.77,E),Z(X,_+.77,E)],C===0||C===A-1?ct.dark:ct.canvas,C===0||C===A-1?[.1,.07,.04]:xt.canvas)}let N=E+1.1;for(let C=0;C<7;C++){let z=-1.9+C*.54,X=($,k)=>[N+Math.cos($)*1.35,k,Math.sin($)*1.6],Z=[X(z+.54,_),X(z,_),X(z,_+1.95),X(z+.54,_+1.95)];x.poly(Z,ct.wood,xt.pink),x.poly(Z.slice().reverse(),ct.wood,xt.pink)}for(let C of[-1.4,1.4])for(let z of[-1.7,1.7])x.post(N+C,z,_,_+(C<0?2.35:2.85),.05,ct.metal,xt.dark,4);let F=[[N-1.8,_+2.3,2.1],[N+1.8,_+2.9,2.1],[N+1.8,_+2.9,-2.1],[N-1.8,_+2.3,-2.1]];x.poly(F,ct.wood,xt.wood),x.poly(F.slice().reverse(),ct.wood,xt.wood),p(x,-1.2,_+1.4,0,.75,6,.2)},fan(x,v,_){let E=v.w/2,A=18,N=.16,F=[];for(let C=0;C<=A;C++){let z=-Math.PI/2+C/A*Math.PI;F.push(z)}for(let C=0;C<A;C++){let z=F[C],X=F[C+1];x.poly([[0,_+N,0],[Math.cos(X)*E,_+N,Math.sin(X)*E],[Math.cos(z)*E,_+N,Math.sin(z)*E]],ct.stone,xt.pale);let Z=_+3.5,$=_+8.2,k=[0,$,0],H=[Math.cos(z)*(E+1.2),Z,Math.sin(z)*(E+1.2)],nt=[Math.cos(X)*(E+1.2),Z,Math.sin(X)*(E+1.2)];if(x.poly([k,nt,H],ct.metal,er(xt.redm,C%2?1:.93)),x.poly([[0,$-.15,0],[H[0],H[1]-.15,H[2]],[nt[0],nt[1]-.15,nt[2]]],ct.wood,xt.dark),x.poly([[nt[0],Z-.18,nt[2]],[H[0],Z-.18,H[2]],H,nt],ct.metal,er(xt.redm,.8)),C%2===0){let Q=(z+X)/2,Y=Math.cos(Q)*(E-.8),it=Math.sin(Q)*(E-.8);x.post(Y,it,_+N,_+3.3,.26,ct.stone,xt.pale,9),x.box(Y,_+2.9,it,.86,.6,.86,ct.stone,xt.coping)}}{let C=E+.2,z=X=>[[-.12,_,C],[-.12,_,-C],[-.12,_+3.3,-C],[-.12,_+7.9,0],[-.12,_+3.3,C]];x.poly(z().reverse(),ct.plaster,xt.cream),x.poly(z().map(X=>[X[0]-.3,X[1],X[2]]),ct.plaster,xt.cream),x.box(-3.4,_,0,6.2,3.1,v.d*.55,ct.plaster,xt.cream),x.box(-3.4,_+3.1,0,6.8,.25,v.d*.58,ct.flat,xt.white2)}for(let C=0;C<14;C++){let z=-1.25+C%7*.42,X=E*(C<7?.42:.68);h(x,Math.cos(z)*X,_+N,Math.sin(z)*X)}for(let C of[-1,-.35,.35,1])p(x,Math.cos(C)*E*.6,_+3,Math.sin(C)*E*.6,1.1,10)},green(x,v,_){let A=v.w/2,N=[.3,.36,.3];for(let F=0;F<7;F++){let C=F/7*Math.PI,z=(F+1)/7*Math.PI,X=($,k)=>[-Math.cos($)*A,_+Math.sin($)*v.h,k],Z=[X(C,v.d/2),X(z,v.d/2),X(z,-v.d/2),X(C,-v.d/2)];x.poly(Z,ct.canvas,N),x.poly(Z.slice().reverse(),ct.canvas,N)}for(let F of[-A*.5,0,A*.5])for(let C=-v.d/2+1;C<v.d/2-1;C+=1.1)x.box(F,_,C,.9,.55,.8,ct.wood,xt.plank),x.box(F,_+.55,C,.7,.35,.6,ct.canvas,[.1,.2,.05])},walk(x,v,_){let E=Math.round(v.w/3);for(let A=0;A<=E;A++)for(let N of[-1,1]){let F=-v.w/2+A*v.w/E,C=x.p(F,0,N*(v.d/2-.1));x.post(F,N*(v.d/2-.1),e(C[0],C[2]),_+v.h,.07,ct.wood,xt.wood,5)}x.gable(v.w,v.d,_+v.h,.7,.35,ct.thatch,xt.straw,xt.wood);for(let A=0;A<E;A+=2)p(x,-v.w/2+(A+.5)*v.w/E,_+2.4,0,.6,5)},solar(x,v,_){for(let E=0;E<=5;E++)for(let A of[-1,1])x.post(A*(v.w/2-.3),-v.d/2+E*v.d/5,_,_+3+A*.5,.07,ct.metal,xt.metal,5);for(let E=0;E<9;E++)for(let A=0;A<3;A++){let N=-v.w/2+A*v.w/3+.08,F=N+v.w/3-.16,C=-v.d/2+E*v.d/9+.08,z=C+v.d/9-.16,X=Z=>_+3.05+Z/v.w;x.poly([[N,X(N),z],[F,X(F),z],[F,X(F),C],[N,X(N),C]],ct.glass,[.03,.05,.11])}},arch(x,v,_){for(let N of[-1,1])x.box(N*(v.w/2-.9),_,0,1.8,4.1,1.5,ct.stone,xt.rough);let E=12,A=v.w/2-1.8;for(let N=0;N<E;N++){let F=N/E*Math.PI,C=(N+1)/E*Math.PI,z=(X,Z,$)=>[Math.cos(X)*(A+Z),_+3.4+Math.sin(X)*(2+Z*.8),$];for(let X of[.6,-.6]){let Z=[z(F,0,X),z(F,1.1,X),z(C,1.1,X),z(C,0,X)];x.poly(X>0?Z:Z.reverse(),ct.plaster,xt.white)}x.poly([z(F,1.1,.6),z(F,1.1,-.6),z(C,1.1,-.6),z(C,1.1,.6)],ct.tile,xt.tile),x.poly([z(C,0,.6),z(C,0,-.6),z(F,0,-.6),z(F,0,.6)],ct.plaster,xt.white)}p(x,-v.w/2,_+4.6,0,1,9),p(x,v.w/2,_+4.6,0,1,9)},house(x,v,_){let E=[xt.white,xt.cream,[.62,.42,.3],[.55,.62,.6],[.7,.52,.42]][Math.floor(s()*5)];x.box(0,_-1.5,0,v.w,1.5+v.h,v.d,ct.plaster,E,"b");for(let A=0;A<4;A++)f(x,v,A,_,2.7,A===0?1:0,3.4);s()<.42?x.gable(v.w,v.d,_+v.h,1.3,.45,ct.tile,xt.tile,null,E):(x.box(0,_+v.h,0,v.w+.2,.35,v.d+.2,ct.flat,xt.grey,"t"),x.poly([[-v.w/2,_+v.h+.2,v.d/2],[v.w/2,_+v.h+.2,v.d/2],[v.w/2,_+v.h+.2,-v.d/2],[-v.w/2,_+v.h+.2,-v.d/2]],ct.flat,xt.grey),s()<.7&&x.post(v.w*.28,-v.d*.2,_+v.h+.2,_+v.h+1.7,.55,ct.flat,[.05,.05,.055],9)),s()<.5&&p(x,0,_+2.6,v.d/2+.8,.55,8)}};function p(x,v,_,E,A,N,F=.13){let C=x.p(v,_,E);x.box(v,_-.1,E,F,.18,F,ct.lamp,[1,.72,.36]),o(C[0],C[1],C[2],A,N)}function B(x,v){v&&i.solids.push(x)}for(let x of t.B){let v=l(x)+.02;x.y=v;let _=a(x.x,x.z);_.at(x.x,0,x.z,x.r),g[x.k](_,x,v)}{let x=t.B.find(E=>E.id==="pozaazul"),v=a(x.x,x.z).at(x.x,0,x.z,0),_=[.33,.165,.085];v.bar([0,x.y-.3,0],[.3,x.y+3,.2],1.25,ct.wood,_,12,.85),v.bar([.3,x.y+3,.2],[1.1,x.y+10.5,-.6],.85,ct.wood,_,10,.4),v.bar([.4,x.y+4,.2],[-2.6,x.y+11,1.6],.5,ct.wood,_,8,.22);for(let E=0;E<7;E++){let A=E*.9+.3;v.bar([Math.cos(A)*.7,x.y+.9,Math.sin(A)*.7],[Math.cos(A)*2.7,x.y+.05,Math.sin(A)*2.7],.42,ct.wood,_,6,.1)}}let V=t.pools;i.poolMesh=[];for(let x of V){let v=x.p.length/2,_=[];for(let Y=0;Y<v;Y++)_.push([x.p[Y*2],x.p[Y*2+1]]);let E=0;for(let Y=0;Y<v;Y++){let it=_[Y],ft=_[(Y+1)%v];E+=it[0]*ft[1]-ft[0]*it[1]}E<0&&_.reverse();let A=0,N=0;for(let Y of _)A+=Y[0]/v,N+=Y[1]/v;let F=a(A,N).at(0,0,0,0),C=x.y+.06,z=C-.16,X=x.y-x.d;x.top=C,x.lv=z;let Z=_.map((Y,it)=>{let ft=_[(it+v-1)%v],dt=_[(it+1)%v],pt=dt[1]-ft[1],yt=-(dt[0]-ft[0]),vt=Math.hypot(pt,yt)||1;return[Y[0]+pt/vt*.55,Y[1]+yt/vt*.55]});for(let Y=0;Y<v;Y++){let it=(Y+1)%v,ft=_[Y],dt=_[it],pt=Z[Y],yt=Z[it];F.poly([[ft[0],C,ft[1]],[dt[0],C,dt[1]],[yt[0],C,yt[1]],[pt[0],C,pt[1]]].reverse(),ct.stone,xt.coping),F.poly([[pt[0],C-.4,pt[1]],[pt[0],C,pt[1]],[yt[0],C,yt[1]],[yt[0],C-.4,yt[1]]],ct.stone,xt.coping),F.poly([[ft[0],X,ft[1]],[dt[0],X,dt[1]],[dt[0],C,dt[1]],[ft[0],C,ft[1]]],ct.pool,[.55,.8,.82])}let $=Ns.triangulateShape(_.map(Y=>new Qt(Y[0],Y[1])),[]);for(let Y of $){let it=Y.map(dt=>[_[dt][0],X,_[dt][1]]),ft=(it[1][0]-it[0][0])*(it[2][2]-it[0][2])-(it[1][2]-it[0][2])*(it[2][0]-it[0][0]);F.poly(ft<0?it:it.reverse(),ct.pool,[.62,.86,.88])}for(let Y of x.isl){F.at(Y[0],0,Y[1],0),F.cone(.01,0,0,ct.pool,[.6,.8,.8],3);let it=22;for(let ft=0;ft<it;ft++){let dt=ft/it*6.2832,pt=(ft+1)/it*6.2832,yt=(vt,Ot,Gt)=>[Math.cos(vt)*Ot,Gt,Math.sin(vt)*Ot];F.poly([yt(pt,Y[2],X),yt(dt,Y[2],X),yt(dt,Y[2],z+.24),yt(pt,Y[2],z+.24)],ct.pool,[.7,.82,.8]),F.poly([yt(dt,Y[2],z+.24),yt(dt,Y[2]-.5,z+.24),yt(pt,Y[2]-.5,z+.24),yt(pt,Y[2],z+.24)],ct.stone,xt.coping)}F.disc(Y[2]-.5,z+.1,Y[2]>3?ct.pool:ct.stone,Y[2]>3?[.6,.85,.88]:xt.coping,22),Y[2]<=3&&d(F,0,z+.1,0,1.7),F.at(0,0,0,0)}let k=new be,H=[],nt=[];_.forEach(Y=>H.push(Y[0],z,Y[1]));for(let Y of $)nt.push(...Y);k.setAttribute("position",new Te(H,3)),k.setAttribute("fl",new Te(_.flatMap(()=>[0,0,9]),3)),k.setIndex(nt),k.computeBoundingSphere();let Q=new de(k,i.poolMat);if(Q.renderOrder=20,Q.name="water",i.scene.add(Q),o(A,z-.4,N,.8,9),!x.id.startsWith("isabel")&&x.id!=="chica"){let Y=0,it=x.id==="hotel"?2.2:2.6,ft=1.2;for(let dt=0;dt<v;dt++){let pt=_[dt],yt=_[(dt+1)%v],vt=Math.hypot(yt[0]-pt[0],yt[1]-pt[1]);for(;ft<Y+vt;){let Ot=(ft-Y)/vt,Gt=pt[0]+(yt[0]-pt[0])*Ot,Jt=pt[1]+(yt[1]-pt[1])*Ot,Vt=(yt[1]-pt[1])/vt,Ht=-(yt[0]-pt[0])/vt,K=Gt+Vt*2.3,se=Jt+Ht*2.3,te=Math.round(ft/it);s()<.82&&(y(F,K,e(K,se)+.03,se,Math.atan2(Vt,-Ht)+Math.PI+(s()-.5)*.14),te%3===0&&d(F,K+Vt*1.1,e(K+Vt,se+Ht),se+Ht*1.1,1.5)),ft+=it}Y+=vt}}}{let x=t.L.find(k=>k.id==="puente1").p,v=x[0],_=x[2],E=Math.hypot(_[0]-v[0],_[1]-v[1]),A=Math.atan2(_[1]-v[1],_[0]-v[0])*180/Math.PI,N=(v[0]+_[0])/2,F=(v[1]+_[1])/2,C=a(N,F).at(N,0,F,A),z=e(v[0],v[1])+.55,X=e(_[0],_[1])+.55,Z=k=>{let H=k/E+.5;return z+(X-z)*H-.42*4*H*(1-H)},$=k=>{let H=k/E+.5;return z+(X-z)*H+2.6-1.75*4*H*(1-H)};for(let k=-E/2;k<E/2-.05;k+=.24)C.box(k+.12,Z(k+.12)-.05,0,.21,.05,1.5,ct.wood,er(xt.plank,.85+s()*.3));for(let k of[-1,1]){let H=null,nt=null;for(let Q=0;Q<=26;Q++){let Y=-E/2+E*Q/26,it=[Y,$(Y),k*.86],ft=[Y,Z(Y)+1.05,k*.82];if(H&&(C.bar(H,it,.028,ct.rope,[.1,.09,.08],5),C.bar(nt,ft,.018,ct.rope,[.34,.28,.18],4),C.bar([H[0],Z(H[0]),k*.78],[it[0],Z(it[0]),k*.78],.03,ct.rope,[.1,.09,.08],4)),C.bar([Y,Z(Y),k*.78],it,.01,ct.rope,[.34,.28,.18],3),Q<26)for(let dt=0;dt<3;dt++){let pt=Y+E/26*(dt+.5)/1.5;dt<2&&pt<E/2&&C.box(pt,Z(pt)+.55+.35*((Q+dt)%2),k*.84,.036,.05,.036,ct.lamp,[1,.72,.36])}H=it,nt=ft}for(let Q of[-1,1]){let Y=Q*E/2,it=Q<0?z:X;C.box(Y+Q*.35,it-1.6,k*1.15,.75,4.6,.75,ct.stone,xt.rough)}}for(let k of[-1,1]){let H=k*(E/2+.35),nt=(k<0?z:X)+2.55,Q=8;for(let Y=0;Y<Q;Y++){let it=Y/Q*Math.PI,ft=(Y+1)/Q*Math.PI,dt=(pt,yt,vt)=>[vt,nt+Math.sin(pt)*yt*.95,Math.cos(pt)*yt];for(let pt of[.36,-.36]){let yt=[dt(it,.8,H+pt),dt(it,1.5,H+pt),dt(ft,1.5,H+pt),dt(ft,.8,H+pt)];C.poly(pt>0?yt.reverse():yt,ct.stone,xt.rough)}C.poly([dt(it,1.5,H+.36),dt(it,1.5,H-.36),dt(ft,1.5,H-.36),dt(ft,1.5,H+.36)].reverse(),ct.stone,xt.rough),C.poly([dt(it,.8,H+.36),dt(it,.8,H-.36),dt(ft,.8,H-.36),dt(ft,.8,H+.36)],ct.stone,xt.rough)}}for(let k=-E/2;k<=E/2;k+=4)p(C,k,Z(k)+.3,.8,.09,4,.05);i.decks.push({x:N,z:F,r:A,w:E+1.4,d:1.7,Y:Z})}for(let[x,v,_]of[["puente2",2,3],["islap",0,1]]){let E=t.L.find(nt=>nt.id===x).p,A=E[v],N=E[_],F=Math.hypot(N[0]-A[0],N[1]-A[1])+1.5,C=Math.atan2(N[1]-A[1],N[0]-A[0])*180/Math.PI,z=(A[0]+N[0])/2,X=(A[1]+N[1])/2,Z=a(z,X).at(z,0,X,C),$=x==="puente2"?2.4:1.7,k=Math.max(e(A[0],A[1]),e(N[0],N[1]))+.35,H=nt=>k+.55*(1-4*nt*nt/F/F);for(let nt=-F/2;nt<F/2-.05;nt+=.3)Z.box(nt+.15,H(nt+.15)-.07,0,.27,.07,$,ct.wood,er(xt.plank,.85+s()*.3));for(let nt of[-1,1]){Z.box(0,k-.12,nt*($/2-.15),F,.28,.16,ct.wood,xt.dark);let Q=null;for(let Y=0;Y<=8;Y++){let it=-F/2+F*Y/8,ft=[it,H(it)+1,nt*$/2];Z.post(it,nt*$/2,H(it)-.1,H(it)+1,.05,ct.wood,xt.wood,5),Q&&(Z.bar(Q,ft,.045,ct.wood,xt.wood,5),Z.bar([Q[0],Q[1]-.45,Q[2]],[ft[0],ft[1]-.45,ft[2]],.03,ct.wood,xt.wood,4)),Q=ft}}p(Z,-F/2,k+1.2,$/2,.7,6),p(Z,F/2,k+1.2,-$/2,.7,6),i.decks.push({x:z,z:X,r:C,w:F,d:$,Y:H})}{let x=(E,A,N=.45,F=xt.stone)=>{let C=Math.max(...E.map(z=>e(z[0],z[1])));for(let z=0;z<E.length-1;z++){let X=E[z],Z=E[z+1],$=Math.hypot(Z[0]-X[0],Z[1]-X[1]),k=(X[0]+Z[0])/2,H=(X[1]+Z[1])/2,nt=a(k,H).at(k,0,H,Math.atan2(Z[1]-X[1],Z[0]-X[0])*180/Math.PI),Q=C;nt.box(0,Q-2.6,0,$+N*.8,2.6+A,N,ct.stone,F)}};x([[14,-20.5],[20,-22.3],[26.4,-21.4],[33,-18],[40,-14.4],[46,-10.4]],.42),x([[46,-10.4],[52,-9],[56,-8.4],[60.6,-14],[60.8,-24]],.34),x([[42.5,-93],[41,-82],[39.5,-75],[43,-67],[51.5,-54]],.12,.6,xt.coping);let v=a(59,-48).at(59,0,-48,6),_=e(60,-48)+.35;for(let E=-5.5;E<5.5;E+=.3)v.box(E+.15,_-.08,0,.27,.08,13,ct.wood,er(xt.plank,.85+s()*.3));for(let E of[-5,0,5])for(let A of[-6,0,6])v.post(E,A,_-3.4,_-.05,.11,ct.wood,xt.dark,6);for(let E of[-6.4,6.4]){v.bar([-5.4,_+.95,E],[5.4,_+.95,E],.045,ct.wood,xt.wood,5);for(let A=-5.4;A<=5.5;A+=1.8)v.post(A,E,_,_+.95,.045,ct.wood,xt.wood,5)}for(let E of[-4,0,4])for(let A of[-1.5,2.5])y(v,A,_,E,Math.PI/2);p(v,-5.2,_+1,-6.2,.7,7),p(v,5.2,_+1,6.2,.7,7),i.decks.push({x:59,z:-48,r:6,w:11,d:13,Y:()=>_})}for(let[x,v,_]of[[51.8,-60,150],[21,-23,-65],[-28,9.5,-25],[36,-140,180],[-104,170,180],[-60,-205,90]]){let E=a(x,v).at(x,0,v,_),A=e(x,v)+.25;for(let N=0;N<6;N++)E.box(-1+N*-.38,A-.22*N-.5,0,.4,.5,1.6,ct.stone,xt.coping);for(let N of[-.8,.8])E.bar([-.6,A+.9,N],[-2.6,A-.35,N],.025,ct.metal,xt.white2,5)}{let _=a(10.5,-218.5).at(10.5,0,-218.5,33),E=e(10.5,-218.5);for(let A of[-1,1]){_.box(A*3.1,E-.5,0,.6,3,.6,ct.stone,xt.stone),_.box(A*3.1,E+2.5,0,.75,.14,.75,ct.stone,xt.coping);for(let N of[.15,1.05,2])_.bar([A*2.8,E+N,0],[A*.04,E+N,0],.03,ct.metal,[.06,.07,.07],4);for(let N=0;N<=11;N++)_.bar([A*(.06+N*.249),E+.15,0],[A*(.06+N*.249),E+2,0],.016,ct.metal,[.06,.07,.07],4)}i.solids.push({x:10.5,z:-218.5,w:6.8,d:.5,r:33})}{let x=a(-50,372).at(-50,0,372,0),v=-1e9;for(let _=0;_<24;_++)for(let E of[0,6,11])v=Math.max(v,e(-50+Math.cos(_*.2618)*E,372+Math.sin(_*.2618)*E));v+=.05,x.disc(11,v,ct.stone,[.46,.41,.33],40);for(let _=0;_<40;_++){let E=_/40*6.2832,A=(_+1)/40*6.2832,N=(F,C)=>[Math.cos(F)*11,C,Math.sin(F)*11];x.poly([N(A,v-1),N(E,v-1),N(E,v),N(A,v)],ct.stone,xt.stone)}i.decks.push({x:-50,z:372,r:0,w:15.5,d:15.5,Y:()=>v})}{let x=t.pitch,v=[(x[0][0]+x[3][0])/2,(x[0][1]+x[3][1])/2],_=[(x[1][0]+x[2][0])/2,(x[1][1]+x[2][1])/2],E=Math.atan2(_[1]-v[1],_[0]-v[0])*180/Math.PI,A=Math.hypot(_[0]-v[0],_[1]-v[1]),N=Math.hypot(x[3][0]-x[0][0],x[3][1]-x[0][1]),F=(v[0]+_[0])/2,C=(v[1]+_[1])/2,z=a(F,C).at(F,0,C,E),X=e(F,C)+.05,Z=(ft,dt,pt,yt)=>z.poly([[ft-pt/2,X,dt+yt/2],[ft+pt/2,X,dt+yt/2],[ft+pt/2,X,dt-yt/2],[ft-pt/2,X,dt-yt/2]],ct.flat,[.75,.77,.72]),$=A>=N?A:N,k=A>=N,H=(k?A:N)/2-1.5,nt=(k?N:A)/2-1.5;!k&&z.at(F,0,C,E+90),Z(0,nt,H*2,.12),Z(0,-nt,H*2,.12),Z(H,0,.12,nt*2),Z(-H,0,.12,nt*2),Z(0,0,.12,nt*2);for(let ft of[-1,1]){for(let dt of[-2.8,2.8])z.post(ft*H,dt,X,X+2.3,.06,ct.metal,xt.white2,6);z.bar([ft*H,X+2.3,-2.8],[ft*H,X+2.3,2.8],.06,ct.metal,xt.white2,6);for(let dt=0;dt<9;dt++){let pt=-2.8+dt*.7;z.bar([ft*H,X+2.3,pt],[ft*(H+1.4),X,pt],.012,ct.rope,xt.white2,3)}}let Y=a(-88,180).at(-88,0,180,8),it=e(-88,180)+.06;for(let ft of[-1,1])Y.post(ft*8.6,0,it,it+3.3,.09,ct.metal,xt.metal,6),Y.box(ft*8.1,it+2.8,0,.06,1.05,1.7,ct.flat,xt.white2),Y.bar([ft*7.9,it+3,-.23],[ft*7.9,it+3,.23],.02,ct.metal,xt.redm,4);for(let[ft,dt,pt,yt]of[[0,4.6,17,.07],[0,-4.6,17,.07],[8.5,0,.07,9.2],[-8.5,0,.07,9.2],[0,0,.07,9.2]])Y.poly([[ft-pt/2,it,dt+yt/2],[ft+pt/2,it,dt+yt/2],[ft+pt/2,it,dt-yt/2],[ft-pt/2,it,dt-yt/2]],ct.flat,[.75,.77,.72])}{let x=[[.75,.75,.74],[.12,.12,.13],[.4,.42,.44],[.45,.05,.04],[.06,.12,.28],[.62,.6,.55],[.8,.8,.8]],v=(_,E,A)=>{let N=a(_,E).at(_,0,E,A),F=e(_,E)+.04,C=x[Math.floor(s()*7)],z=s()<.35?.25:0;N.box(0,F+.28,0,1.78,.55+z*.4,4.2+z,ct.metal,C);let X=[[-.8,F+.83+z*.4,1.15],[.8,F+.83+z*.4,1.15],[.8,F+.83+z*.4,-1.75-z*.3],[-.8,F+.83+z*.4,-1.75-z*.3]],Z=[[-.66,F+1.42+z,.45],[.66,F+1.42+z,.45],[.66,F+1.42+z,-1.35-z],[-.66,F+1.42+z,-1.35-z]];for(let $=0;$<4;$++){let k=($+1)%4;N.poly([X[$],X[k],Z[k],Z[$]],ct.glass,[.03,.04,.05])}N.poly(Z,ct.metal,C);for(let $ of[-.82,.82])for(let k of[-1.35,1.3]){N.bar([$-.11,F+.31,k],[$+.11,F+.31,k],.32,ct.dark,[.03,.03,.03],10);let H=Math.sign($),nt=10,Q=[];for(let Y=0;Y<nt;Y++){let it=Y/nt*6.2832*-H;Q.push([$+.11*H,F+.31+Math.sin(it)*.32,k+Math.cos(it)*.32])}N.poly(Q,ct.dark,[.1,.1,.1])}};for(let[_,E,A]of[[-121,-206,-154],[-104,-206,-154],[-98,-206,-154],[-86,-204,-153],[-80,-204,-153],[-69,-200,-160]])for(let N=E;N<=A;N+=2.7){let F=a(N,_).at(N,0,_,-3),C=e(N,_)+.045;F.poly([[-.06,C,2.4],[.06,C,2.4],[.06,C,-2.4],[-.06,C,-2.4]],ct.flat,[.72,.71,.66]),s()<(_<-90?.42:.2)&&N<A-1&&v(N+1.35,_,-3+(s()<.5?180:0))}for(let _=76;_<166;_+=2.8)s()<.42&&v(104.6+(_-76)*.05,_,90+(s()<.5?180:0));for(let[_,E,A]of[[146,60,20],[176,140,-15],[150,28,25],[205,240,-20]])v(_,E,A)}for(let x of t.L){if(x.c!=="stone"&&x.id!=="servicio"&&x.id!=="camp1"&&x.id!=="camp2"&&x.id!=="acceso")continue;let v=5,_=0;for(let E=0;E<x.p.length-1;E++){let A=x.p[E],N=x.p[E+1],F=Math.hypot(N[0]-A[0],N[1]-A[1]);for(;v<_+F;){let C=(v-_)/F,z=Math.round(v/15)%2?1:-1,X=-(N[1]-A[1])/F*z,Z=(N[0]-A[0])/F*z,$=A[0]+(N[0]-A[0])*C+X*(x.w/2+.45),k=A[1]+(N[1]-A[1])*C+Z*(x.w/2+.45);if(i.lvAt($,k)<e($,k)-.05){let H=a($,k).at($,0,k,0),nt=e($,k);i.posts.push([$,k]),H.post(0,0,nt,nt+2.35,.045,ct.metal,[.05,.05,.05],5),H.box(0,nt+2.35,0,.22,.26,.22,ct.lamp,[1,.72,.36]),H.box(0,nt+2.61,0,.32,.06,.32,ct.metal,[.05,.05,.05]),o($,nt+2.4,k,.85,8)}v+=15}_+=F}}let S=(x,v,_)=>{let E=!1;for(let A=0,N=x.length-1;A<x.length;N=A++)x[A][1]>_!=x[N][1]>_&&v<(x[N][0]-x[A][0])*(_-x[A][1])/(x[N][1]-x[A][1])+x[A][0]&&(E=!E);return E},O=(x,v,_)=>{for(let E of t.B)if(Math.hypot(E.x-x,E.z-v)<Math.hypot(E.w,E.d)/2+_)return!1;for(let E of t.pools)for(let A=0;A<E.p.length;A+=2)if(Math.hypot(E.p[A]-x,E.p[A+1]-v)<_+2.5)return!1;for(let E of t.L)for(let A=0;A<E.p.length-1;A++){let N=E.p[A],F=E.p[A+1],C=F[0]-N[0],z=F[1]-N[1],X=Math.max(0,Math.min(1,((x-N[0])*C+(v-N[1])*z)/(C*C+z*z||1)));if(Math.hypot(N[0]+C*X-x,N[1]+z*X-v)<E.w/2+_)return!1}return i.treeFree(x,v,_)&&i.lvAt(x,v)<e(x,v)-.1},M=t.G[1],I=0,m=[[.7,.2,.05],[.1,.28,.45],[.12,.36,.2],[.72,.5,.08],[.4,.42,.42],[.55,.1,.1]];for(let x=0;x<900&&I<26;x++){let v=50+s()*62,_=226+s()*104;if(!S(M,v,_)||!O(v,_,2.2))continue;let E=a(v,_).at(v,0,_,s()*360),A=e(v,_),N=m[Math.floor(s()*6)],F=1.25+s()*.7;E.cone(F,A,1.25+F*.2,ct.canvas,N,8,0,0,0,6.2832,-.75),I++,i.extra.push([v,_,F+1])}let w=0;for(let x of[t.G[0],t.G[1],t.G[5],t.G[8]])for(let v=0;v<60;v++){let _=x.map(z=>z[0]),E=x.map(z=>z[1]),A=Math.min(..._)+s()*(Math.max(..._)-Math.min(..._)),N=Math.min(...E)+s()*(Math.max(...E)-Math.min(...E));if(x===t.G[5]||w>46||!S(x,A,N)||!O(A,N,1.8)||i.extra.some(z=>Math.hypot(z[0]-A,z[1]-N)<z[2]+2.5))continue;let F=a(A,N).at(A,0,N,s()*180),C=e(A,N);F.box(0,C+.7,0,1.8,.06,.75,ct.wood,xt.plank);for(let z of[-1,1])F.box(0,C+.42,z*.72,1.8,.05,.28,ct.wood,xt.plank),F.box(z*.7,C,0,.09,.7,.6,ct.wood,xt.wood);i.extra.push([A,N,1.6]),w++}for(let[x,v]of[[63,-26],[64,-18],[69,-22],[72,-8],[70,-1],[62,-3],[58,3],[53,2],[73,-15]]){if(i.lvAt(x,v)>e(x,v)-.1||i.poolAt(x,v)||!i.treeFree(x,v,1))continue;let _=a(x,v).at(x,0,v,s()*90);h(_,0,e(x,v)+.02,0,!0)}R(a(66,-8).at(0,0,0,0),[56,e(56,-8)+3.6,-8],[83,e(83,-14)+3.4,-14],.7,30,.6),R(a(66,-8).at(0,0,0,0),[62,e(62,8)+3.6,8],[83,e(83,0)+3.4,0],.6,24,.6);let U=Ae+"in vec3 nrm,col;in vec2 suv;in float mt;out vec3 vW,vN,vC;out vec2 vU;flat out int vM;void main(){vW=position;vN=nrm;vC=col;vU=suv;vM=int(mt+.5);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",G=Ae+je+`uniform sampler2D tStraw,tRok;in vec3 vW,vN,vC;in vec2 vU;flat in int vM;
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
 if(gl>0.){vec3 r=reflect(-v,n);float F=.04+.6*pow(1.-sat(dot(n,v)),5.);c+=skyC(vec3(r.x,abs(r.y),r.z))*F*gl*ao;c+=uSunC*pow(sat(dot(r,uSun)),220.)*s*gl*.6;if(vM==13)c+=vec3(1.,.55,.22)*uNight*.55*step(.45,h12(floor(vW.xz*.31)+floor(vW.y*.35)));}
 if(pool)c=through(c,vW,lv);else if(vW.y<uCamL||uWet>.5)c=through(c,vW,max(uCamL,vW.y+.0001));fin(c,vW,1.);}`.replace("uniform sampler2D tStraw",`uniform vec4 uPools[${V.length}];float vBase(vec3 p){return 1.2+max(p.x-150.,0.)*.12;}float uPoolL(vec3 p){float b=1e9,l=-99.;for(int i=0;i<${V.length};i++){float d=distance(p.xz,uPools[i].xy);if(d<b){b=d;l=uPools[i].z;}}return l;}uniform sampler2D tStraw`),q=new fe({glslVersion:Le,vertexShader:U,fragmentShader:G,side:Ee,uniforms:Object.assign({tStraw:{value:i.tex.straw},tRok:{value:i.tex.rock},uPools:{value:V.map(x=>{let v=0,_=0,E=x.p.length/2;for(let A=0;A<E;A++)v+=x.p[A*2]/E,_+=x.p[A*2+1]/E;return new oe(v,_,x.lv,0)})}},i.U)}),T=i.depthMat("precision highp float;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}"),P=0;for(let x in r){let v=r[x];if(!v.n)continue;let _=new ii(new Float32Array(v.v),12),E=new be;E.setAttribute("position",new Ye(_,3,0)),E.setAttribute("nrm",new Ye(_,3,3)),E.setAttribute("suv",new Ye(_,2,6)),E.setAttribute("col",new Ye(_,3,8)),E.setAttribute("mt",new Ye(_,1,11)),E.setIndex(v.i),E.computeBoundingSphere(),P+=v.i.length/3;let A=new de(E,q);A.matrixAutoUpdate=!1,A.renderOrder=.5,i.scene.add(A);for(let N of[i.shadowNear,i.shadowFar]){let F=new de(E,T);F.matrixAutoUpdate=!1,N.add(F)}}i.lights=n,i.buildTris=P;{let _=document.createElement("canvas");_.width=1120,_.height=1280;let E=_.getContext("2d");E.fillStyle="#000",E.fillRect(0,0,1120,1280),E.globalCompositeOperation="lighter";for(let N of n){let F=N[4]*1.35,C=N[0]+560,z=N[2]+640,X=E.createRadialGradient(C,z,0,C,z,F),Z=Math.min(1,N[3]*.62);X.addColorStop(0,`rgba(255,255,255,${Z})`),X.addColorStop(.25,`rgba(255,255,255,${Z*.62})`),X.addColorStop(.6,`rgba(255,255,255,${Z*.2})`),X.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=X,E.fillRect(C-F,z-F,F*2,F*2)}let A=new Is(_);A.flipY=!1,A.minFilter=A.magFilter=ge,A.generateMipmaps=!1,i.U.uLamp.value=A}}function Ch(i){let{U:t,tex:e}=i,n={},s=(g,p,B,V,S,O,M,I={})=>{let m=new li;m.setAttribute("position",new Te(B,3)),m.setIndex(V);let w=new Float32Array(g*4),U=99,G=()=>(U=U*16807%2147483647)/2147483647;for(let P=0;P<g;P++)w.set([G()*p,G()*p,G(),G()],P*4);m.setAttribute("io",new Ti(w,4)),m.instanceCount=g;let q=new fe(Object.assign({glslVersion:Le,vertexShader:Ae+S,fragmentShader:Ae+je+O,side:Ee,uniforms:Object.assign({uH:{value:i.hTex},uLv:{value:i.lTex},tMask:{value:e.mask},tCore:{value:e.ground},uLn:{value:p}},t)},I)),T=new de(m,q);return T.frustumCulled=!1,T.renderOrder=M,T.matrixAutoUpdate=!1,i.scene.add(T),T},r=[],a=[];for(let g=0;g<5;g++){let p=g*1.31,B=Math.cos(p),V=Math.sin(p),S=Math.cos(g*2.4)*.055*g,O=Math.sin(g*2.4)*.055*g,M=r.length/3,I=.0075;r.push(S-B*I,0,O-V*I,S+B*I,0,O+V*I,S+V*.03-B*I*.7,.55,O-B*.03-V*I*.7,S+V*.03+B*I*.7,.55,O-B*.03+V*I*.7,S+V*.09,1,O-B*.09),a.push(M,M+1,M+2,M+1,M+3,M+2,M+2,M+3,M+4)}let o=i.phone?17:26;n.grass=s(i.phone?6e3:26e3,o,r,a,`in vec4 io;uniform sampler2D uH,uLv,tMask,tCore;uniform vec4 uBx;uniform vec2 uBh;uniform float uLn;out vec3 vW,vC;out float vY;void main(){vec2 b=io.xy+uLn*floor((uCam.xz-io.xy)/uLn+.5);{vec2 q=b-uBx.xy;if(abs(dot(q,uBx.zw))<uBh.x&&abs(dot(q,vec2(-uBx.w,uBx.z)))<uBh.y){gl_Position=vec4(2.,2.,2.,1.);vY=0.;vW=vC=vec3(0.);return;}}vec2 u=cuv(b);vec3 m=textureLod(tMask,u,0.).rgb;float d=distance(b,uCam.xz),k=smoothstep(uLn*.5,uLn*.36,d);
   float g=step(.30+.5*io.z,m.b)*step(m.r,.47)*step(m.g,.46)*step(textureLod(uLv,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r,textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r-.12);float h=(.035+.045*io.w)*(1.+.7*smoothstep(.6,.85,vn(b*.35)))*k*g;if(h<.01||abs(uCam.y-textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r)>9.){gl_Position=vec4(2.,2.,2.,1.);return;}
   float a=io.z*6.283;vec3 p=position;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz*(1.+h*3.);p.y*=h;float w=sin(uTime*1.9+b.x*.8+b.y*.5)*.5+sin(uTime*3.1+b.x*2.)*.2;p.xz+=vec2(.7,.3)*w*.35*position.y*position.y*h;
   vW=vec3(b.x+p.x,textureLod(uH,vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.),0.).r+p.y-.005,b.y+p.z);vC=lin(textureLod(tCore,u,2.).rgb);vC=(vC*vec3(.88,1.26,.52)+vec3(.006,.016,0.))*mix(vec3(.85,.95,.8),vec3(1.3,1.18,.9),io.w);vY=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,"in vec3 vW,vC;in float vY;void main(){vec3 n=vec3(0.,1.,0.);float s=shadow(vW,n,1.4);float sky=textureLod(uCanopy,cuv(vW.xz),0.).g;vec3 v=normalize(uCam-vW);float bk=pow(sat(dot(-v,uSun)),4.);vec3 a=vC*mix(.62,1.42,vY);vec3 c=a*uSunC*.3183*s*(uSun.y*.9+.18+bk*1.1*vY)+a*uUp*mix(.30,1.,sky)*mix(.55,1.,vY)+a*lamps(vW);fin(c,vW,1.);}",1.5);{let g=i.J.pools[1].p.flat(),p=g.length/2,B=0,V=0,S=0,O=0,M=0;for(let T=0;T<p;T++)B+=g[T*2]/p,V+=g[T*2+1]/p;for(let T=0;T<p;T++){let P=g[T*2]-B,x=g[T*2+1]-V;S+=P*P,O+=x*x,M+=P*x}let I=.5*Math.atan2(2*M,S-O),m=Math.cos(I),w=Math.sin(I),U=0,G=0;for(let T=0;T<p;T++)U=Math.max(U,Math.abs((g[T*2]-B)*m+(g[T*2+1]-V)*w)),G=Math.max(G,Math.abs(-(g[T*2]-B)*w+(g[T*2+1]-V)*m));let q=n.grass.material.uniforms;q.uBx={value:new oe(B,V,m,w)},q.uBh={value:new Qt(U+.45,G+.45)}}let l=[],c=[];for(let g=0;g<4;g++){let p=g*1.7,B=Math.cos(p),V=Math.sin(p),S=l.length/3;for(let O=0;O<=5;O++){let M=.022*(1-O/6.5);if(l.push(-B*M+Math.cos(g*2.1)*.09,O/5,-V*M+Math.sin(g*2.1)*.09,B*M+Math.cos(g*2.1)*.09,O/5,V*M+Math.sin(g*2.1)*.09),O<5){let I=S+O*2;c.push(I,I+1,I+2,I+1,I+3,I+2)}}}n.weed=s(i.phone?1800:6500,i.phone?30:46,l,c,`in vec4 io;uniform sampler2D uH,uLv,tCore;uniform vec3 uPl[9];uniform float uLn;uniform vec2 uFlow;out vec3 vW,vC;out float vY,vL;void main(){vec2 b=io.xy+uLn*floor((uCam.xz-io.xy)/uLn+.5);vec2 q=vec2((b.x+560.5)/1121.,(b.y+640.5)/1281.);float y=textureLod(uH,q,0.).r,l=textureLod(uLv,q,0.).r;float d=l-y;vec3 col=lin(textureLod(tCore,cuv(b),1.).rgb);float g=smoothstep(.015,.05,col.g-col.r)*step(.45,d)*step(l,20.)*step(-20.,l);float h=min(.35+.75*io.w,d*.62)*g*smoothstep(uLn*.5,uLn*.42,distance(b,uCam.xz));for(int i=0;i<9;i++)if(distance(b,uPl[i].xy)<uPl[i].z)h=0.;
   if(h<.05){gl_Position=vec4(2.,2.,2.,1.);return;}float a=io.z*6.283,t=position.y;vec3 p=position;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;float w=sin(uTime*1.5-t*3.2+b.x*.9+b.y*.7);p.xz+=(uFlow*(.75+.25*w)+vec2(-uFlow.y,uFlow.x)*w*.25)*h*t*t*.95;p.y=t*h*(1.-.22*t);vW=vec3(b.x+p.x,y+p.y-.02,b.y+p.z);vC=mix(vec3(.045,.105,.020),vec3(.10,.17,.035),io.w)*(.55+.75*t);vY=t;vL=l;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,"in vec3 vW,vC;in float vY,vL;void main(){vec3 n=vec3(0.,1.,0.);float s=shadow(vW,n,1.2);float sky=textureLod(uCanopy,cuv(vW.xz),0.).g;vec3 c=vC*(uSunC*.3183*s*sunIn(vW,vL)*1.05+uUp*mix(.35,1.,sky)*exp(-max(vL-vW.y,0.)*.1)+lamps(vW));fin(through(c,vW,vL),vW,1.);}",1.6),n.weed.material.uniforms.uPl={value:Array.from({length:9},(g,p)=>{let B=i.J.pools[p]?.p.flat();if(!B)return new rt(0,0,-1);let V=1e9,S=-1e9,O=1e9,M=-1e9;for(let I=0;I<B.length;I+=2)V=Math.min(V,B[I]),S=Math.max(S,B[I]),O=Math.min(O,B[I+1]),M=Math.max(M,B[I+1]);return new rt((V+S)/2,(O+M)/2,Math.hypot(S-V,M-O)/2+.5)})},n.weed.material.uniforms.uFlow={value:new Qt(.3,.5)};let u=[-.5,0,0,-.18,.16,0,-.18,-.14,0,.25,.1,0,.25,-.08,0,.5,.13,0,.5,-.12,0,.32,0,0],f=[0,2,1,1,2,3,2,4,3,3,4,7,3,7,5,4,6,7],h=i.fish,d=new li;d.setAttribute("position",new Te(u,3)),d.setIndex(f),d.setAttribute("io",new Ti(h.a,4)),d.setAttribute("id",new Ti(h.b,4)),d.instanceCount=h.n;let y=new fe({glslVersion:Le,side:Ee,uniforms:Object.assign({},t),vertexShader:Ae+`in vec4 io,id;out vec3 vW;out vec2 vP;out float vL,vS;void main(){vec3 p=position;float s=id.w;float t=uTime*(.6+.5*fract(s*7.3))+s*50.;p.z+=sin(uTime*(7.+4.*fract(s*3.7))-p.x*5.+s*30.)*.09*(p.x+.35);vec2 f=id.xy,sd=vec2(-f.y,f.x);p*=.13+.15*fract(s*5.1);float yaw=sin(t*.7)*.35;vec2 h=-f*cos(yaw)+sd*sin(yaw);vec2 w=vec2(-h.y,h.x);/* nose into the current */
   vec3 c=io.xyz;c.xz+=sd*sin(t*.5)*.7+f*sin(t*.31+s*9.)*.9;c.y+=sin(t*.43)*.10;vW=vec3(c.x-h.x*p.x+w.x*p.z,c.y+p.y,c.z-h.y*p.x+w.y*p.z);vP=position.xy;vL=io.w;vS=s;gl_Position=distance(vW,uCam)>70.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:Ae+je+"in vec3 vW;in vec2 vP;in float vL,vS;void main(){float k=smoothstep(-.10,.12,vP.y);vec3 a=mix(vec3(.55,.60,.58),fract(vS*3.1)<.3?vec3(.30,.20,.07):vec3(.13,.17,.14),k);float s=shadow(vW,vec3(0.,1.,0.),0.);vec3 c=a*(uSunC*.3183*s*sunIn(vW,vL)*.8+uUp*.75+lamps(vW));fin(through(c,vW,vL),vW,1.);}"}),R=new de(d,y);R.frustumCulled=!1,R.renderOrder=1.55,i.scene.add(R),n.fish=R,n.route=new de(new be,new fe({glslVersion:Le,transparent:!0,depthWrite:!1,side:Ee,uniforms:Object.assign({},t),vertexShader:Ae+"in vec2 ru;out vec2 vR;out vec3 vW;void main(){vR=ru;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position.z-=.0006*gl_Position.w;}",fragmentShader:Ae+je+"uniform float uA;in vec2 vR;in vec3 vW;void main(){float e=abs(vR.x);float a=smoothstep(1.,.82,e);float ch=smoothstep(.12,.0,abs(fract(vR.y*.22-uTime*.55-e*.18)-.5)-.10);vec3 c=mix(vec3(.93,.42,.12),vec3(1.,.93,.80),ch*.85*(1.-e*.5));c=mix(vec3(1.),c,smoothstep(.98,.72,e));oC=vec4(c,a*uA);}"})),n.routeX=new de(n.route.geometry,n.route.material.clone()),Object.assign(n.routeX.material.uniforms,t),n.routeX.material.depthFunc=ji,n.route.material.uniforms.uA={value:.95},n.routeX.material.uniforms.uA={value:.5};for(let g of[n.route,n.routeX])g.renderOrder=22,g.visible=!1,g.frustumCulled=!1,g.matrixAutoUpdate=!1,i.scene.add(g);return n}var Li=(i,t=1)=>new rt(i[0]*t,i[1]*t,i[2]*t),Rh=(i,t)=>{let e=i*Math.PI/180,n=t*Math.PI/180;return new rt(Math.sin(e)*Math.cos(n),Math.sin(n),-Math.cos(e)*Math.cos(n))},H0={day:{az:152,el:53,sun:[3.75,3.35,2.8],up:[.56,.65,.79],dn:[.21,.2,.13],zen:[.045,.17,.6],hor:[.36,.56,.82],glow:[.9,.8,.6],fog:[.38,.54,.76],fogK:17e-5,exp:1.32,night:0},gold:{az:250,el:19,sun:[4.5,2.85,1.42],up:[.38,.46,.64],dn:[.2,.15,.08],zen:[.075,.17,.44],hor:[.78,.58,.42],glow:[2.2,1.1,.4],fog:[.56,.47,.4],fogK:12e-5,exp:1.42,night:.12},night:{az:215,el:46,sun:[.115,.15,.215],up:[.018,.028,.05],dn:[.006,.007,.008],zen:[.004,.008,.022],hor:[.016,.026,.046],glow:[.02,.03,.045],fog:[.012,.019,.032],fogK:22e-5,exp:2,night:1}};function Ih(i){let{U:t,scene:e,renderer:n}=i,s=2048,r=i.phone?2048:3072,a=I=>{let m=new Pn(I,I,ui);return m.format=hn,m.compareFunction=os,m.minFilter=m.magFilter=ge,new He(I,I,{format:Ri,type:Je,depthTexture:m,generateMipmaps:!1,minFilter:Re,magFilter:Re})},o=a(s),l=a(r),c=new oi,u=new oi,f=new ue().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);t.uShN.value=o.depthTexture,t.uShF.value=l.depthTexture;let h=(I,m,w,U)=>{I.updateMatrixWorld(),I.updateProjectionMatrix(),n.setRenderTarget(m),n.clear(!0,!0,!1),n.render(w,I),n.setRenderTarget(null),U.multiplyMatrices(f,I.projectionMatrix).multiply(I.matrixWorldInverse)},d=(I,m,w,U)=>{I.left=I.bottom=-w,I.right=I.top=w,I.near=1,I.far=U*2,I.up.set(0,1,0),I.position.copy(m).addScaledVector(t.uSun.value,U),I.lookAt(m)},y={x:1e9,y:0,z:0,R:0},R=new rt,g=new rt,p=new rt,B=new rt,V={set(I){let m=H0[I];V.name=I,t.uSun.value.copy(Rh(m.az,m.el)),t.uSunC.value.copy(Li(m.sun)),t.uUp.value.copy(Li(m.up)),t.uDn.value.copy(Li(m.dn)),t.uZen.value.copy(Li(m.zen)),t.uHor.value.copy(Li(m.hor)),t.uGlow.value.copy(Li(m.glow)),t.uFogC.value.copy(Li(m.fog)),t.uFog.value=m.fogK,t.uExp.value=m.exp,t.uNight.value=m.night,t.uMoon.value.copy(Rh(215,46));let w=I==="night"?.03:I==="gold"?.62:1;t.uWs.value.set(.006*w,.15*w,.19*w),V.far(),y.R=0},far(){d(u,R.set(0,10,0),880,1100),t.uTx.value.y=1760/r,t.uMF.value.identity(),h(u,l,i.shadowFar,t.uMF.value)},near(I,m,w,U){if(y.R===U&&Math.abs(y.x-I)+Math.abs(y.z-w)<U*.1&&Math.abs(y.y-m)<U*.3)return!1;Object.assign(y,{x:I,y:m,z:w,R:U});let G=2*U/s;t.uTx.value.x=G,d(c,R.set(I,m,w),U,420),c.updateMatrixWorld(),g.setFromMatrixColumn(c.matrixWorld,0),p.setFromMatrixColumn(c.matrixWorld,1);let q=Math.round(R.dot(g)/G)*G-R.dot(g),T=Math.round(R.dot(p)/G)*G-R.dot(p);return R.addScaledVector(g,q).addScaledVector(p,T),d(c,R,U,420),i.plants.shadow(R,g,p,U),h(c,o,i.shadowNear,t.uMN.value),!0},stale(){y.R=0},redo(){y.R=0,V.far()}},S=new be;S.setAttribute("position",new Te([-1,-1,0,3,-1,0,-1,3,0],3));let O=new fe({glslVersion:Le,depthWrite:!1,uniforms:Object.assign({uInv:{value:new ue}},t),vertexShader:Ae+"uniform mat4 uInv;out vec3 vD;void main(){vec4 a=uInv*vec4(position.xy,1.,1.);vD=a.xyz/a.w-uCam;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:Ae+je+`in vec3 vD;void main(){vec3 d=normalize(vD);if(uWet>.5){fin(uWs,uCam+d,1.);return;}vec3 c=skyC(d);
    if(d.y>.015){vec2 p=d.xz/(d.y+.16);float n=fbm(p*1.15+uTime*.0022+3.),n2=fbm(p*3.7-uTime*.003);float k=smoothstep(.50,.80,n*.80+n2*.28)*smoothstep(.015,.16,d.y);float th=smoothstep(.55,.95,n*.8+n2*.28);vec3 cl=uUp*1.02+uSunC*(.20+.12*pow(max(dot(d,uSun),0.),4.))*(1.-.45*th);c=mix(c,cl,k*mix(.86,.35,step(.5,uNight)));}
    if(uNight>.5){vec2 s=vec2(atan(d.z,d.x)*90.,asin(clamp(d.y,-1.,1.))*140.);vec2 i=floor(s),f=fract(s)-.5;vec2 o=(h22(i)-.5)*.7;float b=h12(i+5.);float st=step(.965,b)*smoothstep(.16,.0,length((f-o)*vec2(max(cos(asin(d.y)),.2),1.)))*(.7+.3*sin(uTime*2.+b*900.));c+=vec3(.85,.9,1.)*st*.30*smoothstep(.0,.25,d.y);
      float a=dot(d,uMoon);float disc=smoothstep(.99990,.99993,a);c=mix(c,vec3(.95,.93,.85)*.55*(.8+.35*fbm(d.xy*160.)),disc);c+=vec3(.05,.065,.09)*pow(max(a,0.),260.);}
    else{float a=dot(d,uSun);c+=uSunC*1.6*smoothstep(.99985,.99993,a);}
    fin(c,uCam+d,1.);}`}),M=new de(S,O);return M.frustumCulled=!1,M.renderOrder=10,M.matrixAutoUpdate=!1,e.add(M),V.sky=O,V}var $e=1121,nr=1281;function Ph(i){let{D:t,J:e}=i,n=M=>{let I=new Float32Array($e*nr);for(let m=0;m<nr;m++){let w=0;for(let U=0;U<$e;U++)w+=M[m*$e+U],I[m*$e+U]=w/100}return I},s=n(t.hg),r=n(t.lg),a=M=>{let I=new Uint16Array(M.length);for(let w=0;w<M.length;w++)I[w]=Ts.toHalfFloat(M[w]);let m=new fn(I,$e,nr,Ri,rn);return m.minFilter=m.magFilter=ge,m.needsUpdate=!0,m};i.hTex=a(s),i.lTex=a(r);let o=(M,I,m)=>M<I?I:M>m?m:M;for(let M=560;M<660;M++)for(let I=560;I<640;I++){let m=M*$e+I;r[m]>-20&&(s[m]=Math.max(s[m],r[m]-9.9))}i.hAt=(M,I)=>{let m=o(M+560,0,$e-1.001),w=o(I+640,0,nr-1.001),U=m|0,G=w|0,q=m-U,T=w-G,P=G*$e+U;return(s[P]*(1-q)+s[P+1]*q)*(1-T)+(s[P+$e]*(1-q)+s[P+$e+1]*q)*T},i.lvAt=(M,I)=>{let m=o(M+560,0,$e-1.001),w=o(I+640,0,nr-1.001),U=m|0,G=w|0,q=0,T=0;for(let P of[G*$e+U,G*$e+U+1,(G+1)*$e+U,(G+1)*$e+U+1])r[P]>-20&&(q+=r[P],T++);return T?q/T:-30};let l=[[-640,-150],[-560,-125],[-480,-110],[-400,-80],[-340,-38],[-280,6],[-200,48],[-120,86],[-60,112],[0,136],[60,152],[120,176],[200,205],[300,222],[420,238],[520,262],[640,280]];i.isHill=(M,I)=>{let m=0;for(;m<l.length-2&&l[m+1][0]<I;)m++;let w=l[m],U=l[m+1],G=o((I-w[0])/(U[0]-w[0]),0,1);return M>w[1]+(U[1]-w[1])*G+26};let[c,u]=t.trees,f=new DataView(i.wb,c),h=i.trees={n:u,x:new Float32Array(u),z:new Float32Array(u),h:new Float32Array(u),r:new Float32Array(u),k:new Uint8Array(u),c:new Uint8Array(u*3)};for(let M=0;M<u;M++){let I=M*12;h.x[M]=f.getUint16(I,!0)/40-560,h.z[M]=f.getUint16(I+2,!0)/40-640,h.h[M]=f.getUint8(I+4)/8,h.r[M]=f.getUint8(I+5)/16,h.k[M]=f.getUint8(I+6);for(let G=0;G<3;G++)h.c[M*3+G]=f.getUint8(I+8+G);let m=h.x[M]+50,w=h.z[M]-372,U=Math.hypot(m,w);if(U<14){let G=(12.6+U*.22)/Math.max(U,.1);h.x[M]=-50+m*G,h.z[M]=372+w*G}}for(let M of i.site.L)if(!(M.c==="bridge"||M.walk===!1||M.walk===0))for(let I=1;I<M.p.length;I++){let[m,w]=M.p[I-1],[U,G]=M.p[I],q=U-m,T=G-w,P=q*q+T*T||1;for(let x=0;x<u;x++){if(h.h[x]<2.6)continue;let v=Math.min(M.w/2,1.6)+.35+h.h[x]*.022;if(Math.abs(h.x[x]-m)>Math.abs(q)+v||Math.abs(h.z[x]-w)>Math.abs(T)+v)continue;let _=o(((h.x[x]-m)*q+(h.z[x]-w)*T)/P,0,1),E=h.x[x]-m-q*_,A=h.z[x]-w-T*_,N=Math.hypot(E,A);if(N>=v)continue;let F=Math.sqrt(P),C=N>.05?E/N:-T/F,z=N>.05?A/N:q/F;h.x[x]=m+q*_+C*(v+.05),h.z[x]=w+T*_+z*(v+.05)}}for(let M of i.site.B){if(M.k==="arch"||M.amate)continue;let I=Math.cos(M.r*Math.PI/180),m=Math.sin(M.r*Math.PI/180),w=M.w/2+.9,U=M.d/2+.9;for(let G=0;G<u;G++){let q=h.x[G]-M.x,T=h.z[G]-M.z;if(Math.abs(q)>25||Math.abs(T)>25)continue;let P=q*I+T*m,x=-q*m+T*I;Math.abs(P)>=w||Math.abs(x)>=U||(w-Math.abs(P)<U-Math.abs(x)?P=P<0?-w:w:x=x<0?-U:U,h.x[G]=M.x+P*I-x*m,h.z[G]=M.z+P*m+x*I)}}h.cell=M=>Math.floor((h.z[M]+640)/40)*100+Math.floor((h.x[M]+560)/40);let d=new Map,y=(M,I)=>Math.floor((M+560)/8)+Math.floor((I+640)/8)*200;for(let M=0;M<u;M++){let I=y(h.x[M],h.z[M]);(d.get(I)||d.set(I,[]).get(I)).push(M)}let R=(M,I,m,w)=>{for(let U=-m;U<=m;U+=8)for(let G=-m;G<=m;G+=8){let q=d.get(y(M+U,I+G));if(q){for(let T of q)if(w(T)===!1)return!1}}return!0},g=M=>M===9||M===10||M===12||M===13;i.trunk=M=>g(h.k[M])||h.h[M]<2.6?0:.16+h.h[M]*.022,i.treeFree=(M,I,m)=>R(M,I,8,w=>Math.hypot(h.x[w]-M,h.z[w]-I)>m+(i.trunk(w)||h.r[w]*.55)),i.topAt=(M,I)=>{let m=0;return R(M,I,8,w=>{Math.hypot(h.x[w]-M,h.z[w]-I)<h.r[w]&&(m=Math.max(m,h.h[w]))}),m};let p=(M,I,m)=>{let w=!1;for(let U=0,G=M.length-2;U<M.length;G=U,U+=2)M[U+1]>m!=M[G+1]>m&&I<(M[G]-M[U])*(m-M[U+1])/(M[G+1]-M[U+1])+M[U]&&(w=!w);return w};i.poolAt=(M,I)=>{for(let m of e.pools)if(p(m.p,M,I)){for(let w of m.isl)if(Math.hypot(M-w[0],I-w[1])<w[2])return null;return m}return null};let B=(M,I,m)=>{let w=Math.cos(M.r*Math.PI/180),U=Math.sin(M.r*Math.PI/180),G=I-M.x,q=m-M.z;return[G*w+q*U,-G*U+q*w]},V=M=>M.k==="tile"&&M.open||M.k==="thatch"&&!M.bamboo||M.k==="palapa"&&!M.rooms||M.k==="tent";i.under=(M,I,m=1e9)=>{let w=i.hAt(M,I),U=-30,G=i.poolAt(M,I);if(G)U=G.lv,w=G.y-G.d;else{let q=i.lvAt(M,I);q>-20&&q>w&&(U=q)}for(let q of i.decks){let T=B(q,M,I);if(Math.abs(T[0])<q.w/2&&Math.abs(T[1])<q.d/2){let P=q.Y(T[0]);m>P-.9&&P>w&&(w=P,U=-30)}}for(let q of i.site.B){if(Math.abs(q.x-M)>30||Math.abs(q.z-I)>30)continue;let T=B(q,M,I);V(q)&&Math.abs(T[0])<q.w/2&&Math.abs(T[1])<q.d/2?(w=Math.max(w,q.y+(q.k==="tent"?0:.18)),U=-30):q.k==="fan"&&T[0]>-.5&&Math.hypot(T[0],T[1])<q.w/2?(w=Math.max(w,q.y+.16),U=-30):q.k==="bell"&&Math.abs(T[0]-1.6)<q.w/2+2.1&&Math.abs(T[1])<q.d/2+.7&&(w=Math.max(w,q.y+.24))}return{g:w,w:U}},i.wall=(M,I,m=0,w)=>i.solids.find(U=>{if(U===w||Math.abs(U.x-M)>40||Math.abs(U.z-I)>40)return!1;let G=B(U,M,I);return U.k==="palapa"?Math.hypot(G[0],G[1])<U.w/2-1.6+m:Math.abs(G[0])<U.w/2+m&&Math.abs(G[1])<U.d/2+m}),i.blocked=(M,I,m=.35)=>{for(let w of i.solids){if(Math.abs(w.x-M)>40||Math.abs(w.z-I)>40)continue;let U=B(w,M,I);if(w.k==="palapa"?Math.hypot(U[0],U[1])<w.w/2-1.6+m:Math.abs(U[0])<w.w/2+m&&Math.abs(U[1])<w.d/2+m)return!0}return i.amate&&Math.hypot(i.amate.x-M,i.amate.z-I)<1.5+m?!0:!R(M,I,8,w=>{let U=i.trunk(w);return!U||Math.hypot(h.x[w]-M,h.z[w]-I)>U+m})},i.free=(M,I,m)=>{for(let w=0;w<60;w+=1)for(let U=0;U<Math.max(1,w*4);U++){let G=U/Math.max(1,w*4)*6.2832+.7,q=M+Math.cos(G)*w,T=I+Math.sin(G)*w;if(Math.abs(q)>555||Math.abs(T)>635||i.blocked(q,T,.6))continue;let P=i.under(q,T);if(m?P.w-P.g>1.1:P.w<-20)return[q,T]}return[M,I]};let S=t.cl,O=S.length/4;i.river={n:O,at(M){let I=o(M/2,0,O-1.001),m=I|0,w=I-m,U=G=>S[m*4+G]*(1-w)+S[m*4+4+G]*w;return{x:U(0),z:U(1),l:U(2),w:U(3)}},len:(O-1)*2,near(M,I){let m=1e9,w=0;for(let U=0;U<O;U++){let G=(S[U*4]-M)**2+(S[U*4+1]-I)**2;G<m&&(m=G,w=U)}return[w*2,Math.sqrt(m)]}};{let M=i.phone?170:340,I=new Float32Array(M*4),m=new Float32Array(M*4),w=77,U=0,G=0,q=()=>(w=w*16807%2147483647)/2147483647;for(;U<M&&G++<4e3;){let T=10+q()*(i.river.len-60),P=(q()-.5)*1.3,x=2+Math.floor(q()*7);for(let v=0;v<x&&U<M;v++){let _=T+(q()-.5)*5,E=i.river.at(_),A=i.river.at(_+3),N=A.x-E.x,F=A.z-E.z,C=Math.hypot(N,F)||1;N/=C,F/=C;let z=P*E.w*.8+(q()-.5)*2,X=E.x-F*z,Z=E.z+N*z,$=i.hAt(X,Z),k=i.lvAt(X,Z);k<-20||k-$<.8||(I.set([X,$+.25+(k-$-.55)*Math.pow(q(),1.5),Z,k],U*4),m.set([N,F,0,q()],U*4),U++)}}i.fish={a:I,b:m,n:U}}}function Lh(i){let t=[],e=[],n=[],s=(c,u)=>(t.push(c),e.push(u),n.push([]),t.length-1),r=(c,u,f=1)=>{let h=Math.hypot(t[c]-t[u],e[c]-e[u])*f;n[c].push([u,h]),n[u].push([c,h])},a=(c,u,f,h,d)=>{let y=Math.ceil(Math.hypot(f-c,h-u)/.8);for(let R=0;R<=y;R++){let g=c+(f-c)*R/y,p=u+(h-u)*R/y,B=i.under(g,p);if(B.w>-20&&B.w-B.g>.05&&R&&R<y||i.wall(g,p,.25,d))return!0}return!1},o=[];i.site.L.forEach((c,u)=>{if(c.walk===!1||c.walk===0)return;let f=-1;for(let h=0;h<c.p.length;h++){let d=c.p[h];if(h){let y=c.p[h-1],R=Math.max(1,Math.ceil(Math.hypot(d[0]-y[0],d[1]-y[1])/5));for(let g=1;g<=R;g++){let p=s(y[0]+(d[0]-y[0])*g/R,y[1]+(d[1]-y[1])*g/R);o[p]=[u,c.w],a(t[f],e[f],t[p],e[p])||r(f,p),f=p}}else f=s(d[0],d[1]),o[f]=[u,c.w]}});for(let c=0;c<t.length;c++)for(let u=c+1;u<t.length;u++)o[c][0]!==o[u][0]&&Math.hypot(t[c]-t[u],e[c]-e[u])<Math.max(4,(o[c][1]+o[u][1])/2+1.5)&&!a(t[c],e[c],t[u],e[u])&&r(c,u,1.05);let l=(c,u)=>{let f=[];for(let y=0;y<t.length;y++){let R=Math.hypot(t[y]-c,e[y]-u);R<110&&f.push([R,y])}f.sort((y,R)=>y[0]-R[0]);let h=[],d=i.wall(c,u);for(let y of f){if(h.length>5)break;a(c,u,t[y[1]],e[y[1]],d)||h.push(y)}return h.length?h:f.slice(0,1)};return(c,u,f,h)=>{{let m=i.under(c,u);if(m.w>-20&&m.w-m.g>.35){let w=1e9,U=-1;for(let G=0;G<t.length;G++){if(i.site.L[o[G][0]].c==="bridge")continue;let q=Math.hypot(t[G]-c,e[G]-u);q<w&&(w=q,U=G)}U>=0&&(c=t[U],u=e[U])}}let d=l(c,u),y=new Map(l(f,h).map(m=>[m[1],m[0]*1.35])),R=new Float64Array(t.length).fill(1e12),g=new Int32Array(t.length).fill(-1),p=[],B=(m,w)=>{let U=p.length;for(p.push([m,w]);U;){let G=U-1>>1;if(p[G][0]<=m)break;p[U]=p[G],U=G}p[U]=[m,w]},V=()=>{let m=p[0],w=p.pop();if(p.length){let U=0;for(;;){let G=2*U+1;if(G>=p.length||(G+1<p.length&&p[G+1][0]<p[G][0]&&G++,p[G][0]>=w[0]))break;p[U]=p[G],U=G}p[U]=w}return m};for(let m of d){let w=m[0]*1.35;w<R[m[1]]&&(R[m[1]]=w,B(w,m[1]))}let S=1e12,O=-1;for(;p.length;){let[m,w]=V();if(!(m>R[w])){if(m>S)break;y.has(w)&&m+y.get(w)<S&&(S=m+y.get(w),O=w);for(let[U,G]of n[w])m+G<R[U]&&(R[U]=m+G,g[U]=w,B(m+G,U))}}if(O<0)return null;let M=[[f,h]];for(let m=O;m>=0;m=g[m])M.push([t[m],e[m]]);for(M.push([c,u]),M.reverse();M.length>2;){let m=M[M.length-1],w=M[M.length-2],U=Math.ceil(Math.hypot(m[0]-w[0],m[1]-w[1])/.6),G=U;for(let q=1;q<=U;q++){let T=w[0]+(m[0]-w[0])*q/U,P=w[1]+(m[1]-w[1])*q/U,x=i.under(T,P);if(x.w>-20&&x.w>x.g||i.wall(T,P,.2)){G=q-1;break}}if(G===U)break;if(G<1){if(M.pop(),i.under(w[0],w[1]).w<-20)break;continue}M[M.length-1]=[w[0]+(m[0]-w[0])*G/U,w[1]+(m[1]-w[1])*G/U];break}let I=0;for(let m=1;m<M.length;m++)I+=Math.hypot(M[m][0]-M[m-1][0],M[m][1]-M[m-1][1]);return{p:M,len:I,min:Math.max(1,Math.round(I/75))}}}var Oe=(i,t,e)=>i<t?t:i>e?e:i,Sl=i=>Math.atan2(Math.sin(i),Math.cos(i)),Di=1.62;function Dh(i){let t=i.camera,e=i.canvas,n={},s=new Map,r=new rt,a={mode:"map",speed:1,off:[0,0],want:[0,0]},o={x:10,z:-10,y:2,az:.62,el:.62,d:430},l={...o},c=null,u=0,f=0,h=0,d={x:0,z:0,y:0,yaw:0,pitch:0,vy:0,swim:!1,s:0,bob:0,yo:0},y=null,R=null,g=9,p=1900,B=(T,P)=>{let x=Math.cos(T.el),v=[Math.sin(T.az),-Math.cos(T.az)];return P.set(T.x-v[0]*x*T.d,T.y+Math.sin(T.el)*T.d,T.z-v[1]*x*T.d),P},V=(T,P,x)=>{P+=a.off[0],x+=a.off[1];let v=Math.tan(t.fov*Math.PI/360),_=(P/innerWidth*2-1)*v*t.aspect,E=(1-x/innerHeight*2)*v,A=B(T,r),N=Math.sin(T.az),F=Math.cos(T.az),C=Math.sin(T.el),z=Math.cos(T.el),X=[N*z,-C,-F*z],Z=[F,0,N],$=[N*C,z,-F*C],k=[X[0]+Z[0]*_+$[0]*E,X[1]+$[1]*E,X[2]+Z[2]*_+$[2]*E],H=(T.y-A.y)/k[1];return(!(H>0)||H>T.d*3.2)&&(H=T.d*3.2/Math.hypot(...k)),[A.x+k[0]*H,A.z+k[2]*H]},S=T=>{T.x=Oe(T.x,-620,560),T.z=Oe(T.z,-690,680),T.d=Oe(T.d,g,p),T.el=Oe(T.el,.1,Math.PI/2-5e-4)},O=(T,P,x)=>{let v=Oe(o.d*T,g,p);T=v/o.d;let _=V(o,P,x);o.x=_[0]+(o.x-_[0])*T,o.z=_[1]+(o.z-_[1])*T,o.d=v,S(o),c=null},M=(T,P)=>{o.az+=T,o.el+=P,S(o),c=null},I=(T,P)=>{let x=t.fov/innerHeight*Math.PI/180*1.15;d.yaw+=T*x,d.pitch=Oe(d.pitch+P*x,-1.45,1.45),i.touched()},m=null,w=null;e.addEventListener("contextmenu",T=>T.preventDefault()),e.addEventListener("pointerdown",T=>{e.focus({preventScroll:!0}),T.pointerType!=="mouse"&&T.isPrimary&&s.clear();try{e.setPointerCapture(T.pointerId)}catch{}s.set(T.pointerId,{x:T.clientX,y:T.clientY,x0:T.clientX,y0:T.clientY,t:performance.now(),b:T.button,turn:T.button===2||T.button===1||T.shiftKey||T.ctrlKey||T.metaKey}),u=f=0,i.touched(),a.mode==="map"&&(c=null,Object.assign(o,{...l,y:o.y}),s.size===1&&(w={a:V(o,T.clientX,T.clientY)}),m=null)}),e.addEventListener("pointermove",T=>{let P=s.get(T.pointerId);if(!P)return;let x=T.clientX-P.x,v=T.clientY-P.y,_=s.size===2?[...s.values()].map(E=>({...E})):null;if(P.x=T.clientX,P.y=T.clientY,i.touched(),a.mode!=="map"){I(x,v);return}if(s.size===1)if(P.turn)M(x*.0052,v*.0045);else{let E=V(o,T.clientX,T.clientY),A=w.a[0]-E[0],N=w.a[1]-E[1];o.x+=A,o.z+=N,S(o);let F=performance.now(),C=Math.max(F-(w.t||F-16),4)/1e3;w.t=F,u=u*.6+A/C*.4,f=f*.6+N/C*.4}else if(s.size===2){let[E,A]=[...s.values()],[N,F]=_;m||(m={k:null,x:(E.x0+A.x0)/2,y:(E.y0+A.y0)/2});let C=[(E.x+A.x)/2,(E.y+A.y)/2],z=[(N.x+F.x)/2,(N.y+F.y)/2],X=Math.hypot(E.x-A.x,E.y-A.y),Z=Math.hypot(N.x-F.x,N.y-F.y);if(!m.k){let $=[E.x-E.x0,E.y-E.y0],k=[A.x-A.x0,A.y-A.y0],H=Math.hypot(...$),nt=Math.hypot(...k);if(Math.min(H,nt)>4||Math.max(H,nt)>24){let Q=$[1]*k[1]>0&&Math.abs($[1])>Math.abs($[0])*1.4&&Math.abs(k[1])>Math.abs(k[0])*1.4&&Math.abs($[1]-k[1])<Math.max(Math.abs($[1]),Math.abs(k[1]))*.7;m.k=Q?"tilt":"zoom"}}if(m.k==="tilt")M(0,(C[1]-z[1])*.0055);else if(m.k==="zoom"){let $=V(o,z[0],z[1]);O(Z/Math.max(X,1),C[0],C[1]);let k=Sl(Math.atan2(A.y-E.y,A.x-E.x)-Math.atan2(F.y-N.y,F.x-N.x)),H=V(o,C[0],C[1]);o.x+=$[0]-H[0],o.z+=$[1]-H[1];let nt=Math.cos(-k),Q=Math.sin(-k),Y=o.x-$[0],it=o.z-$[1];o.x=$[0]+Y*nt-it*Q,o.z=$[1]+Y*Q+it*nt,o.az-=k,S(o)}}});let U=T=>{let P=s.get(T.pointerId);if(s.delete(T.pointerId),!!P)if(s.size===1){let x=[...s.values()][0];w={a:V(o,x.x,x.y)},u=f=0,m=null}else s.size||((performance.now()-(w?.t||0)>70||P.turn)&&(u=f=0),Math.hypot(T.clientX-P.x0,T.clientY-P.y0)<6&&performance.now()-P.t<350&&P.b===0&&T.type==="pointerup"&&(u=f=0,a.onTap?.(T.clientX,T.clientY)),w=null)};e.addEventListener("pointerup",U),e.addEventListener("pointercancel",U),e.addEventListener("wheel",T=>{if(T.preventDefault(),i.touched(),a.mode!=="map")return;let P=T.deltaMode===1?18:T.deltaMode===2?400:1;if(T.shiftKey&&!T.ctrlKey){M((T.deltaX||T.deltaY)*P*.003,0);return}O(Math.exp(Oe(T.deltaY*P*(T.ctrlKey?.011:.0016),-.6,.6)),T.clientX,T.clientY)},{passive:!1}),e.addEventListener("dblclick",T=>{a.mode==="map"&&O(.5,T.clientX,T.clientY)});let G=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"");addEventListener("keydown",T=>{if(G()||T.metaKey||T.altKey||T.ctrlKey||T.target.closest?.("dialog"))return;let P=T.code;if(!(/Arrow|Space/.test(P)&&T.target.closest?.("#left"))&&/^(Key[WASDQECR]|Arrow|Shift|Space|Equal|Minus|Numpad(Add|Subtract))/.test(P)){if(P==="Space"&&document.activeElement?.tagName==="BUTTON")return;n[P]=1,i.touched(),/Arrow|Space/.test(P)&&T.preventDefault()}}),addEventListener("keyup",T=>{delete n[T.code],T.key==="Shift"&&(delete n.ShiftLeft,delete n.ShiftRight)}),addEventListener("blur",()=>{for(let T in n)delete n[T];s.clear(),y=null,R=null,w=null}),a.flyTo=(T,P,x,v={})=>{let _=v.y??Math.max(i.hAt(T,P),1),E={x:T,z:P,y:_,d:x,az:v.az??o.az,el:v.el??Oe(o.el,.55,.95)};E.az=l.az+Sl(E.az-l.az);let A=Math.hypot(E.x-l.x,E.z-l.z);c={a:{...l},b:E,t:0,T:v.now?.001:Oe(.9+A/420,1,2.6),h:Oe(A*.55,0,420)},Object.assign(o,E),S(o),i.still&&(c.T=.001)},a.fit=(T,P,x={})=>{let v=a.off;a.off=a.want;let _={x:0,z:0,y:2,az:x.az??o.az,el:x.el??.95,d:60},E=Math.tan(21*Math.PI/180),A=innerWidth/innerHeight;for(let Z of T)_.x+=Z[0]/T.length,_.z+=Z[1]/T.length;_.y=Math.max(i.hAt(_.x,_.z),1);let N=new rt,F=()=>{let Z=B(_,N),$=Math.sin(_.az),k=Math.cos(_.az),H=Math.sin(_.el),nt=Math.cos(_.el),Q=1e9,Y=-1e9,it=1e9,ft=-1e9;for(let dt of T){let pt=dt[0]-Z.x,yt=Math.max(i.hAt(dt[0],dt[1]),1)-Z.y,vt=dt[1]-Z.z,Ot=Math.max(pt*$*nt-yt*H-vt*k*nt,1),Gt=((pt*k+vt*$)/(Ot*E*A)+1)/2*innerWidth-a.off[0],Jt=(1-(pt*$*H+yt*nt-vt*k*H)/(Ot*E))/2*innerHeight-a.off[1];Q=Math.min(Q,Gt),Y=Math.max(Y,Gt),it=Math.min(it,Jt),ft=Math.max(ft,Jt)}return[Q,it,Y,ft]},C=[(P[0]+P[2])/2,(P[1]+P[3])/2],z=Math.max(P[2]-P[0],60),X=Math.max(P[3]-P[1],60);for(let Z=0;Z<24;Z++){let $=F(),k=Math.max(($[2]-$[0])/z,($[3]-$[1])/X);_.d=Oe(_.d*Oe(k,.5,2),70,p),$=F();let H=V(_,($[0]+$[2])/2,($[1]+$[3])/2),nt=V(_,C[0],C[1]);_.x+=H[0]-nt[0],_.z+=H[1]-nt[1]}a.off=v,a.flyTo(_.x,_.z,_.d*1.03,{az:_.az,el:_.el,y:_.y})},a.home=()=>innerWidth<innerHeight?a.flyTo(-20,40,980,{az:.5,el:.92,y:2}):a.flyTo(-15,0,640,{az:.62,el:.66,y:2}),a.plan=()=>a.flyTo(-60,20,innerWidth<innerHeight?1500:1180,{az:0,el:Math.PI/2,y:2}),a.isPlan=()=>o.el>1.5,a.north=()=>a.flyTo(o.x,o.z,o.d,{az:0,el:o.el,y:o.y}),a.zoom=T=>a.flyTo(o.x,o.z,Oe(o.d*T,g,p),{az:o.az,el:o.el,y:o.y}),a.walkAt=(T,P,x,v,_)=>{T=Oe(T,-548,548),P=Oe(P,-628,628);let E=i.under(T,P),A=_&&E.w-E.g>.3&&!i.blocked(T,P)?[T,P]:i.free(T,P,_);d.x=A[0],d.z=A[1];let N=i.under(d.x,d.z);d.swim=N.w-N.g>1.1,d.y=d.swim?N.w+.16:N.g+Di,d.yo=0,d.yaw=x===void 0?-l.az:-Math.atan2(x-d.x,-(v-d.z)),d.pitch=_?-.12:-.03,x!==void 0&&Math.hypot(x-d.x,v-d.z)<2&&(d.yaw=-l.az),a.mode="walk",u=f=0,a.onMode?.()},a.walk=()=>{if(a.mode==="map")a.walkAt(l.x,l.z);else{a.mode="walk";let T=i.under(d.x,d.z);d.swim=T.w-T.g>1.1,a.onMode?.()}},a.float=T=>{a.mode="float",d.s=T??12,a.speed=1;let P=i.river.at(d.s),x=i.river.at(d.s+14);d.yaw=-Math.atan2(x.x-P.x,-(x.z-P.z)),d.hd=d.yaw,d.pitch=-.05,a.onMode?.()},a.toMap=()=>{if(a.mode==="map")return;let T=d.x,P=d.z;a.mode="map",Object.assign(l,{x:T,z:P,y:Math.max(i.hAt(T,P),1),az:-d.yaw,el:.35,d:14}),a.flyTo(T,P,170,{az:-d.yaw,el:.7}),a.onMode?.()},a.stick=T=>{y=T,i.touched()},a.press=T=>{R=T,i.touched()},a.state=()=>a.mode==="map"?{x:l.x,z:l.z,az:l.az,d:l.d,el:l.el}:{x:d.x,z:d.z,az:-d.yaw,swim:d.swim,under:a.wet,s:d.s},a.settled=()=>!c,a.goal=o,a.eye=d,a.hit=(T,P)=>V(l,T,P);let q=T=>T<.5?4*T*T*T:1-Math.pow(-2*T+2,3)/2;return a.update=T=>{T=Math.min(T,.05);let P=!1,x=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0),v=(n.KeyW||n.ArrowUp?1:0)-(n.KeyS||n.ArrowDown?1:0);if(a.mode==="map"){if(x||v){let F=o.d*.75*T,C=Math.sin(o.az),z=Math.cos(o.az);o.x+=(z*x+C*v)*F,o.z+=(C*x-z*v)*F,S(o),c=null}if((n.KeyQ||n.KeyE)&&M(((n.KeyE?1:0)-(n.KeyQ?1:0))*T*1.3,0),(n.Equal||n.NumpadAdd)&&O(Math.exp(-T*1.5),innerWidth/2,innerHeight/2),(n.Minus||n.NumpadSubtract)&&O(Math.exp(T*1.5),innerWidth/2,innerHeight/2),!s.size&&Math.hypot(u,f)>o.d*.01){o.x+=u*T,o.z+=f*T;let F=Math.exp(-T*5);u*=F,f*=F,S(o)}else s.size||(u=f=0);if(!c){let F=Math.max(i.hAt(o.x,o.z),1);o.y+=(F-o.y)*(1-Math.exp(-T*2.2))}if(c){c.t+=T/c.T;let F=q(Math.min(c.t,1)),C=c.a,z=c.b;for(let X of["x","z","y","az","el"])l[X]=C[X]+(z[X]-C[X])*F;l.d=Math.exp(Math.log(C.d)+(Math.log(z.d)-Math.log(C.d))*F)+c.h*Math.sin(Math.PI*F)*.6,c.t>=1&&(c=null,Object.assign(l,o))}else{let F=1-Math.exp(-T*(s.size?28:13));for(let C in o)l[C]+=(o[C]-l[C])*F}B(l,t.position);let A=i.hAt(t.position.x,t.position.z)+1.6;if(t.position.y<A&&(t.position.y=A),l.el>1.45){let F=[Math.sin(l.az),-Math.cos(l.az)];t.up.set(F[0],0,F[1])}else t.up.set(0,1,0);t.lookAt(l.x,l.y,l.z);let N=Oe((t.position.y-i.hAt(t.position.x,t.position.z))*.12,.25,12);t.near=N,t.fov=42,t.far=9e3,a.wet=!1}else if(a.mode==="walk"){let A=x,N=v;y&&(A+=y[0],N+=-y[1]);let F=Math.hypot(A,N);F>1&&(A/=F,N/=F);let C=n.ShiftLeft||n.ShiftRight||y&&Math.hypot(...y)>.93,z=Math.sin(d.yaw),X=Math.cos(d.yaw),Z=i.under(d.x,d.z,d.y-(d.swim?0:Di)+.6),$=Z.w-Z.g,k=n.Space||n.KeyE||R==="up",H=n.KeyC||n.KeyQ||R==="down";if(d.swim){let Y=(C?3.4:1.7)*T,it=Math.cos(d.pitch),ft=d.y<Z.w-.3,dt=N*Y,pt=d.x-z*dt*(ft?it:1)+X*A*Y,yt=d.z-X*dt*(ft?it:1)-z*A*Y,vt=d.y;N&&(ft||d.pitch<-.38)&&(vt+=Math.sin(d.pitch)*dt),k&&(vt+=1.5*T),H&&(vt-=1.5*T);let[Ot,Gt]=i.river.near(d.x,d.z);if(Gt<18){let Ht=i.river.at(Ot),K=i.river.at(Ot+4),se=Math.hypot(K.x-Ht.x,K.z-Ht.z)||1,te=.28*T*Oe(8/Math.max(Ht.w,3),.3,1.3)*(N||A?1:.6);pt+=(K.x-Ht.x)/se*te,yt+=(K.z-Ht.z)/se*te}let Jt=Z.w+.16;vt>Jt-.22&&!H&&!(N>0&&d.pitch<-.38)&&(vt+=(Jt-vt)*Math.min(1,T*4)),vt=Math.min(vt,Jt);let Vt=i.under(pt,yt,vt+.6);if(Vt.w<-20||Vt.w-Vt.g<1.05)if(vt>Z.w-.7&&Vt.g<Z.w+.9&&!i.blocked(pt,yt))d.x=pt,d.z=yt,d.swim=!1,d.yo=vt-(Vt.g+Di);else{let Ht=i.under(pt,d.z,vt+.6),K=i.under(d.x,yt,vt+.6);Ht.w>-20&&Ht.g<vt-.3&&!i.blocked(pt,d.z)?d.x=pt:K.w>-20&&K.g<vt-.3&&!i.blocked(d.x,yt)&&(d.z=yt)}else(Vt.g<vt-.3||Vt.g<d.y-.05)&&(!i.blocked(pt,yt)||i.blocked(d.x,d.z))&&(d.x=pt,d.z=yt,vt=Math.max(vt,Vt.g+.35));d.swim&&(d.y=Math.max(vt,i.under(d.x,d.z,vt+.6).g+.35))}else{let Y=(C?6.5:2.5)*T*($>.35?.55:1),it=d.x+(-z*N+X*A)*Y,ft=d.z+(-X*N-z*A)*Y,dt=d.y-Di-d.yo,pt=(yt,vt)=>{if(Math.abs(yt)>556||Math.abs(vt)>636||i.blocked(yt,vt))return!1;let Ot=i.under(yt,vt,dt+Di);return Ot.g-dt<.75||Ot.g-dt<Math.hypot(yt-d.x,vt-d.z)*2.2};if((A||N)&&(pt(it,ft)?(d.x=it,d.z=ft):pt(it,d.z)?d.x=it:pt(d.x,ft)&&(d.z=ft),d.bob+=Y*2.6),Z=i.under(d.x,d.z,dt+Di),Z.w-Z.g>1.12)d.swim=!0,d.y=Math.min(d.y,Math.max(Z.w+.16,d.y-3*T));else{let yt=Z.g+Di,vt=d.y-yt;(vt<-.02||vt>.02)&&(vt*=Math.exp(-T*9)),d.y=yt+vt,d.yo=vt}}let nt=d.swim?Math.sin(i.time*1.7)*.035*(d.y>Z.w-.1?1:.4):Math.sin(d.bob)*.022;t.position.set(d.x,d.y+nt,d.z),t.up.set(0,1,0),t.rotation.set(d.pitch,d.yaw,0,"YXZ"),t.near=.06,t.far=7e3,t.fov=innerWidth<innerHeight?72:62;let Q=i.under(d.x,d.z,d.y+.6);a.wet=Q.w>-20&&t.position.y<Q.w-.015,a.level=Q.w>-20?Q.w:-99}else{let A=i.river.at(d.s),N=Oe(1.05*9/Math.max(A.w,4),.55,1.5)*a.speed;d.s+=N*T;let F=a.rideEnd;d.s>=F?(d.s=F,a.done||(a.done=!0,a.onEnd?.())):a.done=!1;let C=i.river.at(d.s),z=i.river.at(d.s+10),X=-Math.atan2(z.x-C.x,-(z.z-C.z)),Z=Sl(X-d.hd)*(1-Math.exp(-T*.9*Math.max(1,a.speed*.7)));d.hd+=Z,s.size||(d.yaw+=Z);let $=Math.sin(d.s*.05)*Math.min(C.w*.22,2.2),k=-(z.z-C.z)/10,H=(z.x-C.x)/10;d.x=C.x+k*$,d.z=C.z+H*$,d.y=C.l+.78+Math.sin(i.time*1.3)*.03,t.position.set(d.x,d.y,d.z),t.up.set(0,1,0),t.rotation.set(d.pitch,d.yaw,Math.sin(i.time*.9)*.008,"YXZ"),t.near=.08,t.far=7e3,t.fov=innerWidth<innerHeight?74:64,a.wet=!1,a.level=C.l}let _=1-Math.exp(-T*7),E=a.mode==="map"?a.want:[0,0];for(let A of[0,1])a.off[A]+=(E[A]-a.off[A])*_,Math.abs(E[A]-a.off[A])<.5&&(a.off[A]=E[A]);return a.off[0]||a.off[1]?t.setViewOffset(innerWidth,innerHeight,a.off[0],a.off[1],innerWidth,innerHeight):t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(),P},a}var qt=(i,t,e,n,s,r,a={})=>({id:i,c:t,x:e,z:n,en:{n:s[0],t:r[0]},es:{n:s[1]||s[0],t:r[1]},...a}),pi={water:["Water","Agua","#1b8fa3"],land:["On land","En tierra","#4f8a35"],food:["Food","Comida","#d2662b"],stay:["Stay and events","Hospedaje y eventos","#8a5aa8"],service:["Services and access","Servicios y accesos","#4a5f78"]},mi=[qt("borbollon","water",-88,-331,["Borboll\xF3n"],["The spring. Around 6,700 litres of water come up here each second, at about 23 \xB0C all year. The river starts at this pool.","El manantial. Aqu\xED brotan unos 6,700 litros de agua por segundo, a unos 23 \xB0C todo el a\xF1o. El r\xEDo empieza en esta poza."],{p:10,d:70}),qt("brujo","water",-40,-201,["Rinc\xF3n Brujo"],["A bend of the river under the trees, between the spring and La Isla.","Un recodo del r\xEDo bajo los \xE1rboles, entre el manantial y La Isla."],{a:1,p:6,d:65}),qt("chica","water",-2,-150,["Poza Chica"],["Wide, calm water beside La Isla. Up to 3 m deep.","Agua ancha y tranquila junto a La Isla. Hasta 3 m de profundidad."],{a:1,p:8,d:85}),qt("asoleadero","water",49,-72,["Asoleadero"],["A pale stone bank for lying in the sun, just upstream of Poza Azul.","Una orilla de piedra clara para tomar el sol, un poco r\xEDo arriba de Poza Azul."],{p:6,d:55}),qt("pozaazul","water",42,-27,["Poza Azul"],["The deep blue pool in the middle of the park, up to 10 m deep.","La poza azul al centro del parque, de hasta 10 m de profundidad."],{p:10,d:62}),qt("infantil","water",-57,97,["Lago Infantil"],["A long shallow lake for small children, with an adult next to them.","Un lago largo y poco profundo para ni\xF1os peque\xF1os, siempre con un adulto."],{p:7,d:100}),qt("familiar","water",-34,196,["Alberca familiar"],["Heated pool for all ages. Pools open Monday to Friday 9:00 to 20:00, Saturday 8:00 to 22:00, Sunday 8:00 to 20:00. A day pass ends at 18:00.","Alberca climatizada para todas las edades. Horario de albercas: lunes a viernes 9:00 a 20:00, s\xE1bado 8:00 a 22:00, domingo 8:00 a 20:00. El Daypass termina a las 18:00."],{p:7,d:60,k:"albercas pools swimming pool piscina"}),qt("ninos","water",-87,208,["Small pool","Alberca chica"],["A small pool by the river bend. The park\u2019s map gives it no name.","Una alberca chica junto al recodo del r\xEDo. El mapa del parque no le pone nombre."],{p:2,d:42,o:1,k:"albercas pools children ni\xF1os"}),qt("mas16","water",25,243,["Alberca +16"],["Heated round pool with red umbrellas. The park marks it \u201C+16 a\xF1os\u201D. Food and drinks here come from the Mercadito. A day pass ends at 18:00.","Alberca redonda y climatizada con sombrillas rojas. El parque la marca como \u201C+16 a\xF1os\u201D. Aqu\xED la comida y las bebidas llegan del Mercadito. El Daypass termina a las 18:00."],{p:7,d:55,s:[33,245,24,241],k:"albercas pools adults adultos"}),qt("estanque","water",-62,297,["Estanque"],["A narrow, still pond south of the river, near the Fuerte Bamb\xFA buildings.","Un estanque angosto y quieto al sur del r\xEDo, cerca de Fuerte Bamb\xFA."],{p:5,d:75}),qt("buceo","water",86,-14,["Diving","Buceo"],["Guided dives in the river and diving courses. A tour lasts about 1 hour with an instructor and all the gear, and costs 1,100 pesos a person.","Buceo guiado en el r\xEDo y cursos. El recorrido dura cerca de 1 hora con instructor y equipo, y cuesta $1,100 por persona."],{p:5,d:40}),qt("rentas","water",84,-1,["Gear rental","Rentas"],["Rent water gear here in person, next to the Cafeter\xEDa and the Mini S\xFAper. There is no online rental.","El equipo para el agua se renta aqu\xED en persona, junto a la Cafeter\xEDa y el Mini S\xFAper. No hay renta en l\xEDnea."],{p:6,d:40}),qt("isla","land",-42,-146,["La Isla"],["Shaded ground between two arms of the river. A footbridge crosses to it.","Terreno con sombra entre dos brazos del r\xEDo. Se cruza por un puente."],{p:7,d:90}),qt("spa","land",-21,-63,["Spa Nen\xFAfar"],["Massage and guided relaxation in a round pavilion.","Masajes y relajaci\xF3n guiada en un pabell\xF3n redondo."],{p:7,d:45}),qt("viveros","land",-112,-94,["Viveros"],["Nursery and vegetable garden. The plants go to the gardens and to reforestation.","Vivero y huerto. Las plantas van a los jardines y a la reforestaci\xF3n."],{a:1,p:5,d:55}),qt("futbol","land",-174,-3,["Football pitch","Cancha de f\xFAtbol"],["Grass pitch between the parking and the river.","Cancha de pasto entre el estacionamiento y el r\xEDo."],{p:6,d:95,s:[-164,-5,-146.7,-9],k:"cancha futbol soccer"}),qt("basket","land",-88,180,["Basketball court","Cancha de b\xE1squetbol"],["A hard court beside the small pool.","Una cancha de piso firme junto a la alberca chica."],{p:1,d:42,o:1}),qt("humedales","land",-350,393,["Humedales"],["Wetlands on the west side that shelter birds and other animals.","Humedales al poniente que dan refugio a aves y otros animales."],{n:1,p:6,d:140,s:[-350,431]}),qt("prado","land",56,132,["Central lawn","Jard\xEDn central"],["The largest open lawn on the east bank.","El jard\xEDn abierto m\xE1s grande de la orilla oriente."],{p:3,d:110,o:1}),qt("amates","food",67,33,["Los Amates"],["Restaurant for full meals under a high wooden roof. The park says people spend about 450 pesos each. It also lists a Bar Los Amates.","Restaurante de comida completa bajo un techo alto de madera. El parque calcula unos $450 por persona. Tambi\xE9n menciona un Bar Los Amates."],{p:8,d:48,k:"restaurante los amates restaurant bar los amates"}),qt("r_pozaazul","food",32,-9.5,["Restaurante Poza Azul"],["Light food on a terrace over the water. A large tree trunk stands inside the dining room. About 250 pesos a person.","Comida ligera en una terraza sobre el agua. Dentro del comedor hay un gran tronco. Unos $250 por persona."],{p:9,d:45,s:[27,-9,42,-26]}),qt("cafeteria","food",84,-19,["Cafeter\xEDa"],["Coffee and snacks in the services building.","Caf\xE9 y antojos en el edificio de servicios."],{p:5,d:40}),qt("mercadito","food",24,192,["Mercadito"],["Several food stalls under one white tent, between the two main pools.","Varios puestos de comida bajo una carpa blanca, entre las dos albercas principales."],{p:7,d:42}),qt("hotel","stay",30,50,["Hotel Las Estacas"],["Rooms and suites from 3,875 pesos a night on weekdays. Arrive from 15:00, leave by 12:00.","Habitaciones y suites desde $3,875 por noche entre semana. Llegada desde las 15:00, salida a las 12:00."],{p:9,d:62}),qt("glamping","stay",191,272,["Glamping"],["Furnished tents, each with its own bathroom and hot water. From 3,125 pesos for two on weekdays.","Tiendas amuebladas, cada una con ba\xF1o propio y agua caliente. Desde $3,125 para dos entre semana."],{p:9,d:95}),qt("camping","stay",80,280,["Camping"],["Bring a tent. Daycamp covers a day in the park and a night: 860 pesos, or 615 under 1.25 m tall. The price changes with the date. Arrive between 8:00 and 21:00, leave by 18:00. Quiet from 23:00 to 7:00. Campers share a dining shelter.","Trae tu tienda. El Daycamp incluye un d\xEDa de parque y una noche: $860, o $615 si mides menos de 1.25 m. El precio cambia seg\xFAn la fecha. Entrada de 8:00 a 21:00, salida a las 18:00. Silencio de 23:00 a 7:00. Hay un comedor com\xFAn para campistas."],{p:9,d:100,k:"comedor dining daycamp acampar tents"}),qt("quinta","stay",-208,242,["Quinta Margaritas"],["Tile-roofed houses around an oval lawn, with a pool of their own. For groups and schools, 980 pesos a person. Free under 90 cm tall.","Casas de teja alrededor de un jard\xEDn ovalado, con alberca propia. Para grupos y escuelas, $980 por persona. Gratis si mides menos de 90 cm."],{p:9,d:105}),qt("fuerte","stay",-102,345,["Fuerte Bamb\xFA"],["Two-storey thatched houses around a garden, for groups. 925 pesos a person, 835 under 1.25 m tall, free under 90 cm.","Casas de palma de dos pisos alrededor de un jard\xEDn, para grupos. $925 por persona, $835 si mides menos de 1.25 m, gratis si mides menos de 90 cm."],{p:9,d:88}),qt("salon_fb","stay",-164,311,["Red-roofed hall","Sal\xF3n de techo rojo"],["The half-round dining and event hall of Fuerte Bamb\xFA.","El sal\xF3n de media luna de Fuerte Bamb\xFA, para comidas y eventos."],{p:3,d:55,o:1}),qt("jardin_ev","stay",-50,372,["Jard\xEDn de eventos"],["Round clearing for weddings and events, beside Fuerte Bamb\xFA. Placed from the park\u2019s own map. The air photos show only trees here.","Claro redondo para bodas y eventos, junto a Fuerte Bamb\xFA. Ubicado seg\xFAn el mapa del parque. En las fotos a\xE9reas solo se ven \xE1rboles."],{a:1,p:5,d:62,s:[-62,372]}),qt("salon","stay",65,188,["Sal\xF3n de usos m\xFAltiples"],["Thatched hall at the south end of the central lawn.","Sal\xF3n de palma al sur del jard\xEDn central."],{p:6,d:42}),qt("alb_fuerte","water",-26,430,["Fuerte Bamb\xFA pool","Alberca de Fuerte Bamb\xFA"],["A pool on its own lawn, south of the trees.","Una alberca con su propio jard\xEDn, al sur de los \xE1rboles."],{p:2,d:55,o:1,k:"albercas pools"}),qt("acceso","service",-267,-270,["Main entrance","Acceso \xFAnico"],["The way in. Turn off the Jojutla to Yautepec road at the arch marked \u201CLas Estacas\u201D.","La \xFAnica entrada. Sal de la carretera Jojutla a Yautepec en el arco que dice \u201CLas Estacas\u201D."],{p:10,d:60}),qt("estacionamiento","service",-182,-98,["Parking","Estacionamiento"],["Turn in at the \u201CLas Estacas\u201D arch. The tickets are at the east side of the car park.","Entra por el arco que dice \u201CLas Estacas\u201D. La taquilla est\xE1 al oriente del estacionamiento."],{p:9,d:120,s:[-157,-126,-185,-95],k:"cars autos coche car park"}),qt("taquilla","service",-151,-143,["Tickets","Taquilla"],["Day pass 585 pesos, or 370 under 1.25 m tall. The price changes with the date. The park opens 8:00 to 18:00 every day. Once you leave you cannot come back in.","Daypass $585, o $370 si mides menos de 1.25 m. El precio cambia seg\xFAn la fecha. El parque abre de 8:00 a 18:00 todos los d\xEDas. Si sales, ya no puedes volver a entrar."],{p:10,d:55,s:[-169,-150,-155,-143]}),qt("cashless","service",66,2,["M\xF3dulo Cashless"],["Load money on a wristband and pay with it around the park. The band is free and optional, and the smallest top-up is 100 pesos. Monday to Friday 9:00 to 17:30, Saturday 7:00 to 21:30, Sunday 7:00 to 17:30.","Carga dinero en una pulsera y paga con ella en el parque. La pulsera es gratis y opcional, y la recarga m\xEDnima es de $100. Lunes a viernes 9:00 a 17:30, s\xE1bado 7:00 a 21:30, domingo 7:00 a 17:30."],{p:5,d:38,k:"wristband pulsera"}),qt("minisuper","service",87,3,["Mini S\xFAper"],["Drinks, snacks and basics.","Bebidas, botanas y art\xEDculos b\xE1sicos."],{p:6,d:38}),qt("enfermeria","service",86,-25,["First aid","Enfermer\xEDa"],["First aid, at the river end of the services building.","Primeros auxilios, en el extremo del edificio de servicios que da al r\xEDo."],{p:9,d:38}),qt("banos_pa","service",102,20,["Toilets, Poza Azul","Ba\xF1os Poza Azul"],["Toilets under the big round thatched roof.","Ba\xF1os bajo la gran palapa redonda."],{p:8,d:42}),qt("banos_av","service",86,129,["Toilets, central lawn","Ba\xF1os \xE1rea verde"],["Toilets on the east side of the central lawn.","Ba\xF1os en el lado oriente del jard\xEDn central."],{p:7,d:42}),qt("banos_camp","service",109,226,["Toilets, camping","Ba\xF1os de camping"],["Hot showers, toilets and changing rooms for campers. The campsite also has lockers. OpenStreetMap lists wheelchair access.","Regaderas con agua caliente, ba\xF1os y vestidores para campistas. El campamento tambi\xE9n tiene lockers. OpenStreetMap indica acceso para silla de ruedas."],{p:4,d:45,o:1}),qt("estancia","service",-130,-62,["La Estancia, dogs","La Estancia, perros"],["Dogs stay here while you visit. Drop off and pick up 8:00 to 18:00, visit them until 21:30. First day 255 pesos. Bring the vaccination card.","Aqu\xED se quedan los perros mientras visitas el parque. Entrega y recogida de 8:00 a 18:00, visitas hasta las 21:30. Primer d\xEDa $255. Lleva la cartilla de vacunaci\xF3n."],{a:1,p:6,d:48}),qt("puente1","service",-24,-7,["Suspension bridge","Puente colgante"],["Crosses the river between the ticket path and the Lago Infantil side. Lit at night.","Cruza el r\xEDo entre el camino de la taquilla y el lado del Lago Infantil. De noche se ilumina."],{p:7,d:42,o:1}),qt("puente2","service",-112,246,["South footbridge","Puente sur"],["Joins the pools with Quinta Margaritas and Fuerte Bamb\xFA.","Une las albercas con Quinta Margaritas y Fuerte Bamb\xFA."],{p:5,d:42,o:1}),qt("muelle","service",59,-48,["River deck","Terraza de madera"],["A timber deck on the east bank, upstream of Poza Azul.","Una terraza de madera en la orilla oriente, r\xEDo arriba de Poza Azul."],{p:2,d:40,o:1}),qt("servicio","service",113,140,["Service road","Calle de servicio"],["Paved road from the village side. Cars stand along it in the photos.","Calle pavimentada del lado del pueblo. En las fotos hay autos estacionados."],{n:1,p:1,d:90,o:1}),qt("operacion","service",126,125,["Park buildings","Edificios del parque"],["Roofs east of the service road. The photos do not show what each one is for.","Techos al oriente de la calle de servicio. Las fotos no muestran para qu\xE9 se usa cada uno."],{n:1,p:0,d:85,o:1}),qt("solar","service",96,182,["Striped roof","Techo de franjas"],["A long roof that looks like solar panels in the 2026 photo. Not confirmed.","Un techo largo que en la foto de 2026 parece de paneles solares. Sin confirmar."],{n:1,k:"solar panels paneles solares",p:0,d:45,o:1,a:1}),qt("porton","service",9,-221,["North gate","Port\xF3n norte"],["A gate on the old road along the hill. Visitors come in by the main entrance.","Un port\xF3n en el camino viejo junto al cerro. Los visitantes entran por el acceso \xFAnico."],{p:1,d:50,o:1,s:[4,-228,10.5,-218.5]}),qt("sta_isabel","service",-166,-370,["Santa Isabel","Santa Isabel"],["A separate swimming park next door, with its own entrance.","Otro balneario, vecino y con su propia entrada."],{p:1,d:130,o:1})];var Uh={title:["Las Estacas","Las Estacas"],sub:["Tlaltizap\xE1n, Morelos, Mexico","Tlaltizap\xE1n, Morelos, M\xE9xico"],find:["Find a place","Buscar un lugar"],all:["All","Todo"],none:["No place with that name.","No hay un lugar con ese nombre."],air:["From the air","Desde el aire"],plan:["Plan","Plano"],walk:["Walk","Caminar"],float:["Float the river","Flotar el r\xEDo"],places:["Places","Lugares"],day:["Day","D\xEDa"],gold:["Late sun","Tarde"],night:["Night","Noche"],light:["Light","Luz"],labels:["Names","Nombres"],treesl:["Trees","\xC1rboles"],about:["About this map","Sobre este mapa"],close:["Close","Cerrar"],back:["Back","Volver"],north:["Turn north up","Girar al norte"],zin:["Zoom in","Acercar"],zout:["Zoom out","Alejar"],route:["Walk there from the tickets","C\xF3mo llegar desde la taquilla"],stand:["Stand here","Pararse aqu\xED"],swim:["Swim here","Nadar aqu\xED"],approx:["Approximate spot","Lugar aproximado"],off:["No marker on the park\u2019s own map","Sin marcador en el mapa del parque"],routeh:["Show the way from here","C\xF3mo llegar desde aqu\xED"],rideEnd:["The river leaves the park here.","Aqu\xED el r\xEDo sale del parque."],min:["min on foot","min a pie"],clear:["Hide route","Quitar ruta"],stop:["Get out","Salir"],faster:["Faster","M\xE1s r\xE1pido"],slower:["Slower","M\xE1s lento"],dive:["Dive","Bucear"],up:["Come up","Subir"],hAir:["Drag to move. Right-drag to turn. Scroll to zoom.","Arrastra para moverte. Bot\xF3n derecho para girar. Rueda para acercar."],hAirT:["One finger moves the map. Two fingers turn, tilt and zoom.","Un dedo mueve el mapa. Con dos giras, inclinas y acercas."],hWalk:["W A S D to walk, Shift to run, drag to look. Walk into the river to swim.","W A S D para caminar, Shift para correr, arrastra para mirar. Entra al r\xEDo para nadar."],hWalkT:["Left thumb walks, right thumb looks. Walk into the river to swim.","Pulgar izquierdo camina, derecho mira. Entra al r\xEDo para nadar."],hSwim:["Look down and swim to dive.","Mira hacia abajo y nada para bucear."],hFloat:["The current carries you. Drag to look around.","La corriente te lleva. Arrastra para mirar."],load:["Loading the park","Cargando el parque"],slow:["Still loading. The map is about 9 MB.","Sigue cargando. El mapa pesa unos 9 MB."],nogl:["This browser cannot draw 3D maps. Try a current version of Safari, Chrome or Firefox.","Este navegador no puede dibujar mapas en 3D. Prueba con una versi\xF3n reciente de Safari, Chrome o Firefox."],fail:["The map did not finish loading. Check the connection and load it again.","El mapa no termin\xF3 de cargar. Revisa la conexi\xF3n y vuelve a cargarlo."],again:["Load again","Cargar otra vez"],lost:["The browser dropped the 3D picture.","El navegador perdi\xF3 la imagen 3D."],spring:["from the spring","desde el manantial"],off_site:["Official site and tickets","Sitio oficial y boletos"],directions:["Directions by road","C\xF3mo llegar en auto"],hours:["Open every day, 8:00 to 18:00","Abierto todos los d\xEDas, 8:00 a 18:00"]},Nh={en:'<h2>What is measured</h2><p>The river, ponds, pools, roads, paths and roofs are traced from the INEGI air photo, OpenStreetMap and a 2026 satellite picture. Expect roofs and paths to be a few metres off. Most trees stand where the air photo shows a crown.</p><h2>What is a guess</h2><p>Building heights, wall colours and furniture follow the park\u2019s own photos. Tree species, the exact palms, tents, tables, cars and the campers\u2019 dining shelter are filled in. The ground level inside the park and the depth of the river are estimates, except Poza Azul (up to 10 m) and Poza Chica (up to 3 m), which the park publishes. Rinc\xF3n Brujo, Poza Chica, Viveros, La Estancia and the Jard\xEDn de eventos are placed from the illustrated map, so expect them to be some metres off.</p><h2>What is missing</h2><p>The park\u2019s site names a temazcal, a camping shop, an information desk, a Bioestanque, the Jard\xEDn de las Hamacas, the Zona de la Cruz and the Jard\xEDn de la O without saying where they are. Buried pipes and cables are not on any public map. None of these are here.</p><h2>Prices and hours</h2><p>Copied from lasestacas.com in December 2026, in Mexican pesos. Check them there before you go.</p><h2>Sources</h2><p>INEGI, digital orthophoto, recoloured. \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors (ODbL). Copernicus DEM GLO-30, \xA9 DLR e.V. and Airbus Defence and Space GmbH, provided under Copernicus by the European Union and ESA. Esri World Imagery and its image providers, used only to trace what changed by 2026. <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 and 2017, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, cropped and recoloured here). Names and facts: <a href="https://lasestacas.com" target="_blank" rel="noopener">lasestacas.com</a>. This is an independent map. The park did not make it or check it. <a href="licenses.txt" target="_blank">Software and font licences</a>.</p>',es:'<h2>Lo que est\xE1 medido</h2><p>El r\xEDo, los estanques, las albercas, los caminos y los techos se trazaron con la ortofoto del INEGI, OpenStreetMap y una imagen de sat\xE9lite de 2026. Los techos y caminos pueden estar movidos unos metros. La mayor\xEDa de los \xE1rboles est\xE1 donde la foto a\xE9rea muestra una copa.</p><h2>Lo que es aproximado</h2><p>La altura de los edificios, los colores y los muebles siguen las fotos del parque. Las especies de \xE1rboles, las palmas exactas, las tiendas, las mesas, los autos y el comedor de campistas son de relleno. El nivel del suelo y la profundidad del r\xEDo son estimados, salvo Poza Azul (hasta 10 m) y Poza Chica (hasta 3 m), que publica el parque. Rinc\xF3n Brujo, Poza Chica, Viveros, La Estancia y el Jard\xEDn de eventos se ubicaron con el mapa ilustrado y pueden estar movidos algunos metros.</p><h2>Lo que falta</h2><p>El sitio del parque menciona un temazcal, una tienda de campamento, un m\xF3dulo de informes, un Bioestanque, el Jard\xEDn de las Hamacas, la Zona de la Cruz y el Jard\xEDn de la O sin decir d\xF3nde est\xE1n. Las tuber\xEDas y los cables enterrados no aparecen en ning\xFAn mapa p\xFAblico. Nada de esto est\xE1 aqu\xED.</p><h2>Precios y horarios</h2><p>Tomados de lasestacas.com en diciembre de 2026, en pesos mexicanos. Conf\xEDrmalos ah\xED antes de ir.</p><h2>Fuentes</h2><p>INEGI, ortofoto digital, con el color ajustado. \xA9 Colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL). Copernicus DEM GLO-30, \xA9 DLR e.V. y Airbus Defence and Space GmbH, provisto por la Uni\xF3n Europea y la ESA. Esri World Imagery y sus proveedores de im\xE1genes, usado solo para trazar lo que cambi\xF3 hasta 2026. <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless</a> de EOX IT Services GmbH (contiene datos Copernicus Sentinel modificados de 2016 y 2017, <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>, aqu\xED recortados y con el color ajustado). Nombres y datos: <a href="https://lasestacas.com" target="_blank" rel="noopener">lasestacas.com</a>. Este mapa es independiente. El parque no lo hizo ni lo revis\xF3. <a href="licenses.txt" target="_blank">Licencias de programas y tipograf\xEDas</a>.</p>'};var $t=i=>document.querySelector(i),Ne=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},ir=i=>i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Fh={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},Ui={estacionamiento:"P",enfermeria:"+",banos_pa:"WC",banos_av:"WC",banos_camp:"WC"};function Oh(){let i,t=(Fh.get("estacas-lang")||navigator.language||"en").slice(0,2)==="es"?1:0,e=null,n=null,s=!0,r=!0,a=null,o={},l=0,c=0,u=!1,f=T=>Uh[T][t],h=T=>(t?T.es:T.en).n,d=document.body,y=()=>matchMedia("(pointer:coarse)").matches,R=()=>innerWidth<760,g={},p=$t("#load"),B=$t("#load i"),V=$t("#load p"),S=$t("#card"),O=$t("#panel"),M=$t("#list"),I=$t("#find"),m=$t("#labels"),w=$t("#hint"),U=()=>{document.documentElement.lang=t?"es":"en",document.title=t?"Las Estacas, mapa en 3D":"Las Estacas, 3D map";for(let P of document.querySelectorAll("[data-t]"))P.textContent=f(P.dataset.t);for(let P of document.querySelectorAll("[data-l]")){let x=f(P.dataset.l);P.setAttribute("aria-label",x),P.title=x}I.placeholder=f("find"),I.setAttribute("aria-label",f("find"));let T=$t("#lang");T.textContent=t?"English":"Espa\xF1ol",T.lang=t?"en":"es"};g.progress=T=>{B.style.transform=`scaleX(${T})`,p.setAttribute("aria-valuenow",Math.round(T*100))},g.slow=()=>{u||(V.textContent=f("slow"))},g.fail=T=>{if(u=!0,d.classList.add("failed"),d.classList.remove("ready"),p.hidden=!1,V.textContent=f(T),T!=="nogl"){let x=$t("#again");x.hidden=!1,x.textContent=f("again"),x.onclick=()=>location.reload(),x.focus()}let P=$t("#site0");P.hidden=!1,P.textContent=f("off_site")};let G=T=>{w.textContent=f(T),w.classList.add("on"),clearTimeout(l),l=setTimeout(()=>w.classList.remove("on"),7e3)},q=(T,P)=>{o[T]||(o[T]=1,G(P))};return U(),g.ready=T=>{i=T;let P=i.nav,x=new rt,v=mi.map(L=>{let J=Ne("div","pin "+L.c+(Ui[L.id]?" sign":"")),tt=Ne("i","",Ui[L.id]||""),mt=Ne("span");J.append(tt,mt),m.append(J);let gt=i.topAt(L.x,L.z),st=0;for(let at of i.site.B)Math.hypot(at.x-L.x,at.z-L.z)<Math.max(at.w,at.d)*.55&&(st=Math.max(st,at.h+3));let ht=Math.max(i.hAt(L.x,L.z),i.under(L.x,L.z).w);return{p:L,e:J,s:mt,g:ht,hi:ht+Math.max(L.c==="water"?1:2.5,Math.min(Math.max(gt*.9,st),15)),lo:ht+(L.c==="water"?1.1:3.4),x:0,y:0,w:0,on:0,txt:!1}}),_=()=>{for(let L of v)L.s.textContent=h(L.p),L.w=0;requestAnimationFrame(()=>{for(let L of v)L.w=L.s.offsetWidth+(L.p.id in Ui?34:26)})};_();let E=[...document.querySelectorAll(".sheet:not(dialog)")],A=()=>{let L=P.mode,J=P.state(),tt=L==="map"?J.d:60,mt=e?0:tt>1500?10:tt>950?9:tt>560?7:tt>330?5:tt>170?2:0,gt=[];for(let at of E)if(at.offsetWidth){let Mt=at.getBoundingClientRect();Mt.width&&gt.push([Mt.left,Mt.top,Mt.right,Mt.bottom])}let st=[...v].sort((at,Mt)=>(Mt.p===n?99:0)-(at.p===n?99:0)+(Mt.p.p+(Mt.txt?1.5:0))-(at.p.p+(at.txt?1.5:0))),ht=at=>gt.some(Mt=>at[0]<Mt[2]&&at[2]>Mt[0]&&at[1]<Mt[3]&&at[3]>Mt[1]);for(let at of st){let Mt=at.p,St=s&&!P.wet&&at.vis&&(!e||Mt.c===e||Mt===n);L!=="map"&&at.dist>(Mt===n?900:150)&&(St=!1);let wt=!1;if(St){let Ct=[at.x-11,at.y-11,at.x+11,at.y+11],Ft=at.x+at.w>innerWidth-6&&at.x-at.w>0,Wt=Ft?[at.x-at.w+4,at.y-13,at.x+11,at.y+13]:[at.x-11,at.y-13,at.x+at.w-4,at.y+13];at.fl=Ft,(Mt.p>=mt||Mt===n)&&!ht(Mt===n?Ct:Wt)?(wt=!0,gt.push(Wt),at.box=Wt):Mt.p>=mt-4&&!ht(Ct)?(gt.push(Ct),at.box=Ct):St=!1}at.on=St,at.txt=wt,at.e.className="pin "+Mt.c+(Mt.id in Ui?" sign":"")+(St?" on":"")+(wt?" txt":"")+(at.fl?" flip":"")+(Mt===n?" sel":"")}},N=()=>{let L=i.camera,J=P.mode==="map",tt=innerWidth,mt=innerHeight,gt=J&&P.state().d>200;for(let st of v)x.set(st.p.x,J?gt?st.hi:Math.min(st.hi,st.g+7):st.lo,st.p.z),st.dist=x.distanceTo(L.position),x.project(L),st.vis=x.z<1&&x.z>-1&&Math.abs(x.x)<1.05&&Math.abs(x.y)<1.05,st.x=(x.x+1)*tt/2,st.y=(1-x.y)*mt/2,st.on&&(st.e.style.transform=`translate(${st.x.toFixed(1)}px,${st.y.toFixed(1)}px)`)},F=(L,J)=>v.find(tt=>tt.on&&L>tt.box[0]-7&&L<tt.box[2]+5&&J>tt.box[1]-8&&J<tt.box[3]+8);i.canvas.addEventListener("pointermove",L=>{L.pointerType==="mouse"&&!L.buttons&&(i.canvas.style.cursor=F(L.clientX,L.clientY)?"pointer":"")});let C=L=>L<1e3?Math.round(L/10)*10+" m":(L/1e3).toFixed(1)+" km",z=mi.find(L=>L.id==="taquilla"),X=()=>{a=null,i.small.route.visible=i.small.routeX.visible=!1},Z=()=>{if(!a)return;let L=P.mode==="map"?P.state().d:30,J=Math.min(Math.max(L*.0042,.42),4.2),tt=a.p,mt=[],gt=[],st=[],ht=0;for(let at=0;at<tt.length;at++){let Mt=tt[Math.max(at-1,0)],St=tt[Math.min(at+1,tt.length-1)],wt=Math.hypot(St[0]-Mt[0],St[1]-Mt[1])||1,Ct=-(St[1]-Mt[1])/wt*J,Ft=(St[0]-Mt[0])/wt*J;at&&(ht+=Math.hypot(tt[at][0]-tt[at-1][0],tt[at][1]-tt[at-1][1]));let Wt=i.under(tt[at][0],tt[at][1]).g,et=Math.max(Wt,i.hAt(tt[at][0],tt[at][1]))+.14;for(let Tt of[-1,1])mt.push(tt[at][0]+Ct*Tt,et,tt[at][1]+Ft*Tt),gt.push(Tt,ht/Math.max(J*2.2,1));if(at){let Tt=at*2;st.push(Tt-2,Tt-1,Tt,Tt-1,Tt+1,Tt)}}for(let at of[i.small.route,i.small.routeX]){at.geometry.dispose();let Mt=new be;Mt.setAttribute("position",new Te(mt,3)),Mt.setAttribute("ru",new Te(gt,2)),Mt.setIndex(st),at.geometry=Mt,at.visible=!0}a.w=L},$=L=>{let J=P.state(),tt=P.mode!=="map",mt=tt?[J.x,J.z]:[-149,-154];if(!tt&&L===z||L.n||Math.abs(L.z)>640||L.id==="sta_isabel"||L.id==="porton")return null;let gt=i.route(mt[0],mt[1],L.x,L.z);return gt&&{...gt,here:tt}},k=()=>{let L=n;if(!L)return;S.replaceChildren();let J=t?L.es:L.en,tt=Ne("h2","",J.n),mt=Ne("button","x","\xD7");mt.setAttribute("aria-label",f("close")),mt.onclick=()=>Q(null);let gt=Ne("p","cat "+L.c,pi[L.c][t]);S.append(mt,tt,gt,Ne("p","",J.t)),(L.a||L.o)&&S.append(Ne("p","note",[L.a?f("approx"):"",L.o?f("off"):""].filter(Boolean).join(". ")+"."));let st=Ne("div","acts"),ht=a&&a.id===L.id?a:$(L);if(ht){let at=Ne("button","main",a&&a.id===L.id?f("clear"):f(ht.here?"routeh":"route"));at.onclick=()=>{let St=!1;if(a&&a.id===L.id?X():(a={...$(L)||ht,id:L.id},Z(),St=P.mode==="map"),k(),nt(),St){let wt=R()||innerHeight<520,Ct=$t("#left").getBoundingClientRect(),Ft=S.getBoundingClientRect(),Wt=$t("#modes").getBoundingClientRect().top;P.fit(a.p,R()?[30,innerHeight<640?74:128,innerWidth-30,Ft.top-(innerHeight<640?16:34)]:[Ct.right+40,wt?76:90,innerWidth-(wt?90:110),Wt-(wt?20:40)])}S.querySelector(".main")?.focus({preventScroll:!0})},st.append(at);let Mt=Ne("span","dist",`${ht.min} ${f("min")}, ${C(ht.len)}`);S.append(Mt)}if(Math.abs(L.z)<630&&L.id!=="sta_isabel"){let at=L.s||[L.x,L.z],Mt=i.under(at[0],at[1]),St=L.c==="water"&&L.id!=="buceo"&&L.id!=="rentas"&&L.id!=="asoleadero",wt=Ne("button","",f(St&&Mt.w-Mt.g>1.1?"swim":"stand"));wt.onclick=()=>{let Ct=St?L.s||[L.x,L.z]:H(L);P.walkAt(Ct[0],Ct[1],Ct[2]??L.x,Ct[3]??L.z,St),R()&&Q(null)},st.append(wt)}S.append(st)},H=L=>{if(L.s)return L.s;let J=null,tt=1e9;for(let mt of i.site.L)if(mt.walk)for(let gt=1;gt<mt.p.length;gt++){let st=mt.p[gt-1],ht=mt.p[gt],at=Math.max(1,Math.ceil(Math.hypot(ht[0]-st[0],ht[1]-st[1])/2));for(let Mt=0;Mt<=at;Mt++){let St=st[0]+(ht[0]-st[0])*Mt/at,wt=st[1]+(ht[1]-st[1])*Mt/at,Ct=Math.abs(Math.hypot(St-L.x,wt-L.z)-13);Ct<tt&&!i.blocked(St,wt,.6)&&!i.posts.some(Ft=>Math.hypot(Ft[0]-St,Ft[1]-wt)<3.5)&&(tt=Ct,J=[St,wt])}}return J&&tt<16?J:[L.x,L.z]},nt=()=>{R()&&n?P.want=[0,Math.round((S.offsetHeight+78-60)/2)]:P.want=[0,0]};addEventListener("resize",nt);let Q=(L,J={})=>{let tt=n;n=L,i.clear=L&&L.d<=62?[L.x,Math.max(i.hAt(L.x,L.z),1)+1,L.z,Math.min(Math.max(L.d*.24,9),15)]:null,d.classList.toggle("card",!!L),(!L||tt!==L)&&X(),L?(k(),Y(!1),I.blur(),P.mode==="map"&&!J.stay&&P.flyTo(L.x,L.z,Math.max(L.d*(R()?1.5:1.15),34),{az:J.az,y:Math.max(i.hAt(L.x,L.z),i.under(L.x,L.z).w)+1}),q("card",null)):document.activeElement&&S.contains(document.activeElement)&&i.canvas.focus();try{history.replaceState(null,"",L?"#"+L.id:location.pathname+location.search)}catch{}nt(),A();for(let mt of M.querySelectorAll("button"))mt.setAttribute("aria-current",mt._p===L?"true":"false")};o.card=1,P.onTap=(L,J)=>{let tt=F(L,J);if(tt){Q(tt.p,{stay:P.mode!=="map"});return}if(d.classList.contains("list")){Y(!1);return}if(n){Q(null);return}if(P.mode==="map"){let mt=P.hit(L,J),gt=Math.max(10,P.state().d*.03),st=null,ht=gt;for(let at of mi){let Mt=Math.hypot(at.x-mt[0],at.z-mt[1]);Mt<ht&&(ht=Mt,st=at)}st&&Q(st)}};let Y=L=>{d.classList.toggle("list",L),$t("#places").setAttribute("aria-expanded",L),L&&(n&&R()&&Q(null),it())},it=()=>{let L=ir(I.value.trim());M.replaceChildren();let J=0,tt=gt=>{if(!L)return 0;let st=" "+ir(h(gt)),ht=" "+ir(gt.en.n+" "+gt.es.n+" "+gt.id+" "+(gt.k||""));return st.startsWith(" "+L)?0:st.includes(" "+L)?1:ht.includes(" "+L)?2:ht.includes(L)?3:(" "+ir(pi[gt.c][0]+" "+pi[gt.c][1]+(Ui[gt.id]?" "+Ui[gt.id]:""))).includes(" "+L)?4:L.length>2&&ir(gt.en.t+" "+gt.es.t).includes(L)?5:9},mt=[];for(let gt in pi){if(e&&e!==gt&&!L)continue;let st=mi.filter(ht=>ht.c===gt&&tt(ht)<9).sort((ht,at)=>tt(ht)-tt(at)||h(ht).localeCompare(h(at),t?"es":"en"));st.length&&mt.push([tt(st[0]),gt,st])}for(let[,gt,st]of mt.sort((ht,at)=>ht[0]-at[0])){let ht=Ne("section");ht.append(Ne("h3","",pi[gt][t]));for(let at of st){J++;let Mt=Ne("button","row "+gt),St=Ne("i","",Ui[at.id]||"");Mt.append(St,Ne("span","",h(at))),Mt._p=at,Mt.setAttribute("aria-current",at===n?"true":"false"),Mt.onclick=()=>{P.mode!=="map"&&P.toMap(),Q(at)},ht.append(Mt)}M.append(ht)}J||M.append(Ne("p","none",f("none"))),M.scrollTop=0},ft=$t("#chips"),dt=()=>{ft.replaceChildren();for(let L of["",...Object.keys(pi)]){let J=Ne("button",L,L?pi[L][t]:f("all"));J.setAttribute("aria-pressed",(e||"")===L),J.onclick=()=>{e=L||null,I.value="",dt(),(L||d.classList.contains("list"))&&Y(!0),A(),it()},ft.append(J)}};dt(),I.addEventListener("focus",()=>Y(!0)),I.addEventListener("input",()=>{e&&I.value.trim()&&(e=null,dt(),A()),Y(!0)}),I.addEventListener("keydown",L=>{if(L.key==="Enter"){let J=M.querySelector(".row");J&&J.click()}L.key==="ArrowDown"&&(L.preventDefault(),M.querySelector(".row")?.focus())}),M.addEventListener("keydown",L=>{let J=[...M.querySelectorAll(".row")],tt=J.indexOf(document.activeElement);L.key==="ArrowDown"&&(L.preventDefault(),J[Math.min(tt+1,J.length-1)]?.focus()),L.key==="ArrowUp"&&(L.preventDefault(),tt<=0?I.focus():J[tt-1].focus())}),$t("#places").onclick=()=>Y(!d.classList.contains("list")),$t("#shut").onclick=()=>{Y(!1),I.value=""};let pt=()=>{let L=P.mode,J=P.isPlan();for(let[tt,mt]of[["air",L==="map"&&!J],["plan",L==="map"&&J],["walk",L==="walk"],["float",L==="float"]])$t("#"+tt).setAttribute("aria-pressed",mt);d.dataset.mode=L};$t("#air").onclick=()=>{P.mode!=="map"?P.toMap():P.home(),n||q("air",y()?"hAirT":"hAir"),pt()},$t("#plan").onclick=()=>{P.mode!=="map"&&P.toMap(),P.plan(),pt()},$t("#walk").onclick=()=>{P.mode!=="walk"&&P.walk(),R()&&d.classList.remove("card")},$t("#float").onclick=()=>{P.mode!=="float"&&(Q(null),P.float())},P.onMode=()=>{c=0,P.mode==="map"&&n&&d.classList.add("card"),w.classList.remove("on"),P.mode==="float"&&($t("#ride").textContent=`${C(P.eye.s)} ${f("spring")}`),nt(),Y(!1),pt(),yt(),a&&Z(),n&&k(),P.mode==="walk"&&G(P.eye.swim?"hSwim":y()?"hWalkT":"hWalk"),P.mode==="float"&&G("hFloat"),i.touched()},P.onEnd=()=>G("rideEnd");let yt=()=>{$t("#fast").textContent=f(P.speed>1?"slower":"faster")};$t("#fast").onclick=()=>{P.speed=P.speed>1?1:4,yt()},$t("#out").onclick=()=>P.toMap(),$t("#zin").onclick=()=>P.zoom(.6),$t("#zout").onclick=()=>P.zoom(1.67),$t("#north").onclick=()=>{P.mode==="map"?P.north():P.eye.yaw=0},$t("#names").onclick=L=>{s=!s,L.currentTarget.setAttribute("aria-pressed",s),A()},$t("#trees").onclick=L=>{r=!r,L.currentTarget.setAttribute("aria-pressed",r),i.setTrees(r),i.touched()};let vt=L=>{i.setLight(L),d.dataset.light=L;for(let J of document.querySelectorAll("#light button"))J.setAttribute("aria-pressed",J.dataset.k===L)};for(let L of document.querySelectorAll("#light button"))L.onclick=()=>vt(L.dataset.k);d.dataset.light="day";let Ot=$t("#about"),Gt=()=>{$t("#abouttext").innerHTML=Nh[t?"es":"en"]};Gt(),$t("#info").onclick=()=>{Ot.showModal(),Ot.scrollTop=0},$t("#aboutx").onclick=()=>Ot.close(),Ot.addEventListener("click",L=>{L.target===Ot&&Ot.close()}),$t("#lang").onclick=()=>{w.classList.remove("on"),t=t?0:1,Fh.set("estacas-lang",t?"es":"en"),U(),_(),dt(),it(),k(),Gt(),yt(),requestAnimationFrame(()=>requestAnimationFrame(A))};let Jt=$t("#pad"),Vt=$t("#pad i"),Ht=null,K=L=>{let J=Jt.getBoundingClientRect(),tt=(L.clientX-J.left-J.width/2)/(J.width*.42),mt=(L.clientY-J.top-J.height/2)/(J.width*.42),gt=Math.max(1,Math.hypot(tt,mt));Vt.style.transform=`translate(${tt/gt*34}px,${mt/gt*34}px)`,P.stick([tt/gt,mt/gt])};Jt.addEventListener("pointerdown",L=>{Ht=L.pointerId,Jt.setPointerCapture(Ht),K(L),L.preventDefault()}),Jt.addEventListener("pointermove",L=>{L.pointerId===Ht&&K(L)});for(let L of["pointerup","pointercancel"])Jt.addEventListener(L,()=>{Ht=null,Vt.style.transform="",P.stick(null)});for(let[L,J]of[["dive","down"],["rise","up"]]){let tt=$t("#"+L);tt.addEventListener("pointerdown",mt=>{tt.setPointerCapture(mt.pointerId),P.press(J),mt.preventDefault()});for(let mt of["pointerup","pointercancel"])tt.addEventListener(mt,()=>P.press(null))}addEventListener("keydown",L=>{L.key==="Escape"&&!Ot.open&&(d.classList.contains("list")?Y(!1):n?Q(null):P.mode!=="map"&&P.toMap()),L.key==="/"&&document.activeElement!==I&&(L.preventDefault(),Y(!0),I.focus())}),addEventListener("hashchange",()=>{if(location.hash.length<2){n&&Q(null);return}let L=mi.find(J=>"#"+J.id===location.hash);L&&L!==n&&(P.mode!=="map"&&P.toMap(),Q(L))});let se=$t("#north svg"),te=9,W=null;g.frame=()=>{N(),c++%8===0&&(A(),pt());let L=P.state();Math.abs(L.az-te)>.004&&(te=L.az,se.style.transform=`rotate(${-L.az*57.2958}deg)`);let J=P.mode==="walk"&&!!L.swim;J!==W&&(W=J,d.classList.toggle("swim",J),J&&c>9&&q("swim","hSwim")),P.mode==="float"&&c%12===0&&($t("#ride").textContent=`${C(L.s)} ${f("spring")}`),a&&P.mode==="map"&&Math.abs(L.d/a.w-1)>.2&&Z()},g.pick=Q,g.route=()=>a,g.light=vt,g.places=mi,i.ui=g,pt(),yt(),it(),d.classList.add("ready"),p.hidden=!0;let b=mi.find(L=>"#"+L.id===location.hash);b?Q(b):q("air",y()?"hAirT":"hAir")},g.frame=()=>{},g}var zh=window.FILES,an=Oh(),W0=i=>new Promise(t=>setTimeout(t,i)),X0=Object.values(zh).reduce((i,t)=>i+t[1],0),wl=0;async function Tl(i){let[t,e]=zh[i];for(let n=0;;n++){let s=0;try{let r=new AbortController,a=setTimeout(()=>r.abort(),3e4),o=await fetch(t,{signal:r.signal});if(!o.ok)throw Object.assign(new Error(i+" "+o.status),{final:o.status===404||o.status===410});let l=o.body.getReader(),c=[];for(;;){let{done:u,value:f}=await l.read();if(clearTimeout(a),u)break;a=setTimeout(()=>r.abort(),3e4),c.push(f),s+=f.length,wl+=f.length,an.progress(Math.min(wl/X0,1)*.86)}return new Blob(c)}catch(r){if(wl-=s,n>=2||r.final)throw r;await W0(700*(n+1))}}}var Bh=async i=>{let t=await Tl(i),e=new Uint8Array(await t.slice(0,2).arrayBuffer());return e[0]===31&&e[1]===139&&(t=await new Response(t.stream().pipeThrough(new DecompressionStream("gzip"))).blob()),t.arrayBuffer()},q0=async i=>JSON.parse(await(await Tl(i)).text()),Y0=async i=>{let t=await Tl(i);try{return await createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{let e=new Image;return e.src=URL.createObjectURL(t),await e.decode(),e}},to=()=>new Promise(i=>{let t=new MessageChannel;t.port1.onmessage=i,t.port2.postMessage(0)});async function Z0(){let i=document.getElementById("c"),t=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820,e={canvas:i,phone:t,quality:t?.62:1,time:0,solids:[],extra:[],decks:[],posts:[],still:matchMedia("(prefers-reduced-motion:reduce)").matches};window.LE=e;let n;try{let Q=i.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!Q)throw 0;n=new $a({canvas:i,context:Q,antialias:!0,alpha:!1})}catch{an.fail("nogl");return}e.renderer=n,n.autoClear=!1,n.outputColorSpace=bi,n.info.autoReset=!1,n.sortObjects=!0,i.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),e.lost=!0,an.fail("lost")}),e.scene=new Si,e.shadowNear=new Si,e.shadowFar=new Si,e.camera=new Ge(42,1,.2,9e3);for(let Q of[e.scene,e.shadowNear,e.shadowFar])Q.matrixWorldAutoUpdate=!1;let s=setTimeout(()=>an.slow(),12e3),r;try{let Q=["world.json","site.json","plants.json"],[Y,it,ft,dt,pt,...yt]=await Promise.all([...Q.map(q0),Bh("world.bin"),Bh("plants.bin"),...["ground","mask","canopy","ring","far","leaf","bark","s_litter","s_cover","s_rock","s_sand","s_straw"].map(vt=>Y0(vt+".webp"))]);r={J:Y,site:it,PJ:ft,wb:dt,pb:pt,im:yt}}catch(Q){clearTimeout(s),console.error(Q),an.fail("fail");return}clearTimeout(s),an.progress(.9),await to();let{J:a,site:o,PJ:l,wb:c,pb:u,im:f}=r;e.J=a,e.PJ=l,e.PB=u,e.wb=c,e.site=o,o.pools=a.pools;let h=e.D={},d={"<f4":Float32Array,"<u4":Uint32Array,"<i2":Int16Array,i1:Int8Array};for(let Q in a.i){let[Y,it,ft]=a.i[Q];h[Q]=d[ft]?new d[ft](c,Y,it):[Y,it]}let y=Math.min(8,n.capabilities.getMaxAnisotropy()),R=(Q,Y,it=!0)=>{let ft=new Be(Q);return ft.flipY=!1,ft.premultiplyAlpha=!1,ft.colorSpace=wn,ft.wrapS=ft.wrapT=Y?ti:cn,ft.minFilter=it?pn:ge,ft.magFilter=ge,ft.generateMipmaps=it,ft.anisotropy=y,ft.needsUpdate=!0,ft},[g,p,B,V,S,O,M,I,m,w,U,G]=f;e.tex={ground:R(g),mask:R(p,!1,!0),canopy:R(B),ring:R(V),far:R(S),leaf:R(O),bark:R(M,!0),litter:R(I,!0),cover:R(m,!0),rock:R(w,!0),sand:R(U,!0),straw:R(G,!0)};for(let Q in e.tex){let Y=e.tex[Q],it=Y.image;n.initTexture(Y),it.close?.(),await to()}an.progress(.91);let q=()=>({value:new rt}),T=Q=>({value:Q}),P=new fn(new Uint8Array([0,255,128,255]),1,1);P.needsUpdate=!0;let x=e.U={uCam:q(),uSun:q(),uSunC:q(),uUp:q(),uDn:q(),uMoon:q(),uTime:T(0),uNight:T(0),uFog:T(0),uExp:T(1),uWet:T(0),uCamL:T(-99),uClr:T(new oe(0,0,0,0)),uK:T(new rt(.42,.072,.052)),uWs:q(),uCanopy:T(e.tex.canopy),uLamp:T(null),uRip:T(bh()),uShN:T(null),uShF:T(null),uMN:T(new ue),uMF:T(new ue),uTx:T(new Qt(.1,.4)),uZen:q(),uHor:q(),uGlow:q(),uFogC:q()};e.depthMat=(Q,Y,it)=>new fe({glslVersion:Le,vertexShader:Q,fragmentShader:Y||"precision highp float;layout(location=0) out vec4 oC;void main(){oC=vec4(1.);}",uniforms:it||{},side:Ee});let v=0;e.touched=()=>{v=0},Ph(e),Mh(e),an.progress(.92),await to(),Sh(e),Eh(e),an.progress(.95),await to(),e.plants=Ah(e),e.small=Ch(e);let _=e.env=Ih(e);e.route=Lh(e);let E=e.nav=Dh(e);E.rideEnd=Math.min(e.river.len-6,1180);let A=Q=>{e.trees.on=Q,x.uCanopy.value=Q?e.tex.canopy:P,e.plants.show(Q),_.redo()},N=0,F=1,C=t?1.75:2,z=()=>{let Q=innerWidth,Y=innerHeight,it=Math.min(devicePixelRatio||1,C,Math.sqrt((t?22e5:38e5)/(Q*Y)))*F;(it!==N||i._w!==Q||i._h!==Y)&&(N=it,i._w=Q,i._h=Y,n.setPixelRatio(it),n.setSize(Q,Y,!1),e.camera.aspect=Q/Y,e.camera.updateProjectionMatrix(),e.touched())};e.setLight=Q=>{_.set(Q),e.touched()},e.setTrees=A,_.set("day"),z(),E.home();let X=performance.now(),Z=0,$=0,k=0,H=new ue;function nt(Q){if(e.raf=requestAnimationFrame(nt),e.lost)return;let Y=(Q-X)/1e3;v+=Y,!(v>25&&E.mode!=="float"&&(k^=1))&&(X=Q,z(),e.time+=Math.min(Y,.1),x.uTime.value=e.time,e.draw(Y),Y<.25&&v<20&&!document.hidden&&(Z+=Y,++$>=45&&(Z/$>.03&&F>.5&&(F=Math.max(.5,F*.84),F<.75&&(e.quality=Math.min(e.quality,.7))),Z=$=0)))}e.draw=Q=>{E.update(Q);let Y=e.camera,it=Y.position;x.uCam.value.copy(it),x.uWet.value=E.wet?1:0,x.uCamL.value=E.wet?E.level:-99,H.copy(Y.projectionMatrix).invert().premultiply(Y.matrixWorld),_.sky.uniforms.uInv.value.copy(H);let ft=E.state(),dt=x.uClr.value,pt=e.clear&&E.mode==="map"&&ft.d<330?e.clear[3]:0;if(pt&&(dt.x!==e.clear[0]||dt.z!==e.clear[2])&&dt.set(e.clear[0],e.clear[1],e.clear[2],0),dt.w!==pt){let Vt=dt.w;dt.w=e.still?pt:pt>Vt?Math.min(pt,Vt+Q*26):Math.max(pt,Vt-Q*40),dt.w===pt&&_.stale()}let yt=E.mode==="map"?Math.min(Math.max(ft.d*.62,34),230):42,vt=ft.x,Ot=ft.z;yt=[34,42,60,90,140,230].find(Vt=>Vt>=yt)||230;let Gt=E.mode==="map"?0:24;_.near(vt+Math.sin(ft.az)*Gt,e.hAt(vt,Ot)+2,Ot-Math.cos(ft.az)*Gt,yt),e.plants.update(Y);let Jt=e.small;if(Jt.grass.visible=E.mode!=="map"||it.y-e.hAt(it.x,it.z)<11,Jt.weed.visible=E.mode!=="map"||it.y-e.hAt(it.x,it.z)<22,Jt.fish.visible=Jt.weed.visible||ft.d<120,Jt.weed.visible){let[Vt]=e.river.near(it.x,it.z),Ht=e.river.at(Vt),K=e.river.at(Vt+6),se=Math.hypot(K.x-Ht.x,K.z-Ht.z)||1;Jt.weed.material.uniforms.uFlow.value.set((K.x-Ht.x)/se,(K.z-Ht.z)/se)}n.info.reset(),n.setRenderTarget(null),n.clear(!0,!0,!1),n.render(e.scene,Y),an.frame(Q)},document.addEventListener("visibilitychange",()=>{X=performance.now()}),!e.lost&&(e.draw(.016),!e.lost&&(an.progress(1),an.ready(e),requestAnimationFrame(Q=>{X=Q,nt(Q)})))}Z0().catch(i=>{console.error(i),an.fail("fail")});
