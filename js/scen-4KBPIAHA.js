import{a as Jf}from"./scen-UVQKOG64.js";var Jh=0,hc=1,jh=2;var uc=1,ro=2,Bn=3,ti=0,Ye=1,Oe=2,ri=0,Bi=1,kr=2,fc=3,dc=4,Kh=5,Mi=100,Qh=101,tu=102,eu=103,nu=104,iu=200,su=201,ru=202,au=203,Ra=204,Ia=205,ou=206,lu=207,cu=208,hu=209,uu=210,fu=211,du=212,pu=213,mu=214,ao=0,oo=1,lo=2,Oi=3,co=4,ho=5,uo=6,fo=7,pc=0,gu=1,vu=2,ai=0,xu=1,_u=2,yu=3,Mu=4,Su=5,bu=6,po=7,Jl="attached",wu="detached",mc=300,qi=301,Yi=302,mo=303,go=304,Vr=306,Pa=1e3,_i=1001,Da=1002,rn=1003,Tu=1004;var Hr=1005;var un=1006,vo=1007;var Ti=1008;var Pn=1009,gc=1010,vc=1011,Fs=1012,xo=1013,Ai=1014,Sn=1015,Us=1016,_o=1017,yo=1018,Ns=1020,xc=35902,_c=35899,yc=1021,Mc=1022,mn=1023,xs=1026,Bs=1027,Mo=1028,So=1029,Sc=1030,bo=1031;var wo=1033,Gr=33776,Wr=33777,Xr=33778,qr=33779,To=35840,Ao=35841,Eo=35842,Co=35843,Ro=36196,Io=37492,Po=37496,Do=37808,Lo=37809,Fo=37810,Uo=37811,No=37812,Bo=37813,Oo=37814,zo=37815,ko=37816,Vo=37817,Ho=37818,Go=37819,Wo=37820,Xo=37821,qo=36492,Yo=36494,Zo=36495,$o=36283,Jo=36284,jo=36285,Ko=36286;var or=2300,La=2301,Ca=2302,jl=2400,Kl=2401,Ql=2402;var Au=3200,Qo=3201;var bc=0,Eu=1,oi="",We="srgb",zi="srgb-linear",lr="linear",ve="srgb";var Ni=7680;var tc=519,Cu=512,Ru=513,Iu=514,wc=515,Pu=516,Du=517,Lu=518,Fu=519,ec=35044,Tc=35048;var Ac="300 es",En=2e3,cr=2001;var ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yl=Math.PI/180,Fa=180/Math.PI;function Zi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[s&255]+Ze[s>>8&255]+Ze[s>>16&255]+Ze[s>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function jf(s,t){return(s%t+t)%t}function Ml(s,t,e){return(1-e)*s+e*t}function Js(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var pt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[a+0],p=r[a+1],v=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=v,t[e+3]=_;return}if(h!==_||l!==f||c!==p||u!==v){let m=1-o,d=l*f+c*p+u*v+h*_,S=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let T=Math.sqrt(y),b=Math.atan2(T,d*S);m=Math.sin(m*b)/T,o=Math.sin(o*b)/T}let x=o*S;if(l=l*m+f*x,c=c*m+p*x,u=u*m+v*x,h=h*m+_*x,m===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[a],f=r[a+1],p=r[a+2],v=r[a+3];return t[e]=o*v+u*h+l*p-c*f,t[e+1]=l*v+u*f+c*h-o*p,t[e+2]=c*v+u*p+o*f-l*h,t[e+3]=u*v-o*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),h=o(r/2),f=l(n/2),p=l(i/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"YXZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"ZXY":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"ZYX":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"YZX":this._x=f*u*h+c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h-f*p*v;break;case"XZY":this._x=f*u*h-c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=i+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new U,gh=new fn,Jt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],v=n[8],_=i[0],m=i[3],d=i[6],S=i[1],y=i[4],x=i[7],T=i[2],b=i[5],R=i[8];return r[0]=a*_+o*S+l*T,r[3]=a*m+o*y+l*b,r[6]=a*d+o*x+l*R,r[1]=c*_+u*S+h*T,r[4]=c*m+u*y+h*b,r[7]=c*d+u*x+h*R,r[2]=f*_+p*S+v*T,r[5]=f*m+p*y+v*b,r[8]=f*d+p*x+v*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,v=e*h+n*f+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=h*_,t[1]=(i*c-u*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(u*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(bl.makeScale(t,e)),this}rotate(t){return this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bl=new Jt;function Ec(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Uu(){let s=hr("canvas");return s.style.display="block",s}var vh={};function _s(s){s in vh||(vh[s]=!0,console.warn(s))}function Nu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kf(){let s={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return _s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return _s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zi]:{primaries:t,whitePoint:n,transfer:lr,toXYZ:xh,fromXYZ:_h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:xh,fromXYZ:_h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),s}var le=Kf();function Kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ss,Ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ss===void 0&&(ss=hr("canvas")),ss.width=t.width,ss.height=t.height;let i=ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qf=0,ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(wl(i[a].image)):r.push(wl(i[a]))}else r=wl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function wl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ua.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var td=0,Tl=new U,qe=class s extends ei{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=_i,i=_i,r=un,a=Ti,o=mn,l=Pn,c=s.DEFAULT_ANISOTROPY,u=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Zi(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pa:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pa:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=mc;qe.DEFAULT_ANISOTROPY=1;var re=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],v=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(p+1)/2,T=(d+1)/2,b=(u+f)/4,R=(h+_)/4,E=(v+m)/4;return y>x&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=R/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=E/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=R/r,i=E/r),this.set(n,i,r,e),this}let S=Math.sqrt((m-v)*(m-v)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-v)/S,this.y=(h-_)/S,this.z=(f-u)/S,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new qe(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ur=class extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),sa.subVectors(this.max,js),rs.subVectors(t.a,js),as.subVectors(t.b,js),os.subVectors(t.c,js),fi.subVectors(as,rs),di.subVectors(os,as),Di.subVectors(rs,os);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Di.z,Di.y,fi.z,0,-fi.x,di.z,0,-di.x,Di.z,0,-Di.x,-fi.y,fi.x,0,-di.y,di.x,0,-Di.y,Di.x,0];return!Al(e,rs,as,os,sa)||(e=[1,0,0,0,1,0,0,0,1],!Al(e,rs,as,os,sa))?!1:(ra.crossVectors(fi,di),e=[ra.x,ra.y,ra.z],Al(e,rs,as,os,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yn=[new U,new U,new U,new U,new U,new U,new U,new U],wn=new U,ia=new Cn,rs=new U,as=new U,os=new U,fi=new U,di=new U,Di=new U,js=new U,sa=new U,ra=new U,Li=new U;function Al(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Li.fromArray(s,r);let o=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),u=n.dot(Li);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ed=new Cn,Ks=new U,El=new U,Rn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ed.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(El)),this.expandByPoint(Ks.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zn=new U,Cl=new U,aa=new U,pi=new U,Rl=new U,oa=new U,Il=new U,Ms=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Cl.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Cl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=pi.dot(this.direction),l=-pi.dot(aa),c=pi.lengthSq(),u=Math.abs(1-a*a),h,f,p,v;if(u>0)if(h=a*l-o,f=a*o-l,v=r*u,h>=0)if(f>=-v)if(f<=v){let _=1/u;h*=_,f*=_,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Cl).addScaledVector(aa,f),p}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),i=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,i,r){Rl.subVectors(e,t),oa.subVectors(n,t),Il.crossVectors(Rl,oa);let a=this.direction.dot(Il),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;pi.subVectors(this.origin,t);let l=o*this.direction.dot(oa.crossVectors(pi,oa));if(l<0)return null;let c=o*this.direction.dot(Rl.cross(pi));if(c<0||l+c>a)return null;let u=-o*pi.dot(Il);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class s{constructor(t,e,n,i,r,a,o,l,c,u,h,f,p,v,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,h,f,p,v,_,m)}set(t,e,n,i,r,a,o,l,c,u,h,f,p,v,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=v,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*h,v=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+v*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=v+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,v=c*u,_=c*h;e[0]=f+_*o,e[4]=v*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-v,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,v=c*u,_=c*h;e[0]=f-_*o,e[4]=-a*h,e[8]=v+p*o,e[1]=p+v*o,e[5]=a*u,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*h,v=o*u,_=o*h;e[0]=l*u,e[4]=v*c-p,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=p*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,v=o*l,_=o*c;e[0]=l*u,e[4]=_-f*h,e[8]=v*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+v,e[10]=f-_*h}else if(t.order==="XZY"){let f=a*l,p=a*c,v=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=a*u,e[9]=p*h-v,e[2]=v*h-p,e[6]=o*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nd,t,id)}lookAt(t,e,n){let i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),mi.crossVectors(n,cn),mi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),mi.crossVectors(n,cn)),mi.normalize(),la.crossVectors(cn,mi),i[0]=mi.x,i[4]=la.x,i[8]=cn.x,i[1]=mi.y,i[5]=la.y,i[9]=cn.y,i[2]=mi.z,i[6]=la.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],v=n[2],_=n[6],m=n[10],d=n[14],S=n[3],y=n[7],x=n[11],T=n[15],b=i[0],R=i[4],E=i[8],g=i[12],M=i[1],A=i[5],D=i[9],P=i[13],F=i[2],N=i[6],B=i[10],W=i[14],H=i[3],J=i[7],rt=i[11],mt=i[15];return r[0]=a*b+o*M+l*F+c*H,r[4]=a*R+o*A+l*N+c*J,r[8]=a*E+o*D+l*B+c*rt,r[12]=a*g+o*P+l*W+c*mt,r[1]=u*b+h*M+f*F+p*H,r[5]=u*R+h*A+f*N+p*J,r[9]=u*E+h*D+f*B+p*rt,r[13]=u*g+h*P+f*W+p*mt,r[2]=v*b+_*M+m*F+d*H,r[6]=v*R+_*A+m*N+d*J,r[10]=v*E+_*D+m*B+d*rt,r[14]=v*g+_*P+m*W+d*mt,r[3]=S*b+y*M+x*F+T*H,r[7]=S*R+y*A+x*N+T*J,r[11]=S*E+y*D+x*B+T*rt,r[15]=S*g+y*P+x*W+T*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],v=t[3],_=t[7],m=t[11],d=t[15];return v*(+r*l*h-i*c*h-r*o*f+n*c*f+i*o*p-n*l*p)+_*(+e*l*p-e*c*f+r*a*f-i*a*p+i*c*u-r*l*u)+m*(+e*c*h-e*o*p-r*a*h+n*a*p+r*o*u-n*c*u)+d*(-i*o*u-e*l*h+e*o*f+i*a*h-n*a*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],v=t[12],_=t[13],m=t[14],d=t[15],S=h*m*c-_*f*c+_*l*p-o*m*p-h*l*d+o*f*d,y=v*f*c-u*m*c-v*l*p+a*m*p+u*l*d-a*f*d,x=u*_*c-v*h*c+v*o*p-a*_*p-u*o*d+a*h*d,T=v*h*l-u*_*l-v*o*f+a*_*f+u*o*m-a*h*m,b=e*S+n*y+i*x+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return t[0]=S*R,t[1]=(_*f*r-h*m*r-_*i*p+n*m*p+h*i*d-n*f*d)*R,t[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*d+n*l*d)*R,t[3]=(h*l*r-o*f*r-h*i*c+n*f*c+o*i*p-n*l*p)*R,t[4]=y*R,t[5]=(u*m*r-v*f*r+v*i*p-e*m*p-u*i*d+e*f*d)*R,t[6]=(v*l*r-a*m*r-v*i*c+e*m*c+a*i*d-e*l*d)*R,t[7]=(a*f*r-u*l*r+u*i*c-e*f*c-a*i*p+e*l*p)*R,t[8]=x*R,t[9]=(v*h*r-u*_*r-v*n*p+e*_*p+u*n*d-e*h*d)*R,t[10]=(a*_*r-v*o*r+v*n*c-e*_*c-a*n*d+e*o*d)*R,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*p-e*o*p)*R,t[12]=T*R,t[13]=(u*_*i-v*h*i+v*n*f-e*_*f-u*n*m+e*h*m)*R,t[14]=(v*o*i-a*_*i-v*n*l+e*_*l+a*n*m-e*o*m)*R,t[15]=(a*h*i-u*o*i+u*n*l-e*h*l-a*n*f+e*o*f)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,v=r*h,_=a*u,m=a*h,d=o*h,S=l*c,y=l*u,x=l*h,T=n.x,b=n.y,R=n.z;return i[0]=(1-(_+d))*T,i[1]=(p+x)*T,i[2]=(v-y)*T,i[3]=0,i[4]=(p-x)*b,i[5]=(1-(f+d))*b,i[6]=(m+S)*b,i[7]=0,i[8]=(v+y)*R,i[9]=(m-S)*R,i[10]=(1-(f+_))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ls.set(i[0],i[1],i[2]).length(),a=ls.set(i[4],i[5],i[6]).length(),o=ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);let c=1/r,u=1/a,h=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,e.setFromRotationMatrix(Tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=En,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),v,_;if(l)v=r/(a-r),_=a*r/(a-r);else if(o===En)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===cr)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=En,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),v,_;if(l)v=1/(a-r),_=a/(a-r);else if(o===En)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===cr)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new U,Tn=new Bt,nd=new U(0,0,0),id=new U(1,1,1),mi=new U,la=new U,cn=new U,yh=new Bt,Mh=new fn,tn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sd=0,Sh=new U,cs=new fn,$n=new Bt,ca=new U,Qs=new U,rd=new U,ad=new fn,bh=new U(1,0,0),wh=new U(0,1,0),Th=new U(0,0,1),Ah={type:"added"},od={type:"removed"},hs={type:"childadded",child:null},Pl={type:"childremoved",child:null},be=class s extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new tn,n=new fn,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Jt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Qs,ca,this.up):$n.lookAt(ca,Qs,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),cs.setFromRotationMatrix($n),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ah),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(od),Pl.child=t,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ah),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};be.DEFAULT_UP=new U(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new U,Jn=new U,Dl=new U,jn=new U,us=new U,fs=new U,Eh=new U,Ll=new U,Fl=new U,Ul=new U,Nl=new re,Bl=new re,Ol=new re,xi=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),An.subVectors(t,e),i.cross(An);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){An.subVectors(i,e),Jn.subVectors(n,e),Dl.subVectors(t,e);let a=An.dot(An),o=An.dot(Jn),l=An.dot(Dl),c=Jn.dot(Jn),u=Jn.dot(Dl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Nl.setScalar(0),Bl.setScalar(0),Ol.setScalar(0),Nl.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Nl,r.x),a.addScaledVector(Bl,r.y),a.addScaledVector(Ol,r.z),a}static isFrontFacing(t,e,n,i){return An.subVectors(n,e),Jn.subVectors(t,e),An.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),An.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;us.subVectors(i,n),fs.subVectors(r,n),Ll.subVectors(t,n);let l=us.dot(Ll),c=fs.dot(Ll);if(l<=0&&c<=0)return e.copy(n);Fl.subVectors(t,i);let u=us.dot(Fl),h=fs.dot(Fl);if(u>=0&&h<=u)return e.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(us,a);Ul.subVectors(t,r);let p=us.dot(Ul),v=fs.dot(Ul);if(v>=0&&p<=v)return e.copy(r);let _=p*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(fs,o);let m=u*v-p*h;if(m<=0&&h-u>=0&&p-v>=0)return Eh.subVectors(r,i),o=(h-u)/(h-u+(p-v)),e.copy(i).addScaledVector(Eh,o);let d=1/(m+_+f);return a=_*d,o=f*d,e.copy(n).addScaledVector(us,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},ha={h:0,s:0,l:0};function zl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=jf(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zl(a,r,t+1/3),this.g=zl(a,r,t),this.b=zl(a,r,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return le.workingToColorSpace($e.copy(this),t),Math.round(ee($e.r*255,0,255))*65536+Math.round(ee($e.g*255,0,255))*256+Math.round(ee($e.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace($e.copy(this),e);let n=$e.r,i=$e.g,r=$e.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=We){le.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,i=$e.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(ha);let n=Ml(gi.h,ha.h,e),i=Ml(gi.s,ha.s,e),r=Ml(gi.l,ha.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Pt;Pt.NAMES=Bu;var ld=0,Nn=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Bi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ia,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ia&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},en=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new U,ua=new pt,cd=0,oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Js(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Js(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Js(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Js(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}};var dr=class extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},hd=0,yn=new Bt,kl=new be,ds=new U,hn=new Cn,tr=new Cn,He=new U,Ae=class s extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ec(t)?pr:dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(hn.min,tr.min),hn.expandByPoint(He),He.addVectors(hn.max,tr.max),hn.expandByPoint(He)):(hn.expandByPoint(tr.min),hn.expandByPoint(tr.max))}hn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)He.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(t,c),He.add(ds)),i=Math.max(i,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new U,l[E]=new U;let c=new U,u=new U,h=new U,f=new pt,p=new pt,v=new pt,_=new U,m=new U;function d(E,g,M){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,g),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,g),v.fromBufferAttribute(r,M),u.sub(c),h.sub(c),p.sub(f),v.sub(f);let A=1/(p.x*v.y-v.x*p.y);isFinite(A)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(A),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(A),o[E].add(_),o[g].add(_),o[M].add(_),l[E].add(m),l[g].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,g=S.length;E<g;++E){let M=S[E],A=M.start,D=M.count;for(let P=A,F=A+D;P<F;P+=3)d(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new U,x=new U,T=new U,b=new U;function R(E){T.fromBufferAttribute(i,E),b.copy(T);let g=o[E];y.copy(g),y.sub(T.multiplyScalar(T.dot(g))).normalize(),x.crossVectors(b,g);let A=x.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,A)}for(let E=0,g=S.length;E<g;++E){let M=S[E],A=M.start,D=M.count;for(let P=A,F=A+D;P<F;P+=3)R(t.getX(P+0)),R(t.getX(P+1)),R(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){let v=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,v=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let d=0;d<u;d++)f[v++]=c[p++]}return new oe(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ch=new Bt,Fi=new Ms,fa=new Rn,Rh=new U,da=new U,pa=new U,ma=new U,Vl=new U,ga=new U,Ih=new U,va=new U,ce=class extends be{constructor(t=new Ae,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Vl.fromBufferAttribute(h,t),a?ga.addScaledVector(Vl,u):ga.addScaledVector(Vl.sub(e),u))}e.add(ga)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(fa.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(fa,Rh)===null||Fi.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ch.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let m=f[v],d=a[m.materialIndex],S=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,T=y;x<T;x+=3){let b=o.getX(x),R=o.getX(x+1),E=o.getX(x+2);i=xa(this,d,t,n,c,u,h,b,R,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let v=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){let S=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);i=xa(this,a,t,n,c,u,h,S,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let m=f[v],d=a[m.materialIndex],S=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,T=y;x<T;x+=3){let b=x,R=x+1,E=x+2;i=xa(this,d,t,n,c,u,h,b,R,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let v=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){let S=m,y=m+1,x=m+2;i=xa(this,a,t,n,c,u,h,S,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function ud(s,t,e,n,i,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ti,o),l===null)return null;va.copy(o),va.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:s}}function xa(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,da),s.getVertexPosition(l,pa),s.getVertexPosition(c,ma);let u=ud(s,t,e,n,da,pa,ma,Ih);if(u){let h=new U;xi.getBarycoord(Ih,da,pa,ma,h),i&&(u.uv=xi.getInterpolatedAttribute(i,o,l,c,h,new pt)),r&&(u.uv1=xi.getInterpolatedAttribute(r,o,l,c,h,new pt)),a&&(u.normal=xi.getInterpolatedAttribute(a,o,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};xi.getNormal(da,pa,ma,f.normal),u.face=f,u.barycoord=h}return u}var ni=class s extends Ae{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,i,a,2),v("x","z","y",1,-1,t,n,-e,i,a,3),v("x","y","z",1,-1,t,e,n,i,r,4),v("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(h,2));function v(_,m,d,S,y,x,T,b,R,E,g){let M=x/R,A=T/E,D=x/2,P=T/2,F=b/2,N=R+1,B=E+1,W=0,H=0,J=new U;for(let rt=0;rt<B;rt++){let mt=rt*A-P;for(let Nt=0;Nt<N;Nt++){let zt=Nt*M-D;J[_]=zt*S,J[m]=mt*y,J[d]=F,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[d]=b>0?1:-1,u.push(J.x,J.y,J.z),h.push(Nt/R),h.push(1-rt/E),W+=1}}for(let rt=0;rt<E;rt++)for(let mt=0;mt<R;mt++){let Nt=f+mt+N*rt,zt=f+mt+N*(rt+1),Qt=f+(mt+1)+N*(rt+1),$t=f+(mt+1)+N*rt;l.push(Nt,zt,$t),l.push(zt,Qt,$t),H+=6}o.addGroup(p,H,g),p+=H,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $i(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let n=$i(s[e]);for(let i in n)t[i]=n[i]}return t}function fd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Cc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Ou={clone:$i,merge:je},dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mr=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new U,Ph=new pt,Dh=new pt,Xe=class extends mr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Ph,Dh),e.subVectors(Dh,Ph)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=-90,ms=1,Oa=class extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(ps,ms,t,e);i.layers=this.layers,this.add(i);let r=new Xe(ps,ms,t,e);r.layers=this.layers,this.add(r);let a=new Xe(ps,ms,t,e);a.layers=this.layers,this.add(a);let o=new Xe(ps,ms,t,e);o.layers=this.layers,this.add(o);let l=new Xe(ps,ms,t,e);l.layers=this.layers,this.add(l);let c=new Xe(ps,ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},gr=class extends qe{constructor(t=[],e=qi,n,i,r,a,o,l,c,u){super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},za=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new gr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ni(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:ri});r.uniforms.tEquirect.value=e;let a=new ce(i,r),o=e.minFilter;return e.minFilter===Ti&&(e.minFilter=un),new Oa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ie=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var vr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bs=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Lh=new U,Fh=new re,Uh=new re,gd=new U,Nh=new Bt,_a=new U,Hl=new Rn,Bh=new Bt,Gl=new Ms,ws=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jl,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_a),this.boundingSphere.expandByPoint(_a)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hl.copy(this.boundingSphere),Hl.applyMatrix4(i),t.ray.intersectsSphere(Hl)!==!1&&(Bh.copy(i).invert(),Gl.copy(t.ray).applyMatrix4(Bh),!(this.boundingBox!==null&&Gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new re,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Fh.fromBufferAttribute(i.attributes.skinIndex,t),Uh.fromBufferAttribute(i.attributes.skinWeight,t),Lh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Uh.getComponent(r);if(a!==0){let o=Fh.getComponent(r);Nh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(gd.copy(Lh).applyMatrix4(Nh),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ts=class extends be{constructor(){super(),this.isBone=!0,this.type="Bone"}},xr=class extends qe{constructor(t=null,e=1,n=1,i,r,a,o,l,c=rn,u=rn,h,f){super(null,a,o,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oh=new Bt,vd=new Bt,_r=class s{constructor(t=[],e=[]){this.uuid=Zi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Bt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:vd;Oh.multiplyMatrices(o,e[r]),Oh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new xr(e,t,t,mn,Sn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ts),this.bones.push(a),this.boneInverses.push(new Bt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},Si=class extends oe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new Bt,zh=new Bt,ya=[],kh=new Cn,xd=new Bt,er=new ce,nr=new Rn,In=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),kh.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),nr.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gs),zh.multiplyMatrices(n,gs),er.matrixWorld=zh,er.raycast(t,ya);for(let a=0,o=ya.length;a<o;a++){let l=ya[a];l.instanceId=r,l.object=this,e.push(l)}ya.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(i*this.count),i,this.count,Mo,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wl=new U,_d=new U,yd=new Jt,Un=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Wl.subVectors(n,e).cross(_d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yd.getNormalMatrix(t),i=this.coplanarPoint(Wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Rn,Md=new pt(.5,.5),Ma=new U,As=class{constructor(t=new Un,e=new Un,n=new Un,i=new Un,r=new Un,a=new Un){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],v=r[8],_=r[9],m=r[10],d=r[11],S=r[12],y=r[13],x=r[14],T=r[15];if(i[0].setComponents(c-a,p-u,d-v,T-S).normalize(),i[1].setComponents(c+a,p+u,d+v,T+S).normalize(),i[2].setComponents(c+o,p+h,d+_,T+y).normalize(),i[3].setComponents(c-o,p-h,d-_,T-y).normalize(),n)i[4].setComponents(l,f,m,x).normalize(),i[5].setComponents(c-l,p-f,d-m,T-x).normalize();else if(i[4].setComponents(c-l,p-f,d-m,T-x).normalize(),e===En)i[5].setComponents(c+l,p+f,d+m,T+x).normalize();else if(e===cr)i[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);let e=Md.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ma.x=i.normal.x>0?t.max.x:t.min.x,Ma.y=i.normal.y>0?t.max.y:t.min.y,Ma.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ka=class extends Nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vh=new Bt,nc=new Ms,Sa=new Rn,ba=new U,yr=class extends be{constructor(t=new Ae,e=new ka){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(i),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Vh.copy(i).invert(),nc.copy(t.ray).applyMatrix4(Vh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=f,_=p;v<_;v++){let m=c.getX(v);ba.fromBufferAttribute(h,m),Hh(ba,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,_=p;v<_;v++)ba.fromBufferAttribute(h,v),Hh(ba,v,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hh(s,t,e,n,i,r,a){let o=nc.distanceSqToPoint(s);if(o<e){let l=new U;nc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Mr=class extends qe{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sr=class extends qe{constructor(t,e,n=Ai,i,r,a,o=rn,l=rn,c,u=xs,h=1){if(u!==xs&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},br=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wr=class s extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,u=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=n+h/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tr=class s extends Ae{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],p=[],v=0,_=[],m=n/2,d=0;S(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ae(h,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(p,2));function S(){let x=new U,T=new U,b=0,R=(e-t)/n;for(let E=0;E<=r;E++){let g=[],M=E/r,A=M*(e-t)+t;for(let D=0;D<=i;D++){let P=D/i,F=P*l+o,N=Math.sin(F),B=Math.cos(F);T.x=A*N,T.y=-M*n+m,T.z=A*B,h.push(T.x,T.y,T.z),x.set(N,R,B).normalize(),f.push(x.x,x.y,x.z),p.push(P,1-M),g.push(v++)}_.push(g)}for(let E=0;E<i;E++)for(let g=0;g<r;g++){let M=_[g][E],A=_[g+1][E],D=_[g+1][E+1],P=_[g][E+1];(t>0||g!==0)&&(u.push(M,A,P),b+=3),(e>0||g!==r-1)&&(u.push(A,D,P),b+=3)}c.addGroup(d,b,0),d+=b}function y(x){let T=v,b=new pt,R=new U,E=0,g=x===!0?t:e,M=x===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),v++;let A=v;for(let D=0;D<=i;D++){let F=D/i*l+o,N=Math.cos(F),B=Math.sin(F);R.x=g*B,R.y=m*M,R.z=g*N,h.push(R.x,R.y,R.z),f.push(0,M,0),b.x=N*.5+.5,b.y=B*.5*M+.5,p.push(b.x,b.y),v++}for(let D=0;D<i;D++){let P=T+D,F=A+D;x===!0?u.push(F,F+1,P):u.push(F+1,F,P),E+=3}c.addGroup(d,E,x===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ar=class s extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let y=new U,x=new U,T=new U;for(let b=0;b<e.length;b+=3)p(e[b+0],y),p(e[b+1],x),p(e[b+2],T),l(y,x,T,S)}function l(S,y,x,T){let b=T+1,R=[];for(let E=0;E<=b;E++){R[E]=[];let g=S.clone().lerp(x,E/b),M=y.clone().lerp(x,E/b),A=b-E;for(let D=0;D<=A;D++)D===0&&E===b?R[E][D]=g:R[E][D]=g.clone().lerp(M,D/A)}for(let E=0;E<b;E++)for(let g=0;g<2*(b-E)-1;g++){let M=Math.floor(g/2);g%2===0?(f(R[E][M+1]),f(R[E+1][M]),f(R[E][M])):(f(R[E][M+1]),f(R[E+1][M+1]),f(R[E+1][M]))}}function c(S){let y=new U;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(S),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){let S=new U;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let x=m(S)/2/Math.PI+.5,T=d(S)/Math.PI+.5;a.push(x,1-T)}v(),h()}function h(){for(let S=0;S<a.length;S+=6){let y=a[S+0],x=a[S+2],T=a[S+4],b=Math.max(y,x,T),R=Math.min(y,x,T);b>.9&&R<.1&&(y<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),T<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function p(S,y){let x=S*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function v(){let S=new U,y=new U,x=new U,T=new U,b=new pt,R=new pt,E=new pt;for(let g=0,M=0;g<r.length;g+=9,M+=6){S.set(r[g+0],r[g+1],r[g+2]),y.set(r[g+3],r[g+4],r[g+5]),x.set(r[g+6],r[g+7],r[g+8]),b.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),E.set(a[M+4],a[M+5]),T.copy(S).add(y).add(x).divideScalar(3);let A=m(T);_(b,M+0,S,A),_(R,M+2,y,A),_(E,M+4,x,A)}}function _(S,y,x,T){T<0&&S.x===1&&(a[y]=S.x-1),x.x===0&&x.z===0&&(a[y]=T/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(a-u)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new pt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new Bt;for(let p=0;p<=t;p++){let v=p/t;i[p]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(ee(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,v))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(ee(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(i[v],p*v)),a[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Es=class extends dn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Va=class extends Es{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,i(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var wa=new U,Xl=new Rc,ql=new Rc,Yl=new Rc,Ha=class extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(wa.subVectors(i[0],i[1]).add(i[0]),c=wa);let h=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(wa.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=wa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),Xl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,v,_,m),ql.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,v,_,m),Yl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,v,_,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),ql.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Yl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Xl.calc(l),ql.calc(l),Yl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gh(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Sd(s,t){let e=1-s;return e*e*t}function bd(s,t){return 2*(1-s)*s*t}function wd(s,t){return s*s*t}function rr(s,t,e,n){return Sd(s,t)+bd(s,e)+wd(s,n)}function Td(s,t){let e=1-s;return e*e*e*t}function Ad(s,t){let e=1-s;return 3*e*e*s*t}function Ed(s,t){return 3*(1-s)*s*s*t}function Cd(s,t){return s*s*s*t}function ar(s,t,e,n,i){return Td(s,t)+Ad(s,e)+Ed(s,n)+Cd(s,i)}var Er=class extends dn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(t,i.x,r.x,a.x,o.x),ar(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends dn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(t,i.x,r.x,a.x,o.x),ar(t,i.y,r.y,a.y,o.y),ar(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cr=class extends dn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends dn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends dn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(rr(t,i.x,r.x,a.x),rr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends dn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(rr(t,i.x,r.x,a.x),rr(t,i.y,r.y,a.y),rr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(Gh(o,l.x,c.x,u.x,h.x),Gh(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new pt().fromArray(i))}return this}},ic=Object.freeze({__proto__:null,ArcCurve:Va,CatmullRomCurve3:Ha,CubicBezierCurve:Er,CubicBezierCurve3:Ga,EllipseCurve:Es,LineCurve:Cr,LineCurve3:Wa,QuadraticBezierCurve:Rr,QuadraticBezierCurve3:Xa,SplineCurve:Ir}),qa=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ic[i.type]().fromJSON(i))}return this}},Cs=class extends qa{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Cr(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Rr(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Er(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ir(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Es(t,e,n,i,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qn=class extends Cs{constructor(t){super(t),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Cs().fromJSON(i))}return this}};function Rd(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=zu(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Fd(s,t,r,e)),s.length>80*e){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<i;f+=e){let p=s[f],v=s[f+1];p<o&&(o=p),v<l&&(l=v),p>u&&(u=p),v>h&&(h=v)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Pr(r,a,e,o,l,c,0),a}function zu(s,t,e,n,i){let r;if(i===Xd(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Wh(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Wh(a/n|0,s[a],s[a+1],r);return r&&Rs(r,r.next)&&(Lr(r),r=r.next),r}function ki(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Rs(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&zd(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Pd(s,n,i,r):Id(s)){t.push(l.i,s.i,c.i),Lr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Dd(ki(s),t),Pr(s,t,e,n,i,r,2)):a===2&&Ld(s,t,e,n,i,r):Pr(ki(s),t,e,n,i,r,1);break}}}function Id(s){let t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,r,a),h=Math.min(o,l,c),f=Math.max(i,r,a),p=Math.max(o,l,c),v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=f&&v.y>=h&&v.y<=p&&sr(i,o,r,l,a,c,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Pd(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ie(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,h=r.y,f=a.y,p=Math.min(o,l,c),v=Math.min(u,h,f),_=Math.max(o,l,c),m=Math.max(u,h,f),d=sc(p,v,t,e,n),S=sc(_,m,t,e,n),y=s.prevZ,x=s.nextZ;for(;y&&y.z>=d&&x&&x.z<=S;){if(y.x>=p&&y.x<=_&&y.y>=v&&y.y<=m&&y!==i&&y!==a&&sr(o,u,l,h,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=v&&x.y<=m&&x!==i&&x!==a&&sr(o,u,l,h,c,f,x.x,x.y)&&Ie(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=_&&y.y>=v&&y.y<=m&&y!==i&&y!==a&&sr(o,u,l,h,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=p&&x.x<=_&&x.y>=v&&x.y<=m&&x!==i&&x!==a&&sr(o,u,l,h,c,f,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Dd(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Rs(n,i)&&Vu(n,e,e.next,i)&&Dr(n,i)&&Dr(i,n)&&(t.push(n.i,e.i,i.i),Lr(e),Lr(e.next),e=s=i),e=e.next}while(e!==s);return ki(e)}function Ld(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hd(a,o)){let l=Hu(a,o);a=ki(a,a.next),l=ki(l,l.next),Pr(a,t,e,n,i,r,0),Pr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Fd(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=zu(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Vd(c))}i.sort(Ud);for(let r=0;r<i.length;r++)e=Nd(i[r],e);return e}function Ud(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Nd(s,t){let e=Bd(s,t);if(!e)return t;let n=Hu(e,s);return ki(n,n.next),ki(e,e.next)}function Bd(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Rs(s,e))return e;do{if(Rs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ku(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);Dr(e,s)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&Od(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function Od(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function zd(s,t,e,n){let i=s;do i.z===0&&(i.z=sc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,kd(i)}function kd(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function sc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Vd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ku(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function sr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&ku(s,t,e,n,i,r,a,o)}function Hd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Gd(s,t)&&(Dr(s,t)&&Dr(t,s)&&Wd(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||Rs(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Rs(s,t){return s.x===t.x&&s.y===t.y}function Vu(s,t,e,n){let i=Aa(Ie(s,t,e)),r=Aa(Ie(s,t,n)),a=Aa(Ie(e,n,s)),o=Aa(Ie(e,n,t));return!!(i!==r&&a!==o||i===0&&Ta(s,e,t)||r===0&&Ta(s,n,t)||a===0&&Ta(e,s,n)||o===0&&Ta(e,t,n))}function Ta(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Aa(s){return s>0?1:s<0?-1:0}function Gd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Vu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Dr(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function Wd(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Hu(s,t){let e=rc(s.i,s.x,s.y),n=rc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wh(s,t,e,n){let i=rc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Lr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function rc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xd(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ac=class{static triangulate(t,e,n=2){return Rd(t,e,n)}},yi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Xh(t),qh(n,t);let a=t.length;e.forEach(Xh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,qh(n,e[l]);let o=ac.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Xh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function qh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Vi=class s extends Ae{constructor(t=new Qn([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ae(i,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:qd,y,x=!1,T,b,R,E;d&&(y=d.getSpacedPoints(u),x=!0,f=!1,T=d.computeFrenetFrames(u,!1),b=new U,R=new U,E=new U),f||(m=0,p=0,v=0,_=0);let g=o.extractPoints(c),M=g.shape,A=g.holes;if(!yi.isClockWise(M)){M=M.reverse();for(let st=0,tt=A.length;st<tt;st++){let K=A[st];yi.isClockWise(K)&&(A[st]=K.reverse())}}function P(st){let K=10000000000000001e-36,j=st[0];for(let ft=1;ft<=st.length;ft++){let at=ft%st.length,dt=st[at],qt=dt.x-j.x,Wt=dt.y-j.y,I=qt*qt+Wt*Wt,w=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(j.x),Math.abs(j.y)),V=K*w*w;if(I<=V){st.splice(at,1),ft--;continue}j=dt}}P(M),A.forEach(P);let F=A.length,N=M;for(let st=0;st<F;st++){let tt=A[st];M=M.concat(tt)}function B(st,tt,K){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(tt,K)}let W=M.length;function H(st,tt,K){let j,ft,at,dt=st.x-tt.x,qt=st.y-tt.y,Wt=K.x-st.x,I=K.y-st.y,w=dt*dt+qt*qt,V=dt*I-qt*Wt;if(Math.abs(V)>Number.EPSILON){let Y=Math.sqrt(w),it=Math.sqrt(Wt*Wt+I*I),Z=tt.x-qt/Y,Dt=tt.y+dt/Y,ut=K.x-I/it,Ct=K.y+Wt/it,Rt=((ut-Z)*I-(Ct-Dt)*Wt)/(dt*I-qt*Wt);j=Z+dt*Rt-st.x,ft=Dt+qt*Rt-st.y;let ot=j*j+ft*ft;if(ot<=2)return new pt(j,ft);at=Math.sqrt(ot/2)}else{let Y=!1;dt>Number.EPSILON?Wt>Number.EPSILON&&(Y=!0):dt<-Number.EPSILON?Wt<-Number.EPSILON&&(Y=!0):Math.sign(qt)===Math.sign(I)&&(Y=!0),Y?(j=-qt,ft=dt,at=Math.sqrt(w)):(j=dt,ft=qt,at=Math.sqrt(w/2))}return new pt(j/at,ft/at)}let J=[];for(let st=0,tt=N.length,K=tt-1,j=st+1;st<tt;st++,K++,j++)K===tt&&(K=0),j===tt&&(j=0),J[st]=H(N[st],N[K],N[j]);let rt=[],mt,Nt=J.concat();for(let st=0,tt=F;st<tt;st++){let K=A[st];mt=[];for(let j=0,ft=K.length,at=ft-1,dt=j+1;j<ft;j++,at++,dt++)at===ft&&(at=0),dt===ft&&(dt=0),mt[j]=H(K[j],K[at],K[dt]);rt.push(mt),Nt=Nt.concat(mt)}let zt;if(m===0)zt=yi.triangulateShape(N,A);else{let st=[],tt=[];for(let K=0;K<m;K++){let j=K/m,ft=p*Math.cos(j*Math.PI/2),at=v*Math.sin(j*Math.PI/2)+_;for(let dt=0,qt=N.length;dt<qt;dt++){let Wt=B(N[dt],J[dt],at);At(Wt.x,Wt.y,-ft),j===0&&st.push(Wt)}for(let dt=0,qt=F;dt<qt;dt++){let Wt=A[dt];mt=rt[dt];let I=[];for(let w=0,V=Wt.length;w<V;w++){let Y=B(Wt[w],mt[w],at);At(Y.x,Y.y,-ft),j===0&&I.push(Y)}j===0&&tt.push(I)}}zt=yi.triangulateShape(st,tt)}let Qt=zt.length,$t=v+_;for(let st=0;st<W;st++){let tt=f?B(M[st],Nt[st],$t):M[st];x?(R.copy(T.normals[0]).multiplyScalar(tt.x),b.copy(T.binormals[0]).multiplyScalar(tt.y),E.copy(y[0]).add(R).add(b),At(E.x,E.y,E.z)):At(tt.x,tt.y,0)}for(let st=1;st<=u;st++)for(let tt=0;tt<W;tt++){let K=f?B(M[tt],Nt[tt],$t):M[tt];x?(R.copy(T.normals[st]).multiplyScalar(K.x),b.copy(T.binormals[st]).multiplyScalar(K.y),E.copy(y[st]).add(R).add(b),At(E.x,E.y,E.z)):At(K.x,K.y,h/u*st)}for(let st=m-1;st>=0;st--){let tt=st/m,K=p*Math.cos(tt*Math.PI/2),j=v*Math.sin(tt*Math.PI/2)+_;for(let ft=0,at=N.length;ft<at;ft++){let dt=B(N[ft],J[ft],j);At(dt.x,dt.y,h+K)}for(let ft=0,at=A.length;ft<at;ft++){let dt=A[ft];mt=rt[ft];for(let qt=0,Wt=dt.length;qt<Wt;qt++){let I=B(dt[qt],mt[qt],j);x?At(I.x,I.y+y[u-1].y,y[u-1].x+K):At(I.x,I.y,h+K)}}}$(),nt();function $(){let st=i.length/3;if(f){let tt=0,K=W*tt;for(let j=0;j<Qt;j++){let ft=zt[j];Tt(ft[2]+K,ft[1]+K,ft[0]+K)}tt=u+m*2,K=W*tt;for(let j=0;j<Qt;j++){let ft=zt[j];Tt(ft[0]+K,ft[1]+K,ft[2]+K)}}else{for(let tt=0;tt<Qt;tt++){let K=zt[tt];Tt(K[2],K[1],K[0])}for(let tt=0;tt<Qt;tt++){let K=zt[tt];Tt(K[0]+W*u,K[1]+W*u,K[2]+W*u)}}n.addGroup(st,i.length/3-st,0)}function nt(){let st=i.length/3,tt=0;Mt(N,tt),tt+=N.length;for(let K=0,j=A.length;K<j;K++){let ft=A[K];Mt(ft,tt),tt+=ft.length}n.addGroup(st,i.length/3-st,1)}function Mt(st,tt){let K=st.length;for(;--K>=0;){let j=K,ft=K-1;ft<0&&(ft=st.length-1);for(let at=0,dt=u+m*2;at<dt;at++){let qt=W*at,Wt=W*(at+1),I=tt+j+qt,w=tt+ft+qt,V=tt+ft+Wt,Y=tt+j+Wt;te(I,w,V,Y)}}}function At(st,tt,K){l.push(st),l.push(tt),l.push(K)}function Tt(st,tt,K){ge(st),ge(tt),ge(K);let j=i.length/3,ft=S.generateTopUV(n,i,j-3,j-2,j-1);L(ft[0]),L(ft[1]),L(ft[2])}function te(st,tt,K,j){ge(st),ge(tt),ge(j),ge(tt),ge(K),ge(j);let ft=i.length/3,at=S.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);L(at[0]),L(at[1]),L(at[3]),L(at[1]),L(at[2]),L(at[3])}function ge(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function L(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ic[i.type]().fromJSON(i)),new s(n,t.options)}},qd={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new pt(r,a),new pt(o,l),new pt(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[i*3],p=t[i*3+1],v=t[i*3+2],_=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-h),new pt(f,1-v),new pt(_,1-d)]:[new pt(o,1-l),new pt(u,1-h),new pt(p,1-v),new pt(m,1-d)]}};function Yd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hi=class s extends Ar{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Fr=class s extends Ar{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ee=class s extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,h=t/o,f=e/l,p=[],v=[],_=[],m=[];for(let d=0;d<u;d++){let S=d*f-a;for(let y=0;y<c;y++){let x=y*h-r;v.push(x,-S,0),_.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){let y=S+c*d,x=S+c*(d+1),T=S+1+c*(d+1),b=S+1+c*d;p.push(y,x,b),p.push(x,T,b)}this.setIndex(p),this.setAttribute("position",new ae(v,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ur=class s extends Ae{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],u=[],h=t,f=(e-t)/i,p=new U,v=new pt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let d=r+m/n*a;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/e+1)/2,v.y=(p.y/e+1)/2,u.push(v.x,v.y)}h+=f}for(let _=0;_<i;_++){let m=_*(n+1);for(let d=0;d<n;d++){let S=d+m,y=S,x=S+n+1,T=S+n+2,b=S+1;o.push(y,x,b),o.push(x,T,b)}}this.setIndex(o),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ii=class s extends Ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new U,f=new U,p=[],v=[],_=[],m=[];for(let d=0;d<=n;d++){let S=[],y=d/n,x=0;d===0&&a===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let b=T/e;h.x=-t*Math.cos(i+b*r)*Math.sin(a+y*o),h.y=t*Math.cos(a+y*o),h.z=t*Math.sin(i+b*r)*Math.sin(a+y*o),v.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(b+x,1-y),S.push(c++)}u.push(S)}for(let d=0;d<n;d++)for(let S=0;S<e;S++){let y=u[d][S+1],x=u[d][S],T=u[d+1][S],b=u[d+1][S+1];(d!==0||a>0)&&p.push(y,x,b),(d!==n-1||l<Math.PI)&&p.push(x,T,b)}this.setIndex(p),this.setAttribute("position",new ae(v,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var si=class s extends Ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],u=new U,h=new U,f=new U;for(let p=0;p<=n;p++)for(let v=0;v<=i;v++){let _=v/i*r,m=p/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(v/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=i;v++){let _=(i+1)*p+v-1,m=(i+1)*(p-1)+v-1,d=(i+1)*(p-1)+v,S=(i+1)*p+v;a.push(_,m,S),a.push(m,d,S)}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Is=class extends Nn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Pt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var De=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ps=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ea(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Zd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Gi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Za=class extends Gi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-n;break;case Ql:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*n-e;break;case Ql:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(n-e)/(i-e),_=v*v,m=_*v,d=-f*m+2*f*_-f*v,S=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*v+1,y=(-1-p)*m+(1.5+p)*_+.5*v,x=p*m-p*_;for(let T=0;T!==o;++T)r[T]=d*a[u+T]+S*a[c+T]+y*a[l+T]+x*a[h+T];return r}},$a=class extends Gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Ja=class extends Gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ea(e,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ea(t.times,Array),values:Ea(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case or:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Zd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,f=h-n,p=h+n;for(let v=0;v!==n;++v){let _=e[h+v];if(_!==e[f+v]||_!==e[p+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=La;var bi=class extends pn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=or;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}};ja.prototype.ValueTypeName="color";var Ka=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}};Ka.prototype.ValueTypeName="number";var Qa=class extends Gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Nr=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends pn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=or;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends pn{constructor(t,e,n,i){super(t,e,n,i)}};to.prototype.ValueTypeName="vector";var eo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],v=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gu=new eo,no=class{constructor(t){this.manager=t!==void 0?t:Gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Br=class extends Ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Zl=new Bt,Yh=new U,Zh=new U,io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $h=new Bt,ir=new U,$l=new U,oc=class extends io{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(ir),$l.copy(n.position),$l.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($l),n.updateMatrixWorld(),i.makeTranslation(-ir.x,-ir.y,-ir.z),$h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h,n.coordinateSystem,n.reversedDepth)}},Or=class extends Ds{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new oc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Wi=class extends mr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lc=class extends io{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new lc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xi=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var so=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ic="\\[\\]\\.:\\/",$d=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",Jd="[^"+Ic.replace("\\.","")+"]",jd=/((?:WC+[\/:])*)/.source.replace("WC",Pc),Kd=/(WCOD+)?/.source.replace("WCOD",Jd),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),ep=new RegExp("^"+jd+Kd+Qd+tp+"$"),np=["material","materials","bones","map"],cc=class{constructor(t,e,n){let i=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($d,"")}static parseTrackName(t){let e=ep.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);np.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=cc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ex=new Float32Array(1);var zr=class{constructor(){this.type="ShapePath",this.color=new Pt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Cs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(d){let S=[];for(let y=0,x=d.length;y<x;y++){let T=d[y],b=new Qn;b.curves=T.curves,S.push(b)}return S}function n(d,S){let y=S.length,x=!1;for(let T=y-1,b=0;b<y;T=b++){let R=S[T],E=S[b],g=E.x-R.x,M=E.y-R.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(R=S[b],g=-g,E=S[T],M=-M),d.y<R.y||d.y>E.y)continue;if(d.y===R.y){if(d.x===R.x)return!0}else{let A=M*(d.x-R.x)-g*(d.y-R.y);if(A===0)return!0;if(A<0)continue;x=!x}}else{if(d.y!==R.y)continue;if(E.x<=d.x&&d.x<=R.x||R.x<=d.x&&d.x<=E.x)return!0}}return x}let i=yi.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,l,c=[];if(r.length===1)return o=r[0],l=new Qn,l.curves=o.curves,c.push(l),c;let u=!i(r[0].getPoints());u=t?!u:u;let h=[],f=[],p=[],v=0,_;f[v]=void 0,p[v]=[];for(let d=0,S=r.length;d<S;d++)o=r[d],_=o.getPoints(),a=i(_),a=t?!a:a,a?(!u&&f[v]&&v++,f[v]={s:new Qn,p:_},f[v].s.curves=o.curves,u&&v++,p[v]=[]):p[v].push({h:o,p:_[0]});if(!f[0])return e(r);if(f.length>1){let d=!1,S=0;for(let y=0,x=f.length;y<x;y++)h[y]=[];for(let y=0,x=f.length;y<x;y++){let T=p[y];for(let b=0;b<T.length;b++){let R=T[b],E=!0;for(let g=0;g<f.length;g++)n(R.p,f[g].p)&&(y!==g&&S++,E?(E=!1,h[g].push(R)):d=!0);E&&h[y].push(R)}}S>0&&d===!1&&(p=h)}let m;for(let d=0,S=f.length;d<S;d++){l=f[d].s,c.push(l),m=p[d];for(let y=0,x=m.length;y<x;y++)l.holes.push(m[y].h)}return c}};function Dc(s,t,e,n){let i=ip(n);switch(e){case yc:return s*t;case Mo:return s*t/i.components*i.byteLength;case So:return s*t/i.components*i.byteLength;case Sc:return s*t*2/i.components*i.byteLength;case bo:return s*t*2/i.components*i.byteLength;case Mc:return s*t*3/i.components*i.byteLength;case mn:return s*t*4/i.components*i.byteLength;case wo:return s*t*4/i.components*i.byteLength;case Gr:case Wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Co:return Math.max(s,16)*Math.max(t,8)/4;case To:case Eo:return Math.max(s,8)*Math.max(t,8)/2;case Ro:case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case qo:case Yo:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case $o:case Jo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jo:case Ko:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ip(s){switch(s){case Pn:case gc:return{byteLength:1,components:1};case Fs:case vc:case Us:return{byteLength:2,components:1};case _o:case yo:return{byteLength:2,components:4};case Ai:case xo:case Sn:return{byteLength:4,components:1};case xc:case _c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pf(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function rp(s){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,u);else{h.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<h.length;p++){let v=h[f],_=h[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let _=h[p];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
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
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Ip=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yp=`#ifdef USE_GRADIENTMAP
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
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,sm=`struct PhysicalMaterial {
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
}`,rm=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wm=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,f0=`#if DEPTH_PACKING == 3200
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
}`,d0=`#define DISTANCE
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
}`,p0=`#define DISTANCE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,A0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,C0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,I0=`#define STANDARD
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
}`,P0=`#define TOON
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
}`,D0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,F0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 color;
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
}`,B0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:ap,alphahash_pars_fragment:op,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:hp,alphatest_pars_fragment:up,aomap_fragment:fp,aomap_pars_fragment:dp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:vp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:yp,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:wp,color_fragment:Tp,color_pars_fragment:Ap,color_pars_vertex:Ep,color_vertex:Cp,common:Rp,cube_uv_reflection_fragment:Ip,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Dp,displacementmap_vertex:Lp,emissivemap_fragment:Fp,emissivemap_pars_fragment:Up,colorspace_fragment:Np,colorspace_pars_fragment:Bp,envmap_fragment:Op,envmap_common_pars_fragment:zp,envmap_pars_fragment:kp,envmap_pars_vertex:Vp,envmap_physical_pars_fragment:Kp,envmap_vertex:Hp,fog_vertex:Gp,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:qp,gradientmap_pars_fragment:Yp,lightmap_pars_fragment:Zp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Jp,lights_pars_begin:jp,lights_toon_fragment:Qp,lights_toon_pars_fragment:tm,lights_phong_fragment:em,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:am,lights_fragment_end:om,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:um,map_fragment:fm,map_pars_fragment:dm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:vm,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:ym,morphtarget_pars_vertex:Mm,morphtarget_vertex:Sm,normal_fragment_begin:bm,normal_fragment_maps:wm,normal_pars_fragment:Tm,normal_pars_vertex:Am,normal_vertex:Em,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Dm,opaque_fragment:Lm,packing:Fm,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:Bm,dithering_pars_fragment:Om,roughnessmap_fragment:zm,roughnessmap_pars_fragment:km,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Wm,skinbase_vertex:Xm,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:Zm,specularmap_fragment:$m,specularmap_pars_fragment:Jm,tonemapping_fragment:jm,tonemapping_pars_fragment:Km,transmission_fragment:Qm,transmission_pars_fragment:t0,uv_pars_fragment:e0,uv_pars_vertex:n0,uv_vertex:i0,worldpos_vertex:s0,background_vert:r0,background_frag:a0,backgroundCube_vert:o0,backgroundCube_frag:l0,cube_vert:c0,cube_frag:h0,depth_vert:u0,depth_frag:f0,distanceRGBA_vert:d0,distanceRGBA_frag:p0,equirect_vert:m0,equirect_frag:g0,linedashed_vert:v0,linedashed_frag:x0,meshbasic_vert:_0,meshbasic_frag:y0,meshlambert_vert:M0,meshlambert_frag:S0,meshmatcap_vert:b0,meshmatcap_frag:w0,meshnormal_vert:T0,meshnormal_frag:A0,meshphong_vert:E0,meshphong_frag:C0,meshphysical_vert:R0,meshphysical_frag:I0,meshtoon_vert:P0,meshtoon_frag:D0,points_vert:L0,points_frag:F0,shadow_vert:U0,shadow_frag:N0,sprite_vert:B0,sprite_frag:O0},vt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},On={basic:{uniforms:je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:je([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:je([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:je([vt.points,vt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:je([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:je([vt.common,vt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:je([vt.sprite,vt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:je([vt.common,vt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:je([vt.lights,vt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};On.physical={uniforms:je([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var tl={r:0,b:0,g:0},Ji=new tn,z0=new Bt;function k0(s,t,e,n,i,r,a){let o=new Pt(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function v(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1,T=v(y);T===null?d(o,l):T&&T.isColor&&(d(T,1),x=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){let T=v(x);T&&(T.isCubeTexture||T.mapping===Vr)?(u===void 0&&(u=new ce(new ni(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:$i(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ji.copy(x.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(Ji)),u.material.toneMapped=le.getTransfer(T.colorSpace)!==ve,(h!==T||f!==T.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,p=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ce(new Ee(2,2),new Je({name:"BackgroundMaterial",uniforms:$i(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=le.getTransfer(T.colorSpace)!==ve,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,x){y.getRGB(tl,Cc(s)),n.buffers.color.setClear(tl.r,tl.g,tl.b,x,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:_,addToRenderList:m,dispose:S}}function V0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(M,A,D,P,F){let N=!1,B=h(P,D,A);r!==B&&(r=B,c(r.object)),N=p(M,P,D,F),N&&v(M,P,D,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,x(M,A,D,P),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function h(M,A,D){let P=D.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let N=F[A.id];N===void 0&&(N={},F[A.id]=N);let B=N[P];return B===void 0&&(B=f(l()),N[P]=B),B}function f(M){let A=[],D=[],P=[];for(let F=0;F<e;F++)A[F]=0,D[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:P,object:M,attributes:{},index:null}}function p(M,A,D,P){let F=r.attributes,N=A.attributes,B=0,W=D.getAttributes();for(let H in W)if(W[H].location>=0){let rt=F[H],mt=N[H];if(mt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),rt===void 0||rt.attribute!==mt||mt&&rt.data!==mt.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function v(M,A,D,P){let F={},N=A.attributes,B=0,W=D.getAttributes();for(let H in W)if(W[H].location>=0){let rt=N[H];rt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));let mt={};mt.attribute=rt,rt&&rt.data&&(mt.data=rt.data),F[H]=mt,B++}r.attributes=F,r.attributesNum=B,r.index=P}function _(){let M=r.newAttributes;for(let A=0,D=M.length;A<D;A++)M[A]=0}function m(M){d(M,0)}function d(M,A){let D=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;D[M]=1,P[M]===0&&(s.enableVertexAttribArray(M),P[M]=1),F[M]!==A&&(s.vertexAttribDivisor(M,A),F[M]=A)}function S(){let M=r.newAttributes,A=r.enabledAttributes;for(let D=0,P=A.length;D<P;D++)A[D]!==M[D]&&(s.disableVertexAttribArray(D),A[D]=0)}function y(M,A,D,P,F,N,B){B===!0?s.vertexAttribIPointer(M,A,D,F,N):s.vertexAttribPointer(M,A,D,P,F,N)}function x(M,A,D,P){_();let F=P.attributes,N=D.getAttributes(),B=A.defaultAttributeValues;for(let W in N){let H=N[W];if(H.location>=0){let J=F[W];if(J===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let rt=J.normalized,mt=J.itemSize,Nt=t.get(J);if(Nt===void 0)continue;let zt=Nt.buffer,Qt=Nt.type,$t=Nt.bytesPerElement,$=Qt===s.INT||Qt===s.UNSIGNED_INT||J.gpuType===xo;if(J.isInterleavedBufferAttribute){let nt=J.data,Mt=nt.stride,At=J.offset;if(nt.isInstancedInterleavedBuffer){for(let Tt=0;Tt<H.locationSize;Tt++)d(H.location+Tt,nt.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Tt=0;Tt<H.locationSize;Tt++)m(H.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,zt);for(let Tt=0;Tt<H.locationSize;Tt++)y(H.location+Tt,mt/H.locationSize,Qt,rt,Mt*$t,(At+mt/H.locationSize*Tt)*$t,$)}else{if(J.isInstancedBufferAttribute){for(let nt=0;nt<H.locationSize;nt++)d(H.location+nt,J.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let nt=0;nt<H.locationSize;nt++)m(H.location+nt);s.bindBuffer(s.ARRAY_BUFFER,zt);for(let nt=0;nt<H.locationSize;nt++)y(H.location+nt,mt/H.locationSize,Qt,rt,mt*$t,mt/H.locationSize*nt*$t,$)}}else if(B!==void 0){let rt=B[W];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(H.location,rt);break;case 3:s.vertexAttrib3fv(H.location,rt);break;case 4:s.vertexAttrib4fv(H.location,rt);break;default:s.vertexAttrib1fv(H.location,rt)}}}}S()}function T(){E();for(let M in n){let A=n[M];for(let D in A){let P=A[D];for(let F in P)u(P[F].object),delete P[F];delete A[D]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let D in A){let P=A[D];for(let F in P)u(P[F].object),delete P[F];delete A[D]}delete n[M.id]}function R(M){for(let A in n){let D=n[A];if(D[M.id]===void 0)continue;let P=D[M.id];for(let F in P)u(P[F].object),delete P[F];delete D[M.id]}}function E(){g(),a=!0,r!==i&&(r=i,c(r.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:g,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function H0(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v];e.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)a(c[v],u[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let v=0;for(let _=0;_<h;_++)v+=u[_]*f[_];e.update(v,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function G0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==mn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let E=R===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Pn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Sn&&!E)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=v>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function W0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Un,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let v=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,d=s.get(h);if(!i||v===null||v.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,y=S*4,x=d.clippingState||null;l.value=x,x=u(v,f,y,p);for(let T=0;T!==y;++T)x[T]=e[T];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,p,v){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,v!==!0||m===null){let d=p+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=p;y!==_;++y,x+=4)a.copy(h[y]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function X0(s){let t=new WeakMap;function e(a,o){return o===mo?a.mapping=qi:o===go&&(a.mapping=Yi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===mo||o===go)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new za(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var zs=4,Wu=[.125,.215,.35,.446,.526,.582],Qi=20,Lc=new Wi,Xu=new Pt,Fc=null,Uc=0,Nc=0,Bc=!1,Ki=(1+Math.sqrt(5))/2,Os=1/Ki,qu=[new U(-Ki,Os,0),new U(Ki,Os,0),new U(-Os,0,Ki),new U(Os,0,Ki),new U(0,Ki,-Os),new U(0,Ki,Os),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],q0=new U,Vs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=q0}=r;Fc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fc,Uc,Nc),this._renderer.xr.enabled=Bc,t.scissorTest=!1,el(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Us,format:mn,colorSpace:zi,depthBuffer:!1},i=Yu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y0(r)),this._blurMaterial=Z0(r,t,e)}return i}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Lc)}_sceneToCubeUV(t,e,n,i,r){let l=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Xu),h.toneMapping=ai,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let _=new en({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new ce(new ni,_),d=!1,S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,d=!0):(_.color.copy(Xu),d=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let T=this._cubeSize;el(i,x*T,y>2?T:0,T,T),h.setRenderTarget(i),d&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===qi||t.mapping===Yi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;el(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Lc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=qu[(i-r-1)%qu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ce(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qi-1),_=r/v,m=isFinite(r)?1+Math.floor(u*_):Qi;m>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);let d=[],S=0;for(let R=0;R<Qi;++R){let E=R/_,g=Math.exp(-E*E/2);d.push(g),R===0?S+=g:R<m&&(S+=2*g)}for(let R=0;R<d.length;R++)d[R]=d[R]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=v,f.mipInt.value=y-n;let x=this._sizeLods[i],T=3*x*(i>y-zs?i-y+zs:0),b=4*(this._cubeSize-x);el(e,T,b,3*x,2*x),l.setRenderTarget(e),l.render(h,Lc)}};function Y0(s){let t=[],e=[],n=[],i=s,r=s-zs+1+Wu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-zs?l=Wu[a-s+zs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,v=6,_=3,m=2,d=1,S=new Float32Array(_*v*p),y=new Float32Array(m*v*p),x=new Float32Array(d*v*p);for(let b=0;b<p;b++){let R=b%3*2/3-1,E=b>2?0:-1,g=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];S.set(g,_*v*b),y.set(f,m*v*b);let M=[b,b,b,b,b,b];x.set(M,d*v*b)}let T=new Ae;T.setAttribute("position",new oe(S,_)),T.setAttribute("uv",new oe(y,m)),T.setAttribute("faceIndex",new oe(x,d)),t.push(T),i>zs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yu(s,t,e){let n=new Mn(s,t,e);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function el(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Z0(s,t,e){let n=new Float32Array(Qi),i=new U(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Zu(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function $u(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function $0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===mo||l===go,u=l===qi||l===Yi;if(c||u){let h=t.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Vs(s)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&i(p)?(e===null&&(e=new Vs(s)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function J0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function j0(s,t,e,n){let i={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete i[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)t.update(f[p],s.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,v=h.attributes.position,_=0;if(p!==null){let S=p.array;_=p.version;for(let y=0,x=S.length;y<x;y+=3){let T=S[y+0],b=S[y+1],R=S[y+2];f.push(T,b,b,R,R,T)}}else if(v!==void 0){let S=v.array;_=v.version;for(let y=0,x=S.length/3-1;y<x;y+=3){let T=y+0,b=y+1,R=y+2;f.push(T,b,b,R,R,T)}}else return;let m=new(Ec(f)?pr:dr)(f,1);m.version=_;let d=r.get(h);d&&t.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function K0(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,v){v!==0&&(s.drawElementsInstanced(n,p,r,f*a,v),e.update(p,n,v))}function u(f,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,v);let m=0;for(let d=0;d<v;d++)m+=p[d];e.update(m,n,1)}function h(f,p,v,_){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,v);let d=0;for(let S=0;S<v;S++)d+=p[S]*_[S];e.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Q0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function tg(s,t,e){let n=new WeakMap,i=new re;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let g=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",g)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],y=0;p===!0&&(y=1),v===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*T*4*h),R=new ur(b,x,T,h);R.type=Sn,R.needsUpdate=!0;let E=y*4;for(let M=0;M<h;M++){let A=m[M],D=d[M],P=S[M],F=x*T*4*M;for(let N=0;N<A.count;N++){let B=N*E;p===!0&&(i.fromBufferAttribute(A,N),b[F+B+0]=i.x,b[F+B+1]=i.y,b[F+B+2]=i.z,b[F+B+3]=0),v===!0&&(i.fromBufferAttribute(D,N),b[F+B+4]=i.x,b[F+B+5]=i.y,b[F+B+6]=i.z,b[F+B+7]=0),_===!0&&(i.fromBufferAttribute(P,N),b[F+B+8]=i.x,b[F+B+9]=i.y,b[F+B+10]=i.z,b[F+B+11]=P.itemSize===4?i.w:1)}}f={count:h,texture:R,size:new pt(x,T)},n.set(o,f),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function eg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var mf=new qe,Ju=new Sr(1,1),gf=new ur,vf=new Ba,xf=new gr,ju=[],Ku=[],Qu=new Float32Array(16),tf=new Float32Array(9),ef=new Float32Array(4);function Hs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=ju[i];if(r===void 0&&(r=new Float32Array(i),ju[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function sl(s,t){let e=Ku[t];e===void 0&&(e=new Int32Array(t),Ku[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ng(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function ag(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;ef.set(n),s.uniformMatrix2fv(this.addr,!1,ef),ke(e,n)}}function og(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;tf.set(n),s.uniformMatrix3fv(this.addr,!1,tf),ke(e,n)}}function lg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Qu.set(n),s.uniformMatrix4fv(this.addr,!1,Qu),ke(e,n)}}function cg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function dg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function vg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ju.compareFunction=wc,r=Ju):r=mf,e.setTexture2D(t||r,i)}function xg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vf,i)}function _g(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xf,i)}function yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||gf,i)}function Mg(s){switch(s){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return fg;case 5125:return dg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}function Sg(s,t){s.uniform1fv(this.addr,t)}function bg(s,t){let e=Hs(t,this.size,2);s.uniform2fv(this.addr,e)}function wg(s,t){let e=Hs(t,this.size,3);s.uniform3fv(this.addr,e)}function Tg(s,t){let e=Hs(t,this.size,4);s.uniform4fv(this.addr,e)}function Ag(s,t){let e=Hs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Eg(s,t){let e=Hs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Cg(s,t){let e=Hs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Rg(s,t){s.uniform1iv(this.addr,t)}function Ig(s,t){s.uniform2iv(this.addr,t)}function Pg(s,t){s.uniform3iv(this.addr,t)}function Dg(s,t){s.uniform4iv(this.addr,t)}function Lg(s,t){s.uniform1uiv(this.addr,t)}function Fg(s,t){s.uniform2uiv(this.addr,t)}function Ug(s,t){s.uniform3uiv(this.addr,t)}function Ng(s,t){s.uniform4uiv(this.addr,t)}function Bg(s,t,e){let n=this.cache,i=t.length,r=sl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||mf,r[a])}function Og(s,t,e){let n=this.cache,i=t.length,r=sl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||vf,r[a])}function zg(s,t,e){let n=this.cache,i=t.length,r=sl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||xf,r[a])}function kg(s,t,e){let n=this.cache,i=t.length,r=sl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||gf,r[a])}function Vg(s){switch(s){case 5126:return Sg;case 35664:return bg;case 35665:return wg;case 35666:return Tg;case 35674:return Ag;case 35675:return Eg;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Dg;case 5125:return Lg;case 36294:return Fg;case 36295:return Ug;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}var zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mg(e.type)}},kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}},Vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function nf(s,t){s.seq.push(t),s.map[t.id]=t}function Hg(s,t,e){let n=s.name,i=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),a=Oc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){nf(e,c===void 0?new zc(o,s,t):new kc(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Vc(o),nf(e,h)),e=h}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Hg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function sf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Gg=37297,Wg=0;function Xg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rf=new Jt;function qg(s){le._getMatrix(rf,le.workingColorSpace,s);let t=`mat3( ${rf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(s)){case lr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function af(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xg(s.getShaderSource(t),o)}else return r}function Yg(s,t){let e=qg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zg(s,t){let e;switch(t){case xu:e="Linear";break;case _u:e="Reinhard";break;case yu:e="Cineon";break;case Mu:e="ACESFilmic";break;case bu:e="AgX";break;case po:e="Neutral";break;case Su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nl=new U;function $g(){le.getLuminanceCoefficients(nl);let s=nl.x.toFixed(4),t=nl.y.toFixed(4),e=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function jg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Yr(s){return s!==""}function of(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(s){return s.replace(Qg,ev)}var tv=new Map;function ev(s,t){let e=Kt[t];if(e===void 0){let n=tv.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(s){return s.replace(nv,iv)}function iv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function hf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ro?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function rv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qi:case Yi:t="ENVMAP_TYPE_CUBE";break;case Vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function av(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Yi&&(t="ENVMAP_MODE_REFRACTION"),t}function ov(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case gu:t="ENVMAP_BLENDING_MIX";break;case vu:t="ENVMAP_BLENDING_ADD";break}return t}function lv(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sv(e),c=rv(e),u=av(e),h=ov(e),f=lv(e),p=Jg(e),v=jg(r),_=i.createProgram(),m,d,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Yr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Yr).join(`
`),d.length>0&&(d+=`
`)):(m=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),d=[hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ai?Zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),$g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),a=Hc(a),a=of(a,e),a=lf(a,e),o=Hc(o),o=of(o,e),o=lf(o,e),a=cf(a),o=cf(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=S+m+a,x=S+d+o,T=sf(i,i.VERTEX_SHADER,y),b=sf(i,i.FRAGMENT_SHADER,x);i.attachShader(_,T),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(A){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(_)||"",P=i.getShaderInfoLog(T)||"",F=i.getShaderInfoLog(b)||"",N=D.trim(),B=P.trim(),W=F.trim(),H=!0,J=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,b);else{let rt=af(i,T,"vertex"),mt=af(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+rt+`
`+mt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||W==="")&&(J=!1);J&&(A.diagnostics={runnable:H,programLog:N,vertexShader:{log:B,prefix:m},fragmentShader:{log:W,prefix:d}})}i.deleteShader(T),i.deleteShader(b),E=new ks(i,_),g=Kg(i,_)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let g;this.getAttributes=function(){return g===void 0&&R(this),g};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Gg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=b,this}var hv=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wc(t),e.set(t,n)),n}},Wc=class{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}};function uv(s,t,e,n,i,r,a){let o=new fr,l=new Gc,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,M,A,D,P){let F=D.fog,N=P.geometry,B=g.isMeshStandardMaterial?D.environment:null,W=(g.isMeshStandardMaterial?e:t).get(g.envMap||B),H=W&&W.mapping===Vr?W.image.height:null,J=v[g.type];g.precision!==null&&(p=i.getMaxPrecision(g.precision),p!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",p,"instead."));let rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,mt=rt!==void 0?rt.length:0,Nt=0;N.morphAttributes.position!==void 0&&(Nt=1),N.morphAttributes.normal!==void 0&&(Nt=2),N.morphAttributes.color!==void 0&&(Nt=3);let zt,Qt,$t,$;if(J){let me=On[J];zt=me.vertexShader,Qt=me.fragmentShader}else zt=g.vertexShader,Qt=g.fragmentShader,l.update(g),$t=l.getVertexShaderID(g),$=l.getFragmentShaderID(g);let nt=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),At=P.isInstancedMesh===!0,Tt=P.isBatchedMesh===!0,te=!!g.map,ge=!!g.matcap,L=!!W,st=!!g.aoMap,tt=!!g.lightMap,K=!!g.bumpMap,j=!!g.normalMap,ft=!!g.displacementMap,at=!!g.emissiveMap,dt=!!g.metalnessMap,qt=!!g.roughnessMap,Wt=g.anisotropy>0,I=g.clearcoat>0,w=g.dispersion>0,V=g.iridescence>0,Y=g.sheen>0,it=g.transmission>0,Z=Wt&&!!g.anisotropyMap,Dt=I&&!!g.clearcoatMap,ut=I&&!!g.clearcoatNormalMap,Ct=I&&!!g.clearcoatRoughnessMap,Rt=V&&!!g.iridescenceMap,ot=V&&!!g.iridescenceThicknessMap,yt=Y&&!!g.sheenColorMap,Ht=Y&&!!g.sheenRoughnessMap,Ut=!!g.specularMap,xt=!!g.specularColorMap,jt=!!g.specularIntensityMap,O=it&&!!g.transmissionMap,ht=it&&!!g.thicknessMap,gt=!!g.gradientMap,wt=!!g.alphaMap,lt=g.alphaTest>0,et=!!g.alphaHash,It=!!g.extensions,Yt=ai;g.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Yt=s.toneMapping);let Se={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:zt,fragmentShader:Qt,defines:g.defines,customVertexShaderID:$t,customFragmentShaderID:$,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&P._colorsTexture!==null,instancing:At,instancingColor:At&&P.instanceColor!==null,instancingMorph:At&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:zi,alphaToCoverage:!!g.alphaToCoverage,map:te,matcap:ge,envMap:L,envMapMode:L&&W.mapping,envMapCubeUVHeight:H,aoMap:st,lightMap:tt,bumpMap:K,normalMap:j,displacementMap:f&&ft,emissiveMap:at,normalMapObjectSpace:j&&g.normalMapType===Eu,normalMapTangentSpace:j&&g.normalMapType===bc,metalnessMap:dt,roughnessMap:qt,anisotropy:Wt,anisotropyMap:Z,clearcoat:I,clearcoatMap:Dt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Ct,dispersion:w,iridescence:V,iridescenceMap:Rt,iridescenceThicknessMap:ot,sheen:Y,sheenColorMap:yt,sheenRoughnessMap:Ht,specularMap:Ut,specularColorMap:xt,specularIntensityMap:jt,transmission:it,transmissionMap:O,thicknessMap:ht,gradientMap:gt,opaque:g.transparent===!1&&g.blending===Bi&&g.alphaToCoverage===!1,alphaMap:wt,alphaTest:lt,alphaHash:et,combine:g.combine,mapUv:te&&_(g.map.channel),aoMapUv:st&&_(g.aoMap.channel),lightMapUv:tt&&_(g.lightMap.channel),bumpMapUv:K&&_(g.bumpMap.channel),normalMapUv:j&&_(g.normalMap.channel),displacementMapUv:ft&&_(g.displacementMap.channel),emissiveMapUv:at&&_(g.emissiveMap.channel),metalnessMapUv:dt&&_(g.metalnessMap.channel),roughnessMapUv:qt&&_(g.roughnessMap.channel),anisotropyMapUv:Z&&_(g.anisotropyMap.channel),clearcoatMapUv:Dt&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&_(g.sheenRoughnessMap.channel),specularMapUv:Ut&&_(g.specularMap.channel),specularColorMapUv:xt&&_(g.specularColorMap.channel),specularIntensityMapUv:jt&&_(g.specularIntensityMap.channel),transmissionMapUv:O&&_(g.transmissionMap.channel),thicknessMapUv:ht&&_(g.thicknessMap.channel),alphaMapUv:wt&&_(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(j||Wt),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(te||wt),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Mt,skinning:P.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Nt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:Yt,decodeVideoTexture:te&&g.map.isVideoTexture===!0&&le.getTransfer(g.map.colorSpace)===ve,decodeVideoTextureEmissive:at&&g.emissiveMap.isVideoTexture===!0&&le.getTransfer(g.emissiveMap.colorSpace)===ve,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Oe,flipSided:g.side===Ye,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:It&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&g.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function d(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)M.push(A),M.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(S(M,g),y(M,g),M.push(s.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function S(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapCubeUVHeight),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.morphAttributeCount),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function y(g,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),g.push(o.mask)}function x(g){let M=v[g.type],A;if(M){let D=On[M];A=Ou.clone(D.uniforms)}else A=g.uniforms;return A}function T(g,M){let A;for(let D=0,P=u.length;D<P;D++){let F=u[D];if(F.cacheKey===M){A=F,++A.usedTimes;break}}return A===void 0&&(A=new cv(s,M,g,r),u.push(A)),A}function b(g){if(--g.usedTimes===0){let M=u.indexOf(g);u[M]=u[u.length-1],u.pop(),g.destroy()}}function R(g){l.remove(g)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:u,dispose:E}}function fv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function dv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function uf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ff(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h,f,p,v,_,m){let d=s[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:v,renderOrder:h.renderOrder,z:_,group:m},s[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=v,d.renderOrder=h.renderOrder,d.z=_,d.group=m),t++,d}function o(h,f,p,v,_,m){let d=a(h,f,p,v,_,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):e.push(d)}function l(h,f,p,v,_,m){let d=a(h,f,p,v,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):e.unshift(d)}function c(h,f){e.length>1&&e.sort(h||dv),n.length>1&&n.sort(f||uf),i.length>1&&i.sort(f||uf)}function u(){for(let h=t,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:u,sort:c}}function pv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new ff,s.set(n,[a])):i>=r.length?(a=new ff,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function mv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Pt};break;case"SpotLight":e={position:new U,direction:new U,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function gv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var vv=0;function xv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _v(s){let t=new mv,e=gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new Bt,a=new Bt;function o(c){let u=0,h=0,f=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let p=0,v=0,_=0,m=0,d=0,S=0,y=0,x=0,T=0,b=0,R=0;c.sort(xv);for(let g=0,M=c.length;g<M;g++){let A=c[g],D=A.color,P=A.intensity,F=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=D.r*P,h+=D.g*P,f+=D.b*P;else if(A.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(A.sh.coefficients[B],P);R++}else if(A.isDirectionalLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,H=e.get(A);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=A.shadow.matrix,S++}n.directional[p]=B,p++}else if(A.isSpotLight){let B=t.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(D).multiplyScalar(P),B.distance=F,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,n.spot[_]=B;let W=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,W.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[_]=W.matrix,A.castShadow){let H=e.get(A);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=N,x++}_++}else if(A.isRectAreaLight){let B=t.get(A);B.color.copy(D).multiplyScalar(P),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=B,m++}else if(A.isPointLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){let W=A.shadow,H=e.get(A);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,n.pointShadow[v]=H,n.pointShadowMap[v]=N,n.pointShadowMatrix[v]=A.shadow.matrix,y++}n.point[v]=B,v++}else if(A.isHemisphereLight){let B=t.get(A);B.skyColor.copy(A.color).multiplyScalar(P),B.groundColor.copy(A.groundColor).multiplyScalar(P),n.hemi[d]=B,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==p||E.pointLength!==v||E.spotLength!==_||E.rectAreaLength!==m||E.hemiLength!==d||E.numDirectionalShadows!==S||E.numPointShadows!==y||E.numSpotShadows!==x||E.numSpotMaps!==T||E.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,E.directionalLength=p,E.pointLength=v,E.spotLength=_,E.rectAreaLength=m,E.hemiLength=d,E.numDirectionalShadows=S,E.numPointShadows=y,E.numSpotShadows=x,E.numSpotMaps=T,E.numLightProbes=R,n.version=vv++)}function l(c,u){let h=0,f=0,p=0,v=0,_=0,m=u.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){let y=c[d];if(y.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(y.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function df(s){let t=new _v(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function yv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new df(s),t.set(i,[o])):r>=a.length?(o=new df(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`;function bv(s,t,e){let n=new As,i=new pt,r=new pt,a=new re,o=new Ps({depthPacking:Qo}),l=new Ya,c={},u=e.maxTextureSize,h={[ti]:Ye,[Ye]:ti,[Oe]:Oe},f=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Mv,fragmentShader:Sv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new Ae;v.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let d=this.type;this.render=function(b,R,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let g=s.getRenderTarget(),M=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ri),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=d!==Bn&&this.type===Bn,F=d===Bn&&this.type!==Bn;for(let N=0,B=b.length;N<B;N++){let W=b[N],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let J=H.getFrameExtents();if(i.multiply(J),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/J.x),i.x=r.x*J.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/J.y),i.y=r.y*J.y,H.mapSize.y=r.y)),H.map===null||P===!0||F===!0){let mt=this.type!==Bn?{minFilter:rn,magFilter:rn}:{};H.map!==null&&H.map.dispose(),H.map=new Mn(i.x,i.y,mt),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let rt=H.getViewportCount();for(let mt=0;mt<rt;mt++){let Nt=H.getViewport(mt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),D.viewport(a),H.updateMatrices(W,mt),n=H.getFrustum(),x(R,E,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Bn&&S(H,E),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(g,M,A)};function S(b,R){let E=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Mn(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(R,null,E,f,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(R,null,E,p,_,null)}function y(b,R,E,g){let M=null,A=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)M=A;else if(M=E.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=M.uuid,P=R.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let N=F[P];N===void 0&&(N=M.clone(),F[P]=N,R.addEventListener("dispose",T)),M=N}if(M.visible=R.visible,M.wireframe=R.wireframe,g===Bn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=s.properties.get(M);D.light=E}return M}function x(b,R,E,g,M){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Bn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let P=t.update(b),F=b.material;if(Array.isArray(F)){let N=P.groups;for(let B=0,W=N.length;B<W;B++){let H=N[B],J=F[H.materialIndex];if(J&&J.visible){let rt=y(b,J,g,M);b.onBeforeShadow(s,b,R,E,P,rt,H),s.renderBufferDirect(E,null,P,rt,b,H),b.onAfterShadow(s,b,R,E,P,rt,H)}}}else if(F.visible){let N=y(b,F,g,M);b.onBeforeShadow(s,b,R,E,P,N,null),s.renderBufferDirect(E,null,P,N,b,null),b.onAfterShadow(s,b,R,E,P,N,null)}}let D=b.children;for(let P=0,F=D.length;P<F;P++)x(D[P],R,E,g,M)}function T(b){b.target.removeEventListener("dispose",T);for(let E in c){let g=c[E],M=b.target.uuid;M in g&&(g[M].dispose(),delete g[M])}}}var wv={[ao]:oo,[lo]:uo,[co]:fo,[Oi]:ho,[oo]:ao,[uo]:lo,[fo]:co,[ho]:Oi};function Tv(s,t){function e(){let O=!1,ht=new re,gt=null,wt=new re(0,0,0,0);return{setMask:function(lt){gt!==lt&&!O&&(s.colorMask(lt,lt,lt,lt),gt=lt)},setLocked:function(lt){O=lt},setClear:function(lt,et,It,Yt,Se){Se===!0&&(lt*=Yt,et*=Yt,It*=Yt),ht.set(lt,et,It,Yt),wt.equals(ht)===!1&&(s.clearColor(lt,et,It,Yt),wt.copy(ht))},reset:function(){O=!1,gt=null,wt.set(-1,0,0,0)}}}function n(){let O=!1,ht=!1,gt=null,wt=null,lt=null;return{setReversed:function(et){if(ht!==et){let It=t.get("EXT_clip_control");et?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),ht=et;let Yt=lt;lt=null,this.setClear(Yt)}},getReversed:function(){return ht},setTest:function(et){et?nt(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(et){gt!==et&&!O&&(s.depthMask(et),gt=et)},setFunc:function(et){if(ht&&(et=wv[et]),wt!==et){switch(et){case ao:s.depthFunc(s.NEVER);break;case oo:s.depthFunc(s.ALWAYS);break;case lo:s.depthFunc(s.LESS);break;case Oi:s.depthFunc(s.LEQUAL);break;case co:s.depthFunc(s.EQUAL);break;case ho:s.depthFunc(s.GEQUAL);break;case uo:s.depthFunc(s.GREATER);break;case fo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}wt=et}},setLocked:function(et){O=et},setClear:function(et){lt!==et&&(ht&&(et=1-et),s.clearDepth(et),lt=et)},reset:function(){O=!1,gt=null,wt=null,lt=null,ht=!1}}}function i(){let O=!1,ht=null,gt=null,wt=null,lt=null,et=null,It=null,Yt=null,Se=null;return{setTest:function(me){O||(me?nt(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(me){ht!==me&&!O&&(s.stencilMask(me),ht=me)},setFunc:function(me,qn,Fn){(gt!==me||wt!==qn||lt!==Fn)&&(s.stencilFunc(me,qn,Fn),gt=me,wt=qn,lt=Fn)},setOp:function(me,qn,Fn){(et!==me||It!==qn||Yt!==Fn)&&(s.stencilOp(me,qn,Fn),et=me,It=qn,Yt=Fn)},setLocked:function(me){O=me},setClear:function(me){Se!==me&&(s.clearStencil(me),Se=me)},reset:function(){O=!1,ht=null,gt=null,wt=null,lt=null,et=null,It=null,Yt=null,Se=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],v=null,_=!1,m=null,d=null,S=null,y=null,x=null,T=null,b=null,R=new Pt(0,0,0),E=0,g=!1,M=null,A=null,D=null,P=null,F=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=W>=2);let J=null,rt={},mt=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),zt=new re().fromArray(mt),Qt=new re().fromArray(Nt);function $t(O,ht,gt,wt){let lt=new Uint8Array(4),et=s.createTexture();s.bindTexture(O,et),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<gt;It++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,wt,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(ht+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return et}let $={};$[s.TEXTURE_2D]=$t(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=$t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=$t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=$t(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(s.DEPTH_TEST),a.setFunc(Oi),K(!1),j(hc),nt(s.CULL_FACE),st(ri);function nt(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function Mt(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function At(O,ht){return h[O]!==ht?(s.bindFramebuffer(O,ht),h[O]=ht,O===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ht),O===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ht),!0):!1}function Tt(O,ht){let gt=p,wt=!1;if(O){gt=f.get(ht),gt===void 0&&(gt=[],f.set(ht,gt));let lt=O.textures;if(gt.length!==lt.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let et=0,It=lt.length;et<It;et++)gt[et]=s.COLOR_ATTACHMENT0+et;gt.length=lt.length,wt=!0}}else gt[0]!==s.BACK&&(gt[0]=s.BACK,wt=!0);wt&&s.drawBuffers(gt)}function te(O){return v!==O?(s.useProgram(O),v=O,!0):!1}let ge={[Mi]:s.FUNC_ADD,[Qh]:s.FUNC_SUBTRACT,[tu]:s.FUNC_REVERSE_SUBTRACT};ge[eu]=s.MIN,ge[nu]=s.MAX;let L={[iu]:s.ZERO,[su]:s.ONE,[ru]:s.SRC_COLOR,[Ra]:s.SRC_ALPHA,[uu]:s.SRC_ALPHA_SATURATE,[cu]:s.DST_COLOR,[ou]:s.DST_ALPHA,[au]:s.ONE_MINUS_SRC_COLOR,[Ia]:s.ONE_MINUS_SRC_ALPHA,[hu]:s.ONE_MINUS_DST_COLOR,[lu]:s.ONE_MINUS_DST_ALPHA,[fu]:s.CONSTANT_COLOR,[du]:s.ONE_MINUS_CONSTANT_COLOR,[pu]:s.CONSTANT_ALPHA,[mu]:s.ONE_MINUS_CONSTANT_ALPHA};function st(O,ht,gt,wt,lt,et,It,Yt,Se,me){if(O===ri){_===!0&&(Mt(s.BLEND),_=!1);return}if(_===!1&&(nt(s.BLEND),_=!0),O!==Kh){if(O!==m||me!==g){if((d!==Mi||x!==Mi)&&(s.blendEquation(s.FUNC_ADD),d=Mi,x=Mi),me)switch(O){case Bi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kr:s.blendFunc(s.ONE,s.ONE);break;case fc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,y=null,T=null,b=null,R.set(0,0,0),E=0,m=O,g=me}return}lt=lt||ht,et=et||gt,It=It||wt,(ht!==d||lt!==x)&&(s.blendEquationSeparate(ge[ht],ge[lt]),d=ht,x=lt),(gt!==S||wt!==y||et!==T||It!==b)&&(s.blendFuncSeparate(L[gt],L[wt],L[et],L[It]),S=gt,y=wt,T=et,b=It),(Yt.equals(R)===!1||Se!==E)&&(s.blendColor(Yt.r,Yt.g,Yt.b,Se),R.copy(Yt),E=Se),m=O,g=!1}function tt(O,ht){O.side===Oe?Mt(s.CULL_FACE):nt(s.CULL_FACE);let gt=O.side===Ye;ht&&(gt=!gt),K(gt),O.blending===Bi&&O.transparent===!1?st(ri):st(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let wt=O.stencilWrite;o.setTest(wt),wt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),at(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(O){M!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),M=O)}function j(O){O!==Jh?(nt(s.CULL_FACE),O!==A&&(O===hc?s.cullFace(s.BACK):O===jh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),A=O}function ft(O){O!==D&&(B&&s.lineWidth(O),D=O)}function at(O,ht,gt){O?(nt(s.POLYGON_OFFSET_FILL),(P!==ht||F!==gt)&&(s.polygonOffset(ht,gt),P=ht,F=gt)):Mt(s.POLYGON_OFFSET_FILL)}function dt(O){O?nt(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function qt(O){O===void 0&&(O=s.TEXTURE0+N-1),J!==O&&(s.activeTexture(O),J=O)}function Wt(O,ht,gt){gt===void 0&&(J===null?gt=s.TEXTURE0+N-1:gt=J);let wt=rt[gt];wt===void 0&&(wt={type:void 0,texture:void 0},rt[gt]=wt),(wt.type!==O||wt.texture!==ht)&&(J!==gt&&(s.activeTexture(gt),J=gt),s.bindTexture(O,ht||$[O]),wt.type=O,wt.texture=ht)}function I(){let O=rt[J];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(O){zt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),zt.copy(O))}function Ht(O){Qt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Qt.copy(O))}function Ut(O,ht){let gt=c.get(ht);gt===void 0&&(gt=new WeakMap,c.set(ht,gt));let wt=gt.get(O);wt===void 0&&(wt=s.getUniformBlockIndex(ht,O.name),gt.set(O,wt))}function xt(O,ht){let wt=c.get(ht).get(O);l.get(ht)!==wt&&(s.uniformBlockBinding(ht,wt,O.__bindingPointIndex),l.set(ht,wt))}function jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},J=null,rt={},h={},f=new WeakMap,p=[],v=null,_=!1,m=null,d=null,S=null,y=null,x=null,T=null,b=null,R=new Pt(0,0,0),E=0,g=!1,M=null,A=null,D=null,P=null,F=null,zt.set(0,0,s.canvas.width,s.canvas.height),Qt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:Mt,bindFramebuffer:At,drawBuffers:Tt,useProgram:te,setBlending:st,setMaterial:tt,setFlipSided:K,setCullFace:j,setLineWidth:ft,setPolygonOffset:at,setScissorTest:dt,activeTexture:qt,bindTexture:Wt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:Rt,texImage3D:ot,updateUBOMapping:Ut,uniformBlockBinding:xt,texStorage2D:ut,texStorage3D:Ct,texSubImage2D:Y,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:Dt,scissor:yt,viewport:Ht,reset:jt}}function Av(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,w){return p?new OffscreenCanvas(I,w):hr("canvas")}function _(I,w,V){let Y=1,it=Wt(I);if((it.width>V||it.height>V)&&(Y=V/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(Y*it.width),Dt=Math.floor(Y*it.height);h===void 0&&(h=v(Z,Dt));let ut=w?v(Z,Dt):h;return ut.width=Z,ut.height=Dt,ut.getContext("2d").drawImage(I,0,0,Z,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Dt+")."),ut}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){s.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(I,w,V,Y,it=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=w;if(w===s.RED&&(V===s.FLOAT&&(Z=s.R32F),V===s.HALF_FLOAT&&(Z=s.R16F),V===s.UNSIGNED_BYTE&&(Z=s.R8)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.R8UI),V===s.UNSIGNED_SHORT&&(Z=s.R16UI),V===s.UNSIGNED_INT&&(Z=s.R32UI),V===s.BYTE&&(Z=s.R8I),V===s.SHORT&&(Z=s.R16I),V===s.INT&&(Z=s.R32I)),w===s.RG&&(V===s.FLOAT&&(Z=s.RG32F),V===s.HALF_FLOAT&&(Z=s.RG16F),V===s.UNSIGNED_BYTE&&(Z=s.RG8)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RG8UI),V===s.UNSIGNED_SHORT&&(Z=s.RG16UI),V===s.UNSIGNED_INT&&(Z=s.RG32UI),V===s.BYTE&&(Z=s.RG8I),V===s.SHORT&&(Z=s.RG16I),V===s.INT&&(Z=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),V===s.UNSIGNED_INT&&(Z=s.RGB32UI),V===s.BYTE&&(Z=s.RGB8I),V===s.SHORT&&(Z=s.RGB16I),V===s.INT&&(Z=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),V===s.UNSIGNED_INT&&(Z=s.RGBA32UI),V===s.BYTE&&(Z=s.RGBA8I),V===s.SHORT&&(Z=s.RGBA16I),V===s.INT&&(Z=s.RGBA32I)),w===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),w===s.RGBA){let Dt=it?lr:le.getTransfer(Y);V===s.FLOAT&&(Z=s.RGBA32F),V===s.HALF_FLOAT&&(Z=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Z=Dt===ve?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(I,w){let V;return I?w===null||w===Ai||w===Ns?V=s.DEPTH24_STENCIL8:w===Sn?V=s.DEPTH32F_STENCIL8:w===Fs&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ai||w===Ns?V=s.DEPTH_COMPONENT24:w===Sn?V=s.DEPTH_COMPONENT32F:w===Fs&&(V=s.DEPTH_COMPONENT16),V}function T(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==un?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function b(I){let w=I.target;w.removeEventListener("dispose",b),E(w),w.isVideoTexture&&u.delete(w)}function R(I){let w=I.target;w.removeEventListener("dispose",R),M(w)}function E(I){let w=n.get(I);if(w.__webglInit===void 0)return;let V=I.source,Y=f.get(V);if(Y){let it=Y[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&g(I),Object.keys(Y).length===0&&f.delete(V)}n.remove(I)}function g(I){let w=n.get(I);s.deleteTexture(w.__webglTexture);let V=I.source,Y=f.get(V);delete Y[w.__cacheKey],a.memory.textures--}function M(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let it=0;it<w.__webglFramebuffer[Y].length;it++)s.deleteFramebuffer(w.__webglFramebuffer[Y][it]);else s.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)s.deleteFramebuffer(w.__webglFramebuffer[Y]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=I.textures;for(let Y=0,it=V.length;Y<it;Y++){let Z=n.get(V[Y]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(V[Y])}n.remove(I)}let A=0;function D(){A=0}function P(){let I=A;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),A+=1,I}function F(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function N(I,w){let V=n.get(I);if(I.isVideoTexture&&dt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,I,w);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function B(I,w){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){$(V,I,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function W(I,w){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){$(V,I,w);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function H(I,w){let V=n.get(I);if(I.version>0&&V.__version!==I.version){nt(V,I,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}let J={[Pa]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[Da]:s.MIRRORED_REPEAT},rt={[rn]:s.NEAREST,[Tu]:s.NEAREST_MIPMAP_NEAREST,[Hr]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[vo]:s.LINEAR_MIPMAP_NEAREST,[Ti]:s.LINEAR_MIPMAP_LINEAR},mt={[Cu]:s.NEVER,[Fu]:s.ALWAYS,[Ru]:s.LESS,[wc]:s.LEQUAL,[Iu]:s.EQUAL,[Lu]:s.GEQUAL,[Pu]:s.GREATER,[Du]:s.NOTEQUAL};function Nt(I,w){if(w.type===Sn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===un||w.magFilter===vo||w.magFilter===Hr||w.magFilter===Ti||w.minFilter===un||w.minFilter===vo||w.minFilter===Hr||w.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,J[w.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,J[w.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,J[w.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,rt[w.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===rn||w.minFilter!==Hr&&w.minFilter!==Ti||w.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function zt(I,w){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",b));let Y=w.source,it=f.get(Y);it===void 0&&(it={},f.set(Y,it));let Z=F(w);if(Z!==I.__cacheKey){it[Z]===void 0&&(it[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[Z].usedTimes++;let Dt=it[I.__cacheKey];Dt!==void 0&&(it[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&g(w)),I.__cacheKey=Z,I.__webglTexture=it[Z].texture}return V}function Qt(I,w,V){return Math.floor(Math.floor(I/V)/w)}function $t(I,w,V,Y){let Z=I.updateRanges;if(Z.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,V,Y,w.data);else{Z.sort((ot,yt)=>ot.start-yt.start);let Dt=0;for(let ot=1;ot<Z.length;ot++){let yt=Z[Dt],Ht=Z[ot],Ut=yt.start+yt.count,xt=Qt(Ht.start,w.width,4),jt=Qt(yt.start,w.width,4);Ht.start<=Ut+1&&xt===jt&&Qt(Ht.start+Ht.count-1,w.width,4)===xt?yt.count=Math.max(yt.count,Ht.start+Ht.count-yt.start):(++Dt,Z[Dt]=Ht)}Z.length=Dt+1;let ut=s.getParameter(s.UNPACK_ROW_LENGTH),Ct=s.getParameter(s.UNPACK_SKIP_PIXELS),Rt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let ot=0,yt=Z.length;ot<yt;ot++){let Ht=Z[ot],Ut=Math.floor(Ht.start/4),xt=Math.ceil(Ht.count/4),jt=Ut%w.width,O=Math.floor(Ut/w.width),ht=xt,gt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,jt),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),e.texSubImage2D(s.TEXTURE_2D,0,jt,O,ht,gt,V,Y,w.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ut),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ct),s.pixelStorei(s.UNPACK_SKIP_ROWS,Rt)}}function $(I,w,V){let Y=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=s.TEXTURE_3D);let it=zt(I,w),Z=w.source;e.bindTexture(Y,I.__webglTexture,s.TEXTURE0+V);let Dt=n.get(Z);if(Z.version!==Dt.__version||it===!0){e.activeTexture(s.TEXTURE0+V);let ut=le.getPrimaries(le.workingColorSpace),Ct=w.colorSpace===oi?null:le.getPrimaries(w.colorSpace),Rt=w.colorSpace===oi||ut===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let ot=_(w.image,!1,i.maxTextureSize);ot=qt(w,ot);let yt=r.convert(w.format,w.colorSpace),Ht=r.convert(w.type),Ut=y(w.internalFormat,yt,Ht,w.colorSpace,w.isVideoTexture);Nt(Y,w);let xt,jt=w.mipmaps,O=w.isVideoTexture!==!0,ht=Dt.__version===void 0||it===!0,gt=Z.dataReady,wt=T(w,ot);if(w.isDepthTexture)Ut=x(w.format===Bs,w.type),ht&&(O?e.texStorage2D(s.TEXTURE_2D,1,Ut,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Ut,ot.width,ot.height,0,yt,Ht,null));else if(w.isDataTexture)if(jt.length>0){O&&ht&&e.texStorage2D(s.TEXTURE_2D,wt,Ut,jt[0].width,jt[0].height);for(let lt=0,et=jt.length;lt<et;lt++)xt=jt[lt],O?gt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,xt.width,xt.height,yt,Ht,xt.data):e.texImage2D(s.TEXTURE_2D,lt,Ut,xt.width,xt.height,0,yt,Ht,xt.data);w.generateMipmaps=!1}else O?(ht&&e.texStorage2D(s.TEXTURE_2D,wt,Ut,ot.width,ot.height),gt&&$t(w,ot,yt,Ht)):e.texImage2D(s.TEXTURE_2D,0,Ut,ot.width,ot.height,0,yt,Ht,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){O&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Ut,jt[0].width,jt[0].height,ot.depth);for(let lt=0,et=jt.length;lt<et;lt++)if(xt=jt[lt],w.format!==mn)if(yt!==null)if(O){if(gt)if(w.layerUpdates.size>0){let It=Dc(xt.width,xt.height,w.format,w.type);for(let Yt of w.layerUpdates){let Se=xt.data.subarray(Yt*It/xt.data.BYTES_PER_ELEMENT,(Yt+1)*It/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,Yt,xt.width,xt.height,1,yt,Se)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,ot.depth,yt,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,Ut,xt.width,xt.height,ot.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?gt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,ot.depth,yt,Ht,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,Ut,xt.width,xt.height,ot.depth,0,yt,Ht,xt.data)}else{O&&ht&&e.texStorage2D(s.TEXTURE_2D,wt,Ut,jt[0].width,jt[0].height);for(let lt=0,et=jt.length;lt<et;lt++)xt=jt[lt],w.format!==mn?yt!==null?O?gt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?gt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,xt.width,xt.height,yt,Ht,xt.data):e.texImage2D(s.TEXTURE_2D,lt,Ut,xt.width,xt.height,0,yt,Ht,xt.data)}else if(w.isDataArrayTexture)if(O){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,Ut,ot.width,ot.height,ot.depth),gt)if(w.layerUpdates.size>0){let lt=Dc(ot.width,ot.height,w.format,w.type);for(let et of w.layerUpdates){let It=ot.data.subarray(et*lt/ot.data.BYTES_PER_ELEMENT,(et+1)*lt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,yt,Ht,It)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Ht,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,ot.width,ot.height,ot.depth,0,yt,Ht,ot.data);else if(w.isData3DTexture)O?(ht&&e.texStorage3D(s.TEXTURE_3D,wt,Ut,ot.width,ot.height,ot.depth),gt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Ht,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,ot.width,ot.height,ot.depth,0,yt,Ht,ot.data);else if(w.isFramebufferTexture){if(ht)if(O)e.texStorage2D(s.TEXTURE_2D,wt,Ut,ot.width,ot.height);else{let lt=ot.width,et=ot.height;for(let It=0;It<wt;It++)e.texImage2D(s.TEXTURE_2D,It,Ut,lt,et,0,yt,Ht,null),lt>>=1,et>>=1}}else if(jt.length>0){if(O&&ht){let lt=Wt(jt[0]);e.texStorage2D(s.TEXTURE_2D,wt,Ut,lt.width,lt.height)}for(let lt=0,et=jt.length;lt<et;lt++)xt=jt[lt],O?gt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,yt,Ht,xt):e.texImage2D(s.TEXTURE_2D,lt,Ut,yt,Ht,xt);w.generateMipmaps=!1}else if(O){if(ht){let lt=Wt(ot);e.texStorage2D(s.TEXTURE_2D,wt,Ut,lt.width,lt.height)}gt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Ht,ot)}else e.texImage2D(s.TEXTURE_2D,0,Ut,yt,Ht,ot);m(w)&&d(Y),Dt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function nt(I,w,V){if(w.image.length!==6)return;let Y=zt(I,w),it=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+V);let Z=n.get(it);if(it.version!==Z.__version||Y===!0){e.activeTexture(s.TEXTURE0+V);let Dt=le.getPrimaries(le.workingColorSpace),ut=w.colorSpace===oi?null:le.getPrimaries(w.colorSpace),Ct=w.colorSpace===oi||Dt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Rt=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,yt=[];for(let et=0;et<6;et++)!Rt&&!ot?yt[et]=_(w.image[et],!0,i.maxCubemapSize):yt[et]=ot?w.image[et].image:w.image[et],yt[et]=qt(w,yt[et]);let Ht=yt[0],Ut=r.convert(w.format,w.colorSpace),xt=r.convert(w.type),jt=y(w.internalFormat,Ut,xt,w.colorSpace),O=w.isVideoTexture!==!0,ht=Z.__version===void 0||Y===!0,gt=it.dataReady,wt=T(w,Ht);Nt(s.TEXTURE_CUBE_MAP,w);let lt;if(Rt){O&&ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,jt,Ht.width,Ht.height);for(let et=0;et<6;et++){lt=yt[et].mipmaps;for(let It=0;It<lt.length;It++){let Yt=lt[It];w.format!==mn?Ut!==null?O?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,0,0,Yt.width,Yt.height,Ut,Yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,jt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,0,0,Yt.width,Yt.height,Ut,xt,Yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,jt,Yt.width,Yt.height,0,Ut,xt,Yt.data)}}}else{if(lt=w.mipmaps,O&&ht){lt.length>0&&wt++;let et=Wt(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,wt,jt,et.width,et.height)}for(let et=0;et<6;et++)if(ot){O?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt[et].width,yt[et].height,Ut,xt,yt[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,yt[et].width,yt[et].height,0,Ut,xt,yt[et].data);for(let It=0;It<lt.length;It++){let Se=lt[It].image[et].image;O?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,0,0,Se.width,Se.height,Ut,xt,Se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,jt,Se.width,Se.height,0,Ut,xt,Se.data)}}else{O?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ut,xt,yt[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,Ut,xt,yt[et]);for(let It=0;It<lt.length;It++){let Yt=lt[It];O?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,0,0,Ut,xt,Yt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,jt,Ut,xt,Yt.image[et])}}}m(w)&&d(s.TEXTURE_CUBE_MAP),Z.__version=it.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Mt(I,w,V,Y,it,Z){let Dt=r.convert(V.format,V.colorSpace),ut=r.convert(V.type),Ct=y(V.internalFormat,Dt,ut,V.colorSpace),Rt=n.get(w),ot=n.get(V);if(ot.__renderTarget=w,!Rt.__hasExternalTextures){let yt=Math.max(1,w.width>>Z),Ht=Math.max(1,w.height>>Z);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,Ct,yt,Ht,w.depth,0,Dt,ut,null):e.texImage2D(it,Z,Ct,yt,Ht,0,Dt,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),at(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,it,ot.__webglTexture,0,ft(w)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,it,ot.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(I,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,I),w.depthBuffer){let Y=w.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,Z=x(w.stencilBuffer,it),Dt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=ft(w);at(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,Z,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,I)}else{let Y=w.textures;for(let it=0;it<Y.length;it++){let Z=Y[it],Dt=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),Ct=y(Z.internalFormat,Dt,ut,Z.colorSpace),Rt=ft(w);V&&at(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,Ct,w.width,w.height):at(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt,Ct,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ct,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let it=Y.__webglTexture,Z=ft(w);if(w.depthTexture.format===xs)at(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(w.depthTexture.format===Bs)at(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function te(I){let w=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=Y}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?Tt(w.__webglFramebuffer[0],I):Tt(w.__webglFramebuffer,I)}else if(V){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=s.createRenderbuffer(),At(w.__webglDepthbuffer[Y],I,!1);else{let it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Z)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),At(w.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Z)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(I,w,V){let Y=n.get(I);w!==void 0&&Mt(Y.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&te(I)}function L(I){let w=I.texture,V=n.get(I),Y=n.get(w);I.addEventListener("dispose",R);let it=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=w.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)V.__webglFramebuffer[ut][Ct]=s.createFramebuffer()}else V.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)V.__webglFramebuffer[ut]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let ut=0,Ct=it.length;ut<Ct;ut++){let Rt=n.get(it[ut]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&at(I)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){let Ct=it[ut];V.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);let Rt=r.convert(Ct.format,Ct.colorSpace),ot=r.convert(Ct.type),yt=y(Ct.internalFormat,Rt,ot,Ct.colorSpace,I.isXRRenderTarget===!0),Ht=ft(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,yt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),At(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)Mt(V.__webglFramebuffer[ut][Ct],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ct);else Mt(V.__webglFramebuffer[ut],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(w)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ut=0,Ct=it.length;ut<Ct;ut++){let Rt=it[ut],ot=n.get(Rt),yt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,ot.__webglTexture),Nt(yt,Rt),Mt(V.__webglFramebuffer,I,Rt,s.COLOR_ATTACHMENT0+ut,yt,0),m(Rt)&&d(yt)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,Y.__webglTexture),Nt(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)Mt(V.__webglFramebuffer[Ct],I,w,s.COLOR_ATTACHMENT0,ut,Ct);else Mt(V.__webglFramebuffer,I,w,s.COLOR_ATTACHMENT0,ut,0);m(w)&&d(ut),e.unbindTexture()}I.depthBuffer&&te(I)}function st(I){let w=I.textures;for(let V=0,Y=w.length;V<Y;V++){let it=w[V];if(m(it)){let Z=S(I),Dt=n.get(it).__webglTexture;e.bindTexture(Z,Dt),d(Z),e.unbindTexture()}}}let tt=[],K=[];function j(I){if(I.samples>0){if(at(I)===!1){let w=I.textures,V=I.width,Y=I.height,it=s.COLOR_BUFFER_BIT,Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(I),ut=w.length>1;if(ut)for(let Rt=0;Rt<w.length;Rt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Ct=I.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<w.length;Rt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let ot=n.get(w[Rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,V,Y,0,0,V,Y,it,s.NEAREST),l===!0&&(tt.length=0,K.length=0,tt.push(s.COLOR_ATTACHMENT0+Rt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(tt.push(Z),K.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,K)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let Rt=0;Rt<w.length;Rt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let ot=n.get(w[Rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ft(I){return Math.min(i.maxSamples,I.samples)}function at(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dt(I){let w=a.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function qt(I,w){let V=I.colorSpace,Y=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==zi&&V!==oi&&(le.getTransfer(V)===ve?(Y!==mn||it!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=ge,this.setupRenderTarget=L,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=at}function Ev(s,t){function e(n,i=oi){let r,a=le.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===_o)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return s.BYTE;if(n===vc)return s.SHORT;if(n===Fs)return s.UNSIGNED_SHORT;if(n===xo)return s.INT;if(n===Ai)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===Us)return s.HALF_FLOAT;if(n===yc)return s.ALPHA;if(n===Mc)return s.RGB;if(n===mn)return s.RGBA;if(n===xs)return s.DEPTH_COMPONENT;if(n===Bs)return s.DEPTH_STENCIL;if(n===Mo)return s.RED;if(n===So)return s.RED_INTEGER;if(n===Sc)return s.RG;if(n===bo)return s.RG_INTEGER;if(n===wo)return s.RGBA_INTEGER;if(n===Gr||n===Wr||n===Xr||n===qr)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Ao||n===Eo||n===Co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Io||n===Po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ro||n===Io)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Po)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Do||n===Lo||n===Fo||n===Uo||n===No||n===Bo||n===Oo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===Yo||n===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===Jo||n===jo||n===Ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:Cv,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends ei{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,v=null,_=typeof XRWebGLBinding<"u",m=new Xc,d={},S=e.getContextAttributes(),y=null,x=null,T=[],b=[],R=new pt,E=null,g=new Xe;g.viewport=new re;let M=new Xe;M.viewport=new re;let A=[g,M],D=new so,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=T[$];return nt===void 0&&(nt=new Ss,T[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=T[$];return nt===void 0&&(nt=new Ss,T[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=T[$];return nt===void 0&&(nt=new Ss,T[$]=nt),nt.getHandSpace()};function N($){let nt=b.indexOf($.inputSource);if(nt===-1)return;let Mt=T[nt];Mt!==void 0&&(Mt.update($.inputSource,$.frame,c||a),Mt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",W);for(let $=0;$<T.length;$++){let nt=b[$];nt!==null&&(b[$]=null,T[$].disconnect(nt))}P=null,F=null,m.reset();for(let $ in d)delete d[$];t.setRenderTarget(y),p=null,f=null,h=null,i=null,x=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",B),i.addEventListener("inputsourceschange",W),S.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,At=null,Tt=null;S.depth&&(Tt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=S.stencil?Bs:xs,At=S.stencil?Ns:Ai);let te={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(te),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Mn(f.textureWidth,f.textureHeight,{format:mn,type:Pn,depthTexture:new Sr(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Mn(p.framebufferWidth,p.framebufferHeight,{format:mn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),$t.setContext(i),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W($){for(let nt=0;nt<$.removed.length;nt++){let Mt=$.removed[nt],At=b.indexOf(Mt);At>=0&&(b[At]=null,T[At].disconnect(Mt))}for(let nt=0;nt<$.added.length;nt++){let Mt=$.added[nt],At=b.indexOf(Mt);if(At===-1){for(let te=0;te<T.length;te++)if(te>=b.length){b.push(Mt),At=te;break}else if(b[te]===null){b[te]=Mt,At=te;break}if(At===-1)break}let Tt=T[At];Tt&&Tt.connect(Mt)}}let H=new U,J=new U;function rt($,nt,Mt){H.setFromMatrixPosition(nt.matrixWorld),J.setFromMatrixPosition(Mt.matrixWorld);let At=H.distanceTo(J),Tt=nt.projectionMatrix.elements,te=Mt.projectionMatrix.elements,ge=Tt[14]/(Tt[10]-1),L=Tt[14]/(Tt[10]+1),st=(Tt[9]+1)/Tt[5],tt=(Tt[9]-1)/Tt[5],K=(Tt[8]-1)/Tt[0],j=(te[8]+1)/te[0],ft=ge*K,at=ge*j,dt=At/(-K+j),qt=dt*-K;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qt),$.translateZ(dt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Tt[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Wt=ge+dt,I=L+dt,w=ft-qt,V=at+(At-qt),Y=st*L/I*Wt,it=tt*L/I*Wt;$.projectionMatrix.makePerspective(w,V,Y,it,Wt,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function mt($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let nt=$.near,Mt=$.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),D.near=M.near=g.near=nt,D.far=M.far=g.far=Mt,(P!==D.near||F!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,F=D.far),D.layers.mask=$.layers.mask|6,g.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let At=$.parent,Tt=D.cameras;mt(D,At);for(let te=0;te<Tt.length;te++)mt(Tt[te],At);Tt.length===2?rt(D,g,M):D.projectionMatrix.copy(g.projectionMatrix),Nt($,D,At)};function Nt($,nt,Mt){Mt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(Mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Fa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return d[$]};let zt=null;function Qt($,nt){if(u=nt.getViewerPose(c||a),v=nt,u!==null){let Mt=u.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let At=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,At=!0);for(let L=0;L<Mt.length;L++){let st=Mt[L],tt=null;if(p!==null)tt=p.getViewport(st);else{let j=h.getViewSubImage(f,st);tt=j.viewport,L===0&&(t.setRenderTargetTextures(x,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(x))}let K=A[L];K===void 0&&(K=new Xe,K.layers.enable(L),K.viewport=new re,A[L]=K),K.matrix.fromArray(st.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(st.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(tt.x,tt.y,tt.width,tt.height),L===0&&(D.matrix.copy(K.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),At===!0&&D.cameras.push(K)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let L=h.getDepthInformation(Mt[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let L=0;L<Mt.length;L++){let st=Mt[L].camera;if(st){let tt=d[st];tt||(tt=new br,d[st]=tt);let K=h.getCameraImage(st);tt.sourceTexture=K}}}}for(let Mt=0;Mt<T.length;Mt++){let At=b[Mt],Tt=T[Mt];At!==null&&Tt!==void 0&&Tt.update(At,nt,c||a)}zt&&zt($,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),v=null}let $t=new pf;$t.setAnimationLoop(Qt),this.setAnimationLoop=function($){zt=$},this.dispose=function(){}}},ji=new tn,Iv=new Bt;function Pv(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Cc(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,S,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,S,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ye&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ye&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=t.get(d),y=S.envMap,x=S.envMapRotation;y&&(m.envMap.value=y,ji.copy(x),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(ji)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ye&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let S=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Dv(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let x=y.program;n.uniformBlockBinding(S,x)}function c(S,y){let x=i[S.id];x===void 0&&(v(S),x=u(S),i[S.id]=x,S.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(S,T);let b=t.render.frame;r[S.id]!==b&&(f(S),r[S.id]=b)}function u(S){let y=h();S.__bindingPointIndex=y;let x=s.createBuffer(),T=S.__size,b=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let y=i[S.id],x=S.uniforms,T=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,R=x.length;b<R;b++){let E=Array.isArray(x[b])?x[b]:[x[b]];for(let g=0,M=E.length;g<M;g++){let A=E[g];if(p(A,b,g,T)===!0){let D=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],F=0;for(let N=0;N<P.length;N++){let B=P[N],W=_(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,D+F,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,F),F+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(S,y,x,T){let b=S.value,R=y+"_"+x;if(T[R]===void 0)return typeof b=="number"||typeof b=="boolean"?T[R]=b:T[R]=b.clone(),!0;{let E=T[R];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return T[R]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(S){let y=S.uniforms,x=0,T=16;for(let R=0,E=y.length;R<E;R++){let g=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,A=g.length;M<A;M++){let D=g[M],P=Array.isArray(D.value)?D.value:[D.value];for(let F=0,N=P.length;F<N;F++){let B=P[F],W=_(B),H=x%T,J=H%W.boundary,rt=H+J;x+=J,rt!==0&&T-rt<W.storage&&(x+=T-rt),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=W.storage}}}let b=x%T;return b>0&&(x+=T-b),S.__size=x,S.__cache={},this}function _(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function d(){for(let S in i)s.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:l,update:c,dispose:d}}var il=class{constructor(t={}){let{canvas:e=Uu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=We;let b=0,R=0,E=null,g=-1,M=null,A=new re,D=new re,P=null,F=new Pt(0),N=0,B=e.width,W=e.height,H=1,J=null,rt=null,mt=new re(0,0,B,W),Nt=new re(0,0,B,W),zt=!1,Qt=new As,$t=!1,$=!1,nt=new Bt,Mt=new U,At=new re,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function ge(){return E===null?H:1}let L=n;function st(C,z){return e.getContext(C,z)}try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),L===null){let z="webgl2";if(L=st(z,C),L===null)throw st(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let tt,K,j,ft,at,dt,qt,Wt,I,w,V,Y,it,Z,Dt,ut,Ct,Rt,ot,yt,Ht,Ut,xt,jt;function O(){tt=new J0(L),tt.init(),Ut=new Ev(L,tt),K=new G0(L,tt,t,Ut),j=new Tv(L,tt),K.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),ft=new Q0(L),at=new fv,dt=new Av(L,tt,j,at,K,Ut,ft),qt=new X0(x),Wt=new $0(x),I=new rp(L),xt=new V0(L,I),w=new j0(L,I,ft,xt),V=new eg(L,w,I,ft),ot=new tg(L,K,dt),ut=new W0(at),Y=new uv(x,qt,Wt,tt,K,xt,ut),it=new Pv(x,at),Z=new pv,Dt=new yv(tt),Rt=new k0(x,qt,Wt,j,V,p,l),Ct=new bv(x,V,K),jt=new Dv(L,ft,K,j),yt=new H0(L,tt,ft),Ht=new K0(L,tt,ft),ft.programs=Y.programs,x.capabilities=K,x.extensions=tt,x.properties=at,x.renderLists=Z,x.shadowMap=Ct,x.state=j,x.info=ft}O();let ht=new qc(x,L);this.xr=ht,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(B,W,!1))},this.getSize=function(C){return C.set(B,W)},this.setSize=function(C,z,X=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,W=z,e.width=Math.floor(C*H),e.height=Math.floor(z*H),X===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(B*H,W*H).floor()},this.setDrawingBufferSize=function(C,z,X){B=C,W=z,H=X,e.width=Math.floor(C*X),e.height=Math.floor(z*X),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(mt)},this.setViewport=function(C,z,X,q){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,z,X,q),j.viewport(A.copy(mt).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Nt)},this.setScissor=function(C,z,X,q){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,z,X,q),j.scissor(D.copy(Nt).multiplyScalar(H).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(C){j.setScissorTest(zt=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){rt=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,X=!0){let q=0;if(C){let k=!1;if(E!==null){let ct=E.texture.format;k=ct===wo||ct===bo||ct===So}if(k){let ct=E.texture.type,_t=ct===Pn||ct===Ai||ct===Fs||ct===Ns||ct===_o||ct===yo,Et=Rt.getClearColor(),bt=Rt.getClearAlpha(),Vt=Et.r,Gt=Et.g,Ot=Et.b;_t?(v[0]=Vt,v[1]=Gt,v[2]=Ot,v[3]=bt,L.clearBufferuiv(L.COLOR,0,v)):(_[0]=Vt,_[1]=Gt,_[2]=Ot,_[3]=bt,L.clearBufferiv(L.COLOR,0,_))}else q|=L.COLOR_BUFFER_BIT}z&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Rt.dispose(),Z.dispose(),Dt.dispose(),at.dispose(),qt.dispose(),Wt.dispose(),V.dispose(),xt.dispose(),jt.dispose(),Y.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Fn),ht.removeEventListener("sessionend",hh),Ii.stop()};function gt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=ft.autoReset,z=Ct.enabled,X=Ct.autoUpdate,q=Ct.needsUpdate,k=Ct.type;O(),ft.autoReset=C,Ct.enabled=z,Ct.autoUpdate=X,Ct.needsUpdate=q,Ct.type=k}function lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function et(C){let z=C.target;z.removeEventListener("dispose",et),It(z)}function It(C){Yt(C),at.remove(C)}function Yt(C){let z=at.get(C).programs;z!==void 0&&(z.forEach(function(X){Y.releaseProgram(X)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,X,q,k,ct){z===null&&(z=Tt);let _t=k.isMesh&&k.matrixWorld.determinant()<0,Et=Wf(C,z,X,q,k);j.setMaterial(q,_t);let bt=X.index,Vt=1;if(q.wireframe===!0){if(bt=w.getWireframeAttribute(X),bt===void 0)return;Vt=2}let Gt=X.drawRange,Ot=X.attributes.position,ne=Gt.start*Vt,_e=(Gt.start+Gt.count)*Vt;ct!==null&&(ne=Math.max(ne,ct.start*Vt),_e=Math.min(_e,(ct.start+ct.count)*Vt)),bt!==null?(ne=Math.max(ne,0),_e=Math.min(_e,bt.count)):Ot!=null&&(ne=Math.max(ne,0),_e=Math.min(_e,Ot.count));let Pe=_e-ne;if(Pe<0||Pe===1/0)return;xt.setup(k,q,Et,X,bt);let we,Me=yt;if(bt!==null&&(we=I.get(bt),Me=Ht,Me.setIndex(we)),k.isMesh)q.wireframe===!0?(j.setLineWidth(q.wireframeLinewidth*ge()),Me.setMode(L.LINES)):Me.setMode(L.TRIANGLES);else if(k.isLine){let kt=q.linewidth;kt===void 0&&(kt=1),j.setLineWidth(kt*ge()),k.isLineSegments?Me.setMode(L.LINES):k.isLineLoop?Me.setMode(L.LINE_LOOP):Me.setMode(L.LINE_STRIP)}else k.isPoints?Me.setMode(L.POINTS):k.isSprite&&Me.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Me.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let kt=k._multiDrawStarts,Ce=k._multiDrawCounts,he=k._multiDrawCount,on=bt?I.get(bt).bytesPerElement:1,is=at.get(q).currentProgram.getUniforms();for(let ln=0;ln<he;ln++)is.setValue(L,"_gl_DrawID",ln),Me.render(kt[ln]/on,Ce[ln])}else if(k.isInstancedMesh)Me.renderInstances(ne,Pe,k.count);else if(X.isInstancedBufferGeometry){let kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,kt);Me.renderInstances(ne,Pe,Ce)}else Me.render(ne,Pe)};function Se(C,z,X){C.transparent===!0&&C.side===Oe&&C.forceSinglePass===!1?(C.side=Ye,C.needsUpdate=!0,na(C,z,X),C.side=ti,C.needsUpdate=!0,na(C,z,X),C.side=Oe):na(C,z,X)}this.compile=function(C,z,X=null){X===null&&(X=C),d=Dt.get(X),d.init(z),y.push(d),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),C!==X&&C.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let q=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ct=k.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){let Et=ct[_t];Se(Et,X,k),q.add(Et)}else Se(ct,X,k),q.add(ct)}),d=y.pop(),q},this.compileAsync=function(C,z,X=null){let q=this.compile(C,z,X);return new Promise(k=>{function ct(){if(q.forEach(function(_t){at.get(_t).currentProgram.isReady()&&q.delete(_t)}),q.size===0){k(C);return}setTimeout(ct,10)}tt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let me=null;function qn(C){me&&me(C)}function Fn(){Ii.stop()}function hh(){Ii.start()}let Ii=new pf;Ii.setAnimationLoop(qn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(C){me=C,ht.setAnimationLoop(C),C===null?Ii.stop():Ii.start()},ht.addEventListener("sessionstart",Fn),ht.addEventListener("sessionend",hh),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(z),z=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,z,E),d=Dt.get(C,y.length),d.init(z),y.push(d),nt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Qt.setFromProjectionMatrix(nt,En,z.reversedDepth),$=this.localClippingEnabled,$t=ut.init(this.clippingPlanes,$),m=Z.get(C,S.length),m.init(),S.push(m),ht.enabled===!0&&ht.isPresenting===!0){let ct=x.xr.getDepthSensingMesh();ct!==null&&xl(ct,z,-1/0,x.sortObjects)}xl(C,z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(J,rt),te=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,te&&Rt.addToRenderList(m,C),this.info.render.frame++,$t===!0&&ut.beginShadows();let X=d.state.shadowsArray;Ct.render(X,C,z),$t===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,k=m.transmissive;if(d.setupLights(),z.isArrayCamera){let ct=z.cameras;if(k.length>0)for(let _t=0,Et=ct.length;_t<Et;_t++){let bt=ct[_t];fh(q,k,C,bt)}te&&Rt.render(C);for(let _t=0,Et=ct.length;_t<Et;_t++){let bt=ct[_t];uh(m,C,bt,bt.viewport)}}else k.length>0&&fh(q,k,C,z),te&&Rt.render(C),uh(m,C,z);E!==null&&R===0&&(dt.updateMultisampleRenderTarget(E),dt.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(x,C,z),xt.resetDefaultState(),g=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],$t===!0&&ut.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function xl(C,z,X,q){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Qt.intersectsSprite(C)){q&&At.setFromMatrixPosition(C.matrixWorld).applyMatrix4(nt);let _t=V.update(C),Et=C.material;Et.visible&&m.push(C,_t,Et,X,At.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Qt.intersectsObject(C))){let _t=V.update(C),Et=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),At.copy(C.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),At.copy(_t.boundingSphere.center)),At.applyMatrix4(C.matrixWorld).applyMatrix4(nt)),Array.isArray(Et)){let bt=_t.groups;for(let Vt=0,Gt=bt.length;Vt<Gt;Vt++){let Ot=bt[Vt],ne=Et[Ot.materialIndex];ne&&ne.visible&&m.push(C,_t,ne,X,At.z,Ot)}}else Et.visible&&m.push(C,_t,Et,X,At.z,null)}}let ct=C.children;for(let _t=0,Et=ct.length;_t<Et;_t++)xl(ct[_t],z,X,q)}function uh(C,z,X,q){let k=C.opaque,ct=C.transmissive,_t=C.transparent;d.setupLightsView(X),$t===!0&&ut.setGlobalState(x.clippingPlanes,X),q&&j.viewport(A.copy(q)),k.length>0&&ea(k,z,X),ct.length>0&&ea(ct,z,X),_t.length>0&&ea(_t,z,X),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function fh(C,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new Mn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Us:Pn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ct=d.state.transmissionRenderTarget[q.id],_t=q.viewport||A;ct.setSize(_t.z*x.transmissionResolutionScale,_t.w*x.transmissionResolutionScale);let Et=x.getRenderTarget(),bt=x.getActiveCubeFace(),Vt=x.getActiveMipmapLevel();x.setRenderTarget(ct),x.getClearColor(F),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),te&&Rt.render(X);let Gt=x.toneMapping;x.toneMapping=ai;let Ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),$t===!0&&ut.setGlobalState(x.clippingPlanes,q),ea(C,X,q),dt.updateMultisampleRenderTarget(ct),dt.updateRenderTargetMipmap(ct),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let _e=0,Pe=z.length;_e<Pe;_e++){let we=z[_e],Me=we.object,kt=we.geometry,Ce=we.material,he=we.group;if(Ce.side===Oe&&Me.layers.test(q.layers)){let on=Ce.side;Ce.side=Ye,Ce.needsUpdate=!0,dh(Me,X,q,kt,Ce,he),Ce.side=on,Ce.needsUpdate=!0,ne=!0}}ne===!0&&(dt.updateMultisampleRenderTarget(ct),dt.updateRenderTargetMipmap(ct))}x.setRenderTarget(Et,bt,Vt),x.setClearColor(F,N),Ot!==void 0&&(q.viewport=Ot),x.toneMapping=Gt}function ea(C,z,X){let q=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ct=C.length;k<ct;k++){let _t=C[k],Et=_t.object,bt=_t.geometry,Vt=_t.group,Gt=_t.material;Gt.allowOverride===!0&&q!==null&&(Gt=q),Et.layers.test(X.layers)&&dh(Et,z,X,bt,Gt,Vt)}}function dh(C,z,X,q,k,ct){C.onBeforeRender(x,z,X,q,k,ct),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(x,z,X,q,C,ct),k.transparent===!0&&k.side===Oe&&k.forceSinglePass===!1?(k.side=Ye,k.needsUpdate=!0,x.renderBufferDirect(X,z,q,k,C,ct),k.side=ti,k.needsUpdate=!0,x.renderBufferDirect(X,z,q,k,C,ct),k.side=Oe):x.renderBufferDirect(X,z,q,k,C,ct),C.onAfterRender(x,z,X,q,k,ct)}function na(C,z,X){z.isScene!==!0&&(z=Tt);let q=at.get(C),k=d.state.lights,ct=d.state.shadowsArray,_t=k.state.version,Et=Y.getParameters(C,k.state,ct,z,X),bt=Y.getProgramCacheKey(Et),Vt=q.programs;q.environment=C.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(C.isMeshStandardMaterial?Wt:qt).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",et),Vt=new Map,q.programs=Vt);let Gt=Vt.get(bt);if(Gt!==void 0){if(q.currentProgram===Gt&&q.lightsStateVersion===_t)return mh(C,Et),Gt}else Et.uniforms=Y.getUniforms(C),C.onBeforeCompile(Et,x),Gt=Y.acquireProgram(Et,bt),Vt.set(bt,Gt),q.uniforms=Et.uniforms;let Ot=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ot.clippingPlanes=ut.uniform),mh(C,Et),q.needsLights=qf(C),q.lightsStateVersion=_t,q.needsLights&&(Ot.ambientLightColor.value=k.state.ambient,Ot.lightProbe.value=k.state.probe,Ot.directionalLights.value=k.state.directional,Ot.directionalLightShadows.value=k.state.directionalShadow,Ot.spotLights.value=k.state.spot,Ot.spotLightShadows.value=k.state.spotShadow,Ot.rectAreaLights.value=k.state.rectArea,Ot.ltc_1.value=k.state.rectAreaLTC1,Ot.ltc_2.value=k.state.rectAreaLTC2,Ot.pointLights.value=k.state.point,Ot.pointLightShadows.value=k.state.pointShadow,Ot.hemisphereLights.value=k.state.hemi,Ot.directionalShadowMap.value=k.state.directionalShadowMap,Ot.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ot.spotShadowMap.value=k.state.spotShadowMap,Ot.spotLightMatrix.value=k.state.spotLightMatrix,Ot.spotLightMap.value=k.state.spotLightMap,Ot.pointShadowMap.value=k.state.pointShadowMap,Ot.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Gt,q.uniformsList=null,Gt}function ph(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=ks.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function mh(C,z){let X=at.get(C);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function Wf(C,z,X,q,k){z.isScene!==!0&&(z=Tt),dt.resetTextureUnits();let ct=z.fog,_t=q.isMeshStandardMaterial?z.environment:null,Et=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:zi,bt=(q.isMeshStandardMaterial?Wt:qt).get(q.envMap||_t),Vt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,_e=!!X.morphAttributes.color,Pe=ai;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Pe=x.toneMapping);let we=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Me=we!==void 0?we.length:0,kt=at.get(q),Ce=d.state.lights;if($t===!0&&($===!0||C!==M)){let Qe=C===M&&q.id===g;ut.setState(q,C,Qe)}let he=!1;q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ce.state.version||kt.outputColorSpace!==Et||k.isBatchedMesh&&kt.batching===!1||!k.isBatchedMesh&&kt.batching===!0||k.isBatchedMesh&&kt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&kt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&kt.instancing===!1||!k.isInstancedMesh&&kt.instancing===!0||k.isSkinnedMesh&&kt.skinning===!1||!k.isSkinnedMesh&&kt.skinning===!0||k.isInstancedMesh&&kt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&kt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&kt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&kt.instancingMorph===!1&&k.morphTexture!==null||kt.envMap!==bt||q.fog===!0&&kt.fog!==ct||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ut.numPlanes||kt.numIntersection!==ut.numIntersection)||kt.vertexAlphas!==Vt||kt.vertexTangents!==Gt||kt.morphTargets!==Ot||kt.morphNormals!==ne||kt.morphColors!==_e||kt.toneMapping!==Pe||kt.morphTargetsCount!==Me)&&(he=!0):(he=!0,kt.__version=q.version);let on=kt.currentProgram;he===!0&&(on=na(q,z,k));let is=!1,ln=!1,$s=!1,Re=on.getUniforms(),xn=kt.uniforms;if(j.useProgram(on.program)&&(is=!0,ln=!0,$s=!0),q.id!==g&&(g=q.id,ln=!0),is||M!==C){j.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Re.setValue(L,"projectionMatrix",C.projectionMatrix),Re.setValue(L,"viewMatrix",C.matrixWorldInverse);let nn=Re.map.cameraPosition;nn!==void 0&&nn.setValue(L,Mt.setFromMatrixPosition(C.matrixWorld)),K.logarithmicDepthBuffer&&Re.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Re.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,ln=!0,$s=!0)}if(k.isSkinnedMesh){Re.setOptional(L,k,"bindMatrix"),Re.setOptional(L,k,"bindMatrixInverse");let Qe=k.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Re.setValue(L,"boneTexture",Qe.boneTexture,dt))}k.isBatchedMesh&&(Re.setOptional(L,k,"batchingTexture"),Re.setValue(L,"batchingTexture",k._matricesTexture,dt),Re.setOptional(L,k,"batchingIdTexture"),Re.setValue(L,"batchingIdTexture",k._indirectTexture,dt),Re.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Re.setValue(L,"batchingColorTexture",k._colorsTexture,dt));let _n=X.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&ot.update(k,X,on),(ln||kt.receiveShadow!==k.receiveShadow)&&(kt.receiveShadow=k.receiveShadow,Re.setValue(L,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(xn.envMap.value=bt,xn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(xn.envMapIntensity.value=z.environmentIntensity),ln&&(Re.setValue(L,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&Xf(xn,$s),ct&&q.fog===!0&&it.refreshFogUniforms(xn,ct),it.refreshMaterialUniforms(xn,q,H,W,d.state.transmissionRenderTarget[C.id]),ks.upload(L,ph(kt),xn,dt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ks.upload(L,ph(kt),xn,dt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Re.setValue(L,"center",k.center),Re.setValue(L,"modelViewMatrix",k.modelViewMatrix),Re.setValue(L,"normalMatrix",k.normalMatrix),Re.setValue(L,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Qe=q.uniformsGroups;for(let nn=0,_l=Qe.length;nn<_l;nn++){let Pi=Qe[nn];jt.update(Pi,on),jt.bind(Pi,on)}}return on}function Xf(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function qf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,z,X){let q=at.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),at.get(C.texture).__webglTexture=z,at.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let X=at.get(C);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let Yf=L.createFramebuffer();this.setRenderTarget=function(C,z=0,X=0){E=C,b=z,R=X;let q=!0,k=null,ct=!1,_t=!1;if(C){let bt=at.get(C);if(bt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(bt.__webglFramebuffer===void 0)dt.setupRenderTarget(C);else if(bt.__hasExternalTextures)dt.rebindTextures(C,at.get(C.texture).__webglTexture,at.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ot=C.depthTexture;if(bt.__boundDepthTexture!==Ot){if(Ot!==null&&at.has(Ot)&&(C.width!==Ot.image.width||C.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(C)}}let Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(_t=!0);let Gt=at.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?k=Gt[z][X]:k=Gt[z],ct=!0):C.samples>0&&dt.useMultisampledRTT(C)===!1?k=at.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?k=Gt[X]:k=Gt,A.copy(C.viewport),D.copy(C.scissor),P=C.scissorTest}else A.copy(mt).multiplyScalar(H).floor(),D.copy(Nt).multiplyScalar(H).floor(),P=zt;if(X!==0&&(k=Yf),j.bindFramebuffer(L.FRAMEBUFFER,k)&&q&&j.drawBuffers(C,k),j.viewport(A),j.scissor(D),j.setScissorTest(P),ct){let bt=at.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,X)}else if(_t){let bt=z;for(let Vt=0;Vt<C.textures.length;Vt++){let Gt=at.get(C.textures[Vt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Vt,Gt.__webglTexture,X,bt)}}else if(C!==null&&X!==0){let bt=at.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bt.__webglTexture,X)}g=-1},this.readRenderTargetPixels=function(C,z,X,q,k,ct,_t,Et=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=at.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt){j.bindFramebuffer(L.FRAMEBUFFER,bt);try{let Vt=C.textures[Et],Gt=Vt.format,Ot=Vt.type;if(!K.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-q&&X>=0&&X<=C.height-k&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Et),L.readPixels(z,X,q,k,Ut.convert(Gt),Ut.convert(Ot),ct))}finally{let Vt=E!==null?at.get(E).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,z,X,q,k,ct,_t,Et=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=at.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt)if(z>=0&&z<=C.width-q&&X>=0&&X<=C.height-k){j.bindFramebuffer(L.FRAMEBUFFER,bt);let Vt=C.textures[Et],Gt=Vt.format,Ot=Vt.type;if(!K.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Et),L.readPixels(z,X,q,k,Ut.convert(Gt),Ut.convert(Ot),0);let _e=E!==null?at.get(E).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,_e);let Pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Nu(L,Pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.deleteBuffer(ne),L.deleteSync(Pe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,X=0){let q=Math.pow(2,-X),k=Math.floor(C.image.width*q),ct=Math.floor(C.image.height*q),_t=z!==null?z.x:0,Et=z!==null?z.y:0;dt.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,_t,Et,k,ct),j.unbindTexture()};let Zf=L.createFramebuffer(),$f=L.createFramebuffer();this.copyTextureToTexture=function(C,z,X=null,q=null,k=0,ct=null){ct===null&&(k!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=k,k=0):ct=0);let _t,Et,bt,Vt,Gt,Ot,ne,_e,Pe,we=C.isCompressedTexture?C.mipmaps[ct]:C.image;if(X!==null)_t=X.max.x-X.min.x,Et=X.max.y-X.min.y,bt=X.isBox3?X.max.z-X.min.z:1,Vt=X.min.x,Gt=X.min.y,Ot=X.isBox3?X.min.z:0;else{let _n=Math.pow(2,-k);_t=Math.floor(we.width*_n),Et=Math.floor(we.height*_n),C.isDataArrayTexture?bt=we.depth:C.isData3DTexture?bt=Math.floor(we.depth*_n):bt=1,Vt=0,Gt=0,Ot=0}q!==null?(ne=q.x,_e=q.y,Pe=q.z):(ne=0,_e=0,Pe=0);let Me=Ut.convert(z.format),kt=Ut.convert(z.type),Ce;z.isData3DTexture?(dt.setTexture3D(z,0),Ce=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(dt.setTexture2DArray(z,0),Ce=L.TEXTURE_2D_ARRAY):(dt.setTexture2D(z,0),Ce=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let he=L.getParameter(L.UNPACK_ROW_LENGTH),on=L.getParameter(L.UNPACK_IMAGE_HEIGHT),is=L.getParameter(L.UNPACK_SKIP_PIXELS),ln=L.getParameter(L.UNPACK_SKIP_ROWS),$s=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,we.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,we.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ot);let Re=C.isDataArrayTexture||C.isData3DTexture,xn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let _n=at.get(C),Qe=at.get(z),nn=at.get(_n.__renderTarget),_l=at.get(Qe.__renderTarget);j.bindFramebuffer(L.READ_FRAMEBUFFER,nn.__webglFramebuffer),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,_l.__webglFramebuffer);for(let Pi=0;Pi<bt;Pi++)Re&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,at.get(C).__webglTexture,k,Ot+Pi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,at.get(z).__webglTexture,ct,Pe+Pi)),L.blitFramebuffer(Vt,Gt,_t,Et,ne,_e,_t,Et,L.DEPTH_BUFFER_BIT,L.NEAREST);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||at.has(C)){let _n=at.get(C),Qe=at.get(z);j.bindFramebuffer(L.READ_FRAMEBUFFER,Zf),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,$f);for(let nn=0;nn<bt;nn++)Re?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_n.__webglTexture,k,Ot+nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_n.__webglTexture,k),xn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,ct,Pe+nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,ct),k!==0?L.blitFramebuffer(Vt,Gt,_t,Et,ne,_e,_t,Et,L.COLOR_BUFFER_BIT,L.NEAREST):xn?L.copyTexSubImage3D(Ce,ct,ne,_e,Pe+nn,Vt,Gt,_t,Et):L.copyTexSubImage2D(Ce,ct,ne,_e,Vt,Gt,_t,Et);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else xn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Ce,ct,ne,_e,Pe,_t,Et,bt,Me,kt,we.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,ct,ne,_e,Pe,_t,Et,bt,Me,we.data):L.texSubImage3D(Ce,ct,ne,_e,Pe,_t,Et,bt,Me,kt,we):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,ne,_e,_t,Et,Me,kt,we.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,ne,_e,we.width,we.height,Me,we.data):L.texSubImage2D(L.TEXTURE_2D,ct,ne,_e,_t,Et,Me,kt,we);L.pixelStorei(L.UNPACK_ROW_LENGTH,he),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,on),L.pixelStorei(L.UNPACK_SKIP_PIXELS,is),L.pixelStorei(L.UNPACK_SKIP_ROWS,ln),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$s),ct===0&&z.generateMipmaps&&L.generateMipmap(Ce),j.unbindTexture()},this.initRenderTarget=function(C){at.get(C).__webglFramebuffer===void 0&&dt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?dt.setTextureCube(C,0):C.isData3DTexture?dt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?dt.setTexture2DArray(C,0):dt.setTexture2D(C,0),j.unbindTexture()},this.resetState=function(){b=0,R=0,E=null,j.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Ue=U,$r=fn,gn=Math.PI/180,se=(s,t,e)=>s<t?t:s>e?e:s,St=(s,t,e)=>s+(t-s)*e,Ve=(s,t,e)=>{let n=se((e-s)/(t-s),0,1);return n*n*(3-2*n)},ye=(s,t,e,n)=>St(s,t,1-Math.exp(-e*n)),xe=s=>{let t=new Pt(s);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`},Zr=s=>`vec3(${s.map(t=>t.toFixed(5)).join(",")})`,Lv={HEAD:0,HAIR:1,EYE:2,LID:3,BROW:4,MOUTH:5,TEETH:6,TONGUE:7,SHIRT:8,COLLAR:9,VEST:10,HAND:11,TROU:12,SHOE:13,SOLE:14,WATCH:15,LASH:16},Mf=[.178,1.272,-.008],Fv=[.064,1.615,.103];function Uv(s,t,e){let[n,i,r]=t.frame;s.onBeforeCompile=a=>{a.uniforms.uTime=s.userData.time,a.uniforms.uRim=s.userData.rim,a.uniforms.uFlash=s.userData.flash,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aC; attribute float aM; varying vec4 vC; flat varying float vM; varying vec3 vB; varying float vS;
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC = aC; vM = aM; vB = position; vS = 0.;
${e?`{ float k = float(gl_InstanceID + 1) / ${e.toFixed(1)}; vS = k; float topp = aC.g; float dens = aC.r;
  float L = mix(.0042, .0150, topp) * smoothstep(.02, .55, dens); vec3 nn = normalize(normal + vec3(0., .10, .34) * topp * k);
  transformed += nn * L * k; }`:""}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC; flat varying float vM; varying vec3 vB; varying float vS; uniform float uTime; uniform vec3 uRim; uniform float uFlash;
float h13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z); }
const vec3 HX=${Zr(n)}, HN=${Zr(i)}, HT=${Zr(r)}, SHO=${Zr(Mf)}, EYC=${Zr(Fv)};
vec2 armUV(vec3 b){ vec3 q = vec3(abs(b.x), b.yz) - SHO; float t = dot(q, HX); vec3 o = q - HX*t; return vec2(atan(dot(o,HT), -dot(o,HN)) * .062, t); }
vec3 floral(vec2 uv){ vec3 paper = ${xe("#E9EFFC")}, a = ${xe("#4469C4")}, b2 = ${xe("#7FA4EA")}, c2 = ${xe("#22346E")}, avg = ${xe("#BCCBEE")};
  vec2 g = uv / .0150; float fw = max(length(dFdx(g)), length(dFdy(g))); vec3 col = paper; float w = clamp(fw, .02, .5);
  for (int k = 0; k < 3; k++) { vec2 q = g * (k == 2 ? 1.9 : 1.) + vec2(float(k) * .5, float(k) * .37); vec2 id = floor(q), f = fract(q) - .5;
    float r1 = h12(id + float(k) * 17.), r2 = h12(id.yx + 5.3 + float(k)); f -= (vec2(r1, r2) - .5) * .42; float an = atan(f.y, f.x), r = length(f);
    float shape = k == 2 ? r - .17 : r - (.215 + .105 * cos(5. * an + r1 * 6.283)); float ink = smoothstep(w * .6, -w * .6, shape) * step(k == 2 ? .30 : .12, r2);
    vec3 ic = k == 0 ? mix(a, c2, step(.72, r1)) : k == 1 ? b2 : mix(c2, a, r1); col = mix(col, ic, ink * .95);
    if (k == 0) col = mix(col, paper, smoothstep(w * .5, -w * .5, r - .055) * ink); }
  return mix(col, avg, smoothstep(.16, .55, fw)); }
float jH = 0., jRough = .8, jMetal = 0., jSkin = 0., jEye = 0., jSheen = 0.;
vec3 pN(vec3 sp, vec3 sn, vec2 dH){ vec3 sx = dFdx(sp), sy = dFdy(sp); vec3 r1 = cross(sy, sn), r2 = cross(sn, sx); float det = dot(sx, r1) * (gl_FrontFacing ? 1. : -1.);
  vec3 g = sign(det) * (dH.x * r1 + dH.y * r2); return normalize(abs(det) * sn - g); }
`).replace("#include <color_fragment>",`{
  vec3 b = vB; vec3 c = vec3(1.); float m = vM; vec3 skin = ${xe("#F2C4B0")};
  if (m < .5 || m == 11. || m == 3.) { skin = mix(skin, ${xe("#E99487")}, vC.r * (m < .5 ? .62 : .5)); skin = mix(skin, ${xe("#CF7470")}, vC.g * .62); c = skin; jRough = .56; jSkin = 1.;
    if (m == 3.) c = mix(c, ${xe("#D99F8E")}, .35); }
  else if (m == 1.) { float dir = n3(vec3(b.x * 260., b.y * 60., b.z * 90.)); vec3 hair = mix(${xe("#46372F")}, ${xe("#7A6457")}, .25 + .75 * dir); hair = mix(hair, ${xe("#645047")}, .35);
    hair = mix(mix(hair, skin, .30), hair, vC.g); c = mix(skin, hair, smoothstep(.0, .62, vC.r)); jRough = .8; jSheen = .22;
    ${e?`float t = vS; vec3 q = b - vec3(0., .0, .014) * t * vC.g; float a1 = n3(q * vec3(330., 230., 330.)); float a2 = h13(floor(q * 420.)); float str = mix(a1, a2, .35);
      if (str < mix(.18, .80, t) || vC.r < .10 + .5 * t * (1. - a1)) discard; c = mix(hair * .74, hair * 1.22, t * .9 + a2 * .1);`:""} }
  else if (m == 2.) { vec3 e = normalize(b - vec3(sign(b.x) * EYC.x, EYC.yz)); float r = acos(clamp(e.z, -1., 1.)), an = atan(e.y, e.x); float w = fwidth(r);
    c = mix(${xe("#FBFBFA")}, ${xe("#F0CFC8")}, smoothstep(.65, 1.15, r)); float iris = smoothstep(.545 + w, .545 - w, r); float ray = .5 + .5 * sin(an * 21. + 3. * sin(an * 5.));
    vec3 ic = mix(${xe("#4E7F9E")}, ${xe("#A9CBDD")}, smoothstep(.52, .25, r) * (.45 + .55 * ray)); ic = mix(ic, ${xe("#1F3C52")}, smoothstep(.43, .54, r)); ic = mix(ic, ${xe("#8E8B6A")}, smoothstep(.32, .23, r) * .35);
    c = mix(c, ic, iris); c = mix(c, vec3(.006, .007, .012), smoothstep(.245 + w, .245 - w, r)); jRough = .08; jEye = 1.; }
  else if (m == 4.) { c = mix(${xe("#66503F")}, ${xe("#876C5A")}, n3(vec3(b.x * 420., b.y * 260., 1.))); jRough = .85; }
  else if (m == 5.) { c = ${xe("#5E1B22")}; jRough = .5; }
  else if (m == 6.) { c = ${xe("#FFFDF8")}; jRough = .22; }
  else if (m == 7.) { c = ${xe("#D86A6E")}; jRough = .38; }
  else if (m == 8. || m == 9.) { vec2 uv = m == 9. ? vec2(atan(b.x, b.z + .03) * .10, length(vec2(b.x, b.z + .03)) * .6 + b.y) : (abs(b.x) > .212 && b.y > .9) ? armUV(b) : vec2(atan(b.x, b.z + .01) * .17, b.y);
    c = floral(uv); jRough = .82; jSheen = .25; }
  else if (m == 10.) { float an = atan(b.x, b.z + .01); vec2 uv = vec2(an * .175, b.y); float cu = fract(uv.x / .0088) - .5; float st = cos(6.2832 * (uv.y / .0074 + abs(cu) * 1.15)) * .5 + cos(6.2832 * cu) * .75;
    float hem = vC.r * (1. - vC.g) * (1. - vC.b); float rib = 0.; if (vC.g > .5) { float sd = sign(b.x); rib = (b.y * .905 + abs(b.x) * .425); } else if (vC.b > .5) { vec3 q = vec3(abs(b.x) - .222, b.y - 1.262, b.z + .01); rib = atan(q.z, q.y - q.x * .45) * .075; } else rib = uv.x;
    float ribh = cos(6.2832 * rib / .0098); float k = step(.5, vC.r); float fw = max(length(dFdx(uv)), length(dFdy(uv))) / .0088; float fade = 1. - smoothstep(.28, .62, fw);
    jH = mix(st * .00042, ribh * .0011, k) * fade; vec3 navy = ${xe("#212A47")}; c = mix(navy, navy * .72, mix(.5 - .4 * st, .5 - .5 * ribh, k) * fade * .8 + .25 * (1. - fade)); jRough = .92; jSheen = 1.; }
  else if (m == 12.) { c = ${xe("#2B2F3B")}; jRough = .78; jSheen = .7; float tw = sin((b.x + b.y * 1.4) * 1900.); jH = tw * .00006 * (1. - smoothstep(.0004, .0012, length(fwidth(b)))); }
  else if (m == 13.) { c = ${xe("#F7F8FA")}; jRough = .42; }
  else if (m == 14.) { c = ${xe("#E4E9F0")}; jRough = .6; if (abs(b.y - .0245) < .0016) c *= .82; }
  else if (m == 15.) { c = ${xe("#C9D2DC")}; jRough = .26; jMetal = .92; }
  else if (m == 16.) { c = ${xe("#5B4033")}; jRough = .8; }
  diffuseColor.rgb = c; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = jRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = jMetal;").replace("#include <normal_fragment_maps>","if (jH != 0. || vM == 10.) normal = pN(-vViewPosition, normal, vec2(dFdx(jH), dFdy(jH)));").replace("#include <emissivemap_fragment>",`{ vec3 vv = normalize(vViewPosition); float fr = pow(1. - clamp(dot(normal, vv), 0., 1.), 3.2); float up = .5 + .5 * normal.y;
  totalEmissiveRadiance += uRim * fr * (.35 + .65 * up) * (1. - jEye) * mix(.35, 1., vC.a);
  totalEmissiveRadiance += diffuseColor.rgb * vec3(.20, .055, .035) * jSkin * (.35 + .65 * fr);
  totalEmissiveRadiance += diffuseColor.rgb * jSheen * fr * .55;
  if (jEye > .5) { float g = dot(normal, normalize(vec3(-.42, .50, .76))); totalEmissiveRadiance += vec3(1.) * smoothstep(.972, .980, g) + vec3(.35) * smoothstep(.986, .992, dot(normal, normalize(vec3(.38, -.30, .87)))); }
  totalEmissiveRadiance += vec3(uFlash); }`).replace("#include <aomap_fragment>","{ float ao = mix(.30, 1., vC.a); reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao; reflectedLight.directDiffuse *= mix(.72, 1., ao); }")},s.customProgramCacheKey=()=>"jakke"+e}var Zc=[0,.12,.25,.36,.48,.6,.74,.86,.94],rl={thigh:[34,16,-8,-27,-10,26,60,56,43],knee:[14,40,32,13,66,112,100,46,16],foot:[6,14,14,-30,-24,-8,4,8,9],toe:[0,0,14,26,4,0,0,0,0]};function al(s,t){t-=Math.floor(t);let e=Zc.length,n=e-1;for(let m=0;m<e;m++)if(t<Zc[m]){n=m-1;break}n<0&&(n=e-1);let i=m=>Zc[(m%e+e)%e]+Math.floor(m/e),r=m=>s[(m%e+e)%e],a=i(n-1),o=i(n),l=i(n+1),c=i(n+2),u=(t-o)/(l-o),h=l-o,f=(r(n+1)-r(n-1))/(l-a)*h,p=(r(n+2)-r(n))/(c-o)*h,v=u*u,_=v*u;return(2*_-3*v+1)*r(n)+(_-2*v+u)*f+(-2*_+3*v)*r(n+1)+(_-v)*p}var ol={relax:[8,14,16,24,22,30,26,34,30,38],fist:[34,42,72,84,76,88,78,90,78,90],point:[40,48,-3,3,80,94,84,96,84,96],open:[-16,-6,-5,5,-3,5,-1,6,2,8],run:[24,34,54,66,58,70,60,72,62,74],grip:[30,40,58,70,60,74,60,74,60,74],thumb:[-26,-10,80,94,84,96,86,96,86,96]},ul=class{constructor(t,{shells:e=12,shadow:n=!0}={}){this.root=new ie,this.body=new ie,this.root.add(this.body),this.d=t;let i=t.v,{P:r,N:a,I:o,C:l,SI:c,SW:u}=t,h=new Float32Array(i),f={};for(let[E,g,M]of t.parts){f[E]=[g*3,M*3];for(let A=g*3;A<(g+M)*3;A++)h[o[A]]=Lv[E]}let p=E=>(E.setAttribute("position",new oe(r,3)),E.setAttribute("normal",new oe(a,3)),E.setAttribute("aC",new oe(l,4,!0)),E.setAttribute("aM",new oe(h,1)),E.setAttribute("skinIndex",new oe(c,4)),E.setAttribute("skinWeight",new oe(u,4,!0)),E),v=p(new Ae);v.setIndex(new oe(o,1)),this.b={};let _=[];t.bones.forEach(([E,g,M,A,D])=>{let P=new Ts;P.name=E;let F=g<0?[0,0,0]:t.bones[g].slice(2);P.position.set(M-F[0],A-F[1],D-F[2]),P.userData.p0=P.position.clone(),g>=0&&_[g].add(P),_.push(P),this.b[E]=P}),this.body.add(_[0]),this.bones=_;let m=new _r(_);this.skeleton=m;let d={time:{value:0},rim:{value:new Pt(.1,.22,.42)},flash:{value:0}};this.u=d;let S=E=>{let g=new De({roughness:.8,envMapIntensity:.55});return Object.assign(g.userData,d),Uv(g,t,E),g};this.mat=S(0);let y=new ws(v,this.mat);if(y.frustumCulled=!1,y.castShadow=n,y.receiveShadow=n,this.body.add(y),this.body.updateMatrixWorld(!0),y.bind(m),this.mesh=y,e){let E=p(new Xi);E.instanceCount=e,E.setIndex(new oe(o.slice(f.HAIR[0],f.HAIR[0]+f.HAIR[1]),1));let g=new ws(E,S(e));g.frustumCulled=!1,g.receiveShadow=n,this.body.add(g),g.bind(m,y.bindMatrix),this.hair=g}let x=t.frame.map(E=>new Ue(...E));this.HX=x[0],this.HN=x[1],this.HT=x[2],this.SH=new Ue(...Mf),this.basis0={L:new Bt().makeBasis(x[0],x[1],x[2]).invert(),R:null};let T=E=>new Ue(-E.x,E.y,E.z);this.mx=T,this.basis0.R=new Bt().makeBasis(T(x[0]),T(x[1]),T(x[2])).invert();let b=E=>new Ue(...t.bones.find(g=>g[0]===E).slice(2));this.L1=b("upL").distanceTo(b("foreL")),this.L2=b("foreL").distanceTo(b("handL")),this.fing={L:[],R:[]};let R=["th","ix","md","rg","pk"];for(let E of["L","R"])t.finger.forEach((g,M)=>{for(let A=0;A<2;A++){let P=new Ue(...g[A+1]).sub(new Ue(...g[A])).normalize().clone().cross(this.HN).normalize();E==="R"&&(P=new Ue(P.x,-P.y,-P.z)),this.fing[E].push([this.b[R[M]+(A+1)+E],P])}});this.phase=0,this.t=0,this.run=0,this.speed=0,this.lean=0,this.turn=0,this.brake=0,this.air=0,this.crouch=0,this.blinkT=1.5,this.blink=0,this.smileJaw=0,this.browUp=0,this.hand={L:ol.relax.slice(),R:ol.relax.slice()},this.handGoal={L:"relax",R:"relax"},this.arm={L:{w:0,goal:0,p:new Ue,pole:new Ue(.25,-.8,-.55),k:9},R:{w:0,goal:0,p:new Ue,pole:new Ue(-.25,-.8,-.55),k:9}},this.look={p:new Ue(0,1.5,5),w:1,yaw:0,pitch:0,ey:0,ep:0},this.wave=0,this.waveGoal=0,this.cheer=0,this.cheerGoal=0,this.sac=new Ue,this.sacT=0,this.twist=0,this.pose={ride:0,rideGoal:0},this.lift=0}e(t,e,n,i,r=1){let a=Bv.setFromEuler(Xs.set(e*gn,n*gn,i*gn,"YXZ")),o=this.b[t].quaternion;r>=1?o.copy(a):o.slerp(a,r)}aim(t,e,n=1,i="point"){let r=this.arm[t];r.p.copy(e),r.goal=n,n>0?this.handGoal[t]=i:this.handGoal[t]="relax"}relaxArms(){for(let t of["L","R"])this.arm[t].goal=0,this.handGoal[t]="relax"}update(t,e){t=Math.min(t,.05),this.t+=t;let n=this.b,i=this.t;this.u.time.value=i;let r=Math.abs(this.speed),a=Ve(.15,2.2,r);this.run=ye(this.run,a,a>this.run?12:9,t);let o=this.run,l=se(1.35+r*.2,1.35,3.6);this.phase+=t*l*(this.speed<-.01?-1:1)*(o>.02?1:0);let c=this.phase;this.wave=ye(this.wave,this.waveGoal,8,t),this.cheer=ye(this.cheer,this.cheerGoal,9,t),this.pose.ride=ye(this.pose.ride,this.pose.rideGoal,6,t);let u=this.pose.ride,h=Math.sin(i*1.9),f=Math.sin(i*.8),p=1-o,v=St(.72,1.12,Ve(2,11,r)),_=this.air,m=this.brake,d=this.crouch;for(let E of["L","R"]){let g=E==="L"?1:-1,M=c+(E==="L"?0:.5),A=al(rl.thigh,M)*v*o,D=Math.max(4,al(rl.knee,M)*St(.8,1.05,v))*o,P=al(rl.foot,M)*o,F=al(rl.toe,M)*o,N=0;if(A+=p*(E==="L"?5+f*1.5:-3+f*1.2),D+=p*(E==="L"?9-f*2:4+f*1.5),P+=p*(E==="L"?3:6)*.8,N+=p*5,m>.001&&(A=St(A,E==="L"?52:10,m),D=St(D,E==="L"?18:62,m),P=St(P,E==="L"?16:34,m),N=St(N,9,m)),d>.001&&(A=St(A,62,d),D=St(D,104,d),P=St(P,42,d),N=St(N,10,d)),_>.001&&(A=St(A,E==="L"?62:-18,_),D=St(D,E==="L"?82:58,_),P=St(P,-24,_),N=St(N,10,_)),u>.001){let B=Math.sin(i*9+(E==="L"?0:Math.PI));A=St(A,16+B*20,u),D=St(D,34+Math.max(0,B)*34,u),P=St(P,14,u),N=St(N,13,u)}this.e("thigh"+E,-A,g*3*p,g*N),this.e("shin"+E,D,0,0),this.e("foot"+E,-P,0,-g*N*.8),this.e("toe"+E,-F,0,0)}let S=Math.sin(c*2*Math.PI+.9),y=Math.sin(c*2*Math.PI+.3)*4.5*o,x=St(this.lean,-17,m)+o*St(5,15,Ve(1.5,10,r))+d*26-_*5;this.e("hips",x*.35,-S*9*o+f*2*p,y+f*1.6*p),this.e("spine",x*.35+h*.5*p,S*8*o,-y*.6-f*1.8*p),this.e("chest",x*.3-h*.9*p-this.cheer*8,S*12*o+this.twist,-y*.35+f*.5*p);for(let E of["L","R"]){let g=E==="L"?1:-1,M=Math.sin((c+(E==="L"?.5:0))*2*Math.PI+1.25),A=o*(1-m*.8),D=St(4+h*.8,M*46*v-8,A),P=St(36-h*.7,34,A),F=St(16,92+M*13,A),N=St(4,16,A);if(D=St(D,20,m*.8),P=St(P,-6,m*.8),F=St(F,40,m*.8),_>.001&&(D=St(D,E==="L"?-30:48,_),P=St(P,-26,_),F=St(F,46,_)),d>.001&&(D=St(D,-34,d),P=St(P,26,d),F=St(F,30,d)),u>.001){let W=Math.sin(i*4.6+g);D=St(D,6+W*7,u),P=St(P,-34+W*9*g,u),F=St(F,24,u),N=St(N,0,u)}li.setFromEuler(Xs.set(-D*gn,g*N*gn*.4,-g*P*gn,"YXZ"));let B=Le.copy(this.HN);if(g<0&&B.set(B.x,-B.y,-B.z),Ws.setFromAxisAngle(B,F*gn*1),this.b["clav"+E].quaternion.identity(),g<0&&Ws.setFromAxisAngle(Le.set(this.HN.x,-this.HN.y,-this.HN.z),F*gn),this.cheer>.002){let W=this.cheer,H=Math.sin(i*11+(g>0?0:.6))*7;ll.setFromEuler(Xs.set(-14*gn,0,g*(112+H)*gn,"YXZ")),li.slerp(ll,W),_f.setFromAxisAngle(B,34*gn),Ws.slerp(_f,W),this.e("clav"+E,0,0,g*16*W)}n["up"+E].quaternion.copy(li),n["fore"+E].quaternion.copy(Ws),n["hand"+E].quaternion.identity()}this.e("neck",-x*.32+this.cheer*-6,-S*5*o,y*.4),this.e("head",-x*.34,-S*4*o,y*.25+f*1.1*p),this.body.position.y=0,this.root.updateWorldMatrix(!0,!1),this.body.updateMatrixWorld(!0);let T=kv.copy(this.root.matrixWorld).invert(),b=9;for(let E of["L","R"])for(let[g,M]of Nv)Le.set(M[0]*(E==="L"?1:-1),M[1],M[2]).applyMatrix4(n[g+E].matrixWorld).applyMatrix4(T),b=Math.min(b,Le.y);let R=Math.max(0,Math.sin((c*2-.32)*2*Math.PI))*.085*o*v*(1-m);this.body.position.y=-b+R+this.lift,this.body.updateMatrixWorld(!0);for(let E of["L","R"]){let g=this.arm[E];g.w=ye(g.w,g.goal,g.goal>g.w?g.k:10,t),g.w>.003&&this.reach(E,g)}if(this.wave>.003){let E=Math.sin(i*9);$c.p.set(-.4+E*.075,.545-Math.abs(E)*.012,.16).applyMatrix4(n.chest.matrixWorld),$c.w=this.wave,this.reach("R",$c)}this.gaze(t,r),this.fingers(t,o),this.face(t),this.body.updateMatrixWorld(!0)}reach(t,e){let n=t==="L"?1:-1,i=this.b["clav"+t],r=this.b["up"+t],a=this.b["fore"+t],o=this.b["hand"+t];Ei.copy(this.b.chest.matrixWorld).invert(),Le.copy(e.p).applyMatrix4(Ei);let l=cl.copy(i.userData.p0).add(r.userData.p0);hl.copy(Le).sub(l).normalize(),this.e("clav"+t,0,n*hl.z*-8,n*se(hl.y*20+4,-6,22),e.w),i.updateMatrixWorld(!0),Ei.copy(i.matrixWorld).invert();let c=Le.copy(e.p).applyMatrix4(Ei).sub(r.userData.p0),u=c.length();c.divideScalar(u),u=se(u,.16,(this.L1+this.L2)*.992);let h=cl.set(e.pole.x,e.pole.y,e.pole.z);h.addScaledVector(c,-h.dot(c)).normalize();let f=se((this.L1*this.L1+u*u-this.L2*this.L2)/(2*this.L1*u),-1,1),p=Math.sqrt(1-f*f),v=hl.copy(c).multiplyScalar(f).addScaledVector(h,p).normalize(),_=Ov.copy(c).multiplyScalar(u).addScaledVector(v,-this.L1).normalize(),m=Math.acos(se(v.dot(_),-1,1)),d=zv.copy(h).negate().addScaledVector(v,h.dot(v)).normalize(),S=zn.copy(v).cross(d);n<0&&S.negate(),yf.makeBasis(v,S,d).multiply(this.basis0[t]),li.setFromRotationMatrix(yf),r.quaternion.slerp(li,e.w),zn.copy(this.HN),n<0&&zn.set(zn.x,-zn.y,-zn.z),Ws.setFromAxisAngle(zn,m),a.quaternion.slerp(Ws,e.w),zn.copy(this.HX),n<0&&(zn.x*=-1),ll.setFromAxisAngle(zn,n*(e.twist??-34)*gn*-1),o.quaternion.slerp(ll,e.w),i.updateMatrixWorld(!0)}gaze(t,e){let n=this.look,i=this.b.neck,r=this.b.head;i.updateWorldMatrix(!1,!0),Ei.copy(this.b.chest.matrixWorld).invert(),Le.copy(n.p).applyMatrix4(Ei),cl.set(0,.49,.02),Le.sub(cl);let a=Math.atan2(Le.x,Math.max(Le.z,-.2+.001)),o=Math.atan2(Le.y,Math.hypot(Le.x,Le.z));Le.z<0&&(a=se(a,-1.2,1.2)),a=se(a,-1.15,1.15)*n.w,o=se(o,-.62,.75)*n.w,n.yaw=ye(n.yaw,a,7,t),n.pitch=ye(n.pitch,o,7,t);let l=n.w;li.setFromEuler(Xs.set(-n.pitch*.32,n.yaw*.36,0,"YXZ")),i.quaternion.slerp(li,l*.85),li.setFromEuler(Xs.set(-n.pitch*.46,n.yaw*.46,-n.yaw*.06,"YXZ")),r.quaternion.slerp(li,l*.9),i.updateMatrixWorld(!0),this.sacT-=t,this.sacT<0&&(this.sacT=.5+Math.random()*1.8,this.sac.set((Math.random()-.5)*.1,(Math.random()-.5)*.05,0)),Ei.copy(r.matrixWorld).invert(),Le.copy(n.p).applyMatrix4(Ei),Le.y-=.19;let c=se(Math.atan2(Le.x,Math.max(Le.z,.25))+this.sac.x,-.44,.44)*l,u=se(Math.atan2(Le.y,Math.hypot(Le.x,Le.z))+this.sac.y,-.3,.26)*l;n.ey=ye(n.ey,c,22,t),n.ep=ye(n.ep,u,22,t);for(let h of["L","R"])this.b["eye"+h].quaternion.setFromEuler(Xs.set(-n.ep,n.ey,0,"YXZ"))}fingers(t,e){for(let n of["L","R"]){let i=this.hand[n],r=ol[this.cheer>.4?"fist":n==="R"&&this.wave>.3?"open":this.arm[n].goal>.2?this.handGoal[n]:this.air>.4?"open":e>.35?"run":this.handGoal[n]==="point"?"relax":this.handGoal[n]]||ol.relax;for(let a=0;a<10;a++){i[a]=ye(i[a],r[a],13,t);let[o,l]=this.fing[n][a];o.quaternion.setFromAxisAngle(l,i[a]*gn)}}}face(t){this.blinkT-=t,this.blinkT<0&&(this.blinkT=Math.random()<.18?.22:1.8+Math.random()*3.4,this.blink=1),this.blink=Math.max(0,this.blink-t*7.5);let e=Math.sin(se(this.blink,0,1)*Math.PI),n=se(this.cheer*.22+this.pose.ride*.1,0,.4);for(let i of["L","R"]){this.e("lid"+i,74*Math.max(e,n),0,0);let r=this.b["brow"+i];r.position.copy(r.userData.p0),r.position.y+=.0095*this.browUp-.004*e}this.e("jaw",this.smileJaw*9+Math.sin(this.t*1.9)*.4+this.cheer*9,0,0)}tip(t,e){return e.set(0,0,0).applyMatrix4(this.b["ix2"+t].matrixWorld)}},$c={w:0,p:new Ue,pole:new Ue(-.75,-.62,-.05),twist:62},Nv=[["foot",[0,-.09,-.075]],["foot",[.02,-.088,.06]],["toe",[0,-.032,.045]],["toe",[0,-.03,0]]],Bv=new $r,li=new $r,Ws=new $r,ll=new $r,_f=new $r,Xs=new tn,Le=new Ue,cl=new Ue,hl=new Ue,Ov=new Ue,zv=new Ue,zn=new Ue,kv=new Bt,Ei=new Bt,yf=new Bt;var bn=Uint8Array,qs=Uint16Array,Vv=Int32Array,Sf=new bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),bf=new bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Hv=new bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),wf=function(s,t){for(var e=new qs(31),n=0;n<31;++n)e[n]=t+=1<<s[n-1];for(var i=new Vv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)i[r]=r-e[n]<<5|n;return{b:e,r:i}},Tf=wf(Sf,2),Af=Tf.b,Gv=Tf.r;Af[28]=258,Gv[258]=28;var Ef=wf(bf,0),Wv=Ef.b,_1=Ef.r,Kc=new qs(32768);for(de=0;de<32768;++de)ci=(de&43690)>>1|(de&21845)<<1,ci=(ci&52428)>>2|(ci&13107)<<2,ci=(ci&61680)>>4|(ci&3855)<<4,Kc[de]=((ci&65280)>>8|(ci&255)<<8)>>1;var ci,de,Jr=(function(s,t,e){for(var n=s.length,i=0,r=new qs(t);i<n;++i)s[i]&&++r[s[i]-1];var a=new qs(t);for(i=1;i<t;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(e){o=new qs(1<<t);var l=15-t;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],u=t-s[i],h=a[s[i]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)o[Kc[h]>>l]=c}else for(o=new qs(n),i=0;i<n;++i)s[i]&&(o[i]=Kc[a[s[i]-1]++]>>15-s[i]);return o}),jr=new bn(288);for(de=0;de<144;++de)jr[de]=8;var de;for(de=144;de<256;++de)jr[de]=9;var de;for(de=256;de<280;++de)jr[de]=7;var de;for(de=280;de<288;++de)jr[de]=8;var de,Cf=new bn(32);for(de=0;de<32;++de)Cf[de]=5;var de;var Xv=Jr(jr,9,1);var qv=Jr(Cf,5,1),Jc=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Dn=function(s,t,e){var n=t/8|0;return(s[n]|s[n+1]<<8)>>(t&7)&e},jc=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},Yv=function(s){return(s+7)/8|0},Zv=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new bn(s.subarray(t,e))};var $v=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],hi=function(s,t,e){var n=new Error(t||$v[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,hi),!e)throw n;return n},Jv=function(s,t,e,n){var i=s.length,r=n?n.length:0,a=i*8,o=!e,l=t.i,c=o||l!=2,u=t.f||0,h=t.p||0,f=t.b||0,p=t.l,v=t.d,_=t.m,m=t.n;if(!i||u&&!p)return o?new bn(0):e.subarray(0,t.b||0);o&&(e=new bn(i*3));var d=function(te){var ge=e.length;if(te>ge){var L=new bn(Math.max(ge*2,te));L.set(e),e=L}};do{if(!p){u=Dn(s,h,1);var S=Dn(s,h+1,3);if(h+=3,S)if(S==1)p=Xv,v=qv,_=9,m=5;else if(S==2){var b=Dn(s,h,31)+257,R=Dn(s,h+10,15)+4,E=b+Dn(s,h+5,31)+1;h+=14;for(var g=new bn(E),M=new bn(19),A=0;A<R;++A)M[Hv[A]]=Dn(s,h+A*3,7);h+=R*3;for(var D=Jc(M),P=(1<<D)-1,F=Jr(M,D,1),A=0;A<E;){var N=F[Dn(s,h,P)];h+=N&15;var y=N>>4;if(y<16)g[A++]=y;else{var B=0,W=0;for(y==16?(W=3+Dn(s,h,3),h+=2,B=g[A-1]):y==17?(W=3+Dn(s,h,7),h+=3):y==18&&(W=11+Dn(s,h,127),h+=7);W--;)g[A++]=B}}var H=g.subarray(0,b),J=g.subarray(b);_=Jc(H),m=Jc(J),p=Jr(H,_,1),v=Jr(J,m,1)}else hi(1);else{var y=Yv(h)+4,x=s[y-4]|s[y-3]<<8,T=y+x;if(T>i){l&&hi(0);break}c&&d(f+x),e.set(s.subarray(y,Math.min(T,y+e.length-f)),f),t.b=f+=x,t.p=h=T*8,t.f=u;continue}if(h>a){l&&hi(0);break}}c&&d(f+131072);for(var rt=(1<<_)-1,mt=(1<<m)-1,Nt=h;;Nt=h){var B=p[jc(s,h)&rt],zt=B>>4;if(h+=B&15,h>a){l&&hi(0);break}if(B||hi(2),zt<256)e[f++]=zt;else if(zt==256){Nt=h,p=null;break}else{var Qt=zt-254;if(zt>264){var A=zt-257,$t=Sf[A];Qt=Dn(s,h,(1<<$t)-1)+Af[A],h+=$t}var $=v[jc(s,h)&mt],nt=$>>4;$||hi(3),h+=$&15;var J=Wv[nt];if(nt>3){var $t=bf[nt];J+=jc(s,h)&(1<<$t)-1,h+=$t}if(h>a){l&&hi(0);break}c&&d(f+131072);var Mt=f+Qt;if(f<J){var At=r-J,Tt=Math.min(J,Mt);for(At+f<0&&hi(3);f<Tt;++f)e[f]=n[At+f]}for(;f<Mt;++f)e[f]=e[f-J]}}t.l=p,t.p=Nt,t.b=f,t.f=u,p&&(u=1,t.m=_,t.d=v,t.n=m)}while(!u&&(c||f<e.length));return f!=e.length&&o?Zv(e,0,f):e.subarray(0,f)};var jv=new bn(0);function Rf(s,t){return Jv(s,{i:2},t&&t.out,t&&t.dictionary)}var Kv=typeof TextDecoder<"u"&&new TextDecoder,Qv=0;try{Kv.decode(jv,{stream:!0}),Qv=1}catch{}var Qc=new URL("../",import.meta.url).href,Ys=s=>{let t=atob(s),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};async function If(s,t){let e=await fetch(new URL(s,Qc));if(!e.ok)throw new Error(s+" "+e.status);if(!e.body||!t)return e.json();let n=e.body.getReader(),i=[],r=0;for(;;){let{done:l,value:c}=await n.read();if(l)break;i.push(c),r+=c.length,t(r)}let a=new Uint8Array(r),o=0;for(let l of i)a.set(l,o),o+=l.length;return JSON.parse(new TextDecoder().decode(a))}function Pf(s){let t=s.v,e=s.t*3,n=Rf(Ys(s.z),{out:new Uint8Array(s.raw)}),i=e*2,r=i+t*3,a=r+t*3,o=a+t*2,l=o+t*4,c=l+t*4,u=new Uint16Array(e),h=new Int32Array(t*3),f=new Uint8Array(t*2),p=new Float32Array(t*3),v=new Float32Array(t*3),_=new Uint8Array(t*4),m=new Uint8Array(t*4),d=new Uint8Array(t*4),S=(1<<s.bits)-1,y=0;for(let x=0;x<e;x+=3){let T=-1,b=-1;for(let R=0;R<3;R++){let E=n[x+R]|n[e+x+R]<<8,g;if(E)g=y-E;else{g=y++;let M=b>=0,A=M?b:T>=0?T:g-1;for(let P=0;P<3;P++){let F=n[i+P*t+g]|n[r+P*t+g]<<8,N=M?h[T*3+P]+h[b*3+P]>>1:A>=0?h[A*3+P]:0;h[g*3+P]=N+(F>>>1^-(F&1))}for(let P=0;P<2;P++){let F=M?f[T*2+P]+f[b*2+P]>>1:A>=0?f[A*2+P]:0;f[g*2+P]=F+n[a+P*t+g]}for(let P=0;P<4;P++){let F=M?_[T*4+P]+_[b*4+P]>>1:A>=0?_[A*4+P]:0;_[g*4+P]=F+n[o+P*t+g],m[g*4+P]=(A>=0?m[A*4+P]:0)+n[l+P*t+g]}let D=0;for(let P=1;P<4;P++){let F=d[g*4+P]=(A>=0?d[A*4+P]:0)+n[c+(P-1)*t+g];D+=d[g*4+P]}d[g*4]=255-D}u[x+R]=g,T<0?T=g:b<0&&(b=g)}}for(let x=0;x<t;x++){for(let g=0;g<3;g++)p[x*3+g]=s.box[g]+h[x*3+g]/S*s.box[3+g];let T=f[x*2]/127.5-1,b=f[x*2+1]/127.5-1,R=1-Math.abs(T)-Math.abs(b);if(R<0){let g=T;T=(1-Math.abs(b))*(g>=0?1:-1),b=(1-Math.abs(g))*(b>=0?1:-1)}let E=1/Math.hypot(T,b,R);v[x*3]=T*E,v[x*3+1]=b*E,v[x*3+2]=R*E}return Object.assign(s,{P:p,N:v,C:_,I:u,SI:m,SW:d,z:null})}var Lt={navy:"#0F1A33",blue:"#007AC9",clear:"#00ADEF",light:"#94CAED",pale:"#C7DFF4",white:"#FFFFFF",amber:"#FFB81C",orange:"#FF8A1F",red:"#C8412B",night:"#0A1226"},b1=new Bt,tx=new fn,ex=new tn,nx=new U,Df=new U,G=(s=0,t=0,e=0,n=0,i=0,r=0,a=1)=>new Bt().compose(nx.set(s,t,e),tx.setFromEuler(ex.set(n,i,r)),typeof a=="number"?Df.set(a,a,a):Df.set(...a));function Q(s,t,e){let n=s.index?s.toNonIndexed():s.clone();e&&n.applyMatrix4(e);let i=n.attributes.position.count,r=new Float32Array(i*3),a=new Pt(t);for(let o=0;o<i;o++)r[o*3]=a.r,r[o*3+1]=a.g,r[o*3+2]=a.b;return n.setAttribute("color",new oe(r,3)),e&&e.determinant()<0&&ix(n),n}function ix(s){for(let t of Object.keys(s.attributes)){let e=s.attributes[t],n=e.itemSize,i=e.array;for(let r=0;r<e.count;r+=3)for(let a=0;a<n;a++){let o=i[(r+1)*n+a];i[(r+1)*n+a]=i[(r+2)*n+a],i[(r+2)*n+a]=o}}}function ue(s,t=["position","normal","color"]){let e=new Ae,n=0;for(let i of s)n+=i.attributes.position.count;for(let i of t){let r=s[0].attributes[i].itemSize,a=new Float32Array(n*r),o=0;for(let l of s)a.set(l.attributes[i].array,o),o+=l.attributes[i].array.length;e.setAttribute(i,new oe(a,r))}return e}function pe(s,t,e,n=.05,i=3){let r=i*2+1,a=new ni(1,1,1,r,r,r),o=a.attributes.position,l=a.attributes.normal,c=[s/2-n,t/2-n,e/2-n],u=new U;for(let h=0;h<o.count;h++){let f=[o.getX(h),o.getY(h),o.getZ(h)].map(_=>Math.round((_+.5)*r)),p=f.map(_=>_<=i?(_-i)/i:(_-i-1)/i),v=f.map(_=>_<=i?-1:1);u.set(...p.map(_=>Math.tan(_*Math.PI/4))),u.lengthSq()<1e-9&&u.set(l.getX(h),l.getY(h),l.getZ(h)),u.normalize(),o.setXYZ(h,v[0]*c[0]+u.x*n,v[1]*c[1]+u.y*n,v[2]*c[2]+u.z*n),l.setXYZ(h,u.x,u.y,u.z)}return a}var Xt=(s,t,e,n=24,i=!1)=>new Tr(s,t,e,n,1,i),Ft=(s,t,e)=>new ni(s,t,e),ts=(s,t=20,e=14)=>new ii(s,t,e);function Qr(s,t,e){let n=new Ae,i=s/2,r=e/2,a=[[-i,0,r],[i,0,r],[i,t,0],[-i,t,0],[-i,0,-r],[i,0,-r]],o=[[0,1,2],[0,2,3],[5,4,3],[5,3,2],[1,5,2],[4,0,3],[0,4,5],[0,5,1]],l=[];return o.forEach(c=>c.forEach(u=>l.push(...a[u]))),n.setAttribute("position",new ae(l,3)),n.computeVertexNormals(),n}var Kr=null,Lf=s=>{Kr=s};function sx(s){let t=Kr[s]||Kr[" "],e=new zr;for(let n of t.c)n[0]==="M"?e.moveTo(n[1],n[2]):n[0]==="L"?e.lineTo(n[1],n[2]):n[0]==="Q"?e.quadraticCurveTo(n[1],n[2],n[3],n[4]):n[0]==="C"&&e.bezierCurveTo(...n.slice(1));return e.subPaths.forEach(n=>n.closePath&&n.autoClose),e.toShapes(!1)}var Zs=s=>(Kr[s]||Kr[" "]).w;function th(s,t=1,e=.3,n=.02,i=6){let r=new Vi(sx(s),{depth:e/t,bevelEnabled:n>0,bevelThickness:n,bevelSize:n*.7,bevelSegments:2,curveSegments:i});return r.translate(-Zs(s)/2,0,-e/t/2),r.scale(t,t,t),r}function eh(s,t,e,n,i=.02,r=0){let a=0,o=[];for(let c of s){let u=Zs(c)*t;c!==" "&&o.push(Q(th(c,t,e,i),n,G(a+u/2,0,0))),a+=u+r}let l=ue(o);return l.translate(-(a-r)/2,0,0),l.userData={w:a},l}function ui(s,t,e,{mip:n=!0}={}){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d");e(r,s,t);let a=new Mr(i);return a.colorSpace=We,a.anisotropy=8,a.generateMipmaps=n,n||(a.minFilter=un),a.userData={redraw:o=>{r.clearRect(0,0,s,t),o(r,s,t),a.needsUpdate=!0}},a}var Ci=(s,t=800)=>`${t} condensed ${s}px "Open Sans", "Arial Narrow", sans-serif`,nh=s=>`400 ${s}px "Abril Fatface", Georgia, serif`,Ff=s=>new Promise((t,e)=>{let n=new Image;n.onload=()=>(n.decode?n.decode().catch(()=>{}):Promise.resolve()).then(()=>t(n)),n.onerror=e,n.src=s}),Ge=(s={})=>new De({vertexColors:!0,roughness:.72,envMapIntensity:.5,...s}),Zt=(s,t,e=!0,n=!0)=>{let i=new ce(s,t);return i.castShadow=e,i.receiveShadow=n,i},kn=s=>()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var rx=["#007AC9","#FFFFFF","#FFB81C","#94CAED","#0F1A33","#00ADEF","#FF8A1F","#C7DFF4","#C8412B","#2E6FB5"],ax=["#22305A","#3A4767","#1B2137","#6C7A99","#2C3E6B","#8A6B52"],ox=["#F2C4B0","#E3A988","#C98A64","#9A6240","#6E4630","#F0CDB8","#B87850"],lx=["#2A1D18","#5A3B28","#A5784C","#D9B777","#1A1A20","#8C4A2B","#C9CED8"],cx=["#FFB81C","#C8412B","#007AC9","#FFFFFF"],fl=class{constructor(t,e,n=7){this.group=new ie,this.n=e;let i=kn(n);this.u={uRun:{value:1},uPh:{value:0},uCheer:{value:0},uT:{value:0}};let r=new De({roughness:.78,envMapIntensity:.5});r.onBeforeCompile=o=>{Object.assign(o.uniforms,this.u),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aPL; attribute vec3 iTop, iBot, iSkin, iHair; attribute vec2 iPh; varying vec3 vCol; uniform float uRun, uPh, uCheer, uT;
vec3 rX(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(p.x, c*p.y - s*p.z, s*p.y + c*p.z); } vec3 rZ(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c*p.x - s*p.y, s*p.x + c*p.y, p.z); }
void limb(inout vec3 p, inout vec3 n){ float L = aPL.y, ph = (uPh * iPh.y + iPh.x) * 6.2832, sw = sin(ph), hop = uCheer * (.5 + .5 * sin(uT * 8. + iPh.x * 40.));
  if (L > .5 && L < 2.5) { float g = L < 1.5 ? 1. : -1.; vec3 sh = vec3(g*.165, 1.115, 0.), el = vec3(g*.225, .9, -.01); float b = smoothstep(.94, .86, p.y); float hh = fract(iPh.x * 7.3 + g * .31), up = step(.20, hh) * smoothstep(hh * .75, hh * .75 + .22, uCheer);
    float e = -(1.45 * uRun * (1. - up) + .12) * b; p = rX(p - el, e) + el; n = rX(n, e); float a = g * sw * .85 * uRun * (1. - up) - up * .22; p = rX(p - sh, a); n = rX(n, a); float z = g * up * (2.52 + .16 * sin(uT * 9. + iPh.x * 30. + g)); p = rZ(p, z) + sh; n = rZ(n, z); }
  else if (L > 2.5 && L < 4.5) { float g = L < 3.5 ? 1. : -1.; vec3 h = vec3(g*.085, .72, 0.), k = vec3(g*.09, .40, .01); float b = smoothstep(.44, .36, p.y); float kn = (.25 + 1.25 * max(0., sin(ph * 1. + (g > 0. ? 0. : 3.1416) - 1.1))) * uRun * b; p = rX(p - k, kn) + k; n = rX(n, kn);
    float a = -g * sw * .80 * uRun - .12 * uRun; p = rX(p - h, a) + h; n = rX(n, a); }
  float ln = .13 * uRun; p = rX(p, ln); n = rX(n, ln); p.y += abs(cos(ph)) * .075 * uRun + hop * .16; }`).replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(normal); vec3 lp = position; limb(lp, objectNormal);").replace("#include <begin_vertex>",`vec3 transformed = lp;
  float P0 = aPL.x; vCol = P0 < .5 ? iSkin : P0 < 1.5 ? iHair : P0 < 2.5 ? iTop : P0 < 3.5 ? iBot : P0 < 4.5 ? vec3(.86, .88, .92) : vec3(.05, .035, .04);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCol;`).replace("#include <color_fragment>","diffuseColor.rgb = vCol;").replace("#include <emissivemap_fragment>","{ float fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.); totalEmissiveRadiance += diffuseColor.rgb * fr * .45; }")},this.mat=r,this.items=[],this.sets=t.map((o,l)=>{let c=Math.ceil((e-l)/t.length),u=new Xi,h=new Uint16Array(Ys(o.p).buffer),f=new Int8Array(Ys(o.n).buffer),p=new Float32Array(o.v*3),v=new Float32Array(o.v*3);for(let y=0;y<o.v*3;y++)p[y]=o.box[y%3]+h[y]/65535*o.box[3+y%3],v[y]=f[y]/127;u.setAttribute("position",new oe(p,3)),u.setAttribute("normal",new oe(v,3)),u.setAttribute("aPL",new oe(new Float32Array(Ys(o.a)),2)),u.setIndex(new oe(new Uint16Array(Ys(o.i).buffer),1));let _={iTop:rx,iBot:ax,iSkin:ox,iHair:l===2?cx:lx},m=new Pt;for(let[y,x]of Object.entries(_)){let T=new Float32Array(c*3);for(let b=0;b<c;b++)m.set(x[Math.floor(i()*x.length)]),T.set([m.r,m.g,m.b],b*3);u.setAttribute(y,new Si(T,3))}let d=new Float32Array(c*2);for(let y=0;y<c;y++)d[y*2]=i(),d[y*2+1]=1;u.setAttribute("iPh",new Si(d,2));let S=new In(u,r,c);S.instanceMatrix.setUsage(Tc),S.frustumCulled=!1,S.castShadow=!0,S.receiveShadow=!0,S.customDepthMaterial=null,this.group.add(S);for(let y=0;y<c;y++)this.items.push({m:S,i:y,s:.86+i()*.24,x:0,y:-50,z:0,r:0,a:0,k:i()});return S});let a=new Ps({depthPacking:Qo});a.onBeforeCompile=o=>{Object.assign(o.uniforms,this.u);let l=/attribute vec2 aPL[\s\S]*?hop \* \.16; }/,c="",u={vertexShader:"#include <common>",fragmentShader:"",uniforms:{}};r.onBeforeCompile(u),c=(u.vertexShader.match(l)||[""])[0].replace("varying vec3 vCol; ",""),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+c).replace("#include <begin_vertex>","vec3 lp = position, ln0 = normal; limb(lp, ln0); vec3 transformed = lp;")},this.sets.forEach(o=>{o.customDepthMaterial=a}),this.items.sort((o,l)=>o.k-l.k),this._o=new be}set(t,e,n,i,r){t.x=e,t.y=n,t.z=i,t.r=r}flush(){let t=this._o;for(let e of this.items)t.position.set(e.x,e.y,e.z),t.rotation.y=e.r,t.scale.setScalar(e.s),t.updateMatrix(),e.m.setMatrixAt(e.i,t.matrix);for(let e of this.sets)e.instanceMatrix.needsUpdate=!0}};var Fe=kn(99),Ln=new be,Uf=new Pt,Nf=new Bt().makeScale(0,0,0),ta=class{constructor(t,e,n,i){this.m=new In(t,e,n),this.m.frustumCulled=!1,this.a=[];for(let r=0;r<n;r++)this.a.push({t:9,l:1}),this.m.setMatrixAt(r,Nf),i&&this.m.setColorAt(r,Uf.set(i));this.i=0,this.live=0,this.m.visible=!1}add(t,e){let n=this.i=(this.i+1)%this.a.length;Object.assign(this.a[n],{t:0,l:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,s:.1,rx:Fe()*6,ry:Fe()*6,w:Fe()*6-3,floor:.01},t),e&&(this.m.setColorAt(n,Uf.set(e)),this.m.instanceColor.needsUpdate=!0),this.live=2,this.m.visible=!0}step(t,e){if(this.live<=0){this.m.visible=!1;return}let n=!1;this.a.forEach((i,r)=>{if(i.t+=t,i.t>=i.l){this.m.setMatrixAt(r,Nf);return}n=!0,e(i,t),Ln.updateMatrix(),this.m.setMatrixAt(r,Ln.matrix)}),this.m.instanceMatrix.needsUpdate=!0,n||(this.live-=1)}},dl=class{constructor(t){this.dustP=new ta(new Hi(1,2),new De({color:"#fff",roughness:1,transparent:!0,opacity:.82,envMapIntensity:1}),34),this.sparkP=new ta(new Fr(1,0),new en({toneMapped:!1}),40,"#FFD977"),this.confP=new ta(new Ee(1,.62),new De({side:Oe,roughness:.7}),200,"#fff"),this.confP.m.castShadow=!1,this.shake=0,t.add(this.dustP.m,this.sparkP.m,this.confP.m)}dust(t,e,n,i=6,r=1){for(let a=0;a<i;a++){let o=Fe()*6.28,l=(.5+Fe()*1.1)*r;this.dustP.add({x:t+Math.cos(o)*.12,y:e+.06,z:n+Math.sin(o)*.12,vx:Math.cos(o)*l,vy:.35+Fe()*.7,vz:Math.sin(o)*l,g:-.2,s:(.07+Fe()*.11)*r,l:.42+Fe()*.36})}}spark(t,e,n,i,r=.05){this.sparkP.add({x:t,y:e,z:n,vx:(Fe()-.5)*1.4,vy:.8+Fe()*1.6,vz:.6+Fe(),g:2.4,s:r*(.6+Fe()),l:.5+Fe()*.5},i)}impact(t=1){this.shake=Math.max(this.shake,t)}confetti(t,e,n,i=120,r=3){let a=[Lt.amber,Lt.blue,"#fff",Lt.light,Lt.clear,Lt.orange];for(let o=0;o<i;o++)this.confP.add({x:t+(Fe()-.5)*r,y:e+Fe()*.8,z:n+(Fe()-.5)*r*.6,vx:(Fe()-.5)*3.4,vy:3+Fe()*4.5,vz:(Fe()-.5)*3+.8,g:4.6,drag:1.5,s:.07+Fe()*.07,l:3+Fe()*2.2,w:Fe()*14-7,floor:-99},a[o%6])}get lever(){return this.dustP.live>0||this.sparkP.live>0||this.confP.live>0}flytta(t){for(let e of[this.dustP,this.sparkP,this.confP])if(e.live>0)for(let n of e.a)n.y+=t,n.floor>-90&&(n.floor+=t)}update(t){this.shake=Math.max(0,this.shake-t*2.4),this.dustP.step(t,(e,n)=>{e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n;let i=Math.exp(-3.2*n);e.vx*=i,e.vz*=i;let r=e.t/e.l;Ln.position.set(e.x,e.y,e.z),Ln.scale.setScalar(e.s*(r<.25?.4+r*2.6:1.05)*(1-Math.max(0,(r-.45)/.55)**1.4)),Ln.rotation.set(e.rx,e.ry,0)}),this.sparkP.step(t,(e,n)=>{e.vy-=e.g*n,e.x+=e.vx*n,e.y=Math.max(.02,e.y+e.vy*n),e.z+=e.vz*n;let i=e.t/e.l;Ln.position.set(e.x,e.y,e.z),Ln.scale.set(e.s*.5*(1-i),e.s*1.5*(1-i),e.s*.5*(1-i)),Ln.rotation.set(0,e.ry+e.t*8,0)}),this.confP.step(t,(e,n)=>{e.vy-=e.g*n;let i=Math.exp(-(e.drag||0)*n);e.vx*=i,e.vz*=i,e.vy=Math.max(e.vy*Math.exp(-.9*n),-1.5),e.x+=(e.vx+Math.sin(e.t*5+e.rx)*.35)*n,e.y+=e.vy*n,e.z+=e.vz*n,Ln.position.set(e.x,e.y,e.z);let r=Math.min(1,(e.l-e.t)*2.5);Ln.scale.setScalar(e.s*r),Ln.rotation.set(e.rx+e.t*e.w,e.ry+e.t*3,e.t*e.w*.5)})}};var lh={};Jf(lh,{coin:()=>px,coinGeo:()=>ih,coinMat:()=>sh,drones:()=>gx,faceMat:()=>ah,letters:()=>mx,parliament:()=>_x,pedersore:()=>dx,poster:()=>ux,prop:()=>oh,robotGeo:()=>rh,robots:()=>vx,signs:()=>xx,tex:()=>Hn});var fe=Math.PI,an=(s,t=0,e=1)=>s<t?t:s>e?e:s,Ke=(s,t,e)=>s+(t-s)*e,Vn=(s,t,e)=>{let n=an((e-s)/(t-s));return n*n*(3-2*n)},Bf=(s,t,e,n)=>Ke(s,t,1-Math.exp(-e*n));var zf=s=>1+2.7*(s-1)**3+1.7*(s-1)**2,hx=s=>s<1/2.75?7.5625*s*s:s<2/2.75?7.5625*(s-=1.5/2.75)*s+.75:s<2.5/2.75?7.5625*(s-=2.25/2.75)*s+.9375:7.5625*(s-=2.625/2.75)*s+.984375,Of=(s,t,e)=>new U(s,t,e),Hn={};function ux(s){let t=new ie,e=2.35,n=3.3,i=.42;t.userData.key="poster";let r=(F,N,B)=>[Q(Xt(.045,.045,i+n+.12,10),N,G(F-e/2+.12,(i+n+.12)/2,-.14)),Q(Xt(.045,.045,i+n+.12,10),N,G(F+e/2-.12,(i+n+.12)/2,-.14)),Q(pe(e+.16,n+.16,.1,.04,2),B,G(F,i+n/2,-.085))],a=[-4,-3,-2,-1,1,2,3,4].map(F=>F*3.15),o=r(0,"#C9D6E6","#FFFFFF");a.forEach(F=>o.push(...r(F,"#0C3F6E","#1C6CAC"))),t.add(Zt(ue(o),Ge({roughness:.6})));let l=(F,N,B)=>ui(256,360,(W,H,J)=>{W.fillStyle=F,W.fillRect(0,0,H,J),W.fillStyle=N,W.beginPath(),W.arc(H/2,J*.36,H*.19,0,7),W.fill(),W.beginPath(),W.ellipse(H/2,J*.8,H*.37,J*.25,0,fe,0),W.fill(),W.fillStyle=B,W.fillRect(0,J*.8,H,J*.2),W.fillStyle=F,W.fillRect(H*.12,J*.86,H*.52,J*.03),W.fillRect(H*.12,J*.915,H*.34,J*.02)}),c=[l("#0C5A98","#1E74B4","#0A4A80"),l("#0A4F88","#1A6AA8","#083F6E"),l("#0F65A8","#2A80C0","#0B528C")];a.forEach((F,N)=>{let B=Zt(new Ee(e,n),new De({map:c[(N*2+1)%3],roughness:.85}),!1,!0);B.position.set(F,i+n/2,-.02),t.add(B)});let u=(F,N,B)=>{let W=F.createLinearGradient(0,0,0,B);if(W.addColorStop(0,"#17264B"),W.addColorStop(1,Lt.navy),F.fillStyle=W,F.fillRect(0,0,N,B),F.fillStyle=Lt.light,F.beginPath(),F.arc(N*.5,B*.4,N*.4,0,7),F.fill(),F.fillStyle=Lt.blue,F.fillRect(0,B*.775,N,B*.225),F.fillStyle=Lt.light,F.fillRect(0,B*.77,N,B*.008),Hn.logo){let H=N*.56,J=H*180/453.2;F.drawImage(Hn.logo,N*.06,B*.805,H,J)}if(Hn.sfp){let H=N*.25;F.drawImage(Hn.sfp,N*.69,B*.872,H,H*263/1183)}F.fillStyle="#fff",F.textBaseline="alphabetic",F.textAlign="right",F.font=Ci(N*.105),F.fillText("18.4",N*.94,B*.858)},h=ui(768,1078,u);Hn.poster={map:h,draw:u};let f=new Mn(640,898,{samples:4}),p={uFig:{value:f.texture},uHole:{value:0},uOn:{value:1}},v=new De({map:h,roughness:.8,envMapIntensity:.4});v.onBeforeCompile=F=>{Object.assign(F.uniforms,p),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uFig; uniform float uHole, uOn; float hh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hh(i), hh(i+vec2(1,0)), f.x), mix(hh(i+vec2(0,1)), hh(i+vec2(1,1)), f.x), f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
{ vec2 uv = vMapUv; vec2 jit = (vec2(vn(uv * vec2(26., 36.)), vn(uv * vec2(31., 29.) + 7.)) - .5) * .034; vec4 f = texture2D(uFig, uv); float band = step(.232, uv.y);
  if (uHole > .5) { float mk = texture2D(uFig, uv + jit).a; float near = 0.; for (int i = 0; i < 8; i++) { float a = float(i) * .7854; near = max(near, texture2D(uFig, uv + jit + vec2(cos(a), sin(a) * .71) * .011).a); } if (mk > .5 && uv.y > .205) discard; if (near > .5 && uv.y > .19) diffuseColor.rgb = vec3(.93, .95, .98); }
  else { vec3 c = f.rgb / max(f.a, .001); float lum = dot(c, vec3(.3, .6, .1)); vec2 q = mat2(.707, -.707, .707, .707) * uv * vec2(${(e*24).toFixed(1)}, ${(n*24).toFixed(1)}); float d = length(fract(q) - .5); float dot1 = smoothstep(.10, -.10, d - .62 * sqrt(1. - clamp(lum * 1.5, 0., 1.)));
    c = mix(c * 1.18, c * .55, dot1 * .38); diffuseColor.rgb = mix(diffuseColor.rgb, c, f.a * uOn * band); } }`)};let _=Zt(new Ee(e,n),v,!1,!0);_.position.set(0,i+n/2,0),t.add(_);let m=ui(128,128,(F,N)=>{let B=F.createRadialGradient(N/2,N/2,0,N/2,N/2,N/2);B.addColorStop(0,"#FFF6DA"),B.addColorStop(.45,"#FFD056"),B.addColorStop(1,"#FF9A1F"),F.fillStyle=B,F.fillRect(0,0,N,N)}),d=new ce(new Ee(e*.98,n*.98),new en({map:m,toneMapped:!1}));d.position.set(0,i+n/2,-.03),t.add(d);let S=s.lamp,y=84,x=new Ae;x.setAttribute("position",new ae([-.5,-.4,0,.55,-.3,0,0,.6,0],3)),x.setAttribute("normal",new ae([0,0,1,0,0,1,0,0,1],3));let T=new In(x,new De({side:Oe,roughness:.9}),y);T.frustumCulled=!1,T.castShadow=!0;let b=kn(3),R=[],E=new Pt;for(let F=0;F<y;F++){let N=b()*7,B=Math.sqrt(b());R.push({x:Math.cos(N)*B*.42,y:1.35+(b()-.5)*1.7,v:Of((Math.cos(N)*1.6+(b()-.5))*1.5,1.6+b()*3.4,2.2+b()*4.2),w:Of(b()*14-7,b()*14-7,b()*14-7),s:.07+b()*.17,f:.5+b()*.7}),E.set([Lt.navy,Lt.navy,Lt.amber,"#FFFFFF",Lt.blue,"#FFFFFF"][F%6]),T.setColorAt(F,E)}T.visible=!1,t.add(T);let g=1.5,M=new Wi(-e/2/g,e/2/g,n/2/g,-n/2/g,.1,12);M.position.set(0,1.99,6),M.layers.set(1),t.add(M);let A=new be,D=new Bt().makeScale(0,0,0),P=-1;return{group:t,W:e,H:n,Y:i,rt:f,cam:M,burst(){P<0&&(P=0,p.uHole.value=1,T.visible=!0)},get done(){return P>=0},snap(){P<0&&(P=9,p.uHole.value=1)},print(F,N){let B=N.background,W=N.fog;N.background=null,N.fog=null;let H=F.getRenderTarget(),J=F.getClearAlpha();F.setRenderTarget(f),F.setClearAlpha(0),F.clear();let rt=F.shadowMap.autoUpdate;F.shadowMap.autoUpdate=!1,F.render(N,M),F.shadowMap.autoUpdate=rt,F.setRenderTarget(H),F.setClearAlpha(J),N.background=B,N.fog=W},update(F,N,B,W){let H=W&&W.port?.4:1;if(P>=0&&P<8){P+=N,S.intensity=26*Math.exp(-P*1.6)+2.2;for(let J=0;J<y;J++){let rt=R[J],mt=P,Nt=rt.y+rt.v.y*mt-4.6*mt*mt*rt.f,zt=mt,Qt=(rt.v.y+Math.sqrt(rt.v.y**2+18.4*rt.f*(rt.y-.012)))/(9.2*rt.f);mt>Qt&&(Nt=.012+J*15e-5,zt=Qt),A.position.set(rt.x+rt.v.x*zt,Nt,.1+rt.v.z*H*zt*(1-.1*zt)),mt>Qt?A.rotation.set(-fe/2,0,rt.w.z):A.rotation.set(rt.w.x*zt,rt.w.y*zt,rt.w.z*zt),A.scale.setScalar(rt.s*(1-Vn(5.5,7.5,mt))),A.updateMatrix(),T.setMatrixAt(J,A.matrix)}T.instanceMatrix.needsUpdate=!0}else P>=8&&(T.visible=!1,S.intensity=2)}}}var fx=(s,t,e,n,i,r)=>{let a=1.5*n;s.push(Q(Xt(.045*n,.075*n,a,8),"#F3F7FB",G(t,a/2,e)),Q(Xt(.05*n,.052*n,.05,8),"#3A4767",G(t,a*.42,e)),Q(Xt(.047*n,.05*n,.04,8),"#3A4767",G(t,a*.68,e)));let o=r||["#5DB1E8","#3C98D8","#7CC3EF"];[[0,1.75,0,.62],[.34,1.35,.1,.44],[-.32,1.42,-.06,.46],[.05,2.25,.02,.44],[-.1,1.2,.28,.36]].forEach((l,c)=>s.push(Q(new Hi(l[3]*n,2),o[c%3],G(t+l[0]*n,l[1]*n,e+l[2]*n,i()*3,i()*3,0,[1,1.12,1]))))},pl=(s,t,e,n,i,r,a,o=1)=>{let l=(c,u,h)=>s.push(Q(c,u,G(t,0,e,0,a,0,o).multiply(h)));l(Ft(n,r,i),"#BF3F2A",G(0,r/2,0)),l(Qr(n+.3,r*.62,i+.36),"#2C3A63",G(0,r-.02,0)),[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([c,u])=>l(Ft(.09,r,.09),"#fff",G(c*n/2,r/2,u*i/2))),l(Ft(n*.26,r*.72,.05),"#8E2C1D",G(0,r*.36,i/2+.02)),l(Ft(n*.26+.1,.07,.07),"#fff",G(0,r*.74,i/2+.02)),[-.33,.33].forEach(c=>{l(Ft(.42,.4,.04),"#FFE3A0",G(n*c,r*.56,i/2+.01)),l(Ft(.5,.05,.06),"#fff",G(n*c,r*.56+.22,i/2+.02)),l(Ft(.5,.05,.06),"#fff",G(n*c,r*.56-.22,i/2+.02)),l(Ft(.04,.42,.06),"#fff",G(n*c,r*.56,i/2+.02))})};function dx(s){let t=new ie,e=[],n=kn(11),i=(d,S,y)=>e.push(Q(d,S,G(-2.7,0,-17.5,0,-.2,0,.86).multiply(y)));i(Ft(6.4,2.6,3.1),"#F4F8FC",G(0,1.3,0)),i(Qr(6.8,2.5,3.5),"#33457A",G(0,2.58,0)),i(Ft(1.5,1.9,.8),"#F4F8FC",G(1,.95,1.8)),i(Qr(1.75,.9,1).rotateY(fe/2),"#33457A",G(1,1.88,1.75)),[-2.3,-1.2,2.5].forEach(d=>{i(Ft(.42,1,.06),"#2B5E97",G(d,1.45,1.56)),i(Xt(.21,.21,.06,16).rotateX(fe/2),"#2B5E97",G(d,1.95,1.56))}),i(Ft(.6,1.2,.06),"#2C3A63",G(1,.6,2.22));let r=4.5;i(Ft(2,4.6,2),"#FFFFFF",G(r,2.3,0)),i(Xt(.02,1.62,1.5,4).rotateY(fe/4),"#33457A",G(r,5.3,0)),i(Ft(1,1.35,1),"#FFFFFF",G(r,5.75,0)),i(Ft(.34,.7,1.04),"#2B5E97",G(r,5.8,0)),i(Xt(.02,.82,1,4).rotateY(fe/4),"#33457A",G(r,6.9,0)),i(Xt(.015,.36,4.2,8),"#33457A",G(r,8.9,0)),i(ts(.1,10,8),Lt.amber,G(r,11.05,0)),i(Ft(.06,.62,.06),Lt.amber,G(r,11.4,0)),i(Ft(.34,.06,.06),Lt.amber,G(r,11.48,0)),i(Ft(.44,1,.06),"#2B5E97",G(r,3.1,1.02)),pl(e,-7.4,-8.6,3.2,2.3,1.7,.55,1.1),pl(e,-10.6,-5.2,2.3,1.8,1.3,.9),pl(e,-7.6,-17,3,2.2,1.6,.3),[[-4.9,-10.6,1.25],[-5.6,-6.9,.95],[-9.6,-10.6,1.45],[-3.4,-11.6,1.05],[-13,-13,1.5],[-.4,-12.6,.85],[-12.4,-8.5,1.3],[-6.4,-19.5,1.5]].forEach(d=>fx(e,...d,n));for(let d=0;d<7;d++)e.push(Q(Ft(.08,.75,.08),"#fff",G(-9.4+d*.95,.37,-4-d*.34)));[.3,.58].forEach(d=>e.push(Q(Ft(6.2,.07,.05),"#fff",G(-6.55,d,-5.02,0,.343,0))));let a=Zt(ue(e),Ge({side:Oe}));t.add(a);let o=[],l=(d,S,y,x,T,b,R,E=2)=>{let g=new ie,M=220,A=[Q(pe(d+.1,S+.1,.07,.035,2),"#fff")];(E===2?[-d*.36,d*.36]:[0]).forEach(P=>A.push(Q(Xt(.035,.035,T+S/2,10),"#9FB4C9",G(P,-(T+S/2)/2,-.06)))),g.add(Zt(ue(A),Ge({roughness:.5})));let D=new ce(new Ee(d,S),new De({map:ui(Math.round(d*M),Math.round(S*M),y),roughness:.45,envMapIntensity:.6}));return D.position.z=.038,g.add(D),g.position.set(x,T,b),g.rotation.y=R,t.add(g),o.push({s:g,x,y:T,ry:R}),D};l(2,.62,(d,S,y)=>{d.fillStyle=Lt.blue,d.fillRect(0,0,S,y),d.fillStyle="#fff",d.textAlign="center",d.textBaseline="middle",d.font=Ci(y*.62,700),d.fillText("PEDERS\xD6RE",S/2,y*.54)},-.45,1.35,-5,.06);let c=d=>(S,y,x)=>{S.fillStyle=Lt.blue,S.fillRect(0,0,y,x),S.fillStyle="#fff",S.textBaseline="middle",S.font=Ci(x*.44,700),S.textAlign="left",S.fillText(d,y*.06,x*.54),S.textAlign="right",S.fillText("470",y*.94,x*.54)},u=l(1.95,.56,c("Helsingfors"),1.55,1.98,-4.3,-.16),h=new ie,f=1.86,p=2.48,v=Zt(ue([Q(pe(f+.16,p+.36,.05,.02,2),"#fff",G(0,-.08,0)),Q(Ft(.07,1.5,.05),"#9FB4C9",G(0,-.55,-.34,.42,0,0))]),Ge({roughness:.6}));h.add(v);let _=new en({color:"#8fb4d6",toneMapped:!1});if(Hn.foto){let d=new qe(Hn.foto);d.colorSpace=We,d.anisotropy=8,d.needsUpdate=!0,_.map=d,_.color.set("#fff")}let m=new ce(new Ee(f,p),_);return m.position.set(0,.06,.028),h.add(m),h.position.set(-1.62,1.44,-.25),h.rotation.set(-.07,.2,.035),t.add(h),t.userData.photo=h,{group:t,photo:h,city(d){u.material.map.userData.redraw(c(d))},update(d,S,y,x){let T=x.port?.92:1,b=x.side;a.scale.x=b,a.position.x=x.port?b*-.9:0;{let R=an((x.enter-(x.port?.37:.41))/.3);a.position.y=R>=1?0:-13*(1-zf(R)),a.visible=R>0}o[0].s.visible=!x.port,o.forEach(R=>{R.s.position.x=R.x*b*(x.port?.56:1),R.s.position.y=R.y+(x.port?.1:0),R.s.rotation.y=R.ry*b}),h.position.set(x.side*(x.port?-1.24:-1.58),1.44,x.port?-.8:-.35),h.rotation.y=x.side*.2,h.rotation.z=Math.sin(y*.9)*.008+.03*x.side}}}function ih(s=1,t=.17){let e=[Q(Xt(s*.95,s*.95,t,72).rotateX(fe/2),"#FFB81C"),Q(new si(s*.955,s*.055,10,72),"#FFC843",G(0,0,0,0,0,0,[1,1,t/(s*.11)*1.05]))],n=90;for(let i=0;i<n;i++)e.push(Q(Ft(.016*s,.034*s,t*.96),"#E99A10",G(Math.cos(i/n*2*fe)*s*.994,Math.sin(i/n*2*fe)*s*.994,0,0,0,i/n*2*fe-fe/2)));for(let i of[1,-1]){let r=eh("1 000",.46*s,.05*s,"#FFF2CC",.012),a=eh("\u20AC",.36*s,.05*s,"#FFF2CC",.012),o=G(0,0,i*(t/2+.012),0,i<0?fe:0,0);[[r,0],[a,-.5]].forEach(([l,c])=>{let u=l.clone();u.applyMatrix4(G(0,c*s-.02,0)),u.applyMatrix4(o),e.push(u)}),e.push(Q(new si(s*.8,s*.014,6,72),"#FFD977",G(0,0,i*t/2)))}return ue(e.map(i=>i.attributes.color?i:Q(i,"#FFB81C")))}var sh=()=>new De({vertexColors:!0,metalness:.42,roughness:.3,envMapIntensity:1.25});function px(s){let t=new ie,e=Zt(ih(),sh());t.add(e);let n=new ie;n.add(e),t.add(n);let i=0,r=null,a=0,o=0,l={r:.4,x:0,z:0,flat:0,top:0};return{group:t,st:l,update(c,u,h,f){let p=f.port?1.55:1.95,v=Ke(.42,p,Vn(.04,.6,c))*(1+.02*Math.sin(h*7)*(c<.6?1:0)),_=f.fz-(f.port?.9:1)-v*.35,m=f.fx+f.side*-(f.port?.62+v*.3:.62+v*.46);r!==null&&(i+=(_-r)/Math.max(v,.3)),r=_;let d=c>.66?1:0;a=an(a+(d?u/1.15:-u/.7));let S=d?hx(an(a)):Vn(0,1,a),y=Ke(m,f.fx,Vn(.1,.8,a)),x=Ke(_,f.fz,Vn(.1,.8,a));n.position.set(y,Ke(v,.17*v/2+.004,S),x),n.rotation.set(-fe/2*S,Ke(fe/2+f.side*-.62,0,Vn(0,.7,a)),0,"YXZ"),e.rotation.z=-i*(1-S)+0,e.scale.set(v,v,v*Ke(1,1,S)),S>.02&&(e.rotation.z=Ke(e.rotation.z%(2*fe),0,S)),l.r=v,l.x=y,l.z=x,l.flat=S,l.top=S>.55?.17*v+.012:0,o-=u,o<0&&c>.02&&c<.66&&Math.abs(f.vz)>.6&&(o=.1,f.fx3.spark(y+(Math.random()-.5)*v,Math.random()*v*1.8+.1,x+v*.2,"#FFD977",.05))}}}function mx(s){let t=new ie,e=kn(5),n=[],i=0,r=!1,a=64,o=new Ee(.3,.42,1,3),l=o.attributes.position;for(let _=0;_<l.count;_++)l.setZ(_,Math.sin(l.getY(_)*7)*.025);o.computeVertexNormals();let c=ui(96,134,(_,m,d)=>{_.fillStyle="#fff",_.fillRect(0,0,m,d),_.fillStyle=Lt.blue,_.fillRect(10,12,30,9),_.fillStyle="#A9BBD2";for(let S=0;S<9;S++)_.fillRect(10,32+S*10,S%4===3?40:76,3);_.fillStyle="#C8412B",_.globalAlpha=.8,_.beginPath(),_.arc(72,112,10,0,7),_.fill()}),u=new In(o,new De({map:c,side:Oe,roughness:.9}),a);u.frustumCulled=!1,u.castShadow=!0,t.add(u);let h=[];for(let _=0;_<a;_++)h.push({x:(e()-.5)*4.4,y:.3+e()*2.4,a:e()*7,v:1.2+e()*2.6,u:3+e()*4.2,w:e()*5-2.5,s:.8+e()*.7,k:e()});let f=new be,p=new De({vertexColors:!0,roughness:.55,envMapIntensity:.6});function v(_,m,d=.9,S=2.5){n.forEach(T=>{t.remove(T.m),T.m.geometry.dispose()}),n=[];{let T=Math.max(..._.map(R=>[...R].reduce((E,g)=>E+Zs(g)+.07,-.07)))*m,b=m*3.62;T>b&&(m*=b/T)}let y=m*.3,x=m*.07;_.forEach((T,b)=>{let E=-[...T].reduce((M,A)=>M+Zs(A)*m+x,-x)/2,g=(_.length-1-b)*m*(/[ÅÄÖ]/.test(_.join(""))?1.06:1.04);[...T].forEach((M,A)=>{let D=Zs(M)*m,P=th(M,m,y,.018,5);P.translate(0,-m/2,0);let F=["#0F1A33","#0F1A33","#007AC9","#0F1A33","#1B3B78"][(A*2+b*3)%5],N=Zt(Q(P,F),p);t.add(N);let B=E+D/2,W=Math.abs(B)<.02?.3:Math.sign(B);n.push({m:N,x:B,y:g+m/2,ri:b,cap:m,depth:y,vx:B*1.3+W*(.5+e()*.7),vy:2.6+e()*1.6+(_.length-1-b)*.9,vz:1.7+e()*2.2,rx:fe/2*(e()<.75?1:-1),ry:(e()-.5)*1.5,rz:(e()-.5)*1.6+W*.4,d:.02+Math.abs(B)*.05+(1-b)*.02,k:e()}),E+=D+x})});for(let T of n){let b=(T.vy+Math.sqrt(T.vy*T.vy+18.4*T.y))/9.2+.16,R=T.x+T.vx*b*.82,E=T.vz*b*.9,g=R-d,M=E-S;if(Math.hypot(g,M)<m*.62+.85){let A=d+(g<0?-1:1)*(m*.62+.95);T.vx=(A-T.x)/(b*.82),T.vz*=.72}{let A=b,D=Math.sign(d),P=T.x+T.vx*A*.82,F=T.vz*A*.9,N=m>1.2?2.3:1.9,B=m>1.2?3.4:1.5;P*D>N&&(T.vx=(D*(d*D-m*.62-1-(P*D-N)*.8)-T.x)/(A*.82)),F>B&&(T.vz=(B-.5*T.k)/(A*.9))}}t.userData.H=_.length*m*1.05}return{group:t,build:v,get play(){return i},hitAt:.3,update(_,m,d,S){let y=_>.3;y&&!r&&(r=!0,i<.1&&S.fx3.impact()),y||(r=!1),i=an(i+(y?m/1:-m/.55),0,2.4);let x=i,T=Vn(-.02,.13,S.enter);for(let b of n){let R=Math.max(0,x-b.d),E=9.2,g=b.y,M=b.depth/2+.004,A=(b.vy+Math.sqrt(b.vy*b.vy+2*E*(g-M)))/E,D=R,P;if(R<A)P=g+b.vy*R-E/2*R*R;else{let W=R-A;P=M+Math.max(0,1.5*W-E/2*W*W)*.9,D=A+(1-Math.exp(-W*3.4))*.16}let F=an(R/A),N=1-(1-F)**1.6;b.m.position.set(b.x+b.vx*D*.82,P+(1-T)*-4,b.vz*D*.9);let B=R<.001?Math.sin(d*2+b.k*9)*.006:0;b.m.rotation.set(b.rx*N,b.ry*N+B,b.rz*N,"YXZ")}if(u.visible=x>.01,u.visible){for(let b=0;b<a;b++){let R=h[b],E=R.a+x*R.w,g=Math.max(0,x-.55),M=Math.max(.02+b*6e-4,R.y+R.u*x*Math.exp(-x*1.2)*1.4-g*g*1.05-g*.25),A=M<.04+b*6e-4?0:1,D=(1-Math.exp(-x*2))*R.v;f.position.set((R.x+Math.cos(E)*D)*(S.port?.72:1),M,(Math.sin(E)*D*.7+D*.7)*(S.port?.55:1)-(S.port?.5:0)),f.rotation.set(A?x*R.w*2+R.a:-fe/2,A?x*3+R.a:0,R.a),f.scale.setScalar(R.s*Vn(0,.12,x)),f.updateMatrix(),u.setMatrixAt(b,f.matrix)}u.instanceMatrix.needsUpdate=!0}}}}var kf=(s=!1)=>{let t=[Q(pe(.2,.075,.15,.03,s?2:1),"#E8F1FA"),Q(ts(.034,6,4),"#0F1A33",G(0,-.045,.05))];for(let[e,n]of[[1,1],[-1,1],[1,-1],[-1,-1]])t.push(Q(Ft(.2,.02,.026),"#9FB9D6",G(e*.09,.012,n*.075,0,e*n*-.7,0)),Q(s?Xt(.082,.082,.008,20):new wr(.082,8).rotateX(-fe/2),"#C7DFF4",G(e*.165,.046,n*.135))),s&&t.push(Q(Xt(.013,.013,.04,6),"#0F1A33",G(e*.165,.026,n*.135)));return ue(t)};function gx(s){let t=new ie,e=s.data.drones[s.low?"s":"b"],n=e.length,i=new In(kf(),Ge({roughness:.4,envMapIntensity:.9,side:Oe}),n);i.frustumCulled=!1,t.add(i);let r=new Float32Array(n*3),a=new Float32Array(n*3),o=new Ae;o.setAttribute("position",new oe(r,3)),o.setAttribute("aC",new oe(a,3));let l={uS:{value:1},uA:{value:1}},c=new yr(o,new Je({uniforms:l,transparent:!0,depthWrite:!1,blending:kr,vertexShader:"attribute vec3 aC; varying vec3 c; uniform float uS; void main(){ c = aC; vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = uS * .62 / -m.z; }",fragmentShader:"varying vec3 c; uniform float uA; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 7.) * .75 + smoothstep(.20, .10, d); gl_FragColor = vec4(c * a * uA, a * uA); }"}));c.frustumCulled=!1,t.add(c);let u=kn(21),h=[];for(let y=0;y<n;y++)h.push({a:u()*7,r:3+u()*6.5,h:1.2+u()*7,s:.25+u()*.5,d:u()*.35,k:u()*7});let f=new be,p=new Pt,v=new Pt("#FFB81C"),_=new Pt("#BFE4FF"),m=new Pt("#5DB8FF"),d=0,S=0;return{group:t,get f(){return d},update(y,x,T,b){d=an(d+(y>.06||b.enter>.8?x/2.1:-x/1.4)),S=an(S+(y>.56?x/1.5:-x/1.3));let R=b.port?.4:.62,E=b.port?0:b.side*-.35,g=b.port?4.15:4.35,M=-5.2;l.uS.value=b.pxh,l.uA.value=b.night;for(let A=0;A<n;A++){let D=h[A],P=e[A],F=Vn(0,1,an((d-D.d)/.65)),N=Vn(0,1,an((S-D.d)/.65)),B=D.a+T*D.s,W=Math.cos(B)*D.r,H=D.h+Math.sin(T*D.s*2+D.k)*.5,J=-5+Math.sin(B)*3.2,rt=Ke(P[0],P[2]*.98,N),mt=Ke(P[1],P[3]*.92+.2,N),Nt=Math.sin(T*1.7+D.k)*.035,zt=N*(1.1-P[2]*P[2]*.16),Qt=Ke(W,E+rt*R,F)+Nt,$t=Ke(H,g+mt*R,F)+Nt*.8,$=Ke(J,M+zt+Math.sin(D.k)*.08,F);f.position.set(Qt,$t,$),f.rotation.set((1-F)*.5*Math.sin(B)+.35,B*.2,(1-F)*.4*Math.cos(B)),f.scale.setScalar(R*.92),f.updateMatrix(),i.setMatrixAt(A,f.matrix),r[A*3]=Qt,r[A*3+1]=$t-.02,r[A*3+2]=$+.06;let nt=P[4]>=0,Mt=(T*.42+10-P[4])%1*5,At=nt?.55+.75*Math.exp(-.6*Mt*Mt):.62+.25*Math.sin(T*2.4+D.k*3);p.copy(nt?v:A%3?m:_).multiplyScalar(nt?At*1.7*(1-N*.35):At),a[A*3]=p.r,a[A*3+1]=p.g,a[A*3+2]=p.b}i.instanceMatrix.needsUpdate=!0,o.attributes.position.needsUpdate=!0,o.attributes.aC.needsUpdate=!0,b.lookUp.set(b.fx+E,g*.9,b.fz+M)}}}function rh(){let s="#F6F9FD",t="#C7DFF4",e="#0F1A33",n="#007AC9";return[ue([Q(pe(.26,.34,.3,.07,2),t,G(-.21,.17,0)),Q(pe(.26,.34,.3,.07,2),t,G(.21,.17,0)),Q(pe(.24,.1,.42,.04,2),e,G(-.21,.05,.04)),Q(pe(.24,.1,.42,.04,2),e,G(.21,.05,.04))]),ue([Q(pe(.92,.8,.6,.16,3),s,G(0,.78,0)),Q(pe(.54,.34,.06,.03,2),t,G(0,.8,.3)),Q(Xt(.055,.055,.05,16).rotateX(fe/2),Lt.amber,G(-.14,.84,.33)),Q(Xt(.055,.055,.05,16).rotateX(fe/2),n,G(0,.84,.33)),Q(Xt(.055,.055,.05,16).rotateX(fe/2),e,G(.14,.84,.33)),Q(Xt(.14,.17,.12,18),e,G(0,1.22,0))]),ue([Q(ts(.12,14,10),e),Q(pe(.17,.5,.17,.07,2),s,G(0,-.26,0)),Q(pe(.2,.16,.22,.06,2),n,G(0,-.55,0))]),ue([Q(pe(1.02,.74,.68,.2,3),s,G(0,.37,0)),Q(pe(.82,.5,.06,.05,2),e,G(0,.38,.335)),Q(Xt(.02,.02,.22,8),e,G(0,.82,0)),Q(ts(.06,12,8),Lt.amber,G(0,.95,0)),Q(Xt(.1,.1,.08,18).rotateZ(fe/2),n,G(-.53,.38,0)),Q(Xt(.1,.1,.08,18).rotateZ(fe/2),n,G(.53,.38,0))])]}var ah=()=>{let s=new en({transparent:!0,toneMapped:!1});return s.userData.u={uK:{value:0},uB:{value:0}},s.onBeforeCompile=t=>{Object.assign(t.uniforms,s.userData.u),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vF = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vF; uniform float uK, uB; float rb(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }`).replace("#include <color_fragment>",`vec2 p = (vF - .5) * vec2(1.64, 1.); float w = fwidth(p.x) * 1.2; float h = mix(.17, .012, uB); vec2 e = vec2(abs(p.x) - .30, p.y - .06);
 float a = rb(e, vec2(.085, h), .06); float br = (e.y - .17) + (abs(p.x) - .30) * -.75; a = max(a, br); float sm = max(abs(p.y + .22) - .022, abs(p.x) - .16); float angry = min(a, sm); float pau = rb(vec2(abs(p.x) - .13, p.y), vec2(.062, .25), .03);
 float A = smoothstep(w, -w, angry), P = smoothstep(w, -w, pau); vec3 cA = vec3(1., .42, .10) * 1.25, cP = vec3(.42, .80, 1.) * 1.15; diffuseColor = vec4(mix(cA, cP, uK), mix(A, P, uK)); if (diffuseColor.a < .02) discard;`)},s.customProgramCacheKey=()=>"rface",s};function vx(s){let t=new ie,e=rh(),n=Ge({roughness:.42,envMapIntensity:.85}),i=[],r=s.low?5:6,a=0,o=!1,l=0;for(let v=0;v<r;v++){let _=new ie,m=.5*1.235**v;_.scale.setScalar(m);let d=Zt(e[0],n),S=Zt(e[1],n),y=Zt(e[2],n),x=Zt(e[2],n),T=new ie,b=Zt(e[3],n),R=ah(),E=new ce(new Ee(.8,.49),R);E.position.set(0,.38,.372),T.add(b,E),T.position.y=1.26,y.position.set(.56,1.02,0),x.position.set(-.56,1.02,0),_.add(d,S,y,x,T),t.add(_),i.push({r:_,s:m,leg:d,bod:S,aL:y,aR:x,hd:T,fm:R,k:v*1.7})}let c=new ie,u=Zt(ue([Q(Xt(.78,.88,.2,48),"#FFFFFF",G(0,.1,0)),Q(new si(.72,.035,8,48).rotateX(fe/2),Lt.navy,G(0,.205,0))]),Ge({roughness:.4})),h=Zt(ue([Q(Xt(.6,.62,.24,48),Lt.amber,G(0,.12,0)),Q(new ii(.6,48,12,0,2*fe,0,fe/2).scale(1,.16,1),Lt.amber,G(0,.24,0))]),Ge({roughness:.28,envMapIntensity:1}));h.position.y=.2,c.add(u,h),t.add(c);let f=new ce(new Ur(.93,1,72),new en({color:"#FFFFFF",transparent:!0,opacity:0,depthWrite:!1}));f.rotation.x=-fe/2,f.position.y=.02,t.add(f);let p={press:0,top:0};return{group:t,st:p,btn:c,update(v,_,m,d){let S=d.side,y=d.port;c.position.set(S*(y?.9:1.25),0,1);let x=v>.52;x&&d.onBtn&&!o&&(o=!0,l=.001,d.fx3.impact(.5)),x||(o=!1),a=an(a+(o?_/.8:-_/.4)),p.press=Bf(p.press,d.onBtn?1:0,14,_),h.position.y=.2-p.press*.17,p.top=.2+.33-p.press*.17,l>0&&(l+=_*1.5,f.position.x=c.position.x,f.position.z=c.position.z,f.scale.setScalar(1+l*9),f.material.opacity=Math.max(0,.9-l*.8),l>1.3&&(l=0,f.material.opacity=0));let T=y?-.2:S*-.3,b=-1.35,R=an((v+d.enter*.22-.16)/.56);for(let E=0;E<r;E++){let g=i[E],M=an(R*(r+.4)-E),A=E*.62+.15;g.r.position.set(y?Math.sin(A*1.9)*1.25:S*(-2+E*.8)+Math.sin(A*2.1)*.3,0,-1.7-E*(y?1.55:1.28)),g.r.rotation.y=-Math.atan2(g.r.position.x,9)*1.2+(y?0:S*.1);let D=M>.002;if(g.r.visible=D,!D)continue;let P=Nt=>zf(an((M-Nt)/.28)),F=Math.max(.001,P(0)),N=Math.max(.001,P(.22)),B=Math.max(.001,P(.44)),W=Math.max(.001,P(.66));g.leg.scale.setScalar(F),g.bod.scale.setScalar(N),g.aL.scale.setScalar(B),g.aR.scale.setScalar(B),g.hd.scale.setScalar(W);let H=1-a,J=M>.95?1:0,rt=9+E*1.1;g.aL.rotation.set(Ke(-1.25+Math.sin(m*rt+g.k)*.75*J,-.08,a),0,.1),g.aR.rotation.set(Ke(-1.25-Math.sin(m*rt+g.k)*.75*J,-.08,a),0,-.1),g.hd.rotation.set(Ke(0,.2,a),Math.sin(m*1.7+g.k)*.18*H,Math.sin(m*rt*.5+g.k)*.035*H),g.bod.position.y=Math.abs(Math.sin(m*rt+g.k))*.03*H*J-.05*a,g.hd.position.y=1.26+g.bod.position.y;let mt=g.fm.userData.u;mt.uK.value=Bf(mt.uK.value,a>.3+E*.07?1:0,12,_),mt.uB.value=(m*.6+g.k)%3<.12?1:0}}}}function xx(s){let t=new ie,e=[],n=6.6,i=4.35,r="#AEBFD2";for(let u of[-1,1])e.push(Q(Xt(.1,.12,i+.35,16),r,G(u*n/2,(i+.35)/2,0)),Q(Xt(.22,.24,.16,20),"#8EA3BA",G(u*n/2,.08,0)));for(let u of[i-.1,i+.34])e.push(Q(Xt(.05,.05,n,12).rotateZ(fe/2),r,G(0,u,0)));for(let u=0;u<11;u++)e.push(Q(Xt(.025,.025,.64,6),r,G(-n/2+.33+u*(n-.66)/10,i+.12,0,0,0,u%2?.82:-.82)));t.add(Zt(ue(e),Ge({metalness:.3,roughness:.45})));let a=[],o=(u,h,f,p,v,_=0)=>{let m=new ie,d=[Q(pe(u+.1,h+.1,.08,.05,2),"#fff")];m.add(Zt(ue(d),Ge({roughness:.5})));let S=ui(Math.round(u*200),Math.round(h*200),()=>{}),y=new ce(new Ee(u,h),new De({map:S,roughness:.42,envMapIntensity:.5}));return y.position.z=.044,m.add(y),m.position.set(f,p,v),m.rotation.y=_,t.add(m),a.push({map:S,s:m,f:y}),m};o(2.95,1.52,-1.62,i-.02,.16),o(2.95,1.52,1.62,i-.02,.16);let l=o(1.55,1.05,0,1.55,2.3,0);l.add(Zt(Q(Xt(.04,.04,1.5,10),r,G(0,-.8,-.06)),Ge()));let c=(u,h)=>(f,p,v)=>{f.fillStyle=u,f.fillRect(0,0,p,v),f.strokeStyle=h,f.globalAlpha=.9,f.lineWidth=v*.022,f.beginPath(),f.roundRect?f.roundRect(v*.05,v*.05,p-v*.1,v*.9,v*.07):f.rect(v*.05,v*.05,p-v*.1,v*.9),f.stroke(),f.globalAlpha=1,f.fillStyle=h};return{group:t,post:l,texts(u){[0,1].forEach(h=>a[h].map.userData.redraw((f,p,v)=>{c(h?Lt.navy:Lt.blue,"#fff")(f,p,v),f.textAlign="center",f.textBaseline="alphabetic";let _=v*.47;for(f.font=nh(_);f.measureText(u[h][0]).width>p*.84;)_*=.95,f.font=nh(_);f.fillStyle=h?Lt.amber:"#fff",f.fillText(u[h][0],p/2,v*.53),f.fillStyle="#fff";let m=v*.19;for(f.font=Ci(m,800);f.measureText(u[h][1]).width>p*.86;)m*=.94,f.font=Ci(m,800);f.fillText(u[h][1],p/2,v*.8)})),a[2].map.userData.redraw((h,f,p)=>{c("#fff",Lt.navy)(h,f,p),h.textAlign="center",h.font=Ci(p*.27,800),h.fillText(u[2][0],f/2,p*.44),h.font=Ci(p*.2,600),h.fillText(u[2][1],f/2,p*.74)})},update(u,h,f,p){let v=p.port?.74:1;t.scale.setScalar(v),l.position.x=p.side*(p.port?1.75:1.95),l.rotation.y=-p.side*.22,t.position.x=p.fx,a[0].s.rotation.x=.1+Math.sin(f*1.1)*.012,a[1].s.rotation.x=.1+Math.sin(f*1+1)*.012}}}function _x(s){let t=new ie,e=[],n="#EAD9CF",i="#DFCABD",r="#C9AF9F",a="#3E6FA8",o=21,l=7.6,c=(x,T,b)=>e.push(Q(x,T,b));c(Ft(o,1,9),i,G(0,.5+1.55,-4.2)),c(Ft(o,l,7.4),n,G(0,2.55+l/2,-5.4));for(let x of[-1,1]){c(Ft(3.1,l,1.9),n,G(x*(o/2-1.55),2.55+l/2,-.9));for(let T=0;T<4;T++)for(let b of[-.62,.62])c(Ft(.46,.92,.06),a,G(x*(o/2-1.55)+b,3.5+T*1.72,.06))}let u=14,h=o-6.2-.9;for(let x=0;x<u;x++){let T=-h/2+x*h/(u-1);if(c(Xt(.245,.285,l-1.75,18),"#F4E8E0",G(T,2.55+(l-1.75)/2+.16,-.42)),c(Xt(.36,.27,.42,18),Lt.amber,G(T,2.55+l-1.75+.28,-.42)),c(Ft(.7,.12,.7),"#F4E8E0",G(T,2.55+l-1.75+.53,-.42)),c(Ft(.66,.16,.66),r,G(T,2.63,-.42)),x<u-1)for(let b=0;b<3;b++)c(Ft(.46,1.15,.06),a,G(T+h/(u-1)/2,3.65+b*1.75,-1.67))}c(Ft(o+.1,1.12,2.3),n,G(0,2.55+l-.52,-.75)),c(Ft(o+.5,.26,8.6),"#F4E8E0",G(0,2.55+l+.12,-4)),c(Ft(o-.5,1.25,7.8),n,G(0,2.55+l+.85,-4.3));for(let x=0;x<21;x++)c(Ft(.34,.48,.06),a,G(-9.5+x*.95,2.55+l+.85,-.37));c(Ft(o,.2,8.1),"#F4E8E0",G(0,2.55+l+1.55,-4.3));let f=14;for(let x=0;x<f;x++)c(Ft(o+1.2-x*.06,2.55/f+.002,.42*(f-x)+.2),x%2?"#F1E4DB":"#EADACF",G(0,(x+.5)*2.55/f,.2+.21*(f-x)));for(let x of[-1,1])c(Ft(1,1.7,5.6),i,G(x*(o/2+.95),.85,2.9));c(Xt(.05,.07,4.4,10),"#fff",G(0,2.55+l+3.7,-3.6)),c(ts(.12,12,8),Lt.amber,G(0,2.55+l+5.95,-3.6)),t.add(Zt(ue(e),Ge({roughness:.82,envMapIntensity:.55})));let p=[];for(let x=0;x<f;x++){let T=(x+1)*2.55/f+.006,b=.2+.42*(f-x)+.1;p.push(Q(Ft(2.3,.014,.44),Lt.blue,G(0,T,b-.21)),Q(Ft(2.3,2.55/f,.014),"#0A69AB",G(0,T-2.55/f/2,b+.005)))}t.add(Zt(ue(p),Ge({roughness:.9}),!1));let v=Zt(Q(Ft(2.3,.014,1),Lt.blue,G(0,0,.5)),Ge({roughness:.9}),!1);v.position.set(0,.008,6.18),t.add(v);let _=new Ee(2.7,1.65,26,8),m={uT:{value:0}};_.translate(1.35,0,0);let d=ui(270,165,(x,T,b)=>{x.fillStyle="#fff",x.fillRect(0,0,T,b),x.fillStyle="#0B4EA2",x.fillRect(T*5/18,0,T*3/18,b),x.fillRect(0,b*4/11,T,b*3/11)}),S=new De({map:d,side:Oe,roughness:.85});S.onBeforeCompile=x=>{x.uniforms.uT=m.uT,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>","vec3 transformed = position; { float k = position.x / 2.7; transformed.z += sin(position.x * 3.1 - uT * 5.2) * .17 * k; transformed.y += sin(position.x * 2.2 - uT * 4.1) * .05 * k - k * .10; }")};let y=new ce(_,S);return y.position.set(.06,2.55+l+5,-3.6),t.add(y),t.rotation.y=fe,t.scale.setScalar(.74),{group:t,update(x,T,b,R){m.uT.value=b,v.scale.z=R.port?4.1:9}}}function oh(s,t){let e=Ge();if(s==="coin"){let n=Zt(ih(.4),sh());return n.position.y=.41,n.rotation.y=-.35,{o:n,tick:i=>{n.rotation.y=i*1.1}}}if(s==="papers"){let n=[],i=kn(2);for(let r=0;r<15;r++)n.push(Q(Ft(.5,.035,.66),r%4===1?Lt.light:"#fff",G((i()-.5)*.08,.02+r*.037,(i()-.5)*.08,0,(i()-.5)*.35,0)));return{o:Zt(ue(n),e)}}if(s==="drone"){let n=Zt(kf(!0),e),i=new ie;return n.scale.setScalar(2.4),n.position.y=1.15,n.rotation.x=.25,i.add(n),{o:i,tick:r=>{n.position.y=1.15+Math.sin(r*2.2)*.09,n.rotation.z=Math.sin(r*1.6)*.1,n.rotation.y=Math.sin(r*.7)*.4}}}if(s==="robot"){let n=rh(),i=new ie,r=new ie,a=ah(),o=new ce(new Ee(.8,.49),a),l=Zt(n[2],e),c=Zt(n[2],e);return a.userData.u.uK.value=1,o.position.set(0,.38,.372),r.add(Zt(n[3],e),o),r.position.y=1.26,l.position.set(.56,1.02,0),c.position.set(-.56,1.02,0),i.add(Zt(n[0],e),Zt(n[1],e),l,c,r),i.scale.setScalar(.56),{o:i,tick:u=>{r.rotation.y=Math.sin(u*.9)*.25,c.rotation.x=-.2+Math.sin(u*2)*.12,l.rotation.x=-.2-Math.sin(u*2)*.12}}}if(s==="shield"){let n=new Qn;n.moveTo(-.34,.78),n.quadraticCurveTo(0,.92,.34,.78),n.quadraticCurveTo(.38,.22,0,0),n.quadraticCurveTo(-.38,.22,-.34,.78);let i=new Vi(n,{depth:.09,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3}),r=Zt(ue([Q(i,Lt.blue),Q(Ft(.1,.78,.13),"#fff",G(-.06,.43,.05)),Q(Ft(.6,.1,.13),"#fff",G(0,.5,.05))]),e);return r.position.y=.05,{o:r,tick:a=>{r.rotation.y=Math.sin(a*.8)*.35}}}if(s==="barn"){let n=[];return pl(n,0,0,1.5,1.05,.75,-.2),{o:Zt(ue(n),e)}}if(s==="ballot")return{o:Zt(ue([Q(pe(.72,.62,.52,.05,2),"#fff",G(0,.32,0)),Q(pe(.8,.1,.6,.04,2),Lt.blue,G(0,.66,0)),Q(Ft(.36,.03,.06),Lt.navy,G(0,.715,0)),Q(Ft(.3,.24,.02),Lt.amber,G(0,.84,0,.1,0,.1)),Q(pe(.3,.3,.03,.02,1),Lt.blue,G(0,.33,.26))]),e)};if(s==="podium")return{o:Zt(ue([Q(pe(.62,.92,.42,.05,2),Lt.blue,G(0,.46,0)),Q(pe(.74,.07,.52,.03,2),"#fff",G(0,.94,.02,.25,0,0)),Q(Xt(.012,.012,.34,6),Lt.navy,G(.12,1.12,.02,.2,0,0)),Q(ts(.045,10,8),Lt.navy,G(.12,1.29,.055))]),e)};if(s==="camera")return{o:Zt(ue([Q(pe(.36,.66,.045,.035,2),Lt.navy,G(0,1.02,0)),Q(Ft(.31,.58,.01),Lt.clear,G(0,1.02,.026)),Q(new si(.24,.025,8,32),Lt.amber,G(0,1.02,-.06)),...[-.6,.6,0].map((i,r)=>Q(Xt(.018,.018,.74,6),"#33457A",G(Math.sin(i)*.16,.34,r===2?-.17:.08,r===2?.28:-.12,0,i*.42)))]),e)};if(s==="cap"){let n=Zt(ue([Q(Xt(.4,.4,.15,36),"#fff",G(0,.16,0)),Q(Xt(.455,.4,.1,36),"#fff",G(0,.28,0)),Q(Xt(.455,.455,.03,36),"#fff",G(0,.335,0)),Q(Xt(.404,.404,.075,36),Lt.navy,G(0,.115,0)),Q(new si(.06,.012,6,20),Lt.amber,G(0,.17,.405)),Q(Xt(.4,.43,.02,36,!1).scale(1,1,.9),Lt.navy,G(0,.085,.16))]),e);return{o:n,tick:i=>{n.rotation.y=Math.sin(i*.7)*.4}}}if(s==="code"){let n=ui(320,210,(a,o,l)=>{a.fillStyle=Lt.navy,a.fillRect(0,0,o,l),a.fillStyle="#FFB81C",a.fillRect(18,22,90,13),a.fillStyle=Lt.light,[150,210,120,176,96].forEach((c,u)=>a.fillRect(18+u%3*18,52+u*27,c,10))}),i=new ie;i.add(Zt(ue([Q(pe(.98,.045,.66,.02,2),"#DCE6F1",G(0,.03,.05)),Q(pe(.98,.66,.04,.02,2),"#DCE6F1",G(0,.37,-.36,-.26,0,0)),Q(Ft(.82,.01,.3),"#93A6BD",G(0,.055,0))]),e));let r=new ce(new Ee(.9,.58),new en({map:n,toneMapped:!1}));return r.position.set(0,.375,-.335),r.rotation.x=-.26,i.add(r),{o:i}}if(s==="tent"){let n=[Q(Qr(1.2,.78,1).rotateY(fe/2),"#5D8FBD",G(0,0,0)),Q(Ft(.03,.72,.02),Lt.navy,G(0,.34,.605)),Q(Xt(.014,.014,1.25,6),"#fff",G(-.7,.62,-.2)),Q(Ft(.34,.2,.015),"#fff",G(-.53,1.12,-.2)),Q(Ft(.05,.2,.02),"#0B4EA2",G(-.58,1.12,-.2)),Q(Ft(.34,.05,.02),"#0B4EA2",G(-.53,1.12,-.2))];return{o:Zt(ue(n),e)}}if(s==="house"){let i=[Q(Ft(1.5,.12,.9),"#DFCABD",G(0,.06,0)),Q(Ft(1.4,.66,.62),"#EAD9CF",G(0,.45,-.12)),Q(Ft(1.5,.12,.86),"#F4E8E0",G(0,.84,0))];for(let r=0;r<6;r++)i.push(Q(Xt(.045,.05,.66,10),"#fff",G(-.58+r*.232,.45,.32)));return i.push(Q(Xt(.012,.012,.55,6),"#fff",G(0,1.16,0)),Q(Ft(.3,.19,.015),"#fff",G(.16,1.33,0)),Q(Ft(.05,.19,.02),"#0B4EA2",G(.11,1.33,0)),Q(Ft(.3,.05,.02),"#0B4EA2",G(.16,1.33,0))),{o:Zt(ue(i),e)}}if(s==="signpost")return{o:Zt(ue([Q(Xt(.035,.035,1.5,10),"#AEBFD2",G(0,.75,0)),Q(pe(.92,.28,.05,.03,2),Lt.blue,G(.1,1.32,.03)),Q(pe(.78,.24,.05,.03,2),Lt.amber,G(-.06,.98,.03))]),e)};if(s==="megaphone"){let n=Zt(ue([Q(Xt(.3,.09,.52,28,!1).rotateZ(-fe/2),Lt.amber,G(.12,.62,0)),Q(Xt(.095,.095,.22,18).rotateZ(fe/2),"#fff",G(-.24,.62,0)),Q(pe(.09,.28,.09,.03,2),Lt.navy,G(-.18,.44,0)),Q(Xt(.05,.2,.3,14),"#AEBFD2",G(-.1,.15,0))]),e);return{o:n,tick:i=>{n.rotation.z=Math.sin(i*3)*.05}}}return null}var Ne=Math.PI,ns=(s,t,e)=>new U(s,t,e),Ri=38,yx=(s,t,e,n)=>{let i=Math.exp(-e*n),r=s.x-t,a=s.v+e*r;s.x=t+(r+a*n)*i,s.v=(s.v-e*a*n)*i},Mx={low:26e5,hog:48e5},Sx=130,bx=s=>s*s*s*(s*(s*6-15)+10),Vf=s=>{for(;s>Ne;)s-=2*Ne;for(;s<-Ne;)s+=2*Ne;return s},Gn=s=>{let t=s/Ri,e=Math.floor(t),n=Math.sin(Ne*(t-e));return n*n*4.2*((e%2+2)%2?-1:1)},Xn={hs:"#F4F8FF",hg:"#6E8FB8",hi:1.75,sc:"#FFF1DE",si:2.6,sd:[-2.6,4.6,3.6],rc:"#BFE0FF",ri:.8,rim:[.1,.2,.36],sh:.24},Wn={affisch:{z:[0,0],bg:{g:"#0F1A33",a:"#0B84D3",b:"#0068B0"},road:"#1F3B73",yaw:{L:.2,P:0},pitch:.075,cy:{L:1.66,P:1.75},box:{L:[4.9,4.75],P:[3.5,4.45]},stand:(s,t)=>t.port?[1.24,1.75]:[t.side*1.24,2.05],light:{...Xn,hi:1.55,si:2.9,sd:[-3.4,4.4,4.2],sh:.34}},pedersore:{z:[1,1],bg:{g:"#C7DFF4",a:"#C7DFF4",b:"#C7DFF4"},road:"#A5CDED",yaw:{L:-.12,P:0},pitch:.1,cy:{L:1.72,P:1.62},box:{L:[5,4.2],P:[3.7,3.7]},stand:(s,t)=>[t.side*(t.port?.92:1.15),.55],light:{...Xn,hg:"#A9C6E2",sh:.22}},mynt:{z:[1.72,2.32],bg:{g:"#007AC9",a:"#007AC9",b:"#007AC9"},road:"#0B8ADB",yaw:{L:.26,P:.1},pitch:.2,cy:{L:1.55,P:1.45},box:{L:[5.6,4.6],P:[3.9,3.9]},stand:(s,t)=>{let e=Ve(.7,.84,s);return[St(t.side*(t.port?.85:1.25),0,e),St(.6,.1,e)]},light:{...Xn,hg:"#1E6BB0",sh:.3}},byra:{z:[3,3],bg:{g:"#EEF5FC",a:"#EEF5FC",b:"#EEF5FC"},road:"#D3E5F5",yaw:{L:-.22,P:0},pitch:.16,cy:{L:1.45,P:1.35},box:{L:[6.4,4.5],P:[4.15,3.7]},stand:(s,t)=>s<.24?[t.side*-.2,-8.5]:[t.side*(t.port?.55:.95),2.55],light:{...Xn,hg:"#B9CFE6",sh:.2}},forsvar:{z:[4,4],bg:{g:"#0C1730",a:"#1A3B74",b:"#091022",night:1},road:"#1C3565",yaw:{L:.12,P:0},pitch:{L:-.085,P:-.05},cy:{L:3.25,P:3},box:{L:[5.4,6.9],P:[3.7,6.5]},stand:(s,t)=>[t.side*(t.port?.9:1.75),.35],light:{...Xn,hs:"#B8D4FF",hg:"#243F78",hi:1.5,sc:"#CFE3FF",si:1.7,sd:[-1.8,4.2,4.4],rc:"#5DB8FF",ri:1.8,rim:[.14,.34,.7],sh:.45}},ai:{z:[5,5],bg:{g:"#00ADEF",a:"#00ADEF",b:"#00ADEF"},road:"#23BBF3",yaw:{L:-.2,P:.1},pitch:.17,cy:{L:1.6,P:1.36},box:{L:[5.8,4.6],P:[4.1,4.2]},stand:(s,t)=>s>.46?[t.side*(t.port?.9:1.25),1]:[t.side*(t.port?.95:1.75),.1],light:{...Xn,hg:"#3AA6DA",sh:.26}},folk:{z:[5.86,6.42],bg:{g:"#FFB81C",a:"#FFB81C",b:"#FFB81C"},road:"#FFC94E",yaw:{L:.24,P:.06},pitch:.24,cy:{L:1.15,P:1.1},box:{L:[5.6,4],P:[4.3,3.9]},stand:(s,t)=>[t.side*.5,.9],light:{...Xn,hs:"#FFF8EA",hg:"#C98F1E",sc:"#FFF3D6",rc:"#FFE9B0",rim:[.4,.24,.05],sh:.22}},rosta:{z:[7.2,7.2],bg:{g:"#94CAED",a:"#94CAED",b:"#94CAED"},road:"#7DBCE5",yaw:{L:-.16,P:0},pitch:.035,cy:{L:2.5,P:1.62},box:{L:[7.4,5.4],P:[5.4,5.3]},stand:(s,t)=>[t.side*(t.port?.55:.75),2.3],light:{...Xn,hg:"#6E9FCB",sh:.22}},riksdag:{z:[8.45,8.45],bg:{g:"#F3E7DD",a:"#CFE6F7",b:"#5DB3EA",sun:.5},road:"#0A7FCB",yaw:{L:Ne,P:Ne},pitch:{L:.06,P:.075},cy:{L:s=>St(3.55,2.62,Ve(.16,.92,s)),P:s=>St(2.75,2.35,Ve(.16,.92,s))},box:{L:s=>{let t=St(1,.74,Ve(.16,.92,s));return[10*t,8.8*t]},P:s=>{let t=St(1,.8,Ve(.16,.92,s));return[5.6*t,7.9*t]}},stand:s=>[0,St(-3.7,2.62,Ve(.05,.3,s))],light:{...Xn,hs:"#FFF9F0",hg:"#B9A79A",sc:"#FFEBCB",si:3,sd:[-3.6,4.6,-3.4],rc:"#FFFFFF",sh:.24}}},wx=s=>se((s-.6)/.311+.5,0,14)*.1348,Tx=["fx","cy","fz","yaw","pitch","dist","sx","sy","hi","si","ri","sh","sdx","sdy","sdz","night","sun","rr","rg","rb"],Hf=["g","a","b","road","hs","hg","sc","rc"],Ax={vertexShader:"varying vec2 vUv; varying vec3 vR; uniform mat4 uInv; uniform vec3 uCam; void main(){ vUv = uv; vec4 f = uInv * vec4(position.xy, 1., 1.); vR = f.xyz / f.w - uCam; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp float; varying vec2 vUv; varying vec3 vR; uniform vec3 uCam, uFocus, gA, aA, bA, rA, gB, aB, bB, rB; uniform vec4 xA, xB; uniform float uW, uT, uPx, uRoad; uniform vec4 uFade;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float roadX(float z){ float k = z / ${Ri.toFixed(1)}, i = floor(k), s = sin(3.14159265 * (k - i)); return s * s * 4.2 * (mod(i, 2.) > .5 ? -1. : 1.); }
vec3 field(vec3 d, vec3 g, vec3 a, vec3 b, vec3 rc, vec4 x){ float hy = d.y; vec3 sky = mix(a, b, smoothstep(0., .62, hy)); vec3 c;
  float w = fwidth(hy) * 1.2 + .0008; float up = smoothstep(-w, w, hy);
  vec3 gr = g; if (hy < -.0005) { vec3 p = uCam + d * (-uCam.y / hy); float dist = length(p.xz - uFocus.xz); gr *= 1. + .085 * exp(-dist * dist / 46.) ; float rx = p.x - roadX(p.z); float fw = fwidth(rx) + .002, ax = abs(rx); float far = smoothstep(70., 26., length(p.xz - uCam.xz));
      float on = smoothstep(1.42 + fw, 1.42 - fw, ax) * uRoad * x.w * (1. - smoothstep(uFade.z, uFade.w, dot(p.xz - uFocus.xz, uFade.xy))); vec3 road = rc; float edge = smoothstep(fw, -fw, abs(ax - 1.27) - .035); float dz = fract(p.z / 2.6); float fz = fwidth(p.z / 2.6) + .002; float dash = smoothstep(fw, -fw, ax - .055) * smoothstep(.0, fz, dz) * smoothstep(.52 + fz, .52, dz); road = mix(road, vec3(1.), clamp(edge * .55 + dash * .95, 0., 1.)); gr = mix(gr, road, on * far); }
  if (x.x > .01 && hy > 0.) { vec2 q = vec2(atan(d.x, -d.z), hy) * 46.; vec2 id = floor(q); vec2 f = fract(q) - .5; float r = h21(id); vec2 o = (vec2(h21(id + 3.1), h21(id + 7.7)) - .5) * .7; float st = smoothstep(.11 * r, .0, length(f - o)) * step(.80, r); st *= .65 + .35 * sin(uT * (1. + r * 3.) + r * 40.); sky += vec3(.75, .88, 1.) * st * smoothstep(.02, .20, hy) * x.x;
      float az = d.x / max(.25, -d.z); for (int i = 0; i < 2; i++) { float fi = float(i); float cv = az * (1.4 + fi * .6) + fi * 2.3; float ce = .30 + fi * .15 + .09 * sin(cv * 1.7 + uT * .10) + .05 * sin(cv * 4.1 - uT * .17); float ray = .55 + .45 * n2(vec2(cv * 7. + uT * .25, fi * 9.)); float k = hy - ce; float cur = smoothstep(-.012, .012, k) * exp(-max(k, 0.) * (7. + 5. * fi)) * ray; sky += (fi < .5 ? vec3(.10, .62, .86) : vec3(.13, .42, .95)) * cur * .42 * x.x; } }
  if (x.y > .01) { vec3 s = normalize(vec3(-.55, .26, .80)); float c0 = max(dot(d, s), 0.); sky += vec3(1., .80, .45) * (pow(c0, 26.) * .75 + pow(c0, 6.) * .30) * x.y; }
  return mix(gr, sky, up); }
void main(){ vec3 d = normalize(vR); float cv = abs(vUv.x - .5) * 2.; float k = vUv.y + .035 * cv * cv - .0175; float e = fwidth(k) * .8; float m = smoothstep(uW + e, uW - e, k); vec3 c = m > .001 ? field(d, gB, aB, bB, rB, xB) : vec3(0.); vec3 o = m < .999 ? field(d, gA, aA, bA, rA, xA) : vec3(0.); c = mix(o, c, m); c += (h21(gl_FragCoord.xy + fract(uT)) - .5) / 255. * 1.4; gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`},ml=()=>new Promise(s=>{let t=new MessageChannel;t.port1.onmessage=()=>s(),t.port2.postMessage(0)}),Gf=class{constructor(t){this.cv=t,this.low=matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4;let e=this.r=new il({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.setClearColor(0,0),e.shadowMap.enabled=!0,e.shadowMap.type=ro,e.toneMapping=po,e.toneMappingExposure=1.02,this.scene=new bs,this.cam=new Xe(30,1,.1,160),this.q=1,this.t=0,this.mode=null,this.on=!1,this.SCENES=Wn,this.vy=0,this.sp={x:0,v:0},this.off=0,this.jobb=[],this.tom=!1,this.pointer={x:0,y:0,t:-9},this.beat=null,this.beatT=0,this.hopT=-1,this.fade=1;let n=this.scene;this.hemi=new Br("#fff","#789",1.7),this.sun=new Ls("#fff",2.6),this.sun.castShadow=!0;let i=this.low?1024:2048;this.sun.shadow.mapSize.set(i,i),this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.02,this.rim=new Ls("#BFE0FF",.8),this.rim.position.set(3,3,-5),this.lamp=new Or("#FFB030",0,9,1.6),this.lamp.position.set(0,1.9,.35),n.add(this.hemi,this.sun,this.sun.target,this.rim,this.rim.target,this.lamp),this.scene.fog=new vr("#007AC9",24,62);let r=this.bu={uInv:{value:new Bt},uCam:{value:ns(0,0,0)},uFocus:{value:ns(0,0,0)},uW:{value:0},uT:{value:0},uPx:{value:1},uRoad:{value:1},uFade:{value:new re(0,1,99,100)}};for(let a of"AB"){for(let o of["g","a","b","r"])r[o+a]={value:new Pt};r["x"+a]={value:new re}}this.bg=new ce(new Ee(2,2),new Je({uniforms:r,...Ax,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.bg.frustumCulled=!1,this.bg.renderOrder=-100,n.add(this.bg),this.floor=new ce(new Ee(90,90),new Is({color:"#0F1A33",opacity:.24})),this.floor.rotation.x=-Ne/2,this.floor.receiveShadow=!0,this.floor.renderOrder=-50,n.add(this.floor),this.wall=new ce(new Ee(60,60),new Is({color:"#0F1A33",opacity:.2})),this.wall.receiveShadow=!0,this.wall.renderOrder=-50,this.wall.visible=!1,n.add(this.wall),this.env(),t.addEventListener("webglcontextrestored",()=>{this.env(),this.printed=!1,this.ex=0,this.tom=!1}),this.fx=new dl(n),this.ledges=[],this.slabs={},this.props={},this.jp={x:0,y:0,z:0,z0:0,vz:0,head:0,air:null},this.S={},this.lastT=0}env(){let t=new bs,e=new ce(new ii(10,24,16),new Je({side:Ye,vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec3 p; void main(){ float y = normalize(p).y; vec3 c = mix(vec3(.30, .42, .60), vec3(.95, .98, 1.05), smoothstep(-.5, .8, y)); gl_FragColor = vec4(c, 1.); }"}));t.add(e);let n=(r,a,o,l,c,u)=>{let h=new ce(new Ee(r,a),new en({color:new Pt(u,u,u*.97),side:Oe}));h.position.set(o,l,c),h.lookAt(0,0,0),t.add(h)};n(5,3,-4,6,4,7),n(2,6,7,2,1,4),n(6,1,0,7,-5,4);let i=new Vs(this.r);this.scene.environment=i.fromScene(t,.03).texture,i.dispose()}async load(t){let e=[["data/jakke-23713230.json",262],["data/people-34e152fb.json",126],["data/drones-d894a30c.json",25],["data/glyphs-cbc8e8d2.json",27]],n=e.reduce((_,m)=>_+m[1],0),i={},r=([_])=>If(_,m=>{i[_]=m/1024,t(Math.min(1,Object.values(i).reduce((d,S)=>d+S,0)/n))}),a=_=>Ff(Qc+_).catch(()=>null),[o,l,c,u]=await Promise.all([Promise.all(e.map(r)),a("img/logo-vit.svg"),a("img/sfp-vit.svg"),a(`img/kommunalhuset-${this.low?600:900}.webp`),document.fonts.load('800 condensed 40px "Open Sans"').catch(()=>{}),document.fonts.load('400 40px "Abril Fatface"').catch(()=>{})]),[h,f,p,v]=o;Lf(v),this.data={drones:p,people:f},Object.assign(Hn,{logo:l,sfp:c,foto:u}),await ml(),Pf(h),await ml(),this.j=new ul(h,{shells:this.low?7:12}),this.j.root.traverse(_=>_.layers.enable(1)),[this.hemi,this.sun,this.rim,this.lamp].forEach(_=>_.layers.enable(1)),this.scene.add(this.j.root),this.r.compile(this.j.root,this.cam,this.scene),this.loaded=!0}*steg(t){let e={low:this.low,data:this.data,lamp:this.lamp},n={},i=this.world=new ie;i.visible=!1;for(let[r,a]of[["affisch","poster"],["pedersore","pedersore"],["mynt","coin"],["byra","letters"],["forsvar","drones"],["ai","robots"],["rosta","signs"],["riksdag","parliament"]])yield,n[r]=lh[a](e);yield,this.crowd=new fl(this.data.people,this.low?22:38),n.folk={group:this.crowd.group,update(){}};for(let r of["affisch","pedersore","mynt","byra","forsvar","ai","rosta","riksdag","folk"]){i.add(n[r].group),n[r].group.visible=!1;let a=Wn[r].z[0]*Ri;["mynt","folk"].includes(r)||n[r].group.position.set(Gn(a),0,a)}n.riksdag.group.position.z+=5.2,this.scene.add(i),this.crowd.items.forEach((r,a)=>{let o=Math.floor(a/5),l=a%5;r.lx=(l-2)*.98+(r.k-.5)*.5,r.lz=-1.75-o*1.12-l*37%5*.13,r.sx=(a%2?1:-1)*(8.5+r.k*2.5),r.nr=a,r.j=a/this.crowd.items.length;let c=a%3;r.px=(a%2?1:-1)*(1.25+a*7%19/19*5.4),r.pz=-3.3+c*1.15+a*13%7*.15}),yield,this.sets=n,this.setTexts(this.texts||t)}build(t){if(!this.sets)for(this.bygge=this.bygge||this.steg(t);!this.bygge.next().done;);}async forbered(t,e=()=>{}){if(this.varm)return;this.varm=!0,this.bygge=this.bygge||this.steg(t);let n=0;for(;!this.sets&&!this.bygge.next().done;)e(Math.min(1,++n/11)*.5),await ml();await this.redo(),e(.7);let i=[...[...this.world.children,this.fx.dustP.m,this.fx.sparkP.m,this.fx.confP.m].map(r=>()=>this.varma(r)),()=>this.varmaTryck()];n=0;for(let r of i)this.on?await new Promise(a=>this.jobb.push(()=>{r(),a()})):r(),e(.7+.3*++n/i.length),await ml()}redo(){return Promise.race([this.r.compileAsync(this.scene,this.cam),new Promise(t=>setTimeout(t,6e3))])}varma(t){let e=this.r,n=[],i=[],r=c=>{c.visible||(n.push([c,!1]),c.visible=!0)},a=this.world;r(a);let o=this.j.root,l=o.visible;this.jvarm&&(o.visible=!1),this.jvarm=!0;for(let c of a.children)c!==t&&c.visible&&(n.push([c,!0]),c.visible=!1);t.traverse(c=>{r(c),c.frustumCulled&&(i.push(c),c.frustumCulled=!1)}),e.setScissorTest(!0),e.setScissor(0,0,1,1),e.render(this.scene,this.cam),e.setScissorTest(!1),n.forEach(([c,u])=>{c.visible=u}),i.forEach(c=>{c.frustumCulled=!0}),o.visible=l,this.tom=!1}varmaTryck(){let t=this.j.root.position.clone(),e=this.j.root.rotation.clone(),n=this.j.look.p.clone(),i=this.j.root.visible,r=this.world.visible,a=this.j.mesh.castShadow;this.world.visible=!0,this.printStill(this.t,0),this.printed=!1,this.world.visible=r,this.j.root.visible=i,this.j.mesh.castShadow=a,this.j.root.position.copy(t),this.j.root.rotation.copy(e),this.j.look.p.copy(n)}setTexts(t){if(this.sets){this.txt=t;{let e=this.els?this.els.findIndex(i=>i.dataset.scene==="byra"):3,n=this.port?e%2?1:-1:this.els&&this.els[e]&&this.els[e].dataset.side==="right"?1:-1;this.sets.byra.build(t.wall,this.port?.98:1.42,n*(this.port?.55:.95),2.55)}this.wallP=this.port,this.sets.rosta.texts(t.signs),this.sets.pedersore.city(t.hki)}}size(){let t=this.W=this.cv.clientWidth,e=this.H=this.cv.clientHeight;if(!t||!e)return;this.vh=Math.min(innerHeight,e-2*this.off);let n=this.low?1.75:2;this.pr=Math.max(.6,Math.min(devicePixelRatio||1,n,Math.sqrt(Mx[this.low?"low":"hog"]/(t*e)))*this.q),this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.port=t/(e-2*this.off)<1.02,this.tom=!1,this.sets&&this.wallP!==this.port&&this.setTexts(this.txt),this.measure()}measure(){let t=scrollY,e=n=>n.getBoundingClientRect().top+t;this.mode==="road"&&(this.secs=this.els.map(n=>({e:n,k:n.dataset.scene,a:e(n),h:n.offsetHeight,side:n.dataset.side==="right"?1:-1})));for(let n of this.ledges){let i=n.el.getBoundingClientRect();n.x=i.left+i.width/2,n.y=i.bottom+t,n.w=i.width}}duk(t){this.cv.classList.toggle("foljer",t==="shelf"),this.off=t==="shelf"?Sx:0,t==="road"&&(this.cv.style.transform="")}road(t,e){this.clearLedges(),this.mode="road",this.duk("road"),this.els=t,this.build(e),this.world.visible=this.bg.visible=this.floor.visible=!0,this.wall.visible=!1,this.scene.fog.near=24,this.scene.fog.far=62,this.cam.fov=30,this.cam.near=.1,this.cam.far=160,this.ex=0,this.size(),this.vy=this.sp.x=scrollY,this.sp.v=0;let n=this.state(this.vy);this.jp.air=null,this.jp.y=0,this.jp.ride=0,this.jp.z=n.jz,this.jp.vz=0,this.j.speed=0,scrollY<innerHeight*.4&&!this.sets.affisch.done?this.intro=0:(this.intro=null,this.sets.affisch.snap()),this.snap=!0,this.j.root.visible=!0,this.j.mesh.castShadow=!0,this.j.root.scale.setScalar(1)}shelf(t){this.clearLedges(),this.mode="shelf",this.duk("shelf"),this.lamp.intensity=0,this.j.root.visible=!0,this.j.mesh.castShadow=!0,this.world&&(this.world.visible=!1),this.bg.visible=this.floor.visible=!1,this.wall.visible=!0,this.cam.fov=13,this.ex=0,this.scene.fog.near=900,this.scene.fog.far=1e3,this.intro=null;let e={};this.tra=this.tra||Ge({roughness:.55});for(let n of t){let i=new ie,r=n.color||Lt.blue;this.slabs[r]=this.slabs[r]||ue([Q(pe(1.75,.17,1.02,.075,3),r,new Bt().makeTranslation(0,-.085,0)),Q(pe(.12,.3,.5,.05,2),r,new Bt().makeTranslation(-.52,-.27,-.2)),Q(pe(.12,.3,.5,.05,2),r,new Bt().makeTranslation(.52,-.27,-.2))]);let a=Zt(this.slabs[r],this.tra);i.add(a);let o=null;if(n.prop&&(e[n.prop]=(e[n.prop]||0)+1,o=this.rekvisita(n.prop,e[n.prop]),o)){o.o.position.x+=-n.side*.5,o.o.position.z+=-.1;let l=new ie;l.add(o.o),i.add(l)}i.rotation.x=.15,this.scene.add(i),this.ledges.push({...n,g:i,p:o,sl:a,bob:0})}this.size(),this.cur=-1,this.jp.air=null,this.vy=scrollY,this.dropIn=!0,this.setLight(Xn,.2)}clearLedges(){for(let t of this.ledges)this.scene.remove(t.g);this.ledges=[]}rekvisita(t,e){let n=t+e;if(!(n in this.props)){let r=oh(t,this);this.props[n]=r&&{p:r,x:r.o.position.x,z:r.o.position.z}}let i=this.props[n];return i?(i.p.o.position.x=i.x,i.p.o.position.z=i.z,i.p):null}setLight(t){this.hemi.color.set(t.hs),this.hemi.groundColor.set("#B9CCE2"),this.hemi.intensity=1.9,this.sun.color.set(t.sc),this.sun.intensity=2.5,this.rim.color.set(t.rc),this.rim.intensity=.7,this.j.u.rim.value.setRGB(.1,.2,.36)}locate(t){let e=this.secs,n=this.vh,i=e.length-1;for(let o=0;o<e.length;o++)if(t<e[o].a+e[o].h-0){i=o;break}let r=e[i],a=Math.max(1,r.h-n);return t<=r.a+a?{i,p:se((t-r.a)/a,0,1),tau:0}:i<e.length-1?{i,p:1,tau:se((t-r.a-a)/n,0,1)}:{i,p:1,tau:0}}one(t,e){let n=this.secs[t],i=Wn[n.k],r=this.port?"P":"L",a=x=>{let T=typeof x=="object"&&!Array.isArray(x)?x[r]:x;return typeof T=="function"?T(e):T},o=Math.tan(this.cam.fov*Ne/360),l=this.W/this.H,c=this.vh/this.H,[u,h]=a(i.box),f=this.port?.97:.54,p=(this.port?.47:.86)*c,v=Math.max(h/(p*2*o),u/(f*l*2*o)),_=St(i.z[0],i.z[1],e)*Ri,m=i.light,d=this.port?0:n.side,S=a(i.yaw)*(d===0||n.k==="riksdag"?1:-d),y={fx:Gn(_),cy:a(i.cy),fz:_,yaw:n.k==="riksdag"?Ne-d*.3:S,pitch:a(i.pitch),dist:v,sx:this.port?.5:.5-n.side*.215,sy:(this.port?.285:.53)*c,hi:m.hi,si:m.si,ri:m.ri,sh:m.sh,sdx:m.sd[0]*(d||-1)*-1,sdy:m.sd[1],sdz:m.sd[2],night:i.bg.night||0,sun:i.bg.sun||0,rr:m.rim[0],rg:m.rim[1],rb:m.rim[2],g:i.bg.g,a:i.bg.a,b:i.bg.b,road:i.road,hs:m.hs,hg:m.hg,sc:m.sc,rc:m.rc};return n.k==="riksdag"&&(y.sx=this.port?.5:.5-n.side*.23),n.k==="affisch"&&!this.port&&(y.sx=.738),y}stand(t,e){let n=this.secs[t],i=Wn[n.k],r=St(i.z[0],i.z[1],e)*Ri,a={port:this.port,side:this.port?t%2?1:-1:n.side},[o,l]=i.stand(e,a);return{x:o,z:r+l,fx:Gn(r),fz:r}}state(t){let e=this.locate(t),n=this.stand(e.i,e.p);if(!e.tau)return{...e,jz:n.z,jdx:n.x};let i=this.stand(e.i+1,0),r=Ve(.02,.9,e.tau);return{...e,jz:St(n.z,i.z,r),jdx:St(n.x,i.x,r)*(1-.8*Math.sin(Ne*r))}}step(t){this.t+=t;let e=this.t;if(!this.loaded||!this.mode)return;if(this.jobb.length&&this.jobb.shift()(),this.mode==="road"?this.stepRoad(t,e):this.stepShelf(t,e),this.fx.update(t),this.fx.shake>0){let i=this.fx.shake*this.fx.shake*.07;this.cam.position.x+=Math.sin(e*71)*i,this.cam.position.y+=Math.sin(e*93+1)*i}let n=this.mode==="road"||this.syns||this.fx.lever;(n||!this.tom)&&this.r.render(this.scene,this.cam),this.tom=!n}stepRoad(t,e){let n=scrollY,i=this.vh*1.6,r=this.sp;this.snap?(r.x=n,r.v=0):yx(r,n,15,t),Math.abs(n-r.x)>i&&(r.x=n-Math.sign(n-r.x)*i),Math.abs(n-r.x)<.05&&Math.abs(r.v)<1&&(r.x=n,r.v=0),this.vy=r.x;let a=this.state(this.vy),o=this.locate(n),l=this.one(a.i,a.p),c=a.tau?this.one(a.i+1,0):null,u=c?bx(a.tau):0,h=this.c||(this.c={});for(let M of Tx)h[M]=c?St(l[M],c[M],u):l[M];if(c&&this.secs[a.i+1].k==="riksdag"){let M=Ve(.1,.95,a.tau);h.yaw=St(l.yaw,c.yaw,M),h.dist=St(l.dist,c.dist,M)+Math.sin(Ne*M)*3}for(let M of Hf)h[M]=(h[M]instanceof Pt?h[M]:new Pt).set(l[M]);if(c)for(let M of Hf)h[M].lerp(ch.set(c[M]),u);c&&(h.fx=Gn(h.fz));let f=Math.sin(e*.35)*.018,p=this.cam,v=Math.cos(h.pitch),_=this.port?0:se(this.pointer.x,-1,1)*.035,m=this.port?0:se(this.pointer.y,-1,1)*.018,d=h.yaw+f+_,S=h.pitch+Math.sin(e*.27)*.006+m;p.position.set(h.fx+Math.sin(d)*Math.cos(S)*h.dist,Math.max(.35,h.cy+Math.sin(S)*h.dist),h.fz+Math.cos(d)*Math.cos(S)*h.dist),p.lookAt(h.fx,h.cy,h.fz),p.setViewOffset(this.W,this.H,(.5-h.sx)*this.W,(.5-h.sy)*this.H,this.W,this.H),p.updateMatrixWorld(!0);let y=this.bu,x=this.secs[o.i],T=o.tau?this.secs[o.i+1]:x,b=(M,A)=>{let D=Wn[A.k],P=D.bg;y["g"+M].value.set(P.g),y["a"+M].value.set(P.a),y["b"+M].value.set(P.b),y["r"+M].value.set(D.road),y["x"+M].value.set(P.night||0,P.sun||0,0,A.k==="affisch"?.9:1)};b("A",x),b("B",T);let R=this.vh/this.H;y.uW.value=o.tau?1-R+o.tau*R:-1,y.uInv.value.multiplyMatrices(p.matrixWorld,p.projectionMatrixInverse),y.uCam.value.copy(p.position),y.uFocus.value.set(h.fx,0,h.fz),y.uT.value=e,y.uFade.value.set(Math.sin(h.yaw),Math.cos(h.yaw),this.port?.2:30,this.port?h.dist*.17:40),this.scene.fog.color.copy(o.tau>.5?ch.set(Wn[T.k].bg.a):ch.set(Wn[x.k].bg.a)),this.scene.fog.near=h.dist+11,this.scene.fog.far=h.dist+33,this.hemi.color.copy(h.hs),this.hemi.groundColor.copy(h.hg),this.hemi.intensity=h.hi,this.sun.color.copy(h.sc),this.sun.intensity=h.si,this.rim.color.copy(h.rc),this.rim.intensity=h.ri,this.floor.material.opacity=h.sh,this.j.u.rim.value.setRGB(h.rr,h.rg,h.rb),this.floor.position.set(h.fx,.003,h.fz);let E=se(h.dist*.58,5,13);this.sun.target.position.set(h.fx,1,h.fz),this.sun.position.set(h.fx+h.sdx*4,1+h.sdy*4,h.fz+h.sdz*4);let g=this.sun.shadow.camera;Math.abs((this.ex||0)-E)>.4&&(this.ex=E,Object.assign(g,{left:-E,right:E,top:E,bottom:-E,near:1,far:52}),g.updateProjectionMatrix()),this.rim.position.set(h.fx-Math.sin(d)*5+3,4,h.fz-Math.cos(d)*6),this.rim.target.position.set(h.fx,1,h.fz),this.runJakke(t,e,a,h),this.runSets(t,e,a,h),this.snap=!1}runSets(t,e,n,i){let r=(i.fz-(this.pz??i.fz))/Math.max(t,.001);this.pz=i.fz;let a=this.S;Object.assign(a,{port:this.port,fx3:this.fx,vz:r,pxh:this.r.domElement.height/(2*Math.tan(this.cam.fov*Ne/360)),night:i.night}),a.lookUp||(a.lookUp=ns(0,4,0)),this.secs.forEach((o,l)=>{let c=this.sets[o.k];if(!c)return;let u=l===n.i||l===n.i+1&&n.tau>0||l===n.i-1&&n.p<.35&&!n.tau&&!["forsvar","riksdag"].includes(this.secs[n.i].k);if(o.k!=="folk"&&(c.group.visible=u),!u&&o.k==="affisch"&&(this.lamp.intensity=0),!u&&o.k!=="folk")return;let h=l<n.i?1:l===n.i?n.p:0,f=this.stand(l,h);a.fx=f.fx,a.fz=f.fz,a.jx=f.fx+f.x,a.jz=f.z,a.side=this.port?l%2?1:-1:o.side,a.enter=l<=n.i?1:l===n.i+1?n.tau:0,a.onBtn=!this.jp.air&&Math.hypot(this.jp.x-a.jx,this.jp.z-a.jz)<.45&&this.jp.y>.1,c.update(h,t,e,a)}),this.runCrowd(t,e,n)}runCrowd(t,e,n){let i=this.secs.findIndex(d=>d.k==="folk"),r=this.secs.findIndex(d=>d.k==="riksdag"),a=i>=0&&(n.i>=i||n.i===i-1&&n.tau>0),o=this.crowd.group;if(o.visible=a,!a)return;let l=n.i>i?1:n.i===i?n.p:0,c=n.i>=i?1:n.tau,u=se(c*.22+l*1.05,0,1.2),h=r<0?0:n.i>=r?1:n.i===r-1?n.tau:0,f=this.jp,p=Wn.riksdag.z[0]*Ri,v=Gn(p),_=Math.abs(f.vz);this.cr=ye(this.cr??0,Ve(.3,2.5,_)*(h>.98?0:1),6,t);let m=this.crowd.u;m.uRun.value=Math.max(this.cr,l<1&&u<1.02?.55:0),m.uPh.value+=t*(1.5+_*.1)*(f.vz<-.2?-1:1),m.uCheer.value=ye(m.uCheer.value,h>.8?1:l>.8&&h<.05&&n.i===i?.35:0,4,t),m.uT.value=e;for(let d of this.crowd.items){let S=Ve(d.j*.78,d.j*.78+.24,u),y=f.z+d.lz*(this.port?.86:1),x=Gn(y)+d.lx*(this.port?.72:1),T=d.nr%3===0,b=Wn.folk.z[0]*Ri+(T?-16-d.k*10:3-d.k*12),R=Gn(b)+(T?d.lx:this.port?d.sx:-this.secs[i].side*Math.abs(d.sx)),E=St(R,x,S),g=St(b,y,S),M=S<.97?St(Math.atan2(x-R,y-b),0,Ve(.75,.97,S)):0,A=0;if(f.vz<-.6&&S>.97&&(M=Ne),h>0){let D=Ve(d.k*.35,.65+d.k*.35,h),P=this.port?0:-this.secs[r].side,F=d.px*P>0,N=v+(this.port?d.px*.52:F?d.px*.66:d.px-.31*(2.62-d.pz)*P),B=p+d.pz;E=St(E,N,D),g=St(g,B,D),M=St(M,Ne+(d.k-.5)*.5,Ve(.75,1,D))}this.crowd.set(d,E,A,g,M)}this.crowd.flush()}runJakke(t,e,n,i){let r=this.jp,a=this.j;if(this.intro!=null){if(this.introStep(t,e,n))return}else this.printed||this.printStill(e);this.snap&&(r.z=n.jz);let o=n.jz-r.z;Math.abs(o)>26&&(r.z=n.jz-Math.sign(o)*26);let c=se(o*5.2,-27,27);r.vz=ye(r.vz,c,9,t),Math.abs(o)<.015&&Math.abs(r.vz)<.12?(r.vz=0,r.z=n.jz):r.z+=r.vz*t;let u=this.sideAt(r.z,n),h=r.x;r.x=Gn(r.z)+u;let f=this.snap?0:se((r.x-h)/Math.max(t,.001),-16,16),p=Math.hypot(r.vz,f),v=this.secs[n.i].k,_=Math.hypot(n.jz-r.z)<.5,m=0;v==="mynt"&&_&&this.sets.mynt.st.top&&(m=this.sets.mynt.st.top),v==="ai"&&_&&n.p>.46&&(m=this.sets.ai.st.top);let d=Wn.riksdag.z[0]*Ri,S=r.z>d+.4;S&&(m=wx(r.z-d)),!r.air&&!S&&Math.abs(m-r.y)>.1&&this.jp.up!==1&&this.jump(r.y,m,m>r.y?.62:.35,.5),r.up=S?1:0,r.air||(r.y=ye(r.y,m,30,t)),v==="riksdag"&&S&&p<.6&&!this.fin?(this.fin=!0,this.fx.confetti(r.x,r.y+2.6,r.z-.6,190,7)):v!=="riksdag"&&(this.fin=!1);let y=this.cam.position.x-r.x,x=this.cam.position.z-r.z,T=Math.atan2(y,x),b=T;p>.55?b=Math.atan2(f,r.vz):this.beat&&this.pointing()&&(b=T+(this.port?0:this.beatSide()*.3)),r.head+=Vf(b-r.head)*(1-Math.exp(-(p>.55?12:8)*t)),a.speed=p>.12?p:0;let R=(this.ps||0)-p;this.ps=ye(this.ps||0,p,16,t),this.bk=ye(this.bk||0,R>2.2&&p>.8&&Math.abs(o)<2.2?1:0,R>2.2?14:6,t),a.brake=this.bk,this.bk>.35&&Math.random()<.5&&this.fx.dust(r.x,0,r.z+.2,1,.9),a.run>.8&&p>6&&Math.random()<t*9&&this.fx.dust(r.x,0,r.z-.15*Math.sign(r.vz),1,.65),this.airStep(t),a.root.position.set(r.x,r.y,r.z),a.root.rotation.set(0,r.head,0),this.gesture(t,e,n,p),a.update(t,e)}sideAt(t,e){let n=this.secs,i=this.stand(e.i,e.p);if(e.tau){let r=this.stand(e.i+1,0),a=se((t-i.z)/(r.z-i.z||1),0,1);return St(i.x,r.x,Ve(0,1,a))*(1-.8*Math.sin(Ne*a))}if(t<i.z-1.2&&e.i>0){let r=this.stand(e.i-1,1),a=se((t-r.z)/(i.z-r.z||1),0,1);return St(r.x,i.x,Ve(0,1,a))*(1-.8*Math.sin(Ne*a))}return this.dx=ye(this.dx??i.x,i.x,6,.016),Math.abs(t-i.z)<1.2?this.dx:i.x}jump(t,e,n,i,r){this.jp.air={t:0,y0:t,y1:e,h:n,dur:i,...r}}airStep(t){let e=this.jp,n=e.air,i=this.j;if(!n){this.land=Math.max(0,(this.land||0)-t*4.2),i.crouch=Math.sin(se(this.land,0,1)*Ne*.5)*.42,i.air=ye(i.air,0,16,t);return}n.t+=t/n.dur;let r=se(n.t,0,1);n.x1!==void 0&&(e.x=St(n.x0,n.x1,r),e.z=St(n.z0,n.z1,r)),e.y=St(n.y0,n.y1,r)+4*n.h*r*(1-r),i.air=ye(i.air,Math.sin(Ne*r)>.25?1:0,18,t),i.crouch=0,r>=1&&(e.air=null,e.y=n.y1,this.land=1,this.fx.dust(e.x,e.y,e.z,7,.95),n.done&&n.done())}setBeat(t){this.beat!==t&&(this.beat=t,this.beatT=0)}pointing(){let t=this.beatT;return t<4.2||t>9.5&&(t-9.5)%9<3.4}beatSide(){let t=this.beat&&this.beat.getBoundingClientRect();if(!t)return 0;vn.copy(this.j.root.position),vn.y+=1.2,vn.project(this.cam);let e=(vn.x*.5+.5)*this.W;return(t.left+t.right)/2<e?-1:1}target(t,e){let n=t.getBoundingClientRect(),i=this.j.root.position,r=this.beatSide(),a=this.port&&this.mode==="road";vn.set(i.x,i.y+1.25,i.z).project(this.cam);let o=(vn.x*.5+.5)*this.W,l=r<0?Math.min(n.right,o-60):Math.max(n.left,o+60),c=se(n.top+this.off+Math.min(n.height*.5,60),0,this.H);if(a||n.left<o&&n.right>o){let h=se(this.W*.34,100,210);l=se(o+((n.left+Math.min(n.right,n.left+this.W*.7))/2>o?h:-h),n.left+10,n.right),c=n.top+this.off+16}e.set(l/this.W*2-1,-(c/this.H*2-1),.5).unproject(this.cam).sub(this.cam.position).normalize(),this.cam.getWorldDirection(es),vn.set(i.x,i.y+1.25,i.z).sub(this.cam.position);let u=(vn.dot(es)-.55)/e.dot(es);return e.multiplyScalar(u).add(this.cam.position)}gesture(t,e,n,i){let r=this.j;this.beatT+=t;let a=i<1.6&&!this.jp.air,o=n?this.secs[n.i].k:"",l=this.t-this.pointer.t<2.5&&this.pointer.fine,c=vl.copy(this.cam.position);if(l&&(c=vl.set(this.pointer.x,-this.pointer.y*this.vh/this.H,.5).unproject(this.cam)),r.waveGoal=0,r.cheerGoal=0,r.pose.rideGoal=0,r.browUp=ye(r.browUp,0,5,t),this.waveT>0?(this.waveT-=t,r.waveGoal=1,r.relaxArms()):this.cheerT>0?(this.cheerT-=t,r.cheerGoal=1,r.relaxArms(),!this.jp.air&&this.cheerT>.5&&Math.sin(e*7)>.93&&this.jump(this.jp.y,this.jp.y,.26,.42)):o==="riksdag"&&n.p>.24&&!n.tau&&a&&(r.cheerGoal=n.p<.72||this.beatT%9>5.5?1:0,r.cheerGoal&&r.relaxArms()),!(r.waveGoal||r.cheerGoal))if(o==="forsvar"&&a&&this.S.lookUp&&(this.beatT<2.6||this.beatT>7&&this.beatT%10<3)){let u=this.S.lookUp.x<this.jp.x?-1:1,h=Math.cos(this.jp.head)>0;r.aim(u>0===h?"L":"R",this.S.lookUp,1),r.aim(u>0===h?"R":"L",this.S.lookUp,0),c=this.S.lookUp,r.browUp=ye(r.browUp,1,6,t)}else if(this.beat&&(a||i<9.5&&!this.jp.air&&this.beatT<2.6)&&this.pointing()){this.target(this.beat,gl);let u=this.beatSide(),h=Math.sin(this.jp.head-this.camYaw())*0+u>0;r.aim(h?"L":"R",gl,1),r.aim(h?"R":"L",gl,0);let f=this.beatT%9.5;c=f<1.5||f>2.9&&f<3.7?gl:vl,this.beatT<1.2&&(r.browUp=ye(r.browUp,1,8,t))}else r.relaxArms();i>2.2&&(c=vl.set(this.jp.x+Math.sin(this.jp.head)*6,this.jp.y+1.45,this.jp.z+Math.cos(this.jp.head)*6)),r.look.p.lerp(c,1-Math.exp(-14*t)),r.look.w=1,r.smileJaw=ye(r.smileJaw,this.jp.air||r.cheerGoal?1:0,9,t)}camYaw(){return Math.atan2(this.cam.position.x-this.jp.x,this.cam.position.z-this.jp.z)}introStep(t,e,n){let i=this.sets.affisch,r=this.jp,a=this.j,o=this.stand(0,0),l=scrollY>this.vh*.45;this.intro+=t;let c=this.intro,u=Gn(0);return c<1.7&&!l?(a.root.visible=!0,r.x=u,r.y=.55,r.z=-.42,r.head=0,a.root.position.set(r.x,r.y,r.z),a.root.rotation.set(0,0,0),a.speed=0,a.relaxArms(),a.look.p.set(this.cam.position.x*(c>.7?1:0)+Math.sin(c*5)*.4,1.9,this.cam.position.z),a.browUp=c>1?1:0,a.crouch=ye(a.crouch,c>1.35?.35:0,12,t),a.waveGoal=0,a.update(t,e),this.print(),a.root.visible=!1,!0):(i.done||(this.printed||this.printStill(e),i.burst(),a.root.visible=!0,a.mesh.castShadow=!0,r.y=.55,r.z=-.1,this.fx.impact(.75),this.jump(.55,0,.85,.78,{x0:u,x1:u+o.x*.6,z0:-.1,z1:o.z,done:()=>{this.fx.impact(.45),this.introW=0}}),r.air.t=.06),r.air&&r.air.x1!==void 0?(this.airStep(t),r.head=0,a.speed=0,a.root.position.set(r.x,r.y,r.z),a.root.rotation.set(0,0,0),a.look.p.copy(this.cam.position),a.smileJaw=1,a.relaxArms(),a.update(t,e),!0):(this.intro=null,r.z=o.z,r.vz=0,this.dx=o.x*.6,l||(this.waveT=2),!1))}print(){let t=this.j,e=this.floor.visible,n=this.bg.visible;t.mesh.castShadow=!1,this.scene.updateMatrixWorld(!0),this.floor.visible=this.bg.visible=!1,this.sets.affisch.print(this.r,this.scene),this.floor.visible=e,this.bg.visible=n,this.printed=!0}printStill(t,e=.05){let n=this.j,i=Gn(0),r=this.sets.affisch.group.visible;this.sets.affisch.group.visible=!0,n.root.visible=!0,n.root.position.set(i,.55,-.42),n.root.rotation.set(0,0,0),n.speed=0,n.relaxArms(),n.look.p.set(i,1.9,9),n.update(e,t),this.print(),n.mesh.castShadow=!0,this.sets.affisch.group.visible=r}stepShelf(t,e){let n=this.W,i=this.H,r=this.k=this.port||n<900?se(n*.165,58,92):se(n*.094,100,140),a=scrollY,o=a-this.off,l=i/(2*r*Math.tan(this.cam.fov*Ne/360)),c=this.cam,u=this.jp,h=this.j;this.cv.style.transform=`translate3d(0,${o}px,0)`,this.dropIn&&(this.y0=o),o!==this.y0&&(this.fx.flytta((o-this.y0)/r),this.y0=o),c.clearViewOffset(),c.position.set(0,0,l),c.lookAt(0,0,0),c.near=l-8,c.far=l+8,c.updateProjectionMatrix(),c.updateMatrixWorld(!0);let f=g=>(g-n/2)/r,p=g=>-(g-o-i/2)/r;this.wall.position.set(0,0,-.52),this.sun.position.set(-3.4,6.2,7),this.sun.target.position.set(0,0,0);let v=Math.max(n,i)/r*.56+.5;if(Math.abs((this.ex||0)-v)>.3){this.ex=v;let g=this.sun.shadow.camera;Object.assign(g,{left:-v,right:v,top:v,bottom:-v,near:.5,far:24}),g.updateProjectionMatrix()}this.rim.position.set(3,3,-4),this.rim.target.position.set(0,0,0);let _=-1,m=1e9;if(this.syns=!1,this.ledges.forEach((g,M)=>{g.sy=g.y-a,g.g.position.set(f(g.x),p(g.y),0),g.bob=ye(g.bob,0,7,t),g.g.position.y-=g.bob*.1,g.g.scale.setScalar(this.port?.92:1),g.g.visible=g.sy>-200&&g.sy<i+340,g.g.visible&&(this.syns=!0),g.p&&g.p.tick&&g.g.visible&&g.p.tick(e);let A=Math.abs(g.sy-this.vh*(this.port?.46:.6))*(M===this.cur?.72:1);A<m&&(m=A,_=M)}),!this.ledges.length)return;let d=this.force??-1;d>=0&&this.ledges[d]&&(_=d);let S=g=>({x:g.x+g.side*(g.prop?30/100*r:0),y:g.y});if(this.dropIn){this.dropIn=!1,this.cur=_;let g=S(this.ledges[_]);this.pg={...g},this.la={t:-.12,x0:g.x,y0:a-260,x1:g.x,y1:g.y,h:0,dur:.62,to:_}}if(!this.la&&_!==this.cur){let g=S(this.ledges[_]),M=this.pg,A=g.y-M.y,D=Math.hypot(g.x-M.x,A)/r;this.la={t:0,x0:M.x,y0:M.y,x1:g.x,y1:g.y,h:(A>0?.55:.9)*r,dur:se(.4+D*.055,.46,.95),to:_},this.cur=_,this.setBeat(null),this.j.crouch=.5}let y=0;if(this.la){let g=this.la,M=S(this.ledges[g.to]);g.x1=M.x,g.y1=M.y,g.t+=t/g.dur;let A=se(g.t,0,1),D=g.y1>g.y0&&g.h?St(A,A*A,.55):A*A*(g.h,1);if(this.pg.x=St(g.x0,g.x1,A),this.pg.y=St(g.y0,g.y1,g.h?D:A*A)-4*g.h*A*(1-A)*(g.h?1:0),y=g.x1-g.x0,h.air=ye(h.air,A<.9?1:0,18,t),g.t>=1){this.la=null,this.pg=M,this.land=1;let P=this.ledges[g.to];P.bob=1,this.fx.dust(f(M.x),p(M.y)+.02,.15,7,.8),this.setBeat(P.target),this.beatT=0}}else{let g=S(this.ledges[this.cur]);this.pg={...g},this.land=Math.max(0,(this.land||0)-t*4.2),h.crouch=Math.sin(se(this.land,0,1)*Ne*.5)*.42,h.air=ye(h.air,this.hop?1:0,16,t),this.hopT>=0&&(this.hopT+=t/.5,this.hopT>=1&&(this.hopT=-1,this.land=.8,this.fx.dust(u.x,u.y,.15,5,.7)))}let x=this.ledges[this.cur],T=this.hopT>=0?4*.34*this.hopT*(1-this.hopT):0;this.pg.y-a>-60&&this.pg.y-a<i+2.3*r&&(this.syns=!0),u.x=f(this.pg.x),u.y=p(this.pg.y)+T-(this.la?0:x.bob*.1),u.z=.1;let b=this.la?se(y*.01,-1.1,1.1):this.beat&&this.pointing()?this.beatSide()*.34:0;u.head+=Vf(b-u.head)*(1-Math.exp(-9*t)),h.root.position.set(u.x,u.y,u.z),h.root.rotation.set(.15,u.head,0,"XYZ");let R=this.port?.92:1;h.root.scale.setScalar(R),h.speed=0,h.brake=0;let E=u.air;u.air=this.la?{}:null,this.gesture(t,e,null,0),u.air=E,h.update(t,e)}wave(t=1.8){this.waveT=t}celebrate(t=3){this.cheerT=t,this.mode==="shelf"?this.fx.confetti(this.jp.x,this.jp.y+1.2,.4,130,2.4):this.fx.confetti(this.jp.x,3,this.jp.z,160,7)}poke(t,e){if(!this.loaded||!this.mode||this.intro!=null)return!1;e+=this.off,vn.copy(this.j.root.position),vn.y+=.95,vn.project(this.cam);let n=(vn.x*.5+.5)*this.W,i=(-vn.y*.5+.5)*this.H;es.copy(this.j.root.position),es.y+=1.9,es.project(this.cam);let r=Math.abs(i-(-es.y*.5+.5)*this.H);return Math.abs(t-n)>r*.62||Math.abs(e-i)>r*1.15?!1:(this.wave(1.6),this.mode==="shelf"?this.hopT<0&&!this.la&&(this.hopT=0):this.jp.air||this.jump(this.jp.y,this.jp.y,.42,.5),!0)}start(){if(this.on)return;this.on=!0,this.tom=!1;let t=performance.now(),e=0,n=0,i=r=>{if(!this.on)return;if(this.raf=requestAnimationFrame(i),document.hidden){t=r;return}let a=Math.min(.05,(r-t)/1e3);if(e+=r-t,t=r,this.fore&&this.fore(),this.step(a),++n===45){let o=e/n;e=0,n=0,this.t>3&&!this.fixed&&this.tune(o)}};this.raf=requestAnimationFrame(i)}tune(t){let e=this.try;if(e)if(this.try=null,t>e.ms*.88){if(this.miss=(this.miss||0)+1,this.miss>=2){this.q=1,this.fixed=!0,this.size();return}}else this.miss=0;t>20.5&&this.q>.5?(this.try={ms:t},this.q*=.82,this.size()):t<17.6&&this.q<1&&!this.up&&(this.up=!0,this.q=Math.min(1,this.q*1.1),this.size())}stop(){this.on=!1,cancelAnimationFrame(this.raf)}},ch=new Pt,vn=ns(0,0,0),es=ns(0,0,0),gl=ns(0,0,0),vl=ns(0,0,0);export{Wn as SCENES,Gf as Stage};
