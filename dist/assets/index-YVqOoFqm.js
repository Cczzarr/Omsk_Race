(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function Tm(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Am={exports:{}},Cc={},bm={exports:{}},rt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Aa=Symbol.for("react.element"),B_=Symbol.for("react.portal"),z_=Symbol.for("react.fragment"),H_=Symbol.for("react.strict_mode"),V_=Symbol.for("react.profiler"),G_=Symbol.for("react.provider"),W_=Symbol.for("react.context"),j_=Symbol.for("react.forward_ref"),X_=Symbol.for("react.suspense"),q_=Symbol.for("react.memo"),Y_=Symbol.for("react.lazy"),tp=Symbol.iterator;function $_(t){return t===null||typeof t!="object"?null:(t=tp&&t[tp]||t["@@iterator"],typeof t=="function"?t:null)}var Cm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Rm=Object.assign,Pm={};function _o(t,e,n){this.props=t,this.context=e,this.refs=Pm,this.updater=n||Cm}_o.prototype.isReactComponent={};_o.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};_o.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Lm(){}Lm.prototype=_o.prototype;function kf(t,e,n){this.props=t,this.context=e,this.refs=Pm,this.updater=n||Cm}var Bf=kf.prototype=new Lm;Bf.constructor=kf;Rm(Bf,_o.prototype);Bf.isPureReactComponent=!0;var np=Array.isArray,Im=Object.prototype.hasOwnProperty,zf={current:null},Dm={key:!0,ref:!0,__self:!0,__source:!0};function Nm(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Im.call(e,i)&&!Dm.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Aa,type:t,key:s,ref:o,props:r,_owner:zf.current}}function K_(t,e){return{$$typeof:Aa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Hf(t){return typeof t=="object"&&t!==null&&t.$$typeof===Aa}function Z_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var ip=/\/+/g;function eu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Z_(""+t.key):e.toString(36)}function Cl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Aa:case B_:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+eu(o,0):i,np(r)?(n="",t!=null&&(n=t.replace(ip,"$&/")+"/"),Cl(r,e,n,"",function(u){return u})):r!=null&&(Hf(r)&&(r=K_(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(ip,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",np(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+eu(s,a);o+=Cl(s,e,n,l,r)}else if(l=$_(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+eu(s,a++),o+=Cl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Fa(t,e,n){if(t==null)return t;var i=[],r=0;return Cl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Q_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var xn={current:null},Rl={transition:null},J_={ReactCurrentDispatcher:xn,ReactCurrentBatchConfig:Rl,ReactCurrentOwner:zf};function Um(){throw Error("act(...) is not supported in production builds of React.")}rt.Children={map:Fa,forEach:function(t,e,n){Fa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Fa(t,function(){e++}),e},toArray:function(t){return Fa(t,function(e){return e})||[]},only:function(t){if(!Hf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};rt.Component=_o;rt.Fragment=z_;rt.Profiler=V_;rt.PureComponent=kf;rt.StrictMode=H_;rt.Suspense=X_;rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J_;rt.act=Um;rt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Rm({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=zf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Im.call(e,l)&&!Dm.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Aa,type:t.type,key:r,ref:s,props:i,_owner:o}};rt.createContext=function(t){return t={$$typeof:W_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:G_,_context:t},t.Consumer=t};rt.createElement=Nm;rt.createFactory=function(t){var e=Nm.bind(null,t);return e.type=t,e};rt.createRef=function(){return{current:null}};rt.forwardRef=function(t){return{$$typeof:j_,render:t}};rt.isValidElement=Hf;rt.lazy=function(t){return{$$typeof:Y_,_payload:{_status:-1,_result:t},_init:Q_}};rt.memo=function(t,e){return{$$typeof:q_,type:t,compare:e===void 0?null:e}};rt.startTransition=function(t){var e=Rl.transition;Rl.transition={};try{t()}finally{Rl.transition=e}};rt.unstable_act=Um;rt.useCallback=function(t,e){return xn.current.useCallback(t,e)};rt.useContext=function(t){return xn.current.useContext(t)};rt.useDebugValue=function(){};rt.useDeferredValue=function(t){return xn.current.useDeferredValue(t)};rt.useEffect=function(t,e){return xn.current.useEffect(t,e)};rt.useId=function(){return xn.current.useId()};rt.useImperativeHandle=function(t,e,n){return xn.current.useImperativeHandle(t,e,n)};rt.useInsertionEffect=function(t,e){return xn.current.useInsertionEffect(t,e)};rt.useLayoutEffect=function(t,e){return xn.current.useLayoutEffect(t,e)};rt.useMemo=function(t,e){return xn.current.useMemo(t,e)};rt.useReducer=function(t,e,n){return xn.current.useReducer(t,e,n)};rt.useRef=function(t){return xn.current.useRef(t)};rt.useState=function(t){return xn.current.useState(t)};rt.useSyncExternalStore=function(t,e,n){return xn.current.useSyncExternalStore(t,e,n)};rt.useTransition=function(){return xn.current.useTransition()};rt.version="18.3.1";bm.exports=rt;var Oi=bm.exports;const Fm=Tm(Oi);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ex=Oi,tx=Symbol.for("react.element"),nx=Symbol.for("react.fragment"),ix=Object.prototype.hasOwnProperty,rx=ex.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,sx={key:!0,ref:!0,__self:!0,__source:!0};function Om(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)ix.call(e,i)&&!sx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:tx,type:t,key:s,ref:o,props:r,_owner:rx.current}}Cc.Fragment=nx;Cc.jsx=Om;Cc.jsxs=Om;Am.exports=Cc;var A=Am.exports,cd={},km={exports:{}},On={},Bm={exports:{}},zm={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(L,Y){var Z=L.length;L.push(Y);e:for(;0<Z;){var ae=Z-1>>>1,Ae=L[ae];if(0<r(Ae,Y))L[ae]=Y,L[Z]=Ae,Z=ae;else break e}}function n(L){return L.length===0?null:L[0]}function i(L){if(L.length===0)return null;var Y=L[0],Z=L.pop();if(Z!==Y){L[0]=Z;e:for(var ae=0,Ae=L.length,Qe=Ae>>>1;ae<Qe;){var K=2*(ae+1)-1,oe=L[K],ve=K+1,ge=L[ve];if(0>r(oe,Z))ve<Ae&&0>r(ge,oe)?(L[ae]=ge,L[ve]=Z,ae=ve):(L[ae]=oe,L[K]=Z,ae=K);else if(ve<Ae&&0>r(ge,Z))L[ae]=ge,L[ve]=Z,ae=ve;else break e}}return Y}function r(L,Y){var Z=L.sortIndex-Y.sortIndex;return Z!==0?Z:L.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,f=null,d=3,p=!1,g=!1,_=!1,m=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(L){for(var Y=n(u);Y!==null;){if(Y.callback===null)i(u);else if(Y.startTime<=L)i(u),Y.sortIndex=Y.expirationTime,e(l,Y);else break;Y=n(u)}}function M(L){if(_=!1,x(L),!g)if(n(l)!==null)g=!0,U(D);else{var Y=n(u);Y!==null&&B(M,Y.startTime-L)}}function D(L,Y){g=!1,_&&(_=!1,h(T),T=-1),p=!0;var Z=d;try{for(x(Y),f=n(l);f!==null&&(!(f.expirationTime>Y)||L&&!I());){var ae=f.callback;if(typeof ae=="function"){f.callback=null,d=f.priorityLevel;var Ae=ae(f.expirationTime<=Y);Y=t.unstable_now(),typeof Ae=="function"?f.callback=Ae:f===n(l)&&i(l),x(Y)}else i(l);f=n(l)}if(f!==null)var Qe=!0;else{var K=n(u);K!==null&&B(M,K.startTime-Y),Qe=!1}return Qe}finally{f=null,d=Z,p=!1}}var C=!1,b=null,T=-1,w=5,y=-1;function I(){return!(t.unstable_now()-y<w)}function W(){if(b!==null){var L=t.unstable_now();y=L;var Y=!0;try{Y=b(!0,L)}finally{Y?V():(C=!1,b=null)}}else C=!1}var V;if(typeof v=="function")V=function(){v(W)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,N=$.port2;$.port1.onmessage=W,V=function(){N.postMessage(null)}}else V=function(){m(W,0)};function U(L){b=L,C||(C=!0,V())}function B(L,Y){T=m(function(){L(t.unstable_now())},Y)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(L){L.callback=null},t.unstable_continueExecution=function(){g||p||(g=!0,U(D))},t.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<L?Math.floor(1e3/L):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(L){switch(d){case 1:case 2:case 3:var Y=3;break;default:Y=d}var Z=d;d=Y;try{return L()}finally{d=Z}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(L,Y){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var Z=d;d=L;try{return Y()}finally{d=Z}},t.unstable_scheduleCallback=function(L,Y,Z){var ae=t.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?ae+Z:ae):Z=ae,L){case 1:var Ae=-1;break;case 2:Ae=250;break;case 5:Ae=1073741823;break;case 4:Ae=1e4;break;default:Ae=5e3}return Ae=Z+Ae,L={id:c++,callback:Y,priorityLevel:L,startTime:Z,expirationTime:Ae,sortIndex:-1},Z>ae?(L.sortIndex=Z,e(u,L),n(l)===null&&L===n(u)&&(_?(h(T),T=-1):_=!0,B(M,Z-ae))):(L.sortIndex=Ae,e(l,L),g||p||(g=!0,U(D))),L},t.unstable_shouldYield=I,t.unstable_wrapCallback=function(L){var Y=d;return function(){var Z=d;d=Y;try{return L.apply(this,arguments)}finally{d=Z}}}})(zm);Bm.exports=zm;var ox=Bm.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ax=Oi,Fn=ox;function se(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Hm=new Set,aa={};function is(t,e){no(t,e),no(t+"Capture",e)}function no(t,e){for(aa[t]=e,t=0;t<e.length;t++)Hm.add(e[t])}var Hi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ud=Object.prototype.hasOwnProperty,lx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,rp={},sp={};function cx(t){return ud.call(sp,t)?!0:ud.call(rp,t)?!1:lx.test(t)?sp[t]=!0:(rp[t]=!0,!1)}function ux(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function dx(t,e,n,i){if(e===null||typeof e>"u"||ux(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function yn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var sn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){sn[t]=new yn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];sn[e]=new yn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){sn[t]=new yn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){sn[t]=new yn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){sn[t]=new yn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){sn[t]=new yn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){sn[t]=new yn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){sn[t]=new yn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){sn[t]=new yn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Vf=/[\-:]([a-z])/g;function Gf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Vf,Gf);sn[e]=new yn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Vf,Gf);sn[e]=new yn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Vf,Gf);sn[e]=new yn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){sn[t]=new yn(t,1,!1,t.toLowerCase(),null,!1,!1)});sn.xlinkHref=new yn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){sn[t]=new yn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Wf(t,e,n,i){var r=sn.hasOwnProperty(e)?sn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(dx(e,n,r,i)&&(n=null),i||r===null?cx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Xi=ax.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Oa=Symbol.for("react.element"),Ps=Symbol.for("react.portal"),Ls=Symbol.for("react.fragment"),jf=Symbol.for("react.strict_mode"),dd=Symbol.for("react.profiler"),Vm=Symbol.for("react.provider"),Gm=Symbol.for("react.context"),Xf=Symbol.for("react.forward_ref"),fd=Symbol.for("react.suspense"),hd=Symbol.for("react.suspense_list"),qf=Symbol.for("react.memo"),tr=Symbol.for("react.lazy"),Wm=Symbol.for("react.offscreen"),op=Symbol.iterator;function Eo(t){return t===null||typeof t!="object"?null:(t=op&&t[op]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Object.assign,tu;function Vo(t){if(tu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);tu=e&&e[1]||""}return`
`+tu+t}var nu=!1;function iu(t,e){if(!t||nu)return"";nu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{nu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Vo(t):""}function fx(t){switch(t.tag){case 5:return Vo(t.type);case 16:return Vo("Lazy");case 13:return Vo("Suspense");case 19:return Vo("SuspenseList");case 0:case 2:case 15:return t=iu(t.type,!1),t;case 11:return t=iu(t.type.render,!1),t;case 1:return t=iu(t.type,!0),t;default:return""}}function pd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ls:return"Fragment";case Ps:return"Portal";case dd:return"Profiler";case jf:return"StrictMode";case fd:return"Suspense";case hd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Gm:return(t.displayName||"Context")+".Consumer";case Vm:return(t._context.displayName||"Context")+".Provider";case Xf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case qf:return e=t.displayName||null,e!==null?e:pd(t.type)||"Memo";case tr:e=t._payload,t=t._init;try{return pd(t(e))}catch{}}return null}function hx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pd(e);case 8:return e===jf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function xr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jm(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function px(t){var e=jm(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ka(t){t._valueTracker||(t._valueTracker=px(t))}function Xm(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=jm(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Xl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function md(t,e){var n=e.checked;return Rt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function ap(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=xr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function qm(t,e){e=e.checked,e!=null&&Wf(t,"checked",e,!1)}function gd(t,e){qm(t,e);var n=xr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?vd(t,e.type,n):e.hasOwnProperty("defaultValue")&&vd(t,e.type,xr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function lp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function vd(t,e,n){(e!=="number"||Xl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Go=Array.isArray;function js(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+xr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function _d(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(se(91));return Rt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function cp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(se(92));if(Go(n)){if(1<n.length)throw Error(se(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:xr(n)}}function Ym(t,e){var n=xr(e.value),i=xr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function up(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function $m(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function xd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?$m(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ba,Km=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ba=Ba||document.createElement("div"),Ba.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ba.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function la(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Yo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},mx=["Webkit","ms","Moz","O"];Object.keys(Yo).forEach(function(t){mx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Yo[e]=Yo[t]})});function Zm(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Yo.hasOwnProperty(t)&&Yo[t]?(""+e).trim():e+"px"}function Qm(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Zm(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var gx=Rt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yd(t,e){if(e){if(gx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(se(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(se(62))}}function Sd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Md=null;function Yf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var wd=null,Xs=null,qs=null;function dp(t){if(t=Ra(t)){if(typeof wd!="function")throw Error(se(280));var e=t.stateNode;e&&(e=Dc(e),wd(t.stateNode,t.type,e))}}function Jm(t){Xs?qs?qs.push(t):qs=[t]:Xs=t}function eg(){if(Xs){var t=Xs,e=qs;if(qs=Xs=null,dp(t),e)for(t=0;t<e.length;t++)dp(e[t])}}function tg(t,e){return t(e)}function ng(){}var ru=!1;function ig(t,e,n){if(ru)return t(e,n);ru=!0;try{return tg(t,e,n)}finally{ru=!1,(Xs!==null||qs!==null)&&(ng(),eg())}}function ca(t,e){var n=t.stateNode;if(n===null)return null;var i=Dc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(se(231,e,typeof n));return n}var Ed=!1;if(Hi)try{var To={};Object.defineProperty(To,"passive",{get:function(){Ed=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{Ed=!1}function vx(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var $o=!1,ql=null,Yl=!1,Td=null,_x={onError:function(t){$o=!0,ql=t}};function xx(t,e,n,i,r,s,o,a,l){$o=!1,ql=null,vx.apply(_x,arguments)}function yx(t,e,n,i,r,s,o,a,l){if(xx.apply(this,arguments),$o){if($o){var u=ql;$o=!1,ql=null}else throw Error(se(198));Yl||(Yl=!0,Td=u)}}function rs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function rg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function fp(t){if(rs(t)!==t)throw Error(se(188))}function Sx(t){var e=t.alternate;if(!e){if(e=rs(t),e===null)throw Error(se(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return fp(r),t;if(s===i)return fp(r),e;s=s.sibling}throw Error(se(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(se(189))}}if(n.alternate!==i)throw Error(se(190))}if(n.tag!==3)throw Error(se(188));return n.stateNode.current===n?t:e}function sg(t){return t=Sx(t),t!==null?og(t):null}function og(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=og(t);if(e!==null)return e;t=t.sibling}return null}var ag=Fn.unstable_scheduleCallback,hp=Fn.unstable_cancelCallback,Mx=Fn.unstable_shouldYield,wx=Fn.unstable_requestPaint,Ut=Fn.unstable_now,Ex=Fn.unstable_getCurrentPriorityLevel,$f=Fn.unstable_ImmediatePriority,lg=Fn.unstable_UserBlockingPriority,$l=Fn.unstable_NormalPriority,Tx=Fn.unstable_LowPriority,cg=Fn.unstable_IdlePriority,Rc=null,Si=null;function Ax(t){if(Si&&typeof Si.onCommitFiberRoot=="function")try{Si.onCommitFiberRoot(Rc,t,void 0,(t.current.flags&128)===128)}catch{}}var ci=Math.clz32?Math.clz32:Rx,bx=Math.log,Cx=Math.LN2;function Rx(t){return t>>>=0,t===0?32:31-(bx(t)/Cx|0)|0}var za=64,Ha=4194304;function Wo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Kl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Wo(a):(s&=o,s!==0&&(i=Wo(s)))}else o=n&~r,o!==0?i=Wo(o):s!==0&&(i=Wo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ci(e),r=1<<n,i|=t[n],e&=~r;return i}function Px(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Lx(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-ci(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=Px(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Ad(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function ug(){var t=za;return za<<=1,!(za&4194240)&&(za=64),t}function su(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ba(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ci(e),t[e]=n}function Ix(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ci(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Kf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ci(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var vt=0;function dg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var fg,Zf,hg,pg,mg,bd=!1,Va=[],lr=null,cr=null,ur=null,ua=new Map,da=new Map,ir=[],Dx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function pp(t,e){switch(t){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":ua.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":da.delete(e.pointerId)}}function Ao(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ra(e),e!==null&&Zf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Nx(t,e,n,i,r){switch(e){case"focusin":return lr=Ao(lr,t,e,n,i,r),!0;case"dragenter":return cr=Ao(cr,t,e,n,i,r),!0;case"mouseover":return ur=Ao(ur,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ua.set(s,Ao(ua.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,da.set(s,Ao(da.get(s)||null,t,e,n,i,r)),!0}return!1}function gg(t){var e=Hr(t.target);if(e!==null){var n=rs(e);if(n!==null){if(e=n.tag,e===13){if(e=rg(n),e!==null){t.blockedOn=e,mg(t.priority,function(){hg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Pl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Cd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Md=i,n.target.dispatchEvent(i),Md=null}else return e=Ra(n),e!==null&&Zf(e),t.blockedOn=n,!1;e.shift()}return!0}function mp(t,e,n){Pl(t)&&n.delete(e)}function Ux(){bd=!1,lr!==null&&Pl(lr)&&(lr=null),cr!==null&&Pl(cr)&&(cr=null),ur!==null&&Pl(ur)&&(ur=null),ua.forEach(mp),da.forEach(mp)}function bo(t,e){t.blockedOn===e&&(t.blockedOn=null,bd||(bd=!0,Fn.unstable_scheduleCallback(Fn.unstable_NormalPriority,Ux)))}function fa(t){function e(r){return bo(r,t)}if(0<Va.length){bo(Va[0],t);for(var n=1;n<Va.length;n++){var i=Va[n];i.blockedOn===t&&(i.blockedOn=null)}}for(lr!==null&&bo(lr,t),cr!==null&&bo(cr,t),ur!==null&&bo(ur,t),ua.forEach(e),da.forEach(e),n=0;n<ir.length;n++)i=ir[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<ir.length&&(n=ir[0],n.blockedOn===null);)gg(n),n.blockedOn===null&&ir.shift()}var Ys=Xi.ReactCurrentBatchConfig,Zl=!0;function Fx(t,e,n,i){var r=vt,s=Ys.transition;Ys.transition=null;try{vt=1,Qf(t,e,n,i)}finally{vt=r,Ys.transition=s}}function Ox(t,e,n,i){var r=vt,s=Ys.transition;Ys.transition=null;try{vt=4,Qf(t,e,n,i)}finally{vt=r,Ys.transition=s}}function Qf(t,e,n,i){if(Zl){var r=Cd(t,e,n,i);if(r===null)mu(t,e,i,Ql,n),pp(t,i);else if(Nx(r,t,e,n,i))i.stopPropagation();else if(pp(t,i),e&4&&-1<Dx.indexOf(t)){for(;r!==null;){var s=Ra(r);if(s!==null&&fg(s),s=Cd(t,e,n,i),s===null&&mu(t,e,i,Ql,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else mu(t,e,i,null,n)}}var Ql=null;function Cd(t,e,n,i){if(Ql=null,t=Yf(i),t=Hr(t),t!==null)if(e=rs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=rg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ql=t,null}function vg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ex()){case $f:return 1;case lg:return 4;case $l:case Tx:return 16;case cg:return 536870912;default:return 16}default:return 16}}var or=null,Jf=null,Ll=null;function _g(){if(Ll)return Ll;var t,e=Jf,n=e.length,i,r="value"in or?or.value:or.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Ll=r.slice(t,1<i?1-i:void 0)}function Il(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ga(){return!0}function gp(){return!1}function kn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ga:gp,this.isPropagationStopped=gp,this}return Rt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ga)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ga)},persist:function(){},isPersistent:Ga}),e}var xo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},eh=kn(xo),Ca=Rt({},xo,{view:0,detail:0}),kx=kn(Ca),ou,au,Co,Pc=Rt({},Ca,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:th,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Co&&(Co&&t.type==="mousemove"?(ou=t.screenX-Co.screenX,au=t.screenY-Co.screenY):au=ou=0,Co=t),ou)},movementY:function(t){return"movementY"in t?t.movementY:au}}),vp=kn(Pc),Bx=Rt({},Pc,{dataTransfer:0}),zx=kn(Bx),Hx=Rt({},Ca,{relatedTarget:0}),lu=kn(Hx),Vx=Rt({},xo,{animationName:0,elapsedTime:0,pseudoElement:0}),Gx=kn(Vx),Wx=Rt({},xo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),jx=kn(Wx),Xx=Rt({},xo,{data:0}),_p=kn(Xx),qx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Yx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$x={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Kx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=$x[t])?!!e[t]:!1}function th(){return Kx}var Zx=Rt({},Ca,{key:function(t){if(t.key){var e=qx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Il(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Yx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:th,charCode:function(t){return t.type==="keypress"?Il(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Il(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Qx=kn(Zx),Jx=Rt({},Pc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xp=kn(Jx),e1=Rt({},Ca,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:th}),t1=kn(e1),n1=Rt({},xo,{propertyName:0,elapsedTime:0,pseudoElement:0}),i1=kn(n1),r1=Rt({},Pc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),s1=kn(r1),o1=[9,13,27,32],nh=Hi&&"CompositionEvent"in window,Ko=null;Hi&&"documentMode"in document&&(Ko=document.documentMode);var a1=Hi&&"TextEvent"in window&&!Ko,xg=Hi&&(!nh||Ko&&8<Ko&&11>=Ko),yp=" ",Sp=!1;function yg(t,e){switch(t){case"keyup":return o1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Is=!1;function l1(t,e){switch(t){case"compositionend":return Sg(e);case"keypress":return e.which!==32?null:(Sp=!0,yp);case"textInput":return t=e.data,t===yp&&Sp?null:t;default:return null}}function c1(t,e){if(Is)return t==="compositionend"||!nh&&yg(t,e)?(t=_g(),Ll=Jf=or=null,Is=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return xg&&e.locale!=="ko"?null:e.data;default:return null}}var u1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!u1[t.type]:e==="textarea"}function Mg(t,e,n,i){Jm(i),e=Jl(e,"onChange"),0<e.length&&(n=new eh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Zo=null,ha=null;function d1(t){Dg(t,0)}function Lc(t){var e=Us(t);if(Xm(e))return t}function f1(t,e){if(t==="change")return e}var wg=!1;if(Hi){var cu;if(Hi){var uu="oninput"in document;if(!uu){var wp=document.createElement("div");wp.setAttribute("oninput","return;"),uu=typeof wp.oninput=="function"}cu=uu}else cu=!1;wg=cu&&(!document.documentMode||9<document.documentMode)}function Ep(){Zo&&(Zo.detachEvent("onpropertychange",Eg),ha=Zo=null)}function Eg(t){if(t.propertyName==="value"&&Lc(ha)){var e=[];Mg(e,ha,t,Yf(t)),ig(d1,e)}}function h1(t,e,n){t==="focusin"?(Ep(),Zo=e,ha=n,Zo.attachEvent("onpropertychange",Eg)):t==="focusout"&&Ep()}function p1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Lc(ha)}function m1(t,e){if(t==="click")return Lc(e)}function g1(t,e){if(t==="input"||t==="change")return Lc(e)}function v1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var di=typeof Object.is=="function"?Object.is:v1;function pa(t,e){if(di(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!ud.call(e,r)||!di(t[r],e[r]))return!1}return!0}function Tp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ap(t,e){var n=Tp(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Tp(n)}}function Tg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Tg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ag(){for(var t=window,e=Xl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Xl(t.document)}return e}function ih(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function _1(t){var e=Ag(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Tg(n.ownerDocument.documentElement,n)){if(i!==null&&ih(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Ap(n,s);var o=Ap(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var x1=Hi&&"documentMode"in document&&11>=document.documentMode,Ds=null,Rd=null,Qo=null,Pd=!1;function bp(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Pd||Ds==null||Ds!==Xl(i)||(i=Ds,"selectionStart"in i&&ih(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Qo&&pa(Qo,i)||(Qo=i,i=Jl(Rd,"onSelect"),0<i.length&&(e=new eh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ds)))}function Wa(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ns={animationend:Wa("Animation","AnimationEnd"),animationiteration:Wa("Animation","AnimationIteration"),animationstart:Wa("Animation","AnimationStart"),transitionend:Wa("Transition","TransitionEnd")},du={},bg={};Hi&&(bg=document.createElement("div").style,"AnimationEvent"in window||(delete Ns.animationend.animation,delete Ns.animationiteration.animation,delete Ns.animationstart.animation),"TransitionEvent"in window||delete Ns.transitionend.transition);function Ic(t){if(du[t])return du[t];if(!Ns[t])return t;var e=Ns[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in bg)return du[t]=e[n];return t}var Cg=Ic("animationend"),Rg=Ic("animationiteration"),Pg=Ic("animationstart"),Lg=Ic("transitionend"),Ig=new Map,Cp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Mr(t,e){Ig.set(t,e),is(e,[t])}for(var fu=0;fu<Cp.length;fu++){var hu=Cp[fu],y1=hu.toLowerCase(),S1=hu[0].toUpperCase()+hu.slice(1);Mr(y1,"on"+S1)}Mr(Cg,"onAnimationEnd");Mr(Rg,"onAnimationIteration");Mr(Pg,"onAnimationStart");Mr("dblclick","onDoubleClick");Mr("focusin","onFocus");Mr("focusout","onBlur");Mr(Lg,"onTransitionEnd");no("onMouseEnter",["mouseout","mouseover"]);no("onMouseLeave",["mouseout","mouseover"]);no("onPointerEnter",["pointerout","pointerover"]);no("onPointerLeave",["pointerout","pointerover"]);is("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));is("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));is("onBeforeInput",["compositionend","keypress","textInput","paste"]);is("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));is("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));is("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),M1=new Set("cancel close invalid load scroll toggle".split(" ").concat(jo));function Rp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,yx(i,e,void 0,t),t.currentTarget=null}function Dg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Rp(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Rp(r,a,u),s=l}}}if(Yl)throw t=Td,Yl=!1,Td=null,t}function yt(t,e){var n=e[Ud];n===void 0&&(n=e[Ud]=new Set);var i=t+"__bubble";n.has(i)||(Ng(e,t,2,!1),n.add(i))}function pu(t,e,n){var i=0;e&&(i|=4),Ng(n,t,i,e)}var ja="_reactListening"+Math.random().toString(36).slice(2);function ma(t){if(!t[ja]){t[ja]=!0,Hm.forEach(function(n){n!=="selectionchange"&&(M1.has(n)||pu(n,!1,t),pu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ja]||(e[ja]=!0,pu("selectionchange",!1,e))}}function Ng(t,e,n,i){switch(vg(e)){case 1:var r=Fx;break;case 4:r=Ox;break;default:r=Qf}n=r.bind(null,e,n,t),r=void 0,!Ed||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function mu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Hr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}ig(function(){var u=s,c=Yf(n),f=[];e:{var d=Ig.get(t);if(d!==void 0){var p=eh,g=t;switch(t){case"keypress":if(Il(n)===0)break e;case"keydown":case"keyup":p=Qx;break;case"focusin":g="focus",p=lu;break;case"focusout":g="blur",p=lu;break;case"beforeblur":case"afterblur":p=lu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=vp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=zx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=t1;break;case Cg:case Rg:case Pg:p=Gx;break;case Lg:p=i1;break;case"scroll":p=kx;break;case"wheel":p=s1;break;case"copy":case"cut":case"paste":p=jx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=xp}var _=(e&4)!==0,m=!_&&t==="scroll",h=_?d!==null?d+"Capture":null:d;_=[];for(var v=u,x;v!==null;){x=v;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,h!==null&&(M=ca(v,h),M!=null&&_.push(ga(v,M,x)))),m)break;v=v.return}0<_.length&&(d=new p(d,g,null,n,c),f.push({event:d,listeners:_}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==Md&&(g=n.relatedTarget||n.fromElement)&&(Hr(g)||g[Vi]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(g=n.relatedTarget||n.toElement,p=u,g=g?Hr(g):null,g!==null&&(m=rs(g),g!==m||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(_=vp,M="onMouseLeave",h="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(_=xp,M="onPointerLeave",h="onPointerEnter",v="pointer"),m=p==null?d:Us(p),x=g==null?d:Us(g),d=new _(M,v+"leave",p,n,c),d.target=m,d.relatedTarget=x,M=null,Hr(c)===u&&(_=new _(h,v+"enter",g,n,c),_.target=x,_.relatedTarget=m,M=_),m=M,p&&g)t:{for(_=p,h=g,v=0,x=_;x;x=os(x))v++;for(x=0,M=h;M;M=os(M))x++;for(;0<v-x;)_=os(_),v--;for(;0<x-v;)h=os(h),x--;for(;v--;){if(_===h||h!==null&&_===h.alternate)break t;_=os(_),h=os(h)}_=null}else _=null;p!==null&&Pp(f,d,p,_,!1),g!==null&&m!==null&&Pp(f,m,g,_,!0)}}e:{if(d=u?Us(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var D=f1;else if(Mp(d))if(wg)D=g1;else{D=p1;var C=h1}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(D=m1);if(D&&(D=D(t,u))){Mg(f,D,n,c);break e}C&&C(t,d,u),t==="focusout"&&(C=d._wrapperState)&&C.controlled&&d.type==="number"&&vd(d,"number",d.value)}switch(C=u?Us(u):window,t){case"focusin":(Mp(C)||C.contentEditable==="true")&&(Ds=C,Rd=u,Qo=null);break;case"focusout":Qo=Rd=Ds=null;break;case"mousedown":Pd=!0;break;case"contextmenu":case"mouseup":case"dragend":Pd=!1,bp(f,n,c);break;case"selectionchange":if(x1)break;case"keydown":case"keyup":bp(f,n,c)}var b;if(nh)e:{switch(t){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else Is?yg(t,n)&&(T="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(xg&&n.locale!=="ko"&&(Is||T!=="onCompositionStart"?T==="onCompositionEnd"&&Is&&(b=_g()):(or=c,Jf="value"in or?or.value:or.textContent,Is=!0)),C=Jl(u,T),0<C.length&&(T=new _p(T,t,null,n,c),f.push({event:T,listeners:C}),b?T.data=b:(b=Sg(n),b!==null&&(T.data=b)))),(b=a1?l1(t,n):c1(t,n))&&(u=Jl(u,"onBeforeInput"),0<u.length&&(c=new _p("onBeforeInput","beforeinput",null,n,c),f.push({event:c,listeners:u}),c.data=b))}Dg(f,e)})}function ga(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Jl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ca(t,n),s!=null&&i.unshift(ga(t,s,r)),s=ca(t,e),s!=null&&i.push(ga(t,s,r))),t=t.return}return i}function os(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Pp(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=ca(n,s),l!=null&&o.unshift(ga(n,l,a))):r||(l=ca(n,s),l!=null&&o.push(ga(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var w1=/\r\n?/g,E1=/\u0000|\uFFFD/g;function Lp(t){return(typeof t=="string"?t:""+t).replace(w1,`
`).replace(E1,"")}function Xa(t,e,n){if(e=Lp(e),Lp(t)!==e&&n)throw Error(se(425))}function ec(){}var Ld=null,Id=null;function Dd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Nd=typeof setTimeout=="function"?setTimeout:void 0,T1=typeof clearTimeout=="function"?clearTimeout:void 0,Ip=typeof Promise=="function"?Promise:void 0,A1=typeof queueMicrotask=="function"?queueMicrotask:typeof Ip<"u"?function(t){return Ip.resolve(null).then(t).catch(b1)}:Nd;function b1(t){setTimeout(function(){throw t})}function gu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),fa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);fa(e)}function dr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Dp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var yo=Math.random().toString(36).slice(2),xi="__reactFiber$"+yo,va="__reactProps$"+yo,Vi="__reactContainer$"+yo,Ud="__reactEvents$"+yo,C1="__reactListeners$"+yo,R1="__reactHandles$"+yo;function Hr(t){var e=t[xi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Vi]||n[xi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Dp(t);t!==null;){if(n=t[xi])return n;t=Dp(t)}return e}t=n,n=t.parentNode}return null}function Ra(t){return t=t[xi]||t[Vi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Us(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(se(33))}function Dc(t){return t[va]||null}var Fd=[],Fs=-1;function wr(t){return{current:t}}function wt(t){0>Fs||(t.current=Fd[Fs],Fd[Fs]=null,Fs--)}function _t(t,e){Fs++,Fd[Fs]=t.current,t.current=e}var yr={},fn=wr(yr),wn=wr(!1),Yr=yr;function io(t,e){var n=t.type.contextTypes;if(!n)return yr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function En(t){return t=t.childContextTypes,t!=null}function tc(){wt(wn),wt(fn)}function Np(t,e,n){if(fn.current!==yr)throw Error(se(168));_t(fn,e),_t(wn,n)}function Ug(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(se(108,hx(t)||"Unknown",r));return Rt({},n,i)}function nc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||yr,Yr=fn.current,_t(fn,t),_t(wn,wn.current),!0}function Up(t,e,n){var i=t.stateNode;if(!i)throw Error(se(169));n?(t=Ug(t,e,Yr),i.__reactInternalMemoizedMergedChildContext=t,wt(wn),wt(fn),_t(fn,t)):wt(wn),_t(wn,n)}var Li=null,Nc=!1,vu=!1;function Fg(t){Li===null?Li=[t]:Li.push(t)}function P1(t){Nc=!0,Fg(t)}function Er(){if(!vu&&Li!==null){vu=!0;var t=0,e=vt;try{var n=Li;for(vt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Li=null,Nc=!1}catch(r){throw Li!==null&&(Li=Li.slice(t+1)),ag($f,Er),r}finally{vt=e,vu=!1}}return null}var Os=[],ks=0,ic=null,rc=0,Gn=[],Wn=0,$r=null,Ii=1,Di="";function Ur(t,e){Os[ks++]=rc,Os[ks++]=ic,ic=t,rc=e}function Og(t,e,n){Gn[Wn++]=Ii,Gn[Wn++]=Di,Gn[Wn++]=$r,$r=t;var i=Ii;t=Di;var r=32-ci(i)-1;i&=~(1<<r),n+=1;var s=32-ci(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ii=1<<32-ci(e)+r|n<<r|i,Di=s+t}else Ii=1<<s|n<<r|i,Di=t}function rh(t){t.return!==null&&(Ur(t,1),Og(t,1,0))}function sh(t){for(;t===ic;)ic=Os[--ks],Os[ks]=null,rc=Os[--ks],Os[ks]=null;for(;t===$r;)$r=Gn[--Wn],Gn[Wn]=null,Di=Gn[--Wn],Gn[Wn]=null,Ii=Gn[--Wn],Gn[Wn]=null}var Un=null,Nn=null,Et=!1,ri=null;function kg(t,e){var n=jn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Fp(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Un=t,Nn=dr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Un=t,Nn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=$r!==null?{id:Ii,overflow:Di}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=jn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Un=t,Nn=null,!0):!1;default:return!1}}function Od(t){return(t.mode&1)!==0&&(t.flags&128)===0}function kd(t){if(Et){var e=Nn;if(e){var n=e;if(!Fp(t,e)){if(Od(t))throw Error(se(418));e=dr(n.nextSibling);var i=Un;e&&Fp(t,e)?kg(i,n):(t.flags=t.flags&-4097|2,Et=!1,Un=t)}}else{if(Od(t))throw Error(se(418));t.flags=t.flags&-4097|2,Et=!1,Un=t}}}function Op(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Un=t}function qa(t){if(t!==Un)return!1;if(!Et)return Op(t),Et=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Dd(t.type,t.memoizedProps)),e&&(e=Nn)){if(Od(t))throw Bg(),Error(se(418));for(;e;)kg(t,e),e=dr(e.nextSibling)}if(Op(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Nn=dr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Nn=null}}else Nn=Un?dr(t.stateNode.nextSibling):null;return!0}function Bg(){for(var t=Nn;t;)t=dr(t.nextSibling)}function ro(){Nn=Un=null,Et=!1}function oh(t){ri===null?ri=[t]:ri.push(t)}var L1=Xi.ReactCurrentBatchConfig;function Ro(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(se(309));var i=n.stateNode}if(!i)throw Error(se(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(se(284));if(!n._owner)throw Error(se(290,t))}return t}function Ya(t,e){throw t=Object.prototype.toString.call(e),Error(se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function kp(t){var e=t._init;return e(t._payload)}function zg(t){function e(h,v){if(t){var x=h.deletions;x===null?(h.deletions=[v],h.flags|=16):x.push(v)}}function n(h,v){if(!t)return null;for(;v!==null;)e(h,v),v=v.sibling;return null}function i(h,v){for(h=new Map;v!==null;)v.key!==null?h.set(v.key,v):h.set(v.index,v),v=v.sibling;return h}function r(h,v){return h=mr(h,v),h.index=0,h.sibling=null,h}function s(h,v,x){return h.index=x,t?(x=h.alternate,x!==null?(x=x.index,x<v?(h.flags|=2,v):x):(h.flags|=2,v)):(h.flags|=1048576,v)}function o(h){return t&&h.alternate===null&&(h.flags|=2),h}function a(h,v,x,M){return v===null||v.tag!==6?(v=Eu(x,h.mode,M),v.return=h,v):(v=r(v,x),v.return=h,v)}function l(h,v,x,M){var D=x.type;return D===Ls?c(h,v,x.props.children,M,x.key):v!==null&&(v.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===tr&&kp(D)===v.type)?(M=r(v,x.props),M.ref=Ro(h,v,x),M.return=h,M):(M=Bl(x.type,x.key,x.props,null,h.mode,M),M.ref=Ro(h,v,x),M.return=h,M)}function u(h,v,x,M){return v===null||v.tag!==4||v.stateNode.containerInfo!==x.containerInfo||v.stateNode.implementation!==x.implementation?(v=Tu(x,h.mode,M),v.return=h,v):(v=r(v,x.children||[]),v.return=h,v)}function c(h,v,x,M,D){return v===null||v.tag!==7?(v=qr(x,h.mode,M,D),v.return=h,v):(v=r(v,x),v.return=h,v)}function f(h,v,x){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Eu(""+v,h.mode,x),v.return=h,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Oa:return x=Bl(v.type,v.key,v.props,null,h.mode,x),x.ref=Ro(h,null,v),x.return=h,x;case Ps:return v=Tu(v,h.mode,x),v.return=h,v;case tr:var M=v._init;return f(h,M(v._payload),x)}if(Go(v)||Eo(v))return v=qr(v,h.mode,x,null),v.return=h,v;Ya(h,v)}return null}function d(h,v,x,M){var D=v!==null?v.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return D!==null?null:a(h,v,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Oa:return x.key===D?l(h,v,x,M):null;case Ps:return x.key===D?u(h,v,x,M):null;case tr:return D=x._init,d(h,v,D(x._payload),M)}if(Go(x)||Eo(x))return D!==null?null:c(h,v,x,M,null);Ya(h,x)}return null}function p(h,v,x,M,D){if(typeof M=="string"&&M!==""||typeof M=="number")return h=h.get(x)||null,a(v,h,""+M,D);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Oa:return h=h.get(M.key===null?x:M.key)||null,l(v,h,M,D);case Ps:return h=h.get(M.key===null?x:M.key)||null,u(v,h,M,D);case tr:var C=M._init;return p(h,v,x,C(M._payload),D)}if(Go(M)||Eo(M))return h=h.get(x)||null,c(v,h,M,D,null);Ya(v,M)}return null}function g(h,v,x,M){for(var D=null,C=null,b=v,T=v=0,w=null;b!==null&&T<x.length;T++){b.index>T?(w=b,b=null):w=b.sibling;var y=d(h,b,x[T],M);if(y===null){b===null&&(b=w);break}t&&b&&y.alternate===null&&e(h,b),v=s(y,v,T),C===null?D=y:C.sibling=y,C=y,b=w}if(T===x.length)return n(h,b),Et&&Ur(h,T),D;if(b===null){for(;T<x.length;T++)b=f(h,x[T],M),b!==null&&(v=s(b,v,T),C===null?D=b:C.sibling=b,C=b);return Et&&Ur(h,T),D}for(b=i(h,b);T<x.length;T++)w=p(b,h,T,x[T],M),w!==null&&(t&&w.alternate!==null&&b.delete(w.key===null?T:w.key),v=s(w,v,T),C===null?D=w:C.sibling=w,C=w);return t&&b.forEach(function(I){return e(h,I)}),Et&&Ur(h,T),D}function _(h,v,x,M){var D=Eo(x);if(typeof D!="function")throw Error(se(150));if(x=D.call(x),x==null)throw Error(se(151));for(var C=D=null,b=v,T=v=0,w=null,y=x.next();b!==null&&!y.done;T++,y=x.next()){b.index>T?(w=b,b=null):w=b.sibling;var I=d(h,b,y.value,M);if(I===null){b===null&&(b=w);break}t&&b&&I.alternate===null&&e(h,b),v=s(I,v,T),C===null?D=I:C.sibling=I,C=I,b=w}if(y.done)return n(h,b),Et&&Ur(h,T),D;if(b===null){for(;!y.done;T++,y=x.next())y=f(h,y.value,M),y!==null&&(v=s(y,v,T),C===null?D=y:C.sibling=y,C=y);return Et&&Ur(h,T),D}for(b=i(h,b);!y.done;T++,y=x.next())y=p(b,h,T,y.value,M),y!==null&&(t&&y.alternate!==null&&b.delete(y.key===null?T:y.key),v=s(y,v,T),C===null?D=y:C.sibling=y,C=y);return t&&b.forEach(function(W){return e(h,W)}),Et&&Ur(h,T),D}function m(h,v,x,M){if(typeof x=="object"&&x!==null&&x.type===Ls&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Oa:e:{for(var D=x.key,C=v;C!==null;){if(C.key===D){if(D=x.type,D===Ls){if(C.tag===7){n(h,C.sibling),v=r(C,x.props.children),v.return=h,h=v;break e}}else if(C.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===tr&&kp(D)===C.type){n(h,C.sibling),v=r(C,x.props),v.ref=Ro(h,C,x),v.return=h,h=v;break e}n(h,C);break}else e(h,C);C=C.sibling}x.type===Ls?(v=qr(x.props.children,h.mode,M,x.key),v.return=h,h=v):(M=Bl(x.type,x.key,x.props,null,h.mode,M),M.ref=Ro(h,v,x),M.return=h,h=M)}return o(h);case Ps:e:{for(C=x.key;v!==null;){if(v.key===C)if(v.tag===4&&v.stateNode.containerInfo===x.containerInfo&&v.stateNode.implementation===x.implementation){n(h,v.sibling),v=r(v,x.children||[]),v.return=h,h=v;break e}else{n(h,v);break}else e(h,v);v=v.sibling}v=Tu(x,h.mode,M),v.return=h,h=v}return o(h);case tr:return C=x._init,m(h,v,C(x._payload),M)}if(Go(x))return g(h,v,x,M);if(Eo(x))return _(h,v,x,M);Ya(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,v!==null&&v.tag===6?(n(h,v.sibling),v=r(v,x),v.return=h,h=v):(n(h,v),v=Eu(x,h.mode,M),v.return=h,h=v),o(h)):n(h,v)}return m}var so=zg(!0),Hg=zg(!1),sc=wr(null),oc=null,Bs=null,ah=null;function lh(){ah=Bs=oc=null}function ch(t){var e=sc.current;wt(sc),t._currentValue=e}function Bd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function $s(t,e){oc=t,ah=Bs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Mn=!0),t.firstContext=null)}function Yn(t){var e=t._currentValue;if(ah!==t)if(t={context:t,memoizedValue:e,next:null},Bs===null){if(oc===null)throw Error(se(308));Bs=t,oc.dependencies={lanes:0,firstContext:t}}else Bs=Bs.next=t;return e}var Vr=null;function uh(t){Vr===null?Vr=[t]:Vr.push(t)}function Vg(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,uh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Gi(t,i)}function Gi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var nr=!1;function dh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Gg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ki(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function fr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,lt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Gi(t,n)}return r=i.interleaved,r===null?(e.next=e,uh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Gi(t,n)}function Dl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Kf(t,n)}}function Bp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function ac(t,e,n,i){var r=t.updateQueue;nr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=t.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=t,_=a;switch(d=e,p=n,_.tag){case 1:if(g=_.payload,typeof g=="function"){f=g.call(p,f,d);break e}f=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=_.payload,d=typeof g=="function"?g.call(p,f,d):g,d==null)break e;f=Rt({},f,d);break e;case 2:nr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=f):c=c.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Zr|=o,t.lanes=o,t.memoizedState=f}}function zp(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(se(191,r));r.call(i)}}}var Pa={},Mi=wr(Pa),_a=wr(Pa),xa=wr(Pa);function Gr(t){if(t===Pa)throw Error(se(174));return t}function fh(t,e){switch(_t(xa,e),_t(_a,t),_t(Mi,Pa),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:xd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=xd(e,t)}wt(Mi),_t(Mi,e)}function oo(){wt(Mi),wt(_a),wt(xa)}function Wg(t){Gr(xa.current);var e=Gr(Mi.current),n=xd(e,t.type);e!==n&&(_t(_a,t),_t(Mi,n))}function hh(t){_a.current===t&&(wt(Mi),wt(_a))}var At=wr(0);function lc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var _u=[];function ph(){for(var t=0;t<_u.length;t++)_u[t]._workInProgressVersionPrimary=null;_u.length=0}var Nl=Xi.ReactCurrentDispatcher,xu=Xi.ReactCurrentBatchConfig,Kr=0,Ct=null,Wt=null,Kt=null,cc=!1,Jo=!1,ya=0,I1=0;function on(){throw Error(se(321))}function mh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!di(t[n],e[n]))return!1;return!0}function gh(t,e,n,i,r,s){if(Kr=s,Ct=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Nl.current=t===null||t.memoizedState===null?F1:O1,t=n(i,r),Jo){s=0;do{if(Jo=!1,ya=0,25<=s)throw Error(se(301));s+=1,Kt=Wt=null,e.updateQueue=null,Nl.current=k1,t=n(i,r)}while(Jo)}if(Nl.current=uc,e=Wt!==null&&Wt.next!==null,Kr=0,Kt=Wt=Ct=null,cc=!1,e)throw Error(se(300));return t}function vh(){var t=ya!==0;return ya=0,t}function vi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Kt===null?Ct.memoizedState=Kt=t:Kt=Kt.next=t,Kt}function $n(){if(Wt===null){var t=Ct.alternate;t=t!==null?t.memoizedState:null}else t=Wt.next;var e=Kt===null?Ct.memoizedState:Kt.next;if(e!==null)Kt=e,Wt=t;else{if(t===null)throw Error(se(310));Wt=t,t={memoizedState:Wt.memoizedState,baseState:Wt.baseState,baseQueue:Wt.baseQueue,queue:Wt.queue,next:null},Kt===null?Ct.memoizedState=Kt=t:Kt=Kt.next=t}return Kt}function Sa(t,e){return typeof e=="function"?e(t):e}function yu(t){var e=$n(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=Wt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Kr&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var f={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Ct.lanes|=c,Zr|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,di(i,e.memoizedState)||(Mn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ct.lanes|=s,Zr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Su(t){var e=$n(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);di(s,e.memoizedState)||(Mn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function jg(){}function Xg(t,e){var n=Ct,i=$n(),r=e(),s=!di(i.memoizedState,r);if(s&&(i.memoizedState=r,Mn=!0),i=i.queue,_h($g.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Kt!==null&&Kt.memoizedState.tag&1){if(n.flags|=2048,Ma(9,Yg.bind(null,n,i,r,e),void 0,null),Zt===null)throw Error(se(349));Kr&30||qg(n,e,r)}return r}function qg(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Yg(t,e,n,i){e.value=n,e.getSnapshot=i,Kg(e)&&Zg(t)}function $g(t,e,n){return n(function(){Kg(e)&&Zg(t)})}function Kg(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!di(t,n)}catch{return!0}}function Zg(t){var e=Gi(t,1);e!==null&&ui(e,t,1,-1)}function Hp(t){var e=vi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:t},e.queue=t,t=t.dispatch=U1.bind(null,Ct,t),[e.memoizedState,t]}function Ma(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Qg(){return $n().memoizedState}function Ul(t,e,n,i){var r=vi();Ct.flags|=t,r.memoizedState=Ma(1|e,n,void 0,i===void 0?null:i)}function Uc(t,e,n,i){var r=$n();i=i===void 0?null:i;var s=void 0;if(Wt!==null){var o=Wt.memoizedState;if(s=o.destroy,i!==null&&mh(i,o.deps)){r.memoizedState=Ma(e,n,s,i);return}}Ct.flags|=t,r.memoizedState=Ma(1|e,n,s,i)}function Vp(t,e){return Ul(8390656,8,t,e)}function _h(t,e){return Uc(2048,8,t,e)}function Jg(t,e){return Uc(4,2,t,e)}function ev(t,e){return Uc(4,4,t,e)}function tv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function nv(t,e,n){return n=n!=null?n.concat([t]):null,Uc(4,4,tv.bind(null,e,t),n)}function xh(){}function iv(t,e){var n=$n();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&mh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function rv(t,e){var n=$n();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&mh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function sv(t,e,n){return Kr&21?(di(n,e)||(n=ug(),Ct.lanes|=n,Zr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Mn=!0),t.memoizedState=n)}function D1(t,e){var n=vt;vt=n!==0&&4>n?n:4,t(!0);var i=xu.transition;xu.transition={};try{t(!1),e()}finally{vt=n,xu.transition=i}}function ov(){return $n().memoizedState}function N1(t,e,n){var i=pr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},av(t))lv(e,n);else if(n=Vg(t,e,n,i),n!==null){var r=vn();ui(n,t,i,r),cv(n,e,i)}}function U1(t,e,n){var i=pr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(av(t))lv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,di(a,o)){var l=e.interleaved;l===null?(r.next=r,uh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Vg(t,e,r,i),n!==null&&(r=vn(),ui(n,t,i,r),cv(n,e,i))}}function av(t){var e=t.alternate;return t===Ct||e!==null&&e===Ct}function lv(t,e){Jo=cc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function cv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Kf(t,n)}}var uc={readContext:Yn,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},F1={readContext:Yn,useCallback:function(t,e){return vi().memoizedState=[t,e===void 0?null:e],t},useContext:Yn,useEffect:Vp,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ul(4194308,4,tv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ul(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ul(4,2,t,e)},useMemo:function(t,e){var n=vi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=vi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=N1.bind(null,Ct,t),[i.memoizedState,t]},useRef:function(t){var e=vi();return t={current:t},e.memoizedState=t},useState:Hp,useDebugValue:xh,useDeferredValue:function(t){return vi().memoizedState=t},useTransition:function(){var t=Hp(!1),e=t[0];return t=D1.bind(null,t[1]),vi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ct,r=vi();if(Et){if(n===void 0)throw Error(se(407));n=n()}else{if(n=e(),Zt===null)throw Error(se(349));Kr&30||qg(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Vp($g.bind(null,i,s,t),[t]),i.flags|=2048,Ma(9,Yg.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=vi(),e=Zt.identifierPrefix;if(Et){var n=Di,i=Ii;n=(i&~(1<<32-ci(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ya++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=I1++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},O1={readContext:Yn,useCallback:iv,useContext:Yn,useEffect:_h,useImperativeHandle:nv,useInsertionEffect:Jg,useLayoutEffect:ev,useMemo:rv,useReducer:yu,useRef:Qg,useState:function(){return yu(Sa)},useDebugValue:xh,useDeferredValue:function(t){var e=$n();return sv(e,Wt.memoizedState,t)},useTransition:function(){var t=yu(Sa)[0],e=$n().memoizedState;return[t,e]},useMutableSource:jg,useSyncExternalStore:Xg,useId:ov,unstable_isNewReconciler:!1},k1={readContext:Yn,useCallback:iv,useContext:Yn,useEffect:_h,useImperativeHandle:nv,useInsertionEffect:Jg,useLayoutEffect:ev,useMemo:rv,useReducer:Su,useRef:Qg,useState:function(){return Su(Sa)},useDebugValue:xh,useDeferredValue:function(t){var e=$n();return Wt===null?e.memoizedState=t:sv(e,Wt.memoizedState,t)},useTransition:function(){var t=Su(Sa)[0],e=$n().memoizedState;return[t,e]},useMutableSource:jg,useSyncExternalStore:Xg,useId:ov,unstable_isNewReconciler:!1};function ni(t,e){if(t&&t.defaultProps){e=Rt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function zd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Rt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Fc={isMounted:function(t){return(t=t._reactInternals)?rs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=vn(),r=pr(t),s=ki(i,r);s.payload=e,n!=null&&(s.callback=n),e=fr(t,s,r),e!==null&&(ui(e,t,r,i),Dl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=vn(),r=pr(t),s=ki(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=fr(t,s,r),e!==null&&(ui(e,t,r,i),Dl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=vn(),i=pr(t),r=ki(n,i);r.tag=2,e!=null&&(r.callback=e),e=fr(t,r,i),e!==null&&(ui(e,t,i,n),Dl(e,t,i))}};function Gp(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!pa(n,i)||!pa(r,s):!0}function uv(t,e,n){var i=!1,r=yr,s=e.contextType;return typeof s=="object"&&s!==null?s=Yn(s):(r=En(e)?Yr:fn.current,i=e.contextTypes,s=(i=i!=null)?io(t,r):yr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Fc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Wp(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Fc.enqueueReplaceState(e,e.state,null)}function Hd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},dh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Yn(s):(s=En(e)?Yr:fn.current,r.context=io(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(zd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Fc.enqueueReplaceState(r,r.state,null),ac(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ao(t,e){try{var n="",i=e;do n+=fx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Mu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Vd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var B1=typeof WeakMap=="function"?WeakMap:Map;function dv(t,e,n){n=ki(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){fc||(fc=!0,Qd=i),Vd(t,e)},n}function fv(t,e,n){n=ki(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Vd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Vd(t,e),typeof i!="function"&&(hr===null?hr=new Set([this]):hr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function jp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new B1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=J1.bind(null,t,e,n),e.then(t,t))}function Xp(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function qp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ki(-1,1),e.tag=2,fr(n,e,1))),n.lanes|=1),t)}var z1=Xi.ReactCurrentOwner,Mn=!1;function mn(t,e,n,i){e.child=t===null?Hg(e,null,n,i):so(e,t.child,n,i)}function Yp(t,e,n,i,r){n=n.render;var s=e.ref;return $s(e,r),i=gh(t,e,n,i,s,r),n=vh(),t!==null&&!Mn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Wi(t,e,r)):(Et&&n&&rh(e),e.flags|=1,mn(t,e,i,r),e.child)}function $p(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!bh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,hv(t,e,s,i,r)):(t=Bl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:pa,n(o,i)&&t.ref===e.ref)return Wi(t,e,r)}return e.flags|=1,t=mr(s,i),t.ref=e.ref,t.return=e,e.child=t}function hv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(pa(s,i)&&t.ref===e.ref)if(Mn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Mn=!0);else return e.lanes=t.lanes,Wi(t,e,r)}return Gd(t,e,n,i,r)}function pv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},_t(Hs,Pn),Pn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,_t(Hs,Pn),Pn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,_t(Hs,Pn),Pn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,_t(Hs,Pn),Pn|=i;return mn(t,e,r,n),e.child}function mv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Gd(t,e,n,i,r){var s=En(n)?Yr:fn.current;return s=io(e,s),$s(e,r),n=gh(t,e,n,i,s,r),i=vh(),t!==null&&!Mn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Wi(t,e,r)):(Et&&i&&rh(e),e.flags|=1,mn(t,e,n,r),e.child)}function Kp(t,e,n,i,r){if(En(n)){var s=!0;nc(e)}else s=!1;if($s(e,r),e.stateNode===null)Fl(t,e),uv(e,n,i),Hd(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Yn(u):(u=En(n)?Yr:fn.current,u=io(e,u));var c=n.getDerivedStateFromProps,f=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Wp(e,o,i,u),nr=!1;var d=e.memoizedState;o.state=d,ac(e,i,o,r),l=e.memoizedState,a!==i||d!==l||wn.current||nr?(typeof c=="function"&&(zd(e,n,c,i),l=e.memoizedState),(a=nr||Gp(e,n,a,i,d,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Gg(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:ni(e.type,a),o.props=u,f=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Yn(l):(l=En(n)?Yr:fn.current,l=io(e,l));var p=n.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||d!==l)&&Wp(e,o,i,l),nr=!1,d=e.memoizedState,o.state=d,ac(e,i,o,r);var g=e.memoizedState;a!==f||d!==g||wn.current||nr?(typeof p=="function"&&(zd(e,n,p,i),g=e.memoizedState),(u=nr||Gp(e,n,u,i,d,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return Wd(t,e,n,i,s,r)}function Wd(t,e,n,i,r,s){mv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Up(e,n,!1),Wi(t,e,s);i=e.stateNode,z1.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=so(e,t.child,null,s),e.child=so(e,null,a,s)):mn(t,e,a,s),e.memoizedState=i.state,r&&Up(e,n,!0),e.child}function gv(t){var e=t.stateNode;e.pendingContext?Np(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Np(t,e.context,!1),fh(t,e.containerInfo)}function Zp(t,e,n,i,r){return ro(),oh(r),e.flags|=256,mn(t,e,n,i),e.child}var jd={dehydrated:null,treeContext:null,retryLane:0};function Xd(t){return{baseLanes:t,cachePool:null,transitions:null}}function vv(t,e,n){var i=e.pendingProps,r=At.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),_t(At,r&1),t===null)return kd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Bc(o,i,0,null),t=qr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Xd(n),e.memoizedState=jd,t):yh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return H1(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=mr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=mr(a,s):(s=qr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Xd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=jd,i}return s=t.child,t=s.sibling,i=mr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function yh(t,e){return e=Bc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function $a(t,e,n,i){return i!==null&&oh(i),so(e,t.child,null,n),t=yh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function H1(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Mu(Error(se(422))),$a(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Bc({mode:"visible",children:i.children},r,0,null),s=qr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&so(e,t.child,null,o),e.child.memoizedState=Xd(o),e.memoizedState=jd,s);if(!(e.mode&1))return $a(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(se(419)),i=Mu(s,i,void 0),$a(t,e,o,i)}if(a=(o&t.childLanes)!==0,Mn||a){if(i=Zt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Gi(t,r),ui(i,t,r,-1))}return Ah(),i=Mu(Error(se(421))),$a(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=ey.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Nn=dr(r.nextSibling),Un=e,Et=!0,ri=null,t!==null&&(Gn[Wn++]=Ii,Gn[Wn++]=Di,Gn[Wn++]=$r,Ii=t.id,Di=t.overflow,$r=e),e=yh(e,i.children),e.flags|=4096,e)}function Qp(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Bd(t.return,e,n)}function wu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function _v(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(mn(t,e,i.children,n),i=At.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Qp(t,n,e);else if(t.tag===19)Qp(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(_t(At,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&lc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),wu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&lc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}wu(e,!0,n,null,s);break;case"together":wu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Fl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Wi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Zr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(se(153));if(e.child!==null){for(t=e.child,n=mr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=mr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function V1(t,e,n){switch(e.tag){case 3:gv(e),ro();break;case 5:Wg(e);break;case 1:En(e.type)&&nc(e);break;case 4:fh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;_t(sc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(_t(At,At.current&1),e.flags|=128,null):n&e.child.childLanes?vv(t,e,n):(_t(At,At.current&1),t=Wi(t,e,n),t!==null?t.sibling:null);_t(At,At.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return _v(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),_t(At,At.current),i)break;return null;case 22:case 23:return e.lanes=0,pv(t,e,n)}return Wi(t,e,n)}var xv,qd,yv,Sv;xv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};qd=function(){};yv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Gr(Mi.current);var s=null;switch(n){case"input":r=md(t,r),i=md(t,i),s=[];break;case"select":r=Rt({},r,{value:void 0}),i=Rt({},i,{value:void 0}),s=[];break;case"textarea":r=_d(t,r),i=_d(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=ec)}yd(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(aa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(aa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&yt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Sv=function(t,e,n,i){n!==i&&(e.flags|=4)};function Po(t,e){if(!Et)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function an(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function G1(t,e,n){var i=e.pendingProps;switch(sh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(e),null;case 1:return En(e.type)&&tc(),an(e),null;case 3:return i=e.stateNode,oo(),wt(wn),wt(fn),ph(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(qa(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ri!==null&&(tf(ri),ri=null))),qd(t,e),an(e),null;case 5:hh(e);var r=Gr(xa.current);if(n=e.type,t!==null&&e.stateNode!=null)yv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(se(166));return an(e),null}if(t=Gr(Mi.current),qa(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[xi]=e,i[va]=s,t=(e.mode&1)!==0,n){case"dialog":yt("cancel",i),yt("close",i);break;case"iframe":case"object":case"embed":yt("load",i);break;case"video":case"audio":for(r=0;r<jo.length;r++)yt(jo[r],i);break;case"source":yt("error",i);break;case"img":case"image":case"link":yt("error",i),yt("load",i);break;case"details":yt("toggle",i);break;case"input":ap(i,s),yt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},yt("invalid",i);break;case"textarea":cp(i,s),yt("invalid",i)}yd(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Xa(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Xa(i.textContent,a,t),r=["children",""+a]):aa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&yt("scroll",i)}switch(n){case"input":ka(i),lp(i,s,!0);break;case"textarea":ka(i),up(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ec)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=$m(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[xi]=e,t[va]=i,xv(t,e,!1,!1),e.stateNode=t;e:{switch(o=Sd(n,i),n){case"dialog":yt("cancel",t),yt("close",t),r=i;break;case"iframe":case"object":case"embed":yt("load",t),r=i;break;case"video":case"audio":for(r=0;r<jo.length;r++)yt(jo[r],t);r=i;break;case"source":yt("error",t),r=i;break;case"img":case"image":case"link":yt("error",t),yt("load",t),r=i;break;case"details":yt("toggle",t),r=i;break;case"input":ap(t,i),r=md(t,i),yt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Rt({},i,{value:void 0}),yt("invalid",t);break;case"textarea":cp(t,i),r=_d(t,i),yt("invalid",t);break;default:r=i}yd(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Qm(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Km(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&la(t,l):typeof l=="number"&&la(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(aa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&yt("scroll",t):l!=null&&Wf(t,s,l,o))}switch(n){case"input":ka(t),lp(t,i,!1);break;case"textarea":ka(t),up(t);break;case"option":i.value!=null&&t.setAttribute("value",""+xr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?js(t,!!i.multiple,s,!1):i.defaultValue!=null&&js(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=ec)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return an(e),null;case 6:if(t&&e.stateNode!=null)Sv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(se(166));if(n=Gr(xa.current),Gr(Mi.current),qa(e)){if(i=e.stateNode,n=e.memoizedProps,i[xi]=e,(s=i.nodeValue!==n)&&(t=Un,t!==null))switch(t.tag){case 3:Xa(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Xa(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[xi]=e,e.stateNode=i}return an(e),null;case 13:if(wt(At),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Et&&Nn!==null&&e.mode&1&&!(e.flags&128))Bg(),ro(),e.flags|=98560,s=!1;else if(s=qa(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(se(317));s[xi]=e}else ro(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;an(e),s=!1}else ri!==null&&(tf(ri),ri=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||At.current&1?jt===0&&(jt=3):Ah())),e.updateQueue!==null&&(e.flags|=4),an(e),null);case 4:return oo(),qd(t,e),t===null&&ma(e.stateNode.containerInfo),an(e),null;case 10:return ch(e.type._context),an(e),null;case 17:return En(e.type)&&tc(),an(e),null;case 19:if(wt(At),s=e.memoizedState,s===null)return an(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Po(s,!1);else{if(jt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=lc(t),o!==null){for(e.flags|=128,Po(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return _t(At,At.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ut()>lo&&(e.flags|=128,i=!0,Po(s,!1),e.lanes=4194304)}else{if(!i)if(t=lc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Po(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Et)return an(e),null}else 2*Ut()-s.renderingStartTime>lo&&n!==1073741824&&(e.flags|=128,i=!0,Po(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ut(),e.sibling=null,n=At.current,_t(At,i?n&1|2:n&1),e):(an(e),null);case 22:case 23:return Th(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Pn&1073741824&&(an(e),e.subtreeFlags&6&&(e.flags|=8192)):an(e),null;case 24:return null;case 25:return null}throw Error(se(156,e.tag))}function W1(t,e){switch(sh(e),e.tag){case 1:return En(e.type)&&tc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return oo(),wt(wn),wt(fn),ph(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return hh(e),null;case 13:if(wt(At),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(se(340));ro()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return wt(At),null;case 4:return oo(),null;case 10:return ch(e.type._context),null;case 22:case 23:return Th(),null;case 24:return null;default:return null}}var Ka=!1,un=!1,j1=typeof WeakSet=="function"?WeakSet:Set,xe=null;function zs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Nt(t,e,i)}else n.current=null}function Yd(t,e,n){try{n()}catch(i){Nt(t,e,i)}}var Jp=!1;function X1(t,e){if(Ld=Zl,t=Ag(),ih(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,c=0,f=t,d=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)d=f,f=p;for(;;){if(f===t)break t;if(d===n&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Id={focusedElem:t,selectionRange:n},Zl=!1,xe=e;xe!==null;)if(e=xe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,xe=t;else for(;xe!==null;){e=xe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var _=g.memoizedProps,m=g.memoizedState,h=e.stateNode,v=h.getSnapshotBeforeUpdate(e.elementType===e.type?_:ni(e.type,_),m);h.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(se(163))}}catch(M){Nt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,xe=t;break}xe=e.return}return g=Jp,Jp=!1,g}function ea(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Yd(e,n,s)}r=r.next}while(r!==i)}}function Oc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function $d(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Mv(t){var e=t.alternate;e!==null&&(t.alternate=null,Mv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[xi],delete e[va],delete e[Ud],delete e[C1],delete e[R1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function wv(t){return t.tag===5||t.tag===3||t.tag===4}function e0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||wv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Kd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ec));else if(i!==4&&(t=t.child,t!==null))for(Kd(t,e,n),t=t.sibling;t!==null;)Kd(t,e,n),t=t.sibling}function Zd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Zd(t,e,n),t=t.sibling;t!==null;)Zd(t,e,n),t=t.sibling}var tn=null,ii=!1;function Yi(t,e,n){for(n=n.child;n!==null;)Ev(t,e,n),n=n.sibling}function Ev(t,e,n){if(Si&&typeof Si.onCommitFiberUnmount=="function")try{Si.onCommitFiberUnmount(Rc,n)}catch{}switch(n.tag){case 5:un||zs(n,e);case 6:var i=tn,r=ii;tn=null,Yi(t,e,n),tn=i,ii=r,tn!==null&&(ii?(t=tn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):tn.removeChild(n.stateNode));break;case 18:tn!==null&&(ii?(t=tn,n=n.stateNode,t.nodeType===8?gu(t.parentNode,n):t.nodeType===1&&gu(t,n),fa(t)):gu(tn,n.stateNode));break;case 4:i=tn,r=ii,tn=n.stateNode.containerInfo,ii=!0,Yi(t,e,n),tn=i,ii=r;break;case 0:case 11:case 14:case 15:if(!un&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Yd(n,e,o),r=r.next}while(r!==i)}Yi(t,e,n);break;case 1:if(!un&&(zs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Nt(n,e,a)}Yi(t,e,n);break;case 21:Yi(t,e,n);break;case 22:n.mode&1?(un=(i=un)||n.memoizedState!==null,Yi(t,e,n),un=i):Yi(t,e,n);break;default:Yi(t,e,n)}}function t0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new j1),e.forEach(function(i){var r=ty.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Zn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:tn=a.stateNode,ii=!1;break e;case 3:tn=a.stateNode.containerInfo,ii=!0;break e;case 4:tn=a.stateNode.containerInfo,ii=!0;break e}a=a.return}if(tn===null)throw Error(se(160));Ev(s,o,r),tn=null,ii=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Nt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Tv(e,t),e=e.sibling}function Tv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Zn(e,t),mi(t),i&4){try{ea(3,t,t.return),Oc(3,t)}catch(_){Nt(t,t.return,_)}try{ea(5,t,t.return)}catch(_){Nt(t,t.return,_)}}break;case 1:Zn(e,t),mi(t),i&512&&n!==null&&zs(n,n.return);break;case 5:if(Zn(e,t),mi(t),i&512&&n!==null&&zs(n,n.return),t.flags&32){var r=t.stateNode;try{la(r,"")}catch(_){Nt(t,t.return,_)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&qm(r,s),Sd(a,o);var u=Sd(a,s);for(o=0;o<l.length;o+=2){var c=l[o],f=l[o+1];c==="style"?Qm(r,f):c==="dangerouslySetInnerHTML"?Km(r,f):c==="children"?la(r,f):Wf(r,c,f,u)}switch(a){case"input":gd(r,s);break;case"textarea":Ym(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?js(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?js(r,!!s.multiple,s.defaultValue,!0):js(r,!!s.multiple,s.multiple?[]:"",!1))}r[va]=s}catch(_){Nt(t,t.return,_)}}break;case 6:if(Zn(e,t),mi(t),i&4){if(t.stateNode===null)throw Error(se(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(_){Nt(t,t.return,_)}}break;case 3:if(Zn(e,t),mi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{fa(e.containerInfo)}catch(_){Nt(t,t.return,_)}break;case 4:Zn(e,t),mi(t);break;case 13:Zn(e,t),mi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(wh=Ut())),i&4&&t0(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(un=(u=un)||c,Zn(e,t),un=u):Zn(e,t),mi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&t.mode&1)for(xe=t,c=t.child;c!==null;){for(f=xe=c;xe!==null;){switch(d=xe,p=d.child,d.tag){case 0:case 11:case 14:case 15:ea(4,d,d.return);break;case 1:zs(d,d.return);var g=d.stateNode;if(typeof g.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(_){Nt(i,n,_)}}break;case 5:zs(d,d.return);break;case 22:if(d.memoizedState!==null){i0(f);continue}}p!==null?(p.return=d,xe=p):i0(f)}c=c.sibling}e:for(c=null,f=t;;){if(f.tag===5){if(c===null){c=f;try{r=f.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Zm("display",o))}catch(_){Nt(t,t.return,_)}}}else if(f.tag===6){if(c===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(_){Nt(t,t.return,_)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;c===f&&(c=null),f=f.return}c===f&&(c=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Zn(e,t),mi(t),i&4&&t0(t);break;case 21:break;default:Zn(e,t),mi(t)}}function mi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(wv(n)){var i=n;break e}n=n.return}throw Error(se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(la(r,""),i.flags&=-33);var s=e0(t);Zd(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=e0(t);Kd(t,a,o);break;default:throw Error(se(161))}}catch(l){Nt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function q1(t,e,n){xe=t,Av(t)}function Av(t,e,n){for(var i=(t.mode&1)!==0;xe!==null;){var r=xe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ka;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||un;a=Ka;var u=un;if(Ka=o,(un=l)&&!u)for(xe=r;xe!==null;)o=xe,l=o.child,o.tag===22&&o.memoizedState!==null?r0(r):l!==null?(l.return=o,xe=l):r0(r);for(;s!==null;)xe=s,Av(s),s=s.sibling;xe=r,Ka=a,un=u}n0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,xe=s):n0(t)}}function n0(t){for(;xe!==null;){var e=xe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:un||Oc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!un)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ni(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&zp(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}zp(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var f=c.dehydrated;f!==null&&fa(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(se(163))}un||e.flags&512&&$d(e)}catch(d){Nt(e,e.return,d)}}if(e===t){xe=null;break}if(n=e.sibling,n!==null){n.return=e.return,xe=n;break}xe=e.return}}function i0(t){for(;xe!==null;){var e=xe;if(e===t){xe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,xe=n;break}xe=e.return}}function r0(t){for(;xe!==null;){var e=xe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Oc(4,e)}catch(l){Nt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Nt(e,r,l)}}var s=e.return;try{$d(e)}catch(l){Nt(e,s,l)}break;case 5:var o=e.return;try{$d(e)}catch(l){Nt(e,o,l)}}}catch(l){Nt(e,e.return,l)}if(e===t){xe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,xe=a;break}xe=e.return}}var Y1=Math.ceil,dc=Xi.ReactCurrentDispatcher,Sh=Xi.ReactCurrentOwner,qn=Xi.ReactCurrentBatchConfig,lt=0,Zt=null,zt=null,rn=0,Pn=0,Hs=wr(0),jt=0,wa=null,Zr=0,kc=0,Mh=0,ta=null,Sn=null,wh=0,lo=1/0,Pi=null,fc=!1,Qd=null,hr=null,Za=!1,ar=null,hc=0,na=0,Jd=null,Ol=-1,kl=0;function vn(){return lt&6?Ut():Ol!==-1?Ol:Ol=Ut()}function pr(t){return t.mode&1?lt&2&&rn!==0?rn&-rn:L1.transition!==null?(kl===0&&(kl=ug()),kl):(t=vt,t!==0||(t=window.event,t=t===void 0?16:vg(t.type)),t):1}function ui(t,e,n,i){if(50<na)throw na=0,Jd=null,Error(se(185));ba(t,n,i),(!(lt&2)||t!==Zt)&&(t===Zt&&(!(lt&2)&&(kc|=n),jt===4&&rr(t,rn)),Tn(t,i),n===1&&lt===0&&!(e.mode&1)&&(lo=Ut()+500,Nc&&Er()))}function Tn(t,e){var n=t.callbackNode;Lx(t,e);var i=Kl(t,t===Zt?rn:0);if(i===0)n!==null&&hp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&hp(n),e===1)t.tag===0?P1(s0.bind(null,t)):Fg(s0.bind(null,t)),A1(function(){!(lt&6)&&Er()}),n=null;else{switch(dg(i)){case 1:n=$f;break;case 4:n=lg;break;case 16:n=$l;break;case 536870912:n=cg;break;default:n=$l}n=Nv(n,bv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function bv(t,e){if(Ol=-1,kl=0,lt&6)throw Error(se(327));var n=t.callbackNode;if(Ks()&&t.callbackNode!==n)return null;var i=Kl(t,t===Zt?rn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=pc(t,i);else{e=i;var r=lt;lt|=2;var s=Rv();(Zt!==t||rn!==e)&&(Pi=null,lo=Ut()+500,Xr(t,e));do try{Z1();break}catch(a){Cv(t,a)}while(!0);lh(),dc.current=s,lt=r,zt!==null?e=0:(Zt=null,rn=0,e=jt)}if(e!==0){if(e===2&&(r=Ad(t),r!==0&&(i=r,e=ef(t,r))),e===1)throw n=wa,Xr(t,0),rr(t,i),Tn(t,Ut()),n;if(e===6)rr(t,i);else{if(r=t.current.alternate,!(i&30)&&!$1(r)&&(e=pc(t,i),e===2&&(s=Ad(t),s!==0&&(i=s,e=ef(t,s))),e===1))throw n=wa,Xr(t,0),rr(t,i),Tn(t,Ut()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(se(345));case 2:Fr(t,Sn,Pi);break;case 3:if(rr(t,i),(i&130023424)===i&&(e=wh+500-Ut(),10<e)){if(Kl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){vn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Nd(Fr.bind(null,t,Sn,Pi),e);break}Fr(t,Sn,Pi);break;case 4:if(rr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-ci(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Ut()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Y1(i/1960))-i,10<i){t.timeoutHandle=Nd(Fr.bind(null,t,Sn,Pi),i);break}Fr(t,Sn,Pi);break;case 5:Fr(t,Sn,Pi);break;default:throw Error(se(329))}}}return Tn(t,Ut()),t.callbackNode===n?bv.bind(null,t):null}function ef(t,e){var n=ta;return t.current.memoizedState.isDehydrated&&(Xr(t,e).flags|=256),t=pc(t,e),t!==2&&(e=Sn,Sn=n,e!==null&&tf(e)),t}function tf(t){Sn===null?Sn=t:Sn.push.apply(Sn,t)}function $1(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!di(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function rr(t,e){for(e&=~Mh,e&=~kc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ci(e),i=1<<n;t[n]=-1,e&=~i}}function s0(t){if(lt&6)throw Error(se(327));Ks();var e=Kl(t,0);if(!(e&1))return Tn(t,Ut()),null;var n=pc(t,e);if(t.tag!==0&&n===2){var i=Ad(t);i!==0&&(e=i,n=ef(t,i))}if(n===1)throw n=wa,Xr(t,0),rr(t,e),Tn(t,Ut()),n;if(n===6)throw Error(se(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Fr(t,Sn,Pi),Tn(t,Ut()),null}function Eh(t,e){var n=lt;lt|=1;try{return t(e)}finally{lt=n,lt===0&&(lo=Ut()+500,Nc&&Er())}}function Qr(t){ar!==null&&ar.tag===0&&!(lt&6)&&Ks();var e=lt;lt|=1;var n=qn.transition,i=vt;try{if(qn.transition=null,vt=1,t)return t()}finally{vt=i,qn.transition=n,lt=e,!(lt&6)&&Er()}}function Th(){Pn=Hs.current,wt(Hs)}function Xr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,T1(n)),zt!==null)for(n=zt.return;n!==null;){var i=n;switch(sh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&tc();break;case 3:oo(),wt(wn),wt(fn),ph();break;case 5:hh(i);break;case 4:oo();break;case 13:wt(At);break;case 19:wt(At);break;case 10:ch(i.type._context);break;case 22:case 23:Th()}n=n.return}if(Zt=t,zt=t=mr(t.current,null),rn=Pn=e,jt=0,wa=null,Mh=kc=Zr=0,Sn=ta=null,Vr!==null){for(e=0;e<Vr.length;e++)if(n=Vr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Vr=null}return t}function Cv(t,e){do{var n=zt;try{if(lh(),Nl.current=uc,cc){for(var i=Ct.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}cc=!1}if(Kr=0,Kt=Wt=Ct=null,Jo=!1,ya=0,Sh.current=null,n===null||n.return===null){jt=1,wa=e,zt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=rn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,f=c.tag;if(!(c.mode&1)&&(f===0||f===11||f===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=Xp(o);if(p!==null){p.flags&=-257,qp(p,o,a,s,e),p.mode&1&&jp(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var _=new Set;_.add(l),e.updateQueue=_}else g.add(l);break e}else{if(!(e&1)){jp(s,u,e),Ah();break e}l=Error(se(426))}}else if(Et&&a.mode&1){var m=Xp(o);if(m!==null){!(m.flags&65536)&&(m.flags|=256),qp(m,o,a,s,e),oh(ao(l,a));break e}}s=l=ao(l,a),jt!==4&&(jt=2),ta===null?ta=[s]:ta.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=dv(s,l,e);Bp(s,h);break e;case 1:a=l;var v=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(hr===null||!hr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=fv(s,a,e);Bp(s,M);break e}}s=s.return}while(s!==null)}Lv(n)}catch(D){e=D,zt===n&&n!==null&&(zt=n=n.return);continue}break}while(!0)}function Rv(){var t=dc.current;return dc.current=uc,t===null?uc:t}function Ah(){(jt===0||jt===3||jt===2)&&(jt=4),Zt===null||!(Zr&268435455)&&!(kc&268435455)||rr(Zt,rn)}function pc(t,e){var n=lt;lt|=2;var i=Rv();(Zt!==t||rn!==e)&&(Pi=null,Xr(t,e));do try{K1();break}catch(r){Cv(t,r)}while(!0);if(lh(),lt=n,dc.current=i,zt!==null)throw Error(se(261));return Zt=null,rn=0,jt}function K1(){for(;zt!==null;)Pv(zt)}function Z1(){for(;zt!==null&&!Mx();)Pv(zt)}function Pv(t){var e=Dv(t.alternate,t,Pn);t.memoizedProps=t.pendingProps,e===null?Lv(t):zt=e,Sh.current=null}function Lv(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=W1(n,e),n!==null){n.flags&=32767,zt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{jt=6,zt=null;return}}else if(n=G1(n,e,Pn),n!==null){zt=n;return}if(e=e.sibling,e!==null){zt=e;return}zt=e=t}while(e!==null);jt===0&&(jt=5)}function Fr(t,e,n){var i=vt,r=qn.transition;try{qn.transition=null,vt=1,Q1(t,e,n,i)}finally{qn.transition=r,vt=i}return null}function Q1(t,e,n,i){do Ks();while(ar!==null);if(lt&6)throw Error(se(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(se(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Ix(t,s),t===Zt&&(zt=Zt=null,rn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Za||(Za=!0,Nv($l,function(){return Ks(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=qn.transition,qn.transition=null;var o=vt;vt=1;var a=lt;lt|=4,Sh.current=null,X1(t,n),Tv(n,t),_1(Id),Zl=!!Ld,Id=Ld=null,t.current=n,q1(n),wx(),lt=a,vt=o,qn.transition=s}else t.current=n;if(Za&&(Za=!1,ar=t,hc=r),s=t.pendingLanes,s===0&&(hr=null),Ax(n.stateNode),Tn(t,Ut()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(fc)throw fc=!1,t=Qd,Qd=null,t;return hc&1&&t.tag!==0&&Ks(),s=t.pendingLanes,s&1?t===Jd?na++:(na=0,Jd=t):na=0,Er(),null}function Ks(){if(ar!==null){var t=dg(hc),e=qn.transition,n=vt;try{if(qn.transition=null,vt=16>t?16:t,ar===null)var i=!1;else{if(t=ar,ar=null,hc=0,lt&6)throw Error(se(331));var r=lt;for(lt|=4,xe=t.current;xe!==null;){var s=xe,o=s.child;if(xe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(xe=u;xe!==null;){var c=xe;switch(c.tag){case 0:case 11:case 15:ea(8,c,s)}var f=c.child;if(f!==null)f.return=c,xe=f;else for(;xe!==null;){c=xe;var d=c.sibling,p=c.return;if(Mv(c),c===u){xe=null;break}if(d!==null){d.return=p,xe=d;break}xe=p}}}var g=s.alternate;if(g!==null){var _=g.child;if(_!==null){g.child=null;do{var m=_.sibling;_.sibling=null,_=m}while(_!==null)}}xe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,xe=o;else e:for(;xe!==null;){if(s=xe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ea(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,xe=h;break e}xe=s.return}}var v=t.current;for(xe=v;xe!==null;){o=xe;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,xe=x;else e:for(o=v;xe!==null;){if(a=xe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Oc(9,a)}}catch(D){Nt(a,a.return,D)}if(a===o){xe=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,xe=M;break e}xe=a.return}}if(lt=r,Er(),Si&&typeof Si.onPostCommitFiberRoot=="function")try{Si.onPostCommitFiberRoot(Rc,t)}catch{}i=!0}return i}finally{vt=n,qn.transition=e}}return!1}function o0(t,e,n){e=ao(n,e),e=dv(t,e,1),t=fr(t,e,1),e=vn(),t!==null&&(ba(t,1,e),Tn(t,e))}function Nt(t,e,n){if(t.tag===3)o0(t,t,n);else for(;e!==null;){if(e.tag===3){o0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(hr===null||!hr.has(i))){t=ao(n,t),t=fv(e,t,1),e=fr(e,t,1),t=vn(),e!==null&&(ba(e,1,t),Tn(e,t));break}}e=e.return}}function J1(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=vn(),t.pingedLanes|=t.suspendedLanes&n,Zt===t&&(rn&n)===n&&(jt===4||jt===3&&(rn&130023424)===rn&&500>Ut()-wh?Xr(t,0):Mh|=n),Tn(t,e)}function Iv(t,e){e===0&&(t.mode&1?(e=Ha,Ha<<=1,!(Ha&130023424)&&(Ha=4194304)):e=1);var n=vn();t=Gi(t,e),t!==null&&(ba(t,e,n),Tn(t,n))}function ey(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Iv(t,n)}function ty(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(se(314))}i!==null&&i.delete(e),Iv(t,n)}var Dv;Dv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||wn.current)Mn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Mn=!1,V1(t,e,n);Mn=!!(t.flags&131072)}else Mn=!1,Et&&e.flags&1048576&&Og(e,rc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Fl(t,e),t=e.pendingProps;var r=io(e,fn.current);$s(e,n),r=gh(null,e,i,t,r,n);var s=vh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,En(i)?(s=!0,nc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,dh(e),r.updater=Fc,e.stateNode=r,r._reactInternals=e,Hd(e,i,t,n),e=Wd(null,e,i,!0,s,n)):(e.tag=0,Et&&s&&rh(e),mn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Fl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=iy(i),t=ni(i,t),r){case 0:e=Gd(null,e,i,t,n);break e;case 1:e=Kp(null,e,i,t,n);break e;case 11:e=Yp(null,e,i,t,n);break e;case 14:e=$p(null,e,i,ni(i.type,t),n);break e}throw Error(se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),Gd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),Kp(t,e,i,r,n);case 3:e:{if(gv(e),t===null)throw Error(se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Gg(t,e),ac(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ao(Error(se(423)),e),e=Zp(t,e,i,n,r);break e}else if(i!==r){r=ao(Error(se(424)),e),e=Zp(t,e,i,n,r);break e}else for(Nn=dr(e.stateNode.containerInfo.firstChild),Un=e,Et=!0,ri=null,n=Hg(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ro(),i===r){e=Wi(t,e,n);break e}mn(t,e,i,n)}e=e.child}return e;case 5:return Wg(e),t===null&&kd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Dd(i,r)?o=null:s!==null&&Dd(i,s)&&(e.flags|=32),mv(t,e),mn(t,e,o,n),e.child;case 6:return t===null&&kd(e),null;case 13:return vv(t,e,n);case 4:return fh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=so(e,null,i,n):mn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),Yp(t,e,i,r,n);case 7:return mn(t,e,e.pendingProps,n),e.child;case 8:return mn(t,e,e.pendingProps.children,n),e.child;case 12:return mn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,_t(sc,i._currentValue),i._currentValue=o,s!==null)if(di(s.value,o)){if(s.children===r.children&&!wn.current){e=Wi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ki(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Bd(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(se(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Bd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}mn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,$s(e,n),r=Yn(r),i=i(r),e.flags|=1,mn(t,e,i,n),e.child;case 14:return i=e.type,r=ni(i,e.pendingProps),r=ni(i.type,r),$p(t,e,i,r,n);case 15:return hv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ni(i,r),Fl(t,e),e.tag=1,En(i)?(t=!0,nc(e)):t=!1,$s(e,n),uv(e,i,r),Hd(e,i,r,n),Wd(null,e,i,!0,t,n);case 19:return _v(t,e,n);case 22:return pv(t,e,n)}throw Error(se(156,e.tag))};function Nv(t,e){return ag(t,e)}function ny(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,e,n,i){return new ny(t,e,n,i)}function bh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function iy(t){if(typeof t=="function")return bh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Xf)return 11;if(t===qf)return 14}return 2}function mr(t,e){var n=t.alternate;return n===null?(n=jn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Bl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")bh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Ls:return qr(n.children,r,s,e);case jf:o=8,r|=8;break;case dd:return t=jn(12,n,e,r|2),t.elementType=dd,t.lanes=s,t;case fd:return t=jn(13,n,e,r),t.elementType=fd,t.lanes=s,t;case hd:return t=jn(19,n,e,r),t.elementType=hd,t.lanes=s,t;case Wm:return Bc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Vm:o=10;break e;case Gm:o=9;break e;case Xf:o=11;break e;case qf:o=14;break e;case tr:o=16,i=null;break e}throw Error(se(130,t==null?t:typeof t,""))}return e=jn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function qr(t,e,n,i){return t=jn(7,t,i,e),t.lanes=n,t}function Bc(t,e,n,i){return t=jn(22,t,i,e),t.elementType=Wm,t.lanes=n,t.stateNode={isHidden:!1},t}function Eu(t,e,n){return t=jn(6,t,null,e),t.lanes=n,t}function Tu(t,e,n){return e=jn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function ry(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=su(0),this.expirationTimes=su(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=su(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Ch(t,e,n,i,r,s,o,a,l){return t=new ry(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=jn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},dh(s),t}function sy(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ps,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Uv(t){if(!t)return yr;t=t._reactInternals;e:{if(rs(t)!==t||t.tag!==1)throw Error(se(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(En(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(se(171))}if(t.tag===1){var n=t.type;if(En(n))return Ug(t,n,e)}return e}function Fv(t,e,n,i,r,s,o,a,l){return t=Ch(n,i,!0,t,r,s,o,a,l),t.context=Uv(null),n=t.current,i=vn(),r=pr(n),s=ki(i,r),s.callback=e??null,fr(n,s,r),t.current.lanes=r,ba(t,r,i),Tn(t,i),t}function zc(t,e,n,i){var r=e.current,s=vn(),o=pr(r);return n=Uv(n),e.context===null?e.context=n:e.pendingContext=n,e=ki(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=fr(r,e,o),t!==null&&(ui(t,r,o,s),Dl(t,r,o)),o}function mc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function a0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Rh(t,e){a0(t,e),(t=t.alternate)&&a0(t,e)}function oy(){return null}var Ov=typeof reportError=="function"?reportError:function(t){console.error(t)};function Ph(t){this._internalRoot=t}Hc.prototype.render=Ph.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(se(409));zc(t,e,null,null)};Hc.prototype.unmount=Ph.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Qr(function(){zc(null,t,null,null)}),e[Vi]=null}};function Hc(t){this._internalRoot=t}Hc.prototype.unstable_scheduleHydration=function(t){if(t){var e=pg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ir.length&&e!==0&&e<ir[n].priority;n++);ir.splice(n,0,t),n===0&&gg(t)}};function Lh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Vc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function l0(){}function ay(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=mc(o);s.call(u)}}var o=Fv(e,i,t,0,null,!1,!1,"",l0);return t._reactRootContainer=o,t[Vi]=o.current,ma(t.nodeType===8?t.parentNode:t),Qr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=mc(l);a.call(u)}}var l=Ch(t,0,!1,null,null,!1,!1,"",l0);return t._reactRootContainer=l,t[Vi]=l.current,ma(t.nodeType===8?t.parentNode:t),Qr(function(){zc(e,l,n,i)}),l}function Gc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=mc(o);a.call(l)}}zc(e,o,t,r)}else o=ay(n,e,t,r,i);return mc(o)}fg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Wo(e.pendingLanes);n!==0&&(Kf(e,n|1),Tn(e,Ut()),!(lt&6)&&(lo=Ut()+500,Er()))}break;case 13:Qr(function(){var i=Gi(t,1);if(i!==null){var r=vn();ui(i,t,1,r)}}),Rh(t,1)}};Zf=function(t){if(t.tag===13){var e=Gi(t,134217728);if(e!==null){var n=vn();ui(e,t,134217728,n)}Rh(t,134217728)}};hg=function(t){if(t.tag===13){var e=pr(t),n=Gi(t,e);if(n!==null){var i=vn();ui(n,t,e,i)}Rh(t,e)}};pg=function(){return vt};mg=function(t,e){var n=vt;try{return vt=t,e()}finally{vt=n}};wd=function(t,e,n){switch(e){case"input":if(gd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Dc(i);if(!r)throw Error(se(90));Xm(i),gd(i,r)}}}break;case"textarea":Ym(t,n);break;case"select":e=n.value,e!=null&&js(t,!!n.multiple,e,!1)}};tg=Eh;ng=Qr;var ly={usingClientEntryPoint:!1,Events:[Ra,Us,Dc,Jm,eg,Eh]},Lo={findFiberByHostInstance:Hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},cy={bundleType:Lo.bundleType,version:Lo.version,rendererPackageName:Lo.rendererPackageName,rendererConfig:Lo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Xi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=sg(t),t===null?null:t.stateNode},findFiberByHostInstance:Lo.findFiberByHostInstance||oy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qa.isDisabled&&Qa.supportsFiber)try{Rc=Qa.inject(cy),Si=Qa}catch{}}On.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ly;On.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Lh(e))throw Error(se(200));return sy(t,e,null,n)};On.createRoot=function(t,e){if(!Lh(t))throw Error(se(299));var n=!1,i="",r=Ov;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Ch(t,1,!1,null,null,n,!1,i,r),t[Vi]=e.current,ma(t.nodeType===8?t.parentNode:t),new Ph(e)};On.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(se(188)):(t=Object.keys(t).join(","),Error(se(268,t)));return t=sg(e),t=t===null?null:t.stateNode,t};On.flushSync=function(t){return Qr(t)};On.hydrate=function(t,e,n){if(!Vc(e))throw Error(se(200));return Gc(null,t,e,!0,n)};On.hydrateRoot=function(t,e,n){if(!Lh(t))throw Error(se(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Ov;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Fv(e,null,t,1,n??null,r,!1,s,o),t[Vi]=e.current,ma(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Hc(e)};On.render=function(t,e,n){if(!Vc(e))throw Error(se(200));return Gc(null,t,e,!1,n)};On.unmountComponentAtNode=function(t){if(!Vc(t))throw Error(se(40));return t._reactRootContainer?(Qr(function(){Gc(null,null,t,!1,function(){t._reactRootContainer=null,t[Vi]=null})}),!0):!1};On.unstable_batchedUpdates=Eh;On.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Vc(n))throw Error(se(200));if(t==null||t._reactInternals===void 0)throw Error(se(38));return Gc(t,e,n,!1,i)};On.version="18.3.1-next-f1338f8080-20240426";function kv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kv)}catch(t){console.error(t)}}kv(),km.exports=On;var uy=km.exports,c0=uy;cd.createRoot=c0.createRoot,cd.hydrateRoot=c0.hydrateRoot;const dy={},u0=t=>{let e;const n=new Set,i=(c,f)=>{const d=typeof c=="function"?c(e):c;if(!Object.is(d,e)){const p=e;e=f??(typeof d!="object"||d===null)?d:Object.assign({},e,d),n.forEach(g=>g(e,p))}},r=()=>e,l={setState:i,getState:r,getInitialState:()=>u,subscribe:c=>(n.add(c),()=>n.delete(c)),destroy:()=>{(dy?"production":void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},u=e=t(i,r,l);return l},fy=t=>t?u0(t):u0;var Bv={exports:{}},zv={},Hv={exports:{}},Vv={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var co=Oi;function hy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var py=typeof Object.is=="function"?Object.is:hy,my=co.useState,gy=co.useEffect,vy=co.useLayoutEffect,_y=co.useDebugValue;function xy(t,e){var n=e(),i=my({inst:{value:n,getSnapshot:e}}),r=i[0].inst,s=i[1];return vy(function(){r.value=n,r.getSnapshot=e,Au(r)&&s({inst:r})},[t,n,e]),gy(function(){return Au(r)&&s({inst:r}),t(function(){Au(r)&&s({inst:r})})},[t]),_y(n),n}function Au(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!py(t,n)}catch{return!0}}function yy(t,e){return e()}var Sy=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?yy:xy;Vv.useSyncExternalStore=co.useSyncExternalStore!==void 0?co.useSyncExternalStore:Sy;Hv.exports=Vv;var My=Hv.exports;/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wc=Oi,wy=My;function Ey(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ty=typeof Object.is=="function"?Object.is:Ey,Ay=wy.useSyncExternalStore,by=Wc.useRef,Cy=Wc.useEffect,Ry=Wc.useMemo,Py=Wc.useDebugValue;zv.useSyncExternalStoreWithSelector=function(t,e,n,i,r){var s=by(null);if(s.current===null){var o={hasValue:!1,value:null};s.current=o}else o=s.current;s=Ry(function(){function l(p){if(!u){if(u=!0,c=p,p=i(p),r!==void 0&&o.hasValue){var g=o.value;if(r(g,p))return f=g}return f=p}if(g=f,Ty(c,p))return g;var _=i(p);return r!==void 0&&r(g,_)?(c=p,g):(c=p,f=_)}var u=!1,c,f,d=n===void 0?null:n;return[function(){return l(e())},d===null?void 0:function(){return l(d())}]},[e,n,i,r]);var a=Ay(t,s[0],s[1]);return Cy(function(){o.hasValue=!0,o.value=a},[a]),Py(a),a};Bv.exports=zv;var Ly=Bv.exports;const Iy=Tm(Ly),Gv={},{useDebugValue:Dy}=Fm,{useSyncExternalStoreWithSelector:Ny}=Iy;let d0=!1;const Uy=t=>t;function Fy(t,e=Uy,n){(Gv?"production":void 0)!=="production"&&n&&!d0&&(console.warn("[DEPRECATED] Use `createWithEqualityFn` instead of `create` or use `useStoreWithEqualityFn` instead of `useStore`. They can be imported from 'zustand/traditional'. https://github.com/pmndrs/zustand/discussions/1937"),d0=!0);const i=Ny(t.subscribe,t.getState,t.getServerState||t.getInitialState,e,n);return Dy(i),i}const f0=t=>{(Gv?"production":void 0)!=="production"&&typeof t!="function"&&console.warn("[DEPRECATED] Passing a vanilla store will be unsupported in a future version. Instead use `import { useStore } from 'zustand'`.");const e=typeof t=="function"?fy(t):t,n=(i,r)=>Fy(e,i,r);return Object.assign(n,e),n},Oy=t=>t?f0(t):f0;class ky{constructor(){this.ctx=null,this.master=null,this.engineNodes=null,this.noiseBuf=null}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=de.getState().settings.volume,this.master.connect(this.ctx.destination);const n=this.ctx.sampleRate*1.2;this.noiseBuf=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)i[r]=Math.random()*2-1}setVolume(e){this.master&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}tone(e,n=.12,i="sine",r=.2,s=0){if(!this.ctx)return;const o=this.ctx.currentTime+s,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=i,a.frequency.value=e,l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(r,o+.01),l.gain.exponentialRampToValueAtTime(.001,o+n),a.connect(l),l.connect(this.master),a.start(o),a.stop(o+n+.05)}noise(e=.2,n=.3,i=800,r=1,s=0){if(!this.ctx)return;const o=this.ctx.currentTime+s,a=this.ctx.createBufferSource();a.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=i,l.Q.value=r;const u=this.ctx.createGain();u.gain.setValueAtTime(n,o),u.gain.exponentialRampToValueAtTime(.001,o+e),a.connect(l),l.connect(u),u.connect(this.master),a.start(o),a.stop(o+e+.05)}click(){this.tone(700,.06,"triangle",.12)}beep(e){this.tone(e?1040:620,e?.3:.12,"square",.14)}coin(){this.tone(1240,.08,"sine",.18),this.tone(1860,.14,"sine",.16,.06)}good(){[660,880,1320].forEach((e,n)=>this.tone(e,.12,"triangle",.16,n*.07))}bad(){this.tone(220,.16,"sawtooth",.16),this.tone(150,.22,"sawtooth",.16,.09)}bell(){this.tone(880,.5,"sine",.16),this.tone(1318,.6,"sine",.1,.02)}thud(e){this.noise(e?.3:.16,e?.5:.28,180,.7),this.tone(70,.25,"sine",e?.5:.3)}squeal(){this.noise(.35,.14,2600,6)}door(){this.noise(.5,.16,1400,.8)}horn(){this.tone(330,.35,"sawtooth",.1),this.tone(415,.35,"sawtooth",.1)}fanfare(){[523,659,784,1046,784,1046].forEach((e,n)=>this.tone(e,.18,"triangle",.18,n*.11))}crash(){this.noise(.7,.6,240,.5),this.tone(55,.7,"sine",.5),this.noise(.5,.3,3e3,2,.1)}startEngine(){if(!this.ctx||this.engineNodes)return;const e=this.ctx.createOscillator(),n=this.ctx.createOscillator();e.type="sawtooth",n.type="square";const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=420;const r=this.ctx.createGain();r.gain.value=0,e.connect(i),n.connect(i),i.connect(r),r.connect(this.master);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=900,o.Q.value=.6;const a=this.ctx.createGain();a.gain.value=0,s.connect(o),o.connect(a),a.connect(this.master),e.start(),n.start(),s.start(),this.engineNodes={o1:e,o2:n,g:r,ng:a,f:i}}updateEngine(e,n,i){if(!this.engineNodes)return;const{o1:r,o2:s,g:o,ng:a,f:l}=this.engineNodes,u=52+e*4.2+n*22,c=this.ctx.currentTime;r.frequency.setTargetAtTime(u,c,.08),s.frequency.setTargetAtTime(u*.5,c,.08),l.frequency.setTargetAtTime(320+e*26+n*260,c,.1),o.gain.setTargetAtTime(.045+n*.05+e*.0016,c,.1),a.gain.setTargetAtTime(Math.min(.06,e*.0035),c,.15)}stopEngine(){if(!this.engineNodes)return;const{o1:e,o2:n,g:i,ng:r}=this.engineNodes,s=this.ctx.currentTime;i.gain.setTargetAtTime(0,s,.1),r.gain.setTargetAtTime(0,s,.1),setTimeout(()=>{try{e.stop(),n.stop()}catch{}},400),this.engineNodes=null}}const tt=new ky,Wv="pazik_omsk_v4",By=()=>{try{return JSON.parse(localStorage.getItem(Wv))||{}}catch{return{}}},bu=By(),Xo=35,Jr=[{id:1,route:69,name:"Левый берег — Соборная",desc:"Дневной Омск. Шесть достопримечательностей, пять остановок, встречка лихая.",length:1560,topSpeed:24,traffic:.8,night:!1,sky:{top:3108789,horizon:12575730,sun:16774358,sunDir:[.35,.62,-.4],fog:13624558,fogD:.0075},ground:7311194,road:3948614,stripe:15921902,stops:[{z:-250,name:"Ул. Ленина"},{z:-600,name:"Театральная"},{z:-950,name:"Крепость"},{z:-1280,name:"Набережная"},{z:-1520,name:"Соборная (конечная)"}],signals:[-420,-820,-1180],rush:1,landmarks:[{z:-170,side:1,key:"lyuba",name:"Любочка",emoji:"☂️"},{z:-400,side:-1,key:"stepanych",name:"Слесарь Степаныч",emoji:"🔧"},{z:-680,side:-1,key:"theatre",name:"Драмтеатр",emoji:"🎭"},{z:-920,side:1,key:"river",name:"Речной вокзал",emoji:"⚓"},{z:-1130,side:-1,key:"fortress",name:"Омская крепость",emoji:"🏰"},{z:-1400,side:1,key:"cathedral",name:"Успенский собор",emoji:"⛪"}],stars:[350,650,950]},{id:2,route:307,name:"М-51 — Юбилейный мост",desc:"Закат, скорость выше, трафик гуще. Пролети под красными пилонами моста.",length:2060,topSpeed:33,traffic:1.35,night:!0,sky:{top:2825806,horizon:16747610,sun:16757611,sunDir:[-.5,.16,-.6],fog:7227986,fogD:.0105},ground:4999744,road:2829619,stripe:16771496,stops:[{z:-380,name:"Развилка"},{z:-860,name:"Цирк"},{z:-1350,name:"Стела"},{z:-1780,name:"Мост (конечная)"}],signals:[-520,-1050,-1620],rush:1.5,landmarks:[{z:-240,side:1,key:"sphere",name:"Шар «Держава»",emoji:"🟡"},{z:-760,side:-1,key:"circus",name:"Омский цирк",emoji:"🎪"},{z:-1180,side:1,key:"billboard",name:"«Омск — город-сад»",emoji:"🌳"},{z:-1560,side:0,key:"bridge",name:"Юбилейный мост",emoji:"🌉"},{z:-1900,side:-1,key:"obelisk",name:"Город трудовой доблести",emoji:"🎖️"}],stars:[400,750,1100]}],uo=[{id:0,name:"Стажёр",tag:"учебный рейс",desc:"Редкий медленный поток, подсказки торможения и маркеры ям, широкая зона посадки, мягкие повреждения. Касса ×0.8.",traffic:.45,oncoming:.25,carMin:6,carMax:10,oncMin:9,oncMax:13,dmg:.5,curbDmg:1,cooldown:1.6,qteMs:2600,hazardMs:1700,topMul:.85,grip:12,steerDeg:28,steerRate:4.2,hazardDensity:.6,cones:1,burst:0,boardIn:20,boardOut:-12,boardX:2.6,boardSpeed:2,hintDist:150,hints:2,missPenalty:15,scoreMul:.8,starMul:.75},{id:1,name:"Водила",tag:"обычный рейс",desc:"Живой поток со встречкой, стандартные повреждения и окна QTE, обычные подсказки остановок. Касса ×1.0.",traffic:1,oncoming:.45,carMin:8,carMax:13,oncMin:12,oncMax:18,dmg:1,curbDmg:3,cooldown:1.2,qteMs:1700,hazardMs:1100,topMul:1,grip:10,steerDeg:30,steerRate:4.6,hazardDensity:1,cones:2,burst:.15,boardIn:14,boardOut:-8,boardX:3.2,boardSpeed:1.4,hintDist:110,hints:1,missPenalty:30,scoreMul:1,starMul:1},{id:2,name:"Лихач",tag:"смена на износ",desc:"Плотный быстрый поток, парные спавны, больше ям и ремзон, злые повреждения, короткие окна QTE и узкая посадка. Зато касса ×1.6.",traffic:1.9,oncoming:.6,carMin:10,carMax:16,oncMin:16,oncMax:24,dmg:1.6,curbDmg:6,cooldown:.7,qteMs:1100,hazardMs:750,topMul:1.15,grip:7.5,steerDeg:34,steerRate:5.6,hazardDensity:1.6,cones:3,burst:.4,boardIn:10,boardOut:-5,boardX:4,boardSpeed:1,hintDist:70,hints:0,missPenalty:60,scoreMul:1.6,starMul:1.3}],Cu=t=>localStorage.setItem(Wv,JSON.stringify({best:t.best,unlocked:t.unlocked,settings:t.settings})),de=Oy((t,e)=>({screen:"menu",runId:0,levelId:1,paused:!1,countdown:0,touch:typeof window<"u"&&window.matchMedia("(pointer: coarse)").matches,settings:{quality:"high",shake:!0,volume:.8,diff:1,...bu.settings||{}},best:bu.best||{},unlocked:bu.unlocked||1,health:100,score:0,passengers:0,found:0,hud:{speed:0,dist:0,signal:null},stopsServed:0,stopsMissed:0,time:0,qte:null,stopPrompt:null,flash:null,toasts:[],result:null,setScreen:n=>t({screen:n}),setPaused:n=>t({paused:n}),togglePause:()=>{t({paused:!e().paused}),tt.click()},setSetting:(n,i)=>{const r={...e().settings,[n]:i};t({settings:r}),Cu(e()),n==="volume"&&tt.setVolume(i)},toggleMute:()=>{const n=e().settings,i=n.volume>0?0:n.lastVol||.8;t({settings:{...n,volume:i,lastVol:n.volume>0?n.volume:n.lastVol}}),Cu(e()),tt.setVolume(i)},startRun:n=>{tt.unlock(),tt.click(),t({screen:"game",levelId:n,runId:e().runId+1,paused:!1,countdown:3,health:100,score:0,passengers:0,found:0,stopsServed:0,stopsMissed:0,time:0,hud:{speed:0,dist:0,signal:null},qte:null,stopPrompt:null,flash:null,result:null,toasts:[]})},setHUD:n=>t({hud:n}),setCountdown:n=>t({countdown:n}),setStopPrompt:n=>t({stopPrompt:n}),addScore:n=>t(i=>({score:Math.max(0,i.score+n)})),addPassengers:n=>t(i=>({passengers:i.passengers+n})),damage:(n,i)=>{const r=Math.max(0,e().health-n);t({health:r,flash:{id:Date.now(),type:"red"}}),r<=0&&e().finish(!1,i)},landmarkFound:(n,i)=>{t(r=>({found:r.found+1,score:r.score+25,flash:{id:Date.now(),type:"blue"}})),e().toast("landmark",`${i} ${n} · +25 ₽`),tt.bell()},toast:(n,i)=>{const r=Date.now()+Math.random();t(s=>({toasts:[...s.toasts.slice(-3),{id:r,type:n,text:i}]})),setTimeout(()=>t(s=>({toasts:s.toasts.filter(o=>o.id!==r)})),2800)},setQTE:n=>t({qte:n}),qteFeedback:(n,i)=>t(r=>r.qte?{qte:{...r.qte,feedback:{index:n,ok:i,t:Date.now()}}}:{}),finish:(n,i)=>{if(e().screen!=="game")return;const r=e(),s=Jr.find(m=>m.id===r.levelId),o=uo[r.settings.diff],a=n?Math.round(r.health):0,l=n?150:0,u=Math.round((r.score+a+l)*o.scoreMul),c=s.stars.map(m=>Math.round(m*o.starMul)),f=n?u>=c[2]?3:u>=c[1]?2:1:0,d=r.best[r.levelId],p=n&&(!d||u>d.score),g={...r.best};n&&(g[r.levelId]={score:Math.max(u,(d==null?void 0:d.score)||0),stars:Math.max(f,(d==null?void 0:d.stars)||0)});const _=n&&r.levelId===1?Math.max(r.unlocked,2):r.unlocked;t({screen:"results",qte:null,stopPrompt:null,paused:!1,best:g,unlocked:_,result:{won:n,reason:i,total:u,stars:f,record:p,healthBonus:a,finishBonus:l,fares:r.score,passengers:r.passengers,found:r.found,landmarksTotal:s.landmarks.length,stopsServed:r.stopsServed,stopsTotal:s.stops.length,stopsMissed:r.stopsMissed,time:r.time,levelId:r.levelId,diffId:o.id,scoreMul:o.scoreMul,thresholds:c}}),Cu(e()),n?tt.fanfare():tt.crash()}}));function zy({inGame:t}){const e=de(s=>s.settings.volume),n=de(s=>s.toggleMute),i=de(s=>s.togglePause),r=de(s=>s.paused);return A.jsxs("div",{className:"topbar",children:[t&&A.jsx("button",{className:"icon-btn",title:"Пауза (P)",onClick:i,children:r?"▶":"⏸"}),A.jsx("button",{className:"icon-btn",title:"Звук",onClick:()=>{tt.unlock(),n()},children:e>0?"🔊":"🔇"})]})}function Hy(){const t=de(e=>e.toasts);return A.jsx("div",{className:"toasts",children:t.map(e=>A.jsx("div",{className:`toast toast-${e.type}`,children:e.text},e.id))})}function jv({n:t,size:e=28}){return A.jsx("div",{className:"stars",style:{fontSize:e},children:[1,2,3].map(n=>A.jsx("span",{className:n<=t?"star on":"star",style:{animationDelay:`${n*.18}s`},children:"★"},n))})}function Vy({onClose:t}){return A.jsx("div",{className:"modal-scrim",onClick:t,children:A.jsxs("div",{className:"modal ticket",onClick:e=>e.stopPropagation(),children:[A.jsx("h3",{children:"Как водить ПАЗик"}),A.jsxs("div",{className:"howto-grid",children:[A.jsxs("div",{children:[A.jsx("kbd",{children:"W"}),A.jsx("span",{children:"газ"})]}),A.jsxs("div",{children:[A.jsx("kbd",{children:"S"})," / ",A.jsx("kbd",{children:"␣"}),A.jsx("span",{children:"тормоз"})]}),A.jsxs("div",{children:[A.jsx("kbd",{children:"A"}),A.jsx("kbd",{children:"D"}),A.jsx("span",{children:"руль"})]}),A.jsxs("div",{children:[A.jsx("kbd",{children:"P"}),A.jsx("span",{children:"пауза"})]})]}),A.jsxs("p",{children:["🚏 ",A.jsx("b",{children:"Остановки:"})," прижмись вправо и затормози у павильона — двери откроются, и начнётся QTE «передай за проезд». Жми показанные стрелки, пока кольцо не сомкнулось. Каждая верная клавиша — +15 ₽ и пассажир."]}),A.jsxs("p",{children:["🕳️ ",A.jsx("b",{children:"Ямы:"})," время замедлится, и появится одна клавиша — успей нажать, иначе тряхнёт и отнимет состояние."]}),A.jsxs("p",{children:["📍 ",A.jsx("b",{children:"Достопримечательности:"})," проезжай мимо Любочки, Степаныча, собора и моста — каждая даёт +25 ₽ и идёт в зачёт маршрута."]}),"        ",A.jsx("p",{children:"⚠️ Встречка, конусы и бордюры бьют по состоянию. Довези маршрут до конечной — получишь звёзды и откроешь трассу М-51."}),A.jsx("button",{className:"btn primary",onClick:t,children:"Понял, поехали"})]})})}function Gy(){return A.jsxs("svg",{className:"skyline",viewBox:"0 0 1200 260",preserveAspectRatio:"xMidYMax slice","aria-hidden":!0,children:[A.jsxs("g",{className:"sky-far",fill:"#232d3f",children:[A.jsx("rect",{x:"0",y:"150",width:"90",height:"110"}),A.jsx("rect",{x:"100",y:"120",width:"60",height:"140"}),A.jsx("rect",{x:"180",y:"170",width:"110",height:"90"}),A.jsx("rect",{x:"700",y:"140",width:"70",height:"120"}),A.jsx("rect",{x:"790",y:"165",width:"120",height:"95"}),A.jsx("rect",{x:"1050",y:"130",width:"80",height:"130"})]}),A.jsxs("g",{className:"sky-mid",fill:"#2e3a52",children:[A.jsx("rect",{x:"330",y:"140",width:"120",height:"120"}),A.jsx("rect",{x:"370",y:"100",width:"40",height:"50"}),A.jsx("path",{d:"M390 60c-16 18-16 34 0 44 16-10 16-26 0-44z"}),A.jsx("rect",{x:"388",y:"40",width:"4",height:"22"}),A.jsx("rect",{x:"380",y:"48",width:"20",height:"4"}),A.jsx("path",{d:"M340 110c-10 12-10 22 0 28 10-6 10-16 0-28z"}),A.jsx("path",{d:"M440 110c-10 12-10 22 0 28 10-6 10-16 0-28z"}),A.jsx("rect",{x:"540",y:"196",width:"240",height:"10"}),A.jsx("path",{d:"M580 200l14-90 14 90z",fill:"#a33"}),A.jsx("path",{d:"M720 200l14-90 14 90z",fill:"#a33"}),A.jsx("path",{d:"M594 112L560 196M594 112L628 196M734 112L700 196M734 112L768 196",stroke:"#a33",strokeWidth:"2"}),A.jsx("rect",{x:"930",y:"180",width:"100",height:"80"}),A.jsx("path",{d:"M930 180a50 34 0 0 1 100 0z"}),A.jsx("rect",{x:"120",y:"180",width:"130",height:"80"}),A.jsx("g",{fill:"#ffb703",opacity:".8",children:Array.from({length:6}).map((t,e)=>A.jsx("rect",{x:132+e*20,y:"192",width:"8",height:"50"},e))})]}),A.jsx("rect",{x:"0",y:"252",width:"1200",height:"8",fill:"#151a22"})]})}function Wy(){return A.jsxs("svg",{className:"paz-svg",viewBox:"0 0 420 170","aria-hidden":!0,children:[A.jsx("defs",{children:A.jsxs("linearGradient",{id:"beam",x1:"0",x2:"1",children:[A.jsx("stop",{offset:"0",stopColor:"#ffe9a0",stopOpacity:".7"}),A.jsx("stop",{offset:"1",stopColor:"#ffe9a0",stopOpacity:"0"})]})}),A.jsx("polygon",{points:"392,96 420,80 420,120 392,110",fill:"url(#beam)"}),A.jsxs("g",{className:"paz-body",children:[A.jsx("rect",{x:"30",y:"40",width:"360",height:"78",rx:"12",fill:"#f4f1e8"}),A.jsx("rect",{x:"30",y:"82",width:"360",height:"36",rx:"10",fill:"#f5a300"}),A.jsx("rect",{x:"30",y:"112",width:"360",height:"10",fill:"#23262b"}),A.jsx("rect",{x:"44",y:"52",width:"316",height:"26",rx:"6",fill:"#1c2b3a"}),[86,132,178,224,270,316].map(t=>A.jsx("rect",{x:t,y:"50",width:"6",height:"30",fill:"#f4f1e8"},t)),A.jsx("rect",{x:"352",y:"50",width:"34",height:"52",rx:"5",fill:"#1c2b3a"}),A.jsx("rect",{x:"330",y:"30",width:"52",height:"16",rx:"4",fill:"#1a1a1a"}),A.jsx("text",{x:"356",y:"43",textAnchor:"middle",fontFamily:"Russo One",fontSize:"13",fill:"#ffb703",children:"69"}),A.jsx("circle",{cx:"386",cy:"100",r:"6",fill:"#fff6cc"}),A.jsx("rect",{x:"30",y:"96",width:"8",height:"12",fill:"#ff2222"})]}),A.jsxs("g",{className:"wheel",style:{transformOrigin:"100px 126px"},children:[A.jsx("circle",{cx:"100",cy:"126",r:"22",fill:"#141414"}),A.jsx("circle",{cx:"100",cy:"126",r:"9",fill:"#9aa0a8"}),A.jsx("rect",{x:"98",y:"106",width:"4",height:"40",fill:"#5a6068"})]}),A.jsxs("g",{className:"wheel",style:{transformOrigin:"310px 126px"},children:[A.jsx("circle",{cx:"310",cy:"126",r:"22",fill:"#141414"}),A.jsx("circle",{cx:"310",cy:"126",r:"9",fill:"#9aa0a8"}),A.jsx("rect",{x:"308",y:"106",width:"4",height:"40",fill:"#5a6068"})]}),A.jsxs("g",{className:"puffs",fill:"#8b97a8",children:[A.jsx("circle",{className:"puff p1",cx:"22",cy:"120",r:"6"}),A.jsx("circle",{className:"puff p2",cx:"14",cy:"114",r:"8"}),A.jsx("circle",{className:"puff p3",cx:"6",cy:"106",r:"10"})]})]})}function jy(){de(s=>s.startRun);const t=de(s=>s.setScreen),e=de(s=>s.best),[n,i]=Oi.useState(!1),r=Object.values(e).reduce((s,o)=>s+(o.score||0),0);return A.jsxs("div",{className:"screen menu",children:[A.jsx("div",{className:"menu-sky"}),A.jsx("div",{className:"cloud c1"}),A.jsx("div",{className:"cloud c2"}),A.jsx("div",{className:"cloud c3"}),A.jsx(Gy,{}),A.jsx("div",{className:"menu-road",children:A.jsx("div",{className:"menu-dashes"})}),A.jsxs("div",{className:"menu-content",children:[A.jsx("div",{className:"route-badge",children:"МАРШРУТ №69 · ОМСК"}),A.jsxs("h1",{className:"title",children:["ПАЗик ",A.jsx("span",{children:"3205"})]}),A.jsx("p",{className:"subtitle",children:"Омский маршрутный симулятор · передай за проезд"}),A.jsx(Wy,{}),A.jsxs("div",{className:"menu-buttons",children:[A.jsx("button",{className:"btn primary big",onClick:()=>{tt.unlock(),tt.click(),t("levels")},children:"🚌 В рейс"}),A.jsx("button",{className:"btn ghost",onClick:()=>{tt.unlock(),tt.click(),i(!0)},children:"Как играть"})]}),r>0&&A.jsxs("div",{className:"menu-best ticket-mini",children:["Касса за всё время: ",A.jsxs("b",{children:[r," ₽"]})]}),A.jsxs("div",{className:"menu-hint",children:[A.jsx("kbd",{children:"W"}),A.jsx("kbd",{children:"A"}),A.jsx("kbd",{children:"S"}),A.jsx("kbd",{children:"D"})," — управление · ",A.jsx("kbd",{children:"←↑→↓"})," — QTE"]})]}),n&&A.jsx(Vy,{onClose:()=>i(!1)})]})}function Xy(){const t=de(a=>a.unlocked),e=de(a=>a.best),n=de(a=>a.settings),i=de(a=>a.setSetting),r=de(a=>a.startRun),s=de(a=>a.setScreen),o=uo[n.diff];return A.jsxs("div",{className:"screen levels",children:[A.jsx("h2",{className:"section-title",children:"Выбери маршрут"}),A.jsx("div",{className:"diff-row",children:uo.map(a=>A.jsxs("button",{className:`chip ${n.diff===a.id?"on":""}`,onClick:()=>{tt.click(),i("diff",a.id)},children:[["🎓","🚐","🔥"][a.id]," ",a.name]},a.id))}),A.jsxs("div",{className:"diff-info",children:[A.jsxs("div",{className:"di-title",children:[o.name," · ",o.tag," · касса ×",o.scoreMul]}),A.jsx("p",{children:o.desc}),A.jsxs("div",{className:"di-chips",children:[A.jsxs("span",{children:["🚗 поток ×",o.traffic]}),A.jsxs("span",{children:["💥 урон ×",o.dmg]}),A.jsxs("span",{children:["⏱ QTE ",(o.qteMs/1e3).toFixed(1)," с"]}),A.jsxs("span",{children:["🕳 ямы ×",o.hazardDensity]}),A.jsxs("span",{children:["🏎 скорость ×",o.topMul]}),A.jsxs("span",{children:["💡 подсказки: ",o.hints===2?"полные":o.hints===1?"остановки":"нет"]})]})]}),A.jsx("div",{className:"level-cards",children:Jr.map(a=>{const l=a.id>t,u=e[a.id];return A.jsxs("div",{className:`level-card ticket ${l?"locked":""}`,children:[A.jsxs("div",{className:"lc-top",children:[A.jsxs("div",{className:"lc-route",children:["№",a.route]}),A.jsx("div",{className:"lc-name",children:a.name})]}),A.jsx("div",{className:"perf"}),A.jsx("p",{className:"lc-desc",children:a.desc}),A.jsxs("div",{className:"lc-meta",children:[A.jsxs("span",{children:["🛣️ ",a.length," м"]}),A.jsxs("span",{children:["🚏 ",a.stops.length]}),A.jsxs("span",{children:["📍 ",a.landmarks.length]})]}),A.jsx("div",{className:"lc-landmarks",children:a.landmarks.map(c=>c.emoji).join(" ")}),u&&A.jsxs("div",{className:"lc-best",children:[A.jsx(jv,{n:u.stars,size:18})," ",A.jsxs("span",{children:[u.score," ₽"]})]}),A.jsx("div",{className:"barcode"}),l?A.jsx("div",{className:"lock",children:"🔒 Пройди маршрут №69"}):A.jsx("button",{className:"btn primary",onClick:()=>r(a.id),children:"В рейс →"})]},a.id)})}),A.jsx("button",{className:"btn ghost",onClick:()=>{tt.click(),s("menu")},children:"← В гараж"})]})}function qy(){const t=de(c=>c.result),e=de(c=>c.unlocked),n=de(c=>c.startRun),i=de(c=>c.setScreen);if(!t)return null;const r=t,s=Jr.find(c=>c.id===r.levelId),o=uo[r.diffId],a=Math.floor(r.time/60),l=String(Math.floor(r.time%60)).padStart(2,"0"),u=Jr.find(c=>c.id===r.levelId+1);return A.jsx("div",{className:"screen results",children:A.jsxs("div",{className:"receipt ticket",children:[A.jsxs("div",{className:"rc-head",children:[A.jsxs("div",{className:"rc-route",children:["МАРШРУТ №",s.route," · ",s.name]}),A.jsx("h2",{className:r.won?"win":"lose",children:r.won?"🏁 Рейс завершён!":"💥 ПАЗик разбит"}),A.jsx("p",{className:"rc-sub",children:r.won?"Пассажиры довольны, касса сходится.":"Степаныч бы помог… но не сегодня."}),r.won&&A.jsx(jv,{n:r.stars,size:40}),r.record&&A.jsx("div",{className:"record",children:"🎉 НОВЫЙ РЕКОРД"})]}),A.jsx("div",{className:"perf"}),A.jsxs("div",{className:"rc-rows",children:[A.jsxs("div",{children:[A.jsx("span",{children:"Сложность"}),A.jsxs("b",{children:[["🎓","🚐","🔥"][r.diffId]," ",o.name," · ×",r.scoreMul]})]}),A.jsxs("div",{children:[A.jsx("span",{children:"Касса за рейс"}),A.jsxs("b",{children:[r.fares," ₽"]})]}),A.jsxs("div",{children:[A.jsx("span",{children:"Пассажиры"}),A.jsxs("b",{children:["👥 ",r.passengers]})]}),A.jsxs("div",{children:[A.jsx("span",{children:"Остановки обслужены"}),A.jsxs("b",{children:[r.stopsServed,"/",r.stopsTotal]})]}),r.stopsMissed>0&&A.jsxs("div",{children:[A.jsx("span",{children:"Пропущено остановок"}),A.jsxs("b",{className:"bad",children:["😠 ",r.stopsMissed]})]}),A.jsxs("div",{children:[A.jsx("span",{children:"Достопримечательности"}),A.jsxs("b",{children:["📍 ",r.found,"/",r.landmarksTotal]})]}),A.jsxs("div",{children:[A.jsx("span",{children:"Время в пути"}),A.jsxs("b",{children:[a,":",l]})]}),r.won&&A.jsxs("div",{children:[A.jsx("span",{children:"Бонус за состояние"}),A.jsxs("b",{children:["+",r.healthBonus," ₽"]})]}),r.won&&A.jsxs("div",{children:[A.jsx("span",{children:"Бонус за финиш"}),A.jsxs("b",{children:["+",r.finishBonus," ₽"]})]})]}),A.jsx("div",{className:"perf"}),A.jsxs("div",{className:"rc-total",children:[A.jsx("span",{children:"ИТОГО В КАССУ"}),A.jsxs("b",{children:[r.total," ₽"]})]}),A.jsxs("div",{className:"rc-thresholds",children:["★ ",r.thresholds[0]," ₽ · ★★ ",r.thresholds[1]," ₽ · ★★★ ",r.thresholds[2]," ₽"]}),A.jsx("div",{className:"barcode"}),A.jsxs("div",{className:"rc-buttons",children:[A.jsx("button",{className:"btn primary",onClick:()=>n(r.levelId),children:"↻ Ещё рейс"}),r.won&&u&&u.id<=e&&A.jsxs("button",{className:"btn blue",onClick:()=>n(u.id),children:["Маршрут №",u.route," →"]}),A.jsx("button",{className:"btn ghost",onClick:()=>{tt.click(),i("levels")},children:"К маршрутам"})]})]})})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ih="168",Yy=0,h0=1,$y=2,Xv=1,qv=2,Ri=3,Sr=0,dn=1,yi=2,gr=0,Zs=1,Bi=2,p0=3,m0=4,Ky=5,Br=100,Zy=101,Qy=102,Jy=103,eS=104,tS=200,nS=201,iS=202,rS=203,nf=204,rf=205,sS=206,oS=207,aS=208,lS=209,cS=210,uS=211,dS=212,fS=213,hS=214,pS=0,mS=1,gS=2,gc=3,vS=4,_S=5,xS=6,yS=7,Yv=0,SS=1,MS=2,vr=0,wS=1,ES=2,TS=3,$v=4,AS=5,bS=6,CS=7,Kv=300,fo=301,ho=302,sf=303,of=304,jc=306,vc=1e3,Wr=1001,af=1002,Xn=1003,RS=1004,Ja=1005,si=1006,Ru=1007,jr=1008,ji=1009,Zv=1010,Qv=1011,Ea=1012,Dh=1013,es=1014,Ni=1015,La=1016,Nh=1017,Uh=1018,po=1020,Jv=35902,e_=1021,t_=1022,li=1023,n_=1024,i_=1025,Qs=1026,mo=1027,r_=1028,Fh=1029,s_=1030,Oh=1031,kh=1033,zl=33776,Hl=33777,Vl=33778,Gl=33779,lf=35840,cf=35841,uf=35842,df=35843,ff=36196,hf=37492,pf=37496,mf=37808,gf=37809,vf=37810,_f=37811,xf=37812,yf=37813,Sf=37814,Mf=37815,wf=37816,Ef=37817,Tf=37818,Af=37819,bf=37820,Cf=37821,Wl=36492,Rf=36494,Pf=36495,o_=36283,Lf=36284,If=36285,Df=36286,PS=3200,LS=3201,a_=0,IS=1,sr="",Ln="srgb",Tr="srgb-linear",Bh="display-p3",Xc="display-p3-linear",_c="linear",St="srgb",xc="rec709",yc="p3",as=7680,g0=519,DS=512,NS=513,US=514,l_=515,FS=516,OS=517,kS=518,BS=519,Nf=35044,v0="300 es",Ui=2e3,Sc=2001;class So{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _0=1234567;const ia=Math.PI/180,Ta=180/Math.PI;function zi(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[t&255]+ln[t>>8&255]+ln[t>>16&255]+ln[t>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[n&63|128]+ln[n>>8&255]+"-"+ln[n>>16&255]+ln[n>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function gn(t,e,n){return Math.max(e,Math.min(n,t))}function zh(t,e){return(t%e+e)%e}function zS(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function HS(t,e,n){return t!==e?(n-t)/(e-t):0}function ra(t,e,n){return(1-n)*t+n*e}function VS(t,e,n,i){return ra(t,e,1-Math.exp(-n*i))}function GS(t,e=1){return e-Math.abs(zh(t,e*2)-e)}function WS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function jS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function XS(t,e){return t+Math.floor(Math.random()*(e-t+1))}function qS(t,e){return t+Math.random()*(e-t)}function YS(t){return t*(.5-Math.random())}function $S(t){t!==void 0&&(_0=t);let e=_0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function KS(t){return t*ia}function ZS(t){return t*Ta}function QS(t){return(t&t-1)===0&&t!==0}function JS(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function eM(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function tM(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),u=s((e+i)/2),c=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":t.set(a*c,l*f,l*d,a*u);break;case"YZY":t.set(l*d,a*c,l*f,a*u);break;case"ZXZ":t.set(l*f,l*d,a*c,a*u);break;case"XZX":t.set(a*c,l*g,l*p,a*u);break;case"YXY":t.set(l*p,a*c,l*g,a*u);break;case"ZYZ":t.set(l*g,l*p,a*c,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function oi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function mt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const nM={DEG2RAD:ia,RAD2DEG:Ta,generateUUID:zi,clamp:gn,euclideanModulo:zh,mapLinear:zS,inverseLerp:HS,lerp:ra,damp:VS,pingpong:GS,smoothstep:WS,smootherstep:jS,randInt:XS,randFloat:qS,randFloatSpread:YS,seededRandom:$S,degToRad:KS,radToDeg:ZS,isPowerOfTwo:QS,ceilPowerOfTwo:JS,floorPowerOfTwo:eM,setQuaternionFromProperEuler:tM,normalize:mt,denormalize:oi};class je{constructor(e=0,n=0){je.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(gn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,n,i,r,s,o,a,l,u){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],d=i[2],p=i[5],g=i[8],_=r[0],m=r[3],h=r[6],v=r[1],x=r[4],M=r[7],D=r[2],C=r[5],b=r[8];return s[0]=o*_+a*v+l*D,s[3]=o*m+a*x+l*C,s[6]=o*h+a*M+l*b,s[1]=u*_+c*v+f*D,s[4]=u*m+c*x+f*C,s[7]=u*h+c*M+f*b,s[2]=d*_+p*v+g*D,s[5]=d*m+p*x+g*C,s[8]=d*h+p*M+g*b,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return n*o*c-n*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*o-a*u,d=a*l-c*s,p=u*s-o*l,g=n*f+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*u-c*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(c*n-r*l)*_,e[5]=(r*s-a*n)*_,e[6]=p*_,e[7]=(i*l-u*n)*_,e[8]=(o*n-i*s)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Pu.makeScale(e,n)),this}rotate(e){return this.premultiply(Pu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Pu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pu=new Ze;function c_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Mc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function iM(){const t=Mc("canvas");return t.style.display="block",t}const x0={};function Js(t){t in x0||(x0[t]=!0,console.warn(t))}function rM(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const y0=new Ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),S0=new Ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Io={[Tr]:{transfer:_c,primaries:xc,luminanceCoefficients:[.2126,.7152,.0722],toReference:t=>t,fromReference:t=>t},[Ln]:{transfer:St,primaries:xc,luminanceCoefficients:[.2126,.7152,.0722],toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[Xc]:{transfer:_c,primaries:yc,luminanceCoefficients:[.2289,.6917,.0793],toReference:t=>t.applyMatrix3(S0),fromReference:t=>t.applyMatrix3(y0)},[Bh]:{transfer:St,primaries:yc,luminanceCoefficients:[.2289,.6917,.0793],toReference:t=>t.convertSRGBToLinear().applyMatrix3(S0),fromReference:t=>t.applyMatrix3(y0).convertLinearToSRGB()}},sM=new Set([Tr,Xc]),pt={enabled:!0,_workingColorSpace:Tr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!sM.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=Io[e].toReference,r=Io[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return Io[t].primaries},getTransfer:function(t){return t===sr?_c:Io[t].transfer},getLuminanceCoefficients:function(t,e=this._workingColorSpace){return t.fromArray(Io[e].luminanceCoefficients)}};function eo(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Lu(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let ls;class oM{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=Mc("canvas")),ls.width=e.width,ls.height=e.height;const i=ls.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ls}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Mc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=eo(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(eo(n[i]/255)*255):n[i]=eo(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let aM=0;class u_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Iu(r[o].image)):s.push(Iu(r[o]))}else s=Iu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Iu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?oM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lM=0;class _n extends So{constructor(e=_n.DEFAULT_IMAGE,n=_n.DEFAULT_MAPPING,i=Wr,r=Wr,s=si,o=jr,a=li,l=ji,u=_n.DEFAULT_ANISOTROPY,c=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lM++}),this.uuid=zi(),this.name="",this.source=new u_(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vc:e.x=e.x-Math.floor(e.x);break;case Wr:e.x=e.x<0?0:1;break;case af:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vc:e.y=e.y-Math.floor(e.y);break;case Wr:e.y=e.y<0?0:1;break;case af:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Kv;_n.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,n=0,i=0,r=1){Mt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],f=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],h=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(u+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,M=(p+1)/2,D=(h+1)/2,C=(c+d)/4,b=(f+_)/4,T=(g+m)/4;return x>M&&x>D?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=C/i,s=b/i):M>D?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=C/r,s=T/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=b/s,r=T/s),this.set(i,r,s,n),this}let v=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-_)/v,this.z=(d-c)/v,this.w=Math.acos((u+p+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cM extends So{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Mt(0,0,e,n),this.scissorTest=!1,this.viewport=new Mt(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new _n(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new u_(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends cM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class d_ extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uM extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[n+0]=l,e[n+1]=u,e[n+2]=c,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=p,e[n+2]=g,e[n+3]=_;return}if(f!==_||l!==d||u!==p||c!==g){let m=1-a;const h=l*d+u*p+c*g+f*_,v=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const D=Math.sqrt(x),C=Math.atan2(D,h*v);m=Math.sin(m*C)/D,a=Math.sin(a*C)/D}const M=a*v;if(l=l*m+d*M,u=u*m+p*M,c=c*m+g*M,f=f*m+_*M,m===1-a){const D=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=D,u*=D,c*=D,f*=D}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],f=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[n]=a*g+c*f+l*p-u*d,e[n+1]=l*g+c*d+u*f-a*p,e[n+2]=u*g+c*p+a*d-l*f,e[n+3]=c*g-a*f-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*c*f+u*p*g,this._y=u*p*f-d*c*g,this._z=u*c*g+d*p*f,this._w=u*c*f-d*p*g;break;case"YXZ":this._x=d*c*f+u*p*g,this._y=u*p*f-d*c*g,this._z=u*c*g-d*p*f,this._w=u*c*f+d*p*g;break;case"ZXY":this._x=d*c*f-u*p*g,this._y=u*p*f+d*c*g,this._z=u*c*g+d*p*f,this._w=u*c*f-d*p*g;break;case"ZYX":this._x=d*c*f-u*p*g,this._y=u*p*f+d*c*g,this._z=u*c*g-d*p*f,this._w=u*c*f+d*p*g;break;case"YZX":this._x=d*c*f+u*p*g,this._y=u*p*f+d*c*g,this._z=u*c*g-d*p*f,this._w=u*c*f-d*p*g;break;case"XZY":this._x=d*c*f-u*p*g,this._y=u*p*f-d*c*g,this._z=u*c*g+d*p*f,this._w=u*c*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],c=n[6],f=n[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}const u=Math.sqrt(l),c=Math.atan2(u,a),f=Math.sin((1-n)*c)/u,d=Math.sin(n*c)/u;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,n=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(M0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(M0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*u+o*f-a*c,this.y=i+l*c+a*u-s*f,this.z=r+l*f+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Du.copy(this).projectOnVector(e),this.sub(Du)}reflect(e){return this.sub(Du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(gn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Du=new F,M0=new Mo;class Ia{constructor(e=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Qn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Qn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Qn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(s,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),el.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),el.copy(i.boundingBox)),el.applyMatrix4(e.matrixWorld),this.union(el)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),tl.subVectors(this.max,Do),cs.subVectors(e.a,Do),us.subVectors(e.b,Do),ds.subVectors(e.c,Do),$i.subVectors(us,cs),Ki.subVectors(ds,us),Cr.subVectors(cs,ds);let n=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-Cr.z,Cr.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,Cr.z,0,-Cr.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-Cr.y,Cr.x,0];return!Nu(n,cs,us,ds,tl)||(n=[1,0,0,0,1,0,0,0,1],!Nu(n,cs,us,ds,tl))?!1:(nl.crossVectors($i,Ki),n=[nl.x,nl.y,nl.z],Nu(n,cs,us,ds,tl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ei=[new F,new F,new F,new F,new F,new F,new F,new F],Qn=new F,el=new Ia,cs=new F,us=new F,ds=new F,$i=new F,Ki=new F,Cr=new F,Do=new F,tl=new F,nl=new F,Rr=new F;function Nu(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Rr.fromArray(t,s);const a=r.x*Math.abs(Rr.x)+r.y*Math.abs(Rr.y)+r.z*Math.abs(Rr.z),l=e.dot(Rr),u=n.dot(Rr),c=i.dot(Rr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const dM=new Ia,No=new F,Uu=new F;class Da{constructor(e=new F,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):dM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);const n=No.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(No,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Uu)),this.expandByPoint(No.copy(e.center).sub(Uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ti=new F,Fu=new F,il=new F,Zi=new F,Ou=new F,rl=new F,ku=new F;class Hh{constructor(e=new F,n=new F(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ti.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,n),Ti.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Fu.copy(e).add(n).multiplyScalar(.5),il.copy(n).sub(e).normalize(),Zi.copy(this.origin).sub(Fu);const s=e.distanceTo(n)*.5,o=-this.direction.dot(il),a=Zi.dot(this.direction),l=-Zi.dot(il),u=Zi.lengthSq(),c=Math.abs(1-o*o);let f,d,p,g;if(c>0)if(f=o*l-a,d=o*a-l,g=s*c,f>=0)if(d>=-g)if(d<=g){const _=1/c;f*=_,d*=_,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+u}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+u;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+u;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+u):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+u);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Fu).addScaledVector(il,d),p}intersectSphere(e,n){Ti.subVectors(e.center,this.origin);const i=Ti.dot(this.direction),r=Ti.dot(Ti)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,n,i,r,s){Ou.subVectors(n,e),rl.subVectors(i,e),ku.crossVectors(Ou,rl);let o=this.direction.dot(ku),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);const l=a*this.direction.dot(rl.crossVectors(Zi,rl));if(l<0)return null;const u=a*this.direction.dot(Ou.cross(Zi));if(u<0||l+u>o)return null;const c=-a*Zi.dot(ku);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(e,n,i,r,s,o,a,l,u,c,f,d,p,g,_,m){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,c,f,d,p,g,_,m)}set(e,n,i,r,s,o,a,l,u,c,f,d,p,g,_,m){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=u,h[6]=c,h[10]=f,h[14]=d,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/fs.setFromMatrixColumn(e,0).length(),s=1/fs.setFromMatrixColumn(e,1).length(),o=1/fs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*f,g=a*c,_=a*f;n[0]=l*c,n[4]=-l*f,n[8]=u,n[1]=p+g*u,n[5]=d-_*u,n[9]=-a*l,n[2]=_-d*u,n[6]=g+p*u,n[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*f,g=u*c,_=u*f;n[0]=d+_*a,n[4]=g*a-p,n[8]=o*u,n[1]=o*f,n[5]=o*c,n[9]=-a,n[2]=p*a-g,n[6]=_+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*f,g=u*c,_=u*f;n[0]=d-_*a,n[4]=-o*f,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*c,n[9]=_-d*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*f,g=a*c,_=a*f;n[0]=l*c,n[4]=g*u-p,n[8]=d*u+_,n[1]=l*f,n[5]=_*u+d,n[9]=p*u-g,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,g=a*l,_=a*u;n[0]=l*c,n[4]=_-d*f,n[8]=g*f+p,n[1]=f,n[5]=o*c,n[9]=-a*c,n[2]=-u*c,n[6]=p*f+g,n[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,p=o*u,g=a*l,_=a*u;n[0]=l*c,n[4]=-f,n[8]=u*c,n[1]=d*f+_,n[5]=o*c,n[9]=p*f-g,n[2]=g*f-p,n[6]=a*c,n[10]=_*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fM,e,hM)}lookAt(e,n,i){const r=this.elements;return Cn.subVectors(e,n),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Qi.crossVectors(i,Cn),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Qi.crossVectors(i,Cn)),Qi.normalize(),sl.crossVectors(Cn,Qi),r[0]=Qi.x,r[4]=sl.x,r[8]=Cn.x,r[1]=Qi.y,r[5]=sl.y,r[9]=Cn.y,r[2]=Qi.z,r[6]=sl.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],h=i[14],v=i[3],x=i[7],M=i[11],D=i[15],C=r[0],b=r[4],T=r[8],w=r[12],y=r[1],I=r[5],W=r[9],V=r[13],$=r[2],N=r[6],U=r[10],B=r[14],L=r[3],Y=r[7],Z=r[11],ae=r[15];return s[0]=o*C+a*y+l*$+u*L,s[4]=o*b+a*I+l*N+u*Y,s[8]=o*T+a*W+l*U+u*Z,s[12]=o*w+a*V+l*B+u*ae,s[1]=c*C+f*y+d*$+p*L,s[5]=c*b+f*I+d*N+p*Y,s[9]=c*T+f*W+d*U+p*Z,s[13]=c*w+f*V+d*B+p*ae,s[2]=g*C+_*y+m*$+h*L,s[6]=g*b+_*I+m*N+h*Y,s[10]=g*T+_*W+m*U+h*Z,s[14]=g*w+_*V+m*B+h*ae,s[3]=v*C+x*y+M*$+D*L,s[7]=v*b+x*I+M*N+D*Y,s[11]=v*T+x*W+M*U+D*Z,s[15]=v*w+x*V+M*B+D*ae,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+s*l*f-r*u*f-s*a*d+i*u*d+r*a*p-i*l*p)+_*(+n*l*p-n*u*d+s*o*d-r*o*p+r*u*c-s*l*c)+m*(+n*u*f-n*a*p-s*o*f+i*o*p+s*a*c-i*u*c)+h*(-r*a*c-n*l*f+n*a*d+r*o*f-i*o*d+i*l*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],v=f*m*u-_*d*u+_*l*p-a*m*p-f*l*h+a*d*h,x=g*d*u-c*m*u-g*l*p+o*m*p+c*l*h-o*d*h,M=c*_*u-g*f*u+g*a*p-o*_*p-c*a*h+o*f*h,D=g*f*l-c*_*l-g*a*d+o*_*d+c*a*m-o*f*m,C=n*v+i*x+r*M+s*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/C;return e[0]=v*b,e[1]=(_*d*s-f*m*s-_*r*p+i*m*p+f*r*h-i*d*h)*b,e[2]=(a*m*s-_*l*s+_*r*u-i*m*u-a*r*h+i*l*h)*b,e[3]=(f*l*s-a*d*s-f*r*u+i*d*u+a*r*p-i*l*p)*b,e[4]=x*b,e[5]=(c*m*s-g*d*s+g*r*p-n*m*p-c*r*h+n*d*h)*b,e[6]=(g*l*s-o*m*s-g*r*u+n*m*u+o*r*h-n*l*h)*b,e[7]=(o*d*s-c*l*s+c*r*u-n*d*u-o*r*p+n*l*p)*b,e[8]=M*b,e[9]=(g*f*s-c*_*s-g*i*p+n*_*p+c*i*h-n*f*h)*b,e[10]=(o*_*s-g*a*s+g*i*u-n*_*u-o*i*h+n*a*h)*b,e[11]=(c*a*s-o*f*s-c*i*u+n*f*u+o*i*p-n*a*p)*b,e[12]=D*b,e[13]=(c*_*r-g*f*r+g*i*d-n*_*d-c*i*m+n*f*m)*b,e[14]=(g*a*r-o*_*r-g*i*l+n*_*l+o*i*m-n*a*m)*b,e[15]=(o*f*r-c*a*r+c*i*l-n*f*l-o*i*d+n*a*d)*b,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,c=o+o,f=a+a,d=s*u,p=s*c,g=s*f,_=o*c,m=o*f,h=a*f,v=l*u,x=l*c,M=l*f,D=i.x,C=i.y,b=i.z;return r[0]=(1-(_+h))*D,r[1]=(p+M)*D,r[2]=(g-x)*D,r[3]=0,r[4]=(p-M)*C,r[5]=(1-(d+h))*C,r[6]=(m+v)*C,r[7]=0,r[8]=(g+x)*b,r[9]=(m-v)*b,r[10]=(1-(d+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=fs.set(r[0],r[1],r[2]).length();const o=fs.set(r[4],r[5],r[6]).length(),a=fs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);const u=1/s,c=1/o,f=1/a;return Jn.elements[0]*=u,Jn.elements[1]*=u,Jn.elements[2]*=u,Jn.elements[4]*=c,Jn.elements[5]*=c,Jn.elements[6]*=c,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,n.setFromRotationMatrix(Jn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Ui){const l=this.elements,u=2*s/(n-e),c=2*s/(i-r),f=(n+e)/(n-e),d=(i+r)/(i-r);let p,g;if(a===Ui)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Sc)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ui){const l=this.elements,u=1/(n-e),c=1/(i-r),f=1/(o-s),d=(n+e)*u,p=(i+r)*c;let g,_;if(a===Ui)g=(o+s)*f,_=-2*f;else if(a===Sc)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const fs=new F,Jn=new xt,fM=new F(0,0,0),hM=new F(1,1,1),Qi=new F,sl=new F,Cn=new F,w0=new xt,E0=new Mo;class fi{constructor(e=0,n=0,i=0,r=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],f=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return w0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(w0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return E0.setFromEuler(this),this.setFromQuaternion(E0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class f_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pM=0;const T0=new F,hs=new Mo,Ai=new xt,ol=new F,Uo=new F,mM=new F,gM=new Mo,A0=new F(1,0,0),b0=new F(0,1,0),C0=new F(0,0,1),R0={type:"added"},vM={type:"removed"},ps={type:"childadded",child:null},Bu={type:"childremoved",child:null};class Ht extends So{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new F,n=new fi,i=new Mo,r=new F(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ze}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new f_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return hs.setFromAxisAngle(e,n),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,n){return hs.setFromAxisAngle(e,n),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(A0,e)}rotateY(e){return this.rotateOnAxis(b0,e)}rotateZ(e){return this.rotateOnAxis(C0,e)}translateOnAxis(e,n){return T0.copy(e).applyQuaternion(this.quaternion),this.position.add(T0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(A0,e)}translateY(e){return this.translateOnAxis(b0,e)}translateZ(e){return this.translateOnAxis(C0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ol.copy(e):ol.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Uo,ol,this.up):Ai.lookAt(ol,Uo,this.up),this.quaternion.setFromRotationMatrix(Ai),r&&(Ai.extractRotation(r.matrixWorld),hs.setFromRotationMatrix(Ai),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(R0),ps.child=e,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(vM),Bu.child=e,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(R0),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,mM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,gM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ht.DEFAULT_UP=new F(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new F,bi=new F,zu=new F,Ci=new F,ms=new F,gs=new F,P0=new F,Hu=new F,Vu=new F,Gu=new F;class ai{constructor(e=new F,n=new F,i=new F){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ei.subVectors(e,n),r.cross(ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ei.subVectors(r,n),bi.subVectors(i,n),zu.subVectors(e,n);const o=ei.dot(ei),a=ei.dot(bi),l=ei.dot(zu),u=bi.dot(bi),c=bi.dot(zu),f=o*u-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(u*l-a*c)*d,g=(o*c-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static isFrontFacing(e,n,i,r){return ei.subVectors(i,n),bi.subVectors(e,n),ei.cross(bi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ei.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ai.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return ai.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;ms.subVectors(r,i),gs.subVectors(s,i),Hu.subVectors(e,i);const l=ms.dot(Hu),u=gs.dot(Hu);if(l<=0&&u<=0)return n.copy(i);Vu.subVectors(e,r);const c=ms.dot(Vu),f=gs.dot(Vu);if(c>=0&&f<=c)return n.copy(r);const d=l*f-c*u;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),n.copy(i).addScaledVector(ms,o);Gu.subVectors(e,s);const p=ms.dot(Gu),g=gs.dot(Gu);if(g>=0&&p<=g)return n.copy(s);const _=p*u-l*g;if(_<=0&&u>=0&&g<=0)return a=u/(u-g),n.copy(i).addScaledVector(gs,a);const m=c*g-p*f;if(m<=0&&f-c>=0&&p-g>=0)return P0.subVectors(s,r),a=(f-c)/(f-c+(p-g)),n.copy(r).addScaledVector(P0,a);const h=1/(m+_+d);return o=_*h,a=d*h,n.copy(i).addScaledVector(ms,o).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const h_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},al={h:0,s:0,l:0};function Wu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ue{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=pt.workingColorSpace){return this.r=e,this.g=n,this.b=i,pt.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=pt.workingColorSpace){if(e=zh(e,1),n=gn(n,0,1),i=gn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Wu(o,s,e+1/3),this.g=Wu(o,s,e),this.b=Wu(o,s,e-1/3)}return pt.toWorkingColorSpace(this,r),this}setStyle(e,n=Ln){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Ln){const i=h_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}copyLinearToSRGB(e){return this.r=Lu(e.r),this.g=Lu(e.g),this.b=Lu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return pt.fromWorkingColorSpace(cn.copy(this),e),Math.round(gn(cn.r*255,0,255))*65536+Math.round(gn(cn.g*255,0,255))*256+Math.round(gn(cn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=pt.workingColorSpace){pt.fromWorkingColorSpace(cn.copy(this),n);const i=cn.r,r=cn.g,s=cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const f=o-a;switch(u=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=pt.workingColorSpace){return pt.fromWorkingColorSpace(cn.copy(this),n),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Ln){pt.fromWorkingColorSpace(cn.copy(this),e);const n=cn.r,i=cn.g,r=cn.b;return e!==Ln?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+n,Ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ji),e.getHSL(al);const i=ra(Ji.h,al.h,n),r=ra(Ji.s,al.s,n),s=ra(Ji.l,al.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Ue;Ue.NAMES=h_;let _M=0;class Ar extends So{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Zs,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=rf,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=gc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=g0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(i.blending=this.blending),this.side!==Sr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nf&&(i.blendSrc=this.blendSrc),this.blendDst!==rf&&(i.blendDst=this.blendDst),this.blendEquation!==Br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==g0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bt extends Ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Yv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new F,ll=new je;class nn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Nf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Js("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ll.fromBufferAttribute(this,n),ll.applyMatrix3(e),this.setXY(n,ll.x,ll.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix3(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix4(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyNormalMatrix(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.transformDirection(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=oi(n,this.array)),n}setX(e,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=oi(n,this.array)),n}setY(e,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=oi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=oi(n,this.array)),n}setW(e,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nf&&(e.usage=this.usage),e}}class p_ extends nn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class m_ extends nn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Vt extends nn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let xM=0;const zn=new xt,ju=new Ht,vs=new F,Rn=new Ia,Fo=new Ia,Yt=new F;class Qt extends So{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(c_(e)?m_:p_)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,n,i){return zn.makeTranslation(e,n,i),this.applyMatrix4(zn),this}scale(e,n,i){return zn.makeScale(e,n,i),this.applyMatrix4(zn),this}lookAt(e){return ju.lookAt(e),ju.updateMatrix(),this.applyMatrix4(ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Vt(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ia);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Da);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Rn.min,Fo.min),Rn.expandByPoint(Yt),Yt.addVectors(Rn.max,Fo.max),Rn.expandByPoint(Yt)):(Rn.expandByPoint(Fo.min),Rn.expandByPoint(Fo.max))}Rn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Yt.fromBufferAttribute(a,u),l&&(vs.fromBufferAttribute(e,u),Yt.add(vs)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new F,l[T]=new F;const u=new F,c=new F,f=new F,d=new je,p=new je,g=new je,_=new F,m=new F;function h(T,w,y){u.fromBufferAttribute(i,T),c.fromBufferAttribute(i,w),f.fromBufferAttribute(i,y),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,y),c.sub(u),f.sub(u),p.sub(d),g.sub(d);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(I),a[T].add(_),a[w].add(_),a[y].add(_),l[T].add(m),l[w].add(m),l[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let T=0,w=v.length;T<w;++T){const y=v[T],I=y.start,W=y.count;for(let V=I,$=I+W;V<$;V+=3)h(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const x=new F,M=new F,D=new F,C=new F;function b(T){D.fromBufferAttribute(r,T),C.copy(D);const w=a[T];x.copy(w),x.sub(D.multiplyScalar(D.dot(w))).normalize(),M.crossVectors(C,w);const I=M.dot(l[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,I)}for(let T=0,w=v.length;T<w;++T){const y=v[T],I=y.start,W=y.count;for(let V=I,$=I+W;V<$;V+=3)b(e.getX(V+0)),b(e.getX(V+1)),b(e.getX(V+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new F,s=new F,o=new F,a=new F,l=new F,u=new F,c=new F,f=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,_),o.fromBufferAttribute(n,m),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,m),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Yt.fromBufferAttribute(e,n),Yt.normalize(),e.setXYZ(n,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,d=new u.constructor(l.length*c);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*c;for(let h=0;h<c;h++)d[g++]=u[p++]}return new nn(d,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Qt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,f=u.length;c<f;c++){const d=u[c],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,d=u.length;f<d;f++){const p=u[f];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],f=s[u];for(let d=0,p=f.length;d<p;d++)c.push(f[d].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const L0=new xt,Pr=new Hh,cl=new Da,I0=new F,_s=new F,xs=new F,ys=new F,Xu=new F,ul=new F,dl=new je,fl=new je,hl=new je,D0=new F,N0=new F,U0=new F,pl=new F,ml=new F;class re extends Ht{constructor(e=new Qt,n=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ul.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],f=s[l];c!==0&&(Xu.fromBufferAttribute(f,e),o?ul.addScaledVector(Xu,c):ul.addScaledVector(Xu.sub(n),c))}n.add(ul)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(s),Pr.copy(e.ray).recast(e.near),!(cl.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(cl,I0)===null||Pr.origin.distanceToSquared(I0)>(e.far-e.near)**2))&&(L0.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(L0),!(i.boundingBox!==null&&Pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Pr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,D=x;M<D;M+=3){const C=a.getX(M),b=a.getX(M+1),T=a.getX(M+2);r=gl(this,h,e,i,u,c,f,C,b,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const v=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);r=gl(this,o,e,i,u,c,f,v,x,M),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,D=x;M<D;M+=3){const C=M,b=M+1,T=M+2;r=gl(this,h,e,i,u,c,f,C,b,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const v=m,x=m+1,M=m+2;r=gl(this,o,e,i,u,c,f,v,x,M),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function yM(t,e,n,i,r,s,o,a){let l;if(e.side===dn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Sr,a),l===null)return null;ml.copy(a),ml.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(ml);return u<n.near||u>n.far?null:{distance:u,point:ml.clone(),object:t}}function gl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,_s),t.getVertexPosition(l,xs),t.getVertexPosition(u,ys);const c=yM(t,e,n,i,_s,xs,ys,pl);if(c){r&&(dl.fromBufferAttribute(r,a),fl.fromBufferAttribute(r,l),hl.fromBufferAttribute(r,u),c.uv=ai.getInterpolation(pl,_s,xs,ys,dl,fl,hl,new je)),s&&(dl.fromBufferAttribute(s,a),fl.fromBufferAttribute(s,l),hl.fromBufferAttribute(s,u),c.uv1=ai.getInterpolation(pl,_s,xs,ys,dl,fl,hl,new je)),o&&(D0.fromBufferAttribute(o,a),N0.fromBufferAttribute(o,l),U0.fromBufferAttribute(o,u),c.normal=ai.getInterpolation(pl,_s,xs,ys,D0,N0,U0,new F),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new F,materialIndex:0};ai.getNormal(_s,xs,ys,f.normal),c.face=f}return c}class O extends Qt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],f=[];let d=0,p=0;g("z","y","x",-1,-1,i,n,e,o,s,0),g("z","y","x",1,-1,i,n,-e,o,s,1),g("x","z","y",1,1,e,i,n,r,o,2),g("x","z","y",1,-1,e,i,-n,r,o,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(f,2));function g(_,m,h,v,x,M,D,C,b,T,w){const y=M/b,I=D/T,W=M/2,V=D/2,$=C/2,N=b+1,U=T+1;let B=0,L=0;const Y=new F;for(let Z=0;Z<U;Z++){const ae=Z*I-V;for(let Ae=0;Ae<N;Ae++){const Qe=Ae*y-W;Y[_]=Qe*v,Y[m]=ae*x,Y[h]=$,u.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[h]=C>0?1:-1,c.push(Y.x,Y.y,Y.z),f.push(Ae/b),f.push(1-Z/T),B+=1}}for(let Z=0;Z<T;Z++)for(let ae=0;ae<b;ae++){const Ae=d+ae+N*Z,Qe=d+ae+N*(Z+1),K=d+(ae+1)+N*(Z+1),oe=d+(ae+1)+N*Z;l.push(Ae,Qe,oe),l.push(Qe,K,oe),L+=6}a.addGroup(p,L,w),p+=L,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new O(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function pn(t){const e={};for(let n=0;n<t.length;n++){const i=go(t[n]);for(const r in i)e[r]=i[r]}return e}function SM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function g_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const v_={clone:go,merge:pn};var MM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends Ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=MM,this.fragmentShader=wM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=SM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class __ extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Ui}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const er=new F,F0=new je,O0=new je;class In extends __{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,n){return this.getViewBounds(e,F0,O0),n.subVectors(O0,F0)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ia*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ss=-90,Ms=1;class EM extends Ht{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new In(Ss,Ms,e,n);r.layers=this.layers,this.add(r);const s=new In(Ss,Ms,e,n);s.layers=this.layers,this.add(s);const o=new In(Ss,Ms,e,n);o.layers=this.layers,this.add(o);const a=new In(Ss,Ms,e,n);a.layers=this.layers,this.add(a);const l=new In(Ss,Ms,e,n);l.layers=this.layers,this.add(l);const u=new In(Ss,Ms,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,u),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(n,c),e.setRenderTarget(f,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class x_ extends _n{constructor(e,n,i,r,s,o,a,l,u,c){e=e!==void 0?e:[],n=n!==void 0?n:fo,super(e,n,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class TM extends ts{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new x_(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:si}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new O(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:gr});s.uniforms.tEquirect.value=n;const o=new re(r,s),a=n.minFilter;return n.minFilter===jr&&(n.minFilter=si),new EM(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const qu=new F,AM=new F,bM=new Ze;class Or{constructor(e=new F(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=qu.subVectors(i,n).cross(AM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(qu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||bM.getNormalMatrix(e),r=this.coplanarPoint(qu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Lr=new Da,vl=new F;class Vh{constructor(e=new Or,n=new Or,i=new Or,r=new Or,s=new Or,o=new Or){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ui){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],u=r[4],c=r[5],f=r[6],d=r[7],p=r[8],g=r[9],_=r[10],m=r[11],h=r[12],v=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-s,d-u,m-p,M-h).normalize(),i[1].setComponents(l+s,d+u,m+p,M+h).normalize(),i[2].setComponents(l+o,d+c,m+g,M+v).normalize(),i[3].setComponents(l-o,d-c,m-g,M-v).normalize(),i[4].setComponents(l-a,d-f,m-_,M-x).normalize(),n===Ui)i[5].setComponents(l+a,d+f,m+_,M+x).normalize();else if(n===Sc)i[5].setComponents(a,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(vl.x=r.normal.x>0?e.max.x:e.min.x,vl.y=r.normal.y>0?e.max.y:e.min.y,vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function y_(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function CM(t){const e=new WeakMap;function n(a,l){const u=a.array,c=a.usage,f=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l._updateRange,d=l.updateRanges;if(t.bindBuffer(u,a),f.count===-1&&d.length===0&&t.bufferSubData(u,0,c),d.length!==0){for(let p=0,g=d.length;p<g;p++){const _=d[p];t.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}f.count!==-1&&(t.bufferSubData(u,f.offset*c.BYTES_PER_ELEMENT,c,f.offset,f.count),f.count=-1),l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}class ot extends Qt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,f=e/a,d=n/l,p=[],g=[],_=[],m=[];for(let h=0;h<c;h++){const v=h*d-o;for(let x=0;x<u;x++){const M=x*f-s;g.push(M,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){const x=v+u*h,M=v+u*(h+1),D=v+1+u*(h+1),C=v+1+u*h;p.push(x,M,C),p.push(M,D,C)}this.setIndex(p),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ot(e.width,e.height,e.widthSegments,e.heightSegments)}}var RM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,PM=`#ifdef USE_ALPHAHASH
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
#endif`,LM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,IM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,DM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,NM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,UM=`#ifdef USE_AOMAP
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
#endif`,FM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,OM=`#ifdef USE_BATCHING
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
#endif`,kM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,BM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VM=`#ifdef USE_IRIDESCENCE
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
#endif`,GM=`#ifdef USE_BUMPMAP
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
#endif`,WM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,YM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$M=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,KM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ZM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,QM=`#define PI 3.141592653589793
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
} // validated`,JM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e2=`vec3 transformedNormal = objectNormal;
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
#endif`,t2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s2="gl_FragColor = linearToOutputTexel( gl_FragColor );",o2=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a2=`#ifdef USE_ENVMAP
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
#endif`,l2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c2=`#ifdef USE_ENVMAP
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
#endif`,u2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d2=`#ifdef USE_ENVMAP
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
#endif`,f2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g2=`#ifdef USE_GRADIENTMAP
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
}`,v2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y2=`uniform bool receiveShadow;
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
#endif`,S2=`#ifdef USE_ENVMAP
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
#endif`,M2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A2=`PhysicalMaterial material;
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
#endif`,b2=`struct PhysicalMaterial {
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
}`,C2=`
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
#endif`,R2=`#if defined( RE_IndirectDiffuse )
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
#endif`,P2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k2=`#if defined( USE_POINTS_UV )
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
#endif`,B2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W2=`#ifdef USE_MORPHTARGETS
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
#endif`,j2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z2=`#ifdef USE_NORMALMAP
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
#endif`,Q2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ew=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ow=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hw=`float getShadowMask() {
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
}`,pw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mw=`#ifdef USE_SKINNING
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
#endif`,gw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vw=`#ifdef USE_SKINNING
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
#endif`,_w=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mw=`#ifdef USE_TRANSMISSION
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
#endif`,ww=`#ifdef USE_TRANSMISSION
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
#endif`,Ew=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rw=`uniform sampler2D t2D;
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
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Iw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nw=`#include <common>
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
}`,Uw=`#if DEPTH_PACKING == 3200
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
}`,Fw=`#define DISTANCE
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
}`,Ow=`#define DISTANCE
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
}`,kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zw=`uniform float scale;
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
}`,Hw=`uniform vec3 diffuse;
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
}`,Vw=`#include <common>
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
}`,Gw=`uniform vec3 diffuse;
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
}`,Ww=`#define LAMBERT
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
}`,jw=`#define LAMBERT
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
}`,Xw=`#define MATCAP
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
}`,qw=`#define MATCAP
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
}`,Yw=`#define NORMAL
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
}`,$w=`#define NORMAL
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
}`,Kw=`#define PHONG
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
}`,Zw=`#define PHONG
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
}`,Qw=`#define STANDARD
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
}`,Jw=`#define STANDARD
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
}`,eE=`#define TOON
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
}`,tE=`#define TOON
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
}`,nE=`uniform float size;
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
}`,iE=`uniform vec3 diffuse;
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
}`,rE=`#include <common>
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
}`,sE=`uniform vec3 color;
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
}`,oE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,aE=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:RM,alphahash_pars_fragment:PM,alphamap_fragment:LM,alphamap_pars_fragment:IM,alphatest_fragment:DM,alphatest_pars_fragment:NM,aomap_fragment:UM,aomap_pars_fragment:FM,batching_pars_vertex:OM,batching_vertex:kM,begin_vertex:BM,beginnormal_vertex:zM,bsdfs:HM,iridescence_fragment:VM,bumpmap_pars_fragment:GM,clipping_planes_fragment:WM,clipping_planes_pars_fragment:jM,clipping_planes_pars_vertex:XM,clipping_planes_vertex:qM,color_fragment:YM,color_pars_fragment:$M,color_pars_vertex:KM,color_vertex:ZM,common:QM,cube_uv_reflection_fragment:JM,defaultnormal_vertex:e2,displacementmap_pars_vertex:t2,displacementmap_vertex:n2,emissivemap_fragment:i2,emissivemap_pars_fragment:r2,colorspace_fragment:s2,colorspace_pars_fragment:o2,envmap_fragment:a2,envmap_common_pars_fragment:l2,envmap_pars_fragment:c2,envmap_pars_vertex:u2,envmap_physical_pars_fragment:S2,envmap_vertex:d2,fog_vertex:f2,fog_pars_vertex:h2,fog_fragment:p2,fog_pars_fragment:m2,gradientmap_pars_fragment:g2,lightmap_pars_fragment:v2,lights_lambert_fragment:_2,lights_lambert_pars_fragment:x2,lights_pars_begin:y2,lights_toon_fragment:M2,lights_toon_pars_fragment:w2,lights_phong_fragment:E2,lights_phong_pars_fragment:T2,lights_physical_fragment:A2,lights_physical_pars_fragment:b2,lights_fragment_begin:C2,lights_fragment_maps:R2,lights_fragment_end:P2,logdepthbuf_fragment:L2,logdepthbuf_pars_fragment:I2,logdepthbuf_pars_vertex:D2,logdepthbuf_vertex:N2,map_fragment:U2,map_pars_fragment:F2,map_particle_fragment:O2,map_particle_pars_fragment:k2,metalnessmap_fragment:B2,metalnessmap_pars_fragment:z2,morphinstance_vertex:H2,morphcolor_vertex:V2,morphnormal_vertex:G2,morphtarget_pars_vertex:W2,morphtarget_vertex:j2,normal_fragment_begin:X2,normal_fragment_maps:q2,normal_pars_fragment:Y2,normal_pars_vertex:$2,normal_vertex:K2,normalmap_pars_fragment:Z2,clearcoat_normal_fragment_begin:Q2,clearcoat_normal_fragment_maps:J2,clearcoat_pars_fragment:ew,iridescence_pars_fragment:tw,opaque_fragment:nw,packing:iw,premultiplied_alpha_fragment:rw,project_vertex:sw,dithering_fragment:ow,dithering_pars_fragment:aw,roughnessmap_fragment:lw,roughnessmap_pars_fragment:cw,shadowmap_pars_fragment:uw,shadowmap_pars_vertex:dw,shadowmap_vertex:fw,shadowmask_pars_fragment:hw,skinbase_vertex:pw,skinning_pars_vertex:mw,skinning_vertex:gw,skinnormal_vertex:vw,specularmap_fragment:_w,specularmap_pars_fragment:xw,tonemapping_fragment:yw,tonemapping_pars_fragment:Sw,transmission_fragment:Mw,transmission_pars_fragment:ww,uv_pars_fragment:Ew,uv_pars_vertex:Tw,uv_vertex:Aw,worldpos_vertex:bw,background_vert:Cw,background_frag:Rw,backgroundCube_vert:Pw,backgroundCube_frag:Lw,cube_vert:Iw,cube_frag:Dw,depth_vert:Nw,depth_frag:Uw,distanceRGBA_vert:Fw,distanceRGBA_frag:Ow,equirect_vert:kw,equirect_frag:Bw,linedashed_vert:zw,linedashed_frag:Hw,meshbasic_vert:Vw,meshbasic_frag:Gw,meshlambert_vert:Ww,meshlambert_frag:jw,meshmatcap_vert:Xw,meshmatcap_frag:qw,meshnormal_vert:Yw,meshnormal_frag:$w,meshphong_vert:Kw,meshphong_frag:Zw,meshphysical_vert:Qw,meshphysical_frag:Jw,meshtoon_vert:eE,meshtoon_frag:tE,points_vert:nE,points_frag:iE,shadow_vert:rE,shadow_frag:sE,sprite_vert:oE,sprite_frag:aE},pe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},_i={basic:{uniforms:pn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:pn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:pn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:pn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:pn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:pn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:pn([pe.points,pe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:pn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:pn([pe.common,pe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:pn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:pn([pe.sprite,pe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:pn([pe.common,pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:pn([pe.lights,pe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};_i.physical={uniforms:pn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const _l={r:0,b:0,g:0},Ir=new fi,lE=new xt;function cE(t,e,n,i,r,s,o){const a=new Ue(0);let l=s===!0?0:1,u,c,f=null,d=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?n:e).get(x)),x}function _(v){let x=!1;const M=g(v);M===null?h(a,l):M&&M.isColor&&(h(M,1),x=!0);const D=t.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(v,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===jc)?(c===void 0&&(c=new re(new O(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:go(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,C,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ir.copy(x.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lE.makeRotationFromEuler(Ir)),c.material.toneMapped=pt.getTransfer(M.colorSpace)!==St,(f!==M||d!==M.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,p=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new re(new ot(2,2),new hi({name:"BackgroundMaterial",uniforms:go(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=pt.getTransfer(M.colorSpace)!==St,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,f=M,d=M.version,p=t.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null))}function h(v,x){v.getRGB(_l,g_(t)),i.buffers.color.setClear(_l.r,_l.g,_l.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,h(a,l)},render:_,addToRenderList:m}}function uE(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(y,I,W,V,$){let N=!1;const U=f(V,W,I);s!==U&&(s=U,u(s.object)),N=p(y,V,W,$),N&&g(y,V,W,$),$!==null&&e.update($,t.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(y,I,W,V),$!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return t.createVertexArray()}function u(y){return t.bindVertexArray(y)}function c(y){return t.deleteVertexArray(y)}function f(y,I,W){const V=W.wireframe===!0;let $=i[y.id];$===void 0&&($={},i[y.id]=$);let N=$[I.id];N===void 0&&(N={},$[I.id]=N);let U=N[V];return U===void 0&&(U=d(l()),N[V]=U),U}function d(y){const I=[],W=[],V=[];for(let $=0;$<n;$++)I[$]=0,W[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:V,object:y,attributes:{},index:null}}function p(y,I,W,V){const $=s.attributes,N=I.attributes;let U=0;const B=W.getAttributes();for(const L in B)if(B[L].location>=0){const Z=$[L];let ae=N[L];if(ae===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),Z===void 0||Z.attribute!==ae||ae&&Z.data!==ae.data)return!0;U++}return s.attributesNum!==U||s.index!==V}function g(y,I,W,V){const $={},N=I.attributes;let U=0;const B=W.getAttributes();for(const L in B)if(B[L].location>=0){let Z=N[L];Z===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor));const ae={};ae.attribute=Z,Z&&Z.data&&(ae.data=Z.data),$[L]=ae,U++}s.attributes=$,s.attributesNum=U,s.index=V}function _(){const y=s.newAttributes;for(let I=0,W=y.length;I<W;I++)y[I]=0}function m(y){h(y,0)}function h(y,I){const W=s.newAttributes,V=s.enabledAttributes,$=s.attributeDivisors;W[y]=1,V[y]===0&&(t.enableVertexAttribArray(y),V[y]=1),$[y]!==I&&(t.vertexAttribDivisor(y,I),$[y]=I)}function v(){const y=s.newAttributes,I=s.enabledAttributes;for(let W=0,V=I.length;W<V;W++)I[W]!==y[W]&&(t.disableVertexAttribArray(W),I[W]=0)}function x(y,I,W,V,$,N,U){U===!0?t.vertexAttribIPointer(y,I,W,$,N):t.vertexAttribPointer(y,I,W,V,$,N)}function M(y,I,W,V){_();const $=V.attributes,N=W.getAttributes(),U=I.defaultAttributeValues;for(const B in N){const L=N[B];if(L.location>=0){let Y=$[B];if(Y===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){const Z=Y.normalized,ae=Y.itemSize,Ae=e.get(Y);if(Ae===void 0)continue;const Qe=Ae.buffer,K=Ae.type,oe=Ae.bytesPerElement,ve=K===t.INT||K===t.UNSIGNED_INT||Y.gpuType===Dh;if(Y.isInterleavedBufferAttribute){const ge=Y.data,Ie=ge.stride,Oe=Y.offset;if(ge.isInstancedInterleavedBuffer){for(let Ye=0;Ye<L.locationSize;Ye++)h(L.location+Ye,ge.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ye=0;Ye<L.locationSize;Ye++)m(L.location+Ye);t.bindBuffer(t.ARRAY_BUFFER,Qe);for(let Ye=0;Ye<L.locationSize;Ye++)x(L.location+Ye,ae/L.locationSize,K,Z,Ie*oe,(Oe+ae/L.locationSize*Ye)*oe,ve)}else{if(Y.isInstancedBufferAttribute){for(let ge=0;ge<L.locationSize;ge++)h(L.location+ge,Y.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ge=0;ge<L.locationSize;ge++)m(L.location+ge);t.bindBuffer(t.ARRAY_BUFFER,Qe);for(let ge=0;ge<L.locationSize;ge++)x(L.location+ge,ae/L.locationSize,K,Z,ae*oe,ae/L.locationSize*ge*oe,ve)}}else if(U!==void 0){const Z=U[B];if(Z!==void 0)switch(Z.length){case 2:t.vertexAttrib2fv(L.location,Z);break;case 3:t.vertexAttrib3fv(L.location,Z);break;case 4:t.vertexAttrib4fv(L.location,Z);break;default:t.vertexAttrib1fv(L.location,Z)}}}}v()}function D(){T();for(const y in i){const I=i[y];for(const W in I){const V=I[W];for(const $ in V)c(V[$].object),delete V[$];delete I[W]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;const I=i[y.id];for(const W in I){const V=I[W];for(const $ in V)c(V[$].object),delete V[$];delete I[W]}delete i[y.id]}function b(y){for(const I in i){const W=i[I];if(W[y.id]===void 0)continue;const V=W[y.id];for(const $ in V)c(V[$].object),delete V[$];delete W[y.id]}}function T(){w(),o=!0,s!==r&&(s=r,u(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function dE(t,e,n){let i;function r(u){i=u}function s(u,c){t.drawArrays(i,u,c),n.update(c,i,1)}function o(u,c,f){f!==0&&(t.drawArraysInstanced(i,u,c,f),n.update(c,i,f))}function a(u,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,f);let p=0;for(let g=0;g<f;g++)p+=c[g];n.update(p,i,1)}function l(u,c,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<u.length;g++)o(u[g],c[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,u,0,c,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=c[_];for(let _=0;_<d.length;_++)n.update(g,i,d[_])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fE(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==li&&i.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const b=C===La&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ji&&i.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ni&&!b)}function l(C){if(C==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=n.logarithmicDepthBuffer===!0,d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),h=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,D=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:h,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:M,maxSamples:D}}function hE(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Or,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=c(f,d,0)},this.setState=function(f,d,p){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,h=t.get(f);if(!r||g===null||g.length===0||s&&!m)s?c(null):u();else{const v=s?0:i,x=v*4;let M=h.clippingState||null;l.value=M,M=c(g,d,x,p);for(let D=0;D!==x;++D)M[D]=n[D];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,p,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const h=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<h)&&(m=new Float32Array(h));for(let x=0,M=p;x!==_;++x,M+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function pE(t){let e=new WeakMap;function n(o,a){return a===sf?o.mapping=fo:a===of&&(o.mapping=ho),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===sf||a===of)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const u=new TM(l.height);return u.fromEquirectangularTexture(t,o),e.set(o,u),o.addEventListener("dispose",r),n(u.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class S_ extends __{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Vs=4,k0=[.125,.215,.35,.446,.526,.582],zr=20,Yu=new S_,B0=new Ue;let $u=null,Ku=0,Zu=0,Qu=!1;const kr=(1+Math.sqrt(5))/2,ws=1/kr,z0=[new F(-kr,ws,0),new F(kr,ws,0),new F(-ws,0,kr),new F(ws,0,kr),new F(0,kr,-ws),new F(0,kr,ws),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Uf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){$u=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($u,Ku,Zu),this._renderer.xr.enabled=Qu,e.scissorTest=!1,xl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===fo||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$u=this._renderer.getRenderTarget(),Ku=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:La,format:li,colorSpace:Tr,depthBuffer:!1},r=H0(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mE(s)),this._blurMaterial=gE(s,e,n)}return r}_compileMaterial(e){const n=new re(this._lodPlanes[0],e);this._renderer.compile(n,Yu)}_sceneToCubeUV(e,n,i,r){const a=new In(90,1,n,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,d=c.toneMapping;c.getClearColor(B0),c.toneMapping=vr,c.autoClear=!1;const p=new bt({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new re(new O,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(B0),_=!0);for(let h=0;h<6;h++){const v=h%3;v===0?(a.up.set(0,l[h],0),a.lookAt(u[h],0,0)):v===1?(a.up.set(0,0,l[h]),a.lookAt(0,u[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,u[h]));const x=this._cubeSize;xl(r,v*x,h>2?x:0,x,x),c.setRenderTarget(r),_&&c.render(g,a),c.render(e,a)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=f,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===fo||e.mapping===ho;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=G0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=V0());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;xl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Yu)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=z0[(r-s-1)%z0.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,f=new re(this._lodPlanes[r],u),d=u.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*zr-1),_=s/g,m=isFinite(s)?1+Math.floor(c*_):zr;m>zr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zr}`);const h=[];let v=0;for(let b=0;b<zr;++b){const T=b/_,w=Math.exp(-T*T/2);h.push(w),b===0?v+=w:b<m&&(v+=2*w)}for(let b=0;b<h.length;b++)h[b]=h[b]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const M=this._sizeLods[r],D=3*M*(r>x-Vs?r-x+Vs:0),C=4*(this._cubeSize-M);xl(n,D,C,3*M,2*M),l.setRenderTarget(n),l.render(f,Yu)}}function mE(t){const e=[],n=[],i=[];let r=t;const s=t-Vs+1+k0.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Vs?l=k0[o-t+Vs-1]:o===0&&(l=0),i.push(l);const u=1/(a-2),c=-u,f=1+u,d=[c,c,f,c,f,f,c,c,f,f,c,f],p=6,g=6,_=3,m=2,h=1,v=new Float32Array(_*g*p),x=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let C=0;C<p;C++){const b=C%3*2/3-1,T=C>2?0:-1,w=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];v.set(w,_*g*C),x.set(d,m*g*C);const y=[C,C,C,C,C,C];M.set(y,h*g*C)}const D=new Qt;D.setAttribute("position",new nn(v,_)),D.setAttribute("uv",new nn(x,m)),D.setAttribute("faceIndex",new nn(M,h)),e.push(D),r>Vs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function H0(t,e,n){const i=new ts(t,e,n);return i.texture.mapping=jc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xl(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function gE(t,e,n){const i=new Float32Array(zr),r=new F(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function V0(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function G0(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gr,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function vE(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,u=l===sf||l===of,c=l===fo||l===ho;if(u||c){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new Uf(t)),f=u?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return u&&p&&p.height>0||c&&p&&r(p)?(n===null&&(n=new Uf(t)),f=u?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const u=6;for(let c=0;c<u;c++)a[c]!==void 0&&l++;return l===u}function s(a){const l=a.target;l.removeEventListener("dispose",s);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function _E(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Js("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function xE(t,e,n,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,h=_.length;m<h;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(f){const d=f.attributes;for(const g in d)e.update(d[g],t.ARRAY_BUFFER);const p=f.morphAttributes;for(const g in p){const _=p[g];for(let m=0,h=_.length;m<h;m++)e.update(_[m],t.ARRAY_BUFFER)}}function u(f){const d=[],p=f.index,g=f.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let x=0,M=v.length;x<M;x+=3){const D=v[x+0],C=v[x+1],b=v[x+2];d.push(D,C,C,b,b,D)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const D=x+0,C=x+1,b=x+2;d.push(D,C,C,b,b,D)}}else return;const m=new(c_(d)?m_:p_)(d,1);m.version=_;const h=s.get(f);h&&e.remove(h),s.set(f,m)}function c(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&u(f)}else u(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function yE(t,e,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){t.drawElements(i,p,s,d*o),n.update(p,i,1)}function u(d,p,g){g!==0&&(t.drawElementsInstanced(i,p,s,d*o,g),n.update(p,i,g))}function c(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];n.update(m,i,1)}function f(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)u(d[h]/o,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,g);let h=0;for(let v=0;v<g;v++)h+=p[v];for(let v=0;v<_.length;v++)n.update(h,i,_[v])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function SE(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function ME(t,e,n){const i=new WeakMap,r=new Mt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let y=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let D=a.attributes.position.count*M,C=1;D>e.maxTextureSize&&(C=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const b=new Float32Array(D*C*4*f),T=new d_(b,D,C,f);T.type=Ni,T.needsUpdate=!0;const w=M*4;for(let I=0;I<f;I++){const W=h[I],V=v[I],$=x[I],N=D*C*4*I;for(let U=0;U<W.count;U++){const B=U*w;g===!0&&(r.fromBufferAttribute(W,U),b[N+B+0]=r.x,b[N+B+1]=r.y,b[N+B+2]=r.z,b[N+B+3]=0),_===!0&&(r.fromBufferAttribute(V,U),b[N+B+4]=r.x,b[N+B+5]=r.y,b[N+B+6]=r.z,b[N+B+7]=0),m===!0&&(r.fromBufferAttribute($,U),b[N+B+8]=r.x,b[N+B+9]=r.y,b[N+B+10]=r.z,b[N+B+11]=$.itemSize===4?r.w:1)}}d={count:f,texture:T,size:new je(D,C)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function wE(t,e,n,i){let r=new WeakMap;function s(l){const u=i.render.frame,c=l.geometry,f=e.get(l,c);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==u&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:s,dispose:o}}class M_ extends _n{constructor(e,n,i,r,s,o,a,l,u,c=Qs){if(c!==Qs&&c!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Qs&&(i=es),i===void 0&&c===mo&&(i=po),super(null,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:Xn,this.minFilter=l!==void 0?l:Xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const w_=new _n,W0=new M_(1,1),E_=new d_,T_=new uM,A_=new x_,j0=[],X0=[],q0=new Float32Array(16),Y0=new Float32Array(9),$0=new Float32Array(4);function wo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=j0[r];if(s===void 0&&(s=new Float32Array(r),j0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Xt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function qc(t,e){let n=X0[e];n===void 0&&(n=new Int32Array(e),X0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function EE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function TE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2fv(this.addr,e),qt(n,e)}}function AE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Xt(n,e))return;t.uniform3fv(this.addr,e),qt(n,e)}}function bE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4fv(this.addr,e),qt(n,e)}}function CE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),qt(n,e)}else{if(Xt(n,i))return;$0.set(i),t.uniformMatrix2fv(this.addr,!1,$0),qt(n,i)}}function RE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),qt(n,e)}else{if(Xt(n,i))return;Y0.set(i),t.uniformMatrix3fv(this.addr,!1,Y0),qt(n,i)}}function PE(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Xt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),qt(n,e)}else{if(Xt(n,i))return;q0.set(i),t.uniformMatrix4fv(this.addr,!1,q0),qt(n,i)}}function LE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function IE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2iv(this.addr,e),qt(n,e)}}function DE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Xt(n,e))return;t.uniform3iv(this.addr,e),qt(n,e)}}function NE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4iv(this.addr,e),qt(n,e)}}function UE(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function FE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Xt(n,e))return;t.uniform2uiv(this.addr,e),qt(n,e)}}function OE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Xt(n,e))return;t.uniform3uiv(this.addr,e),qt(n,e)}}function kE(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Xt(n,e))return;t.uniform4uiv(this.addr,e),qt(n,e)}}function BE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(W0.compareFunction=l_,s=W0):s=w_,n.setTexture2D(e||s,r)}function zE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||T_,r)}function HE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||A_,r)}function VE(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||E_,r)}function GE(t){switch(t){case 5126:return EE;case 35664:return TE;case 35665:return AE;case 35666:return bE;case 35674:return CE;case 35675:return RE;case 35676:return PE;case 5124:case 35670:return LE;case 35667:case 35671:return IE;case 35668:case 35672:return DE;case 35669:case 35673:return NE;case 5125:return UE;case 36294:return FE;case 36295:return OE;case 36296:return kE;case 35678:case 36198:case 36298:case 36306:case 35682:return BE;case 35679:case 36299:case 36307:return zE;case 35680:case 36300:case 36308:case 36293:return HE;case 36289:case 36303:case 36311:case 36292:return VE}}function WE(t,e){t.uniform1fv(this.addr,e)}function jE(t,e){const n=wo(e,this.size,2);t.uniform2fv(this.addr,n)}function XE(t,e){const n=wo(e,this.size,3);t.uniform3fv(this.addr,n)}function qE(t,e){const n=wo(e,this.size,4);t.uniform4fv(this.addr,n)}function YE(t,e){const n=wo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function $E(t,e){const n=wo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function KE(t,e){const n=wo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ZE(t,e){t.uniform1iv(this.addr,e)}function QE(t,e){t.uniform2iv(this.addr,e)}function JE(t,e){t.uniform3iv(this.addr,e)}function eT(t,e){t.uniform4iv(this.addr,e)}function tT(t,e){t.uniform1uiv(this.addr,e)}function nT(t,e){t.uniform2uiv(this.addr,e)}function iT(t,e){t.uniform3uiv(this.addr,e)}function rT(t,e){t.uniform4uiv(this.addr,e)}function sT(t,e,n){const i=this.cache,r=e.length,s=qc(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||w_,s[o])}function oT(t,e,n){const i=this.cache,r=e.length,s=qc(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||T_,s[o])}function aT(t,e,n){const i=this.cache,r=e.length,s=qc(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||A_,s[o])}function lT(t,e,n){const i=this.cache,r=e.length,s=qc(n,r);Xt(i,s)||(t.uniform1iv(this.addr,s),qt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||E_,s[o])}function cT(t){switch(t){case 5126:return WE;case 35664:return jE;case 35665:return XE;case 35666:return qE;case 35674:return YE;case 35675:return $E;case 35676:return KE;case 5124:case 35670:return ZE;case 35667:case 35671:return QE;case 35668:case 35672:return JE;case 35669:case 35673:return eT;case 5125:return tT;case 36294:return nT;case 36295:return iT;case 36296:return rT;case 35678:case 36198:case 36298:case 36306:case 35682:return sT;case 35679:case 36299:case 36307:return oT;case 35680:case 36300:case 36308:case 36293:return aT;case 36289:case 36303:case 36311:case 36292:return lT}}class uT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=GE(n.type)}}class dT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=cT(n.type)}}class fT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Ju=/(\w+)(\])?(\[|\.)?/g;function K0(t,e){t.seq.push(e),t.map[e.id]=e}function hT(t,e,n){const i=t.name,r=i.length;for(Ju.lastIndex=0;;){const s=Ju.exec(i),o=Ju.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){K0(n,u===void 0?new uT(a,t,e):new dT(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new fT(a),K0(n,f)),n=f}}}class jl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);hT(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Z0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const pT=37297;let mT=0;function gT(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function vT(t){const e=pt.getPrimaries(pt.workingColorSpace),n=pt.getPrimaries(t);let i;switch(e===n?i="":e===yc&&n===xc?i="LinearDisplayP3ToLinearSRGB":e===xc&&n===yc&&(i="LinearSRGBToLinearDisplayP3"),t){case Tr:case Xc:return[i,"LinearTransferOETF"];case Ln:case Bh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function Q0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+gT(t.getShaderSource(e),o)}else return r}function _T(t,e){const n=vT(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function xT(t,e){let n;switch(e){case wS:n="Linear";break;case ES:n="Reinhard";break;case TS:n="Cineon";break;case $v:n="ACESFilmic";break;case bS:n="AgX";break;case CS:n="Neutral";break;case AS:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const yl=new F;function yT(){pt.getLuminanceCoefficients(yl);const t=yl.x.toFixed(4),e=yl.y.toFixed(4),n=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ST(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function MT(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function wT(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function qo(t){return t!==""}function J0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function em(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ET=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ff(t){return t.replace(ET,AT)}const TT=new Map;function AT(t,e){let n=Ke[e];if(n===void 0){const i=TT.get(e);if(i!==void 0)n=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ff(n)}const bT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tm(t){return t.replace(bT,CT)}function CT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nm(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function RT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Xv?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===qv?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function PT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case fo:case ho:e="ENVMAP_TYPE_CUBE";break;case jc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function LT(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ho:e="ENVMAP_MODE_REFRACTION";break}return e}function IT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Yv:e="ENVMAP_BLENDING_MULTIPLY";break;case SS:e="ENVMAP_BLENDING_MIX";break;case MS:e="ENVMAP_BLENDING_ADD";break}return e}function DT(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function NT(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=RT(n),u=PT(n),c=LT(n),f=IT(n),d=DT(n),p=ST(n),g=MT(s),_=r.createProgram();let m,h,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(qo).join(`
`),h.length>0&&(h+=`
`)):(m=[nm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),h=[nm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vr?"#define TONE_MAPPING":"",n.toneMapping!==vr?Ke.tonemapping_pars_fragment:"",n.toneMapping!==vr?xT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,_T("linearToOutputTexel",n.outputColorSpace),yT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(qo).join(`
`)),o=Ff(o),o=J0(o,n),o=em(o,n),a=Ff(a),a=J0(a,n),a=em(a,n),o=tm(o),a=tm(a),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",n.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=v+m+o,M=v+h+a,D=Z0(r,r.VERTEX_SHADER,x),C=Z0(r,r.FRAGMENT_SHADER,M);r.attachShader(_,D),r.attachShader(_,C),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(I){if(t.debug.checkShaderErrors){const W=r.getProgramInfoLog(_).trim(),V=r.getShaderInfoLog(D).trim(),$=r.getShaderInfoLog(C).trim();let N=!0,U=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(N=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,D,C);else{const B=Q0(r,D,"vertex"),L=Q0(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+B+`
`+L)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(V===""||$==="")&&(U=!1);U&&(I.diagnostics={runnable:N,programLog:W,vertexShader:{log:V,prefix:m},fragmentShader:{log:$,prefix:h}})}r.deleteShader(D),r.deleteShader(C),T=new jl(r,_),w=wT(r,_)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,pT)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mT++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=C,this}let UT=0;class FT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new OT(e),n.set(e,i)),i}}class OT{constructor(e){this.id=UT++,this.code=e,this.usedTimes=0}}function kT(t,e,n,i,r,s,o){const a=new f_,l=new FT,u=new Set,c=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return u.add(w),w===0?"uv":`uv${w}`}function m(w,y,I,W,V){const $=W.fog,N=V.geometry,U=w.isMeshStandardMaterial?W.environment:null,B=(w.isMeshStandardMaterial?n:e).get(w.envMap||U),L=B&&B.mapping===jc?B.image.height:null,Y=g[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ae=Z!==void 0?Z.length:0;let Ae=0;N.morphAttributes.position!==void 0&&(Ae=1),N.morphAttributes.normal!==void 0&&(Ae=2),N.morphAttributes.color!==void 0&&(Ae=3);let Qe,K,oe,ve;if(Y){const ut=_i[Y];Qe=ut.vertexShader,K=ut.fragmentShader}else Qe=w.vertexShader,K=w.fragmentShader,l.update(w),oe=l.getVertexShaderID(w),ve=l.getFragmentShaderID(w);const ge=t.getRenderTarget(),Ie=V.isInstancedMesh===!0,Oe=V.isBatchedMesh===!0,Ye=!!w.map,we=!!w.matcap,R=!!B,nt=!!w.aoMap,He=!!w.lightMap,Je=!!w.bumpMap,be=!!w.normalMap,Ft=!!w.displacementMap,Ve=!!w.emissiveMap,Xe=!!w.metalnessMap,P=!!w.roughnessMap,S=w.anisotropy>0,q=w.clearcoat>0,te=w.dispersion>0,ie=w.iridescence>0,ne=w.sheen>0,Pe=w.transmission>0,me=S&&!!w.anisotropyMap,Se=q&&!!w.clearcoatMap,$e=q&&!!w.clearcoatNormalMap,le=q&&!!w.clearcoatRoughnessMap,ye=ie&&!!w.iridescenceMap,st=ie&&!!w.iridescenceThicknessMap,ke=ne&&!!w.sheenColorMap,Me=ne&&!!w.sheenRoughnessMap,We=!!w.specularMap,et=!!w.specularColorMap,Tt=!!w.specularIntensityMap,k=Pe&&!!w.transmissionMap,ce=Pe&&!!w.thicknessMap,Q=!!w.gradientMap,ee=!!w.alphaMap,fe=w.alphaTest>0,De=!!w.alphaHash,at=!!w.extensions;let Ot=vr;w.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ot=t.toneMapping);const Jt={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:Qe,fragmentShader:K,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:ve,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Oe,batchingColor:Oe&&V._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&V.instanceColor!==null,instancingMorph:Ie&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ge===null?t.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Tr,alphaToCoverage:!!w.alphaToCoverage,map:Ye,matcap:we,envMap:R,envMapMode:R&&B.mapping,envMapCubeUVHeight:L,aoMap:nt,lightMap:He,bumpMap:Je,normalMap:be,displacementMap:d&&Ft,emissiveMap:Ve,normalMapObjectSpace:be&&w.normalMapType===IS,normalMapTangentSpace:be&&w.normalMapType===a_,metalnessMap:Xe,roughnessMap:P,anisotropy:S,anisotropyMap:me,clearcoat:q,clearcoatMap:Se,clearcoatNormalMap:$e,clearcoatRoughnessMap:le,dispersion:te,iridescence:ie,iridescenceMap:ye,iridescenceThicknessMap:st,sheen:ne,sheenColorMap:ke,sheenRoughnessMap:Me,specularMap:We,specularColorMap:et,specularIntensityMap:Tt,transmission:Pe,transmissionMap:k,thicknessMap:ce,gradientMap:Q,opaque:w.transparent===!1&&w.blending===Zs&&w.alphaToCoverage===!1,alphaMap:ee,alphaTest:fe,alphaHash:De,combine:w.combine,mapUv:Ye&&_(w.map.channel),aoMapUv:nt&&_(w.aoMap.channel),lightMapUv:He&&_(w.lightMap.channel),bumpMapUv:Je&&_(w.bumpMap.channel),normalMapUv:be&&_(w.normalMap.channel),displacementMapUv:Ft&&_(w.displacementMap.channel),emissiveMapUv:Ve&&_(w.emissiveMap.channel),metalnessMapUv:Xe&&_(w.metalnessMap.channel),roughnessMapUv:P&&_(w.roughnessMap.channel),anisotropyMapUv:me&&_(w.anisotropyMap.channel),clearcoatMapUv:Se&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:st&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Me&&_(w.sheenRoughnessMap.channel),specularMapUv:We&&_(w.specularMap.channel),specularColorMapUv:et&&_(w.specularColorMap.channel),specularIntensityMapUv:Tt&&_(w.specularIntensityMap.channel),transmissionMapUv:k&&_(w.transmissionMap.channel),thicknessMapUv:ce&&_(w.thicknessMap.channel),alphaMapUv:ee&&_(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(be||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!N.attributes.uv&&(Ye||ee),fog:!!$,useFog:w.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:V.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ae,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Ye&&w.map.isVideoTexture===!0&&pt.getTransfer(w.map.colorSpace)===St,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===yi,flipSided:w.side===dn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:at&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&w.extensions.multiDraw===!0||Oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Jt.vertexUv1s=u.has(1),Jt.vertexUv2s=u.has(2),Jt.vertexUv3s=u.has(3),u.clear(),Jt}function h(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)y.push(I),y.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(v(y,w),x(y,w),y.push(t.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function v(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function x(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.skinning&&a.enable(4),y.morphTargets&&a.enable(5),y.morphNormals&&a.enable(6),y.morphColors&&a.enable(7),y.premultipliedAlpha&&a.enable(8),y.shadowMapEnabled&&a.enable(9),y.doubleSided&&a.enable(10),y.flipSided&&a.enable(11),y.useDepthPacking&&a.enable(12),y.dithering&&a.enable(13),y.transmission&&a.enable(14),y.sheen&&a.enable(15),y.opaque&&a.enable(16),y.pointsUvs&&a.enable(17),y.decodeVideoTexture&&a.enable(18),y.alphaToCoverage&&a.enable(19),w.push(a.mask)}function M(w){const y=g[w.type];let I;if(y){const W=_i[y];I=v_.clone(W.uniforms)}else I=w.uniforms;return I}function D(w,y){let I;for(let W=0,V=c.length;W<V;W++){const $=c[W];if($.cacheKey===y){I=$,++I.usedTimes;break}}return I===void 0&&(I=new NT(t,y,w,s),c.push(I)),I}function C(w){if(--w.usedTimes===0){const y=c.indexOf(w);c[y]=c[c.length-1],c.pop(),w.destroy()}}function b(w){l.remove(w)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:D,releaseProgram:C,releaseShaderCache:b,programs:c,dispose:T}}function BT(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function zT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function im(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function rm(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f,d,p,g,_,m){let h=t[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},t[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=_,h.group=m),e++,h}function a(f,d,p,g,_,m){const h=o(f,d,p,g,_,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):n.push(h)}function l(f,d,p,g,_,m){const h=o(f,d,p,g,_,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):n.unshift(h)}function u(f,d){n.length>1&&n.sort(f||zT),i.length>1&&i.sort(d||im),r.length>1&&r.sort(d||im)}function c(){for(let f=e,d=t.length;f<d;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:c,sort:u}}function HT(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new rm,t.set(i,[o])):r>=s.length?(o=new rm,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function VT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new F,color:new Ue};break;case"SpotLight":n={position:new F,direction:new F,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":n={color:new Ue,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function GT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let WT=0;function jT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function XT(t){const e=new VT,n=GT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new F);const r=new F,s=new xt,o=new xt;function a(u){let c=0,f=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,v=0,x=0,M=0,D=0,C=0,b=0;u.sort(jT);for(let w=0,y=u.length;w<y;w++){const I=u[w],W=I.color,V=I.intensity,$=I.distance,N=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=W.r*V,f+=W.g*V,d+=W.b*V;else if(I.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(I.sh.coefficients[U],V);b++}else if(I.isDirectionalLight){const U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,L=n.get(I);L.shadowIntensity=B.intensity,L.shadowBias=B.bias,L.shadowNormalBias=B.normalBias,L.shadowRadius=B.radius,L.shadowMapSize=B.mapSize,i.directionalShadow[p]=L,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=I.shadow.matrix,v++}i.directional[p]=U,p++}else if(I.isSpotLight){const U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(W).multiplyScalar(V),U.distance=$,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,i.spot[_]=U;const B=I.shadow;if(I.map&&(i.spotLightMap[D]=I.map,D++,B.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[_]=B.matrix,I.castShadow){const L=n.get(I);L.shadowIntensity=B.intensity,L.shadowBias=B.bias,L.shadowNormalBias=B.normalBias,L.shadowRadius=B.radius,L.shadowMapSize=B.mapSize,i.spotShadow[_]=L,i.spotShadowMap[_]=N,M++}_++}else if(I.isRectAreaLight){const U=e.get(I);U.color.copy(W).multiplyScalar(V),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=U,m++}else if(I.isPointLight){const U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){const B=I.shadow,L=n.get(I);L.shadowIntensity=B.intensity,L.shadowBias=B.bias,L.shadowNormalBias=B.normalBias,L.shadowRadius=B.radius,L.shadowMapSize=B.mapSize,L.shadowCameraNear=B.camera.near,L.shadowCameraFar=B.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=I.shadow.matrix,x++}i.point[g]=U,g++}else if(I.isHemisphereLight){const U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(V),U.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[h]=U,h++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;const T=i.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==h||T.numDirectionalShadows!==v||T.numPointShadows!==x||T.numSpotShadows!==M||T.numSpotMaps!==D||T.numLightProbes!==b)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+D-C,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=b,T.directionalLength=p,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=h,T.numDirectionalShadows=v,T.numPointShadows=x,T.numSpotShadows=M,T.numSpotMaps=D,T.numLightProbes=b,i.version=WT++)}function l(u,c){let f=0,d=0,p=0,g=0,_=0;const m=c.matrixWorldInverse;for(let h=0,v=u.length;h<v;h++){const x=u[h];if(x.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(x.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function sm(t){const e=new XT(t),n=[],i=[];function r(c){u.camera=c,n.length=0,i.length=0}function s(c){n.push(c)}function o(c){i.push(c)}function a(){e.setup(n)}function l(c){e.setupView(n,c)}const u={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function qT(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new sm(t),e.set(r,[a])):s>=o.length?(a=new sm(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}class YT extends Ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=PS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $T extends Ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const KT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZT=`uniform sampler2D shadow_pass;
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
}`;function QT(t,e,n){let i=new Vh;const r=new je,s=new je,o=new Mt,a=new YT({depthPacking:LS}),l=new $T,u={},c=n.maxTextureSize,f={[Sr]:dn,[dn]:Sr,[yi]:yi},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:KT,fragmentShader:ZT}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Qt;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xv;let h=this.type;this.render=function(C,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=t.getRenderTarget(),y=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),W=t.state;W.setBlending(gr),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const V=h!==Ri&&this.type===Ri,$=h===Ri&&this.type!==Ri;for(let N=0,U=C.length;N<U;N++){const B=C[N],L=B.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);const Y=L.getFrameExtents();if(r.multiply(Y),s.copy(L.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/Y.x),r.x=s.x*Y.x,L.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/Y.y),r.y=s.y*Y.y,L.mapSize.y=s.y)),L.map===null||V===!0||$===!0){const ae=this.type!==Ri?{minFilter:Xn,magFilter:Xn}:{};L.map!==null&&L.map.dispose(),L.map=new ts(r.x,r.y,ae),L.map.texture.name=B.name+".shadowMap",L.camera.updateProjectionMatrix()}t.setRenderTarget(L.map),t.clear();const Z=L.getViewportCount();for(let ae=0;ae<Z;ae++){const Ae=L.getViewport(ae);o.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),W.viewport(o),L.updateMatrices(B,ae),i=L.getFrustum(),M(b,T,L.camera,B,this.type)}L.isPointLightShadow!==!0&&this.type===Ri&&v(L,T),L.needsUpdate=!1}h=this.type,m.needsUpdate=!1,t.setRenderTarget(w,y,I)};function v(C,b){const T=e.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ts(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(b,null,T,d,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(b,null,T,p,_,null)}function x(C,b,T,w){let y=null;const I=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)y=I;else if(y=T.isPointLight===!0?l:a,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const W=y.uuid,V=b.uuid;let $=u[W];$===void 0&&($={},u[W]=$);let N=$[V];N===void 0&&(N=y.clone(),$[V]=N,b.addEventListener("dispose",D)),y=N}if(y.visible=b.visible,y.wireframe=b.wireframe,w===Ri?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:f[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const W=t.properties.get(y);W.light=T}return y}function M(C,b,T,w,y){if(C.visible===!1)return;if(C.layers.test(b.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Ri)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);const V=e.update(C),$=C.material;if(Array.isArray($)){const N=V.groups;for(let U=0,B=N.length;U<B;U++){const L=N[U],Y=$[L.materialIndex];if(Y&&Y.visible){const Z=x(C,Y,w,y);C.onBeforeShadow(t,C,b,T,V,Z,L),t.renderBufferDirect(T,null,V,Z,C,L),C.onAfterShadow(t,C,b,T,V,Z,L)}}}else if($.visible){const N=x(C,$,w,y);C.onBeforeShadow(t,C,b,T,V,N,null),t.renderBufferDirect(T,null,V,N,C,null),C.onAfterShadow(t,C,b,T,V,N,null)}}const W=C.children;for(let V=0,$=W.length;V<$;V++)M(W[V],b,T,w,y)}function D(C){C.target.removeEventListener("dispose",D);for(const T in u){const w=u[T],y=C.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}function JT(t){function e(){let k=!1;const ce=new Mt;let Q=null;const ee=new Mt(0,0,0,0);return{setMask:function(fe){Q!==fe&&!k&&(t.colorMask(fe,fe,fe,fe),Q=fe)},setLocked:function(fe){k=fe},setClear:function(fe,De,at,Ot,Jt){Jt===!0&&(fe*=Ot,De*=Ot,at*=Ot),ce.set(fe,De,at,Ot),ee.equals(ce)===!1&&(t.clearColor(fe,De,at,Ot),ee.copy(ce))},reset:function(){k=!1,Q=null,ee.set(-1,0,0,0)}}}function n(){let k=!1,ce=null,Q=null,ee=null;return{setTest:function(fe){fe?ve(t.DEPTH_TEST):ge(t.DEPTH_TEST)},setMask:function(fe){ce!==fe&&!k&&(t.depthMask(fe),ce=fe)},setFunc:function(fe){if(Q!==fe){switch(fe){case pS:t.depthFunc(t.NEVER);break;case mS:t.depthFunc(t.ALWAYS);break;case gS:t.depthFunc(t.LESS);break;case gc:t.depthFunc(t.LEQUAL);break;case vS:t.depthFunc(t.EQUAL);break;case _S:t.depthFunc(t.GEQUAL);break;case xS:t.depthFunc(t.GREATER);break;case yS:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Q=fe}},setLocked:function(fe){k=fe},setClear:function(fe){ee!==fe&&(t.clearDepth(fe),ee=fe)},reset:function(){k=!1,ce=null,Q=null,ee=null}}}function i(){let k=!1,ce=null,Q=null,ee=null,fe=null,De=null,at=null,Ot=null,Jt=null;return{setTest:function(ut){k||(ut?ve(t.STENCIL_TEST):ge(t.STENCIL_TEST))},setMask:function(ut){ce!==ut&&!k&&(t.stencilMask(ut),ce=ut)},setFunc:function(ut,wi,pi){(Q!==ut||ee!==wi||fe!==pi)&&(t.stencilFunc(ut,wi,pi),Q=ut,ee=wi,fe=pi)},setOp:function(ut,wi,pi){(De!==ut||at!==wi||Ot!==pi)&&(t.stencilOp(ut,wi,pi),De=ut,at=wi,Ot=pi)},setLocked:function(ut){k=ut},setClear:function(ut){Jt!==ut&&(t.clearStencil(ut),Jt=ut)},reset:function(){k=!1,ce=null,Q=null,ee=null,fe=null,De=null,at=null,Ot=null,Jt=null}}}const r=new e,s=new n,o=new i,a=new WeakMap,l=new WeakMap;let u={},c={},f=new WeakMap,d=[],p=null,g=!1,_=null,m=null,h=null,v=null,x=null,M=null,D=null,C=new Ue(0,0,0),b=0,T=!1,w=null,y=null,I=null,W=null,V=null;const $=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,U=0;const B=t.getParameter(t.VERSION);B.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=U>=1):B.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=U>=2);let L=null,Y={};const Z=t.getParameter(t.SCISSOR_BOX),ae=t.getParameter(t.VIEWPORT),Ae=new Mt().fromArray(Z),Qe=new Mt().fromArray(ae);function K(k,ce,Q,ee){const fe=new Uint8Array(4),De=t.createTexture();t.bindTexture(k,De),t.texParameteri(k,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(k,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let at=0;at<Q;at++)k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY?t.texImage3D(ce,0,t.RGBA,1,1,ee,0,t.RGBA,t.UNSIGNED_BYTE,fe):t.texImage2D(ce+at,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,fe);return De}const oe={};oe[t.TEXTURE_2D]=K(t.TEXTURE_2D,t.TEXTURE_2D,1),oe[t.TEXTURE_CUBE_MAP]=K(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[t.TEXTURE_2D_ARRAY]=K(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),oe[t.TEXTURE_3D]=K(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ve(t.DEPTH_TEST),s.setFunc(gc),Je(!1),be(h0),ve(t.CULL_FACE),nt(gr);function ve(k){u[k]!==!0&&(t.enable(k),u[k]=!0)}function ge(k){u[k]!==!1&&(t.disable(k),u[k]=!1)}function Ie(k,ce){return c[k]!==ce?(t.bindFramebuffer(k,ce),c[k]=ce,k===t.DRAW_FRAMEBUFFER&&(c[t.FRAMEBUFFER]=ce),k===t.FRAMEBUFFER&&(c[t.DRAW_FRAMEBUFFER]=ce),!0):!1}function Oe(k,ce){let Q=d,ee=!1;if(k){Q=f.get(ce),Q===void 0&&(Q=[],f.set(ce,Q));const fe=k.textures;if(Q.length!==fe.length||Q[0]!==t.COLOR_ATTACHMENT0){for(let De=0,at=fe.length;De<at;De++)Q[De]=t.COLOR_ATTACHMENT0+De;Q.length=fe.length,ee=!0}}else Q[0]!==t.BACK&&(Q[0]=t.BACK,ee=!0);ee&&t.drawBuffers(Q)}function Ye(k){return p!==k?(t.useProgram(k),p=k,!0):!1}const we={[Br]:t.FUNC_ADD,[Zy]:t.FUNC_SUBTRACT,[Qy]:t.FUNC_REVERSE_SUBTRACT};we[Jy]=t.MIN,we[eS]=t.MAX;const R={[tS]:t.ZERO,[nS]:t.ONE,[iS]:t.SRC_COLOR,[nf]:t.SRC_ALPHA,[cS]:t.SRC_ALPHA_SATURATE,[aS]:t.DST_COLOR,[sS]:t.DST_ALPHA,[rS]:t.ONE_MINUS_SRC_COLOR,[rf]:t.ONE_MINUS_SRC_ALPHA,[lS]:t.ONE_MINUS_DST_COLOR,[oS]:t.ONE_MINUS_DST_ALPHA,[uS]:t.CONSTANT_COLOR,[dS]:t.ONE_MINUS_CONSTANT_COLOR,[fS]:t.CONSTANT_ALPHA,[hS]:t.ONE_MINUS_CONSTANT_ALPHA};function nt(k,ce,Q,ee,fe,De,at,Ot,Jt,ut){if(k===gr){g===!0&&(ge(t.BLEND),g=!1);return}if(g===!1&&(ve(t.BLEND),g=!0),k!==Ky){if(k!==_||ut!==T){if((m!==Br||x!==Br)&&(t.blendEquation(t.FUNC_ADD),m=Br,x=Br),ut)switch(k){case Zs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Bi:t.blendFunc(t.ONE,t.ONE);break;case p0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case m0:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Zs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Bi:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case p0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case m0:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}h=null,v=null,M=null,D=null,C.set(0,0,0),b=0,_=k,T=ut}return}fe=fe||ce,De=De||Q,at=at||ee,(ce!==m||fe!==x)&&(t.blendEquationSeparate(we[ce],we[fe]),m=ce,x=fe),(Q!==h||ee!==v||De!==M||at!==D)&&(t.blendFuncSeparate(R[Q],R[ee],R[De],R[at]),h=Q,v=ee,M=De,D=at),(Ot.equals(C)===!1||Jt!==b)&&(t.blendColor(Ot.r,Ot.g,Ot.b,Jt),C.copy(Ot),b=Jt),_=k,T=!1}function He(k,ce){k.side===yi?ge(t.CULL_FACE):ve(t.CULL_FACE);let Q=k.side===dn;ce&&(Q=!Q),Je(Q),k.blending===Zs&&k.transparent===!1?nt(gr):nt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),r.setMask(k.colorWrite);const ee=k.stencilWrite;o.setTest(ee),ee&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ve(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ve(t.SAMPLE_ALPHA_TO_COVERAGE):ge(t.SAMPLE_ALPHA_TO_COVERAGE)}function Je(k){w!==k&&(k?t.frontFace(t.CW):t.frontFace(t.CCW),w=k)}function be(k){k!==Yy?(ve(t.CULL_FACE),k!==y&&(k===h0?t.cullFace(t.BACK):k===$y?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ge(t.CULL_FACE),y=k}function Ft(k){k!==I&&(N&&t.lineWidth(k),I=k)}function Ve(k,ce,Q){k?(ve(t.POLYGON_OFFSET_FILL),(W!==ce||V!==Q)&&(t.polygonOffset(ce,Q),W=ce,V=Q)):ge(t.POLYGON_OFFSET_FILL)}function Xe(k){k?ve(t.SCISSOR_TEST):ge(t.SCISSOR_TEST)}function P(k){k===void 0&&(k=t.TEXTURE0+$-1),L!==k&&(t.activeTexture(k),L=k)}function S(k,ce,Q){Q===void 0&&(L===null?Q=t.TEXTURE0+$-1:Q=L);let ee=Y[Q];ee===void 0&&(ee={type:void 0,texture:void 0},Y[Q]=ee),(ee.type!==k||ee.texture!==ce)&&(L!==Q&&(t.activeTexture(Q),L=Q),t.bindTexture(k,ce||oe[k]),ee.type=k,ee.texture=ce)}function q(){const k=Y[L];k!==void 0&&k.type!==void 0&&(t.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function te(){try{t.compressedTexImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{t.compressedTexImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{t.texSubImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{t.texSubImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $e(){try{t.texStorage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{t.texStorage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{t.texImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{t.texImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(k){Ae.equals(k)===!1&&(t.scissor(k.x,k.y,k.z,k.w),Ae.copy(k))}function Me(k){Qe.equals(k)===!1&&(t.viewport(k.x,k.y,k.z,k.w),Qe.copy(k))}function We(k,ce){let Q=l.get(ce);Q===void 0&&(Q=new WeakMap,l.set(ce,Q));let ee=Q.get(k);ee===void 0&&(ee=t.getUniformBlockIndex(ce,k.name),Q.set(k,ee))}function et(k,ce){const ee=l.get(ce).get(k);a.get(ce)!==ee&&(t.uniformBlockBinding(ce,ee,k.__bindingPointIndex),a.set(ce,ee))}function Tt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},L=null,Y={},c={},f=new WeakMap,d=[],p=null,g=!1,_=null,m=null,h=null,v=null,x=null,M=null,D=null,C=new Ue(0,0,0),b=0,T=!1,w=null,y=null,I=null,W=null,V=null,Ae.set(0,0,t.canvas.width,t.canvas.height),Qe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ve,disable:ge,bindFramebuffer:Ie,drawBuffers:Oe,useProgram:Ye,setBlending:nt,setMaterial:He,setFlipSided:Je,setCullFace:be,setLineWidth:Ft,setPolygonOffset:Ve,setScissorTest:Xe,activeTexture:P,bindTexture:S,unbindTexture:q,compressedTexImage2D:te,compressedTexImage3D:ie,texImage2D:ye,texImage3D:st,updateUBOMapping:We,uniformBlockBinding:et,texStorage2D:$e,texStorage3D:le,texSubImage2D:ne,texSubImage3D:Pe,compressedTexSubImage2D:me,compressedTexSubImage3D:Se,scissor:ke,viewport:Me,reset:Tt}}function om(t,e,n,i){const r=eA(i);switch(n){case e_:return t*e;case n_:return t*e;case i_:return t*e*2;case r_:return t*e/r.components*r.byteLength;case Fh:return t*e/r.components*r.byteLength;case s_:return t*e*2/r.components*r.byteLength;case Oh:return t*e*2/r.components*r.byteLength;case t_:return t*e*3/r.components*r.byteLength;case li:return t*e*4/r.components*r.byteLength;case kh:return t*e*4/r.components*r.byteLength;case zl:case Hl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Gl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case cf:case df:return Math.max(t,16)*Math.max(e,8)/4;case lf:case uf:return Math.max(t,8)*Math.max(e,8)/2;case ff:case hf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case pf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case mf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case gf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case vf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case _f:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case xf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case yf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Sf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Mf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case wf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Tf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Af:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case bf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Cf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Rf:case Pf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case o_:case Lf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case If:case Df:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function eA(t){switch(t){case ji:case Zv:return{byteLength:1,components:1};case Ea:case Qv:case La:return{byteLength:2,components:1};case Nh:case Uh:return{byteLength:2,components:4};case es:case Dh:case Ni:return{byteLength:4,components:1};case Jv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function tA(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new je,c=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return p?new OffscreenCanvas(P,S):Mc("canvas")}function _(P,S,q){let te=1;const ie=Xe(P);if((ie.width>q||ie.height>q)&&(te=q/Math.max(ie.width,ie.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ne=Math.floor(te*ie.width),Pe=Math.floor(te*ie.height);f===void 0&&(f=g(ne,Pe));const me=S?g(ne,Pe):f;return me.width=ne,me.height=Pe,me.getContext("2d").drawImage(P,0,0,ne,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ne+"x"+Pe+")."),me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function m(P){return P.generateMipmaps&&P.minFilter!==Xn&&P.minFilter!==si}function h(P){t.generateMipmap(P)}function v(P,S,q,te,ie=!1){if(P!==null){if(t[P]!==void 0)return t[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=S;if(S===t.RED&&(q===t.FLOAT&&(ne=t.R32F),q===t.HALF_FLOAT&&(ne=t.R16F),q===t.UNSIGNED_BYTE&&(ne=t.R8)),S===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(ne=t.R8UI),q===t.UNSIGNED_SHORT&&(ne=t.R16UI),q===t.UNSIGNED_INT&&(ne=t.R32UI),q===t.BYTE&&(ne=t.R8I),q===t.SHORT&&(ne=t.R16I),q===t.INT&&(ne=t.R32I)),S===t.RG&&(q===t.FLOAT&&(ne=t.RG32F),q===t.HALF_FLOAT&&(ne=t.RG16F),q===t.UNSIGNED_BYTE&&(ne=t.RG8)),S===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(ne=t.RG8UI),q===t.UNSIGNED_SHORT&&(ne=t.RG16UI),q===t.UNSIGNED_INT&&(ne=t.RG32UI),q===t.BYTE&&(ne=t.RG8I),q===t.SHORT&&(ne=t.RG16I),q===t.INT&&(ne=t.RG32I)),S===t.RGB&&q===t.UNSIGNED_INT_5_9_9_9_REV&&(ne=t.RGB9_E5),S===t.RGBA){const Pe=ie?_c:pt.getTransfer(te);q===t.FLOAT&&(ne=t.RGBA32F),q===t.HALF_FLOAT&&(ne=t.RGBA16F),q===t.UNSIGNED_BYTE&&(ne=Pe===St?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT_4_4_4_4&&(ne=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(ne=t.RGB5_A1)}return(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(P,S){let q;return P?S===null||S===es||S===po?q=t.DEPTH24_STENCIL8:S===Ni?q=t.DEPTH32F_STENCIL8:S===Ea&&(q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===es||S===po?q=t.DEPTH_COMPONENT24:S===Ni?q=t.DEPTH_COMPONENT32F:S===Ea&&(q=t.DEPTH_COMPONENT16),q}function M(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xn&&P.minFilter!==si?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function D(P){const S=P.target;S.removeEventListener("dispose",D),b(S),S.isVideoTexture&&c.delete(S)}function C(P){const S=P.target;S.removeEventListener("dispose",C),w(S)}function b(P){const S=i.get(P);if(S.__webglInit===void 0)return;const q=P.source,te=d.get(q);if(te){const ie=te[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&T(P),Object.keys(te).length===0&&d.delete(q)}i.remove(P)}function T(P){const S=i.get(P);t.deleteTexture(S.__webglTexture);const q=P.source,te=d.get(q);delete te[S.__cacheKey],o.memory.textures--}function w(P){const S=i.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let ie=0;ie<S.__webglFramebuffer[te].length;ie++)t.deleteFramebuffer(S.__webglFramebuffer[te][ie]);else t.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)t.deleteFramebuffer(S.__webglFramebuffer[te]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const q=P.textures;for(let te=0,ie=q.length;te<ie;te++){const ne=i.get(q[te]);ne.__webglTexture&&(t.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(q[te])}i.remove(P)}let y=0;function I(){y=0}function W(){const P=y;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),y+=1,P}function V(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function $(P,S){const q=i.get(P);if(P.isVideoTexture&&Ft(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){const te=P.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(q,P,S);return}}n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+S)}function N(P,S){const q=i.get(P);if(P.version>0&&q.__version!==P.version){Qe(q,P,S);return}n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+S)}function U(P,S){const q=i.get(P);if(P.version>0&&q.__version!==P.version){Qe(q,P,S);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+S)}function B(P,S){const q=i.get(P);if(P.version>0&&q.__version!==P.version){K(q,P,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+S)}const L={[vc]:t.REPEAT,[Wr]:t.CLAMP_TO_EDGE,[af]:t.MIRRORED_REPEAT},Y={[Xn]:t.NEAREST,[RS]:t.NEAREST_MIPMAP_NEAREST,[Ja]:t.NEAREST_MIPMAP_LINEAR,[si]:t.LINEAR,[Ru]:t.LINEAR_MIPMAP_NEAREST,[jr]:t.LINEAR_MIPMAP_LINEAR},Z={[DS]:t.NEVER,[BS]:t.ALWAYS,[NS]:t.LESS,[l_]:t.LEQUAL,[US]:t.EQUAL,[kS]:t.GEQUAL,[FS]:t.GREATER,[OS]:t.NOTEQUAL};function ae(P,S){if(S.type===Ni&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===si||S.magFilter===Ru||S.magFilter===Ja||S.magFilter===jr||S.minFilter===si||S.minFilter===Ru||S.minFilter===Ja||S.minFilter===jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,L[S.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,L[S.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,L[S.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,Y[S.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,Y[S.minFilter]),S.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Z[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Xn||S.minFilter!==Ja&&S.minFilter!==jr||S.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ae(P,S){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",D));const te=S.source;let ie=d.get(te);ie===void 0&&(ie={},d.set(te,ie));const ne=V(S);if(ne!==P.__cacheKey){ie[ne]===void 0&&(ie[ne]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ie[ne].usedTimes++;const Pe=ie[P.__cacheKey];Pe!==void 0&&(ie[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&T(S)),P.__cacheKey=ne,P.__webglTexture=ie[ne].texture}return q}function Qe(P,S,q){let te=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=t.TEXTURE_3D);const ie=Ae(P,S),ne=S.source;n.bindTexture(te,P.__webglTexture,t.TEXTURE0+q);const Pe=i.get(ne);if(ne.version!==Pe.__version||ie===!0){n.activeTexture(t.TEXTURE0+q);const me=pt.getPrimaries(pt.workingColorSpace),Se=S.colorSpace===sr?null:pt.getPrimaries(S.colorSpace),$e=S.colorSpace===sr||me===Se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let le=_(S.image,!1,r.maxTextureSize);le=Ve(S,le);const ye=s.convert(S.format,S.colorSpace),st=s.convert(S.type);let ke=v(S.internalFormat,ye,st,S.colorSpace,S.isVideoTexture);ae(te,S);let Me;const We=S.mipmaps,et=S.isVideoTexture!==!0,Tt=Pe.__version===void 0||ie===!0,k=ne.dataReady,ce=M(S,le);if(S.isDepthTexture)ke=x(S.format===mo,S.type),Tt&&(et?n.texStorage2D(t.TEXTURE_2D,1,ke,le.width,le.height):n.texImage2D(t.TEXTURE_2D,0,ke,le.width,le.height,0,ye,st,null));else if(S.isDataTexture)if(We.length>0){et&&Tt&&n.texStorage2D(t.TEXTURE_2D,ce,ke,We[0].width,We[0].height);for(let Q=0,ee=We.length;Q<ee;Q++)Me=We[Q],et?k&&n.texSubImage2D(t.TEXTURE_2D,Q,0,0,Me.width,Me.height,ye,st,Me.data):n.texImage2D(t.TEXTURE_2D,Q,ke,Me.width,Me.height,0,ye,st,Me.data);S.generateMipmaps=!1}else et?(Tt&&n.texStorage2D(t.TEXTURE_2D,ce,ke,le.width,le.height),k&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,le.width,le.height,ye,st,le.data)):n.texImage2D(t.TEXTURE_2D,0,ke,le.width,le.height,0,ye,st,le.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){et&&Tt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,ke,We[0].width,We[0].height,le.depth);for(let Q=0,ee=We.length;Q<ee;Q++)if(Me=We[Q],S.format!==li)if(ye!==null)if(et){if(k)if(S.layerUpdates.size>0){const fe=om(Me.width,Me.height,S.format,S.type);for(const De of S.layerUpdates){const at=Me.data.subarray(De*fe/Me.data.BYTES_PER_ELEMENT,(De+1)*fe/Me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,De,Me.width,Me.height,1,ye,at,0,0)}S.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,0,Me.width,Me.height,le.depth,ye,Me.data,0,0)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Q,ke,Me.width,Me.height,le.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?k&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,0,Me.width,Me.height,le.depth,ye,st,Me.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Q,ke,Me.width,Me.height,le.depth,0,ye,st,Me.data)}else{et&&Tt&&n.texStorage2D(t.TEXTURE_2D,ce,ke,We[0].width,We[0].height);for(let Q=0,ee=We.length;Q<ee;Q++)Me=We[Q],S.format!==li?ye!==null?et?k&&n.compressedTexSubImage2D(t.TEXTURE_2D,Q,0,0,Me.width,Me.height,ye,Me.data):n.compressedTexImage2D(t.TEXTURE_2D,Q,ke,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?k&&n.texSubImage2D(t.TEXTURE_2D,Q,0,0,Me.width,Me.height,ye,st,Me.data):n.texImage2D(t.TEXTURE_2D,Q,ke,Me.width,Me.height,0,ye,st,Me.data)}else if(S.isDataArrayTexture)if(et){if(Tt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,ke,le.width,le.height,le.depth),k)if(S.layerUpdates.size>0){const Q=om(le.width,le.height,S.format,S.type);for(const ee of S.layerUpdates){const fe=le.data.subarray(ee*Q/le.data.BYTES_PER_ELEMENT,(ee+1)*Q/le.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ee,le.width,le.height,1,ye,st,fe)}S.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ye,st,le.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ke,le.width,le.height,le.depth,0,ye,st,le.data);else if(S.isData3DTexture)et?(Tt&&n.texStorage3D(t.TEXTURE_3D,ce,ke,le.width,le.height,le.depth),k&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ye,st,le.data)):n.texImage3D(t.TEXTURE_3D,0,ke,le.width,le.height,le.depth,0,ye,st,le.data);else if(S.isFramebufferTexture){if(Tt)if(et)n.texStorage2D(t.TEXTURE_2D,ce,ke,le.width,le.height);else{let Q=le.width,ee=le.height;for(let fe=0;fe<ce;fe++)n.texImage2D(t.TEXTURE_2D,fe,ke,Q,ee,0,ye,st,null),Q>>=1,ee>>=1}}else if(We.length>0){if(et&&Tt){const Q=Xe(We[0]);n.texStorage2D(t.TEXTURE_2D,ce,ke,Q.width,Q.height)}for(let Q=0,ee=We.length;Q<ee;Q++)Me=We[Q],et?k&&n.texSubImage2D(t.TEXTURE_2D,Q,0,0,ye,st,Me):n.texImage2D(t.TEXTURE_2D,Q,ke,ye,st,Me);S.generateMipmaps=!1}else if(et){if(Tt){const Q=Xe(le);n.texStorage2D(t.TEXTURE_2D,ce,ke,Q.width,Q.height)}k&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye,st,le)}else n.texImage2D(t.TEXTURE_2D,0,ke,ye,st,le);m(S)&&h(te),Pe.__version=ne.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function K(P,S,q){if(S.image.length!==6)return;const te=Ae(P,S),ie=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+q);const ne=i.get(ie);if(ie.version!==ne.__version||te===!0){n.activeTexture(t.TEXTURE0+q);const Pe=pt.getPrimaries(pt.workingColorSpace),me=S.colorSpace===sr?null:pt.getPrimaries(S.colorSpace),Se=S.colorSpace===sr||Pe===me?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const $e=S.isCompressedTexture||S.image[0].isCompressedTexture,le=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let ee=0;ee<6;ee++)!$e&&!le?ye[ee]=_(S.image[ee],!0,r.maxCubemapSize):ye[ee]=le?S.image[ee].image:S.image[ee],ye[ee]=Ve(S,ye[ee]);const st=ye[0],ke=s.convert(S.format,S.colorSpace),Me=s.convert(S.type),We=v(S.internalFormat,ke,Me,S.colorSpace),et=S.isVideoTexture!==!0,Tt=ne.__version===void 0||te===!0,k=ie.dataReady;let ce=M(S,st);ae(t.TEXTURE_CUBE_MAP,S);let Q;if($e){et&&Tt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ce,We,st.width,st.height);for(let ee=0;ee<6;ee++){Q=ye[ee].mipmaps;for(let fe=0;fe<Q.length;fe++){const De=Q[fe];S.format!==li?ke!==null?et?k&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe,0,0,De.width,De.height,ke,De.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe,We,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?k&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe,0,0,De.width,De.height,ke,Me,De.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe,We,De.width,De.height,0,ke,Me,De.data)}}}else{if(Q=S.mipmaps,et&&Tt){Q.length>0&&ce++;const ee=Xe(ye[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ce,We,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(le){et?k&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye[ee].width,ye[ee].height,ke,Me,ye[ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,We,ye[ee].width,ye[ee].height,0,ke,Me,ye[ee].data);for(let fe=0;fe<Q.length;fe++){const at=Q[fe].image[ee].image;et?k&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe+1,0,0,at.width,at.height,ke,Me,at.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe+1,We,at.width,at.height,0,ke,Me,at.data)}}else{et?k&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke,Me,ye[ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,We,ke,Me,ye[ee]);for(let fe=0;fe<Q.length;fe++){const De=Q[fe];et?k&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe+1,0,0,ke,Me,De.image[ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe+1,We,ke,Me,De.image[ee])}}}m(S)&&h(t.TEXTURE_CUBE_MAP),ne.__version=ie.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function oe(P,S,q,te,ie,ne){const Pe=s.convert(q.format,q.colorSpace),me=s.convert(q.type),Se=v(q.internalFormat,Pe,me,q.colorSpace);if(!i.get(S).__hasExternalTextures){const le=Math.max(1,S.width>>ne),ye=Math.max(1,S.height>>ne);ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY?n.texImage3D(ie,ne,Se,le,ye,S.depth,0,Pe,me,null):n.texImage2D(ie,ne,Se,le,ye,0,Pe,me,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),be(S)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,ie,i.get(q).__webglTexture,0,Je(S)):(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,ie,i.get(q).__webglTexture,ne),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ve(P,S,q){if(t.bindRenderbuffer(t.RENDERBUFFER,P),S.depthBuffer){const te=S.depthTexture,ie=te&&te.isDepthTexture?te.type:null,ne=x(S.stencilBuffer,ie),Pe=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=Je(S);be(S)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,me,ne,S.width,S.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,me,ne,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,ne,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Pe,t.RENDERBUFFER,P)}else{const te=S.textures;for(let ie=0;ie<te.length;ie++){const ne=te[ie],Pe=s.convert(ne.format,ne.colorSpace),me=s.convert(ne.type),Se=v(ne.internalFormat,Pe,me,ne.colorSpace),$e=Je(S);q&&be(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,$e,Se,S.width,S.height):be(S)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$e,Se,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,Se,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ge(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);const te=i.get(S.depthTexture).__webglTexture,ie=Je(S);if(S.depthTexture.format===Qs)be(S)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0);else if(S.depthTexture.format===mo)be(S)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ie(P){const S=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const te=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){const ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",ie)};te.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=te}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ge(S.__webglFramebuffer,P)}else if(q){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=t.createRenderbuffer(),ve(S.__webglDepthbuffer[te],P,!1);else{const ie=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,ne),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,ne)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),ve(S.__webglDepthbuffer,P,!1);else{const te=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,ie)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Oe(P,S,q){const te=i.get(P);S!==void 0&&oe(te.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&Ie(P)}function Ye(P){const S=P.texture,q=i.get(P),te=i.get(S);P.addEventListener("dispose",C);const ie=P.textures,ne=P.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=S.version,o.memory.textures++),ne){q.__webglFramebuffer=[];for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[me]=[];for(let Se=0;Se<S.mipmaps.length;Se++)q.__webglFramebuffer[me][Se]=t.createFramebuffer()}else q.__webglFramebuffer[me]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let me=0;me<S.mipmaps.length;me++)q.__webglFramebuffer[me]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(Pe)for(let me=0,Se=ie.length;me<Se;me++){const $e=i.get(ie[me]);$e.__webglTexture===void 0&&($e.__webglTexture=t.createTexture(),o.memory.textures++)}if(P.samples>0&&be(P)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let me=0;me<ie.length;me++){const Se=ie[me];q.__webglColorRenderbuffer[me]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[me]);const $e=s.convert(Se.format,Se.colorSpace),le=s.convert(Se.type),ye=v(Se.internalFormat,$e,le,Se.colorSpace,P.isXRRenderTarget===!0),st=Je(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,st,ye,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,q.__webglColorRenderbuffer[me])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),ve(q.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ne){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),ae(t.TEXTURE_CUBE_MAP,S);for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)oe(q.__webglFramebuffer[me][Se],P,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,Se);else oe(q.__webglFramebuffer[me],P,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(S)&&h(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pe){for(let me=0,Se=ie.length;me<Se;me++){const $e=ie[me],le=i.get($e);n.bindTexture(t.TEXTURE_2D,le.__webglTexture),ae(t.TEXTURE_2D,$e),oe(q.__webglFramebuffer,P,$e,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,0),m($e)&&h(t.TEXTURE_2D)}n.unbindTexture()}else{let me=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(me,te.__webglTexture),ae(me,S),S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)oe(q.__webglFramebuffer[Se],P,S,t.COLOR_ATTACHMENT0,me,Se);else oe(q.__webglFramebuffer,P,S,t.COLOR_ATTACHMENT0,me,0);m(S)&&h(me),n.unbindTexture()}P.depthBuffer&&Ie(P)}function we(P){const S=P.textures;for(let q=0,te=S.length;q<te;q++){const ie=S[q];if(m(ie)){const ne=P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,Pe=i.get(ie).__webglTexture;n.bindTexture(ne,Pe),h(ne),n.unbindTexture()}}}const R=[],nt=[];function He(P){if(P.samples>0){if(be(P)===!1){const S=P.textures,q=P.width,te=P.height;let ie=t.COLOR_BUFFER_BIT;const ne=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Pe=i.get(P),me=S.length>1;if(me)for(let Se=0;Se<S.length;Se++)n.bindFramebuffer(t.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=t.STENCIL_BUFFER_BIT)),me){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);const $e=i.get(S[Se]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,$e,0)}t.blitFramebuffer(0,0,q,te,0,0,q,te,ie,t.NEAREST),l===!0&&(R.length=0,nt.length=0,R.push(t.COLOR_ATTACHMENT0+Se),P.depthBuffer&&P.resolveDepthBuffer===!1&&(R.push(ne),nt.push(ne),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,nt)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,R))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),me)for(let Se=0;Se<S.length;Se++){n.bindFramebuffer(t.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);const $e=i.get(S[Se]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,$e,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function Je(P){return Math.min(r.maxSamples,P.samples)}function be(P){const S=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ft(P){const S=o.render.frame;c.get(P)!==S&&(c.set(P,S),P.update())}function Ve(P,S){const q=P.colorSpace,te=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Tr&&q!==sr&&(pt.getTransfer(q)===St?(te!==li||ie!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function Xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=W,this.resetTextureUnits=I,this.setTexture2D=$,this.setTexture2DArray=N,this.setTexture3D=U,this.setTextureCube=B,this.rebindTextures=Oe,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=be}function nA(t,e){function n(i,r=sr){let s;const o=pt.getTransfer(r);if(i===ji)return t.UNSIGNED_BYTE;if(i===Nh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Jv)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Zv)return t.BYTE;if(i===Qv)return t.SHORT;if(i===Ea)return t.UNSIGNED_SHORT;if(i===Dh)return t.INT;if(i===es)return t.UNSIGNED_INT;if(i===Ni)return t.FLOAT;if(i===La)return t.HALF_FLOAT;if(i===e_)return t.ALPHA;if(i===t_)return t.RGB;if(i===li)return t.RGBA;if(i===n_)return t.LUMINANCE;if(i===i_)return t.LUMINANCE_ALPHA;if(i===Qs)return t.DEPTH_COMPONENT;if(i===mo)return t.DEPTH_STENCIL;if(i===r_)return t.RED;if(i===Fh)return t.RED_INTEGER;if(i===s_)return t.RG;if(i===Oh)return t.RG_INTEGER;if(i===kh)return t.RGBA_INTEGER;if(i===zl||i===Hl||i===Vl||i===Gl)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lf||i===cf||i===uf||i===df)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===df)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ff||i===hf||i===pf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ff||i===hf)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mf||i===gf||i===vf||i===_f||i===xf||i===yf||i===Sf||i===Mf||i===wf||i===Ef||i===Tf||i===Af||i===bf||i===Cf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===mf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_f)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ef)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Af)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cf)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Rf||i===Pf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wl)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===o_||i===Lf||i===If||i===Df)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Wl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Lf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===If)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Df)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class iA extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class gt extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rA={type:"move"};class ed{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const m=n.getJointPose(_,i),h=this._getHandJoint(u,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=c.position.distanceTo(f.position),p=.02,g=.005;u.inputState.pinching&&d>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rA)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const sA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oA=`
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

}`;class aA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new _n,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new hi({vertexShader:sA,fragmentShader:oA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new re(new ot(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lA extends So{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,f=null,d=null,p=null,g=null;const _=new aA,m=n.getContextAttributes();let h=null,v=null;const x=[],M=[],D=new je;let C=null;const b=new In;b.layers.enable(1),b.viewport=new Mt;const T=new In;T.layers.enable(2),T.viewport=new Mt;const w=[b,T],y=new iA;y.layers.enable(1),y.layers.enable(2);let I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=x[K];return oe===void 0&&(oe=new ed,x[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=x[K];return oe===void 0&&(oe=new ed,x[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=x[K];return oe===void 0&&(oe=new ed,x[K]=oe),oe.getHandSpace()};function V(K){const oe=M.indexOf(K.inputSource);if(oe===-1)return;const ve=x[oe];ve!==void 0&&(ve.update(K.inputSource,K.frame,u||o),ve.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",N);for(let K=0;K<x.length;K++){const oe=M[K];oe!==null&&(M[K]=null,x[K].disconnect(oe))}I=null,W=null,_.reset(),e.setRenderTarget(h),p=null,d=null,f=null,r=null,v=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",$),r.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await n.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){const oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ts(p.framebufferWidth,p.framebufferHeight,{format:li,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,ve=null,ge=null;m.depth&&(ge=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,oe=m.stencil?mo:Qs,ve=m.stencil?po:es);const Ie={colorFormat:n.RGBA8,depthFormat:ge,scaleFactor:s};f=new XRWebGLBinding(r,n),d=f.createProjectionLayer(Ie),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ts(d.textureWidth,d.textureHeight,{format:li,type:ji,depthTexture:new M_(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Qe.setContext(r),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(K){for(let oe=0;oe<K.removed.length;oe++){const ve=K.removed[oe],ge=M.indexOf(ve);ge>=0&&(M[ge]=null,x[ge].disconnect(ve))}for(let oe=0;oe<K.added.length;oe++){const ve=K.added[oe];let ge=M.indexOf(ve);if(ge===-1){for(let Oe=0;Oe<x.length;Oe++)if(Oe>=M.length){M.push(ve),ge=Oe;break}else if(M[Oe]===null){M[Oe]=ve,ge=Oe;break}if(ge===-1)break}const Ie=x[ge];Ie&&Ie.connect(ve)}}const U=new F,B=new F;function L(K,oe,ve){U.setFromMatrixPosition(oe.matrixWorld),B.setFromMatrixPosition(ve.matrixWorld);const ge=U.distanceTo(B),Ie=oe.projectionMatrix.elements,Oe=ve.projectionMatrix.elements,Ye=Ie[14]/(Ie[10]-1),we=Ie[14]/(Ie[10]+1),R=(Ie[9]+1)/Ie[5],nt=(Ie[9]-1)/Ie[5],He=(Ie[8]-1)/Ie[0],Je=(Oe[8]+1)/Oe[0],be=Ye*He,Ft=Ye*Je,Ve=ge/(-He+Je),Xe=Ve*-He;if(oe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Xe),K.translateZ(Ve),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ie[10]===-1)K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const P=Ye+Ve,S=we+Ve,q=be-Xe,te=Ft+(ge-Xe),ie=R*we/S*P,ne=nt*we/S*P;K.projectionMatrix.makePerspective(q,te,ie,ne,P,S),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Y(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let oe=K.near,ve=K.far;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),y.near=T.near=b.near=oe,y.far=T.far=b.far=ve,(I!==y.near||W!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,W=y.far);const ge=K.parent,Ie=y.cameras;Y(y,ge);for(let Oe=0;Oe<Ie.length;Oe++)Y(Ie[Oe],ge);Ie.length===2?L(y,b,T):y.projectionMatrix.copy(b.projectionMatrix),Z(K,y,ge)};function Z(K,oe,ve){ve===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ta*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ae=null;function Ae(K,oe){if(c=oe.getViewerPose(u||o),g=oe,c!==null){const ve=c.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ge=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,ge=!0);for(let Oe=0;Oe<ve.length;Oe++){const Ye=ve[Oe];let we=null;if(p!==null)we=p.getViewport(Ye);else{const nt=f.getViewSubImage(d,Ye);we=nt.viewport,Oe===0&&(e.setRenderTargetTextures(v,nt.colorTexture,d.ignoreDepthValues?void 0:nt.depthStencilTexture),e.setRenderTarget(v))}let R=w[Oe];R===void 0&&(R=new In,R.layers.enable(Oe),R.viewport=new Mt,w[Oe]=R),R.matrix.fromArray(Ye.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(Ye.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(we.x,we.y,we.width,we.height),Oe===0&&(y.matrix.copy(R.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ge===!0&&y.cameras.push(R)}const Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){const Oe=f.getDepthInformation(ve[0]);Oe&&Oe.isValid&&Oe.texture&&_.init(e,Oe,r.renderState)}}for(let ve=0;ve<x.length;ve++){const ge=M[ve],Ie=x[ve];ge!==null&&Ie!==void 0&&Ie.update(ge,oe,u||o)}ae&&ae(K,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}const Qe=new y_;Qe.setAnimationLoop(Ae),this.setAnimationLoop=function(K){ae=K},this.dispose=function(){}}}const Dr=new fi,cA=new xt;function uA(t,e){function n(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,g_(t)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,v,x,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),c(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),_(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,v,x):h.isSpriteMaterial?u(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,n(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===dn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,n(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===dn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,n(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,n(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const v=e.get(h),x=v.envMap,M=v.envMapRotation;x&&(m.envMap.value=x,Dr.copy(M),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),m.envMapRotation.value.setFromMatrix4(cA.makeRotationFromEuler(Dr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,v,x){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*v,m.scale.value=x*.5,h.map&&(m.map.value=h.map,n(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,v){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===dn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const v=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function dA(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const M=x.program;i.uniformBlockBinding(v,M)}function u(v,x){let M=r[v.id];M===void 0&&(g(v),M=c(v),r[v.id]=M,v.addEventListener("dispose",m));const D=x.program;i.updateUBOMapping(v,D);const C=e.render.frame;s[v.id]!==C&&(d(v),s[v.id]=C)}function c(v){const x=f();v.__bindingPointIndex=x;const M=t.createBuffer(),D=v.__size,C=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,D,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,x,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const x=r[v.id],M=v.uniforms,D=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let C=0,b=M.length;C<b;C++){const T=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,y=T.length;w<y;w++){const I=T[w];if(p(I,C,w,D)===!0){const W=I.__offset,V=Array.isArray(I.value)?I.value:[I.value];let $=0;for(let N=0;N<V.length;N++){const U=V[N],B=_(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,t.bufferSubData(t.UNIFORM_BUFFER,W+$,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,$),$+=B.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,W,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(v,x,M,D){const C=v.value,b=x+"_"+M;if(D[b]===void 0)return typeof C=="number"||typeof C=="boolean"?D[b]=C:D[b]=C.clone(),!0;{const T=D[b];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return D[b]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function g(v){const x=v.uniforms;let M=0;const D=16;for(let b=0,T=x.length;b<T;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let y=0,I=w.length;y<I;y++){const W=w[y],V=Array.isArray(W.value)?W.value:[W.value];for(let $=0,N=V.length;$<N;$++){const U=V[$],B=_(U),L=M%D,Y=L%B.boundary,Z=L+Y;M+=Y,Z!==0&&D-Z<B.storage&&(M+=D-Z),W.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=B.storage}}}const C=M%D;return C>0&&(M+=D-C),v.__size=M,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(const v in r)t.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:u,dispose:h}}class fA{constructor(e={}){const{canvas:n=iM(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const h=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ln,this.toneMapping=vr,this.toneMappingExposure=1;const x=this;let M=!1,D=0,C=0,b=null,T=-1,w=null;const y=new Mt,I=new Mt;let W=null;const V=new Ue(0);let $=0,N=n.width,U=n.height,B=1,L=null,Y=null;const Z=new Mt(0,0,N,U),ae=new Mt(0,0,N,U);let Ae=!1;const Qe=new Vh;let K=!1,oe=!1;const ve=new xt,ge=new F,Ie=new Mt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function we(){return b===null?B:1}let R=i;function nt(E,z){return n.getContext(E,z)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Ih}`),n.addEventListener("webglcontextlost",Q,!1),n.addEventListener("webglcontextrestored",ee,!1),n.addEventListener("webglcontextcreationerror",fe,!1),R===null){const z="webgl2";if(R=nt(z,E),R===null)throw nt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let He,Je,be,Ft,Ve,Xe,P,S,q,te,ie,ne,Pe,me,Se,$e,le,ye,st,ke,Me,We,et,Tt;function k(){He=new _E(R),He.init(),We=new nA(R,He),Je=new fE(R,He,e,We),be=new JT(R),Ft=new SE(R),Ve=new BT,Xe=new tA(R,He,be,Ve,Je,We,Ft),P=new pE(x),S=new vE(x),q=new CM(R),et=new uE(R,q),te=new xE(R,q,Ft,et),ie=new wE(R,te,q,Ft),st=new ME(R,Je,Xe),$e=new hE(Ve),ne=new kT(x,P,S,He,Je,et,$e),Pe=new uA(x,Ve),me=new HT,Se=new qT(He),ye=new cE(x,P,S,be,ie,d,l),le=new QT(x,ie,Je),Tt=new dA(R,Ft,Je,be),ke=new dE(R,He,Ft),Me=new yE(R,He,Ft),Ft.programs=ne.programs,x.capabilities=Je,x.extensions=He,x.properties=Ve,x.renderLists=me,x.shadowMap=le,x.state=be,x.info=Ft}k();const ce=new lA(x,R);this.xr=ce,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const E=He.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=He.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(N,U,!1))},this.getSize=function(E){return E.set(N,U)},this.setSize=function(E,z,j=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,U=z,n.width=Math.floor(E*B),n.height=Math.floor(z*B),j===!0&&(n.style.width=E+"px",n.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(N*B,U*B).floor()},this.setDrawingBufferSize=function(E,z,j){N=E,U=z,B=j,n.width=Math.floor(E*j),n.height=Math.floor(z*j),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(y)},this.getViewport=function(E){return E.copy(Z)},this.setViewport=function(E,z,j,X){E.isVector4?Z.set(E.x,E.y,E.z,E.w):Z.set(E,z,j,X),be.viewport(y.copy(Z).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(ae)},this.setScissor=function(E,z,j,X){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,z,j,X),be.scissor(I.copy(ae).multiplyScalar(B).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(E){be.setScissorTest(Ae=E)},this.setOpaqueSort=function(E){L=E},this.setTransparentSort=function(E){Y=E},this.getClearColor=function(E){return E.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor.apply(ye,arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha.apply(ye,arguments)},this.clear=function(E=!0,z=!0,j=!0){let X=0;if(E){let H=!1;if(b!==null){const ue=b.texture.format;H=ue===kh||ue===Oh||ue===Fh}if(H){const ue=b.texture.type,_e=ue===ji||ue===es||ue===Ea||ue===po||ue===Nh||ue===Uh,Ee=ye.getClearColor(),Te=ye.getClearAlpha(),Ne=Ee.r,Fe=Ee.g,Ce=Ee.b;_e?(p[0]=Ne,p[1]=Fe,p[2]=Ce,p[3]=Te,R.clearBufferuiv(R.COLOR,0,p)):(g[0]=Ne,g[1]=Fe,g[2]=Ce,g[3]=Te,R.clearBufferiv(R.COLOR,0,g))}else X|=R.COLOR_BUFFER_BIT}z&&(X|=R.DEPTH_BUFFER_BIT),j&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Q,!1),n.removeEventListener("webglcontextrestored",ee,!1),n.removeEventListener("webglcontextcreationerror",fe,!1),me.dispose(),Se.dispose(),Ve.dispose(),P.dispose(),S.dispose(),ie.dispose(),et.dispose(),Tt.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",pi),ce.removeEventListener("sessionend",Yh),br.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ee(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const E=Ft.autoReset,z=le.enabled,j=le.autoUpdate,X=le.needsUpdate,H=le.type;k(),Ft.autoReset=E,le.enabled=z,le.autoUpdate=j,le.needsUpdate=X,le.type=H}function fe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function De(E){const z=E.target;z.removeEventListener("dispose",De),at(z)}function at(E){Ot(E),Ve.remove(E)}function Ot(E){const z=Ve.get(E).programs;z!==void 0&&(z.forEach(function(j){ne.releaseProgram(j)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,j,X,H,ue){z===null&&(z=Oe);const _e=H.isMesh&&H.matrixWorld.determinant()<0,Ee=U_(E,z,j,X,H);be.setMaterial(X,_e);let Te=j.index,Ne=1;if(X.wireframe===!0){if(Te=te.getWireframeAttribute(j),Te===void 0)return;Ne=2}const Fe=j.drawRange,Ce=j.attributes.position;let dt=Fe.start*Ne,Pt=(Fe.start+Fe.count)*Ne;ue!==null&&(dt=Math.max(dt,ue.start*Ne),Pt=Math.min(Pt,(ue.start+ue.count)*Ne)),Te!==null?(dt=Math.max(dt,0),Pt=Math.min(Pt,Te.count)):Ce!=null&&(dt=Math.max(dt,0),Pt=Math.min(Pt,Ce.count));const Lt=Pt-dt;if(Lt<0||Lt===1/0)return;et.setup(H,X,Ee,j,Te);let An,ft=ke;if(Te!==null&&(An=q.get(Te),ft=Me,ft.setIndex(An)),H.isMesh)X.wireframe===!0?(be.setLineWidth(X.wireframeLinewidth*we()),ft.setMode(R.LINES)):ft.setMode(R.TRIANGLES);else if(H.isLine){let Re=X.linewidth;Re===void 0&&(Re=1),be.setLineWidth(Re*we()),H.isLineSegments?ft.setMode(R.LINES):H.isLineLoop?ft.setMode(R.LINE_LOOP):ft.setMode(R.LINE_STRIP)}else H.isPoints?ft.setMode(R.POINTS):H.isSprite&&ft.setMode(R.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ft.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))ft.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Re=H._multiDrawStarts,en=H._multiDrawCounts,ht=H._multiDrawCount,Kn=Te?q.get(Te).bytesPerElement:1,ss=Ve.get(X).currentProgram.getUniforms();for(let bn=0;bn<ht;bn++)ss.setValue(R,"_gl_DrawID",bn),ft.render(Re[bn]/Kn,en[bn])}else if(H.isInstancedMesh)ft.renderInstances(dt,Lt,H.count);else if(j.isInstancedBufferGeometry){const Re=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,en=Math.min(j.instanceCount,Re);ft.renderInstances(dt,Lt,en)}else ft.render(dt,Lt)};function Jt(E,z,j){E.transparent===!0&&E.side===yi&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,Ua(E,z,j),E.side=Sr,E.needsUpdate=!0,Ua(E,z,j),E.side=yi):Ua(E,z,j)}this.compile=function(E,z,j=null){j===null&&(j=E),m=Se.get(j),m.init(z),v.push(m),j.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),E!==j&&E.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const X=new Set;return E.traverse(function(H){const ue=H.material;if(ue)if(Array.isArray(ue))for(let _e=0;_e<ue.length;_e++){const Ee=ue[_e];Jt(Ee,j,H),X.add(Ee)}else Jt(ue,j,H),X.add(ue)}),v.pop(),m=null,X},this.compileAsync=function(E,z,j=null){const X=this.compile(E,z,j);return new Promise(H=>{function ue(){if(X.forEach(function(_e){Ve.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){H(E);return}setTimeout(ue,10)}He.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ut=null;function wi(E){ut&&ut(E)}function pi(){br.stop()}function Yh(){br.start()}const br=new y_;br.setAnimationLoop(wi),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(E){ut=E,ce.setAnimationLoop(E),E===null?br.stop():br.start()},ce.addEventListener("sessionstart",pi),ce.addEventListener("sessionend",Yh),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(z),z=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,z,b),m=Se.get(E,v.length),m.init(z),v.push(m),ve.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Qe.setFromProjectionMatrix(ve),oe=this.localClippingEnabled,K=$e.init(this.clippingPlanes,oe),_=me.get(E,h.length),_.init(),h.push(_),ce.enabled===!0&&ce.isPresenting===!0){const ue=x.xr.getDepthSensingMesh();ue!==null&&Kc(ue,z,-1/0,x.sortObjects)}Kc(E,z,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(L,Y),Ye=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ye&&ye.addToRenderList(_,E),this.info.render.frame++,K===!0&&$e.beginShadows();const j=m.state.shadowsArray;le.render(j,E,z),K===!0&&$e.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=_.opaque,H=_.transmissive;if(m.setupLights(),z.isArrayCamera){const ue=z.cameras;if(H.length>0)for(let _e=0,Ee=ue.length;_e<Ee;_e++){const Te=ue[_e];Kh(X,H,E,Te)}Ye&&ye.render(E);for(let _e=0,Ee=ue.length;_e<Ee;_e++){const Te=ue[_e];$h(_,E,Te,Te.viewport)}}else H.length>0&&Kh(X,H,E,z),Ye&&ye.render(E),$h(_,E,z);b!==null&&(Xe.updateMultisampleRenderTarget(b),Xe.updateRenderTargetMipmap(b)),E.isScene===!0&&E.onAfterRender(x,E,z),et.resetDefaultState(),T=-1,w=null,v.pop(),v.length>0?(m=v[v.length-1],K===!0&&$e.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,h.pop(),h.length>0?_=h[h.length-1]:_=null};function Kc(E,z,j,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Qe.intersectsSprite(E)){X&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);const _e=ie.update(E),Ee=E.material;Ee.visible&&_.push(E,_e,Ee,j,Ie.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Qe.intersectsObject(E))){const _e=ie.update(E),Ee=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ie.copy(_e.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(Ee)){const Te=_e.groups;for(let Ne=0,Fe=Te.length;Ne<Fe;Ne++){const Ce=Te[Ne],dt=Ee[Ce.materialIndex];dt&&dt.visible&&_.push(E,_e,dt,j,Ie.z,Ce)}}else Ee.visible&&_.push(E,_e,Ee,j,Ie.z,null)}}const ue=E.children;for(let _e=0,Ee=ue.length;_e<Ee;_e++)Kc(ue[_e],z,j,X)}function $h(E,z,j,X){const H=E.opaque,ue=E.transmissive,_e=E.transparent;m.setupLightsView(j),K===!0&&$e.setGlobalState(x.clippingPlanes,j),X&&be.viewport(y.copy(X)),H.length>0&&Na(H,z,j),ue.length>0&&Na(ue,z,j),_e.length>0&&Na(_e,z,j),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Kh(E,z,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new ts(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?La:ji,minFilter:jr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const ue=m.state.transmissionRenderTarget[X.id],_e=X.viewport||y;ue.setSize(_e.z,_e.w);const Ee=x.getRenderTarget();x.setRenderTarget(ue),x.getClearColor(V),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),Ye&&ye.render(j);const Te=x.toneMapping;x.toneMapping=vr;const Ne=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),K===!0&&$e.setGlobalState(x.clippingPlanes,X),Na(E,j,X),Xe.updateMultisampleRenderTarget(ue),Xe.updateRenderTargetMipmap(ue),He.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ce=0,dt=z.length;Ce<dt;Ce++){const Pt=z[Ce],Lt=Pt.object,An=Pt.geometry,ft=Pt.material,Re=Pt.group;if(ft.side===yi&&Lt.layers.test(X.layers)){const en=ft.side;ft.side=dn,ft.needsUpdate=!0,Zh(Lt,j,X,An,ft,Re),ft.side=en,ft.needsUpdate=!0,Fe=!0}}Fe===!0&&(Xe.updateMultisampleRenderTarget(ue),Xe.updateRenderTargetMipmap(ue))}x.setRenderTarget(Ee),x.setClearColor(V,$),Ne!==void 0&&(X.viewport=Ne),x.toneMapping=Te}function Na(E,z,j){const X=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ue=E.length;H<ue;H++){const _e=E[H],Ee=_e.object,Te=_e.geometry,Ne=X===null?_e.material:X,Fe=_e.group;Ee.layers.test(j.layers)&&Zh(Ee,z,j,Te,Ne,Fe)}}function Zh(E,z,j,X,H,ue){E.onBeforeRender(x,z,j,X,H,ue),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(x,z,j,X,E,ue),H.transparent===!0&&H.side===yi&&H.forceSinglePass===!1?(H.side=dn,H.needsUpdate=!0,x.renderBufferDirect(j,z,X,H,E,ue),H.side=Sr,H.needsUpdate=!0,x.renderBufferDirect(j,z,X,H,E,ue),H.side=yi):x.renderBufferDirect(j,z,X,H,E,ue),E.onAfterRender(x,z,j,X,H,ue)}function Ua(E,z,j){z.isScene!==!0&&(z=Oe);const X=Ve.get(E),H=m.state.lights,ue=m.state.shadowsArray,_e=H.state.version,Ee=ne.getParameters(E,H.state,ue,z,j),Te=ne.getProgramCacheKey(Ee);let Ne=X.programs;X.environment=E.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(E.isMeshStandardMaterial?S:P).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",De),Ne=new Map,X.programs=Ne);let Fe=Ne.get(Te);if(Fe!==void 0){if(X.currentProgram===Fe&&X.lightsStateVersion===_e)return Jh(E,Ee),Fe}else Ee.uniforms=ne.getUniforms(E),E.onBeforeCompile(Ee,x),Fe=ne.acquireProgram(Ee,Te),Ne.set(Te,Fe),X.uniforms=Ee.uniforms;const Ce=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=$e.uniform),Jh(E,Ee),X.needsLights=O_(E),X.lightsStateVersion=_e,X.needsLights&&(Ce.ambientLightColor.value=H.state.ambient,Ce.lightProbe.value=H.state.probe,Ce.directionalLights.value=H.state.directional,Ce.directionalLightShadows.value=H.state.directionalShadow,Ce.spotLights.value=H.state.spot,Ce.spotLightShadows.value=H.state.spotShadow,Ce.rectAreaLights.value=H.state.rectArea,Ce.ltc_1.value=H.state.rectAreaLTC1,Ce.ltc_2.value=H.state.rectAreaLTC2,Ce.pointLights.value=H.state.point,Ce.pointLightShadows.value=H.state.pointShadow,Ce.hemisphereLights.value=H.state.hemi,Ce.directionalShadowMap.value=H.state.directionalShadowMap,Ce.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ce.spotShadowMap.value=H.state.spotShadowMap,Ce.spotLightMatrix.value=H.state.spotLightMatrix,Ce.spotLightMap.value=H.state.spotLightMap,Ce.pointShadowMap.value=H.state.pointShadowMap,Ce.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Fe,X.uniformsList=null,Fe}function Qh(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=jl.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Jh(E,z){const j=Ve.get(E);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function U_(E,z,j,X,H){z.isScene!==!0&&(z=Oe),Xe.resetTextureUnits();const ue=z.fog,_e=X.isMeshStandardMaterial?z.environment:null,Ee=b===null?x.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Tr,Te=(X.isMeshStandardMaterial?S:P).get(X.envMap||_e),Ne=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Fe=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!j.morphAttributes.position,dt=!!j.morphAttributes.normal,Pt=!!j.morphAttributes.color;let Lt=vr;X.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Lt=x.toneMapping);const An=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ft=An!==void 0?An.length:0,Re=Ve.get(X),en=m.state.lights;if(K===!0&&(oe===!0||E!==w)){const Bn=E===w&&X.id===T;$e.setState(X,E,Bn)}let ht=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==en.state.version||Re.outputColorSpace!==Ee||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==Te||X.fog===!0&&Re.fog!==ue||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==$e.numPlanes||Re.numIntersection!==$e.numIntersection)||Re.vertexAlphas!==Ne||Re.vertexTangents!==Fe||Re.morphTargets!==Ce||Re.morphNormals!==dt||Re.morphColors!==Pt||Re.toneMapping!==Lt||Re.morphTargetsCount!==ft)&&(ht=!0):(ht=!0,Re.__version=X.version);let Kn=Re.currentProgram;ht===!0&&(Kn=Ua(X,z,H));let ss=!1,bn=!1,Zc=!1;const kt=Kn.getUniforms(),qi=Re.uniforms;if(be.useProgram(Kn.program)&&(ss=!0,bn=!0,Zc=!0),X.id!==T&&(T=X.id,bn=!0),ss||w!==E){kt.setValue(R,"projectionMatrix",E.projectionMatrix),kt.setValue(R,"viewMatrix",E.matrixWorldInverse);const Bn=kt.map.cameraPosition;Bn!==void 0&&Bn.setValue(R,ge.setFromMatrixPosition(E.matrixWorld)),Je.logarithmicDepthBuffer&&kt.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&kt.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,bn=!0,Zc=!0)}if(H.isSkinnedMesh){kt.setOptional(R,H,"bindMatrix"),kt.setOptional(R,H,"bindMatrixInverse");const Bn=H.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),kt.setValue(R,"boneTexture",Bn.boneTexture,Xe))}H.isBatchedMesh&&(kt.setOptional(R,H,"batchingTexture"),kt.setValue(R,"batchingTexture",H._matricesTexture,Xe),kt.setOptional(R,H,"batchingIdTexture"),kt.setValue(R,"batchingIdTexture",H._indirectTexture,Xe),kt.setOptional(R,H,"batchingColorTexture"),H._colorsTexture!==null&&kt.setValue(R,"batchingColorTexture",H._colorsTexture,Xe));const Qc=j.morphAttributes;if((Qc.position!==void 0||Qc.normal!==void 0||Qc.color!==void 0)&&st.update(H,j,Kn),(bn||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,kt.setValue(R,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(qi.envMap.value=Te,qi.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(qi.envMapIntensity.value=z.environmentIntensity),bn&&(kt.setValue(R,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&F_(qi,Zc),ue&&X.fog===!0&&Pe.refreshFogUniforms(qi,ue),Pe.refreshMaterialUniforms(qi,X,B,U,m.state.transmissionRenderTarget[E.id]),jl.upload(R,Qh(Re),qi,Xe)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(jl.upload(R,Qh(Re),qi,Xe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&kt.setValue(R,"center",H.center),kt.setValue(R,"modelViewMatrix",H.modelViewMatrix),kt.setValue(R,"normalMatrix",H.normalMatrix),kt.setValue(R,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Bn=X.uniformsGroups;for(let Jc=0,k_=Bn.length;Jc<k_;Jc++){const ep=Bn[Jc];Tt.update(ep,Kn),Tt.bind(ep,Kn)}}return Kn}function F_(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function O_(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(E,z,j){Ve.get(E.texture).__webglTexture=z,Ve.get(E.depthTexture).__webglTexture=j;const X=Ve.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=j===void 0,X.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){const j=Ve.get(E);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,j=0){b=E,D=z,C=j;let X=!0,H=null,ue=!1,_e=!1;if(E){const Te=Ve.get(E);if(Te.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(Te.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(Te.__hasExternalTextures)Xe.rebindTextures(E,Ve.get(E.texture).__webglTexture,Ve.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ce=E.depthTexture;if(Te.__boundDepthTexture!==Ce){if(Ce!==null&&Ve.has(Ce)&&(E.width!==Ce.image.width||E.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}const Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(_e=!0);const Fe=Ve.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[z])?H=Fe[z][j]:H=Fe[z],ue=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?H=Ve.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?H=Fe[j]:H=Fe,y.copy(E.viewport),I.copy(E.scissor),W=E.scissorTest}else y.copy(Z).multiplyScalar(B).floor(),I.copy(ae).multiplyScalar(B).floor(),W=Ae;if(be.bindFramebuffer(R.FRAMEBUFFER,H)&&X&&be.drawBuffers(E,H),be.viewport(y),be.scissor(I),be.setScissorTest(W),ue){const Te=Ve.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,Te.__webglTexture,j)}else if(_e){const Te=Ve.get(E.texture),Ne=z||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.__webglTexture,j||0,Ne)}T=-1},this.readRenderTargetPixels=function(E,z,j,X,H,ue,_e){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){be.bindFramebuffer(R.FRAMEBUFFER,Ee);try{const Te=E.texture,Ne=Te.format,Fe=Te.type;if(!Je.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&j>=0&&j<=E.height-H&&R.readPixels(z,j,X,H,We.convert(Ne),We.convert(Fe),ue)}finally{const Te=b!==null?Ve.get(b).__webglFramebuffer:null;be.bindFramebuffer(R.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,z,j,X,H,ue,_e){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ve.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){be.bindFramebuffer(R.FRAMEBUFFER,Ee);try{const Te=E.texture,Ne=Te.format,Fe=Te.type;if(!Je.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-X&&j>=0&&j<=E.height-H){const Ce=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ce),R.bufferData(R.PIXEL_PACK_BUFFER,ue.byteLength,R.STREAM_READ),R.readPixels(z,j,X,H,We.convert(Ne),We.convert(Fe),0),R.flush();const dt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);await rM(R,dt,4);try{R.bindBuffer(R.PIXEL_PACK_BUFFER,Ce),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ue)}finally{R.deleteBuffer(Ce),R.deleteSync(dt)}return ue}}finally{const Te=b!==null?Ve.get(b).__webglFramebuffer:null;be.bindFramebuffer(R.FRAMEBUFFER,Te)}}},this.copyFramebufferToTexture=function(E,z=null,j=0){E.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-j),H=Math.floor(E.image.width*X),ue=Math.floor(E.image.height*X),_e=z!==null?z.x:0,Ee=z!==null?z.y:0;Xe.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,j,0,0,_e,Ee,H,ue),be.unbindTexture()},this.copyTextureToTexture=function(E,z,j=null,X=null,H=0){E.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],z=arguments[2],H=arguments[3]||0,j=null);let ue,_e,Ee,Te,Ne,Fe;j!==null?(ue=j.max.x-j.min.x,_e=j.max.y-j.min.y,Ee=j.min.x,Te=j.min.y):(ue=E.image.width,_e=E.image.height,Ee=0,Te=0),X!==null?(Ne=X.x,Fe=X.y):(Ne=0,Fe=0);const Ce=We.convert(z.format),dt=We.convert(z.type);Xe.setTexture2D(z,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);const Pt=R.getParameter(R.UNPACK_ROW_LENGTH),Lt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),An=R.getParameter(R.UNPACK_SKIP_PIXELS),ft=R.getParameter(R.UNPACK_SKIP_ROWS),Re=R.getParameter(R.UNPACK_SKIP_IMAGES),en=E.isCompressedTexture?E.mipmaps[H]:E.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,en.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,en.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ee),R.pixelStorei(R.UNPACK_SKIP_ROWS,Te),E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,H,Ne,Fe,ue,_e,Ce,dt,en.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,H,Ne,Fe,en.width,en.height,Ce,en.data):R.texSubImage2D(R.TEXTURE_2D,H,Ne,Fe,ue,_e,Ce,dt,en),R.pixelStorei(R.UNPACK_ROW_LENGTH,Pt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Lt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,An),R.pixelStorei(R.UNPACK_SKIP_ROWS,ft),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Re),H===0&&z.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),be.unbindTexture()},this.copyTextureToTexture3D=function(E,z,j=null,X=null,H=0){E.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,X=arguments[1]||null,E=arguments[2],z=arguments[3],H=arguments[4]||0);let ue,_e,Ee,Te,Ne,Fe,Ce,dt,Pt;const Lt=E.isCompressedTexture?E.mipmaps[H]:E.image;j!==null?(ue=j.max.x-j.min.x,_e=j.max.y-j.min.y,Ee=j.max.z-j.min.z,Te=j.min.x,Ne=j.min.y,Fe=j.min.z):(ue=Lt.width,_e=Lt.height,Ee=Lt.depth,Te=0,Ne=0,Fe=0),X!==null?(Ce=X.x,dt=X.y,Pt=X.z):(Ce=0,dt=0,Pt=0);const An=We.convert(z.format),ft=We.convert(z.type);let Re;if(z.isData3DTexture)Xe.setTexture3D(z,0),Re=R.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)Xe.setTexture2DArray(z,0),Re=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);const en=R.getParameter(R.UNPACK_ROW_LENGTH),ht=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Kn=R.getParameter(R.UNPACK_SKIP_PIXELS),ss=R.getParameter(R.UNPACK_SKIP_ROWS),bn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Lt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Lt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Te),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ne),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Fe),E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Re,H,Ce,dt,Pt,ue,_e,Ee,An,ft,Lt.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(Re,H,Ce,dt,Pt,ue,_e,Ee,An,Lt.data):R.texSubImage3D(Re,H,Ce,dt,Pt,ue,_e,Ee,An,ft,Lt),R.pixelStorei(R.UNPACK_ROW_LENGTH,en),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ht),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Kn),R.pixelStorei(R.UNPACK_SKIP_ROWS,ss),R.pixelStorei(R.UNPACK_SKIP_IMAGES,bn),H===0&&z.generateMipmaps&&R.generateMipmap(Re),be.unbindTexture()},this.initRenderTarget=function(E){Ve.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){D=0,C=0,b=null,be.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===Bh?"display-p3":"srgb",n.unpackColorSpace=pt.workingColorSpace===Xc?"display-p3":"srgb"}}class Wh{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=n}clone(){return new Wh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class b_ extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class hA{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Nf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Js("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new F;class wc{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix4(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.applyNormalMatrix(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)hn.fromBufferAttribute(this,n),hn.transformDirection(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=oi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=oi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=oi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=oi(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new nn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new wc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ns extends Ar{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Es;const Oo=new F,Ts=new F,As=new F,bs=new je,ko=new je,C_=new xt,Sl=new F,Bo=new F,Ml=new F,am=new je,td=new je,lm=new je;class vo extends Ht{constructor(e=new ns){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new Qt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new hA(n,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new wc(i,3,0,!1)),Es.setAttribute("uv",new wc(i,2,3,!1))}this.geometry=Es,this.material=e,this.center=new je(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),C_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-As.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;wl(Sl.set(-.5,-.5,0),As,o,Ts,r,s),wl(Bo.set(.5,-.5,0),As,o,Ts,r,s),wl(Ml.set(.5,.5,0),As,o,Ts,r,s),am.set(0,0),td.set(1,0),lm.set(1,1);let a=e.ray.intersectTriangle(Sl,Bo,Ml,!1,Oo);if(a===null&&(wl(Bo.set(-.5,.5,0),As,o,Ts,r,s),td.set(0,1),a=e.ray.intersectTriangle(Sl,Ml,Bo,!1,Oo),a===null))return;const l=e.ray.origin.distanceTo(Oo);l<e.near||l>e.far||n.push({distance:l,point:Oo.clone(),uv:ai.getInterpolation(Oo,Sl,Bo,Ml,am,td,lm,new je),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function wl(t,e,n,i,r,s){bs.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(ko.x=s*bs.x-r*bs.y,ko.y=r*bs.x+s*bs.y):ko.copy(bs),t.copy(e),t.x+=ko.x,t.y+=ko.y,t.applyMatrix4(C_)}class jh extends Ar{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ec=new F,Tc=new F,cm=new xt,zo=new Hh,El=new Da,nd=new F,um=new F;class R_ extends Ht{constructor(e=new Qt,n=new jh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Ec.fromBufferAttribute(n,r-1),Tc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Ec.distanceTo(Tc);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(r),El.radius+=s,e.ray.intersectsSphere(El)===!1)return;cm.copy(r).invert(),zo.copy(e.ray).applyMatrix4(cm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const p=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=u){const h=c.getX(_),v=c.getX(_+1),x=Tl(this,e,zo,l,h,v);x&&n.push(x)}if(this.isLineLoop){const _=c.getX(g-1),m=c.getX(p),h=Tl(this,e,zo,l,_,m);h&&n.push(h)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=u){const h=Tl(this,e,zo,l,_,_+1);h&&n.push(h)}if(this.isLineLoop){const _=Tl(this,e,zo,l,g-1,p);_&&n.push(_)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Tl(t,e,n,i,r,s){const o=t.geometry.attributes.position;if(Ec.fromBufferAttribute(o,r),Tc.fromBufferAttribute(o,s),n.distanceSqToSegment(Ec,Tc,nd,um)>i)return;nd.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(nd);if(!(l<e.near||l>e.far))return{distance:l,point:um.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,object:t}}class pA extends Ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dm=new xt,Of=new Hh,Al=new Da,bl=new F;class mA extends Ht{constructor(e=new Qt,n=new pA){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),Al.radius+=s,e.ray.intersectsSphere(Al)===!1)return;dm.copy(r).invert(),Of.copy(e.ray).applyMatrix4(dm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,_=p;g<_;g++){const m=u.getX(g);bl.fromBufferAttribute(f,m),fm(bl,m,l,r,e,n,this)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,_=p;g<_;g++)bl.fromBufferAttribute(f,g),fm(bl,g,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function fm(t,e,n,i,r,s,o){const a=Of.distanceSqToPoint(t);if(a<n){const l=new F;Of.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class P_ extends _n{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xh extends Qt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new F,c=new je;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=n;f++,d+=3){const p=i+f/n*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=n;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class he extends Qt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],f=[],d=[],p=[];let g=0;const _=[],m=i/2;let h=0;v(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(p,2));function v(){const M=new F,D=new F;let C=0;const b=(n-e)/i;for(let T=0;T<=s;T++){const w=[],y=T/s,I=y*(n-e)+e;for(let W=0;W<=r;W++){const V=W/r,$=V*l+a,N=Math.sin($),U=Math.cos($);D.x=I*N,D.y=-y*i+m,D.z=I*U,f.push(D.x,D.y,D.z),M.set(N,b,U).normalize(),d.push(M.x,M.y,M.z),p.push(V,1-y),w.push(g++)}_.push(w)}for(let T=0;T<r;T++)for(let w=0;w<s;w++){const y=_[w][T],I=_[w+1][T],W=_[w+1][T+1],V=_[w][T+1];c.push(y,I,V),c.push(I,W,V),C+=6}u.addGroup(h,C,0),h+=C}function x(M){const D=g,C=new je,b=new F;let T=0;const w=M===!0?e:n,y=M===!0?1:-1;for(let W=1;W<=r;W++)f.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;const I=g;for(let W=0;W<=r;W++){const $=W/r*l+a,N=Math.cos($),U=Math.sin($);b.x=w*U,b.y=m*y,b.z=w*N,f.push(b.x,b.y,b.z),d.push(0,y,0),C.x=N*.5+.5,C.y=U*.5*y+.5,p.push(C.x,C.y),g++}for(let W=0;W<r;W++){const V=D+W,$=I+W;M===!0?c.push($,$+1,V):c.push($+1,$,V),T+=3}u.addGroup(h,T,M===!0?1:2),h+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new he(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gt extends he{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Gt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ge extends Qt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],f=new F,d=new F,p=[],g=[],_=[],m=[];for(let h=0;h<=i;h++){const v=[],x=h/i;let M=0;h===0&&o===0?M=.5/n:h===i&&l===Math.PI&&(M=-.5/n);for(let D=0;D<=n;D++){const C=D/n;f.x=-e*Math.cos(r+C*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+C*s)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(C+M,1-x),v.push(u++)}c.push(v)}for(let h=0;h<i;h++)for(let v=0;v<n;v++){const x=c[h][v+1],M=c[h][v],D=c[h+1][v],C=c[h+1][v+1];(h!==0||o>0)&&p.push(x,M,C),(h!==i-1||l<Math.PI)&&p.push(M,D,C)}this.setIndex(p),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ge(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _r extends Qt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],u=[],c=new F,f=new F,d=new F;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const _=g/r*s,m=p/i*Math.PI*2;f.x=(e+n*Math.cos(m))*Math.cos(_),f.y=(e+n*Math.cos(m))*Math.sin(_),f.z=n*Math.sin(m),a.push(f.x,f.y,f.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),d.subVectors(f,c).normalize(),l.push(d.x,d.y,d.z),u.push(g/r),u.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const _=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,h=(r+1)*(p-1)+g,v=(r+1)*p+g;o.push(_,m,v),o.push(m,h,v)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ze extends Ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=a_,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qh extends Ht{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class gA extends qh{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const id=new xt,hm=new F,pm=new F;class L_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vh,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;hm.setFromMatrixPosition(e.matrixWorld),n.position.copy(hm),pm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(pm),n.updateMatrixWorld(),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const mm=new xt,Ho=new F,rd=new F;class vA extends L_{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ho.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ho),rd.copy(i.position),rd.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(rd),i.updateMatrixWorld(),r.makeTranslation(-Ho.x,-Ho.y,-Ho.z),mm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mm)}}class I_ extends qh{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new vA}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class _A extends L_{constructor(){super(new S_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xA extends qh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new _A}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);class yA extends b_{constructor(){super();const e=new O;e.deleteAttribute("uv");const n=new ze({side:dn}),i=new ze,r=new I_(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new re(e,n);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new re(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new re(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new re(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const u=new re(e,i);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);const c=new re(e,i);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const f=new re(e,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const d=new re(e,Cs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new re(e,Cs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new re(e,Cs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new re(e,Cs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new re(e,Cs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const h=new re(e,Cs(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(n=>{n.isMesh&&(e.add(n.geometry),e.add(n.material))});for(const n of e)n.dispose()}}function Cs(t){const e=new bt;return e.color.setScalar(t),e}const Vn={w:!1,s:!1,a:!1,d:!1,space:!1},sa=[];let gm=!1,oa=!1;const Ac={KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",Space:"space"},SA=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"];function MA(t){oa&&(t.code.startsWith("Arrow")||t.code==="Space")&&t.preventDefault(),Ac[t.code]&&(Vn[Ac[t.code]]=!0),oa&&SA.includes(t.code)&&!t.repeat&&sa.push(t.code),oa&&(t.code==="Escape"||t.code==="KeyP")&&!t.repeat&&sa.push("PAUSE")}function wA(t){Ac[t.code]&&(Vn[Ac[t.code]]=!1)}const Dn={get w(){return Vn.w},get s(){return Vn.s||Vn.space},get a(){return Vn.a},get d(){return Vn.d},setKey(t,e){Vn[t]=e},emit(t){sa.push(t)},drain(){return sa.splice(0)},attach(){oa=!0,gm||(gm=!0,window.addEventListener("keydown",MA),window.addEventListener("keyup",wA),window.addEventListener("blur",()=>{for(const t in Vn)Vn[t]=!1}))},detach(){oa=!1;for(const t in Vn)Vn[t]=!1;sa.length=0}},Gs=(t,e,n)=>Math.max(e,Math.min(n,t)),EA=(t,e,n)=>t+(e-t)*n,Hn=(t,e,n,i)=>EA(t,e,1-Math.exp(-n*i)),TA=(t,e,n)=>{const i=e-t;return Math.abs(i)<=n?e:t+Math.sign(i)*n},Dt=(t=1,e)=>e===void 0?Math.random()*t:t+Math.random()*(e-t),Ws=t=>t[Math.floor(Math.random()*t.length)];function $t(t){let e=t>>>0;return()=>{e+=1831565813;let n=Math.imul(e^e>>>15,1|e);return n^=n+Math.imul(n^n>>>7,61|n),((n^n>>>14)>>>0)/4294967296}}class sd{constructor(e=60,n=11){this.x=0,this.v=0,this.k=e,this.d=n}update(e,n){const i=(e-this.x)*this.k-this.v*this.d;return this.v+=i*n,this.x+=this.v*n,this.x}impulse(e){this.v+=e}}const od=new Map;function Yc(t,e,n,i){if(od.has(t))return od.get(t);const r=document.createElement("canvas");r.width=e,r.height=n,i(r.getContext("2d"),e,n);const s=new P_(r);return s.colorSpace=Ln,s.anisotropy=4,od.set(t,s),s}function Fi(t,e,{w:n=512,h:i=128,bg:r="#f6ecd9",fg:s="#20242c",font:o="900 64px Rubik, sans-serif",border:a="#fb8500"}={}){return Yc(`txt_${t}`,n,i,l=>{l.fillStyle=r,l.fillRect(0,0,n,i),l.strokeStyle=a,l.lineWidth=10,l.strokeRect(5,5,n-10,i-10),l.fillStyle=s,l.font=o,l.textAlign="center",l.textBaseline="middle",l.fillText(e,n/2,i/2+4)})}function vm(t){return Yc(`route_${t}`,256,96,(e,n,i)=>{e.fillStyle="#1a1a1a",e.fillRect(0,0,n,i),e.fillStyle="#ffb703",e.font='900 58px "Russo One", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(String(t),n/2,i/2+2)})}function $c(){return Yc("dot",64,64,t=>{const e=t.createRadialGradient(32,32,2,32,32,30);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64)})}function AA(){return Yc("cloud",256,128,t=>{t.clearRect(0,0,256,128);const e=(n,i,r)=>{const s=t.createRadialGradient(n,i,r*.2,n,i,r);s.addColorStop(0,"rgba(255,255,255,.85)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.beginPath(),t.arc(n,i,r,0,7),t.fill()};e(80,74,46),e(130,62,52),e(180,76,42),e(110,84,40)})}function bA(t,e){const n=new gt,i=new ze({color:16098048,roughness:.45,metalness:.15}),r=new ze({color:16052712,roughness:.5}),s=new ze({color:2303531,roughness:.8}),o=new ze({color:2768210,roughness:.1,metalness:.6,transparent:!0,opacity:.55}),a=new re(new O(2.3,1.15,4.6),i);a.position.y=1,a.castShadow=!0,n.add(a);const l=new re(new O(2.3,1.05,4.6),r);l.position.y=2.1,l.castShadow=!0,n.add(l);const u=new re(new O(2.34,.72,4.3),o);u.position.y=2.12,n.add(u);for(let we=0;we<5;we++){const R=new re(new O(2.36,.76,.09),r);R.position.set(0,2.12,-1.7+we*.85),n.add(R)}const c=new re(new O(2.32,.28,4.62),s);c.position.y=.42,n.add(c);const f=new re(new O(2.1,.12,4.3),r);f.position.y=2.68,n.add(f);const d=new re(new O(.7,.1,.7),s);d.position.set(0,2.76,-.6),n.add(d);const p=new re(new O(.8,.14,1.1),s);p.position.set(0,2.78,.9),n.add(p);const g=new re(new O(2.1,.08,4.3),new ze({color:4866104}));g.position.y=1.05,n.add(g);const _=new ze({color:3493995,roughness:.85});for(let we=0;we<4;we++)[-.6,.6].forEach(R=>{const nt=new re(new O(.75,.5,.5),_);nt.position.set(R,1.35,-1.05+we*.82),n.add(nt);const He=new re(new O(.75,.55,.12),_);He.position.set(R,1.7,-.77+we*.82),n.add(He)});const m=new re(new O(2,.35,.5),s);m.position.set(0,1.5,-2),n.add(m);const h=new re(new _r(.19,.03,8,18),s);h.position.set(-.55,1.62,-1.8),h.rotation.x=-.9,n.add(h);const v=new gt,x=new re(new he(.17,.22,.55,10),new ze({color:2845872}));x.position.y=1.55,v.add(x);const M=new re(new Ge(.13,12,10),new ze({color:15251850}));M.position.y=1.95,v.add(M),v.position.set(-.55,0,-1.45),n.add(v);const D=new re(new O(2,.6,.05),o);D.position.set(0,2.12,2.31),n.add(D);const C=[],b=[12597547,2600544,9323693,13849600,2719929,8359053,11549294,1999945];for(let we=0;we<8;we++){const R=new gt,nt=new re(new O(.5,.35,.28),new ze({color:b[we]}));nt.position.y=1.74,R.add(nt);const He=new re(new Ge(.12,12,10),new ze({color:15251850}));He.position.y=2.02,R.add(He);const Je=we%2?.6:-.6;R.position.set(Je,0,-1.05+Math.floor(we/2)*.82),R.visible=!1,n.add(R),C.push(R)}if(n.userData.heads=C,e){const we=new I_(16769200,3,4,1.6);we.position.set(0,2.3,0),n.add(we)}const T=new re(new O(2.1,.85,.06),o);T.position.set(0,2.05,-2.31),n.add(T),[-.5,.4].forEach(we=>{const R=new re(new O(.05,.5,.03),s);R.position.set(we,1.85,-2.36),R.rotation.z=.5,n.add(R)});const w=new re(new O(1.2,.3,.06),s);w.position.set(0,1.25,-2.32),n.add(w);for(let we=0;we<3;we++){const R=new re(new O(1.1,.03,.07),new ze({color:10133672,metalness:.7}));R.position.set(0,1.16+we*.09,-2.33),n.add(R)}const y=new re(new ot(1.1,.4),new bt({map:vm(t)}));y.position.set(0,2.55,-2.32),y.rotation.y=Math.PI,n.add(y);const I=new re(new ot(.8,.3),new bt({map:vm(t)}));I.position.set(1.17,2.45,-1.6),I.rotation.y=Math.PI/2,n.add(I);const W=new re(new ot(.6,.16),new bt({map:Fi("plate","ОМ 1716",{w:256,h:64,bg:"#fff",fg:"#111",font:"700 40px Rubik",border:"#333"})}));W.position.set(0,.62,-2.35),W.rotation.y=Math.PI,n.add(W);const V=new re(new O(2.34,.24,.2),s);V.position.set(0,.5,-2.34),n.add(V);const $=V.clone();$.position.z=2.34,n.add($),[[-1.12,1.75],[1.12,1.75]].forEach(([we,R])=>{const nt=new re(new O(.3,.3,.04),s);nt.position.set(we,.3,R),n.add(nt)});const N=new gt,U=new ze({color:14275782,roughness:.5}),B=new re(new O(.05,1.7,.5),U),L=B.clone();B.position.set(0,1.35,-.26),L.position.set(0,1.35,.26),N.add(B,L),N.position.set(1.16,0,-1.35),n.add(N),n.userData.door={group:N,d1:B,d2:L,open:0};const Y=new ze({color:16774860,emissive:16771488,emissiveIntensity:e?2.2:.5}),Z=new ze({color:7999504,emissive:16720418,emissiveIntensity:e?1.2:.4}),ae=$c();[-.75,.75].forEach(we=>{const R=new re(new he(.14,.14,.06,14),Y);R.rotation.x=Math.PI/2,R.position.set(we,.95,-2.32),n.add(R);const nt=new re(new O(.22,.3,.05),Z);if(nt.position.set(we,1,2.32),n.add(nt),e){const He=new vo(new ns({map:ae,color:16771488,transparent:!0,opacity:.7,depthWrite:!1,blending:Bi}));He.scale.set(1.4,1.4,1),He.position.set(we,.95,-2.4),n.add(He);const Je=new vo(new ns({map:ae,color:16724787,transparent:!0,opacity:.5,depthWrite:!1,blending:Bi}));Je.scale.set(.9,.9,1),Je.position.set(we,1,2.4),n.add(Je)}}),n.userData.tailMat=Z;const Ae=[],Qe=new bt({color:16771488,transparent:!0,opacity:.055,blending:Bi,depthWrite:!1,side:yi});[-.75,.75].forEach(we=>{const R=new re(new Gt(2.4,14,12,1,!0),Qe);R.rotation.x=Math.PI/2,R.position.set(we,.9,-9.3),n.add(R)}),n.userData.headlights=Ae,[-1.28,1.28].forEach(we=>{const R=new re(new O(.3,.04,.04),s);R.position.set(we,2.3,-2.15),n.add(R);const nt=new re(new O(.05,.3,.16),s);nt.position.set(we+Math.sign(we)*.14,2.25,-2.15),n.add(nt)});const K=new he(.42,.42,.3,18),oe=new ze({color:1315860,roughness:.9}),ve=new he(.18,.18,.32,12),ge=new ze({color:10133672,metalness:.7,roughness:.3}),Ie=[],Oe=[];[[-1.12,-1.5,!0],[1.12,-1.5,!0],[-1.12,1.5,!1],[1.12,1.5,!1]].forEach(([we,R,nt])=>{const He=new gt;He.position.set(we,.42,R);const Je=new re(K,oe);Je.rotation.z=Math.PI/2,Je.castShadow=!0;const be=new re(ve,ge);be.rotation.z=Math.PI/2,He.add(Je,be),n.add(He),Ie.push(Je),nt&&Oe.push(He)}),n.userData.wheels=Ie,n.userData.frontPivots=Oe;const Ye=new re(new he(.06,.06,.3,8),s);return Ye.rotation.x=Math.PI/2,Ye.position.set(-.85,.32,2.4),n.add(Ye),n.userData.exhaust=new F(-.85,.35,2.5),n.userData.halfW=1.15,n.userData.halfL=2.3,n}function CA(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new Qt;let u=0;for(let c=0;c<t.length;++c){const f=t[c];let d=0;if(n!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(n)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,c),u+=p}}if(n){let c=0;const f=[];for(let d=0;d<t.length;++d){const p=t[d].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+c);c+=t[d].attributes.position.count}l.setIndex(f)}for(const c in s){const f=_m(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in o){const f=o[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<f;++d){const p=[];for(let _=0;_<o[c].length;++_)p.push(o[c][_][d]);const g=_m(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function _m(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const c=t[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*n}const o=new e(s),a=new nn(o,n,i);let l=0;for(let u=0;u<t.length;++u){const c=t[u];if(c.isInterleavedBufferAttribute){const f=l/n;for(let d=0,p=c.count;d<p;d++)for(let g=0;g<n;g++){const _=c.getComponent(d,g);a.setComponent(d+f,g,_)}}else o.set(c.array,l);l+=c.count*n}return r!==void 0&&(a.gpuType=r),a}const Rs=7,xm=60,RA=t=>new Ue(t).convertSRGBToLinear(),ym=(t,e,n)=>new xt().compose(new F(...t),new Mo().setFromEuler(new fi(...e)),new F(...n));class it{constructor(){this.list=[]}add(e,n,i=[0,0,0],r=[0,0,0],s=[1,1,1]){const o=e.index?e.toNonIndexed():e,a=o.attributes.position.count,l=new Float32Array(a*3),u=RA(n);for(let c=0;c<a;c++)l[c*3]=u.r,l[c*3+1]=u.g,l[c*3+2]=u.b;o.setAttribute("color",new nn(l,3)),o.applyMatrix4(ym(i,r,s)),this.list.push(o)}addUV(e,n,i=[0,0,0],r=[0,0,0],s=[1,1,1]){const o=e.index?e.toNonIndexed():e,a=o.attributes.uv,[l,u,c,f]=n;for(let d=0;d<a.count;d++)a.setXY(d,l+a.getX(d)*(c-l),u+a.getY(d)*(f-u));o.applyMatrix4(ym(i,r,s)),this.list.push(o)}scaleUV(e,n,i){const r=e.attributes.uv;for(let s=0;s<r.count;s++)r.setXY(s,r.getX(s)*n,r.getY(s)*i);return e}build(e,n=!0){if(!this.list.length)return null;const i=CA(this.list,!1);this.list.forEach(s=>s.dispose()),this.list=[];const r=new re(i,e);return r.castShadow=n,r.receiveShadow=n,r}}const ad={};function bc(t,e,n,i){if(ad[t])return ad[t];const r=document.createElement("canvas");r.width=e,r.height=n,i(r.getContext("2d"),e,n);const s=new P_(r);return s.colorSpace=Ln,s.anisotropy=4,ad[t]=s,s}function PA(t){const e=[["#8a93a0",!1],["#a89684",!0],["#7d8a99",!1],["#b0a490",!0],["#6f7d8c",!0],["#9aa3ad",!1],["#8f8577",!0],["#7a8894",!1]],n=(s,o)=>{const a=$t(4242);e.forEach(([l,u],c)=>{const f=c%4*256,d=Math.floor(c/4)*512;if(s.fillStyle=o==="emissive"?"#000":l,s.fillRect(f,d,256,512),o!=="emissive"){s.fillStyle="#3a3f45",s.fillRect(f,d+440,256,72),s.fillStyle=o==="night"?"#ffd98a":"#9fc4dd",s.fillRect(f+14,d+452,150,48),s.fillStyle="#20242c",s.fillRect(f+180,d+452,40,60);for(let p=0;p<8;p++)s.fillStyle=p%2?"#d62828":"#f4f1e8",s.fillRect(f+10+p*20,d+440,20,10)}for(let p=0;p<8;p++)for(let g=0;g<4;g++){const _=f+18+g*58,m=d+22+p*52,h=(p*7+g*13+c*31)%5<2;if(o==="emissive"){h&&(s.fillStyle="#ffcf7a",s.fillRect(_,m,34,30));continue}if(s.fillStyle=o==="night"?h?"#ffd98a":"#141c2a":"#2c3e50",s.fillRect(_,m,34,30),s.fillStyle="rgba(255,255,255,.22)",s.fillRect(_,m,34,6),s.fillStyle=l,s.fillRect(_+15,m,4,30),u&&p%2===1){s.fillStyle=o==="night"?"#2a3038":"#d9d2c2",s.fillRect(_-6,m+30,46,12),s.fillStyle="rgba(0,0,0,.35)";for(let v=0;v<6;v++)s.fillRect(_-4+v*8,m+30,2,12)}a()>.86&&(s.fillStyle=o==="night"?"#3a4048":"#8d949c",s.fillRect(_+36,m+18,12,9))}o!=="emissive"&&(s.fillStyle="rgba(0,0,0,.25)",s.fillRect(f,d,256,8))})},i=bc(`fac_${t}`,1024,1024,s=>n(s,t?"night":"day")),r=t?bc("fac_e",1024,1024,s=>n(s,"emissive")):null;return{map:i,emissive:r,rect:s=>{const o=s%4,a=Math.floor(s/4);return[o/4,1-(a+1)/2,(o+1)/4,1-a/2]}}}function LA(){const t=[["ПРОДУКТЫ","#1f7a3d","#f6ecd9"],["ШАУРМА","#d62828","#ffe9a8"],["АПТЕКА","#f4f1e8","#1f7a3d"],["СОЮЗПЕЧАТЬ","#2b6cb0","#f6ecd9"]];return{map:bc("signs",1024,256,n=>{t.forEach(([i,r,s],o)=>{n.fillStyle=r,n.fillRect(o*256,0,256,256),n.strokeStyle=s,n.lineWidth=10,n.strokeRect(o*256+8,8,240,240),n.fillStyle=s,n.font='900 44px "Russo One", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(i,o*256+128,128)})}),rect:n=>[n/4,0,(n+1)/4,1]}}function IA(){const t=bc("side",256,256,e=>{e.fillStyle="#9aa0a6",e.fillRect(0,0,256,256);const n=$t(77);for(let i=0;i<900;i++)e.fillStyle=`rgba(${40+n()*60|0},${40+n()*60|0},${45+n()*60|0},.18)`,e.fillRect(n()*256,n()*256,2,2);e.strokeStyle="#6f757c",e.lineWidth=3;for(let i=0;i<=4;i++)e.beginPath(),e.moveTo(i*64,0),e.lineTo(i*64,256),e.stroke(),e.beginPath(),e.moveTo(0,i*64),e.lineTo(256,i*64),e.stroke()});return t.wrapS=t.wrapT=vc,t}const J={roofSlab:(t,e,n,i,r,s)=>t.add(new O(e+.4,.5,n+.4),3817285,[i,r,s]),ac:(t,e,n,i)=>t.add(new O(1.2,.8,1),9278620,[e,n,i]),tank:(t,e,n,i)=>t.add(new he(.7,.7,1.4,10),7304572,[e,n,i]),antenna:(t,e,n,i)=>t.add(new he(.03,.03,2.6,5),2830134,[e,n,i]),balcony:(t,e,n,i,r)=>{t.add(new O(2.2,.15,.9),14275266,[e,n,i],[0,r,0]),t.add(new O(2.2,.7,.08),9278620,[e,n+.4,i-.42],[0,r,0])},kiosk:(t,e,n,i)=>{t.add(new O(2.6,2.6,2.2),2845872,[e,1.3,n],[0,i,0]),t.add(new O(3,.18,2.6),2303531,[e,2.75,n],[0,i,0]),t.add(new O(1.8,1,.1),1846074,[e,1.6,n-1.12],[0,i,0])},garageRow:(t,e,n,i,r)=>{for(let s=0;s<i;s++){const o=n+s*3.4;t.add(new O(3.2,2.6,3.2),9078135,[e,1.3,o],[0,r,0]),t.add(new O(3.4,.25,3.4),5922662,[e,2.72,o],[0,r,0]),t.add(new O(.12,2,2.4),4869975,[e-1.62,1,o],[0,r,0])}},house:(t,e,n,i,r)=>{const s=5+r()*3,o=3+r()*1.5,a=5+r()*3,l=[11576464,10134445,11048580,9405815][Math.floor(r()*4)];t.add(new O(s,o,a),l,[e,o/2,n],[0,i,0]),t.add(new Gt(Math.max(s,a)*.72,2.2,4),7293498,[e,o+1.1,n],[0,i+Math.PI/4,0]),t.add(new O(1,1,.12),2899536,[e-1.2,1.6,n-a/2-.05],[0,i,0]),t.add(new O(1,1,.12),2899536,[e+1.2,1.6,n-a/2-.05],[0,i,0]);for(let u=-4;u<=4;u++)t.add(new O(.1,1.5,.1),8022602,[e+u*1.1,.75,n-a/2-2]);t.add(new O(9.4,.12,.06),8022602,[e,1.2,n-a/2-2]),t.add(new O(9.4,.12,.06),8022602,[e,.6,n-a/2-2])},warehouse:(t,e,n,i)=>{t.add(new O(14,7,10),8227481,[e,3.5,n],[0,i,0]),t.add(new he(5,5,14,12,1,!1,0,Math.PI),5922662,[e,7,n],[0,i,Math.PI/2]),t.add(new O(.15,4,5),4869975,[e-7.05,2,n],[0,i,0])},birch:(t,e,n,i)=>{const r=4+i()*2;t.add(new he(.1,.14,r,7),15262938,[e,r/2,n]);for(let s=0;s<4;s++)t.add(new O(.22,.06,.05),2763306,[e,.8+s*1.1,n-.1]);t.add(new Ge(1.1,9,7),6065990,[e,r+.6,n],[0,0,0],[1,1.3,1]),t.add(new Ge(.8,8,6),7315540,[e+.5,r+1.2,n+.2])},poplar:(t,e,n,i)=>{const r=5+i()*3;t.add(new he(.12,.18,r*.5,7),5916210,[e,r*.25,n]),t.add(new Gt(.9,r,8),5012026,[e,r*.5+r/2-.5,n])},tree:(t,e,n,i,r)=>{const s=.8+i()*.7;t.add(new he(.14,.2,1.8,7),5916210,[e,.9*s,n],[0,0,0],[s,s,s]),t.add(new Ge(1.3,10,8),r?8018472:5012026,[e,2.6*s,n],[0,0,0],[s,s*1.25,s]),t.add(new Ge(.9,9,7),r?9071152:6065990,[e+.5*s,3.2*s,n+.2*s],[0,0,0],[s,s,s])},bench:(t,e,n,i)=>{t.add(new O(1.8,.1,.5),9071172,[e,.55,n],[0,i,0]),t.add(new O(1.8,.5,.08),9071172,[e,.85,n+.24],[0,i,0]),[-.7,.7].forEach(r=>t.add(new O(.1,.55,.4),3817285,[e+r,.27,n],[0,i,0]))},bin:(t,e,n)=>t.add(new he(.22,.26,.7,10),4151876,[e,.35,n]),signPost:(t,e,n,i)=>t.add(new he(.06,.06,3,6),5922920,[e,1.5,n],[0,i,0]),roadSign:(t,e,n,i,r)=>{t.add(new he(.05,.05,2.6,6),5922920,[e,1.3,n]),i==="speed"?(t.add(new he(.42,.42,.06,16),14034984,[e,2.5,n],[Math.PI/2,r,0]),t.add(new he(.32,.32,.08,16),16052712,[e,2.5,n],[Math.PI/2,r,0])):i==="ped"?(t.add(new O(.7,.7,.06),2845872,[e,2.5,n],[0,r,0]),t.add(new Gt(.26,.4,3),16052712,[e,2.45,n-.05],[0,r,0])):(t.add(new O(.6,.6,.06),16758531,[e,2.5,n],[0,r,Math.PI/4]),t.add(new O(.4,.4,.08),16052712,[e,2.5,n],[0,r,Math.PI/4]))},mast:(t,e,n,i)=>{t.add(new he(.09,.12,7.4,8),3817285,[e,3.7,n]),t.add(new O(2.4,.08,.08),3817285,[e-i*1.2,7.2,n]),t.add(new O(.06,.5,.06),2830134,[e-i*2.3,6.95,n])},pigeon:(t,e,n,i)=>{const r=i()>.5?9278620:7306636,s=i()*6.28;t.add(new Ge(.09,8,6),r,[e,.12,n],[0,s,0],[1.3,1,1]),t.add(new Ge(.05,7,5),5922920,[e+.1,.2,n]),t.add(new O(.1,.02,.06),4869975,[e-.12,.14,n],[0,s,.3])},manhole:(t,e,n)=>{t.add(new he(.42,.42,.03,14),2830134,[e,.015,n]),t.add(new he(.34,.34,.04,14),3817285,[e,.02,n])},patch:(t,e,n,i)=>t.add(new ot(1.6+i()*2,1+i()*1.6),2500910,[e,.012,n],[-Math.PI/2,0,i()*3]),crack:(t,e,n,i)=>t.add(new ot(.08,2+i()*3),1842979,[e,.012,n],[-Math.PI/2,0,i()*3]),bulb:(t,e,n,i)=>t.add(new Ge(.16,10,8),16773824,[e,n,i]),lightPool:(t,e,n,i)=>t.add(new ot(7,7),i,[e,.03,n],[-Math.PI/2,0,0])};Object.assign(J,{pedestrian:(t,e,n,i,r)=>{const s=[12597547,2600544,9323693,13849600,2719929,11549294][Math.floor(r()*6)];t.add(new O(.14,.55,.14),2830392,[e-.09,.28,n],[0,i,0]),t.add(new O(.14,.55,.14),2830392,[e+.09,.28,n],[0,i,0]),t.add(new he(.17,.22,.6,9),s,[e,.85,n],[0,i,0]),t.add(new Ge(.14,10,8),15251850,[e,1.3,n]),t.add(new Ge(.145,10,6,0,Math.PI*2,0,Math.PI/2),2760984,[e,1.32,n]),t.add(new O(.09,.5,.09),s,[e-.27,.85,n],[0,i,0]),t.add(new O(.09,.5,.09),s,[e+.27,.85,n],[0,i,0])},parkedCar:(t,e,n,i,r)=>{const s=[12597547,2719929,2600544,8359053,15844367,9323693][Math.floor(r()*6)];t.add(new O(1.8,.9,3.6),s,[e,.75,n],[0,i,0]),t.add(new O(1.6,.6,1.8),1846074,[e,1.5,n+.1],[0,i,0]),[[-.9,-1.1],[.9,-1.1],[-.9,1.1],[.9,1.1]].forEach(([o,a])=>t.add(new O(.25,.5,.5),1315860,[e+o,.3,n+a],[0,i,0]))},playground:(t,e,n)=>{[-1.6,1.6].forEach(i=>t.add(new he(.07,.07,2.2,6),14034984,[e+i,1.1,n])),t.add(new O(3.6,.1,.1),14034984,[e,2.2,n]),[-.8,.8].forEach(i=>{t.add(new O(.04,1.5,.04),5922920,[e+i-.2,1.45,n]),t.add(new O(.04,1.5,.04),5922920,[e+i+.2,1.45,n]),t.add(new O(.5,.08,.25),16758531,[e+i,.7,n])}),t.add(new O(.7,.1,2.2),2845872,[e+3,1,n+1],[.5,0,0]),t.add(new O(.7,1.4,.1),2845872,[e+3,.7,n-.1]),t.add(new O(2.4,.25,2.4),9071172,[e-3,.12,n+1.5]),t.add(new O(2.1,.26,2.1),14271098,[e-3,.13,n+1.5])},container:(t,e,n,i,r)=>{const s=r()>.5?4151876:9062954;t.add(new O(2.4,2.4,6),s,[e,1.2,n],[0,i,0]);for(let o=-2;o<=2;o++)t.add(new O(2.45,2.2,.12),s,[e,1.2,n+o*1.2],[0,i,0])},roadArrow:(t,e,n)=>{t.add(new ot(.35,2.4),15263970,[e,.016,n],[-Math.PI/2,0,0]),t.add(new ot(.8,.8),15263970,[e,.016,n-1.5],[-Math.PI/2,0,Math.PI/4])}});function Sm(t){const e=new gt,n=new re(new he(.07,.09,3.4,8),new ze({color:3817285,metalness:.5}));n.position.y=1.7,n.castShadow=!0,e.add(n);const i=new re(new O(.5,1.35,.4),new ze({color:2303531}));i.position.set(0,3.6,0),i.castShadow=!0,e.add(i);const r=(o,a)=>new ze({color:o,emissive:o,emissiveIntensity:a?t?2.6:1.6:.12});return[[16720418,!1,4],[16758531,!1,3.6],[7397376,!0,3.2]].forEach(([o,a,l])=>{const u=new re(new Ge(.14,10,8),r(o,a));u.position.set(0,l,.22),e.add(u)}),e}Object.assign(J,{hydrant:(t,e,n)=>{t.add(new he(.14,.18,.7,8),14034984,[e,.35,n]),t.add(new Ge(.14,8,6),14034984,[e,.75,n]),[-.16,.16].forEach(i=>t.add(new he(.06,.06,.1,6),9051947,[e+i,.5,n],[0,0,Math.PI/2]))},mailbox:(t,e,n)=>{t.add(new O(.4,.6,.3),2845872,[e,.9,n]),t.add(new O(.3,.05,.05),1315860,[e,1.05,n-.16]),t.add(new he(.05,.05,.6,6),3817285,[e,.3,n])},cableBox:(t,e,n)=>{t.add(new O(.7,1.1,.4),9278620,[e,.55,n]),t.add(new O(.6,.9,.05),7304572,[e,.55,n-.21])},bikeRack:(t,e,n)=>{for(let i=0;i<3;i++)t.add(new _r(.35,.03,6,12,Math.PI),5922920,[e+i*.7,.05,n])},bike:(t,e,n,i,r)=>{const s=[14034984,3835647,7397376][Math.floor(r()*3)];[-.45,.45].forEach(o=>t.add(new _r(.3,.03,6,12),1315860,[e+o,.3,n],[0,i,0])),t.add(new O(.9,.05,.05),s,[e,.5,n],[0,i,.2]),t.add(new O(.05,.5,.05),s,[e+.35,.6,n],[0,i,-.2]),t.add(new O(.05,.4,.05),s,[e-.3,.6,n],[0,i,.15]),t.add(new O(.25,.06,.12),1315860,[e-.3,.82,n],[0,i,0])},scooter:(t,e,n,i)=>{t.add(new O(.15,.05,.7),2830134,[e,.12,n],[0,i,0]),t.add(new he(.025,.025,.9,5),5922920,[e,.55,n-.3],[.2,i,0]),t.add(new O(.4,.04,.04),2830134,[e,.98,n-.38],[0,i,0]),[-.32,.32].forEach(r=>t.add(new he(.08,.08,.04,8),1315860,[e,.08,n+r],[0,0,Math.PI/2]))},bags:(t,e,n,i)=>{for(let r=0;r<3;r++)t.add(new Ge(.28,7,6),i()>.5?2830392:4151876,[e+(i()-.5)*.7,.2,n+(i()-.5)*.5],[0,i()*6,0],[1,.75,1])},drain:(t,e,n)=>{t.add(new O(.5,.02,.35),2830134,[e,.015,n]);for(let i=0;i<4;i++)t.add(new O(.44,.025,.03),5922920,[e,.02,n-.12+i*.08])},tires:(t,e,n,i)=>{for(let r=0;r<4;r++)t.add(new _r(.32,.12,6,12),1315860,[e+r%2*.3,.14+Math.floor(r/2)*.26,n],[Math.PI/2,0,i()])},drums:(t,e,n,i)=>{for(let r=0;r<3;r++)t.add(new he(.3,.3,.85,10),[9062954,2845872,4151876][r],[e+r*.65,.42,n+(i()-.5)*.4])},pallets:(t,e,n)=>{for(let i=0;i<3;i++)t.add(new O(1.2,.06,1),9071172,[e,.06+i*.14,n]),[-.4,0,.4].forEach(r=>t.add(new O(.12,.08,1),7031354,[e+r,.12+i*.14,n]))},bricks:(t,e,n)=>{for(let i=0;i<4;i++)for(let r=0;r<4-i;r++)t.add(new O(.4,.18,.25),10369836,[e+r*.42+i*.2,.1+i*.19,n])},sand:(t,e,n)=>t.add(new Gt(1,.7,12),14271098,[e,.35,n]),toilet:(t,e,n)=>{t.add(new O(1.1,2.2,1.1),2845872,[e,1.1,n]),t.add(new O(1.2,.15,1.2),2303531,[e,2.28,n]),t.add(new O(.6,1.6,.05),1846074,[e,1,n-.56])},column:(t,e,n)=>{t.add(new he(.12,.15,1,8),2845872,[e,.5,n]),t.add(new O(.3,.06,.06),2845872,[e+.15,.95,n],[0,0,.4]),t.add(new he(.04,.04,.2,6),2845872,[e-.12,.85,n],[0,0,Math.PI/2])},clothesline:(t,e,n)=>{[-2,2].forEach(i=>t.add(new he(.04,.04,1.8,5),5916210,[e+i,.9,n])),t.add(new O(4,.02,.02),14275266,[e,1.7,n]),[16052712,14034984,3835647,16758531].forEach((i,r)=>t.add(new O(.5,.6,.02),i,[e-1.4+r*.9,1.4,n]))},doghouse:(t,e,n)=>{t.add(new O(.9,.8,.9),9071172,[e,.4,n]),t.add(new Gt(.75,.5,4),7031354,[e,1.05,n],[0,Math.PI/4,0]),t.add(new O(.35,.45,.05),1315860,[e,.3,n-.46])},greenhouse:(t,e,n)=>{t.add(new O(2.4,1.4,3.4),12575730,[e,.7,n]),t.add(new he(1.2,1.2,3.4,10,1,!1,0,Math.PI),12575730,[e,1.4,n],[Math.PI/2,0,0]),[-1.2,0,1.2].forEach(i=>t.add(new O(.06,1.5,.06),5922920,[e+i,.75,n-1.7]))},dish:(t,e,n,i)=>{t.add(new Ge(.5,10,8,0,Math.PI*2,0,Math.PI/2.4),14275266,[e,n,i],[1.2,.4,0]),t.add(new he(.03,.03,.5,5),5922920,[e,n-.2,i])},clutter:(t,e,n,i)=>{const r=n*(Rs+1.9),s=-xm/2;i()>.4&&J.hydrant(t,r,s+8+i()*10),i()>.5&&J.mailbox(t,r,s+24+i()*8),i()>.5&&J.cableBox(t,n*(Rs+2.6),s+40+i()*10),i()>.55&&(J.bikeRack(t,r,s+34),J.bike(t,r+.3,s+34,0,i)),i()>.6&&J.scooter(t,r,s+18+i()*6,i()*3),i()>.6&&J.bags(t,n*(Rs+2.4),s+50+i()*6,i),J.drain(e,n*(Rs-.4),s+15+i()*30),J.drain(e,n*(Rs-.4),s+40+i()*15),i()>.7&&J.dish(t,n*(Rs+9),6+i()*8,s+i()*xm),i()>.6&&J.column(t,r,s+55)}});function DA(t){const e=t.sky,n=new Ue(e.horizon),i=new Ue(e.top),r=n.clone().lerp(i,.62).multiplyScalar(t.night?.55:.82),s=n.clone().lerp(i,.38).multiplyScalar(t.night?.42:.66),o=t.night?9058890:10111570,a=$t(t.id*991),l=new it,u=new it,c=h=>"#"+h.getHexString();for(let h=-300;h<=300;h+=16+a()*14){const v=18+a()*55,x=10+a()*16;l.add(new O(x,v,12),c(r),[h,v/2-2,-250-a()*70]),a()>.75&&l.add(new he(.4,.4,10,5),c(r),[h,v+3,-250-a()*70])}[-1,1].forEach(h=>{for(let v=0;v<8;v++){const x=14+a()*40;l.add(new O(14,x,14),c(r),[h*(170+v*22),x/2-2,-90-v*22])}});for(let h=-240;h<=240;h+=22+a()*18){const v=10+a()*32,x=12+a()*14;u.add(new O(x,v,12),c(s),[h,v/2-1,-160-a()*40])}const f=-70;u.add(new O(20,14,14),c(s),[f,7,-170]),u.add(new he(4,4.4,6,12),c(s),[f,17,-170]),u.add(new Ge(4.2,12,10),t.night?"#6a5a2a":"#b08a3a",[f,22,-170],[0,0,0],[1,1.3,1]),[[-7,-7],[7,-7],[-7,7],[7,7]].forEach(([h,v])=>{u.add(new Ge(2,10,8),t.night?"#6a5a2a":"#b08a3a",[f+h,16,-170+v],[0,0,0],[1,1.3,1])});const d=60;u.add(new O(70,2,6),c(s),[d,14,-180]),[-16,16].forEach(h=>{u.add(new O(2.4,30,2.4),"#"+new Ue(o).getHexString(),[d+h-2,15,-180],[0,0,.12]),u.add(new O(2.4,30,2.4),"#"+new Ue(o).getHexString(),[d+h+2,15,-180],[0,0,-.12])}),u.add(new he(11,11,8,18),c(s),[140,4,-165]),u.add(new Ge(11,16,10),c(s),[140,8,-165],[0,0,0],[1,.45,1]),u.add(new he(.8,2.6,60,8),c(s),[-150,30,-190]),u.add(new he(.15,.5,18,6),c(s),[-150,68,-190]),u.add(new Ge(2.2,10,8),c(s),[-150,46,-190]),[190,-210].forEach(h=>{u.add(new O(1.2,40,1.2),c(s),[h,20,-175]),u.add(new O(34,1,1),c(s),[h+10,40,-175]),u.add(new O(.3,12,.3),c(s),[h+22,34,-175])});const p=new bt({vertexColors:!0,fog:!1}),g=new gt,_=l.build(p,!1),m=u.build(p,!1);return _&&(_.castShadow=!1,_.receiveShadow=!1,_.frustumCulled=!1,g.add(_)),m&&(m.castShadow=!1,m.receiveShadow=!1,m.frustumCulled=!1,g.add(m)),g}const G={paving:(t,e,n,i,r,s=12169890)=>{t.add(new O(i,.12,r),s,[e,.06,n]),t.add(new O(i+.5,.14,.3),9274744,[e,.07,n-r/2]),t.add(new O(i+.5,.14,.3),9274744,[e,.07,n+r/2]),t.add(new O(.3,.14,r),9274744,[e-i/2,.07,n]),t.add(new O(.3,.14,r),9274744,[e+i/2,.07,n])},steps:(t,e,n,i,r)=>{for(let s=0;s<r;s++)t.add(new O(i,.16,.5),11051153,[e,.08+s*.16,n+s*.45])},flowers:(t,e,n,i,r,s)=>{t.add(new O(i,.22,r),4864554,[e,.11,n]),t.add(new O(i+.2,.1,r+.2),9274744,[e,.05,n]);const o=[14034984,16758531,16731549,16052712,9323693];for(let a=0;a<14;a++){const l=e+(s()-.5)*(i-.3),u=n+(s()-.5)*(r-.3);t.add(new he(.02,.02,.22,4),4151876,[l,.32,u]),t.add(new Ge(.07,6,5),o[Math.floor(s()*o.length)],[l,.45,u])}t.add(new O(i-.2,.12,r-.2),5012026,[e,.24,n])},hedge:(t,e,n,i,r=0)=>{t.add(new O(i,.7,.6),4151876,[e,.35,n],[0,r,0]),t.add(new O(i-.2,.2,.5),5012026,[e,.75,n],[0,r,0])},planter:(t,e,n,i)=>{t.add(new O(1.2,.6,1.2),9274744,[e,.3,n]),t.add(new O(1,.1,1),4864554,[e,.6,n]),t.add(new Ge(.5,8,6),5012026,[e,.9,n]);for(let r=0;r<5;r++)t.add(new Ge(.07,6,5),[14034984,16758531,16731549][r%3],[e+(i()-.5)*.8,1.2,n+(i()-.5)*.8])},lampVintage:(t,e,n,i)=>{t.add(new he(.07,.11,3.6,8),2830134,[n,1.8,i]),t.add(new Ge(.12,8,6),2830134,[n,3.65,i]),t.add(new O(.9,.06,.06),2830134,[n,3.5,i]),[-.42,.42].forEach(r=>{t.add(new Gt(.16,.22,6),2830134,[n+r,3.42,i]),e.add(new Ge(.11,8,6),16771488,[n+r,3.3,i])})},bollardChain:(t,e,n,i,r,s)=>{for(let o=0;o<=s;o++){const a=o/s,l=e+(i-e)*a,u=n+(r-n)*a;if(t.add(new he(.07,.09,.7,8),2830134,[l,.35,u]),t.add(new Ge(.09,8,6),3817285,[l,.72,u]),o<s){const c=e+(i-e)*((o+1)/s),f=n+(r-n)*((o+1)/s),d=(l+c)/2,p=(u+f)/2,g=Math.hypot(c-l,f-u),_=Math.atan2(c-l,f-u);t.add(new he(.02,.02,g,4),3817285,[d,.55,p],[Math.PI/2,0,_+Math.PI/2])}}},railing:(t,e,n,i,r=0)=>{const s=Math.abs(n-e);t.add(new O(s,.07,.07),5922920,[(e+n)/2,1,i],[0,r,0]),t.add(new O(s,.05,.05),5922920,[(e+n)/2,.6,i],[0,r,0]);for(let o=e;o<=n;o+=1.4)t.add(new O(.07,1.05,.07),5922920,[o,.52,i],[0,r,0])},stele:(t,e,n,i,r)=>{t.add(new O(1.1,2.2,.35),7301728,[n,1.1,i],[0,r,0]),t.add(new O(1.3,.25,.55),9274744,[n,.12,i],[0,r,0]),e.add(new ot(.85,1.5),16182489,[n-Math.sin(r)*.19,1.25,i-Math.cos(r)*.19],[0,r,0])},cannon:(t,e,n,i)=>{t.add(new O(.7,.5,1.6),5916210,[e,.55,n],[0,i,0]),[-.45,.45].forEach(r=>t.add(new he(.42,.42,.12,12),3817285,[e+r,.42,n+.3],[0,0,Math.PI/2])),t.add(new he(.14,.22,1.9,10),4869975,[e,.95,n-.5],[Math.PI/2-.18,i,0]);for(let r=0;r<3;r++)t.add(new Ge(.14,8,6),2830134,[e+.9+r%2*.24,.14+Math.floor(r/2)*.24,n+.6])},flagPole:(t,e,n)=>{t.add(new he(.05,.07,6,8),14275266,[e,3,n]),t.add(new Ge(.09,8,6),15251514,[e,6.05,n]),[16052712,2845872,14034984].forEach((i,r)=>t.add(new O(1.5,.3,.03),i,[e+.78,5.6-r*.3,n]))},fountain:(t,e,n,i)=>{t.add(new he(2.6,2.8,.7,20),9274744,[n,.35,i]),e.add(new he(2.35,2.35,.1,20),3835647,[n,.68,i]),t.add(new he(.35,.5,1.2,12),9274744,[n,1.2,i]),e.add(new Gt(.28,1.6,10),12575730,[n,2.4,i]);for(let r=0;r<8;r++){const s=r/8*Math.PI*2;e.add(new Ge(.09,6,5),12575730,[n+Math.cos(s)*.8,2.6+Math.sin(r)*.2,i+Math.sin(s)*.8])}},boat:(t,e,n,i)=>{t.add(new O(1.6,.7,4.4),2845872,[e,.35,n],[0,i,0]),t.add(new Gt(.8,1.4,4),2845872,[e,.35,n-2.6],[Math.PI/2,i+Math.PI/4,0]),t.add(new O(1.2,.8,1.6),16052712,[e,1.05,n+.6],[0,i,0]),t.add(new he(.04,.04,2,6),5916210,[e,2,n+.6]),t.add(new O(.5,.3,.05),14034984,[e+.25,2.8,n+.6])},lifeRing:(t,e,n)=>{t.add(new he(.05,.05,1.2,6),5916210,[e,.6,n]),t.add(new _r(.3,.09,8,16),14034984,[e,1.05,n]),[0,1,2,3].forEach(i=>t.add(new O(.12,.12,.1),16052712,[e+Math.cos(i*1.57)*.3,1.05+Math.sin(i*1.57)*.3,n]))},crates:(t,e,n,i)=>{for(let r=0;r<3;r++)t.add(new O(.7,.7,.7),9071172,[e+(i()-.5)*1.4,.35+(r===2?.7:0),n+(i()-.5)*1.2],[0,i(),0]);t.add(new he(.32,.32,.85,10),5922662,[e+1.1,.42,n]),t.add(new he(.32,.32,.85,10),9062954,[e+1.1,.42,n+.75])},balloonBunch:(t,e,n,i,r)=>{t.add(new he(.03,.03,1.4,5),5916210,[n,.7,i]);const s=[14034984,16758531,3835647,7397376,16731549];for(let o=0;o<5;o++){const a=(r()-.5)*.7,l=(r()-.5)*.7,u=1.7+r()*.6;t.add(new he(.008,.008,u-1.2,3),14275266,[n+a/2,(u+1.2)/2,i+l/2],[0,0,a*.3]),e.add(new Ge(.22,10,8),s[o],[n+a,u,i+l],[0,0,0],[1,1.2,1])}},garland:(t,e,n,i,r,s)=>{[n,i].forEach(l=>t.add(new he(.05,.07,s,6),5916210,[l,s/2,r]));const o=[14034984,16758531,3835647,7397376,16731549,16052712],a=12;for(let l=0;l<=a;l++){const u=l/a,c=n+(i-n)*u,f=Math.sin(u*Math.PI)*.5;e.add(new Gt(.16,.34,3),o[l%o.length],[c,s-f-.2,r],[Math.PI,0,0])}},posterStand:(t,e,n,i,r)=>{t.add(new O(1.3,2,.18),2830134,[n,1.1,i],[0,r,0]),t.add(new O(1.5,.15,.4),2830134,[n,.08,i],[0,r,0]),e.add(new ot(1.1,1.6),16182489,[n-Math.sin(r)*.1,1.15,i-Math.cos(r)*.1],[0,r,0]),e.add(new ot(1.1,.35),14034984,[n-Math.sin(r)*.11,1.8,i-Math.cos(r)*.11],[0,r,0])},cart:(t,e,n,i,r)=>{t.add(new O(1.3,.9,.8),16052712,[n,.85,i],[0,r,0]),t.add(new O(1.35,.12,.85),14034984,[n,1.35,i],[0,r,0]),[-.5,.5].forEach(s=>t.add(new he(.22,.22,.08,10),2830134,[n+s,.22,i],[0,0,Math.PI/2])),t.add(new he(.03,.03,1.6,6),5922920,[n,2.1,i]),e.add(new Gt(1.1,.5,10),16758531,[n,2.9,i])},toolbox:(t,e,n)=>{t.add(new O(.6,.3,.3),14034984,[e,.15,n]),t.add(new O(.3,.06,.05),2830134,[e,.33,n]),t.add(new O(.35,.05,.08),9278620,[e+.5,.03,n+.2],[0,.5,0]),t.add(new O(.3,.05,.08),9278620,[e+.4,.03,n-.25],[0,-.4,0])},pipes:(t,e,n)=>{for(let i=0;i<3;i++)t.add(new he(.16,.16,2.2,10),7304572,[e,.16+(i===2?.3:0),n+(i-1)*.33],[0,0,Math.PI/2])},manholeCover:(t,e,n)=>t.add(new he(.45,.45,.06,14),3817285,[e,.3,n],[.35,.4,.2]),dirt:(t,e,n)=>t.add(new Gt(.7,.5,10),7031354,[e,.25,n]),shovel:(t,e,n)=>{t.add(new he(.025,.025,1.3,5),9071172,[e,.6,n],[0,0,.5]),t.add(new O(.2,.28,.04),9278620,[e-.32,.12,n],[0,0,.5])},barrierTape:(t,e,n,i,r)=>{[n,i].forEach(s=>{t.add(new he(.04,.06,.9,6),14034984,[s,.45,r]),t.add(new Gt(.14,.2,8),16738816,[s,.95,r])}),e.add(new O(Math.abs(i-n),.08,.02),16758531,[(n+i)/2,.8,r])},van:(t,e,n,i)=>{t.add(new O(1.9,1.8,4.4),15262938,[e,1.2,n],[0,i,0]),t.add(new O(1.9,.9,1.2),15262938,[e,.85,n-2.6],[0,i,0]),t.add(new O(1.8,.5,.1),1846074,[e,1.3,n-3.15],[0,i,0]),[[-.9,-1.4],[.9,-1.4],[-.9,1.4],[.9,1.4]].forEach(([r,s])=>t.add(new he(.34,.34,.25,10),1315860,[e+r,.34,n+s],[0,0,Math.PI/2])),t.add(new O(1.92,.3,4.4),2845872,[e,.62,n],[0,i,0])},fisher:(t,e,n,i,r)=>{J.pedestrian(t,e,n,i,r),t.add(new he(.015,.03,2.6,5),5916210,[e+.3,1.6,n-.6],[.9,i,0])},wreath:(t,e,n)=>{t.add(new _r(.4,.12,8,16),4151876,[e,.45,n],[.4,0,0]),t.add(new O(.12,.5,.03),14034984,[e,.3,n-.3],[.4,0,.3]),t.add(new O(.12,.5,.03),14034984,[e,.3,n-.3],[.4,0,-.3]);for(let i=0;i<6;i++)t.add(new Ge(.06,6,5),14034984,[e+Math.cos(i)*.4,.45+Math.sin(i)*.35,n-.1])},eternalFlame:(t,e,n,i)=>{t.add(new he(.7,.9,.35,5),9274744,[n,.17,i]),t.add(new Gt(.35,.5,5),15251514,[n,.5,i]),e.add(new Gt(.22,.8,8),16738816,[n,.95,i]),e.add(new Gt(.12,.55,8),16771488,[n,.85,i])},granitePlates:(t,e,n,i,r,s)=>{for(let o=0;o<s;o++){const a=n+(o-(s-1)/2)*1.1;t.add(new O(1,.7,.2),2830134,[a,.35,i],[0,r,0]),e.add(new ot(.8,.45),14271098,[a-Math.sin(r)*.11,.4,i-Math.cos(r)*.11],[0,r,0])}},photoPerson:(t,e,n,i,r)=>{J.pedestrian(t,e,n,i,r),t.add(new O(.08,.35,.08),2830392,[e+.2,1.35,n-.15],[-.9,i,0]),t.add(new O(.09,.16,.03),1315860,[e+.2,1.5,n-.3])},kid:(t,e,n,i)=>{const r=[16758531,16731549,7397376][Math.floor(i()*3)];t.add(new O(.1,.3,.1),2830392,[e-.06,.15,n]),t.add(new O(.1,.3,.1),2830392,[e+.06,.15,n]),t.add(new he(.11,.14,.35,8),r,[e,.48,n]),t.add(new Ge(.1,8,6),15251850,[e,.75,n])},worker:(t,e,n,i)=>{J.pedestrian(t,e,n,i()*6,i),t.add(new Ge(.15,8,6,0,Math.PI*2,0,Math.PI/2),16738816,[e,1.32,n])},seagulls:(t,e,n,i,r)=>{for(let s=0;s<e;s++){const o=n+(r()-.5)*6,a=i+(r()-.5)*4,l=2+r()*3;t.add(new Ge(.09,6,5),16052712,[o,l,a],[0,r()*6,0],[1.4,.8,.8]),t.add(new O(.5,.02,.12),14275266,[o,l+.05,a],[0,r()*6,.3])}},buoys:(t,e,n,i,r)=>{for(let s=0;s<r;s++)e.add(new Ge(.22,8,6),s%2?7397376:14034984,[n+s*3,.15,i+Math.sin(s)*1.5])},navLights:(t,e,n,i)=>{t.add(new Ge(.16,8,6),16720418,[e-1.6,n,i]),t.add(new Ge(.16,8,6),7397376,[e+1.6,n,i])},ladder:(t,e,n,i)=>{[-.25,.25].forEach(r=>t.add(new O(.06,3.4,.06),9278620,[e+r,1.6,n],[.25,i,0]));for(let r=0;r<7;r++)t.add(new O(.5,.05,.05),9278620,[e,.3+r*.45,n-.1-r*.11],[.25,i,0])},buckets:(t,e,n,i)=>{for(let r=0;r<3;r++)t.add(new he(.14,.11,.24,8),[14034984,3835647,7397376][r],[e+r*.3,.12,n+(i()-.5)*.3])},pigeons:(t,e,n,i,r)=>{for(let s=0;s<e;s++)J.pigeon(t,n+(r()-.5)*4,i+(r()-.5)*3,r)}},qe=(t,e={})=>new ze({color:t,roughness:.7,...e}),ct=(t,e,n,i)=>{const r=new re(new O(t,e,n),i);return r.castShadow=!0,r},It=(t,e,n,i,r=16)=>{const s=new re(new he(t,e,n,r),i);return s.castShadow=!0,s},gi=(t,e,n=18)=>{const i=new re(new Ge(t,n,n),e);return i.castShadow=!0,i},NA=new ze({vertexColors:!0,roughness:.85}),UA=new bt({vertexColors:!0});function Mm(t,e){const n=new gt,i=gi(t,e);i.scale.y=1.25,n.add(i);const r=It(.02,t*.28,t*.9,e,8);r.position.y=t*1.5,n.add(r);const s=qe(16766826,{emissive:6702080,emissiveIntensity:.4,metalness:.8,roughness:.25}),o=ct(.05,t*.7,.05,s);o.position.y=t*2.1,n.add(o);const a=ct(t*.4,.05,.05,s);return a.position.y=t*2.2,n.add(a),n}function ti(t,e,n){const i=e.build(NA);i&&t.add(i);const r=n.build(UA,!1);r&&(r.castShadow=!1,t.add(r))}const FA={cathedral(t){const e=new gt,n=qe(15986660),i=qe(15251514,{metalness:.85,roughness:.25,emissive:5583616,emissiveIntensity:t?.5:.15}),r=ct(12,7,12,n);r.position.y=3.5,e.add(r);const s=ct(16,4.5,7,n);s.position.y=2.25,e.add(s);const o=ct(7,4.5,16,n);o.position.y=2.25,e.add(o);const a=It(3,3.2,3.4,n,20);a.position.y=8.6,e.add(a);const l=Mm(3.1,i);l.position.y=11.4,e.add(l),[[-4.6,-4.6],[4.6,-4.6],[-4.6,4.6],[4.6,4.6]].forEach(([g,_])=>{const m=It(1.2,1.3,2.2,n,14);m.position.set(g,7.6,_),e.add(m);const h=Mm(1.3,i);h.position.set(g,9.2,_),e.add(h)});const u=qe(2767442,{emissive:16764794,emissiveIntensity:t?1.4:0});for(let g=-2;g<=2;g++){const _=ct(.9,2.4,.1,u);_.position.set(g*2.2,3.4,-6.06),e.add(_)}const c=It(11,11,.2,qe(12169890),24);c.position.y=.1,e.add(c);const f=new it,d=new it,p=$t(11);return G.paving(f,0,-13,20,8),G.steps(f,0,-8.6,8,3),G.flowers(f,-7,-12,4,2,p),G.flowers(f,7,-12,4,2,p),G.hedge(f,-10,-10,6,Math.PI/2),G.hedge(f,10,-10,6,Math.PI/2),G.lampVintage(f,d,-6,-15),G.lampVintage(f,d,6,-15),G.bollardChain(f,-9,-17,9,-17,8),G.stele(f,d,-3.5,-16,0),J.bench(f,-8,-14,0),J.bench(f,8,-14,0),J.bin(f,9.2,-14),G.planter(f,-2.5,-9.5,p),G.planter(f,2.5,-9.5,p),G.pigeons(f,10,0,-13,p),G.photoPerson(f,3,-13.5,Math.PI,p),G.photoPerson(f,-4,-12,.4,p),J.pedestrian(f,1.5,-14.5,Math.PI,p),J.pedestrian(f,-1.5,-15,Math.PI,p),J.tree(f,-12,-6,p,t),J.tree(f,12,-6,p,t),G.cart(f,d,10.5,-12,-Math.PI/2),ti(e,f,d),e.userData.labelY=16,e},fortress(t){const e=new gt,n=qe(10369836),i=qe(15788760),r=qe(4151876),s=ct(6,5,2.4,n);s.position.set(-5,2.5,0),e.add(s);const o=s.clone();o.position.x=5,e.add(o);const a=ct(16,1.6,2.6,n);a.position.y=5.8,e.add(a);const l=ct(4.4,4.4,2.5,qe(1840914));l.position.y=2.2,e.add(l);const u=It(2.2,2.2,2.5,qe(1840914),20);u.rotation.x=Math.PI/2,u.position.y=4.4,e.add(u);const c=ct(16.4,.5,2.8,i);c.position.y=6.8,e.add(c),[-8,8].forEach(m=>{const h=ct(3,7.5,3,n);h.position.set(m,3.75,0),e.add(h);const v=It(.1,2.3,2.6,r,4);v.position.set(m,8.8,0),v.rotation.y=Math.PI/4,e.add(v)});const f=ct(1.4,.8,.05,qe(14034984));f.position.set(0,8.2,0),e.add(f);const d=It(.05,.05,2,i);d.position.set(-.7,7.6,0),e.add(d);const p=new it,g=new it,_=$t(22);return G.paving(p,0,-8,22,10,9274744),G.cannon(p,-6,-6,.3),G.cannon(p,6,-6,-.3),G.flagPole(p,-10,-4),G.flagPole(p,10,-4),G.lampVintage(p,g,-4,-11),G.lampVintage(p,g,4,-11),G.stele(p,g,0,-12,0),G.bollardChain(p,-10,-13,10,-13,10),J.bench(p,-8,-10,0),J.bench(p,8,-10,0),J.bin(p,9,-10),G.pigeons(p,8,0,-8,_),G.photoPerson(p,2,-9,Math.PI,_),J.pedestrian(p,-2.5,-9.5,Math.PI,_),G.kid(p,-1.5,-8.5,_),G.posterStand(p,g,11,-8,-Math.PI/2),J.tree(p,-13,-2,_,t),J.tree(p,13,-2,_,t),ti(e,p,g),e.userData.labelY=10.5,e},lyuba(t){const e=new gt,n=qe(7232058,{metalness:.75,roughness:.4}),i=It(1.6,1.8,.5,qe(9274744),18);i.position.y=.25,e.add(i);const r=ct(2.6,.18,.8,n);r.position.y=1,e.add(r);const s=ct(2.6,.7,.12,n);s.position.set(0,1.5,.4),e.add(s),[-1.1,1.1].forEach(g=>{const _=ct(.12,.6,.7,n);_.position.set(g,.7,0),e.add(_)});const o=It(.28,.4,1,n,12);o.position.set(-.3,1.65,0),e.add(o);const a=gi(.24,n);a.position.set(-.3,2.35,0),e.add(a);const l=ct(.7,.22,.3,n);l.position.set(.15,1.15,-.15),e.add(l);const u=It(.02,.85,.5,n,12);u.position.set(.55,2.75,0),e.add(u);const c=It(.03,.03,1.4,n);c.position.set(.55,2,0),e.add(c);const f=new it,d=new it,p=$t(33);return G.paving(f,0,-4,10,8),G.flowers(f,-3.5,-3,2.5,1.6,p),G.flowers(f,3.5,-3,2.5,1.6,p),G.hedge(f,0,2.5,8,0),G.lampVintage(f,d,-4,-6),G.lampVintage(f,d,4,-6),G.bollardChain(f,-4.5,-7.5,4.5,-7.5,6),G.pigeons(f,8,0,-4,p),G.photoPerson(f,1.8,-4.5,Math.PI,p),G.photoPerson(f,-2.2,-3.5,.6,p),G.kid(f,.5,-5.5,p),J.bench(f,-4,-1.5,Math.PI/2),J.bin(f,4.4,-1.5),G.cart(f,d,5,-5,-Math.PI/2),G.balloonBunch(f,d,-5,-5,p),J.tree(f,-6,1,p,t),J.tree(f,6,1,p,t),ti(e,f,d),e.userData.labelY=4.2,e},stepanych(t){const e=new gt,n=qe(6254170,{metalness:.7,roughness:.45}),i=It(1.1,1.1,.16,qe(3817285),22);i.position.y=.08,e.add(i);const r=It(.85,.85,.18,qe(790032),22);r.position.y=.1,e.add(r);const s=It(.34,.42,.9,n,12);s.position.y=.6,e.add(s);const o=gi(.26,n);o.position.y=1.25,e.add(o);const a=gi(.28,qe(14252841,{metalness:.4}));a.scale.y=.55,a.position.y=1.42,e.add(a);const l=It(.09,.09,.8,n);l.rotation.z=-.9,l.position.set(.5,1,0),e.add(l);const u=ct(.12,.7,.08,qe(9080726,{metalness:.9,roughness:.3}));u.position.set(.85,1.35,0),e.add(u);const c=new it,f=new it,d=$t(44);return G.manholeCover(c,1.4,.4),G.toolbox(c,-1.6,-.6),G.pipes(c,-2.6,1.2),G.dirt(c,2.2,1.4),G.shovel(c,2.6,1),G.barrierTape(c,f,-2.2,2.2,-1.8),G.van(c,0,4.5,0),G.worker(c,-1.2,1.8,d),G.worker(c,1.6,-1.2,d),G.pigeons(c,4,0,-3,d),G.photoPerson(c,.5,-3.5,Math.PI,d),J.bin(c,3.4,-2.5),G.posterStand(c,f,-3.6,-2.5,Math.PI/2),ti(e,c,f),e.userData.labelY=2.6,e},theatre(t){const e=new gt,n=qe(13616820),i=ct(22,8,10,n);i.position.y=4,e.add(i);const r=qe(2372684,{emissive:16767370,emissiveIntensity:t?1.1:.05,metalness:.6,roughness:.2}),s=ct(18,6.4,.3,r);s.position.set(0,3.8,-5.1),e.add(s);for(let f=-4;f<=4;f++){const d=ct(.5,7,.6,n);d.position.set(f*2.2,3.5,-5.3),e.add(d)}const o=ct(23,.8,11,qe(9406070));o.position.y=8.4,e.add(o);const a=new re(new ot(8,1.4),new bt({map:Fi("theatre","ДРАМА",{bg:"#20242c",fg:"#ffb703",border:"#ffb703",font:'900 72px "Russo One"'})}));a.position.set(0,7.4,-5.45),a.rotation.y=Math.PI,e.add(a);const l=new it,u=new it,c=$t(55);return G.paving(l,0,-11,26,10),G.fountain(l,u,0,-12),G.flowers(l,-9,-10,4,2,c),G.flowers(l,9,-10,4,2,c),G.lampVintage(l,u,-7,-15),G.lampVintage(l,u,7,-15),G.posterStand(l,u,-12,-8,Math.PI/2),G.posterStand(l,u,12,-8,-Math.PI/2),G.garland(l,u,-10,10,-6.2,6.5),J.bench(l,-6,-14,0),J.bench(l,6,-14,0),J.bin(l,7.2,-14),G.planter(l,-3,-7,c),G.planter(l,3,-7,c),G.pigeons(l,12,0,-9,c),G.photoPerson(l,4,-10,Math.PI,c),J.pedestrian(l,-4,-10.5,Math.PI,c),J.pedestrian(l,-3,-11,Math.PI,c),G.kid(l,-2.4,-10.6,c),l.add(new O(3,.05,5),9051947,[0,.14,-7.5]),G.cart(l,u,13,-12,-Math.PI/2),J.tree(l,-14,-4,c,t),J.tree(l,14,-4,c,t),ti(e,l,u),e.userData.labelY=10.5,e},river(t){const e=new gt,n=qe(15722970),i=ct(14,5,8,n);i.position.y=2.5,e.add(i);for(let f=-3;f<=3;f++){const d=It(.3,.3,4.4,n,10);d.position.set(f*1.9,2.2,-4.3),e.add(d)}const r=ct(3,6,3,n);r.position.y=8,e.add(r);const s=It(.05,.9,7,qe(14209730),10);s.position.y=14.5,e.add(s);const o=gi(.35,qe(15251514,{emissive:11167232,emissiveIntensity:t?1.5:.3,metalness:.8}));o.position.y=18.2,e.add(o);const a=qe(2767442,{emissive:16764794,emissiveIntensity:t?1.2:0});for(let f=-2;f<=2;f++){const d=ct(1.2,2,.1,a);d.position.set(f*2.4,2.6,-4.06),e.add(d)}const l=new it,u=new it,c=$t(66);G.paving(l,0,-8,20,6),l.add(new O(20,.3,6),9071172,[0,.15,-13]);for(let f=-4;f<=4;f++)l.add(new O(.12,.32,6),7031354,[f*2.2,.16,-13]);return u.add(new O(30,.1,14),2776970,[0,.02,-21]),G.boat(l,-5,-19,.2),G.boat(l,6,-20,-.3),[-8,-3,3,8].forEach(f=>{l.add(new he(.22,.28,.6,10),2830134,[f,.4,-11])}),G.lifeRing(l,-6.5,-10.5),G.lifeRing(l,6.5,-10.5),G.crates(l,8,-8,c),G.crates(l,-8.5,-7.5,c),G.railing(l,-10,10,-10.2),G.lampVintage(l,u,-5,-8),G.lampVintage(l,u,5,-8),G.seagulls(l,6,0,-18,c),G.fisher(l,2,-12.5,Math.PI,c),G.fisher(l,-2.5,-12.5,Math.PI,c),J.bench(l,-4,-6.5,0),J.bench(l,4,-6.5,0),J.bin(l,5.2,-6.5),G.pigeons(l,6,0,-7,c),G.flagPole(l,9.5,-5),ti(e,l,u),e.userData.labelY=19.5,e},sphere(t){const e=new gt,n=It(1.6,2.2,2.4,qe(9274744),18);n.position.y=1.2,e.add(n);const i=gi(2.4,qe(15251514,{metalness:.9,roughness:.2,emissive:6702080,emissiveIntensity:t?.7:.2}));i.position.y=4.8,e.add(i);const r=new re(new ot(26,14),qe(2776970,{metalness:.7,roughness:.15}));r.rotation.x=-Math.PI/2,r.position.set(6,.05,6),e.add(r);const s=new it,o=new it,a=$t(77);return G.paving(s,0,-6,16,8),G.railing(s,-8,8,-9.5),G.steps(s,0,-10.5,6,3),G.flowers(s,-6,-5,3,1.6,a),G.flowers(s,6,-5,3,1.6,a),G.lampVintage(s,o,-4,-8),G.lampVintage(s,o,4,-8),J.bench(s,-3,-7.5,0),J.bench(s,3,-7.5,0),J.bin(s,4.2,-7.5),G.balloonBunch(s,o,-6.5,-7.5,a),G.cart(s,o,7,-7,-Math.PI/2),G.pigeons(s,8,0,-6,a),G.photoPerson(s,1.5,-6,Math.PI,a),G.photoPerson(s,-1.8,-5.5,.3,a),G.kid(s,.6,-7,a),G.buoys(s,o,-6,4,4),G.seagulls(s,4,4,4,a),ti(e,s,o),e.userData.labelY=8.5,e},circus(t){const e=new gt,n=It(9,9,6,qe(14274496),26);n.position.y=3,e.add(n);const i=gi(9,qe(4161471,{metalness:.4,roughness:.4}));i.scale.y=.45,i.position.y=6,e.add(i);const r=It(9.3,9.3,.8,qe(14034984),26);r.position.y=6,e.add(r);const s=ct(6,4,3,qe(15788760));s.position.set(0,2,-9),e.add(s);const o=new re(new ot(5,1.2),new bt({map:Fi("circus","ЦИРК",{bg:"#d62828",fg:"#fff",border:"#ffb703",font:'900 72px "Russo One"'})}));o.position.set(0,4.6,-10.6),o.rotation.y=Math.PI,e.add(o);const a=qe(16767370,{emissive:16764794,emissiveIntensity:t?1.6:0});for(let f=0;f<10;f++){const d=f/10*Math.PI*2,p=gi(.18,a);p.position.set(Math.cos(d)*9.35,6,Math.sin(d)*9.35),e.add(p)}const l=new it,u=new it,c=$t(88);return G.paving(l,0,-14,22,8),G.garland(l,u,-10,10,-12,5),G.garland(l,u,-8,8,-16,4.2),G.posterStand(l,u,-6,-13,0),G.posterStand(l,u,6,-13,0),G.balloonBunch(l,u,-3,-15,c),G.balloonBunch(l,u,4,-16,c),G.cart(l,u,8.5,-14,-Math.PI/2),G.cart(l,u,-8.5,-14,Math.PI/2),G.flowers(l,-10,-10,3,1.6,c),G.flowers(l,10,-10,3,1.6,c),G.lampVintage(l,u,-5,-17),G.lampVintage(l,u,5,-17),J.bench(l,-7,-16,0),J.bench(l,7,-16,0),J.bin(l,8.2,-16),G.pigeons(l,10,0,-14,c),G.photoPerson(l,2,-13,Math.PI,c),J.pedestrian(l,-2,-13.5,Math.PI,c),G.kid(l,-1.2,-12.6,c),G.kid(l,1.2,-14.5,c),G.planter(l,-2.5,-11,c),G.planter(l,2.5,-11,c),ti(e,l,u),e.userData.labelY=11.5,e},billboard(t){const e=new gt,n=It(.3,.35,8,qe(5922920),10);n.position.y=4,e.add(n);const i=new re(new ot(12,5),new bt({map:Fi("garden","ОМСК — ГОРОД-САД",{w:1024,h:420,bg:"#1f7a3d",fg:"#f6ecd9",border:"#ffb703",font:'900 110px "Russo One"'})}));i.position.y=10,i.rotation.y=Math.PI,e.add(i);const r=ct(12.4,5.4,.3,qe(2830134));r.position.set(0,10,.2),e.add(r);const s=new it,o=new it,a=$t(99);return G.ladder(s,4,1.2,0),G.buckets(s,3,2.2,a),G.van(s,-4,4,.4),G.flowers(s,0,-3,8,2,a),G.hedge(s,0,-4.6,10,0),J.bench(s,-5,-3,0),J.bin(s,-3.8,-3),G.pigeons(s,5,0,-2,a),G.worker(s,2.5,1.5,a),G.planter(s,6,-2.5,a),ti(e,s,o),e.userData.labelY=14,e},bridge(t){const e=new gt,n=qe(14034984,{emissive:5570560,emissiveIntensity:t?.6:.1,metalness:.3,roughness:.5}),i=ct(60,1.2,8,qe(4869975));i.position.y=12,e.add(i);const r=ct(60,.8,.3,n);r.position.set(0,13,-4),e.add(r);const s=r.clone();if(s.position.z=4,e.add(s),[-9.5,9.5].forEach(u=>{const c=ct(1.4,26,1.4,n);c.position.set(u-1.6,13,0),c.rotation.z=.12,e.add(c);const f=ct(1.4,26,1.4,n);f.position.set(u+1.6,13,0),f.rotation.z=-.12,e.add(f);const d=ct(4.6,1.4,1.6,n);d.position.set(u,25.5,0),e.add(d);const p=new jh({color:16734810});for(let g=1;g<=6;g++)[-1,1].forEach(_=>{const m=[new F(u,25,0),new F(u+_*g*4.4,12.6,0)];e.add(new R_(new Qt().setFromPoints(m),p))})}),t){const u=qe(16771488,{emissive:16767370,emissiveIntensity:2});for(let c=-5;c<=5;c++){const f=gi(.22,u);f.position.set(c*5.5,13.6,-4),e.add(f)}}const o=new it,a=new it,l=$t(111);return a.add(new O(70,.1,26),2776970,[0,.02,0]),[-14,14].forEach(u=>o.add(new O(3,12,6),9274744,[u,6,0])),G.railing(o,-30,-12,-8),G.railing(o,12,30,-8),G.railing(o,-30,-12,8),G.railing(o,12,30,8),G.lampVintage(o,a,-16,-7),G.lampVintage(o,a,16,-7),G.lampVintage(o,a,-16,7),G.lampVintage(o,a,16,7),J.bench(o,-20,-6.5,0),J.bench(o,20,-6.5,0),G.fisher(o,-24,-7,Math.PI,l),G.fisher(o,24,7,0,l),G.boat(o,-4,6,.1),G.buoys(o,a,-12,10,5),G.seagulls(o,6,0,0,l),G.stele(o,a,-18,-6,0),G.navLights(a,-9.5,26.4,0),G.navLights(a,9.5,26.4,0),G.pigeons(o,6,-16,-6,l),ti(e,o,a),e.userData.labelY=28,e},obelisk(t){const e=new gt,n=ct(5,1.4,5,qe(9274744));n.position.y=.7,e.add(n);const i=It(.7,1.1,14,qe(14275266),4);i.position.y=8.4,i.rotation.y=Math.PI/4,e.add(i);const r=gi(.8,qe(15251514,{emissive:11167232,emissiveIntensity:t?1.6:.3,metalness:.85,roughness:.2}));r.position.y=16,e.add(r);const s=new re(new ot(3.4,1.6),new bt({map:Fi("obelisk","ТРУДОВАЯ ДОБЛЕСТЬ",{w:768,h:360,bg:"#3a3f45",fg:"#ffd76a",border:"#e8b83a",font:'900 78px "Russo One"'})}));s.position.set(0,2.6,-1.2),s.rotation.y=Math.PI,e.add(s);const o=new it,a=new it,l=$t(122);return G.paving(o,0,-7,16,10,7301728),G.eternalFlame(o,a,0,-5),G.wreath(o,-1.4,-4.4),G.wreath(o,1.4,-4.4),G.granitePlates(o,a,0,-8.5,0,5),G.flowers(o,-5,-6,3,1.6,l),G.flowers(o,5,-6,3,1.6,l),G.bollardChain(o,-7,-10.5,7,-10.5,8),G.lampVintage(o,a,-6,-9),G.lampVintage(o,a,6,-9),G.flagPole(o,-8,-3),G.flagPole(o,8,-3),J.bench(o,-6,-11.5,0),J.bench(o,6,-11.5,0),G.pigeons(o,6,0,-8,l),J.pedestrian(o,-2,-9,Math.PI,l),J.pedestrian(o,2,-9.5,Math.PI,l),G.photoPerson(o,.5,-10,Math.PI,l),J.tree(o,-10,-1,l,t),J.tree(o,10,-1,l,t),ti(e,o,a),e.userData.labelY=18,e}};function OA(t,e){const n=FA[t](e);return n.traverse(i=>{i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0)}),n}const Be=7,Le=60,wm=8,ld={},D_=(t,e)=>ld[t]||(ld[t]=e());function kA(t){const e=new hi({side:dn,fog:!1,depthWrite:!1,uniforms:{uTop:{value:new Ue(t.top)},uHor:{value:new Ue(t.horizon)},uSun:{value:new Ue(t.sun)},uSunDir:{value:new F(...t.sunDir).normalize()},uNight:{value:t.night?1:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform vec3 uTop,uHor,uSun,uSunDir; uniform float uNight; varying vec3 vDir;
      float hash(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453); }
      void main(){
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 col = mix(uHor, uTop, smoothstep(0.0, 0.55, h));
        float s = max(dot(d, uSunDir), 0.0);
        col += uSun * (pow(s, 900.0) * 2.2 + pow(s, 10.0) * 0.35);
        if(uNight > 0.5){
          vec3 g = floor(d * 260.0);
          col += vec3(step(0.9975, hash(g)) * smoothstep(0.12, 0.4, d.y)) * 0.8;
        }
        gl_FragColor = vec4(col, 1.0);
      }`});return new re(D_("sky",()=>new Ge(420,24,16)),e)}function BA(t){const e=v_.merge([pe.fog,{uRoad:{value:new Ue(t.road)},uStripe:{value:new Ue(t.stripe)}}]);return new hi({fog:!0,uniforms:e,vertexShader:`
      #include <fog_pars_vertex>
      varying vec3 vW;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 uRoad, uStripe; varying vec3 vW;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float dash(float x, float cx, float off){ return step(abs(x - cx), 0.09) * step(mod(vW.z + off, 8.0), 4.6); }
      void main(){
        float x = vW.x;
        float grain = hash(floor(vW.xz * 3.0)) * 0.10;
        float blotch = hash(floor(vW.xz * 0.12)) * 0.07;
        vec3 col = uRoad * (0.92 + grain + blotch);
        float wear = step(abs(x - 1.75), 0.55) + step(abs(x - 5.25), 0.55)
                   + step(abs(x + 1.75), 0.55) + step(abs(x + 5.25), 0.55);
        col *= 1.0 - wear * 0.05;
        float m = dash(x, 0.0, 0.0) + dash(x, 3.5, 4.0) + dash(x, -3.5, 4.0) + step(abs(abs(x) - 6.65), 0.11);
        col = mix(col, uStripe, clamp(m, 0.0, 1.0) * 0.92);
        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }`})}function N_(t){const e=new gt,n=$t(t),i=new ze({color:new Ue().setHSL(n(),.45,.42),roughness:.85}),r=new ze({color:2830392,roughness:.9}),s=new ze({color:15251850,roughness:.7}),o=new re(new O(.14,.5,.14),r);o.position.set(-.09,.25,0);const a=o.clone();a.position.x=.09;const l=new re(new he(.16,.21,.55,10),i);l.position.y=.78;const u=new re(new Ge(.13,12,10),s);u.position.y=1.18;const c=new re(new Ge(.135,12,8,0,Math.PI*2,0,Math.PI/2),new ze({color:2760984}));c.position.y=1.2;const f=new re(new O(.09,.45,.09),i);f.position.set(-.25,.8,0);const d=f.clone();return d.position.x=.25,e.add(o,a,l,u,c,f,d),e.traverse(p=>{p.isMesh&&(p.castShadow=!0)}),e.scale.setScalar(1.25),e.userData.anim={legL:o,legR:a,armL:f,armR:d,phase:n()*6},e}function zA(t,e){const n=new gt,i=t.night,r=PA(i),s=LA(),o=new re(D_("road",()=>new ot(Be*2,Le)),BA(t));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,n.add(o);const a=new it,l=new it,u=new it,c=new it,f=new it,d=new it,p=new it;[-1,1].forEach(N=>{const U=p.scaleUV(new O(3,.22,Le),1.5,30);p.add(U,16777215,[N*(Be+1.5),.11,0]),a.add(new O(.25,.3,Le),12104356,[N*(Be+.12),.15,0])}),[-1,1].forEach((N,U)=>{const B=N*(Be+1.1),L=U*30-15;a.add(new he(.09,.12,7,8),3817285,[B,3.5,L]),a.add(new O(1.6,.08,.08),3817285,[B-N*.8,6.9,L]),J.bulb(c,B-N*1.5,6.85,L),i&&J.lightPool(f,B-N*1.5,L,16767370),t.id===1&&J.mast(a,N*(Be+1.4),L+15,N)});for(let N=0;N<3;N++)J.manhole(d,Ws([1.75,5.25,-1.75,-5.25])+(e()-.5),-Le/2+e()*Le);for(let N=0;N<4;N++)J.patch(d,(e()-.5)*12,-Le/2+e()*Le,e);for(let N=0;N<5;N++)J.crack(d,(e()-.5)*13,-Le/2+e()*Le,e);const g=i?["garage","industrial","block","garage","cross"]:["block","block","private","garage","cross"],_=g[Math.floor(e()*g.length)],m=(N,U,B,L,Y,Z)=>{l.addUV(new O(L,Y,Z),r.rect(Math.floor(e()*8)),[U,Y/2,B]),J.roofSlab(a,L,Z,U,Y/2+.25,B),J.ac(a,U+L*.2,Y/2+.9,B+Z*.15),e()>.5&&J.antenna(a,U-L*.25,Y/2+1.6,B-Z*.2),e()>.4&&J.tank(a,U,Y/2+1,B-Z*.25),e()>.6&&J.dish(a,U-N*(Z/2+.2),Y*.7,B);for(let ae=1;ae<Math.floor(Y/3);ae+=2)J.balcony(a,U-N*(Z/2+.45),1.5+ae*3,B+(e()-.5)*L*.5,N>0?-Math.PI/2:Math.PI/2)};if([-1,1].forEach(N=>{const U=N>0?-Math.PI/2:Math.PI/2;if(_==="block"||_==="cross"){let B=-Le/2+4;for(let L=0;L<5;L++){const Y=8+e()*5,Z=10+e()*14,ae=8+e()*4;if(m(N,N*(Be+7+ae/2),B+Y/2,ae,Z,Y),B+=Y+1.2,L===2){const Ae=N*(Be+3.6),Qe=B;J.kiosk(a,Ae,Qe,U),u.addUV(new ot(2.2,1.1),s.rect(Math.floor(e()*4)),[Ae-N*1.15,2.2,Qe],[0,U,0]),i&&J.lightPool(f,Ae-N*1.6,Qe,16756838)}}for(let L=0;L<3;L++)m(N,N*(Be+22+e()*6),-Le/2+8+L*20+e()*6,10+e()*8,20+e()*26,10+e()*6);for(let L=0;L<2;L++)m(N,N*(Be+38+e()*8),-Le/2+14+L*30+e()*8,12+e()*10,30+e()*34,12+e()*8);J.bench(a,N*(Be+2.4),-Le/2+12,U),J.bin(a,N*(Be+2.4),-Le/2+14),J.roadSign(a,N*(Be+.9),-Le/2+4,e()>.5?"speed":"main",U);for(let L=0;L<4;L++)J.tree(a,N*(Be+3.2+e()),-Le/2+e()*Le,e,i);J.pedestrian(a,N*(Be+1.8),-Le/2+20,U+(e()-.5),e),e()>.4&&J.pedestrian(a,N*(Be+2.2),-Le/2+40,U+(e()-.5),e)}else if(_==="private"){for(let B=0;B<3;B++)J.house(a,N*(Be+9+e()*3),-Le/2+8+B*18+e()*4,U,e);for(let B=0;B<5;B++)J.birch(a,N*(Be+3.4+e()*1.5),-Le/2+e()*Le,e);for(let B=0;B<2;B++)m(N,N*(Be+26+e()*6),-Le/2+10+B*30,10,16+e()*14,10);J.bin(a,N*(Be+2.2),-Le/2+20),J.playground(a,N*(Be+6),-Le/2+30),J.parkedCar(a,N*(Be+4.5),-Le/2+12,U,e),J.pedestrian(a,N*(Be+1.9),-Le/2+26,U,e)}else if(_==="garage"){J.garageRow(a,N*(Be+8),-Le/2+6,6,U),J.garageRow(a,N*(Be+13),-Le/2+12,5,U);for(let B=0;B<4;B++)J.poplar(a,N*(Be+3.4+e()),-Le/2+e()*Le,e);for(let B=0;B<2;B++)m(N,N*(Be+26+e()*6),-Le/2+12+B*28,12,18+e()*20,12);J.roadSign(a,N*(Be+.9),-Le/2+10,"speed",U),J.container(a,N*(Be+4.6),-Le/2+40,U,e),J.parkedCar(a,N*(Be+4.4),-Le/2+20,U,e),J.parkedCar(a,N*(Be+4.4),-Le/2+25,U,e)}else{J.warehouse(a,N*(Be+12),-Le/2+14,U),J.warehouse(a,N*(Be+12),-Le/2+40,U);for(let B=0;B<3;B++)J.poplar(a,N*(Be+3.4),-Le/2+8+B*20,e);for(let B=0;B<3;B++)m(N,N*(Be+30+e()*8),-Le/2+6+B*20,14,22+e()*26,12);u.addUV(new ot(6,2.4),s.rect(3),[N*(Be+4),5,-Le/2+28],[0,U,0]),J.signPost(a,N*(Be+4),-Le/2+28,U),J.container(a,N*(Be+5),-Le/2+52,U,e)}for(let B=0;B<2;B++)J.pigeon(a,N*(Be+1.6+e()),-Le/2+e()*Le,e);J.clutter(a,d,N,e)}),_==="cross"){const N=new re(new O(Be*2,.24,4.6),new ze({color:t.road,roughness:1}));N.position.y=.12,N.receiveShadow=!0,n.add(N);const U=new bt({color:15263970});for(let B=0;B<8;B++){const L=new re(new ot(.7,4.2),U);L.rotation.x=-Math.PI/2,L.position.set(-6+B*1.72,.25,0),n.add(L)}J.roadArrow(d,1.75,9),J.roadArrow(d,5.25,9),J.pedestrian(a,Be+1.8,2.5,-Math.PI/2,e),J.pedestrian(a,-Be-1.8,-2.5,Math.PI/2,e)}const h=new ze({vertexColors:!0,roughness:.85}),v=new ze({map:r.map,emissiveMap:r.emissive,emissive:16777215,emissiveIntensity:i?.85:0,roughness:.9}),x=new bt({map:s.map}),M=new ze({color:16773824,emissive:16767370,emissiveIntensity:i?2.4:.15}),D=new bt({vertexColors:!0,transparent:!0,opacity:.32,blending:Bi,depthWrite:!1}),C=new ze({vertexColors:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),b=new ze({map:IA(),roughness:.95}),T=a.build(h);T&&n.add(T);const w=l.build(v);w&&n.add(w);const y=u.build(x,!1);y&&n.add(y);const I=c.build(M,!1);I&&n.add(I);const W=f.build(D,!1);W&&n.add(W);const V=d.build(C,!1);V&&n.add(V);const $=p.build(b);if($&&n.add($),t.id===1){const N=new jh({color:2237996});[-3.5,3.5].forEach(U=>{const B=[new F(U,6.6,-Le/2),new F(U,6.6,Le/2)];n.add(new R_(new Qt().setFromPoints(B),N))})}return n}function HA(t,e){const n=new gt,i=new ze({color:2845872,roughness:.5,metalness:.4}),r=new ze({color:10470621,transparent:!0,opacity:.35,roughness:.1,metalness:.6}),s=new re(new O(4.4,.15,1.8),i);s.position.y=2.6,s.castShadow=!0,n.add(s);const o=new re(new O(4.4,2.2,.08),r);o.position.set(0,1.4,.85),n.add(o),[-2.1,2.1].forEach(h=>{const v=new re(new O(.12,2.6,.12),i);v.position.set(h,1.3,.8),n.add(v)});const a=new re(new O(3.4,.12,.5),new ze({color:9071172}));a.position.set(0,.75,.5),n.add(a);const l=new re(new ot(1.2,1.7),new bt({map:Fi("ad_"+e,"ПАЗик — наш выбор!",{w:384,h:540,bg:"#fb8500",fg:"#20242c",border:"#20242c",font:"900 52px Rubik"})}));l.position.set(-1.5,1.5,.78),l.rotation.y=Math.PI,n.add(l);const u=new re(new he(.22,.26,.7,10),new ze({color:4151876}));u.position.set(2.5,.35,.4),n.add(u);const c=new re(new ot(1.5,.5),new bt({map:Fi("stop_"+e,e,{w:512,h:170,bg:"#2b6cb0",fg:"#fff",border:"#ffb703",font:"700 56px Rubik"})}));c.position.set(0,2.95,0),c.rotation.y=Math.PI,n.add(c);const f=new re(new he(.06,.06,3.2,8),i);f.position.set(2.6,1.6,-.6),n.add(f);const d=new re(new ot(.7,.7),new bt({map:Fi("busflag","А",{w:128,h:128,bg:"#ffb703",fg:"#20242c",border:"#20242c",font:'900 84px "Russo One"'})}));d.position.set(2.6,3.3,-.6),d.rotation.y=Math.PI,n.add(d);const p=new bt({color:15263970});for(let h=0;h<7;h++){const v=new re(new ot(.7,3.4),p);v.rotation.x=-Math.PI/2,v.position.set(-5.4+h*1.8,.02,-8),n.add(v)}const g=new it,_=$t(e.length*31);for(let h=0;h<4;h++)J.pigeon(g,-1.5+_()*3.5,-1.6-_()*1.5,_);const m=g.build(new ze({vertexColors:!0,roughness:.9}),!1);return m&&n.add(m),n}function VA(t,e=!1){const n=new gt,i=e?4.2:3.4,r=[12597547,2719929,2600544,9323693,13849600,8359053,15844367],s=e?15262938:r[Math.floor(Math.random()*r.length)],o=new it,a=new it,l=new it;o.add(new O(1.8,e?1.7:1,i),s,[0,e?1.2:.8,0]),o.add(new O(1.84,.2,.15),2303531,[0,.45,-i/2]),o.add(new O(1.84,.2,.15),2303531,[0,.45,i/2]),[-.95,.95].forEach(d=>o.add(new O(.06,.14,.1),2303531,[d,1.25,-i/2+.5])),[[-.9,-1.1],[.9,-1.1],[-.9,1.1],[.9,1.1]].forEach(([d,p])=>o.add(new he(.34,.34,.25,12),1315860,[d,.34,p],[0,0,Math.PI/2])),e?a.add(new O(1.82,.5,1),1846074,[0,1.7,-1.4]):a.add(new O(1.6,.65,1.8),1846074,[0,1.6,.1]),[-.6,.6].forEach(d=>{l.add(new O(.28,.16,.06),16773824,[d,.8,-i/2-.02]),l.add(new O(.28,.16,.06),7999504,[d,.8,i/2+.02])});const u=o.build(new ze({vertexColors:!0,roughness:.4,metalness:.3})),c=a.build(new ze({vertexColors:!0,roughness:.15,metalness:.8})),f=l.build(new ze({vertexColors:!0,emissive:16777215,emissiveIntensity:t?1.6:.4}),!1);return n.add(u,c,f),t&&[-.6,.6].forEach(d=>{const p=new vo(new ns({map:$c(),color:16771488,transparent:!0,opacity:.5,depthWrite:!1,blending:Bi}));p.scale.set(1,1,1),p.position.set(d,.8,-i/2-.1),n.add(p)}),n.userData.halfW=.95,n.userData.halfL=e?2.15:1.75,n}function GA(){const t=new re(new Xh(.95,18),new bt({color:1053205}));return t.rotation.x=-Math.PI/2,t.position.y=.02,t.scale.x=1.3,t}function WA(){const t=new gt,e=new re(new Gt(.26,.72,12),new ze({color:16738816,roughness:.6}));e.position.y=.36,e.castShadow=!0,t.add(e);const n=new re(new he(.19,.22,.12,12),new ze({color:16777215}));return n.position.y=.4,t.add(n),t.userData.halfW=.3,t.userData.halfL=.3,t}class jA{constructor(e,n=220){this.count=n,this.pos=new Float32Array(n*3),this.col=new Float32Array(n*3),this.size=new Float32Array(n),this.life=new Float32Array(n),this.vel=new Float32Array(n*3),this.grav=new Float32Array(n),this.drag=new Float32Array(n),this.maxLife=new Float32Array(n),this.cursor=0;const i=new Qt;i.setAttribute("position",new nn(this.pos,3)),i.setAttribute("aColor",new nn(this.col,3)),i.setAttribute("aSize",new nn(this.size,1)),i.setAttribute("aLife",new nn(this.life,1));const r=new hi({transparent:!0,depthWrite:!1,blending:Bi,uniforms:{uMap:{value:$c()}},vertexShader:`
        attribute vec3 aColor; attribute float aSize; attribute float aLife;
        varying vec3 vC; varying float vL;
        void main(){
          vC = aColor; vL = aLife;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (240.0 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uMap; varying vec3 vC; varying float vL;
        void main(){
          vec4 t = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vC, t.a * vL);
        }`});this.points=new mA(i,r),this.points.frustumCulled=!1,e.add(this.points)}spawn(e,n,i,r,s,o,a,l,u,c=0,f=0){const d=this.cursor;this.cursor=(this.cursor+1)%this.count,this.pos.set([e,n,i],d*3),this.vel.set([r,s,o],d*3),this.col.set(a,d*3),this.size[d]=l,this.life[d]=1,this.maxLife[d]=u,this.grav[d]=c,this.drag[d]=f}burst(e,n,i,r,s,o=4,a=.5,l=.6,u=-9){for(let c=0;c<r;c++){const f=Math.random()*Math.PI*2,d=Math.random()*Math.PI-Math.PI/2,p=o*(.4+Math.random()*.6);this.spawn(e,n,i,Math.cos(f)*Math.cos(d)*p,Math.sin(d)*p+2,Math.sin(f)*Math.cos(d)*p,s,a*(.6+Math.random()*.8),l*(.6+Math.random()*.8),u,1.5)}}update(e){for(let i=0;i<this.count;i++){if(this.life[i]<=0)continue;if(this.life[i]-=e/this.maxLife[i],this.life[i]<=0){this.life[i]=0,this.size[i]=0;continue}const r=i*3;this.vel[r+1]+=this.grav[i]*e;const s=1-this.drag[i]*e;this.vel[r]*=s,this.vel[r+1]*=s,this.vel[r+2]*=s,this.pos[r]+=this.vel[r]*e,this.pos[r+1]+=this.vel[r+1]*e,this.pos[r+2]+=this.vel[r+2]*e}const n=this.points.geometry;n.attributes.position.needsUpdate=!0,n.attributes.aLife.needsUpdate=!0,n.attributes.aSize.needsUpdate=!0,n.attributes.aColor.needsUpdate=!0}}function XA(t,e){const n=AA(),i=[];for(let r=0;r<7;r++){const s=new ns({map:n,transparent:!0,opacity:e?.28:.75,depthWrite:!1,color:e?16756874:16777215}),o=new vo(s);o.scale.set(60+Math.random()*50,24+Math.random()*16,1),o.position.set(Dt(-160,160),55+Math.random()*40,-Dt(60,320)),t.add(o),i.push(o)}return i}function qA(t,e){return e.landmarks.map(n=>{const i=OA(n.key,e.night),r=n.side===0?0:n.side*(Be+13);i.position.set(r,0,n.z),n.side!==0&&(i.rotation.y=n.side>0?Math.PI/2:-Math.PI/2),t.add(i);const s=new vo(new ns({map:Fi("lbl_"+n.key,`${n.emoji} ${n.name}`,{w:768,h:160,bg:"#f6ecd9",fg:"#20242c",border:"#fb8500",font:"700 62px Rubik"}),transparent:!0,depthWrite:!1}));return s.scale.set(9,1.9,1),s.position.set(r,(i.userData.labelY||8)+2,n.z),t.add(s),{...n,group:i,label:s,found:!1}})}const Nr={ours:[1.75,5.25],oncoming:[-1.75,-5.25]},to={g:14,y:2.5,r:11},Em=to.g+to.y+to.r;class YA{constructor(e,n,i,r){this.z=n,this.offset=i,this.state="green",this.cycle=0,this.lastPenalty=-1;const s=new gt,o=Sm(r);o.position.set(7.9,.22,n+6.5),s.add(o);const a=Sm(r);a.position.set(-7.9,.22,n-6.5),a.rotation.y=Math.PI,s.add(a),this.lamps=[],[o,a].forEach(d=>d.traverse(p=>{p.isMesh&&p.material&&p.material.emissive&&this.lamps.push(p)}));const l=new it;for(let d=0;d<8;d++)l.add(new ot(.7,4.4),15263970,[-6+d*1.72,.02,n],[-Math.PI/2,0,0]);l.add(new ot(6.4,.4),15263970,[3.4,.02,n+7],[-Math.PI/2,0,0]),l.add(new ot(6.4,.4),15263970,[-3.4,.02,n-7],[-Math.PI/2,0,0]);const u=l.build(new bt({vertexColors:!0}),!1);u&&s.add(u),this.crossers=[];for(let d=0;d<2;d++){const p=N_(n*7+d*31);p.visible=!1,e.add(p),this.crossers.push({mesh:p,t:Math.random(),side:d?1:-1,off:(d-.5)*1.6})}const c=new it;c.add(new O(.3,1.5,.3),9323693,[8.6,.75,n+8]),c.add(new Ge(.14,8,6),15251850,[8.6,1.62,n+8]),c.add(new O(.3,1.4,.3),2600544,[-8.6,.7,n-8]),c.add(new Ge(.14,8,6),15251850,[-8.6,1.52,n-8]);const f=c.build(new ze({vertexColors:!0,roughness:.85}),!1);f&&s.add(f),e.add(s),this.group=s}update(e,n){const i=(e+this.offset)%Em;this.cycle=Math.floor((e+this.offset)/Em),this.state=i<to.g?"green":i<to.g+to.y?"yellow":"red";for(const r of this.lamps){const s=r.material.emissive,o=s.r>.5&&s.g<.3,a=s.r>.5&&s.g>.3,l=s.g>.5&&s.r<.5,u=o&&this.state==="red"||a&&this.state==="yellow"||l&&this.state==="green";r.material.emissiveIntensity=u?2.4:.1}for(const r of this.crossers){const s=this.state==="red";if(r.mesh.visible=s,!s){r.t=0;continue}r.t+=n/7,r.t>1&&(r.t=0);const o=r.side*(8.5-17*r.t);r.mesh.position.set(o,.22,this.z+r.off),r.mesh.rotation.y=r.side>0?-Math.PI/2:Math.PI/2;const a=r.mesh.userData.anim,l=Math.sin(performance.now()/90+a.phase)*.55;a.legL.rotation.x=l,a.legR.rotation.x=-l,a.armL.rotation.x=-l*.7,a.armR.rotation.x=l*.7}}}class $A{constructor(e,n,i,r){this.scene=e,this.level=n,this.diff=i,this.audio=r,this.t=0,this.honkT=0,this.intersections=(n.signals||[]).map((s,o)=>new YA(e,s,o*9.3,n.night)),this.cars=[];for(let s=0;s<26;s++){const o=s%7===6,a=VA(n.night,o);a.visible=!1,e.add(a),this.cars.push({mesh:a,active:!1,dir:-1,lane:1.75,laneFrom:1.75,laneT:1,f:0,v:0,v0:10,halfL:a.userData.halfL,halfW:a.userData.halfW,cooldown:0,wait:0,truck:o,lcCooldown:Dt(0,6),yawS:0,busLeader:!1})}this.closures=[],this.spawnT=0}setClosures(e){this.closures=e}logicLane(e){return e.laneT<.5?e.laneFrom:e.lane}spawn(e,n){const i=this.cars.find(a=>!a.active);if(!i)return;const r=e===-1?Nr.ours:Nr.oncoming,s=Ws(r),o=e===-1?n+Dt(70,230):n-Dt(90,250);this.cars.some(a=>a.active&&a.dir===e&&this.logicLane(a)===s&&Math.abs(a.f-o)<26)||(i.active=!0,i.dir=e,i.lane=s,i.laneFrom=s,i.laneT=1,i.f=o,i.v0=i.truck?Dt(6,8):e===-1?Dt(8,13):Dt(12,18),i.v=i.v0*Dt(.7,1),i.wait=0,i.cooldown=0,i.lcCooldown=Dt(2,8),i.yawS=0,i.busLeader=!1,i.mesh.visible=!0,i.mesh.rotation.y=e===1?Math.PI:0)}update(e,n){this.t+=e;for(const c of this.intersections)c.update(this.t,e);const i=this.diff,r=this.level.rush||1,s=Math.round(7*this.level.traffic*i.traffic*r);if(this.spawnT-=e,this.spawnT<=0){this.spawnT=.5;const c=this.cars.filter(d=>d.active&&d.dir===-1).length,f=this.cars.filter(d=>d.active&&d.dir===1).length;c<s&&this.spawn(-1,-n.z),f<Math.max(3,Math.round(s*i.oncoming*1.6))&&this.spawn(1,n.z)}const o=Nr.ours.find(c=>Math.abs(n.x-c)<1.6),a=Nr.oncoming.find(c=>Math.abs(n.x-c)<1.6),l=n.v<.5;let u=!1;for(const c of this.cars){if(!c.active)continue;const f=c.dir===-1?o:a,d=c.dir===-1?-n.z:n.z,p=this.logicLane(c);let g=1e9,_=c.v0;for(const U of this.cars){if(!U.active||U===c||U.dir!==c.dir||this.logicLane(U)!==p)continue;const B=U.f-U.halfL-(c.f+c.halfL);B>.2&&B<g&&(g=B,_=U.v)}let m=1e9,h=c.v0;for(const U of this.cars){if(!U.active||U===c||U.dir!==c.dir||Math.abs(U.mesh.position.x-c.mesh.position.x)>1.7)continue;const B=U.f-U.halfL-(c.f+c.halfL);B>-.5&&B<m&&(m=B,h=U.v)}if(c.busLeader=!1,f!==void 0){const U=d-2.3-(c.f+c.halfL);U>.2&&U<g&&(g=U,_=n.v,c.busLeader=!0),U>-.5&&U<m&&(m=U,h=n.v)}let v=null;for(const U of this.intersections){const L=(c.dir===-1?-(U.z+7):U.z-7)-(c.f+c.halfL);if(L>-1&&L<70){v={it:U,g:L};break}}let x=null;for(const U of this.closures){if(c.dir!==-1||p!==U.lane)continue;const B=-U.z1-(c.f+c.halfL);if(B>-1&&B<55){x={g:B,z:U};break}}const M=2.2,D=2.5,C=1.1,b=2.4,T=c.v-_,w=b+Math.max(0,c.v*C+c.v*T/(2*Math.sqrt(M*D)));let y=M*(1-Math.pow(c.v/c.v0,4)-Math.pow(w/Math.max(g,.1),2));if(v&&v.it.state!=="green"&&(v.g>c.v*1.1||v.it.state==="red")&&(y=Math.min(y,-(c.v*c.v)/(2*Math.max(v.g-.8,.4)))),x){const U=Nr.ours.find(L=>L!==p);!this.cars.some(L=>L.active&&L.dir===-1&&this.logicLane(L)===U&&Math.abs(L.f-c.f)<16)&&c.laneT>=1?(c.laneFrom=c.lane,c.lane=U,c.laneT=0):y=Math.min(y,-(c.v*c.v)/(2*Math.max(x.g-1,.4)))}m<3&&(y=Math.min(y,-(c.v*c.v)/(2*Math.max(m-.6,.3)),h-c.v-4)),g<.8&&(y=Math.min(y,_-c.v-3)),c.lcCooldown-=e;const I=c.busLeader&&l;if(c.laneT>=1&&c.lcCooldown<=0&&!I&&c.v<c.v0*.55&&g<12&&!x){const B=(c.dir===-1?Nr.ours:Nr.oncoming).find(Y=>Y!==p);!this.cars.some(Y=>Y.active&&Y.dir===c.dir&&this.logicLane(Y)===B&&Math.abs(Y.f-c.f)<18)?(c.laneFrom=c.lane,c.lane=B,c.laneT=0,c.lcCooldown=8):c.lcCooldown=2}y=Gs(y,-9,M),c.v=Math.max(0,c.v+y*e),c.f+=c.v*e,c.laneT<1&&(c.laneT=Math.min(1,c.laneT+e/1.4));const W=c.mesh.position.x,V=c.laneFrom+(c.lane-c.laneFrom)*(c.laneT*c.laneT*(3-2*c.laneT));c.mesh.position.set(V,0,c.dir===-1?-c.f:c.f);const $=(V-W)/Math.max(e,1e-4),N=Gs(Math.atan2($,Math.max(c.v,1.5)),-.4,.4)*(c.dir===-1?-1:1);c.yawS=Hn(c.yawS,N,8,e),c.mesh.rotation.y=(c.dir===1?Math.PI:0)+c.yawS,c.cooldown-=e,c.v<.4&&c.busLeader&&g<14?(c.wait+=e,c.wait>2.5&&(c.wait=-Dt(2,5),u=!0)):c.wait=Math.max(0,c.wait-e),c.dir===-1?(c.f<d-70||c.f>d+320)&&(c.active=!1,c.mesh.visible=!1):(c.f>d+60||c.f<d-320)&&(c.active=!1,c.mesh.visible=!1)}return this.honkT-=e,u&&this.honkT<=0&&(this.honkT=1.6,this.audio.horn()),{busLaneO:o,busLaneN:a}}nextSignal(e){let n=null;for(const i of this.intersections){const r=e-i.z;r>-6&&r<150&&(!n||r<n.dist)&&(n={state:i.state,dist:Math.round(r),it:i})}return n}checkRedRun(e,n){for(const i of this.intersections){const r=i.z+7;if(e>r&&n<=r&&i.state==="red"&&i.lastPenalty!==i.cycle)return i.lastPenalty=i.cycle,i}return null}collide(e){for(const n of this.cars){if(!n.active||n.cooldown>0)continue;const i=n.mesh.position.z-e.z,r=Math.abs(n.mesh.position.x-e.x)<(n.halfW+1.15)*.85,s=Math.abs(i)<(n.halfL+2.3)*.85;if(r&&s)return n.cooldown=this.diff.cooldown,{car:n,rel:n.dir===1?e.v+n.v:Math.abs(e.v-n.v)}}return null}}const KA=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"];class ZA{constructor(e,n){const i=de.getState();this.level=Jr.find(p=>p.id===n),this.diff=uo[i.settings.diff],this.quality=i.settings.quality,this.container=e,this.disposed=!1,this.finished=!1,this.state="countdown",this.countT=3.4,this.timeScale=1,this.trauma=0,this.runTime=0,this.speed=0,this.dist=0,this.x=3.5,this.vx=0,this.steer=0,this.rollS=new sd(70,12),this.pitchS=new sd(60,11),this.bobS=new sd(90,10),this.hudT=0,this.curbT=0,this.qte=null,this.boardingStop=null,this.phase=null,this.boardT=0,this.boarded=0,this.totalPax=0,this.exhaustT=0;const r=e.clientWidth||800,s=e.clientHeight||600;this.renderer=new fA({antialias:!0,powerPreference:"high-performance"}),this.applyQuality(),this.renderer.setSize(r,s),this.renderer.outputColorSpace=Ln,this.renderer.toneMapping=$v,this.renderer.toneMappingExposure=this.level.night?1.05:1.1,this.renderer.shadowMap.enabled=this.quality!=="low",this.renderer.shadowMap.type=qv,e.appendChild(this.renderer.domElement),this.scene=new b_,this.scene.fog=new Wh(this.level.sky.fog,this.level.sky.fogD);const o=new Uf(this.renderer);this.scene.environment=o.fromScene(new yA,.04).texture,this.scene.environmentIntensity=this.level.night?.22:.45,o.dispose(),this.camera=new In(62,r/s,.1,500),this.camPos=new F(this.x,5,10),this.camLook=new F(this.x,1.5,-8),this.scene.add(kA(this.level.sky)),this.scene.add(new gA(this.level.night?9071258:12573183,this.level.night?2760752:5925450,this.level.night?.55:.95)),this.sun=new xA(this.level.sky.sun,this.level.night?1.5:1.6),this.sun.castShadow=this.quality!=="low";const a=this.quality==="high"?2048:1024;this.sun.shadow.mapSize.set(a,a),Object.assign(this.sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:140}),this.sun.shadow.bias=-6e-4,this.scene.add(this.sun,this.sun.target);const l=new re(new ot(600,900),new ze({color:this.level.ground,roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=-.05,l.receiveShadow=!0,this.scene.add(l),this.ground=l;const u=$t(this.level.id*1337);this.chunks=[];for(let p=0;p<wm;p++){const g=zA(this.level,u);g.position.z=30-p*Le,this.scene.add(g),this.chunks.push(g)}if(this.clouds=XA(this.scene,this.level.night),this.skyline=DA(this.level),this.scene.add(this.skyline),this.landmarks=qA(this.scene,this.level),this.stops=this.level.stops.map((p,g)=>{const _=HA(this.level,p.name);_.position.set(Be+2.2,.22,p.z),_.rotation.y=-Math.PI/2,this.scene.add(_);const m=2+(g*7+this.level.id)%3,h=[];for(let v=0;v<m;v++){const x=N_(g*100+v*13+5);x.position.set(Be+1.3,.22,p.z-1.2+v*.9),x.rotation.y=-Math.PI/2,this.scene.add(x),h.push({mesh:x,state:"wait",delay:.3+v*.5})}return{...p,group:_,people:h,served:!1,missed:!1}}),this.hintMeshes=[],this.diff.hints>=2){const p=new bt({color:16758531,transparent:!0,opacity:.55});for(const g of this.stops)[30,23,17].forEach((_,m)=>{const h=new re(new ot(6.2,.5-m*.1),p);h.rotation.x=-Math.PI/2,h.position.set(3.4,.018,g.z+_),this.scene.add(h),this.hintMeshes.push(h)})}this.hazards=[];const c=$t(this.level.id*777);for(let p=-140;p>-this.level.length+80;p-=(90+c()*90)/this.diff.hazardDensity){if(this.stops.some(m=>Math.abs(m.z-p)<30))continue;const g=GA();g.position.set(Ws([1.75,5.25])+(c()-.5),.02,p),this.scene.add(g);const _={mesh:g,z:p,x:g.position.x,done:!1,type:"pothole",warned:!1,marker:null};if(this.diff.hints>=2){const m=new vo(new ns({map:$c(),color:16758531,transparent:!0,opacity:.8,depthWrite:!1,blending:Bi}));m.scale.set(1.6,1.6,1),m.position.set(g.position.x,1.1,p),m.visible=!1,this.scene.add(m),_.marker=m}this.hazards.push(_)}for(let p=0;p<this.diff.cones;p++){const g=-300-p*600-c()*200;for(let _=0;_<4;_++){const m=WA();m.position.set(5.9-_*.7,0,g-_*3),this.scene.add(m),this.hazards.push({mesh:m,z:m.position.z,x:m.position.x,done:!1,type:"cone",fly:null})}}this.bus=bA(this.level.route,this.level.night),this.bus.position.set(this.x,0,0),this.scene.add(this.bus),this.particles=new jA(this.scene,this.quality==="low"?120:240),this.traffic=new $A(this.scene,this.level,this.diff,tt);const f=this.hazards.filter(p=>p.type==="cone").map(p=>p.z).sort((p,g)=>p-g),d=[];for(const p of f){const g=d[d.length-1];g&&p-g.z1<14?g.z1=p:d.push({z0:p,z1:p,lane:5.25})}this.traffic.setClosures(d.map(p=>({z0:p.z0-8,z1:p.z1+8,lane:p.lane}))),this.spawnT=0,this._onResize=()=>{const p=e.clientWidth,g=e.clientHeight;!p||!g||(this.camera.aspect=p/g,this.camera.updateProjectionMatrix(),this.renderer.setSize(p,g))},this._ro=new ResizeObserver(this._onResize),this._ro.observe(e),this._onVis=()=>{document.hidden&&de.getState().screen==="game"&&de.getState().setPaused(!0)},document.addEventListener("visibilitychange",this._onVis),tt.startEngine(),this.last=performance.now(),this._loop=this._loop.bind(this),this._raf=requestAnimationFrame(this._loop)}applyQuality(){const e=this.quality==="low"?1:this.quality==="medium"?Math.min(devicePixelRatio,1.5):Math.min(devicePixelRatio,2);this.renderer.setPixelRatio(e)}setQuality(e){this.quality=e,this.applyQuality(),this.renderer.shadowMap.enabled=e!=="low",this.sun.castShadow=e!=="low",this.scene.traverse(n=>{n.material&&(n.material.needsUpdate=!0)}),this._onResize()}startQTE(e,n,i,r=0){this.qte={kind:e,keys:n,i:0,tLeft:i/1e3,perKey:i/1e3,seq:Date.now(),pax:r},de.getState().setQTE({kind:e,keys:n,index:0,perKeyMs:i,seqId:this.qte.seq,feedback:null,pax:r}),e==="hazard"&&tt.tone(980,.1,"square",.16),e==="payment"&&tt.tone(760,.1,"triangle",.16)}qteKey(e){const n=this.qte;if(!n)return;const i=e===n.keys[n.i],r=de.getState();if(n.kind==="payment"){const s=i?n.pax*Xo:Math.floor(n.pax*Xo*.4);r.addScore(s),r.addPassengers(n.pax),i?(r.toast("success",`💰 Оплата принята: ${n.pax} × ${Xo} = +${s} ₽`),tt.coin(),tt.good(),this.particles.burst(this.bus.position.x+1.3,1.7,this.bus.position.z-1.3,12,[1,.85,.2],3,.45,.6,-4)):(r.toast("danger",`🐇 Не успел! Часть уехала зайцами: +${s} ₽`),tt.bad())}else n.kind==="hazard"&&(i?(r.addScore(20),r.toast("success","🕳️ Увернулся от ямы! +20 ₽"),tt.good(),this.bobS.impulse(2.2),this.rollS.impulse(e==="ArrowLeft"?-1.5:1.5)):this.potholeHit());r.qteFeedback(n.i,i),this.advanceQTE()}advanceQTE(){const e=this.qte;if(e.i++,e.i>=e.keys.length){const n=e.kind;this.qte=null,de.getState().setQTE(null),n==="payment"?this.finishBoarding():this.timeScale=1}else e.tLeft=e.perKey,de.getState().setQTE({kind:e.kind,keys:e.keys,index:e.i,perKeyMs:e.perKey*1e3,seqId:e.seq,feedback:null,pax:e.pax})}potholeHit(){const e=Math.round(12*this.diff.dmg);de.getState().damage(e,"pothole"),de.getState().toast("danger",`💥 Яма! −${e} состояния`),tt.thud(!1),this.trauma=Math.min(1,this.trauma+.5),this.bobS.impulse(-3.5),this.pitchS.impulse(-2),this.speed*=.8,this.particles.burst(this.bus.position.x,.3,this.bus.position.z-1.5,10,[.4,.35,.3],3,.5,.5,-8)}beginBoarding(e){this.state="boarding",this.boardingStop=e,this.phase="walking",this.boardT=0,this.boarded=0,this.speed=0,this.vx=0,tt.door(),de.getState().toast("info",`🚏 «${e.name}» — двери открыты, пассажиры заходят`)}finishBoarding(){const e=this.boardingStop;e.served=!0,this.phase=null;const n=de.getState();n.addScore(40),de.setState(i=>({stopsServed:i.stopsServed+1})),n.toast("success","✅ Остановка обслужена · +40 ₽"),tt.door(),this.boardingStop=null,e===this.stops[this.stops.length-1]?(this.state="finished",this.finished=!0,setTimeout(()=>{this.disposed||de.getState().finish(!0)},800)):this.state="driving"}showHead(){const e=this.bus.userData.heads;this.totalPax<e.length&&(e[this.totalPax].visible=!0),this.totalPax++}spawnCar(e=null,n=null){const i=this.cars.find(l=>!l.active);if(!i)return;const r=this.diff,s=e!==null?e<0:Math.random()<r.oncoming,o=e!==null?e:Ws(s?[-1.75,-5.25]:[1.75,5.25]),a=n!==null?n:s?-this.dist-Dt(150,240):-this.dist-Dt(80,180);this.cars.some(l=>l.active&&l.lane===o&&Math.abs(l.mesh.position.z-a)<24)||(i.active=!0,i.dir=s?1:-1,i.lane=o,i.speed=s?Dt(r.oncMin,r.oncMax):Dt(r.carMin,r.carMax),i.cooldown=0,i.mesh.visible=!0,i.mesh.position.set(o,0,a),i.mesh.rotation.y=s?Math.PI:0)}_loop(){var C,b;if(this.disposed)return;this._raf=requestAnimationFrame(this._loop);const e=performance.now(),n=Math.min(.05,(e-this.last)/1e3);this.last=e;const i=de.getState();if(i.paused||i.screen!=="game"){this.renderer.render(this.scene,this.camera);return}i.settings.quality!==this.quality&&this.setQuality(i.settings.quality);for(const T of Dn.drain()){if(T==="PAUSE"){i.togglePause();continue}this.qte&&this.qteKey(T)}if(this.state==="countdown"){this.countT-=n;const T=Math.ceil(this.countT);T!==i.countdown&&T>=0&&(i.setCountdown(T),tt.beep(T===0)),this.countT<=0&&(this.state="driving",i.setCountdown(0),i.toast("info",`🚌 Поехали! №${this.level.route} · ${this.diff.name}: ${this.diff.tag} · касса ×${this.diff.scoreMul}`))}this.timeScale=Hn(this.timeScale,((C=this.qte)==null?void 0:C.kind)==="hazard"?.45:1,8,n);const r=n*this.timeScale,s=this.state==="driving";(s||this.state==="boarding")&&(this.runTime+=n);const o=this.diff,a=this.level.topSpeed*o.topMul;let l=0,u=0;if(s){Dn.w?(l=5.2*(1-this.speed/(a+3)),u=1):Dn.s?(l=-10,this.speed>9&&Math.random()<.06&&tt.squeal()):l=-(.55+.0014*this.speed*this.speed),this.speed=Gs(this.speed+l*r,0,a);let T=0;Dn.a&&(T-=1),Dn.d&&(T+=1);const w=nM.degToRad(o.steerDeg)/(1+this.speed*.02);this.steer=TA(this.steer,T*w,(T?o.steerRate:o.steerRate+1)*r);const y=Math.tan(this.steer)*this.speed*.75,I=this.vx;this.vx=Hn(this.vx,y,o.grip,r),this.x+=this.vx*r;const W=(this.vx-I)/Math.max(r,1e-4),V=Be-.7;Math.abs(this.x)>V&&(this.x=Math.sign(this.x)*V,this.vx*=-.25,this.curbT-=r,this.curbT<=0&&(this.curbT=.5,de.getState().damage(o.curbDmg,"curb"),tt.thud(!1),this.trauma=Math.min(1,this.trauma+.18),this.particles.burst(this.x+Math.sign(this.x),.3,this.bus.position.z,5,[1,.8,.3],3,.35,.4,-9)),this.speed*=.995),this.dist+=this.speed*r,this.rollS.update(Gs(-W*.018-this.steer*this.speed*.005,-.14,.14),r),this.pitchS.update(Gs(-l*.011,-.08,.08),r)}else this.speed=Hn(this.speed,0,6,r),this.vx=Hn(this.vx,0,6,r),this.rollS.update(0,r),this.pitchS.update(0,r);this.bobS.update(Math.sin(this.dist*1.7)*.012*(this.speed/a),r);const c=-this.dist;this.bus.position.set(this.x,this.bobS.x,c),this.bus.rotation.y=-Math.atan2(this.vx,this.speed+3)*.85,this.bus.rotation.z=this.rollS.x,this.bus.rotation.x=this.pitchS.x,this.bus.userData.wheels.forEach(T=>{T.rotation.x-=this.speed*r/.42}),this.bus.userData.frontPivots.forEach(T=>{T.rotation.y=-this.steer*1.15}),this.bus.userData.tailMat.emissiveIntensity=Dn.s&&s?2.6:this.level.night?1.2:.4;const f=this.bus.userData.door;if(f.open=Hn(f.open,this.state==="boarding"?1:0,6,n),f.d1.position.z=-.26-f.open*.42,f.d2.position.z=.26+f.open*.42,this.exhaustT-=r,this.exhaustT<=0&&this.quality!=="low"){this.exhaustT=u?.06:.22;const T=this.bus.userData.exhaust;this.particles.spawn(this.x+T.x,T.y,c+T.z,Dt(-.2,.2),Dt(.5,1),Dt(.8,1.6),[.35,.35,.38],u?.55:.35,.9,.6,1.2)}if(this.state==="boarding"&&this.boardingStop){this.boardT+=n;const T=this.boardingStop,w=new F(this.x+1.16,.22,c-1.35);let y=!0;for(const I of T.people){if(I.state==="in")continue;y=!1;const W=I.mesh.userData.anim;if(this.boardT<I.delay){I.mesh.position.y=.22+Math.sin(e/400+W.phase)*.015;continue}I.state="walk";const V=w.clone().sub(I.mesh.position);if(V.y=0,V.length()<.3)I.state="in",I.mesh.visible=!1,this.boarded++,this.showHead(),tt.tone(480+this.boarded*70,.06,"triangle",.08);else{V.normalize(),I.mesh.position.addScaledVector(V,1.8*n),I.mesh.rotation.y=Math.atan2(V.x,V.z);const N=Math.sin(e/90+W.phase)*.55;W.legL.rotation.x=N,W.legR.rotation.x=-N,W.armL.rotation.x=-N*.7,W.armR.rotation.x=N*.7}}y&&!this.qte&&this.phase==="walking"&&(this.phase="payment",this.startQTE("payment",["Space"],o.qteMs,T.people.length))}for(const T of this.chunks)T.position.z-Le/2>c+70&&(T.position.z-=wm*Le);this.ground.position.z=c-200,this.skyline.position.set(this.x*.15,0,c);for(const T of this.clouds)T.position.x+=n*1.2,T.position.x>200&&(T.position.x=-200),T.position.z>c+60&&(T.position.z=c-Dt(150,340));this.sun.position.set(this.x+30,45,c+20),this.sun.target.position.set(this.x,0,c-10);for(const T of this.landmarks){const w=Math.abs(T.z-c);T.group.visible=w<280,T.label.visible=w<120,!T.found&&w<24&&(T.found=!0,de.getState().landmarkFound(T.name,T.emoji),this.particles.burst(T.group.position.x,4,T.z,12,[.3,.6,1],4,.5,.8,-2))}for(const T of this.stops){const w=Math.abs(T.z-c);T.group.visible=w<200;for(const y of T.people)y.mesh.visible=w<160&&y.state!=="in"}let d=null;for(const T of this.stops){const w=c-T.z;if(!T.served&&!T.missed){if(o.hints>=1&&w>0&&w<o.hintDist&&(d={name:T.name,dist:Math.round(w),inZone:w<o.boardIn,slow:this.speed<o.boardSpeed,right:this.x>o.boardX}),w<o.boardIn&&w>o.boardOut&&this.speed<o.boardSpeed&&this.x>o.boardX&&s&&!this.qte)this.beginBoarding(T),d=null;else if(w<o.boardOut-4){T.missed=!0;const y=de.getState();y.addScore(-o.missPenalty),y.toast("danger",`😠 «${T.name}» пропущена · −${o.missPenalty} ₽`),tt.bad(),de.setState(I=>({stopsMissed:I.stopsMissed+1}))}}if(!T.served&&Math.abs(w)<130){for(const y of T.people)if(y.state==="wait"){const I=y.mesh.userData.anim;y.mesh.position.y=.22+Math.sin(e/450+I.phase)*.015}}}this.state==="boarding"&&(d={name:((b=this.boardingStop)==null?void 0:b.name)||"",boarding:!0,phase:this.phase}),JSON.stringify(d)!==JSON.stringify(i.stopPrompt)&&i.setStopPrompt(d),!this.finished&&this.dist>=this.level.length&&(this.finished=!0,de.getState().finish(!0));const p=c+this.speed*r;this.traffic.update(r,{z:c,x:this.x,v:this.speed,driving:s}),this.traffic.checkRedRun(p,c)&&s&&(de.getState().addScore(-50),de.getState().toast("danger","🚦 Проезд на красный! −50 ₽"),de.getState().damage(Math.round(4*o.dmg),"red"),tt.bad(),this.trauma=Math.min(1,this.trauma+.25));const _=this.traffic.collide({z:c,x:this.x,v:this.speed});if(_&&s){const T=Math.round(Gs(_.rel*1.9,10,42)*o.dmg);de.getState().damage(T,"car"),de.getState().toast("danger",`💥 Столкновение! −${T}`),tt.thud(!0),this.trauma=Math.min(1,this.trauma+.7),this.speed*=.35,this.vx=Math.sign(this.x-_.car.mesh.position.x)*4,this.particles.burst((this.x+_.car.mesh.position.x)/2,1,c-2,16,[1,.6,.15],6,.5,.6,-10)}for(const T of this.hazards){if(T.done)continue;const w=T.z-c;if(T.marker&&(T.marker.visible=w>0&&w<60),o.hints>=2&&!T.warned&&T.type==="pothole"&&w>20&&w<45&&(T.warned=!0,de.getState().toast("info","⚠️ Яма впереди — держи руль или успей QTE")),T.fly){T.fly.t+=r,T.mesh.position.x+=T.fly.vx*r,T.mesh.position.y=Math.max(0,T.fly.vy*T.fly.t-4.9*T.fly.t*T.fly.t),T.mesh.position.z+=T.fly.vz*r,T.mesh.rotation.x+=r*8,T.mesh.rotation.z+=r*6,T.fly.t>1.4&&(T.done=!0,T.mesh.visible=!1);continue}T.mesh.visible=Math.abs(w)<220,!(w>3||w<-4||Math.abs(T.x-this.x)>1.4)&&(T.type==="pothole"?w<1.5&&w>-2&&!this.qte&&s&&(T.done=!0,T.marker&&(T.marker.visible=!1),this.startQTE("hazard",[Ws(KA)],o.hazardMs)):Math.abs(w)<1.6&&s&&(T.fly={t:0,vx:Dt(-3,3),vy:Dt(3,5),vz:Dt(2,5)},de.getState().damage(Math.round(5*o.dmg),"cone"),tt.thud(!1),this.trauma=Math.min(1,this.trauma+.2)))}if(this.qte&&(this.qte.tLeft-=n,this.qte.tLeft<=0)){if(this.qte.kind==="hazard")this.potholeHit();else if(this.qte.kind==="payment"){const T=Math.floor(this.qte.pax*Xo*.4);de.getState().addScore(T),de.getState().addPassengers(this.qte.pax),de.getState().toast("danger",`🐇 Замешкался! Зайцы: +${T} ₽`),tt.bad()}de.getState().qteFeedback(this.qte.i,!1),this.advanceQTE()}this.particles.update(r),tt.updateEngine(this.speed,u,n),this.trauma=Math.max(0,this.trauma-n*1.5);const m=de.getState().settings.shake?this.trauma*this.trauma:0,h=e/1e3,v=this.state==="boarding",x=v?new F(this.x+5.2,2.8,c+4.5):new F(this.x+this.vx*.12,4.7+this.speed*.03,c+8.6+this.speed*.07),M=v?new F(this.x+1,1.5,c-1):new F(this.x+this.vx*.25,1.6,c-7-this.speed*.18);this.camPos.x=Hn(this.camPos.x,x.x,4.5,n),this.camPos.y=Hn(this.camPos.y,x.y,4.5,n),this.camPos.z=Hn(this.camPos.z,x.z,5.5,n),this.camLook.x=Hn(this.camLook.x,M.x,6,n),this.camLook.y=Hn(this.camLook.y,M.y,6,n),this.camLook.z=Hn(this.camLook.z,M.z,7,n),this.camera.position.set(this.camPos.x+m*Math.sin(h*47)*.35,this.camPos.y+m*Math.sin(h*61+2)*.3,this.camPos.z+m*Math.sin(h*53+4)*.2),this.camera.lookAt(this.camLook),this.camera.rotation.z+=m*Math.sin(h*39)*.02;const D=62+this.speed*.35;if(Math.abs(this.camera.fov-D)>.1&&(this.camera.fov=D,this.camera.updateProjectionMatrix()),this.hudT-=n,this.hudT<=0){this.hudT=.1;const T=o.hints>=1?this.traffic.nextSignal(c):null;de.getState().setHUD({speed:this.speed,dist:this.dist,signal:T?{state:T.state,dist:T.dist}:null}),de.setState({time:this.runTime})}this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,cancelAnimationFrame(this._raf),this._ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),tt.stopEngine(),this.renderer.dispose(),this.renderer.domElement.parentElement&&this.renderer.domElement.parentElement.removeChild(this.renderer.domElement)}}function QA(){const t=de(r=>r.hud.speed),e=Math.round(t*3.6),i=-120+Math.min(1,e/140)*240;return A.jsxs("div",{className:"speedo",children:[A.jsxs("svg",{viewBox:"0 0 120 120",children:[A.jsx("circle",{cx:"60",cy:"60",r:"54",className:"sp-bg"}),Array.from({length:11}).map((r,s)=>{const o=(-120+s*24)*Math.PI/180,a=60+Math.sin(o)*46,l=60-Math.cos(o)*46,u=60+Math.sin(o)*(s%5===0?38:42),c=60-Math.cos(o)*(s%5===0?38:42);return A.jsx("line",{x1:a,y1:l,x2:u,y2:c,className:s>=8?"sp-tick hot":"sp-tick"},s)}),A.jsx("g",{style:{transform:`rotate(${i}deg)`,transformOrigin:"60px 60px",transition:"transform .12s linear"},children:A.jsx("line",{x1:"60",y1:"60",x2:"60",y2:"20",className:"sp-needle"})}),A.jsx("circle",{cx:"60",cy:"60",r:"5",className:"sp-hub"})]}),A.jsxs("div",{className:"sp-digital",children:[e,A.jsx("small",{children:"км/ч"})]})]})}function JA(){const t=de(r=>r.hud.dist),e=de(r=>r.levelId),n=Jr.find(r=>r.id===e),i=Math.min(100,t/n.length*100);return A.jsx("div",{className:"route-strip",children:A.jsxs("div",{className:"rs-line",children:[A.jsx("div",{className:"rs-fill",style:{width:i+"%"}}),n.stops.map((r,s)=>A.jsx("div",{className:"rs-stop",style:{left:-r.z/n.length*100+"%"},title:r.name},s)),n.landmarks.map((r,s)=>A.jsx("div",{className:"rs-lm",style:{left:-r.z/n.length*100+"%"},title:r.name},s)),A.jsx("div",{className:"rs-bus",style:{left:i+"%"},children:"🚌"}),A.jsx("div",{className:"rs-finish",children:"🏁"})]})})}function e3(){const t=de(l=>l.health),e=de(l=>l.score),n=de(l=>l.passengers),i=de(l=>l.found),r=de(l=>l.levelId),s=de(l=>l.settings.diff),o=Jr.find(l=>l.id===r),a=uo[s];return A.jsxs("div",{className:`stats ${t<30?"low":""}`,children:[A.jsxs("div",{className:`diff-badge d${a.id}`,children:[["🎓","🚐","🔥"][a.id]," ",a.name," · ×",a.scoreMul]}),A.jsxs("div",{className:"stat-health",children:[A.jsx("div",{className:"sh-label",children:"🔧 Состояние"}),A.jsx("div",{className:"sh-bar",children:A.jsx("div",{style:{width:t+"%"}})})]}),A.jsxs("div",{className:"stat-row",children:[A.jsx("span",{children:"💰 Касса"}),A.jsxs("b",{children:[e," ₽"]})]}),A.jsxs("div",{className:"stat-row",children:[A.jsx("span",{children:"👥 Пассажиры"}),A.jsx("b",{children:n})]}),A.jsxs("div",{className:"stat-row",children:[A.jsx("span",{children:"📍 Найдено"}),A.jsxs("b",{children:[i,"/",o.landmarks.length]})]})]})}const t3={ArrowLeft:"←",ArrowRight:"→",ArrowUp:"↑",ArrowDown:"↓",Space:"₽"};function n3(){const t=de(r=>r.qte),e=de(r=>r.paused);if(!t)return null;const n=t.kind==="payment",i=t.kind==="hazard";return A.jsxs("div",{className:`qte ${t.kind} ${e?"paused":""}`,children:[A.jsx("div",{className:"qte-title",children:n?"💸 ПРИМИ ОПЛАТУ!":i?"🕳️ ЯМА! ЖМИ!":"🎫 Передай за проезд!"}),n&&A.jsxs("div",{className:"qte-pax",children:["👥 ",t.pax," пасс. · ",t.pax*Xo," ₽"]}),A.jsx("div",{className:"qte-keys",children:t.keys.map((r,s)=>{const o=t.feedback&&t.feedback.index===s?t.feedback:null,a=s<t.index?o?o.ok?"ok":"miss":"ok":s===t.index?"current":"pending";return A.jsxs("button",{className:`keycap ${a} ${n?"pay":""}`,disabled:s!==t.index,onClick:()=>Dn.emit(r),children:[s===t.index&&A.jsx("svg",{className:"ring",viewBox:"0 0 120 120",children:A.jsx("circle",{cx:"60",cy:"60",r:"54",style:{animationDuration:`${t.perKeyMs}ms`}})},`${t.seqId}-${s}`),A.jsx("span",{children:t3[r]||"?"}),n&&A.jsx("em",{className:"key-sub",children:"ПРОБЕЛ / ТАП"})]},s)})}),n&&A.jsx("div",{className:"qte-hint",children:"Успей, пока кольцо не сомкнулось — иначе зайцы!"}),i&&A.jsx("div",{className:"qte-hint",children:"Одна клавиша — успеешь увернуться"})]})}function i3(){const t=de(e=>e.stopPrompt);return t?t.boarding?A.jsx("div",{className:"stop-prompt boarding",children:t.phase==="walking"?`🚶 Пассажиры заходят… «${t.name}»`:`🚪 «${t.name}» · принимай оплату!`}):A.jsxs("div",{className:`stop-prompt ${t.inZone?"zone":""}`,children:["🚏 ",A.jsx("b",{children:t.name})," · ",t.dist," м",t.inZone&&A.jsx("span",{className:"sp-hint",children:t.right?t.slow?"…":"→ тормози (S / ␣)":"→ прижмись вправо"})]}):null}function r3(){const t=de(e=>e.countdown);return t<=0?null:A.jsx("div",{className:"countdown",children:t},t)}function s3(){const t=de(i=>i.touch),e=de(i=>i.qte);if(!t||e)return null;const n=i=>({onPointerDown:r=>{r.preventDefault(),Dn.setKey(i,!0)},onPointerUp:()=>Dn.setKey(i,!1),onPointerLeave:()=>Dn.setKey(i,!1),onPointerCancel:()=>Dn.setKey(i,!1)});return A.jsxs("div",{className:"touch",children:[A.jsxs("div",{className:"t-steer",children:[A.jsx("button",{...n("a"),children:"◀"}),A.jsx("button",{...n("d"),children:"▶"})]}),A.jsxs("div",{className:"t-pedals",children:[A.jsx("button",{className:"brake",...n("s"),children:"🛑"}),A.jsx("button",{className:"gas",...n("w"),children:"⛽"})]})]})}function o3(){const t=de(a=>a.paused),e=de(a=>a.settings),n=de(a=>a.setSetting),i=de(a=>a.setPaused),r=de(a=>a.startRun),s=de(a=>a.levelId),o=de(a=>a.setScreen);return t?A.jsx("div",{className:"modal-scrim",children:A.jsxs("div",{className:"modal ticket",children:[A.jsx("h3",{children:"⏸ Перерыв на перекур"}),A.jsxs("div",{className:"pause-settings",children:[A.jsxs("label",{children:["Качество",A.jsxs("select",{value:e.quality,onChange:a=>n("quality",a.target.value),children:[A.jsx("option",{value:"low",children:"Низкое"}),A.jsx("option",{value:"medium",children:"Среднее"}),A.jsx("option",{value:"high",children:"Высокое"})]})]}),A.jsxs("label",{children:["Тряска камеры",A.jsx("input",{type:"checkbox",checked:e.shake,onChange:a=>n("shake",a.target.checked)})]}),A.jsxs("label",{children:["Громкость",A.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:e.volume,onChange:a=>n("volume",+a.target.value)})]})]}),A.jsxs("div",{className:"pause-buttons",children:[A.jsx("button",{className:"btn primary",onClick:()=>i(!1),children:"▶ Продолжить"}),A.jsx("button",{className:"btn blue",onClick:()=>r(s),children:"↻ Заново"}),A.jsx("button",{className:"btn ghost",onClick:()=>{i(!1),o("levels")},children:"Выйти"})]})]})}):null}function a3(){const t=de(s=>s.hud.signal);if(!t)return null;const e={green:["🟢","ЗЕЛЁНЫЙ","sig-g"],yellow:["🟡","ЖЁЛТЫЙ — готовься тормозить","sig-y"],red:["🔴","КРАСНЫЙ — ТОРМОЗИ!","sig-r"]},[n,i,r]=e[t.state];return A.jsxs("div",{className:`signal-widget ${r}`,children:[A.jsx("span",{className:"sig-icon",children:n}),A.jsx("span",{className:"sig-label",children:i}),A.jsxs("span",{className:"sig-dist",children:[t.dist," м"]})]})}function l3(){const t=Oi.useRef(null),e=de(a=>a.runId),n=de(a=>a.levelId),i=de(a=>a.flash),r=de(a=>a.health),[s,o]=Oi.useState(null);return Oi.useEffect(()=>{Dn.attach();let a=null;try{a=new ZA(t.current,n)}catch(l){console.error(l),o("WebGL не запустился. Попробуй другой браузер или обнови драйверы.")}return()=>{Dn.detach(),a==null||a.dispose()}},[e,n]),s?A.jsx("div",{className:"screen",children:A.jsxs("div",{className:"modal ticket",children:[A.jsxs("h3",{children:["😕 ",s]}),A.jsx("button",{className:"btn primary",onClick:()=>de.getState().setScreen("levels"),children:"Назад"})]})}):A.jsxs("div",{className:"game-root",children:[A.jsx("div",{ref:t,className:"canvas-host"}),A.jsx("div",{className:"vignette"}),A.jsx("div",{className:"grain"}),r<30&&A.jsx("div",{className:"danger-pulse"}),i&&A.jsx("div",{className:`flash flash-${i.type}`},i.id),A.jsx(JA,{}),A.jsx(a3,{}),A.jsx(e3,{}),A.jsx(QA,{}),A.jsx(i3,{}),A.jsx(n3,{}),A.jsx(r3,{}),A.jsx(s3,{}),A.jsx(o3,{})]})}function c3(){const t=de(e=>e.screen);return A.jsxs("div",{className:"app",children:[A.jsx(zy,{inGame:t==="game"}),A.jsx(Hy,{}),A.jsxs("div",{className:"screen-wrap",children:[t==="menu"&&A.jsx(jy,{}),t==="levels"&&A.jsx(Xy,{}),t==="game"&&A.jsx(l3,{}),t==="results"&&A.jsx(qy,{})]},t)]})}cd.createRoot(document.getElementById("root")).render(A.jsx(Fm.StrictMode,{children:A.jsx(c3,{})}));
