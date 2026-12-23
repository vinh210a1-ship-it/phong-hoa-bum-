(function(){
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
let e=1e3,t=1001,n=1002,r=1003,i=1006,a=1008,o=1009,s=1012,c=1014,l=1015,u=1016,d=1017,f=1018,p=1020,m=1023,h=1026,g=1027,_=1028,v=1029,y=1030,b=1031,x=1033,S=2300,C=2301,w=2302,T=2303,E=2400,D=2401,O=2402,k=3201,A=`srgb`,j=`srgb-linear`,M=`linear`,N=`srgb`,P=7680,ee=35044,F=35048,I=2e3;function L(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function te(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function R(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ne(){let e=R(`canvas`);return e.style.display=`block`,e}let re={};function ie(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ae(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=ae(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=ae(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function oe(...e){let t=e.join(` `);t in re||(re[t]=!0,z(...e))}function se(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}let ce={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};var le=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let V=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ue=1234567,de=Math.PI/180,fe=180/Math.PI;function pe(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(V[e&255]+V[e>>8&255]+V[e>>16&255]+V[e>>24&255]+`-`+V[t&255]+V[t>>8&255]+`-`+V[t>>16&15|64]+V[t>>24&255]+`-`+V[n&63|128]+V[n>>8&255]+`-`+V[n>>16&255]+V[n>>24&255]+V[r&255]+V[r>>8&255]+V[r>>16&255]+V[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function me(e,t){return(e%t+t)%t}function he(e,t,n){return(1-n)*e+n*t}function ge(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function _e(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function et(e,t){if(t.constructor===Float32Array)return e;let n=_e(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function tt(e,t){if(t.constructor===Float32Array)return e;let n=_e(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}let nt={DEG2RAD:de,RAD2DEG:fe,generateUUID:pe,clamp:H,euclideanModulo:me,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:he,damp:function(e,t,n,r){return he(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(me(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ue=e);let t=ue+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*de},radToDeg:function(e){return e*fe},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:ge,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:tt,denormalize:et};var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(at.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(at.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return it.copy(this).projectOnVector(e),this.sub(it)}reflect(e){return this.sub(it.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let it=/*@__PURE__*/ new W,at=/*@__PURE__*/ new rt;var G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return oe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ot.makeScale(e,t)),this}rotate(e){return oe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ot.makeRotation(-e)),this}translate(e,t){return oe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ot.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let ot=/*@__PURE__*/ new G,st=/*@__PURE__*/ new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ct=/*@__PURE__*/ new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),K=/*@__PURE__*/ function(){let e={enabled:!0,workingColorSpace:j,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=lt(e.r),e.g=lt(e.g),e.b=lt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ut(e.r),e.g=ut(e.g),e.b=ut(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?M:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[j]:{primaries:t,whitePoint:r,transfer:M,toXYZ:st,fromXYZ:ct,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:A},outputColorSpaceConfig:{drawingBufferColorSpace:A}},[A]:{primaries:t,whitePoint:r,transfer:N,toXYZ:st,fromXYZ:ct,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:A}}}),e}();function lt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ut(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let dt;var ft=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dt===void 0&&(dt=R(`canvas`)),dt.width=e.width,dt.height=e.height;let t=dt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=dt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=R(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=lt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(lt(t[e]/255)*255):t[e]=lt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let pt=0;var q=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pt++}),this.uuid=pe(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(mt(r[t].image)):e.push(mt(r[t]))}else e=mt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function mt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ft.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}let ht=0,gt=/*@__PURE__*/ new W;var J=class r extends le{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,s=t,c=t,l=i,u=a,d=m,f=o,p=r.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ht++}),this.uuid=pe(),this.name=``,this.source=new q(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gt).x}get height(){return this.source.getSize(gt).y}get depth(){return this.source.getSize(gt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};J.DEFAULT_IMAGE=null,J.DEFAULT_MAPPING=300,J.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},en=class extends le{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:i,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new J({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:i,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new q(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tn=class extends en{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Y=class extends J{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=/* @__PURE__ */ new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nn=class extends J{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},rn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/an.setFromMatrixColumn(e,0).length(),i=1/an.setFromMatrixColumn(e,1).length(),a=1/an.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sn,e,cn)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ln.crossVectors(n,dn),ln.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ln.crossVectors(n,dn)),ln.normalize(),un.crossVectors(dn,ln),r[0]=ln.x,r[4]=un.x,r[8]=dn.x,r[1]=ln.y,r[5]=un.y,r[9]=dn.y,r[2]=ln.z,r[6]=un.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=an.set(r[0],r[1],r[2]).length(),o=an.set(r[4],r[5],r[6]).length(),s=an.set(r[8],r[9],r[10]).length();i<0&&(a=-a),on.copy(this);let c=1/a,l=1/o,u=1/s;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=l,on.elements[5]*=l,on.elements[6]*=l,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=I,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=I,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let an=/*@__PURE__*/ new W,on=/*@__PURE__*/ new rn,sn=/*@__PURE__*/ new W(0,0,0),cn=/*@__PURE__*/ new W(1,1,1),ln=/*@__PURE__*/ new W,un=/*@__PURE__*/ new W,dn=/*@__PURE__*/ new W,fn=/*@__PURE__*/ new rn,pn=/*@__PURE__*/ new rt;var mn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pn.setFromEuler(this),this.setFromQuaternion(pn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER=`XYZ`;var hn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let gn=0,_n=/*@__PURE__*/ new W,er=/*@__PURE__*/ new rt,tr=/*@__PURE__*/ new rn,nr=/*@__PURE__*/ new W,rr=/*@__PURE__*/ new W,ir=/*@__PURE__*/ new W,ar=/*@__PURE__*/ new rt,or=/*@__PURE__*/ new W(1,0,0),sr=/*@__PURE__*/ new W(0,1,0),cr=/*@__PURE__*/ new W(0,0,1),lr={type:`added`},ur={type:`removed`},dr={type:`childadded`,child:null},fr={type:`childremoved`,child:null};var pr=class e extends le{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=pe(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new mn,r=new rt,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rn},normalMatrix:{value:new G}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(or,e)}rotateY(e){return this.rotateOnAxis(sr,e)}rotateZ(e){return this.rotateOnAxis(cr,e)}translateOnAxis(e,t){return _n.copy(e).applyQuaternion(this.quaternion),this.position.add(_n.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(or,e)}translateY(e){return this.translateOnAxis(sr,e)}translateZ(e){return this.translateOnAxis(cr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nr.copy(e):nr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(rr,nr,this.up):tr.lookAt(nr,rr,this.up),this.quaternion.setFromRotationMatrix(tr),r&&(tr.extractRotation(r.matrixWorld),er.setFromRotationMatrix(tr),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lr),dr.child=e,this.dispatchEvent(dr),dr.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ur),fr.child=e,this.dispatchEvent(fr),fr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lr),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,ir),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,ar,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};pr.DEFAULT_UP=/*@__PURE__*/ new W(0,1,0),pr.DEFAULT_MATRIX_AUTO_UPDATE=!0,pr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mr=class extends pr{constructor(){super(),this.isGroup=!0,this.type=`Group`}};let hr={type:`move`};var gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};let _r={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ei={h:0,s:0,l:0},ti={h:0,s:0,l:0};function ni(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=A){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=me(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ni(i,r,e+1/3),this.g=ni(i,r,e),this.b=ni(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=A){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=A){let n=_r[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lt(e.r),this.g=lt(e.g),this.b=lt(e.b),this}copyLinearToSRGB(e){return this.r=ut(e.r),this.g=ut(e.g),this.b=ut(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=A){return K.workingToColorSpace(ri.copy(this),e),Math.round(H(ri.r*255,0,255))*65536+Math.round(H(ri.g*255,0,255))*256+Math.round(H(ri.b*255,0,255))}getHexString(e=A){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(ri.copy(this),t);let n=ri.r,r=ri.g,i=ri.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(ri.copy(this),t),e.r=ri.r,e.g=ri.g,e.b=ri.b,e}getStyle(e=A){K.workingToColorSpace(ri.copy(this),e);let t=ri.r,n=ri.g,r=ri.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(ti);let n=he(ei.h,ti.h,t),r=he(ei.s,ti.s,t),i=he(ei.l,ti.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let ri=/*@__PURE__*/ new X;X.NAMES=_r;var ii=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new X(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ai=class extends pr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};let oi=/*@__PURE__*/ new W,si=/*@__PURE__*/ new W,ci=/*@__PURE__*/ new W,li=/*@__PURE__*/ new W,ui=/*@__PURE__*/ new W,di=/*@__PURE__*/ new W,fi=/*@__PURE__*/ new W,pi=/*@__PURE__*/ new W,mi=/*@__PURE__*/ new W,hi=/*@__PURE__*/ new W,gi=/*@__PURE__*/ new _t,_i=/*@__PURE__*/ new _t,ea=/*@__PURE__*/ new _t;var ta=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oi.subVectors(e,t),r.cross(oi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){oi.subVectors(r,t),si.subVectors(n,t),ci.subVectors(e,t);let a=oi.dot(oi),o=oi.dot(si),s=oi.dot(ci),c=si.dot(si),l=si.dot(ci),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,li)!==null&&li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,li)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,li.x),s.addScaledVector(a,li.y),s.addScaledVector(o,li.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return gi.setScalar(0),_i.setScalar(0),ea.setScalar(0),gi.fromBufferAttribute(e,t),_i.fromBufferAttribute(e,n),ea.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gi,i.x),a.addScaledVector(_i,i.y),a.addScaledVector(ea,i.z),a}static isFrontFacing(e,t,n,r){return oi.subVectors(n,t),si.subVectors(e,t),oi.cross(si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),si.subVectors(this.a,this.b),oi.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ui.subVectors(r,n),di.subVectors(i,n),pi.subVectors(e,n);let s=ui.dot(pi),c=di.dot(pi);if(s<=0&&c<=0)return t.copy(n);mi.subVectors(e,r);let l=ui.dot(mi),u=di.dot(mi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ui,a);hi.subVectors(e,i);let f=ui.dot(hi),p=di.dot(hi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(di,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ui,a).addScaledVector(di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},na=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ia.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ia.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ia.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ia):ia.fromBufferAttribute(r,t),ia.applyMatrix4(e.matrixWorld),this.expandByPoint(ia);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ia),ia.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),pa.subVectors(this.max,fa),oa.subVectors(e.a,fa),sa.subVectors(e.b,fa),ca.subVectors(e.c,fa),la.subVectors(sa,oa),ua.subVectors(ca,sa),da.subVectors(oa,ca);let t=[0,-la.z,la.y,0,-ua.z,ua.y,0,-da.z,da.y,la.z,0,-la.x,ua.z,0,-ua.x,da.z,0,-da.x,-la.y,la.x,0,-ua.y,ua.x,0,-da.y,da.x,0];return!ga(t,oa,sa,ca,pa)||(t=[1,0,0,0,1,0,0,0,1],!ga(t,oa,sa,ca,pa))?!1:(ma.crossVectors(la,ua),t=[ma.x,ma.y,ma.z],ga(t,oa,sa,ca,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ia).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ia).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ra[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ra[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ra[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ra[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ra[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ra[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ra[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ra[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ra)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};let ra=[/*@__PURE__*/ new W,/*@__PURE__*/ new W,/*@__PURE__*/ new W,/*@__PURE__*/ new W,/*@__PURE__*/ new W,/*@__PURE__*/ new W,/*@__PURE__*/ new W,/*@__PURE__*/ new W],ia=/*@__PURE__*/ new W,aa=/*@__PURE__*/ new na,oa=/*@__PURE__*/ new W,sa=/*@__PURE__*/ new W,ca=/*@__PURE__*/ new W,la=/*@__PURE__*/ new W,ua=/*@__PURE__*/ new W,da=/*@__PURE__*/ new W,fa=/*@__PURE__*/ new W,pa=/*@__PURE__*/ new W,ma=/*@__PURE__*/ new W,ha=/*@__PURE__*/ new W;function ga(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ha.fromArray(e,a);let o=i.x*Math.abs(ha.x)+i.y*Math.abs(ha.y)+i.z*Math.abs(ha.z),s=t.dot(ha),c=n.dot(ha),l=r.dot(ha);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let _a=/*@__PURE__*/ new W,eo=/*@__PURE__*/ new U,to=0;var no=class extends le{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ee,this.updateRanges=[],this.gpuType=l,this.version=0,this._normalizationScale=e===void 0?void 0:_e(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix4(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyNormalMatrix(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.transformDirection(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?et(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?tt(e,this.array):Math.round(e*t)}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Z=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}};let ao=/*@__PURE__*/ new na,oo=/*@__PURE__*/ new W,so=/*@__PURE__*/ new W;var co=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let lo=0,uo=/*@__PURE__*/ new rn,fo=/*@__PURE__*/ new pr,po=/*@__PURE__*/ new W,mo=/*@__PURE__*/ new na,ho=/*@__PURE__*/ new na,go=/*@__PURE__*/ new W;var _o=class e extends le{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=pe(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(L(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Z(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new na);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,mo.min),this.boundingBox.expandByPoint(go),go.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(mo.min,ho.min),mo.expandByPoint(go),go.addVectors(mo.max,ho.max),mo.expandByPoint(go)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ee,this.updateRanges=[],this.version=0,this.uuid=pe()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ts(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ts(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ts(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pe()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}let ns=/*@__PURE__*/ new W;var rs=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:_e(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix4(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyNormalMatrix(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.transformDirection(e),this.setXYZ(t,ns.x,ns.y,ns.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ie(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new no(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ie(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?et(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?tt(e,this.data.array):Math.round(e*t)}};let is=/*@__PURE__*/ new W,as=/*@__PURE__*/ new W,os=/*@__PURE__*/ new G;var ss=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=is.subVectors(n,t).cross(as.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(is),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||os.getNormalMatrix(e),r=this.coplanarPoint(is).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let cs=0;var ls=class extends le{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cs++}),this.uuid=pe(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=P,this.stencilZFail=P,this.stencilZPass=P,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ss().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},us=class extends ls{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};let ds,fs=/*@__PURE__*/ new W,ps=/*@__PURE__*/ new W,ms=/*@__PURE__*/ new W,hs=/*@__PURE__*/ new U,gs=/*@__PURE__*/ new U,_s=/*@__PURE__*/ new rn,ec=/*@__PURE__*/ new W,tc=/*@__PURE__*/ new W,nc=/*@__PURE__*/ new W,rc=/*@__PURE__*/ new U,ic=/*@__PURE__*/ new U,ac=/*@__PURE__*/ new U;var oc=class extends pr{constructor(e=new us){if(super(),this.isSprite=!0,this.type=`Sprite`,ds===void 0){ds=new _o;let e=new es(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute(`position`,new rs(e,3,0,!1)),ds.setAttribute(`uv`,new rs(e,2,3,!1))}this.geometry=ds,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ps.setFromMatrixScale(this.matrixWorld),_s.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;sc(ec.set(-.5,-.5,0),ms,a,ps,r,i),sc(tc.set(.5,-.5,0),ms,a,ps,r,i),sc(nc.set(.5,.5,0),ms,a,ps,r,i),rc.set(0,0),ic.set(1,0),ac.set(1,1);let o=e.ray.intersectTriangle(ec,tc,nc,!1,fs);if(o===null&&(sc(tc.set(-.5,.5,0),ms,a,ps,r,i),ic.set(0,1),(o=e.ray.intersectTriangle(ec,nc,tc,!1,fs))===null))return;let s=e.ray.origin.distanceTo(fs);s<e.near||s>e.far||t.push({distance:s,point:fs.clone(),uv:ta.getInterpolation(fs,ec,tc,nc,rc,ic,ac,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function sc(e,t,n,r,i,a){hs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?gs.copy(hs):(gs.x=a*hs.x-i*hs.y,gs.y=i*hs.x+a*hs.y),e.copy(t),e.x+=gs.x,e.y+=gs.y,e.applyMatrix4(_s)}let cc=/*@__PURE__*/ new W,lc=/*@__PURE__*/ new W,uc=/*@__PURE__*/ new W,dc=/*@__PURE__*/ new W;var fc=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cc.copy(this.origin).addScaledVector(this.direction,t),cc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lc.copy(e).add(t).multiplyScalar(.5),uc.copy(t).sub(e).normalize(),dc.copy(this.origin).sub(lc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(uc),o=dc.dot(this.direction),s=-dc.dot(uc),c=dc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lc).addScaledVector(uc,d),f}intersectSphere(e,t){if(e.radius<0)return null;cc.subVectors(e.center,this.origin);let n=cc.dot(this.direction),r=cc.dot(cc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,I=T-P*D,L=E-ee*D,te=O-P*A,R=k-ee*A,ne=j-P*N,re=M-ee*N,ie=ne*R-re*te,ae=I*re-L*ne,z=te*L-R*I;if(r){if(ie<0||ae<0||z<0)return null}else if((ie<0||ae<0||z<0)&&(ie>0||ae>0||z>0))return null;let B=ie+ae+z;if(B===0)return null;let oe=F*(ie*D+ae*A+z*N);return(B>0?oe<0:oe>0)?null:this.at(oe/B,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pc=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};let mc=/*@__PURE__*/ new rn,hc=/*@__PURE__*/ new fc,gc=/*@__PURE__*/ new co,_c=/*@__PURE__*/ new W,el=/*@__PURE__*/ new W,tl=/*@__PURE__*/ new W,nl=/*@__PURE__*/ new W,rl=/*@__PURE__*/ new W,il=/*@__PURE__*/ new W,al=/*@__PURE__*/ new W,ol=/*@__PURE__*/ new W;var sl=class extends pr{constructor(e=new _o,t=new pc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){il.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(rl.fromBufferAttribute(s,e),a?il.addScaledVector(rl,r):il.addScaledVector(rl.sub(t),r))}t.add(il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(i),hc.copy(e.ray).recast(e.near),gc.containsPoint(hc.origin)===!1&&(hc.intersectSphere(gc,_c)===null||hc.origin.distanceToSquared(_c)>(e.far-e.near)**2)||(mc.copy(i).invert(),hc.copy(e.ray).applyMatrix4(mc),(n.boundingBox===null||hc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ll(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ll(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ll(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ll(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function cl(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ol.copy(s),ol.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ol);return c<n.near||c>n.far?null:{distance:c,point:ol.clone(),object:e}}function ll(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,el),e.getVertexPosition(c,tl),e.getVertexPosition(l,nl);let u=cl(e,t,n,r,el,tl,nl,al);if(u){let e=new W;ta.getBarycoord(al,el,tl,nl,e),i&&(u.uv=ta.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=ta.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=ta.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};ta.getNormal(el,tl,nl,t.normal),u.face=t,u.barycoord=e}return u}var ul=class extends J{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dl=class extends no{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};let fl=/*@__PURE__*/ new rn,pl=/*@__PURE__*/ new rn,ml=[],hl=/*@__PURE__*/ new na,gl=/*@__PURE__*/ new rn,_l=/*@__PURE__*/ new sl,eu=/*@__PURE__*/ new co;var tu=class extends sl{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new na),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fl),hl.copy(e.boundingBox).applyMatrix4(fl),this.boundingBox.union(hl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fl),eu.copy(e.boundingSphere).applyMatrix4(fl),this.boundingSphere.union(eu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_l.geometry=this.geometry,_l.material=this.material,_l.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eu.copy(this.boundingSphere),eu.applyMatrix4(n),e.ray.intersectsSphere(eu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fl),pl.multiplyMatrices(n,fl),_l.matrixWorld=pl,_l.raycast(e,ml);for(let e=0,n=ml.length;e<n;e++){let n=ml[e];n.instanceId=i,n.object=this,t.push(n)}ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(r*this.count),r,this.count,_,l));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};let nu=/*@__PURE__*/ new co,ru=/*@__PURE__*/ new U(.5,.5),iu=/*@__PURE__*/ new W;var au=class{constructor(e=new ss,t=new ss,n=new ss,r=new ss,i=new ss,a=new ss){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=I,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nu)}intersectsSprite(e){nu.center.set(0,0,0);let t=ru.distanceTo(e.center);return nu.radius=.7071067811865476+t,nu.applyMatrix4(e.matrixWorld),this.intersectsSphere(nu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(iu.x=r.normal.x>0?e.max.x:e.min.x,iu.y=r.normal.y>0?e.max.y:e.min.y,iu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(iu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};let ou=/*@__PURE__*/ new rn;var su=class e{constructor(){this.coordinateSystem=I,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new au),n[e].setFromProjectionMatrix(ou,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new au),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cu=class extends J{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lu=class extends J{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},uu=class extends J{constructor(e,t,n=c,i,a,o,s=r,l=r,u,d=h,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new q(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},du=class extends uu{constructor(e,t=c,n=301,i,a,o=r,s=r,l,u=h){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,a,o,s,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fu=class extends J{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pu=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mu=class e extends _o{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`normal`,new Z(o,3)),this.setAttribute(`uv`,new Z(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hu=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gu=class e extends hu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_u=class e extends _o{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new Z(i,3)),this.setAttribute(`normal`,new Z(i.slice(),3)),this.setAttribute(`uv`,new Z(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ed=class e extends _u{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},td=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new rn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nd=class extends td{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rd=class extends nd{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function id(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}let ad=/*@__PURE__*/ new W,od=/*@__PURE__*/ new W,sd=/*@__PURE__*/ new id,cd=/*@__PURE__*/ new id,ld=/*@__PURE__*/ new id;var ud=class extends td{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(od.subVectors(r[0],r[1]).add(r[0]),c=od);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ad.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ad),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),sd.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),cd.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ld.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(sd.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),cd.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ld.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(sd.calc(s),cd.calc(s),ld.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function fd(e,t){let n=1-e;return n*n*t}function pd(e,t){return 2*(1-e)*e*t}function md(e,t){return e*e*t}function hd(e,t,n,r){return fd(e,t)+pd(e,n)+md(e,r)}function gd(e,t){let n=1-e;return n*n*n*t}function _d(e,t){let n=1-e;return 3*n*n*e*t}function ef(e,t){return 3*(1-e)*e*e*t}function tf(e,t){return e*e*e*t}function nf(e,t,n,r,i){return gd(e,t)+_d(e,n)+ef(e,r)+tf(e,i)}var rf=class extends td{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(nf(e,r.x,i.x,a.x,o.x),nf(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},af=class extends td{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(nf(e,r.x,i.x,a.x,o.x),nf(e,r.y,i.y,a.y,o.y),nf(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},of=class extends td{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sf=class extends td{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cf=class extends td{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(hd(e,r.x,i.x,a.x),hd(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lf=class extends td{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(hd(e,r.x,i.x,a.x),hd(e,r.y,i.y,a.y),hd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uf=/*#__PURE__*/ Object.freeze({__proto__:null,ArcCurve:rd,CatmullRomCurve3:ud,CubicBezierCurve:rf,CubicBezierCurve3:af,EllipseCurve:nd,LineCurve:of,LineCurve3:sf,QuadraticBezierCurve:cf,QuadraticBezierCurve3:lf,SplineCurve:class extends td{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(dd(o,s.x,c.x,l.x,u.x),dd(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}}}),df=class e extends _u{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ff=class e extends _o{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=H(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`uv`,new Z(o,2)),this.setAttribute(`normal`,new Z(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},pf=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},mf=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hf=class e extends _o{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},gf=class e extends _o{constructor(e=new lf(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new uf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function _f(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(tp(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(tp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ep(e){let t={};for(let n=0;n<e.length;n++){let r=_f(e[n]);for(let e in r)t[e]=r[e]}return t}function tp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function np(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function rp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}let ip={clone:_f,merge:ep};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sp=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_f(e.uniforms),this.uniformsGroups=np(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _t().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new rn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cp=class extends sp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lp=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},up=class extends lp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return oe(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){oe(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},dp=class extends ls{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fp=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pp=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_p=class extends gp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:E,endingEnd:E}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case D:i=e,o=2*t-n;break;case O:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case D:a=e,s=2*n-t;break;case O:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},em=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tm=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nm=class extends gp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=am(n,t,g,y,r);i[p]=rm(x,o,_,b,m)}return i}};function rm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function im(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function am(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=rm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=im(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var om=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mp(t,this.TimeBufferType),this.values=mp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mp(e.times,Array),values:mp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hp(e.settings)&&(n.settings={inTangents:mp(e.settings.inTangents,Array),outTangents:mp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case S:t=this.InterpolantFactoryMethodDiscrete;break;case C:t=this.InterpolantFactoryMethodLinear;break;case w:t=this.InterpolantFactoryMethodSmooth;break;case T:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return S;case this.InterpolantFactoryMethodLinear:return C;case this.InterpolantFactoryMethodSmooth:return w;case this.InterpolantFactoryMethodBezier:return T}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hp(this.settings)&&(sm(this.settings.inTangents,e),sm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hp(this.settings)&&(cm(this.settings.inTangents,e),cm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&te(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===w,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}om.prototype.ValueTypeName=``,om.prototype.TimeBufferType=Float32Array,om.prototype.ValueBufferType=Float32Array,om.prototype.DefaultInterpolation=C;var lm=class extends om{constructor(e,t,n){super(e,t,n)}};lm.prototype.ValueTypeName=`bool`,lm.prototype.ValueBufferType=Array,lm.prototype.DefaultInterpolation=S,lm.prototype.InterpolantFactoryMethodLinear=void 0,lm.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends om{constructor(e,t,n,r){super(e,t,n,r)}};um.prototype.ValueTypeName=`color`;var dm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}};dm.prototype.ValueTypeName=`number`;var fm=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rt.slerpFlat(i,0,a,c-o,a,c,s);return i}},pm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fm(this.times,this.values,this.getValueSize(),e)}};pm.prototype.ValueTypeName=`quaternion`,pm.prototype.InterpolantFactoryMethodSmooth=void 0;var mm=class extends om{constructor(e,t,n){super(e,t,n)}};mm.prototype.ValueTypeName=`string`,mm.prototype.ValueBufferType=Array,mm.prototype.DefaultInterpolation=S,mm.prototype.InterpolantFactoryMethodLinear=void 0,mm.prototype.InterpolantFactoryMethodSmooth=void 0;var hm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}};hm.prototype.ValueTypeName=`vector`;let gm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(_m(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!_m(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function _m(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}let eh=/*@__PURE__*/ new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}};var th=class{constructor(e){this.manager=e===void 0?eh:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};th.DEFAULT_MATERIAL_NAME=`__DEFAULT`;let nh=/* @__PURE__ */ new WeakMap;var rh=class extends th{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=gm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=nh.get(a);e===void 0&&(e=[],nh.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=R(`img`);function s(){l(),t&&t(this);let n=nh.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}nh.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),gm.remove(`image:${e}`);let n=nh.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}nh.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ih=class extends th{constructor(e){super(e)}load(e,t,n,r){let i=new J,a=new rh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ah=class extends pr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oh=class extends ah{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};let sh=/*@__PURE__*/ new rn,ch=/*@__PURE__*/ new W,lh=/*@__PURE__*/ new W;var uh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=o,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new au,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(ch),lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};let dh=/*@__PURE__*/ new W,fh=/*@__PURE__*/ new rt,ph=/*@__PURE__*/ new W;var mh=class extends pr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=I,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dh,fh,ph),ph.x===1&&ph.y===1&&ph.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dh,fh,ph.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(dh,fh,ph),ph.x===1&&ph.y===1&&ph.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dh,fh,ph.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};let hh=/*@__PURE__*/ new W,gh=/*@__PURE__*/ new U,_h=/*@__PURE__*/ new U;var eg=class extends mh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fe*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(de*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fe*2*Math.atan(Math.tan(de*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hh.x,hh.y).multiplyScalar(-e/hh.z),hh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hh.x,hh.y).multiplyScalar(-e/hh.z)}getViewSize(e,t){return this.getViewBounds(e,gh,_h),t.subVectors(_h,gh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(de*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tg=class extends uh{constructor(){super(new eg(90,1,.5,500)),this.isPointLightShadow=!0}},ng=class extends ah{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new tg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rg=class extends mh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ig=class extends uh{constructor(){super(new rg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ag=class extends ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pr.DEFAULT_UP),this.updateMatrix(),this.target=new pr,this.shadow=new ig}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},og=class extends _o{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},sg=class extends pr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new eg(-90,1,e,t);r.layers=this.layers,this.add(r);let i=new eg(-90,1,e,t);i.layers=this.layers,this.add(i);let a=new eg(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new eg(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new eg(-90,1,e,t);s.layers=this.layers,this.add(s);let c=new eg(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cg=class extends eg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lg=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ug.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ug(){this._document.hidden===!1&&this.reset()}let dg=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),fg=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),pg=[`material`,`materials`,`bones`,`map`];var mg=class{constructor(e,t,n){let r=n||hg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dg,``)}static parseTrackName(e){let t=fg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hg.Composite=mg,hg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hg.prototype.GetterByBindingType=[hg.prototype._getValue_direct,hg.prototype._getValue_array,hg.prototype._getValue_arrayElement,hg.prototype._getValue_toArray],hg.prototype.SetterByBindingTypeAndVersioning=[[hg.prototype._setValue_direct,hg.prototype._setValue_direct_setNeedsUpdate,hg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hg.prototype._setValue_array,hg.prototype._setValue_array_setNeedsUpdate,hg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hg.prototype._setValue_arrayElement,hg.prototype._setValue_arrayElement_setNeedsUpdate,hg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hg.prototype._setValue_fromArray,hg.prototype._setValue_fromArray_setNeedsUpdate,hg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function gg(e,t,n,r){let i=_g(r);switch(n){case 1021:return e*t;case _:case v:return e*t/i.components*i.byteLength;case y:case b:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case m:case x:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _g(e){switch(e){case o:case 1010:return{byteLength:1,components:1};case s:case 1011:case u:return{byteLength:2,components:1};case d:case f:return{byteLength:2,components:4};case c:case 1013:case l:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function e_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function t_(e){let t=/* @__PURE__ */ new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}let n_={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Q={common:{diffuse:{value:/*@__PURE__*/ new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new G},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new G}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new G},normalScale:{value:/*@__PURE__*/ new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new X(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:/*@__PURE__*/ new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new G},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new G}},sprite:{diffuse:{value:/*@__PURE__*/ new X(0xffffff)},opacity:{value:1},center:{value:/*@__PURE__*/ new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new G},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new G},alphaTest:{value:0}}},r_={basic:{uniforms:/*@__PURE__*/ ep([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:n_.meshbasic_vert,fragmentShader:n_.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ ep([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:/*@__PURE__*/ new X(0)},envMapIntensity:{value:1}}]),vertexShader:n_.meshlambert_vert,fragmentShader:n_.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ ep([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:/*@__PURE__*/ new X(0)},specular:{value:/*@__PURE__*/ new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:n_.meshphong_vert,fragmentShader:n_.meshphong_frag},standard:{uniforms:/*@__PURE__*/ ep([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:/*@__PURE__*/ new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:n_.meshphysical_vert,fragmentShader:n_.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ ep([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:/*@__PURE__*/ new X(0)}}]),vertexShader:n_.meshtoon_vert,fragmentShader:n_.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ ep([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:n_.meshmatcap_vert,fragmentShader:n_.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ ep([Q.points,Q.fog]),vertexShader:n_.points_vert,fragmentShader:n_.points_frag},dashed:{uniforms:/*@__PURE__*/ ep([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:n_.linedashed_vert,fragmentShader:n_.linedashed_frag},depth:{uniforms:/*@__PURE__*/ ep([Q.common,Q.displacementmap]),vertexShader:n_.depth_vert,fragmentShader:n_.depth_frag},normal:{uniforms:/*@__PURE__*/ ep([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:n_.meshnormal_vert,fragmentShader:n_.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ ep([Q.sprite,Q.fog]),vertexShader:n_.sprite_vert,fragmentShader:n_.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:n_.background_vert,fragmentShader:n_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new G}},vertexShader:n_.backgroundCube_vert,fragmentShader:n_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:n_.cube_vert,fragmentShader:n_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:n_.equirect_vert,fragmentShader:n_.equirect_frag},distance:{uniforms:/*@__PURE__*/ ep([Q.common,Q.displacementmap,{referencePosition:{value:/*@__PURE__*/ new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:n_.distance_vert,fragmentShader:n_.distance_frag},shadow:{uniforms:/*@__PURE__*/ ep([Q.lights,Q.fog,{color:{value:/*@__PURE__*/ new X(0)},opacity:{value:1}}]),vertexShader:n_.shadow_vert,fragmentShader:n_.shadow_frag}};r_.physical={uniforms:/*@__PURE__*/ ep([r_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new G},clearcoatNormalScale:{value:/*@__PURE__*/ new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:/*@__PURE__*/ new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new G},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new G},transmissionSamplerSize:{value:/*@__PURE__*/ new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new G},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new X(0)},specularColor:{value:/*@__PURE__*/ new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new G},anisotropyVector:{value:/*@__PURE__*/ new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new G}}]),vertexShader:n_.meshphysical_vert,fragmentShader:n_.meshphysical_frag};let i_={r:0,b:0,g:0},a_=/*@__PURE__*/ new rn,o_=/*@__PURE__*/ new G;o_.set(-1,0,0,0,1,0,0,0,1);function s_(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(i_,rp(e)),n.buffers.color.setClear(i_.r,i_.g,i_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new sl(new pu(1,1,1),new sp({name:`BackgroundCubeMaterial`,uniforms:_f(r_.backgroundCube.uniforms),vertexShader:r_.backgroundCube.vertexShader,fragmentShader:r_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(o_),l.material.toneMapped=K.getTransfer(i.colorSpace)!==N,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new sl(new pf(2,2),new sp({name:`BackgroundMaterial`,uniforms:_f(r_.background.uniforms),vertexShader:r_.background.vertexShader,fragmentShader:r_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==N,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function c_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=d(null),a=i,o=!1;function s(){return e.createVertexArray()}function c(t){return e.bindVertexArray(t)}function l(t){return e.deleteVertexArray(t)}function u(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let c=e.isInstancedMesh===!0?e.id:0,l=o[c];l===void 0&&(l={},o[c]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let f=u[a];return f===void 0&&(f=d(s()),u[a]=f),f}function d(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function f(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function p(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function m(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function _(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(n,r,i,a){m();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}_()}function b(){x(),o=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,s,l){let d=!1,m=u(n,s,i,r);a!==m&&(a=m,c(a.object)),(d=f(n,s,i,l))&&p(n,s,i,l),l!==null&&t.update(l,e.ELEMENT_ARRAY_BUFFER),(d||o)&&(o=!1,y(n,r,i,s),l!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(l).buffer))},reset:b,resetDefaultState:x,dispose:function(){b();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)l(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)l(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function l_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function u_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function d_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ss,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var f_=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pu(5,5,5),a=new sp({name:`CubemapFromEquirect`,uniforms:_f(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new sl(r,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=i),new sg(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};let p_=/*@__PURE__*/ new W,m_=/*@__PURE__*/ new X;var h_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sg(1,10,null),this._boxMesh=new sl(new pu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=p_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(m_));let h=new sg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,ge(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=g_(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=g_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=i1()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r1()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e1(),this._integrationMaterial=t1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/16);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-3)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(256*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function g_(e,t,n){return new f_(e,{minFilter:a,generateMipmaps:t,type:u,colorSpace:j,depthBuffer:n})}function __(e,t,n){return new sp({name:e,uniforms:t,vertexShader:n_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function e1(){return __(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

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
	`)}function t1(){return __(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function n1(){return __(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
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
	`)}function r1(){return __(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function i1(){return __(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function a1(e){let t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new f_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new h_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new h_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r!==null&&(r.dispose(),r=null)}}}function o1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&oe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function s1(e,t,n,r){let i={},a=/* @__PURE__ */ new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?io:ro)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function c1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function l1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function u1(e,t,n){let r=/* @__PURE__ */ new WeakMap,i=new _t;return{update:function(a,o,s){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],m=0;e===!0&&(m=1),n===!0&&(m=2),a===!0&&(m=3);let h=o.attributes.position.count*m,g=1;h>t.maxTextureSize&&(g=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let _=new Float32Array(h*g*4*d),v=new Y(_,h,g,d);v.type=l,v.needsUpdate=!0;let y=m*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],l=u[t],d=h*g*4*t;for(let t=0;t<r.count;t++){let s=t*y;e===!0&&(i.fromBufferAttribute(r,t),_[d+s+0]=i.x,_[d+s+1]=i.y,_[d+s+2]=i.z,_[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),_[d+s+4]=i.x,_[d+s+5]=i.y,_[d+s+6]=i.z,_[d+s+7]=0),a===!0&&(i.fromBufferAttribute(l,t),_[d+s+8]=i.x,_[d+s+9]=i.y,_[d+s+10]=i.z,_[d+s+11]=l.itemSize===4?i.w:1)}}f={count:d,texture:v,size:new U(h,g)},r.set(o,f);function p(){v.dispose(),r.delete(o),o.removeEventListener(`dispose`,p)}o.addEventListener(`dispose`,p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function d1(e,t,n,r,i){let a=/* @__PURE__ */ new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=/* @__PURE__ */ new WeakMap}}}let f1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function p1(e,t,n,r,i,a){let o=new tn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,d=new _o;d.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new Z([0,2,0,0,2,0],2));let f=new cp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new sl(d,f),h=new rg(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,S=[],C=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new tn(t,n,{type:u,depthBuffer:!1,stencilBuffer:!1}),c=new tn(t,n,{type:u,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new uu(t,n),a===!0&&(l.format=g,l.type=p)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e,t){e.toneMapping=b,y=!0;let n=o,r=s;for(let i=0;i<S.length;i++){let a=S[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,f.defines={},K.getTransfer(_)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=f1[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(x),e.render(m,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}let m1=/*@__PURE__*/ new J,h1=/*@__PURE__*/ new uu(1,1),g1=/*@__PURE__*/ new du(1),_1=/*@__PURE__*/ new Y,e0=/*@__PURE__*/ new nn,t0=/*@__PURE__*/ new cu,n0=[],r0=[],i0=/* @__PURE__ */ new Float32Array(16),a0=/* @__PURE__ */ new Float32Array(9),o0=/* @__PURE__ */ new Float32Array(4);function s0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=n0[i];if(a===void 0&&(a=new Float32Array(i),n0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function c0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function l0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function u0(e,t){let n=r0[t];n===void 0&&(n=new Int32Array(t),r0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function d0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c0(n,t))return;e.uniform2fv(this.addr,t),l0(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(c0(n,t))return;e.uniform3fv(this.addr,t),l0(n,t)}}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c0(n,t))return;e.uniform4fv(this.addr,t),l0(n,t)}}function h0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),l0(n,t)}else{if(c0(n,r))return;o0.set(r),e.uniformMatrix2fv(this.addr,!1,o0),l0(n,r)}}function g0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),l0(n,t)}else{if(c0(n,r))return;a0.set(r),e.uniformMatrix3fv(this.addr,!1,a0),l0(n,r)}}function _0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),l0(n,t)}else{if(c0(n,r))return;i0.set(r),e.uniformMatrix4fv(this.addr,!1,i0),l0(n,r)}}function ev(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c0(n,t))return;e.uniform2iv(this.addr,t),l0(n,t)}}function nv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c0(n,t))return;e.uniform3iv(this.addr,t),l0(n,t)}}function rv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c0(n,t))return;e.uniform4iv(this.addr,t),l0(n,t)}}function iv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function av(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c0(n,t))return;e.uniform2uiv(this.addr,t),l0(n,t)}}function ov(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c0(n,t))return;e.uniform3uiv(this.addr,t),l0(n,t)}}function sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c0(n,t))return;e.uniform4uiv(this.addr,t),l0(n,t)}}function cv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?cv(h1):m1,n.setTexture2D(t||a,i)}function uv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||e0,i)}function dv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?cv(g1):t0,n.setTextureCube(t||a,i)}function fv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_1,i)}function pv(e){switch(e){case 5126:return d0;case 35664:return f0;case 35665:return p0;case 35666:return m0;case 35674:return h0;case 35675:return g0;case 35676:return _0;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return rv;case 5125:return iv;case 36294:return av;case 36295:return ov;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}function mv(e,t){e.uniform1fv(this.addr,t)}function hv(e,t){let n=s0(t,this.size,2);e.uniform2fv(this.addr,n)}function gv(e,t){let n=s0(t,this.size,3);e.uniform3fv(this.addr,n)}function _v(e,t){let n=s0(t,this.size,4);e.uniform4fv(this.addr,n)}function ey(e,t){let n=s0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ty(e,t){let n=s0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ny(e,t){let n=s0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ry(e,t){e.uniform1iv(this.addr,t)}function iy(e,t){e.uniform2iv(this.addr,t)}function ay(e,t){e.uniform3iv(this.addr,t)}function oy(e,t){e.uniform4iv(this.addr,t)}function sy(e,t){e.uniform1uiv(this.addr,t)}function cy(e,t){e.uniform2uiv(this.addr,t)}function ly(e,t){e.uniform3uiv(this.addr,t)}function uy(e,t){e.uniform4uiv(this.addr,t)}function dy(e,t,n){let r=this.cache,i=t.length,a=u0(n,i),o;c0(r,a)||(e.uniform1iv(this.addr,a),l0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cv(h1):m1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fy(e,t,n){let r=this.cache,i=t.length,a=u0(n,i);c0(r,a)||(e.uniform1iv(this.addr,a),l0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||e0,a[e])}function py(e,t,n){let r=this.cache,i=t.length,a=u0(n,i),o;c0(r,a)||(e.uniform1iv(this.addr,a),l0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?cv(g1):t0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function my(e,t,n){let r=this.cache,i=t.length,a=u0(n,i);c0(r,a)||(e.uniform1iv(this.addr,a),l0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_1,a[e])}function hy(e){switch(e){case 5126:return mv;case 35664:return hv;case 35665:return gv;case 35666:return _v;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return ry;case 35667:case 35671:return iy;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return sy;case 36294:return cy;case 36295:return ly;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var gy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pv(t.type)}},_y=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hy(t.type)}},e2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};let t2=/(\w+)(\])?(\[|\.)?/g;function n2(e,t){e.seq.push(t),e.map[t.id]=t}function r2(e,t,n){let r=e.name,i=r.length;for(t2.lastIndex=0;;){let a=t2.exec(r),o=t2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){n2(n,l===void 0?new gy(s,e,t):new _y(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new e2(s),n2(n,e)),n=e}}}var i2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);r2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function a2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let o2=0;function s2(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}let c2=/*@__PURE__*/ new G;function l2(e){K._getMatrix(c2,K.workingColorSpace,e);let t=`mat3( ${c2.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case M:return[t,`LinearTransferOETF`];case N:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function u2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+s2(e.getShaderSource(t),r)}return i}function d2(e,t){let n=l2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}let f2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function p2(e,t){let n=f2[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}let m2=/*@__PURE__*/ new W;function h2(){return K.getLuminanceCoefficients(m2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m2.x.toFixed(4)}, ${m2.y.toFixed(4)}, ${m2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function g2(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(t4).join(`
`)}function _2(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function e4(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function t4(e){return e!==``}function n4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function r4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}let i4=/^[ \t]*#include +<([\w\d./]+)>/gm;function a4(e){return e.replace(i4,o4)}function o4(e,t){let n=n_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return a4(n)}let s4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c4(e){return e.replace(s4,l4)}function l4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function u4(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}let d4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function f4(e){return d4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}let p4={302:`ENVMAP_MODE_REFRACTION`};function m4(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:p4[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}let h4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function g4(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:h4[e.combine]||`ENVMAP_BLENDING_NONE`}function _4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=f4(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=m4(n),d=g4(n),f=g2(n),p=_2(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t4).join(`
`)).length>0&&(g+=`
`)):(h=[u4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(t4).join(`
`),g=[u4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:n_.tonemapping_pars_fragment,n.toneMapping===0?``:p2(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,n_.colorspace_pars_fragment,d2(`linearToOutputTexel`,n.outputColorSpace),h2(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(t4).join(`
`)),o=a4(o),o=n4(o,n),o=r4(o,n),s=a4(s),s=n4(s,n),s=r4(s,n),o=c4(o),s=c4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=a2(i,i.VERTEX_SHADER,v),x=a2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=u2(i,b,`vertex`),n=u2(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new i2(i,m),w=e4(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,37297)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=o2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}let e3=0;var t3=class{constructor(){this.shaderCache=/* @__PURE__ */ new Map,this.materialCache=/* @__PURE__ */ new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=/* @__PURE__ */ new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new n3(e),t.set(e,n)),n}},n3=class{constructor(e){this.id=e3++,this.code=e,this.usedTimes=0}};function r3(e){return e===1030||e===37490||e===36285}function i3(e,t,n,r,i,a){let o=new hn,s=new t3,c=/* @__PURE__ */ new Set,l=[],u=/* @__PURE__ */ new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,E,D,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=r_[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,I=F&&b.isPMREMTexture===!0,L=!!i.aoMap,te=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,B=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,V=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=oe&&!!i.anisotropyMap,H=se&&!!i.clearcoatMap,me=se&&!!i.clearcoatNormalMap,he=se&&!!i.clearcoatRoughnessMap,ge=ce&&!!i.diffuseRoughnessMap,_e=ue&&!!i.iridescenceMap,et=ue&&!!i.iridescenceThicknessMap,tt=de&&!!i.sheenColorMap,nt=de&&!!i.sheenRoughnessMap,U=!!i.specularMap,rt=!!i.specularColorMap,W=!!i.specularIntensityMap,it=fe&&!!i.transmissionMap,at=fe&&!!i.thicknessMap,G=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=I?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ft={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:I,envMapMaxLod:I?dt.length-1:null,envMapSize:I?dt[0].width:null,aoMap:L,lightMap:te,bumpMap:R,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&r3(i.normalMap.format),metalnessMap:ae,roughnessMap:B,anisotropy:oe,anisotropyMap:pe,clearcoat:se,clearcoatMap:H,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:ce,diffuseRoughnessMap:ge,dispersion:le,retroreflection:V,iridescence:ue,iridescenceMap:_e,iridescenceThicknessMap:et,sheen:de,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:U,specularColorMap:rt,specularIntensityMap:W,transmission:fe,transmissionMap:it,thicknessMap:at,gradientMap:G,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:B&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:H&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:U&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:W&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||oe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||ot),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=r_[t];n=ip.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function a3(){let e=/* @__PURE__ */ new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function o3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||o3),r.length>1&&r.sort(t||s3),i.length>1&&i.sort(t||s3)}}}function l3(){let e=/* @__PURE__ */ new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new c3,e.set(t,[i])):n>=r.length?(i=new c3,r.push(i)):i=r[n],i},dispose:function(){e=/* @__PURE__ */ new WeakMap}}}function u3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new X};break;case`SpotLight`:n={position:new W,direction:new W,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function d3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}let f3=0;function p3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m3(e){let t=new u3,n=d3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new rn,o=new rn;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(p3);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=f3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h3(e){let t=new m3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function g3(e){let t=/* @__PURE__ */ new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h3(e),t.set(n,[a])):r>=i.length?(a=new h3(e),i.push(a)):a=i[r],a},dispose:function(){t=/* @__PURE__ */ new WeakMap}}}let _3=[/*@__PURE__*/ new W(1,0,0),/*@__PURE__*/ new W(-1,0,0),/*@__PURE__*/ new W(0,1,0),/*@__PURE__*/ new W(0,-1,0),/*@__PURE__*/ new W(0,0,1),/*@__PURE__*/ new W(0,0,-1)],e6=[/*@__PURE__*/ new W(0,-1,0),/*@__PURE__*/ new W(0,-1,0),/*@__PURE__*/ new W(0,0,1),/*@__PURE__*/ new W(0,0,-1),/*@__PURE__*/ new W(0,-1,0),/*@__PURE__*/ new W(0,-1,0)],t6=/*@__PURE__*/ new rn,n6=/*@__PURE__*/ new W,r6=/*@__PURE__*/ new W;function i6(e,t,n){let a=new au,o=new U,s=new U,d=new _t,f=new fp,p=new pp,m={},g=n.maxTextureSize,_={0:1,1:0,2:2},v=new sp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),b=v.clone();b.defines.HORIZONTAL_PASS=1;let x=new _o;x.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new sl(x,v),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,f){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let b=w!==this.type;b&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],_=m.shadow;if(_===void 0){z(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;o.copy(_.mapSize);let x=_.getFrameExtents();o.multiply(x),s.copy(_.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(s.x=Math.floor(g/x.x),o.x=s.x*x.x,_.mapSize.x=s.x),o.y>g&&(s.y=Math.floor(g/x.y),o.y=s.y*x.y,_.mapSize.y=s.y));let S=e.state.buffers.depth.getReversed();if(_.camera._reversedDepth=S,_.map===null||b===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(m.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new tn(o.x,o.y,{format:y,type:u,minFilter:i,magFilter:i,generateMipmaps:!1}),_.map.texture.name=m.name+`.shadowMap`,_.map.depthTexture=new uu(o.x,o.y,l),_.map.depthTexture.name=m.name+`.shadowMapDepth`,_.map.depthTexture.format=h,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r}else m.isPointLight?(_.map=new f_(o.x),_.map.depthTexture=new du(o.x,c)):(_.map=new tn(o.x,o.y),_.map.depthTexture=new uu(o.x,o.y,c)),_.map.depthTexture.name=m.name+`.shadowMap`,_.map.depthTexture.format=h,this.type===1?(_.map.depthTexture.compareFunction=S?518:515,_.map.depthTexture.minFilter=i,_.map.depthTexture.magFilter=i):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==o.x||_.map.height!==o.y)&&_.map.setSize(o.x,o.y);let C=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();m.isPointLight!==!0&&_.updateMatrices(m,f);let w=_.camera.layers.mask&0xfffffffe?_.camera.layers:f.layers;for(let t=0;t<C;t++){let r=_.getCamera(t);if(m.isPointLight){let e=_.camera,n=_.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),n6.setFromMatrixPosition(m.matrixWorld),e.position.copy(n6),r6.copy(e.position),r6.add(_3[t]),e.up.copy(e6[t]),e.lookAt(r6),e.updateMatrixWorld(),n.makeTranslation(-n6.x,-n6.y,-n6.z),t6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_._frustum.setFromProjectionMatrix(t6,e.coordinateSystem,e.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)e.setRenderTarget(_.map,t),e.clear();else{t===0&&(e.setRenderTarget(_.map),e.clear());let n=_.getViewport(t);d.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),v.viewport(d)}a=_.getFrustum(t),D(n,f,r,m,w,this.type)}_.isPointLightShadow!==!0&&this.type===3&&T(_,f),_.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,_)};function T(n,r){let i=t.update(S);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,b.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,b.needsUpdate=!0),n.mapPass===null?n.mapPass=new tn(o.x,o.y,{format:y,type:u}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,v,S,null),b.uniforms.shadow_pass.value=n.mapPass.texture,b.uniforms.resolution.value.set(n.map.width,n.map.height),b.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,b,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,i,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(a))){n.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,n.matrixWorld);let a=t.update(n),s=n.material;if(Array.isArray(s)){let t=a.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,i,a,t,u),e.renderBufferDirect(i,null,a,t,n,u),n.onAfterShadow(e,n,r,i,a,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,i,a,t,null),e.renderBufferDirect(i,null,a,t,n,null),n.onAfterShadow(e,n,r,i,a,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,i,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function a6(e,t){let n=new function(){let t=!1,n=new _t,r=null,i=new _t(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ce[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=/* @__PURE__ */ new WeakMap,s={},c={},l={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new _t().fromArray(ee),L=new _t().fromArray(F);function te(t,n,r,i){let a=/* @__PURE__ */ new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ne(e.DEPTH_TEST),r.setFunc(3),oe(!1),se(1),ne(e.CULL_FACE),z(0);function ne(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function re(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function z(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(re(e.BLEND),p=!1);else if(p===!1&&(ne(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?re(e.CULL_FACE):(ne(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ne(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ne,disable:re,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:z,setMaterial:function(t,a){t.side===2?re(e.CULL_FACE):ne(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?z(0):z(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ne(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=/* @__PURE__ */ new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=/* @__PURE__ */ new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function o6(o,s,c,l,u,d,f){let p=s.has(`WEBGL_multisampled_render_to_texture`)?s.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new U,_=/* @__PURE__ */ new WeakMap,v=/* @__PURE__ */ new Set,y,b=/* @__PURE__ */ new WeakMap,x=/* @__PURE__ */ new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):R(`canvas`)}function T(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(e){o.generateMipmap(e)}function O(e){return e.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?o.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function k(e,t,n,r,i,a=!1){if(e!==null){if(o[e]!==void 0)return o[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let c;r&&((c=s.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===o.RED&&(n===o.FLOAT&&(l=o.R32F),n===o.HALF_FLOAT&&(l=o.R16F),n===o.UNSIGNED_BYTE&&(l=o.R8),n===o.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),n===o.SHORT&&c&&(l=c.R16_SNORM_EXT)),t===o.RED_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.R8UI),n===o.UNSIGNED_SHORT&&(l=o.R16UI),n===o.UNSIGNED_INT&&(l=o.R32UI),n===o.BYTE&&(l=o.R8I),n===o.SHORT&&(l=o.R16I),n===o.INT&&(l=o.R32I)),t===o.RG&&(n===o.FLOAT&&(l=o.RG32F),n===o.HALF_FLOAT&&(l=o.RG16F),n===o.UNSIGNED_BYTE&&(l=o.RG8),n===o.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),n===o.SHORT&&c&&(l=c.RG16_SNORM_EXT)),t===o.RG_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.RG8UI),n===o.UNSIGNED_SHORT&&(l=o.RG16UI),n===o.UNSIGNED_INT&&(l=o.RG32UI),n===o.BYTE&&(l=o.RG8I),n===o.SHORT&&(l=o.RG16I),n===o.INT&&(l=o.RG32I)),t===o.RGB_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.RGB8UI),n===o.UNSIGNED_SHORT&&(l=o.RGB16UI),n===o.UNSIGNED_INT&&(l=o.RGB32UI),n===o.BYTE&&(l=o.RGB8I),n===o.SHORT&&(l=o.RGB16I),n===o.INT&&(l=o.RGB32I)),t===o.RGBA_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.RGBA8UI),n===o.UNSIGNED_SHORT&&(l=o.RGBA16UI),n===o.UNSIGNED_INT&&(l=o.RGBA32UI),n===o.BYTE&&(l=o.RGBA8I),n===o.SHORT&&(l=o.RGBA16I),n===o.INT&&(l=o.RGBA32I)),t===o.RGB&&(n===o.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),n===o.SHORT&&c&&(l=c.RGB16_SNORM_EXT),n===o.UNSIGNED_INT_5_9_9_9_REV&&(l=o.RGB9_E5),n===o.UNSIGNED_INT_10F_11F_11F_REV&&(l=o.R11F_G11F_B10F)),t===o.RGBA){let e=a?M:K.getTransfer(i);n===o.FLOAT&&(l=o.RGBA32F),n===o.HALF_FLOAT&&(l=o.RGBA16F),n===o.UNSIGNED_BYTE&&(l=e===`srgb`?o.SRGB8_ALPHA8:o.RGBA8),n===o.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),n===o.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),n===o.UNSIGNED_SHORT_4_4_4_4&&(l=o.RGBA4),n===o.UNSIGNED_SHORT_5_5_5_1&&(l=o.RGB5_A1)}return(l===o.R16F||l===o.R32F||l===o.RG16F||l===o.RG32F||l===o.RGBA16F||l===o.RGBA32F)&&s.get(`EXT_color_buffer_float`),l}function A(e,t){let n;return e?t===null||t===1014||t===1020?n=o.DEPTH24_STENCIL8:t===1015?n=o.DEPTH32F_STENCIL8:t===1012&&(n=o.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=o.DEPTH_COMPONENT24:t===1015?n=o.DEPTH_COMPONENT32F:t===1012&&(n=o.DEPTH_COMPONENT16),n}function j(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);l.get(e).__ref=t,x.add(t),S.register(e,t,t)}function P(e){let t=l.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function ee(e){I(e.target)}function F(e){L(e.target)}function I(e){e.removeEventListener(`dispose`,ee),P(e),te(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function L(e){e.removeEventListener(`dispose`,F),P(e),re(e)}function te(e){let t=l.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=b.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ne(e),Object.keys(r).length===0&&b.delete(n)}l.remove(e)}function ne(e){let t=l.get(e);o.deleteTexture(t.__webglTexture);let n=e.source,r=b.get(n);delete r[t.__cacheKey],f.memory.textures--}function re(e){let t=l.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&I(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)o.deleteFramebuffer(t.__webglFramebuffer[e][n]);else o.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&o.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)o.deleteFramebuffer(t.__webglFramebuffer[e]);else o.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&o.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&o.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&o.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&o.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=l.get(r[e]);t.__webglTexture&&(o.deleteTexture(t.__webglTexture),f.memory.textures--),l.remove(r[e])}l.remove(e)}let ie=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(e,t){let n=l.get(e);if(e.isVideoTexture&&W(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{H(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);c.bindTexture(o.TEXTURE_2D,n.__webglTexture,o.TEXTURE0+t)}function se(e,t){let n=l.get(e);e.version>0&&n.__version!==e.version?me(n,e,t):c.bindTexture(o.TEXTURE_CUBE_MAP,n.__webglTexture,o.TEXTURE0+t)}let ce={[e]:o.REPEAT,[t]:o.CLAMP_TO_EDGE,[n]:o.MIRRORED_REPEAT},le={[r]:o.NEAREST,1004:o.NEAREST_MIPMAP_NEAREST,1005:o.NEAREST_MIPMAP_LINEAR,[i]:o.LINEAR,1007:o.LINEAR_MIPMAP_NEAREST,[a]:o.LINEAR_MIPMAP_LINEAR},V={512:o.NEVER,519:o.ALWAYS,513:o.LESS,515:o.LEQUAL,514:o.EQUAL,518:o.GEQUAL,516:o.GREATER,517:o.NOTEQUAL};function ue(e,t){if(t.type===1015&&s.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),o.texParameteri(e,o.TEXTURE_WRAP_S,ce[t.wrapS]),o.texParameteri(e,o.TEXTURE_WRAP_T,ce[t.wrapT]),(e===o.TEXTURE_3D||e===o.TEXTURE_2D_ARRAY)&&o.texParameteri(e,o.TEXTURE_WRAP_R,ce[t.wrapR]),o.texParameteri(e,o.TEXTURE_MAG_FILTER,le[t.magFilter]),o.texParameteri(e,o.TEXTURE_MIN_FILTER,le[t.minFilter]),t.compareFunction&&(o.texParameteri(e,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(e,o.TEXTURE_COMPARE_FUNC,V[t.compareFunction])),s.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&s.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||l.get(t).__currentAnisotropy){let n=s.get(`EXT_texture_filter_anisotropic`);o.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,u.getMaxAnisotropy())),l.get(t).__currentAnisotropy=t.anisotropy}}}function de(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ee),N(t));let r=t.source,i=b.get(r);i===void 0&&(i={},b.set(r,i));let a=ae(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:o.createTexture(),usedTimes:0},f.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ne(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(e,t,n,r){let i=e.updateRanges;if(i.length===0)c.texSubImage2D(o.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=fe(r.start,t.width,4),c=fe(n.start,t.width,4);r.start<=o+1&&s===c&&fe(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let s=c.getParameter(o.UNPACK_ROW_LENGTH),l=c.getParameter(o.UNPACK_SKIP_PIXELS),u=c.getParameter(o.UNPACK_SKIP_ROWS);c.pixelStorei(o.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],s=Math.floor(a.start/4),l=Math.ceil(a.count/4),u=s%t.width,d=Math.floor(s/t.width),f=l;c.pixelStorei(o.UNPACK_SKIP_PIXELS,u),c.pixelStorei(o.UNPACK_SKIP_ROWS,d),c.texSubImage2D(o.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),c.pixelStorei(o.UNPACK_ROW_LENGTH,s),c.pixelStorei(o.UNPACK_SKIP_PIXELS,l),c.pixelStorei(o.UNPACK_SKIP_ROWS,u)}}function H(e,t,n){let r=o.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=o.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=o.TEXTURE_3D);let i=de(e,t),a=t.source;c.bindTexture(r,e.__webglTexture,o.TEXTURE0+n);let s=l.get(a);if(a.version!==s.__version||i===!0){if(c.activeTexture(o.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=K.getPrimaries(K.workingColorSpace),n=t.colorSpace===``?null:K.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?o.NONE:o.BROWSER_DEFAULT_WEBGL;c.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,t.flipY),c.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),c.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}c.pixelStorei(o.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,u.maxTextureSize);e=it(t,e);let l=d.convert(t.format,t.colorSpace),f=d.convert(t.type),p=k(t.internalFormat,l,f,t.normalized,t.colorSpace,t.isVideoTexture);ue(r,t);let m,h=t.mipmaps,_=t.isVideoTexture!==!0,y=s.__version===void 0||i===!0,b=a.dataReady,x=j(t,e);if(t.isDepthTexture)p=A(t.format===g,t.type),y&&(_?c.texStorage2D(o.TEXTURE_2D,1,p,e.width,e.height):c.texImage2D(o.TEXTURE_2D,0,p,e.width,e.height,0,l,f,null));else if(t.isDataTexture){if(h.length>0){_&&y&&c.texStorage2D(o.TEXTURE_2D,x,p,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)m=h[e],_?b&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,m.width,m.height,l,f,m.data):c.texImage2D(o.TEXTURE_2D,e,p,m.width,m.height,0,l,f,m.data);t.generateMipmaps=!1}else _?(y&&c.texStorage2D(o.TEXTURE_2D,x,p,e.width,e.height),b&&pe(t,e,l,f)):c.texImage2D(o.TEXTURE_2D,0,p,e.width,e.height,0,l,f,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&y&&c.texStorage3D(o.TEXTURE_2D_ARRAY,x,p,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(m=h[n],t.format!==1023){if(l!==null){if(_){if(b){if(t.layerUpdates.size>0){let e=gg(m.width,m.height,t.format,t.type);for(let r of t.layerUpdates){let t=m.data.subarray(r*e/m.data.BYTES_PER_ELEMENT,(r+1)*e/m.data.BYTES_PER_ELEMENT);c.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,n,0,0,r,m.width,m.height,1,l,t)}}else c.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,n,0,0,0,m.width,m.height,e.depth,l,m.data)}}else c.compressedTexImage3D(o.TEXTURE_2D_ARRAY,n,p,m.width,m.height,e.depth,0,m.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&c.texSubImage3D(o.TEXTURE_2D_ARRAY,n,0,0,0,m.width,m.height,e.depth,l,f,m.data):c.texImage3D(o.TEXTURE_2D_ARRAY,n,p,m.width,m.height,e.depth,0,l,f,m.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&y&&c.texStorage2D(o.TEXTURE_2D,x,p,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)m=h[e],t.format===1023?_?b&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,m.width,m.height,l,f,m.data):c.texImage2D(o.TEXTURE_2D,e,p,m.width,m.height,0,l,f,m.data):l===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&c.compressedTexSubImage2D(o.TEXTURE_2D,e,0,0,m.width,m.height,l,m.data):c.compressedTexImage2D(o.TEXTURE_2D,e,p,m.width,m.height,0,m.data)}}else if(t.isDataArrayTexture){if(_){if(y&&c.texStorage3D(o.TEXTURE_2D_ARRAY,x,p,e.width,e.height,e.depth),b){if(t.layerUpdates.size>0){let n=gg(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);c.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,l,f,t)}t.clearLayerUpdates()}else c.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,l,f,e.data)}}else c.texImage3D(o.TEXTURE_2D_ARRAY,0,p,e.width,e.height,e.depth,0,l,f,e.data)}else if(t.isData3DTexture)_?(y&&c.texStorage3D(o.TEXTURE_3D,x,p,e.width,e.height,e.depth),b&&c.texSubImage3D(o.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,l,f,e.data)):c.texImage3D(o.TEXTURE_3D,0,p,e.width,e.height,e.depth,0,l,f,e.data);else if(t.isFramebufferTexture){if(y){if(_)c.texStorage2D(o.TEXTURE_2D,x,p,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<x;e++)c.texImage2D(o.TEXTURE_2D,e,p,t,n,0,l,f,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in o){let n=o.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),v.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,e);else{let t=o.RGBA,n=o.RGBA,r=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,t,n,r,e)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(h.length>0){if(_&&y){let e=at(h[0]);c.texStorage2D(o.TEXTURE_2D,x,p,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)m=h[e],_?b&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,l,f,m):c.texImage2D(o.TEXTURE_2D,e,p,l,f,m);t.generateMipmaps=!1}else if(_){if(y){let t=at(e);c.texStorage2D(o.TEXTURE_2D,x,p,t.width,t.height)}b&&c.texSubImage2D(o.TEXTURE_2D,0,0,0,l,f,e)}else c.texImage2D(o.TEXTURE_2D,0,p,l,f,e);E(t)&&t.mipmapsAutoUpdate===!0&&D(r),s.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function me(e,t,n){if(t.image.length!==6)return;let r=de(e,t),i=t.source;c.bindTexture(o.TEXTURE_CUBE_MAP,e.__webglTexture,o.TEXTURE0+n);let a=l.get(i);if(i.version!==a.__version||r===!0){c.activeTexture(o.TEXTURE0+n);let e=K.getPrimaries(K.workingColorSpace),s=t.colorSpace===``?null:K.getPrimaries(t.colorSpace),l=t.colorSpace===``||e===s?o.NONE:o.BROWSER_DEFAULT_WEBGL;c.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,t.flipY),c.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),c.pixelStorei(o.UNPACK_ALIGNMENT,t.unpackAlignment),c.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(t.image[e],!0,u.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=it(t,m[e]);let h=m[0],_=d.convert(t.format,t.colorSpace),v=d.convert(t.type),y=k(t.internalFormat,_,v,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=j(t,h),w;if(ue(o.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(y=A(t.format===g,t.type),x){if(b)c.texStorage2D(o.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let e=0;e<6;e++)c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,h.width,h.height,0,_,v,null)}}else if(f){b&&x&&c.texStorage2D(o.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let e=0;e<6;e++){w=m[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,v,r.data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,_,v,r.data):_===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&c.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,r.data):c.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=at(m[0]);c.texStorage2D(o.TEXTURE_CUBE_MAP,C,y,e.width,e.height)}for(let e=0;e<6;e++)if(p){b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,_,v,m[e].data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,m[e].width,m[e].height,0,_,v,m[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,_,v,n.data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,n.width,n.height,0,_,v,n.data)}}else{b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_,v,m[e]):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,_,v,m[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,_,v,n.image[e]):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,_,v,n.image[e])}}}E(t)&&t.mipmapsAutoUpdate===!0&&D(o.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function he(e,t,n,r,i,a){let s=d.convert(n.format,n.colorSpace),u=d.convert(n.type),f=k(n.internalFormat,s,u,n.normalized,n.colorSpace),m=l.get(t),h=l.get(n);if(h.__renderTarget=t,!m.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===o.TEXTURE_3D||i===o.TEXTURE_2D_ARRAY?c.texImage3D(i,a,f,e,n,t.depth,0,s,u,null):c.texImage2D(i,a,f,e,n,0,s,u,null)}c.bindFramebuffer(o.FRAMEBUFFER,e),rt(t)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,r,i,h.__webglTexture,0,nt(t)):(i===o.TEXTURE_2D||i>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,r,i,h.__webglTexture,a),c.bindFramebuffer(o.FRAMEBUFFER,null)}function ge(e,t,n){if(o.bindRenderbuffer(o.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=A(t.stencilBuffer,i),s=t.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;rt(t)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,nt(t),a,t.width,t.height):n?o.renderbufferStorageMultisample(o.RENDERBUFFER,nt(t),a,t.width,t.height):o.renderbufferStorage(o.RENDERBUFFER,a,t.width,t.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,s,o.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=d.convert(i.format,i.colorSpace),s=d.convert(i.type),c=k(i.internalFormat,a,s,i.normalized,i.colorSpace);rt(t)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,nt(t),c,t.width,t.height):n?o.renderbufferStorageMultisample(o.RENDERBUFFER,nt(t),c,t.width,t.height):o.renderbufferStorage(o.RENDERBUFFER,c,t.width,t.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function _e(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(c.bindFramebuffer(o.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=l.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?se(t.depthTexture,0):oe(t.depthTexture,0);let s=i.__webglTexture,u=nt(t),d=r?o.TEXTURE_CUBE_MAP_POSITIVE_X+n:o.TEXTURE_2D,f=t.depthTexture.format===1027?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)rt(t)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,f,d,s,0,u):o.framebufferTexture2D(o.FRAMEBUFFER,f,d,s,0);else if(t.depthTexture.format===1027)rt(t)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,f,d,s,0,u):o.framebufferTexture2D(o.FRAMEBUFFER,f,d,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(e){let t=l.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)_e(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?_e(t.__webglFramebuffer[0],e,0):_e(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=o.createRenderbuffer(),ge(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];o.bindRenderbuffer(o.RENDERBUFFER,i),o.framebufferRenderbuffer(o.FRAMEBUFFER,r,o.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer[0]):c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=o.createRenderbuffer(),ge(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,r),o.framebufferRenderbuffer(o.FRAMEBUFFER,n,o.RENDERBUFFER,r)}c.bindFramebuffer(o.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(u.maxSamples,e.samples)}function rt(e){let t=l.get(e);return e.samples>0&&s.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function W(e){let t=f.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ie;return e>=u.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=oe,this.setTexture2DArray=function(e,t){let n=l.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?H(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),c.bindTexture(o.TEXTURE_2D_ARRAY,n.__webglTexture,o.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=l.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?H(n,e,t):c.bindTexture(o.TEXTURE_3D,n.__webglTexture,o.TEXTURE0+t)},this.setTextureCube=se,this.rebindTextures=function(e,t,n){let r=l.get(e);t!==void 0&&he(r.__webglFramebuffer,e,e.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),n!==void 0&&et(e)},this.setupRenderTarget=function(e){let t=e.texture,n=l.get(e),r=l.get(t);e.addEventListener(`dispose`,F),N(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,s=i.length>1;if(s||(r.__webglTexture===void 0&&(r.__webglTexture=o.createTexture()),r.__version=t.version,f.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=o.createFramebuffer()}else n.__webglFramebuffer[e]=o.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=o.createFramebuffer()}else n.__webglFramebuffer=o.createFramebuffer();if(s)for(let e=0,t=i.length;e<t;e++){let t=l.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=o.createTexture(),f.memory.textures++)}if(e.samples>0&&rt(e)===!1){n.__webglMultisampledFramebuffer=o.createFramebuffer(),n.__webglColorRenderbuffer=[],c.bindFramebuffer(o.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=d.convert(r.format,r.colorSpace),s=d.convert(r.type),c=k(r.internalFormat,a,s,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),l=nt(e);o.renderbufferStorageMultisample(o.RENDERBUFFER,l,c,e.width,e.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+t,o.RENDERBUFFER,n.__webglColorRenderbuffer[t])}o.bindRenderbuffer(o.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=o.createRenderbuffer(),ge(n.__webglDepthRenderbuffer,e,!0)),c.bindFramebuffer(o.FRAMEBUFFER,null)}}if(a){c.bindTexture(o.TEXTURE_CUBE_MAP,r.__webglTexture),ue(o.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)he(n.__webglFramebuffer[r][i],e,t,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else he(n.__webglFramebuffer[r],e,t,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);E(t)?D(o.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),c.unbindTexture()}else if(s){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=l.get(r),s=o.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(s=e.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),c.bindTexture(s,a.__webglTexture),ue(s,r),he(n.__webglFramebuffer,e,r,o.COLOR_ATTACHMENT0+t,s,0),E(r)&&D(s)}c.unbindTexture()}else{let i=o.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),c.bindTexture(i,r.__webglTexture),ue(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)he(n.__webglFramebuffer[r],e,t,o.COLOR_ATTACHMENT0,i,r);else he(n.__webglFramebuffer,e,t,o.COLOR_ATTACHMENT0,i,0);E(t)?D(i):t.mipmaps.length>0&&o.texParameteri(i,o.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),c.unbindTexture()}e.depthBuffer&&et(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)&&r.mipmapsAutoUpdate===!0){let t=O(e),n=l.get(r).__webglTexture;c.bindTexture(t,n),D(t),c.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(rt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=o.COLOR_BUFFER_BIT,a=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,s=l.get(e),u=t.length>1;if(u)for(let e=0;e<t.length;e++)c.bindFramebuffer(o.FRAMEBUFFER,s.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.RENDERBUFFER,null),c.bindFramebuffer(o.FRAMEBUFFER,s.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.TEXTURE_2D,null,0);c.bindFramebuffer(o.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=o.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=o.STENCIL_BUFFER_BIT)),u){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,s.__webglColorRenderbuffer[c]);let e=l.get(t[c]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0)}o.blitFramebuffer(0,0,n,r,0,0,n,r,i,o.NEAREST),m===!0&&(tt.length=0,tt.push(o.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&tt.push(a),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,tt))}if(c.bindFramebuffer(o.READ_FRAMEBUFFER,null),c.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),u)for(let e=0;e<t.length;e++){c.bindFramebuffer(o.FRAMEBUFFER,s.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.RENDERBUFFER,s.__webglColorRenderbuffer[e]);let n=l.get(t[e]).__webglTexture;c.bindFramebuffer(o.FRAMEBUFFER,s.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.TEXTURE_2D,n,0)}c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&m){let t=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=he,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?L(t):I(t))}x.clear(),v.clear()}}function s6(e,t){return{convert:function(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var c6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sp({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sl(new pf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l6=class extends le{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,l=1,u=null,d=null,f=null,_=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new c6,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new U,k=null,A=null,j=new eg;j.viewport=new _t;let M=new eg;M.viewport=new _t;let N=[j,M],P=new cg,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new gr,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new gr,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new gr,E[e]=t),t.getHandSpace()};function I(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function L(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,L),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}ee=null,F=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),v=null,_=null,f=null,r=null,T=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return _===null?v:_},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,L),r.addEventListener(`inputsourceschange`,te),C.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,s=null;C.depth&&(s=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?g:h,a=C.stencil?p:c);let l={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};f=this.getBinding(),_=f.createProjectionLayer(l),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),T=new tn(_.textureWidth,_.textureHeight,{format:m,type:o,depthTexture:new uu(_.textureWidth,_.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new tn(v.framebufferWidth,v.framebufferHeight,{format:m,type:o,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(s),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function R(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;R(P,i);for(let e=0;e<a.length;e++)R(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,P,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(_!==null||v!==null)return l},this.setFoveation=function(e){l=e,_!==null&&(_.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(e){return S[e]};let re=null,ie=new e_;ie.setAnimationLoop(function(t,i){if(d=i.getViewerPose(u||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(v!==null)a=v.getViewport(r);else{let t=f.getViewSubImage(_,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=N[n];o===void 0&&(o=new eg,o.layers.enable(n),o.viewport=new _t,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new fu,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}};let u6=/*@__PURE__*/ new rn,d6=/*@__PURE__*/ new G;d6.set(-1,0,0,0,1,0,0,0,1);function f6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(u6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(d6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function a(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function o(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function c(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function l(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function u(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function d(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function f(e,t){t.matcap&&(e.matcap.value=t.matcap)}function p(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,rp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,t,n,m,h){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?r(e,t):t.isMeshLambertMaterial?(r(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(r(e,t),l(e,t)):t.isMeshPhongMaterial?(r(e,t),c(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(r(e,t),u(e,t),t.isMeshPhysicalMaterial&&d(e,t,h)):t.isMeshMatcapMaterial?(r(e,t),f(e,t)):t.isMeshDepthMaterial?r(e,t):t.isMeshDistanceMaterial?(r(e,t),p(e,t)):t.isMeshNormalMaterial?r(e,t):t.isLineBasicMaterial?(i(e,t),t.isLineDashedMaterial&&a(e,t)):t.isPointsMaterial?o(e,t,n,m):t.isSpriteMaterial?s(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}}}function p6(e,t,n,r){let i={},a={};function o(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function s(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(t,n,r,i){if(u(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=p(i,!0);l(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function u(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)d(i[n],e,n)===!0&&(t=!0);return t}return d(i,r,a)}function d(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=p(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function m(t){let n=t.target;n.removeEventListener(`dispose`,m),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(e,n){let c=i[e.id];c===void 0&&(f(e),c=o(e),i[e.id]=c,e.addEventListener(`dispose`,m));let l=n.program;r.updateUBOMapping(e,l);let u=t.render.frame;a[e.id]!==u&&(s(e),a[e.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}let m6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),h6=null;function g6(){return h6===null&&(h6=new ul(m6,16,16,y,u),h6.name=`DFG_LUT`,h6.minFilter=i,h6.magFilter=i,h6.wrapS=t,h6.wrapT=t,h6.generateMipmaps=!1,h6.needsUpdate=!0),h6}var _6=class{constructor(e={}){let{canvas:t=ne(),context:n=null,depth:r=!0,stencil:i=!1,alpha:l=!1,antialias:m=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:S=!1,outputBufferType:C=o}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=l;let T=C,E=/* @__PURE__ */ new Set([x,b,v]),D=/* @__PURE__ */ new Set([o,c,s,p,d,f]),O=/* @__PURE__ */ new Uint32Array(4),k=/* @__PURE__ */ new Int32Array(4),j={textures:[],min:[],max:[],resolution:[]},M=null,N=null,P=[],ee=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,te=!1,R=null,re=null,ae=null,oe=null;this._outputColorSpace=A;let ce=0,le=0,V=null,ue=-1,de=null,fe=new _t,pe=new _t,H=null,me=new X(0),he=0,ge=t.width,_e=t.height,et=1,tt=null,nt=null,U=new _t(0,0,ge,_e),rt=new _t(0,0,ge,_e),it=!1,at=new au,G=new su,ot=!1,st=!1,ct=new rn,lt=new W,ut=new _t,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return V===null?et:1}let q=n;function mt(e,n){return t.getContext(e,n)}let ht,gt,J,en,Y,nn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,er,tr,nr,rr;try{let e={alpha:!0,depth:r,stencil:i,antialias:m,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:y};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,or,!1),t.addEventListener(`webglcontextrestored`,sr,!1),t.addEventListener(`webglcontextcreationerror`,cr,!1),q===null){let t=`webgl2`;if((q=mt(t,e))===null)throw mt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ir()}catch(e){throw t.removeEventListener(`webglcontextlost`,or,!1),t.removeEventListener(`webglcontextrestored`,sr,!1),t.removeEventListener(`webglcontextcreationerror`,cr,!1),B(`WebGLRenderer: `+e.message),e}function ir(){ht=new o1(q),ht.init(),tr=new s6(q,ht),gt=new u_(q,ht,e,tr),J=new a6(q,ht),gt.reversedDepthBuffer&&S&&J.buffers.depth.setReversed(!0),re=q.createFramebuffer(),ae=q.createFramebuffer(),oe=q.createFramebuffer(),en=new l1(q),Y=new a3,nn=new o6(q,ht,J,Y,gt,tr,en),an=new a1(L),on=new t_(q),nr=new c_(q,on),sn=new s1(q,on,en,nr),cn=new d1(q,sn,on,nr,en),gn=new u1(q,gt,nn),pn=new d_(Y),ln=new i3(L,an,ht,gt,nr,pn),un=new f6(L,Y),dn=new l3,fn=new g3(ht),hn=new s_(L,an,J,cn,w,h),mn=new i6(L,cn,gt),rr=new p6(q,en,gt,J),_n=new l_(q,ht,en),er=new c1(q,ht,en),en.programs=ln.programs,L.capabilities=gt,L.extensions=ht,L.properties=Y,L.renderLists=dn,L.shadowMap=mn,L.state=J,L.info=en}T!==1009&&(F=new p1(T,t.width,t.height,m,r,i));let ar=new l6(L,q);this.xr=ar,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ht.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(e){e!==void 0&&(et=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){ar.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*et),t.height=Math.floor(n*et),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*et,_e*et).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,et=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(U)},this.setViewport=function(e,t,n,r){e.isVector4?U.set(e.x,e.y,e.z,e.w):U.set(e,t,n,r),J.viewport(fe.copy(U).multiplyScalar(pt()).round())},this.getScissor=function(e){return e.copy(rt)},this.setScissor=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),J.scissor(pe.copy(rt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(e){J.setScissorTest(it=e)},this.setOpaqueSort=function(e){tt=e},this.setTransparentSort=function(e){nt=e},this.getClearColor=function(e){return e.copy(hn.getClearColor())},this.setClearColor=function(){hn.setClearColor(...arguments)},this.getClearAlpha=function(){return hn.getClearAlpha()},this.setClearAlpha=function(){hn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(V!==null){let t=V.texture.format;e=E.has(t)}if(e){let e=V.texture.type,t=D.has(e),n=hn.getClearColor(),r=hn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(O[0]=i,O[1]=a,O[2]=o,O[3]=r,q.clearBufferuiv(q.COLOR,0,O)):(k[0]=i,k[1]=a,k[2]=o,k[3]=r,q.clearBufferiv(q.COLOR,0,k))}else r|=q.COLOR_BUFFER_BIT}t&&(r|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&q.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,or,!1),t.removeEventListener(`webglcontextrestored`,sr,!1),t.removeEventListener(`webglcontextcreationerror`,cr,!1),hn.dispose(),dn.dispose(),fn.dispose(),nn.dispose(),Y.dispose(),an.dispose(),cn.dispose(),sn.dispose(),nr.dispose(),rr.dispose(),ln.dispose(),ar.dispose(),ar.removeEventListener(`sessionstart`,fr),ar.removeEventListener(`sessionend`,pr),mr.stop()};function or(e){e.preventDefault(),ie(`WebGLRenderer: Context Lost.`),te=!0}function sr(){ie(`WebGLRenderer: Context Restored.`),te=!1;let e=en.autoReset,t=mn.enabled,n=mn.autoUpdate,r=mn.needsUpdate,i=mn.type;ir(),en.autoReset=e,mn.enabled=t,mn.autoUpdate=n,mn.needsUpdate=r,mn.type=i}function cr(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lr(e){let t=e.target;t.removeEventListener(`dispose`,lr),function(e){(function(e){let t=Y.get(e).programs;t!==void 0&&(t.forEach(function(e){ln.releaseProgram(e)}),e.isShaderMaterial&&ln.releaseShaderCache(e))})(e),Y.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=si(e,t,n,r,i);J.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=sn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nr.setup(i,r,s,n,c);let h,g=_n;if(c!==null&&(h=on.get(c),(g=er).setIndex(h)),i.isMesh)r.wireframe===!0?(J.setLineWidth(r.wireframeLinewidth*pt()),g.setMode(q.LINES)):g.setMode(q.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),J.setLineWidth(e*pt()),i.isLineSegments?g.setMode(q.LINES):i.isLineLoop?g.setMode(q.LINE_LOOP):g.setMode(q.LINE_STRIP)}else i.isPoints?g.setMode(q.POINTS):i.isSprite&&g.setMode(q.TRIANGLES);if(i.isBatchedMesh){if(ht.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?on.get(c).bytesPerElement:1,o=Y.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(q,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ur(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),ot===!0&&pn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ri(e,t,r),e.side=0,e.needsUpdate=!0,ri(e,t,r),e.side=2):ri(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),N=fn.get(n),N.init(t),ee.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),R!==null&&R.updateLights(N.state.lightsArray),st=this.localClippingEnabled,(ot=pn.init(this.clippingPlanes,st))===!0&&pn.setGlobalState(this.clippingPlanes,t),R!==null&&mn.render(N.state.shadowsArray,n,t);let r=/* @__PURE__ */ new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ur(o,n,t,e),r.add(o)}else ur(i,n,t,e),r.add(i)}}),N=ee.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Y.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ht.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dr=null;function fr(){mr.stop()}function pr(){mr.start()}let mr=new e_;mr.setAnimationLoop(function(e){dr&&dr(e)}),typeof self<`u`&&mr.setContext(self),this.setAnimationLoop=function(e){dr=e,ar.setAnimationLoop(e),e===null?mr.stop():mr.start()},ar.addEventListener(`sessionstart`,fr),ar.addEventListener(`sessionend`,pr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;R!==null&&R.renderStart(e,t);let n=ar.enabled===!0&&ar.isPresenting===!0,r=F!==null&&(V===null||n)&&F.begin(L,V);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ar.enabled===!0&&ar.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ar.cameraAutoUpdate===!0&&ar.updateCamera(t),t=ar.getCamera()),e.isScene===!0&&e.onBeforeRender(L,e,t,V),N=fn.get(e,ee.length),N.init(t),N.state.textureUnits=nn.getTextureUnits(),ee.push(N),ct.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?G.setFromArrayCamera(t):at.setFromProjectionMatrix(ct,I,t.reversedDepth),st=this.localClippingEnabled,ot=pn.init(this.clippingPlanes,st),M=dn.get(e,P.length),M.init(),P.push(M),this.info.render.frame++,ar.enabled===!0&&ar.isPresenting===!0){let e=L.xr.getDepthSensingMesh();e!==null&&hr(e,t,-1/0,L.sortObjects)}hr(e,t,0,L.sortObjects),M.finish(),R!==null&&R.updateLights(N.state.lightsArray),L.sortObjects===!0&&M.sort(tt,nt),(ft=ar.enabled===!1||ar.isPresenting===!1||ar.hasDepthSensing()===!1)&&hn.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),ot===!0&&pn.beginShadows();let i=N.state.shadowsArray;if(mn.render(i,e,t),ot===!0&&pn.endShadows(),(r&&F.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_r(n,r,e,i[t]);ft&&hn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gr(M,e,n,n.viewport)}}else r.length>0&&_r(n,r,e,t),ft&&hn.render(e),gr(M,e,t)}V!==null&&le===0&&(nn.updateMultisampleRenderTarget(V),nn.updateRenderTargetMipmap(V)),r&&F.end(L),e.isScene===!0&&e.onAfterRender(L,e,t),nr.resetDefaultState(),ue=-1,de=null,ee.pop(),ee.length>0?(N=ee[ee.length-1],nn.setTextureUnits(N.state.textureUnits),ot===!0&&pn.setGlobalState(L.clippingPlanes,N.state.camera)):N=null,P.pop(),M=P.length>0?P[P.length-1]:null,R!==null&&R.renderEnd()};function hr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?G:at;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ct);let i=cn.update(e),a=e.material;a.visible&&M.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?G:at;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=cn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(ct)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,ut.z,s,t)}}else a.visible&&M.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hr(i[e],t,n,r)}function gr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),ot===!0&&pn.setGlobalState(L.clippingPlanes,n),r&&J.viewport(fe.copy(r)),i.length>0&&ei(i,t,n),a.length>0&&ei(a,t,n),o.length>0&&ei(o,t,n),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function _r(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=ht.has(`EXT_color_buffer_half_float`)||ht.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new tn(1,1,{generateMipmaps:!0,type:e?u:o,minFilter:a,samples:Math.max(4,gt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let s=N.state.transmissionRenderTarget[r.id],c=r.viewport||fe;s.setSize(c.z*L.transmissionResolutionScale,c.w*L.transmissionResolutionScale);let l=L.getRenderTarget(),d=L.getActiveCubeFace(),f=L.getActiveMipmapLevel();L.setRenderTarget(s),L.getClearColor(me),(he=L.getClearAlpha())<1&&L.setClearColor(0xffffff,.5),L.clear(),ft&&hn.render(n);let p=L.toneMapping;L.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),ot===!0&&pn.setGlobalState(L.clippingPlanes,r),ei(e,n,r),nn.updateMultisampleRenderTarget(s),nn.updateRenderTargetMipmap(s),ht.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ti(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(nn.updateMultisampleRenderTarget(s),nn.updateRenderTargetMipmap(s))}L.setRenderTarget(l,d,f),L.setClearColor(me,he),m!==void 0&&(r.viewport=m),L.toneMapping=p}function ei(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ti(o,t,n,s,l,c)}}function ti(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(L,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(L,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,L.renderBufferDirect(n,t,r,i,e,a),i.side=2):L.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(L,t,n,r,i,a)}function ni(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ri(e,t,n){t.isScene!==!0&&(t=dt);let r=Y.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=ln.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=ln.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=an.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lr),l=/* @__PURE__ */ new Map,r.programs=l,r.programVariants=/* @__PURE__ */ new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return oi(e,s),d}else s.uniforms=ln.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,L),d=ln.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=pn.uniform),oi(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ni(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ii(e,t,n,r,i){let a=Y.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ri(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ai(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=i2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function oi(e,t){let n=Y.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function si(e,t,n,r,i){t.isScene!==!0&&(t=dt),nn.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=V===null?L.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=an.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(h=L.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Y.get(r),y=N.state.lights;if(ot===!0&&(st===!0||e!==de)){let t=e===de&&r.id===ue;pn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==pn.numPlanes||v.numIntersection!==pn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ni(N.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ii(r,t,i,s,h):ri(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(J.useProgram(S.program)&&(T=w=C=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){J.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(q,`projectionMatrix`,e.projectionMatrix),E.setValue(q,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(q,lt.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&E.setValue(q,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(q,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(q,`sunShadowMap`,y.state.sunShadowMap,nn),y.state.directionalShadowMap.length>0&&E.setValue(q,`directionalShadowMap`,y.state.directionalShadowMap,nn),y.state.spotShadowMap.length>0&&E.setValue(q,`spotShadowMap`,y.state.spotShadowMap,nn),y.state.pointShadowMap.length>0&&E.setValue(q,`pointShadowMap`,y.state.pointShadowMap,nn)),i.isSkinnedMesh){E.setOptional(q,i,`bindMatrix`),E.setOptional(q,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(q,`boneTexture`,e.boneTexture,nn))}i.isBatchedMesh&&(E.setOptional(q,i,`batchingTexture`),E.setValue(q,`batchingTexture`,i._matricesTexture,nn),E.setOptional(q,i,`batchingIdTexture`),E.setValue(q,`batchingIdTexture`,i._indirectTexture,nn),E.setOptional(q,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(q,`batchingColorTexture`,i._colorsTexture,nn));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&gn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(q,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=g6()),w){if(E.setValue(q,`toneMappingExposure`,L.toneMappingExposure),v.needsLights&&ci(D,T),a&&r.fog===!0&&un.refreshFogUniforms(D,a),un.refreshMaterialUniforms(D,r,et,_e,N.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=j,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}i2.upload(q,ai(v),D,nn)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(i2.upload(q,ai(v),D,nn),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(q,`center`,i.center),E.setValue(q,`modelViewMatrix`,i.modelViewMatrix),E.setValue(q,`normalMatrix`,i.normalMatrix),E.setValue(q,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rr.update(n,S),rr.bind(n,S)}}return S}function ci(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(e,t,n){let r=Y.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Y.get(e.texture).__webglTexture=t,Y.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Y.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){V=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=Y.get(e);if(o.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(q.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),H=e.scissorTest,J.viewport(fe),J.scissor(pe),J.setScissorTest(H),ue=-1;return}if(o.__webglFramebuffer===void 0)nn.setupRenderTarget(e);else if(o.__hasExternalTextures)nn.rebindTextures(e,Y.get(e.texture).__webglTexture,Y.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Y.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);nn.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Y.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&nn.useMultisampledRTT(e)===!1?Y.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),H=e.scissorTest}else fe.copy(U).multiplyScalar(et).floor(),pe.copy(rt).multiplyScalar(et).floor(),H=it;if(n!==0&&(r=re),J.bindFramebuffer(q.FRAMEBUFFER,r)&&J.drawBuffers(e,r),J.viewport(fe),J.scissor(pe),J.setScissorTest(H),i){let r=Y.get(e.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Y.get(e.textures[t]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Y.get(e.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function li(e){let t=Y.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){J.bindFramebuffer(q.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+s);let u=li(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&q.readPixels(t,n,r,i,tr.convert(c),tr.convert(l),a)}finally{let e=V===null?null:Y.get(V).__webglFramebuffer;J.bindFramebuffer(q.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Y.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){J.bindFramebuffer(q.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+s);let d=li(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,f),q.bufferData(q.PIXEL_PACK_BUFFER,a.byteLength,q.STREAM_READ),q.readPixels(t,n,r,i,tr.convert(l),tr.convert(u),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let p=V===null?null:Y.get(V).__webglFramebuffer;J.bindFramebuffer(q.FRAMEBUFFER,p);let m=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await se(q,m,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,f),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,a),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(f),q.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;nn.setTexture2D(e,0),q.copyTexSubImage2D(q.TEXTURE_2D,n,0,0,o,s,i,a),J.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tr.convert(t.format),_=tr.convert(t.type),v;t.isData3DTexture?(nn.setTexture3D(t,0),v=q.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(nn.setTexture2DArray(t,0),v=q.TEXTURE_2D_ARRAY):(nn.setTexture2D(t,0),v=q.TEXTURE_2D),J.activeTexture(q.TEXTURE0),J.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,t.flipY),J.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),J.pixelStorei(q.UNPACK_ALIGNMENT,t.unpackAlignment);let y=J.getParameter(q.UNPACK_ROW_LENGTH),b=J.getParameter(q.UNPACK_IMAGE_HEIGHT),x=J.getParameter(q.UNPACK_SKIP_PIXELS),S=J.getParameter(q.UNPACK_SKIP_ROWS),C=J.getParameter(q.UNPACK_SKIP_IMAGES);J.pixelStorei(q.UNPACK_ROW_LENGTH,h.width),J.pixelStorei(q.UNPACK_IMAGE_HEIGHT,h.height),J.pixelStorei(q.UNPACK_SKIP_PIXELS,l),J.pixelStorei(q.UNPACK_SKIP_ROWS,u),J.pixelStorei(q.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Y.get(e),r=Y.get(t),h=Y.get(n.__renderTarget),g=Y.get(r.__renderTarget);J.bindFramebuffer(q.READ_FRAMEBUFFER,h.__webglFramebuffer),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Y.get(e).__webglTexture,i,d+n),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Y.get(t).__webglTexture,a,m+n)),q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,q.DEPTH_BUFFER_BIT,q.NEAREST);J.bindFramebuffer(q.READ_FRAMEBUFFER,null),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Y.has(e)){let n=Y.get(e),r=Y.get(t);J.bindFramebuffer(q.READ_FRAMEBUFFER,ae),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,n.__webglTexture,i),T?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,r.__webglTexture,a),i===0?T?q.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):q.copyTexSubImage2D(v,a,f,p,l,u,o,s):q.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,q.COLOR_BUFFER_BIT,q.NEAREST);J.bindFramebuffer(q.READ_FRAMEBUFFER,null),J.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?q.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):q.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):q.texSubImage2D(q.TEXTURE_2D,a,f,p,o,s,g,_,h);J.pixelStorei(q.UNPACK_ROW_LENGTH,y),J.pixelStorei(q.UNPACK_IMAGE_HEIGHT,b),J.pixelStorei(q.UNPACK_SKIP_PIXELS,x),J.pixelStorei(q.UNPACK_SKIP_ROWS,S),J.pixelStorei(q.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&q.generateMipmap(v),J.unbindTexture()},this.initRenderTarget=function(e){Y.get(e).__webglFramebuffer===void 0&&nn.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?nn.setTextureCube(e,0):e.isData3DTexture?nn.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?nn.setTexture2DArray(e,0):nn.setTexture2D(e,0),J.unbindTexture()},this.resetState=function(){ce=0,le=0,V=null,J.reset(),nr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return I}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},eb=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,x=b=0,C=S=1,w=0):g>=v?(y=1,x=b=0,S=1,C=0,w=1):(b=y=0,S=x=1,C=0,w=1):_<v?(b=y=0,x=1,S=0,w=C=1):g<v?(y=0,b=1,S=x=0,w=C=1):(y=0,b=1,x=0,C=S=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,M=_-1+3*d,N=v-1+3*d,P=c&255,ee=l&255,F=u&255,I=this.perm[P+this.perm[ee+this.perm[F]]]%12,L=this.perm[P+y+this.perm[ee+b+this.perm[F+x]]]%12,te=this.perm[P+S+this.perm[ee+C+this.perm[F+w]]]%12,R=this.perm[P+1+this.perm[ee+1+this.perm[F+1]]]%12,ne=.6-g*g-_*_-v*v;ne<0?r=0:(ne*=ne,r=ne*ne*this._dot3(this.grad3[I],g,_,v));let re=.6-T*T-E*E-D*D;re<0?i=0:(re*=re,i=re*re*this._dot3(this.grad3[L],T,E,D));let ie=.6-O*O-k*k-A*A;ie<0?a=0:(ie*=ie,a=ie*ie*this._dot3(this.grad3[te],O,k,A));let ae=.6-j*j-M*M-N*N;return ae<0?o=0:(ae*=ae,o=ae*ae*this._dot3(this.grad3[R],j,M,N)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,M=T>D?2:0,N=+(E>D),P=O+k+A+j+M+N,ee=+(a[P][0]>=3),F=+(a[P][1]>=3),I=+(a[P][2]>=3),L=+(a[P][3]>=3),te=+(a[P][0]>=2),R=+(a[P][1]>=2),ne=+(a[P][2]>=2),re=+(a[P][3]>=2),ie=+(a[P][0]>=1),ae=+(a[P][1]>=1),z=+(a[P][2]>=1),B=+(a[P][3]>=1),oe=w-ee+c,se=T-F+c,ce=E-I+c,le=D-L+c,V=w-te+2*c,ue=T-R+2*c,de=E-ne+2*c,fe=D-re+2*c,pe=w-ie+3*c,H=T-ae+3*c,me=E-z+3*c,he=D-B+3*c,ge=w-1+4*c,_e=T-1+4*c,et=E-1+4*c,tt=D-1+4*c,nt=h&255,U=g&255,rt=_&255,W=v&255,it=o[nt+o[U+o[rt+o[W]]]]%32,at=o[nt+ee+o[U+F+o[rt+I+o[W+L]]]]%32,G=o[nt+te+o[U+R+o[rt+ne+o[W+re]]]]%32,ot=o[nt+ie+o[U+ae+o[rt+z+o[W+B]]]]%32,st=o[nt+1+o[U+1+o[rt+1+o[W+1]]]]%32,ct=.6-w*w-T*T-E*E-D*D;ct<0?l=0:(ct*=ct,l=ct*ct*this._dot4(i[it],w,T,E,D));let K=.6-oe*oe-se*se-ce*ce-le*le;K<0?u=0:(K*=K,u=K*K*this._dot4(i[at],oe,se,ce,le));let lt=.6-V*V-ue*ue-de*de-fe*fe;lt<0?d=0:(lt*=lt,d=lt*lt*this._dot4(i[G],V,ue,de,fe));let ut=.6-pe*pe-H*H-me*me-he*he;ut<0?f=0:(ut*=ut,f=ut*ut*this._dot4(i[ot],pe,H,me,he));let dt=.6-ge*ge-_e*_e-et*et-tt*tt;return dt<0?p=0:(dt*=dt,p=dt*dt*this._dot4(i[st],ge,_e,et,tt)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}};function tb(e=1){let t=e>>>0,n=()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296};return n.random=n,n.khoang=(e,t)=>e+(t-e)*n(),n}tb(20261220);let nb=new eb({random:tb(7)});function rb(e,t,n,r=4){let i=0,a=.5,o=1;for(let s=0;s<r;s++)i+=a*nb.noise3d(e*o,t*o,n*o),o*=2.03,a*=.5;return i}let ib={uTime:{value:0},uSunDir:{value:new W(0,1,0)},uSunCol:{value:new X(1,.8,.6)},uDem:{value:0},uPhanChieu:{value:0},uSuongMt:{value:new W(0,0,-1)},uSuongMtMau:{value:new X(1,.7,.4)},uSuongCao:{value:new U(0,.02)}},ab=`
vec3 nh_hash33(vec3 p){
	p = fract(p * vec3(0.1031, 0.1030, 0.0973));
	p += dot(p, p.yxz + 33.33);
	return fract((p.xxy + p.yxx) * p.zyx) * 2.0 - 1.0;
}
float nh_noise(vec3 p){
	vec3 i = floor(p); vec3 f = fract(p);
	vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
	return mix(mix(mix(dot(nh_hash33(i), f),
	                   dot(nh_hash33(i + vec3(1,0,0)), f - vec3(1,0,0)), u.x),
	               mix(dot(nh_hash33(i + vec3(0,1,0)), f - vec3(0,1,0)),
	                   dot(nh_hash33(i + vec3(1,1,0)), f - vec3(1,1,0)), u.x), u.y),
	           mix(mix(dot(nh_hash33(i + vec3(0,0,1)), f - vec3(0,0,1)),
	                   dot(nh_hash33(i + vec3(1,0,1)), f - vec3(1,0,1)), u.x),
	               mix(dot(nh_hash33(i + vec3(0,1,1)), f - vec3(0,1,1)),
	                   dot(nh_hash33(i + vec3(1,1,1)), f - vec3(1,1,1)), u.x), u.y), u.z);
}
float nh_fbm(vec3 p, int bac){
	float s = 0.0, a = 0.5;
	for (int i = 0; i < 6; i++){
		if (i >= bac) break;
		s += a * nh_noise(p);
		p = p * 2.03 + vec3(1.7, 9.2, 3.1);
		a *= 0.5;
	}
	return s;
}
float nh_hash12(vec2 p){
	vec3 p3 = fract(vec3(p.xyx) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}
`;function ob(e){if(e.userData.daGan)return e;e.userData.daGan=!0;let t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{Object.assign(n.uniforms,ib),t&&t.call(e,n,r)},e}function sb(e){e.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(ob)})}function cb(e){let t=Object.keys(e[0].attributes),n=e[0].index!==null,r=0,i=0;for(let t of e)r+=t.attributes.position.count,n&&(i+=t.index.count);let a=new _o;for(let n of t){let t=e[0].attributes[n].itemSize,i=new Float32Array(r*t),o=0;for(let t of e)i.set(t.attributes[n].array,o),o+=t.attributes[n].array.length;a.setAttribute(n,new no(i,t))}if(n){let t=new Uint32Array(i),n=0,r=0;for(let i of e){for(let e=0;e<i.index.count;e++)t[n+e]=i.index.array[e]+r;n+=i.index.count,r+=i.attributes.position.count}a.setIndex(new no(t,1))}return a}function lb(e,t=1e-4){let n=e.attributes.position,r=/* @__PURE__ */ new Map,i=[],a=[];for(let e=0;e<n.count;e++){let o=n.getX(e),s=n.getY(e),c=n.getZ(e),l=Math.round(o/t)+`_`+Math.round(s/t)+`_`+Math.round(c/t),u=r.get(l);u===void 0&&(u=i.length/3,r.set(l,u),i.push(o,s,c)),a.push(u)}let o=new _o;return o.setAttribute(`position`,new Z(i,3)),o.setIndex(a),o}function ub(e={}){let t=new lp({color:e.mau||0xffffff,roughness:.9,metalness:0});return t.defines=t.defines||{},e.coAO!==!1&&(t.defines.DA_AO=``),e.gach&&(t.defines.DA_GACH=``),t.defines.DA_REU=e.reu===void 0?`1.0`:String(e.reu.toFixed?e.reu.toFixed(2):e.reu),t.envMapIntensity=.55,t.onBeforeCompile=t=>{Object.assign(t.uniforms,ib),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
				#ifdef DA_AO
				attribute float aAO;
				#endif
				varying float vAO; varying vec3 vWPos; varying vec3 vWNor;`).replace(`#include <project_vertex>`,`#include <project_vertex>
				{
					mat4 daM = modelMatrix;
					#ifdef USE_INSTANCING
					daM = modelMatrix * instanceMatrix;
					#endif
					vWPos = (daM * vec4(transformed, 1.0)).xyz;
					vWNor = normalize(mat3(daM) * objectNormal);
					#ifdef DA_AO
					vAO = aAO;
					#else
					vAO = 1.0;
					#endif
				}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
				varying float vAO; varying vec3 vWPos; varying vec3 vWNor;
				uniform float uTime; uniform float uDem; uniform float uPhanChieu;
				${ab}
				// fbm 4 tầng có tầng cao mờ dần theo khoảng cách: ở xa, tầng nhỏ chỉ còn nhỏ hơn một điểm ảnh
				// nên bỏ được mà không đổi hình. Trọng số mờ dần liên tục nên không có đường ranh.
				float da_fbm4(vec3 p, float w3, float w4){
					float s = 0.5 * nh_noise(p);
					p = p * 2.03 + vec3(1.7, 9.2, 3.1);
					s += 0.25 * nh_noise(p);
					p = p * 2.03 + vec3(1.7, 9.2, 3.1);
					if (w3 > 0.0) s += 0.125 * w3 * nh_noise(p);
					p = p * 2.03 + vec3(1.7, 9.2, 3.1);
					if (w4 > 0.0) s += 0.0625 * w4 * nh_noise(p);
					return s;
				}`).replace(`#include <map_fragment>`,`
				vec3 wp = vWPos;
				vec3 wn = normalize(vWNor);
				float daDist = length(wp - cameraPosition);
				float daLod = clamp(1.0 - daDist / 300.0, 0.0, 1.0);
				// re = 1 khi đang vẽ ảnh phản chiếu nước: dùng ít tầng nhiễu (ảnh đó bị sóng làm nhoè)
				float re = uPhanChieu;
				float n1 = da_fbm4(wp * 0.045, re > 0.5 ? 0.0 : (1.0-smoothstep(450.0,700.0,daDist)), re > 0.5 ? 0.0 : (1.0-smoothstep(200.0,320.0,daDist)));
				float n2 = nh_noise(wp * vec3(0.42, 0.045, 0.42));
				float strata = smoothstep(0.25, 0.95, sin(wp.y * 1.15 + n1 * 7.0) * 0.5 + 0.5);
				vec3 cDa = mix(vec3(0.13, 0.125, 0.115), vec3(0.31, 0.285, 0.24), clamp(n1 * 0.9 + 0.5, 0.0, 1.0));
				cDa *= 0.82 + 0.22 * strata;
				float vet = smoothstep(0.0, 0.42, n2);
				cDa = mix(cDa, cDa * vec3(0.42, 0.44, 0.48), vet * 0.75);
				float sat = smoothstep(0.32, 0.62, nh_noise(wp * vec3(0.22, 0.04, 0.22) + 11.0));
				cDa = mix(cDa, vec3(0.36, 0.17, 0.06), sat * 0.32);
				float dom = (daDist < 320.0 && re < 0.5) ? smoothstep(0.55, 0.72, nh_noise(wp * 0.9 + 5.0) * 0.5 + 0.5) * smoothstep(320.0, 220.0, daDist) : 0.0;
				cDa = mix(cDa, vec3(0.55, 0.52, 0.42), dom * 0.25 * (1.0 - vet));
				#ifdef DA_GACH
				{
					// mạch vữa giữa các khối đá xây
					float hangGach = wp.y / 0.62;
					float lech = mod(floor(hangGach), 2.0) * 0.5;
					float goc = uTamGach.z > 0.0 ? atan(wp.z - uTamGach.y, wp.x - uTamGach.x) * uTamGach.z / 1.25 : wp.x / 1.25;
					vec2 o = vec2(fract(goc + lech), fract(hangGach));
					float mach = min(min(o.x, 1.0 - o.x) * 1.25 / 0.07, min(o.y, 1.0 - o.y) * 0.62 / 0.05);
					float mo = clamp(length(fwidth(vec2(goc, hangGach))) * 3.0, 0.0, 1.0);
					float vua = mix(1.0 - smoothstep(0.6, 1.0, mach), 0.12, mo);
					float khoi = nh_hash12(floor(vec2(goc + lech, hangGach)));
					cDa *= mix(0.8 + 0.4 * khoi, 1.0, mo);
					cDa = mix(cDa, vec3(0.12, 0.11, 0.1), vua * 0.8);
				}
				#endif
				float reu = DA_REU * smoothstep(0.3, 0.72, wn.y + 0.45 * n1 + (daDist < 400.0 && re < 0.5 ? 0.12 * smoothstep(400.0, 300.0, daDist) * nh_noise(wp * 0.8) : 0.0));
				vec3 cReu = mix(vec3(0.045, 0.085, 0.02), vec3(0.15, 0.21, 0.045), clamp(nh_noise(wp * 0.35) * 0.6 + 0.5, 0.0, 1.0));
				float uot = 1.0 - smoothstep(0.3, 2.8, wp.y + 0.6 * n1);
				vec3 cMau = mix(cDa, cReu, reu);
				cMau = mix(cMau, cMau * vec3(0.3, 0.34, 0.29), uot);
				cMau = mix(cMau, vec3(0.03, 0.06, 0.035), uot * (1.0 - smoothstep(-0.4, 0.9, wp.y)) * 0.6);
				cMau *= vAO;
				diffuseColor.rgb *= cMau;
				float daRough = mix(0.86, 0.97, reu);
				daRough = mix(daRough, 0.22, uot);
			`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = daRough;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
				{
					// Độ gồ nhỏ chỉ thấy ở gần: xa hơn 262 đơn vị (hệ số bs gần 0) hoặc trong ảnh phản chiếu thì bỏ.
					// Đạo hàm dFdx/dFdy tính NGOÀI nhánh if để luôn hợp lệ.
					float hb = 0.0;
					if (daDist < 262.0 && re < 0.5) {
						hb = da_fbm4(wp * 0.55, (1.0-smoothstep(120.0,200.0,daDist)), 0.0) * 0.55 + abs(nh_noise(wp * vec3(1.4, 0.22, 1.4))) * 0.35;
						if (daLod > 0.0) hb += nh_noise(wp * 3.7) * 0.05 * daLod;
					}
					float bs = (1.0-smoothstep(8.0,260.0,daDist)) * (1.0 - uot * 0.6);
					vec2 dHdxy = vec2(dFdx(hb), dFdy(hb)) * bs;
					vec3 sX = dFdx(-vViewPosition); vec3 sY = dFdy(-vViewPosition);
					vec3 R1 = cross(sY, normal); vec3 R2 = cross(normal, sX);
					float fDet = dot(sX, R1) * faceDirection;
					vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
					vec3 nMoi = abs(fDet) * normal - vGrad;
					if (dot(nMoi, nMoi) > 1e-20) normal = normalize(nMoi);
				}`),e.gach&&(t.uniforms.uTamGach={value:e.tamGach},t.fragmentShader=t.fragmentShader.replace(`uniform float uTime;`,`uniform float uTime; uniform vec3 uTamGach;`))},t.customProgramCacheKey=()=>`da`+(e.gach?`g`:``)+(e.coAO===!1?`n`:``)+t.defines.DA_REU,t}function db(e,t,n,r,i,a=.6){let o=lb(new df(r,5)),s=o.attributes.position,c=new Float32Array(s.count),l=new W;for(let o=0;o<s.count;o++){l.fromBufferAttribute(s,o).normalize();let u=rb(l.x*1.3+i,l.y*1.3,l.z*1.3-i,4),d=(1-Math.abs(nb.noise3d(l.x*3+i,l.y*3,l.z*3)))**5,f=r*(1+.38*u-.06*d);l.multiplyScalar(f),l.y*=l.y>0?a:.9,s.setXYZ(o,l.x+e,l.y+t,l.z+n),c[o]=Math.max(.35,Math.min(1,.8+u*.6-d*.4))}return o.setAttribute(`aAO`,new no(c,1)),o.computeVertexNormals(),o}function fb(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=tb(31);for(let e=0;e<46;e++){let e=Math.sqrt(n())*512*.4,r=n()*Math.PI*2,i=256+Math.cos(r)*e,a=256+Math.sin(r)*e,o=n.khoang(48,92),s=o*n.khoang(.32,.46);t.save(),t.translate(i,a),t.rotate(r+Math.PI/2+n.khoang(-.7,.7));let c=n.khoang(38,62),l=n.khoang(78,108),u=t.createLinearGradient(0,-o/2,0,o/2);u.addColorStop(0,`hsl(${l},${n.khoang(38,55)}%,${c+8}%)`),u.addColorStop(1,`hsl(${l-8},${n.khoang(40,58)}%,${c-10}%)`),t.fillStyle=u,t.beginPath(),t.moveTo(0,-o/2),t.bezierCurveTo(s,-o/4,s*.8,o/4,0,o/2),t.bezierCurveTo(-s*.8,o/4,-s,-o/4,0,-o/2),t.fill(),t.strokeStyle=`hsla(${l+10},40%,${c+22}%,0.55)`,t.lineWidth=1.6,t.beginPath(),t.moveTo(0,-o/2+3),t.lineTo(0,o/2-2),t.stroke(),t.lineWidth=.9;for(let e=-3;e<=3;e++){if(!e)continue;let n=e*o/9;t.beginPath(),t.moveTo(0,n),t.lineTo(Math.sign(e)*s*.55,n-o/9),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(-Math.sign(e)*s*.55,n-o/9),t.stroke()}t.restore()}let r=new lu(e);return r.colorSpace=A,r.anisotropy=4,r}let pb=null;function mb(){return pb||=fb()}function hb(){let e=new lp({map:mb(),vertexColors:!0,side:2,roughness:.78,metalness:0,alphaTest:.42});return e.envMapIntensity=.5,e.onBeforeCompile=e=>{Object.assign(e.uniforms,ib),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
				{
					vec3 goc = vec3(0.0);
					#ifdef USE_INSTANCING
					goc = instanceMatrix[3].xyz;
					#endif
					float gio = sin(uTime * 1.6 + goc.x * 0.13 + goc.z * 0.11 + position.y * 0.45) * 0.55
					          + sin(uTime * 3.3 + position.x * 1.9 + position.z * 1.7) * 0.25;
					transformed.xz += gio * 0.05 * max(position.y, 0.0) * vec2(1.0, 0.6);
					transformed.y += sin(uTime * 4.1 + position.x * 3.0 + goc.z) * 0.03;
				}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uDem;`).replace(`#include <alphatest_fragment>`,`
				diffuseColor.a = clamp((diffuseColor.a - 0.42) / max(fwidth(diffuseColor.a), 0.0001) + 0.5, 0.0, 1.0);
				if (diffuseColor.a < 0.45) discard;`).replace(`#include <opaque_fragment>`,`
				{
					vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
					float xuyen = pow(max(dot(-normalize(vViewPosition), sunV), 0.0), 4.0);
					outgoingLight += diffuseColor.rgb * uSunCol * xuyen * 0.5 * (1.0 - uDem * 0.85);
				}
				#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`la`,e}function gb(){return new lp({color:4863014,roughness:.95,vertexColors:!0})}function _b(e,t,n,r=7,i=[1,1,1]){let a=new ud(e),o=Math.max(3,e.length*3),s=a.computeFrenetFrames(o,!1),c=[],l=[],u=[];for(let e=0;e<=o;e++){let u=e/o,d=a.getPointAt(u),f=s.normals[e],p=s.binormals[e],m=t+(n-t)*u;for(let e=0;e<r;e++){let t=e/r*Math.PI*2,n=Math.cos(t),a=Math.sin(t);c.push(d.x+m*(n*f.x+a*p.x),d.y+m*(n*f.y+a*p.y),d.z+m*(n*f.z+a*p.z));let o=.7+.3*u;l.push(i[0]*o,i[1]*o,i[2]*o)}}for(let e=0;e<o;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e*r+(t+1)%r,a=(e+1)*r+t,o=(e+1)*r+(t+1)%r;u.push(n,i,a,i,o,a)}let d=new _o;return d.setAttribute(`position`,new Z(c,3)),d.setAttribute(`color`,new Z(l,3)),d.setIndex(u),d.computeVertexNormals(),d}function e8(e,t,n,r,i,a=1){let o=[],s=[],c=[],l=[],u=[],d=new rt,f=new mn,p=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];for(let m=0;m<r;m++){let r=new W(e()*2-1,e()*2-1,e()*2-1);if(r.lengthSq()>1||r.lengthSq()<.01){m--;continue}r.normalize();let h=n*(.55+.45*Math.sqrt(e())),g=t.clone().addScaledVector(r,h);g.y-=r.y<0?.25*n*-r.y:0,f.set(e()*Math.PI*2,e()*Math.PI*2,e()*Math.PI*2),d.setFromEuler(f);let _=i*(.75+.5*e()),v=r.clone().multiplyScalar(.85).add(new W(0,.35,0)).normalize(),y=a*(.32+.68*Math.min(1,Math.max(0,.5+.5*r.y))*(.55+.45*h/n)),b=e()*.12,x=o.length/3;for(let[e,t]of p){let n=new W(e*_,t*_,0).applyQuaternion(d).add(g);o.push(n.x,n.y,n.z),s.push(v.x,v.y,v.z),c.push(e+.5,t+.5),l.push(y*(1-b),y,y*(1-b*2))}u.push(x,x+1,x+2,x,x+2,x+3)}let m=new _o;return m.setAttribute(`position`,new Z(o,3)),m.setAttribute(`normal`,new Z(s,3)),m.setAttribute(`uv`,new Z(c,2)),m.setAttribute(`color`,new Z(l,3)),m.setIndex(u),m}function t8(e,t=1,n=1,r=!1){let i=tb(t),a=[],o=[],s=[.85,.78,.72];if(e===`tan`){let e=[new W(0,-.6,0)],t=0,c=0;for(let n=1;n<=4;n++)t+=i.khoang(-.4,.4),c+=i.khoang(-.4,.4),e.push(new W(t,7*n/4,c));a.push(_b(e,.38,.12,8,s));let l=[new W(t,8.2,c)],u=4+Math.floor(i()*2);for(let e=0;e<u;e++){let n=e/u*Math.PI*2+i()*.8,o=7*i.khoang(.5,.85),d=new W(t*o/7,o,c*o/7),f=i.khoang(2.4,3.6),p=d.clone().add(new W(Math.cos(n)*f,i.khoang(1,2.2),Math.sin(n)*f)),m=d.clone().lerp(p,.5).add(new W(0,.4,0));r||a.push(_b([d,m,p],.16,.05,6,s)),l.push(p.clone().add(new W(0,.6,0)))}l.forEach((e,t)=>o.push(e8(i,e,t?i.khoang(1.8,2.4):2.7,Math.round((t?46:64)*n),1.7,.85+.15*(e.y/9))))}else if(e===`bui`){for(let e=0;e<3;e++){let e=new W(i.khoang(-1.2,1.2),i.khoang(.5,1.1),i.khoang(-1.2,1.2));o.push(e8(i,e,i.khoang(1,1.5),Math.round(26*n),1.15,.8))}a.push(_b([new W(0,-.4,0),new W(.1,.6,0)],.12,.06,5,s))}else{a.push(_b([new W(0,-.6,0),new W(i.khoang(-.2,.2),5.5,0),new W(0,11,0)],.3,.06,7,s));for(let e=0;e<7;e++){let t=2.4+e*9/7,r=2.1*(1-e/7)+.5;o.push(e8(i,new W(0,t,0),r,Math.round(26*n),1.25,.65+.35*e/7))}}return{than:cb(a),la:cb(o)}}function n8(e,t,n,r){let i=t.length,a=new tu(e.la,n,i),o=new tu(e.than,r,i),s=new rn,c=new rt,l=new W,u=new W,d=new X;t.forEach((e,t)=>{u.set(e.x,e.y,e.z),c.setFromAxisAngle(new W(0,1,0),e.xoay||0),e.nghieng&&c.multiply(new rt().setFromEuler(new mn(e.nghieng[0],0,e.nghieng[1]))),l.setScalar(e.co||1),s.compose(u,c,l),a.setMatrixAt(t,s),o.setMatrixAt(t,s),d.setHSL(e.sac??.27,e.dam??.55,e.sang??.5),a.setColorAt(t,d)}),a.userData.tanLa=!0,a.castShadow=o.castShadow=!0,a.receiveShadow=o.receiveShadow=!0,a.customDepthMaterial=new fp({depthPacking:k,map:mb(),alphaTest:.5,side:2}),a.computeBoundingSphere(),o.computeBoundingSphere();let f=new mr;return f.add(o,a),f}var r8=class extends sl{constructor(e,t={}){super(e),this.isWater=!0;let n=this,r=t.textureWidth===void 0?512:t.textureWidth,i=t.textureHeight===void 0?512:t.textureHeight,a=t.clipBias===void 0?0:t.clipBias,o=t.alpha===void 0?1:t.alpha,s=t.time===void 0?0:t.time,c=t.waterNormals===void 0?null:t.waterNormals,l=t.sunDirection===void 0?new W(.70707,.70707,0):t.sunDirection,d=new X(t.sunColor===void 0?0xffffff:t.sunColor),f=new X(t.waterColor===void 0?8355711:t.waterColor),p=t.eye===void 0?new W(0,0,0):t.eye,m=t.distortionScale===void 0?20:t.distortionScale,h=t.side===void 0?0:t.side,g=t.fog!==void 0&&t.fog,_=new ss,v=new W,y=new W,b=new W,x=new rn,S=new W(0,0,-1),C=new _t,w=new W,T=new W,E=new _t,D=new rn,O=new eg,k=new tn(r,i,{type:u}),A={name:`MirrorShader`,uniforms:ip.merge([Q.fog,Q.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new rn},sunColor:{value:new X(8355711)},sunDirection:{value:new W(.70707,.70707,0)},eye:{value:new W},waterColor:{value:new X(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.02;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), reflectionSample + specularLight, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>
				}`},j=new sp({name:A.name,uniforms:ip.clone(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,lights:!0,side:h,fog:g});j.uniforms.mirrorSampler.value=k.texture,j.uniforms.textureMatrix.value=D,j.uniforms.alpha.value=o,j.uniforms.time.value=s,j.uniforms.normalSampler.value=c,j.uniforms.sunColor.value=d,j.uniforms.waterColor.value=f,j.uniforms.sunDirection.value=l,j.uniforms.distortionScale.value=m,j.uniforms.eye.value=p,n.material=j,n.onBeforeRender=function(e,t,r){if(y.setFromMatrixPosition(n.matrixWorld),b.setFromMatrixPosition(r.matrixWorld),x.extractRotation(n.matrixWorld),v.set(0,0,1),v.applyMatrix4(x),w.subVectors(y,b),w.dot(v)>0)return;w.reflect(v).negate(),w.add(y),x.extractRotation(r.matrixWorld),S.set(0,0,-1),S.applyMatrix4(x),S.add(b),T.subVectors(y,S),T.reflect(v).negate(),T.add(y),O.position.copy(w),O.up.set(0,1,0),O.up.applyMatrix4(x),O.up.reflect(v),O.lookAt(T),O.far=r.far,O.updateMatrixWorld(),O.projectionMatrix.copy(r.projectionMatrix),D.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),D.multiply(O.projectionMatrix),D.multiply(O.matrixWorldInverse),_.setFromNormalAndCoplanarPoint(v,y),_.applyMatrix4(O.matrixWorldInverse),C.set(_.normal.x,_.normal.y,_.normal.z,_.constant);let i=O.projectionMatrix;E.x=(Math.sign(C.x)+i.elements[8])/i.elements[0],E.y=(Math.sign(C.y)+i.elements[9])/i.elements[5],E.z=-1,E.w=(1+i.elements[10])/i.elements[14],C.multiplyScalar(2/C.dot(E)),i.elements[2]=C.x,i.elements[6]=C.y,i.elements[10]=C.z+1-a,i.elements[14]=C.w,p.setFromMatrixPosition(r.matrixWorld);let o=e.getRenderTarget(),s=e.xr.enabled,c=e.shadowMap.autoUpdate;n.visible=!1,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(k),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,O),n.visible=!0,e.xr.enabled=s,e.shadowMap.autoUpdate=c,e.setRenderTarget(o);let l=r.viewport;l!==void 0&&e.state.viewport(l)}}};function i8(t=256){let n=tb(99),r=[];for(let e=0;e<48;e++){let e,t;do e=Math.round(n.khoang(-14,14)),t=Math.round(n.khoang(-14,14));while(e*e+t*t<2);let i=Math.hypot(e,t);r.push([e,t,1/i**1.25,n()*Math.PI*2])}let o=new Float32Array(t*t);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let i=0;for(let[a,o,s,c]of r)i+=s*Math.sin(2*Math.PI*(a*n+o*e)/t+c);o[e*t+n]=i}let s=new Uint8Array(t*t*4),c=.9;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=o[e*t+(n+1)%t]-o[e*t+(n-1+t)%t],i=o[(e+1)%t*t+n]-o[(e-1+t)%t*t+n],a=new W(-r*c,-i*c,1).normalize(),l=(e*t+n)*4;s[l]=(a.x*.5+.5)*255,s[l+1]=(a.y*.5+.5)*255,s[l+2]=(a.z*.5+.5)*255,s[l+3]=255}let l=new ul(s,t,t);return l.wrapS=l.wrapT=e,l.magFilter=i,l.minFilter=a,l.generateMipmaps=!0,l.needsUpdate=!0,l}let a8={cao:1024,vua:512,thap:256};function o8(e){let t=new pf(9e3,9e3),n=a8[e]??a8.vua,r=new r8(t,{textureWidth:n,textureHeight:n,waterNormals:i8(),sunDirection:new W(0,1,0),sunColor:0xffd2a0,waterColor:404016,distortionScale:1.6,fog:!0});r.rotation.x=-Math.PI/2,r.material.uniforms.size.value=3.2,r.receiveShadow=!0;let i=r.onBeforeRender;return r.onBeforeRender=function(e,t,n){ib.uPhanChieu.value=1;try{i.call(this,e,t,n)}finally{ib.uPhanChieu.value=0}},r}function s8(e,t){let n=new mr,r=tb(77);for(let i of t){let t=new us({map:e,color:i.mau||0xffffff,transparent:!0,opacity:i.do||.35,depthWrite:!1,fog:!0}),a=new oc(t);a.position.set(i.x,i.y,i.z),a.scale.set(i.co,i.co*(i.det||.55),1),a.material.rotation=r()*Math.PI*2,a.userData={goc:a.position.clone(),toc:r.khoang(.05,.2),pha:r()*10,quay:r.khoang(-.03,.03),doGoc:t.opacity},a.renderOrder=6,n.add(a)}return n.userData.capNhat=e=>{for(let t of n.children){let n=t.userData;t.position.x=n.goc.x+Math.sin(e*n.toc+n.pha)*3,t.position.y=n.goc.y+Math.sin(e*n.toc*.7+n.pha)*.8,t.material.rotation+=n.quay*.016}},n}function c8(e={}){let t=new up({color:e.mau||0xc8923e,metalness:1,roughness:e.nham??.3,clearcoat:.25,clearcoatRoughness:.4});t.envMapIntensity=1.15;let n=e.gi??.5;return t.onBeforeCompile=e=>{Object.assign(e.uniforms,ib),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vDW; varying vec3 vDN;`).replace(`#include <project_vertex>`,`#include <project_vertex>
				{ mat4 dm = modelMatrix;
				#ifdef USE_INSTANCING
				dm = modelMatrix * instanceMatrix;
				#endif
				vDW = (dm * vec4(transformed, 1.0)).xyz; vDN = normalize(mat3(dm) * objectNormal); }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vDW; varying vec3 vDN;
${ab}`).replace(`#include <map_fragment>`,`#include <map_fragment>
				float giN = nh_fbm(vDW * 1.3, 4) * 0.5 + 0.5;
				float gi = smoothstep(0.52, 0.75, giN + vDN.y * 0.18 - 0.05) * ${n.toFixed(2)};
				float xuoc = nh_noise(vDW * vec3(9.0, 0.6, 9.0)) * 0.5 + 0.5;
				diffuseColor.rgb *= 0.86 + 0.22 * xuoc;
				diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.36, 0.28), gi);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.75, gi);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.15, gi);`)},t.customProgramCacheKey=()=>`dong`+n,t}var l8=class e extends sl{constructor(){let t=e.SkyShader,n=new sp({name:t.name,uniforms:ip.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new pu(1,1,1),n),this.isSky=!0}};l8.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new W},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function u8(){let e=new l8;e.scale.setScalar(4500),e.material.uniforms.cloudScale.value=22e-5,e.material.uniforms.cloudSpeed.value=4e-5,e.material.fragmentShader=e.material.fragmentShader.replace(`gl_FragColor = vec4( texColor, 1.0 );`,`gl_FragColor = vec4( clamp( texColor, 0.0, 30000.0 ), 1.0 );`);let t={value:new W(0,.4,-1).normalize()},n={value:0},r=new sl(new mf(4400,64,32),new sp({uniforms:{uTrang:t,uThoiGian:n},vertexShader:`
			varying vec3 vDir;
			void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`
			uniform vec3 uTrang; uniform float uThoiGian;
			varying vec3 vDir;
			${ab}
			float hash13(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
			void main(){
				vec3 d = normalize(vDir);
				float h = d.y;
				vec3 dinh = vec3(0.0025, 0.005, 0.016);
				vec3 chan = vec3(0.018, 0.035, 0.055);
				vec3 c = mix(chan, dinh, pow(clamp(h, 0.0, 1.0), 0.45));
				// dải Ngân Hà
				vec3 trucNH = normalize(vec3(0.3, 0.55, 0.78));
				float bangX = dot(d, trucNH) / 0.16;
				float bang = exp(-bangX * bangX);
				float nhNoise = nh_fbm(d * 7.0, 5) * 0.5 + 0.5;
				c += vec3(0.05, 0.055, 0.075) * bang * smoothstep(0.35, 0.85, nhNoise) * 0.9;
				// sao
				vec3 p = d * 160.0;
				vec3 o = floor(p);
				float sao = 0.0;
				for (int i = 0; i < 2; i++){
					vec3 cell = o + vec3(float(i) * 0.0);
					float r = hash13(cell);
					if (r > 0.962 - bang * 0.03){
						vec3 tam = cell + 0.5 + (vec3(hash13(cell + 1.7), hash13(cell + 3.1), hash13(cell + 5.3)) - 0.5) * 0.5;
						float kc = length(p - tam);
						float sang = pow(hash13(cell + 9.1), 3.0) * 4.0 + 0.4;
						float nhap = 0.7 + 0.3 * sin(uThoiGian * (2.0 + r * 5.0) + r * 100.0);
						sao += smoothstep(0.32, 0.0, kc) * sang * nhap;
					}
				}
				c += vec3(0.85, 0.9, 1.0) * sao * smoothstep(0.0, 0.12, h);
				// mặt trăng và quầng
				float mm = dot(d, normalize(uTrang));
				c += vec3(0.16, 0.22, 0.34) * pow(max(mm, 0.0), 90.0) * 1.4 + vec3(0.03, 0.045, 0.07) * pow(max(mm, 0.0), 10.0);
				float dia = smoothstep(0.99962, 0.99972, mm);
				vec3 tangent = normalize(cross(uTrang, vec3(0.0, 1.0, 0.0)));
				vec3 bit = cross(tangent, normalize(uTrang));
				vec2 q = vec2(dot(d, tangent), dot(d, bit)) * 40.0;
				float vet = nh_fbm(vec3(q * 2.0, 1.0), 4);
				c += vec3(2.2, 2.3, 2.5) * dia * (0.78 + 0.35 * vet);
				// dưới chân trời tối dần (mặt nước lo phần phản chiếu)
				c *= smoothstep(-0.25, 0.02, h) * 0.85 + 0.15;
				gl_FragColor = vec4(c, 1.0);
			}`,side:1,depthWrite:!1}));return r.frustumCulled=!1,{troiNgay:e,troiDem:r,uTrang:t,uThoiGian:n}}function d8(e,t,n,r,i){let a=new ai,o=r?n.troiDem:n.troiNgay,s=o.parent;a.add(o);let c=new sl(new mu(4e3,32).rotateX(-Math.PI/2),new pc({color:i}));c.position.y=-30,a.add(c);let l=t.fromScene(a,.02,1,9e3,{size:256});return s&&s.add(o),c.geometry.dispose(),c.material.dispose(),l}let f8={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var p8=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}};let m8=new rg(-1,1,1,-1,0,1),h8=new class extends _o{constructor(){super(),this.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Z([0,2,0,0,2,0],2))}};var g8=class{constructor(e){this._mesh=new sl(h8,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,m8)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},_8=class extends p8{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof sp?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ip.clone(e.uniforms),this.material=new sp({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new g8(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ex=class extends p8{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},tx=class extends p8{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},nx=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new U);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:u}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _8(f8),this.copyPass.material.blending=0,this.timer=new lg}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ex!==void 0&&(r instanceof ex?n=!0:r instanceof tx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},rx=class extends p8{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new X}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};let ix={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new X(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ax=class e extends p8{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new U(256,256):new U(e.x,e.y),this.clearColor=new X(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(i,a,{type:u,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new tn(i,a,{type:u,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new tn(i,a,{type:u,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=ix;this.highPassUniforms=ip.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sp({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ip.clone(f8.uniforms),this.blendMaterial=new sp({uniforms:this.copyUniforms,vertexShader:f8.vertexShader,fragmentShader:f8.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new X,this._oldClearAlpha=1,this._basic=new pc,this._fsQuad=new g8(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new sp({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new sp({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ax.BlurDirectionX=new U(1,0),ax.BlurDirectionY=new U(0,1);let ox={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var sx=class extends p8{constructor(){super(),this.isOutputPass=!0,this.uniforms=ip.clone(ox.uniforms),this.material=new cp({name:ox.name,uniforms:this.uniforms,vertexShader:ox.vertexShader,fragmentShader:ox.fragmentShader}),this._fsQuad=new g8(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},K.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};let cx=`
	// Lọc điểm ảnh hỏng: NaN (không phải số) hoặc vô cực. Một điểm hỏng mà lọt sang bước quầng sáng
	// sẽ lan thành cả khung đen. max/min trên card Direct3D trả về số thường khi gặp NaN; isnan bắt phần còn lại.
	vec3 sach(vec3 c){
		c = min(max(c, vec3(0.0)), vec3(60000.0));
		return (any(isnan(c)) || any(isinf(c))) ? vec3(0.0) : c;
	}`,lx=`
	uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uManh; uniform float uNguong; uniform vec3 uMau;
	varying vec2 vUv;
	${cx}
	void main(){
		vec2 d = uSun - vUv;
		vec2 buoc = d * 0.7 / 16.0;
		float jit = fract(sin(dot(vUv * 1000.0, vec2(12.9898, 78.233))) * 43758.5453);
		vec2 uv = vUv + buoc * jit;
		float suyGiam = 1.0;
		vec3 tong = vec3(0.0);
		for (int i = 0; i < 16; i++){
			uv += buoc;
			vec3 c = sach(texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).rgb);
			float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
			float w = clamp((l - uNguong) / uNguong, 0.0, 1.0);
			tong += min(c / max(l, 1e-4), vec3(3.0)) * w * suyGiam;
			suyGiam *= 0.871;
		}
		tong /= 16.0;
		float gan = exp(-length(d * vec2(1.6, 1.0)) * 2.2);
		gl_FragColor = vec4(tong * uManh * uMau * (0.15 + 0.85 * gan), 1.0);
	}`,ux=`
	uniform sampler2D tDiffuse; uniform sampler2D tTia; uniform float uCoTia;
	varying vec2 vUv;
	${cx}
	void main(){
		vec4 goc = texture2D(tDiffuse, vUv);
		goc.rgb = sach(goc.rgb);
		// nén điểm quá chói (đĩa mặt trời ~ hàng chục lần trời thường) để quầng sáng không lan trắng cả khung
		float lg = dot(goc.rgb, vec3(0.2126, 0.7152, 0.0722));
		goc.rgb *= min(1.0, 6.0 / max(lg, 1e-4));
		if (uCoTia > 0.5) goc.rgb += sach(texture2D(tTia, vUv).rgb);
		gl_FragColor = goc;
	}`;var dx=class extends rx{constructor(e,t,n){super(e,t),n&&(this.target=new tn(1,1,{type:u,samples:n,resolveDepthBuffer:!1}))}setSize(e,t){this.target?.setSize(e,t)}render(e,t,n,r,i){super.render(e,t,this.target??n,r,i)}dispose(){this.target?.dispose()}},fx=class extends p8{constructor(e){super(),this.sceneTarget=e,this.uniforms={tDiffuse:{value:null},tTia:{value:null},uCoTia:{value:0},uSun:{value:new U(.5,.5)},uManh:{value:0},uNguong:{value:4},uMau:{value:new X(1,.8,.6)}};let t=e=>new sp({uniforms:this.uniforms,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:e,depthTest:!1,depthWrite:!1});this.matTia=t(lx),this.matGhep=t(ux),this.quad=new g8(this.matGhep),this.rtNua=new tn(1,1,{type:u,depthBuffer:!1})}setSize(e,t){this.rtNua.setSize(Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(t/2)))}render(e,t,n){let r=this.uniforms;r.tDiffuse.value=(this.sceneTarget??n).texture,r.uCoTia.value=+(r.uManh.value>.001),r.uCoTia.value&&(this.quad.material=this.matTia,e.setRenderTarget(this.rtNua),this.quad.render(e),r.tTia.value=this.rtNua.texture),this.quad.material=this.matGhep,e.setRenderTarget(this.renderToScreen?null:t),this.clear&&e.clear(),this.quad.render(e)}dispose(){this.matTia.dispose(),this.matGhep.dispose(),this.rtNua.dispose(),this.quad.dispose()}};let px={uniforms:{tDiffuse:{value:null},uThoiGian:{value:0},uToiGoc:{value:.18},uAm:{value:.22},uLanh:{value:.25},uBaoHoa:{value:1.08},uTuongPhan:{value:.23},uHat:{value:.004}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
		uniform sampler2D tDiffuse; uniform float uThoiGian, uToiGoc, uAm, uLanh, uBaoHoa, uTuongPhan, uHat;
		varying vec2 vUv;
		float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
		void main(){
			vec2 q = vUv - 0.5;
			float r2 = dot(q, q);
			// Tăng tương phản cục bộ vừa đủ, không tách màu ở viền kính.
            vec2 dx = 1.0 / vec2(textureSize(tDiffuse, 0));
            vec3 c = texture2D(tDiffuse, vUv).rgb;
            vec3 n = texture2D(tDiffuse,vUv + vec2(0,dx.y)).rgb;
            vec3 s = texture2D(tDiffuse,vUv - vec2(0,dx.y)).rgb;
            vec3 e = texture2D(tDiffuse,vUv + vec2(dx.x,0)).rgb;
            vec3 w = texture2D(tDiffuse,vUv - vec2(dx.x,0)).rgb;
            vec3 lo = min(min(n,s),min(e,w)), hi = max(max(n,s),max(e,w));
            vec3 edge = c - (n+s+e+w)*0.25;
            float strength = 0.38 - 0.35*smoothstep(0.10,0.58,max(hi.r-lo.r,max(hi.g-lo.g,hi.b-lo.b)));
            c += clamp(edge*strength, vec3(-0.024),vec3(0.024));
            float l = dot(c, vec3(0.299, 0.587, 0.114));
			c = mix(c, c * vec3(0.9, 1.0, 1.1), (1.0 - smoothstep(0.0, 0.6, l)) * uLanh);
			c = mix(c, c * vec3(1.07, 1.0, 0.9), smoothstep(0.35, 1.0, l) * uAm);
			c = mix(c, c * c * (3.0 - 2.0 * c), uTuongPhan);
			l = dot(c, vec3(0.299, 0.587, 0.114));
			c = mix(vec3(l), c, uBaoHoa);
			c *= 1.0 - r2 * uToiGoc * 2.2;
			c += (hash(vUv * vec2(1920.0, 1080.0) + fract(uThoiGian) * 100.0) - 0.5) * uHat;
			gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
		}`};function mx(e,t,n,r,i,a={}){let o=e.getPixelRatio(),s=new nx(e,new tn(r*o,i*o,{type:u,depthBuffer:!a.msaa})),c=new dx(t,n,a.msaa);s.addPass(c);let l=new fx(c.target);s.addPass(l);let d=new ax(new U(r,i),.3,.45,1.2);d.materialHighPassFilter.fragmentShader=`
		uniform sampler2D tDiffuse; uniform float luminosityThreshold; uniform float smoothWidth;
		varying vec2 vUv;
		void main(){
			vec4 t = texture2D(tDiffuse, vUv);
			float l = dot(t.rgb, vec3(0.2126, 0.7152, 0.0722));
			float k = max(l - luminosityThreshold, 0.0);
			k = k * k / (k + 0.6);
			gl_FragColor = vec4(t.rgb * (k / max(l, 1e-4)), 1.0);
		}`,d.materialHighPassFilter.needsUpdate=!0,s.addPass(d),s.addPass(new sx);let f=new _8(px);s.addPass(f);let p=new W;return{composer:s,tia:l,bloom:d,mau:f,async chuanBi(r){if(!e.extensions.has(`KHR_parallel_shader_compile`))return;let i=e.getRenderTarget(),a;try{e.setRenderTarget(c.target??s.readBuffer),a=e.compileAsync(t,n)}finally{e.setRenderTarget(i)}await a,r.throwIfAborted()},capNhatTia(e,t){p.copy(n.position).addScaledVector(e,3e3).project(n);let r=-n.matrixWorld.elements[8]*e.x-n.matrixWorld.elements[9]*e.y-n.matrixWorld.elements[10]*e.z;l.uniforms.uSun.value.set(p.x*.5+.5,p.y*.5+.5);let i=Math.max(0,1-Math.max(0,Math.max(Math.abs(p.x),Math.abs(p.y))-1)*1.5);l.uniforms.uManh.value=t*Math.max(0,r)*i},datKichThuoc(e,t){s.setSize(e,t),d.setSize(Math.ceil(e/2),Math.ceil(t/2))}}}var hx=`data:image/webp;base64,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`;function gx(e){let t=e.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`),r=String(n&&t.getParameter(n.UNMASKED_RENDERER_WEBGL)||t.getParameter(t.RENDERER)||`?`),i=r.match(/^ANGLE \([^,]*,\s*(.+?)\s*(\(0x[0-9a-fA-F]+\)|Direct3D|OpenGL|Vulkan|Metal|,|\)$)/);return{gon:(i?i[1]:r).trim(),tho:r}}let _x=document.createElement(`canvas`);_x.width=48,_x.height=27;let e5=_x.getContext(`2d`,{willReadFrequently:!0});function t5(e){e5.clearRect(0,0,48,27),e5.drawImage(e,0,0,48,27);let t=e5.getImageData(0,0,48,27).data,n=0;for(let e=0;e<t.length;e+=4)n+=t[e]+t[e+1]+t[e+2];return n/(t.length/4*3)}let $=W,n5=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},r5={uNangManh:{value:3},uDomDom:{value:0},uNen:{value:new X(.2,.2,.22)}},i5=[[34,-460],[20,-330],[-2,-230],[-20,-150],[-17,-100],[0,-46],[5,-24],[5,-4],[5,36],[-7,86],[-22,150],[-14,260],[4,380]],a5=-.55;function o5(e,t){let n=1e9;for(let r=0;r<i5.length-1;r++){let[i,a]=i5[r],[o,s]=i5[r+1],c=o-i,l=s-a,u=Math.max(0,Math.min(1,((e-i)*c+(t-a)*l)/(c*c+l*l))),d=Math.hypot(e-i-c*u,t-a-l*u);d<n&&(n=d)}return n}function s5(e,t){let n=Math.hypot(e-5,t+50),r=rb(e*.011,.3,t*.011,4)*7.5,i=rb(e*.06,4.1,t*.06,2)*.6,a=r*(.3+.7*n5(35,150,n))+i+Math.max(0,n-240)*.18+.9,o=5.5+1.5*Math.sin(t*.03)+8.8*n5(66,8,Math.abs(t+1)),s=o5(e,t),c=n5(o+8,o,s);return a=a*(1-c)+(-1.9+.5*Math.min(1,s/o))*c}let c5=`
	// fbm 4 tầng, hai tầng nhỏ mờ dần theo khoảng cách (ở xa nhỏ hơn một điểm ảnh nên bỏ được)
	float r_fbm4(vec3 p, float w3, float w4){
		float s = 0.5 * nh_noise(p);
		p = p * 2.03 + vec3(1.7, 9.2, 3.1);
		s += 0.25 * nh_noise(p);
		p = p * 2.03 + vec3(1.7, 9.2, 3.1);
		if (w3 > 0.0) s += 0.125 * w3 * nh_noise(p);
		p = p * 2.03 + vec3(1.7, 9.2, 3.1);
		if (w4 > 0.0) s += 0.0625 * w4 * nh_noise(p);
		return s;
	}`,l5=(e,t)=>`
	{
		vec2 dHdxy = vec2(dFdx(${e}), dFdy(${e})) * (${t});
		vec3 sX = dFdx(-vViewPosition); vec3 sY = dFdy(-vViewPosition);
		vec3 R1 = cross(sY, normal); vec3 R2 = cross(normal, sX);
		float fDet = dot(sX, R1) * faceDirection;
		vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
		vec3 nMoi = abs(fDet) * normal - vGrad;
		if (dot(nMoi, nMoi) > 1e-20) normal = normalize(nMoi);
	}`;function u5(){let e=new lp({color:0xffffff,roughness:.95,metalness:0});return e.envMapIntensity=.16,e.onBeforeCompile=e=>{Object.assign(e.uniforms,ib),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aAO; varying float vAO; varying vec3 vWPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vAO = aAO;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
				varying float vAO; varying vec3 vWPos;
				uniform float uPhanChieu;
				${ab}
				${c5}`).replace(`#include <map_fragment>`,`
				vec3 wp = vWPos;
				float dd = length(wp - cameraPosition);
				float re = uPhanChieu;
				float n1 = r_fbm4(wp * 0.07, re > 0.5 ? 0.0 : smoothstep(260.0, 140.0, dd), re > 0.5 ? 0.0 : smoothstep(150.0, 70.0, dd));
				float n2 = nh_noise(wp * 0.021 + 3.0);
				vec3 cDat = mix(vec3(0.055, 0.04, 0.03), vec3(0.15, 0.1, 0.065), clamp(n1 * 0.9 + 0.5, 0.0, 1.0));
				vec3 cReu = mix(vec3(0.03, 0.065, 0.018), vec3(0.12, 0.18, 0.045), clamp(nh_noise(wp * 0.3) * 0.6 + 0.5, 0.0, 1.0));
				float mReu = smoothstep(-0.35, 0.15, n2 + n1 * 0.6);
				vec3 cD = mix(cDat, cReu, mReu);
				float ganD = smoothstep(130.0, 30.0, dd) * (1.0 - re);
				float laD = 0.0;
				if (ganD > 0.0) laD = smoothstep(0.32, 0.6, nh_noise(wp * vec3(1.7, 0.5, 1.7) + 7.0)) * (1.0 - mReu * 0.6) * ganD;
				cD = mix(cD, vec3(0.2, 0.1, 0.045), laD * 0.5);
				// cánh hoa rụng: mảng lớn + đốm nhỏ ở gần (ở xa thành màu hồng trung bình, không nhấp nháy)
				float vungHoa = smoothstep(0.1, 0.55, nh_noise(wp * 0.045 + 11.0) + n1 * 0.4) * 0.8;
				float hD = nh_noise(vec3(wp.xz * 2.4, 3.0));
				float fwD = fwidth(hD) + 0.02;
				float domD = smoothstep(0.26 - fwD, 0.26 + fwD, hD);
				float hoaD = vungHoa * mix(0.3, domD, smoothstep(70.0, 10.0, dd));
				vec3 hongD = mix(vec3(0.62, 0.26, 0.36), vec3(0.8, 0.5, 0.6), nh_noise(wp * 3.1) * 0.5 + 0.5);
				// bờ suối: đất ướt tối, không có hoa
				float uotD = 1.0 - smoothstep(-0.7, 0.4, wp.y);
				cD = mix(cD, hongD, hoaD * 0.8 * (1.0 - uotD));
				cD = mix(cD, cD * vec3(0.35, 0.38, 0.34), uotD);
				cD *= vAO;
				diffuseColor.rgb *= cD;
				float datRough = mix(mix(0.96, 0.82, hoaD), 0.35, uotD);
			`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = datRough;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
				float hbDat = 0.0;
				if (dd < 90.0 && re < 0.5) hbDat = nh_noise(wp * 1.3) * 0.3 + nh_noise(wp * 4.1) * 0.1 + laD * 0.15 + domD * 0.04;
				${l5(`hbDat`,`smoothstep(90.0, 5.0, dd)`)}`)},e.customProgramCacheKey=()=>`datRung`,e}function d5(e,t){let n=e===`cao`?300:e===`thap`?140:230,r=new pf(1100,1100,n,n).rotateX(-Math.PI/2);r.translate(5,0,-80);let i=r.attributes.position,a=new Float32Array(i.count);for(let e=0;e<i.count;e++){let n=i.getX(e)-5,r=i.getZ(e)+80,o=5+n*(.22+.78*Math.abs(n)/550),s=-35+r*(.22+.78*Math.abs(r)/550);i.setX(e,o),i.setZ(e,s),i.setY(e,s5(o,s));let c=1;for(let e of t){let t=Math.hypot(o-e.x,s-e.z)-e.r0;t<e.r0*6&&(c*=1-.5*Math.exp(-Math.max(t,0)/(e.r0*1.3)))}a[e]=c}r.setAttribute(`aAO`,new no(a,1)),r.computeVertexNormals();let o=new sl(r,u5());return o.receiveShadow=!0,o}function f5(e={}){let t=new lp({color:0xffffff,roughness:.9,metalness:0,vertexColors:!0});t.envMapIntensity=.5;let n=(e.reu??1).toFixed(2),r=e.ngang?`1`:`0`;return t.onBeforeCompile=e=>{Object.assign(e.uniforms,ib),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aVo; varying vec3 vVo; varying vec3 vWPos; varying vec3 vWNor;`).replace(`#include <project_vertex>`,`#include <project_vertex>
				{
					mat4 vm = modelMatrix;
					#ifdef USE_INSTANCING
					vm = modelMatrix * instanceMatrix;
					#endif
					vWPos = (vm * vec4(transformed, 1.0)).xyz;
					vWNor = normalize(mat3(vm) * objectNormal);
					vVo = aVo;
				}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
				varying vec3 vVo; varying vec3 vWPos; varying vec3 vWNor;
				uniform float uPhanChieu;
				${ab}
				${c5}`).replace(`#include <map_fragment>`,`
				vec3 wp = vWPos; vec3 wn = normalize(vWNor);
				float dd = length(wp - cameraPosition);
				float re = uPhanChieu;
				vec3 qV = vVo;
				float kheV = nh_noise(qV * vec3(1.05, 1.05, 0.12));
				float goV = clamp(1.0 - abs(kheV) * 2.4, 0.0, 1.0);
				goV = goV * goV;
				float n1 = r_fbm4(qV * 0.33, re > 0.5 ? 0.0 : smoothstep(240.0, 120.0, dd), re > 0.5 ? 0.0 : smoothstep(120.0, 45.0, dd));
				vec3 cVoG = mix(vec3(0.076, 0.035, 0.019), vec3(0.41, 0.225, 0.095), clamp(0.12 + goV * 0.75 + n1 * 0.35, 0.0, 1.0));
				#if ${r} == 1
				float bkV = smoothstep(0.55, 0.8, abs(sin(qV.z * 5.5 + n1 * 3.0))) * smoothstep(0.1, 0.5, nh_noise(qV * vec3(0.8, 0.8, 0.2) + 2.0) + 0.3);
				cVoG = mix(cVoG, cVoG * 0.45, bkV * 0.7);
				#endif
				float gocV = 1.0 - smoothstep(0.5, 9.0, qV.z);
				float mReu = smoothstep(0.38, 0.78, wn.y * 0.75 + gocV * 0.7 + n1 * 0.6 + kheV * 0.15);
				mReu = max(mReu, smoothstep(0.62, 0.95, -wn.z * 0.55 + n1 * 0.8 + 0.3) * 0.55);
				mReu *= ${n};
				vec3 cReu = mix(vec3(0.035, 0.07, 0.016), vec3(0.15, 0.21, 0.05), clamp(nh_noise(wp * 0.6) * 0.6 + 0.5, 0.0, 1.0));
				float dyV = re > 0.5 ? 0.0 : smoothstep(0.4, 0.52, nh_noise(qV * 0.9 + 4.0)) * smoothstep(80.0, 15.0, dd);
				cVoG = mix(cVoG, vec3(0.4, 0.43, 0.37), dyV * 0.45);
				vec3 cVo = mix(cVoG, cReu, clamp(mReu, 0.0, 1.0));
				float fibres=nh_noise(qV*vec3(5.,5.,.68));
        diffuseColor.rgb *= cVo*(1.+.65*fibres);
        totalEmissiveRadiance += cVo*vec3(.22,.19,.17)*(1.+.45*fibres);
				float voRough = mix(0.86, 0.98, clamp(mReu,0.0,1.0));
			`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = voRough;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
				float hbVo = goV * 0.22 + n1 * 0.08;
				${l5(`hbVo`,`smoothstep(150.0, 4.0, dd) * (1.0 - clamp(mReu, 0.0, 1.0) * 0.5) * (1.0 - re)`)}`)},t.customProgramCacheKey=()=>`vo`+n+r,t}function p5(e,t,n,r,i={}){let a=Array.isArray(e)?new ud(e,!1,`centripetal`):e,o=a.getLength(),s=Math.max(3,Math.round(o/(i.buoc||.9))),c=a.computeFrenetFrames(s,!1),l=[],u=[],d=[],f=[],p=i.mau||[1,1,1],m=i.ao0??.8,h=i.ao1??1;for(let e=0;e<=s;e++){let f=e/s,g=a.getPointAt(f),_=c.normals[e],v=c.binormals[e],y=(t+(n-t)*f**+(i.mu||1))*(1+(i.phinh||0)*Math.exp(-f*10)),b=m+(h-m)*f;for(let e=0;e<r;e++){let t=e/r*Math.PI*2,n=Math.cos(t),a=Math.sin(t),s=y*(1+(i.gon||.08)*rb(n*.9+(i.hat||0),a*.9,f*o*.3,2));l.push(g.x+s*(n*_.x+a*v.x),g.y+s*(n*_.y+a*v.y),g.z+s*(n*_.z+a*v.z)),u.push(p[0]*b,p[1]*b,p[2]*b);let c=Math.max(y,.12);d.push(n*c,a*c,(i.doc0??50)+f*o)}}for(let e=0;e<s;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e*r+(t+1)%r,a=(e+1)*r+t,o=(e+1)*r+(t+1)%r;f.push(n,i,a,i,o,a)}let g=a.getPointAt(1),_=l.length/3;l.push(g.x,g.y,g.z),u.push(p[0]*h,p[1]*h,p[2]*h),d.push(0,0,(i.doc0??50)+o);for(let e=0;e<r;e++)f.push(s*r+e,s*r+(e+1)%r,_);let v=new _o;return v.setAttribute(`position`,new Z(l,3)),v.setAttribute(`color`,new Z(u,3)),v.setAttribute(`aVo`,new Z(d,3)),v.setIndex(f),v.computeVertexNormals(),v}function m5(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=tb(41);for(let e=0;e<18;e++){let e=Math.sqrt(n())*512*.38,r=n()*Math.PI*2;t.save(),t.translate(256+Math.cos(r)*e,256+Math.sin(r)*e),t.rotate(r+n.khoang(-.8,.8));let i=n.khoang(34,58),a=i*.38;t.fillStyle=n()<.5?`hsl(${n.khoang(18,30)},${n.khoang(35,50)}%,${n.khoang(28,38)}%)`:`hsl(${n.khoang(80,100)},${n.khoang(30,45)}%,${n.khoang(28,36)}%)`,t.beginPath(),t.moveTo(0,-i/2),t.bezierCurveTo(a,-i/4,a*.8,i/4,0,i/2),t.bezierCurveTo(-a*.8,i/4,-a,-i/4,0,-i/2),t.fill(),t.restore()}for(let e=0;e<9;e++){let e=Math.sqrt(n())*512*.22,r=n()*Math.PI*2,i=256+Math.cos(r)*e,a=256+Math.sin(r)*e,o=n.khoang(60,105),s=t.createRadialGradient(i,a,0,i,a,o);s.addColorStop(0,`hsla(${n.khoang(335,348)},55%,${n.khoang(58,70)}%,0.52)`),s.addColorStop(.55,`hsla(340,50%,66%,0.43)`),s.addColorStop(1,`hsla(340,50%,70%,0)`),t.fillStyle=s,t.beginPath(),t.arc(i,a,o,0,6.29),t.fill()}for(let e=0;e<190;e++){let e=Math.sqrt(n())*512*.42,r=n()*Math.PI*2,i=256+Math.cos(r)*e,a=256+Math.sin(r)*e,o=n.khoang(13,23),s=n.khoang(332,350),c=n.khoang(55,90),l=n.khoang(70,86);t.save(),t.translate(i,a),t.rotate(n()*6.28),t.scale(1,n.khoang(.55,1));for(let e=0;e<5;e++){t.rotate(Math.PI*2/5);let e=t.createLinearGradient(0,0,0,-o);e.addColorStop(0,`hsl(${s},${c}%,${l-16}%)`),e.addColorStop(1,`hsl(${s},${c*.5}%,${Math.min(97,l+6)}%)`),t.fillStyle=e,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(o*.6,-o*.25,o*.52,-o*.95,o*.14,-o),t.lineTo(0,-o*.8),t.lineTo(-o*.14,-o),t.bezierCurveTo(-o*.52,-o*.95,-o*.6,-o*.25,0,0),t.fill()}t.fillStyle=`hsl(${s-6},65%,42%)`,t.beginPath(),t.arc(0,0,o*.17,0,6.29),t.fill(),t.fillStyle=`hsl(46,85%,62%)`;for(let e=0;e<7;e++){let n=e/7*6.28;t.beginPath(),t.arc(Math.cos(n)*o*.32,Math.sin(n)*o*.32,1.5,0,6.29),t.fill()}t.restore()}let r=new lu(e);return r.colorSpace=A,r.anisotropy=4,r}let h5=null;function g5(){return h5||=m5()}function _5(e={}){let t={map:g5(),vertexColors:!0,side:2,alphaToCoverage:!0},n=e.nhe?new dp(t):new lp({...t,roughness:.72,metalness:0});n.envMapIntensity=.7;let r=(e.gio??.05).toFixed(3);return n.onBeforeCompile=e=>{Object.assign(e.uniforms,ib),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
				{
					vec3 goc = vec3(0.0);
					#ifdef USE_INSTANCING
					goc = instanceMatrix[3].xyz;
					#endif
					float ph = goc.x * 0.13 + goc.z * 0.11 + position.x * 0.05 + position.z * 0.04;
					float gio = sin(uTime * 1.1 + ph + position.y * 0.2) * 0.6 + sin(uTime * 2.6 + position.x * 1.3 + position.z * 1.1) * 0.3;
					transformed.xz += gio * ${r} * vec2(1.0, 0.6) * (1.0 + min(abs(position.y), 12.0) * 0.08);
					transformed.y += sin(uTime * 3.4 + position.x * 2.0 + goc.z) * 0.02;
				}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uDem;`).replace(`#include <alphatest_fragment>`,`
				diffuseColor.a = clamp((diffuseColor.a - 0.42) / max(fwidth(diffuseColor.a), 0.0001) + 0.5, 0.0, 1.0);
				if (diffuseColor.a < 0.03) discard;`).replace(`#include <opaque_fragment>`,`
				{
					outgoingLight *= vec3(1.0,0.54,0.66);
          outgoingLight += diffuseColor.rgb * vec3(.22,.10,.17) * (1.0 - .87*uDem);
          vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
					float xuyen = pow(max(dot(-normalize(vViewPosition), sunV), 0.0), 3.0);
					outgoingLight += diffuseColor.rgb * uSunCol * vec3(1., .38, .5) * xuyen * 0.65 * (1.0 - uDem * 0.85);
				}
				#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`hoa`+r,n}function e7(e,t,n,r,i,a=1,o=[1,1,1]){let s=[],c=[],l=[],u=[],d=[],f=new rt,p=new mn,m=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];for(let h=0;h<r;h++){let r=new $(e()*2-1,e()*2-1,e()*2-1);if(r.lengthSq()>1||r.lengthSq()<.01){h--;continue}r.normalize();let g=n*(.5+.5*Math.sqrt(e())),_=t.clone().add(new $(r.x*g,r.y*g*.62,r.z*g));p.set(e()*Math.PI*2,e()*Math.PI*2,e()*Math.PI*2),f.setFromEuler(p);let v=i*(.75+.5*e()),y=r.clone().multiplyScalar(.85).add(new $(0,.4,0)).normalize(),b=a*(.36+.64*Math.min(1,Math.max(0,.5+.5*r.y))*(.55+.45*g/n)),x=e()*.1,S=s.length/3;for(let[e,t]of m){let n=new $(e*v,t*v,0).applyQuaternion(f).add(_);s.push(n.x,n.y,n.z),c.push(y.x,y.y,y.z),l.push(e+.5,t+.5),u.push(b*o[0],b*o[1]*(1-x),b*o[2]*(1-x*.5))}d.push(S,S+1,S+2,S,S+2,S+3)}let h=new _o;return h.setAttribute(`position`,new Z(s,3)),h.setAttribute(`normal`,new Z(c,3)),h.setAttribute(`uv`,new Z(l,2)),h.setAttribute(`color`,new Z(u,3)),h.setIndex(d),h}let t7=[[1,.8,.9],[1,.7,.84],[1,.88,.94],[.96,.62,.78]];function n7(e){let t=tb(e.hat),{x:n,z:r,r0:i,cao:a}=e,o=s5(n,r),s=e.chiTiet!==!1,c=e.mat??1,l=s?e.vong||60:20,u=s?76:22,d=e.soRe||5+Math.floor(t()*3),f=[];for(let e=0;e<d;e++)f.push({a:(e+t.khoang(-.3,.3))/d*Math.PI*2,s:t.khoang(.55,1),w:t.khoang(.11,.18)});let p=t.khoang(-1,1),m=t.khoang(-1,1),h=e=>[n+p*e*e*i*1.4,r+m*e*e*i*1.4],g=(t,n)=>{let r=Math.min(1,n/a),o=i*(.5+.5*(1-r)**1.3);o+=i*.75*Math.exp(-n/(a*.06));let s=0;for(let e of f){let r=Math.abs(((t-e.a)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);s+=Math.exp(-((r/e.w)**2))*e.s*Math.exp(-n/(a*.075*e.s+1.2))}return o+=i*1.55*s,o+=i*.06*Math.sin(t*9+n*.15+e.hat)*(1-r*.7),o+=i*.1*rb(Math.cos(t)*1.3+e.hat,n*.08,Math.sin(t)*1.3,3),{r:o,bn:s}},_=[],v=[],y=[],b=[];for(let e=0;e<=u;e++){let t=(e/u)**1.55,n=-3+(a- -3)*t,r=Math.max(n,0),[i,s]=h(r/a);for(let e=0;e<l;e++){let t=e/l*Math.PI*2,{r:a,bn:c}=g(t,r);_.push(i+Math.cos(t)*a,o+n,s+Math.sin(t)*a);let u=(.42+.58*Math.min(1,c*1.6+r/7))*(.75+.25*n5(-1,1.5,n));v.push(u,u*.96,u*.92),y.push(Math.cos(t)*a,Math.sin(t)*a,r)}}for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=e*l+t,r=e*l+(t+1)%l,i=(e+1)*l+t,a=(e+1)*l+(t+1)%l;b.push(n,i,r,r,i,a)}let x=new _o;x.setAttribute(`position`,new Z(_,3)),x.setAttribute(`color`,new Z(v,3)),x.setAttribute(`aVo`,new Z(y,3)),x.setIndex(b),x.computeVertexNormals();let S=[x],C=[],w=s?12:6,T=e.soCanh||(s?8:6);for(let e=0;e<T;e++){let n=e*2.39996+t()*.4,r=a*(.6+.4*e/(T-1)),c=r/a,[l,u]=h(c),d=i*(.5+.5*(1-c)**1.3),f=new $(l+Math.cos(n)*d*.3,o+r-d*.4,u+Math.sin(n)*d*.3),p=a*t.khoang(.5,.7)*(1.1-.45*e/T),m=t.khoang(.28,.55),g=f.clone().add(new $(Math.cos(n)*p,p*m,Math.sin(n)*p)),_=f.clone().lerp(g,.45).add(new $(t.khoang(-1,1)*p*.13,-p*.065,t.khoang(-1,1)*p*.15)),v=new ud([f,f.clone().lerp(_,.34).add(new $(-Math.sin(n)*d*.44,1.2,Math.cos(n)*d*.44)),_,g],!1,`centripetal`),y=d*t.khoang(.34,.44);S.push(p5(v,y,y*.2,w,{buoc:1.1,mu:.8,phinh:.35,hat:e*3.3,doc0:40+e*20}));let b=s?3:2;for(let r=0;r<b;r++){let i=v.getPointAt(t.khoang(.45,.85)),a=n+t.khoang(-1.2,1.2),o=p*t.khoang(.3,.45),s=i.clone().add(new $(Math.cos(a)*o,o*t.khoang(.25,.65),Math.sin(a)*o));S.push(p5([i,i.clone().lerp(s,.5).add(new $(0,.5,0)),s],y*.32,y*.07,Math.max(6,w-4),{buoc:1,hat:e+r*7,doc0:300+e*30+r*9})),C.push({p:s.clone().add(new $(0,1.2,0)),R:t.khoang(4.5,6.5)})}C.push({p:g.clone().add(new $(0,1.5,0)),R:t.khoang(5.5,7.5)}),C.push({p:v.getPointAt(.62).add(new $(0,2.8,0)),R:t.khoang(4,5.5)})}{let[e,n]=h(1),r=new $(e,o+a,n);for(let e=0;e<3;e++){let n=e*2.1+t(),o=r.clone().add(new $(Math.cos(n)*i*1.6,a*.3,Math.sin(n)*i*1.6));S.push(p5([r.clone().add(new $(0,-i*.6,0)),r.clone().lerp(o,.5).add(new $(0,1,0)),o],i*.3,i*.07,w,{buoc:1.1,hat:50+e,doc0:900+e*40})),C.push({p:o.clone().add(new $(0,1.4,0)),R:t.khoang(6,8)})}}if(s)for(let e of f){let a=i*t.khoang(2.2,3.6)*e.s,o=[],s=g(e.a,.3).r*.8,c=e.a;for(let i=0;i<=6;i++){let l=s+a*i/6;c+=t.khoang(-.08,.08);let u=n+Math.cos(c)*l,d=r+Math.sin(c)*l;o.push(new $(u,s5(u,d)+.25*e.s*(1-i/7)-(i===6?.6:0),d))}S.push(p5(o,i*.3*e.s,.06,9,{buoc:.8,gon:.15,hat:e.a*10,doc0:1,ao0:.6,ao1:.85}))}let E=e.rePhu||0;for(let e=0;e<E;e++){let s=t()*Math.PI*2,c=i*t.khoang(1.6,3.2),l=o+a*t.khoang(.62,.85),u=1+Math.floor(t()*3);for(let i=0;i<u;i++){let a=n+Math.cos(s)*c+t.khoang(-.45,.45)*(i>0),o=r+Math.sin(s)*c+t.khoang(-.45,.45)*(i>0),u=s5(a,o),d=i===0&&t()<.6,f=d?u-.3:l-(l-u)*t.khoang(.3,.8),p=t.khoang(-1.1,1.1),m=t.khoang(-1.1,1.1),h=t.khoang(2.2,4.2),g=t()*6.28,_=[];for(let e=0;e<=7;e++){let t=e/7,n=Math.sin(t*h+g)*(1-t*.5);_.push(new $(a+p*n,l+(f-l)*t,o+m*n))}let v=(i?.6:1)*t.khoang(.06,.12);S.push(p5(_,v,d?v*1.3:.015,5,{buoc:1.2,gon:.2,hat:e*3+i,doc0:20,ao0:.55,ao1:d?.45:.6}))}}let D=[];for(let e of C){let n=t7[Math.floor(t()*t7.length)];D.push(e7(t,e.p,e.R,Math.round((s?120:45)*c*e.R/6),s?t.khoang(2.6,3.2):4.2,.9+.1*t(),n))}return{than:cb(S),la:cb(D),y0:o,banKinh:g,tamO:h}}function r7(e,t=1){let n=tb(e),r=[],i=[],a=[.72,.5,.45],o=new $(n.khoang(-.4,.4),n.khoang(2.6,3.3),n.khoang(-.4,.4));r.push(p5([new $(0,-.6,0),new $(o.x*.4+n.khoang(-.2,.2),1.4,o.z*.4),o],.4,.28,10,{mau:a,ao0:.7,buoc:.45,doc0:0,phinh:.4}));let s=3+Math.floor(n()*2);for(let e=0;e<s;e++){let c=e/s*Math.PI*2+n()*.7,l=n.khoang(3,4.4),u=o.clone().add(new $(0,-.3,0)),d=o.clone().add(new $(Math.cos(c)*l,n.khoang(2,3.4),Math.sin(c)*l)),f=new ud([u,u.clone().lerp(d,.5).add(new $(n.khoang(-.5,.5),.7,n.khoang(-.5,.5))),d],!1,`centripetal`);r.push(p5(f,.22,.05,7,{mau:a,buoc:.45,doc0:3,hat:e})),i.push(e7(n,d.clone().add(new $(0,.3,0)),n.khoang(2,2.6),Math.round(46*t),1.4,1,t7[e%4])),i.push(e7(n,f.getPointAt(.55).add(new $(0,1.2,0)),n.khoang(1.5,2),Math.round(28*t),1.3,.9,t7[(e+1)%4]))}return i.push(e7(n,o.clone().add(new $(0,4,0)),2.5,Math.round(48*t),1.45,1,t7[1])),{than:cb(r),la:cb(i)}}function i7(e,t,n,r){let i=t.length,a=new tu(e.la,n,i),o=new tu(e.than,r,i),s=new rn,c=new rt,l=new $,u=new $,d=new X;t.forEach((e,t)=>{u.set(e.x,e.y,e.z),c.setFromAxisAngle(new $(0,1,0),e.xoay||0),e.nghieng&&c.multiply(new rt().setFromEuler(new mn(e.nghieng[0],0,e.nghieng[1]))),l.setScalar(e.co||1),s.compose(u,c,l),a.setMatrixAt(t,s),o.setMatrixAt(t,s),d.setRGB(1,e.g??1,e.b??1),a.setColorAt(t,d)}),a.castShadow=o.castShadow=!0,a.receiveShadow=o.receiveShadow=!0,a.customDepthMaterial=new fp({depthPacking:k,map:g5(),alphaTest:.5,side:2}),a.computeBoundingSphere(),o.computeBoundingSphere();let f=new mr;return f.add(o,a),f}function a7(e,t,n,r){let i=tb(r),a=[];for(let r=0;r<=5;r++){let o=e.clone().lerp(t,r/5);o.y=s5(o.x,o.z)+n*.55+i.khoang(-.1,.1),a.push(o)}return p5(a,n,n*.85,16,{buoc:.5,gon:.12,hat:r,doc0:.5,ao0:.85,ao1:.95})}function o7(e,t,n,r,i){let a=tb(63),o=new Float32Array(e*3),s=new Float32Array(e),c=new Float32Array(e),l=new Float32Array(e*3),u=new Float32Array(e);for(let i=0;i<e;i++){let e=n*a()**.7,d=a()*Math.PI*2;o[i*3]=t.x+Math.cos(d)*e,o[i*3+1]=a()*r,o[i*3+2]=t.z+Math.sin(d)*e,s[i]=a(),c[i]=a.khoang(.55,1.25),u[i]=a.khoang(.03,.048);let f=new $(a()*2-1,a()*2-1,a()*2-1).normalize();l[i*3]=f.x,l[i*3+1]=f.y,l[i*3+2]=f.z}let d=new og,f=new pf(1,1);d.index=f.index,d.attributes.position=f.attributes.position,d.attributes.uv=f.attributes.uv,d.setAttribute(`aGoc`,new dl(o,3)),d.setAttribute(`aPha`,new dl(s,1)),d.setAttribute(`aToc`,new dl(c,1)),d.setAttribute(`aTruc`,new dl(l,3)),d.setAttribute(`aCo`,new dl(u,1)),d.instanceCount=e;let p=i===`thap`,m=new sl(d,new sp({uniforms:Object.assign(ip.clone(Q.fog),ib,r5),vertexShader:`
			uniform float uTime;
			attribute vec3 aGoc; attribute float aPha; attribute float aToc; attribute vec3 aTruc; attribute float aCo;
			varying vec2 vUv; varying vec3 vN; varying float vMo; varying float vSac;
			#include <fog_pars_vertex>
			vec3 quay(vec3 v, vec3 k, float a){ float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
			void main(){
				float H = ${r.toFixed(1)};
				float f = fract((aGoc.y + aPha * H - uTime * aToc * 0.5) / H);
				float troi = (1.0 - f) * 8.0;
				float lac = uTime * (0.9 + aPha * 0.8) + aPha * 40.0;
				vec3 p = vec3(aGoc.x + sin(lac) * 0.9 + troi * 0.8, f * H - 2.0, aGoc.z + cos(lac * 0.83) * 0.8 + troi * 0.3);
				float g = uTime * (1.6 + aPha * 2.6) + aPha * 50.0;
				vec3 v = vec3(position.x * 0.78, position.y, -position.y * position.y * 0.3) * aCo * 2.0;
				v = quay(v, aTruc, g);
				vec3 toi = cameraPosition - p;
				float kc = length(toi);
				float to = max(1.0, kc * 0.0016 / (aCo * 2.0));
				v *= to;
				vMo = 1.0 / to;
				vN = quay(vec3(0.0, 0.0, 1.0), aTruc, g);
				vUv = uv; vSac = aPha;
				vec4 mvPosition = viewMatrix * vec4(p + v, 1.0);
				gl_Position = projectionMatrix * mvPosition;
				#include <fog_vertex>
			}`,fragmentShader:`
			uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uDem; uniform float uNangManh; uniform vec3 uNen;
			varying vec2 vUv; varying vec3 vN; varying float vMo; varying float vSac;
			#include <fog_pars_fragment>
			void main(){
				vec2 q = vUv * 2.0 - 1.0;
				float e = q.x * q.x / 0.5 + (q.y + 0.05) * (q.y + 0.05) / 0.9;
				float a = smoothstep(1.0, 0.82, e);
				a *= smoothstep(0.0, 0.12, abs(q.x) * 1.4 - (q.y - 0.68));
				a *= vMo;
				${p?`if (a < 0.5) discard; a = 1.0;`:`if (a < 0.02) discard;`}
				vec3 col = mix(vec3(0.82, 0.36, 0.5), vec3(0.96, 0.8, 0.86), smoothstep(-0.9, 0.5, q.y));
				col *= mix(vec3(1.0), vec3(1.0, 0.85, 0.92), vSac);
				vec3 n = normalize(vN);
				float ndl = dot(n, uSunDir);
				float hs = abs(ndl) * (ndl > 0.0 ? 1.0 : 0.7);
				vec3 c = col * (uSunCol * uNangManh * hs * 0.2 + uNen);
				gl_FragColor = vec4(c, a);
				#include <fog_fragment>
			}`,side:2,fog:!0,alphaToCoverage:!p}));return m.frustumCulled=!1,m}function s7(e){let t=tb(71),n=new Float32Array(e*3),r=new Float32Array(e),i=0;for(;i<e;){let a=t.khoang(-60,60),o=t.khoang(-260,120);if(o5(a,o)>6||s5(a,o)>-.6000000000000001)continue;let s=Math.min(e-i,6+Math.floor(t()*18));for(let e=0;e<s;e++)n[i*3]=a+t.khoang(-1.3,1.3),n[i*3+1]=-.52,n[i*3+2]=o+t.khoang(-1.3,1.3),r[i]=t(),i++}let a=new og,o=new pf(1,1).rotateX(-Math.PI/2);a.index=o.index,a.attributes.position=o.attributes.position,a.attributes.uv=o.attributes.uv,a.setAttribute(`aGoc`,new dl(n,3)),a.setAttribute(`aPha`,new dl(r,1)),a.instanceCount=e;let s=new sl(a,new sp({uniforms:Object.assign(ip.clone(Q.fog),ib,r5),vertexShader:`
			uniform float uTime;
			attribute vec3 aGoc; attribute float aPha;
			varying vec2 vUv; varying float vSac;
			#include <fog_pars_vertex>
			void main(){
				float g = aPha * 6.28 + uTime * 0.05 * (aPha - 0.5);
				vec2 lech = vec2(sin(uTime * 0.13 + aPha * 20.0), cos(uTime * 0.11 + aPha * 13.0)) * 0.6;
				vec3 v = vec3(position.x * 0.8 * cos(g) - position.z * sin(g), 0.0, position.x * 0.8 * sin(g) + position.z * cos(g)) * 0.09;
				vec3 p = aGoc + vec3(lech.x, sin(uTime * 1.3 + aPha * 9.0) * 0.012, lech.y) + v;
				vUv = uv; vSac = aPha;
				vec4 mvPosition = viewMatrix * vec4(p, 1.0);
				gl_Position = projectionMatrix * mvPosition;
				#include <fog_vertex>
			}`,fragmentShader:`
			uniform vec3 uSunCol; uniform vec3 uSunDir; uniform float uNangManh; uniform vec3 uNen;
			varying vec2 vUv; varying float vSac;
			#include <fog_pars_fragment>
			void main(){
				vec2 q = vUv * 2.0 - 1.0;
				float e = q.x * q.x / 0.5 + q.y * q.y / 0.9;
				if (e > 1.0 || (q.y > 0.6 && abs(q.x) < (q.y - 0.6) * 0.7)) discard;
				vec3 col = mix(vec3(0.85, 0.42, 0.55), vec3(0.97, 0.84, 0.88), vSac);
				vec3 c = col * (uSunCol * uNangManh * max(uSunDir.y, 0.05) * 0.25 + uNen);
				gl_FragColor = vec4(c, 1.0);
				#include <fog_fragment>
			}`,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return s.frustumCulled=!1,s}function c7(e,t){let n=tb(88),r=new Float32Array(e*3),i=new Float32Array(e),a=new Float32Array(e);for(let o=0;o<e;o++){let e=t(n,o);r[o*3]=e.x,r[o*3+1]=e.y,r[o*3+2]=e.z,i[o]=n(),a[o]=n.khoang(.6,1.5)}let o=new og,s=new pf(1,1);o.index=s.index,o.attributes.position=s.attributes.position,o.attributes.uv=s.attributes.uv,o.setAttribute(`aGoc`,new dl(r,3)),o.setAttribute(`aPha`,new dl(i,1)),o.setAttribute(`aTan`,new dl(a,1)),o.instanceCount=e;let c=new sl(o,new sp({uniforms:Object.assign({},ib,r5),vertexShader:`
			uniform float uTime;
			attribute vec3 aGoc; attribute float aPha; attribute float aTan;
			varying vec2 vUv; varying float vSang;
			void main(){
				vec3 p = aGoc + vec3(sin(uTime * 0.31 * aTan + aPha * 17.0) * 1.6 + sin(uTime * 0.73 + aPha * 5.0) * 0.4,
				                     sin(uTime * 0.47 * aTan + aPha * 11.0) * 0.7,
				                     cos(uTime * 0.29 * aTan + aPha * 23.0) * 1.6);
				vec3 phai = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
				vec3 len = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
				float kc = length(cameraPosition - p);
				float day = max(0.13, kc * 0.0045);
				float s = fract(uTime / (2.2 + aPha * 2.8) + aPha * 7.0);
				float nhay = smoothstep(0.0, 0.07, s) * (1.0 - smoothstep(0.22, 0.5, s));
				vSang = nhay * pow(0.13 / day, 1.3) * exp(-kc * 0.008);
				vUv = uv;
				gl_Position = projectionMatrix * viewMatrix * vec4(p + (phai * position.x + len * position.y) * day * 2.2, 1.0);
			}`,fragmentShader:`
			uniform float uDomDom;
			varying vec2 vUv; varying float vSang;
			void main(){
				float r = length(vUv * 2.0 - 1.0);
				float a = (exp(-r * r * 7.0) * 0.6 + exp(-r * r * 50.0) * 0.4) * vSang * uDomDom;
				if (a < 0.002) discard;
				gl_FragColor = vec4(vec3(0.9, 1.0, 0.38) * 7.0, min(a, 1.0));
			}`,transparent:!0,depthWrite:!1,blending:2}));return c.frustumCulled=!1,c.renderOrder=8,c}function l7(e){let t=new mf(1,14,6,0,Math.PI*2,0,Math.PI*.5).scale(.13,.08,.13).translate(0,.15,0),n=new hu(.022,.034,.16,6).translate(0,.08,0),r=cb([t.toNonIndexed(),n.toNonIndexed()]),i=new lp({color:0xcfd6c8,roughness:.6,emissive:new X(.25,1,.85),emissiveIntensity:0}),a=new tu(r,i,e.length),o=new rn,s=new rt;return e.forEach((e,t)=>{s.setFromEuler(new mn(e.nx||0,e.xoay||0,e.nz||0)),o.compose(new $(e.x,e.y,e.z),s,new $(e.co,e.co,e.co)),a.setMatrixAt(t,o)}),a.userData.matNam=i,a}function u7(){let e=new lp({color:7031346,roughness:.82,metalness:0});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGo;`).replace(`#include <project_vertex>`,`#include <project_vertex>
				{ mat4 gm = modelMatrix;
				#ifdef USE_INSTANCING
				gm = modelMatrix * instanceMatrix;
				#endif
				vGo = (gm * vec4(transformed, 1.0)).xyz; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vGo;
${ab}`).replace(`#include <map_fragment>`,`#include <map_fragment>
				float tho = nh_noise(vGo * vec3(9.0, 1.2, 9.0)) * 0.5 + nh_noise(vGo * vec3(2.0, 0.4, 2.0)) * 0.5;
				diffuseColor.rgb *= 0.72 + 0.4 * tho;`)},e.customProgramCacheKey=()=>`goRung`,e}function d7(e,t){let n=[new gu(.2,.16,8,1,!0).translate(0,.27,0),new hu(.17,.17,.035,12).translate(0,.18,0),new hu(.15,.18,.05,12).translate(0,-.18,0),new hf(.05,.012,6,12).translate(0,.38,0)];for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.785;n.push(new hu(.013,.013,.36,4).translate(Math.cos(t)*.155,0,Math.sin(t)*.155))}let r=cb(n.map(e=>e.toNonIndexed())),i=new hu(.13,.13,.32,14),a=new pc({color:new X(1,.62,.3)}),o=new tu(r,t,e.length),s=new tu(i,a,e.length),c=e.filter(e=>e.treo>0),l=new tu(new hu(.008,.008,1,4).translate(0,.5,0),t,Math.max(1,c.length)),u=new rn,d=new rt,f=0;e.forEach((e,t)=>{let n=e.co||1;u.compose(e.p,d,new $(n,n,n)),o.setMatrixAt(t,u),s.setMatrixAt(t,u),e.treo>0&&(u.compose(e.p.clone().add(new $(0,.4*n,0)),d,new $(1,e.treo,1)),l.setMatrixAt(f++,u))}),l.count=f,o.castShadow=!0,s.userData.denLong=!0;let p=new mr;return p.add(o,s,l),p}function f7(e,t,n,r,i,a,o=[]){let s=new mr,c=n+r/2,l=Math.round(2*Math.PI*c/.42),u=new tu(new pu(1,1,1),a,l),d=new pr;for(let n=0;n<l;n++){let i=n/l*Math.PI*2;d.position.set(e.x+Math.cos(i)*c,t,e.z+Math.sin(i)*c),d.rotation.set(0,-i,0),d.scale.set(r,.11,.38),d.updateMatrix(),u.setMatrixAt(n,d.matrix)}u.castShadow=u.receiveShadow=!0,s.add(u);let f=(t,n,r,a=120)=>{let o=new sl(new hf(t,r,8,a).rotateX(Math.PI/2),i);return o.position.set(e.x,n,e.z),o.castShadow=!0,s.add(o),o},p=n+r;f(p,t-.06,.09),f(n+.25,t-.1,.07);let m=e=>o.some(t=>Math.abs(((e-t)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI)<.16),h=Math.round(2*Math.PI*p/1.5),g=[];for(let e=0;e<h;e++){let t=e/h*Math.PI*2;m(t)||g.push(t)}let _=new tu(new hu(.04,.05,1.12,6).translate(0,.56,0),i,g.length);g.forEach((n,r)=>{d.position.set(e.x+Math.cos(n)*(p-.08),t,e.z+Math.sin(n)*(p-.08)),d.rotation.set(0,0,0),d.scale.set(1,1,1),d.updateMatrix(),_.setMatrixAt(r,d.matrix)}),_.castShadow=!0,s.add(_);let v=[],y=Math.PI*2/180,b=[];for(let e=0;e<=180;e++){let t=e*y;m(t)||e===180?(b.length>1&&v.push(b),b=[]):b.push(t)}for(let n of v)for(let[r,a]of[[t+1.1,.05],[t+.58,.028]]){let t=n.map(t=>new $(e.x+Math.cos(t)*(p-.08),r,e.z+Math.sin(t)*(p-.08))),o=new sl(new gf(new ud(t),Math.max(4,t.length),a,6,!1),i);s.add(o)}let x=[],S=Math.round(p*2.2);for(let r=0;r<S;r++){let i=(r+.5)/S*Math.PI*2,a=new $(e.x+Math.cos(i)*(n-.2),t-3.4,e.z+Math.sin(i)*(n-.2)),o=new $(e.x+Math.cos(i)*(p-.3),t-.14,e.z+Math.sin(i)*(p-.3)),s=a.distanceTo(o),c=new hu(.06,.06,s,6).translate(0,s/2,0);c.applyQuaternion(new rt().setFromUnitVectors(new $(0,1,0),o.clone().sub(a).normalize())),c.translate(a.x,a.y,a.z),x.push(c.toNonIndexed())}let C=new sl(cb(x),i);return C.castShadow=!0,s.add(C),s}function p7(e,t,n,r,i){let a=new mr,o=e.distanceTo(t),s=.9+o*.03,c=t.clone().sub(e).setY(0).normalize(),l=new $(-c.z,0,c.x),u=(n,r=0,i=0,a=s)=>e.clone().lerp(t,n).add(new $(0,-4*a*n*(1-n)+i,0)).addScaledVector(l,r),d=Math.round(o/.4),f=new tu(new pu(1,1,1),n,d),p=new pr;for(let e=0;e<d;e++){let t=(e+.5)/d;p.position.copy(u(t)),p.lookAt(u(Math.min(1,t+.01))),p.rotateZ(Math.sin(e*7.1)*.03),p.scale.set(1.45,.06,.3),p.updateMatrix(),f.setMatrixAt(e,p.matrix)}f.castShadow=f.receiveShadow=!0,a.add(f);let m=(e,t)=>{let n=[];for(let t=0;t<=40;t++)n.push(e(t/40));let i=new sl(new gf(new ud(n),80,t,6,!1),r);i.castShadow=!0,a.add(i)};for(let e of[-1,1])m(t=>u(t,e*.74,-.05),.035),m(t=>u(t,e*.8,1.05,s*.78),.03);let h=[];for(let e=2;e<d-1;e+=3)for(let t of[-1,1]){let n=e/d,r=u(n,t*.76,-.03),i=u(n,t*.8,1.05,s*.78),a=r.distanceTo(i),o=new hu(.012,.012,a,4).translate(0,a/2,0);o.applyQuaternion(new rt().setFromUnitVectors(new $(0,1,0),i.clone().sub(r).normalize())),o.translate(r.x,r.y,r.z),h.push(o.toNonIndexed())}return a.add(new sl(cb(h),i)),{nhom:a,choDen:[.22,.5,.78].map((e,t)=>u(e,(t%2?1:-1)*.95,.55,s*.78)),diem:u}}function m7(e,t,n,r){let i=new mr;i.position.set(e,t,n);let a=(e,t,n)=>new ff([new U(0,-t/2-n),new U(e*.96,-t/2),new U(e*1.04,-t*.1),new U(e,t/2),new U(0,t/2+n)],6),o=new up({color:0xff86bd,emissive:8000578,emissiveIntensity:.6,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,iridescence:.6,iridescenceIOR:1.45,flatShading:!0,transparent:!0,opacity:.55,side:2,depthWrite:!1});o.envMapIntensity=3;let s=new pc({color:new X(2,.45,1.2)}),c=new mr,l=new sl(a(1.05,2.6,1.3),o);l.renderOrder=7;let u=new sl(a(.42,2,.7),s);u.userData.loiDen=[2,.45,1.2],c.add(u,l);for(let e=0;e<5;e++){let t=new sl(a(.36,.85,.45),o),n=e/5*Math.PI*2+.4;t.position.set(Math.cos(n)*.72,-1.35+e*.1,Math.sin(n)*.72),t.rotation.set(Math.sin(n)*.7,0,-Math.cos(n)*.7),t.renderOrder=7,c.add(t)}i.add(c);let d=[],f=o.clone();f.opacity=.8;for(let e=0;e<7;e++){let e=new sl(a(.13,.38,.2),f);e.renderOrder=7,i.add(e),d.push(e)}let p=r({gi:.25,nham:.25,mau:0xd6a04a}),m=new sl(new hf(3,.1,10,120),p),h=new sl(new hf(3.4,.065,8,120),p),g=new tu(new pu(.4,.2,.08),p,24);for(let e=0;e<24;e++){let t=e/24*Math.PI*2;g.setMatrixAt(e,new rn().compose(new $(Math.cos(t)*3,Math.sin(t)*3,0),new rt().setFromAxisAngle(new $(0,0,1),t+Math.PI/2),new $(1,1,1)))}let _=new mr;_.add(m,g);let v=new mr;v.add(h),i.add(_,v);let y=new ng(0xff5fae,50,38,1.6);return i.add(y),i.userData.den=y,i.userData.capNhat=e=>{c.rotation.y=e*.4,c.position.y=0,_.rotation.set(Math.sin(e*.3)*.26,Math.cos(e*.25)*.25,e*.18),v.rotation.set(e*.4,Math.PI/3,e*.2),d.forEach((t,n)=>{let r=e*.7+n/7*Math.PI*2;t.position.set(Math.cos(r)*2,Math.sin(r*2+n)*.6,Math.sin(r)*2),t.rotation.set(e+n,e*1.3+n,0)})},i}function h7(e,t,n){let r=[],i=[],a=new W,o=new rt,s=!1,l=0,d=1,f=new tn(1,1,{type:u,depthTexture:new uu(1,1,c)}),p=new sp({uniforms:{colorMap:{value:f.texture},depthMap:{value:f.depthTexture},tap:{value:new U}},vertexShader:`
      varying vec2 uv0;
      void main(){
        uv0 = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,fragmentShader:`
      uniform sampler2D colorMap, depthMap;
      uniform vec2 tap;
      varying vec2 uv0;
      void main(){
        vec2 a = uv0 - tap, b = uv0 + tap;
        vec4 z = vec4(texture2D(depthMap,a).r, texture2D(depthMap,b).r,
                      texture2D(depthMap,vec2(a.x,b.y)).r, texture2D(depthMap,vec2(b.x,a.y)).r);
        float front = min(min(z.r,z.g),min(z.b,z.a));
        if(front >= 1.0) discard;
        // Nền nhân alpha sẵn (vùng trống màu đen); lọc tuyến tính gộp bốn mẫu.
        vec4 color = texture2D(colorMap,uv0);
        if(color.a < 0.01) discard;
        gl_FragDepth = front;
        gl_FragColor = color;
      }`,blending:5,blendSrc:201,blendDst:205,depthWrite:!0,depthTest:!0,toneMapped:!1}),m=new sl(new pf(2,2),p);m.layers.set(1),m.visible=!1,m.frustumCulled=!1,m.renderOrder=-800,t.add(m);function h(e){for(let t of i)e||!t.layers.isEnabled(2)?t.layers.enable(0):t.layers.disable(0);for(let t of r)e?t.layers.enable(0):t.layers.disable(0)}function g(){s&&h(!0),m.visible=s=!1,l=0}function _(){let r=e.getRenderTarget(),a=n.layers.mask,o=e.getClearAlpha(),{width:c,height:l}=e.domElement;f.setSize(c*d,l*d),p.uniforms.tap.value.set((d-1)*.25/c,(d-1)*.25/l);for(let e of i)e.boundingSphere.distanceToPoint(n.position)<45?e.layers.disable(2):e.layers.enable(2);t.traverse(e=>{e.isLight&&e.layers.enable(2)});try{n.layers.set(2),e.setClearAlpha(0),e.setRenderTarget(f),e.render(t,n)}finally{e.setRenderTarget(r),e.setClearAlpha(o),n.layers.mask=a}h(!1),m.visible=s=!0}return{add:function(e){t.add(e),e.traverse(e=>{e.isMesh&&!e.material.transparent&&!e.userData.dong&&(e.layers.enable(2),e.userData.tanLa?i.push(e):r.push(e))})},invalidate:g,resize(t){g();let{width:n,height:r}=e.domElement;d=4*n*r<=t&&Math.max(n,r)*2<=e.capabilities.maxTextureSize?2:1},reflect(e){if(!s)return e();h(!0);try{return e()}finally{h(!1)}},update(t){a.distanceToSquared(n.position)>1e-6||1-Math.abs(o.dot(n.quaternion))>1e-10?(g(),a.copy(n.position),o.copy(n.quaternion)):!s&&(l+=t)>.2&&!e.shadowMap.needsUpdate&&_()},dispose(){g(),t.remove(m),f.dispose(),m.geometry.dispose(),p.dispose()}}}function g7(e,t=!1){let n=new mr;n.name=`Xưởng chưng nhựa`,n.position.set(21,13,-16),n.rotation.y=-.2915,e.add(n);let r=tb(852),i=2*Math.PI,{sin:a,cos:o}=Math,s=(e,t,n)=>new W(e,t,n),c=s(0,1,0),l=t?5:8,u=t?32:56,d=/* @__PURE__ */ new Map;function f(e,t,n,r){r&&e.applyQuaternion(r),n&&e.translate(n.x,n.y,n.z),d.has(t)||d.set(t,[]),d.get(t).push(e)}let p=(e,t,n,r=0)=>new lp({color:e,metalness:t,roughness:n,emissive:r}),m=p(0xdb822f,.64,.28,4397832),h=p(0xffcb69,.58,.23,7880726),g=p(8272155,.51,.38,2822150),_=p(3088418,.62,.42,1705992),v=[8929579,0xa0582e,0xb86d3a,7422509].map(e=>p(e,.05,.79,2888457)),y=p(0xffebca,.13,.29,6375221),b=p(2577517,.15,.31,860466),x=p(7050558,0,.79,2172681),S=p(0xf47594,.07,.52,9187152),C=p(0xbb3828,.18,.57,6099473),w=new pc({color:new X(4.5,1.95,.34)}),T=new pc({color:new X(2.8,1.6,.68)}),E=new pc({color:new X(8,2.9,.31)}),D=new rt().setFromAxisAngle(s(1,0,0),Math.PI/2),O=(e,n,r,i,a=u)=>f(new hf(n,r,t?4:6,a),i,e,D),k=(e,n,r,i,a=u)=>f(new hf(n,r,t?4:6,a),i,e),A=(e,t,n,r,i=l,a=t)=>f(new hu(t,a,n,i),r,e),j=(e,t,n,r,i,a=l)=>f(new mf(1,a,Math.max(4,Math.ceil(.6*a))).scale(t,n,r),i,e),M=(e,t,n,r,i=l)=>{let a=t.clone().sub(e);f(new hu(n,n,a.length(),i),r,e.clone().lerp(t,.5),new rt().setFromUnitVectors(c,a.normalize()))},N=(e,t,n,r=16,i=l)=>f(new gf(new ud(e),r,t,i,!1),n),P=(e,t=u)=>new ff(e.map(e=>new U(...e)),t),ee=(e,t,n,r)=>f(e,t,n,new rt().setFromAxisAngle(c,r)),I=(e,t,n)=>Array.from({length:t+1},(r,i)=>n(e+i/t)),L=(e=0)=>s(0,e,0),te=new pc({transparent:!0,depthWrite:!1,color:0xfff6da});te.customProgramCacheKey=()=>`binh-thuy-tinh`,te.onBeforeCompile=e=>{e.vertexShader=`varying vec3 xN, xV;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      xN = normalMatrix * normal;
      xV = -mvPosition.xyz;`),e.fragmentShader=`varying vec3 xN, xV;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec3 N = normalize(xN);
      float f = abs(dot(N,normalize(xV)));
      float rim = pow(max(0.,1.-f), 2.);
      float a = pow(max(0.,1.-abs(N.x+.67)*2.6),4.) * smoothstep(-.50,.15,N.y);
      float b = pow(max(0.,1.-abs(N.x-.80)*3.8),3.) * (1.-smoothstep(.1,.60,N.y));
      diffuseColor.a = clamp(.039 + rim*.75 + .61*a + .51*b, .0, .91);
      diffuseColor.rgb *= vec3(1.19,.95,.79) + vec3(2.25,1.77,1.27)*(rim+a+b);`)};let R=[[0,-3.89],[.88,-3.89],[1.67,-3.66],[2.4,-3.24],[3.05,-2.68],[3.51,-1.92],[3.78,-1.1],[3.87,-.35],[3.79,.4],[3.53,1.12],[3.14,1.8],[2.64,2.44],[2.06,3.14],[1.56,3.73],[1.09,4.38],[.82,4.94],[.72,5.4],[.72,5.96],[.83,6.03],[.83,6.23],[.67,6.27],[.6,6.18],[.6,5.43]];f(P(R),te);let ne={value:0},re=.13,ie=new pc({transparent:!0,opacity:.85,depthWrite:!1});ie.customProgramCacheKey=()=>`nhua-ho-phach`,ie.onBeforeCompile=e=>{e.uniforms.nhipNhua=ne,e.vertexShader=`varying vec3 binhP, binhN; uniform float nhipNhua;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      float r = length(position.xz);
      float d = r - 4.4*nhipNhua;
      float wave = .093 * cos(d*5.2) * exp(-d*d*.58) * (1.-smoothstep(2.9,3.65,r));
      transformed.y += smoothstep(-.19,.1,position.y) * (wave + .063*sin(position.x*2.8+nhipNhua*6.283)*cos(position.z*2.));
      binhP=transformed;
      binhN=normalMatrix*normal;`),e.fragmentShader=`varying vec3 binhP, binhN;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec3 n=normalize(binhN);
      float h = smoothstep(.0,3.9,-binhP.y);
      float gold = pow(abs(n.x), 4.);
      vec3 syrup = mix(vec3(.92,.135,.003),vec3(2.72,.654,.007),h);
      syrup += vec3(3.85,1.38,.018)*(pow(h,6.) + .32*gold);
      syrup += vec3(.81,.32,.009)*smoothstep(-.04,.11,binhP.y);
      diffuseColor.rgb *= syrup;`)};let ae=R.slice(0,8).map(([e,t])=>[Math.max(0,e-.08),t+.075]);for(let e=0;e<=24;e++)ae.push([3.75*(1-e/24),re]);f(P(ae),ie),O(L(re),3.77,.036,E),f(P([[0,-5.46],[2.48,-5.46],[2.48,-5.2],[2.15,-5.08],[1.77,-4.9],[1.57,-4.38],[1.5,-3.96],[1.73,-3.72],[1.73,-3.55],[0,-3.55]]),g);for(let[e,t,n,r]of[[-5.33,2.47,.12,h],[-5.04,2.08,.09,m],[-4.44,1.68,.12,h],[-4.19,1.63,.06,w],[-3.96,1.69,.09,h],[-3.68,1.76,.135,m],[5.98,.8,.09,m],[6.19,.86,.089,h]])O(L(e),t,n,r);for(let e=0;e<20;e++){let t=i*e/20;j(s(1.83*a(t),-4.79,1.83*o(t)),.085,.2,.085,e%2?w:h)}let z=s(0,.21,0);k(z,4.63,.178,m),k(s(0,.21,.15),4.62,.046,h),k(z,4.42,.055,g);for(let e=0;e<48;e++){let t=e*i/48;M(s(4.65*o(t),.21+4.65*a(t),.185),s(4.5*o(t),.21+4.5*a(t),.16),e%4?.021:.05,h,4)}let B=[[0,-4.4],[1.82,-3.75],[3.25,-2.6],[3.88,-1.05],[3.91,.44],[3.41,1.62],[2.35,2.9],[.92,4.53],[0,4.84]];for(let e of[-1,1]){let t=B.map(([t,n])=>s(0,n,t*e));N(t,.105,m,34),N(t.map(t=>t.clone().add(s(-.045,0,.087*e))),.035,h,31,5),M(s(3.16*e,-1.64,0),s(4.35*e,-1.64,0),.17,_),M(s(1.27*e,-4.6,0),s(1.82*e,-3.98,0),.2,m)}for(let[e,t]of[[0,4.84],[0,-4.42],[-4.23,-1.64],[4.23,-1.64]]){let n=s(e,t,0);M(n.clone().setZ(-.31),n.clone().setZ(.29),.59,g,18),k(n.clone().setZ(.29),.51,.088,h,21),j(n.clone().setZ(.32),.39,.39,.13,m,15),j(n.clone().setZ(.43),.21,.21,.16,h,12)}N([s(-2.96,11.36,-8.9),s(3.36,11.36,-7.3),s(6.36,11.36,-6),s(6.36,11.36,-2.25),s(5.99,11.36,-.56),s(5.3,11.36,0),s(4.33,11.36,0),s(3.7,11,0),s(3.3,10.22,0),s(2.73,9.96,0),s(.94,9.96,0),s(.27,9.73,0),s(0,9.19,0),s(0,8.65,0)],.24,m,44,10);for(let[e,t]of[[4.74,11.36],[2.04,9.96]]){M(s(e-.18,t,0),s(e+.18,t,0),.36,g,12);for(let n of[-.145,.145])M(s(e+n-.035,t,0),s(e+n+.035,t,0),.39,h,12)}A(L(8.64),.38,.35,g,12,.27),O(L(8.52),.31,.047,h,15),A(L(8.37),.19,.19,_),N([s(-1.89,-4.74,0),s(-2.92,-4.74,0),s(-3.21,-4.53,0),s(-3.2,-3.91,0),s(-3.56,-3.57,0),s(-4.64,-3.57,0),s(-4.91,-3.99,0),s(-4.91,-4.47,0)],.117,m,25);for(let e of[-2.12,-2.42,-2.72])M(s(e-.04,-4.74,0),s(e+.04,-4.74,0),.17,h);f(P([[0,-5.47],[.59,-5.47],[.64,-5.35],[.57,-4.84],[.34,-4.66],[.27,-4.4],[0,-4.4]],18),m,s(-4.91,0,0));for(let e of[-5.35,-4.98,-4.86])O(s(-4.91,e,0),.6,.04,h,16);let oe=new sl(P([[0,-.27],[.14,-.23],[.21,-.11],[.22,.015],[.15,.18],[.072,.31],[0,.53]],14),E);n.add(oe);let se=t?34:78,ce=new tu(new mf(1,5,4),E,se);ce.instanceMatrix.setUsage(F),ce.boundingSphere=new co(L(-1.1),4.75),ce.layers.set(1),n.add(ce);let le=Array.from({length:se},()=>({a:r()*i,r:Math.sqrt(r()),s:.026+.068*r(),h:r()})),V=new rn,ue=-5.5,de=(e,t=ue)=>s(7.69*a(e),t,5.93*o(e)-1.41);for(let e=-13;e<=13;e++){let t=e*.56;f(new pu(.535,.26,11.84*Math.sqrt(1-(t/7.69)**2)),v[Math.floor(4*r())],s(t,-5.63,-1.41))}for(let[e,t,n]of[[-.09,.142,m],[-.325,.218,v[0]],[-.526,.065,h]])f(new gf(new ud(Array.from({length:68},(t,n)=>de(n*i/68,ue+e)),!0),84,t,l,!0),n);for(let e of[-6,-3,0,3,6]){let t=s(e,-6.18,5.65*Math.sqrt(1-(e/7.69)**2)-1.4),n=s(e*.6,-10.42,-6.35);M(s(e,-6.18,-9),t,.3,v[3],6),M(n,t,.263,v[2],6),M(n.clone().lerp(t,.79),s(e,-6.15,-4.3),.11,g),M(n.clone().lerp(t,.865),n.clone().lerp(t,.91),.29,m)}function fe(e){for(let t of e)M(t,t.clone().add(s(0,1.53,0)),.054,m,5),A(t.clone().add(s(0,.145,0)),.108,.24,g,6),j(t.clone().add(s(0,1.55,0)),.084,.113,.084,h,6);for(let[t,n,r]of[[.51,.036,g],[1.47,.066,h]])N(e.map(e=>e.clone().add(s(0,t,0))),n,r,2*e.length,5)}for(let[e,t]of[[-2.72,-.53],[.56,1.79]])fe(I(0,Math.ceil((t-e)*6),n=>de(e+(t-e)*n)));let pe=(e,t=0,n=0)=>{let r=.89+e*.056,i=9.71+t+Math.max(0,Math.min(1,-e/10))*3.95;return s(i*a(r),ue+.313*e+n,i*o(r)-10.44)},H=t?37:43;for(let e=-24;e<=H;e++){let n=.89+e*.056,r=pe(e),i=.056*(9.5+Math.max(0,Math.min(1,-e/10))*3.95)+.08;ee(new pu(i,.195,2.56),v[(e+24)%4],r.clone().add(s(0,-.114,0)),n),t||ee(new pu(.055,.071,2.63),m,r.clone().add(s(-i*.46*o(n),-.03,i*.46*a(n))),n)}for(let e of[-1,1]){let t=I(0,32,t=>pe(-24+t*(24+H),e*1.19,-.25));N(t,.17,v[0],72,5),N(t.map(e=>e.clone().add(s(0,.13,0))),.058,m,72,5);let n=I(0,26,t=>pe(-24+t*(24+H),e*1.19));e>0?fe(n):(fe(n.slice(0,8)),fe(n.slice(12)))}for(let e=-18;e<H;e+=8){let t=pe(e,-1.12,-.41);M(t,s(t.x*.48,t.y-1.9,(t.z+10.44)*.48-10.44),.15,g)}function me(e,n){j(e,n,n*1.05,n,w,t?10:16);for(let t of[-1,1])A(e.clone().add(s(0,t*n*1.034,0)),.36*n,.15*n,g,10),A(e.clone().add(s(0,t*n*1.106,0)),.37*n,.052*n,h,10);for(let r=0;r<8;r++){let c=r*i/8;N(I(0,8,t=>{let r=(t-.5)*2.49;return e.clone().add(s(n*o(r)*a(c),1.05*n*a(r),n*o(r)*o(c)))}),.028*n,g,t?8:11,4)}M(e.clone().add(s(0,-n,0)),e.clone().add(s(0,-1.64*n,0)),.043*n,g),j(e.clone().add(s(0,-1.36*n,0)),.122*n,.16*n,.122*n,h),A(e.clone().add(s(0,-1.96*n,0)),.078*n,.71*n,C,7,.185*n)}me(s(5.95,4.39,.05),.92),N([s(-2.12,7.5,-9.4),s(4.13,7.5,-5.2),s(5.95,7.5,-2.2),s(5.95,7.12,.05),s(5.95,5.4,.05)],.076,m,20);for(let e of[-.885,.42]){let t=de(e,-7.5600000000000005);me(t,.66),M(t.clone().add(s(0,.69,0)),t.clone().add(s(0,1.76,0)),.046,g)}for(let e=-21;e<H;e+=6){let t=pe(e,1.17);M(t,t.clone().add(s(0,2.28,0)),.074,g),A(t.clone().add(s(0,1.98,0)),.227,.72,T,7);for(let e of[1.6,2.34])A(t.clone().add(s(0,e,0)),.3,.115,m,7);A(t.clone().add(s(0,2.49,0)),.05,.25,g,7,.32)}let he=s(-5.44,ue,1.68);f(P([[0,0],[.75,0],[.87,.16],[1.12,1.36],[1.05,1.95],[.6,2.2],[.64,2.42],[.79,2.56],[.62,2.58],[.56,2.32],[0,2.31]],24),y,he);for(let[e,t]of[[.17,.89],[.34,.93],[1.85,1.09],[2.42,.68]])O(he.clone().add(s(0,e,0)),t,.049,b,21);for(let e=0;e<12;e++){let t=i*e/12;j(he.clone().add(s(1.05*a(t),1.12,1.05*o(t))),.144,.317,.144,b,6)}for(let e=0;e<9;e++){let t=e*2.4,n=r()*1.74+.32,c=he.clone().add(s(n*a(t),5.34-.74*n+r()*.4,n*o(t))),l=he.clone().add(s(.35*n*a(t),3.04,.35*n*o(t)));N([he.clone().add(s(0,2.23,0)),l,c],.043,x,6,4),j(l.clone().lerp(c,.48),.17,.34,.18,x,6);for(let t=0;t<5;t++)j(c.clone().add(s(.18*o(i*t/5),.18*a(i*t/5),0)),.164,.164,.115,e%3?S:y,6);j(c.clone().add(s(0,0,.09)),.112,.112,.112,h,6)}for(let e=0;e<(t?8:16);e++){let t=de((e%3?-1.01:.83)+(r()-.5)*.83,-5.39),n=t.clone().add(s(r()-.5,-1.7-r()*3,.94)),i=t.clone().lerp(n,.41);i.z+=.49;let a=new ud([t,i,n]);f(new gf(a,9,.054,4),x);for(let e=0;e<7;e++){let t=a.getPoint(e/7);t.x+=(e%2==0?1:-1)*.13,j(t,.148,.229,.124,r()<.18?S:x,5)}}for(let[e,r]of d){let i=new sl(r.length===1?r[0]:cb(r),e);i.renderOrder=e===te?2:+(e===ie),t&&(e===x||e===S||e===b||e===T)&&i.layers.set(1),n.add(i)}return(e,t)=>{let n=e/2.34%1,r=Math.max(0,(n-.4)/.6),i=Math.min(1,n*3.4);oe.scale.set(i,i*(1+.28*a(r*3.14)),i),oe.position.set(0,8.29-.42*i-7.81*r*r,0),ne.value=n,te.color.setScalar(t?.32:1),ie.color.setScalar(t?.38:1);for(let t=0;t<se;t++){let n=le[t],r=(n.h+e*.195)%1,i=n.r*(1.1+2.36*Math.sqrt(r)),s=n.a+r*.55,c=-3.57+3.7*r,l=n.s*(.69+.3*a(5*e+3*t));V.makeScale(l,l*1.12,l).setPosition(i*o(s),c,i*a(s)),ce.setMatrixAt(t,V)}ce.instanceMatrix.needsUpdate=!0,w.color.setRGB(1,.47,.105).multiplyScalar((t?3.2:5.6)+.16*a(3*e)),T.color.setRGB(1,.57,.21).multiplyScalar(t?2.8:4.9)}}let _7=W,e9=X,t9=Math.PI*2,{sin:n9,cos:r9}=Math,i9=e=>new ud(e.map(e=>e.isVector3?e:new _7(...e)),!1,`centripetal`),a9=(e,t=1)=>new e9(e).multiplyScalar(t);function o9(e,t,n,r,i){let a=i9(e),o=a.getLength(),{normals:s,binormals:c}=a.computeFrenetFrames(r,!1),l=[],u=[],d=[],f=[];for(let e=0;e<=r;e++){let p=e/r,m=a.getPointAt(p),h=t(p);for(let t=0;t<n;t++){let r=t*t9/n,a=r9(r),g=n9(r),_=p*4.8+i+.24*n9(p*17+i),v=.09*r9(r*3+_)+.056*n9(r*5-_*1.2)+.03*n9(r*8+p*11),y=h*(1+v),b=m.clone().addScaledVector(s[e],y*a).addScaledVector(c[e],y*g);l.push(b.x,b.y,b.z);let x=(1.07+v*1.55)*(.77+.23*nt.smoothstep(b.y,-.2,3));if(u.push(x*1.28,x*.97,x*.87),d.push(a*h+i,g*h,p*o+15),e){let r=(e-1)*n+t,i=(e-1)*n+(t+1)%n;f.push(r,i,r+n,i,i+n,r+n)}}}let p=new _o;return p.setAttribute(`position`,new Z(l,3)),p.setAttribute(`color`,new Z(u,3)),p.setAttribute(`aVo`,new Z(d,3)),p.setIndex(f),p.computeVertexNormals(),p}function s9(e,t,n){let r=tb(19222),i=r.khoang,a=new mr;a.name=`Vòm rễ ngọc`,e.add(a);let o=[],s=[],c=[],l=[],u=[],d=[],f=[],p=(e,t,n=1)=>{let r=new sl(cb(e),t);return r.layers.set(n),a.add(r),r},m=(e,t,n,r,i=5)=>e.push(new gf(i9(t),r,n,i,!1)),h=(e,t,n,r,i,a=8,o=5)=>{e.push(new mf(1,a,o).scale(n,r,i).translate(t.x,t.y,t.z))},g=[[-14,1,-28],[-12,7,-26.4],[-10.7,12,-25.6],[-8.8,17,-24],[-5.7,21.2,-25.8],[-1.5,23.6,-25],[3.4,26,-26.2],[7.2,26.6,-25.2],[12,25.3,-25.6],[15,22.8,-24.1],[18.4,18.7,-24.6],[19.2,13.7,-24.3],[22,9,-25.1],[24,1,-26]],_=i9(g),v=e=>2.06+2.01*Math.abs(2*e-1)**1.7+.29*n9(11*e);function y(e,t,n){let r=_.getPointAt(e),i=_.getTangentAt(e),a=new _7(-i.y,i.x,0).normalize(),o=new _7().crossVectors(i,a);return r.addScaledVector(a,n*r9(t)).addScaledVector(o,n*n9(t))}let b=t?.62:1;o.push(o9(g,v,t?14:23,t?54:92,5));for(let e=0;e<7;e++){let n=e*t9/7,r=e%3==0,i=r?.97:.48,a=Array.from({length:32},(e,t)=>{let i=t/31;return y(i,n+n9(12*i+n*2.5)*.46+i*(r?5.8:-4.5),v(i)*(.92+.1*n9(n+i*18)))});o.push(o9(a,e=>i*(1+.25*n9(n+e*21)+.25*r9(e*t9)),t?7:10,t?47:77,12+e))}for(let e of[-1,1]){let n=t=>5+t*e,r=e>0?1.3:0;[[[19,18,-26],[15,14,-23],[13,9.3,-24],[14,5.6,-21],[10,1.5,-19],[6,-1.3,-16]],[[19,10,-26],[17,9,-22],[15,6,-18],[11.3,4.2,-15.6],[10.4,2.7,-12],[6.7,-1.2,-9]],[[19,9,-26],[21,4,-21],[19,3.1,-17],[16,3.4,-13],[15,2,-9],[12,-1,-6]],[[18,5,-26],[14,5,-24],[12,2.6,-23],[9,1,-25],[6,-1.3,-25]],[[20,13,-25],[23,8,-22],[24.5,5,-18],[28,3.6,-16],[29,2.6,-12],[36,-1,-9]],[[19,8,-26],[22,4,-29],[27,3,-33],[31,1.4,-31],[35,-1,-33]]].forEach((e,i)=>{let a=e.map(([e,t,i])=>[n(e+r),t+r*n9(e),i+r*r9(t)]);a[a.length-1][1]=-2.4,o.push(o9(a,e=>.13+(i===0?2.62:1.99)*(1-e),t?7:12,t?19:32,i*3+r));for(let e=0;e<(t?1:3);e++){let n=a.map(([t,n,r],i)=>[t+1.28*r9(i*1.7+e*2),n+1.16*n9(i*2.1+e*2),r+1.05*r9(i*2.3+e*3)]);n[n.length-1][1]=-2.4,o.push(o9(n,e=>.047+.64*(1-e),6,t?13:25,i*4+e))}})}let x=p(o,n,0);x.receiveShadow=x.castShadow=!0;let S=[],C=[],w=[];function T(e,t,n){return S.push(e.x,e.y,e.z),C.push(t.r*n,t.g*n,t.b*n),S.length/3-1}function E(e,t,n,r){let i=T(e,r,.51),a=e.clone().addScaledVector(t,.51);T(a.clone().sub(n),r,.8),T(a.clone().add(n),r,.95),T(a.clone().add(new _7(0,.033,.05)),r,1.5),T(e.clone().add(t),r,1.27),w.push(i,i+1,i+3,i,i+3,i+2,i+3,i+1,i+4,i+3,i+4,i+2)}function D(e,t,n){let i=r()*t9,a=T(e,a9(0xff8c47),1.8);for(let r=0;r<5;r++){let o=i+t9*r/5,s=n=>e.clone().add(new _7(t*r9(n),t*n9(n)*.87,t*(.4-.45*n9(n)))),c=T(s(o-.48),n,1.03);T(s(o).lerp(e,-.18),n,1.28),T(s(o+.48),n,1.04),w.push(a,c,c+1,a,c+1,c+2)}let o=e.clone().add(new _7(0,.015,t*.36)),s=a9(0xffd248,2),c=T(o,s,1.5);for(let e=0;e<5;e++){let n=i+t9*e/5;T(o.clone().add(new _7(t*.26*r9(n),t*.26*n9(n),0)),s,1),w.push(c,c+1+e,c+1+(e+1)%5)}}function O(e,t,n){let a=r()*t9;for(let o=0;o<t;o++){let s=a+t9*o/t,c=n*i(.59,1.5);E(e,new _7(r9(s),i(.25,1.43),n9(s)).normalize().multiplyScalar(c),new _7(-n9(s),.22,r9(s)).multiplyScalar(c*.16),a9(r()>.54?8301105:5273640,i(.8,1.36)))}}let k=[0xff94a0,0xffb098,0xff6a8b,0xffd6b4,0xe95479],A=(e,n)=>{let a=Math.floor(r()*k.length);for(let o=0;o<(t?3:6);o++){let t=o*2.35;D(e.clone().add(new _7(r9(t)*1.55,n9(t)+.49,r()-.08).multiplyScalar(n)),n*i(.61,1.04),a9(k[(a+o%2)%5],1.5))}};for(let e=0;e<320*b;e++){let n=i(.105,.91),a=y(n,i(-.1,1.75),v(n)*i(.96,1.05)),o=i(.31,1.11),s=new ed(1,0).scale(o*1.22,o*.62,o*.81);s.rotateY(r()*t9).translate(a.x,a.y,a.z);let c=a9(r()<.25?0xa7ba36:7049262,i(.5,1.16)),l=new Float32Array(s.attributes.position.count*3);for(let e=0;e<l.length;e+=3)c.toArray(l,e);s.setAttribute(`color`,new no(l,3)),f.push(s);let u=a.clone().add(new _7(0,o*.31,o*.44));O(u,t?4:7,o*.93),e%3==0&&A(u,o*.4)}for(let e of[-1,1])for(let n=0;n<144*b;n++){let r=i(13.5,25),a=i(-25,-10),o=s5(5+e*r,a);if(o<-.55+.07)continue;let c=new _7(5+e*r,o-.09,a);if(O(c,t?4:7,i(.4,1.28)),n%3==0){let e=c.clone().add(new _7(0,.64,0));m(s,[c,e],.025,1,3),A(e,i(.2,.44))}}for(let e=0;e<35*b;e++){let t=.16+.66*r(),n=y(t,1.97+r()*.46,v(t)*.9),a=i(1.9,6.6)*(Math.abs(t-.5)<.15?.47:1),o=[];for(let t=0;t<=8;t++){let r=t/8;o.push(n.clone().add(new _7(.25*n9(6.9*r+e),-a*r,.26*n9(r*7.4-e)+r*.44)))}m(s,o,i(.027,.061),13,4);let c=i9(o);for(let t=0;t<15;t++){let n=c.getPointAt(t/15),r=i(.27,.52)*(1-t/22);E(n,new _7(t%2?r:-r,-r*.8,r*.3),new _7(0,r*.41,.02),a9(9481267,i(.68,1.34))),e%4==0&&t%4==3&&D(n.clone().add(new _7(0,0,.14)),.16,a9(0xffb2aa,1.72))}}let j=new _o;j.setAttribute(`position`,new Z(S,3)),j.setAttribute(`color`,new Z(C,3)),j.setIndex(w),j.computeVertexNormals();let M=new dp({vertexColors:!0,side:2});M.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight += diffuseColor.rgb * 0.116;
#include <opaque_fragment>`)},M.customProgramCacheKey=()=>`vomRe_la`;let N=new sl(j,M);N.layers.set(1),a.add(N),p(f,new dp({vertexColors:!0})),p(s,new dp({color:5071409}));function P(e,t,n){let r=y(e,2.01,v(e)*.86),i=r.clone().add(new _7(0,-t,1.4));m(d,[r,r.clone().lerp(i,.24).add(new _7(0,.53,.72)),i],.034,10),h(c,i,n,1.14*n,n,16,10);for(let e=0;e<8;e++){let t=e*t9/8,r=Array.from({length:7},(e,r)=>{let a=(r/6-.5)*2.56;return i.clone().add(new _7(r9(a)*r9(t),1.14*n9(a),r9(a)*n9(t)).multiplyScalar(n))});m(l,r,.021*n,11,4)}for(let e of[-1,1])l.push(new hu(.33*n,.33*n,.17*n,10).translate(i.x,i.y+1.11*n*e,i.z)),h(l,i.clone().add(new _7(0,1.25*n*e,0)),.15*n,.19*n,.15*n);u.push(new hu(.053*n,.125*n,n*.54,7).translate(i.x,i.y-n*1.62,i.z))}for(let[e,t,n]of[[.188,4.82,.69],[.276,4.42,.86],[.31,2.74,.46],[.405,3.18,.53],[.665,3.52,.71],[.696,5.8,.49],[.823,3.82,.68]])P(e,t,n);let ee=new pc({color:new e9(2.2,.97,.25)});p(c,ee,0),p(l,new lp({color:0xb97426,metalness:.57,roughness:.32})),p(d,new dp({color:6173472})),p(u,new dp({color:0xb71e21,emissive:4195338}));let F=[];for(let[e,t,n]of[[.09,.34,.7],[.28,.71,3.8],[.91,.64,-2.3]]){let r=[];for(let i=0;i<=30;i++){let a=i/30,o=e+a*(t-e),s=1.94+n9(a*8.2+n)*.41,c=Math.min(1,Math.min(a,1-a)*8);r.push(y(o,s,v(o)*(.76+.47*c)+.23*n9(17*a)))}let a=[];m(a,r,.157,55);let o=i9(r);for(let e=0;e<16;e++){let t=.1+e*.053,n=o.getPointAt(t),r=e%2?1:-1,s=i(.55,1.4),c=n.clone().add(new _7(.58*s*r,s,.39*s));m(a,[n,n.clone().lerp(c,.63).add(new _7(-r*.15,.15,0)),c],.043,5,4),h(a,c,.135,.19,.135,6,4)}let s=new pc({color:7240502});p(a,s,0),F.push(s)}return(e,t,n=0)=>{let r=(t?4.2:2.34)+.11*n9(e*2.15);ee.color.setRGB(r,r*.435,r*.126),F.forEach((r,i)=>{if(i<n){let t=1.85+.41*n9(2.38*e+i);r.color.setRGB(.077*t,t,.66*t)}else r.color.setHex(t?2308139:7561277)})}}function c9(e,t,n){let r=tb(642),i=t?72:142,a=new _o;a.setAttribute(`position`,new Z([0,-.95,0,-.52,.04,.18,-.36,.83,.18,0,.72,0,.35,.88,.18,.54,.06,.18],3)),a.setIndex([0,3,1,1,3,2,0,5,3,5,4,3]);let o=new pc({side:2}),s=new tu(a,o,i);s.position.set(n.x,0,n.z),s.layers.set(1),s.boundingSphere=new co(new W(0,8,0),12),s.instanceMatrix.setUsage(F);let c=[0xff7aa2,0xffbaca,0xffecba,0xf95896].map(e=>new X(e)),l=Array.from({length:i},(e,t)=>(s.setColorAt(t,c[t%4]),{lech:r(),pha:t%2*Math.PI+r.khoang(-.5,.5),r:r.khoang(.62,1.43),co:r.khoang(.073,.19)}));e.add(s);let u=new pr;return(e,t,n)=>{s.visible=n,n&&(o.color.setScalar(t?1.6:2.02),l.forEach(({lech:t,pha:n,r,co:i},a)=>{let o=(t+e*.087)%1,c=n+o*8.7+e*.26,l=(5.4-3.1*o)*r;u.position.set(Math.cos(c)*l,.2+15.1*o,Math.sin(c)*l),u.rotation.set(1.2*Math.cos(e*1.8+a),c+a*.7,c*.6-e),u.scale.setScalar(i*Math.min(1,o*9,(1-o)*7)),u.updateMatrix(),s.setMatrixAt(a,u.matrix)}),s.instanceMatrix.needsUpdate=!0)}}let l9=[[5,7,27,5,11.55,-17],[3,3.4,20,5,5.3,-13],[4,1.65,12,7,1.85,-10],[9,3.9,6,16,7,-12],[12,9.5,1,21,12.3,-16],[14,13.2,-6.5,21,13,-16],[11.5,14,-9,19,13.3,-18],[7,13.7,-10.2,6,15.5,-22],[3.3,11,-16,3.7,13.1,-31],[3.1,8,-25,2,6,-55],[1,6,-31,-9,8,-60],[-.6,6.5,-23,-10,13,-43],[0,8,-6,0,14,-34],[3,7.8,13,5,13,-21],[5,7,27,5,11.55,-17]];function u9(e,t){let n=e=>new ud(l9.map(t=>new W().fromArray(t,e))),r=n(0),i=n(3),a=new W,o=e.querySelector(`#vClean`),s=(l9.length-1)*3,c=0,l=()=>{c=s},u=()=>{e.classList.contains(`clear`)&&o.click()},d=()=>{l(),u()},f=new AbortController,p={signal:f.signal};return t.addEventListener(`abort`,()=>f.abort(),{once:!0}),window.addEventListener(`keydown`,e=>{/^(Arrow|Key[WASDQER])/.test(e.code)&&d()},p),e.addEventListener(`pointerdown`,e=>{e.target!==o&&d()},p),e.addEventListener(`wheel`,d,p),o.addEventListener(`click`,l,p),e.classList.contains(`clear`)||(e.classList.add(`clear`),o.textContent=`Hiện bảng`),(e,t)=>{if(c>=s)return f.abort(),u(),!1;let n=c/s;return r.getPoint(n,e.position),e.lookAt(i.getPoint(n,a)),c+=t,!0}}let d9=2*Math.PI,f9=e=>new X(e);function p9(){let e=[],t=[],n=[];function r(r,i,a){let o=e.length/3;for(let s=0;s<=i;s++)for(let c=0;c<=r;c++){let[l,u,d,f]=a(s/i,c/r,s,c);if(e.push(l,u,d),t.push(f.r,f.g,f.b),c&&s){let e=o+s*(r+1)+c,t=e-r-2;n.push(t,t+1,e,t,e,e-1)}}}return{mat:r,bau:function(e,t,n,i,a,o,s,c=7){r(c,c===4?3:5,(r,c)=>{let l=r*Math.PI,u=Math.sin(l),d=c*d9;return[e+i*u*Math.cos(d),t-a*Math.cos(l),n+o*u*Math.sin(d),f9(s).multiplyScalar(.35+r)]})},xuat:function(){let r=new _o;return r.setAttribute(`position`,new Z(e,3)),r.setAttribute(`color`,new Z(t,3)),r.setIndex(n),r.computeVertexNormals(),r}}}function m9(e){let t=p9(),n=e?3:4;return t.mat(10*n,4,(e,t,r,i)=>{let a=.19+t*(d9-.38),o=[.012,.15,.66,.96,1][r]*(1+.024*Math.sin(8*a)),s=!((i+1)%n)||!(i%n),c=.011+o*o*(.034+.021*Math.cos(4*a)+.018*Math.sin(7*a))+(s?0:.022)*e,l=f9([0xb5b74e,8362046,8563276,4685129,0xbec760][r]);return l.multiplyScalar((1+.15*Math.cos(a*5))*(s&&r!==4?.63:1)),[o*Math.cos(a),c,.91*o*Math.sin(a),l]}),t.xuat()}function h9(e,t){let n=p9(),r=e?.87:.28;n.mat(6,2,(e,t)=>[.039*Math.cos(t*d9),(r+.3)*e-.3,.039*Math.sin(t*d9),f9(4548659)]);let i=e?[5,5]:[9,8,6];for(let a=0;a<i.length;a++){let o=i[a],s=e&&!a;for(let i=0;i<o;i++){let c=d9*(i+.43*a)/o,l=Math.cos(c),u=Math.sin(c),d=.048*Math.cos(i*17+a*5);n.mat(t?3:4,t?4:6,(t,n)=>{let i=n*2-1,o=Math.sin(Math.PI*t),c=(e?.22:.326-a*.064)*(.034+o**.67+.14*(1-t))*i,f=(e?.05+o*.22+(s?.04:0):.105+(.96-a*.288+d)*t)-.068*i*i*o,p=e?(s?.55:.85)*t:(.21+a*.173+d)*t+(a?.04:-.11)*o,m=r+p+i*i*o*.105+.038*i*o,h=f9(s?3364657:0xbd1e52);return h.lerp(f9(s?0xb0be58:a===0?0xf84c80:0xff89a0),Math.min(1,t*1.8)),s||h.lerp(f9(0xffebe5),t*t*(.16+a*.18)),h.multiplyScalar((1-i**6*.46)*(.91+d+.12*t)),[f*l+c*u,m,f*u-c*l,h]})}}if(!e){n.bau(0,r+.27,0,.21,.32,.21,0xff8122,10);let e=t?7:12;for(let t=0;t<e;t++){let i=d9*t/e;n.bau(.15*Math.cos(i),r+.515+Math.sin(t*8)*.04,.15*Math.sin(i),.035,.12,.033,t%2?0xffad0f:0xffc421,4)}}return n.xuat()}function g9(e){let t=p9();for(let n=0;n<(e?10:14);n++){let r=2.4*n,i=.7+.42*Math.cos(61*n),a=Math.cos(r),o=Math.sin(r);t.mat(2,e?3:4,(e,t)=>{let n=.08+(.25+e*e)*(1.1-.37*i),r=(t-.5)*.21*(1.03-e*e);return[n*a+r*o,(e*1.84-e*e*.45)*i-Math.abs(r)*.4-.2,n*o-r*a,f9(1588786).lerp(f9(9551179),e*e)]})}return t.xuat()}function _9(){let e=p9(),t=p9();e.bau(0,0,-.12,.072,.059,.128,1817268),e.bau(0,0,.17,.028,.026,.29,1288631);for(let t of[-1,1])e.bau(t*.047,.02,-.239,.04,.041,.048,0xffdd73);for(let e=0;e<2;e++)t.mat(2,7,(t,n)=>[.04+.52*t,.025+.04*Math.sin(Math.PI*t),-.15+e*.09+(e?.17:-.105)*t+(n-.5)*(.03+.12*Math.sin(Math.PI*t)),f9(n===.5?0xa4e4ec:0xffefbd)]);return[e.xuat(),t.xuat()]}function eS(e,t,n,r){let i=tb(771),a=[],o=[],s=new pr;function c(t,n,r,i,o,s=!1){if(!r.length)return n.dispose(),null;let c=new dp({vertexColors:!0,side:2});c.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= diffuseColor.rgb;`)};let l=new tu(n,c,r.length);return l.name=t,l.instanceMatrix.setUsage(F),s||l.layers.set(1),e.add(l),a.push({nhom:l,viTri:r,sang:i,dem:o}),l}let l=[],u=[],d=[],f=[];function p(e,t,n,a=0){if(Math.abs(e-5)<2.4||r(e,t)>-.9||o.some(r=>Math.hypot(r.x-e,r.z-t)<.92*(r.r+n)))return!1;let s={x:e,z:t,r:n,y:-.518,a:i()*d9,pha:i()*d9};return o.push(s),l.push(s),a===1&&u.push({...s,r:n*i.khoang(.81,.99)}),a===2&&d.push({...s,r:n*.93}),!0}let m=[[-4.6,4.6,1.39],[13.6,3.1,1.37],[1.5,-1.4,.95],[8.6,-4.8,.86],[-6.4,-11,1.08],[15.4,-9,1.11],[.6,-16,.9],[10,-19,1.2],[1,-26,1.1],[-3,-38,.94],[10,13,1.2],[.5,18,1.26],[12,24,.92],[0,30,1.16]];for(let[e,t,n]of m)p(e,t,n,1);for(let[e,n,r]of m){let a=0;for(let o=0;a<(t?3:6)&&o<24;o++){let t=i()*d9,o=i.khoang(r+.92,r+3.9);p(e+o*Math.cos(t),n+o*Math.sin(t),i.khoang(.53,1.03),a===0&&i()>.3?2:+(a===3&&i()>.62))&&a++}}for(let e=-45;e<40;e+=t?5.4:3.65)for(let t of[-1,1]){let a=e+i(),o=5+.15*Math.min(0,a),s=o;for(;Math.abs(s-o)<35&&r(s,a)<-.67;)s+=t*.42;let c=r(s,a);c>-.21000000000000002||c<-.7100000000000001||n(s,a)<3||f.push({x:s,y:c,z:a,r:i.khoang(.58,1.38),a:i()*d9,pha:i()*d9})}let h=c(`Lá súng`,m9(t),l,.67,.048,!1);h&&l.forEach((e,t)=>h.setColorAt(t,f9([0xe3f5d1,0xffe484,0xd4f5ec,0xc5ebc2][t%4]))),c(`Hoa trên hồ`,h9(!1,t),u,1.62,.54,!0),c(`Nụ sen`,h9(!0,t),d,1.37,.43,!t),c(`Cỏ ven bờ`,g9(t),f,.39,.043);let[g,_]=_9(),v=t?[0]:[0,1,2],y=c(`Chuồn chuồn`,g,v,1.38,.37),b=c(`Cánh chuồn chuồn`,_,v.concat(v),1.52,.54);b.material.transparent=!0,b.material.opacity=.69,b.material.depthWrite=!1,b.material.forceSinglePass=!0;let x=new rn;function S(e,t){for(let n of a){let{nhom:r,viTri:i}=n;if(r.material.emissive.setScalar(t?n.dem:n.sang),r.instanceMatrix.needsUpdate=!0,r===y||r===b)continue;let a=i===f;for(let t=0;t<i.length;t++){let n=i[t],o=Math.sin(e*1.72+n.pha),c=Math.cos(e+n.a);s.position.set(n.x+(a?0:c*.069),n.y+(a?0:o*.011),n.z+(a?0:Math.cos(e*.74+n.pha)*.078));let u=a?.067:i===l?.012:.055;s.rotation.set(o*u,n.a+c*.066,c*u),s.scale.setScalar(n.r),s.updateMatrix(),r.setMatrixAt(t,s.matrix)}}for(let t of v){let n=e*(.53+t*.046)+t*2,r=2.6*Math.cos(n),i=2.6*Math.cos(2*n);s.position.set([0,10,1][t]+2.6*Math.sin(n),.34+.22*Math.sin(2.3*e+t),[2,-8,-22][t]+1.3*Math.sin(2*n)),s.scale.setScalar(.73),s.rotation.set(0,Math.atan2(-r,-i),Math.sin(n)*.36,`YXZ`),s.updateMatrix(),y.setMatrixAt(t,s.matrix);let a=.14+Math.sin(e*34+t)*.59;for(let e=0;e<2;e++)x.makeRotationZ(e?Math.PI-a:a).premultiply(s.matrix),b.setMatrixAt(t*2+e,x)}}S(0,!1);for(let{nhom:e}of a)e.computeBoundingSphere(),e.boundingSphere.radius+=e===y||e===b?6:.5;return S}(function(){let e=n_;e.fog_pars_vertex=`#ifdef USE_FOG
	varying vec3 vSuongW;
#endif`,e.fog_vertex=`#ifdef USE_FOG
	vSuongW = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
#endif`,e.fog_pars_fragment=`#ifdef USE_FOG
	uniform vec3 fogColor;
	uniform float fogDensity;
	varying vec3 vSuongW;
	uniform vec3 uSuongMt;
	uniform vec3 uSuongMtMau;
	uniform vec2 uSuongCao;
#endif`,e.fog_fragment=`#ifdef USE_FOG
	vec3 sgRd = vSuongW - cameraPosition;
	float sgT = length(sgRd);
	vec3 sgDir = sgRd / max(sgT, 1e-4);
	float sgB = max(uSuongCao.y, 1e-4);
	float sgRo = cameraPosition.y - uSuongCao.x;
	float sgDy = sgDir.y;
	if (abs(sgDy) < 1e-3) sgDy = (sgDy < 0.0 ? -1e-3 : 1e-3);
	float sgAmt = fogDensity * exp(-sgRo * sgB) * (1.0 - exp(-sgT * sgDy * sgB)) / (sgDy * sgB);
	float sgF = 1.0 - exp(-max(sgAmt, 0.0));
	float sgSun = pow(max(dot(sgDir, uSuongMt), 0.0), 10.0);
	vec3 sgCol = mix(fogColor, uSuongMtMau, sgSun);
	gl_FragColor.rgb = mix(gl_FragColor.rgb, sgCol, sgF);
#endif`})(),window.taoRungCao=function(e,t,n,r,i){let a=new URLSearchParams(location.search),o=a.has(`do`),s=new _6({powerPreference:`high-performance`}),c=gx(s),u=/Intel.*(UHD|HD Graphics)/i.test(c.gon),d=a.get(`cl`),f=matchMedia(`(pointer:coarse)`).matches?`thap`:t||u?`vua`:`cao`,p=[`thap`,`vua`,`cao`].includes(d)?d:f,m=p===`thap`,h=p===`cao`,g=m&&!o&&!a.has(`codinh`),_=m,v=_||!h&&u,y=!1,b=0,x=0,S=!1;s.shadowMap.autoUpdate=!1;let C=s.domElement,w=document.createElement(`output`);C.style.cssText=`position:absolute;inset:0;width:100%;height:100%;pointer-events:none`;let T=e.closest(`#vBay`),E=document.createElement(`div`);E.style.cssText=`position:absolute;bottom:9px;left:50%;transform:translateX(-50%);z-index:8;color:#fffbec;background:#071829c9;border-radius:14px;font:11px monospace;pointer-events:none;white-space:nowrap;display:flex;align-items:center;gap:7px;max-width:85%;padding-right:11px`;let D=document.createElement(`button`);D.id=`vQuality`,D.type=`button`,D.style.cssText=`padding:3px 10px;color:#ffe2a1;border-radius:14px;background:#122937;border:1px solid #c8a66a;cursor:pointer;pointer-events:auto;font:bold 11px/16px system-ui;min-width:74px`,D.hidden=!0,w.id=`vGpu`,w.style.cssText=`padding:2px 0 2px 8px;overflow:hidden;text-overflow:ellipsis`,o&&(E.style.width=`max-content`,w.style.whiteSpace=`pre-line`,w.style.lineHeight=`1.35`,w.style.overflowWrap=`anywhere`),E.append(D,w),e.before(E);let O=e=>w.textContent=`Rừng HD · `+e,j=async()=>{await new Promise(requestAnimationFrame),n.throwIfAborted()};s.toneMapping=4,s.shadowMap.enabled=!0,s.shadowMap.type=1;let M=new ai;M.fog=new ii(8952234,.002);let N=new eg(48,innerWidth/innerHeight,.5,9e3);N.position.set(5,7,27),N.layers.enable(1);let P=0,ee=0,F=h7(s,M,N),I=[5,7,27],L=e=>(e.traverse(e=>e.layers.set(1)),e),te=new ud([[5,7,50],[5,7,27],[5,10,5],[5,16,-22],[3,12,-42],[0,10,-65],[-7,7,-80]].map(e=>new W(...e))),R=new ag(0xffffff,3);R.castShadow=!0,R.shadow.mapSize.setScalar(m?1024:2048),R.shadow.bias=-25e-5,R.shadow.normalBias=.35,R.shadow.radius=2.5,M.add(R,R.target);let ne=new oh(0x9ab4d0,1844770,.25);M.add(ne);function re(e){let t=new W(10,20,-60);R.position.copy(t).addScaledVector(e,700),R.target.position.copy(t),R.target.updateMatrixWorld(),R.updateMatrixWorld();let n=R.shadow.camera,r=new rn().lookAt(R.position,t,new W(0,1,0)).invert(),i=1e9,a=-1e9,o=1e9,s=-1e9;for(let e of[-100,120])for(let t of[-4,72])for(let n of[-215,75]){let c=new W(e,t,n).sub(R.position).applyMatrix4(r);i=Math.min(i,c.x),a=Math.max(a,c.x),o=Math.min(o,c.y),s=Math.max(s,c.y)}n.left=i,n.right=a,n.bottom=o,n.top=s,n.near=200,n.far=1300,n.updateProjectionMatrix()}let ie=(e,t)=>{let n=nt.degToRad(e),r=nt.degToRad(t);return new W(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r)).normalize()},ae={hoangHon:{ten:`Bình minh`,mt:ie(-18,15),mauNang:[1,.6,.34],nang:3.3,troiSang:.83,troi:{turbidity:8,rayleigh:3,mieCoefficient:.009,mieDirectionalG:.88,cloudCoverage:.45,cloudDensity:.55,cloudElevation:.55},phoiSang:.51,suong:.0068,suongGiam:.045,suongNhan:.42,tia:.7,nguongTia:2,moiTruong:.48,mauDuoi:1709072,dem:0,mauSuongMo:0xffd2bc,bloom:.22,domDom:.22,nam:.15,nen:[.17,.12,.13],nuoc:739393,denCau:30},chieu:{ten:`Chiều`,mt:ie(146,39),mauNang:[1,.92,.8],nang:3.2,troiSang:.48,troi:{turbidity:3.2,rayleigh:1.4,mieCoefficient:.004,mieDirectionalG:.8,cloudCoverage:.45,cloudDensity:.5,cloudElevation:.45},phoiSang:.42,suong:.0046,suongGiam:.04,suongNhan:.4,tia:.25,nguongTia:2.6,moiTruong:.58,mauDuoi:1713176,dem:0,mauSuongMo:0xeef2ea,bloom:.21,domDom:0,nam:0,nen:[.2,.22,.24],nuoc:610901,denCau:22},dem:{ten:`Đêm trăng`,mt:ie(-25,34),mauNang:[.5,.62,1],nang:.85,troiSang:.31,troi:null,phoiSang:1.66,suong:.0065,suongGiam:.05,suongNhan:1,tia:.3,nguongTia:1.2,moiTruong:1.8,mauDuoi:132102,dem:1,mauSuongMo:2898514,bloom:.45,domDom:1,nam:1,nen:[.012,.016,.03],nuoc:132874,denCau:60}},z=[{x:24,z:-26,r0:6.2,cao:36,hat:101,soRe:8,rePhu:0},{x:-14,z:-28,r0:4.3,cao:32,hat:91,soRe:7,rePhu:0},{ten:`me`,x:-26,z:-50,r0:5.8,cao:38,hat:96,soRe:6,rePhu:10},{ten:`b`,x:-32,z:-1,r0:3.6,cao:28,hat:102,soRe:6,rePhu:6},{x:-44,z:-36,r0:4.1,cao:31,hat:103,rePhu:6},{x:-36,z:-128,r0:4.6,cao:36,hat:104,rePhu:8},{x:58,z:-112,r0:4.2,cao:33,hat:105,rePhu:6},{x:61,z:-172,r0:5,cao:38,hat:106,rePhu:8},{x:-62,z:22,r0:3.4,cao:27,hat:107},{x:72,z:14,r0:3.6,cao:29,hat:108}],B=[];{let e=tb(909);for(let t=0;t<40;t++){let n=t>=16,r=(n?(t-16)/24+.02:t/16)*Math.PI*2+e.khoang(-.12,.12),i=n?e.khoang(270,420):e.khoang(150,290),a=5+Math.cos(r)*i,o=-60+Math.sin(r)*i;o5(a,o)<22||Math.hypot(a-I[0],o-I[2])<90||B.push({x:a,z:o,r0:e.khoang(4,6.5),cao:e.khoang(30,44),hat:200+t,chiTiet:!1})}}let oe={x:5,z:-22},se=[],ce,le,V,ue,de=null,fe,pe,H,me=[],he=new ih().load(hx);he.colorSpace=A;let ge=`hoangHon`,_e=1;function et(e,t){let n=new tn(16,16,{type:l}),r=new ai,i=t?le.troiDem:le.troiNgay,a=i.parent;r.add(i);let o=new eg(20,1,1,9e3);o.lookAt(e);let c=s.getRenderTarget();s.setRenderTarget(n),s.render(r,o);let u=/* @__PURE__ */ new Float32Array(1024);s.readRenderTargetPixels(n,0,0,16,16,u),s.setRenderTarget(c),a&&a.add(i),n.dispose();let d=0,f=0,p=0;for(let e=0;e<256;e++)d+=u[e*4],f+=u[e*4+1],p+=u[e*4+2];let m=new X(d/256,f/256,p/256);return[m.r,m.g,m.b].every(e=>Number.isFinite(e)&&e>=0&&e<1e4)?m:t?new X(.02,.03,.05):new X(.55,.5,.45)}function tt(e){F.invalidate(),ee++,ge=e;let t=ae[e],n=t.mt.clone();ib.uSunDir.value.copy(n),ib.uSunCol.value.setRGB(...t.mauNang),ib.uDem.value=t.dem,R.color.setRGB(...t.mauNang),R.intensity=t.nang,ne.intensity=t.troiSang,r5.uNangManh.value=t.nang,r5.uDomDom.value=t.domDom,r5.uNen.value.setRGB(...t.nen),re(n),s.shadowMap.needsUpdate=!0;let r=t.dem>.5;if(le.troiNgay.visible=!r,le.troiDem.visible=r,r)le.uTrang.value.copy(n);else{let e=le.troiNgay.material.uniforms;for(let[n,r]of Object.entries(t.troi))e[n].value=r;e.sunPosition.value.copy(n).multiplyScalar(1e3),e.showSunDisc.value=0}let i=new W(-n.x,0,-n.z).normalize();i.y=.035,i.normalize();let a=Math.atan2(n.x,-n.z),o=new W(Math.sin(a+.35),.035,-Math.cos(a+.35)).normalize(),c=new W(Math.sin(a-.35),.035,-Math.cos(a-.35)).normalize(),l=et(i,r),u=et(o,r).add(et(c,r)).multiplyScalar(.5),d=et(new W(n.z,.035,-n.x).normalize(),r);M.fog.color.copy(l).lerp(d,.5);let f=e=>.2126*e.r+.7152*e.g+.0722*e.b;M.fog.color.multiplyScalar(t.suongNhan).lerp(new X(.5,.58,.46).multiplyScalar(f(M.fog.color)),r?0:.22),M.fog.density=t.suong;{let e=Math.max(f(M.fog.color)*1.9,1e-4);_e=f(u),f(u)>e&&u.multiplyScalar(e/f(u))}ib.uSuongMtMau.value.copy(u),ib.uSuongMt.value.copy(n),ib.uSuongCao.value.set(0,t.suongGiam),r||(le.troiNgay.material.uniforms.showSunDisc.value=1),de&&de.dispose(),de=d8(s,ue,le,r,t.mauDuoi),M.environment=de.texture,M.environmentIntensity=t.moiTruong,s.toneMappingExposure=t.phoiSang;let p=ce.material.uniforms;p.sunDirection.value.copy(n),p.sunColor.value.setRGB(...t.mauNang).multiplyScalar(r?.6:1),p.waterColor.value.set(t.nuoc),fe.children.forEach(e=>e.material.color.set(t.mauSuongMo)),M.traverse(t=>{t.userData.denLong&&t.material.color.setRGB(1,.62,.3).multiplyScalar(r?7:e===`hoangHon`?2.2:1.1),t.userData.loiDen&&t.material.color.setRGB(...t.userData.loiDen).multiplyScalar(r?3.5:2)}),H.emissiveIntensity=t.nam*2.4,pe.userData.den.intensity=t.denCau,me.forEach(([t,n])=>{t.intensity=r?n:e===`hoangHon`?n*.25:0}),V.tia.uniforms.uNguong.value=Math.max(t.nguongTia,_e*1.6),V.bloom.threshold=r?.6:Math.max(1,_e*1.25),V.tia.uniforms.uMau.value.setRGB(...t.mauNang),V.bloom.strength=t.bloom}let U=new W(5,0,-13),it=z.map(e=>[e.x-U.x,e.z-U.z,e.r0*1.08,e.cao,0,!1,.65]);function at(){let e=Math.min(1,Math.max(0,(1-N.aspect)*2));N.fov=54+e*39,e?N.setViewOffset(b,x,e*b*.118,0,b,x):N.clearViewOffset(),N.updateProjectionMatrix()}let G,ot=0,st=0,ct=0,K=!1,lt=[`Nét`,`Siêu nét`,`Mượt`],ut=[1,.85,.72,.6],dt=0,ft=0,pt=0,q=0,mt;try{o||(dt=Math.max(0,lt.indexOf(localStorage.getItem(`vinh:do-net`))))}catch{}function ht(e,t){if(!e||!t)return;S=!1,b=e,x=t,ft=devicePixelRatio;let n=dt===1,r=dt===2,i=m?n?16e5:87e4:n?36e5:2304e3,a=r?.85:n?2:(m?1:Math.max(1,Math.min(ft,1.5)))*ut[pt],o=Math.max(1,Math.sqrt(i/(e*t))),c=Math.min(a,o,Math.sqrt(48e5/(e*t)),s.capabilities.maxTextureSize/Math.max(e,t));s.setPixelRatio(c),s.setSize(e,t,!1),V.datKichThuoc(C.width,C.height),F.resize(m?0:4e6),ee++,N.aspect=e/t,at(),D.textContent=lt[dt]+` ↻`,D.title=C.width+` × `+C.height+` · Chuyển sang `+lt[(dt+1)%3],D.setAttribute(`aria-label`,`Độ nét: `+lt[dt]+`. `+D.title),D.hidden=!1}D.onclick=()=>{dt=(dt+1)%3,pt=q=0;try{o||localStorage.setItem(`vinh:do-net`,lt[dt])}catch{}ht(b,x),e.focus({preventScroll:!0})};let gt=!1;function J(){gt||(gt=!0,y=!1,C.remove(),F.dispose(),he.dispose(),E.remove(),de?.dispose(),ue?.dispose(),R.shadow.dispose(),V?.composer.passes.forEach(e=>e.dispose?.()),V?.composer.dispose(),M.traverse(e=>{e.geometry?.dispose(),e.material?.dispose?.(),e.isInstancedMesh&&e.dispose()}),s.dispose(),s.forceContextLoss())}return n.addEventListener(`abort`,J,{once:!0}),async function(){let e=tb(2026),t=h?.8:_?.44:.61;O(`Đang dựng bầu trời…`,.03),await j(),le=u8(),M.add(le.troiNgay,le.troiDem),ue=new h_(s),O(`Đang đắp đất rừng và lòng suối…`,.08),await j(),F.add(d5(p,z)),O(`Đang dựng các cây đại thụ…`,.16),await j();let r=f5({reu:1}),i=_5({gio:.05,nhe:!h});v&&(i.alphaToCoverage=!1,i.alphaTest=.5);let a={},o=new fp({depthPacking:k,map:g5(),alphaTest:.5,side:2}),c=[...z,...B];for(let e=0;e<c.length;e++){let n=c[e],s=n7({...n,mat:e<2?.8:t}),l=new sl(s.than,r);l.castShadow=l.receiveShadow=!0;let u=new sl(s.la,i);u.castShadow=u.receiveShadow=!0,u.customDepthMaterial=o,e<z.length&&o5(n.x,n.z)<=40?F.add(l):M.add(l),M.add(u),(e>=z.length||o5(n.x,n.z)>40)&&(L(l),L(u)),n.ten&&(a[n.ten]={...n,y0:s.y0,banKinh:s.banKinh,tamO:s.tamO}),e%3==2&&(O(`Đang dựng các cây đại thụ… `+(e+1)+`/`+c.length,.16+.34*e/c.length),await j())}O(`Đang trồng anh đào, bụi rậm, đá rêu…`,.52),await j();let l=(e,t,n=0)=>z.some(r=>Math.hypot(e-r.x,t-r.z)<r.r0*2.6+3+n),u=te.getSpacedPoints(500),d=(e,t,n,r=99)=>u.some(i=>i.y<r&&(i.x-e)**2+(i.z-t)**2<n*n),f=[];for(let[t,n,r]of[[-12,7,1.55],[29,7,1.34],[-20,-12,1.4],[35,-11,1.47],[-8,-47,1.52],[15,-59,1.91],[-15,29,1.5],[27,29,1.72]])f.push({x:t,y:s5(t,n)-.18,z:n,xoay:e()*6.28,co:r,nghieng:[.02,-.03],g:.95,b:.98});for(let t=0;f.length<(_?40:62)&&t<4e3;t++){let t=e()*Math.PI*2,n=e.khoang(18,135),r=8+Math.cos(t)*n,i=-45+Math.sin(t)*n;s5(r,i)<0||o5(r,i)<9||l(r,i)||Math.hypot(r-I[0],i-I[2])<14||f.some(e=>Math.hypot(e.x-r,e.z-i)<9)||d(r,i,9,17)||f.push({x:r,y:s5(r,i)-.2,z:i,xoay:e()*6.28,co:e.khoang(1,1.55),nghieng:[e.khoang(-.08,.08),e.khoang(-.08,.08)],g:e.khoang(.85,1),b:e.khoang(.9,1)})}let m=f5({reu:.45,ngang:!0});for(let e=0;e<3;e++){let n=f.filter((t,n)=>n%3===e),r=r7(300+e*11,t),a=n.filter(e=>o5(e.x,e.z)<22),o=n.filter(e=>o5(e.x,e.z)>=22);a.length&&M.add(i7(r,a,i,m)),o.length&&M.add(L(i7(r,o,i,m)))}let g=[];for(let t=0;g.length<(_?110:210)&&t<6e3;t++){let t=e()*Math.PI*2,n=e.khoang(10,190),r=8+Math.cos(t)*n,i=-50+Math.sin(t)*n;s5(r,i)<0||o5(r,i)<7.5||l(r,i,-2)||Math.hypot(r-I[0],i-I[2])<6||d(r,i,5,8)||g.push({x:r,y:s5(r,i)-.25,z:i,xoay:e()*6.28,co:e.khoang(.6,1.25),sac:e.khoang(.22,.3),dam:e.khoang(.3,.5),sang:e.khoang(.32,.5)})}let y=hb(),b=gb();_&&(y.alphaToCoverage=!1,y.alphaTest=.5);let x=[];for(let t=0;x.length<(_?24:40)&&t<4e3;t++){let t=e()*Math.PI*2,n=e.khoang(25,200),r=8+Math.cos(t)*n,i=-55+Math.sin(t)*n;s5(r,i)<0||o5(r,i)<9||l(r,i)||Math.hypot(r-I[0],i-I[2])<16||f.some(e=>Math.hypot(e.x-r,e.z-i)<7)||d(r,i,11)||x.push({x:r,y:s5(r,i)-.3,z:i,xoay:e()*6.28,co:e.khoang(1.3,2),nghieng:[e.khoang(-.06,.06),e.khoang(-.06,.06)],sac:e.khoang(.2,.3),dam:e.khoang(.35,.55),sang:e.khoang(.3,.42)})}[x.slice(0,x.length>>1),x.slice(x.length>>1)].forEach((e,n)=>{let r=t8(n?`tung`:`tan`,140+n*5,t),i=e.filter(e=>o5(e.x,e.z)<22),a=e.filter(e=>o5(e.x,e.z)>=22);i.length&&M.add(n8(r,i,y,b)),a.length&&M.add(L(n8(r,a,y,b)))}),[g.slice(0,g.length>>1),g.slice(g.length>>1)].forEach((e,n)=>M.add(L(n8(t8(`bui`,120+n*7,t),e,y,b))));let S=ub({reu:1.6}),C=[];for(let t=0;C.length<22&&t<3e3;t++){let t=e.khoang(-40,50),n=e.khoang(-150,60),r=o5(t,n);s5(t,n)<-.7||r<3.5||r>19||l(t,n)||C.push(db(t,s5(t,n)-.2,n,e.khoang(.6,1.9),C.length*3.1+1))}let w=new sl(cb(C),S);w.castShadow=w.receiveShadow=!0,F.add(w);let T=f5({reu:1.9});for(let[e,t,n,r]of[[[-24,20],[-9,6],.75,1],[[30,-70],[40,-88],.95,2],[[-20,-70],[-34,-60],.7,3]]){let i=new sl(a7(new W(e[0],0,e[1]),new W(t[0],0,t[1]),n,r),T);i.castShadow=i.receiveShadow=!0,M.add(i)}let E=[];for(let t of z)for(let n=0;n<14;n++){let n=e()*Math.PI*2,r=t.r0*e.khoang(1.5,2.6),i=t.x+Math.cos(n)*r,a=t.z+Math.sin(n)*r;if(o5(i,a)<5.5)continue;let o=1+Math.floor(e()*4);for(let t=0;t<o;t++)E.push({x:i+e.khoang(-.4,.4),y:s5(i,a)-.05,z:a+e.khoang(-.4,.4),co:e.khoang(.6,1.5),xoay:e()*6.28,nx:e.khoang(-.2,.2),nz:e.khoang(-.2,.2)})}let D=l7(E);H=D.userData.matNam,M.add(L(D)),O(`Đang dựng chòi, cầu treo và đèn lồng…`,.66),await j();let A=c8({gi:.35,nham:.32}),R=u7(),ne=new lp({color:4863268,roughness:.95}),re=a.me,ie=a.b,ae=(e,t)=>{let[n,r]=e.tamO(14/e.cao),i=0;for(let t=0;t<24;t++)i=Math.max(i,e.banKinh(t/24*Math.PI*2,14).r);return{tam:new W(n,e.y0+14,r),rTrong:i+.15,rong:t}},de=ae(re,3.4),_e=ae(ie,2.8),et=Math.atan2(_e.tam.z-de.tam.z,_e.tam.x-de.tam.x);F.add(f7(de.tam,de.tam.y,de.rTrong,de.rong,A,R,[et])),F.add(f7(_e.tam,_e.tam.y,_e.rTrong,_e.rong,A,R,[et+Math.PI]));let nt=p7(de.tam.clone().add(new W(Math.cos(et),0,Math.sin(et)).multiplyScalar(de.rTrong+de.rong-.2)),_e.tam.clone().add(new W(Math.cos(et),0,Math.sin(et)).multiplyScalar(-(_e.rTrong+_e.rong-.2))),R,ne,A);F.add(nt.nhom);let U=[];for(let[e,t]of[[de,7],[_e,4]])for(let n=0;n<t;n++){let r=et+(n+.5)/t*Math.PI*2;U.push({p:e.tam.clone().add(new W(Math.cos(r)*(e.rTrong+e.rong+.05),-.85,Math.sin(r)*(e.rTrong+e.rong+.05))),treo:.5})}nt.choDen.forEach(e=>U.push({p:e.clone().add(new W(0,-.6,0)),treo:.45}));let it=[[-11,24],[-10,1],[-12,-17],[-20,-44],[21,13]].map(([e,t])=>{let n=e;for(let r=0;r<20&&s5(n,t)<-.06;r++)n+=e<0?-1:1;return new W(n,s5(n,t),t)}),at=new tu(cb([new hu(.05,.07,2.6,8).translate(0,1.3,0).toNonIndexed(),new hu(.03,.03,.7,6).rotateZ(Math.PI/2).translate(.32,2.55,0).toNonIndexed()]),A,it.length);it.forEach((e,t)=>{at.setMatrixAt(t,new rn().makeTranslation(e.x,e.y-.1,e.z)),U.push({p:e.clone().add(new W(.62,2.05,0)),treo:.08})}),at.castShadow=!0,M.add(at),M.add(d7(U,A));let G=(e,t,n=26)=>{let r=new ng(0xffa860,0,n,1.7);r.position.copy(e),M.add(r),me.push([r,t])};G(de.tam.clone().add(new W(Math.cos(et+2.5)*(de.rTrong+2),-1.2,Math.sin(et+2.5)*(de.rTrong+2))),120,30),G(nt.diem(.5,0,.5),90,24),G(_e.tam.clone().add(new W(0,-1.2,0)).addScaledVector(new W(Math.cos(et),0,Math.sin(et)),_e.rTrong+1.5),70,22),G(it[0].clone().add(new W(.6,2,0)),40,18),G(it[2].clone().add(new W(.6,2,0)),40,18),O(`Đang làm mặt suối, cánh hoa, đom đóm…`,.76),await j(),ce=o8(_&&innerWidth<520?`vua`:p),ce.geometry.dispose(),ce.geometry=new pf(1100,1100),ce.position.set(5,a5,-80),ce.material.uniforms.size.value=4.2,ce.material.uniforms.distortionScale.value=.72,M.add(ce);let st=ce.onBeforeRender,ct=new W,K=new rt,lt=-1,ut=-1,ft=!1;ce.onBeforeRender=function(...e){let t=ct.distanceToSquared(N.position),n=1-Math.abs(K.dot(N.quaternion));if(lt===ee&&dt!==1){if(t<1e-7&&n<1e-8&&ot-ut<(_?1/12:1/24))return;if(!ft&&t<.36&&n<1e-4&&ot-ut<.034){ft=!0;return}}ct.copy(N.position),K.copy(N.quaternion),ut=ot,ft=!1,lt=ee,F.reflect(()=>st.apply(this,e))};let pt=g7(M,_),q=s9(M,_,r),ht=c9(M,_,oe),gt=eS(M,_,o5,s5);se.push(e=>{let t=ge===`dem`;pt(e,t),q(e,t,P),gt(e,t),ht(e,t,mt)});let J=o7(h?4200:_?1200:2800,new W(8,0,-30),90,44,p);M.add(L(J)),M.add(s7(h?1100:_?350:750));let _t=c7(h?520:_?180:360,(e,t)=>{for(;;){let n=e()*Math.PI*2,r=Math.sqrt(e())*95,i=8+Math.cos(n)*r,a=-30+Math.sin(n)*r;if(l(i,a,-4))continue;let o=t%10<7?e.khoang(.4,3.5):e.khoang(6,22);return new W(i,Math.max(s5(i,a),a5)+o,a)}});M.add(L(_t)),O(`Đang thả tinh thể hồng ở độ cao 16 m…`,.84),await j(),pe=m7(oe.x,16,oe.z,c8),M.add(pe),se.push(e=>pe.userData.capNhat(e));let en=[];for(let t=0;t<34;t++){let t=e()*Math.PI*2,n=e.khoang(20,230),r=8+Math.cos(t)*n,i=-60+Math.sin(t)*n;Math.hypot(r-I[0],i-I[2])<35||en.push({x:r,y:s5(r,i)+e.khoang(1.5,5),z:i,co:e.khoang(40,80),do:e.khoang(.16,.28),det:.22})}for(let t=0;t<12;t++){let t=e.khoang(-200,40),n=0,r=1e9;for(let e=-40;e<=40;e+=2){let i=o5(e,t);i<r&&(r=i,n=e)}Math.hypot(n-I[0],t-I[2])<28||en.push({x:n,y:a5+e.khoang(.6,1.6),z:t,co:e.khoang(14,26),do:.16,det:.3})}for(let t=0;t<8;t++)en.push({x:e.khoang(-60,80),y:e.khoang(22,32),z:e.khoang(-150,-20),co:e.khoang(50,90),do:.1,det:.25});return fe=s8(he,en),M.add(L(fe)),se.push(e=>fe.userData.capNhat(e)),O(`Đang chuẩn bị hậu kỳ (tia nắng, quầng sáng)…`,.92),await j(),V=mx(s,M,N,1,1,{msaa:v?0:h?4:2,tiaNua:!0}),sb(M),tt(`hoangHon`),O(`Đang biên dịch shader…`,.97),await j(),await V.chuanBi(n),!0}().then(()=>{n.aborted||(y=!0,a.has(`thamquan`)&&T&&(a.has(`dem`)&&T.querySelector(`#vTime`).click(),G=u9(T,n)))}).catch(e=>{n.aborted||(console.warn(e),J())}),{nangKhoiDat:function(e){if(!y)return;let t=e.x+U.x,n=e.z+U.z;if(e.y=Math.max(e.y,s5(t,n)+1.35),e.y>6.2&&e.y<20.3){let r=t-21,i=n+16,a=Math.hypot(r,i);a<5.1&&(e.x=16+(a?r/a:1)*5.1,e.z=-3+(a?i/a:0)*5.1)}},get land(){return y?it:null},draw(t,n,a,l,u){if(!y)return!1;P=l;let d=!o&&!!T?.classList.contains(`clear`);E.hidden!==d&&(E.hidden=d,E.style.display=d?`none`:`flex`),(b!==u.w||x!==u.h||ft!==devicePixelRatio)&&ht(u.w,u.h),ge!==a&&(tt(a),S=!1),N.position.copy(t.position).add(U),N.quaternion.copy(t.quaternion),mt!==(i.parent===r)&&(F.invalidate(),ee++),mt=i.parent===r;for(let e of pe.children)e.isLight?e.intensity=mt?ae[ge].denCau:0:e.visible=mt;mt&&(pe.position.y=i.position.y),G&&!G(N,n)&&(G=void 0),N.updateMatrixWorld(),ot+=n,ib.uTime.value=ot,le.uThoiGian.value=ot,ce.material.uniforms.time.value=ot*.6,le.troiNgay.material.uniforms.time.value=ot;for(let e of se)e(ot);if(V.capNhatTia(ib.uSunDir.value,m||dt===2?0:ae[ge].tia),V.mau.uniforms.uThoiGian.value=ot,K?s.render(M,N):(F.update(n),V.composer.render(n)),!S)return S=!0,t5(C)<1&&(F.invalidate(),K=!0,s.render(M,N),t5(C)<1)?(J(),!1):(C.isConnected||e.before(C),w.textContent=`Rừng HD · `+c.gon,ct=performance.now(),st=q=0,!0);st++;let f=performance.now();if(f-ct>=1e3){let e=Math.round(st*1e3/(f-ct));if(w.textContent=e+` FPS · `+c.gon,o){let e=ce.material.uniforms.mirrorSampler.value.image;w.textContent+=`
`+(m?`Điện thoại`:h?`Cao`:`Vừa`)+` · `+C.width+`×`+C.height+` · nước `+e.width}g&&dt===0&&pt+1<ut.length&&(q=!document.hidden&&f-ct<2e3&&e<27?q+1:0)>=2&&(pt++,ht(b,x)),st=0,ct=f}return!0}}}})();