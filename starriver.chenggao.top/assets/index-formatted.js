var Bm=t=>{
throw TypeError(t)
}
;
var ed=(t,
e,
n)=>e.has(t)||Bm("Cannot "+n);
var J=(t,
e,
n)=>(ed(t,
e,
"read from private field"),
n?n.call(t):e.get(t)),
it=(t,
e,
n)=>e.has(t)?Bm("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,
n),
Ge=(t,
e,
n,
i)=>(ed(t,
e,
"write to private field"),
i?i.call(t,
n):e.set(t,
n),
n),
jt=(t,
e,
n)=>(ed(t,
e,
"access private method"),
n);
var Al=(t,
e,
n,
i)=>({
set _(r){
Ge(t,
e,
r,
n)
}
,
get _(){
return J(t,
e,
i)
}

}
);
function SE(t,
e){
for(var n=0;
n<e.length;
n++){
const i=e[n];
if(typeof i!="string"&&!Array.isArray(i)){
for(const r in i)if(r!=="default"&&!(r in t)){
const s=Object.getOwnPropertyDescriptor(i,
r);
s&&Object.defineProperty(t,
r,
s.get?s:{
enumerable:!0,
get:()=>i[r]
}
)
}

}

}
return Object.freeze(Object.defineProperty(t,
Symbol.toStringTag,
{
value:"Module"
}
))
}
(function(){
const e=document.createElement("link").relList;
if(e&&e.supports&&e.supports("modulepreload"))return;
for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);
new MutationObserver(r=>{
for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)
}
).observe(document,
{
childList:!0,
subtree:!0
}
);
function n(r){
const s={

}
;
return r.integrity&&(s.integrity=r.integrity),
r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),
r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",
s
}
function i(r){
if(r.ep)return;
r.ep=!0;
const s=n(r);
fetch(r.href,
s)
}

}
)();
function j_(t){
return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,
"default")?t.default:t
}
var Y_={
exports:{

}

}
,
Su={

}
,
q_={
exports:{

}

}
,
qe={

}
;
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook,
 Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hl=Symbol.for("react.element"),
EE=Symbol.for("react.portal"),
ME=Symbol.for("react.fragment"),
wE=Symbol.for("react.strict_mode"),
TE=Symbol.for("react.profiler"),
AE=Symbol.for("react.provider"),
bE=Symbol.for("react.context"),
CE=Symbol.for("react.forward_ref"),
RE=Symbol.for("react.suspense"),
PE=Symbol.for("react.memo"),
DE=Symbol.for("react.lazy"),
zm=Symbol.iterator;
function LE(t){
return t===null||typeof t!="object"?null:(t=zm&&t[zm]||t["@@iterator"],
typeof t=="function"?t:null)
}
var $_={
isMounted:function(){
return!1
}
,
enqueueForceUpdate:function(){

}
,
enqueueReplaceState:function(){

}
,
enqueueSetState:function(){

}

}
,
K_=Object.assign,
Z_={

}
;
function $o(t,
e,
n){
this.props=t,
this.context=e,
this.refs=Z_,
this.updater=n||$_
}
$o.prototype.isReactComponent={

}
;
$o.prototype.setState=function(t,
e){
if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
this.updater.enqueueSetState(this,
t,
e,
"setState")
}
;
$o.prototype.forceUpdate=function(t){
this.updater.enqueueForceUpdate(this,
t,
"forceUpdate")
}
;
function Q_(){

}
Q_.prototype=$o.prototype;
function ap(t,
e,
n){
this.props=t,
this.context=e,
this.refs=Z_,
this.updater=n||$_
}
var lp=ap.prototype=new Q_;
lp.constructor=ap;
K_(lp,
$o.prototype);
lp.isPureReactComponent=!0;
var Hm=Array.isArray,
J_=Object.prototype.hasOwnProperty,
cp={
current:null
}
,
e0={
key:!0,
ref:!0,
__self:!0,
__source:!0
}
;
function t0(t,
e,
n){
var i,
r={

}
,
s=null,
o=null;
if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),
e.key!==void 0&&(s=""+e.key),
e)J_.call(e,
i)&&!e0.hasOwnProperty(i)&&(r[i]=e[i]);
var a=arguments.length-2;
if(a===1)r.children=n;
else if(1<a){
for(var l=Array(a),
c=0;
c<a;
c++)l[c]=arguments[c+2];
r.children=l
}
if(t&&t.defaultProps)for(i in a=t.defaultProps,
a)r[i]===void 0&&(r[i]=a[i]);
return{
$$typeof:hl,
type:t,
key:s,
ref:o,
props:r,
_owner:cp.current
}

}
function IE(t,
e){
return{
$$typeof:hl,
type:t.type,
key:e,
ref:t.ref,
props:t.props,
_owner:t._owner
}

}
function up(t){
return typeof t=="object"&&t!==null&&t.$$typeof===hl
}
function NE(t){
var e={
"=":"=0",
":":"=2"
}
;
return"$"+t.replace(/[=:]/g,
function(n){
return e[n]
}
)
}
var Vm=/\/+/g;
function td(t,
e){
return typeof t=="object"&&t!==null&&t.key!=null?NE(""+t.key):e.toString(36)
}
function xc(t,
e,
n,
i,
r){
var s=typeof t;
(s==="undefined"||s==="boolean")&&(t=null);
var o=!1;
if(t===null)o=!0;
else switch(s){
case"string":case"number":o=!0;
break;
case"object":switch(t.$$typeof){
case hl:case EE:o=!0
}

}
if(o)return o=t,
r=r(o),
t=i===""?"."+td(o,
0):i,
Hm(r)?(n="",
t!=null&&(n=t.replace(Vm,
"$&/")+"/"),
xc(r,
e,
n,
"",
function(c){
return c
}
)):r!=null&&(up(r)&&(r=IE(r,
n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Vm,
"$&/")+"/")+t)),
e.push(r)),
1;
if(o=0,
i=i===""?".":i+":",
Hm(t))for(var a=0;
a<t.length;
a++){
s=t[a];
var l=i+td(s,
a);
o+=xc(s,
e,
n,
l,
r)
}
else if(l=LE(t),
typeof l=="function")for(t=l.call(t),
a=0;
!(s=t.next()).done;
)s=s.value,
l=i+td(s,
a++),
o+=xc(s,
e,
n,
l,
r);
else if(s==="object")throw e=String(t),
Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {
"+Object.keys(t).join(",
 ")+"
}
":e)+"). If you meant to render a collection of children,
 use an array instead.");
return o
}
function bl(t,
e,
n){
if(t==null)return t;
var i=[],
r=0;
return xc(t,
i,
"",
"",
function(s){
return e.call(n,
s,
r++)
}
),
i
}
function UE(t){
if(t._status===-1){
var e=t._result;
e=e(),
e.then(function(n){
(t._status===0||t._status===-1)&&(t._status=1,
t._result=n)
}
,
function(n){
(t._status===0||t._status===-1)&&(t._status=2,
t._result=n)
}
),
t._status===-1&&(t._status=0,
t._result=e)
}
if(t._status===1)return t._result.default;
throw t._result
}
var dn={
current:null
}
,
Sc={
transition:null
}
,
OE={
ReactCurrentDispatcher:dn,
ReactCurrentBatchConfig:Sc,
ReactCurrentOwner:cp
}
;
function n0(){
throw Error("act(...) is not supported in production builds of React.")
}
qe.Children={
map:bl,
forEach:function(t,
e,
n){
bl(t,
function(){
e.apply(this,
arguments)
}
,
n)
}
,
count:function(t){
var e=0;
return bl(t,
function(){
e++
}
),
e
}
,
toArray:function(t){
return bl(t,
function(e){
return e
}
)||[]
}
,
only:function(t){
if(!up(t))throw Error("React.Children.only expected to receive a single React element child.");
return t
}

}
;
qe.Component=$o;
qe.Fragment=ME;
qe.Profiler=TE;
qe.PureComponent=ap;
qe.StrictMode=wE;
qe.Suspense=RE;
qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=OE;
qe.act=n0;
qe.cloneElement=function(t,
e,
n){
if(t==null)throw Error("React.cloneElement(...): The argument must be a React element,
 but you passed "+t+".");
var i=K_({

}
,
t.props),
r=t.key,
s=t.ref,
o=t._owner;
if(e!=null){
if(e.ref!==void 0&&(s=e.ref,
o=cp.current),
e.key!==void 0&&(r=""+e.key),
t.type&&t.type.defaultProps)var a=t.type.defaultProps;
for(l in e)J_.call(e,
l)&&!e0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])
}
var l=arguments.length-2;
if(l===1)i.children=n;
else if(1<l){
a=Array(l);
for(var c=0;
c<l;
c++)a[c]=arguments[c+2];
i.children=a
}
return{
$$typeof:hl,
type:t.type,
key:r,
ref:s,
props:i,
_owner:o
}

}
;
qe.createContext=function(t){
return t={
$$typeof:bE,
_currentValue:t,
_currentValue2:t,
_threadCount:0,
Provider:null,
Consumer:null,
_defaultValue:null,
_globalName:null
}
,
t.Provider={
$$typeof:AE,
_context:t
}
,
t.Consumer=t
}
;
qe.createElement=t0;
qe.createFactory=function(t){
var e=t0.bind(null,
t);
return e.type=t,
e
}
;
qe.createRef=function(){
return{
current:null
}

}
;
qe.forwardRef=function(t){
return{
$$typeof:CE,
render:t
}

}
;
qe.isValidElement=up;
qe.lazy=function(t){
return{
$$typeof:DE,
_payload:{
_status:-1,
_result:t
}
,
_init:UE
}

}
;
qe.memo=function(t,
e){
return{
$$typeof:PE,
type:t,
compare:e===void 0?null:e
}

}
;
qe.startTransition=function(t){
var e=Sc.transition;
Sc.transition={

}
;
try{
t()
}
finally{
Sc.transition=e
}

}
;
qe.unstable_act=n0;
qe.useCallback=function(t,
e){
return dn.current.useCallback(t,
e)
}
;
qe.useContext=function(t){
return dn.current.useContext(t)
}
;
qe.useDebugValue=function(){

}
;
qe.useDeferredValue=function(t){
return dn.current.useDeferredValue(t)
}
;
qe.useEffect=function(t,
e){
return dn.current.useEffect(t,
e)
}
;
qe.useId=function(){
return dn.current.useId()
}
;
qe.useImperativeHandle=function(t,
e,
n){
return dn.current.useImperativeHandle(t,
e,
n)
}
;
qe.useInsertionEffect=function(t,
e){
return dn.current.useInsertionEffect(t,
e)
}
;
qe.useLayoutEffect=function(t,
e){
return dn.current.useLayoutEffect(t,
e)
}
;
qe.useMemo=function(t,
e){
return dn.current.useMemo(t,
e)
}
;
qe.useReducer=function(t,
e,
n){
return dn.current.useReducer(t,
e,
n)
}
;
qe.useRef=function(t){
return dn.current.useRef(t)
}
;
qe.useState=function(t){
return dn.current.useState(t)
}
;
qe.useSyncExternalStore=function(t,
e,
n){
return dn.current.useSyncExternalStore(t,
e,
n)
}
;
qe.useTransition=function(){
return dn.current.useTransition()
}
;
qe.version="18.3.1";
q_.exports=qe;
var I=q_.exports;
const fr=j_(I),
FE=SE({
__proto__:null,
default:fr
}
,
[I]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook,
 Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kE=I,
BE=Symbol.for("react.element"),
zE=Symbol.for("react.fragment"),
HE=Object.prototype.hasOwnProperty,
VE=kE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
GE={
key:!0,
ref:!0,
__self:!0,
__source:!0
}
;
function i0(t,
e,
n){
var i,
r={

}
,
s=null,
o=null;
n!==void 0&&(s=""+n),
e.key!==void 0&&(s=""+e.key),
e.ref!==void 0&&(o=e.ref);
for(i in e)HE.call(e,
i)&&!GE.hasOwnProperty(i)&&(r[i]=e[i]);
if(t&&t.defaultProps)for(i in e=t.defaultProps,
e)r[i]===void 0&&(r[i]=e[i]);
return{
$$typeof:BE,
type:t,
key:s,
ref:o,
props:r,
_owner:VE.current
}

}
Su.Fragment=zE;
Su.jsx=i0;
Su.jsxs=i0;
Y_.exports=Su;
var q=Y_.exports,
r0={
exports:{

}

}
,
On={

}
,
s0={
exports:{

}

}
,
o0={

}
;
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook,
 Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){
function e(D,
G){
var $=D.length;
D.push(G);
e:for(;
0<$;
){
var te=$-1>>>1,
ge=D[te];
if(0<r(ge,
G))D[te]=G,
D[$]=ge,
$=te;
else break e
}

}
function n(D){
return D.length===0?null:D[0]
}
function i(D){
if(D.length===0)return null;
var G=D[0],
$=D.pop();
if($!==G){
D[0]=$;
e:for(var te=0,
ge=D.length,
Xe=ge>>>1;
te<Xe;
){
var ke=2*(te+1)-1,
K=D[ke],
ce=ke+1,
oe=D[ce];
if(0>r(K,
$))ce<ge&&0>r(oe,
K)?(D[te]=oe,
D[ce]=$,
te=ce):(D[te]=K,
D[ke]=$,
te=ke);
else if(ce<ge&&0>r(oe,
$))D[te]=oe,
D[ce]=$,
te=ce;
else break e
}

}
return G
}
function r(D,
G){
var $=D.sortIndex-G.sortIndex;
return $!==0?$:D.id-G.id
}
if(typeof performance=="object"&&typeof performance.now=="function"){
var s=performance;
t.unstable_now=function(){
return s.now()
}

}
else{
var o=Date,
a=o.now();
t.unstable_now=function(){
return o.now()-a
}

}
var l=[],
c=[],
d=1,
f=null,
h=3,
m=!1,
_=!1,
g=!1,
p=typeof setTimeout=="function"?setTimeout:null,
u=typeof clearTimeout=="function"?clearTimeout:null,
y=typeof setImmediate<"u"?setImmediate:null;
typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);
function v(D){
for(var G=n(c);
G!==null;
){
if(G.callback===null)i(c);
else if(G.startTime<=D)i(c),
G.sortIndex=G.expirationTime,
e(l,
G);
else break;
G=n(c)
}

}
function x(D){
if(g=!1,
v(D),
!_)if(n(l)!==null)_=!0,
H(E);
else{
var G=n(c);
G!==null&&Y(x,
G.startTime-D)
}

}
function E(D,
G){
_=!1,
g&&(g=!1,
u(C),
C=-1),
m=!0;
var $=h;
try{
for(v(G),
f=n(l);
f!==null&&(!(f.expirationTime>G)||D&&!R());
){
var te=f.callback;
if(typeof te=="function"){
f.callback=null,
h=f.priorityLevel;
var ge=te(f.expirationTime<=G);
G=t.unstable_now(),
typeof ge=="function"?f.callback=ge:f===n(l)&&i(l),
v(G)
}
else i(l);
f=n(l)
}
if(f!==null)var Xe=!0;
else{
var ke=n(c);
ke!==null&&Y(x,
ke.startTime-G),
Xe=!1
}
return Xe
}
finally{
f=null,
h=$,
m=!1
}

}
var A=!1,
T=null,
C=-1,
w=5,
S=-1;
function R(){
return!(t.unstable_now()-S<w)
}
function N(){
if(T!==null){
var D=t.unstable_now();
S=D;
var G=!0;
try{
G=T(!0,
D)
}
finally{
G?k():(A=!1,
T=null)
}

}
else A=!1
}
var k;
if(typeof y=="function")k=function(){
y(N)
}
;
else if(typeof MessageChannel<"u"){
var U=new MessageChannel,
W=U.port2;
U.port1.onmessage=N,
k=function(){
W.postMessage(null)
}

}
else k=function(){
p(N,
0)
}
;
function H(D){
T=D,
A||(A=!0,
k())
}
function Y(D,
G){
C=p(function(){
D(t.unstable_now())
}
,
G)
}
t.unstable_IdlePriority=5,
t.unstable_ImmediatePriority=1,
t.unstable_LowPriority=4,
t.unstable_NormalPriority=3,
t.unstable_Profiling=null,
t.unstable_UserBlockingPriority=2,
t.unstable_cancelCallback=function(D){
D.callback=null
}
,
t.unstable_continueExecution=function(){
_||m||(_=!0,
H(E))
}
,
t.unstable_forceFrameRate=function(D){
0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125,
 forcing frame rates higher than 125 fps is not supported"):w=0<D?Math.floor(1e3/D):5
}
,
t.unstable_getCurrentPriorityLevel=function(){
return h
}
,
t.unstable_getFirstCallbackNode=function(){
return n(l)
}
,
t.unstable_next=function(D){
switch(h){
case 1:case 2:case 3:var G=3;
break;
default:G=h
}
var $=h;
h=G;
try{
return D()
}
finally{
h=$
}

}
,
t.unstable_pauseExecution=function(){

}
,
t.unstable_requestPaint=function(){

}
,
t.unstable_runWithPriority=function(D,
G){
switch(D){
case 1:case 2:case 3:case 4:case 5:break;
default:D=3
}
var $=h;
h=D;
try{
return G()
}
finally{
h=$
}

}
,
t.unstable_scheduleCallback=function(D,
G,
$){
var te=t.unstable_now();
switch(typeof $=="object"&&$!==null?($=$.delay,
$=typeof $=="number"&&0<$?te+$:te):$=te,
D){
case 1:var ge=-1;
break;
case 2:ge=250;
break;
case 5:ge=1073741823;
break;
case 4:ge=1e4;
break;
default:ge=5e3
}
return ge=$+ge,
D={
id:d++,
callback:G,
priorityLevel:D,
startTime:$,
expirationTime:ge,
sortIndex:-1
}
,
$>te?(D.sortIndex=$,
e(c,
D),
n(l)===null&&D===n(c)&&(g?(u(C),
C=-1):g=!0,
Y(x,
$-te))):(D.sortIndex=ge,
e(l,
D),
_||m||(_=!0,
H(E))),
D
}
,
t.unstable_shouldYield=R,
t.unstable_wrapCallback=function(D){
var G=h;
return function(){
var $=h;
h=G;
try{
return D.apply(this,
arguments)
}
finally{
h=$
}

}

}

}
)(o0);
s0.exports=o0;
var WE=s0.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook,
 Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var XE=I,
Un=WE;
function ie(t){
for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,
n=1;
n<arguments.length;
n++)e+="&args[]="+encodeURIComponent(arguments[n]);
return"Minified React error #"+t+";
 visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var a0=new Set,
Ba={

}
;
function Cs(t,
e){
No(t,
e),
No(t+"Capture",
e)
}
function No(t,
e){
for(Ba[t]=e,
t=0;
t<e.length;
t++)a0.add(e[t])
}
var Yi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),
hf=Object.prototype.hasOwnProperty,
jE=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
Gm={

}
,
Wm={

}
;
function YE(t){
return hf.call(Wm,
t)?!0:hf.call(Gm,
t)?!1:jE.test(t)?Wm[t]=!0:(Gm[t]=!0,
!1)
}
function qE(t,
e,
n,
i){
if(n!==null&&n.type===0)return!1;
switch(typeof e){
case"function":case"symbol":return!0;
case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,
5),
t!=="data-"&&t!=="aria-");
default:return!1
}

}
function $E(t,
e,
n,
i){
if(e===null||typeof e>"u"||qE(t,
e,
n,
i))return!0;
if(i)return!1;
if(n!==null)switch(n.type){
case 3:return!e;
case 4:return e===!1;
case 5:return isNaN(e);
case 6:return isNaN(e)||1>e
}
return!1
}
function fn(t,
e,
n,
i,
r,
s,
o){
this.acceptsBooleans=e===2||e===3||e===4,
this.attributeName=i,
this.attributeNamespace=r,
this.mustUseProperty=n,
this.propertyName=t,
this.type=e,
this.sanitizeURL=s,
this.removeEmptyString=o
}
var Xt={

}
;
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){
Xt[t]=new fn(t,
0,
!1,
t,
null,
!1,
!1)
}
);
[["acceptCharset",
"accept-charset"],
["className",
"class"],
["htmlFor",
"for"],
["httpEquiv",
"http-equiv"]].forEach(function(t){
var e=t[0];
Xt[e]=new fn(e,
1,
!1,
t[1],
null,
!1,
!1)
}
);
["contentEditable",
"draggable",
"spellCheck",
"value"].forEach(function(t){
Xt[t]=new fn(t,
2,
!1,
t.toLowerCase(),
null,
!1,
!1)
}
);
["autoReverse",
"externalResourcesRequired",
"focusable",
"preserveAlpha"].forEach(function(t){
Xt[t]=new fn(t,
2,
!1,
t,
null,
!1,
!1)
}
);
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){
Xt[t]=new fn(t,
3,
!1,
t.toLowerCase(),
null,
!1,
!1)
}
);
["checked",
"multiple",
"muted",
"selected"].forEach(function(t){
Xt[t]=new fn(t,
3,
!0,
t,
null,
!1,
!1)
}
);
["capture",
"download"].forEach(function(t){
Xt[t]=new fn(t,
4,
!1,
t,
null,
!1,
!1)
}
);
["cols",
"rows",
"size",
"span"].forEach(function(t){
Xt[t]=new fn(t,
6,
!1,
t,
null,
!1,
!1)
}
);
["rowSpan",
"start"].forEach(function(t){
Xt[t]=new fn(t,
5,
!1,
t.toLowerCase(),
null,
!1,
!1)
}
);
var dp=/[\-:]([a-z])/g;
function fp(t){
return t[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){
var e=t.replace(dp,
fp);
Xt[e]=new fn(e,
1,
!1,
t,
null,
!1,
!1)
}
);
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){
var e=t.replace(dp,
fp);
Xt[e]=new fn(e,
1,
!1,
t,
"http://www.w3.org/1999/xlink",
!1,
!1)
}
);
["xml:base",
"xml:lang",
"xml:space"].forEach(function(t){
var e=t.replace(dp,
fp);
Xt[e]=new fn(e,
1,
!1,
t,
"http://www.w3.org/XML/1998/namespace",
!1,
!1)
}
);
["tabIndex",
"crossOrigin"].forEach(function(t){
Xt[t]=new fn(t,
1,
!1,
t.toLowerCase(),
null,
!1,
!1)
}
);
Xt.xlinkHref=new fn("xlinkHref",
1,
!1,
"xlink:href",
"http://www.w3.org/1999/xlink",
!0,
!1);
["src",
"href",
"action",
"formAction"].forEach(function(t){
Xt[t]=new fn(t,
1,
!1,
t.toLowerCase(),
null,
!0,
!0)
}
);
function hp(t,
e,
n,
i){
var r=Xt.hasOwnProperty(e)?Xt[e]:null;
(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&($E(e,
n,
r,
i)&&(n=null),
i||r===null?YE(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,
""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,
i=r.attributeNamespace,
n===null?t.removeAttribute(e):(r=r.type,
n=r===3||r===4&&n===!0?"":""+n,
i?t.setAttributeNS(i,
e,
n):t.setAttribute(e,
n))))
}
var nr=XE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
Cl=Symbol.for("react.element"),
Ks=Symbol.for("react.portal"),
Zs=Symbol.for("react.fragment"),
pp=Symbol.for("react.strict_mode"),
pf=Symbol.for("react.profiler"),
l0=Symbol.for("react.provider"),
c0=Symbol.for("react.context"),
mp=Symbol.for("react.forward_ref"),
mf=Symbol.for("react.suspense"),
gf=Symbol.for("react.suspense_list"),
gp=Symbol.for("react.memo"),
pr=Symbol.for("react.lazy"),
u0=Symbol.for("react.offscreen"),
Xm=Symbol.iterator;
function oa(t){
return t===null||typeof t!="object"?null:(t=Xm&&t[Xm]||t["@@iterator"],
typeof t=="function"?t:null)
}
var wt=Object.assign,
nd;
function Sa(t){
if(nd===void 0)try{
throw Error()
}
catch(n){
var e=n.stack.trim().match(/\n( *(at )?)/);
nd=e&&e[1]||""
}
return`
`+nd+t
}
var id=!1;
function rd(t,
e){
if(!t||id)return"";
id=!0;
var n=Error.prepareStackTrace;
Error.prepareStackTrace=void 0;
try{
if(e)if(e=function(){
throw Error()
}
,
Object.defineProperty(e.prototype,
"props",
{
set:function(){
throw Error()
}

}
),
typeof Reflect=="object"&&Reflect.construct){
try{
Reflect.construct(e,
[])
}
catch(c){
var i=c
}
Reflect.construct(t,
[],
e)
}
else{
try{
e.call()
}
catch(c){
i=c
}
t.call(e.prototype)
}
else{
try{
throw Error()
}
catch(c){
i=c
}
t()
}

}
catch(c){
if(c&&i&&typeof c.stack=="string"){
for(var r=c.stack.split(`
`),
s=i.stack.split(`
`),
o=r.length-1,
a=s.length-1;
1<=o&&0<=a&&r[o]!==s[a];
)a--;
for(;
1<=o&&0<=a;
o--,
a--)if(r[o]!==s[a]){
if(o!==1||a!==1)do if(o--,
a--,
0>a||r[o]!==s[a]){
var l=`
`+r[o].replace(" at new ",
" at ");
return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",
t.displayName)),
l
}
while(1<=o&&0<=a);
break
}

}

}
finally{
id=!1,
Error.prepareStackTrace=n
}
return(t=t?t.displayName||t.name:"")?Sa(t):""
}
function KE(t){
switch(t.tag){
case 5:return Sa(t.type);
case 16:return Sa("Lazy");
case 13:return Sa("Suspense");
case 19:return Sa("SuspenseList");
case 0:case 2:case 15:return t=rd(t.type,
!1),
t;
case 11:return t=rd(t.type.render,
!1),
t;
case 1:return t=rd(t.type,
!0),
t;
default:return""
}

}
function vf(t){
if(t==null)return null;
if(typeof t=="function")return t.displayName||t.name||null;
if(typeof t=="string")return t;
switch(t){
case Zs:return"Fragment";
case Ks:return"Portal";
case pf:return"Profiler";
case pp:return"StrictMode";
case mf:return"Suspense";
case gf:return"SuspenseList"
}
if(typeof t=="object")switch(t.$$typeof){
case c0:return(t.displayName||"Context")+".Consumer";
case l0:return(t._context.displayName||"Context")+".Provider";
case mp:var e=t.render;
return t=t.displayName,
t||(t=e.displayName||e.name||"",
t=t!==""?"ForwardRef("+t+")":"ForwardRef"),
t;
case gp:return e=t.displayName||null,
e!==null?e:vf(t.type)||"Memo";
case pr:e=t._payload,
t=t._init;
try{
return vf(t(e))
}
catch{

}

}
return null
}
function ZE(t){
var e=t.type;
switch(t.tag){
case 24:return"Cache";
case 9:return(e.displayName||"Context")+".Consumer";
case 10:return(e._context.displayName||"Context")+".Provider";
case 18:return"DehydratedFragment";
case 11:return t=e.render,
t=t.displayName||t.name||"",
e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");
case 7:return"Fragment";
case 5:return e;
case 4:return"Portal";
case 3:return"Root";
case 6:return"Text";
case 16:return vf(e);
case 8:return e===pp?"StrictMode":"Mode";
case 22:return"Offscreen";
case 12:return"Profiler";
case 21:return"Scope";
case 13:return"Suspense";
case 19:return"SuspenseList";
case 25:return"TracingMarker";
case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;
if(typeof e=="string")return e
}
return null
}
function Br(t){
switch(typeof t){
case"boolean":case"number":case"string":case"undefined":return t;
case"object":return t;
default:return""
}

}
function d0(t){
var e=t.type;
return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")
}
function QE(t){
var e=d0(t)?"checked":"value",
n=Object.getOwnPropertyDescriptor(t.constructor.prototype,
e),
i=""+t[e];
if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){
var r=n.get,
s=n.set;
return Object.defineProperty(t,
e,
{
configurable:!0,
get:function(){
return r.call(this)
}
,
set:function(o){
i=""+o,
s.call(this,
o)
}

}
),
Object.defineProperty(t,
e,
{
enumerable:n.enumerable
}
),
{
getValue:function(){
return i
}
,
setValue:function(o){
i=""+o
}
,
stopTracking:function(){
t._valueTracker=null,
delete t[e]
}

}

}

}
function Rl(t){
t._valueTracker||(t._valueTracker=QE(t))
}
function f0(t){
if(!t)return!1;
var e=t._valueTracker;
if(!e)return!0;
var n=e.getValue(),
i="";
return t&&(i=d0(t)?t.checked?"true":"false":t.value),
t=i,
t!==n?(e.setValue(t),
!0):!1
}
function Hc(t){
if(t=t||(typeof document<"u"?document:void 0),
typeof t>"u")return null;
try{
return t.activeElement||t.body
}
catch{
return t.body
}

}
function _f(t,
e){
var n=e.checked;
return wt({

}
,
e,
{
defaultChecked:void 0,
defaultValue:void 0,
value:void 0,
checked:n??t._wrapperState.initialChecked
}
)
}
function jm(t,
e){
var n=e.defaultValue==null?"":e.defaultValue,
i=e.checked!=null?e.checked:e.defaultChecked;
n=Br(e.value!=null?e.value:n),
t._wrapperState={
initialChecked:i,
initialValue:n,
controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null
}

}
function h0(t,
e){
e=e.checked,
e!=null&&hp(t,
"checked",
e,
!1)
}
function yf(t,
e){
h0(t,
e);
var n=Br(e.value),
i=e.type;
if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);
else if(i==="submit"||i==="reset"){
t.removeAttribute("value");
return
}
e.hasOwnProperty("value")?xf(t,
e.type,
n):e.hasOwnProperty("defaultValue")&&xf(t,
e.type,
Br(e.defaultValue)),
e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)
}
function Ym(t,
e,
n){
if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){
var i=e.type;
if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;
e=""+t._wrapperState.initialValue,
n||e===t.value||(t.value=e),
t.defaultValue=e
}
n=t.name,
n!==""&&(t.name=""),
t.defaultChecked=!!t._wrapperState.initialChecked,
n!==""&&(t.name=n)
}
function xf(t,
e,
n){
(e!=="number"||Hc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))
}
var Ea=Array.isArray;
function ho(t,
e,
n,
i){
if(t=t.options,
e){
e={

}
;
for(var r=0;
r<n.length;
r++)e["$"+n[r]]=!0;
for(n=0;
n<t.length;
n++)r=e.hasOwnProperty("$"+t[n].value),
t[n].selected!==r&&(t[n].selected=r),
r&&i&&(t[n].defaultSelected=!0)
}
else{
for(n=""+Br(n),
e=null,
r=0;
r<t.length;
r++){
if(t[r].value===n){
t[r].selected=!0,
i&&(t[r].defaultSelected=!0);
return
}
e!==null||t[r].disabled||(e=t[r])
}
e!==null&&(e.selected=!0)
}

}
function Sf(t,
e){
if(e.dangerouslySetInnerHTML!=null)throw Error(ie(91));
return wt({

}
,
e,
{
value:void 0,
defaultValue:void 0,
children:""+t._wrapperState.initialValue
}
)
}
function qm(t,
e){
var n=e.value;
if(n==null){
if(n=e.children,
e=e.defaultValue,
n!=null){
if(e!=null)throw Error(ie(92));
if(Ea(n)){
if(1<n.length)throw Error(ie(93));
n=n[0]
}
e=n
}
e==null&&(e=""),
n=e
}
t._wrapperState={
initialValue:Br(n)
}

}
function p0(t,
e){
var n=Br(e.value),
i=Br(e.defaultValue);
n!=null&&(n=""+n,
n!==t.value&&(t.value=n),
e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),
i!=null&&(t.defaultValue=""+i)
}
function $m(t){
var e=t.textContent;
e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)
}
function m0(t){
switch(t){
case"svg":return"http://www.w3.org/2000/svg";
case"math":return"http://www.w3.org/1998/Math/MathML";
default:return"http://www.w3.org/1999/xhtml"
}

}
function Ef(t,
e){
return t==null||t==="http://www.w3.org/1999/xhtml"?m0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t
}
var Pl,
g0=function(t){
return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,
n,
i,
r){
MSApp.execUnsafeLocalFunction(function(){
return t(e,
n,
i,
r)
}
)
}
:t
}
(function(t,
e){
if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;
else{
for(Pl=Pl||document.createElement("div"),
Pl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",
e=Pl.firstChild;
t.firstChild;
)t.removeChild(t.firstChild);
for(;
e.firstChild;
)t.appendChild(e.firstChild)
}

}
);
function za(t,
e){
if(e){
var n=t.firstChild;
if(n&&n===t.lastChild&&n.nodeType===3){
n.nodeValue=e;
return
}

}
t.textContent=e
}
var ba={
animationIterationCount:!0,
aspectRatio:!0,
borderImageOutset:!0,
borderImageSlice:!0,
borderImageWidth:!0,
boxFlex:!0,
boxFlexGroup:!0,
boxOrdinalGroup:!0,
columnCount:!0,
columns:!0,
flex:!0,
flexGrow:!0,
flexPositive:!0,
flexShrink:!0,
flexNegative:!0,
flexOrder:!0,
gridArea:!0,
gridRow:!0,
gridRowEnd:!0,
gridRowSpan:!0,
gridRowStart:!0,
gridColumn:!0,
gridColumnEnd:!0,
gridColumnSpan:!0,
gridColumnStart:!0,
fontWeight:!0,
lineClamp:!0,
lineHeight:!0,
opacity:!0,
order:!0,
orphans:!0,
tabSize:!0,
widows:!0,
zIndex:!0,
zoom:!0,
fillOpacity:!0,
floodOpacity:!0,
stopOpacity:!0,
strokeDasharray:!0,
strokeDashoffset:!0,
strokeMiterlimit:!0,
strokeOpacity:!0,
strokeWidth:!0
}
,
JE=["Webkit",
"ms",
"Moz",
"O"];
Object.keys(ba).forEach(function(t){
JE.forEach(function(e){
e=e+t.charAt(0).toUpperCase()+t.substring(1),
ba[e]=ba[t]
}
)
}
);
function v0(t,
e,
n){
return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ba.hasOwnProperty(t)&&ba[t]?(""+e).trim():e+"px"
}
function _0(t,
e){
t=t.style;
for(var n in e)if(e.hasOwnProperty(n)){
var i=n.indexOf("--")===0,
r=v0(n,
e[n],
i);
n==="float"&&(n="cssFloat"),
i?t.setProperty(n,
r):t[n]=r
}

}
var eM=wt({
menuitem:!0
}
,
{
area:!0,
base:!0,
br:!0,
col:!0,
embed:!0,
hr:!0,
img:!0,
input:!0,
keygen:!0,
link:!0,
meta:!0,
param:!0,
source:!0,
track:!0,
wbr:!0
}
);
function Mf(t,
e){
if(e){
if(eM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ie(137,
t));
if(e.dangerouslySetInnerHTML!=null){
if(e.children!=null)throw Error(ie(60));
if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ie(61))
}
if(e.style!=null&&typeof e.style!="object")throw Error(ie(62))
}

}
function wf(t,
e){
if(t.indexOf("-")===-1)return typeof e.is=="string";
switch(t){
case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;
default:return!0
}

}
var Tf=null;
function vp(t){
return t=t.target||t.srcElement||window,
t.correspondingUseElement&&(t=t.correspondingUseElement),
t.nodeType===3?t.parentNode:t
}
var Af=null,
po=null,
mo=null;
function Km(t){
if(t=gl(t)){
if(typeof Af!="function")throw Error(ie(280));
var e=t.stateNode;
e&&(e=Au(e),
Af(t.stateNode,
t.type,
e))
}

}
function y0(t){
po?mo?mo.push(t):mo=[t]:po=t
}
function x0(){
if(po){
var t=po,
e=mo;
if(mo=po=null,
Km(t),
e)for(t=0;
t<e.length;
t++)Km(e[t])
}

}
function S0(t,
e){
return t(e)
}
function E0(){

}
var sd=!1;
function M0(t,
e,
n){
if(sd)return t(e,
n);
sd=!0;
try{
return S0(t,
e,
n)
}
finally{
sd=!1,
(po!==null||mo!==null)&&(E0(),
x0())
}

}
function Ha(t,
e){
var n=t.stateNode;
if(n===null)return null;
var i=Au(n);
if(i===null)return null;
n=i[e];
e:switch(e){
case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,
i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),
t=!i;
break e;
default:t=!1
}
if(t)return null;
if(n&&typeof n!="function")throw Error(ie(231,
e,
typeof n));
return n
}
var bf=!1;
if(Yi)try{
var aa={

}
;
Object.defineProperty(aa,
"passive",
{
get:function(){
bf=!0
}

}
),
window.addEventListener("test",
aa,
aa),
window.removeEventListener("test",
aa,
aa)
}
catch{
bf=!1
}
function tM(t,
e,
n,
i,
r,
s,
o,
a,
l){
var c=Array.prototype.slice.call(arguments,
3);
try{
e.apply(n,
c)
}
catch(d){
this.onError(d)
}

}
var Ca=!1,
Vc=null,
Gc=!1,
Cf=null,
nM={
onError:function(t){
Ca=!0,
Vc=t
}

}
;
function iM(t,
e,
n,
i,
r,
s,
o,
a,
l){
Ca=!1,
Vc=null,
tM.apply(nM,
arguments)
}
function rM(t,
e,
n,
i,
r,
s,
o,
a,
l){
if(iM.apply(this,
arguments),
Ca){
if(Ca){
var c=Vc;
Ca=!1,
Vc=null
}
else throw Error(ie(198));
Gc||(Gc=!0,
Cf=c)
}

}
function Rs(t){
var e=t,
n=t;
if(t.alternate)for(;
e.return;
)e=e.return;
else{
t=e;
do e=t,
e.flags&4098&&(n=e.return),
t=e.return;
while(t)
}
return e.tag===3?n:null
}
function w0(t){
if(t.tag===13){
var e=t.memoizedState;
if(e===null&&(t=t.alternate,
t!==null&&(e=t.memoizedState)),
e!==null)return e.dehydrated
}
return null
}
function Zm(t){
if(Rs(t)!==t)throw Error(ie(188))
}
function sM(t){
var e=t.alternate;
if(!e){
if(e=Rs(t),
e===null)throw Error(ie(188));
return e!==t?null:t
}
for(var n=t,
i=e;
;
){
var r=n.return;
if(r===null)break;
var s=r.alternate;
if(s===null){
if(i=r.return,
i!==null){
n=i;
continue
}
break
}
if(r.child===s.child){
for(s=r.child;
s;
){
if(s===n)return Zm(r),
t;
if(s===i)return Zm(r),
e;
s=s.sibling
}
throw Error(ie(188))
}
if(n.return!==i.return)n=r,
i=s;
else{
for(var o=!1,
a=r.child;
a;
){
if(a===n){
o=!0,
n=r,
i=s;
break
}
if(a===i){
o=!0,
i=r,
n=s;
break
}
a=a.sibling
}
if(!o){
for(a=s.child;
a;
){
if(a===n){
o=!0,
n=s,
i=r;
break
}
if(a===i){
o=!0,
i=s,
n=r;
break
}
a=a.sibling
}
if(!o)throw Error(ie(189))
}

}
if(n.alternate!==i)throw Error(ie(190))
}
if(n.tag!==3)throw Error(ie(188));
return n.stateNode.current===n?t:e
}
function T0(t){
return t=sM(t),
t!==null?A0(t):null
}
function A0(t){
if(t.tag===5||t.tag===6)return t;
for(t=t.child;
t!==null;
){
var e=A0(t);
if(e!==null)return e;
t=t.sibling
}
return null
}
var b0=Un.unstable_scheduleCallback,
Qm=Un.unstable_cancelCallback,
oM=Un.unstable_shouldYield,
aM=Un.unstable_requestPaint,
Rt=Un.unstable_now,
lM=Un.unstable_getCurrentPriorityLevel,
_p=Un.unstable_ImmediatePriority,
C0=Un.unstable_UserBlockingPriority,
Wc=Un.unstable_NormalPriority,
cM=Un.unstable_LowPriority,
R0=Un.unstable_IdlePriority,
Eu=null,
wi=null;
function uM(t){
if(wi&&typeof wi.onCommitFiberRoot=="function")try{
wi.onCommitFiberRoot(Eu,
t,
void 0,
(t.current.flags&128)===128)
}
catch{

}

}
var oi=Math.clz32?Math.clz32:hM,
dM=Math.log,
fM=Math.LN2;
function hM(t){
return t>>>=0,
t===0?32:31-(dM(t)/fM|0)|0
}
var Dl=64,
Ll=4194304;
function Ma(t){
switch(t&-t){
case 1:return 1;
case 2:return 2;
case 4:return 4;
case 8:return 8;
case 16:return 16;
case 32:return 32;
case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;
case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;
case 134217728:return 134217728;
case 268435456:return 268435456;
case 536870912:return 536870912;
case 1073741824:return 1073741824;
default:return t
}

}
function Xc(t,
e){
var n=t.pendingLanes;
if(n===0)return 0;
var i=0,
r=t.suspendedLanes,
s=t.pingedLanes,
o=n&268435455;
if(o!==0){
var a=o&~r;
a!==0?i=Ma(a):(s&=o,
s!==0&&(i=Ma(s)))
}
else o=n&~r,
o!==0?i=Ma(o):s!==0&&(i=Ma(s));
if(i===0)return 0;
if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,
s=e&-e,
r>=s||r===16&&(s&4194240)!==0))return e;
if(i&4&&(i|=n&16),
e=t.entangledLanes,
e!==0)for(t=t.entanglements,
e&=i;
0<e;
)n=31-oi(e),
r=1<<n,
i|=t[n],
e&=~r;
return i
}
function pM(t,
e){
switch(t){
case 1:case 2:case 4:return e+250;
case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;
case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;
case 134217728:case 268435456:case 536870912:case 1073741824:return-1;
default:return-1
}

}
function mM(t,
e){
for(var n=t.suspendedLanes,
i=t.pingedLanes,
r=t.expirationTimes,
s=t.pendingLanes;
0<s;
){
var o=31-oi(s),
a=1<<o,
l=r[o];
l===-1?(!(a&n)||a&i)&&(r[o]=pM(a,
e)):l<=e&&(t.expiredLanes|=a),
s&=~a
}

}
function Rf(t){
return t=t.pendingLanes&-1073741825,
t!==0?t:t&1073741824?1073741824:0
}
function P0(){
var t=Dl;
return Dl<<=1,
!(Dl&4194240)&&(Dl=64),
t
}
function od(t){
for(var e=[],
n=0;
31>n;
n++)e.push(t);
return e
}
function pl(t,
e,
n){
t.pendingLanes|=e,
e!==536870912&&(t.suspendedLanes=0,
t.pingedLanes=0),
t=t.eventTimes,
e=31-oi(e),
t[e]=n
}
function gM(t,
e){
var n=t.pendingLanes&~e;
t.pendingLanes=e,
t.suspendedLanes=0,
t.pingedLanes=0,
t.expiredLanes&=e,
t.mutableReadLanes&=e,
t.entangledLanes&=e,
e=t.entanglements;
var i=t.eventTimes;
for(t=t.expirationTimes;
0<n;
){
var r=31-oi(n),
s=1<<r;
e[r]=0,
i[r]=-1,
t[r]=-1,
n&=~s
}

}
function yp(t,
e){
var n=t.entangledLanes|=e;
for(t=t.entanglements;
n;
){
var i=31-oi(n),
r=1<<i;
r&e|t[i]&e&&(t[i]|=e),
n&=~r
}

}
var st=0;
function D0(t){
return t&=-t,
1<t?4<t?t&268435455?16:536870912:4:1
}
var L0,
xp,
I0,
N0,
U0,
Pf=!1,
Il=[],
Rr=null,
Pr=null,
Dr=null,
Va=new Map,
Ga=new Map,
_r=[],
vM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Jm(t,
e){
switch(t){
case"focusin":case"focusout":Rr=null;
break;
case"dragenter":case"dragleave":Pr=null;
break;
case"mouseover":case"mouseout":Dr=null;
break;
case"pointerover":case"pointerout":Va.delete(e.pointerId);
break;
case"gotpointercapture":case"lostpointercapture":Ga.delete(e.pointerId)
}

}
function la(t,
e,
n,
i,
r,
s){
return t===null||t.nativeEvent!==s?(t={
blockedOn:e,
domEventName:n,
eventSystemFlags:i,
nativeEvent:s,
targetContainers:[r]
}
,
e!==null&&(e=gl(e),
e!==null&&xp(e)),
t):(t.eventSystemFlags|=i,
e=t.targetContainers,
r!==null&&e.indexOf(r)===-1&&e.push(r),
t)
}
function _M(t,
e,
n,
i,
r){
switch(e){
case"focusin":return Rr=la(Rr,
t,
e,
n,
i,
r),
!0;
case"dragenter":return Pr=la(Pr,
t,
e,
n,
i,
r),
!0;
case"mouseover":return Dr=la(Dr,
t,
e,
n,
i,
r),
!0;
case"pointerover":var s=r.pointerId;
return Va.set(s,
la(Va.get(s)||null,
t,
e,
n,
i,
r)),
!0;
case"gotpointercapture":return s=r.pointerId,
Ga.set(s,
la(Ga.get(s)||null,
t,
e,
n,
i,
r)),
!0
}
return!1
}
function O0(t){
var e=as(t.target);
if(e!==null){
var n=Rs(e);
if(n!==null){
if(e=n.tag,
e===13){
if(e=w0(n),
e!==null){
t.blockedOn=e,
U0(t.priority,
function(){
I0(n)
}
);
return
}

}
else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){
t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;
return
}

}

}
t.blockedOn=null
}
function Ec(t){
if(t.blockedOn!==null)return!1;
for(var e=t.targetContainers;
0<e.length;
){
var n=Df(t.domEventName,
t.eventSystemFlags,
e[0],
t.nativeEvent);
if(n===null){
n=t.nativeEvent;
var i=new n.constructor(n.type,
n);
Tf=i,
n.target.dispatchEvent(i),
Tf=null
}
else return e=gl(n),
e!==null&&xp(e),
t.blockedOn=n,
!1;
e.shift()
}
return!0
}
function eg(t,
e,
n){
Ec(t)&&n.delete(e)
}
function yM(){
Pf=!1,
Rr!==null&&Ec(Rr)&&(Rr=null),
Pr!==null&&Ec(Pr)&&(Pr=null),
Dr!==null&&Ec(Dr)&&(Dr=null),
Va.forEach(eg),
Ga.forEach(eg)
}
function ca(t,
e){
t.blockedOn===e&&(t.blockedOn=null,
Pf||(Pf=!0,
Un.unstable_scheduleCallback(Un.unstable_NormalPriority,
yM)))
}
function Wa(t){
function e(r){
return ca(r,
t)
}
if(0<Il.length){
ca(Il[0],
t);
for(var n=1;
n<Il.length;
n++){
var i=Il[n];
i.blockedOn===t&&(i.blockedOn=null)
}

}
for(Rr!==null&&ca(Rr,
t),
Pr!==null&&ca(Pr,
t),
Dr!==null&&ca(Dr,
t),
Va.forEach(e),
Ga.forEach(e),
n=0;
n<_r.length;
n++)i=_r[n],
i.blockedOn===t&&(i.blockedOn=null);
for(;
0<_r.length&&(n=_r[0],
n.blockedOn===null);
)O0(n),
n.blockedOn===null&&_r.shift()
}
var go=nr.ReactCurrentBatchConfig,
jc=!0;
function xM(t,
e,
n,
i){
var r=st,
s=go.transition;
go.transition=null;
try{
st=1,
Sp(t,
e,
n,
i)
}
finally{
st=r,
go.transition=s
}

}
function SM(t,
e,
n,
i){
var r=st,
s=go.transition;
go.transition=null;
try{
st=4,
Sp(t,
e,
n,
i)
}
finally{
st=r,
go.transition=s
}

}
function Sp(t,
e,
n,
i){
if(jc){
var r=Df(t,
e,
n,
i);
if(r===null)gd(t,
e,
i,
Yc,
n),
Jm(t,
i);
else if(_M(r,
t,
e,
n,
i))i.stopPropagation();
else if(Jm(t,
i),
e&4&&-1<vM.indexOf(t)){
for(;
r!==null;
){
var s=gl(r);
if(s!==null&&L0(s),
s=Df(t,
e,
n,
i),
s===null&&gd(t,
e,
i,
Yc,
n),
s===r)break;
r=s
}
r!==null&&i.stopPropagation()
}
else gd(t,
e,
i,
null,
n)
}

}
var Yc=null;
function Df(t,
e,
n,
i){
if(Yc=null,
t=vp(i),
t=as(t),
t!==null)if(e=Rs(t),
e===null)t=null;
else if(n=e.tag,
n===13){
if(t=w0(e),
t!==null)return t;
t=null
}
else if(n===3){
if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;
t=null
}
else e!==t&&(t=null);
return Yc=t,
null
}
function F0(t){
switch(t){
case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;
case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;
case"message":switch(lM()){
case _p:return 1;
case C0:return 4;
case Wc:case cM:return 16;
case R0:return 536870912;
default:return 16
}
default:return 16
}

}
var Ar=null,
Ep=null,
Mc=null;
function k0(){
if(Mc)return Mc;
var t,
e=Ep,
n=e.length,
i,
r="value"in Ar?Ar.value:Ar.textContent,
s=r.length;
for(t=0;
t<n&&e[t]===r[t];
t++);
var o=n-t;
for(i=1;
i<=o&&e[n-i]===r[s-i];
i++);
return Mc=r.slice(t,
1<i?1-i:void 0)
}
function wc(t){
var e=t.keyCode;
return"charCode"in t?(t=t.charCode,
t===0&&e===13&&(t=13)):t=e,
t===10&&(t=13),
32<=t||t===13?t:0
}
function Nl(){
return!0
}
function tg(){
return!1
}
function Fn(t){
function e(n,
i,
r,
s,
o){
this._reactName=n,
this._targetInst=r,
this.type=i,
this.nativeEvent=s,
this.target=o,
this.currentTarget=null;
for(var a in t)t.hasOwnProperty(a)&&(n=t[a],
this[a]=n?n(s):s[a]);
return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Nl:tg,
this.isPropagationStopped=tg,
this
}
return wt(e.prototype,
{
preventDefault:function(){
this.defaultPrevented=!0;
var n=this.nativeEvent;
n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),
this.isDefaultPrevented=Nl)
}
,
stopPropagation:function(){
var n=this.nativeEvent;
n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),
this.isPropagationStopped=Nl)
}
,
persist:function(){

}
,
isPersistent:Nl
}
),
e
}
var Ko={
eventPhase:0,
bubbles:0,
cancelable:0,
timeStamp:function(t){
return t.timeStamp||Date.now()
}
,
defaultPrevented:0,
isTrusted:0
}
,
Mp=Fn(Ko),
ml=wt({

}
,
Ko,
{
view:0,
detail:0
}
),
EM=Fn(ml),
ad,
ld,
ua,
Mu=wt({

}
,
ml,
{
screenX:0,
screenY:0,
clientX:0,
clientY:0,
pageX:0,
pageY:0,
ctrlKey:0,
shiftKey:0,
altKey:0,
metaKey:0,
getModifierState:wp,
button:0,
buttons:0,
relatedTarget:function(t){
return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget
}
,
movementX:function(t){
return"movementX"in t?t.movementX:(t!==ua&&(ua&&t.type==="mousemove"?(ad=t.screenX-ua.screenX,
ld=t.screenY-ua.screenY):ld=ad=0,
ua=t),
ad)
}
,
movementY:function(t){
return"movementY"in t?t.movementY:ld
}

}
),
ng=Fn(Mu),
MM=wt({

}
,
Mu,
{
dataTransfer:0
}
),
wM=Fn(MM),
TM=wt({

}
,
ml,
{
relatedTarget:0
}
),
cd=Fn(TM),
AM=wt({

}
,
Ko,
{
animationName:0,
elapsedTime:0,
pseudoElement:0
}
),
bM=Fn(AM),
CM=wt({

}
,
Ko,
{
clipboardData:function(t){
return"clipboardData"in t?t.clipboardData:window.clipboardData
}

}
),
RM=Fn(CM),
PM=wt({

}
,
Ko,
{
data:0
}
),
ig=Fn(PM),
DM={
Esc:"Escape",
Spacebar:" ",
Left:"ArrowLeft",
Up:"ArrowUp",
Right:"ArrowRight",
Down:"ArrowDown",
Del:"Delete",
Win:"OS",
Menu:"ContextMenu",
Apps:"ContextMenu",
Scroll:"ScrollLock",
MozPrintableKey:"Unidentified"
}
,
LM={
8:"Backspace",
9:"Tab",
12:"Clear",
13:"Enter",
16:"Shift",
17:"Control",
18:"Alt",
19:"Pause",
20:"CapsLock",
27:"Escape",
32:" ",
33:"PageUp",
34:"PageDown",
35:"End",
36:"Home",
37:"ArrowLeft",
38:"ArrowUp",
39:"ArrowRight",
40:"ArrowDown",
45:"Insert",
46:"Delete",
112:"F1",
113:"F2",
114:"F3",
115:"F4",
116:"F5",
117:"F6",
118:"F7",
119:"F8",
120:"F9",
121:"F10",
122:"F11",
123:"F12",
144:"NumLock",
145:"ScrollLock",
224:"Meta"
}
,
IM={
Alt:"altKey",
Control:"ctrlKey",
Meta:"metaKey",
Shift:"shiftKey"
}
;
function NM(t){
var e=this.nativeEvent;
return e.getModifierState?e.getModifierState(t):(t=IM[t])?!!e[t]:!1
}
function wp(){
return NM
}
var UM=wt({

}
,
ml,
{
key:function(t){
if(t.key){
var e=DM[t.key]||t.key;
if(e!=="Unidentified")return e
}
return t.type==="keypress"?(t=wc(t),
t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?LM[t.keyCode]||"Unidentified":""
}
,
code:0,
location:0,
ctrlKey:0,
shiftKey:0,
altKey:0,
metaKey:0,
repeat:0,
locale:0,
getModifierState:wp,
charCode:function(t){
return t.type==="keypress"?wc(t):0
}
,
keyCode:function(t){
return t.type==="keydown"||t.type==="keyup"?t.keyCode:0
}
,
which:function(t){
return t.type==="keypress"?wc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0
}

}
),
OM=Fn(UM),
FM=wt({

}
,
Mu,
{
pointerId:0,
width:0,
height:0,
pressure:0,
tangentialPressure:0,
tiltX:0,
tiltY:0,
twist:0,
pointerType:0,
isPrimary:0
}
),
rg=Fn(FM),
kM=wt({

}
,
ml,
{
touches:0,
targetTouches:0,
changedTouches:0,
altKey:0,
metaKey:0,
ctrlKey:0,
shiftKey:0,
getModifierState:wp
}
),
BM=Fn(kM),
zM=wt({

}
,
Ko,
{
propertyName:0,
elapsedTime:0,
pseudoElement:0
}
),
HM=Fn(zM),
VM=wt({

}
,
Mu,
{
deltaX:function(t){
return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0
}
,
deltaY:function(t){
return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0
}
,
deltaZ:0,
deltaMode:0
}
),
GM=Fn(VM),
WM=[9,
13,
27,
32],
Tp=Yi&&"CompositionEvent"in window,
Ra=null;
Yi&&"documentMode"in document&&(Ra=document.documentMode);
var XM=Yi&&"TextEvent"in window&&!Ra,
B0=Yi&&(!Tp||Ra&&8<Ra&&11>=Ra),
sg=" ",
og=!1;
function z0(t,
e){
switch(t){
case"keyup":return WM.indexOf(e.keyCode)!==-1;
case"keydown":return e.keyCode!==229;
case"keypress":case"mousedown":case"focusout":return!0;
default:return!1
}

}
function H0(t){
return t=t.detail,
typeof t=="object"&&"data"in t?t.data:null
}
var Qs=!1;
function jM(t,
e){
switch(t){
case"compositionend":return H0(e);
case"keypress":return e.which!==32?null:(og=!0,
sg);
case"textInput":return t=e.data,
t===sg&&og?null:t;
default:return null
}

}
function YM(t,
e){
if(Qs)return t==="compositionend"||!Tp&&z0(t,
e)?(t=k0(),
Mc=Ep=Ar=null,
Qs=!1,
t):null;
switch(t){
case"paste":return null;
case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){
if(e.char&&1<e.char.length)return e.char;
if(e.which)return String.fromCharCode(e.which)
}
return null;
case"compositionend":return B0&&e.locale!=="ko"?null:e.data;
default:return null
}

}
var qM={
color:!0,
date:!0,
datetime:!0,
"datetime-local":!0,
email:!0,
month:!0,
number:!0,
password:!0,
range:!0,
search:!0,
tel:!0,
text:!0,
time:!0,
url:!0,
week:!0
}
;
function ag(t){
var e=t&&t.nodeName&&t.nodeName.toLowerCase();
return e==="input"?!!qM[t.type]:e==="textarea"
}
function V0(t,
e,
n,
i){
y0(i),
e=qc(e,
"onChange"),
0<e.length&&(n=new Mp("onChange",
"change",
null,
n,
i),
t.push({
event:n,
listeners:e
}
))
}
var Pa=null,
Xa=null;
function $M(t){
J0(t,
0)
}
function wu(t){
var e=to(t);
if(f0(e))return t
}
function KM(t,
e){
if(t==="change")return e
}
var G0=!1;
if(Yi){
var ud;
if(Yi){
var dd="oninput"in document;
if(!dd){
var lg=document.createElement("div");
lg.setAttribute("oninput",
"return;
"),
dd=typeof lg.oninput=="function"
}
ud=dd
}
else ud=!1;
G0=ud&&(!document.documentMode||9<document.documentMode)
}
function cg(){
Pa&&(Pa.detachEvent("onpropertychange",
W0),
Xa=Pa=null)
}
function W0(t){
if(t.propertyName==="value"&&wu(Xa)){
var e=[];
V0(e,
Xa,
t,
vp(t)),
M0($M,
e)
}

}
function ZM(t,
e,
n){
t==="focusin"?(cg(),
Pa=e,
Xa=n,
Pa.attachEvent("onpropertychange",
W0)):t==="focusout"&&cg()
}
function QM(t){
if(t==="selectionchange"||t==="keyup"||t==="keydown")return wu(Xa)
}
function JM(t,
e){
if(t==="click")return wu(e)
}
function ew(t,
e){
if(t==="input"||t==="change")return wu(e)
}
function tw(t,
e){
return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e
}
var ui=typeof Object.is=="function"?Object.is:tw;
function ja(t,
e){
if(ui(t,
e))return!0;
if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;
var n=Object.keys(t),
i=Object.keys(e);
if(n.length!==i.length)return!1;
for(i=0;
i<n.length;
i++){
var r=n[i];
if(!hf.call(e,
r)||!ui(t[r],
e[r]))return!1
}
return!0
}
function ug(t){
for(;
t&&t.firstChild;
)t=t.firstChild;
return t
}
function dg(t,
e){
var n=ug(t);
t=0;
for(var i;
n;
){
if(n.nodeType===3){
if(i=t+n.textContent.length,
t<=e&&i>=e)return{
node:n,
offset:e-t
}
;
t=i
}
e:{
for(;
n;
){
if(n.nextSibling){
n=n.nextSibling;
break e
}
n=n.parentNode
}
n=void 0
}
n=ug(n)
}

}
function X0(t,
e){
return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?X0(t,
e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1
}
function j0(){
for(var t=window,
e=Hc();
e instanceof t.HTMLIFrameElement;
){
try{
var n=typeof e.contentWindow.location.href=="string"
}
catch{
n=!1
}
if(n)t=e.contentWindow;
else break;
e=Hc(t.document)
}
return e
}
function Ap(t){
var e=t&&t.nodeName&&t.nodeName.toLowerCase();
return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")
}
function nw(t){
var e=j0(),
n=t.focusedElem,
i=t.selectionRange;
if(e!==n&&n&&n.ownerDocument&&X0(n.ownerDocument.documentElement,
n)){
if(i!==null&&Ap(n)){
if(e=i.start,
t=i.end,
t===void 0&&(t=e),
"selectionStart"in n)n.selectionStart=e,
n.selectionEnd=Math.min(t,
n.value.length);
else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,
t.getSelection){
t=t.getSelection();
var r=n.textContent.length,
s=Math.min(i.start,
r);
i=i.end===void 0?s:Math.min(i.end,
r),
!t.extend&&s>i&&(r=i,
i=s,
s=r),
r=dg(n,
s);
var o=dg(n,
i);
r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),
e.setStart(r.node,
r.offset),
t.removeAllRanges(),
s>i?(t.addRange(e),
t.extend(o.node,
o.offset)):(e.setEnd(o.node,
o.offset),
t.addRange(e)))
}

}
for(e=[],
t=n;
t=t.parentNode;
)t.nodeType===1&&e.push({
element:t,
left:t.scrollLeft,
top:t.scrollTop
}
);
for(typeof n.focus=="function"&&n.focus(),
n=0;
n<e.length;
n++)t=e[n],
t.element.scrollLeft=t.left,
t.element.scrollTop=t.top
}

}
var iw=Yi&&"documentMode"in document&&11>=document.documentMode,
Js=null,
Lf=null,
Da=null,
If=!1;
function fg(t,
e,
n){
var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;
If||Js==null||Js!==Hc(i)||(i=Js,
"selectionStart"in i&&Ap(i)?i={
start:i.selectionStart,
end:i.selectionEnd
}
:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),
i={
anchorNode:i.anchorNode,
anchorOffset:i.anchorOffset,
focusNode:i.focusNode,
focusOffset:i.focusOffset
}
),
Da&&ja(Da,
i)||(Da=i,
i=qc(Lf,
"onSelect"),
0<i.length&&(e=new Mp("onSelect",
"select",
null,
e,
n),
t.push({
event:e,
listeners:i
}
),
e.target=Js)))
}
function Ul(t,
e){
var n={

}
;
return n[t.toLowerCase()]=e.toLowerCase(),
n["Webkit"+t]="webkit"+e,
n["Moz"+t]="moz"+e,
n
}
var eo={
animationend:Ul("Animation",
"AnimationEnd"),
animationiteration:Ul("Animation",
"AnimationIteration"),
animationstart:Ul("Animation",
"AnimationStart"),
transitionend:Ul("Transition",
"TransitionEnd")
}
,
fd={

}
,
Y0={

}
;
Yi&&(Y0=document.createElement("div").style,
"AnimationEvent"in window||(delete eo.animationend.animation,
delete eo.animationiteration.animation,
delete eo.animationstart.animation),
"TransitionEvent"in window||delete eo.transitionend.transition);
function Tu(t){
if(fd[t])return fd[t];
if(!eo[t])return t;
var e=eo[t],
n;
for(n in e)if(e.hasOwnProperty(n)&&n in Y0)return fd[t]=e[n];
return t
}
var q0=Tu("animationend"),
$0=Tu("animationiteration"),
K0=Tu("animationstart"),
Z0=Tu("transitionend"),
Q0=new Map,
hg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Xr(t,
e){
Q0.set(t,
e),
Cs(e,
[t])
}
for(var hd=0;
hd<hg.length;
hd++){
var pd=hg[hd],
rw=pd.toLowerCase(),
sw=pd[0].toUpperCase()+pd.slice(1);
Xr(rw,
"on"+sw)
}
Xr(q0,
"onAnimationEnd");
Xr($0,
"onAnimationIteration");
Xr(K0,
"onAnimationStart");
Xr("dblclick",
"onDoubleClick");
Xr("focusin",
"onFocus");
Xr("focusout",
"onBlur");
Xr(Z0,
"onTransitionEnd");
No("onMouseEnter",
["mouseout",
"mouseover"]);
No("onMouseLeave",
["mouseout",
"mouseover"]);
No("onPointerEnter",
["pointerout",
"pointerover"]);
No("onPointerLeave",
["pointerout",
"pointerover"]);
Cs("onChange",
"change click focusin focusout input keydown keyup selectionchange".split(" "));
Cs("onSelect",
"focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Cs("onBeforeInput",
["compositionend",
"keypress",
"textInput",
"paste"]);
Cs("onCompositionEnd",
"compositionend focusout keydown keypress keyup mousedown".split(" "));
Cs("onCompositionStart",
"compositionstart focusout keydown keypress keyup mousedown".split(" "));
Cs("onCompositionUpdate",
"compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var wa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
ow=new Set("cancel close invalid load scroll toggle".split(" ").concat(wa));
function pg(t,
e,
n){
var i=t.type||"unknown-event";
t.currentTarget=n,
rM(i,
e,
void 0,
t),
t.currentTarget=null
}
function J0(t,
e){
e=(e&4)!==0;
for(var n=0;
n<t.length;
n++){
var i=t[n],
r=i.event;
i=i.listeners;
e:{
var s=void 0;
if(e)for(var o=i.length-1;
0<=o;
o--){
var a=i[o],
l=a.instance,
c=a.currentTarget;
if(a=a.listener,
l!==s&&r.isPropagationStopped())break e;
pg(r,
a,
c),
s=l
}
else for(o=0;
o<i.length;
o++){
if(a=i[o],
l=a.instance,
c=a.currentTarget,
a=a.listener,
l!==s&&r.isPropagationStopped())break e;
pg(r,
a,
c),
s=l
}

}

}
if(Gc)throw t=Cf,
Gc=!1,
Cf=null,
t
}
function mt(t,
e){
var n=e[kf];
n===void 0&&(n=e[kf]=new Set);
var i=t+"__bubble";
n.has(i)||(ey(e,
t,
2,
!1),
n.add(i))
}
function md(t,
e,
n){
var i=0;
e&&(i|=4),
ey(n,
t,
i,
e)
}
var Ol="_reactListening"+Math.random().toString(36).slice(2);
function Ya(t){
if(!t[Ol]){
t[Ol]=!0,
a0.forEach(function(n){
n!=="selectionchange"&&(ow.has(n)||md(n,
!1,
t),
md(n,
!0,
t))
}
);
var e=t.nodeType===9?t:t.ownerDocument;
e===null||e[Ol]||(e[Ol]=!0,
md("selectionchange",
!1,
e))
}

}
function ey(t,
e,
n,
i){
switch(F0(e)){
case 1:var r=xM;
break;
case 4:r=SM;
break;
default:r=Sp
}
n=r.bind(null,
e,
n,
t),
r=void 0,
!bf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),
i?r!==void 0?t.addEventListener(e,
n,
{
capture:!0,
passive:r
}
):t.addEventListener(e,
n,
!0):r!==void 0?t.addEventListener(e,
n,
{
passive:r
}
):t.addEventListener(e,
n,
!1)
}
function gd(t,
e,
n,
i,
r){
var s=i;
if(!(e&1)&&!(e&2)&&i!==null)e:for(;
;
){
if(i===null)return;
var o=i.tag;
if(o===3||o===4){
var a=i.stateNode.containerInfo;
if(a===r||a.nodeType===8&&a.parentNode===r)break;
if(o===4)for(o=i.return;
o!==null;
){
var l=o.tag;
if((l===3||l===4)&&(l=o.stateNode.containerInfo,
l===r||l.nodeType===8&&l.parentNode===r))return;
o=o.return
}
for(;
a!==null;
){
if(o=as(a),
o===null)return;
if(l=o.tag,
l===5||l===6){
i=s=o;
continue e
}
a=a.parentNode
}

}
i=i.return
}
M0(function(){
var c=s,
d=vp(n),
f=[];
e:{
var h=Q0.get(t);
if(h!==void 0){
var m=Mp,
_=t;
switch(t){
case"keypress":if(wc(n)===0)break e;
case"keydown":case"keyup":m=OM;
break;
case"focusin":_="focus",
m=cd;
break;
case"focusout":_="blur",
m=cd;
break;
case"beforeblur":case"afterblur":m=cd;
break;
case"click":if(n.button===2)break e;
case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=ng;
break;
case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=wM;
break;
case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=BM;
break;
case q0:case $0:case K0:m=bM;
break;
case Z0:m=HM;
break;
case"scroll":m=EM;
break;
case"wheel":m=GM;
break;
case"copy":case"cut":case"paste":m=RM;
break;
case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=rg
}
var g=(e&4)!==0,
p=!g&&t==="scroll",
u=g?h!==null?h+"Capture":null:h;
g=[];
for(var y=c,
v;
y!==null;
){
v=y;
var x=v.stateNode;
if(v.tag===5&&x!==null&&(v=x,
u!==null&&(x=Ha(y,
u),
x!=null&&g.push(qa(y,
x,
v)))),
p)break;
y=y.return
}
0<g.length&&(h=new m(h,
_,
null,
n,
d),
f.push({
event:h,
listeners:g
}
))
}

}
if(!(e&7)){
e:{
if(h=t==="mouseover"||t==="pointerover",
m=t==="mouseout"||t==="pointerout",
h&&n!==Tf&&(_=n.relatedTarget||n.fromElement)&&(as(_)||_[qi]))break e;
if((m||h)&&(h=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,
m?(_=n.relatedTarget||n.toElement,
m=c,
_=_?as(_):null,
_!==null&&(p=Rs(_),
_!==p||_.tag!==5&&_.tag!==6)&&(_=null)):(m=null,
_=c),
m!==_)){
if(g=ng,
x="onMouseLeave",
u="onMouseEnter",
y="mouse",
(t==="pointerout"||t==="pointerover")&&(g=rg,
x="onPointerLeave",
u="onPointerEnter",
y="pointer"),
p=m==null?h:to(m),
v=_==null?h:to(_),
h=new g(x,
y+"leave",
m,
n,
d),
h.target=p,
h.relatedTarget=v,
x=null,
as(d)===c&&(g=new g(u,
y+"enter",
_,
n,
d),
g.target=v,
g.relatedTarget=p,
x=g),
p=x,
m&&_)t:{
for(g=m,
u=_,
y=0,
v=g;
v;
v=Is(v))y++;
for(v=0,
x=u;
x;
x=Is(x))v++;
for(;
0<y-v;
)g=Is(g),
y--;
for(;
0<v-y;
)u=Is(u),
v--;
for(;
y--;
){
if(g===u||u!==null&&g===u.alternate)break t;
g=Is(g),
u=Is(u)
}
g=null
}
else g=null;
m!==null&&mg(f,
h,
m,
g,
!1),
_!==null&&p!==null&&mg(f,
p,
_,
g,
!0)
}

}
e:{
if(h=c?to(c):window,
m=h.nodeName&&h.nodeName.toLowerCase(),
m==="select"||m==="input"&&h.type==="file")var E=KM;
else if(ag(h))if(G0)E=ew;
else{
E=QM;
var A=ZM
}
else(m=h.nodeName)&&m.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(E=JM);
if(E&&(E=E(t,
c))){
V0(f,
E,
n,
d);
break e
}
A&&A(t,
h,
c),
t==="focusout"&&(A=h._wrapperState)&&A.controlled&&h.type==="number"&&xf(h,
"number",
h.value)
}
switch(A=c?to(c):window,
t){
case"focusin":(ag(A)||A.contentEditable==="true")&&(Js=A,
Lf=c,
Da=null);
break;
case"focusout":Da=Lf=Js=null;
break;
case"mousedown":If=!0;
break;
case"contextmenu":case"mouseup":case"dragend":If=!1,
fg(f,
n,
d);
break;
case"selectionchange":if(iw)break;
case"keydown":case"keyup":fg(f,
n,
d)
}
var T;
if(Tp)e:{
switch(t){
case"compositionstart":var C="onCompositionStart";
break e;
case"compositionend":C="onCompositionEnd";
break e;
case"compositionupdate":C="onCompositionUpdate";
break e
}
C=void 0
}
else Qs?z0(t,
n)&&(C="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(C="onCompositionStart");
C&&(B0&&n.locale!=="ko"&&(Qs||C!=="onCompositionStart"?C==="onCompositionEnd"&&Qs&&(T=k0()):(Ar=d,
Ep="value"in Ar?Ar.value:Ar.textContent,
Qs=!0)),
A=qc(c,
C),
0<A.length&&(C=new ig(C,
t,
null,
n,
d),
f.push({
event:C,
listeners:A
}
),
T?C.data=T:(T=H0(n),
T!==null&&(C.data=T)))),
(T=XM?jM(t,
n):YM(t,
n))&&(c=qc(c,
"onBeforeInput"),
0<c.length&&(d=new ig("onBeforeInput",
"beforeinput",
null,
n,
d),
f.push({
event:d,
listeners:c
}
),
d.data=T))
}
J0(f,
e)
}
)
}
function qa(t,
e,
n){
return{
instance:t,
listener:e,
currentTarget:n
}

}
function qc(t,
e){
for(var n=e+"Capture",
i=[];
t!==null;
){
var r=t,
s=r.stateNode;
r.tag===5&&s!==null&&(r=s,
s=Ha(t,
n),
s!=null&&i.unshift(qa(t,
s,
r)),
s=Ha(t,
e),
s!=null&&i.push(qa(t,
s,
r))),
t=t.return
}
return i
}
function Is(t){
if(t===null)return null;
do t=t.return;
while(t&&t.tag!==5);
return t||null
}
function mg(t,
e,
n,
i,
r){
for(var s=e._reactName,
o=[];
n!==null&&n!==i;
){
var a=n,
l=a.alternate,
c=a.stateNode;
if(l!==null&&l===i)break;
a.tag===5&&c!==null&&(a=c,
r?(l=Ha(n,
s),
l!=null&&o.unshift(qa(n,
l,
a))):r||(l=Ha(n,
s),
l!=null&&o.push(qa(n,
l,
a)))),
n=n.return
}
o.length!==0&&t.push({
event:e,
listeners:o
}
)
}
var aw=/\r\n?/g,
lw=/\u0000|\uFFFD/g;
function gg(t){
return(typeof t=="string"?t:""+t).replace(aw,
`
`).replace(lw,
"")
}
function Fl(t,
e,
n){
if(e=gg(e),
gg(t)!==e&&n)throw Error(ie(425))
}
function $c(){

}
var Nf=null,
Uf=null;
function Of(t,
e){
return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null
}
var Ff=typeof setTimeout=="function"?setTimeout:void 0,
cw=typeof clearTimeout=="function"?clearTimeout:void 0,
vg=typeof Promise=="function"?Promise:void 0,
uw=typeof queueMicrotask=="function"?queueMicrotask:typeof vg<"u"?function(t){
return vg.resolve(null).then(t).catch(dw)
}
:Ff;
function dw(t){
setTimeout(function(){
throw t
}
)
}
function vd(t,
e){
var n=e,
i=0;
do{
var r=n.nextSibling;
if(t.removeChild(n),
r&&r.nodeType===8)if(n=r.data,
n==="/$"){
if(i===0){
t.removeChild(r),
Wa(e);
return
}
i--
}
else n!=="$"&&n!=="$?"&&n!=="$!"||i++;
n=r
}
while(n);
Wa(e)
}
function Lr(t){
for(;
t!=null;
t=t.nextSibling){
var e=t.nodeType;
if(e===1||e===3)break;
if(e===8){
if(e=t.data,
e==="$"||e==="$!"||e==="$?")break;
if(e==="/$")return null
}

}
return t
}
function _g(t){
t=t.previousSibling;
for(var e=0;
t;
){
if(t.nodeType===8){
var n=t.data;
if(n==="$"||n==="$!"||n==="$?"){
if(e===0)return t;
e--
}
else n==="/$"&&e++
}
t=t.previousSibling
}
return null
}
var Zo=Math.random().toString(36).slice(2),
Si="__reactFiber$"+Zo,
$a="__reactProps$"+Zo,
qi="__reactContainer$"+Zo,
kf="__reactEvents$"+Zo,
fw="__reactListeners$"+Zo,
hw="__reactHandles$"+Zo;
function as(t){
var e=t[Si];
if(e)return e;
for(var n=t.parentNode;
n;
){
if(e=n[qi]||n[Si]){
if(n=e.alternate,
e.child!==null||n!==null&&n.child!==null)for(t=_g(t);
t!==null;
){
if(n=t[Si])return n;
t=_g(t)
}
return e
}
t=n,
n=t.parentNode
}
return null
}
function gl(t){
return t=t[Si]||t[qi],
!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t
}
function to(t){
if(t.tag===5||t.tag===6)return t.stateNode;
throw Error(ie(33))
}
function Au(t){
return t[$a]||null
}
var Bf=[],
no=-1;
function jr(t){
return{
current:t
}

}
function gt(t){
0>no||(t.current=Bf[no],
Bf[no]=null,
no--)
}
function ft(t,
e){
no++,
Bf[no]=t.current,
t.current=e
}
var zr={

}
,
tn=jr(zr),
vn=jr(!1),
_s=zr;
function Uo(t,
e){
var n=t.type.contextTypes;
if(!n)return zr;
var i=t.stateNode;
if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;
var r={

}
,
s;
for(s in n)r[s]=e[s];
return i&&(t=t.stateNode,
t.__reactInternalMemoizedUnmaskedChildContext=e,
t.__reactInternalMemoizedMaskedChildContext=r),
r
}
function _n(t){
return t=t.childContextTypes,
t!=null
}
function Kc(){
gt(vn),
gt(tn)
}
function yg(t,
e,
n){
if(tn.current!==zr)throw Error(ie(168));
ft(tn,
e),
ft(vn,
n)
}
function ty(t,
e,
n){
var i=t.stateNode;
if(e=e.childContextTypes,
typeof i.getChildContext!="function")return n;
i=i.getChildContext();
for(var r in i)if(!(r in e))throw Error(ie(108,
ZE(t)||"Unknown",
r));
return wt({

}
,
n,
i)
}
function Zc(t){
return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||zr,
_s=tn.current,
ft(tn,
t),
ft(vn,
vn.current),
!0
}
function xg(t,
e,
n){
var i=t.stateNode;
if(!i)throw Error(ie(169));
n?(t=ty(t,
e,
_s),
i.__reactInternalMemoizedMergedChildContext=t,
gt(vn),
gt(tn),
ft(tn,
t)):gt(vn),
ft(vn,
n)
}
var zi=null,
bu=!1,
_d=!1;
function ny(t){
zi===null?zi=[t]:zi.push(t)
}
function pw(t){
bu=!0,
ny(t)
}
function Yr(){
if(!_d&&zi!==null){
_d=!0;
var t=0,
e=st;
try{
var n=zi;
for(st=1;
t<n.length;
t++){
var i=n[t];
do i=i(!0);
while(i!==null)
}
zi=null,
bu=!1
}
catch(r){
throw zi!==null&&(zi=zi.slice(t+1)),
b0(_p,
Yr),
r
}
finally{
st=e,
_d=!1
}

}
return null
}
var io=[],
ro=0,
Qc=null,
Jc=0,
Vn=[],
Gn=0,
ys=null,
Vi=1,
Gi="";
function ns(t,
e){
io[ro++]=Jc,
io[ro++]=Qc,
Qc=t,
Jc=e
}
function iy(t,
e,
n){
Vn[Gn++]=Vi,
Vn[Gn++]=Gi,
Vn[Gn++]=ys,
ys=t;
var i=Vi;
t=Gi;
var r=32-oi(i)-1;
i&=~(1<<r),
n+=1;
var s=32-oi(e)+r;
if(30<s){
var o=r-r%5;
s=(i&(1<<o)-1).toString(32),
i>>=o,
r-=o,
Vi=1<<32-oi(e)+r|n<<r|i,
Gi=s+t
}
else Vi=1<<s|n<<r|i,
Gi=t
}
function bp(t){
t.return!==null&&(ns(t,
1),
iy(t,
1,
0))
}
function Cp(t){
for(;
t===Qc;
)Qc=io[--ro],
io[ro]=null,
Jc=io[--ro],
io[ro]=null;
for(;
t===ys;
)ys=Vn[--Gn],
Vn[Gn]=null,
Gi=Vn[--Gn],
Vn[Gn]=null,
Vi=Vn[--Gn],
Vn[Gn]=null
}
var Dn=null,
Pn=null,
_t=!1,
ii=null;
function ry(t,
e){
var n=Xn(5,
null,
null,
0);
n.elementType="DELETED",
n.stateNode=e,
n.return=t,
e=t.deletions,
e===null?(t.deletions=[n],
t.flags|=16):e.push(n)
}
function Sg(t,
e){
switch(t.tag){
case 5:var n=t.type;
return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,
e!==null?(t.stateNode=e,
Dn=t,
Pn=Lr(e.firstChild),
!0):!1;
case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,
e!==null?(t.stateNode=e,
Dn=t,
Pn=null,
!0):!1;
case 13:return e=e.nodeType!==8?null:e,
e!==null?(n=ys!==null?{
id:Vi,
overflow:Gi
}
:null,
t.memoizedState={
dehydrated:e,
treeContext:n,
retryLane:1073741824
}
,
n=Xn(18,
null,
null,
0),
n.stateNode=e,
n.return=t,
t.child=n,
Dn=t,
Pn=null,
!0):!1;
default:return!1
}

}
function zf(t){
return(t.mode&1)!==0&&(t.flags&128)===0
}
function Hf(t){
if(_t){
var e=Pn;
if(e){
var n=e;
if(!Sg(t,
e)){
if(zf(t))throw Error(ie(418));
e=Lr(n.nextSibling);
var i=Dn;
e&&Sg(t,
e)?ry(i,
n):(t.flags=t.flags&-4097|2,
_t=!1,
Dn=t)
}

}
else{
if(zf(t))throw Error(ie(418));
t.flags=t.flags&-4097|2,
_t=!1,
Dn=t
}

}

}
function Eg(t){
for(t=t.return;
t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;
)t=t.return;
Dn=t
}
function kl(t){
if(t!==Dn)return!1;
if(!_t)return Eg(t),
_t=!0,
!1;
var e;
if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,
e=e!=="head"&&e!=="body"&&!Of(t.type,
t.memoizedProps)),
e&&(e=Pn)){
if(zf(t))throw sy(),
Error(ie(418));
for(;
e;
)ry(t,
e),
e=Lr(e.nextSibling)
}
if(Eg(t),
t.tag===13){
if(t=t.memoizedState,
t=t!==null?t.dehydrated:null,
!t)throw Error(ie(317));
e:{
for(t=t.nextSibling,
e=0;
t;
){
if(t.nodeType===8){
var n=t.data;
if(n==="/$"){
if(e===0){
Pn=Lr(t.nextSibling);
break e
}
e--
}
else n!=="$"&&n!=="$!"&&n!=="$?"||e++
}
t=t.nextSibling
}
Pn=null
}

}
else Pn=Dn?Lr(t.stateNode.nextSibling):null;
return!0
}
function sy(){
for(var t=Pn;
t;
)t=Lr(t.nextSibling)
}
function Oo(){
Pn=Dn=null,
_t=!1
}
function Rp(t){
ii===null?ii=[t]:ii.push(t)
}
var mw=nr.ReactCurrentBatchConfig;
function da(t,
e,
n){
if(t=n.ref,
t!==null&&typeof t!="function"&&typeof t!="object"){
if(n._owner){
if(n=n._owner,
n){
if(n.tag!==1)throw Error(ie(309));
var i=n.stateNode
}
if(!i)throw Error(ie(147,
t));
var r=i,
s=""+t;
return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){
var a=r.refs;
o===null?delete a[s]:a[s]=o
}
,
e._stringRef=s,
e)
}
if(typeof t!="string")throw Error(ie(284));
if(!n._owner)throw Error(ie(290,
t))
}
return t
}
function Bl(t,
e){
throw t=Object.prototype.toString.call(e),
Error(ie(31,
t==="[object Object]"?"object with keys {
"+Object.keys(e).join(",
 ")+"
}
":t))
}
function Mg(t){
var e=t._init;
return e(t._payload)
}
function oy(t){
function e(u,
y){
if(t){
var v=u.deletions;
v===null?(u.deletions=[y],
u.flags|=16):v.push(y)
}

}
function n(u,
y){
if(!t)return null;
for(;
y!==null;
)e(u,
y),
y=y.sibling;
return null
}
function i(u,
y){
for(u=new Map;
y!==null;
)y.key!==null?u.set(y.key,
y):u.set(y.index,
y),
y=y.sibling;
return u
}
function r(u,
y){
return u=Or(u,
y),
u.index=0,
u.sibling=null,
u
}
function s(u,
y,
v){
return u.index=v,
t?(v=u.alternate,
v!==null?(v=v.index,
v<y?(u.flags|=2,
y):v):(u.flags|=2,
y)):(u.flags|=1048576,
y)
}
function o(u){
return t&&u.alternate===null&&(u.flags|=2),
u
}
function a(u,
y,
v,
x){
return y===null||y.tag!==6?(y=Td(v,
u.mode,
x),
y.return=u,
y):(y=r(y,
v),
y.return=u,
y)
}
function l(u,
y,
v,
x){
var E=v.type;
return E===Zs?d(u,
y,
v.props.children,
x,
v.key):y!==null&&(y.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===pr&&Mg(E)===y.type)?(x=r(y,
v.props),
x.ref=da(u,
y,
v),
x.return=u,
x):(x=Dc(v.type,
v.key,
v.props,
null,
u.mode,
x),
x.ref=da(u,
y,
v),
x.return=u,
x)
}
function c(u,
y,
v,
x){
return y===null||y.tag!==4||y.stateNode.containerInfo!==v.containerInfo||y.stateNode.implementation!==v.implementation?(y=Ad(v,
u.mode,
x),
y.return=u,
y):(y=r(y,
v.children||[]),
y.return=u,
y)
}
function d(u,
y,
v,
x,
E){
return y===null||y.tag!==7?(y=vs(v,
u.mode,
x,
E),
y.return=u,
y):(y=r(y,
v),
y.return=u,
y)
}
function f(u,
y,
v){
if(typeof y=="string"&&y!==""||typeof y=="number")return y=Td(""+y,
u.mode,
v),
y.return=u,
y;
if(typeof y=="object"&&y!==null){
switch(y.$$typeof){
case Cl:return v=Dc(y.type,
y.key,
y.props,
null,
u.mode,
v),
v.ref=da(u,
null,
y),
v.return=u,
v;
case Ks:return y=Ad(y,
u.mode,
v),
y.return=u,
y;
case pr:var x=y._init;
return f(u,
x(y._payload),
v)
}
if(Ea(y)||oa(y))return y=vs(y,
u.mode,
v,
null),
y.return=u,
y;
Bl(u,
y)
}
return null
}
function h(u,
y,
v,
x){
var E=y!==null?y.key:null;
if(typeof v=="string"&&v!==""||typeof v=="number")return E!==null?null:a(u,
y,
""+v,
x);
if(typeof v=="object"&&v!==null){
switch(v.$$typeof){
case Cl:return v.key===E?l(u,
y,
v,
x):null;
case Ks:return v.key===E?c(u,
y,
v,
x):null;
case pr:return E=v._init,
h(u,
y,
E(v._payload),
x)
}
if(Ea(v)||oa(v))return E!==null?null:d(u,
y,
v,
x,
null);
Bl(u,
v)
}
return null
}
function m(u,
y,
v,
x,
E){
if(typeof x=="string"&&x!==""||typeof x=="number")return u=u.get(v)||null,
a(y,
u,
""+x,
E);
if(typeof x=="object"&&x!==null){
switch(x.$$typeof){
case Cl:return u=u.get(x.key===null?v:x.key)||null,
l(y,
u,
x,
E);
case Ks:return u=u.get(x.key===null?v:x.key)||null,
c(y,
u,
x,
E);
case pr:var A=x._init;
return m(u,
y,
v,
A(x._payload),
E)
}
if(Ea(x)||oa(x))return u=u.get(v)||null,
d(y,
u,
x,
E,
null);
Bl(y,
x)
}
return null
}
function _(u,
y,
v,
x){
for(var E=null,
A=null,
T=y,
C=y=0,
w=null;
T!==null&&C<v.length;
C++){
T.index>C?(w=T,
T=null):w=T.sibling;
var S=h(u,
T,
v[C],
x);
if(S===null){
T===null&&(T=w);
break
}
t&&T&&S.alternate===null&&e(u,
T),
y=s(S,
y,
C),
A===null?E=S:A.sibling=S,
A=S,
T=w
}
if(C===v.length)return n(u,
T),
_t&&ns(u,
C),
E;
if(T===null){
for(;
C<v.length;
C++)T=f(u,
v[C],
x),
T!==null&&(y=s(T,
y,
C),
A===null?E=T:A.sibling=T,
A=T);
return _t&&ns(u,
C),
E
}
for(T=i(u,
T);
C<v.length;
C++)w=m(T,
u,
C,
v[C],
x),
w!==null&&(t&&w.alternate!==null&&T.delete(w.key===null?C:w.key),
y=s(w,
y,
C),
A===null?E=w:A.sibling=w,
A=w);
return t&&T.forEach(function(R){
return e(u,
R)
}
),
_t&&ns(u,
C),
E
}
function g(u,
y,
v,
x){
var E=oa(v);
if(typeof E!="function")throw Error(ie(150));
if(v=E.call(v),
v==null)throw Error(ie(151));
for(var A=E=null,
T=y,
C=y=0,
w=null,
S=v.next();
T!==null&&!S.done;
C++,
S=v.next()){
T.index>C?(w=T,
T=null):w=T.sibling;
var R=h(u,
T,
S.value,
x);
if(R===null){
T===null&&(T=w);
break
}
t&&T&&R.alternate===null&&e(u,
T),
y=s(R,
y,
C),
A===null?E=R:A.sibling=R,
A=R,
T=w
}
if(S.done)return n(u,
T),
_t&&ns(u,
C),
E;
if(T===null){
for(;
!S.done;
C++,
S=v.next())S=f(u,
S.value,
x),
S!==null&&(y=s(S,
y,
C),
A===null?E=S:A.sibling=S,
A=S);
return _t&&ns(u,
C),
E
}
for(T=i(u,
T);
!S.done;
C++,
S=v.next())S=m(T,
u,
C,
S.value,
x),
S!==null&&(t&&S.alternate!==null&&T.delete(S.key===null?C:S.key),
y=s(S,
y,
C),
A===null?E=S:A.sibling=S,
A=S);
return t&&T.forEach(function(N){
return e(u,
N)
}
),
_t&&ns(u,
C),
E
}
function p(u,
y,
v,
x){
if(typeof v=="object"&&v!==null&&v.type===Zs&&v.key===null&&(v=v.props.children),
typeof v=="object"&&v!==null){
switch(v.$$typeof){
case Cl:e:{
for(var E=v.key,
A=y;
A!==null;
){
if(A.key===E){
if(E=v.type,
E===Zs){
if(A.tag===7){
n(u,
A.sibling),
y=r(A,
v.props.children),
y.return=u,
u=y;
break e
}

}
else if(A.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===pr&&Mg(E)===A.type){
n(u,
A.sibling),
y=r(A,
v.props),
y.ref=da(u,
A,
v),
y.return=u,
u=y;
break e
}
n(u,
A);
break
}
else e(u,
A);
A=A.sibling
}
v.type===Zs?(y=vs(v.props.children,
u.mode,
x,
v.key),
y.return=u,
u=y):(x=Dc(v.type,
v.key,
v.props,
null,
u.mode,
x),
x.ref=da(u,
y,
v),
x.return=u,
u=x)
}
return o(u);
case Ks:e:{
for(A=v.key;
y!==null;
){
if(y.key===A)if(y.tag===4&&y.stateNode.containerInfo===v.containerInfo&&y.stateNode.implementation===v.implementation){
n(u,
y.sibling),
y=r(y,
v.children||[]),
y.return=u,
u=y;
break e
}
else{
n(u,
y);
break
}
else e(u,
y);
y=y.sibling
}
y=Ad(v,
u.mode,
x),
y.return=u,
u=y
}
return o(u);
case pr:return A=v._init,
p(u,
y,
A(v._payload),
x)
}
if(Ea(v))return _(u,
y,
v,
x);
if(oa(v))return g(u,
y,
v,
x);
Bl(u,
v)
}
return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,
y!==null&&y.tag===6?(n(u,
y.sibling),
y=r(y,
v),
y.return=u,
u=y):(n(u,
y),
y=Td(v,
u.mode,
x),
y.return=u,
u=y),
o(u)):n(u,
y)
}
return p
}
var Fo=oy(!0),
ay=oy(!1),
eu=jr(null),
tu=null,
so=null,
Pp=null;
function Dp(){
Pp=so=tu=null
}
function Lp(t){
var e=eu.current;
gt(eu),
t._currentValue=e
}
function Vf(t,
e,
n){
for(;
t!==null;
){
var i=t.alternate;
if((t.childLanes&e)!==e?(t.childLanes|=e,
i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),
t===n)break;
t=t.return
}

}
function vo(t,
e){
tu=t,
Pp=so=null,
t=t.dependencies,
t!==null&&t.firstContext!==null&&(t.lanes&e&&(gn=!0),
t.firstContext=null)
}
function Yn(t){
var e=t._currentValue;
if(Pp!==t)if(t={
context:t,
memoizedValue:e,
next:null
}
,
so===null){
if(tu===null)throw Error(ie(308));
so=t,
tu.dependencies={
lanes:0,
firstContext:t
}

}
else so=so.next=t;
return e
}
var ls=null;
function Ip(t){
ls===null?ls=[t]:ls.push(t)
}
function ly(t,
e,
n,
i){
var r=e.interleaved;
return r===null?(n.next=n,
Ip(e)):(n.next=r.next,
r.next=n),
e.interleaved=n,
$i(t,
i)
}
function $i(t,
e){
t.lanes|=e;
var n=t.alternate;
for(n!==null&&(n.lanes|=e),
n=t,
t=t.return;
t!==null;
)t.childLanes|=e,
n=t.alternate,
n!==null&&(n.childLanes|=e),
n=t,
t=t.return;
return n.tag===3?n.stateNode:null
}
var mr=!1;
function Np(t){
t.updateQueue={
baseState:t.memoizedState,
firstBaseUpdate:null,
lastBaseUpdate:null,
shared:{
pending:null,
interleaved:null,
lanes:0
}
,
effects:null
}

}
function cy(t,
e){
t=t.updateQueue,
e.updateQueue===t&&(e.updateQueue={
baseState:t.baseState,
firstBaseUpdate:t.firstBaseUpdate,
lastBaseUpdate:t.lastBaseUpdate,
shared:t.shared,
effects:t.effects
}
)
}
function Xi(t,
e){
return{
eventTime:t,
lane:e,
tag:0,
payload:null,
callback:null,
next:null
}

}
function Ir(t,
e,
n){
var i=t.updateQueue;
if(i===null)return null;
if(i=i.shared,
Qe&2){
var r=i.pending;
return r===null?e.next=e:(e.next=r.next,
r.next=e),
i.pending=e,
$i(t,
n)
}
return r=i.interleaved,
r===null?(e.next=e,
Ip(i)):(e.next=r.next,
r.next=e),
i.interleaved=e,
$i(t,
n)
}
function Tc(t,
e,
n){
if(e=e.updateQueue,
e!==null&&(e=e.shared,
(n&4194240)!==0)){
var i=e.lanes;
i&=t.pendingLanes,
n|=i,
e.lanes=n,
yp(t,
n)
}

}
function wg(t,
e){
var n=t.updateQueue,
i=t.alternate;
if(i!==null&&(i=i.updateQueue,
n===i)){
var r=null,
s=null;
if(n=n.firstBaseUpdate,
n!==null){
do{
var o={
eventTime:n.eventTime,
lane:n.lane,
tag:n.tag,
payload:n.payload,
callback:n.callback,
next:null
}
;
s===null?r=s=o:s=s.next=o,
n=n.next
}
while(n!==null);
s===null?r=s=e:s=s.next=e
}
else r=s=e;
n={
baseState:i.baseState,
firstBaseUpdate:r,
lastBaseUpdate:s,
shared:i.shared,
effects:i.effects
}
,
t.updateQueue=n;
return
}
t=n.lastBaseUpdate,
t===null?n.firstBaseUpdate=e:t.next=e,
n.lastBaseUpdate=e
}
function nu(t,
e,
n,
i){
var r=t.updateQueue;
mr=!1;
var s=r.firstBaseUpdate,
o=r.lastBaseUpdate,
a=r.shared.pending;
if(a!==null){
r.shared.pending=null;
var l=a,
c=l.next;
l.next=null,
o===null?s=c:o.next=c,
o=l;
var d=t.alternate;
d!==null&&(d=d.updateQueue,
a=d.lastBaseUpdate,
a!==o&&(a===null?d.firstBaseUpdate=c:a.next=c,
d.lastBaseUpdate=l))
}
if(s!==null){
var f=r.baseState;
o=0,
d=c=l=null,
a=s;
do{
var h=a.lane,
m=a.eventTime;
if((i&h)===h){
d!==null&&(d=d.next={
eventTime:m,
lane:0,
tag:a.tag,
payload:a.payload,
callback:a.callback,
next:null
}
);
e:{
var _=t,
g=a;
switch(h=e,
m=n,
g.tag){
case 1:if(_=g.payload,
typeof _=="function"){
f=_.call(m,
f,
h);
break e
}
f=_;
break e;
case 3:_.flags=_.flags&-65537|128;
case 0:if(_=g.payload,
h=typeof _=="function"?_.call(m,
f,
h):_,
h==null)break e;
f=wt({

}
,
f,
h);
break e;
case 2:mr=!0
}

}
a.callback!==null&&a.lane!==0&&(t.flags|=64,
h=r.effects,
h===null?r.effects=[a]:h.push(a))
}
else m={
eventTime:m,
lane:h,
tag:a.tag,
payload:a.payload,
callback:a.callback,
next:null
}
,
d===null?(c=d=m,
l=f):d=d.next=m,
o|=h;
if(a=a.next,
a===null){
if(a=r.shared.pending,
a===null)break;
h=a,
a=h.next,
h.next=null,
r.lastBaseUpdate=h,
r.shared.pending=null
}

}
while(!0);
if(d===null&&(l=f),
r.baseState=l,
r.firstBaseUpdate=c,
r.lastBaseUpdate=d,
e=r.shared.interleaved,
e!==null){
r=e;
do o|=r.lane,
r=r.next;
while(r!==e)
}
else s===null&&(r.shared.lanes=0);
Ss|=o,
t.lanes=o,
t.memoizedState=f
}

}
function Tg(t,
e,
n){
if(t=e.effects,
e.effects=null,
t!==null)for(e=0;
e<t.length;
e++){
var i=t[e],
r=i.callback;
if(r!==null){
if(i.callback=null,
i=n,
typeof r!="function")throw Error(ie(191,
r));
r.call(i)
}

}

}
var vl={

}
,
Ti=jr(vl),
Ka=jr(vl),
Za=jr(vl);
function cs(t){
if(t===vl)throw Error(ie(174));
return t
}
function Up(t,
e){
switch(ft(Za,
e),
ft(Ka,
t),
ft(Ti,
vl),
t=e.nodeType,
t){
case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Ef(null,
"");
break;
default:t=t===8?e.parentNode:e,
e=t.namespaceURI||null,
t=t.tagName,
e=Ef(e,
t)
}
gt(Ti),
ft(Ti,
e)
}
function ko(){
gt(Ti),
gt(Ka),
gt(Za)
}
function uy(t){
cs(Za.current);
var e=cs(Ti.current),
n=Ef(e,
t.type);
e!==n&&(ft(Ka,
t),
ft(Ti,
n))
}
function Op(t){
Ka.current===t&&(gt(Ti),
gt(Ka))
}
var Et=jr(0);
function iu(t){
for(var e=t;
e!==null;
){
if(e.tag===13){
var n=e.memoizedState;
if(n!==null&&(n=n.dehydrated,
n===null||n.data==="$?"||n.data==="$!"))return e
}
else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){
if(e.flags&128)return e
}
else if(e.child!==null){
e.child.return=e,
e=e.child;
continue
}
if(e===t)break;
for(;
e.sibling===null;
){
if(e.return===null||e.return===t)return null;
e=e.return
}
e.sibling.return=e.return,
e=e.sibling
}
return null
}
var yd=[];
function Fp(){
for(var t=0;
t<yd.length;
t++)yd[t]._workInProgressVersionPrimary=null;
yd.length=0
}
var Ac=nr.ReactCurrentDispatcher,
xd=nr.ReactCurrentBatchConfig,
xs=0,
Mt=null,
Nt=null,
Ht=null,
ru=!1,
La=!1,
Qa=0,
gw=0;
function Yt(){
throw Error(ie(321))
}
function kp(t,
e){
if(e===null)return!1;
for(var n=0;
n<e.length&&n<t.length;
n++)if(!ui(t[n],
e[n]))return!1;
return!0
}
function Bp(t,
e,
n,
i,
r,
s){
if(xs=s,
Mt=e,
e.memoizedState=null,
e.updateQueue=null,
e.lanes=0,
Ac.current=t===null||t.memoizedState===null?xw:Sw,
t=n(i,
r),
La){
s=0;
do{
if(La=!1,
Qa=0,
25<=s)throw Error(ie(301));
s+=1,
Ht=Nt=null,
e.updateQueue=null,
Ac.current=Ew,
t=n(i,
r)
}
while(La)
}
if(Ac.current=su,
e=Nt!==null&&Nt.next!==null,
xs=0,
Ht=Nt=Mt=null,
ru=!1,
e)throw Error(ie(300));
return t
}
function zp(){
var t=Qa!==0;
return Qa=0,
t
}
function gi(){
var t={
memoizedState:null,
baseState:null,
baseQueue:null,
queue:null,
next:null
}
;
return Ht===null?Mt.memoizedState=Ht=t:Ht=Ht.next=t,
Ht
}
function qn(){
if(Nt===null){
var t=Mt.alternate;
t=t!==null?t.memoizedState:null
}
else t=Nt.next;
var e=Ht===null?Mt.memoizedState:Ht.next;
if(e!==null)Ht=e,
Nt=t;
else{
if(t===null)throw Error(ie(310));
Nt=t,
t={
memoizedState:Nt.memoizedState,
baseState:Nt.baseState,
baseQueue:Nt.baseQueue,
queue:Nt.queue,
next:null
}
,
Ht===null?Mt.memoizedState=Ht=t:Ht=Ht.next=t
}
return Ht
}
function Ja(t,
e){
return typeof e=="function"?e(t):e
}
function Sd(t){
var e=qn(),
n=e.queue;
if(n===null)throw Error(ie(311));
n.lastRenderedReducer=t;
var i=Nt,
r=i.baseQueue,
s=n.pending;
if(s!==null){
if(r!==null){
var o=r.next;
r.next=s.next,
s.next=o
}
i.baseQueue=r=s,
n.pending=null
}
if(r!==null){
s=r.next,
i=i.baseState;
var a=o=null,
l=null,
c=s;
do{
var d=c.lane;
if((xs&d)===d)l!==null&&(l=l.next={
lane:0,
action:c.action,
hasEagerState:c.hasEagerState,
eagerState:c.eagerState,
next:null
}
),
i=c.hasEagerState?c.eagerState:t(i,
c.action);
else{
var f={
lane:d,
action:c.action,
hasEagerState:c.hasEagerState,
eagerState:c.eagerState,
next:null
}
;
l===null?(a=l=f,
o=i):l=l.next=f,
Mt.lanes|=d,
Ss|=d
}
c=c.next
}
while(c!==null&&c!==s);
l===null?o=i:l.next=a,
ui(i,
e.memoizedState)||(gn=!0),
e.memoizedState=i,
e.baseState=o,
e.baseQueue=l,
n.lastRenderedState=i
}
if(t=n.interleaved,
t!==null){
r=t;
do s=r.lane,
Mt.lanes|=s,
Ss|=s,
r=r.next;
while(r!==t)
}
else r===null&&(n.lanes=0);
return[e.memoizedState,
n.dispatch]
}
function Ed(t){
var e=qn(),
n=e.queue;
if(n===null)throw Error(ie(311));
n.lastRenderedReducer=t;
var i=n.dispatch,
r=n.pending,
s=e.memoizedState;
if(r!==null){
n.pending=null;
var o=r=r.next;
do s=t(s,
o.action),
o=o.next;
while(o!==r);
ui(s,
e.memoizedState)||(gn=!0),
e.memoizedState=s,
e.baseQueue===null&&(e.baseState=s),
n.lastRenderedState=s
}
return[s,
i]
}
function dy(){

}
function fy(t,
e){
var n=Mt,
i=qn(),
r=e(),
s=!ui(i.memoizedState,
r);
if(s&&(i.memoizedState=r,
gn=!0),
i=i.queue,
Hp(my.bind(null,
n,
i,
t),
[t]),
i.getSnapshot!==e||s||Ht!==null&&Ht.memoizedState.tag&1){
if(n.flags|=2048,
el(9,
py.bind(null,
n,
i,
r,
e),
void 0,
null),
Vt===null)throw Error(ie(349));
xs&30||hy(n,
e,
r)
}
return r
}
function hy(t,
e,
n){
t.flags|=16384,
t={
getSnapshot:e,
value:n
}
,
e=Mt.updateQueue,
e===null?(e={
lastEffect:null,
stores:null
}
,
Mt.updateQueue=e,
e.stores=[t]):(n=e.stores,
n===null?e.stores=[t]:n.push(t))
}
function py(t,
e,
n,
i){
e.value=n,
e.getSnapshot=i,
gy(e)&&vy(t)
}
function my(t,
e,
n){
return n(function(){
gy(e)&&vy(t)
}
)
}
function gy(t){
var e=t.getSnapshot;
t=t.value;
try{
var n=e();
return!ui(t,
n)
}
catch{
return!0
}

}
function vy(t){
var e=$i(t,
1);
e!==null&&ai(e,
t,
1,
-1)
}
function Ag(t){
var e=gi();
return typeof t=="function"&&(t=t()),
e.memoizedState=e.baseState=t,
t={
pending:null,
interleaved:null,
lanes:0,
dispatch:null,
lastRenderedReducer:Ja,
lastRenderedState:t
}
,
e.queue=t,
t=t.dispatch=yw.bind(null,
Mt,
t),
[e.memoizedState,
t]
}
function el(t,
e,
n,
i){
return t={
tag:t,
create:e,
destroy:n,
deps:i,
next:null
}
,
e=Mt.updateQueue,
e===null?(e={
lastEffect:null,
stores:null
}
,
Mt.updateQueue=e,
e.lastEffect=t.next=t):(n=e.lastEffect,
n===null?e.lastEffect=t.next=t:(i=n.next,
n.next=t,
t.next=i,
e.lastEffect=t)),
t
}
function _y(){
return qn().memoizedState
}
function bc(t,
e,
n,
i){
var r=gi();
Mt.flags|=t,
r.memoizedState=el(1|e,
n,
void 0,
i===void 0?null:i)
}
function Cu(t,
e,
n,
i){
var r=qn();
i=i===void 0?null:i;
var s=void 0;
if(Nt!==null){
var o=Nt.memoizedState;
if(s=o.destroy,
i!==null&&kp(i,
o.deps)){
r.memoizedState=el(e,
n,
s,
i);
return
}

}
Mt.flags|=t,
r.memoizedState=el(1|e,
n,
s,
i)
}
function bg(t,
e){
return bc(8390656,
8,
t,
e)
}
function Hp(t,
e){
return Cu(2048,
8,
t,
e)
}
function yy(t,
e){
return Cu(4,
2,
t,
e)
}
function xy(t,
e){
return Cu(4,
4,
t,
e)
}
function Sy(t,
e){
if(typeof e=="function")return t=t(),
e(t),
function(){
e(null)
}
;
if(e!=null)return t=t(),
e.current=t,
function(){
e.current=null
}

}
function Ey(t,
e,
n){
return n=n!=null?n.concat([t]):null,
Cu(4,
4,
Sy.bind(null,
e,
t),
n)
}
function Vp(){

}
function My(t,
e){
var n=qn();
e=e===void 0?null:e;
var i=n.memoizedState;
return i!==null&&e!==null&&kp(e,
i[1])?i[0]:(n.memoizedState=[t,
e],
t)
}
function wy(t,
e){
var n=qn();
e=e===void 0?null:e;
var i=n.memoizedState;
return i!==null&&e!==null&&kp(e,
i[1])?i[0]:(t=t(),
n.memoizedState=[t,
e],
t)
}
function Ty(t,
e,
n){
return xs&21?(ui(n,
e)||(n=P0(),
Mt.lanes|=n,
Ss|=n,
t.baseState=!0),
e):(t.baseState&&(t.baseState=!1,
gn=!0),
t.memoizedState=n)
}
function vw(t,
e){
var n=st;
st=n!==0&&4>n?n:4,
t(!0);
var i=xd.transition;
xd.transition={

}
;
try{
t(!1),
e()
}
finally{
st=n,
xd.transition=i
}

}
function Ay(){
return qn().memoizedState
}
function _w(t,
e,
n){
var i=Ur(t);
if(n={
lane:i,
action:n,
hasEagerState:!1,
eagerState:null,
next:null
}
,
by(t))Cy(e,
n);
else if(n=ly(t,
e,
n,
i),
n!==null){
var r=cn();
ai(n,
t,
i,
r),
Ry(n,
e,
i)
}

}
function yw(t,
e,
n){
var i=Ur(t),
r={
lane:i,
action:n,
hasEagerState:!1,
eagerState:null,
next:null
}
;
if(by(t))Cy(e,
r);
else{
var s=t.alternate;
if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,
s!==null))try{
var o=e.lastRenderedState,
a=s(o,
n);
if(r.hasEagerState=!0,
r.eagerState=a,
ui(a,
o)){
var l=e.interleaved;
l===null?(r.next=r,
Ip(e)):(r.next=l.next,
l.next=r),
e.interleaved=r;
return
}

}
catch{

}
finally{

}
n=ly(t,
e,
r,
i),
n!==null&&(r=cn(),
ai(n,
t,
i,
r),
Ry(n,
e,
i))
}

}
function by(t){
var e=t.alternate;
return t===Mt||e!==null&&e===Mt
}
function Cy(t,
e){
La=ru=!0;
var n=t.pending;
n===null?e.next=e:(e.next=n.next,
n.next=e),
t.pending=e
}
function Ry(t,
e,
n){
if(n&4194240){
var i=e.lanes;
i&=t.pendingLanes,
n|=i,
e.lanes=n,
yp(t,
n)
}

}
var su={
readContext:Yn,
useCallback:Yt,
useContext:Yt,
useEffect:Yt,
useImperativeHandle:Yt,
useInsertionEffect:Yt,
useLayoutEffect:Yt,
useMemo:Yt,
useReducer:Yt,
useRef:Yt,
useState:Yt,
useDebugValue:Yt,
useDeferredValue:Yt,
useTransition:Yt,
useMutableSource:Yt,
useSyncExternalStore:Yt,
useId:Yt,
unstable_isNewReconciler:!1
}
,
xw={
readContext:Yn,
useCallback:function(t,
e){
return gi().memoizedState=[t,
e===void 0?null:e],
t
}
,
useContext:Yn,
useEffect:bg,
useImperativeHandle:function(t,
e,
n){
return n=n!=null?n.concat([t]):null,
bc(4194308,
4,
Sy.bind(null,
e,
t),
n)
}
,
useLayoutEffect:function(t,
e){
return bc(4194308,
4,
t,
e)
}
,
useInsertionEffect:function(t,
e){
return bc(4,
2,
t,
e)
}
,
useMemo:function(t,
e){
var n=gi();
return e=e===void 0?null:e,
t=t(),
n.memoizedState=[t,
e],
t
}
,
useReducer:function(t,
e,
n){
var i=gi();
return e=n!==void 0?n(e):e,
i.memoizedState=i.baseState=e,
t={
pending:null,
interleaved:null,
lanes:0,
dispatch:null,
lastRenderedReducer:t,
lastRenderedState:e
}
,
i.queue=t,
t=t.dispatch=_w.bind(null,
Mt,
t),
[i.memoizedState,
t]
}
,
useRef:function(t){
var e=gi();
return t={
current:t
}
,
e.memoizedState=t
}
,
useState:Ag,
useDebugValue:Vp,
useDeferredValue:function(t){
return gi().memoizedState=t
}
,
useTransition:function(){
var t=Ag(!1),
e=t[0];
return t=vw.bind(null,
t[1]),
gi().memoizedState=t,
[e,
t]
}
,
useMutableSource:function(){

}
,
useSyncExternalStore:function(t,
e,
n){
var i=Mt,
r=gi();
if(_t){
if(n===void 0)throw Error(ie(407));
n=n()
}
else{
if(n=e(),
Vt===null)throw Error(ie(349));
xs&30||hy(i,
e,
n)
}
r.memoizedState=n;
var s={
value:n,
getSnapshot:e
}
;
return r.queue=s,
bg(my.bind(null,
i,
s,
t),
[t]),
i.flags|=2048,
el(9,
py.bind(null,
i,
s,
n,
e),
void 0,
null),
n
}
,
useId:function(){
var t=gi(),
e=Vt.identifierPrefix;
if(_t){
var n=Gi,
i=Vi;
n=(i&~(1<<32-oi(i)-1)).toString(32)+n,
e=":"+e+"R"+n,
n=Qa++,
0<n&&(e+="H"+n.toString(32)),
e+=":"
}
else n=gw++,
e=":"+e+"r"+n.toString(32)+":";
return t.memoizedState=e
}
,
unstable_isNewReconciler:!1
}
,
Sw={
readContext:Yn,
useCallback:My,
useContext:Yn,
useEffect:Hp,
useImperativeHandle:Ey,
useInsertionEffect:yy,
useLayoutEffect:xy,
useMemo:wy,
useReducer:Sd,
useRef:_y,
useState:function(){
return Sd(Ja)
}
,
useDebugValue:Vp,
useDeferredValue:function(t){
var e=qn();
return Ty(e,
Nt.memoizedState,
t)
}
,
useTransition:function(){
var t=Sd(Ja)[0],
e=qn().memoizedState;
return[t,
e]
}
,
useMutableSource:dy,
useSyncExternalStore:fy,
useId:Ay,
unstable_isNewReconciler:!1
}
,
Ew={
readContext:Yn,
useCallback:My,
useContext:Yn,
useEffect:Hp,
useImperativeHandle:Ey,
useInsertionEffect:yy,
useLayoutEffect:xy,
useMemo:wy,
useReducer:Ed,
useRef:_y,
useState:function(){
return Ed(Ja)
}
,
useDebugValue:Vp,
useDeferredValue:function(t){
var e=qn();
return Nt===null?e.memoizedState=t:Ty(e,
Nt.memoizedState,
t)
}
,
useTransition:function(){
var t=Ed(Ja)[0],
e=qn().memoizedState;
return[t,
e]
}
,
useMutableSource:dy,
useSyncExternalStore:fy,
useId:Ay,
unstable_isNewReconciler:!1
}
;
function Jn(t,
e){
if(t&&t.defaultProps){
e=wt({

}
,
e),
t=t.defaultProps;
for(var n in t)e[n]===void 0&&(e[n]=t[n]);
return e
}
return e
}
function Gf(t,
e,
n,
i){
e=t.memoizedState,
n=n(i,
e),
n=n==null?e:wt({

}
,
e,
n),
t.memoizedState=n,
t.lanes===0&&(t.updateQueue.baseState=n)
}
var Ru={
isMounted:function(t){
return(t=t._reactInternals)?Rs(t)===t:!1
}
,
enqueueSetState:function(t,
e,
n){
t=t._reactInternals;
var i=cn(),
r=Ur(t),
s=Xi(i,
r);
s.payload=e,
n!=null&&(s.callback=n),
e=Ir(t,
s,
r),
e!==null&&(ai(e,
t,
r,
i),
Tc(e,
t,
r))
}
,
enqueueReplaceState:function(t,
e,
n){
t=t._reactInternals;
var i=cn(),
r=Ur(t),
s=Xi(i,
r);
s.tag=1,
s.payload=e,
n!=null&&(s.callback=n),
e=Ir(t,
s,
r),
e!==null&&(ai(e,
t,
r,
i),
Tc(e,
t,
r))
}
,
enqueueForceUpdate:function(t,
e){
t=t._reactInternals;
var n=cn(),
i=Ur(t),
r=Xi(n,
i);
r.tag=2,
e!=null&&(r.callback=e),
e=Ir(t,
r,
i),
e!==null&&(ai(e,
t,
i,
n),
Tc(e,
t,
i))
}

}
;
function Cg(t,
e,
n,
i,
r,
s,
o){
return t=t.stateNode,
typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,
s,
o):e.prototype&&e.prototype.isPureReactComponent?!ja(n,
i)||!ja(r,
s):!0
}
function Py(t,
e,
n){
var i=!1,
r=zr,
s=e.contextType;
return typeof s=="object"&&s!==null?s=Yn(s):(r=_n(e)?_s:tn.current,
i=e.contextTypes,
s=(i=i!=null)?Uo(t,
r):zr),
e=new e(n,
s),
t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,
e.updater=Ru,
t.stateNode=e,
e._reactInternals=t,
i&&(t=t.stateNode,
t.__reactInternalMemoizedUnmaskedChildContext=r,
t.__reactInternalMemoizedMaskedChildContext=s),
e
}
function Rg(t,
e,
n,
i){
t=e.state,
typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,
i),
typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,
i),
e.state!==t&&Ru.enqueueReplaceState(e,
e.state,
null)
}
function Wf(t,
e,
n,
i){
var r=t.stateNode;
r.props=n,
r.state=t.memoizedState,
r.refs={

}
,
Np(t);
var s=e.contextType;
typeof s=="object"&&s!==null?r.context=Yn(s):(s=_n(e)?_s:tn.current,
r.context=Uo(t,
s)),
r.state=t.memoizedState,
s=e.getDerivedStateFromProps,
typeof s=="function"&&(Gf(t,
e,
s,
n),
r.state=t.memoizedState),
typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,
typeof r.componentWillMount=="function"&&r.componentWillMount(),
typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),
e!==r.state&&Ru.enqueueReplaceState(r,
r.state,
null),
nu(t,
n,
r,
i),
r.state=t.memoizedState),
typeof r.componentDidMount=="function"&&(t.flags|=4194308)
}
function Bo(t,
e){
try{
var n="",
i=e;
do n+=KE(i),
i=i.return;
while(i);
var r=n
}
catch(s){
r=`
Error generating stack: `+s.message+`
`+s.stack
}
return{
value:t,
source:e,
stack:r,
digest:null
}

}
function Md(t,
e,
n){
return{
value:t,
source:null,
stack:n??null,
digest:e??null
}

}
function Xf(t,
e){
try{
console.error(e.value)
}
catch(n){
setTimeout(function(){
throw n
}
)
}

}
var Mw=typeof WeakMap=="function"?WeakMap:Map;
function Dy(t,
e,
n){
n=Xi(-1,
n),
n.tag=3,
n.payload={
element:null
}
;
var i=e.value;
return n.callback=function(){
au||(au=!0,
th=i),
Xf(t,
e)
}
,
n
}
function Ly(t,
e,
n){
n=Xi(-1,
n),
n.tag=3;
var i=t.type.getDerivedStateFromError;
if(typeof i=="function"){
var r=e.value;
n.payload=function(){
return i(r)
}
,
n.callback=function(){
Xf(t,
e)
}

}
var s=t.stateNode;
return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){
Xf(t,
e),
typeof i!="function"&&(Nr===null?Nr=new Set([this]):Nr.add(this));
var o=e.stack;
this.componentDidCatch(e.value,
{
componentStack:o!==null?o:""
}
)
}
),
n
}
function Pg(t,
e,
n){
var i=t.pingCache;
if(i===null){
i=t.pingCache=new Mw;
var r=new Set;
i.set(e,
r)
}
else r=i.get(e),
r===void 0&&(r=new Set,
i.set(e,
r));
r.has(n)||(r.add(n),
t=Fw.bind(null,
t,
e,
n),
e.then(t,
t))
}
function Dg(t){
do{
var e;
if((e=t.tag===13)&&(e=t.memoizedState,
e=e!==null?e.dehydrated!==null:!0),
e)return t;
t=t.return
}
while(t!==null);
return null
}
function Lg(t,
e,
n,
i,
r){
return t.mode&1?(t.flags|=65536,
t.lanes=r,
t):(t===e?t.flags|=65536:(t.flags|=128,
n.flags|=131072,
n.flags&=-52805,
n.tag===1&&(n.alternate===null?n.tag=17:(e=Xi(-1,
1),
e.tag=2,
Ir(n,
e,
1))),
n.lanes|=1),
t)
}
var ww=nr.ReactCurrentOwner,
gn=!1;
function an(t,
e,
n,
i){
e.child=t===null?ay(e,
null,
n,
i):Fo(e,
t.child,
n,
i)
}
function Ig(t,
e,
n,
i,
r){
n=n.render;
var s=e.ref;
return vo(e,
r),
i=Bp(t,
e,
n,
i,
s,
r),
n=zp(),
t!==null&&!gn?(e.updateQueue=t.updateQueue,
e.flags&=-2053,
t.lanes&=~r,
Ki(t,
e,
r)):(_t&&n&&bp(e),
e.flags|=1,
an(t,
e,
i,
r),
e.child)
}
function Ng(t,
e,
n,
i,
r){
if(t===null){
var s=n.type;
return typeof s=="function"&&!Kp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,
e.type=s,
Iy(t,
e,
s,
i,
r)):(t=Dc(n.type,
null,
i,
e,
e.mode,
r),
t.ref=e.ref,
t.return=e,
e.child=t)
}
if(s=t.child,
!(t.lanes&r)){
var o=s.memoizedProps;
if(n=n.compare,
n=n!==null?n:ja,
n(o,
i)&&t.ref===e.ref)return Ki(t,
e,
r)
}
return e.flags|=1,
t=Or(s,
i),
t.ref=e.ref,
t.return=e,
e.child=t
}
function Iy(t,
e,
n,
i,
r){
if(t!==null){
var s=t.memoizedProps;
if(ja(s,
i)&&t.ref===e.ref)if(gn=!1,
e.pendingProps=i=s,
(t.lanes&r)!==0)t.flags&131072&&(gn=!0);
else return e.lanes=t.lanes,
Ki(t,
e,
r)
}
return jf(t,
e,
n,
i,
r)
}
function Ny(t,
e,
n){
var i=e.pendingProps,
r=i.children,
s=t!==null?t.memoizedState:null;
if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={
baseLanes:0,
cachePool:null,
transitions:null
}
,
ft(ao,
bn),
bn|=n;
else{
if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,
e.lanes=e.childLanes=1073741824,
e.memoizedState={
baseLanes:t,
cachePool:null,
transitions:null
}
,
e.updateQueue=null,
ft(ao,
bn),
bn|=t,
null;
e.memoizedState={
baseLanes:0,
cachePool:null,
transitions:null
}
,
i=s!==null?s.baseLanes:n,
ft(ao,
bn),
bn|=i
}
else s!==null?(i=s.baseLanes|n,
e.memoizedState=null):i=n,
ft(ao,
bn),
bn|=i;
return an(t,
e,
r,
n),
e.child
}
function Uy(t,
e){
var n=e.ref;
(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,
e.flags|=2097152)
}
function jf(t,
e,
n,
i,
r){
var s=_n(n)?_s:tn.current;
return s=Uo(e,
s),
vo(e,
r),
n=Bp(t,
e,
n,
i,
s,
r),
i=zp(),
t!==null&&!gn?(e.updateQueue=t.updateQueue,
e.flags&=-2053,
t.lanes&=~r,
Ki(t,
e,
r)):(_t&&i&&bp(e),
e.flags|=1,
an(t,
e,
n,
r),
e.child)
}
function Ug(t,
e,
n,
i,
r){
if(_n(n)){
var s=!0;
Zc(e)
}
else s=!1;
if(vo(e,
r),
e.stateNode===null)Cc(t,
e),
Py(e,
n,
i),
Wf(e,
n,
i,
r),
i=!0;
else if(t===null){
var o=e.stateNode,
a=e.memoizedProps;
o.props=a;
var l=o.context,
c=n.contextType;
typeof c=="object"&&c!==null?c=Yn(c):(c=_n(n)?_s:tn.current,
c=Uo(e,
c));
var d=n.getDerivedStateFromProps,
f=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";
f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Rg(e,
o,
i,
c),
mr=!1;
var h=e.memoizedState;
o.state=h,
nu(e,
i,
o,
r),
l=e.memoizedState,
a!==i||h!==l||vn.current||mr?(typeof d=="function"&&(Gf(e,
n,
d,
i),
l=e.memoizedState),
(a=mr||Cg(e,
n,
a,
i,
h,
l,
c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),
typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),
typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),
e.memoizedProps=i,
e.memoizedState=l),
o.props=i,
o.state=l,
o.context=c,
i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),
i=!1)
}
else{
o=e.stateNode,
cy(t,
e),
a=e.memoizedProps,
c=e.type===e.elementType?a:Jn(e.type,
a),
o.props=c,
f=e.pendingProps,
h=o.context,
l=n.contextType,
typeof l=="object"&&l!==null?l=Yn(l):(l=_n(n)?_s:tn.current,
l=Uo(e,
l));
var m=n.getDerivedStateFromProps;
(d=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&Rg(e,
o,
i,
l),
mr=!1,
h=e.memoizedState,
o.state=h,
nu(e,
i,
o,
r);
var _=e.memoizedState;
a!==f||h!==_||vn.current||mr?(typeof m=="function"&&(Gf(e,
n,
m,
i),
_=e.memoizedState),
(c=mr||Cg(e,
n,
c,
i,
h,
_,
l)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,
_,
l),
typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,
_,
l)),
typeof o.componentDidUpdate=="function"&&(e.flags|=4),
typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),
typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),
e.memoizedProps=i,
e.memoizedState=_),
o.props=i,
o.state=_,
o.context=l,
i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),
typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),
i=!1)
}
return Yf(t,
e,
n,
i,
s,
r)
}
function Yf(t,
e,
n,
i,
r,
s){
Uy(t,
e);
var o=(e.flags&128)!==0;
if(!i&&!o)return r&&xg(e,
n,
!1),
Ki(t,
e,
s);
i=e.stateNode,
ww.current=e;
var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();
return e.flags|=1,
t!==null&&o?(e.child=Fo(e,
t.child,
null,
s),
e.child=Fo(e,
null,
a,
s)):an(t,
e,
a,
s),
e.memoizedState=i.state,
r&&xg(e,
n,
!0),
e.child
}
function Oy(t){
var e=t.stateNode;
e.pendingContext?yg(t,
e.pendingContext,
e.pendingContext!==e.context):e.context&&yg(t,
e.context,
!1),
Up(t,
e.containerInfo)
}
function Og(t,
e,
n,
i,
r){
return Oo(),
Rp(r),
e.flags|=256,
an(t,
e,
n,
i),
e.child
}
var qf={
dehydrated:null,
treeContext:null,
retryLane:0
}
;
function $f(t){
return{
baseLanes:t,
cachePool:null,
transitions:null
}

}
function Fy(t,
e,
n){
var i=e.pendingProps,
r=Et.current,
s=!1,
o=(e.flags&128)!==0,
a;
if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),
a?(s=!0,
e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),
ft(Et,
r&1),
t===null)return Hf(e),
t=e.memoizedState,
t!==null&&(t=t.dehydrated,
t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,
null):(o=i.children,
t=i.fallback,
s?(i=e.mode,
s=e.child,
o={
mode:"hidden",
children:o
}
,
!(i&1)&&s!==null?(s.childLanes=0,
s.pendingProps=o):s=Lu(o,
i,
0,
null),
t=vs(t,
i,
n,
null),
s.return=e,
t.return=e,
s.sibling=t,
e.child=s,
e.child.memoizedState=$f(n),
e.memoizedState=qf,
t):Gp(e,
o));
if(r=t.memoizedState,
r!==null&&(a=r.dehydrated,
a!==null))return Tw(t,
e,
o,
i,
a,
r,
n);
if(s){
s=i.fallback,
o=e.mode,
r=t.child,
a=r.sibling;
var l={
mode:"hidden",
children:i.children
}
;
return!(o&1)&&e.child!==r?(i=e.child,
i.childLanes=0,
i.pendingProps=l,
e.deletions=null):(i=Or(r,
l),
i.subtreeFlags=r.subtreeFlags&14680064),
a!==null?s=Or(a,
s):(s=vs(s,
o,
n,
null),
s.flags|=2),
s.return=e,
i.return=e,
i.sibling=s,
e.child=i,
i=s,
s=e.child,
o=t.child.memoizedState,
o=o===null?$f(n):{
baseLanes:o.baseLanes|n,
cachePool:null,
transitions:o.transitions
}
,
s.memoizedState=o,
s.childLanes=t.childLanes&~n,
e.memoizedState=qf,
i
}
return s=t.child,
t=s.sibling,
i=Or(s,
{
mode:"visible",
children:i.children
}
),
!(e.mode&1)&&(i.lanes=n),
i.return=e,
i.sibling=null,
t!==null&&(n=e.deletions,
n===null?(e.deletions=[t],
e.flags|=16):n.push(t)),
e.child=i,
e.memoizedState=null,
i
}
function Gp(t,
e){
return e=Lu({
mode:"visible",
children:e
}
,
t.mode,
0,
null),
e.return=t,
t.child=e
}
function zl(t,
e,
n,
i){
return i!==null&&Rp(i),
Fo(e,
t.child,
null,
n),
t=Gp(e,
e.pendingProps.children),
t.flags|=2,
e.memoizedState=null,
t
}
function Tw(t,
e,
n,
i,
r,
s,
o){
if(n)return e.flags&256?(e.flags&=-257,
i=Md(Error(ie(422))),
zl(t,
e,
o,
i)):e.memoizedState!==null?(e.child=t.child,
e.flags|=128,
null):(s=i.fallback,
r=e.mode,
i=Lu({
mode:"visible",
children:i.children
}
,
r,
0,
null),
s=vs(s,
r,
o,
null),
s.flags|=2,
i.return=e,
s.return=e,
i.sibling=s,
e.child=i,
e.mode&1&&Fo(e,
t.child,
null,
o),
e.child.memoizedState=$f(o),
e.memoizedState=qf,
s);
if(!(e.mode&1))return zl(t,
e,
o,
null);
if(r.data==="$!"){
if(i=r.nextSibling&&r.nextSibling.dataset,
i)var a=i.dgst;
return i=a,
s=Error(ie(419)),
i=Md(s,
i,
void 0),
zl(t,
e,
o,
i)
}
if(a=(o&t.childLanes)!==0,
gn||a){
if(i=Vt,
i!==null){
switch(o&-o){
case 4:r=2;
break;
case 16:r=8;
break;
case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;
break;
case 536870912:r=268435456;
break;
default:r=0
}
r=r&(i.suspendedLanes|o)?0:r,
r!==0&&r!==s.retryLane&&(s.retryLane=r,
$i(t,
r),
ai(i,
t,
r,
-1))
}
return $p(),
i=Md(Error(ie(421))),
zl(t,
e,
o,
i)
}
return r.data==="$?"?(e.flags|=128,
e.child=t.child,
e=kw.bind(null,
t),
r._reactRetry=e,
null):(t=s.treeContext,
Pn=Lr(r.nextSibling),
Dn=e,
_t=!0,
ii=null,
t!==null&&(Vn[Gn++]=Vi,
Vn[Gn++]=Gi,
Vn[Gn++]=ys,
Vi=t.id,
Gi=t.overflow,
ys=e),
e=Gp(e,
i.children),
e.flags|=4096,
e)
}
function Fg(t,
e,
n){
t.lanes|=e;
var i=t.alternate;
i!==null&&(i.lanes|=e),
Vf(t.return,
e,
n)
}
function wd(t,
e,
n,
i,
r){
var s=t.memoizedState;
s===null?t.memoizedState={
isBackwards:e,
rendering:null,
renderingStartTime:0,
last:i,
tail:n,
tailMode:r
}
:(s.isBackwards=e,
s.rendering=null,
s.renderingStartTime=0,
s.last=i,
s.tail=n,
s.tailMode=r)
}
function ky(t,
e,
n){
var i=e.pendingProps,
r=i.revealOrder,
s=i.tail;
if(an(t,
e,
i.children,
n),
i=Et.current,
i&2)i=i&1|2,
e.flags|=128;
else{
if(t!==null&&t.flags&128)e:for(t=e.child;
t!==null;
){
if(t.tag===13)t.memoizedState!==null&&Fg(t,
n,
e);
else if(t.tag===19)Fg(t,
n,
e);
else if(t.child!==null){
t.child.return=t,
t=t.child;
continue
}
if(t===e)break e;
for(;
t.sibling===null;
){
if(t.return===null||t.return===e)break e;
t=t.return
}
t.sibling.return=t.return,
t=t.sibling
}
i&=1
}
if(ft(Et,
i),
!(e.mode&1))e.memoizedState=null;
else switch(r){
case"forwards":for(n=e.child,
r=null;
n!==null;
)t=n.alternate,
t!==null&&iu(t)===null&&(r=n),
n=n.sibling;
n=r,
n===null?(r=e.child,
e.child=null):(r=n.sibling,
n.sibling=null),
wd(e,
!1,
r,
n,
s);
break;
case"backwards":for(n=null,
r=e.child,
e.child=null;
r!==null;
){
if(t=r.alternate,
t!==null&&iu(t)===null){
e.child=r;
break
}
t=r.sibling,
r.sibling=n,
n=r,
r=t
}
wd(e,
!0,
n,
null,
s);
break;
case"together":wd(e,
!1,
null,
null,
void 0);
break;
default:e.memoizedState=null
}
return e.child
}
function Cc(t,
e){
!(e.mode&1)&&t!==null&&(t.alternate=null,
e.alternate=null,
e.flags|=2)
}
function Ki(t,
e,
n){
if(t!==null&&(e.dependencies=t.dependencies),
Ss|=e.lanes,
!(n&e.childLanes))return null;
if(t!==null&&e.child!==t.child)throw Error(ie(153));
if(e.child!==null){
for(t=e.child,
n=Or(t,
t.pendingProps),
e.child=n,
n.return=e;
t.sibling!==null;
)t=t.sibling,
n=n.sibling=Or(t,
t.pendingProps),
n.return=e;
n.sibling=null
}
return e.child
}
function Aw(t,
e,
n){
switch(e.tag){
case 3:Oy(e),
Oo();
break;
case 5:uy(e);
break;
case 1:_n(e.type)&&Zc(e);
break;
case 4:Up(e,
e.stateNode.containerInfo);
break;
case 10:var i=e.type._context,
r=e.memoizedProps.value;
ft(eu,
i._currentValue),
i._currentValue=r;
break;
case 13:if(i=e.memoizedState,
i!==null)return i.dehydrated!==null?(ft(Et,
Et.current&1),
e.flags|=128,
null):n&e.child.childLanes?Fy(t,
e,
n):(ft(Et,
Et.current&1),
t=Ki(t,
e,
n),
t!==null?t.sibling:null);
ft(Et,
Et.current&1);
break;
case 19:if(i=(n&e.childLanes)!==0,
t.flags&128){
if(i)return ky(t,
e,
n);
e.flags|=128
}
if(r=e.memoizedState,
r!==null&&(r.rendering=null,
r.tail=null,
r.lastEffect=null),
ft(Et,
Et.current),
i)break;
return null;
case 22:case 23:return e.lanes=0,
Ny(t,
e,
n)
}
return Ki(t,
e,
n)
}
var By,
Kf,
zy,
Hy;
By=function(t,
e){
for(var n=e.child;
n!==null;
){
if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);
else if(n.tag!==4&&n.child!==null){
n.child.return=n,
n=n.child;
continue
}
if(n===e)break;
for(;
n.sibling===null;
){
if(n.return===null||n.return===e)return;
n=n.return
}
n.sibling.return=n.return,
n=n.sibling
}

}
;
Kf=function(){

}
;
zy=function(t,
e,
n,
i){
var r=t.memoizedProps;
if(r!==i){
t=e.stateNode,
cs(Ti.current);
var s=null;
switch(n){
case"input":r=_f(t,
r),
i=_f(t,
i),
s=[];
break;
case"select":r=wt({

}
,
r,
{
value:void 0
}
),
i=wt({

}
,
i,
{
value:void 0
}
),
s=[];
break;
case"textarea":r=Sf(t,
r),
i=Sf(t,
i),
s=[];
break;
default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=$c)
}
Mf(n,
i);
var o;
n=null;
for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){
var a=r[c];
for(o in a)a.hasOwnProperty(o)&&(n||(n={

}
),
n[o]="")
}
else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ba.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,
null));
for(c in i){
var l=i[c];
if(a=r!=null?r[c]:void 0,
i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){
for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={

}
),
n[o]="");
for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={

}
),
n[o]=l[o])
}
else n||(s||(s=[]),
s.push(c,
n)),
n=l;
else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,
a=a?a.__html:void 0,
l!=null&&a!==l&&(s=s||[]).push(c,
l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,
""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ba.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&mt("scroll",
t),
s||a===l||(s=[])):(s=s||[]).push(c,
l))
}
n&&(s=s||[]).push("style",
n);
var c=s;
(e.updateQueue=c)&&(e.flags|=4)
}

}
;
Hy=function(t,
e,
n,
i){
n!==i&&(e.flags|=4)
}
;
function fa(t,
e){
if(!_t)switch(t.tailMode){
case"hidden":e=t.tail;
for(var n=null;
e!==null;
)e.alternate!==null&&(n=e),
e=e.sibling;
n===null?t.tail=null:n.sibling=null;
break;
case"collapsed":n=t.tail;
for(var i=null;
n!==null;
)n.alternate!==null&&(i=n),
n=n.sibling;
i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null
}

}
function qt(t){
var e=t.alternate!==null&&t.alternate.child===t.child,
n=0,
i=0;
if(e)for(var r=t.child;
r!==null;
)n|=r.lanes|r.childLanes,
i|=r.subtreeFlags&14680064,
i|=r.flags&14680064,
r.return=t,
r=r.sibling;
else for(r=t.child;
r!==null;
)n|=r.lanes|r.childLanes,
i|=r.subtreeFlags,
i|=r.flags,
r.return=t,
r=r.sibling;
return t.subtreeFlags|=i,
t.childLanes=n,
e
}
function bw(t,
e,
n){
var i=e.pendingProps;
switch(Cp(e),
e.tag){
case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qt(e),
null;
case 1:return _n(e.type)&&Kc(),
qt(e),
null;
case 3:return i=e.stateNode,
ko(),
gt(vn),
gt(tn),
Fp(),
i.pendingContext&&(i.context=i.pendingContext,
i.pendingContext=null),
(t===null||t.child===null)&&(kl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,
ii!==null&&(rh(ii),
ii=null))),
Kf(t,
e),
qt(e),
null;
case 5:Op(e);
var r=cs(Za.current);
if(n=e.type,
t!==null&&e.stateNode!=null)zy(t,
e,
n,
i,
r),
t.ref!==e.ref&&(e.flags|=512,
e.flags|=2097152);
else{
if(!i){
if(e.stateNode===null)throw Error(ie(166));
return qt(e),
null
}
if(t=cs(Ti.current),
kl(e)){
i=e.stateNode,
n=e.type;
var s=e.memoizedProps;
switch(i[Si]=e,
i[$a]=s,
t=(e.mode&1)!==0,
n){
case"dialog":mt("cancel",
i),
mt("close",
i);
break;
case"iframe":case"object":case"embed":mt("load",
i);
break;
case"video":case"audio":for(r=0;
r<wa.length;
r++)mt(wa[r],
i);
break;
case"source":mt("error",
i);
break;
case"img":case"image":case"link":mt("error",
i),
mt("load",
i);
break;
case"details":mt("toggle",
i);
break;
case"input":jm(i,
s),
mt("invalid",
i);
break;
case"select":i._wrapperState={
wasMultiple:!!s.multiple
}
,
mt("invalid",
i);
break;
case"textarea":qm(i,
s),
mt("invalid",
i)
}
Mf(n,
s),
r=null;
for(var o in s)if(s.hasOwnProperty(o)){
var a=s[o];
o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Fl(i.textContent,
a,
t),
r=["children",
a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Fl(i.textContent,
a,
t),
r=["children",
""+a]):Ba.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&mt("scroll",
i)
}
switch(n){
case"input":Rl(i),
Ym(i,
s,
!0);
break;
case"textarea":Rl(i),
$m(i);
break;
case"select":case"option":break;
default:typeof s.onClick=="function"&&(i.onclick=$c)
}
i=r,
e.updateQueue=i,
i!==null&&(e.flags|=4)
}
else{
o=r.nodeType===9?r:r.ownerDocument,
t==="http://www.w3.org/1999/xhtml"&&(t=m0(n)),
t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),
t.innerHTML="<script><\/script>",
t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,
{
is:i.is
}
):(t=o.createElement(n),
n==="select"&&(o=t,
i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,
n),
t[Si]=e,
t[$a]=i,
By(t,
e,
!1,
!1),
e.stateNode=t;
e:{
switch(o=wf(n,
i),
n){
case"dialog":mt("cancel",
t),
mt("close",
t),
r=i;
break;
case"iframe":case"object":case"embed":mt("load",
t),
r=i;
break;
case"video":case"audio":for(r=0;
r<wa.length;
r++)mt(wa[r],
t);
r=i;
break;
case"source":mt("error",
t),
r=i;
break;
case"img":case"image":case"link":mt("error",
t),
mt("load",
t),
r=i;
break;
case"details":mt("toggle",
t),
r=i;
break;
case"input":jm(t,
i),
r=_f(t,
i),
mt("invalid",
t);
break;
case"option":r=i;
break;
case"select":t._wrapperState={
wasMultiple:!!i.multiple
}
,
r=wt({

}
,
i,
{
value:void 0
}
),
mt("invalid",
t);
break;
case"textarea":qm(t,
i),
r=Sf(t,
i),
mt("invalid",
t);
break;
default:r=i
}
Mf(n,
r),
a=r;
for(s in a)if(a.hasOwnProperty(s)){
var l=a[s];
s==="style"?_0(t,
l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,
l!=null&&g0(t,
l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&za(t,
l):typeof l=="number"&&za(t,
""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ba.hasOwnProperty(s)?l!=null&&s==="onScroll"&&mt("scroll",
t):l!=null&&hp(t,
s,
l,
o))
}
switch(n){
case"input":Rl(t),
Ym(t,
i,
!1);
break;
case"textarea":Rl(t),
$m(t);
break;
case"option":i.value!=null&&t.setAttribute("value",
""+Br(i.value));
break;
case"select":t.multiple=!!i.multiple,
s=i.value,
s!=null?ho(t,
!!i.multiple,
s,
!1):i.defaultValue!=null&&ho(t,
!!i.multiple,
i.defaultValue,
!0);
break;
default:typeof r.onClick=="function"&&(t.onclick=$c)
}
switch(n){
case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;
break e;
case"img":i=!0;
break e;
default:i=!1
}

}
i&&(e.flags|=4)
}
e.ref!==null&&(e.flags|=512,
e.flags|=2097152)
}
return qt(e),
null;
case 6:if(t&&e.stateNode!=null)Hy(t,
e,
t.memoizedProps,
i);
else{
if(typeof i!="string"&&e.stateNode===null)throw Error(ie(166));
if(n=cs(Za.current),
cs(Ti.current),
kl(e)){
if(i=e.stateNode,
n=e.memoizedProps,
i[Si]=e,
(s=i.nodeValue!==n)&&(t=Dn,
t!==null))switch(t.tag){
case 3:Fl(i.nodeValue,
n,
(t.mode&1)!==0);
break;
case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Fl(i.nodeValue,
n,
(t.mode&1)!==0)
}
s&&(e.flags|=4)
}
else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),
i[Si]=e,
e.stateNode=i
}
return qt(e),
null;
case 13:if(gt(Et),
i=e.memoizedState,
t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){
if(_t&&Pn!==null&&e.mode&1&&!(e.flags&128))sy(),
Oo(),
e.flags|=98560,
s=!1;
else if(s=kl(e),
i!==null&&i.dehydrated!==null){
if(t===null){
if(!s)throw Error(ie(318));
if(s=e.memoizedState,
s=s!==null?s.dehydrated:null,
!s)throw Error(ie(317));
s[Si]=e
}
else Oo(),
!(e.flags&128)&&(e.memoizedState=null),
e.flags|=4;
qt(e),
s=!1
}
else ii!==null&&(rh(ii),
ii=null),
s=!0;
if(!s)return e.flags&65536?e:null
}
return e.flags&128?(e.lanes=n,
e):(i=i!==null,
i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,
e.mode&1&&(t===null||Et.current&1?Ot===0&&(Ot=3):$p())),
e.updateQueue!==null&&(e.flags|=4),
qt(e),
null);
case 4:return ko(),
Kf(t,
e),
t===null&&Ya(e.stateNode.containerInfo),
qt(e),
null;
case 10:return Lp(e.type._context),
qt(e),
null;
case 17:return _n(e.type)&&Kc(),
qt(e),
null;
case 19:if(gt(Et),
s=e.memoizedState,
s===null)return qt(e),
null;
if(i=(e.flags&128)!==0,
o=s.rendering,
o===null)if(i)fa(s,
!1);
else{
if(Ot!==0||t!==null&&t.flags&128)for(t=e.child;
t!==null;
){
if(o=iu(t),
o!==null){
for(e.flags|=128,
fa(s,
!1),
i=o.updateQueue,
i!==null&&(e.updateQueue=i,
e.flags|=4),
e.subtreeFlags=0,
i=n,
n=e.child;
n!==null;
)s=n,
t=i,
s.flags&=14680066,
o=s.alternate,
o===null?(s.childLanes=0,
s.lanes=t,
s.child=null,
s.subtreeFlags=0,
s.memoizedProps=null,
s.memoizedState=null,
s.updateQueue=null,
s.dependencies=null,
s.stateNode=null):(s.childLanes=o.childLanes,
s.lanes=o.lanes,
s.child=o.child,
s.subtreeFlags=0,
s.deletions=null,
s.memoizedProps=o.memoizedProps,
s.memoizedState=o.memoizedState,
s.updateQueue=o.updateQueue,
s.type=o.type,
t=o.dependencies,
s.dependencies=t===null?null:{
lanes:t.lanes,
firstContext:t.firstContext
}
),
n=n.sibling;
return ft(Et,
Et.current&1|2),
e.child
}
t=t.sibling
}
s.tail!==null&&Rt()>zo&&(e.flags|=128,
i=!0,
fa(s,
!1),
e.lanes=4194304)
}
else{
if(!i)if(t=iu(o),
t!==null){
if(e.flags|=128,
i=!0,
n=t.updateQueue,
n!==null&&(e.updateQueue=n,
e.flags|=4),
fa(s,
!0),
s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!_t)return qt(e),
null
}
else 2*Rt()-s.renderingStartTime>zo&&n!==1073741824&&(e.flags|=128,
i=!0,
fa(s,
!1),
e.lanes=4194304);
s.isBackwards?(o.sibling=e.child,
e.child=o):(n=s.last,
n!==null?n.sibling=o:e.child=o,
s.last=o)
}
return s.tail!==null?(e=s.tail,
s.rendering=e,
s.tail=e.sibling,
s.renderingStartTime=Rt(),
e.sibling=null,
n=Et.current,
ft(Et,
i?n&1|2:n&1),
e):(qt(e),
null);
case 22:case 23:return qp(),
i=e.memoizedState!==null,
t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),
i&&e.mode&1?bn&1073741824&&(qt(e),
e.subtreeFlags&6&&(e.flags|=8192)):qt(e),
null;
case 24:return null;
case 25:return null
}
throw Error(ie(156,
e.tag))
}
function Cw(t,
e){
switch(Cp(e),
e.tag){
case 1:return _n(e.type)&&Kc(),
t=e.flags,
t&65536?(e.flags=t&-65537|128,
e):null;
case 3:return ko(),
gt(vn),
gt(tn),
Fp(),
t=e.flags,
t&65536&&!(t&128)?(e.flags=t&-65537|128,
e):null;
case 5:return Op(e),
null;
case 13:if(gt(Et),
t=e.memoizedState,
t!==null&&t.dehydrated!==null){
if(e.alternate===null)throw Error(ie(340));
Oo()
}
return t=e.flags,
t&65536?(e.flags=t&-65537|128,
e):null;
case 19:return gt(Et),
null;
case 4:return ko(),
null;
case 10:return Lp(e.type._context),
null;
case 22:case 23:return qp(),
null;
case 24:return null;
default:return null
}

}
var Hl=!1,
Jt=!1,
Rw=typeof WeakSet=="function"?WeakSet:Set,
_e=null;
function oo(t,
e){
var n=t.ref;
if(n!==null)if(typeof n=="function")try{
n(null)
}
catch(i){
bt(t,
e,
i)
}
else n.current=null
}
function Zf(t,
e,
n){
try{
n()
}
catch(i){
bt(t,
e,
i)
}

}
var kg=!1;
function Pw(t,
e){
if(Nf=jc,
t=j0(),
Ap(t)){
if("selectionStart"in t)var n={
start:t.selectionStart,
end:t.selectionEnd
}
;
else e:{
n=(n=t.ownerDocument)&&n.defaultView||window;
var i=n.getSelection&&n.getSelection();
if(i&&i.rangeCount!==0){
n=i.anchorNode;
var r=i.anchorOffset,
s=i.focusNode;
i=i.focusOffset;
try{
n.nodeType,
s.nodeType
}
catch{
n=null;
break e
}
var o=0,
a=-1,
l=-1,
c=0,
d=0,
f=t,
h=null;
t:for(;
;
){
for(var m;
f!==n||r!==0&&f.nodeType!==3||(a=o+r),
f!==s||i!==0&&f.nodeType!==3||(l=o+i),
f.nodeType===3&&(o+=f.nodeValue.length),
(m=f.firstChild)!==null;
)h=f,
f=m;
for(;
;
){
if(f===t)break t;
if(h===n&&++c===r&&(a=o),
h===s&&++d===i&&(l=o),
(m=f.nextSibling)!==null)break;
f=h,
h=f.parentNode
}
f=m
}
n=a===-1||l===-1?null:{
start:a,
end:l
}

}
else n=null
}
n=n||{
start:0,
end:0
}

}
else n=null;
for(Uf={
focusedElem:t,
selectionRange:n
}
,
jc=!1,
_e=e;
_e!==null;
)if(e=_e,
t=e.child,
(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,
_e=t;
else for(;
_e!==null;
){
e=_e;
try{
var _=e.alternate;
if(e.flags&1024)switch(e.tag){
case 0:case 11:case 15:break;
case 1:if(_!==null){
var g=_.memoizedProps,
p=_.memoizedState,
u=e.stateNode,
y=u.getSnapshotBeforeUpdate(e.elementType===e.type?g:Jn(e.type,
g),
p);
u.__reactInternalSnapshotBeforeUpdate=y
}
break;
case 3:var v=e.stateNode.containerInfo;
v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);
break;
case 5:case 6:case 4:case 17:break;
default:throw Error(ie(163))
}

}
catch(x){
bt(e,
e.return,
x)
}
if(t=e.sibling,
t!==null){
t.return=e.return,
_e=t;
break
}
_e=e.return
}
return _=kg,
kg=!1,
_
}
function Ia(t,
e,
n){
var i=e.updateQueue;
if(i=i!==null?i.lastEffect:null,
i!==null){
var r=i=i.next;
do{
if((r.tag&t)===t){
var s=r.destroy;
r.destroy=void 0,
s!==void 0&&Zf(e,
n,
s)
}
r=r.next
}
while(r!==i)
}

}
function Pu(t,
e){
if(e=e.updateQueue,
e=e!==null?e.lastEffect:null,
e!==null){
var n=e=e.next;
do{
if((n.tag&t)===t){
var i=n.create;
n.destroy=i()
}
n=n.next
}
while(n!==e)
}

}
function Qf(t){
var e=t.ref;
if(e!==null){
var n=t.stateNode;
switch(t.tag){
case 5:t=n;
break;
default:t=n
}
typeof e=="function"?e(t):e.current=t
}

}
function Vy(t){
var e=t.alternate;
e!==null&&(t.alternate=null,
Vy(e)),
t.child=null,
t.deletions=null,
t.sibling=null,
t.tag===5&&(e=t.stateNode,
e!==null&&(delete e[Si],
delete e[$a],
delete e[kf],
delete e[fw],
delete e[hw])),
t.stateNode=null,
t.return=null,
t.dependencies=null,
t.memoizedProps=null,
t.memoizedState=null,
t.pendingProps=null,
t.stateNode=null,
t.updateQueue=null
}
function Gy(t){
return t.tag===5||t.tag===3||t.tag===4
}
function Bg(t){
e:for(;
;
){
for(;
t.sibling===null;
){
if(t.return===null||Gy(t.return))return null;
t=t.return
}
for(t.sibling.return=t.return,
t=t.sibling;
t.tag!==5&&t.tag!==6&&t.tag!==18;
){
if(t.flags&2||t.child===null||t.tag===4)continue e;
t.child.return=t,
t=t.child
}
if(!(t.flags&2))return t.stateNode
}

}
function Jf(t,
e,
n){
var i=t.tag;
if(i===5||i===6)t=t.stateNode,
e?n.nodeType===8?n.parentNode.insertBefore(t,
e):n.insertBefore(t,
e):(n.nodeType===8?(e=n.parentNode,
e.insertBefore(t,
n)):(e=n,
e.appendChild(t)),
n=n._reactRootContainer,
n!=null||e.onclick!==null||(e.onclick=$c));
else if(i!==4&&(t=t.child,
t!==null))for(Jf(t,
e,
n),
t=t.sibling;
t!==null;
)Jf(t,
e,
n),
t=t.sibling
}
function eh(t,
e,
n){
var i=t.tag;
if(i===5||i===6)t=t.stateNode,
e?n.insertBefore(t,
e):n.appendChild(t);
else if(i!==4&&(t=t.child,
t!==null))for(eh(t,
e,
n),
t=t.sibling;
t!==null;
)eh(t,
e,
n),
t=t.sibling
}
var Gt=null,
ni=!1;
function ir(t,
e,
n){
for(n=n.child;
n!==null;
)Wy(t,
e,
n),
n=n.sibling
}
function Wy(t,
e,
n){
if(wi&&typeof wi.onCommitFiberUnmount=="function")try{
wi.onCommitFiberUnmount(Eu,
n)
}
catch{

}
switch(n.tag){
case 5:Jt||oo(n,
e);
case 6:var i=Gt,
r=ni;
Gt=null,
ir(t,
e,
n),
Gt=i,
ni=r,
Gt!==null&&(ni?(t=Gt,
n=n.stateNode,
t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Gt.removeChild(n.stateNode));
break;
case 18:Gt!==null&&(ni?(t=Gt,
n=n.stateNode,
t.nodeType===8?vd(t.parentNode,
n):t.nodeType===1&&vd(t,
n),
Wa(t)):vd(Gt,
n.stateNode));
break;
case 4:i=Gt,
r=ni,
Gt=n.stateNode.containerInfo,
ni=!0,
ir(t,
e,
n),
Gt=i,
ni=r;
break;
case 0:case 11:case 14:case 15:if(!Jt&&(i=n.updateQueue,
i!==null&&(i=i.lastEffect,
i!==null))){
r=i=i.next;
do{
var s=r,
o=s.destroy;
s=s.tag,
o!==void 0&&(s&2||s&4)&&Zf(n,
e,
o),
r=r.next
}
while(r!==i)
}
ir(t,
e,
n);
break;
case 1:if(!Jt&&(oo(n,
e),
i=n.stateNode,
typeof i.componentWillUnmount=="function"))try{
i.props=n.memoizedProps,
i.state=n.memoizedState,
i.componentWillUnmount()
}
catch(a){
bt(n,
e,
a)
}
ir(t,
e,
n);
break;
case 21:ir(t,
e,
n);
break;
case 22:n.mode&1?(Jt=(i=Jt)||n.memoizedState!==null,
ir(t,
e,
n),
Jt=i):ir(t,
e,
n);
break;
default:ir(t,
e,
n)
}

}
function zg(t){
var e=t.updateQueue;
if(e!==null){
t.updateQueue=null;
var n=t.stateNode;
n===null&&(n=t.stateNode=new Rw),
e.forEach(function(i){
var r=Bw.bind(null,
t,
i);
n.has(i)||(n.add(i),
i.then(r,
r))
}
)
}

}
function $n(t,
e){
var n=e.deletions;
if(n!==null)for(var i=0;
i<n.length;
i++){
var r=n[i];
try{
var s=t,
o=e,
a=o;
e:for(;
a!==null;
){
switch(a.tag){
case 5:Gt=a.stateNode,
ni=!1;
break e;
case 3:Gt=a.stateNode.containerInfo,
ni=!0;
break e;
case 4:Gt=a.stateNode.containerInfo,
ni=!0;
break e
}
a=a.return
}
if(Gt===null)throw Error(ie(160));
Wy(s,
o,
r),
Gt=null,
ni=!1;
var l=r.alternate;
l!==null&&(l.return=null),
r.return=null
}
catch(c){
bt(r,
e,
c)
}

}
if(e.subtreeFlags&12854)for(e=e.child;
e!==null;
)Xy(e,
t),
e=e.sibling
}
function Xy(t,
e){
var n=t.alternate,
i=t.flags;
switch(t.tag){
case 0:case 11:case 14:case 15:if($n(e,
t),
mi(t),
i&4){
try{
Ia(3,
t,
t.return),
Pu(3,
t)
}
catch(g){
bt(t,
t.return,
g)
}
try{
Ia(5,
t,
t.return)
}
catch(g){
bt(t,
t.return,
g)
}

}
break;
case 1:$n(e,
t),
mi(t),
i&512&&n!==null&&oo(n,
n.return);
break;
case 5:if($n(e,
t),
mi(t),
i&512&&n!==null&&oo(n,
n.return),
t.flags&32){
var r=t.stateNode;
try{
za(r,
"")
}
catch(g){
bt(t,
t.return,
g)
}

}
if(i&4&&(r=t.stateNode,
r!=null)){
var s=t.memoizedProps,
o=n!==null?n.memoizedProps:s,
a=t.type,
l=t.updateQueue;
if(t.updateQueue=null,
l!==null)try{
a==="input"&&s.type==="radio"&&s.name!=null&&h0(r,
s),
wf(a,
o);
var c=wf(a,
s);
for(o=0;
o<l.length;
o+=2){
var d=l[o],
f=l[o+1];
d==="style"?_0(r,
f):d==="dangerouslySetInnerHTML"?g0(r,
f):d==="children"?za(r,
f):hp(r,
d,
f,
c)
}
switch(a){
case"input":yf(r,
s);
break;
case"textarea":p0(r,
s);
break;
case"select":var h=r._wrapperState.wasMultiple;
r._wrapperState.wasMultiple=!!s.multiple;
var m=s.value;
m!=null?ho(r,
!!s.multiple,
m,
!1):h!==!!s.multiple&&(s.defaultValue!=null?ho(r,
!!s.multiple,
s.defaultValue,
!0):ho(r,
!!s.multiple,
s.multiple?[]:"",
!1))
}
r[$a]=s
}
catch(g){
bt(t,
t.return,
g)
}

}
break;
case 6:if($n(e,
t),
mi(t),
i&4){
if(t.stateNode===null)throw Error(ie(162));
r=t.stateNode,
s=t.memoizedProps;
try{
r.nodeValue=s
}
catch(g){
bt(t,
t.return,
g)
}

}
break;
case 3:if($n(e,
t),
mi(t),
i&4&&n!==null&&n.memoizedState.isDehydrated)try{
Wa(e.containerInfo)
}
catch(g){
bt(t,
t.return,
g)
}
break;
case 4:$n(e,
t),
mi(t);
break;
case 13:$n(e,
t),
mi(t),
r=t.child,
r.flags&8192&&(s=r.memoizedState!==null,
r.stateNode.isHidden=s,
!s||r.alternate!==null&&r.alternate.memoizedState!==null||(jp=Rt())),
i&4&&zg(t);
break;
case 22:if(d=n!==null&&n.memoizedState!==null,
t.mode&1?(Jt=(c=Jt)||d,
$n(e,
t),
Jt=c):$n(e,
t),
mi(t),
i&8192){
if(c=t.memoizedState!==null,
(t.stateNode.isHidden=c)&&!d&&t.mode&1)for(_e=t,
d=t.child;
d!==null;
){
for(f=_e=d;
_e!==null;
){
switch(h=_e,
m=h.child,
h.tag){
case 0:case 11:case 14:case 15:Ia(4,
h,
h.return);
break;
case 1:oo(h,
h.return);
var _=h.stateNode;
if(typeof _.componentWillUnmount=="function"){
i=h,
n=h.return;
try{
e=i,
_.props=e.memoizedProps,
_.state=e.memoizedState,
_.componentWillUnmount()
}
catch(g){
bt(i,
n,
g)
}

}
break;
case 5:oo(h,
h.return);
break;
case 22:if(h.memoizedState!==null){
Vg(f);
continue
}

}
m!==null?(m.return=h,
_e=m):Vg(f)
}
d=d.sibling
}
e:for(d=null,
f=t;
;
){
if(f.tag===5){
if(d===null){
d=f;
try{
r=f.stateNode,
c?(s=r.style,
typeof s.setProperty=="function"?s.setProperty("display",
"none",
"important"):s.display="none"):(a=f.stateNode,
l=f.memoizedProps.style,
o=l!=null&&l.hasOwnProperty("display")?l.display:null,
a.style.display=v0("display",
o))
}
catch(g){
bt(t,
t.return,
g)
}

}

}
else if(f.tag===6){
if(d===null)try{
f.stateNode.nodeValue=c?"":f.memoizedProps
}
catch(g){
bt(t,
t.return,
g)
}

}
else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){
f.child.return=f,
f=f.child;
continue
}
if(f===t)break e;
for(;
f.sibling===null;
){
if(f.return===null||f.return===t)break e;
d===f&&(d=null),
f=f.return
}
d===f&&(d=null),
f.sibling.return=f.return,
f=f.sibling
}

}
break;
case 19:$n(e,
t),
mi(t),
i&4&&zg(t);
break;
case 21:break;
default:$n(e,
t),
mi(t)
}

}
function mi(t){
var e=t.flags;
if(e&2){
try{
e:{
for(var n=t.return;
n!==null;
){
if(Gy(n)){
var i=n;
break e
}
n=n.return
}
throw Error(ie(160))
}
switch(i.tag){
case 5:var r=i.stateNode;
i.flags&32&&(za(r,
""),
i.flags&=-33);
var s=Bg(t);
eh(t,
s,
r);
break;
case 3:case 4:var o=i.stateNode.containerInfo,
a=Bg(t);
Jf(t,
a,
o);
break;
default:throw Error(ie(161))
}

}
catch(l){
bt(t,
t.return,
l)
}
t.flags&=-3
}
e&4096&&(t.flags&=-4097)
}
function Dw(t,
e,
n){
_e=t,
jy(t)
}
function jy(t,
e,
n){
for(var i=(t.mode&1)!==0;
_e!==null;
){
var r=_e,
s=r.child;
if(r.tag===22&&i){
var o=r.memoizedState!==null||Hl;
if(!o){
var a=r.alternate,
l=a!==null&&a.memoizedState!==null||Jt;
a=Hl;
var c=Jt;
if(Hl=o,
(Jt=l)&&!c)for(_e=r;
_e!==null;
)o=_e,
l=o.child,
o.tag===22&&o.memoizedState!==null?Gg(r):l!==null?(l.return=o,
_e=l):Gg(r);
for(;
s!==null;
)_e=s,
jy(s),
s=s.sibling;
_e=r,
Hl=a,
Jt=c
}
Hg(t)
}
else r.subtreeFlags&8772&&s!==null?(s.return=r,
_e=s):Hg(t)
}

}
function Hg(t){
for(;
_e!==null;
){
var e=_e;
if(e.flags&8772){
var n=e.alternate;
try{
if(e.flags&8772)switch(e.tag){
case 0:case 11:case 15:Jt||Pu(5,
e);
break;
case 1:var i=e.stateNode;
if(e.flags&4&&!Jt)if(n===null)i.componentDidMount();
else{
var r=e.elementType===e.type?n.memoizedProps:Jn(e.type,
n.memoizedProps);
i.componentDidUpdate(r,
n.memoizedState,
i.__reactInternalSnapshotBeforeUpdate)
}
var s=e.updateQueue;
s!==null&&Tg(e,
s,
i);
break;
case 3:var o=e.updateQueue;
if(o!==null){
if(n=null,
e.child!==null)switch(e.child.tag){
case 5:n=e.child.stateNode;
break;
case 1:n=e.child.stateNode
}
Tg(e,
o,
n)
}
break;
case 5:var a=e.stateNode;
if(n===null&&e.flags&4){
n=a;
var l=e.memoizedProps;
switch(e.type){
case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();
break;
case"img":l.src&&(n.src=l.src)
}

}
break;
case 6:break;
case 4:break;
case 12:break;
case 13:if(e.memoizedState===null){
var c=e.alternate;
if(c!==null){
var d=c.memoizedState;
if(d!==null){
var f=d.dehydrated;
f!==null&&Wa(f)
}

}

}
break;
case 19:case 17:case 21:case 22:case 23:case 25:break;
default:throw Error(ie(163))
}
Jt||e.flags&512&&Qf(e)
}
catch(h){
bt(e,
e.return,
h)
}

}
if(e===t){
_e=null;
break
}
if(n=e.sibling,
n!==null){
n.return=e.return,
_e=n;
break
}
_e=e.return
}

}
function Vg(t){
for(;
_e!==null;
){
var e=_e;
if(e===t){
_e=null;
break
}
var n=e.sibling;
if(n!==null){
n.return=e.return,
_e=n;
break
}
_e=e.return
}

}
function Gg(t){
for(;
_e!==null;
){
var e=_e;
try{
switch(e.tag){
case 0:case 11:case 15:var n=e.return;
try{
Pu(4,
e)
}
catch(l){
bt(e,
n,
l)
}
break;
case 1:var i=e.stateNode;
if(typeof i.componentDidMount=="function"){
var r=e.return;
try{
i.componentDidMount()
}
catch(l){
bt(e,
r,
l)
}

}
var s=e.return;
try{
Qf(e)
}
catch(l){
bt(e,
s,
l)
}
break;
case 5:var o=e.return;
try{
Qf(e)
}
catch(l){
bt(e,
o,
l)
}

}

}
catch(l){
bt(e,
e.return,
l)
}
if(e===t){
_e=null;
break
}
var a=e.sibling;
if(a!==null){
a.return=e.return,
_e=a;
break
}
_e=e.return
}

}
var Lw=Math.ceil,
ou=nr.ReactCurrentDispatcher,
Wp=nr.ReactCurrentOwner,
jn=nr.ReactCurrentBatchConfig,
Qe=0,
Vt=null,
Lt=null,
Wt=0,
bn=0,
ao=jr(0),
Ot=0,
tl=null,
Ss=0,
Du=0,
Xp=0,
Na=null,
mn=null,
jp=0,
zo=1/0,
Bi=null,
au=!1,
th=null,
Nr=null,
Vl=!1,
br=null,
lu=0,
Ua=0,
nh=null,
Rc=-1,
Pc=0;
function cn(){
return Qe&6?Rt():Rc!==-1?Rc:Rc=Rt()
}
function Ur(t){
return t.mode&1?Qe&2&&Wt!==0?Wt&-Wt:mw.transition!==null?(Pc===0&&(Pc=P0()),
Pc):(t=st,
t!==0||(t=window.event,
t=t===void 0?16:F0(t.type)),
t):1
}
function ai(t,
e,
n,
i){
if(50<Ua)throw Ua=0,
nh=null,
Error(ie(185));
pl(t,
n,
i),
(!(Qe&2)||t!==Vt)&&(t===Vt&&(!(Qe&2)&&(Du|=n),
Ot===4&&yr(t,
Wt)),
yn(t,
i),
n===1&&Qe===0&&!(e.mode&1)&&(zo=Rt()+500,
bu&&Yr()))
}
function yn(t,
e){
var n=t.callbackNode;
mM(t,
e);
var i=Xc(t,
t===Vt?Wt:0);
if(i===0)n!==null&&Qm(n),
t.callbackNode=null,
t.callbackPriority=0;
else if(e=i&-i,
t.callbackPriority!==e){
if(n!=null&&Qm(n),
e===1)t.tag===0?pw(Wg.bind(null,
t)):ny(Wg.bind(null,
t)),
uw(function(){
!(Qe&6)&&Yr()
}
),
n=null;
else{
switch(D0(i)){
case 1:n=_p;
break;
case 4:n=C0;
break;
case 16:n=Wc;
break;
case 536870912:n=R0;
break;
default:n=Wc
}
n=ex(n,
Yy.bind(null,
t))
}
t.callbackPriority=e,
t.callbackNode=n
}

}
function Yy(t,
e){
if(Rc=-1,
Pc=0,
Qe&6)throw Error(ie(327));
var n=t.callbackNode;
if(_o()&&t.callbackNode!==n)return null;
var i=Xc(t,
t===Vt?Wt:0);
if(i===0)return null;
if(i&30||i&t.expiredLanes||e)e=cu(t,
i);
else{
e=i;
var r=Qe;
Qe|=2;
var s=$y();
(Vt!==t||Wt!==e)&&(Bi=null,
zo=Rt()+500,
gs(t,
e));
do try{
Uw();
break
}
catch(a){
qy(t,
a)
}
while(!0);
Dp(),
ou.current=s,
Qe=r,
Lt!==null?e=0:(Vt=null,
Wt=0,
e=Ot)
}
if(e!==0){
if(e===2&&(r=Rf(t),
r!==0&&(i=r,
e=ih(t,
r))),
e===1)throw n=tl,
gs(t,
0),
yr(t,
i),
yn(t,
Rt()),
n;
if(e===6)yr(t,
i);
else{
if(r=t.current.alternate,
!(i&30)&&!Iw(r)&&(e=cu(t,
i),
e===2&&(s=Rf(t),
s!==0&&(i=s,
e=ih(t,
s))),
e===1))throw n=tl,
gs(t,
0),
yr(t,
i),
yn(t,
Rt()),
n;
switch(t.finishedWork=r,
t.finishedLanes=i,
e){
case 0:case 1:throw Error(ie(345));
case 2:is(t,
mn,
Bi);
break;
case 3:if(yr(t,
i),
(i&130023424)===i&&(e=jp+500-Rt(),
10<e)){
if(Xc(t,
0)!==0)break;
if(r=t.suspendedLanes,
(r&i)!==i){
cn(),
t.pingedLanes|=t.suspendedLanes&r;
break
}
t.timeoutHandle=Ff(is.bind(null,
t,
mn,
Bi),
e);
break
}
is(t,
mn,
Bi);
break;
case 4:if(yr(t,
i),
(i&4194240)===i)break;
for(e=t.eventTimes,
r=-1;
0<i;
){
var o=31-oi(i);
s=1<<o,
o=e[o],
o>r&&(r=o),
i&=~s
}
if(i=r,
i=Rt()-i,
i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Lw(i/1960))-i,
10<i){
t.timeoutHandle=Ff(is.bind(null,
t,
mn,
Bi),
i);
break
}
is(t,
mn,
Bi);
break;
case 5:is(t,
mn,
Bi);
break;
default:throw Error(ie(329))
}

}

}
return yn(t,
Rt()),
t.callbackNode===n?Yy.bind(null,
t):null
}
function ih(t,
e){
var n=Na;
return t.current.memoizedState.isDehydrated&&(gs(t,
e).flags|=256),
t=cu(t,
e),
t!==2&&(e=mn,
mn=n,
e!==null&&rh(e)),
t
}
function rh(t){
mn===null?mn=t:mn.push.apply(mn,
t)
}
function Iw(t){
for(var e=t;
;
){
if(e.flags&16384){
var n=e.updateQueue;
if(n!==null&&(n=n.stores,
n!==null))for(var i=0;
i<n.length;
i++){
var r=n[i],
s=r.getSnapshot;
r=r.value;
try{
if(!ui(s(),
r))return!1
}
catch{
return!1
}

}

}
if(n=e.child,
e.subtreeFlags&16384&&n!==null)n.return=e,
e=n;
else{
if(e===t)break;
for(;
e.sibling===null;
){
if(e.return===null||e.return===t)return!0;
e=e.return
}
e.sibling.return=e.return,
e=e.sibling
}

}
return!0
}
function yr(t,
e){
for(e&=~Xp,
e&=~Du,
t.suspendedLanes|=e,
t.pingedLanes&=~e,
t=t.expirationTimes;
0<e;
){
var n=31-oi(e),
i=1<<n;
t[n]=-1,
e&=~i
}

}
function Wg(t){
if(Qe&6)throw Error(ie(327));
_o();
var e=Xc(t,
0);
if(!(e&1))return yn(t,
Rt()),
null;
var n=cu(t,
e);
if(t.tag!==0&&n===2){
var i=Rf(t);
i!==0&&(e=i,
n=ih(t,
i))
}
if(n===1)throw n=tl,
gs(t,
0),
yr(t,
e),
yn(t,
Rt()),
n;
if(n===6)throw Error(ie(345));
return t.finishedWork=t.current.alternate,
t.finishedLanes=e,
is(t,
mn,
Bi),
yn(t,
Rt()),
null
}
function Yp(t,
e){
var n=Qe;
Qe|=1;
try{
return t(e)
}
finally{
Qe=n,
Qe===0&&(zo=Rt()+500,
bu&&Yr())
}

}
function Es(t){
br!==null&&br.tag===0&&!(Qe&6)&&_o();
var e=Qe;
Qe|=1;
var n=jn.transition,
i=st;
try{
if(jn.transition=null,
st=1,
t)return t()
}
finally{
st=i,
jn.transition=n,
Qe=e,
!(Qe&6)&&Yr()
}

}
function qp(){
bn=ao.current,
gt(ao)
}
function gs(t,
e){
t.finishedWork=null,
t.finishedLanes=0;
var n=t.timeoutHandle;
if(n!==-1&&(t.timeoutHandle=-1,
cw(n)),
Lt!==null)for(n=Lt.return;
n!==null;
){
var i=n;
switch(Cp(i),
i.tag){
case 1:i=i.type.childContextTypes,
i!=null&&Kc();
break;
case 3:ko(),
gt(vn),
gt(tn),
Fp();
break;
case 5:Op(i);
break;
case 4:ko();
break;
case 13:gt(Et);
break;
case 19:gt(Et);
break;
case 10:Lp(i.type._context);
break;
case 22:case 23:qp()
}
n=n.return
}
if(Vt=t,
Lt=t=Or(t.current,
null),
Wt=bn=e,
Ot=0,
tl=null,
Xp=Du=Ss=0,
mn=Na=null,
ls!==null){
for(e=0;
e<ls.length;
e++)if(n=ls[e],
i=n.interleaved,
i!==null){
n.interleaved=null;
var r=i.next,
s=n.pending;
if(s!==null){
var o=s.next;
s.next=r,
i.next=o
}
n.pending=i
}
ls=null
}
return t
}
function qy(t,
e){
do{
var n=Lt;
try{
if(Dp(),
Ac.current=su,
ru){
for(var i=Mt.memoizedState;
i!==null;
){
var r=i.queue;
r!==null&&(r.pending=null),
i=i.next
}
ru=!1
}
if(xs=0,
Ht=Nt=Mt=null,
La=!1,
Qa=0,
Wp.current=null,
n===null||n.return===null){
Ot=1,
tl=e,
Lt=null;
break
}
e:{
var s=t,
o=n.return,
a=n,
l=e;
if(e=Wt,
a.flags|=32768,
l!==null&&typeof l=="object"&&typeof l.then=="function"){
var c=l,
d=a,
f=d.tag;
if(!(d.mode&1)&&(f===0||f===11||f===15)){
var h=d.alternate;
h?(d.updateQueue=h.updateQueue,
d.memoizedState=h.memoizedState,
d.lanes=h.lanes):(d.updateQueue=null,
d.memoizedState=null)
}
var m=Dg(o);
if(m!==null){
m.flags&=-257,
Lg(m,
o,
a,
s,
e),
m.mode&1&&Pg(s,
c,
e),
e=m,
l=c;
var _=e.updateQueue;
if(_===null){
var g=new Set;
g.add(l),
e.updateQueue=g
}
else _.add(l);
break e
}
else{
if(!(e&1)){
Pg(s,
c,
e),
$p();
break e
}
l=Error(ie(426))
}

}
else if(_t&&a.mode&1){
var p=Dg(o);
if(p!==null){
!(p.flags&65536)&&(p.flags|=256),
Lg(p,
o,
a,
s,
e),
Rp(Bo(l,
a));
break e
}

}
s=l=Bo(l,
a),
Ot!==4&&(Ot=2),
Na===null?Na=[s]:Na.push(s),
s=o;
do{
switch(s.tag){
case 3:s.flags|=65536,
e&=-e,
s.lanes|=e;
var u=Dy(s,
l,
e);
wg(s,
u);
break e;
case 1:a=l;
var y=s.type,
v=s.stateNode;
if(!(s.flags&128)&&(typeof y.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Nr===null||!Nr.has(v)))){
s.flags|=65536,
e&=-e,
s.lanes|=e;
var x=Ly(s,
a,
e);
wg(s,
x);
break e
}

}
s=s.return
}
while(s!==null)
}
Zy(n)
}
catch(E){
e=E,
Lt===n&&n!==null&&(Lt=n=n.return);
continue
}
break
}
while(!0)
}
function $y(){
var t=ou.current;
return ou.current=su,
t===null?su:t
}
function $p(){
(Ot===0||Ot===3||Ot===2)&&(Ot=4),
Vt===null||!(Ss&268435455)&&!(Du&268435455)||yr(Vt,
Wt)
}
function cu(t,
e){
var n=Qe;
Qe|=2;
var i=$y();
(Vt!==t||Wt!==e)&&(Bi=null,
gs(t,
e));
do try{
Nw();
break
}
catch(r){
qy(t,
r)
}
while(!0);
if(Dp(),
Qe=n,
ou.current=i,
Lt!==null)throw Error(ie(261));
return Vt=null,
Wt=0,
Ot
}
function Nw(){
for(;
Lt!==null;
)Ky(Lt)
}
function Uw(){
for(;
Lt!==null&&!oM();
)Ky(Lt)
}
function Ky(t){
var e=Jy(t.alternate,
t,
bn);
t.memoizedProps=t.pendingProps,
e===null?Zy(t):Lt=e,
Wp.current=null
}
function Zy(t){
var e=t;
do{
var n=e.alternate;
if(t=e.return,
e.flags&32768){
if(n=Cw(n,
e),
n!==null){
n.flags&=32767,
Lt=n;
return
}
if(t!==null)t.flags|=32768,
t.subtreeFlags=0,
t.deletions=null;
else{
Ot=6,
Lt=null;
return
}

}
else if(n=bw(n,
e,
bn),
n!==null){
Lt=n;
return
}
if(e=e.sibling,
e!==null){
Lt=e;
return
}
Lt=e=t
}
while(e!==null);
Ot===0&&(Ot=5)
}
function is(t,
e,
n){
var i=st,
r=jn.transition;
try{
jn.transition=null,
st=1,
Ow(t,
e,
n,
i)
}
finally{
jn.transition=r,
st=i
}
return null
}
function Ow(t,
e,
n,
i){
do _o();
while(br!==null);
if(Qe&6)throw Error(ie(327));
n=t.finishedWork;
var r=t.finishedLanes;
if(n===null)return null;
if(t.finishedWork=null,
t.finishedLanes=0,
n===t.current)throw Error(ie(177));
t.callbackNode=null,
t.callbackPriority=0;
var s=n.lanes|n.childLanes;
if(gM(t,
s),
t===Vt&&(Lt=Vt=null,
Wt=0),
!(n.subtreeFlags&2064)&&!(n.flags&2064)||Vl||(Vl=!0,
ex(Wc,
function(){
return _o(),
null
}
)),
s=(n.flags&15990)!==0,
n.subtreeFlags&15990||s){
s=jn.transition,
jn.transition=null;
var o=st;
st=1;
var a=Qe;
Qe|=4,
Wp.current=null,
Pw(t,
n),
Xy(n,
t),
nw(Uf),
jc=!!Nf,
Uf=Nf=null,
t.current=n,
Dw(n),
aM(),
Qe=a,
st=o,
jn.transition=s
}
else t.current=n;
if(Vl&&(Vl=!1,
br=t,
lu=r),
s=t.pendingLanes,
s===0&&(Nr=null),
uM(n.stateNode),
yn(t,
Rt()),
e!==null)for(i=t.onRecoverableError,
n=0;
n<e.length;
n++)r=e[n],
i(r.value,
{
componentStack:r.stack,
digest:r.digest
}
);
if(au)throw au=!1,
t=th,
th=null,
t;
return lu&1&&t.tag!==0&&_o(),
s=t.pendingLanes,
s&1?t===nh?Ua++:(Ua=0,
nh=t):Ua=0,
Yr(),
null
}
function _o(){
if(br!==null){
var t=D0(lu),
e=jn.transition,
n=st;
try{
if(jn.transition=null,
st=16>t?16:t,
br===null)var i=!1;
else{
if(t=br,
br=null,
lu=0,
Qe&6)throw Error(ie(331));
var r=Qe;
for(Qe|=4,
_e=t.current;
_e!==null;
){
var s=_e,
o=s.child;
if(_e.flags&16){
var a=s.deletions;
if(a!==null){
for(var l=0;
l<a.length;
l++){
var c=a[l];
for(_e=c;
_e!==null;
){
var d=_e;
switch(d.tag){
case 0:case 11:case 15:Ia(8,
d,
s)
}
var f=d.child;
if(f!==null)f.return=d,
_e=f;
else for(;
_e!==null;
){
d=_e;
var h=d.sibling,
m=d.return;
if(Vy(d),
d===c){
_e=null;
break
}
if(h!==null){
h.return=m,
_e=h;
break
}
_e=m
}

}

}
var _=s.alternate;
if(_!==null){
var g=_.child;
if(g!==null){
_.child=null;
do{
var p=g.sibling;
g.sibling=null,
g=p
}
while(g!==null)
}

}
_e=s
}

}
if(s.subtreeFlags&2064&&o!==null)o.return=s,
_e=o;
else e:for(;
_e!==null;
){
if(s=_e,
s.flags&2048)switch(s.tag){
case 0:case 11:case 15:Ia(9,
s,
s.return)
}
var u=s.sibling;
if(u!==null){
u.return=s.return,
_e=u;
break e
}
_e=s.return
}

}
var y=t.current;
for(_e=y;
_e!==null;
){
o=_e;
var v=o.child;
if(o.subtreeFlags&2064&&v!==null)v.return=o,
_e=v;
else e:for(o=y;
_e!==null;
){
if(a=_e,
a.flags&2048)try{
switch(a.tag){
case 0:case 11:case 15:Pu(9,
a)
}

}
catch(E){
bt(a,
a.return,
E)
}
if(a===o){
_e=null;
break e
}
var x=a.sibling;
if(x!==null){
x.return=a.return,
_e=x;
break e
}
_e=a.return
}

}
if(Qe=r,
Yr(),
wi&&typeof wi.onPostCommitFiberRoot=="function")try{
wi.onPostCommitFiberRoot(Eu,
t)
}
catch{

}
i=!0
}
return i
}
finally{
st=n,
jn.transition=e
}

}
return!1
}
function Xg(t,
e,
n){
e=Bo(n,
e),
e=Dy(t,
e,
1),
t=Ir(t,
e,
1),
e=cn(),
t!==null&&(pl(t,
1,
e),
yn(t,
e))
}
function bt(t,
e,
n){
if(t.tag===3)Xg(t,
t,
n);
else for(;
e!==null;
){
if(e.tag===3){
Xg(e,
t,
n);
break
}
else if(e.tag===1){
var i=e.stateNode;
if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Nr===null||!Nr.has(i))){
t=Bo(n,
t),
t=Ly(e,
t,
1),
e=Ir(e,
t,
1),
t=cn(),
e!==null&&(pl(e,
1,
t),
yn(e,
t));
break
}

}
e=e.return
}

}
function Fw(t,
e,
n){
var i=t.pingCache;
i!==null&&i.delete(e),
e=cn(),
t.pingedLanes|=t.suspendedLanes&n,
Vt===t&&(Wt&n)===n&&(Ot===4||Ot===3&&(Wt&130023424)===Wt&&500>Rt()-jp?gs(t,
0):Xp|=n),
yn(t,
e)
}
function Qy(t,
e){
e===0&&(t.mode&1?(e=Ll,
Ll<<=1,
!(Ll&130023424)&&(Ll=4194304)):e=1);
var n=cn();
t=$i(t,
e),
t!==null&&(pl(t,
e,
n),
yn(t,
n))
}
function kw(t){
var e=t.memoizedState,
n=0;
e!==null&&(n=e.retryLane),
Qy(t,
n)
}
function Bw(t,
e){
var n=0;
switch(t.tag){
case 13:var i=t.stateNode,
r=t.memoizedState;
r!==null&&(n=r.retryLane);
break;
case 19:i=t.stateNode;
break;
default:throw Error(ie(314))
}
i!==null&&i.delete(e),
Qy(t,
n)
}
var Jy;
Jy=function(t,
e,
n){
if(t!==null)if(t.memoizedProps!==e.pendingProps||vn.current)gn=!0;
else{
if(!(t.lanes&n)&&!(e.flags&128))return gn=!1,
Aw(t,
e,
n);
gn=!!(t.flags&131072)
}
else gn=!1,
_t&&e.flags&1048576&&iy(e,
Jc,
e.index);
switch(e.lanes=0,
e.tag){
case 2:var i=e.type;
Cc(t,
e),
t=e.pendingProps;
var r=Uo(e,
tn.current);
vo(e,
n),
r=Bp(null,
e,
i,
t,
r,
n);
var s=zp();
return e.flags|=1,
typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,
e.memoizedState=null,
e.updateQueue=null,
_n(i)?(s=!0,
Zc(e)):s=!1,
e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,
Np(e),
r.updater=Ru,
e.stateNode=r,
r._reactInternals=e,
Wf(e,
i,
t,
n),
e=Yf(null,
e,
i,
!0,
s,
n)):(e.tag=0,
_t&&s&&bp(e),
an(null,
e,
r,
n),
e=e.child),
e;
case 16:i=e.elementType;
e:{
switch(Cc(t,
e),
t=e.pendingProps,
r=i._init,
i=r(i._payload),
e.type=i,
r=e.tag=Hw(i),
t=Jn(i,
t),
r){
case 0:e=jf(null,
e,
i,
t,
n);
break e;
case 1:e=Ug(null,
e,
i,
t,
n);
break e;
case 11:e=Ig(null,
e,
i,
t,
n);
break e;
case 14:e=Ng(null,
e,
i,
Jn(i.type,
t),
n);
break e
}
throw Error(ie(306,
i,
""))
}
return e;
case 0:return i=e.type,
r=e.pendingProps,
r=e.elementType===i?r:Jn(i,
r),
jf(t,
e,
i,
r,
n);
case 1:return i=e.type,
r=e.pendingProps,
r=e.elementType===i?r:Jn(i,
r),
Ug(t,
e,
i,
r,
n);
case 3:e:{
if(Oy(e),
t===null)throw Error(ie(387));
i=e.pendingProps,
s=e.memoizedState,
r=s.element,
cy(t,
e),
nu(e,
i,
null,
n);
var o=e.memoizedState;
if(i=o.element,
s.isDehydrated)if(s={
element:i,
isDehydrated:!1,
cache:o.cache,
pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,
transitions:o.transitions
}
,
e.updateQueue.baseState=s,
e.memoizedState=s,
e.flags&256){
r=Bo(Error(ie(423)),
e),
e=Og(t,
e,
i,
n,
r);
break e
}
else if(i!==r){
r=Bo(Error(ie(424)),
e),
e=Og(t,
e,
i,
n,
r);
break e
}
else for(Pn=Lr(e.stateNode.containerInfo.firstChild),
Dn=e,
_t=!0,
ii=null,
n=ay(e,
null,
i,
n),
e.child=n;
n;
)n.flags=n.flags&-3|4096,
n=n.sibling;
else{
if(Oo(),
i===r){
e=Ki(t,
e,
n);
break e
}
an(t,
e,
i,
n)
}
e=e.child
}
return e;
case 5:return uy(e),
t===null&&Hf(e),
i=e.type,
r=e.pendingProps,
s=t!==null?t.memoizedProps:null,
o=r.children,
Of(i,
r)?o=null:s!==null&&Of(i,
s)&&(e.flags|=32),
Uy(t,
e),
an(t,
e,
o,
n),
e.child;
case 6:return t===null&&Hf(e),
null;
case 13:return Fy(t,
e,
n);
case 4:return Up(e,
e.stateNode.containerInfo),
i=e.pendingProps,
t===null?e.child=Fo(e,
null,
i,
n):an(t,
e,
i,
n),
e.child;
case 11:return i=e.type,
r=e.pendingProps,
r=e.elementType===i?r:Jn(i,
r),
Ig(t,
e,
i,
r,
n);
case 7:return an(t,
e,
e.pendingProps,
n),
e.child;
case 8:return an(t,
e,
e.pendingProps.children,
n),
e.child;
case 12:return an(t,
e,
e.pendingProps.children,
n),
e.child;
case 10:e:{
if(i=e.type._context,
r=e.pendingProps,
s=e.memoizedProps,
o=r.value,
ft(eu,
i._currentValue),
i._currentValue=o,
s!==null)if(ui(s.value,
o)){
if(s.children===r.children&&!vn.current){
e=Ki(t,
e,
n);
break e
}

}
else for(s=e.child,
s!==null&&(s.return=e);
s!==null;
){
var a=s.dependencies;
if(a!==null){
o=s.child;
for(var l=a.firstContext;
l!==null;
){
if(l.context===i){
if(s.tag===1){
l=Xi(-1,
n&-n),
l.tag=2;
var c=s.updateQueue;
if(c!==null){
c=c.shared;
var d=c.pending;
d===null?l.next=l:(l.next=d.next,
d.next=l),
c.pending=l
}

}
s.lanes|=n,
l=s.alternate,
l!==null&&(l.lanes|=n),
Vf(s.return,
n,
e),
a.lanes|=n;
break
}
l=l.next
}

}
else if(s.tag===10)o=s.type===e.type?null:s.child;
else if(s.tag===18){
if(o=s.return,
o===null)throw Error(ie(341));
o.lanes|=n,
a=o.alternate,
a!==null&&(a.lanes|=n),
Vf(o,
n,
e),
o=s.sibling
}
else o=s.child;
if(o!==null)o.return=s;
else for(o=s;
o!==null;
){
if(o===e){
o=null;
break
}
if(s=o.sibling,
s!==null){
s.return=o.return,
o=s;
break
}
o=o.return
}
s=o
}
an(t,
e,
r.children,
n),
e=e.child
}
return e;
case 9:return r=e.type,
i=e.pendingProps.children,
vo(e,
n),
r=Yn(r),
i=i(r),
e.flags|=1,
an(t,
e,
i,
n),
e.child;
case 14:return i=e.type,
r=Jn(i,
e.pendingProps),
r=Jn(i.type,
r),
Ng(t,
e,
i,
r,
n);
case 15:return Iy(t,
e,
e.type,
e.pendingProps,
n);
case 17:return i=e.type,
r=e.pendingProps,
r=e.elementType===i?r:Jn(i,
r),
Cc(t,
e),
e.tag=1,
_n(i)?(t=!0,
Zc(e)):t=!1,
vo(e,
n),
Py(e,
i,
r),
Wf(e,
i,
r,
n),
Yf(null,
e,
i,
!0,
t,
n);
case 19:return ky(t,
e,
n);
case 22:return Ny(t,
e,
n)
}
throw Error(ie(156,
e.tag))
}
;
function ex(t,
e){
return b0(t,
e)
}
function zw(t,
e,
n,
i){
this.tag=t,
this.key=n,
this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,
this.index=0,
this.ref=null,
this.pendingProps=e,
this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,
this.mode=i,
this.subtreeFlags=this.flags=0,
this.deletions=null,
this.childLanes=this.lanes=0,
this.alternate=null
}
function Xn(t,
e,
n,
i){
return new zw(t,
e,
n,
i)
}
function Kp(t){
return t=t.prototype,
!(!t||!t.isReactComponent)
}
function Hw(t){
if(typeof t=="function")return Kp(t)?1:0;
if(t!=null){
if(t=t.$$typeof,
t===mp)return 11;
if(t===gp)return 14
}
return 2
}
function Or(t,
e){
var n=t.alternate;
return n===null?(n=Xn(t.tag,
e,
t.key,
t.mode),
n.elementType=t.elementType,
n.type=t.type,
n.stateNode=t.stateNode,
n.alternate=t,
t.alternate=n):(n.pendingProps=e,
n.type=t.type,
n.flags=0,
n.subtreeFlags=0,
n.deletions=null),
n.flags=t.flags&14680064,
n.childLanes=t.childLanes,
n.lanes=t.lanes,
n.child=t.child,
n.memoizedProps=t.memoizedProps,
n.memoizedState=t.memoizedState,
n.updateQueue=t.updateQueue,
e=t.dependencies,
n.dependencies=e===null?null:{
lanes:e.lanes,
firstContext:e.firstContext
}
,
n.sibling=t.sibling,
n.index=t.index,
n.ref=t.ref,
n
}
function Dc(t,
e,
n,
i,
r,
s){
var o=2;
if(i=t,
typeof t=="function")Kp(t)&&(o=1);
else if(typeof t=="string")o=5;
else e:switch(t){
case Zs:return vs(n.children,
r,
s,
e);
case pp:o=8,
r|=8;
break;
case pf:return t=Xn(12,
n,
e,
r|2),
t.elementType=pf,
t.lanes=s,
t;
case mf:return t=Xn(13,
n,
e,
r),
t.elementType=mf,
t.lanes=s,
t;
case gf:return t=Xn(19,
n,
e,
r),
t.elementType=gf,
t.lanes=s,
t;
case u0:return Lu(n,
r,
s,
e);
default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){
case l0:o=10;
break e;
case c0:o=9;
break e;
case mp:o=11;
break e;
case gp:o=14;
break e;
case pr:o=16,
i=null;
break e
}
throw Error(ie(130,
t==null?t:typeof t,
""))
}
return e=Xn(o,
n,
e,
r),
e.elementType=t,
e.type=i,
e.lanes=s,
e
}
function vs(t,
e,
n,
i){
return t=Xn(7,
t,
i,
e),
t.lanes=n,
t
}
function Lu(t,
e,
n,
i){
return t=Xn(22,
t,
i,
e),
t.elementType=u0,
t.lanes=n,
t.stateNode={
isHidden:!1
}
,
t
}
function Td(t,
e,
n){
return t=Xn(6,
t,
null,
e),
t.lanes=n,
t
}
function Ad(t,
e,
n){
return e=Xn(4,
t.children!==null?t.children:[],
t.key,
e),
e.lanes=n,
e.stateNode={
containerInfo:t.containerInfo,
pendingChildren:null,
implementation:t.implementation
}
,
e
}
function Vw(t,
e,
n,
i,
r){
this.tag=e,
this.containerInfo=t,
this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,
this.timeoutHandle=-1,
this.callbackNode=this.pendingContext=this.context=null,
this.callbackPriority=0,
this.eventTimes=od(0),
this.expirationTimes=od(-1),
this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,
this.entanglements=od(0),
this.identifierPrefix=i,
this.onRecoverableError=r,
this.mutableSourceEagerHydrationData=null
}
function Zp(t,
e,
n,
i,
r,
s,
o,
a,
l){
return t=new Vw(t,
e,
n,
a,
l),
e===1?(e=1,
s===!0&&(e|=8)):e=0,
s=Xn(3,
null,
null,
e),
t.current=s,
s.stateNode=t,
s.memoizedState={
element:i,
isDehydrated:n,
cache:null,
transitions:null,
pendingSuspenseBoundaries:null
}
,
Np(s),
t
}
function Gw(t,
e,
n){
var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;
return{
$$typeof:Ks,
key:i==null?null:""+i,
children:t,
containerInfo:e,
implementation:n
}

}
function tx(t){
if(!t)return zr;
t=t._reactInternals;
e:{
if(Rs(t)!==t||t.tag!==1)throw Error(ie(170));
var e=t;
do{
switch(e.tag){
case 3:e=e.stateNode.context;
break e;
case 1:if(_n(e.type)){
e=e.stateNode.__reactInternalMemoizedMergedChildContext;
break e
}

}
e=e.return
}
while(e!==null);
throw Error(ie(171))
}
if(t.tag===1){
var n=t.type;
if(_n(n))return ty(t,
n,
e)
}
return e
}
function nx(t,
e,
n,
i,
r,
s,
o,
a,
l){
return t=Zp(n,
i,
!0,
t,
r,
s,
o,
a,
l),
t.context=tx(null),
n=t.current,
i=cn(),
r=Ur(n),
s=Xi(i,
r),
s.callback=e??null,
Ir(n,
s,
r),
t.current.lanes=r,
pl(t,
r,
i),
yn(t,
i),
t
}
function Iu(t,
e,
n,
i){
var r=e.current,
s=cn(),
o=Ur(r);
return n=tx(n),
e.context===null?e.context=n:e.pendingContext=n,
e=Xi(s,
o),
e.payload={
element:t
}
,
i=i===void 0?null:i,
i!==null&&(e.callback=i),
t=Ir(r,
e,
o),
t!==null&&(ai(t,
r,
o,
s),
Tc(t,
r,
o)),
o
}
function uu(t){
if(t=t.current,
!t.child)return null;
switch(t.child.tag){
case 5:return t.child.stateNode;
default:return t.child.stateNode
}

}
function jg(t,
e){
if(t=t.memoizedState,
t!==null&&t.dehydrated!==null){
var n=t.retryLane;
t.retryLane=n!==0&&n<e?n:e
}

}
function Qp(t,
e){
jg(t,
e),
(t=t.alternate)&&jg(t,
e)
}
function Ww(){
return null
}
var ix=typeof reportError=="function"?reportError:function(t){
console.error(t)
}
;
function Jp(t){
this._internalRoot=t
}
Nu.prototype.render=Jp.prototype.render=function(t){
var e=this._internalRoot;
if(e===null)throw Error(ie(409));
Iu(t,
e,
null,
null)
}
;
Nu.prototype.unmount=Jp.prototype.unmount=function(){
var t=this._internalRoot;
if(t!==null){
this._internalRoot=null;
var e=t.containerInfo;
Es(function(){
Iu(null,
t,
null,
null)
}
),
e[qi]=null
}

}
;
function Nu(t){
this._internalRoot=t
}
Nu.prototype.unstable_scheduleHydration=function(t){
if(t){
var e=N0();
t={
blockedOn:null,
target:t,
priority:e
}
;
for(var n=0;
n<_r.length&&e!==0&&e<_r[n].priority;
n++);
_r.splice(n,
0,
t),
n===0&&O0(t)
}

}
;
function em(t){
return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)
}
function Uu(t){
return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))
}
function Yg(){

}
function Xw(t,
e,
n,
i,
r){
if(r){
if(typeof i=="function"){
var s=i;
i=function(){
var c=uu(o);
s.call(c)
}

}
var o=nx(e,
i,
t,
0,
null,
!1,
!1,
"",
Yg);
return t._reactRootContainer=o,
t[qi]=o.current,
Ya(t.nodeType===8?t.parentNode:t),
Es(),
o
}
for(;
r=t.lastChild;
)t.removeChild(r);
if(typeof i=="function"){
var a=i;
i=function(){
var c=uu(l);
a.call(c)
}

}
var l=Zp(t,
0,
!1,
null,
null,
!1,
!1,
"",
Yg);
return t._reactRootContainer=l,
t[qi]=l.current,
Ya(t.nodeType===8?t.parentNode:t),
Es(function(){
Iu(e,
l,
n,
i)
}
),
l
}
function Ou(t,
e,
n,
i,
r){
var s=n._reactRootContainer;
if(s){
var o=s;
if(typeof r=="function"){
var a=r;
r=function(){
var l=uu(o);
a.call(l)
}

}
Iu(e,
o,
t,
r)
}
else o=Xw(n,
e,
t,
r,
i);
return uu(o)
}
L0=function(t){
switch(t.tag){
case 3:var e=t.stateNode;
if(e.current.memoizedState.isDehydrated){
var n=Ma(e.pendingLanes);
n!==0&&(yp(e,
n|1),
yn(e,
Rt()),
!(Qe&6)&&(zo=Rt()+500,
Yr()))
}
break;
case 13:Es(function(){
var i=$i(t,
1);
if(i!==null){
var r=cn();
ai(i,
t,
1,
r)
}

}
),
Qp(t,
1)
}

}
;
xp=function(t){
if(t.tag===13){
var e=$i(t,
134217728);
if(e!==null){
var n=cn();
ai(e,
t,
134217728,
n)
}
Qp(t,
134217728)
}

}
;
I0=function(t){
if(t.tag===13){
var e=Ur(t),
n=$i(t,
e);
if(n!==null){
var i=cn();
ai(n,
t,
e,
i)
}
Qp(t,
e)
}

}
;
N0=function(){
return st
}
;
U0=function(t,
e){
var n=st;
try{
return st=t,
e()
}
finally{
st=n
}

}
;
Af=function(t,
e,
n){
switch(e){
case"input":if(yf(t,
n),
e=n.name,
n.type==="radio"&&e!=null){
for(n=t;
n.parentNode;
)n=n.parentNode;
for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),
e=0;
e<n.length;
e++){
var i=n[e];
if(i!==t&&i.form===t.form){
var r=Au(i);
if(!r)throw Error(ie(90));
f0(i),
yf(i,
r)
}

}

}
break;
case"textarea":p0(t,
n);
break;
case"select":e=n.value,
e!=null&&ho(t,
!!n.multiple,
e,
!1)
}

}
;
S0=Yp;
E0=Es;
var jw={
usingClientEntryPoint:!1,
Events:[gl,
to,
Au,
y0,
x0,
Yp]
}
,
ha={
findFiberByHostInstance:as,
bundleType:0,
version:"18.3.1",
rendererPackageName:"react-dom"
}
,
Yw={
bundleType:ha.bundleType,
version:ha.version,
rendererPackageName:ha.rendererPackageName,
rendererConfig:ha.rendererConfig,
overrideHookState:null,
overrideHookStateDeletePath:null,
overrideHookStateRenamePath:null,
overrideProps:null,
overridePropsDeletePath:null,
overridePropsRenamePath:null,
setErrorHandler:null,
setSuspenseHandler:null,
scheduleUpdate:null,
currentDispatcherRef:nr.ReactCurrentDispatcher,
findHostInstanceByFiber:function(t){
return t=T0(t),
t===null?null:t.stateNode
}
,
findFiberByHostInstance:ha.findFiberByHostInstance||Ww,
findHostInstancesForRefresh:null,
scheduleRefresh:null,
scheduleRoot:null,
setRefreshHandler:null,
getCurrentFiber:null,
reconcilerVersion:"18.3.1-next-f1338f8080-20240426"
}
;
if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){
var Gl=__REACT_DEVTOOLS_GLOBAL_HOOK__;
if(!Gl.isDisabled&&Gl.supportsFiber)try{
Eu=Gl.inject(Yw),
wi=Gl
}
catch{

}

}
On.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jw;
On.createPortal=function(t,
e){
var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;
if(!em(e))throw Error(ie(200));
return Gw(t,
e,
null,
n)
}
;
On.createRoot=function(t,
e){
if(!em(t))throw Error(ie(299));
var n=!1,
i="",
r=ix;
return e!=null&&(e.unstable_strictMode===!0&&(n=!0),
e.identifierPrefix!==void 0&&(i=e.identifierPrefix),
e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),
e=Zp(t,
1,
!1,
null,
null,
n,
!1,
i,
r),
t[qi]=e.current,
Ya(t.nodeType===8?t.parentNode:t),
new Jp(e)
}
;
On.findDOMNode=function(t){
if(t==null)return null;
if(t.nodeType===1)return t;
var e=t._reactInternals;
if(e===void 0)throw typeof t.render=="function"?Error(ie(188)):(t=Object.keys(t).join(",
"),
Error(ie(268,
t)));
return t=T0(e),
t=t===null?null:t.stateNode,
t
}
;
On.flushSync=function(t){
return Es(t)
}
;
On.hydrate=function(t,
e,
n){
if(!Uu(e))throw Error(ie(200));
return Ou(null,
t,
e,
!0,
n)
}
;
On.hydrateRoot=function(t,
e,
n){
if(!em(t))throw Error(ie(405));
var i=n!=null&&n.hydratedSources||null,
r=!1,
s="",
o=ix;
if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),
n.identifierPrefix!==void 0&&(s=n.identifierPrefix),
n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),
e=nx(e,
null,
t,
1,
n??null,
r,
!1,
s,
o),
t[qi]=e.current,
Ya(t),
i)for(t=0;
t<i.length;
t++)n=i[t],
r=n._getVersion,
r=r(n._source),
e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,
r]:e.mutableSourceEagerHydrationData.push(n,
r);
return new Nu(e)
}
;
On.render=function(t,
e,
n){
if(!Uu(e))throw Error(ie(200));
return Ou(null,
t,
e,
!1,
n)
}
;
On.unmountComponentAtNode=function(t){
if(!Uu(t))throw Error(ie(40));
return t._reactRootContainer?(Es(function(){
Ou(null,
null,
t,
!1,
function(){
t._reactRootContainer=null,
t[qi]=null
}
)
}
),
!0):!1
}
;
On.unstable_batchedUpdates=Yp;
On.unstable_renderSubtreeIntoContainer=function(t,
e,
n,
i){
if(!Uu(n))throw Error(ie(200));
if(t==null||t._reactInternals===void 0)throw Error(ie(38));
return Ou(t,
e,
n,
!1,
i)
}
;
On.version="18.3.1-next-f1338f8080-20240426";
function rx(){
if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{
__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rx)
}
catch(t){
console.error(t)
}

}
rx(),
r0.exports=On;
var _l=r0.exports;
const qw=j_(_l);
var sx,
qg=_l;
sx=qg.createRoot,
qg.hydrateRoot;
function $w(t,
e){
if(t instanceof RegExp)return{
keys:!1,
pattern:t
}
;
var n,
i,
r,
s,
o=[],
a="",
l=t.split("/");
for(l[0]||l.shift();
r=l.shift();
)n=r[0],
n==="*"?(o.push(n),
a+=r[1]==="?"?"(?:/(.*))?":"/(.*)"):n===":"?(i=r.indexOf("?",
1),
s=r.indexOf(".",
1),
o.push(r.substring(1,
~i?i:~s?s:r.length)),
a+=~i&&!~s?"(?:/([^/]+?))?":"/([^/]+?)",
~s&&(a+=(~i?"?":"")+"\\"+r.substring(s))):a+="/"+r;
return{
keys:o,
pattern:new RegExp("^"+a+(e?"(?=$|/)":"/?$"),
"i")
}

}
var ox={
exports:{

}

}
,
ax={

}
;
/**
 * @license React
 * use-sync-external-store-shim.production.min.js
 *
 * Copyright (c) Facebook,
 Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ho=I;
function Kw(t,
e){
return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e
}
var Zw=typeof Object.is=="function"?Object.is:Kw,
Qw=Ho.useState,
Jw=Ho.useEffect,
eT=Ho.useLayoutEffect,
tT=Ho.useDebugValue;
function nT(t,
e){
var n=e(),
i=Qw({
inst:{
value:n,
getSnapshot:e
}

}
),
r=i[0].inst,
s=i[1];
return eT(function(){
r.value=n,
r.getSnapshot=e,
bd(r)&&s({
inst:r
}
)
}
,
[t,
n,
e]),
Jw(function(){
return bd(r)&&s({
inst:r
}
),
t(function(){
bd(r)&&s({
inst:r
}
)
}
)
}
,
[t]),
tT(n),
n
}
function bd(t){
var e=t.getSnapshot;
t=t.value;
try{
var n=e();
return!Zw(t,
n)
}
catch{
return!0
}

}
function iT(t,
e){
return e()
}
var rT=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?iT:nT;
ax.useSyncExternalStore=Ho.useSyncExternalStore!==void 0?Ho.useSyncExternalStore:rT;
ox.exports=ax;
var sT=ox.exports;
const oT=FE.useInsertionEffect,
aT=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",
lT=aT?I.useLayoutEffect:I.useEffect,
cT=oT||lT,
lx=t=>{
const e=I.useRef([t,
(...n)=>e[0](...n)]).current;
return cT(()=>{
e[0]=t
}
),
e[1]
}
,
uT="popstate",
tm="pushState",
nm="replaceState",
dT="hashchange",
$g=[uT,
tm,
nm,
dT],
fT=t=>{
for(const e of $g)addEventListener(e,
t);
return()=>{
for(const e of $g)removeEventListener(e,
t)
}

}
,
cx=(t,
e)=>sT.useSyncExternalStore(fT,
t,
e),
hT=()=>location.search,
pT=({
ssrSearch:t=""
}
={

}
)=>cx(hT,
()=>t),
Kg=()=>location.pathname,
mT=({
ssrPath:t
}
={

}
)=>cx(Kg,
t?()=>t:Kg),
gT=(t,
{
replace:e=!1,
state:n=null
}
={

}
)=>history[e?nm:tm](n,
"",
t),
vT=(t={

}
)=>[mT(t),
gT],
Zg=Symbol.for("wouter_v3");
if(typeof history<"u"&&typeof window[Zg]>"u"){
for(const t of[tm,
nm]){
const e=history[t];
history[t]=function(){
const n=e.apply(this,
arguments),
i=new Event(t);
return i.arguments=arguments,
dispatchEvent(i),
n
}

}
Object.defineProperty(window,
Zg,
{
value:!0
}
)
}
const _T=(t,
e)=>e.toLowerCase().indexOf(t.toLowerCase())?"~"+e:e.slice(t.length)||"/",
ux=(t="")=>t==="/"?"":t,
yT=(t,
e)=>t[0]==="~"?t.slice(1):ux(e)+t,
xT=(t="",
e)=>_T(Qg(ux(t)),
Qg(e)),
Qg=t=>{
try{
return decodeURI(t)
}
catch{
return t
}

}
,
dx={
hook:vT,
searchHook:pT,
parser:$w,
base:"",
ssrPath:void 0,
ssrSearch:void 0,
hrefs:t=>t
}
,
fx=I.createContext(dx),
Fu=()=>I.useContext(fx),
hx={

}
,
px=I.createContext(hx),
ST=()=>I.useContext(px),
im=t=>{
const[e,
n]=t.hook(t);
return[xT(t.base,
e),
lx((i,
r)=>n(yT(i,
t.base),
r))]
}
,
mx=(t,
e,
n,
i)=>{
const{
pattern:r,
keys:s
}
=e instanceof RegExp?{
keys:!1,
pattern:e
}
:t(e||"*",
i),
o=r.exec(n)||[],
[a,
...l]=o;
return a!==void 0?[!0,
(()=>{
const c=s!==!1?Object.fromEntries(s.map((f,
h)=>[f,
l[h]])):o.groups;
let d={
...l
}
;
return c&&Object.assign(d,
c),
d
}
)(),
...i?[a]:[]]:[!1,
null]
}
,
ET=({
children:t,
...e
}
)=>{
var d,
f;
const n=Fu(),
i=e.hook?dx:n;
let r=i;
const[s,
o]=((d=e.ssrPath)==null?void 0:d.split("?"))??[];
o&&(e.ssrSearch=o,
e.ssrPath=s),
e.hrefs=e.hrefs??((f=e.hook)==null?void 0:f.hrefs);
let a=I.useRef({

}
),
l=a.current,
c=l;
for(let h in i){
const m=h==="base"?i[h]+(e[h]||""):e[h]||i[h];
l===c&&m!==c[h]&&(a.current=c={
...c
}
),
c[h]=m,
m!==i[h]&&(r=c)
}
return I.createElement(fx.Provider,
{
value:r,
children:t
}
)
}
,
Jg=({
children:t,
component:e
}
,
n)=>e?I.createElement(e,
{
params:n
}
):typeof t=="function"?t(n):t,
MT=t=>{
let e=I.useRef(hx),
n=e.current;
for(const i in t)t[i]!==n[i]&&(n=t);
return Object.keys(t).length===0&&(n=t),
e.current=n
}
,
ev=({
path:t,
nest:e,
match:n,
...i
}
)=>{
const r=Fu(),
[s]=im(r),
[o,
a,
l]=n??mx(r.parser,
t,
s,
e),
c=MT({
...ST(),
...a
}
);
if(!o)return null;
const d=l?I.createElement(ET,
{
base:l
}
,
Jg(i,
c)):Jg(i,
c);
return I.createElement(px.Provider,
{
value:c,
children:d
}
)
}
;
I.forwardRef((t,
e)=>{
const n=Fu(),
[i,
r]=im(n),
{
to:s="",
href:o=s,
onClick:a,
asChild:l,
children:c,
className:d,
replace:f,
state:h,
...m
}
=t,
_=lx(p=>{
p.ctrlKey||p.metaKey||p.altKey||p.shiftKey||p.button!==0||(a==null||a(p),
p.defaultPrevented||(p.preventDefault(),
r(o,
t)))
}
),
g=n.hrefs(o[0]==="~"?o.slice(1):n.base+o,
n);
return l&&I.isValidElement(c)?I.cloneElement(c,
{
onClick:_,
href:g
}
):I.createElement("a",
{
...m,
onClick:_,
href:g,
className:d!=null&&d.call?d(i===o):d,
children:c,
ref:e
}
)
}
);
const gx=t=>Array.isArray(t)?t.flatMap(e=>gx(e&&e.type===I.Fragment?e.props.children:e)):[t],
wT=({
children:t,
location:e
}
)=>{
const n=Fu(),
[i]=im(n);
for(const r of gx(t)){
let s=0;
if(I.isValidElement(r)&&(s=mx(n.parser,
r.props.path,
e||i,
r.props.nest))[0])return I.cloneElement(r,
{
match:s
}
)
}
return null
}
;
var ku=class{
constructor(){
this.listeners=new Set,
this.subscribe=this.subscribe.bind(this)
}
subscribe(t){
return this.listeners.add(t),
this.onSubscribe(),
()=>{
this.listeners.delete(t),
this.onUnsubscribe()
}

}
hasListeners(){
return this.listeners.size>0
}
onSubscribe(){

}
onUnsubscribe(){

}

}
,
Bu=typeof window>"u"||"Deno"in globalThis;
function ei(){

}
function TT(t,
e){
return typeof t=="function"?t(e):t
}
function AT(t){
return typeof t=="number"&&t>=0&&t!==1/0
}
function bT(t,
e){
return Math.max(t+(e||0)-Date.now(),
0)
}
function tv(t,
e){
return typeof t=="function"?t(e):t
}
function CT(t,
e){
return typeof t=="function"?t(e):t
}
function nv(t,
e){
const{
type:n="all",
exact:i,
fetchStatus:r,
predicate:s,
queryKey:o,
stale:a
}
=t;
if(o){
if(i){
if(e.queryHash!==rm(o,
e.options))return!1
}
else if(!il(e.queryKey,
o))return!1
}
if(n!=="all"){
const l=e.isActive();
if(n==="active"&&!l||n==="inactive"&&l)return!1
}
return!(typeof a=="boolean"&&e.isStale()!==a||r&&r!==e.state.fetchStatus||s&&!s(e))
}
function iv(t,
e){
const{
exact:n,
status:i,
predicate:r,
mutationKey:s
}
=t;
if(s){
if(!e.options.mutationKey)return!1;
if(n){
if(nl(e.options.mutationKey)!==nl(s))return!1
}
else if(!il(e.options.mutationKey,
s))return!1
}
return!(i&&e.state.status!==i||r&&!r(e))
}
function rm(t,
e){
return((e==null?void 0:e.queryKeyHashFn)||nl)(t)
}
function nl(t){
return JSON.stringify(t,
(e,
n)=>sh(n)?Object.keys(n).sort().reduce((i,
r)=>(i[r]=n[r],
i),
{

}
):n)
}
function il(t,
e){
return t===e?!0:typeof t!=typeof e?!1:t&&e&&typeof t=="object"&&typeof e=="object"?!Object.keys(e).some(n=>!il(t[n],
e[n])):!1
}
function vx(t,
e){
if(t===e)return t;
const n=rv(t)&&rv(e);
if(n||sh(t)&&sh(e)){
const i=n?t:Object.keys(t),
r=i.length,
s=n?e:Object.keys(e),
o=s.length,
a=n?[]:{

}
;
let l=0;
for(let c=0;
c<o;
c++){
const d=n?c:s[c];
(!n&&i.includes(d)||n)&&t[d]===void 0&&e[d]===void 0?(a[d]=void 0,
l++):(a[d]=vx(t[d],
e[d]),
a[d]===t[d]&&t[d]!==void 0&&l++)
}
return r===o&&l===r?t:a
}
return e
}
function rv(t){
return Array.isArray(t)&&t.length===Object.keys(t).length
}
function sh(t){
if(!sv(t))return!1;
const e=t.constructor;
if(e===void 0)return!0;
const n=e.prototype;
return!(!sv(n)||!n.hasOwnProperty("isPrototypeOf")||Object.getPrototypeOf(t)!==Object.prototype)
}
function sv(t){
return Object.prototype.toString.call(t)==="[object Object]"
}
function RT(t){
return new Promise(e=>{
setTimeout(e,
t)
}
)
}
function PT(t,
e,
n){
return typeof n.structuralSharing=="function"?n.structuralSharing(t,
e):n.structuralSharing!==!1?vx(t,
e):e
}
function DT(t,
e,
n=0){
const i=[...t,
e];
return n&&i.length>n?i.slice(1):i
}
function LT(t,
e,
n=0){
const i=[e,
...t];
return n&&i.length>n?i.slice(0,
-1):i
}
var sm=Symbol();
function _x(t,
e){
return!t.queryFn&&(e!=null&&e.initialPromise)?()=>e.initialPromise:!t.queryFn||t.queryFn===sm?()=>Promise.reject(new Error(`Missing queryFn: '${
t.queryHash
}
'`)):t.queryFn
}
var fs,
Sr,
To,
k_,
IT=(k_=class extends ku{
constructor(){
super();
it(this,
fs);
it(this,
Sr);
it(this,
To);
Ge(this,
To,
e=>{
if(!Bu&&window.addEventListener){
const n=()=>e();
return window.addEventListener("visibilitychange",
n,
!1),
()=>{
window.removeEventListener("visibilitychange",
n)
}

}

}
)
}
onSubscribe(){
J(this,
Sr)||this.setEventListener(J(this,
To))
}
onUnsubscribe(){
var e;
this.hasListeners()||((e=J(this,
Sr))==null||e.call(this),
Ge(this,
Sr,
void 0))
}
setEventListener(e){
var n;
Ge(this,
To,
e),
(n=J(this,
Sr))==null||n.call(this),
Ge(this,
Sr,
e(i=>{
typeof i=="boolean"?this.setFocused(i):this.onFocus()
}
))
}
setFocused(e){
J(this,
fs)!==e&&(Ge(this,
fs,
e),
this.onFocus())
}
onFocus(){
const e=this.isFocused();
this.listeners.forEach(n=>{
n(e)
}
)
}
isFocused(){
var e;
return typeof J(this,
fs)=="boolean"?J(this,
fs):((e=globalThis.document)==null?void 0:e.visibilityState)!=="hidden"
}

}
,
fs=new WeakMap,
Sr=new WeakMap,
To=new WeakMap,
k_),
yx=new IT,
Ao,
Er,
bo,
B_,
NT=(B_=class extends ku{
constructor(){
super();
it(this,
Ao,
!0);
it(this,
Er);
it(this,
bo);
Ge(this,
bo,
e=>{
if(!Bu&&window.addEventListener){
const n=()=>e(!0),
i=()=>e(!1);
return window.addEventListener("online",
n,
!1),
window.addEventListener("offline",
i,
!1),
()=>{
window.removeEventListener("online",
n),
window.removeEventListener("offline",
i)
}

}

}
)
}
onSubscribe(){
J(this,
Er)||this.setEventListener(J(this,
bo))
}
onUnsubscribe(){
var e;
this.hasListeners()||((e=J(this,
Er))==null||e.call(this),
Ge(this,
Er,
void 0))
}
setEventListener(e){
var n;
Ge(this,
bo,
e),
(n=J(this,
Er))==null||n.call(this),
Ge(this,
Er,
e(this.setOnline.bind(this)))
}
setOnline(e){
J(this,
Ao)!==e&&(Ge(this,
Ao,
e),
this.listeners.forEach(i=>{
i(e)
}
))
}
isOnline(){
return J(this,
Ao)
}

}
,
Ao=new WeakMap,
Er=new WeakMap,
bo=new WeakMap,
B_),
du=new NT;
function UT(){
let t,
e;
const n=new Promise((r,
s)=>{
t=r,
e=s
}
);
n.status="pending",
n.catch(()=>{

}
);
function i(r){
Object.assign(n,
r),
delete n.resolve,
delete n.reject
}
return n.resolve=r=>{
i({
status:"fulfilled",
value:r
}
),
t(r)
}
,
n.reject=r=>{
i({
status:"rejected",
reason:r
}
),
e(r)
}
,
n
}
function OT(t){
return Math.min(1e3*2**t,
3e4)
}
function xx(t){
return(t??"online")==="online"?du.isOnline():!0
}
var Sx=class extends Error{
constructor(t){
super("CancelledError"),
this.revert=t==null?void 0:t.revert,
this.silent=t==null?void 0:t.silent
}

}
;
function Cd(t){
return t instanceof Sx
}
function Ex(t){
let e=!1,
n=0,
i=!1,
r;
const s=UT(),
o=g=>{
var p;
i||(h(new Sx(g)),
(p=t.abort)==null||p.call(t))
}
,
a=()=>{
e=!0
}
,
l=()=>{
e=!1
}
,
c=()=>yx.isFocused()&&(t.networkMode==="always"||du.isOnline())&&t.canRun(),
d=()=>xx(t.networkMode)&&t.canRun(),
f=g=>{
var p;
i||(i=!0,
(p=t.onSuccess)==null||p.call(t,
g),
r==null||r(),
s.resolve(g))
}
,
h=g=>{
var p;
i||(i=!0,
(p=t.onError)==null||p.call(t,
g),
r==null||r(),
s.reject(g))
}
,
m=()=>new Promise(g=>{
var p;
r=u=>{
(i||c())&&g(u)
}
,
(p=t.onPause)==null||p.call(t)
}
).then(()=>{
var g;
r=void 0,
i||(g=t.onContinue)==null||g.call(t)
}
),
_=()=>{
if(i)return;
let g;
const p=n===0?t.initialPromise:void 0;
try{
g=p??t.fn()
}
catch(u){
g=Promise.reject(u)
}
Promise.resolve(g).then(f).catch(u=>{
var A;
if(i)return;
const y=t.retry??(Bu?0:3),
v=t.retryDelay??OT,
x=typeof v=="function"?v(n,
u):v,
E=y===!0||typeof y=="number"&&n<y||typeof y=="function"&&y(n,
u);
if(e||!E){
h(u);
return
}
n++,
(A=t.onFail)==null||A.call(t,
n,
u),
RT(x).then(()=>c()?void 0:m()).then(()=>{
e?h(u):_()
}
)
}
)
}
;
return{
promise:s,
cancel:o,
continue:()=>(r==null||r(),
s),
cancelRetry:a,
continueRetry:l,
canStart:d,
start:()=>(d()?_():m().then(_),
s)
}

}
function FT(){
let t=[],
e=0,
n=a=>{
a()
}
,
i=a=>{
a()
}
,
r=a=>setTimeout(a,
0);
const s=a=>{
e?t.push(a):r(()=>{
n(a)
}
)
}
,
o=()=>{
const a=t;
t=[],
a.length&&r(()=>{
i(()=>{
a.forEach(l=>{
n(l)
}
)
}
)
}
)
}
;
return{
batch:a=>{
let l;
e++;
try{
l=a()
}
finally{
e--,
e||o()
}
return l
}
,
batchCalls:a=>(...l)=>{
s(()=>{
a(...l)
}
)
}
,
schedule:s,
setNotifyFunction:a=>{
n=a
}
,
setBatchNotifyFunction:a=>{
i=a
}
,
setScheduler:a=>{
r=a
}

}

}
var ln=FT(),
hs,
z_,
Mx=(z_=class{
constructor(){
it(this,
hs)
}
destroy(){
this.clearGcTimeout()
}
scheduleGc(){
this.clearGcTimeout(),
AT(this.gcTime)&&Ge(this,
hs,
setTimeout(()=>{
this.optionalRemove()
}
,
this.gcTime))
}
updateGcTime(t){
this.gcTime=Math.max(this.gcTime||0,
t??(Bu?1/0:5*60*1e3))
}
clearGcTimeout(){
J(this,
hs)&&(clearTimeout(J(this,
hs)),
Ge(this,
hs,
void 0))
}

}
,
hs=new WeakMap,
z_),
Co,
Ro,
Hn,
Zt,
dl,
ps,
ti,
Fi,
H_,
kT=(H_=class extends Mx{
constructor(e){
super();
it(this,
ti);
it(this,
Co);
it(this,
Ro);
it(this,
Hn);
it(this,
Zt);
it(this,
dl);
it(this,
ps);
Ge(this,
ps,
!1),
Ge(this,
dl,
e.defaultOptions),
this.setOptions(e.options),
this.observers=[],
Ge(this,
Hn,
e.cache),
this.queryKey=e.queryKey,
this.queryHash=e.queryHash,
Ge(this,
Co,
zT(this.options)),
this.state=e.state??J(this,
Co),
this.scheduleGc()
}
get meta(){
return this.options.meta
}
get promise(){
var e;
return(e=J(this,
Zt))==null?void 0:e.promise
}
setOptions(e){
this.options={
...J(this,
dl),
...e
}
,
this.updateGcTime(this.options.gcTime)
}
optionalRemove(){
!this.observers.length&&this.state.fetchStatus==="idle"&&J(this,
Hn).remove(this)
}
setData(e,
n){
const i=PT(this.state.data,
e,
this.options);
return jt(this,
ti,
Fi).call(this,
{
data:i,
type:"success",
dataUpdatedAt:n==null?void 0:n.updatedAt,
manual:n==null?void 0:n.manual
}
),
i
}
setState(e,
n){
jt(this,
ti,
Fi).call(this,
{
type:"setState",
state:e,
setStateOptions:n
}
)
}
cancel(e){
var i,
r;
const n=(i=J(this,
Zt))==null?void 0:i.promise;
return(r=J(this,
Zt))==null||r.cancel(e),
n?n.then(ei).catch(ei):Promise.resolve()
}
destroy(){
super.destroy(),
this.cancel({
silent:!0
}
)
}
reset(){
this.destroy(),
this.setState(J(this,
Co))
}
isActive(){
return this.observers.some(e=>CT(e.options.enabled,
this)!==!1)
}
isDisabled(){
return this.getObserversCount()>0?!this.isActive():this.options.queryFn===sm||this.state.dataUpdateCount+this.state.errorUpdateCount===0
}
isStale(){
return this.state.isInvalidated?!0:this.getObserversCount()>0?this.observers.some(e=>e.getCurrentResult().isStale):this.state.data===void 0
}
isStaleByTime(e=0){
return this.state.isInvalidated||this.state.data===void 0||!bT(this.state.dataUpdatedAt,
e)
}
onFocus(){
var n;
const e=this.observers.find(i=>i.shouldFetchOnWindowFocus());
e==null||e.refetch({
cancelRefetch:!1
}
),
(n=J(this,
Zt))==null||n.continue()
}
onOnline(){
var n;
const e=this.observers.find(i=>i.shouldFetchOnReconnect());
e==null||e.refetch({
cancelRefetch:!1
}
),
(n=J(this,
Zt))==null||n.continue()
}
addObserver(e){
this.observers.includes(e)||(this.observers.push(e),
this.clearGcTimeout(),
J(this,
Hn).notify({
type:"observerAdded",
query:this,
observer:e
}
))
}
removeObserver(e){
this.observers.includes(e)&&(this.observers=this.observers.filter(n=>n!==e),
this.observers.length||(J(this,
Zt)&&(J(this,
ps)?J(this,
Zt).cancel({
revert:!0
}
):J(this,
Zt).cancelRetry()),
this.scheduleGc()),
J(this,
Hn).notify({
type:"observerRemoved",
query:this,
observer:e
}
))
}
getObserversCount(){
return this.observers.length
}
invalidate(){
this.state.isInvalidated||jt(this,
ti,
Fi).call(this,
{
type:"invalidate"
}
)
}
fetch(e,
n){
var l,
c,
d;
if(this.state.fetchStatus!=="idle"){
if(this.state.data!==void 0&&(n!=null&&n.cancelRefetch))this.cancel({
silent:!0
}
);
else if(J(this,
Zt))return J(this,
Zt).continueRetry(),
J(this,
Zt).promise
}
if(e&&this.setOptions(e),
!this.options.queryFn){
const f=this.observers.find(h=>h.options.queryFn);
f&&this.setOptions(f.options)
}
const i=new AbortController,
r=f=>{
Object.defineProperty(f,
"signal",
{
enumerable:!0,
get:()=>(Ge(this,
ps,
!0),
i.signal)
}
)
}
,
s=()=>{
const f=_x(this.options,
n),
h={
queryKey:this.queryKey,
meta:this.meta
}
;
return r(h),
Ge(this,
ps,
!1),
this.options.persister?this.options.persister(f,
h,
this):f(h)
}
,
o={
fetchOptions:n,
options:this.options,
queryKey:this.queryKey,
state:this.state,
fetchFn:s
}
;
r(o),
(l=this.options.behavior)==null||l.onFetch(o,
this),
Ge(this,
Ro,
this.state),
(this.state.fetchStatus==="idle"||this.state.fetchMeta!==((c=o.fetchOptions)==null?void 0:c.meta))&&jt(this,
ti,
Fi).call(this,
{
type:"fetch",
meta:(d=o.fetchOptions)==null?void 0:d.meta
}
);
const a=f=>{
var h,
m,
_,
g;
Cd(f)&&f.silent||jt(this,
ti,
Fi).call(this,
{
type:"error",
error:f
}
),
Cd(f)||((m=(h=J(this,
Hn).config).onError)==null||m.call(h,
f,
this),
(g=(_=J(this,
Hn).config).onSettled)==null||g.call(_,
this.state.data,
f,
this)),
this.scheduleGc()
}
;
return Ge(this,
Zt,
Ex({
initialPromise:n==null?void 0:n.initialPromise,
fn:o.fetchFn,
abort:i.abort.bind(i),
onSuccess:f=>{
var h,
m,
_,
g;
if(f===void 0){
a(new Error(`${
this.queryHash
}
 data is undefined`));
return
}
try{
this.setData(f)
}
catch(p){
a(p);
return
}
(m=(h=J(this,
Hn).config).onSuccess)==null||m.call(h,
f,
this),
(g=(_=J(this,
Hn).config).onSettled)==null||g.call(_,
f,
this.state.error,
this),
this.scheduleGc()
}
,
onError:a,
onFail:(f,
h)=>{
jt(this,
ti,
Fi).call(this,
{
type:"failed",
failureCount:f,
error:h
}
)
}
,
onPause:()=>{
jt(this,
ti,
Fi).call(this,
{
type:"pause"
}
)
}
,
onContinue:()=>{
jt(this,
ti,
Fi).call(this,
{
type:"continue"
}
)
}
,
retry:o.options.retry,
retryDelay:o.options.retryDelay,
networkMode:o.options.networkMode,
canRun:()=>!0
}
)),
J(this,
Zt).start()
}

}
,
Co=new WeakMap,
Ro=new WeakMap,
Hn=new WeakMap,
Zt=new WeakMap,
dl=new WeakMap,
ps=new WeakMap,
ti=new WeakSet,
Fi=function(e){
const n=i=>{
switch(e.type){
case"failed":return{
...i,
fetchFailureCount:e.failureCount,
fetchFailureReason:e.error
}
;
case"pause":return{
...i,
fetchStatus:"paused"
}
;
case"continue":return{
...i,
fetchStatus:"fetching"
}
;
case"fetch":return{
...i,
...BT(i.data,
this.options),
fetchMeta:e.meta??null
}
;
case"success":return{
...i,
data:e.data,
dataUpdateCount:i.dataUpdateCount+1,
dataUpdatedAt:e.dataUpdatedAt??Date.now(),
error:null,
isInvalidated:!1,
status:"success",
...!e.manual&&{
fetchStatus:"idle",
fetchFailureCount:0,
fetchFailureReason:null
}

}
;
case"error":const r=e.error;
return Cd(r)&&r.revert&&J(this,
Ro)?{
...J(this,
Ro),
fetchStatus:"idle"
}
:{
...i,
error:r,
errorUpdateCount:i.errorUpdateCount+1,
errorUpdatedAt:Date.now(),
fetchFailureCount:i.fetchFailureCount+1,
fetchFailureReason:r,
fetchStatus:"idle",
status:"error"
}
;
case"invalidate":return{
...i,
isInvalidated:!0
}
;
case"setState":return{
...i,
...e.state
}

}

}
;
this.state=n(this.state),
ln.batch(()=>{
this.observers.forEach(i=>{
i.onQueryUpdate()
}
),
J(this,
Hn).notify({
query:this,
type:"updated",
action:e
}
)
}
)
}
,
H_);
function BT(t,
e){
return{
fetchFailureCount:0,
fetchFailureReason:null,
fetchStatus:xx(e.networkMode)?"fetching":"paused",
...t===void 0&&{
error:null,
status:"pending"
}

}

}
function zT(t){
const e=typeof t.initialData=="function"?t.initialData():t.initialData,
n=e!==void 0,
i=n?typeof t.initialDataUpdatedAt=="function"?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;
return{
data:e,
dataUpdateCount:0,
dataUpdatedAt:n?i??Date.now():0,
error:null,
errorUpdateCount:0,
errorUpdatedAt:0,
fetchFailureCount:0,
fetchFailureReason:null,
fetchMeta:null,
isInvalidated:!1,
status:n?"success":"pending",
fetchStatus:"idle"
}

}
var vi,
V_,
HT=(V_=class extends ku{
constructor(e={

}
){
super();
it(this,
vi);
this.config=e,
Ge(this,
vi,
new Map)
}
build(e,
n,
i){
const r=n.queryKey,
s=n.queryHash??rm(r,
n);
let o=this.get(s);
return o||(o=new kT({
cache:this,
queryKey:r,
queryHash:s,
options:e.defaultQueryOptions(n),
state:i,
defaultOptions:e.getQueryDefaults(r)
}
),
this.add(o)),
o
}
add(e){
J(this,
vi).has(e.queryHash)||(J(this,
vi).set(e.queryHash,
e),
this.notify({
type:"added",
query:e
}
))
}
remove(e){
const n=J(this,
vi).get(e.queryHash);
n&&(e.destroy(),
n===e&&J(this,
vi).delete(e.queryHash),
this.notify({
type:"removed",
query:e
}
))
}
clear(){
ln.batch(()=>{
this.getAll().forEach(e=>{
this.remove(e)
}
)
}
)
}
get(e){
return J(this,
vi).get(e)
}
getAll(){
return[...J(this,
vi).values()]
}
find(e){
const n={
exact:!0,
...e
}
;
return this.getAll().find(i=>nv(n,
i))
}
findAll(e={

}
){
const n=this.getAll();
return Object.keys(e).length>0?n.filter(i=>nv(e,
i)):n
}
notify(e){
ln.batch(()=>{
this.listeners.forEach(n=>{
n(e)
}
)
}
)
}
onFocus(){
ln.batch(()=>{
this.getAll().forEach(e=>{
e.onFocus()
}
)
}
)
}
onOnline(){
ln.batch(()=>{
this.getAll().forEach(e=>{
e.onOnline()
}
)
}
)
}

}
,
vi=new WeakMap,
V_),
_i,
on,
ms,
yi,
hr,
G_,
VT=(G_=class extends Mx{
constructor(e){
super();
it(this,
yi);
it(this,
_i);
it(this,
on);
it(this,
ms);
this.mutationId=e.mutationId,
Ge(this,
on,
e.mutationCache),
Ge(this,
_i,
[]),
this.state=e.state||GT(),
this.setOptions(e.options),
this.scheduleGc()
}
setOptions(e){
this.options=e,
this.updateGcTime(this.options.gcTime)
}
get meta(){
return this.options.meta
}
addObserver(e){
J(this,
_i).includes(e)||(J(this,
_i).push(e),
this.clearGcTimeout(),
J(this,
on).notify({
type:"observerAdded",
mutation:this,
observer:e
}
))
}
removeObserver(e){
Ge(this,
_i,
J(this,
_i).filter(n=>n!==e)),
this.scheduleGc(),
J(this,
on).notify({
type:"observerRemoved",
mutation:this,
observer:e
}
)
}
optionalRemove(){
J(this,
_i).length||(this.state.status==="pending"?this.scheduleGc():J(this,
on).remove(this))
}
continue(){
var e;
return((e=J(this,
ms))==null?void 0:e.continue())??this.execute(this.state.variables)
}
async execute(e){
var r,
s,
o,
a,
l,
c,
d,
f,
h,
m,
_,
g,
p,
u,
y,
v,
x,
E,
A,
T;
Ge(this,
ms,
Ex({
fn:()=>this.options.mutationFn?this.options.mutationFn(e):Promise.reject(new Error("No mutationFn found")),
onFail:(C,
w)=>{
jt(this,
yi,
hr).call(this,
{
type:"failed",
failureCount:C,
error:w
}
)
}
,
onPause:()=>{
jt(this,
yi,
hr).call(this,
{
type:"pause"
}
)
}
,
onContinue:()=>{
jt(this,
yi,
hr).call(this,
{
type:"continue"
}
)
}
,
retry:this.options.retry??0,
retryDelay:this.options.retryDelay,
networkMode:this.options.networkMode,
canRun:()=>J(this,
on).canRun(this)
}
));
const n=this.state.status==="pending",
i=!J(this,
ms).canStart();
try{
if(!n){
jt(this,
yi,
hr).call(this,
{
type:"pending",
variables:e,
isPaused:i
}
),
await((s=(r=J(this,
on).config).onMutate)==null?void 0:s.call(r,
e,
this));
const w=await((a=(o=this.options).onMutate)==null?void 0:a.call(o,
e));
w!==this.state.context&&jt(this,
yi,
hr).call(this,
{
type:"pending",
context:w,
variables:e,
isPaused:i
}
)
}
const C=await J(this,
ms).start();
return await((c=(l=J(this,
on).config).onSuccess)==null?void 0:c.call(l,
C,
e,
this.state.context,
this)),
await((f=(d=this.options).onSuccess)==null?void 0:f.call(d,
C,
e,
this.state.context)),
await((m=(h=J(this,
on).config).onSettled)==null?void 0:m.call(h,
C,
null,
this.state.variables,
this.state.context,
this)),
await((g=(_=this.options).onSettled)==null?void 0:g.call(_,
C,
null,
e,
this.state.context)),
jt(this,
yi,
hr).call(this,
{
type:"success",
data:C
}
),
C
}
catch(C){
try{
throw await((u=(p=J(this,
on).config).onError)==null?void 0:u.call(p,
C,
e,
this.state.context,
this)),
await((v=(y=this.options).onError)==null?void 0:v.call(y,
C,
e,
this.state.context)),
await((E=(x=J(this,
on).config).onSettled)==null?void 0:E.call(x,
void 0,
C,
this.state.variables,
this.state.context,
this)),
await((T=(A=this.options).onSettled)==null?void 0:T.call(A,
void 0,
C,
e,
this.state.context)),
C
}
finally{
jt(this,
yi,
hr).call(this,
{
type:"error",
error:C
}
)
}

}
finally{
J(this,
on).runNext(this)
}

}

}
,
_i=new WeakMap,
on=new WeakMap,
ms=new WeakMap,
yi=new WeakSet,
hr=function(e){
const n=i=>{
switch(e.type){
case"failed":return{
...i,
failureCount:e.failureCount,
failureReason:e.error
}
;
case"pause":return{
...i,
isPaused:!0
}
;
case"continue":return{
...i,
isPaused:!1
}
;
case"pending":return{
...i,
context:e.context,
data:void 0,
failureCount:0,
failureReason:null,
error:null,
isPaused:e.isPaused,
status:"pending",
variables:e.variables,
submittedAt:Date.now()
}
;
case"success":return{
...i,
data:e.data,
failureCount:0,
failureReason:null,
error:null,
status:"success",
isPaused:!1
}
;
case"error":return{
...i,
data:void 0,
error:e.error,
failureCount:i.failureCount+1,
failureReason:e.error,
isPaused:!1,
status:"error"
}

}

}
;
this.state=n(this.state),
ln.batch(()=>{
J(this,
_i).forEach(i=>{
i.onMutationUpdate(e)
}
),
J(this,
on).notify({
mutation:this,
type:"updated",
action:e
}
)
}
)
}
,
G_);
function GT(){
return{
context:void 0,
data:void 0,
error:null,
failureCount:0,
failureReason:null,
isPaused:!1,
status:"idle",
variables:void 0,
submittedAt:0
}

}
var An,
fl,
W_,
WT=(W_=class extends ku{
constructor(e={

}
){
super();
it(this,
An);
it(this,
fl);
this.config=e,
Ge(this,
An,
new Map),
Ge(this,
fl,
Date.now())
}
build(e,
n,
i){
const r=new VT({
mutationCache:this,
mutationId:++Al(this,
fl)._,
options:e.defaultMutationOptions(n),
state:i
}
);
return this.add(r),
r
}
add(e){
const n=Wl(e),
i=J(this,
An).get(n)??[];
i.push(e),
J(this,
An).set(n,
i),
this.notify({
type:"added",
mutation:e
}
)
}
remove(e){
var i;
const n=Wl(e);
if(J(this,
An).has(n)){
const r=(i=J(this,
An).get(n))==null?void 0:i.filter(s=>s!==e);
r&&(r.length===0?J(this,
An).delete(n):J(this,
An).set(n,
r))
}
this.notify({
type:"removed",
mutation:e
}
)
}
canRun(e){
var i;
const n=(i=J(this,
An).get(Wl(e)))==null?void 0:i.find(r=>r.state.status==="pending");
return!n||n===e
}
runNext(e){
var i;
const n=(i=J(this,
An).get(Wl(e)))==null?void 0:i.find(r=>r!==e&&r.state.isPaused);
return(n==null?void 0:n.continue())??Promise.resolve()
}
clear(){
ln.batch(()=>{
this.getAll().forEach(e=>{
this.remove(e)
}
)
}
)
}
getAll(){
return[...J(this,
An).values()].flat()
}
find(e){
const n={
exact:!0,
...e
}
;
return this.getAll().find(i=>iv(n,
i))
}
findAll(e={

}
){
return this.getAll().filter(n=>iv(e,
n))
}
notify(e){
ln.batch(()=>{
this.listeners.forEach(n=>{
n(e)
}
)
}
)
}
resumePausedMutations(){
const e=this.getAll().filter(n=>n.state.isPaused);
return ln.batch(()=>Promise.all(e.map(n=>n.continue().catch(ei))))
}

}
,
An=new WeakMap,
fl=new WeakMap,
W_);
function Wl(t){
var e;
return((e=t.options.scope)==null?void 0:e.id)??String(t.mutationId)
}
function ov(t){
return{
onFetch:(e,
n)=>{
var d,
f,
h,
m,
_;
const i=e.options,
r=(h=(f=(d=e.fetchOptions)==null?void 0:d.meta)==null?void 0:f.fetchMore)==null?void 0:h.direction,
s=((m=e.state.data)==null?void 0:m.pages)||[],
o=((_=e.state.data)==null?void 0:_.pageParams)||[];
let a={
pages:[],
pageParams:[]
}
,
l=0;
const c=async()=>{
let g=!1;
const p=v=>{
Object.defineProperty(v,
"signal",
{
enumerable:!0,
get:()=>(e.signal.aborted?g=!0:e.signal.addEventListener("abort",
()=>{
g=!0
}
),
e.signal)
}
)
}
,
u=_x(e.options,
e.fetchOptions),
y=async(v,
x,
E)=>{
if(g)return Promise.reject();
if(x==null&&v.pages.length)return Promise.resolve(v);
const A={
queryKey:e.queryKey,
pageParam:x,
direction:E?"backward":"forward",
meta:e.options.meta
}
;
p(A);
const T=await u(A),
{
maxPages:C
}
=e.options,
w=E?LT:DT;
return{
pages:w(v.pages,
T,
C),
pageParams:w(v.pageParams,
x,
C)
}

}
;
if(r&&s.length){
const v=r==="backward",
x=v?XT:av,
E={
pages:s,
pageParams:o
}
,
A=x(i,
E);
a=await y(E,
A,
v)
}
else{
const v=t??s.length;
do{
const x=l===0?o[0]??i.initialPageParam:av(i,
a);
if(l>0&&x==null)break;
a=await y(a,
x),
l++
}
while(l<v)
}
return a
}
;
e.options.persister?e.fetchFn=()=>{
var g,
p;
return(p=(g=e.options).persister)==null?void 0:p.call(g,
c,
{
queryKey:e.queryKey,
meta:e.options.meta,
signal:e.signal
}
,
n)
}
:e.fetchFn=c
}

}

}
function av(t,
{
pages:e,
pageParams:n
}
){
const i=e.length-1;
return e.length>0?t.getNextPageParam(e[i],
e,
n[i],
n):void 0
}
function XT(t,
{
pages:e,
pageParams:n
}
){
var i;
return e.length>0?(i=t.getPreviousPageParam)==null?void 0:i.call(t,
e[0],
e,
n[0],
n):void 0
}
var At,
Mr,
wr,
Po,
Do,
Tr,
Lo,
Io,
X_,
jT=(X_=class{
constructor(t={

}
){
it(this,
At);
it(this,
Mr);
it(this,
wr);
it(this,
Po);
it(this,
Do);
it(this,
Tr);
it(this,
Lo);
it(this,
Io);
Ge(this,
At,
t.queryCache||new HT),
Ge(this,
Mr,
t.mutationCache||new WT),
Ge(this,
wr,
t.defaultOptions||{

}
),
Ge(this,
Po,
new Map),
Ge(this,
Do,
new Map),
Ge(this,
Tr,
0)
}
mount(){
Al(this,
Tr)._++,
J(this,
Tr)===1&&(Ge(this,
Lo,
yx.subscribe(async t=>{
t&&(await this.resumePausedMutations(),
J(this,
At).onFocus())
}
)),
Ge(this,
Io,
du.subscribe(async t=>{
t&&(await this.resumePausedMutations(),
J(this,
At).onOnline())
}
)))
}
unmount(){
var t,
e;
Al(this,
Tr)._--,
J(this,
Tr)===0&&((t=J(this,
Lo))==null||t.call(this),
Ge(this,
Lo,
void 0),
(e=J(this,
Io))==null||e.call(this),
Ge(this,
Io,
void 0))
}
isFetching(t){
return J(this,
At).findAll({
...t,
fetchStatus:"fetching"
}
).length
}
isMutating(t){
return J(this,
Mr).findAll({
...t,
status:"pending"
}
).length
}
getQueryData(t){
var n;
const e=this.defaultQueryOptions({
queryKey:t
}
);
return(n=J(this,
At).get(e.queryHash))==null?void 0:n.state.data
}
ensureQueryData(t){
const e=this.getQueryData(t.queryKey);
if(e===void 0)return this.fetchQuery(t);
{
const n=this.defaultQueryOptions(t),
i=J(this,
At).build(this,
n);
return t.revalidateIfStale&&i.isStaleByTime(tv(n.staleTime,
i))&&this.prefetchQuery(n),
Promise.resolve(e)
}

}
getQueriesData(t){
return J(this,
At).findAll(t).map(({
queryKey:e,
state:n
}
)=>{
const i=n.data;
return[e,
i]
}
)
}
setQueryData(t,
e,
n){
const i=this.defaultQueryOptions({
queryKey:t
}
),
r=J(this,
At).get(i.queryHash),
s=r==null?void 0:r.state.data,
o=TT(e,
s);
if(o!==void 0)return J(this,
At).build(this,
i).setData(o,
{
...n,
manual:!0
}
)
}
setQueriesData(t,
e,
n){
return ln.batch(()=>J(this,
At).findAll(t).map(({
queryKey:i
}
)=>[i,
this.setQueryData(i,
e,
n)]))
}
getQueryState(t){
var n;
const e=this.defaultQueryOptions({
queryKey:t
}
);
return(n=J(this,
At).get(e.queryHash))==null?void 0:n.state
}
removeQueries(t){
const e=J(this,
At);
ln.batch(()=>{
e.findAll(t).forEach(n=>{
e.remove(n)
}
)
}
)
}
resetQueries(t,
e){
const n=J(this,
At),
i={
type:"active",
...t
}
;
return ln.batch(()=>(n.findAll(t).forEach(r=>{
r.reset()
}
),
this.refetchQueries(i,
e)))
}
cancelQueries(t={

}
,
e={

}
){
const n={
revert:!0,
...e
}
,
i=ln.batch(()=>J(this,
At).findAll(t).map(r=>r.cancel(n)));
return Promise.all(i).then(ei).catch(ei)
}
invalidateQueries(t={

}
,
e={

}
){
return ln.batch(()=>{
if(J(this,
At).findAll(t).forEach(i=>{
i.invalidate()
}
),
t.refetchType==="none")return Promise.resolve();
const n={
...t,
type:t.refetchType??t.type??"active"
}
;
return this.refetchQueries(n,
e)
}
)
}
refetchQueries(t={

}
,
e){
const n={
...e,
cancelRefetch:(e==null?void 0:e.cancelRefetch)??!0
}
,
i=ln.batch(()=>J(this,
At).findAll(t).filter(r=>!r.isDisabled()).map(r=>{
let s=r.fetch(void 0,
n);
return n.throwOnError||(s=s.catch(ei)),
r.state.fetchStatus==="paused"?Promise.resolve():s
}
));
return Promise.all(i).then(ei)
}
fetchQuery(t){
const e=this.defaultQueryOptions(t);
e.retry===void 0&&(e.retry=!1);
const n=J(this,
At).build(this,
e);
return n.isStaleByTime(tv(e.staleTime,
n))?n.fetch(e):Promise.resolve(n.state.data)
}
prefetchQuery(t){
return this.fetchQuery(t).then(ei).catch(ei)
}
fetchInfiniteQuery(t){
return t.behavior=ov(t.pages),
this.fetchQuery(t)
}
prefetchInfiniteQuery(t){
return this.fetchInfiniteQuery(t).then(ei).catch(ei)
}
ensureInfiniteQueryData(t){
return t.behavior=ov(t.pages),
this.ensureQueryData(t)
}
resumePausedMutations(){
return du.isOnline()?J(this,
Mr).resumePausedMutations():Promise.resolve()
}
getQueryCache(){
return J(this,
At)
}
getMutationCache(){
return J(this,
Mr)
}
getDefaultOptions(){
return J(this,
wr)
}
setDefaultOptions(t){
Ge(this,
wr,
t)
}
setQueryDefaults(t,
e){
J(this,
Po).set(nl(t),
{
queryKey:t,
defaultOptions:e
}
)
}
getQueryDefaults(t){
const e=[...J(this,
Po).values()];
let n={

}
;
return e.forEach(i=>{
il(t,
i.queryKey)&&(n={
...n,
...i.defaultOptions
}
)
}
),
n
}
setMutationDefaults(t,
e){
J(this,
Do).set(nl(t),
{
mutationKey:t,
defaultOptions:e
}
)
}
getMutationDefaults(t){
const e=[...J(this,
Do).values()];
let n={

}
;
return e.forEach(i=>{
il(t,
i.mutationKey)&&(n={
...n,
...i.defaultOptions
}
)
}
),
n
}
defaultQueryOptions(t){
if(t._defaulted)return t;
const e={
...J(this,
wr).queries,
...this.getQueryDefaults(t.queryKey),
...t,
_defaulted:!0
}
;
return e.queryHash||(e.queryHash=rm(e.queryKey,
e)),
e.refetchOnReconnect===void 0&&(e.refetchOnReconnect=e.networkMode!=="always"),
e.throwOnError===void 0&&(e.throwOnError=!!e.suspense),
!e.networkMode&&e.persister&&(e.networkMode="offlineFirst"),
e.enabled!==!0&&e.queryFn===sm&&(e.enabled=!1),
e
}
defaultMutationOptions(t){
return t!=null&&t._defaulted?t:{
...J(this,
wr).mutations,
...(t==null?void 0:t.mutationKey)&&this.getMutationDefaults(t.mutationKey),
...t,
_defaulted:!0
}

}
clear(){
J(this,
At).clear(),
J(this,
Mr).clear()
}

}
,
At=new WeakMap,
Mr=new WeakMap,
wr=new WeakMap,
Po=new WeakMap,
Do=new WeakMap,
Tr=new WeakMap,
Lo=new WeakMap,
Io=new WeakMap,
X_),
YT=I.createContext(void 0),
qT=({
client:t,
children:e
}
)=>(I.useEffect(()=>(t.mount(),
()=>{
t.unmount()
}
),
[t]),
q.jsx(YT.Provider,
{
value:t,
children:e
}
));
async function $T(t){
if(!t.ok){
const e=await t.text()||t.statusText;
throw new Error(`${
t.status
}
: ${
e
}
`)
}

}
const KT=({
on401:t
}
)=>async({
queryKey:e
}
)=>{
const n=await fetch(e.join("/"),
{
credentials:"include"
}
);
return t==="returnNull"&&n.status===401?null:(await $T(n),
await n.json())
}
,
ZT=new jT({
defaultOptions:{
queries:{
queryFn:KT({
on401:"throw"
}
),
refetchInterval:!1,
refetchOnWindowFocus:!1,
staleTime:1/0,
retry:!1
}
,
mutations:{
retry:!1
}

}

}
),
QT=1,
JT=1e6;
let Rd=0;
function eA(){
return Rd=(Rd+1)%Number.MAX_SAFE_INTEGER,
Rd.toString()
}
const Pd=new Map,
lv=t=>{
if(Pd.has(t))return;
const e=setTimeout(()=>{
Pd.delete(t),
Oa({
type:"REMOVE_TOAST",
toastId:t
}
)
}
,
JT);
Pd.set(t,
e)
}
,
tA=(t,
e)=>{
switch(e.type){
case"ADD_TOAST":return{
...t,
toasts:[e.toast,
...t.toasts].slice(0,
QT)
}
;
case"UPDATE_TOAST":return{
...t,
toasts:t.toasts.map(n=>n.id===e.toast.id?{
...n,
...e.toast
}
:n)
}
;
case"DISMISS_TOAST":{
const{
toastId:n
}
=e;
return n?lv(n):t.toasts.forEach(i=>{
lv(i.id)
}
),
{
...t,
toasts:t.toasts.map(i=>i.id===n||n===void 0?{
...i,
open:!1
}
:i)
}

}
case"REMOVE_TOAST":return e.toastId===void 0?{
...t,
toasts:[]
}
:{
...t,
toasts:t.toasts.filter(n=>n.id!==e.toastId)
}

}

}
,
Lc=[];
let Ic={
toasts:[]
}
;
function Oa(t){
Ic=tA(Ic,
t),
Lc.forEach(e=>{
e(Ic)
}
)
}
function nA({
...t
}
){
const e=eA(),
n=r=>Oa({
type:"UPDATE_TOAST",
toast:{
...r,
id:e
}

}
),
i=()=>Oa({
type:"DISMISS_TOAST",
toastId:e
}
);
return Oa({
type:"ADD_TOAST",
toast:{
...t,
id:e,
open:!0,
onOpenChange:r=>{
r||i()
}

}

}
),
{
id:e,
dismiss:i,
update:n
}

}
function iA(){
const[t,
e]=I.useState(Ic);
return I.useEffect(()=>(Lc.push(e),
()=>{
const n=Lc.indexOf(e);
n>-1&&Lc.splice(n,
1)
}
),
[t]),
{
...t,
toast:nA,
dismiss:n=>Oa({
type:"DISMISS_TOAST",
toastId:n
}
)
}

}
function Ut(t,
e,
{
checkForDefaultPrevented:n=!0
}
={

}
){
return function(r){
if(t==null||t(r),
n===!1||!r.defaultPrevented)return e==null?void 0:e(r)
}

}
function cv(t,
e){
if(typeof t=="function")return t(e);
t!=null&&(t.current=e)
}
function wx(...t){
return e=>{
let n=!1;
const i=t.map(r=>{
const s=cv(r,
e);
return!n&&typeof s=="function"&&(n=!0),
s
}
);
if(n)return()=>{
for(let r=0;
r<i.length;
r++){
const s=i[r];
typeof s=="function"?s():cv(t[r],
null)
}

}

}

}
function di(...t){
return I.useCallback(wx(...t),
t)
}
function zu(t,
e=[]){
let n=[];
function i(s,
o){
const a=I.createContext(o),
l=n.length;
n=[...n,
o];
const c=f=>{
var u;
const{
scope:h,
children:m,
..._
}
=f,
g=((u=h==null?void 0:h[t])==null?void 0:u[l])||a,
p=I.useMemo(()=>_,
Object.values(_));
return q.jsx(g.Provider,
{
value:p,
children:m
}
)
}
;
c.displayName=s+"Provider";
function d(f,
h){
var g;
const m=((g=h==null?void 0:h[t])==null?void 0:g[l])||a,
_=I.useContext(m);
if(_)return _;
if(o!==void 0)return o;
throw new Error(`\`${
f
}
\` must be used within \`${
s
}
\``)
}
return[c,
d]
}
const r=()=>{
const s=n.map(o=>I.createContext(o));
return function(a){
const l=(a==null?void 0:a[t])||s;
return I.useMemo(()=>({
[`__scope${
t
}
`]:{
...a,
[t]:l
}

}
),
[a,
l])
}

}
;
return r.scopeName=t,
[i,
rA(r,
...e)]
}
function rA(...t){
const e=t[0];
if(t.length===1)return e;
const n=()=>{
const i=t.map(r=>({
useScope:r(),
scopeName:r.scopeName
}
));
return function(s){
const o=i.reduce((a,
{
useScope:l,
scopeName:c
}
)=>{
const f=l(s)[`__scope${
c
}
`];
return{
...a,
...f
}

}
,
{

}
);
return I.useMemo(()=>({
[`__scope${
e.scopeName
}
`]:o
}
),
[o])
}

}
;
return n.scopeName=e.scopeName,
n
}
function oh(t){
const e=sA(t),
n=I.forwardRef((i,
r)=>{
const{
children:s,
...o
}
=i,
a=I.Children.toArray(s),
l=a.find(aA);
if(l){
const c=l.props.children,
d=a.map(f=>f===l?I.Children.count(c)>1?I.Children.only(null):I.isValidElement(c)?c.props.children:null:f);
return q.jsx(e,
{
...o,
ref:r,
children:I.isValidElement(c)?I.cloneElement(c,
void 0,
d):null
}
)
}
return q.jsx(e,
{
...o,
ref:r,
children:s
}
)
}
);
return n.displayName=`${
t
}
.Slot`,
n
}
function sA(t){
const e=I.forwardRef((n,
i)=>{
const{
children:r,
...s
}
=n;
if(I.isValidElement(r)){
const o=cA(r),
a=lA(s,
r.props);
return r.type!==I.Fragment&&(a.ref=i?wx(i,
o):o),
I.cloneElement(r,
a)
}
return I.Children.count(r)>1?I.Children.only(null):null
}
);
return e.displayName=`${
t
}
.SlotClone`,
e
}
var Tx=Symbol("radix.slottable");
function oA(t){
const e=({
children:n
}
)=>q.jsx(q.Fragment,
{
children:n
}
);
return e.displayName=`${
t
}
.Slottable`,
e.__radixId=Tx,
e
}
function aA(t){
return I.isValidElement(t)&&typeof t.type=="function"&&"__radixId"in t.type&&t.type.__radixId===Tx
}
function lA(t,
e){
const n={
...e
}
;
for(const i in e){
const r=t[i],
s=e[i];
/^on[A-Z]/.test(i)?r&&s?n[i]=(...a)=>{
s(...a),
r(...a)
}
:r&&(n[i]=r):i==="style"?n[i]={
...r,
...s
}
:i==="className"&&(n[i]=[r,
s].filter(Boolean).join(" "))
}
return{
...t,
...n
}

}
function cA(t){
var i,
r;
let e=(i=Object.getOwnPropertyDescriptor(t.props,
"ref"))==null?void 0:i.get,
n=e&&"isReactWarning"in e&&e.isReactWarning;
return n?t.ref:(e=(r=Object.getOwnPropertyDescriptor(t,
"ref"))==null?void 0:r.get,
n=e&&"isReactWarning"in e&&e.isReactWarning,
n?t.props.ref:t.props.ref||t.ref)
}
function uA(t){
const e=t+"CollectionProvider",
[n,
i]=zu(e),
[r,
s]=n(e,
{
collectionRef:{
current:null
}
,
itemMap:new Map
}
),
o=g=>{
const{
scope:p,
children:u
}
=g,
y=fr.useRef(null),
v=fr.useRef(new Map).current;
return q.jsx(r,
{
scope:p,
itemMap:v,
collectionRef:y,
children:u
}
)
}
;
o.displayName=e;
const a=t+"CollectionSlot",
l=oh(a),
c=fr.forwardRef((g,
p)=>{
const{
scope:u,
children:y
}
=g,
v=s(a,
u),
x=di(p,
v.collectionRef);
return q.jsx(l,
{
ref:x,
children:y
}
)
}
);
c.displayName=a;
const d=t+"CollectionItemSlot",
f="data-radix-collection-item",
h=oh(d),
m=fr.forwardRef((g,
p)=>{
const{
scope:u,
children:y,
...v
}
=g,
x=fr.useRef(null),
E=di(p,
x),
A=s(d,
u);
return fr.useEffect(()=>(A.itemMap.set(x,
{
ref:x,
...v
}
),
()=>void A.itemMap.delete(x))),
q.jsx(h,
{
[f]:"",
ref:E,
children:y
}
)
}
);
m.displayName=d;
function _(g){
const p=s(t+"CollectionConsumer",
g);
return fr.useCallback(()=>{
const y=p.collectionRef.current;
if(!y)return[];
const v=Array.from(y.querySelectorAll(`[${
f
}
]`));
return Array.from(p.itemMap.values()).sort((A,
T)=>v.indexOf(A.ref.current)-v.indexOf(T.ref.current))
}
,
[p.collectionRef,
p.itemMap])
}
return[{
Provider:o,
Slot:c,
ItemSlot:m
}
,
_,
i]
}
var dA=["a",
"button",
"div",
"form",
"h2",
"h3",
"img",
"input",
"label",
"li",
"nav",
"ol",
"p",
"span",
"svg",
"ul"],
Sn=dA.reduce((t,
e)=>{
const n=oh(`Primitive.${
e
}
`),
i=I.forwardRef((r,
s)=>{
const{
asChild:o,
...a
}
=r,
l=o?n:e;
return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),
q.jsx(l,
{
...a,
ref:s
}
)
}
);
return i.displayName=`Primitive.${
e
}
`,
{
...t,
[e]:i
}

}
,
{

}
);
function Ax(t,
e){
t&&_l.flushSync(()=>t.dispatchEvent(e))
}
function bi(t){
const e=I.useRef(t);
return I.useEffect(()=>{
e.current=t
}
),
I.useMemo(()=>(...n)=>{
var i;
return(i=e.current)==null?void 0:i.call(e,
...n)
}
,
[])
}
function fA(t,
e=globalThis==null?void 0:globalThis.document){
const n=bi(t);
I.useEffect(()=>{
const i=r=>{
r.key==="Escape"&&n(r)
}
;
return e.addEventListener("keydown",
i,
{
capture:!0
}
),
()=>e.removeEventListener("keydown",
i,
{
capture:!0
}
)
}
,
[n,
e])
}
var hA="DismissableLayer",
ah="dismissableLayer.update",
pA="dismissableLayer.pointerDownOutside",
mA="dismissableLayer.focusOutside",
uv,
bx=I.createContext({
layers:new Set,
layersWithOutsidePointerEventsDisabled:new Set,
branches:new Set
}
),
om=I.forwardRef((t,
e)=>{
const{
disableOutsidePointerEvents:n=!1,
onEscapeKeyDown:i,
onPointerDownOutside:r,
onFocusOutside:s,
onInteractOutside:o,
onDismiss:a,
...l
}
=t,
c=I.useContext(bx),
[d,
f]=I.useState(null),
h=(d==null?void 0:d.ownerDocument)??(globalThis==null?void 0:globalThis.document),
[,
m]=I.useState({

}
),
_=di(e,
T=>f(T)),
g=Array.from(c.layers),
[p]=[...c.layersWithOutsidePointerEventsDisabled].slice(-1),
u=g.indexOf(p),
y=d?g.indexOf(d):-1,
v=c.layersWithOutsidePointerEventsDisabled.size>0,
x=y>=u,
E=vA(T=>{
const C=T.target,
w=[...c.branches].some(S=>S.contains(C));
!x||w||(r==null||r(T),
o==null||o(T),
T.defaultPrevented||a==null||a())
}
,
h),
A=_A(T=>{
const C=T.target;
[...c.branches].some(S=>S.contains(C))||(s==null||s(T),
o==null||o(T),
T.defaultPrevented||a==null||a())
}
,
h);
return fA(T=>{
y===c.layers.size-1&&(i==null||i(T),
!T.defaultPrevented&&a&&(T.preventDefault(),
a()))
}
,
h),
I.useEffect(()=>{
if(d)return n&&(c.layersWithOutsidePointerEventsDisabled.size===0&&(uv=h.body.style.pointerEvents,
h.body.style.pointerEvents="none"),
c.layersWithOutsidePointerEventsDisabled.add(d)),
c.layers.add(d),
dv(),
()=>{
n&&c.layersWithOutsidePointerEventsDisabled.size===1&&(h.body.style.pointerEvents=uv)
}

}
,
[d,
h,
n,
c]),
I.useEffect(()=>()=>{
d&&(c.layers.delete(d),
c.layersWithOutsidePointerEventsDisabled.delete(d),
dv())
}
,
[d,
c]),
I.useEffect(()=>{
const T=()=>m({

}
);
return document.addEventListener(ah,
T),
()=>document.removeEventListener(ah,
T)
}
,
[]),
q.jsx(Sn.div,
{
...l,
ref:_,
style:{
pointerEvents:v?x?"auto":"none":void 0,
...t.style
}
,
onFocusCapture:Ut(t.onFocusCapture,
A.onFocusCapture),
onBlurCapture:Ut(t.onBlurCapture,
A.onBlurCapture),
onPointerDownCapture:Ut(t.onPointerDownCapture,
E.onPointerDownCapture)
}
)
}
);
om.displayName=hA;
var gA="DismissableLayerBranch",
Cx=I.forwardRef((t,
e)=>{
const n=I.useContext(bx),
i=I.useRef(null),
r=di(e,
i);
return I.useEffect(()=>{
const s=i.current;
if(s)return n.branches.add(s),
()=>{
n.branches.delete(s)
}

}
,
[n.branches]),
q.jsx(Sn.div,
{
...t,
ref:r
}
)
}
);
Cx.displayName=gA;
function vA(t,
e=globalThis==null?void 0:globalThis.document){
const n=bi(t),
i=I.useRef(!1),
r=I.useRef(()=>{

}
);
return I.useEffect(()=>{
const s=a=>{
if(a.target&&!i.current){
let l=function(){
Rx(pA,
n,
c,
{
discrete:!0
}
)
}
;
const c={
originalEvent:a
}
;
a.pointerType==="touch"?(e.removeEventListener("click",
r.current),
r.current=l,
e.addEventListener("click",
r.current,
{
once:!0
}
)):l()
}
else e.removeEventListener("click",
r.current);
i.current=!1
}
,
o=window.setTimeout(()=>{
e.addEventListener("pointerdown",
s)
}
,
0);
return()=>{
window.clearTimeout(o),
e.removeEventListener("pointerdown",
s),
e.removeEventListener("click",
r.current)
}

}
,
[e,
n]),
{
onPointerDownCapture:()=>i.current=!0
}

}
function _A(t,
e=globalThis==null?void 0:globalThis.document){
const n=bi(t),
i=I.useRef(!1);
return I.useEffect(()=>{
const r=s=>{
s.target&&!i.current&&Rx(mA,
n,
{
originalEvent:s
}
,
{
discrete:!1
}
)
}
;
return e.addEventListener("focusin",
r),
()=>e.removeEventListener("focusin",
r)
}
,
[e,
n]),
{
onFocusCapture:()=>i.current=!0,
onBlurCapture:()=>i.current=!1
}

}
function dv(){
const t=new CustomEvent(ah);
document.dispatchEvent(t)
}
function Rx(t,
e,
n,
{
discrete:i
}
){
const r=n.originalEvent.target,
s=new CustomEvent(t,
{
bubbles:!1,
cancelable:!0,
detail:n
}
);
e&&r.addEventListener(t,
e,
{
once:!0
}
),
i?Ax(r,
s):r.dispatchEvent(s)
}
var yA=om,
xA=Cx,
Ms=globalThis!=null&&globalThis.document?I.useLayoutEffect:()=>{

}
,
SA="Portal",
Px=I.forwardRef((t,
e)=>{
var a;
const{
container:n,
...i
}
=t,
[r,
s]=I.useState(!1);
Ms(()=>s(!0),
[]);
const o=n||r&&((a=globalThis==null?void 0:globalThis.document)==null?void 0:a.body);
return o?qw.createPortal(q.jsx(Sn.div,
{
...i,
ref:e
}
),
o):null
}
);
Px.displayName=SA;
function EA(t,
e){
return I.useReducer((n,
i)=>e[n][i]??n,
t)
}
var am=t=>{
const{
present:e,
children:n
}
=t,
i=MA(e),
r=typeof n=="function"?n({
present:i.isPresent
}
):I.Children.only(n),
s=di(i.ref,
wA(r));
return typeof n=="function"||i.isPresent?I.cloneElement(r,
{
ref:s
}
):null
}
;
am.displayName="Presence";
function MA(t){
const[e,
n]=I.useState(),
i=I.useRef({

}
),
r=I.useRef(t),
s=I.useRef("none"),
o=t?"mounted":"unmounted",
[a,
l]=EA(o,
{
mounted:{
UNMOUNT:"unmounted",
ANIMATION_OUT:"unmountSuspended"
}
,
unmountSuspended:{
MOUNT:"mounted",
ANIMATION_END:"unmounted"
}
,
unmounted:{
MOUNT:"mounted"
}

}
);
return I.useEffect(()=>{
const c=Xl(i.current);
s.current=a==="mounted"?c:"none"
}
,
[a]),
Ms(()=>{
const c=i.current,
d=r.current;
if(d!==t){
const h=s.current,
m=Xl(c);
t?l("MOUNT"):m==="none"||(c==null?void 0:c.display)==="none"?l("UNMOUNT"):l(d&&h!==m?"ANIMATION_OUT":"UNMOUNT"),
r.current=t
}

}
,
[t,
l]),
Ms(()=>{
if(e){
let c;
const d=e.ownerDocument.defaultView??window,
f=m=>{
const g=Xl(i.current).includes(m.animationName);
if(m.target===e&&g&&(l("ANIMATION_END"),
!r.current)){
const p=e.style.animationFillMode;
e.style.animationFillMode="forwards",
c=d.setTimeout(()=>{
e.style.animationFillMode==="forwards"&&(e.style.animationFillMode=p)
}
)
}

}
,
h=m=>{
m.target===e&&(s.current=Xl(i.current))
}
;
return e.addEventListener("animationstart",
h),
e.addEventListener("animationcancel",
f),
e.addEventListener("animationend",
f),
()=>{
d.clearTimeout(c),
e.removeEventListener("animationstart",
h),
e.removeEventListener("animationcancel",
f),
e.removeEventListener("animationend",
f)
}

}
else l("ANIMATION_END")
}
,
[e,
l]),
{
isPresent:["mounted",
"unmountSuspended"].includes(a),
ref:I.useCallback(c=>{
c&&(i.current=getComputedStyle(c)),
n(c)
}
,
[])
}

}
function Xl(t){
return(t==null?void 0:t.animationName)||"none"
}
function wA(t){
var i,
r;
let e=(i=Object.getOwnPropertyDescriptor(t.props,
"ref"))==null?void 0:i.get,
n=e&&"isReactWarning"in e&&e.isReactWarning;
return n?t.ref:(e=(r=Object.getOwnPropertyDescriptor(t,
"ref"))==null?void 0:r.get,
n=e&&"isReactWarning"in e&&e.isReactWarning,
n?t.props.ref:t.props.ref||t.ref)
}
function TA({
prop:t,
defaultProp:e,
onChange:n=()=>{

}

}
){
const[i,
r]=AA({
defaultProp:e,
onChange:n
}
),
s=t!==void 0,
o=s?t:i,
a=bi(n),
l=I.useCallback(c=>{
if(s){
const f=typeof c=="function"?c(t):c;
f!==t&&a(f)
}
else r(c)
}
,
[s,
t,
r,
a]);
return[o,
l]
}
function AA({
defaultProp:t,
onChange:e
}
){
const n=I.useState(t),
[i]=n,
r=I.useRef(i),
s=bi(e);
return I.useEffect(()=>{
r.current!==i&&(s(i),
r.current=i)
}
,
[i,
r,
s]),
n
}
var bA="VisuallyHidden",
Hu=I.forwardRef((t,
e)=>q.jsx(Sn.span,
{
...t,
ref:e,
style:{
position:"absolute",
border:0,
width:1,
height:1,
padding:0,
margin:-1,
overflow:"hidden",
clip:"rect(0,
 0,
 0,
 0)",
whiteSpace:"nowrap",
wordWrap:"normal",
...t.style
}

}
));
Hu.displayName=bA;
var CA=Hu,
lm="ToastProvider",
[cm,
RA,
PA]=uA("Toast"),
[Dx,
yN]=zu("Toast",
[PA]),
[DA,
Vu]=Dx(lm),
Lx=t=>{
const{
__scopeToast:e,
label:n="Notification",
duration:i=5e3,
swipeDirection:r="right",
swipeThreshold:s=50,
children:o
}
=t,
[a,
l]=I.useState(null),
[c,
d]=I.useState(0),
f=I.useRef(!1),
h=I.useRef(!1);
return n.trim()||console.error(`Invalid prop \`label\` supplied to \`${
lm
}
\`. Expected non-empty \`string\`.`),
q.jsx(cm.Provider,
{
scope:e,
children:q.jsx(DA,
{
scope:e,
label:n,
duration:i,
swipeDirection:r,
swipeThreshold:s,
toastCount:c,
viewport:a,
onViewportChange:l,
onToastAdd:I.useCallback(()=>d(m=>m+1),
[]),
onToastRemove:I.useCallback(()=>d(m=>m-1),
[]),
isFocusedToastEscapeKeyDownRef:f,
isClosePausedRef:h,
children:o
}
)
}
)
}
;
Lx.displayName=lm;
var Ix="ToastViewport",
LA=["F8"],
lh="toast.viewportPause",
ch="toast.viewportResume",
Nx=I.forwardRef((t,
e)=>{
const{
__scopeToast:n,
hotkey:i=LA,
label:r="Notifications ({
hotkey
}
)",
...s
}
=t,
o=Vu(Ix,
n),
a=RA(n),
l=I.useRef(null),
c=I.useRef(null),
d=I.useRef(null),
f=I.useRef(null),
h=di(e,
f,
o.onViewportChange),
m=i.join("+").replace(/Key/g,
"").replace(/Digit/g,
""),
_=o.toastCount>0;
I.useEffect(()=>{
const p=u=>{
var v;
i.length!==0&&i.every(x=>u[x]||u.code===x)&&((v=f.current)==null||v.focus())
}
;
return document.addEventListener("keydown",
p),
()=>document.removeEventListener("keydown",
p)
}
,
[i]),
I.useEffect(()=>{
const p=l.current,
u=f.current;
if(_&&p&&u){
const y=()=>{
if(!o.isClosePausedRef.current){
const A=new CustomEvent(lh);
u.dispatchEvent(A),
o.isClosePausedRef.current=!0
}

}
,
v=()=>{
if(o.isClosePausedRef.current){
const A=new CustomEvent(ch);
u.dispatchEvent(A),
o.isClosePausedRef.current=!1
}

}
,
x=A=>{
!p.contains(A.relatedTarget)&&v()
}
,
E=()=>{
p.contains(document.activeElement)||v()
}
;
return p.addEventListener("focusin",
y),
p.addEventListener("focusout",
x),
p.addEventListener("pointermove",
y),
p.addEventListener("pointerleave",
E),
window.addEventListener("blur",
y),
window.addEventListener("focus",
v),
()=>{
p.removeEventListener("focusin",
y),
p.removeEventListener("focusout",
x),
p.removeEventListener("pointermove",
y),
p.removeEventListener("pointerleave",
E),
window.removeEventListener("blur",
y),
window.removeEventListener("focus",
v)
}

}

}
,
[_,
o.isClosePausedRef]);
const g=I.useCallback(({
tabbingDirection:p
}
)=>{
const y=a().map(v=>{
const x=v.ref.current,
E=[x,
...XA(x)];
return p==="forwards"?E:E.reverse()
}
);
return(p==="forwards"?y.reverse():y).flat()
}
,
[a]);
return I.useEffect(()=>{
const p=f.current;
if(p){
const u=y=>{
var E,
A,
T;
const v=y.altKey||y.ctrlKey||y.metaKey;
if(y.key==="Tab"&&!v){
const C=document.activeElement,
w=y.shiftKey;
if(y.target===p&&w){
(E=c.current)==null||E.focus();
return
}
const N=g({
tabbingDirection:w?"backwards":"forwards"
}
),
k=N.findIndex(U=>U===C);
Dd(N.slice(k+1))?y.preventDefault():w?(A=c.current)==null||A.focus():(T=d.current)==null||T.focus()
}

}
;
return p.addEventListener("keydown",
u),
()=>p.removeEventListener("keydown",
u)
}

}
,
[a,
g]),
q.jsxs(xA,
{
ref:l,
role:"region",
"aria-label":r.replace("{
hotkey
}
",
m),
tabIndex:-1,
style:{
pointerEvents:_?void 0:"none"
}
,
children:[_&&q.jsx(uh,
{
ref:c,
onFocusFromOutsideViewport:()=>{
const p=g({
tabbingDirection:"forwards"
}
);
Dd(p)
}

}
),
q.jsx(cm.Slot,
{
scope:n,
children:q.jsx(Sn.ol,
{
tabIndex:-1,
...s,
ref:h
}
)
}
),
_&&q.jsx(uh,
{
ref:d,
onFocusFromOutsideViewport:()=>{
const p=g({
tabbingDirection:"backwards"
}
);
Dd(p)
}

}
)]
}
)
}
);
Nx.displayName=Ix;
var Ux="ToastFocusProxy",
uh=I.forwardRef((t,
e)=>{
const{
__scopeToast:n,
onFocusFromOutsideViewport:i,
...r
}
=t,
s=Vu(Ux,
n);
return q.jsx(Hu,
{
"aria-hidden":!0,
tabIndex:0,
...r,
ref:e,
style:{
position:"fixed"
}
,
onFocus:o=>{
var c;
const a=o.relatedTarget;
!((c=s.viewport)!=null&&c.contains(a))&&i()
}

}
)
}
);
uh.displayName=Ux;
var Gu="Toast",
IA="toast.swipeStart",
NA="toast.swipeMove",
UA="toast.swipeCancel",
OA="toast.swipeEnd",
Ox=I.forwardRef((t,
e)=>{
const{
forceMount:n,
open:i,
defaultOpen:r,
onOpenChange:s,
...o
}
=t,
[a=!0,
l]=TA({
prop:i,
defaultProp:r,
onChange:s
}
);
return q.jsx(am,
{
present:n||a,
children:q.jsx(BA,
{
open:a,
...o,
ref:e,
onClose:()=>l(!1),
onPause:bi(t.onPause),
onResume:bi(t.onResume),
onSwipeStart:Ut(t.onSwipeStart,
c=>{
c.currentTarget.setAttribute("data-swipe",
"start")
}
),
onSwipeMove:Ut(t.onSwipeMove,
c=>{
const{
x:d,
y:f
}
=c.detail.delta;
c.currentTarget.setAttribute("data-swipe",
"move"),
c.currentTarget.style.setProperty("--radix-toast-swipe-move-x",
`${
d
}
px`),
c.currentTarget.style.setProperty("--radix-toast-swipe-move-y",
`${
f
}
px`)
}
),
onSwipeCancel:Ut(t.onSwipeCancel,
c=>{
c.currentTarget.setAttribute("data-swipe",
"cancel"),
c.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
c.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
c.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
c.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
}
),
onSwipeEnd:Ut(t.onSwipeEnd,
c=>{
const{
x:d,
y:f
}
=c.detail.delta;
c.currentTarget.setAttribute("data-swipe",
"end"),
c.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
c.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
c.currentTarget.style.setProperty("--radix-toast-swipe-end-x",
`${
d
}
px`),
c.currentTarget.style.setProperty("--radix-toast-swipe-end-y",
`${
f
}
px`),
l(!1)
}
)
}
)
}
)
}
);
Ox.displayName=Gu;
var[FA,
kA]=Dx(Gu,
{
onClose(){

}

}
),
BA=I.forwardRef((t,
e)=>{
const{
__scopeToast:n,
type:i="foreground",
duration:r,
open:s,
onClose:o,
onEscapeKeyDown:a,
onPause:l,
onResume:c,
onSwipeStart:d,
onSwipeMove:f,
onSwipeCancel:h,
onSwipeEnd:m,
..._
}
=t,
g=Vu(Gu,
n),
[p,
u]=I.useState(null),
y=di(e,
U=>u(U)),
v=I.useRef(null),
x=I.useRef(null),
E=r||g.duration,
A=I.useRef(0),
T=I.useRef(E),
C=I.useRef(0),
{
onToastAdd:w,
onToastRemove:S
}
=g,
R=bi(()=>{
var W;
(p==null?void 0:p.contains(document.activeElement))&&((W=g.viewport)==null||W.focus()),
o()
}
),
N=I.useCallback(U=>{
!U||U===1/0||(window.clearTimeout(C.current),
A.current=new Date().getTime(),
C.current=window.setTimeout(R,
U))
}
,
[R]);
I.useEffect(()=>{
const U=g.viewport;
if(U){
const W=()=>{
N(T.current),
c==null||c()
}
,
H=()=>{
const Y=new Date().getTime()-A.current;
T.current=T.current-Y,
window.clearTimeout(C.current),
l==null||l()
}
;
return U.addEventListener(lh,
H),
U.addEventListener(ch,
W),
()=>{
U.removeEventListener(lh,
H),
U.removeEventListener(ch,
W)
}

}

}
,
[g.viewport,
E,
l,
c,
N]),
I.useEffect(()=>{
s&&!g.isClosePausedRef.current&&N(E)
}
,
[s,
E,
g.isClosePausedRef,
N]),
I.useEffect(()=>(w(),
()=>S()),
[w,
S]);
const k=I.useMemo(()=>p?Gx(p):null,
[p]);
return g.viewport?q.jsxs(q.Fragment,
{
children:[k&&q.jsx(zA,
{
__scopeToast:n,
role:"status",
"aria-live":i==="foreground"?"assertive":"polite",
"aria-atomic":!0,
children:k
}
),
q.jsx(FA,
{
scope:n,
onClose:R,
children:_l.createPortal(q.jsx(cm.ItemSlot,
{
scope:n,
children:q.jsx(yA,
{
asChild:!0,
onEscapeKeyDown:Ut(a,
()=>{
g.isFocusedToastEscapeKeyDownRef.current||R(),
g.isFocusedToastEscapeKeyDownRef.current=!1
}
),
children:q.jsx(Sn.li,
{
role:"status",
"aria-live":"off",
"aria-atomic":!0,
tabIndex:0,
"data-state":s?"open":"closed",
"data-swipe-direction":g.swipeDirection,
..._,
ref:y,
style:{
userSelect:"none",
touchAction:"none",
...t.style
}
,
onKeyDown:Ut(t.onKeyDown,
U=>{
U.key==="Escape"&&(a==null||a(U.nativeEvent),
U.nativeEvent.defaultPrevented||(g.isFocusedToastEscapeKeyDownRef.current=!0,
R()))
}
),
onPointerDown:Ut(t.onPointerDown,
U=>{
U.button===0&&(v.current={
x:U.clientX,
y:U.clientY
}
)
}
),
onPointerMove:Ut(t.onPointerMove,
U=>{
if(!v.current)return;
const W=U.clientX-v.current.x,
H=U.clientY-v.current.y,
Y=!!x.current,
D=["left",
"right"].includes(g.swipeDirection),
G=["left",
"up"].includes(g.swipeDirection)?Math.min:Math.max,
$=D?G(0,
W):0,
te=D?0:G(0,
H),
ge=U.pointerType==="touch"?10:2,
Xe={
x:$,
y:te
}
,
ke={
originalEvent:U,
delta:Xe
}
;
Y?(x.current=Xe,
jl(NA,
f,
ke,
{
discrete:!1
}
)):fv(Xe,
g.swipeDirection,
ge)?(x.current=Xe,
jl(IA,
d,
ke,
{
discrete:!1
}
),
U.target.setPointerCapture(U.pointerId)):(Math.abs(W)>ge||Math.abs(H)>ge)&&(v.current=null)
}
),
onPointerUp:Ut(t.onPointerUp,
U=>{
const W=x.current,
H=U.target;
if(H.hasPointerCapture(U.pointerId)&&H.releasePointerCapture(U.pointerId),
x.current=null,
v.current=null,
W){
const Y=U.currentTarget,
D={
originalEvent:U,
delta:W
}
;
fv(W,
g.swipeDirection,
g.swipeThreshold)?jl(OA,
m,
D,
{
discrete:!0
}
):jl(UA,
h,
D,
{
discrete:!0
}
),
Y.addEventListener("click",
G=>G.preventDefault(),
{
once:!0
}
)
}

}
)
}
)
}
)
}
),
g.viewport)
}
)]
}
):null
}
),
zA=t=>{
const{
__scopeToast:e,
children:n,
...i
}
=t,
r=Vu(Gu,
e),
[s,
o]=I.useState(!1),
[a,
l]=I.useState(!1);
return GA(()=>o(!0)),
I.useEffect(()=>{
const c=window.setTimeout(()=>l(!0),
1e3);
return()=>window.clearTimeout(c)
}
,
[]),
a?null:q.jsx(Px,
{
asChild:!0,
children:q.jsx(Hu,
{
...i,
children:s&&q.jsxs(q.Fragment,
{
children:[r.label,
" ",
n]
}
)
}
)
}
)
}
,
HA="ToastTitle",
Fx=I.forwardRef((t,
e)=>{
const{
__scopeToast:n,
...i
}
=t;
return q.jsx(Sn.div,
{
...i,
ref:e
}
)
}
);
Fx.displayName=HA;
var VA="ToastDescription",
kx=I.forwardRef((t,
e)=>{
const{
__scopeToast:n,
...i
}
=t;
return q.jsx(Sn.div,
{
...i,
ref:e
}
)
}
);
kx.displayName=VA;
var Bx="ToastAction",
zx=I.forwardRef((t,
e)=>{
const{
altText:n,
...i
}
=t;
return n.trim()?q.jsx(Vx,
{
altText:n,
asChild:!0,
children:q.jsx(um,
{
...i,
ref:e
}
)
}
):(console.error(`Invalid prop \`altText\` supplied to \`${
Bx
}
\`. Expected non-empty \`string\`.`),
null)
}
);
zx.displayName=Bx;
var Hx="ToastClose",
um=I.forwardRef((t,
e)=>{
const{
__scopeToast:n,
...i
}
=t,
r=kA(Hx,
n);
return q.jsx(Vx,
{
asChild:!0,
children:q.jsx(Sn.button,
{
type:"button",
...i,
ref:e,
onClick:Ut(t.onClick,
r.onClose)
}
)
}
)
}
);
um.displayName=Hx;
var Vx=I.forwardRef((t,
e)=>{
const{
__scopeToast:n,
altText:i,
...r
}
=t;
return q.jsx(Sn.div,
{
"data-radix-toast-announce-exclude":"",
"data-radix-toast-announce-alt":i||void 0,
...r,
ref:e
}
)
}
);
function Gx(t){
const e=[];
return Array.from(t.childNodes).forEach(i=>{
if(i.nodeType===i.TEXT_NODE&&i.textContent&&e.push(i.textContent),
WA(i)){
const r=i.ariaHidden||i.hidden||i.style.display==="none",
s=i.dataset.radixToastAnnounceExclude==="";
if(!r)if(s){
const o=i.dataset.radixToastAnnounceAlt;
o&&e.push(o)
}
else e.push(...Gx(i))
}

}
),
e
}
function jl(t,
e,
n,
{
discrete:i
}
){
const r=n.originalEvent.currentTarget,
s=new CustomEvent(t,
{
bubbles:!0,
cancelable:!0,
detail:n
}
);
e&&r.addEventListener(t,
e,
{
once:!0
}
),
i?Ax(r,
s):r.dispatchEvent(s)
}
var fv=(t,
e,
n=0)=>{
const i=Math.abs(t.x),
r=Math.abs(t.y),
s=i>r;
return e==="left"||e==="right"?s&&i>n:!s&&r>n
}
;
function GA(t=()=>{

}
){
const e=bi(t);
Ms(()=>{
let n=0,
i=0;
return n=window.requestAnimationFrame(()=>i=window.requestAnimationFrame(e)),
()=>{
window.cancelAnimationFrame(n),
window.cancelAnimationFrame(i)
}

}
,
[e])
}
function WA(t){
return t.nodeType===t.ELEMENT_NODE
}
function XA(t){
const e=[],
n=document.createTreeWalker(t,
NodeFilter.SHOW_ELEMENT,
{
acceptNode:i=>{
const r=i.tagName==="INPUT"&&i.type==="hidden";
return i.disabled||i.hidden||r?NodeFilter.FILTER_SKIP:i.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP
}

}
);
for(;
n.nextNode();
)e.push(n.currentNode);
return e
}
function Dd(t){
const e=document.activeElement;
return t.some(n=>n===e?!0:(n.focus(),
document.activeElement!==e))
}
var jA=Lx,
Wx=Nx,
Xx=Ox,
jx=Fx,
Yx=kx,
qx=zx,
$x=um;
function Kx(t){
var e,
n,
i="";
if(typeof t=="string"||typeof t=="number")i+=t;
else if(typeof t=="object")if(Array.isArray(t)){
var r=t.length;
for(e=0;
e<r;
e++)t[e]&&(n=Kx(t[e]))&&(i&&(i+=" "),
i+=n)
}
else for(n in t)t[n]&&(i&&(i+=" "),
i+=n);
return i
}
function Zx(){
for(var t,
e,
n=0,
i="",
r=arguments.length;
n<r;
n++)(t=arguments[n])&&(e=Kx(t))&&(i&&(i+=" "),
i+=e);
return i
}
const hv=t=>typeof t=="boolean"?`${
t
}
`:t===0?"0":t,
pv=Zx,
YA=(t,
e)=>n=>{
var i;
if((e==null?void 0:e.variants)==null)return pv(t,
n==null?void 0:n.class,
n==null?void 0:n.className);
const{
variants:r,
defaultVariants:s
}
=e,
o=Object.keys(r).map(c=>{
const d=n==null?void 0:n[c],
f=s==null?void 0:s[c];
if(d===null)return null;
const h=hv(d)||hv(f);
return r[c][h]
}
),
a=n&&Object.entries(n).reduce((c,
d)=>{
let[f,
h]=d;
return h===void 0||(c[f]=h),
c
}
,
{

}
),
l=e==null||(i=e.compoundVariants)===null||i===void 0?void 0:i.reduce((c,
d)=>{
let{
class:f,
className:h,
...m
}
=d;
return Object.entries(m).every(_=>{
let[g,
p]=_;
return Array.isArray(p)?p.includes({
...s,
...a
}
[g]):{
...s,
...a
}
[g]===p
}
)?[...c,
f,
h]:c
}
,
[]);
return pv(t,
o,
l,
n==null?void 0:n.class,
n==null?void 0:n.className)
}
;
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qA=t=>t.replace(/([a-z0-9])([A-Z])/g,
"$1-$2").toLowerCase(),
Qx=(...t)=>t.filter((e,
n,
i)=>!!e&&i.indexOf(e)===n).join(" ");
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $A={
xmlns:"http://www.w3.org/2000/svg",
width:24,
height:24,
viewBox:"0 0 24 24",
fill:"none",
stroke:"currentColor",
strokeWidth:2,
strokeLinecap:"round",
strokeLinejoin:"round"
}
;
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KA=I.forwardRef(({
color:t="currentColor",
size:e=24,
strokeWidth:n=2,
absoluteStrokeWidth:i,
className:r="",
children:s,
iconNode:o,
...a
}
,
l)=>I.createElement("svg",
{
ref:l,
...$A,
width:e,
height:e,
stroke:t,
strokeWidth:i?Number(n)*24/Number(e):n,
className:Qx("lucide",
r),
...a
}
,
[...o.map(([c,
d])=>I.createElement(c,
d)),
...Array.isArray(s)?s:[s]]));
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZA=(t,
e)=>{
const n=I.forwardRef(({
className:i,
...r
}
,
s)=>I.createElement(KA,
{
ref:s,
iconNode:e,
className:Qx(`lucide-${
qA(t)
}
`,
i),
...r
}
));
return n.displayName=`${
t
}
`,
n
}
;
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QA=ZA("X",
[["path",
{
d:"M18 6 6 18",
key:"1bl5f8"
}
],
["path",
{
d:"m6 6 12 12",
key:"d8bk6v"
}
]]),
dm="-",
JA=t=>{
const e=t1(t),
{
conflictingClassGroups:n,
conflictingClassGroupModifiers:i
}
=t;
return{
getClassGroupId:o=>{
const a=o.split(dm);
return a[0]===""&&a.length!==1&&a.shift(),
Jx(a,
e)||e1(o)
}
,
getConflictingClassGroupIds:(o,
a)=>{
const l=n[o]||[];
return a&&i[o]?[...l,
...i[o]]:l
}

}

}
,
Jx=(t,
e)=>{
var o;
if(t.length===0)return e.classGroupId;
const n=t[0],
i=e.nextPart.get(n),
r=i?Jx(t.slice(1),
i):void 0;
if(r)return r;
if(e.validators.length===0)return;
const s=t.join(dm);
return(o=e.validators.find(({
validator:a
}
)=>a(s)))==null?void 0:o.classGroupId
}
,
mv=/^\[(.+)\]$/,
e1=t=>{
if(mv.test(t)){
const e=mv.exec(t)[1],
n=e==null?void 0:e.substring(0,
e.indexOf(":"));
if(n)return"arbitrary.."+n
}

}
,
t1=t=>{
const{
theme:e,
prefix:n
}
=t,
i={
nextPart:new Map,
validators:[]
}
;
return i1(Object.entries(t.classGroups),
n).forEach(([s,
o])=>{
dh(o,
i,
s,
e)
}
),
i
}
,
dh=(t,
e,
n,
i)=>{
t.forEach(r=>{
if(typeof r=="string"){
const s=r===""?e:gv(e,
r);
s.classGroupId=n;
return
}
if(typeof r=="function"){
if(n1(r)){
dh(r(i),
e,
n,
i);
return
}
e.validators.push({
validator:r,
classGroupId:n
}
);
return
}
Object.entries(r).forEach(([s,
o])=>{
dh(o,
gv(e,
s),
n,
i)
}
)
}
)
}
,
gv=(t,
e)=>{
let n=t;
return e.split(dm).forEach(i=>{
n.nextPart.has(i)||n.nextPart.set(i,
{
nextPart:new Map,
validators:[]
}
),
n=n.nextPart.get(i)
}
),
n
}
,
n1=t=>t.isThemeGetter,
i1=(t,
e)=>e?t.map(([n,
i])=>{
const r=i.map(s=>typeof s=="string"?e+s:typeof s=="object"?Object.fromEntries(Object.entries(s).map(([o,
a])=>[e+o,
a])):s);
return[n,
r]
}
):t,
r1=t=>{
if(t<1)return{
get:()=>{

}
,
set:()=>{

}

}
;
let e=0,
n=new Map,
i=new Map;
const r=(s,
o)=>{
n.set(s,
o),
e++,
e>t&&(e=0,
i=n,
n=new Map)
}
;
return{
get(s){
let o=n.get(s);
if(o!==void 0)return o;
if((o=i.get(s))!==void 0)return r(s,
o),
o
}
,
set(s,
o){
n.has(s)?n.set(s,
o):r(s,
o)
}

}

}
,
eS="!",
s1=t=>{
const{
separator:e,
experimentalParseClassName:n
}
=t,
i=e.length===1,
r=e[0],
s=e.length,
o=a=>{
const l=[];
let c=0,
d=0,
f;
for(let p=0;
p<a.length;
p++){
let u=a[p];
if(c===0){
if(u===r&&(i||a.slice(p,
p+s)===e)){
l.push(a.slice(d,
p)),
d=p+s;
continue
}
if(u==="/"){
f=p;
continue
}

}
u==="["?c++:u==="]"&&c--
}
const h=l.length===0?a:a.substring(d),
m=h.startsWith(eS),
_=m?h.substring(1):h,
g=f&&f>d?f-d:void 0;
return{
modifiers:l,
hasImportantModifier:m,
baseClassName:_,
maybePostfixModifierPosition:g
}

}
;
return n?a=>n({
className:a,
parseClassName:o
}
):o
}
,
o1=t=>{
if(t.length<=1)return t;
const e=[];
let n=[];
return t.forEach(i=>{
i[0]==="["?(e.push(...n.sort(),
i),
n=[]):n.push(i)
}
),
e.push(...n.sort()),
e
}
,
a1=t=>({
cache:r1(t.cacheSize),
parseClassName:s1(t),
...JA(t)
}
),
l1=/\s+/,
c1=(t,
e)=>{
const{
parseClassName:n,
getClassGroupId:i,
getConflictingClassGroupIds:r
}
=e,
s=[],
o=t.trim().split(l1);
let a="";
for(let l=o.length-1;
l>=0;
l-=1){
const c=o[l],
{
modifiers:d,
hasImportantModifier:f,
baseClassName:h,
maybePostfixModifierPosition:m
}
=n(c);
let _=!!m,
g=i(_?h.substring(0,
m):h);
if(!g){
if(!_){
a=c+(a.length>0?" "+a:a);
continue
}
if(g=i(h),
!g){
a=c+(a.length>0?" "+a:a);
continue
}
_=!1
}
const p=o1(d).join(":"),
u=f?p+eS:p,
y=u+g;
if(s.includes(y))continue;
s.push(y);
const v=r(g,
_);
for(let x=0;
x<v.length;
++x){
const E=v[x];
s.push(u+E)
}
a=c+(a.length>0?" "+a:a)
}
return a
}
;
function u1(){
let t=0,
e,
n,
i="";
for(;
t<arguments.length;
)(e=arguments[t++])&&(n=tS(e))&&(i&&(i+=" "),
i+=n);
return i
}
const tS=t=>{
if(typeof t=="string")return t;
let e,
n="";
for(let i=0;
i<t.length;
i++)t[i]&&(e=tS(t[i]))&&(n&&(n+=" "),
n+=e);
return n
}
;
function d1(t,
...e){
let n,
i,
r,
s=o;
function o(l){
const c=e.reduce((d,
f)=>f(d),
t());
return n=a1(c),
i=n.cache.get,
r=n.cache.set,
s=a,
a(l)
}
function a(l){
const c=i(l);
if(c)return c;
const d=c1(l,
n);
return r(l,
d),
d
}
return function(){
return s(u1.apply(null,
arguments))
}

}
const pt=t=>{
const e=n=>n[t]||[];
return e.isThemeGetter=!0,
e
}
,
nS=/^\[(?:([a-z-]+):)?(.+)\]$/i,
f1=/^\d+\/\d+$/,
h1=new Set(["px",
"full",
"screen"]),
p1=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
m1=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
g1=/^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
v1=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
_1=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
Di=t=>yo(t)||h1.has(t)||f1.test(t),
rr=t=>Qo(t,
"length",
A1),
yo=t=>!!t&&!Number.isNaN(Number(t)),
Ld=t=>Qo(t,
"number",
yo),
pa=t=>!!t&&Number.isInteger(Number(t)),
y1=t=>t.endsWith("%")&&yo(t.slice(0,
-1)),
ze=t=>nS.test(t),
sr=t=>p1.test(t),
x1=new Set(["length",
"size",
"percentage"]),
S1=t=>Qo(t,
x1,
iS),
E1=t=>Qo(t,
"position",
iS),
M1=new Set(["image",
"url"]),
w1=t=>Qo(t,
M1,
C1),
T1=t=>Qo(t,
"",
b1),
ma=()=>!0,
Qo=(t,
e,
n)=>{
const i=nS.exec(t);
return i?i[1]?typeof e=="string"?i[1]===e:e.has(i[1]):n(i[2]):!1
}
,
A1=t=>m1.test(t)&&!g1.test(t),
iS=()=>!1,
b1=t=>v1.test(t),
C1=t=>_1.test(t),
R1=()=>{
const t=pt("colors"),
e=pt("spacing"),
n=pt("blur"),
i=pt("brightness"),
r=pt("borderColor"),
s=pt("borderRadius"),
o=pt("borderSpacing"),
a=pt("borderWidth"),
l=pt("contrast"),
c=pt("grayscale"),
d=pt("hueRotate"),
f=pt("invert"),
h=pt("gap"),
m=pt("gradientColorStops"),
_=pt("gradientColorStopPositions"),
g=pt("inset"),
p=pt("margin"),
u=pt("opacity"),
y=pt("padding"),
v=pt("saturate"),
x=pt("scale"),
E=pt("sepia"),
A=pt("skew"),
T=pt("space"),
C=pt("translate"),
w=()=>["auto",
"contain",
"none"],
S=()=>["auto",
"hidden",
"clip",
"visible",
"scroll"],
R=()=>["auto",
ze,
e],
N=()=>[ze,
e],
k=()=>["",
Di,
rr],
U=()=>["auto",
yo,
ze],
W=()=>["bottom",
"center",
"left",
"left-bottom",
"left-top",
"right",
"right-bottom",
"right-top",
"top"],
H=()=>["solid",
"dashed",
"dotted",
"double",
"none"],
Y=()=>["normal",
"multiply",
"screen",
"overlay",
"darken",
"lighten",
"color-dodge",
"color-burn",
"hard-light",
"soft-light",
"difference",
"exclusion",
"hue",
"saturation",
"color",
"luminosity"],
D=()=>["start",
"end",
"center",
"between",
"around",
"evenly",
"stretch"],
G=()=>["",
"0",
ze],
$=()=>["auto",
"avoid",
"all",
"avoid-page",
"page",
"left",
"right",
"column"],
te=()=>[yo,
ze];
return{
cacheSize:500,
separator:":",
theme:{
colors:[ma],
spacing:[Di,
rr],
blur:["none",
"",
sr,
ze],
brightness:te(),
borderColor:[t],
borderRadius:["none",
"",
"full",
sr,
ze],
borderSpacing:N(),
borderWidth:k(),
contrast:te(),
grayscale:G(),
hueRotate:te(),
invert:G(),
gap:N(),
gradientColorStops:[t],
gradientColorStopPositions:[y1,
rr],
inset:R(),
margin:R(),
opacity:te(),
padding:N(),
saturate:te(),
scale:te(),
sepia:G(),
skew:te(),
space:N(),
translate:N()
}
,
classGroups:{
aspect:[{
aspect:["auto",
"square",
"video",
ze]
}
],
container:["container"],
columns:[{
columns:[sr]
}
],
"break-after":[{
"break-after":$()
}
],
"break-before":[{
"break-before":$()
}
],
"break-inside":[{
"break-inside":["auto",
"avoid",
"avoid-page",
"avoid-column"]
}
],
"box-decoration":[{
"box-decoration":["slice",
"clone"]
}
],
box:[{
box:["border",
"content"]
}
],
display:["block",
"inline-block",
"inline",
"flex",
"inline-flex",
"table",
"inline-table",
"table-caption",
"table-cell",
"table-column",
"table-column-group",
"table-footer-group",
"table-header-group",
"table-row-group",
"table-row",
"flow-root",
"grid",
"inline-grid",
"contents",
"list-item",
"hidden"],
float:[{
float:["right",
"left",
"none",
"start",
"end"]
}
],
clear:[{
clear:["left",
"right",
"both",
"none",
"start",
"end"]
}
],
isolation:["isolate",
"isolation-auto"],
"object-fit":[{
object:["contain",
"cover",
"fill",
"none",
"scale-down"]
}
],
"object-position":[{
object:[...W(),
ze]
}
],
overflow:[{
overflow:S()
}
],
"overflow-x":[{
"overflow-x":S()
}
],
"overflow-y":[{
"overflow-y":S()
}
],
overscroll:[{
overscroll:w()
}
],
"overscroll-x":[{
"overscroll-x":w()
}
],
"overscroll-y":[{
"overscroll-y":w()
}
],
position:["static",
"fixed",
"absolute",
"relative",
"sticky"],
inset:[{
inset:[g]
}
],
"inset-x":[{
"inset-x":[g]
}
],
"inset-y":[{
"inset-y":[g]
}
],
start:[{
start:[g]
}
],
end:[{
end:[g]
}
],
top:[{
top:[g]
}
],
right:[{
right:[g]
}
],
bottom:[{
bottom:[g]
}
],
left:[{
left:[g]
}
],
visibility:["visible",
"invisible",
"collapse"],
z:[{
z:["auto",
pa,
ze]
}
],
basis:[{
basis:R()
}
],
"flex-direction":[{
flex:["row",
"row-reverse",
"col",
"col-reverse"]
}
],
"flex-wrap":[{
flex:["wrap",
"wrap-reverse",
"nowrap"]
}
],
flex:[{
flex:["1",
"auto",
"initial",
"none",
ze]
}
],
grow:[{
grow:G()
}
],
shrink:[{
shrink:G()
}
],
order:[{
order:["first",
"last",
"none",
pa,
ze]
}
],
"grid-cols":[{
"grid-cols":[ma]
}
],
"col-start-end":[{
col:["auto",
{
span:["full",
pa,
ze]
}
,
ze]
}
],
"col-start":[{
"col-start":U()
}
],
"col-end":[{
"col-end":U()
}
],
"grid-rows":[{
"grid-rows":[ma]
}
],
"row-start-end":[{
row:["auto",
{
span:[pa,
ze]
}
,
ze]
}
],
"row-start":[{
"row-start":U()
}
],
"row-end":[{
"row-end":U()
}
],
"grid-flow":[{
"grid-flow":["row",
"col",
"dense",
"row-dense",
"col-dense"]
}
],
"auto-cols":[{
"auto-cols":["auto",
"min",
"max",
"fr",
ze]
}
],
"auto-rows":[{
"auto-rows":["auto",
"min",
"max",
"fr",
ze]
}
],
gap:[{
gap:[h]
}
],
"gap-x":[{
"gap-x":[h]
}
],
"gap-y":[{
"gap-y":[h]
}
],
"justify-content":[{
justify:["normal",
...D()]
}
],
"justify-items":[{
"justify-items":["start",
"end",
"center",
"stretch"]
}
],
"justify-self":[{
"justify-self":["auto",
"start",
"end",
"center",
"stretch"]
}
],
"align-content":[{
content:["normal",
...D(),
"baseline"]
}
],
"align-items":[{
items:["start",
"end",
"center",
"baseline",
"stretch"]
}
],
"align-self":[{
self:["auto",
"start",
"end",
"center",
"stretch",
"baseline"]
}
],
"place-content":[{
"place-content":[...D(),
"baseline"]
}
],
"place-items":[{
"place-items":["start",
"end",
"center",
"baseline",
"stretch"]
}
],
"place-self":[{
"place-self":["auto",
"start",
"end",
"center",
"stretch"]
}
],
p:[{
p:[y]
}
],
px:[{
px:[y]
}
],
py:[{
py:[y]
}
],
ps:[{
ps:[y]
}
],
pe:[{
pe:[y]
}
],
pt:[{
pt:[y]
}
],
pr:[{
pr:[y]
}
],
pb:[{
pb:[y]
}
],
pl:[{
pl:[y]
}
],
m:[{
m:[p]
}
],
mx:[{
mx:[p]
}
],
my:[{
my:[p]
}
],
ms:[{
ms:[p]
}
],
me:[{
me:[p]
}
],
mt:[{
mt:[p]
}
],
mr:[{
mr:[p]
}
],
mb:[{
mb:[p]
}
],
ml:[{
ml:[p]
}
],
"space-x":[{
"space-x":[T]
}
],
"space-x-reverse":["space-x-reverse"],
"space-y":[{
"space-y":[T]
}
],
"space-y-reverse":["space-y-reverse"],
w:[{
w:["auto",
"min",
"max",
"fit",
"svw",
"lvw",
"dvw",
ze,
e]
}
],
"min-w":[{
"min-w":[ze,
e,
"min",
"max",
"fit"]
}
],
"max-w":[{
"max-w":[ze,
e,
"none",
"full",
"min",
"max",
"fit",
"prose",
{
screen:[sr]
}
,
sr]
}
],
h:[{
h:[ze,
e,
"auto",
"min",
"max",
"fit",
"svh",
"lvh",
"dvh"]
}
],
"min-h":[{
"min-h":[ze,
e,
"min",
"max",
"fit",
"svh",
"lvh",
"dvh"]
}
],
"max-h":[{
"max-h":[ze,
e,
"min",
"max",
"fit",
"svh",
"lvh",
"dvh"]
}
],
size:[{
size:[ze,
e,
"auto",
"min",
"max",
"fit"]
}
],
"font-size":[{
text:["base",
sr,
rr]
}
],
"font-smoothing":["antialiased",
"subpixel-antialiased"],
"font-style":["italic",
"not-italic"],
"font-weight":[{
font:["thin",
"extralight",
"light",
"normal",
"medium",
"semibold",
"bold",
"extrabold",
"black",
Ld]
}
],
"font-family":[{
font:[ma]
}
],
"fvn-normal":["normal-nums"],
"fvn-ordinal":["ordinal"],
"fvn-slashed-zero":["slashed-zero"],
"fvn-figure":["lining-nums",
"oldstyle-nums"],
"fvn-spacing":["proportional-nums",
"tabular-nums"],
"fvn-fraction":["diagonal-fractions",
"stacked-fractions"],
tracking:[{
tracking:["tighter",
"tight",
"normal",
"wide",
"wider",
"widest",
ze]
}
],
"line-clamp":[{
"line-clamp":["none",
yo,
Ld]
}
],
leading:[{
leading:["none",
"tight",
"snug",
"normal",
"relaxed",
"loose",
Di,
ze]
}
],
"list-image":[{
"list-image":["none",
ze]
}
],
"list-style-type":[{
list:["none",
"disc",
"decimal",
ze]
}
],
"list-style-position":[{
list:["inside",
"outside"]
}
],
"placeholder-color":[{
placeholder:[t]
}
],
"placeholder-opacity":[{
"placeholder-opacity":[u]
}
],
"text-alignment":[{
text:["left",
"center",
"right",
"justify",
"start",
"end"]
}
],
"text-color":[{
text:[t]
}
],
"text-opacity":[{
"text-opacity":[u]
}
],
"text-decoration":["underline",
"overline",
"line-through",
"no-underline"],
"text-decoration-style":[{
decoration:[...H(),
"wavy"]
}
],
"text-decoration-thickness":[{
decoration:["auto",
"from-font",
Di,
rr]
}
],
"underline-offset":[{
"underline-offset":["auto",
Di,
ze]
}
],
"text-decoration-color":[{
decoration:[t]
}
],
"text-transform":["uppercase",
"lowercase",
"capitalize",
"normal-case"],
"text-overflow":["truncate",
"text-ellipsis",
"text-clip"],
"text-wrap":[{
text:["wrap",
"nowrap",
"balance",
"pretty"]
}
],
indent:[{
indent:N()
}
],
"vertical-align":[{
align:["baseline",
"top",
"middle",
"bottom",
"text-top",
"text-bottom",
"sub",
"super",
ze]
}
],
whitespace:[{
whitespace:["normal",
"nowrap",
"pre",
"pre-line",
"pre-wrap",
"break-spaces"]
}
],
break:[{
break:["normal",
"words",
"all",
"keep"]
}
],
hyphens:[{
hyphens:["none",
"manual",
"auto"]
}
],
content:[{
content:["none",
ze]
}
],
"bg-attachment":[{
bg:["fixed",
"local",
"scroll"]
}
],
"bg-clip":[{
"bg-clip":["border",
"padding",
"content",
"text"]
}
],
"bg-opacity":[{
"bg-opacity":[u]
}
],
"bg-origin":[{
"bg-origin":["border",
"padding",
"content"]
}
],
"bg-position":[{
bg:[...W(),
E1]
}
],
"bg-repeat":[{
bg:["no-repeat",
{
repeat:["",
"x",
"y",
"round",
"space"]
}
]
}
],
"bg-size":[{
bg:["auto",
"cover",
"contain",
S1]
}
],
"bg-image":[{
bg:["none",
{
"gradient-to":["t",
"tr",
"r",
"br",
"b",
"bl",
"l",
"tl"]
}
,
w1]
}
],
"bg-color":[{
bg:[t]
}
],
"gradient-from-pos":[{
from:[_]
}
],
"gradient-via-pos":[{
via:[_]
}
],
"gradient-to-pos":[{
to:[_]
}
],
"gradient-from":[{
from:[m]
}
],
"gradient-via":[{
via:[m]
}
],
"gradient-to":[{
to:[m]
}
],
rounded:[{
rounded:[s]
}
],
"rounded-s":[{
"rounded-s":[s]
}
],
"rounded-e":[{
"rounded-e":[s]
}
],
"rounded-t":[{
"rounded-t":[s]
}
],
"rounded-r":[{
"rounded-r":[s]
}
],
"rounded-b":[{
"rounded-b":[s]
}
],
"rounded-l":[{
"rounded-l":[s]
}
],
"rounded-ss":[{
"rounded-ss":[s]
}
],
"rounded-se":[{
"rounded-se":[s]
}
],
"rounded-ee":[{
"rounded-ee":[s]
}
],
"rounded-es":[{
"rounded-es":[s]
}
],
"rounded-tl":[{
"rounded-tl":[s]
}
],
"rounded-tr":[{
"rounded-tr":[s]
}
],
"rounded-br":[{
"rounded-br":[s]
}
],
"rounded-bl":[{
"rounded-bl":[s]
}
],
"border-w":[{
border:[a]
}
],
"border-w-x":[{
"border-x":[a]
}
],
"border-w-y":[{
"border-y":[a]
}
],
"border-w-s":[{
"border-s":[a]
}
],
"border-w-e":[{
"border-e":[a]
}
],
"border-w-t":[{
"border-t":[a]
}
],
"border-w-r":[{
"border-r":[a]
}
],
"border-w-b":[{
"border-b":[a]
}
],
"border-w-l":[{
"border-l":[a]
}
],
"border-opacity":[{
"border-opacity":[u]
}
],
"border-style":[{
border:[...H(),
"hidden"]
}
],
"divide-x":[{
"divide-x":[a]
}
],
"divide-x-reverse":["divide-x-reverse"],
"divide-y":[{
"divide-y":[a]
}
],
"divide-y-reverse":["divide-y-reverse"],
"divide-opacity":[{
"divide-opacity":[u]
}
],
"divide-style":[{
divide:H()
}
],
"border-color":[{
border:[r]
}
],
"border-color-x":[{
"border-x":[r]
}
],
"border-color-y":[{
"border-y":[r]
}
],
"border-color-s":[{
"border-s":[r]
}
],
"border-color-e":[{
"border-e":[r]
}
],
"border-color-t":[{
"border-t":[r]
}
],
"border-color-r":[{
"border-r":[r]
}
],
"border-color-b":[{
"border-b":[r]
}
],
"border-color-l":[{
"border-l":[r]
}
],
"divide-color":[{
divide:[r]
}
],
"outline-style":[{
outline:["",
...H()]
}
],
"outline-offset":[{
"outline-offset":[Di,
ze]
}
],
"outline-w":[{
outline:[Di,
rr]
}
],
"outline-color":[{
outline:[t]
}
],
"ring-w":[{
ring:k()
}
],
"ring-w-inset":["ring-inset"],
"ring-color":[{
ring:[t]
}
],
"ring-opacity":[{
"ring-opacity":[u]
}
],
"ring-offset-w":[{
"ring-offset":[Di,
rr]
}
],
"ring-offset-color":[{
"ring-offset":[t]
}
],
shadow:[{
shadow:["",
"inner",
"none",
sr,
T1]
}
],
"shadow-color":[{
shadow:[ma]
}
],
opacity:[{
opacity:[u]
}
],
"mix-blend":[{
"mix-blend":[...Y(),
"plus-lighter",
"plus-darker"]
}
],
"bg-blend":[{
"bg-blend":Y()
}
],
filter:[{
filter:["",
"none"]
}
],
blur:[{
blur:[n]
}
],
brightness:[{
brightness:[i]
}
],
contrast:[{
contrast:[l]
}
],
"drop-shadow":[{
"drop-shadow":["",
"none",
sr,
ze]
}
],
grayscale:[{
grayscale:[c]
}
],
"hue-rotate":[{
"hue-rotate":[d]
}
],
invert:[{
invert:[f]
}
],
saturate:[{
saturate:[v]
}
],
sepia:[{
sepia:[E]
}
],
"backdrop-filter":[{
"backdrop-filter":["",
"none"]
}
],
"backdrop-blur":[{
"backdrop-blur":[n]
}
],
"backdrop-brightness":[{
"backdrop-brightness":[i]
}
],
"backdrop-contrast":[{
"backdrop-contrast":[l]
}
],
"backdrop-grayscale":[{
"backdrop-grayscale":[c]
}
],
"backdrop-hue-rotate":[{
"backdrop-hue-rotate":[d]
}
],
"backdrop-invert":[{
"backdrop-invert":[f]
}
],
"backdrop-opacity":[{
"backdrop-opacity":[u]
}
],
"backdrop-saturate":[{
"backdrop-saturate":[v]
}
],
"backdrop-sepia":[{
"backdrop-sepia":[E]
}
],
"border-collapse":[{
border:["collapse",
"separate"]
}
],
"border-spacing":[{
"border-spacing":[o]
}
],
"border-spacing-x":[{
"border-spacing-x":[o]
}
],
"border-spacing-y":[{
"border-spacing-y":[o]
}
],
"table-layout":[{
table:["auto",
"fixed"]
}
],
caption:[{
caption:["top",
"bottom"]
}
],
transition:[{
transition:["none",
"all",
"",
"colors",
"opacity",
"shadow",
"transform",
ze]
}
],
duration:[{
duration:te()
}
],
ease:[{
ease:["linear",
"in",
"out",
"in-out",
ze]
}
],
delay:[{
delay:te()
}
],
animate:[{
animate:["none",
"spin",
"ping",
"pulse",
"bounce",
ze]
}
],
transform:[{
transform:["",
"gpu",
"none"]
}
],
scale:[{
scale:[x]
}
],
"scale-x":[{
"scale-x":[x]
}
],
"scale-y":[{
"scale-y":[x]
}
],
rotate:[{
rotate:[pa,
ze]
}
],
"translate-x":[{
"translate-x":[C]
}
],
"translate-y":[{
"translate-y":[C]
}
],
"skew-x":[{
"skew-x":[A]
}
],
"skew-y":[{
"skew-y":[A]
}
],
"transform-origin":[{
origin:["center",
"top",
"top-right",
"right",
"bottom-right",
"bottom",
"bottom-left",
"left",
"top-left",
ze]
}
],
accent:[{
accent:["auto",
t]
}
],
appearance:[{
appearance:["none",
"auto"]
}
],
cursor:[{
cursor:["auto",
"default",
"pointer",
"wait",
"text",
"move",
"help",
"not-allowed",
"none",
"context-menu",
"progress",
"cell",
"crosshair",
"vertical-text",
"alias",
"copy",
"no-drop",
"grab",
"grabbing",
"all-scroll",
"col-resize",
"row-resize",
"n-resize",
"e-resize",
"s-resize",
"w-resize",
"ne-resize",
"nw-resize",
"se-resize",
"sw-resize",
"ew-resize",
"ns-resize",
"nesw-resize",
"nwse-resize",
"zoom-in",
"zoom-out",
ze]
}
],
"caret-color":[{
caret:[t]
}
],
"pointer-events":[{
"pointer-events":["none",
"auto"]
}
],
resize:[{
resize:["none",
"y",
"x",
""]
}
],
"scroll-behavior":[{
scroll:["auto",
"smooth"]
}
],
"scroll-m":[{
"scroll-m":N()
}
],
"scroll-mx":[{
"scroll-mx":N()
}
],
"scroll-my":[{
"scroll-my":N()
}
],
"scroll-ms":[{
"scroll-ms":N()
}
],
"scroll-me":[{
"scroll-me":N()
}
],
"scroll-mt":[{
"scroll-mt":N()
}
],
"scroll-mr":[{
"scroll-mr":N()
}
],
"scroll-mb":[{
"scroll-mb":N()
}
],
"scroll-ml":[{
"scroll-ml":N()
}
],
"scroll-p":[{
"scroll-p":N()
}
],
"scroll-px":[{
"scroll-px":N()
}
],
"scroll-py":[{
"scroll-py":N()
}
],
"scroll-ps":[{
"scroll-ps":N()
}
],
"scroll-pe":[{
"scroll-pe":N()
}
],
"scroll-pt":[{
"scroll-pt":N()
}
],
"scroll-pr":[{
"scroll-pr":N()
}
],
"scroll-pb":[{
"scroll-pb":N()
}
],
"scroll-pl":[{
"scroll-pl":N()
}
],
"snap-align":[{
snap:["start",
"end",
"center",
"align-none"]
}
],
"snap-stop":[{
snap:["normal",
"always"]
}
],
"snap-type":[{
snap:["none",
"x",
"y",
"both"]
}
],
"snap-strictness":[{
snap:["mandatory",
"proximity"]
}
],
touch:[{
touch:["auto",
"none",
"manipulation"]
}
],
"touch-x":[{
"touch-pan":["x",
"left",
"right"]
}
],
"touch-y":[{
"touch-pan":["y",
"up",
"down"]
}
],
"touch-pz":["touch-pinch-zoom"],
select:[{
select:["none",
"text",
"all",
"auto"]
}
],
"will-change":[{
"will-change":["auto",
"scroll",
"contents",
"transform",
ze]
}
],
fill:[{
fill:[t,
"none"]
}
],
"stroke-w":[{
stroke:[Di,
rr,
Ld]
}
],
stroke:[{
stroke:[t,
"none"]
}
],
sr:["sr-only",
"not-sr-only"],
"forced-color-adjust":[{
"forced-color-adjust":["auto",
"none"]
}
]
}
,
conflictingClassGroups:{
overflow:["overflow-x",
"overflow-y"],
overscroll:["overscroll-x",
"overscroll-y"],
inset:["inset-x",
"inset-y",
"start",
"end",
"top",
"right",
"bottom",
"left"],
"inset-x":["right",
"left"],
"inset-y":["top",
"bottom"],
flex:["basis",
"grow",
"shrink"],
gap:["gap-x",
"gap-y"],
p:["px",
"py",
"ps",
"pe",
"pt",
"pr",
"pb",
"pl"],
px:["pr",
"pl"],
py:["pt",
"pb"],
m:["mx",
"my",
"ms",
"me",
"mt",
"mr",
"mb",
"ml"],
mx:["mr",
"ml"],
my:["mt",
"mb"],
size:["w",
"h"],
"font-size":["leading"],
"fvn-normal":["fvn-ordinal",
"fvn-slashed-zero",
"fvn-figure",
"fvn-spacing",
"fvn-fraction"],
"fvn-ordinal":["fvn-normal"],
"fvn-slashed-zero":["fvn-normal"],
"fvn-figure":["fvn-normal"],
"fvn-spacing":["fvn-normal"],
"fvn-fraction":["fvn-normal"],
"line-clamp":["display",
"overflow"],
rounded:["rounded-s",
"rounded-e",
"rounded-t",
"rounded-r",
"rounded-b",
"rounded-l",
"rounded-ss",
"rounded-se",
"rounded-ee",
"rounded-es",
"rounded-tl",
"rounded-tr",
"rounded-br",
"rounded-bl"],
"rounded-s":["rounded-ss",
"rounded-es"],
"rounded-e":["rounded-se",
"rounded-ee"],
"rounded-t":["rounded-tl",
"rounded-tr"],
"rounded-r":["rounded-tr",
"rounded-br"],
"rounded-b":["rounded-br",
"rounded-bl"],
"rounded-l":["rounded-tl",
"rounded-bl"],
"border-spacing":["border-spacing-x",
"border-spacing-y"],
"border-w":["border-w-s",
"border-w-e",
"border-w-t",
"border-w-r",
"border-w-b",
"border-w-l"],
"border-w-x":["border-w-r",
"border-w-l"],
"border-w-y":["border-w-t",
"border-w-b"],
"border-color":["border-color-s",
"border-color-e",
"border-color-t",
"border-color-r",
"border-color-b",
"border-color-l"],
"border-color-x":["border-color-r",
"border-color-l"],
"border-color-y":["border-color-t",
"border-color-b"],
"scroll-m":["scroll-mx",
"scroll-my",
"scroll-ms",
"scroll-me",
"scroll-mt",
"scroll-mr",
"scroll-mb",
"scroll-ml"],
"scroll-mx":["scroll-mr",
"scroll-ml"],
"scroll-my":["scroll-mt",
"scroll-mb"],
"scroll-p":["scroll-px",
"scroll-py",
"scroll-ps",
"scroll-pe",
"scroll-pt",
"scroll-pr",
"scroll-pb",
"scroll-pl"],
"scroll-px":["scroll-pr",
"scroll-pl"],
"scroll-py":["scroll-pt",
"scroll-pb"],
touch:["touch-x",
"touch-y",
"touch-pz"],
"touch-x":["touch"],
"touch-y":["touch"],
"touch-pz":["touch"]
}
,
conflictingClassGroupModifiers:{
"font-size":["leading"]
}

}

}
,
P1=d1(R1);
function Ps(...t){
return P1(Zx(t))
}
const D1=jA,
rS=I.forwardRef(({
className:t,
...e
}
,
n)=>q.jsx(Wx,
{
ref:n,
className:Ps("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
t),
...e
}
));
rS.displayName=Wx.displayName;
const L1=YA("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
{
variants:{
variant:{
default:"border bg-background text-foreground",
destructive:"destructive group border-destructive bg-destructive text-destructive-foreground"
}

}
,
defaultVariants:{
variant:"default"
}

}
),
sS=I.forwardRef(({
className:t,
variant:e,
...n
}
,
i)=>q.jsx(Xx,
{
ref:i,
className:Ps(L1({
variant:e
}
),
t),
...n
}
));
sS.displayName=Xx.displayName;
const I1=I.forwardRef(({
className:t,
...e
}
,
n)=>q.jsx(qx,
{
ref:n,
className:Ps("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
t),
...e
}
));
I1.displayName=qx.displayName;
const oS=I.forwardRef(({
className:t,
...e
}
,
n)=>q.jsx($x,
{
ref:n,
className:Ps("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
t),
"toast-close":"",
...e,
children:q.jsx(QA,
{
className:"h-4 w-4"
}
)
}
));
oS.displayName=$x.displayName;
const aS=I.forwardRef(({
className:t,
...e
}
,
n)=>q.jsx(jx,
{
ref:n,
className:Ps("text-sm font-semibold",
t),
...e
}
));
aS.displayName=jx.displayName;
const lS=I.forwardRef(({
className:t,
...e
}
,
n)=>q.jsx(Yx,
{
ref:n,
className:Ps("text-sm opacity-90",
t),
...e
}
));
lS.displayName=Yx.displayName;
function N1(){
const{
toasts:t
}
=iA();
return q.jsxs(D1,
{
children:[t.map(function({
id:e,
title:n,
description:i,
action:r,
...s
}
){
return q.jsxs(sS,
{
...s,
children:[q.jsxs("div",
{
className:"grid gap-1",
children:[n&&q.jsx(aS,
{
children:n
}
),
i&&q.jsx(lS,
{
children:i
}
)]
}
),
r,
q.jsx(oS,
{

}
)]
}
,
e)
}
),
q.jsx(rS,
{

}
)]
}
)
}
const U1=["top",
"right",
"bottom",
"left"],
Hr=Math.min,
Rn=Math.max,
fu=Math.round,
Yl=Math.floor,
Ai=t=>({
x:t,
y:t
}
),
O1={
left:"right",
right:"left",
bottom:"top",
top:"bottom"
}
,
F1={
start:"end",
end:"start"
}
;
function fh(t,
e,
n){
return Rn(t,
Hr(e,
n))
}
function Zi(t,
e){
return typeof t=="function"?t(e):t
}
function Qi(t){
return t.split("-")[0]
}
function Jo(t){
return t.split("-")[1]
}
function fm(t){
return t==="x"?"y":"x"
}
function hm(t){
return t==="y"?"height":"width"
}
function Vr(t){
return["top",
"bottom"].includes(Qi(t))?"y":"x"
}
function pm(t){
return fm(Vr(t))
}
function k1(t,
e,
n){
n===void 0&&(n=!1);
const i=Jo(t),
r=pm(t),
s=hm(r);
let o=r==="x"?i===(n?"end":"start")?"right":"left":i==="start"?"bottom":"top";
return e.reference[s]>e.floating[s]&&(o=hu(o)),
[o,
hu(o)]
}
function B1(t){
const e=hu(t);
return[hh(t),
e,
hh(e)]
}
function hh(t){
return t.replace(/start|end/g,
e=>F1[e])
}
function z1(t,
e,
n){
const i=["left",
"right"],
r=["right",
"left"],
s=["top",
"bottom"],
o=["bottom",
"top"];
switch(t){
case"top":case"bottom":return n?e?r:i:e?i:r;
case"left":case"right":return e?s:o;
default:return[]
}

}
function H1(t,
e,
n,
i){
const r=Jo(t);
let s=z1(Qi(t),
n==="start",
i);
return r&&(s=s.map(o=>o+"-"+r),
e&&(s=s.concat(s.map(hh)))),
s
}
function hu(t){
return t.replace(/left|right|bottom|top/g,
e=>O1[e])
}
function V1(t){
return{
top:0,
right:0,
bottom:0,
left:0,
...t
}

}
function cS(t){
return typeof t!="number"?V1(t):{
top:t,
right:t,
bottom:t,
left:t
}

}
function pu(t){
const{
x:e,
y:n,
width:i,
height:r
}
=t;
return{
width:i,
height:r,
top:n,
left:e,
right:e+i,
bottom:n+r,
x:e,
y:n
}

}
function vv(t,
e,
n){
let{
reference:i,
floating:r
}
=t;
const s=Vr(e),
o=pm(e),
a=hm(o),
l=Qi(e),
c=s==="y",
d=i.x+i.width/2-r.width/2,
f=i.y+i.height/2-r.height/2,
h=i[a]/2-r[a]/2;
let m;
switch(l){
case"top":m={
x:d,
y:i.y-r.height
}
;
break;
case"bottom":m={
x:d,
y:i.y+i.height
}
;
break;
case"right":m={
x:i.x+i.width,
y:f
}
;
break;
case"left":m={
x:i.x-r.width,
y:f
}
;
break;
default:m={
x:i.x,
y:i.y
}

}
switch(Jo(e)){
case"start":m[o]-=h*(n&&c?-1:1);
break;
case"end":m[o]+=h*(n&&c?-1:1);
break
}
return m
}
const G1=async(t,
e,
n)=>{
const{
placement:i="bottom",
strategy:r="absolute",
middleware:s=[],
platform:o
}
=n,
a=s.filter(Boolean),
l=await(o.isRTL==null?void 0:o.isRTL(e));
let c=await o.getElementRects({
reference:t,
floating:e,
strategy:r
}
),
{
x:d,
y:f
}
=vv(c,
i,
l),
h=i,
m={

}
,
_=0;
for(let g=0;
g<a.length;
g++){
const{
name:p,
fn:u
}
=a[g],
{
x:y,
y:v,
data:x,
reset:E
}
=await u({
x:d,
y:f,
initialPlacement:i,
placement:h,
strategy:r,
middlewareData:m,
rects:c,
platform:o,
elements:{
reference:t,
floating:e
}

}
);
d=y??d,
f=v??f,
m={
...m,
[p]:{
...m[p],
...x
}

}
,
E&&_<=50&&(_++,
typeof E=="object"&&(E.placement&&(h=E.placement),
E.rects&&(c=E.rects===!0?await o.getElementRects({
reference:t,
floating:e,
strategy:r
}
):E.rects),
{
x:d,
y:f
}
=vv(c,
h,
l)),
g=-1)
}
return{
x:d,
y:f,
placement:h,
strategy:r,
middlewareData:m
}

}
;
async function rl(t,
e){
var n;
e===void 0&&(e={

}
);
const{
x:i,
y:r,
platform:s,
rects:o,
elements:a,
strategy:l
}
=t,
{
boundary:c="clippingAncestors",
rootBoundary:d="viewport",
elementContext:f="floating",
altBoundary:h=!1,
padding:m=0
}
=Zi(e,
t),
_=cS(m),
p=a[h?f==="floating"?"reference":"floating":f],
u=pu(await s.getClippingRect({
element:(n=await(s.isElement==null?void 0:s.isElement(p)))==null||n?p:p.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(a.floating)),
boundary:c,
rootBoundary:d,
strategy:l
}
)),
y=f==="floating"?{
x:i,
y:r,
width:o.floating.width,
height:o.floating.height
}
:o.reference,
v=await(s.getOffsetParent==null?void 0:s.getOffsetParent(a.floating)),
x=await(s.isElement==null?void 0:s.isElement(v))?await(s.getScale==null?void 0:s.getScale(v))||{
x:1,
y:1
}
:{
x:1,
y:1
}
,
E=pu(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({
elements:a,
rect:y,
offsetParent:v,
strategy:l
}
):y);
return{
top:(u.top-E.top+_.top)/x.y,
bottom:(E.bottom-u.bottom+_.bottom)/x.y,
left:(u.left-E.left+_.left)/x.x,
right:(E.right-u.right+_.right)/x.x
}

}
const W1=t=>({
name:"arrow",
options:t,
async fn(e){
const{
x:n,
y:i,
placement:r,
rects:s,
platform:o,
elements:a,
middlewareData:l
}
=e,
{
element:c,
padding:d=0
}
=Zi(t,
e)||{

}
;
if(c==null)return{

}
;
const f=cS(d),
h={
x:n,
y:i
}
,
m=pm(r),
_=hm(m),
g=await o.getDimensions(c),
p=m==="y",
u=p?"top":"left",
y=p?"bottom":"right",
v=p?"clientHeight":"clientWidth",
x=s.reference[_]+s.reference[m]-h[m]-s.floating[_],
E=h[m]-s.reference[m],
A=await(o.getOffsetParent==null?void 0:o.getOffsetParent(c));
let T=A?A[v]:0;
(!T||!await(o.isElement==null?void 0:o.isElement(A)))&&(T=a.floating[v]||s.floating[_]);
const C=x/2-E/2,
w=T/2-g[_]/2-1,
S=Hr(f[u],
w),
R=Hr(f[y],
w),
N=S,
k=T-g[_]-R,
U=T/2-g[_]/2+C,
W=fh(N,
U,
k),
H=!l.arrow&&Jo(r)!=null&&U!==W&&s.reference[_]/2-(U<N?S:R)-g[_]/2<0,
Y=H?U<N?U-N:U-k:0;
return{
[m]:h[m]+Y,
data:{
[m]:W,
centerOffset:U-W-Y,
...H&&{
alignmentOffset:Y
}

}
,
reset:H
}

}

}
),
X1=function(t){
return t===void 0&&(t={

}
),
{
name:"flip",
options:t,
async fn(e){
var n,
i;
const{
placement:r,
middlewareData:s,
rects:o,
initialPlacement:a,
platform:l,
elements:c
}
=e,
{
mainAxis:d=!0,
crossAxis:f=!0,
fallbackPlacements:h,
fallbackStrategy:m="bestFit",
fallbackAxisSideDirection:_="none",
flipAlignment:g=!0,
...p
}
=Zi(t,
e);
if((n=s.arrow)!=null&&n.alignmentOffset)return{

}
;
const u=Qi(r),
y=Vr(a),
v=Qi(a)===a,
x=await(l.isRTL==null?void 0:l.isRTL(c.floating)),
E=h||(v||!g?[hu(a)]:B1(a)),
A=_!=="none";
!h&&A&&E.push(...H1(a,
g,
_,
x));
const T=[a,
...E],
C=await rl(e,
p),
w=[];
let S=((i=s.flip)==null?void 0:i.overflows)||[];
if(d&&w.push(C[u]),
f){
const U=k1(r,
o,
x);
w.push(C[U[0]],
C[U[1]])
}
if(S=[...S,
{
placement:r,
overflows:w
}
],
!w.every(U=>U<=0)){
var R,
N;
const U=(((R=s.flip)==null?void 0:R.index)||0)+1,
W=T[U];
if(W)return{
data:{
index:U,
overflows:S
}
,
reset:{
placement:W
}

}
;
let H=(N=S.filter(Y=>Y.overflows[0]<=0).sort((Y,
D)=>Y.overflows[1]-D.overflows[1])[0])==null?void 0:N.placement;
if(!H)switch(m){
case"bestFit":{
var k;
const Y=(k=S.filter(D=>{
if(A){
const G=Vr(D.placement);
return G===y||G==="y"
}
return!0
}
).map(D=>[D.placement,
D.overflows.filter(G=>G>0).reduce((G,
$)=>G+$,
0)]).sort((D,
G)=>D[1]-G[1])[0])==null?void 0:k[0];
Y&&(H=Y);
break
}
case"initialPlacement":H=a;
break
}
if(r!==H)return{
reset:{
placement:H
}

}

}
return{

}

}

}

}
;
function _v(t,
e){
return{
top:t.top-e.height,
right:t.right-e.width,
bottom:t.bottom-e.height,
left:t.left-e.width
}

}
function yv(t){
return U1.some(e=>t[e]>=0)
}
const j1=function(t){
return t===void 0&&(t={

}
),
{
name:"hide",
options:t,
async fn(e){
const{
rects:n
}
=e,
{
strategy:i="referenceHidden",
...r
}
=Zi(t,
e);
switch(i){
case"referenceHidden":{
const s=await rl(e,
{
...r,
elementContext:"reference"
}
),
o=_v(s,
n.reference);
return{
data:{
referenceHiddenOffsets:o,
referenceHidden:yv(o)
}

}

}
case"escaped":{
const s=await rl(e,
{
...r,
altBoundary:!0
}
),
o=_v(s,
n.floating);
return{
data:{
escapedOffsets:o,
escaped:yv(o)
}

}

}
default:return{

}

}

}

}

}
;
async function Y1(t,
e){
const{
placement:n,
platform:i,
elements:r
}
=t,
s=await(i.isRTL==null?void 0:i.isRTL(r.floating)),
o=Qi(n),
a=Jo(n),
l=Vr(n)==="y",
c=["left",
"top"].includes(o)?-1:1,
d=s&&l?-1:1,
f=Zi(e,
t);
let{
mainAxis:h,
crossAxis:m,
alignmentAxis:_
}
=typeof f=="number"?{
mainAxis:f,
crossAxis:0,
alignmentAxis:null
}
:{
mainAxis:f.mainAxis||0,
crossAxis:f.crossAxis||0,
alignmentAxis:f.alignmentAxis
}
;
return a&&typeof _=="number"&&(m=a==="end"?_*-1:_),
l?{
x:m*d,
y:h*c
}
:{
x:h*c,
y:m*d
}

}
const q1=function(t){
return t===void 0&&(t=0),
{
name:"offset",
options:t,
async fn(e){
var n,
i;
const{
x:r,
y:s,
placement:o,
middlewareData:a
}
=e,
l=await Y1(e,
t);
return o===((n=a.offset)==null?void 0:n.placement)&&(i=a.arrow)!=null&&i.alignmentOffset?{

}
:{
x:r+l.x,
y:s+l.y,
data:{
...l,
placement:o
}

}

}

}

}
,
$1=function(t){
return t===void 0&&(t={

}
),
{
name:"shift",
options:t,
async fn(e){
const{
x:n,
y:i,
placement:r
}
=e,
{
mainAxis:s=!0,
crossAxis:o=!1,
limiter:a={
fn:p=>{
let{
x:u,
y
}
=p;
return{
x:u,
y
}

}

}
,
...l
}
=Zi(t,
e),
c={
x:n,
y:i
}
,
d=await rl(e,
l),
f=Vr(Qi(r)),
h=fm(f);
let m=c[h],
_=c[f];
if(s){
const p=h==="y"?"top":"left",
u=h==="y"?"bottom":"right",
y=m+d[p],
v=m-d[u];
m=fh(y,
m,
v)
}
if(o){
const p=f==="y"?"top":"left",
u=f==="y"?"bottom":"right",
y=_+d[p],
v=_-d[u];
_=fh(y,
_,
v)
}
const g=a.fn({
...e,
[h]:m,
[f]:_
}
);
return{
...g,
data:{
x:g.x-n,
y:g.y-i,
enabled:{
[h]:s,
[f]:o
}

}

}

}

}

}
,
K1=function(t){
return t===void 0&&(t={

}
),
{
options:t,
fn(e){
const{
x:n,
y:i,
placement:r,
rects:s,
middlewareData:o
}
=e,
{
offset:a=0,
mainAxis:l=!0,
crossAxis:c=!0
}
=Zi(t,
e),
d={
x:n,
y:i
}
,
f=Vr(r),
h=fm(f);
let m=d[h],
_=d[f];
const g=Zi(a,
e),
p=typeof g=="number"?{
mainAxis:g,
crossAxis:0
}
:{
mainAxis:0,
crossAxis:0,
...g
}
;
if(l){
const v=h==="y"?"height":"width",
x=s.reference[h]-s.floating[v]+p.mainAxis,
E=s.reference[h]+s.reference[v]-p.mainAxis;
m<x?m=x:m>E&&(m=E)
}
if(c){
var u,
y;
const v=h==="y"?"width":"height",
x=["top",
"left"].includes(Qi(r)),
E=s.reference[f]-s.floating[v]+(x&&((u=o.offset)==null?void 0:u[f])||0)+(x?0:p.crossAxis),
A=s.reference[f]+s.reference[v]+(x?0:((y=o.offset)==null?void 0:y[f])||0)-(x?p.crossAxis:0);
_<E?_=E:_>A&&(_=A)
}
return{
[h]:m,
[f]:_
}

}

}

}
,
Z1=function(t){
return t===void 0&&(t={

}
),
{
name:"size",
options:t,
async fn(e){
var n,
i;
const{
placement:r,
rects:s,
platform:o,
elements:a
}
=e,
{
apply:l=()=>{

}
,
...c
}
=Zi(t,
e),
d=await rl(e,
c),
f=Qi(r),
h=Jo(r),
m=Vr(r)==="y",
{
width:_,
height:g
}
=s.floating;
let p,
u;
f==="top"||f==="bottom"?(p=f,
u=h===(await(o.isRTL==null?void 0:o.isRTL(a.floating))?"start":"end")?"left":"right"):(u=f,
p=h==="end"?"top":"bottom");
const y=g-d.top-d.bottom,
v=_-d.left-d.right,
x=Hr(g-d[p],
y),
E=Hr(_-d[u],
v),
A=!e.middlewareData.shift;
let T=x,
C=E;
if((n=e.middlewareData.shift)!=null&&n.enabled.x&&(C=v),
(i=e.middlewareData.shift)!=null&&i.enabled.y&&(T=y),
A&&!h){
const S=Rn(d.left,
0),
R=Rn(d.right,
0),
N=Rn(d.top,
0),
k=Rn(d.bottom,
0);
m?C=_-2*(S!==0||R!==0?S+R:Rn(d.left,
d.right)):T=g-2*(N!==0||k!==0?N+k:Rn(d.top,
d.bottom))
}
await l({
...e,
availableWidth:C,
availableHeight:T
}
);
const w=await o.getDimensions(a.floating);
return _!==w.width||g!==w.height?{
reset:{
rects:!0
}

}
:{

}

}

}

}
;
function Wu(){
return typeof window<"u"
}
function ea(t){
return uS(t)?(t.nodeName||"").toLowerCase():"#document"
}
function Ln(t){
var e;
return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window
}
function Ri(t){
var e;
return(e=(uS(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement
}
function uS(t){
return Wu()?t instanceof Node||t instanceof Ln(t).Node:!1
}
function fi(t){
return Wu()?t instanceof Element||t instanceof Ln(t).Element:!1
}
function Ci(t){
return Wu()?t instanceof HTMLElement||t instanceof Ln(t).HTMLElement:!1
}
function xv(t){
return!Wu()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof Ln(t).ShadowRoot
}
function yl(t){
const{
overflow:e,
overflowX:n,
overflowY:i,
display:r
}
=hi(t);
return/auto|scroll|overlay|hidden|clip/.test(e+i+n)&&!["inline",
"contents"].includes(r)
}
function Q1(t){
return["table",
"td",
"th"].includes(ea(t))
}
function Xu(t){
return[":popover-open",
":modal"].some(e=>{
try{
return t.matches(e)
}
catch{
return!1
}

}
)
}
function mm(t){
const e=gm(),
n=fi(t)?hi(t):t;
return["transform",
"translate",
"scale",
"rotate",
"perspective"].some(i=>n[i]?n[i]!=="none":!1)||(n.containerType?n.containerType!=="normal":!1)||!e&&(n.backdropFilter?n.backdropFilter!=="none":!1)||!e&&(n.filter?n.filter!=="none":!1)||["transform",
"translate",
"scale",
"rotate",
"perspective",
"filter"].some(i=>(n.willChange||"").includes(i))||["paint",
"layout",
"strict",
"content"].some(i=>(n.contain||"").includes(i))
}
function J1(t){
let e=Gr(t);
for(;
Ci(e)&&!Vo(e);
){
if(mm(e))return e;
if(Xu(e))return null;
e=Gr(e)
}
return null
}
function gm(){
return typeof CSS>"u"||!CSS.supports?!1:CSS.supports("-webkit-backdrop-filter",
"none")
}
function Vo(t){
return["html",
"body",
"#document"].includes(ea(t))
}
function hi(t){
return Ln(t).getComputedStyle(t)
}
function ju(t){
return fi(t)?{
scrollLeft:t.scrollLeft,
scrollTop:t.scrollTop
}
:{
scrollLeft:t.scrollX,
scrollTop:t.scrollY
}

}
function Gr(t){
if(ea(t)==="html")return t;
const e=t.assignedSlot||t.parentNode||xv(t)&&t.host||Ri(t);
return xv(e)?e.host:e
}
function dS(t){
const e=Gr(t);
return Vo(e)?t.ownerDocument?t.ownerDocument.body:t.body:Ci(e)&&yl(e)?e:dS(e)
}
function sl(t,
e,
n){
var i;
e===void 0&&(e=[]),
n===void 0&&(n=!0);
const r=dS(t),
s=r===((i=t.ownerDocument)==null?void 0:i.body),
o=Ln(r);
if(s){
const a=ph(o);
return e.concat(o,
o.visualViewport||[],
yl(r)?r:[],
a&&n?sl(a):[])
}
return e.concat(r,
sl(r,
[],
n))
}
function ph(t){
return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null
}
function fS(t){
const e=hi(t);
let n=parseFloat(e.width)||0,
i=parseFloat(e.height)||0;
const r=Ci(t),
s=r?t.offsetWidth:n,
o=r?t.offsetHeight:i,
a=fu(n)!==s||fu(i)!==o;
return a&&(n=s,
i=o),
{
width:n,
height:i,
$:a
}

}
function vm(t){
return fi(t)?t:t.contextElement
}
function xo(t){
const e=vm(t);
if(!Ci(e))return Ai(1);
const n=e.getBoundingClientRect(),
{
width:i,
height:r,
$:s
}
=fS(e);
let o=(s?fu(n.width):n.width)/i,
a=(s?fu(n.height):n.height)/r;
return(!o||!Number.isFinite(o))&&(o=1),
(!a||!Number.isFinite(a))&&(a=1),
{
x:o,
y:a
}

}
const eb=Ai(0);
function hS(t){
const e=Ln(t);
return!gm()||!e.visualViewport?eb:{
x:e.visualViewport.offsetLeft,
y:e.visualViewport.offsetTop
}

}
function tb(t,
e,
n){
return e===void 0&&(e=!1),
!n||e&&n!==Ln(t)?!1:e
}
function ws(t,
e,
n,
i){
e===void 0&&(e=!1),
n===void 0&&(n=!1);
const r=t.getBoundingClientRect(),
s=vm(t);
let o=Ai(1);
e&&(i?fi(i)&&(o=xo(i)):o=xo(t));
const a=tb(s,
n,
i)?hS(s):Ai(0);
let l=(r.left+a.x)/o.x,
c=(r.top+a.y)/o.y,
d=r.width/o.x,
f=r.height/o.y;
if(s){
const h=Ln(s),
m=i&&fi(i)?Ln(i):i;
let _=h,
g=ph(_);
for(;
g&&i&&m!==_;
){
const p=xo(g),
u=g.getBoundingClientRect(),
y=hi(g),
v=u.left+(g.clientLeft+parseFloat(y.paddingLeft))*p.x,
x=u.top+(g.clientTop+parseFloat(y.paddingTop))*p.y;
l*=p.x,
c*=p.y,
d*=p.x,
f*=p.y,
l+=v,
c+=x,
_=Ln(g),
g=ph(_)
}

}
return pu({
width:d,
height:f,
x:l,
y:c
}
)
}
function _m(t,
e){
const n=ju(t).scrollLeft;
return e?e.left+n:ws(Ri(t)).left+n
}
function pS(t,
e,
n){
n===void 0&&(n=!1);
const i=t.getBoundingClientRect(),
r=i.left+e.scrollLeft-(n?0:_m(t,
i)),
s=i.top+e.scrollTop;
return{
x:r,
y:s
}

}
function nb(t){
let{
elements:e,
rect:n,
offsetParent:i,
strategy:r
}
=t;
const s=r==="fixed",
o=Ri(i),
a=e?Xu(e.floating):!1;
if(i===o||a&&s)return n;
let l={
scrollLeft:0,
scrollTop:0
}
,
c=Ai(1);
const d=Ai(0),
f=Ci(i);
if((f||!f&&!s)&&((ea(i)!=="body"||yl(o))&&(l=ju(i)),
Ci(i))){
const m=ws(i);
c=xo(i),
d.x=m.x+i.clientLeft,
d.y=m.y+i.clientTop
}
const h=o&&!f&&!s?pS(o,
l,
!0):Ai(0);
return{
width:n.width*c.x,
height:n.height*c.y,
x:n.x*c.x-l.scrollLeft*c.x+d.x+h.x,
y:n.y*c.y-l.scrollTop*c.y+d.y+h.y
}

}
function ib(t){
return Array.from(t.getClientRects())
}
function rb(t){
const e=Ri(t),
n=ju(t),
i=t.ownerDocument.body,
r=Rn(e.scrollWidth,
e.clientWidth,
i.scrollWidth,
i.clientWidth),
s=Rn(e.scrollHeight,
e.clientHeight,
i.scrollHeight,
i.clientHeight);
let o=-n.scrollLeft+_m(t);
const a=-n.scrollTop;
return hi(i).direction==="rtl"&&(o+=Rn(e.clientWidth,
i.clientWidth)-r),
{
width:r,
height:s,
x:o,
y:a
}

}
function sb(t,
e){
const n=Ln(t),
i=Ri(t),
r=n.visualViewport;
let s=i.clientWidth,
o=i.clientHeight,
a=0,
l=0;
if(r){
s=r.width,
o=r.height;
const c=gm();
(!c||c&&e==="fixed")&&(a=r.offsetLeft,
l=r.offsetTop)
}
return{
width:s,
height:o,
x:a,
y:l
}

}
function ob(t,
e){
const n=ws(t,
!0,
e==="fixed"),
i=n.top+t.clientTop,
r=n.left+t.clientLeft,
s=Ci(t)?xo(t):Ai(1),
o=t.clientWidth*s.x,
a=t.clientHeight*s.y,
l=r*s.x,
c=i*s.y;
return{
width:o,
height:a,
x:l,
y:c
}

}
function Sv(t,
e,
n){
let i;
if(e==="viewport")i=sb(t,
n);
else if(e==="document")i=rb(Ri(t));
else if(fi(e))i=ob(e,
n);
else{
const r=hS(t);
i={
x:e.x-r.x,
y:e.y-r.y,
width:e.width,
height:e.height
}

}
return pu(i)
}
function mS(t,
e){
const n=Gr(t);
return n===e||!fi(n)||Vo(n)?!1:hi(n).position==="fixed"||mS(n,
e)
}
function ab(t,
e){
const n=e.get(t);
if(n)return n;
let i=sl(t,
[],
!1).filter(a=>fi(a)&&ea(a)!=="body"),
r=null;
const s=hi(t).position==="fixed";
let o=s?Gr(t):t;
for(;
fi(o)&&!Vo(o);
){
const a=hi(o),
l=mm(o);
!l&&a.position==="fixed"&&(r=null),
(s?!l&&!r:!l&&a.position==="static"&&!!r&&["absolute",
"fixed"].includes(r.position)||yl(o)&&!l&&mS(t,
o))?i=i.filter(d=>d!==o):r=a,
o=Gr(o)
}
return e.set(t,
i),
i
}
function lb(t){
let{
element:e,
boundary:n,
rootBoundary:i,
strategy:r
}
=t;
const o=[...n==="clippingAncestors"?Xu(e)?[]:ab(e,
this._c):[].concat(n),
i],
a=o[0],
l=o.reduce((c,
d)=>{
const f=Sv(e,
d,
r);
return c.top=Rn(f.top,
c.top),
c.right=Hr(f.right,
c.right),
c.bottom=Hr(f.bottom,
c.bottom),
c.left=Rn(f.left,
c.left),
c
}
,
Sv(e,
a,
r));
return{
width:l.right-l.left,
height:l.bottom-l.top,
x:l.left,
y:l.top
}

}
function cb(t){
const{
width:e,
height:n
}
=fS(t);
return{
width:e,
height:n
}

}
function ub(t,
e,
n){
const i=Ci(e),
r=Ri(e),
s=n==="fixed",
o=ws(t,
!0,
s,
e);
let a={
scrollLeft:0,
scrollTop:0
}
;
const l=Ai(0);
if(i||!i&&!s)if((ea(e)!=="body"||yl(r))&&(a=ju(e)),
i){
const h=ws(e,
!0,
s,
e);
l.x=h.x+e.clientLeft,
l.y=h.y+e.clientTop
}
else r&&(l.x=_m(r));
const c=r&&!i&&!s?pS(r,
a):Ai(0),
d=o.left+a.scrollLeft-l.x-c.x,
f=o.top+a.scrollTop-l.y-c.y;
return{
x:d,
y:f,
width:o.width,
height:o.height
}

}
function Id(t){
return hi(t).position==="static"
}
function Ev(t,
e){
if(!Ci(t)||hi(t).position==="fixed")return null;
if(e)return e(t);
let n=t.offsetParent;
return Ri(t)===n&&(n=n.ownerDocument.body),
n
}
function gS(t,
e){
const n=Ln(t);
if(Xu(t))return n;
if(!Ci(t)){
let r=Gr(t);
for(;
r&&!Vo(r);
){
if(fi(r)&&!Id(r))return r;
r=Gr(r)
}
return n
}
let i=Ev(t,
e);
for(;
i&&Q1(i)&&Id(i);
)i=Ev(i,
e);
return i&&Vo(i)&&Id(i)&&!mm(i)?n:i||J1(t)||n
}
const db=async function(t){
const e=this.getOffsetParent||gS,
n=this.getDimensions,
i=await n(t.floating);
return{
reference:ub(t.reference,
await e(t.floating),
t.strategy),
floating:{
x:0,
y:0,
width:i.width,
height:i.height
}

}

}
;
function fb(t){
return hi(t).direction==="rtl"
}
const hb={
convertOffsetParentRelativeRectToViewportRelativeRect:nb,
getDocumentElement:Ri,
getClippingRect:lb,
getOffsetParent:gS,
getElementRects:db,
getClientRects:ib,
getDimensions:cb,
getScale:xo,
isElement:fi,
isRTL:fb
}
;
function vS(t,
e){
return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height
}
function pb(t,
e){
let n=null,
i;
const r=Ri(t);
function s(){
var a;
clearTimeout(i),
(a=n)==null||a.disconnect(),
n=null
}
function o(a,
l){
a===void 0&&(a=!1),
l===void 0&&(l=1),
s();
const c=t.getBoundingClientRect(),
{
left:d,
top:f,
width:h,
height:m
}
=c;
if(a||e(),
!h||!m)return;
const _=Yl(f),
g=Yl(r.clientWidth-(d+h)),
p=Yl(r.clientHeight-(f+m)),
u=Yl(d),
v={
rootMargin:-_+"px "+-g+"px "+-p+"px "+-u+"px",
threshold:Rn(0,
Hr(1,
l))||1
}
;
let x=!0;
function E(A){
const T=A[0].intersectionRatio;
if(T!==l){
if(!x)return o();
T?o(!1,
T):i=setTimeout(()=>{
o(!1,
1e-7)
}
,
1e3)
}
T===1&&!vS(c,
t.getBoundingClientRect())&&o(),
x=!1
}
try{
n=new IntersectionObserver(E,
{
...v,
root:r.ownerDocument
}
)
}
catch{
n=new IntersectionObserver(E,
v)
}
n.observe(t)
}
return o(!0),
s
}
function mb(t,
e,
n,
i){
i===void 0&&(i={

}
);
const{
ancestorScroll:r=!0,
ancestorResize:s=!0,
elementResize:o=typeof ResizeObserver=="function",
layoutShift:a=typeof IntersectionObserver=="function",
animationFrame:l=!1
}
=i,
c=vm(t),
d=r||s?[...c?sl(c):[],
...sl(e)]:[];
d.forEach(u=>{
r&&u.addEventListener("scroll",
n,
{
passive:!0
}
),
s&&u.addEventListener("resize",
n)
}
);
const f=c&&a?pb(c,
n):null;
let h=-1,
m=null;
o&&(m=new ResizeObserver(u=>{
let[y]=u;
y&&y.target===c&&m&&(m.unobserve(e),
cancelAnimationFrame(h),
h=requestAnimationFrame(()=>{
var v;
(v=m)==null||v.observe(e)
}
)),
n()
}
),
c&&!l&&m.observe(c),
m.observe(e));
let _,
g=l?ws(t):null;
l&&p();
function p(){
const u=ws(t);
g&&!vS(g,
u)&&n(),
g=u,
_=requestAnimationFrame(p)
}
return n(),
()=>{
var u;
d.forEach(y=>{
r&&y.removeEventListener("scroll",
n),
s&&y.removeEventListener("resize",
n)
}
),
f==null||f(),
(u=m)==null||u.disconnect(),
m=null,
l&&cancelAnimationFrame(_)
}

}
const gb=q1,
vb=$1,
_b=X1,
yb=Z1,
xb=j1,
Mv=W1,
Sb=K1,
Eb=(t,
e,
n)=>{
const i=new Map,
r={
platform:hb,
...n
}
,
s={
...r.platform,
_c:i
}
;
return G1(t,
e,
{
...r,
platform:s
}
)
}
;
var Nc=typeof document<"u"?I.useLayoutEffect:I.useEffect;
function mu(t,
e){
if(t===e)return!0;
if(typeof t!=typeof e)return!1;
if(typeof t=="function"&&t.toString()===e.toString())return!0;
let n,
i,
r;
if(t&&e&&typeof t=="object"){
if(Array.isArray(t)){
if(n=t.length,
n!==e.length)return!1;
for(i=n;
i--!==0;
)if(!mu(t[i],
e[i]))return!1;
return!0
}
if(r=Object.keys(t),
n=r.length,
n!==Object.keys(e).length)return!1;
for(i=n;
i--!==0;
)if(!{

}
.hasOwnProperty.call(e,
r[i]))return!1;
for(i=n;
i--!==0;
){
const s=r[i];
if(!(s==="_owner"&&t.$$typeof)&&!mu(t[s],
e[s]))return!1
}
return!0
}
return t!==t&&e!==e
}
function _S(t){
return typeof window>"u"?1:(t.ownerDocument.defaultView||window).devicePixelRatio||1
}
function wv(t,
e){
const n=_S(t);
return Math.round(e*n)/n
}
function Nd(t){
const e=I.useRef(t);
return Nc(()=>{
e.current=t
}
),
e
}
function Mb(t){
t===void 0&&(t={

}
);
const{
placement:e="bottom",
strategy:n="absolute",
middleware:i=[],
platform:r,
elements:{
reference:s,
floating:o
}
={

}
,
transform:a=!0,
whileElementsMounted:l,
open:c
}
=t,
[d,
f]=I.useState({
x:0,
y:0,
strategy:n,
placement:e,
middlewareData:{

}
,
isPositioned:!1
}
),
[h,
m]=I.useState(i);
mu(h,
i)||m(i);
const[_,
g]=I.useState(null),
[p,
u]=I.useState(null),
y=I.useCallback(D=>{
D!==A.current&&(A.current=D,
g(D))
}
,
[]),
v=I.useCallback(D=>{
D!==T.current&&(T.current=D,
u(D))
}
,
[]),
x=s||_,
E=o||p,
A=I.useRef(null),
T=I.useRef(null),
C=I.useRef(d),
w=l!=null,
S=Nd(l),
R=Nd(r),
N=Nd(c),
k=I.useCallback(()=>{
if(!A.current||!T.current)return;
const D={
placement:e,
strategy:n,
middleware:h
}
;
R.current&&(D.platform=R.current),
Eb(A.current,
T.current,
D).then(G=>{
const $={
...G,
isPositioned:N.current!==!1
}
;
U.current&&!mu(C.current,
$)&&(C.current=$,
_l.flushSync(()=>{
f($)
}
))
}
)
}
,
[h,
e,
n,
R,
N]);
Nc(()=>{
c===!1&&C.current.isPositioned&&(C.current.isPositioned=!1,
f(D=>({
...D,
isPositioned:!1
}
)))
}
,
[c]);
const U=I.useRef(!1);
Nc(()=>(U.current=!0,
()=>{
U.current=!1
}
),
[]),
Nc(()=>{
if(x&&(A.current=x),
E&&(T.current=E),
x&&E){
if(S.current)return S.current(x,
E,
k);
k()
}

}
,
[x,
E,
k,
S,
w]);
const W=I.useMemo(()=>({
reference:A,
floating:T,
setReference:y,
setFloating:v
}
),
[y,
v]),
H=I.useMemo(()=>({
reference:x,
floating:E
}
),
[x,
E]),
Y=I.useMemo(()=>{
const D={
position:n,
left:0,
top:0
}
;
if(!H.floating)return D;
const G=wv(H.floating,
d.x),
$=wv(H.floating,
d.y);
return a?{
...D,
transform:"translate("+G+"px,
 "+$+"px)",
..._S(H.floating)>=1.5&&{
willChange:"transform"
}

}
:{
position:n,
left:G,
top:$
}

}
,
[n,
a,
H.floating,
d.x,
d.y]);
return I.useMemo(()=>({
...d,
update:k,
refs:W,
elements:H,
floatingStyles:Y
}
),
[d,
k,
W,
H,
Y])
}
const wb=t=>{
function e(n){
return{

}
.hasOwnProperty.call(n,
"current")
}
return{
name:"arrow",
options:t,
fn(n){
const{
element:i,
padding:r
}
=typeof t=="function"?t(n):t;
return i&&e(i)?i.current!=null?Mv({
element:i.current,
padding:r
}
).fn(n):{

}
:i?Mv({
element:i,
padding:r
}
).fn(n):{

}

}

}

}
,
Tb=(t,
e)=>({
...gb(t),
options:[t,
e]
}
),
Ab=(t,
e)=>({
...vb(t),
options:[t,
e]
}
),
bb=(t,
e)=>({
...Sb(t),
options:[t,
e]
}
),
Cb=(t,
e)=>({
..._b(t),
options:[t,
e]
}
),
Rb=(t,
e)=>({
...yb(t),
options:[t,
e]
}
),
Pb=(t,
e)=>({
...xb(t),
options:[t,
e]
}
),
Db=(t,
e)=>({
...wb(t),
options:[t,
e]
}
);
var Lb="Arrow",
yS=I.forwardRef((t,
e)=>{
const{
children:n,
width:i=10,
height:r=5,
...s
}
=t;
return q.jsx(Sn.svg,
{
...s,
ref:e,
width:i,
height:r,
viewBox:"0 0 30 10",
preserveAspectRatio:"none",
children:t.asChild?n:q.jsx("polygon",
{
points:"0,
0 30,
0 15,
10"
}
)
}
)
}
);
yS.displayName=Lb;
var Ib=yS;
function Nb(t){
const[e,
n]=I.useState(void 0);
return Ms(()=>{
if(t){
n({
width:t.offsetWidth,
height:t.offsetHeight
}
);
const i=new ResizeObserver(r=>{
if(!Array.isArray(r)||!r.length)return;
const s=r[0];
let o,
a;
if("borderBoxSize"in s){
const l=s.borderBoxSize,
c=Array.isArray(l)?l[0]:l;
o=c.inlineSize,
a=c.blockSize
}
else o=t.offsetWidth,
a=t.offsetHeight;
n({
width:o,
height:a
}
)
}
);
return i.observe(t,
{
box:"border-box"
}
),
()=>i.unobserve(t)
}
else n(void 0)
}
,
[t]),
e
}
var xS="Popper",
[SS,
ES]=zu(xS),
[xN,
MS]=SS(xS),
wS="PopperAnchor",
TS=I.forwardRef((t,
e)=>{
const{
__scopePopper:n,
virtualRef:i,
...r
}
=t,
s=MS(wS,
n),
o=I.useRef(null),
a=di(e,
o);
return I.useEffect(()=>{
s.onAnchorChange((i==null?void 0:i.current)||o.current)
}
),
i?null:q.jsx(Sn.div,
{
...r,
ref:a
}
)
}
);
TS.displayName=wS;
var ym="PopperContent",
[Ub,
Ob]=SS(ym),
AS=I.forwardRef((t,
e)=>{
var oe,
Pe,
De,
Oe,
vt,
$e;
const{
__scopePopper:n,
side:i="bottom",
sideOffset:r=0,
align:s="center",
alignOffset:o=0,
arrowPadding:a=0,
avoidCollisions:l=!0,
collisionBoundary:c=[],
collisionPadding:d=0,
sticky:f="partial",
hideWhenDetached:h=!1,
updatePositionStrategy:m="optimized",
onPlaced:_,
...g
}
=t,
p=MS(ym,
n),
[u,
y]=I.useState(null),
v=di(e,
L=>y(L)),
[x,
E]=I.useState(null),
A=Nb(x),
T=(A==null?void 0:A.width)??0,
C=(A==null?void 0:A.height)??0,
w=i+(s!=="center"?"-"+s:""),
S=typeof d=="number"?d:{
top:0,
right:0,
bottom:0,
left:0,
...d
}
,
R=Array.isArray(c)?c:[c],
N=R.length>0,
k={
padding:S,
boundary:R.filter(kb),
altBoundary:N
}
,
{
refs:U,
floatingStyles:W,
placement:H,
isPositioned:Y,
middlewareData:D
}
=Mb({
strategy:"fixed",
placement:w,
whileElementsMounted:(...L)=>mb(...L,
{
animationFrame:m==="always"
}
),
elements:{
reference:p.anchor
}
,
middleware:[Tb({
mainAxis:r+C,
alignmentAxis:o
}
),
l&&Ab({
mainAxis:!0,
crossAxis:!1,
limiter:f==="partial"?bb():void 0,
...k
}
),
l&&Cb({
...k
}
),
Rb({
...k,
apply:({
elements:L,
rects:rt,
availableWidth:Ce,
availableHeight:Ze
}
)=>{
const{
width:Ae,
height:ut
}
=rt.reference,
ve=L.floating.style;
ve.setProperty("--radix-popper-available-width",
`${
Ce
}
px`),
ve.setProperty("--radix-popper-available-height",
`${
Ze
}
px`),
ve.setProperty("--radix-popper-anchor-width",
`${
Ae
}
px`),
ve.setProperty("--radix-popper-anchor-height",
`${
ut
}
px`)
}

}
),
x&&Db({
element:x,
padding:a
}
),
Bb({
arrowWidth:T,
arrowHeight:C
}
),
h&&Pb({
strategy:"referenceHidden",
...k
}
)]
}
),
[G,
$]=RS(H),
te=bi(_);
Ms(()=>{
Y&&(te==null||te())
}
,
[Y,
te]);
const ge=(oe=D.arrow)==null?void 0:oe.x,
Xe=(Pe=D.arrow)==null?void 0:Pe.y,
ke=((De=D.arrow)==null?void 0:De.centerOffset)!==0,
[K,
ce]=I.useState();
return Ms(()=>{
u&&ce(window.getComputedStyle(u).zIndex)
}
,
[u]),
q.jsx("div",
{
ref:U.setFloating,
"data-radix-popper-content-wrapper":"",
style:{
...W,
transform:Y?W.transform:"translate(0,
 -200%)",
minWidth:"max-content",
zIndex:K,
"--radix-popper-transform-origin":[(Oe=D.transformOrigin)==null?void 0:Oe.x,
(vt=D.transformOrigin)==null?void 0:vt.y].join(" "),
...(($e=D.hide)==null?void 0:$e.referenceHidden)&&{
visibility:"hidden",
pointerEvents:"none"
}

}
,
dir:t.dir,
children:q.jsx(Ub,
{
scope:n,
placedSide:G,
onArrowChange:E,
arrowX:ge,
arrowY:Xe,
shouldHideArrow:ke,
children:q.jsx(Sn.div,
{
"data-side":G,
"data-align":$,
...g,
ref:v,
style:{
...g.style,
animation:Y?void 0:"none"
}

}
)
}
)
}
)
}
);
AS.displayName=ym;
var bS="PopperArrow",
Fb={
top:"bottom",
right:"left",
bottom:"top",
left:"right"
}
,
CS=I.forwardRef(function(e,
n){
const{
__scopePopper:i,
...r
}
=e,
s=Ob(bS,
i),
o=Fb[s.placedSide];
return q.jsx("span",
{
ref:s.onArrowChange,
style:{
position:"absolute",
left:s.arrowX,
top:s.arrowY,
[o]:0,
transformOrigin:{
top:"",
right:"0 0",
bottom:"center 0",
left:"100% 0"
}
[s.placedSide],
transform:{
top:"translateY(100%)",
right:"translateY(50%) rotate(90deg) translateX(-50%)",
bottom:"rotate(180deg)",
left:"translateY(50%) rotate(-90deg) translateX(50%)"
}
[s.placedSide],
visibility:s.shouldHideArrow?"hidden":void 0
}
,
children:q.jsx(Ib,
{
...r,
ref:n,
style:{
...r.style,
display:"block"
}

}
)
}
)
}
);
CS.displayName=bS;
function kb(t){
return t!==null
}
var Bb=t=>({
name:"transformOrigin",
options:t,
fn(e){
var p,
u,
y;
const{
placement:n,
rects:i,
middlewareData:r
}
=e,
o=((p=r.arrow)==null?void 0:p.centerOffset)!==0,
a=o?0:t.arrowWidth,
l=o?0:t.arrowHeight,
[c,
d]=RS(n),
f={
start:"0%",
center:"50%",
end:"100%"
}
[d],
h=(((u=r.arrow)==null?void 0:u.x)??0)+a/2,
m=(((y=r.arrow)==null?void 0:y.y)??0)+l/2;
let _="",
g="";
return c==="bottom"?(_=o?f:`${
h
}
px`,
g=`${
-l
}
px`):c==="top"?(_=o?f:`${
h
}
px`,
g=`${
i.floating.height+l
}
px`):c==="right"?(_=`${
-l
}
px`,
g=o?f:`${
m
}
px`):c==="left"&&(_=`${
i.floating.width+l
}
px`,
g=o?f:`${
m
}
px`),
{
data:{
x:_,
y:g
}

}

}

}
);
function RS(t){
const[e,
n="center"]=t.split("-");
return[e,
n]
}
var zb=TS,
Hb=AS,
Vb=CS,
[Yu,
SN]=zu("Tooltip",
[ES]),
xm=ES(),
PS="TooltipProvider",
Gb=700,
Tv="tooltip.open",
[Wb,
DS]=Yu(PS),
LS=t=>{
const{
__scopeTooltip:e,
delayDuration:n=Gb,
skipDelayDuration:i=300,
disableHoverableContent:r=!1,
children:s
}
=t,
o=I.useRef(!0),
a=I.useRef(!1),
l=I.useRef(0);
return I.useEffect(()=>{
const c=l.current;
return()=>window.clearTimeout(c)
}
,
[]),
q.jsx(Wb,
{
scope:e,
isOpenDelayedRef:o,
delayDuration:n,
onOpen:I.useCallback(()=>{
window.clearTimeout(l.current),
o.current=!1
}
,
[]),
onClose:I.useCallback(()=>{
window.clearTimeout(l.current),
l.current=window.setTimeout(()=>o.current=!0,
i)
}
,
[i]),
isPointerInTransitRef:a,
onPointerInTransitChange:I.useCallback(c=>{
a.current=c
}
,
[]),
disableHoverableContent:r,
children:s
}
)
}
;
LS.displayName=PS;
var IS="Tooltip",
[EN,
qu]=Yu(IS),
mh="TooltipTrigger",
Xb=I.forwardRef((t,
e)=>{
const{
__scopeTooltip:n,
...i
}
=t,
r=qu(mh,
n),
s=DS(mh,
n),
o=xm(n),
a=I.useRef(null),
l=di(e,
a,
r.onTriggerChange),
c=I.useRef(!1),
d=I.useRef(!1),
f=I.useCallback(()=>c.current=!1,
[]);
return I.useEffect(()=>()=>document.removeEventListener("pointerup",
f),
[f]),
q.jsx(zb,
{
asChild:!0,
...o,
children:q.jsx(Sn.button,
{
"aria-describedby":r.open?r.contentId:void 0,
"data-state":r.stateAttribute,
...i,
ref:l,
onPointerMove:Ut(t.onPointerMove,
h=>{
h.pointerType!=="touch"&&!d.current&&!s.isPointerInTransitRef.current&&(r.onTriggerEnter(),
d.current=!0)
}
),
onPointerLeave:Ut(t.onPointerLeave,
()=>{
r.onTriggerLeave(),
d.current=!1
}
),
onPointerDown:Ut(t.onPointerDown,
()=>{
r.open&&r.onClose(),
c.current=!0,
document.addEventListener("pointerup",
f,
{
once:!0
}
)
}
),
onFocus:Ut(t.onFocus,
()=>{
c.current||r.onOpen()
}
),
onBlur:Ut(t.onBlur,
r.onClose),
onClick:Ut(t.onClick,
r.onClose)
}
)
}
)
}
);
Xb.displayName=mh;
var jb="TooltipPortal",
[MN,
Yb]=Yu(jb,
{
forceMount:void 0
}
),
Go="TooltipContent",
NS=I.forwardRef((t,
e)=>{
const n=Yb(Go,
t.__scopeTooltip),
{
forceMount:i=n.forceMount,
side:r="top",
...s
}
=t,
o=qu(Go,
t.__scopeTooltip);
return q.jsx(am,
{
present:i||o.open,
children:o.disableHoverableContent?q.jsx(US,
{
side:r,
...s,
ref:e
}
):q.jsx(qb,
{
side:r,
...s,
ref:e
}
)
}
)
}
),
qb=I.forwardRef((t,
e)=>{
const n=qu(Go,
t.__scopeTooltip),
i=DS(Go,
t.__scopeTooltip),
r=I.useRef(null),
s=di(e,
r),
[o,
a]=I.useState(null),
{
trigger:l,
onClose:c
}
=n,
d=r.current,
{
onPointerInTransitChange:f
}
=i,
h=I.useCallback(()=>{
a(null),
f(!1)
}
,
[f]),
m=I.useCallback((_,
g)=>{
const p=_.currentTarget,
u={
x:_.clientX,
y:_.clientY
}
,
y=Jb(u,
p.getBoundingClientRect()),
v=eC(u,
y),
x=tC(g.getBoundingClientRect()),
E=iC([...v,
...x]);
a(E),
f(!0)
}
,
[f]);
return I.useEffect(()=>()=>h(),
[h]),
I.useEffect(()=>{
if(l&&d){
const _=p=>m(p,
d),
g=p=>m(p,
l);
return l.addEventListener("pointerleave",
_),
d.addEventListener("pointerleave",
g),
()=>{
l.removeEventListener("pointerleave",
_),
d.removeEventListener("pointerleave",
g)
}

}

}
,
[l,
d,
m,
h]),
I.useEffect(()=>{
if(o){
const _=g=>{
const p=g.target,
u={
x:g.clientX,
y:g.clientY
}
,
y=(l==null?void 0:l.contains(p))||(d==null?void 0:d.contains(p)),
v=!nC(u,
o);
y?h():v&&(h(),
c())
}
;
return document.addEventListener("pointermove",
_),
()=>document.removeEventListener("pointermove",
_)
}

}
,
[l,
d,
o,
c,
h]),
q.jsx(US,
{
...t,
ref:s
}
)
}
),
[$b,
Kb]=Yu(IS,
{
isInside:!1
}
),
Zb=oA("TooltipContent"),
US=I.forwardRef((t,
e)=>{
const{
__scopeTooltip:n,
children:i,
"aria-label":r,
onEscapeKeyDown:s,
onPointerDownOutside:o,
...a
}
=t,
l=qu(Go,
n),
c=xm(n),
{
onClose:d
}
=l;
return I.useEffect(()=>(document.addEventListener(Tv,
d),
()=>document.removeEventListener(Tv,
d)),
[d]),
I.useEffect(()=>{
if(l.trigger){
const f=h=>{
const m=h.target;
m!=null&&m.contains(l.trigger)&&d()
}
;
return window.addEventListener("scroll",
f,
{
capture:!0
}
),
()=>window.removeEventListener("scroll",
f,
{
capture:!0
}
)
}

}
,
[l.trigger,
d]),
q.jsx(om,
{
asChild:!0,
disableOutsidePointerEvents:!1,
onEscapeKeyDown:s,
onPointerDownOutside:o,
onFocusOutside:f=>f.preventDefault(),
onDismiss:d,
children:q.jsxs(Hb,
{
"data-state":l.stateAttribute,
...c,
...a,
ref:e,
style:{
...a.style,
"--radix-tooltip-content-transform-origin":"var(--radix-popper-transform-origin)",
"--radix-tooltip-content-available-width":"var(--radix-popper-available-width)",
"--radix-tooltip-content-available-height":"var(--radix-popper-available-height)",
"--radix-tooltip-trigger-width":"var(--radix-popper-anchor-width)",
"--radix-tooltip-trigger-height":"var(--radix-popper-anchor-height)"
}
,
children:[q.jsx(Zb,
{
children:i
}
),
q.jsx($b,
{
scope:n,
isInside:!0,
children:q.jsx(CA,
{
id:l.contentId,
role:"tooltip",
children:r||i
}
)
}
)]
}
)
}
)
}
);
NS.displayName=Go;
var OS="TooltipArrow",
Qb=I.forwardRef((t,
e)=>{
const{
__scopeTooltip:n,
...i
}
=t,
r=xm(n);
return Kb(OS,
n).isInside?null:q.jsx(Vb,
{
...r,
...i,
ref:e
}
)
}
);
Qb.displayName=OS;
function Jb(t,
e){
const n=Math.abs(e.top-t.y),
i=Math.abs(e.bottom-t.y),
r=Math.abs(e.right-t.x),
s=Math.abs(e.left-t.x);
switch(Math.min(n,
i,
r,
s)){
case s:return"left";
case r:return"right";
case n:return"top";
case i:return"bottom";
default:throw new Error("unreachable")
}

}
function eC(t,
e,
n=5){
const i=[];
switch(e){
case"top":i.push({
x:t.x-n,
y:t.y+n
}
,
{
x:t.x+n,
y:t.y+n
}
);
break;
case"bottom":i.push({
x:t.x-n,
y:t.y-n
}
,
{
x:t.x+n,
y:t.y-n
}
);
break;
case"left":i.push({
x:t.x+n,
y:t.y-n
}
,
{
x:t.x+n,
y:t.y+n
}
);
break;
case"right":i.push({
x:t.x-n,
y:t.y-n
}
,
{
x:t.x-n,
y:t.y+n
}
);
break
}
return i
}
function tC(t){
const{
top:e,
right:n,
bottom:i,
left:r
}
=t;
return[{
x:r,
y:e
}
,
{
x:n,
y:e
}
,
{
x:n,
y:i
}
,
{
x:r,
y:i
}
]
}
function nC(t,
e){
const{
x:n,
y:i
}
=t;
let r=!1;
for(let s=0,
o=e.length-1;
s<e.length;
o=s++){
const a=e[s].x,
l=e[s].y,
c=e[o].x,
d=e[o].y;
l>i!=d>i&&n<(c-a)*(i-l)/(d-l)+a&&(r=!r)
}
return r
}
function iC(t){
const e=t.slice();
return e.sort((n,
i)=>n.x<i.x?-1:n.x>i.x?1:n.y<i.y?-1:n.y>i.y?1:0),
rC(e)
}
function rC(t){
if(t.length<=1)return t.slice();
const e=[];
for(let i=0;
i<t.length;
i++){
const r=t[i];
for(;
e.length>=2;
){
const s=e[e.length-1],
o=e[e.length-2];
if((s.x-o.x)*(r.y-o.y)>=(s.y-o.y)*(r.x-o.x))e.pop();
else break
}
e.push(r)
}
e.pop();
const n=[];
for(let i=t.length-1;
i>=0;
i--){
const r=t[i];
for(;
n.length>=2;
){
const s=n[n.length-1],
o=n[n.length-2];
if((s.x-o.x)*(r.y-o.y)>=(s.y-o.y)*(r.x-o.x))n.pop();
else break
}
n.push(r)
}
return n.pop(),
e.length===1&&n.length===1&&e[0].x===n[0].x&&e[0].y===n[0].y?e:e.concat(n)
}
var sC=LS,
FS=NS;
const oC=sC,
aC=I.forwardRef(({
className:t,
sideOffset:e=4,
...n
}
,
i)=>q.jsx(FS,
{
ref:i,
sideOffset:e,
className:Ps("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-tooltip-content-transform-origin]",
t),
...n
}
));
aC.displayName=FS.displayName;
function lC({
isVisible:t,
progress:e,
text:n
}
){
const[i,
r]=I.useState(t);
return I.useEffect(()=>{
if(t)r(!0);
else{
const s=setTimeout(()=>r(!1),
800);
return()=>clearTimeout(s)
}

}
,
[t]),
i?q.jsxs("div",
{
className:`loading-screen ${
t?"":"hidden"
}
`,
children:[q.jsx("div",
{
className:"loading-spinner"
}
),
q.jsx("div",
{
className:"loading-text",
children:n
}
),
q.jsx("div",
{
className:"loading-progress",
children:q.jsx("div",
{
className:"loading-progress-bar",
style:{
width:`${
e
}
%`
}

}
)
}
)]
}
):null
}
const cC="/assets/Cursor-CeaD8idc.png",
uC="/assets/Roo%20Code-m1MYf_pa.png",
dC="/assets/Wispr%20flow-CmQksBA3.png",
fC="/assets/bolt-DLvNoemM.png",
hC="data:image/png;
base64,
iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAABDlJREFUWEftVltoXFUUXetMUlOS+EYr+EBsP4w0lUrFD2uKWKnt3PHRJuCDUmqNzdzUPkArKfRDqMWItNbcSQ1G0GLBpCR4bwJVUahakCBWpbXFFC0WraZofSGlYc6Sm8kkM5OZTCYW+tPzNefstddes/e5+2ziAi9e4Pi4KGDaGYjFtQTAbSLKAo8vZZYy6mo+oa2BZx4qVuKCAqLP6EZYLDWwswQzLOBnY3HKGruM4koAl4bklHb7iUhTZqCYm2wV+KzEhX0JfjaZiAkCoq42EQoDzCumPrQHnpnIEbddJOpH/fdbS7e/nd9niWxWvaQXspydeHIPyCemEjiNIfSy70Wey/Rx3ORugE9nnH2BYdah3G6GuADAbBBzIAyOCXDc5DsAHysl+DhWewMv8nh678T1KKi9OVzfAKjNOpM6RwQ4zXoS0hvTCz7mddBaOv3tPBOexFx7UsD1k3HaJOdy0SpVVFfqBwCz/qeA0P3LCrGuO8F/Yq4WC+oFUJmPl2SD38ZuRuNaSeqt8xA8RUF8XnGOS7o7+Gd0nebR6qsc7mOwXBu088AIPObaHgEPE9gH6sgIWKwVsAjAFdMU9jXITbKoJOWPchwLPHNrLh8d1/4I4AaKc/wEj2cCHlyn+6y1TwFsKCiEOCxxg5FdIXJtDu6vdL+AcChImPn5BCiVOdb5Hj/JF2i0s7UDuDOP/ReSO/w2tjquGgC9m1+s9gReJOwvWSvMQEoAucFv46uF/ml4WauqtI/CshzMkKA+wviBx/ec5uR2iM/n8ghc3+dxVz4BJwDcBKAv8IxTrOZO3PaCmNjjyTVBGztDf8e1vwK4JpPLijX9CR7NJ+ADAItDg7W8Mv0dFxJSv1Ezzw7rYwh35WBOg2yihUR1ALgqw3408ExNPk46rloAbUsZuSXw+GKxLDzSqOuGy/UtgMuLYVO049mZkIGlcd0eoQ6NGv4oH2ZNTwdPFSOOpR6TrmI4ACcCz9xcCJdqxa79CMC9o6APA8/cPwViOG7ydYCNk2EpPuAnuH9SAdG47ib16ThIOwMvsjHTyXGTb0qsQhm39O3iYGgb+TIqNUBgbt76gi2+x+2TCkwbHTe5DWDLGFjqDBKRNel9rFnrJe0M95Ja+xKRzeHvcHBhUgMArs0MFHZW3zPpmaCghqx5IObabgErMtADAFcHHo/Ux1V1lvp7zEYcKBOX93r8LdakWhkdBFCV4XtSUJex5m2/neFTnHdNmGZibrJNoJuDHgIQttXZOec/EdyaNBgsAy6xVj0AqnMjWcN7+l9jRonHEXlnQqdZy5UaFi6bymUcxZwWuMoCx42wgMQtpDWyZihIMDHlDIzdiUZdjRm2BWLWZcxDdAZQ+7kZ5pX3d/D3EgSPQIuO5bHVqrYzsdAId8DYSCqA+dcKh43wXe4Let4FlEpYKr5oBkolLBV/UcB/drqlengrk0AAAAAASUVORK5CYII=",
pC="data:image/png;
base64,
iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAABPhJREFUWEfFlm1sU1Ucxp/Te28L7V1pt7bb6MbqeBEmTAORxASI8AmIQMBAlICIyCBDUYNRED4sQTMMKG8C25ApBoSIGYiJfMAPKIoIMVtUXgQJ6za29e6Fbn3ZfentNeeWbjBZ15Y4b9Lc5N57zvP7/5/nnFOC//kij6J/4qWPKjSC6JLDG0rTnSdtgD2vH7Euv3ncHzGwWk3enIw1VWvC6UCkDfD1ih0H5jWfWUtFa0Yu2PPi4fVvDCnAnwtLujwhrzXA8biWMU6Ydbw8e8gAql+tWLDgznengiwP+guwFpxzTp++cf+in1KFSMuCC4vfbnfI7Vm6OGNBkOPRaM67vvbgygn/OcCXK3YfmxS49gKtOshaEGB4hLhYJxrMeeXbds16LxWIlDqw/7Wq+VNar5wKs2aiV04t4KgFPIKMBQEuQ2nnHFM/3z6xLlmIpAH2le7jJygNzXJ4eAYV6/Vfrz7WCfqsi+VvhANq8Zm9Y6VkIJICKCkp4ebwOZctYeXJNikbQdYa8/5eAGkXghSAdoMx0+fVlyLcapSR6GAQgwJ8Vl7ucfd4f2Ulk6tDzEWrlItuxoYQa0E3zcG9DOg2sBaEmOFxze8lGQuvlpFgIoiEABU7Ni2aGL1yTI3wxs6eXLSJHjTL+egyZOpisQ70LcUoYfprXdcI5tRtIvUDQTwU4IOdb05+ynT7pMck5HeLVtIpudAmuiFIo9EijkMnyer1nG5EosGUqMgQAXZHZWyvKyP+/h8+ALDzk1WvFFv+3vbECK9TVIzwS1Z0SlkQZBd8Uh5a5DFo7BkPv1YYSz3LQyODuqhrEiCgadjFajh4eQtpjIPoo08fnHttRnbdeLNZhKYRBKRh8MsWdEhWtCmZ8Ck5euvvRArRKE+AEBmPiGofLF+J3tdDw9bazaRaB6g5NPfKbPelIpaNhdYvDUOHMhxtkRFoUWxoVnPQpOTBq46GVy5CSHwMrGIHo5rThQhBw/peADrL+0c3FLiiTftzTL6nJ/O3nP4oi1bNijsROxrVbDRo+WiWCiCIhfBTANkGo2IHUYclD6HhR42gmpFx4rcyoh/fDzXw3cPrp3n4WydHmesdDVEbGqJOtKq5EMR8+HoKcFcq1AHYiF2/G6IJQwiNYCdRsbt2C/EmDGH/ly8f31w6znpxb4hwhhbFBUFxwyfm611glUywsh2cYgOn2IHov5YgoKFdA5bWbSZnU1qG93+8uHpHkd1Re1FhxAxBoRuRG0KPB4ZIli7MyDZwsl3PBIGhbyjBBZbB85ffIa1pb0TxgVMqK7l85/WbsulugU8eCUEsQFSOAVAL4ncKQS9NQ9XYsSg9sYSogwUkuUUMYF5lpVnM/V3ogGYRpFFQZCc43Ya+LNBQMor1bK2M2cmcAwOGcCDqqV9VPKNaas/7IlmMKDl7Q0iFaR5YOdMLo3Hi1XWuhPv//fMn3YH4oElHDmxst/9RHpZdfRboGbCBi2RPv7Hu8ZT+lqUMQEE8NVub2o2d7nj4aAaMPe4f6lfPfHYwz1NahgNNNubop281Zf3ycW/45MwoHy4uur1q2l9DAkBFrKc3ioqp00RDyHcVn2tZtmxmquIph/B+AdfRQ190O35eTlQWDt/8GY0rnzs/pAAjK791dI06IzBKhtw9/8MUDoQHMdMKYXyK7GNV32gaUYWlqxelU/0jWZCuYP9x/wDxbQk/JxIyzwAAAABJRU5ErkJggg==",
mC="/assets/lovable-B3sEb3uK.ico",
gC="/assets/n8n-CViEi-uo.ico",
vC="data:image/webp;
base64,
UklGRqoDAABXRUJQVlA4TJ4DAAAvv8AvEF/kKpIkWcme9x4oQAV+8P+PgZvmEgE5kmRXUfZDXLEO9zEAblrtTjNs2zYSnfb2X/c/u5EkyVF6Zk5rZR82rvoJH+HVxHlovdMJUYAUnlCYq2q/lU6osEH9e6fCVryOtuM3OYaBQQe+tLERihRvJCtgBpGy8AQ0ExaN/Ce0uVvp4lurrGqMiXgwbQGlqBCOGIJCsKW4IagERqfAIBYUwlUEISkUAkUGE8SfxLSHwRTAP3wKUUKHICAiCwIEkkCAIisQEEiAIgkCAgIC4syueF97b/LU1XbyeW3m9WJJEy4NMxMcwPtqVuGo6r/xzc2IXxtc+i9Z/yr2EXPLiwskORu87M/D/eR0PvPDBY9HAoe0bdvWpuGFt4x56dyHznF310hbXCusMjKYD3dtc//yvMn9CYnovxu2jRxJ+vx1fkPf4xp9hS0d1RZssC0Bh82zBBUsAAX+wIpj+nduAMgSwYc7G2WNba0tjtnWWVX2BpA0OMN23XgqEXPSaCI98v4xbBr3vhpKzIWCpqMGQ3q69yk4IPGoPzplaI6rh6O9Pzg8X2d8e5FJTYlm7ERyOH8+tqAIzZzfYsAyvkR0TZkfGFyXoithqGOQwQs+1rpjk+owBQP+H6pEo8Baj0r0a/+5GMb6EXt+dccN5ggL7V+pg2V8jujUyaIkPD/JHCFzqyOGQlj8bh6fniQOLLzYT4yGgqYCR6bPM1KBtnDhYbV+Np2MqTCq6qFyZrtvt/OnqLyiuaPFcVubAv4Vxw0U5rtxs5QFkF8YWHHcB4GmFuftaK4oL7oLn+te/s8E1BiNqTCZnq1fheXG3aACM+fTI6YCg6HRxP5LWBxGP7qmxsnp+MB3SOJomhGpyZWCOZPz4bfIMkfTI5+wTB1j6RiWoE68+zZs5kzGjm6xp+fmtf9c+OPwlD3d97ljJLpypOD+u9VH7r9bTS6O7UJSJ1LrywjeGFPR/ieQxHcLc8mhYlhu6w55aTeSSI3XbePMjd0hj+x2WtoayzZ+w+fO7pBHdlP+AgCWK7tDXtqtWbYbu0Pe2g26szukbDdLpDukDBbdIZWw7w7pgn13SBfsu0M6/e6Qfu1/d+jid3dIo98dMul3h/pAvjs08w7cu0Omtgnq3aHpWMNfEO8O6aHowU+Ad3doWEv2PgNUHRh0h5a+TVQ+RB7U6fXuUFNHdenrf8hApR7vDvkD9wCcK/7fOs93h6Rlc//fwIwAfa/JBg==",
_C="/assets/%E5%8D%B3%E6%A2%A6-Beiyf28S.png",
Av="/assets/claude-Be6NtRE2.ico",
yC="/assets/v0-vakfxq0Y.png",
xC="/assets/%E8%B1%86%E5%8C%85-BqKcisU_.png",
SC="/assets/Gamma-App-Logo-B0aQem35.webp",
EC="/assets/notebooklm-BSrM4usT.png",
MC="/assets/perplexity-evV_2l_c.png",
gh={
cursor:cC,
bolt:fC,
"deepseek-api":hC,
gemini:pC,
"wispr-flow":dC,
n8n:gC,
replit:vC,
jimeng:_C,
lovable:mC,
"roo-code":uC,
"claude-code":Av,
"claude-web":Av,
v0:yC,
doubao:xC,
gamma:SC,
notebookllm:EC,
perplexity:MC
}
,
vh={
"claude-code":"🤖",
"claude-web":"💬",
cursor:"⌨️",
bolt:"⚡",
"deepseek-api":"🔌",
gemini:"💎",
gamma:"📊",
"wispr-flow":"🎙️",
n8n:"🔄",
notebookllm:"📚",
v0:"🎨",
replit:"🚀",
jimeng:"🎬",
doubao:"🌱",
perplexity:"🔍",
lovable:"💝",
"roo-code":"🦘"
}
;
function wC(t){
return t>=90?"专家级 - 深度集成工作流 | Expert Level":t>=80?"熟练级 - 经常使用 | Proficient":t>=70?"中级 - 定期使用 | Intermediate":"初级 - 偶尔使用 | Beginner"
}
function TC({
tool:t,
isVisible:e,
onClose:n
}
){
const i=I.useRef(null);
return I.useEffect(()=>{
var s;
const r=o=>{
o.key==="Escape"&&e&&n()
}
;
return e&&(document.addEventListener("keydown",
r),
(s=i.current)==null||s.focus()),
()=>{
document.removeEventListener("keydown",
r)
}

}
,
[e,
n]),
t?q.jsxs("div",
{
ref:i,
className:`tool-detail-panel ${
e?"visible":""
}
`,
role:"dialog",
"aria-modal":"true",
"aria-labelledby":"tool-title",
tabIndex:-1,
children:[q.jsx("button",
{
className:"close-panel-btn",
onClick:n,
"aria-label":"Close panel",
children:"×"
}
),
q.jsxs("div",
{
className:"detail-header",
children:[q.jsx("div",
{
className:"detail-icon",
children:gh[t.id]?q.jsxs(q.Fragment,
{
children:[q.jsx("img",
{
src:gh[t.id],
alt:t.name,
style:{
width:"32px",
height:"32px",
filter:"brightness(0) invert(1)"
}
,
onError:r=>{
var a;
const s=r.target;
s.style.display="none";
const o=(a=s.parentElement)==null?void 0:a.querySelector(".emoji-fallback");
o&&(o.style.display="inline")
}

}
),
q.jsx("span",
{
className:"emoji-fallback",
style:{
display:"none",
fontSize:"24px"
}
,
children:vh[t.id]||t.icon
}
)]
}
):q.jsx("span",
{
style:{
fontSize:"24px"
}
,
children:vh[t.id]||t.icon
}
)
}
),
q.jsxs("div",
{
className:"detail-info",
children:[q.jsx("h3",
{
id:"tool-title",
children:t.name
}
),
q.jsxs("div",
{
style:{
display:"flex",
alignItems:"center",
gap:"8px"
}
,
children:[q.jsx("span",
{
className:"detail-category",
children:t.category
}
),
q.jsx("a",
{
href:t.website,
target:"_blank",
rel:"noopener noreferrer",
style:{
backgroundColor:"rgba(255,
 255,
 255,
 0.1)",
color:"#ffffff",
padding:"4px 8px",
borderRadius:"4px",
textDecoration:"none",
fontSize:"12px",
border:"1px solid rgba(255,
 255,
 255,
 0.2)",
transition:"all 0.2s ease"
}
,
onMouseEnter:r=>{
r.currentTarget.style.backgroundColor="rgba(255,
 255,
 255,
 0.2)"
}
,
onMouseLeave:r=>{
r.currentTarget.style.backgroundColor="rgba(255,
 255,
 255,
 0.1)"
}
,
children:"官网链接"
}
)]
}
)]
}
)]
}
),
q.jsx("p",
{
className:"detail-description",
children:t.description
}
),
q.jsxs("div",
{
className:"detail-stats",
children:[q.jsx("div",
{
className:"proficiency-ring",
children:q.jsxs("span",
{
children:[t.proficiency,
"%"]
}
)
}
),
q.jsxs("div",
{
className:"proficiency-info",
children:[q.jsx("div",
{
className:"proficiency-label",
children:"熟练度 | Proficiency"
}
),
q.jsx("div",
{
className:"proficiency-description",
children:wC(t.proficiency)
}
)]
}
)]
}
),
q.jsxs("div",
{
className:"detail-section",
children:[q.jsx("h4",
{
style:{
marginBottom:"0.5rem",
color:"#ffffff"
}
,
children:"使用场景 | Use Cases"
}
),
q.jsx("p",
{
style:{
color:"#d1d5db",
fontSize:"0.9rem"
}
,
children:t.usage
}
)]
}
),
q.jsx("div",
{
className:"detail-features",
children:t.features.map((r,
s)=>q.jsx("span",
{
className:"feature-tag",
children:r
}
,
s))
}
)]
}
):null
}
const bv=[{
id:"claude-code",
name:"Claude Code",
category:"开发AI工具",
description:"主力AI工具，终端命令行AI助手，深度集成开发工作流程。提供实时代码建议、系统诊断和工作流优化。",
usage:"日常编程、系统管理、问题解决",
proficiency:95,
icon:"🤖",
features:["命令行集成",
"代码生成",
"系统诊断",
"工作流优化",
"实时建议"],
website:"https://claude.ai/"
}
,
{
id:"claude-web",
name:"Claude",
category:"内容创作",
description:"最早接触的AI工具，用于学习、研究和内容创作。强大的自然语言处理能力，支持复杂任务推理。",
usage:"研究分析、写作辅助、学习讨论",
proficiency:90,
icon:"💬",
features:["自然对话",
"研究分析",
"创作辅助",
"多语言支持",
"推理能力"],
website:"https://claude.ai/"
}
,
{
id:"cursor",
name:"Cursor",
category:"开发AI工具",
description:"革命性的AI编程编辑器，将AI深度集成到开发环境中，提供智能代码补全和重构建议。",
usage:"代码编写、重构、调试",
proficiency:88,
icon:"⌨️",
features:["智能补全",
"AI重构",
"代码解释",
"快速修复",
"上下文感知"],
website:"https://cursor.com/"
}
,
{
id:"bolt",
name:"Bolt",
category:"开发AI工具",
description:"快速原型和全栈开发AI助手，能够从想法快速生成可运行的应用程序。",
usage:"快速原型、全栈开发、想法验证",
proficiency:75,
icon:"⚡",
features:["快速原型",
"全栈生成",
"即时预览",
"部署集成",
"模板库"],
website:"https://bolt.new/"
}
,
{
id:"deepseek-api",
name:"DeepSeek",
category:"开发AI工具",
description:"高性能的AI API服务，提供强大的推理能力和代码生成功能，成本效益极高。",
usage:"API集成、自动化任务、批量处理",
proficiency:82,
icon:"🔌",
features:["高性能API",
"代码生成",
"批量处理",
"成本效益",
"易集成"],
website:"https://www.deepseek.com/"
}
,
{
id:"v0",
name:"v0 by Vercel",
category:"开发AI工具",
description:"AI驱动的UI生成器，将自然语言描述转换为React组件，支持Tailwind CSS和shadcn/ui。",
usage:"UI组件生成、快速原型、前端开发",
proficiency:80,
icon:"🎨",
features:["文本到UI",
"React组件",
"Tailwind CSS",
"即时预览",
"多模态输入"],
website:"https://v0.dev/"
}
,
{
id:"replit",
name:"Replit Agent",
category:"开发AI工具",
description:"云端AI开发平台，将自然语言转换为完整应用，包含前后端、数据库和部署。",
usage:"全栈开发、快速原型、协作编程",
proficiency:85,
icon:"🚀",
features:["AI Agent",
"云端IDE",
"一键部署",
"实时协作",
"多语言支持"],
website:"https://replit.com/ai"
}
,
{
id:"lovable",
name:"Lovable",
category:"开发AI工具",
description:"AI全栈应用构建器，通过自然语言生成完整Web应用，提供代码所有权。",
usage:"MVP开发、应用原型、无代码开发",
proficiency:75,
icon:"💝",
features:["自然语言编程",
"全栈生成",
"GitHub集成",
"实时预览",
"代码导出"],
website:"https://lovable.dev/"
}
,
{
id:"roo-code",
name:"Roo Code",
category:"开发AI工具",
description:"VS Code中的AI开发团队，提供多种专门模式的自主编程助手。",
usage:"VS Code开发、代码审查、架构设计",
proficiency:78,
icon:"🦘",
features:["多模式AI",
"自主开发",
"MCP集成",
"浏览器自动化",
"成本优化"],
website:"https://roocode.com/"
}
,
{
id:"gemini",
name:"Gemini",
category:"内容创作",
description:"Google的多模态AI模型，在图像理解、视频分析和复杂推理方面表现卓越。",
usage:"多模态分析、图像处理、视频理解",
proficiency:78,
icon:"💎",
features:["多模态处理",
"图像分析",
"视频理解",
"复杂推理",
"大上下文"],
website:"https://gemini.google.com/"
}
,
{
id:"gamma",
name:"Gamma",
category:"内容创作",
description:"AI驱动的演示文稿和文档创建工具，能够快速生成专业级的视觉内容。",
usage:"演示文稿、文档设计、视觉内容",
proficiency:70,
icon:"📊",
features:["自动设计",
"模板生成",
"内容优化",
"协作功能",
"导出选项"],
website:"https://gamma.app/"
}
,
{
id:"wispr-flow",
name:"Wispr Flow",
category:"内容创作",
description:"先进的语音转文字AI工具，支持实时转录和多语言识别，准确率极高。",
usage:"语音转录、会议记录、内容创作",
proficiency:85,
icon:"🎙️",
features:["实时转录",
"多语言支持",
"高准确率",
"标点智能",
"格式化输出"],
website:"https://wisprflow.ai/"
}
,
{
id:"jimeng",
name:"即梦 AI",
category:"内容创作",
description:"字节跳动的AI视频生成平台，支持文本和图像生成高质量短视频。",
usage:"视频创作、社交媒体、营销内容",
proficiency:72,
icon:"🎬",
features:["文本生成视频",
"图像生成视频",
"智能画布",
"故事创作",
"中文优化"],
website:"https://jimeng.jianying.com/"
}
,
{
id:"doubao",
name:"豆包 AI",
category:"内容创作",
description:"字节跳动的旗舰AI助手，中国最受欢迎的消费级AI应用，支持多模态功能。",
usage:"对话交互、图像生成、内容创作",
proficiency:76,
icon:"🌱",
features:["多模态AI",
"图像生成",
"视频生成",
"3D生成",
"极低价格"],
website:"https://www.doubao.com/"
}
,
{
id:"n8n",
name:"n8n",
category:"效率工具",
description:"开源的工作流自动化平台，可以连接各种服务和AI工具，创建复杂的自动化流程。",
usage:"工作流自动化、数据集成、任务编排",
proficiency:80,
icon:"🔄",
features:["可视化编排",
"丰富集成",
"自定义节点",
"开源免费",
"企业级"],
website:"https://n8n.io/"
}
,
{
id:"notebookllm",
name:"NotebookLM",
category:"效率工具",
description:"Google的AI研究助手，能够基于用户文档创建个性化的AI研究伙伴。",
usage:"文档分析、研究辅助、知识提取",
proficiency:72,
icon:"📚",
features:["文档理解",
"知识提取",
"个性化AI",
"研究助手",
"引用追踪"],
website:"https://notebooklm.google.com/"
}
,
{
id:"perplexity",
name:"Perplexity",
category:"效率工具",
description:"AI驱动的搜索引擎，提供实时准确的答案，带有引用来源。",
usage:"研究搜索、实时信息、知识获取",
proficiency:83,
icon:"🔍",
features:["实时搜索",
"引用来源",
"深度研究",
"API访问",
"多模态搜索"],
website:"https://www.perplexity.ai/"
}
],
Ta=[{
name:"开发星系",
nameEn:"Development",
color:3900150,
tools:["cursor",
"deepseek-api",
"v0",
"roo-code",
"claude-code",
"bolt",
"replit",
"lovable"],
description:"编程开发相关的AI工具集合"
}
,
{
name:"内容星系",
nameEn:"Content",
color:1096065,
tools:["gemini",
"jimeng",
"claude-web",
"gamma",
"wispr-flow",
"doubao"],
description:"内容创作和多媒体处理工具"
}
,
{
name:"效率星系",
nameEn:"Productivity",
color:16096779,
tools:["n8n",
"notebookllm",
"perplexity"],
description:"提升工作效率的自动化工具"
}
];
function AC(t){
return{
开发星系:"💻",
内容星系:"📝",
效率星系:"⚡"
}
[t]||"⭐"
}
function bC({
activeView:t,
onGlobalView:e,
onConstellationView:n
}
){
const[i,
r]=I.useState(!1),
s=()=>{
r(!i)
}
;
return q.jsx("nav",
{
className:"navigation-container",
role:"navigation",
"aria-label":"Constellation Navigation",
children:q.jsx("div",
{
className:"nav-buttons",
children:i?q.jsxs(q.Fragment,
{
children:[q.jsx("button",
{
className:`nav-button ${
t==="global"?"active":""
}
`,
onClick:e,
"aria-label":"View all constellations",
children:"🌌 全局视图 | Global"
}
),
Ta.map(o=>q.jsxs("button",
{
className:`nav-button ${
t===o.name?"active":""
}
`,
onClick:()=>n(o.name),
"aria-label":`Focus on ${
o.name
}
 galaxy`,
children:[AC(o.name),
" ",
o.name]
}
,
o.name)),
q.jsx("button",
{
className:"nav-button collapse-button",
onClick:s,
"aria-label":"收起视图选项",
children:"<<"
}
)]
}
):q.jsx("button",
{
className:"nav-button expand-button",
onClick:s,
"aria-label":"展开视图选项",
children:"📊 展开视图"
}
)
}
)
}
)
}
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sm="179",
So={
LEFT:0,
MIDDLE:1,
RIGHT:2,
ROTATE:0,
DOLLY:1,
PAN:2
}
,
lo={
ROTATE:0,
PAN:1,
DOLLY_PAN:2,
DOLLY_ROTATE:3
}
,
CC=0,
Cv=1,
RC=2,
kS=1,
PC=2,
ki=3,
Wr=0,
un=1,
Hi=2,
Fr=0,
Eo=1,
co=2,
Rv=3,
Pv=4,
DC=5,
ss=100,
LC=101,
IC=102,
NC=103,
UC=104,
OC=200,
FC=201,
kC=202,
BC=203,
_h=204,
yh=205,
zC=206,
HC=207,
VC=208,
GC=209,
WC=210,
XC=211,
jC=212,
YC=213,
qC=214,
xh=0,
Sh=1,
Eh=2,
Wo=3,
Mh=4,
wh=5,
Th=6,
Ah=7,
BS=0,
$C=1,
KC=2,
kr=0,
ZC=1,
QC=2,
JC=3,
zS=4,
eR=5,
tR=6,
nR=7,
HS=300,
Xo=301,
jo=302,
bh=303,
Ch=304,
$u=306,
Rh=1e3,
us=1001,
Ph=1002,
li=1003,
iR=1004,
ql=1005,
Ei=1006,
Ud=1007,
ds=1008,
Ji=1009,
VS=1010,
GS=1011,
ol=1012,
Em=1013,
Ts=1014,
Wi=1015,
xl=1016,
Mm=1017,
wm=1018,
al=1020,
WS=35902,
XS=1021,
jS=1022,
si=1023,
ll=1026,
cl=1027,
YS=1028,
Tm=1029,
qS=1030,
Am=1031,
bm=1033,
Uc=33776,
Oc=33777,
Fc=33778,
kc=33779,
Dh=35840,
Lh=35841,
Ih=35842,
Nh=35843,
Uh=36196,
Oh=37492,
Fh=37496,
kh=37808,
Bh=37809,
zh=37810,
Hh=37811,
Vh=37812,
Gh=37813,
Wh=37814,
Xh=37815,
jh=37816,
Yh=37817,
qh=37818,
$h=37819,
Kh=37820,
Zh=37821,
Bc=36492,
Qh=36494,
Jh=36495,
$S=36283,
ep=36284,
tp=36285,
np=36286,
rR=3200,
sR=3201,
oR=0,
aR=1,
xr="",
Cn="srgb",
Yo="srgb-linear",
gu="linear",
at="srgb",
Ns=7680,
Dv=519,
lR=512,
cR=513,
uR=514,
KS=515,
dR=516,
fR=517,
hR=518,
pR=519,
Lv=35044,
Iv="300 es",
Mi=2e3,
vu=2001;
class Ds{
addEventListener(e,
n){
this._listeners===void 0&&(this._listeners={

}
);
const i=this._listeners;
i[e]===void 0&&(i[e]=[]),
i[e].indexOf(n)===-1&&i[e].push(n)
}
hasEventListener(e,
n){
const i=this._listeners;
return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1
}
removeEventListener(e,
n){
const i=this._listeners;
if(i===void 0)return;
const r=i[e];
if(r!==void 0){
const s=r.indexOf(n);
s!==-1&&r.splice(s,
1)
}

}
dispatchEvent(e){
const n=this._listeners;
if(n===void 0)return;
const i=n[e.type];
if(i!==void 0){
e.target=this;
const r=i.slice(0);
for(let s=0,
o=r.length;
s<o;
s++)r[s].call(this,
e);
e.target=null
}

}

}
const $t=["00",
"01",
"02",
"03",
"04",
"05",
"06",
"07",
"08",
"09",
"0a",
"0b",
"0c",
"0d",
"0e",
"0f",
"10",
"11",
"12",
"13",
"14",
"15",
"16",
"17",
"18",
"19",
"1a",
"1b",
"1c",
"1d",
"1e",
"1f",
"20",
"21",
"22",
"23",
"24",
"25",
"26",
"27",
"28",
"29",
"2a",
"2b",
"2c",
"2d",
"2e",
"2f",
"30",
"31",
"32",
"33",
"34",
"35",
"36",
"37",
"38",
"39",
"3a",
"3b",
"3c",
"3d",
"3e",
"3f",
"40",
"41",
"42",
"43",
"44",
"45",
"46",
"47",
"48",
"49",
"4a",
"4b",
"4c",
"4d",
"4e",
"4f",
"50",
"51",
"52",
"53",
"54",
"55",
"56",
"57",
"58",
"59",
"5a",
"5b",
"5c",
"5d",
"5e",
"5f",
"60",
"61",
"62",
"63",
"64",
"65",
"66",
"67",
"68",
"69",
"6a",
"6b",
"6c",
"6d",
"6e",
"6f",
"70",
"71",
"72",
"73",
"74",
"75",
"76",
"77",
"78",
"79",
"7a",
"7b",
"7c",
"7d",
"7e",
"7f",
"80",
"81",
"82",
"83",
"84",
"85",
"86",
"87",
"88",
"89",
"8a",
"8b",
"8c",
"8d",
"8e",
"8f",
"90",
"91",
"92",
"93",
"94",
"95",
"96",
"97",
"98",
"99",
"9a",
"9b",
"9c",
"9d",
"9e",
"9f",
"a0",
"a1",
"a2",
"a3",
"a4",
"a5",
"a6",
"a7",
"a8",
"a9",
"aa",
"ab",
"ac",
"ad",
"ae",
"af",
"b0",
"b1",
"b2",
"b3",
"b4",
"b5",
"b6",
"b7",
"b8",
"b9",
"ba",
"bb",
"bc",
"bd",
"be",
"bf",
"c0",
"c1",
"c2",
"c3",
"c4",
"c5",
"c6",
"c7",
"c8",
"c9",
"ca",
"cb",
"cc",
"cd",
"ce",
"cf",
"d0",
"d1",
"d2",
"d3",
"d4",
"d5",
"d6",
"d7",
"d8",
"d9",
"da",
"db",
"dc",
"dd",
"de",
"df",
"e0",
"e1",
"e2",
"e3",
"e4",
"e5",
"e6",
"e7",
"e8",
"e9",
"ea",
"eb",
"ec",
"ed",
"ee",
"ef",
"f0",
"f1",
"f2",
"f3",
"f4",
"f5",
"f6",
"f7",
"f8",
"f9",
"fa",
"fb",
"fc",
"fd",
"fe",
"ff"];
let Nv=1234567;
const Fa=Math.PI/180,
ul=180/Math.PI;
function ta(){
const t=Math.random()*4294967295|0,
e=Math.random()*4294967295|0,
n=Math.random()*4294967295|0,
i=Math.random()*4294967295|0;
return($t[t&255]+$t[t>>8&255]+$t[t>>16&255]+$t[t>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[n&63|128]+$t[n>>8&255]+"-"+$t[n>>16&255]+$t[n>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()
}
function Ye(t,
e,
n){
return Math.max(e,
Math.min(n,
t))
}
function Cm(t,
e){
return(t%e+e)%e
}
function mR(t,
e,
n,
i,
r){
return i+(t-e)*(r-i)/(n-e)
}
function gR(t,
e,
n){
return t!==e?(n-t)/(e-t):0
}
function ka(t,
e,
n){
return(1-n)*t+n*e
}
function vR(t,
e,
n,
i){
return ka(t,
e,
1-Math.exp(-n*i))
}
function _R(t,
e=1){
return e-Math.abs(Cm(t,
e*2)-e)
}
function yR(t,
e,
n){
return t<=e?0:t>=n?1:(t=(t-e)/(n-e),
t*t*(3-2*t))
}
function xR(t,
e,
n){
return t<=e?0:t>=n?1:(t=(t-e)/(n-e),
t*t*t*(t*(t*6-15)+10))
}
function SR(t,
e){
return t+Math.floor(Math.random()*(e-t+1))
}
function ER(t,
e){
return t+Math.random()*(e-t)
}
function MR(t){
return t*(.5-Math.random())
}
function wR(t){
t!==void 0&&(Nv=t);
let e=Nv+=1831565813;
return e=Math.imul(e^e>>>15,
e|1),
e^=e+Math.imul(e^e>>>7,
e|61),
((e^e>>>14)>>>0)/4294967296
}
function TR(t){
return t*Fa
}
function AR(t){
return t*ul
}
function bR(t){
return(t&t-1)===0&&t!==0
}
function CR(t){
return Math.pow(2,
Math.ceil(Math.log(t)/Math.LN2))
}
function RR(t){
return Math.pow(2,
Math.floor(Math.log(t)/Math.LN2))
}
function PR(t,
e,
n,
i,
r){
const s=Math.cos,
o=Math.sin,
a=s(n/2),
l=o(n/2),
c=s((e+i)/2),
d=o((e+i)/2),
f=s((e-i)/2),
h=o((e-i)/2),
m=s((i-e)/2),
_=o((i-e)/2);
switch(r){
case"XYX":t.set(a*d,
l*f,
l*h,
a*c);
break;
case"YZY":t.set(l*h,
a*d,
l*f,
a*c);
break;
case"ZXZ":t.set(l*f,
l*h,
a*d,
a*c);
break;
case"XZX":t.set(a*d,
l*_,
l*m,
a*c);
break;
case"YXY":t.set(l*m,
a*d,
l*_,
a*c);
break;
case"ZYZ":t.set(l*_,
l*m,
a*d,
a*c);
break;
default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)
}

}
function $s(t,
e){
switch(e.constructor){
case Float32Array:return t;
case Uint32Array:return t/4294967295;
case Uint16Array:return t/65535;
case Uint8Array:return t/255;
case Int32Array:return Math.max(t/2147483647,
-1);
case Int16Array:return Math.max(t/32767,
-1);
case Int8Array:return Math.max(t/127,
-1);
default:throw new Error("Invalid component type.")
}

}
function rn(t,
e){
switch(e.constructor){
case Float32Array:return t;
case Uint32Array:return Math.round(t*4294967295);
case Uint16Array:return Math.round(t*65535);
case Uint8Array:return Math.round(t*255);
case Int32Array:return Math.round(t*2147483647);
case Int16Array:return Math.round(t*32767);
case Int8Array:return Math.round(t*127);
default:throw new Error("Invalid component type.")
}

}
const DR={
DEG2RAD:Fa,
RAD2DEG:ul,
generateUUID:ta,
clamp:Ye,
euclideanModulo:Cm,
mapLinear:mR,
inverseLerp:gR,
lerp:ka,
damp:vR,
pingpong:_R,
smoothstep:yR,
smootherstep:xR,
randInt:SR,
randFloat:ER,
randFloatSpread:MR,
seededRandom:wR,
degToRad:TR,
radToDeg:AR,
isPowerOfTwo:bR,
ceilPowerOfTwo:CR,
floorPowerOfTwo:RR,
setQuaternionFromProperEuler:PR,
normalize:rn,
denormalize:$s
}
;
class Ve{
constructor(e=0,
n=0){
Ve.prototype.isVector2=!0,
this.x=e,
this.y=n
}
get width(){
return this.x
}
set width(e){
this.x=e
}
get height(){
return this.y
}
set height(e){
this.y=e
}
set(e,
n){
return this.x=e,
this.y=n,
this
}
setScalar(e){
return this.x=e,
this.y=e,
this
}
setX(e){
return this.x=e,
this
}
setY(e){
return this.y=e,
this
}
setComponent(e,
n){
switch(e){
case 0:this.x=n;
break;
case 1:this.y=n;
break;
default:throw new Error("index is out of range: "+e)
}
return this
}
getComponent(e){
switch(e){
case 0:return this.x;
case 1:return this.y;
default:throw new Error("index is out of range: "+e)
}

}
clone(){
return new this.constructor(this.x,
this.y)
}
copy(e){
return this.x=e.x,
this.y=e.y,
this
}
add(e){
return this.x+=e.x,
this.y+=e.y,
this
}
addScalar(e){
return this.x+=e,
this.y+=e,
this
}
addVectors(e,
n){
return this.x=e.x+n.x,
this.y=e.y+n.y,
this
}
addScaledVector(e,
n){
return this.x+=e.x*n,
this.y+=e.y*n,
this
}
sub(e){
return this.x-=e.x,
this.y-=e.y,
this
}
subScalar(e){
return this.x-=e,
this.y-=e,
this
}
subVectors(e,
n){
return this.x=e.x-n.x,
this.y=e.y-n.y,
this
}
multiply(e){
return this.x*=e.x,
this.y*=e.y,
this
}
multiplyScalar(e){
return this.x*=e,
this.y*=e,
this
}
divide(e){
return this.x/=e.x,
this.y/=e.y,
this
}
divideScalar(e){
return this.multiplyScalar(1/e)
}
applyMatrix3(e){
const n=this.x,
i=this.y,
r=e.elements;
return this.x=r[0]*n+r[3]*i+r[6],
this.y=r[1]*n+r[4]*i+r[7],
this
}
min(e){
return this.x=Math.min(this.x,
e.x),
this.y=Math.min(this.y,
e.y),
this
}
max(e){
return this.x=Math.max(this.x,
e.x),
this.y=Math.max(this.y,
e.y),
this
}
clamp(e,
n){
return this.x=Ye(this.x,
e.x,
n.x),
this.y=Ye(this.y,
e.y,
n.y),
this
}
clampScalar(e,
n){
return this.x=Ye(this.x,
e,
n),
this.y=Ye(this.y,
e,
n),
this
}
clampLength(e,
n){
const i=this.length();
return this.divideScalar(i||1).multiplyScalar(Ye(i,
e,
n))
}
floor(){
return this.x=Math.floor(this.x),
this.y=Math.floor(this.y),
this
}
ceil(){
return this.x=Math.ceil(this.x),
this.y=Math.ceil(this.y),
this
}
round(){
return this.x=Math.round(this.x),
this.y=Math.round(this.y),
this
}
roundToZero(){
return this.x=Math.trunc(this.x),
this.y=Math.trunc(this.y),
this
}
negate(){
return this.x=-this.x,
this.y=-this.y,
this
}
dot(e){
return this.x*e.x+this.y*e.y
}
cross(e){
return this.x*e.y-this.y*e.x
}
lengthSq(){
return this.x*this.x+this.y*this.y
}
length(){
return Math.sqrt(this.x*this.x+this.y*this.y)
}
manhattanLength(){
return Math.abs(this.x)+Math.abs(this.y)
}
normalize(){
return this.divideScalar(this.length()||1)
}
angle(){
return Math.atan2(-this.y,
-this.x)+Math.PI
}
angleTo(e){
const n=Math.sqrt(this.lengthSq()*e.lengthSq());
if(n===0)return Math.PI/2;
const i=this.dot(e)/n;
return Math.acos(Ye(i,
-1,
1))
}
distanceTo(e){
return Math.sqrt(this.distanceToSquared(e))
}
distanceToSquared(e){
const n=this.x-e.x,
i=this.y-e.y;
return n*n+i*i
}
manhattanDistanceTo(e){
return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)
}
setLength(e){
return this.normalize().multiplyScalar(e)
}
lerp(e,
n){
return this.x+=(e.x-this.x)*n,
this.y+=(e.y-this.y)*n,
this
}
lerpVectors(e,
n,
i){
return this.x=e.x+(n.x-e.x)*i,
this.y=e.y+(n.y-e.y)*i,
this
}
equals(e){
return e.x===this.x&&e.y===this.y
}
fromArray(e,
n=0){
return this.x=e[n],
this.y=e[n+1],
this
}
toArray(e=[],
n=0){
return e[n]=this.x,
e[n+1]=this.y,
e
}
fromBufferAttribute(e,
n){
return this.x=e.getX(n),
this.y=e.getY(n),
this
}
rotateAround(e,
n){
const i=Math.cos(n),
r=Math.sin(n),
s=this.x-e.x,
o=this.y-e.y;
return this.x=s*i-o*r+e.x,
this.y=s*r+o*i+e.y,
this
}
random(){
return this.x=Math.random(),
this.y=Math.random(),
this
}
*[Symbol.iterator](){
yield this.x,
yield this.y
}

}
class As{
constructor(e=0,
n=0,
i=0,
r=1){
this.isQuaternion=!0,
this._x=e,
this._y=n,
this._z=i,
this._w=r
}
static slerpFlat(e,
n,
i,
r,
s,
o,
a){
let l=i[r+0],
c=i[r+1],
d=i[r+2],
f=i[r+3];
const h=s[o+0],
m=s[o+1],
_=s[o+2],
g=s[o+3];
if(a===0){
e[n+0]=l,
e[n+1]=c,
e[n+2]=d,
e[n+3]=f;
return
}
if(a===1){
e[n+0]=h,
e[n+1]=m,
e[n+2]=_,
e[n+3]=g;
return
}
if(f!==g||l!==h||c!==m||d!==_){
let p=1-a;
const u=l*h+c*m+d*_+f*g,
y=u>=0?1:-1,
v=1-u*u;
if(v>Number.EPSILON){
const E=Math.sqrt(v),
A=Math.atan2(E,
u*y);
p=Math.sin(p*A)/E,
a=Math.sin(a*A)/E
}
const x=a*y;
if(l=l*p+h*x,
c=c*p+m*x,
d=d*p+_*x,
f=f*p+g*x,
p===1-a){
const E=1/Math.sqrt(l*l+c*c+d*d+f*f);
l*=E,
c*=E,
d*=E,
f*=E
}

}
e[n]=l,
e[n+1]=c,
e[n+2]=d,
e[n+3]=f
}
static multiplyQuaternionsFlat(e,
n,
i,
r,
s,
o){
const a=i[r],
l=i[r+1],
c=i[r+2],
d=i[r+3],
f=s[o],
h=s[o+1],
m=s[o+2],
_=s[o+3];
return e[n]=a*_+d*f+l*m-c*h,
e[n+1]=l*_+d*h+c*f-a*m,
e[n+2]=c*_+d*m+a*h-l*f,
e[n+3]=d*_-a*f-l*h-c*m,
e
}
get x(){
return this._x
}
set x(e){
this._x=e,
this._onChangeCallback()
}
get y(){
return this._y
}
set y(e){
this._y=e,
this._onChangeCallback()
}
get z(){
return this._z
}
set z(e){
this._z=e,
this._onChangeCallback()
}
get w(){
return this._w
}
set w(e){
this._w=e,
this._onChangeCallback()
}
set(e,
n,
i,
r){
return this._x=e,
this._y=n,
this._z=i,
this._w=r,
this._onChangeCallback(),
this
}
clone(){
return new this.constructor(this._x,
this._y,
this._z,
this._w)
}
copy(e){
return this._x=e.x,
this._y=e.y,
this._z=e.z,
this._w=e.w,
this._onChangeCallback(),
this
}
setFromEuler(e,
n=!0){
const i=e._x,
r=e._y,
s=e._z,
o=e._order,
a=Math.cos,
l=Math.sin,
c=a(i/2),
d=a(r/2),
f=a(s/2),
h=l(i/2),
m=l(r/2),
_=l(s/2);
switch(o){
case"XYZ":this._x=h*d*f+c*m*_,
this._y=c*m*f-h*d*_,
this._z=c*d*_+h*m*f,
this._w=c*d*f-h*m*_;
break;
case"YXZ":this._x=h*d*f+c*m*_,
this._y=c*m*f-h*d*_,
this._z=c*d*_-h*m*f,
this._w=c*d*f+h*m*_;
break;
case"ZXY":this._x=h*d*f-c*m*_,
this._y=c*m*f+h*d*_,
this._z=c*d*_+h*m*f,
this._w=c*d*f-h*m*_;
break;
case"ZYX":this._x=h*d*f-c*m*_,
this._y=c*m*f+h*d*_,
this._z=c*d*_-h*m*f,
this._w=c*d*f+h*m*_;
break;
case"YZX":this._x=h*d*f+c*m*_,
this._y=c*m*f+h*d*_,
this._z=c*d*_-h*m*f,
this._w=c*d*f-h*m*_;
break;
case"XZY":this._x=h*d*f-c*m*_,
this._y=c*m*f-h*d*_,
this._z=c*d*_+h*m*f,
this._w=c*d*f+h*m*_;
break;
default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)
}
return n===!0&&this._onChangeCallback(),
this
}
setFromAxisAngle(e,
n){
const i=n/2,
r=Math.sin(i);
return this._x=e.x*r,
this._y=e.y*r,
this._z=e.z*r,
this._w=Math.cos(i),
this._onChangeCallback(),
this
}
setFromRotationMatrix(e){
const n=e.elements,
i=n[0],
r=n[4],
s=n[8],
o=n[1],
a=n[5],
l=n[9],
c=n[2],
d=n[6],
f=n[10],
h=i+a+f;
if(h>0){
const m=.5/Math.sqrt(h+1);
this._w=.25/m,
this._x=(d-l)*m,
this._y=(s-c)*m,
this._z=(o-r)*m
}
else if(i>a&&i>f){
const m=2*Math.sqrt(1+i-a-f);
this._w=(d-l)/m,
this._x=.25*m,
this._y=(r+o)/m,
this._z=(s+c)/m
}
else if(a>f){
const m=2*Math.sqrt(1+a-i-f);
this._w=(s-c)/m,
this._x=(r+o)/m,
this._y=.25*m,
this._z=(l+d)/m
}
else{
const m=2*Math.sqrt(1+f-i-a);
this._w=(o-r)/m,
this._x=(s+c)/m,
this._y=(l+d)/m,
this._z=.25*m
}
return this._onChangeCallback(),
this
}
setFromUnitVectors(e,
n){
let i=e.dot(n)+1;
return i<1e-8?(i=0,
Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,
this._y=e.x,
this._z=0,
this._w=i):(this._x=0,
this._y=-e.z,
this._z=e.y,
this._w=i)):(this._x=e.y*n.z-e.z*n.y,
this._y=e.z*n.x-e.x*n.z,
this._z=e.x*n.y-e.y*n.x,
this._w=i),
this.normalize()
}
angleTo(e){
return 2*Math.acos(Math.abs(Ye(this.dot(e),
-1,
1)))
}
rotateTowards(e,
n){
const i=this.angleTo(e);
if(i===0)return this;
const r=Math.min(1,
n/i);
return this.slerp(e,
r),
this
}
identity(){
return this.set(0,
0,
0,
1)
}
invert(){
return this.conjugate()
}
conjugate(){
return this._x*=-1,
this._y*=-1,
this._z*=-1,
this._onChangeCallback(),
this
}
dot(e){
return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w
}
lengthSq(){
return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w
}
length(){
return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)
}
normalize(){
let e=this.length();
return e===0?(this._x=0,
this._y=0,
this._z=0,
this._w=1):(e=1/e,
this._x=this._x*e,
this._y=this._y*e,
this._z=this._z*e,
this._w=this._w*e),
this._onChangeCallback(),
this
}
multiply(e){
return this.multiplyQuaternions(this,
e)
}
premultiply(e){
return this.multiplyQuaternions(e,
this)
}
multiplyQuaternions(e,
n){
const i=e._x,
r=e._y,
s=e._z,
o=e._w,
a=n._x,
l=n._y,
c=n._z,
d=n._w;
return this._x=i*d+o*a+r*c-s*l,
this._y=r*d+o*l+s*a-i*c,
this._z=s*d+o*c+i*l-r*a,
this._w=o*d-i*a-r*l-s*c,
this._onChangeCallback(),
this
}
slerp(e,
n){
if(n===0)return this;
if(n===1)return this.copy(e);
const i=this._x,
r=this._y,
s=this._z,
o=this._w;
let a=o*e._w+i*e._x+r*e._y+s*e._z;
if(a<0?(this._w=-e._w,
this._x=-e._x,
this._y=-e._y,
this._z=-e._z,
a=-a):this.copy(e),
a>=1)return this._w=o,
this._x=i,
this._y=r,
this._z=s,
this;
const l=1-a*a;
if(l<=Number.EPSILON){
const m=1-n;
return this._w=m*o+n*this._w,
this._x=m*i+n*this._x,
this._y=m*r+n*this._y,
this._z=m*s+n*this._z,
this.normalize(),
this
}
const c=Math.sqrt(l),
d=Math.atan2(c,
a),
f=Math.sin((1-n)*d)/c,
h=Math.sin(n*d)/c;
return this._w=o*f+this._w*h,
this._x=i*f+this._x*h,
this._y=r*f+this._y*h,
this._z=s*f+this._z*h,
this._onChangeCallback(),
this
}
slerpQuaternions(e,
n,
i){
return this.copy(e).slerp(n,
i)
}
random(){
const e=2*Math.PI*Math.random(),
n=2*Math.PI*Math.random(),
i=Math.random(),
r=Math.sqrt(1-i),
s=Math.sqrt(i);
return this.set(r*Math.sin(e),
r*Math.cos(e),
s*Math.sin(n),
s*Math.cos(n))
}
equals(e){
return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w
}
fromArray(e,
n=0){
return this._x=e[n],
this._y=e[n+1],
this._z=e[n+2],
this._w=e[n+3],
this._onChangeCallback(),
this
}
toArray(e=[],
n=0){
return e[n]=this._x,
e[n+1]=this._y,
e[n+2]=this._z,
e[n+3]=this._w,
e
}
fromBufferAttribute(e,
n){
return this._x=e.getX(n),
this._y=e.getY(n),
this._z=e.getZ(n),
this._w=e.getW(n),
this._onChangeCallback(),
this
}
toJSON(){
return this.toArray()
}
_onChange(e){
return this._onChangeCallback=e,
this
}
_onChangeCallback(){

}
*[Symbol.iterator](){
yield this._x,
yield this._y,
yield this._z,
yield this._w
}

}
class z{
constructor(e=0,
n=0,
i=0){
z.prototype.isVector3=!0,
this.x=e,
this.y=n,
this.z=i
}
set(e,
n,
i){
return i===void 0&&(i=this.z),
this.x=e,
this.y=n,
this.z=i,
this
}
setScalar(e){
return this.x=e,
this.y=e,
this.z=e,
this
}
setX(e){
return this.x=e,
this
}
setY(e){
return this.y=e,
this
}
setZ(e){
return this.z=e,
this
}
setComponent(e,
n){
switch(e){
case 0:this.x=n;
break;
case 1:this.y=n;
break;
case 2:this.z=n;
break;
default:throw new Error("index is out of range: "+e)
}
return this
}
getComponent(e){
switch(e){
case 0:return this.x;
case 1:return this.y;
case 2:return this.z;
default:throw new Error("index is out of range: "+e)
}

}
clone(){
return new this.constructor(this.x,
this.y,
this.z)
}
copy(e){
return this.x=e.x,
this.y=e.y,
this.z=e.z,
this
}
add(e){
return this.x+=e.x,
this.y+=e.y,
this.z+=e.z,
this
}
addScalar(e){
return this.x+=e,
this.y+=e,
this.z+=e,
this
}
addVectors(e,
n){
return this.x=e.x+n.x,
this.y=e.y+n.y,
this.z=e.z+n.z,
this
}
addScaledVector(e,
n){
return this.x+=e.x*n,
this.y+=e.y*n,
this.z+=e.z*n,
this
}
sub(e){
return this.x-=e.x,
this.y-=e.y,
this.z-=e.z,
this
}
subScalar(e){
return this.x-=e,
this.y-=e,
this.z-=e,
this
}
subVectors(e,
n){
return this.x=e.x-n.x,
this.y=e.y-n.y,
this.z=e.z-n.z,
this
}
multiply(e){
return this.x*=e.x,
this.y*=e.y,
this.z*=e.z,
this
}
multiplyScalar(e){
return this.x*=e,
this.y*=e,
this.z*=e,
this
}
multiplyVectors(e,
n){
return this.x=e.x*n.x,
this.y=e.y*n.y,
this.z=e.z*n.z,
this
}
applyEuler(e){
return this.applyQuaternion(Uv.setFromEuler(e))
}
applyAxisAngle(e,
n){
return this.applyQuaternion(Uv.setFromAxisAngle(e,
n))
}
applyMatrix3(e){
const n=this.x,
i=this.y,
r=this.z,
s=e.elements;
return this.x=s[0]*n+s[3]*i+s[6]*r,
this.y=s[1]*n+s[4]*i+s[7]*r,
this.z=s[2]*n+s[5]*i+s[8]*r,
this
}
applyNormalMatrix(e){
return this.applyMatrix3(e).normalize()
}
applyMatrix4(e){
const n=this.x,
i=this.y,
r=this.z,
s=e.elements,
o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);
return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,
this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,
this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,
this
}
applyQuaternion(e){
const n=this.x,
i=this.y,
r=this.z,
s=e.x,
o=e.y,
a=e.z,
l=e.w,
c=2*(o*r-a*i),
d=2*(a*n-s*r),
f=2*(s*i-o*n);
return this.x=n+l*c+o*f-a*d,
this.y=i+l*d+a*c-s*f,
this.z=r+l*f+s*d-o*c,
this
}
project(e){
return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)
}
unproject(e){
return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)
}
transformDirection(e){
const n=this.x,
i=this.y,
r=this.z,
s=e.elements;
return this.x=s[0]*n+s[4]*i+s[8]*r,
this.y=s[1]*n+s[5]*i+s[9]*r,
this.z=s[2]*n+s[6]*i+s[10]*r,
this.normalize()
}
divide(e){
return this.x/=e.x,
this.y/=e.y,
this.z/=e.z,
this
}
divideScalar(e){
return this.multiplyScalar(1/e)
}
min(e){
return this.x=Math.min(this.x,
e.x),
this.y=Math.min(this.y,
e.y),
this.z=Math.min(this.z,
e.z),
this
}
max(e){
return this.x=Math.max(this.x,
e.x),
this.y=Math.max(this.y,
e.y),
this.z=Math.max(this.z,
e.z),
this
}
clamp(e,
n){
return this.x=Ye(this.x,
e.x,
n.x),
this.y=Ye(this.y,
e.y,
n.y),
this.z=Ye(this.z,
e.z,
n.z),
this
}
clampScalar(e,
n){
return this.x=Ye(this.x,
e,
n),
this.y=Ye(this.y,
e,
n),
this.z=Ye(this.z,
e,
n),
this
}
clampLength(e,
n){
const i=this.length();
return this.divideScalar(i||1).multiplyScalar(Ye(i,
e,
n))
}
floor(){
return this.x=Math.floor(this.x),
this.y=Math.floor(this.y),
this.z=Math.floor(this.z),
this
}
ceil(){
return this.x=Math.ceil(this.x),
this.y=Math.ceil(this.y),
this.z=Math.ceil(this.z),
this
}
round(){
return this.x=Math.round(this.x),
this.y=Math.round(this.y),
this.z=Math.round(this.z),
this
}
roundToZero(){
return this.x=Math.trunc(this.x),
this.y=Math.trunc(this.y),
this.z=Math.trunc(this.z),
this
}
negate(){
return this.x=-this.x,
this.y=-this.y,
this.z=-this.z,
this
}
dot(e){
return this.x*e.x+this.y*e.y+this.z*e.z
}
lengthSq(){
return this.x*this.x+this.y*this.y+this.z*this.z
}
length(){
return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)
}
manhattanLength(){
return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)
}
normalize(){
return this.divideScalar(this.length()||1)
}
setLength(e){
return this.normalize().multiplyScalar(e)
}
lerp(e,
n){
return this.x+=(e.x-this.x)*n,
this.y+=(e.y-this.y)*n,
this.z+=(e.z-this.z)*n,
this
}
lerpVectors(e,
n,
i){
return this.x=e.x+(n.x-e.x)*i,
this.y=e.y+(n.y-e.y)*i,
this.z=e.z+(n.z-e.z)*i,
this
}
cross(e){
return this.crossVectors(this,
e)
}
crossVectors(e,
n){
const i=e.x,
r=e.y,
s=e.z,
o=n.x,
a=n.y,
l=n.z;
return this.x=r*l-s*a,
this.y=s*o-i*l,
this.z=i*a-r*o,
this
}
projectOnVector(e){
const n=e.lengthSq();
if(n===0)return this.set(0,
0,
0);
const i=e.dot(this)/n;
return this.copy(e).multiplyScalar(i)
}
projectOnPlane(e){
return Od.copy(this).projectOnVector(e),
this.sub(Od)
}
reflect(e){
return this.sub(Od.copy(e).multiplyScalar(2*this.dot(e)))
}
angleTo(e){
const n=Math.sqrt(this.lengthSq()*e.lengthSq());
if(n===0)return Math.PI/2;
const i=this.dot(e)/n;
return Math.acos(Ye(i,
-1,
1))
}
distanceTo(e){
return Math.sqrt(this.distanceToSquared(e))
}
distanceToSquared(e){
const n=this.x-e.x,
i=this.y-e.y,
r=this.z-e.z;
return n*n+i*i+r*r
}
manhattanDistanceTo(e){
return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)
}
setFromSpherical(e){
return this.setFromSphericalCoords(e.radius,
e.phi,
e.theta)
}
setFromSphericalCoords(e,
n,
i){
const r=Math.sin(n)*e;
return this.x=r*Math.sin(i),
this.y=Math.cos(n)*e,
this.z=r*Math.cos(i),
this
}
setFromCylindrical(e){
return this.setFromCylindricalCoords(e.radius,
e.theta,
e.y)
}
setFromCylindricalCoords(e,
n,
i){
return this.x=e*Math.sin(n),
this.y=i,
this.z=e*Math.cos(n),
this
}
setFromMatrixPosition(e){
const n=e.elements;
return this.x=n[12],
this.y=n[13],
this.z=n[14],
this
}
setFromMatrixScale(e){
const n=this.setFromMatrixColumn(e,
0).length(),
i=this.setFromMatrixColumn(e,
1).length(),
r=this.setFromMatrixColumn(e,
2).length();
return this.x=n,
this.y=i,
this.z=r,
this
}
setFromMatrixColumn(e,
n){
return this.fromArray(e.elements,
n*4)
}
setFromMatrix3Column(e,
n){
return this.fromArray(e.elements,
n*3)
}
setFromEuler(e){
return this.x=e._x,
this.y=e._y,
this.z=e._z,
this
}
setFromColor(e){
return this.x=e.r,
this.y=e.g,
this.z=e.b,
this
}
equals(e){
return e.x===this.x&&e.y===this.y&&e.z===this.z
}
fromArray(e,
n=0){
return this.x=e[n],
this.y=e[n+1],
this.z=e[n+2],
this
}
toArray(e=[],
n=0){
return e[n]=this.x,
e[n+1]=this.y,
e[n+2]=this.z,
e
}
fromBufferAttribute(e,
n){
return this.x=e.getX(n),
this.y=e.getY(n),
this.z=e.getZ(n),
this
}
random(){
return this.x=Math.random(),
this.y=Math.random(),
this.z=Math.random(),
this
}
randomDirection(){
const e=Math.random()*Math.PI*2,
n=Math.random()*2-1,
i=Math.sqrt(1-n*n);
return this.x=i*Math.cos(e),
this.y=n,
this.z=i*Math.sin(e),
this
}
*[Symbol.iterator](){
yield this.x,
yield this.y,
yield this.z
}

}
const Od=new z,
Uv=new As;
class He{
constructor(e,
n,
i,
r,
s,
o,
a,
l,
c){
He.prototype.isMatrix3=!0,
this.elements=[1,
0,
0,
0,
1,
0,
0,
0,
1],
e!==void 0&&this.set(e,
n,
i,
r,
s,
o,
a,
l,
c)
}
set(e,
n,
i,
r,
s,
o,
a,
l,
c){
const d=this.elements;
return d[0]=e,
d[1]=r,
d[2]=a,
d[3]=n,
d[4]=s,
d[5]=l,
d[6]=i,
d[7]=o,
d[8]=c,
this
}
identity(){
return this.set(1,
0,
0,
0,
1,
0,
0,
0,
1),
this
}
copy(e){
const n=this.elements,
i=e.elements;
return n[0]=i[0],
n[1]=i[1],
n[2]=i[2],
n[3]=i[3],
n[4]=i[4],
n[5]=i[5],
n[6]=i[6],
n[7]=i[7],
n[8]=i[8],
this
}
extractBasis(e,
n,
i){
return e.setFromMatrix3Column(this,
0),
n.setFromMatrix3Column(this,
1),
i.setFromMatrix3Column(this,
2),
this
}
setFromMatrix4(e){
const n=e.elements;
return this.set(n[0],
n[4],
n[8],
n[1],
n[5],
n[9],
n[2],
n[6],
n[10]),
this
}
multiply(e){
return this.multiplyMatrices(this,
e)
}
premultiply(e){
return this.multiplyMatrices(e,
this)
}
multiplyMatrices(e,
n){
const i=e.elements,
r=n.elements,
s=this.elements,
o=i[0],
a=i[3],
l=i[6],
c=i[1],
d=i[4],
f=i[7],
h=i[2],
m=i[5],
_=i[8],
g=r[0],
p=r[3],
u=r[6],
y=r[1],
v=r[4],
x=r[7],
E=r[2],
A=r[5],
T=r[8];
return s[0]=o*g+a*y+l*E,
s[3]=o*p+a*v+l*A,
s[6]=o*u+a*x+l*T,
s[1]=c*g+d*y+f*E,
s[4]=c*p+d*v+f*A,
s[7]=c*u+d*x+f*T,
s[2]=h*g+m*y+_*E,
s[5]=h*p+m*v+_*A,
s[8]=h*u+m*x+_*T,
this
}
multiplyScalar(e){
const n=this.elements;
return n[0]*=e,
n[3]*=e,
n[6]*=e,
n[1]*=e,
n[4]*=e,
n[7]*=e,
n[2]*=e,
n[5]*=e,
n[8]*=e,
this
}
determinant(){
const e=this.elements,
n=e[0],
i=e[1],
r=e[2],
s=e[3],
o=e[4],
a=e[5],
l=e[6],
c=e[7],
d=e[8];
return n*o*d-n*a*c-i*s*d+i*a*l+r*s*c-r*o*l
}
invert(){
const e=this.elements,
n=e[0],
i=e[1],
r=e[2],
s=e[3],
o=e[4],
a=e[5],
l=e[6],
c=e[7],
d=e[8],
f=d*o-a*c,
h=a*l-d*s,
m=c*s-o*l,
_=n*f+i*h+r*m;
if(_===0)return this.set(0,
0,
0,
0,
0,
0,
0,
0,
0);
const g=1/_;
return e[0]=f*g,
e[1]=(r*c-d*i)*g,
e[2]=(a*i-r*o)*g,
e[3]=h*g,
e[4]=(d*n-r*l)*g,
e[5]=(r*s-a*n)*g,
e[6]=m*g,
e[7]=(i*l-c*n)*g,
e[8]=(o*n-i*s)*g,
this
}
transpose(){
let e;
const n=this.elements;
return e=n[1],
n[1]=n[3],
n[3]=e,
e=n[2],
n[2]=n[6],
n[6]=e,
e=n[5],
n[5]=n[7],
n[7]=e,
this
}
getNormalMatrix(e){
return this.setFromMatrix4(e).invert().transpose()
}
transposeIntoArray(e){
const n=this.elements;
return e[0]=n[0],
e[1]=n[3],
e[2]=n[6],
e[3]=n[1],
e[4]=n[4],
e[5]=n[7],
e[6]=n[2],
e[7]=n[5],
e[8]=n[8],
this
}
setUvTransform(e,
n,
i,
r,
s,
o,
a){
const l=Math.cos(s),
c=Math.sin(s);
return this.set(i*l,
i*c,
-i*(l*o+c*a)+o+e,
-r*c,
r*l,
-r*(-c*o+l*a)+a+n,
0,
0,
1),
this
}
scale(e,
n){
return this.premultiply(Fd.makeScale(e,
n)),
this
}
rotate(e){
return this.premultiply(Fd.makeRotation(-e)),
this
}
translate(e,
n){
return this.premultiply(Fd.makeTranslation(e,
n)),
this
}
makeTranslation(e,
n){
return e.isVector2?this.set(1,
0,
e.x,
0,
1,
e.y,
0,
0,
1):this.set(1,
0,
e,
0,
1,
n,
0,
0,
1),
this
}
makeRotation(e){
const n=Math.cos(e),
i=Math.sin(e);
return this.set(n,
-i,
0,
i,
n,
0,
0,
0,
1),
this
}
makeScale(e,
n){
return this.set(e,
0,
0,
0,
n,
0,
0,
0,
1),
this
}
equals(e){
const n=this.elements,
i=e.elements;
for(let r=0;
r<9;
r++)if(n[r]!==i[r])return!1;
return!0
}
fromArray(e,
n=0){
for(let i=0;
i<9;
i++)this.elements[i]=e[i+n];
return this
}
toArray(e=[],
n=0){
const i=this.elements;
return e[n]=i[0],
e[n+1]=i[1],
e[n+2]=i[2],
e[n+3]=i[3],
e[n+4]=i[4],
e[n+5]=i[5],
e[n+6]=i[6],
e[n+7]=i[7],
e[n+8]=i[8],
e
}
clone(){
return new this.constructor().fromArray(this.elements)
}

}
const Fd=new He;
function ZS(t){
for(let e=t.length-1;
e>=0;
--e)if(t[e]>=65535)return!0;
return!1
}
function _u(t){
return document.createElementNS("http://www.w3.org/1999/xhtml",
t)
}
function LR(){
const t=_u("canvas");
return t.style.display="block",
t
}
const Ov={

}
;
function Mo(t){
t in Ov||(Ov[t]=!0,
console.warn(t))
}
function IR(t,
e,
n){
return new Promise(function(i,
r){
function s(){
switch(t.clientWaitSync(e,
t.SYNC_FLUSH_COMMANDS_BIT,
0)){
case t.WAIT_FAILED:r();
break;
case t.TIMEOUT_EXPIRED:setTimeout(s,
n);
break;
default:i()
}

}
setTimeout(s,
n)
}
)
}
const Fv=new He().set(.4123908,
.3575843,
.1804808,
.212639,
.7151687,
.0721923,
.0193308,
.1191948,
.9505322),
kv=new He().set(3.2409699,
-1.5373832,
-.4986108,
-.9692436,
1.8759675,
.0415551,
.0556301,
-.203977,
1.0569715);
function NR(){
const t={
enabled:!0,
workingColorSpace:Yo,
spaces:{

}
,
convert:function(r,
s,
o){
return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===at&&(r.r=ji(r.r),
r.g=ji(r.g),
r.b=ji(r.b)),
this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),
r.applyMatrix3(this.spaces[o].fromXYZ)),
this.spaces[o].transfer===at&&(r.r=wo(r.r),
r.g=wo(r.g),
r.b=wo(r.b))),
r
}
,
workingToColorSpace:function(r,
s){
return this.convert(r,
this.workingColorSpace,
s)
}
,
colorSpaceToWorking:function(r,
s){
return this.convert(r,
s,
this.workingColorSpace)
}
,
getPrimaries:function(r){
return this.spaces[r].primaries
}
,
getTransfer:function(r){
return r===xr?gu:this.spaces[r].transfer
}
,
getLuminanceCoefficients:function(r,
s=this.workingColorSpace){
return r.fromArray(this.spaces[s].luminanceCoefficients)
}
,
define:function(r){
Object.assign(this.spaces,
r)
}
,
_getMatrix:function(r,
s,
o){
return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)
}
,
_getDrawingBufferColorSpace:function(r){
return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace
}
,
_getUnpackColorSpace:function(r=this.workingColorSpace){
return this.spaces[r].workingColorSpaceConfig.unpackColorSpace
}
,
fromWorkingColorSpace:function(r,
s){
return Mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),
t.workingToColorSpace(r,
s)
}
,
toWorkingColorSpace:function(r,
s){
return Mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),
t.colorSpaceToWorking(r,
s)
}

}
,
e=[.64,
.33,
.3,
.6,
.15,
.06],
n=[.2126,
.7152,
.0722],
i=[.3127,
.329];
return t.define({
[Yo]:{
primaries:e,
whitePoint:i,
transfer:gu,
toXYZ:Fv,
fromXYZ:kv,
luminanceCoefficients:n,
workingColorSpaceConfig:{
unpackColorSpace:Cn
}
,
outputColorSpaceConfig:{
drawingBufferColorSpace:Cn
}

}
,
[Cn]:{
primaries:e,
whitePoint:i,
transfer:at,
toXYZ:Fv,
fromXYZ:kv,
luminanceCoefficients:n,
outputColorSpaceConfig:{
drawingBufferColorSpace:Cn
}

}

}
),
t
}
const et=NR();
function ji(t){
return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,
2.4)
}
function wo(t){
return t<.0031308?t*12.92:1.055*Math.pow(t,
.41666)-.055
}
let Us;
class UR{
static getDataURL(e,
n="image/png"){
if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;
let i;
if(e instanceof HTMLCanvasElement)i=e;
else{
Us===void 0&&(Us=_u("canvas")),
Us.width=e.width,
Us.height=e.height;
const r=Us.getContext("2d");
e instanceof ImageData?r.putImageData(e,
0,
0):r.drawImage(e,
0,
0,
e.width,
e.height),
i=Us
}
return i.toDataURL(n)
}
static sRGBToLinear(e){
if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){
const n=_u("canvas");
n.width=e.width,
n.height=e.height;
const i=n.getContext("2d");
i.drawImage(e,
0,
0,
e.width,
e.height);
const r=i.getImageData(0,
0,
e.width,
e.height),
s=r.data;
for(let o=0;
o<s.length;
o++)s[o]=ji(s[o]/255)*255;
return i.putImageData(r,
0,
0),
n
}
else if(e.data){
const n=e.data.slice(0);
for(let i=0;
i<n.length;
i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ji(n[i]/255)*255):n[i]=ji(n[i]);
return{
data:n,
width:e.width,
height:e.height
}

}
else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),
e
}

}
let OR=0;
class Rm{
constructor(e=null){
this.isSource=!0,
Object.defineProperty(this,
"id",
{
value:OR++
}
),
this.uuid=ta(),
this.data=e,
this.dataReady=!0,
this.version=0
}
getSize(e){
const n=this.data;
return n instanceof HTMLVideoElement?e.set(n.videoWidth,
n.videoHeight,
0):n instanceof VideoFrame?e.set(n.displayHeight,
n.displayWidth,
0):n!==null?e.set(n.width,
n.height,
n.depth||0):e.set(0,
0,
0),
e
}
set needsUpdate(e){
e===!0&&this.version++
}
toJSON(e){
const n=e===void 0||typeof e=="string";
if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];
const i={
uuid:this.uuid,
url:""
}
,
r=this.data;
if(r!==null){
let s;
if(Array.isArray(r)){
s=[];
for(let o=0,
a=r.length;
o<a;
o++)r[o].isDataTexture?s.push(kd(r[o].image)):s.push(kd(r[o]))
}
else s=kd(r);
i.url=s
}
return n||(e.images[this.uuid]=i),
i
}

}
function kd(t){
return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?UR.getDataURL(t):t.data?{
data:Array.from(t.data),
width:t.width,
height:t.height,
type:t.data.constructor.name
}
:(console.warn("THREE.Texture: Unable to serialize Texture."),
{

}
)
}
let FR=0;
const Bd=new z;
class xn extends Ds{
constructor(e=xn.DEFAULT_IMAGE,
n=xn.DEFAULT_MAPPING,
i=us,
r=us,
s=Ei,
o=ds,
a=si,
l=Ji,
c=xn.DEFAULT_ANISOTROPY,
d=xr){
super(),
this.isTexture=!0,
Object.defineProperty(this,
"id",
{
value:FR++
}
),
this.uuid=ta(),
this.name="",
this.source=new Rm(e),
this.mipmaps=[],
this.mapping=n,
this.channel=0,
this.wrapS=i,
this.wrapT=r,
this.magFilter=s,
this.minFilter=o,
this.anisotropy=c,
this.format=a,
this.internalFormat=null,
this.type=l,
this.offset=new Ve(0,
0),
this.repeat=new Ve(1,
1),
this.center=new Ve(0,
0),
this.rotation=0,
this.matrixAutoUpdate=!0,
this.matrix=new He,
this.generateMipmaps=!0,
this.premultiplyAlpha=!1,
this.flipY=!0,
this.unpackAlignment=4,
this.colorSpace=d,
this.userData={

}
,
this.updateRanges=[],
this.version=0,
this.onUpdate=null,
this.renderTarget=null,
this.isRenderTargetTexture=!1,
this.isArrayTexture=!!(e&&e.depth&&e.depth>1),
this.pmremVersion=0
}
get width(){
return this.source.getSize(Bd).x
}
get height(){
return this.source.getSize(Bd).y
}
get depth(){
return this.source.getSize(Bd).z
}
get image(){
return this.source.data
}
set image(e=null){
this.source.data=e
}
updateMatrix(){
this.matrix.setUvTransform(this.offset.x,
this.offset.y,
this.repeat.x,
this.repeat.y,
this.rotation,
this.center.x,
this.center.y)
}
addUpdateRange(e,
n){
this.updateRanges.push({
start:e,
count:n
}
)
}
clearUpdateRanges(){
this.updateRanges.length=0
}
clone(){
return new this.constructor().copy(this)
}
copy(e){
return this.name=e.name,
this.source=e.source,
this.mipmaps=e.mipmaps.slice(0),
this.mapping=e.mapping,
this.channel=e.channel,
this.wrapS=e.wrapS,
this.wrapT=e.wrapT,
this.magFilter=e.magFilter,
this.minFilter=e.minFilter,
this.anisotropy=e.anisotropy,
this.format=e.format,
this.internalFormat=e.internalFormat,
this.type=e.type,
this.offset.copy(e.offset),
this.repeat.copy(e.repeat),
this.center.copy(e.center),
this.rotation=e.rotation,
this.matrixAutoUpdate=e.matrixAutoUpdate,
this.matrix.copy(e.matrix),
this.generateMipmaps=e.generateMipmaps,
this.premultiplyAlpha=e.premultiplyAlpha,
this.flipY=e.flipY,
this.unpackAlignment=e.unpackAlignment,
this.colorSpace=e.colorSpace,
this.renderTarget=e.renderTarget,
this.isRenderTargetTexture=e.isRenderTargetTexture,
this.isArrayTexture=e.isArrayTexture,
this.userData=JSON.parse(JSON.stringify(e.userData)),
this.needsUpdate=!0,
this
}
setValues(e){
for(const n in e){
const i=e[n];
if(i===void 0){
console.warn(`THREE.Texture.setValues(): parameter '${
n
}
' has value of undefined.`);
continue
}
const r=this[n];
if(r===void 0){
console.warn(`THREE.Texture.setValues(): property '${
n
}
' does not exist.`);
continue
}
r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i
}

}
toJSON(e){
const n=e===void 0||typeof e=="string";
if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];
const i={
metadata:{
version:4.7,
type:"Texture",
generator:"Texture.toJSON"
}
,
uuid:this.uuid,
name:this.name,
image:this.source.toJSON(e).uuid,
mapping:this.mapping,
channel:this.channel,
repeat:[this.repeat.x,
this.repeat.y],
offset:[this.offset.x,
this.offset.y],
center:[this.center.x,
this.center.y],
rotation:this.rotation,
wrap:[this.wrapS,
this.wrapT],
format:this.format,
internalFormat:this.internalFormat,
type:this.type,
colorSpace:this.colorSpace,
minFilter:this.minFilter,
magFilter:this.magFilter,
anisotropy:this.anisotropy,
flipY:this.flipY,
generateMipmaps:this.generateMipmaps,
premultiplyAlpha:this.premultiplyAlpha,
unpackAlignment:this.unpackAlignment
}
;
return Object.keys(this.userData).length>0&&(i.userData=this.userData),
n||(e.textures[this.uuid]=i),
i
}
dispose(){
this.dispatchEvent({
type:"dispose"
}
)
}
transformUv(e){
if(this.mapping!==HS)return e;
if(e.applyMatrix3(this.matrix),
e.x<0||e.x>1)switch(this.wrapS){
case Rh:e.x=e.x-Math.floor(e.x);
break;
case us:e.x=e.x<0?0:1;
break;
case Ph:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);
break
}
if(e.y<0||e.y>1)switch(this.wrapT){
case Rh:e.y=e.y-Math.floor(e.y);
break;
case us:e.y=e.y<0?0:1;
break;
case Ph:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);
break
}
return this.flipY&&(e.y=1-e.y),
e
}
set needsUpdate(e){
e===!0&&(this.version++,
this.source.needsUpdate=!0)
}
set needsPMREMUpdate(e){
e===!0&&this.pmremVersion++
}

}
xn.DEFAULT_IMAGE=null;
xn.DEFAULT_MAPPING=HS;
xn.DEFAULT_ANISOTROPY=1;
class Pt{
constructor(e=0,
n=0,
i=0,
r=1){
Pt.prototype.isVector4=!0,
this.x=e,
this.y=n,
this.z=i,
this.w=r
}
get width(){
return this.z
}
set width(e){
this.z=e
}
get height(){
return this.w
}
set height(e){
this.w=e
}
set(e,
n,
i,
r){
return this.x=e,
this.y=n,
this.z=i,
this.w=r,
this
}
setScalar(e){
return this.x=e,
this.y=e,
this.z=e,
this.w=e,
this
}
setX(e){
return this.x=e,
this
}
setY(e){
return this.y=e,
this
}
setZ(e){
return this.z=e,
this
}
setW(e){
return this.w=e,
this
}
setComponent(e,
n){
switch(e){
case 0:this.x=n;
break;
case 1:this.y=n;
break;
case 2:this.z=n;
break;
case 3:this.w=n;
break;
default:throw new Error("index is out of range: "+e)
}
return this
}
getComponent(e){
switch(e){
case 0:return this.x;
case 1:return this.y;
case 2:return this.z;
case 3:return this.w;
default:throw new Error("index is out of range: "+e)
}

}
clone(){
return new this.constructor(this.x,
this.y,
this.z,
this.w)
}
copy(e){
return this.x=e.x,
this.y=e.y,
this.z=e.z,
this.w=e.w!==void 0?e.w:1,
this
}
add(e){
return this.x+=e.x,
this.y+=e.y,
this.z+=e.z,
this.w+=e.w,
this
}
addScalar(e){
return this.x+=e,
this.y+=e,
this.z+=e,
this.w+=e,
this
}
addVectors(e,
n){
return this.x=e.x+n.x,
this.y=e.y+n.y,
this.z=e.z+n.z,
this.w=e.w+n.w,
this
}
addScaledVector(e,
n){
return this.x+=e.x*n,
this.y+=e.y*n,
this.z+=e.z*n,
this.w+=e.w*n,
this
}
sub(e){
return this.x-=e.x,
this.y-=e.y,
this.z-=e.z,
this.w-=e.w,
this
}
subScalar(e){
return this.x-=e,
this.y-=e,
this.z-=e,
this.w-=e,
this
}
subVectors(e,
n){
return this.x=e.x-n.x,
this.y=e.y-n.y,
this.z=e.z-n.z,
this.w=e.w-n.w,
this
}
multiply(e){
return this.x*=e.x,
this.y*=e.y,
this.z*=e.z,
this.w*=e.w,
this
}
multiplyScalar(e){
return this.x*=e,
this.y*=e,
this.z*=e,
this.w*=e,
this
}
applyMatrix4(e){
const n=this.x,
i=this.y,
r=this.z,
s=this.w,
o=e.elements;
return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,
this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,
this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,
this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,
this
}
divide(e){
return this.x/=e.x,
this.y/=e.y,
this.z/=e.z,
this.w/=e.w,
this
}
divideScalar(e){
return this.multiplyScalar(1/e)
}
setAxisAngleFromQuaternion(e){
this.w=2*Math.acos(e.w);
const n=Math.sqrt(1-e.w*e.w);
return n<1e-4?(this.x=1,
this.y=0,
this.z=0):(this.x=e.x/n,
this.y=e.y/n,
this.z=e.z/n),
this
}
setAxisAngleFromRotationMatrix(e){
let n,
i,
r,
s;
const l=e.elements,
c=l[0],
d=l[4],
f=l[8],
h=l[1],
m=l[5],
_=l[9],
g=l[2],
p=l[6],
u=l[10];
if(Math.abs(d-h)<.01&&Math.abs(f-g)<.01&&Math.abs(_-p)<.01){
if(Math.abs(d+h)<.1&&Math.abs(f+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,
0,
0,
0),
this;
n=Math.PI;
const v=(c+1)/2,
x=(m+1)/2,
E=(u+1)/2,
A=(d+h)/4,
T=(f+g)/4,
C=(_+p)/4;
return v>x&&v>E?v<.01?(i=0,
r=.707106781,
s=.707106781):(i=Math.sqrt(v),
r=A/i,
s=T/i):x>E?x<.01?(i=.707106781,
r=0,
s=.707106781):(r=Math.sqrt(x),
i=A/r,
s=C/r):E<.01?(i=.707106781,
r=.707106781,
s=0):(s=Math.sqrt(E),
i=T/s,
r=C/s),
this.set(i,
r,
s,
n),
this
}
let y=Math.sqrt((p-_)*(p-_)+(f-g)*(f-g)+(h-d)*(h-d));
return Math.abs(y)<.001&&(y=1),
this.x=(p-_)/y,
this.y=(f-g)/y,
this.z=(h-d)/y,
this.w=Math.acos((c+m+u-1)/2),
this
}
setFromMatrixPosition(e){
const n=e.elements;
return this.x=n[12],
this.y=n[13],
this.z=n[14],
this.w=n[15],
this
}
min(e){
return this.x=Math.min(this.x,
e.x),
this.y=Math.min(this.y,
e.y),
this.z=Math.min(this.z,
e.z),
this.w=Math.min(this.w,
e.w),
this
}
max(e){
return this.x=Math.max(this.x,
e.x),
this.y=Math.max(this.y,
e.y),
this.z=Math.max(this.z,
e.z),
this.w=Math.max(this.w,
e.w),
this
}
clamp(e,
n){
return this.x=Ye(this.x,
e.x,
n.x),
this.y=Ye(this.y,
e.y,
n.y),
this.z=Ye(this.z,
e.z,
n.z),
this.w=Ye(this.w,
e.w,
n.w),
this
}
clampScalar(e,
n){
return this.x=Ye(this.x,
e,
n),
this.y=Ye(this.y,
e,
n),
this.z=Ye(this.z,
e,
n),
this.w=Ye(this.w,
e,
n),
this
}
clampLength(e,
n){
const i=this.length();
return this.divideScalar(i||1).multiplyScalar(Ye(i,
e,
n))
}
floor(){
return this.x=Math.floor(this.x),
this.y=Math.floor(this.y),
this.z=Math.floor(this.z),
this.w=Math.floor(this.w),
this
}
ceil(){
return this.x=Math.ceil(this.x),
this.y=Math.ceil(this.y),
this.z=Math.ceil(this.z),
this.w=Math.ceil(this.w),
this
}
round(){
return this.x=Math.round(this.x),
this.y=Math.round(this.y),
this.z=Math.round(this.z),
this.w=Math.round(this.w),
this
}
roundToZero(){
return this.x=Math.trunc(this.x),
this.y=Math.trunc(this.y),
this.z=Math.trunc(this.z),
this.w=Math.trunc(this.w),
this
}
negate(){
return this.x=-this.x,
this.y=-this.y,
this.z=-this.z,
this.w=-this.w,
this
}
dot(e){
return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w
}
lengthSq(){
return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w
}
length(){
return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)
}
manhattanLength(){
return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)
}
normalize(){
return this.divideScalar(this.length()||1)
}
setLength(e){
return this.normalize().multiplyScalar(e)
}
lerp(e,
n){
return this.x+=(e.x-this.x)*n,
this.y+=(e.y-this.y)*n,
this.z+=(e.z-this.z)*n,
this.w+=(e.w-this.w)*n,
this
}
lerpVectors(e,
n,
i){
return this.x=e.x+(n.x-e.x)*i,
this.y=e.y+(n.y-e.y)*i,
this.z=e.z+(n.z-e.z)*i,
this.w=e.w+(n.w-e.w)*i,
this
}
equals(e){
return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w
}
fromArray(e,
n=0){
return this.x=e[n],
this.y=e[n+1],
this.z=e[n+2],
this.w=e[n+3],
this
}
toArray(e=[],
n=0){
return e[n]=this.x,
e[n+1]=this.y,
e[n+2]=this.z,
e[n+3]=this.w,
e
}
fromBufferAttribute(e,
n){
return this.x=e.getX(n),
this.y=e.getY(n),
this.z=e.getZ(n),
this.w=e.getW(n),
this
}
random(){
return this.x=Math.random(),
this.y=Math.random(),
this.z=Math.random(),
this.w=Math.random(),
this
}
*[Symbol.iterator](){
yield this.x,
yield this.y,
yield this.z,
yield this.w
}

}
class kR extends Ds{
constructor(e=1,
n=1,
i={

}
){
super(),
i=Object.assign({
generateMipmaps:!1,
internalFormat:null,
minFilter:Ei,
depthBuffer:!0,
stencilBuffer:!1,
resolveDepthBuffer:!0,
resolveStencilBuffer:!0,
depthTexture:null,
samples:0,
count:1,
depth:1,
multiview:!1
}
,
i),
this.isRenderTarget=!0,
this.width=e,
this.height=n,
this.depth=i.depth,
this.scissor=new Pt(0,
0,
e,
n),
this.scissorTest=!1,
this.viewport=new Pt(0,
0,
e,
n);
const r={
width:e,
height:n,
depth:i.depth
}
,
s=new xn(r);
this.textures=[];
const o=i.count;
for(let a=0;
a<o;
a++)this.textures[a]=s.clone(),
this.textures[a].isRenderTargetTexture=!0,
this.textures[a].renderTarget=this;
this._setTextureOptions(i),
this.depthBuffer=i.depthBuffer,
this.stencilBuffer=i.stencilBuffer,
this.resolveDepthBuffer=i.resolveDepthBuffer,
this.resolveStencilBuffer=i.resolveStencilBuffer,
this._depthTexture=null,
this.depthTexture=i.depthTexture,
this.samples=i.samples,
this.multiview=i.multiview
}
_setTextureOptions(e={

}
){
const n={
minFilter:Ei,
generateMipmaps:!1,
flipY:!1,
internalFormat:null
}
;
e.mapping!==void 0&&(n.mapping=e.mapping),
e.wrapS!==void 0&&(n.wrapS=e.wrapS),
e.wrapT!==void 0&&(n.wrapT=e.wrapT),
e.wrapR!==void 0&&(n.wrapR=e.wrapR),
e.magFilter!==void 0&&(n.magFilter=e.magFilter),
e.minFilter!==void 0&&(n.minFilter=e.minFilter),
e.format!==void 0&&(n.format=e.format),
e.type!==void 0&&(n.type=e.type),
e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),
e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),
e.flipY!==void 0&&(n.flipY=e.flipY),
e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),
e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);
for(let i=0;
i<this.textures.length;
i++)this.textures[i].setValues(n)
}
get texture(){
return this.textures[0]
}
set texture(e){
this.textures[0]=e
}
set depthTexture(e){
this._depthTexture!==null&&(this._depthTexture.renderTarget=null),
e!==null&&(e.renderTarget=this),
this._depthTexture=e
}
get depthTexture(){
return this._depthTexture
}
setSize(e,
n,
i=1){
if(this.width!==e||this.height!==n||this.depth!==i){
this.width=e,
this.height=n,
this.depth=i;
for(let r=0,
s=this.textures.length;
r<s;
r++)this.textures[r].image.width=e,
this.textures[r].image.height=n,
this.textures[r].image.depth=i,
this.textures[r].isArrayTexture=this.textures[r].image.depth>1;
this.dispose()
}
this.viewport.set(0,
0,
e,
n),
this.scissor.set(0,
0,
e,
n)
}
clone(){
return new this.constructor().copy(this)
}
copy(e){
this.width=e.width,
this.height=e.height,
this.depth=e.depth,
this.scissor.copy(e.scissor),
this.scissorTest=e.scissorTest,
this.viewport.copy(e.viewport),
this.textures.length=0;
for(let n=0,
i=e.textures.length;
n<i;
n++){
this.textures[n]=e.textures[n].clone(),
this.textures[n].isRenderTargetTexture=!0,
this.textures[n].renderTarget=this;
const r=Object.assign({

}
,
e.textures[n].image);
this.textures[n].source=new Rm(r)
}
return this.depthBuffer=e.depthBuffer,
this.stencilBuffer=e.stencilBuffer,
this.resolveDepthBuffer=e.resolveDepthBuffer,
this.resolveStencilBuffer=e.resolveStencilBuffer,
e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),
this.samples=e.samples,
this
}
dispose(){
this.dispatchEvent({
type:"dispose"
}
)
}

}
class bs extends kR{
constructor(e=1,
n=1,
i={

}
){
super(e,
n,
i),
this.isWebGLRenderTarget=!0
}

}
class QS extends xn{
constructor(e=null,
n=1,
i=1,
r=1){
super(null),
this.isDataArrayTexture=!0,
this.image={
data:e,
width:n,
height:i,
depth:r
}
,
this.magFilter=li,
this.minFilter=li,
this.wrapR=us,
this.generateMipmaps=!1,
this.flipY=!1,
this.unpackAlignment=1,
this.layerUpdates=new Set
}
addLayerUpdate(e){
this.layerUpdates.add(e)
}
clearLayerUpdates(){
this.layerUpdates.clear()
}

}
class BR extends xn{
constructor(e=null,
n=1,
i=1,
r=1){
super(null),
this.isData3DTexture=!0,
this.image={
data:e,
width:n,
height:i,
depth:r
}
,
this.magFilter=li,
this.minFilter=li,
this.wrapR=us,
this.generateMipmaps=!1,
this.flipY=!1,
this.unpackAlignment=1
}

}
class na{
constructor(e=new z(1/0,
1/0,
1/0),
n=new z(-1/0,
-1/0,
-1/0)){
this.isBox3=!0,
this.min=e,
this.max=n
}
set(e,
n){
return this.min.copy(e),
this.max.copy(n),
this
}
setFromArray(e){
this.makeEmpty();
for(let n=0,
i=e.length;
n<i;
n+=3)this.expandByPoint(Kn.fromArray(e,
n));
return this
}
setFromBufferAttribute(e){
this.makeEmpty();
for(let n=0,
i=e.count;
n<i;
n++)this.expandByPoint(Kn.fromBufferAttribute(e,
n));
return this
}
setFromPoints(e){
this.makeEmpty();
for(let n=0,
i=e.length;
n<i;
n++)this.expandByPoint(e[n]);
return this
}
setFromCenterAndSize(e,
n){
const i=Kn.copy(n).multiplyScalar(.5);
return this.min.copy(e).sub(i),
this.max.copy(e).add(i),
this
}
setFromObject(e,
n=!1){
return this.makeEmpty(),
this.expandByObject(e,
n)
}
clone(){
return new this.constructor().copy(this)
}
copy(e){
return this.min.copy(e.min),
this.max.copy(e.max),
this
}
makeEmpty(){
return this.min.x=this.min.y=this.min.z=1/0,
this.max.x=this.max.y=this.max.z=-1/0,
this
}
isEmpty(){
return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z
}
getCenter(e){
return this.isEmpty()?e.set(0,
0,
0):e.addVectors(this.min,
this.max).multiplyScalar(.5)
}
getSize(e){
return this.isEmpty()?e.set(0,
0,
0):e.subVectors(this.max,
this.min)
}
expandByPoint(e){
return this.min.min(e),
this.max.max(e),
this
}
expandByVector(e){
return this.min.sub(e),
this.max.add(e),
this
}
expandByScalar(e){
return this.min.addScalar(-e),
this.max.addScalar(e),
this
}
expandByObject(e,
n=!1){
e.updateWorldMatrix(!1,
!1);
const i=e.geometry;
if(i!==void 0){
const s=i.getAttribute("position");
if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,
a=s.count;
o<a;
o++)e.isMesh===!0?e.getVertexPosition(o,
Kn):Kn.fromBufferAttribute(s,
o),
Kn.applyMatrix4(e.matrixWorld),
this.expandByPoint(Kn);
else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),
$l.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),
$l.copy(i.boundingBox)),
$l.applyMatrix4(e.matrixWorld),
this.union($l)
}
const r=e.children;
for(let s=0,
o=r.length;
s<o;
s++)this.expandByObject(r[s],
n);
return this
}
containsPoint(e){
return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z
}
containsBox(e){
return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z
}
getParameter(e,
n){
return n.set((e.x-this.min.x)/(this.max.x-this.min.x),
(e.y-this.min.y)/(this.max.y-this.min.y),
(e.z-this.min.z)/(this.max.z-this.min.z))
}
intersectsBox(e){
return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z
}
intersectsSphere(e){
return this.clampPoint(e.center,
Kn),
Kn.distanceToSquared(e.center)<=e.radius*e.radius
}
intersectsPlane(e){
let n,
i;
return e.normal.x>0?(n=e.normal.x*this.min.x,
i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,
i=e.normal.x*this.min.x),
e.normal.y>0?(n+=e.normal.y*this.min.y,
i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,
i+=e.normal.y*this.min.y),
e.normal.z>0?(n+=e.normal.z*this.min.z,
i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,
i+=e.normal.z*this.min.z),
n<=-e.constant&&i>=-e.constant
}
intersectsTriangle(e){
if(this.isEmpty())return!1;
this.getCenter(ga),
Kl.subVectors(this.max,
ga),
Os.subVectors(e.a,
ga),
Fs.subVectors(e.b,
ga),
ks.subVectors(e.c,
ga),
or.subVectors(Fs,
Os),
ar.subVectors(ks,
Fs),
Kr.subVectors(Os,
ks);
let n=[0,
-or.z,
or.y,
0,
-ar.z,
ar.y,
0,
-Kr.z,
Kr.y,
or.z,
0,
-or.x,
ar.z,
0,
-ar.x,
Kr.z,
0,
-Kr.x,
-or.y,
or.x,
0,
-ar.y,
ar.x,
0,
-Kr.y,
Kr.x,
0];
return!zd(n,
Os,
Fs,
ks,
Kl)||(n=[1,
0,
0,
0,
1,
0,
0,
0,
1],
!zd(n,
Os,
Fs,
ks,
Kl))?!1:(Zl.crossVectors(or,
ar),
n=[Zl.x,
Zl.y,
Zl.z],
zd(n,
Os,
Fs,
ks,
Kl))
}
clampPoint(e,
n){
return n.copy(e).clamp(this.min,
this.max)
}
distanceToPoint(e){
return this.clampPoint(e,
Kn).distanceTo(e)
}
getBoundingSphere(e){
return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),
e.radius=this.getSize(Kn).length()*.5),
e
}
intersect(e){
return this.min.max(e.min),
this.max.min(e.max),
this.isEmpty()&&this.makeEmpty(),
this
}
union(e){
return this.min.min(e.min),
this.max.max(e.max),
this
}
applyMatrix4(e){
return this.isEmpty()?this:(Li[0].set(this.min.x,
this.min.y,
this.min.z).applyMatrix4(e),
Li[1].set(this.min.x,
this.min.y,
this.max.z).applyMatrix4(e),
Li[2].set(this.min.x,
this.max.y,
this.min.z).applyMatrix4(e),
Li[3].set(this.min.x,
this.max.y,
this.max.z).applyMatrix4(e),
Li[4].set(this.max.x,
this.min.y,
this.min.z).applyMatrix4(e),
Li[5].set(this.max.x,
this.min.y,
this.max.z).applyMatrix4(e),
Li[6].set(this.max.x,
this.max.y,
this.min.z).applyMatrix4(e),
Li[7].set(this.max.x,
this.max.y,
this.max.z).applyMatrix4(e),
this.setFromPoints(Li),
this)
}
translate(e){
return this.min.add(e),
this.max.add(e),
this
}
equals(e){
return e.min.equals(this.min)&&e.max.equals(this.max)
}
toJSON(){
return{
min:this.min.toArray(),
max:this.max.toArray()
}

}
fromJSON(e){
return this.min.fromArray(e.min),
this.max.fromArray(e.max),
this
}

}
const Li=[new z,
new z,
new z,
new z,
new z,
new z,
new z,
new z],
Kn=new z,
$l=new na,
Os=new z,
Fs=new z,
ks=new z,
or=new z,
ar=new z,
Kr=new z,
ga=new z,
Kl=new z,
Zl=new z,
Zr=new z;
function zd(t,
e,
n,
i,
r){
for(let s=0,
o=t.length-3;
s<=o;
s+=3){
Zr.fromArray(t,
s);
const a=r.x*Math.abs(Zr.x)+r.y*Math.abs(Zr.y)+r.z*Math.abs(Zr.z),
l=e.dot(Zr),
c=n.dot(Zr),
d=i.dot(Zr);
if(Math.max(-Math.max(l,
c,
d),
Math.min(l,
c,
d))>a)return!1
}
return!0
}
const zR=new na,
va=new z,
Hd=new z;
class Sl{
constructor(e=new z,
n=-1){
this.isSphere=!0,
this.center=e,
this.radius=n
}
set(e,
n){
return this.center.copy(e),
this.radius=n,
this
}
setFromPoints(e,
n){
const i=this.center;
n!==void 0?i.copy(n):zR.setFromPoints(e).getCenter(i);
let r=0;
for(let s=0,
o=e.length;
s<o;
s++)r=Math.max(r,
i.distanceToSquared(e[s]));
return this.radius=Math.sqrt(r),
this
}
copy(e){
return this.center.copy(e.center),
this.radius=e.radius,
this
}
isEmpty(){
return this.radius<0
}
makeEmpty(){
return this.center.set(0,
0,
0),
this.radius=-1,
this
}
containsPoint(e){
return e.distanceToSquared(this.center)<=this.radius*this.radius
}
distanceToPoint(e){
return e.distanceTo(this.center)-this.radius
}
intersectsSphere(e){
const n=this.radius+e.radius;
return e.center.distanceToSquared(this.center)<=n*n
}
intersectsBox(e){
return e.intersectsSphere(this)
}
intersectsPlane(e){
return Math.abs(e.distanceToPoint(this.center))<=this.radius
}
clampPoint(e,
n){
const i=this.center.distanceToSquared(e);
return n.copy(e),
i>this.radius*this.radius&&(n.sub(this.center).normalize(),
n.multiplyScalar(this.radius).add(this.center)),
n
}
getBoundingBox(e){
return this.isEmpty()?(e.makeEmpty(),
e):(e.set(this.center,
this.center),
e.expandByScalar(this.radius),
e)
}
applyMatrix4(e){
return this.center.applyMatrix4(e),
this.radius=this.radius*e.getMaxScaleOnAxis(),
this
}
translate(e){
return this.center.add(e),
this
}
expandByPoint(e){
if(this.isEmpty())return this.center.copy(e),
this.radius=0,
this;
va.subVectors(e,
this.center);
const n=va.lengthSq();
if(n>this.radius*this.radius){
const i=Math.sqrt(n),
r=(i-this.radius)*.5;
this.center.addScaledVector(va,
r/i),
this.radius+=r
}
return this
}
union(e){
return e.isEmpty()?this:this.isEmpty()?(this.copy(e),
this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,
e.radius):(Hd.subVectors(e.center,
this.center).setLength(e.radius),
this.expandByPoint(va.copy(e.center).add(Hd)),
this.expandByPoint(va.copy(e.center).sub(Hd))),
this)
}
equals(e){
return e.center.equals(this.center)&&e.radius===this.radius
}
clone(){
return new this.constructor().copy(this)
}
toJSON(){
return{
radius:this.radius,
center:this.center.toArray()
}

}
fromJSON(e){
return this.radius=e.radius,
this.center.fromArray(e.center),
this
}

}
const Ii=new z,
Vd=new z,
Ql=new z,
lr=new z,
Gd=new z,
Jl=new z,
Wd=new z;
class El{
constructor(e=new z,
n=new z(0,
0,
-1)){
this.origin=e,
this.direction=n
}
set(e,
n){
return this.origin.copy(e),
this.direction.copy(n),
this
}
copy(e){
return this.origin.copy(e.origin),
this.direction.copy(e.direction),
this
}
at(e,
n){
return n.copy(this.origin).addScaledVector(this.direction,
e)
}
lookAt(e){
return this.direction.copy(e).sub(this.origin).normalize(),
this
}
recast(e){
return this.origin.copy(this.at(e,
Ii)),
this
}
closestPointToPoint(e,
n){
n.subVectors(e,
this.origin);
const i=n.dot(this.direction);
return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,
i)
}
distanceToPoint(e){
return Math.sqrt(this.distanceSqToPoint(e))
}
distanceSqToPoint(e){
const n=Ii.subVectors(e,
this.origin).dot(this.direction);
return n<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,
n),
Ii.distanceToSquared(e))
}
distanceSqToSegment(e,
n,
i,
r){
Vd.copy(e).add(n).multiplyScalar(.5),
Ql.copy(n).sub(e).normalize(),
lr.copy(this.origin).sub(Vd);
const s=e.distanceTo(n)*.5,
o=-this.direction.dot(Ql),
a=lr.dot(this.direction),
l=-lr.dot(Ql),
c=lr.lengthSq(),
d=Math.abs(1-o*o);
let f,
h,
m,
_;
if(d>0)if(f=o*l-a,
h=o*a-l,
_=s*d,
f>=0)if(h>=-_)if(h<=_){
const g=1/d;
f*=g,
h*=g,
m=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c
}
else h=s,
f=Math.max(0,
-(o*h+a)),
m=-f*f+h*(h+2*l)+c;
else h=-s,
f=Math.max(0,
-(o*h+a)),
m=-f*f+h*(h+2*l)+c;
else h<=-_?(f=Math.max(0,
-(-o*s+a)),
h=f>0?-s:Math.min(Math.max(-s,
-l),
s),
m=-f*f+h*(h+2*l)+c):h<=_?(f=0,
h=Math.min(Math.max(-s,
-l),
s),
m=h*(h+2*l)+c):(f=Math.max(0,
-(o*s+a)),
h=f>0?s:Math.min(Math.max(-s,
-l),
s),
m=-f*f+h*(h+2*l)+c);
else h=o>0?-s:s,
f=Math.max(0,
-(o*h+a)),
m=-f*f+h*(h+2*l)+c;
return i&&i.copy(this.origin).addScaledVector(this.direction,
f),
r&&r.copy(Vd).addScaledVector(Ql,
h),
m
}
intersectSphere(e,
n){
Ii.subVectors(e.center,
this.origin);
const i=Ii.dot(this.direction),
r=Ii.dot(Ii)-i*i,
s=e.radius*e.radius;
if(r>s)return null;
const o=Math.sqrt(s-r),
a=i-o,
l=i+o;
return l<0?null:a<0?this.at(l,
n):this.at(a,
n)
}
intersectsSphere(e){
return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius
}
distanceToPlane(e){
const n=e.normal.dot(this.direction);
if(n===0)return e.distanceToPoint(this.origin)===0?0:null;
const i=-(this.origin.dot(e.normal)+e.constant)/n;
return i>=0?i:null
}
intersectPlane(e,
n){
const i=this.distanceToPlane(e);
return i===null?null:this.at(i,
n)
}
intersectsPlane(e){
const n=e.distanceToPoint(this.origin);
return n===0||e.normal.dot(this.direction)*n<0
}
intersectBox(e,
n){
let i,
r,
s,
o,
a,
l;
const c=1/this.direction.x,
d=1/this.direction.y,
f=1/this.direction.z,
h=this.origin;
return c>=0?(i=(e.min.x-h.x)*c,
r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,
r=(e.min.x-h.x)*c),
d>=0?(s=(e.min.y-h.y)*d,
o=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,
o=(e.min.y-h.y)*d),
i>o||s>r||((s>i||isNaN(i))&&(i=s),
(o<r||isNaN(r))&&(r=o),
f>=0?(a=(e.min.z-h.z)*f,
l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,
l=(e.min.z-h.z)*f),
i>l||a>r)||((a>i||i!==i)&&(i=a),
(l<r||r!==r)&&(r=l),
r<0)?null:this.at(i>=0?i:r,
n)
}
intersectsBox(e){
return this.intersectBox(e,
Ii)!==null
}
intersectTriangle(e,
n,
i,
r,
s){
Gd.subVectors(n,
e),
Jl.subVectors(i,
e),
Wd.crossVectors(Gd,
Jl);
let o=this.direction.dot(Wd),
a;
if(o>0){
if(r)return null;
a=1
}
else if(o<0)a=-1,
o=-o;
else return null;
lr.subVectors(this.origin,
e);
const l=a*this.direction.dot(Jl.crossVectors(lr,
Jl));
if(l<0)return null;
const c=a*this.direction.dot(Gd.cross(lr));
if(c<0||l+c>o)return null;
const d=-a*lr.dot(Wd);
return d<0?null:this.at(d/o,
s)
}
applyMatrix4(e){
return this.origin.applyMatrix4(e),
this.direction.transformDirection(e),
this
}
equals(e){
return e.origin.equals(this.origin)&&e.direction.equals(this.direction)
}
clone(){
return new this.constructor().copy(this)
}

}
class yt{
constructor(e,
n,
i,
r,
s,
o,
a,
l,
c,
d,
f,
h,
m,
_,
g,
p){
yt.prototype.isMatrix4=!0,
this.elements=[1,
0,
0,
0,
0,
1,
0,
0,
0,
0,
1,
0,
0,
0,
0,
1],
e!==void 0&&this.set(e,
n,
i,
r,
s,
o,
a,
l,
c,
d,
f,
h,
m,
_,
g,
p)
}
set(e,
n,
i,
r,
s,
o,
a,
l,
c,
d,
f,
h,
m,
_,
g,
p){
const u=this.elements;
return u[0]=e,
u[4]=n,
u[8]=i,
u[12]=r,
u[1]=s,
u[5]=o,
u[9]=a,
u[13]=l,
u[2]=c,
u[6]=d,
u[10]=f,
u[14]=h,
u[3]=m,
u[7]=_,
u[11]=g,
u[15]=p,
this
}
identity(){
return this.set(1,
0,
0,
0,
0,
1,
0,
0,
0,
0,
1,
0,
0,
0,
0,
1),
this
}
clone(){
return new yt().fromArray(this.elements)
}
copy(e){
const n=this.elements,
i=e.elements;
return n[0]=i[0],
n[1]=i[1],
n[2]=i[2],
n[3]=i[3],
n[4]=i[4],
n[5]=i[5],
n[6]=i[6],
n[7]=i[7],
n[8]=i[8],
n[9]=i[9],
n[10]=i[10],
n[11]=i[11],
n[12]=i[12],
n[13]=i[13],
n[14]=i[14],
n[15]=i[15],
this
}
copyPosition(e){
const n=this.elements,
i=e.elements;
return n[12]=i[12],
n[13]=i[13],
n[14]=i[14],
this
}
setFromMatrix3(e){
const n=e.elements;
return this.set(n[0],
n[3],
n[6],
0,
n[1],
n[4],
n[7],
0,
n[2],
n[5],
n[8],
0,
0,
0,
0,
1),
this
}
extractBasis(e,
n,
i){
return e.setFromMatrixColumn(this,
0),
n.setFromMatrixColumn(this,
1),
i.setFromMatrixColumn(this,
2),
this
}
makeBasis(e,
n,
i){
return this.set(e.x,
n.x,
i.x,
0,
e.y,
n.y,
i.y,
0,
e.z,
n.z,
i.z,
0,
0,
0,
0,
1),
this
}
extractRotation(e){
const n=this.elements,
i=e.elements,
r=1/Bs.setFromMatrixColumn(e,
0).length(),
s=1/Bs.setFromMatrixColumn(e,
1).length(),
o=1/Bs.setFromMatrixColumn(e,
2).length();
return n[0]=i[0]*r,
n[1]=i[1]*r,
n[2]=i[2]*r,
n[3]=0,
n[4]=i[4]*s,
n[5]=i[5]*s,
n[6]=i[6]*s,
n[7]=0,
n[8]=i[8]*o,
n[9]=i[9]*o,
n[10]=i[10]*o,
n[11]=0,
n[12]=0,
n[13]=0,
n[14]=0,
n[15]=1,
this
}
makeRotationFromEuler(e){
const n=this.elements,
i=e.x,
r=e.y,
s=e.z,
o=Math.cos(i),
a=Math.sin(i),
l=Math.cos(r),
c=Math.sin(r),
d=Math.cos(s),
f=Math.sin(s);
if(e.order==="XYZ"){
const h=o*d,
m=o*f,
_=a*d,
g=a*f;
n[0]=l*d,
n[4]=-l*f,
n[8]=c,
n[1]=m+_*c,
n[5]=h-g*c,
n[9]=-a*l,
n[2]=g-h*c,
n[6]=_+m*c,
n[10]=o*l
}
else if(e.order==="YXZ"){
const h=l*d,
m=l*f,
_=c*d,
g=c*f;
n[0]=h+g*a,
n[4]=_*a-m,
n[8]=o*c,
n[1]=o*f,
n[5]=o*d,
n[9]=-a,
n[2]=m*a-_,
n[6]=g+h*a,
n[10]=o*l
}
else if(e.order==="ZXY"){
const h=l*d,
m=l*f,
_=c*d,
g=c*f;
n[0]=h-g*a,
n[4]=-o*f,
n[8]=_+m*a,
n[1]=m+_*a,
n[5]=o*d,
n[9]=g-h*a,
n[2]=-o*c,
n[6]=a,
n[10]=o*l
}
else if(e.order==="ZYX"){
const h=o*d,
m=o*f,
_=a*d,
g=a*f;
n[0]=l*d,
n[4]=_*c-m,
n[8]=h*c+g,
n[1]=l*f,
n[5]=g*c+h,
n[9]=m*c-_,
n[2]=-c,
n[6]=a*l,
n[10]=o*l
}
else if(e.order==="YZX"){
const h=o*l,
m=o*c,
_=a*l,
g=a*c;
n[0]=l*d,
n[4]=g-h*f,
n[8]=_*f+m,
n[1]=f,
n[5]=o*d,
n[9]=-a*d,
n[2]=-c*d,
n[6]=m*f+_,
n[10]=h-g*f
}
else if(e.order==="XZY"){
const h=o*l,
m=o*c,
_=a*l,
g=a*c;
n[0]=l*d,
n[4]=-f,
n[8]=c*d,
n[1]=h*f+g,
n[5]=o*d,
n[9]=m*f-_,
n[2]=_*f-m,
n[6]=a*d,
n[10]=g*f+h
}
return n[3]=0,
n[7]=0,
n[11]=0,
n[12]=0,
n[13]=0,
n[14]=0,
n[15]=1,
this
}
makeRotationFromQuaternion(e){
return this.compose(HR,
e,
VR)
}
lookAt(e,
n,
i){
const r=this.elements;
return wn.subVectors(e,
n),
wn.lengthSq()===0&&(wn.z=1),
wn.normalize(),
cr.crossVectors(i,
wn),
cr.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,
wn.normalize(),
cr.crossVectors(i,
wn)),
cr.normalize(),
ec.crossVectors(wn,
cr),
r[0]=cr.x,
r[4]=ec.x,
r[8]=wn.x,
r[1]=cr.y,
r[5]=ec.y,
r[9]=wn.y,
r[2]=cr.z,
r[6]=ec.z,
r[10]=wn.z,
this
}
multiply(e){
return this.multiplyMatrices(this,
e)
}
premultiply(e){
return this.multiplyMatrices(e,
this)
}
multiplyMatrices(e,
n){
const i=e.elements,
r=n.elements,
s=this.elements,
o=i[0],
a=i[4],
l=i[8],
c=i[12],
d=i[1],
f=i[5],
h=i[9],
m=i[13],
_=i[2],
g=i[6],
p=i[10],
u=i[14],
y=i[3],
v=i[7],
x=i[11],
E=i[15],
A=r[0],
T=r[4],
C=r[8],
w=r[12],
S=r[1],
R=r[5],
N=r[9],
k=r[13],
U=r[2],
W=r[6],
H=r[10],
Y=r[14],
D=r[3],
G=r[7],
$=r[11],
te=r[15];
return s[0]=o*A+a*S+l*U+c*D,
s[4]=o*T+a*R+l*W+c*G,
s[8]=o*C+a*N+l*H+c*$,
s[12]=o*w+a*k+l*Y+c*te,
s[1]=d*A+f*S+h*U+m*D,
s[5]=d*T+f*R+h*W+m*G,
s[9]=d*C+f*N+h*H+m*$,
s[13]=d*w+f*k+h*Y+m*te,
s[2]=_*A+g*S+p*U+u*D,
s[6]=_*T+g*R+p*W+u*G,
s[10]=_*C+g*N+p*H+u*$,
s[14]=_*w+g*k+p*Y+u*te,
s[3]=y*A+v*S+x*U+E*D,
s[7]=y*T+v*R+x*W+E*G,
s[11]=y*C+v*N+x*H+E*$,
s[15]=y*w+v*k+x*Y+E*te,
this
}
multiplyScalar(e){
const n=this.elements;
return n[0]*=e,
n[4]*=e,
n[8]*=e,
n[12]*=e,
n[1]*=e,
n[5]*=e,
n[9]*=e,
n[13]*=e,
n[2]*=e,
n[6]*=e,
n[10]*=e,
n[14]*=e,
n[3]*=e,
n[7]*=e,
n[11]*=e,
n[15]*=e,
this
}
determinant(){
const e=this.elements,
n=e[0],
i=e[4],
r=e[8],
s=e[12],
o=e[1],
a=e[5],
l=e[9],
c=e[13],
d=e[2],
f=e[6],
h=e[10],
m=e[14],
_=e[3],
g=e[7],
p=e[11],
u=e[15];
return _*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*m-i*l*m)+g*(+n*l*m-n*c*h+s*o*h-r*o*m+r*c*d-s*l*d)+p*(+n*c*f-n*a*m-s*o*f+i*o*m+s*a*d-i*c*d)+u*(-r*a*d-n*l*f+n*a*h+r*o*f-i*o*h+i*l*d)
}
transpose(){
const e=this.elements;
let n;
return n=e[1],
e[1]=e[4],
e[4]=n,
n=e[2],
e[2]=e[8],
e[8]=n,
n=e[6],
e[6]=e[9],
e[9]=n,
n=e[3],
e[3]=e[12],
e[12]=n,
n=e[7],
e[7]=e[13],
e[13]=n,
n=e[11],
e[11]=e[14],
e[14]=n,
this
}
setPosition(e,
n,
i){
const r=this.elements;
return e.isVector3?(r[12]=e.x,
r[13]=e.y,
r[14]=e.z):(r[12]=e,
r[13]=n,
r[14]=i),
this
}
invert(){
const e=this.elements,
n=e[0],
i=e[1],
r=e[2],
s=e[3],
o=e[4],
a=e[5],
l=e[6],
c=e[7],
d=e[8],
f=e[9],
h=e[10],
m=e[11],
_=e[12],
g=e[13],
p=e[14],
u=e[15],
y=f*p*c-g*h*c+g*l*m-a*p*m-f*l*u+a*h*u,
v=_*h*c-d*p*c-_*l*m+o*p*m+d*l*u-o*h*u,
x=d*g*c-_*f*c+_*a*m-o*g*m-d*a*u+o*f*u,
E=_*f*l-d*g*l-_*a*h+o*g*h+d*a*p-o*f*p,
A=n*y+i*v+r*x+s*E;
if(A===0)return this.set(0,
0,
0,
0,
0,
0,
0,
0,
0,
0,
0,
0,
0,
0,
0,
0);
const T=1/A;
return e[0]=y*T,
e[1]=(g*h*s-f*p*s-g*r*m+i*p*m+f*r*u-i*h*u)*T,
e[2]=(a*p*s-g*l*s+g*r*c-i*p*c-a*r*u+i*l*u)*T,
e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*m-i*l*m)*T,
e[4]=v*T,
e[5]=(d*p*s-_*h*s+_*r*m-n*p*m-d*r*u+n*h*u)*T,
e[6]=(_*l*s-o*p*s-_*r*c+n*p*c+o*r*u-n*l*u)*T,
e[7]=(o*h*s-d*l*s+d*r*c-n*h*c-o*r*m+n*l*m)*T,
e[8]=x*T,
e[9]=(_*f*s-d*g*s-_*i*m+n*g*m+d*i*u-n*f*u)*T,
e[10]=(o*g*s-_*a*s+_*i*c-n*g*c-o*i*u+n*a*u)*T,
e[11]=(d*a*s-o*f*s-d*i*c+n*f*c+o*i*m-n*a*m)*T,
e[12]=E*T,
e[13]=(d*g*r-_*f*r+_*i*h-n*g*h-d*i*p+n*f*p)*T,
e[14]=(_*a*r-o*g*r-_*i*l+n*g*l+o*i*p-n*a*p)*T,
e[15]=(o*f*r-d*a*r+d*i*l-n*f*l-o*i*h+n*a*h)*T,
this
}
scale(e){
const n=this.elements,
i=e.x,
r=e.y,
s=e.z;
return n[0]*=i,
n[4]*=r,
n[8]*=s,
n[1]*=i,
n[5]*=r,
n[9]*=s,
n[2]*=i,
n[6]*=r,
n[10]*=s,
n[3]*=i,
n[7]*=r,
n[11]*=s,
this
}
getMaxScaleOnAxis(){
const e=this.elements,
n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],
i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],
r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];
return Math.sqrt(Math.max(n,
i,
r))
}
makeTranslation(e,
n,
i){
return e.isVector3?this.set(1,
0,
0,
e.x,
0,
1,
0,
e.y,
0,
0,
1,
e.z,
0,
0,
0,
1):this.set(1,
0,
0,
e,
0,
1,
0,
n,
0,
0,
1,
i,
0,
0,
0,
1),
this
}
makeRotationX(e){
const n=Math.cos(e),
i=Math.sin(e);
return this.set(1,
0,
0,
0,
0,
n,
-i,
0,
0,
i,
n,
0,
0,
0,
0,
1),
this
}
makeRotationY(e){
const n=Math.cos(e),
i=Math.sin(e);
return this.set(n,
0,
i,
0,
0,
1,
0,
0,
-i,
0,
n,
0,
0,
0,
0,
1),
this
}
makeRotationZ(e){
const n=Math.cos(e),
i=Math.sin(e);
return this.set(n,
-i,
0,
0,
i,
n,
0,
0,
0,
0,
1,
0,
0,
0,
0,
1),
this
}
makeRotationAxis(e,
n){
const i=Math.cos(n),
r=Math.sin(n),
s=1-i,
o=e.x,
a=e.y,
l=e.z,
c=s*o,
d=s*a;
return this.set(c*o+i,
c*a-r*l,
c*l+r*a,
0,
c*a+r*l,
d*a+i,
d*l-r*o,
0,
c*l-r*a,
d*l+r*o,
s*l*l+i,
0,
0,
0,
0,
1),
this
}
makeScale(e,
n,
i){
return this.set(e,
0,
0,
0,
0,
n,
0,
0,
0,
0,
i,
0,
0,
0,
0,
1),
this
}
makeShear(e,
n,
i,
r,
s,
o){
return this.set(1,
i,
s,
0,
e,
1,
o,
0,
n,
r,
1,
0,
0,
0,
0,
1),
this
}
compose(e,
n,
i){
const r=this.elements,
s=n._x,
o=n._y,
a=n._z,
l=n._w,
c=s+s,
d=o+o,
f=a+a,
h=s*c,
m=s*d,
_=s*f,
g=o*d,
p=o*f,
u=a*f,
y=l*c,
v=l*d,
x=l*f,
E=i.x,
A=i.y,
T=i.z;
return r[0]=(1-(g+u))*E,
r[1]=(m+x)*E,
r[2]=(_-v)*E,
r[3]=0,
r[4]=(m-x)*A,
r[5]=(1-(h+u))*A,
r[6]=(p+y)*A,
r[7]=0,
r[8]=(_+v)*T,
r[9]=(p-y)*T,
r[10]=(1-(h+g))*T,
r[11]=0,
r[12]=e.x,
r[13]=e.y,
r[14]=e.z,
r[15]=1,
this
}
decompose(e,
n,
i){
const r=this.elements;
let s=Bs.set(r[0],
r[1],
r[2]).length();
const o=Bs.set(r[4],
r[5],
r[6]).length(),
a=Bs.set(r[8],
r[9],
r[10]).length();
this.determinant()<0&&(s=-s),
e.x=r[12],
e.y=r[13],
e.z=r[14],
Zn.copy(this);
const c=1/s,
d=1/o,
f=1/a;
return Zn.elements[0]*=c,
Zn.elements[1]*=c,
Zn.elements[2]*=c,
Zn.elements[4]*=d,
Zn.elements[5]*=d,
Zn.elements[6]*=d,
Zn.elements[8]*=f,
Zn.elements[9]*=f,
Zn.elements[10]*=f,
n.setFromRotationMatrix(Zn),
i.x=s,
i.y=o,
i.z=a,
this
}
makePerspective(e,
n,
i,
r,
s,
o,
a=Mi,
l=!1){
const c=this.elements,
d=2*s/(n-e),
f=2*s/(i-r),
h=(n+e)/(n-e),
m=(i+r)/(i-r);
let _,
g;
if(l)_=s/(o-s),
g=o*s/(o-s);
else if(a===Mi)_=-(o+s)/(o-s),
g=-2*o*s/(o-s);
else if(a===vu)_=-o/(o-s),
g=-o*s/(o-s);
else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);
return c[0]=d,
c[4]=0,
c[8]=h,
c[12]=0,
c[1]=0,
c[5]=f,
c[9]=m,
c[13]=0,
c[2]=0,
c[6]=0,
c[10]=_,
c[14]=g,
c[3]=0,
c[7]=0,
c[11]=-1,
c[15]=0,
this
}
makeOrthographic(e,
n,
i,
r,
s,
o,
a=Mi,
l=!1){
const c=this.elements,
d=2/(n-e),
f=2/(i-r),
h=-(n+e)/(n-e),
m=-(i+r)/(i-r);
let _,
g;
if(l)_=1/(o-s),
g=o/(o-s);
else if(a===Mi)_=-2/(o-s),
g=-(o+s)/(o-s);
else if(a===vu)_=-1/(o-s),
g=-s/(o-s);
else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);
return c[0]=d,
c[4]=0,
c[8]=0,
c[12]=h,
c[1]=0,
c[5]=f,
c[9]=0,
c[13]=m,
c[2]=0,
c[6]=0,
c[10]=_,
c[14]=g,
c[3]=0,
c[7]=0,
c[11]=0,
c[15]=1,
this
}
equals(e){
const n=this.elements,
i=e.elements;
for(let r=0;
r<16;
r++)if(n[r]!==i[r])return!1;
return!0
}
fromArray(e,
n=0){
for(let i=0;
i<16;
i++)this.elements[i]=e[i+n];
return this
}
toArray(e=[],
n=0){
const i=this.elements;
return e[n]=i[0],
e[n+1]=i[1],
e[n+2]=i[2],
e[n+3]=i[3],
e[n+4]=i[4],
e[n+5]=i[5],
e[n+6]=i[6],
e[n+7]=i[7],
e[n+8]=i[8],
e[n+9]=i[9],
e[n+10]=i[10],
e[n+11]=i[11],
e[n+12]=i[12],
e[n+13]=i[13],
e[n+14]=i[14],
e[n+15]=i[15],
e
}

}
const Bs=new z,
Zn=new yt,
HR=new z(0,
0,
0),
VR=new z(1,
1,
1),
cr=new z,
ec=new z,
wn=new z,
Bv=new yt,
zv=new As;
class er{
constructor(e=0,
n=0,
i=0,
r=er.DEFAULT_ORDER){
this.isEuler=!0,
this._x=e,
this._y=n,
this._z=i,
this._order=r
}
get x(){
return this._x
}
set x(e){
this._x=e,
this._onChangeCallback()
}
get y(){
return this._y
}
set y(e){
this._y=e,
this._onChangeCallback()
}
get z(){
return this._z
}
set z(e){
this._z=e,
this._onChangeCallback()
}
get order(){
return this._order
}
set order(e){
this._order=e,
this._onChangeCallback()
}
set(e,
n,
i,
r=this._order){
return this._x=e,
this._y=n,
this._z=i,
this._order=r,
this._onChangeCallback(),
this
}
clone(){
return new this.constructor(this._x,
this._y,
this._z,
this._order)
}
copy(e){
return this._x=e._x,
this._y=e._y,
this._z=e._z,
this._order=e._order,
this._onChangeCallback(),
this
}
setFromRotationMatrix(e,
n=this._order,
i=!0){
const r=e.elements,
s=r[0],
o=r[4],
a=r[8],
l=r[1],
c=r[5],
d=r[9],
f=r[2],
h=r[6],
m=r[10];
switch(n){
case"XYZ":this._y=Math.asin(Ye(a,
-1,
1)),
Math.abs(a)<.9999999?(this._x=Math.atan2(-d,
m),
this._z=Math.atan2(-o,
s)):(this._x=Math.atan2(h,
c),
this._z=0);
break;
case"YXZ":this._x=Math.asin(-Ye(d,
-1,
1)),
Math.abs(d)<.9999999?(this._y=Math.atan2(a,
m),
this._z=Math.atan2(l,
c)):(this._y=Math.atan2(-f,
s),
this._z=0);
break;
case"ZXY":this._x=Math.asin(Ye(h,
-1,
1)),
Math.abs(h)<.9999999?(this._y=Math.atan2(-f,
m),
this._z=Math.atan2(-o,
c)):(this._y=0,
this._z=Math.atan2(l,
s));
break;
case"ZYX":this._y=Math.asin(-Ye(f,
-1,
1)),
Math.abs(f)<.9999999?(this._x=Math.atan2(h,
m),
this._z=Math.atan2(l,
s)):(this._x=0,
this._z=Math.atan2(-o,
c));
break;
case"YZX":this._z=Math.asin(Ye(l,
-1,
1)),
Math.abs(l)<.9999999?(this._x=Math.atan2(-d,
c),
this._y=Math.atan2(-f,
s)):(this._x=0,
this._y=Math.atan2(a,
m));
break;
case"XZY":this._z=Math.asin(-Ye(o,
-1,
1)),
Math.abs(o)<.9999999?(this._x=Math.atan2(h,
c),
this._y=Math.atan2(a,
s)):(this._x=Math.atan2(-d,
m),
this._y=0);
break;
default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)
}
return this._order=n,
i===!0&&this._onChangeCallback(),
this
}
setFromQuaternion(e,
n,
i){
return Bv.makeRotationFromQuaternion(e),
this.setFromRotationMatrix(Bv,
n,
i)
}
setFromVector3(e,
n=this._order){
return this.set(e.x,
e.y,
e.z,
n)
}
reorder(e){
return zv.setFromEuler(this),
this.setFromQuaternion(zv,
e)
}
equals(e){
return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order
}
fromArray(e){
return this._x=e[0],
this._y=e[1],
this._z=e[2],
e[3]!==void 0&&(this._order=e[3]),
this._onChangeCallback(),
this
}
toArray(e=[],
n=0){
return e[n]=this._x,
e[n+1]=this._y,
e[n+2]=this._z,
e[n+3]=this._order,
e
}
_onChange(e){
return this._onChangeCallback=e,
this
}
_onChangeCallback(){

}
*[Symbol.iterator](){
yield this._x,
yield this._y,
yield this._z,
yield this._order
}

}
er.DEFAULT_ORDER="XYZ";
class Pm{
constructor(){
this.mask=1
}
set(e){
this.mask=(1<<e|0)>>>0
}
enable(e){
this.mask|=1<<e|0
}
enableAll(){
this.mask=-1
}
toggle(e){
this.mask^=1<<e|0
}
disable(e){
this.mask&=~(1<<e|0)
}
disableAll(){
this.mask=0
}
test(e){
return(this.mask&e.mask)!==0
}
isEnabled(e){
return(this.mask&(1<<e|0))!==0
}

}
let GR=0;
const Hv=new z,
zs=new As,
Ni=new yt,
tc=new z,
_a=new z,
WR=new z,
XR=new As,
Vv=new z(1,
0,
0),
Gv=new z(0,
1,
0),
Wv=new z(0,
0,
1),
Xv={
type:"added"
}
,
jR={
type:"removed"
}
,
Hs={
type:"childadded",
child:null
}
,
Xd={
type:"childremoved",
child:null
}
;
class en extends Ds{
constructor(){
super(),
this.isObject3D=!0,
Object.defineProperty(this,
"id",
{
value:GR++
}
),
this.uuid=ta(),
this.name="",
this.type="Object3D",
this.parent=null,
this.children=[],
this.up=en.DEFAULT_UP.clone();
const e=new z,
n=new er,
i=new As,
r=new z(1,
1,
1);
function s(){
i.setFromEuler(n,
!1)
}
function o(){
n.setFromQuaternion(i,
void 0,
!1)
}
n._onChange(s),
i._onChange(o),
Object.defineProperties(this,
{
position:{
configurable:!0,
enumerable:!0,
value:e
}
,
rotation:{
configurable:!0,
enumerable:!0,
value:n
}
,
quaternion:{
configurable:!0,
enumerable:!0,
value:i
}
,
scale:{
configurable:!0,
enumerable:!0,
value:r
}
,
modelViewMatrix:{
value:new yt
}
,
normalMatrix:{
value:new He
}

}
),
this.matrix=new yt,
this.matrixWorld=new yt,
this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,
this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,
this.matrixWorldNeedsUpdate=!1,
this.layers=new Pm,
this.visible=!0,
this.castShadow=!1,
this.receiveShadow=!1,
this.frustumCulled=!0,
this.renderOrder=0,
this.animations=[],
this.customDepthMaterial=void 0,
this.customDistanceMaterial=void 0,
this.userData={

}

}
onBeforeShadow(){

}
onAfterShadow(){

}
onBeforeRender(){

}
onAfterRender(){

}
applyMatrix4(e){
this.matrixAutoUpdate&&this.updateMatrix(),
this.matrix.premultiply(e),
this.matrix.decompose(this.position,
this.quaternion,
this.scale)
}
applyQuaternion(e){
return this.quaternion.premultiply(e),
this
}
setRotationFromAxisAngle(e,
n){
this.quaternion.setFromAxisAngle(e,
n)
}
setRotationFromEuler(e){
this.quaternion.setFromEuler(e,
!0)
}
setRotationFromMatrix(e){
this.quaternion.setFromRotationMatrix(e)
}
setRotationFromQuaternion(e){
this.quaternion.copy(e)
}
rotateOnAxis(e,
n){
return zs.setFromAxisAngle(e,
n),
this.quaternion.multiply(zs),
this
}
rotateOnWorldAxis(e,
n){
return zs.setFromAxisAngle(e,
n),
this.quaternion.premultiply(zs),
this
}
rotateX(e){
return this.rotateOnAxis(Vv,
e)
}
rotateY(e){
return this.rotateOnAxis(Gv,
e)
}
rotateZ(e){
return this.rotateOnAxis(Wv,
e)
}
translateOnAxis(e,
n){
return Hv.copy(e).applyQuaternion(this.quaternion),
this.position.add(Hv.multiplyScalar(n)),
this
}
translateX(e){
return this.translateOnAxis(Vv,
e)
}
translateY(e){
return this.translateOnAxis(Gv,
e)
}
translateZ(e){
return this.translateOnAxis(Wv,
e)
}
localToWorld(e){
return this.updateWorldMatrix(!0,
!1),
e.applyMatrix4(this.matrixWorld)
}
worldToLocal(e){
return this.updateWorldMatrix(!0,
!1),
e.applyMatrix4(Ni.copy(this.matrixWorld).invert())
}
lookAt(e,
n,
i){
e.isVector3?tc.copy(e):tc.set(e,
n,
i);
const r=this.parent;
this.updateWorldMatrix(!0,
!1),
_a.setFromMatrixPosition(this.matrixWorld),
this.isCamera||this.isLight?Ni.lookAt(_a,
tc,
this.up):Ni.lookAt(tc,
_a,
this.up),
this.quaternion.setFromRotationMatrix(Ni),
r&&(Ni.extractRotation(r.matrixWorld),
zs.setFromRotationMatrix(Ni),
this.quaternion.premultiply(zs.invert()))
}
add(e){
if(arguments.length>1){
for(let n=0;
n<arguments.length;
n++)this.add(arguments[n]);
return this
}
return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",
e),
this):(e&&e.isObject3D?(e.removeFromParent(),
e.parent=this,
this.children.push(e),
e.dispatchEvent(Xv),
Hs.child=e,
this.dispatchEvent(Hs),
Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",
e),
this)
}
remove(e){
if(arguments.length>1){
for(let i=0;
i<arguments.length;
i++)this.remove(arguments[i]);
return this
}
const n=this.children.indexOf(e);
return n!==-1&&(e.parent=null,
this.children.splice(n,
1),
e.dispatchEvent(jR),
Xd.child=e,
this.dispatchEvent(Xd),
Xd.child=null),
this
}
removeFromParent(){
const e=this.parent;
return e!==null&&e.remove(this),
this
}
clear(){
return this.remove(...this.children)
}
attach(e){
return this.updateWorldMatrix(!0,
!1),
Ni.copy(this.matrixWorld).invert(),
e.parent!==null&&(e.parent.updateWorldMatrix(!0,
!1),
Ni.multiply(e.parent.matrixWorld)),
e.applyMatrix4(Ni),
e.removeFromParent(),
e.parent=this,
this.children.push(e),
e.updateWorldMatrix(!1,
!0),
e.dispatchEvent(Xv),
Hs.child=e,
this.dispatchEvent(Hs),
Hs.child=null,
this
}
getObjectById(e){
return this.getObjectByProperty("id",
e)
}
getObjectByName(e){
return this.getObjectByProperty("name",
e)
}
getObjectByProperty(e,
n){
if(this[e]===n)return this;
for(let i=0,
r=this.children.length;
i<r;
i++){
const o=this.children[i].getObjectByProperty(e,
n);
if(o!==void 0)return o
}

}
getObjectsByProperty(e,
n,
i=[]){
this[e]===n&&i.push(this);
const r=this.children;
for(let s=0,
o=r.length;
s<o;
s++)r[s].getObjectsByProperty(e,
n,
i);
return i
}
getWorldPosition(e){
return this.updateWorldMatrix(!0,
!1),
e.setFromMatrixPosition(this.matrixWorld)
}
getWorldQuaternion(e){
return this.updateWorldMatrix(!0,
!1),
this.matrixWorld.decompose(_a,
e,
WR),
e
}
getWorldScale(e){
return this.updateWorldMatrix(!0,
!1),
this.matrixWorld.decompose(_a,
XR,
e),
e
}
getWorldDirection(e){
this.updateWorldMatrix(!0,
!1);
const n=this.matrixWorld.elements;
return e.set(n[8],
n[9],
n[10]).normalize()
}
raycast(){

}
traverse(e){
e(this);
const n=this.children;
for(let i=0,
r=n.length;
i<r;
i++)n[i].traverse(e)
}
traverseVisible(e){
if(this.visible===!1)return;
e(this);
const n=this.children;
for(let i=0,
r=n.length;
i<r;
i++)n[i].traverseVisible(e)
}
traverseAncestors(e){
const n=this.parent;
n!==null&&(e(n),
n.traverseAncestors(e))
}
updateMatrix(){
this.matrix.compose(this.position,
this.quaternion,
this.scale),
this.matrixWorldNeedsUpdate=!0
}
updateMatrixWorld(e){
this.matrixAutoUpdate&&this.updateMatrix(),
(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
this.matrix)),
this.matrixWorldNeedsUpdate=!1,
e=!0);
const n=this.children;
for(let i=0,
r=n.length;
i<r;
i++)n[i].updateMatrixWorld(e)
}
updateWorldMatrix(e,
n){
const i=this.parent;
if(e===!0&&i!==null&&i.updateWorldMatrix(!0,
!1),
this.matrixAutoUpdate&&this.updateMatrix(),
this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
this.matrix)),
n===!0){
const r=this.children;
for(let s=0,
o=r.length;
s<o;
s++)r[s].updateWorldMatrix(!1,
!0)
}

}
toJSON(e){
const n=e===void 0||typeof e=="string",
i={

}
;
n&&(e={
geometries:{

}
,
materials:{

}
,
textures:{

}
,
images:{

}
,
shapes:{

}
,
skeletons:{

}
,
animations:{

}
,
nodes:{

}

}
,
i.metadata={
version:4.7,
type:"Object",
generator:"Object3D.toJSON"
}
);
const r={

}
;
r.uuid=this.uuid,
r.type=this.type,
this.name!==""&&(r.name=this.name),
this.castShadow===!0&&(r.castShadow=!0),
this.receiveShadow===!0&&(r.receiveShadow=!0),
this.visible===!1&&(r.visible=!1),
this.frustumCulled===!1&&(r.frustumCulled=!1),
this.renderOrder!==0&&(r.renderOrder=this.renderOrder),
Object.keys(this.userData).length>0&&(r.userData=this.userData),
r.layers=this.layers.mask,
r.matrix=this.matrix.toArray(),
r.up=this.up.toArray(),
this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),
this.isInstancedMesh&&(r.type="InstancedMesh",
r.count=this.count,
r.instanceMatrix=this.instanceMatrix.toJSON(),
this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),
this.isBatchedMesh&&(r.type="BatchedMesh",
r.perObjectFrustumCulled=this.perObjectFrustumCulled,
r.sortObjects=this.sortObjects,
r.drawRanges=this._drawRanges,
r.reservedRanges=this._reservedRanges,
r.geometryInfo=this._geometryInfo.map(a=>({
...a,
boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,
boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0
}
)),
r.instanceInfo=this._instanceInfo.map(a=>({
...a
}
)),
r.availableInstanceIds=this._availableInstanceIds.slice(),
r.availableGeometryIds=this._availableGeometryIds.slice(),
r.nextIndexStart=this._nextIndexStart,
r.nextVertexStart=this._nextVertexStart,
r.geometryCount=this._geometryCount,
r.maxInstanceCount=this._maxInstanceCount,
r.maxVertexCount=this._maxVertexCount,
r.maxIndexCount=this._maxIndexCount,
r.geometryInitialized=this._geometryInitialized,
r.matricesTexture=this._matricesTexture.toJSON(e),
r.indirectTexture=this._indirectTexture.toJSON(e),
this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),
this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),
this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));
function s(a,
l){
return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),
l.uuid
}
if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),
this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);
else if(this.isMesh||this.isLine||this.isPoints){
r.geometry=s(e.geometries,
this.geometry);
const a=this.geometry.parameters;
if(a!==void 0&&a.shapes!==void 0){
const l=a.shapes;
if(Array.isArray(l))for(let c=0,
d=l.length;
c<d;
c++){
const f=l[c];
s(e.shapes,
f)
}
else s(e.shapes,
l)
}

}
if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,
r.bindMatrix=this.bindMatrix.toArray(),
this.skeleton!==void 0&&(s(e.skeletons,
this.skeleton),
r.skeleton=this.skeleton.uuid)),
this.material!==void 0)if(Array.isArray(this.material)){
const a=[];
for(let l=0,
c=this.material.length;
l<c;
l++)a.push(s(e.materials,
this.material[l]));
r.material=a
}
else r.material=s(e.materials,
this.material);
if(this.children.length>0){
r.children=[];
for(let a=0;
a<this.children.length;
a++)r.children.push(this.children[a].toJSON(e).object)
}
if(this.animations.length>0){
r.animations=[];
for(let a=0;
a<this.animations.length;
a++){
const l=this.animations[a];
r.animations.push(s(e.animations,
l))
}

}
if(n){
const a=o(e.geometries),
l=o(e.materials),
c=o(e.textures),
d=o(e.images),
f=o(e.shapes),
h=o(e.skeletons),
m=o(e.animations),
_=o(e.nodes);
a.length>0&&(i.geometries=a),
l.length>0&&(i.materials=l),
c.length>0&&(i.textures=c),
d.length>0&&(i.images=d),
f.length>0&&(i.shapes=f),
h.length>0&&(i.skeletons=h),
m.length>0&&(i.animations=m),
_.length>0&&(i.nodes=_)
}
return i.object=r,
i;
function o(a){
const l=[];
for(const c in a){
const d=a[c];
delete d.metadata,
l.push(d)
}
return l
}

}
clone(e){
return new this.constructor().copy(this,
e)
}
copy(e,
n=!0){
if(this.name=e.name,
this.up.copy(e.up),
this.position.copy(e.position),
this.rotation.order=e.rotation.order,
this.quaternion.copy(e.quaternion),
this.scale.copy(e.scale),
this.matrix.copy(e.matrix),
this.matrixWorld.copy(e.matrixWorld),
this.matrixAutoUpdate=e.matrixAutoUpdate,
this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,
this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,
this.layers.mask=e.layers.mask,
this.visible=e.visible,
this.castShadow=e.castShadow,
this.receiveShadow=e.receiveShadow,
this.frustumCulled=e.frustumCulled,
this.renderOrder=e.renderOrder,
this.animations=e.animations.slice(),
this.userData=JSON.parse(JSON.stringify(e.userData)),
n===!0)for(let i=0;
i<e.children.length;
i++){
const r=e.children[i];
this.add(r.clone())
}
return this
}

}
en.DEFAULT_UP=new z(0,
1,
0);
en.DEFAULT_MATRIX_AUTO_UPDATE=!0;
en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;
const Qn=new z,
Ui=new z,
jd=new z,
Oi=new z,
Vs=new z,
Gs=new z,
jv=new z,
Yd=new z,
qd=new z,
$d=new z,
Kd=new Pt,
Zd=new Pt,
Qd=new Pt;
class ri{
constructor(e=new z,
n=new z,
i=new z){
this.a=e,
this.b=n,
this.c=i
}
static getNormal(e,
n,
i,
r){
r.subVectors(i,
n),
Qn.subVectors(e,
n),
r.cross(Qn);
const s=r.lengthSq();
return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,
0,
0)
}
static getBarycoord(e,
n,
i,
r,
s){
Qn.subVectors(r,
n),
Ui.subVectors(i,
n),
jd.subVectors(e,
n);
const o=Qn.dot(Qn),
a=Qn.dot(Ui),
l=Qn.dot(jd),
c=Ui.dot(Ui),
d=Ui.dot(jd),
f=o*c-a*a;
if(f===0)return s.set(0,
0,
0),
null;
const h=1/f,
m=(c*l-a*d)*h,
_=(o*d-a*l)*h;
return s.set(1-m-_,
_,
m)
}
static containsPoint(e,
n,
i,
r){
return this.getBarycoord(e,
n,
i,
r,
Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1
}
static getInterpolation(e,
n,
i,
r,
s,
o,
a,
l){
return this.getBarycoord(e,
n,
i,
r,
Oi)===null?(l.x=0,
l.y=0,
"z"in l&&(l.z=0),
"w"in l&&(l.w=0),
null):(l.setScalar(0),
l.addScaledVector(s,
Oi.x),
l.addScaledVector(o,
Oi.y),
l.addScaledVector(a,
Oi.z),
l)
}
static getInterpolatedAttribute(e,
n,
i,
r,
s,
o){
return Kd.setScalar(0),
Zd.setScalar(0),
Qd.setScalar(0),
Kd.fromBufferAttribute(e,
n),
Zd.fromBufferAttribute(e,
i),
Qd.fromBufferAttribute(e,
r),
o.setScalar(0),
o.addScaledVector(Kd,
s.x),
o.addScaledVector(Zd,
s.y),
o.addScaledVector(Qd,
s.z),
o
}
static isFrontFacing(e,
n,
i,
r){
return Qn.subVectors(i,
n),
Ui.subVectors(e,
n),
Qn.cross(Ui).dot(r)<0
}
set(e,
n,
i){
return this.a.copy(e),
this.b.copy(n),
this.c.copy(i),
this
}
setFromPointsAndIndices(e,
n,
i,
r){
return this.a.copy(e[n]),
this.b.copy(e[i]),
this.c.copy(e[r]),
this
}
setFromAttributeAndIndices(e,
n,
i,
r){
return this.a.fromBufferAttribute(e,
n),
this.b.fromBufferAttribute(e,
i),
this.c.fromBufferAttribute(e,
r),
this
}
clone(){
return new this.constructor().copy(this)
}
copy(e){
return this.a.copy(e.a),
this.b.copy(e.b),
this.c.copy(e.c),
this
}
getArea(){
return Qn.subVectors(this.c,
this.b),
Ui.subVectors(this.a,
this.b),
Qn.cross(Ui).length()*.5
}
getMidpoint(e){
return e.addVectors(this.a,
this.b).add(this.c).multiplyScalar(1/3)
}
getNormal(e){
return ri.getNormal(this.a,
this.b,
this.c,
e)
}
getPlane(e){
return e.setFromCoplanarPoints(this.a,
this.b,
this.c)
}
getBarycoord(e,
n){
return ri.getBarycoord(e,
this.a,
this.b,
this.c,
n)
}
getInterpolation(e,
n,
i,
r,
s){
return ri.getInterpolation(e,
this.a,
this.b,
this.c,
n,
i,
r,
s)
}
containsPoint(e){
return ri.containsPoint(e,
this.a,
this.b,
this.c)
}
isFrontFacing(e){
return ri.isFrontFacing(this.a,
this.b,
this.c,
e)
}
intersectsBox(e){
return e.intersectsTriangle(this)
}
closestPointToPoint(e,
n){
const i=this.a,
r=this.b,
s=this.c;
let o,
a;
Vs.subVectors(r,
i),
Gs.subVectors(s,
i),
Yd.subVectors(e,
i);
const l=Vs.dot(Yd),
c=Gs.dot(Yd);
if(l<=0&&c<=0)return n.copy(i);
qd.subVectors(e,
r);
const d=Vs.dot(qd),
f=Gs.dot(qd);
if(d>=0&&f<=d)return n.copy(r);
const h=l*f-d*c;
if(h<=0&&l>=0&&d<=0)return o=l/(l-d),
n.copy(i).addScaledVector(Vs,
o);
$d.subVectors(e,
s);
const m=Vs.dot($d),
_=Gs.dot($d);
if(_>=0&&m<=_)return n.copy(s);
const g=m*c-l*_;
if(g<=0&&c>=0&&_<=0)return a=c/(c-_),
n.copy(i).addScaledVector(Gs,
a);
const p=d*_-m*f;
if(p<=0&&f-d>=0&&m-_>=0)return jv.subVectors(s,
r),
a=(f-d)/(f-d+(m-_)),
n.copy(r).addScaledVector(jv,
a);
const u=1/(p+g+h);
return o=g*u,
a=h*u,
n.copy(i).addScaledVector(Vs,
o).addScaledVector(Gs,
a)
}
equals(e){
return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)
}

}
const JS={
aliceblue:15792383,
antiquewhite:16444375,
aqua:65535,
aquamarine:8388564,
azure:15794175,
beige:16119260,
bisque:16770244,
black:0,
blanchedalmond:16772045,
blue:255,
blueviolet:9055202,
brown:10824234,
burlywood:14596231,
cadetblue:6266528,
chartreuse:8388352,
chocolate:13789470,
coral:16744272,
cornflowerblue:6591981,
cornsilk:16775388,
crimson:14423100,
cyan:65535,
darkblue:139,
darkcyan:35723,
darkgoldenrod:12092939,
darkgray:11119017,
darkgreen:25600,
darkgrey:11119017,
darkkhaki:12433259,
darkmagenta:9109643,
darkolivegreen:5597999,
darkorange:16747520,
darkorchid:10040012,
darkred:9109504,
darksalmon:15308410,
darkseagreen:9419919,
darkslateblue:4734347,
darkslategray:3100495,
darkslategrey:3100495,
darkturquoise:52945,
darkviolet:9699539,
deeppink:16716947,
deepskyblue:49151,
dimgray:6908265,
dimgrey:6908265,
dodgerblue:2003199,
firebrick:11674146,
floralwhite:16775920,
forestgreen:2263842,
fuchsia:16711935,
gainsboro:14474460,
ghostwhite:16316671,
gold:16766720,
goldenrod:14329120,
gray:8421504,
green:32768,
greenyellow:11403055,
grey:8421504,
honeydew:15794160,
hotpink:16738740,
indianred:13458524,
indigo:4915330,
ivory:16777200,
khaki:15787660,
lavender:15132410,
lavenderblush:16773365,
lawngreen:8190976,
lemonchiffon:16775885,
lightblue:11393254,
lightcoral:15761536,
lightcyan:14745599,
lightgoldenrodyellow:16448210,
lightgray:13882323,
lightgreen:9498256,
lightgrey:13882323,
lightpink:16758465,
lightsalmon:16752762,
lightseagreen:2142890,
lightskyblue:8900346,
lightslategray:7833753,
lightslategrey:7833753,
lightsteelblue:11584734,
lightyellow:16777184,
lime:65280,
limegreen:3329330,
linen:16445670,
magenta:16711935,
maroon:8388608,
mediumaquamarine:6737322,
mediumblue:205,
mediumorchid:12211667,
mediumpurple:9662683,
mediumseagreen:3978097,
mediumslateblue:8087790,
mediumspringgreen:64154,
mediumturquoise:4772300,
mediumvioletred:13047173,
midnightblue:1644912,
mintcream:16121850,
mistyrose:16770273,
moccasin:16770229,
navajowhite:16768685,
navy:128,
oldlace:16643558,
olive:8421376,
olivedrab:7048739,
orange:16753920,
orangered:16729344,
orchid:14315734,
palegoldenrod:15657130,
palegreen:10025880,
paleturquoise:11529966,
palevioletred:14381203,
papayawhip:16773077,
peachpuff:16767673,
peru:13468991,
pink:16761035,
plum:14524637,
powderblue:11591910,
purple:8388736,
rebeccapurple:6697881,
red:16711680,
rosybrown:12357519,
royalblue:4286945,
saddlebrown:9127187,
salmon:16416882,
sandybrown:16032864,
seagreen:3050327,
seashell:16774638,
sienna:10506797,
silver:12632256,
skyblue:8900331,
slateblue:6970061,
slategray:7372944,
slategrey:7372944,
snow:16775930,
springgreen:65407,
steelblue:4620980,
tan:13808780,
teal:32896,
thistle:14204888,
tomato:16737095,
turquoise:4251856,
violet:15631086,
wheat:16113331,
white:16777215,
whitesmoke:16119285,
yellow:16776960,
yellowgreen:10145074
}
,
ur={
h:0,
s:0,
l:0
}
,
nc={
h:0,
s:0,
l:0
}
;
function Jd(t,
e,
n){
return n<0&&(n+=1),
n>1&&(n-=1),
n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t
}
class tt{
constructor(e,
n,
i){
return this.isColor=!0,
this.r=1,
this.g=1,
this.b=1,
this.set(e,
n,
i)
}
set(e,
n,
i){
if(n===void 0&&i===void 0){
const r=e;
r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)
}
else this.setRGB(e,
n,
i);
return this
}
setScalar(e){
return this.r=e,
this.g=e,
this.b=e,
this
}
setHex(e,
n=Cn){
return e=Math.floor(e),
this.r=(e>>16&255)/255,
this.g=(e>>8&255)/255,
this.b=(e&255)/255,
et.colorSpaceToWorking(this,
n),
this
}
setRGB(e,
n,
i,
r=et.workingColorSpace){
return this.r=e,
this.g=n,
this.b=i,
et.colorSpaceToWorking(this,
r),
this
}
setHSL(e,
n,
i,
r=et.workingColorSpace){
if(e=Cm(e,
1),
n=Ye(n,
0,
1),
i=Ye(i,
0,
1),
n===0)this.r=this.g=this.b=i;
else{
const s=i<=.5?i*(1+n):i+n-i*n,
o=2*i-s;
this.r=Jd(o,
s,
e+1/3),
this.g=Jd(o,
s,
e),
this.b=Jd(o,
s,
e-1/3)
}
return et.colorSpaceToWorking(this,
r),
this
}
setStyle(e,
n=Cn){
function i(s){
s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")
}
let r;
if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){
let s;
const o=r[1],
a=r[2];
switch(o){
case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,
\s*(\d+)\s*,
\s*(\d+)\s*(?:,
\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),
this.setRGB(Math.min(255,
parseInt(s[1],
10))/255,
Math.min(255,
parseInt(s[2],
10))/255,
Math.min(255,
parseInt(s[3],
10))/255,
n);
if(s=/^\s*(\d+)\%\s*,
\s*(\d+)\%\s*,
\s*(\d+)\%\s*(?:,
\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),
this.setRGB(Math.min(100,
parseInt(s[1],
10))/100,
Math.min(100,
parseInt(s[2],
10))/100,
Math.min(100,
parseInt(s[3],
10))/100,
n);
break;
case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,
\s*(\d*\.?\d+)\%\s*,
\s*(\d*\.?\d+)\%\s*(?:,
\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),
this.setHSL(parseFloat(s[1])/360,
parseFloat(s[2])/100,
parseFloat(s[3])/100,
n);
break;
default:console.warn("THREE.Color: Unknown color model "+e)
}

}
else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){
const s=r[1],
o=s.length;
if(o===3)return this.setRGB(parseInt(s.charAt(0),
16)/15,
parseInt(s.charAt(1),
16)/15,
parseInt(s.charAt(2),
16)/15,
n);
if(o===6)return this.setHex(parseInt(s,
16),
n);
console.warn("THREE.Color: Invalid hex color "+e)
}
else if(e&&e.length>0)return this.setColorName(e,
n);
return this
}
setColorName(e,
n=Cn){
const i=JS[e.toLowerCase()];
return i!==void 0?this.setHex(i,
n):console.warn("THREE.Color: Unknown color "+e),
this
}
clone(){
return new this.constructor(this.r,
this.g,
this.b)
}
copy(e){
return this.r=e.r,
this.g=e.g,
this.b=e.b,
this
}
copySRGBToLinear(e){
return this.r=ji(e.r),
this.g=ji(e.g),
this.b=ji(e.b),
this
}
copyLinearToSRGB(e){
return this.r=wo(e.r),
this.g=wo(e.g),
this.b=wo(e.b),
this
}
convertSRGBToLinear(){
return this.copySRGBToLinear(this),
this
}
convertLinearToSRGB(){
return this.copyLinearToSRGB(this),
this
}
getHex(e=Cn){
return et.workingToColorSpace(Kt.copy(this),
e),
Math.round(Ye(Kt.r*255,
0,
255))*65536+Math.round(Ye(Kt.g*255,
0,
255))*256+Math.round(Ye(Kt.b*255,
0,
255))
}
getHexString(e=Cn){
return("000000"+this.getHex(e).toString(16)).slice(-6)
}
getHSL(e,
n=et.workingColorSpace){
et.workingToColorSpace(Kt.copy(this),
n);
const i=Kt.r,
r=Kt.g,
s=Kt.b,
o=Math.max(i,
r,
s),
a=Math.min(i,
r,
s);
let l,
c;
const d=(a+o)/2;
if(a===o)l=0,
c=0;
else{
const f=o-a;
switch(c=d<=.5?f/(o+a):f/(2-o-a),
o){
case i:l=(r-s)/f+(r<s?6:0);
break;
case r:l=(s-i)/f+2;
break;
case s:l=(i-r)/f+4;
break
}
l/=6
}
return e.h=l,
e.s=c,
e.l=d,
e
}
getRGB(e,
n=et.workingColorSpace){
return et.workingToColorSpace(Kt.copy(this),
n),
e.r=Kt.r,
e.g=Kt.g,
e.b=Kt.b,
e
}
getStyle(e=Cn){
et.workingToColorSpace(Kt.copy(this),
e);
const n=Kt.r,
i=Kt.g,
r=Kt.b;
return e!==Cn?`color(${
e
}
 ${
n.toFixed(3)
}
 ${
i.toFixed(3)
}
 ${
r.toFixed(3)
}
)`:`rgb(${
Math.round(n*255)
}
,
${
Math.round(i*255)
}
,
${
Math.round(r*255)
}
)`
}
offsetHSL(e,
n,
i){
return this.getHSL(ur),
this.setHSL(ur.h+e,
ur.s+n,
ur.l+i)
}
add(e){
return this.r+=e.r,
this.g+=e.g,
this.b+=e.b,
this
}
addColors(e,
n){
return this.r=e.r+n.r,
this.g=e.g+n.g,
this.b=e.b+n.b,
this
}
addScalar(e){
return this.r+=e,
this.g+=e,
this.b+=e,
this
}
sub(e){
return this.r=Math.max(0,
this.r-e.r),
this.g=Math.max(0,
this.g-e.g),
this.b=Math.max(0,
this.b-e.b),
this
}
multiply(e){
return this.r*=e.r,
this.g*=e.g,
this.b*=e.b,
this
}
multiplyScalar(e){
return this.r*=e,
this.g*=e,
this.b*=e,
this
}
lerp(e,
n){
return this.r+=(e.r-this.r)*n,
this.g+=(e.g-this.g)*n,
this.b+=(e.b-this.b)*n,
this
}
lerpColors(e,
n,
i){
return this.r=e.r+(n.r-e.r)*i,
this.g=e.g+(n.g-e.g)*i,
this.b=e.b+(n.b-e.b)*i,
this
}
lerpHSL(e,
n){
this.getHSL(ur),
e.getHSL(nc);
const i=ka(ur.h,
nc.h,
n),
r=ka(ur.s,
nc.s,
n),
s=ka(ur.l,
nc.l,
n);
return this.setHSL(i,
r,
s),
this
}
setFromVector3(e){
return this.r=e.x,
this.g=e.y,
this.b=e.z,
this
}
applyMatrix3(e){
const n=this.r,
i=this.g,
r=this.b,
s=e.elements;
return this.r=s[0]*n+s[3]*i+s[6]*r,
this.g=s[1]*n+s[4]*i+s[7]*r,
this.b=s[2]*n+s[5]*i+s[8]*r,
this
}
equals(e){
return e.r===this.r&&e.g===this.g&&e.b===this.b
}
fromArray(e,
n=0){
return this.r=e[n],
this.g=e[n+1],
this.b=e[n+2],
this
}
toArray(e=[],
n=0){
return e[n]=this.r,
e[n+1]=this.g,
e[n+2]=this.b,
e
}
fromBufferAttribute(e,
n){
return this.r=e.getX(n),
this.g=e.getY(n),
this.b=e.getZ(n),
this
}
toJSON(){
return this.getHex()
}
*[Symbol.iterator](){
yield this.r,
yield this.g,
yield this.b
}

}
const Kt=new tt;
tt.NAMES=JS;
let YR=0;
class ia extends Ds{
constructor(){
super(),
this.isMaterial=!0,
Object.defineProperty(this,
"id",
{
value:YR++
}
),
this.uuid=ta(),
this.name="",
this.type="Material",
this.blending=Eo,
this.side=Wr,
this.vertexColors=!1,
this.opacity=1,
this.transparent=!1,
this.alphaHash=!1,
this.blendSrc=_h,
this.blendDst=yh,
this.blendEquation=ss,
this.blendSrcAlpha=null,
this.blendDstAlpha=null,
this.blendEquationAlpha=null,
this.blendColor=new tt(0,
0,
0),
this.blendAlpha=0,
this.depthFunc=Wo,
this.depthTest=!0,
this.depthWrite=!0,
this.stencilWriteMask=255,
this.stencilFunc=Dv,
this.stencilRef=0,
this.stencilFuncMask=255,
this.stencilFail=Ns,
this.stencilZFail=Ns,
this.stencilZPass=Ns,
this.stencilWrite=!1,
this.clippingPlanes=null,
this.clipIntersection=!1,
this.clipShadows=!1,
this.shadowSide=null,
this.colorWrite=!0,
this.precision=null,
this.polygonOffset=!1,
this.polygonOffsetFactor=0,
this.polygonOffsetUnits=0,
this.dithering=!1,
this.alphaToCoverage=!1,
this.premultipliedAlpha=!1,
this.forceSinglePass=!1,
this.allowOverride=!0,
this.visible=!0,
this.toneMapped=!0,
this.userData={

}
,
this.version=0,
this._alphaTest=0
}
get alphaTest(){
return this._alphaTest
}
set alphaTest(e){
this._alphaTest>0!=e>0&&this.version++,
this._alphaTest=e
}
onBeforeRender(){

}
onBeforeCompile(){

}
customProgramCacheKey(){
return this.onBeforeCompile.toString()
}
setValues(e){
if(e!==void 0)for(const n in e){
const i=e[n];
if(i===void 0){
console.warn(`THREE.Material: parameter '${
n
}
' has value of undefined.`);
continue
}
const r=this[n];
if(r===void 0){
console.warn(`THREE.Material: '${
n
}
' is not a property of THREE.${
this.type
}
.`);
continue
}
r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i
}

}
toJSON(e){
const n=e===void 0||typeof e=="string";
n&&(e={
textures:{

}
,
images:{

}

}
);
const i={
metadata:{
version:4.7,
type:"Material",
generator:"Material.toJSON"
}

}
;
i.uuid=this.uuid,
i.type=this.type,
this.name!==""&&(i.name=this.name),
this.color&&this.color.isColor&&(i.color=this.color.getHex()),
this.roughness!==void 0&&(i.roughness=this.roughness),
this.metalness!==void 0&&(i.metalness=this.metalness),
this.sheen!==void 0&&(i.sheen=this.sheen),
this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),
this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),
this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),
this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),
this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),
this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),
this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),
this.shininess!==void 0&&(i.shininess=this.shininess),
this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),
this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),
this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),
this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),
this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,
i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),
this.dispersion!==void 0&&(i.dispersion=this.dispersion),
this.iridescence!==void 0&&(i.iridescence=this.iridescence),
this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),
this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),
this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),
this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),
this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),
this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),
this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),
this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),
this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),
this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),
this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,
i.lightMapIntensity=this.lightMapIntensity),
this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,
i.aoMapIntensity=this.aoMapIntensity),
this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,
i.bumpScale=this.bumpScale),
this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,
i.normalMapType=this.normalMapType,
i.normalScale=this.normalScale.toArray()),
this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,
i.displacementScale=this.displacementScale,
i.displacementBias=this.displacementBias),
this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),
this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),
this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),
this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),
this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),
this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),
this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,
this.combine!==void 0&&(i.combine=this.combine)),
this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),
this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),
this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),
this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),
this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),
this.transmission!==void 0&&(i.transmission=this.transmission),
this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),
this.thickness!==void 0&&(i.thickness=this.thickness),
this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),
this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),
this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),
this.size!==void 0&&(i.size=this.size),
this.shadowSide!==null&&(i.shadowSide=this.shadowSide),
this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),
this.blending!==Eo&&(i.blending=this.blending),
this.side!==Wr&&(i.side=this.side),
this.vertexColors===!0&&(i.vertexColors=!0),
this.opacity<1&&(i.opacity=this.opacity),
this.transparent===!0&&(i.transparent=!0),
this.blendSrc!==_h&&(i.blendSrc=this.blendSrc),
this.blendDst!==yh&&(i.blendDst=this.blendDst),
this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),
this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),
this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),
this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),
this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),
this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),
this.depthFunc!==Wo&&(i.depthFunc=this.depthFunc),
this.depthTest===!1&&(i.depthTest=this.depthTest),
this.depthWrite===!1&&(i.depthWrite=this.depthWrite),
this.colorWrite===!1&&(i.colorWrite=this.colorWrite),
this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),
this.stencilFunc!==Dv&&(i.stencilFunc=this.stencilFunc),
this.stencilRef!==0&&(i.stencilRef=this.stencilRef),
this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),
this.stencilFail!==Ns&&(i.stencilFail=this.stencilFail),
this.stencilZFail!==Ns&&(i.stencilZFail=this.stencilZFail),
this.stencilZPass!==Ns&&(i.stencilZPass=this.stencilZPass),
this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),
this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),
this.polygonOffset===!0&&(i.polygonOffset=!0),
this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),
this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),
this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),
this.dashSize!==void 0&&(i.dashSize=this.dashSize),
this.gapSize!==void 0&&(i.gapSize=this.gapSize),
this.scale!==void 0&&(i.scale=this.scale),
this.dithering===!0&&(i.dithering=!0),
this.alphaTest>0&&(i.alphaTest=this.alphaTest),
this.alphaHash===!0&&(i.alphaHash=!0),
this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),
this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),
this.forceSinglePass===!0&&(i.forceSinglePass=!0),
this.wireframe===!0&&(i.wireframe=!0),
this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),
this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),
this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),
this.flatShading===!0&&(i.flatShading=!0),
this.visible===!1&&(i.visible=!1),
this.toneMapped===!1&&(i.toneMapped=!1),
this.fog===!1&&(i.fog=!1),
Object.keys(this.userData).length>0&&(i.userData=this.userData);
function r(s){
const o=[];
for(const a in s){
const l=s[a];
delete l.metadata,
o.push(l)
}
return o
}
if(n){
const s=r(e.textures),
o=r(e.images);
s.length>0&&(i.textures=s),
o.length>0&&(i.images=o)
}
return i
}
clone(){
return new this.constructor().copy(this)
}
copy(e){
this.name=e.name,
this.blending=e.blending,
this.side=e.side,
this.vertexColors=e.vertexColors,
this.opacity=e.opacity,
this.transparent=e.transparent,
this.blendSrc=e.blendSrc,
this.blendDst=e.blendDst,
this.blendEquation=e.blendEquation,
this.blendSrcAlpha=e.blendSrcAlpha,
this.blendDstAlpha=e.blendDstAlpha,
this.blendEquationAlpha=e.blendEquationAlpha,
this.blendColor.copy(e.blendColor),
this.blendAlpha=e.blendAlpha,
this.depthFunc=e.depthFunc,
this.depthTest=e.depthTest,
this.depthWrite=e.depthWrite,
this.stencilWriteMask=e.stencilWriteMask,
this.stencilFunc=e.stencilFunc,
this.stencilRef=e.stencilRef,
this.stencilFuncMask=e.stencilFuncMask,
this.stencilFail=e.stencilFail,
this.stencilZFail=e.stencilZFail,
this.stencilZPass=e.stencilZPass,
this.stencilWrite=e.stencilWrite;
const n=e.clippingPlanes;
let i=null;
if(n!==null){
const r=n.length;
i=new Array(r);
for(let s=0;
s!==r;
++s)i[s]=n[s].clone()
}
return this.clippingPlanes=i,
this.clipIntersection=e.clipIntersection,
this.clipShadows=e.clipShadows,
this.shadowSide=e.shadowSide,
this.colorWrite=e.colorWrite,
this.precision=e.precision,
this.polygonOffset=e.polygonOffset,
this.polygonOffsetFactor=e.polygonOffsetFactor,
this.polygonOffsetUnits=e.polygonOffsetUnits,
this.dithering=e.dithering,
this.alphaTest=e.alphaTest,
this.alphaHash=e.alphaHash,
this.alphaToCoverage=e.alphaToCoverage,
this.premultipliedAlpha=e.premultipliedAlpha,
this.forceSinglePass=e.forceSinglePass,
this.visible=e.visible,
this.toneMapped=e.toneMapped,
this.userData=JSON.parse(JSON.stringify(e.userData)),
this
}
dispose(){
this.dispatchEvent({
type:"dispose"
}
)
}
set needsUpdate(e){
e===!0&&this.version++
}

}
class uo extends ia{
constructor(e){
super(),
this.isMeshBasicMaterial=!0,
this.type="MeshBasicMaterial",
this.color=new tt(16777215),
this.map=null,
this.lightMap=null,
this.lightMapIntensity=1,
this.aoMap=null,
this.aoMapIntensity=1,
this.specularMap=null,
this.alphaMap=null,
this.envMap=null,
this.envMapRotation=new er,
this.combine=BS,
this.reflectivity=1,
this.refractionRatio=.98,
this.wireframe=!1,
this.wireframeLinewidth=1,
this.wireframeLinecap="round",
this.wireframeLinejoin="round",
this.fog=!0,
this.setValues(e)
}
copy(e){
return super.copy(e),
this.color.copy(e.color),
this.map=e.map,
this.lightMap=e.lightMap,
this.lightMapIntensity=e.lightMapIntensity,
this.aoMap=e.aoMap,
this.aoMapIntensity=e.aoMapIntensity,
this.specularMap=e.specularMap,
this.alphaMap=e.alphaMap,
this.envMap=e.envMap,
this.envMapRotation.copy(e.envMapRotation),
this.combine=e.combine,
this.reflectivity=e.reflectivity,
this.refractionRatio=e.refractionRatio,
this.wireframe=e.wireframe,
this.wireframeLinewidth=e.wireframeLinewidth,
this.wireframeLinecap=e.wireframeLinecap,
this.wireframeLinejoin=e.wireframeLinejoin,
this.fog=e.fog,
this
}

}
const Dt=new z,
ic=new Ve;
let qR=0;
class In{
constructor(e,
n,
i=!1){
if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
this.isBufferAttribute=!0,
Object.defineProperty(this,
"id",
{
value:qR++
}
),
this.name="",
this.array=e,
this.itemSize=n,
this.count=e!==void 0?e.length/n:0,
this.normalized=i,
this.usage=Lv,
this.updateRanges=[],
this.gpuType=Wi,
this.version=0
}
onUploadCallback(){

}
set needsUpdate(e){
e===!0&&this.version++
}
setUsage(e){
return this.usage=e,
this
}
addUpdateRange(e,
n){
this.updateRanges.push({
start:e,
count:n
}
)
}
clearUpdateRanges(){
this.updateRanges.length=0
}
copy(e){
return this.name=e.name,
this.array=new e.array.constructor(e.array),
this.itemSize=e.itemSize,
this.count=e.count,
this.normalized=e.normalized,
this.usage=e.usage,
this.gpuType=e.gpuType,
this
}
copyAt(e,
n,
i){
e*=this.itemSize,
i*=n.itemSize;
for(let r=0,
s=this.itemSize;
r<s;
r++)this.array[e+r]=n.array[i+r];
return this
}
copyArray(e){
return this.array.set(e),
this
}
applyMatrix3(e){
if(this.itemSize===2)for(let n=0,
i=this.count;
n<i;
n++)ic.fromBufferAttribute(this,
n),
ic.applyMatrix3(e),
this.setXY(n,
ic.x,
ic.y);
else if(this.itemSize===3)for(let n=0,
i=this.count;
n<i;
n++)Dt.fromBufferAttribute(this,
n),
Dt.applyMatrix3(e),
this.setXYZ(n,
Dt.x,
Dt.y,
Dt.z);
return this
}
applyMatrix4(e){
for(let n=0,
i=this.count;
n<i;
n++)Dt.fromBufferAttribute(this,
n),
Dt.applyMatrix4(e),
this.setXYZ(n,
Dt.x,
Dt.y,
Dt.z);
return this
}
applyNormalMatrix(e){
for(let n=0,
i=this.count;
n<i;
n++)Dt.fromBufferAttribute(this,
n),
Dt.applyNormalMatrix(e),
this.setXYZ(n,
Dt.x,
Dt.y,
Dt.z);
return this
}
transformDirection(e){
for(let n=0,
i=this.count;
n<i;
n++)Dt.fromBufferAttribute(this,
n),
Dt.transformDirection(e),
this.setXYZ(n,
Dt.x,
Dt.y,
Dt.z);
return this
}
set(e,
n=0){
return this.array.set(e,
n),
this
}
getComponent(e,
n){
let i=this.array[e*this.itemSize+n];
return this.normalized&&(i=$s(i,
this.array)),
i
}
setComponent(e,
n,
i){
return this.normalized&&(i=rn(i,
this.array)),
this.array[e*this.itemSize+n]=i,
this
}
getX(e){
let n=this.array[e*this.itemSize];
return this.normalized&&(n=$s(n,
this.array)),
n
}
setX(e,
n){
return this.normalized&&(n=rn(n,
this.array)),
this.array[e*this.itemSize]=n,
this
}
getY(e){
let n=this.array[e*this.itemSize+1];
return this.normalized&&(n=$s(n,
this.array)),
n
}
setY(e,
n){
return this.normalized&&(n=rn(n,
this.array)),
this.array[e*this.itemSize+1]=n,
this
}
getZ(e){
let n=this.array[e*this.itemSize+2];
return this.normalized&&(n=$s(n,
this.array)),
n
}
setZ(e,
n){
return this.normalized&&(n=rn(n,
this.array)),
this.array[e*this.itemSize+2]=n,
this
}
getW(e){
let n=this.array[e*this.itemSize+3];
return this.normalized&&(n=$s(n,
this.array)),
n
}
setW(e,
n){
return this.normalized&&(n=rn(n,
this.array)),
this.array[e*this.itemSize+3]=n,
this
}
setXY(e,
n,
i){
return e*=this.itemSize,
this.normalized&&(n=rn(n,
this.array),
i=rn(i,
this.array)),
this.array[e+0]=n,
this.array[e+1]=i,
this
}
setXYZ(e,
n,
i,
r){
return e*=this.itemSize,
this.normalized&&(n=rn(n,
this.array),
i=rn(i,
this.array),
r=rn(r,
this.array)),
this.array[e+0]=n,
this.array[e+1]=i,
this.array[e+2]=r,
this
}
setXYZW(e,
n,
i,
r,
s){
return e*=this.itemSize,
this.normalized&&(n=rn(n,
this.array),
i=rn(i,
this.array),
r=rn(r,
this.array),
s=rn(s,
this.array)),
this.array[e+0]=n,
this.array[e+1]=i,
this.array[e+2]=r,
this.array[e+3]=s,
this
}
onUpload(e){
return this.onUploadCallback=e,
this
}
clone(){
return new this.constructor(this.array,
this.itemSize).copy(this)
}
toJSON(){
const e={
itemSize:this.itemSize,
type:this.array.constructor.name,
array:Array.from(this.array),
normalized:this.normalized
}
;
return this.name!==""&&(e.name=this.name),
this.usage!==Lv&&(e.usage=this.usage),
e
}

}
class eE extends In{
constructor(e,
n,
i){
super(new Uint16Array(e),
n,
i)
}

}
class tE extends In{
constructor(e,
n,
i){
super(new Uint32Array(e),
n,
i)
}

}
class ci extends In{
constructor(e,
n,
i){
super(new Float32Array(e),
n,
i)
}

}
let $R=0;
const zn=new yt,
ef=new en,
Ws=new z,
Tn=new na,
ya=new na,
zt=new z;
class Nn extends Ds{
constructor(){
super(),
this.isBufferGeometry=!0,
Object.defineProperty(this,
"id",
{
value:$R++
}
),
this.uuid=ta(),
this.name="",
this.type="BufferGeometry",
this.index=null,
this.indirect=null,
this.attributes={

}
,
this.morphAttributes={

}
,
this.morphTargetsRelative=!1,
this.groups=[],
this.boundingBox=null,
this.boundingSphere=null,
this.drawRange={
start:0,
count:1/0
}
,
this.userData={

}

}
getIndex(){
return this.index
}
setIndex(e){
return Array.isArray(e)?this.index=new(ZS(e)?tE:eE)(e,
1):this.index=e,
this
}
setIndirect(e){
return this.indirect=e,
this
}
getIndirect(){
return this.indirect
}
getAttribute(e){
return this.attributes[e]
}
setAttribute(e,
n){
return this.attributes[e]=n,
this
}
deleteAttribute(e){
return delete this.attributes[e],
this
}
hasAttribute(e){
return this.attributes[e]!==void 0
}
addGroup(e,
n,
i=0){
this.groups.push({
start:e,
count:n,
materialIndex:i
}
)
}
clearGroups(){
this.groups=[]
}
setDrawRange(e,
n){
this.drawRange.start=e,
this.drawRange.count=n
}
applyMatrix4(e){
const n=this.attributes.position;
n!==void 0&&(n.applyMatrix4(e),
n.needsUpdate=!0);
const i=this.attributes.normal;
if(i!==void 0){
const s=new He().getNormalMatrix(e);
i.applyNormalMatrix(s),
i.needsUpdate=!0
}
const r=this.attributes.tangent;
return r!==void 0&&(r.transformDirection(e),
r.needsUpdate=!0),
this.boundingBox!==null&&this.computeBoundingBox(),
this.boundingSphere!==null&&this.computeBoundingSphere(),
this
}
applyQuaternion(e){
return zn.makeRotationFromQuaternion(e),
this.applyMatrix4(zn),
this
}
rotateX(e){
return zn.makeRotationX(e),
this.applyMatrix4(zn),
this
}
rotateY(e){
return zn.makeRotationY(e),
this.applyMatrix4(zn),
this
}
rotateZ(e){
return zn.makeRotationZ(e),
this.applyMatrix4(zn),
this
}
translate(e,
n,
i){
return zn.makeTranslation(e,
n,
i),
this.applyMatrix4(zn),
this
}
scale(e,
n,
i){
return zn.makeScale(e,
n,
i),
this.applyMatrix4(zn),
this
}
lookAt(e){
return ef.lookAt(e),
ef.updateMatrix(),
this.applyMatrix4(ef.matrix),
this
}
center(){
return this.computeBoundingBox(),
this.boundingBox.getCenter(Ws).negate(),
this.translate(Ws.x,
Ws.y,
Ws.z),
this
}
setFromPoints(e){
const n=this.getAttribute("position");
if(n===void 0){
const i=[];
for(let r=0,
s=e.length;
r<s;
r++){
const o=e[r];
i.push(o.x,
o.y,
o.z||0)
}
this.setAttribute("position",
new ci(i,
3))
}
else{
const i=Math.min(e.length,
n.count);
for(let r=0;
r<i;
r++){
const s=e[r];
n.setXYZ(r,
s.x,
s.y,
s.z||0)
}
e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
n.needsUpdate=!0
}
return this
}
computeBoundingBox(){
this.boundingBox===null&&(this.boundingBox=new na);
const e=this.attributes.position,
n=this.morphAttributes.position;
if(e&&e.isGLBufferAttribute){
console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
this),
this.boundingBox.set(new z(-1/0,
-1/0,
-1/0),
new z(1/0,
1/0,
1/0));
return
}
if(e!==void 0){
if(this.boundingBox.setFromBufferAttribute(e),
n)for(let i=0,
r=n.length;
i<r;
i++){
const s=n[i];
Tn.setFromBufferAttribute(s),
this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,
Tn.min),
this.boundingBox.expandByPoint(zt),
zt.addVectors(this.boundingBox.max,
Tn.max),
this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(Tn.min),
this.boundingBox.expandByPoint(Tn.max))
}

}
else this.boundingBox.makeEmpty();
(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
this)
}
computeBoundingSphere(){
this.boundingSphere===null&&(this.boundingSphere=new Sl);
const e=this.attributes.position,
n=this.morphAttributes.position;
if(e&&e.isGLBufferAttribute){
console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
this),
this.boundingSphere.set(new z,
1/0);
return
}
if(e){
const i=this.boundingSphere.center;
if(Tn.setFromBufferAttribute(e),
n)for(let s=0,
o=n.length;
s<o;
s++){
const a=n[s];
ya.setFromBufferAttribute(a),
this.morphTargetsRelative?(zt.addVectors(Tn.min,
ya.min),
Tn.expandByPoint(zt),
zt.addVectors(Tn.max,
ya.max),
Tn.expandByPoint(zt)):(Tn.expandByPoint(ya.min),
Tn.expandByPoint(ya.max))
}
Tn.getCenter(i);
let r=0;
for(let s=0,
o=e.count;
s<o;
s++)zt.fromBufferAttribute(e,
s),
r=Math.max(r,
i.distanceToSquared(zt));
if(n)for(let s=0,
o=n.length;
s<o;
s++){
const a=n[s],
l=this.morphTargetsRelative;
for(let c=0,
d=a.count;
c<d;
c++)zt.fromBufferAttribute(a,
c),
l&&(Ws.fromBufferAttribute(e,
c),
zt.add(Ws)),
r=Math.max(r,
i.distanceToSquared(zt))
}
this.boundingSphere.radius=Math.sqrt(r),
isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
this)
}

}
computeTangents(){
const e=this.index,
n=this.attributes;
if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){
console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index,
 position,
 normal or uv)");
return
}
const i=n.position,
r=n.normal,
s=n.uv;
this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",
new In(new Float32Array(4*i.count),
4));
const o=this.getAttribute("tangent"),
a=[],
l=[];
for(let C=0;
C<i.count;
C++)a[C]=new z,
l[C]=new z;
const c=new z,
d=new z,
f=new z,
h=new Ve,
m=new Ve,
_=new Ve,
g=new z,
p=new z;
function u(C,
w,
S){
c.fromBufferAttribute(i,
C),
d.fromBufferAttribute(i,
w),
f.fromBufferAttribute(i,
S),
h.fromBufferAttribute(s,
C),
m.fromBufferAttribute(s,
w),
_.fromBufferAttribute(s,
S),
d.sub(c),
f.sub(c),
m.sub(h),
_.sub(h);
const R=1/(m.x*_.y-_.x*m.y);
isFinite(R)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(f,
-m.y).multiplyScalar(R),
p.copy(f).multiplyScalar(m.x).addScaledVector(d,
-_.x).multiplyScalar(R),
a[C].add(g),
a[w].add(g),
a[S].add(g),
l[C].add(p),
l[w].add(p),
l[S].add(p))
}
let y=this.groups;
y.length===0&&(y=[{
start:0,
count:e.count
}
]);
for(let C=0,
w=y.length;
C<w;
++C){
const S=y[C],
R=S.start,
N=S.count;
for(let k=R,
U=R+N;
k<U;
k+=3)u(e.getX(k+0),
e.getX(k+1),
e.getX(k+2))
}
const v=new z,
x=new z,
E=new z,
A=new z;
function T(C){
E.fromBufferAttribute(r,
C),
A.copy(E);
const w=a[C];
v.copy(w),
v.sub(E.multiplyScalar(E.dot(w))).normalize(),
x.crossVectors(A,
w);
const R=x.dot(l[C])<0?-1:1;
o.setXYZW(C,
v.x,
v.y,
v.z,
R)
}
for(let C=0,
w=y.length;
C<w;
++C){
const S=y[C],
R=S.start,
N=S.count;
for(let k=R,
U=R+N;
k<U;
k+=3)T(e.getX(k+0)),
T(e.getX(k+1)),
T(e.getX(k+2))
}

}
computeVertexNormals(){
const e=this.index,
n=this.getAttribute("position");
if(n!==void 0){
let i=this.getAttribute("normal");
if(i===void 0)i=new In(new Float32Array(n.count*3),
3),
this.setAttribute("normal",
i);
else for(let h=0,
m=i.count;
h<m;
h++)i.setXYZ(h,
0,
0,
0);
const r=new z,
s=new z,
o=new z,
a=new z,
l=new z,
c=new z,
d=new z,
f=new z;
if(e)for(let h=0,
m=e.count;
h<m;
h+=3){
const _=e.getX(h+0),
g=e.getX(h+1),
p=e.getX(h+2);
r.fromBufferAttribute(n,
_),
s.fromBufferAttribute(n,
g),
o.fromBufferAttribute(n,
p),
d.subVectors(o,
s),
f.subVectors(r,
s),
d.cross(f),
a.fromBufferAttribute(i,
_),
l.fromBufferAttribute(i,
g),
c.fromBufferAttribute(i,
p),
a.add(d),
l.add(d),
c.add(d),
i.setXYZ(_,
a.x,
a.y,
a.z),
i.setXYZ(g,
l.x,
l.y,
l.z),
i.setXYZ(p,
c.x,
c.y,
c.z)
}
else for(let h=0,
m=n.count;
h<m;
h+=3)r.fromBufferAttribute(n,
h+0),
s.fromBufferAttribute(n,
h+1),
o.fromBufferAttribute(n,
h+2),
d.subVectors(o,
s),
f.subVectors(r,
s),
d.cross(f),
i.setXYZ(h+0,
d.x,
d.y,
d.z),
i.setXYZ(h+1,
d.x,
d.y,
d.z),
i.setXYZ(h+2,
d.x,
d.y,
d.z);
this.normalizeNormals(),
i.needsUpdate=!0
}

}
normalizeNormals(){
const e=this.attributes.normal;
for(let n=0,
i=e.count;
n<i;
n++)zt.fromBufferAttribute(e,
n),
zt.normalize(),
e.setXYZ(n,
zt.x,
zt.y,
zt.z)
}
toNonIndexed(){
function e(a,
l){
const c=a.array,
d=a.itemSize,
f=a.normalized,
h=new c.constructor(l.length*d);
let m=0,
_=0;
for(let g=0,
p=l.length;
g<p;
g++){
a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*d;
for(let u=0;
u<d;
u++)h[_++]=c[m++]
}
return new In(h,
d,
f)
}
if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),
this;
const n=new Nn,
i=this.index.array,
r=this.attributes;
for(const a in r){
const l=r[a],
c=e(l,
i);
n.setAttribute(a,
c)
}
const s=this.morphAttributes;
for(const a in s){
const l=[],
c=s[a];
for(let d=0,
f=c.length;
d<f;
d++){
const h=c[d],
m=e(h,
i);
l.push(m)
}
n.morphAttributes[a]=l
}
n.morphTargetsRelative=this.morphTargetsRelative;
const o=this.groups;
for(let a=0,
l=o.length;
a<l;
a++){
const c=o[a];
n.addGroup(c.start,
c.count,
c.materialIndex)
}
return n
}
toJSON(){
const e={
metadata:{
version:4.7,
type:"BufferGeometry",
generator:"BufferGeometry.toJSON"
}

}
;
if(e.uuid=this.uuid,
e.type=this.type,
this.name!==""&&(e.name=this.name),
Object.keys(this.userData).length>0&&(e.userData=this.userData),
this.parameters!==void 0){
const l=this.parameters;
for(const c in l)l[c]!==void 0&&(e[c]=l[c]);
return e
}
e.data={
attributes:{

}

}
;
const n=this.index;
n!==null&&(e.data.index={
type:n.array.constructor.name,
array:Array.prototype.slice.call(n.array)
}
);
const i=this.attributes;
for(const l in i){
const c=i[l];
e.data.attributes[l]=c.toJSON(e.data)
}
const r={

}
;
let s=!1;
for(const l in this.morphAttributes){
const c=this.morphAttributes[l],
d=[];
for(let f=0,
h=c.length;
f<h;
f++){
const m=c[f];
d.push(m.toJSON(e.data))
}
d.length>0&&(r[l]=d,
s=!0)
}
s&&(e.data.morphAttributes=r,
e.data.morphTargetsRelative=this.morphTargetsRelative);
const o=this.groups;
o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));
const a=this.boundingSphere;
return a!==null&&(e.data.boundingSphere=a.toJSON()),
e
}
clone(){
return new this.constructor().copy(this)
}
copy(e){
this.index=null,
this.attributes={

}
,
this.morphAttributes={

}
,
this.groups=[],
this.boundingBox=null,
this.boundingSphere=null;
const n={

}
;
this.name=e.name;
const i=e.index;
i!==null&&this.setIndex(i.clone());
const r=e.attributes;
for(const c in r){
const d=r[c];
this.setAttribute(c,
d.clone(n))
}
const s=e.morphAttributes;
for(const c in s){
const d=[],
f=s[c];
for(let h=0,
m=f.length;
h<m;
h++)d.push(f[h].clone(n));
this.morphAttributes[c]=d
}
this.morphTargetsRelative=e.morphTargetsRelative;
const o=e.groups;
for(let c=0,
d=o.length;
c<d;
c++){
const f=o[c];
this.addGroup(f.start,
f.count,
f.materialIndex)
}
const a=e.boundingBox;
a!==null&&(this.boundingBox=a.clone());
const l=e.boundingSphere;
return l!==null&&(this.boundingSphere=l.clone()),
this.drawRange.start=e.drawRange.start,
this.drawRange.count=e.drawRange.count,
this.userData=e.userData,
this
}
dispose(){
this.dispatchEvent({
type:"dispose"
}
)
}

}
const Yv=new yt,
Qr=new El,
rc=new Sl,
qv=new z,
sc=new z,
oc=new z,
ac=new z,
tf=new z,
lc=new z,
$v=new z,
cc=new z;
class Qt extends en{
constructor(e=new Nn,
n=new uo){
super(),
this.isMesh=!0,
this.type="Mesh",
this.geometry=e,
this.material=n,
this.morphTargetDictionary=void 0,
this.morphTargetInfluences=void 0,
this.count=1,
this.updateMorphTargets()
}
copy(e,
n){
return super.copy(e,
n),
e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),
e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({

}
,
e.morphTargetDictionary)),
this.material=Array.isArray(e.material)?e.material.slice():e.material,
this.geometry=e.geometry,
this
}
updateMorphTargets(){
const n=this.geometry.morphAttributes,
i=Object.keys(n);
if(i.length>0){
const r=n[i[0]];
if(r!==void 0){
this.morphTargetInfluences=[],
this.morphTargetDictionary={

}
;
for(let s=0,
o=r.length;
s<o;
s++){
const a=r[s].name||String(s);
this.morphTargetInfluences.push(0),
this.morphTargetDictionary[a]=s
}

}

}

}
getVertexPosition(e,
n){
const i=this.geometry,
r=i.attributes.position,
s=i.morphAttributes.position,
o=i.morphTargetsRelative;
n.fromBufferAttribute(r,
e);
const a=this.morphTargetInfluences;
if(s&&a){
lc.set(0,
0,
0);
for(let l=0,
c=s.length;
l<c;
l++){
const d=a[l],
f=s[l];
d!==0&&(tf.fromBufferAttribute(f,
e),
o?lc.addScaledVector(tf,
d):lc.addScaledVector(tf.sub(n),
d))
}
n.add(lc)
}
return n
}
raycast(e,
n){
const i=this.geometry,
r=this.material,
s=this.matrixWorld;
r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),
rc.copy(i.boundingSphere),
rc.applyMatrix4(s),
Qr.copy(e.ray).recast(e.near),
!(rc.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(rc,
qv)===null||Qr.origin.distanceToSquared(qv)>(e.far-e.near)**2))&&(Yv.copy(s).invert(),
Qr.copy(e.ray).applyMatrix4(Yv),
!(i.boundingBox!==null&&Qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,
n,
Qr)))
}
_computeIntersections(e,
n,
i){
let r;
const s=this.geometry,
o=this.material,
a=s.index,
l=s.attributes.position,
c=s.attributes.uv,
d=s.attributes.uv1,
f=s.attributes.normal,
h=s.groups,
m=s.drawRange;
if(a!==null)if(Array.isArray(o))for(let _=0,
g=h.length;
_<g;
_++){
const p=h[_],
u=o[p.materialIndex],
y=Math.max(p.start,
m.start),
v=Math.min(a.count,
Math.min(p.start+p.count,
m.start+m.count));
for(let x=y,
E=v;
x<E;
x+=3){
const A=a.getX(x),
T=a.getX(x+1),
C=a.getX(x+2);
r=uc(this,
u,
e,
i,
c,
d,
f,
A,
T,
C),
r&&(r.faceIndex=Math.floor(x/3),
r.face.materialIndex=p.materialIndex,
n.push(r))
}

}
else{
const _=Math.max(0,
m.start),
g=Math.min(a.count,
m.start+m.count);
for(let p=_,
u=g;
p<u;
p+=3){
const y=a.getX(p),
v=a.getX(p+1),
x=a.getX(p+2);
r=uc(this,
o,
e,
i,
c,
d,
f,
y,
v,
x),
r&&(r.faceIndex=Math.floor(p/3),
n.push(r))
}

}
else if(l!==void 0)if(Array.isArray(o))for(let _=0,
g=h.length;
_<g;
_++){
const p=h[_],
u=o[p.materialIndex],
y=Math.max(p.start,
m.start),
v=Math.min(l.count,
Math.min(p.start+p.count,
m.start+m.count));
for(let x=y,
E=v;
x<E;
x+=3){
const A=x,
T=x+1,
C=x+2;
r=uc(this,
u,
e,
i,
c,
d,
f,
A,
T,
C),
r&&(r.faceIndex=Math.floor(x/3),
r.face.materialIndex=p.materialIndex,
n.push(r))
}

}
else{
const _=Math.max(0,
m.start),
g=Math.min(l.count,
m.start+m.count);
for(let p=_,
u=g;
p<u;
p+=3){
const y=p,
v=p+1,
x=p+2;
r=uc(this,
o,
e,
i,
c,
d,
f,
y,
v,
x),
r&&(r.faceIndex=Math.floor(p/3),
n.push(r))
}

}

}

}
function KR(t,
e,
n,
i,
r,
s,
o,
a){
let l;
if(e.side===un?l=i.intersectTriangle(o,
s,
r,
!0,
a):l=i.intersectTriangle(r,
s,
o,
e.side===Wr,
a),
l===null)return null;
cc.copy(a),
cc.applyMatrix4(t.matrixWorld);
const c=n.ray.origin.distanceTo(cc);
return c<n.near||c>n.far?null:{
distance:c,
point:cc.clone(),
object:t
}

}
function uc(t,
e,
n,
i,
r,
s,
o,
a,
l,
c){
t.getVertexPosition(a,
sc),
t.getVertexPosition(l,
oc),
t.getVertexPosition(c,
ac);
const d=KR(t,
e,
n,
i,
sc,
oc,
ac,
$v);
if(d){
const f=new z;
ri.getBarycoord($v,
sc,
oc,
ac,
f),
r&&(d.uv=ri.getInterpolatedAttribute(r,
a,
l,
c,
f,
new Ve)),
s&&(d.uv1=ri.getInterpolatedAttribute(s,
a,
l,
c,
f,
new Ve)),
o&&(d.normal=ri.getInterpolatedAttribute(o,
a,
l,
c,
f,
new z),
d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));
const h={
a,
b:l,
c,
normal:new z,
materialIndex:0
}
;
ri.getNormal(sc,
oc,
ac,
h.normal),
d.face=h,
d.barycoord=f
}
return d
}
class Ml extends Nn{
constructor(e=1,
n=1,
i=1,
r=1,
s=1,
o=1){
super(),
this.type="BoxGeometry",
this.parameters={
width:e,
height:n,
depth:i,
widthSegments:r,
heightSegments:s,
depthSegments:o
}
;
const a=this;
r=Math.floor(r),
s=Math.floor(s),
o=Math.floor(o);
const l=[],
c=[],
d=[],
f=[];
let h=0,
m=0;
_("z",
"y",
"x",
-1,
-1,
i,
n,
e,
o,
s,
0),
_("z",
"y",
"x",
1,
-1,
i,
n,
-e,
o,
s,
1),
_("x",
"z",
"y",
1,
1,
e,
i,
n,
r,
o,
2),
_("x",
"z",
"y",
1,
-1,
e,
i,
-n,
r,
o,
3),
_("x",
"y",
"z",
1,
-1,
e,
n,
i,
r,
s,
4),
_("x",
"y",
"z",
-1,
-1,
e,
n,
-i,
r,
s,
5),
this.setIndex(l),
this.setAttribute("position",
new ci(c,
3)),
this.setAttribute("normal",
new ci(d,
3)),
this.setAttribute("uv",
new ci(f,
2));
function _(g,
p,
u,
y,
v,
x,
E,
A,
T,
C,
w){
const S=x/T,
R=E/C,
N=x/2,
k=E/2,
U=A/2,
W=T+1,
H=C+1;
let Y=0,
D=0;
const G=new z;
for(let $=0;
$<H;
$++){
const te=$*R-k;
for(let ge=0;
ge<W;
ge++){
const Xe=ge*S-N;
G[g]=Xe*y,
G[p]=te*v,
G[u]=U,
c.push(G.x,
G.y,
G.z),
G[g]=0,
G[p]=0,
G[u]=A>0?1:-1,
d.push(G.x,
G.y,
G.z),
f.push(ge/T),
f.push(1-$/C),
Y+=1
}

}
for(let $=0;
$<C;
$++)for(let te=0;
te<T;
te++){
const ge=h+te+W*$,
Xe=h+te+W*($+1),
ke=h+(te+1)+W*($+1),
K=h+(te+1)+W*$;
l.push(ge,
Xe,
K),
l.push(Xe,
ke,
K),
D+=6
}
a.addGroup(m,
D,
w),
m+=D,
h+=Y
}

}
copy(e){
return super.copy(e),
this.parameters=Object.assign({

}
,
e.parameters),
this
}
static fromJSON(e){
return new Ml(e.width,
e.height,
e.depth,
e.widthSegments,
e.heightSegments,
e.depthSegments)
}

}
function qo(t){
const e={

}
;
for(const n in t){
e[n]={

}
;
for(const i in t[n]){
const r=t[n][i];
r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r
}

}
return e
}
function sn(t){
const e={

}
;
for(let n=0;
n<t.length;
n++){
const i=qo(t[n]);
for(const r in i)e[r]=i[r]
}
return e
}
function ZR(t){
const e=[];
for(let n=0;
n<t.length;
n++)e.push(t[n].clone());
return e
}
function nE(t){
const e=t.getRenderTarget();
return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace
}
const QR={
clone:qo,
merge:sn
}
;
var JR=`void main() {

	gl_Position = projectionMatrix * modelViewMatrix * vec4( position,
 1.0 );


}
`,
eP=`void main() {

	gl_FragColor = vec4( 1.0,
 0.0,
 0.0,
 1.0 );


}
`;
class tr extends ia{
constructor(e){
super(),
this.isShaderMaterial=!0,
this.type="ShaderMaterial",
this.defines={

}
,
this.uniforms={

}
,
this.uniformsGroups=[],
this.vertexShader=JR,
this.fragmentShader=eP,
this.linewidth=1,
this.wireframe=!1,
this.wireframeLinewidth=1,
this.fog=!1,
this.lights=!1,
this.clipping=!1,
this.forceSinglePass=!0,
this.extensions={
clipCullDistance:!1,
multiDraw:!1
}
,
this.defaultAttributeValues={
color:[1,
1,
1],
uv:[0,
0],
uv1:[0,
0]
}
,
this.index0AttributeName=void 0,
this.uniformsNeedUpdate=!1,
this.glslVersion=null,
e!==void 0&&this.setValues(e)
}
copy(e){
return super.copy(e),
this.fragmentShader=e.fragmentShader,
this.vertexShader=e.vertexShader,
this.uniforms=qo(e.uniforms),
this.uniformsGroups=ZR(e.uniformsGroups),
this.defines=Object.assign({

}
,
e.defines),
this.wireframe=e.wireframe,
this.wireframeLinewidth=e.wireframeLinewidth,
this.fog=e.fog,
this.lights=e.lights,
this.clipping=e.clipping,
this.extensions=Object.assign({

}
,
e.extensions),
this.glslVersion=e.glslVersion,
this
}
toJSON(e){
const n=super.toJSON(e);
n.glslVersion=this.glslVersion,
n.uniforms={

}
;
for(const r in this.uniforms){
const o=this.uniforms[r].value;
o&&o.isTexture?n.uniforms[r]={
type:"t",
value:o.toJSON(e).uuid
}
:o&&o.isColor?n.uniforms[r]={
type:"c",
value:o.getHex()
}
:o&&o.isVector2?n.uniforms[r]={
type:"v2",
value:o.toArray()
}
:o&&o.isVector3?n.uniforms[r]={
type:"v3",
value:o.toArray()
}
:o&&o.isVector4?n.uniforms[r]={
type:"v4",
value:o.toArray()
}
:o&&o.isMatrix3?n.uniforms[r]={
type:"m3",
value:o.toArray()
}
:o&&o.isMatrix4?n.uniforms[r]={
type:"m4",
value:o.toArray()
}
:n.uniforms[r]={
value:o
}

}
Object.keys(this.defines).length>0&&(n.defines=this.defines),
n.vertexShader=this.vertexShader,
n.fragmentShader=this.fragmentShader,
n.lights=this.lights,
n.clipping=this.clipping;
const i={

}
;
for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);
return Object.keys(i).length>0&&(n.extensions=i),
n
}

}
class iE extends en{
constructor(){
super(),
this.isCamera=!0,
this.type="Camera",
this.matrixWorldInverse=new yt,
this.projectionMatrix=new yt,
this.projectionMatrixInverse=new yt,
this.coordinateSystem=Mi,
this._reversedDepth=!1
}
get reversedDepth(){
return this._reversedDepth
}
copy(e,
n){
return super.copy(e,
n),
this.matrixWorldInverse.copy(e.matrixWorldInverse),
this.projectionMatrix.copy(e.projectionMatrix),
this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
this.coordinateSystem=e.coordinateSystem,
this
}
getWorldDirection(e){
return super.getWorldDirection(e).negate()
}
updateMatrixWorld(e){
super.updateMatrixWorld(e),
this.matrixWorldInverse.copy(this.matrixWorld).invert()
}
updateWorldMatrix(e,
n){
super.updateWorldMatrix(e,
n),
this.matrixWorldInverse.copy(this.matrixWorld).invert()
}
clone(){
return new this.constructor().copy(this)
}

}
const dr=new z,
Kv=new Ve,
Zv=new Ve;
class Wn extends iE{
constructor(e=50,
n=1,
i=.1,
r=2e3){
super(),
this.isPerspectiveCamera=!0,
this.type="PerspectiveCamera",
this.fov=e,
this.zoom=1,
this.near=i,
this.far=r,
this.focus=10,
this.aspect=n,
this.view=null,
this.filmGauge=35,
this.filmOffset=0,
this.updateProjectionMatrix()
}
copy(e,
n){
return super.copy(e,
n),
this.fov=e.fov,
this.zoom=e.zoom,
this.near=e.near,
this.far=e.far,
this.focus=e.focus,
this.aspect=e.aspect,
this.view=e.view===null?null:Object.assign({

}
,
e.view),
this.filmGauge=e.filmGauge,
this.filmOffset=e.filmOffset,
this
}
setFocalLength(e){
const n=.5*this.getFilmHeight()/e;
this.fov=ul*2*Math.atan(n),
this.updateProjectionMatrix()
}
getFocalLength(){
const e=Math.tan(Fa*.5*this.fov);
return .5*this.getFilmHeight()/e
}
getEffectiveFOV(){
return ul*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)
}
getFilmWidth(){
return this.filmGauge*Math.min(this.aspect,
1)
}
getFilmHeight(){
return this.filmGauge/Math.max(this.aspect,
1)
}
getViewBounds(e,
n,
i){
dr.set(-1,
-1,
.5).applyMatrix4(this.projectionMatrixInverse),
n.set(dr.x,
dr.y).multiplyScalar(-e/dr.z),
dr.set(1,
1,
.5).applyMatrix4(this.projectionMatrixInverse),
i.set(dr.x,
dr.y).multiplyScalar(-e/dr.z)
}
getViewSize(e,
n){
return this.getViewBounds(e,
Kv,
Zv),
n.subVectors(Zv,
Kv)
}
setViewOffset(e,
n,
i,
r,
s,
o){
this.aspect=e/n,
this.view===null&&(this.view={
enabled:!0,
fullWidth:1,
fullHeight:1,
offsetX:0,
offsetY:0,
width:1,
height:1
}
),
this.view.enabled=!0,
this.view.fullWidth=e,
this.view.fullHeight=n,
this.view.offsetX=i,
this.view.offsetY=r,
this.view.width=s,
this.view.height=o,
this.updateProjectionMatrix()
}
clearViewOffset(){
this.view!==null&&(this.view.enabled=!1),
this.updateProjectionMatrix()
}
updateProjectionMatrix(){
const e=this.near;
let n=e*Math.tan(Fa*.5*this.fov)/this.zoom,
i=2*n,
r=this.aspect*i,
s=-.5*r;
const o=this.view;
if(this.view!==null&&this.view.enabled){
const l=o.fullWidth,
c=o.fullHeight;
s+=o.offsetX*r/l,
n-=o.offsetY*i/c,
r*=o.width/l,
i*=o.height/c
}
const a=this.filmOffset;
a!==0&&(s+=e*a/this.getFilmWidth()),
this.projectionMatrix.makePerspective(s,
s+r,
n,
n-i,
e,
this.far,
this.coordinateSystem,
this.reversedDepth),
this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
}
toJSON(e){
const n=super.toJSON(e);
return n.object.fov=this.fov,
n.object.zoom=this.zoom,
n.object.near=this.near,
n.object.far=this.far,
n.object.focus=this.focus,
n.object.aspect=this.aspect,
this.view!==null&&(n.object.view=Object.assign({

}
,
this.view)),
n.object.filmGauge=this.filmGauge,
n.object.filmOffset=this.filmOffset,
n
}

}
const Xs=-90,
js=1;
class tP extends en{
constructor(e,
n,
i){
super(),
this.type="CubeCamera",
this.renderTarget=i,
this.coordinateSystem=null,
this.activeMipmapLevel=0;
const r=new Wn(Xs,
js,
e,
n);
r.layers=this.layers,
this.add(r);
const s=new Wn(Xs,
js,
e,
n);
s.layers=this.layers,
this.add(s);
const o=new Wn(Xs,
js,
e,
n);
o.layers=this.layers,
this.add(o);
const a=new Wn(Xs,
js,
e,
n);
a.layers=this.layers,
this.add(a);
const l=new Wn(Xs,
js,
e,
n);
l.layers=this.layers,
this.add(l);
const c=new Wn(Xs,
js,
e,
n);
c.layers=this.layers,
this.add(c)
}
updateCoordinateSystem(){
const e=this.coordinateSystem,
n=this.children.concat(),
[i,
r,
s,
o,
a,
l]=n;
for(const c of n)this.remove(c);
if(e===Mi)i.up.set(0,
1,
0),
i.lookAt(1,
0,
0),
r.up.set(0,
1,
0),
r.lookAt(-1,
0,
0),
s.up.set(0,
0,
-1),
s.lookAt(0,
1,
0),
o.up.set(0,
0,
1),
o.lookAt(0,
-1,
0),
a.up.set(0,
1,
0),
a.lookAt(0,
0,
1),
l.up.set(0,
1,
0),
l.lookAt(0,
0,
-1);
else if(e===vu)i.up.set(0,
-1,
0),
i.lookAt(-1,
0,
0),
r.up.set(0,
-1,
0),
r.lookAt(1,
0,
0),
s.up.set(0,
0,
1),
s.lookAt(0,
1,
0),
o.up.set(0,
0,
-1),
o.lookAt(0,
-1,
0),
a.up.set(0,
-1,
0),
a.lookAt(0,
0,
1),
l.up.set(0,
-1,
0),
l.lookAt(0,
0,
-1);
else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);
for(const c of n)this.add(c),
c.updateMatrixWorld()
}
update(e,
n){
this.parent===null&&this.updateMatrixWorld();
const{
renderTarget:i,
activeMipmapLevel:r
}
=this;
this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,
this.updateCoordinateSystem());
const[s,
o,
a,
l,
c,
d]=this.children,
f=e.getRenderTarget(),
h=e.getActiveCubeFace(),
m=e.getActiveMipmapLevel(),
_=e.xr.enabled;
e.xr.enabled=!1;
const g=i.texture.generateMipmaps;
i.texture.generateMipmaps=!1,
e.setRenderTarget(i,
0,
r),
e.render(n,
s),
e.setRenderTarget(i,
1,
r),
e.render(n,
o),
e.setRenderTarget(i,
2,
r),
e.render(n,
a),
e.setRenderTarget(i,
3,
r),
e.render(n,
l),
e.setRenderTarget(i,
4,
r),
e.render(n,
c),
i.texture.generateMipmaps=g,
e.setRenderTarget(i,
5,
r),
e.render(n,
d),
e.setRenderTarget(f,
h,
m),
e.xr.enabled=_,
i.texture.needsPMREMUpdate=!0
}

}
class rE extends xn{
constructor(e=[],
n=Xo,
i,
r,
s,
o,
a,
l,
c,
d){
super(e,
n,
i,
r,
s,
o,
a,
l,
c,
d),
this.isCubeTexture=!0,
this.flipY=!1
}
get images(){
return this.image
}
set images(e){
this.image=e
}

}
class nP extends bs{
constructor(e=1,
n={

}
){
super(e,
e,
n),
this.isWebGLCubeRenderTarget=!0;
const i={
width:e,
height:e,
depth:1
}
,
r=[i,
i,
i,
i,
i,
i];
this.texture=new rE(r),
this._setTextureOptions(n),
this.texture.isRenderTargetTexture=!0
}
fromEquirectangularTexture(e,
n){
this.texture.type=n.type,
this.texture.colorSpace=n.colorSpace,
this.texture.generateMipmaps=n.generateMipmaps,
this.texture.minFilter=n.minFilter,
this.texture.magFilter=n.magFilter;
const i={
uniforms:{
tEquirect:{
value:null
}

}
,
vertexShader:`

				varying vec3 vWorldDirection;


				vec3 transformDirection( in vec3 dir,
 in mat4 matrix ) {


					return normalize( ( matrix * vec4( dir,
 0.0 ) ).xyz );


				
}


				void main() {


					vWorldDirection = transformDirection( position,
 modelMatrix );


					#include <begin_vertex>
					#include <project_vertex>

				
}

			`,
fragmentShader:`

				uniform sampler2D tEquirect;


				varying vec3 vWorldDirection;


				#include <common>

				void main() {


					vec3 direction = normalize( vWorldDirection );


					vec2 sampleUV = equirectUv( direction );


					gl_FragColor = texture2D( tEquirect,
 sampleUV );


				
}

			`
}
,
r=new Ml(5,
5,
5),
s=new tr({
name:"CubemapFromEquirect",
uniforms:qo(i.uniforms),
vertexShader:i.vertexShader,
fragmentShader:i.fragmentShader,
side:un,
blending:Fr
}
);
s.uniforms.tEquirect.value=n;
const o=new Qt(r,
s),
a=n.minFilter;
return n.minFilter===ds&&(n.minFilter=Ei),
new tP(1,
10,
this).update(e,
o),
n.minFilter=a,
o.geometry.dispose(),
o.material.dispose(),
this
}
clear(e,
n=!0,
i=!0,
r=!0){
const s=e.getRenderTarget();
for(let o=0;
o<6;
o++)e.setRenderTarget(this,
o),
e.clear(n,
i,
r);
e.setRenderTarget(s)
}

}
class Cr extends en{
constructor(){
super(),
this.isGroup=!0,
this.type="Group"
}

}
const iP={
type:"move"
}
;
class nf{
constructor(){
this._targetRay=null,
this._grip=null,
this._hand=null
}
getHandSpace(){
return this._hand===null&&(this._hand=new Cr,
this._hand.matrixAutoUpdate=!1,
this._hand.visible=!1,
this._hand.joints={

}
,
this._hand.inputState={
pinching:!1
}
),
this._hand
}
getTargetRaySpace(){
return this._targetRay===null&&(this._targetRay=new Cr,
this._targetRay.matrixAutoUpdate=!1,
this._targetRay.visible=!1,
this._targetRay.hasLinearVelocity=!1,
this._targetRay.linearVelocity=new z,
this._targetRay.hasAngularVelocity=!1,
this._targetRay.angularVelocity=new z),
this._targetRay
}
getGripSpace(){
return this._grip===null&&(this._grip=new Cr,
this._grip.matrixAutoUpdate=!1,
this._grip.visible=!1,
this._grip.hasLinearVelocity=!1,
this._grip.linearVelocity=new z,
this._grip.hasAngularVelocity=!1,
this._grip.angularVelocity=new z),
this._grip
}
dispatchEvent(e){
return this._targetRay!==null&&this._targetRay.dispatchEvent(e),
this._grip!==null&&this._grip.dispatchEvent(e),
this._hand!==null&&this._hand.dispatchEvent(e),
this
}
connect(e){
if(e&&e.hand){
const n=this._hand;
if(n)for(const i of e.hand.values())this._getHandJoint(n,
i)
}
return this.dispatchEvent({
type:"connected",
data:e
}
),
this
}
disconnect(e){
return this.dispatchEvent({
type:"disconnected",
data:e
}
),
this._targetRay!==null&&(this._targetRay.visible=!1),
this._grip!==null&&(this._grip.visible=!1),
this._hand!==null&&(this._hand.visible=!1),
this
}
update(e,
n,
i){
let r=null,
s=null,
o=null;
const a=this._targetRay,
l=this._grip,
c=this._hand;
if(e&&n.session.visibilityState!=="visible-blurred"){
if(c&&e.hand){
o=!0;
for(const g of e.hand.values()){
const p=n.getJointPose(g,
i),
u=this._getHandJoint(c,
g);
p!==null&&(u.matrix.fromArray(p.transform.matrix),
u.matrix.decompose(u.position,
u.rotation,
u.scale),
u.matrixWorldNeedsUpdate=!0,
u.jointRadius=p.radius),
u.visible=p!==null
}
const d=c.joints["index-finger-tip"],
f=c.joints["thumb-tip"],
h=d.position.distanceTo(f.position),
m=.02,
_=.005;
c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,
this.dispatchEvent({
type:"pinchend",
handedness:e.handedness,
target:this
}
)):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,
this.dispatchEvent({
type:"pinchstart",
handedness:e.handedness,
target:this
}
))
}
else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,
i),
s!==null&&(l.matrix.fromArray(s.transform.matrix),
l.matrix.decompose(l.position,
l.rotation,
l.scale),
l.matrixWorldNeedsUpdate=!0,
s.linearVelocity?(l.hasLinearVelocity=!0,
l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,
s.angularVelocity?(l.hasAngularVelocity=!0,
l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));
a!==null&&(r=n.getPose(e.targetRaySpace,
i),
r===null&&s!==null&&(r=s),
r!==null&&(a.matrix.fromArray(r.transform.matrix),
a.matrix.decompose(a.position,
a.rotation,
a.scale),
a.matrixWorldNeedsUpdate=!0,
r.linearVelocity?(a.hasLinearVelocity=!0,
a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,
r.angularVelocity?(a.hasAngularVelocity=!0,
a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,
this.dispatchEvent(iP)))
}
return a!==null&&(a.visible=r!==null),
l!==null&&(l.visible=s!==null),
c!==null&&(c.visible=o!==null),
this
}
_getHandJoint(e,
n){
if(e.joints[n.jointName]===void 0){
const i=new Cr;
i.matrixAutoUpdate=!1,
i.visible=!1,
e.joints[n.jointName]=i,
e.add(i)
}
return e.joints[n.jointName]
}

}
class rP extends en{
constructor(){
super(),
this.isScene=!0,
this.type="Scene",
this.background=null,
this.environment=null,
this.fog=null,
this.backgroundBlurriness=0,
this.backgroundIntensity=1,
this.backgroundRotation=new er,
this.environmentIntensity=1,
this.environmentRotation=new er,
this.overrideMaterial=null,
typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",
{
detail:this
}
))
}
copy(e,
n){
return super.copy(e,
n),
e.background!==null&&(this.background=e.background.clone()),
e.environment!==null&&(this.environment=e.environment.clone()),
e.fog!==null&&(this.fog=e.fog.clone()),
this.backgroundBlurriness=e.backgroundBlurriness,
this.backgroundIntensity=e.backgroundIntensity,
this.backgroundRotation.copy(e.backgroundRotation),
this.environmentIntensity=e.environmentIntensity,
this.environmentRotation.copy(e.environmentRotation),
e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),
this.matrixAutoUpdate=e.matrixAutoUpdate,
this
}
toJSON(e){
const n=super.toJSON(e);
return this.fog!==null&&(n.object.fog=this.fog.toJSON()),
this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),
this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),
n.object.backgroundRotation=this.backgroundRotation.toArray(),
this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),
n.object.environmentRotation=this.environmentRotation.toArray(),
n
}

}
const rf=new z,
sP=new z,
oP=new He;
class gr{
constructor(e=new z(1,
0,
0),
n=0){
this.isPlane=!0,
this.normal=e,
this.constant=n
}
set(e,
n){
return this.normal.copy(e),
this.constant=n,
this
}
setComponents(e,
n,
i,
r){
return this.normal.set(e,
n,
i),
this.constant=r,
this
}
setFromNormalAndCoplanarPoint(e,
n){
return this.normal.copy(e),
this.constant=-n.dot(this.normal),
this
}
setFromCoplanarPoints(e,
n,
i){
const r=rf.subVectors(i,
n).cross(sP.subVectors(e,
n)).normalize();
return this.setFromNormalAndCoplanarPoint(r,
e),
this
}
copy(e){
return this.normal.copy(e.normal),
this.constant=e.constant,
this
}
normalize(){
const e=1/this.normal.length();
return this.normal.multiplyScalar(e),
this.constant*=e,
this
}
negate(){
return this.constant*=-1,
this.normal.negate(),
this
}
distanceToPoint(e){
return this.normal.dot(e)+this.constant
}
distanceToSphere(e){
return this.distanceToPoint(e.center)-e.radius
}
projectPoint(e,
n){
return n.copy(e).addScaledVector(this.normal,
-this.distanceToPoint(e))
}
intersectLine(e,
n){
const i=e.delta(rf),
r=this.normal.dot(i);
if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;
const s=-(e.start.dot(this.normal)+this.constant)/r;
return s<0||s>1?null:n.copy(e.start).addScaledVector(i,
s)
}
intersectsLine(e){
const n=this.distanceToPoint(e.start),
i=this.distanceToPoint(e.end);
return n<0&&i>0||i<0&&n>0
}
intersectsBox(e){
return e.intersectsPlane(this)
}
intersectsSphere(e){
return e.intersectsPlane(this)
}
coplanarPoint(e){
return e.copy(this.normal).multiplyScalar(-this.constant)
}
applyMatrix4(e,
n){
const i=n||oP.getNormalMatrix(e),
r=this.coplanarPoint(rf).applyMatrix4(e),
s=this.normal.applyMatrix3(i).normalize();
return this.constant=-r.dot(s),
this
}
translate(e){
return this.constant-=e.dot(this.normal),
this
}
equals(e){
return e.normal.equals(this.normal)&&e.constant===this.constant
}
clone(){
return new this.constructor().copy(this)
}

}
const Jr=new Sl,
aP=new Ve(.5,
.5),
dc=new z;
class sE{
constructor(e=new gr,
n=new gr,
i=new gr,
r=new gr,
s=new gr,
o=new gr){
this.planes=[e,
n,
i,
r,
s,
o]
}
set(e,
n,
i,
r,
s,
o){
const a=this.planes;
return a[0].copy(e),
a[1].copy(n),
a[2].copy(i),
a[3].copy(r),
a[4].copy(s),
a[5].copy(o),
this
}
copy(e){
const n=this.planes;
for(let i=0;
i<6;
i++)n[i].copy(e.planes[i]);
return this
}
setFromProjectionMatrix(e,
n=Mi,
i=!1){
const r=this.planes,
s=e.elements,
o=s[0],
a=s[1],
l=s[2],
c=s[3],
d=s[4],
f=s[5],
h=s[6],
m=s[7],
_=s[8],
g=s[9],
p=s[10],
u=s[11],
y=s[12],
v=s[13],
x=s[14],
E=s[15];
if(r[0].setComponents(c-o,
m-d,
u-_,
E-y).normalize(),
r[1].setComponents(c+o,
m+d,
u+_,
E+y).normalize(),
r[2].setComponents(c+a,
m+f,
u+g,
E+v).normalize(),
r[3].setComponents(c-a,
m-f,
u-g,
E-v).normalize(),
i)r[4].setComponents(l,
h,
p,
x).normalize(),
r[5].setComponents(c-l,
m-h,
u-p,
E-x).normalize();
else if(r[4].setComponents(c-l,
m-h,
u-p,
E-x).normalize(),
n===Mi)r[5].setComponents(c+l,
m+h,
u+p,
E+x).normalize();
else if(n===vu)r[5].setComponents(l,
h,
p,
x).normalize();
else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);
return this
}
intersectsObject(e){
if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),
Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
else{
const n=e.geometry;
n.boundingSphere===null&&n.computeBoundingSphere(),
Jr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)
}
return this.intersectsSphere(Jr)
}
intersectsSprite(e){
Jr.center.set(0,
0,
0);
const n=aP.distanceTo(e.center);
return Jr.radius=.7071067811865476+n,
Jr.applyMatrix4(e.matrixWorld),
this.intersectsSphere(Jr)
}
intersectsSphere(e){
const n=this.planes,
i=e.center,
r=-e.radius;
for(let s=0;
s<6;
s++)if(n[s].distanceToPoint(i)<r)return!1;
return!0
}
intersectsBox(e){
const n=this.planes;
for(let i=0;
i<6;
i++){
const r=n[i];
if(dc.x=r.normal.x>0?e.max.x:e.min.x,
dc.y=r.normal.y>0?e.max.y:e.min.y,
dc.z=r.normal.z>0?e.max.z:e.min.z,
r.distanceToPoint(dc)<0)return!1
}
return!0
}
containsPoint(e){
const n=this.planes;
for(let i=0;
i<6;
i++)if(n[i].distanceToPoint(e)<0)return!1;
return!0
}
clone(){
return new this.constructor().copy(this)
}

}
class ip extends ia{
constructor(e){
super(),
this.isLineBasicMaterial=!0,
this.type="LineBasicMaterial",
this.color=new tt(16777215),
this.map=null,
this.linewidth=1,
this.linecap="round",
this.linejoin="round",
this.fog=!0,
this.setValues(e)
}
copy(e){
return super.copy(e),
this.color.copy(e.color),
this.map=e.map,
this.linewidth=e.linewidth,
this.linecap=e.linecap,
this.linejoin=e.linejoin,
this.fog=e.fog,
this
}

}
const yu=new z,
xu=new z,
Qv=new yt,
xa=new El,
fc=new Sl,
sf=new z,
Jv=new z;
class e_ extends en{
constructor(e=new Nn,
n=new ip){
super(),
this.isLine=!0,
this.type="Line",
this.geometry=e,
this.material=n,
this.morphTargetDictionary=void 0,
this.morphTargetInfluences=void 0,
this.updateMorphTargets()
}
copy(e,
n){
return super.copy(e,
n),
this.material=Array.isArray(e.material)?e.material.slice():e.material,
this.geometry=e.geometry,
this
}
computeLineDistances(){
const e=this.geometry;
if(e.index===null){
const n=e.attributes.position,
i=[0];
for(let r=1,
s=n.count;
r<s;
r++)yu.fromBufferAttribute(n,
r-1),
xu.fromBufferAttribute(n,
r),
i[r]=i[r-1],
i[r]+=yu.distanceTo(xu);
e.setAttribute("lineDistance",
new ci(i,
1))
}
else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
return this
}
raycast(e,
n){
const i=this.geometry,
r=this.matrixWorld,
s=e.params.Line.threshold,
o=i.drawRange;
if(i.boundingSphere===null&&i.computeBoundingSphere(),
fc.copy(i.boundingSphere),
fc.applyMatrix4(r),
fc.radius+=s,
e.ray.intersectsSphere(fc)===!1)return;
Qv.copy(r).invert(),
xa.copy(e.ray).applyMatrix4(Qv);
const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),
l=a*a,
c=this.isLineSegments?2:1,
d=i.index,
h=i.attributes.position;
if(d!==null){
const m=Math.max(0,
o.start),
_=Math.min(d.count,
o.start+o.count);
for(let g=m,
p=_-1;
g<p;
g+=c){
const u=d.getX(g),
y=d.getX(g+1),
v=hc(this,
e,
xa,
l,
u,
y,
g);
v&&n.push(v)
}
if(this.isLineLoop){
const g=d.getX(_-1),
p=d.getX(m),
u=hc(this,
e,
xa,
l,
g,
p,
_-1);
u&&n.push(u)
}

}
else{
const m=Math.max(0,
o.start),
_=Math.min(h.count,
o.start+o.count);
for(let g=m,
p=_-1;
g<p;
g+=c){
const u=hc(this,
e,
xa,
l,
g,
g+1,
g);
u&&n.push(u)
}
if(this.isLineLoop){
const g=hc(this,
e,
xa,
l,
_-1,
m,
_-1);
g&&n.push(g)
}

}

}
updateMorphTargets(){
const n=this.geometry.morphAttributes,
i=Object.keys(n);
if(i.length>0){
const r=n[i[0]];
if(r!==void 0){
this.morphTargetInfluences=[],
this.morphTargetDictionary={

}
;
for(let s=0,
o=r.length;
s<o;
s++){
const a=r[s].name||String(s);
this.morphTargetInfluences.push(0),
this.morphTargetDictionary[a]=s
}

}

}

}

}
function hc(t,
e,
n,
i,
r,
s,
o){
const a=t.geometry.attributes.position;
if(yu.fromBufferAttribute(a,
r),
xu.fromBufferAttribute(a,
s),
n.distanceSqToSegment(yu,
xu,
sf,
Jv)>i)return;
sf.applyMatrix4(t.matrixWorld);
const c=e.ray.origin.distanceTo(sf);
if(!(c<e.near||c>e.far))return{
distance:c,
point:Jv.clone().applyMatrix4(t.matrixWorld),
index:o,
face:null,
faceIndex:null,
barycoord:null,
object:t
}

}
class oE extends ia{
constructor(e){
super(),
this.isPointsMaterial=!0,
this.type="PointsMaterial",
this.color=new tt(16777215),
this.map=null,
this.alphaMap=null,
this.size=1,
this.sizeAttenuation=!0,
this.fog=!0,
this.setValues(e)
}
copy(e){
return super.copy(e),
this.color.copy(e.color),
this.map=e.map,
this.alphaMap=e.alphaMap,
this.size=e.size,
this.sizeAttenuation=e.sizeAttenuation,
this.fog=e.fog,
this
}

}
const t_=new yt,
rp=new El,
pc=new Sl,
mc=new z;
class lP extends en{
constructor(e=new Nn,
n=new oE){
super(),
this.isPoints=!0,
this.type="Points",
this.geometry=e,
this.material=n,
this.morphTargetDictionary=void 0,
this.morphTargetInfluences=void 0,
this.updateMorphTargets()
}
copy(e,
n){
return super.copy(e,
n),
this.material=Array.isArray(e.material)?e.material.slice():e.material,
this.geometry=e.geometry,
this
}
raycast(e,
n){
const i=this.geometry,
r=this.matrixWorld,
s=e.params.Points.threshold,
o=i.drawRange;
if(i.boundingSphere===null&&i.computeBoundingSphere(),
pc.copy(i.boundingSphere),
pc.applyMatrix4(r),
pc.radius+=s,
e.ray.intersectsSphere(pc)===!1)return;
t_.copy(r).invert(),
rp.copy(e.ray).applyMatrix4(t_);
const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),
l=a*a,
c=i.index,
f=i.attributes.position;
if(c!==null){
const h=Math.max(0,
o.start),
m=Math.min(c.count,
o.start+o.count);
for(let _=h,
g=m;
_<g;
_++){
const p=c.getX(_);
mc.fromBufferAttribute(f,
p),
n_(mc,
p,
l,
r,
e,
n,
this)
}

}
else{
const h=Math.max(0,
o.start),
m=Math.min(f.count,
o.start+o.count);
for(let _=h,
g=m;
_<g;
_++)mc.fromBufferAttribute(f,
_),
n_(mc,
_,
l,
r,
e,
n,
this)
}

}
updateMorphTargets(){
const n=this.geometry.morphAttributes,
i=Object.keys(n);
if(i.length>0){
const r=n[i[0]];
if(r!==void 0){
this.morphTargetInfluences=[],
this.morphTargetDictionary={

}
;
for(let s=0,
o=r.length;
s<o;
s++){
const a=r[s].name||String(s);
this.morphTargetInfluences.push(0),
this.morphTargetDictionary[a]=s
}

}

}

}

}
function n_(t,
e,
n,
i,
r,
s,
o){
const a=rp.distanceSqToPoint(t);
if(a<n){
const l=new z;
rp.closestPointToPoint(t,
l),
l.applyMatrix4(i);
const c=r.ray.origin.distanceTo(l);
if(c<r.near||c>r.far)return;
s.push({
distance:c,
distanceToRay:Math.sqrt(a),
point:l,
index:e,
face:null,
faceIndex:null,
barycoord:null,
object:o
}
)
}

}
class aE extends xn{
constructor(e,
n,
i=Ts,
r,
s,
o,
a=li,
l=li,
c,
d=ll,
f=1){
if(d!==ll&&d!==cl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
const h={
width:e,
height:n,
depth:f
}
;
super(h,
r,
s,
o,
a,
l,
d,
i,
c),
this.isDepthTexture=!0,
this.flipY=!1,
this.generateMipmaps=!1,
this.compareFunction=null
}
copy(e){
return super.copy(e),
this.source=new Rm(Object.assign({

}
,
e.image)),
this.compareFunction=e.compareFunction,
this
}
toJSON(e){
const n=super.toJSON(e);
return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),
n
}

}
class Ku extends Nn{
constructor(e=1,
n=1,
i=1,
r=1){
super(),
this.type="PlaneGeometry",
this.parameters={
width:e,
height:n,
widthSegments:i,
heightSegments:r
}
;
const s=e/2,
o=n/2,
a=Math.floor(i),
l=Math.floor(r),
c=a+1,
d=l+1,
f=e/a,
h=n/l,
m=[],
_=[],
g=[],
p=[];
for(let u=0;
u<d;
u++){
const y=u*h-o;
for(let v=0;
v<c;
v++){
const x=v*f-s;
_.push(x,
-y,
0),
g.push(0,
0,
1),
p.push(v/a),
p.push(1-u/l)
}

}
for(let u=0;
u<l;
u++)for(let y=0;
y<a;
y++){
const v=y+c*u,
x=y+c*(u+1),
E=y+1+c*(u+1),
A=y+1+c*u;
m.push(v,
x,
A),
m.push(x,
E,
A)
}
this.setIndex(m),
this.setAttribute("position",
new ci(_,
3)),
this.setAttribute("normal",
new ci(g,
3)),
this.setAttribute("uv",
new ci(p,
2))
}
copy(e){
return super.copy(e),
this.parameters=Object.assign({

}
,
e.parameters),
this
}
static fromJSON(e){
return new Ku(e.width,
e.height,
e.widthSegments,
e.heightSegments)
}

}
class vr extends Nn{
constructor(e=1,
n=32,
i=16,
r=0,
s=Math.PI*2,
o=0,
a=Math.PI){
super(),
this.type="SphereGeometry",
this.parameters={
radius:e,
widthSegments:n,
heightSegments:i,
phiStart:r,
phiLength:s,
thetaStart:o,
thetaLength:a
}
,
n=Math.max(3,
Math.floor(n)),
i=Math.max(2,
Math.floor(i));
const l=Math.min(o+a,
Math.PI);
let c=0;
const d=[],
f=new z,
h=new z,
m=[],
_=[],
g=[],
p=[];
for(let u=0;
u<=i;
u++){
const y=[],
v=u/i;
let x=0;
u===0&&o===0?x=.5/n:u===i&&l===Math.PI&&(x=-.5/n);
for(let E=0;
E<=n;
E++){
const A=E/n;
f.x=-e*Math.cos(r+A*s)*Math.sin(o+v*a),
f.y=e*Math.cos(o+v*a),
f.z=e*Math.sin(r+A*s)*Math.sin(o+v*a),
_.push(f.x,
f.y,
f.z),
h.copy(f).normalize(),
g.push(h.x,
h.y,
h.z),
p.push(A+x,
1-v),
y.push(c++)
}
d.push(y)
}
for(let u=0;
u<i;
u++)for(let y=0;
y<n;
y++){
const v=d[u][y+1],
x=d[u][y],
E=d[u+1][y],
A=d[u+1][y+1];
(u!==0||o>0)&&m.push(v,
x,
A),
(u!==i-1||l<Math.PI)&&m.push(x,
E,
A)
}
this.setIndex(m),
this.setAttribute("position",
new ci(_,
3)),
this.setAttribute("normal",
new ci(g,
3)),
this.setAttribute("uv",
new ci(p,
2))
}
copy(e){
return super.copy(e),
this.parameters=Object.assign({

}
,
e.parameters),
this
}
static fromJSON(e){
return new vr(e.radius,
e.widthSegments,
e.heightSegments,
e.phiStart,
e.phiLength,
e.thetaStart,
e.thetaLength)
}

}
class cP extends ia{
constructor(e){
super(),
this.isMeshDepthMaterial=!0,
this.type="MeshDepthMaterial",
this.depthPacking=rR,
this.map=null,
this.alphaMap=null,
this.displacementMap=null,
this.displacementScale=1,
this.displacementBias=0,
this.wireframe=!1,
this.wireframeLinewidth=1,
this.setValues(e)
}
copy(e){
return super.copy(e),
this.depthPacking=e.depthPacking,
this.map=e.map,
this.alphaMap=e.alphaMap,
this.displacementMap=e.displacementMap,
this.displacementScale=e.displacementScale,
this.displacementBias=e.displacementBias,
this.wireframe=e.wireframe,
this.wireframeLinewidth=e.wireframeLinewidth,
this
}

}
class uP extends ia{
constructor(e){
super(),
this.isMeshDistanceMaterial=!0,
this.type="MeshDistanceMaterial",
this.map=null,
this.alphaMap=null,
this.displacementMap=null,
this.displacementScale=1,
this.displacementBias=0,
this.setValues(e)
}
copy(e){
return super.copy(e),
this.map=e.map,
this.alphaMap=e.alphaMap,
this.displacementMap=e.displacementMap,
this.displacementScale=e.displacementScale,
this.displacementBias=e.displacementBias,
this
}

}
class dP extends iE{
constructor(e=-1,
n=1,
i=1,
r=-1,
s=.1,
o=2e3){
super(),
this.isOrthographicCamera=!0,
this.type="OrthographicCamera",
this.zoom=1,
this.view=null,
this.left=e,
this.right=n,
this.top=i,
this.bottom=r,
this.near=s,
this.far=o,
this.updateProjectionMatrix()
}
copy(e,
n){
return super.copy(e,
n),
this.left=e.left,
this.right=e.right,
this.top=e.top,
this.bottom=e.bottom,
this.near=e.near,
this.far=e.far,
this.zoom=e.zoom,
this.view=e.view===null?null:Object.assign({

}
,
e.view),
this
}
setViewOffset(e,
n,
i,
r,
s,
o){
this.view===null&&(this.view={
enabled:!0,
fullWidth:1,
fullHeight:1,
offsetX:0,
offsetY:0,
width:1,
height:1
}
),
this.view.enabled=!0,
this.view.fullWidth=e,
this.view.fullHeight=n,
this.view.offsetX=i,
this.view.offsetY=r,
this.view.width=s,
this.view.height=o,
this.updateProjectionMatrix()
}
clearViewOffset(){
this.view!==null&&(this.view.enabled=!1),
this.updateProjectionMatrix()
}
updateProjectionMatrix(){
const e=(this.right-this.left)/(2*this.zoom),
n=(this.top-this.bottom)/(2*this.zoom),
i=(this.right+this.left)/2,
r=(this.top+this.bottom)/2;
let s=i-e,
o=i+e,
a=r+n,
l=r-n;
if(this.view!==null&&this.view.enabled){
const c=(this.right-this.left)/this.view.fullWidth/this.zoom,
d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;
s+=c*this.view.offsetX,
o=s+c*this.view.width,
a-=d*this.view.offsetY,
l=a-d*this.view.height
}
this.projectionMatrix.makeOrthographic(s,
o,
a,
l,
this.near,
this.far,
this.coordinateSystem,
this.reversedDepth),
this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
}
toJSON(e){
const n=super.toJSON(e);
return n.object.zoom=this.zoom,
n.object.left=this.left,
n.object.right=this.right,
n.object.top=this.top,
n.object.bottom=this.bottom,
n.object.near=this.near,
n.object.far=this.far,
this.view!==null&&(n.object.view=Object.assign({

}
,
this.view)),
n
}

}
class fP extends Wn{
constructor(e=[]){
super(),
this.isArrayCamera=!0,
this.isMultiViewCamera=!1,
this.cameras=e
}

}
class hP{
constructor(e=!0){
this.autoStart=e,
this.startTime=0,
this.oldTime=0,
this.elapsedTime=0,
this.running=!1
}
start(){
this.startTime=performance.now(),
this.oldTime=this.startTime,
this.elapsedTime=0,
this.running=!0
}
stop(){
this.getElapsedTime(),
this.running=!1,
this.autoStart=!1
}
getElapsedTime(){
return this.getDelta(),
this.elapsedTime
}
getDelta(){
let e=0;
if(this.autoStart&&!this.running)return this.start(),
0;
if(this.running){
const n=performance.now();
e=(n-this.oldTime)/1e3,
this.oldTime=n,
this.elapsedTime+=e
}
return e
}

}
const i_=new yt;
class pP{
constructor(e,
n,
i=0,
r=1/0){
this.ray=new El(e,
n),
this.near=i,
this.far=r,
this.camera=null,
this.layers=new Pm,
this.params={
Mesh:{

}
,
Line:{
threshold:1
}
,
LOD:{

}
,
Points:{
threshold:1
}
,
Sprite:{

}

}

}
set(e,
n){
this.ray.set(e,
n)
}
setFromCamera(e,
n){
n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),
this.ray.direction.set(e.x,
e.y,
.5).unproject(n).sub(this.ray.origin).normalize(),
this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,
e.y,
(n.near+n.far)/(n.near-n.far)).unproject(n),
this.ray.direction.set(0,
0,
-1).transformDirection(n.matrixWorld),
this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)
}
setFromXRController(e){
return i_.identity().extractRotation(e.matrixWorld),
this.ray.origin.setFromMatrixPosition(e.matrixWorld),
this.ray.direction.set(0,
0,
-1).applyMatrix4(i_),
this
}
intersectObject(e,
n=!0,
i=[]){
return sp(e,
this,
i,
n),
i.sort(r_),
i
}
intersectObjects(e,
n=!0,
i=[]){
for(let r=0,
s=e.length;
r<s;
r++)sp(e[r],
this,
i,
n);
return i.sort(r_),
i
}

}
function r_(t,
e){
return t.distance-e.distance
}
function sp(t,
e,
n,
i){
let r=!0;
if(t.layers.test(e.layers)&&t.raycast(e,
n)===!1&&(r=!1),
r===!0&&i===!0){
const s=t.children;
for(let o=0,
a=s.length;
o<a;
o++)sp(s[o],
e,
n,
!0)
}

}
class s_{
constructor(e=1,
n=0,
i=0){
this.radius=e,
this.phi=n,
this.theta=i
}
set(e,
n,
i){
return this.radius=e,
this.phi=n,
this.theta=i,
this
}
copy(e){
return this.radius=e.radius,
this.phi=e.phi,
this.theta=e.theta,
this
}
makeSafe(){
return this.phi=Ye(this.phi,
1e-6,
Math.PI-1e-6),
this
}
setFromVector3(e){
return this.setFromCartesianCoords(e.x,
e.y,
e.z)
}
setFromCartesianCoords(e,
n,
i){
return this.radius=Math.sqrt(e*e+n*n+i*i),
this.radius===0?(this.theta=0,
this.phi=0):(this.theta=Math.atan2(e,
i),
this.phi=Math.acos(Ye(n/this.radius,
-1,
1))),
this
}
clone(){
return new this.constructor().copy(this)
}

}
class mP extends Ds{
constructor(e,
n=null){
super(),
this.object=e,
this.domElement=n,
this.enabled=!0,
this.state=-1,
this.keys={

}
,
this.mouseButtons={
LEFT:null,
MIDDLE:null,
RIGHT:null
}
,
this.touches={
ONE:null,
TWO:null
}

}
connect(e){
if(e===void 0){
console.warn("THREE.Controls: connect() now requires an element.");
return
}
this.domElement!==null&&this.disconnect(),
this.domElement=e
}
disconnect(){

}
dispose(){

}
update(){

}

}
function o_(t,
e,
n,
i){
const r=gP(i);
switch(n){
case XS:return t*e;
case YS:return t*e/r.components*r.byteLength;
case Tm:return t*e/r.components*r.byteLength;
case qS:return t*e*2/r.components*r.byteLength;
case Am:return t*e*2/r.components*r.byteLength;
case jS:return t*e*3/r.components*r.byteLength;
case si:return t*e*4/r.components*r.byteLength;
case bm:return t*e*4/r.components*r.byteLength;
case Uc:case Oc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;
case Fc:case kc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;
case Lh:case Nh:return Math.max(t,
16)*Math.max(e,
8)/4;
case Dh:case Ih:return Math.max(t,
8)*Math.max(e,
8)/2;
case Uh:case Oh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;
case Fh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;
case kh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;
case Bh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;
case zh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;
case Hh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;
case Vh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;
case Gh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;
case Wh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;
case Xh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;
case jh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;
case Yh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;
case qh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;
case $h:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;
case Kh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;
case Zh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;
case Bc:case Qh:case Jh:return Math.ceil(t/4)*Math.ceil(e/4)*16;
case $S:case ep:return Math.ceil(t/4)*Math.ceil(e/4)*8;
case tp:case np:return Math.ceil(t/4)*Math.ceil(e/4)*16
}
throw new Error(`Unable to determine texture byte length for ${
n
}
 format.`)
}
function gP(t){
switch(t){
case Ji:case VS:return{
byteLength:1,
components:1
}
;
case ol:case GS:case xl:return{
byteLength:2,
components:1
}
;
case Mm:case wm:return{
byteLength:2,
components:4
}
;
case Ts:case Em:case Wi:return{
byteLength:4,
components:1
}
;
case WS:return{
byteLength:4,
components:3
}

}
throw new Error(`Unknown texture type ${
t
}
.`)
}
typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",
{
detail:{
revision:Sm
}

}
));
typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sm);
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lE(){
let t=null,
e=!1,
n=null,
i=null;
function r(s,
o){
n(s,
o),
i=t.requestAnimationFrame(r)
}
return{
start:function(){
e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),
e=!0)
}
,
stop:function(){
t.cancelAnimationFrame(i),
e=!1
}
,
setAnimationLoop:function(s){
n=s
}
,
setContext:function(s){
t=s
}

}

}
function vP(t){
const e=new WeakMap;
function n(a,
l){
const c=a.array,
d=a.usage,
f=c.byteLength,
h=t.createBuffer();
t.bindBuffer(l,
h),
t.bufferData(l,
c,
d),
a.onUploadCallback();
let m;
if(c instanceof Float32Array)m=t.FLOAT;
else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=t.HALF_FLOAT;
else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;
else if(c instanceof Int16Array)m=t.SHORT;
else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;
else if(c instanceof Int32Array)m=t.INT;
else if(c instanceof Int8Array)m=t.BYTE;
else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;
else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;
else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);
return{
buffer:h,
type:m,
bytesPerElement:c.BYTES_PER_ELEMENT,
version:a.version,
size:f
}

}
function i(a,
l,
c){
const d=l.array,
f=l.updateRanges;
if(t.bindBuffer(c,
a),
f.length===0)t.bufferSubData(c,
0,
d);
else{
f.sort((m,
_)=>m.start-_.start);
let h=0;
for(let m=1;
m<f.length;
m++){
const _=f[h],
g=f[m];
g.start<=_.start+_.count+1?_.count=Math.max(_.count,
g.start+g.count-_.start):(++h,
f[h]=g)
}
f.length=h+1;
for(let m=0,
_=f.length;
m<_;
m++){
const g=f[m];
t.bufferSubData(c,
g.start*d.BYTES_PER_ELEMENT,
d,
g.start,
g.count)
}
l.clearUpdateRanges()
}
l.onUploadCallback()
}
function r(a){
return a.isInterleavedBufferAttribute&&(a=a.data),
e.get(a)
}
function s(a){
a.isInterleavedBufferAttribute&&(a=a.data);
const l=e.get(a);
l&&(t.deleteBuffer(l.buffer),
e.delete(a))
}
function o(a,
l){
if(a.isInterleavedBufferAttribute&&(a=a.data),
a.isGLBufferAttribute){
const d=e.get(a);
(!d||d.version<a.version)&&e.set(a,
{
buffer:a.buffer,
type:a.type,
bytesPerElement:a.elementSize,
version:a.version
}
);
return
}
const c=e.get(a);
if(c===void 0)e.set(a,
n(a,
l));
else if(c.version<a.version){
if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
i(c.buffer,
a,
l),
c.version=a.version
}

}
return{
get:r,
remove:s,
update:o
}

}
var _P=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif`,
yP=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	
}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ),
 value.z ) );

	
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

		float a = min( lerpFactor,
 1.0 - lerpFactor );

		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),

			( x - 0.5 * a ) / ( 1.0 - a ),

			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		return clamp( threshold ,
 1.0e-6,
 1.0 );

	
}

#endif`,
xP=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap,
 vAlphaMapUv ).g;

#endif`,
SP=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;

#endif`,
EP=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest,
 alphaTest + fwidth( diffuseColor.a ),
 diffuseColor.a );

	if ( diffuseColor.a == 0.0 ) discard;

	#else
	if ( diffuseColor.a < alphaTest ) discard;

	#endif
#endif`,
MP=`#ifdef USE_ALPHATEST
	uniform float alphaTest;

#endif`,
wP=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap,
 vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	reflectedLight.indirectDiffuse *= ambientOcclusion;

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;

	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;

	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal,
 geometryViewDir ) );

		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV,
 ambientOcclusion,
 material.roughness );

	#endif
#endif`,
TP=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;

	uniform float aoMapIntensity;

#endif`,
AP=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;

	#endif
	uniform highp sampler2D batchingTexture;

	uniform highp usampler2D batchingIdTexture;

	mat4 getBatchingMatrix( const in float i ) {

		int size = textureSize( batchingTexture,
 0 ).x;

		int j = int( i ) * 4;

		int x = j % size;

		int y = j / size;

		vec4 v1 = texelFetch( batchingTexture,
 ivec2( x,
 y ),
 0 );

		vec4 v2 = texelFetch( batchingTexture,
 ivec2( x + 1,
 y ),
 0 );

		vec4 v3 = texelFetch( batchingTexture,
 ivec2( x + 2,
 y ),
 0 );

		vec4 v4 = texelFetch( batchingTexture,
 ivec2( x + 3,
 y ),
 0 );

		return mat4( v1,
 v2,
 v3,
 v4 );

	
}

	float getIndirectIndex( const in int i ) {

		int size = textureSize( batchingIdTexture,
 0 ).x;

		int x = i % size;

		int y = i / size;

		return float( texelFetch( batchingIdTexture,
 ivec2( x,
 y ),
 0 ).r );

	
}

#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;

	vec3 getBatchingColor( const in float i ) {

		int size = textureSize( batchingColorTexture,
 0 ).x;

		int j = int( i );

		int x = j % size;

		int y = j / size;

		return texelFetch( batchingColorTexture,
 ivec2( x,
 y ),
 0 ).rgb;

	
}

#endif`,
bP=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );

#endif`,
CP=`vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH
	vPosition = vec3( position );

#endif`,
RP=`vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );

#endif`,
PP=`float G_BlinnPhong_Implicit( ) {

	return 0.25;


}

float D_BlinnPhong( const in float shininess,
 const in float dotNH ) {

	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH,
 shininess );


}

vec3 BRDF_BlinnPhong( const in vec3 lightDir,
 const in vec3 viewDir,
 const in vec3 normal,
 const in vec3 specularColor,
 const in float shininess ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNH = saturate( dot( normal,
 halfDir ) );

	float dotVH = saturate( dot( viewDir,
 halfDir ) );

	vec3 F = F_Schlick( specularColor,
 1.0,
 dotVH );

	float G = G_BlinnPhong_Implicit( );

	float D = D_BlinnPhong( shininess,
 dotNH );

	return F * ( G * D );


}
 // validated`,
DP=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542,
 -0.9692660,
  0.0556434,

		-1.5371385,
  1.8760108,
 -0.2040259,

		-0.4985314,
  0.0415560,
  1.0572252
	);

	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );

		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	
}

	vec3 IorToFresnel0( vec3 transmittedIor,
 float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	
}

	float IorToFresnel0( float transmittedIor,
 float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	
}

	vec3 evalSensitivity( float OPD,
 vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;

		vec3 val = vec3( 5.4856e-13,
 4.4201e-13,
 5.2481e-13 );

		vec3 pos = vec3( 1.6810e+06,
 1.7953e+06,
 2.2084e+06 );

		vec3 var = vec3( 4.3278e+09,
 9.3046e+09,
 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );

		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );

		xyz /= 1.0685e-7;

		vec3 rgb = XYZ_TO_REC709 * xyz;

		return rgb;

	
}

	vec3 evalIridescence( float outsideIOR,
 float eta2,
 float cosTheta1,
 float thinFilmThickness,
 vec3 baseF0 ) {

		vec3 I;

		float iridescenceIOR = mix( outsideIOR,
 eta2,
 smoothstep( 0.0,
 0.03,
 thinFilmThickness ) );

		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		float cosTheta2Sq = 1.0 - sinTheta2Sq;

		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		
}

		float cosTheta2 = sqrt( cosTheta2Sq );

		float R0 = IorToFresnel0( iridescenceIOR,
 outsideIOR );

		float R12 = F_Schlick( R0,
 1.0,
 cosTheta1 );

		float T121 = 1.0 - R12;

		float phi12 = 0.0;

		if ( iridescenceIOR < outsideIOR ) phi12 = PI;

		float phi21 = PI - phi12;

		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0,
 0.0,
 0.9999 ) );
		vec3 R1 = IorToFresnel0( baseIOR,
 iridescenceIOR );

		vec3 R23 = F_Schlick( R1,
 1.0,
 cosTheta2 );

		vec3 phi23 = vec3( 0.0 );

		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;

		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;

		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;

		vec3 phi = vec3( phi21 ) + phi23;

		vec3 R123 = clamp( R12 * R23,
 1e-5,
 0.9999 );

		vec3 r123 = sqrt( R123 );

		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		vec3 C0 = R12 + Rs;

		I = C0;

		vec3 Cm = Rs - T121;

		for ( int m = 1;
 m <= 2;
 ++ m ) {

			Cm *= r123;

			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD,
 float( m ) * phi );

			I += Cm * Sm;

		
}

		return max( I,
 vec3( 0.0 ) );

	
}

#endif`,
LP=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;

	uniform float bumpScale;

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );

		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap,
 vBumpMapUv ).x;

		float dBx = bumpScale * texture2D( bumpMap,
 vBumpMapUv + dSTdx ).x - Hll;

		float dBy = bumpScale * texture2D( bumpMap,
 vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx,
 dBy );

	
}

	vec3 perturbNormalArb( vec3 surf_pos,
 vec3 surf_norm,
 vec2 dHdxy,
 float faceDirection ) {

		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );

		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );

		vec3 vN = surf_norm;

		vec3 R1 = cross( vSigmaY,
 vN );

		vec3 R2 = cross( vN,
 vSigmaX );

		float fDet = dot( vSigmaX,
 R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );

		return normalize( abs( fDet ) * surf_norm - vGrad );

	
}

#endif`,
IP=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;

	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane,
 distanceGradient;

		float clipOpacity = 1.0;

		#pragma unroll_loop_start
		for ( int i = 0;
 i < UNION_CLIPPING_PLANES;
 i ++ ) {

			plane = clippingPlanes[ i ];

			distanceToPlane = - dot( vClipPosition,
 plane.xyz ) + plane.w;

			distanceGradient = fwidth( distanceToPlane ) / 2.0;

			clipOpacity *= smoothstep( - distanceGradient,
 distanceGradient,
 distanceToPlane );

			if ( clipOpacity == 0.0 ) discard;

		
}

		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES;
 i < NUM_CLIPPING_PLANES;
 i ++ ) {

				plane = clippingPlanes[ i ];

				distanceToPlane = - dot( vClipPosition,
 plane.xyz ) + plane.w;

				distanceGradient = fwidth( distanceToPlane ) / 2.0;

				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient,
 distanceGradient,
 distanceToPlane );

			
}

			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;

		#endif
		diffuseColor.a *= clipOpacity;

		if ( diffuseColor.a == 0.0 ) discard;

	#else
		#pragma unroll_loop_start
		for ( int i = 0;
 i < UNION_CLIPPING_PLANES;
 i ++ ) {

			plane = clippingPlanes[ i ];

			if ( dot( vClipPosition,
 plane.xyz ) > plane.w ) discard;

		
}

		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES;
 i < NUM_CLIPPING_PLANES;
 i ++ ) {

				plane = clippingPlanes[ i ];

				clipped = ( dot( vClipPosition,
 plane.xyz ) > plane.w ) && clipped;

			
}

			#pragma unroll_loop_end
			if ( clipped ) discard;

		#endif
	#endif
#endif`,
NP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif`,
UP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;

#endif`,
OP=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;

#endif`,
FP=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;

#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;

#endif`,
kP=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;

#elif defined( USE_COLOR )
	varying vec3 vColor;

#endif`,
BP=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;

#endif`,
zP=`#if defined( USE_COLOR_ALPHA )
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

#endif`,
HP=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a,
 0.0,
 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) {
 return x*x;
 
}

vec3 pow2( const in vec3 x ) {
 return x*x;
 
}

float pow3( const in float x ) {
 return x*x*x;
 
}

float pow4( const in float x ) {
 float x2 = x*x;
 return x2*x2;
 
}

float max3( const in vec3 v ) {
 return max( max( v.x,
 v.y ),
 v.z );
 
}

float average( const in vec3 v ) {
 return dot( v,
 vec3( 0.3333333 ) );
 
}

highp float rand( const in vec2 uv ) {

	const highp float a = 12.9898,
 b = 78.233,
 c = 43758.5453;

	highp float dt = dot( uv.xy,
 vec2( a,
b ) ),
 sn = mod( dt,
 PI );

	return fract( sin( sn ) * c );


}

#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) {
 return length( v );
 
}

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


}
;

struct ReflectedLight {

	vec3 directDiffuse;

	vec3 directSpecular;

	vec3 indirectDiffuse;

	vec3 indirectSpecular;


}
;

#ifdef USE_ALPHAHASH
	varying vec3 vPosition;

#endif
vec3 transformDirection( in vec3 dir,
 in mat4 matrix ) {

	return normalize( ( matrix * vec4( dir,
 0.0 ) ).xyz );


}

vec3 inverseTransformDirection( in vec3 dir,
 in mat4 matrix ) {

	return normalize( ( vec4( dir,
 0.0 ) * matrix ).xyz );


}

mat3 transposeMat3( const in mat3 m ) {

	mat3 tmp;

	tmp[ 0 ] = vec3( m[ 0 ].x,
 m[ 1 ].x,
 m[ 2 ].x );

	tmp[ 1 ] = vec3( m[ 0 ].y,
 m[ 1 ].y,
 m[ 2 ].y );

	tmp[ 2 ] = vec3( m[ 0 ].z,
 m[ 1 ].z,
 m[ 2 ].z );

	return tmp;


}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;


}

vec2 equirectUv( in vec3 dir ) {

	float u = atan( dir.z,
 dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y,
 - 1.0,
 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u,
 v );


}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;


}

vec3 F_Schlick( const in vec3 f0,
 const in float f90,
 const in float dotVH ) {

	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );


}

float F_Schlick( const in float f0,
 const in float f90,
 const in float dotVH ) {

	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );


}
 // validated`,
VP=`#ifdef ENVMAP_TYPE_CUBE_UV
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

		
}
 else {

			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;

			else
				face = direction.y > 0.0 ? 1.0 : 4.0;

		
}

		return face;

	
}

	vec2 getUV( vec3 direction,
 float face ) {

		vec2 uv;

		if ( face == 0.0 ) {

			uv = vec2( direction.z,
 direction.y ) / abs( direction.x );

		
}
 else if ( face == 1.0 ) {

			uv = vec2( - direction.x,
 - direction.z ) / abs( direction.y );

		
}
 else if ( face == 2.0 ) {

			uv = vec2( - direction.x,
 direction.y ) / abs( direction.z );

		
}
 else if ( face == 3.0 ) {

			uv = vec2( - direction.z,
 direction.y ) / abs( direction.x );

		
}
 else if ( face == 4.0 ) {

			uv = vec2( - direction.x,
 direction.z ) / abs( direction.y );

		
}
 else {

			uv = vec2( direction.x,
 direction.y ) / abs( direction.z );

		
}

		return 0.5 * ( uv + 1.0 );

	
}

	vec3 bilinearCubeUV( sampler2D envMap,
 vec3 direction,
 float mipInt ) {

		float face = getFace( direction );

		float filterInt = max( cubeUV_minMipLevel - mipInt,
 0.0 );

		mipInt = max( mipInt,
 cubeUV_minMipLevel );

		float faceSize = exp2( mipInt );

		highp vec2 uv = getUV( direction,
 face ) * ( faceSize - 2.0 ) + 1.0;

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
			return texture2DGradEXT( envMap,
 uv,
 vec2( 0.0 ),
 vec2( 0.0 ) ).rgb;

		#else
			return texture2D( envMap,
 uv ).rgb;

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

		
}
 else if ( roughness >= cubeUV_r4 ) {

			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;

		
}
 else if ( roughness >= cubeUV_r5 ) {

			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;

		
}
 else if ( roughness >= cubeUV_r6 ) {

			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;

		
}
 else {

			mip = - 2.0 * log2( 1.16 * roughness );
		
}

		return mip;

	
}

	vec4 textureCubeUV( sampler2D envMap,
 vec3 sampleDir,
 float roughness ) {

		float mip = clamp( roughnessToMip( roughness ),
 cubeUV_m0,
 CUBEUV_MAX_MIP );

		float mipF = fract( mip );

		float mipInt = floor( mip );

		vec3 color0 = bilinearCubeUV( envMap,
 sampleDir,
 mipInt );

		if ( mipF == 0.0 ) {

			return vec4( color0,
 1.0 );

		
}
 else {

			vec3 color1 = bilinearCubeUV( envMap,
 sampleDir,
 mipInt + 1.0 );

			return vec4( mix( color0,
 color1,
 mipF ),
 1.0 );

		
}

	
}

#endif`,
GP=`vec3 transformedNormal = objectNormal;

#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;

#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );

	transformedNormal /= vec3( dot( bm[ 0 ],
 bm[ 0 ] ),
 dot( bm[ 1 ],
 bm[ 1 ] ),
 dot( bm[ 2 ],
 bm[ 2 ] ) );

	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;

	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );

	transformedNormal /= vec3( dot( im[ 0 ],
 im[ 0 ] ),
 dot( im[ 1 ],
 im[ 1 ] ),
 dot( im[ 2 ],
 im[ 2 ] ) );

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
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent,
 0.0 ) ).xyz;

	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;

	#endif
#endif`,
WP=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;

	uniform float displacementScale;

	uniform float displacementBias;

#endif`,
XP=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap,
 vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif`,
jP=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap,
 vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;

#endif`,
YP=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;

#endif`,
qP="gl_FragColor = linearToOutputTexel( gl_FragColor );
",
$P=`vec4 LinearTransferOETF( in vec4 value ) {

	return value;


}

vec4 sRGBTransferEOTF( in vec4 value ) {

	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ),
 vec3( 2.4 ) ),
 value.rgb * 0.0773993808,
 vec3( lessThanEqual( value.rgb,
 vec3( 0.04045 ) ) ) ),
 value.a );


}

vec4 sRGBTransferOETF( in vec4 value ) {

	return vec4( mix( pow( value.rgb,
 vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ),
 value.rgb * 12.92,
 vec3( lessThanEqual( value.rgb,
 vec3( 0.0031308 ) ) ) ),
 value.a );


}
`,
KP=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ],
 - viewMatrix[ 1 ][ 2 ],
 - viewMatrix[ 2 ][ 2 ] ) );

		
}
 else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		
}

		vec3 worldNormal = inverseTransformDirection( normal,
 viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag,
 worldNormal );

		#else
			vec3 reflectVec = refract( cameraToFrag,
 worldNormal,
 refractionRatio );

		#endif
	#else
		vec3 reflectVec = vReflect;

	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap,
 envMapRotation * vec3( flipEnvMap * reflectVec.x,
 reflectVec.yz ) );

	#else
		vec4 envColor = vec4( 0.0 );

	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight,
 outgoingLight * envColor.xyz,
 specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight,
 envColor.xyz,
 specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;

	#endif
#endif`,
ZP=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;

	uniform float flipEnvMap;

	uniform mat3 envMapRotation;

	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;

	#else
		uniform sampler2D envMap;

	#endif
	
#endif`,
QP=`#ifdef USE_ENVMAP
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
#endif`,
JP=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else
		varying vec3 vReflect;

		uniform float refractionRatio;

	#endif
#endif`,
eD=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;

	#else
		vec3 cameraToVertex;

		if ( isOrthographic ) {

			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ],
 - viewMatrix[ 1 ][ 2 ],
 - viewMatrix[ 2 ][ 2 ] ) );

		
}
 else {

			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );

		
}

		vec3 worldNormal = inverseTransformDirection( transformedNormal,
 viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex,
 worldNormal );

		#else
			vReflect = refract( cameraToVertex,
 worldNormal,
 refractionRatio );

		#endif
	#endif
#endif`,
tD=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;

#endif`,
nD=`#ifdef USE_FOG
	varying float vFogDepth;

#endif`,
iD=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else
		float fogFactor = smoothstep( fogNear,
 fogFar,
 vFogDepth );

	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb,
 fogColor,
 fogFactor );

#endif`,
rD=`#ifdef USE_FOG
	uniform vec3 fogColor;

	varying float vFogDepth;

	#ifdef FOG_EXP2
		uniform float fogDensity;

	#else
		uniform float fogNear;

		uniform float fogFar;

	#endif
#endif`,
sD=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;

#endif
vec3 getGradientIrradiance( vec3 normal,
 vec3 lightDirection ) {

	float dotNL = dot( normal,
 lightDirection );

	vec2 coord = vec2( dotNL * 0.5 + 0.5,
 0.0 );

	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap,
 coord ).r );

	#else
		vec2 fw = fwidth( coord ) * 0.5;

		return mix( vec3( 0.7 ),
 vec3( 1.0 ),
 smoothstep( 0.7 - fw.x,
 0.7 + fw.x,
 coord.x ) );

	#endif

}
`,
oD=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;

	uniform float lightMapIntensity;

#endif`,
aD=`LambertMaterial material;

material.diffuseColor = diffuseColor.rgb;

material.specularStrength = specularStrength;
`,
lD=`varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;

	float specularStrength;


}
;

void RE_Direct_Lambert( const in IncidentLight directLight,
 const in vec3 geometryPosition,
 const in vec3 geometryNormal,
 const in vec3 geometryViewDir,
 const in vec3 geometryClearcoatNormal,
 const in LambertMaterial material,
 inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal,
 directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );


}

void RE_IndirectDiffuse_Lambert( const in vec3 irradiance,
 const in vec3 geometryPosition,
 const in vec3 geometryNormal,
 const in vec3 geometryViewDir,
 const in vec3 geometryClearcoatNormal,
 const in LambertMaterial material,
 inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );


}

#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
cD=`uniform bool receiveShadow;

uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];

#endif
vec3 shGetIrradianceAt( in vec3 normal,
 in vec3 shCoefficients[ 9 ] ) {

	float x = normal.x,
 y = normal.y,
 z = normal.z;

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

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ],
 const in vec3 normal ) {

	vec3 worldNormal = inverseTransformDirection( normal,
 viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal,
 lightProbe );

	return irradiance;


}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;


}

float getDistanceAttenuation( const in float lightDistance,
 const in float cutoffDistance,
 const in float decayExponent ) {

	float distanceFalloff = 1.0 / max( pow( lightDistance,
 decayExponent ),
 0.01 );

	if ( cutoffDistance > 0.0 ) {

		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

	
}

	return distanceFalloff;


}

float getSpotAttenuation( const in float coneCosine,
 const in float penumbraCosine,
 const in float angleCosine ) {

	return smoothstep( coneCosine,
 penumbraCosine,
 angleCosine );


}

#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {

		vec3 direction;

		vec3 color;

	
}
;

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight,
 out IncidentLight light ) {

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

	
}
;

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	void getPointLightInfo( const in PointLight pointLight,
 const in vec3 geometryPosition,
 out IncidentLight light ) {

		vec3 lVector = pointLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;

		light.color *= getDistanceAttenuation( lightDistance,
 pointLight.distance,
 pointLight.decay );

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

	
}
;

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	void getSpotLightInfo( const in SpotLight spotLight,
 const in vec3 geometryPosition,
 out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction,
 spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos,
 spotLight.penumbraCos,
 angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;

			light.color *= getDistanceAttenuation( lightDistance,
 spotLight.distance,
 spotLight.decay );

			light.visible = ( light.color != vec3( 0.0 ) );

		
}
 else {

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

	
}
;

	uniform sampler2D ltc_1;
	uniform sampler2D ltc_2;

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {

		vec3 direction;

		vec3 skyColor;

		vec3 groundColor;

	
}
;

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight,
 const in vec3 normal ) {

		float dotNL = dot( normal,
 hemiLight.direction );

		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor,
 hemiLight.skyColor,
 hemiDiffuseWeight );

		return irradiance;

	
}

#endif`,
uD=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {

		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal,
 viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap,
 envMapRotation * worldNormal,
 1.0 );

			return PI * envMapColor.rgb * envMapIntensity;

		#else
			return vec3( 0.0 );

		#endif
	
}

	vec3 getIBLRadiance( const in vec3 viewDir,
 const in vec3 normal,
 const in float roughness ) {

		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir,
 normal );

			reflectVec = normalize( mix( reflectVec,
 normal,
 roughness * roughness) );

			reflectVec = inverseTransformDirection( reflectVec,
 viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap,
 envMapRotation * reflectVec,
 roughness );

			return envMapColor.rgb * envMapIntensity;

		#else
			return vec3( 0.0 );

		#endif
	
}

	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir,
 const in vec3 normal,
 const in float roughness,
 const in vec3 bitangent,
 const in float anisotropy ) {

			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent,
 viewDir );

				bentNormal = normalize( cross( bentNormal,
 bitangent ) );

				bentNormal = normalize( mix( bentNormal,
 normal,
 pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

				return getIBLRadiance( viewDir,
 bentNormal,
 roughness );

			#else
				return vec3( 0.0 );

			#endif
		
}

	#endif
#endif`,
dD=`ToonMaterial material;

material.diffuseColor = diffuseColor.rgb;
`,
fD=`varying vec3 vViewPosition;

struct ToonMaterial {

	vec3 diffuseColor;


}
;

void RE_Direct_Toon( const in IncidentLight directLight,
 const in vec3 geometryPosition,
 const in vec3 geometryNormal,
 const in vec3 geometryViewDir,
 const in vec3 geometryClearcoatNormal,
 const in ToonMaterial material,
 inout ReflectedLight reflectedLight ) {

	vec3 irradiance = getGradientIrradiance( geometryNormal,
 directLight.direction ) * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );


}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance,
 const in vec3 geometryPosition,
 const in vec3 geometryNormal,
 const in vec3 geometryViewDir,
 const in vec3 geometryClearcoatNormal,
 const in ToonMaterial material,
 inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );


}

#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
hD=`BlinnPhongMaterial material;

material.diffuseColor = diffuseColor.rgb;

material.specularColor = specular;

material.specularShininess = shininess;

material.specularStrength = specularStrength;
`,
pD=`varying vec3 vViewPosition;

struct BlinnPhongMaterial {

	vec3 diffuseColor;

	vec3 specularColor;

	float specularShininess;

	float specularStrength;


}
;

void RE_Direct_BlinnPhong( const in IncidentLight directLight,
 const in vec3 geometryPosition,
 const in vec3 geometryNormal,
 const in vec3 geometryViewDir,
 const in vec3 geometryClearcoatNormal,
 const in BlinnPhongMaterial material,
 inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal,
 directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction,
 geometryViewDir,
 geometryNormal,
 material.specularColor,
 material.specularShininess ) * material.specularStrength;


}

void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance,
 const in vec3 geometryPosition,
 const in vec3 geometryNormal,
 const in vec3 geometryViewDir,
 const in vec3 geometryClearcoatNormal,
 const in BlinnPhongMaterial material,
 inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );


}

#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
mD=`PhysicalMaterial material;

material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ),
 abs( dFdy( nonPerturbedNormal ) ) );

float geometryRoughness = max( max( dxy.x,
 dxy.y ),
 dxy.z );

material.roughness = max( roughnessFactor,
 0.0525 );
material.roughness += geometryRoughness;

material.roughness = min( material.roughness,
 1.0 );

#ifdef IOR
	material.ior = ior;

	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;

		vec3 specularColorFactor = specularColor;

		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap,
 vSpecularColorMapUv ).rgb;

		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap,
 vSpecularIntensityMapUv ).a;

		#endif
		material.specularF90 = mix( specularIntensityFactor,
 1.0,
 metalnessFactor );

	#else
		float specularIntensityFactor = 1.0;

		vec3 specularColorFactor = vec3( 1.0 );

		material.specularF90 = 1.0;

	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor,
 vec3( 1.0 ) ) * specularIntensityFactor,
 diffuseColor.rgb,
 metalnessFactor );

#else
	material.specularColor = mix( vec3( 0.04 ),
 diffuseColor.rgb,
 metalnessFactor );

	material.specularF90 = 1.0;

#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;

	material.clearcoatRoughness = clearcoatRoughness;

	material.clearcoatF0 = vec3( 0.04 );

	material.clearcoatF90 = 1.0;

	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap,
 vClearcoatMapUv ).x;

	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap,
 vClearcoatRoughnessMapUv ).y;

	#endif
	material.clearcoat = saturate( material.clearcoat );
	material.clearcoatRoughness = max( material.clearcoatRoughness,
 0.0525 );

	material.clearcoatRoughness += geometryRoughness;

	material.clearcoatRoughness = min( material.clearcoatRoughness,
 1.0 );

#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;

#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;

	material.iridescenceIOR = iridescenceIOR;

	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap,
 vIridescenceMapUv ).r;

	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap,
 vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;

	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;

	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;

	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap,
 vSheenColorMapUv ).rgb;

	#endif
	material.sheenRoughness = clamp( sheenRoughness,
 0.07,
 1.0 );

	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap,
 vSheenRoughnessMapUv ).a;

	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x,
 anisotropyVector.y,
 - anisotropyVector.y,
 anisotropyVector.x );

		vec3 anisotropyPolar = texture2D( anisotropyMap,
 vAnisotropyMapUv ).rgb;

		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;

	#else
		vec2 anisotropyV = anisotropyVector;

	#endif
	material.anisotropy = length( anisotropyV );

	if( material.anisotropy == 0.0 ) {

		anisotropyV = vec2( 1.0,
 0.0 );

	
}
 else {

		anisotropyV /= material.anisotropy;

		material.anisotropy = saturate( material.anisotropy );

	
}

	material.alphaT = mix( pow2( material.roughness ),
 1.0,
 pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;

	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif`,
gD=`struct PhysicalMaterial {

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

}
;

vec3 clearcoatSpecularDirect = vec3( 0.0 );

vec3 clearcoatSpecularIndirect = vec3( 0.0 );

vec3 sheenSpecularDirect = vec3( 0.0 );

vec3 sheenSpecularIndirect = vec3(0.0 );

vec3 Schlick_to_F0( const in vec3 f,
 const in float f90,
 const in float dotVH ) {

    float x = clamp( 1.0 - dotVH,
 0.0,
 1.0 );

    float x2 = x * x;

    float x5 = clamp( x * x2 * x2,
 0.0,
 0.9999 );

    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );


}

float V_GGX_SmithCorrelated( const in float alpha,
 const in float dotNL,
 const in float dotNV ) {

	float a2 = pow2( alpha );

	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );

	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl,
 EPSILON );


}

float D_GGX( const in float alpha,
 const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;

	return RECIPROCAL_PI * a2 / pow2( denom );


}

#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT,
 const in float alphaB,
 const in float dotTV,
 const in float dotBV,
 const in float dotTL,
 const in float dotBL,
 const in float dotNV,
 const in float dotNL ) {

		float gv = dotNL * length( vec3( alphaT * dotTV,
 alphaB * dotBV,
 dotNV ) );

		float gl = dotNV * length( vec3( alphaT * dotTL,
 alphaB * dotBL,
 dotNL ) );

		float v = 0.5 / ( gv + gl );

		return saturate(v);

	
}

	float D_GGX_Anisotropic( const in float alphaT,
 const in float alphaB,
 const in float dotNH,
 const in float dotTH,
 const in float dotBH ) {

		float a2 = alphaT * alphaB;

		highp vec3 v = vec3( alphaB * dotTH,
 alphaT * dotBH,
 a2 * dotNH );

		highp float v2 = dot( v,
 v );

		float w2 = a2 / v2;

		return RECIPROCAL_PI * a2 * pow2 ( w2 );

	
}

#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir,
 const in vec3 viewDir,
 const in vec3 normal,
 const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;

		float f90 = material.clearcoatF90;

		float roughness = material.clearcoatRoughness;

		float alpha = pow2( roughness );

		vec3 halfDir = normalize( lightDir + viewDir );

		float dotNL = saturate( dot( normal,
 lightDir ) );

		float dotNV = saturate( dot( normal,
 viewDir ) );

		float dotNH = saturate( dot( normal,
 halfDir ) );

		float dotVH = saturate( dot( viewDir,
 halfDir ) );

		vec3 F = F_Schlick( f0,
 f90,
 dotVH );

		float V = V_GGX_SmithCorrelated( alpha,
 dotNL,
 dotNV );

		float D = D_GGX( alpha,
 dotNH );

		return F * ( V * D );

	
}

#endif
vec3 BRDF_GGX( const in vec3 lightDir,
 const in vec3 viewDir,
 const in vec3 normal,
 const in PhysicalMaterial material ) {

	vec3 f0 = material.specularColor;

	float f90 = material.specularF90;

	float roughness = material.roughness;

	float alpha = pow2( roughness );

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal,
 lightDir ) );

	float dotNV = saturate( dot( normal,
 viewDir ) );

	float dotNH = saturate( dot( normal,
 halfDir ) );

	float dotVH = saturate( dot( viewDir,
 halfDir ) );

	vec3 F = F_Schlick( f0,
 f90,
 dotVH );

	#ifdef USE_IRIDESCENCE
		F = mix( F,
 material.iridescenceFresnel,
 material.iridescence );

	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT,
 lightDir );

		float dotTV = dot( material.anisotropyT,
 viewDir );

		float dotTH = dot( material.anisotropyT,
 halfDir );

		float dotBL = dot( material.anisotropyB,
 lightDir );

		float dotBV = dot( material.anisotropyB,
 viewDir );

		float dotBH = dot( material.anisotropyB,
 halfDir );

		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT,
 alpha,
 dotTV,
 dotBV,
 dotTL,
 dotBL,
 dotNV,
 dotNL );

		float D = D_GGX_Anisotropic( material.alphaT,
 alpha,
 dotNH,
 dotTH,
 dotBH );

	#else
		float V = V_GGX_SmithCorrelated( alpha,
 dotNL,
 dotNV );

		float D = D_GGX( alpha,
 dotNH );

	#endif
	return F * ( V * D );


}

vec2 LTC_Uv( const in vec3 N,
 const in vec3 V,
 const in float roughness ) {

	const float LUT_SIZE = 64.0;

	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;

	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N,
 V ) );

	vec2 uv = vec2( roughness,
 sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;


}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ),
 0.0 );


}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1,
 const in vec3 v2 ) {

	float x = dot( v1,
 v2 );

	float y = abs( x );

	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;

	float b = 3.4175940 + ( 4.1616724 + y ) * y;

	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x,
 1e-7 ) ) - v;

	return cross( v1,
 v2 ) * theta_sintheta;


}

vec3 LTC_Evaluate( const in vec3 N,
 const in vec3 V,
 const in vec3 P,
 const in mat3 mInv,
 const in vec3 rectCoords[ 4 ] ) {

	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];

	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];

	vec3 lightNormal = cross( v1,
 v2 );

	if( dot( lightNormal,
 P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	vec3 T1,
 T2;

	T1 = normalize( V - N * dot( V,
 N ) );

	T2 = - cross( N,
 T1 );

	mat3 mat = mInv * transposeMat3( mat3( T1,
 T2,
 N ) );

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

	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ],
 coords[ 1 ] );

	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ],
 coords[ 2 ] );

	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ],
 coords[ 3 ] );

	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ],
 coords[ 0 ] );

	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

	return vec3( result );


}

#if defined( USE_SHEEN )
float D_Charlie( float roughness,
 float dotNH ) {

	float alpha = pow2( roughness );

	float invAlpha = 1.0 / alpha;

	float cos2h = dotNH * dotNH;

	float sin2h = max( 1.0 - cos2h,
 0.0078125 );

	return ( 2.0 + invAlpha ) * pow( sin2h,
 invAlpha * 0.5 ) / ( 2.0 * PI );


}

float V_Neubelt( float dotNV,
 float dotNL ) {

	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );


}

vec3 BRDF_Sheen( const in vec3 lightDir,
 const in vec3 viewDir,
 const in vec3 normal,
 vec3 sheenColor,
 const in float sheenRoughness ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal,
 lightDir ) );

	float dotNV = saturate( dot( normal,
 viewDir ) );

	float dotNH = saturate( dot( normal,
 halfDir ) );

	float D = D_Charlie( sheenRoughness,
 dotNH );

	float V = V_Neubelt( dotNV,
 dotNL );

	return sheenColor * ( D * V );


}

#endif
float IBLSheenBRDF( const in vec3 normal,
 const in vec3 viewDir,
 const in float roughness ) {

	float dotNV = saturate( dot( normal,
 viewDir ) );

	float r2 = roughness * roughness;

	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;

	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;

	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );

	return saturate( DG * RECIPROCAL_PI );


}

vec2 DFGApprox( const in vec3 normal,
 const in vec3 viewDir,
 const in float roughness ) {

	float dotNV = saturate( dot( normal,
 viewDir ) );

	const vec4 c0 = vec4( - 1,
 - 0.0275,
 - 0.572,
 0.022 );

	const vec4 c1 = vec4( 1,
 0.0425,
 1.04,
 - 0.04 );

	vec4 r = roughness * c0 + c1;

	float a004 = min( r.x * r.x,
 exp2( - 9.28 * dotNV ) ) * r.x + r.y;

	vec2 fab = vec2( - 1.04,
 1.04 ) * a004 + r.zw;

	return fab;


}

vec3 EnvironmentBRDF( const in vec3 normal,
 const in vec3 viewDir,
 const in vec3 specularColor,
 const in float specularF90,
 const in float roughness ) {

	vec2 fab = DFGApprox( normal,
 viewDir,
 roughness );

	return specularColor * fab.x + specularF90 * fab.y;


}

#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal,
 const in vec3 viewDir,
 const in vec3 specularColor,
 const in float specularF90,
 const in float iridescence,
 const in vec3 iridescenceF0,
 const in float roughness,
 inout vec3 singleScatter,
 inout vec3 multiScatter ) {

#else
void computeMultiscattering( const in vec3 normal,
 const in vec3 viewDir,
 const in vec3 specularColor,
 const in float specularF90,
 const in float roughness,
 inout vec3 singleScatter,
 inout vec3 multiScatter ) {

#endif
	vec2 fab = DFGApprox( normal,
 viewDir,
 roughness );

	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor,
 iridescenceF0,
 iridescence );

	#else
		vec3 Fr = specularColor;

	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;

	float Ess = fab.x + fab.y;

	float Ems = 1.0 - Ess;

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

	singleScatter += FssEss;

	multiScatter += Fms * Ems;


}

#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight,
 const in vec3 geometryPosition,
 const in vec3 geometryNormal,
 const in vec3 geometryViewDir,
 const in vec3 geometryClearcoatNormal,
 const in PhysicalMaterial material,
 inout ReflectedLight reflectedLight ) {

		vec3 normal = geometryNormal;

		vec3 viewDir = geometryViewDir;

		vec3 position = geometryPosition;

		vec3 lightPos = rectAreaLight.position;

		vec3 halfWidth = rectAreaLight.halfWidth;

		vec3 halfHeight = rectAreaLight.halfHeight;

		vec3 lightColor = rectAreaLight.color;

		float roughness = material.roughness;

		vec3 rectCoords[ 4 ];

		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;

		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;

		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal,
 viewDir,
 roughness );

		vec4 t1 = texture2D( ltc_1,
 uv );

		vec4 t2 = texture2D( ltc_2,
 uv );

		mat3 mInv = mat3(
			vec3( t1.x,
 0,
 t1.y ),

			vec3(    0,
 1,
    0 ),

			vec3( t1.z,
 0,
 t1.w )
		);

		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal,
 viewDir,
 position,
 mInv,
 rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal,
 viewDir,
 position,
 mat3( 1.0 ),
 rectCoords );

	
}

#endif
void RE_Direct_Physical( const in IncidentLight directLight,
 const in vec3 geometryPosition,
 const in vec3 geometryNormal,
 const in vec3 geometryViewDir,
 const in vec3 geometryClearcoatNormal,
 const in PhysicalMaterial material,
 inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal,
 directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal,
 directLight.direction ) );

		vec3 ccIrradiance = dotNLcc * directLight.color;

		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction,
 geometryViewDir,
 geometryClearcoatNormal,
 material );

	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction,
 geometryViewDir,
 geometryNormal,
 material.sheenColor,
 material.sheenRoughness );

	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction,
 geometryViewDir,
 geometryNormal,
 material );

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );


}

void RE_IndirectDiffuse_Physical( const in vec3 irradiance,
 const in vec3 geometryPosition,
 const in vec3 geometryNormal,
 const in vec3 geometryViewDir,
 const in vec3 geometryClearcoatNormal,
 const in PhysicalMaterial material,
 inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );


}

void RE_IndirectSpecular_Physical( const in vec3 radiance,
 const in vec3 irradiance,
 const in vec3 clearcoatRadiance,
 const in vec3 geometryPosition,
 const in vec3 geometryNormal,
 const in vec3 geometryViewDir,
 const in vec3 geometryClearcoatNormal,
 const in PhysicalMaterial material,
 inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal,
 geometryViewDir,
 material.clearcoatF0,
 material.clearcoatF90,
 material.clearcoatRoughness );

	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal,
 geometryViewDir,
 material.sheenRoughness );

	#endif
	vec3 singleScattering = vec3( 0.0 );

	vec3 multiScattering = vec3( 0.0 );

	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;

	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal,
 geometryViewDir,
 material.specularColor,
 material.specularF90,
 material.iridescence,
 material.iridescenceFresnel,
 material.roughness,
 singleScattering,
 multiScattering );

	#else
		computeMultiscattering( geometryNormal,
 geometryViewDir,
 material.specularColor,
 material.specularF90,
 material.roughness,
 singleScattering,
 multiScattering );

	#endif
	vec3 totalScattering = singleScattering + multiScattering;

	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r,
 totalScattering.g ),
 totalScattering.b ) );

	reflectedLight.indirectSpecular += radiance * singleScattering;

	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;

	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;


}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV,
 const in float ambientOcclusion,
 const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion,
 exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );


}
`,
vD=`
vec3 geometryPosition = - vViewPosition;

vec3 geometryNormal = normal;

vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0,
 0,
 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;

#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal,
 geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	
}
 else {

		material.iridescence = saturate( material.iridescence );

	
}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0,
 material.iridescenceIOR,
 dotNVi,
 material.iridescenceThickness,
 material.specularColor );

		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel,
 1.0,
 dotNVi );

	
}

#endif
IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;

	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;

	#endif
	#pragma unroll_loop_start
	for ( int i = 0;
 i < NUM_POINT_LIGHTS;
 i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight,
 geometryPosition,
 directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];

		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ],
 pointLightShadow.shadowMapSize,
 pointLightShadow.shadowIntensity,
 pointLightShadow.shadowBias,
 pointLightShadow.shadowRadius,
 vPointShadowCoord[ i ],
 pointLightShadow.shadowCameraNear,
 pointLightShadow.shadowCameraFar ) : 1.0;

		#endif
		RE_Direct( directLight,
 geometryPosition,
 geometryNormal,
 geometryViewDir,
 geometryClearcoatNormal,
 material,
 reflectedLight );

	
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
	for ( int i = 0;
 i < NUM_SPOT_LIGHTS;
 i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight,
 geometryPosition,
 directLight );

		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;

			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ),
 vec3( 1.0 ) ) );

			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ],
 spotLightCoord.xy );

			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;

		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];

		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ],
 spotLightShadow.shadowMapSize,
 spotLightShadow.shadowIntensity,
 spotLightShadow.shadowBias,
 spotLightShadow.shadowRadius,
 vSpotLightCoord[ i ] ) : 1.0;

		#endif
		RE_Direct( directLight,
 geometryPosition,
 geometryNormal,
 geometryViewDir,
 geometryClearcoatNormal,
 material,
 reflectedLight );

	
}

	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;

	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;

	#endif
	#pragma unroll_loop_start
	for ( int i = 0;
 i < NUM_DIR_LIGHTS;
 i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight,
 directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];

		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ],
 directionalLightShadow.shadowMapSize,
 directionalLightShadow.shadowIntensity,
 directionalLightShadow.shadowBias,
 directionalLightShadow.shadowRadius,
 vDirectionalShadowCoord[ i ] ) : 1.0;

		#endif
		RE_Direct( directLight,
 geometryPosition,
 geometryNormal,
 geometryViewDir,
 geometryClearcoatNormal,
 material,
 reflectedLight );

	
}

	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0;
 i < NUM_RECT_AREA_LIGHTS;
 i ++ ) {

		rectAreaLight = rectAreaLights[ i ];

		RE_Direct_RectArea( rectAreaLight,
 geometryPosition,
 geometryNormal,
 geometryViewDir,
 geometryClearcoatNormal,
 material,
 reflectedLight );

	
}

	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe,
 geometryNormal );

	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0;
 i < NUM_HEMI_LIGHTS;
 i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ],
 geometryNormal );

		
}

		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );

	vec3 clearcoatRadiance = vec3( 0.0 );

#endif`,
_D=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap,
 vLightMapUv );

		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );

	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir,
 geometryNormal,
 material.roughness,
 material.anisotropyB,
 material.anisotropy );

	#else
		radiance += getIBLRadiance( geometryViewDir,
 geometryNormal,
 material.roughness );

	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir,
 geometryClearcoatNormal,
 material.clearcoatRoughness );

	#endif
#endif`,
yD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance,
 geometryPosition,
 geometryNormal,
 geometryViewDir,
 geometryClearcoatNormal,
 material,
 reflectedLight );

#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance,
 iblIrradiance,
 clearcoatRadiance,
 geometryPosition,
 geometryNormal,
 geometryViewDir,
 geometryClearcoatNormal,
 material,
 reflectedLight );

#endif`,
xD=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif`,
SD=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;

	varying float vFragDepth;

	varying float vIsPerspective;

#endif`,
ED=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;

	varying float vIsPerspective;

#endif`,
MD=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;

	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif`,
wD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map,
 vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif
	diffuseColor *= sampledDiffuseColor;

#endif`,
TD=`#ifdef USE_MAP
	uniform sampler2D map;

#endif`,
AD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;

	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x,
 1.0 - gl_PointCoord.y,
 1 ) ).xy;

	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map,
 uv );

#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap,
 uv ).g;

#endif`,
bD=`#if defined( USE_POINTS_UV )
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

#endif`,
CD=`float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap,
 vMetalnessMapUv );

	metalnessFactor *= texelMetalness.b;

#endif`,
RD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;

#endif`,
PD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture,
 ivec2( 0,
 gl_InstanceID ),
 0 ).r;

	for ( int i = 0;
 i < MORPHTARGETS_COUNT;
 i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture,
 ivec2( i + 1,
 gl_InstanceID ),
 0 ).r;

	
}

#endif`,
DD=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;

	for ( int i = 0;
 i < MORPHTARGETS_COUNT;
 i ++ ) {

		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID,
 i,
 2 ) * morphTargetInfluences[ i ];

		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID,
 i,
 2 ).rgb * morphTargetInfluences[ i ];

		#endif
	
}

#endif`,
LD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0;
 i < MORPHTARGETS_COUNT;
 i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID,
 i,
 1 ).xyz * morphTargetInfluences[ i ];

	
}

#endif`,
ID=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;

		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	#endif
	uniform sampler2DArray morphTargetsTexture;

	uniform ivec2 morphTargetsTextureSize;

	vec4 getMorph( const in int vertexIndex,
 const in int morphTargetIndex,
 const in int offset ) {

		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;

		int y = texelIndex / morphTargetsTextureSize.x;

		int x = texelIndex - y * morphTargetsTextureSize.x;

		ivec3 morphUV = ivec3( x,
 y,
 morphTargetIndex );

		return texelFetch( morphTargetsTexture,
 morphUV,
 0 );

	
}

#endif`,
ND=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0;
 i < MORPHTARGETS_COUNT;
 i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID,
 i,
 0 ).xyz * morphTargetInfluences[ i ];

	
}

#endif`,
UD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );

	vec3 fdy = dFdy( vViewPosition );

	vec3 normal = normalize( cross( fdx,
 fdy ) );

#else
	vec3 normal = normalize( vNormal );

	#ifdef DOUBLE_SIDED
		normal *= faceDirection;

	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ),
 normalize( vBitangent ),
 normal );

	#else
		mat3 tbn = getTangentFrame( - vViewPosition,
 normal,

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
		mat3 tbn2 = mat3( normalize( vTangent ),
 normalize( vBitangent ),
 normal );

	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition,
 normal,
 vClearcoatNormalMapUv );

	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;

		tbn2[1] *= faceDirection;

	#endif
#endif
vec3 nonPerturbedNormal = normal;
`,
OD=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap,
 vNormalMapUv ).xyz * 2.0 - 1.0;

	#ifdef FLIP_SIDED
		normal = - normal;

	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;

	#endif
	normal = normalize( normalMatrix * normal );

#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap,
 vNormalMapUv ).xyz * 2.0 - 1.0;

	mapN.xy *= normalScale;

	normal = normalize( tbn * mapN );

#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition,
 normal,
 dHdxy_fwd(),
 faceDirection );

#endif`,
FD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;

	#ifdef USE_TANGENT
		varying vec3 vTangent;

		varying vec3 vBitangent;

	#endif
#endif`,
kD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;

	#ifdef USE_TANGENT
		varying vec3 vTangent;

		varying vec3 vBitangent;

	#endif
#endif`,
BD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );

		vBitangent = normalize( cross( vNormal,
 vTangent ) * tangent.w );

	#endif
#endif`,
zD=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;

	uniform vec2 normalScale;

#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;

#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos,
 vec3 surf_norm,
 vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );

		vec3 q1 = dFdy( eye_pos.xyz );

		vec2 st0 = dFdx( uv.st );

		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm;

		vec3 q1perp = cross( q1,
 N );

		vec3 q0perp = cross( N,
 q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;

		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T,
 T ),
 dot( B,
 B ) );

		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale,
 B * scale,
 N );

	
}

#endif`,
HD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;

#endif`,
VD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap,
 vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;

	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif`,
GD=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;

	uniform vec2 clearcoatNormalScale;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;

#endif`,
WD=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;

#endif`,
XD=`#ifdef OPAQUE
diffuseColor.a = 1.0;

#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;

#endif
gl_FragColor = vec4( outgoingLight,
 diffuseColor.a );
`,
jD=`vec3 packNormalToRGB( const in vec3 normal ) {

	return normalize( normal ) * 0.5 + 0.5;


}

vec3 unpackRGBToNormal( const in vec3 rgb ) {

	return 2.0 * rgb.xyz - 1.0;


}

const float PackUpscale = 256. / 255.;
const float UnpackDownscale = 255. / 256.;
const float ShiftRight8 = 1. / 256.;

const float Inv255 = 1. / 255.;

const vec4 PackFactors = vec4( 1.0,
 256.0,
 256.0 * 256.0,
 256.0 * 256.0 * 256.0 );

const vec2 UnpackFactors2 = vec2( UnpackDownscale,
 1.0 / PackFactors.g );

const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg,
 1.0 / PackFactors.b );

const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb,
 1.0 / PackFactors.a );

vec4 packDepthToRGBA( const in float v ) {

	if( v <= 0.0 )
		return vec4( 0.,
 0.,
 0.,
 0. );

	if( v >= 1.0 )
		return vec4( 1.,
 1.,
 1.,
 1. );

	float vuf;

	float af = modf( v * PackFactors.a,
 vuf );

	float bf = modf( vuf * ShiftRight8,
 vuf );

	float gf = modf( vuf * ShiftRight8,
 vuf );

	return vec4( vuf * Inv255,
 gf * PackUpscale,
 bf * PackUpscale,
 af );


}

vec3 packDepthToRGB( const in float v ) {

	if( v <= 0.0 )
		return vec3( 0.,
 0.,
 0. );

	if( v >= 1.0 )
		return vec3( 1.,
 1.,
 1. );

	float vuf;

	float bf = modf( v * PackFactors.b,
 vuf );

	float gf = modf( vuf * ShiftRight8,
 vuf );

	return vec3( vuf * Inv255,
 gf * PackUpscale,
 bf );


}

vec2 packDepthToRG( const in float v ) {

	if( v <= 0.0 )
		return vec2( 0.,
 0. );

	if( v >= 1.0 )
		return vec2( 1.,
 1. );

	float vuf;

	float gf = modf( v * 256.,
 vuf );

	return vec2( vuf * Inv255,
 gf );


}

float unpackRGBAToDepth( const in vec4 v ) {

	return dot( v,
 UnpackFactors4 );


}

float unpackRGBToDepth( const in vec3 v ) {

	return dot( v,
 UnpackFactors3 );


}

float unpackRGToDepth( const in vec2 v ) {

	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;


}

vec4 pack2HalfToRGBA( const in vec2 v ) {

	vec4 r = vec4( v.x,
 fract( v.x * 255.0 ),
 v.y,
 fract( v.y * 255.0 ) );

	return vec4( r.x - r.y / 255.0,
 r.y,
 r.z - r.w / 255.0,
 r.w );


}

vec2 unpackRGBATo2Half( const in vec4 v ) {

	return vec2( v.x + ( v.y / 255.0 ),
 v.z + ( v.w / 255.0 ) );


}

float viewZToOrthographicDepth( const in float viewZ,
 const in float near,
 const in float far ) {

	return ( viewZ + near ) / ( near - far );


}

float orthographicDepthToViewZ( const in float depth,
 const in float near,
 const in float far ) {

	return depth * ( near - far ) - near;


}

float viewZToPerspectiveDepth( const in float viewZ,
 const in float near,
 const in float far ) {

	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );


}

float perspectiveDepthToViewZ( const in float depth,
 const in float near,
 const in float far ) {

	return ( near * far ) / ( ( far - near ) * depth - far );


}
`,
YD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;

#endif`,
qD=`vec4 mvPosition = vec4( transformed,
 1.0 );

#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;

#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;

#endif
mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`,
$D=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif`,
KD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {

		float grid_position = rand( gl_FragCoord.xy );

		vec3 dither_shift_RGB = vec3( 0.25 / 255.0,
 -0.25 / 255.0,
 0.25 / 255.0 );

		dither_shift_RGB = mix( 2.0 * dither_shift_RGB,
 -2.0 * dither_shift_RGB,
 grid_position );

		return color + dither_shift_RGB;

	
}

#endif`,
ZD=`float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap,
 vRoughnessMapUv );

	roughnessFactor *= texelRoughness.g;

#endif`,
QD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;

#endif`,
JD=`#if NUM_SPOT_LIGHT_COORDS > 0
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

		
}
;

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

		
}
;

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

		
}
;

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif
	float texture2DCompare( sampler2D depths,
 vec2 uv,
 float compare ) {

		float depth = unpackRGBAToDepth( texture2D( depths,
 uv ) );

		#ifdef USE_REVERSEDEPTHBUF
			return step( depth,
 compare );

		#else
			return step( compare,
 depth );

		#endif
	
}

	vec2 texture2DDistribution( sampler2D shadow,
 vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow,
 uv ) );

	
}

	float VSMShadow (sampler2D shadow,
 vec2 uv,
 float compare ){

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow,
 uv );

		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x,
 compare );

		#else
			float hard_shadow = step( compare ,
 distribution.x );

		#endif
		if (hard_shadow != 1.0 ) {

			float distance = compare - distribution.x ;

			float variance = max( 0.00000,
 distribution.y * distribution.y );

			float softness_probability = variance / (variance + distance * distance );
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ),
 0.0,
 1.0 );
			occlusion = clamp( max( hard_shadow,
 softness_probability ),
 0.0,
 1.0 );

		
}

		return occlusion;

	
}

	float getShadow( sampler2D shadowMap,
 vec2 shadowMapSize,
 float shadowIntensity,
 float shadowBias,
 float shadowRadius,
 vec4 shadowCoord ) {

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
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx0,
 dy0 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( 0.0,
 dy0 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx1,
 dy0 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx2,
 dy2 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( 0.0,
 dy2 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx3,
 dy2 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx0,
 0.0 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx2,
 0.0 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy,
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx3,
 0.0 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx1,
 0.0 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx2,
 dy3 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( 0.0,
 dy3 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx3,
 dy3 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx0,
 dy1 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( 0.0,
 dy1 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 shadowCoord.xy + vec2( dx1,
 dy1 ),
 shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx = texelSize.x;

			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;

			vec2 f = fract( uv * shadowMapSize + 0.5 );

			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap,
 uv,
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 uv + vec2( dx,
 0.0 ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 uv + vec2( 0.0,
 dy ),
 shadowCoord.z ) +
				texture2DCompare( shadowMap,
 uv + texelSize,
 shadowCoord.z ) +
				mix( texture2DCompare( shadowMap,
 uv + vec2( -dx,
 0.0 ),
 shadowCoord.z ),

					 texture2DCompare( shadowMap,
 uv + vec2( 2.0 * dx,
 0.0 ),
 shadowCoord.z ),

					 f.x ) +
				mix( texture2DCompare( shadowMap,
 uv + vec2( -dx,
 dy ),
 shadowCoord.z ),

					 texture2DCompare( shadowMap,
 uv + vec2( 2.0 * dx,
 dy ),
 shadowCoord.z ),

					 f.x ) +
				mix( texture2DCompare( shadowMap,
 uv + vec2( 0.0,
 -dy ),
 shadowCoord.z ),

					 texture2DCompare( shadowMap,
 uv + vec2( 0.0,
 2.0 * dy ),
 shadowCoord.z ),

					 f.y ) +
				mix( texture2DCompare( shadowMap,
 uv + vec2( dx,
 -dy ),
 shadowCoord.z ),

					 texture2DCompare( shadowMap,
 uv + vec2( dx,
 2.0 * dy ),
 shadowCoord.z ),

					 f.y ) +
				mix( mix( texture2DCompare( shadowMap,
 uv + vec2( -dx,
 -dy ),
 shadowCoord.z ),

						  texture2DCompare( shadowMap,
 uv + vec2( 2.0 * dx,
 -dy ),
 shadowCoord.z ),

						  f.x ),

					 mix( texture2DCompare( shadowMap,
 uv + vec2( -dx,
 2.0 * dy ),
 shadowCoord.z ),

						  texture2DCompare( shadowMap,
 uv + vec2( 2.0 * dx,
 2.0 * dy ),
 shadowCoord.z ),

						  f.x ),

					 f.y )
			) * ( 1.0 / 9.0 );

		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap,
 shadowCoord.xy,
 shadowCoord.z );

		#else
			shadow = texture2DCompare( shadowMap,
 shadowCoord.xy,
 shadowCoord.z );

		#endif
		
}

		return mix( 1.0,
 shadow,
 shadowIntensity );

	
}

	vec2 cubeToUV( vec3 v,
 float texelSizeY ) {

		vec3 absV = abs( v );

		float scaleToCube = 1.0 / max( absV.x,
 max( absV.y,
 absV.z ) );

		absV *= scaleToCube;

		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;

		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		
}
 else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );

			planar.x = v.z * signX + 2.0 * signX;

		
}
 else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );

			planar.x = v.x + 2.0 * signY + 2.0;

			planar.y = v.z * signY - 2.0;

		
}

		return vec2( 0.125,
 0.25 ) * planar + vec2( 0.375,
 0.75 );

	
}

	float getPointShadow( sampler2D shadowMap,
 vec2 shadowMapSize,
 float shadowIntensity,
 float shadowBias,
 float shadowRadius,
 vec4 shadowCoord,
 float shadowCameraNear,
 float shadowCameraFar ) {

		float shadow = 1.0;

		vec3 lightToPosition = shadowCoord.xyz;

		
		float lightToPositionLength = length( lightToPosition );

		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {

			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );
			dp += shadowBias;

			vec3 bd3D = normalize( lightToPosition );

			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0,
 2.0 ) );

			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1,
 1 ) * shadowRadius * texelSize.y;

				shadow = (
					texture2DCompare( shadowMap,
 cubeToUV( bd3D + offset.xyy,
 texelSize.y ),
 dp ) +
					texture2DCompare( shadowMap,
 cubeToUV( bd3D + offset.yyy,
 texelSize.y ),
 dp ) +
					texture2DCompare( shadowMap,
 cubeToUV( bd3D + offset.xyx,
 texelSize.y ),
 dp ) +
					texture2DCompare( shadowMap,
 cubeToUV( bd3D + offset.yyx,
 texelSize.y ),
 dp ) +
					texture2DCompare( shadowMap,
 cubeToUV( bd3D,
 texelSize.y ),
 dp ) +
					texture2DCompare( shadowMap,
 cubeToUV( bd3D + offset.xxy,
 texelSize.y ),
 dp ) +
					texture2DCompare( shadowMap,
 cubeToUV( bd3D + offset.yxy,
 texelSize.y ),
 dp ) +
					texture2DCompare( shadowMap,
 cubeToUV( bd3D + offset.xxx,
 texelSize.y ),
 dp ) +
					texture2DCompare( shadowMap,
 cubeToUV( bd3D + offset.yxx,
 texelSize.y ),
 dp )
				) * ( 1.0 / 9.0 );

			#else
				shadow = texture2DCompare( shadowMap,
 cubeToUV( bd3D,
 texelSize.y ),
 dp );

			#endif
		
}

		return mix( 1.0,
 shadow,
 shadowIntensity );

	
}

#endif`,
eL=`#if NUM_SPOT_LIGHT_COORDS > 0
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

		
}
;

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {

			float shadowIntensity;

			float shadowBias;

			float shadowNormalBias;

			float shadowRadius;

			vec2 shadowMapSize;

		
}
;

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

		
}
;

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif
#endif`,
tL=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal,
 viewMatrix );

	vec4 shadowWorldPosition;

#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0;
 i < NUM_DIR_LIGHT_SHADOWS;
 i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias,
 0 );

			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;

		
}

		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0;
 i < NUM_POINT_LIGHT_SHADOWS;
 i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias,
 0 );

			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;

		
}

		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0;
 i < NUM_SPOT_LIGHT_COORDS;
 i ++ ) {

		shadowWorldPosition = worldPosition;

		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;

		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;

	
}

	#pragma unroll_loop_end
#endif`,
nL=`float getShadowMask() {

	float shadow = 1.0;

	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0;
 i < NUM_DIR_LIGHT_SHADOWS;
 i ++ ) {

		directionalLight = directionalLightShadows[ i ];

		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ],
 directionalLight.shadowMapSize,
 directionalLight.shadowIntensity,
 directionalLight.shadowBias,
 directionalLight.shadowRadius,
 vDirectionalShadowCoord[ i ] ) : 1.0;

	
}

	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;

	#pragma unroll_loop_start
	for ( int i = 0;
 i < NUM_SPOT_LIGHT_SHADOWS;
 i ++ ) {

		spotLight = spotLightShadows[ i ];

		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ],
 spotLight.shadowMapSize,
 spotLight.shadowIntensity,
 spotLight.shadowBias,
 spotLight.shadowRadius,
 vSpotLightCoord[ i ] ) : 1.0;

	
}

	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;

	#pragma unroll_loop_start
	for ( int i = 0;
 i < NUM_POINT_LIGHT_SHADOWS;
 i ++ ) {

		pointLight = pointLightShadows[ i ];

		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ],
 pointLight.shadowMapSize,
 pointLight.shadowIntensity,
 pointLight.shadowBias,
 pointLight.shadowRadius,
 vPointShadowCoord[ i ],
 pointLight.shadowCameraNear,
 pointLight.shadowCameraFar ) : 1.0;

	
}

	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;


}
`,
iL=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );

	mat4 boneMatY = getBoneMatrix( skinIndex.y );

	mat4 boneMatZ = getBoneMatrix( skinIndex.z );

	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif`,
rL=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;

	uniform mat4 bindMatrixInverse;

	uniform highp sampler2D boneTexture;

	mat4 getBoneMatrix( const in float i ) {

		int size = textureSize( boneTexture,
 0 ).x;

		int j = int( i ) * 4;

		int x = j % size;

		int y = j / size;

		vec4 v1 = texelFetch( boneTexture,
 ivec2( x,
 y ),
 0 );

		vec4 v2 = texelFetch( boneTexture,
 ivec2( x + 1,
 y ),
 0 );

		vec4 v3 = texelFetch( boneTexture,
 ivec2( x + 2,
 y ),
 0 );

		vec4 v4 = texelFetch( boneTexture,
 ivec2( x + 3,
 y ),
 0 );

		return mat4( v1,
 v2,
 v3,
 v4 );

	
}

#endif`,
sL=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed,
 1.0 );

	vec4 skinned = vec4( 0.0 );

	skinned += boneMatX * skinVertex * skinWeight.x;

	skinned += boneMatY * skinVertex * skinWeight.y;

	skinned += boneMatZ * skinVertex * skinWeight.z;

	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif`,
oL=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );

	skinMatrix += skinWeight.x * boneMatX;

	skinMatrix += skinWeight.y * boneMatY;

	skinMatrix += skinWeight.z * boneMatZ;

	skinMatrix += skinWeight.w * boneMatW;

	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;

	objectNormal = vec4( skinMatrix * vec4( objectNormal,
 0.0 ) ).xyz;

	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent,
 0.0 ) ).xyz;

	#endif
#endif`,
aL=`float specularStrength;

#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap,
 vSpecularMapUv );

	specularStrength = texelSpecular.r;

#else
	specularStrength = 1.0;

#endif`,
lL=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;

#endif`,
cL=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif`,
uL=`#ifndef saturate
#define saturate( a ) clamp( a,
 0.0,
 1.0 )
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

	color = max( vec3( 0.0 ),
 color - 0.004 );

	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ),
 vec3( 2.2 ) );


}

vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;

	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;

	return a / b;


}

vec3 ACESFilmicToneMapping( vec3 color ) {

	const mat3 ACESInputMat = mat3(
		vec3( 0.59719,
 0.07600,
 0.02840 ),
		vec3( 0.35458,
 0.90834,
 0.13383 ),

		vec3( 0.04823,
 0.01566,
 0.83777 )
	);

	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475,
 -0.10208,
 -0.00327 ),
		vec3( -0.53108,
  1.10813,
 -0.07276 ),

		vec3( -0.07367,
 -0.00605,
  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	return saturate( color );


}

const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605,
 - 0.1246,
 - 0.0182 ),

	vec3( - 0.5876,
 1.1329,
 - 0.1006 ),

	vec3( - 0.0728,
 - 0.0083,
 1.1187 )
);

const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274,
 0.0691,
 0.0164 ),

	vec3( 0.3293,
 0.9195,
 0.0880 ),

	vec3( 0.0433,
 0.0113,
 0.8956 )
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
		vec3( 0.856627153315983,
 0.137318972929847,
 0.11189821299995 ),

		vec3( 0.0951212405381588,
 0.761241990602591,
 0.0767994186031903 ),

		vec3( 0.0482516061458583,
 0.101439036467562,
 0.811302368396859 )
	);

	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368,
 - 0.1413297634984383,
 - 0.14132976349843826 ),

		vec3( - 0.11060664309660323,
 1.157823702216272,
 - 0.11060664309660294 ),

		vec3( - 0.016493938717834573,
 - 0.016493938717834257,
 1.2519364065950405 )
	);

	const float AgxMinEv = - 12.47393;
	const float AgxMaxEv = 4.026069;

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	color = max( color,
 1e-10 );
	color = log2( color );

	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color,
 0.0,
 1.0 );

	color = agxDefaultContrastApprox( color );

	color = AgXOutsetMatrix * color;

	color = pow( max( vec3( 0.0 ),
 color ),
 vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	color = clamp( color,
 0.0,
 1.0 );

	return color;


}

vec3 NeutralToneMapping( vec3 color ) {

	const float StartCompression = 0.8 - 0.04;

	const float Desaturation = 0.15;

	color *= toneMappingExposure;

	float x = min( color.r,
 min( color.g,
 color.b ) );

	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;

	color -= offset;

	float peak = max( color.r,
 max( color.g,
 color.b ) );

	if ( peak < StartCompression ) return color;

	float d = 1. - StartCompression;

	float newPeak = 1. - d * d / ( peak + d - StartCompression );

	color *= newPeak / peak;

	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );

	return mix( color,
 vec3( newPeak ),
 g );


}

vec3 CustomToneMapping( vec3 color ) {
 return color;
 
}
`,
dL=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;

	material.transmissionAlpha = 1.0;

	material.thickness = thickness;

	material.attenuationDistance = attenuationDistance;

	material.attenuationColor = attenuationColor;

	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap,
 vTransmissionMapUv ).r;

	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap,
 vThicknessMapUv ).g;

	#endif
	vec3 pos = vWorldPosition;

	vec3 v = normalize( cameraPosition - pos );

	vec3 n = inverseTransformDirection( normal,
 viewMatrix );

	vec4 transmitted = getIBLVolumeRefraction(
		n,
 v,
 material.roughness,
 material.diffuseColor,
 material.specularColor,
 material.specularF90,

		pos,
 modelMatrix,
 viewMatrix,
 projectionMatrix,
 material.dispersion,
 material.ior,
 material.thickness,

		material.attenuationColor,
 material.attenuationDistance );

	material.transmissionAlpha = mix( material.transmissionAlpha,
 transmitted.a,
 material.transmission );

	totalDiffuse = mix( totalDiffuse,
 transmitted.rgb,
 material.transmission );

#endif`,
fL=`#ifdef USE_TRANSMISSION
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

	vec4 bicubic( sampler2D tex,
 vec2 uv,
 vec4 texelSize,
 float lod ) {

		uv = uv * texelSize.zw + 0.5;

		vec2 iuv = floor( uv );

		vec2 fuv = fract( uv );

		float g0x = g0( fuv.x );

		float g1x = g1( fuv.x );

		float h0x = h0( fuv.x );

		float h1x = h1( fuv.x );

		float h0y = h0( fuv.y );

		float h1y = h1( fuv.y );

		vec2 p0 = ( vec2( iuv.x + h0x,
 iuv.y + h0y ) - 0.5 ) * texelSize.xy;

		vec2 p1 = ( vec2( iuv.x + h1x,
 iuv.y + h0y ) - 0.5 ) * texelSize.xy;

		vec2 p2 = ( vec2( iuv.x + h0x,
 iuv.y + h1y ) - 0.5 ) * texelSize.xy;

		vec2 p3 = ( vec2( iuv.x + h1x,
 iuv.y + h1y ) - 0.5 ) * texelSize.xy;

		return g0( fuv.y ) * ( g0x * textureLod( tex,
 p0,
 lod ) + g1x * textureLod( tex,
 p1,
 lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex,
 p2,
 lod ) + g1x * textureLod( tex,
 p3,
 lod ) );

	
}

	vec4 textureBicubic( sampler2D sampler,
 vec2 uv,
 float lod ) {

		vec2 fLodSize = vec2( textureSize( sampler,
 int( lod ) ) );

		vec2 cLodSize = vec2( textureSize( sampler,
 int( lod + 1.0 ) ) );

		vec2 fLodSizeInv = 1.0 / fLodSize;

		vec2 cLodSizeInv = 1.0 / cLodSize;

		vec4 fSample = bicubic( sampler,
 uv,
 vec4( fLodSizeInv,
 fLodSize ),
 floor( lod ) );

		vec4 cSample = bicubic( sampler,
 uv,
 vec4( cLodSizeInv,
 cLodSize ),
 ceil( lod ) );

		return mix( fSample,
 cSample,
 fract( lod ) );

	
}

	vec3 getVolumeTransmissionRay( const in vec3 n,
 const in vec3 v,
 const in float thickness,
 const in float ior,
 const in mat4 modelMatrix ) {

		vec3 refractionVector = refract( - v,
 normalize( n ),
 1.0 / ior );

		vec3 modelScale;

		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );

		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );

		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		return normalize( refractionVector ) * thickness * modelScale;

	
}

	float applyIorToRoughness( const in float roughness,
 const in float ior ) {

		return roughness * clamp( ior * 2.0 - 2.0,
 0.0,
 1.0 );

	
}

	vec4 getTransmissionSample( const in vec2 fragCoord,
 const in float roughness,
 const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness,
 ior );

		return textureBicubic( transmissionSamplerMap,
 fragCoord.xy,
 lod );

	
}

	vec3 volumeAttenuation( const in float transmissionDistance,
 const in vec3 attenuationColor,
 const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			return vec3( 1.0 );

		
}
 else {

			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;

			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );
			return transmittance;

		
}

	
}

	vec4 getIBLVolumeRefraction( const in vec3 n,
 const in vec3 v,
 const in float roughness,
 const in vec3 diffuseColor,

		const in vec3 specularColor,
 const in float specularF90,
 const in vec3 position,
 const in mat4 modelMatrix,

		const in mat4 viewMatrix,
 const in mat4 projMatrix,
 const in float dispersion,
 const in float ior,
 const in float thickness,

		const in vec3 attenuationColor,
 const in float attenuationDistance ) {

		vec4 transmittedLight;

		vec3 transmittance;

		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;

			vec3 iors = vec3( ior - halfSpread,
 ior,
 ior + halfSpread );

			for ( int i = 0;
 i < 3;
 i ++ ) {

				vec3 transmissionRay = getVolumeTransmissionRay( n,
 v,
 thickness,
 iors[ i ],
 modelMatrix );

				vec3 refractedRayExit = position + transmissionRay;

				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit,
 1.0 );

				vec2 refractionCoords = ndcPos.xy / ndcPos.w;

				refractionCoords += 1.0;

				refractionCoords /= 2.0;

				vec4 transmissionSample = getTransmissionSample( refractionCoords,
 roughness,
 iors[ i ] );

				transmittedLight[ i ] = transmissionSample[ i ];

				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ),
 attenuationColor,
 attenuationDistance )[ i ];

			
}

			transmittedLight.a /= 3.0;

		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n,
 v,
 thickness,
 ior,
 modelMatrix );

			vec3 refractedRayExit = position + transmissionRay;

			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit,
 1.0 );

			vec2 refractionCoords = ndcPos.xy / ndcPos.w;

			refractionCoords += 1.0;

			refractionCoords /= 2.0;

			transmittedLight = getTransmissionSample( refractionCoords,
 roughness,
 ior );

			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ),
 attenuationColor,
 attenuationDistance );

		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		vec3 F = EnvironmentBRDF( n,
 v,
 specularColor,
 specularF90,
 roughness );

		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor,
 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	
}

#endif`,
hL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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

#endif`,
pL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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

#endif`,
mL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv,
 1 ).xy;

#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV,
 1 ) ).xy;

#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV,
 1 ) ).xy;

#endif`,
gL=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed,
 1.0 );

	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;

	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;

	#endif
	worldPosition = modelMatrix * worldPosition;

#endif`;
const vL=`varying vec2 vUv;

uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv,
 1 ) ).xy;

	gl_Position = vec4( position.xy,
 1.0,
 1.0 );


}
`,
_L=`uniform sampler2D t2D;

uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D,
 vUv );

	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ),
 vec3( 2.4 ) ),
 texColor.rgb * 0.0773993808,
 vec3( lessThanEqual( texColor.rgb,
 vec3( 0.04045 ) ) ) ),
 texColor.w );

	#endif
	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`,
yL=`varying vec3 vWorldDirection;

#include <common>
void main() {

	vWorldDirection = transformDirection( position,
 modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;


}
`,
xL=`#ifdef ENVMAP_TYPE_CUBE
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
		vec4 texColor = textureCube( envMap,
 backgroundRotation * vec3( flipEnvMap * vWorldDirection.x,
 vWorldDirection.yz ) );

	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap,
 backgroundRotation * vWorldDirection,
 backgroundBlurriness );

	#else
		vec4 texColor = vec4( 0.0,
 0.0,
 0.0,
 1.0 );

	#endif
	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`,
SL=`varying vec3 vWorldDirection;

#include <common>
void main() {

	vWorldDirection = transformDirection( position,
 modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;


}
`,
EL=`uniform samplerCube tCube;

uniform float tFlip;

uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube,
 vec3( tFlip * vWorldDirection.x,
 vWorldDirection.yz ) );

	gl_FragColor = texColor;

	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`,
ML=`#include <common>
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


}
`,
wL=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ),
 opacity );

	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ),
 1.0 );

	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ),
 0.0,
 1.0 );

	#endif

}
`,
TL=`#define DISTANCE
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


}
`,
AL=`#define DISTANCE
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


}
`,
bL=`varying vec3 vWorldDirection;

#include <common>
void main() {

	vWorldDirection = transformDirection( position,
 modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,
CL=`uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>
void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect,
 sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`,
RL=`uniform float scale;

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

}
`,
PL=`uniform vec3 diffuse;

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

	vec4 diffuseColor = vec4( diffuse,
 opacity );

	#include <clipping_planes_fragment>
	if ( mod( vLineDistance,
 totalSize ) > dashSize ) {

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

}
`,
DL=`#include <common>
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

}
`,
LL=`uniform vec3 diffuse;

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

	vec4 diffuseColor = vec4( diffuse,
 opacity );

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ),
 vec3( 0.0 ),
 vec3( 0.0 ),
 vec3( 0.0 ) );

	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap,
 vLightMapUv );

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

}
`,
IL=`#define LAMBERT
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

}
`,
NL=`#define LAMBERT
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

	vec4 diffuseColor = vec4( diffuse,
 opacity );

	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ),
 vec3( 0.0 ),
 vec3( 0.0 ),
 vec3( 0.0 ) );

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

}
`,
UL=`#define MATCAP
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


}
`,
OL=`#define MATCAP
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

	vec4 diffuseColor = vec4( diffuse,
 opacity );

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

	vec3 x = normalize( vec3( viewDir.z,
 0.0,
 - viewDir.x ) );

	vec3 y = cross( viewDir,
 x );

	vec2 uv = vec2( dot( x,
 normal ),
 dot( y,
 normal ) ) * 0.495 + 0.5;

	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap,
 uv );

	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2,
 0.8,
 uv.y ) ),
 1.0 );

	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,
FL=`#define NORMAL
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

}
`,
kL=`#define NORMAL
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

	vec4 diffuseColor = vec4( 0.0,
 0.0,
 0.0,
 opacity );

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ),
 diffuseColor.a );

	#ifdef OPAQUE
		gl_FragColor.a = 1.0;

	#endif

}
`,
BL=`#define PHONG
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

}
`,
zL=`#define PHONG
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

	vec4 diffuseColor = vec4( diffuse,
 opacity );

	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ),
 vec3( 0.0 ),
 vec3( 0.0 ),
 vec3( 0.0 ) );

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

}
`,
HL=`#define STANDARD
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

}
`,
VL=`#define STANDARD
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

	vec4 diffuseColor = vec4( diffuse,
 opacity );

	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ),
 vec3( 0.0 ),
 vec3( 0.0 ),
 vec3( 0.0 ) );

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
		float dotNVcc = saturate( dot( geometryClearcoatNormal,
 geometryViewDir ) );

		vec3 Fcc = F_Schlick( material.clearcoatF0,
 material.clearcoatF90,
 dotNVcc );

		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;

	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,
GL=`#define TOON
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

}
`,
WL=`#define TOON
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

	vec4 diffuseColor = vec4( diffuse,
 opacity );

	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ),
 vec3( 0.0 ),
 vec3( 0.0 ),
 vec3( 0.0 ) );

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

}
`,
XL=`uniform float size;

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
		vUv = ( uvTransform * vec3( uv,
 1 ) ).xy;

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

}
`,
jL=`uniform vec3 diffuse;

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

	vec4 diffuseColor = vec4( diffuse,
 opacity );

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

}
`,
YL=`#include <common>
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

}
`,
qL=`uniform vec3 color;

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
	gl_FragColor = vec4( color,
 opacity * ( 1.0 - getShadowMask() ) );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`,
$L=`uniform float rotation;

uniform vec2 center;

#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {

	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];

	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ),
 length( modelMatrix[ 1 ].xyz ) );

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

}
`,
KL=`uniform vec3 diffuse;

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

	vec4 diffuseColor = vec4( diffuse,
 opacity );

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

}
`,
We={
alphahash_fragment:_P,
alphahash_pars_fragment:yP,
alphamap_fragment:xP,
alphamap_pars_fragment:SP,
alphatest_fragment:EP,
alphatest_pars_fragment:MP,
aomap_fragment:wP,
aomap_pars_fragment:TP,
batching_pars_vertex:AP,
batching_vertex:bP,
begin_vertex:CP,
beginnormal_vertex:RP,
bsdfs:PP,
iridescence_fragment:DP,
bumpmap_pars_fragment:LP,
clipping_planes_fragment:IP,
clipping_planes_pars_fragment:NP,
clipping_planes_pars_vertex:UP,
clipping_planes_vertex:OP,
color_fragment:FP,
color_pars_fragment:kP,
color_pars_vertex:BP,
color_vertex:zP,
common:HP,
cube_uv_reflection_fragment:VP,
defaultnormal_vertex:GP,
displacementmap_pars_vertex:WP,
displacementmap_vertex:XP,
emissivemap_fragment:jP,
emissivemap_pars_fragment:YP,
colorspace_fragment:qP,
colorspace_pars_fragment:$P,
envmap_fragment:KP,
envmap_common_pars_fragment:ZP,
envmap_pars_fragment:QP,
envmap_pars_vertex:JP,
envmap_physical_pars_fragment:uD,
envmap_vertex:eD,
fog_vertex:tD,
fog_pars_vertex:nD,
fog_fragment:iD,
fog_pars_fragment:rD,
gradientmap_pars_fragment:sD,
lightmap_pars_fragment:oD,
lights_lambert_fragment:aD,
lights_lambert_pars_fragment:lD,
lights_pars_begin:cD,
lights_toon_fragment:dD,
lights_toon_pars_fragment:fD,
lights_phong_fragment:hD,
lights_phong_pars_fragment:pD,
lights_physical_fragment:mD,
lights_physical_pars_fragment:gD,
lights_fragment_begin:vD,
lights_fragment_maps:_D,
lights_fragment_end:yD,
logdepthbuf_fragment:xD,
logdepthbuf_pars_fragment:SD,
logdepthbuf_pars_vertex:ED,
logdepthbuf_vertex:MD,
map_fragment:wD,
map_pars_fragment:TD,
map_particle_fragment:AD,
map_particle_pars_fragment:bD,
metalnessmap_fragment:CD,
metalnessmap_pars_fragment:RD,
morphinstance_vertex:PD,
morphcolor_vertex:DD,
morphnormal_vertex:LD,
morphtarget_pars_vertex:ID,
morphtarget_vertex:ND,
normal_fragment_begin:UD,
normal_fragment_maps:OD,
normal_pars_fragment:FD,
normal_pars_vertex:kD,
normal_vertex:BD,
normalmap_pars_fragment:zD,
clearcoat_normal_fragment_begin:HD,
clearcoat_normal_fragment_maps:VD,
clearcoat_pars_fragment:GD,
iridescence_pars_fragment:WD,
opaque_fragment:XD,
packing:jD,
premultiplied_alpha_fragment:YD,
project_vertex:qD,
dithering_fragment:$D,
dithering_pars_fragment:KD,
roughnessmap_fragment:ZD,
roughnessmap_pars_fragment:QD,
shadowmap_pars_fragment:JD,
shadowmap_pars_vertex:eL,
shadowmap_vertex:tL,
shadowmask_pars_fragment:nL,
skinbase_vertex:iL,
skinning_pars_vertex:rL,
skinning_vertex:sL,
skinnormal_vertex:oL,
specularmap_fragment:aL,
specularmap_pars_fragment:lL,
tonemapping_fragment:cL,
tonemapping_pars_fragment:uL,
transmission_fragment:dL,
transmission_pars_fragment:fL,
uv_pars_fragment:hL,
uv_pars_vertex:pL,
uv_vertex:mL,
worldpos_vertex:gL,
background_vert:vL,
background_frag:_L,
backgroundCube_vert:yL,
backgroundCube_frag:xL,
cube_vert:SL,
cube_frag:EL,
depth_vert:ML,
depth_frag:wL,
distanceRGBA_vert:TL,
distanceRGBA_frag:AL,
equirect_vert:bL,
equirect_frag:CL,
linedashed_vert:RL,
linedashed_frag:PL,
meshbasic_vert:DL,
meshbasic_frag:LL,
meshlambert_vert:IL,
meshlambert_frag:NL,
meshmatcap_vert:UL,
meshmatcap_frag:OL,
meshnormal_vert:FL,
meshnormal_frag:kL,
meshphong_vert:BL,
meshphong_frag:zL,
meshphysical_vert:HL,
meshphysical_frag:VL,
meshtoon_vert:GL,
meshtoon_frag:WL,
points_vert:XL,
points_frag:jL,
shadow_vert:YL,
shadow_frag:qL,
sprite_vert:$L,
sprite_frag:KL
}
,
fe={
common:{
diffuse:{
value:new tt(16777215)
}
,
opacity:{
value:1
}
,
map:{
value:null
}
,
mapTransform:{
value:new He
}
,
alphaMap:{
value:null
}
,
alphaMapTransform:{
value:new He
}
,
alphaTest:{
value:0
}

}
,
specularmap:{
specularMap:{
value:null
}
,
specularMapTransform:{
value:new He
}

}
,
envmap:{
envMap:{
value:null
}
,
envMapRotation:{
value:new He
}
,
flipEnvMap:{
value:-1
}
,
reflectivity:{
value:1
}
,
ior:{
value:1.5
}
,
refractionRatio:{
value:.98
}

}
,
aomap:{
aoMap:{
value:null
}
,
aoMapIntensity:{
value:1
}
,
aoMapTransform:{
value:new He
}

}
,
lightmap:{
lightMap:{
value:null
}
,
lightMapIntensity:{
value:1
}
,
lightMapTransform:{
value:new He
}

}
,
bumpmap:{
bumpMap:{
value:null
}
,
bumpMapTransform:{
value:new He
}
,
bumpScale:{
value:1
}

}
,
normalmap:{
normalMap:{
value:null
}
,
normalMapTransform:{
value:new He
}
,
normalScale:{
value:new Ve(1,
1)
}

}
,
displacementmap:{
displacementMap:{
value:null
}
,
displacementMapTransform:{
value:new He
}
,
displacementScale:{
value:1
}
,
displacementBias:{
value:0
}

}
,
emissivemap:{
emissiveMap:{
value:null
}
,
emissiveMapTransform:{
value:new He
}

}
,
metalnessmap:{
metalnessMap:{
value:null
}
,
metalnessMapTransform:{
value:new He
}

}
,
roughnessmap:{
roughnessMap:{
value:null
}
,
roughnessMapTransform:{
value:new He
}

}
,
gradientmap:{
gradientMap:{
value:null
}

}
,
fog:{
fogDensity:{
value:25e-5
}
,
fogNear:{
value:1
}
,
fogFar:{
value:2e3
}
,
fogColor:{
value:new tt(16777215)
}

}
,
lights:{
ambientLightColor:{
value:[]
}
,
lightProbe:{
value:[]
}
,
directionalLights:{
value:[],
properties:{
direction:{

}
,
color:{

}

}

}
,
directionalLightShadows:{
value:[],
properties:{
shadowIntensity:1,
shadowBias:{

}
,
shadowNormalBias:{

}
,
shadowRadius:{

}
,
shadowMapSize:{

}

}

}
,
directionalShadowMap:{
value:[]
}
,
directionalShadowMatrix:{
value:[]
}
,
spotLights:{
value:[],
properties:{
color:{

}
,
position:{

}
,
direction:{

}
,
distance:{

}
,
coneCos:{

}
,
penumbraCos:{

}
,
decay:{

}

}

}
,
spotLightShadows:{
value:[],
properties:{
shadowIntensity:1,
shadowBias:{

}
,
shadowNormalBias:{

}
,
shadowRadius:{

}
,
shadowMapSize:{

}

}

}
,
spotLightMap:{
value:[]
}
,
spotShadowMap:{
value:[]
}
,
spotLightMatrix:{
value:[]
}
,
pointLights:{
value:[],
properties:{
color:{

}
,
position:{

}
,
decay:{

}
,
distance:{

}

}

}
,
pointLightShadows:{
value:[],
properties:{
shadowIntensity:1,
shadowBias:{

}
,
shadowNormalBias:{

}
,
shadowRadius:{

}
,
shadowMapSize:{

}
,
shadowCameraNear:{

}
,
shadowCameraFar:{

}

}

}
,
pointShadowMap:{
value:[]
}
,
pointShadowMatrix:{
value:[]
}
,
hemisphereLights:{
value:[],
properties:{
direction:{

}
,
skyColor:{

}
,
groundColor:{

}

}

}
,
rectAreaLights:{
value:[],
properties:{
color:{

}
,
position:{

}
,
width:{

}
,
height:{

}

}

}
,
ltc_1:{
value:null
}
,
ltc_2:{
value:null
}

}
,
points:{
diffuse:{
value:new tt(16777215)
}
,
opacity:{
value:1
}
,
size:{
value:1
}
,
scale:{
value:1
}
,
map:{
value:null
}
,
alphaMap:{
value:null
}
,
alphaMapTransform:{
value:new He
}
,
alphaTest:{
value:0
}
,
uvTransform:{
value:new He
}

}
,
sprite:{
diffuse:{
value:new tt(16777215)
}
,
opacity:{
value:1
}
,
center:{
value:new Ve(.5,
.5)
}
,
rotation:{
value:0
}
,
map:{
value:null
}
,
mapTransform:{
value:new He
}
,
alphaMap:{
value:null
}
,
alphaMapTransform:{
value:new He
}
,
alphaTest:{
value:0
}

}

}
,
xi={
basic:{
uniforms:sn([fe.common,
fe.specularmap,
fe.envmap,
fe.aomap,
fe.lightmap,
fe.fog]),
vertexShader:We.meshbasic_vert,
fragmentShader:We.meshbasic_frag
}
,
lambert:{
uniforms:sn([fe.common,
fe.specularmap,
fe.envmap,
fe.aomap,
fe.lightmap,
fe.emissivemap,
fe.bumpmap,
fe.normalmap,
fe.displacementmap,
fe.fog,
fe.lights,
{
emissive:{
value:new tt(0)
}

}
]),
vertexShader:We.meshlambert_vert,
fragmentShader:We.meshlambert_frag
}
,
phong:{
uniforms:sn([fe.common,
fe.specularmap,
fe.envmap,
fe.aomap,
fe.lightmap,
fe.emissivemap,
fe.bumpmap,
fe.normalmap,
fe.displacementmap,
fe.fog,
fe.lights,
{
emissive:{
value:new tt(0)
}
,
specular:{
value:new tt(1118481)
}
,
shininess:{
value:30
}

}
]),
vertexShader:We.meshphong_vert,
fragmentShader:We.meshphong_frag
}
,
standard:{
uniforms:sn([fe.common,
fe.envmap,
fe.aomap,
fe.lightmap,
fe.emissivemap,
fe.bumpmap,
fe.normalmap,
fe.displacementmap,
fe.roughnessmap,
fe.metalnessmap,
fe.fog,
fe.lights,
{
emissive:{
value:new tt(0)
}
,
roughness:{
value:1
}
,
metalness:{
value:0
}
,
envMapIntensity:{
value:1
}

}
]),
vertexShader:We.meshphysical_vert,
fragmentShader:We.meshphysical_frag
}
,
toon:{
uniforms:sn([fe.common,
fe.aomap,
fe.lightmap,
fe.emissivemap,
fe.bumpmap,
fe.normalmap,
fe.displacementmap,
fe.gradientmap,
fe.fog,
fe.lights,
{
emissive:{
value:new tt(0)
}

}
]),
vertexShader:We.meshtoon_vert,
fragmentShader:We.meshtoon_frag
}
,
matcap:{
uniforms:sn([fe.common,
fe.bumpmap,
fe.normalmap,
fe.displacementmap,
fe.fog,
{
matcap:{
value:null
}

}
]),
vertexShader:We.meshmatcap_vert,
fragmentShader:We.meshmatcap_frag
}
,
points:{
uniforms:sn([fe.points,
fe.fog]),
vertexShader:We.points_vert,
fragmentShader:We.points_frag
}
,
dashed:{
uniforms:sn([fe.common,
fe.fog,
{
scale:{
value:1
}
,
dashSize:{
value:1
}
,
totalSize:{
value:2
}

}
]),
vertexShader:We.linedashed_vert,
fragmentShader:We.linedashed_frag
}
,
depth:{
uniforms:sn([fe.common,
fe.displacementmap]),
vertexShader:We.depth_vert,
fragmentShader:We.depth_frag
}
,
normal:{
uniforms:sn([fe.common,
fe.bumpmap,
fe.normalmap,
fe.displacementmap,
{
opacity:{
value:1
}

}
]),
vertexShader:We.meshnormal_vert,
fragmentShader:We.meshnormal_frag
}
,
sprite:{
uniforms:sn([fe.sprite,
fe.fog]),
vertexShader:We.sprite_vert,
fragmentShader:We.sprite_frag
}
,
background:{
uniforms:{
uvTransform:{
value:new He
}
,
t2D:{
value:null
}
,
backgroundIntensity:{
value:1
}

}
,
vertexShader:We.background_vert,
fragmentShader:We.background_frag
}
,
backgroundCube:{
uniforms:{
envMap:{
value:null
}
,
flipEnvMap:{
value:-1
}
,
backgroundBlurriness:{
value:0
}
,
backgroundIntensity:{
value:1
}
,
backgroundRotation:{
value:new He
}

}
,
vertexShader:We.backgroundCube_vert,
fragmentShader:We.backgroundCube_frag
}
,
cube:{
uniforms:{
tCube:{
value:null
}
,
tFlip:{
value:-1
}
,
opacity:{
value:1
}

}
,
vertexShader:We.cube_vert,
fragmentShader:We.cube_frag
}
,
equirect:{
uniforms:{
tEquirect:{
value:null
}

}
,
vertexShader:We.equirect_vert,
fragmentShader:We.equirect_frag
}
,
distanceRGBA:{
uniforms:sn([fe.common,
fe.displacementmap,
{
referencePosition:{
value:new z
}
,
nearDistance:{
value:1
}
,
farDistance:{
value:1e3
}

}
]),
vertexShader:We.distanceRGBA_vert,
fragmentShader:We.distanceRGBA_frag
}
,
shadow:{
uniforms:sn([fe.lights,
fe.fog,
{
color:{
value:new tt(0)
}
,
opacity:{
value:1
}

}
]),
vertexShader:We.shadow_vert,
fragmentShader:We.shadow_frag
}

}
;
xi.physical={
uniforms:sn([xi.standard.uniforms,
{
clearcoat:{
value:0
}
,
clearcoatMap:{
value:null
}
,
clearcoatMapTransform:{
value:new He
}
,
clearcoatNormalMap:{
value:null
}
,
clearcoatNormalMapTransform:{
value:new He
}
,
clearcoatNormalScale:{
value:new Ve(1,
1)
}
,
clearcoatRoughness:{
value:0
}
,
clearcoatRoughnessMap:{
value:null
}
,
clearcoatRoughnessMapTransform:{
value:new He
}
,
dispersion:{
value:0
}
,
iridescence:{
value:0
}
,
iridescenceMap:{
value:null
}
,
iridescenceMapTransform:{
value:new He
}
,
iridescenceIOR:{
value:1.3
}
,
iridescenceThicknessMinimum:{
value:100
}
,
iridescenceThicknessMaximum:{
value:400
}
,
iridescenceThicknessMap:{
value:null
}
,
iridescenceThicknessMapTransform:{
value:new He
}
,
sheen:{
value:0
}
,
sheenColor:{
value:new tt(0)
}
,
sheenColorMap:{
value:null
}
,
sheenColorMapTransform:{
value:new He
}
,
sheenRoughness:{
value:1
}
,
sheenRoughnessMap:{
value:null
}
,
sheenRoughnessMapTransform:{
value:new He
}
,
transmission:{
value:0
}
,
transmissionMap:{
value:null
}
,
transmissionMapTransform:{
value:new He
}
,
transmissionSamplerSize:{
value:new Ve
}
,
transmissionSamplerMap:{
value:null
}
,
thickness:{
value:0
}
,
thicknessMap:{
value:null
}
,
thicknessMapTransform:{
value:new He
}
,
attenuationDistance:{
value:0
}
,
attenuationColor:{
value:new tt(0)
}
,
specularColor:{
value:new tt(1,
1,
1)
}
,
specularColorMap:{
value:null
}
,
specularColorMapTransform:{
value:new He
}
,
specularIntensity:{
value:1
}
,
specularIntensityMap:{
value:null
}
,
specularIntensityMapTransform:{
value:new He
}
,
anisotropyVector:{
value:new Ve
}
,
anisotropyMap:{
value:null
}
,
anisotropyMapTransform:{
value:new He
}

}
]),
vertexShader:We.meshphysical_vert,
fragmentShader:We.meshphysical_frag
}
;
const gc={
r:0,
b:0,
g:0
}
,
es=new er,
ZL=new yt;
function QL(t,
e,
n,
i,
r,
s,
o){
const a=new tt(0);
let l=s===!0?0:1,
c,
d,
f=null,
h=0,
m=null;
function _(v){
let x=v.isScene===!0?v.background:null;
return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?n:e).get(x)),
x
}
function g(v){
let x=!1;
const E=_(v);
E===null?u(a,
l):E&&E.isColor&&(u(E,
1),
x=!0);
const A=t.xr.getEnvironmentBlendMode();
A==="additive"?i.buffers.color.setClear(0,
0,
0,
1,
o):A==="alpha-blend"&&i.buffers.color.setClear(0,
0,
0,
0,
o),
(t.autoClear||x)&&(i.buffers.depth.setTest(!0),
i.buffers.depth.setMask(!0),
i.buffers.color.setMask(!0),
t.clear(t.autoClearColor,
t.autoClearDepth,
t.autoClearStencil))
}
function p(v,
x){
const E=_(x);
E&&(E.isCubeTexture||E.mapping===$u)?(d===void 0&&(d=new Qt(new Ml(1,
1,
1),
new tr({
name:"BackgroundCubeMaterial",
uniforms:qo(xi.backgroundCube.uniforms),
vertexShader:xi.backgroundCube.vertexShader,
fragmentShader:xi.backgroundCube.fragmentShader,
side:un,
depthTest:!1,
depthWrite:!1,
fog:!1,
allowOverride:!1
}
)),
d.geometry.deleteAttribute("normal"),
d.geometry.deleteAttribute("uv"),
d.onBeforeRender=function(A,
T,
C){
this.matrixWorld.copyPosition(C.matrixWorld)
}
,
Object.defineProperty(d.material,
"envMap",
{
get:function(){
return this.uniforms.envMap.value
}

}
),
r.update(d)),
es.copy(x.backgroundRotation),
es.x*=-1,
es.y*=-1,
es.z*=-1,
E.isCubeTexture&&E.isRenderTargetTexture===!1&&(es.y*=-1,
es.z*=-1),
d.material.uniforms.envMap.value=E,
d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,
d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,
d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,
d.material.uniforms.backgroundRotation.value.setFromMatrix4(ZL.makeRotationFromEuler(es)),
d.material.toneMapped=et.getTransfer(E.colorSpace)!==at,
(f!==E||h!==E.version||m!==t.toneMapping)&&(d.material.needsUpdate=!0,
f=E,
h=E.version,
m=t.toneMapping),
d.layers.enableAll(),
v.unshift(d,
d.geometry,
d.material,
0,
0,
null)):E&&E.isTexture&&(c===void 0&&(c=new Qt(new Ku(2,
2),
new tr({
name:"BackgroundMaterial",
uniforms:qo(xi.background.uniforms),
vertexShader:xi.background.vertexShader,
fragmentShader:xi.background.fragmentShader,
side:Wr,
depthTest:!1,
depthWrite:!1,
fog:!1,
allowOverride:!1
}
)),
c.geometry.deleteAttribute("normal"),
Object.defineProperty(c.material,
"map",
{
get:function(){
return this.uniforms.t2D.value
}

}
),
r.update(c)),
c.material.uniforms.t2D.value=E,
c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,
c.material.toneMapped=et.getTransfer(E.colorSpace)!==at,
E.matrixAutoUpdate===!0&&E.updateMatrix(),
c.material.uniforms.uvTransform.value.copy(E.matrix),
(f!==E||h!==E.version||m!==t.toneMapping)&&(c.material.needsUpdate=!0,
f=E,
h=E.version,
m=t.toneMapping),
c.layers.enableAll(),
v.unshift(c,
c.geometry,
c.material,
0,
0,
null))
}
function u(v,
x){
v.getRGB(gc,
nE(t)),
i.buffers.color.setClear(gc.r,
gc.g,
gc.b,
x,
o)
}
function y(){
d!==void 0&&(d.geometry.dispose(),
d.material.dispose(),
d=void 0),
c!==void 0&&(c.geometry.dispose(),
c.material.dispose(),
c=void 0)
}
return{
getClearColor:function(){
return a
}
,
setClearColor:function(v,
x=1){
a.set(v),
l=x,
u(a,
l)
}
,
getClearAlpha:function(){
return l
}
,
setClearAlpha:function(v){
l=v,
u(a,
l)
}
,
render:g,
addToRenderList:p,
dispose:y
}

}
function JL(t,
e){
const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),
i={

}
,
r=h(null);
let s=r,
o=!1;
function a(S,
R,
N,
k,
U){
let W=!1;
const H=f(k,
N,
R);
s!==H&&(s=H,
c(s.object)),
W=m(S,
k,
N,
U),
W&&_(S,
k,
N,
U),
U!==null&&e.update(U,
t.ELEMENT_ARRAY_BUFFER),
(W||o)&&(o=!1,
x(S,
R,
N,
k),
U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,
e.get(U).buffer))
}
function l(){
return t.createVertexArray()
}
function c(S){
return t.bindVertexArray(S)
}
function d(S){
return t.deleteVertexArray(S)
}
function f(S,
R,
N){
const k=N.wireframe===!0;
let U=i[S.id];
U===void 0&&(U={

}
,
i[S.id]=U);
let W=U[R.id];
W===void 0&&(W={

}
,
U[R.id]=W);
let H=W[k];
return H===void 0&&(H=h(l()),
W[k]=H),
H
}
function h(S){
const R=[],
N=[],
k=[];
for(let U=0;
U<n;
U++)R[U]=0,
N[U]=0,
k[U]=0;
return{
geometry:null,
program:null,
wireframe:!1,
newAttributes:R,
enabledAttributes:N,
attributeDivisors:k,
object:S,
attributes:{

}
,
index:null
}

}
function m(S,
R,
N,
k){
const U=s.attributes,
W=R.attributes;
let H=0;
const Y=N.getAttributes();
for(const D in Y)if(Y[D].location>=0){
const $=U[D];
let te=W[D];
if(te===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),
D==="instanceColor"&&S.instanceColor&&(te=S.instanceColor)),
$===void 0||$.attribute!==te||te&&$.data!==te.data)return!0;
H++
}
return s.attributesNum!==H||s.index!==k
}
function _(S,
R,
N,
k){
const U={

}
,
W=R.attributes;
let H=0;
const Y=N.getAttributes();
for(const D in Y)if(Y[D].location>=0){
let $=W[D];
$===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),
D==="instanceColor"&&S.instanceColor&&($=S.instanceColor));
const te={

}
;
te.attribute=$,
$&&$.data&&(te.data=$.data),
U[D]=te,
H++
}
s.attributes=U,
s.attributesNum=H,
s.index=k
}
function g(){
const S=s.newAttributes;
for(let R=0,
N=S.length;
R<N;
R++)S[R]=0
}
function p(S){
u(S,
0)
}
function u(S,
R){
const N=s.newAttributes,
k=s.enabledAttributes,
U=s.attributeDivisors;
N[S]=1,
k[S]===0&&(t.enableVertexAttribArray(S),
k[S]=1),
U[S]!==R&&(t.vertexAttribDivisor(S,
R),
U[S]=R)
}
function y(){
const S=s.newAttributes,
R=s.enabledAttributes;
for(let N=0,
k=R.length;
N<k;
N++)R[N]!==S[N]&&(t.disableVertexAttribArray(N),
R[N]=0)
}
function v(S,
R,
N,
k,
U,
W,
H){
H===!0?t.vertexAttribIPointer(S,
R,
N,
U,
W):t.vertexAttribPointer(S,
R,
N,
k,
U,
W)
}
function x(S,
R,
N,
k){
g();
const U=k.attributes,
W=N.getAttributes(),
H=R.defaultAttributeValues;
for(const Y in W){
const D=W[Y];
if(D.location>=0){
let G=U[Y];
if(G===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),
Y==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),
G!==void 0){
const $=G.normalized,
te=G.itemSize,
ge=e.get(G);
if(ge===void 0)continue;
const Xe=ge.buffer,
ke=ge.type,
K=ge.bytesPerElement,
ce=ke===t.INT||ke===t.UNSIGNED_INT||G.gpuType===Em;
if(G.isInterleavedBufferAttribute){
const oe=G.data,
Pe=oe.stride,
De=G.offset;
if(oe.isInstancedInterleavedBuffer){
for(let Oe=0;
Oe<D.locationSize;
Oe++)u(D.location+Oe,
oe.meshPerAttribute);
S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)
}
else for(let Oe=0;
Oe<D.locationSize;
Oe++)p(D.location+Oe);
t.bindBuffer(t.ARRAY_BUFFER,
Xe);
for(let Oe=0;
Oe<D.locationSize;
Oe++)v(D.location+Oe,
te/D.locationSize,
ke,
$,
Pe*K,
(De+te/D.locationSize*Oe)*K,
ce)
}
else{
if(G.isInstancedBufferAttribute){
for(let oe=0;
oe<D.locationSize;
oe++)u(D.location+oe,
G.meshPerAttribute);
S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)
}
else for(let oe=0;
oe<D.locationSize;
oe++)p(D.location+oe);
t.bindBuffer(t.ARRAY_BUFFER,
Xe);
for(let oe=0;
oe<D.locationSize;
oe++)v(D.location+oe,
te/D.locationSize,
ke,
$,
te*K,
te/D.locationSize*oe*K,
ce)
}

}
else if(H!==void 0){
const $=H[Y];
if($!==void 0)switch($.length){
case 2:t.vertexAttrib2fv(D.location,
$);
break;
case 3:t.vertexAttrib3fv(D.location,
$);
break;
case 4:t.vertexAttrib4fv(D.location,
$);
break;
default:t.vertexAttrib1fv(D.location,
$)
}

}

}

}
y()
}
function E(){
C();
for(const S in i){
const R=i[S];
for(const N in R){
const k=R[N];
for(const U in k)d(k[U].object),
delete k[U];
delete R[N]
}
delete i[S]
}

}
function A(S){
if(i[S.id]===void 0)return;
const R=i[S.id];
for(const N in R){
const k=R[N];
for(const U in k)d(k[U].object),
delete k[U];
delete R[N]
}
delete i[S.id]
}
function T(S){
for(const R in i){
const N=i[R];
if(N[S.id]===void 0)continue;
const k=N[S.id];
for(const U in k)d(k[U].object),
delete k[U];
delete N[S.id]
}

}
function C(){
w(),
o=!0,
s!==r&&(s=r,
c(s.object))
}
function w(){
r.geometry=null,
r.program=null,
r.wireframe=!1
}
return{
setup:a,
reset:C,
resetDefaultState:w,
dispose:E,
releaseStatesOfGeometry:A,
releaseStatesOfProgram:T,
initAttributes:g,
enableAttribute:p,
disableUnusedAttributes:y
}

}
function e2(t,
e,
n){
let i;
function r(c){
i=c
}
function s(c,
d){
t.drawArrays(i,
c,
d),
n.update(d,
i,
1)
}
function o(c,
d,
f){
f!==0&&(t.drawArraysInstanced(i,
c,
d,
f),
n.update(d,
i,
f))
}
function a(c,
d,
f){
if(f===0)return;
e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,
c,
0,
d,
0,
f);
let m=0;
for(let _=0;
_<f;
_++)m+=d[_];
n.update(m,
i,
1)
}
function l(c,
d,
f,
h){
if(f===0)return;
const m=e.get("WEBGL_multi_draw");
if(m===null)for(let _=0;
_<c.length;
_++)o(c[_],
d[_],
h[_]);
else{
m.multiDrawArraysInstancedWEBGL(i,
c,
0,
d,
0,
h,
0,
f);
let _=0;
for(let g=0;
g<f;
g++)_+=d[g]*h[g];
n.update(_,
i,
1)
}

}
this.setMode=r,
this.render=s,
this.renderInstances=o,
this.renderMultiDraw=a,
this.renderMultiDrawInstances=l
}
function t2(t,
e,
n,
i){
let r;
function s(){
if(r!==void 0)return r;
if(e.has("EXT_texture_filter_anisotropic")===!0){
const T=e.get("EXT_texture_filter_anisotropic");
r=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)
}
else r=0;
return r
}
function o(T){
return!(T!==si&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))
}
function a(T){
const C=T===xl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));
return!(T!==Ji&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Wi&&!C)
}
function l(T){
if(T==="highp"){
if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,
t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,
t.HIGH_FLOAT).precision>0)return"highp";
T="mediump"
}
return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,
t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,
t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"
}
let c=n.precision!==void 0?n.precision:"highp";
const d=l(c);
d!==c&&(console.warn("THREE.WebGLRenderer:",
c,
"not supported,
 using",
d,
"instead."),
c=d);
const f=n.logarithmicDepthBuffer===!0,
h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),
m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),
_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
g=t.getParameter(t.MAX_TEXTURE_SIZE),
p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),
u=t.getParameter(t.MAX_VERTEX_ATTRIBS),
y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),
v=t.getParameter(t.MAX_VARYING_VECTORS),
x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),
E=_>0,
A=t.getParameter(t.MAX_SAMPLES);
return{
isWebGL2:!0,
getMaxAnisotropy:s,
getMaxPrecision:l,
textureFormatReadable:o,
textureTypeReadable:a,
precision:c,
logarithmicDepthBuffer:f,
reversedDepthBuffer:h,
maxTextures:m,
maxVertexTextures:_,
maxTextureSize:g,
maxCubemapSize:p,
maxAttributes:u,
maxVertexUniforms:y,
maxVaryings:v,
maxFragmentUniforms:x,
vertexTextures:E,
maxSamples:A
}

}
function n2(t){
const e=this;
let n=null,
i=0,
r=!1,
s=!1;
const o=new gr,
a=new He,
l={
value:null,
needsUpdate:!1
}
;
this.uniform=l,
this.numPlanes=0,
this.numIntersection=0,
this.init=function(f,
h){
const m=f.length!==0||h||i!==0||r;
return r=h,
i=f.length,
m
}
,
this.beginShadows=function(){
s=!0,
d(null)
}
,
this.endShadows=function(){
s=!1
}
,
this.setGlobalState=function(f,
h){
n=d(f,
h,
0)
}
,
this.setState=function(f,
h,
m){
const _=f.clippingPlanes,
g=f.clipIntersection,
p=f.clipShadows,
u=t.get(f);
if(!r||_===null||_.length===0||s&&!p)s?d(null):c();
else{
const y=s?0:i,
v=y*4;
let x=u.clippingState||null;
l.value=x,
x=d(_,
h,
v,
m);
for(let E=0;
E!==v;
++E)x[E]=n[E];
u.clippingState=x,
this.numIntersection=g?this.numPlanes:0,
this.numPlanes+=y
}

}
;
function c(){
l.value!==n&&(l.value=n,
l.needsUpdate=i>0),
e.numPlanes=i,
e.numIntersection=0
}
function d(f,
h,
m,
_){
const g=f!==null?f.length:0;
let p=null;
if(g!==0){
if(p=l.value,
_!==!0||p===null){
const u=m+g*4,
y=h.matrixWorldInverse;
a.getNormalMatrix(y),
(p===null||p.length<u)&&(p=new Float32Array(u));
for(let v=0,
x=m;
v!==g;
++v,
x+=4)o.copy(f[v]).applyMatrix4(y,
a),
o.normal.toArray(p,
x),
p[x+3]=o.constant
}
l.value=p,
l.needsUpdate=!0
}
return e.numPlanes=g,
e.numIntersection=0,
p
}

}
function i2(t){
let e=new WeakMap;
function n(o,
a){
return a===bh?o.mapping=Xo:a===Ch&&(o.mapping=jo),
o
}
function i(o){
if(o&&o.isTexture){
const a=o.mapping;
if(a===bh||a===Ch)if(e.has(o)){
const l=e.get(o).texture;
return n(l,
o.mapping)
}
else{
const l=o.image;
if(l&&l.height>0){
const c=new nP(l.height);
return c.fromEquirectangularTexture(t,
o),
e.set(o,
c),
o.addEventListener("dispose",
r),
n(c.texture,
o.mapping)
}
else return null
}

}
return o
}
function r(o){
const a=o.target;
a.removeEventListener("dispose",
r);
const l=e.get(a);
l!==void 0&&(e.delete(a),
l.dispose())
}
function s(){
e=new WeakMap
}
return{
get:i,
dispose:s
}

}
const fo=4,
a_=[.125,
.215,
.35,
.446,
.526,
.582],
os=20,
of=new dP,
l_=new tt;
let af=null,
lf=0,
cf=0,
uf=!1;
const rs=(1+Math.sqrt(5))/2,
Ys=1/rs,
c_=[new z(-rs,
Ys,
0),
new z(rs,
Ys,
0),
new z(-Ys,
0,
rs),
new z(Ys,
0,
rs),
new z(0,
rs,
-Ys),
new z(0,
rs,
Ys),
new z(-1,
1,
-1),
new z(1,
1,
-1),
new z(-1,
1,
1),
new z(1,
1,
1)],
r2=new z;
class u_{
constructor(e){
this._renderer=e,
this._pingPongRenderTarget=null,
this._lodMax=0,
this._cubeSize=0,
this._lodPlanes=[],
this._sizeLods=[],
this._sigmas=[],
this._blurMaterial=null,
this._cubemapMaterial=null,
this._equirectMaterial=null,
this._compileMaterial(this._blurMaterial)
}
fromScene(e,
n=0,
i=.1,
r=100,
s={

}
){
const{
size:o=256,
position:a=r2
}
=s;
af=this._renderer.getRenderTarget(),
lf=this._renderer.getActiveCubeFace(),
cf=this._renderer.getActiveMipmapLevel(),
uf=this._renderer.xr.enabled,
this._renderer.xr.enabled=!1,
this._setSize(o);
const l=this._allocateTargets();
return l.depthBuffer=!0,
this._sceneToCubeUV(e,
i,
r,
l,
a),
n>0&&this._blur(l,
0,
0,
n),
this._applyPMREM(l),
this._cleanup(l),
l
}
fromEquirectangular(e,
n=null){
return this._fromTexture(e,
n)
}
fromCubemap(e,
n=null){
return this._fromTexture(e,
n)
}
compileCubemapShader(){
this._cubemapMaterial===null&&(this._cubemapMaterial=h_(),
this._compileMaterial(this._cubemapMaterial))
}
compileEquirectangularShader(){
this._equirectMaterial===null&&(this._equirectMaterial=f_(),
this._compileMaterial(this._equirectMaterial))
}
dispose(){
this._dispose(),
this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),
this._equirectMaterial!==null&&this._equirectMaterial.dispose()
}
_setSize(e){
this._lodMax=Math.floor(Math.log2(e)),
this._cubeSize=Math.pow(2,
this._lodMax)
}
_dispose(){
this._blurMaterial!==null&&this._blurMaterial.dispose(),
this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();
for(let e=0;
e<this._lodPlanes.length;
e++)this._lodPlanes[e].dispose()
}
_cleanup(e){
this._renderer.setRenderTarget(af,
lf,
cf),
this._renderer.xr.enabled=uf,
e.scissorTest=!1,
vc(e,
0,
0,
e.width,
e.height)
}
_fromTexture(e,
n){
e.mapping===Xo||e.mapping===jo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),
af=this._renderer.getRenderTarget(),
lf=this._renderer.getActiveCubeFace(),
cf=this._renderer.getActiveMipmapLevel(),
uf=this._renderer.xr.enabled,
this._renderer.xr.enabled=!1;
const i=n||this._allocateTargets();
return this._textureToCubeUV(e,
i),
this._applyPMREM(i),
this._cleanup(i),
i
}
_allocateTargets(){
const e=3*Math.max(this._cubeSize,
112),
n=4*this._cubeSize,
i={
magFilter:Ei,
minFilter:Ei,
generateMipmaps:!1,
type:xl,
format:si,
colorSpace:Yo,
depthBuffer:!1
}
,
r=d_(e,
n,
i);
if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){
this._pingPongRenderTarget!==null&&this._dispose(),
this._pingPongRenderTarget=d_(e,
n,
i);
const{
_lodMax:s
}
=this;
({
sizeLods:this._sizeLods,
lodPlanes:this._lodPlanes,
sigmas:this._sigmas
}
=s2(s)),
this._blurMaterial=o2(s,
e,
n)
}
return r
}
_compileMaterial(e){
const n=new Qt(this._lodPlanes[0],
e);
this._renderer.compile(n,
of)
}
_sceneToCubeUV(e,
n,
i,
r,
s){
const l=new Wn(90,
1,
n,
i),
c=[1,
-1,
1,
1,
1,
1],
d=[1,
1,
1,
-1,
-1,
-1],
f=this._renderer,
h=f.autoClear,
m=f.toneMapping;
f.getClearColor(l_),
f.toneMapping=kr,
f.autoClear=!1,
f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),
f.clearDepth(),
f.setRenderTarget(null));
const g=new uo({
name:"PMREM.Background",
side:un,
depthWrite:!1,
depthTest:!1
}
),
p=new Qt(new Ml,
g);
let u=!1;
const y=e.background;
y?y.isColor&&(g.color.copy(y),
e.background=null,
u=!0):(g.color.copy(l_),
u=!0);
for(let v=0;
v<6;
v++){
const x=v%3;
x===0?(l.up.set(0,
c[v],
0),
l.position.set(s.x,
s.y,
s.z),
l.lookAt(s.x+d[v],
s.y,
s.z)):x===1?(l.up.set(0,
0,
c[v]),
l.position.set(s.x,
s.y,
s.z),
l.lookAt(s.x,
s.y+d[v],
s.z)):(l.up.set(0,
c[v],
0),
l.position.set(s.x,
s.y,
s.z),
l.lookAt(s.x,
s.y,
s.z+d[v]));
const E=this._cubeSize;
vc(r,
x*E,
v>2?E:0,
E,
E),
f.setRenderTarget(r),
u&&f.render(p,
l),
f.render(e,
l)
}
p.geometry.dispose(),
p.material.dispose(),
f.toneMapping=m,
f.autoClear=h,
e.background=y
}
_textureToCubeUV(e,
n){
const i=this._renderer,
r=e.mapping===Xo||e.mapping===jo;
r?(this._cubemapMaterial===null&&(this._cubemapMaterial=h_()),
this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=f_());
const s=r?this._cubemapMaterial:this._equirectMaterial,
o=new Qt(this._lodPlanes[0],
s),
a=s.uniforms;
a.envMap.value=e;
const l=this._cubeSize;
vc(n,
0,
0,
3*l,
2*l),
i.setRenderTarget(n),
i.render(o,
of)
}
_applyPMREM(e){
const n=this._renderer,
i=n.autoClear;
n.autoClear=!1;
const r=this._lodPlanes.length;
for(let s=1;
s<r;
s++){
const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),
a=c_[(r-s-1)%c_.length];
this._blur(e,
s-1,
s,
o,
a)
}
n.autoClear=i
}
_blur(e,
n,
i,
r,
s){
const o=this._pingPongRenderTarget;
this._halfBlur(e,
o,
n,
i,
r,
"latitudinal",
s),
this._halfBlur(o,
e,
i,
i,
r,
"longitudinal",
s)
}
_halfBlur(e,
n,
i,
r,
s,
o,
a){
const l=this._renderer,
c=this._blurMaterial;
o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");
const d=3,
f=new Qt(this._lodPlanes[r],
c),
h=c.uniforms,
m=this._sizeLods[i]-1,
_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*os-1),
g=s/_,
p=isFinite(s)?1+Math.floor(d*g):os;
p>os&&console.warn(`sigmaRadians,
 ${
s
}
,
 is too large and will clip,
 as it requested ${
p
}
 samples when the maximum is set to ${
os
}
`);
const u=[];
let y=0;
for(let T=0;
T<os;
++T){
const C=T/g,
w=Math.exp(-C*C/2);
u.push(w),
T===0?y+=w:T<p&&(y+=2*w)
}
for(let T=0;
T<u.length;
T++)u[T]=u[T]/y;
h.envMap.value=e.texture,
h.samples.value=p,
h.weights.value=u,
h.latitudinal.value=o==="latitudinal",
a&&(h.poleAxis.value=a);
const{
_lodMax:v
}
=this;
h.dTheta.value=_,
h.mipInt.value=v-i;
const x=this._sizeLods[r],
E=3*x*(r>v-fo?r-v+fo:0),
A=4*(this._cubeSize-x);
vc(n,
E,
A,
3*x,
2*x),
l.setRenderTarget(n),
l.render(f,
of)
}

}
function s2(t){
const e=[],
n=[],
i=[];
let r=t;
const s=t-fo+1+a_.length;
for(let o=0;
o<s;
o++){
const a=Math.pow(2,
r);
n.push(a);
let l=1/a;
o>t-fo?l=a_[o-t+fo-1]:o===0&&(l=0),
i.push(l);
const c=1/(a-2),
d=-c,
f=1+c,
h=[d,
d,
f,
d,
f,
f,
d,
d,
f,
f,
d,
f],
m=6,
_=6,
g=3,
p=2,
u=1,
y=new Float32Array(g*_*m),
v=new Float32Array(p*_*m),
x=new Float32Array(u*_*m);
for(let A=0;
A<m;
A++){
const T=A%3*2/3-1,
C=A>2?0:-1,
w=[T,
C,
0,
T+2/3,
C,
0,
T+2/3,
C+1,
0,
T,
C,
0,
T+2/3,
C+1,
0,
T,
C+1,
0];
y.set(w,
g*_*A),
v.set(h,
p*_*A);
const S=[A,
A,
A,
A,
A,
A];
x.set(S,
u*_*A)
}
const E=new Nn;
E.setAttribute("position",
new In(y,
g)),
E.setAttribute("uv",
new In(v,
p)),
E.setAttribute("faceIndex",
new In(x,
u)),
e.push(E),
r>fo&&r--
}
return{
lodPlanes:e,
sizeLods:n,
sigmas:i
}

}
function d_(t,
e,
n){
const i=new bs(t,
e,
n);
return i.texture.mapping=$u,
i.texture.name="PMREM.cubeUv",
i.scissorTest=!0,
i
}
function vc(t,
e,
n,
i,
r){
t.viewport.set(e,
n,
i,
r),
t.scissor.set(e,
n,
i,
r)
}
function o2(t,
e,
n){
const i=new Float32Array(os),
r=new z(0,
1,
0);
return new tr({
name:"SphericalGaussianBlur",
defines:{
n:os,
CUBEUV_TEXEL_WIDTH:1/e,
CUBEUV_TEXEL_HEIGHT:1/n,
CUBEUV_MAX_MIP:`${
t
}
.0`
}
,
uniforms:{
envMap:{
value:null
}
,
samples:{
value:1
}
,
weights:{
value:i
}
,
latitudinal:{
value:!1
}
,
dTheta:{
value:0
}
,
mipInt:{
value:0
}
,
poleAxis:{
value:r
}

}
,
vertexShader:Dm(),
fragmentShader:`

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

			vec3 getSample( float theta,
 vec3 axis ) {


				float cosTheta = cos( theta );

				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis,
 vOutputDirection ) * sin( theta )
					+ axis * dot( axis,
 vOutputDirection ) * ( 1.0 - cosTheta );


				return bilinearCubeUV( envMap,
 sampleDirection,
 mipInt );


			
}


			void main() {


				vec3 axis = latitudinal ? poleAxis : cross( poleAxis,
 vOutputDirection );


				if ( all( equal( axis,
 vec3( 0.0 ) ) ) ) {


					axis = vec3( vOutputDirection.z,
 0.0,
 - vOutputDirection.x );


				
}


				axis = normalize( axis );


				gl_FragColor = vec4( 0.0,
 0.0,
 0.0,
 1.0 );

				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0,
 axis );


				for ( int i = 1;
 i < n;
 i++ ) {


					if ( i >= samples ) {


						break;


					
}


					float theta = dTheta * float( i );

					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta,
 axis );

					gl_FragColor.rgb += weights[ i ] * getSample( theta,
 axis );


				
}


			
}

		`,
blending:Fr,
depthTest:!1,
depthWrite:!1
}
)
}
function f_(){
return new tr({
name:"EquirectangularToCubeUV",
uniforms:{
envMap:{
value:null
}

}
,
vertexShader:Dm(),
fragmentShader:`

			precision mediump float;

			precision mediump int;


			varying vec3 vOutputDirection;


			uniform sampler2D envMap;


			#include <common>

			void main() {


				vec3 outputDirection = normalize( vOutputDirection );

				vec2 uv = equirectUv( outputDirection );


				gl_FragColor = vec4( texture2D ( envMap,
 uv ).rgb,
 1.0 );


			
}

		`,
blending:Fr,
depthTest:!1,
depthWrite:!1
}
)
}
function h_(){
return new tr({
name:"CubemapToCubeUV",
uniforms:{
envMap:{
value:null
}
,
flipEnvMap:{
value:-1
}

}
,
vertexShader:Dm(),
fragmentShader:`

			precision mediump float;

			precision mediump int;


			uniform float flipEnvMap;


			varying vec3 vOutputDirection;


			uniform samplerCube envMap;


			void main() {


				gl_FragColor = textureCube( envMap,
 vec3( flipEnvMap * vOutputDirection.x,
 vOutputDirection.yz ) );


			
}

		`,
blending:Fr,
depthTest:!1,
depthWrite:!1
}
)
}
function Dm(){
return`

		precision mediump float;

		precision mediump int;


		attribute float faceIndex;


		varying vec3 vOutputDirection;


		// RH coordinate system;
 PMREM face-indexing convention
		vec3 getDirection( vec2 uv,
 float face ) {


			uv = 2.0 * uv - 1.0;


			vec3 direction = vec3( uv,
 1.0 );


			if ( face == 0.0 ) {


				direction = direction.zyx;
 // ( 1,
 v,
 u ) pos x

			
}
 else if ( face == 1.0 ) {


				direction = direction.xzy;

				direction.xz *= -1.0;
 // ( -u,
 1,
 -v ) pos y

			
}
 else if ( face == 2.0 ) {


				direction.x *= -1.0;
 // ( -u,
 v,
 1 ) pos z

			
}
 else if ( face == 3.0 ) {


				direction = direction.zyx;

				direction.xz *= -1.0;
 // ( -1,
 v,
 -u ) neg x

			
}
 else if ( face == 4.0 ) {


				direction = direction.xzy;

				direction.xy *= -1.0;
 // ( -u,
 -1,
 v ) neg y

			
}
 else if ( face == 5.0 ) {


				direction.z *= -1.0;
 // ( u,
 v,
 -1 ) neg z

			
}


			return direction;


		
}


		void main() {


			vOutputDirection = getDirection( uv,
 faceIndex );

			gl_Position = vec4( position,
 1.0 );


		
}

	`
}
function a2(t){
let e=new WeakMap,
n=null;
function i(a){
if(a&&a.isTexture){
const l=a.mapping,
c=l===bh||l===Ch,
d=l===Xo||l===jo;
if(c||d){
let f=e.get(a);
const h=f!==void 0?f.texture.pmremVersion:0;
if(a.isRenderTargetTexture&&a.pmremVersion!==h)return n===null&&(n=new u_(t)),
f=c?n.fromEquirectangular(a,
f):n.fromCubemap(a,
f),
f.texture.pmremVersion=a.pmremVersion,
e.set(a,
f),
f.texture;
if(f!==void 0)return f.texture;
{
const m=a.image;
return c&&m&&m.height>0||d&&m&&r(m)?(n===null&&(n=new u_(t)),
f=c?n.fromEquirectangular(a):n.fromCubemap(a),
f.texture.pmremVersion=a.pmremVersion,
e.set(a,
f),
a.addEventListener("dispose",
s),
f.texture):null
}

}

}
return a
}
function r(a){
let l=0;
const c=6;
for(let d=0;
d<c;
d++)a[d]!==void 0&&l++;
return l===c
}
function s(a){
const l=a.target;
l.removeEventListener("dispose",
s);
const c=e.get(l);
c!==void 0&&(e.delete(l),
c.dispose())
}
function o(){
e=new WeakMap,
n!==null&&(n.dispose(),
n=null)
}
return{
get:i,
dispose:o
}

}
function l2(t){
const e={

}
;
function n(i){
if(e[i]!==void 0)return e[i];
let r;
switch(i){
case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");
break;
case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
break;
case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
break;
case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
break;
default:r=t.getExtension(i)
}
return e[i]=r,
r
}
return{
has:function(i){
return n(i)!==null
}
,
init:function(){
n("EXT_color_buffer_float"),
n("WEBGL_clip_cull_distance"),
n("OES_texture_float_linear"),
n("EXT_color_buffer_half_float"),
n("WEBGL_multisampled_render_to_texture"),
n("WEBGL_render_shared_exponent")
}
,
get:function(i){
const r=n(i);
return r===null&&Mo("THREE.WebGLRenderer: "+i+" extension not supported."),
r
}

}

}
function c2(t,
e,
n,
i){
const r={

}
,
s=new WeakMap;
function o(f){
const h=f.target;
h.index!==null&&e.remove(h.index);
for(const _ in h.attributes)e.remove(h.attributes[_]);
h.removeEventListener("dispose",
o),
delete r[h.id];
const m=s.get(h);
m&&(e.remove(m),
s.delete(h)),
i.releaseStatesOfGeometry(h),
h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,
n.memory.geometries--
}
function a(f,
h){
return r[h.id]===!0||(h.addEventListener("dispose",
o),
r[h.id]=!0,
n.memory.geometries++),
h
}
function l(f){
const h=f.attributes;
for(const m in h)e.update(h[m],
t.ARRAY_BUFFER)
}
function c(f){
const h=[],
m=f.index,
_=f.attributes.position;
let g=0;
if(m!==null){
const y=m.array;
g=m.version;
for(let v=0,
x=y.length;
v<x;
v+=3){
const E=y[v+0],
A=y[v+1],
T=y[v+2];
h.push(E,
A,
A,
T,
T,
E)
}

}
else if(_!==void 0){
const y=_.array;
g=_.version;
for(let v=0,
x=y.length/3-1;
v<x;
v+=3){
const E=v+0,
A=v+1,
T=v+2;
h.push(E,
A,
A,
T,
T,
E)
}

}
else return;
const p=new(ZS(h)?tE:eE)(h,
1);
p.version=g;
const u=s.get(f);
u&&e.remove(u),
s.set(f,
p)
}
function d(f){
const h=s.get(f);
if(h){
const m=f.index;
m!==null&&h.version<m.version&&c(f)
}
else c(f);
return s.get(f)
}
return{
get:a,
update:l,
getWireframeAttribute:d
}

}
function u2(t,
e,
n){
let i;
function r(h){
i=h
}
let s,
o;
function a(h){
s=h.type,
o=h.bytesPerElement
}
function l(h,
m){
t.drawElements(i,
m,
s,
h*o),
n.update(m,
i,
1)
}
function c(h,
m,
_){
_!==0&&(t.drawElementsInstanced(i,
m,
s,
h*o,
_),
n.update(m,
i,
_))
}
function d(h,
m,
_){
if(_===0)return;
e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,
m,
0,
s,
h,
0,
_);
let p=0;
for(let u=0;
u<_;
u++)p+=m[u];
n.update(p,
i,
1)
}
function f(h,
m,
_,
g){
if(_===0)return;
const p=e.get("WEBGL_multi_draw");
if(p===null)for(let u=0;
u<h.length;
u++)c(h[u]/o,
m[u],
g[u]);
else{
p.multiDrawElementsInstancedWEBGL(i,
m,
0,
s,
h,
0,
g,
0,
_);
let u=0;
for(let y=0;
y<_;
y++)u+=m[y]*g[y];
n.update(u,
i,
1)
}

}
this.setMode=r,
this.setIndex=a,
this.render=l,
this.renderInstances=c,
this.renderMultiDraw=d,
this.renderMultiDrawInstances=f
}
function d2(t){
const e={
geometries:0,
textures:0
}
,
n={
frame:0,
calls:0,
triangles:0,
points:0,
lines:0
}
;
function i(s,
o,
a){
switch(n.calls++,
o){
case t.TRIANGLES:n.triangles+=a*(s/3);
break;
case t.LINES:n.lines+=a*(s/2);
break;
case t.LINE_STRIP:n.lines+=a*(s-1);
break;
case t.LINE_LOOP:n.lines+=a*s;
break;
case t.POINTS:n.points+=a*s;
break;
default:console.error("THREE.WebGLInfo: Unknown draw mode:",
o);
break
}

}
function r(){
n.calls=0,
n.triangles=0,
n.points=0,
n.lines=0
}
return{
memory:e,
render:n,
programs:null,
autoReset:!0,
reset:r,
update:i
}

}
function f2(t,
e,
n){
const i=new WeakMap,
r=new Pt;
function s(o,
a,
l){
const c=o.morphTargetInfluences,
d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,
f=d!==void 0?d.length:0;
let h=i.get(a);
if(h===void 0||h.count!==f){
let S=function(){
C.dispose(),
i.delete(a),
a.removeEventListener("dispose",
S)
}
;
var m=S;
h!==void 0&&h.texture.dispose();
const _=a.morphAttributes.position!==void 0,
g=a.morphAttributes.normal!==void 0,
p=a.morphAttributes.color!==void 0,
u=a.morphAttributes.position||[],
y=a.morphAttributes.normal||[],
v=a.morphAttributes.color||[];
let x=0;
_===!0&&(x=1),
g===!0&&(x=2),
p===!0&&(x=3);
let E=a.attributes.position.count*x,
A=1;
E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),
E=e.maxTextureSize);
const T=new Float32Array(E*A*4*f),
C=new QS(T,
E,
A,
f);
C.type=Wi,
C.needsUpdate=!0;
const w=x*4;
for(let R=0;
R<f;
R++){
const N=u[R],
k=y[R],
U=v[R],
W=E*A*4*R;
for(let H=0;
H<N.count;
H++){
const Y=H*w;
_===!0&&(r.fromBufferAttribute(N,
H),
T[W+Y+0]=r.x,
T[W+Y+1]=r.y,
T[W+Y+2]=r.z,
T[W+Y+3]=0),
g===!0&&(r.fromBufferAttribute(k,
H),
T[W+Y+4]=r.x,
T[W+Y+5]=r.y,
T[W+Y+6]=r.z,
T[W+Y+7]=0),
p===!0&&(r.fromBufferAttribute(U,
H),
T[W+Y+8]=r.x,
T[W+Y+9]=r.y,
T[W+Y+10]=r.z,
T[W+Y+11]=U.itemSize===4?r.w:1)
}

}
h={
count:f,
texture:C,
size:new Ve(E,
A)
}
,
i.set(a,
h),
a.addEventListener("dispose",
S)
}
if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,
"morphTexture",
o.morphTexture,
n);
else{
let _=0;
for(let p=0;
p<c.length;
p++)_+=c[p];
const g=a.morphTargetsRelative?1:1-_;
l.getUniforms().setValue(t,
"morphTargetBaseInfluence",
g),
l.getUniforms().setValue(t,
"morphTargetInfluences",
c)
}
l.getUniforms().setValue(t,
"morphTargetsTexture",
h.texture,
n),
l.getUniforms().setValue(t,
"morphTargetsTextureSize",
h.size)
}
return{
update:s
}

}
function h2(t,
e,
n,
i){
let r=new WeakMap;
function s(l){
const c=i.render.frame,
d=l.geometry,
f=e.get(l,
d);
if(r.get(f)!==c&&(e.update(f),
r.set(f,
c)),
l.isInstancedMesh&&(l.hasEventListener("dispose",
a)===!1&&l.addEventListener("dispose",
a),
r.get(l)!==c&&(n.update(l.instanceMatrix,
t.ARRAY_BUFFER),
l.instanceColor!==null&&n.update(l.instanceColor,
t.ARRAY_BUFFER),
r.set(l,
c))),
l.isSkinnedMesh){
const h=l.skeleton;
r.get(h)!==c&&(h.update(),
r.set(h,
c))
}
return f
}
function o(){
r=new WeakMap
}
function a(l){
const c=l.target;
c.removeEventListener("dispose",
a),
n.remove(c.instanceMatrix),
c.instanceColor!==null&&n.remove(c.instanceColor)
}
return{
update:s,
dispose:o
}

}
const cE=new xn,
p_=new aE(1,
1),
uE=new QS,
dE=new BR,
fE=new rE,
m_=[],
g_=[],
v_=new Float32Array(16),
__=new Float32Array(9),
y_=new Float32Array(4);
function ra(t,
e,
n){
const i=t[0];
if(i<=0||i>0)return t;
const r=e*n;
let s=m_[r];
if(s===void 0&&(s=new Float32Array(r),
m_[r]=s),
e!==0){
i.toArray(s,
0);
for(let o=1,
a=0;
o!==e;
++o)a+=n,
t[o].toArray(s,
a)
}
return s
}
function Ft(t,
e){
if(t.length!==e.length)return!1;
for(let n=0,
i=t.length;
n<i;
n++)if(t[n]!==e[n])return!1;
return!0
}
function kt(t,
e){
for(let n=0,
i=e.length;
n<i;
n++)t[n]=e[n]
}
function Zu(t,
e){
let n=g_[e];
n===void 0&&(n=new Int32Array(e),
g_[e]=n);
for(let i=0;
i!==e;
++i)n[i]=t.allocateTextureUnit();
return n
}
function p2(t,
e){
const n=this.cache;
n[0]!==e&&(t.uniform1f(this.addr,
e),
n[0]=e)
}
function m2(t,
e){
const n=this.cache;
if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,
e.x,
e.y),
n[0]=e.x,
n[1]=e.y);
else{
if(Ft(n,
e))return;
t.uniform2fv(this.addr,
e),
kt(n,
e)
}

}
function g2(t,
e){
const n=this.cache;
if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,
e.x,
e.y,
e.z),
n[0]=e.x,
n[1]=e.y,
n[2]=e.z);
else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,
e.r,
e.g,
e.b),
n[0]=e.r,
n[1]=e.g,
n[2]=e.b);
else{
if(Ft(n,
e))return;
t.uniform3fv(this.addr,
e),
kt(n,
e)
}

}
function v2(t,
e){
const n=this.cache;
if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,
e.x,
e.y,
e.z,
e.w),
n[0]=e.x,
n[1]=e.y,
n[2]=e.z,
n[3]=e.w);
else{
if(Ft(n,
e))return;
t.uniform4fv(this.addr,
e),
kt(n,
e)
}

}
function _2(t,
e){
const n=this.cache,
i=e.elements;
if(i===void 0){
if(Ft(n,
e))return;
t.uniformMatrix2fv(this.addr,
!1,
e),
kt(n,
e)
}
else{
if(Ft(n,
i))return;
y_.set(i),
t.uniformMatrix2fv(this.addr,
!1,
y_),
kt(n,
i)
}

}
function y2(t,
e){
const n=this.cache,
i=e.elements;
if(i===void 0){
if(Ft(n,
e))return;
t.uniformMatrix3fv(this.addr,
!1,
e),
kt(n,
e)
}
else{
if(Ft(n,
i))return;
__.set(i),
t.uniformMatrix3fv(this.addr,
!1,
__),
kt(n,
i)
}

}
function x2(t,
e){
const n=this.cache,
i=e.elements;
if(i===void 0){
if(Ft(n,
e))return;
t.uniformMatrix4fv(this.addr,
!1,
e),
kt(n,
e)
}
else{
if(Ft(n,
i))return;
v_.set(i),
t.uniformMatrix4fv(this.addr,
!1,
v_),
kt(n,
i)
}

}
function S2(t,
e){
const n=this.cache;
n[0]!==e&&(t.uniform1i(this.addr,
e),
n[0]=e)
}
function E2(t,
e){
const n=this.cache;
if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,
e.x,
e.y),
n[0]=e.x,
n[1]=e.y);
else{
if(Ft(n,
e))return;
t.uniform2iv(this.addr,
e),
kt(n,
e)
}

}
function M2(t,
e){
const n=this.cache;
if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,
e.x,
e.y,
e.z),
n[0]=e.x,
n[1]=e.y,
n[2]=e.z);
else{
if(Ft(n,
e))return;
t.uniform3iv(this.addr,
e),
kt(n,
e)
}

}
function w2(t,
e){
const n=this.cache;
if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,
e.x,
e.y,
e.z,
e.w),
n[0]=e.x,
n[1]=e.y,
n[2]=e.z,
n[3]=e.w);
else{
if(Ft(n,
e))return;
t.uniform4iv(this.addr,
e),
kt(n,
e)
}

}
function T2(t,
e){
const n=this.cache;
n[0]!==e&&(t.uniform1ui(this.addr,
e),
n[0]=e)
}
function A2(t,
e){
const n=this.cache;
if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,
e.x,
e.y),
n[0]=e.x,
n[1]=e.y);
else{
if(Ft(n,
e))return;
t.uniform2uiv(this.addr,
e),
kt(n,
e)
}

}
function b2(t,
e){
const n=this.cache;
if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,
e.x,
e.y,
e.z),
n[0]=e.x,
n[1]=e.y,
n[2]=e.z);
else{
if(Ft(n,
e))return;
t.uniform3uiv(this.addr,
e),
kt(n,
e)
}

}
function C2(t,
e){
const n=this.cache;
if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,
e.x,
e.y,
e.z,
e.w),
n[0]=e.x,
n[1]=e.y,
n[2]=e.z,
n[3]=e.w);
else{
if(Ft(n,
e))return;
t.uniform4uiv(this.addr,
e),
kt(n,
e)
}

}
function R2(t,
e,
n){
const i=this.cache,
r=n.allocateTextureUnit();
i[0]!==r&&(t.uniform1i(this.addr,
r),
i[0]=r);
let s;
this.type===t.SAMPLER_2D_SHADOW?(p_.compareFunction=KS,
s=p_):s=cE,
n.setTexture2D(e||s,
r)
}
function P2(t,
e,
n){
const i=this.cache,
r=n.allocateTextureUnit();
i[0]!==r&&(t.uniform1i(this.addr,
r),
i[0]=r),
n.setTexture3D(e||dE,
r)
}
function D2(t,
e,
n){
const i=this.cache,
r=n.allocateTextureUnit();
i[0]!==r&&(t.uniform1i(this.addr,
r),
i[0]=r),
n.setTextureCube(e||fE,
r)
}
function L2(t,
e,
n){
const i=this.cache,
r=n.allocateTextureUnit();
i[0]!==r&&(t.uniform1i(this.addr,
r),
i[0]=r),
n.setTexture2DArray(e||uE,
r)
}
function I2(t){
switch(t){
case 5126:return p2;
case 35664:return m2;
case 35665:return g2;
case 35666:return v2;
case 35674:return _2;
case 35675:return y2;
case 35676:return x2;
case 5124:case 35670:return S2;
case 35667:case 35671:return E2;
case 35668:case 35672:return M2;
case 35669:case 35673:return w2;
case 5125:return T2;
case 36294:return A2;
case 36295:return b2;
case 36296:return C2;
case 35678:case 36198:case 36298:case 36306:case 35682:return R2;
case 35679:case 36299:case 36307:return P2;
case 35680:case 36300:case 36308:case 36293:return D2;
case 36289:case 36303:case 36311:case 36292:return L2
}

}
function N2(t,
e){
t.uniform1fv(this.addr,
e)
}
function U2(t,
e){
const n=ra(e,
this.size,
2);
t.uniform2fv(this.addr,
n)
}
function O2(t,
e){
const n=ra(e,
this.size,
3);
t.uniform3fv(this.addr,
n)
}
function F2(t,
e){
const n=ra(e,
this.size,
4);
t.uniform4fv(this.addr,
n)
}
function k2(t,
e){
const n=ra(e,
this.size,
4);
t.uniformMatrix2fv(this.addr,
!1,
n)
}
function B2(t,
e){
const n=ra(e,
this.size,
9);
t.uniformMatrix3fv(this.addr,
!1,
n)
}
function z2(t,
e){
const n=ra(e,
this.size,
16);
t.uniformMatrix4fv(this.addr,
!1,
n)
}
function H2(t,
e){
t.uniform1iv(this.addr,
e)
}
function V2(t,
e){
t.uniform2iv(this.addr,
e)
}
function G2(t,
e){
t.uniform3iv(this.addr,
e)
}
function W2(t,
e){
t.uniform4iv(this.addr,
e)
}
function X2(t,
e){
t.uniform1uiv(this.addr,
e)
}
function j2(t,
e){
t.uniform2uiv(this.addr,
e)
}
function Y2(t,
e){
t.uniform3uiv(this.addr,
e)
}
function q2(t,
e){
t.uniform4uiv(this.addr,
e)
}
function $2(t,
e,
n){
const i=this.cache,
r=e.length,
s=Zu(n,
r);
Ft(i,
s)||(t.uniform1iv(this.addr,
s),
kt(i,
s));
for(let o=0;
o!==r;
++o)n.setTexture2D(e[o]||cE,
s[o])
}
function K2(t,
e,
n){
const i=this.cache,
r=e.length,
s=Zu(n,
r);
Ft(i,
s)||(t.uniform1iv(this.addr,
s),
kt(i,
s));
for(let o=0;
o!==r;
++o)n.setTexture3D(e[o]||dE,
s[o])
}
function Z2(t,
e,
n){
const i=this.cache,
r=e.length,
s=Zu(n,
r);
Ft(i,
s)||(t.uniform1iv(this.addr,
s),
kt(i,
s));
for(let o=0;
o!==r;
++o)n.setTextureCube(e[o]||fE,
s[o])
}
function Q2(t,
e,
n){
const i=this.cache,
r=e.length,
s=Zu(n,
r);
Ft(i,
s)||(t.uniform1iv(this.addr,
s),
kt(i,
s));
for(let o=0;
o!==r;
++o)n.setTexture2DArray(e[o]||uE,
s[o])
}
function J2(t){
switch(t){
case 5126:return N2;
case 35664:return U2;
case 35665:return O2;
case 35666:return F2;
case 35674:return k2;
case 35675:return B2;
case 35676:return z2;
case 5124:case 35670:return H2;
case 35667:case 35671:return V2;
case 35668:case 35672:return G2;
case 35669:case 35673:return W2;
case 5125:return X2;
case 36294:return j2;
case 36295:return Y2;
case 36296:return q2;
case 35678:case 36198:case 36298:case 36306:case 35682:return $2;
case 35679:case 36299:case 36307:return K2;
case 35680:case 36300:case 36308:case 36293:return Z2;
case 36289:case 36303:case 36311:case 36292:return Q2
}

}
class eI{
constructor(e,
n,
i){
this.id=e,
this.addr=i,
this.cache=[],
this.type=n.type,
this.setValue=I2(n.type)
}

}
class tI{
constructor(e,
n,
i){
this.id=e,
this.addr=i,
this.cache=[],
this.type=n.type,
this.size=n.size,
this.setValue=J2(n.type)
}

}
class nI{
constructor(e){
this.id=e,
this.seq=[],
this.map={

}

}
setValue(e,
n,
i){
const r=this.seq;
for(let s=0,
o=r.length;
s!==o;
++s){
const a=r[s];
a.setValue(e,
n[a.id],
i)
}

}

}
const df=/(\w+)(\])?(\[|\.)?/g;
function x_(t,
e){
t.seq.push(e),
t.map[e.id]=e
}
function iI(t,
e,
n){
const i=t.name,
r=i.length;
for(df.lastIndex=0;
;
){
const s=df.exec(i),
o=df.lastIndex;
let a=s[1];
const l=s[2]==="]",
c=s[3];
if(l&&(a=a|0),
c===void 0||c==="["&&o+2===r){
x_(n,
c===void 0?new eI(a,
t,
e):new tI(a,
t,
e));
break
}
else{
let f=n.map[a];
f===void 0&&(f=new nI(a),
x_(n,
f)),
n=f
}

}

}
class zc{
constructor(e,
n){
this.seq=[],
this.map={

}
;
const i=e.getProgramParameter(n,
e.ACTIVE_UNIFORMS);
for(let r=0;
r<i;
++r){
const s=e.getActiveUniform(n,
r),
o=e.getUniformLocation(n,
s.name);
iI(s,
o,
this)
}

}
setValue(e,
n,
i,
r){
const s=this.map[n];
s!==void 0&&s.setValue(e,
i,
r)
}
setOptional(e,
n,
i){
const r=n[i];
r!==void 0&&this.setValue(e,
i,
r)
}
static upload(e,
n,
i,
r){
for(let s=0,
o=n.length;
s!==o;
++s){
const a=n[s],
l=i[a.id];
l.needsUpdate!==!1&&a.setValue(e,
l.value,
r)
}

}
static seqWithValue(e,
n){
const i=[];
for(let r=0,
s=e.length;
r!==s;
++r){
const o=e[r];
o.id in n&&i.push(o)
}
return i
}

}
function S_(t,
e,
n){
const i=t.createShader(e);
return t.shaderSource(i,
n),
t.compileShader(i),
i
}
const rI=37297;
let sI=0;
function oI(t,
e){
const n=t.split(`
`),
i=[],
r=Math.max(e-6,
0),
s=Math.min(e+6,
n.length);
for(let o=r;
o<s;
o++){
const a=o+1;
i.push(`${
a===e?">":" "
}
 ${
a
}
: ${
n[o]
}
`)
}
return i.join(`
`)
}
const E_=new He;
function aI(t){
et._getMatrix(E_,
et.workingColorSpace,
t);
const e=`mat3( ${
E_.elements.map(n=>n.toFixed(4))
}
 )`;
switch(et.getTransfer(t)){
case gu:return[e,
"LinearTransferOETF"];
case at:return[e,
"sRGBTransferOETF"];
default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",
t),
[e,
"LinearTransferOETF"]
}

}
function M_(t,
e,
n){
const i=t.getShaderParameter(e,
t.COMPILE_STATUS),
s=(t.getShaderInfoLog(e)||"").trim();
if(i&&s==="")return"";
const o=/ERROR: 0:(\d+)/.exec(s);
if(o){
const a=parseInt(o[1]);
return n.toUpperCase()+`

`+s+`

`+oI(t.getShaderSource(e),
a)
}
else return s
}
function lI(t,
e){
const n=aI(e);
return[`vec4 ${
t
}
( vec4 value ) {
`,
`	return ${
n[1]
}
( vec4( value.rgb * ${
n[0]
}
,
 value.a ) );
`,
"
}
"].join(`
`)
}
function cI(t,
e){
let n;
switch(e){
case ZC:n="Linear";
break;
case QC:n="Reinhard";
break;
case JC:n="Cineon";
break;
case zS:n="ACESFilmic";
break;
case tR:n="AgX";
break;
case nR:n="Neutral";
break;
case eR:n="Custom";
break;
default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",
e),
n="Linear"
}
return"vec3 "+t+"( vec3 color ) {
 return "+n+"ToneMapping( color );
 
}
"
}
const _c=new z;
function uI(){
et.getLuminanceCoefficients(_c);
const t=_c.x.toFixed(4),
e=_c.y.toFixed(4),
n=_c.z.toFixed(4);
return["float luminance( const in vec3 rgb ) {
",
`	const vec3 weights = vec3( ${
t
}
,
 ${
e
}
,
 ${
n
}
 );
`,
"	return dot( weights,
 rgb );
",
"
}
"].join(`
`)
}
function dI(t){
return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",
t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)
}
function fI(t){
const e=[];
for(const n in t){
const i=t[n];
i!==!1&&e.push("#define "+n+" "+i)
}
return e.join(`
`)
}
function hI(t,
e){
const n={

}
,
i=t.getProgramParameter(e,
t.ACTIVE_ATTRIBUTES);
for(let r=0;
r<i;
r++){
const s=t.getActiveAttrib(e,
r),
o=s.name;
let a=1;
s.type===t.FLOAT_MAT2&&(a=2),
s.type===t.FLOAT_MAT3&&(a=3),
s.type===t.FLOAT_MAT4&&(a=4),
n[o]={
type:s.type,
location:t.getAttribLocation(e,
o),
locationSize:a
}

}
return n
}
function Aa(t){
return t!==""
}
function w_(t,
e){
const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;
return t.replace(/NUM_DIR_LIGHTS/g,
e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,
e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,
e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,
n).replace(/NUM_RECT_AREA_LIGHTS/g,
e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,
e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,
e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,
e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,
e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,
e.numPointLightShadows)
}
function T_(t,
e){
return t.replace(/NUM_CLIPPING_PLANES/g,
e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,
e.numClippingPlanes-e.numClipIntersection)
}
const pI=/^[ \t]*#include +<([\w\d./]+)>/gm;
function op(t){
return t.replace(pI,
gI)
}
const mI=new Map;
function gI(t,
e){
let n=We[e];
if(n===void 0){
const i=mI.get(e);
if(i!==void 0)n=We[i],
console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',
e,
i);
else throw new Error("Can not resolve #include <"+e+">")
}
return op(n)
}
const vI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;
\s*i\s*<\s*(\d+)\s*;
\s*i\s*\+\+\s*\)\s*{
([\s\S]+?)
}
\s+#pragma unroll_loop_end/g;
function A_(t){
return t.replace(vI,
_I)
}
function _I(t,
e,
n,
i){
let r="";
for(let s=parseInt(e);
s<parseInt(n);
s++)r+=i.replace(/\[\s*i\s*\]/g,
"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,
s);
return r
}
function b_(t){
let e=`precision ${
t.precision
}
 float;

	precision ${
t.precision
}
 int;

	precision ${
t.precision
}
 sampler2D;

	precision ${
t.precision
}
 samplerCube;

	precision ${
t.precision
}
 sampler3D;

	precision ${
t.precision
}
 sampler2DArray;

	precision ${
t.precision
}
 sampler2DShadow;

	precision ${
t.precision
}
 samplerCubeShadow;

	precision ${
t.precision
}
 sampler2DArrayShadow;

	precision ${
t.precision
}
 isampler2D;

	precision ${
t.precision
}
 isampler3D;

	precision ${
t.precision
}
 isamplerCube;

	precision ${
t.precision
}
 isampler2DArray;

	precision ${
t.precision
}
 usampler2D;

	precision ${
t.precision
}
 usampler3D;

	precision ${
t.precision
}
 usamplerCube;

	precision ${
t.precision
}
 usampler2DArray;

	`;
return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),
e
}
function yI(t){
let e="SHADOWMAP_TYPE_BASIC";
return t.shadowMapType===kS?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===PC?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),
e
}
function xI(t){
let e="ENVMAP_TYPE_CUBE";
if(t.envMap)switch(t.envMapMode){
case Xo:case jo:e="ENVMAP_TYPE_CUBE";
break;
case $u:e="ENVMAP_TYPE_CUBE_UV";
break
}
return e
}
function SI(t){
let e="ENVMAP_MODE_REFLECTION";
if(t.envMap)switch(t.envMapMode){
case jo:e="ENVMAP_MODE_REFRACTION";
break
}
return e
}
function EI(t){
let e="ENVMAP_BLENDING_NONE";
if(t.envMap)switch(t.combine){
case BS:e="ENVMAP_BLENDING_MULTIPLY";
break;
case $C:e="ENVMAP_BLENDING_MIX";
break;
case KC:e="ENVMAP_BLENDING_ADD";
break
}
return e
}
function MI(t){
const e=t.envMapCubeUVHeight;
if(e===null)return null;
const n=Math.log2(e)-2,
i=1/e;
return{
texelWidth:1/(3*Math.max(Math.pow(2,
n),
7*16)),
texelHeight:i,
maxMip:n
}

}
function wI(t,
e,
n,
i){
const r=t.getContext(),
s=n.defines;
let o=n.vertexShader,
a=n.fragmentShader;
const l=yI(n),
c=xI(n),
d=SI(n),
f=EI(n),
h=MI(n),
m=dI(n),
_=fI(s),
g=r.createProgram();
let p,
u,
y=n.glslVersion?"#version "+n.glslVersion+`
`:"";
n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,
"#define SHADER_NAME "+n.shaderName,
_].filter(Aa).join(`
`),
p.length>0&&(p+=`
`),
u=["#define SHADER_TYPE "+n.shaderType,
"#define SHADER_NAME "+n.shaderName,
_].filter(Aa).join(`
`),
u.length>0&&(u+=`
`)):(p=[b_(n),
"#define SHADER_TYPE "+n.shaderType,
"#define SHADER_NAME "+n.shaderName,
_,
n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",
n.batching?"#define USE_BATCHING":"",
n.batchingColor?"#define USE_BATCHING_COLOR":"",
n.instancing?"#define USE_INSTANCING":"",
n.instancingColor?"#define USE_INSTANCING_COLOR":"",
n.instancingMorph?"#define USE_INSTANCING_MORPH":"",
n.useFog&&n.fog?"#define USE_FOG":"",
n.useFog&&n.fogExp2?"#define FOG_EXP2":"",
n.map?"#define USE_MAP":"",
n.envMap?"#define USE_ENVMAP":"",
n.envMap?"#define "+d:"",
n.lightMap?"#define USE_LIGHTMAP":"",
n.aoMap?"#define USE_AOMAP":"",
n.bumpMap?"#define USE_BUMPMAP":"",
n.normalMap?"#define USE_NORMALMAP":"",
n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",
n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",
n.displacementMap?"#define USE_DISPLACEMENTMAP":"",
n.emissiveMap?"#define USE_EMISSIVEMAP":"",
n.anisotropy?"#define USE_ANISOTROPY":"",
n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",
n.clearcoatMap?"#define USE_CLEARCOATMAP":"",
n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",
n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",
n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",
n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",
n.specularMap?"#define USE_SPECULARMAP":"",
n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",
n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",
n.roughnessMap?"#define USE_ROUGHNESSMAP":"",
n.metalnessMap?"#define USE_METALNESSMAP":"",
n.alphaMap?"#define USE_ALPHAMAP":"",
n.alphaHash?"#define USE_ALPHAHASH":"",
n.transmission?"#define USE_TRANSMISSION":"",
n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",
n.thicknessMap?"#define USE_THICKNESSMAP":"",
n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",
n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",
n.mapUv?"#define MAP_UV "+n.mapUv:"",
n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",
n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",
n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",
n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",
n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",
n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",
n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",
n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",
n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",
n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",
n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",
n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",
n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",
n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",
n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",
n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",
n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",
n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",
n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",
n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",
n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",
n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",
n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",
n.vertexColors?"#define USE_COLOR":"",
n.vertexAlphas?"#define USE_COLOR_ALPHA":"",
n.vertexUv1s?"#define USE_UV1":"",
n.vertexUv2s?"#define USE_UV2":"",
n.vertexUv3s?"#define USE_UV3":"",
n.pointsUvs?"#define USE_POINTS_UV":"",
n.flatShading?"#define FLAT_SHADED":"",
n.skinning?"#define USE_SKINNING":"",
n.morphTargets?"#define USE_MORPHTARGETS":"",
n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",
n.morphColors?"#define USE_MORPHCOLORS":"",
n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",
n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",
n.doubleSided?"#define DOUBLE_SIDED":"",
n.flipSided?"#define FLIP_SIDED":"",
n.shadowMapEnabled?"#define USE_SHADOWMAP":"",
n.shadowMapEnabled?"#define "+l:"",
n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",
n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",
n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",
n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"",
"uniform mat4 modelMatrix;
",
"uniform mat4 modelViewMatrix;
",
"uniform mat4 projectionMatrix;
",
"uniform mat4 viewMatrix;
",
"uniform mat3 normalMatrix;
",
"uniform vec3 cameraPosition;
",
"uniform bool isOrthographic;
",
"#ifdef USE_INSTANCING",
"	attribute mat4 instanceMatrix;
",
"#endif",
"#ifdef USE_INSTANCING_COLOR",
"	attribute vec3 instanceColor;
",
"#endif",
"#ifdef USE_INSTANCING_MORPH",
"	uniform sampler2D morphTexture;
",
"#endif",
"attribute vec3 position;
",
"attribute vec3 normal;
",
"attribute vec2 uv;
",
"#ifdef USE_UV1",
"	attribute vec2 uv1;
",
"#endif",
"#ifdef USE_UV2",
"	attribute vec2 uv2;
",
"#endif",
"#ifdef USE_UV3",
"	attribute vec2 uv3;
",
"#endif",
"#ifdef USE_TANGENT",
"	attribute vec4 tangent;
",
"#endif",
"#if defined( USE_COLOR_ALPHA )",
"	attribute vec4 color;
",
"#elif defined( USE_COLOR )",
"	attribute vec3 color;
",
"#endif",
"#ifdef USE_SKINNING",
"	attribute vec4 skinIndex;
",
"	attribute vec4 skinWeight;
",
"#endif",
`
`].filter(Aa).join(`
`),
u=[b_(n),
"#define SHADER_TYPE "+n.shaderType,
"#define SHADER_NAME "+n.shaderName,
_,
n.useFog&&n.fog?"#define USE_FOG":"",
n.useFog&&n.fogExp2?"#define FOG_EXP2":"",
n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",
n.map?"#define USE_MAP":"",
n.matcap?"#define USE_MATCAP":"",
n.envMap?"#define USE_ENVMAP":"",
n.envMap?"#define "+c:"",
n.envMap?"#define "+d:"",
n.envMap?"#define "+f:"",
h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",
h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",
h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",
n.lightMap?"#define USE_LIGHTMAP":"",
n.aoMap?"#define USE_AOMAP":"",
n.bumpMap?"#define USE_BUMPMAP":"",
n.normalMap?"#define USE_NORMALMAP":"",
n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",
n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",
n.emissiveMap?"#define USE_EMISSIVEMAP":"",
n.anisotropy?"#define USE_ANISOTROPY":"",
n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",
n.clearcoat?"#define USE_CLEARCOAT":"",
n.clearcoatMap?"#define USE_CLEARCOATMAP":"",
n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",
n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",
n.dispersion?"#define USE_DISPERSION":"",
n.iridescence?"#define USE_IRIDESCENCE":"",
n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",
n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",
n.specularMap?"#define USE_SPECULARMAP":"",
n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",
n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",
n.roughnessMap?"#define USE_ROUGHNESSMAP":"",
n.metalnessMap?"#define USE_METALNESSMAP":"",
n.alphaMap?"#define USE_ALPHAMAP":"",
n.alphaTest?"#define USE_ALPHATEST":"",
n.alphaHash?"#define USE_ALPHAHASH":"",
n.sheen?"#define USE_SHEEN":"",
n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",
n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",
n.transmission?"#define USE_TRANSMISSION":"",
n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",
n.thicknessMap?"#define USE_THICKNESSMAP":"",
n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",
n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",
n.vertexAlphas?"#define USE_COLOR_ALPHA":"",
n.vertexUv1s?"#define USE_UV1":"",
n.vertexUv2s?"#define USE_UV2":"",
n.vertexUv3s?"#define USE_UV3":"",
n.pointsUvs?"#define USE_POINTS_UV":"",
n.gradientMap?"#define USE_GRADIENTMAP":"",
n.flatShading?"#define FLAT_SHADED":"",
n.doubleSided?"#define DOUBLE_SIDED":"",
n.flipSided?"#define FLIP_SIDED":"",
n.shadowMapEnabled?"#define USE_SHADOWMAP":"",
n.shadowMapEnabled?"#define "+l:"",
n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",
n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",
n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",
n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",
n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",
n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"",
"uniform mat4 viewMatrix;
",
"uniform vec3 cameraPosition;
",
"uniform bool isOrthographic;
",
n.toneMapping!==kr?"#define TONE_MAPPING":"",
n.toneMapping!==kr?We.tonemapping_pars_fragment:"",
n.toneMapping!==kr?cI("toneMapping",
n.toneMapping):"",
n.dithering?"#define DITHERING":"",
n.opaque?"#define OPAQUE":"",
We.colorspace_pars_fragment,
lI("linearToOutputTexel",
n.outputColorSpace),
uI(),
n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",
`
`].filter(Aa).join(`
`)),
o=op(o),
o=w_(o,
n),
o=T_(o,
n),
a=op(a),
a=w_(a,
n),
a=T_(a,
n),
o=A_(o),
a=A_(a),
n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,
p=[m,
"#define attribute in",
"#define varying out",
"#define texture2D texture"].join(`
`)+`
`+p,
u=["#define varying in",
n.glslVersion===Iv?"":"layout(location = 0) out highp vec4 pc_fragColor;
",
n.glslVersion===Iv?"":"#define gl_FragColor pc_fragColor",
"#define gl_FragDepthEXT gl_FragDepth",
"#define texture2D texture",
"#define textureCube texture",
"#define texture2DProj textureProj",
"#define texture2DLodEXT textureLod",
"#define texture2DProjLodEXT textureProjLod",
"#define textureCubeLodEXT textureLod",
"#define texture2DGradEXT textureGrad",
"#define texture2DProjGradEXT textureProjGrad",
"#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);
const v=y+p+o,
x=y+u+a,
E=S_(r,
r.VERTEX_SHADER,
v),
A=S_(r,
r.FRAGMENT_SHADER,
x);
r.attachShader(g,
E),
r.attachShader(g,
A),
n.index0AttributeName!==void 0?r.bindAttribLocation(g,
0,
n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(g,
0,
"position"),
r.linkProgram(g);
function T(R){
if(t.debug.checkShaderErrors){
const N=r.getProgramInfoLog(g)||"",
k=r.getShaderInfoLog(E)||"",
U=r.getShaderInfoLog(A)||"",
W=N.trim(),
H=k.trim(),
Y=U.trim();
let D=!0,
G=!0;
if(r.getProgramParameter(g,
r.LINK_STATUS)===!1)if(D=!1,
typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,
g,
E,
A);
else{
const $=M_(r,
E,
"vertex"),
te=M_(r,
A,
"fragment");
console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,
r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+$+`
`+te)
}
else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",
W):(H===""||Y==="")&&(G=!1);
G&&(R.diagnostics={
runnable:D,
programLog:W,
vertexShader:{
log:H,
prefix:p
}
,
fragmentShader:{
log:Y,
prefix:u
}

}
)
}
r.deleteShader(E),
r.deleteShader(A),
C=new zc(r,
g),
w=hI(r,
g)
}
let C;
this.getUniforms=function(){
return C===void 0&&T(this),
C
}
;
let w;
this.getAttributes=function(){
return w===void 0&&T(this),
w
}
;
let S=n.rendererExtensionParallelShaderCompile===!1;
return this.isReady=function(){
return S===!1&&(S=r.getProgramParameter(g,
rI)),
S
}
,
this.destroy=function(){
i.releaseStatesOfProgram(this),
r.deleteProgram(g),
this.program=void 0
}
,
this.type=n.shaderType,
this.name=n.shaderName,
this.id=sI++,
this.cacheKey=e,
this.usedTimes=1,
this.program=g,
this.vertexShader=E,
this.fragmentShader=A,
this
}
let TI=0;
class AI{
constructor(){
this.shaderCache=new Map,
this.materialCache=new Map
}
update(e){
const n=e.vertexShader,
i=e.fragmentShader,
r=this._getShaderStage(n),
s=this._getShaderStage(i),
o=this._getShaderCacheForMaterial(e);
return o.has(r)===!1&&(o.add(r),
r.usedTimes++),
o.has(s)===!1&&(o.add(s),
s.usedTimes++),
this
}
remove(e){
const n=this.materialCache.get(e);
for(const i of n)i.usedTimes--,
i.usedTimes===0&&this.shaderCache.delete(i.code);
return this.materialCache.delete(e),
this
}
getVertexShaderID(e){
return this._getShaderStage(e.vertexShader).id
}
getFragmentShaderID(e){
return this._getShaderStage(e.fragmentShader).id
}
dispose(){
this.shaderCache.clear(),
this.materialCache.clear()
}
_getShaderCacheForMaterial(e){
const n=this.materialCache;
let i=n.get(e);
return i===void 0&&(i=new Set,
n.set(e,
i)),
i
}
_getShaderStage(e){
const n=this.shaderCache;
let i=n.get(e);
return i===void 0&&(i=new bI(e),
n.set(e,
i)),
i
}

}
class bI{
constructor(e){
this.id=TI++,
this.code=e,
this.usedTimes=0
}

}
function CI(t,
e,
n,
i,
r,
s,
o){
const a=new Pm,
l=new AI,
c=new Set,
d=[],
f=r.logarithmicDepthBuffer,
h=r.vertexTextures;
let m=r.precision;
const _={
MeshDepthMaterial:"depth",
MeshDistanceMaterial:"distanceRGBA",
MeshNormalMaterial:"normal",
MeshBasicMaterial:"basic",
MeshLambertMaterial:"lambert",
MeshPhongMaterial:"phong",
MeshToonMaterial:"toon",
MeshStandardMaterial:"physical",
MeshPhysicalMaterial:"physical",
MeshMatcapMaterial:"matcap",
LineBasicMaterial:"basic",
LineDashedMaterial:"dashed",
PointsMaterial:"points",
ShadowMaterial:"shadow",
SpriteMaterial:"sprite"
}
;
function g(w){
return c.add(w),
w===0?"uv":`uv${
w
}
`
}
function p(w,
S,
R,
N,
k){
const U=N.fog,
W=k.geometry,
H=w.isMeshStandardMaterial?N.environment:null,
Y=(w.isMeshStandardMaterial?n:e).get(w.envMap||H),
D=Y&&Y.mapping===$u?Y.image.height:null,
G=_[w.type];
w.precision!==null&&(m=r.getMaxPrecision(w.precision),
m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",
w.precision,
"not supported,
 using",
m,
"instead."));
const $=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,
te=$!==void 0?$.length:0;
let ge=0;
W.morphAttributes.position!==void 0&&(ge=1),
W.morphAttributes.normal!==void 0&&(ge=2),
W.morphAttributes.color!==void 0&&(ge=3);
let Xe,
ke,
K,
ce;
if(G){
const nt=xi[G];
Xe=nt.vertexShader,
ke=nt.fragmentShader
}
else Xe=w.vertexShader,
ke=w.fragmentShader,
l.update(w),
K=l.getVertexShaderID(w),
ce=l.getFragmentShaderID(w);
const oe=t.getRenderTarget(),
Pe=t.state.buffers.depth.getReversed(),
De=k.isInstancedMesh===!0,
Oe=k.isBatchedMesh===!0,
vt=!!w.map,
$e=!!w.matcap,
L=!!Y,
rt=!!w.aoMap,
Ce=!!w.lightMap,
Ze=!!w.bumpMap,
Ae=!!w.normalMap,
ut=!!w.displacementMap,
ve=!!w.emissiveMap,
je=!!w.metalnessMap,
Bt=!!w.roughnessMap,
Ct=w.anisotropy>0,
P=w.clearcoat>0,
M=w.dispersion>0,
V=w.iridescence>0,
Q=w.sheen>0,
ne=w.transmission>0,
Z=Ct&&!!w.anisotropyMap,
be=P&&!!w.clearcoatMap,
ue=P&&!!w.clearcoatNormalMap,
Me=P&&!!w.clearcoatRoughnessMap,
we=V&&!!w.iridescenceMap,
ae=V&&!!w.iridescenceThicknessMap,
me=Q&&!!w.sheenColorMap,
Ne=Q&&!!w.sheenRoughnessMap,
Te=!!w.specularMap,
he=!!w.specularColorMap,
Be=!!w.specularIntensityMap,
O=ne&&!!w.transmissionMap,
le=ne&&!!w.thicknessMap,
de=!!w.gradientMap,
xe=!!w.alphaMap,
re=w.alphaTest>0,
ee=!!w.alphaHash,
Ee=!!w.extensions;
let Fe=kr;
w.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Fe=t.toneMapping);
const dt={
shaderID:G,
shaderType:w.type,
shaderName:w.name,
vertexShader:Xe,
fragmentShader:ke,
defines:w.defines,
customVertexShaderID:K,
customFragmentShaderID:ce,
isRawShaderMaterial:w.isRawShaderMaterial===!0,
glslVersion:w.glslVersion,
precision:m,
batching:Oe,
batchingColor:Oe&&k._colorsTexture!==null,
instancing:De,
instancingColor:De&&k.instanceColor!==null,
instancingMorph:De&&k.morphTexture!==null,
supportsVertexTextures:h,
outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Yo,
alphaToCoverage:!!w.alphaToCoverage,
map:vt,
matcap:$e,
envMap:L,
envMapMode:L&&Y.mapping,
envMapCubeUVHeight:D,
aoMap:rt,
lightMap:Ce,
bumpMap:Ze,
normalMap:Ae,
displacementMap:h&&ut,
emissiveMap:ve,
normalMapObjectSpace:Ae&&w.normalMapType===aR,
normalMapTangentSpace:Ae&&w.normalMapType===oR,
metalnessMap:je,
roughnessMap:Bt,
anisotropy:Ct,
anisotropyMap:Z,
clearcoat:P,
clearcoatMap:be,
clearcoatNormalMap:ue,
clearcoatRoughnessMap:Me,
dispersion:M,
iridescence:V,
iridescenceMap:we,
iridescenceThicknessMap:ae,
sheen:Q,
sheenColorMap:me,
sheenRoughnessMap:Ne,
specularMap:Te,
specularColorMap:he,
specularIntensityMap:Be,
transmission:ne,
transmissionMap:O,
thicknessMap:le,
gradientMap:de,
opaque:w.transparent===!1&&w.blending===Eo&&w.alphaToCoverage===!1,
alphaMap:xe,
alphaTest:re,
alphaHash:ee,
combine:w.combine,
mapUv:vt&&g(w.map.channel),
aoMapUv:rt&&g(w.aoMap.channel),
lightMapUv:Ce&&g(w.lightMap.channel),
bumpMapUv:Ze&&g(w.bumpMap.channel),
normalMapUv:Ae&&g(w.normalMap.channel),
displacementMapUv:ut&&g(w.displacementMap.channel),
emissiveMapUv:ve&&g(w.emissiveMap.channel),
metalnessMapUv:je&&g(w.metalnessMap.channel),
roughnessMapUv:Bt&&g(w.roughnessMap.channel),
anisotropyMapUv:Z&&g(w.anisotropyMap.channel),
clearcoatMapUv:be&&g(w.clearcoatMap.channel),
clearcoatNormalMapUv:ue&&g(w.clearcoatNormalMap.channel),
clearcoatRoughnessMapUv:Me&&g(w.clearcoatRoughnessMap.channel),
iridescenceMapUv:we&&g(w.iridescenceMap.channel),
iridescenceThicknessMapUv:ae&&g(w.iridescenceThicknessMap.channel),
sheenColorMapUv:me&&g(w.sheenColorMap.channel),
sheenRoughnessMapUv:Ne&&g(w.sheenRoughnessMap.channel),
specularMapUv:Te&&g(w.specularMap.channel),
specularColorMapUv:he&&g(w.specularColorMap.channel),
specularIntensityMapUv:Be&&g(w.specularIntensityMap.channel),
transmissionMapUv:O&&g(w.transmissionMap.channel),
thicknessMapUv:le&&g(w.thicknessMap.channel),
alphaMapUv:xe&&g(w.alphaMap.channel),
vertexTangents:!!W.attributes.tangent&&(Ae||Ct),
vertexColors:w.vertexColors,
vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,
pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(vt||xe),
fog:!!U,
useFog:w.fog===!0,
fogExp2:!!U&&U.isFogExp2,
flatShading:w.flatShading===!0&&w.wireframe===!1,
sizeAttenuation:w.sizeAttenuation===!0,
logarithmicDepthBuffer:f,
reversedDepthBuffer:Pe,
skinning:k.isSkinnedMesh===!0,
morphTargets:W.morphAttributes.position!==void 0,
morphNormals:W.morphAttributes.normal!==void 0,
morphColors:W.morphAttributes.color!==void 0,
morphTargetsCount:te,
morphTextureStride:ge,
numDirLights:S.directional.length,
numPointLights:S.point.length,
numSpotLights:S.spot.length,
numSpotLightMaps:S.spotLightMap.length,
numRectAreaLights:S.rectArea.length,
numHemiLights:S.hemi.length,
numDirLightShadows:S.directionalShadowMap.length,
numPointLightShadows:S.pointShadowMap.length,
numSpotLightShadows:S.spotShadowMap.length,
numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,
numLightProbes:S.numLightProbes,
numClippingPlanes:o.numPlanes,
numClipIntersection:o.numIntersection,
dithering:w.dithering,
shadowMapEnabled:t.shadowMap.enabled&&R.length>0,
shadowMapType:t.shadowMap.type,
toneMapping:Fe,
decodeVideoTexture:vt&&w.map.isVideoTexture===!0&&et.getTransfer(w.map.colorSpace)===at,
decodeVideoTextureEmissive:ve&&w.emissiveMap.isVideoTexture===!0&&et.getTransfer(w.emissiveMap.colorSpace)===at,
premultipliedAlpha:w.premultipliedAlpha,
doubleSided:w.side===Hi,
flipSided:w.side===un,
useDepthPacking:w.depthPacking>=0,
depthPacking:w.depthPacking||0,
index0AttributeName:w.index0AttributeName,
extensionClipCullDistance:Ee&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),
extensionMultiDraw:(Ee&&w.extensions.multiDraw===!0||Oe)&&i.has("WEBGL_multi_draw"),
rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),
customProgramCacheKey:w.customProgramCacheKey()
}
;
return dt.vertexUv1s=c.has(1),
dt.vertexUv2s=c.has(2),
dt.vertexUv3s=c.has(3),
c.clear(),
dt
}
function u(w){
const S=[];
if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),
S.push(w.customFragmentShaderID)),
w.defines!==void 0)for(const R in w.defines)S.push(R),
S.push(w.defines[R]);
return w.isRawShaderMaterial===!1&&(y(S,
w),
v(S,
w),
S.push(t.outputColorSpace)),
S.push(w.customProgramCacheKey),
S.join()
}
function y(w,
S){
w.push(S.precision),
w.push(S.outputColorSpace),
w.push(S.envMapMode),
w.push(S.envMapCubeUVHeight),
w.push(S.mapUv),
w.push(S.alphaMapUv),
w.push(S.lightMapUv),
w.push(S.aoMapUv),
w.push(S.bumpMapUv),
w.push(S.normalMapUv),
w.push(S.displacementMapUv),
w.push(S.emissiveMapUv),
w.push(S.metalnessMapUv),
w.push(S.roughnessMapUv),
w.push(S.anisotropyMapUv),
w.push(S.clearcoatMapUv),
w.push(S.clearcoatNormalMapUv),
w.push(S.clearcoatRoughnessMapUv),
w.push(S.iridescenceMapUv),
w.push(S.iridescenceThicknessMapUv),
w.push(S.sheenColorMapUv),
w.push(S.sheenRoughnessMapUv),
w.push(S.specularMapUv),
w.push(S.specularColorMapUv),
w.push(S.specularIntensityMapUv),
w.push(S.transmissionMapUv),
w.push(S.thicknessMapUv),
w.push(S.combine),
w.push(S.fogExp2),
w.push(S.sizeAttenuation),
w.push(S.morphTargetsCount),
w.push(S.morphAttributeCount),
w.push(S.numDirLights),
w.push(S.numPointLights),
w.push(S.numSpotLights),
w.push(S.numSpotLightMaps),
w.push(S.numHemiLights),
w.push(S.numRectAreaLights),
w.push(S.numDirLightShadows),
w.push(S.numPointLightShadows),
w.push(S.numSpotLightShadows),
w.push(S.numSpotLightShadowsWithMaps),
w.push(S.numLightProbes),
w.push(S.shadowMapType),
w.push(S.toneMapping),
w.push(S.numClippingPlanes),
w.push(S.numClipIntersection),
w.push(S.depthPacking)
}
function v(w,
S){
a.disableAll(),
S.supportsVertexTextures&&a.enable(0),
S.instancing&&a.enable(1),
S.instancingColor&&a.enable(2),
S.instancingMorph&&a.enable(3),
S.matcap&&a.enable(4),
S.envMap&&a.enable(5),
S.normalMapObjectSpace&&a.enable(6),
S.normalMapTangentSpace&&a.enable(7),
S.clearcoat&&a.enable(8),
S.iridescence&&a.enable(9),
S.alphaTest&&a.enable(10),
S.vertexColors&&a.enable(11),
S.vertexAlphas&&a.enable(12),
S.vertexUv1s&&a.enable(13),
S.vertexUv2s&&a.enable(14),
S.vertexUv3s&&a.enable(15),
S.vertexTangents&&a.enable(16),
S.anisotropy&&a.enable(17),
S.alphaHash&&a.enable(18),
S.batching&&a.enable(19),
S.dispersion&&a.enable(20),
S.batchingColor&&a.enable(21),
S.gradientMap&&a.enable(22),
w.push(a.mask),
a.disableAll(),
S.fog&&a.enable(0),
S.useFog&&a.enable(1),
S.flatShading&&a.enable(2),
S.logarithmicDepthBuffer&&a.enable(3),
S.reversedDepthBuffer&&a.enable(4),
S.skinning&&a.enable(5),
S.morphTargets&&a.enable(6),
S.morphNormals&&a.enable(7),
S.morphColors&&a.enable(8),
S.premultipliedAlpha&&a.enable(9),
S.shadowMapEnabled&&a.enable(10),
S.doubleSided&&a.enable(11),
S.flipSided&&a.enable(12),
S.useDepthPacking&&a.enable(13),
S.dithering&&a.enable(14),
S.transmission&&a.enable(15),
S.sheen&&a.enable(16),
S.opaque&&a.enable(17),
S.pointsUvs&&a.enable(18),
S.decodeVideoTexture&&a.enable(19),
S.decodeVideoTextureEmissive&&a.enable(20),
S.alphaToCoverage&&a.enable(21),
w.push(a.mask)
}
function x(w){
const S=_[w.type];
let R;
if(S){
const N=xi[S];
R=QR.clone(N.uniforms)
}
else R=w.uniforms;
return R
}
function E(w,
S){
let R;
for(let N=0,
k=d.length;
N<k;
N++){
const U=d[N];
if(U.cacheKey===S){
R=U,
++R.usedTimes;
break
}

}
return R===void 0&&(R=new wI(t,
S,
w,
s),
d.push(R)),
R
}
function A(w){
if(--w.usedTimes===0){
const S=d.indexOf(w);
d[S]=d[d.length-1],
d.pop(),
w.destroy()
}

}
function T(w){
l.remove(w)
}
function C(){
l.dispose()
}
return{
getParameters:p,
getProgramCacheKey:u,
getUniforms:x,
acquireProgram:E,
releaseProgram:A,
releaseShaderCache:T,
programs:d,
dispose:C
}

}
function RI(){
let t=new WeakMap;
function e(o){
return t.has(o)
}
function n(o){
let a=t.get(o);
return a===void 0&&(a={

}
,
t.set(o,
a)),
a
}
function i(o){
t.delete(o)
}
function r(o,
a,
l){
t.get(o)[a]=l
}
function s(){
t=new WeakMap
}
return{
has:e,
get:n,
remove:i,
update:r,
dispose:s
}

}
function PI(t,
e){
return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id
}
function C_(t,
e){
return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id
}
function R_(){
const t=[];
let e=0;
const n=[],
i=[],
r=[];
function s(){
e=0,
n.length=0,
i.length=0,
r.length=0
}
function o(f,
h,
m,
_,
g,
p){
let u=t[e];
return u===void 0?(u={
id:f.id,
object:f,
geometry:h,
material:m,
groupOrder:_,
renderOrder:f.renderOrder,
z:g,
group:p
}
,
t[e]=u):(u.id=f.id,
u.object=f,
u.geometry=h,
u.material=m,
u.groupOrder=_,
u.renderOrder=f.renderOrder,
u.z=g,
u.group=p),
e++,
u
}
function a(f,
h,
m,
_,
g,
p){
const u=o(f,
h,
m,
_,
g,
p);
m.transmission>0?i.push(u):m.transparent===!0?r.push(u):n.push(u)
}
function l(f,
h,
m,
_,
g,
p){
const u=o(f,
h,
m,
_,
g,
p);
m.transmission>0?i.unshift(u):m.transparent===!0?r.unshift(u):n.unshift(u)
}
function c(f,
h){
n.length>1&&n.sort(f||PI),
i.length>1&&i.sort(h||C_),
r.length>1&&r.sort(h||C_)
}
function d(){
for(let f=e,
h=t.length;
f<h;
f++){
const m=t[f];
if(m.id===null)break;
m.id=null,
m.object=null,
m.geometry=null,
m.material=null,
m.group=null
}

}
return{
opaque:n,
transmissive:i,
transparent:r,
init:s,
push:a,
unshift:l,
finish:d,
sort:c
}

}
function DI(){
let t=new WeakMap;
function e(i,
r){
const s=t.get(i);
let o;
return s===void 0?(o=new R_,
t.set(i,
[o])):r>=s.length?(o=new R_,
s.push(o)):o=s[r],
o
}
function n(){
t=new WeakMap
}
return{
get:e,
dispose:n
}

}
function LI(){
const t={

}
;
return{
get:function(e){
if(t[e.id]!==void 0)return t[e.id];
let n;
switch(e.type){
case"DirectionalLight":n={
direction:new z,
color:new tt
}
;
break;
case"SpotLight":n={
position:new z,
direction:new z,
color:new tt,
distance:0,
coneCos:0,
penumbraCos:0,
decay:0
}
;
break;
case"PointLight":n={
position:new z,
color:new tt,
distance:0,
decay:0
}
;
break;
case"HemisphereLight":n={
direction:new z,
skyColor:new tt,
groundColor:new tt
}
;
break;
case"RectAreaLight":n={
color:new tt,
position:new z,
halfWidth:new z,
halfHeight:new z
}
;
break
}
return t[e.id]=n,
n
}

}

}
function II(){
const t={

}
;
return{
get:function(e){
if(t[e.id]!==void 0)return t[e.id];
let n;
switch(e.type){
case"DirectionalLight":n={
shadowIntensity:1,
shadowBias:0,
shadowNormalBias:0,
shadowRadius:1,
shadowMapSize:new Ve
}
;
break;
case"SpotLight":n={
shadowIntensity:1,
shadowBias:0,
shadowNormalBias:0,
shadowRadius:1,
shadowMapSize:new Ve
}
;
break;
case"PointLight":n={
shadowIntensity:1,
shadowBias:0,
shadowNormalBias:0,
shadowRadius:1,
shadowMapSize:new Ve,
shadowCameraNear:1,
shadowCameraFar:1e3
}
;
break
}
return t[e.id]=n,
n
}

}

}
let NI=0;
function UI(t,
e){
return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)
}
function OI(t){
const e=new LI,
n=II(),
i={
version:0,
hash:{
directionalLength:-1,
pointLength:-1,
spotLength:-1,
rectAreaLength:-1,
hemiLength:-1,
numDirectionalShadows:-1,
numPointShadows:-1,
numSpotShadows:-1,
numSpotMaps:-1,
numLightProbes:-1
}
,
ambient:[0,
0,
0],
probe:[],
directional:[],
directionalShadow:[],
directionalShadowMap:[],
directionalShadowMatrix:[],
spot:[],
spotLightMap:[],
spotShadow:[],
spotShadowMap:[],
spotLightMatrix:[],
rectArea:[],
rectAreaLTC1:null,
rectAreaLTC2:null,
point:[],
pointShadow:[],
pointShadowMap:[],
pointShadowMatrix:[],
hemi:[],
numSpotLightShadowsWithMaps:0,
numLightProbes:0
}
;
for(let c=0;
c<9;
c++)i.probe.push(new z);
const r=new z,
s=new yt,
o=new yt;
function a(c){
let d=0,
f=0,
h=0;
for(let w=0;
w<9;
w++)i.probe[w].set(0,
0,
0);
let m=0,
_=0,
g=0,
p=0,
u=0,
y=0,
v=0,
x=0,
E=0,
A=0,
T=0;
c.sort(UI);
for(let w=0,
S=c.length;
w<S;
w++){
const R=c[w],
N=R.color,
k=R.intensity,
U=R.distance,
W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;
if(R.isAmbientLight)d+=N.r*k,
f+=N.g*k,
h+=N.b*k;
else if(R.isLightProbe){
for(let H=0;
H<9;
H++)i.probe[H].addScaledVector(R.sh.coefficients[H],
k);
T++
}
else if(R.isDirectionalLight){
const H=e.get(R);
if(H.color.copy(R.color).multiplyScalar(R.intensity),
R.castShadow){
const Y=R.shadow,
D=n.get(R);
D.shadowIntensity=Y.intensity,
D.shadowBias=Y.bias,
D.shadowNormalBias=Y.normalBias,
D.shadowRadius=Y.radius,
D.shadowMapSize=Y.mapSize,
i.directionalShadow[m]=D,
i.directionalShadowMap[m]=W,
i.directionalShadowMatrix[m]=R.shadow.matrix,
y++
}
i.directional[m]=H,
m++
}
else if(R.isSpotLight){
const H=e.get(R);
H.position.setFromMatrixPosition(R.matrixWorld),
H.color.copy(N).multiplyScalar(k),
H.distance=U,
H.coneCos=Math.cos(R.angle),
H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),
H.decay=R.decay,
i.spot[g]=H;
const Y=R.shadow;
if(R.map&&(i.spotLightMap[E]=R.map,
E++,
Y.updateMatrices(R),
R.castShadow&&A++),
i.spotLightMatrix[g]=Y.matrix,
R.castShadow){
const D=n.get(R);
D.shadowIntensity=Y.intensity,
D.shadowBias=Y.bias,
D.shadowNormalBias=Y.normalBias,
D.shadowRadius=Y.radius,
D.shadowMapSize=Y.mapSize,
i.spotShadow[g]=D,
i.spotShadowMap[g]=W,
x++
}
g++
}
else if(R.isRectAreaLight){
const H=e.get(R);
H.color.copy(N).multiplyScalar(k),
H.halfWidth.set(R.width*.5,
0,
0),
H.halfHeight.set(0,
R.height*.5,
0),
i.rectArea[p]=H,
p++
}
else if(R.isPointLight){
const H=e.get(R);
if(H.color.copy(R.color).multiplyScalar(R.intensity),
H.distance=R.distance,
H.decay=R.decay,
R.castShadow){
const Y=R.shadow,
D=n.get(R);
D.shadowIntensity=Y.intensity,
D.shadowBias=Y.bias,
D.shadowNormalBias=Y.normalBias,
D.shadowRadius=Y.radius,
D.shadowMapSize=Y.mapSize,
D.shadowCameraNear=Y.camera.near,
D.shadowCameraFar=Y.camera.far,
i.pointShadow[_]=D,
i.pointShadowMap[_]=W,
i.pointShadowMatrix[_]=R.shadow.matrix,
v++
}
i.point[_]=H,
_++
}
else if(R.isHemisphereLight){
const H=e.get(R);
H.skyColor.copy(R.color).multiplyScalar(k),
H.groundColor.copy(R.groundColor).multiplyScalar(k),
i.hemi[u]=H,
u++
}

}
p>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,
i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,
i.rectAreaLTC2=fe.LTC_HALF_2)),
i.ambient[0]=d,
i.ambient[1]=f,
i.ambient[2]=h;
const C=i.hash;
(C.directionalLength!==m||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==p||C.hemiLength!==u||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==T)&&(i.directional.length=m,
i.spot.length=g,
i.rectArea.length=p,
i.point.length=_,
i.hemi.length=u,
i.directionalShadow.length=y,
i.directionalShadowMap.length=y,
i.pointShadow.length=v,
i.pointShadowMap.length=v,
i.spotShadow.length=x,
i.spotShadowMap.length=x,
i.directionalShadowMatrix.length=y,
i.pointShadowMatrix.length=v,
i.spotLightMatrix.length=x+E-A,
i.spotLightMap.length=E,
i.numSpotLightShadowsWithMaps=A,
i.numLightProbes=T,
C.directionalLength=m,
C.pointLength=_,
C.spotLength=g,
C.rectAreaLength=p,
C.hemiLength=u,
C.numDirectionalShadows=y,
C.numPointShadows=v,
C.numSpotShadows=x,
C.numSpotMaps=E,
C.numLightProbes=T,
i.version=NI++)
}
function l(c,
d){
let f=0,
h=0,
m=0,
_=0,
g=0;
const p=d.matrixWorldInverse;
for(let u=0,
y=c.length;
u<y;
u++){
const v=c[u];
if(v.isDirectionalLight){
const x=i.directional[f];
x.direction.setFromMatrixPosition(v.matrixWorld),
r.setFromMatrixPosition(v.target.matrixWorld),
x.direction.sub(r),
x.direction.transformDirection(p),
f++
}
else if(v.isSpotLight){
const x=i.spot[m];
x.position.setFromMatrixPosition(v.matrixWorld),
x.position.applyMatrix4(p),
x.direction.setFromMatrixPosition(v.matrixWorld),
r.setFromMatrixPosition(v.target.matrixWorld),
x.direction.sub(r),
x.direction.transformDirection(p),
m++
}
else if(v.isRectAreaLight){
const x=i.rectArea[_];
x.position.setFromMatrixPosition(v.matrixWorld),
x.position.applyMatrix4(p),
o.identity(),
s.copy(v.matrixWorld),
s.premultiply(p),
o.extractRotation(s),
x.halfWidth.set(v.width*.5,
0,
0),
x.halfHeight.set(0,
v.height*.5,
0),
x.halfWidth.applyMatrix4(o),
x.halfHeight.applyMatrix4(o),
_++
}
else if(v.isPointLight){
const x=i.point[h];
x.position.setFromMatrixPosition(v.matrixWorld),
x.position.applyMatrix4(p),
h++
}
else if(v.isHemisphereLight){
const x=i.hemi[g];
x.direction.setFromMatrixPosition(v.matrixWorld),
x.direction.transformDirection(p),
g++
}

}

}
return{
setup:a,
setupView:l,
state:i
}

}
function P_(t){
const e=new OI(t),
n=[],
i=[];
function r(d){
c.camera=d,
n.length=0,
i.length=0
}
function s(d){
n.push(d)
}
function o(d){
i.push(d)
}
function a(){
e.setup(n)
}
function l(d){
e.setupView(n,
d)
}
const c={
lightsArray:n,
shadowsArray:i,
camera:null,
lights:e,
transmissionRenderTarget:{

}

}
;
return{
init:r,
state:c,
setupLights:a,
setupLightsView:l,
pushLight:s,
pushShadow:o
}

}
function FI(t){
let e=new WeakMap;
function n(r,
s=0){
const o=e.get(r);
let a;
return o===void 0?(a=new P_(t),
e.set(r,
[a])):s>=o.length?(a=new P_(t),
o.push(a)):a=o[s],
a
}
function i(){
e=new WeakMap
}
return{
get:n,
dispose:i
}

}
const kI=`void main() {

	gl_Position = vec4( position,
 1.0 );


}
`,
BI=`uniform sampler2D shadow_pass;

uniform vec2 resolution;

uniform float radius;

#include <packing>
void main() {

	const float samples = float( VSM_SAMPLES );

	float mean = 0.0;

	float squared_mean = 0.0;

	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );

	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;

	for ( float i = 0.0;
 i < samples;
 i ++ ) {

		float uvOffset = uvStart + i * uvStride;

		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass,
 ( gl_FragCoord.xy + vec2( uvOffset,
 0.0 ) * radius ) / resolution ) );

			mean += distribution.x;

			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass,
 ( gl_FragCoord.xy + vec2( 0.0,
 uvOffset ) * radius ) / resolution ) );

			mean += depth;

			squared_mean += depth * depth;

		#endif
	
}

	mean = mean / samples;

	squared_mean = squared_mean / samples;

	float std_dev = sqrt( squared_mean - mean * mean );

	gl_FragColor = pack2HalfToRGBA( vec2( mean,
 std_dev ) );


}
`;
function zI(t,
e,
n){
let i=new sE;
const r=new Ve,
s=new Ve,
o=new Pt,
a=new cP({
depthPacking:sR
}
),
l=new uP,
c={

}
,
d=n.maxTextureSize,
f={
[Wr]:un,
[un]:Wr,
[Hi]:Hi
}
,
h=new tr({
defines:{
VSM_SAMPLES:8
}
,
uniforms:{
shadow_pass:{
value:null
}
,
resolution:{
value:new Ve
}
,
radius:{
value:4
}

}
,
vertexShader:kI,
fragmentShader:BI
}
),
m=h.clone();
m.defines.HORIZONTAL_PASS=1;
const _=new Nn;
_.setAttribute("position",
new In(new Float32Array([-1,
-1,
.5,
3,
-1,
.5,
-1,
3,
.5]),
3));
const g=new Qt(_,
h),
p=this;
this.enabled=!1,
this.autoUpdate=!0,
this.needsUpdate=!1,
this.type=kS;
let u=this.type;
this.render=function(A,
T,
C){
if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;
const w=t.getRenderTarget(),
S=t.getActiveCubeFace(),
R=t.getActiveMipmapLevel(),
N=t.state;
N.setBlending(Fr),
N.buffers.depth.getReversed()?N.buffers.color.setClear(0,
0,
0,
0):N.buffers.color.setClear(1,
1,
1,
1),
N.buffers.depth.setTest(!0),
N.setScissorTest(!1);
const k=u!==ki&&this.type===ki,
U=u===ki&&this.type!==ki;
for(let W=0,
H=A.length;
W<H;
W++){
const Y=A[W],
D=Y.shadow;
if(D===void 0){
console.warn("THREE.WebGLShadowMap:",
Y,
"has no shadow.");
continue
}
if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;
r.copy(D.mapSize);
const G=D.getFrameExtents();
if(r.multiply(G),
s.copy(D.mapSize),
(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/G.x),
r.x=s.x*G.x,
D.mapSize.x=s.x),
r.y>d&&(s.y=Math.floor(d/G.y),
r.y=s.y*G.y,
D.mapSize.y=s.y)),
D.map===null||k===!0||U===!0){
const te=this.type!==ki?{
minFilter:li,
magFilter:li
}
:{

}
;
D.map!==null&&D.map.dispose(),
D.map=new bs(r.x,
r.y,
te),
D.map.texture.name=Y.name+".shadowMap",
D.camera.updateProjectionMatrix()
}
t.setRenderTarget(D.map),
t.clear();
const $=D.getViewportCount();
for(let te=0;
te<$;
te++){
const ge=D.getViewport(te);
o.set(s.x*ge.x,
s.y*ge.y,
s.x*ge.z,
s.y*ge.w),
N.viewport(o),
D.updateMatrices(Y,
te),
i=D.getFrustum(),
x(T,
C,
D.camera,
Y,
this.type)
}
D.isPointLightShadow!==!0&&this.type===ki&&y(D,
C),
D.needsUpdate=!1
}
u=this.type,
p.needsUpdate=!1,
t.setRenderTarget(w,
S,
R)
}
;
function y(A,
T){
const C=e.update(g);
h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,
m.defines.VSM_SAMPLES=A.blurSamples,
h.needsUpdate=!0,
m.needsUpdate=!0),
A.mapPass===null&&(A.mapPass=new bs(r.x,
r.y)),
h.uniforms.shadow_pass.value=A.map.texture,
h.uniforms.resolution.value=A.mapSize,
h.uniforms.radius.value=A.radius,
t.setRenderTarget(A.mapPass),
t.clear(),
t.renderBufferDirect(T,
null,
C,
h,
g,
null),
m.uniforms.shadow_pass.value=A.mapPass.texture,
m.uniforms.resolution.value=A.mapSize,
m.uniforms.radius.value=A.radius,
t.setRenderTarget(A.map),
t.clear(),
t.renderBufferDirect(T,
null,
C,
m,
g,
null)
}
function v(A,
T,
C,
w){
let S=null;
const R=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;
if(R!==void 0)S=R;
else if(S=C.isPointLight===!0?l:a,
t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){
const N=S.uuid,
k=T.uuid;
let U=c[N];
U===void 0&&(U={

}
,
c[N]=U);
let W=U[k];
W===void 0&&(W=S.clone(),
U[k]=W,
T.addEventListener("dispose",
E)),
S=W
}
if(S.visible=T.visible,
S.wireframe=T.wireframe,
w===ki?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],
S.alphaMap=T.alphaMap,
S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,
S.map=T.map,
S.clipShadows=T.clipShadows,
S.clippingPlanes=T.clippingPlanes,
S.clipIntersection=T.clipIntersection,
S.displacementMap=T.displacementMap,
S.displacementScale=T.displacementScale,
S.displacementBias=T.displacementBias,
S.wireframeLinewidth=T.wireframeLinewidth,
S.linewidth=T.linewidth,
C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){
const N=t.properties.get(S);
N.light=C
}
return S
}
function x(A,
T,
C,
w,
S){
if(A.visible===!1)return;
if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ki)&&(!A.frustumCulled||i.intersectsObject(A))){
A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,
A.matrixWorld);
const k=e.update(A),
U=A.material;
if(Array.isArray(U)){
const W=k.groups;
for(let H=0,
Y=W.length;
H<Y;
H++){
const D=W[H],
G=U[D.materialIndex];
if(G&&G.visible){
const $=v(A,
G,
w,
S);
A.onBeforeShadow(t,
A,
T,
C,
k,
$,
D),
t.renderBufferDirect(C,
null,
k,
$,
A,
D),
A.onAfterShadow(t,
A,
T,
C,
k,
$,
D)
}

}

}
else if(U.visible){
const W=v(A,
U,
w,
S);
A.onBeforeShadow(t,
A,
T,
C,
k,
W,
null),
t.renderBufferDirect(C,
null,
k,
W,
A,
null),
A.onAfterShadow(t,
A,
T,
C,
k,
W,
null)
}

}
const N=A.children;
for(let k=0,
U=N.length;
k<U;
k++)x(N[k],
T,
C,
w,
S)
}
function E(A){
A.target.removeEventListener("dispose",
E);
for(const C in c){
const w=c[C],
S=A.target.uuid;
S in w&&(w[S].dispose(),
delete w[S])
}

}

}
const HI={
[xh]:Sh,
[Eh]:Th,
[Mh]:Ah,
[Wo]:wh,
[Sh]:xh,
[Th]:Eh,
[Ah]:Mh,
[wh]:Wo
}
;
function VI(t,
e){
function n(){
let O=!1;
const le=new Pt;
let de=null;
const xe=new Pt(0,
0,
0,
0);
return{
setMask:function(re){
de!==re&&!O&&(t.colorMask(re,
re,
re,
re),
de=re)
}
,
setLocked:function(re){
O=re
}
,
setClear:function(re,
ee,
Ee,
Fe,
dt){
dt===!0&&(re*=Fe,
ee*=Fe,
Ee*=Fe),
le.set(re,
ee,
Ee,
Fe),
xe.equals(le)===!1&&(t.clearColor(re,
ee,
Ee,
Fe),
xe.copy(le))
}
,
reset:function(){
O=!1,
de=null,
xe.set(-1,
0,
0,
0)
}

}

}
function i(){
let O=!1,
le=!1,
de=null,
xe=null,
re=null;
return{
setReversed:function(ee){
if(le!==ee){
const Ee=e.get("EXT_clip_control");
ee?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,
Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,
Ee.NEGATIVE_ONE_TO_ONE_EXT),
le=ee;
const Fe=re;
re=null,
this.setClear(Fe)
}

}
,
getReversed:function(){
return le
}
,
setTest:function(ee){
ee?oe(t.DEPTH_TEST):Pe(t.DEPTH_TEST)
}
,
setMask:function(ee){
de!==ee&&!O&&(t.depthMask(ee),
de=ee)
}
,
setFunc:function(ee){
if(le&&(ee=HI[ee]),
xe!==ee){
switch(ee){
case xh:t.depthFunc(t.NEVER);
break;
case Sh:t.depthFunc(t.ALWAYS);
break;
case Eh:t.depthFunc(t.LESS);
break;
case Wo:t.depthFunc(t.LEQUAL);
break;
case Mh:t.depthFunc(t.EQUAL);
break;
case wh:t.depthFunc(t.GEQUAL);
break;
case Th:t.depthFunc(t.GREATER);
break;
case Ah:t.depthFunc(t.NOTEQUAL);
break;
default:t.depthFunc(t.LEQUAL)
}
xe=ee
}

}
,
setLocked:function(ee){
O=ee
}
,
setClear:function(ee){
re!==ee&&(le&&(ee=1-ee),
t.clearDepth(ee),
re=ee)
}
,
reset:function(){
O=!1,
de=null,
xe=null,
re=null,
le=!1
}

}

}
function r(){
let O=!1,
le=null,
de=null,
xe=null,
re=null,
ee=null,
Ee=null,
Fe=null,
dt=null;
return{
setTest:function(nt){
O||(nt?oe(t.STENCIL_TEST):Pe(t.STENCIL_TEST))
}
,
setMask:function(nt){
le!==nt&&!O&&(t.stencilMask(nt),
le=nt)
}
,
setFunc:function(nt,
Pi,
pi){
(de!==nt||xe!==Pi||re!==pi)&&(t.stencilFunc(nt,
Pi,
pi),
de=nt,
xe=Pi,
re=pi)
}
,
setOp:function(nt,
Pi,
pi){
(ee!==nt||Ee!==Pi||Fe!==pi)&&(t.stencilOp(nt,
Pi,
pi),
ee=nt,
Ee=Pi,
Fe=pi)
}
,
setLocked:function(nt){
O=nt
}
,
setClear:function(nt){
dt!==nt&&(t.clearStencil(nt),
dt=nt)
}
,
reset:function(){
O=!1,
le=null,
de=null,
xe=null,
re=null,
ee=null,
Ee=null,
Fe=null,
dt=null
}

}

}
const s=new n,
o=new i,
a=new r,
l=new WeakMap,
c=new WeakMap;
let d={

}
,
f={

}
,
h=new WeakMap,
m=[],
_=null,
g=!1,
p=null,
u=null,
y=null,
v=null,
x=null,
E=null,
A=null,
T=new tt(0,
0,
0),
C=0,
w=!1,
S=null,
R=null,
N=null,
k=null,
U=null;
const W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
let H=!1,
Y=0;
const D=t.getParameter(t.VERSION);
D.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(D)[1]),
H=Y>=1):D.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),
H=Y>=2);
let G=null,
$={

}
;
const te=t.getParameter(t.SCISSOR_BOX),
ge=t.getParameter(t.VIEWPORT),
Xe=new Pt().fromArray(te),
ke=new Pt().fromArray(ge);
function K(O,
le,
de,
xe){
const re=new Uint8Array(4),
ee=t.createTexture();
t.bindTexture(O,
ee),
t.texParameteri(O,
t.TEXTURE_MIN_FILTER,
t.NEAREST),
t.texParameteri(O,
t.TEXTURE_MAG_FILTER,
t.NEAREST);
for(let Ee=0;
Ee<de;
Ee++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(le,
0,
t.RGBA,
1,
1,
xe,
0,
t.RGBA,
t.UNSIGNED_BYTE,
re):t.texImage2D(le+Ee,
0,
t.RGBA,
1,
1,
0,
t.RGBA,
t.UNSIGNED_BYTE,
re);
return ee
}
const ce={

}
;
ce[t.TEXTURE_2D]=K(t.TEXTURE_2D,
t.TEXTURE_2D,
1),
ce[t.TEXTURE_CUBE_MAP]=K(t.TEXTURE_CUBE_MAP,
t.TEXTURE_CUBE_MAP_POSITIVE_X,
6),
ce[t.TEXTURE_2D_ARRAY]=K(t.TEXTURE_2D_ARRAY,
t.TEXTURE_2D_ARRAY,
1,
1),
ce[t.TEXTURE_3D]=K(t.TEXTURE_3D,
t.TEXTURE_3D,
1,
1),
s.setClear(0,
0,
0,
1),
o.setClear(1),
a.setClear(0),
oe(t.DEPTH_TEST),
o.setFunc(Wo),
Ze(!1),
Ae(Cv),
oe(t.CULL_FACE),
rt(Fr);
function oe(O){
d[O]!==!0&&(t.enable(O),
d[O]=!0)
}
function Pe(O){
d[O]!==!1&&(t.disable(O),
d[O]=!1)
}
function De(O,
le){
return f[O]!==le?(t.bindFramebuffer(O,
le),
f[O]=le,
O===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=le),
O===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=le),
!0):!1
}
function Oe(O,
le){
let de=m,
xe=!1;
if(O){
de=h.get(le),
de===void 0&&(de=[],
h.set(le,
de));
const re=O.textures;
if(de.length!==re.length||de[0]!==t.COLOR_ATTACHMENT0){
for(let ee=0,
Ee=re.length;
ee<Ee;
ee++)de[ee]=t.COLOR_ATTACHMENT0+ee;
de.length=re.length,
xe=!0
}

}
else de[0]!==t.BACK&&(de[0]=t.BACK,
xe=!0);
xe&&t.drawBuffers(de)
}
function vt(O){
return _!==O?(t.useProgram(O),
_=O,
!0):!1
}
const $e={
[ss]:t.FUNC_ADD,
[LC]:t.FUNC_SUBTRACT,
[IC]:t.FUNC_REVERSE_SUBTRACT
}
;
$e[NC]=t.MIN,
$e[UC]=t.MAX;
const L={
[OC]:t.ZERO,
[FC]:t.ONE,
[kC]:t.SRC_COLOR,
[_h]:t.SRC_ALPHA,
[WC]:t.SRC_ALPHA_SATURATE,
[VC]:t.DST_COLOR,
[zC]:t.DST_ALPHA,
[BC]:t.ONE_MINUS_SRC_COLOR,
[yh]:t.ONE_MINUS_SRC_ALPHA,
[GC]:t.ONE_MINUS_DST_COLOR,
[HC]:t.ONE_MINUS_DST_ALPHA,
[XC]:t.CONSTANT_COLOR,
[jC]:t.ONE_MINUS_CONSTANT_COLOR,
[YC]:t.CONSTANT_ALPHA,
[qC]:t.ONE_MINUS_CONSTANT_ALPHA
}
;
function rt(O,
le,
de,
xe,
re,
ee,
Ee,
Fe,
dt,
nt){
if(O===Fr){
g===!0&&(Pe(t.BLEND),
g=!1);
return
}
if(g===!1&&(oe(t.BLEND),
g=!0),
O!==DC){
if(O!==p||nt!==w){
if((u!==ss||x!==ss)&&(t.blendEquation(t.FUNC_ADD),
u=ss,
x=ss),
nt)switch(O){
case Eo:t.blendFuncSeparate(t.ONE,
t.ONE_MINUS_SRC_ALPHA,
t.ONE,
t.ONE_MINUS_SRC_ALPHA);
break;
case co:t.blendFunc(t.ONE,
t.ONE);
break;
case Rv:t.blendFuncSeparate(t.ZERO,
t.ONE_MINUS_SRC_COLOR,
t.ZERO,
t.ONE);
break;
case Pv:t.blendFuncSeparate(t.DST_COLOR,
t.ONE_MINUS_SRC_ALPHA,
t.ZERO,
t.ONE);
break;
default:console.error("THREE.WebGLState: Invalid blending: ",
O);
break
}
else switch(O){
case Eo:t.blendFuncSeparate(t.SRC_ALPHA,
t.ONE_MINUS_SRC_ALPHA,
t.ONE,
t.ONE_MINUS_SRC_ALPHA);
break;
case co:t.blendFuncSeparate(t.SRC_ALPHA,
t.ONE,
t.ONE,
t.ONE);
break;
case Rv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
break;
case Pv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
break;
default:console.error("THREE.WebGLState: Invalid blending: ",
O);
break
}
y=null,
v=null,
E=null,
A=null,
T.set(0,
0,
0),
C=0,
p=O,
w=nt
}
return
}
re=re||le,
ee=ee||de,
Ee=Ee||xe,
(le!==u||re!==x)&&(t.blendEquationSeparate($e[le],
$e[re]),
u=le,
x=re),
(de!==y||xe!==v||ee!==E||Ee!==A)&&(t.blendFuncSeparate(L[de],
L[xe],
L[ee],
L[Ee]),
y=de,
v=xe,
E=ee,
A=Ee),
(Fe.equals(T)===!1||dt!==C)&&(t.blendColor(Fe.r,
Fe.g,
Fe.b,
dt),
T.copy(Fe),
C=dt),
p=O,
w=!1
}
function Ce(O,
le){
O.side===Hi?Pe(t.CULL_FACE):oe(t.CULL_FACE);
let de=O.side===un;
le&&(de=!de),
Ze(de),
O.blending===Eo&&O.transparent===!1?rt(Fr):rt(O.blending,
O.blendEquation,
O.blendSrc,
O.blendDst,
O.blendEquationAlpha,
O.blendSrcAlpha,
O.blendDstAlpha,
O.blendColor,
O.blendAlpha,
O.premultipliedAlpha),
o.setFunc(O.depthFunc),
o.setTest(O.depthTest),
o.setMask(O.depthWrite),
s.setMask(O.colorWrite);
const xe=O.stencilWrite;
a.setTest(xe),
xe&&(a.setMask(O.stencilWriteMask),
a.setFunc(O.stencilFunc,
O.stencilRef,
O.stencilFuncMask),
a.setOp(O.stencilFail,
O.stencilZFail,
O.stencilZPass)),
ve(O.polygonOffset,
O.polygonOffsetFactor,
O.polygonOffsetUnits),
O.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):Pe(t.SAMPLE_ALPHA_TO_COVERAGE)
}
function Ze(O){
S!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),
S=O)
}
function Ae(O){
O!==CC?(oe(t.CULL_FACE),
O!==R&&(O===Cv?t.cullFace(t.BACK):O===RC?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Pe(t.CULL_FACE),
R=O
}
function ut(O){
O!==N&&(H&&t.lineWidth(O),
N=O)
}
function ve(O,
le,
de){
O?(oe(t.POLYGON_OFFSET_FILL),
(k!==le||U!==de)&&(t.polygonOffset(le,
de),
k=le,
U=de)):Pe(t.POLYGON_OFFSET_FILL)
}
function je(O){
O?oe(t.SCISSOR_TEST):Pe(t.SCISSOR_TEST)
}
function Bt(O){
O===void 0&&(O=t.TEXTURE0+W-1),
G!==O&&(t.activeTexture(O),
G=O)
}
function Ct(O,
le,
de){
de===void 0&&(G===null?de=t.TEXTURE0+W-1:de=G);
let xe=$[de];
xe===void 0&&(xe={
type:void 0,
texture:void 0
}
,
$[de]=xe),
(xe.type!==O||xe.texture!==le)&&(G!==de&&(t.activeTexture(de),
G=de),
t.bindTexture(O,
le||ce[O]),
xe.type=O,
xe.texture=le)
}
function P(){
const O=$[G];
O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,
null),
O.type=void 0,
O.texture=void 0)
}
function M(){
try{
t.compressedTexImage2D(...arguments)
}
catch(O){
console.error("THREE.WebGLState:",
O)
}

}
function V(){
try{
t.compressedTexImage3D(...arguments)
}
catch(O){
console.error("THREE.WebGLState:",
O)
}

}
function Q(){
try{
t.texSubImage2D(...arguments)
}
catch(O){
console.error("THREE.WebGLState:",
O)
}

}
function ne(){
try{
t.texSubImage3D(...arguments)
}
catch(O){
console.error("THREE.WebGLState:",
O)
}

}
function Z(){
try{
t.compressedTexSubImage2D(...arguments)
}
catch(O){
console.error("THREE.WebGLState:",
O)
}

}
function be(){
try{
t.compressedTexSubImage3D(...arguments)
}
catch(O){
console.error("THREE.WebGLState:",
O)
}

}
function ue(){
try{
t.texStorage2D(...arguments)
}
catch(O){
console.error("THREE.WebGLState:",
O)
}

}
function Me(){
try{
t.texStorage3D(...arguments)
}
catch(O){
console.error("THREE.WebGLState:",
O)
}

}
function we(){
try{
t.texImage2D(...arguments)
}
catch(O){
console.error("THREE.WebGLState:",
O)
}

}
function ae(){
try{
t.texImage3D(...arguments)
}
catch(O){
console.error("THREE.WebGLState:",
O)
}

}
function me(O){
Xe.equals(O)===!1&&(t.scissor(O.x,
O.y,
O.z,
O.w),
Xe.copy(O))
}
function Ne(O){
ke.equals(O)===!1&&(t.viewport(O.x,
O.y,
O.z,
O.w),
ke.copy(O))
}
function Te(O,
le){
let de=c.get(le);
de===void 0&&(de=new WeakMap,
c.set(le,
de));
let xe=de.get(O);
xe===void 0&&(xe=t.getUniformBlockIndex(le,
O.name),
de.set(O,
xe))
}
function he(O,
le){
const xe=c.get(le).get(O);
l.get(le)!==xe&&(t.uniformBlockBinding(le,
xe,
O.__bindingPointIndex),
l.set(le,
xe))
}
function Be(){
t.disable(t.BLEND),
t.disable(t.CULL_FACE),
t.disable(t.DEPTH_TEST),
t.disable(t.POLYGON_OFFSET_FILL),
t.disable(t.SCISSOR_TEST),
t.disable(t.STENCIL_TEST),
t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),
t.blendEquation(t.FUNC_ADD),
t.blendFunc(t.ONE,
t.ZERO),
t.blendFuncSeparate(t.ONE,
t.ZERO,
t.ONE,
t.ZERO),
t.blendColor(0,
0,
0,
0),
t.colorMask(!0,
!0,
!0,
!0),
t.clearColor(0,
0,
0,
0),
t.depthMask(!0),
t.depthFunc(t.LESS),
o.setReversed(!1),
t.clearDepth(1),
t.stencilMask(4294967295),
t.stencilFunc(t.ALWAYS,
0,
4294967295),
t.stencilOp(t.KEEP,
t.KEEP,
t.KEEP),
t.clearStencil(0),
t.cullFace(t.BACK),
t.frontFace(t.CCW),
t.polygonOffset(0,
0),
t.activeTexture(t.TEXTURE0),
t.bindFramebuffer(t.FRAMEBUFFER,
null),
t.bindFramebuffer(t.DRAW_FRAMEBUFFER,
null),
t.bindFramebuffer(t.READ_FRAMEBUFFER,
null),
t.useProgram(null),
t.lineWidth(1),
t.scissor(0,
0,
t.canvas.width,
t.canvas.height),
t.viewport(0,
0,
t.canvas.width,
t.canvas.height),
d={

}
,
G=null,
$={

}
,
f={

}
,
h=new WeakMap,
m=[],
_=null,
g=!1,
p=null,
u=null,
y=null,
v=null,
x=null,
E=null,
A=null,
T=new tt(0,
0,
0),
C=0,
w=!1,
S=null,
R=null,
N=null,
k=null,
U=null,
Xe.set(0,
0,
t.canvas.width,
t.canvas.height),
ke.set(0,
0,
t.canvas.width,
t.canvas.height),
s.reset(),
o.reset(),
a.reset()
}
return{
buffers:{
color:s,
depth:o,
stencil:a
}
,
enable:oe,
disable:Pe,
bindFramebuffer:De,
drawBuffers:Oe,
useProgram:vt,
setBlending:rt,
setMaterial:Ce,
setFlipSided:Ze,
setCullFace:Ae,
setLineWidth:ut,
setPolygonOffset:ve,
setScissorTest:je,
activeTexture:Bt,
bindTexture:Ct,
unbindTexture:P,
compressedTexImage2D:M,
compressedTexImage3D:V,
texImage2D:we,
texImage3D:ae,
updateUBOMapping:Te,
uniformBlockBinding:he,
texStorage2D:ue,
texStorage3D:Me,
texSubImage2D:Q,
texSubImage3D:ne,
compressedTexSubImage2D:Z,
compressedTexSubImage3D:be,
scissor:me,
viewport:Ne,
reset:Be
}

}
function GI(t,
e,
n,
i,
r,
s,
o){
const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,
l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),
c=new Ve,
d=new WeakMap;
let f;
const h=new WeakMap;
let m=!1;
try{
m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,
1).getContext("2d")!==null
}
catch{

}
function _(P,
M){
return m?new OffscreenCanvas(P,
M):_u("canvas")
}
function g(P,
M,
V){
let Q=1;
const ne=Ct(P);
if((ne.width>V||ne.height>V)&&(Q=V/Math.max(ne.width,
ne.height)),
Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){
const Z=Math.floor(Q*ne.width),
be=Math.floor(Q*ne.height);
f===void 0&&(f=_(Z,
be));
const ue=M?_(Z,
be):f;
return ue.width=Z,
ue.height=be,
ue.getContext("2d").drawImage(P,
0,
0,
Z,
be),
console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Z+"x"+be+")."),
ue
}
else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),
P;
return P
}
function p(P){
return P.generateMipmaps
}
function u(P){
t.generateMipmap(P)
}
function y(P){
return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D
}
function v(P,
M,
V,
Q,
ne=!1){
if(P!==null){
if(t[P]!==void 0)return t[P];
console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")
}
let Z=M;
if(M===t.RED&&(V===t.FLOAT&&(Z=t.R32F),
V===t.HALF_FLOAT&&(Z=t.R16F),
V===t.UNSIGNED_BYTE&&(Z=t.R8)),
M===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(Z=t.R8UI),
V===t.UNSIGNED_SHORT&&(Z=t.R16UI),
V===t.UNSIGNED_INT&&(Z=t.R32UI),
V===t.BYTE&&(Z=t.R8I),
V===t.SHORT&&(Z=t.R16I),
V===t.INT&&(Z=t.R32I)),
M===t.RG&&(V===t.FLOAT&&(Z=t.RG32F),
V===t.HALF_FLOAT&&(Z=t.RG16F),
V===t.UNSIGNED_BYTE&&(Z=t.RG8)),
M===t.RG_INTEGER&&(V===t.UNSIGNED_BYTE&&(Z=t.RG8UI),
V===t.UNSIGNED_SHORT&&(Z=t.RG16UI),
V===t.UNSIGNED_INT&&(Z=t.RG32UI),
V===t.BYTE&&(Z=t.RG8I),
V===t.SHORT&&(Z=t.RG16I),
V===t.INT&&(Z=t.RG32I)),
M===t.RGB_INTEGER&&(V===t.UNSIGNED_BYTE&&(Z=t.RGB8UI),
V===t.UNSIGNED_SHORT&&(Z=t.RGB16UI),
V===t.UNSIGNED_INT&&(Z=t.RGB32UI),
V===t.BYTE&&(Z=t.RGB8I),
V===t.SHORT&&(Z=t.RGB16I),
V===t.INT&&(Z=t.RGB32I)),
M===t.RGBA_INTEGER&&(V===t.UNSIGNED_BYTE&&(Z=t.RGBA8UI),
V===t.UNSIGNED_SHORT&&(Z=t.RGBA16UI),
V===t.UNSIGNED_INT&&(Z=t.RGBA32UI),
V===t.BYTE&&(Z=t.RGBA8I),
V===t.SHORT&&(Z=t.RGBA16I),
V===t.INT&&(Z=t.RGBA32I)),
M===t.RGB&&V===t.UNSIGNED_INT_5_9_9_9_REV&&(Z=t.RGB9_E5),
M===t.RGBA){
const be=ne?gu:et.getTransfer(Q);
V===t.FLOAT&&(Z=t.RGBA32F),
V===t.HALF_FLOAT&&(Z=t.RGBA16F),
V===t.UNSIGNED_BYTE&&(Z=be===at?t.SRGB8_ALPHA8:t.RGBA8),
V===t.UNSIGNED_SHORT_4_4_4_4&&(Z=t.RGBA4),
V===t.UNSIGNED_SHORT_5_5_5_1&&(Z=t.RGB5_A1)
}
return(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)&&e.get("EXT_color_buffer_float"),
Z
}
function x(P,
M){
let V;
return P?M===null||M===Ts||M===al?V=t.DEPTH24_STENCIL8:M===Wi?V=t.DEPTH32F_STENCIL8:M===ol&&(V=t.DEPTH24_STENCIL8,
console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ts||M===al?V=t.DEPTH_COMPONENT24:M===Wi?V=t.DEPTH_COMPONENT32F:M===ol&&(V=t.DEPTH_COMPONENT16),
V
}
function E(P,
M){
return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==li&&P.minFilter!==Ei?Math.log2(Math.max(M.width,
M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1
}
function A(P){
const M=P.target;
M.removeEventListener("dispose",
A),
C(M),
M.isVideoTexture&&d.delete(M)
}
function T(P){
const M=P.target;
M.removeEventListener("dispose",
T),
S(M)
}
function C(P){
const M=i.get(P);
if(M.__webglInit===void 0)return;
const V=P.source,
Q=h.get(V);
if(Q){
const ne=Q[M.__cacheKey];
ne.usedTimes--,
ne.usedTimes===0&&w(P),
Object.keys(Q).length===0&&h.delete(V)
}
i.remove(P)
}
function w(P){
const M=i.get(P);
t.deleteTexture(M.__webglTexture);
const V=P.source,
Q=h.get(V);
delete Q[M.__cacheKey],
o.memory.textures--
}
function S(P){
const M=i.get(P);
if(P.depthTexture&&(P.depthTexture.dispose(),
i.remove(P.depthTexture)),
P.isWebGLCubeRenderTarget)for(let Q=0;
Q<6;
Q++){
if(Array.isArray(M.__webglFramebuffer[Q]))for(let ne=0;
ne<M.__webglFramebuffer[Q].length;
ne++)t.deleteFramebuffer(M.__webglFramebuffer[Q][ne]);
else t.deleteFramebuffer(M.__webglFramebuffer[Q]);
M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[Q])
}
else{
if(Array.isArray(M.__webglFramebuffer))for(let Q=0;
Q<M.__webglFramebuffer.length;
Q++)t.deleteFramebuffer(M.__webglFramebuffer[Q]);
else t.deleteFramebuffer(M.__webglFramebuffer);
if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),
M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),
M.__webglColorRenderbuffer)for(let Q=0;
Q<M.__webglColorRenderbuffer.length;
Q++)M.__webglColorRenderbuffer[Q]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);
M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)
}
const V=P.textures;
for(let Q=0,
ne=V.length;
Q<ne;
Q++){
const Z=i.get(V[Q]);
Z.__webglTexture&&(t.deleteTexture(Z.__webglTexture),
o.memory.textures--),
i.remove(V[Q])
}
i.remove(P)
}
let R=0;
function N(){
R=0
}
function k(){
const P=R;
return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),
R+=1,
P
}
function U(P){
const M=[];
return M.push(P.wrapS),
M.push(P.wrapT),
M.push(P.wrapR||0),
M.push(P.magFilter),
M.push(P.minFilter),
M.push(P.anisotropy),
M.push(P.internalFormat),
M.push(P.format),
M.push(P.type),
M.push(P.generateMipmaps),
M.push(P.premultiplyAlpha),
M.push(P.flipY),
M.push(P.unpackAlignment),
M.push(P.colorSpace),
M.join()
}
function W(P,
M){
const V=i.get(P);
if(P.isVideoTexture&&je(P),
P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){
const Q=P.image;
if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
else{
ce(V,
P,
M);
return
}

}
else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);
n.bindTexture(t.TEXTURE_2D,
V.__webglTexture,
t.TEXTURE0+M)
}
function H(P,
M){
const V=i.get(P);
if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){
ce(V,
P,
M);
return
}
n.bindTexture(t.TEXTURE_2D_ARRAY,
V.__webglTexture,
t.TEXTURE0+M)
}
function Y(P,
M){
const V=i.get(P);
if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){
ce(V,
P,
M);
return
}
n.bindTexture(t.TEXTURE_3D,
V.__webglTexture,
t.TEXTURE0+M)
}
function D(P,
M){
const V=i.get(P);
if(P.version>0&&V.__version!==P.version){
oe(V,
P,
M);
return
}
n.bindTexture(t.TEXTURE_CUBE_MAP,
V.__webglTexture,
t.TEXTURE0+M)
}
const G={
[Rh]:t.REPEAT,
[us]:t.CLAMP_TO_EDGE,
[Ph]:t.MIRRORED_REPEAT
}
,
$={
[li]:t.NEAREST,
[iR]:t.NEAREST_MIPMAP_NEAREST,
[ql]:t.NEAREST_MIPMAP_LINEAR,
[Ei]:t.LINEAR,
[Ud]:t.LINEAR_MIPMAP_NEAREST,
[ds]:t.LINEAR_MIPMAP_LINEAR
}
,
te={
[lR]:t.NEVER,
[pR]:t.ALWAYS,
[cR]:t.LESS,
[KS]:t.LEQUAL,
[uR]:t.EQUAL,
[hR]:t.GEQUAL,
[dR]:t.GREATER,
[fR]:t.NOTEQUAL
}
;
function ge(P,
M){
if(M.type===Wi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ei||M.magFilter===Ud||M.magFilter===ql||M.magFilter===ds||M.minFilter===Ei||M.minFilter===Ud||M.minFilter===ql||M.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),
t.texParameteri(P,
t.TEXTURE_WRAP_S,
G[M.wrapS]),
t.texParameteri(P,
t.TEXTURE_WRAP_T,
G[M.wrapT]),
(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,
t.TEXTURE_WRAP_R,
G[M.wrapR]),
t.texParameteri(P,
t.TEXTURE_MAG_FILTER,
$[M.magFilter]),
t.texParameteri(P,
t.TEXTURE_MIN_FILTER,
$[M.minFilter]),
M.compareFunction&&(t.texParameteri(P,
t.TEXTURE_COMPARE_MODE,
t.COMPARE_REF_TO_TEXTURE),
t.texParameteri(P,
t.TEXTURE_COMPARE_FUNC,
te[M.compareFunction])),
e.has("EXT_texture_filter_anisotropic")===!0){
if(M.magFilter===li||M.minFilter!==ql&&M.minFilter!==ds||M.type===Wi&&e.has("OES_texture_float_linear")===!1)return;
if(M.anisotropy>1||i.get(M).__currentAnisotropy){
const V=e.get("EXT_texture_filter_anisotropic");
t.texParameterf(P,
V.TEXTURE_MAX_ANISOTROPY_EXT,
Math.min(M.anisotropy,
r.getMaxAnisotropy())),
i.get(M).__currentAnisotropy=M.anisotropy
}

}

}
function Xe(P,
M){
let V=!1;
P.__webglInit===void 0&&(P.__webglInit=!0,
M.addEventListener("dispose",
A));
const Q=M.source;
let ne=h.get(Q);
ne===void 0&&(ne={

}
,
h.set(Q,
ne));
const Z=U(M);
if(Z!==P.__cacheKey){
ne[Z]===void 0&&(ne[Z]={
texture:t.createTexture(),
usedTimes:0
}
,
o.memory.textures++,
V=!0),
ne[Z].usedTimes++;
const be=ne[P.__cacheKey];
be!==void 0&&(ne[P.__cacheKey].usedTimes--,
be.usedTimes===0&&w(M)),
P.__cacheKey=Z,
P.__webglTexture=ne[Z].texture
}
return V
}
function ke(P,
M,
V){
return Math.floor(Math.floor(P/V)/M)
}
function K(P,
M,
V,
Q){
const Z=P.updateRanges;
if(Z.length===0)n.texSubImage2D(t.TEXTURE_2D,
0,
0,
0,
M.width,
M.height,
V,
Q,
M.data);
else{
Z.sort((ae,
me)=>ae.start-me.start);
let be=0;
for(let ae=1;
ae<Z.length;
ae++){
const me=Z[be],
Ne=Z[ae],
Te=me.start+me.count,
he=ke(Ne.start,
M.width,
4),
Be=ke(me.start,
M.width,
4);
Ne.start<=Te+1&&he===Be&&ke(Ne.start+Ne.count-1,
M.width,
4)===he?me.count=Math.max(me.count,
Ne.start+Ne.count-me.start):(++be,
Z[be]=Ne)
}
Z.length=be+1;
const ue=t.getParameter(t.UNPACK_ROW_LENGTH),
Me=t.getParameter(t.UNPACK_SKIP_PIXELS),
we=t.getParameter(t.UNPACK_SKIP_ROWS);
t.pixelStorei(t.UNPACK_ROW_LENGTH,
M.width);
for(let ae=0,
me=Z.length;
ae<me;
ae++){
const Ne=Z[ae],
Te=Math.floor(Ne.start/4),
he=Math.ceil(Ne.count/4),
Be=Te%M.width,
O=Math.floor(Te/M.width),
le=he,
de=1;
t.pixelStorei(t.UNPACK_SKIP_PIXELS,
Be),
t.pixelStorei(t.UNPACK_SKIP_ROWS,
O),
n.texSubImage2D(t.TEXTURE_2D,
0,
Be,
O,
le,
de,
V,
Q,
M.data)
}
P.clearUpdateRanges(),
t.pixelStorei(t.UNPACK_ROW_LENGTH,
ue),
t.pixelStorei(t.UNPACK_SKIP_PIXELS,
Me),
t.pixelStorei(t.UNPACK_SKIP_ROWS,
we)
}

}
function ce(P,
M,
V){
let Q=t.TEXTURE_2D;
(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=t.TEXTURE_2D_ARRAY),
M.isData3DTexture&&(Q=t.TEXTURE_3D);
const ne=Xe(P,
M),
Z=M.source;
n.bindTexture(Q,
P.__webglTexture,
t.TEXTURE0+V);
const be=i.get(Z);
if(Z.version!==be.__version||ne===!0){
n.activeTexture(t.TEXTURE0+V);
const ue=et.getPrimaries(et.workingColorSpace),
Me=M.colorSpace===xr?null:et.getPrimaries(M.colorSpace),
we=M.colorSpace===xr||ue===Me?t.NONE:t.BROWSER_DEFAULT_WEBGL;
t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,
M.flipY),
t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
M.premultiplyAlpha),
t.pixelStorei(t.UNPACK_ALIGNMENT,
M.unpackAlignment),
t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,
we);
let ae=g(M.image,
!1,
r.maxTextureSize);
ae=Bt(M,
ae);
const me=s.convert(M.format,
M.colorSpace),
Ne=s.convert(M.type);
let Te=v(M.internalFormat,
me,
Ne,
M.colorSpace,
M.isVideoTexture);
ge(Q,
M);
let he;
const Be=M.mipmaps,
O=M.isVideoTexture!==!0,
le=be.__version===void 0||ne===!0,
de=Z.dataReady,
xe=E(M,
ae);
if(M.isDepthTexture)Te=x(M.format===cl,
M.type),
le&&(O?n.texStorage2D(t.TEXTURE_2D,
1,
Te,
ae.width,
ae.height):n.texImage2D(t.TEXTURE_2D,
0,
Te,
ae.width,
ae.height,
0,
me,
Ne,
null));
else if(M.isDataTexture)if(Be.length>0){
O&&le&&n.texStorage2D(t.TEXTURE_2D,
xe,
Te,
Be[0].width,
Be[0].height);
for(let re=0,
ee=Be.length;
re<ee;
re++)he=Be[re],
O?de&&n.texSubImage2D(t.TEXTURE_2D,
re,
0,
0,
he.width,
he.height,
me,
Ne,
he.data):n.texImage2D(t.TEXTURE_2D,
re,
Te,
he.width,
he.height,
0,
me,
Ne,
he.data);
M.generateMipmaps=!1
}
else O?(le&&n.texStorage2D(t.TEXTURE_2D,
xe,
Te,
ae.width,
ae.height),
de&&K(M,
ae,
me,
Ne)):n.texImage2D(t.TEXTURE_2D,
0,
Te,
ae.width,
ae.height,
0,
me,
Ne,
ae.data);
else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){
O&&le&&n.texStorage3D(t.TEXTURE_2D_ARRAY,
xe,
Te,
Be[0].width,
Be[0].height,
ae.depth);
for(let re=0,
ee=Be.length;
re<ee;
re++)if(he=Be[re],
M.format!==si)if(me!==null)if(O){
if(de)if(M.layerUpdates.size>0){
const Ee=o_(he.width,
he.height,
M.format,
M.type);
for(const Fe of M.layerUpdates){
const dt=he.data.subarray(Fe*Ee/he.data.BYTES_PER_ELEMENT,
(Fe+1)*Ee/he.data.BYTES_PER_ELEMENT);
n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,
re,
0,
0,
Fe,
he.width,
he.height,
1,
me,
dt)
}
M.clearLayerUpdates()
}
else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,
re,
0,
0,
0,
he.width,
he.height,
ae.depth,
me,
he.data)
}
else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,
re,
Te,
he.width,
he.height,
ae.depth,
0,
he.data,
0,
0);
else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
else O?de&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,
re,
0,
0,
0,
he.width,
he.height,
ae.depth,
me,
Ne,
he.data):n.texImage3D(t.TEXTURE_2D_ARRAY,
re,
Te,
he.width,
he.height,
ae.depth,
0,
me,
Ne,
he.data)
}
else{
O&&le&&n.texStorage2D(t.TEXTURE_2D,
xe,
Te,
Be[0].width,
Be[0].height);
for(let re=0,
ee=Be.length;
re<ee;
re++)he=Be[re],
M.format!==si?me!==null?O?de&&n.compressedTexSubImage2D(t.TEXTURE_2D,
re,
0,
0,
he.width,
he.height,
me,
he.data):n.compressedTexImage2D(t.TEXTURE_2D,
re,
Te,
he.width,
he.height,
0,
he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?de&&n.texSubImage2D(t.TEXTURE_2D,
re,
0,
0,
he.width,
he.height,
me,
Ne,
he.data):n.texImage2D(t.TEXTURE_2D,
re,
Te,
he.width,
he.height,
0,
me,
Ne,
he.data)
}
else if(M.isDataArrayTexture)if(O){
if(le&&n.texStorage3D(t.TEXTURE_2D_ARRAY,
xe,
Te,
ae.width,
ae.height,
ae.depth),
de)if(M.layerUpdates.size>0){
const re=o_(ae.width,
ae.height,
M.format,
M.type);
for(const ee of M.layerUpdates){
const Ee=ae.data.subarray(ee*re/ae.data.BYTES_PER_ELEMENT,
(ee+1)*re/ae.data.BYTES_PER_ELEMENT);
n.texSubImage3D(t.TEXTURE_2D_ARRAY,
0,
0,
0,
ee,
ae.width,
ae.height,
1,
me,
Ne,
Ee)
}
M.clearLayerUpdates()
}
else n.texSubImage3D(t.TEXTURE_2D_ARRAY,
0,
0,
0,
0,
ae.width,
ae.height,
ae.depth,
me,
Ne,
ae.data)
}
else n.texImage3D(t.TEXTURE_2D_ARRAY,
0,
Te,
ae.width,
ae.height,
ae.depth,
0,
me,
Ne,
ae.data);
else if(M.isData3DTexture)O?(le&&n.texStorage3D(t.TEXTURE_3D,
xe,
Te,
ae.width,
ae.height,
ae.depth),
de&&n.texSubImage3D(t.TEXTURE_3D,
0,
0,
0,
0,
ae.width,
ae.height,
ae.depth,
me,
Ne,
ae.data)):n.texImage3D(t.TEXTURE_3D,
0,
Te,
ae.width,
ae.height,
ae.depth,
0,
me,
Ne,
ae.data);
else if(M.isFramebufferTexture){
if(le)if(O)n.texStorage2D(t.TEXTURE_2D,
xe,
Te,
ae.width,
ae.height);
else{
let re=ae.width,
ee=ae.height;
for(let Ee=0;
Ee<xe;
Ee++)n.texImage2D(t.TEXTURE_2D,
Ee,
Te,
re,
ee,
0,
me,
Ne,
null),
re>>=1,
ee>>=1
}

}
else if(Be.length>0){
if(O&&le){
const re=Ct(Be[0]);
n.texStorage2D(t.TEXTURE_2D,
xe,
Te,
re.width,
re.height)
}
for(let re=0,
ee=Be.length;
re<ee;
re++)he=Be[re],
O?de&&n.texSubImage2D(t.TEXTURE_2D,
re,
0,
0,
me,
Ne,
he):n.texImage2D(t.TEXTURE_2D,
re,
Te,
me,
Ne,
he);
M.generateMipmaps=!1
}
else if(O){
if(le){
const re=Ct(ae);
n.texStorage2D(t.TEXTURE_2D,
xe,
Te,
re.width,
re.height)
}
de&&n.texSubImage2D(t.TEXTURE_2D,
0,
0,
0,
me,
Ne,
ae)
}
else n.texImage2D(t.TEXTURE_2D,
0,
Te,
me,
Ne,
ae);
p(M)&&u(Q),
be.__version=Z.version,
M.onUpdate&&M.onUpdate(M)
}
P.__version=M.version
}
function oe(P,
M,
V){
if(M.image.length!==6)return;
const Q=Xe(P,
M),
ne=M.source;
n.bindTexture(t.TEXTURE_CUBE_MAP,
P.__webglTexture,
t.TEXTURE0+V);
const Z=i.get(ne);
if(ne.version!==Z.__version||Q===!0){
n.activeTexture(t.TEXTURE0+V);
const be=et.getPrimaries(et.workingColorSpace),
ue=M.colorSpace===xr?null:et.getPrimaries(M.colorSpace),
Me=M.colorSpace===xr||be===ue?t.NONE:t.BROWSER_DEFAULT_WEBGL;
t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,
M.flipY),
t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
M.premultiplyAlpha),
t.pixelStorei(t.UNPACK_ALIGNMENT,
M.unpackAlignment),
t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,
Me);
const we=M.isCompressedTexture||M.image[0].isCompressedTexture,
ae=M.image[0]&&M.image[0].isDataTexture,
me=[];
for(let ee=0;
ee<6;
ee++)!we&&!ae?me[ee]=g(M.image[ee],
!0,
r.maxCubemapSize):me[ee]=ae?M.image[ee].image:M.image[ee],
me[ee]=Bt(M,
me[ee]);
const Ne=me[0],
Te=s.convert(M.format,
M.colorSpace),
he=s.convert(M.type),
Be=v(M.internalFormat,
Te,
he,
M.colorSpace),
O=M.isVideoTexture!==!0,
le=Z.__version===void 0||Q===!0,
de=ne.dataReady;
let xe=E(M,
Ne);
ge(t.TEXTURE_CUBE_MAP,
M);
let re;
if(we){
O&&le&&n.texStorage2D(t.TEXTURE_CUBE_MAP,
xe,
Be,
Ne.width,
Ne.height);
for(let ee=0;
ee<6;
ee++){
re=me[ee].mipmaps;
for(let Ee=0;
Ee<re.length;
Ee++){
const Fe=re[Ee];
M.format!==si?Te!==null?O?de&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
Ee,
0,
0,
Fe.width,
Fe.height,
Te,
Fe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
Ee,
Be,
Fe.width,
Fe.height,
0,
Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
Ee,
0,
0,
Fe.width,
Fe.height,
Te,
he,
Fe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
Ee,
Be,
Fe.width,
Fe.height,
0,
Te,
he,
Fe.data)
}

}

}
else{
if(re=M.mipmaps,
O&&le){
re.length>0&&xe++;
const ee=Ct(me[0]);
n.texStorage2D(t.TEXTURE_CUBE_MAP,
xe,
Be,
ee.width,
ee.height)
}
for(let ee=0;
ee<6;
ee++)if(ae){
O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
0,
0,
0,
me[ee].width,
me[ee].height,
Te,
he,
me[ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
0,
Be,
me[ee].width,
me[ee].height,
0,
Te,
he,
me[ee].data);
for(let Ee=0;
Ee<re.length;
Ee++){
const dt=re[Ee].image[ee].image;
O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
Ee+1,
0,
0,
dt.width,
dt.height,
Te,
he,
dt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
Ee+1,
Be,
dt.width,
dt.height,
0,
Te,
he,
dt.data)
}

}
else{
O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
0,
0,
0,
Te,
he,
me[ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
0,
Be,
Te,
he,
me[ee]);
for(let Ee=0;
Ee<re.length;
Ee++){
const Fe=re[Ee];
O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
Ee+1,
0,
0,
Te,
he,
Fe.image[ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ee,
Ee+1,
Be,
Te,
he,
Fe.image[ee])
}

}

}
p(M)&&u(t.TEXTURE_CUBE_MAP),
Z.__version=ne.version,
M.onUpdate&&M.onUpdate(M)
}
P.__version=M.version
}
function Pe(P,
M,
V,
Q,
ne,
Z){
const be=s.convert(V.format,
V.colorSpace),
ue=s.convert(V.type),
Me=v(V.internalFormat,
be,
ue,
V.colorSpace),
we=i.get(M),
ae=i.get(V);
if(ae.__renderTarget=M,
!we.__hasExternalTextures){
const me=Math.max(1,
M.width>>Z),
Ne=Math.max(1,
M.height>>Z);
ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,
Z,
Me,
me,
Ne,
M.depth,
0,
be,
ue,
null):n.texImage2D(ne,
Z,
Me,
me,
Ne,
0,
be,
ue,
null)
}
n.bindFramebuffer(t.FRAMEBUFFER,
P),
ve(M)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,
Q,
ne,
ae.__webglTexture,
0,
ut(M)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,
Q,
ne,
ae.__webglTexture,
Z),
n.bindFramebuffer(t.FRAMEBUFFER,
null)
}
function De(P,
M,
V){
if(t.bindRenderbuffer(t.RENDERBUFFER,
P),
M.depthBuffer){
const Q=M.depthTexture,
ne=Q&&Q.isDepthTexture?Q.type:null,
Z=x(M.stencilBuffer,
ne),
be=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,
ue=ut(M);
ve(M)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,
ue,
Z,
M.width,
M.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,
ue,
Z,
M.width,
M.height):t.renderbufferStorage(t.RENDERBUFFER,
Z,
M.width,
M.height),
t.framebufferRenderbuffer(t.FRAMEBUFFER,
be,
t.RENDERBUFFER,
P)
}
else{
const Q=M.textures;
for(let ne=0;
ne<Q.length;
ne++){
const Z=Q[ne],
be=s.convert(Z.format,
Z.colorSpace),
ue=s.convert(Z.type),
Me=v(Z.internalFormat,
be,
ue,
Z.colorSpace),
we=ut(M);
V&&ve(M)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,
we,
Me,
M.width,
M.height):ve(M)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,
we,
Me,
M.width,
M.height):t.renderbufferStorage(t.RENDERBUFFER,
Me,
M.width,
M.height)
}

}
t.bindRenderbuffer(t.RENDERBUFFER,
null)
}
function Oe(P,
M){
if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");
if(n.bindFramebuffer(t.FRAMEBUFFER,
P),
!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
const Q=i.get(M.depthTexture);
Q.__renderTarget=M,
(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,
M.depthTexture.image.height=M.height,
M.depthTexture.needsUpdate=!0),
W(M.depthTexture,
0);
const ne=Q.__webglTexture,
Z=ut(M);
if(M.depthTexture.format===ll)ve(M)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,
t.DEPTH_ATTACHMENT,
t.TEXTURE_2D,
ne,
0,
Z):t.framebufferTexture2D(t.FRAMEBUFFER,
t.DEPTH_ATTACHMENT,
t.TEXTURE_2D,
ne,
0);
else if(M.depthTexture.format===cl)ve(M)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,
t.DEPTH_STENCIL_ATTACHMENT,
t.TEXTURE_2D,
ne,
0,
Z):t.framebufferTexture2D(t.FRAMEBUFFER,
t.DEPTH_STENCIL_ATTACHMENT,
t.TEXTURE_2D,
ne,
0);
else throw new Error("Unknown depthTexture format")
}
function vt(P){
const M=i.get(P),
V=P.isWebGLCubeRenderTarget===!0;
if(M.__boundDepthTexture!==P.depthTexture){
const Q=P.depthTexture;
if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),
Q){
const ne=()=>{
delete M.__boundDepthTexture,
delete M.__depthDisposeCallback,
Q.removeEventListener("dispose",
ne)
}
;
Q.addEventListener("dispose",
ne),
M.__depthDisposeCallback=ne
}
M.__boundDepthTexture=Q
}
if(P.depthTexture&&!M.__autoAllocateDepthBuffer){
if(V)throw new Error("target.depthTexture not supported in Cube render targets");
const Q=P.texture.mipmaps;
Q&&Q.length>0?Oe(M.__webglFramebuffer[0],
P):Oe(M.__webglFramebuffer,
P)
}
else if(V){
M.__webglDepthbuffer=[];
for(let Q=0;
Q<6;
Q++)if(n.bindFramebuffer(t.FRAMEBUFFER,
M.__webglFramebuffer[Q]),
M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=t.createRenderbuffer(),
De(M.__webglDepthbuffer[Q],
P,
!1);
else{
const ne=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,
Z=M.__webglDepthbuffer[Q];
t.bindRenderbuffer(t.RENDERBUFFER,
Z),
t.framebufferRenderbuffer(t.FRAMEBUFFER,
ne,
t.RENDERBUFFER,
Z)
}

}
else{
const Q=P.texture.mipmaps;
if(Q&&Q.length>0?n.bindFramebuffer(t.FRAMEBUFFER,
M.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,
M.__webglFramebuffer),
M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),
De(M.__webglDepthbuffer,
P,
!1);
else{
const ne=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,
Z=M.__webglDepthbuffer;
t.bindRenderbuffer(t.RENDERBUFFER,
Z),
t.framebufferRenderbuffer(t.FRAMEBUFFER,
ne,
t.RENDERBUFFER,
Z)
}

}
n.bindFramebuffer(t.FRAMEBUFFER,
null)
}
function $e(P,
M,
V){
const Q=i.get(P);
M!==void 0&&Pe(Q.__webglFramebuffer,
P,
P.texture,
t.COLOR_ATTACHMENT0,
t.TEXTURE_2D,
0),
V!==void 0&&vt(P)
}
function L(P){
const M=P.texture,
V=i.get(P),
Q=i.get(M);
P.addEventListener("dispose",
T);
const ne=P.textures,
Z=P.isWebGLCubeRenderTarget===!0,
be=ne.length>1;
if(be||(Q.__webglTexture===void 0&&(Q.__webglTexture=t.createTexture()),
Q.__version=M.version,
o.memory.textures++),
Z){
V.__webglFramebuffer=[];
for(let ue=0;
ue<6;
ue++)if(M.mipmaps&&M.mipmaps.length>0){
V.__webglFramebuffer[ue]=[];
for(let Me=0;
Me<M.mipmaps.length;
Me++)V.__webglFramebuffer[ue][Me]=t.createFramebuffer()
}
else V.__webglFramebuffer[ue]=t.createFramebuffer()
}
else{
if(M.mipmaps&&M.mipmaps.length>0){
V.__webglFramebuffer=[];
for(let ue=0;
ue<M.mipmaps.length;
ue++)V.__webglFramebuffer[ue]=t.createFramebuffer()
}
else V.__webglFramebuffer=t.createFramebuffer();
if(be)for(let ue=0,
Me=ne.length;
ue<Me;
ue++){
const we=i.get(ne[ue]);
we.__webglTexture===void 0&&(we.__webglTexture=t.createTexture(),
o.memory.textures++)
}
if(P.samples>0&&ve(P)===!1){
V.__webglMultisampledFramebuffer=t.createFramebuffer(),
V.__webglColorRenderbuffer=[],
n.bindFramebuffer(t.FRAMEBUFFER,
V.__webglMultisampledFramebuffer);
for(let ue=0;
ue<ne.length;
ue++){
const Me=ne[ue];
V.__webglColorRenderbuffer[ue]=t.createRenderbuffer(),
t.bindRenderbuffer(t.RENDERBUFFER,
V.__webglColorRenderbuffer[ue]);
const we=s.convert(Me.format,
Me.colorSpace),
ae=s.convert(Me.type),
me=v(Me.internalFormat,
we,
ae,
Me.colorSpace,
P.isXRRenderTarget===!0),
Ne=ut(P);
t.renderbufferStorageMultisample(t.RENDERBUFFER,
Ne,
me,
P.width,
P.height),
t.framebufferRenderbuffer(t.FRAMEBUFFER,
t.COLOR_ATTACHMENT0+ue,
t.RENDERBUFFER,
V.__webglColorRenderbuffer[ue])
}
t.bindRenderbuffer(t.RENDERBUFFER,
null),
P.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),
De(V.__webglDepthRenderbuffer,
P,
!0)),
n.bindFramebuffer(t.FRAMEBUFFER,
null)
}

}
if(Z){
n.bindTexture(t.TEXTURE_CUBE_MAP,
Q.__webglTexture),
ge(t.TEXTURE_CUBE_MAP,
M);
for(let ue=0;
ue<6;
ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let Me=0;
Me<M.mipmaps.length;
Me++)Pe(V.__webglFramebuffer[ue][Me],
P,
M,
t.COLOR_ATTACHMENT0,
t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,
Me);
else Pe(V.__webglFramebuffer[ue],
P,
M,
t.COLOR_ATTACHMENT0,
t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,
0);
p(M)&&u(t.TEXTURE_CUBE_MAP),
n.unbindTexture()
}
else if(be){
for(let ue=0,
Me=ne.length;
ue<Me;
ue++){
const we=ne[ue],
ae=i.get(we);
let me=t.TEXTURE_2D;
(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),
n.bindTexture(me,
ae.__webglTexture),
ge(me,
we),
Pe(V.__webglFramebuffer,
P,
we,
t.COLOR_ATTACHMENT0+ue,
me,
0),
p(we)&&u(me)
}
n.unbindTexture()
}
else{
let ue=t.TEXTURE_2D;
if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),
n.bindTexture(ue,
Q.__webglTexture),
ge(ue,
M),
M.mipmaps&&M.mipmaps.length>0)for(let Me=0;
Me<M.mipmaps.length;
Me++)Pe(V.__webglFramebuffer[Me],
P,
M,
t.COLOR_ATTACHMENT0,
ue,
Me);
else Pe(V.__webglFramebuffer,
P,
M,
t.COLOR_ATTACHMENT0,
ue,
0);
p(M)&&u(ue),
n.unbindTexture()
}
P.depthBuffer&&vt(P)
}
function rt(P){
const M=P.textures;
for(let V=0,
Q=M.length;
V<Q;
V++){
const ne=M[V];
if(p(ne)){
const Z=y(P),
be=i.get(ne).__webglTexture;
n.bindTexture(Z,
be),
u(Z),
n.unbindTexture()
}

}

}
const Ce=[],
Ze=[];
function Ae(P){
if(P.samples>0){
if(ve(P)===!1){
const M=P.textures,
V=P.width,
Q=P.height;
let ne=t.COLOR_BUFFER_BIT;
const Z=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,
be=i.get(P),
ue=M.length>1;
if(ue)for(let we=0;
we<M.length;
we++)n.bindFramebuffer(t.FRAMEBUFFER,
be.__webglMultisampledFramebuffer),
t.framebufferRenderbuffer(t.FRAMEBUFFER,
t.COLOR_ATTACHMENT0+we,
t.RENDERBUFFER,
null),
n.bindFramebuffer(t.FRAMEBUFFER,
be.__webglFramebuffer),
t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,
t.COLOR_ATTACHMENT0+we,
t.TEXTURE_2D,
null,
0);
n.bindFramebuffer(t.READ_FRAMEBUFFER,
be.__webglMultisampledFramebuffer);
const Me=P.texture.mipmaps;
Me&&Me.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,
be.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,
be.__webglFramebuffer);
for(let we=0;
we<M.length;
we++){
if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),
P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),
ue){
t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,
t.COLOR_ATTACHMENT0,
t.RENDERBUFFER,
be.__webglColorRenderbuffer[we]);
const ae=i.get(M[we]).__webglTexture;
t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,
t.COLOR_ATTACHMENT0,
t.TEXTURE_2D,
ae,
0)
}
t.blitFramebuffer(0,
0,
V,
Q,
0,
0,
V,
Q,
ne,
t.NEAREST),
l===!0&&(Ce.length=0,
Ze.length=0,
Ce.push(t.COLOR_ATTACHMENT0+we),
P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ce.push(Z),
Ze.push(Z),
t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,
Ze)),
t.invalidateFramebuffer(t.READ_FRAMEBUFFER,
Ce))
}
if(n.bindFramebuffer(t.READ_FRAMEBUFFER,
null),
n.bindFramebuffer(t.DRAW_FRAMEBUFFER,
null),
ue)for(let we=0;
we<M.length;
we++){
n.bindFramebuffer(t.FRAMEBUFFER,
be.__webglMultisampledFramebuffer),
t.framebufferRenderbuffer(t.FRAMEBUFFER,
t.COLOR_ATTACHMENT0+we,
t.RENDERBUFFER,
be.__webglColorRenderbuffer[we]);
const ae=i.get(M[we]).__webglTexture;
n.bindFramebuffer(t.FRAMEBUFFER,
be.__webglFramebuffer),
t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,
t.COLOR_ATTACHMENT0+we,
t.TEXTURE_2D,
ae,
0)
}
n.bindFramebuffer(t.DRAW_FRAMEBUFFER,
be.__webglMultisampledFramebuffer)
}
else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){
const M=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;
t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,
[M])
}

}

}
function ut(P){
return Math.min(r.maxSamples,
P.samples)
}
function ve(P){
const M=i.get(P);
return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1
}
function je(P){
const M=o.render.frame;
d.get(P)!==M&&(d.set(P,
M),
P.update())
}
function Bt(P,
M){
const V=P.colorSpace,
Q=P.format,
ne=P.type;
return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Yo&&V!==xr&&(et.getTransfer(V)===at?(Q!==si||ne!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",
V)),
M
}
function Ct(P){
return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,
c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,
c.height=P.displayHeight):(c.width=P.width,
c.height=P.height),
c
}
this.allocateTextureUnit=k,
this.resetTextureUnits=N,
this.setTexture2D=W,
this.setTexture2DArray=H,
this.setTexture3D=Y,
this.setTextureCube=D,
this.rebindTextures=$e,
this.setupRenderTarget=L,
this.updateRenderTargetMipmap=rt,
this.updateMultisampleRenderTarget=Ae,
this.setupDepthRenderbuffer=vt,
this.setupFrameBufferTexture=Pe,
this.useMultisampledRTT=ve
}
function WI(t,
e){
function n(i,
r=xr){
let s;
const o=et.getTransfer(r);
if(i===Ji)return t.UNSIGNED_BYTE;
if(i===Mm)return t.UNSIGNED_SHORT_4_4_4_4;
if(i===wm)return t.UNSIGNED_SHORT_5_5_5_1;
if(i===WS)return t.UNSIGNED_INT_5_9_9_9_REV;
if(i===VS)return t.BYTE;
if(i===GS)return t.SHORT;
if(i===ol)return t.UNSIGNED_SHORT;
if(i===Em)return t.INT;
if(i===Ts)return t.UNSIGNED_INT;
if(i===Wi)return t.FLOAT;
if(i===xl)return t.HALF_FLOAT;
if(i===XS)return t.ALPHA;
if(i===jS)return t.RGB;
if(i===si)return t.RGBA;
if(i===ll)return t.DEPTH_COMPONENT;
if(i===cl)return t.DEPTH_STENCIL;
if(i===YS)return t.RED;
if(i===Tm)return t.RED_INTEGER;
if(i===qS)return t.RG;
if(i===Am)return t.RG_INTEGER;
if(i===bm)return t.RGBA_INTEGER;
if(i===Uc||i===Oc||i===Fc||i===kc)if(o===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),
s!==null){
if(i===Uc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
if(i===Oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
if(i===Fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
if(i===kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT
}
else return null;
else if(s=e.get("WEBGL_compressed_texture_s3tc"),
s!==null){
if(i===Uc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
if(i===Oc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
if(i===Fc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
if(i===kc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT
}
else return null;
if(i===Dh||i===Lh||i===Ih||i===Nh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),
s!==null){
if(i===Dh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
if(i===Lh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
if(i===Ih)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
if(i===Nh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG
}
else return null;
if(i===Uh||i===Oh||i===Fh)if(s=e.get("WEBGL_compressed_texture_etc"),
s!==null){
if(i===Uh||i===Oh)return o===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;
if(i===Fh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC
}
else return null;
if(i===kh||i===Bh||i===zh||i===Hh||i===Vh||i===Gh||i===Wh||i===Xh||i===jh||i===Yh||i===qh||i===$h||i===Kh||i===Zh)if(s=e.get("WEBGL_compressed_texture_astc"),
s!==null){
if(i===kh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;
if(i===Bh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;
if(i===zh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;
if(i===Hh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;
if(i===Vh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;
if(i===Gh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;
if(i===Wh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;
if(i===Xh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;
if(i===jh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;
if(i===Yh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;
if(i===qh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;
if(i===$h)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;
if(i===Kh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;
if(i===Zh)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR
}
else return null;
if(i===Bc||i===Qh||i===Jh)if(s=e.get("EXT_texture_compression_bptc"),
s!==null){
if(i===Bc)return o===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
if(i===Qh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
if(i===Jh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT
}
else return null;
if(i===$S||i===ep||i===tp||i===np)if(s=e.get("EXT_texture_compression_rgtc"),
s!==null){
if(i===Bc)return s.COMPRESSED_RED_RGTC1_EXT;
if(i===ep)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
if(i===tp)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
if(i===np)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT
}
else return null;
return i===al?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null
}
return{
convert:n
}

}
class hE extends xn{
constructor(e=null){
super(),
this.sourceTexture=e,
this.isExternalTexture=!0
}

}
const XI=`
void main() {


	gl_Position = vec4( position,
 1.0 );



}
`,
jI=`
uniform sampler2DArray depthColor;

uniform float depthWidth;

uniform float depthHeight;


void main() {


	vec2 coord = vec2( gl_FragCoord.x / depthWidth,
 gl_FragCoord.y / depthHeight );


	if ( coord.x >= 1.0 ) {


		gl_FragDepth = texture( depthColor,
 vec3( coord.x - 1.0,
 coord.y,
 1 ) ).r;


	
}
 else {


		gl_FragDepth = texture( depthColor,
 vec3( coord.x,
 coord.y,
 0 ) ).r;


	
}



}
`;
class YI{
constructor(){
this.texture=null,
this.mesh=null,
this.depthNear=0,
this.depthFar=0
}
init(e,
n){
if(this.texture===null){
const i=new hE(e.texture);
(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,
this.depthFar=e.depthFar),
this.texture=i
}

}
getMesh(e){
if(this.texture!==null&&this.mesh===null){
const n=e.cameras[0].viewport,
i=new tr({
vertexShader:XI,
fragmentShader:jI,
uniforms:{
depthColor:{
value:this.texture
}
,
depthWidth:{
value:n.z
}
,
depthHeight:{
value:n.w
}

}

}
);
this.mesh=new Qt(new Ku(20,
20),
i)
}
return this.mesh
}
reset(){
this.texture=null,
this.mesh=null
}
getDepthTexture(){
return this.texture
}

}
class qI extends Ds{
constructor(e,
n){
super();
const i=this;
let r=null,
s=1,
o=null,
a="local-floor",
l=1,
c=null,
d=null,
f=null,
h=null,
m=null,
_=null;
const g=new YI,
p={

}
,
u=n.getContextAttributes();
let y=null,
v=null;
const x=[],
E=[],
A=new Ve;
let T=null;
const C=new Wn;
C.viewport=new Pt;
const w=new Wn;
w.viewport=new Pt;
const S=[C,
w],
R=new fP;
let N=null,
k=null;
this.cameraAutoUpdate=!0,
this.enabled=!1,
this.isPresenting=!1,
this.getController=function(K){
let ce=x[K];
return ce===void 0&&(ce=new nf,
x[K]=ce),
ce.getTargetRaySpace()
}
,
this.getControllerGrip=function(K){
let ce=x[K];
return ce===void 0&&(ce=new nf,
x[K]=ce),
ce.getGripSpace()
}
,
this.getHand=function(K){
let ce=x[K];
return ce===void 0&&(ce=new nf,
x[K]=ce),
ce.getHandSpace()
}
;
function U(K){
const ce=E.indexOf(K.inputSource);
if(ce===-1)return;
const oe=x[ce];
oe!==void 0&&(oe.update(K.inputSource,
K.frame,
c||o),
oe.dispatchEvent({
type:K.type,
data:K.inputSource
}
))
}
function W(){
r.removeEventListener("select",
U),
r.removeEventListener("selectstart",
U),
r.removeEventListener("selectend",
U),
r.removeEventListener("squeeze",
U),
r.removeEventListener("squeezestart",
U),
r.removeEventListener("squeezeend",
U),
r.removeEventListener("end",
W),
r.removeEventListener("inputsourceschange",
H);
for(let K=0;
K<x.length;
K++){
const ce=E[K];
ce!==null&&(E[K]=null,
x[K].disconnect(ce))
}
N=null,
k=null,
g.reset();
for(const K in p)delete p[K];
e.setRenderTarget(y),
m=null,
h=null,
f=null,
r=null,
v=null,
ke.stop(),
i.isPresenting=!1,
e.setPixelRatio(T),
e.setSize(A.width,
A.height,
!1),
i.dispatchEvent({
type:"sessionend"
}
)
}
this.setFramebufferScaleFactor=function(K){
s=K,
i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")
}
,
this.setReferenceSpaceType=function(K){
a=K,
i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")
}
,
this.getReferenceSpace=function(){
return c||o
}
,
this.setReferenceSpace=function(K){
c=K
}
,
this.getBaseLayer=function(){
return h!==null?h:m
}
,
this.getBinding=function(){
return f
}
,
this.getFrame=function(){
return _
}
,
this.getSession=function(){
return r
}
,
this.setSession=async function(K){
if(r=K,
r!==null){
if(y=e.getRenderTarget(),
r.addEventListener("select",
U),
r.addEventListener("selectstart",
U),
r.addEventListener("selectend",
U),
r.addEventListener("squeeze",
U),
r.addEventListener("squeezestart",
U),
r.addEventListener("squeezeend",
U),
r.addEventListener("end",
W),
r.addEventListener("inputsourceschange",
H),
u.xrCompatible!==!0&&await n.makeXRCompatible(),
T=e.getPixelRatio(),
e.getSize(A),
typeof XRWebGLBinding<"u"&&(f=new XRWebGLBinding(r,
n)),
f!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){
let oe=null,
Pe=null,
De=null;
u.depth&&(De=u.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,
oe=u.stencil?cl:ll,
Pe=u.stencil?al:Ts);
const Oe={
colorFormat:n.RGBA8,
depthFormat:De,
scaleFactor:s
}
;
h=f.createProjectionLayer(Oe),
r.updateRenderState({
layers:[h]
}
),
e.setPixelRatio(1),
e.setSize(h.textureWidth,
h.textureHeight,
!1),
v=new bs(h.textureWidth,
h.textureHeight,
{
format:si,
type:Ji,
depthTexture:new aE(h.textureWidth,
h.textureHeight,
Pe,
void 0,
void 0,
void 0,
void 0,
void 0,
void 0,
oe),
stencilBuffer:u.stencil,
colorSpace:e.outputColorSpace,
samples:u.antialias?4:0,
resolveDepthBuffer:h.ignoreDepthValues===!1,
resolveStencilBuffer:h.ignoreDepthValues===!1
}
)
}
else{
const oe={
antialias:u.antialias,
alpha:!0,
depth:u.depth,
stencil:u.stencil,
framebufferScaleFactor:s
}
;
m=new XRWebGLLayer(r,
n,
oe),
r.updateRenderState({
baseLayer:m
}
),
e.setPixelRatio(1),
e.setSize(m.framebufferWidth,
m.framebufferHeight,
!1),
v=new bs(m.framebufferWidth,
m.framebufferHeight,
{
format:si,
type:Ji,
colorSpace:e.outputColorSpace,
stencilBuffer:u.stencil,
resolveDepthBuffer:m.ignoreDepthValues===!1,
resolveStencilBuffer:m.ignoreDepthValues===!1
}
)
}
v.isXRRenderTarget=!0,
this.setFoveation(l),
c=null,
o=await r.requestReferenceSpace(a),
ke.setContext(r),
ke.start(),
i.isPresenting=!0,
i.dispatchEvent({
type:"sessionstart"
}
)
}

}
,
this.getEnvironmentBlendMode=function(){
if(r!==null)return r.environmentBlendMode
}
,
this.getDepthTexture=function(){
return g.getDepthTexture()
}
;
function H(K){
for(let ce=0;
ce<K.removed.length;
ce++){
const oe=K.removed[ce],
Pe=E.indexOf(oe);
Pe>=0&&(E[Pe]=null,
x[Pe].disconnect(oe))
}
for(let ce=0;
ce<K.added.length;
ce++){
const oe=K.added[ce];
let Pe=E.indexOf(oe);
if(Pe===-1){
for(let Oe=0;
Oe<x.length;
Oe++)if(Oe>=E.length){
E.push(oe),
Pe=Oe;
break
}
else if(E[Oe]===null){
E[Oe]=oe,
Pe=Oe;
break
}
if(Pe===-1)break
}
const De=x[Pe];
De&&De.connect(oe)
}

}
const Y=new z,
D=new z;
function G(K,
ce,
oe){
Y.setFromMatrixPosition(ce.matrixWorld),
D.setFromMatrixPosition(oe.matrixWorld);
const Pe=Y.distanceTo(D),
De=ce.projectionMatrix.elements,
Oe=oe.projectionMatrix.elements,
vt=De[14]/(De[10]-1),
$e=De[14]/(De[10]+1),
L=(De[9]+1)/De[5],
rt=(De[9]-1)/De[5],
Ce=(De[8]-1)/De[0],
Ze=(Oe[8]+1)/Oe[0],
Ae=vt*Ce,
ut=vt*Ze,
ve=Pe/(-Ce+Ze),
je=ve*-Ce;
if(ce.matrixWorld.decompose(K.position,
K.quaternion,
K.scale),
K.translateX(je),
K.translateZ(ve),
K.matrixWorld.compose(K.position,
K.quaternion,
K.scale),
K.matrixWorldInverse.copy(K.matrixWorld).invert(),
De[10]===-1)K.projectionMatrix.copy(ce.projectionMatrix),
K.projectionMatrixInverse.copy(ce.projectionMatrixInverse);
else{
const Bt=vt+ve,
Ct=$e+ve,
P=Ae-je,
M=ut+(Pe-je),
V=L*$e/Ct*Bt,
Q=rt*$e/Ct*Bt;
K.projectionMatrix.makePerspective(P,
M,
V,
Q,
Bt,
Ct),
K.projectionMatrixInverse.copy(K.projectionMatrix).invert()
}

}
function $(K,
ce){
ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,
K.matrix),
K.matrixWorldInverse.copy(K.matrixWorld).invert()
}
this.updateCamera=function(K){
if(r===null)return;
let ce=K.near,
oe=K.far;
g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),
g.depthFar>0&&(oe=g.depthFar)),
R.near=w.near=C.near=ce,
R.far=w.far=C.far=oe,
(N!==R.near||k!==R.far)&&(r.updateRenderState({
depthNear:R.near,
depthFar:R.far
}
),
N=R.near,
k=R.far),
R.layers.mask=K.layers.mask|6,
C.layers.mask=R.layers.mask&3,
w.layers.mask=R.layers.mask&5;
const Pe=K.parent,
De=R.cameras;
$(R,
Pe);
for(let Oe=0;
Oe<De.length;
Oe++)$(De[Oe],
Pe);
De.length===2?G(R,
C,
w):R.projectionMatrix.copy(C.projectionMatrix),
te(K,
R,
Pe)
}
;
function te(K,
ce,
oe){
oe===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(oe.matrixWorld),
K.matrix.invert(),
K.matrix.multiply(ce.matrixWorld)),
K.matrix.decompose(K.position,
K.quaternion,
K.scale),
K.updateMatrixWorld(!0),
K.projectionMatrix.copy(ce.projectionMatrix),
K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),
K.isPerspectiveCamera&&(K.fov=ul*2*Math.atan(1/K.projectionMatrix.elements[5]),
K.zoom=1)
}
this.getCamera=function(){
return R
}
,
this.getFoveation=function(){
if(!(h===null&&m===null))return l
}
,
this.setFoveation=function(K){
l=K,
h!==null&&(h.fixedFoveation=K),
m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)
}
,
this.hasDepthSensing=function(){
return g.texture!==null
}
,
this.getDepthSensingMesh=function(){
return g.getMesh(R)
}
,
this.getCameraTexture=function(K){
return p[K]
}
;
let ge=null;
function Xe(K,
ce){
if(d=ce.getViewerPose(c||o),
_=ce,
d!==null){
const oe=d.views;
m!==null&&(e.setRenderTargetFramebuffer(v,
m.framebuffer),
e.setRenderTarget(v));
let Pe=!1;
oe.length!==R.cameras.length&&(R.cameras.length=0,
Pe=!0);
for(let $e=0;
$e<oe.length;
$e++){
const L=oe[$e];
let rt=null;
if(m!==null)rt=m.getViewport(L);
else{
const Ze=f.getViewSubImage(h,
L);
rt=Ze.viewport,
$e===0&&(e.setRenderTargetTextures(v,
Ze.colorTexture,
Ze.depthStencilTexture),
e.setRenderTarget(v))
}
let Ce=S[$e];
Ce===void 0&&(Ce=new Wn,
Ce.layers.enable($e),
Ce.viewport=new Pt,
S[$e]=Ce),
Ce.matrix.fromArray(L.transform.matrix),
Ce.matrix.decompose(Ce.position,
Ce.quaternion,
Ce.scale),
Ce.projectionMatrix.fromArray(L.projectionMatrix),
Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),
Ce.viewport.set(rt.x,
rt.y,
rt.width,
rt.height),
$e===0&&(R.matrix.copy(Ce.matrix),
R.matrix.decompose(R.position,
R.quaternion,
R.scale)),
Pe===!0&&R.cameras.push(Ce)
}
const De=r.enabledFeatures;
if(De&&De.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){
const $e=f.getDepthInformation(oe[0]);
$e&&$e.isValid&&$e.texture&&g.init($e,
r.renderState)
}
if(De&&De.includes("camera-access")&&(e.state.unbindTexture(),
f))for(let $e=0;
$e<oe.length;
$e++){
const L=oe[$e].camera;
if(L){
let rt=p[L];
rt||(rt=new hE,
p[L]=rt);
const Ce=f.getCameraImage(L);
rt.sourceTexture=Ce
}

}

}
for(let oe=0;
oe<x.length;
oe++){
const Pe=E[oe],
De=x[oe];
Pe!==null&&De!==void 0&&De.update(Pe,
ce,
c||o)
}
ge&&ge(K,
ce),
ce.detectedPlanes&&i.dispatchEvent({
type:"planesdetected",
data:ce
}
),
_=null
}
const ke=new lE;
ke.setAnimationLoop(Xe),
this.setAnimationLoop=function(K){
ge=K
}
,
this.dispose=function(){

}

}

}
const ts=new er,
$I=new yt;
function KI(t,
e){
function n(p,
u){
p.matrixAutoUpdate===!0&&p.updateMatrix(),
u.value.copy(p.matrix)
}
function i(p,
u){
u.color.getRGB(p.fogColor.value,
nE(t)),
u.isFog?(p.fogNear.value=u.near,
p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)
}
function r(p,
u,
y,
v,
x){
u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,
u):u.isMeshToonMaterial?(s(p,
u),
f(p,
u)):u.isMeshPhongMaterial?(s(p,
u),
d(p,
u)):u.isMeshStandardMaterial?(s(p,
u),
h(p,
u),
u.isMeshPhysicalMaterial&&m(p,
u,
x)):u.isMeshMatcapMaterial?(s(p,
u),
_(p,
u)):u.isMeshDepthMaterial?s(p,
u):u.isMeshDistanceMaterial?(s(p,
u),
g(p,
u)):u.isMeshNormalMaterial?s(p,
u):u.isLineBasicMaterial?(o(p,
u),
u.isLineDashedMaterial&&a(p,
u)):u.isPointsMaterial?l(p,
u,
y,
v):u.isSpriteMaterial?c(p,
u):u.isShadowMaterial?(p.color.value.copy(u.color),
p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)
}
function s(p,
u){
p.opacity.value=u.opacity,
u.color&&p.diffuse.value.copy(u.color),
u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),
u.map&&(p.map.value=u.map,
n(u.map,
p.mapTransform)),
u.alphaMap&&(p.alphaMap.value=u.alphaMap,
n(u.alphaMap,
p.alphaMapTransform)),
u.bumpMap&&(p.bumpMap.value=u.bumpMap,
n(u.bumpMap,
p.bumpMapTransform),
p.bumpScale.value=u.bumpScale,
u.side===un&&(p.bumpScale.value*=-1)),
u.normalMap&&(p.normalMap.value=u.normalMap,
n(u.normalMap,
p.normalMapTransform),
p.normalScale.value.copy(u.normalScale),
u.side===un&&p.normalScale.value.negate()),
u.displacementMap&&(p.displacementMap.value=u.displacementMap,
n(u.displacementMap,
p.displacementMapTransform),
p.displacementScale.value=u.displacementScale,
p.displacementBias.value=u.displacementBias),
u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,
n(u.emissiveMap,
p.emissiveMapTransform)),
u.specularMap&&(p.specularMap.value=u.specularMap,
n(u.specularMap,
p.specularMapTransform)),
u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);
const y=e.get(u),
v=y.envMap,
x=y.envMapRotation;
v&&(p.envMap.value=v,
ts.copy(x),
ts.x*=-1,
ts.y*=-1,
ts.z*=-1,
v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ts.y*=-1,
ts.z*=-1),
p.envMapRotation.value.setFromMatrix4($I.makeRotationFromEuler(ts)),
p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,
p.reflectivity.value=u.reflectivity,
p.ior.value=u.ior,
p.refractionRatio.value=u.refractionRatio),
u.lightMap&&(p.lightMap.value=u.lightMap,
p.lightMapIntensity.value=u.lightMapIntensity,
n(u.lightMap,
p.lightMapTransform)),
u.aoMap&&(p.aoMap.value=u.aoMap,
p.aoMapIntensity.value=u.aoMapIntensity,
n(u.aoMap,
p.aoMapTransform))
}
function o(p,
u){
p.diffuse.value.copy(u.color),
p.opacity.value=u.opacity,
u.map&&(p.map.value=u.map,
n(u.map,
p.mapTransform))
}
function a(p,
u){
p.dashSize.value=u.dashSize,
p.totalSize.value=u.dashSize+u.gapSize,
p.scale.value=u.scale
}
function l(p,
u,
y,
v){
p.diffuse.value.copy(u.color),
p.opacity.value=u.opacity,
p.size.value=u.size*y,
p.scale.value=v*.5,
u.map&&(p.map.value=u.map,
n(u.map,
p.uvTransform)),
u.alphaMap&&(p.alphaMap.value=u.alphaMap,
n(u.alphaMap,
p.alphaMapTransform)),
u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)
}
function c(p,
u){
p.diffuse.value.copy(u.color),
p.opacity.value=u.opacity,
p.rotation.value=u.rotation,
u.map&&(p.map.value=u.map,
n(u.map,
p.mapTransform)),
u.alphaMap&&(p.alphaMap.value=u.alphaMap,
n(u.alphaMap,
p.alphaMapTransform)),
u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)
}
function d(p,
u){
p.specular.value.copy(u.specular),
p.shininess.value=Math.max(u.shininess,
1e-4)
}
function f(p,
u){
u.gradientMap&&(p.gradientMap.value=u.gradientMap)
}
function h(p,
u){
p.metalness.value=u.metalness,
u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,
n(u.metalnessMap,
p.metalnessMapTransform)),
p.roughness.value=u.roughness,
u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,
n(u.roughnessMap,
p.roughnessMapTransform)),
u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)
}
function m(p,
u,
y){
p.ior.value=u.ior,
u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),
p.sheenRoughness.value=u.sheenRoughness,
u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,
n(u.sheenColorMap,
p.sheenColorMapTransform)),
u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,
n(u.sheenRoughnessMap,
p.sheenRoughnessMapTransform))),
u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,
p.clearcoatRoughness.value=u.clearcoatRoughness,
u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,
n(u.clearcoatMap,
p.clearcoatMapTransform)),
u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,
n(u.clearcoatRoughnessMap,
p.clearcoatRoughnessMapTransform)),
u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,
n(u.clearcoatNormalMap,
p.clearcoatNormalMapTransform),
p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),
u.side===un&&p.clearcoatNormalScale.value.negate())),
u.dispersion>0&&(p.dispersion.value=u.dispersion),
u.iridescence>0&&(p.iridescence.value=u.iridescence,
p.iridescenceIOR.value=u.iridescenceIOR,
p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],
p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],
u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,
n(u.iridescenceMap,
p.iridescenceMapTransform)),
u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,
n(u.iridescenceThicknessMap,
p.iridescenceThicknessMapTransform))),
u.transmission>0&&(p.transmission.value=u.transmission,
p.transmissionSamplerMap.value=y.texture,
p.transmissionSamplerSize.value.set(y.width,
y.height),
u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,
n(u.transmissionMap,
p.transmissionMapTransform)),
p.thickness.value=u.thickness,
u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,
n(u.thicknessMap,
p.thicknessMapTransform)),
p.attenuationDistance.value=u.attenuationDistance,
p.attenuationColor.value.copy(u.attenuationColor)),
u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),
u.anisotropy*Math.sin(u.anisotropyRotation)),
u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,
n(u.anisotropyMap,
p.anisotropyMapTransform))),
p.specularIntensity.value=u.specularIntensity,
p.specularColor.value.copy(u.specularColor),
u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,
n(u.specularColorMap,
p.specularColorMapTransform)),
u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,
n(u.specularIntensityMap,
p.specularIntensityMapTransform))
}
function _(p,
u){
u.matcap&&(p.matcap.value=u.matcap)
}
function g(p,
u){
const y=e.get(u).light;
p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),
p.nearDistance.value=y.shadow.camera.near,
p.farDistance.value=y.shadow.camera.far
}
return{
refreshFogUniforms:i,
refreshMaterialUniforms:r
}

}
function ZI(t,
e,
n,
i){
let r={

}
,
s={

}
,
o=[];
const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);
function l(y,
v){
const x=v.program;
i.uniformBlockBinding(y,
x)
}
function c(y,
v){
let x=r[y.id];
x===void 0&&(_(y),
x=d(y),
r[y.id]=x,
y.addEventListener("dispose",
p));
const E=v.program;
i.updateUBOMapping(y,
E);
const A=e.render.frame;
s[y.id]!==A&&(h(y),
s[y.id]=A)
}
function d(y){
const v=f();
y.__bindingPointIndex=v;
const x=t.createBuffer(),
E=y.__size,
A=y.usage;
return t.bindBuffer(t.UNIFORM_BUFFER,
x),
t.bufferData(t.UNIFORM_BUFFER,
E,
A),
t.bindBuffer(t.UNIFORM_BUFFER,
null),
t.bindBufferBase(t.UNIFORM_BUFFER,
v,
x),
x
}
function f(){
for(let y=0;
y<a;
y++)if(o.indexOf(y)===-1)return o.push(y),
y;
return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),
0
}
function h(y){
const v=r[y.id],
x=y.uniforms,
E=y.__cache;
t.bindBuffer(t.UNIFORM_BUFFER,
v);
for(let A=0,
T=x.length;
A<T;
A++){
const C=Array.isArray(x[A])?x[A]:[x[A]];
for(let w=0,
S=C.length;
w<S;
w++){
const R=C[w];
if(m(R,
A,
w,
E)===!0){
const N=R.__offset,
k=Array.isArray(R.value)?R.value:[R.value];
let U=0;
for(let W=0;
W<k.length;
W++){
const H=k[W],
Y=g(H);
typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,
t.bufferSubData(t.UNIFORM_BUFFER,
N+U,
R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],
R.__data[1]=H.elements[1],
R.__data[2]=H.elements[2],
R.__data[3]=0,
R.__data[4]=H.elements[3],
R.__data[5]=H.elements[4],
R.__data[6]=H.elements[5],
R.__data[7]=0,
R.__data[8]=H.elements[6],
R.__data[9]=H.elements[7],
R.__data[10]=H.elements[8],
R.__data[11]=0):(H.toArray(R.__data,
U),
U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)
}
t.bufferSubData(t.UNIFORM_BUFFER,
N,
R.__data)
}

}

}
t.bindBuffer(t.UNIFORM_BUFFER,
null)
}
function m(y,
v,
x,
E){
const A=y.value,
T=v+"_"+x;
if(E[T]===void 0)return typeof A=="number"||typeof A=="boolean"?E[T]=A:E[T]=A.clone(),
!0;
{
const C=E[T];
if(typeof A=="number"||typeof A=="boolean"){
if(C!==A)return E[T]=A,
!0
}
else if(C.equals(A)===!1)return C.copy(A),
!0
}
return!1
}
function _(y){
const v=y.uniforms;
let x=0;
const E=16;
for(let T=0,
C=v.length;
T<C;
T++){
const w=Array.isArray(v[T])?v[T]:[v[T]];
for(let S=0,
R=w.length;
S<R;
S++){
const N=w[S],
k=Array.isArray(N.value)?N.value:[N.value];
for(let U=0,
W=k.length;
U<W;
U++){
const H=k[U],
Y=g(H),
D=x%E,
G=D%Y.boundary,
$=D+G;
x+=G,
$!==0&&E-$<Y.storage&&(x+=E-$),
N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),
N.__offset=x,
x+=Y.storage
}

}

}
const A=x%E;
return A>0&&(x+=E-A),
y.__size=x,
y.__cache={

}
,
this
}
function g(y){
const v={
boundary:0,
storage:0
}
;
return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,
v.storage=4):y.isVector2?(v.boundary=8,
v.storage=8):y.isVector3||y.isColor?(v.boundary=16,
v.storage=12):y.isVector4?(v.boundary=16,
v.storage=16):y.isMatrix3?(v.boundary=48,
v.storage=48):y.isMatrix4?(v.boundary=64,
v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",
y),
v
}
function p(y){
const v=y.target;
v.removeEventListener("dispose",
p);
const x=o.indexOf(v.__bindingPointIndex);
o.splice(x,
1),
t.deleteBuffer(r[v.id]),
delete r[v.id],
delete s[v.id]
}
function u(){
for(const y in r)t.deleteBuffer(r[y]);
o=[],
r={

}
,
s={

}

}
return{
bind:l,
update:c,
dispose:u
}

}
class QI{
constructor(e={

}
){
const{
canvas:n=LR(),
context:i=null,
depth:r=!0,
stencil:s=!1,
alpha:o=!1,
antialias:a=!1,
premultipliedAlpha:l=!0,
preserveDrawingBuffer:c=!1,
powerPreference:d="default",
failIfMajorPerformanceCaveat:f=!1,
reversedDepthBuffer:h=!1
}
=e;
this.isWebGLRenderer=!0;
let m;
if(i!==null){
if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
m=i.getContextAttributes().alpha
}
else m=o;
const _=new Uint32Array(4),
g=new Int32Array(4);
let p=null,
u=null;
const y=[],
v=[];
this.domElement=n,
this.debug={
checkShaderErrors:!0,
onShaderError:null
}
,
this.autoClear=!0,
this.autoClearColor=!0,
this.autoClearDepth=!0,
this.autoClearStencil=!0,
this.sortObjects=!0,
this.clippingPlanes=[],
this.localClippingEnabled=!1,
this.toneMapping=kr,
this.toneMappingExposure=1,
this.transmissionResolutionScale=1;
const x=this;
let E=!1;
this._outputColorSpace=Cn;
let A=0,
T=0,
C=null,
w=-1,
S=null;
const R=new Pt,
N=new Pt;
let k=null;
const U=new tt(0);
let W=0,
H=n.width,
Y=n.height,
D=1,
G=null,
$=null;
const te=new Pt(0,
0,
H,
Y),
ge=new Pt(0,
0,
H,
Y);
let Xe=!1;
const ke=new sE;
let K=!1,
ce=!1;
const oe=new yt,
Pe=new z,
De=new Pt,
Oe={
background:null,
fog:null,
environment:null,
overrideMaterial:null,
isScene:!0
}
;
let vt=!1;
function $e(){
return C===null?D:1
}
let L=i;
function rt(b,
F){
return n.getContext(b,
F)
}
try{
const b={
alpha:!0,
depth:r,
stencil:s,
antialias:a,
premultipliedAlpha:l,
preserveDrawingBuffer:c,
powerPreference:d,
failIfMajorPerformanceCaveat:f
}
;
if("setAttribute"in n&&n.setAttribute("data-engine",
`three.js r${
Sm
}
`),
n.addEventListener("webglcontextlost",
de,
!1),
n.addEventListener("webglcontextrestored",
xe,
!1),
n.addEventListener("webglcontextcreationerror",
re,
!1),
L===null){
const F="webgl2";
if(L=rt(F,
b),
L===null)throw rt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")
}

}
catch(b){
throw console.error("THREE.WebGLRenderer: "+b.message),
b
}
let Ce,
Ze,
Ae,
ut,
ve,
je,
Bt,
Ct,
P,
M,
V,
Q,
ne,
Z,
be,
ue,
Me,
we,
ae,
me,
Ne,
Te,
he,
Be;
function O(){
Ce=new l2(L),
Ce.init(),
Te=new WI(L,
Ce),
Ze=new t2(L,
Ce,
e,
Te),
Ae=new VI(L,
Ce),
Ze.reversedDepthBuffer&&h&&Ae.buffers.depth.setReversed(!0),
ut=new d2(L),
ve=new RI,
je=new GI(L,
Ce,
Ae,
ve,
Ze,
Te,
ut),
Bt=new i2(x),
Ct=new a2(x),
P=new vP(L),
he=new JL(L,
P),
M=new c2(L,
P,
ut,
he),
V=new h2(L,
M,
P,
ut),
ae=new f2(L,
Ze,
je),
ue=new n2(ve),
Q=new CI(x,
Bt,
Ct,
Ce,
Ze,
he,
ue),
ne=new KI(x,
ve),
Z=new DI,
be=new FI(Ce),
we=new QL(x,
Bt,
Ct,
Ae,
V,
m,
l),
Me=new zI(x,
V,
Ze),
Be=new ZI(L,
ut,
Ze,
Ae),
me=new e2(L,
Ce,
ut),
Ne=new u2(L,
Ce,
ut),
ut.programs=Q.programs,
x.capabilities=Ze,
x.extensions=Ce,
x.properties=ve,
x.renderLists=Z,
x.shadowMap=Me,
x.state=Ae,
x.info=ut
}
O();
const le=new qI(x,
L);
this.xr=le,
this.getContext=function(){
return L
}
,
this.getContextAttributes=function(){
return L.getContextAttributes()
}
,
this.forceContextLoss=function(){
const b=Ce.get("WEBGL_lose_context");
b&&b.loseContext()
}
,
this.forceContextRestore=function(){
const b=Ce.get("WEBGL_lose_context");
b&&b.restoreContext()
}
,
this.getPixelRatio=function(){
return D
}
,
this.setPixelRatio=function(b){
b!==void 0&&(D=b,
this.setSize(H,
Y,
!1))
}
,
this.getSize=function(b){
return b.set(H,
Y)
}
,
this.setSize=function(b,
F,
X=!0){
if(le.isPresenting){
console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
return
}
H=b,
Y=F,
n.width=Math.floor(b*D),
n.height=Math.floor(F*D),
X===!0&&(n.style.width=b+"px",
n.style.height=F+"px"),
this.setViewport(0,
0,
b,
F)
}
,
this.getDrawingBufferSize=function(b){
return b.set(H*D,
Y*D).floor()
}
,
this.setDrawingBufferSize=function(b,
F,
X){
H=b,
Y=F,
D=X,
n.width=Math.floor(b*X),
n.height=Math.floor(F*X),
this.setViewport(0,
0,
b,
F)
}
,
this.getCurrentViewport=function(b){
return b.copy(R)
}
,
this.getViewport=function(b){
return b.copy(te)
}
,
this.setViewport=function(b,
F,
X,
j){
b.isVector4?te.set(b.x,
b.y,
b.z,
b.w):te.set(b,
F,
X,
j),
Ae.viewport(R.copy(te).multiplyScalar(D).round())
}
,
this.getScissor=function(b){
return b.copy(ge)
}
,
this.setScissor=function(b,
F,
X,
j){
b.isVector4?ge.set(b.x,
b.y,
b.z,
b.w):ge.set(b,
F,
X,
j),
Ae.scissor(N.copy(ge).multiplyScalar(D).round())
}
,
this.getScissorTest=function(){
return Xe
}
,
this.setScissorTest=function(b){
Ae.setScissorTest(Xe=b)
}
,
this.setOpaqueSort=function(b){
G=b
}
,
this.setTransparentSort=function(b){
$=b
}
,
this.getClearColor=function(b){
return b.copy(we.getClearColor())
}
,
this.setClearColor=function(){
we.setClearColor(...arguments)
}
,
this.getClearAlpha=function(){
return we.getClearAlpha()
}
,
this.setClearAlpha=function(){
we.setClearAlpha(...arguments)
}
,
this.clear=function(b=!0,
F=!0,
X=!0){
let j=0;
if(b){
let B=!1;
if(C!==null){
const se=C.texture.format;
B=se===bm||se===Am||se===Tm
}
if(B){
const se=C.texture.type,
pe=se===Ji||se===Ts||se===ol||se===al||se===Mm||se===wm,
Se=we.getClearColor(),
ye=we.getClearAlpha(),
Ie=Se.r,
Ue=Se.g,
Re=Se.b;
pe?(_[0]=Ie,
_[1]=Ue,
_[2]=Re,
_[3]=ye,
L.clearBufferuiv(L.COLOR,
0,
_)):(g[0]=Ie,
g[1]=Ue,
g[2]=Re,
g[3]=ye,
L.clearBufferiv(L.COLOR,
0,
g))
}
else j|=L.COLOR_BUFFER_BIT
}
F&&(j|=L.DEPTH_BUFFER_BIT),
X&&(j|=L.STENCIL_BUFFER_BIT,
this.state.buffers.stencil.setMask(4294967295)),
L.clear(j)
}
,
this.clearColor=function(){
this.clear(!0,
!1,
!1)
}
,
this.clearDepth=function(){
this.clear(!1,
!0,
!1)
}
,
this.clearStencil=function(){
this.clear(!1,
!1,
!0)
}
,
this.dispose=function(){
n.removeEventListener("webglcontextlost",
de,
!1),
n.removeEventListener("webglcontextrestored",
xe,
!1),
n.removeEventListener("webglcontextcreationerror",
re,
!1),
we.dispose(),
Z.dispose(),
be.dispose(),
ve.dispose(),
Bt.dispose(),
Ct.dispose(),
V.dispose(),
he.dispose(),
Be.dispose(),
Q.dispose(),
le.dispose(),
le.removeEventListener("sessionstart",
pi),
le.removeEventListener("sessionend",
Im),
qr.stop()
}
;
function de(b){
b.preventDefault(),
console.log("THREE.WebGLRenderer: Context Lost."),
E=!0
}
function xe(){
console.log("THREE.WebGLRenderer: Context Restored."),
E=!1;
const b=ut.autoReset,
F=Me.enabled,
X=Me.autoUpdate,
j=Me.needsUpdate,
B=Me.type;
O(),
ut.autoReset=b,
Me.enabled=F,
Me.autoUpdate=X,
Me.needsUpdate=j,
Me.type=B
}
function re(b){
console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",
b.statusMessage)
}
function ee(b){
const F=b.target;
F.removeEventListener("dispose",
ee),
Ee(F)
}
function Ee(b){
Fe(b),
ve.remove(b)
}
function Fe(b){
const F=ve.get(b).programs;
F!==void 0&&(F.forEach(function(X){
Q.releaseProgram(X)
}
),
b.isShaderMaterial&&Q.releaseShaderCache(b))
}
this.renderBufferDirect=function(b,
F,
X,
j,
B,
se){
F===null&&(F=Oe);
const pe=B.isMesh&&B.matrixWorld.determinant()<0,
Se=mE(b,
F,
X,
j,
B);
Ae.setMaterial(j,
pe);
let ye=X.index,
Ie=1;
if(j.wireframe===!0){
if(ye=M.getWireframeAttribute(X),
ye===void 0)return;
Ie=2
}
const Ue=X.drawRange,
Re=X.attributes.position;
let Ke=Ue.start*Ie,
ot=(Ue.start+Ue.count)*Ie;
se!==null&&(Ke=Math.max(Ke,
se.start*Ie),
ot=Math.min(ot,
(se.start+se.count)*Ie)),
ye!==null?(Ke=Math.max(Ke,
0),
ot=Math.min(ot,
ye.count)):Re!=null&&(Ke=Math.max(Ke,
0),
ot=Math.min(ot,
Re.count));
const Tt=ot-Ke;
if(Tt<0||Tt===1/0)return;
he.setup(B,
j,
Se,
X,
ye);
let ht,
ct=me;
if(ye!==null&&(ht=P.get(ye),
ct=Ne,
ct.setIndex(ht)),
B.isMesh)j.wireframe===!0?(Ae.setLineWidth(j.wireframeLinewidth*$e()),
ct.setMode(L.LINES)):ct.setMode(L.TRIANGLES);
else if(B.isLine){
let Le=j.linewidth;
Le===void 0&&(Le=1),
Ae.setLineWidth(Le*$e()),
B.isLineSegments?ct.setMode(L.LINES):B.isLineLoop?ct.setMode(L.LINE_LOOP):ct.setMode(L.LINE_STRIP)
}
else B.isPoints?ct.setMode(L.POINTS):B.isSprite&&ct.setMode(L.TRIANGLES);
if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),
ct.renderMultiDrawInstances(B._multiDrawStarts,
B._multiDrawCounts,
B._multiDrawCount,
B._multiDrawInstances);
else if(Ce.get("WEBGL_multi_draw"))ct.renderMultiDraw(B._multiDrawStarts,
B._multiDrawCounts,
B._multiDrawCount);
else{
const Le=B._multiDrawStarts,
xt=B._multiDrawCounts,
Je=B._multiDrawCount,
En=ye?P.get(ye).bytesPerElement:1,
Ls=ve.get(j).currentProgram.getUniforms();
for(let Mn=0;
Mn<Je;
Mn++)Ls.setValue(L,
"_gl_DrawID",
Mn),
ct.render(Le[Mn]/En,
xt[Mn])
}
else if(B.isInstancedMesh)ct.renderInstances(Ke,
Tt,
B.count);
else if(X.isInstancedBufferGeometry){
const Le=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,
xt=Math.min(X.instanceCount,
Le);
ct.renderInstances(Ke,
Tt,
xt)
}
else ct.render(Ke,
Tt)
}
;
function dt(b,
F,
X){
b.transparent===!0&&b.side===Hi&&b.forceSinglePass===!1?(b.side=un,
b.needsUpdate=!0,
Tl(b,
F,
X),
b.side=Wr,
b.needsUpdate=!0,
Tl(b,
F,
X),
b.side=Hi):Tl(b,
F,
X)
}
this.compile=function(b,
F,
X=null){
X===null&&(X=b),
u=be.get(X),
u.init(F),
v.push(u),
X.traverseVisible(function(B){
B.isLight&&B.layers.test(F.layers)&&(u.pushLight(B),
B.castShadow&&u.pushShadow(B))
}
),
b!==X&&b.traverseVisible(function(B){
B.isLight&&B.layers.test(F.layers)&&(u.pushLight(B),
B.castShadow&&u.pushShadow(B))
}
),
u.setupLights();
const j=new Set;
return b.traverse(function(B){
if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;
const se=B.material;
if(se)if(Array.isArray(se))for(let pe=0;
pe<se.length;
pe++){
const Se=se[pe];
dt(Se,
X,
B),
j.add(Se)
}
else dt(se,
X,
B),
j.add(se)
}
),
u=v.pop(),
j
}
,
this.compileAsync=function(b,
F,
X=null){
const j=this.compile(b,
F,
X);
return new Promise(B=>{
function se(){
if(j.forEach(function(pe){
ve.get(pe).currentProgram.isReady()&&j.delete(pe)
}
),
j.size===0){
B(b);
return
}
setTimeout(se,
10)
}
Ce.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,
10)
}
)
}
;
let nt=null;
function Pi(b){
nt&&nt(b)
}
function pi(){
qr.stop()
}
function Im(){
qr.start()
}
const qr=new lE;
qr.setAnimationLoop(Pi),
typeof self<"u"&&qr.setContext(self),
this.setAnimationLoop=function(b){
nt=b,
le.setAnimationLoop(b),
b===null?qr.stop():qr.start()
}
,
le.addEventListener("sessionstart",
pi),
le.addEventListener("sessionend",
Im),
this.render=function(b,
F){
if(F!==void 0&&F.isCamera!==!0){
console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
return
}
if(E===!0)return;
if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),
F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),
le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),
F=le.getCamera()),
b.isScene===!0&&b.onBeforeRender(x,
b,
F,
C),
u=be.get(b,
v.length),
u.init(F),
v.push(u),
oe.multiplyMatrices(F.projectionMatrix,
F.matrixWorldInverse),
ke.setFromProjectionMatrix(oe,
Mi,
F.reversedDepth),
ce=this.localClippingEnabled,
K=ue.init(this.clippingPlanes,
ce),
p=Z.get(b,
y.length),
p.init(),
y.push(p),
le.enabled===!0&&le.isPresenting===!0){
const se=x.xr.getDepthSensingMesh();
se!==null&&Qu(se,
F,
-1/0,
x.sortObjects)
}
Qu(b,
F,
0,
x.sortObjects),
p.finish(),
x.sortObjects===!0&&p.sort(G,
$),
vt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,
vt&&we.addToRenderList(p,
b),
this.info.render.frame++,
K===!0&&ue.beginShadows();
const X=u.state.shadowsArray;
Me.render(X,
b,
F),
K===!0&&ue.endShadows(),
this.info.autoReset===!0&&this.info.reset();
const j=p.opaque,
B=p.transmissive;
if(u.setupLights(),
F.isArrayCamera){
const se=F.cameras;
if(B.length>0)for(let pe=0,
Se=se.length;
pe<Se;
pe++){
const ye=se[pe];
Um(j,
B,
b,
ye)
}
vt&&we.render(b);
for(let pe=0,
Se=se.length;
pe<Se;
pe++){
const ye=se[pe];
Nm(p,
b,
ye,
ye.viewport)
}

}
else B.length>0&&Um(j,
B,
b,
F),
vt&&we.render(b),
Nm(p,
b,
F);
C!==null&&T===0&&(je.updateMultisampleRenderTarget(C),
je.updateRenderTargetMipmap(C)),
b.isScene===!0&&b.onAfterRender(x,
b,
F),
he.resetDefaultState(),
w=-1,
S=null,
v.pop(),
v.length>0?(u=v[v.length-1],
K===!0&&ue.setGlobalState(x.clippingPlanes,
u.state.camera)):u=null,
y.pop(),
y.length>0?p=y[y.length-1]:p=null
}
;
function Qu(b,
F,
X,
j){
if(b.visible===!1)return;
if(b.layers.test(F.layers)){
if(b.isGroup)X=b.renderOrder;
else if(b.isLOD)b.autoUpdate===!0&&b.update(F);
else if(b.isLight)u.pushLight(b),
b.castShadow&&u.pushShadow(b);
else if(b.isSprite){
if(!b.frustumCulled||ke.intersectsSprite(b)){
j&&De.setFromMatrixPosition(b.matrixWorld).applyMatrix4(oe);
const pe=V.update(b),
Se=b.material;
Se.visible&&p.push(b,
pe,
Se,
X,
De.z,
null)
}

}
else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ke.intersectsObject(b))){
const pe=V.update(b),
Se=b.material;
if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),
De.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),
De.copy(pe.boundingSphere.center)),
De.applyMatrix4(b.matrixWorld).applyMatrix4(oe)),
Array.isArray(Se)){
const ye=pe.groups;
for(let Ie=0,
Ue=ye.length;
Ie<Ue;
Ie++){
const Re=ye[Ie],
Ke=Se[Re.materialIndex];
Ke&&Ke.visible&&p.push(b,
pe,
Ke,
X,
De.z,
Re)
}

}
else Se.visible&&p.push(b,
pe,
Se,
X,
De.z,
null)
}

}
const se=b.children;
for(let pe=0,
Se=se.length;
pe<Se;
pe++)Qu(se[pe],
F,
X,
j)
}
function Nm(b,
F,
X,
j){
const B=b.opaque,
se=b.transmissive,
pe=b.transparent;
u.setupLightsView(X),
K===!0&&ue.setGlobalState(x.clippingPlanes,
X),
j&&Ae.viewport(R.copy(j)),
B.length>0&&wl(B,
F,
X),
se.length>0&&wl(se,
F,
X),
pe.length>0&&wl(pe,
F,
X),
Ae.buffers.depth.setTest(!0),
Ae.buffers.depth.setMask(!0),
Ae.buffers.color.setMask(!0),
Ae.setPolygonOffset(!1)
}
function Um(b,
F,
X,
j){
if((X.isScene===!0?X.overrideMaterial:null)!==null)return;
u.state.transmissionRenderTarget[j.id]===void 0&&(u.state.transmissionRenderTarget[j.id]=new bs(1,
1,
{
generateMipmaps:!0,
type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?xl:Ji,
minFilter:ds,
samples:4,
stencilBuffer:s,
resolveDepthBuffer:!1,
resolveStencilBuffer:!1,
colorSpace:et.workingColorSpace
}
));
const se=u.state.transmissionRenderTarget[j.id],
pe=j.viewport||R;
se.setSize(pe.z*x.transmissionResolutionScale,
pe.w*x.transmissionResolutionScale);
const Se=x.getRenderTarget(),
ye=x.getActiveCubeFace(),
Ie=x.getActiveMipmapLevel();
x.setRenderTarget(se),
x.getClearColor(U),
W=x.getClearAlpha(),
W<1&&x.setClearColor(16777215,
.5),
x.clear(),
vt&&we.render(X);
const Ue=x.toneMapping;
x.toneMapping=kr;
const Re=j.viewport;
if(j.viewport!==void 0&&(j.viewport=void 0),
u.setupLightsView(j),
K===!0&&ue.setGlobalState(x.clippingPlanes,
j),
wl(b,
X,
j),
je.updateMultisampleRenderTarget(se),
je.updateRenderTargetMipmap(se),
Ce.has("WEBGL_multisampled_render_to_texture")===!1){
let Ke=!1;
for(let ot=0,
Tt=F.length;
ot<Tt;
ot++){
const ht=F[ot],
ct=ht.object,
Le=ht.geometry,
xt=ht.material,
Je=ht.group;
if(xt.side===Hi&&ct.layers.test(j.layers)){
const En=xt.side;
xt.side=un,
xt.needsUpdate=!0,
Om(ct,
X,
j,
Le,
xt,
Je),
xt.side=En,
xt.needsUpdate=!0,
Ke=!0
}

}
Ke===!0&&(je.updateMultisampleRenderTarget(se),
je.updateRenderTargetMipmap(se))
}
x.setRenderTarget(Se,
ye,
Ie),
x.setClearColor(U,
W),
Re!==void 0&&(j.viewport=Re),
x.toneMapping=Ue
}
function wl(b,
F,
X){
const j=F.isScene===!0?F.overrideMaterial:null;
for(let B=0,
se=b.length;
B<se;
B++){
const pe=b[B],
Se=pe.object,
ye=pe.geometry,
Ie=pe.group;
let Ue=pe.material;
Ue.allowOverride===!0&&j!==null&&(Ue=j),
Se.layers.test(X.layers)&&Om(Se,
F,
X,
ye,
Ue,
Ie)
}

}
function Om(b,
F,
X,
j,
B,
se){
b.onBeforeRender(x,
F,
X,
j,
B,
se),
b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,
b.matrixWorld),
b.normalMatrix.getNormalMatrix(b.modelViewMatrix),
B.onBeforeRender(x,
F,
X,
j,
b,
se),
B.transparent===!0&&B.side===Hi&&B.forceSinglePass===!1?(B.side=un,
B.needsUpdate=!0,
x.renderBufferDirect(X,
F,
j,
B,
b,
se),
B.side=Wr,
B.needsUpdate=!0,
x.renderBufferDirect(X,
F,
j,
B,
b,
se),
B.side=Hi):x.renderBufferDirect(X,
F,
j,
B,
b,
se),
b.onAfterRender(x,
F,
X,
j,
B,
se)
}
function Tl(b,
F,
X){
F.isScene!==!0&&(F=Oe);
const j=ve.get(b),
B=u.state.lights,
se=u.state.shadowsArray,
pe=B.state.version,
Se=Q.getParameters(b,
B.state,
se,
F,
X),
ye=Q.getProgramCacheKey(Se);
let Ie=j.programs;
j.environment=b.isMeshStandardMaterial?F.environment:null,
j.fog=F.fog,
j.envMap=(b.isMeshStandardMaterial?Ct:Bt).get(b.envMap||j.environment),
j.envMapRotation=j.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,
Ie===void 0&&(b.addEventListener("dispose",
ee),
Ie=new Map,
j.programs=Ie);
let Ue=Ie.get(ye);
if(Ue!==void 0){
if(j.currentProgram===Ue&&j.lightsStateVersion===pe)return km(b,
Se),
Ue
}
else Se.uniforms=Q.getUniforms(b),
b.onBeforeCompile(Se,
x),
Ue=Q.acquireProgram(Se,
ye),
Ie.set(ye,
Ue),
j.uniforms=Se.uniforms;
const Re=j.uniforms;
return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Re.clippingPlanes=ue.uniform),
km(b,
Se),
j.needsLights=vE(b),
j.lightsStateVersion=pe,
j.needsLights&&(Re.ambientLightColor.value=B.state.ambient,
Re.lightProbe.value=B.state.probe,
Re.directionalLights.value=B.state.directional,
Re.directionalLightShadows.value=B.state.directionalShadow,
Re.spotLights.value=B.state.spot,
Re.spotLightShadows.value=B.state.spotShadow,
Re.rectAreaLights.value=B.state.rectArea,
Re.ltc_1.value=B.state.rectAreaLTC1,
Re.ltc_2.value=B.state.rectAreaLTC2,
Re.pointLights.value=B.state.point,
Re.pointLightShadows.value=B.state.pointShadow,
Re.hemisphereLights.value=B.state.hemi,
Re.directionalShadowMap.value=B.state.directionalShadowMap,
Re.directionalShadowMatrix.value=B.state.directionalShadowMatrix,
Re.spotShadowMap.value=B.state.spotShadowMap,
Re.spotLightMatrix.value=B.state.spotLightMatrix,
Re.spotLightMap.value=B.state.spotLightMap,
Re.pointShadowMap.value=B.state.pointShadowMap,
Re.pointShadowMatrix.value=B.state.pointShadowMatrix),
j.currentProgram=Ue,
j.uniformsList=null,
Ue
}
function Fm(b){
if(b.uniformsList===null){
const F=b.currentProgram.getUniforms();
b.uniformsList=zc.seqWithValue(F.seq,
b.uniforms)
}
return b.uniformsList
}
function km(b,
F){
const X=ve.get(b);
X.outputColorSpace=F.outputColorSpace,
X.batching=F.batching,
X.batchingColor=F.batchingColor,
X.instancing=F.instancing,
X.instancingColor=F.instancingColor,
X.instancingMorph=F.instancingMorph,
X.skinning=F.skinning,
X.morphTargets=F.morphTargets,
X.morphNormals=F.morphNormals,
X.morphColors=F.morphColors,
X.morphTargetsCount=F.morphTargetsCount,
X.numClippingPlanes=F.numClippingPlanes,
X.numIntersection=F.numClipIntersection,
X.vertexAlphas=F.vertexAlphas,
X.vertexTangents=F.vertexTangents,
X.toneMapping=F.toneMapping
}
function mE(b,
F,
X,
j,
B){
F.isScene!==!0&&(F=Oe),
je.resetTextureUnits();
const se=F.fog,
pe=j.isMeshStandardMaterial?F.environment:null,
Se=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Yo,
ye=(j.isMeshStandardMaterial?Ct:Bt).get(j.envMap||pe),
Ie=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,
Ue=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),
Re=!!X.morphAttributes.position,
Ke=!!X.morphAttributes.normal,
ot=!!X.morphAttributes.color;
let Tt=kr;
j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Tt=x.toneMapping);
const ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,
ct=ht!==void 0?ht.length:0,
Le=ve.get(j),
xt=u.state.lights;
if(K===!0&&(ce===!0||b!==S)){
const nn=b===S&&j.id===w;
ue.setState(j,
b,
nn)
}
let Je=!1;
j.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==xt.state.version||Le.outputColorSpace!==Se||B.isBatchedMesh&&Le.batching===!1||!B.isBatchedMesh&&Le.batching===!0||B.isBatchedMesh&&Le.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Le.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Le.instancing===!1||!B.isInstancedMesh&&Le.instancing===!0||B.isSkinnedMesh&&Le.skinning===!1||!B.isSkinnedMesh&&Le.skinning===!0||B.isInstancedMesh&&Le.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Le.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Le.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Le.instancingMorph===!1&&B.morphTexture!==null||Le.envMap!==ye||j.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ue.numPlanes||Le.numIntersection!==ue.numIntersection)||Le.vertexAlphas!==Ie||Le.vertexTangents!==Ue||Le.morphTargets!==Re||Le.morphNormals!==Ke||Le.morphColors!==ot||Le.toneMapping!==Tt||Le.morphTargetsCount!==ct)&&(Je=!0):(Je=!0,
Le.__version=j.version);
let En=Le.currentProgram;
Je===!0&&(En=Tl(j,
F,
B));
let Ls=!1,
Mn=!1,
sa=!1;
const St=En.getUniforms(),
kn=Le.uniforms;
if(Ae.useProgram(En.program)&&(Ls=!0,
Mn=!0,
sa=!0),
j.id!==w&&(w=j.id,
Mn=!0),
Ls||S!==b){
Ae.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,
b.updateProjectionMatrix()),
St.setValue(L,
"projectionMatrix",
b.projectionMatrix),
St.setValue(L,
"viewMatrix",
b.matrixWorldInverse);
const hn=St.map.cameraPosition;
hn!==void 0&&hn.setValue(L,
Pe.setFromMatrixPosition(b.matrixWorld)),
Ze.logarithmicDepthBuffer&&St.setValue(L,
"logDepthBufFC",
2/(Math.log(b.far+1)/Math.LN2)),
(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&St.setValue(L,
"isOrthographic",
b.isOrthographicCamera===!0),
S!==b&&(S=b,
Mn=!0,
sa=!0)
}
if(B.isSkinnedMesh){
St.setOptional(L,
B,
"bindMatrix"),
St.setOptional(L,
B,
"bindMatrixInverse");
const nn=B.skeleton;
nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),
St.setValue(L,
"boneTexture",
nn.boneTexture,
je))
}
B.isBatchedMesh&&(St.setOptional(L,
B,
"batchingTexture"),
St.setValue(L,
"batchingTexture",
B._matricesTexture,
je),
St.setOptional(L,
B,
"batchingIdTexture"),
St.setValue(L,
"batchingIdTexture",
B._indirectTexture,
je),
St.setOptional(L,
B,
"batchingColorTexture"),
B._colorsTexture!==null&&St.setValue(L,
"batchingColorTexture",
B._colorsTexture,
je));
const Bn=X.morphAttributes;
if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&ae.update(B,
X,
En),
(Mn||Le.receiveShadow!==B.receiveShadow)&&(Le.receiveShadow=B.receiveShadow,
St.setValue(L,
"receiveShadow",
B.receiveShadow)),
j.isMeshGouraudMaterial&&j.envMap!==null&&(kn.envMap.value=ye,
kn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),
j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(kn.envMapIntensity.value=F.environmentIntensity),
Mn&&(St.setValue(L,
"toneMappingExposure",
x.toneMappingExposure),
Le.needsLights&&gE(kn,
sa),
se&&j.fog===!0&&ne.refreshFogUniforms(kn,
se),
ne.refreshMaterialUniforms(kn,
j,
D,
Y,
u.state.transmissionRenderTarget[b.id]),
zc.upload(L,
Fm(Le),
kn,
je)),
j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(zc.upload(L,
Fm(Le),
kn,
je),
j.uniformsNeedUpdate=!1),
j.isSpriteMaterial&&St.setValue(L,
"center",
B.center),
St.setValue(L,
"modelViewMatrix",
B.modelViewMatrix),
St.setValue(L,
"normalMatrix",
B.normalMatrix),
St.setValue(L,
"modelMatrix",
B.matrixWorld),
j.isShaderMaterial||j.isRawShaderMaterial){
const nn=j.uniformsGroups;
for(let hn=0,
Ju=nn.length;
hn<Ju;
hn++){
const $r=nn[hn];
Be.update($r,
En),
Be.bind($r,
En)
}

}
return En
}
function gE(b,
F){
b.ambientLightColor.needsUpdate=F,
b.lightProbe.needsUpdate=F,
b.directionalLights.needsUpdate=F,
b.directionalLightShadows.needsUpdate=F,
b.pointLights.needsUpdate=F,
b.pointLightShadows.needsUpdate=F,
b.spotLights.needsUpdate=F,
b.spotLightShadows.needsUpdate=F,
b.rectAreaLights.needsUpdate=F,
b.hemisphereLights.needsUpdate=F
}
function vE(b){
return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0
}
this.getActiveCubeFace=function(){
return A
}
,
this.getActiveMipmapLevel=function(){
return T
}
,
this.getRenderTarget=function(){
return C
}
,
this.setRenderTargetTextures=function(b,
F,
X){
const j=ve.get(b);
j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,
j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),
ve.get(b.texture).__webglTexture=F,
ve.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:X,
j.__hasExternalTextures=!0
}
,
this.setRenderTargetFramebuffer=function(b,
F){
const X=ve.get(b);
X.__webglFramebuffer=F,
X.__useDefaultFramebuffer=F===void 0
}
;
const _E=L.createFramebuffer();
this.setRenderTarget=function(b,
F=0,
X=0){
C=b,
A=F,
T=X;
let j=!0,
B=null,
se=!1,
pe=!1;
if(b){
const ye=ve.get(b);
if(ye.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(L.FRAMEBUFFER,
null),
j=!1;
else if(ye.__webglFramebuffer===void 0)je.setupRenderTarget(b);
else if(ye.__hasExternalTextures)je.rebindTextures(b,
ve.get(b.texture).__webglTexture,
ve.get(b.depthTexture).__webglTexture);
else if(b.depthBuffer){
const Re=b.depthTexture;
if(ye.__boundDepthTexture!==Re){
if(Re!==null&&ve.has(Re)&&(b.width!==Re.image.width||b.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
je.setupDepthRenderbuffer(b)
}

}
const Ie=b.texture;
(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(pe=!0);
const Ue=ve.get(b).__webglFramebuffer;
b.isWebGLCubeRenderTarget?(Array.isArray(Ue[F])?B=Ue[F][X]:B=Ue[F],
se=!0):b.samples>0&&je.useMultisampledRTT(b)===!1?B=ve.get(b).__webglMultisampledFramebuffer:Array.isArray(Ue)?B=Ue[X]:B=Ue,
R.copy(b.viewport),
N.copy(b.scissor),
k=b.scissorTest
}
else R.copy(te).multiplyScalar(D).floor(),
N.copy(ge).multiplyScalar(D).floor(),
k=Xe;
if(X!==0&&(B=_E),
Ae.bindFramebuffer(L.FRAMEBUFFER,
B)&&j&&Ae.drawBuffers(b,
B),
Ae.viewport(R),
Ae.scissor(N),
Ae.setScissorTest(k),
se){
const ye=ve.get(b.texture);
L.framebufferTexture2D(L.FRAMEBUFFER,
L.COLOR_ATTACHMENT0,
L.TEXTURE_CUBE_MAP_POSITIVE_X+F,
ye.__webglTexture,
X)
}
else if(pe){
const ye=F;
for(let Ie=0;
Ie<b.textures.length;
Ie++){
const Ue=ve.get(b.textures[Ie]);
L.framebufferTextureLayer(L.FRAMEBUFFER,
L.COLOR_ATTACHMENT0+Ie,
Ue.__webglTexture,
X,
ye)
}

}
else if(b!==null&&X!==0){
const ye=ve.get(b.texture);
L.framebufferTexture2D(L.FRAMEBUFFER,
L.COLOR_ATTACHMENT0,
L.TEXTURE_2D,
ye.__webglTexture,
X)
}
w=-1
}
,
this.readRenderTargetPixels=function(b,
F,
X,
j,
B,
se,
pe,
Se=0){
if(!(b&&b.isWebGLRenderTarget)){
console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
return
}
let ye=ve.get(b).__webglFramebuffer;
if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),
ye){
Ae.bindFramebuffer(L.FRAMEBUFFER,
ye);
try{
const Ie=b.textures[Se],
Ue=Ie.format,
Re=Ie.type;
if(!Ze.textureFormatReadable(Ue)){
console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
return
}
if(!Ze.textureTypeReadable(Re)){
console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
return
}
F>=0&&F<=b.width-j&&X>=0&&X<=b.height-B&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),
L.readPixels(F,
X,
j,
B,
Te.convert(Ue),
Te.convert(Re),
se))
}
finally{
const Ie=C!==null?ve.get(C).__webglFramebuffer:null;
Ae.bindFramebuffer(L.FRAMEBUFFER,
Ie)
}

}

}
,
this.readRenderTargetPixelsAsync=async function(b,
F,
X,
j,
B,
se,
pe,
Se=0){
if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
let ye=ve.get(b).__webglFramebuffer;
if(b.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),
ye)if(F>=0&&F<=b.width-j&&X>=0&&X<=b.height-B){
Ae.bindFramebuffer(L.FRAMEBUFFER,
ye);
const Ie=b.textures[Se],
Ue=Ie.format,
Re=Ie.type;
if(!Ze.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
if(!Ze.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
const Ke=L.createBuffer();
L.bindBuffer(L.PIXEL_PACK_BUFFER,
Ke),
L.bufferData(L.PIXEL_PACK_BUFFER,
se.byteLength,
L.STREAM_READ),
b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),
L.readPixels(F,
X,
j,
B,
Te.convert(Ue),
Te.convert(Re),
0);
const ot=C!==null?ve.get(C).__webglFramebuffer:null;
Ae.bindFramebuffer(L.FRAMEBUFFER,
ot);
const Tt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,
0);
return L.flush(),
await IR(L,
Tt,
4),
L.bindBuffer(L.PIXEL_PACK_BUFFER,
Ke),
L.getBufferSubData(L.PIXEL_PACK_BUFFER,
0,
se),
L.deleteBuffer(Ke),
L.deleteSync(Tt),
se
}
else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")
}
,
this.copyFramebufferToTexture=function(b,
F=null,
X=0){
const j=Math.pow(2,
-X),
B=Math.floor(b.image.width*j),
se=Math.floor(b.image.height*j),
pe=F!==null?F.x:0,
Se=F!==null?F.y:0;
je.setTexture2D(b,
0),
L.copyTexSubImage2D(L.TEXTURE_2D,
X,
0,
0,
pe,
Se,
B,
se),
Ae.unbindTexture()
}
;
const yE=L.createFramebuffer(),
xE=L.createFramebuffer();
this.copyTextureToTexture=function(b,
F,
X=null,
j=null,
B=0,
se=null){
se===null&&(B!==0?(Mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),
se=B,
B=0):se=0);
let pe,
Se,
ye,
Ie,
Ue,
Re,
Ke,
ot,
Tt;
const ht=b.isCompressedTexture?b.mipmaps[se]:b.image;
if(X!==null)pe=X.max.x-X.min.x,
Se=X.max.y-X.min.y,
ye=X.isBox3?X.max.z-X.min.z:1,
Ie=X.min.x,
Ue=X.min.y,
Re=X.isBox3?X.min.z:0;
else{
const Bn=Math.pow(2,
-B);
pe=Math.floor(ht.width*Bn),
Se=Math.floor(ht.height*Bn),
b.isDataArrayTexture?ye=ht.depth:b.isData3DTexture?ye=Math.floor(ht.depth*Bn):ye=1,
Ie=0,
Ue=0,
Re=0
}
j!==null?(Ke=j.x,
ot=j.y,
Tt=j.z):(Ke=0,
ot=0,
Tt=0);
const ct=Te.convert(F.format),
Le=Te.convert(F.type);
let xt;
F.isData3DTexture?(je.setTexture3D(F,
0),
xt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(je.setTexture2DArray(F,
0),
xt=L.TEXTURE_2D_ARRAY):(je.setTexture2D(F,
0),
xt=L.TEXTURE_2D),
L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,
F.flipY),
L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
F.premultiplyAlpha),
L.pixelStorei(L.UNPACK_ALIGNMENT,
F.unpackAlignment);
const Je=L.getParameter(L.UNPACK_ROW_LENGTH),
En=L.getParameter(L.UNPACK_IMAGE_HEIGHT),
Ls=L.getParameter(L.UNPACK_SKIP_PIXELS),
Mn=L.getParameter(L.UNPACK_SKIP_ROWS),
sa=L.getParameter(L.UNPACK_SKIP_IMAGES);
L.pixelStorei(L.UNPACK_ROW_LENGTH,
ht.width),
L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,
ht.height),
L.pixelStorei(L.UNPACK_SKIP_PIXELS,
Ie),
L.pixelStorei(L.UNPACK_SKIP_ROWS,
Ue),
L.pixelStorei(L.UNPACK_SKIP_IMAGES,
Re);
const St=b.isDataArrayTexture||b.isData3DTexture,
kn=F.isDataArrayTexture||F.isData3DTexture;
if(b.isDepthTexture){
const Bn=ve.get(b),
nn=ve.get(F),
hn=ve.get(Bn.__renderTarget),
Ju=ve.get(nn.__renderTarget);
Ae.bindFramebuffer(L.READ_FRAMEBUFFER,
hn.__webglFramebuffer),
Ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,
Ju.__webglFramebuffer);
for(let $r=0;
$r<ye;
$r++)St&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,
L.COLOR_ATTACHMENT0,
ve.get(b).__webglTexture,
B,
Re+$r),
L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,
L.COLOR_ATTACHMENT0,
ve.get(F).__webglTexture,
se,
Tt+$r)),
L.blitFramebuffer(Ie,
Ue,
pe,
Se,
Ke,
ot,
pe,
Se,
L.DEPTH_BUFFER_BIT,
L.NEAREST);
Ae.bindFramebuffer(L.READ_FRAMEBUFFER,
null),
Ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,
null)
}
else if(B!==0||b.isRenderTargetTexture||ve.has(b)){
const Bn=ve.get(b),
nn=ve.get(F);
Ae.bindFramebuffer(L.READ_FRAMEBUFFER,
yE),
Ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,
xE);
for(let hn=0;
hn<ye;
hn++)St?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,
L.COLOR_ATTACHMENT0,
Bn.__webglTexture,
B,
Re+hn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,
L.COLOR_ATTACHMENT0,
L.TEXTURE_2D,
Bn.__webglTexture,
B),
kn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,
L.COLOR_ATTACHMENT0,
nn.__webglTexture,
se,
Tt+hn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,
L.COLOR_ATTACHMENT0,
L.TEXTURE_2D,
nn.__webglTexture,
se),
B!==0?L.blitFramebuffer(Ie,
Ue,
pe,
Se,
Ke,
ot,
pe,
Se,
L.COLOR_BUFFER_BIT,
L.NEAREST):kn?L.copyTexSubImage3D(xt,
se,
Ke,
ot,
Tt+hn,
Ie,
Ue,
pe,
Se):L.copyTexSubImage2D(xt,
se,
Ke,
ot,
Ie,
Ue,
pe,
Se);
Ae.bindFramebuffer(L.READ_FRAMEBUFFER,
null),
Ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,
null)
}
else kn?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(xt,
se,
Ke,
ot,
Tt,
pe,
Se,
ye,
ct,
Le,
ht.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(xt,
se,
Ke,
ot,
Tt,
pe,
Se,
ye,
ct,
ht.data):L.texSubImage3D(xt,
se,
Ke,
ot,
Tt,
pe,
Se,
ye,
ct,
Le,
ht):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,
se,
Ke,
ot,
pe,
Se,
ct,
Le,
ht.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,
se,
Ke,
ot,
ht.width,
ht.height,
ct,
ht.data):L.texSubImage2D(L.TEXTURE_2D,
se,
Ke,
ot,
pe,
Se,
ct,
Le,
ht);
L.pixelStorei(L.UNPACK_ROW_LENGTH,
Je),
L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,
En),
L.pixelStorei(L.UNPACK_SKIP_PIXELS,
Ls),
L.pixelStorei(L.UNPACK_SKIP_ROWS,
Mn),
L.pixelStorei(L.UNPACK_SKIP_IMAGES,
sa),
se===0&&F.generateMipmaps&&L.generateMipmap(xt),
Ae.unbindTexture()
}
,
this.copyTextureToTexture3D=function(b,
F,
X=null,
j=null,
B=0){
return Mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),
this.copyTextureToTexture(b,
F,
X,
j,
B)
}
,
this.initRenderTarget=function(b){
ve.get(b).__webglFramebuffer===void 0&&je.setupRenderTarget(b)
}
,
this.initTexture=function(b){
b.isCubeTexture?je.setTextureCube(b,
0):b.isData3DTexture?je.setTexture3D(b,
0):b.isDataArrayTexture||b.isCompressedArrayTexture?je.setTexture2DArray(b,
0):je.setTexture2D(b,
0),
Ae.unbindTexture()
}
,
this.resetState=function(){
A=0,
T=0,
C=null,
Ae.reset(),
he.reset()
}
,
typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",
{
detail:this
}
))
}
get coordinateSystem(){
return Mi
}
get outputColorSpace(){
return this._outputColorSpace
}
set outputColorSpace(e){
this._outputColorSpace=e;
const n=this.getContext();
n.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),
n.unpackColorSpace=et._getUnpackColorSpace()
}

}
const D_={
type:"change"
}
,
Lm={
type:"start"
}
,
pE={
type:"end"
}
,
yc=new El,
L_=new gr,
JI=Math.cos(70*DR.DEG2RAD),
It=new z,
pn=2*Math.PI,
lt={
NONE:-1,
ROTATE:0,
DOLLY:1,
PAN:2,
TOUCH_ROTATE:3,
TOUCH_PAN:4,
TOUCH_DOLLY_PAN:5,
TOUCH_DOLLY_ROTATE:6
}
,
ff=1e-6;
class eN extends mP{
constructor(e,
n=null){
super(e,
n),
this.state=lt.NONE,
this.target=new z,
this.cursor=new z,
this.minDistance=0,
this.maxDistance=1/0,
this.minZoom=0,
this.maxZoom=1/0,
this.minTargetRadius=0,
this.maxTargetRadius=1/0,
this.minPolarAngle=0,
this.maxPolarAngle=Math.PI,
this.minAzimuthAngle=-1/0,
this.maxAzimuthAngle=1/0,
this.enableDamping=!1,
this.dampingFactor=.05,
this.enableZoom=!0,
this.zoomSpeed=1,
this.enableRotate=!0,
this.rotateSpeed=1,
this.keyRotateSpeed=1,
this.enablePan=!0,
this.panSpeed=1,
this.screenSpacePanning=!0,
this.keyPanSpeed=7,
this.zoomToCursor=!1,
this.autoRotate=!1,
this.autoRotateSpeed=2,
this.keys={
LEFT:"ArrowLeft",
UP:"ArrowUp",
RIGHT:"ArrowRight",
BOTTOM:"ArrowDown"
}
,
this.mouseButtons={
LEFT:So.ROTATE,
MIDDLE:So.DOLLY,
RIGHT:So.PAN
}
,
this.touches={
ONE:lo.ROTATE,
TWO:lo.DOLLY_PAN
}
,
this.target0=this.target.clone(),
this.position0=this.object.position.clone(),
this.zoom0=this.object.zoom,
this._domElementKeyEvents=null,
this._lastPosition=new z,
this._lastQuaternion=new As,
this._lastTargetPosition=new z,
this._quat=new As().setFromUnitVectors(e.up,
new z(0,
1,
0)),
this._quatInverse=this._quat.clone().invert(),
this._spherical=new s_,
this._sphericalDelta=new s_,
this._scale=1,
this._panOffset=new z,
this._rotateStart=new Ve,
this._rotateEnd=new Ve,
this._rotateDelta=new Ve,
this._panStart=new Ve,
this._panEnd=new Ve,
this._panDelta=new Ve,
this._dollyStart=new Ve,
this._dollyEnd=new Ve,
this._dollyDelta=new Ve,
this._dollyDirection=new z,
this._mouse=new Ve,
this._performCursorZoom=!1,
this._pointers=[],
this._pointerPositions={

}
,
this._controlActive=!1,
this._onPointerMove=nN.bind(this),
this._onPointerDown=tN.bind(this),
this._onPointerUp=iN.bind(this),
this._onContextMenu=uN.bind(this),
this._onMouseWheel=oN.bind(this),
this._onKeyDown=aN.bind(this),
this._onTouchStart=lN.bind(this),
this._onTouchMove=cN.bind(this),
this._onMouseDown=rN.bind(this),
this._onMouseMove=sN.bind(this),
this._interceptControlDown=dN.bind(this),
this._interceptControlUp=fN.bind(this),
this.domElement!==null&&this.connect(this.domElement),
this.update()
}
connect(e){
super.connect(e),
this.domElement.addEventListener("pointerdown",
this._onPointerDown),
this.domElement.addEventListener("pointercancel",
this._onPointerUp),
this.domElement.addEventListener("contextmenu",
this._onContextMenu),
this.domElement.addEventListener("wheel",
this._onMouseWheel,
{
passive:!1
}
),
this.domElement.getRootNode().addEventListener("keydown",
this._interceptControlDown,
{
passive:!0,
capture:!0
}
),
this.domElement.style.touchAction="none"
}
disconnect(){
this.domElement.removeEventListener("pointerdown",
this._onPointerDown),
this.domElement.removeEventListener("pointermove",
this._onPointerMove),
this.domElement.removeEventListener("pointerup",
this._onPointerUp),
this.domElement.removeEventListener("pointercancel",
this._onPointerUp),
this.domElement.removeEventListener("wheel",
this._onMouseWheel),
this.domElement.removeEventListener("contextmenu",
this._onContextMenu),
this.stopListenToKeyEvents(),
this.domElement.getRootNode().removeEventListener("keydown",
this._interceptControlDown,
{
capture:!0
}
),
this.domElement.style.touchAction="auto"
}
dispose(){
this.disconnect()
}
getPolarAngle(){
return this._spherical.phi
}
getAzimuthalAngle(){
return this._spherical.theta
}
getDistance(){
return this.object.position.distanceTo(this.target)
}
listenToKeyEvents(e){
e.addEventListener("keydown",
this._onKeyDown),
this._domElementKeyEvents=e
}
stopListenToKeyEvents(){
this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",
this._onKeyDown),
this._domElementKeyEvents=null)
}
saveState(){
this.target0.copy(this.target),
this.position0.copy(this.object.position),
this.zoom0=this.object.zoom
}
reset(){
this.target.copy(this.target0),
this.object.position.copy(this.position0),
this.object.zoom=this.zoom0,
this.object.updateProjectionMatrix(),
this.dispatchEvent(D_),
this.update(),
this.state=lt.NONE
}
update(e=null){
const n=this.object.position;
It.copy(n).sub(this.target),
It.applyQuaternion(this._quat),
this._spherical.setFromVector3(It),
this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),
this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,
this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,
this._spherical.phi+=this._sphericalDelta.phi);
let i=this.minAzimuthAngle,
r=this.maxAzimuthAngle;
isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=pn:i>Math.PI&&(i-=pn),
r<-Math.PI?r+=pn:r>Math.PI&&(r-=pn),
i<=r?this._spherical.theta=Math.max(i,
Math.min(r,
this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,
this._spherical.theta):Math.min(r,
this._spherical.theta)),
this._spherical.phi=Math.max(this.minPolarAngle,
Math.min(this.maxPolarAngle,
this._spherical.phi)),
this._spherical.makeSafe(),
this.enableDamping===!0?this.target.addScaledVector(this._panOffset,
this.dampingFactor):this.target.add(this._panOffset),
this.target.sub(this.cursor),
this.target.clampLength(this.minTargetRadius,
this.maxTargetRadius),
this.target.add(this.cursor);
let s=!1;
if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);
else{
const o=this._spherical.radius;
this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),
s=o!=this._spherical.radius
}
if(It.setFromSpherical(this._spherical),
It.applyQuaternion(this._quatInverse),
n.copy(this.target).add(It),
this.object.lookAt(this.target),
this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,
this._sphericalDelta.phi*=1-this.dampingFactor,
this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,
0,
0),
this._panOffset.set(0,
0,
0)),
this.zoomToCursor&&this._performCursorZoom){
let o=null;
if(this.object.isPerspectiveCamera){
const a=It.length();
o=this._clampDistance(a*this._scale);
const l=a-o;
this.object.position.addScaledVector(this._dollyDirection,
l),
this.object.updateMatrixWorld(),
s=!!l
}
else if(this.object.isOrthographicCamera){
const a=new z(this._mouse.x,
this._mouse.y,
0);
a.unproject(this.object);
const l=this.object.zoom;
this.object.zoom=Math.max(this.minZoom,
Math.min(this.maxZoom,
this.object.zoom/this._scale)),
this.object.updateProjectionMatrix(),
s=l!==this.object.zoom;
const c=new z(this._mouse.x,
this._mouse.y,
0);
c.unproject(this.object),
this.object.position.sub(c).add(a),
this.object.updateMatrixWorld(),
o=It.length()
}
else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),
this.zoomToCursor=!1;
o!==null&&(this.screenSpacePanning?this.target.set(0,
0,
-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(yc.origin.copy(this.object.position),
yc.direction.set(0,
0,
-1).transformDirection(this.object.matrix),
Math.abs(this.object.up.dot(yc.direction))<JI?this.object.lookAt(this.target):(L_.setFromNormalAndCoplanarPoint(this.object.up,
this.target),
yc.intersectPlane(L_,
this.target))))
}
else if(this.object.isOrthographicCamera){
const o=this.object.zoom;
this.object.zoom=Math.max(this.minZoom,
Math.min(this.maxZoom,
this.object.zoom/this._scale)),
o!==this.object.zoom&&(this.object.updateProjectionMatrix(),
s=!0)
}
return this._scale=1,
this._performCursorZoom=!1,
s||this._lastPosition.distanceToSquared(this.object.position)>ff||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ff||this._lastTargetPosition.distanceToSquared(this.target)>ff?(this.dispatchEvent(D_),
this._lastPosition.copy(this.object.position),
this._lastQuaternion.copy(this.object.quaternion),
this._lastTargetPosition.copy(this.target),
!0):!1
}
_getAutoRotationAngle(e){
return e!==null?pn/60*this.autoRotateSpeed*e:pn/60/60*this.autoRotateSpeed
}
_getZoomScale(e){
const n=Math.abs(e*.01);
return Math.pow(.95,
this.zoomSpeed*n)
}
_rotateLeft(e){
this._sphericalDelta.theta-=e
}
_rotateUp(e){
this._sphericalDelta.phi-=e
}
_panLeft(e,
n){
It.setFromMatrixColumn(n,
0),
It.multiplyScalar(-e),
this._panOffset.add(It)
}
_panUp(e,
n){
this.screenSpacePanning===!0?It.setFromMatrixColumn(n,
1):(It.setFromMatrixColumn(n,
0),
It.crossVectors(this.object.up,
It)),
It.multiplyScalar(e),
this._panOffset.add(It)
}
_pan(e,
n){
const i=this.domElement;
if(this.object.isPerspectiveCamera){
const r=this.object.position;
It.copy(r).sub(this.target);
let s=It.length();
s*=Math.tan(this.object.fov/2*Math.PI/180),
this._panLeft(2*e*s/i.clientHeight,
this.object.matrix),
this._panUp(2*n*s/i.clientHeight,
this.object.matrix)
}
else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,
this.object.matrix),
this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,
this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),
this.enablePan=!1)
}
_dollyOut(e){
this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),
this.enableZoom=!1)
}
_dollyIn(e){
this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),
this.enableZoom=!1)
}
_updateZoomParameters(e,
n){
if(!this.zoomToCursor)return;
this._performCursorZoom=!0;
const i=this.domElement.getBoundingClientRect(),
r=e-i.left,
s=n-i.top,
o=i.width,
a=i.height;
this._mouse.x=r/o*2-1,
this._mouse.y=-(s/a)*2+1,
this._dollyDirection.set(this._mouse.x,
this._mouse.y,
1).unproject(this.object).sub(this.object.position).normalize()
}
_clampDistance(e){
return Math.max(this.minDistance,
Math.min(this.maxDistance,
e))
}
_handleMouseDownRotate(e){
this._rotateStart.set(e.clientX,
e.clientY)
}
_handleMouseDownDolly(e){
this._updateZoomParameters(e.clientX,
e.clientX),
this._dollyStart.set(e.clientX,
e.clientY)
}
_handleMouseDownPan(e){
this._panStart.set(e.clientX,
e.clientY)
}
_handleMouseMoveRotate(e){
this._rotateEnd.set(e.clientX,
e.clientY),
this._rotateDelta.subVectors(this._rotateEnd,
this._rotateStart).multiplyScalar(this.rotateSpeed);
const n=this.domElement;
this._rotateLeft(pn*this._rotateDelta.x/n.clientHeight),
this._rotateUp(pn*this._rotateDelta.y/n.clientHeight),
this._rotateStart.copy(this._rotateEnd),
this.update()
}
_handleMouseMoveDolly(e){
this._dollyEnd.set(e.clientX,
e.clientY),
this._dollyDelta.subVectors(this._dollyEnd,
this._dollyStart),
this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),
this._dollyStart.copy(this._dollyEnd),
this.update()
}
_handleMouseMovePan(e){
this._panEnd.set(e.clientX,
e.clientY),
this._panDelta.subVectors(this._panEnd,
this._panStart).multiplyScalar(this.panSpeed),
this._pan(this._panDelta.x,
this._panDelta.y),
this._panStart.copy(this._panEnd),
this.update()
}
_handleMouseWheel(e){
this._updateZoomParameters(e.clientX,
e.clientY),
e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),
this.update()
}
_handleKeyDown(e){
let n=!1;
switch(e.code){
case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,
this.keyPanSpeed),
n=!0;
break;
case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,
-this.keyPanSpeed),
n=!0;
break;
case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,
0),
n=!0;
break;
case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,
0),
n=!0;
break
}
n&&(e.preventDefault(),
this.update())
}
_handleTouchStartRotate(e){
if(this._pointers.length===1)this._rotateStart.set(e.pageX,
e.pageY);
else{
const n=this._getSecondPointerPosition(e),
i=.5*(e.pageX+n.x),
r=.5*(e.pageY+n.y);
this._rotateStart.set(i,
r)
}

}
_handleTouchStartPan(e){
if(this._pointers.length===1)this._panStart.set(e.pageX,
e.pageY);
else{
const n=this._getSecondPointerPosition(e),
i=.5*(e.pageX+n.x),
r=.5*(e.pageY+n.y);
this._panStart.set(i,
r)
}

}
_handleTouchStartDolly(e){
const n=this._getSecondPointerPosition(e),
i=e.pageX-n.x,
r=e.pageY-n.y,
s=Math.sqrt(i*i+r*r);
this._dollyStart.set(0,
s)
}
_handleTouchStartDollyPan(e){
this.enableZoom&&this._handleTouchStartDolly(e),
this.enablePan&&this._handleTouchStartPan(e)
}
_handleTouchStartDollyRotate(e){
this.enableZoom&&this._handleTouchStartDolly(e),
this.enableRotate&&this._handleTouchStartRotate(e)
}
_handleTouchMoveRotate(e){
if(this._pointers.length==1)this._rotateEnd.set(e.pageX,
e.pageY);
else{
const i=this._getSecondPointerPosition(e),
r=.5*(e.pageX+i.x),
s=.5*(e.pageY+i.y);
this._rotateEnd.set(r,
s)
}
this._rotateDelta.subVectors(this._rotateEnd,
this._rotateStart).multiplyScalar(this.rotateSpeed);
const n=this.domElement;
this._rotateLeft(pn*this._rotateDelta.x/n.clientHeight),
this._rotateUp(pn*this._rotateDelta.y/n.clientHeight),
this._rotateStart.copy(this._rotateEnd)
}
_handleTouchMovePan(e){
if(this._pointers.length===1)this._panEnd.set(e.pageX,
e.pageY);
else{
const n=this._getSecondPointerPosition(e),
i=.5*(e.pageX+n.x),
r=.5*(e.pageY+n.y);
this._panEnd.set(i,
r)
}
this._panDelta.subVectors(this._panEnd,
this._panStart).multiplyScalar(this.panSpeed),
this._pan(this._panDelta.x,
this._panDelta.y),
this._panStart.copy(this._panEnd)
}
_handleTouchMoveDolly(e){
const n=this._getSecondPointerPosition(e),
i=e.pageX-n.x,
r=e.pageY-n.y,
s=Math.sqrt(i*i+r*r);
this._dollyEnd.set(0,
s),
this._dollyDelta.set(0,
Math.pow(this._dollyEnd.y/this._dollyStart.y,
this.zoomSpeed)),
this._dollyOut(this._dollyDelta.y),
this._dollyStart.copy(this._dollyEnd);
const o=(e.pageX+n.x)*.5,
a=(e.pageY+n.y)*.5;
this._updateZoomParameters(o,
a)
}
_handleTouchMoveDollyPan(e){
this.enableZoom&&this._handleTouchMoveDolly(e),
this.enablePan&&this._handleTouchMovePan(e)
}
_handleTouchMoveDollyRotate(e){
this.enableZoom&&this._handleTouchMoveDolly(e),
this.enableRotate&&this._handleTouchMoveRotate(e)
}
_addPointer(e){
this._pointers.push(e.pointerId)
}
_removePointer(e){
delete this._pointerPositions[e.pointerId];
for(let n=0;
n<this._pointers.length;
n++)if(this._pointers[n]==e.pointerId){
this._pointers.splice(n,
1);
return
}

}
_isTrackingPointer(e){
for(let n=0;
n<this._pointers.length;
n++)if(this._pointers[n]==e.pointerId)return!0;
return!1
}
_trackPointer(e){
let n=this._pointerPositions[e.pointerId];
n===void 0&&(n=new Ve,
this._pointerPositions[e.pointerId]=n),
n.set(e.pageX,
e.pageY)
}
_getSecondPointerPosition(e){
const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];
return this._pointerPositions[n]
}
_customWheelEvent(e){
const n=e.deltaMode,
i={
clientX:e.clientX,
clientY:e.clientY,
deltaY:e.deltaY
}
;
switch(n){
case 1:i.deltaY*=16;
break;
case 2:i.deltaY*=100;
break
}
return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),
i
}

}
function tN(t){
this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),
this.domElement.addEventListener("pointermove",
this._onPointerMove),
this.domElement.addEventListener("pointerup",
this._onPointerUp)),
!this._isTrackingPointer(t)&&(this._addPointer(t),
t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))
}
function nN(t){
this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))
}
function iN(t){
switch(this._removePointer(t),
this._pointers.length){
case 0:this.domElement.releasePointerCapture(t.pointerId),
this.domElement.removeEventListener("pointermove",
this._onPointerMove),
this.domElement.removeEventListener("pointerup",
this._onPointerUp),
this.dispatchEvent(pE),
this.state=lt.NONE;
break;
case 1:const e=this._pointers[0],
n=this._pointerPositions[e];
this._onTouchStart({
pointerId:e,
pageX:n.x,
pageY:n.y
}
);
break
}

}
function rN(t){
let e;
switch(t.button){
case 0:e=this.mouseButtons.LEFT;
break;
case 1:e=this.mouseButtons.MIDDLE;
break;
case 2:e=this.mouseButtons.RIGHT;
break;
default:e=-1
}
switch(e){
case So.DOLLY:if(this.enableZoom===!1)return;
this._handleMouseDownDolly(t),
this.state=lt.DOLLY;
break;
case So.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){
if(this.enablePan===!1)return;
this._handleMouseDownPan(t),
this.state=lt.PAN
}
else{
if(this.enableRotate===!1)return;
this._handleMouseDownRotate(t),
this.state=lt.ROTATE
}
break;
case So.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){
if(this.enableRotate===!1)return;
this._handleMouseDownRotate(t),
this.state=lt.ROTATE
}
else{
if(this.enablePan===!1)return;
this._handleMouseDownPan(t),
this.state=lt.PAN
}
break;
default:this.state=lt.NONE
}
this.state!==lt.NONE&&this.dispatchEvent(Lm)
}
function sN(t){
switch(this.state){
case lt.ROTATE:if(this.enableRotate===!1)return;
this._handleMouseMoveRotate(t);
break;
case lt.DOLLY:if(this.enableZoom===!1)return;
this._handleMouseMoveDolly(t);
break;
case lt.PAN:if(this.enablePan===!1)return;
this._handleMouseMovePan(t);
break
}

}
function oN(t){
this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(t.preventDefault(),
this.dispatchEvent(Lm),
this._handleMouseWheel(this._customWheelEvent(t)),
this.dispatchEvent(pE))
}
function aN(t){
this.enabled!==!1&&this._handleKeyDown(t)
}
function lN(t){
switch(this._trackPointer(t),
this._pointers.length){
case 1:switch(this.touches.ONE){
case lo.ROTATE:if(this.enableRotate===!1)return;
this._handleTouchStartRotate(t),
this.state=lt.TOUCH_ROTATE;
break;
case lo.PAN:if(this.enablePan===!1)return;
this._handleTouchStartPan(t),
this.state=lt.TOUCH_PAN;
break;
default:this.state=lt.NONE
}
break;
case 2:switch(this.touches.TWO){
case lo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;
this._handleTouchStartDollyPan(t),
this.state=lt.TOUCH_DOLLY_PAN;
break;
case lo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;
this._handleTouchStartDollyRotate(t),
this.state=lt.TOUCH_DOLLY_ROTATE;
break;
default:this.state=lt.NONE
}
break;
default:this.state=lt.NONE
}
this.state!==lt.NONE&&this.dispatchEvent(Lm)
}
function cN(t){
switch(this._trackPointer(t),
this.state){
case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;
this._handleTouchMoveRotate(t),
this.update();
break;
case lt.TOUCH_PAN:if(this.enablePan===!1)return;
this._handleTouchMovePan(t),
this.update();
break;
case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;
this._handleTouchMoveDollyPan(t),
this.update();
break;
case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;
this._handleTouchMoveDollyRotate(t),
this.update();
break;
default:this.state=lt.NONE
}

}
function uN(t){
this.enabled!==!1&&t.preventDefault()
}
function dN(t){
t.key==="Control"&&(this._controlActive=!0,
this.domElement.getRootNode().addEventListener("keyup",
this._interceptControlUp,
{
passive:!0,
capture:!0
}
))
}
function fN(t){
t.key==="Control"&&(this._controlActive=!1,
this.domElement.getRootNode().removeEventListener("keyup",
this._interceptControlUp,
{
passive:!0,
capture:!0
}
))
}
class hN extends en{
constructor(e=document.createElement("div")){
super(),
this.isCSS2DObject=!0,
this.element=e,
this.element.style.position="absolute",
this.element.style.userSelect="none",
this.element.setAttribute("draggable",
!1),
this.center=new Ve(.5,
.5),
this.addEventListener("removed",
function(){
this.traverse(function(n){
n.element instanceof n.element.ownerDocument.defaultView.Element&&n.element.parentNode!==null&&n.element.remove()
}
)
}
)
}
copy(e,
n){
return super.copy(e,
n),
this.element=e.element.cloneNode(!0),
this.center=e.center,
this
}

}
const qs=new z,
I_=new yt,
N_=new yt,
U_=new z,
O_=new z;
class pN{
constructor(e={

}
){
const n=this;
let i,
r,
s,
o;
const a={
objects:new WeakMap
}
,
l=e.element!==void 0?e.element:document.createElement("div");
l.style.overflow="hidden",
this.domElement=l,
this.getSize=function(){
return{
width:i,
height:r
}

}
,
this.render=function(_,
g){
_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),
g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),
I_.copy(g.matrixWorldInverse),
N_.multiplyMatrices(g.projectionMatrix,
I_),
d(_,
_,
g),
m(_)
}
,
this.setSize=function(_,
g){
i=_,
r=g,
s=i/2,
o=r/2,
l.style.width=_+"px",
l.style.height=g+"px"
}
;
function c(_){
_.isCSS2DObject&&(_.element.style.display="none");
for(let g=0,
p=_.children.length;
g<p;
g++)c(_.children[g])
}
function d(_,
g,
p){
if(_.visible===!1){
c(_);
return
}
if(_.isCSS2DObject){
qs.setFromMatrixPosition(_.matrixWorld),
qs.applyMatrix4(N_);
const u=qs.z>=-1&&qs.z<=1&&_.layers.test(p.layers)===!0,
y=_.element;
y.style.display=u===!0?"":"none",
u===!0&&(_.onBeforeRender(n,
g,
p),
y.style.transform="translate("+-100*_.center.x+"%,
"+-100*_.center.y+"%)translate("+(qs.x*s+s)+"px,
"+(-qs.y*o+o)+"px)",
y.parentNode!==l&&l.appendChild(y),
_.onAfterRender(n,
g,
p));
const v={
distanceToCameraSquared:f(p,
_)
}
;
a.objects.set(_,
v)
}
for(let u=0,
y=_.children.length;
u<y;
u++)d(_.children[u],
g,
p)
}
function f(_,
g){
return U_.setFromMatrixPosition(_.matrixWorld),
O_.setFromMatrixPosition(g.matrixWorld),
U_.distanceToSquared(O_)
}
function h(_){
const g=[];
return _.traverseVisible(function(p){
p.isCSS2DObject&&g.push(p)
}
),
g
}
function m(_){
const g=h(_).sort(function(u,
y){
if(u.renderOrder!==y.renderOrder)return y.renderOrder-u.renderOrder;
const v=a.objects.get(u).distanceToCameraSquared,
x=a.objects.get(y).distanceToCameraSquared;
return v-x
}
),
p=g.length;
for(let u=0,
y=g.length;
u<y;
u++)g[u].element.style.zIndex=p-u
}

}

}
function mN({
onToolClick:t,
onLoadingProgress:e,
activeView:n
}
){
const i=I.useRef(null),
r=I.useRef(null),
[s,
o]=I.useState(!1),
a=async()=>{
if(i.current)try{
e(10,
"初始化3D场景...");
const u=new rP,
y=new Wn(75,
window.innerWidth/window.innerHeight,
.1,
1e3);
y.position.set(0,
5,
30);
const v=new QI({
antialias:!0,
alpha:!0,
powerPreference:"high-performance"
}
);
v.setSize(window.innerWidth,
window.innerHeight),
v.setPixelRatio(Math.min(window.devicePixelRatio,
2)),
v.outputColorSpace=Cn,
v.toneMapping=zS,
v.toneMappingExposure=1.2,
i.current.appendChild(v.domElement);
const x=new pN;
x.setSize(window.innerWidth,
window.innerHeight),
x.domElement.style.position="absolute",
x.domElement.style.top="0px",
x.domElement.style.pointerEvents="none",
x.domElement.style.userSelect="none",
i.current.appendChild(x.domElement);
const E=new eN(y,
v.domElement);
E.enableDamping=!0,
E.dampingFactor=.05,
E.minDistance=8,
E.maxDistance=60,
E.enablePan=!1,
E.rotateSpeed=.5,
E.zoomSpeed=.8,
e(30,
"创建粒子系统...");
const A=await l(u);
e(50,
"构建星系...");
const{
starMeshes:T,
constellationGroups:C,
allConstellationsContainer:w,
interConnections:S
}
=await c(u),
R=new pP,
N=new Ve,
k=new hP;
r.current={
scene:u,
camera:y,
renderer:v,
labelRenderer:x,
controls:E,
particleSystem:A,
starMeshes:T,
constellationGroups:C,
allConstellationsContainer:w,
interConnections:S,
raycaster:R,
mouse:N,
clock:k
}
,
e(70,
"设置交互控制..."),
h(),
e(95,
"完成加载..."),
o(!0),
e(100,
"启动星云...")
}
catch(u){
console.error("Scene initialization failed:",
u)
}

}
,
l=async u=>{
const y=Math.min(8e3,
window.innerWidth*2),
v=new Float32Array(y*3),
x=new Float32Array(y*3),
E=new Float32Array(y),
A=new tt;
for(let S=0;
S<y;
S++){
const R=S*3,
N=40+Math.random()*80,
k=Math.random()*Math.PI*2,
U=Math.acos(2*Math.random()-1);
v[R]=N*Math.sin(U)*Math.cos(k),
v[R+1]=N*Math.sin(U)*Math.sin(k),
v[R+2]=N*Math.cos(U);
const W=.5+Math.random()*.3,
H=.4+Math.random()*.6,
Y=.3+Math.random()*.4;
A.setHSL(W,
H,
Y),
x[R]=A.r,
x[R+1]=A.g,
x[R+2]=A.b,
E[S]=.5+Math.random()*1.5
}
const T=new Nn;
T.setAttribute("position",
new In(v,
3)),
T.setAttribute("color",
new In(x,
3)),
T.setAttribute("size",
new In(E,
1));
const C=new oE({
size:.8,
sizeAttenuation:!0,
depthWrite:!1,
blending:co,
vertexColors:!0,
transparent:!0,
opacity:.8
}
),
w=new lP(T,
C);
return u.add(w),
w
}
,
c=async u=>{
const y=new Map(bv.map(C=>[C.id,
C])),
v=new Cr,
x=[],
E={

}
;
Ta.forEach((C,
w)=>{
const S=new Cr;
S.userData={
constellation:C,
isVisible:!0
}
;
const R=[];
C.tools.forEach((D,
G)=>{
const $=y.get(D);
if($){
const te=d($,
C.color),
ge=G/C.tools.length*Math.PI*2,
Xe=5+Math.random()*3,
ke=(Math.random()-.5)*4;
te.position.set(Math.cos(ge)*Xe,
ke,
Math.sin(ge)*Xe),
S.add(te),
x.push(te),
R.push(te.position)
}

}
),
f(S,
R,
C.color);
const N=new vr(8,
32,
16),
k=new tr({
uniforms:{
color:{
value:new tt(C.color)
}
,
viewVector:{
value:new z
}

}
,
vertexShader:`
          uniform vec3 viewVector;

          varying float intensity;

          void main() {

            vec3 vNormal = normalize( normalMatrix * normal );

            vec3 vNormel = normalize( normalMatrix * viewVector );

            intensity = pow( dot(vNormal,
 vNormel),
 3.0 );

            gl_Position = projectionMatrix * modelViewMatrix * vec4( position,
 1.0 );

          
}

        `,
fragmentShader:`
          uniform vec3 color;

          varying float intensity;

          void main() {

            vec3 glow = color * intensity;

            gl_FragColor = vec4( glow,
 intensity * 0.15 );

          
}

        `,
side:un,
blending:co,
transparent:!0
}
),
U=new Qt(N,
k);
S.add(U);
const W=15,
H=w/Ta.length*Math.PI*2,
Y=(Math.random()-.5)*10;
S.position.set(Math.cos(H)*W,
Y,
Math.sin(H)*W),
E[C.name]=S,
v.add(S)
}
);
const A=bv.filter(C=>C.isConnector),
T=new Cr;
return A.forEach(C=>{
if(C.categories&&C.categories.length>1){
const w=[];
if(C.categories.forEach(S=>{
const R=Ta.find(N=>S==="开发AI工具"&&N.name==="开发星系"||S==="内容创作"&&N.name==="内容星系"||S==="效率工具"&&N.name==="效率星系");
R&&E[R.name]&&E[R.name].children.forEach(k=>{
if(k.userData&&k.userData.tool&&k.userData.tool.id===C.id){
const U=new z;
k.getWorldPosition(U),
w.push(U)
}

}
)
}
),
w.length>1)for(let S=0;
S<w.length-1;
S++)for(let R=S+1;
R<w.length;
R++){
const N=[];
for(let Y=0;
Y<=30;
Y++){
const D=Y/30,
G=new z().lerpVectors(w[S],
w[R],
D),
$=Math.sin(D*Math.PI)*2;
G.y+=$,
N.push(G)
}
const U=new Nn().setFromPoints(N),
W=new ip({
color:9647082,
transparent:!0,
opacity:.3,
linewidth:3
}
),
H=new e_(U,
W);
T.add(H)
}

}

}
),
u.add(T),
u.add(v),
{
starMeshes:x,
constellationGroups:E,
allConstellationsContainer:v,
interConnections:T
}

}
,
d=(u,
y)=>{
const v=new Cr;
v.userData={
tool:u,
originalScale:1
}
;
const x=new vr(1.2,
8,
8),
E=new uo({
transparent:!0,
opacity:0,
depthWrite:!1
}
),
A=new Qt(x,
E);
v.add(A);
const T=new vr(.4,
16,
12),
C=new vr(.7,
16,
12),
w=new vr(1,
12,
8),
S=new uo({
color:y,
transparent:!0,
opacity:1
}
),
R=new uo({
color:y,
transparent:!0,
opacity:.4,
blending:co
}
),
N=new uo({
color:y,
transparent:!0,
opacity:.2,
blending:co
}
),
k=new Qt(T,
S),
U=new Qt(C,
R),
W=new Qt(w,
N);
v.add(k),
v.add(U),
v.add(W);
const H=gh[u.id],
Y=vh[u.id]||u.icon,
D=document.createElement("div");
D.innerHTML=`
      <div style="
        background: rgba(0,
 0,
 0,
 0.85);

        color: white;

        padding: 6px 10px;

        border-radius: 10px;

        font-size: 13px;

        font-weight: 500;

        backdrop-filter: blur(15px);

        border: 1px solid rgba(255,
 255,
 255,
 0.25);

        white-space: nowrap;

        text-shadow: 0 1px 3px rgba(0,
 0,
 0,
 0.6);

        box-shadow: 0 4px 12px rgba(0,
 0,
 0,
 0.4);

        transform: translateY(-20px);

        display: flex;

        align-items: center;

        gap: 6px;

      ">
        ${
H?`<img src="${
H
}
" style="width: 16px;
 height: 16px;
 filter: brightness(0) invert(1);
" onerror="this.style.display='none';
 this.nextElementSibling.style.display='inline';
" />`:""
}

        <span style="${
H?"display:none;
":""
}
">${
Y
}
</span>
        ${
u.name
}

      </div>
    `;
const G=new hN(D);
return G.position.set(0,
1.2,
0),
v.add(G),
v
}
,
f=(u,
y,
v)=>{
if(!(y.length<2))for(let x=0;
x<y.length;
x++){
const E=(x+1)%y.length,
A=y[x],
T=y[E],
C=[],
w=20;
for(let k=0;
k<=w;
k++){
const U=k/w,
W=new z().lerpVectors(A,
T,
U),
H=Math.sin(U*Math.PI)*.5;
W.y+=H,
C.push(W)
}
const S=new Nn().setFromPoints(C),
R=new ip({
color:v,
transparent:!0,
opacity:.4,
linewidth:2
}
),
N=new e_(S,
R);
u.add(N)
}

}
,
h=()=>{
if(!r.current||!i.current)return;
const u=()=>{
if(!r.current)return;
const v=window.innerWidth,
x=window.innerHeight;
r.current.camera.aspect=v/x,
r.current.camera.updateProjectionMatrix(),
r.current.renderer.setSize(v,
x),
r.current.labelRenderer.setSize(v,
x)
}
,
y=v=>{
if(!r.current)return;
v.preventDefault();
const x=r.current.renderer.domElement.getBoundingClientRect(),
E="clientX"in v?v.clientX:v.touches&&v.touches[0]?v.touches[0].clientX:v.changedTouches[0].clientX,
A="clientY"in v?v.clientY:v.touches&&v.touches[0]?v.touches[0].clientY:v.changedTouches[0].clientY;
r.current.mouse.x=(E-x.left)/x.width*2-1,
r.current.mouse.y=-((A-x.top)/x.height)*2+1,
r.current.raycaster.setFromCamera(r.current.mouse,
r.current.camera);
const T=r.current.raycaster.intersectObjects(r.current.starMeshes,
!0);
if(T.length>0){
const C=T[0].object.parent;
C&&C.userData&&C.userData.tool&&(t(C.userData.tool),
navigator.vibrate&&navigator.vibrate(50))
}

}
;
return window.addEventListener("resize",
u),
i.current.addEventListener("click",
y),
i.current.addEventListener("touchend",
y),
()=>{
window.removeEventListener("resize",
u),
i.current&&(i.current.removeEventListener("click",
y),
i.current.removeEventListener("touchend",
y))
}

}
,
m=()=>{
if(!r.current)return;
requestAnimationFrame(m);
const u=r.current.clock.getDelta(),
y=r.current.clock.getElapsedTime();
r.current.particleSystem&&(r.current.particleSystem.rotation.y+=u*.05,
r.current.particleSystem.rotation.x+=u*.02),
Object.values(r.current.constellationGroups).forEach((v,
x)=>{
v.userData.isVisible&&(v.rotation.y+=u*(.1+x*.02))
}
),
r.current.starMeshes.forEach((v,
x)=>{
const E=1+Math.sin(y*2+x*.5)*.1;
v.scale.setScalar(E*(v.userData.originalScale||1));
const A=v.children.find(T=>T instanceof Qt&&T.geometry instanceof vr&&T.geometry.parameters.radius===1);
if(A&&A instanceof Qt){
const T=A.material;
T.opacity=.2+Math.sin(y*3+x)*.1
}

}
),
r.current.controls.update(),
r.current.renderer.render(r.current.scene,
r.current.camera),
r.current.labelRenderer.render(r.current.scene,
r.current.camera)
}
,
_=()=>{
r.current&&(Object.values(r.current.constellationGroups).forEach(u=>{
u.visible=!0,
u.userData.isVisible=!0
}
),
r.current.interConnections&&(r.current.interConnections.visible=!0),
p(new z(0,
5,
30),
new z(0,
0,
0)))
}
,
g=u=>{
if(!r.current)return;
const y=r.current.constellationGroups[u];
if(!y)return;
Object.entries(r.current.constellationGroups).forEach(([S,
R])=>{
R.visible=S===u,
R.userData.isVisible=S===u
}
),
r.current.interConnections&&(r.current.interConnections.visible=!1);
const v=new na().setFromObject(y),
x=v.getCenter(new z),
E=v.getSize(new z),
A=Math.max(E.x,
E.y,
E.z),
T=r.current.camera.fov*(Math.PI/180),
C=Math.abs(A/Math.sin(T/2))*1.5,
w=x.clone();
w.z+=C,
w.y+=2,
p(w,
x)
}
,
p=(u,
y,
v=2e3)=>{
if(!r.current)return;
const x=r.current.camera.position.clone(),
E=r.current.controls.target.clone(),
A=Date.now(),
T=()=>{
if(!r.current)return;
const C=Date.now()-A,
w=Math.min(C/v,
1),
R=(N=>N<.5?4*N*N*N:(N-1)*(2*N-2)*(2*N-2)+1)(w);
r.current.camera.position.lerpVectors(x,
u,
R),
r.current.controls.target.lerpVectors(E,
y,
R),
r.current.controls.update(),
w<1&&requestAnimationFrame(T)
}
;
T()
}
;
return I.useEffect(()=>(a(),
()=>{
r.current&&(r.current.renderer.dispose(),
i.current&&(i.current.innerHTML=""))
}
),
[]),
I.useEffect(()=>{
s&&m()
}
,
[s]),
I.useEffect(()=>{
n==="global"?_():Ta.some(u=>u.name===n)&&g(n)
}
,
[n,
s]),
{
containerRef:i,
isInitialized:s
}

}
function F_(){
const[t,
e]=I.useState(0),
[n,
i]=I.useState("正在初始化星云..."),
[r,
s]=I.useState(!0),
[o,
a]=I.useState(null),
[l,
c]=I.useState(!1),
[d,
f]=I.useState("global"),
[h,
m]=I.useState(!0),
{
containerRef:_,
isInitialized:g
}
=mN({
onToolClick:v=>{
a(v),
c(!0)
}
,
onLoadingProgress:(v,
x)=>{
e(v),
i(x),
v>=100&&setTimeout(()=>{
s(!1)
}
,
500)
}
,
activeView:d
}
);
I.useEffect(()=>{
const v=setTimeout(()=>{
m(!1)
}
,
5e3);
return()=>clearTimeout(v)
}
,
[]),
I.useEffect(()=>{
const v=x=>{
switch(x.code){
case"Escape":c(!1);
break;
case"KeyG":f("global");
break;
case"Digit1":f("开发星系");
break;
case"Digit2":f("内容星系");
break;
case"Digit3":f("效率星系");
break
}

}
;
return document.addEventListener("keydown",
v),
()=>document.removeEventListener("keydown",
v)
}
,
[]);
const p=()=>{
c(!1),
a(null)
}
,
u=()=>{
f("global")
}
,
y=v=>{
f(v)
}
;
return q.jsxs("div",
{
className:"relative w-full h-full",
children:[q.jsx(lC,
{
isVisible:r,
progress:t,
text:n
}
),
q.jsx("div",
{
ref:_,
className:"ai-nebula-container",
role:"application",
"aria-label":"sam的3D AI工具星系可视化"
}
),
q.jsxs("div",
{
className:"ui-overlay",
children:[q.jsxs("header",
{
className:"header-section",
children:[q.jsx("h1",
{
className:"main-title",
children:"sam的AI工具星云"
}
),
q.jsx("p",
{
className:"subtitle",
children:"sam的AI工具交互知识图谱 | Interactive AI Tools Knowledge Graph"
}
)]
}
),
q.jsx(bC,
{
activeView:d,
onGlobalView:u,
onConstellationView:y
}
),
q.jsx("div",
{
className:`instruction-text ${
h?"":"fade-out"
}
`,
role:"status",
"aria-live":"polite",
children:"拖拽可旋转，点击星辰可探索 | Drag to rotate,
 click stars to explore"
}
)]
}
),
q.jsx(TC,
{
tool:o,
isVisible:l,
onClose:p
}
),
q.jsx("div",
{
className:"fps-monitor",
id:"fps-monitor",
children:"FPS: --"
}
)]
}
)
}
function gN(){
return q.jsxs(wT,
{
children:[q.jsx(ev,
{
path:"/",
component:F_
}
),
q.jsx(ev,
{
path:"*",
component:F_
}
)]
}
)
}
function vN(){
return q.jsx(qT,
{
client:ZT,
children:q.jsxs(oC,
{
children:[q.jsx(N1,
{

}
),
q.jsx(gN,
{

}
)]
}
)
}
)
}
sx(document.getElementById("root")).render(q.jsx(vN,
{

}
));

