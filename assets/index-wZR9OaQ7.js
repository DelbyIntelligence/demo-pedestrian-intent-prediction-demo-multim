(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function I_(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Zf={exports:{}},Lo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function Ry(){if(v0)return Lo;v0=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:h,ref:l!==void 0?l:null,props:c}}return Lo.Fragment=t,Lo.jsx=i,Lo.jsxs=i,Lo}var x0;function Cy(){return x0||(x0=1,Zf.exports=Ry()),Zf.exports}var N=Cy(),Kf={exports:{}},ee={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y0;function wy(){if(y0)return ee;y0=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),y=Symbol.iterator;function S(z){return z===null||typeof z!="object"?null:(z=y&&z[y]||z["@@iterator"],typeof z=="function"?z:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,M={};function v(z,at,yt){this.props=z,this.context=at,this.refs=M,this.updater=yt||E}v.prototype.isReactComponent={},v.prototype.setState=function(z,at){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,at,"setState")},v.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function B(){}B.prototype=v.prototype;function L(z,at,yt){this.props=z,this.context=at,this.refs=M,this.updater=yt||E}var w=L.prototype=new B;w.constructor=L,b(w,v.prototype),w.isPureReactComponent=!0;var q=Array.isArray;function I(){}var O={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function D(z,at,yt){var Z=yt.ref;return{$$typeof:r,type:z,key:at,ref:Z!==void 0?Z:null,props:yt}}function C(z,at){return D(z.type,at,z.props)}function H(z){return typeof z=="object"&&z!==null&&z.$$typeof===r}function it(z){var at={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(yt){return at[yt]})}var rt=/\/+/g;function ht(z,at){return typeof z=="object"&&z!==null&&z.key!=null?it(""+z.key):at.toString(36)}function mt(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(I,I):(z.status="pending",z.then(function(at){z.status==="pending"&&(z.status="fulfilled",z.value=at)},function(at){z.status==="pending"&&(z.status="rejected",z.reason=at)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function P(z,at,yt,Z,ut){var Et=typeof z;(Et==="undefined"||Et==="boolean")&&(z=null);var xt=!1;if(z===null)xt=!0;else switch(Et){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(z.$$typeof){case r:case t:xt=!0;break;case g:return xt=z._init,P(xt(z._payload),at,yt,Z,ut)}}if(xt)return ut=ut(z),xt=Z===""?"."+ht(z,0):Z,q(ut)?(yt="",xt!=null&&(yt=xt.replace(rt,"$&/")+"/"),P(ut,at,yt,"",function(ne){return ne})):ut!=null&&(H(ut)&&(ut=C(ut,yt+(ut.key==null||z&&z.key===ut.key?"":(""+ut.key).replace(rt,"$&/")+"/")+xt)),at.push(ut)),1;xt=0;var Ht=Z===""?".":Z+":";if(q(z))for(var It=0;It<z.length;It++)Z=z[It],Et=Ht+ht(Z,It),xt+=P(Z,at,yt,Et,ut);else if(It=S(z),typeof It=="function")for(z=It.call(z),It=0;!(Z=z.next()).done;)Z=Z.value,Et=Ht+ht(Z,It++),xt+=P(Z,at,yt,Et,ut);else if(Et==="object"){if(typeof z.then=="function")return P(mt(z),at,yt,Z,ut);throw at=String(z),Error("Objects are not valid as a React child (found: "+(at==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":at)+"). If you meant to render a collection of children, use an array instead.")}return xt}function Q(z,at,yt){if(z==null)return z;var Z=[],ut=0;return P(z,Z,"","",function(Et){return at.call(yt,Et,ut++)}),Z}function K(z){if(z._status===-1){var at=z._result;at=at(),at.then(function(yt){(z._status===0||z._status===-1)&&(z._status=1,z._result=yt)},function(yt){(z._status===0||z._status===-1)&&(z._status=2,z._result=yt)}),z._status===-1&&(z._status=0,z._result=at)}if(z._status===1)return z._result.default;throw z._result}var St=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var at=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(at))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},bt={map:Q,forEach:function(z,at,yt){Q(z,function(){at.apply(this,arguments)},yt)},count:function(z){var at=0;return Q(z,function(){at++}),at},toArray:function(z){return Q(z,function(at){return at})||[]},only:function(z){if(!H(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return ee.Activity=_,ee.Children=bt,ee.Component=v,ee.Fragment=i,ee.Profiler=l,ee.PureComponent=L,ee.StrictMode=s,ee.Suspense=p,ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,ee.__COMPILER_RUNTIME={__proto__:null,c:function(z){return O.H.useMemoCache(z)}},ee.cache=function(z){return function(){return z.apply(null,arguments)}},ee.cacheSignal=function(){return null},ee.cloneElement=function(z,at,yt){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Z=b({},z.props),ut=z.key;if(at!=null)for(Et in at.key!==void 0&&(ut=""+at.key),at)!V.call(at,Et)||Et==="key"||Et==="__self"||Et==="__source"||Et==="ref"&&at.ref===void 0||(Z[Et]=at[Et]);var Et=arguments.length-2;if(Et===1)Z.children=yt;else if(1<Et){for(var xt=Array(Et),Ht=0;Ht<Et;Ht++)xt[Ht]=arguments[Ht+2];Z.children=xt}return D(z.type,ut,Z)},ee.createContext=function(z){return z={$$typeof:h,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},ee.createElement=function(z,at,yt){var Z,ut={},Et=null;if(at!=null)for(Z in at.key!==void 0&&(Et=""+at.key),at)V.call(at,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(ut[Z]=at[Z]);var xt=arguments.length-2;if(xt===1)ut.children=yt;else if(1<xt){for(var Ht=Array(xt),It=0;It<xt;It++)Ht[It]=arguments[It+2];ut.children=Ht}if(z&&z.defaultProps)for(Z in xt=z.defaultProps,xt)ut[Z]===void 0&&(ut[Z]=xt[Z]);return D(z,Et,ut)},ee.createRef=function(){return{current:null}},ee.forwardRef=function(z){return{$$typeof:d,render:z}},ee.isValidElement=H,ee.lazy=function(z){return{$$typeof:g,_payload:{_status:-1,_result:z},_init:K}},ee.memo=function(z,at){return{$$typeof:m,type:z,compare:at===void 0?null:at}},ee.startTransition=function(z){var at=O.T,yt={};O.T=yt;try{var Z=z(),ut=O.S;ut!==null&&ut(yt,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(I,St)}catch(Et){St(Et)}finally{at!==null&&yt.types!==null&&(at.types=yt.types),O.T=at}},ee.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},ee.use=function(z){return O.H.use(z)},ee.useActionState=function(z,at,yt){return O.H.useActionState(z,at,yt)},ee.useCallback=function(z,at){return O.H.useCallback(z,at)},ee.useContext=function(z){return O.H.useContext(z)},ee.useDebugValue=function(){},ee.useDeferredValue=function(z,at){return O.H.useDeferredValue(z,at)},ee.useEffect=function(z,at){return O.H.useEffect(z,at)},ee.useEffectEvent=function(z){return O.H.useEffectEvent(z)},ee.useId=function(){return O.H.useId()},ee.useImperativeHandle=function(z,at,yt){return O.H.useImperativeHandle(z,at,yt)},ee.useInsertionEffect=function(z,at){return O.H.useInsertionEffect(z,at)},ee.useLayoutEffect=function(z,at){return O.H.useLayoutEffect(z,at)},ee.useMemo=function(z,at){return O.H.useMemo(z,at)},ee.useOptimistic=function(z,at){return O.H.useOptimistic(z,at)},ee.useReducer=function(z,at,yt){return O.H.useReducer(z,at,yt)},ee.useRef=function(z){return O.H.useRef(z)},ee.useState=function(z){return O.H.useState(z)},ee.useSyncExternalStore=function(z,at,yt){return O.H.useSyncExternalStore(z,at,yt)},ee.useTransition=function(){return O.H.useTransition()},ee.version="19.2.5",ee}var S0;function Md(){return S0||(S0=1,Kf.exports=wy()),Kf.exports}var Ae=Md();const Dy=I_(Ae);var Qf={exports:{}},No={},Jf={exports:{}},$f={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M0;function Uy(){return M0||(M0=1,(function(r){function t(P,Q){var K=P.length;P.push(Q);t:for(;0<K;){var St=K-1>>>1,bt=P[St];if(0<l(bt,Q))P[St]=Q,P[K]=bt,K=St;else break t}}function i(P){return P.length===0?null:P[0]}function s(P){if(P.length===0)return null;var Q=P[0],K=P.pop();if(K!==Q){P[0]=K;t:for(var St=0,bt=P.length,z=bt>>>1;St<z;){var at=2*(St+1)-1,yt=P[at],Z=at+1,ut=P[Z];if(0>l(yt,K))Z<bt&&0>l(ut,yt)?(P[St]=ut,P[Z]=K,St=Z):(P[St]=yt,P[at]=K,St=at);else if(Z<bt&&0>l(ut,K))P[St]=ut,P[Z]=K,St=Z;else break t}}return Q}function l(P,Q){var K=P.sortIndex-Q.sortIndex;return K!==0?K:P.id-Q.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();r.unstable_now=function(){return h.now()-d}}var p=[],m=[],g=1,_=null,y=3,S=!1,E=!1,b=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function w(P){for(var Q=i(m);Q!==null;){if(Q.callback===null)s(m);else if(Q.startTime<=P)s(m),Q.sortIndex=Q.expirationTime,t(p,Q);else break;Q=i(m)}}function q(P){if(b=!1,w(P),!E)if(i(p)!==null)E=!0,I||(I=!0,it());else{var Q=i(m);Q!==null&&mt(q,Q.startTime-P)}}var I=!1,O=-1,V=5,D=-1;function C(){return M?!0:!(r.unstable_now()-D<V)}function H(){if(M=!1,I){var P=r.unstable_now();D=P;var Q=!0;try{t:{E=!1,b&&(b=!1,B(O),O=-1),S=!0;var K=y;try{e:{for(w(P),_=i(p);_!==null&&!(_.expirationTime>P&&C());){var St=_.callback;if(typeof St=="function"){_.callback=null,y=_.priorityLevel;var bt=St(_.expirationTime<=P);if(P=r.unstable_now(),typeof bt=="function"){_.callback=bt,w(P),Q=!0;break e}_===i(p)&&s(p),w(P)}else s(p);_=i(p)}if(_!==null)Q=!0;else{var z=i(m);z!==null&&mt(q,z.startTime-P),Q=!1}}break t}finally{_=null,y=K,S=!1}Q=void 0}}finally{Q?it():I=!1}}}var it;if(typeof L=="function")it=function(){L(H)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,ht=rt.port2;rt.port1.onmessage=H,it=function(){ht.postMessage(null)}}else it=function(){v(H,0)};function mt(P,Q){O=v(function(){P(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(P){P.callback=null},r.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<P?Math.floor(1e3/P):5},r.unstable_getCurrentPriorityLevel=function(){return y},r.unstable_next=function(P){switch(y){case 1:case 2:case 3:var Q=3;break;default:Q=y}var K=y;y=Q;try{return P()}finally{y=K}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(P,Q){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var K=y;y=P;try{return Q()}finally{y=K}},r.unstable_scheduleCallback=function(P,Q,K){var St=r.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?St+K:St):K=St,P){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=K+bt,P={id:g++,callback:Q,priorityLevel:P,startTime:K,expirationTime:bt,sortIndex:-1},K>St?(P.sortIndex=K,t(m,P),i(p)===null&&P===i(m)&&(b?(B(O),O=-1):b=!0,mt(q,K-St))):(P.sortIndex=bt,t(p,P),E||S||(E=!0,I||(I=!0,it()))),P},r.unstable_shouldYield=C,r.unstable_wrapCallback=function(P){var Q=y;return function(){var K=y;y=Q;try{return P.apply(this,arguments)}finally{y=K}}}})($f)),$f}var E0;function Ly(){return E0||(E0=1,Jf.exports=Uy()),Jf.exports}var th={exports:{}},wn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b0;function Ny(){if(b0)return wn;b0=1;var r=Md();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:p,containerInfo:m,implementation:g}}var h=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,g)},wn.flushSync=function(p){var m=h.T,g=s.p;try{if(h.T=null,s.p=2,p)return p()}finally{h.T=m,s.p=g,s.d.f()}},wn.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(p,m))},wn.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},wn.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,_=d(g,m.crossOrigin),y=typeof m.integrity=="string"?m.integrity:void 0,S=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?s.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:_,integrity:y,fetchPriority:S}):g==="script"&&s.d.X(p,{crossOrigin:_,integrity:y,fetchPriority:S,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},wn.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=d(m.as,m.crossOrigin);s.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&s.d.M(p)},wn.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,_=d(g,m.crossOrigin);s.d.L(p,g,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},wn.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=d(m.as,m.crossOrigin);s.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else s.d.m(p)},wn.requestFormReset=function(p){s.d.r(p)},wn.unstable_batchedUpdates=function(p,m){return p(m)},wn.useFormState=function(p,m,g){return h.H.useFormState(p,m,g)},wn.useFormStatus=function(){return h.H.useHostTransitionStatus()},wn.version="19.2.5",wn}var T0;function Oy(){if(T0)return th.exports;T0=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),th.exports=Ny(),th.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A0;function zy(){if(A0)return No;A0=1;var r=Ly(),t=Md(),i=Oy();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===o)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=f;else{for(var x=!1,T=u.child;T;){if(T===a){x=!0,a=u,o=f;break}if(T===o){x=!0,o=u,a=f;break}T=T.sibling}if(!x){for(T=f.child;T;){if(T===a){x=!0,a=f,o=u;break}if(T===o){x=!0,o=f,a=u;break}T=T.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var _=Object.assign,y=Symbol.for("react.element"),S=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),b=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),B=Symbol.for("react.consumer"),L=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function it(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var rt=Symbol.for("react.client.reference");function ht(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===rt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case b:return"Fragment";case v:return"Profiler";case M:return"StrictMode";case q:return"Suspense";case I:return"SuspenseList";case D:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case L:return e.displayName||"Context";case B:return(e._context.displayName||"Context")+".Consumer";case w:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case O:return n=e.displayName||null,n!==null?n:ht(e.type)||"Memo";case V:n=e._payload,e=e._init;try{return ht(e(n))}catch{}}return null}var mt=Array.isArray,P=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K={pending:!1,data:null,method:null,action:null},St=[],bt=-1;function z(e){return{current:e}}function at(e){0>bt||(e.current=St[bt],St[bt]=null,bt--)}function yt(e,n){bt++,St[bt]=e.current,e.current=n}var Z=z(null),ut=z(null),Et=z(null),xt=z(null);function Ht(e,n){switch(yt(Et,n),yt(ut,e),yt(Z,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Gg(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Gg(n),e=Vg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}at(Z),yt(Z,e)}function It(){at(Z),at(ut),at(Et)}function ne(e){e.memoizedState!==null&&yt(xt,e);var n=Z.current,a=Vg(n,e.type);n!==a&&(yt(ut,e),yt(Z,a))}function Oe(e){ut.current===e&&(at(Z),at(ut)),xt.current===e&&(at(xt),Co._currentValue=K)}var ue,Xe;function j(e){if(ue===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ue=n&&n[1]||"",Xe=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ue+e+Xe}var An=!1;function ce(e,n){if(!e||An)return"";An=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(lt){var et=lt}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(lt){et=lt}e.call(_t.prototype)}}else{try{throw Error()}catch(lt){et=lt}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(lt){if(lt&&et&&typeof lt.stack=="string")return[lt.stack,et.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),x=f[0],T=f[1];if(x&&T){var F=x.split(`
`),tt=T.split(`
`);for(u=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(o===F.length||u===tt.length)for(o=F.length-1,u=tt.length-1;1<=o&&0<=u&&F[o]!==tt[u];)u--;for(;1<=o&&0<=u;o--,u--)if(F[o]!==tt[u]){if(o!==1||u!==1)do if(o--,u--,0>u||F[o]!==tt[u]){var ft=`
`+F[o].replace(" at new "," at ");return e.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",e.displayName)),ft}while(1<=o&&0<=u);break}}}finally{An=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?j(a):""}function pe(e,n){switch(e.tag){case 26:case 27:case 5:return j(e.type);case 16:return j("Lazy");case 13:return e.child!==n&&n!==null?j("Suspense Fallback"):j("Suspense");case 19:return j("SuspenseList");case 0:case 15:return ce(e.type,!1);case 11:return ce(e.type.render,!1);case 1:return ce(e.type,!0);case 31:return j("Activity");default:return""}}function Zt(e){try{var n="",a=null;do n+=pe(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var De=Object.prototype.hasOwnProperty,qt=r.unstable_scheduleCallback,U=r.unstable_cancelCallback,A=r.unstable_shouldYield,nt=r.unstable_requestPaint,dt=r.unstable_now,Mt=r.unstable_getCurrentPriorityLevel,gt=r.unstable_ImmediatePriority,Xt=r.unstable_UserBlockingPriority,Ut=r.unstable_NormalPriority,zt=r.unstable_LowPriority,me=r.unstable_IdlePriority,At=r.log,Pt=r.unstable_setDisableYieldValue,Yt=null,Wt=null;function Ot(e){if(typeof At=="function"&&Pt(e),Wt&&typeof Wt.setStrictMode=="function")try{Wt.setStrictMode(Yt,e)}catch{}}var Jt=Math.clz32?Math.clz32:k,ae=Math.log,ze=Math.LN2;function k(e){return e>>>=0,e===0?32:31-(ae(e)/ze|0)|0}var Rt=256,ct=262144,vt=4194304;function Ct(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Lt(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,f=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var T=o&134217727;return T!==0?(o=T&~f,o!==0?u=Ct(o):(x&=T,x!==0?u=Ct(x):a||(a=T&~e,a!==0&&(u=Ct(a))))):(T=o&~f,T!==0?u=Ct(T):x!==0?u=Ct(x):a||(a=o&~e,a!==0&&(u=Ct(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function $t(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function We(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ln(){var e=vt;return vt<<=1,(vt&62914560)===0&&(vt=4194304),e}function Se(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function vn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function mi(e,n,a,o,u,f){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var T=e.entanglements,F=e.expirationTimes,tt=e.hiddenUpdates;for(a=x&~a;0<a;){var ft=31-Jt(a),_t=1<<ft;T[ft]=0,F[ft]=-1;var et=tt[ft];if(et!==null)for(tt[ft]=null,ft=0;ft<et.length;ft++){var lt=et[ft];lt!==null&&(lt.lane&=-536870913)}a&=~_t}o!==0&&Hr(e,o,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(x&~n))}function Hr(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-Jt(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function Gr(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-Jt(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function Ri(e,n){var a=n&-n;return a=(a&42)!==0?1:Ka(a),(a&(e.suspendedLanes|n))!==0?0:a}function Ka(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ds(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Vr(){var e=Q.p;return e!==0?e:(e=window.event,e===void 0?32:f0(e.type))}function Qa(e,n){var a=Q.p;try{return Q.p=e,n()}finally{Q.p=a}}var gi=Math.random().toString(36).slice(2),Ye="__reactFiber$"+gi,xn="__reactProps$"+gi,Pi="__reactContainer$"+gi,kr="__reactEvents$"+gi,Vc="__reactListeners$"+gi,kc="__reactHandles$"+gi,R="__reactResources$"+gi,X="__reactMarker$"+gi;function ot(e){delete e[Ye],delete e[xn],delete e[kr],delete e[Vc],delete e[kc]}function st(e){var n=e[Ye];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Pi]||a[Ye]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Zg(e);e!==null;){if(a=e[Ye])return a;e=Zg(e)}return n}e=a,a=e.parentNode}return null}function W(e){if(e=e[Ye]||e[Pi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Tt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function wt(e){var n=e[R];return n||(n=e[R]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(e){e[X]=!0}var Gt=new Set,te={};function Qt(e,n){Bt(e,n),Bt(e+"Capture",n)}function Bt(e,n){for(te[e]=n,e=0;e<n.length;e++)Gt.add(n[e])}var ye=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ue={},Pe={};function Rn(e){return De.call(Pe,e)?!0:De.call(Ue,e)?!1:ye.test(e)?Pe[e]=!0:(Ue[e]=!0,!1)}function ve(e,n,a){if(Rn(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Vt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function cn(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+o)}}function ie(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function On(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function da(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function yn(e){if(!e._valueTracker){var n=On(e)?"checked":"value";e._valueTracker=da(e,n,""+e[n])}}function pa(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=On(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}function Ce(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ni=/[\n"\\]/g;function pn(e){return e.replace(ni,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Cn(e,n,a,o,u,f,x,T){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ie(n)):e.value!==""+ie(n)&&(e.value=""+ie(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?ii(e,x,ie(n)):a!=null?ii(e,x,ie(a)):o!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?e.name=""+ie(T):e.removeAttribute("name")}function _i(e,n,a,o,u,f,x,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){yn(e);return}a=a!=null?""+ie(a):"",n=n!=null?""+ie(n):a,T||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=T?e.checked:!!o,e.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),yn(e)}function ii(e,n,a){n==="number"&&Ce(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Bi(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+ie(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Pd(e,n,a){if(n!=null&&(n=""+ie(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ie(a):""}function Bd(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(mt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ie(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),yn(e)}function Us(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Mv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fd(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||Mv.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Id(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&Fd(e,u,o)}else for(var f in n)n.hasOwnProperty(f)&&Fd(e,f,n[f])}function Xc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ev=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),bv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yo(e){return bv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Fi(){}var Wc=null;function jc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ls=null,Ns=null;function Hd(e){var n=W(e);if(n&&(e=n.stateNode)){var a=e[xn]||null;t:switch(e=n.stateNode,n.type){case"input":if(Cn(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[xn]||null;if(!u)throw Error(s(90));Cn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&pa(o)}break t;case"textarea":Pd(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Bi(e,!!a.multiple,n,!1)}}}var qc=!1;function Gd(e,n,a){if(qc)return e(n,a);qc=!0;try{var o=e(n);return o}finally{if(qc=!1,(Ls!==null||Ns!==null)&&(zl(),Ls&&(n=Ls,e=Ns,Ns=Ls=null,Hd(n),e)))for(n=0;n<e.length;n++)Hd(e[n])}}function Xr(e,n){var a=e.stateNode;if(a===null)return null;var o=a[xn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ii=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yc=!1;if(Ii)try{var Wr={};Object.defineProperty(Wr,"passive",{get:function(){Yc=!0}}),window.addEventListener("test",Wr,Wr),window.removeEventListener("test",Wr,Wr)}catch{Yc=!1}var ma=null,Zc=null,Zo=null;function Vd(){if(Zo)return Zo;var e,n=Zc,a=n.length,o,u="value"in ma?ma.value:ma.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var x=a-e;for(o=1;o<=x&&n[a-o]===u[f-o];o++);return Zo=u.slice(e,1<o?1-o:void 0)}function Ko(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Qo(){return!0}function kd(){return!1}function zn(e){function n(a,o,u,f,x){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var T in e)e.hasOwnProperty(T)&&(a=e[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Qo:kd,this.isPropagationStopped=kd,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Qo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Qo)},persist:function(){},isPersistent:Qo}),n}var Ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jo=zn(Ja),jr=_({},Ja,{view:0,detail:0}),Tv=zn(jr),Kc,Qc,qr,$o=_({},jr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$c,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qr&&(qr&&e.type==="mousemove"?(Kc=e.screenX-qr.screenX,Qc=e.screenY-qr.screenY):Qc=Kc=0,qr=e),Kc)},movementY:function(e){return"movementY"in e?e.movementY:Qc}}),Xd=zn($o),Av=_({},$o,{dataTransfer:0}),Rv=zn(Av),Cv=_({},jr,{relatedTarget:0}),Jc=zn(Cv),wv=_({},Ja,{animationName:0,elapsedTime:0,pseudoElement:0}),Dv=zn(wv),Uv=_({},Ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Lv=zn(Uv),Nv=_({},Ja,{data:0}),Wd=zn(Nv),Ov={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Pv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bv(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Pv[e])?!!n[e]:!1}function $c(){return Bv}var Fv=_({},jr,{key:function(e){if(e.key){var n=Ov[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ko(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?zv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$c,charCode:function(e){return e.type==="keypress"?Ko(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ko(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Iv=zn(Fv),Hv=_({},$o,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jd=zn(Hv),Gv=_({},jr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$c}),Vv=zn(Gv),kv=_({},Ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xv=zn(kv),Wv=_({},$o,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jv=zn(Wv),qv=_({},Ja,{newState:0,oldState:0}),Yv=zn(qv),Zv=[9,13,27,32],tu=Ii&&"CompositionEvent"in window,Yr=null;Ii&&"documentMode"in document&&(Yr=document.documentMode);var Kv=Ii&&"TextEvent"in window&&!Yr,qd=Ii&&(!tu||Yr&&8<Yr&&11>=Yr),Yd=" ",Zd=!1;function Kd(e,n){switch(e){case"keyup":return Zv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Os=!1;function Qv(e,n){switch(e){case"compositionend":return Qd(n);case"keypress":return n.which!==32?null:(Zd=!0,Yd);case"textInput":return e=n.data,e===Yd&&Zd?null:e;default:return null}}function Jv(e,n){if(Os)return e==="compositionend"||!tu&&Kd(e,n)?(e=Vd(),Zo=Zc=ma=null,Os=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return qd&&n.locale!=="ko"?null:n.data;default:return null}}var $v={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!$v[e.type]:n==="textarea"}function $d(e,n,a,o){Ls?Ns?Ns.push(o):Ns=[o]:Ls=o,n=Vl(n,"onChange"),0<n.length&&(a=new Jo("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var Zr=null,Kr=null;function tx(e){zg(e,0)}function tl(e){var n=Tt(e);if(pa(n))return e}function tp(e,n){if(e==="change")return n}var ep=!1;if(Ii){var eu;if(Ii){var nu="oninput"in document;if(!nu){var np=document.createElement("div");np.setAttribute("oninput","return;"),nu=typeof np.oninput=="function"}eu=nu}else eu=!1;ep=eu&&(!document.documentMode||9<document.documentMode)}function ip(){Zr&&(Zr.detachEvent("onpropertychange",ap),Kr=Zr=null)}function ap(e){if(e.propertyName==="value"&&tl(Kr)){var n=[];$d(n,Kr,e,jc(e)),Gd(tx,n)}}function ex(e,n,a){e==="focusin"?(ip(),Zr=n,Kr=a,Zr.attachEvent("onpropertychange",ap)):e==="focusout"&&ip()}function nx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return tl(Kr)}function ix(e,n){if(e==="click")return tl(n)}function ax(e,n){if(e==="input"||e==="change")return tl(n)}function sx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var jn=typeof Object.is=="function"?Object.is:sx;function Qr(e,n){if(jn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!De.call(n,u)||!jn(e[u],n[u]))return!1}return!0}function sp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function rp(e,n){var a=sp(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=sp(a)}}function op(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?op(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function lp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Ce(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Ce(e.document)}return n}function iu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var rx=Ii&&"documentMode"in document&&11>=document.documentMode,zs=null,au=null,Jr=null,su=!1;function cp(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;su||zs==null||zs!==Ce(o)||(o=zs,"selectionStart"in o&&iu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Jr&&Qr(Jr,o)||(Jr=o,o=Vl(au,"onSelect"),0<o.length&&(n=new Jo("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=zs)))}function $a(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Ps={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionrun:$a("Transition","TransitionRun"),transitionstart:$a("Transition","TransitionStart"),transitioncancel:$a("Transition","TransitionCancel"),transitionend:$a("Transition","TransitionEnd")},ru={},up={};Ii&&(up=document.createElement("div").style,"AnimationEvent"in window||(delete Ps.animationend.animation,delete Ps.animationiteration.animation,delete Ps.animationstart.animation),"TransitionEvent"in window||delete Ps.transitionend.transition);function ts(e){if(ru[e])return ru[e];if(!Ps[e])return e;var n=Ps[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in up)return ru[e]=n[a];return e}var fp=ts("animationend"),hp=ts("animationiteration"),dp=ts("animationstart"),ox=ts("transitionrun"),lx=ts("transitionstart"),cx=ts("transitioncancel"),pp=ts("transitionend"),mp=new Map,ou="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ou.push("scrollEnd");function vi(e,n){mp.set(e,n),Qt(n,[e])}var el=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ai=[],Bs=0,lu=0;function nl(){for(var e=Bs,n=lu=Bs=0;n<e;){var a=ai[n];ai[n++]=null;var o=ai[n];ai[n++]=null;var u=ai[n];ai[n++]=null;var f=ai[n];if(ai[n++]=null,o!==null&&u!==null){var x=o.pending;x===null?u.next=u:(u.next=x.next,x.next=u),o.pending=u}f!==0&&gp(a,u,f)}}function il(e,n,a,o){ai[Bs++]=e,ai[Bs++]=n,ai[Bs++]=a,ai[Bs++]=o,lu|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function cu(e,n,a,o){return il(e,n,a,o),al(e)}function es(e,n){return il(e,null,null,n),al(e)}function gp(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Jt(a),e=f.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function al(e){if(50<So)throw So=0,xf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Fs={};function ux(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(e,n,a,o){return new ux(e,n,a,o)}function uu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,n){var a=e.alternate;return a===null?(a=qn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function _p(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function sl(e,n,a,o,u,f){var x=0;if(o=e,typeof e=="function")uu(e)&&(x=1);else if(typeof e=="string")x=my(e,a,Z.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case D:return e=qn(31,a,n,u),e.elementType=D,e.lanes=f,e;case b:return ns(a.children,u,f,n);case M:x=8,u|=24;break;case v:return e=qn(12,a,n,u|2),e.elementType=v,e.lanes=f,e;case q:return e=qn(13,a,n,u),e.elementType=q,e.lanes=f,e;case I:return e=qn(19,a,n,u),e.elementType=I,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case L:x=10;break t;case B:x=9;break t;case w:x=11;break t;case O:x=14;break t;case V:x=16,o=null;break t}x=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=qn(x,a,n,u),n.elementType=e,n.type=o,n.lanes=f,n}function ns(e,n,a,o){return e=qn(7,e,o,n),e.lanes=a,e}function fu(e,n,a){return e=qn(6,e,null,n),e.lanes=a,e}function vp(e){var n=qn(18,null,null,0);return n.stateNode=e,n}function hu(e,n,a){return n=qn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var xp=new WeakMap;function si(e,n){if(typeof e=="object"&&e!==null){var a=xp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Zt(n)},xp.set(e,n),n)}return{value:e,source:n,stack:Zt(n)}}var Is=[],Hs=0,rl=null,$r=0,ri=[],oi=0,ga=null,Ci=1,wi="";function Gi(e,n){Is[Hs++]=$r,Is[Hs++]=rl,rl=e,$r=n}function yp(e,n,a){ri[oi++]=Ci,ri[oi++]=wi,ri[oi++]=ga,ga=e;var o=Ci;e=wi;var u=32-Jt(o)-1;o&=~(1<<u),a+=1;var f=32-Jt(n)+u;if(30<f){var x=u-u%5;f=(o&(1<<x)-1).toString(32),o>>=x,u-=x,Ci=1<<32-Jt(n)+u|a<<u|o,wi=f+e}else Ci=1<<f|a<<u|o,wi=e}function du(e){e.return!==null&&(Gi(e,1),yp(e,1,0))}function pu(e){for(;e===rl;)rl=Is[--Hs],Is[Hs]=null,$r=Is[--Hs],Is[Hs]=null;for(;e===ga;)ga=ri[--oi],ri[oi]=null,wi=ri[--oi],ri[oi]=null,Ci=ri[--oi],ri[oi]=null}function Sp(e,n){ri[oi++]=Ci,ri[oi++]=wi,ri[oi++]=ga,Ci=n.id,wi=n.overflow,ga=e}var Sn=null,Ve=null,xe=!1,_a=null,li=!1,mu=Error(s(519));function va(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw to(si(n,e)),mu}function Mp(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[Ye]=e,n[xn]=o,a){case"dialog":he("cancel",n),he("close",n);break;case"iframe":case"object":case"embed":he("load",n);break;case"video":case"audio":for(a=0;a<Eo.length;a++)he(Eo[a],n);break;case"source":he("error",n);break;case"img":case"image":case"link":he("error",n),he("load",n);break;case"details":he("toggle",n);break;case"input":he("invalid",n),_i(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":he("invalid",n);break;case"textarea":he("invalid",n),Bd(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Ig(n.textContent,a)?(o.popover!=null&&(he("beforetoggle",n),he("toggle",n)),o.onScroll!=null&&he("scroll",n),o.onScrollEnd!=null&&he("scrollend",n),o.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||va(e,!0)}function Ep(e){for(Sn=e.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:li=!1;return;case 27:case 3:li=!0;return;default:Sn=Sn.return}}function Gs(e){if(e!==Sn)return!1;if(!xe)return Ep(e),xe=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Of(e.type,e.memoizedProps)),a=!a),a&&Ve&&va(e),Ep(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ve=Yg(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ve=Yg(e)}else n===27?(n=Ve,La(e.type)?(e=If,If=null,Ve=e):Ve=n):Ve=Sn?ui(e.stateNode.nextSibling):null;return!0}function is(){Ve=Sn=null,xe=!1}function gu(){var e=_a;return e!==null&&(In===null?In=e:In.push.apply(In,e),_a=null),e}function to(e){_a===null?_a=[e]:_a.push(e)}var _u=z(null),as=null,Vi=null;function xa(e,n,a){yt(_u,n._currentValue),n._currentValue=a}function ki(e){e._currentValue=_u.current,at(_u)}function vu(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function xu(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=u;for(var F=0;F<n.length;F++)if(T.context===n[F]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),vu(f.return,a,e),o||(x=null);break t}f=T.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),vu(x,a,e),x=null}else x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===e){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Vs(e,n,a,o){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var T=u.type;jn(u.pendingProps.value,x.value)||(e!==null?e.push(T):e=[T])}}else if(u===xt.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Co):e=[Co])}u=u.return}e!==null&&xu(n,e,a,o),n.flags|=262144}function ol(e){for(e=e.firstContext;e!==null;){if(!jn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ss(e){as=e,Vi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Mn(e){return bp(as,e)}function ll(e,n){return as===null&&ss(e),bp(e,n)}function bp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Vi===null){if(e===null)throw Error(s(308));Vi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Vi=Vi.next=n;return a}var fx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},hx=r.unstable_scheduleCallback,dx=r.unstable_NormalPriority,tn={$$typeof:L,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yu(){return{controller:new fx,data:new Map,refCount:0}}function eo(e){e.refCount--,e.refCount===0&&hx(dx,function(){e.controller.abort()})}var no=null,Su=0,ks=0,Xs=null;function px(e,n){if(no===null){var a=no=[];Su=0,ks=Tf(),Xs={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Su++,n.then(Tp,Tp),n}function Tp(){if(--Su===0&&no!==null){Xs!==null&&(Xs.status="fulfilled");var e=no;no=null,ks=0,Xs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function mx(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Ap=P.S;P.S=function(e,n){cg=dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&px(e,n),Ap!==null&&Ap(e,n)};var rs=z(null);function Mu(){var e=rs.current;return e!==null?e:Ge.pooledCache}function cl(e,n){n===null?yt(rs,rs.current):yt(rs,n.pool)}function Rp(){var e=Mu();return e===null?null:{parent:tn._currentValue,pool:e}}var Ws=Error(s(460)),Eu=Error(s(474)),ul=Error(s(542)),fl={then:function(){}};function Cp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function wp(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Up(e),e;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(e=Ge,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Up(e),e}throw ls=n,Ws}}function os(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ls=a,Ws):a}}var ls=null;function Dp(){if(ls===null)throw Error(s(459));var e=ls;return ls=null,e}function Up(e){if(e===Ws||e===ul)throw Error(s(483))}var js=null,io=0;function hl(e){var n=io;return io+=1,js===null&&(js=[]),wp(js,e,n)}function ao(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function dl(e,n){throw n.$$typeof===y?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Lp(e){function n(Y,G){if(e){var $=Y.deletions;$===null?(Y.deletions=[G],Y.flags|=16):$.push(G)}}function a(Y,G){if(!e)return null;for(;G!==null;)n(Y,G),G=G.sibling;return null}function o(Y){for(var G=new Map;Y!==null;)Y.key!==null?G.set(Y.key,Y):G.set(Y.index,Y),Y=Y.sibling;return G}function u(Y,G){return Y=Hi(Y,G),Y.index=0,Y.sibling=null,Y}function f(Y,G,$){return Y.index=$,e?($=Y.alternate,$!==null?($=$.index,$<G?(Y.flags|=67108866,G):$):(Y.flags|=67108866,G)):(Y.flags|=1048576,G)}function x(Y){return e&&Y.alternate===null&&(Y.flags|=67108866),Y}function T(Y,G,$,pt){return G===null||G.tag!==6?(G=fu($,Y.mode,pt),G.return=Y,G):(G=u(G,$),G.return=Y,G)}function F(Y,G,$,pt){var jt=$.type;return jt===b?ft(Y,G,$.props.children,pt,$.key):G!==null&&(G.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===V&&os(jt)===G.type)?(G=u(G,$.props),ao(G,$),G.return=Y,G):(G=sl($.type,$.key,$.props,null,Y.mode,pt),ao(G,$),G.return=Y,G)}function tt(Y,G,$,pt){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=hu($,Y.mode,pt),G.return=Y,G):(G=u(G,$.children||[]),G.return=Y,G)}function ft(Y,G,$,pt,jt){return G===null||G.tag!==7?(G=ns($,Y.mode,pt,jt),G.return=Y,G):(G=u(G,$),G.return=Y,G)}function _t(Y,G,$){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=fu(""+G,Y.mode,$),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case S:return $=sl(G.type,G.key,G.props,null,Y.mode,$),ao($,G),$.return=Y,$;case E:return G=hu(G,Y.mode,$),G.return=Y,G;case V:return G=os(G),_t(Y,G,$)}if(mt(G)||it(G))return G=ns(G,Y.mode,$,null),G.return=Y,G;if(typeof G.then=="function")return _t(Y,hl(G),$);if(G.$$typeof===L)return _t(Y,ll(Y,G),$);dl(Y,G)}return null}function et(Y,G,$,pt){var jt=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return jt!==null?null:T(Y,G,""+$,pt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case S:return $.key===jt?F(Y,G,$,pt):null;case E:return $.key===jt?tt(Y,G,$,pt):null;case V:return $=os($),et(Y,G,$,pt)}if(mt($)||it($))return jt!==null?null:ft(Y,G,$,pt,null);if(typeof $.then=="function")return et(Y,G,hl($),pt);if($.$$typeof===L)return et(Y,G,ll(Y,$),pt);dl(Y,$)}return null}function lt(Y,G,$,pt,jt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Y=Y.get($)||null,T(G,Y,""+pt,jt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case S:return Y=Y.get(pt.key===null?$:pt.key)||null,F(G,Y,pt,jt);case E:return Y=Y.get(pt.key===null?$:pt.key)||null,tt(G,Y,pt,jt);case V:return pt=os(pt),lt(Y,G,$,pt,jt)}if(mt(pt)||it(pt))return Y=Y.get($)||null,ft(G,Y,pt,jt,null);if(typeof pt.then=="function")return lt(Y,G,$,hl(pt),jt);if(pt.$$typeof===L)return lt(Y,G,$,ll(G,pt),jt);dl(G,pt)}return null}function Ft(Y,G,$,pt){for(var jt=null,be=null,kt=G,re=G=0,_e=null;kt!==null&&re<$.length;re++){kt.index>re?(_e=kt,kt=null):_e=kt.sibling;var Te=et(Y,kt,$[re],pt);if(Te===null){kt===null&&(kt=_e);break}e&&kt&&Te.alternate===null&&n(Y,kt),G=f(Te,G,re),be===null?jt=Te:be.sibling=Te,be=Te,kt=_e}if(re===$.length)return a(Y,kt),xe&&Gi(Y,re),jt;if(kt===null){for(;re<$.length;re++)kt=_t(Y,$[re],pt),kt!==null&&(G=f(kt,G,re),be===null?jt=kt:be.sibling=kt,be=kt);return xe&&Gi(Y,re),jt}for(kt=o(kt);re<$.length;re++)_e=lt(kt,Y,re,$[re],pt),_e!==null&&(e&&_e.alternate!==null&&kt.delete(_e.key===null?re:_e.key),G=f(_e,G,re),be===null?jt=_e:be.sibling=_e,be=_e);return e&&kt.forEach(function(Ba){return n(Y,Ba)}),xe&&Gi(Y,re),jt}function Kt(Y,G,$,pt){if($==null)throw Error(s(151));for(var jt=null,be=null,kt=G,re=G=0,_e=null,Te=$.next();kt!==null&&!Te.done;re++,Te=$.next()){kt.index>re?(_e=kt,kt=null):_e=kt.sibling;var Ba=et(Y,kt,Te.value,pt);if(Ba===null){kt===null&&(kt=_e);break}e&&kt&&Ba.alternate===null&&n(Y,kt),G=f(Ba,G,re),be===null?jt=Ba:be.sibling=Ba,be=Ba,kt=_e}if(Te.done)return a(Y,kt),xe&&Gi(Y,re),jt;if(kt===null){for(;!Te.done;re++,Te=$.next())Te=_t(Y,Te.value,pt),Te!==null&&(G=f(Te,G,re),be===null?jt=Te:be.sibling=Te,be=Te);return xe&&Gi(Y,re),jt}for(kt=o(kt);!Te.done;re++,Te=$.next())Te=lt(kt,Y,re,Te.value,pt),Te!==null&&(e&&Te.alternate!==null&&kt.delete(Te.key===null?re:Te.key),G=f(Te,G,re),be===null?jt=Te:be.sibling=Te,be=Te);return e&&kt.forEach(function(Ay){return n(Y,Ay)}),xe&&Gi(Y,re),jt}function Ie(Y,G,$,pt){if(typeof $=="object"&&$!==null&&$.type===b&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case S:t:{for(var jt=$.key;G!==null;){if(G.key===jt){if(jt=$.type,jt===b){if(G.tag===7){a(Y,G.sibling),pt=u(G,$.props.children),pt.return=Y,Y=pt;break t}}else if(G.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===V&&os(jt)===G.type){a(Y,G.sibling),pt=u(G,$.props),ao(pt,$),pt.return=Y,Y=pt;break t}a(Y,G);break}else n(Y,G);G=G.sibling}$.type===b?(pt=ns($.props.children,Y.mode,pt,$.key),pt.return=Y,Y=pt):(pt=sl($.type,$.key,$.props,null,Y.mode,pt),ao(pt,$),pt.return=Y,Y=pt)}return x(Y);case E:t:{for(jt=$.key;G!==null;){if(G.key===jt)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){a(Y,G.sibling),pt=u(G,$.children||[]),pt.return=Y,Y=pt;break t}else{a(Y,G);break}else n(Y,G);G=G.sibling}pt=hu($,Y.mode,pt),pt.return=Y,Y=pt}return x(Y);case V:return $=os($),Ie(Y,G,$,pt)}if(mt($))return Ft(Y,G,$,pt);if(it($)){if(jt=it($),typeof jt!="function")throw Error(s(150));return $=jt.call($),Kt(Y,G,$,pt)}if(typeof $.then=="function")return Ie(Y,G,hl($),pt);if($.$$typeof===L)return Ie(Y,G,ll(Y,$),pt);dl(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,G!==null&&G.tag===6?(a(Y,G.sibling),pt=u(G,$),pt.return=Y,Y=pt):(a(Y,G),pt=fu($,Y.mode,pt),pt.return=Y,Y=pt),x(Y)):a(Y,G)}return function(Y,G,$,pt){try{io=0;var jt=Ie(Y,G,$,pt);return js=null,jt}catch(kt){if(kt===Ws||kt===ul)throw kt;var be=qn(29,kt,null,Y.mode);return be.lanes=pt,be.return=Y,be}finally{}}}var cs=Lp(!0),Np=Lp(!1),ya=!1;function bu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Sa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ma(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Re&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=al(e),gp(e,null,a),n}return il(e,o,n,a),al(e)}function so(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Gr(e,a)}}function Au(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Ru=!1;function ro(){if(Ru){var e=Xs;if(e!==null)throw e}}function oo(e,n,a,o){Ru=!1;var u=e.updateQueue;ya=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var F=T,tt=F.next;F.next=null,x===null?f=tt:x.next=tt,x=F;var ft=e.alternate;ft!==null&&(ft=ft.updateQueue,T=ft.lastBaseUpdate,T!==x&&(T===null?ft.firstBaseUpdate=tt:T.next=tt,ft.lastBaseUpdate=F))}if(f!==null){var _t=u.baseState;x=0,ft=tt=F=null,T=f;do{var et=T.lane&-536870913,lt=et!==T.lane;if(lt?(ge&et)===et:(o&et)===et){et!==0&&et===ks&&(Ru=!0),ft!==null&&(ft=ft.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Ft=e,Kt=T;et=n;var Ie=a;switch(Kt.tag){case 1:if(Ft=Kt.payload,typeof Ft=="function"){_t=Ft.call(Ie,_t,et);break t}_t=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=Kt.payload,et=typeof Ft=="function"?Ft.call(Ie,_t,et):Ft,et==null)break t;_t=_({},_t,et);break t;case 2:ya=!0}}et=T.callback,et!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[et]:lt.push(et))}else lt={lane:et,tag:T.tag,payload:T.payload,callback:T.callback,next:null},ft===null?(tt=ft=lt,F=_t):ft=ft.next=lt,x|=et;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;lt=T,T=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);ft===null&&(F=_t),u.baseState=F,u.firstBaseUpdate=tt,u.lastBaseUpdate=ft,f===null&&(u.shared.lanes=0),Ra|=x,e.lanes=x,e.memoizedState=_t}}function Op(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function zp(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Op(a[e],n)}var qs=z(null),pl=z(0);function Pp(e,n){e=Ji,yt(pl,e),yt(qs,n),Ji=e|n.baseLanes}function Cu(){yt(pl,Ji),yt(qs,qs.current)}function wu(){Ji=pl.current,at(qs),at(pl)}var Yn=z(null),ci=null;function Ea(e){var n=e.alternate;yt(Je,Je.current&1),yt(Yn,e),ci===null&&(n===null||qs.current!==null||n.memoizedState!==null)&&(ci=e)}function Du(e){yt(Je,Je.current),yt(Yn,e),ci===null&&(ci=e)}function Bp(e){e.tag===22?(yt(Je,Je.current),yt(Yn,e),ci===null&&(ci=e)):ba()}function ba(){yt(Je,Je.current),yt(Yn,Yn.current)}function Zn(e){at(Yn),ci===e&&(ci=null),at(Je)}var Je=z(0);function ml(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Bf(a)||Ff(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Xi=0,se=null,Be=null,en=null,gl=!1,Ys=!1,us=!1,_l=0,lo=0,Zs=null,gx=0;function Ze(){throw Error(s(321))}function Uu(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!jn(e[a],n[a]))return!1;return!0}function Lu(e,n,a,o,u,f){return Xi=f,se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,P.H=e===null||e.memoizedState===null?ym:qu,us=!1,f=a(o,u),us=!1,Ys&&(f=Ip(n,a,o,u)),Fp(e),f}function Fp(e){P.H=fo;var n=Be!==null&&Be.next!==null;if(Xi=0,en=Be=se=null,gl=!1,lo=0,Zs=null,n)throw Error(s(300));e===null||nn||(e=e.dependencies,e!==null&&ol(e)&&(nn=!0))}function Ip(e,n,a,o){se=e;var u=0;do{if(Ys&&(Zs=null),lo=0,Ys=!1,25<=u)throw Error(s(301));if(u+=1,en=Be=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}P.H=Sm,f=n(a,o)}while(Ys);return f}function _x(){var e=P.H,n=e.useState()[0];return n=typeof n.then=="function"?co(n):n,e=e.useState()[0],(Be!==null?Be.memoizedState:null)!==e&&(se.flags|=1024),n}function Nu(){var e=_l!==0;return _l=0,e}function Ou(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function zu(e){if(gl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}gl=!1}Xi=0,en=Be=se=null,Ys=!1,lo=_l=0,Zs=null}function Ln(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?se.memoizedState=en=e:en=en.next=e,en}function $e(){if(Be===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=Be.next;var n=en===null?se.memoizedState:en.next;if(n!==null)en=n,Be=e;else{if(e===null)throw se.alternate===null?Error(s(467)):Error(s(310));Be=e,e={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},en===null?se.memoizedState=en=e:en=en.next=e}return en}function vl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function co(e){var n=lo;return lo+=1,Zs===null&&(Zs=[]),e=wp(Zs,e,n),n=se,(en===null?n.memoizedState:en.next)===null&&(n=n.alternate,P.H=n===null||n.memoizedState===null?ym:qu),e}function xl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return co(e);if(e.$$typeof===L)return Mn(e)}throw Error(s(438,String(e)))}function Pu(e){var n=null,a=se.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=se.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=vl(),se.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=C;return n.index++,a}function Wi(e,n){return typeof n=="function"?n(e):n}function yl(e){var n=$e();return Bu(n,Be,e)}function Bu(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,f=o.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,o.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var T=x=null,F=null,tt=n,ft=!1;do{var _t=tt.lane&-536870913;if(_t!==tt.lane?(ge&_t)===_t:(Xi&_t)===_t){var et=tt.revertLane;if(et===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),_t===ks&&(ft=!0);else if((Xi&et)===et){tt=tt.next,et===ks&&(ft=!0);continue}else _t={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},F===null?(T=F=_t,x=f):F=F.next=_t,se.lanes|=et,Ra|=et;_t=tt.action,us&&a(f,_t),f=tt.hasEagerState?tt.eagerState:a(f,_t)}else et={lane:_t,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},F===null?(T=F=et,x=f):F=F.next=et,se.lanes|=_t,Ra|=_t;tt=tt.next}while(tt!==null&&tt!==n);if(F===null?x=f:F.next=T,!jn(f,e.memoizedState)&&(nn=!0,ft&&(a=Xs,a!==null)))throw a;e.memoizedState=f,e.baseState=x,e.baseQueue=F,o.lastRenderedState=f}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Fu(e){var n=$e(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=e(f,x.action),x=x.next;while(x!==u);jn(f,n.memoizedState)||(nn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Hp(e,n,a){var o=se,u=$e(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!jn((Be||u).memoizedState,a);if(x&&(u.memoizedState=a,nn=!0),u=u.queue,Gu(kp.bind(null,o,u,e),[e]),u.getSnapshot!==n||x||en!==null&&en.memoizedState.tag&1){if(o.flags|=2048,Ks(9,{destroy:void 0},Vp.bind(null,o,u,a,n),null),Ge===null)throw Error(s(349));f||(Xi&127)!==0||Gp(o,n,a)}return a}function Gp(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=se.updateQueue,n===null?(n=vl(),se.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Vp(e,n,a,o){n.value=a,n.getSnapshot=o,Xp(n)&&Wp(e)}function kp(e,n,a){return a(function(){Xp(n)&&Wp(e)})}function Xp(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!jn(e,a)}catch{return!0}}function Wp(e){var n=es(e,2);n!==null&&Hn(n,e,2)}function Iu(e){var n=Ln();if(typeof e=="function"){var a=e;if(e=a(),us){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:e},n}function jp(e,n,a,o){return e.baseState=a,Bu(e,Be,typeof o=="function"?o:Wi)}function vx(e,n,a,o,u){if(El(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};P.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,qp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function qp(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var f=P.T,x={};P.T=x;try{var T=a(u,o),F=P.S;F!==null&&F(x,T),Yp(e,n,T)}catch(tt){Hu(e,n,tt)}finally{f!==null&&x.types!==null&&(f.types=x.types),P.T=f}}else try{f=a(u,o),Yp(e,n,f)}catch(tt){Hu(e,n,tt)}}function Yp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Zp(e,n,o)},function(o){return Hu(e,n,o)}):Zp(e,n,a)}function Zp(e,n,a){n.status="fulfilled",n.value=a,Kp(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,qp(e,a)))}function Hu(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Kp(n),n=n.next;while(n!==o)}e.action=null}function Kp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Qp(e,n){return n}function Jp(e,n){if(xe){var a=Ge.formState;if(a!==null){t:{var o=se;if(xe){if(Ve){e:{for(var u=Ve,f=li;u.nodeType!==8;){if(!f){u=null;break e}if(u=ui(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ve=ui(u.nextSibling),o=u.data==="F!";break t}}va(o)}o=!1}o&&(n=a[0])}}return a=Ln(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qp,lastRenderedState:n},a.queue=o,a=_m.bind(null,se,o),o.dispatch=a,o=Iu(!1),f=ju.bind(null,se,!1,o.queue),o=Ln(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=vx.bind(null,se,u,f,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function $p(e){var n=$e();return tm(n,Be,e)}function tm(e,n,a){if(n=Bu(e,n,Qp)[0],e=yl(Wi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=co(n)}catch(x){throw x===Ws?ul:x}else o=n;n=$e();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(se.flags|=2048,Ks(9,{destroy:void 0},xx.bind(null,u,a),null)),[o,f,e]}function xx(e,n){e.action=n}function em(e){var n=$e(),a=Be;if(a!==null)return tm(n,a,e);$e(),n=n.memoizedState,a=$e();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function Ks(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=se.updateQueue,n===null&&(n=vl(),se.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function nm(){return $e().memoizedState}function Sl(e,n,a,o){var u=Ln();se.flags|=e,u.memoizedState=Ks(1|n,{destroy:void 0},a,o===void 0?null:o)}function Ml(e,n,a,o){var u=$e();o=o===void 0?null:o;var f=u.memoizedState.inst;Be!==null&&o!==null&&Uu(o,Be.memoizedState.deps)?u.memoizedState=Ks(n,f,a,o):(se.flags|=e,u.memoizedState=Ks(1|n,f,a,o))}function im(e,n){Sl(8390656,8,e,n)}function Gu(e,n){Ml(2048,8,e,n)}function yx(e){se.flags|=4;var n=se.updateQueue;if(n===null)n=vl(),se.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function am(e){var n=$e().memoizedState;return yx({ref:n,nextImpl:e}),function(){if((Re&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function sm(e,n){return Ml(4,2,e,n)}function rm(e,n){return Ml(4,4,e,n)}function om(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function lm(e,n,a){a=a!=null?a.concat([e]):null,Ml(4,4,om.bind(null,n,e),a)}function Vu(){}function cm(e,n){var a=$e();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Uu(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function um(e,n){var a=$e();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Uu(n,o[1]))return o[0];if(o=e(),us){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[o,n],o}function ku(e,n,a){return a===void 0||(Xi&1073741824)!==0&&(ge&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=fg(),se.lanes|=e,Ra|=e,a)}function fm(e,n,a,o){return jn(a,n)?a:qs.current!==null?(e=ku(e,a,o),jn(e,n)||(nn=!0),e):(Xi&42)===0||(Xi&1073741824)!==0&&(ge&261930)===0?(nn=!0,e.memoizedState=a):(e=fg(),se.lanes|=e,Ra|=e,n)}function hm(e,n,a,o,u){var f=Q.p;Q.p=f!==0&&8>f?f:8;var x=P.T,T={};P.T=T,ju(e,!1,n,a);try{var F=u(),tt=P.S;if(tt!==null&&tt(T,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var ft=mx(F,o);uo(e,n,ft,Jn(e))}else uo(e,n,o,Jn(e))}catch(_t){uo(e,n,{then:function(){},status:"rejected",reason:_t},Jn())}finally{Q.p=f,x!==null&&T.types!==null&&(x.types=T.types),P.T=x}}function Sx(){}function Xu(e,n,a,o){if(e.tag!==5)throw Error(s(476));var u=dm(e).queue;hm(e,u,n,K,a===null?Sx:function(){return pm(e),a(o)})}function dm(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:K,baseState:K,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:K},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function pm(e){var n=dm(e);n.next===null&&(n=e.alternate.memoizedState),uo(e,n.next.queue,{},Jn())}function Wu(){return Mn(Co)}function mm(){return $e().memoizedState}function gm(){return $e().memoizedState}function Mx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Jn();e=Sa(a);var o=Ma(n,e,a);o!==null&&(Hn(o,n,a),so(o,n,a)),n={cache:yu()},e.payload=n;return}n=n.return}}function Ex(e,n,a){var o=Jn();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},El(e)?vm(n,a):(a=cu(e,n,a,o),a!==null&&(Hn(a,e,o),xm(a,n,o)))}function _m(e,n,a){var o=Jn();uo(e,n,a,o)}function uo(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(El(e))vm(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,T=f(x,a);if(u.hasEagerState=!0,u.eagerState=T,jn(T,x))return il(e,n,u,0),Ge===null&&nl(),!1}catch{}finally{}if(a=cu(e,n,u,o),a!==null)return Hn(a,e,o),xm(a,n,o),!0}return!1}function ju(e,n,a,o){if(o={lane:2,revertLane:Tf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},El(e)){if(n)throw Error(s(479))}else n=cu(e,a,o,2),n!==null&&Hn(n,e,2)}function El(e){var n=e.alternate;return e===se||n!==null&&n===se}function vm(e,n){Ys=gl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function xm(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Gr(e,a)}}var fo={readContext:Mn,use:xl,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useLayoutEffect:Ze,useInsertionEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useSyncExternalStore:Ze,useId:Ze,useHostTransitionStatus:Ze,useFormState:Ze,useActionState:Ze,useOptimistic:Ze,useMemoCache:Ze,useCacheRefresh:Ze};fo.useEffectEvent=Ze;var ym={readContext:Mn,use:xl,useCallback:function(e,n){return Ln().memoizedState=[e,n===void 0?null:n],e},useContext:Mn,useEffect:im,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Sl(4194308,4,om.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Sl(4194308,4,e,n)},useInsertionEffect:function(e,n){Sl(4,2,e,n)},useMemo:function(e,n){var a=Ln();n=n===void 0?null:n;var o=e();if(us){Ot(!0);try{e()}finally{Ot(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=Ln();if(a!==void 0){var u=a(n);if(us){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=Ex.bind(null,se,e),[o.memoizedState,e]},useRef:function(e){var n=Ln();return e={current:e},n.memoizedState=e},useState:function(e){e=Iu(e);var n=e.queue,a=_m.bind(null,se,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Vu,useDeferredValue:function(e,n){var a=Ln();return ku(a,e,n)},useTransition:function(){var e=Iu(!1);return e=hm.bind(null,se,e.queue,!0,!1),Ln().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=se,u=Ln();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ge===null)throw Error(s(349));(ge&127)!==0||Gp(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,im(kp.bind(null,o,f,e),[e]),o.flags|=2048,Ks(9,{destroy:void 0},Vp.bind(null,o,f,a,n),null),a},useId:function(){var e=Ln(),n=Ge.identifierPrefix;if(xe){var a=wi,o=Ci;a=(o&~(1<<32-Jt(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=_l++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=gx++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Wu,useFormState:Jp,useActionState:Jp,useOptimistic:function(e){var n=Ln();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ju.bind(null,se,!0,a),a.dispatch=n,[e,n]},useMemoCache:Pu,useCacheRefresh:function(){return Ln().memoizedState=Mx.bind(null,se)},useEffectEvent:function(e){var n=Ln(),a={impl:e};return n.memoizedState=a,function(){if((Re&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},qu={readContext:Mn,use:xl,useCallback:cm,useContext:Mn,useEffect:Gu,useImperativeHandle:lm,useInsertionEffect:sm,useLayoutEffect:rm,useMemo:um,useReducer:yl,useRef:nm,useState:function(){return yl(Wi)},useDebugValue:Vu,useDeferredValue:function(e,n){var a=$e();return fm(a,Be.memoizedState,e,n)},useTransition:function(){var e=yl(Wi)[0],n=$e().memoizedState;return[typeof e=="boolean"?e:co(e),n]},useSyncExternalStore:Hp,useId:mm,useHostTransitionStatus:Wu,useFormState:$p,useActionState:$p,useOptimistic:function(e,n){var a=$e();return jp(a,Be,e,n)},useMemoCache:Pu,useCacheRefresh:gm};qu.useEffectEvent=am;var Sm={readContext:Mn,use:xl,useCallback:cm,useContext:Mn,useEffect:Gu,useImperativeHandle:lm,useInsertionEffect:sm,useLayoutEffect:rm,useMemo:um,useReducer:Fu,useRef:nm,useState:function(){return Fu(Wi)},useDebugValue:Vu,useDeferredValue:function(e,n){var a=$e();return Be===null?ku(a,e,n):fm(a,Be.memoizedState,e,n)},useTransition:function(){var e=Fu(Wi)[0],n=$e().memoizedState;return[typeof e=="boolean"?e:co(e),n]},useSyncExternalStore:Hp,useId:mm,useHostTransitionStatus:Wu,useFormState:em,useActionState:em,useOptimistic:function(e,n){var a=$e();return Be!==null?jp(a,Be,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Pu,useCacheRefresh:gm};Sm.useEffectEvent=am;function Yu(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:_({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Zu={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=Jn(),u=Sa(o);u.payload=n,a!=null&&(u.callback=a),n=Ma(e,u,o),n!==null&&(Hn(n,e,o),so(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=Jn(),u=Sa(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ma(e,u,o),n!==null&&(Hn(n,e,o),so(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Jn(),o=Sa(a);o.tag=2,n!=null&&(o.callback=n),n=Ma(e,o,a),n!==null&&(Hn(n,e,a),so(n,e,a))}};function Mm(e,n,a,o,u,f,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,x):n.prototype&&n.prototype.isPureReactComponent?!Qr(a,o)||!Qr(u,f):!0}function Em(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&Zu.enqueueReplaceState(n,n.state,null)}function fs(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=_({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function bm(e){el(e)}function Tm(e){console.error(e)}function Am(e){el(e)}function bl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Rm(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Ku(e,n,a){return a=Sa(a),a.tag=3,a.payload={element:null},a.callback=function(){bl(e,n)},a}function Cm(e){return e=Sa(e),e.tag=3,e}function wm(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;e.payload=function(){return u(f)},e.callback=function(){Rm(n,a,o)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){Rm(n,a,o),typeof u!="function"&&(Ca===null?Ca=new Set([this]):Ca.add(this));var T=o.stack;this.componentDidCatch(o.value,{componentStack:T!==null?T:""})})}function bx(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Vs(n,a,u,!0),a=Yn.current,a!==null){switch(a.tag){case 31:case 13:return ci===null?Pl():a.alternate===null&&Ke===0&&(Ke=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===fl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Mf(e,o,u)),!1;case 22:return a.flags|=65536,o===fl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Mf(e,o,u)),!1}throw Error(s(435,a.tag))}return Mf(e,o,u),Pl(),!1}if(xe)return n=Yn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==mu&&(e=Error(s(422),{cause:o}),to(si(e,a)))):(o!==mu&&(n=Error(s(423),{cause:o}),to(si(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=si(o,a),u=Ku(e.stateNode,o,u),Au(e,u),Ke!==4&&(Ke=2)),!1;var f=Error(s(520),{cause:o});if(f=si(f,a),yo===null?yo=[f]:yo.push(f),Ke!==4&&(Ke=2),n===null)return!0;o=si(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Ku(a.stateNode,o,e),Au(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ca===null||!Ca.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Cm(u),wm(u,e,a,o),Au(a,u),!1}a=a.return}while(a!==null);return!1}var Qu=Error(s(461)),nn=!1;function En(e,n,a,o){n.child=e===null?Np(n,null,a,o):cs(n,e.child,a,o)}function Dm(e,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var x={};for(var T in o)T!=="ref"&&(x[T]=o[T])}else x=o;return ss(n),o=Lu(e,n,a,x,f,u),T=Nu(),e!==null&&!nn?(Ou(e,n,u),ji(e,n,u)):(xe&&T&&du(n),n.flags|=1,En(e,n,o,u),n.child)}function Um(e,n,a,o,u){if(e===null){var f=a.type;return typeof f=="function"&&!uu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Lm(e,n,f,o,u)):(e=sl(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!rf(e,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Qr,a(x,o)&&e.ref===n.ref)return ji(e,n,u)}return n.flags|=1,e=Hi(f,o),e.ref=n.ref,e.return=n,n.child=e}function Lm(e,n,a,o,u){if(e!==null){var f=e.memoizedProps;if(Qr(f,o)&&e.ref===n.ref)if(nn=!1,n.pendingProps=o=f,rf(e,u))(e.flags&131072)!==0&&(nn=!0);else return n.lanes=e.lanes,ji(e,n,u)}return Ju(e,n,a,o,u)}function Nm(e,n,a,o){var u=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return Om(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&cl(n,f!==null?f.cachePool:null),f!==null?Pp(n,f):Cu(),Bp(n);else return o=n.lanes=536870912,Om(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(cl(n,f.cachePool),Pp(n,f),ba(),n.memoizedState=null):(e!==null&&cl(n,null),Cu(),ba());return En(e,n,u,a),n.child}function ho(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Om(e,n,a,o,u){var f=Mu();return f=f===null?null:{parent:tn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&cl(n,null),Cu(),Bp(n),e!==null&&Vs(e,n,o,!0),n.childLanes=u,null}function Tl(e,n){return n=Rl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function zm(e,n,a){return cs(n,e.child,null,a),e=Tl(n,n.pendingProps),e.flags|=2,Zn(n),n.memoizedState=null,e}function Tx(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(xe){if(o.mode==="hidden")return e=Tl(n,o),n.lanes=536870912,ho(null,e);if(Du(n),(e=Ve)?(e=qg(e,li),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ga!==null?{id:Ci,overflow:wi}:null,retryLane:536870912,hydrationErrors:null},a=vp(e),a.return=n,n.child=a,Sn=n,Ve=null)):e=null,e===null)throw va(n);return n.lanes=536870912,null}return Tl(n,o)}var f=e.memoizedState;if(f!==null){var x=f.dehydrated;if(Du(n),u)if(n.flags&256)n.flags&=-257,n=zm(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(nn||Vs(e,n,a,!1),u=(a&e.childLanes)!==0,nn||u){if(o=Ge,o!==null&&(x=Ri(o,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,es(e,x),Hn(o,e,x),Qu;Pl(),n=zm(e,n,a)}else e=f.treeContext,Ve=ui(x.nextSibling),Sn=n,xe=!0,_a=null,li=!1,e!==null&&Sp(n,e),n=Tl(n,o),n.flags|=4096;return n}return e=Hi(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Al(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Ju(e,n,a,o,u){return ss(n),a=Lu(e,n,a,o,void 0,u),o=Nu(),e!==null&&!nn?(Ou(e,n,u),ji(e,n,u)):(xe&&o&&du(n),n.flags|=1,En(e,n,a,u),n.child)}function Pm(e,n,a,o,u,f){return ss(n),n.updateQueue=null,a=Ip(n,o,a,u),Fp(e),o=Nu(),e!==null&&!nn?(Ou(e,n,f),ji(e,n,f)):(xe&&o&&du(n),n.flags|=1,En(e,n,a,f),n.child)}function Bm(e,n,a,o,u){if(ss(n),n.stateNode===null){var f=Fs,x=a.contextType;typeof x=="object"&&x!==null&&(f=Mn(x)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Zu,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},bu(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Mn(x):Fs,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Yu(n,a,x,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&Zu.enqueueReplaceState(f,f.state,null),oo(n,o,f,u),ro(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var T=n.memoizedProps,F=fs(a,T);f.props=F;var tt=f.context,ft=a.contextType;x=Fs,typeof ft=="object"&&ft!==null&&(x=Mn(ft));var _t=a.getDerivedStateFromProps;ft=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,ft||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||tt!==x)&&Em(n,f,o,x),ya=!1;var et=n.memoizedState;f.state=et,oo(n,o,f,u),ro(),tt=n.memoizedState,T||et!==tt||ya?(typeof _t=="function"&&(Yu(n,a,_t,o),tt=n.memoizedState),(F=ya||Mm(n,a,F,o,et,tt,x))?(ft||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=tt),f.props=o,f.state=tt,f.context=x,o=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Tu(e,n),x=n.memoizedProps,ft=fs(a,x),f.props=ft,_t=n.pendingProps,et=f.context,tt=a.contextType,F=Fs,typeof tt=="object"&&tt!==null&&(F=Mn(tt)),T=a.getDerivedStateFromProps,(tt=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==_t||et!==F)&&Em(n,f,o,F),ya=!1,et=n.memoizedState,f.state=et,oo(n,o,f,u),ro();var lt=n.memoizedState;x!==_t||et!==lt||ya||e!==null&&e.dependencies!==null&&ol(e.dependencies)?(typeof T=="function"&&(Yu(n,a,T,o),lt=n.memoizedState),(ft=ya||Mm(n,a,ft,o,et,lt,F)||e!==null&&e.dependencies!==null&&ol(e.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,lt,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,lt,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&et===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&et===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=lt),f.props=o,f.state=lt,f.context=F,o=ft):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&et===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&et===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,Al(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=cs(n,e.child,null,u),n.child=cs(n,null,a,u)):En(e,n,a,u),n.memoizedState=f.state,e=n.child):e=ji(e,n,u),e}function Fm(e,n,a,o){return is(),n.flags|=256,En(e,n,a,o),n.child}var $u={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function tf(e){return{baseLanes:e,cachePool:Rp()}}function ef(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Qn),e}function Im(e,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=e!==null&&e.memoizedState===null?!1:(Je.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(xe){if(u?Ea(n):ba(),(e=Ve)?(e=qg(e,li),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ga!==null?{id:Ci,overflow:wi}:null,retryLane:536870912,hydrationErrors:null},a=vp(e),a.return=n,n.child=a,Sn=n,Ve=null)):e=null,e===null)throw va(n);return Ff(e)?n.lanes=32:n.lanes=536870912,null}var T=o.children;return o=o.fallback,u?(ba(),u=n.mode,T=Rl({mode:"hidden",children:T},u),o=ns(o,u,a,null),T.return=n,o.return=n,T.sibling=o,n.child=T,o=n.child,o.memoizedState=tf(a),o.childLanes=ef(e,x,a),n.memoizedState=$u,ho(null,o)):(Ea(n),nf(n,T))}var F=e.memoizedState;if(F!==null&&(T=F.dehydrated,T!==null)){if(f)n.flags&256?(Ea(n),n.flags&=-257,n=af(e,n,a)):n.memoizedState!==null?(ba(),n.child=e.child,n.flags|=128,n=null):(ba(),T=o.fallback,u=n.mode,o=Rl({mode:"visible",children:o.children},u),T=ns(T,u,a,null),T.flags|=2,o.return=n,T.return=n,o.sibling=T,n.child=o,cs(n,e.child,null,a),o=n.child,o.memoizedState=tf(a),o.childLanes=ef(e,x,a),n.memoizedState=$u,n=ho(null,o));else if(Ea(n),Ff(T)){if(x=T.nextSibling&&T.nextSibling.dataset,x)var tt=x.dgst;x=tt,o=Error(s(419)),o.stack="",o.digest=x,to({value:o,source:null,stack:null}),n=af(e,n,a)}else if(nn||Vs(e,n,a,!1),x=(a&e.childLanes)!==0,nn||x){if(x=Ge,x!==null&&(o=Ri(x,a),o!==0&&o!==F.retryLane))throw F.retryLane=o,es(e,o),Hn(x,e,o),Qu;Bf(T)||Pl(),n=af(e,n,a)}else Bf(T)?(n.flags|=192,n.child=e.child,n=null):(e=F.treeContext,Ve=ui(T.nextSibling),Sn=n,xe=!0,_a=null,li=!1,e!==null&&Sp(n,e),n=nf(n,o.children),n.flags|=4096);return n}return u?(ba(),T=o.fallback,u=n.mode,F=e.child,tt=F.sibling,o=Hi(F,{mode:"hidden",children:o.children}),o.subtreeFlags=F.subtreeFlags&65011712,tt!==null?T=Hi(tt,T):(T=ns(T,u,a,null),T.flags|=2),T.return=n,o.return=n,o.sibling=T,n.child=o,ho(null,o),o=n.child,T=e.child.memoizedState,T===null?T=tf(a):(u=T.cachePool,u!==null?(F=tn._currentValue,u=u.parent!==F?{parent:F,pool:F}:u):u=Rp(),T={baseLanes:T.baseLanes|a,cachePool:u}),o.memoizedState=T,o.childLanes=ef(e,x,a),n.memoizedState=$u,ho(e.child,o)):(Ea(n),a=e.child,e=a.sibling,a=Hi(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function nf(e,n){return n=Rl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Rl(e,n){return e=qn(22,e,null,n),e.lanes=0,e}function af(e,n,a){return cs(n,e.child,null,a),e=nf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Hm(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),vu(e.return,n,a)}function sf(e,n,a,o,u,f){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function Gm(e,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var x=Je.current,T=(x&2)!==0;if(T?(x=x&1|2,n.flags|=128):x&=1,yt(Je,x),En(e,n,o,a),o=xe?$r:0,!T&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Hm(e,a,n);else if(e.tag===19)Hm(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&ml(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),sf(n,!1,u,a,f,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&ml(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}sf(n,!0,a,null,f,o);break;case"together":sf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function ji(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Ra|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Vs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Hi(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Hi(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function rf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ol(e)))}function Ax(e,n,a){switch(n.tag){case 3:Ht(n,n.stateNode.containerInfo),xa(n,tn,e.memoizedState.cache),is();break;case 27:case 5:ne(n);break;case 4:Ht(n,n.stateNode.containerInfo);break;case 10:xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Du(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ea(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Im(e,n,a):(Ea(n),e=ji(e,n,a),e!==null?e.sibling:null);Ea(n);break;case 19:var u=(e.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(Vs(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return Gm(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),yt(Je,Je.current),o)break;return null;case 22:return n.lanes=0,Nm(e,n,a,n.pendingProps);case 24:xa(n,tn,e.memoizedState.cache)}return ji(e,n,a)}function Vm(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)nn=!0;else{if(!rf(e,a)&&(n.flags&128)===0)return nn=!1,Ax(e,n,a);nn=(e.flags&131072)!==0}else nn=!1,xe&&(n.flags&1048576)!==0&&yp(n,$r,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=os(n.elementType),n.type=e,typeof e=="function")uu(e)?(o=fs(e,o),n.tag=1,n=Bm(null,n,e,o,a)):(n.tag=0,n=Ju(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===w){n.tag=11,n=Dm(null,n,e,o,a);break t}else if(u===O){n.tag=14,n=Um(null,n,e,o,a);break t}}throw n=ht(e)||e,Error(s(306,n,""))}}return n;case 0:return Ju(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=fs(o,n.pendingProps),Bm(e,n,o,u,a);case 3:t:{if(Ht(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,Tu(e,n),oo(n,o,null,a);var x=n.memoizedState;if(o=x.cache,xa(n,tn,o),o!==f.cache&&xu(n,[tn],a,!0),ro(),o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Fm(e,n,o,a);break t}else if(o!==u){u=si(Error(s(424)),n),to(u),n=Fm(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ve=ui(e.firstChild),Sn=n,xe=!0,_a=null,li=!0,a=Np(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(is(),o===u){n=ji(e,n,a);break t}En(e,n,o,a)}n=n.child}return n;case 26:return Al(e,n),e===null?(a=$g(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(a=n.type,e=n.pendingProps,o=kl(Et.current).createElement(a),o[Ye]=n,o[xn]=e,bn(o,a,e),Dt(o),n.stateNode=o):n.memoizedState=$g(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ne(n),e===null&&xe&&(o=n.stateNode=Kg(n.type,n.pendingProps,Et.current),Sn=n,li=!0,u=Ve,La(n.type)?(If=u,Ve=ui(o.firstChild)):Ve=u),En(e,n,n.pendingProps.children,a),Al(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&xe&&((u=o=Ve)&&(o=ny(o,n.type,n.pendingProps,li),o!==null?(n.stateNode=o,Sn=n,Ve=ui(o.firstChild),li=!1,u=!0):u=!1),u||va(n)),ne(n),u=n.type,f=n.pendingProps,x=e!==null?e.memoizedProps:null,o=f.children,Of(u,f)?o=null:x!==null&&Of(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Lu(e,n,_x,null,null,a),Co._currentValue=u),Al(e,n),En(e,n,o,a),n.child;case 6:return e===null&&xe&&((e=a=Ve)&&(a=iy(a,n.pendingProps,li),a!==null?(n.stateNode=a,Sn=n,Ve=null,e=!0):e=!1),e||va(n)),null;case 13:return Im(e,n,a);case 4:return Ht(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=cs(n,null,o,a):En(e,n,o,a),n.child;case 11:return Dm(e,n,n.type,n.pendingProps,a);case 7:return En(e,n,n.pendingProps,a),n.child;case 8:return En(e,n,n.pendingProps.children,a),n.child;case 12:return En(e,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,xa(n,n.type,o.value),En(e,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,ss(n),u=Mn(u),o=o(u),n.flags|=1,En(e,n,o,a),n.child;case 14:return Um(e,n,n.type,n.pendingProps,a);case 15:return Lm(e,n,n.type,n.pendingProps,a);case 19:return Gm(e,n,a);case 31:return Tx(e,n,a);case 22:return Nm(e,n,a,n.pendingProps);case 24:return ss(n),o=Mn(tn),e===null?(u=Mu(),u===null&&(u=Ge,f=yu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},bu(n),xa(n,tn,u)):((e.lanes&a)!==0&&(Tu(e,n),oo(n,null,null,a),ro()),u=e.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),xa(n,tn,o)):(o=f.cache,xa(n,tn,o),o!==u.cache&&xu(n,[tn],a,!0))),En(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function qi(e){e.flags|=4}function of(e,n,a,o,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(mg())e.flags|=8192;else throw ls=fl,Eu}else e.flags&=-16777217}function km(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!a0(n))if(mg())e.flags|=8192;else throw ls=fl,Eu}function Cl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?ln():536870912,e.lanes|=n,tr|=n)}function po(e,n){if(!xe)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function ke(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function Rx(e,n,a){var o=n.pendingProps;switch(pu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(n),null;case 1:return ke(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ki(tn),It(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Gs(n)?qi(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,gu())),ke(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(qi(n),f!==null?(ke(n),km(n,f)):(ke(n),of(n,u,null,o,a))):f?f!==e.memoizedState?(qi(n),ke(n),km(n,f)):(ke(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&qi(n),ke(n),of(n,u,e,o,a)),null;case 27:if(Oe(n),a=Et.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&qi(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return ke(n),null}e=Z.current,Gs(n)?Mp(n):(e=Kg(u,o,a),n.stateNode=e,qi(n))}return ke(n),null;case 5:if(Oe(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&qi(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return ke(n),null}if(f=Z.current,Gs(n))Mp(n);else{var x=kl(Et.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?x.createElement(u,{is:o.is}):x.createElement(u)}}f[Ye]=n,f[xn]=o;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(bn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&qi(n)}}return ke(n),of(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&qi(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=Et.current,Gs(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=Sn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[Ye]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Ig(e.nodeValue,a)),e||va(n,!0)}else e=kl(e).createTextNode(o),e[Ye]=n,n.stateNode=e}return ke(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=Gs(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Ye]=n}else is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ke(n),e=!1}else a=gu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Zn(n),n):(Zn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return ke(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Gs(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ye]=n}else is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ke(n),u=!1}else u=gu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Zn(n),n):(Zn(n),null)}return Zn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Cl(n,n.updateQueue),ke(n),null);case 4:return It(),e===null&&wf(n.stateNode.containerInfo),ke(n),null;case 10:return ki(n.type),ke(n),null;case 19:if(at(Je),o=n.memoizedState,o===null)return ke(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)po(o,!1);else{if(Ke!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=ml(e),f!==null){for(n.flags|=128,po(o,!1),e=f.updateQueue,n.updateQueue=e,Cl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)_p(a,e),a=a.sibling;return yt(Je,Je.current&1|2),xe&&Gi(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&dt()>Nl&&(n.flags|=128,u=!0,po(o,!1),n.lanes=4194304)}else{if(!u)if(e=ml(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Cl(n,e),po(o,!0),o.tail===null&&o.tailMode==="hidden"&&!f.alternate&&!xe)return ke(n),null}else 2*dt()-o.renderingStartTime>Nl&&a!==536870912&&(n.flags|=128,u=!0,po(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=dt(),e.sibling=null,a=Je.current,yt(Je,u?a&1|2:a&1),xe&&Gi(n,o.treeForkCount),e):(ke(n),null);case 22:case 23:return Zn(n),wu(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(ke(n),n.subtreeFlags&6&&(n.flags|=8192)):ke(n),a=n.updateQueue,a!==null&&Cl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&at(rs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ki(tn),ke(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Cx(e,n){switch(pu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ki(tn),It(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Oe(n),null;case 31:if(n.memoizedState!==null){if(Zn(n),n.alternate===null)throw Error(s(340));is()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Zn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));is()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return at(Je),null;case 4:return It(),null;case 10:return ki(n.type),null;case 22:case 23:return Zn(n),wu(),e!==null&&at(rs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ki(tn),null;case 25:return null;default:return null}}function Xm(e,n){switch(pu(n),n.tag){case 3:ki(tn),It();break;case 26:case 27:case 5:Oe(n);break;case 4:It();break;case 31:n.memoizedState!==null&&Zn(n);break;case 13:Zn(n);break;case 19:at(Je);break;case 10:ki(n.type);break;case 22:case 23:Zn(n),wu(),e!==null&&at(rs);break;case 24:ki(tn)}}function mo(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var f=a.create,x=a.inst;o=f(),x.destroy=o}a=a.next}while(a!==u)}}catch(T){Ne(n,n.return,T)}}function Ta(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&e)===e){var x=o.inst,T=x.destroy;if(T!==void 0){x.destroy=void 0,u=n;var F=a,tt=T;try{tt()}catch(ft){Ne(u,F,ft)}}}o=o.next}while(o!==f)}}catch(ft){Ne(n,n.return,ft)}}function Wm(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{zp(n,a)}catch(o){Ne(e,e.return,o)}}}function jm(e,n,a){a.props=fs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){Ne(e,n,o)}}function go(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(u){Ne(e,n,u)}}function Di(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Ne(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ne(e,n,u)}else a.current=null}function qm(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Ne(e,e.return,u)}}function lf(e,n,a){try{var o=e.stateNode;Kx(o,e.type,a,n),o[xn]=n}catch(u){Ne(e,e.return,u)}}function Ym(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&La(e.type)||e.tag===4}function cf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Ym(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&La(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function uf(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi));else if(o!==4&&(o===27&&La(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(uf(e,n,a),e=e.sibling;e!==null;)uf(e,n,a),e=e.sibling}function wl(e,n,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(o!==4&&(o===27&&La(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(wl(e,n,a),e=e.sibling;e!==null;)wl(e,n,a),e=e.sibling}function Zm(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);bn(n,o,a),n[Ye]=e,n[xn]=a}catch(f){Ne(e,e.return,f)}}var Yi=!1,an=!1,ff=!1,Km=typeof WeakSet=="function"?WeakSet:Set,mn=null;function wx(e,n){if(e=e.containerInfo,Lf=Kl,e=lp(e),iu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var x=0,T=-1,F=-1,tt=0,ft=0,_t=e,et=null;e:for(;;){for(var lt;_t!==a||u!==0&&_t.nodeType!==3||(T=x+u),_t!==f||o!==0&&_t.nodeType!==3||(F=x+o),_t.nodeType===3&&(x+=_t.nodeValue.length),(lt=_t.firstChild)!==null;)et=_t,_t=lt;for(;;){if(_t===e)break e;if(et===a&&++tt===u&&(T=x),et===f&&++ft===o&&(F=x),(lt=_t.nextSibling)!==null)break;_t=et,et=_t.parentNode}_t=lt}a=T===-1||F===-1?null:{start:T,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(Nf={focusedElem:e,selectionRange:a},Kl=!1,mn=n;mn!==null;)if(n=mn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,mn=e;else for(;mn!==null;){switch(n=mn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,o=a.stateNode;try{var Ft=fs(a.type,u);e=o.getSnapshotBeforeUpdate(Ft,f),o.__reactInternalSnapshotBeforeUpdate=e}catch(Kt){Ne(a,a.return,Kt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Pf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Pf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,mn=e;break}mn=n.return}}function Qm(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(e,a),o&4&&mo(5,a);break;case 1:if(Ki(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Ne(a,a.return,x)}else{var u=fs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Ne(a,a.return,x)}}o&64&&Wm(a),o&512&&go(a,a.return);break;case 3:if(Ki(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{zp(e,n)}catch(x){Ne(a,a.return,x)}}break;case 27:n===null&&o&4&&Zm(a);case 26:case 5:Ki(e,a),n===null&&o&4&&qm(a),o&512&&go(a,a.return);break;case 12:Ki(e,a);break;case 31:Ki(e,a),o&4&&tg(e,a);break;case 13:Ki(e,a),o&4&&eg(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Fx.bind(null,a),ay(e,a))));break;case 22:if(o=a.memoizedState!==null||Yi,!o){n=n!==null&&n.memoizedState!==null||an,u=Yi;var f=an;Yi=o,(an=n)&&!f?Qi(e,a,(a.subtreeFlags&8772)!==0):Ki(e,a),Yi=u,an=f}break;case 30:break;default:Ki(e,a)}}function Jm(e){var n=e.alternate;n!==null&&(e.alternate=null,Jm(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ot(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var je=null,Pn=!1;function Zi(e,n,a){for(a=a.child;a!==null;)$m(e,n,a),a=a.sibling}function $m(e,n,a){if(Wt&&typeof Wt.onCommitFiberUnmount=="function")try{Wt.onCommitFiberUnmount(Yt,a)}catch{}switch(a.tag){case 26:an||Di(a,n),Zi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:an||Di(a,n);var o=je,u=Pn;La(a.type)&&(je=a.stateNode,Pn=!1),Zi(e,n,a),To(a.stateNode),je=o,Pn=u;break;case 5:an||Di(a,n);case 6:if(o=je,u=Pn,je=null,Zi(e,n,a),je=o,Pn=u,je!==null)if(Pn)try{(je.nodeType===9?je.body:je.nodeName==="HTML"?je.ownerDocument.body:je).removeChild(a.stateNode)}catch(f){Ne(a,n,f)}else try{je.removeChild(a.stateNode)}catch(f){Ne(a,n,f)}break;case 18:je!==null&&(Pn?(e=je,Wg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),lr(e)):Wg(je,a.stateNode));break;case 4:o=je,u=Pn,je=a.stateNode.containerInfo,Pn=!0,Zi(e,n,a),je=o,Pn=u;break;case 0:case 11:case 14:case 15:Ta(2,a,n),an||Ta(4,a,n),Zi(e,n,a);break;case 1:an||(Di(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&jm(a,n,o)),Zi(e,n,a);break;case 21:Zi(e,n,a);break;case 22:an=(o=an)||a.memoizedState!==null,Zi(e,n,a),an=o;break;default:Zi(e,n,a)}}function tg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{lr(e)}catch(a){Ne(n,n.return,a)}}}function eg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{lr(e)}catch(a){Ne(n,n.return,a)}}function Dx(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Km),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Km),n;default:throw Error(s(435,e.tag))}}function Dl(e,n){var a=Dx(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=Ix.bind(null,e,o);o.then(u,u)}})}function Bn(e,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],f=e,x=n,T=x;t:for(;T!==null;){switch(T.tag){case 27:if(La(T.type)){je=T.stateNode,Pn=!1;break t}break;case 5:je=T.stateNode,Pn=!1;break t;case 3:case 4:je=T.stateNode.containerInfo,Pn=!0;break t}T=T.return}if(je===null)throw Error(s(160));$m(f,x,u),je=null,Pn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)ng(n,e),n=n.sibling}var xi=null;function ng(e,n){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bn(n,e),Fn(e),o&4&&(Ta(3,e,e.return),mo(3,e),Ta(5,e,e.return));break;case 1:Bn(n,e),Fn(e),o&512&&(an||a===null||Di(a,a.return)),o&64&&Yi&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=xi;if(Bn(n,e),Fn(e),o&512&&(an||a===null||Di(a,a.return)),o&4){var f=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){t:{o=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(o){case"title":f=u.getElementsByTagName("title")[0],(!f||f[X]||f[Ye]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(o),u.head.insertBefore(f,u.querySelector("head > title"))),bn(f,o,a),f[Ye]=e,Dt(f),o=f;break t;case"link":var x=n0("link","href",u).get(o+(a.href||""));if(x){for(var T=0;T<x.length;T++)if(f=x[T],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){x.splice(T,1);break e}}f=u.createElement(o),bn(f,o,a),u.head.appendChild(f);break;case"meta":if(x=n0("meta","content",u).get(o+(a.content||""))){for(T=0;T<x.length;T++)if(f=x[T],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){x.splice(T,1);break e}}f=u.createElement(o),bn(f,o,a),u.head.appendChild(f);break;default:throw Error(s(468,o))}f[Ye]=e,Dt(f),o=f}e.stateNode=o}else i0(u,e.type,e.stateNode);else e.stateNode=e0(u,o,e.memoizedProps);else f!==o?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,o===null?i0(u,e.type,e.stateNode):e0(u,o,e.memoizedProps)):o===null&&e.stateNode!==null&&lf(e,e.memoizedProps,a.memoizedProps)}break;case 27:Bn(n,e),Fn(e),o&512&&(an||a===null||Di(a,a.return)),a!==null&&o&4&&lf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Bn(n,e),Fn(e),o&512&&(an||a===null||Di(a,a.return)),e.flags&32){u=e.stateNode;try{Us(u,"")}catch(Ft){Ne(e,e.return,Ft)}}o&4&&e.stateNode!=null&&(u=e.memoizedProps,lf(e,u,a!==null?a.memoizedProps:u)),o&1024&&(ff=!0);break;case 6:if(Bn(n,e),Fn(e),o&4){if(e.stateNode===null)throw Error(s(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(Ft){Ne(e,e.return,Ft)}}break;case 3:if(jl=null,u=xi,xi=Xl(n.containerInfo),Bn(n,e),xi=u,Fn(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{lr(n.containerInfo)}catch(Ft){Ne(e,e.return,Ft)}ff&&(ff=!1,ig(e));break;case 4:o=xi,xi=Xl(e.stateNode.containerInfo),Bn(n,e),Fn(e),xi=o;break;case 12:Bn(n,e),Fn(e);break;case 31:Bn(n,e),Fn(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Dl(e,o)));break;case 13:Bn(n,e),Fn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ll=dt()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Dl(e,o)));break;case 22:u=e.memoizedState!==null;var F=a!==null&&a.memoizedState!==null,tt=Yi,ft=an;if(Yi=tt||u,an=ft||F,Bn(n,e),an=ft,Yi=tt,Fn(e),o&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||F||Yi||an||hs(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){F=a=n;try{if(f=F.stateNode,u)x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{T=F.stateNode;var _t=F.memoizedProps.style,et=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;T.style.display=et==null||typeof et=="boolean"?"":(""+et).trim()}}catch(Ft){Ne(F,F.return,Ft)}}}else if(n.tag===6){if(a===null){F=n;try{F.stateNode.nodeValue=u?"":F.memoizedProps}catch(Ft){Ne(F,F.return,Ft)}}}else if(n.tag===18){if(a===null){F=n;try{var lt=F.stateNode;u?jg(lt,!0):jg(F.stateNode,!1)}catch(Ft){Ne(F,F.return,Ft)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Dl(e,a))));break;case 19:Bn(n,e),Fn(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,Dl(e,o)));break;case 30:break;case 21:break;default:Bn(n,e),Fn(e)}}function Fn(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(Ym(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=cf(e);wl(e,f,u);break;case 5:var x=a.stateNode;a.flags&32&&(Us(x,""),a.flags&=-33);var T=cf(e);wl(e,T,x);break;case 3:case 4:var F=a.stateNode.containerInfo,tt=cf(e);uf(e,tt,F);break;default:throw Error(s(161))}}catch(ft){Ne(e,e.return,ft)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function ig(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;ig(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Ki(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Qm(e,n.alternate,n),n=n.sibling}function hs(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Ta(4,n,n.return),hs(n);break;case 1:Di(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&jm(n,n.return,a),hs(n);break;case 27:To(n.stateNode);case 26:case 5:Di(n,n.return),hs(n);break;case 22:n.memoizedState===null&&hs(n);break;case 30:hs(n);break;default:hs(n)}e=e.sibling}}function Qi(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=e,f=n,x=f.flags;switch(f.tag){case 0:case 11:case 15:Qi(u,f,a),mo(4,f);break;case 1:if(Qi(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(tt){Ne(o,o.return,tt)}if(o=f,u=o.updateQueue,u!==null){var T=o.stateNode;try{var F=u.shared.hiddenCallbacks;if(F!==null)for(u.shared.hiddenCallbacks=null,u=0;u<F.length;u++)Op(F[u],T)}catch(tt){Ne(o,o.return,tt)}}a&&x&64&&Wm(f),go(f,f.return);break;case 27:Zm(f);case 26:case 5:Qi(u,f,a),a&&o===null&&x&4&&qm(f),go(f,f.return);break;case 12:Qi(u,f,a);break;case 31:Qi(u,f,a),a&&x&4&&tg(u,f);break;case 13:Qi(u,f,a),a&&x&4&&eg(u,f);break;case 22:f.memoizedState===null&&Qi(u,f,a),go(f,f.return);break;case 30:break;default:Qi(u,f,a)}n=n.sibling}}function hf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&eo(a))}function df(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&eo(e))}function yi(e,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)ag(e,n,a,o),n=n.sibling}function ag(e,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:yi(e,n,a,o),u&2048&&mo(9,n);break;case 1:yi(e,n,a,o);break;case 3:yi(e,n,a,o),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&eo(e)));break;case 12:if(u&2048){yi(e,n,a,o),e=n.stateNode;try{var f=n.memoizedProps,x=f.id,T=f.onPostCommit;typeof T=="function"&&T(x,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(F){Ne(n,n.return,F)}}else yi(e,n,a,o);break;case 31:yi(e,n,a,o);break;case 13:yi(e,n,a,o);break;case 23:break;case 22:f=n.stateNode,x=n.alternate,n.memoizedState!==null?f._visibility&2?yi(e,n,a,o):_o(e,n):f._visibility&2?yi(e,n,a,o):(f._visibility|=2,Qs(e,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&hf(x,n);break;case 24:yi(e,n,a,o),u&2048&&df(n.alternate,n);break;default:yi(e,n,a,o)}}function Qs(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,x=n,T=a,F=o,tt=x.flags;switch(x.tag){case 0:case 11:case 15:Qs(f,x,T,F,u),mo(8,x);break;case 23:break;case 22:var ft=x.stateNode;x.memoizedState!==null?ft._visibility&2?Qs(f,x,T,F,u):_o(f,x):(ft._visibility|=2,Qs(f,x,T,F,u)),u&&tt&2048&&hf(x.alternate,x);break;case 24:Qs(f,x,T,F,u),u&&tt&2048&&df(x.alternate,x);break;default:Qs(f,x,T,F,u)}n=n.sibling}}function _o(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:_o(a,o),u&2048&&hf(o.alternate,o);break;case 24:_o(a,o),u&2048&&df(o.alternate,o);break;default:_o(a,o)}n=n.sibling}}var vo=8192;function Js(e,n,a){if(e.subtreeFlags&vo)for(e=e.child;e!==null;)sg(e,n,a),e=e.sibling}function sg(e,n,a){switch(e.tag){case 26:Js(e,n,a),e.flags&vo&&e.memoizedState!==null&&gy(a,xi,e.memoizedState,e.memoizedProps);break;case 5:Js(e,n,a);break;case 3:case 4:var o=xi;xi=Xl(e.stateNode.containerInfo),Js(e,n,a),xi=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=vo,vo=16777216,Js(e,n,a),vo=o):Js(e,n,a));break;default:Js(e,n,a)}}function rg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function xo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];mn=o,lg(o,e)}rg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)og(e),e=e.sibling}function og(e){switch(e.tag){case 0:case 11:case 15:xo(e),e.flags&2048&&Ta(9,e,e.return);break;case 3:xo(e);break;case 12:xo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Ul(e)):xo(e);break;default:xo(e)}}function Ul(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];mn=o,lg(o,e)}rg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ta(8,n,n.return),Ul(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ul(n));break;default:Ul(n)}e=e.sibling}}function lg(e,n){for(;mn!==null;){var a=mn;switch(a.tag){case 0:case 11:case 15:Ta(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:eo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,mn=o;else t:for(a=e;mn!==null;){o=mn;var u=o.sibling,f=o.return;if(Jm(o),o===a){mn=null;break t}if(u!==null){u.return=f,mn=u;break t}mn=f}}}var Ux={getCacheForType:function(e){var n=Mn(tn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Mn(tn).controller.signal}},Lx=typeof WeakMap=="function"?WeakMap:Map,Re=0,Ge=null,fe=null,ge=0,Le=0,Kn=null,Aa=!1,$s=!1,pf=!1,Ji=0,Ke=0,Ra=0,ds=0,mf=0,Qn=0,tr=0,yo=null,In=null,gf=!1,Ll=0,cg=0,Nl=1/0,Ol=null,Ca=null,un=0,wa=null,er=null,$i=0,_f=0,vf=null,ug=null,So=0,xf=null;function Jn(){return(Re&2)!==0&&ge!==0?ge&-ge:P.T!==null?Tf():Vr()}function fg(){if(Qn===0)if((ge&536870912)===0||xe){var e=ct;ct<<=1,(ct&3932160)===0&&(ct=262144),Qn=e}else Qn=536870912;return e=Yn.current,e!==null&&(e.flags|=32),Qn}function Hn(e,n,a){(e===Ge&&(Le===2||Le===9)||e.cancelPendingCommit!==null)&&(nr(e,0),Da(e,ge,Qn,!1)),vn(e,a),((Re&2)===0||e!==Ge)&&(e===Ge&&((Re&2)===0&&(ds|=a),Ke===4&&Da(e,ge,Qn,!1)),Ui(e))}function hg(e,n,a){if((Re&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||$t(e,n),u=o?zx(e,n):Sf(e,n,!0),f=o;do{if(u===0){$s&&!o&&Da(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Nx(a)){u=Sf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var T=e;u=yo;var F=T.current.memoizedState.isDehydrated;if(F&&(nr(T,x).flags|=256),x=Sf(T,x,!1),x!==2){if(pf&&!F){T.errorRecoveryDisabledLanes|=f,ds|=f,u=4;break t}f=In,In=u,f!==null&&(In===null?In=f:In.push.apply(In,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){nr(e,0),Da(e,n,0,!0);break}t:{switch(o=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Da(o,n,Qn,!Aa);break t;case 2:In=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Ll+300-dt(),10<u)){if(Da(o,n,Qn,!Aa),Lt(o,0,!0)!==0)break t;$i=n,o.timeoutHandle=kg(dg.bind(null,o,a,In,Ol,gf,n,Qn,ds,tr,Aa,f,"Throttled",-0,0),u);break t}dg(o,a,In,Ol,gf,n,Qn,ds,tr,Aa,f,null,-0,0)}}break}while(!0);Ui(e)}function dg(e,n,a,o,u,f,x,T,F,tt,ft,_t,et,lt){if(e.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},sg(n,f,_t);var Ft=(f&62914560)===f?Ll-dt():(f&4194048)===f?cg-dt():0;if(Ft=_y(_t,Ft),Ft!==null){$i=f,e.cancelPendingCommit=Ft(Sg.bind(null,e,n,f,a,o,u,x,T,F,ft,_t,null,et,lt)),Da(e,f,x,!tt);return}}Sg(e,n,f,a,o,u,x,T,F)}function Nx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!jn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Da(e,n,a,o){n&=~mf,n&=~ds,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var f=31-Jt(u),x=1<<f;o[f]=-1,u&=~x}a!==0&&Hr(e,a,n)}function zl(){return(Re&6)===0?(Mo(0),!1):!0}function yf(){if(fe!==null){if(Le===0)var e=fe.return;else e=fe,Vi=as=null,zu(e),js=null,io=0,e=fe;for(;e!==null;)Xm(e.alternate,e),e=e.return;fe=null}}function nr(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,$x(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),$i=0,yf(),Ge=e,fe=a=Hi(e.current,null),ge=n,Le=0,Kn=null,Aa=!1,$s=$t(e,n),pf=!1,tr=Qn=mf=ds=Ra=Ke=0,In=yo=null,gf=!1,(n&8)!==0&&(n|=n&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=n;0<o;){var u=31-Jt(o),f=1<<u;n|=e[u],o&=~f}return Ji=n,nl(),a}function pg(e,n){se=null,P.H=fo,n===Ws||n===ul?(n=Dp(),Le=3):n===Eu?(n=Dp(),Le=4):Le=n===Qu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Kn=n,fe===null&&(Ke=1,bl(e,si(n,e.current)))}function mg(){var e=Yn.current;return e===null?!0:(ge&4194048)===ge?ci===null:(ge&62914560)===ge||(ge&536870912)!==0?e===ci:!1}function gg(){var e=P.H;return P.H=fo,e===null?fo:e}function _g(){var e=P.A;return P.A=Ux,e}function Pl(){Ke=4,Aa||(ge&4194048)!==ge&&Yn.current!==null||($s=!0),(Ra&134217727)===0&&(ds&134217727)===0||Ge===null||Da(Ge,ge,Qn,!1)}function Sf(e,n,a){var o=Re;Re|=2;var u=gg(),f=_g();(Ge!==e||ge!==n)&&(Ol=null,nr(e,n)),n=!1;var x=Ke;t:do try{if(Le!==0&&fe!==null){var T=fe,F=Kn;switch(Le){case 8:yf(),x=6;break t;case 3:case 2:case 9:case 6:Yn.current===null&&(n=!0);var tt=Le;if(Le=0,Kn=null,ir(e,T,F,tt),a&&$s){x=0;break t}break;default:tt=Le,Le=0,Kn=null,ir(e,T,F,tt)}}Ox(),x=Ke;break}catch(ft){pg(e,ft)}while(!0);return n&&e.shellSuspendCounter++,Vi=as=null,Re=o,P.H=u,P.A=f,fe===null&&(Ge=null,ge=0,nl()),x}function Ox(){for(;fe!==null;)vg(fe)}function zx(e,n){var a=Re;Re|=2;var o=gg(),u=_g();Ge!==e||ge!==n?(Ol=null,Nl=dt()+500,nr(e,n)):$s=$t(e,n);t:do try{if(Le!==0&&fe!==null){n=fe;var f=Kn;e:switch(Le){case 1:Le=0,Kn=null,ir(e,n,f,1);break;case 2:case 9:if(Cp(f)){Le=0,Kn=null,xg(n);break}n=function(){Le!==2&&Le!==9||Ge!==e||(Le=7),Ui(e)},f.then(n,n);break t;case 3:Le=7;break t;case 4:Le=5;break t;case 7:Cp(f)?(Le=0,Kn=null,xg(n)):(Le=0,Kn=null,ir(e,n,f,7));break;case 5:var x=null;switch(fe.tag){case 26:x=fe.memoizedState;case 5:case 27:var T=fe;if(x?a0(x):T.stateNode.complete){Le=0,Kn=null;var F=T.sibling;if(F!==null)fe=F;else{var tt=T.return;tt!==null?(fe=tt,Bl(tt)):fe=null}break e}}Le=0,Kn=null,ir(e,n,f,5);break;case 6:Le=0,Kn=null,ir(e,n,f,6);break;case 8:yf(),Ke=6;break t;default:throw Error(s(462))}}Px();break}catch(ft){pg(e,ft)}while(!0);return Vi=as=null,P.H=o,P.A=u,Re=a,fe!==null?0:(Ge=null,ge=0,nl(),Ke)}function Px(){for(;fe!==null&&!A();)vg(fe)}function vg(e){var n=Vm(e.alternate,e,Ji);e.memoizedProps=e.pendingProps,n===null?Bl(e):fe=n}function xg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Pm(a,n,n.pendingProps,n.type,void 0,ge);break;case 11:n=Pm(a,n,n.pendingProps,n.type.render,n.ref,ge);break;case 5:zu(n);default:Xm(a,n),n=fe=_p(n,Ji),n=Vm(a,n,Ji)}e.memoizedProps=e.pendingProps,n===null?Bl(e):fe=n}function ir(e,n,a,o){Vi=as=null,zu(n),js=null,io=0;var u=n.return;try{if(bx(e,u,n,a,ge)){Ke=1,bl(e,si(a,e.current)),fe=null;return}}catch(f){if(u!==null)throw fe=u,f;Ke=1,bl(e,si(a,e.current)),fe=null;return}n.flags&32768?(xe||o===1?e=!0:$s||(ge&536870912)!==0?e=!1:(Aa=e=!0,(o===2||o===9||o===3||o===6)&&(o=Yn.current,o!==null&&o.tag===13&&(o.flags|=16384))),yg(n,e)):Bl(n)}function Bl(e){var n=e;do{if((n.flags&32768)!==0){yg(n,Aa);return}e=n.return;var a=Rx(n.alternate,n,Ji);if(a!==null){fe=a;return}if(n=n.sibling,n!==null){fe=n;return}fe=n=e}while(n!==null);Ke===0&&(Ke=5)}function yg(e,n){do{var a=Cx(e.alternate,e);if(a!==null){a.flags&=32767,fe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){fe=e;return}fe=e=a}while(e!==null);Ke=6,fe=null}function Sg(e,n,a,o,u,f,x,T,F){e.cancelPendingCommit=null;do Fl();while(un!==0);if((Re&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=lu,mi(e,a,f,x,T,F),e===Ge&&(fe=Ge=null,ge=0),er=n,wa=e,$i=a,_f=f,vf=u,ug=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Hx(Ut,function(){return Ag(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=P.T,P.T=null,u=Q.p,Q.p=2,x=Re,Re|=4;try{wx(e,n,a)}finally{Re=x,Q.p=u,P.T=o}}un=1,Mg(),Eg(),bg()}}function Mg(){if(un===1){un=0;var e=wa,n=er,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=P.T,P.T=null;var o=Q.p;Q.p=2;var u=Re;Re|=4;try{ng(n,e);var f=Nf,x=lp(e.containerInfo),T=f.focusedElem,F=f.selectionRange;if(x!==T&&T&&T.ownerDocument&&op(T.ownerDocument.documentElement,T)){if(F!==null&&iu(T)){var tt=F.start,ft=F.end;if(ft===void 0&&(ft=tt),"selectionStart"in T)T.selectionStart=tt,T.selectionEnd=Math.min(ft,T.value.length);else{var _t=T.ownerDocument||document,et=_t&&_t.defaultView||window;if(et.getSelection){var lt=et.getSelection(),Ft=T.textContent.length,Kt=Math.min(F.start,Ft),Ie=F.end===void 0?Kt:Math.min(F.end,Ft);!lt.extend&&Kt>Ie&&(x=Ie,Ie=Kt,Kt=x);var Y=rp(T,Kt),G=rp(T,Ie);if(Y&&G&&(lt.rangeCount!==1||lt.anchorNode!==Y.node||lt.anchorOffset!==Y.offset||lt.focusNode!==G.node||lt.focusOffset!==G.offset)){var $=_t.createRange();$.setStart(Y.node,Y.offset),lt.removeAllRanges(),Kt>Ie?(lt.addRange($),lt.extend(G.node,G.offset)):($.setEnd(G.node,G.offset),lt.addRange($))}}}}for(_t=[],lt=T;lt=lt.parentNode;)lt.nodeType===1&&_t.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<_t.length;T++){var pt=_t[T];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Kl=!!Lf,Nf=Lf=null}finally{Re=u,Q.p=o,P.T=a}}e.current=n,un=2}}function Eg(){if(un===2){un=0;var e=wa,n=er,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=P.T,P.T=null;var o=Q.p;Q.p=2;var u=Re;Re|=4;try{Qm(e,n.alternate,n)}finally{Re=u,Q.p=o,P.T=a}}un=3}}function bg(){if(un===4||un===3){un=0,nt();var e=wa,n=er,a=$i,o=ug;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?un=5:(un=0,er=wa=null,Tg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ca=null),Ds(a),n=n.stateNode,Wt&&typeof Wt.onCommitFiberRoot=="function")try{Wt.onCommitFiberRoot(Yt,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=P.T,u=Q.p,Q.p=2,P.T=null;try{for(var f=e.onRecoverableError,x=0;x<o.length;x++){var T=o[x];f(T.value,{componentStack:T.stack})}}finally{P.T=n,Q.p=u}}($i&3)!==0&&Fl(),Ui(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===xf?So++:(So=0,xf=e):So=0,Mo(0)}}function Tg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,eo(n)))}function Fl(){return Mg(),Eg(),bg(),Ag()}function Ag(){if(un!==5)return!1;var e=wa,n=_f;_f=0;var a=Ds($i),o=P.T,u=Q.p;try{Q.p=32>a?32:a,P.T=null,a=vf,vf=null;var f=wa,x=$i;if(un=0,er=wa=null,$i=0,(Re&6)!==0)throw Error(s(331));var T=Re;if(Re|=4,og(f.current),ag(f,f.current,x,a),Re=T,Mo(0,!1),Wt&&typeof Wt.onPostCommitFiberRoot=="function")try{Wt.onPostCommitFiberRoot(Yt,f)}catch{}return!0}finally{Q.p=u,P.T=o,Tg(e,n)}}function Rg(e,n,a){n=si(a,n),n=Ku(e.stateNode,n,2),e=Ma(e,n,2),e!==null&&(vn(e,2),Ui(e))}function Ne(e,n,a){if(e.tag===3)Rg(e,e,a);else for(;n!==null;){if(n.tag===3){Rg(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ca===null||!Ca.has(o))){e=si(a,e),a=Cm(2),o=Ma(n,a,2),o!==null&&(wm(a,o,n,e),vn(o,2),Ui(o));break}}n=n.return}}function Mf(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new Lx;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(pf=!0,u.add(a),e=Bx.bind(null,e,n,a),n.then(e,e))}function Bx(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ge===e&&(ge&a)===a&&(Ke===4||Ke===3&&(ge&62914560)===ge&&300>dt()-Ll?(Re&2)===0&&nr(e,0):mf|=a,tr===ge&&(tr=0)),Ui(e)}function Cg(e,n){n===0&&(n=ln()),e=es(e,n),e!==null&&(vn(e,n),Ui(e))}function Fx(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Cg(e,a)}function Ix(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),Cg(e,a)}function Hx(e,n){return qt(e,n)}var Il=null,ar=null,Ef=!1,Hl=!1,bf=!1,Ua=0;function Ui(e){e!==ar&&e.next===null&&(ar===null?Il=ar=e:ar=ar.next=e),Hl=!0,Ef||(Ef=!0,Vx())}function Mo(e,n){if(!bf&&Hl){bf=!0;do for(var a=!1,o=Il;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var x=o.suspendedLanes,T=o.pingedLanes;f=(1<<31-Jt(42|e)+1)-1,f&=u&~(x&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Lg(o,f))}else f=ge,f=Lt(o,o===Ge?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||$t(o,f)||(a=!0,Lg(o,f));o=o.next}while(a);bf=!1}}function Gx(){wg()}function wg(){Hl=Ef=!1;var e=0;Ua!==0&&Jx()&&(e=Ua);for(var n=dt(),a=null,o=Il;o!==null;){var u=o.next,f=Dg(o,n);f===0?(o.next=null,a===null?Il=u:a.next=u,u===null&&(ar=a)):(a=o,(e!==0||(f&3)!==0)&&(Hl=!0)),o=u}un!==0&&un!==5||Mo(e),Ua!==0&&(Ua=0)}function Dg(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var x=31-Jt(f),T=1<<x,F=u[x];F===-1?((T&a)===0||(T&o)!==0)&&(u[x]=We(T,n)):F<=n&&(e.expiredLanes|=T),f&=~T}if(n=Ge,a=ge,a=Lt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(Le===2||Le===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&U(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||$t(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&U(o),Ds(a)){case 2:case 8:a=Xt;break;case 32:a=Ut;break;case 268435456:a=me;break;default:a=Ut}return o=Ug.bind(null,e),a=qt(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&U(o),e.callbackPriority=2,e.callbackNode=null,2}function Ug(e,n){if(un!==0&&un!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Fl()&&e.callbackNode!==a)return null;var o=ge;return o=Lt(e,e===Ge?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(hg(e,o,n),Dg(e,dt()),e.callbackNode!=null&&e.callbackNode===a?Ug.bind(null,e):null)}function Lg(e,n){if(Fl())return null;hg(e,n,!0)}function Vx(){ty(function(){(Re&6)!==0?qt(gt,Gx):wg()})}function Tf(){if(Ua===0){var e=ks;e===0&&(e=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Ua=e}return Ua}function Ng(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Yo(""+e)}function Og(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function kx(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=Ng((u[xn]||null).action),x=o.submitter;x&&(n=(n=x[xn]||null)?Ng(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var T=new Jo("action","action",null,o,u);e.push({event:T,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ua!==0){var F=x?Og(u,x):new FormData(u);Xu(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(T.preventDefault(),F=x?Og(u,x):new FormData(u),Xu(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var Af=0;Af<ou.length;Af++){var Rf=ou[Af],Xx=Rf.toLowerCase(),Wx=Rf[0].toUpperCase()+Rf.slice(1);vi(Xx,"on"+Wx)}vi(fp,"onAnimationEnd"),vi(hp,"onAnimationIteration"),vi(dp,"onAnimationStart"),vi("dblclick","onDoubleClick"),vi("focusin","onFocus"),vi("focusout","onBlur"),vi(ox,"onTransitionRun"),vi(lx,"onTransitionStart"),vi(cx,"onTransitionCancel"),vi(pp,"onTransitionEnd"),Bt("onMouseEnter",["mouseout","mouseover"]),Bt("onMouseLeave",["mouseout","mouseover"]),Bt("onPointerEnter",["pointerout","pointerover"]),Bt("onPointerLeave",["pointerout","pointerover"]),Qt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Qt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Qt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Qt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Qt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Eo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Eo));function zg(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var x=o.length-1;0<=x;x--){var T=o[x],F=T.instance,tt=T.currentTarget;if(T=T.listener,F!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=tt;try{f(u)}catch(ft){el(ft)}u.currentTarget=null,f=F}else for(x=0;x<o.length;x++){if(T=o[x],F=T.instance,tt=T.currentTarget,T=T.listener,F!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=tt;try{f(u)}catch(ft){el(ft)}u.currentTarget=null,f=F}}}}function he(e,n){var a=n[kr];a===void 0&&(a=n[kr]=new Set);var o=e+"__bubble";a.has(o)||(Pg(n,e,2,!1),a.add(o))}function Cf(e,n,a){var o=0;n&&(o|=4),Pg(a,e,o,n)}var Gl="_reactListening"+Math.random().toString(36).slice(2);function wf(e){if(!e[Gl]){e[Gl]=!0,Gt.forEach(function(a){a!=="selectionchange"&&(jx.has(a)||Cf(a,!1,e),Cf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Gl]||(n[Gl]=!0,Cf("selectionchange",!1,n))}}function Pg(e,n,a,o){switch(f0(n)){case 2:var u=yy;break;case 8:u=Sy;break;default:u=Xf}a=u.bind(null,n,a,e),u=void 0,!Yc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Df(e,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var T=o.stateNode.containerInfo;if(T===u)break;if(x===4)for(x=o.return;x!==null;){var F=x.tag;if((F===3||F===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;T!==null;){if(x=st(T),x===null)return;if(F=x.tag,F===5||F===6||F===26||F===27){o=f=x;continue t}T=T.parentNode}}o=o.return}Gd(function(){var tt=f,ft=jc(a),_t=[];t:{var et=mp.get(e);if(et!==void 0){var lt=Jo,Ft=e;switch(e){case"keypress":if(Ko(a)===0)break t;case"keydown":case"keyup":lt=Iv;break;case"focusin":Ft="focus",lt=Jc;break;case"focusout":Ft="blur",lt=Jc;break;case"beforeblur":case"afterblur":lt=Jc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=Xd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=Rv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=Vv;break;case fp:case hp:case dp:lt=Dv;break;case pp:lt=Xv;break;case"scroll":case"scrollend":lt=Tv;break;case"wheel":lt=jv;break;case"copy":case"cut":case"paste":lt=Lv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=jd;break;case"toggle":case"beforetoggle":lt=Yv}var Kt=(n&4)!==0,Ie=!Kt&&(e==="scroll"||e==="scrollend"),Y=Kt?et!==null?et+"Capture":null:et;Kt=[];for(var G=tt,$;G!==null;){var pt=G;if($=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||$===null||Y===null||(pt=Xr(G,Y),pt!=null&&Kt.push(bo(G,pt,$))),Ie)break;G=G.return}0<Kt.length&&(et=new lt(et,Ft,null,a,ft),_t.push({event:et,listeners:Kt}))}}if((n&7)===0){t:{if(et=e==="mouseover"||e==="pointerover",lt=e==="mouseout"||e==="pointerout",et&&a!==Wc&&(Ft=a.relatedTarget||a.fromElement)&&(st(Ft)||Ft[Pi]))break t;if((lt||et)&&(et=ft.window===ft?ft:(et=ft.ownerDocument)?et.defaultView||et.parentWindow:window,lt?(Ft=a.relatedTarget||a.toElement,lt=tt,Ft=Ft?st(Ft):null,Ft!==null&&(Ie=c(Ft),Kt=Ft.tag,Ft!==Ie||Kt!==5&&Kt!==27&&Kt!==6)&&(Ft=null)):(lt=null,Ft=tt),lt!==Ft)){if(Kt=Xd,pt="onMouseLeave",Y="onMouseEnter",G="mouse",(e==="pointerout"||e==="pointerover")&&(Kt=jd,pt="onPointerLeave",Y="onPointerEnter",G="pointer"),Ie=lt==null?et:Tt(lt),$=Ft==null?et:Tt(Ft),et=new Kt(pt,G+"leave",lt,a,ft),et.target=Ie,et.relatedTarget=$,pt=null,st(ft)===tt&&(Kt=new Kt(Y,G+"enter",Ft,a,ft),Kt.target=$,Kt.relatedTarget=Ie,pt=Kt),Ie=pt,lt&&Ft)e:{for(Kt=qx,Y=lt,G=Ft,$=0,pt=Y;pt;pt=Kt(pt))$++;pt=0;for(var jt=G;jt;jt=Kt(jt))pt++;for(;0<$-pt;)Y=Kt(Y),$--;for(;0<pt-$;)G=Kt(G),pt--;for(;$--;){if(Y===G||G!==null&&Y===G.alternate){Kt=Y;break e}Y=Kt(Y),G=Kt(G)}Kt=null}else Kt=null;lt!==null&&Bg(_t,et,lt,Kt,!1),Ft!==null&&Ie!==null&&Bg(_t,Ie,Ft,Kt,!0)}}t:{if(et=tt?Tt(tt):window,lt=et.nodeName&&et.nodeName.toLowerCase(),lt==="select"||lt==="input"&&et.type==="file")var be=tp;else if(Jd(et))if(ep)be=ax;else{be=nx;var kt=ex}else lt=et.nodeName,!lt||lt.toLowerCase()!=="input"||et.type!=="checkbox"&&et.type!=="radio"?tt&&Xc(tt.elementType)&&(be=tp):be=ix;if(be&&(be=be(e,tt))){$d(_t,be,a,ft);break t}kt&&kt(e,et,tt),e==="focusout"&&tt&&et.type==="number"&&tt.memoizedProps.value!=null&&ii(et,"number",et.value)}switch(kt=tt?Tt(tt):window,e){case"focusin":(Jd(kt)||kt.contentEditable==="true")&&(zs=kt,au=tt,Jr=null);break;case"focusout":Jr=au=zs=null;break;case"mousedown":su=!0;break;case"contextmenu":case"mouseup":case"dragend":su=!1,cp(_t,a,ft);break;case"selectionchange":if(rx)break;case"keydown":case"keyup":cp(_t,a,ft)}var re;if(tu)t:{switch(e){case"compositionstart":var _e="onCompositionStart";break t;case"compositionend":_e="onCompositionEnd";break t;case"compositionupdate":_e="onCompositionUpdate";break t}_e=void 0}else Os?Kd(e,a)&&(_e="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(_e="onCompositionStart");_e&&(qd&&a.locale!=="ko"&&(Os||_e!=="onCompositionStart"?_e==="onCompositionEnd"&&Os&&(re=Vd()):(ma=ft,Zc="value"in ma?ma.value:ma.textContent,Os=!0)),kt=Vl(tt,_e),0<kt.length&&(_e=new Wd(_e,e,null,a,ft),_t.push({event:_e,listeners:kt}),re?_e.data=re:(re=Qd(a),re!==null&&(_e.data=re)))),(re=Kv?Qv(e,a):Jv(e,a))&&(_e=Vl(tt,"onBeforeInput"),0<_e.length&&(kt=new Wd("onBeforeInput","beforeinput",null,a,ft),_t.push({event:kt,listeners:_e}),kt.data=re)),kx(_t,e,tt,a,ft)}zg(_t,n)})}function bo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Vl(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Xr(e,a),u!=null&&o.unshift(bo(e,u,f)),u=Xr(e,n),u!=null&&o.push(bo(e,u,f))),e.tag===3)return o;e=e.return}return[]}function qx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Bg(e,n,a,o,u){for(var f=n._reactName,x=[];a!==null&&a!==o;){var T=a,F=T.alternate,tt=T.stateNode;if(T=T.tag,F!==null&&F===o)break;T!==5&&T!==26&&T!==27||tt===null||(F=tt,u?(tt=Xr(a,f),tt!=null&&x.unshift(bo(a,tt,F))):u||(tt=Xr(a,f),tt!=null&&x.push(bo(a,tt,F)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var Yx=/\r\n?/g,Zx=/\u0000|\uFFFD/g;function Fg(e){return(typeof e=="string"?e:""+e).replace(Yx,`
`).replace(Zx,"")}function Ig(e,n){return n=Fg(n),Fg(e)===n}function Fe(e,n,a,o,u,f){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Us(e,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Us(e,""+o);break;case"className":Vt(e,"class",o);break;case"tabIndex":Vt(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Vt(e,a,o);break;case"style":Id(e,o,f);break;case"data":if(n!=="object"){Vt(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Yo(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Fe(e,n,"name",u.name,u,null),Fe(e,n,"formEncType",u.formEncType,u,null),Fe(e,n,"formMethod",u.formMethod,u,null),Fe(e,n,"formTarget",u.formTarget,u,null)):(Fe(e,n,"encType",u.encType,u,null),Fe(e,n,"method",u.method,u,null),Fe(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Yo(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=Fi);break;case"onScroll":o!=null&&he("scroll",e);break;case"onScrollEnd":o!=null&&he("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=Yo(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":he("beforetoggle",e),he("toggle",e),ve(e,"popover",o);break;case"xlinkActuate":cn(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":cn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":cn(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":cn(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":cn(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":cn(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":cn(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":cn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":cn(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":ve(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Ev.get(a)||a,ve(e,a,o))}}function Uf(e,n,a,o,u,f){switch(a){case"style":Id(e,o,f);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof o=="string"?Us(e,o):(typeof o=="number"||typeof o=="bigint")&&Us(e,""+o);break;case"onScroll":o!=null&&he("scroll",e);break;case"onScrollEnd":o!=null&&he("scrollend",e);break;case"onClick":o!=null&&(e.onclick=Fi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!te.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[xn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof o=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,o,u);break t}a in e?e[a]=o:o===!0?e.setAttribute(a,""):ve(e,a,o)}}}function bn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":he("error",e),he("load",e);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(e,n,f,x,a,null)}}u&&Fe(e,n,"srcSet",a.srcSet,a,null),o&&Fe(e,n,"src",a.src,a,null);return;case"input":he("invalid",e);var T=f=x=u=null,F=null,tt=null;for(o in a)if(a.hasOwnProperty(o)){var ft=a[o];if(ft!=null)switch(o){case"name":u=ft;break;case"type":x=ft;break;case"checked":F=ft;break;case"defaultChecked":tt=ft;break;case"value":f=ft;break;case"defaultValue":T=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(s(137,n));break;default:Fe(e,n,o,ft,a,null)}}_i(e,f,T,F,tt,x,u,!1);return;case"select":he("invalid",e),o=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":x=T;break;case"multiple":o=T;default:Fe(e,n,u,T,a,null)}n=f,a=x,e.multiple=!!o,n!=null?Bi(e,!!o,n,!1):a!=null&&Bi(e,!!o,a,!0);return;case"textarea":he("invalid",e),f=u=o=null;for(x in a)if(a.hasOwnProperty(x)&&(T=a[x],T!=null))switch(x){case"value":o=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Fe(e,n,x,T,a,null)}Bd(e,o,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(o=a[F],o!=null))switch(F){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Fe(e,n,F,o,a,null)}return;case"dialog":he("beforetoggle",e),he("toggle",e),he("cancel",e),he("close",e);break;case"iframe":case"object":he("load",e);break;case"video":case"audio":for(o=0;o<Eo.length;o++)he(Eo[o],e);break;case"image":he("error",e),he("load",e);break;case"details":he("toggle",e);break;case"embed":case"source":case"link":he("error",e),he("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(o=a[tt],o!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(e,n,tt,o,a,null)}return;default:if(Xc(n)){for(ft in a)a.hasOwnProperty(ft)&&(o=a[ft],o!==void 0&&Uf(e,n,ft,o,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(o=a[T],o!=null&&Fe(e,n,T,o,a,null))}function Kx(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,T=null,F=null,tt=null,ft=null;for(lt in a){var _t=a[lt];if(a.hasOwnProperty(lt)&&_t!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":F=_t;default:o.hasOwnProperty(lt)||Fe(e,n,lt,null,o,_t)}}for(var et in o){var lt=o[et];if(_t=a[et],o.hasOwnProperty(et)&&(lt!=null||_t!=null))switch(et){case"type":f=lt;break;case"name":u=lt;break;case"checked":tt=lt;break;case"defaultChecked":ft=lt;break;case"value":x=lt;break;case"defaultValue":T=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==_t&&Fe(e,n,et,lt,o,_t)}}Cn(e,x,T,F,tt,ft,f,u);return;case"select":lt=x=T=et=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":lt=F;default:o.hasOwnProperty(f)||Fe(e,n,f,null,o,F)}for(u in o)if(f=o[u],F=a[u],o.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":et=f;break;case"defaultValue":T=f;break;case"multiple":x=f;default:f!==F&&Fe(e,n,u,f,o,F)}n=T,a=x,o=lt,et!=null?Bi(e,!!a,et,!1):!!o!=!!a&&(n!=null?Bi(e,!!a,n,!0):Bi(e,!!a,a?[]:"",!1));return;case"textarea":lt=et=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!o.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Fe(e,n,T,null,o,u)}for(x in o)if(u=o[x],f=a[x],o.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":et=u;break;case"defaultValue":lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Fe(e,n,x,u,o,f)}Pd(e,et,lt);return;case"option":for(var Ft in a)if(et=a[Ft],a.hasOwnProperty(Ft)&&et!=null&&!o.hasOwnProperty(Ft))switch(Ft){case"selected":e.selected=!1;break;default:Fe(e,n,Ft,null,o,et)}for(F in o)if(et=o[F],lt=a[F],o.hasOwnProperty(F)&&et!==lt&&(et!=null||lt!=null))switch(F){case"selected":e.selected=et&&typeof et!="function"&&typeof et!="symbol";break;default:Fe(e,n,F,et,o,lt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)et=a[Kt],a.hasOwnProperty(Kt)&&et!=null&&!o.hasOwnProperty(Kt)&&Fe(e,n,Kt,null,o,et);for(tt in o)if(et=o[tt],lt=a[tt],o.hasOwnProperty(tt)&&et!==lt&&(et!=null||lt!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:Fe(e,n,tt,et,o,lt)}return;default:if(Xc(n)){for(var Ie in a)et=a[Ie],a.hasOwnProperty(Ie)&&et!==void 0&&!o.hasOwnProperty(Ie)&&Uf(e,n,Ie,void 0,o,et);for(ft in o)et=o[ft],lt=a[ft],!o.hasOwnProperty(ft)||et===lt||et===void 0&&lt===void 0||Uf(e,n,ft,et,o,lt);return}}for(var Y in a)et=a[Y],a.hasOwnProperty(Y)&&et!=null&&!o.hasOwnProperty(Y)&&Fe(e,n,Y,null,o,et);for(_t in o)et=o[_t],lt=a[_t],!o.hasOwnProperty(_t)||et===lt||et==null&&lt==null||Fe(e,n,_t,et,o,lt)}function Hg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Qx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,x=u.initiatorType,T=u.duration;if(f&&T&&Hg(x)){for(x=0,T=u.responseEnd,o+=1;o<a.length;o++){var F=a[o],tt=F.startTime;if(tt>T)break;var ft=F.transferSize,_t=F.initiatorType;ft&&Hg(_t)&&(F=F.responseEnd,x+=ft*(F<T?1:(T-tt)/(F-tt)))}if(--o,n+=8*(f+x)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Lf=null,Nf=null;function kl(e){return e.nodeType===9?e:e.ownerDocument}function Gg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Vg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Of(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var zf=null;function Jx(){var e=window.event;return e&&e.type==="popstate"?e===zf?!1:(zf=e,!0):(zf=null,!1)}var kg=typeof setTimeout=="function"?setTimeout:void 0,$x=typeof clearTimeout=="function"?clearTimeout:void 0,Xg=typeof Promise=="function"?Promise:void 0,ty=typeof queueMicrotask=="function"?queueMicrotask:typeof Xg<"u"?function(e){return Xg.resolve(null).then(e).catch(ey)}:kg;function ey(e){setTimeout(function(){throw e})}function La(e){return e==="head"}function Wg(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),lr(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")To(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,To(a);for(var f=a.firstChild;f;){var x=f.nextSibling,T=f.nodeName;f[X]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&To(e.ownerDocument.body);a=u}while(a);lr(n)}function jg(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function Pf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Pf(a),ot(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function ny(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[X])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=ui(e.nextSibling),e===null)break}return null}function iy(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ui(e.nextSibling),e===null))return null;return e}function qg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ui(e.nextSibling),e===null))return null;return e}function Bf(e){return e.data==="$?"||e.data==="$~"}function Ff(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ay(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function ui(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var If=null;function Yg(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return ui(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Zg(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function Kg(e,n,a){switch(n=kl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function To(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ot(e)}var fi=new Map,Qg=new Set;function Xl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ta=Q.d;Q.d={f:sy,r:ry,D:oy,C:ly,L:cy,m:uy,X:hy,S:fy,M:dy};function sy(){var e=ta.f(),n=zl();return e||n}function ry(e){var n=W(e);n!==null&&n.tag===5&&n.type==="form"?pm(n):ta.r(e)}var sr=typeof document>"u"?null:document;function Jg(e,n,a){var o=sr;if(o&&typeof n=="string"&&n){var u=pn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Qg.has(u)||(Qg.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),bn(n,"link",e),Dt(n),o.head.appendChild(n)))}}function oy(e){ta.D(e),Jg("dns-prefetch",e,null)}function ly(e,n){ta.C(e,n),Jg("preconnect",e,n)}function cy(e,n,a){ta.L(e,n,a);var o=sr;if(o&&e&&n){var u='link[rel="preload"][as="'+pn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+pn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+pn(a.imageSizes)+'"]')):u+='[href="'+pn(e)+'"]';var f=u;switch(n){case"style":f=rr(e);break;case"script":f=or(e)}fi.has(f)||(e=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),fi.set(f,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(Ao(f))||n==="script"&&o.querySelector(Ro(f))||(n=o.createElement("link"),bn(n,"link",e),Dt(n),o.head.appendChild(n)))}}function uy(e,n){ta.m(e,n);var a=sr;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+pn(o)+'"][href="'+pn(e)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=or(e)}if(!fi.has(f)&&(e=_({rel:"modulepreload",href:e},n),fi.set(f,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ro(f)))return}o=a.createElement("link"),bn(o,"link",e),Dt(o),a.head.appendChild(o)}}}function fy(e,n,a){ta.S(e,n,a);var o=sr;if(o&&e){var u=wt(o).hoistableStyles,f=rr(e);n=n||"default";var x=u.get(f);if(!x){var T={loading:0,preload:null};if(x=o.querySelector(Ao(f)))T.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":n},a),(a=fi.get(f))&&Hf(e,a);var F=x=o.createElement("link");Dt(F),bn(F,"link",e),F._p=new Promise(function(tt,ft){F.onload=tt,F.onerror=ft}),F.addEventListener("load",function(){T.loading|=1}),F.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Wl(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:T},u.set(f,x)}}}function hy(e,n){ta.X(e,n);var a=sr;if(a&&e){var o=wt(a).hoistableScripts,u=or(e),f=o.get(u);f||(f=a.querySelector(Ro(u)),f||(e=_({src:e,async:!0},n),(n=fi.get(u))&&Gf(e,n),f=a.createElement("script"),Dt(f),bn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function dy(e,n){ta.M(e,n);var a=sr;if(a&&e){var o=wt(a).hoistableScripts,u=or(e),f=o.get(u);f||(f=a.querySelector(Ro(u)),f||(e=_({src:e,async:!0,type:"module"},n),(n=fi.get(u))&&Gf(e,n),f=a.createElement("script"),Dt(f),bn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function $g(e,n,a,o){var u=(u=Et.current)?Xl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=rr(a.href),a=wt(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=rr(a.href);var f=wt(u).hoistableStyles,x=f.get(e);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,x),(f=u.querySelector(Ao(e)))&&!f._p&&(x.instance=f,x.state.loading=5),fi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},fi.set(e,a),f||py(u,e,a,x.state))),n&&o===null)throw Error(s(528,""));return x}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=or(a),a=wt(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function rr(e){return'href="'+pn(e)+'"'}function Ao(e){return'link[rel="stylesheet"]['+e+"]"}function t0(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function py(e,n,a,o){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=e.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),bn(n,"link",a),Dt(n),e.head.appendChild(n))}function or(e){return'[src="'+pn(e)+'"]'}function Ro(e){return"script[async]"+e}function e0(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+pn(a.href)+'"]');if(o)return n.instance=o,Dt(o),o;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Dt(o),bn(o,"style",u),Wl(o,a.precedence,e),n.instance=o;case"stylesheet":u=rr(a.href);var f=e.querySelector(Ao(u));if(f)return n.state.loading|=4,n.instance=f,Dt(f),f;o=t0(a),(u=fi.get(u))&&Hf(o,u),f=(e.ownerDocument||e).createElement("link"),Dt(f);var x=f;return x._p=new Promise(function(T,F){x.onload=T,x.onerror=F}),bn(f,"link",o),n.state.loading|=4,Wl(f,a.precedence,e),n.instance=f;case"script":return f=or(a.src),(u=e.querySelector(Ro(f)))?(n.instance=u,Dt(u),u):(o=a,(u=fi.get(f))&&(o=_({},a),Gf(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),Dt(u),bn(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Wl(o,a.precedence,e));return n.instance}function Wl(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,x=0;x<o.length;x++){var T=o[x];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Hf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Gf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var jl=null;function n0(e,n,a){if(jl===null){var o=new Map,u=jl=new Map;u.set(a,o)}else u=jl,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[X]||f[Ye]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=e+x;var T=o.get(x);T?T.push(f):o.set(x,[f])}}return o}function i0(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function my(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function a0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function gy(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=rr(o.href),f=n.querySelector(Ao(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ql.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Dt(f);return}f=n.ownerDocument||n,o=t0(o),(u=fi.get(u))&&Hf(o,u),f=f.createElement("link"),Dt(f);var x=f;x._p=new Promise(function(T,F){x.onload=T,x.onerror=F}),bn(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=ql.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Vf=0;function _y(e,n){return e.stylesheets&&e.count===0&&Zl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&Zl(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Vf===0&&(Vf=62500*Qx());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Zl(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Vf?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function ql(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Zl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yl=null;function Zl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yl=new Map,n.forEach(vy,e),Yl=null,ql.call(e))}function vy(e,n){if(!(n.state.loading&4)){var a=Yl.get(e);if(a)var o=a.get(null);else{a=new Map,Yl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),o=x)}o&&a.set(null,o)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||o,f===o&&a.set(null,u),a.set(x,u),this.count++,o=ql.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Co={$$typeof:L,Provider:null,Consumer:null,_currentValue:K,_currentValue2:K,_threadCount:0};function xy(e,n,a,o,u,f,x,T,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Se(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Se(0),this.hiddenUpdates=Se(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function s0(e,n,a,o,u,f,x,T,F,tt,ft,_t){return e=new xy(e,n,a,x,F,tt,ft,_t,T),n=1,f===!0&&(n|=24),f=qn(3,null,null,n),e.current=f,f.stateNode=e,n=yu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},bu(f),e}function r0(e){return e?(e=Fs,e):Fs}function o0(e,n,a,o,u,f){u=r0(u),o.context===null?o.context=u:o.pendingContext=u,o=Sa(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=Ma(e,o,n),a!==null&&(Hn(a,e,n),so(a,e,n))}function l0(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function kf(e,n){l0(e,n),(e=e.alternate)&&l0(e,n)}function c0(e){if(e.tag===13||e.tag===31){var n=es(e,67108864);n!==null&&Hn(n,e,67108864),kf(e,67108864)}}function u0(e){if(e.tag===13||e.tag===31){var n=Jn();n=Ka(n);var a=es(e,n);a!==null&&Hn(a,e,n),kf(e,n)}}var Kl=!0;function yy(e,n,a,o){var u=P.T;P.T=null;var f=Q.p;try{Q.p=2,Xf(e,n,a,o)}finally{Q.p=f,P.T=u}}function Sy(e,n,a,o){var u=P.T;P.T=null;var f=Q.p;try{Q.p=8,Xf(e,n,a,o)}finally{Q.p=f,P.T=u}}function Xf(e,n,a,o){if(Kl){var u=Wf(o);if(u===null)Df(e,n,o,Ql,a),h0(e,o);else if(Ey(u,e,n,a,o))o.stopPropagation();else if(h0(e,o),n&4&&-1<My.indexOf(e)){for(;u!==null;){var f=W(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Ct(f.pendingLanes);if(x!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;x;){var F=1<<31-Jt(x);T.entanglements[1]|=F,x&=~F}Ui(f),(Re&6)===0&&(Nl=dt()+500,Mo(0))}}break;case 31:case 13:T=es(f,2),T!==null&&Hn(T,f,2),zl(),kf(f,2)}if(f=Wf(o),f===null&&Df(e,n,o,Ql,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else Df(e,n,o,null,a)}}function Wf(e){return e=jc(e),jf(e)}var Ql=null;function jf(e){if(Ql=null,e=st(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Ql=e,null}function f0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Mt()){case gt:return 2;case Xt:return 8;case Ut:case zt:return 32;case me:return 268435456;default:return 32}default:return 32}}var qf=!1,Na=null,Oa=null,za=null,wo=new Map,Do=new Map,Pa=[],My="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function h0(e,n){switch(e){case"focusin":case"focusout":Na=null;break;case"dragenter":case"dragleave":Oa=null;break;case"mouseover":case"mouseout":za=null;break;case"pointerover":case"pointerout":wo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Do.delete(n.pointerId)}}function Uo(e,n,a,o,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=W(n),n!==null&&c0(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function Ey(e,n,a,o,u){switch(n){case"focusin":return Na=Uo(Na,e,n,a,o,u),!0;case"dragenter":return Oa=Uo(Oa,e,n,a,o,u),!0;case"mouseover":return za=Uo(za,e,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return wo.set(f,Uo(wo.get(f)||null,e,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,Do.set(f,Uo(Do.get(f)||null,e,n,a,o,u)),!0}return!1}function d0(e){var n=st(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Qa(e.priority,function(){u0(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Qa(e.priority,function(){u0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Jl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Wf(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);Wc=o,a.target.dispatchEvent(o),Wc=null}else return n=W(a),n!==null&&c0(n),e.blockedOn=a,!1;n.shift()}return!0}function p0(e,n,a){Jl(e)&&a.delete(n)}function by(){qf=!1,Na!==null&&Jl(Na)&&(Na=null),Oa!==null&&Jl(Oa)&&(Oa=null),za!==null&&Jl(za)&&(za=null),wo.forEach(p0),Do.forEach(p0)}function $l(e,n){e.blockedOn===n&&(e.blockedOn=null,qf||(qf=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,by)))}var tc=null;function m0(e){tc!==e&&(tc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){tc===e&&(tc=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(jf(o||a)===null)continue;break}var f=W(a);f!==null&&(e.splice(n,3),n-=3,Xu(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function lr(e){function n(F){return $l(F,e)}Na!==null&&$l(Na,e),Oa!==null&&$l(Oa,e),za!==null&&$l(za,e),wo.forEach(n),Do.forEach(n);for(var a=0;a<Pa.length;a++){var o=Pa[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Pa.length&&(a=Pa[0],a.blockedOn===null);)d0(a),a.blockedOn===null&&Pa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],x=u[xn]||null;if(typeof f=="function")x||m0(a);else if(x){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[xn]||null)T=x.formAction;else if(jf(u)!==null)continue}else T=x.action;typeof T=="function"?a[o+1]=T:(a.splice(o,3),o-=3),m0(a)}}}function g0(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Yf(e){this._internalRoot=e}ec.prototype.render=Yf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Jn();o0(a,o,e,n,null,null)},ec.prototype.unmount=Yf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;o0(e.current,2,null,e,null,null),zl(),n[Pi]=null}};function ec(e){this._internalRoot=e}ec.prototype.unstable_scheduleHydration=function(e){if(e){var n=Vr();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Pa.length&&n!==0&&n<Pa[a].priority;a++);Pa.splice(a,0,e),a===0&&d0(e)}};var _0=t.version;if(_0!=="19.2.5")throw Error(s(527,_0,"19.2.5"));Q.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var Ty={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nc.isDisabled&&nc.supportsFiber)try{Yt=nc.inject(Ty),Wt=nc}catch{}}return No.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",u=bm,f=Tm,x=Am;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=s0(e,1,!1,null,null,a,o,null,u,f,x,g0),e[Pi]=n.current,wf(e),new Yf(n)},No.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,u="",f=bm,x=Tm,T=Am,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=s0(e,1,!0,n,a??null,o,u,F,f,x,T,g0),n.context=r0(null),a=n.current,o=Jn(),o=Ka(o),u=Sa(o),u.callback=null,Ma(a,u,o),a=o,n.current.lanes=a,vn(n,a),Ui(n),e[Pi]=n.current,wf(e),new ec(n)},No.version="19.2.5",No}var R0;function Py(){if(R0)return Qf.exports;R0=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Qf.exports=zy(),Qf.exports}var By=Py();const Fy=I_(By);function Iy(){return N.jsx("header",{className:"header",children:N.jsxs("div",{className:"header-content",children:[N.jsxs("div",{className:"logo",children:[N.jsx("h1",{children:"DELBY AI"}),N.jsx("p",{className:"tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]}),N.jsxs("div",{className:"title-section",children:[N.jsx("h2",{children:"Pedestrian Intent Prediction Demo"}),N.jsx("p",{className:"subtitle",children:"Multimodal Fusion for Urban Crossing Behavior"})]}),N.jsxs("div",{className:"status-indicator active",children:[N.jsx("span",{className:"status-dot"}),"System Active"]})]})})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ed="170",Hy=0,C0=1,Gy=2,H_=1,Vy=2,ra=3,Ya=0,Xn=1,kn=2,ja=0,br=1,w0=2,D0=3,U0=4,ky=5,Ms=100,Xy=101,Wy=102,jy=103,qy=104,Yy=200,Zy=201,Ky=202,Qy=203,Oh=204,zh=205,Jy=206,$y=207,tS=208,eS=209,nS=210,iS=211,aS=212,sS=213,rS=214,Ph=0,Bh=1,Fh=2,Cr=3,Ih=4,Hh=5,Gh=6,Vh=7,G_=0,oS=1,lS=2,qa=0,cS=1,uS=2,fS=3,hS=4,dS=5,pS=6,mS=7,V_=300,wr=301,Dr=302,kh=303,Xh=304,Ic=306,Wh=1e3,bs=1001,jh=1002,Ai=1003,gS=1004,ic=1005,Ni=1006,eh=1007,Ts=1008,ua=1009,k_=1010,X_=1011,Vo=1012,bd=1013,Rs=1014,oa=1015,ko=1016,Td=1017,Ad=1018,Ur=1020,W_=35902,j_=1021,q_=1022,Ti=1023,Y_=1024,Z_=1025,Tr=1026,Lr=1027,K_=1028,Rd=1029,Q_=1030,Cd=1031,wd=1033,wc=33776,Dc=33777,Uc=33778,Lc=33779,qh=35840,Yh=35841,Zh=35842,Kh=35843,Qh=36196,Jh=37492,$h=37496,td=37808,ed=37809,nd=37810,id=37811,ad=37812,sd=37813,rd=37814,od=37815,ld=37816,cd=37817,ud=37818,fd=37819,hd=37820,dd=37821,Nc=36492,pd=36494,md=36495,J_=36283,gd=36284,_d=36285,vd=36286,_S=3200,vS=3201,xS=0,yS=1,Xa="",di="srgb",Or="srgb-linear",Hc="linear",He="srgb",cr=7680,L0=519,SS=512,MS=513,ES=514,$_=515,bS=516,TS=517,AS=518,RS=519,N0=35044,O0="300 es",la=2e3,zc=2001;class zr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nh=Math.PI/180,xd=180/Math.PI;function Xo(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Dn[r&255]+Dn[r>>8&255]+Dn[r>>16&255]+Dn[r>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[i&63|128]+Dn[i>>8&255]+"-"+Dn[i>>16&255]+Dn[i>>24&255]+Dn[s&255]+Dn[s>>8&255]+Dn[s>>16&255]+Dn[s>>24&255]).toLowerCase()}function Vn(r,t,i){return Math.max(t,Math.min(i,r))}function CS(r,t){return(r%t+t)%t}function ih(r,t,i){return(1-i)*r+i*t}function Oo(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Gn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class we{constructor(t=0,i=0){we.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Vn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,i,s,l,c,h,d,p,m){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m)}set(t,i,s,l,c,h,d,p,m){const g=this.elements;return g[0]=t,g[1]=l,g[2]=d,g[3]=i,g[4]=c,g[5]=p,g[6]=s,g[7]=h,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],g=s[4],_=s[7],y=s[2],S=s[5],E=s[8],b=l[0],M=l[3],v=l[6],B=l[1],L=l[4],w=l[7],q=l[2],I=l[5],O=l[8];return c[0]=h*b+d*B+p*q,c[3]=h*M+d*L+p*I,c[6]=h*v+d*w+p*O,c[1]=m*b+g*B+_*q,c[4]=m*M+g*L+_*I,c[7]=m*v+g*w+_*O,c[2]=y*b+S*B+E*q,c[5]=y*M+S*L+E*I,c[8]=y*v+S*w+E*O,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8];return i*h*g-i*d*m-s*c*g+s*d*p+l*c*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8],_=g*h-d*m,y=d*p-g*c,S=m*c-h*p,E=i*_+s*y+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=_*b,t[1]=(l*m-g*s)*b,t[2]=(d*s-l*h)*b,t[3]=y*b,t[4]=(g*i-l*p)*b,t[5]=(l*c-d*i)*b,t[6]=S*b,t[7]=(s*p-m*i)*b,t[8]=(h*i-s*c)*b,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(ah.makeScale(t,i)),this}rotate(t){return this.premultiply(ah.makeRotation(-t)),this}translate(t,i){return this.premultiply(ah.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ah=new oe;function tv(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Pc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function wS(){const r=Pc("canvas");return r.style.display="block",r}const z0={};function Ho(r){r in z0||(z0[r]=!0,console.warn(r))}function DS(r,t,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function US(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function LS(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ee={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(r,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===He&&(r.r=ca(r.r),r.g=ca(r.g),r.b=ca(r.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===He&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xa?Hc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,i){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ca(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ar(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const P0=[.64,.33,.3,.6,.15,.06],B0=[.2126,.7152,.0722],F0=[.3127,.329],I0=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H0=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[Or]:{primaries:P0,whitePoint:F0,transfer:Hc,toXYZ:I0,fromXYZ:H0,luminanceCoefficients:B0,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:P0,whitePoint:F0,transfer:He,toXYZ:I0,fromXYZ:H0,luminanceCoefficients:B0,outputColorSpaceConfig:{drawingBufferColorSpace:di}}});let ur;class NS{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ur===void 0&&(ur=Pc("canvas")),ur.width=t.width,ur.height=t.height;const s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ur}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Pc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=ca(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ca(i[s]/255)*255):i[s]=ca(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let OS=0;class ev{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:OS++}),this.uuid=Xo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(sh(l[h].image)):c.push(sh(l[h]))}else c=sh(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function sh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?NS.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zS=0;class Wn extends zr{constructor(t=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=bs,l=bs,c=Ni,h=Ts,d=Ti,p=ua,m=Wn.DEFAULT_ANISOTROPY,g=Xa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zS++}),this.uuid=Xo(),this.name="",this.source=new ev(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==V_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wh:t.x=t.x-Math.floor(t.x);break;case bs:t.x=t.x<0?0:1;break;case jh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wh:t.y=t.y-Math.floor(t.y);break;case bs:t.y=t.y<0?0:1;break;case jh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=V_;Wn.DEFAULT_ANISOTROPY=1;class Qe{constructor(t=0,i=0,s=0,l=1){Qe.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],g=p[4],_=p[8],y=p[1],S=p[5],E=p[9],b=p[2],M=p[6],v=p[10];if(Math.abs(g-y)<.01&&Math.abs(_-b)<.01&&Math.abs(E-M)<.01){if(Math.abs(g+y)<.1&&Math.abs(_+b)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,w=(S+1)/2,q=(v+1)/2,I=(g+y)/4,O=(_+b)/4,V=(E+M)/4;return L>w&&L>q?L<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(L),l=I/s,c=O/s):w>q?w<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),s=I/l,c=V/l):q<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(q),s=O/c,l=V/c),this.set(s,l,c,i),this}let B=Math.sqrt((M-E)*(M-E)+(_-b)*(_-b)+(y-g)*(y-g));return Math.abs(B)<.001&&(B=1),this.x=(M-E)/B,this.y=(_-b)/B,this.z=(y-g)/B,this.w=Math.acos((m+S+v-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class PS extends zr{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Qe(0,0,t,i),this.scissorTest=!1,this.viewport=new Qe(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,l=t.textures.length;s<l;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new ev(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cs extends PS{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class nv extends Wn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class BS extends Wn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wo{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],g=s[l+2],_=s[l+3];const y=c[h+0],S=c[h+1],E=c[h+2],b=c[h+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=g,t[i+3]=_;return}if(d===1){t[i+0]=y,t[i+1]=S,t[i+2]=E,t[i+3]=b;return}if(_!==b||p!==y||m!==S||g!==E){let M=1-d;const v=p*y+m*S+g*E+_*b,B=v>=0?1:-1,L=1-v*v;if(L>Number.EPSILON){const q=Math.sqrt(L),I=Math.atan2(q,v*B);M=Math.sin(M*I)/q,d=Math.sin(d*I)/q}const w=d*B;if(p=p*M+y*w,m=m*M+S*w,g=g*M+E*w,_=_*M+b*w,M===1-d){const q=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=q,m*=q,g*=q,_*=q}}t[i]=p,t[i+1]=m,t[i+2]=g,t[i+3]=_}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],g=s[l+3],_=c[h],y=c[h+1],S=c[h+2],E=c[h+3];return t[i]=d*E+g*_+p*S-m*y,t[i+1]=p*E+g*y+m*_-d*S,t[i+2]=m*E+g*S+d*y-p*_,t[i+3]=g*E-d*_-p*y-m*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),g=d(l/2),_=d(c/2),y=p(s/2),S=p(l/2),E=p(c/2);switch(h){case"XYZ":this._x=y*g*_+m*S*E,this._y=m*S*_-y*g*E,this._z=m*g*E+y*S*_,this._w=m*g*_-y*S*E;break;case"YXZ":this._x=y*g*_+m*S*E,this._y=m*S*_-y*g*E,this._z=m*g*E-y*S*_,this._w=m*g*_+y*S*E;break;case"ZXY":this._x=y*g*_-m*S*E,this._y=m*S*_+y*g*E,this._z=m*g*E+y*S*_,this._w=m*g*_-y*S*E;break;case"ZYX":this._x=y*g*_-m*S*E,this._y=m*S*_+y*g*E,this._z=m*g*E-y*S*_,this._w=m*g*_+y*S*E;break;case"YZX":this._x=y*g*_+m*S*E,this._y=m*S*_+y*g*E,this._z=m*g*E-y*S*_,this._w=m*g*_-y*S*E;break;case"XZY":this._x=y*g*_-m*S*E,this._y=m*S*_-y*g*E,this._z=m*g*E+y*S*_,this._w=m*g*_+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],g=i[6],_=i[10],y=s+d+_;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(g-p)*S,this._y=(c-m)*S,this._z=(h-l)*S}else if(s>d&&s>_){const S=2*Math.sqrt(1+s-d-_);this._w=(g-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+m)/S}else if(d>_){const S=2*Math.sqrt(1+d-s-_);this._w=(c-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+_-s-d);this._w=(h-l)/S,this._x=(c+m)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vn(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,p=i._y,m=i._z,g=i._w;return this._x=s*g+h*d+l*m-c*p,this._y=l*g+h*p+c*d-s*m,this._z=c*g+h*m+s*p-l*d,this._w=h*g-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*t._w+s*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,d),_=Math.sin((1-i)*g)/m,y=Math.sin(i*g)/m;return this._w=h*_+this._w*y,this._x=s*_+this._x*y,this._y=l*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(t=0,i=0,s=0){J.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(G0.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(G0.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),g=2*(d*i-c*l),_=2*(c*s-h*i);return this.x=i+p*m+h*_-d*g,this.y=s+p*g+d*m-c*_,this.z=l+p*_+c*g-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Vn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rh=new J,G0=new Wo;class jo{constructor(t=new J(1/0,1/0,1/0),i=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Si.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Si.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Si.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,Si):Si.fromBufferAttribute(c,h),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ac.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ac.copy(s.boundingBox)),ac.applyMatrix4(t.matrixWorld),this.union(ac)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zo),sc.subVectors(this.max,zo),fr.subVectors(t.a,zo),hr.subVectors(t.b,zo),dr.subVectors(t.c,zo),Fa.subVectors(hr,fr),Ia.subVectors(dr,hr),ps.subVectors(fr,dr);let i=[0,-Fa.z,Fa.y,0,-Ia.z,Ia.y,0,-ps.z,ps.y,Fa.z,0,-Fa.x,Ia.z,0,-Ia.x,ps.z,0,-ps.x,-Fa.y,Fa.x,0,-Ia.y,Ia.x,0,-ps.y,ps.x,0];return!oh(i,fr,hr,dr,sc)||(i=[1,0,0,0,1,0,0,0,1],!oh(i,fr,hr,dr,sc))?!1:(rc.crossVectors(Fa,Ia),i=[rc.x,rc.y,rc.z],oh(i,fr,hr,dr,sc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ea),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ea=[new J,new J,new J,new J,new J,new J,new J,new J],Si=new J,ac=new jo,fr=new J,hr=new J,dr=new J,Fa=new J,Ia=new J,ps=new J,zo=new J,sc=new J,rc=new J,ms=new J;function oh(r,t,i,s,l){for(let c=0,h=r.length-3;c<=h;c+=3){ms.fromArray(r,c);const d=l.x*Math.abs(ms.x)+l.y*Math.abs(ms.y)+l.z*Math.abs(ms.z),p=t.dot(ms),m=i.dot(ms),g=s.dot(ms);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const FS=new jo,Po=new J,lh=new J;class qo{constructor(t=new J,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):FS.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);const i=Po.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Po,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(lh)),this.expandByPoint(Po.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const na=new J,ch=new J,oc=new J,Ha=new J,uh=new J,lc=new J,fh=new J;class Dd{constructor(t=new J,i=new J(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,na)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=na.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(na.copy(this.origin).addScaledVector(this.direction,i),na.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){ch.copy(t).add(i).multiplyScalar(.5),oc.copy(i).sub(t).normalize(),Ha.copy(this.origin).sub(ch);const c=t.distanceTo(i)*.5,h=-this.direction.dot(oc),d=Ha.dot(this.direction),p=-Ha.dot(oc),m=Ha.lengthSq(),g=Math.abs(1-h*h);let _,y,S,E;if(g>0)if(_=h*p-d,y=h*d-p,E=c*g,_>=0)if(y>=-E)if(y<=E){const b=1/g;_*=b,y*=b,S=_*(_+h*y+2*d)+y*(h*_+y+2*p)+m}else y=c,_=Math.max(0,-(h*y+d)),S=-_*_+y*(y+2*p)+m;else y=-c,_=Math.max(0,-(h*y+d)),S=-_*_+y*(y+2*p)+m;else y<=-E?(_=Math.max(0,-(-h*c+d)),y=_>0?-c:Math.min(Math.max(-c,-p),c),S=-_*_+y*(y+2*p)+m):y<=E?(_=0,y=Math.min(Math.max(-c,-p),c),S=y*(y+2*p)+m):(_=Math.max(0,-(h*c+d)),y=_>0?c:Math.min(Math.max(-c,-p),c),S=-_*_+y*(y+2*p)+m);else y=h>0?-c:c,_=Math.max(0,-(h*y+d)),S=-_*_+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(ch).addScaledVector(oc,y),S}intersectSphere(t,i){na.subVectors(t.center,this.origin);const s=na.dot(this.direction),l=na.dot(na)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,y=this.origin;return m>=0?(s=(t.min.x-y.x)*m,l=(t.max.x-y.x)*m):(s=(t.max.x-y.x)*m,l=(t.min.x-y.x)*m),g>=0?(c=(t.min.y-y.y)*g,h=(t.max.y-y.y)*g):(c=(t.max.y-y.y)*g,h=(t.min.y-y.y)*g),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),_>=0?(d=(t.min.z-y.z)*_,p=(t.max.z-y.z)*_):(d=(t.max.z-y.z)*_,p=(t.min.z-y.z)*_),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,na)!==null}intersectTriangle(t,i,s,l,c){uh.subVectors(i,t),lc.subVectors(s,t),fh.crossVectors(uh,lc);let h=this.direction.dot(fh),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Ha.subVectors(this.origin,t);const p=d*this.direction.dot(lc.crossVectors(Ha,lc));if(p<0)return null;const m=d*this.direction.dot(uh.cross(Ha));if(m<0||p+m>h)return null;const g=-d*Ha.dot(fh);return g<0?null:this.at(g/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(t,i,s,l,c,h,d,p,m,g,_,y,S,E,b,M){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m,g,_,y,S,E,b,M)}set(t,i,s,l,c,h,d,p,m,g,_,y,S,E,b,M){const v=this.elements;return v[0]=t,v[4]=i,v[8]=s,v[12]=l,v[1]=c,v[5]=h,v[9]=d,v[13]=p,v[2]=m,v[6]=g,v[10]=_,v[14]=y,v[3]=S,v[7]=E,v[11]=b,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/pr.setFromMatrixColumn(t,0).length(),c=1/pr.setFromMatrixColumn(t,1).length(),h=1/pr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),_=Math.sin(c);if(t.order==="XYZ"){const y=h*g,S=h*_,E=d*g,b=d*_;i[0]=p*g,i[4]=-p*_,i[8]=m,i[1]=S+E*m,i[5]=y-b*m,i[9]=-d*p,i[2]=b-y*m,i[6]=E+S*m,i[10]=h*p}else if(t.order==="YXZ"){const y=p*g,S=p*_,E=m*g,b=m*_;i[0]=y+b*d,i[4]=E*d-S,i[8]=h*m,i[1]=h*_,i[5]=h*g,i[9]=-d,i[2]=S*d-E,i[6]=b+y*d,i[10]=h*p}else if(t.order==="ZXY"){const y=p*g,S=p*_,E=m*g,b=m*_;i[0]=y-b*d,i[4]=-h*_,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*g,i[9]=b-y*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const y=h*g,S=h*_,E=d*g,b=d*_;i[0]=p*g,i[4]=E*m-S,i[8]=y*m+b,i[1]=p*_,i[5]=b*m+y,i[9]=S*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const y=h*p,S=h*m,E=d*p,b=d*m;i[0]=p*g,i[4]=b-y*_,i[8]=E*_+S,i[1]=_,i[5]=h*g,i[9]=-d*g,i[2]=-m*g,i[6]=S*_+E,i[10]=y-b*_}else if(t.order==="XZY"){const y=h*p,S=h*m,E=d*p,b=d*m;i[0]=p*g,i[4]=-_,i[8]=m*g,i[1]=y*_+b,i[5]=h*g,i[9]=S*_-E,i[2]=E*_-S,i[6]=d*g,i[10]=b*_+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(IS,t,HS)}lookAt(t,i,s){const l=this.elements;return $n.subVectors(t,i),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Ga.crossVectors(s,$n),Ga.lengthSq()===0&&(Math.abs(s.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Ga.crossVectors(s,$n)),Ga.normalize(),cc.crossVectors($n,Ga),l[0]=Ga.x,l[4]=cc.x,l[8]=$n.x,l[1]=Ga.y,l[5]=cc.y,l[9]=$n.y,l[2]=Ga.z,l[6]=cc.z,l[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],g=s[1],_=s[5],y=s[9],S=s[13],E=s[2],b=s[6],M=s[10],v=s[14],B=s[3],L=s[7],w=s[11],q=s[15],I=l[0],O=l[4],V=l[8],D=l[12],C=l[1],H=l[5],it=l[9],rt=l[13],ht=l[2],mt=l[6],P=l[10],Q=l[14],K=l[3],St=l[7],bt=l[11],z=l[15];return c[0]=h*I+d*C+p*ht+m*K,c[4]=h*O+d*H+p*mt+m*St,c[8]=h*V+d*it+p*P+m*bt,c[12]=h*D+d*rt+p*Q+m*z,c[1]=g*I+_*C+y*ht+S*K,c[5]=g*O+_*H+y*mt+S*St,c[9]=g*V+_*it+y*P+S*bt,c[13]=g*D+_*rt+y*Q+S*z,c[2]=E*I+b*C+M*ht+v*K,c[6]=E*O+b*H+M*mt+v*St,c[10]=E*V+b*it+M*P+v*bt,c[14]=E*D+b*rt+M*Q+v*z,c[3]=B*I+L*C+w*ht+q*K,c[7]=B*O+L*H+w*mt+q*St,c[11]=B*V+L*it+w*P+q*bt,c[15]=B*D+L*rt+w*Q+q*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],p=t[9],m=t[13],g=t[2],_=t[6],y=t[10],S=t[14],E=t[3],b=t[7],M=t[11],v=t[15];return E*(+c*p*_-l*m*_-c*d*y+s*m*y+l*d*S-s*p*S)+b*(+i*p*S-i*m*y+c*h*y-l*h*S+l*m*g-c*p*g)+M*(+i*m*_-i*d*S-c*h*_+s*h*S+c*d*g-s*m*g)+v*(-l*d*g-i*p*_+i*d*y+l*h*_-s*h*y+s*p*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],g=t[8],_=t[9],y=t[10],S=t[11],E=t[12],b=t[13],M=t[14],v=t[15],B=_*M*m-b*y*m+b*p*S-d*M*S-_*p*v+d*y*v,L=E*y*m-g*M*m-E*p*S+h*M*S+g*p*v-h*y*v,w=g*b*m-E*_*m+E*d*S-h*b*S-g*d*v+h*_*v,q=E*_*p-g*b*p-E*d*y+h*b*y+g*d*M-h*_*M,I=i*B+s*L+l*w+c*q;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return t[0]=B*O,t[1]=(b*y*c-_*M*c-b*l*S+s*M*S+_*l*v-s*y*v)*O,t[2]=(d*M*c-b*p*c+b*l*m-s*M*m-d*l*v+s*p*v)*O,t[3]=(_*p*c-d*y*c-_*l*m+s*y*m+d*l*S-s*p*S)*O,t[4]=L*O,t[5]=(g*M*c-E*y*c+E*l*S-i*M*S-g*l*v+i*y*v)*O,t[6]=(E*p*c-h*M*c-E*l*m+i*M*m+h*l*v-i*p*v)*O,t[7]=(h*y*c-g*p*c+g*l*m-i*y*m-h*l*S+i*p*S)*O,t[8]=w*O,t[9]=(E*_*c-g*b*c-E*s*S+i*b*S+g*s*v-i*_*v)*O,t[10]=(h*b*c-E*d*c+E*s*m-i*b*m-h*s*v+i*d*v)*O,t[11]=(g*d*c-h*_*c-g*s*m+i*_*m+h*s*S-i*d*S)*O,t[12]=q*O,t[13]=(g*b*l-E*_*l+E*s*y-i*b*y-g*s*M+i*_*M)*O,t[14]=(E*d*l-h*b*l-E*s*p+i*b*p+h*s*M-i*d*M)*O,t[15]=(h*_*l-g*d*l+g*s*p-i*_*p-h*s*y+i*d*y)*O,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,p=t.z,m=c*h,g=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,g*d+s,g*p-l*h,0,m*p-l*d,g*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,g=h+h,_=d+d,y=c*m,S=c*g,E=c*_,b=h*g,M=h*_,v=d*_,B=p*m,L=p*g,w=p*_,q=s.x,I=s.y,O=s.z;return l[0]=(1-(b+v))*q,l[1]=(S+w)*q,l[2]=(E-L)*q,l[3]=0,l[4]=(S-w)*I,l[5]=(1-(y+v))*I,l[6]=(M+B)*I,l[7]=0,l[8]=(E+L)*O,l[9]=(M-B)*O,l[10]=(1-(y+b))*O,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=pr.set(l[0],l[1],l[2]).length();const h=pr.set(l[4],l[5],l[6]).length(),d=pr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Mi.copy(this);const m=1/c,g=1/h,_=1/d;return Mi.elements[0]*=m,Mi.elements[1]*=m,Mi.elements[2]*=m,Mi.elements[4]*=g,Mi.elements[5]*=g,Mi.elements[6]*=g,Mi.elements[8]*=_,Mi.elements[9]*=_,Mi.elements[10]*=_,i.setFromRotationMatrix(Mi),s.x=c,s.y=h,s.z=d,this}makePerspective(t,i,s,l,c,h,d=la){const p=this.elements,m=2*c/(i-t),g=2*c/(s-l),_=(i+t)/(i-t),y=(s+l)/(s-l);let S,E;if(d===la)S=-(h+c)/(h-c),E=-2*h*c/(h-c);else if(d===zc)S=-h/(h-c),E=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=la){const p=this.elements,m=1/(i-t),g=1/(s-l),_=1/(h-c),y=(i+t)*m,S=(s+l)*g;let E,b;if(d===la)E=(h+c)*_,b=-2*_;else if(d===zc)E=c*_,b=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=b,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const pr=new J,Mi=new qe,IS=new J(0,0,0),HS=new J(1,1,1),Ga=new J,cc=new J,$n=new J,V0=new qe,k0=new Wo;class fa{constructor(t=0,i=0,s=0,l=fa.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],g=l[9],_=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Vn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Vn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Vn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Vn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return V0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(V0,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return k0.setFromEuler(this),this.setFromQuaternion(k0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fa.DEFAULT_ORDER="XYZ";class iv{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let GS=0;const X0=new J,mr=new Wo,ia=new qe,uc=new J,Bo=new J,VS=new J,kS=new Wo,W0=new J(1,0,0),j0=new J(0,1,0),q0=new J(0,0,1),Y0={type:"added"},XS={type:"removed"},gr={type:"childadded",child:null},hh={type:"childremoved",child:null};class fn extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:GS++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const t=new J,i=new fa,s=new Wo,l=new J(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new qe},normalMatrix:{value:new oe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new iv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return mr.setFromAxisAngle(t,i),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,i){return mr.setFromAxisAngle(t,i),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(W0,t)}rotateY(t){return this.rotateOnAxis(j0,t)}rotateZ(t){return this.rotateOnAxis(q0,t)}translateOnAxis(t,i){return X0.copy(t).applyQuaternion(this.quaternion),this.position.add(X0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(W0,t)}translateY(t){return this.translateOnAxis(j0,t)}translateZ(t){return this.translateOnAxis(q0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ia.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?uc.copy(t):uc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ia.lookAt(Bo,uc,this.up):ia.lookAt(uc,Bo,this.up),this.quaternion.setFromRotationMatrix(ia),l&&(ia.extractRotation(l.matrixWorld),mr.setFromRotationMatrix(ia),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Y0),gr.child=t,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(XS),hh.child=t,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ia.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ia.multiply(t.parent.matrixWorld)),t.applyMatrix4(ia),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Y0),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,t,VS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,kS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];c(t.shapes,_)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),g=h(t.images),_=h(t.shapes),y=h(t.skeletons),S=h(t.animations),E=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),_.length>0&&(s.shapes=_),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}fn.DEFAULT_UP=new J(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new J,aa=new J,dh=new J,sa=new J,_r=new J,vr=new J,Z0=new J,ph=new J,mh=new J,gh=new J,_h=new Qe,vh=new Qe,xh=new Qe;class bi{constructor(t=new J,i=new J,s=new J){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Ei.subVectors(t,i),l.cross(Ei);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Ei.subVectors(l,i),aa.subVectors(s,i),dh.subVectors(t,i);const h=Ei.dot(Ei),d=Ei.dot(aa),p=Ei.dot(dh),m=aa.dot(aa),g=aa.dot(dh),_=h*m-d*d;if(_===0)return c.set(0,0,0),null;const y=1/_,S=(m*p-d*g)*y,E=(h*g-d*p)*y;return c.set(1-S-E,E,S)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,sa)===null?!1:sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(t,i,s,l,c,h,d,p){return this.getBarycoord(t,i,s,l,sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,sa.x),p.addScaledVector(h,sa.y),p.addScaledVector(d,sa.z),p)}static getInterpolatedAttribute(t,i,s,l,c,h){return _h.setScalar(0),vh.setScalar(0),xh.setScalar(0),_h.fromBufferAttribute(t,i),vh.fromBufferAttribute(t,s),xh.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(_h,c.x),h.addScaledVector(vh,c.y),h.addScaledVector(xh,c.z),h}static isFrontFacing(t,i,s,l){return Ei.subVectors(s,i),aa.subVectors(t,i),Ei.cross(aa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),Ei.cross(aa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return bi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return bi.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;_r.subVectors(l,s),vr.subVectors(c,s),ph.subVectors(t,s);const p=_r.dot(ph),m=vr.dot(ph);if(p<=0&&m<=0)return i.copy(s);mh.subVectors(t,l);const g=_r.dot(mh),_=vr.dot(mh);if(g>=0&&_<=g)return i.copy(l);const y=p*_-g*m;if(y<=0&&p>=0&&g<=0)return h=p/(p-g),i.copy(s).addScaledVector(_r,h);gh.subVectors(t,c);const S=_r.dot(gh),E=vr.dot(gh);if(E>=0&&S<=E)return i.copy(c);const b=S*m-p*E;if(b<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(vr,d);const M=g*E-S*_;if(M<=0&&_-g>=0&&S-E>=0)return Z0.subVectors(c,l),d=(_-g)/(_-g+(S-E)),i.copy(l).addScaledVector(Z0,d);const v=1/(M+b+y);return h=b*v,d=y*v,i.copy(s).addScaledVector(_r,h).addScaledVector(vr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const av={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Va={h:0,s:0,l:0},fc={h:0,s:0,l:0};function yh(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class de{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=Ee.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ee.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=Ee.workingColorSpace){if(t=CS(t,1),i=Vn(i,0,1),s=Vn(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=yh(h,c,t+1/3),this.g=yh(h,c,t),this.b=yh(h,c,t-1/3)}return Ee.toWorkingColorSpace(this,l),this}setStyle(t,i=di){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=di){const s=av[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ca(t.r),this.g=ca(t.g),this.b=ca(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return Ee.fromWorkingColorSpace(Un.copy(this),t),Math.round(Vn(Un.r*255,0,255))*65536+Math.round(Vn(Un.g*255,0,255))*256+Math.round(Vn(Un.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ee.workingColorSpace){Ee.fromWorkingColorSpace(Un.copy(this),i);const s=Un.r,l=Un.g,c=Un.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const g=(d+h)/2;if(d===h)p=0,m=0;else{const _=h-d;switch(m=g<=.5?_/(h+d):_/(2-h-d),h){case s:p=(l-c)/_+(l<c?6:0);break;case l:p=(c-s)/_+2;break;case c:p=(s-l)/_+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,i=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(Un.copy(this),i),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=di){Ee.fromWorkingColorSpace(Un.copy(this),t);const i=Un.r,s=Un.g,l=Un.b;return t!==di?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Va),this.setHSL(Va.h+t,Va.s+i,Va.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Va),t.getHSL(fc);const s=ih(Va.h,fc.h,i),l=ih(Va.s,fc.s,i),c=ih(Va.l,fc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new de;de.NAMES=av;let WS=0;class Pr extends zr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:WS++}),this.uuid=Xo(),this.name="",this.blending=br,this.side=Ya,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=zh,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(s.blending=this.blending),this.side!==Ya&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Oh&&(s.blendSrc=this.blendSrc),this.blendDst!==zh&&(s.blendDst=this.blendDst),this.blendEquation!==Ms&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==L0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class zi extends Pr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.combine=G_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const sn=new J,hc=new we;class Oi{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=N0,this.updateRanges=[],this.gpuType=oa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)hc.fromBufferAttribute(this,i),hc.applyMatrix3(t),this.setXY(i,hc.x,hc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)sn.fromBufferAttribute(this,i),sn.applyMatrix3(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)sn.fromBufferAttribute(this,i),sn.applyMatrix4(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)sn.fromBufferAttribute(this,i),sn.applyNormalMatrix(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)sn.fromBufferAttribute(this,i),sn.transformDirection(t),this.setXYZ(i,sn.x,sn.y,sn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Oo(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Gn(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Oo(i,this.array)),i}setX(t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Oo(i,this.array)),i}setY(t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Oo(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Oo(i,this.array)),i}setW(t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Gn(i,this.array),s=Gn(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Gn(i,this.array),s=Gn(s,this.array),l=Gn(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=Gn(i,this.array),s=Gn(s,this.array),l=Gn(l,this.array),c=Gn(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==N0&&(t.usage=this.usage),t}}class sv extends Oi{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class rv extends Oi{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class on extends Oi{constructor(t,i,s){super(new Float32Array(t),i,s)}}let jS=0;const hi=new qe,Sh=new fn,xr=new J,ti=new jo,Fo=new jo,gn=new J;class _n extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tv(t)?rv:sv)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new oe().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,i,s){return hi.makeTranslation(t,i,s),this.applyMatrix4(hi),this}scale(t,i,s){return hi.makeScale(t,i,s),this.applyMatrix4(hi),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new on(s,3))}else{for(let s=0,l=i.count;s<l;s++){const c=t[s];i.setXYZ(s,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];ti.setFromBufferAttribute(c),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const s=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Fo.setFromBufferAttribute(d),this.morphTargetsRelative?(gn.addVectors(ti.min,Fo.min),ti.expandByPoint(gn),gn.addVectors(ti.max,Fo.max),ti.expandByPoint(gn)):(ti.expandByPoint(Fo.min),ti.expandByPoint(Fo.max))}ti.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)gn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(gn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)gn.fromBufferAttribute(d,m),p&&(xr.fromBufferAttribute(t,m),gn.add(xr)),l=Math.max(l,s.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let V=0;V<s.count;V++)d[V]=new J,p[V]=new J;const m=new J,g=new J,_=new J,y=new we,S=new we,E=new we,b=new J,M=new J;function v(V,D,C){m.fromBufferAttribute(s,V),g.fromBufferAttribute(s,D),_.fromBufferAttribute(s,C),y.fromBufferAttribute(c,V),S.fromBufferAttribute(c,D),E.fromBufferAttribute(c,C),g.sub(m),_.sub(m),S.sub(y),E.sub(y);const H=1/(S.x*E.y-E.x*S.y);isFinite(H)&&(b.copy(g).multiplyScalar(E.y).addScaledVector(_,-S.y).multiplyScalar(H),M.copy(_).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(H),d[V].add(b),d[D].add(b),d[C].add(b),p[V].add(M),p[D].add(M),p[C].add(M))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let V=0,D=B.length;V<D;++V){const C=B[V],H=C.start,it=C.count;for(let rt=H,ht=H+it;rt<ht;rt+=3)v(t.getX(rt+0),t.getX(rt+1),t.getX(rt+2))}const L=new J,w=new J,q=new J,I=new J;function O(V){q.fromBufferAttribute(l,V),I.copy(q);const D=d[V];L.copy(D),L.sub(q.multiplyScalar(q.dot(D))).normalize(),w.crossVectors(I,D);const H=w.dot(p[V])<0?-1:1;h.setXYZW(V,L.x,L.y,L.z,H)}for(let V=0,D=B.length;V<D;++V){const C=B[V],H=C.start,it=C.count;for(let rt=H,ht=H+it;rt<ht;rt+=3)O(t.getX(rt+0)),O(t.getX(rt+1)),O(t.getX(rt+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Oi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new J,c=new J,h=new J,d=new J,p=new J,m=new J,g=new J,_=new J;if(t)for(let y=0,S=t.count;y<S;y+=3){const E=t.getX(y+0),b=t.getX(y+1),M=t.getX(y+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),g.subVectors(h,c),_.subVectors(l,c),g.cross(_),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,b),m.fromBufferAttribute(s,M),d.add(g),p.add(g),m.add(g),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(b,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),g.subVectors(h,c),_.subVectors(l,c),g.cross(_),s.setXYZ(y+0,g.x,g.y,g.z),s.setXYZ(y+1,g.x,g.y,g.z),s.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)gn.fromBufferAttribute(t,i),gn.normalize(),t.setXYZ(i,gn.x,gn.y,gn.z)}toNonIndexed(){function t(d,p){const m=d.array,g=d.itemSize,_=d.normalized,y=new m.constructor(p.length*g);let S=0,E=0;for(let b=0,M=p.length;b<M;b++){d.isInterleavedBufferAttribute?S=p[b]*d.data.stride+d.offset:S=p[b]*g;for(let v=0;v<g;v++)y[E++]=m[S++]}return new Oi(y,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new _n,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let g=0,_=m.length;g<_;g++){const y=m[g],S=t(y,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,y=m.length;_<y;_++){const S=m[_];g.push(S.toJSON(t.data))}g.length>0&&(l[p]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=t.morphAttributes;for(const m in c){const g=[],_=c[m];for(let y=0,S=_.length;y<S;y++)g.push(_[y].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,g=h.length;m<g;m++){const _=h[m];this.addGroup(_.start,_.count,_.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const K0=new qe,gs=new Dd,dc=new qo,Q0=new J,pc=new J,mc=new J,gc=new J,Mh=new J,_c=new J,J0=new J,vc=new J;class Tn extends fn{constructor(t=new _n,i=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){_c.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=d[p],_=c[p];g!==0&&(Mh.fromBufferAttribute(_,t),h?_c.addScaledVector(Mh,g):_c.addScaledVector(Mh.sub(i),g))}i.add(_c)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),dc.copy(s.boundingSphere),dc.applyMatrix4(c),gs.copy(t.ray).recast(t.near),!(dc.containsPoint(gs.origin)===!1&&(gs.intersectSphere(dc,Q0)===null||gs.origin.distanceToSquared(Q0)>(t.far-t.near)**2))&&(K0.copy(c).invert(),gs.copy(t.ray).applyMatrix4(K0),!(s.boundingBox!==null&&gs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,gs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,_=c.attributes.normal,y=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,b=y.length;E<b;E++){const M=y[E],v=h[M.materialIndex],B=Math.max(M.start,S.start),L=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let w=B,q=L;w<q;w+=3){const I=d.getX(w),O=d.getX(w+1),V=d.getX(w+2);l=xc(this,v,t,s,m,g,_,I,O,V),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),b=Math.min(d.count,S.start+S.count);for(let M=E,v=b;M<v;M+=3){const B=d.getX(M),L=d.getX(M+1),w=d.getX(M+2);l=xc(this,h,t,s,m,g,_,B,L,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,b=y.length;E<b;E++){const M=y[E],v=h[M.materialIndex],B=Math.max(M.start,S.start),L=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let w=B,q=L;w<q;w+=3){const I=w,O=w+1,V=w+2;l=xc(this,v,t,s,m,g,_,I,O,V),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),b=Math.min(p.count,S.start+S.count);for(let M=E,v=b;M<v;M+=3){const B=M,L=M+1,w=M+2;l=xc(this,h,t,s,m,g,_,B,L,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function qS(r,t,i,s,l,c,h,d){let p;if(t.side===Xn?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,t.side===Ya,d),p===null)return null;vc.copy(d),vc.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo(vc);return m<i.near||m>i.far?null:{distance:m,point:vc.clone(),object:r}}function xc(r,t,i,s,l,c,h,d,p,m){r.getVertexPosition(d,pc),r.getVertexPosition(p,mc),r.getVertexPosition(m,gc);const g=qS(r,t,i,s,pc,mc,gc,J0);if(g){const _=new J;bi.getBarycoord(J0,pc,mc,gc,_),l&&(g.uv=bi.getInterpolatedAttribute(l,d,p,m,_,new we)),c&&(g.uv1=bi.getInterpolatedAttribute(c,d,p,m,_,new we)),h&&(g.normal=bi.getInterpolatedAttribute(h,d,p,m,_,new J),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const y={a:d,b:p,c:m,normal:new J,materialIndex:0};bi.getNormal(pc,mc,gc,y.normal),g.face=y,g.barycoord=_}return g}class Br extends _n{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],g=[],_=[];let y=0,S=0;E("z","y","x",-1,-1,s,i,t,h,c,0),E("z","y","x",1,-1,s,i,-t,h,c,1),E("x","z","y",1,1,t,s,i,l,h,2),E("x","z","y",1,-1,t,s,-i,l,h,3),E("x","y","z",1,-1,t,i,s,l,c,4),E("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(g,3)),this.setAttribute("uv",new on(_,2));function E(b,M,v,B,L,w,q,I,O,V,D){const C=w/O,H=q/V,it=w/2,rt=q/2,ht=I/2,mt=O+1,P=V+1;let Q=0,K=0;const St=new J;for(let bt=0;bt<P;bt++){const z=bt*H-rt;for(let at=0;at<mt;at++){const yt=at*C-it;St[b]=yt*B,St[M]=z*L,St[v]=ht,m.push(St.x,St.y,St.z),St[b]=0,St[M]=0,St[v]=I>0?1:-1,g.push(St.x,St.y,St.z),_.push(at/O),_.push(1-bt/V),Q+=1}}for(let bt=0;bt<V;bt++)for(let z=0;z<O;z++){const at=y+z+mt*bt,yt=y+z+mt*(bt+1),Z=y+(z+1)+mt*(bt+1),ut=y+(z+1)+mt*bt;p.push(at,yt,ut),p.push(yt,Z,ut),K+=6}d.addGroup(S,K,D),S+=K,y+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Nr(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function Nn(r){const t={};for(let i=0;i<r.length;i++){const s=Nr(r[i]);for(const l in s)t[l]=s[l]}return t}function YS(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function ov(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const ZS={clone:Nr,merge:Nn};var KS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Za extends Pr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KS,this.fragmentShader=QS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=YS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class lv extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=la}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ka=new J,$0=new we,t_=new we;class pi extends lv{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=xd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xd*2*Math.atan(Math.tan(nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ka.x,ka.y).multiplyScalar(-t/ka.z),ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ka.x,ka.y).multiplyScalar(-t/ka.z)}getViewSize(t,i){return this.getViewBounds(t,$0,t_),i.subVectors(t_,$0)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(nh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const yr=-90,Sr=1;class JS extends fn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new pi(yr,Sr,t,i);l.layers=this.layers,this.add(l);const c=new pi(yr,Sr,t,i);c.layers=this.layers,this.add(c);const h=new pi(yr,Sr,t,i);h.layers=this.layers,this.add(h);const d=new pi(yr,Sr,t,i);d.layers=this.layers,this.add(d);const p=new pi(yr,Sr,t,i);p.layers=this.layers,this.add(p);const m=new pi(yr,Sr,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(t===la)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===zc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,g]=this.children,_=t.getRenderTarget(),y=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const b=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,h),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,p),t.setRenderTarget(s,4,l),t.render(i,m),s.texture.generateMipmaps=b,t.setRenderTarget(s,5,l),t.render(i,g),t.setRenderTarget(_,y,S),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class cv extends Wn{constructor(t,i,s,l,c,h,d,p,m,g){t=t!==void 0?t:[],i=i!==void 0?i:wr,super(t,i,s,l,c,h,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $S extends Cs{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new cv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ni}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Br(5,5,5),c=new Za({name:"CubemapFromEquirect",uniforms:Nr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Xn,blending:ja});c.uniforms.tEquirect.value=i;const h=new Tn(l,c),d=i.minFilter;return i.minFilter===Ts&&(i.minFilter=Ni),new JS(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i,s,l){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}const Eh=new J,tM=new J,eM=new oe;class ys{constructor(t=new J(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Eh.subVectors(s,i).cross(tM.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(Eh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||eM.getNormalMatrix(t),l=this.coplanarPoint(Eh).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new qo,yc=new J;class Ud{constructor(t=new ys,i=new ys,s=new ys,l=new ys,c=new ys,h=new ys){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=la){const s=this.planes,l=t.elements,c=l[0],h=l[1],d=l[2],p=l[3],m=l[4],g=l[5],_=l[6],y=l[7],S=l[8],E=l[9],b=l[10],M=l[11],v=l[12],B=l[13],L=l[14],w=l[15];if(s[0].setComponents(p-c,y-m,M-S,w-v).normalize(),s[1].setComponents(p+c,y+m,M+S,w+v).normalize(),s[2].setComponents(p+h,y+g,M+E,w+B).normalize(),s[3].setComponents(p-h,y-g,M-E,w-B).normalize(),s[4].setComponents(p-d,y-_,M-b,w-L).normalize(),i===la)s[5].setComponents(p+d,y+_,M+b,w+L).normalize();else if(i===zc)s[5].setComponents(d,_,b,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),_s.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(yc.x=l.normal.x>0?t.max.x:t.min.x,yc.y=l.normal.y>0?t.max.y:t.min.y,yc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(yc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function uv(){let r=null,t=!1,i=null,s=null;function l(c,h){i(c,h),s=r.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function nM(r){const t=new WeakMap;function i(d,p){const m=d.array,g=d.usage,_=m.byteLength,y=r.createBuffer();r.bindBuffer(p,y),r.bufferData(p,m,g),d.onUploadCallback();let S;if(m instanceof Float32Array)S=r.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=r.HALF_FLOAT:S=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=r.SHORT;else if(m instanceof Uint32Array)S=r.UNSIGNED_INT;else if(m instanceof Int32Array)S=r.INT;else if(m instanceof Int8Array)S=r.BYTE;else if(m instanceof Uint8Array)S=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,p,m){const g=p.array,_=p.updateRanges;if(r.bindBuffer(m,d),_.length===0)r.bufferSubData(m,0,g);else{_.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<_.length;S++){const E=_[y],b=_[S];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++y,_[y]=b)}_.length=y+1;for(let S=0,E=_.length;S<E;S++){const b=_[S];r.bufferSubData(m,b.start*g.BYTES_PER_ELEMENT,g,b.start,b.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(r.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=t.get(d);(!g||g.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}class ha extends _n{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,g=p+1,_=t/d,y=i/p,S=[],E=[],b=[],M=[];for(let v=0;v<g;v++){const B=v*y-h;for(let L=0;L<m;L++){const w=L*_-c;E.push(w,-B,0),b.push(0,0,1),M.push(L/d),M.push(1-v/p)}}for(let v=0;v<p;v++)for(let B=0;B<d;B++){const L=B+m*v,w=B+m*(v+1),q=B+1+m*(v+1),I=B+1+m*v;S.push(L,w,I),S.push(w,q,I)}this.setIndex(S),this.setAttribute("position",new on(E,3)),this.setAttribute("normal",new on(b,3)),this.setAttribute("uv",new on(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ha(t.width,t.height,t.widthSegments,t.heightSegments)}}var iM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aM=`#ifdef USE_ALPHAHASH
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
#endif`,sM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cM=`#ifdef USE_AOMAP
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
#endif`,uM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fM=`#ifdef USE_BATCHING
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
#endif`,hM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gM=`#ifdef USE_IRIDESCENCE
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
#endif`,_M=`#ifdef USE_BUMPMAP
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
#endif`,vM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,MM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,EM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,TM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,AM=`#define PI 3.141592653589793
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
} // validated`,RM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,CM=`vec3 transformedNormal = objectNormal;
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
#endif`,wM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,DM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,LM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NM="gl_FragColor = linearToOutputTexel( gl_FragColor );",OM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zM=`#ifdef USE_ENVMAP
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
#endif`,PM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,BM=`#ifdef USE_ENVMAP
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
#endif`,FM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IM=`#ifdef USE_ENVMAP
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
#endif`,HM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,GM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,VM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XM=`#ifdef USE_GRADIENTMAP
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
}`,WM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,YM=`uniform bool receiveShadow;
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
#endif`,ZM=`#ifdef USE_ENVMAP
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
#endif`,KM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,QM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tE=`PhysicalMaterial material;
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
#endif`,eE=`struct PhysicalMaterial {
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
}`,nE=`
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
#endif`,iE=`#if defined( RE_IndirectDiffuse )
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
#endif`,aE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hE=`#if defined( USE_POINTS_UV )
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
#endif`,dE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_E=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vE=`#ifdef USE_MORPHTARGETS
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
#endif`,xE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,SE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ME=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,TE=`#ifdef USE_NORMALMAP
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
#endif`,AE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,RE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,CE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,DE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,UE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,OE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,BE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,GE=`float getShadowMask() {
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
}`,VE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kE=`#ifdef USE_SKINNING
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
#endif`,XE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WE=`#ifdef USE_SKINNING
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
#endif`,jE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ZE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KE=`#ifdef USE_TRANSMISSION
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
#endif`,QE=`#ifdef USE_TRANSMISSION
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
#endif`,JE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$E=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ib=`uniform sampler2D t2D;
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ob=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`#include <common>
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
}`,cb=`#if DEPTH_PACKING == 3200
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
}`,ub=`#define DISTANCE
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
}`,fb=`#define DISTANCE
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
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,db=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`uniform float scale;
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
}`,mb=`uniform vec3 diffuse;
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
}`,gb=`#include <common>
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
}`,_b=`uniform vec3 diffuse;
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
}`,vb=`#define LAMBERT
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
}`,xb=`#define LAMBERT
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
}`,yb=`#define MATCAP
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
}`,Sb=`#define MATCAP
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
}`,Mb=`#define NORMAL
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
}`,Eb=`#define NORMAL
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
}`,bb=`#define PHONG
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
}`,Tb=`#define PHONG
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
}`,Ab=`#define STANDARD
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
}`,Rb=`#define STANDARD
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
}`,Cb=`#define TOON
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
}`,wb=`#define TOON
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
}`,Db=`uniform float size;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,Lb=`#include <common>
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
}`,Nb=`uniform vec3 color;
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
}`,Ob=`uniform float rotation;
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
}`,zb=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:iM,alphahash_pars_fragment:aM,alphamap_fragment:sM,alphamap_pars_fragment:rM,alphatest_fragment:oM,alphatest_pars_fragment:lM,aomap_fragment:cM,aomap_pars_fragment:uM,batching_pars_vertex:fM,batching_vertex:hM,begin_vertex:dM,beginnormal_vertex:pM,bsdfs:mM,iridescence_fragment:gM,bumpmap_pars_fragment:_M,clipping_planes_fragment:vM,clipping_planes_pars_fragment:xM,clipping_planes_pars_vertex:yM,clipping_planes_vertex:SM,color_fragment:MM,color_pars_fragment:EM,color_pars_vertex:bM,color_vertex:TM,common:AM,cube_uv_reflection_fragment:RM,defaultnormal_vertex:CM,displacementmap_pars_vertex:wM,displacementmap_vertex:DM,emissivemap_fragment:UM,emissivemap_pars_fragment:LM,colorspace_fragment:NM,colorspace_pars_fragment:OM,envmap_fragment:zM,envmap_common_pars_fragment:PM,envmap_pars_fragment:BM,envmap_pars_vertex:FM,envmap_physical_pars_fragment:ZM,envmap_vertex:IM,fog_vertex:HM,fog_pars_vertex:GM,fog_fragment:VM,fog_pars_fragment:kM,gradientmap_pars_fragment:XM,lightmap_pars_fragment:WM,lights_lambert_fragment:jM,lights_lambert_pars_fragment:qM,lights_pars_begin:YM,lights_toon_fragment:KM,lights_toon_pars_fragment:QM,lights_phong_fragment:JM,lights_phong_pars_fragment:$M,lights_physical_fragment:tE,lights_physical_pars_fragment:eE,lights_fragment_begin:nE,lights_fragment_maps:iE,lights_fragment_end:aE,logdepthbuf_fragment:sE,logdepthbuf_pars_fragment:rE,logdepthbuf_pars_vertex:oE,logdepthbuf_vertex:lE,map_fragment:cE,map_pars_fragment:uE,map_particle_fragment:fE,map_particle_pars_fragment:hE,metalnessmap_fragment:dE,metalnessmap_pars_fragment:pE,morphinstance_vertex:mE,morphcolor_vertex:gE,morphnormal_vertex:_E,morphtarget_pars_vertex:vE,morphtarget_vertex:xE,normal_fragment_begin:yE,normal_fragment_maps:SE,normal_pars_fragment:ME,normal_pars_vertex:EE,normal_vertex:bE,normalmap_pars_fragment:TE,clearcoat_normal_fragment_begin:AE,clearcoat_normal_fragment_maps:RE,clearcoat_pars_fragment:CE,iridescence_pars_fragment:wE,opaque_fragment:DE,packing:UE,premultiplied_alpha_fragment:LE,project_vertex:NE,dithering_fragment:OE,dithering_pars_fragment:zE,roughnessmap_fragment:PE,roughnessmap_pars_fragment:BE,shadowmap_pars_fragment:FE,shadowmap_pars_vertex:IE,shadowmap_vertex:HE,shadowmask_pars_fragment:GE,skinbase_vertex:VE,skinning_pars_vertex:kE,skinning_vertex:XE,skinnormal_vertex:WE,specularmap_fragment:jE,specularmap_pars_fragment:qE,tonemapping_fragment:YE,tonemapping_pars_fragment:ZE,transmission_fragment:KE,transmission_pars_fragment:QE,uv_pars_fragment:JE,uv_pars_vertex:$E,uv_vertex:tb,worldpos_vertex:eb,background_vert:nb,background_frag:ib,backgroundCube_vert:ab,backgroundCube_frag:sb,cube_vert:rb,cube_frag:ob,depth_vert:lb,depth_frag:cb,distanceRGBA_vert:ub,distanceRGBA_frag:fb,equirect_vert:hb,equirect_frag:db,linedashed_vert:pb,linedashed_frag:mb,meshbasic_vert:gb,meshbasic_frag:_b,meshlambert_vert:vb,meshlambert_frag:xb,meshmatcap_vert:yb,meshmatcap_frag:Sb,meshnormal_vert:Mb,meshnormal_frag:Eb,meshphong_vert:bb,meshphong_frag:Tb,meshphysical_vert:Ab,meshphysical_frag:Rb,meshtoon_vert:Cb,meshtoon_frag:wb,points_vert:Db,points_frag:Ub,shadow_vert:Lb,shadow_frag:Nb,sprite_vert:Ob,sprite_frag:zb},Nt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Li={basic:{uniforms:Nn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Nn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Nn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Nn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Nn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new de(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Nn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Nn([Nt.points,Nt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Nn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Nn([Nt.common,Nt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Nn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Nn([Nt.sprite,Nt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Nn([Nt.common,Nt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Nn([Nt.lights,Nt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Li.physical={uniforms:Nn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const Sc={r:0,b:0,g:0},vs=new fa,Pb=new qe;function Bb(r,t,i,s,l,c,h){const d=new de(0);let p=c===!0?0:1,m,g,_=null,y=0,S=null;function E(B){let L=B.isScene===!0?B.background:null;return L&&L.isTexture&&(L=(B.backgroundBlurriness>0?i:t).get(L)),L}function b(B){let L=!1;const w=E(B);w===null?v(d,p):w&&w.isColor&&(v(w,1),L=!0);const q=r.xr.getEnvironmentBlendMode();q==="additive"?s.buffers.color.setClear(0,0,0,1,h):q==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(r.autoClear||L)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(B,L){const w=E(L);w&&(w.isCubeTexture||w.mapping===Ic)?(g===void 0&&(g=new Tn(new Br(1,1,1),new Za({name:"BackgroundCubeMaterial",uniforms:Nr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(q,I,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),vs.copy(L.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.material.uniforms.envMap.value=w,g.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(vs)),g.material.toneMapped=Ee.getTransfer(w.colorSpace)!==He,(_!==w||y!==w.version||S!==r.toneMapping)&&(g.material.needsUpdate=!0,_=w,y=w.version,S=r.toneMapping),g.layers.enableAll(),B.unshift(g,g.geometry,g.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new Tn(new ha(2,2),new Za({name:"BackgroundMaterial",uniforms:Nr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ya,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=Ee.getTransfer(w.colorSpace)!==He,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(_!==w||y!==w.version||S!==r.toneMapping)&&(m.material.needsUpdate=!0,_=w,y=w.version,S=r.toneMapping),m.layers.enableAll(),B.unshift(m,m.geometry,m.material,0,0,null))}function v(B,L){B.getRGB(Sc,ov(r)),s.buffers.color.setClear(Sc.r,Sc.g,Sc.b,L,h)}return{getClearColor:function(){return d},setClearColor:function(B,L=1){d.set(B),p=L,v(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(B){p=B,v(d,p)},render:b,addToRenderList:M}}function Fb(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,h=!1;function d(C,H,it,rt,ht){let mt=!1;const P=_(rt,it,H);c!==P&&(c=P,m(c.object)),mt=S(C,rt,it,ht),mt&&E(C,rt,it,ht),ht!==null&&t.update(ht,r.ELEMENT_ARRAY_BUFFER),(mt||h)&&(h=!1,w(C,H,it,rt),ht!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function p(){return r.createVertexArray()}function m(C){return r.bindVertexArray(C)}function g(C){return r.deleteVertexArray(C)}function _(C,H,it){const rt=it.wireframe===!0;let ht=s[C.id];ht===void 0&&(ht={},s[C.id]=ht);let mt=ht[H.id];mt===void 0&&(mt={},ht[H.id]=mt);let P=mt[rt];return P===void 0&&(P=y(p()),mt[rt]=P),P}function y(C){const H=[],it=[],rt=[];for(let ht=0;ht<i;ht++)H[ht]=0,it[ht]=0,rt[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:it,attributeDivisors:rt,object:C,attributes:{},index:null}}function S(C,H,it,rt){const ht=c.attributes,mt=H.attributes;let P=0;const Q=it.getAttributes();for(const K in Q)if(Q[K].location>=0){const bt=ht[K];let z=mt[K];if(z===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),bt===void 0||bt.attribute!==z||z&&bt.data!==z.data)return!0;P++}return c.attributesNum!==P||c.index!==rt}function E(C,H,it,rt){const ht={},mt=H.attributes;let P=0;const Q=it.getAttributes();for(const K in Q)if(Q[K].location>=0){let bt=mt[K];bt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(bt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(bt=C.instanceColor));const z={};z.attribute=bt,bt&&bt.data&&(z.data=bt.data),ht[K]=z,P++}c.attributes=ht,c.attributesNum=P,c.index=rt}function b(){const C=c.newAttributes;for(let H=0,it=C.length;H<it;H++)C[H]=0}function M(C){v(C,0)}function v(C,H){const it=c.newAttributes,rt=c.enabledAttributes,ht=c.attributeDivisors;it[C]=1,rt[C]===0&&(r.enableVertexAttribArray(C),rt[C]=1),ht[C]!==H&&(r.vertexAttribDivisor(C,H),ht[C]=H)}function B(){const C=c.newAttributes,H=c.enabledAttributes;for(let it=0,rt=H.length;it<rt;it++)H[it]!==C[it]&&(r.disableVertexAttribArray(it),H[it]=0)}function L(C,H,it,rt,ht,mt,P){P===!0?r.vertexAttribIPointer(C,H,it,ht,mt):r.vertexAttribPointer(C,H,it,rt,ht,mt)}function w(C,H,it,rt){b();const ht=rt.attributes,mt=it.getAttributes(),P=H.defaultAttributeValues;for(const Q in mt){const K=mt[Q];if(K.location>=0){let St=ht[Q];if(St===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),St!==void 0){const bt=St.normalized,z=St.itemSize,at=t.get(St);if(at===void 0)continue;const yt=at.buffer,Z=at.type,ut=at.bytesPerElement,Et=Z===r.INT||Z===r.UNSIGNED_INT||St.gpuType===bd;if(St.isInterleavedBufferAttribute){const xt=St.data,Ht=xt.stride,It=St.offset;if(xt.isInstancedInterleavedBuffer){for(let ne=0;ne<K.locationSize;ne++)v(K.location+ne,xt.meshPerAttribute);C.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ne=0;ne<K.locationSize;ne++)M(K.location+ne);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let ne=0;ne<K.locationSize;ne++)L(K.location+ne,z/K.locationSize,Z,bt,Ht*ut,(It+z/K.locationSize*ne)*ut,Et)}else{if(St.isInstancedBufferAttribute){for(let xt=0;xt<K.locationSize;xt++)v(K.location+xt,St.meshPerAttribute);C.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let xt=0;xt<K.locationSize;xt++)M(K.location+xt);r.bindBuffer(r.ARRAY_BUFFER,yt);for(let xt=0;xt<K.locationSize;xt++)L(K.location+xt,z/K.locationSize,Z,bt,z*ut,z/K.locationSize*xt*ut,Et)}}else if(P!==void 0){const bt=P[Q];if(bt!==void 0)switch(bt.length){case 2:r.vertexAttrib2fv(K.location,bt);break;case 3:r.vertexAttrib3fv(K.location,bt);break;case 4:r.vertexAttrib4fv(K.location,bt);break;default:r.vertexAttrib1fv(K.location,bt)}}}}B()}function q(){V();for(const C in s){const H=s[C];for(const it in H){const rt=H[it];for(const ht in rt)g(rt[ht].object),delete rt[ht];delete H[it]}delete s[C]}}function I(C){if(s[C.id]===void 0)return;const H=s[C.id];for(const it in H){const rt=H[it];for(const ht in rt)g(rt[ht].object),delete rt[ht];delete H[it]}delete s[C.id]}function O(C){for(const H in s){const it=s[H];if(it[C.id]===void 0)continue;const rt=it[C.id];for(const ht in rt)g(rt[ht].object),delete rt[ht];delete it[C.id]}}function V(){D(),h=!0,c!==l&&(c=l,m(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:D,dispose:q,releaseStatesOfGeometry:I,releaseStatesOfProgram:O,initAttributes:b,enableAttribute:M,disableUnusedAttributes:B}}function Ib(r,t,i){let s;function l(m){s=m}function c(m,g){r.drawArrays(s,m,g),i.update(g,s,1)}function h(m,g,_){_!==0&&(r.drawArraysInstanced(s,m,g,_),i.update(g,s,_))}function d(m,g,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,_);let S=0;for(let E=0;E<_;E++)S+=g[E];i.update(S,s,1)}function p(m,g,_,y){if(_===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)h(m[E],g[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,g,0,y,0,_);let E=0;for(let b=0;b<_;b++)E+=g[b]*y[b];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function Hb(r,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Ti&&s.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const V=O===ko&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==ua&&s.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==oa&&!V)}function p(O){if(O==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),S=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),v=r.getParameter(r.MAX_VERTEX_ATTRIBS),B=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),L=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),q=E>0,I=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:B,maxVaryings:L,maxFragmentUniforms:w,vertexTextures:q,maxSamples:I}}function Gb(r){const t=this;let i=null,s=0,l=!1,c=!1;const h=new ys,d=new oe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const S=_.length!==0||y||s!==0||l;return l=y,s=_.length,S},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){i=g(_,y,0)},this.setState=function(_,y,S){const E=_.clippingPlanes,b=_.clipIntersection,M=_.clipShadows,v=r.get(_);if(!l||E===null||E.length===0||c&&!M)c?g(null):m();else{const B=c?0:s,L=B*4;let w=v.clippingState||null;p.value=w,w=g(E,y,L,S);for(let q=0;q!==L;++q)w[q]=i[q];v.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=B}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function g(_,y,S,E){const b=_!==null?_.length:0;let M=null;if(b!==0){if(M=p.value,E!==!0||M===null){const v=S+b*4,B=y.matrixWorldInverse;d.getNormalMatrix(B),(M===null||M.length<v)&&(M=new Float32Array(v));for(let L=0,w=S;L!==b;++L,w+=4)h.copy(_[L]).applyMatrix4(B,d),h.normal.toArray(M,w),M[w+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,M}}function Vb(r){let t=new WeakMap;function i(h,d){return d===kh?h.mapping=wr:d===Xh&&(h.mapping=Dr),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===kh||d===Xh)if(t.has(h)){const p=t.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new $S(p.height);return m.fromEquirectangularTexture(r,h),t.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}class Ld extends lv{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Er=4,e_=[.125,.215,.35,.446,.526,.582],Es=20,bh=new Ld,n_=new de;let Th=null,Ah=0,Rh=0,Ch=!1;const Ss=(1+Math.sqrt(5))/2,Mr=1/Ss,i_=[new J(-Ss,Mr,0),new J(Ss,Mr,0),new J(-Mr,0,Ss),new J(Mr,0,Ss),new J(0,Ss,-Mr),new J(0,Ss,Mr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class a_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100){Th=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Th,Ah,Rh),this._renderer.xr.enabled=Ch,t.scissorTest=!1,Mc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===wr||t.mapping===Dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Th=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:ko,format:Ti,colorSpace:Or,depthBuffer:!1},l=s_(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=s_(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kb(c)),this._blurMaterial=Xb(c,t,i)}return l}_compileMaterial(t){const i=new Tn(this._lodPlanes[0],t);this._renderer.compile(i,bh)}_sceneToCubeUV(t,i,s,l){const d=new pi(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,y=g.toneMapping;g.getClearColor(n_),g.toneMapping=qa,g.autoClear=!1;const S=new zi({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),E=new Tn(new Br,S);let b=!1;const M=t.background;M?M.isColor&&(S.color.copy(M),t.background=null,b=!0):(S.color.copy(n_),b=!0);for(let v=0;v<6;v++){const B=v%3;B===0?(d.up.set(0,p[v],0),d.lookAt(m[v],0,0)):B===1?(d.up.set(0,0,p[v]),d.lookAt(0,m[v],0)):(d.up.set(0,p[v],0),d.lookAt(0,0,m[v]));const L=this._cubeSize;Mc(l,B*L,v>2?L:0,L,L),g.setRenderTarget(l),b&&g.render(E,d),g.render(t,d)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=y,g.autoClear=_,t.background=M}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===wr||t.mapping===Dr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=o_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=r_());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Tn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;Mc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,bh)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=i_[(l-c-1)%i_.length];this._blur(t,c-1,c,h,d)}i.autoClear=s}_blur(t,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",c),this._halfBlur(h,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new Tn(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Es-1),b=c/E,M=isFinite(c)?1+Math.floor(g*b):Es;M>Es&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Es}`);const v=[];let B=0;for(let O=0;O<Es;++O){const V=O/b,D=Math.exp(-V*V/2);v.push(D),O===0?B+=D:O<M&&(B+=2*D)}for(let O=0;O<v.length;O++)v[O]=v[O]/B;y.envMap.value=t.texture,y.samples.value=M,y.weights.value=v,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:L}=this;y.dTheta.value=E,y.mipInt.value=L-s;const w=this._sizeLods[l],q=3*w*(l>L-Er?l-L+Er:0),I=4*(this._cubeSize-w);Mc(i,q,I,3*w,2*w),p.setRenderTarget(i),p.render(_,bh)}}function kb(r){const t=[],i=[],s=[];let l=r;const c=r-Er+1+e_.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>r-Er?p=e_[h-r+Er-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),g=-m,_=1+m,y=[g,g,_,g,_,_,g,g,_,_,g,_],S=6,E=6,b=3,M=2,v=1,B=new Float32Array(b*E*S),L=new Float32Array(M*E*S),w=new Float32Array(v*E*S);for(let I=0;I<S;I++){const O=I%3*2/3-1,V=I>2?0:-1,D=[O,V,0,O+2/3,V,0,O+2/3,V+1,0,O,V,0,O+2/3,V+1,0,O,V+1,0];B.set(D,b*E*I),L.set(y,M*E*I);const C=[I,I,I,I,I,I];w.set(C,v*E*I)}const q=new _n;q.setAttribute("position",new Oi(B,b)),q.setAttribute("uv",new Oi(L,M)),q.setAttribute("faceIndex",new Oi(w,v)),t.push(q),l>Er&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function s_(r,t,i){const s=new Cs(r,t,i);return s.texture.mapping=Ic,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Mc(r,t,i,s,l){r.viewport.set(t,i,s,l),r.scissor.set(t,i,s,l)}function Xb(r,t,i){const s=new Float32Array(Es),l=new J(0,1,0);return new Za({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Nd(),fragmentShader:`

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
		`,blending:ja,depthTest:!1,depthWrite:!1})}function r_(){return new Za({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nd(),fragmentShader:`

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
		`,blending:ja,depthTest:!1,depthWrite:!1})}function o_(){return new Za({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function Nd(){return`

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
	`}function Wb(r){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===kh||p===Xh,g=p===wr||p===Dr;if(m||g){let _=t.get(d);const y=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new a_(r)),_=m?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{const S=d.image;return m&&S&&S.height>0||g&&S&&l(S)?(i===null&&(i=new a_(r)),_=m?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",c),_.texture):null}}}return d}function l(d){let p=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function jb(r){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Ho("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function qb(r,t,i,s){const l={},c=new WeakMap;function h(_){const y=_.target;y.index!==null&&t.remove(y.index);for(const E in y.attributes)t.remove(y.attributes[E]);for(const E in y.morphAttributes){const b=y.morphAttributes[E];for(let M=0,v=b.length;M<v;M++)t.remove(b[M])}y.removeEventListener("dispose",h),delete l[y.id];const S=c.get(y);S&&(t.remove(S),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(_,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function p(_){const y=_.attributes;for(const E in y)t.update(y[E],r.ARRAY_BUFFER);const S=_.morphAttributes;for(const E in S){const b=S[E];for(let M=0,v=b.length;M<v;M++)t.update(b[M],r.ARRAY_BUFFER)}}function m(_){const y=[],S=_.index,E=_.attributes.position;let b=0;if(S!==null){const B=S.array;b=S.version;for(let L=0,w=B.length;L<w;L+=3){const q=B[L+0],I=B[L+1],O=B[L+2];y.push(q,I,I,O,O,q)}}else if(E!==void 0){const B=E.array;b=E.version;for(let L=0,w=B.length/3-1;L<w;L+=3){const q=L+0,I=L+1,O=L+2;y.push(q,I,I,O,O,q)}}else return;const M=new(tv(y)?rv:sv)(y,1);M.version=b;const v=c.get(_);v&&t.remove(v),c.set(_,M)}function g(_){const y=c.get(_);if(y){const S=_.index;S!==null&&y.version<S.version&&m(_)}else m(_);return c.get(_)}return{get:d,update:p,getWireframeAttribute:g}}function Yb(r,t,i){let s;function l(y){s=y}let c,h;function d(y){c=y.type,h=y.bytesPerElement}function p(y,S){r.drawElements(s,S,c,y*h),i.update(S,s,1)}function m(y,S,E){E!==0&&(r.drawElementsInstanced(s,S,c,y*h,E),i.update(S,s,E))}function g(y,S,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,y,0,E);let M=0;for(let v=0;v<E;v++)M+=S[v];i.update(M,s,1)}function _(y,S,E,b){if(E===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let v=0;v<y.length;v++)m(y[v]/h,S[v],b[v]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,c,y,0,b,0,E);let v=0;for(let B=0;B<E;B++)v+=S[B]*b[B];i.update(v,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function Zb(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case r.TRIANGLES:i.triangles+=d*(c/3);break;case r.LINES:i.lines+=d*(c/2);break;case r.LINE_STRIP:i.lines+=d*(c-1);break;case r.LINE_LOOP:i.lines+=d*c;break;case r.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function Kb(r,t,i){const s=new WeakMap,l=new Qe;function c(h,d,p){const m=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let y=s.get(d);if(y===void 0||y.count!==_){let C=function(){V.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var S=C;y!==void 0&&y.texture.dispose();const E=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],B=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let w=0;E===!0&&(w=1),b===!0&&(w=2),M===!0&&(w=3);let q=d.attributes.position.count*w,I=1;q>t.maxTextureSize&&(I=Math.ceil(q/t.maxTextureSize),q=t.maxTextureSize);const O=new Float32Array(q*I*4*_),V=new nv(O,q,I,_);V.type=oa,V.needsUpdate=!0;const D=w*4;for(let H=0;H<_;H++){const it=v[H],rt=B[H],ht=L[H],mt=q*I*4*H;for(let P=0;P<it.count;P++){const Q=P*D;E===!0&&(l.fromBufferAttribute(it,P),O[mt+Q+0]=l.x,O[mt+Q+1]=l.y,O[mt+Q+2]=l.z,O[mt+Q+3]=0),b===!0&&(l.fromBufferAttribute(rt,P),O[mt+Q+4]=l.x,O[mt+Q+5]=l.y,O[mt+Q+6]=l.z,O[mt+Q+7]=0),M===!0&&(l.fromBufferAttribute(ht,P),O[mt+Q+8]=l.x,O[mt+Q+9]=l.y,O[mt+Q+10]=l.z,O[mt+Q+11]=ht.itemSize===4?l.w:1)}}y={count:_,texture:V,size:new we(q,I)},s.set(d,y),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const b=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(r,"morphTargetBaseInfluence",b),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",y.size)}return{update:c}}function Qb(r,t,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,g=p.geometry,_=t.get(p,g);if(l.get(_)!==m&&(t.update(_),l.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return _}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}class fv extends Wn{constructor(t,i,s,l,c,h,d,p,m,g=Tr){if(g!==Tr&&g!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===Tr&&(s=Rs),s===void 0&&g===Lr&&(s=Ur),super(null,l,c,h,d,p,g,s,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Ai,this.minFilter=p!==void 0?p:Ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const hv=new Wn,l_=new fv(1,1),dv=new nv,pv=new BS,mv=new cv,c_=[],u_=[],f_=new Float32Array(16),h_=new Float32Array(9),d_=new Float32Array(4);function Fr(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let c=c_[l];if(c===void 0&&(c=new Float32Array(l),c_[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,r[h].toArray(c,d)}return c}function hn(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function dn(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function Gc(r,t){let i=u_[t];i===void 0&&(i=new Int32Array(t),u_[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function Jb(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function $b(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(hn(i,t))return;r.uniform2fv(this.addr,t),dn(i,t)}}function tT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(hn(i,t))return;r.uniform3fv(this.addr,t),dn(i,t)}}function eT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(hn(i,t))return;r.uniform4fv(this.addr,t),dn(i,t)}}function nT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(hn(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),dn(i,t)}else{if(hn(i,s))return;d_.set(s),r.uniformMatrix2fv(this.addr,!1,d_),dn(i,s)}}function iT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(hn(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),dn(i,t)}else{if(hn(i,s))return;h_.set(s),r.uniformMatrix3fv(this.addr,!1,h_),dn(i,s)}}function aT(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(hn(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),dn(i,t)}else{if(hn(i,s))return;f_.set(s),r.uniformMatrix4fv(this.addr,!1,f_),dn(i,s)}}function sT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function rT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(hn(i,t))return;r.uniform2iv(this.addr,t),dn(i,t)}}function oT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(hn(i,t))return;r.uniform3iv(this.addr,t),dn(i,t)}}function lT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(hn(i,t))return;r.uniform4iv(this.addr,t),dn(i,t)}}function cT(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function uT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(hn(i,t))return;r.uniform2uiv(this.addr,t),dn(i,t)}}function fT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(hn(i,t))return;r.uniform3uiv(this.addr,t),dn(i,t)}}function hT(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(hn(i,t))return;r.uniform4uiv(this.addr,t),dn(i,t)}}function dT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(l_.compareFunction=$_,c=l_):c=hv,i.setTexture2D(t||c,l)}function pT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||pv,l)}function mT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||mv,l)}function gT(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||dv,l)}function _T(r){switch(r){case 5126:return Jb;case 35664:return $b;case 35665:return tT;case 35666:return eT;case 35674:return nT;case 35675:return iT;case 35676:return aT;case 5124:case 35670:return sT;case 35667:case 35671:return rT;case 35668:case 35672:return oT;case 35669:case 35673:return lT;case 5125:return cT;case 36294:return uT;case 36295:return fT;case 36296:return hT;case 35678:case 36198:case 36298:case 36306:case 35682:return dT;case 35679:case 36299:case 36307:return pT;case 35680:case 36300:case 36308:case 36293:return mT;case 36289:case 36303:case 36311:case 36292:return gT}}function vT(r,t){r.uniform1fv(this.addr,t)}function xT(r,t){const i=Fr(t,this.size,2);r.uniform2fv(this.addr,i)}function yT(r,t){const i=Fr(t,this.size,3);r.uniform3fv(this.addr,i)}function ST(r,t){const i=Fr(t,this.size,4);r.uniform4fv(this.addr,i)}function MT(r,t){const i=Fr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function ET(r,t){const i=Fr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function bT(r,t){const i=Fr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function TT(r,t){r.uniform1iv(this.addr,t)}function AT(r,t){r.uniform2iv(this.addr,t)}function RT(r,t){r.uniform3iv(this.addr,t)}function CT(r,t){r.uniform4iv(this.addr,t)}function wT(r,t){r.uniform1uiv(this.addr,t)}function DT(r,t){r.uniform2uiv(this.addr,t)}function UT(r,t){r.uniform3uiv(this.addr,t)}function LT(r,t){r.uniform4uiv(this.addr,t)}function NT(r,t,i){const s=this.cache,l=t.length,c=Gc(i,l);hn(s,c)||(r.uniform1iv(this.addr,c),dn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||hv,c[h])}function OT(r,t,i){const s=this.cache,l=t.length,c=Gc(i,l);hn(s,c)||(r.uniform1iv(this.addr,c),dn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||pv,c[h])}function zT(r,t,i){const s=this.cache,l=t.length,c=Gc(i,l);hn(s,c)||(r.uniform1iv(this.addr,c),dn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||mv,c[h])}function PT(r,t,i){const s=this.cache,l=t.length,c=Gc(i,l);hn(s,c)||(r.uniform1iv(this.addr,c),dn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||dv,c[h])}function BT(r){switch(r){case 5126:return vT;case 35664:return xT;case 35665:return yT;case 35666:return ST;case 35674:return MT;case 35675:return ET;case 35676:return bT;case 5124:case 35670:return TT;case 35667:case 35671:return AT;case 35668:case 35672:return RT;case 35669:case 35673:return CT;case 5125:return wT;case 36294:return DT;case 36295:return UT;case 36296:return LT;case 35678:case 36198:case 36298:case 36306:case 35682:return NT;case 35679:case 36299:case 36307:return OT;case 35680:case 36300:case 36308:case 36293:return zT;case 36289:case 36303:case 36311:case 36292:return PT}}class FT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=_T(i.type)}}class IT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=BT(i.type)}}class HT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const wh=/(\w+)(\])?(\[|\.)?/g;function p_(r,t){r.seq.push(t),r.map[t.id]=t}function GT(r,t,i){const s=r.name,l=s.length;for(wh.lastIndex=0;;){const c=wh.exec(s),h=wh.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){p_(i,m===void 0?new FT(d,r,t):new IT(d,r,t));break}else{let _=i.map[d];_===void 0&&(_=new HT(d),p_(i,_)),i=_}}}class Oc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);GT(c,h,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function m_(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const VT=37297;let kT=0;function XT(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const g_=new oe;function WT(r){Ee._getMatrix(g_,Ee.workingColorSpace,r);const t=`mat3( ${g_.elements.map(i=>i.toFixed(4))} )`;switch(Ee.getTransfer(r)){case Hc:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function __(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),l=r.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+XT(r.getShaderSource(t),h)}else return l}function jT(r,t){const i=WT(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function qT(r,t){let i;switch(t){case cS:i="Linear";break;case uS:i="Reinhard";break;case fS:i="Cineon";break;case hS:i="ACESFilmic";break;case pS:i="AgX";break;case mS:i="Neutral";break;case dS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Ec=new J;function YT(){Ee.getLuminanceCoefficients(Ec);const r=Ec.x.toFixed(4),t=Ec.y.toFixed(4),i=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function KT(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function QT(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(t,l),h=c.name;let d=1;c.type===r.FLOAT_MAT2&&(d=2),c.type===r.FLOAT_MAT3&&(d=3),c.type===r.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:r.getAttribLocation(t,h),locationSize:d}}return i}function Go(r){return r!==""}function v_(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function x_(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const JT=/^[ \t]*#include +<([\w\d./]+)>/gm;function yd(r){return r.replace(JT,t1)}const $T=new Map;function t1(r,t){let i=le[t];if(i===void 0){const s=$T.get(t);if(s!==void 0)i=le[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return yd(i)}const e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y_(r){return r.replace(e1,n1)}function n1(r,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function S_(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function i1(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===H_?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Vy?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ra&&(t="SHADOWMAP_TYPE_VSM"),t}function a1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case wr:case Dr:t="ENVMAP_TYPE_CUBE";break;case Ic:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s1(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Dr:t="ENVMAP_MODE_REFRACTION";break}return t}function r1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case G_:t="ENVMAP_BLENDING_MULTIPLY";break;case oS:t="ENVMAP_BLENDING_MIX";break;case lS:t="ENVMAP_BLENDING_ADD";break}return t}function o1(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function l1(r,t,i,s){const l=r.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=i1(i),m=a1(i),g=s1(i),_=r1(i),y=o1(i),S=ZT(i),E=KT(c),b=l.createProgram();let M,v,B=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Go).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Go).join(`
`),v.length>0&&(v+=`
`)):(M=[S_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),v=[S_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==qa?"#define TONE_MAPPING":"",i.toneMapping!==qa?le.tonemapping_pars_fragment:"",i.toneMapping!==qa?qT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,jT("linearToOutputTexel",i.outputColorSpace),YT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Go).join(`
`)),h=yd(h),h=v_(h,i),h=x_(h,i),d=yd(d),d=v_(d,i),d=x_(d,i),h=y_(h),d=y_(d),i.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",i.glslVersion===O0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===O0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const L=B+M+h,w=B+v+d,q=m_(l,l.VERTEX_SHADER,L),I=m_(l,l.FRAGMENT_SHADER,w);l.attachShader(b,q),l.attachShader(b,I),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function O(H){if(r.debug.checkShaderErrors){const it=l.getProgramInfoLog(b).trim(),rt=l.getShaderInfoLog(q).trim(),ht=l.getShaderInfoLog(I).trim();let mt=!0,P=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(mt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,b,q,I);else{const Q=__(l,q,"vertex"),K=__(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+it+`
`+Q+`
`+K)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(rt===""||ht==="")&&(P=!1);P&&(H.diagnostics={runnable:mt,programLog:it,vertexShader:{log:rt,prefix:M},fragmentShader:{log:ht,prefix:v}})}l.deleteShader(q),l.deleteShader(I),V=new Oc(l,b),D=QT(l,b)}let V;this.getUniforms=function(){return V===void 0&&O(this),V};let D;this.getAttributes=function(){return D===void 0&&O(this),D};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(b,VT)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=kT++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=q,this.fragmentShader=I,this}let c1=0;class u1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new f1(t),i.set(t,s)),s}}class f1{constructor(t){this.id=c1++,this.code=t,this.usedTimes=0}}function h1(r,t,i,s,l,c,h){const d=new iv,p=new u1,m=new Set,g=[],_=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(D){return m.add(D),D===0?"uv":`uv${D}`}function M(D,C,H,it,rt){const ht=it.fog,mt=rt.geometry,P=D.isMeshStandardMaterial?it.environment:null,Q=(D.isMeshStandardMaterial?i:t).get(D.envMap||P),K=Q&&Q.mapping===Ic?Q.image.height:null,St=E[D.type];D.precision!==null&&(S=l.getMaxPrecision(D.precision),S!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",S,"instead."));const bt=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,z=bt!==void 0?bt.length:0;let at=0;mt.morphAttributes.position!==void 0&&(at=1),mt.morphAttributes.normal!==void 0&&(at=2),mt.morphAttributes.color!==void 0&&(at=3);let yt,Z,ut,Et;if(St){const Se=Li[St];yt=Se.vertexShader,Z=Se.fragmentShader}else yt=D.vertexShader,Z=D.fragmentShader,p.update(D),ut=p.getVertexShaderID(D),Et=p.getFragmentShaderID(D);const xt=r.getRenderTarget(),Ht=r.state.buffers.depth.getReversed(),It=rt.isInstancedMesh===!0,ne=rt.isBatchedMesh===!0,Oe=!!D.map,ue=!!D.matcap,Xe=!!Q,j=!!D.aoMap,An=!!D.lightMap,ce=!!D.bumpMap,pe=!!D.normalMap,Zt=!!D.displacementMap,De=!!D.emissiveMap,qt=!!D.metalnessMap,U=!!D.roughnessMap,A=D.anisotropy>0,nt=D.clearcoat>0,dt=D.dispersion>0,Mt=D.iridescence>0,gt=D.sheen>0,Xt=D.transmission>0,Ut=A&&!!D.anisotropyMap,zt=nt&&!!D.clearcoatMap,me=nt&&!!D.clearcoatNormalMap,At=nt&&!!D.clearcoatRoughnessMap,Pt=Mt&&!!D.iridescenceMap,Yt=Mt&&!!D.iridescenceThicknessMap,Wt=gt&&!!D.sheenColorMap,Ot=gt&&!!D.sheenRoughnessMap,Jt=!!D.specularMap,ae=!!D.specularColorMap,ze=!!D.specularIntensityMap,k=Xt&&!!D.transmissionMap,Rt=Xt&&!!D.thicknessMap,ct=!!D.gradientMap,vt=!!D.alphaMap,Ct=D.alphaTest>0,Lt=!!D.alphaHash,$t=!!D.extensions;let We=qa;D.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(We=r.toneMapping);const ln={shaderID:St,shaderType:D.type,shaderName:D.name,vertexShader:yt,fragmentShader:Z,defines:D.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:S,batching:ne,batchingColor:ne&&rt._colorsTexture!==null,instancing:It,instancingColor:It&&rt.instanceColor!==null,instancingMorph:It&&rt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:xt===null?r.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Or,alphaToCoverage:!!D.alphaToCoverage,map:Oe,matcap:ue,envMap:Xe,envMapMode:Xe&&Q.mapping,envMapCubeUVHeight:K,aoMap:j,lightMap:An,bumpMap:ce,normalMap:pe,displacementMap:y&&Zt,emissiveMap:De,normalMapObjectSpace:pe&&D.normalMapType===yS,normalMapTangentSpace:pe&&D.normalMapType===xS,metalnessMap:qt,roughnessMap:U,anisotropy:A,anisotropyMap:Ut,clearcoat:nt,clearcoatMap:zt,clearcoatNormalMap:me,clearcoatRoughnessMap:At,dispersion:dt,iridescence:Mt,iridescenceMap:Pt,iridescenceThicknessMap:Yt,sheen:gt,sheenColorMap:Wt,sheenRoughnessMap:Ot,specularMap:Jt,specularColorMap:ae,specularIntensityMap:ze,transmission:Xt,transmissionMap:k,thicknessMap:Rt,gradientMap:ct,opaque:D.transparent===!1&&D.blending===br&&D.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:Lt,combine:D.combine,mapUv:Oe&&b(D.map.channel),aoMapUv:j&&b(D.aoMap.channel),lightMapUv:An&&b(D.lightMap.channel),bumpMapUv:ce&&b(D.bumpMap.channel),normalMapUv:pe&&b(D.normalMap.channel),displacementMapUv:Zt&&b(D.displacementMap.channel),emissiveMapUv:De&&b(D.emissiveMap.channel),metalnessMapUv:qt&&b(D.metalnessMap.channel),roughnessMapUv:U&&b(D.roughnessMap.channel),anisotropyMapUv:Ut&&b(D.anisotropyMap.channel),clearcoatMapUv:zt&&b(D.clearcoatMap.channel),clearcoatNormalMapUv:me&&b(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&b(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&b(D.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&b(D.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&b(D.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&b(D.sheenRoughnessMap.channel),specularMapUv:Jt&&b(D.specularMap.channel),specularColorMapUv:ae&&b(D.specularColorMap.channel),specularIntensityMapUv:ze&&b(D.specularIntensityMap.channel),transmissionMapUv:k&&b(D.transmissionMap.channel),thicknessMapUv:Rt&&b(D.thicknessMap.channel),alphaMapUv:vt&&b(D.alphaMap.channel),vertexTangents:!!mt.attributes.tangent&&(pe||A),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!mt.attributes.uv&&(Oe||vt),fog:!!ht,useFog:D.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Ht,skinning:rt.isSkinnedMesh===!0,morphTargets:mt.morphAttributes.position!==void 0,morphNormals:mt.morphAttributes.normal!==void 0,morphColors:mt.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:at,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:We,decodeVideoTexture:Oe&&D.map.isVideoTexture===!0&&Ee.getTransfer(D.map.colorSpace)===He,decodeVideoTextureEmissive:De&&D.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(D.emissiveMap.colorSpace)===He,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===kn,flipSided:D.side===Xn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:$t&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&D.extensions.multiDraw===!0||ne)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return ln.vertexUv1s=m.has(1),ln.vertexUv2s=m.has(2),ln.vertexUv3s=m.has(3),m.clear(),ln}function v(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)C.push(H),C.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(B(C,D),L(C,D),C.push(r.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function B(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function L(D,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),D.push(d.mask)}function w(D){const C=E[D.type];let H;if(C){const it=Li[C];H=ZS.clone(it.uniforms)}else H=D.uniforms;return H}function q(D,C){let H;for(let it=0,rt=g.length;it<rt;it++){const ht=g[it];if(ht.cacheKey===C){H=ht,++H.usedTimes;break}}return H===void 0&&(H=new l1(r,C,D,c),g.push(H)),H}function I(D){if(--D.usedTimes===0){const C=g.indexOf(D);g[C]=g[g.length-1],g.pop(),D.destroy()}}function O(D){p.remove(D)}function V(){p.dispose()}return{getParameters:M,getProgramCacheKey:v,getUniforms:w,acquireProgram:q,releaseProgram:I,releaseShaderCache:O,programs:g,dispose:V}}function d1(){let r=new WeakMap;function t(h){return r.has(h)}function i(h){let d=r.get(h);return d===void 0&&(d={},r.set(h,d)),d}function s(h){r.delete(h)}function l(h,d,p){r.get(h)[d]=p}function c(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function p1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function M_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function E_(){const r=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(_,y,S,E,b,M){let v=r[t];return v===void 0?(v={id:_.id,object:_,geometry:y,material:S,groupOrder:E,renderOrder:_.renderOrder,z:b,group:M},r[t]=v):(v.id=_.id,v.object=_,v.geometry=y,v.material=S,v.groupOrder=E,v.renderOrder=_.renderOrder,v.z=b,v.group=M),t++,v}function d(_,y,S,E,b,M){const v=h(_,y,S,E,b,M);S.transmission>0?s.push(v):S.transparent===!0?l.push(v):i.push(v)}function p(_,y,S,E,b,M){const v=h(_,y,S,E,b,M);S.transmission>0?s.unshift(v):S.transparent===!0?l.unshift(v):i.unshift(v)}function m(_,y){i.length>1&&i.sort(_||p1),s.length>1&&s.sort(y||M_),l.length>1&&l.sort(y||M_)}function g(){for(let _=t,y=r.length;_<y;_++){const S=r[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:g,sort:m}}function m1(){let r=new WeakMap;function t(s,l){const c=r.get(s);let h;return c===void 0?(h=new E_,r.set(s,[h])):l>=c.length?(h=new E_,c.push(h)):h=c[l],h}function i(){r=new WeakMap}return{get:t,dispose:i}}function g1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new J,color:new de};break;case"SpotLight":i={position:new J,direction:new J,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new J,color:new de,distance:0,decay:0};break;case"HemisphereLight":i={direction:new J,skyColor:new de,groundColor:new de};break;case"RectAreaLight":i={color:new de,position:new J,halfWidth:new J,halfHeight:new J};break}return r[t.id]=i,i}}}function _1(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let v1=0;function x1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function y1(r){const t=new g1,i=_1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new J);const l=new J,c=new qe,h=new qe;function d(m){let g=0,_=0,y=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let S=0,E=0,b=0,M=0,v=0,B=0,L=0,w=0,q=0,I=0,O=0;m.sort(x1);for(let D=0,C=m.length;D<C;D++){const H=m[D],it=H.color,rt=H.intensity,ht=H.distance,mt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=it.r*rt,_+=it.g*rt,y+=it.b*rt;else if(H.isLightProbe){for(let P=0;P<9;P++)s.probe[P].addScaledVector(H.sh.coefficients[P],rt);O++}else if(H.isDirectionalLight){const P=t.get(H);if(P.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Q=H.shadow,K=i.get(H);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,s.directionalShadow[S]=K,s.directionalShadowMap[S]=mt,s.directionalShadowMatrix[S]=H.shadow.matrix,B++}s.directional[S]=P,S++}else if(H.isSpotLight){const P=t.get(H);P.position.setFromMatrixPosition(H.matrixWorld),P.color.copy(it).multiplyScalar(rt),P.distance=ht,P.coneCos=Math.cos(H.angle),P.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),P.decay=H.decay,s.spot[b]=P;const Q=H.shadow;if(H.map&&(s.spotLightMap[q]=H.map,q++,Q.updateMatrices(H),H.castShadow&&I++),s.spotLightMatrix[b]=Q.matrix,H.castShadow){const K=i.get(H);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,s.spotShadow[b]=K,s.spotShadowMap[b]=mt,w++}b++}else if(H.isRectAreaLight){const P=t.get(H);P.color.copy(it).multiplyScalar(rt),P.halfWidth.set(H.width*.5,0,0),P.halfHeight.set(0,H.height*.5,0),s.rectArea[M]=P,M++}else if(H.isPointLight){const P=t.get(H);if(P.color.copy(H.color).multiplyScalar(H.intensity),P.distance=H.distance,P.decay=H.decay,H.castShadow){const Q=H.shadow,K=i.get(H);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,K.shadowCameraNear=Q.camera.near,K.shadowCameraFar=Q.camera.far,s.pointShadow[E]=K,s.pointShadowMap[E]=mt,s.pointShadowMatrix[E]=H.shadow.matrix,L++}s.point[E]=P,E++}else if(H.isHemisphereLight){const P=t.get(H);P.skyColor.copy(H.color).multiplyScalar(rt),P.groundColor.copy(H.groundColor).multiplyScalar(rt),s.hemi[v]=P,v++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_FLOAT_1,s.rectAreaLTC2=Nt.LTC_FLOAT_2):(s.rectAreaLTC1=Nt.LTC_HALF_1,s.rectAreaLTC2=Nt.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=_,s.ambient[2]=y;const V=s.hash;(V.directionalLength!==S||V.pointLength!==E||V.spotLength!==b||V.rectAreaLength!==M||V.hemiLength!==v||V.numDirectionalShadows!==B||V.numPointShadows!==L||V.numSpotShadows!==w||V.numSpotMaps!==q||V.numLightProbes!==O)&&(s.directional.length=S,s.spot.length=b,s.rectArea.length=M,s.point.length=E,s.hemi.length=v,s.directionalShadow.length=B,s.directionalShadowMap.length=B,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=B,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=w+q-I,s.spotLightMap.length=q,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=O,V.directionalLength=S,V.pointLength=E,V.spotLength=b,V.rectAreaLength=M,V.hemiLength=v,V.numDirectionalShadows=B,V.numPointShadows=L,V.numSpotShadows=w,V.numSpotMaps=q,V.numLightProbes=O,s.version=v1++)}function p(m,g){let _=0,y=0,S=0,E=0,b=0;const M=g.matrixWorldInverse;for(let v=0,B=m.length;v<B;v++){const L=m[v];if(L.isDirectionalLight){const w=s.directional[_];w.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),_++}else if(L.isSpotLight){const w=s.spot[S];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),S++}else if(L.isRectAreaLight){const w=s.rectArea[E];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),h.identity(),c.copy(L.matrixWorld),c.premultiply(M),h.extractRotation(c),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const w=s.point[y];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),y++}else if(L.isHemisphereLight){const w=s.hemi[b];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(M),b++}}}return{setup:d,setupView:p,state:s}}function b_(r){const t=new y1(r),i=[],s=[];function l(g){m.camera=g,i.length=0,s.length=0}function c(g){i.push(g)}function h(g){s.push(g)}function d(){t.setup(i)}function p(g){t.setupView(i,g)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function S1(r){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new b_(r),t.set(l,[d])):c>=h.length?(d=new b_(r),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}class M1 extends Pr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_S,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class E1 extends Pr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T1=`uniform sampler2D shadow_pass;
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
}`;function A1(r,t,i){let s=new Ud;const l=new we,c=new we,h=new Qe,d=new M1({depthPacking:vS}),p=new E1,m={},g=i.maxTextureSize,_={[Ya]:Xn,[Xn]:Ya,[kn]:kn},y=new Za({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:b1,fragmentShader:T1}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new _n;E.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Tn(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=H_;let v=this.type;this.render=function(I,O,V){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const D=r.getRenderTarget(),C=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),it=r.state;it.setBlending(ja),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const rt=v!==ra&&this.type===ra,ht=v===ra&&this.type!==ra;for(let mt=0,P=I.length;mt<P;mt++){const Q=I[mt],K=Q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const St=K.getFrameExtents();if(l.multiply(St),c.copy(K.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/St.x),l.x=c.x*St.x,K.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/St.y),l.y=c.y*St.y,K.mapSize.y=c.y)),K.map===null||rt===!0||ht===!0){const z=this.type!==ra?{minFilter:Ai,magFilter:Ai}:{};K.map!==null&&K.map.dispose(),K.map=new Cs(l.x,l.y,z),K.map.texture.name=Q.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();const bt=K.getViewportCount();for(let z=0;z<bt;z++){const at=K.getViewport(z);h.set(c.x*at.x,c.y*at.y,c.x*at.z,c.y*at.w),it.viewport(h),K.updateMatrices(Q,z),s=K.getFrustum(),w(O,V,K.camera,Q,this.type)}K.isPointLightShadow!==!0&&this.type===ra&&B(K,V),K.needsUpdate=!1}v=this.type,M.needsUpdate=!1,r.setRenderTarget(D,C,H)};function B(I,O){const V=t.update(b);y.defines.VSM_SAMPLES!==I.blurSamples&&(y.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Cs(l.x,l.y)),y.uniforms.shadow_pass.value=I.map.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,r.setRenderTarget(I.mapPass),r.clear(),r.renderBufferDirect(O,null,V,y,b,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,r.setRenderTarget(I.map),r.clear(),r.renderBufferDirect(O,null,V,S,b,null)}function L(I,O,V,D){let C=null;const H=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)C=H;else if(C=V.isPointLight===!0?p:d,r.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const it=C.uuid,rt=O.uuid;let ht=m[it];ht===void 0&&(ht={},m[it]=ht);let mt=ht[rt];mt===void 0&&(mt=C.clone(),ht[rt]=mt,O.addEventListener("dispose",q)),C=mt}if(C.visible=O.visible,C.wireframe=O.wireframe,D===ra?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:_[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,V.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const it=r.properties.get(C);it.light=V}return C}function w(I,O,V,D,C){if(I.visible===!1)return;if(I.layers.test(O.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&C===ra)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);const rt=t.update(I),ht=I.material;if(Array.isArray(ht)){const mt=rt.groups;for(let P=0,Q=mt.length;P<Q;P++){const K=mt[P],St=ht[K.materialIndex];if(St&&St.visible){const bt=L(I,St,D,C);I.onBeforeShadow(r,I,O,V,rt,bt,K),r.renderBufferDirect(V,null,rt,bt,I,K),I.onAfterShadow(r,I,O,V,rt,bt,K)}}}else if(ht.visible){const mt=L(I,ht,D,C);I.onBeforeShadow(r,I,O,V,rt,mt,null),r.renderBufferDirect(V,null,rt,mt,I,null),I.onAfterShadow(r,I,O,V,rt,mt,null)}}const it=I.children;for(let rt=0,ht=it.length;rt<ht;rt++)w(it[rt],O,V,D,C)}function q(I){I.target.removeEventListener("dispose",q);for(const V in m){const D=m[V],C=I.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const R1={[Ph]:Bh,[Fh]:Gh,[Ih]:Vh,[Cr]:Hh,[Bh]:Ph,[Gh]:Fh,[Vh]:Ih,[Hh]:Cr};function C1(r,t){function i(){let k=!1;const Rt=new Qe;let ct=null;const vt=new Qe(0,0,0,0);return{setMask:function(Ct){ct!==Ct&&!k&&(r.colorMask(Ct,Ct,Ct,Ct),ct=Ct)},setLocked:function(Ct){k=Ct},setClear:function(Ct,Lt,$t,We,ln){ln===!0&&(Ct*=We,Lt*=We,$t*=We),Rt.set(Ct,Lt,$t,We),vt.equals(Rt)===!1&&(r.clearColor(Ct,Lt,$t,We),vt.copy(Rt))},reset:function(){k=!1,ct=null,vt.set(-1,0,0,0)}}}function s(){let k=!1,Rt=!1,ct=null,vt=null,Ct=null;return{setReversed:function(Lt){if(Rt!==Lt){const $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const We=Ct;Ct=null,this.setClear(We)}Rt=Lt},getReversed:function(){return Rt},setTest:function(Lt){Lt?xt(r.DEPTH_TEST):Ht(r.DEPTH_TEST)},setMask:function(Lt){ct!==Lt&&!k&&(r.depthMask(Lt),ct=Lt)},setFunc:function(Lt){if(Rt&&(Lt=R1[Lt]),vt!==Lt){switch(Lt){case Ph:r.depthFunc(r.NEVER);break;case Bh:r.depthFunc(r.ALWAYS);break;case Fh:r.depthFunc(r.LESS);break;case Cr:r.depthFunc(r.LEQUAL);break;case Ih:r.depthFunc(r.EQUAL);break;case Hh:r.depthFunc(r.GEQUAL);break;case Gh:r.depthFunc(r.GREATER);break;case Vh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}vt=Lt}},setLocked:function(Lt){k=Lt},setClear:function(Lt){Ct!==Lt&&(Rt&&(Lt=1-Lt),r.clearDepth(Lt),Ct=Lt)},reset:function(){k=!1,ct=null,vt=null,Ct=null,Rt=!1}}}function l(){let k=!1,Rt=null,ct=null,vt=null,Ct=null,Lt=null,$t=null,We=null,ln=null;return{setTest:function(Se){k||(Se?xt(r.STENCIL_TEST):Ht(r.STENCIL_TEST))},setMask:function(Se){Rt!==Se&&!k&&(r.stencilMask(Se),Rt=Se)},setFunc:function(Se,vn,mi){(ct!==Se||vt!==vn||Ct!==mi)&&(r.stencilFunc(Se,vn,mi),ct=Se,vt=vn,Ct=mi)},setOp:function(Se,vn,mi){(Lt!==Se||$t!==vn||We!==mi)&&(r.stencilOp(Se,vn,mi),Lt=Se,$t=vn,We=mi)},setLocked:function(Se){k=Se},setClear:function(Se){ln!==Se&&(r.clearStencil(Se),ln=Se)},reset:function(){k=!1,Rt=null,ct=null,vt=null,Ct=null,Lt=null,$t=null,We=null,ln=null}}}const c=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let g={},_={},y=new WeakMap,S=[],E=null,b=!1,M=null,v=null,B=null,L=null,w=null,q=null,I=null,O=new de(0,0,0),V=0,D=!1,C=null,H=null,it=null,rt=null,ht=null;const mt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,Q=0;const K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),P=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),P=Q>=2);let St=null,bt={};const z=r.getParameter(r.SCISSOR_BOX),at=r.getParameter(r.VIEWPORT),yt=new Qe().fromArray(z),Z=new Qe().fromArray(at);function ut(k,Rt,ct,vt){const Ct=new Uint8Array(4),Lt=r.createTexture();r.bindTexture(k,Lt),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<ct;$t++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(Rt,0,r.RGBA,1,1,vt,0,r.RGBA,r.UNSIGNED_BYTE,Ct):r.texImage2D(Rt+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ct);return Lt}const Et={};Et[r.TEXTURE_2D]=ut(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=ut(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=ut(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=ut(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),xt(r.DEPTH_TEST),h.setFunc(Cr),ce(!1),pe(C0),xt(r.CULL_FACE),j(ja);function xt(k){g[k]!==!0&&(r.enable(k),g[k]=!0)}function Ht(k){g[k]!==!1&&(r.disable(k),g[k]=!1)}function It(k,Rt){return _[k]!==Rt?(r.bindFramebuffer(k,Rt),_[k]=Rt,k===r.DRAW_FRAMEBUFFER&&(_[r.FRAMEBUFFER]=Rt),k===r.FRAMEBUFFER&&(_[r.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ne(k,Rt){let ct=S,vt=!1;if(k){ct=y.get(Rt),ct===void 0&&(ct=[],y.set(Rt,ct));const Ct=k.textures;if(ct.length!==Ct.length||ct[0]!==r.COLOR_ATTACHMENT0){for(let Lt=0,$t=Ct.length;Lt<$t;Lt++)ct[Lt]=r.COLOR_ATTACHMENT0+Lt;ct.length=Ct.length,vt=!0}}else ct[0]!==r.BACK&&(ct[0]=r.BACK,vt=!0);vt&&r.drawBuffers(ct)}function Oe(k){return E!==k?(r.useProgram(k),E=k,!0):!1}const ue={[Ms]:r.FUNC_ADD,[Xy]:r.FUNC_SUBTRACT,[Wy]:r.FUNC_REVERSE_SUBTRACT};ue[jy]=r.MIN,ue[qy]=r.MAX;const Xe={[Yy]:r.ZERO,[Zy]:r.ONE,[Ky]:r.SRC_COLOR,[Oh]:r.SRC_ALPHA,[nS]:r.SRC_ALPHA_SATURATE,[tS]:r.DST_COLOR,[Jy]:r.DST_ALPHA,[Qy]:r.ONE_MINUS_SRC_COLOR,[zh]:r.ONE_MINUS_SRC_ALPHA,[eS]:r.ONE_MINUS_DST_COLOR,[$y]:r.ONE_MINUS_DST_ALPHA,[iS]:r.CONSTANT_COLOR,[aS]:r.ONE_MINUS_CONSTANT_COLOR,[sS]:r.CONSTANT_ALPHA,[rS]:r.ONE_MINUS_CONSTANT_ALPHA};function j(k,Rt,ct,vt,Ct,Lt,$t,We,ln,Se){if(k===ja){b===!0&&(Ht(r.BLEND),b=!1);return}if(b===!1&&(xt(r.BLEND),b=!0),k!==ky){if(k!==M||Se!==D){if((v!==Ms||w!==Ms)&&(r.blendEquation(r.FUNC_ADD),v=Ms,w=Ms),Se)switch(k){case br:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case w0:r.blendFunc(r.ONE,r.ONE);break;case D0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case U0:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case br:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case w0:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case D0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case U0:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}B=null,L=null,q=null,I=null,O.set(0,0,0),V=0,M=k,D=Se}return}Ct=Ct||Rt,Lt=Lt||ct,$t=$t||vt,(Rt!==v||Ct!==w)&&(r.blendEquationSeparate(ue[Rt],ue[Ct]),v=Rt,w=Ct),(ct!==B||vt!==L||Lt!==q||$t!==I)&&(r.blendFuncSeparate(Xe[ct],Xe[vt],Xe[Lt],Xe[$t]),B=ct,L=vt,q=Lt,I=$t),(We.equals(O)===!1||ln!==V)&&(r.blendColor(We.r,We.g,We.b,ln),O.copy(We),V=ln),M=k,D=!1}function An(k,Rt){k.side===kn?Ht(r.CULL_FACE):xt(r.CULL_FACE);let ct=k.side===Xn;Rt&&(ct=!ct),ce(ct),k.blending===br&&k.transparent===!1?j(ja):j(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),c.setMask(k.colorWrite);const vt=k.stencilWrite;d.setTest(vt),vt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),De(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?xt(r.SAMPLE_ALPHA_TO_COVERAGE):Ht(r.SAMPLE_ALPHA_TO_COVERAGE)}function ce(k){C!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),C=k)}function pe(k){k!==Hy?(xt(r.CULL_FACE),k!==H&&(k===C0?r.cullFace(r.BACK):k===Gy?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ht(r.CULL_FACE),H=k}function Zt(k){k!==it&&(P&&r.lineWidth(k),it=k)}function De(k,Rt,ct){k?(xt(r.POLYGON_OFFSET_FILL),(rt!==Rt||ht!==ct)&&(r.polygonOffset(Rt,ct),rt=Rt,ht=ct)):Ht(r.POLYGON_OFFSET_FILL)}function qt(k){k?xt(r.SCISSOR_TEST):Ht(r.SCISSOR_TEST)}function U(k){k===void 0&&(k=r.TEXTURE0+mt-1),St!==k&&(r.activeTexture(k),St=k)}function A(k,Rt,ct){ct===void 0&&(St===null?ct=r.TEXTURE0+mt-1:ct=St);let vt=bt[ct];vt===void 0&&(vt={type:void 0,texture:void 0},bt[ct]=vt),(vt.type!==k||vt.texture!==Rt)&&(St!==ct&&(r.activeTexture(ct),St=ct),r.bindTexture(k,Rt||Et[k]),vt.type=k,vt.texture=Rt)}function nt(){const k=bt[St];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function dt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Yt(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Wt(k){yt.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),yt.copy(k))}function Ot(k){Z.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function Jt(k,Rt){let ct=m.get(Rt);ct===void 0&&(ct=new WeakMap,m.set(Rt,ct));let vt=ct.get(k);vt===void 0&&(vt=r.getUniformBlockIndex(Rt,k.name),ct.set(k,vt))}function ae(k,Rt){const vt=m.get(Rt).get(k);p.get(Rt)!==vt&&(r.uniformBlockBinding(Rt,vt,k.__bindingPointIndex),p.set(Rt,vt))}function ze(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),h.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},St=null,bt={},_={},y=new WeakMap,S=[],E=null,b=!1,M=null,v=null,B=null,L=null,w=null,q=null,I=null,O=new de(0,0,0),V=0,D=!1,C=null,H=null,it=null,rt=null,ht=null,yt.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:xt,disable:Ht,bindFramebuffer:It,drawBuffers:ne,useProgram:Oe,setBlending:j,setMaterial:An,setFlipSided:ce,setCullFace:pe,setLineWidth:Zt,setPolygonOffset:De,setScissorTest:qt,activeTexture:U,bindTexture:A,unbindTexture:nt,compressedTexImage2D:dt,compressedTexImage3D:Mt,texImage2D:Pt,texImage3D:Yt,updateUBOMapping:Jt,uniformBlockBinding:ae,texStorage2D:me,texStorage3D:At,texSubImage2D:gt,texSubImage3D:Xt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:Wt,viewport:Ot,reset:ze}}function T_(r,t,i,s){const l=w1(s);switch(i){case j_:return r*t;case Y_:return r*t;case Z_:return r*t*2;case K_:return r*t/l.components*l.byteLength;case Rd:return r*t/l.components*l.byteLength;case Q_:return r*t*2/l.components*l.byteLength;case Cd:return r*t*2/l.components*l.byteLength;case q_:return r*t*3/l.components*l.byteLength;case Ti:return r*t*4/l.components*l.byteLength;case wd:return r*t*4/l.components*l.byteLength;case wc:case Dc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Lc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Yh:case Kh:return Math.max(r,16)*Math.max(t,8)/4;case qh:case Zh:return Math.max(r,8)*Math.max(t,8)/2;case Qh:case Jh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case $h:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case td:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ed:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case nd:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case id:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ad:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case sd:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case rd:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case od:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ld:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case cd:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ud:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case fd:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case hd:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case dd:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Nc:case pd:case md:return Math.ceil(r/4)*Math.ceil(t/4)*16;case J_:case gd:return Math.ceil(r/4)*Math.ceil(t/4)*8;case _d:case vd:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function w1(r){switch(r){case ua:case k_:return{byteLength:1,components:1};case Vo:case X_:case ko:return{byteLength:2,components:1};case Td:case Ad:return{byteLength:2,components:4};case Rs:case bd:case oa:return{byteLength:4,components:1};case W_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function D1(r,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new we,g=new WeakMap;let _;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,A){return S?new OffscreenCanvas(U,A):Pc("canvas")}function b(U,A,nt){let dt=1;const Mt=qt(U);if((Mt.width>nt||Mt.height>nt)&&(dt=nt/Math.max(Mt.width,Mt.height)),dt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const gt=Math.floor(dt*Mt.width),Xt=Math.floor(dt*Mt.height);_===void 0&&(_=E(gt,Xt));const Ut=A?E(gt,Xt):_;return Ut.width=gt,Ut.height=Xt,Ut.getContext("2d").drawImage(U,0,0,gt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+Xt+")."),Ut}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),U;return U}function M(U){return U.generateMipmaps}function v(U){r.generateMipmap(U)}function B(U){return U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?r.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function L(U,A,nt,dt,Mt=!1){if(U!==null){if(r[U]!==void 0)return r[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let gt=A;if(A===r.RED&&(nt===r.FLOAT&&(gt=r.R32F),nt===r.HALF_FLOAT&&(gt=r.R16F),nt===r.UNSIGNED_BYTE&&(gt=r.R8)),A===r.RED_INTEGER&&(nt===r.UNSIGNED_BYTE&&(gt=r.R8UI),nt===r.UNSIGNED_SHORT&&(gt=r.R16UI),nt===r.UNSIGNED_INT&&(gt=r.R32UI),nt===r.BYTE&&(gt=r.R8I),nt===r.SHORT&&(gt=r.R16I),nt===r.INT&&(gt=r.R32I)),A===r.RG&&(nt===r.FLOAT&&(gt=r.RG32F),nt===r.HALF_FLOAT&&(gt=r.RG16F),nt===r.UNSIGNED_BYTE&&(gt=r.RG8)),A===r.RG_INTEGER&&(nt===r.UNSIGNED_BYTE&&(gt=r.RG8UI),nt===r.UNSIGNED_SHORT&&(gt=r.RG16UI),nt===r.UNSIGNED_INT&&(gt=r.RG32UI),nt===r.BYTE&&(gt=r.RG8I),nt===r.SHORT&&(gt=r.RG16I),nt===r.INT&&(gt=r.RG32I)),A===r.RGB_INTEGER&&(nt===r.UNSIGNED_BYTE&&(gt=r.RGB8UI),nt===r.UNSIGNED_SHORT&&(gt=r.RGB16UI),nt===r.UNSIGNED_INT&&(gt=r.RGB32UI),nt===r.BYTE&&(gt=r.RGB8I),nt===r.SHORT&&(gt=r.RGB16I),nt===r.INT&&(gt=r.RGB32I)),A===r.RGBA_INTEGER&&(nt===r.UNSIGNED_BYTE&&(gt=r.RGBA8UI),nt===r.UNSIGNED_SHORT&&(gt=r.RGBA16UI),nt===r.UNSIGNED_INT&&(gt=r.RGBA32UI),nt===r.BYTE&&(gt=r.RGBA8I),nt===r.SHORT&&(gt=r.RGBA16I),nt===r.INT&&(gt=r.RGBA32I)),A===r.RGB&&nt===r.UNSIGNED_INT_5_9_9_9_REV&&(gt=r.RGB9_E5),A===r.RGBA){const Xt=Mt?Hc:Ee.getTransfer(dt);nt===r.FLOAT&&(gt=r.RGBA32F),nt===r.HALF_FLOAT&&(gt=r.RGBA16F),nt===r.UNSIGNED_BYTE&&(gt=Xt===He?r.SRGB8_ALPHA8:r.RGBA8),nt===r.UNSIGNED_SHORT_4_4_4_4&&(gt=r.RGBA4),nt===r.UNSIGNED_SHORT_5_5_5_1&&(gt=r.RGB5_A1)}return(gt===r.R16F||gt===r.R32F||gt===r.RG16F||gt===r.RG32F||gt===r.RGBA16F||gt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function w(U,A){let nt;return U?A===null||A===Rs||A===Ur?nt=r.DEPTH24_STENCIL8:A===oa?nt=r.DEPTH32F_STENCIL8:A===Vo&&(nt=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Rs||A===Ur?nt=r.DEPTH_COMPONENT24:A===oa?nt=r.DEPTH_COMPONENT32F:A===Vo&&(nt=r.DEPTH_COMPONENT16),nt}function q(U,A){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ai&&U.minFilter!==Ni?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function I(U){const A=U.target;A.removeEventListener("dispose",I),V(A),A.isVideoTexture&&g.delete(A)}function O(U){const A=U.target;A.removeEventListener("dispose",O),C(A)}function V(U){const A=s.get(U);if(A.__webglInit===void 0)return;const nt=U.source,dt=y.get(nt);if(dt){const Mt=dt[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&D(U),Object.keys(dt).length===0&&y.delete(nt)}s.remove(U)}function D(U){const A=s.get(U);r.deleteTexture(A.__webglTexture);const nt=U.source,dt=y.get(nt);delete dt[A.__cacheKey],h.memory.textures--}function C(U){const A=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(A.__webglFramebuffer[dt]))for(let Mt=0;Mt<A.__webglFramebuffer[dt].length;Mt++)r.deleteFramebuffer(A.__webglFramebuffer[dt][Mt]);else r.deleteFramebuffer(A.__webglFramebuffer[dt]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[dt])}else{if(Array.isArray(A.__webglFramebuffer))for(let dt=0;dt<A.__webglFramebuffer.length;dt++)r.deleteFramebuffer(A.__webglFramebuffer[dt]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let dt=0;dt<A.__webglColorRenderbuffer.length;dt++)A.__webglColorRenderbuffer[dt]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[dt]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const nt=U.textures;for(let dt=0,Mt=nt.length;dt<Mt;dt++){const gt=s.get(nt[dt]);gt.__webglTexture&&(r.deleteTexture(gt.__webglTexture),h.memory.textures--),s.remove(nt[dt])}s.remove(U)}let H=0;function it(){H=0}function rt(){const U=H;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),H+=1,U}function ht(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function mt(U,A){const nt=s.get(U);if(U.isVideoTexture&&Zt(U),U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){const dt=U.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(nt,U,A);return}}i.bindTexture(r.TEXTURE_2D,nt.__webglTexture,r.TEXTURE0+A)}function P(U,A){const nt=s.get(U);if(U.version>0&&nt.__version!==U.version){Z(nt,U,A);return}i.bindTexture(r.TEXTURE_2D_ARRAY,nt.__webglTexture,r.TEXTURE0+A)}function Q(U,A){const nt=s.get(U);if(U.version>0&&nt.__version!==U.version){Z(nt,U,A);return}i.bindTexture(r.TEXTURE_3D,nt.__webglTexture,r.TEXTURE0+A)}function K(U,A){const nt=s.get(U);if(U.version>0&&nt.__version!==U.version){ut(nt,U,A);return}i.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture,r.TEXTURE0+A)}const St={[Wh]:r.REPEAT,[bs]:r.CLAMP_TO_EDGE,[jh]:r.MIRRORED_REPEAT},bt={[Ai]:r.NEAREST,[gS]:r.NEAREST_MIPMAP_NEAREST,[ic]:r.NEAREST_MIPMAP_LINEAR,[Ni]:r.LINEAR,[eh]:r.LINEAR_MIPMAP_NEAREST,[Ts]:r.LINEAR_MIPMAP_LINEAR},z={[SS]:r.NEVER,[RS]:r.ALWAYS,[MS]:r.LESS,[$_]:r.LEQUAL,[ES]:r.EQUAL,[AS]:r.GEQUAL,[bS]:r.GREATER,[TS]:r.NOTEQUAL};function at(U,A){if(A.type===oa&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ni||A.magFilter===eh||A.magFilter===ic||A.magFilter===Ts||A.minFilter===Ni||A.minFilter===eh||A.minFilter===ic||A.minFilter===Ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(U,r.TEXTURE_WRAP_S,St[A.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,St[A.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,St[A.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,bt[A.magFilter]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,bt[A.minFilter]),A.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,z[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ai||A.minFilter!==ic&&A.minFilter!==Ts||A.type===oa&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(U,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function yt(U,A){let nt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",I));const dt=A.source;let Mt=y.get(dt);Mt===void 0&&(Mt={},y.set(dt,Mt));const gt=ht(A);if(gt!==U.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:r.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),Mt[gt].usedTimes++;const Xt=Mt[U.__cacheKey];Xt!==void 0&&(Mt[U.__cacheKey].usedTimes--,Xt.usedTimes===0&&D(A)),U.__cacheKey=gt,U.__webglTexture=Mt[gt].texture}return nt}function Z(U,A,nt){let dt=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(dt=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(dt=r.TEXTURE_3D);const Mt=yt(U,A),gt=A.source;i.bindTexture(dt,U.__webglTexture,r.TEXTURE0+nt);const Xt=s.get(gt);if(gt.version!==Xt.__version||Mt===!0){i.activeTexture(r.TEXTURE0+nt);const Ut=Ee.getPrimaries(Ee.workingColorSpace),zt=A.colorSpace===Xa?null:Ee.getPrimaries(A.colorSpace),me=A.colorSpace===Xa||Ut===zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let At=b(A.image,!1,l.maxTextureSize);At=De(A,At);const Pt=c.convert(A.format,A.colorSpace),Yt=c.convert(A.type);let Wt=L(A.internalFormat,Pt,Yt,A.colorSpace,A.isVideoTexture);at(dt,A);let Ot;const Jt=A.mipmaps,ae=A.isVideoTexture!==!0,ze=Xt.__version===void 0||Mt===!0,k=gt.dataReady,Rt=q(A,At);if(A.isDepthTexture)Wt=w(A.format===Lr,A.type),ze&&(ae?i.texStorage2D(r.TEXTURE_2D,1,Wt,At.width,At.height):i.texImage2D(r.TEXTURE_2D,0,Wt,At.width,At.height,0,Pt,Yt,null));else if(A.isDataTexture)if(Jt.length>0){ae&&ze&&i.texStorage2D(r.TEXTURE_2D,Rt,Wt,Jt[0].width,Jt[0].height);for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],ae?k&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(r.TEXTURE_2D,ct,Wt,Ot.width,Ot.height,0,Pt,Yt,Ot.data);A.generateMipmaps=!1}else ae?(ze&&i.texStorage2D(r.TEXTURE_2D,Rt,Wt,At.width,At.height),k&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,At.width,At.height,Pt,Yt,At.data)):i.texImage2D(r.TEXTURE_2D,0,Wt,At.width,At.height,0,Pt,Yt,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ae&&ze&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,Wt,Jt[0].width,Jt[0].height,At.depth);for(let ct=0,vt=Jt.length;ct<vt;ct++)if(Ot=Jt[ct],A.format!==Ti)if(Pt!==null)if(ae){if(k)if(A.layerUpdates.size>0){const Ct=T_(Ot.width,Ot.height,A.format,A.type);for(const Lt of A.layerUpdates){const $t=Ot.data.subarray(Lt*Ct/Ot.data.BYTES_PER_ELEMENT,(Lt+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,Lt,Ot.width,Ot.height,1,Pt,$t)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Pt,Ot.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ct,Wt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?k&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,ct,0,0,0,Ot.width,Ot.height,At.depth,Pt,Yt,Ot.data):i.texImage3D(r.TEXTURE_2D_ARRAY,ct,Wt,Ot.width,Ot.height,At.depth,0,Pt,Yt,Ot.data)}else{ae&&ze&&i.texStorage2D(r.TEXTURE_2D,Rt,Wt,Jt[0].width,Jt[0].height);for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],A.format!==Ti?Pt!==null?ae?k&&i.compressedTexSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Ot.data):i.compressedTexImage2D(r.TEXTURE_2D,ct,Wt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?k&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Ot.width,Ot.height,Pt,Yt,Ot.data):i.texImage2D(r.TEXTURE_2D,ct,Wt,Ot.width,Ot.height,0,Pt,Yt,Ot.data)}else if(A.isDataArrayTexture)if(ae){if(ze&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,Wt,At.width,At.height,At.depth),k)if(A.layerUpdates.size>0){const ct=T_(At.width,At.height,A.format,A.type);for(const vt of A.layerUpdates){const Ct=At.data.subarray(vt*ct/At.data.BYTES_PER_ELEMENT,(vt+1)*ct/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,vt,At.width,At.height,1,Pt,Yt,Ct)}A.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,Wt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(A.isData3DTexture)ae?(ze&&i.texStorage3D(r.TEXTURE_3D,Rt,Wt,At.width,At.height,At.depth),k&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Pt,Yt,At.data)):i.texImage3D(r.TEXTURE_3D,0,Wt,At.width,At.height,At.depth,0,Pt,Yt,At.data);else if(A.isFramebufferTexture){if(ze)if(ae)i.texStorage2D(r.TEXTURE_2D,Rt,Wt,At.width,At.height);else{let ct=At.width,vt=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(r.TEXTURE_2D,Ct,Wt,ct,vt,0,Pt,Yt,null),ct>>=1,vt>>=1}}else if(Jt.length>0){if(ae&&ze){const ct=qt(Jt[0]);i.texStorage2D(r.TEXTURE_2D,Rt,Wt,ct.width,ct.height)}for(let ct=0,vt=Jt.length;ct<vt;ct++)Ot=Jt[ct],ae?k&&i.texSubImage2D(r.TEXTURE_2D,ct,0,0,Pt,Yt,Ot):i.texImage2D(r.TEXTURE_2D,ct,Wt,Pt,Yt,Ot);A.generateMipmaps=!1}else if(ae){if(ze){const ct=qt(At);i.texStorage2D(r.TEXTURE_2D,Rt,Wt,ct.width,ct.height)}k&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Pt,Yt,At)}else i.texImage2D(r.TEXTURE_2D,0,Wt,Pt,Yt,At);M(A)&&v(dt),Xt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function ut(U,A,nt){if(A.image.length!==6)return;const dt=yt(U,A),Mt=A.source;i.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+nt);const gt=s.get(Mt);if(Mt.version!==gt.__version||dt===!0){i.activeTexture(r.TEXTURE0+nt);const Xt=Ee.getPrimaries(Ee.workingColorSpace),Ut=A.colorSpace===Xa?null:Ee.getPrimaries(A.colorSpace),zt=A.colorSpace===Xa||Xt===Ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const me=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,Pt=[];for(let vt=0;vt<6;vt++)!me&&!At?Pt[vt]=b(A.image[vt],!0,l.maxCubemapSize):Pt[vt]=At?A.image[vt].image:A.image[vt],Pt[vt]=De(A,Pt[vt]);const Yt=Pt[0],Wt=c.convert(A.format,A.colorSpace),Ot=c.convert(A.type),Jt=L(A.internalFormat,Wt,Ot,A.colorSpace),ae=A.isVideoTexture!==!0,ze=gt.__version===void 0||dt===!0,k=Mt.dataReady;let Rt=q(A,Yt);at(r.TEXTURE_CUBE_MAP,A);let ct;if(me){ae&&ze&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Jt,Yt.width,Yt.height);for(let vt=0;vt<6;vt++){ct=Pt[vt].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const Lt=ct[Ct];A.format!==Ti?Wt!==null?ae?k&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Lt.width,Lt.height,Wt,Lt.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,0,0,Lt.width,Lt.height,Wt,Ot,Lt.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct,Jt,Lt.width,Lt.height,0,Wt,Ot,Lt.data)}}}else{if(ct=A.mipmaps,ae&&ze){ct.length>0&&Rt++;const vt=qt(Pt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,Jt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){ae?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Pt[vt].width,Pt[vt].height,Wt,Ot,Pt[vt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,Pt[vt].width,Pt[vt].height,0,Wt,Ot,Pt[vt].data);for(let Ct=0;Ct<ct.length;Ct++){const $t=ct[Ct].image[vt].image;ae?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,$t.width,$t.height,Wt,Ot,$t.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,$t.width,$t.height,0,Wt,Ot,$t.data)}}else{ae?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Wt,Ot,Pt[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Jt,Wt,Ot,Pt[vt]);for(let Ct=0;Ct<ct.length;Ct++){const Lt=ct[Ct];ae?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,0,0,Wt,Ot,Lt.image[vt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct+1,Jt,Wt,Ot,Lt.image[vt])}}}M(A)&&v(r.TEXTURE_CUBE_MAP),gt.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Et(U,A,nt,dt,Mt,gt){const Xt=c.convert(nt.format,nt.colorSpace),Ut=c.convert(nt.type),zt=L(nt.internalFormat,Xt,Ut,nt.colorSpace),me=s.get(A),At=s.get(nt);if(At.__renderTarget=A,!me.__hasExternalTextures){const Pt=Math.max(1,A.width>>gt),Yt=Math.max(1,A.height>>gt);Mt===r.TEXTURE_3D||Mt===r.TEXTURE_2D_ARRAY?i.texImage3D(Mt,gt,zt,Pt,Yt,A.depth,0,Xt,Ut,null):i.texImage2D(Mt,gt,zt,Pt,Yt,0,Xt,Ut,null)}i.bindFramebuffer(r.FRAMEBUFFER,U),pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,dt,Mt,At.__webglTexture,0,ce(A)):(Mt===r.TEXTURE_2D||Mt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,dt,Mt,At.__webglTexture,gt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function xt(U,A,nt){if(r.bindRenderbuffer(r.RENDERBUFFER,U),A.depthBuffer){const dt=A.depthTexture,Mt=dt&&dt.isDepthTexture?dt.type:null,gt=w(A.stencilBuffer,Mt),Xt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=ce(A);pe(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut,gt,A.width,A.height):nt?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,gt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,gt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Xt,r.RENDERBUFFER,U)}else{const dt=A.textures;for(let Mt=0;Mt<dt.length;Mt++){const gt=dt[Mt],Xt=c.convert(gt.format,gt.colorSpace),Ut=c.convert(gt.type),zt=L(gt.internalFormat,Xt,Ut,gt.colorSpace),me=ce(A);nt&&pe(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,me,zt,A.width,A.height):pe(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,me,zt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,zt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ht(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=s.get(A.depthTexture);dt.__renderTarget=A,(!dt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),mt(A.depthTexture,0);const Mt=dt.__webglTexture,gt=ce(A);if(A.depthTexture.format===Tr)pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Mt,0);else if(A.depthTexture.format===Lr)pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0,gt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function It(U){const A=s.get(U),nt=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){const dt=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),dt){const Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,dt.removeEventListener("dispose",Mt)};dt.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=dt}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Ht(A.__webglFramebuffer,U)}else if(nt){A.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[dt]),A.__webglDepthbuffer[dt]===void 0)A.__webglDepthbuffer[dt]=r.createRenderbuffer(),xt(A.__webglDepthbuffer[dt],U,!1);else{const Mt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[dt];r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),xt(A.__webglDepthbuffer,U,!1);else{const dt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,Mt)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function ne(U,A,nt){const dt=s.get(U);A!==void 0&&Et(dt.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),nt!==void 0&&It(U)}function Oe(U){const A=U.texture,nt=s.get(U),dt=s.get(A);U.addEventListener("dispose",O);const Mt=U.textures,gt=U.isWebGLCubeRenderTarget===!0,Xt=Mt.length>1;if(Xt||(dt.__webglTexture===void 0&&(dt.__webglTexture=r.createTexture()),dt.__version=A.version,h.memory.textures++),gt){nt.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer[Ut]=[];for(let zt=0;zt<A.mipmaps.length;zt++)nt.__webglFramebuffer[Ut][zt]=r.createFramebuffer()}else nt.__webglFramebuffer[Ut]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Ut=0;Ut<A.mipmaps.length;Ut++)nt.__webglFramebuffer[Ut]=r.createFramebuffer()}else nt.__webglFramebuffer=r.createFramebuffer();if(Xt)for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const me=s.get(Mt[Ut]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),h.memory.textures++)}if(U.samples>0&&pe(U)===!1){nt.__webglMultisampledFramebuffer=r.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Ut=0;Ut<Mt.length;Ut++){const zt=Mt[Ut];nt.__webglColorRenderbuffer[Ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,nt.__webglColorRenderbuffer[Ut]);const me=c.convert(zt.format,zt.colorSpace),At=c.convert(zt.type),Pt=L(zt.internalFormat,me,At,zt.colorSpace,U.isXRRenderTarget===!0),Yt=ce(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,Pt,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,nt.__webglColorRenderbuffer[Ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&(nt.__webglDepthRenderbuffer=r.createRenderbuffer(),xt(nt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(gt){i.bindTexture(r.TEXTURE_CUBE_MAP,dt.__webglTexture),at(r.TEXTURE_CUBE_MAP,A);for(let Ut=0;Ut<6;Ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)Et(nt.__webglFramebuffer[Ut][zt],U,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,zt);else Et(nt.__webglFramebuffer[Ut],U,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);M(A)&&v(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const me=Mt[Ut],At=s.get(me);i.bindTexture(r.TEXTURE_2D,At.__webglTexture),at(r.TEXTURE_2D,me),Et(nt.__webglFramebuffer,U,me,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,0),M(me)&&v(r.TEXTURE_2D)}i.unbindTexture()}else{let Ut=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ut=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Ut,dt.__webglTexture),at(Ut,A),A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)Et(nt.__webglFramebuffer[zt],U,A,r.COLOR_ATTACHMENT0,Ut,zt);else Et(nt.__webglFramebuffer,U,A,r.COLOR_ATTACHMENT0,Ut,0);M(A)&&v(Ut),i.unbindTexture()}U.depthBuffer&&It(U)}function ue(U){const A=U.textures;for(let nt=0,dt=A.length;nt<dt;nt++){const Mt=A[nt];if(M(Mt)){const gt=B(U),Xt=s.get(Mt).__webglTexture;i.bindTexture(gt,Xt),v(gt),i.unbindTexture()}}}const Xe=[],j=[];function An(U){if(U.samples>0){if(pe(U)===!1){const A=U.textures,nt=U.width,dt=U.height;let Mt=r.COLOR_BUFFER_BIT;const gt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Xt=s.get(U),Ut=A.length>1;if(Ut)for(let zt=0;zt<A.length;zt++)i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let zt=0;zt<A.length;zt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Mt|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Mt|=r.STENCIL_BUFFER_BIT)),Ut){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Xt.__webglColorRenderbuffer[zt]);const me=s.get(A[zt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,me,0)}r.blitFramebuffer(0,0,nt,dt,0,0,nt,dt,Mt,r.NEAREST),p===!0&&(Xe.length=0,j.length=0,Xe.push(r.COLOR_ATTACHMENT0+zt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Xe.push(gt),j.push(gt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,j)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Xe))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ut)for(let zt=0;zt<A.length;zt++){i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,Xt.__webglColorRenderbuffer[zt]);const me=s.get(A[zt]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,me,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&p){const A=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function ce(U){return Math.min(l.maxSamples,U.samples)}function pe(U){const A=s.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Zt(U){const A=h.render.frame;g.get(U)!==A&&(g.set(U,A),U.update())}function De(U,A){const nt=U.colorSpace,dt=U.format,Mt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||nt!==Or&&nt!==Xa&&(Ee.getTransfer(nt)===He?(dt!==Ti||Mt!==ua)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),A}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=rt,this.resetTextureUnits=it,this.setTexture2D=mt,this.setTexture2DArray=P,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=ne,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=An,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pe}function U1(r,t){function i(s,l=Xa){let c;const h=Ee.getTransfer(l);if(s===ua)return r.UNSIGNED_BYTE;if(s===Td)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Ad)return r.UNSIGNED_SHORT_5_5_5_1;if(s===W_)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===k_)return r.BYTE;if(s===X_)return r.SHORT;if(s===Vo)return r.UNSIGNED_SHORT;if(s===bd)return r.INT;if(s===Rs)return r.UNSIGNED_INT;if(s===oa)return r.FLOAT;if(s===ko)return r.HALF_FLOAT;if(s===j_)return r.ALPHA;if(s===q_)return r.RGB;if(s===Ti)return r.RGBA;if(s===Y_)return r.LUMINANCE;if(s===Z_)return r.LUMINANCE_ALPHA;if(s===Tr)return r.DEPTH_COMPONENT;if(s===Lr)return r.DEPTH_STENCIL;if(s===K_)return r.RED;if(s===Rd)return r.RED_INTEGER;if(s===Q_)return r.RG;if(s===Cd)return r.RG_INTEGER;if(s===wd)return r.RGBA_INTEGER;if(s===wc||s===Dc||s===Uc||s===Lc)if(h===He)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===wc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Dc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Uc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Lc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===wc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Dc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Uc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Lc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===qh||s===Yh||s===Zh||s===Kh)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===qh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Yh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Zh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Kh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Qh||s===Jh||s===$h)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Qh||s===Jh)return h===He?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===$h)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===td||s===ed||s===nd||s===id||s===ad||s===sd||s===rd||s===od||s===ld||s===cd||s===ud||s===fd||s===hd||s===dd)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===td)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===ed)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===nd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===id)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ad)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===sd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===rd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===od)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ld)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===cd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ud)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===fd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===hd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===dd)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Nc||s===pd||s===md)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Nc)return h===He?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===pd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===md)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===J_||s===gd||s===_d||s===vd)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Nc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===gd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===_d)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===vd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ur?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}class L1 extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class As extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const N1={type:"move"};class Dh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new As,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new As,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new As,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const b of t.hand.values()){const M=i.getJointPose(b,s),v=this._getHandJoint(m,b);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],y=g.position.distanceTo(_.position),S=.02,E=.005;m.inputState.pinching&&y>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&y<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(N1)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new As;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`;class P1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Wn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Za({vertexShader:O1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Tn(new ha(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B1 extends zr{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,g=null,_=null,y=null,S=null,E=null;const b=new P1,M=i.getContextAttributes();let v=null,B=null;const L=[],w=[],q=new we;let I=null;const O=new pi;O.viewport=new Qe;const V=new pi;V.viewport=new Qe;const D=[O,V],C=new L1;let H=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=L[Z];return ut===void 0&&(ut=new Dh,L[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=L[Z];return ut===void 0&&(ut=new Dh,L[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=L[Z];return ut===void 0&&(ut=new Dh,L[Z]=ut),ut.getHandSpace()};function rt(Z){const ut=w.indexOf(Z.inputSource);if(ut===-1)return;const Et=L[ut];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,m||h),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ht(){l.removeEventListener("select",rt),l.removeEventListener("selectstart",rt),l.removeEventListener("selectend",rt),l.removeEventListener("squeeze",rt),l.removeEventListener("squeezestart",rt),l.removeEventListener("squeezeend",rt),l.removeEventListener("end",ht),l.removeEventListener("inputsourceschange",mt);for(let Z=0;Z<L.length;Z++){const ut=w[Z];ut!==null&&(w[Z]=null,L[Z].disconnect(ut))}H=null,it=null,b.reset(),t.setRenderTarget(v),S=null,y=null,_=null,l=null,B=null,yt.stop(),s.isPresenting=!1,t.setPixelRatio(I),t.setSize(q.width,q.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){c=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){d=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(Z){m=Z},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(Z){if(l=Z,l!==null){if(v=t.getRenderTarget(),l.addEventListener("select",rt),l.addEventListener("selectstart",rt),l.addEventListener("selectend",rt),l.addEventListener("squeeze",rt),l.addEventListener("squeezestart",rt),l.addEventListener("squeezeend",rt),l.addEventListener("end",ht),l.addEventListener("inputsourceschange",mt),M.xrCompatible!==!0&&await i.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(q),l.renderState.layers===void 0){const ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,ut),l.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),B=new Cs(S.framebufferWidth,S.framebufferHeight,{format:Ti,type:ua,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let ut=null,Et=null,xt=null;M.depth&&(xt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ut=M.stencil?Lr:Tr,Et=M.stencil?Ur:Rs);const Ht={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:c};_=new XRWebGLBinding(l,i),y=_.createProjectionLayer(Ht),l.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),B=new Cs(y.textureWidth,y.textureHeight,{format:Ti,type:ua,depthTexture:new fv(y.textureWidth,y.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),yt.setContext(l),yt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function mt(Z){for(let ut=0;ut<Z.removed.length;ut++){const Et=Z.removed[ut],xt=w.indexOf(Et);xt>=0&&(w[xt]=null,L[xt].disconnect(Et))}for(let ut=0;ut<Z.added.length;ut++){const Et=Z.added[ut];let xt=w.indexOf(Et);if(xt===-1){for(let It=0;It<L.length;It++)if(It>=w.length){w.push(Et),xt=It;break}else if(w[It]===null){w[It]=Et,xt=It;break}if(xt===-1)break}const Ht=L[xt];Ht&&Ht.connect(Et)}}const P=new J,Q=new J;function K(Z,ut,Et){P.setFromMatrixPosition(ut.matrixWorld),Q.setFromMatrixPosition(Et.matrixWorld);const xt=P.distanceTo(Q),Ht=ut.projectionMatrix.elements,It=Et.projectionMatrix.elements,ne=Ht[14]/(Ht[10]-1),Oe=Ht[14]/(Ht[10]+1),ue=(Ht[9]+1)/Ht[5],Xe=(Ht[9]-1)/Ht[5],j=(Ht[8]-1)/Ht[0],An=(It[8]+1)/It[0],ce=ne*j,pe=ne*An,Zt=xt/(-j+An),De=Zt*-j;if(ut.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(De),Z.translateZ(Zt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ht[10]===-1)Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const qt=ne+Zt,U=Oe+Zt,A=ce-De,nt=pe+(xt-De),dt=ue*Oe/U*qt,Mt=Xe*Oe/U*qt;Z.projectionMatrix.makePerspective(A,nt,dt,Mt,qt,U),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function St(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(l===null)return;let ut=Z.near,Et=Z.far;b.texture!==null&&(b.depthNear>0&&(ut=b.depthNear),b.depthFar>0&&(Et=b.depthFar)),C.near=V.near=O.near=ut,C.far=V.far=O.far=Et,(H!==C.near||it!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,it=C.far),O.layers.mask=Z.layers.mask|2,V.layers.mask=Z.layers.mask|4,C.layers.mask=O.layers.mask|V.layers.mask;const xt=Z.parent,Ht=C.cameras;St(C,xt);for(let It=0;It<Ht.length;It++)St(Ht[It],xt);Ht.length===2?K(C,O,V):C.projectionMatrix.copy(O.projectionMatrix),bt(Z,C,xt)};function bt(Z,ut,Et){Et===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=xd*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(y===null&&S===null))return p},this.setFoveation=function(Z){p=Z,y!==null&&(y.fixedFoveation=Z),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Z)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(C)};let z=null;function at(Z,ut){if(g=ut.getViewerPose(m||h),E=ut,g!==null){const Et=g.views;S!==null&&(t.setRenderTargetFramebuffer(B,S.framebuffer),t.setRenderTarget(B));let xt=!1;Et.length!==C.cameras.length&&(C.cameras.length=0,xt=!0);for(let It=0;It<Et.length;It++){const ne=Et[It];let Oe=null;if(S!==null)Oe=S.getViewport(ne);else{const Xe=_.getViewSubImage(y,ne);Oe=Xe.viewport,It===0&&(t.setRenderTargetTextures(B,Xe.colorTexture,y.ignoreDepthValues?void 0:Xe.depthStencilTexture),t.setRenderTarget(B))}let ue=D[It];ue===void 0&&(ue=new pi,ue.layers.enable(It),ue.viewport=new Qe,D[It]=ue),ue.matrix.fromArray(ne.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(ne.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),It===0&&(C.matrix.copy(ue.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xt===!0&&C.cameras.push(ue)}const Ht=l.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const It=_.getDepthInformation(Et[0]);It&&It.isValid&&It.texture&&b.init(t,It,l.renderState)}}for(let Et=0;Et<L.length;Et++){const xt=w[Et],Ht=L[Et];xt!==null&&Ht!==void 0&&Ht.update(xt,ut,m||h)}z&&z(Z,ut),ut.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ut}),E=null}const yt=new uv;yt.setAnimationLoop(at),this.setAnimationLoop=function(Z){z=Z},this.dispose=function(){}}}const xs=new fa,F1=new qe;function I1(r,t){function i(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function s(M,v){v.color.getRGB(M.fogColor.value,ov(r)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function l(M,v,B,L,w){v.isMeshBasicMaterial||v.isMeshLambertMaterial?c(M,v):v.isMeshToonMaterial?(c(M,v),_(M,v)):v.isMeshPhongMaterial?(c(M,v),g(M,v)):v.isMeshStandardMaterial?(c(M,v),y(M,v),v.isMeshPhysicalMaterial&&S(M,v,w)):v.isMeshMatcapMaterial?(c(M,v),E(M,v)):v.isMeshDepthMaterial?c(M,v):v.isMeshDistanceMaterial?(c(M,v),b(M,v)):v.isMeshNormalMaterial?c(M,v):v.isLineBasicMaterial?(h(M,v),v.isLineDashedMaterial&&d(M,v)):v.isPointsMaterial?p(M,v,B,L):v.isSpriteMaterial?m(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,i(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===Xn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,i(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===Xn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,i(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,i(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);const B=t.get(v),L=B.envMap,w=B.envMapRotation;L&&(M.envMap.value=L,xs.copy(w),xs.x*=-1,xs.y*=-1,xs.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),M.envMapRotation.value.setFromMatrix4(F1.makeRotationFromEuler(xs)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap&&(M.lightMap.value=v.lightMap,M.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,M.lightMapTransform)),v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,M.aoMapTransform))}function h(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform))}function d(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function p(M,v,B,L){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*B,M.scale.value=L*.5,v.map&&(M.map.value=v.map,i(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function m(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,i(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,i(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function g(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function _(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function y(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,M.roughnessMapTransform)),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function S(M,v,B){M.ior.value=v.ior,v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Xn&&M.clearcoatNormalScale.value.negate())),v.dispersion>0&&(M.dispersion.value=v.dispersion),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=B.texture,M.transmissionSamplerSize.value.set(B.width,B.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,v){v.matcap&&(M.matcap.value=v.matcap)}function b(M,v){const B=t.get(v).light;M.referencePosition.value.setFromMatrixPosition(B.matrixWorld),M.nearDistance.value=B.shadow.camera.near,M.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function H1(r,t,i,s){let l={},c={},h=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(B,L){const w=L.program;s.uniformBlockBinding(B,w)}function m(B,L){let w=l[B.id];w===void 0&&(E(B),w=g(B),l[B.id]=w,B.addEventListener("dispose",M));const q=L.program;s.updateUBOMapping(B,q);const I=t.render.frame;c[B.id]!==I&&(y(B),c[B.id]=I)}function g(B){const L=_();B.__bindingPointIndex=L;const w=r.createBuffer(),q=B.__size,I=B.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,q,I),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,L,w),w}function _(){for(let B=0;B<d;B++)if(h.indexOf(B)===-1)return h.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(B){const L=l[B.id],w=B.uniforms,q=B.__cache;r.bindBuffer(r.UNIFORM_BUFFER,L);for(let I=0,O=w.length;I<O;I++){const V=Array.isArray(w[I])?w[I]:[w[I]];for(let D=0,C=V.length;D<C;D++){const H=V[D];if(S(H,I,D,q)===!0){const it=H.__offset,rt=Array.isArray(H.value)?H.value:[H.value];let ht=0;for(let mt=0;mt<rt.length;mt++){const P=rt[mt],Q=b(P);typeof P=="number"||typeof P=="boolean"?(H.__data[0]=P,r.bufferSubData(r.UNIFORM_BUFFER,it+ht,H.__data)):P.isMatrix3?(H.__data[0]=P.elements[0],H.__data[1]=P.elements[1],H.__data[2]=P.elements[2],H.__data[3]=0,H.__data[4]=P.elements[3],H.__data[5]=P.elements[4],H.__data[6]=P.elements[5],H.__data[7]=0,H.__data[8]=P.elements[6],H.__data[9]=P.elements[7],H.__data[10]=P.elements[8],H.__data[11]=0):(P.toArray(H.__data,ht),ht+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,it,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function S(B,L,w,q){const I=B.value,O=L+"_"+w;if(q[O]===void 0)return typeof I=="number"||typeof I=="boolean"?q[O]=I:q[O]=I.clone(),!0;{const V=q[O];if(typeof I=="number"||typeof I=="boolean"){if(V!==I)return q[O]=I,!0}else if(V.equals(I)===!1)return V.copy(I),!0}return!1}function E(B){const L=B.uniforms;let w=0;const q=16;for(let O=0,V=L.length;O<V;O++){const D=Array.isArray(L[O])?L[O]:[L[O]];for(let C=0,H=D.length;C<H;C++){const it=D[C],rt=Array.isArray(it.value)?it.value:[it.value];for(let ht=0,mt=rt.length;ht<mt;ht++){const P=rt[ht],Q=b(P),K=w%q,St=K%Q.boundary,bt=K+St;w+=St,bt!==0&&q-bt<Q.storage&&(w+=q-bt),it.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=w,w+=Q.storage}}}const I=w%q;return I>0&&(w+=q-I),B.__size=w,B.__cache={},this}function b(B){const L={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(L.boundary=4,L.storage=4):B.isVector2?(L.boundary=8,L.storage=8):B.isVector3||B.isColor?(L.boundary=16,L.storage=12):B.isVector4?(L.boundary=16,L.storage=16):B.isMatrix3?(L.boundary=48,L.storage=48):B.isMatrix4?(L.boundary=64,L.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),L}function M(B){const L=B.target;L.removeEventListener("dispose",M);const w=h.indexOf(L.__bindingPointIndex);h.splice(w,1),r.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function v(){for(const B in l)r.deleteBuffer(l[B]);h=[],l={},c={}}return{bind:p,update:m,dispose:v}}class gv{constructor(t={}){const{canvas:i=wS(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=t;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),b=new Int32Array(4);let M=null,v=null;const B=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=di,this.toneMapping=qa,this.toneMappingExposure=1;const w=this;let q=!1,I=0,O=0,V=null,D=-1,C=null;const H=new Qe,it=new Qe;let rt=null;const ht=new de(0);let mt=0,P=i.width,Q=i.height,K=1,St=null,bt=null;const z=new Qe(0,0,P,Q),at=new Qe(0,0,P,Q);let yt=!1;const Z=new Ud;let ut=!1,Et=!1;const xt=new qe,Ht=new qe,It=new J,ne=new Qe,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function Xe(){return V===null?K:1}let j=s;function An(R,X){return i.getContext(R,X)}try{const R={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Ed}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Lt,!1),j===null){const X="webgl2";if(j=An(X,R),j===null)throw An(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ce,pe,Zt,De,qt,U,A,nt,dt,Mt,gt,Xt,Ut,zt,me,At,Pt,Yt,Wt,Ot,Jt,ae,ze,k;function Rt(){ce=new jb(j),ce.init(),ae=new U1(j,ce),pe=new Hb(j,ce,t,ae),Zt=new C1(j,ce),pe.reverseDepthBuffer&&y&&Zt.buffers.depth.setReversed(!0),De=new Zb(j),qt=new d1,U=new D1(j,ce,Zt,qt,pe,ae,De),A=new Vb(w),nt=new Wb(w),dt=new nM(j),ze=new Fb(j,dt),Mt=new qb(j,dt,De,ze),gt=new Qb(j,Mt,dt,De),Wt=new Kb(j,pe,U),At=new Gb(qt),Xt=new h1(w,A,nt,ce,pe,ze,At),Ut=new I1(w,qt),zt=new m1,me=new S1(ce),Yt=new Bb(w,A,nt,Zt,gt,S,p),Pt=new A1(w,gt,pe),k=new H1(j,De,pe,Zt),Ot=new Ib(j,ce,De),Jt=new Yb(j,ce,De),De.programs=Xt.programs,w.capabilities=pe,w.extensions=ce,w.properties=qt,w.renderLists=zt,w.shadowMap=Pt,w.state=Zt,w.info=De}Rt();const ct=new B1(w,j);this.xr=ct,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const R=ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(P,Q,!1))},this.getSize=function(R){return R.set(P,Q)},this.setSize=function(R,X,ot=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=R,Q=X,i.width=Math.floor(R*K),i.height=Math.floor(X*K),ot===!0&&(i.style.width=R+"px",i.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(P*K,Q*K).floor()},this.setDrawingBufferSize=function(R,X,ot){P=R,Q=X,K=ot,i.width=Math.floor(R*ot),i.height=Math.floor(X*ot),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,X,ot,st){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,X,ot,st),Zt.viewport(H.copy(z).multiplyScalar(K).round())},this.getScissor=function(R){return R.copy(at)},this.setScissor=function(R,X,ot,st){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,X,ot,st),Zt.scissor(it.copy(at).multiplyScalar(K).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){Zt.setScissorTest(yt=R)},this.setOpaqueSort=function(R){St=R},this.setTransparentSort=function(R){bt=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,X=!0,ot=!0){let st=0;if(R){let W=!1;if(V!==null){const Tt=V.texture.format;W=Tt===wd||Tt===Cd||Tt===Rd}if(W){const Tt=V.texture.type,wt=Tt===ua||Tt===Rs||Tt===Vo||Tt===Ur||Tt===Td||Tt===Ad,Dt=Yt.getClearColor(),Gt=Yt.getClearAlpha(),te=Dt.r,Qt=Dt.g,Bt=Dt.b;wt?(E[0]=te,E[1]=Qt,E[2]=Bt,E[3]=Gt,j.clearBufferuiv(j.COLOR,0,E)):(b[0]=te,b[1]=Qt,b[2]=Bt,b[3]=Gt,j.clearBufferiv(j.COLOR,0,b))}else st|=j.COLOR_BUFFER_BIT}X&&(st|=j.DEPTH_BUFFER_BIT),ot&&(st|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Lt,!1),zt.dispose(),me.dispose(),qt.dispose(),A.dispose(),nt.dispose(),gt.dispose(),ze.dispose(),k.dispose(),Xt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Hr),ct.removeEventListener("sessionend",Gr),Ri.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const R=De.autoReset,X=Pt.enabled,ot=Pt.autoUpdate,st=Pt.needsUpdate,W=Pt.type;Rt(),De.autoReset=R,Pt.enabled=X,Pt.autoUpdate=ot,Pt.needsUpdate=st,Pt.type=W}function Lt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $t(R){const X=R.target;X.removeEventListener("dispose",$t),We(X)}function We(R){ln(R),qt.remove(R)}function ln(R){const X=qt.get(R).programs;X!==void 0&&(X.forEach(function(ot){Xt.releaseProgram(ot)}),R.isShaderMaterial&&Xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ot,st,W,Tt){X===null&&(X=Oe);const wt=W.isMesh&&W.matrixWorld.determinant()<0,Dt=kr(R,X,ot,st,W);Zt.setMaterial(st,wt);let Gt=ot.index,te=1;if(st.wireframe===!0){if(Gt=Mt.getWireframeAttribute(ot),Gt===void 0)return;te=2}const Qt=ot.drawRange,Bt=ot.attributes.position;let ye=Qt.start*te,Ue=(Qt.start+Qt.count)*te;Tt!==null&&(ye=Math.max(ye,Tt.start*te),Ue=Math.min(Ue,(Tt.start+Tt.count)*te)),Gt!==null?(ye=Math.max(ye,0),Ue=Math.min(Ue,Gt.count)):Bt!=null&&(ye=Math.max(ye,0),Ue=Math.min(Ue,Bt.count));const Pe=Ue-ye;if(Pe<0||Pe===1/0)return;ze.setup(W,st,Dt,ot,Gt);let Rn,ve=Ot;if(Gt!==null&&(Rn=dt.get(Gt),ve=Jt,ve.setIndex(Rn)),W.isMesh)st.wireframe===!0?(Zt.setLineWidth(st.wireframeLinewidth*Xe()),ve.setMode(j.LINES)):ve.setMode(j.TRIANGLES);else if(W.isLine){let Vt=st.linewidth;Vt===void 0&&(Vt=1),Zt.setLineWidth(Vt*Xe()),W.isLineSegments?ve.setMode(j.LINES):W.isLineLoop?ve.setMode(j.LINE_LOOP):ve.setMode(j.LINE_STRIP)}else W.isPoints?ve.setMode(j.POINTS):W.isSprite&&ve.setMode(j.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ve.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ve.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Vt=W._multiDrawStarts,cn=W._multiDrawCounts,ie=W._multiDrawCount,On=Gt?dt.get(Gt).bytesPerElement:1,da=qt.get(st).currentProgram.getUniforms();for(let yn=0;yn<ie;yn++)da.setValue(j,"_gl_DrawID",yn),ve.render(Vt[yn]/On,cn[yn])}else if(W.isInstancedMesh)ve.renderInstances(ye,Pe,W.count);else if(ot.isInstancedBufferGeometry){const Vt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,cn=Math.min(ot.instanceCount,Vt);ve.renderInstances(ye,Pe,cn)}else ve.render(ye,Pe)};function Se(R,X,ot){R.transparent===!0&&R.side===kn&&R.forceSinglePass===!1?(R.side=Xn,R.needsUpdate=!0,Ye(R,X,ot),R.side=Ya,R.needsUpdate=!0,Ye(R,X,ot),R.side=kn):Ye(R,X,ot)}this.compile=function(R,X,ot=null){ot===null&&(ot=R),v=me.get(ot),v.init(X),L.push(v),ot.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),R!==ot&&R.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();const st=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Tt=W.material;if(Tt)if(Array.isArray(Tt))for(let wt=0;wt<Tt.length;wt++){const Dt=Tt[wt];Se(Dt,ot,W),st.add(Dt)}else Se(Tt,ot,W),st.add(Tt)}),L.pop(),v=null,st},this.compileAsync=function(R,X,ot=null){const st=this.compile(R,X,ot);return new Promise(W=>{function Tt(){if(st.forEach(function(wt){qt.get(wt).currentProgram.isReady()&&st.delete(wt)}),st.size===0){W(R);return}setTimeout(Tt,10)}ce.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let vn=null;function mi(R){vn&&vn(R)}function Hr(){Ri.stop()}function Gr(){Ri.start()}const Ri=new uv;Ri.setAnimationLoop(mi),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(R){vn=R,ct.setAnimationLoop(R),R===null?Ri.stop():Ri.start()},ct.addEventListener("sessionstart",Hr),ct.addEventListener("sessionend",Gr),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(X),X=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,X,V),v=me.get(R,L.length),v.init(X),L.push(v),Ht.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Z.setFromProjectionMatrix(Ht),Et=this.localClippingEnabled,ut=At.init(this.clippingPlanes,Et),M=zt.get(R,B.length),M.init(),B.push(M),ct.enabled===!0&&ct.isPresenting===!0){const Tt=w.xr.getDepthSensingMesh();Tt!==null&&Ka(Tt,X,-1/0,w.sortObjects)}Ka(R,X,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(St,bt),ue=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ue&&Yt.addToRenderList(M,R),this.info.render.frame++,ut===!0&&At.beginShadows();const ot=v.state.shadowsArray;Pt.render(ot,R,X),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=M.opaque,W=M.transmissive;if(v.setupLights(),X.isArrayCamera){const Tt=X.cameras;if(W.length>0)for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Vr(st,W,R,Gt)}ue&&Yt.render(R);for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Gt=Tt[wt];Ds(M,R,Gt,Gt.viewport)}}else W.length>0&&Vr(st,W,R,X),ue&&Yt.render(R),Ds(M,R,X);V!==null&&(U.updateMultisampleRenderTarget(V),U.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(w,R,X),ze.resetDefaultState(),D=-1,C=null,L.pop(),L.length>0?(v=L[L.length-1],ut===!0&&At.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,B.pop(),B.length>0?M=B[B.length-1]:M=null};function Ka(R,X,ot,st){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){st&&ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ht);const wt=gt.update(R),Dt=R.material;Dt.visible&&M.push(R,wt,Dt,ot,ne.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){const wt=gt.update(R),Dt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ne.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ne.copy(wt.boundingSphere.center)),ne.applyMatrix4(R.matrixWorld).applyMatrix4(Ht)),Array.isArray(Dt)){const Gt=wt.groups;for(let te=0,Qt=Gt.length;te<Qt;te++){const Bt=Gt[te],ye=Dt[Bt.materialIndex];ye&&ye.visible&&M.push(R,wt,ye,ot,ne.z,Bt)}}else Dt.visible&&M.push(R,wt,Dt,ot,ne.z,null)}}const Tt=R.children;for(let wt=0,Dt=Tt.length;wt<Dt;wt++)Ka(Tt[wt],X,ot,st)}function Ds(R,X,ot,st){const W=R.opaque,Tt=R.transmissive,wt=R.transparent;v.setupLightsView(ot),ut===!0&&At.setGlobalState(w.clippingPlanes,ot),st&&Zt.viewport(H.copy(st)),W.length>0&&Qa(W,X,ot),Tt.length>0&&Qa(Tt,X,ot),wt.length>0&&Qa(wt,X,ot),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Vr(R,X,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[st.id]===void 0&&(v.state.transmissionRenderTarget[st.id]=new Cs(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?ko:ua,minFilter:Ts,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const Tt=v.state.transmissionRenderTarget[st.id],wt=st.viewport||H;Tt.setSize(wt.z,wt.w);const Dt=w.getRenderTarget();w.setRenderTarget(Tt),w.getClearColor(ht),mt=w.getClearAlpha(),mt<1&&w.setClearColor(16777215,.5),w.clear(),ue&&Yt.render(ot);const Gt=w.toneMapping;w.toneMapping=qa;const te=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),v.setupLightsView(st),ut===!0&&At.setGlobalState(w.clippingPlanes,st),Qa(R,ot,st),U.updateMultisampleRenderTarget(Tt),U.updateRenderTargetMipmap(Tt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Bt=0,ye=X.length;Bt<ye;Bt++){const Ue=X[Bt],Pe=Ue.object,Rn=Ue.geometry,ve=Ue.material,Vt=Ue.group;if(ve.side===kn&&Pe.layers.test(st.layers)){const cn=ve.side;ve.side=Xn,ve.needsUpdate=!0,gi(Pe,ot,st,Rn,ve,Vt),ve.side=cn,ve.needsUpdate=!0,Qt=!0}}Qt===!0&&(U.updateMultisampleRenderTarget(Tt),U.updateRenderTargetMipmap(Tt))}w.setRenderTarget(Dt),w.setClearColor(ht,mt),te!==void 0&&(st.viewport=te),w.toneMapping=Gt}function Qa(R,X,ot){const st=X.isScene===!0?X.overrideMaterial:null;for(let W=0,Tt=R.length;W<Tt;W++){const wt=R[W],Dt=wt.object,Gt=wt.geometry,te=st===null?wt.material:st,Qt=wt.group;Dt.layers.test(ot.layers)&&gi(Dt,X,ot,Gt,te,Qt)}}function gi(R,X,ot,st,W,Tt){R.onBeforeRender(w,X,ot,st,W,Tt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(w,X,ot,st,R,Tt),W.transparent===!0&&W.side===kn&&W.forceSinglePass===!1?(W.side=Xn,W.needsUpdate=!0,w.renderBufferDirect(ot,X,st,W,R,Tt),W.side=Ya,W.needsUpdate=!0,w.renderBufferDirect(ot,X,st,W,R,Tt),W.side=kn):w.renderBufferDirect(ot,X,st,W,R,Tt),R.onAfterRender(w,X,ot,st,W,Tt)}function Ye(R,X,ot){X.isScene!==!0&&(X=Oe);const st=qt.get(R),W=v.state.lights,Tt=v.state.shadowsArray,wt=W.state.version,Dt=Xt.getParameters(R,W.state,Tt,X,ot),Gt=Xt.getProgramCacheKey(Dt);let te=st.programs;st.environment=R.isMeshStandardMaterial?X.environment:null,st.fog=X.fog,st.envMap=(R.isMeshStandardMaterial?nt:A).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,te===void 0&&(R.addEventListener("dispose",$t),te=new Map,st.programs=te);let Qt=te.get(Gt);if(Qt!==void 0){if(st.currentProgram===Qt&&st.lightsStateVersion===wt)return Pi(R,Dt),Qt}else Dt.uniforms=Xt.getUniforms(R),R.onBeforeCompile(Dt,w),Qt=Xt.acquireProgram(Dt,Gt),te.set(Gt,Qt),st.uniforms=Dt.uniforms;const Bt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=At.uniform),Pi(R,Dt),st.needsLights=kc(R),st.lightsStateVersion=wt,st.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.directionalShadowMap.value=W.state.directionalShadowMap,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotShadowMap.value=W.state.spotShadowMap,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMap.value=W.state.pointShadowMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),st.currentProgram=Qt,st.uniformsList=null,Qt}function xn(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=Oc.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Pi(R,X){const ot=qt.get(R);ot.outputColorSpace=X.outputColorSpace,ot.batching=X.batching,ot.batchingColor=X.batchingColor,ot.instancing=X.instancing,ot.instancingColor=X.instancingColor,ot.instancingMorph=X.instancingMorph,ot.skinning=X.skinning,ot.morphTargets=X.morphTargets,ot.morphNormals=X.morphNormals,ot.morphColors=X.morphColors,ot.morphTargetsCount=X.morphTargetsCount,ot.numClippingPlanes=X.numClippingPlanes,ot.numIntersection=X.numClipIntersection,ot.vertexAlphas=X.vertexAlphas,ot.vertexTangents=X.vertexTangents,ot.toneMapping=X.toneMapping}function kr(R,X,ot,st,W){X.isScene!==!0&&(X=Oe),U.resetTextureUnits();const Tt=X.fog,wt=st.isMeshStandardMaterial?X.environment:null,Dt=V===null?w.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Or,Gt=(st.isMeshStandardMaterial?nt:A).get(st.envMap||wt),te=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Qt=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Bt=!!ot.morphAttributes.position,ye=!!ot.morphAttributes.normal,Ue=!!ot.morphAttributes.color;let Pe=qa;st.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Pe=w.toneMapping);const Rn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ve=Rn!==void 0?Rn.length:0,Vt=qt.get(st),cn=v.state.lights;if(ut===!0&&(Et===!0||R!==C)){const Cn=R===C&&st.id===D;At.setState(st,R,Cn)}let ie=!1;st.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==cn.state.version||Vt.outputColorSpace!==Dt||W.isBatchedMesh&&Vt.batching===!1||!W.isBatchedMesh&&Vt.batching===!0||W.isBatchedMesh&&Vt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Vt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Vt.instancing===!1||!W.isInstancedMesh&&Vt.instancing===!0||W.isSkinnedMesh&&Vt.skinning===!1||!W.isSkinnedMesh&&Vt.skinning===!0||W.isInstancedMesh&&Vt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Vt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Vt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Vt.instancingMorph===!1&&W.morphTexture!==null||Vt.envMap!==Gt||st.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==Qt||Vt.morphTargets!==Bt||Vt.morphNormals!==ye||Vt.morphColors!==Ue||Vt.toneMapping!==Pe||Vt.morphTargetsCount!==ve)&&(ie=!0):(ie=!0,Vt.__version=st.version);let On=Vt.currentProgram;ie===!0&&(On=Ye(st,X,W));let da=!1,yn=!1,pa=!1;const Ce=On.getUniforms(),ni=Vt.uniforms;if(Zt.useProgram(On.program)&&(da=!0,yn=!0,pa=!0),st.id!==D&&(D=st.id,yn=!0),da||C!==R){Zt.buffers.depth.getReversed()?(xt.copy(R.projectionMatrix),US(xt),LS(xt),Ce.setValue(j,"projectionMatrix",xt)):Ce.setValue(j,"projectionMatrix",R.projectionMatrix),Ce.setValue(j,"viewMatrix",R.matrixWorldInverse);const _i=Ce.map.cameraPosition;_i!==void 0&&_i.setValue(j,It.setFromMatrixPosition(R.matrixWorld)),pe.logarithmicDepthBuffer&&Ce.setValue(j,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ce.setValue(j,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,yn=!0,pa=!0)}if(W.isSkinnedMesh){Ce.setOptional(j,W,"bindMatrix"),Ce.setOptional(j,W,"bindMatrixInverse");const Cn=W.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Ce.setValue(j,"boneTexture",Cn.boneTexture,U))}W.isBatchedMesh&&(Ce.setOptional(j,W,"batchingTexture"),Ce.setValue(j,"batchingTexture",W._matricesTexture,U),Ce.setOptional(j,W,"batchingIdTexture"),Ce.setValue(j,"batchingIdTexture",W._indirectTexture,U),Ce.setOptional(j,W,"batchingColorTexture"),W._colorsTexture!==null&&Ce.setValue(j,"batchingColorTexture",W._colorsTexture,U));const pn=ot.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Wt.update(W,ot,On),(yn||Vt.receiveShadow!==W.receiveShadow)&&(Vt.receiveShadow=W.receiveShadow,Ce.setValue(j,"receiveShadow",W.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(ni.envMap.value=Gt,ni.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&X.environment!==null&&(ni.envMapIntensity.value=X.environmentIntensity),yn&&(Ce.setValue(j,"toneMappingExposure",w.toneMappingExposure),Vt.needsLights&&Vc(ni,pa),Tt&&st.fog===!0&&Ut.refreshFogUniforms(ni,Tt),Ut.refreshMaterialUniforms(ni,st,K,Q,v.state.transmissionRenderTarget[R.id]),Oc.upload(j,xn(Vt),ni,U)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Oc.upload(j,xn(Vt),ni,U),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ce.setValue(j,"center",W.center),Ce.setValue(j,"modelViewMatrix",W.modelViewMatrix),Ce.setValue(j,"normalMatrix",W.normalMatrix),Ce.setValue(j,"modelMatrix",W.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Cn=st.uniformsGroups;for(let _i=0,ii=Cn.length;_i<ii;_i++){const Bi=Cn[_i];k.update(Bi,On),k.bind(Bi,On)}}return On}function Vc(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function kc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,X,ot){qt.get(R.texture).__webglTexture=X,qt.get(R.depthTexture).__webglTexture=ot;const st=qt.get(R);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=ot===void 0,st.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,X){const ot=qt.get(R);ot.__webglFramebuffer=X,ot.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,ot=0){V=R,I=X,O=ot;let st=!0,W=null,Tt=!1,wt=!1;if(R){const Gt=qt.get(R);if(Gt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(j.FRAMEBUFFER,null),st=!1;else if(Gt.__webglFramebuffer===void 0)U.setupRenderTarget(R);else if(Gt.__hasExternalTextures)U.rebindTextures(R,qt.get(R.texture).__webglTexture,qt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Bt=R.depthTexture;if(Gt.__boundDepthTexture!==Bt){if(Bt!==null&&qt.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(R)}}const te=R.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(wt=!0);const Qt=qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?W=Qt[X][ot]:W=Qt[X],Tt=!0):R.samples>0&&U.useMultisampledRTT(R)===!1?W=qt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?W=Qt[ot]:W=Qt,H.copy(R.viewport),it.copy(R.scissor),rt=R.scissorTest}else H.copy(z).multiplyScalar(K).floor(),it.copy(at).multiplyScalar(K).floor(),rt=yt;if(Zt.bindFramebuffer(j.FRAMEBUFFER,W)&&st&&Zt.drawBuffers(R,W),Zt.viewport(H),Zt.scissor(it),Zt.setScissorTest(rt),Tt){const Gt=qt.get(R.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+X,Gt.__webglTexture,ot)}else if(wt){const Gt=qt.get(R.texture),te=X||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,Gt.__webglTexture,ot||0,te)}D=-1},this.readRenderTargetPixels=function(R,X,ot,st,W,Tt,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Zt.bindFramebuffer(j.FRAMEBUFFER,Dt);try{const Gt=R.texture,te=Gt.format,Qt=Gt.type;if(!pe.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-st&&ot>=0&&ot<=R.height-W&&j.readPixels(X,ot,st,W,ae.convert(te),ae.convert(Qt),Tt)}finally{const Gt=V!==null?qt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(j.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,X,ot,st,W,Tt,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Gt=R.texture,te=Gt.format,Qt=Gt.type;if(!pe.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=R.width-st&&ot>=0&&ot<=R.height-W){Zt.bindFramebuffer(j.FRAMEBUFFER,Dt);const Bt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Bt),j.bufferData(j.PIXEL_PACK_BUFFER,Tt.byteLength,j.STREAM_READ),j.readPixels(X,ot,st,W,ae.convert(te),ae.convert(Qt),0);const ye=V!==null?qt.get(V).__webglFramebuffer:null;Zt.bindFramebuffer(j.FRAMEBUFFER,ye);const Ue=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await DS(j,Ue,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Bt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Tt),j.deleteBuffer(Bt),j.deleteSync(Ue),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,X=null,ot=0){R.isTexture!==!0&&(Ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1]);const st=Math.pow(2,-ot),W=Math.floor(R.image.width*st),Tt=Math.floor(R.image.height*st),wt=X!==null?X.x:0,Dt=X!==null?X.y:0;U.setTexture2D(R,0),j.copyTexSubImage2D(j.TEXTURE_2D,ot,0,0,wt,Dt,W,Tt),Zt.unbindTexture()},this.copyTextureToTexture=function(R,X,ot=null,st=null,W=0){R.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,R=arguments[1],X=arguments[2],W=arguments[3]||0,ot=null);let Tt,wt,Dt,Gt,te,Qt,Bt,ye,Ue;const Pe=R.isCompressedTexture?R.mipmaps[W]:R.image;ot!==null?(Tt=ot.max.x-ot.min.x,wt=ot.max.y-ot.min.y,Dt=ot.isBox3?ot.max.z-ot.min.z:1,Gt=ot.min.x,te=ot.min.y,Qt=ot.isBox3?ot.min.z:0):(Tt=Pe.width,wt=Pe.height,Dt=Pe.depth||1,Gt=0,te=0,Qt=0),st!==null?(Bt=st.x,ye=st.y,Ue=st.z):(Bt=0,ye=0,Ue=0);const Rn=ae.convert(X.format),ve=ae.convert(X.type);let Vt;X.isData3DTexture?(U.setTexture3D(X,0),Vt=j.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(U.setTexture2DArray(X,0),Vt=j.TEXTURE_2D_ARRAY):(U.setTexture2D(X,0),Vt=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,X.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,X.unpackAlignment);const cn=j.getParameter(j.UNPACK_ROW_LENGTH),ie=j.getParameter(j.UNPACK_IMAGE_HEIGHT),On=j.getParameter(j.UNPACK_SKIP_PIXELS),da=j.getParameter(j.UNPACK_SKIP_ROWS),yn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Pe.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Pe.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Gt),j.pixelStorei(j.UNPACK_SKIP_ROWS,te),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Qt);const pa=R.isDataArrayTexture||R.isData3DTexture,Ce=X.isDataArrayTexture||X.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const ni=qt.get(R),pn=qt.get(X),Cn=qt.get(ni.__renderTarget),_i=qt.get(pn.__renderTarget);Zt.bindFramebuffer(j.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Zt.bindFramebuffer(j.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let ii=0;ii<Dt;ii++)pa&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qt.get(R).__webglTexture,W,Qt+ii),R.isDepthTexture?(Ce&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qt.get(X).__webglTexture,W,Ue+ii),j.blitFramebuffer(Gt,te,Tt,wt,Bt,ye,Tt,wt,j.DEPTH_BUFFER_BIT,j.NEAREST)):Ce?j.copyTexSubImage3D(Vt,W,Bt,ye,Ue+ii,Gt,te,Tt,wt):j.copyTexSubImage2D(Vt,W,Bt,ye,Ue+ii,Gt,te,Tt,wt);Zt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ce?R.isDataTexture||R.isData3DTexture?j.texSubImage3D(Vt,W,Bt,ye,Ue,Tt,wt,Dt,Rn,ve,Pe.data):X.isCompressedArrayTexture?j.compressedTexSubImage3D(Vt,W,Bt,ye,Ue,Tt,wt,Dt,Rn,Pe.data):j.texSubImage3D(Vt,W,Bt,ye,Ue,Tt,wt,Dt,Rn,ve,Pe):R.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,W,Bt,ye,Tt,wt,Rn,ve,Pe.data):R.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,W,Bt,ye,Pe.width,Pe.height,Rn,Pe.data):j.texSubImage2D(j.TEXTURE_2D,W,Bt,ye,Tt,wt,Rn,ve,Pe);j.pixelStorei(j.UNPACK_ROW_LENGTH,cn),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ie),j.pixelStorei(j.UNPACK_SKIP_PIXELS,On),j.pixelStorei(j.UNPACK_SKIP_ROWS,da),j.pixelStorei(j.UNPACK_SKIP_IMAGES,yn),W===0&&X.generateMipmaps&&j.generateMipmap(Vt),Zt.unbindTexture()},this.copyTextureToTexture3D=function(R,X,ot=null,st=null,W=0){return R.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,st=arguments[1]||null,R=arguments[2],X=arguments[3],W=arguments[4]||0),Ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,X,ot,st,W)},this.initRenderTarget=function(R){qt.get(R).__webglFramebuffer===void 0&&U.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?U.setTextureCube(R,0):R.isData3DTexture?U.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?U.setTexture2DArray(R,0):U.setTexture2D(R,0),Zt.unbindTexture()},this.resetState=function(){I=0,O=0,V=null,Zt.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ee._getUnpackColorSpace()}}class _v extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fa,this.environmentIntensity=1,this.environmentRotation=new fa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class ws extends Pr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Bc=new J,Fc=new J,A_=new qe,Io=new Dd,bc=new qo,Uh=new J,R_=new J;class Ir extends fn{constructor(t=new _n,i=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Bc.fromBufferAttribute(i,l-1),Fc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Bc.distanceTo(Fc);t.setAttribute("lineDistance",new on(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),bc.copy(s.boundingSphere),bc.applyMatrix4(l),bc.radius+=c,t.ray.intersectsSphere(bc)===!1)return;A_.copy(l).invert(),Io.copy(t.ray).applyMatrix4(A_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,g=s.index,y=s.attributes.position;if(g!==null){const S=Math.max(0,h.start),E=Math.min(g.count,h.start+h.count);for(let b=S,M=E-1;b<M;b+=m){const v=g.getX(b),B=g.getX(b+1),L=Tc(this,t,Io,p,v,B);L&&i.push(L)}if(this.isLineLoop){const b=g.getX(E-1),M=g.getX(S),v=Tc(this,t,Io,p,b,M);v&&i.push(v)}}else{const S=Math.max(0,h.start),E=Math.min(y.count,h.start+h.count);for(let b=S,M=E-1;b<M;b+=m){const v=Tc(this,t,Io,p,b,b+1);v&&i.push(v)}if(this.isLineLoop){const b=Tc(this,t,Io,p,E-1,S);b&&i.push(b)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Tc(r,t,i,s,l,c){const h=r.geometry.attributes.position;if(Bc.fromBufferAttribute(h,l),Fc.fromBufferAttribute(h,c),i.distanceSqToSegment(Bc,Fc,Uh,R_)>s)return;Uh.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(Uh);if(!(p<t.near||p>t.far))return{distance:p,point:R_.clone().applyMatrix4(r.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:r}}const C_=new J,w_=new J;class G1 extends Ir{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)C_.fromBufferAttribute(i,l),w_.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+C_.distanceTo(w_);t.setAttribute("lineDistance",new on(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vv extends Pr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const D_=new qe,Sd=new Dd,Ac=new qo,Rc=new J;class V1 extends fn{constructor(t=new _n,i=new vv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ac.copy(s.boundingSphere),Ac.applyMatrix4(l),Ac.radius+=c,t.ray.intersectsSphere(Ac)===!1)return;D_.copy(l).invert(),Sd.copy(t.ray).applyMatrix4(D_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=s.index,_=s.attributes.position;if(m!==null){const y=Math.max(0,h.start),S=Math.min(m.count,h.start+h.count);for(let E=y,b=S;E<b;E++){const M=m.getX(E);Rc.fromBufferAttribute(_,M),U_(Rc,M,p,l,t,i,this)}}else{const y=Math.max(0,h.start),S=Math.min(_.count,h.start+h.count);for(let E=y,b=S;E<b;E++)Rc.fromBufferAttribute(_,E),U_(Rc,E,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function U_(r,t,i,s,l,c,h){const d=Sd.distanceSqToPoint(r);if(d<i){const p=new J;Sd.closestPointToPoint(r,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class Od extends _n{constructor(t=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const g=[],_=[],y=[],S=[];let E=0;const b=[],M=s/2;let v=0;B(),h===!1&&(t>0&&L(!0),i>0&&L(!1)),this.setIndex(g),this.setAttribute("position",new on(_,3)),this.setAttribute("normal",new on(y,3)),this.setAttribute("uv",new on(S,2));function B(){const w=new J,q=new J;let I=0;const O=(i-t)/s;for(let V=0;V<=c;V++){const D=[],C=V/c,H=C*(i-t)+t;for(let it=0;it<=l;it++){const rt=it/l,ht=rt*p+d,mt=Math.sin(ht),P=Math.cos(ht);q.x=H*mt,q.y=-C*s+M,q.z=H*P,_.push(q.x,q.y,q.z),w.set(mt,O,P).normalize(),y.push(w.x,w.y,w.z),S.push(rt,1-C),D.push(E++)}b.push(D)}for(let V=0;V<l;V++)for(let D=0;D<c;D++){const C=b[D][V],H=b[D+1][V],it=b[D+1][V+1],rt=b[D][V+1];(t>0||D!==0)&&(g.push(C,H,rt),I+=3),(i>0||D!==c-1)&&(g.push(H,it,rt),I+=3)}m.addGroup(v,I,0),v+=I}function L(w){const q=E,I=new we,O=new J;let V=0;const D=w===!0?t:i,C=w===!0?1:-1;for(let it=1;it<=l;it++)_.push(0,M*C,0),y.push(0,C,0),S.push(.5,.5),E++;const H=E;for(let it=0;it<=l;it++){const ht=it/l*p+d,mt=Math.cos(ht),P=Math.sin(ht);O.x=D*P,O.y=M*C,O.z=D*mt,_.push(O.x,O.y,O.z),y.push(0,C,0),I.x=mt*.5+.5,I.y=P*.5*C+.5,S.push(I.x,I.y),E++}for(let it=0;it<l;it++){const rt=q+it,ht=H+it;w===!0?g.push(ht,ht+1,rt):g.push(ht+1,ht,rt),V+=3}m.addGroup(v,V,w===!0?1:2),v+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Od(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zd extends _n{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let m=0;const g=[],_=new J,y=new J,S=[],E=[],b=[],M=[];for(let v=0;v<=s;v++){const B=[],L=v/s;let w=0;v===0&&h===0?w=.5/i:v===s&&p===Math.PI&&(w=-.5/i);for(let q=0;q<=i;q++){const I=q/i;_.x=-t*Math.cos(l+I*c)*Math.sin(h+L*d),_.y=t*Math.cos(h+L*d),_.z=t*Math.sin(l+I*c)*Math.sin(h+L*d),E.push(_.x,_.y,_.z),y.copy(_).normalize(),b.push(y.x,y.y,y.z),M.push(I+w,1-L),B.push(m++)}g.push(B)}for(let v=0;v<s;v++)for(let B=0;B<i;B++){const L=g[v][B+1],w=g[v][B],q=g[v+1][B],I=g[v+1][B+1];(v!==0||h>0)&&S.push(L,w,I),(v!==s-1||p<Math.PI)&&S.push(w,q,I)}this.setIndex(S),this.setAttribute("position",new on(E,3)),this.setAttribute("normal",new on(b,3)),this.setAttribute("uv",new on(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zd(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class k1 extends ws{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class xv extends fn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Lh=new qe,L_=new J,N_=new J;class X1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ud,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;L_.setFromMatrixPosition(t.matrixWorld),i.position.copy(L_),N_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(N_),i.updateMatrixWorld(),Lh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class W1 extends X1{constructor(){super(new Ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class j1 extends xv{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new W1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yv extends xv{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class q1 extends G1{constructor(t=10,i=10,s=4473924,l=8947848){s=new de(s),l=new de(l);const c=i/2,h=t/i,d=t/2,p=[],m=[];for(let y=0,S=0,E=-d;y<=i;y++,E+=h){p.push(-d,0,E,d,0,E),p.push(E,0,-d,E,0,d);const b=y===c?s:l;b.toArray(m,S),S+=3,b.toArray(m,S),S+=3,b.toArray(m,S),S+=3,b.toArray(m,S),S+=3}const g=new _n;g.setAttribute("position",new on(p,3)),g.setAttribute("color",new on(m,3));const _=new ws({vertexColors:!0,toneMapped:!1});super(g,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const O_=new J;let Cc,Nh;class Sv extends fn{constructor(t=new J(0,0,1),i=new J(0,0,0),s=1,l=16776960,c=s*.2,h=c*.2){super(),this.type="ArrowHelper",Cc===void 0&&(Cc=new _n,Cc.setAttribute("position",new on([0,0,0,0,1,0],3)),Nh=new Od(0,.5,1,5,1),Nh.translate(0,-.5,0)),this.position.copy(i),this.line=new Ir(Cc,new ws({color:l,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Tn(Nh,new zi({color:l,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(s,c,h)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{O_.set(t.z,0,-t.x).normalize();const i=Math.acos(t.y);this.quaternion.setFromAxisAngle(O_,i)}}setLength(t,i=t*.2,s=i*.2){this.line.scale.set(1,Math.max(1e-4,t-i),1),this.line.updateMatrix(),this.cone.scale.set(s,i,s),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ed}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ed);function Y1(r,t=4886754){const i=new As,s=[["leftShoulder","rightShoulder"],["leftShoulder","leftElbow"],["leftElbow","leftWrist"],["rightShoulder","rightElbow"],["rightElbow","rightWrist"],["leftShoulder","leftHip"],["rightShoulder","rightHip"],["leftHip","rightHip"],["leftHip","leftKnee"],["leftKnee","leftAnkle"],["rightHip","rightKnee"],["rightKnee","rightAnkle"],["leftShoulder","nose"],["rightShoulder","nose"]],l=new ws({color:t,linewidth:2});s.forEach(([d,p])=>{const m=r[d],g=r[p];if(m&&g){const _=new _n().setFromPoints([new J(m.x,m.y,0),new J(g.x,g.y,0)]),y=new Ir(_,l);i.add(y)}});const c=new zd(.04,8,8),h=new zi({color:t});return Object.values(r).forEach(d=>{if(d){const p=new Tn(c,h);p.position.set(d.x,d.y,0),i.add(p)}}),i}function Z1(r,t,i=16739179){const s=new J(t.x-r.x,t.y-r.y,0),l=s.length();return s.normalize(),new Sv(s,new J(r.x,r.y,0),l,i,.15,.1)}function K1(r,t=65416){const i=new _n,s=[],l=[];r.forEach(h=>{s.push(h.x,h.y,h.z);const d=h.intensity||.5,p=new de(t);p.multiplyScalar(d),l.push(p.r,p.g,p.b)}),i.setAttribute("position",new on(s,3)),i.setAttribute("color",new on(l,3));const c=new vv({size:.05,vertexColors:!0,sizeAttenuation:!0});return new V1(i,c)}function Q1(r){const t=new As;return r.forEach(i=>{const s=new ha(.5,.5),l=new de;l.setHSL(.6-i.intensity*.6,1,.5);const c=new zi({color:l,transparent:!0,opacity:i.intensity*.5,side:kn}),h=new Tn(s,c);h.position.set(i.x,.01,i.y),h.rotation.x=-Math.PI/2,t.add(h)}),t}function J1(r,t=16776960){const i=r.map(h=>new J(h.x,.1,h.y)),s=new _n().setFromPoints(i),l=new k1({color:t,linewidth:2,dashSize:.1,gapSize:.05}),c=new Ir(s,l);return c.computeLineDistances(),c}function $1(r=20,t=20){const i=new As,s=new ha(r,t),l=new zi({color:3355443,side:kn}),c=new Tn(s,l);c.rotation.x=-Math.PI/2,i.add(c);const h=new _n().setFromPoints([new J(-r/2,0,0),new J(r/2,0,0)]),d=new ws({color:16776960,linewidth:3}),p=new Ir(h,d);i.add(p);for(let m=-r/2;m<r/2;m+=2){const g=new ha(.3,1),_=new zi({color:16777215,side:kn}),y=new Tn(g,_);y.rotation.x=-Math.PI/2,y.position.set(m,.01,3),i.add(y)}return i}class Me{constructor(t,i,s=null){this.rows=t,this.cols=i,this.data=s||Array(t).fill().map(()=>Array(i).fill(0))}static multiply(t,i){if(t.cols!==i.rows)throw new Error("Matrix dimensions mismatch");const s=new Me(t.rows,i.cols);for(let l=0;l<t.rows;l++)for(let c=0;c<i.cols;c++){let h=0;for(let d=0;d<t.cols;d++)h+=t.data[l][d]*i.data[d][c];s.data[l][c]=h}return s}static add(t,i){const s=new Me(t.rows,t.cols);for(let l=0;l<t.rows;l++)for(let c=0;c<t.cols;c++)s.data[l][c]=t.data[l][c]+i.data[l][c];return s}static transpose(t){const i=new Me(t.cols,t.rows);for(let s=0;s<t.rows;s++)for(let l=0;l<t.cols;l++)i.data[l][s]=t.data[s][l];return i}static identity(t){const i=new Me(t,t);for(let s=0;s<t;s++)i.data[s][s]=1;return i}scale(t){const i=new Me(this.rows,this.cols);for(let s=0;s<this.rows;s++)for(let l=0;l<this.cols;l++)i.data[s][l]=this.data[s][l]*t;return i}}class z_{constructor(t=.01,i=.1){this.state=new Me(4,1,[[0],[0],[0],[0]]);const s=.1;this.F=new Me(4,4,[[1,0,s,0],[0,1,0,s],[0,0,1,0],[0,0,0,1]]),this.H=new Me(2,4,[[1,0,0,0],[0,1,0,0]]),this.Q=Me.identity(4).scale(t),this.R=Me.identity(2).scale(i),this.P=Me.identity(4)}predict(){this.state=Me.multiply(this.F,this.state);const t=Me.multiply(this.F,this.P),i=Me.multiply(t,Me.transpose(this.F));return this.P=Me.add(i,this.Q),{x:this.state.data[0][0],y:this.state.data[1][0],vx:this.state.data[2][0],vy:this.state.data[3][0]}}update(t){const i=new Me(2,1,[[t.x],[t.y]]),s=Me.multiply(this.H,this.state),l=new Me(2,1,[[i.data[0][0]-s.data[0][0]],[i.data[1][0]-s.data[1][0]]]),c=Me.multiply(this.H,this.P),h=Me.multiply(c,Me.transpose(this.H)),d=Me.add(h,this.R),p=d.data[0][0]*d.data[1][1]-d.data[0][1]*d.data[1][0],m=new Me(2,2,[[d.data[1][1]/p,-d.data[0][1]/p],[-d.data[1][0]/p,d.data[0][0]/p]]),g=Me.multiply(this.P,Me.transpose(this.H)),_=Me.multiply(g,m),y=Me.multiply(_,l);this.state=Me.add(this.state,y);const S=Me.multiply(_,this.H),E=new Me(4,4);for(let b=0;b<4;b++)for(let M=0;M<4;M++)E.data[b][M]=(b===M?1:0)-S.data[b][M];this.P=Me.multiply(E,this.P)}}function P_(r){const t=Math.max(...r),i=r.map(l=>Math.exp(l-t)),s=i.reduce((l,c)=>l+c,0);return i.map(l=>l/s)}function Rr(r){return Math.sqrt(r.reduce((t,i)=>t+i*i,0))}function tA(r,t){return r.reduce((i,s,l)=>i+s*t[l],0)}function B_(r,t){const i=tA(r,t),s=Rr(r),l=Rr(t);return Math.acos(i/(s*l))}class Wa{constructor(t=5){this.windowSize=t,this.values=[]}add(t){this.values.push(t),this.values.length>this.windowSize&&this.values.shift()}get(){return this.values.length===0?0:this.values.reduce((t,i)=>t+i,0)/this.values.length}}function rn(r=0,t=1){const i=Math.random(),s=Math.random();return Math.sqrt(-2*Math.log(i))*Math.cos(2*Math.PI*s)*t+r}function ei(r,t,i){return Math.min(Math.max(r,t),i)}class eA{constructor(){this.headOrientationFilter=new Wa(5),this.bodyLeanFilter=new Wa(5),this.featureHistory=[],this.maxHistoryLength=20}extractFeatures(t){const i=this.computeHeadOrientation(t),s=this.computeBodyLean(t),l=this.computeShoulderAngle(t),c=i,h=this.computeStanceWidth(t),d=this.computeUpperBodyLean(t);this.headOrientationFilter.add(Math.atan2(i.y,i.x)),this.bodyLeanFilter.add(s);const p={headOrientation:i,headOrientationAngle:this.headOrientationFilter.get(),bodyLean:this.bodyLeanFilter.get(),shoulderAngle:l,gazeVector:c,stanceWidth:h,upperBodyLean:d,timestamp:Date.now()};return this.featureHistory.push(p),this.featureHistory.length>this.maxHistoryLength&&this.featureHistory.shift(),p}computeHeadOrientation(t){const i={x:(t.leftShoulder.x+t.rightShoulder.x)/2,y:(t.leftShoulder.y+t.rightShoulder.y)/2},s={x:t.nose.x-i.x,y:t.nose.y-i.y},l=Rr([s.x,s.y]);return{x:s.x/l,y:s.y/l}}computeBodyLean(t){const i={x:(t.leftHip.x+t.rightHip.x)/2,y:(t.leftHip.y+t.rightHip.y)/2},s={x:(t.leftShoulder.x+t.rightShoulder.x)/2,y:(t.leftShoulder.y+t.rightShoulder.y)/2},l=[s.x-i.x,s.y-i.y];return B_(l,[0,1])}computeShoulderAngle(t){const i=[t.rightShoulder.x-t.leftShoulder.x,t.rightShoulder.y-t.leftShoulder.y];return B_(i,[1,0])}computeStanceWidth(t){return Math.sqrt(Math.pow(t.rightAnkle.x-t.leftAnkle.x,2)+Math.pow(t.rightAnkle.y-t.leftAnkle.y,2))}computeUpperBodyLean(t){const i={x:(t.leftShoulder.x+t.rightShoulder.x)/2,y:(t.leftShoulder.y+t.rightShoulder.y)/2},s={x:(t.leftHip.x+t.rightHip.x)/2,y:(t.leftHip.y+t.rightHip.y)/2};return i.y-s.y}computeTemporalFeatures(){if(this.featureHistory.length<3)return{headAngularVelocity:0,bodyLeanVelocity:0,headStability:1};const t=this.featureHistory.slice(-10),i=t.map(g=>g.headOrientationAngle),s=[];for(let g=1;g<i.length;g++)s.push(i[g]-i[g-1]);const l=s.reduce((g,_)=>g+_,0)/s.length,c=t.map(g=>g.bodyLean),h=[];for(let g=1;g<c.length;g++)h.push(c[g]-c[g-1]);const d=h.reduce((g,_)=>g+_,0)/h.length,m=1/(1+i.reduce((g,_)=>{const y=i.reduce((S,E)=>S+E,0)/i.length;return g+Math.pow(_-y,2)},0)/i.length*10);return{headAngularVelocity:l,bodyLeanVelocity:d,headStability:m}}getFeatureVector(){if(this.featureHistory.length===0)return new Array(32).fill(0);const t=this.featureHistory[this.featureHistory.length-1],i=this.computeTemporalFeatures();return[t.headOrientation.x,t.headOrientation.y,t.bodyLean,t.shoulderAngle,t.stanceWidth,t.upperBodyLean,t.gazeVector.x,t.gazeVector.y,i.headAngularVelocity,i.bodyLeanVelocity,i.headStability,...this.featureHistory.slice(-10).flatMap(l=>[l.headOrientation.x,l.headOrientation.y]).concat(Array(20).fill(0)).slice(0,20),0]}reset(){this.featureHistory=[],this.headOrientationFilter=new Wa(5),this.bodyLeanFilter=new Wa(5)}}function nA(r,t){const i={x:(r.leftShoulder.x+r.rightShoulder.x)/2,y:(r.leftShoulder.y+r.rightShoulder.y)/2},s=.8,l={x:i.x+t.x*s,y:i.y+t.y*s};return{start:i,end:l}}function iA({keypoints:r,headOrientation:t,prediction:i,position:s}){const l=Ae.useRef(null),c=Ae.useRef(null),h=Ae.useRef(null),d=Ae.useRef(null),p=Ae.useRef(null),m=Ae.useRef(null),g=Ae.useRef(null);return Ae.useEffect(()=>{if(!l.current)return;const _=new _v;_.background=new de(1710638),c.current=_;const y=new pi(60,l.current.clientWidth/l.current.clientHeight,.1,100);y.position.set(0,1.5,6),y.lookAt(0,1,0),d.current=y;const S=new gv({antialias:!0});S.setSize(l.current.clientWidth,l.current.clientHeight),S.setPixelRatio(window.devicePixelRatio),l.current.appendChild(S.domElement),h.current=S;const E=new yv(16777215,.6);_.add(E);const b=new j1(16777215,.8);b.position.set(5,10,5),_.add(b);const M=$1(20,15);M.position.set(0,0,2),_.add(M);const v=new ha(12,8),B=new zi({color:4886754,transparent:!0,opacity:.05,side:kn}),L=new Tn(v,B);L.position.set(0,1.5,2),_.add(L),new(void 0);function w(){requestAnimationFrame(w),S.render(_,y)}w();const q=()=>{if(!l.current)return;const I=l.current.clientWidth,O=l.current.clientHeight;y.aspect=I/O,y.updateProjectionMatrix(),S.setSize(I,O)};return window.addEventListener("resize",q),()=>{window.removeEventListener("resize",q),S.dispose(),l.current&&S.domElement&&l.current.removeChild(S.domElement)}},[]),Ae.useEffect(()=>{if(!c.current||!r)return;const _=c.current;p.current&&_.remove(p.current);const y=Y1(r,4886754);if(_.add(y),p.current=y,m.current&&_.remove(m.current),t){const S=nA(r,t),E=Z1(S.start,S.end,16739179);_.add(E),m.current=E}if(g.current&&_.remove(g.current),i&&s){const S=i.probability*2,E=new Br(.3,S,.1),b=i.probability>.5?16739179:4886754,M=new zi({color:b,transparent:!0,opacity:.7}),v=new Tn(E,M);v.position.set(s.x+1.5,S/2,s.y),_.add(v),g.current=v}},[r,t,i,s]),N.jsxs("div",{className:"visualization-panel",children:[N.jsxs("div",{className:"panel-header",children:[N.jsx("h3",{children:"Camera View - Pose Estimation"}),N.jsx("span",{className:"badge",children:"Skeletal Tracking"})]}),N.jsx("div",{className:"canvas-container",ref:l}),N.jsxs("div",{style:{marginTop:"15px",fontSize:"13px",color:"rgba(255,255,255,0.7)"},children:[N.jsxs("p",{children:[N.jsx("strong",{children:"Red Arrow:"})," Head Orientation Vector |"," ",N.jsx("strong",{children:"Blue Skeleton:"})," Body Pose Keypoints"]}),N.jsxs("p",{style:{marginTop:"5px"},children:["Prediction: ",i?(i.probability*100).toFixed(1):0,"% |"," ","Confidence: ",i?(i.confidence*100).toFixed(1):0,"%"]})]})]})}function aA({points:r,position:t,velocity:i,tracker:s}){const l=Ae.useRef(null),c=Ae.useRef(null),h=Ae.useRef(null),d=Ae.useRef(null),p=Ae.useRef(null),m=Ae.useRef(null),g=Ae.useRef(null),_=Ae.useRef(null);Ae.useEffect(()=>{if(!l.current)return;const S=new _v;S.background=new de(657941),c.current=S;const E=new Ld(-10,10,8,-8,.1,100);E.position.set(0,20,0),E.lookAt(0,0,0),d.current=E;const b=new gv({antialias:!0});b.setSize(l.current.clientWidth,l.current.clientHeight),b.setPixelRatio(window.devicePixelRatio),l.current.appendChild(b.domElement),h.current=b;const M=new yv(16777215,.8);S.add(M);const v=new q1(20,40,4473924,2236962);v.position.y=0,S.add(v);const B=new ha(20,10),L=new zi({color:3355443,transparent:!0,opacity:.5,side:kn}),w=new Tn(B,L);w.rotation.x=-Math.PI/2,w.position.z=5,S.add(w);const q=new _n().setFromPoints([new J(-10,.05,0),new J(10,.05,0)]),I=new ws({color:16776960,linewidth:3}),O=new Ir(q,I);S.add(O);function V(){requestAnimationFrame(V),b.render(S,E)}V();const D=()=>{if(!l.current)return;const C=l.current.clientWidth,H=l.current.clientHeight,it=C/H;E.left=-10*it,E.right=10*it,E.updateProjectionMatrix(),b.setSize(C,H)};return window.addEventListener("resize",D),D(),()=>{window.removeEventListener("resize",D),b.dispose(),l.current&&b.domElement&&l.current.removeChild(b.domElement)}},[]),Ae.useEffect(()=>{if(!c.current||!r||r.length===0)return;const S=c.current;p.current&&(S.remove(p.current),p.current.geometry.dispose(),p.current.material.dispose());const E=K1(r,65416);if(S.add(E),p.current=E,s&&m.current&&S.remove(m.current),s){const b=s.getVelocityHeatMap();if(b.length>0){const M=Q1(b);S.add(M),m.current=M}}if(_.current&&S.remove(_.current),i&&t&&(i.x!==0||i.y!==0)){const b=new J(i.x,0,i.y),M=b.length();b.normalize();const v=new Sv(b,new J(t.x,.5,t.y),M*.5,16776960,.3,.2);S.add(v),_.current=v}if(g.current&&S.remove(g.current),s&&t){const b=s.positionHistory[s.positionHistory.length-1];if(b){const M=s.predictTrajectory(b,i||{x:0,y:0},20);if(M.length>0){const v=J1(M,16711935);S.add(v),g.current=v}}}},[r,t,i,s]);const y=i?Math.sqrt(i.x**2+i.y**2).toFixed(2):"0.00";return N.jsxs("div",{className:"visualization-panel",children:[N.jsxs("div",{className:"panel-header",children:[N.jsx("h3",{children:"LiDAR View - Top-Down"}),N.jsx("span",{className:"badge",children:"Point Cloud Tracking"})]}),N.jsx("div",{className:"canvas-container",ref:l}),N.jsxs("div",{style:{marginTop:"15px",fontSize:"13px",color:"rgba(255,255,255,0.7)"},children:[N.jsxs("p",{children:[N.jsx("strong",{children:"Green Points:"})," LiDAR Point Cloud |"," ",N.jsx("strong",{children:"Yellow Arrow:"})," Velocity Vector"]}),N.jsxs("p",{style:{marginTop:"5px"},children:[N.jsx("strong",{children:"Purple Dashed:"})," Predicted Trajectory |"," ","Speed: ",y," m/s"]})]})]})}function sA({isPlaying:r,currentFrame:t,totalFrames:i,fusionWeights:s,scenarioType:l,onPlayPause:c,onReset:h,onScenarioChange:d,onWeightChange:p,onExport:m}){const g=i>0?t/i*100:0;return N.jsxs("div",{className:"control-panel",children:[N.jsx("h3",{style:{marginBottom:"20px",fontSize:"20px",color:"#667eea"},children:"Interactive Control Panel"}),N.jsxs("div",{style:{marginBottom:"30px"},children:[N.jsx("h4",{style:{fontSize:"16px",marginBottom:"15px",color:"rgba(255,255,255,0.9)"},children:"Simulation Controls"}),N.jsxs("div",{className:"button-group",children:[N.jsx("button",{className:"btn btn-primary",onClick:c,children:r?"⏸ Pause":"▶ Play"}),N.jsx("button",{className:"btn btn-secondary",onClick:h,children:"↻ Reset"}),N.jsx("button",{className:"btn btn-success",onClick:m,children:"⬇ Export CSV"})]}),N.jsxs("div",{style:{marginTop:"20px"},children:[N.jsx("div",{style:{background:"rgba(255,255,255,0.1)",borderRadius:"8px",height:"8px",overflow:"hidden"},children:N.jsx("div",{style:{background:"linear-gradient(90deg, #667eea 0%, #764ba2 100%)",height:"100%",width:`${g}%`,transition:"width 0.1s linear"}})}),N.jsxs("div",{style:{marginTop:"8px",fontSize:"12px",color:"rgba(255,255,255,0.6)",textAlign:"center"},children:["Frame ",t," / ",i," (",(t*.1).toFixed(1),"s / ",(i*.1).toFixed(1),"s)"]})]})]}),N.jsxs("div",{style:{marginBottom:"30px"},children:[N.jsx("h4",{style:{fontSize:"16px",marginBottom:"15px",color:"rgba(255,255,255,0.9)"},children:"Scenario Type"}),N.jsxs("div",{className:"button-group",children:[N.jsx("button",{className:`btn ${l==="crossing"?"btn-primary":"btn-secondary"}`,onClick:()=>d("crossing"),children:"Crossing"}),N.jsx("button",{className:`btn ${l==="waiting"?"btn-primary":"btn-secondary"}`,onClick:()=>d("waiting"),children:"Waiting"}),N.jsx("button",{className:`btn ${l==="walking_parallel"?"btn-primary":"btn-secondary"}`,onClick:()=>d("walking_parallel"),children:"Walking Parallel"})]}),N.jsxs("p",{style:{marginTop:"12px",fontSize:"12px",color:"rgba(255,255,255,0.6)",fontStyle:"italic"},children:[l==="crossing"&&"Pedestrian intends to cross the street",l==="waiting"&&"Pedestrian waiting at curb, not crossing",l==="walking_parallel"&&"Pedestrian walking parallel to street"]})]}),N.jsxs("div",{children:[N.jsx("h4",{style:{fontSize:"16px",marginBottom:"15px",color:"rgba(255,255,255,0.9)"},children:"Fusion Weights - Adjust for Real-Time Accuracy Changes"}),N.jsxs("div",{className:"control-grid",children:[N.jsxs("div",{className:"control-group",children:[N.jsxs("div",{className:"control-label",children:[N.jsx("span",{children:"Pose Estimation Weight"}),N.jsxs("span",{className:"control-value",children:[(s.pose*100).toFixed(0),"%"]})]}),N.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:s.pose,onChange:_=>p("pose",parseFloat(_.target.value)),className:"slider"}),N.jsx("p",{style:{fontSize:"11px",color:"rgba(255,255,255,0.5)",marginTop:"5px"},children:"Head orientation, body lean, gaze direction"})]}),N.jsxs("div",{className:"control-group",children:[N.jsxs("div",{className:"control-label",children:[N.jsx("span",{children:"LiDAR Tracking Weight"}),N.jsxs("span",{className:"control-value",children:[(s.lidar*100).toFixed(0),"%"]})]}),N.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:s.lidar,onChange:_=>p("lidar",parseFloat(_.target.value)),className:"slider"}),N.jsx("p",{style:{fontSize:"11px",color:"rgba(255,255,255,0.5)",marginTop:"5px"},children:"Velocity, acceleration, trajectory prediction"})]}),N.jsxs("div",{className:"control-group",children:[N.jsxs("div",{className:"control-label",children:[N.jsx("span",{children:"Temporal Attention Weight"}),N.jsxs("span",{className:"control-value",children:[(s.temporal*100).toFixed(0),"%"]})]}),N.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:s.temporal,onChange:_=>p("temporal",parseFloat(_.target.value)),className:"slider"}),N.jsx("p",{style:{fontSize:"11px",color:"rgba(255,255,255,0.5)",marginTop:"5px"},children:"Transformer attention over 2-second window"})]})]}),N.jsxs("div",{style:{marginTop:"20px",padding:"15px",background:"rgba(102, 126, 234, 0.1)",border:"1px solid rgba(102, 126, 234, 0.3)",borderRadius:"8px",fontSize:"13px",color:"rgba(255,255,255,0.8)"},children:[N.jsx("strong",{children:"💡 Tip:"})," Balanced weights (50-50 pose/LiDAR) achieve optimal accuracy. Try adjusting weights to see how accuracy changes in real-time!"]})]})]})}function rA({baselineMetrics:r,delbyMetrics:t,currentPrediction:i,baselinePrediction:s,fusionWeights:l}){const c=((t.accuracy-r.accuracy)*100).toFixed(1),h=((t.accuracy-r.accuracy)/r.accuracy*100).toFixed(1);return N.jsxs("div",{className:"comparison-section",children:[N.jsx("h3",{style:{fontSize:"24px",marginBottom:"10px",color:"#667eea"},children:"Performance Comparison: Baseline vs Delby Multimodal Fusion"}),N.jsx("p",{style:{color:"rgba(255,255,255,0.7)",marginBottom:"30px"},children:"Side-by-side comparison showing accuracy improvement from multimodal sensor fusion"}),N.jsxs("div",{className:"accuracy-bars",children:[N.jsxs("div",{className:"accuracy-bar",children:[N.jsx("div",{className:"accuracy-bar-label",style:{color:"#ff6b6b"},children:"Baseline (Position/Velocity Only)"}),N.jsx("div",{className:"bar-container",children:N.jsx("div",{className:"bar-fill baseline",style:{height:`${r.accuracy*100}%`},children:N.jsxs("span",{className:"bar-percentage",children:[(r.accuracy*100).toFixed(1),"%"]})})}),N.jsx("p",{style:{marginTop:"10px",fontSize:"12px",color:"rgba(255,255,255,0.6)"},children:"Simple threshold-based predictor"})]}),N.jsxs("div",{className:"accuracy-bar",children:[N.jsx("div",{className:"accuracy-bar-label",style:{color:"#667eea"},children:"Delby Multimodal Fusion"}),N.jsx("div",{className:"bar-container",children:N.jsx("div",{className:"bar-fill",style:{height:`${t.accuracy*100}%`},children:N.jsxs("span",{className:"bar-percentage",children:[(t.accuracy*100).toFixed(1),"%"]})})}),N.jsx("p",{style:{marginTop:"10px",fontSize:"12px",color:"rgba(255,255,255,0.6)"},children:"Pose + LiDAR + Temporal Transformer"})]})]}),N.jsxs("div",{style:{marginTop:"30px",padding:"20px",background:"rgba(56, 239, 125, 0.1)",border:"1px solid rgba(56, 239, 125, 0.3)",borderRadius:"8px",textAlign:"center"},children:[N.jsx("h4",{style:{fontSize:"16px",marginBottom:"15px",color:"#38ef7d"},children:"🎯 Accuracy Improvement"}),N.jsxs("div",{style:{display:"flex",justifyContent:"center",gap:"40px"},children:[N.jsxs("div",{children:[N.jsxs("div",{style:{fontSize:"32px",fontWeight:"700",color:"#38ef7d"},children:["+",c,"%"]}),N.jsx("div",{style:{fontSize:"12px",color:"rgba(255,255,255,0.6)"},children:"Absolute Gain"})]}),N.jsxs("div",{children:[N.jsxs("div",{style:{fontSize:"32px",fontWeight:"700",color:"#38ef7d"},children:["+",h,"%"]}),N.jsx("div",{style:{fontSize:"12px",color:"rgba(255,255,255,0.6)"},children:"Relative Improvement"})]})]})]}),N.jsxs("div",{className:"comparison-grid",children:[N.jsxs("div",{className:"metric-card",children:[N.jsx("h4",{children:"Baseline Precision"}),N.jsxs("div",{className:"metric-value",style:{background:"linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"},children:[(r.precision*100).toFixed(1),"%"]}),N.jsx("div",{className:"metric-label",children:"True Positives / (TP + FP)"})]}),N.jsxs("div",{className:"metric-card",children:[N.jsx("h4",{children:"Delby Precision"}),N.jsxs("div",{className:"metric-value",children:[(t.precision*100).toFixed(1),"%"]}),N.jsxs("div",{className:"metric-label",children:["+",((t.precision-r.precision)*100).toFixed(1),"% improvement"]})]}),N.jsxs("div",{className:"metric-card",children:[N.jsx("h4",{children:"Baseline Recall"}),N.jsxs("div",{className:"metric-value",style:{background:"linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"},children:[(r.recall*100).toFixed(1),"%"]}),N.jsx("div",{className:"metric-label",children:"True Positives / (TP + FN)"})]}),N.jsxs("div",{className:"metric-card",children:[N.jsx("h4",{children:"Delby Recall"}),N.jsxs("div",{className:"metric-value",children:[(t.recall*100).toFixed(1),"%"]}),N.jsxs("div",{className:"metric-label",children:["+",((t.recall-r.recall)*100).toFixed(1),"% improvement"]})]}),N.jsxs("div",{className:"metric-card",children:[N.jsx("h4",{children:"Baseline F1 Score"}),N.jsxs("div",{className:"metric-value",style:{background:"linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"},children:[(r.f1*100).toFixed(1),"%"]}),N.jsx("div",{className:"metric-label",children:"Harmonic mean of P & R"})]}),N.jsxs("div",{className:"metric-card",children:[N.jsx("h4",{children:"Delby F1 Score"}),N.jsxs("div",{className:"metric-value",children:[(t.f1*100).toFixed(1),"%"]}),N.jsxs("div",{className:"metric-label",children:["+",((t.f1-r.f1)*100).toFixed(1),"% improvement"]})]})]}),N.jsxs("div",{style:{marginTop:"30px"},children:[N.jsx("h4",{style:{fontSize:"16px",marginBottom:"15px",color:"rgba(255,255,255,0.9)"},children:"Real-Time Prediction Comparison"}),N.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"20px"},children:[N.jsxs("div",{style:{padding:"20px",background:"rgba(255, 107, 107, 0.1)",border:"1px solid rgba(255, 107, 107, 0.3)",borderRadius:"8px"},children:[N.jsx("div",{style:{fontSize:"14px",marginBottom:"10px",color:"#ff6b6b",fontWeight:"600"},children:"Baseline Prediction"}),N.jsxs("div",{style:{fontSize:"28px",fontWeight:"700",color:"#ff6b6b",marginBottom:"5px"},children:[(s.probability*100).toFixed(1),"%"]}),N.jsxs("div",{style:{fontSize:"12px",color:"rgba(255,255,255,0.6)"},children:["Confidence: ",(s.confidence||.3)*100,"%"]})]}),N.jsxs("div",{style:{padding:"20px",background:"rgba(102, 126, 234, 0.1)",border:"1px solid rgba(102, 126, 234, 0.3)",borderRadius:"8px"},children:[N.jsx("div",{style:{fontSize:"14px",marginBottom:"10px",color:"#667eea",fontWeight:"600"},children:"Delby Fusion Prediction"}),N.jsxs("div",{style:{fontSize:"28px",fontWeight:"700",color:"#667eea",marginBottom:"5px"},children:[(i.probability*100).toFixed(1),"%"]}),N.jsxs("div",{style:{fontSize:"12px",color:"rgba(255,255,255,0.6)"},children:["Confidence: ",((i.confidence||0)*100).toFixed(0),"%"]})]})]})]}),N.jsxs("div",{style:{marginTop:"30px",padding:"20px",background:"rgba(0, 0, 0, 0.3)",borderRadius:"8px"},children:[N.jsx("h4",{style:{fontSize:"14px",marginBottom:"15px",color:"rgba(255,255,255,0.9)"},children:"Current Fusion Configuration"}),N.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"15px",fontSize:"13px"},children:[N.jsxs("div",{children:[N.jsx("div",{style:{color:"rgba(255,255,255,0.6)"},children:"Pose Weight"}),N.jsxs("div",{style:{fontSize:"20px",fontWeight:"600",color:"#667eea"},children:[(l.pose*100).toFixed(0),"%"]})]}),N.jsxs("div",{children:[N.jsx("div",{style:{color:"rgba(255,255,255,0.6)"},children:"LiDAR Weight"}),N.jsxs("div",{style:{fontSize:"20px",fontWeight:"600",color:"#667eea"},children:[(l.lidar*100).toFixed(0),"%"]})]}),N.jsxs("div",{children:[N.jsx("div",{style:{color:"rgba(255,255,255,0.6)"},children:"Temporal Weight"}),N.jsxs("div",{style:{fontSize:"20px",fontWeight:"600",color:"#667eea"},children:[(l.temporal*100).toFixed(0),"%"]})]})]})]})]})}function oA(){return N.jsxs("div",{className:"technical-section",children:[N.jsx("h3",{children:"Technical Deep Dive: Multimodal Fusion Architecture"}),N.jsxs("p",{children:["This demonstration showcases ",N.jsx("span",{className:"highlight",children:"Delby AI's competitive advantage"})," in multimodal behavioral prediction for autonomous vehicle safety in dense urban environments. Our approach combines camera-based pose estimation, LiDAR velocity tracking, and a lightweight temporal transformer to predict pedestrian crossing intentions 1-2 seconds before crossing initiation."]}),N.jsx("h4",{children:"1. Multimodal Sensor Fusion Pipeline"}),N.jsx("p",{children:"Our system processes two synchronized data streams:"}),N.jsxs("ul",{children:[N.jsxs("li",{children:[N.jsx("strong",{children:"Camera-based Pose Estimation:"})," Extracts 17-point skeletal keypoints (COCO format) to compute head orientation vectors, body lean angles, gaze direction, and stance width. Temporal smoothing with 5-frame moving average filters reduces noise."]}),N.jsxs("li",{children:[N.jsx("strong",{children:"LiDAR Velocity Tracking:"})," Uses Kalman filtering (constant velocity model) for robust state estimation. Tracks position, velocity, acceleration, and generates velocity heat maps for spatial-temporal pattern recognition."]})]}),N.jsx("h4",{children:"2. Temporal Transformer Architecture (U-Net-Transformer Hybrid)"}),N.jsxs("p",{children:["Inspired by Delby's ",N.jsx("span",{className:"highlight",children:"100x parameter advantage"}),", our lightweight model processes 2-second temporal windows (20 frames at 10 FPS) with multi-head self-attention:"]}),N.jsxs("ul",{children:[N.jsxs("li",{children:[N.jsx("strong",{children:"Input Embedding:"})," 48-dimensional feature vector (32 pose + 16 LiDAR) embedded to 64-dimensional hidden space"]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Multi-Head Attention:"})," 4 attention heads capture temporal dependencies. Attention weights visualize which temporal moments are critical for prediction."]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Positional Encoding:"})," Sinusoidal encoding preserves temporal order information"]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Feed-Forward Network:"})," 2-layer MLP with ReLU activation for non-linear feature transformation"]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Output:"})," Binary classification (crossing/not crossing) with confidence intervals"]})]}),N.jsx("h4",{children:"3. Fusion Weight Optimization"}),N.jsx("p",{children:"The interactive sliders allow real-time exploration of fusion weight impact on accuracy:"}),N.jsxs("ul",{children:[N.jsxs("li",{children:[N.jsx("strong",{children:"Pose Weight (Default: 60%):"})," Head orientation and body lean are strong intention signals. Pedestrians typically orient their head toward crossing direction 1-2 seconds before initiating movement."]}),N.jsxs("li",{children:[N.jsx("strong",{children:"LiDAR Weight (Default: 40%):"})," Velocity patterns capture acceleration/deceleration behavior at curb edge. Stopped duration is a key feature for distinguishing waiting vs. crossing."]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Temporal Weight (Default: 80%):"})," Controls influence of temporal transformer vs. instantaneous features. Higher values improve accuracy by leveraging behavioral patterns over time."]})]}),N.jsxs("p",{children:[N.jsx("span",{className:"highlight",children:"Balanced weights (50-50 pose/LiDAR)"})," achieve optimal accuracy (~87%) by complementing visual behavioral cues with motion dynamics. Extreme weights reduce performance as critical information from one modality is discarded."]}),N.jsx("h4",{children:"4. Baseline Comparison: Position/Velocity Only (~60% Accuracy)"}),N.jsx("p",{children:"The baseline predictor uses simple heuristics:"}),N.jsxs("ul",{children:[N.jsx("li",{children:"Close to curb edge (y < 0.5 meters)"}),N.jsx("li",{children:"Moving forward (velocity.y > 0.5 m/s)"}),N.jsx("li",{children:"Stable lateral movement (|velocity.x| < 0.3 m/s)"})]}),N.jsxs("p",{children:["This approach fails to capture ",N.jsx("span",{className:"highlight",children:"intention signals before motion onset"}),", resulting in 60% accuracy and low confidence intervals. Delby's multimodal fusion improves accuracy to 87% by detecting pre-crossing behavioral cues (head turns, body lean, stopped duration)."]}),N.jsx("h4",{children:"5. Export Function: Tang's Simulation Input Format"}),N.jsx("p",{children:'The "Export CSV" button generates time-series data compatible with simulation frameworks:'}),N.jsxs("ul",{children:[N.jsx("li",{children:"Timestamp, position (x, y), velocity (vx, vy), speed"}),N.jsx("li",{children:"Head orientation (head_x, head_y)"}),N.jsx("li",{children:"Predicted intention (0-1 probability) and ground truth labels"}),N.jsx("li",{children:"Confidence intervals for uncertainty quantification"})]}),N.jsx("p",{children:"This format enables integration with pedestrian simulation models and validation against real-world datasets."}),N.jsx("h4",{children:"6. Future Collaboration: Driver-Pedestrian Co-Prediction"}),N.jsxs("p",{children:[N.jsx("span",{className:"highlight",children:"Delby's energy-harvesting smart gloves"})," open a unique opportunity for driver intention prediction:"]}),N.jsxs("ul",{children:[N.jsxs("li",{children:[N.jsx("strong",{children:"Steering Micro-Adjustments:"})," Hand pressure on steering wheel reveals yielding intentions before brake activation"]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Brake Pedal Pressure:"})," Gradient of brake pressure (soft vs. hard braking) indicates driver confidence in yielding decision"]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Gaze Direction (via Head-Mounted IMU):"})," Driver looking toward pedestrian signals awareness and likely yielding"]})]}),N.jsxs("p",{children:["By fusing ",N.jsx("span",{className:"highlight",children:"pedestrian intention + driver intention"}),", Delby can predict gap acceptance scenarios with unprecedented accuracy. This addresses a critical AV safety challenge: unmarked intersections where implicit communication between driver and pedestrian determines crossing safety."]}),N.jsx("h4",{children:"7. Delby's Competitive Advantage"}),N.jsxs("ul",{children:[N.jsxs("li",{children:[N.jsx("strong",{children:"100x Parameter Efficiency:"})," Lightweight transformer architecture enables real-time edge deployment on autonomous vehicle compute platforms"]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Energy Harvesting Sensors:"})," Self-powered gloves eliminate battery constraints for continuous driver monitoring"]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Multimodal Fusion Expertise:"})," Proven capability to combine heterogeneous sensor streams (camera, LiDAR, IMU) for behavioral prediction"]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Urban AV Safety Focus:"})," Specialized algorithms for dense urban environments where traditional perception systems struggle"]})]}),N.jsx("h4",{children:"8. Research Connections"}),N.jsx("p",{children:"This demo integrates cutting-edge research in:"}),N.jsxs("ul",{children:[N.jsxs("li",{children:[N.jsx("strong",{children:"Transformer Architectures:"}),' Temporal attention for sequential decision-making (Vaswani et al., "Attention is All You Need")']}),N.jsxs("li",{children:[N.jsx("strong",{children:"Sensor Fusion:"})," Kalman filtering and Bayesian inference for robust state estimation under uncertainty"]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Behavioral Prediction:"})," Intention recognition from multimodal cues (pose, motion, context) for human-robot interaction"]}),N.jsxs("li",{children:[N.jsx("strong",{children:"Energy Harvesting:"})," Self-powered sensors for continuous monitoring without battery replacement"]})]}),N.jsxs("div",{style:{marginTop:"30px",padding:"25px",background:"linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)",border:"1px solid rgba(102, 126, 234, 0.4)",borderRadius:"12px"},children:[N.jsx("h4",{style:{marginTop:0,marginBottom:"15px"},children:"📧 Contact Delby AI"}),N.jsx("p",{style:{marginBottom:"10px"},children:"Interested in integrating pedestrian intent prediction into your autonomous vehicle stack?"}),N.jsxs("p",{style:{marginBottom:0},children:[N.jsx("strong",{children:"Email:"})," research@delby.ai | ",N.jsx("strong",{children:"Web:"})," delby.ai/demos"]})]})]})}class F_{constructor(t="crossing"){this.scenarioType=t,this.timeStep=0,this.duration=200,this.position={x:0,y:0},this.velocity={x:0,y:0},this.headOrientation={x:0,y:1},this.crossingIntention=0,this.crossingStartTime=this.generateCrossingTime(),this.history={positions:[],velocities:[],headOrientations:[],intentions:[],timestamps:[]},this.initializeScenario()}generateCrossingTime(){return this.scenarioType==="crossing"?80+Math.floor(Math.random()*40):(this.scenarioType==="waiting",1/0)}initializeScenario(){this.scenarioType==="crossing"?(this.position={x:-8+Math.random()*2,y:-.5},this.velocity={x:0,y:0},this.headOrientation={x:Math.random()*.4-.2,y:1}):this.scenarioType==="waiting"?(this.position={x:-8+Math.random()*2,y:-.5},this.velocity={x:0,y:0},this.headOrientation={x:Math.random()-.5,y:Math.random()}):(this.position={x:-8,y:Math.random()*3-1.5},this.velocity={x:.8+Math.random()*.4,y:0},this.headOrientation={x:1,y:0})}step(t=.1){this.timeStep++;const i=this.timeStep;if(this.scenarioType==="crossing"){const l=this.crossingStartTime-i;l<=0?this.crossingIntention=1:l<=20?this.crossingIntention=1-l/20:this.crossingIntention=0}else this.crossingIntention=0;if(this.scenarioType==="crossing"){const l=this.crossingStartTime-i;if(i<this.crossingStartTime-20)this.velocity.x=rn(0,.05),this.velocity.y=rn(0,.05),Math.random()<.1&&(this.headOrientation.x=rn(0,.3),this.headOrientation.y=ei(rn(.8,.2),.3,1));else if(i<this.crossingStartTime){const c=1-l/20;this.headOrientation.x=c*.1,this.headOrientation.y=.95+c*.05,this.velocity.x=rn(0,.1),this.velocity.y=rn(.1*c,.1)}else{const c=1.2+Math.random()*.3;this.velocity.x=rn(0,.1),this.velocity.y=c+rn(0,.1),this.headOrientation.x=rn(0,.1),this.headOrientation.y=1}}else this.scenarioType==="waiting"?(this.velocity.x=rn(0,.05),this.velocity.y=rn(0,.05),Math.random()<.05&&(this.headOrientation.x=rn(0,.5),this.headOrientation.y=rn(.5,.3))):(this.velocity.x=1+rn(0,.1),this.velocity.y=rn(0,.05),this.headOrientation.x=1,this.headOrientation.y=rn(0,.1));this.position.x+=this.velocity.x*t,this.position.y+=this.velocity.y*t;const s=Math.sqrt(this.headOrientation.x**2+this.headOrientation.y**2);return this.headOrientation.x/=s,this.headOrientation.y/=s,this.history.positions.push({...this.position}),this.history.velocities.push({...this.velocity}),this.history.headOrientations.push({...this.headOrientation}),this.history.intentions.push(this.crossingIntention),this.history.timestamps.push(i*t),{position:{...this.position},velocity:{...this.velocity},headOrientation:{...this.headOrientation},intention:this.crossingIntention,groundTruth:i>=this.crossingStartTime?1:0}}reset(){this.timeStep=0,this.history={positions:[],velocities:[],headOrientations:[],intentions:[],timestamps:[]},this.crossingStartTime=this.generateCrossingTime(),this.initializeScenario()}getState(){return{position:{...this.position},velocity:{...this.velocity},headOrientation:{...this.headOrientation},intention:this.crossingIntention,timeStep:this.timeStep,scenarioType:this.scenarioType}}}function lA(r,t,i){const s={nose:{x:r.x,y:r.y+1.6},leftEye:{x:r.x-.08,y:r.y+1.65},rightEye:{x:r.x+.08,y:r.y+1.65},leftEar:{x:r.x-.15,y:r.y+1.62},rightEar:{x:r.x+.15,y:r.y+1.62},leftShoulder:{x:r.x-.25,y:r.y+1.35},rightShoulder:{x:r.x+.25,y:r.y+1.35},leftElbow:{x:r.x-.35,y:r.y+1.05},rightElbow:{x:r.x+.35,y:r.y+1.05},leftWrist:{x:r.x-.4,y:r.y+.75},rightWrist:{x:r.x+.4,y:r.y+.75},leftHip:{x:r.x-.15,y:r.y+.9},rightHip:{x:r.x+.15,y:r.y+.9},leftKnee:{x:r.x-.17,y:r.y+.45},rightKnee:{x:r.x+.17,y:r.y+.45},leftAnkle:{x:r.x-.15,y:r.y},rightAnkle:{x:r.x+.15,y:r.y}},l=t.x*.2;s.nose.x+=t.x*.15,s.nose.y+=t.y*.05,s.leftEye.x+=l,s.rightEye.x+=l;const c=i*.1;return Object.values(s).forEach(h=>{h.y+=c*(h.y-r.y)}),s}function cA(r,t=200){const i=[];for(let s=0;s<t*.7;s++){const l=Math.random()*Math.PI*2,c=.2+Math.random()*.15,h=Math.random()*1.7;i.push({x:r.x+Math.cos(l)*c+rn(0,.02),y:r.y+h,z:r.y+Math.sin(l)*c+rn(0,.02),intensity:.5+Math.random()*.5})}for(let s=0;s<t*.3;s++){const l=Math.random()*Math.PI*2,c=.3+Math.random()*.5;i.push({x:r.x+Math.cos(l)*c+rn(0,.05),y:r.y,z:r.y+Math.sin(l)*c+rn(0,.05),intensity:.3+Math.random()*.3})}return i}class uA{constructor(){this.kalmanFilter=new z_(.01,.15),this.initialized=!1,this.velocityFilter=new Wa(5),this.accelerationFilter=new Wa(5),this.positionHistory=[],this.velocityHistory=[],this.maxHistoryLength=30,this.velocityHeatMap=[]}processPointCloud(t){if(t.length===0)return null;const i=this.computeCentroid(t);this.initialized?this.kalmanFilter.update({x:i.x,y:i.z}):(this.kalmanFilter.state.data[0][0]=i.x,this.kalmanFilter.state.data[1][0]=i.z,this.initialized=!0);const s=this.kalmanFilter.predict(),l={x:s.vx,y:s.vy},c=Rr([l.x,l.y]);this.velocityFilter.add(c),this.positionHistory.push({x:s.x,y:s.y,timestamp:Date.now()}),this.velocityHistory.push({x:l.x,y:l.y,speed:c,timestamp:Date.now()}),this.positionHistory.length>this.maxHistoryLength&&this.positionHistory.shift(),this.velocityHistory.length>this.maxHistoryLength&&this.velocityHistory.shift();const h=this.computeAcceleration();return this.accelerationFilter.add(Rr([h.x,h.y])),this.updateVelocityHeatMap(s.x,s.y,l),{position:{x:s.x,y:s.y},velocity:l,speed:this.velocityFilter.get(),acceleration:h,trajectory:this.predictTrajectory(s,l)}}computeCentroid(t){const i=t.reduce((s,l)=>({x:s.x+l.x,y:s.y+l.y,z:s.z+l.z}),{x:0,y:0,z:0});return{x:i.x/t.length,y:i.y/t.length,z:i.z/t.length}}computeAcceleration(){if(this.velocityHistory.length<2)return{x:0,y:0};const t=this.velocityHistory.slice(-2),i=.1;return{x:(t[1].x-t[0].x)/i,y:(t[1].y-t[0].y)/i}}predictTrajectory(t,i,s=20){const l=[];for(let h=0;h<s;h++)l.push({x:t.x+i.x*.1*h,y:t.y+i.y*.1*h,time:.1*h});return l}updateVelocityHeatMap(t,i,s){const c=Math.floor(t/.5),h=Math.floor(i/.5),d=`${c},${h}`;this.velocityHeatMap[d]||(this.velocityHeatMap[d]={x:c*.5,y:h*.5,velocities:[],avgSpeed:0});const p=this.velocityHeatMap[d];p.velocities.push(s),p.velocities.length>10&&p.velocities.shift();const m=p.velocities.map(g=>Rr([g.x,g.y]));p.avgSpeed=m.reduce((g,_)=>g+_,0)/m.length}getVelocityHeatMap(){return Object.values(this.velocityHeatMap).map(t=>({x:t.x,y:t.y,speed:t.avgSpeed,intensity:Math.min(t.avgSpeed/2,1)}))}getMotionFeatures(){if(this.velocityHistory.length===0)return{currentSpeed:0,avgSpeed:0,speedVariance:0,acceleration:0,directionChange:0,stoppedDuration:0};const t=this.velocityFilter.get(),i=this.velocityHistory.map(p=>p.speed),s=i.reduce((p,m)=>p+m,0)/i.length,l=i.reduce((p,m)=>p+Math.pow(m-s,2),0)/i.length,c=this.accelerationFilter.get();let h=0;for(let p=1;p<this.velocityHistory.length;p++){const m=this.velocityHistory[p-1],g=this.velocityHistory[p],_=Math.atan2(m.y,m.x);let S=Math.atan2(g.y,g.x)-_;for(;S>Math.PI;)S-=2*Math.PI;for(;S<-Math.PI;)S+=2*Math.PI;h+=Math.abs(S)}let d=0;for(let p=this.velocityHistory.length-1;p>=0&&this.velocityHistory[p].speed<.1;p--)d++;return{currentSpeed:t,avgSpeed:s,speedVariance:l,acceleration:c,directionChange:h,stoppedDuration:d*.1}}getFeatureVector(){const t=this.getMotionFeatures(),i=this.velocityHistory.slice(-5).flatMap(s=>[s.x,s.y]).concat(Array(10).fill(0)).slice(0,10);return[t.currentSpeed,t.avgSpeed,t.speedVariance,t.acceleration,t.directionChange,t.stoppedDuration,...i]}reset(){this.kalmanFilter=new z_(.01,.15),this.initialized=!1,this.positionHistory=[],this.velocityHistory=[],this.velocityHeatMap=[],this.velocityFilter=new Wa(5),this.accelerationFilter=new Wa(5)}}class fA{constructor(t=48,i=64,s=4,l=20){this.inputDim=t,this.hiddenDim=i,this.numHeads=s,this.sequenceLength=l,this.weights=this.initializeWeights(),this.sequenceBuffer=[],this.attentionWeights=[]}initializeWeights(){return{inputEmbedding:this.randomMatrix(this.inputDim,this.hiddenDim),queryWeights:this.randomMatrix(this.hiddenDim,this.hiddenDim),keyWeights:this.randomMatrix(this.hiddenDim,this.hiddenDim),valueWeights:this.randomMatrix(this.hiddenDim,this.hiddenDim),outputWeights:this.randomMatrix(this.hiddenDim,this.hiddenDim),fc1Weights:this.randomMatrix(this.hiddenDim,this.hiddenDim*2),fc1Bias:this.randomVector(this.hiddenDim*2),fc2Weights:this.randomMatrix(this.hiddenDim*2,this.hiddenDim),fc2Bias:this.randomVector(this.hiddenDim),outputWeights:this.randomMatrix(this.hiddenDim,2),outputBias:this.randomVector(2)}}randomMatrix(t,i){return Array(t).fill().map(()=>Array(i).fill().map(()=>(Math.random()-.5)*.1))}randomVector(t){return Array(t).fill().map(()=>(Math.random()-.5)*.1)}forward(t){if(this.sequenceBuffer.push(t),this.sequenceBuffer.length>this.sequenceLength&&this.sequenceBuffer.shift(),this.sequenceBuffer.length<5)return{probability:.5,confidence:0,attentionWeights:[]};const i=[...this.sequenceBuffer];for(;i.length<this.sequenceLength;)i.unshift(Array(this.inputDim).fill(0));const s=i.map(g=>this.matVecMul(this.weights.inputEmbedding,g)),l=this.addPositionalEncoding(s),c=this.multiHeadAttention(l),h=this.feedForward(c[c.length-1]),d=this.matVecMul(this.weights.outputWeights,h).map((g,_)=>g+this.weights.outputBias[_]),p=P_(d),m=this.computeConfidence();return{probability:p[1],confidence:m,attentionWeights:this.attentionWeights,logits:d}}multiHeadAttention(t){const i=t.length,s=Math.floor(this.hiddenDim/this.numHeads),l=t.map(m=>this.matVecMul(this.weights.queryWeights,m)),c=t.map(m=>this.matVecMul(this.weights.keyWeights,m)),h=t.map(m=>this.matVecMul(this.weights.valueWeights,m)),d=[];for(let m=0;m<i;m++){const g=[];for(let _=0;_<i;_++){const y=this.dotProduct(l[m],c[_])/Math.sqrt(s);g.push(y)}d.push(g)}this.attentionWeights=d.map(m=>P_(m));const p=[];for(let m=0;m<i;m++){const g=Array(this.hiddenDim).fill(0);for(let _=0;_<i;_++){const y=this.attentionWeights[m][_];for(let S=0;S<this.hiddenDim;S++)g[S]+=y*h[_][S]}p.push(g)}return p.map(m=>this.matVecMul(this.weights.outputWeights,m))}addPositionalEncoding(t){return t.map((i,s)=>i.map((l,c)=>{const h=s/Math.pow(1e4,2*c/this.hiddenDim),d=c%2===0?Math.sin(h):Math.cos(h);return l+d*.1}))}feedForward(t){const i=this.matVecMul(this.weights.fc1Weights,t).map((l,c)=>Math.max(0,l+this.weights.fc1Bias[c]));return this.matVecMul(this.weights.fc2Weights,i).map((l,c)=>l+this.weights.fc2Bias[c])}computeConfidence(){if(this.attentionWeights.length===0)return 0;const t=this.attentionWeights[this.attentionWeights.length-1];let i=0;for(const c of t)c>0&&(i-=c*Math.log2(c));const s=Math.log2(t.length),l=i/s;return ei(1-l,0,1)}matVecMul(t,i){return t.map(s=>s.reduce((l,c,h)=>l+c*i[h],0))}dotProduct(t,i){return t.reduce((s,l,c)=>s+l*i[c],0)}reset(){this.sequenceBuffer=[],this.attentionWeights=[]}}class hA{predict(t,i){const s=t.y<.5?1:0,l=i.y>.5?1:0,c=Math.abs(i.x)<.3?1:0,h=(s+l+c)/3,d=(Math.random()-.5)*.4;return{probability:ei(h+d,0,1),confidence:.3}}reset(){}}class dA{constructor(){this.weights={pose:.6,lidar:.4,temporal:.8},this.transformer=new fA(48,64,4,20),this.baseline=new hA,this.predictions=[],this.groundTruth=[],this.maxHistoryLength=100}updateWeights(t,i,s){this.weights.pose=ei(t,0,1),this.weights.lidar=ei(i,0,1),this.weights.temporal=ei(s,0,1)}predict(t,i){const s=t||Array(32).fill(0),l=i||Array(16).fill(0),c=this.normalizeFeatures(s),h=this.normalizeFeatures(l),d=this.fuseFeatures(c,h),p=this.transformer.forward(d),m=p.probability*this.weights.temporal+(1-this.weights.temporal)*.5;return{probability:ei(m,0,1),confidence:p.confidence,attentionWeights:p.attentionWeights,components:{pose:this.computePoseContribution(c),lidar:this.computeLidarContribution(h)}}}predictBaseline(t,i){return this.baseline.predict(t,i)}fuseFeatures(t,i){const s=[],l=this.weights.pose,c=this.weights.lidar,h=l+c,d=l/h,p=c/h;for(const m of t)s.push(m*d);for(const m of i)s.push(m*p);return s}normalizeFeatures(t){const i=t.reduce((c,h)=>c+h,0)/t.length,s=t.reduce((c,h)=>c+Math.pow(h-i,2),0)/t.length,l=Math.sqrt(s+1e-8);return t.map(c=>(c-i)/l)}computePoseContribution(t){const i=Math.abs(t[0])+Math.abs(t[1]),s=Math.abs(t[2]),l=(i*.6+s*.4)*this.weights.pose;return ei(l,0,1)}computeLidarContribution(t){const i=Math.abs(t[0]),s=Math.abs(t[3]),l=(i*.7+s*.3)*this.weights.lidar;return ei(l,0,1)}recordPrediction(t,i){this.predictions.push(t),this.groundTruth.push(i),this.predictions.length>this.maxHistoryLength&&(this.predictions.shift(),this.groundTruth.shift())}computeAccuracy(t=.5){if(this.predictions.length===0)return{accuracy:0,precision:0,recall:0,f1:0,truePositives:0,falsePositives:0,trueNegatives:0,falseNegatives:0};let i=0,s=0,l=0,c=0;for(let g=0;g<this.predictions.length;g++){const _=this.predictions[g]>=t?1:0,y=this.groundTruth[g];_===1&&y===1?i++:_===1&&y===0?s++:_===0&&y===0?l++:_===0&&y===1&&c++}const h=(i+l)/(i+s+l+c),d=i/(i+s)||0,p=i/(i+c)||0,m=2*(d*p)/(d+p)||0;return{accuracy:h,precision:d,recall:p,f1:m,truePositives:i,falsePositives:s,trueNegatives:l,falseNegatives:c}}getSimulatedAccuracy(t=!1){if(t)return{accuracy:.58+Math.random()*.04,precision:.55+Math.random()*.05,recall:.62+Math.random()*.05,f1:.58+Math.random()*.04,confidence:[.5,.65]};{const i=this.weights.pose,s=this.weights.lidar,l=this.weights.temporal,h=.82+(1-Math.abs(i-s)/2)*.08,d=l*.05,p=h+d+Math.random()*.02;return{accuracy:ei(p,.75,.92),precision:ei(p-.02+Math.random()*.04,.7,.95),recall:ei(p+.01+Math.random()*.03,.75,.93),f1:ei(p+Math.random()*.02,.73,.91),confidence:[.78,.95]}}}exportTimeSeriesCSV(t){const i=["timestamp,pos_x,pos_y,vel_x,vel_y,head_x,head_y,intention,ground_truth"];for(let s=0;s<t.history.positions.length;s++){const l=t.history.positions[s],c=t.history.velocities[s],h=t.history.headOrientations[s],d=t.history.intentions[s],p=t.history.timestamps[s];i.push(`${p.toFixed(3)},${l.x.toFixed(4)},${l.y.toFixed(4)},${c.x.toFixed(4)},${c.y.toFixed(4)},${h.x.toFixed(4)},${h.y.toFixed(4)},${d.toFixed(4)},${p>=t.crossingStartTime*.1?1:0}`)}return i.join(`
`)}reset(){this.transformer.reset(),this.predictions=[],this.groundTruth=[]}}function pA(){const[r,t]=Ae.useState(!1),[i,s]=Ae.useState(null),[l,c]=Ae.useState(0),h=Ae.useRef(null),d=Ae.useRef(null),p=Ae.useRef(null),[m,g]=Ae.useState({pose:.6,lidar:.4,temporal:.8}),[_,y]=Ae.useState({position:{x:-8,y:-.5},velocity:{x:0,y:0},headOrientation:{x:0,y:1},keypoints:null,lidarPoints:[],poseFeatures:null,lidarFeatures:null,prediction:{probability:0,confidence:0},baselinePrediction:{probability:0,confidence:0}}),[S,E]=Ae.useState({baseline:{accuracy:.6,precision:.57,recall:.64,f1:.6,confidence:[.5,.65]},delby:{accuracy:.87,precision:.85,recall:.89,f1:.87,confidence:[.78,.95]}});Ae.useEffect(()=>{h.current=new eA,d.current=new uA,p.current=new dA;const w=new F_("crossing");s(w)},[]),Ae.useEffect(()=>{if(p.current){p.current.updateWeights(m.pose,m.lidar,m.temporal);const w=p.current.getSimulatedAccuracy(!1);E(q=>({...q,delby:w}))}},[m]),Ae.useEffect(()=>{if(!r||!i)return;const w=setInterval(()=>{const q=i.step(),I=lA(q.position,q.headOrientation,q.intention),O=cA(q.position),V=h.current.extractFeatures(I),D=h.current.getFeatureVector();d.current.processPointCloud(O);const C=d.current.getFeatureVector(),H=p.current.predict(D,C),it=p.current.predictBaseline(q.position,q.velocity);y({position:q.position,velocity:q.velocity,headOrientation:q.headOrientation,keypoints:I,lidarPoints:O,poseFeatures:V,lidarFeatures:d.current.getMotionFeatures(),prediction:H,baselinePrediction:it}),c(i.timeStep),i.timeStep>=i.duration&&(t(!1),c(0))},100);return()=>clearInterval(w)},[r,i]);const b=()=>{t(!r)},M=()=>{t(!1),c(0),i&&i.reset(),h.current&&h.current.reset(),d.current&&d.current.reset(),p.current&&p.current.reset(),y({position:{x:-8,y:-.5},velocity:{x:0,y:0},headOrientation:{x:0,y:1},keypoints:null,lidarPoints:[],poseFeatures:null,lidarFeatures:null,prediction:{probability:0,confidence:0},baselinePrediction:{probability:0,confidence:0}})},v=w=>{M();const q=new F_(w);s(q)},B=(w,q)=>{g(I=>({...I,[w]:q}))},L=()=>{if(!i||!p.current)return;const w=p.current.exportTimeSeriesCSV(i),q=new Blob([w],{type:"text/csv"}),I=URL.createObjectURL(q),O=document.createElement("a");O.href=I,O.download=`pedestrian_intent_${i.scenarioType}_${Date.now()}.csv`,document.body.appendChild(O),O.click(),document.body.removeChild(O),URL.revokeObjectURL(I)};return i?N.jsxs("div",{className:"app",children:[N.jsx(Iy,{}),N.jsxs("div",{className:"main-content",children:[N.jsxs("div",{className:"visualization-grid",children:[N.jsx(iA,{keypoints:_.keypoints,headOrientation:_.headOrientation,prediction:_.prediction,position:_.position}),N.jsx(aA,{points:_.lidarPoints,position:_.position,velocity:_.velocity,tracker:d.current})]}),N.jsx(sA,{isPlaying:r,currentFrame:l,totalFrames:i.duration,fusionWeights:m,scenarioType:i.scenarioType,onPlayPause:b,onReset:M,onScenarioChange:v,onWeightChange:B,onExport:L}),N.jsx(rA,{baselineMetrics:S.baseline,delbyMetrics:S.delby,currentPrediction:_.prediction,baselinePrediction:_.baselinePrediction,fusionWeights:m}),N.jsx(oA,{})]})]}):N.jsx("div",{className:"app",children:N.jsxs("div",{className:"loading",children:[N.jsx("div",{className:"loading-spinner"}),N.jsx("p",{children:"Initializing Delby AI Pedestrian Intent Prediction System..."})]})})}Fy.createRoot(document.getElementById("root")).render(N.jsx(Dy.StrictMode,{children:N.jsx(pA,{})}));
//# sourceMappingURL=index-wZR9OaQ7.js.map
