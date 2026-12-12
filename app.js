/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tg=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vg=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Gw=function(n){let e=[],t=0,r=0;for(;t<n.length;){let s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){let i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=n[t++],o=n[t++],c=n[t++],u=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Sg={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){let i=n[s],o=s+1<n.length,c=o?n[s+1]:0,u=s+2<n.length,l=u?n[s+2]:0,B=i>>2,d=(i&3)<<4|c>>4,E=(c&15)<<2|l>>6,T=l&63;u||(T=64,o||(E=64)),r.push(t[B],t[d],t[E],t[T])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(vg(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Gw(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){let i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;let l=s<n.length?t[n.charAt(s)]:64;++s;let d=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||l==null||d==null)throw new Dl;let E=i<<2|c>>4;if(r.push(E),l!==64){let T=c<<4&240|l>>2;if(r.push(T),d!==64){let g=l<<6&192|d;r.push(g)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Dl=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Hw=function(n){let e=vg(n);return Sg.encodeByteArray(e,!0)},Mi=function(n){return Hw(n).replace(/\./g,"")},Oa=function(n){try{return Sg.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rg(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qw=()=>Rg().__FIREBASE_DEFAULTS__,jw=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Kw=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,zw=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,bg=new Set;function yl(n){bg.has(n)||(bg.add(n),console.warn(`[@firebase/util] ${n}`))}function Jw(n){if(typeof n!="string")return!1;let e=zw.exec(n);if(!e)return!1;let t=Number(e[1]);return t>=1&&t<=65535}function Ww(n){if(!n||typeof n!="object"||Array.isArray(n))return;let e=n;if("forceEnvironment"in e&&(yl("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!Kw.test(t))yl(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let r of Object.keys(e.emulatorHosts)){let s=e.emulatorHosts[r];Jw(s)||(yl(`Ignoring \`emulatorHosts.${r}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${r}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[r])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var Qw=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Oa(n[1]);return e?Ww(JSON.parse(e)):void 0},xa=()=>{try{return Tg()||qw()||jw()||Qw()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Tl=n=>xa()?.emulatorHosts?.[n],Pg=n=>{let e=Tl(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},bl=()=>xa()?.config,Al=n=>xa()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ps=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ng(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Mi(JSON.stringify(t)),Mi(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ke(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Og(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ke())}function $w(){let n=xa()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function xg(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Fg(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Lg(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function kg(){let n=Ke();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Vg(){return!$w()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function vl(){try{return typeof indexedDB=="object"}catch{return!1}}function Mg(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yw="FirebaseError",Tt=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Yw,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,mn.prototype.create)}},mn=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Xw(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new Tt(s,c,r)}};function Xw(n,e){try{let t=0,r="";for(;t<n.length;){let s=n.indexOf("{$",t);if(s===-1){r+=n.substring(t);break}let i=n.indexOf("}",s+2);if(i===-1){r+=n.substring(t);break}let o=n.substring(s+2,i),c=e[o];r+=n.substring(t,s)+(c!=null?String(c):`<${o}?>`),t=i+1}return r}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ug(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Gt(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let s of t){if(!r.includes(s))return!1;let i=n[s],o=e[s];if(Ag(i)&&Ag(o)){if(!Gt(i,o))return!1}else if(i!==o)return!1}for(let s of r)if(!t.includes(s))return!1;return!0}function Ag(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gs(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function ms(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Cs(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gg(n,e){let t=new Il(n,e);return t.subscribe.bind(t)}var Il=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Zw(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=wl),s.error===void 0&&(s.error=wl),s.complete===void 0&&(s.complete=wl);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Zw(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function wl(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lv=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ae(n){return n&&n._delegate?n._delegate:n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _r(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Fa(n){return(await fetch(n,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ot=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sl=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new ps;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(tD(e))try{this.getOrInitializeService({instanceIdentifier:yr})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=yr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=yr){return this.instances.has(e)}getOptions(e=yr){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[i,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);let i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:eD(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=yr){return this.component?this.component.multipleInstances?e:yr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function eD(n){return n===yr?void 0:n}function tD(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var La=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Sl(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hg;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(Hg||(Hg={}));var qg;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(qg||(qg={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nD=[],ae;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ae||(ae={}));var rD={debug:ae.DEBUG,verbose:ae.VERBOSE,info:ae.INFO,warn:ae.WARN,error:ae.ERROR,silent:ae.SILENT},sD=ae.INFO,iD={[ae.DEBUG]:"log",[ae.VERBOSE]:"log",[ae.INFO]:"info",[ae.WARN]:"warn",[ae.ERROR]:"error"},oD=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),s=iD[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},$n=class{constructor(e){this.name=e,this._logLevel=sD,this._logHandler=oD,this._userLogHandler=null,nD.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ae))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?rD[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ae.DEBUG,...e),this._logHandler(this,ae.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ae.VERBOSE,...e),this._logHandler(this,ae.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ae.INFO,...e),this._logHandler(this,ae.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ae.WARN,...e),this._logHandler(this,ae.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ae.ERROR,...e),this._logHandler(this,ae.ERROR,...e)}};var aD=(n,e)=>e.some(t=>n instanceof t),jg,Kg;function cD(){return jg||(jg=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function uD(){return Kg||(Kg=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var zg=new WeakMap,Pl=new WeakMap,Jg=new WeakMap,Rl=new WeakMap,Ol=new WeakMap;function lD(n){let e=new Promise((t,r)=>{let s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(en(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&zg.set(t,n)}).catch(()=>{}),Ol.set(e,n),e}function hD(n){if(Pl.has(n))return;let e=new Promise((t,r)=>{let s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Pl.set(n,e)}var Nl={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Pl.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Jg.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return en(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Wg(n){Nl=n(Nl)}function BD(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(ka(this),e,...t);return Jg.set(r,e.sort?e.sort():[e]),en(r)}:uD().includes(n)?function(...e){return n.apply(ka(this),e),en(zg.get(this))}:function(...e){return en(n.apply(ka(this),e))}}function fD(n){return typeof n=="function"?BD(n):(n instanceof IDBTransaction&&hD(n),aD(n,cD())?new Proxy(n,Nl):n)}function en(n){if(n instanceof IDBRequest)return lD(n);if(Rl.has(n))return Rl.get(n);let e=fD(n);return e!==n&&(Rl.set(n,e),Ol.set(e,n)),e}var ka=n=>Ol.get(n);function $g(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){let o=indexedDB.open(n,e),c=en(o);return r&&o.addEventListener("upgradeneeded",u=>{r(en(o.result),u.oldVersion,u.newVersion,en(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),c}var dD=["get","getKey","getAll","getAllKeys","count"],pD=["put","add","delete","clear"],xl=new Map;function Qg(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(xl.get(e))return xl.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,s=pD.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||dD.includes(t)))return;let i=async function(o,...c){let u=this.transaction(o,s?"readwrite":"readonly"),l=u.store;return r&&(l=l.index(c.shift())),(await Promise.all([l[t](...c),s&&u.done]))[0]};return xl.set(e,i),i}Wg(n=>({...n,get:(e,t,r)=>Qg(e,t)||n.get(e,t,r),has:(e,t)=>!!Qg(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ll=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(gD(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function gD(n){return n.getComponent()?.type==="VERSION"}var kl="@firebase/app",Yg="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tn=new $n("@firebase/app"),mD="@firebase/app-compat",CD="@firebase/analytics-compat",ED="@firebase/analytics",_D="@firebase/app-check-compat",yD="@firebase/app-check",wD="@firebase/auth",DD="@firebase/auth-compat",ID="@firebase/crashlytics",TD="@firebase/database",bD="@firebase/data-connect",AD="@firebase/database-compat",vD="@firebase/functions",SD="@firebase/functions-compat",RD="@firebase/installations",PD="@firebase/installations-compat",ND="@firebase/messaging",OD="@firebase/messaging-compat",xD="@firebase/performance",FD="@firebase/performance-compat",LD="@firebase/remote-config",kD="@firebase/remote-config-compat",VD="@firebase/storage",MD="@firebase/storage-compat",UD="@firebase/firestore",GD="@firebase/ai",HD="@firebase/firestore-compat",qD="firebase",jD="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vl="[DEFAULT]",KD={[kl]:"fire-core",[mD]:"fire-core-compat",[ED]:"fire-analytics",[CD]:"fire-analytics-compat",[yD]:"fire-app-check",[_D]:"fire-app-check-compat",[wD]:"fire-auth",[DD]:"fire-auth-compat",[ID]:"fire-cls",[TD]:"fire-rtdb",[bD]:"fire-data-connect",[AD]:"fire-rtdb-compat",[vD]:"fire-fn",[SD]:"fire-fn-compat",[RD]:"fire-iid",[PD]:"fire-iid-compat",[ND]:"fire-fcm",[OD]:"fire-fcm-compat",[xD]:"fire-perf",[FD]:"fire-perf-compat",[LD]:"fire-rc",[kD]:"fire-rc-compat",[VD]:"fire-gcs",[MD]:"fire-gcs-compat",[UD]:"fire-fst",[HD]:"fire-fst-compat",[GD]:"fire-vertex","fire-js":"fire-js",[qD]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ma=new Map,zD=new Map,Ml=new Map;function Xg(n,e){try{n.container.addComponent(e)}catch(t){tn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Yn(n){let e=n.name;if(Ml.has(e))return tn.debug(`There were multiple attempts to register component ${e}.`),!1;Ml.set(e,n);for(let t of Ma.values())Xg(t,n);for(let t of zD.values())Xg(t,n);return!0}function Gi(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function mt(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var JD={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Cn=new mn("app","Firebase",JD);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ul=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Ot("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Cn.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xn=jD;function jl(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:Vl,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw Cn.create("bad-app-name",{appName:String(s)});if(t||(t=bl()),!t)throw Cn.create("no-options");let i=Ma.get(s);if(i)if(Gt(t,i.options)){if(Gt(r,i.config))return i;throw Cn.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(r)})}else throw Cn.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let o=new La(s);for(let u of Ml.values())o.addComponent(u);let c=new Ul(t,r,o);return Ma.set(s,c),c}function Ua(n=Vl){let e=Ma.get(n);if(!e&&n===Vl&&bl())return jl();if(!e)throw Cn.create("no-app",{appName:n});return e}function Ht(n,e,t){let r=KD[n]??n;t&&(r+=`-${t}`);let s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),tn.warn(o.join(" "));return}Yn(new Ot(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var WD="firebase-heartbeat-database",QD=1,Ui="firebase-heartbeat-store",Fl=null;function nm(){return Fl||(Fl=$g(WD,QD,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ui)}catch(t){console.warn(t)}}}}).catch(n=>{throw Cn.create("idb-open",{originalErrorMessage:n.message})})),Fl}async function $D(n){try{let t=(await nm()).transaction(Ui),r=await t.objectStore(Ui).get(rm(n));return await t.done,r}catch(e){if(e instanceof Tt)tn.warn(e.message);else{let t=Cn.create("idb-get",{originalErrorMessage:e?.message});tn.warn(t.message)}}}async function Zg(n,e){try{let r=(await nm()).transaction(Ui,"readwrite");await r.objectStore(Ui).put(e,rm(n)),await r.done}catch(t){if(t instanceof Tt)tn.warn(t.message);else{let r=Cn.create("idb-set",{originalErrorMessage:t?.message});tn.warn(r.message)}}}function rm(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YD=1024,XD=30,Gl=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Hl(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=em();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(s=>s.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>XD){let s=eI(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){tn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=em(),{heartbeatsToSend:t,unsentEntries:r}=ZD(this._heartbeatsCache.heartbeats),s=Mi(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return tn.warn(e),""}}};function em(){return new Date().toISOString().substring(0,10)}function ZD(n,e=YD){let t=[],r=n.slice();for(let s of n){let i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),tm(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),tm(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Hl=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return vl()?Mg().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await $D(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Zg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Zg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function tm(n){return Mi(JSON.stringify({version:2,heartbeats:n})).length}function eI(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tI(n){Yn(new Ot("platform-logger",e=>new Ll(e),"PRIVATE")),Yn(new Ot("heartbeat",e=>new Gl(e),"PRIVATE")),Ht(kl,Yg,n),Ht(kl,Yg,"esm2020"),Ht("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ql="firebase-js-sdk-policy",nI=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Va,sm=!1;function im(n){if(!nI.some(t=>n.startsWith(t)&&(n.length===t.length||n.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);return n}function rI(){if(Va===void 0){Va=null;let n=typeof window<"u"?window.trustedTypes:void 0;if(n?.createPolicy)try{Va=n.createPolicy(ql,{createScriptURL:im})}catch{sm=!0}}return Va}function om(n,e){im(e);let t=rI();if(t){n.src=t.createScriptURL(e);return}try{n.src=e}catch(r){throw sm&&tn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${ql}" Trusted Types policy. To fix this, add "${ql}" to the trusted-types directive of the page's Content-Security-Policy.`),r}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */tI("");var sI="firebase",iI="13.5.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ht(sI,iI,"app");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Am(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var vm=Am,Sm=new mn("auth","Firebase",Am());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ja=new $n("@firebase/auth");function ji(n,...e){Ja.logLevel<=ae.WARN&&Ja.warn(`Auth (${Xn}): ${n}`,...e)}function Ha(n,...e){Ja.logLevel<=ae.ERROR&&Ja.error(`Auth (${Xn}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qt(n,...e){throw ph(n,...e)}function rn(n,...e){return ph(n,...e)}function Wa(n,e,t){let r={...vm(),[e]:t};return new mn("auth","Firebase",r).create(e,{appName:n.name})}function yn(n){return Wa(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ph(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Sm.create(n,...e)}function W(n,e,...t){if(!n)throw ph(e,...t)}function nn(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Ha(e),new Error(e)}function wn(n,e){n||nn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yl(){return typeof self<"u"&&self.location?.href||""}function oI(){return am()==="http:"||am()==="https:"}function am(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(oI()||Fg()||"connection"in navigator)?navigator.onLine:!0}function cI(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,wn(t>e,"Short delay should be less than long delay!"),this.isMobile=Og()||Lg()}get(){return aI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gh(n,e){wn(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qa=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;nn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;nn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;nn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lI=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],hI=new Dr(3e4,6e4);function Oe(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function et(n,e,t,r,s={}){return Rm(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});let c=gs({...o,key:n.config.apiKey}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:u,...i};return xg()||(l.referrerPolicy="strict-origin-when-cross-origin"),n.emulatorConfig&&_r(n.emulatorConfig.host)&&(l.credentials="include"),Qa.fetch()(await Pm(n,n.config.apiHost,t,c),l)})}async function Rm(n,e,t){n._canInitEmulator=!1;let r={...uI,...e};try{let s=new Xl(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let o=await i.json();if("needConfirmation"in o)throw qi(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{let c=i.ok?o.errorMessage:o.error.message,[u,l]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw qi(n,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw qi(n,"email-already-in-use",o);if(u==="USER_DISABLED")throw qi(n,"user-disabled",o);let B=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw Wa(n,B,l);qt(n,B)}}catch(s){if(s instanceof Tt)throw s;qt(n,"network-request-failed",{message:String(s)})}}async function er(n,e,t,r,s={}){let i=await et(n,e,t,r,s);return"mfaPendingCredential"in i&&qt(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function Pm(n,e,t,r){let s=`${e}${t}?${r}`,i=n,o=i.config.emulator?gh(n.config,s):`${n.config.apiScheme}://${s}`;return lI.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function BI(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Xl=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(rn(this.auth,"network-request-failed")),hI.get())})}};function qi(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let s=rn(n,e,r);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cm(n){return n!==void 0&&n.enterprise!==void 0}var $a=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return BI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Nm(n,e){return et(n,"GET","/v2/recaptchaConfig",Oe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fI(n,e){return et(n,"POST","/v1/accounts:delete",e)}async function Ya(n,e){return et(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ki(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Om(n,e=!1){let t=Ae(n),r=await t.getIdToken(e),s=mh(r);W(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,o=i?.sign_in_provider;return{claims:s,token:r,authTime:Ki(Kl(s.auth_time)),issuedAtTime:Ki(Kl(s.iat)),expirationTime:Ki(Kl(s.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Kl(n){return Number(n)*1e3}function mh(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Ha("JWT malformed, contained fewer than 3 sections"),null;try{let s=Oa(t);return s?JSON.parse(s):(Ha("Failed to decode base64 JWT payload"),null)}catch(s){return Ha("Caught error parsing JWT payload as JSON",s?.toString()),null}}function um(n){let e=mh(n);return W(e,"internal-error"),W(typeof e.exp<"u","internal-error"),W(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw xm(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function xm(n){return n instanceof Tt?n.code==="auth/user-disabled"||n.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zl=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $i=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ki(this.lastLoginAt),this.creationTime=Ki(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xa(n){let e=n.auth,t=await n.getIdToken(),r=await Qi(n,Ya(e,{idToken:t}));W(r?.users.length,e,"internal-error");let s=r.users[0];n._notifyReloadListener(s);let i=s.providerUserInfo?.length?Lm(s.providerUserInfo):[],o=dI(n.providerData,i),c=n.isAnonymous,u=!(n.email&&s.passwordHash)&&!o?.length,l=c?u:!1,B={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new $i(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(n,B)}async function Fm(n){let e=Ae(n);await Xa(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function dI(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Lm(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pI(n,e){let t=await Rm(n,{},async()=>{let r=gs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=await Pm(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&_r(n.emulatorConfig.host)&&(u.credentials="include"),Qa.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function gI(n,e){return et(n,"POST","/v2/accounts:revokeToken",Oe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zi=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){W(e.idToken,"internal-error"),W(typeof e.idToken<"u","internal-error"),W(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):um(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){W(e.length!==0,"internal-error");let t=um(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(W(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:s,expiresIn:i}=await pI(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new n;return r&&(W(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(W(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(W(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return nn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zn(n,e){W(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var En=class n{constructor({uid:e,auth:t,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new Zl(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new $i(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Qi(this,this.stsTokenManager.getToken(this.auth,e));if(W(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(r){ji(`Failed to persist refreshed token: ${r}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return Om(this,e)}reload(){return Fm(this)}_assign(e){this!==e&&(W(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){W(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Xa(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(mt(this.auth.app))return Promise.reject(yn(this.auth));let e=await this.getIdToken();return await Qi(this,fI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,o=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,l=t.createdAt??void 0,B=t.lastLoginAt??void 0,{uid:d,emailVerified:E,isAnonymous:T,providerData:g,stsTokenManager:P}=t;W(d&&P,e,"internal-error");let k=zi.fromJSON(this.name,P);W(typeof d=="string",e,"internal-error"),Zn(r,e.name),Zn(s,e.name),W(typeof E=="boolean",e,"internal-error"),W(typeof T=="boolean",e,"internal-error"),Zn(i,e.name),Zn(o,e.name),Zn(c,e.name),Zn(u,e.name),Zn(l,e.name),Zn(B,e.name);let q=new n({uid:d,auth:e,email:s,emailVerified:E,displayName:r,isAnonymous:T,photoURL:o,phoneNumber:i,tenantId:c,stsTokenManager:k,createdAt:l,lastLoginAt:B});return g&&Array.isArray(g)&&(q.providerData=g.map($=>({...$}))),u&&(q._redirectEventId=u),q}static async _fromIdTokenResponse(e,t,r=!1){let s=new zi;s.updateFromServerResponse(t);let i=new n({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Xa(i),i}static async _fromGetAccountInfoResponse(e,t,r){let s=t.users[0];W(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?Lm(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!i?.length,c=new zi;c.updateFromIdToken(r);let u=new n({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new $i(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(u,l),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lm=new Map;function _n(n){wn(n instanceof Function,"Expected a class definition");let e=lm.get(n);return e?(wn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,lm.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Za=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Za.type="NONE";var eh=Za;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qa(n,e,t){return`firebase:${n}:${e}:${t}`}var Ji=class n{constructor(e,t,r,s=null){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:o}=this.auth;this.fullUserKey=qa(this.userKey,i.apiKey,o),this.fullPersistenceKey=qa("persistence",i.apiKey,o),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};let t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};let r=t.existingValue??null;if(!r||typeof r!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:En._fromJSON(this.auth,r)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Ya(this.auth,{idToken:e}).catch(()=>{});return t?En._fromGetAccountInfoResponse(this.auth,t,e):null}return En._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,r="authUser"){if(!t.length)return new n(_n(eh),e,r);let s=qa(r,e.config.apiKey,e.name),i=null,o=null,c=new Set;for(let g of t){let P=null;try{P=await g._get(s)}catch{c.add(g);continue}if(P)try{let k;if(typeof P=="string"){let q=await Ya(e,{idToken:P}).catch(()=>{});if(!q)break;k=await En._fromGetAccountInfoResponse(e,q,P)}else k=En._fromJSON(e,P);i=k,o=g;break}catch{}}let u=new Set,l=(await Promise.all(t.map(async g=>{try{if(g._probeAvailability){let{available:P,timedOut:k}=await g._probeAvailability();if(P)return g;k&&(c.add(g),u.add(g));return}if(await g._isAvailable())return g}catch{return}}))).filter(g=>g),B=l[0]||_n(eh),d=null;o&&i&&(o!==B&&(d=i),B=o);let E=u.has(B)?i:null,T=l.filter(g=>g._shouldAllowMigration);return!B._shouldAllowMigration||!T.length&&!u.has(B)?new n(B,e,r,E):(u.has(B)||(B=T[0],d&&await B._set(s,d.toJSON())),await Promise.all(t.map(async g=>{if(g!==B&&!c.has(g))try{await g._remove(s)}catch{}})),new n(B,e,r,E))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hm(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Um(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(km(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Hm(e))return"Blackberry";if(qm(e))return"Webos";if(Vm(e))return"Safari";if((e.includes("chrome/")||Mm(e))&&!e.includes("edge/"))return"Chrome";if(Gm(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function km(n=Ke()){return/firefox\//i.test(n)}function Vm(n=Ke()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Mm(n=Ke()){return/crios\//i.test(n)}function Um(n=Ke()){return/iemobile/i.test(n)}function Gm(n=Ke()){return/android/i.test(n)}function Hm(n=Ke()){return/blackberry/i.test(n)}function qm(n=Ke()){return/webos/i.test(n)}function Ch(n=Ke()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function mI(n=Ke()){return Ch(n)&&!!window.navigator?.standalone}function CI(){return kg()&&document.documentMode===10}function jm(n=Ke()){return Ch(n)||Gm(n)||qm(n)||Hm(n)||/windows phone/i.test(n)||Um(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Km(n,e=[]){let t;switch(n){case"Browser":t=hm(Ke());break;case"Worker":t=`${hm(Ke())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Xn}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var th=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=i=>new Promise((o,c)=>{try{let u=e(i);o(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function EI(n,e={}){return et(n,"GET","/v2/passwordPolicy",Oe(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _I=6,nh=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??_I,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rh=class{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ec(this),this.idTokenSubscription=new ec(this),this.beforeStateQueue=new th(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Sm,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=_n(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Ji.create(this,e)}catch(r){ji(`Failed to initialize persistence: ${r}`),this.persistenceManager=await Ji.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(r){ji(`Failed to initialize current user: ${r}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;let t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){let r=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){r!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&W(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{let t=await Ya(this,{idToken:e}),r=await En._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(mt(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),r=t?JSON.stringify(t.toJSON()):null,s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=this.redirectUser?._redirectEventId,c=s?._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&u?.user&&(s=u.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?r:null):this.directlySetCurrentUser(null)}return W(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?r:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Xa(e)}catch(i){if(xm(i))return this.directlySetCurrentUser(null)}let r=t!==null,s=r&&JSON.stringify(e.toJSON())===t;return!r||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=cI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(mt(this.app))return Promise.reject(yn(this));let t=e?Ae(e):null;return t&&W(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&W(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return mt(this.app)?Promise.reject(yn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return mt(this.app)?Promise.reject(yn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(_n(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await EI(this),t=new nh(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new mn("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await gI(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&_n(e)||this._popupRedirectResolver;W(t,this,"argument-error"),this.redirectPersistenceManager=await Ji.create(this,[_n(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(r){let s=r?.message||String(r),i=Wa(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:r},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){let r=t.storedUser??null;r&&W(this.tenantId===r.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(r,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(W(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}).catch(u=>{if(!o)if(typeof t!="function"&&t.error)t.error(u);else if(r)r(u);else throw u}),typeof t=="function"){let u=e.addObserver(t,r,s);return()=>{o=!0,u()}}else{let u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e,t=!1,r=!1){let s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||r)&&s(),this.persistenceManager&&!r)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){let o=i?.message||String(i),c=Wa(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw c.customData={originalError:i},c}if(t&&!r){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return W(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Km(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(mt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&ji(`Error while retrieving App Check token: ${e.error}`),e?.token}};function on(n){return Ae(n)}var ec=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Gg(t=>this.observer=t)}get next(){return W(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function yI(n){mc=n}function zm(n){return mc.loadJS(n)}function wI(){return mc.recaptchaEnterpriseScript}function DI(){return mc.gapiScript}function Jm(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sh=class{constructor(){this.enterprise=new ih}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},ih=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var II="recaptcha-enterprise",Wi="NO_RECAPTCHA",Bm="onFirebaseAuthREInstanceReady",Yi=class n{constructor(e){this.type=II,this.auth=on(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{Nm(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let l=new $a(u);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,o(l.siteKey)}}).catch(u=>{c(u)})})}function s(i,o,c){let u=window.grecaptcha;cm(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(l=>{o(l)}).catch(()=>{o(Wi)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new sh().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(async c=>{if(!t&&cm(window.grecaptcha)&&n.scriptInjectionDeferred)await n.scriptInjectionDeferred.promise,s(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=wI();u.length!==0&&(u+=c+`&onload=${Bm}`),n.scriptInjectionDeferred=new ps,window[Bm]=()=>{n.scriptInjectionDeferred?.resolve()},zm(u).then(()=>n.scriptInjectionDeferred?.promise).then(()=>{s(c,i,o)}).catch(l=>{o(l)})}}).catch(c=>{o(c)})})}};Yi.scriptInjectionDeferred=null;async function Hi(n,e,t,r=!1,s=!1){let i=new Yi(n),o;if(s)o=Wi;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,l=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function wr(n,e,t,r,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await Hi(n,e,t,t==="getOobCode");return r(n,i)}else return r(n,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let o=await Hi(n,e,t,t==="getOobCode");return r(n,o)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await Hi(n,e,t);return r(n,i).catch(async o=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(o.code==="auth/missing-recaptcha-token"||o.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await Hi(n,e,t,!1,!0);return r(n,c)}return Promise.reject(o)})}else{let i=await Hi(n,e,t,!1,!0);return r(n,i)}else return Promise.reject(s+" provider is not supported.")}async function TI(n){let e=on(n),t=await Nm(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new $a(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new Yi(e).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wm(n,e){let t=Gi(n,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(Gt(i,e??{}))return s;qt(s,"already-initialized")}return t.initialize({options:e})}function bI(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(_n);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}function Cc(n,e,t){let r=on(n);W(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=Qm(e),{host:o,port:c}=AI(e),u=c===null?"":`:${c}`,l={url:`${i}//${o}${u}/`},B=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){W(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),W(Gt(l,r.config.emulator)&&Gt(B,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=l,r.emulatorConfig=B,r.settings.appVerificationDisabledForTesting=!0,_r(o)?Fa(`${i}//${o}${u}`):s||vI()}function Qm(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function AI(n){let e=Qm(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){let i=s[1];return{host:i,port:fm(r.substr(i.length+1))}}else{let[i,o]=r.split(":");return{host:i,port:fm(o)}}}function fm(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function vI(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ir=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return nn("not implemented")}_getIdTokenResponse(e){return nn("not implemented")}_linkToIdToken(e,t){return nn("not implemented")}_getReauthenticationResolver(e){return nn("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function SI(n,e){return et(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function RI(n,e){return er(n,"POST","/v1/accounts:signInWithPassword",Oe(n,e))}async function PI(n,e){return et(n,"POST","/v1/accounts:sendOobCode",Oe(n,e))}async function NI(n,e){return PI(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function OI(n,e){return er(n,"POST","/v1/accounts:signInWithEmailLink",Oe(n,e))}async function xI(n,e){return er(n,"POST","/v1/accounts:signInWithEmailLink",Oe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xi=class n extends Ir{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return wr(e,t,"signInWithPassword",RI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return OI(e,{email:this._email,oobCode:this._password});default:qt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return wr(e,r,"signUpPassword",SI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return xI(e,{idToken:t,email:this._email,oobCode:this._password});default:qt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Es(n,e){return er(n,"POST","/v1/accounts:signInWithIdp",Oe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FI="http://localhost",Tr=class n extends Ir{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):qt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=t;if(!r||!s)return null;let o=new n(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return Es(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Es(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Es(e,t)}buildRequest(){let e={requestUri:FI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=gs(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function dm(n,e){return et(n,"POST","/v1/accounts:sendVerificationCode",Oe(n,e))}async function LI(n,e){return er(n,"POST","/v1/accounts:signInWithPhoneNumber",Oe(n,e))}async function kI(n,e){let t=await er(n,"POST","/v1/accounts:signInWithPhoneNumber",Oe(n,e));if(t.temporaryProof)throw qi(n,"account-exists-with-different-credential",t);return t}var VI={USER_NOT_FOUND:"user-not-found"};async function MI(n,e){let t={...e,operation:"REAUTH"};return er(n,"POST","/v1/accounts:signInWithPhoneNumber",Oe(n,t),VI)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zi=class n extends Ir{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return LI(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return kI(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return MI(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:s,temporaryProof:i}=e;return!r&&!t&&!s&&!i?null:new n({verificationId:t,verificationCode:r,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function UI(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function GI(n){let e=ms(Cs(n)).link,t=e?ms(Cs(e)).deep_link_id:null,r=ms(Cs(n)).deep_link_id;return(r?ms(Cs(r)).link:null)||r||t||e||n}var tc=class n{constructor(e){let t=ms(Cs(e)),r=t.apiKey??null,s=t.oobCode??null,i=UI(t.mode??null);W(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=GI(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var br=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Xi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=tc.parseLink(t);return W(r,"argument-error"),Xi._fromEmailAndCode(e,r.code,r.tenantId)}};br.PROVIDER_ID="password";br.EMAIL_PASSWORD_SIGN_IN_METHOD="password";br.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nc=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ar=class extends nc{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eo=class n extends Ar{constructor(){super("facebook.com")}static credential(e){return Tr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};eo.FACEBOOK_SIGN_IN_METHOD="facebook.com";eo.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var to=class n extends Ar{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Tr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};to.GOOGLE_SIGN_IN_METHOD="google.com";to.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var no=class n extends Ar{constructor(){super("github.com")}static credential(e){return Tr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};no.GITHUB_SIGN_IN_METHOD="github.com";no.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ro=class n extends Ar{constructor(){super("twitter.com")}static credential(e,t){return Tr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};ro.TWITTER_SIGN_IN_METHOD="twitter.com";ro.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function HI(n,e){return er(n,"POST","/v1/accounts:signUp",Oe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ys=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){let i=await En._fromIdTokenResponse(e,r,s),o=pm(r);return new n({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let s=pm(r);return new n({user:e,providerId:s,_tokenResponse:r,operationType:t})}};function pm(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oh=class n extends Tt{constructor(e,t,r,s){super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new n(e,t,r,s)}};function $m(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?oh._fromErrorAndOperation(n,i,e,r):i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qI(n,e,t=!1){let r=await Qi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return ys._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jI(n,e,t=!1){let{auth:r}=n;if(mt(r.app))return Promise.reject(yn(r));let s="reauthenticate";try{let i=await Qi(n,$m(r,s,e,n),t);W(i.idToken,r,"internal-error");let o=mh(i.idToken);W(o,r,"internal-error");let{sub:c}=o;return W(n.uid===c,r,"user-mismatch"),ys._forOperation(n,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&qt(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ym(n,e,t=!1){if(mt(n.app))return Promise.reject(yn(n));let r="signIn",s=await $m(n,r,e),i=await ys._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function Xm(n,e){return Ym(on(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KI(n,e,t){W(t.url?.length>0,n,"invalid-continue-uri"),W(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,n,"invalid-dynamic-link-domain"),W(typeof t.linkDomain>"u"||t.linkDomain.length>0,n,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&(W(t.iOS.bundleId.length>0,n,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&(W(t.android.packageName.length>0,n,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Zm(n){let e=on(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Eh(n,e,t){let r=on(n),s={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&KI(r,s,t),await wr(r,s,"getOobCode",NI,"EMAIL_PASSWORD_PROVIDER")}async function _h(n,e,t){if(mt(n.app))return Promise.reject(yn(n));let r=on(n),o=await wr(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",HI,"EMAIL_PASSWORD_PROVIDER").catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&Zm(n),u}),c=await ys._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(c.user),c}function yh(n,e,t){return mt(n.app)?Promise.reject(yn(n)):Xm(Ae(n),br.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Zm(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eC(n,e,t,r){return Ae(n).onIdTokenChanged(e,t,r)}function tC(n,e,t){return Ae(n).beforeAuthStateChanged(e,t)}function wh(n,e,t,r){return Ae(n).onAuthStateChanged(e,t,r)}function Dh(n){return Ae(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gm(n,e){return et(n,"POST","/v2/accounts/mfaEnrollment:start",Oe(n,e))}function zI(n,e){return et(n,"POST","/v2/accounts/mfaEnrollment:finalize",Oe(n,e))}function JI(n,e){return et(n,"POST","/v2/accounts/mfaEnrollment:start",Oe(n,e))}function WI(n,e){return et(n,"POST","/v2/accounts/mfaEnrollment:finalize",Oe(n,e))}var rc="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sc=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(rc,"1"),this.storage.removeItem(rc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var QI=1e3,$I=10,ic=class extends sc{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=jm(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);CI()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,$I):s()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},QI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};ic.type="LOCAL";var nC=ic;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YI=1e3;function zl(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Jl(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var ah=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Jl(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:zl(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Jl(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Jl(e);if(window.cookieStore){let c=(l=>{let B=l.changed.find(E=>E.name===r);B&&t(B.value),l.deleted.find(E=>E.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let s=zl(r),i=setInterval(()=>{let c=zl(r);c!==s&&(t(c),s=c)},YI),o=()=>clearInterval(i);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};ah.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oc=class extends sc{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};oc.type="SESSION";var Ih=oc;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XI(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ac=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});let c=Array.from(o).map(async l=>l(t.origin,i)),u=await XI(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};ac.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Th(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ch=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,u)=>{let l=Th("",20);s.port1.start();let B=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(d){let E=d;if(E.data.eventId===l)switch(E.data.status){case"ack":clearTimeout(B),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(E.data.response);break;default:clearTimeout(B),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sn(){return window}function ZI(n){sn().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rC(){return typeof sn().WorkerGlobalScope<"u"&&typeof sn().importScripts=="function"}async function eT(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function tT(){return navigator?.serviceWorker?.controller||null}function nT(){return rC()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sC="firebaseLocalStorageDb",rT=1,ws="firebaseLocalStorage",cc="fbase_key",mm="firebase:auth:idb",sT=800,iT=3,Cm=800,oo=2500,_s="DB_TIMEOUT",vr=class{constructor(e){this.request=e}toPromise(e=oo){return new Promise((t,r)=>{let s=!1,i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}r(new Error(_s))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),r(this.request.error))})})}};function Ec(n,e){return n.transaction([ws],e?"readwrite":"readonly").objectStore(ws)}function oT(){let n=indexedDB.deleteDatabase(sC);return new vr(n).toPromise()}function iC(){let n=indexedDB.open(sC,rT);return new Promise((e,t)=>{let r=!1,s=setTimeout(()=>{r||(r=!0,t(new Error(_s)))},oo);n.addEventListener("error",()=>{r||(r=!0,clearTimeout(s),t(n.error))}),n.addEventListener("upgradeneeded",()=>{let i=n.result;try{i.createObjectStore(ws,{keyPath:cc})}catch(o){r||(r=!0,clearTimeout(s),t(o))}}),n.addEventListener("success",async()=>{let i=n.result;if(r){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(ws))r=!0,e(i);else{i.close();try{await oT();let o=await iC();r=!0,e(o)}catch(o){r||(r=!0,t(o))}}})})}async function aT(n,e,t,r=oo){let s=Ec(n,!0).put({[cc]:e,value:t});return new vr(s).toPromise(r)}async function cT(n,e){let t=Ec(n,!1).get(e),r=await new vr(t).toPromise();return r===void 0?null:r.value}function uT(n,e,t=oo){let r=Ec(n,!0).delete(e);return new vr(r).toPromise(t)}function lT(n){return n.error?n.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function Em(n,e){if(n===void 0)return!0;try{return JSON.stringify(n.value)!==JSON.stringify(e)}catch{return!0}}function Wl(n,e,t,r=oo){let s=n.transaction([ws],"readwrite"),i=s.objectStore(ws);return new Promise((o,c)=>{let u=!1,l=!1,B={changed:!0,skipped:!1,existingValue:null},d=setTimeout(()=>{if(!u){u=!0;try{s.abort()}catch{}c(new Error(_s))}},r),E=g=>{u||(u=!0,clearTimeout(d),o(g))},T=g=>{u||(u=!0,clearTimeout(d),c(g))};try{s.addEventListener("complete",()=>{l&&E(B)}),s.addEventListener("error",()=>T(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>T(lT(s)));let g=i.get(e);g.addEventListener("error",()=>T(g.error)),g.addEventListener("success",()=>{if(!u)try{let P=g.result,k=P?.value??null,{request:q,changed:$}=t(i,P);if(!q){B={changed:!1,skipped:!0,existingValue:k},l=!0;return}B={changed:$,skipped:!1,existingValue:k},q.addEventListener("error",()=>T(q.error)),q.addEventListener("success",()=>{l=!0})}catch(P){try{s.abort()}catch{}T(P)}})}catch(g){T(g)}})}var uc=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let e=iC();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let r=0;for(;;){if(!t())return;let s,i=null;try{let o=this._openDb();return i=this.dbPromise,s=await o,t()?await e(s):void 0}catch(o){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){let u=this.dbPromise;this.dbPromise=null;try{(await u).close()}catch{}}if(o instanceof Error&&o.message===_s||!t()||r++>iT)throw o}}}async initializeServiceWorkerMessaging(){return rC()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ac._getInstance(nT()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await eT(),!this.activeServiceWorker)return;this.sender=new ch(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||tT()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await aT(e,rc,"1",Cm),await uT(e,rc,Cm)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===_s}}}async _isAvailable(){let{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{let s=await this._withRetries(i=>Wl(i,e,(o,c)=>({changed:Em(c,t),request:o.put({[cc]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,r){let s=await this._withPendingWrite(async()=>{let i=await this._withRetries(o=>Wl(o,e,(c,u)=>{let l=u?.value??null;return r(l)?{changed:Em(u,t),request:c.put({[cc]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{let t=await this._withRetries(r=>cT(r,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===_s&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{let r=await this._withRetries(s=>Wl(s,e,(i,o)=>({changed:o!==void 0,request:i.delete(e)})));return delete this.localCache[e],r})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let e=this.pollGeneration;try{let t=await this._withRetries(i=>{let o=Ec(i,!1).getAll();return new vr(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let r=[],s=new Set;if(t.length!==0)for(let{fbase_key:i,value:o}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(o)&&(this.notifyListeners(i,o),r.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),r.push(i));return r}catch(t){return!this.isClosing&&e===this.pollGeneration&&ji(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let s of Array.from(r))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let e=new BroadcastChannel(mm);return e.onmessage=t=>{let r=t.data?.key;typeof r=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,r)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{let t=new BroadcastChannel(mm);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},sT)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};uc.type="LOCAL";var oC=uc;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _m(n,e){return et(n,"POST","/v2/accounts/mfaSignIn:start",Oe(n,e))}function hT(n,e){return et(n,"POST","/v2/accounts/mfaSignIn:finalize",Oe(n,e))}function BT(n,e){return et(n,"POST","/v2/accounts/mfaSignIn:finalize",Oe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lv=Jm("rcb"),kv=new Dr(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ja="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fT(n,e,t){if(!n._getRecaptchaConfig())try{await TI(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let s=r.session;if("phoneNumber"in r){W(s.type==="enroll",n,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await wr(n,i,"mfaSmsEnrollment",async(l,B)=>{if(B.phoneEnrollmentInfo.captchaResponse===Wi){W(t?.type===ja,l,"argument-error");let d=await Ql(l,B,t);return gm(l,d)}return gm(l,B)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{W(s.type==="signin",n,"internal-error");let i=r.multiFactorHint?.uid||r.multiFactorUid;W(i,n,"missing-multi-factor-info");let o={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await wr(n,o,"mfaSmsSignIn",async(B,d)=>{if(d.phoneSignInInfo.captchaResponse===Wi){W(t?.type===ja,B,"argument-error");let E=await Ql(B,d,t);return _m(B,E)}return _m(B,d)},"PHONE_PROVIDER").catch(B=>Promise.reject(B))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await wr(n,s,"sendVerificationCode",async(u,l)=>{if(l.captchaResponse===Wi){W(t?.type===ja,u,"argument-error");let B=await Ql(u,l,t);return dm(u,B)}return dm(u,l)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Ql(n,e,t){W(t.type===ja,n,"argument-error");let r=await t.verify();W(typeof r=="string",n,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,o=s.phoneEnrollmentInfo.captchaResponse,c=s.phoneEnrollmentInfo.clientType,u=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:r,captchaResponse:o,clientType:c,recaptchaVersion:u}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,o=s.phoneSignInInfo.clientType,c=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:i,clientType:o,recaptchaVersion:c}}),s}else return Object.assign(s,{recaptchaToken:r}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var so=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=on(e)}verifyPhoneNumber(e,t){return fT(this.auth,e,Ae(t))}static credential(e,t){return Zi._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?Zi._fromTokenResponse(t,r):null}};so.PROVIDER_ID="phone";so.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dT(n,e){return e?_n(e):(W(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var io=class extends Ir{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Es(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Es(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Es(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function pT(n){return Ym(n.auth,new io(n),n.bypassAuthState)}function gT(n){let{auth:e,user:t}=n;return W(t,e,"internal-error"),jI(t,new io(n),n.bypassAuthState)}async function mT(n){let{auth:e,user:t}=n;return W(t,e,"internal-error"),qI(t,new io(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lc=class{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(r){this.pendingPromise&&this.reject(r)}})}async onAuthEvent(e){if(!this.pendingPromise)return;let{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return pT;case"linkViaPopup":case"linkViaRedirect":return mT;case"reauthViaPopup":case"reauthViaRedirect":return gT;default:qt(this.auth,"internal-error")}}resolve(e){wn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){wn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var CT=new Dr(2e3,1e4);var uh=class n extends lc{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return W(e,this.auth,"internal-error"),e}async onExecution(){wn(this.filter.length===1,"Popup operations only handle one event");let e=Th();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(rn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(rn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(rn(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,CT.get())};e()}};uh.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ET="pendingRedirect",Ka=new Map,lh=class extends lc{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Ka.get(this.auth._key());if(!e){try{let r=await _T(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}Ka.set(this.auth._key(),e)}return this.bypassAuthState||Ka.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function _T(n,e){let t=DT(e),r=wT(n);if(!await r._isAvailable())return!1;let s=await r._get(t)==="true";return await r._remove(t),s}function yT(n,e){Ka.set(n._key(),e)}function wT(n){return _n(n._redirectPersistence)}function DT(n){return qa(ET,n.config.apiKey,n.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function IT(n,e,t=!1){if(mt(n.app))return Promise.reject(yn(n));let r=on(n),s=dT(r,e),o=await new lh(r,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var TT=600*1e3,hh=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!bT(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!aC(e)){let r=e.error.code?.split("auth/")[1]||"internal-error";t.onError(rn(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=TT&&this.cachedEventUids.clear(),this.cachedEventUids.has(ym(e))}saveEventToCache(e){this.cachedEventUids.add(ym(e)),this.lastProcessedEventTime=Date.now()}};function ym(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function aC({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function bT(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return aC(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function AT(n,e={}){return et(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vT=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,ST=/^https?/;async function RT(n){if(n.config.emulator)return;let{authorizedDomains:e}=await AT(n);for(let t of e)try{if(PT(t))return}catch{}qt(n,"unauthorized-domain")}function PT(n){let e=Yl(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){let o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!ST.test(t))return!1;if(vT.test(n))return r===n;let s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var NT=new Dr(3e4,6e4);function wm(){let n=sn().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function OT(n){return new Promise((e,t)=>{function r(){wm(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{wm(),t(rn(n,"network-request-failed"))},timeout:NT.get()})}if(sn().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(sn().gapi?.load)r();else{let s=Jm("iframefcb");return sn()[s]=()=>{gapi.load?r():t(rn(n,"network-request-failed"))},zm(`${DI()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw za=null,e})}var za=null;function xT(n){return za=za||OT(n),za}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FT=new Dr(5e3,15e3),LT="__/auth/iframe",kT="emulator/auth/iframe",VT={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},MT=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function UT(n){let e=n.config;W(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?gh(e,kT):`https://${n.config.authDomain}/${LT}`,r={apiKey:e.apiKey,appName:n.name,v:Xn},s=MT.get(n.config.apiHost);s&&(r.eid=s);let i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${gs(r).slice(1)}`}async function GT(n){let e=await xT(n),t=sn().gapi;return W(t,n,"internal-error"),e.open({where:document.body,url:UT(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:VT,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});let o=rn(n,"network-request-failed"),c=sn().setTimeout(()=>{i(o)},FT.get());function u(){sn().clearTimeout(c),s(r)}r.ping(u).then(u,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var HT={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},qT=500,jT=600,KT="_blank",zT="http://localhost",hc=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function JT(n,e,t,r=qT,s=jT){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString(),c="",u={...HT,width:r.toString(),height:s.toString(),top:i,left:o},l=Ke().toLowerCase();t&&(c=Mm(l)?KT:t),km(l)&&(e=e||zT,u.scrollbars="yes");let B=Object.entries(u).reduce((E,[T,g])=>`${E}${T}=${g},`,"");if(mI(l)&&c!=="_self")return WT(e||"",c),new hc(null);let d=window.open(e||"",c,B);W(d,n,"popup-blocked");try{d.focus()}catch{}return new hc(d)}function WT(n,e){let t=document.createElement("a");t.href=n,t.target=e;let r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var QT="__/auth/handler",$T="emulator/auth/handler",YT=encodeURIComponent("fac");async function Dm(n,e,t,r,s,i){W(n.config.authDomain,n,"auth-domain-config-required"),W(n.config.apiKey,n,"invalid-api-key");let o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Xn,eventId:s};if(e instanceof nc){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",Ug(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(let[B,d]of Object.entries(i||{}))o[B]=d}if(e instanceof Ar){let B=e.getScopes().filter(d=>d!=="");B.length>0&&(o.scopes=B.join(","))}n.tenantId&&(o.tid=n.tenantId);let c=o;for(let B of Object.keys(c))c[B]===void 0&&delete c[B];let u=await n._getAppCheckToken(),l=u?`#${YT}=${encodeURIComponent(u)}`:"";return`${XT(n)}?${gs(c).slice(1)}${l}`}function XT({config:n}){return n.emulator?gh(n,$T):`https://${n.authDomain}/${QT}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $l="webStorageSupport",Bh=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Ih,this._completeRedirectFn=IT,this._overrideRedirectResult=yT}async _openPopup(e,t,r,s){wn(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await Dm(e,t,r,Yl(),s);return JT(e,i,Th())}async _openRedirect(e,t,r,s){await this._originValidation(e);let i=await Dm(e,t,r,Yl(),s);return ZI(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(wn(i,"If manager is not set, promise should be"),i)}let r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){let t=await GT(e),r=new hh(e);return t.register("authEvent",s=>(W(s?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send($l,{type:$l},s=>{let i=s?.[0]?.[$l];i!==void 0&&t(!!i),qt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=RT(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return jm()||Vm()||Ch()}},cC=Bh,Bc=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return nn("unexpected MultiFactorSessionType")}}},fh=class n extends Bc{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return zI(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return hT(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},fc=class{constructor(){}static assertion(e){return fh._fromCredential(e)}};fc.FACTOR_ID="phone";var dc=class{static assertionForEnrollment(e,t){return pc._fromSecret(e,t)}static assertionForSignIn(e,t){return pc._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;W(typeof t.user?.auth<"u","internal-error");let r=await JI(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return gc._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};dc.FACTOR_ID="totp";var pc=class n extends Bc{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return W(typeof this.secret<"u",e,"argument-error"),WI(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){W(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return BT(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},gc=class n{constructor(e,t,r,s,i,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(Ga(e)||Ga(t))&&(r=!0),r&&(Ga(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Ga(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Ga(n){return typeof n>"u"||n?.length===0}var Im="@firebase/auth",Tm="1.13.12";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dh=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){W(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZT(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function e0(n){Yn(new Ot("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;W(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Km(n)},l=new rh(r,s,i,u);return bI(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Yn(new Ot("auth-internal",e=>{let t=on(e.getProvider("auth").getImmediate());return(r=>new dh(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ht(Im,Tm,ZT(n)),Ht(Im,Tm,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function t0(){return document.getElementsByTagName("head")?.[0]??document}function n0(n){return new Promise((e,t)=>{let r=document.createElement("script");try{om(r,n)}catch(s){t(s);return}r.onload=e,r.onerror=s=>{let i=rn("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",t0().appendChild(r)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var r0=300,s0=Al("authIdTokenMaxAge")||r0,bm=null,i0=n=>async e=>{let t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>s0)return;let s=t?.token;bm!==s&&(bm=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function bh(n=Ua()){let e=Gi(n,"auth");if(e.isInitialized())return e.getImmediate();let t=Wm(n,{popupRedirectResolver:cC,persistence:[oC,nC,Ih]}),r=Al("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(r,location.origin);if(location.origin===i.origin){let o=i0(i.toString());tC(t,o,()=>o(t.currentUser)),eC(t,c=>o(c))}}let s=Tl("auth");return s&&Cc(t,`http://${s}`),t}yI({loadJS:n0,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});e0("Browser");var uC=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},lC={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Dn,Ah;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,_){function w(){}w.prototype=_.prototype,b.F=_.prototype,b.prototype=new w,b.prototype.constructor=b,b.D=function(v,I,R){for(var y=Array(arguments.length-2),gt=2;gt<arguments.length;gt++)y[gt-2]=arguments[gt];return _.prototype[I].apply(v,y)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(b,_,w){w||(w=0);let v=Array(16);if(typeof _=="string")for(var I=0;I<16;++I)v[I]=_.charCodeAt(w++)|_.charCodeAt(w++)<<8|_.charCodeAt(w++)<<16|_.charCodeAt(w++)<<24;else for(I=0;I<16;++I)v[I]=_[w++]|_[w++]<<8|_[w++]<<16|_[w++]<<24;_=b.g[0],w=b.g[1],I=b.g[2];let R=b.g[3],y;y=_+(R^w&(I^R))+v[0]+3614090360&4294967295,_=w+(y<<7&4294967295|y>>>25),y=R+(I^_&(w^I))+v[1]+3905402710&4294967295,R=_+(y<<12&4294967295|y>>>20),y=I+(w^R&(_^w))+v[2]+606105819&4294967295,I=R+(y<<17&4294967295|y>>>15),y=w+(_^I&(R^_))+v[3]+3250441966&4294967295,w=I+(y<<22&4294967295|y>>>10),y=_+(R^w&(I^R))+v[4]+4118548399&4294967295,_=w+(y<<7&4294967295|y>>>25),y=R+(I^_&(w^I))+v[5]+1200080426&4294967295,R=_+(y<<12&4294967295|y>>>20),y=I+(w^R&(_^w))+v[6]+2821735955&4294967295,I=R+(y<<17&4294967295|y>>>15),y=w+(_^I&(R^_))+v[7]+4249261313&4294967295,w=I+(y<<22&4294967295|y>>>10),y=_+(R^w&(I^R))+v[8]+1770035416&4294967295,_=w+(y<<7&4294967295|y>>>25),y=R+(I^_&(w^I))+v[9]+2336552879&4294967295,R=_+(y<<12&4294967295|y>>>20),y=I+(w^R&(_^w))+v[10]+4294925233&4294967295,I=R+(y<<17&4294967295|y>>>15),y=w+(_^I&(R^_))+v[11]+2304563134&4294967295,w=I+(y<<22&4294967295|y>>>10),y=_+(R^w&(I^R))+v[12]+1804603682&4294967295,_=w+(y<<7&4294967295|y>>>25),y=R+(I^_&(w^I))+v[13]+4254626195&4294967295,R=_+(y<<12&4294967295|y>>>20),y=I+(w^R&(_^w))+v[14]+2792965006&4294967295,I=R+(y<<17&4294967295|y>>>15),y=w+(_^I&(R^_))+v[15]+1236535329&4294967295,w=I+(y<<22&4294967295|y>>>10),y=_+(I^R&(w^I))+v[1]+4129170786&4294967295,_=w+(y<<5&4294967295|y>>>27),y=R+(w^I&(_^w))+v[6]+3225465664&4294967295,R=_+(y<<9&4294967295|y>>>23),y=I+(_^w&(R^_))+v[11]+643717713&4294967295,I=R+(y<<14&4294967295|y>>>18),y=w+(R^_&(I^R))+v[0]+3921069994&4294967295,w=I+(y<<20&4294967295|y>>>12),y=_+(I^R&(w^I))+v[5]+3593408605&4294967295,_=w+(y<<5&4294967295|y>>>27),y=R+(w^I&(_^w))+v[10]+38016083&4294967295,R=_+(y<<9&4294967295|y>>>23),y=I+(_^w&(R^_))+v[15]+3634488961&4294967295,I=R+(y<<14&4294967295|y>>>18),y=w+(R^_&(I^R))+v[4]+3889429448&4294967295,w=I+(y<<20&4294967295|y>>>12),y=_+(I^R&(w^I))+v[9]+568446438&4294967295,_=w+(y<<5&4294967295|y>>>27),y=R+(w^I&(_^w))+v[14]+3275163606&4294967295,R=_+(y<<9&4294967295|y>>>23),y=I+(_^w&(R^_))+v[3]+4107603335&4294967295,I=R+(y<<14&4294967295|y>>>18),y=w+(R^_&(I^R))+v[8]+1163531501&4294967295,w=I+(y<<20&4294967295|y>>>12),y=_+(I^R&(w^I))+v[13]+2850285829&4294967295,_=w+(y<<5&4294967295|y>>>27),y=R+(w^I&(_^w))+v[2]+4243563512&4294967295,R=_+(y<<9&4294967295|y>>>23),y=I+(_^w&(R^_))+v[7]+1735328473&4294967295,I=R+(y<<14&4294967295|y>>>18),y=w+(R^_&(I^R))+v[12]+2368359562&4294967295,w=I+(y<<20&4294967295|y>>>12),y=_+(w^I^R)+v[5]+4294588738&4294967295,_=w+(y<<4&4294967295|y>>>28),y=R+(_^w^I)+v[8]+2272392833&4294967295,R=_+(y<<11&4294967295|y>>>21),y=I+(R^_^w)+v[11]+1839030562&4294967295,I=R+(y<<16&4294967295|y>>>16),y=w+(I^R^_)+v[14]+4259657740&4294967295,w=I+(y<<23&4294967295|y>>>9),y=_+(w^I^R)+v[1]+2763975236&4294967295,_=w+(y<<4&4294967295|y>>>28),y=R+(_^w^I)+v[4]+1272893353&4294967295,R=_+(y<<11&4294967295|y>>>21),y=I+(R^_^w)+v[7]+4139469664&4294967295,I=R+(y<<16&4294967295|y>>>16),y=w+(I^R^_)+v[10]+3200236656&4294967295,w=I+(y<<23&4294967295|y>>>9),y=_+(w^I^R)+v[13]+681279174&4294967295,_=w+(y<<4&4294967295|y>>>28),y=R+(_^w^I)+v[0]+3936430074&4294967295,R=_+(y<<11&4294967295|y>>>21),y=I+(R^_^w)+v[3]+3572445317&4294967295,I=R+(y<<16&4294967295|y>>>16),y=w+(I^R^_)+v[6]+76029189&4294967295,w=I+(y<<23&4294967295|y>>>9),y=_+(w^I^R)+v[9]+3654602809&4294967295,_=w+(y<<4&4294967295|y>>>28),y=R+(_^w^I)+v[12]+3873151461&4294967295,R=_+(y<<11&4294967295|y>>>21),y=I+(R^_^w)+v[15]+530742520&4294967295,I=R+(y<<16&4294967295|y>>>16),y=w+(I^R^_)+v[2]+3299628645&4294967295,w=I+(y<<23&4294967295|y>>>9),y=_+(I^(w|~R))+v[0]+4096336452&4294967295,_=w+(y<<6&4294967295|y>>>26),y=R+(w^(_|~I))+v[7]+1126891415&4294967295,R=_+(y<<10&4294967295|y>>>22),y=I+(_^(R|~w))+v[14]+2878612391&4294967295,I=R+(y<<15&4294967295|y>>>17),y=w+(R^(I|~_))+v[5]+4237533241&4294967295,w=I+(y<<21&4294967295|y>>>11),y=_+(I^(w|~R))+v[12]+1700485571&4294967295,_=w+(y<<6&4294967295|y>>>26),y=R+(w^(_|~I))+v[3]+2399980690&4294967295,R=_+(y<<10&4294967295|y>>>22),y=I+(_^(R|~w))+v[10]+4293915773&4294967295,I=R+(y<<15&4294967295|y>>>17),y=w+(R^(I|~_))+v[1]+2240044497&4294967295,w=I+(y<<21&4294967295|y>>>11),y=_+(I^(w|~R))+v[8]+1873313359&4294967295,_=w+(y<<6&4294967295|y>>>26),y=R+(w^(_|~I))+v[15]+4264355552&4294967295,R=_+(y<<10&4294967295|y>>>22),y=I+(_^(R|~w))+v[6]+2734768916&4294967295,I=R+(y<<15&4294967295|y>>>17),y=w+(R^(I|~_))+v[13]+1309151649&4294967295,w=I+(y<<21&4294967295|y>>>11),y=_+(I^(w|~R))+v[4]+4149444226&4294967295,_=w+(y<<6&4294967295|y>>>26),y=R+(w^(_|~I))+v[11]+3174756917&4294967295,R=_+(y<<10&4294967295|y>>>22),y=I+(_^(R|~w))+v[2]+718787259&4294967295,I=R+(y<<15&4294967295|y>>>17),y=w+(R^(I|~_))+v[9]+3951481745&4294967295,b.g[0]=b.g[0]+_&4294967295,b.g[1]=b.g[1]+(I+(y<<21&4294967295|y>>>11))&4294967295,b.g[2]=b.g[2]+I&4294967295,b.g[3]=b.g[3]+R&4294967295}r.prototype.v=function(b,_){_===void 0&&(_=b.length);let w=_-this.blockSize,v=this.C,I=this.h,R=0;for(;R<_;){if(I==0)for(;R<=w;)s(this,b,R),R+=this.blockSize;if(typeof b=="string"){for(;R<_;)if(v[I++]=b.charCodeAt(R++),I==this.blockSize){s(this,v),I=0;break}}else for(;R<_;)if(v[I++]=b[R++],I==this.blockSize){s(this,v),I=0;break}}this.h=I,this.o+=_},r.prototype.A=function(){var b=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);b[0]=128;for(var _=1;_<b.length-8;++_)b[_]=0;_=this.o*8;for(var w=b.length-8;w<b.length;++w)b[w]=_&255,_/=256;for(this.v(b),b=Array(16),_=0,w=0;w<4;++w)for(let v=0;v<32;v+=8)b[_++]=this.g[w]>>>v&255;return b};function i(b,_){var w=c;return Object.prototype.hasOwnProperty.call(w,b)?w[b]:w[b]=_(b)}function o(b,_){this.h=_;let w=[],v=!0;for(let I=b.length-1;I>=0;I--){let R=b[I]|0;v&&R==_||(w[I]=R,v=!1)}this.g=w}var c={};function u(b){return-128<=b&&b<128?i(b,function(_){return new o([_|0],_<0?-1:0)}):new o([b|0],b<0?-1:0)}function l(b){if(isNaN(b)||!isFinite(b))return d;if(b<0)return k(l(-b));let _=[],w=1;for(let v=0;b>=w;v++)_[v]=b/w|0,w*=4294967296;return new o(_,0)}function B(b,_){if(b.length==0)throw Error("number format error: empty string");if(_=_||10,_<2||36<_)throw Error("radix out of range: "+_);if(b.charAt(0)=="-")return k(B(b.substring(1),_));if(b.indexOf("-")>=0)throw Error('number format error: interior "-" character');let w=l(Math.pow(_,8)),v=d;for(let R=0;R<b.length;R+=8){var I=Math.min(8,b.length-R);let y=parseInt(b.substring(R,R+I),_);I<8?(I=l(Math.pow(_,I)),v=v.j(I).add(l(y))):(v=v.j(w),v=v.add(l(y)))}return v}var d=u(0),E=u(1),T=u(16777216);n=o.prototype,n.m=function(){if(P(this))return-k(this).m();let b=0,_=1;for(let w=0;w<this.g.length;w++){let v=this.i(w);b+=(v>=0?v:4294967296+v)*_,_*=4294967296}return b},n.toString=function(b){if(b=b||10,b<2||36<b)throw Error("radix out of range: "+b);if(g(this))return"0";if(P(this))return"-"+k(this).toString(b);let _=l(Math.pow(b,6));var w=this;let v="";for(;;){let I=se(w,_).g;w=q(w,I.j(_));let R=((w.g.length>0?w.g[0]:w.h)>>>0).toString(b);if(w=I,g(w))return R+v;for(;R.length<6;)R="0"+R;v=R+v}},n.i=function(b){return b<0?0:b<this.g.length?this.g[b]:this.h};function g(b){if(b.h!=0)return!1;for(let _=0;_<b.g.length;_++)if(b.g[_]!=0)return!1;return!0}function P(b){return b.h==-1}n.l=function(b){return b=q(this,b),P(b)?-1:g(b)?0:1};function k(b){let _=b.g.length,w=[];for(let v=0;v<_;v++)w[v]=~b.g[v];return new o(w,~b.h).add(E)}n.abs=function(){return P(this)?k(this):this},n.add=function(b){let _=Math.max(this.g.length,b.g.length),w=[],v=0;for(let I=0;I<=_;I++){let R=v+(this.i(I)&65535)+(b.i(I)&65535),y=(R>>>16)+(this.i(I)>>>16)+(b.i(I)>>>16);v=y>>>16,R&=65535,y&=65535,w[I]=y<<16|R}return new o(w,w[w.length-1]&-2147483648?-1:0)};function q(b,_){return b.add(k(_))}n.j=function(b){if(g(this)||g(b))return d;if(P(this))return P(b)?k(this).j(k(b)):k(k(this).j(b));if(P(b))return k(this.j(k(b)));if(this.l(T)<0&&b.l(T)<0)return l(this.m()*b.m());let _=this.g.length+b.g.length,w=[];for(var v=0;v<2*_;v++)w[v]=0;for(v=0;v<this.g.length;v++)for(let I=0;I<b.g.length;I++){let R=this.i(v)>>>16,y=this.i(v)&65535,gt=b.i(I)>>>16,dr=b.i(I)&65535;w[2*v+2*I]+=y*dr,$(w,2*v+2*I),w[2*v+2*I+1]+=R*dr,$(w,2*v+2*I+1),w[2*v+2*I+1]+=y*gt,$(w,2*v+2*I+1),w[2*v+2*I+2]+=R*gt,$(w,2*v+2*I+2)}for(b=0;b<_;b++)w[b]=w[2*b+1]<<16|w[2*b];for(b=_;b<2*_;b++)w[b]=0;return new o(w,0)};function $(b,_){for(;(b[_]&65535)!=b[_];)b[_+1]+=b[_]>>>16,b[_]&=65535,_++}function Q(b,_){this.g=b,this.h=_}function se(b,_){if(g(_))throw Error("division by zero");if(g(b))return new Q(d,d);if(P(b))return _=se(k(b),_),new Q(k(_.g),k(_.h));if(P(_))return _=se(b,k(_)),new Q(k(_.g),_.h);if(b.g.length>30){if(P(b)||P(_))throw Error("slowDivide_ only works with positive integers.");for(var w=E,v=_;v.l(b)<=0;)w=Te(w),v=Te(v);var I=pe(w,1),R=pe(v,1);for(v=pe(v,2),w=pe(w,2);!g(v);){var y=R.add(v);y.l(b)<=0&&(I=I.add(w),R=y),v=pe(v,1),w=pe(w,1)}return _=q(b,I.j(_)),new Q(I,_)}for(I=d;b.l(_)>=0;){for(w=Math.max(1,Math.floor(b.m()/_.m())),v=Math.ceil(Math.log(w)/Math.LN2),v=v<=48?1:Math.pow(2,v-48),R=l(w),y=R.j(_);P(y)||y.l(b)>0;)w-=v,R=l(w),y=R.j(_);g(R)&&(R=E),I=I.add(R),b=q(b,y)}return new Q(I,b)}n.B=function(b){return se(this,b).h},n.and=function(b){let _=Math.max(this.g.length,b.g.length),w=[];for(let v=0;v<_;v++)w[v]=this.i(v)&b.i(v);return new o(w,this.h&b.h)},n.or=function(b){let _=Math.max(this.g.length,b.g.length),w=[];for(let v=0;v<_;v++)w[v]=this.i(v)|b.i(v);return new o(w,this.h|b.h)},n.xor=function(b){let _=Math.max(this.g.length,b.g.length),w=[];for(let v=0;v<_;v++)w[v]=this.i(v)^b.i(v);return new o(w,this.h^b.h)};function Te(b){let _=b.g.length+1,w=[];for(let v=0;v<_;v++)w[v]=b.i(v)<<1|b.i(v-1)>>>31;return new o(w,b.h)}function pe(b,_){let w=_>>5;_%=32;let v=b.g.length-w,I=[];for(let R=0;R<v;R++)I[R]=_>0?b.i(R+w)>>>_|b.i(R+w+1)<<32-_:b.i(R+w);return new o(I,b.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Ah=lC.Md5=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=l,o.fromString=B,Dn=lC.Integer=o}).apply(typeof uC<"u"?uC:typeof self<"u"?self:typeof window<"u"?window:{});function ze(n,e,t,r){if(t==="a"&&!r)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?n!==e||!r:!e.has(n))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?r:t==="a"?r.call(n):r?r.value:e.get(n)}var _c=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},In={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var vh,o0,Ds,Sh,ao,yc,Rh,Ph,Nh;(function(){var n,e=Object.defineProperty;function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof _c=="object"&&_c];for(var h=0;h<a.length;++h){var f=a[h];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=t(this);function s(a,h){if(h)e:{var f=r;a=a.split(".");for(var p=0;p<a.length-1;p++){var S=a[p];if(!(S in f))break e;f=f[S]}a=a[a.length-1],p=f[a],h=h(p),h!=p&&h!=null&&e(f,a,{configurable:!0,writable:!0,value:h})}}s("Symbol.dispose",function(a){return a||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(a){return a||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(a){return a||function(h){var f=[],p;for(p in h)Object.prototype.hasOwnProperty.call(h,p)&&f.push([p,h[p]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function c(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function u(a,h,f){return a.call.apply(a.bind,arguments)}function l(a,h,f){return l=u,l.apply(null,arguments)}function B(a,h){var f=Array.prototype.slice.call(arguments,1);return function(){var p=f.slice();return p.push.apply(p,arguments),a.apply(this,p)}}function d(a,h){function f(){}f.prototype=h.prototype,a.Z=h.prototype,a.prototype=new f,a.prototype.constructor=a,a.Ob=function(p,S,N){for(var j=Array(arguments.length-2),ie=2;ie<arguments.length;ie++)j[ie-2]=arguments[ie];return h.prototype[S].apply(p,j)}}var E=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?a=>a&&AsyncContext.Snapshot.wrap(a):a=>a;function T(a){let h=a.length;if(h>0){let f=Array(h);for(let p=0;p<h;p++)f[p]=a[p];return f}return[]}function g(a,h){for(let p=1;p<arguments.length;p++){let S=arguments[p];var f=typeof S;if(f=f!="object"?f:S?Array.isArray(S)?"array":f:"null",f=="array"||f=="object"&&typeof S.length=="number"){f=a.length||0;let N=S.length||0;a.length=f+N;for(let j=0;j<N;j++)a[f+j]=S[j]}else a.push(S)}}class P{constructor(h,f){this.i=h,this.j=f,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function k(a){o.setTimeout(()=>{throw a},0)}function q(){var a=b;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class ${constructor(){this.h=this.g=null}add(h,f){let p=Q.get();p.set(h,f),this.h?this.h.next=p:this.g=p,this.h=p}}var Q=new P(()=>new se,a=>a.reset());class se{constructor(){this.next=this.g=this.h=null}set(h,f){this.h=h,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let Te,pe=!1,b=new $,_=()=>{let a=Promise.resolve(void 0);Te=()=>{a.then(w)}};function w(){for(var a;a=q();){try{a.h.call(a.g)}catch(f){k(f)}var h=Q;h.j(a),h.h<100&&(h.h++,a.next=h.g,h.g=a)}pe=!1}function v(){this.u=this.u,this.C=this.C}v.prototype.u=!1,v.prototype.dispose=function(){this.u||(this.u=!0,this.N())},v.prototype[Symbol.dispose]=function(){this.dispose()},v.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function I(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}I.prototype.h=function(){this.defaultPrevented=!0};var R=(function(){if(!o.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let f=()=>{};o.addEventListener("test",f,h),o.removeEventListener("test",f,h)}catch{}return a})();function y(a){return/^[\s\xa0]*$/.test(a)}function gt(a,h){I.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a&&this.init(a,h)}d(gt,I),gt.prototype.init=function(a,h){let f=this.type=a.type,p=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget,h||(f=="mouseover"?h=a.fromElement:f=="mouseout"&&(h=a.toElement)),this.relatedTarget=h,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=a.pointerType,this.state=a.state,this.i=a,a.defaultPrevented&&gt.Z.h.call(this)},gt.prototype.h=function(){gt.Z.h.call(this);let a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var dr="closure_listenable_"+(Math.random()*1e6|0),uw=0;function lw(a,h,f,p,S){this.listener=a,this.proxy=null,this.src=h,this.type=f,this.capture=!!p,this.ha=S,this.key=++uw,this.da=this.fa=!1}function ma(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Ca(a,h,f){for(let p in a)h.call(f,a[p],p,a)}function hw(a,h){for(let f in a)h.call(void 0,a[f],f,a)}function Ip(a){let h={};for(let f in a)h[f]=a[f];return h}let Tp="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function bp(a,h){let f,p;for(let S=1;S<arguments.length;S++){p=arguments[S];for(f in p)a[f]=p[f];for(let N=0;N<Tp.length;N++)f=Tp[N],Object.prototype.hasOwnProperty.call(p,f)&&(a[f]=p[f])}}function Ea(a){this.src=a,this.g={},this.h=0}Ea.prototype.add=function(a,h,f,p,S){let N=a.toString();a=this.g[N],a||(a=this.g[N]=[],this.h++);let j=Zu(a,h,p,S);return j>-1?(h=a[j],f||(h.fa=!1)):(h=new lw(h,this.src,N,!!p,S),h.fa=f,a.push(h)),h};function Xu(a,h){let f=h.type;if(f in a.g){var p=a.g[f],S=Array.prototype.indexOf.call(p,h,void 0),N;(N=S>=0)&&Array.prototype.splice.call(p,S,1),N&&(ma(h),a.g[f].length==0&&(delete a.g[f],a.h--))}}function Zu(a,h,f,p){for(let S=0;S<a.length;++S){let N=a[S];if(!N.da&&N.listener==h&&N.capture==!!f&&N.ha==p)return S}return-1}var el="closure_lm_"+(Math.random()*1e6|0),tl={};function Ap(a,h,f,p,S){if(Array.isArray(h)){for(let N=0;N<h.length;N++)Ap(a,h[N],f,p,S);return null}return f=Rp(f),a&&a[dr]?a.J(h,f,c(p)?!!p.capture:!1,S):Bw(a,h,f,!1,p,S)}function Bw(a,h,f,p,S,N){if(!h)throw Error("Invalid event type");let j=c(S)?!!S.capture:!!S,ie=rl(a);if(ie||(a[el]=ie=new Ea(a)),f=ie.add(h,f,p,j,N),f.proxy)return f;if(p=fw(),f.proxy=p,p.src=a,p.listener=f,a.addEventListener)R||(S=j),S===void 0&&(S=!1),a.addEventListener(h.toString(),p,S);else if(a.attachEvent)a.attachEvent(Sp(h.toString()),p);else if(a.addListener&&a.removeListener)a.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return f}function fw(){function a(f){return h.call(a.src,a.listener,f)}let h=dw;return a}function vp(a,h,f,p,S){if(Array.isArray(h))for(var N=0;N<h.length;N++)vp(a,h[N],f,p,S);else p=c(p)?!!p.capture:!!p,f=Rp(f),a&&a[dr]?(a=a.i,N=String(h).toString(),N in a.g&&(h=a.g[N],f=Zu(h,f,p,S),f>-1&&(ma(h[f]),Array.prototype.splice.call(h,f,1),h.length==0&&(delete a.g[N],a.h--)))):a&&(a=rl(a))&&(h=a.g[h.toString()],a=-1,h&&(a=Zu(h,f,p,S)),(f=a>-1?h[a]:null)&&nl(f))}function nl(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[dr])Xu(h.i,a);else{var f=a.type,p=a.proxy;h.removeEventListener?h.removeEventListener(f,p,a.capture):h.detachEvent?h.detachEvent(Sp(f),p):h.addListener&&h.removeListener&&h.removeListener(p),(f=rl(h))?(Xu(f,a),f.h==0&&(f.src=null,h[el]=null)):ma(a)}}}function Sp(a){return a in tl?tl[a]:tl[a]="on"+a}function dw(a,h){if(a.da)a=!0;else{h=new gt(h,this);let f=a.listener,p=a.ha||a.src;a.fa&&nl(a),a=f.call(p,h)}return a}function rl(a){return a=a[el],a instanceof Ea?a:null}var sl="__closure_events_fn_"+(Math.random()*1e9>>>0);function Rp(a){return typeof a=="function"?a:(a[sl]||(a[sl]=function(h){return a.handleEvent(h)}),a[sl])}function st(){v.call(this),this.i=new Ea(this),this.M=this,this.G=null}d(st,v),st.prototype[dr]=!0,st.prototype.removeEventListener=function(a,h,f,p){vp(this,a,h,f,p)};function lt(a,h){var f,p=a.G;if(p)for(f=[];p;p=p.G)f.push(p);if(a=a.M,p=h.type||h,typeof h=="string")h=new I(h,a);else if(h instanceof I)h.target=h.target||a;else{var S=h;h=new I(p,a),bp(h,S)}S=!0;let N,j;if(f)for(j=f.length-1;j>=0;j--)N=h.g=f[j],S=_a(N,p,!0,h)&&S;if(N=h.g=a,S=_a(N,p,!0,h)&&S,S=_a(N,p,!1,h)&&S,f)for(j=0;j<f.length;j++)N=h.g=f[j],S=_a(N,p,!1,h)&&S}st.prototype.N=function(){if(st.Z.N.call(this),this.i){var a=this.i;for(let h in a.g){let f=a.g[h];for(let p=0;p<f.length;p++)ma(f[p]);delete a.g[h],a.h--}}this.G=null},st.prototype.J=function(a,h,f,p){return this.i.add(String(a),h,!1,f,p)},st.prototype.K=function(a,h,f,p){return this.i.add(String(a),h,!0,f,p)};function _a(a,h,f,p){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();let S=!0;for(let N=0;N<h.length;++N){let j=h[N];if(j&&!j.da&&j.capture==f){let ie=j.listener,Me=j.ha||j.src;j.fa&&Xu(a.i,j),S=ie.call(Me,p)!==!1&&S}}return S&&!p.defaultPrevented}function pw(a,h){if(typeof a!="function")if(a&&typeof a.handleEvent=="function")a=l(a.handleEvent,a);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:o.setTimeout(a,h||0)}function Pp(a){a.g=pw(()=>{a.g=null,a.i&&(a.i=!1,Pp(a))},a.l);let h=a.h;a.h=null,a.m.apply(null,h)}class gw extends v{constructor(h,f){super(),this.m=h,this.l=f,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Pp(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Di(a){v.call(this),this.h=a,this.g={}}d(Di,v);var Np=[];function Op(a){Ca(a.g,function(h,f){this.g.hasOwnProperty(f)&&nl(h)},a),a.g={}}Di.prototype.N=function(){Di.Z.N.call(this),Op(this)},Di.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var il=o.JSON.stringify,mw=o.JSON.parse,Cw=class{stringify(a){return o.JSON.stringify(a,void 0)}parse(a){return o.JSON.parse(a,void 0)}};function xp(){}function Fp(){}var Ii={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function ol(){I.call(this,"d")}d(ol,I);function al(){I.call(this,"c")}d(al,I);var pr={},Lp=null;function ya(){return Lp=Lp||new st}pr.Ia="serverreachability";function kp(a){I.call(this,pr.Ia,a)}d(kp,I);function Ti(a){let h=ya();lt(h,new kp(h))}pr.STAT_EVENT="statevent";function Vp(a,h){I.call(this,pr.STAT_EVENT,a),this.stat=h}d(Vp,I);function ht(a){let h=ya();lt(h,new Vp(h,a))}pr.Ja="timingevent";function Mp(a,h){I.call(this,pr.Ja,a),this.size=h}d(Mp,I);function bi(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){a()},h)}function Ai(){this.g=!0}Ai.prototype.ua=function(){this.g=!1};function Ew(a,h,f,p,S,N){a.info(function(){if(a.g)if(N){var j="",ie=N.split("&");for(let Ee=0;Ee<ie.length;Ee++){var Me=ie[Ee].split("=");if(Me.length>1){let je=Me[0];Me=Me[1];let Zt=je.split("_");j=Zt.length>=2&&Zt[1]=="type"?j+(je+"="+Me+"&"):j+(je+"=redacted&")}}}else j=null;else j=N;return"XMLHTTP REQ ("+p+") [attempt "+S+"]: "+h+`
`+f+`
`+j})}function _w(a,h,f,p,S,N,j){a.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+S+"]: "+h+`
`+f+`
`+N+" "+j})}function Bs(a,h,f,p){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+ww(a,f)+(p?" "+p:"")})}function yw(a,h){a.info(function(){return"TIMEOUT: "+h})}Ai.prototype.info=function(){};function ww(a,h){if(!a.g)return h;if(!h)return null;try{let N=JSON.parse(h);if(N){for(a=0;a<N.length;a++)if(Array.isArray(N[a])){var f=N[a];if(!(f.length<2)){var p=f[1];if(Array.isArray(p)&&!(p.length<1)){var S=p[0];if(S!="noop"&&S!="stop"&&S!="close")for(let j=1;j<p.length;j++)p[j]=""}}}}return il(N)}catch{return h}}var wa={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Up={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Gp;function cl(){}d(cl,xp),cl.prototype.g=function(){return new XMLHttpRequest},Gp=new cl;function vi(a){return encodeURIComponent(String(a))}function Dw(a){var h=1;a=a.split(":");let f=[];for(;h>0&&a.length;)f.push(a.shift()),h--;return a.length&&f.push(a.join(":")),f}function jn(a,h,f,p){this.j=a,this.i=h,this.l=f,this.S=p||1,this.V=new Di(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Hp}function Hp(){this.i=null,this.g="",this.h=!1}var qp={},ul={};function ll(a,h,f){a.M=1,a.A=Ia(Xt(h)),a.u=f,a.R=!0,jp(a,null)}function jp(a,h){a.F=Date.now(),Da(a),a.B=Xt(a.A);var f=a.B,p=a.S;Array.isArray(p)||(p=[String(p)]),rg(f.i,"t",p),a.C=0,f=a.j.L,a.h=new Hp,a.g=yg(a.j,f?h:null,!a.u),a.P>0&&(a.O=new gw(l(a.Y,a,a.g),a.P)),h=a.V,f=a.g,p=a.ba;var S="readystatechange";Array.isArray(S)||(S&&(Np[0]=S.toString()),S=Np);for(let N=0;N<S.length;N++){let j=Ap(f,S[N],p||h.handleEvent,!1,h.h||h);if(!j)break;h.g[j.key]=j}h=a.J?Ip(a.J):{},a.u?(a.v||(a.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.B,a.v,a.u,h)):(a.v="GET",a.g.ea(a.B,a.v,null,h)),Ti(),Ew(a.i,a.v,a.B,a.l,a.S,a.u)}jn.prototype.ba=function(a){a=a.target;let h=this.O;h&&Jn(a)==3?h.j():this.Y(a)},jn.prototype.Y=function(a){try{if(a==this.g)e:{let ie=Jn(this.g),Me=this.g.ya(),Ee=this.g.ca();if(!(ie<3)&&(ie!=3||this.g&&(this.h.h||this.g.la()||lg(this.g)))){this.K||ie!=4||Me==7||(Me==8||Ee<=0?Ti(3):Ti(2)),hl(this);var h=this.g.ca();this.X=h;var f=Iw(this);if(this.o=h==200,_w(this.i,this.v,this.B,this.l,this.S,ie,h),this.o){if(this.U&&!this.L){t:{if(this.g){var p,S=this.g;if((p=S.g?S.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!y(p)){var N=p;break t}}N=null}if(a=N)Bs(this.i,this.l,a,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Bl(this,a);else{this.o=!1,this.m=3,ht(12),gr(this),Si(this);break e}}if(this.R){a=!0;let je;for(;!this.K&&this.C<f.length;)if(je=Tw(this,f),je==ul){ie==4&&(this.m=4,ht(14),a=!1),Bs(this.i,this.l,null,"[Incomplete Response]");break}else if(je==qp){this.m=4,ht(15),Bs(this.i,this.l,f,"[Invalid Chunk]"),a=!1;break}else Bs(this.i,this.l,je,null),Bl(this,je);if(Kp(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ie!=4||f.length!=0||this.h.h||(this.m=1,ht(16),a=!1),this.o=this.o&&a,!a)Bs(this.i,this.l,f,"[Invalid Chunked Response]"),gr(this),Si(this);else if(f.length>0&&!this.W){this.W=!0;var j=this.j;j.g==this&&j.aa&&!j.P&&(j.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),El(j),j.P=!0,ht(11))}}else Bs(this.i,this.l,f,null),Bl(this,f);ie==4&&gr(this),this.o&&!this.K&&(ie==4?mg(this.j,this):(this.o=!1,Da(this)))}else Mw(this.g),h==400&&f.indexOf("Unknown SID")>0?(this.m=3,ht(12)):(this.m=0,ht(13)),gr(this),Si(this)}}}catch{}};function Iw(a){if(!Kp(a))return a.g.la();let h=lg(a.g);if(h==="")return"";let f="",p=h.length,S=Jn(a.g)==4;if(!a.h.i){if(typeof TextDecoder>"u")return gr(a),Si(a),"";a.h.i=new o.TextDecoder}for(let N=0;N<p;N++)a.h.h=!0,f+=a.h.i.decode(h[N],{stream:!(S&&N==p-1)});return h.length=0,a.h.g+=f,a.C=0,a.h.g}function Kp(a){return a.g?a.v=="GET"&&a.M!=2&&a.j.Aa:!1}function Tw(a,h){var f=a.C,p=h.indexOf(`
`,f);return p==-1?ul:(f=Number(h.substring(f,p)),isNaN(f)?qp:(p+=1,p+f>h.length?ul:(h=h.slice(p,p+f),a.C=p+f,h)))}jn.prototype.cancel=function(){this.K=!0,gr(this)};function Da(a){a.T=Date.now()+a.H,zp(a,a.H)}function zp(a,h){if(a.D!=null)throw Error("WatchDog timer not null");a.D=bi(l(a.aa,a),h)}function hl(a){a.D&&(o.clearTimeout(a.D),a.D=null)}jn.prototype.aa=function(){this.D=null;let a=Date.now();a-this.T>=0?(yw(this.i,this.B),this.M!=2&&(Ti(),ht(17)),gr(this),this.m=2,Si(this)):zp(this,this.T-a)};function Si(a){a.j.I==0||a.K||mg(a.j,a)}function gr(a){hl(a);var h=a.O;h&&typeof h.dispose=="function"&&h.dispose(),a.O=null,Op(a.V),a.g&&(h=a.g,a.g=null,h.abort(),h.dispose())}function Bl(a,h){try{var f=a.j;if(f.I!=0&&(f.g==a||fl(f.h,a))){if(!a.L&&fl(f.h,a)&&f.I==3){try{var p=f.Ba.g.parse(h)}catch{p=null}if(Array.isArray(p)&&p.length==3){var S=p;if(S[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<a.F)Ra(f),va(f);else break e;Cl(f),ht(18)}}else f.xa=S[1],0<f.xa-f.K&&S[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=bi(l(f.Va,f),6e3));Qp(f.h)<=1&&f.ta&&(f.ta=void 0)}else Cr(f,11)}else if((a.L||f.g==a)&&Ra(f),!y(h))for(S=f.Ba.g.parse(h),h=0;h<S.length;h++){let Ee=S[h],je=Ee[0];if(!(je<=f.K))if(f.K=je,Ee=Ee[1],f.I==2)if(Ee[0]=="c"){f.M=Ee[1],f.ba=Ee[2];let Zt=Ee[3];Zt!=null&&(f.ka=Zt,f.j.info("VER="+f.ka));let Er=Ee[4];Er!=null&&(f.za=Er,f.j.info("SVER="+f.za));let Wn=Ee[5];Wn!=null&&typeof Wn=="number"&&Wn>0&&(p=1.5*Wn,f.O=p,f.j.info("backChannelRequestTimeoutMs_="+p)),p=f;let Qn=a.g;if(Qn){let Na=Qn.g?Qn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Na){var N=p.h;N.g||Na.indexOf("spdy")==-1&&Na.indexOf("quic")==-1&&Na.indexOf("h2")==-1||(N.j=N.l,N.g=new Set,N.h&&(dl(N,N.h),N.h=null))}if(p.G){let _l=Qn.g?Qn.g.getResponseHeader("X-HTTP-Session-Id"):null;_l&&(p.wa=_l,we(p.J,p.G,_l))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-a.F,f.j.info("Handshake RTT: "+f.T+"ms")),p=f;var j=a;if(p.na=_g(p,p.L?p.ba:null,p.W),j.L){$p(p.h,j);var ie=j,Me=p.O;Me&&(ie.H=Me),ie.D&&(hl(ie),Da(ie)),p.g=j}else pg(p);f.i.length>0&&Sa(f)}else Ee[0]!="stop"&&Ee[0]!="close"||Cr(f,7);else f.I==3&&(Ee[0]=="stop"||Ee[0]=="close"?Ee[0]=="stop"?Cr(f,7):ml(f):Ee[0]!="noop"&&f.l&&f.l.qa(Ee),f.A=0)}}Ti(4)}catch{}}var bw=class{constructor(a,h){this.g=a,this.map=h}};function Jp(a){this.l=a||10,o.PerformanceNavigationTiming?(a=o.performance.getEntriesByType("navigation"),a=a.length>0&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Wp(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Qp(a){return a.h?1:a.g?a.g.size:0}function fl(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function dl(a,h){a.g?a.g.add(h):a.h=h}function $p(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}Jp.prototype.cancel=function(){if(this.i=Yp(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Yp(a){if(a.h!=null)return a.i.concat(a.h.G);if(a.g!=null&&a.g.size!==0){let h=a.i;for(let f of a.g.values())h=h.concat(f.G);return h}return T(a.i)}var Xp=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Aw(a,h){if(a){a=a.split("&");for(let f=0;f<a.length;f++){let p=a[f].indexOf("="),S,N=null;p>=0?(S=a[f].substring(0,p),N=a[f].substring(p+1)):S=a[f],h(S,N?decodeURIComponent(N.replace(/\+/g," ")):"")}}}function Kn(a){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;a instanceof Kn?(this.l=a.l,Ri(this,a.j),this.o=a.o,this.g=a.g,Pi(this,a.u),this.h=a.h,pl(this,sg(a.i)),this.m=a.m):a&&(h=String(a).match(Xp))?(this.l=!1,Ri(this,h[1]||"",!0),this.o=Ni(h[2]||""),this.g=Ni(h[3]||"",!0),Pi(this,h[4]),this.h=Ni(h[5]||"",!0),pl(this,h[6]||"",!0),this.m=Ni(h[7]||"")):(this.l=!1,this.i=new xi(null,this.l))}Kn.prototype.toString=function(){let a=[];var h=this.j;h&&a.push(Oi(h,Zp,!0),":");var f=this.g;return(f||h=="file")&&(a.push("//"),(h=this.o)&&a.push(Oi(h,Zp,!0),"@"),a.push(vi(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&a.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(Oi(f,f.charAt(0)=="/"?Rw:Sw,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",Oi(f,Nw)),a.join("")},Kn.prototype.resolve=function(a){let h=Xt(this),f=!!a.j;f?Ri(h,a.j):f=!!a.o,f?h.o=a.o:f=!!a.g,f?h.g=a.g:f=a.u!=null;var p=a.h;if(f)Pi(h,a.u);else if(f=!!a.h){if(p.charAt(0)!="/")if(this.g&&!this.h)p="/"+p;else{var S=h.h.lastIndexOf("/");S!=-1&&(p=h.h.slice(0,S+1)+p)}if(S=p,S==".."||S==".")p="";else if(S.indexOf("./")!=-1||S.indexOf("/.")!=-1){p=S.lastIndexOf("/",0)==0,S=S.split("/");let N=[];for(let j=0;j<S.length;){let ie=S[j++];ie=="."?p&&j==S.length&&N.push(""):ie==".."?((N.length>1||N.length==1&&N[0]!="")&&N.pop(),p&&j==S.length&&N.push("")):(N.push(ie),p=!0)}p=N.join("/")}else p=S}return f?h.h=p:f=a.i.toString()!=="",f?pl(h,sg(a.i)):f=!!a.m,f&&(h.m=a.m),h};function Xt(a){return new Kn(a)}function Ri(a,h,f){a.j=f?Ni(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function Pi(a,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);a.u=h}else a.u=null}function pl(a,h,f){h instanceof xi?(a.i=h,Ow(a.i,a.l)):(f||(h=Oi(h,Pw)),a.i=new xi(h,a.l))}function we(a,h,f){a.i.set(h,f)}function Ia(a){return we(a,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),a}function Ni(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Oi(a,h,f){return typeof a=="string"?(a=encodeURI(a).replace(h,vw),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function vw(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Zp=/[#\/\?@]/g,Sw=/[#\?:]/g,Rw=/[#\?]/g,Pw=/[#\?@]/g,Nw=/#/g;function xi(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function mr(a){a.g||(a.g=new Map,a.h=0,a.i&&Aw(a.i,function(h,f){a.add(decodeURIComponent(h.replace(/\+/g," ")),f)}))}n=xi.prototype,n.add=function(a,h){mr(this),this.i=null,a=fs(this,a);let f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(h),this.h+=1,this};function eg(a,h){mr(a),h=fs(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function tg(a,h){return mr(a),h=fs(a,h),a.g.has(h)}n.forEach=function(a,h){mr(this),this.g.forEach(function(f,p){f.forEach(function(S){a.call(h,S,p,this)},this)},this)};function ng(a,h){mr(a);let f=[];if(typeof h=="string")tg(a,h)&&(f=f.concat(a.g.get(fs(a,h))));else for(a=Array.from(a.g.values()),h=0;h<a.length;h++)f=f.concat(a[h]);return f}n.set=function(a,h){return mr(this),this.i=null,a=fs(this,a),tg(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},n.get=function(a,h){return a?(a=ng(this,a),a.length>0?String(a[0]):h):h};function rg(a,h,f){eg(a,h),f.length>0&&(a.i=null,a.g.set(fs(a,h),T(f)),a.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],h=Array.from(this.g.keys());for(let p=0;p<h.length;p++){var f=h[p];let S=vi(f);f=ng(this,f);for(let N=0;N<f.length;N++){let j=S;f[N]!==""&&(j+="="+vi(f[N])),a.push(j)}}return this.i=a.join("&")};function sg(a){let h=new xi;return h.i=a.i,a.g&&(h.g=new Map(a.g),h.h=a.h),h}function fs(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function Ow(a,h){h&&!a.j&&(mr(a),a.i=null,a.g.forEach(function(f,p){let S=p.toLowerCase();p!=S&&(eg(this,p),rg(this,S,f))},a)),a.j=h}function xw(a,h){let f=new Ai;if(o.Image){let p=new Image;p.onload=B(zn,f,"TestLoadImage: loaded",!0,h,p),p.onerror=B(zn,f,"TestLoadImage: error",!1,h,p),p.onabort=B(zn,f,"TestLoadImage: abort",!1,h,p),p.ontimeout=B(zn,f,"TestLoadImage: timeout",!1,h,p),o.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=a}else h(!1)}function Fw(a,h){let f=new Ai,p=new AbortController,S=setTimeout(()=>{p.abort(),zn(f,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:p.signal}).then(N=>{clearTimeout(S),N.ok?zn(f,"TestPingServer: ok",!0,h):zn(f,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(S),zn(f,"TestPingServer: error",!1,h)})}function zn(a,h,f,p,S){try{S&&(S.onload=null,S.onerror=null,S.onabort=null,S.ontimeout=null),p(f)}catch{}}function Lw(){this.g=new Cw}function Ta(a){this.i=a.Sb||null,this.h=a.ab||!1}d(Ta,xp),Ta.prototype.g=function(){return new ba(this.i,this.h)};function ba(a,h){st.call(this),this.H=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(ba,st),n=ba.prototype,n.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=a,this.D=h,this.readyState=1,Li(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};a&&(h.body=a),(this.H||o).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Fi(this)),this.readyState=0},n.Pa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Li(this)),this.g&&(this.readyState=3,Li(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;ig(this)}else a.text().then(this.Oa.bind(this),this.ga.bind(this))};function ig(a){a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a))}n.Ma=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?Fi(this):Li(this),this.readyState==3&&ig(this)}},n.Oa=function(a){this.g&&(this.response=this.responseText=a,Fi(this))},n.Na=function(a){this.g&&(this.response=a,Fi(this))},n.ga=function(){this.g&&Fi(this)};function Fi(a){a.readyState=4,a.l=null,a.j=null,a.B=null,Li(a)}n.setRequestHeader=function(a,h){this.A.append(a,h)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],h=this.h.entries();for(var f=h.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=h.next();return a.join(`\r
`)};function Li(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(ba.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function og(a){let h="";return Ca(a,function(f,p){h+=p,h+=":",h+=f,h+=`\r
`}),h}function gl(a,h,f){e:{for(p in f){var p=!1;break e}p=!0}p||(f=og(f),typeof a=="string"?f!=null&&vi(f):we(a,h,f))}function be(a){st.call(this),this.headers=new Map,this.L=a||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(be,st);var kw=/^https?$/i,Vw=["POST","PUT"];n=be.prototype,n.Fa=function(a){this.H=a},n.ea=function(a,h,f,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Gp.g(),this.g.onreadystatechange=E(l(this.Ca,this));try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(N){ag(this,N);return}if(a=f||"",f=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var S in p)f.set(S,p[S]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(let N of p.keys())f.set(N,p.get(N));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(f.keys()).find(N=>N.toLowerCase()=="content-type"),S=o.FormData&&a instanceof o.FormData,!(Array.prototype.indexOf.call(Vw,h,void 0)>=0)||p||S||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[N,j]of f)this.g.setRequestHeader(N,j);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(a),this.v=!1}catch(N){ag(this,N)}};function ag(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.o=5,cg(a),Aa(a)}function cg(a){a.A||(a.A=!0,lt(a,"complete"),lt(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=a||7,lt(this,"complete"),lt(this,"abort"),Aa(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Aa(this,!0)),be.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?ug(this):this.Xa())},n.Xa=function(){ug(this)};function ug(a){if(a.h&&typeof i<"u"){if(a.v&&Jn(a)==4)setTimeout(a.Ca.bind(a),0);else if(lt(a,"readystatechange"),Jn(a)==4){a.h=!1;try{let N=a.ca();e:switch(N){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var f;if(!(f=h)){var p;if(p=N===0){let j=String(a.D).match(Xp)[1]||null;!j&&o.self&&o.self.location&&(j=o.self.location.protocol.slice(0,-1)),p=!kw.test(j?j.toLowerCase():"")}f=p}if(f)lt(a,"complete"),lt(a,"success");else{a.o=6;try{var S=Jn(a)>2?a.g.statusText:""}catch{S=""}a.l=S+" ["+a.ca()+"]",cg(a)}}finally{Aa(a)}}}}function Aa(a,h){if(a.g){a.m&&(clearTimeout(a.m),a.m=null);let f=a.g;a.g=null,h||lt(a,"ready");try{f.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function Jn(a){return a.g?a.g.readyState:0}n.ca=function(){try{return Jn(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),mw(h)}};function lg(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.F){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Mw(a){let h={};a=(a.g&&Jn(a)>=2&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<a.length;p++){if(y(a[p]))continue;var f=Dw(a[p]);let S=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let N=h[S]||[];h[S]=N,N.push(f)}hw(h,function(p){return p.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function ki(a,h,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||h}function hg(a){this.za=0,this.i=[],this.j=new Ai,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=ki("failFast",!1,a),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=ki("baseRetryDelayMs",5e3,a),this.Za=ki("retryDelaySeedMs",1e4,a),this.Ta=ki("forwardChannelMaxRetries",2,a),this.va=ki("forwardChannelRequestTimeoutMs",2e4,a),this.ma=a&&a.xmlHttpFactory||void 0,this.Ua=a&&a.Rb||void 0,this.Aa=a&&a.useFetchStreams||!1,this.O=void 0,this.L=a&&a.supportsCrossDomainXhr||!1,this.M="",this.h=new Jp(a&&a.concurrentRequestLimit),this.Ba=new Lw,this.S=a&&a.fastHandshake||!1,this.R=a&&a.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=a&&a.Pb||!1,a&&a.ua&&this.j.ua(),a&&a.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&a&&a.detectBufferingProxy||!1,this.ia=void 0,a&&a.longPollingTimeout&&a.longPollingTimeout>0&&(this.ia=a.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=hg.prototype,n.ka=8,n.I=1,n.connect=function(a,h,f,p){ht(0),this.W=a,this.H=h||{},f&&p!==void 0&&(this.H.OSID=f,this.H.OAID=p),this.F=this.X,this.J=_g(this,null,this.W),Sa(this)};function ml(a){if(Bg(a),a.I==3){var h=a.V++,f=Xt(a.J);if(we(f,"SID",a.M),we(f,"RID",h),we(f,"TYPE","terminate"),Vi(a,f),h=new jn(a,a.j,h),h.M=2,h.A=Ia(Xt(f)),f=!1,o.navigator&&o.navigator.sendBeacon)try{f=o.navigator.sendBeacon(h.A.toString(),"")}catch{}!f&&o.Image&&(new Image().src=h.A,f=!0),f||(h.g=yg(h.j,null),h.g.ea(h.A)),h.F=Date.now(),Da(h)}Eg(a)}function va(a){a.g&&(El(a),a.g.cancel(),a.g=null)}function Bg(a){va(a),a.v&&(o.clearTimeout(a.v),a.v=null),Ra(a),a.h.cancel(),a.m&&(typeof a.m=="number"&&o.clearTimeout(a.m),a.m=null)}function Sa(a){if(!Wp(a.h)&&!a.m){a.m=!0;var h=a.Ea;Te||_(),pe||(Te(),pe=!0),b.add(h,a),a.D=0}}function Uw(a,h){return Qp(a.h)>=a.h.j-(a.m?1:0)?!1:a.m?(a.i=h.G.concat(a.i),!0):a.I==1||a.I==2||a.D>=(a.Sa?0:a.Ta)?!1:(a.m=bi(l(a.Ea,a,h),Cg(a,a.D)),a.D++,!0)}n.Ea=function(a){if(this.m)if(this.m=null,this.I==1){if(!a){this.V=Math.floor(Math.random()*1e5),a=this.V++;let S=new jn(this,this.j,a),N=this.o;if(this.U&&(N?(N=Ip(N),bp(N,this.U)):N=this.U),this.u!==null||this.R||(S.J=N,N=null),this.S)e:{for(var h=0,f=0;f<this.i.length;f++){t:{var p=this.i[f];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(h+=p,h>4096){h=f;break e}if(h===4096||f===this.i.length-1){h=f+1;break e}}h=1e3}else h=1e3;h=dg(this,S,h),f=Xt(this.J),we(f,"RID",a),we(f,"CVER",22),this.G&&we(f,"X-HTTP-Session-Id",this.G),Vi(this,f),N&&(this.R?h="headers="+vi(og(N))+"&"+h:this.u&&gl(f,this.u,N)),dl(this.h,S),this.Ra&&we(f,"TYPE","init"),this.S?(we(f,"$req",h),we(f,"SID","null"),S.U=!0,ll(S,f,null)):ll(S,f,h),this.I=2}}else this.I==3&&(a?fg(this,a):this.i.length==0||Wp(this.h)||fg(this))};function fg(a,h){var f;h?f=h.l:f=a.V++;let p=Xt(a.J);we(p,"SID",a.M),we(p,"RID",f),we(p,"AID",a.K),Vi(a,p),a.u&&a.o&&gl(p,a.u,a.o),f=new jn(a,a.j,f,a.D+1),a.u===null&&(f.J=a.o),h&&(a.i=h.G.concat(a.i)),h=dg(a,f,1e3),f.H=Math.round(a.va*.5)+Math.round(a.va*.5*Math.random()),dl(a.h,f),ll(f,p,h)}function Vi(a,h){a.H&&Ca(a.H,function(f,p){we(h,p,f)}),a.l&&Ca({},function(f,p){we(h,p,f)})}function dg(a,h,f){f=Math.min(a.i.length,f);let p=a.l?l(a.l.Ka,a.l,a):null;e:{var S=a.i;let ie=-1;for(;;){let Me=["count="+f];ie==-1?f>0?(ie=S[0].g,Me.push("ofs="+ie)):ie=0:Me.push("ofs="+ie);let Ee=!0;for(let je=0;je<f;je++){var N=S[je].g;let Zt=S[je].map;if(N-=ie,N<0)ie=Math.max(0,S[je].g-100),Ee=!1;else try{N="req"+N+"_"||"";try{var j=Zt instanceof Map?Zt:Object.entries(Zt);for(let[Er,Wn]of j){let Qn=Wn;c(Wn)&&(Qn=il(Wn)),Me.push(N+Er+"="+encodeURIComponent(Qn))}}catch(Er){throw Me.push(N+"type="+encodeURIComponent("_badmap")),Er}}catch{p&&p(Zt)}}if(Ee){j=Me.join("&");break e}}j=void 0}return a=a.i.splice(0,f),h.G=a,j}function pg(a){if(!a.g&&!a.v){a.Y=1;var h=a.Da;Te||_(),pe||(Te(),pe=!0),b.add(h,a),a.A=0}}function Cl(a){return a.g||a.v||a.A>=3?!1:(a.Y++,a.v=bi(l(a.Da,a),Cg(a,a.A)),a.A++,!0)}n.Da=function(){if(this.v=null,gg(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var a=4*this.T;this.j.info("BP detection timer enabled: "+a),this.B=bi(l(this.Wa,this),a)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ht(10),va(this),gg(this))};function El(a){a.B!=null&&(o.clearTimeout(a.B),a.B=null)}function gg(a){a.g=new jn(a,a.j,"rpc",a.Y),a.u===null&&(a.g.J=a.o),a.g.P=0;var h=Xt(a.na);we(h,"RID","rpc"),we(h,"SID",a.M),we(h,"AID",a.K),we(h,"CI",a.F?"0":"1"),!a.F&&a.ia&&we(h,"TO",a.ia),we(h,"TYPE","xmlhttp"),Vi(a,h),a.u&&a.o&&gl(h,a.u,a.o),a.O&&(a.g.H=a.O);var f=a.g;a=a.ba,f.M=1,f.A=Ia(Xt(h)),f.u=null,f.R=!0,jp(f,a)}n.Va=function(){this.C!=null&&(this.C=null,va(this),Cl(this),ht(19))};function Ra(a){a.C!=null&&(o.clearTimeout(a.C),a.C=null)}function mg(a,h){var f=null;if(a.g==h){Ra(a),El(a),a.g=null;var p=2}else if(fl(a.h,h))f=h.G,$p(a.h,h),p=1;else return;if(a.I!=0){if(h.o)if(p==1){f=h.u?h.u.length:0,h=Date.now()-h.F;var S=a.D;p=ya(),lt(p,new Mp(p,f)),Sa(a)}else pg(a);else if(S=h.m,S==3||S==0&&h.X>0||!(p==1&&Uw(a,h)||p==2&&Cl(a)))switch(f&&f.length>0&&(h=a.h,h.i=h.i.concat(f)),S){case 1:Cr(a,5);break;case 4:Cr(a,10);break;case 3:Cr(a,6);break;default:Cr(a,2)}}}function Cg(a,h){let f=a.Qa+Math.floor(Math.random()*a.Za);return a.isActive()||(f*=2),f*h}function Cr(a,h){if(a.j.info("Error code "+h),h==2){var f=l(a.bb,a),p=a.Ua;let S=!p;p=new Kn(p||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Ri(p,"https"),Ia(p),S?xw(p.toString(),f):Fw(p.toString(),f)}else ht(2);a.I=0,a.l&&a.l.pa(h),Eg(a),Bg(a)}n.bb=function(a){a?(this.j.info("Successfully pinged google.com"),ht(2)):(this.j.info("Failed to ping google.com"),ht(1))};function Eg(a){if(a.I=0,a.ja=[],a.l){let h=Yp(a.h);(h.length!=0||a.i.length!=0)&&(g(a.ja,h),g(a.ja,a.i),a.h.i.length=0,T(a.i),a.i.length=0),a.l.oa()}}function _g(a,h,f){var p=f instanceof Kn?Xt(f):new Kn(f);if(p.g!="")h&&(p.g=h+"."+p.g),Pi(p,p.u);else{var S=o.location;p=S.protocol,h=h?h+"."+S.hostname:S.hostname,S=+S.port;let N=new Kn(null);p&&Ri(N,p),h&&(N.g=h),S&&Pi(N,S),f&&(N.h=f),p=N}return f=a.G,h=a.wa,f&&h&&we(p,f,h),we(p,"VER",a.ka),Vi(a,p),p}function yg(a,h,f){if(h&&!a.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Aa&&!a.ma?new be(new Ta({ab:f})):new be(a.ma),h.Fa(a.L),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function wg(){}n=wg.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Pa(){}Pa.prototype.g=function(a,h){return new It(a,h)};function It(a,h){st.call(this),this.g=new hg(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(a?a["X-WebChannel-Client-Profile"]=h.sa:a={"X-WebChannel-Client-Profile":h.sa}),this.g.U=a,(a=h&&h.Qb)&&!y(a)&&(this.g.u=a),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!y(h)&&(this.g.G=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new ds(this)}d(It,st),It.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},It.prototype.close=function(){ml(this.g)},It.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.v&&(f={},f.__data__=il(a),a=f);h.i.push(new bw(h.Ya++,a)),h.I==3&&Sa(h)},It.prototype.N=function(){this.g.l=null,delete this.j,ml(this.g),delete this.g,It.Z.N.call(this)};function Dg(a){ol.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(let f in h){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}d(Dg,ol);function Ig(){al.call(this),this.status=1}d(Ig,al);function ds(a){this.g=a}d(ds,wg),ds.prototype.ra=function(){lt(this.g,"a")},ds.prototype.qa=function(a){lt(this.g,new Dg(a))},ds.prototype.pa=function(a){lt(this.g,new Ig)},ds.prototype.oa=function(){lt(this.g,"b")},Pa.prototype.createWebChannel=Pa.prototype.g,It.prototype.send=It.prototype.o,It.prototype.open=It.prototype.m,It.prototype.close=It.prototype.close,Nh=In.createWebChannelTransport=function(){return new Pa},Ph=In.getStatEventTarget=function(){return ya()},Rh=In.Event=pr,yc=In.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},wa.NO_ERROR=0,wa.TIMEOUT=8,wa.HTTP_ERROR=6,ao=In.ErrorCode=wa,Up.COMPLETE="complete",Sh=In.EventType=Up,Fp.EventType=Ii,Ii.OPEN="a",Ii.CLOSE="b",Ii.ERROR="c",Ii.MESSAGE="d",st.prototype.listen=st.prototype.J,Ds=In.WebChannel=Fp,o0=In.FetchXmlHttpFactory=Ta,be.prototype.listenOnce=be.prototype.K,be.prototype.getLastError=be.prototype.Ha,be.prototype.getLastErrorCode=be.prototype.ya,be.prototype.getStatus=be.prototype.ca,be.prototype.getResponseJson=be.prototype.La,be.prototype.getResponseText=be.prototype.la,be.prototype.send=be.prototype.ea,be.prototype.setWithCredentials=be.prototype.Fa,vh=In.XhrIo=be}).apply(typeof _c<"u"?_c:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.11.0
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository [object Object]
* @license MIT
*/var F=class Rr{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Rr.CLASS_NL|Rr.DOT_NL;static PERL=Rr.CLASS_NL|Rr.ONE_LINE|Rr.PERL_X|Rr.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2},tt={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},ho=128,kh=new Int32Array(ho),Vh=new Int32Array(ho),wc=65535;for(let n=0;n<ho;n++)n>=97&&n<=122?kh[n]=n-32:kh[n]=n,n>=65&&n<=90?Vh[n]=n+32:Vh[n]=n;var L=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(n){if(n<ho)return kh[n];let e=String.fromCodePoint(n).toUpperCase(),t=e.codePointAt(0)>wc?2:1;if(e.length>t)return n;let r=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=r.codePointAt(0)>wc?2:1;return r.length>s||r.codePointAt(0)!==n?n:e.codePointAt(0)}static toLowerCase(n){if(n<ho)return Vh[n];let e=String.fromCodePoint(n).toLowerCase(),t=e.codePointAt(0)>wc?2:1;if(e.length>t)return n;let r=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=r.codePointAt(0)>wc?2:1;return r.length>s||r.codePointAt(0)!==n?n:e.codePointAt(0)}},m=class{constructor(n,e=!1){this.data=n,this.isStride1=e,this.SIZE=e?2:3}getLo(n){return this.data[n*this.SIZE]}getHi(n){return this.data[n*this.SIZE+1]}getStride(n){return this.isStride1?1:this.data[n*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},a0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",HC=new Uint8Array(256);for(let n=0;n<64;n++)HC[a0.charCodeAt(n)]=n;var qC=n=>{let e=[],t=0,r=0;for(let s=0;s<n.length;s++){let i=HC[n.charCodeAt(s)];t|=(i&31)<<r,(i&32)===0?(e.push(t),t=0,r=0):r+=5}return e},C=(n,e)=>{let t=qC(n),r=e?t.length/2:t.length/3,s=new Uint32Array(r*3),i=0,o=0;for(let c=0;c<r;c++)i+=t[o++],s[c*3]=i,i+=t[o++],s[c*3+1]=i,s[c*3+2]=e?1:t[o++];return s},c0=n=>{let e=qC(n),t=new Map,r=0;for(let s=0;s<e.length;s+=2){r+=e[s];let i=e[s+1],o=i>>>1^-(i&1);t.set(r,r+o)}return t},Dc=class{constructor(n){this.initializer=n,this.cache=new Map}has(n){return Object.hasOwn(this.initializer,n)}get(n){if(this.cache.has(n))return this.cache.get(n);let e=this.has(n)?this.initializer[n]():null;return this.cache.set(n,e),e}},bt=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=c0("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new m(C("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new Dc({C:()=>new m(C("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new m(C("AfgDgB",!0)),Cf:()=>new m(C("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new m(C("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new m(C("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new m(C("gg2B--B",!0)),L:()=>new m(C("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new m(C("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new m(C("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new m(C("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new m(C("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new m(C("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new m(C("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new m(C("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new m(C("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new m(C("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new m(C("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new m(C("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new m(C("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new m(C("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new m(C("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new m(C("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new m(C("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new m(C("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new m(C("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new m(C("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new m(C("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new m(C("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new m(C("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new m(C("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new m(C("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new m(C("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new m(C("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new m(C("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new m(C("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new m(C("ohIA",!0)),Zp:()=>new m(C("phIA",!0)),Zs:()=>new m(C("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new m(C("wBJIFbF",!0)),Alphabetic:()=>new m(C("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new m(C("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new m(C("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new m(C("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new m(C("7-8DE",!0)),Emoji_Modifier_Base:()=>new m(C("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new m(C("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new m(C("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new m(C("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new m(C("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new m(C("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new m(C("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new m(C("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new m(C("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new m(C("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new Dc({Adlam:()=>new m(C("go6DrCFJFB",!0)),Ahom:()=>new m(C("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new m(C("ggxCmS",!0)),Arabic:()=>new m(C("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new m(C("xpBlBDxBDCks9BE",!0)),Avestan:()=>new m(C("g4iC1BEG",!0)),Balinese:()=>new m(C("g4GsCCxB",!0)),Bamum:()=>new m(C("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new m(C("w26CdDF",!0)),Batak:()=>new m(C("g+GzBJD",!0)),Bengali:()=>new m(C("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new m(C("g17CYDY",!0)),Bhaiksuki:()=>new m(C("ggnCICsBCNLc",!0)),Bopomofo:()=>new m(C("qXB6wLqBxDf",!0)),Brahmi:()=>new m(C("ggkCtCFjBKA",!0)),Braille:()=>new m(C("ggK-H",!0)),Buginese:()=>new m(C("gwGbDB",!0)),Buhid:()=>new m(C("g6FT",!0)),Canadian_Aboriginal:()=>new m(C("ggF-TxRlC7tgCP",!0)),Carian:()=>new m(C("g1gCwB",!0)),Caucasian_Albanian:()=>new m(C("wphCzBMA",!0)),Chakma:()=>new m(C("gokC0BCR",!0)),Cham:()=>new m(C("gwqB2BKNDJDD",!0)),Cherokee:()=>new m(C("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new m(C("w9jCb",!0)),Common:()=>new m(C("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new m(C("ifNxkKzDGG",!0)),Cuneiform:()=>new m(C("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new m(C("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new m(C("w8rCiD",!0)),Cyrillic:()=>new m(C("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new m(C("gghCvC",!0)),Devanagari:()=>new m(C("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new m(C("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new m(C("ggmC7B",!0)),Duployan:()=>new m(C("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new m(C("ggsC1iBL68D",!0)),Elbasan:()=>new m(C("gohCnB",!0)),Elymaic:()=>new m(C("g-jCW",!0)),Ethiopic:()=>new m(C("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new m(C("gqjClBEcJB",!0)),Georgian:()=>new m(C("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new m(C("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new m(C("w5gCa",!0)),Grantha:()=>new m(C("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new m(C("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new m(C("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new m(C("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new m(C("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new m(C("go4C5B",!0)),Han:()=>new m(C("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new m(C("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new m(C("gojCnBJJ",!0)),Hanunoo:()=>new m(C("g5FU",!0)),Hatran:()=>new m(C("gniCSCBGE",!0)),Hebrew:()=>new m(C("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new m(C("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new m(C("giiCVCI",!0)),Inherited:()=>new m(C("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new m(C("g7iCSGH",!0)),Inscriptional_Parthian:()=>new m(C("g6iCVDH",!0)),Javanese:()=>new m(C("gsqBtCDJFB",!0)),Kaithi:()=>new m(C("gkkCiCLA",!0)),Kannada:()=>new m(C("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new m(C("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new m(C("g4nCQCoBEc",!0)),Kayah_Li:()=>new m(C("goqBtBCA",!0)),Kharoshthi:()=>new m(C("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new m(C("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new m(C("g8F9CDJHJnPf",!0)),Khojki:()=>new m(C("gwkCRCuB",!0)),Khudawadi:()=>new m(C("w1kC6BGJ",!0)),Kirat_Rai:()=>new m(C("gq7C5B",!0)),Lao:()=>new m(C("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new m(C("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new m(C("ggH3BEOEC",!0)),Limbu:()=>new m(C("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new m(C("gwhC2JKVLH",!0)),Linear_B:()=>new m(C("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new m(C("wmpBvBx1eA",!0)),Lycian:()=>new m(C("g0gCc",!0)),Lydian:()=>new m(C("gpiCZGA",!0)),Mahajani:()=>new m(C("wqkCmB",!0)),Makasar:()=>new m(C("g3nCY",!0)),Malayalam:()=>new m(C("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new m(C("giCbDA",!0)),Manichaean:()=>new m(C("g2iCmBFL",!0)),Marchen:()=>new m(C("wjnCfDVCN",!0)),Masaram_Gondi:()=>new m(C("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new m(C("gy7C6C",!0)),Meetei_Mayek:()=>new m(C("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new m(C("gg6DkGDP",!0)),Meroitic_Cursive:()=>new m(C("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new m(C("gsiCf",!0)),Miao:()=>new m(C("g47CqCF4BIQ",!0)),Modi:()=>new m(C("gwlCkCMJ",!0)),Mongolian:()=>new m(C("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new m(C("gy6CeCJFB",!0)),Multani:()=>new m(C("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new m(C("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new m(C("gkiCeJI",!0)),Nag_Mundari:()=>new m(C("wm5DpB",!0)),Nandinagari:()=>new m(C("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new m(C("gsGrBFZHKEB",!0)),Newa:()=>new m(C("gglC7CCE",!0)),Nko:()=>new m(C("g+B6BDC",!0)),Nushu:()=>new m(C("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new m(C("go4DsBENDJFB",!0)),Ogham:()=>new m(C("g0Fc",!0)),Ol_Chiki:()=>new m(C("wiHvB",!0)),Ol_Onal:()=>new m(C("wu5DqBFA",!0)),Old_Hungarian:()=>new m(C("gkjCyBOyBIF",!0)),Old_Italic:()=>new m(C("g4gCjBKC",!0)),Old_North_Arabian:()=>new m(C("g0iCf",!0)),Old_Permic:()=>new m(C("w6gCqB",!0)),Old_Persian:()=>new m(C("g9gCjBFN",!0)),Old_Sogdian:()=>new m(C("g4jCnB",!0)),Old_South_Arabian:()=>new m(C("gziCf",!0)),Old_Turkic:()=>new m(C("ggjCoC",!0)),Old_Uyghur:()=>new m(C("w7jCZ",!0)),Oriya:()=>new m(C("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new m(C("wlhCjBFjB",!0)),Osmanya:()=>new m(C("gkhCdDJ",!0)),Pahawh_Hmong:()=>new m(C("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new m(C("gjiCf",!0)),Pau_Cin_Hau:()=>new m(C("g2mC4B",!0)),Phags_Pa:()=>new m(C("giqB3B",!0)),Phoenician:()=>new m(C("goiCbEA",!0)),Psalter_Pahlavi:()=>new m(C("g8iCRIDNG",!0)),Rejang:()=>new m(C("wpqBjBMA",!0)),Runic:()=>new m(C("g1FqCEK",!0)),Samaritan:()=>new m(C("ggCtBDO",!0)),Saurashtra:()=>new m(C("gkqBlCJL",!0)),Sharada:()=>new m(C("gskC-ChsCH",!0)),Shavian:()=>new m(C("wihCvB",!0)),Siddham:()=>new m(C("gslC1BDlB",!0)),Sidetic:()=>new m(C("gqiCZ",!0)),SignWriting:()=>new m(C("gg2DrUQECO",!0)),Sinhala:()=>new m(C("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new m(C("w5jCpB",!0)),Sora_Sompeng:()=>new m(C("wmkCYIJ",!0)),Soyombo:()=>new m(C("wymCyC",!0)),Sundanese:()=>new m(C("g8G-BhIH",!0)),Sunuwar:()=>new m(C("g+mChBPJ",!0)),Syloti_Nagri:()=>new m(C("ggqBsB",!0)),Syriac:()=>new m(C("g4BNC7BDCxIK",!0)),Tagalog:()=>new m(C("g4FVKA",!0)),Tagbanwa:()=>new m(C("g7FMCCCB",!0)),Tai_Le:()=>new m(C("wqGdDE",!0)),Tai_Tham:()=>new m(C("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new m(C("g0qBiCZE",!0)),Tai_Yo:()=>new m(C("g25DeCVJB",!0)),Takri:()=>new m(C("g0lC5BHJ",!0)),Tamil:()=>new m(C("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new m(C("wz6CuCCJ",!0)),Tangut:()=>new m(C("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new m(C("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new m(C("g8BxB",!0)),Thai:()=>new m(C("hwD5BGb",!0)),Tibetan:()=>new m(C("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new m(C("wpL3BIBPA",!0)),Tirhuta:()=>new m(C("gklCnCJJ",!0)),Todhri:()=>new m(C("guhCzB",!0)),Tolong_Siki:()=>new m(C("wtnCrBFJ",!0)),Toto:()=>new m(C("w04De",!0)),Tulu_Tigalari:()=>new m(C("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new m(C("g8gCdCA",!0)),Unknown:()=>new m(C("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new m(C("gopBrJ",!0)),Vithkuqi:()=>new m(C("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new m(C("g24D5BGA",!0)),Warang_Citi:()=>new m(C("glmCyCNA",!0)),Yezidi:()=>new m(C("g0jCpBCCDB",!0)),Yi:()=>new m(C("ggoBskBE2B",!0)),Zanabazar_Square:()=>new m(C("gwmCnC",!0))});static FOLD_CATEGORIES=new Dc({L:()=>new m(C("laA",!0)),LC:()=>new m(C("laA",!0)),Ll:()=>new m(C("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new m(C("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new m(C("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new m(C("5cgBgBlgHAB",!1)),Mn:()=>new m(C("5cgBgBlgHAB",!1)),Emoji:()=>new m(C("8mJA",!0)),Extended_Pictographic:()=>new m(C("8mJA",!0)),Lowercase:()=>new m(C("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new m(C("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new m(C("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new Dc({Common:()=>new m(C("8cgBgB",!1)),Greek:()=>new m(C("1FwUwU",!1)),Inherited:()=>new m(C("5cgBgBlgHAB",!1))})},K=class Et{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===Et.RUNE_ERROR||e>=Et.MIN_HIGH_SURROGATE&&e<=Et.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let r=0,s=e.length;for(;r<s;){let i=r+Math.floor((s-r)/2),o=e.getLo(i),c=e.getHi(i);if(o<=t&&t<=c){let u=e.getStride(i);return(t-o)%u===0}t<o?s=i:r=i+1}return!1}static is(e,t){if(t<=Et.MAX_LATIN1){for(let r=0;r<e.length;r++){if(t>e.getHi(r))continue;let s=e.getLo(r);if(t<s)return!1;let i=e.getStride(r);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&Et.is32(e,t)}static isPrint(e){return e<=Et.MAX_LATIN1?e>=32&&e<Et.MAX_ASCII||e>=161&&e!==173:Et.is(bt.Print,e)}static simpleFold(e){if(bt.CASE_ORBIT.has(e))return bt.CASE_ORBIT.get(e);if(e<=Et.MAX_ASCII){let t=L.toLowerCase(e);return t!==e?t:L.toUpperCase(e)}return e}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=Et.MAX_ASCII&&t<=Et.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let r=Et.simpleFold(e);r!==e;r=Et.simpleFold(r))if(r===t)return!0;return!1}},Bo=class extends Error{constructor(n){super(n),this.name="RE2JSException"}},ge=class extends Bo{constructor(n,e=null){let t=`error parsing regexp: ${n}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=n,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},lo=class extends Bo{constructor(n){super(n),this.name="RE2JSCompileException"}},Ct=class extends Bo{constructor(n){super(n),this.name="RE2JSGroupException"}},jC=class extends Bo{constructor(n){super(n),this.name="RE2JSFlagsException"}},Rc=class extends Bo{constructor(n){super(n),this.name="RE2JSInternalException"}},Gh=256,KC=new Uint8Array(Gh);for(let n=0;n<Gh;n++)KC[n]=97<=n&&n<=122||65<=n&&n<=90||48<=n&&n<=57||n===95?1:0;var Oh=null,xh=null,H=class Je{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){return typeof e=="string"||Object.prototype.toString.call(e)==="[object String]"}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static checkPattern(e){if(!Je.isString(e))throw new TypeError(`The pattern must be a string, not ${Je.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkInput(e){if(!Je.isString(e)&&!Je.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Je.typeName(e)}`)}static checkFlags(e){let t=tt.MULTILINE|tt.DOTALL|tt.CASE_INSENSITIVE|tt.DISABLE_UNICODE_GROUPS|tt.LONGEST_MATCH|tt.LOOKBEHINDS;if(!Number.isInteger(e)||(e&~t)!==0)throw new jC("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return L.CODES[0]<=e&&e<=L.CODES[9]||L.CODES.a<=e&&e<=L.CODES.z||L.CODES.A<=e&&e<=L.CODES.Z}static unhex(e){return L.CODES[0]<=e&&e<=L.CODES[9]?e-L.CODES[0]:L.CODES.a<=e&&e<=L.CODES.f?e-L.CODES.a+10:L.CODES.A<=e&&e<=L.CODES.F?e-L.CODES.A+10:-1}static escapeRune(e){let t="";if(K.isPrint(e))Je.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case L.CODES['"']:t+='\\"';break;case L.CODES["\\"]:t+="\\\\";break;case L.CODES["	"]:t+="\\t";break;case L.CODES[`
`]:t+="\\n";break;case L.CODES["\r"]:t+="\\r";break;case L.CODES["\b"]:t+="\\b";break;case L.CODES["\f"]:t+="\\f";break;default:{let r=e.toString(16);e<256?(t+="\\x",r.length===1&&(t+="0"),t+=r):t+=`\\x{${r}}`;break}}return t}static stringToRunes(e){let t=String(e),r=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);r.push(i),s+=i>K.MAX_BMP?2:1}return new Int32Array(r)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Gh?KC[e]===1:!1}static emptyOpContext(e,t){let r=0;return e<0&&(r|=Je.EMPTY_BEGIN_TEXT|Je.EMPTY_BEGIN_LINE),e===10&&(r|=Je.EMPTY_BEGIN_LINE),t<0&&(r|=Je.EMPTY_END_TEXT|Je.EMPTY_END_LINE),t===10&&(r|=Je.EMPTY_END_LINE),Je.isWordRune(e)!==Je.isWordRune(t)?r|=Je.EMPTY_WORD_BOUNDARY:r|=Je.EMPTY_NO_WORD_BOUNDARY,r}static quoteMeta(e){return e.split("").map(t=>Je.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>K.MAX_BMP?2:1}static toArray(e){let t=e.length,r=new Array(t);for(let s=0;s<t;s++)r[s]=e[s];return r}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return Oh||(Oh=new TextEncoder),Oh.encode(e);{let t=[],r=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[r++]=i:i<2048?(t[r++]=i>>6|192,t[r++]=i&63|128):(i&64512)===K.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===K.MIN_LOW_SURROGATE?(i=K.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[r++]=i>>18|240,t[r++]=i>>12&63|128,t[r++]=i>>6&63|128,t[r++]=i&63|128):(t[r++]=i>>12|224,t[r++]=i>>6&63|128,t[r++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){xh||(xh=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return xh.decode(t)}else{let t=[],r=0,s=0;for(;r<e.length;){let i=e[r++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[r++];t[s++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[r++],c=e[r++],u=e[r++],l=((i&7)<<18|(o&63)<<12|(c&63)<<6|u&63)-K.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(K.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(K.MIN_LOW_SURROGATE+(l&1023))}else{let o=e[r++],c=e[r++];t[s++]=String.fromCharCode((i&15)<<12|(o&63)<<6|c&63)}}return t.join("")}}},zC=(n=[],e=0)=>{let t=Object.create(null);for(let r=0;r<n.length;r++){let s=n[r],i=e+r;t[s]=i,t[i]=s}return Object.freeze(t)},xr=class Mh{static Encoding=zC(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===Mh.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===Mh.Encoding.UTF_16}},hC=class extends xr{constructor(n=null){super(),this.bytes=n}getEncoding(){return xr.Encoding.UTF_8}asCharSequence(){return H.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},u0=class extends xr{constructor(n=null){super(),this.charSequence=n}getEncoding(){return xr.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return H.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},Or=class{static utf16(n){return H.checkInput(n),new u0(n)}static utf8(n){return H.isByteArray(n)?new hC(n):new hC(H.stringToUtf8ByteArray(n))}},Bt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},l0=class Is extends Bt{static RUNE_ERROR_STEP=K.RUNE_ERROR<<3|1;constructor(e,t=0,r=e.length){super(),this.bytes=e,this.start=t,this.end=r}hasString(e,t){let r=e.bytes;if(r.length===0)return!0;let s=this.indexOf(this.bytes,r,this.start+t);return s!==-1&&s<=this.end-r.length}hasAnyString(e,t){return e.automaton8().searchUTF8(this.bytes,this.start+t,this.end)}step(e){if(e+=this.start,e>=this.end)return Bt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let r,s,i=128,o=191;if(t>=194&&t<=223)r=2,s=t&31;else if(t>=224&&t<=239)r=3,s=t&15,t===224?i=160:t===237&&(o=159);else if(t>=240&&t<=244)r=4,s=t&7,t===240?i=144:t===244&&(o=143);else return Is.RUNE_ERROR_STEP;if(e+r>this.end)return Is.RUNE_ERROR_STEP;let c=this.bytes[e+1]&255;if(c<i||c>o)return Is.RUNE_ERROR_STEP;if(s=s<<6|c&63,r>2){let u=this.bytes[e+2]&255;if((u&192)!==128)return Is.RUNE_ERROR_STEP;if(s=s<<6|u&63,r>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return Is.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|r}index(e,t){t+=this.start;let r=this.indexOf(this.bytes,e.prefixUTF8,t);return r<0?r:r-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--],t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let o=this.step(s-this.start);t=s+(o&7)===e?o>>3:K.RUNE_ERROR}}let r=e<this.end?this.step(e-this.start)>>3:-1;return H.emptyOpContext(t,r)}indexOf(e,t,r=0){let s=t.length;if(s===0)return r<=this.end?r:-1;let i=t[0],o=this.end-s,c=typeof e.indexOf=="function",u=r;for(;u<=o;){if(c){if(u=e.indexOf(i,u),u===-1||u>o)return-1}else{for(;u<=o&&e[u]!==i;)u++;if(u>o)return-1}let l=!0;for(let B=1;B<s;B++)if(e[u+B]!==t[B]){l=!1;break}if(l)return u;u++}return-1}prefixLength(e){return e.prefixUTF8.length}},h0=class extends Bt{constructor(n,e=0,t=n.length){super(),this.charSequence=n,this.start=e,this.end=t}hasString(n,e){let t=this.charSequence.indexOf(n.str,this.start+e);return t!==-1&&t<=this.end-n.str.length}hasAnyString(n,e){return n.automaton16().searchUTF16(this.charSequence,this.start+e,this.end)}step(n){if(n+=this.start,n>=this.end)return Bt.EOF();let e=this.charSequence.charCodeAt(n);if(e<K.MIN_HIGH_SURROGATE||e>K.MAX_HIGH_SURROGATE||n+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(n+1);return t>=K.MIN_LOW_SURROGATE&&t<=K.MAX_LOW_SURROGATE?(e-K.MIN_HIGH_SURROGATE)*1024+(t-K.MIN_LOW_SURROGATE)+K.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(n,e){e+=this.start;let t=this.charSequence.indexOf(n.prefix,e);return t<0||t>this.end-n.prefix.length?-1:t-e}context(n){n+=this.start;let e=n>this.start&&n<=this.end?this.charSequence.charCodeAt(n-1):-1,t=n<this.end?this.charSequence.charCodeAt(n):-1;return H.emptyOpContext(e,t)}prefixLength(n){return n.prefix.length}},_e=class{static fromUTF8(n,e=0,t=n.length){return new l0(n,e,t)}static fromUTF16(n,e=0,t=void 0){return H.checkInput(n),new h0(n,e,t??n.length)}},BC=class JC{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(r=>{let s=r.codePointAt(0);return s===L.CODES["\\"]||s===L.CODES.$?`\\${r}`:r}).join(""):e.indexOf("$")<0?e:e.split("").map(r=>r.codePointAt(0)===L.CODES.$?"$$":r).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let r=this.patternInput.re2();this.patternGroupCount=r.numberOfCapturingGroups(),this.groups=[],this.namedGroups=r.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=r.numberOfInstructions(),this.lookbehindState=null,t instanceof xr?this.resetMatcherInput(t):H.isByteArray(t)?this.resetMatcherInput(Or.utf8(t)):this.resetMatcherInput(Or.utf16(t))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof xr||(H.isByteArray(e)?e=Or.utf8(e):e=Or.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.reset(),this}start(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Ct(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Ct(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(typeof e=="string"){let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Ct(`group '${e}' not found`);e=s}let t=this.start(e),r=this.end(e);return t<0&&r<0?null:this.substring(t,r)}getNamedGroups(){if(!this.hasMatch)throw new Ct("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Ct(`Group index out of bounds: ${e}`);if(!this.hasMatch)throw new Ct("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.matcherInputLength,r=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],t,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(!r[0])throw new Ct("inconsistency in matching group data");this.groups=r[1],this.hasGroups=!0}matches(){return this.genMatch(0,F.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,F.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Ct(`start index out of bounds: ${e}`);return this.reset(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?_e.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):_e.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,F.UNANCHORED)}genMatch(e,t){let r=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState);return r[0]?(this.groups=r[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?H.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){let r="",s=this.start(),i=this.end();return this.appendPos<s&&(r+=this.substring(this.appendPos,s)),this.appendPos=i,r+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),r}appendReplacementInternalJava(e){let t="",r=0,s=e.length,i=0;for(;i<s;){let o=e.codePointAt(i);if(o===L.CODES["\\"]){if(r<i&&(t+=e.substring(r,i)),i++,i>=s)throw new Ct("character to be escaped is missing");r=i,i++;continue}if(o===L.CODES.$){if(r<i&&(t+=e.substring(r,i)),i+1>=s)throw new Ct("Illegal group reference: group index is missing");let c=e.codePointAt(i+1);if(L.CODES[0]<=c&&c<=L.CODES[9]){let u=c-L.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<L.CODES[0]||d>L.CODES[9]||u*10+d-L.CODES[0]>this.patternGroupCount)break;u=u*10+d-L.CODES[0]}if(u>this.patternGroupCount)throw new Ct(`n > number of groups: ${u}`);let B=this.group(u);B!==null&&(t+=B),i=l,r=i}else if(c===L.CODES["{"]){let u=i+2;for(;u<s&&e.codePointAt(u)!==L.CODES["}"];)u++;if(u>=s)throw new Ct("named capture group is missing trailing '}'");let l=e.substring(i+2,u),B=this.group(l);B!==null&&(t+=B),i=u+1,r=i}else throw new Ct("Illegal group reference");continue}i++}return r<s&&(t+=e.substring(r,s)),t}appendReplacementInternalJs(e){let t=o=>o>=48&&o<=57,r=this.patternGroupCount,s="",i=0;for(;i<e.length;){let o=e.indexOf("$",i);if(o<0)break;s+=e.substring(i,o),i=o;let c=e.charCodeAt(i+1);if(c===L.CODES.$)s+="$",i+=2;else if(c===L.CODES["&"])s+=this.group(0),i+=2;else if(c===L.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===L.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let u=1,l=c-48,B=e.charCodeAt(i+2);if(t(B)&&l*10+B-48<=r&&(u=2,l=l*10+B-48),l>=1&&l<=r){let d=this.group(l);d!==null&&(s+=d)}else s+=e.substring(i,i+1+u);i+=1+u}else if(c===L.CODES["<"]&&this.hasNamedGroups){let u=e.indexOf(">",i+2);if(u<0)s+="$<",i+=2;else{let l=e.substring(i+2,u);if(Object.hasOwn(this.namedGroups,l)){let B=this.group(l);B!==null&&(s+=B)}i=u+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,r=!1){let s="";this.reset();let i=typeof e=="function",o=null;if(i){if(this.groupCount()>=JC.MAX_REPLACER_ARGS)throw new Ct("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,o):this.appendReplacement(e,r),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let r="",s=this.start(),i=this.end();this.appendPos<s&&(r+=this.substring(this.appendPos,s)),this.appendPos=i;let o=this.matchArray();return o.push(s,t),this.hasNamedGroups&&o.push(this.namedGroupsObject()),r+=String(e(...o)),r}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let r=this.group(t);e.push(r===null?void 0:r)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},O=class We{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return We.RUNE<=e&&e<=We.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let r of e)t+=H.escapeRune(r);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let o=this.runes[0];return(this.arg&F.FOLD_CASE)!==0?K.equalsIgnoreCase(o,e):e===o}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return!1;if(e<=this.runes[o+1])return!0}return!1}let r=0,s=t>>1;for(;s>1;){let o=s>>1;r+=this.runes[r+o<<1]<=e?o:0,s-=o}r+=this.runes[r<<1]<=e?1:0;let i=r-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let o=this.runes[0];return(this.arg&F.FOLD_CASE)!==0?K.equalsIgnoreCase(o,e)?0:-1:e===o?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return-1;if(e<=this.runes[o+1])return Math.floor(o/2)}return-1}let r=0,s=t>>1;for(;s>1;){let o=s>>1;r+=this.runes[r+o<<1]<=e?o:0,s-=o}r+=this.runes[r<<1]<=e?1:0;let i=r-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case We.ALT:return`alt -> ${this.out}, ${this.arg}`;case We.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case We.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case We.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case We.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case We.FAIL:return"fail";case We.NOP:return`nop -> ${this.out}`;case We.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case We.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case We.RUNE:return this.runes===null?"rune <null>":["rune ",We.escapeRunes(this.runes),(this.arg&F.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case We.RUNE1:return`rune1 ${We.escapeRunes(this.runes)} -> ${this.out}`;case We.RUNE_ANY:return`any -> ${this.out}`;case We.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},fC=class WC{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;let t=Math.min(this.densePcs.length,WC.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,r=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));r.set(this.denseCaps),this.denseCaps=r}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},B0=class{constructor(n){this.pos=-1,this.pcs=new Int32Array(n.numInst()),this.size=0,this.lbTable=new Int32Array(n.numLb+1)}reset(){this.pos=-1,this.size=0}},QC=class $C{static fromRE2(e){let t=new $C;return t.prog=e.prog,t.re2=e,t.q0=new fC(t.prog.numInst()),t.q1=new fC(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?H.emptyInts():H.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,r,s=null){let i=this.re2.cond;if(i===H.EMPTY_ALL||(r===F.ANCHOR_START||r===F.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let o=this.prog.numLb>0,c=t,u=t,l=!1;o&&(s!==null&&s.pos>=0&&s.pos<=t?(u=s.pos,l=!0):u=0);let B=o&&s!==null,d=this.q0,E=this.q1,T=e.step(u),g=T>>3,P=T&7,k=-1,q=0;T!==Bt.EOF()&&(T=e.step(u+P),k=T>>3,q=T&7);let $;for(u===0?$=H.emptyOpContext(-1,g):$=e.context(u),o&&(l?this.restoreLookbehinds(s,d,$):this.spawnLookbehinds(d,u,$));;){if(d.mainThreads===0){if((i&H.EMPTY_BEGIN_TEXT)!==0&&u!==0||(r===F.ANCHOR_START||r===F.ANCHOR_BOTH)&&u!==0||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&k!==this.re2.prefixRune&&e.canCheckPrefix()){let Te=e.index(this.re2,u);if(Te<0)break;u+=Te,T=e.step(u),g=T>>3,P=T&7,T=e.step(u+P),k=T>>3,q=T&7,$=e.context(u)}}u>=c&&(B&&(this.saveLookbehinds(s,d,u),B=!1),!this.matched&&(u===0||r===F.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=u),this.add(d,this.prog.start,u,this.matchcap,0,$)));let Q=u+P;if($=e.context(Q),this.step(d,E,u,Q,g,$,r,u===e.endPos()),P===0||this.ncap===0&&this.matched)break;u+=P,g=k,P=q,g!==-1&&(T=e.step(u+P),k=T>>3,q=T&7);let se=d;d=E,E=se}return d.clear(),E.clear(),this.matched}matchSet(e,t,r){let s=this.re2.cond;if(s===H.EMPTY_ALL)return[];if((r===F.ANCHOR_START||r===F.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,o=t,c=this.q0,u=this.q1,l=e.step(i),B=l>>3,d=l&7,E=-1,T=0;l!==Bt.EOF()&&(l=e.step(i+d),E=l>>3,T=l&7);let g=i===0?H.emptyOpContext(-1,B):e.context(i),P=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(c,i,g);!(c.mainThreads===0&&((s&H.EMPTY_BEGIN_TEXT)!==0&&i!==0||(r===F.ANCHOR_START||r===F.ANCHOR_BOTH)&&i!==0));){(i===0||r===F.UNANCHORED)&&i>=o&&this.add(c,this.prog.start,i,this.matchcap,0,g);let k=i+d;g=e.context(k);for(let $=0;$<c.size;$++){let Q=c.densePcs[$],se=this.prog.inst[Q],Te=$*this.ncap,pe=!1;switch(se.op){case O.MATCH:if(r===F.ANCHOR_BOTH&&i!==e.endPos())break;P.add(se.arg);break;case O.RUNE:pe=se.matchRune(B);break;case O.RUNE1:pe=B===se.runes[0];break;case O.RUNE_ANY:pe=!0;break;case O.RUNE_ANY_NOT_NL:pe=B!==10;break;default:continue}pe&&this.add(u,se.out,k,c.denseCaps,Te,g)}if(c.clear(),d===0)break;i+=d,B=E,d=T,B!==-1&&(l=e.step(i+d),E=l>>3,T=l&7);let q=c;c=u,u=q}return u.clear(),Array.from(P).sort((k,q)=>k-q)}step(e,t,r,s,i,o,c,u){let l=this.re2.longest;for(let B=0;B<e.size;B++){let d=e.densePcs[B],E=B*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[E])continue;let T=this.prog.inst[d],g=!1;switch(T.op){case O.MATCH:if(c===F.ANCHOR_BOTH&&!u)break;if(this.ncap>0&&(!l||!this.matched||this.matchcap[1]<r)){e.denseCaps[E+1]=r;for(let P=0;P<this.ncap;P++)this.matchcap[P]=e.denseCaps[E+P]}l||(e.size=0),this.matched=!0;break;case O.RUNE:g=T.matchRune(i);break;case O.RUNE1:g=i===T.runes[0];break;case O.RUNE_ANY:g=!0;break;case O.RUNE_ANY_NOT_NL:g=i!==10;break;default:continue}g&&this.add(t,T.out,s,e.denseCaps,E,o)}e.clear()}spawnLookbehinds(e,t,r){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,r)}restoreLookbehinds(e,t,r){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,r)}saveLookbehinds(e,t,r){let s=0;for(let i=0;i<t.size;i++){let o=t.densePcs[i];this.prog.lbInst[o]===1&&O.isRuneOp(this.prog.inst[o].op)&&(e.pcs[s++]=o)}e.size=s,e.pos=r,e.lbTable.set(this.lbTable)}add(e,t,r,s,i,o){let c=this.addStack,u=0;for(;;){for(;t!==0&&!e.contains(t);){let B=e.add(t),d=this.prog.inst[t];switch(d.op){case O.FAIL:t=0;break;case O.ALT:case O.ALT_MATCH:c[u++]=d.arg,c[u++]=0,t=d.out;break;case O.EMPTY_WIDTH:t=(d.arg&~o)===0?d.out:0;break;case O.NOP:t=d.out;break;case O.CAPTURE:d.arg<this.ncap&&(c[u++]=-d.arg-1,c[u++]=s[i+d.arg],s[i+d.arg]=r),t=d.out;break;case O.LB_WRITE:this.lbTable[Math.abs(d.arg)]=r,t=d.out;break;case O.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===r?d.out:0:t=this.lbTable[-d.arg]!==r?d.out:0;break;case O.MATCH:case O.RUNE:case O.RUNE1:case O.RUNE_ANY:case O.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let E=B*this.ncap;E+this.ncap>e.denseCaps.length&&e.growCaps(E+this.ncap);for(let T=0;T<this.ncap;T++)e.denseCaps[E+T]=s[i+T]}t=0;break;default:throw new Rc("unhandled")}}if(u===0)return;u-=2;let l=c[u];l<0?(s[i-l-1]=c[u+1],t=0):t=l}}},f0=(n,e,t)=>{let r=-2128831035;for(let s=0;s<n.length;s++)r^=n[s],r=Math.imul(r,16777619);r^=e,r=Math.imul(r,16777619);for(let s=0;s<t.length;s++)r^=t[s],r=Math.imul(r,16777619);return r},dC=(n,e)=>{if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0},pC=(n,e,t,r)=>n.flag===t&&dC(n.nfaStates,e)&&dC(n.matchIDs,r),Fh=[],co=-1,Ic=class{constructor(n,e,t){this.nfaStates=n,this.flag=e,this.isMatch=(e&Hh.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},Hh=class Qe{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let r=0;r<e.numInst();r++){let s=e.getInst(r).op;if(s===O.LB_WRITE||s===O.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case O.RUNE:case O.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&F.FOLD_CASE)!==0)for(let o=K.simpleFold(i.runes[0]);o!==i.runes[0];o=K.simpleFold(o))t(o,o)}else for(let o=0;o<i.runes.length;o+=2)t(i.runes[o],i.runes[o+1]);break;case O.RUNE_ANY_NOT_NL:t(10,10);break;case O.EMPTY_WIDTH:(i.arg&(H.EMPTY_BEGIN_LINE|H.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(H.EMPTY_WORD_BOUNDARY|H.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let r=new Int32Array(K.MAX_LATIN1+1);for(let s=0;s<=K.MAX_LATIN1;s++)r[s]=this.searchClass(s);this.latin1Class=r}runeClass(e){return e<=K.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,r=0,s=t.length;for(;r<s;){let i=r+s>>1;t[i]<=e?r=i+1:s=i}return r}closure(e,t){let r=new Set,s=Array.from(e),i=0;for(;s.length>0;){let o=s.pop();if(o===0||r.has(o))continue;r.add(o);let c=this.prog.getInst(o);switch(c.op){case O.ALT:case O.ALT_MATCH:s.push(c.out),s.push(c.arg);break;case O.NOP:case O.CAPTURE:s.push(c.out);break;case O.EMPTY_WIDTH:i|=c.arg,(c.arg&~t)===0&&s.push(c.out)}}return{pcs:Array.from(r).sort((o,c)=>o-c),needflags:i}}getState(e,t,r){let s=f0(e,t,r),i=this.stateCache.get(s);if(i instanceof Ic){if(pC(i,e,t,r))return i}else if(i!==void 0){for(let u=0;u<i.length;u++)if(pC(i[u],e,t,r))return i[u]}let o=Qe.stateCost(e,r);if(this.memBudget<o)return null;this.memBudget-=o;let c=new Ic(e,t,r);return i===void 0?this.stateCache.set(s,c):i instanceof Ic?this.stateCache.set(s,[i,c]):i.push(c),this.stateCount++,c}static stateCost(e,t){let r=t.length===0?0:Qe.ARRAY_OVERHEAD+Qe.ELEMENT_SIZE*t.length;return Qe.STATE_OVERHEAD+Qe.ELEMENT_SIZE*e.length+r}*cachedStates(){for(let e of this.stateCache.values())e instanceof Ic?yield e:yield*e}makeState(e,t,r){let s=this.closure(e,t&Qe.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=Qe.FLAG_MATCH),i|=s.needflags<<Qe.FLAG_NEED_SHIFT,this.getState(s.pcs,i,r)}allocTable(e,t){let r=this.numClasses+1,s=Qe.TABLE_OVERHEAD+Qe.ELEMENT_SIZE*r;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(r).fill(null);return t===F.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,r,s){let i=s===F.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let $=i[t];if($!==null)return $}else if(i=this.allocTable(e,s),i===null)return null;let o=e.flag>>>Qe.FLAG_NEED_SHIFT,c=e.flag&Qe.FLAG_EMPTY_MASK,u=c,l=0;r===10&&(u|=H.EMPTY_END_LINE,l|=H.EMPTY_BEGIN_LINE),r===co&&(u|=H.EMPTY_END_LINE|H.EMPTY_END_TEXT);let B=(e.flag&Qe.FLAG_LAST_WORD)!==0,d=r!==co&&H.isWordRune(r);u|=d===B?H.EMPTY_NO_WORD_BOUNDARY:H.EMPTY_WORD_BOUNDARY;let E=e.nfaStates;(u&~c&o)!==0&&(E=this.closure(E,u).pcs);let T=[],g=!1,P=Fh;for(let $=0;$<E.length;$++){let Q=this.prog.getInst(E[$]);Q.op===O.MATCH?(g||(g=!0,P=[]),P.push(Q.arg)):r!==co&&O.isRuneOp(Q.op)&&Q.matchRune(r)&&T.push(Q.out)}P.length>1&&P.sort(($,Q)=>$-Q),s===F.UNANCHORED&&r!==co&&T.push(this.prog.start);let k=l;g&&(k|=Qe.FLAG_MATCH),d&&(k|=Qe.FLAG_LAST_WORD);let q=this.makeState(T,k,P);return q===null?null:(i[t]=q,q)}start(e,t){let r=e.context(t),s;if((r&H.EMPTY_BEGIN_TEXT)!==0)s=H.EMPTY_BEGIN_TEXT|H.EMPTY_BEGIN_LINE;else if((r&H.EMPTY_BEGIN_LINE)!==0)s=H.EMPTY_BEGIN_LINE;else{let o=e.step(t),c=o>=0&&H.isWordRune(o>>3);s=(r&H.EMPTY_WORD_BOUNDARY)!==0!==c?Qe.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,Fh),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,Fh),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,r,s,i,o){let c=this.step(e,t,r,s);if(c!==null)return c;if(o.resetPos>=0&&i-o.resetPos<Qe.PROGRESS_PER_STATE*this.stateCount)return null;o.resetPos=i;let u=this.resetCache(e);return u===null?null:(c=this.step(u,t,r,s),c)}run(e,t,r,s,i){let o=e.endPos(),c=this.latin1Class,u=r===F.UNANCHORED,l={resetPos:-1},B=t;for(;B<o;){let d=e.step(B),E=d>>3,T=d&7;if(T===0)break;let g=E<=K.MAX_LATIN1?c[E]:this.runeClass(E),P=u&&s.next!==null?s.next[g]:null;if(P===null&&(P=this.stepOrReset(s,g,E,r,B,l),P===null))return null;if(s=P,s.isMatch&&i(s,!1))return!0;if(!u&&s.nfaStates.length===0)return!1;B+=T}return s=this.stepOrReset(s,this.numClasses,co,r,B,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,r){if(this.failed)return null;if((r===F.ANCHOR_START||r===F.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,r,s,(i,o)=>r!==F.ANCHOR_BOTH||o)}matchSet(e,t,r){if(this.failed)return null;if((r===F.ANCHOR_START||r===F.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,o=(c,u)=>{if(r!==F.ANCHOR_BOTH||u)for(let l=0;l<c.matchIDs.length;l++)i.add(c.matchIDs[l]);return!1};return this.run(e,t,r,s,o)===null?null:Array.from(i).sort((c,u)=>c-u)}},d0=32,p0=500,Lh=256,g0=262144,m0=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(Lh),this.jobArg=new Uint8Array(Lh),this.jobPos=new Int32Array(Lh),this.jobLen=0,this.visited=new Uint32Array(0)}reset(n,e,t){this.end=e,this.jobLen=0,this.ncap=t;let r=n.numInst()*(e+1)+d0-1>>>5;this.visited.length<r?this.visited=new Uint32Array(r):this.visited.fill(0,0,r),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(n,e){let t=n*(this.end+1)+e,r=t>>>5,s=1<<(t&31);return(this.visited[r]&s)!==0?!1:(this.visited[r]|=s,!0)}push(n,e,t,r){if(n.prog.getInst(e).op!==O.FAIL&&(r||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let o=new Uint8Array(s);o.set(this.jobArg),this.jobArg=o;let c=new Int32Array(s);c.set(this.jobPos),this.jobPos=c}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=r?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(n,e,t,r,s){let i=n.longest;for(this.push(n,t,r,!1);this.jobLen>0;){this.jobLen--;let o=this.jobPc[this.jobLen],c=this.jobArg[this.jobLen]===1,u=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(o,u));){l=!1;let B=n.prog.getInst(o);switch(B.op){case O.FAIL:break;case O.ALT:if(c){c=!1,o=B.arg;continue}else{this.push(n,o,u,!0),o=B.out;continue}case O.ALT_MATCH:{let d=n.prog.getInst(B.out);if(O.isRuneOp(d.op)){this.push(n,B.arg,u,!1),o=B.arg,u=this.end;continue}this.push(n,B.out,this.end,!1),o=B.out;continue}case O.RUNE:{let d=e.step(u);if(d===Bt.EOF()||!B.matchRune(d>>3))break;u+=d&7,o=B.out;continue}case O.RUNE1:{let d=e.step(u);if(d===Bt.EOF()||d>>3!==B.runes[0])break;u+=d&7,o=B.out;continue}case O.RUNE_ANY_NOT_NL:{let d=e.step(u);if(d===Bt.EOF()||d>>3===10)break;u+=d&7,o=B.out;continue}case O.RUNE_ANY:{let d=e.step(u);if(d===Bt.EOF())break;u+=d&7,o=B.out;continue}case O.CAPTURE:if(c){this.cap[B.arg]=u;break}else{B.arg<this.ncap&&(this.push(n,o,this.cap[B.arg],!0),this.cap[B.arg]=u),o=B.out;continue}case O.EMPTY_WIDTH:{let d=e.context(u);if((B.arg&~d)!==0)break;o=B.out;continue}case O.NOP:o=B.out;continue;case O.MATCH:{if(s===F.ANCHOR_BOTH&&u!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=u);let d=this.matchcap[1];if((d===-1||i&&u>0&&u>d)&&this.matchcap.set(this.cap),!i||u===this.end)return!0;break}case O.LB_WRITE:case O.LB_CHECK:throw new Rc("Backtracker cannot evaluate Lookbehind instructions");default:throw new Rc("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},Tc=[],bc=class YC{static shouldBacktrack(e){return e.numInst()<=p0}static maxBitStateLen(e){return YC.shouldBacktrack(e)?Math.floor(g0/e.numInst()):0}static execute(e,t,r,s,i){let o=e.cond;if(o===H.EMPTY_ALL||(s===F.ANCHOR_START||s===F.ANCHOR_BOTH)&&r!==0||(o&H.EMPTY_BEGIN_TEXT)!==0&&r!==0)return null;let c=Tc.length>0?Tc.pop():new m0,u=t.endPos();c.reset(e.prog,u,i);let l=!1;if((o&H.EMPTY_BEGIN_TEXT)!==0||s===F.ANCHOR_START||s===F.ANCHOR_BOTH)c.ncap>0&&(c.cap[0]=r),c.tryBacktrack(e,t,e.prog.start,r,s)&&(l=!0);else{let d=-1;for(;r<=u&&d!==0;r+=d){if(e.prefix.length>0){let T=t.index(e,r);if(T<0)break;r+=T}if(c.ncap>0&&(c.cap[0]=r),c.tryBacktrack(e,t,e.prog.start,r,s)){l=!0;break}let E=t.step(r);d=E===Bt.EOF()?0:E&7}}if(!l)return Tc.push(c),null;let B=i===0?[]:H.toArray(c.matchcap.subarray(0,i));return Tc.push(c),B}},gC=class{constructor(n){this.sparse=new Uint32Array(n),this.dense=new Uint32Array(n),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(n){return n<this.sparse.length&&this.sparse[n]<this.size&&this.dense[this.sparse[n]]===n}insert(n){this.contains(n)||this.insertNew(n)}insertNew(n){n>=this.sparse.length||(this.sparse[n]=this.size,this.dense[this.size]=n,this.size++)}},C0=(n,e,t,r)=>{let s=n.length,i=e.length,o=0,c=0,u=[],l=[],B=!0,d=-1,E=T=>{let g=T?n:e,P=T?o:c,k=T?t:r;return d>0&&g[P]<=u[d]?!1:(u.push(g[P],g[P+1]),T?o+=2:c+=2,d+=2,l.push(k),!0)};for(;o<s||c<i;)if(c>=i?B=E(!0):o>=s||e[c]<n[o]?B=E(!1):B=E(!0),!B)return null;return{merged:u,next:l}},E0=class{constructor(n){this.start=n.start,this.numCap=n.numCap,this.inst=new Array(n.inst.length);for(let e=0;e<n.inst.length;e++){let t=n.inst[e],r=new O(t.op);r.out=t.out,r.arg=t.arg,r.runes=t.runes?new Int32Array(t.runes):new Int32Array(0),r.next=null,this.inst[e]=r}}},_0=n=>{let e=new E0(n);for(let t=0;t<e.inst.length;t++){let r=e.inst[t];if(r.op!==O.ALT&&r.op!==O.ALT_MATCH)continue;let s="out",i="arg",o=e.inst[r[i]];if(o.op!==O.ALT&&o.op!==O.ALT_MATCH&&(s="arg",i="out",o=e.inst[r[i]],o.op!==O.ALT&&o.op!==O.ALT_MATCH))continue;let c=e.inst[r[s]];if(c.op===O.ALT||c.op===O.ALT_MATCH)continue;let u="out",l="arg",B=!1;o.out===t?B=!0:o.arg===t&&(B=!0,u="arg",l="out"),B&&(o[u]=r[s]),r[s]===o[u]&&(r[i]=o[l])}return e},y0=n=>{if(n.inst.length>=1e3)return null;let e=new gC(n.inst.length),t=new gC(n.inst.length),r=new Array(n.inst.length),s=new Array(n.inst.length).fill(!1),i=o=>{let c=!0,u=n.inst[o];if(t.contains(o))return!0;switch(t.insert(o),u.op){case O.ALT:case O.ALT_MATCH:{c=i(u.out)&&i(u.arg);let l=s[u.out],B=s[u.arg];if(l&&B)return!1;if(B){let g=u.out;u.out=u.arg,u.arg=g;let P=l;l=B,B=P}l&&(s[o]=!0,u.op=O.ALT_MATCH);let d=r[u.out]||[],E=r[u.arg]||[],T=C0(d,E,u.out,u.arg);if(!T)return!1;r[o]=new Int32Array(T.merged),u.next=new Uint32Array(T.next);break}case O.CAPTURE:case O.EMPTY_WIDTH:case O.NOP:c=i(u.out),s[o]=s[u.out],r[o]=r[u.out]?new Int32Array(r[u.out]):new Int32Array(0),u.next=new Uint32Array(Math.floor(r[o].length/2)+1).fill(u.out);break;case O.MATCH:case O.FAIL:s[o]=u.op===O.MATCH;break;case O.RUNE:{if(s[o]=!1,u.next&&u.next.length>0)break;if(e.insert(u.out),!u.runes||u.runes.length===0){r[o]=new Int32Array(0),u.next=new Uint32Array([u.out]);break}let l=[];if(u.runes.length===1&&(u.arg&F.FOLD_CASE)!==0){let B=u.runes[0];l.push(B,B);for(let d=K.simpleFold(B);d!==B;d=K.simpleFold(d))l.push(d,d);l.sort((d,E)=>d-E)}else for(let B=0;B<u.runes.length;B++)l.push(u.runes[B]);r[o]=new Int32Array(l),u.next=new Uint32Array(Math.floor(l.length/2)+1).fill(u.out),u.op=O.RUNE;break}case O.RUNE1:{if(s[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out);let l=[];if((u.arg&F.FOLD_CASE)!==0){let B=u.runes[0];l.push(B,B);for(let d=K.simpleFold(B);d!==B;d=K.simpleFold(d))l.push(d,d);l.sort((d,E)=>d-E)}else l.push(u.runes[0],u.runes[0]);r[o]=new Int32Array(l),u.next=new Uint32Array(Math.floor(l.length/2)+1).fill(u.out),u.op=O.RUNE;break}case O.RUNE_ANY:if(s[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out),r[o]=new Int32Array([0,K.MAX_RUNE]),u.next=new Uint32Array([u.out]);break;case O.RUNE_ANY_NOT_NL:if(s[o]=!1,u.next&&u.next.length>0)break;e.insert(u.out),r[o]=new Int32Array([0,9,11,K.MAX_RUNE]),u.next=new Uint32Array(Math.floor(r[o].length/2)+1).fill(u.out)}return c};for(e.clear(),e.insert(n.start);!e.empty();)if(t.clear(),!i(e.next()))return null;for(let o=0;o<n.inst.length;o++)r[o]&&(n.inst[o].runes=r[o]);return n},w0=(n,e)=>{for(let t=0;t<e.inst.length;t++){let r=e.inst[t];switch(r.op){case O.ALT:case O.ALT_MATCH:case O.RUNE:break;case O.CAPTURE:case O.EMPTY_WIDTH:case O.NOP:case O.MATCH:case O.FAIL:n.inst[t].next=null;break;case O.RUNE1:case O.RUNE_ANY:case O.RUNE_ANY_NOT_NL:n.inst[t].next=null,n.inst[t].op=r.op,n.inst[t].runes=r.runes?new Int32Array(r.runes):new Int32Array(0)}}},mC=class XC{static compile(e){if(e.start===0||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==O.EMPTY_WIDTH||(t.arg&H.EMPTY_BEGIN_TEXT)===0)return null;let r=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===O.ALT||e.inst[i].op===O.ALT_MATCH){r=!0;break}for(let i=0;i<e.inst.length;i++){let o=e.inst[i],c=e.inst[o.out].op;switch(o.op){case O.ALT:case O.ALT_MATCH:if(c===O.MATCH||e.inst[o.arg].op===O.MATCH)return null;break;case O.EMPTY_WIDTH:if(c===O.MATCH){if((o.arg&H.EMPTY_END_TEXT)===H.EMPTY_END_TEXT)continue;return null}break;default:if(c===O.MATCH&&r)return null}}let s=_0(e);return s=y0(s),s!==null&&w0(s,e),s}static next(e,t){let r=e.matchRunePos(t);return r>=0?e.next[r]:e.op===O.ALT_MATCH?e.out:0}static execute(e,t,r,s,i){let o=e.onepass;if(!o)return null;let c=new Int32Array(i).fill(-1),u=!1,l=t.step(r),B=l>>3,d=l&7,E=Bt.EOF(),T=-1,g=0;l!==Bt.EOF()&&(E=t.step(r+d),E!==Bt.EOF()&&(T=E>>3,g=E&7));let P=r===0?H.emptyOpContext(-1,B):t.context(r),k=o.start,q;for(;;){switch(q=o.inst[k],k=q.out,q.op){case O.MATCH:return s===F.ANCHOR_BOTH&&r!==t.endPos()?null:(u=!0,c.length>0&&(c[0]=0,c[1]=r),i===0?[]:H.toArray(c));case O.RUNE:if(!q.matchRune(B))return null;break;case O.RUNE1:if(B!==q.runes[0])return null;break;case O.RUNE_ANY:break;case O.RUNE_ANY_NOT_NL:if(B===10)return null;break;case O.ALT:case O.ALT_MATCH:k=XC.next(q,B);continue;case O.FAIL:return null;case O.NOP:continue;case O.EMPTY_WIDTH:if((q.arg&~P)!==0)return null;continue;case O.CAPTURE:q.arg<c.length&&(c[q.arg]=r);continue;default:throw new Rc("bad inst")}if(d===0)break;P=H.emptyOpContext(B,T),r+=d,B=T,d=g,B!==-1&&(E=t.step(r+d),E!==Bt.EOF()?(T=E>>3,g=E&7):(T=-1,g=0))}return u?i===0?[]:H.toArray(c):null}},D=class te{static Op=zC(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=te.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===L.CODES["-"]?"\\":""}static fromRegexp(e){let t=new te(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=te.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=te.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case te.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case te.Op.EMPTY_MATCH:e+="(?:)";break;case te.Op.STAR:case te.Op.PLUS:case te.Op.QUEST:case te.Op.REPEAT:{let t=this.subs[0];switch(t.op>te.Op.CAPTURE||t.op===te.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case te.Op.STAR:e+="*";break;case te.Op.PLUS:e+="+";break;case te.Op.QUEST:e+="?";break;case te.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&F.NON_GREEDY)!==0&&(e+="?");break}case te.Op.CONCAT:for(let t of this.subs)t.op===te.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case te.Op.ALTERNATE:{let t="";for(let r of this.subs)e+=t,t="|",e+=r.appendTo();break}case te.Op.LITERAL:(this.flags&F.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=H.escapeRune(t);(this.flags&F.FOLD_CASE)!==0&&(e+=")");break;case te.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case te.Op.ANY_CHAR:e+="(?s:.)";break;case te.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case te.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case te.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==te.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case te.Op.BEGIN_TEXT:e+="\\A";break;case te.Op.END_TEXT:(this.flags&F.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case te.Op.BEGIN_LINE:e+="^";break;case te.Op.END_LINE:e+="$";break;case te.Op.WORD_BOUNDARY:e+="\\b";break;case te.Op.NO_WORD_BOUNDARY:e+="\\B";break;case te.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===K.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let r=this.runes[t]+1,s=this.runes[t+1]-1;e+=te.quoteIfHyphen(r),e+=H.escapeRune(r),r!==s&&(e+="-",e+=te.quoteIfHyphen(s),e+=H.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let r=this.runes[t],s=this.runes[t+1];e+=te.quoteIfHyphen(r),e+=H.escapeRune(r),r!==s&&(e+="-",e+=te.quoteIfHyphen(s),e+=H.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0;if(this.op===te.Op.CAPTURE&&(e=this.cap),this.subs!==null)for(let t of this.subs){let r=t.maxCap();e<r&&(e=r)}return e}equals(e){if(!(e!==null&&e instanceof te)||this.op!==e.op)return!1;switch(this.op){case te.Op.END_TEXT:if((this.flags&F.WAS_DOLLAR)!==(e.flags&F.WAS_DOLLAR))return!1;break;case te.Op.LITERAL:case te.Op.CHAR_CLASS:if((this.flags&F.FOLD_CASE)!==(e.flags&F.FOLD_CASE))return!1;if(this.runes===null&&e.runes===null)break;if(this.runes===null||e.runes===null||this.runes.length!==e.runes.length)return!1;for(let t=0;t<this.runes.length;t++)if(this.runes[t]!==e.runes[t])return!1;break;case te.Op.ALTERNATE:case te.Op.CONCAT:if(this.subs.length!==e.subs.length)return!1;for(let t=0;t<this.subs.length;++t)if(!this.subs[t].equals(e.subs[t]))return!1;break;case te.Op.STAR:case te.Op.PLUS:case te.Op.QUEST:if((this.flags&F.NON_GREEDY)!==(e.flags&F.NON_GREEDY)||!this.subs[0].equals(e.subs[0]))return!1;break;case te.Op.REPEAT:if((this.flags&F.NON_GREEDY)!==(e.flags&F.NON_GREEDY)||this.min!==e.min||this.max!==e.max||!this.subs[0].equals(e.subs[0]))return!1;break;case te.Op.CAPTURE:if(this.cap!==e.cap||(this.name===null?e.name!==null:this.name!==e.name)||!this.subs[0].equals(e.subs[0]))return!1;break;case te.Op.PLB:case te.Op.NLB:if(this.lb!==e.lb||!this.subs[0].equals(e.subs[0]))return!1}return!0}},qh=class{static walk(n,e){let t=[],r=n,s;for(;;){if(r.subs.length===0)s=e.leaf(r);else{let i=e.enter(r);if(i.result===void 0){t.push({re:r,state:i,i:0}),r=r.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){r=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},CC=class{constructor(n,e){let t=new Map,r=[0],s=[0],i=[0],o=[0];for(let g of n){let P=0;for(let k=0;k<g.length;k++){let q=P*e+g[k],$=t.get(q);$===void 0&&($=r.length,t.set(q,$),r.push(P),s.push(g[k]),i.push(i[P]+1),o.push(0)),P=$}o[P]=1}let c=r.length,u=new Int32Array(c-1);for(let g=1;g<c;g++)u[g-1]=g;u.sort((g,P)=>r[g]-r[P]||s[g]-s[P]);let l=new Int32Array(c+1);for(let g=1;g<c;g++)l[r[g]+1]++;for(let g=0;g<c;g++)l[g+1]+=l[g];let B=new Int32Array(c-1);for(let g=0;g<u.length;g++)B[g]=s[u[g]];this.childStart=l,this.childUnit=B,this.childNode=u;let d=new Int32Array(c);for(let g=0;g<c;g++)d[g]=g;d.sort((g,P)=>i[g]-i[P]);let E=new Int32Array(c),T=Uint8Array.from(o);for(let g=1;g<c;g++){let P=d[g],k=r[P];if(k!==0){let q=E[k],$=this.next(q,s[P]);for(;$<0&&q!==0;)q=E[q],$=this.next(q,s[P]);E[P]=$>=0?$:0}T[P]|=T[E[P]]}this.fail=E,this.match=T}next(n,e){let t=this.childStart[n],r=this.childStart[n+1],s=this.childUnit;for(;t<r;){let i=t+r>>1,o=s[i];if(o===e)return this.childNode[i];o<e?t=i+1:r=i}return-1}advance(n,e){for(;;){let t=this.next(n,e);if(t>=0)return t;if(n===0)return 0;n=this.fail[n]}}searchUTF16(n,e,t){let r=0;for(let s=e;s<t;s++)if(r=this.advance(r,n.charCodeAt(s)),this.match[r]===1)return!0;return!1}searchUTF8(n,e,t){let r=0;for(let s=e;s<t;s++)if(r=this.advance(r,n[s]),this.match[r]===1)return!0;return!1}},oe=class Ts{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Ts.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let r=new Array(t.str.length);for(let s=0;s<t.str.length;s++)r[s]=t.str.charCodeAt(s);return r});this.ac16=new CC(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new CC(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t){switch(this.type){case Ts.Type.NONE:return!0;case Ts.Type.EXACT:return e.hasString(this,t);case Ts.Type.AND:for(let r=0;r<this.subs.length;r++)if(!this.subs[r].eval(e,t))return!1;return!0;case Ts.Type.OR:if(this.allExact)return e.hasAnyString(this,t);for(let r=0;r<this.subs.length;r++)if(this.subs[r].eval(e,t))return!0;return!1;default:return!0}}},D0=class bs{static build(e){return e?qh.walk(e,bs.WALKER):new oe(oe.Type.NONE)}static WALKER={leaf:e=>bs.leaf(e),enter:e=>bs.enter(e),child:(e,t,r)=>bs.child(e,t,r),leave:(e,t)=>bs.leave(e,t)};static leaf(e){if(e.op!==D.Op.LITERAL)return new oe(oe.Type.NONE);if(e.runes.length===0||(e.flags&F.FOLD_CASE)!==0)return new oe(oe.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(K.isUnsearchable(e.runes[s]))return new oe(oe.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let r=new oe(oe.Type.EXACT);return r.str=t,r.bytes=H.stringToUtf8ByteArray(r.str),r}static enter(e){switch(e.op){case D.Op.CAPTURE:case D.Op.PLUS:return{sub:null};case D.Op.REPEAT:return e.min>=1?{sub:null}:{result:new oe(oe.Type.NONE)};case D.Op.CONCAT:return{pf:new oe(oe.Type.AND),subs:[]};case D.Op.ALTERNATE:return{pf:new oe(oe.Type.OR),subs:[]};default:return{result:new oe(oe.Type.NONE)}}}static child(e,t,r){if(t.subs===void 0){t.sub=r;return}if(t.pf.type===oe.Type.AND){if(r.type===oe.Type.NONE)return;if(r.type===oe.Type.AND){for(let s=0;s<r.subs.length;s++)t.subs.push(r.subs[s]);return}t.subs.push(r);return}if(r.type===oe.Type.NONE){t.result=new oe(oe.Type.NONE);return}if(r.type===oe.Type.OR){for(let s=0;s<r.subs.length;s++)t.subs.push(r.subs[s]);return}t.subs.push(r)}static leave(e,t){if(t.subs===void 0)return t.sub;let r=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===oe.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(r.type===oe.Type.AND){let l=[],B=0;for(let d of i)B+d.cost>oe.MAX_SCANS||(l.push(d),B+=d.cost);return l.length===0?new oe(oe.Type.NONE):l.length===1?l[0]:(r.subs=l,r.cost=B,r)}if(i.length===0)return new oe(oe.Type.NONE);if(i.length===1)return i[0];r.subs=i;let o=!0,c=0,u=0;for(let l of i)l.type!==oe.Type.EXACT?o=!1:u+=l.bytes.length,c+=l.cost;return o?u>oe.MAX_AC_UNITS?new oe(oe.Type.NONE):(r.allExact=!0,r.cost=1,r):c>oe.MAX_SCANS?new oe(oe.Type.NONE):(r.cost=c,r)}},xt=class{constructor(n=0,e=0){this.head=n,this.tail=e}},I0=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(n){return this.inst[n]}numInst(){return this.inst.length}addInst(n){this.inst.push(new O(n))}markLookbehindInsts(){let n=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||n[t]===1)continue;n[t]=1;let r=this.inst[t];switch(r.op){case O.ALT:case O.ALT_MATCH:e.push(r.out,r.arg);break;case O.MATCH:case O.FAIL:break;default:e.push(r.out)}}this.lbInst=n}skipNop(n){let e=this.inst[n];for(;e.op===O.NOP||e.op===O.CAPTURE;)e=this.inst[n],n=e.out;return e}prefix(){let n="",e=this.skipNop(this.start);if(!O.isRuneOp(e.op)||e.runes.length!==1)return[e.op===O.MATCH,n];for(;O.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&F.FOLD_CASE)===0&&!K.isUnsearchable(e.runes[0]);)n+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===O.MATCH,n]}startCond(){let n=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case O.EMPTY_WIDTH:n|=t.arg;break;case O.FAIL:return-1;case O.CAPTURE:case O.NOP:break;default:break e}e=t.out}return n}patch(n,e){let t=n.head;for(;t!==0;){let r=this.inst[t>>1];(t&1)===0?(t=r.out,r.out=e):(t=r.arg,r.arg=e)}}append(n,e){if(n.head===0)return e;if(e.head===0)return n;let t=this.inst[n.tail>>1];return(n.tail&1)===0?t.out=e.head:t.arg=e.head,new xt(n.head,e.tail)}toString(){let n="";for(let e=0;e<this.inst.length;e++){let t=n.length;n+=e,e===this.start&&(n+="*"),n+="        ".substring(n.length-t),n+=this.inst[e],n+=`
`}return n}},T0=new Int32Array([0,L.CODES[`
`]-1,L.CODES[`
`]+1,K.MAX_RUNE]),EC=new Int32Array([0,K.MAX_RUNE]),Ac=class{constructor(n=0,e=new xt,t=!1){this.i=n,this.out=e,this.nullable=t}},ZC=class Uh{static compileRegexp(e){let t=new Uh,r=t.compile(e);return t.prog.patch(r.out,t.newInst(O.MATCH).i),t.prog.start=r.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new Uh;if(e.length===0)return t.prog.start=t.newInst(O.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let r=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let o=t.compile(e[i]),c=t.newInst(O.MATCH);t.prog.getInst(c.i).arg=i,t.prog.patch(o.out,c.i),r.push(o.i)}let s=r[0];for(let i=1;i<r.length;i++){let o=t.newInst(O.ALT),c=t.prog.getInst(o.i);c.out=s,c.arg=r[i],s=o.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new I0,this.newInst(O.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,r)=>this.child(e,t,r),leave:(e,t)=>this.leave(e,t)}}newInst(e){return this.prog.addInst(e),new Ac(this.prog.numInst()-1,new xt,!0)}nop(){let e=this.newInst(O.NOP);return e.out=new xt(e.i<<1,e.i<<1),e}fail(){return new Ac}cap(e){let t=this.newInst(O.CAPTURE);return t.out=new xt(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Ac(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let r=this.newInst(O.ALT),s=this.prog.getInst(r.i);return s.out=e.i,s.arg=t.i,r.out=this.prog.append(e.out,t.out),r.nullable=e.nullable||t.nullable,r}loop(e,t){let r=this.newInst(O.ALT),s=this.prog.getInst(r.i);return t?(s.arg=e.i,r.out=new xt(r.i<<1,r.i<<1)):(s.out=e.i,r.out=new xt(r.i<<1|1,r.i<<1|1)),this.prog.patch(e.out,r.i),r}quest(e,t){if(e.i===0)return this.nop();let r=this.newInst(O.ALT),s=this.prog.getInst(r.i);return t?(s.arg=e.i,r.out=new xt(r.i<<1,r.i<<1)):(s.out=e.i,r.out=new xt(r.i<<1|1,r.i<<1|1)),r.out=this.prog.append(r.out,e.out),r}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Ac(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(O.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new xt(t.i<<1,t.i<<1),t}rune(e,t){let r=this.newInst(O.RUNE);r.nullable=!1;let s=this.prog.getInst(r.i);return s.runes=e,t&=F.FOLD_CASE,(e.length!==1||K.simpleFold(e[0])===e[0])&&(t&=~F.FOLD_CASE),s.arg=t,r.out=new xt(r.i<<1,r.i<<1),(t&F.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=O.RUNE1:e.length===2&&e[0]===0&&e[1]===K.MAX_RUNE?s.op=O.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===L.CODES[`
`]-1&&e[2]===L.CODES[`
`]+1&&e[3]===K.MAX_RUNE&&(s.op=O.RUNE_ANY_NOT_NL),r}lookBehind(e,t){let r=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(O.LB_WRITE);this.prog.getInst(s.i).arg=r;let i=this.rune(EC,0),o=this.star(i,!0),c=this.cat(o,e);this.prog.patch(c.out,s.i);let u=this.newInst(O.LB_CHECK);return this.prog.getInst(u.i).arg=r,this.prog.lbStarts.push(c.i),Math.abs(r)>this.prog.numLb&&(this.prog.numLb=Math.abs(r)),u.out=new xt(u.i<<1,u.i<<1),u}compile(e){return qh.walk(e,this.walker)}leaf(e){switch(e.op){case D.Op.NO_MATCH:return this.fail();case D.Op.EMPTY_MATCH:return this.nop();case D.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let r of e.runes){let s=this.runeCache.get(r);s===void 0&&(s=new Int32Array([r]),this.runeCache.set(r,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case D.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case D.Op.ANY_CHAR_NOT_NL:return this.rune(T0,0);case D.Op.ANY_CHAR:return this.rune(EC,0);case D.Op.BEGIN_LINE:return this.empty(H.EMPTY_BEGIN_LINE);case D.Op.END_LINE:return this.empty(H.EMPTY_END_LINE);case D.Op.BEGIN_TEXT:return this.empty(H.EMPTY_BEGIN_TEXT);case D.Op.END_TEXT:return this.empty(H.EMPTY_END_TEXT);case D.Op.WORD_BOUNDARY:return this.empty(H.EMPTY_WORD_BOUNDARY);case D.Op.NO_WORD_BOUNDARY:return this.empty(H.EMPTY_NO_WORD_BOUNDARY);case D.Op.CONCAT:case D.Op.ALTERNATE:return this.nop();default:throw new lo("regexp: unhandled case in compile")}}enter(e){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return{sub:null};case D.Op.CAPTURE:return{bra:this.cap(e.cap<<1),sub:null};case D.Op.CONCAT:case D.Op.ALTERNATE:return{f:null};default:throw new lo("regexp: unhandled case in compile")}}child(e,t,r){e.op===D.Op.CONCAT?t.f=t.f===null?r:this.cat(t.f,r):e.op===D.Op.ALTERNATE?t.f=t.f===null?r:this.alt(t.f,r):t.sub=r}leave(e,t){switch(e.op){case D.Op.PLB:case D.Op.NLB:return this.lookBehind(t.sub,e.lb);case D.Op.CAPTURE:{let r=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),r)}case D.Op.STAR:return this.star(t.sub,(e.flags&F.NON_GREEDY)!==0);case D.Op.PLUS:return this.plus(t.sub,(e.flags&F.NON_GREEDY)!==0);case D.Op.QUEST:return this.quest(t.sub,(e.flags&F.NON_GREEDY)!==0);case D.Op.CONCAT:case D.Op.ALTERNATE:return t.f;default:throw new lo("regexp: unhandled case in compile")}}},eE=class it{static simplify(e){return e===null?null:qh.walk(e,it.WALKER)}static WALKER={leaf:e=>it.leaf(e),enter:e=>it.enter(e),child:(e,t,r,s)=>it.child(e,t,r,s),leave:(e,t)=>it.leave(e,t)};static leaf(e){if(e.op===D.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new D(D.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===K.MAX_RUNE)return new D(D.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===L.CODES[`
`]-1&&e.runes[2]===L.CODES[`
`]+1&&e.runes[3]===K.MAX_RUNE)return new D(D.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return{sub:null};case D.Op.CONCAT:case D.Op.ALTERNATE:return{subs:[],changed:!1};case D.Op.REPEAT:return e.min===0&&e.max===0?{result:new D(D.Op.EMPTY_MATCH)}:{sub:null};default:return{result:e}}}static child(e,t,r,s){if(t.subs===void 0){t.sub=r;return}if(r!==e.subs[s]&&(t.changed=!0),e.op===D.Op.CONCAT){if(r.op===D.Op.NO_MATCH){t.result=new D(D.Op.NO_MATCH);return}if(r.op===D.Op.EMPTY_MATCH){t.changed=!0;return}if(r.op===D.Op.CONCAT){t.changed=!0;for(let i=0;i<r.subs.length;i++)t.subs.push(r.subs[i]);return}}else{if(r.op===D.Op.NO_MATCH){t.changed=!0;return}if(r.op===D.Op.ALTERNATE){t.changed=!0;for(let i=0;i<r.subs.length;i++)t.subs.push(r.subs[i]);return}}t.subs.push(r)}static leave(e,t){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:{let r=t.sub;if(r!==e.subs[0]){let s=D.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[r],s}return e}case D.Op.CONCAT:case D.Op.ALTERNATE:if(t.changed){let r=t.subs;if(r.length===0)return new D(e.op===D.Op.CONCAT?D.Op.EMPTY_MATCH:D.Op.NO_MATCH);if(r.length===1)return r[0];let s=D.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=r,s}return e;case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return it.simplify1(e.op,e.flags,t.sub,e);case D.Op.REPEAT:return it.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return it.simplify1(D.Op.STAR,e.flags,t,null);if(e.min===1)return it.simplify1(D.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(it.simplify1(D.Op.PLUS,e.flags,t,null)),it.concat(s)}if(e.min===1&&e.max===1)return t;let r=null;if(e.min>0){r=[];for(let s=0;s<e.min;s++)r.push(t)}if(e.max>e.min){let s=it.simplify1(D.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=it.simplify1(D.Op.QUEST,e.flags,it.concat([t,s]),null);if(r===null)return s;r.push(s)}return r!==null?it.concat(r):new D(D.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===D.Op.NO_MATCH)return new D(D.Op.NO_MATCH);if(i.op!==D.Op.EMPTY_MATCH){if(i.op===D.Op.CONCAT){for(let o=0;o<i.subs.length;o++)t.push(i.subs[o]);continue}t.push(i)}}if(t.length===0)return new D(D.Op.EMPTY_MATCH);if(t.length===1)return t[0];let r=new D(D.Op.CONCAT);return r.subs=t,r}static simplify1(e,t,r,s){if(r.op===D.Op.EMPTY_MATCH)return r;if(r.op===D.Op.NO_MATCH)return e===D.Op.PLUS?r:new D(D.Op.EMPTY_MATCH);if(e===r.op&&(t&F.NON_GREEDY)===(r.flags&F.NON_GREEDY))return r;if(s!==null&&s.op===e&&(s.flags&F.NON_GREEDY)===(t&F.NON_GREEDY)&&r===s.subs[0])return s;let i=new D(e);return i.flags=t,i.subs=[r],i}},Be=class{constructor(n,e){this.sign=n,this.cls=e}},_C=[48,57],yC=[9,10,12,13,32,32],wC=[48,57,65,90,95,95,97,122],DC=new Map([["\\d",new Be(1,_C)],["\\D",new Be(-1,_C)],["\\s",new Be(1,yC)],["\\S",new Be(-1,yC)],["\\w",new Be(1,wC)],["\\W",new Be(-1,wC)]]),IC=[48,57,65,90,97,122],TC=[65,90,97,122],bC=[0,127],AC=[9,9,32,32],vC=[0,31,127,127],SC=[48,57],RC=[33,126],PC=[97,122],NC=[32,126],OC=[33,47,58,64,91,96,123,126],xC=[9,13,32,32],FC=[65,90],LC=[48,57,65,90,95,95,97,122],kC=[48,57,65,70,97,102],VC=new Map([["[:alnum:]",new Be(1,IC)],["[:^alnum:]",new Be(-1,IC)],["[:alpha:]",new Be(1,TC)],["[:^alpha:]",new Be(-1,TC)],["[:ascii:]",new Be(1,bC)],["[:^ascii:]",new Be(-1,bC)],["[:blank:]",new Be(1,AC)],["[:^blank:]",new Be(-1,AC)],["[:cntrl:]",new Be(1,vC)],["[:^cntrl:]",new Be(-1,vC)],["[:digit:]",new Be(1,SC)],["[:^digit:]",new Be(-1,SC)],["[:graph:]",new Be(1,RC)],["[:^graph:]",new Be(-1,RC)],["[:lower:]",new Be(1,PC)],["[:^lower:]",new Be(-1,PC)],["[:print:]",new Be(1,NC)],["[:^print:]",new Be(-1,NC)],["[:punct:]",new Be(1,OC)],["[:^punct:]",new Be(-1,OC)],["[:space:]",new Be(1,xC)],["[:^space:]",new Be(-1,xC)],["[:upper:]",new Be(1,FC)],["[:^upper:]",new Be(-1,FC)],["[:word:]",new Be(1,LC)],["[:^word:]",new Be(-1,LC)],["[:xdigit:]",new Be(1,kC)],["[:^xdigit:]",new Be(-1,kC)]]),Sr=class vc{static charClassToString(e,t){let r="[";for(let s=0;s<t;s+=2){s>0&&(r+=" ");let i=e[s],o=e[s+1];i===o?r+=`0x${i.toString(16)}`:r+=`0x${i.toString(16)}-0x${o.toString(16)}`}return r+="]",r}static sortRanges(e,t){let r=t>>1,s=new Array(r);for(let o=0;o<r;o++)s[o]=o;s.sort((o,c)=>e[2*o]-e[2*c]||e[2*c+1]-e[2*o+1]);let i=e.slice(0,t);for(let o=0;o<r;o++)e[2*o]=i[2*s[o]],e[2*o+1]=i[2*s[o]+1]}constructor(e=H.emptyInts()){this.r=e,this.len=e.length}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){return Array.isArray(this.r)?(this.r.length=this.len,this.r):Array.from(this.r.subarray(0,this.len))}cleanClass(){if(this.len<4)return this;vc.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let r=this.r[t],s=this.r[t+1];if(r<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=r,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&F.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let r=2;r<=4;r+=2)if(this.len>=r){let s=this.r[this.len-r],i=this.r[this.len-r+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-r]=e),t>i&&(this.r[this.len-r+1]=t),this}}return this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=K.MIN_FOLD&&t>=K.MAX_FOLD)return this.appendRange(e,t);if(t<K.MIN_FOLD||e>K.MAX_FOLD)return this.appendRange(e,t);e<K.MIN_FOLD&&(this.appendRange(e,K.MIN_FOLD-1),e=K.MIN_FOLD),t>K.MAX_FOLD&&(this.appendRange(K.MAX_FOLD+1,t),t=K.MAX_FOLD);for(let r=e;r<=t;r++){this.appendRange(r,r);for(let s=K.simpleFold(r);s!==r;s=K.simpleFold(s))this.appendRange(s,s)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let r=0;r<e.length;r+=2){let s=e[r],i=e[r+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=K.MAX_RUNE&&this.appendRange(t,K.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let r=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(r,s);continue}for(let o=r;o<=s;o+=i)this.appendRange(o,o)}return this}appendNegatedTable(e){let t=0;for(let r=0;r<e.length;++r){let s=e.getLo(r),i=e.getHi(r),o=e.getStride(r);if(o===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let c=s;c<=i;c+=o)t<=c-1&&this.appendRange(t,c-1),t=c+1}return t<=K.MAX_RUNE&&this.appendRange(t,K.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let r=0;r<this.len;r+=2){let s=this.r[r],i=this.r[r+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=K.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=K.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let r=e.cls;return t&&(r=new vc().appendFoldedClass(r).cleanClass().toArray()),this.appendClassWithSign(r,e.sign)}toString(){return vc.charClassToString(this.r,this.len)}},b0=class{constructor(n){this.str=n,this.position=0}pos(){return this.position}rewindTo(n){this.position=n}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(n){this.position+=n}skipString(n){this.position+=n.length}pop(){let n=this.str.codePointAt(this.position);return this.position+=H.charCount(n),n}lookingAt(n){return this.str.startsWith(n,this.position)}rest(){return this.str.substring(this.position)}from(n){return this.str.substring(n,this.position)}toString(){return this.rest()}},uo=class Y{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new m(new Uint32Array([0,K.MAX_RUNE,1]));static ASCII_TABLE=new m(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new m(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:Y.ANY_TABLE,fold:Y.ANY_TABLE,sign:1}:e==="Ascii"?{tab:Y.ASCII_TABLE,fold:Y.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:bt.CATEGORIES.get("Cn"),fold:bt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:bt.CATEGORIES.get("LC"),fold:bt.FOLD_CATEGORIES.get("LC"),sign:1}:bt.CATEGORIES.has(e)?{tab:bt.CATEGORIES.get(e),fold:bt.FOLD_CATEGORIES.get(e),sign:1}:bt.SCRIPTS.has(e)?{tab:bt.SCRIPTS.get(e),fold:bt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<K.MIN_FOLD||e>K.MAX_FOLD)return e;let t=e,r=e;for(e=K.simpleFold(e);e!==r;e=K.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===D.Op.EMPTY_MATCH)return null;if(e.op===D.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===D.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let r=new D(D.Op.LITERAL);return r.flags=t,r.runes=H.stringToRunes(e),r}static parse(e,t){return new Y(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let r=Y.parseInt(e);if(r===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=r;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=Y.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),r<0||r>1e3||s===-2||s>1e3||s>=0&&r>s)throw new ge(Y.ERR_INVALID_REPEAT_SIZE,e.from(t));return r<<16|s&K.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let r=e.codePointAt(t);if(r!==L.CODES._&&!H.isalnum(r))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=L.CODES[0]&&e.peek()<=L.CODES[9];)e.skip(1);let r=e.from(t);return r.length===0||r.length>1&&r.codePointAt(0)===L.CODES[0]?-1:r.length>8?-2:parseInt(r,10)}static isCharClass(e){return e.op===D.Op.LITERAL&&e.runes.length===1||e.op===D.Op.CHAR_CLASS||e.op===D.Op.ANY_CHAR_NOT_NL||e.op===D.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case D.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case D.Op.CHAR_CLASS:for(let r=0;r<e.runes.length;r+=2)if(e.runes[r]<=t&&t<=e.runes[r+1])return!0;return!1;case D.Op.ANY_CHAR_NOT_NL:return t!==L.CODES[`
`];case D.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case D.Op.ANY_CHAR:break;case D.Op.ANY_CHAR_NOT_NL:Y.matchRune(t,L.CODES[`
`])&&(e.op=D.Op.ANY_CHAR);break;case D.Op.CHAR_CLASS:{let r=new Sr(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===D.Op.LITERAL?r.appendLiteral(t.runes[0],t.flags):r.appendClass(t.runes),e.runes=r.toGrowableArray();break}case D.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=D.Op.CHAR_CLASS,e.runes=new Sr().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new ge(Y.ERR_TRAILING_BACKSLASH);let r=e.pop();e:switch(r){case L.CODES[1]:case L.CODES[2]:case L.CODES[3]:case L.CODES[4]:case L.CODES[5]:case L.CODES[6]:case L.CODES[7]:if(!e.more()||e.peek()<L.CODES[0]||e.peek()>L.CODES[7])break;case L.CODES[0]:{let s=r-L.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<L.CODES[0]||e.peek()>L.CODES[7]);i++)s=s*8+e.peek()-L.CODES[0],e.skip(1);return s}case L.CODES.x:{if(!e.more())break;if(r=e.pop(),r===L.CODES["{"]){let o=0,c=0;for(;;){if(!e.more())break e;if(r=e.pop(),r===L.CODES["}"])break;let u=H.unhex(r);if(u<0||(c=c*16+u,c>K.MAX_RUNE))break e;o++}if(o===0)break e;return c}let s=H.unhex(r);if(!e.more())break;r=e.pop();let i=H.unhex(r);if(s<0||i<0)break;return s*16+i}case L.CODES.a:return L.CODES["\x07"];case L.CODES.f:return L.CODES["\f"];case L.CODES.n:return L.CODES[`
`];case L.CODES.r:return L.CODES["\r"];case L.CODES.t:return L.CODES["	"];case L.CODES.v:return L.CODES["\v"];default:if(r<=K.MAX_ASCII&&!H.isalnum(r))return r}throw new ge(Y.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new ge(Y.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?Y.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;if(e.op===D.Op.CAPTURE)return!0;if(e.subs){for(let t of e.subs)if(Y.hasCapture(t))return!0}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new D(e),this.numRegexp+=1),t}reuse(e){this.height!==null&&this.height.has(e)&&this.height.delete(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>Y.MAX_RUNES)throw new ge(Y.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}checkSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===D.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(Y.MAX_SIZE/this.repeats)?this.repeats=Y.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(Y.MAX_SIZE/this.repeats))return;this.size=new Map;for(let t of this.stack)this.checkSize(t)}if(this.calcSize(e,!0)>Y.MAX_SIZE)throw new ge(Y.ERR_LARGE)}calcSize(e,t=!1){if(!t&&this.size!==null&&this.size.has(e))return this.size.get(e);let r=0;switch(e.op){case D.Op.LITERAL:r=e.runes.length;break;case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:case D.Op.STAR:r=2+this.calcSize(e.subs[0]);break;case D.Op.PLUS:case D.Op.QUEST:r=1+this.calcSize(e.subs[0]);break;case D.Op.CONCAT:for(let s of e.subs)r=r+this.calcSize(s);break;case D.Op.ALTERNATE:for(let s of e.subs)r=r+this.calcSize(s);e.subs.length>1&&(r=r+e.subs.length-1);break;case D.Op.REPEAT:{let s=this.calcSize(e.subs[0]);if(e.max===-1){e.min===0?r=2+s:r=1+e.min*s;break}r=e.max*s+(e.max-e.min);break}}return r=Math.max(1,r),this.size===null&&(this.size=new Map),this.size.set(e,r),r}checkHeight(e){if(!(this.numRegexp<Y.MAX_HEIGHT)){if(this.height===null){this.height=new Map;for(let t of this.stack)this.checkHeight(t)}if(this.calcHeight(e,!0)>Y.MAX_HEIGHT)throw new ge(Y.ERR_NESTING_DEPTH)}}calcHeight(e,t=!1){if(!t&&this.height!==null&&this.height.has(e))return this.height.get(e);let r=1;for(let s of e.subs){let i=this.calcHeight(s);r<1+i&&(r=1+i)}return this.height===null&&(this.height=new Map),this.height.set(e,r),r}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!D.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){if(this.numRunes+=e.runes.length,e.op===D.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~F.FOLD_CASE))return null;e.op=D.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~F.FOLD_CASE}else if(e.op===D.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&K.simpleFold(e.runes[0])===e.runes[2]&&K.simpleFold(e.runes[2])===e.runes[0]||e.op===D.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&K.simpleFold(e.runes[0])===e.runes[1]&&K.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|F.FOLD_CASE))return null;e.op=D.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|F.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let r=this.stack.length;if(r<2)return!1;let s=this.stack[r-1],i=this.stack[r-2];if(s.op!==D.Op.LITERAL||i.op!==D.Op.LITERAL||(s.flags&F.FOLD_CASE)!==(i.flags&F.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let o=0;o<s.runes.length;o++)i.runes.push(s.runes[o]);return e>=0?(s.runes=[e],s.flags=t,!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let r=this.newRegexp(D.Op.LITERAL);return r.flags=t,(t&F.FOLD_CASE)!==0&&(e=Y.minFoldRune(e)),r.runes=[e],r}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}repeat(e,t,r,s,i,o){let c=this.flags;if((c&F.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),c^=F.NON_GREEDY),o!==-1))throw new ge(Y.ERR_INVALID_REPEAT_OP,i.from(o));let u=this.stack.length;if(u===0)throw new ge(Y.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[u-1];if(D.isPseudoOp(l.op))throw new ge(Y.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let B=this.newRegexp(e);if(B.min=t,B.max=r,B.flags=c,B.subs=[l],this.stack[u-1]=B,this.checkLimits(B),e===D.Op.REPEAT&&(t>=2||r>=2)&&!this.repeatIsValid(B,1e3))throw new ge(Y.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){if(e.op===D.Op.REPEAT){let r=e.max;if(r===0)return!0;if(r<0&&(r=e.min),r>t)return!1;r>0&&(t=Math.trunc(t/r))}for(let r of e.subs)if(!this.repeatIsValid(r,t))return!1;return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(D.Op.EMPTY_MATCH)):this.push(this.collapse(e,D.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(D.Op.NO_MATCH)):this.push(this.collapse(e,D.Op.ALTERNATE))}cleanAlt(e){e.op===D.Op.CHAR_CLASS&&(e.runes=new Sr(Array.from(e.runes)).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===K.MAX_RUNE?(e.runes=new Int32Array(0),e.op=D.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===L.CODES[`
`]-1&&e.runes[2]===L.CODES[`
`]+1&&e.runes[3]===K.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=D.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let r=0;for(let c of e)r+=c.op===t?c.subs.length:1;let s=new Array(r).fill(null),i=0;for(let c of e)if(c.op===t){for(let u=0;u<c.subs.length;u++)s[i++]=c.subs[u];this.reuse(c)}else s[i++]=c;let o=this.newRegexp(t);if(o.subs=s,t===D.Op.ALTERNATE&&(o.subs=this.factor(o.subs),o.subs.length===1)){let c=o;o=o.subs[0],this.reuse(c)}return o}factor(e){if(e.length<2)return e;let t=0,r=e.length,s=0,i=null,o=0,c=0,u=0;for(let B=0;B<=r;B++){let d=null,E=0,T=0;if(B<r){let g=e[t+B];if(g.op===D.Op.CONCAT&&g.subs.length>0&&(g=g.subs[0]),g.op===D.Op.LITERAL&&(d=g.runes,E=g.runes.length,T=g.flags&F.FOLD_CASE),T===c){let P=0;for(;P<o&&P<E&&i[P]===d[P];)P++;if(P>0){o=P;continue}}}if(B!==u)if(B===u+1)e[s++]=e[t+u];else{let g=this.newRegexp(D.Op.LITERAL);g.flags=c,g.runes=i.slice(0,o);for(let q=u;q<B;q++)e[t+q]=this.removeLeadingString(e[t+q],o),this.checkLimits(e[t+q]);let P=this.collapse(e.slice(t+u,t+B),D.Op.ALTERNATE),k=this.newRegexp(D.Op.CONCAT);k.subs=[g,P],e[s++]=k}u=B,i=d,o=E,c=T}r=s,t=0,u=0,s=0;let l=null;for(let B=0;B<=r;B++){let d=null;if(!(B<r&&(d=Y.leadingRegexp(e[t+B]),l!==null&&l.equals(d)&&(Y.isCharClass(l)||l.op===D.Op.REPEAT&&l.min===l.max&&Y.isCharClass(l.subs[0]))))){if(B!==u)if(B===u+1)e[s++]=e[t+u];else{let E=l;for(let P=u;P<B;P++){let k=P!==u;e[t+P]=this.removeLeadingRegexp(e[t+P],k),this.checkLimits(e[t+P])}let T=this.collapse(e.slice(t+u,t+B),D.Op.ALTERNATE),g=this.newRegexp(D.Op.CONCAT);g.subs=[E,T],e[s++]=g}u=B,l=d}}r=s,t=0,u=0,s=0;for(let B=0;B<=r;B++)if(!(B<r&&Y.isCharClass(e[t+B]))){if(B!==u)if(B===u+1)e[s++]=e[t+u];else{let d=u;for(let T=u+1;T<B;T++){let g=e[t+d],P=e[t+T];(g.op<P.op||g.op===P.op&&(g.runes!==null?g.runes.length:0)<(P.runes!==null?P.runes.length:0))&&(d=T)}let E=e[t+u];e[t+u]=e[t+d],e[t+d]=E;for(let T=u+1;T<B;T++)Y.mergeCharClass(e[t+u],e[t+T]),this.reuse(e[t+T]);this.cleanAlt(e[t+u]),e[s++]=e[t+u]}B<r&&(e[s++]=e[t+B]),u=B+1}r=s,t=0,u=0,s=0;for(let B=0;B<r;++B)B+1<r&&e[t+B].op===D.Op.EMPTY_MATCH&&e[t+B+1].op===D.Op.EMPTY_MATCH||(e[s++]=e[t+B]);return r=s,t=0,e.slice(t,r)}removeLeadingString(e,t){if(e.op===D.Op.CONCAT&&e.subs.length>0){let r=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=r,r.op===D.Op.EMPTY_MATCH)switch(this.reuse(r),e.subs.length){case 0:case 1:e.op=D.Op.EMPTY_MATCH,e.subs=D.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs=e.subs.slice(1,e.subs.length)}return e}return e.op===D.Op.LITERAL&&(e.runes=e.runes.slice(t,e.runes.length),e.runes.length===0&&(e.op=D.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===D.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=D.Op.EMPTY_MATCH,e.subs=D.emptySubs();break;case 1:{let r=e;e=e.subs[0],this.reuse(r);break}}return e}return t&&this.reuse(e),this.newRegexp(D.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&F.LITERAL)!==0)return Y.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,r=-1,s=new b0(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case L.CODES["("]:if((this.flags&F.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&F.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.op(D.Op.LEFT_PAREN).cap=++this.numCap,s.skip(1);break;case L.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case L.CODES[")"]:this.parseRightParen(),s.skip(1);break;case L.CODES["^"]:(this.flags&F.ONE_LINE)!==0?this.op(D.Op.BEGIN_TEXT):this.op(D.Op.BEGIN_LINE),s.skip(1);break;case L.CODES.$:(this.flags&F.ONE_LINE)!==0?this.op(D.Op.END_TEXT).flags|=F.WAS_DOLLAR:this.op(D.Op.END_LINE),s.skip(1);break;case L.CODES["."]:(this.flags&F.DOT_NL)!==0?this.op(D.Op.ANY_CHAR):this.op(D.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case L.CODES["["]:this.parseClass(s);break;case L.CODES["*"]:case L.CODES["+"]:case L.CODES["?"]:{i=s.pos();let o=null;switch(s.pop()){case L.CODES["*"]:o=D.Op.STAR;break;case L.CODES["+"]:o=D.Op.PLUS;break;case L.CODES["?"]:o=D.Op.QUEST}this.repeat(o,t,r,i,s,e);break}case L.CODES["{"]:{let o=s.pos(),c=Y.parseRepeat(s);if(c<0){s.rewindTo(o),this.literal(s.pop());break}i=o,t=c>>16,r=(c&K.MAX_BMP)<<16>>16,this.repeat(D.Op.REPEAT,t,r,i,s,e);break}case L.CODES["\\"]:{let o=s.pos();if(s.skip(1),(this.flags&F.PERL_X)!==0&&s.more())switch(s.pop()){case L.CODES.A:this.op(D.Op.BEGIN_TEXT);break e;case L.CODES.b:this.op(D.Op.WORD_BOUNDARY);break e;case L.CODES.B:this.op(D.Op.NO_WORD_BOUNDARY);break e;case L.CODES.C:throw new ge(Y.ERR_INVALID_ESCAPE,"\\C");case L.CODES.Q:{let l=s.rest(),B=l.indexOf("\\E");B>=0?(l=l.substring(0,B),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let E=l.codePointAt(d);this.literal(E),d+=H.charCount(E)}break e}case L.CODES.z:this.op(D.Op.END_TEXT);break e;default:s.rewindTo(o)}else s.rewindTo(o);let c=this.newRegexp(D.Op.CHAR_CLASS);if(c.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new Sr;if(this.parseUnicodeClass(s,l)){c.runes=l.toArray(),this.push(c);break e}}let u=new Sr;if(this.parsePerlClassEscape(s,u)){c.runes=u.toArray(),this.push(c);break e}s.rewindTo(o),this.reuse(c),this.literal(Y.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new ge(Y.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),r=e.rest();if(r.startsWith("(?P<")||r.startsWith("(?<")){let c=r.charAt(2)==="P"?4:3,u=r.indexOf(">");if(u<0)throw new ge(Y.ERR_INVALID_NAMED_CAPTURE,r);let l=r.substring(c,u);if(e.skipString(l),e.skip(c+1),!Y.isValidCaptureName(l))throw new ge(Y.ERR_INVALID_NAMED_CAPTURE,r.substring(0,u+1));let B=this.op(D.Op.LEFT_PAREN);if(B.cap=++this.numCap,this.namedGroups[l])throw new ge(Y.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,B.name=l;return}e.skip(2);let s=this.flags,i=1,o=!1;e:for(;e.more();){let c=e.pop();switch(c){case L.CODES.i:s|=F.FOLD_CASE,o=!0;break;case L.CODES.m:s&=~F.ONE_LINE,o=!0;break;case L.CODES.s:s|=F.DOT_NL,o=!0;break;case L.CODES.U:s|=F.NON_GREEDY,o=!0;break;case L.CODES["-"]:if(i<0)break e;i=-1,s=~s,o=!1;break;case L.CODES[":"]:case L.CODES[")"]:if(i<0){if(!o)break e;s=~s}c===L.CODES[":"]&&this.op(D.Op.LEFT_PAREN),this.flags=s;return;default:break e}}throw new ge(Y.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.newRegexp(D.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=++this.nlb,this.push(e)}parseNegLookBehind(){let e=this.newRegexp(D.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=-++this.nlb,this.push(e)}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(D.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===D.Op.VERTICAL_BAR&&Y.isCharClass(this.stack[e-1])&&Y.isCharClass(this.stack[e-3])){let t=this.stack[e-1],r=this.stack[e-3];if(t.op>r.op){let s=r;r=t,t=s,this.stack[e-3]=r}return Y.mergeCharClass(r,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],r=this.stack[e-2];if(r.op===D.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=r,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new ge(Y.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==D.Op.LEFT_PAREN)throw new ge(Y.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.flags=t.flags,t.lb!==0){if(Y.hasCapture(e))throw new ge(Y.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=D.Op.PLB:t.op=D.Op.NLB,t.subs=[e],this.push(t);return}t.cap===0?this.push(e):(t.op=D.Op.CAPTURE,t.subs=[e],this.push(t))}parsePerlClassEscape(e,t){let r=e.pos();if((this.flags&F.PERL_X)===0||!e.more()||e.pop()!==L.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(r),i=DC.has(s)?DC.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&F.FOLD_CASE)!==0),!0)}parseNamedClass(e,t){let r=e.rest(),s=r.indexOf(":]");if(s<0)return!1;let i=r.substring(0,s+2);e.skipString(i);let o=VC.has(i)?VC.get(i):null;if(o===null)throw new ge(Y.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(o,(this.flags&F.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let r=e.pos();if((this.flags&F.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===L.CODES.P&&(s=-1),!e.more())throw e.rewindTo(r),new ge(Y.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let o;if(i!==L.CODES["{"])o=H.runeToString(i);else{let B=e.rest(),d=B.indexOf("}");if(d<0)throw e.rewindTo(r),new ge(Y.ERR_INVALID_CHAR_RANGE,e.rest());o=B.substring(0,d),e.skipString(o),e.skip(1)}o.length!==0&&o.codePointAt(0)===L.CODES["^"]&&(s=0-s,o=o.substring(1));let c=Y.unicodeTable(o);if(c===null)throw new ge(Y.ERR_INVALID_CHAR_RANGE,e.from(r));c.sign<0&&(s=0-s);let u=c.tab,l=c.fold;if((this.flags&F.FOLD_CASE)===0||l===null)t.appendTableWithSign(u,s);else{let B=new Sr().appendTable(u).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(B),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let r=this.newRegexp(D.Op.CHAR_CLASS);r.flags=this.flags;let s=new Sr,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&F.CLASS_NL)===0&&s.appendRange(L.CODES[`
`],L.CODES[`
`]));let o=!0;for(;!e.more()||e.peek()!==L.CODES["]"]||o;){if(e.more()&&e.lookingAt("-")&&(this.flags&F.PERL_X)===0&&!o){let B=e.rest();if(B==="-"||!B.startsWith("-]"))throw e.rewindTo(t),new ge(Y.ERR_INVALID_CHAR_RANGE,e.rest())}o=!1;let c=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(c)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(c);let u=Y.parseClassChar(e,t),l=u;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=Y.parseClassChar(e,t),l<u)throw new ge(Y.ERR_INVALID_CHAR_RANGE,e.from(c))}(this.flags&F.FOLD_CASE)===0?s.appendRange(u,l):s.appendFoldedRange(u,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),r.runes=s.toArray(),this.push(r)}},A0=class Pr{static initTest(e){let t=Pr.compile(e),r=new Pr(t.expr,t.prog,t.numSubexp,t.longest);return r.cond=t.cond,r.prefix=t.prefix,r.prefixUTF8=t.prefixUTF8,r.prefixComplete=t.prefixComplete,r.prefixRune=t.prefixRune,r.prefilter=t.prefilter,r.namedGroups=t.namedGroups,r}static compile(e){return Pr.compileImpl(e,F.PERL,!1)}static compilePOSIX(e){return Pr.compileImpl(e,F.POSIX,!0)}static compileImpl(e,t,r){let s=uo.parse(e,t),i=s.maxCap(),o=s.namedGroups;s=eE.simplify(s);let c=D0.build(s),u=ZC.compileRegexp(s),l=new Pr(e,u,i,r);l.prefilter=c.type===oe.Type.NONE?null:c;let[B,d]=u.prefix();return l.prefixComplete=B,l.prefix=d,l.prefixUTF8=H.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=o,l}static match(e,t){return Pr.compile(e).match(t)}constructor(e,t,r=0,s=0){this.expr=e,this.prog=t,this.numSubexp=r,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=mC.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new Hh(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,r,s){if((r===F.ANCHOR_START||r===F.ANCHOR_BOTH)&&t!==0)return null;let i=-1,o=-1,c=e.prefixLength(this);if(r===F.UNANCHORED){let u=e.index(this,t);if(u<0)return null;i=t+u,o=i+c}else if(r===F.ANCHOR_BOTH){if(e.endPos()!==c||e.index(this,0)!==0)return null;i=0,o=c}else if(r===F.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,o=c}if(i<0)return null;if(s>0){let u=new Int32Array(s).fill(-1);return u[0]=i,u[1]=o,Array.from(u)}return[]}createLookbehindState(){return this.prog.numLb>0?new B0(this.prog):null}executeEngine(e,t,r,s,i=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,r,s);if(this.prefilter!==null&&r===F.UNANCHORED&&!this.prefilter.eval(e,t))return null;if(this.onepass!==null)return mC.execute(this,e,t,r,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=bc.maxBitStateLen(this.prog)?bc.execute(this,e,t,r,s):this.doExecuteNFA(e,t,r,s,i);if(this.prog.numLb===0){let o=this.dfa.match(e,t,r);if(o!==null)return o?[]:null;if(e.endPos()<=bc.maxBitStateLen(this.prog))return bc.execute(this,e,t,r,s)}return this.doExecuteNFA(e,t,r,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,r,s,i=null){let o=this.get();o||(o=QC.fromRE2(this)),o.init(s);let c=o.match(e,t,r,i)?o.submatches():null;return this.put(o),c}match(e){return this.executeEngine(_e.fromUTF16(e),0,F.UNANCHORED,0)!==null}matchWithGroup(e,t,r,s,i,o=null){return e instanceof xr||(H.isByteArray(e)?e=Or.utf8(e):e=Or.utf16(e)),this.matchMachineInput(e,t,r,s,i,o)}matchMachineInput(e,t,r,s,i,o=null){if(t>r)return[!1,null];let c=e.isUTF16Encoding()?_e.fromUTF16(e.asCharSequence(),0,r):_e.fromUTF8(e.asBytes(),0,r),u=this.executeEngine(c,t,s,2*i,o);return u===null?[!1,null]:[!0,u]}matchUTF8(e){return this.executeEngine(_e.fromUTF8(e),0,F.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,r){let s=0,i=0,o="",c=_e.fromUTF16(e),u=this.createLookbehindState(),l=0;for(;i<=e.length;){let B=this.executeEngine(c,i,F.UNANCHORED,2,u);if(B===null||B.length===0)break;o+=e.substring(s,B[0]),(B[1]>s||B[0]===0)&&(o+=t(e.substring(B[0],B[1])),l++),s=B[1];let d=c.step(i)&7;if(i+d>B[1]?i+=d:i+1>B[1]?i++:i=B[1],l>=r)break}return o+=e.substring(s),o}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let r=new Array(t).fill(-1);for(let s=0;s<e.length;s++)r[s]=e[s];e=r}return e}allMatches(e,t,r=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let o=0,c=0,u=-1,l=this.createLookbehindState();for(;c<t&&o<=i;){let B=this.executeEngine(e,o,F.UNANCHORED,this.prog.numCap,l);if(B===null||B.length===0)break;let d=!0;if(B[1]===o){B[0]===u&&(d=!1);let E=e.step(o);E<0?o=i+1:o+=E&7}else o=B[1];u=B[1],d&&(s.push(r(this.pad(B))),c++)}return s}findUTF8(e){let t=this.executeEngine(_e.fromUTF8(e),0,F.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(_e.fromUTF8(e),0,F.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(_e.fromUTF16(e),0,F.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(_e.fromUTF16(e),0,F.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(_e.fromUTF8(e),0,F.UNANCHORED,this.prog.numCap);if(t===null)return null;let r=new Array(1+this.numSubexp).fill(null);for(let s=0;s<r.length;s++)2*s<t.length&&t[2*s]>=0&&(r[s]=e.slice(t[2*s],t[2*s+1]));return r}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(_e.fromUTF8(e),0,F.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(_e.fromUTF16(e),0,F.UNANCHORED,this.prog.numCap);if(t===null)return null;let r=new Array(1+this.numSubexp).fill(null);for(let s=0;s<r.length;s++)2*s<t.length&&t[2*s]>=0&&(r[s]=e.substring(t[2*s],t[2*s+1]));return r}findSubmatchIndex(e){return this.pad(this.executeEngine(_e.fromUTF16(e),0,F.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let r=this.allMatches(_e.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return r.length===0?null:r}findAllUTF8Index(e,t){let r=this.allMatches(_e.fromUTF8(e),t,s=>s.slice(0,2));return r.length===0?null:r}findAll(e,t){let r=this.allMatches(_e.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return r.length===0?null:r}findAllIndex(e,t){let r=this.allMatches(_e.fromUTF16(e),t,s=>s.slice(0,2));return r.length===0?null:r}findAllUTF8Submatch(e,t){let r=this.allMatches(_e.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.slice(s[2*o],s[2*o+1]));return i});return r.length===0?null:r}findAllUTF8SubmatchIndex(e,t){let r=this.allMatches(_e.fromUTF8(e),t);return r.length===0?null:r}findAllSubmatch(e,t){let r=this.allMatches(_e.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.substring(s[2*o],s[2*o+1]));return i});return r.length===0?null:r}findAllSubmatchIndex(e,t){let r=this.allMatches(_e.fromUTF16(e),t);return r.length===0?null:r}},$S=class Nr{static UNANCHORED=F.UNANCHORED;static ANCHOR_START=F.ANCHOR_START;static ANCHOR_BOTH=F.ANCHOR_BOTH;constructor(e=Nr.UNANCHORED,t=0,r=8388608){if(![Nr.UNANCHORED,Nr.ANCHOR_START,Nr.ANCHOR_BOTH].includes(e))throw new jC("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");H.checkFlags(t),this.anchor=e,this.jsFlags=t,this.maxMem=r;let s=F.PERL;(t&tt.DISABLE_UNICODE_GROUPS)!==0&&(s&=~F.UNICODE_GROUPS),(t&tt.LOOKBEHINDS)!==0&&(s|=F.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new lo("Cannot add patterns after compile");H.checkPattern(e);let t=e;(this.jsFlags&tt.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&tt.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&tt.MULTILINE)!==0&&(t=`(?m)${t}`);let r=uo.parse(t,this.re2Flags);return this.regexps.push(eE.simplify(r)),this.regexps.length-1}compile(){if(this.prog)return;let e=ZC.compileSet(this.regexps);if(e.numInst()>uo.MAX_SIZE)throw new lo(`${uo.ERR_LARGE}: the set compiles to ${e.numInst()} instructions, more than ${uo.MAX_SIZE}`);this.prog=e,this.dfa=new Hh(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1}}match(e){this.prog||this.compile();let t=H.isByteArray(e)?_e.fromUTF8(e):_e.fromUTF16(e),r=F.UNANCHORED;this.anchor===Nr.ANCHOR_START?r=F.ANCHOR_START:this.anchor===Nr.ANCHOR_BOTH&&(r=F.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,r);if(s!==null)return s;let i=QC.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,r)}},tE=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],v0=n=>{let e=[],t=0;for(let[r,s]of n)r>t&&e.push([t,r-1]),t=s+1;return t<=K.MAX_RUNE&&e.push([t,K.MAX_RUNE]),e},Sc=n=>`\\x{${n.toString(16).toUpperCase()}}`,nE=n=>n.map(([e,t])=>e===t?Sc(e):`${Sc(e)}-${Sc(t)}`).join(""),MC=nE(tE),S0=nE(v0(tE)),R0="[^\\n\\r\\x{2028}\\x{2029}]",P0="unsupported named backreference",UC="unsupported class set syntax of the v flag",N0=class Tn{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let r=t+2;r<t+6;r++)if(!Tn.isHexadecimal(e[r]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,r){let s=r,i=!0;for(let o=t;o<e.length;o++){let c=e[o];if(c===":")return s;if(c==="-"&&i)i=!1;else if(c==="s")s=i;else if(c!=="i"&&c!=="m")break}return r}static translate(e){let t="",r=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),r=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),typeof e!="string")return e;let o="",c=!1,u=e.length;u===0&&(o="(?:)",c=!0);let l=!1,B=0,d=[],E=!1,T=null,g=0;for(;g<u;){let k=e[g];if(k==="\\"){if(g+1<u)switch(k=e[g+1],k){case"\\":o+="\\\\",g+=2;continue;case"c":if(g+2<u){let Q=e[g+2].charCodeAt(0);if(Q>=65&&Q<=90||Q>=97&&Q<=122){let se=Q%32;o+="\\x",o+=(se>>4).toString(16).toUpperCase(),o+=(se&15).toString(16).toUpperCase(),g+=3,c=!0;continue}}o+="c",g+=2,c=!0;continue;case"u":if(g+2<u)if(e[g+2]==="{"){let Q=g+3,se=!1,Te=!1;for(;Q<u;){let pe=e[Q];if(pe==="}"){Te=!0;break}if(!Tn.isHexadecimal(pe))break;se=!0,Q++}if(Te&&se){o+="\\x",g+=2,c=!0;continue}}else{let Q=Tn.unicodeEscapeAt(e,g);if(Q>=0){let se=Q>=55296&&Q<=56319?Tn.unicodeEscapeAt(e,g+6):-1;se>=56320&&se<=57343?(o+=Sc((Q-55296<<10)+(se-56320)+65536),g+=12):(o+="\\x{"+e.substring(g+2,g+6)+"}",g+=6),c=!0;continue}}o+="u",g+=2,c=!0;continue;case"x":{let Q=!1;if(g+2<u&&e[g+2]==="{"){let se=g+3,Te=!1,pe=!1;for(;se<u;){let b=e[se];if(b==="}"){pe=!0;break}if(!Tn.isHexadecimal(b))break;Te=!0,se++}pe&&Te&&(Q=!0)}else g+3<u&&Tn.isHexadecimal(e[g+2])&&Tn.isHexadecimal(e[g+3])&&(Q=!0);Q?(o+="\\x",g+=2):(o+="x",g+=2,c=!0);continue}case"s":case"S":{l?(o+=k==="s"?MC:S0,g+=2,e[g]==="-"&&!i&&(o+="\\-",g+=1)):(o+=(k==="s"?"[":"[^")+MC+"]",g+=2),c=!0;continue}case"k":if(!l&&T===null){let Q=e[g+2]==="<"?e.indexOf(">",g+3):-1;T=Q<0?"\\k":e.substring(g,Q+1)}o+="k",g+=2,c=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":o+="\\"+k,g+=2;continue;default:{if(k==="q"&&l&&i)throw new ge(UC,e.substring(B));let Q=e.codePointAt(g+1);if(Q>=48&&Q<=57||Q>=65&&Q<=90||Q>=97&&Q<=122){let se=H.charCount(Q);o+=e.substring(g+1,g+1+se),g+=se+1,c=!0}else{o+="\\";let se=H.charCount(Q);o+=e.substring(g+1,g+1+se),g+=se+1}continue}}}else if(k==="/"){o+="\\/",g+=1,c=!0;continue}else if(k==="."&&!l&&r&&!s){o+=R0,g+=1,c=!0;continue}else{if(l&&i&&(k==="["||(k==="-"||k==="&")&&e[g+1]===k))throw new ge(UC,e.substring(B));if(l&&k==="-"&&e[g+1]==="\\"&&(e[g+2]==="s"||e[g+2]==="S")){o+="\\-",g+=1,c=!0;continue}else if(k==="["){if(!l&&e[g+1]==="]"){o+="[^\\x00-\\x{10FFFF}]",g+=2,c=!0;continue}if(!l&&e[g+1]==="^"&&e[g+2]==="]"){o+="[\\x00-\\x{10FFFF}]",g+=3,c=!0;continue}l||(B=g),l=!0}else if(k==="]")l=!1;else if(!l&&k==="("){if(d.push(s),e[g+1]==="?"){if(e[g+2]==="<"&&g+3<u&&!"=!>)".includes(e[g+3])){E=!0,o+="(?P<",g+=3,c=!0;continue}s=Tn.dotAllInGroup(e,g+2,s)}}else!l&&k===")"&&d.length>0&&(s=d.pop())}let q=e.codePointAt(g),$=H.charCount(q);o+=e.substring(g,g+$),g+=$}if(E&&T!==null)throw new ge(P0,T);let P=c?o:e;return t.length>0?`(?${t})${P}`:P}},GC=(n,e)=>{let t=n.matchArray();return t.index=n.start(0),t.input=e,t.groups=n.namedGroupsObject(),t},Pc=class an{static CASE_INSENSITIVE=tt.CASE_INSENSITIVE;static DOTALL=tt.DOTALL;static MULTILINE=tt.MULTILINE;static DISABLE_UNICODE_GROUPS=tt.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=tt.LONGEST_MATCH;static LOOKBEHINDS=tt.LOOKBEHINDS;static quote(e){return H.quoteMeta(e)}static quoteReplacement(e,t=!1){return BC.quoteReplacement(e,t)}static translateRegExp(e){return N0.translate(e)}static compile(e,t=0){H.checkPattern(e),H.checkFlags(t);let r=e;(t&an.CASE_INSENSITIVE)!==0&&(r=`(?i)${r}`),(t&an.DOTALL)!==0&&(r=`(?s)${r}`),(t&an.MULTILINE)!==0&&(r=`(?m)${r}`);let s=F.PERL;(t&an.DISABLE_UNICODE_GROUPS)!==0&&(s&=~F.UNICODE_GROUPS),(t&an.LOOKBEHINDS)!==0&&(s|=F.LOOKBEHIND);let i=new an(e,t);return i.re2Input=A0.compileImpl(r,s,(t&an.LONGEST_MATCH)!==0),i}static matches(e,t){return an.compile(e).testExact(t)}static initTest(e,t,r){if(e==null)throw new Error("pattern is null");if(r==null)throw new Error("re2 is null");let s=new an(e,t);return s.re2Input=r,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return H.isByteArray(e)&&(e=Or.utf8(e)),new BC(this,e)}test(e){return H.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=H.isByteArray(e)?_e.fromUTF8(e):_e.fromUTF16(e);return this.re2Input.executeEngine(t,0,F.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?GC(t,e):null}split(e,t=0){let r=this.matcher(e),s=[],i=0,o=0;for(;r.find();){if(o===0&&r.end()===0){o=r.end();continue}if(t>0&&s.length===t-1)break;if(o===r.start()){if(t===0){i+=1,o=r.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(r.substring(o,r.start())),o=r.end()}if(t===0&&o!==r.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(r.substring(o,r.inputLength()))}return(t!==0||s.length===0&&!(o===r.inputLength()&&o>0))&&s.push(r.substring(o,r.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield GC(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gi="13.5.0";function jE(n){gi=n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ur=new $n("@firebase/firestore");function As(){return Ur.logLevel}function J(n,...e){if(Ur.logLevel<=ae.DEBUG){let t=e.map(qd);Ur.debug(`Firestore (${gi}): ${n}`,...t)}}function On(n,...e){if(Ur.logLevel<=ae.ERROR){let t=e.map(qd);Ur.error(`Firestore (${gi}): ${n}`,...t)}}function kt(n,...e){if(Ur.logLevel<=ae.WARN){let t=e.map(qd);Ur.warn(`Firestore (${gi}): ${n}`,...t)}}function qd(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function X(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,KE(n,r,t)}function KE(n,e,t){let r=`FIRESTORE (${gi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw On(r),new Error(r)}function Z(n,e,t,r){let s="Unexpected state";typeof t=="string"?s=t:r=t,n||KE(e,s,r)}function le(n,e){return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function O0(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vs=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let s=O0(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%62))}return r}};function ce(n,e){return n<e?-1:n>e?1:0}function Io(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let s=n.charAt(r),i=e.charAt(r);if(s!==i)return jh(s)===jh(i)?ce(s,i):jh(s)?1:-1}return ce(n.length,e.length)}var x0=55296,F0=57343;function jh(n){let e=n.charCodeAt(0);return e>=x0&&e<=F0}function Ms(n,e,t){return n.length===e.length&&n.every((r,s)=>t(r,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ve=class n{constructor(e,t){this.comparator=e,this.root=t||hn.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,hn.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,hn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ns(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ns(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ns(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ns(this.root,e,this.comparator,!0)}},Ns=class{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},hn=class n{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??n.RED,this.left=s??n.EMPTY,this.right=i??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new n(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this,i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return n.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw X(43730,{key:this.key,value:this.value});if(this.right.isRed())throw X(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw X(27949);return e+(this.isRed()?0:1)}};hn.EMPTY=null,hn.RED=!0,hn.BLACK=!1;hn.EMPTY=new class{constructor(){this.size=0}get key(){throw X(57766)}get value(){throw X(16141)}get color(){throw X(16727)}get left(){throw X(29726)}get right(){throw X(36894)}copy(e,t,r,s,i){return this}insert(e,t,r){return new hn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ge=class n{constructor(e){this.comparator=e,this.data=new ve(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Uc(this.data.getIterator())}getIteratorFrom(e){return new Uc(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Uc=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var M={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},z=class extends Tt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Us="__name__",Gc=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&X(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&X(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let s=0;s<r;s++){let i=n.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return ce(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),s=n.isNumericId(t);return r&&!s?-1:!r&&s?1:r&&s?n.extractNumericId(e).compare(n.extractNumericId(t)):Io(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Dn.fromString(e.substring(4,e.length-2))}},me=class n extends Gc{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new z(M.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(s=>s.length>0))}return new n(t)}static emptyPath(){return new n([])}},L0=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Rt=class vs extends Gc{construct(e,t,r){return new vs(e,t,r)}static isValidIdentifier(e){return L0.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),vs.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Us}static keyField(){return new vs([Us])}static fromServerFormat(e){let t=[],r="",s=0,i=()=>{if(r.length===0)throw new z(M.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},o=!1;for(;s<e.length;){let c=e[s];if(c==="\\"){if(s+1===e.length)throw new z(M.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new z(M.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new z(M.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new vs(t)}static emptyPath(){return new vs([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kt=class n{constructor(e){this.fields=e,e.sort(Rt.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ge(Rt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Ms(this.fields,e.fields,(t,r)=>t.isEqual(r))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gr(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function ls(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function zE(n,e){let t=[];for(let r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function JE(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ee=class n{constructor(e){this.path=e}static fromPath(e){return new n(me.fromString(e))}static fromName(e){return new n(me.fromString(e).popFirst(5))}static empty(){return new n(me.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&me.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return me.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new me(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function k0(n,e,t){if(!t)throw new z(M.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function WE(n,e,t,r){if(e===!0&&r===!0)throw new z(M.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function rE(n){if(!ee.isDocumentKey(n))throw new z(M.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function ea(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ru(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":X(12329,{type:typeof n})}function mi(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new z(M.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Ru(n);throw new z(M.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Re(n,e){let t={typeString:n};return e&&(t.value=e),t}function ta(n,e){if(!ea(n))throw new z(M.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0,o=e[r].optional;if(!(r in n)){if(o)continue;t=`JSON missing required field: '${r}'`;break}let c=n[r];if(s&&typeof c!==s){t=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&c!==i.value){t=`Expected '${r}' field to equal '${i.value}'`;break}}if(t)throw new z(M.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sE=-62135596800,iE=1e6,De=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*iE);return new n(t,r)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new z(M.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return n._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,r;if(e>=0n)t=Number(e/1000000000n),r=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),r=0):(t=Number(e/1000000000n-1n),r=Number(s+1000000000n))}return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new z(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new z(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<sE)throw new z(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new z(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/iE}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new z(M.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?ce(this.nanoseconds,e.nanoseconds):ce(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ta(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-sE;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};De._jsonSchemaVersion="firestore/timestamp/1.0",De._jsonSchema={type:Re("string",De._jsonSchemaVersion),seconds:Re("number"),nanoseconds:Re("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hc=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ie=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Hc("Invalid base64 string: "+i):i}})(e);return new n(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ce(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ie.EMPTY_BYTE_STRING=new Ie("");var V0=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function xn(n){if(Z(!!n,39018),typeof n=="string"){let e=0,t=V0.exec(n);if(Z(!!t,46558,{timestamp:n}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:ye(n.seconds),nanos:ye(n.nanos)}}function ye(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function zt(n){return typeof n=="string"?Ie.fromBase64String(n):Ie.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var QE="server_timestamp",$E="__type__",YE="__previous_value__",XE="__local_write_time__";function Pu(n){return(n?.mapValue?.fields||{})[$E]?.stringValue===QE}function na(n){let e=n.mapValue.fields[YE];return Pu(e)?na(e):e}function Gs(n){let e=xn(n.mapValue.fields[XE].timestampValue);return new De(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yh=class{constructor(e,t,r,s,i,o,c,u,l,B,d,E,T){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=l,this.isUsingEmulator=B,this.apiKey=d,this._customHeaders=E,this.grpcFlowControlWindow=T}},qc="(default)",To=class n{constructor(e,t){this.projectId=e,this.database=t||qc}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===qc}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};function ZE(n,e){if(!Object.prototype.hasOwnProperty.apply(n.options,["projectId"]))throw new z(M.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new To(n.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Se=class n{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let r=new n;return r.parse(e,t),r}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let r=this.I,s=this.V(e,r);if(s==0&&this.isEmpty(r)||(t+=s)<n.m)return;if(t>n.p)return void(this.exponent=Number(n.S));let i=this.v(t,r);this.D(t,i,r)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let r=0;for(;r<e.length&&e[r]==0;)r+=1;if(r==e.length)return 0;let s=-r;if(e.length-r>n.C){let i=e[n.C]>=5,o=new Array(n.C).fill(0);for(let c=0;c<n.C;c++)o[c]=e[c+r];i&&(s+=this.F(o)),e=o,r=0}for(let i=e.length-1;i>=r;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let r=0;r<t;r++){let s=e[r]%10n;e[r]=e[r]/10n,r+1<t&&(e[r+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let r=t[0]<<31n|t[1]>>1n,s=Number(r)/n.M;return Math.floor(Number(e)*n.N+this.log2(s))}log2(e){return n.B*Math.log(e)}D(e,t,r){let s=this.h;this.L(-t,s);let i=this.R;this.$(r,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=n.q)<=0||(t+=this.K(i),BigInt(t)>=n.S?this.exponent=Number(n.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(n.G[0],t);let r=n.G;e<0&&(e=-e,r=n.j);let s=n.H,i=32,o=!0;for(;e>0;)e>=s&&(o?(this.W(r[i],t),o=!1):this.J(t,r[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let r=0;r<t.length;r++)t[r]=e[r]}J(e,t,r){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,r),r[0]=e[0]+t[0]+BigInt(s)}Y(e,t,r){for(let s=0;s<r.length;s++)r[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let o=this.T[s]*this.P[i];r[i+s+1]=r[i+s+1]+(o&n.te)&0xffffffffffffffffn,r[i+s]=r[i+s]+(o>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)r[s-1]=r[s-1]+(r[s]>>32n)&0xffffffffffffffffn,r[s]&=n.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,r){for(let o=0;o<r.length;o++)r[o]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let o=i-1;o>=0;o--)for(let c=i-1;c>=0;c--){let u=e[o]*s[c];r[c+o+1]=r[c+o+1]+(u&n.te)&0xffffffffffffffffn,r[c+o]=r[c+o]+(u>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)r[o-1]=r[o-1]+(r[o]>>32n)&0xffffffffffffffffn,r[o]&=n.te}U(e){let t=e.length-1;e[0]&=n.te,e[t]*=10n;for(let r=t-1;r>=0;r--)e[r]=10n*e[r]+(e[r+1]>>32n)&0xffffffffffffffffn,e[r+1]&=n.te}k(e){let t=31-n.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&n._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&n.te,t[2]=e[2]>>32n,t[3]=e[2]&n.te,t[4]=e[3]>>32n,t[5]=e[3]&n.te}ie(e,t){let r=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let o=r+1-1;o>=1;o--)e[o]=e[o]>>i|e[o-1]<<s&n.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let o=1;o<r;o++)e[o]=0xffffffffffffffffn&(e[o]<<i&n.te|e[o+1]>>s);e[r]=e[r]<<i&n.te}}se(e,t,r){let s=t;e[s]=e[s]+r&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&n._e)!=0n;i--)e[i]&=n.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $e,Os,Xh,Lc,kc,go;Se.C=59,Se.p=646456993,Se.m=-646457032,Se.M=0xccccccccccccd00,Se.oe=0x8000000000000000n,Se.H=2147483648,Se.te=0x00000000ffffffffn,Se._e=0xffffffff00000000n,Se.N=Math.log(10)/Math.log(2),Se.B=1/Math.log(2),Se.q=2147483647,Se.S=0xffffffffn,Se.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Se.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var Ce=class n{constructor(e,t,r,s){this.negative=e,this.ae=t,this.u=r,this.l=s}exponent(){return this.ae-Se.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===ze(n,$e,"f",Os)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===ze(n,$e,"f",Os)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,r;if(this.negative){if(!e.negative)return-1;t=1,r=-1}else{if(e.negative)return 1;t=-1,r=1}return this.ae<e.ae?t:this.ae>e.ae?r:this.u<e.u?t:this.u>e.u?r:this.l<e.l?t:this.l>e.l?r:0}debug(){return(this.negative?"+":"-")+ze(n,$e,"m",Xh).call(n,this.u)+ze(n,$e,"m",Xh).call(n,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return n.NaN;if(!isFinite(e))return e<0?n.le:n.Ee;if(e===0)return Math.sign(1/e)>0?n.he:n.Te;let t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);let r=t.getBigUint64(0),s=BigInt.asUintN(64,r<<12n),i=2047&Number(r>>52n);if(i===0){let o=Se.re(s);s=o<63?s<<BigInt(o+1):0n,i=-o}return new n(e<0,ze(n,$e,"m",go).call(n,i-1023),s,0n)}static fromString(e){if(e==="NaN")return n.NaN;if(e==="-Infinity")return n.le;if(e==="Infinity"||e==="+Infinity")return n.Ee;let t=new Array(e.length).fill(0),r=0,s=0,i=0,o=!1;for(e[r]==="-"?(o=!0,r++):e[r]==="+"&&r++;ze(n,$e,"m",Lc).call(n,e,r);)t[s++]=ze(n,$e,"m",kc).call(n,e,r++);if(e[r]==="."){let u=++r;for(;ze(n,$e,"m",Lc).call(n,e,r);)t[s++]=ze(n,$e,"m",kc).call(n,e,r++);i=u-r}if(e[r]==="e"||e[r]==="E"){let u=0;r++;let l=1;e[r]==="-"?(l=-1,r++):e[r]==="+"&&r++;let B=r;for(;ze(n,$e,"m",Lc).call(n,e,r);)if(u=10*u+ze(n,$e,"m",kc).call(n,e,r++),r-B>9)throw new Error("Exponent too large "+e);if(r===B)throw new Error("Invalid number "+e);i+=u*l}if(s===0||r!==e.length)throw new Error("Invalid number "+e);let c=Se.A(t.slice(0,s),i);return new n(o,c.exponent,c.u,c.l)}};$e=Ce,Xh=function(e){return e.toString(16).padStart(16,"0")},Lc=function(e,t){let r=e.codePointAt(t);return r!==void 0&&r>=48&&r<=57},kc=function(e,t){return e.codePointAt(t)-48},go=function(e){return e+Se.q},Os={value:Number(Se.S)},Ce.he=new Ce(!1,0,0n,0n),Ce.Te=new Ce(!0,0,0n,0n),Ce.NaN=new Ce(!1,ze(Ce,$e,"f",Os),1n<<63n,0n),Ce.le=new Ce(!0,ze(Ce,$e,"f",Os),0n,0n),Ce.Ee=new Ce(!1,ze(Ce,$e,"f",Os),0n,0n),new Ce(!0,ze(Ce,$e,"m",go).call(Ce,63),0n,0n),new Ce(!1,ze(Ce,$e,"m",go).call(Ce,0),0n,0n),new Ce(!0,ze(Ce,$e,"m",go).call(Ce,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var M0=-1;function ra(n){return n==null}function Hs(n){return n===0&&1/n==-1/0}function U0(n){return typeof n=="number"&&Number.isInteger(n)&&!Hs(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}function e_(n){return typeof n=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nu="__type__",Ou="__vector__",Hr="value",G0="server_timestamp",jd="__min__",sa="__max__",cn="__regex__",qs="pattern",js="options",qr="__oid__",lr="__int__",Fn="__decimal128__",bn="__request_timestamp__",bo="seconds",Ao="increment",Ks="__binary__",zs={nullValue:"NULL_VALUE"},Nc={mapValue:{fields:{__type__:{stringValue:sa}}}},LR={mapValue:{fields:{[Nu]:{stringValue:Ou},[Hr]:{arrayValue:{}}}}},kR={mapValue:{fields:{[jd]:{nullValue:"NULL_VALUE"}}}},VR={mapValue:{fields:{[sa]:{nullValue:"NULL_VALUE"}}}},MR={mapValue:{fields:{[qr]:{stringValue:""}}}},UR={mapValue:{fields:{[bn]:{mapValue:{fields:{[bo]:{integerValue:0},[Ao]:{integerValue:0}}}}}}},GR={mapValue:{fields:{[cn]:{mapValue:{fields:{[qs]:{stringValue:""},[js]:{stringValue:""}}}}}}},ue,Ft;(Ft=ue||(ue={})).Pe="regexValue",Ft.Ie="bsonObjectIdValue",Ft.Re="int32Value",Ft.Ae="decimal128Value",Ft.Ve="bsonTimestampValue",Ft.de="bsonBinaryValue",Ft.fe="minKeyValue",Ft.me="maxKeyValue",Ft.pe="maxValue",Ft.ge="vectorValue",Ft.ye="serverTimestampValue",Ft.we="regularMapValue";var oE={[Ou]:ue.ge,[sa]:ue.pe,[G0]:ue.ye},t_={[cn]:ue.Pe,[qr]:ue.Ie,[lr]:ue.Re,[Fn]:ue.Ae,[bn]:ue.Ve,[Ks]:ue.de,[jd]:ue.fe,[sa]:ue.me},HR=new Set(Object.values(t_)),_t={booleanValue:!0},Xe={booleanValue:!1};function ke(n){if("nullValue"in n)return 0;if("booleanValue"in n)return 2;if("integerValue"in n||"doubleValue"in n)return 3;if("timestampValue"in n)return 4;if("stringValue"in n)return 7;if("bytesValue"in n)return 8;if("referenceValue"in n)return 9;if("geoPointValue"in n)return 11;if("arrayValue"in n)return 13;if(!("mapValue"in n))return X(28295,{value:n});switch(c_(n)){case ue.ye:return 6;case ue.pe:return 9007199254740991;case ue.ge:return 14;case ue.Pe:return 12;case ue.Ie:return 10;case ue.Re:case ue.Ae:return 3;case ue.Ve:return 5;case ue.de:return 8;case ue.fe:return 1;case ue.me:return 16;default:return 15}}function Vt(n,e,t){if(n===e)return!0;let r=ke(n);if(r!==ke(e))return!1;switch(r){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return n.booleanValue===e.booleanValue;case 6:return Gs(n).isEqual(Gs(e));case 4:return(function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let c=xn(i.timestampValue),u=xn(o.timestampValue);return c.seconds===u.seconds&&c.nanos===u.nanos})(n,e);case 7:return n.stringValue===e.stringValue;case 8:return(function(i,o){return i_(i,o)===0})(n,e);case 9:return n.referenceValue===e.referenceValue;case 11:return(function(i,o){return ye(i.geoPointValue.latitude)===ye(o.geoPointValue.latitude)&&ye(i.geoPointValue.longitude)===ye(o.geoPointValue.longitude)})(n,e);case 3:return(function(i,o,c){if(Mt(i)&&Mt(o))return r_(i,o)===0;if("integerValue"in i&&"integerValue"in o||sr(i)&&sr(o))return So(i)===So(o);let u,l;if("doubleValue"in i&&"doubleValue"in o)u=ye(i.doubleValue),l=ye(o.doubleValue);else{if(!c?.be)return!1;u=ye(i.integerValue??i.doubleValue),l=ye(o.integerValue??o.doubleValue)}return u===l?!!c?.Se||Hs(u)===Hs(l):!!(c===void 0||c.xe)&&isNaN(u)&&isNaN(l)})(n,e,t);case 13:return Ms(n.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>Vt(s,i,t));case 14:case 15:return(function(i,o,c){let u=i.mapValue.fields||{},l=o.mapValue.fields||{};if(Gr(u)!==Gr(l))return!1;for(let B in u)if(u.hasOwnProperty(B)&&(l[B]===void 0||!Vt(u[B],l[B],c)))return!1;return!0})(n,e,t);case 5:return s_(n,e)===0;case 12:return o_(n,e)===0;case 10:return a_(n,e)===0;default:return X(52216,{left:n})}}function vo(n,e){return(n.values||[]).find(t=>Vt(t,e))!==void 0}function yt(n,e){if(n===e)return 0;let t=ke(n),r=ke(e);if(t!==r)return ce(t,r);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return ce(n.booleanValue,e.booleanValue);case 3:return Ro(n,e);case 4:return cE(n.timestampValue,e.timestampValue);case 6:return cE(Gs(n),Gs(e));case 7:return Io(n.stringValue,e.stringValue);case 8:return i_(n,e);case 9:return(function(i,o){let c=i.split("/"),u=o.split("/");for(let l=0;l<c.length&&l<u.length;l++){let B=ce(c[l],u[l]);if(B!==0)return B}return ce(c.length,u.length)})(n.referenceValue,e.referenceValue);case 11:return(function(i,o){let c=ce(ye(i.latitude),ye(o.latitude));return c!==0?c:ce(ye(i.longitude),ye(o.longitude))})(n.geoPointValue,e.geoPointValue);case 13:return uE(n.arrayValue,e.arrayValue);case 14:return(function(i,o){let c=i.fields||{},u=o.fields||{},l=c[Hr]?.arrayValue,B=u[Hr]?.arrayValue,d=ce(l?.values?.length||0,B?.values?.length||0);return d!==0?d:uE(l,B)})(n.mapValue,e.mapValue);case 15:return(function(i,o){if(i===Nc.mapValue&&o===Nc.mapValue)return 0;if(i===Nc.mapValue)return 1;if(o===Nc.mapValue)return-1;let c=i.fields||{},u=Object.keys(c),l=o.fields||{},B=Object.keys(l);u.sort(),B.sort();for(let d=0;d<u.length&&d<B.length;++d){let E=Io(u[d],B[d]);if(E!==0)return E;let T=yt(c[u[d]],l[B[d]]);if(T!==0)return T}return ce(u.length,B.length)})(n.mapValue,e.mapValue);case 5:return s_(n,e);case 12:return o_(n,e);case 10:return a_(n,e);default:throw X(23264,{ve:t})}}function So(n){let e;return e=sr(n)?n.mapValue.fields[lr].integerValue:n.integerValue||n.doubleValue,ye(e)}function n_(n){return n.mapValue.fields[Fn].stringValue}function Ro(n,e){if(Mt(n)||Mt(e))return r_(n,e);let t=So(n),r=So(e);return isNaN(t)?isNaN(r)?0:-1:isNaN(r)?1:ce(t,r)}function r_(n,e){let t=aE(n),r=aE(e);return t.ue()&&r.ue()?0:t.isNaN()?r.isNaN()?0:-1:r.isNaN()?1:t.compareTo(r)}function aE(n){return Mt(n)?Ce.fromString(n_(n)):Ce.fromNumber(So(n))}function cE(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ce(n,e);let t=xn(n),r=xn(e),s=ce(t.seconds,r.seconds);return s!==0?s:ce(t.nanos,r.nanos)}function uE(n,e){let t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){let i=yt(t[s],r[s]);if(i!==void 0&&i!==0)return i}return ce(t.length,r.length)}function s_(n,e){let t=n.mapValue.fields?.[bn].mapValue?.fields?.[bo],r=e.mapValue.fields?.[bn].mapValue?.fields?.[bo],s=n.mapValue.fields?.[bn].mapValue?.fields?.[Ao],i=e.mapValue.fields?.[bn].mapValue?.fields?.[Ao],o=Ro(t,r);return o!==0?o:Ro(s,i)}function lE(n){if("bytesValue"in n)return{subtype:0,bytes:zt(n.bytesValue)};let e=n.mapValue?.fields,t=e?.[Ks],r=t?.bytesValue;if(!r)throw new Error("Received incorrect value for BsonBinaryData");let s=zt(r).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],o=s.slice(1);return{subtype:i,bytes:Ie.fromUint8Array(o)}}function i_(n,e){let t=lE(n),r=lE(e);return t.subtype!==r.subtype?t.subtype<r.subtype?-1:1:t.bytes.compareTo(r.bytes)}function o_(n,e){let t=n.mapValue.fields,r=t?.[cn]?.mapValue?.fields?.[qs]?.stringValue??"",s=t?.[cn]?.mapValue?.fields?.[js]?.stringValue??"",i=e.mapValue.fields,o=i?.[cn]?.mapValue?.fields?.[qs]?.stringValue??"",c=i?.[cn]?.mapValue?.fields?.[js]?.stringValue??"",u=Io(r,o);return u!==0?u:ce(s,c)}function a_(n,e){return Io(n.mapValue.fields?.[qr]?.stringValue??"",e.mapValue.fields?.[qr]?.stringValue??"")}function Js(n){return Zh(n)}function Zh(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=xn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return zt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ee.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(let i of t.values||[])s?s=!1:r+=",",r+=Zh(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let o of r)i?i=!1:s+=",",s+=`${o}:${Zh(t.fields[o])}`;return s+"}"})(n.mapValue):X(61005,{value:n})}function jc(n){switch(ke(n)){case 0:case 2:return 4;case 3:return Mt(n)?16:8;case 4:case 11:return 16;case 6:let e=na(n);return e?16+jc(e):16;case 7:return 2*n.stringValue.length;case 8:return"bytesValue"in n?zt(n.bytesValue).approximateByteSize():hE(n.mapValue);case 9:return n.referenceValue.length;case 13:return(function(r){return(r.values||[]).reduce((s,i)=>s+jc(i),0)})(n.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return hE(n.mapValue);default:throw X(13486,{value:n})}}function hE(n){let e=0;return ls(n.fields,(t,r)=>{e+=t.length+jc(r)}),e}function un(n){return!!n&&"integerValue"in n}function ln(n){return!!n&&"doubleValue"in n}function Mt(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return Gr(e)===1&&e[Fn]&&!!e[Fn].stringValue}function sr(n){if(!n.mapValue?.fields)return!1;let e=n.mapValue.fields;return Gr(e)===1&&e[lr]?.integerValue!==void 0}function Ln(n){return un(n)||ln(n)||!!n&&sr(n)||!!n&&Mt(n)}function Ws(n){return!!n&&"arrayValue"in n}function vt(n){return!!n&&"nullValue"in n}function Ze(n){return!(!ln(n)||!isNaN(Number(n.doubleValue)))||!(!Mt(n)||n_(n)!=="NaN")}function xs(n){return!!n&&"mapValue"in n}function c_(n){if(!n.mapValue?.fields)return ue.we;let e=n.mapValue.fields,t=e[Nu]?.stringValue;if(t&&oE[t])return oE[t];if(Gr(e)===1){let r=Object.keys(e);return t_[r[0]]??ue.we}return ue.we}function eB(n){return(n?.mapValue?.fields||{})[Nu]?.stringValue===Ou}function tB(n){return(n?.mapValue?.fields||{})[Hr]?.arrayValue}function mo(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return ls(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=mo(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=mo(n.arrayValue.values[t]);return e}return{...n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ft=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!xs(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=mo(t)}setAll(e){let t=Rt.emptyPath(),r={},s=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=mo(o):s.push(c.lastSegment())});let i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){let t=this.field(e.popLast());xs(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Vt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];xs(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){ls(t,(s,i)=>e[s]=i);for(let s of r)delete e[s]}clone(){return new n(mo(this.value))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kd(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Hs(e)?"-0":e}}function Fs(n){return{integerValue:""+n}}function xu(n,e,t){return U0(e)?Fs(e):Kd(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qs=class{constructor(){this._=void 0}};function H0(n,e,t){return n instanceof jr?(function(s,i){let o={fields:{[$E]:{stringValue:QE},[XE]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Pu(i)&&(i=na(i)),i&&(o.fields[YE]=i),{mapValue:o}})(t,e):n instanceof Kr?u_(n,e):n instanceof zr?l_(n,e):n instanceof Jr?(function(s,i){let o=j0(s,i),c=BE(o)+BE(s.De);return Mt(o)||Mt(s.De)?{mapValue:{fields:{[Fn]:{stringValue:c.toString()}}}}:sr(o)?ln(s.De)?{doubleValue:c}:un(s.De)?{integerValue:c.toString()}:{mapValue:{fields:{[lr]:Fs(c)}}}:un(o)&&(un(s.De)||sr(s.De))?Fs(c):Kd(s.serializer,c)})(n,e):n instanceof $s?(function(s,i){return!Ln(i)||Ze(s.De)?s.De:Ze(i)?i:Ro(s.De,i)<0?s.De:i})(n,e):n instanceof Ys?(function(s,i){return!Ln(i)||Ze(s.De)?s.De:Ze(i)?i:Ro(s.De,i)>0?s.De:i})(n,e):void 0}function q0(n,e,t){return n instanceof Kr?u_(n,e):n instanceof zr?l_(n,e):t}function j0(n,e){return n instanceof Jr?Ln(e)?e:{integerValue:0}:null}var jr=class extends Qs{},Kr=class extends Qs{constructor(e){super(),this.elements=e}};function u_(n,e){let t=h_(e);for(let r of n.elements)t.some(s=>Vt(s,r))||t.push(r);return{arrayValue:{values:t}}}var zr=class extends Qs{constructor(e){super(),this.elements=e}};function l_(n,e){let t=h_(e);for(let r of n.elements)t=t.filter(s=>!Vt(s,r));return{arrayValue:{values:t}}}var Po=class extends Qs{constructor(e,t){super(),this.serializer=e,this.De=t}},Jr=class extends Po{},$s=class extends Po{},Ys=class extends Po{};function BE(n){return un(n)?ye(n.integerValue):ln(n)?ye(n.doubleValue):sr(n)?ye(n.mapValue.fields[lr].integerValue):Mt(n)?parseFloat(n.mapValue.fields[Fn].stringValue):0}function h_(n){return Ws(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nB=class{constructor(e,t){this.field=e,this.transform=t}};function K0(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof Kr&&s instanceof Kr||r instanceof zr&&s instanceof zr?Ms(r.elements,s.elements,Vt):r instanceof Jr&&s instanceof Jr||r instanceof $s&&s instanceof $s||r instanceof Ys&&s instanceof Ys?Vt(r.De,s.De):r instanceof jr&&s instanceof jr})(n.transform,e.transform)}var jt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Vc(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Xs=class{};function B_(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Zs(n.key,jt.none()):new Wr(n.key,n.data,jt.none());{let t=n.data,r=ft.empty(),s=new Ge(Rt.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new kn(n.key,r,new Kt(s.toArray()),jt.none())}}function z0(n,e,t){n instanceof Wr?(function(s,i,o){let c=s.value.clone(),u=dE(s.fieldTransforms,i,o.transformResults);c.setAll(u),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(n,e,t):n instanceof kn?(function(s,i,o){if(!Vc(s.precondition,i))return void i.convertToUnknownDocument(o.version);let c=dE(s.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(f_(s)),u.setAll(c),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(n,e,t):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function Co(n,e,t,r){return n instanceof Wr?(function(i,o,c,u){if(!Vc(i.precondition,o))return c;let l=i.value.clone(),B=pE(i.fieldTransforms,u,o);return l.setAll(B),o.convertToFoundDocument(o.version,l).setHasLocalMutations(),null})(n,e,t,r):n instanceof kn?(function(i,o,c,u){if(!Vc(i.precondition,o))return c;let l=pE(i.fieldTransforms,u,o),B=o.data;return B.setAll(f_(i)),B.setAll(l),o.convertToFoundDocument(o.version,B).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(n,e,t,r):(function(i,o,c){return Vc(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c})(n,e,t)}function fE(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Ms(r,s,(i,o)=>K0(i,o))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var Wr=class extends Xs{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},kn=class extends Xs{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function f_(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function dE(n,e,t){let r=new Map;Z(n.length===t.length,32656,{Ce:t.length,Fe:n.length});for(let s=0;s<t.length;s++){let i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,q0(o,c,t[s]))}return r}function pE(n,e,t){let r=new Map;for(let s of n){let i=s.transform,o=t.data.field(s.field);r.set(s.field,H0(i,o,e))}return r}var Zs=class extends Xs{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Kc=class extends Xs{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qr=class{constructor(e,t){this.position=e,this.inclusive=t}};function gE(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){let i=e[s],o=n.position[s];if(i.field.isKeyField()?r=ee.comparator(ee.fromName(o.referenceValue),t.key):r=yt(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function mE(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Vt(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zc=class{},Le=class n extends zc{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new sB(e,t,r):t==="array-contains"?new aB(e,r):t==="in"?new cB(e,r):t==="not-in"?new uB(e,r):t==="array-contains-any"?new lB(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new iB(e,r):new oB(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(yt(t,this.value)):t!==null&&ke(this.value)===ke(t)&&this.matchesComparison(yt(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return X(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Wt=class n extends zc{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new n(e,t)}matches(e){return d_(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function d_(n){return n.op==="and"}function p_(n){return J0(n)&&d_(n)}function J0(n){for(let e of n.filters)if(e instanceof Wt)return!1;return!0}function rB(n){if(n instanceof Le)return n.field.canonicalString()+n.op.toString()+Js(n.value);if(p_(n))return n.filters.map(e=>rB(e)).join(",");{let e=n.filters.map(t=>rB(t)).join(",");return`${n.op}(${e})`}}function g_(n,e){return n instanceof Le?(function(r,s){return s instanceof Le&&r.op===s.op&&r.field.isEqual(s.field)&&Vt(r.value,s.value)})(n,e):n instanceof Wt?(function(r,s){return s instanceof Wt&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,c)=>i&&g_(o,s.filters[c]),!0):!1})(n,e):void X(19439)}function m_(n){return n instanceof Le?(function(t){return`${t.field.canonicalString()} ${t.op} ${Js(t.value)}`})(n):n instanceof Wt?(function(t){return t.op.toString()+" {"+t.getFilters().map(m_).join(" ,")+"}"})(n):"Filter"}var sB=class extends Le{constructor(e,t,r){super(e,t,r),this.key=ee.fromName(r.referenceValue)}matches(e){let t=ee.comparator(e.key,this.key);return this.matchesComparison(t)}},iB=class extends Le{constructor(e,t){super(e,"in",t),this.keys=C_("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},oB=class extends Le{constructor(e,t){super(e,"not-in",t),this.keys=C_("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function C_(n,e){return(e.arrayValue?.values||[]).map(t=>ee.fromName(t.referenceValue))}var aB=class extends Le{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ws(t)&&vo(t.arrayValue,this.value)}},cB=class extends Le{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&vo(this.value.arrayValue,t)}},uB=class extends Le{constructor(e,t){super(e,"not-in",t)}matches(e){if(vo(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!vo(this.value.arrayValue,t)}},lB=class extends Le{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ws(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>vo(this.value.arrayValue,r))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $r=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function W0(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var re=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new De(0,0))}static max(){return new n(new De(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nt=class n{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new n(e,0,re.min(),re.min(),re.min(),ft.empty(),0)}static newFoundDocument(e,t,r,s){return new n(e,1,t,re.min(),r,s,0)}static newNoDocument(e,t){return new n(e,2,t,re.min(),re.min(),ft.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,re.min(),re.min(),ft.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(re.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ft.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ft.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=re.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var No=-1,Jc=class{constructor(e,t,r,s){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=s}};Jc.UNKNOWN_ID=-1;function Q0(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=re.fromTimestamp(r===1e9?new De(t+1,0):new De(t,r));return new Yr(s,ee.empty(),e)}function $0(n){return new Yr(n.readTime,n.key,No)}var Yr=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(re.min(),ee.empty(),No)}static max(){return new n(re.max(),ee.empty(),No)}};function Y0(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ee.comparator(n.documentKey,e.documentKey),t!==0?t:ce(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hB=class{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.Me=null}};function CE(n,e=null,t=[],r=[],s=null,i=null,o=null){return new hB(n,e,t,r,s,i,o)}function E_(n){let e=le(n);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>rB(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>(function(i){return i.field.canonicalString()+i.dir})(r)).join(","),ra(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>Js(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>Js(r)).join(",")),e.Me=t}return e.Me}function __(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!W0(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!g_(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!mE(n.startAt,e.startAt)&&mE(n.endAt,e.endAt)}function Fr(n){return!!n.isCorePipeline}function y_(n){return!!n.path&&ee.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ei=class{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=u,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function X0(n,e,t,r,s,i,o,c){return new ei(n,e,t,r,s,i,o,c)}function Fu(n){return new ei(n)}function EE(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Z0(n){return ee.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}function w_(n){return n.collectionGroup!==null}function Ls(n){let e=le(n);if(e.Ne===null){e.Ne=[];let t=new Set;for(let i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new Ge(Rt.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(l=>{l.isInequality()&&(c=c.add(l.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new $r(i,r))}),t.has(Rt.keyField().canonicalString())||e.Ne.push(new $r(Rt.keyField(),r))}return e.Ne}function Bn(n){let e=le(n);return e.Be||(e.Be=eb(e,Ls(n))),e.Be}function eb(n,e){if(n.limitType==="F")return CE(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new $r(s.field,i)});let t=n.endAt?new Qr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Qr(n.startAt.position,n.startAt.inclusive):null;return CE(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Wc(n,e,t){return new ei(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function tb(n,e){return __(Bn(n),Bn(e))&&n.limitType===e.limitType}function Eo(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(s=>m_(s)).join(", ")}]`),ra(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(s=>Js(s)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(s=>Js(s)).join(",")),`Target(${r})`})(Bn(n))}; limitType=${n.limitType})`}function Lu(n,e){return e.isFoundDocument()&&(function(r,s){let i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ee.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(let i of Ls(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(let i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(o,c,u){let l=gE(o,c,u);return o.inclusive?l<=0:l<0})(r.startAt,Ls(r),s)||r.endAt&&!(function(o,c,u){let l=gE(o,c,u);return o.inclusive?l>=0:l>0})(r.endAt,Ls(r),s))})(n,e)}function zd(n){return(e,t)=>{let r=!1;for(let s of Ls(n)){let i=nb(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function nb(n,e,t){let r=n.field.isKeyField()?ee.comparator(e.key,t.key):(function(i,o,c){let u=o.data.field(i),l=c.data.field(i);return u!==null&&l!==null?yt(u,l):X(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return X(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var BB=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xe,fe;function rb(n){switch(n){case M.OK:return X(64938);case M.CANCELLED:case M.UNKNOWN:case M.DEADLINE_EXCEEDED:case M.RESOURCE_EXHAUSTED:case M.INTERNAL:case M.UNAVAILABLE:case M.UNAUTHENTICATED:return!1;case M.INVALID_ARGUMENT:case M.NOT_FOUND:case M.ALREADY_EXISTS:case M.PERMISSION_DENIED:case M.FAILED_PRECONDITION:case M.ABORTED:case M.OUT_OF_RANGE:case M.UNIMPLEMENTED:case M.DATA_LOSS:return!0;default:return X(15467,{code:n})}}function D_(n){if(n===void 0)return On("GRPC error has no .code"),M.UNKNOWN;switch(n){case xe.OK:return M.OK;case xe.CANCELLED:return M.CANCELLED;case xe.UNKNOWN:return M.UNKNOWN;case xe.DEADLINE_EXCEEDED:return M.DEADLINE_EXCEEDED;case xe.RESOURCE_EXHAUSTED:return M.RESOURCE_EXHAUSTED;case xe.INTERNAL:return M.INTERNAL;case xe.UNAVAILABLE:return M.UNAVAILABLE;case xe.UNAUTHENTICATED:return M.UNAUTHENTICATED;case xe.INVALID_ARGUMENT:return M.INVALID_ARGUMENT;case xe.NOT_FOUND:return M.NOT_FOUND;case xe.ALREADY_EXISTS:return M.ALREADY_EXISTS;case xe.PERMISSION_DENIED:return M.PERMISSION_DENIED;case xe.FAILED_PRECONDITION:return M.FAILED_PRECONDITION;case xe.ABORTED:return M.ABORTED;case xe.OUT_OF_RANGE:return M.OUT_OF_RANGE;case xe.UNIMPLEMENTED:return M.UNIMPLEMENTED;case xe.DATA_LOSS:return M.DATA_LOSS;default:return X(39323,{code:n})}}(fe=xe||(xe={}))[fe.OK=0]="OK",fe[fe.CANCELLED=1]="CANCELLED",fe[fe.UNKNOWN=2]="UNKNOWN",fe[fe.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",fe[fe.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",fe[fe.NOT_FOUND=5]="NOT_FOUND",fe[fe.ALREADY_EXISTS=6]="ALREADY_EXISTS",fe[fe.PERMISSION_DENIED=7]="PERMISSION_DENIED",fe[fe.UNAUTHENTICATED=16]="UNAUTHENTICATED",fe[fe.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",fe[fe.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",fe[fe.ABORTED=10]="ABORTED",fe[fe.OUT_OF_RANGE=11]="OUT_OF_RANGE",fe[fe.UNIMPLEMENTED=12]="UNIMPLEMENTED",fe[fe.INTERNAL=13]="INTERNAL",fe[fe.UNAVAILABLE=14]="UNAVAILABLE",fe[fe.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){ls(this.inner,(t,r)=>{for(let[s,i]of r)e(s,i)})}isEmpty(){return JE(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sb=new ve(ee.comparator);function St(){return sb}var I_=new ve(ee.comparator);function Ss(...n){let e=I_;for(let t of n)e=e.insert(t.key,t);return e}function ib(n){let e=I_;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function tr(){return _o()}function T_(){return _o()}function _o(){return new Vn(n=>n.toString(),(n,e)=>n.isEqual(e))}var qR=new ve(ee.comparator),ob=new Ge(ee.comparator);function he(...n){let e=ob;for(let t of n)e=e.add(t);return e}var ab=new Ge(ce);function cb(){return ab}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ub=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lb(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hb=new Dn([4294967295,4294967295],0);function _E(n){let e=lb().encode(n),t=new Ah;return t.update(e),new Uint8Array(t.digest())}function yE(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Dn([t,r],0),new Dn([s,i],0)]}var fB=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Lr(`Invalid padding: ${t}`);if(r<0)throw new Lr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Lr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Lr(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=Dn.fromNumber(this.$e)}ke(e,t,r){let s=e.add(t.multiply(Dn.fromNumber(r)));return s.compare(hb)===1&&(s=new Dn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;let t=_E(e),[r,s]=yE(t);for(let i=0;i<this.hashCount;i++){let o=this.ke(r,s,i);if(!this.Qe(o))return!1}return!0}static create(e,t,r){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new n(i,s,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.$e===0)return;let t=_E(e),[r,s]=yE(t);for(let i=0;i<this.hashCount;i++){let o=this.ke(r,s,i);this.qe(o)}}qe(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},Lr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oo=class n{constructor(e,t,r,s,i,o){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let s=new Map;return s.set(e,xo.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(re.min(),s,new ve(ce),St(),St(),he())}},xo=class n{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,he(),he(),he())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ks=class{constructor(e,t,r,s){this.Ke=e,this.removedTargetIds=t,this.key=r,this.We=s}},Qc=class{constructor(e,t){this.targetId=e,this.Ge=t}},$c=class{constructor(e,t,r=Ie.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}},Yc=class{constructor(e){this.targetId=e,this.je=0,this.ze=wE(),this.He=Ie.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=he(),t=he(),r=he();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:X(38017,{changeType:i})}}),new xo(this.He,this.Je,e,t,r)}nt(){this.Ye=!1,this.ze=wE()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,Z(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},fo="WatchChangeAggregator",dB=class{constructor(e){this.ut=e,this.ct=new Map,this.lt=St(),this.Et=Oc(),this.ht=St(),this.Tt=Oc(),this.Pt=new ve(ce)}It(e){for(let t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(let t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{let r=this.ct.get(t);if(r)switch(e.state){case 0:this.dt(t)&&r.et(e.resumeToken);break;case 1:r._t(),r.Ze||r.nt(),r.et(e.resumeToken);break;case 2:r._t(),r.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(r.ot(),r.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),r.et(e.resumeToken));break;default:X(56790,{state:e.state})}else J(fo,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((r,s)=>{this.dt(s)&&t(s)})}gt(e){return Fr(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:y_(e)}yt(e){let t=e.targetId,r=e.Ge.count,s=this.wt(t);if(s){let i=s.target;if(this.gt(i))if(r===0){let o=new ee(Fr(i)?me.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,o,Nt.newNoDocument(o,re.min()))}else Z(r===1,20013,"Single document existence filter with count: "+r);else{let o=this.bt(t);if(o!==r){let c=this.St(e),u=c?this.xt(c,e,o):1;if(u!==0){this.ft(t);let l=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,l)}ub?.o((function(B,d,E,T,g){let P={localCacheCount:B,existenceFilterCount:d.count,databaseId:E.database,projectId:E.projectId},k=d.unchangedNames;return k&&(P.bloomFilter={applied:g===0,hashCount:k?.hashCount??0,bitmapLength:k?.bits?.bitmap?.length??0,padding:k?.bits?.padding??0,mightContain:q=>T?.mightContain(q)??!1}),P})(o,e.Ge,this.ut.vt(),c,u))}}}}St(e){let t=e.Ge.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t,o,c;try{o=zt(r).toUint8Array()}catch(u){if(u instanceof Hc)return kt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new fB(o,s,i)}catch(u){return kt(u instanceof Lr?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.$e===0?null:c}xt(e,t,r){return t.Ge.count===r-this.Dt(e,t.targetId)?0:2}Dt(e,t){let r=this.ut.getRemoteKeysForTarget(t),s=0;return r.forEach(i=>{let o=this.ut.vt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.At(t,i,null),s++)}),s}Ct(e){let t=new Map;this.ct.forEach((i,o)=>{let c=this.wt(o);if(c){if(i.current&&this.gt(c.target)){let u=Fr(c.target)?me.fromString(c.target.getPipelineDocuments()[0]):c.target.path,l=new ee(u);this.Ft(l).has(o)||this.Ot(o,l)||this.At(o,l,Nt.newNoDocument(l,e))}i.Xe&&(t.set(o,i.tt()),i.nt())}});let r=he();this.Tt.forEach((i,o)=>{let c=!0;o.forEachWhile(u=>{let l=this.wt(u);return!l||l.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.lt.forEach((i,o)=>o.setReadTime(e)),this.ht.forEach((i,o)=>o.setReadTime(e));let s=new Oo(e,t,this.Pt,this.lt,this.ht,r);return this.lt=St(),this.Et=Oc(),this.ht=St(),this.Tt=Oc(),this.Pt=new ve(ce),s}Rt(e,t){let r=this.ct.get(e);if(!r||!this.dt(e))return void J(fo,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.Ot(e,t.key)?2:0;r.rt(t.key,s),Fr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,r){let s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),r&&(Fr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,r):this.lt=this.lt.insert(t,r))):J(fo,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){let t=this.ct.get(e);if(!t)return 0;let r=t.tt();return this.ut.getRemoteKeysForTarget(e).size+r.addedDocuments.size-r.removedDocuments.size}st(e){let t=this.ct.get(e);t||(J(fo,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new Yc(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Ge(ce),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Ge(ce),this.Et=this.Et.insert(e,t)),t}dt(e){let t=this.wt(e)!==null;return t||J(fo,"Detected inactive target",e),t}wt(e){let t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new Yc(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}};function Oc(){return new ve(ee.comparator)}function wE(){return new ve(ee.comparator)}var Bb={asc:"ASCENDING",desc:"DESCENDING"},fb={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},db={and:"AND",or:"OR"},pB=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function gB(n,e){return n.useProto3Json||ra(e)?e:{value:e}}function yo(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Jd(n){let e=xn(n);return new De(e.seconds,e.nanos)}function mB(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Mc(n,e){return yo(n,e.toTimestamp())}function vn(n){return Z(!!n,49232),re.fromTimestamp(Jd(n))}function Wd(n,e){return CB(n,e).canonicalString()}function CB(n,e){let t=(function(s){return new me(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function b_(n){let e=me.fromString(n);return Z(P_(e),10190,{key:e.toString()}),e}function Fo(n,e){return Wd(n.databaseId,e.path)}function wo(n,e){let t=b_(e);if(t.get(1)!==n.databaseId.projectId)throw new z(M.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new z(M.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ee(v_(t))}function A_(n,e){return Wd(n.databaseId,e)}function pb(n){let e=b_(n);return e.length===4?me.emptyPath():v_(e)}function DE(n){return new me(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function v_(n){return Z(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function IE(n,e,t){return{name:Fo(n,e),fields:t.value.mapValue.fields}}function gb(n,e){return"found"in e?(function(r,s){Z(!!s.found,43571),s.found.name,s.found.updateTime;let i=wo(r,s.found.name),o=vn(s.found.updateTime),c=s.found.createTime?vn(s.found.createTime):re.min(),u=new ft({mapValue:{fields:s.found.fields}});return Nt.newFoundDocument(i,o,c,u)})(n,e):"missing"in e?(function(r,s){Z(!!s.missing,3894),Z(!!s.readTime,22933);let i=wo(r,s.missing),o=vn(s.readTime);return Nt.newNoDocument(i,o)})(n,e):X(7234,{result:e})}function mb(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:X(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,B){return l.useProto3Json?(Z(B===void 0||typeof B=="string",58123),Ie.fromBase64String(B||"")):(Z(B===void 0||B instanceof Buffer||B instanceof Uint8Array,16193),Ie.fromUint8Array(B||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(l){let B=l.code===void 0?M.UNKNOWN:D_(l.code);return new z(B,l.message||"")})(o);t=new $c(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let s=wo(n,r.document.name),i=vn(r.document.updateTime),o=r.document.createTime?vn(r.document.createTime):re.min(),c=new ft({mapValue:{fields:r.document.fields}}),u=Nt.newFoundDocument(s,i,o,c),l=r.targetIds||[],B=r.removedTargetIds||[];t=new ks(l,B,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let s=wo(n,r.document),i=r.readTime?vn(r.readTime):re.min(),o=Nt.newNoDocument(s,i),c=r.removedTargetIds||[];t=new ks([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let s=wo(n,r.document),i=r.removedTargetIds||[];t=new ks([],i,s,null)}else{if(!("filter"in e))return X(11601,{Bt:e});{e.filter;let r=e.filter;r.targetId;let{count:s=0,unchangedNames:i}=r,o=new BB(s,i),c=r.targetId;t=new Qc(c,o)}}return t}function Cb(n,e){let t;if(e instanceof Wr)t={update:IE(n,e.key,e.value)};else if(e instanceof Zs)t={delete:Fo(n,e.key)};else if(e instanceof kn)t={update:IE(n,e.key,e.data),updateMask:Ab(e.fieldMask)};else{if(!(e instanceof Kc))return X(16599,{Lt:e.type});t={verify:Fo(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>(function(i,o){let c=o.transform;if(c instanceof jr)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Kr)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof zr)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Jr)return{fieldPath:o.field.canonicalString(),increment:c.De};if(c instanceof $s)return{fieldPath:o.field.canonicalString(),minimum:c.De};if(c instanceof Ys)return{fieldPath:o.field.canonicalString(),maximum:c.De};throw X(20930,{transform:o.transform})})(0,r))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Mc(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:X(27497)})(n,e.precondition)),t}function Eb(n,e){return{documents:[A_(n,e.path)]}}function _b(n,e){let t={structuredQuery:{}},r=e.path,s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=A_(n,s);let i=(function(l){if(l.length!==0)return R_(Wt.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let o=(function(l){if(l.length!==0)return l.map(B=>(function(E){return{field:Rs(E.field),direction:Ib(E.dir)}})(B))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=gB(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{$t:t,parent:s}}function yb(n){let e=pb(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,s=null;if(r>0){Z(r===1,65062);let B=t.from[0];B.allDescendants?s=B.collectionId:e=e.child(B.collectionId)}let i=[];t.where&&(i=(function(d){let E=S_(d);return E instanceof Wt&&p_(E)?E.getFilters():[E]})(t.where));let o=[];t.orderBy&&(o=(function(d){return d.map(E=>(function(g){return new $r(Ps(g.field),(function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(g.direction))})(E))})(t.orderBy));let c=null;t.limit&&(c=(function(d){let E;return E=typeof d=="object"?d.value:d,ra(E)?null:E})(t.limit));let u=null;t.startAt&&(u=(function(d){let E=!!d.before,T=d.values||[];return new Qr(T,E)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let E=!d.before,T=d.values||[];return new Qr(T,E)})(t.endAt)),X0(e,s,o,i,c,"F",u,l)}function wb(n,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return X(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Db(n,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(n))}}}}function S_(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=Ps(t.unaryFilter.field);return Le.create(r,"==",{doubleValue:NaN});case"IS_NULL":let s=Ps(t.unaryFilter.field);return Le.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Ps(t.unaryFilter.field);return Le.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=Ps(t.unaryFilter.field);return Le.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return X(61313);default:return X(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Le.create(Ps(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return X(58110);default:return X(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Wt.create(t.compositeFilter.filters.map(r=>S_(r)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return X(1026)}})(t.compositeFilter.op))})(n):X(30097,{filter:n})}function Ib(n){return Bb[n]}function Tb(n){return fb[n]}function bb(n){return db[n]}function Rs(n){return{fieldPath:n.canonicalString()}}function Ps(n){return Rt.fromServerFormat(n.fieldPath)}function R_(n){return n instanceof Le?(function(t){if(t.op==="=="){if(Ze(t.value))return{unaryFilter:{field:Rs(t.field),op:"IS_NAN"}};if(vt(t.value))return{unaryFilter:{field:Rs(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Ze(t.value))return{unaryFilter:{field:Rs(t.field),op:"IS_NOT_NAN"}};if(vt(t.value))return{unaryFilter:{field:Rs(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Rs(t.field),op:Tb(t.op),value:t.value}}})(n):n instanceof Wt?(function(t){let r=t.getFilters().map(s=>R_(s));return r.length===1?r[0]:{compositeFilter:{op:bb(t.op),filters:r}}})(n):X(54877,{filter:n})}function Ab(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function P_(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}function N_(n){return!!n&&typeof n._toProto=="function"&&n._protoValueType==="ProtoValue"}function Lo(n,e){let t={fields:{}};return e.forEach((r,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=r._toProto(n)}),{mapValue:t}}function Xc(n){return{stringValue:n}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ku(n){return new pB(n,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ti=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ni=class{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jt=class n{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new z(M.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new n(Ie.fromBase64String(e),t)}catch(r){throw new z(M.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+r)}}static fromUint8Array(e,t=0){return new n(Ie.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){let e={type:n._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(ta(e,n._jsonSchema)){let t=e.subtype??0;return n.fromBase64String(e.bytes,t)}}};Jt._jsonSchemaVersion="firestore/bytes/1.0",Jt._jsonSchema={type:Re("string",Jt._jsonSchemaVersion),bytes:Re("string"),subtype:{...Re("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ri=class{constructor(e){this.stringValue=e,this.value=Ce.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xr=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new z(M.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Rt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};function O_(){return new Xr(Us)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zr=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new z(M.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new z(M.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ce(this._lat,e._lat)||ce(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(ta(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Sn._jsonSchemaVersion="firestore/geoPoint/1.0",Sn._jsonSchema={type:Re("string",Sn._jsonSchemaVersion),latitude:Re("number"),longitude:Re("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var si=class{constructor(e){this.value=e}isEqual(e){return this.value===e.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var es=class n{constructor(){this.type="MaxKey"}static instance(){return n.MAX_KEY_VALUE_INSTANCE||(n.MAX_KEY_VALUE_INSTANCE=new n),n.MAX_KEY_VALUE_INSTANCE}};es.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ts=class n{constructor(){this.type="MinKey"}static instance(){return n.MIN_KEY_VALUE_INSTANCE||(n.MIN_KEY_VALUE_INSTANCE=new n),n.MIN_KEY_VALUE_INSTANCE}};ts.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ye=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ye.UNAUTHENTICATED=new Ye(null),Ye.GOOGLE_CREDENTIALS=new Ye("google-credentials-uid"),Ye.FIRST_PARTY=new Ye("first-party-uid"),Ye.MOCK_USER=new Ye("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rn=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zc=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},eu=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Ye.UNAUTHENTICATED))}shutdown(){}},EB=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},tu=class{constructor(e){this.Qt=e,this.currentUser=Ye.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){Z(this.Kt===void 0,42304);let r=this.qt,s=u=>this.qt!==r?(r=this.qt,t(u)):Promise.resolve(),i=new Rn;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new Rn,e.enqueueRetryable(()=>s(this.currentUser))};let o=()=>{let u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},c=u=>{J("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),o())};this.Qt.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){let u=this.Qt.getImmediate({optional:!0});u?c(u):(J("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Rn)}},0),o()}getToken(){let e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.qt!==e?(J("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Z(typeof r.accessToken=="string",31837,{Gt:r}),new Zc(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let e=this.auth&&this.auth.getUid();return Z(e===null||typeof e=="string",2055,{jt:e}),new Ye(e)}},_B=class{constructor(e,t,r){this.zt=e,this.Ht=t,this.Jt=r,this.type="FirstParty",this.user=Ye.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},yB=class{constructor(e,t,r){this.zt=e,this.Ht=t,this.Jt=r}getToken(){return Promise.resolve(new _B(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(Ye.FIRST_PARTY))}shutdown(){}invalidateToken(){}},nu=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},ru=class{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,mt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){Z(this.Kt===void 0,3512);let r=i=>{if(i.error!=null)return J("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let o=i.token!==this.en;return this.en=i.token,J("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>r(i))};let s=i=>{J("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):J("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new nu(this.tn));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(Z(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new nu(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function x_(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wB=class{nn(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var TE="ConnectivityMonitor",su=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){J(TE,"Network connectivity changed: AVAILABLE");for(let e of this.un)e(0)}an(){J(TE,"Network connectivity changed: UNAVAILABLE");for(let e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xc=null;function DB(){return xc===null?xc=(function(){return 268435456+Math.round(2147483648*Math.random())})():xc++,"0x"+xc.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kh="RestConnection",vb={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},IB=class{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${r}/databases/${s}`,this.In=this.databaseId.database===qc?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Rn(e,t,r,s,i){let o=DB(),c=this.An(e,t.toUriEncodedString());J(Kh,`Sending RPC '${e}' ${o}:`,c,r);let u={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(u,s,i);let{host:l}=new URL(c),B=_r(l);return this.dn(e,c,u,r,B).then(d=>(J(Kh,`Received RPC '${e}' ${o}: `,d),d),d=>{throw kt(Kh,`RPC '${e}' ${o} failed with error: `,d,"url: ",c,"request:",r),d})}fn(e,t,r,s,i,o){return this.Rn(e,t,r,s,i)}Vn(e,t,r){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+gi})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){let r=vb[e],s=`${this.Tn}/v1/${t}:${r}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var TB=class{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ot="WebChannelConnection",po=(n,e,t)=>{n.listen(e,r=>{try{t(r)}catch(s){setTimeout(()=>{throw s},0)}})},iu=class n extends IB{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!n.Bn){let e=Ph();po(e,Rh.STAT_EVENT,t=>{t.stat===yc.PROXY?J(ot,"STAT_EVENT: detected buffering proxy"):t.stat===yc.NOPROXY&&J(ot,"STAT_EVENT: detected no buffering proxy")}),n.Bn=!0}}dn(e,t,r,s,i){let o=DB();return new Promise((c,u)=>{let l=new vh;l.setWithCredentials(!0),l.listenOnce(Sh.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case ao.NO_ERROR:let d=l.getResponseJson();J(ot,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(d)),c(d);break;case ao.TIMEOUT:J(ot,`RPC '${e}' ${o} timed out`),u(new z(M.DEADLINE_EXCEEDED,"Request time out"));break;case ao.HTTP_ERROR:let E=l.getStatus();if(J(ot,`RPC '${e}' ${o} failed with status:`,E,"response text:",l.getResponseText()),E>0){let T=l.getResponseJson();Array.isArray(T)&&(T=T[0]);let g=T?.error;if(g&&g.status&&g.message){let P=(function(q){let $=q.toLowerCase().replace(/_/g,"-");return Object.values(M).indexOf($)>=0?$:M.UNKNOWN})(g.status);u(new z(P,g.message))}else u(new z(M.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new z(M.UNAVAILABLE,"Connection failed."));break;default:X(9055,{Ln:e,streamId:o,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{J(ot,`RPC '${e}' ${o} completed.`)}});let B=JSON.stringify(s);J(ot,`RPC '${e}' ${o} sending request:`,s),l.send(t,"POST",B,r,15)})}kn(e,t,r){let s=DB(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=this.createWebChannelTransport(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(c.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(c.useFetchStreams=!0),this.Vn(c.initMessageHeaders,t,r),c.encodeInitMessageHeaders=!0;let l=i.join("");J(ot,`Creating RPC '${e}' stream ${s}: ${l}`,c);let B=o.createWebChannel(l,c);this.Qn(B);let d=!1,E=!1,T=new TB({mn:g=>{E?J(ot,`Not sending because RPC '${e}' stream ${s} is closed:`,g):(d||(J(ot,`Opening RPC '${e}' stream ${s} transport.`),B.open(),d=!0),J(ot,`RPC '${e}' stream ${s} sending:`,g),B.send(g))},pn:()=>B.close()});return po(B,Ds.EventType.OPEN,()=>{E||(J(ot,`RPC '${e}' stream ${s} transport opened.`),T.Dn())}),po(B,Ds.EventType.CLOSE,()=>{E||(E=!0,J(ot,`RPC '${e}' stream ${s} transport closed`),T.Fn(),this.qn(B))}),po(B,Ds.EventType.ERROR,g=>{E||(E=!0,kt(ot,`RPC '${e}' stream ${s} transport errored. Name:`,g.name,"Message:",g.message),T.Fn(new z(M.UNAVAILABLE,"The operation could not be completed")))}),po(B,Ds.EventType.MESSAGE,g=>{if(!E){let P=g.data[0];Z(!!P,16349);let k=P,q=k?.error||k[0]?.error;if(q){J(ot,`RPC '${e}' stream ${s} received error:`,q);let $=q.status,Q=(function(pe){let b=xe[pe];if(b!==void 0)return D_(b)})($),se=q.message;$==="NOT_FOUND"&&se.includes("database")&&se.includes("does not exist")&&se.includes(this.databaseId.database)&&kt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),Q===void 0&&(Q=M.INTERNAL,se="Unknown error status: "+$+" with message "+q.message),E=!0,T.Fn(new z(Q,se)),B.close()}else J(ot,`RPC '${e}' stream ${s} received:`,P),T.On(P)}}),n.Nn(),setTimeout(()=>{T.Cn()},0),T}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,r){super.Vn(e,t,r),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Nh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sb(n){return new iu(n)}iu.Bn=!1;var ko=class{constructor(e,t,r=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=r,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();let t=Math.floor(this.zn+this.Xn()),r=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-r);s>0&&J("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bE="PersistentStream",bB=class{constructor(e,t,r,s,i,o,c,u){this.Kn=e,this.tr=r,this.nr=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new ko(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===M.RESOURCE_EXHAUSTED?(On(t.toString()),On("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===M.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;let e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.rr===t&&this.dr(r,s)},r=>{e(()=>{let s=new z(M.UNKNOWN,"Fetching auth token failed: "+r.message);return this.mr(s)})})}dr(e,t){let r=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{r(()=>this.listener.gn())}),this.stream.wn(()=>{r(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{r(()=>this.mr(s))}),this.stream.onMessage(s=>{r(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return J(bE,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(J(bE,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},AB=class extends bB{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();let t=mb(this.serializer,e),r=(function(i){if(!("targetChange"in i))return re.min();let o=i.targetChange;return o.targetIds&&o.targetIds.length?re.min():o.readTime?vn(o.readTime):re.min()})(e);return this.listener.yr(t,r)}wr(e){let t={};t.database=DE(this.serializer),t.addTarget=(function(i,o){let c,u=o.target;if(c=Fr(u)?{pipelineQuery:Db(i,u)}:y_(u)?{documents:Eb(i,u)}:{query:_b(i,u).$t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=mB(i,o.resumeToken);let l=gB(i,o.expectedCount);l!==null&&(c.expectedCount=l)}else if(o.snapshotVersion.compareTo(re.min())>0){c.readTime=yo(i,o.snapshotVersion.toTimestamp());let l=gB(i,o.expectedCount);l!==null&&(c.expectedCount=l)}return c})(this.serializer,e);let r=wb(this.serializer,e);r&&(t.labels=r),this.Pr(t)}br(e){let t={};t.database=DE(this.serializer),t.removeTarget=e,this.Pr(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vB=class{},SB=class extends vB{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new z(M.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,r,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Rn(e,CB(t,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new z(M.UNKNOWN,i.toString())})}fn(e,t,r,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.fn(e,CB(t,r),s,o,c,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new z(M.UNKNOWN,o.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function Rb(n,e,t,r){return new SB(n,e,t,r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pb="ComponentProvider",AE=new Map;function Nb(n,e,t,r,s){return new Yh(n,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,x_(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,r,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vE={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},F_=41943040,Lt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};Lt.DEFAULT_COLLECTION_PERCENTILE=10,Lt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Lt.DEFAULT=new Lt(F_,Lt.DEFAULT_COLLECTION_PERCENTILE,Lt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Lt.DISABLED=new Lt(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ii=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.Nr(r),this.Br=r=>t.writeSequenceNumber(r))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.Br&&this.Br(e),e}};ii.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ob="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",RB=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Vu(n){if(n.code!==M.FAILED_PRECONDITION||n.message!==Ob)throw n;J("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&X(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let s=0,i=0,o=!1;e.forEach(c=>{++s,c.next(()=>{++i,o&&i===s&&t()},u=>r(u))}),o=!0,i===s&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(s=>s?n.resolve(s):r());return t}static forEach(e,t){let r=[];return e.forEach((s,i)=>{r.push(t.call(this,s,i))}),this.waitFor(r)}static mapArray(e,t){return new n((r,s)=>{let i=e.length,o=new Array(i),c=0;for(let u=0;u<i;u++){let l=u;t(e[l]).next(B=>{o[l]=B,++c,c===i&&r(o)},B=>s(B))}})}static doWhile(e,t){return new n((r,s)=>{let i=()=>{e()===!0?t().next(()=>{i()},s):r()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xb(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Ci(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var SE="LruGarbageCollector",Fb=1048576;function RE([n,e],[t,r]){let s=ce(n,t);return s===0?ce(e,r):s}var PB=class{constructor(e){this.ui=e,this.buffer=new Ge(RE),this.ci=0}li(){return++this.ci}Ei(e){let t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();RE(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},NB=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){J(SE,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Ci(t)?J(SE,"Ignoring IndexedDB error during garbage collection: ",t):await Vu(t)}await this.Ti(3e5)})}},OB=class{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(r=>Math.floor(t/100*r))}nthSequenceNumber(e,t){if(t===0)return U.resolve(ii.Lr);let r=new PB(t);return this.Pi.forEachTarget(e,s=>r.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>r.Ei(s))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.Pi.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(J("LruGarbageCollector","Garbage collection skipped; disabled"),U.resolve(vE)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(J("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),vE):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let r,s,i,o,c,u,l,B=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(J("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,o=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(r=d,c=Date.now(),this.removeTargets(e,r,t))).next(d=>(i=d,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(d=>(l=Date.now(),As()<=ae.DEBUG&&J("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-B}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${d} documents in `+(l-u)+`ms
Total Duration: ${l-B}ms`),U.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function Lb(n,e){return new OB(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var L_="firestore.googleapis.com",PE=!0,ou=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new z(M.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=L_,this.ssl=PE}else this.host=e.host,this.ssl=e.ssl??PE;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=F_;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Fb)throw new z(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(WE("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=x_(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new z(M.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(r,s){if(r===s)return!0;if(!r||!s)return!1;let i=Object.keys(r),o=Object.keys(s);if(i.length!==o.length)return!1;for(let c of i)if(r[c]!==s[c])return!1;return!0})(this._customHeaders,e._customHeaders)}},Qd=class{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new ou({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new z(M.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new z(M.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new ou(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new eu;switch(r.type){case"firstParty":return new yB(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new z(M.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=AE.get(t);r&&(J(Pb,"Removing Datastore"),AE.delete(t),r.terminate())})(this),Promise.resolve()}};function Mu(n,e,t,r={}){n=mi(n,Qd);let s=_r(e),i=n._getSettings(),o={...i,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;s&&Fa(`https://${c}`),i.host!==L_&&i.host!==c&&kt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...i,host:c,ssl:s,emulatorOptions:r};if(!Gt(u,o)&&(n._setSettings(u),r.mockUserToken)){let l,B;if(typeof r.mockUserToken=="string")l=r.mockUserToken,B=Ye.MOCK_USER;else{l=Ng(r.mockUserToken,n._app?.options.projectId);let d=r.mockUserToken.sub||r.mockUserToken.user_id;if(!d)throw new z(M.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");B=new Ye(d)}n._authCredentials=new EB(new Zc(l,B))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vo=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},nt=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new oi(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(ta(t,n._jsonSchema))return new n(e,r||null,new ee(me.fromString(t.referencePath)))}};nt._jsonSchemaVersion="firestore/documentReference/1.0",nt._jsonSchema={type:Re("string",nt._jsonSchemaVersion),referencePath:Re("string")};var oi=class n extends Vo{constructor(e,t,r){super(e,t,Fu(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new nt(this.firestore,null,new ee(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function ia(n,e,...t){if(n=Ae(n),arguments.length===1&&(e=Vs.newId()),k0("doc","path",e),n instanceof Qd){let r=me.fromString(e,...t);return rE(r),new nt(n,null,new ee(r))}{if(!(n instanceof nt||n instanceof oi))throw new z(M.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(me.fromString(e,...t));return rE(r),new nt(n.firestore,n instanceof oi?n.converter:null,new ee(r))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ai=class{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pt=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ta(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new z(M.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Pt._jsonSchemaVersion="firestore/vectorValue/1.0",Pt._jsonSchema={type:Re("string",Pt._jsonSchemaVersion),vectorValues:Re("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kb=/^__.*__$/,xB=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new kn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Wr(e,this.data,t,this.fieldTransforms)}},au=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new kn(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function k_(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw X(40011,{dataSource:n})}}var FB=class n{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePathSegment(e),r}childContextForFieldPath(e){let t=this.path?.child(e),r=this.contextWith({path:t,arrayElement:!1});return r.validatePath(),r}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return uu(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(k_(this.dataSource)&&kb.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},LB=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||ku(e)}createContext(e,t,r,s=!1){return new FB({dataSource:e,methodName:t,targetDoc:r,path:Rt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function V_(n){let e=n._freezeSettings(),t=ku(n._databaseId);return new LB(n._databaseId,!!e.ignoreUndefinedProperties,t)}function M_(n,e,t,r,s,i={}){let o=n.createContext(i.merge||i.mergeFields?2:0,e,t,s);$d("Data must be an object, but it was:",o,r);let c=H_(r,o),u,l;if(i.merge)u=new Kt(o.fieldMask),l=o.fieldTransforms;else if(i.mergeFields){let B=[];for(let d of i.mergeFields){let E=rs(e,d,t);if(!o.contains(E))throw new z(M.INVALID_ARGUMENT,`Field '${E}' is specified in your field mask but missing from your input data.`);K_(B,E)||B.push(E)}u=new Kt(B),l=o.fieldTransforms.filter(d=>u.covers(d.field))}else u=null,l=o.fieldTransforms;return new xB(new ft(c),u,l)}var cu=class n extends Zr{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var kB=class n extends Zr{_toFieldTransform(e){return new nB(e.path,new jr)}isEqual(e){return e instanceof n}};function U_(n,e,t,r){let s=n.createContext(1,e,t);$d("Data must be an object, but it was:",s,r);let i=[],o=ft.empty();ls(r,(u,l)=>{let B=Yd(e,u,t);l=Ae(l);let d=s.childContextForFieldPath(B);if(l instanceof cu)i.push(B);else{let E=ns(l,d);E!=null&&(i.push(B),o.set(B,E))}});let c=new Kt(i);return new au(o,c,s.fieldTransforms)}function G_(n,e,t,r,s,i){let o=n.createContext(1,e,t),c=[rs(e,r,t)],u=[s];if(i.length%2!=0)throw new z(M.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let E=0;E<i.length;E+=2)c.push(rs(e,i[E])),u.push(i[E+1]);let l=[],B=ft.empty();for(let E=c.length-1;E>=0;--E)if(!K_(l,c[E])){let T=c[E],g=u[E];g=Ae(g);let P=o.childContextForFieldPath(T);if(g instanceof cu)l.push(T);else{let k=ns(g,P);k!=null&&(l.push(T),B.set(T,k))}}let d=new Kt(l);return new au(B,d,o.fieldTransforms)}function ns(n,e,t){if(j_(n=Ae(n)))return $d("Unsupported field value:",e,n),H_(n,e);if(n instanceof Zr)return(function(s,i){if(!k_(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let o=s._toFieldTransform(i);o&&i.fieldTransforms.push(o)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let o=[],c=0;for(let u of s){let l=ns(u,i.childContextForArray(c));l==null&&(l={nullValue:"NULL_VALUE"}),o.push(l),c++}return{arrayValue:{values:o}}})(n,e)}return(function(s,i,o){if((s=Ae(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return xu(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let c=De.fromDate(s);return{timestampValue:yo(i.serializer,c)}}if(s instanceof De){let c=new De(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:yo(i.serializer,c)}}if(q_(s)){let c=De.fromInstant(s),u=new De(c.seconds,1e3*Math.floor(c.nanoseconds/1e3));return{timestampValue:yo(i.serializer,u)}}if(s instanceof Sn)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Jt)return s.subtype===0?{bytesValue:mB(i.serializer,s._byteString)}:(function(u,l){let B=l.toUint8Array(),d=new Uint8Array(B.length+1);return d[0]=l.subtype,d.set(B,1),{mapValue:{fields:{[Ks]:{bytesValue:mB(u,Ie.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof nt){let c=i.databaseId,u=s.firestore._databaseId;if(!u.isEqual(c))throw i.createError(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${c.projectId}/${c.database}`);return{referenceValue:Wd(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof Pt)return(function(u,l){let B=u instanceof Pt?u.toArray():u;return{mapValue:{fields:{[Nu]:{stringValue:Ou},[Hr]:{arrayValue:{values:B.map(E=>{if(typeof E!="number")throw l.createError("VectorValues must only contain numeric values.");return Kd(l.serializer,E)})}}}}}})(s,i);if(s instanceof ai)return(function(u){return{mapValue:{fields:{[cn]:{mapValue:{fields:{[qs]:{stringValue:u.pattern},[js]:{stringValue:u.options}}}}}}}})(s);if(s instanceof ti)return(function(u){return{mapValue:{fields:{[qr]:{stringValue:u.value}}}}})(s);if(s instanceof si)return(function(u){return{mapValue:{fields:{[lr]:Fs(u.value)}}}})(s);if(s instanceof ri)return(function(u){return{mapValue:{fields:{[Fn]:{stringValue:u.stringValue}}}}})(s);if(s instanceof ni)return(function(u){return{mapValue:{fields:{[bn]:{mapValue:{fields:{[bo]:Fs(u.seconds),[Ao]:Fs(u.increment)}}}}}}})(s);if(s instanceof ts)return(function(){return{mapValue:{fields:{[jd]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof es)return(function(){return{mapValue:{fields:{[sa]:{nullValue:"NULL_VALUE"}}}}})();if(N_(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${Ru(s)}`)})(n,e)}function H_(n,e){let t={};return JE(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ls(n,(r,s)=>{let i=ns(s,e.childContextForField(r));i!=null&&(t[r]=i)}),{mapValue:{fields:t}}}function q_(n){if(typeof n!="object"||n===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&n instanceof Temporal.Instant)return!0;let e=n;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function j_(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof De||n instanceof Sn||n instanceof Jt||n instanceof nt||n instanceof Zr||n instanceof Pt||n instanceof ts||n instanceof es||n instanceof si||n instanceof ri||n instanceof ai||n instanceof ti||n instanceof ni||q_(n)||N_(n))}function $d(n,e,t){if(!j_(t)||!ea(t)){let r=Ru(t);throw r==="an object"?e.createError(n+" a custom object"):e.createError(n+" "+r)}}function rs(n,e,t){if((e=Ae(e))instanceof Xr)return e._internalPath;if(typeof e=="string")return Yd(n,e);throw uu("Field path arguments must be of type string or ",n,!1,void 0,t)}var Vb=new RegExp("[~\\*/\\[\\]]");function Yd(n,e,t){if(e.search(Vb)>=0)throw uu(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Xr(...e.split("."))._internalPath}catch{throw uu(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function uu(n,e,t,r,s){let i=r&&!r.isEmpty(),o=s!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${r}`),o&&(u+=` in document ${s}`),u+=")"),new z(M.INVALID_ARGUMENT,c+n+u)}function K_(n,e){return n.some(t=>t.isEqual(e))}function Mb(n){return typeof n._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ct=class n{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let r=ft.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let o=e[s],c;i.nestedOptions&&ea(o)?c={mapValue:{fields:new n(i.nestedOptions).getOptionsProto(t,o)}}:o&&(c=ns(o,t)??void 0),c&&r.set(Rt.fromServerFormat(i.serverName),c)}}return r}getOptionsProto(e,t,r){let s=this._getKnownOptions(t,e);if(r){let i=new Map(zE(r,(o,c)=>[Rt.fromServerFormat(c),o!==void 0?ns(o,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ub(n){return typeof n=="object"&&n!==null&&!!("nullValue"in n&&(n.nullValue===null||n.nullValue==="NULL_VALUE")||"booleanValue"in n&&(n.booleanValue===null||typeof n.booleanValue=="boolean")||"integerValue"in n&&(n.integerValue===null||typeof n.integerValue=="number"||typeof n.integerValue=="string")||"doubleValue"in n&&(n.doubleValue===null||typeof n.doubleValue=="number")||"timestampValue"in n&&(n.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(n.timestampValue))||"stringValue"in n&&(n.stringValue===null||typeof n.stringValue=="string")||"bytesValue"in n&&(n.bytesValue===null||n.bytesValue instanceof Uint8Array)||"referenceValue"in n&&(n.referenceValue===null||typeof n.referenceValue=="string")||"geoPointValue"in n&&(n.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(n.geoPointValue))||"arrayValue"in n&&(n.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(n.arrayValue))||"mapValue"in n&&(n.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!ea(t.fields))})(n.mapValue))||"fieldReferenceValue"in n&&(n.fieldReferenceValue===null||typeof n.fieldReferenceValue=="string")||"functionValue"in n&&(n.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(n.functionValue))||"pipelineValue"in n&&(n.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(n.pipelineValue)))}function Ut(){return new kB("serverTimestamp")}function z_(n){return new Pt(n)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function G(n){let e;return n instanceof fn?n:(e=ea(n)?qb(n):n instanceof Array?jb(n):J_(n,void 0),e)}function zh(n){if(n instanceof fn)return n;if(n instanceof Pt)return Mo(n);if(Array.isArray(n))return Mo(z_(n));throw new Error("Unsupported value: "+typeof n)}function Uu(n){return e_(n)?Gb(n):G(n)}var fn=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new x("add",[this,G(e)],"add")}asBoolean(){if(this instanceof ir)return this;if(this instanceof ci)return new hu(this);if(this instanceof ss)return new UB(this);if(this instanceof x)return new lu(this);throw new z("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new x("subtract",[this,G(e)],"subtract")}multiply(e){return new x("multiply",[this,G(e)],"multiply")}divide(e){return new x("divide",[this,G(e)],"divide")}mod(e){return new x("mod",[this,G(e)],"mod")}equal(e){return new x("equal",[this,G(e)],"equal").asBoolean()}notEqual(e){return new x("not_equal",[this,G(e)],"notEqual").asBoolean()}lessThan(e){return new x("less_than",[this,G(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new x("less_than_or_equal",[this,G(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new x("greater_than",[this,G(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new x("greater_than_or_equal",[this,G(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let r=[e,...t].map(s=>G(s));return new x("array_concat",[this,...r],"arrayConcat")}arrayContains(e){return new x("array_contains",[this,G(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new kr(e.map(G),"arrayContainsAll"):e;return new x("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new kr(e.map(G),"arrayContainsAny"):e;return new x("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new x("array_reverse",[this])}arrayLength(){return new x("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new kr(e.map(G),"equalAny"):e;return new x("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new kr(e.map(G),"notEqualAny"):e;return new x("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new x("exists",[this],"exists").asBoolean()}charLength(){return new x("char_length",[this],"charLength")}like(e){return new x("like",[this,G(e)],"like").asBoolean()}regexContains(e){return new x("regex_contains",[this,G(e)],"regexContains").asBoolean()}regexFind(e){return new x("regex_find",[this,G(e)],"regexFind")}regexFindAll(e){return new x("regex_find_all",[this,G(e)],"regexFindAll")}regexMatch(e){return new x("regex_match",[this,G(e)],"regexMatch").asBoolean()}stringContains(e){return new x("string_contains",[this,G(e)],"stringContains").asBoolean()}startsWith(e){return new x("starts_with",[this,G(e)],"startsWith").asBoolean()}endsWith(e){return new x("ends_with",[this,G(e)],"endsWith").asBoolean()}toLower(){return new x("to_lower",[this],"toLower")}toUpper(){return new x("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(G(e)),new x("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(G(e)),new x("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(G(e)),new x("rtrim",t,"rtrim")}type(){return new x("type",[this])}isType(e){return new x("is_type",[this,Mo(e)],"isType").asBoolean()}stringConcat(e,...t){let r=[e,...t].map(G);return new x("string_concat",[this,...r],"stringConcat")}stringIndexOf(e){return new x("string_index_of",[this,G(e)],"stringIndexOf")}stringRepeat(e){return new x("string_repeat",[this,G(e)],"stringRepeat")}stringReplaceAll(e,t){return new x("string_replace_all",[this,G(e),G(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new x("string_replace_one",[this,G(e),G(t)],"stringReplaceOne")}concat(e,...t){let r=[e,...t].map(G);return new x("concat",[this,...r],"concat")}reverse(){return new x("reverse",[this],"reverse")}arrayFilter(e,t){return new x("array_filter",[this,G(e),t],"arrayFilter")}arrayTransform(e,t){return new x("array_transform",[this,G(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,r){return new x("array_transform",[this,G(e),G(t),r],"arrayTransformWithIndex")}arraySlice(e,t){let r=[this,G(e)];return t!==void 0&&r.push(G(t)),new x("array_slice",r,"arraySlice")}arrayFirst(){return new x("array_first",[this],"arrayFirst")}arrayFirstN(e){return new x("array_first_n",[this,G(e)],"arrayFirstN")}arrayLast(){return new x("array_last",[this],"arrayLast")}arrayLastN(e){return new x("array_last_n",[this,G(e)],"arrayLastN")}arrayMaximum(){return new x("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new x("maximum_n",[this,G(e)],"arrayMaximumN")}arrayMinimum(){return new x("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new x("minimum_n",[this,G(e)],"arrayMinimumN")}arrayIndexOf(e){return new x("array_index_of",[this,G(e),G("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new x("array_index_of",[this,G(e),G("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new x("array_index_of_all",[this,G(e)],"arrayIndexOfAll")}byteLength(){return new x("byte_length",[this],"byteLength")}ceil(){return new x("ceil",[this])}floor(){return new x("floor",[this])}abs(){return new x("abs",[this])}exp(){return new x("exp",[this])}mapGet(e){return new x("map_get",[this,Mo(e)],"mapGet")}mapSet(e,t,...r){let s=[this,G(e),G(t),...r.map(G)];return new x("map_set",s,"mapSet")}mapKeys(){return new x("map_keys",[this],"mapKeys")}mapValues(){return new x("map_values",[this],"mapValues")}mapEntries(){return new x("map_entries",[this],"mapEntries")}getField(e){return new x("get_field",[this,G(e)],"get_field")}count(){return At._create("count",[this],"count")}sum(){return At._create("sum",[this],"sum")}average(){return At._create("average",[this],"average")}minimum(){return At._create("minimum",[this],"minimum")}maximum(){return At._create("maximum",[this],"maximum")}first(){return At._create("first",[this],"first")}last(){return At._create("last",[this],"last")}arrayAgg(){return At._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return At._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return At._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let r=[e,...t];return new x("maximum",[this,...r.map(G)],"logicalMaximum")}logicalMinimum(e,...t){let r=[e,...t];return new x("minimum",[this,...r.map(G)],"minimum")}vectorLength(){return new x("vector_length",[this],"vectorLength")}cosineDistance(e){return new x("cosine_distance",[this,zh(e)],"cosineDistance")}dotProduct(e){return new x("dot_product",[this,zh(e)],"dotProduct")}euclideanDistance(e){return new x("euclidean_distance",[this,zh(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new x("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new x("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new x("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new x("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new x("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new x("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new x("timestamp_add",[this,G(e),G(t)],"timestampAdd")}timestampSubtract(e,t){return new x("timestamp_subtract",[this,G(e),G(t)],"timestampSubtract")}timestampDiff(e,t){return new x("timestamp_diff",[this,Uu(e),G(t)],"timestampDiff")}timestampExtract(e,t){let r=[this,G(e)];return t&&r.push(G(t)),new x("timestamp_extract",r,"timestampExtract")}documentId(){return new x("document_id",[this],"documentId")}parent(){return new x("parent",[this],"parent")}substring(e,t){let r=G(e);return new x("substring",t===void 0?[this,r]:[this,r,G(t)],"substring")}arrayGet(e){return new x("array_get",[this,G(e)],"arrayGet")}isError(){return new x("is_error",[this],"isError").asBoolean()}ifError(e){let t=new x("if_error",[this,G(e)],"ifError");return e instanceof ir?t.asBoolean():t}isAbsent(){return new x("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new x("map_remove",[this,G(e)],"mapRemove")}mapMerge(e,...t){let r=G(e),s=t.map(G);return new x("map_merge",[this,r,...s],"mapMerge")}pow(e){return new x("pow",[this,G(e)])}trunc(e){return e===void 0?new x("trunc",[this]):new x("trunc",[this,G(e)],"trunc")}round(e){return e===void 0?new x("round",[this]):new x("round",[this,G(e)],"round")}collectionId(){return new x("collection_id",[this])}length(){return new x("length",[this])}ln(){return new x("ln",[this])}sqrt(){return new x("sqrt",[this])}stringReverse(){return new x("string_reverse",[this])}ifAbsent(e){return new x("if_absent",[this,G(e)],"ifAbsent")}ifNull(e){return new x("if_null",[this,G(e)],"ifNull")}coalesce(e,...t){return new x("coalesce",[this,G(e),...t.map(G)],"coalesce")}join(e){return new x("join",[this,G(e)],"join")}log10(){return new x("log10",[this])}arraySum(){return new x("sum",[this])}split(e){return new x("split",[this,G(e)])}timestampTruncate(e,t){let r=[this,G(e)];return t&&r.push(G(t)),new x("timestamp_trunc",r)}ascending(){return Kb(this)}descending(){return zb(this)}as(e){return new MB(this,e,"as")}},At=class n{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,r){let s=new n(e,t);return s._methodName=r,s}as(e){return new VB(this,e,"as")}over(e){return new HB(this.name,this.params,new GB(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}},VB=class{constructor(e,t,r){this.aggregate=e,this.alias=t,this._methodName=r}_readUserData(e){this.aggregate._readUserData(e)}},MB=class{constructor(e,t,r){this.expr=e,this.alias=t,this._methodName=r,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},kr=class extends fn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}},ss=class extends fn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new x("geo_distance",[this,G(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};function Gb(n){return Hb(n,"field")}function Hb(n,e){return new ss(typeof n=="string"?Us===n?O_()._internalPath:rs("field",n):n._internalPath,e)}var ci=class n extends fn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new n(e,void 0);return t._protoValue=e,t}_toProto(e){return Z(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,Ub(this._protoValue)||(this._protoValue=ns(this.value,e))}};function Mo(n,e){return J_(n,"constant")}function J_(n,e){let t=new ci(n,e);return typeof n=="boolean"?new hu(t):t}var x=class extends fn{constructor(e,t,r,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,r!==void 0&&(this._methodName=r),s!==void 0&&(this._options=s)}get _optionsUtil(){return new ct({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(r=>r._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},ir=class n extends fn{get _methodName(){return this._expr._methodName}countIf(){return At._create("count_if",[this],"countIf")}not(){return new x("not",[this],"not").asBoolean()}conditional(e,t){return new x("conditional",[this,e,t],"conditional")}ifError(e){let t=G(e),r=new x("if_error",[this,t],"ifError");return t instanceof n?r.asBoolean():r}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},lu=class extends ir{constructor(e){super(),this._expr=e,this.expressionType="Function"}},hu=class extends ir{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},UB=class extends ir{constructor(e){super(),this._expr=e,this.expressionType="Field"}};function qb(n,e){let t=[];for(let r in n)if(Object.prototype.hasOwnProperty.call(n,r)){let s=n[r];t.push(Mo(r)),t.push(G(s))}return new x("map",t,"map")}function jb(n){return(function(t,r){return new x("array",t.map(s=>G(s)),r)})(n,"array")}function Kb(n){return new Bu(Uu(n),"ascending","ascending")}function zb(n){return new Bu(Uu(n),"descending","descending")}var Bu=class{constructor(e,t,r){this.expr=e,this.direction=t,this._methodName=r,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Xc(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};function Jh(n){return n instanceof fn}var GB=class{constructor(e){this._protoValueType="ProtoValue";let t=e.sort;this.partition=(e.partition??[]).map(Uu),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){let t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(r=>r._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(r=>r._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(let t of[this.documents,this.range])t!==void 0&&(Jh(t.preceding)&&t.preceding._readUserData(e),Jh(t.following)&&t.following._readUserData(e))}frameToProto(e,t){let r={};t.preceding!==void 0&&(r.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(r.following=this.frameBoundToProto(e,t.following,"following"));let s=t.unit;return s!==void 0&&(r.unit=Xc(s)),{mapValue:{fields:r}}}frameBoundToProto(e,t,r){if(typeof t=="number")return xu(e,t);if(e_(t))return Xc(t);if(Jh(t))return t._toProto(e);throw new z("invalid-argument",`Invalid window frame bound: '${r}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},HB=class{constructor(e,t=[],r,s){this.name=e,this.params=t,this.window=r,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new qB(this,e,"as")}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map(r=>r._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}},qB=class{constructor(e,t,r){this.windowFunction=e,this.alias=t,this._methodName=r}_readUserData(e){this.windowFunction._readUserData(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},fu=class extends dt{get _name(){return"add_fields"}get _optionsUtil(){return new ct({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Lo(e,this.fields)]}}_readUserData(e){super._readUserData(e),or(this.fields,e)}};var du=class extends dt{get _name(){return"aggregate"}get _optionsUtil(){return new ct({})}constructor(e,t,r){super(r),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Lo(e,this.accumulators),Lo(e,this.groups)]}}_readUserData(e){super._readUserData(e),or(this.groups,e),or(this.accumulators,e)}},pu=class extends dt{get _name(){return"distinct"}get _optionsUtil(){return new ct({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Lo(e,this.groups)]}}_readUserData(e){super._readUserData(e),or(this.groups,e)}},ui=class extends dt{get _name(){return"collection"}get _optionsUtil(){return new ct({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=Jb(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}},li=class extends dt{get _name(){return"collection_group"}get _optionsUtil(){return new ct({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}};var Uo=class extends dt{get _name(){return"database"}get _optionsUtil(){return new ct({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},Go=class extends dt{get _name(){return"documents"}get _optionsUtil(){return new ct({})}constructor(e,t){if(super(t),!e||e.length===0)throw new z(M.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let r=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(r);if(s.size!==r.length)throw new z(M.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=r,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}};var Ho=class extends dt{get _name(){return"where"}get _optionsUtil(){return new ct({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),or(this.condition,e)}};var is=class extends dt{get _name(){return"limit"}get _optionsUtil(){return new ct({})}constructor(e,t){Z(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[xu(e,this.limit)]}}},gu=class extends dt{get _name(){return"offset"}get _optionsUtil(){return new ct({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[xu(e,this.offset)]}}},jB=class extends dt{get _name(){return"select"}get _optionsUtil(){return new ct({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Lo(e,this.selections)]}}_readUserData(e){super._readUserData(e),or(this.selections,e)}},qo=class extends dt{get _name(){return"sort"}get _optionsUtil(){return new ct({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),or(this.orderings,e)}};var KB=class n extends dt{get _name(){return"replace_with"}get _optionsUtil(){return new ct({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Xc(n.Si)]}}_readUserData(e){super._readUserData(e),or(this.map,e)}};KB.Si="full_replace";function Jb(n){let e=typeof n=="string"?n:n.path;return e.startsWith("/")?e:"/"+e}function or(n,e){return Mb(n)?n._readUserData(e):Array.isArray(n)?n.forEach(t=>t._readUserData(e)):n instanceof Map?n.forEach(t=>t._readUserData(e)):Object.values(n).forEach(t=>t._readUserData(e)),n}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
var at=class{constructor(e,t,r){this.serializer=e,this.stages=t,this.listenOptions=r,this.isCorePipeline=!0}getPipelineCollection(){return Gu(this)}getPipelineCollectionGroup(){return Xd(this)}getPipelineCollectionId(){return Wb(this)}getPipelineDocuments(){return zB(this)}getPipelineFlavor(){return(function(t){let r="exact";return t.stages.forEach((s,i)=>{s._name!==pu.name&&s._name!==du.name||(r="keyless"),s._name===jB.name&&r==="exact"&&(r="augmented"),s._name===fu.name&&i<t.stages.length-1&&r==="exact"&&(r="augmented")}),r})(this)}getPipelineSourceType(){return nr(this)}};function nr(n){let e=n.stages[0];return e instanceof ui||e instanceof li||e instanceof Uo||e instanceof Go?e._name:"unknown"}function Gu(n){if(nr(n)==="collection")return n.stages[0].gi}function Xd(n){if(nr(n)==="collection_group")return n.stages[0].collectionId}function Wb(n){switch(nr(n)){case"collection":return me.fromString(Gu(n)).lastSegment();case"collection_group":return Xd(n);default:return}}function zB(n){if(nr(n)==="documents")return n.stages[0].yi}var A=class n{constructor(e,t){this.type=e,this.value=t}static Mi(){return new n("ERROR",void 0)}static Ni(){return new n("UNSET",void 0)}static Bi(){return new n("NULL",zs)}static newValue(e){return vt(e)?new n("NULL",zs):(function(r){return!!r&&"booleanValue"in r})(e)?new n("BOOLEAN",e):un(e)?new n("INT",e):ln(e)?new n("DOUBLE",e):(function(r){return!!r&&"timestampValue"in r&&!!r.timestampValue})(e)?new n("TIMESTAMP",e):(function(r){return!!r&&"stringValue"in r})(e)?new n("STRING",e):(function(r){return!!r&&"bytesValue"in r})(e)?new n("BYTES",e):e.referenceValue?new n("REFERENCE",e):e.geoPointValue?new n("GEO_POINT",e):Ws(e)?new n("ARRAY",e):eB(e)?new n("VECTOR",e):xs(e)?new n("MAP",e):new n("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function Do(n){if(!n.Li())return n.value}function W_(n){return n instanceof ir?n._expr:n}function ne(n){if((n=W_(n))instanceof ss)return new JB(n);if(n instanceof ci)return new WB(n);if(n instanceof kr)return new QB(n);if(n instanceof x){if(n.name==="add")return new $B(n);if(n.name==="subtract")return new YB(n);if(n.name==="multiply")return new XB(n);if(n.name==="divide")return new ZB(n);if(n.name==="mod")return new ef(n);if(n.name==="and")return new tf(n);if(n.name==="equal")return new pf(n);if(n.name==="not_equal")return new gf(n);if(n.name==="less_than")return new mf(n);if(n.name==="less_than_or_equal")return new Cf(n);if(n.name==="greater_than")return new Ef(n);if(n.name==="greater_than_or_equal")return new _f(n);if(n.name==="array_concat")return new yf(n);if(n.name==="array_reverse")return new wf(n);if(n.name==="array_contains")return new Df(n);if(n.name==="array_contains_all")return new If(n);if(n.name==="array_contains_any")return new Tf(n);if(n.name==="array_length")return new bf(n);if(n.name==="array_element")return new Af(n);if(n.name==="equal_any")return new mu(n);if(n.name==="not_equal_any")return new sf(n);if(n.name==="is_nan")return new of(n);if(n.name==="is_not_nan")return new af(n);if(n.name==="is_null")return new cf(n);if(n.name==="is_not_null")return new uf(n);if(n.name==="is_error")return new lf(n);if(n.name==="exists")return new hf(n);if(n.name==="not")return new hi(n);if(n.name==="or")return new nf(n);if(n.name==="xor")return new rf(n);if(n.name==="conditional")return new Bf(n);if(n.name==="maximum")return new ff(n);if(n.name==="minimum")return new df(n);if(n.name==="reverse")return new vf(n);if(n.name==="replace_first")return new Sf(n);if(n.name==="replace_all")return new Rf(n);if(n.name==="char_length")return new Pf(n);if(n.name==="byte_length")return new Nf(n);if(n.name==="like")return new Of(n);if(n.name==="regex_contains")return new xf(n);if(n.name==="regex_match")return new Ff(n);if(n.name==="string_contains")return new Lf(n);if(n.name==="starts_with")return new kf(n);if(n.name==="ends_with")return new Vf(n);if(n.name==="to_lower")return new Mf(n);if(n.name==="to_upper")return new Uf(n);if(n.name==="trim")return new Gf(n);if(n.name==="string_concat")return new Hf(n);if(n.name==="map_get")return new qf(n);if(n.name==="cosine_distance")return new jf(n);if(n.name==="dot_product")return new Kf(n);if(n.name==="euclidean_distance")return new zf(n);if(n.name==="vector_length")return new Jf(n);if(n.name==="unix_micros_to_timestamp")return new Wf(n);if(n.name==="timestamp_to_unix_micros")return new Yf(n);if(n.name==="unix_millis_to_timestamp")return new Qf(n);if(n.name==="timestamp_to_unix_millis")return new Xf(n);if(n.name==="unix_seconds_to_timestamp")return new $f(n);if(n.name==="timestamp_to_unix_seconds")return new Zf(n);if(n.name==="timestamp_add")return new ed(n);if(n.name==="timestamp_subtract")return new td(n)}throw new Error(`Unknown Expr : ${n}`)}var JB=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Us)return A.newValue({referenceValue:Fo(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return A.newValue({timestampValue:Mc(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return A.newValue({timestampValue:Mc(e.serializer,t.createTime)});let r=t.data.field(this.expr._fieldPath);return r?Pu(r)?A.newValue((function(i,o){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Mc(i.serializer,re.fromTimestamp(Gs(o)))};if(i.serverTimestampBehavior==="previous"){let c=na(o);if(c)return c}return{nullValue:"NULL_VALUE"}})(e,r)):A.newValue(r):A.Ni()}},WB=class{constructor(e){this.expr=e}evaluate(e,t){return A.newValue(this.expr._getValue())}},QB=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.fi.map(s=>ne(s).evaluate(e,t));return r.some(s=>s.Li())?A.Mi():A.newValue({arrayValue:{values:r.map(s=>s.value)}})}};function rt(n){return ln(n)?Number(n.doubleValue):Number(n.integerValue)}function dn(n){return BigInt(n.integerValue)}var Qb=BigInt("0x7fffffffffffffff"),$b=-BigInt("0x8000000000000000"),os=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length>=2,24778);let r=ne(this.expr.params[0]).evaluate(e,t),s=ne(this.expr.params[1]).evaluate(e,t),i=this.Ui(r,s);for(let o of this.expr.params.slice(2)){let c=ne(o).evaluate(e,t);i=this.Ui(i,c)}return i}Ui(e,t){if(e.Li()||t.Li())return A.Mi();if(e.$i()||t.$i())return A.Bi();let r=e.value,s=t.value;if(!ln(r)&&!un(r)||!ln(s)&&!un(s))return A.Mi();if(ln(r)||ln(s)){let i=this.ki(r,s);return i?A.newValue(i):A.Mi()}if(un(r)&&un(s)){let i=this.Qi(r,s);return i===void 0?A.Mi():typeof i=="number"?A.newValue({doubleValue:i}):i<$b||i>Qb?A.Mi():A.newValue({integerValue:`${i}`})}return A.Mi()}};function Mn(n,e){return ke(n)!==ke(e)?"TYPE_MISMATCH":Ze(n)||Ze(e)?"NOT_EQ":vt(n)&&vt(e)?"EQ":vt(n)||vt(e)?"NULL":Ws(n)&&Ws(e)?(function(r,s){if(r.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let o=0;o<(r.values?.length??0);o++){let c=r.values[o],u=s.values[o];switch(Mn(c,u)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:X(44609,{qi:c,Ki:u})}}return i?"NULL":"EQ"})(n.arrayValue,e.arrayValue):eB(n)&&eB(e)||xs(n)&&xs(e)?(function(r,s){let i=r.fields||{},o=s.fields||{};if(Gr(i)!==Gr(o))return"NOT_EQ";let c=!1;for(let u in i)if(i.hasOwnProperty(u)){if(o[u]===void 0)return"NOT_EQ";switch(Mn(i[u],o[u])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":c=!0}}return c?"NULL":"EQ"})(n.mapValue,e.mapValue):(function(r,s){return Vt(r,s,{xe:!1,be:!0,Se:!0})})(n,e)?"EQ":"NOT_EQ"}var $B=class extends os{Qi(e,t){return dn(e)+dn(t)}ki(e,t){return{doubleValue:rt(e)+rt(t)}}},YB=class extends os{constructor(e){super(e),this.expr=e}Qi(e,t){return dn(e)-dn(t)}ki(e,t){return{doubleValue:rt(e)-rt(t)}}},XB=class extends os{constructor(e){super(e),this.expr=e}Qi(e,t){return dn(e)*dn(t)}ki(e,t){return{doubleValue:rt(e)*rt(t)}}},ZB=class extends os{constructor(e){super(e),this.expr=e}Qi(e,t){let r=dn(t);if(r!==BigInt(0))return dn(e)/r}ki(e,t){let r=rt(t);return r===0?{doubleValue:Hs(r)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:rt(e)/r}}},ef=class extends os{constructor(e){super(e),this.expr=e}Qi(e,t){let r=dn(t);if(r!==BigInt(0))return dn(e)%r}ki(e,t){let r=rt(t);if(r!==0)return{doubleValue:rt(e)%r}}},tf=class{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=ne(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(!o.value?.booleanValue)return A.newValue(Xe);break;case"NULL":s=!0;break;default:r=!0}}return r?A.Mi():s?A.Bi():A.newValue(_t)}},hi=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,9634);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BOOLEAN":return A.newValue({booleanValue:!r.value?.booleanValue});case"NULL":return A.Bi();default:return A.Mi()}}},nf=class{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=ne(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(o.value?.booleanValue)return A.newValue(_t);break;case"NULL":s=!0;break;default:r=!0}}return r?A.Mi():s?A.Bi():A.newValue(Xe)}},rf=class n{constructor(e){this.expr=e}evaluate(e,t){let r=!1,s=!1;for(let i of this.expr.params){let o=ne(i).evaluate(e,t);switch(o.type){case"BOOLEAN":r=n.xor(r,!!o.value?.booleanValue);break;case"NULL":s=!0;break;default:return A.Mi()}}return s?A.Bi():A.newValue({booleanValue:r})}static xor(e,t){return(e||t)&&!(e&&t)}},mu=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,55094);let r=!1,s=ne(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":r=!0;break;case"ERROR":case"UNSET":return A.Mi()}let i=ne(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return A.Mi()}if(r)return A.Bi();for(let o of i.value?.arrayValue?.values??[])switch(vt(s.value)&&vt(o)?"EQ":Mn(s.value,o)){case"EQ":return A.newValue(_t);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:X(44608,{value:s.value,candidate:o})}return r?A.Bi():A.newValue(Xe)}},sf=class{constructor(e){this.expr=e}evaluate(e,t){return new hi(new x("not",[new x("equal_any",this.expr.params)])).evaluate(e,t)}},of=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,23322);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"INT":return A.newValue(Xe);case"DOUBLE":return A.newValue({booleanValue:isNaN(rt(r.value))});case"NULL":return A.Bi();default:return A.Mi()}}},af=class{constructor(e){this.expr=e}evaluate(e,t){return Z(this.expr.params.length===1,50406),new hi(new x("not",[new x("is_nan",this.expr.params)])).evaluate(e,t)}},cf=class{constructor(e){this.expr=e}evaluate(e,t){switch(Z(this.expr.params.length===1,23123),ne(this.expr.params[0]).evaluate(e,t).type){case"NULL":return A.newValue(_t);case"UNSET":case"ERROR":return A.Mi();default:return A.newValue(Xe)}}},uf=class{constructor(e){this.expr=e}evaluate(e,t){return Z(this.expr.params.length===1,23167),new hi(new x("not",[new x("is_null",this.expr.params)])).evaluate(e,t)}},lf=class{constructor(e){this.expr=e}evaluate(e,t){return Z(this.expr.params.length===1,5228),ne(this.expr.params[0]).evaluate(e,t).type==="ERROR"?A.newValue(_t):A.newValue(Xe)}},hf=class{constructor(e){this.expr=e}evaluate(e,t){switch(Z(this.expr.params.length===1,6877),ne(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return A.Mi();case"UNSET":return A.newValue(Xe);default:return A.newValue(_t)}}},Bf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===3,11706);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BOOLEAN":return r.value?.booleanValue?ne(this.expr.params[1]).evaluate(e,t):ne(this.expr.params[2]).evaluate(e,t);case"NULL":return ne(this.expr.params[2]).evaluate(e,t);default:return A.Mi()}}},ff=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(i=>ne(i).evaluate(e,t)),s;for(let i of r)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||yt(i.value,s.value)>0?i:s}return s===void 0?A.Bi():s}},df=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(i=>ne(i).evaluate(e,t)),s;for(let i of r)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||yt(i.value,s.value)<0?i:s}return s===void 0?A.Bi():s}},ar=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"ERROR":case"UNSET":return A.Mi()}let s=ne(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return A.Mi()}return this.Wi(r,s)}},pf=class extends ar{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return A.newValue(_t);if(e.$i()||t.$i()||Ze(e.value)||Ze(t.value)||ke(e.value)!==ke(t.value))return A.newValue(Xe);switch(Mn(e.value,t.value)){case"EQ":return A.newValue(_t);case"NOT_EQ":return A.newValue(Xe);case"NULL":return A.Bi();default:X(44615,{left:e,right:t})}}},gf=class extends ar{constructor(e){super(e),this.expr=e}Wi(e,t){switch(Mn(e.value,t.value)){case"EQ":return A.newValue(Xe);case"NOT_EQ":case"TYPE_MISMATCH":return A.newValue(_t);case"NULL":return A.Bi();default:X(44614,{left:e,right:t})}}},mf=class extends ar{constructor(e){super(e),this.expr=e}Wi(e,t){return ke(e.value)!==ke(t.value)||Ze(e.value)||Ze(t.value)?A.newValue(Xe):A.newValue({booleanValue:yt(e.value,t.value)<0})}},Cf=class extends ar{constructor(e){super(e),this.expr=e}Wi(e,t){return ke(e.value)!==ke(t.value)||Ze(e.value)||Ze(t.value)?A.newValue(Xe):Mn(e.value,t.value)==="EQ"?A.newValue(_t):A.newValue({booleanValue:yt(e.value,t.value)<0})}},Ef=class extends ar{constructor(e){super(e),this.expr=e}Wi(e,t){return ke(e.value)!==ke(t.value)||Ze(e.value)||Ze(t.value)?A.newValue(Xe):A.newValue({booleanValue:yt(e.value,t.value)>0})}},_f=class extends ar{constructor(e){super(e),this.expr=e}Wi(e,t){return ke(e.value)!==ke(t.value)||Ze(e.value)||Ze(t.value)?A.newValue(Xe):Mn(e.value,t.value)==="EQ"?A.newValue(_t):A.newValue({booleanValue:yt(e.value,t.value)>0})}},yf=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},wf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,216);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return A.Bi();case"ARRAY":{let s=r.value.arrayValue?.values??[];return A.newValue({arrayValue:{values:[...s].reverse()}})}default:return A.Mi()}}},Df=class{constructor(e){this.expr=e}evaluate(e,t){return Z(this.expr.params.length===2,52884),new mu(new x("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},If=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,1392);let r=!1,s=ne(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return A.Mi()}let i=ne(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return A.Mi()}if(r)return A.Bi();let o=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of o){let l=!1;r=!1;for(let B of c){switch(vt(u)&&vt(B)?"EQ":Mn(u,B)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:X(44613,{value:B,search:u})}if(l)break}if(!l)return A.newValue(Xe)}return A.newValue(_t)}},Tf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,2680);let r=!1,s=ne(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":r=!0;break;default:return A.Mi()}let i=ne(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":r=!0;break;default:return A.Mi()}if(r)return A.Bi();let o=i.value?.arrayValue?.values??[],c=s.value?.arrayValue?.values??[];for(let u of c)for(let l of o)switch(vt(u)&&vt(l)?"EQ":Mn(u,l)){case"EQ":return A.newValue(_t);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":r=!0;break;default:X(60403,{value:u,search:l})}return r?A.Bi():A.newValue(Xe)}},bf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,38605);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return A.Bi();case"ARRAY":return A.newValue({integerValue:`${r.value?.arrayValue?.values?.length??0}`});default:return A.Mi()}}},Af=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},vf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,1508);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return A.Bi();case"BYTES":{let s=r.value?.bytesValue;if(typeof s=="string"){let i=Ie.fromBase64String(s).toUint8Array();return i.reverse(),A.newValue({bytesValue:Ie.fromUint8Array(i).toBase64()})}return A.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=r.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),o=Array.from(i,c=>c.segment).reverse();return A.newValue({stringValue:o.join("")})}default:return A.Mi()}}},Sf=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Rf=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},Pf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,19400);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"NULL":return A.Bi();case"STRING":{let s=(function(o){let c=0;for(let u=0;u<o.length;u++){let l=o.codePointAt(u);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let B=o.codePointAt(u+1);B!==void 0&&B>=56320&&B<=57343?(c+=1,u++):c+=1}else c+=1;else c+=1;else{if(!(l<=1114111))return;c+=1,u++}}return c})(r.value.stringValue);return s===void 0?A.Mi():A.newValue({integerValue:s})}default:return A.Mi()}}},Nf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,8486);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"BYTES":{let s=r.value?.bytesValue;return typeof s=="string"?A.newValue({integerValue:Ie.fromBase64String(s).toUint8Array().length}):A.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(o){let c=0;for(let u=0;u<o.length;u++){let l=o.codePointAt(u);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let B=o.codePointAt(u+1);if(B===void 0||!(B>=56320&&B<=57343))return;c+=4,u++}}else if(l<=127)c+=1;else if(l<=2047)c+=2;else if(l<=65535)c+=3;else{if(!(l<=1114111))return;c+=4,u++}}return c})(r.value?.stringValue);return s===void 0?A.Mi():A.newValue({integerValue:s})}case"NULL":return A.Bi();default:return A.Mi()}}},cr=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let r=!1,s=ne(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":r=!0;break;default:return A.Mi()}let i=ne(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":r=!0;break;default:return A.Mi()}return r?A.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},Of=class extends cr{Gi(e,t){try{let r=(function(o){let c="";for(let u=0;u<o.length;u++){let l=o.charAt(u);switch(l){case"_":c+=".";break;case"%":c+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":c+="\\"+l;break;default:c+=l}}return"^"+c+"$"})(t),s=Pc.compile(r);return A.newValue({booleanValue:s.matches(e)})}catch(r){return kt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${r}`),A.Mi()}}},xf=class extends cr{Gi(e,t){try{let r=Pc.compile(t);return A.newValue({booleanValue:r.test(e)})}catch{return kt(`Invalid regex pattern found in regex_contains: ${t}, returning error`),A.Mi()}}},Ff=class extends cr{Gi(e,t){try{return A.newValue({booleanValue:Pc.compile(t).matches(e)})}catch{return kt(`Invalid regex pattern found in regex_match: ${t}, returning error`),A.Mi()}}},Lf=class extends cr{Gi(e,t){return A.newValue({booleanValue:e.includes(t)})}},kf=class extends cr{Gi(e,t){return A.newValue({booleanValue:e.startsWith(t)})}},Vf=class extends cr{Gi(e,t){return A.newValue({booleanValue:e.endsWith(t)})}},Mf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,29079);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return A.newValue({stringValue:r.value?.stringValue?.toLowerCase()});case"NULL":return A.Bi();default:return A.Mi()}}},Uf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,60487);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return A.newValue({stringValue:r.value?.stringValue?.toUpperCase()});case"NULL":return A.Bi();default:return A.Mi()}}},Gf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,28544);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"STRING":return A.newValue({stringValue:r.value?.stringValue?.trim()});case"NULL":return A.Bi();default:return A.Mi()}}},Hf=class{constructor(e){this.expr=e}evaluate(e,t){let r=this.expr.params.map(o=>ne(o).evaluate(e,t)),s="",i=!1;for(let o of r)switch(o.type){case"STRING":s+=o.value.stringValue;break;case"NULL":i=!0;break;default:return A.Mi()}return i?A.Bi():A.newValue({stringValue:s})}},qf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,4483);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"UNSET":return A.Ni();case"MAP":break;default:return A.Mi()}let s=ne(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return A.Mi();let i=r.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?A.Ni():A.newValue(i)}},jo=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let r=!1,s=ne(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":r=!0;break;default:return A.Mi()}let i=ne(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":r=!0;break;default:return A.Mi()}if(r)return A.Bi();let o=tB(s.value),c=tB(i.value);if(o===void 0||c===void 0||o.values?.length!==c.values?.length)return A.Mi();let u=this.ji(o,c);return u===void 0||isNaN(u)?A.Mi():A.newValue({doubleValue:u})}},jf=class extends jo{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return;let i=0,o=0,c=0;for(let l=0;l<r.length;l++){if(!Ln(r[l])||!Ln(s[l]))return;let B=rt(r[l]),d=rt(s[l]);i+=B*d,o+=B*B,c+=d*d}let u=Math.sqrt(o)*Math.sqrt(c);if(u!==0)return 1-Math.max(-1,Math.min(1,i/u))}},Kf=class extends jo{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return 0;let i=0;for(let o=0;o<r.length;o++){if(!Ln(r[o])||!Ln(s[o]))return;i+=rt(r[o])*rt(s[o])}return i}},zf=class extends jo{ji(e,t){let r=e?.values??[],s=t?.values??[];if(r.length===0)return 0;let i=0;for(let o=0;o<r.length;o++){if(!Ln(r[o])||!Ln(s[o]))return;let c=rt(r[o]),u=rt(s[o]);i+=Math.pow(c-u,2)}return Math.sqrt(i)}},Jf=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,39044);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"VECTOR":{let s=tB(r.value);return A.newValue({integerValue:s?.values?.length??0})}case"NULL":return A.Bi();default:return A.Mi()}}},Ko=BigInt(-62135596800),zo=BigInt(253402300799),Cu=BigInt(1e3),rr=BigInt(1e6),Yb=Ko*Cu,Xb=zo*Cu+BigInt(999),Zb=Ko*rr,eA=zo*rr+BigInt(999999);function Zd(n){return n>=Zb&&n<=eA}function Q_(n){return n>=Ko&&n<=zo}function Jo(n,e){let t=BigInt(n);return!(t<Ko||t>zo)&&!(e<0||e>=1e9)&&(t!==Ko||e===0)&&!(t===zo&&e>999999999)}function $_(n,e){return e<0?{seconds:n-1,nanos:e+1e9}:{seconds:n,nanos:e}}function ep(n){return BigInt(n.seconds)*rr+BigInt(Math.trunc(n.nanoseconds/1e3))}var Wo=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"INT":return this.toTimestamp(BigInt(r.value.integerValue));case"NULL":return A.Bi();default:return A.Mi()}}},Wf=class extends Wo{toTimestamp(e){if(!Zd(e))return A.Mi();let t=Number(e/rr),r=Number(e%rr*BigInt(1e3)),s=$_(t,r);return t=s.seconds,r=s.nanos,Jo(t,r)?A.newValue({timestampValue:{seconds:t,nanos:r}}):A.Mi()}},Qf=class extends Wo{toTimestamp(e){if(!(function(o){return o>=Yb&&o<=Xb})(e))return A.Mi();let t=Number(e/Cu),r=Number(e%Cu*BigInt(1e6)),s=$_(t,r);return t=s.seconds,r=s.nanos,Jo(t,r)?A.newValue({timestampValue:{seconds:t,nanos:r}}):A.Mi()}},$f=class extends Wo{toTimestamp(e){if(!Q_(e))return A.Mi();let t=Number(e);return A.newValue({timestampValue:{seconds:t,nanos:0}})}},Qo=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let r=ne(this.expr.params[0]).evaluate(e,t);switch(r.type){case"TIMESTAMP":break;case"NULL":return A.Bi();default:return A.Mi()}let s=Jd(r.value.timestampValue);return Jo(s.seconds,s.nanoseconds)?this.zi(s):A.Mi()}},Yf=class extends Qo{zi(e){let t=ep(e);return Zd(t)?A.newValue({integerValue:`${t.toString()}`}):A.Mi()}},Xf=class extends Qo{zi(e){let t=ep(e),r=t/BigInt(1e3),s=t%BigInt(1e3);return r>BigInt(0)||s===BigInt(0)?A.newValue({integerValue:r.toString()}):A.newValue({integerValue:(r-BigInt(1)).toString()})}},Zf=class extends Qo{zi(e){let t=BigInt(e.seconds);return Q_(t)?A.newValue({integerValue:t.toString()}):A.Mi()}},Eu=class{constructor(e){this.expr=e}evaluate(e,t){Z(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let r=!1,s=ne(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":r=!0;break;default:return A.Mi()}let i=ne(this.expr.params[1]).evaluate(e,t),o;switch(i.type){case"STRING":if(o=(function($){switch($){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),o===void 0)return A.Mi();break;case"NULL":r=!0;break;default:return A.Mi()}let c=ne(this.expr.params[2]).evaluate(e,t);switch(c.type){case"INT":break;case"NULL":r=!0;break;default:return A.Mi()}if(r)return A.Bi();let u=BigInt(c.value.integerValue),l;try{switch(o){case"microsecond":l=u;break;case"millisecond":l=u*BigInt(1e3);break;case"second":l=u*BigInt(1e6);break;case"minute":l=u*BigInt(6e7);break;case"hour":l=u*BigInt(36e8);break;case"day":l=u*BigInt(864e8);break;default:return A.Mi()}if(o!=="microsecond"&&u!==BigInt(0)&&l/u!==BigInt(this.Hi(o)))return A.Mi()}catch(q){return kt(`Error during timestamp arithmetic: ${q}`),A.Mi()}let B=Jd(s.value.timestampValue);if(!Jo(B.seconds,B.nanoseconds))return A.Mi();let d=ep(B),E=this.Ji(d,l);if(!Zd(E))return A.Mi();let T=Number(E/rr),g=E%rr,P=Number((g<0?g+rr:g)*BigInt(1e3)),k=g<0?T-1:T;return Jo(k,P)?A.newValue({timestampValue:{seconds:k,nanos:P}}):A.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},ed=class extends Eu{Ji(e,t){return e+t}},td=class extends Eu{Ji(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $o(n){if((n=W_(n))instanceof ss)return`fld(${n.fieldName})`;if(n instanceof ci)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof nt?`ref(${t.path})`:t instanceof Pt?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(n.value)})`;if(n instanceof x)return`fn(${n.name},[${n.params.map($o).join(",")}])`;if(n.expressionType==="ListOfExpressions")return`list([${n.fi.map($o).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(n,null,2)}`)}function tA(n){if(n instanceof fu)return`${n._name}(${Fc(n.fields)})`;if(n instanceof du){let e=`${n._name}(${Fc(n.accumulators)})`;return n.groups.size>0&&(e+=`grouping(${Fc(n.groups)})`),e}if(n instanceof pu)return`${n._name}(${Fc(n.groups)})`;if(n instanceof ui)return`${n._name}(${n.gi})`;if(n instanceof li)return`${n._name}(${n.collectionId})`;if(n instanceof Uo)return`${n._name}()`;if(n instanceof Go)return`${n._name}(${n.yi.sort()})`;if(n instanceof Ho)return`${n._name}(${$o(n.condition)})`;if(n instanceof is)return`${n._name}(${n.limit})`;if(n instanceof qo)return`${n._name}(${(function(t){return t.map(r=>`${$o(r.expr)}${r.direction}`).join(",")})(n.orderings)})`;throw new Error(`Unrecognized stage ${n._name}`)}function Fc(n){return`${Array.from(n.entries()).sort().map(([e,t])=>`${e}=${$o(t)}`).join(",")}`}function Pn(n){return n.stages.map(e=>tA(e)).join("|")}function Y_(n,e){return Pn(n)===Pn(e)}function Ue(n){return n instanceof at}function NE(n){return Ue(n)?Pn(n):Eo(n)}function X_(n){return Ue(n)?Pn(n):(function(t){return`${E_(Bn(t))}|lt:${t.limitType}`})(n)}function Hu(n,e){return n instanceof at&&e instanceof at?Y_(n,e):!(n instanceof at&&!(e instanceof at)||!(n instanceof at)&&e instanceof at)&&tb(n,e)}function Z_(n){return Fr(n)?Pn(n):E_(n)}function ey(n,e){return n instanceof at&&e instanceof at?Y_(n,e):!(n instanceof at&&!(e instanceof at)||!(n instanceof at)&&e instanceof at)&&__(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nd=class{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&z0(i,e,r[s])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Co(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Co(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=T_();return this.mutations.forEach(s=>{let i=e.get(s.key),o=i.overlayedDocument,c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;let u=B_(o,c);u!==null&&r.set(s.key,u),o.isValidDocument()||o.convertToNoDocument(re.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),he())}isEqual(e){return this.batchId===e.batchId&&Ms(this.mutations,e.mutations,(t,r)=>fE(t,r))&&Ms(this.baseMutations,e.baseMutations,(t,r)=>fE(t,r))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ty="";function nA(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=OE(e)),e=rA(n.get(t),e);return OE(e)}function rA(n,e){let t=e,r=n.length;for(let s=0;s<r;s++){let i=n.charAt(s);switch(i){case"\0":t+="";break;case ty:t+="";break;default:t+=i}}return t}function OE(n){return n+ty+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sA="remoteDocuments",ny="owner";var ry="mutationQueues";var sy="mutations";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iy="documentMutations",iA="remoteDocumentsV14";var oy="remoteDocumentGlobal";var ay="targets";var cy="targetDocuments";var uy="targetGlobal",ly="collectionParents";var hy="clientMetadata";var By="bundles";var fy="namedQueries";var oA="indexConfiguration";var aA="indexState";var cA="indexEntries";var dy="documentOverlays";var uA="globals";var lA=[ry,sy,iy,sA,ay,ny,uy,cy,hy,oy,ly,By,fy],KR=[...lA,dy],hA=[ry,sy,iy,iA,ay,ny,uy,cy,hy,oy,ly,By,fy,dy],BA=hA,fA=[...BA,oA,aA,cA];var zR=[...fA,uA];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rd=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bi=class n{constructor(e,t,r,s,i=re.min(),o=re.min(),c=Ie.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sd=class{constructor(e){this.es=e}};function dA(n){let e=yb({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Wc(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _u=class{constructor(){}Ps(e,t){this.Is(e,t),t.Rs()}Is(e,t){if("nullValue"in e)this.As(t,5);else if("booleanValue"in e)this.As(t,10),t.Vs(e.booleanValue?1:0);else if("integerValue"in e)this.As(t,15),t.Vs(ye(e.integerValue));else if("doubleValue"in e){let r=ye(e.doubleValue);this.ds(r,t)}else if("timestampValue"in e)this.fs(e.timestampValue,t);else if("stringValue"in e)this.ps(e.stringValue,t),this.gs(t);else if("bytesValue"in e)this.As(t,30),t.ys(zt(e.bytesValue)),this.gs(t);else if("referenceValue"in e)this.ws(e.referenceValue,t);else if("geoPointValue"in e)this.bs(e.geoPointValue,t);else if("mapValue"in e){let r=c_(e);if(r===ue.pe)this.As(t,Number.MAX_SAFE_INTEGER);else if(r===ue.ge)this.Ss(e.mapValue,t);else if(r===ue.me)this.As(t,999);else if(r===ue.fe)this.As(t,7);else if(r===ue.de){let s=e.mapValue?.fields,i=s?.[Ks],o=i?.bytesValue,c=zt(o).toUint8Array();if(c[0]===0){let u=c.slice(1);this.As(t,30),t.ys(Ie.fromUint8Array(u)),this.gs(t)}else this.xs(e.mapValue,t)}else if(r===ue.Pe)this.vs(e.mapValue,t);else if(r===ue.Ve)this.Ds(e.mapValue,t);else if(r===ue.Ie)this.Cs(e.mapValue,t);else if(r===ue.Re)this.Fs(e.mapValue,t);else if(r===ue.Ae){let s=parseFloat(e.mapValue.fields[Fn].stringValue);this.ds(s,t)}else this.Os(e.mapValue,t),this.gs(t)}else"arrayValue"in e?(this.Ms(e.arrayValue,t),this.gs(t)):X(19022,{Ns:e})}ps(e,t){this.As(t,25),this.Bs(e,t)}Bs(e,t){t.Ls(e)}ds(e,t){isNaN(e)?this.As(t,13):(this.As(t,15),Hs(e)?t.Vs(0):t.Vs(e))}Fs(e,t){this.As(t,15),t.Vs(ye(e.fields[lr].integerValue))}fs(e,t){this.As(t,20),typeof e=="string"&&(e=xn(e)),t.Ls(`${e.seconds||""}`),t.Vs(e.nanos||0)}bs(e,t){this.As(t,45),t.Vs(e.latitude||0),t.Vs(e.longitude||0)}Os(e,t){let r=e.fields||{};this.As(t,55);for(let s of Object.keys(r))this.ps(s,t),this.Is(r[s],t)}Ss(e,t){let r=e.fields||{};this.As(t,53);let s=Hr,i=r[s].arrayValue?.values?.length||0;this.As(t,15),t.Vs(ye(i)),this.ps(s,t),this.Is(r[s],t)}Ms(e,t){let r=e.values||[];this.As(t,50);for(let s of r)this.Is(s,t)}ws(e,t){this.As(t,37);let r=e.split("/").filter(s=>s.length>0);ee.fromSegments(r.slice(5)).path.forEach(s=>{this.As(t,60),this.Bs(s,t)})}As(e,t){e.Vs(t)}gs(e){e.Vs(2)}Ds(e,t){this.As(t,22);let r=e.fields||{};r&&this.Os(r[bn].mapValue,t)}Cs(e,t){this.As(t,43);let r=e.fields||{},s=r[qr]?.stringValue||"";t.ys(zt(s))}xs(e,t){this.As(t,31);let r=e.fields||{},s=r[Ks]?.bytesValue||"";t.ys(zt(s)),this.gs(t)}vs(e,t){this.As(t,47);let r=e.fields||{},s=r[cn]?.mapValue?.fields||{};s&&(t.Ls(s[qs]?.stringValue||""),t.Ls(s[js]?.stringValue||"")),this.gs(t)}};_u.$s=new _u;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var id=class{constructor(){this.f_=new od}addToCollectionParentIndex(e,t){return this.f_.add(t),U.resolve()}getCollectionParents(e,t){return U.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return U.resolve()}deleteFieldIndex(e,t){return U.resolve()}deleteAllFieldIndexes(e){return U.resolve()}createTargetIndexes(e,t){return U.resolve()}getDocumentsMatchingTarget(e,t){return U.resolve(null)}getIndexType(e,t){return U.resolve(0)}getFieldIndexes(e,t){return U.resolve([])}getNextCollectionGroupToUpdate(e){return U.resolve(null)}getMinOffset(e,t){return U.resolve(Yr.min())}getMinOffsetFromCollectionGroup(e,t){return U.resolve(Yr.min())}updateCollectionGroup(e,t,r){return U.resolve()}updateIndexEntries(e,t){return U.resolve()}},od=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new Ge(me.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){let t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Ge(me.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var JR=new Uint8Array(0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var as=class n{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new n(0)}static j_(){return new n(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
function py(n,e){let t=e;for(let r of n.stages)t=gA({serializer:n.serializer,serverTimestampBehavior:n.listenOptions?.serverTimestampBehavior},r,t);return t}function qu(n,e){return py(n,[e]).length>0}function pA(n,e){return Ue(n)?qu(n,e):Lu(n,e)}function gA(n,e,t){if(e instanceof ui)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&`/${c.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof Ho)return(function(s,i,o){return o.filter(c=>{let u=Do(ne(i.condition).evaluate(s,c));return u!==void 0&&Vt(u,_t)})})(n,e,t);if(e instanceof li)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&c.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof Uo)return(function(s,i,o){return o.filter(c=>c.isFoundDocument())})(0,0,t);if(e instanceof Go)return(function(s,i,o){return o.filter(c=>c.isFoundDocument()&&i.wi.has(c.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof is)return(function(s,i,o){return o.slice(0,i.limit)})(0,e,t);if(e instanceof qo)return(function(s,i,o){let c=i.orderings.map(u=>({no:ne(u.expr),direction:u.direction}));return[...o].sort((u,l)=>{for(let{no:B,direction:d}of c){let E=Do(B.evaluate(s,u)),T=Do(B.evaluate(s,l)),g=yt(E??zs,T??zs);if(g!==0)return d==="ascending"?g:-g}return 0})})(n,e,t);throw new Error(`Unknown stage: ${e._name}`)}function ad(n){let e=(function(r){for(let s=r.stages.length-1;s>=0;s--){let i=r.stages[s];if(i instanceof qo)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(n);return(t,r)=>{for(let s of e){let i=Do(ne(s.expr).evaluate({serializer:n.serializer},t)),o=Do(ne(s.expr).evaluate({serializer:n.serializer},r)),c=yt(i||zs,o||zs);if(c!==0)return s.direction==="ascending"?c:-c}return 0}}function Wh(n){for(let e=n.stages.length-1;e>=0;e--){let t=n.stages[e];if(t instanceof is)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cd=class{constructor(){this.changes=new Vn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Nt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?U.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ud=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ld=class{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(r!==null&&Co(r.mutation,s,Kt.empty(),De.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,he()).next(()=>r))}getLocalViewOfDocuments(e,t,r=he()){let s=tr();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,r).next(i=>{let o=Ss();return i.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){let r=tr();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,he()))}populateOverlays(e,t,r){let s=[];return r.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,s){let i=St(),o=_o(),c=(function(){return _o()})();return t.forEach((u,l)=>{let B=r.get(l.key);s.has(l.key)&&(B===void 0||B.mutation instanceof kn)?i=i.insert(l.key,l):B!==void 0?(o.set(l.key,B.mutation.getFieldMask()),Co(B.mutation,l,B.mutation.getFieldMask(),De.now())):o.set(l.key,Kt.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((l,B)=>o.set(l,B)),t.forEach((l,B)=>c.set(l,new ud(B,o.get(l)??null))),c))}recalculateAndSaveOverlays(e,t){let r=_o(),s=new ve((o,c)=>o-c),i=he();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(let c of o)c.keys().forEach(u=>{let l=t.get(u);if(l===null)return;let B=r.get(u)||Kt.empty();B=c.applyToLocalView(l,B),r.set(u,B);let d=(s.get(c.batchId)||he()).add(u);s=s.insert(c.batchId,d)})}).next(()=>{let o=[],c=s.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),l=u.key,B=u.value,d=T_();B.forEach(E=>{if(!i.has(E)){let T=B_(t.get(E),r.get(E));T!==null&&d.set(E,T),i=i.add(E)}}),o.push(this.documentOverlayCache.saveOverlays(e,l,d))}return U.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,s){return Ue(t)?this.getDocumentsMatchingPipeline(e,t,r,s):Z0(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):w_(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next(i=>{let o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):U.resolve(tr()),c=No,u=i;return o.next(l=>U.forEach(l,(B,d)=>(c<d.largestBatchId&&(c=d.largestBatchId),i.get(B)?U.resolve():this.remoteDocumentCache.getEntry(e,B).next(E=>{u=u.insert(B,E)}))).next(()=>this.populateOverlays(e,l,i)).next(()=>this.computeViews(e,u,l,he())).next(B=>({batchId:c,changes:ib(B)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ee(t)).next(r=>{let s=Ss();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){let i=t.collectionGroup,o=Ss();return this.indexManager.getCollectionParents(e,i).next(c=>U.forEach(c,u=>{let l=(function(d,E){return new ei(E,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,r,s).next(B=>{B.forEach((d,E)=>{o=o.insert(d,E)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s))).next(o=>this.retrieveMatchingLocalDocuments(i,o,c=>Lu(t,c)))}getDocumentsMatchingPipeline(e,t,r,s){if(nr(t)==="collection_group"){let i=Xd(t),o=Ss();return this.indexManager.getCollectionParents(e,i).next(c=>U.forEach(c,u=>{let l=(function(d,E){let T=d.stages.map(g=>g instanceof li?new ui(E.canonicalString(),{}):g);return new at(d.serializer,T)})(t,u.child(i));return this.getDocumentsMatchingPipeline(e,l,r,s).next(B=>{B.forEach((d,E)=>{o=o.insert(d,E)})})}).next(()=>o))}{let i;return this.getOverlaysForPipeline(e,t,r.largestBatchId).next(o=>{switch(i=o,nr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s);case"documents":let c=he();for(let u of zB(t))c=c.add(ee.fromPath(u));return this.remoteDocumentCache.getEntries(e,c);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new z("invalid-argument",`Invalid pipeline source to execute offline: ${Pn(t)}`)}}).next(o=>this.retrieveMatchingLocalDocuments(i,o,c=>qu(t,c)))}}retrieveMatchingLocalDocuments(e,t,r){e.forEach((i,o)=>{let c=o.getKey();t.get(c)===null&&(t=t.insert(c,Nt.newInvalidDocument(c)))});let s=Ss();return t.forEach((i,o)=>{let c=e.get(i);c!==void 0&&Co(c.mutation,o,Kt.empty(),De.now()),r(o)&&(s=s.insert(i,o))}),s}getOverlaysForPipeline(e,t,r){switch(nr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,me.fromString(Gu(t)),r);case"collection_group":throw new z("invalid-argument",`Unexpected collection group pipeline: ${Pn(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,zB(t).map(s=>ee.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,r);default:throw new z("invalid-argument",`Failed to get overlays for pipeline: ${Pn(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hd=class{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return U.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:vn(s.createTime)}})(t)),U.resolve()}getNamedQuery(e,t){return U.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:dA(s.bundledQuery),readTime:vn(s.readTime)}})(t)),U.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bd=class{constructor(){this.overlays=new ve(ee.comparator),this.ho=new Map}getOverlay(e,t){return U.resolve(this.overlays.get(t))}getOverlays(e,t){let r=tr();return U.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}getAllOverlays(e,t){let r=tr();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&r.set(s,i)}),U.resolve(r)}saveOverlays(e,t,r){return r.forEach((s,i)=>{this.hs(e,t,i)}),U.resolve()}removeOverlaysForBatchId(e,t,r){let s=this.ho.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(r)),U.resolve()}getOverlaysForCollection(e,t,r){let s=tr(),i=t.length+1,o=new ee(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let u=c.getNext().value,l=u.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&u.largestBatchId>r&&s.set(u.getKey(),u)}return U.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new ve((l,B)=>l-B),o=this.overlays.getIterator();for(;o.hasNext();){let l=o.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>r){let B=i.get(l.largestBatchId);B===null&&(B=tr(),i=i.insert(l.largestBatchId,B)),B.set(l.getKey(),l)}}let c=tr(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((l,B)=>c.set(l,B)),!(c.size()>=s)););return U.resolve(c)}hs(e,t,r){let s=this.overlays.get(r.key);if(s!==null){let o=this.ho.get(s.largestBatchId).delete(r.key);this.ho.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new rd(t,r));let i=this.ho.get(t);i===void 0&&(i=he(),this.ho.set(t,i)),this.ho.set(t,i.add(r.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fd=class{constructor(){this.sessionToken=Ie.EMPTY_BYTE_STRING}getSessionToken(e){return U.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,U.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yo=class{constructor(){this.To=new Ge(Fe.Po),this.Io=new Ge(Fe.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){let r=new Fe(e,t);this.To=this.To.add(r),this.Io=this.Io.add(r)}Ao(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vo(new Fe(e,t))}fo(e,t){e.forEach(r=>this.removeReference(r,t))}mo(e){let t=new ee(new me([])),r=new Fe(t,e),s=new Fe(t,e+1),i=[];return this.Io.forEachInRange([r,s],o=>{this.Vo(o),i.push(o.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){let t=new ee(new me([])),r=new Fe(t,e),s=new Fe(t,e+1),i=he();return this.Io.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){let t=new Fe(e,0),r=this.To.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Fe=class{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return ee.comparator(e.key,t.key)||ce(e.wo,t.wo)}static Ro(e,t){return ce(e.wo,t.wo)||ee.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dd=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Ge(Fe.Po)}checkEmpty(e){return U.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new nd(i,t,r,s);this.mutationQueue.push(o);for(let c of s)this.bo=this.bo.add(new Fe(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return U.resolve(o)}lookupMutationBatch(e,t){return U.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,s=this.xo(r),i=s<0?0:s;return U.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return U.resolve(this.mutationQueue.length===0?M0:this.ss-1)}getAllMutationBatches(e){return U.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Fe(t,0),s=new Fe(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([r,s],o=>{let c=this.So(o.wo);i.push(c)}),U.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Ge(ce);return t.forEach(s=>{let i=new Fe(s,0),o=new Fe(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,o],c=>{r=r.add(c.wo)})}),U.resolve(this.vo(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,s=r.length+1,i=r;ee.isDocumentKey(i)||(i=i.child(""));let o=new Fe(new ee(i),0),c=new Ge(ce);return this.bo.forEachWhile(u=>{let l=u.key.path;return!!r.isPrefixOf(l)&&(l.length===s&&(c=c.add(u.wo)),!0)},o),U.resolve(this.vo(c))}vo(e){let t=[];return e.forEach(r=>{let s=this.So(r);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){Z(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.bo;return U.forEach(t.mutations,s=>{let i=new Fe(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=r})}cs(e){}containsKey(e,t){let r=new Fe(t,0),s=this.bo.firstAfterOrEqual(r);return U.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,U.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){let t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pd=class{constructor(e){this.Co=e,this.docs=(function(){return new ve(ee.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.Co(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return U.resolve(r?r.document.mutableCopy():Nt.newInvalidDocument(t))}getEntries(e,t){let r=St();return t.forEach(s=>{let i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():Nt.newInvalidDocument(s))}),U.resolve(r)}getAllEntries(e){let t=St();return this.docs.forEach((r,s)=>{t=t.insert(r,s.document)}),U.resolve(t)}getDocumentsMatchingQuery(e,t,r,s){let i,o;Ue(t)?(i=me.fromString(Gu(t)),o=B=>qu(t,B)):(i=t.path,o=B=>Lu(t,B));let c=St(),u=new ee(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(u);for(;l.hasNext();){let{key:B,value:{document:d}}=l.getNext();if(!i.isPrefixOf(B.path))break;B.path.length>i.length+1||Y0($0(d),r)<=0||(s.has(d.key)||o(d))&&(c=c.insert(d.key,d.mutableCopy()))}return U.resolve(c)}getAllFromCollectionGroup(e,t,r,s){X(9500)}Fo(e,t){return U.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new gd(this)}getSize(e){return U.resolve(this.size)}},gd=class extends cd{constructor(e){super(),this.uo=e}applyChanges(e){let t=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(r)}),U.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var md=class{constructor(e){this.persistence=e,this.Oo=new Vn(t=>Z_(t),ey),this.lastRemoteSnapshotVersion=re.min(),this.highestTargetId=0,this.Mo=0,this.No=new Yo,this.targetCount=0,this.Bo=as.G_()}forEachTarget(e,t){return this.Oo.forEach((r,s)=>t(s)),U.resolve()}getLastRemoteSnapshotVersion(e){return U.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return U.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),U.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Mo&&(this.Mo=t),U.resolve()}J_(e){this.Oo.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.Bo=new as(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,U.resolve()}updateTargetData(e,t){return this.J_(t),U.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,U.resolve()}removeTargets(e,t,r){let s=0,i=[];return this.Oo.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Oo.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),U.waitFor(i).next(()=>s)}getTargetCount(e){return U.resolve(this.targetCount)}getTargetData(e,t){let r=this.Oo.get(t)||null;return U.resolve(r)}addMatchingKeys(e,t,r){return this.No.Ao(t,r),U.resolve()}removeMatchingKeys(e,t,r){this.No.fo(t,r);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),U.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),U.resolve()}getMatchingKeysForTargetId(e,t){let r=this.No.yo(t);return U.resolve(r)}containsKey(e,t){return U.resolve(this.No.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yu=class{constructor(e,t){this.Lo={},this.overlays={},this.$o=new ii(0),this.Uo=!1,this.Uo=!0,this.ko=new fd,this.referenceDelegate=e(this),this.Qo=new md(this),this.indexManager=new id,this.remoteDocumentCache=(function(s){return new pd(s)})(r=>this.referenceDelegate.qo(r)),this.serializer=new sd(t),this.Ko=new hd(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Bd,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.Lo[e.toKey()];return r||(r=new dd(t,this.referenceDelegate),this.Lo[e.toKey()]=r),r}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,r){J("MemoryPersistence","Starting transaction:",e);let s=new Cd(this.$o.next());return this.referenceDelegate.Wo(),r(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return U.or(Object.values(this.Lo).map(r=>()=>r.containsKey(e,t)))}},Cd=class extends RB{constructor(e){super(),this.currentSequenceNumber=e}},Ed=class n{constructor(e){this.persistence=e,this.zo=new Yo,this.Ho=null}static Jo(e){return new n(e)}get Yo(){if(this.Ho)return this.Ho;throw X(60996)}addReference(e,t,r){return this.zo.addReference(r,t),this.Yo.delete(r.toString()),U.resolve()}removeReference(e,t,r){return this.zo.removeReference(r,t),this.Yo.add(r.toString()),U.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),U.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>r.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return U.forEach(this.Yo,r=>{let s=ee.fromPath(r);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,re.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(r=>{r?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return U.or([()=>U.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}},wu=class n{constructor(e,t){this.persistence=e,this.Xo=new Vn(r=>nA(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=Lb(this,t)}static Jo(e,t){return new n(e,t)}Wo(){}Go(e){return U.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){let t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>t.next(s=>r+s))}Z_(e){let t=0;return this.Ri(e,r=>{t++}).next(()=>t)}Ri(e,t){return U.forEach(this.Xo,(r,s)=>this.eo(e,r,s).next(i=>i?U.resolve():t(s)))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,o=>this.eo(e,o,t).next(c=>{c||(r++,i.removeEntry(o,re.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),U.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.Xo.set(r,e.currentSequenceNumber),U.resolve()}removeReference(e,t,r){return this.Xo.set(r,e.currentSequenceNumber),U.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),U.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=jc(e.data.value)),t}eo(e,t,r){return U.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.Xo.get(t);return U.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _d=class n{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.Ua=r,this.ka=s}static Qa(e,t){let r=he(),s=he();for(let i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new n(e,t.fromCache,r,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mA(n,e){return ee.comparator(n.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yd=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wd=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return Vg()?8:xb(Ke())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,r,s){let i={result:null};return this.za(e,t).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Ha(e,t,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;let o=new yd;return this.Ja(e,t,o).next(c=>{if(i.result=c,this.Ka)return this.Ya(e,t,o,c.size)})}).next(()=>i.result)}Ya(e,t,r,s){return Ue(t)?U.resolve():r.documentReadCount<this.Wa?(As()<=ae.DEBUG&&J("QueryEngine","SDK will not create cache indexes for query:",Eo(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),U.resolve()):(As()<=ae.DEBUG&&J("QueryEngine","Query:",Eo(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Ga*s?(As()<=ae.DEBUG&&J("QueryEngine","The SDK decides to create cache indexes for query:",Eo(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Bn(t))):U.resolve())}za(e,t){if(Ue(t))return U.resolve(null);let r=t;if(EE(r))return U.resolve(null);let s=Bn(r);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(r.limit!==null&&i===1&&(r=Wc(r,null,"F"),s=Bn(r)),this.indexManager.getDocumentsMatchingTarget(e,s).next(o=>{let c=he(...o);return this.ja.getDocuments(e,c).next(u=>this.indexManager.getMinOffset(e,s).next(l=>{let B=this.Za(r,u);return this.Xa(r,B,c,l.readTime)?this.za(e,Wc(r,null,"F")):this.eu(e,B,r,l)}))})))}Ha(e,t,r,s){return(Ue(t)?(function(o){for(let c of o.stages){if(c instanceof is||c instanceof gu)return!1;if(c instanceof Ho){if(c.condition instanceof lu&&c.condition._expr.name==="exists"&&c.condition._expr.params[0]instanceof ss&&c.condition._expr.params[0].fieldName===Us)continue;return!1}}return!0})(t):EE(t))||s.isEqual(re.min())?U.resolve(null):this.ja.getDocuments(e,r).next(i=>{let o=this.Za(t,i);return this.Xa(t,o,r,s)?U.resolve(null):(As()<=ae.DEBUG&&J("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),NE(t)),this.eu(e,o,t,Q0(s,No)).next(c=>c))})}Za(e,t){let r,s;return Ue(e)?(r=new Ge(mA),s=i=>qu(e,i)):(r=new Ge(zd(e)),s=i=>Lu(e,i)),t.forEach((i,o)=>{s(o)&&(r=r.add(o))}),r}Xa(e,t,r,s){if(Ue(e))return(function(c){return c.stages.some(u=>u instanceof is||u instanceof gu)})(e);if(e.limit===null)return!1;if(r.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,r){return As()<=ae.DEBUG&&J("QueryEngine","Using full collection scan to execute query:",NE(t)),this.ja.getDocumentsMatchingQuery(e,t,Yr.min(),r)}eu(e,t,r,s){return this.ja.getDocumentsMatchingQuery(e,r,s).next(i=>(t.forEach(o=>{i=i.insert(o.key,o)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tp="LocalStore",CA=3e8,Dd=class{constructor(e,t,r,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new ve(ce),this.ru=new Vn(i=>Z_(i),ey),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(r)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new ld(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}};function EA(n,e,t,r){return new Dd(n,e,t,r)}async function gy(n,e){let t=le(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(r))).next(i=>{let o=[],c=[],u=he();for(let l of s){o.push(l.batchId);for(let B of l.mutations)u=u.add(B.key)}for(let l of i){c.push(l.batchId);for(let B of l.mutations)u=u.add(B.key)}return t.localDocuments.getDocuments(r,u).next(l=>({ou:l,removedBatchIds:o,addedBatchIds:c}))})})}function my(n){let e=le(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function _A(n,e){let t=le(n),r=e.snapshotVersion,s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let o=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;let c=[];e.targetChanges.forEach((B,d)=>{let E=s.get(d);if(!E)return;c.push(t.Qo.removeMatchingKeys(i,B.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,B.addedDocuments,d)));let T=E.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?T=T.withResumeToken(Ie.EMPTY_BYTE_STRING,re.min()).withLastLimboFreeSnapshotVersion(re.min()):B.resumeToken.approximateByteSize()>0&&(T=T.withResumeToken(B.resumeToken,r)),s=s.insert(d,T),(function(P,k,q){return P.resumeToken.approximateByteSize()===0||k.snapshotVersion.toMicroseconds()-P.snapshotVersion.toMicroseconds()>=CA?!0:q.addedDocuments.size+q.modifiedDocuments.size+q.removedDocuments.size>0})(E,T,B)&&c.push(t.Qo.updateTargetData(i,T))});let u=St(),l=he();if(e.documentUpdates.forEach(B=>{e.resolvedLimboDocuments.has(B)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,B))}),c.push(yA(i,o,e.documentUpdates).next(B=>{u=B.au,l=B.uu})),!r.isEqual(re.min())){let B=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(B)}return U.waitFor(c).next(()=>o.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,u,l)).next(()=>u)}).then(i=>(t.nu=s,i))}function yA(n,e,t){let r=he(),s=he();return t.forEach(i=>r=r.add(i)),e.getEntries(n,r).next(i=>{let o=St();return t.forEach((c,u)=>{let l=i.get(c);u.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(re.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!l.isValidDocument()||u.version.compareTo(l.version)>0||u.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):J(tp,"Ignoring outdated watch update for ",c,". Current version:",l.version," Watch version:",u.version)}),{au:o,uu:s}})}function wA(n,e){let t=le(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return t.Qo.getTargetData(r,e).next(i=>i?(s=i,U.resolve(s)):t.Qo.allocateTargetId(r).next(o=>(s=new Bi(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Qo.addTargetData(r,s).next(()=>s))))}).then(r=>{let s=t.nu.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(r.targetId,r),t.ru.set(e,r.targetId)),r})}async function Id(n,e,t){let r=le(n),s=r.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Ci(o))throw o;J(tp,`Failed to update sequence numbers for target ${e}: ${o}`)}r.nu=r.nu.remove(e),r.ru.delete(s.target)}function xE(n,e,t){let r=le(n),s=re.min(),i=he();return r.persistence.runTransaction("Execute query","readwrite",o=>(function(u,l,B){let d=le(u),E=d.ru.get(B);return E!==void 0?U.resolve(d.nu.get(E)):d.Qo.getTargetData(l,B)})(r,o,Ue(e)?e:Bn(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Qo.getMatchingKeysForTargetId(o,c.targetId).next(u=>{i=u})}).next(()=>r.tu.getDocumentsMatchingQuery(o,e,t?s:re.min(),t?i:he())).next(c=>(DA(r,c),{documents:c,cu:i})))}function DA(n,e){e.forEach((t,r)=>{let s=r.key.getCollectionGroup(),i=n.iu.get(s)||re.min();r.readTime.compareTo(i)>0&&n.iu.set(s,r.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Td=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(On(t),this.Au=!1):J("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Un="RemoteStore",bd=class{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new as(1e3),this.xu=new as(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(o=>{r.enqueueAndForget(async()=>{aa(this)&&(J(Un,"Restarting streams for network reachability change."),await(async function(u){let l=le(u);l.vu.add(4),await oa(l),l.Fu.set("Unknown"),l.vu.delete(4),await ju(l)})(this))})}),this.Fu=new Td(r,s)}};async function ju(n){if(aa(n))for(let e of n.Du)await e(!0)}async function oa(n){for(let e of n.Du)await e(!1)}function Ad(n,e){return n.wu.get(e)||void 0}function Cy(n,e){let t=le(n),r=Ad(t,e.targetId);if(r!==void 0&&t.yu.has(r))return;let s=(function(c,u){let l=Ad(c,u);l!==void 0&&c.bu.delete(l);let B=(function(E,T){return T%2!=0?E.xu.next():E.Su.next()})(c,u);return c.wu.set(u,B),c.bu.set(B,u),B})(t,e.targetId);J(Un,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Bi(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),ip(t)?sp(t):Ei(t).cr()&&rp(t,i)}function np(n,e){let t=le(n),r=Ei(t),s=Ad(t,e);J(Un,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),r.cr()&&Ey(t,s),t.yu.size===0&&(r.cr()?r.hr():aa(t)&&t.Fu.set("Unknown"))}function rp(n,e){if(n.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(re.min())>0){let t=n.bu.get(e.targetId);if(t===void 0)return void J(Un,"SDK target ID not found for remote ID: "+e.targetId);let r=n.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(r)}Ei(n).wr(e)}function Ey(n,e){n.Ou.st(e),Ei(n).br(e)}function sp(n){n.Ou=new dB({getRemoteKeysForTarget:e=>{let t=n.bu.get(e);return t!==void 0?n.remoteSyncer.getRemoteKeysForTarget(t):he()},Nt:e=>n.yu.get(e)||null,vt:()=>n.datastore.serializer.databaseId}),Ei(n).start(),n.Fu.Vu()}function ip(n){return aa(n)&&!Ei(n).ur()&&n.yu.size>0}function aa(n){return le(n).vu.size===0}function _y(n){n.Ou=void 0}async function IA(n){n.Fu.set("Online")}async function TA(n){n.yu.forEach((e,t)=>{rp(n,e)})}async function bA(n,e){_y(n),ip(n)?(n.Fu.mu(e),sp(n)):n.Fu.set("Unknown")}async function AA(n,e,t){if(n.Fu.set("Online"),e instanceof $c&&e.state===2&&e.cause)try{await(async function(s,i){let o=i.cause;for(let c of i.targetIds){if(s.yu.has(c)){let u=s.bu.get(c);u!==void 0&&(await s.remoteSyncer.rejectListen(u,o),s.wu.delete(u),s.bu.delete(c)),s.yu.delete(c)}s.Ou.removeTarget(c)}})(n,e)}catch(r){J(Un,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await FE(n,r)}else if(e instanceof ks?n.Ou.It(e):e instanceof Qc?n.Ou.yt(e):n.Ou.Vt(e),!t.isEqual(re.min()))try{let r=await my(n.localStore);t.compareTo(r)>=0&&await(function(i,o){let c=i.Ou.Ct(o);c.targetChanges.forEach((l,B)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(B);d&&i.yu.set(B,d.withResumeToken(l.resumeToken,o))}}),c.targetMismatches.forEach((l,B)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(Ie.EMPTY_BYTE_STRING,d.snapshotVersion)),Ey(i,l);let E=new Bi(d.target,l,B,d.sequenceNumber);rp(i,E)});let u=(function(B,d){let E=new Map;d.targetChanges.forEach((g,P)=>{let k=B.bu.get(P);k!==void 0&&E.set(k,g)});let T=new ve(ce);return d.targetMismatches.forEach((g,P)=>{let k=B.bu.get(g);k!==void 0&&(T=T.insert(k,P))}),new Oo(d.snapshotVersion,E,T,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,c);return i.remoteSyncer.applyRemoteEvent(u)})(n,t)}catch(r){J(Un,"Failed to raise snapshot:",r),await FE(n,r)}}async function FE(n,e,t){if(!Ci(e))throw e;n.vu.add(1),await oa(n),n.Fu.set("Offline"),t||(t=()=>my(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{J(Un,"Retrying IndexedDB access"),await t(),n.vu.delete(1),await ju(n)})}async function LE(n,e){let t=le(n);t.asyncQueue.verifyOperationInProgress(),J(Un,"RemoteStore received new credentials");let r=aa(t);t.vu.add(3),await oa(t),r&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await ju(t)}async function vA(n,e){let t=le(n);e?(t.vu.delete(2),await ju(t)):e||(t.vu.add(2),await oa(t),t.Fu.set("Unknown"))}function Ei(n){return n.Mu||(n.Mu=(function(t,r,s){let i=le(t);return i.Mr(),new AB(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{gn:IA.bind(null,n),wn:TA.bind(null,n),Sn:bA.bind(null,n),yr:AA.bind(null,n)}),n.Du.push(async e=>{e?(n.Mu.Er(),ip(n)?sp(n):n.Fu.set("Unknown")):(await n.Mu.stop(),_y(n))})),n.Mu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vd=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):On("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sd=class n{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Rn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){let o=Date.now()+r,c=new n(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new z(M.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function yy(n,e){if(On("AsyncQueue",`${e}: ${n}`),Ci(n))return new z(M.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Du=class{constructor(){this.activeTargetIds=cb()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Rd=class{constructor(){this.Qc=new Du,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,r){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Du,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qh(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xo=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ee.comparator(t.key,r.key):(t,r)=>ee.comparator(t.key,r.key),this.keyedMap=Ss(),this.sortedSet=new ve(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Iu=class{constructor(){this.Kc=new ve(ee.comparator)}track(e){let t=e.doc.key,r=this.Kc.get(t);r?e.type!==0&&r.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&r.type!==1?this.Kc=this.Kc.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.Kc=this.Kc.remove(t):e.type===1&&r.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):X(63341,{Bt:e,Wc:r}):this.Kc=this.Kc.insert(t,e)}Gc(){let e=[];return this.Kc.inorderTraversal((t,r)=>{e.push(r)}),e}},fi=class n{constructor(e,t,r,s,i,o,c,u,l){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=l}static fromInitialDocuments(e,t,r,s,i){let o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new n(e,t,Xo.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Hu(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pd=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}},Nd=class{constructor(){this.queries=kE(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,r){let s=le(t),i=s.queries;s.queries=kE(),i.forEach((o,c)=>{for(let u of c.zc)u.onError(r)})})(this,new z(M.ABORTED,"Firestore shutting down"))}};function kE(){return new Vn(n=>X_(n),Hu)}async function SA(n,e){let t=le(n),r=3,s=e.query,i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(r=2):(i=new Pd,r=e.Jc()?0:1);try{switch(r){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){let c=yy(o,`Initialization of query '${Ue(e.query)?Pn(e.query):Eo(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&op(t)}async function RA(n,e){let t=le(n),r=e.query,s=3,i=t.queries.get(r);if(i){let o=i.zc.indexOf(e);o>=0&&(i.zc.splice(o,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function PA(n,e){let t=le(n),r=!1;for(let s of e){let i=s.query,o=t.queries.get(i);if(o){for(let c of o.zc)c.Xc(s)&&(r=!0);o.jc=s}}r&&op(t)}function NA(n,e,t){let r=le(n),s=r.queries.get(e);if(s)for(let i of s.zc)i.onError(t);r.queries.delete(e)}function op(n){n.Yc.forEach(e=>{e.next()})}var Od;(function(n){n.Default="default",n.Cache="cache"})(Od||(Od={}));var xd=class{constructor(e,t,r){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=r||{}}Xc(e){if(!this.options.includeMetadataChanges){let r=[];for(let s of e.docChanges)s.type!==3&&r.push(s);e=new fi(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;let r=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;let t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=fi.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==Od.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tu=class{constructor(e){this.key=e}},bu=class{constructor(e){this.key=e}},Fd=class{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=he(),this.mutatedKeys=he(),this.Rl=Ue(e)?ad(e):zd(e),this.Al=new Xo(this.Rl)}get Vl(){return this.Tl}dl(e,t){let r=t?t.fl:new Iu,s=t?t.Al:this.Al,i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1,[u,l]=this.ml(this.query,s);e.inorderTraversal((d,E)=>{let T=s.get(d),g=pA(this.query,E)?E:null,P=!!T&&this.mutatedKeys.has(T.key),k=!!g&&(g.hasLocalMutations||this.mutatedKeys.has(g.key)&&g.hasCommittedMutations),q=!1;T&&g?T.data.isEqual(g.data)?P!==k&&(r.track({type:3,doc:g}),q=!0):this.pl(T,g)||(r.track({type:2,doc:g}),q=!0,(u&&this.Rl(g,u)>0||l&&this.Rl(g,l)<0)&&(c=!0)):!T&&g?(r.track({type:0,doc:g}),q=!0):T&&!g&&(r.track({type:1,doc:T}),q=!0,(u||l)&&(c=!0)),q&&(g?(o=o.add(g),i=k?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))});let B=this.gl(this.query);if(B)if(Ue(this.query)){let d=[];o.forEach(g=>d.push(g));let E=py(this.query,d),T=new Xo(ad(this.query));for(let g of E)T=T.add(g);o.forEach(g=>{T.has(g.key)||(i=i.delete(g.key),r.track({type:1,doc:g}))}),o=T}else{let d=this.yl(this.query);for(;o.size>B;){let E=d==="F"?o.last():o.first();o=o.delete(E.key),i=i.delete(E.key),r.track({type:1,doc:E})}}return{Al:o,fl:r,Xa:c,mutatedKeys:i}}gl(e){return Ue(e)?Wh(e)?.limit:e.limit||void 0}yl(e){if(Ue(e)){let t=Wh(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(Ue(e)){let r=Wh(e)?.limit;return[t.size===r?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){let i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;let o=e.fl.Gc();o.sort((B,d)=>(function(T,g){let P=k=>{switch(k){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return X(20277,{Bt:k})}};return P(T)-P(g)})(B.type,d.type)||this.Rl(B.doc,d.doc)),this.wl(r),s=s??!1;let c=t&&!s?this.bl():[],u=this.Il.size===0&&this.current&&!s?1:0,l=u!==this.Pl;return this.Pl=u,o.length!==0||l?{snapshot:new fi(this.query,e.Al,i,o,e.mutatedKeys,u===0,l,!1,!!r&&r.resumeToken.approximateByteSize()>0),Sl:c}:{Sl:c}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new Iu,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];let e=this.Il;this.Il=he(),this.Al.forEach(r=>{this.xl(r.key)&&(this.Il=this.Il.add(r.key))});let t=[];return e.forEach(r=>{this.Il.has(r)||t.push(new bu(r))}),this.Il.forEach(r=>{e.has(r)||t.push(new Tu(r))}),t}vl(e){this.Tl=e.cu,this.Il=he();let t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return fi.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},ap="SyncEngine",Ld=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},kd=class{constructor(e){this.key=e,this.Cl=!1}},Vd=class{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Fl={},this.Ol=new Vn(c=>X_(c),Hu),this.Ml=new Map,this.Nl=new Set,this.Bl=new ve(ee.comparator),this.Ll=new Map,this.$l=new Yo,this.Ul={},this.kl=new Map,this.Ql=as.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function OA(n,e,t=!0){let r=by(n),s,i=r.Ol.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await wy(r,e,t,!0),s}async function xA(n,e){let t=by(n);await wy(t,e,!0,!1)}async function wy(n,e,t,r){let s=await wA(n.localStore,Ue(e)?e:Bn(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t),c;return r&&(c=await FA(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&Cy(n.remoteStore,s),c}async function FA(n,e,t,r,s){n.Kl=(d,E,T)=>(async function(P,k,q,$){let Q=k.view.dl(q);Q.Xa&&(Q=await xE(P.localStore,k.query,!1).then(({documents:b})=>k.view.dl(b,Q)));let se=$&&$.targetChanges.get(k.targetId),Te=$&&$.targetMismatches.get(k.targetId)!=null,pe=k.view.applyChanges(Q,P.isPrimaryClient,se,Te);return ME(P,k.targetId,pe.Sl),pe.snapshot})(n,d,E,T);let i=await xE(n.localStore,e,!0),o=new Fd(e,i.cu),c=o.dl(i.documents),u=xo.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),l=o.applyChanges(c,n.isPrimaryClient,u);ME(n,t,l.Sl);let B=new Ld(e,t,o);return n.Ol.set(e,B),n.Ml.has(t)?n.Ml.get(t).push(e):n.Ml.set(t,[e]),l.snapshot}async function LA(n,e,t){let r=le(n),s=r.Ol.get(e),i=r.Ml.get(s.targetId);if(i.length>1)return r.Ml.set(s.targetId,i.filter(o=>!Hu(o,e))),void r.Ol.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Id(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),t&&np(r.remoteStore,s.targetId),Md(r,s.targetId)}).catch(Vu)):(Md(r,s.targetId),await Id(r.localStore,s.targetId,!0))}async function kA(n,e){let t=le(n),r=t.Ol.get(e),s=t.Ml.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),np(t.remoteStore,r.targetId))}async function Dy(n,e){let t=le(n);try{let r=await _A(t.localStore,e);e.targetChanges.forEach((s,i)=>{let o=t.Ll.get(i);o&&(Z(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.Cl=!0:s.modifiedDocuments.size>0?Z(o.Cl,14607):s.removedDocuments.size>0&&(Z(o.Cl,42227),o.Cl=!1))}),await Ty(t,r,e)}catch(r){await Vu(r)}}function VE(n,e,t){let r=le(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let s=[];r.Ol.forEach((i,o)=>{let c=o.view.Zc(e);c.snapshot&&s.push(c.snapshot)}),(function(o,c){let u=le(o);u.onlineState=c;let l=!1;u.queries.forEach((B,d)=>{for(let E of d.zc)E.Zc(c)&&(l=!0)}),l&&op(u)})(r.eventManager,e),s.length&&r.Fl.yr(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function VA(n,e,t){let r=le(n);r.sharedClientState.updateQueryState(e,"rejected",t);let s=r.Ll.get(e),i=s&&s.key;if(i){let o=new ve(ee.comparator);o=o.insert(i,Nt.newNoDocument(i,re.min()));let c=he().add(i),u=new Oo(re.min(),new Map,new ve(ce),o,St(),c);await Dy(r,u),r.Bl=r.Bl.remove(i),r.Ll.delete(e),cp(r)}else await Id(r.localStore,e,!1).then(()=>Md(r,e,t)).catch(Vu)}function Md(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Ml.get(e))n.Ol.delete(r),t&&n.Fl.Wl(r,t);n.Ml.delete(e),n.isPrimaryClient&&n.$l.mo(e).forEach(r=>{n.$l.containsKey(r)||Iy(n,r)})}function Iy(n,e){n.Nl.delete(e.path.canonicalString());let t=n.Bl.get(e);t!==null&&(np(n.remoteStore,t),n.Bl=n.Bl.remove(e),n.Ll.delete(t),cp(n))}function ME(n,e,t){for(let r of t)r instanceof Tu?(n.$l.addReference(r.key,e),MA(n,r)):r instanceof bu?(J(ap,"Document no longer in limbo: "+r.key),n.$l.removeReference(r.key,e),n.$l.containsKey(r.key)||Iy(n,r.key)):X(19791,{Gl:r})}function MA(n,e){let t=e.key,r=t.path.canonicalString();n.Bl.get(t)||n.Nl.has(r)||(J(ap,"New document in limbo: "+t),n.Nl.add(r),cp(n))}function cp(n){for(;n.Nl.size>0&&n.Bl.size<n.maxConcurrentLimboResolutions;){let e=n.Nl.values().next().value;n.Nl.delete(e);let t=new ee(me.fromString(e)),r=n.Ql.next();n.Ll.set(r,new kd(t)),n.Bl=n.Bl.insert(t,r),Cy(n.remoteStore,new Bi(Bn(Fu(t.path)),r,"TargetPurposeLimboResolution",ii.Lr))}}async function Ty(n,e,t){let r=le(n),s=[],i=[],o=[];r.Ol.isEmpty()||(r.Ol.forEach((c,u)=>{o.push(r.Kl(u,e,t).then(l=>{if((l||t)&&r.isPrimaryClient){let B=l?!l.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,B?"current":"not-current")}if(l){s.push(l);let B=_d.Qa(u.targetId,l);i.push(B)}}))}),await Promise.all(o),r.Fl.yr(s),await(async function(u,l){let B=le(u);try{await B.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>U.forEach(l,E=>U.forEach(E.Ua,T=>B.persistence.referenceDelegate.addReference(d,E.targetId,T)).next(()=>U.forEach(E.ka,T=>B.persistence.referenceDelegate.removeReference(d,E.targetId,T)))))}catch(d){if(!Ci(d))throw d;J(tp,"Failed to update sequence numbers: "+d)}for(let d of l){let E=d.targetId;if(!d.fromCache){let T=B.nu.get(E),g=T.snapshotVersion,P=T.withLastLimboFreeSnapshotVersion(g);B.nu=B.nu.insert(E,P)}}})(r.localStore,i))}async function UA(n,e){let t=le(n);if(!t.currentUser.isEqual(e)){J(ap,"User change. New user:",e.toKey());let r=await gy(t.localStore,e);t.currentUser=e,(function(i,o){i.kl.forEach(c=>{c.forEach(u=>{u.reject(new z(M.CANCELLED,o))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ty(t,r.ou)}}function GA(n,e){let t=le(n),r=t.Ll.get(e);if(r&&r.Cl)return he().add(r.key);{let s=he(),i=t.Ml.get(e);if(!i)return s;for(let o of i??[]){let c=t.Ol.get(o);s=s.unionWith(c.view.Vl)}return s}}function by(n){let e=le(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Dy.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=GA.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=VA.bind(null,e),e.Fl.yr=PA.bind(null,e.eventManager),e.Fl.Wl=NA.bind(null,e.eventManager),e}var cs=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ku(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return EA(this.persistence,new wd,e.initialUser,this.serializer)}Hl(e){return new yu(Ed.Jo,this.serializer)}zl(e){return new Rd}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};cs.provider={build:()=>new cs};var Au=class extends cs{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){Z(this.persistence.referenceDelegate instanceof wu,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new NB(r,e.asyncQueue,t)}Hl(e){let t=this.cacheSizeBytes!==void 0?Lt.withCacheSize(this.cacheSizeBytes):Lt.DEFAULT;return new yu(r=>wu.Jo(r,t),this.serializer)}};var di=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>VE(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=UA.bind(null,this.syncEngine),await vA(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Nd})()}createDatastore(e){let t=ku(e.databaseInfo.databaseId),r=Sb(e.databaseInfo);return Rb(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,o,c){return new bd(r,s,i,o,c)})(this.localStore,this.datastore,e.asyncQueue,t=>VE(this.syncEngine,t,0),(function(){return su.En()?new su:new wB})())}createSyncEngine(e,t){return(function(s,i,o,c,u,l,B){let d=new Vd(s,i,o,c,u,l);return B&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=le(t);J(Un,"RemoteStore shutting down."),r.vu.add(5),await oa(r),r.Cu.shutdown(),r.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};di.provider={build:()=>new di};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ud=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new z(M.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(s,i){let o=le(s),c={documents:i.map(d=>Fo(o.serializer,d))},u=await o.fn("BatchGetDocuments",o.serializer.databaseId,me.emptyPath(),c,i.length),l=new Map;u.forEach(d=>{let E=gb(o.serializer,d);l.set(E.key.toString(),E)});let B=[];return i.forEach(d=>{let E=l.get(d.toString());Z(!!E,55234,{key:d}),B.push(E)}),B})(this.datastore,e);return t.forEach(r=>this.recordVersion(r)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Zs(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,r)=>{let s=ee.fromPath(r);this.mutations.push(new Kc(s,this.precondition(s)))}),await(async function(r,s){let i=le(r),o={writes:s.map(c=>Cb(i.serializer,c))};await i.Rn("Commit",i.serializer.databaseId,me.emptyPath(),o)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw X(50498,{eE:e.constructor.name});t=re.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new z(M.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(re.min())?jt.exists(!1):jt.updateTime(t):jt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(re.min()))throw new z(M.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return jt.updateTime(t)}return jt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gd=class{constructor(e,t,r,s,i){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=s,this.deferred=i,this.tE=r.maxAttempts,this.ar=new ko(this.asyncQueue,"transaction_retry")}nE(){this.tE-=1,this.rE()}rE(){this.ar.Zn(async()=>{let e=new Ud(this.datastore),t=this.iE(e);t&&t.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.sE(s)}))}).catch(r=>{this.sE(r)})})}iE(e){try{let t=this.updateFunction(e);return!ra(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}sE(e){this.tE>0&&this._E(e)?(this.tE-=1,this.asyncQueue.enqueueAndForget(()=>(this.rE(),Promise.resolve()))):this.deferred.reject(e)}_E(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!rb(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ur="FirestoreClient",Hd=class{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this._databaseInfo=s,this.user=Ye.UNAUTHENTICATED,this.clientId=Vs.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{J(ur,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(J(ur,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Rn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=yy(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function $h(n,e){n.asyncQueue.verifyOperationInProgress(),J(ur,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async s=>{r.isEqual(s)||(await gy(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function UE(n,e){n.asyncQueue.verifyOperationInProgress();let t=await HA(n);J(ur,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>LE(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,s)=>LE(e.remoteStore,s)),n._onlineComponents=e}async function HA(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){J(ur,"Using user provided OfflineComponentProvider");try{await $h(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===M.FAILED_PRECONDITION||s.code===M.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;kt("Error using user provided cache. Falling back to memory cache: "+t),await $h(n,new cs)}}else J(ur,"Using default OfflineComponentProvider"),await $h(n,new Au(void 0));return n._offlineComponents}async function Ay(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(J(ur,"Using user provided OnlineComponentProvider"),await UE(n,n._uninitializedComponentsProvider._online)):(J(ur,"Using default OnlineComponentProvider"),await UE(n,new di))),n._onlineComponents}function qA(n){return Ay(n).then(e=>e.datastore)}async function GE(n){let e=await Ay(n),t=e.eventManager;return t.onListen=OA.bind(null,e.syncEngine),t.onUnlisten=LA.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=xA.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=kA.bind(null,e.syncEngine),t}function vy(n,e,t,r){let s=new vd(r),i=new xd(e,s,t);return n.asyncQueue.enqueueAndForget(async()=>SA(await GE(n),i)),()=>{s.Lu(),n.asyncQueue.enqueueAndForget(async()=>RA(await GE(n),i))}}function Sy(n,e,t){let r=new Rn;return n.asyncQueue.enqueueAndForget(async()=>{let s=await qA(n);new Gd(n.asyncQueue,s,t,e,r).nE()}),r.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ca=class{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new nt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new jA(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(rs("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},jA=class extends ca{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zo=class{convertValue(e,t="none"){switch(ke(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(sr(e))return this.convertToInt32Value(e.mapValue);if(Mt(e))return this.convertToDecimal128Value(e.mapValue)}return ye(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(zt(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return es.instance();case 1:return ts.instance();default:throw X(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return ls(e,(s,i)=>{r[s]=this.convertValue(i,t)}),r}convertVectorValue(e){let t=e.fields?.[Hr].arrayValue?.values?.map(r=>ye(r.doubleValue));return new Pt(t)}convertToBsonObjectId(e){let t=e.fields?.[qr]?.stringValue??"";return new ti(t)}convertToBytesWithSubtype(e){let t=e.fields?.[Ks],r=t?.bytesValue;if(!r)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=zt(r).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],o=s.slice(1);return new Jt(Ie.fromUint8Array(o),i)}convertToBsonTimestamp(e){let t=e.fields?.[bn],r=Number(t?.mapValue?.fields?.[bo]?.integerValue),s=Number(t?.mapValue?.fields?.[Ao]?.integerValue);return new ni(r,s)}convertToRegexValue(e){let t=e.fields?.[cn]?.mapValue?.fields?.[qs]?.stringValue??"",r=e.fields?.[cn]?.mapValue?.fields?.[js]?.stringValue??"";return new ai(t,r)}convertToInt32Value(e){let t=Number(e.fields?.[lr]?.integerValue);return new si(t)}convertToDecimal128Value(e){let t=e.fields?.[Fn]?.stringValue??"";return new ri(t)}convertGeoPoint(e){return new Sn(ye(e.latitude),ye(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=na(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Gs(e));default:return null}}convertTimestamp(e){let t=xn(e);return new De(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=me.fromString(e);Z(P_(r),9688,{name:e});let s=new To(r.get(1),r.get(3)),i=new ee(r.popFirst(5));return s.isEqual(t)||On(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ry(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var vu=class extends Zo{constructor(e){super(),this.firestore=e}convertBytes(e){return new Jt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new nt(this.firestore,null,t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var HE="AsyncQueue",Su=class{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new ko(this,"async_queue_retry"),this.TE=()=>{let r=Qh();r&&J(HE,"Visibility state changed to "+r.visibilityState),this.ar.er()},this.PE=e;let t=Qh();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;let t=Qh();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});let t=new Rn;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!Ci(e))throw e;J(HE,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){let t=this.PE.then(()=>(this.lE=!0,e().catch(r=>{throw this.cE=r,this.lE=!1,On("INTERNAL UNHANDLED ERROR: ",qE(r)),r}).then(r=>(this.lE=!1,r))));return this.PE=t,t}enqueueAfterDelay(e,t,r){this.IE(),this.hE.indexOf(e)>-1&&(t=0);let s=Sd.createAndSchedule(this,e,t,r,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&X(47125,{dE:qE(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(let t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){let t=this.uE.indexOf(e);this.uE.splice(t,1)}};function qE(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var us=class extends Qd{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new Su,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Su(e),this._firestoreClient=void 0,await e}}};function up(n,e){let t=typeof n=="object"?n:Ua(),r=typeof n=="string"?n:e||qc,s=Gi(t,"firestore").getImmediate({identifier:r});if(!s._initialized){let i=Pg("firestore");i&&Mu(s,...i)}return s}function lp(n){if(n._terminated)throw new z(M.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||KA(n),n._firestoreClient}function KA(n){let e=n._freezeSettings(),t=Nb(n._databaseId,n._app?.options.appId||"",n._persistenceKey,n._app?.options.apiKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Hd(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(n._componentsProvider))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pi=class extends Zo{constructor(e){super(),this.firestore=e}convertBytes(e){return new Jt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new nt(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var An=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Nn=class n extends ca{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Vr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(rs("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new z(M.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Nn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Nn._jsonSchema={type:Re("string",Nn._jsonSchemaVersion),bundleSource:Re("string","DocumentSnapshot"),bundleName:Re("string"),bundle:Re("string")};var Vr=class extends Nn{data(e={}){return super.data(e)}},Mr=class n{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new An(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new Vr(this._firestore,this._userDataWriter,r.key,r,new An(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new z(M.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(c=>{Ue(s._snapshot.query)?ad(s._snapshot.query):zd(s.query._query);let u=new Vr(s._firestore,s._userDataWriter,c.doc.key,c.doc,new An(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{let u=new Vr(s._firestore,s._userDataWriter,c.doc.key,c.doc,new An(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,B=-1;return c.type!==0&&(l=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),B=o.indexOf(c.doc.key)),{type:zA(c.type),doc:u,oldIndex:l,newIndex:B}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new z(M.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Vs.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function zA(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return X(61501,{type:n})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Mr._jsonSchemaVersion="firestore/querySnapshot/1.0",Mr._jsonSchema={type:Re("string",Mr._jsonSchemaVersion),bundleSource:Re("string","QuerySnapshot"),bundleName:Re("string"),bundle:Re("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JA(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new z(M.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Py(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of r)if(i in s&&typeof s[i]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var WA={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ua(n,e){if((n=Ae(n)).firestore!==e)throw new z(M.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var QA=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=V_(e)}get(e){let t=ua(e,this._firestore),r=new vu(this._firestore);return this._transaction.lookup([t._key]).then(s=>{if(!s||s.length!==1)return X(24041);let i=s[0];if(i.isFoundDocument())return new ca(this._firestore,r,i.key,i,t.converter);if(i.isNoDocument())return new ca(this._firestore,r,t._key,null,t.converter);throw X(18433,{doc:i})})}set(e,t,r){let s=ua(e,this._firestore),i=Ry(s.converter,t,r),o=M_(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,t,r,...s){let i=ua(e,this._firestore),o;return o=typeof(t=Ae(t))=="string"||t instanceof Xr?G_(this._dataReader,"Transaction.update",i._key,t,r,s):U_(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,o),this}delete(e){let t=ua(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hp=class extends QA{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=ua(e,this._firestore),r=new pi(this._firestore);return super.get(e).then(s=>new Nn(this._firestore,r,t._key,s._document,new An(!1,!1),t.converter))}};function hs(n,e,t){n=mi(n,us);let r={...WA,...t};(function(o){if(o.maxAttempts<1)throw new z(M.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r);let s=lp(n);return Sy(s,i=>e(new hp(n,i)),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xy(n,...e){n=Ae(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||Py(e[r])||(t=e[r++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(Py(e[r])){let l=e[r];e[r]=l.next?.bind(l),e[r+1]=l.error?.bind(l),e[r+2]=l.complete?.bind(l)}let i,o,c;if(n instanceof nt)o=mi(n.firestore,us),c=Fu(n._key.path),i={next:l=>{e[r]&&e[r]($A(o,n,l))},error:e[r+1],complete:e[r+2]};else{let l=mi(n,Vo);o=mi(l.firestore,us),c=l._query;let B=new pi(o);i={next:d=>{e[r]&&e[r](new Mr(o,B,l,d))},error:e[r+1],complete:e[r+2]},JA(n._query)}let u=lp(o);return vy(u,c,s,i)}function $A(n,e,t){let r=t.docs.get(e._key),s=new pi(n);return new Nn(n,s,e._key,r,new An(t.hasPendingWrites,t.fromCache),e.converter)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ny="@firebase/firestore",Oy="4.21.0";(function(e,t=!0){jE(Xn),Yn(new Ot("firestore",(r,{instanceIdentifier:s,options:i})=>{let o=r.getProvider("app").getImmediate(),c=new us(new tu(r.getProvider("auth-internal")),new ru(o,r.getProvider("app-check-internal")),ZE(o,s),o);return i={useFetchStreams:t,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),Ht(Ny,Oy,e),Ht(Ny,Oy,"esm2020")})();var Ku="otoshidama-2027-state-v3",Fy=n=>Number.isSafeInteger(n)&&n>=0&&n<=1e6;function _i(n){if(!n||n.version!==1||!Array.isArray(n.people)||n.people.length<1||n.people.length>30||!n.people.every(r=>r&&typeof r.name=="string"&&r.name.trim()&&r.name.length<=80&&Fy(r.base))||!Array.isArray(n.prizes)||n.prizes.length!==3||!n.prizes.every(r=>r&&typeof r.label=="string"&&r.label.trim()&&r.label.length<=40&&Fy(r.bonus)&&Number.isInteger(r.slots)&&r.slots>=0&&r.slots<=30)||!["keep","remove"].includes(n.mode)||!Array.isArray(n.results)||!Array.isArray(n.paid))throw Error("\u4FDD\u5B58\u30C7\u30FC\u30BF\u306E\u5F62\u5F0F\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093\u3002\u5143\u30C7\u30FC\u30BF\u3092\u4FDD\u8B77\u3057\u3066\u79FB\u884C\u3092\u505C\u6B62\u3057\u307E\u3057\u305F\u3002");let e=new Set;for(let r of n.results){if(!r||!Number.isInteger(r.person)||!n.people[r.person]||e.has(r.person)||!Number.isInteger(r.prize)||!n.prizes[r.prize]||r.bonus!==n.prizes[r.prize].bonus||!Number.isSafeInteger(r.time)||r.time<0||r.time>Date.now()+3e5)throw Error("\u62BD\u9078\u5C65\u6B74\u304C\u4E0D\u6B63\u3067\u3059\u3002\u79FB\u884C\u3092\u505C\u6B62\u3057\u307E\u3057\u305F\u3002");e.add(r.person)}if(n.paid.some(r=>!e.has(r))||new Set(n.paid).size!==n.paid.length)throw Error("\u914D\u5E03\u72B6\u6CC1\u304C\u4E0D\u6B63\u3067\u3059\u3002\u79FB\u884C\u3092\u505C\u6B62\u3057\u307E\u3057\u305F\u3002");let t=n.prizes.reduce((r,s)=>r+s.slots,0);if(!t||n.mode==="remove"&&(t<n.people.length||n.prizes.some((r,s)=>n.results.filter(i=>i.prize===s).length>r.slots)))throw Error("\u30DE\u30B9\u6570\u3068\u62BD\u9078\u5C65\u6B74\u304C\u4E00\u81F4\u3057\u307E\u305B\u3093\u3002");return structuredClone(n)}function YA(n){let e=Object.values(n.results);return n.prizes.flatMap((t,r)=>Array(Math.max(0,t.slots-(n.mode==="remove"?e.filter(s=>s.prize===r).length:0))).fill(r))}function XA(n){if(!Number.isInteger(n)||n<1||n>90)throw Error("\u62BD\u9078\u3067\u304D\u308B\u30DE\u30B9\u304C\u3042\u308A\u307E\u305B\u3093\u3002");let e=new Uint32Array(1),t=Math.floor(4294967296/n)*n;do crypto.getRandomValues(e);while(e[0]>=t);return e[0]%n}function Ly(n,e,t,r=XA){if(n.roundId!==t)throw Error("\u5225\u306E\u7AEF\u672B\u3067\u62BD\u9078\u4F1A\u304C\u5909\u66F4\u3055\u308C\u307E\u3057\u305F\u3002\u518D\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(!Number.isInteger(e)||!n.people[e])throw Error("\u53C2\u52A0\u8005\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(n.results[String(e)])return{existing:!0,result:n.results[String(e)],state:n};let s=YA(n),i=r(s.length),o=s[i];if(!Number.isInteger(i)||o===void 0)throw Error("\u62BD\u9078\u7D50\u679C\u304C\u7BC4\u56F2\u5916\u3067\u3059\u3002");return{existing:!1,slots:s,selected:i,result:{person:e,prize:o,bonus:n.prizes[o].bonus},state:n}}var ky={apiKey:"AIzaSyCeBE8LfQL7Q9E1mHxuXTPNDhRO8RUZ7BM",authDomain:"otoshidama-2027-991b2.firebaseapp.com",projectId:"otoshidama-2027-991b2",appId:"1:401532808265:web:bb043f45ed389a08766398"},Vy=["localhost","127.0.0.1"].includes(location.hostname)&&new URLSearchParams(location.search).get("emulator")==="1",My=jl(Vy?{...ky,projectId:"demo-otoshidama",apiKey:"demo-key"}:ky),hr=bh(My),pn=up(My);Vy&&(Cc(hr,"http://127.0.0.1:9099",{disableWarnings:!0}),Mu(pn,"127.0.0.1",8080));var la=null,Bp=()=>{};function Uy(n){return wh(hr,e=>{Bp(),Bp=()=>{},la=e?ia(pn,"users",e.uid,"state","current"):null,n(e)})}function Gy(n,e){if(!la)throw Error("\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\u3002");Bp=xy(la,{includeMetadataChanges:!0},t=>{n(t.exists()?t.data():null,!t.metadata.fromCache&&!t.metadata.hasPendingWrites)},e)}var Hy=(n,e)=>yh(hr,n,e),qy=(n,e)=>_h(hr,n,e),jy=()=>Dh(hr),Ky=n=>Eh(hr,n);function ha(n,e=0){return{version:1,people:n.people,prizes:n.prizes,mode:n.mode,results:Object.values(n.results).map(t=>({...t,time:t.time.toMillis()})).sort((t,r)=>t.time-r.time||t.person-r.person),paid:Object.keys(n.paid).filter(t=>n.paid[t]).map(Number),current:e}}function zu(){if(!la||!hr.currentUser)throw Error("\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(!navigator.onLine)throw Error("\u30AA\u30D5\u30E9\u30A4\u30F3\u3067\u3059\u3002\u63A5\u7D9A\u304C\u623B\u3063\u3066\u304B\u3089\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return{ref:la,uid:hr.currentUser.uid}}async function zy(n){let e=_i(n),{ref:t,uid:r}=zu(),s={people:e.people.map(l=>({name:l.name.trim(),base:l.base})),prizes:e.prizes.map(l=>({label:l.label.trim(),bonus:l.bonus,slots:l.slots})),mode:e.mode,results:e.results,paid:e.paid},i=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(s))),o=Array.from(new Uint8Array(i),l=>l.toString(16).padStart(2,"0")).join(""),c={schemaVersion:1,ownerId:r,revision:0,roundId:crypto.randomUUID(),createdAt:Ut(),updatedAt:Ut(),people:e.people.map(l=>({name:l.name.trim(),base:l.base})),prizes:e.prizes.map(l=>({label:l.label.trim(),bonus:l.bonus,slots:l.slots})),mode:e.mode,results:{},paid:{},counts:[0,0,0],action:"import",person:-1,phase:"migrating",importId:o,importCount:e.results.length};if(!await hs(pn,async l=>{let B=await l.get(t);if(B.exists()){let d=B.data();if(d.phase==="ready")return!1;if(d.importId!==o)throw Error("\u5225\u306E\u30C7\u30FC\u30BF\u3092\u79FB\u884C\u4E2D\u3067\u3059\u3002\u79FB\u884C\u3092\u59CB\u3081\u305F\u7AEF\u672B\u307E\u305F\u306F\u540C\u3058JSON\u304B\u3089\u518D\u958B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return!0}for(let d=0;d<6;d++)l.set(ia(pn,"users",r,"validation",c.roundId,"groups",String(d)),{updatedAt:Ut()});return l.set(t,c),!0}))return!1;for(let l of e.results)await hs(pn,async B=>{let d=await B.get(t),E=d.data();if(E.importId!==o)throw Error("\u79FB\u884C\u30C7\u30FC\u30BF\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002");E.phase==="ready"||E.results[String(l.person)]||B.update(t,{results:{...E.results,[l.person]:{person:l.person,prize:l.prize,bonus:l.bonus,time:De.fromMillis(l.time)}},paid:e.paid.includes(l.person)?{...E.paid,[l.person]:!0}:E.paid,counts:E.counts.map((T,g)=>T+(g===l.prize?1:0)),revision:E.revision+1,updatedAt:Ut(),action:"importResult",person:l.person})});return await hs(pn,async l=>{let B=await l.get(t),d=B.data();if(d.importId!==o||Object.keys(d.results).length!==d.importCount)throw Error("\u79FB\u884C\u304C\u5B8C\u4E86\u3057\u3066\u3044\u307E\u305B\u3093\u3002\u540C\u3058\u30C7\u30FC\u30BF\u304B\u3089\u518D\u958B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");d.phase!=="ready"&&l.update(t,{phase:"ready",action:"finishImport",person:-1,revision:d.revision+1,updatedAt:Ut()})}),!0}async function Jy(n,e){let{ref:t}=zu();for(let r=0;r<3;r++)try{return await hs(pn,async s=>{let i=await s.get(t);if(!i.exists())throw Error("\u62BD\u9078\u4F1A\u304C\u3042\u308A\u307E\u305B\u3093\u3002");let o=i.data(),c=Ly(o,n,e);if(o.phase!=="ready")throw Error("\u30C7\u30FC\u30BF\u79FB\u884C\u304C\u5B8C\u4E86\u3059\u308B\u307E\u3067\u62BD\u9078\u3067\u304D\u307E\u305B\u3093\u3002");return c.existing||s.update(t,{results:{...o.results,[n]:{...c.result,time:Ut()}},counts:o.counts.map((u,l)=>u+(l===c.result.prize?1:0)),revision:o.revision+1,updatedAt:Ut(),action:"draw",person:n}),c})}catch(s){if(s.code!=="permission-denied"||r===2)throw s}}async function Wy(n,e,t=!1){let r=_i({...n,results:[],paid:[]}),{ref:s,uid:i}=zu(),o=crypto.randomUUID();return hs(pn,async c=>{let u=await c.get(s);if(!u.exists())throw Error("\u62BD\u9078\u4F1A\u304C\u3042\u308A\u307E\u305B\u3093\u3002");let l=u.data();if(l.revision!==e)throw Error("\u5225\u306E\u7AEF\u672B\u3067\u66F4\u65B0\u3055\u308C\u3066\u3044\u307E\u3059\u3002\u6700\u65B0\u306E\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u3084\u308A\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(!t&&Object.keys(l.results).length)throw Error("\u62BD\u9078\u958B\u59CB\u5F8C\u306F\u8A2D\u5B9A\u3092\u5909\u66F4\u3067\u304D\u307E\u305B\u3093\u3002");if(!t)for(let B=0;B<6;B++)c.set(ia(pn,"users",i,"validation",o,"groups",String(B)),{updatedAt:Ut()});c.update(s,{people:r.people.map(B=>({name:B.name.trim(),base:B.base})),prizes:r.prizes.map(B=>({label:B.label.trim(),slots:B.slots,bonus:B.bonus})),mode:r.mode,results:{},paid:{},counts:[0,0,0],revision:l.revision+1,roundId:o,updatedAt:Ut(),action:t?"reset":"settings",person:-1})})}async function Qy(n,e,t){let{ref:r}=zu();return hs(pn,async s=>{let i=await s.get(r);if(!i.exists())throw Error("\u62BD\u9078\u4F1A\u304C\u3042\u308A\u307E\u305B\u3093\u3002");let o=i.data();if(o.roundId!==t||!o.results[String(n)])throw Error("\u62BD\u9078\u4F1A\u304C\u5909\u66F4\u3055\u308C\u307E\u3057\u305F\u3002");(o.paid[String(n)]??!1)!==e&&s.update(r,{paid:{...o.paid,[n]:e},revision:o.revision+1,updatedAt:Ut(),action:"paid",person:n})})}function Ba(n){return{"auth/invalid-credential":"\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u307E\u305F\u306F\u30D1\u30B9\u30EF\u30FC\u30C9\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002","auth/email-already-in-use":"\u767B\u9332\u6E08\u307F\u306E\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u3067\u3059\u3002\u300C\u30ED\u30B0\u30A4\u30F3\u300D\u3092\u304A\u4F7F\u3044\u304F\u3060\u3055\u3044\u3002","auth/invalid-email":"\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002","auth/weak-password":"\u30D1\u30B9\u30EF\u30FC\u30C9\u306F6\u6587\u5B57\u4EE5\u4E0A\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002","auth/too-many-requests":"\u8A66\u884C\u56DE\u6570\u304C\u591A\u3059\u304E\u307E\u3059\u3002\u5C11\u3057\u5F85\u3063\u3066\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002","auth/network-request-failed":"\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3002\u30CD\u30C3\u30C8\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002","permission-denied":"\u30C7\u30FC\u30BF\u3078\u306E\u30A2\u30AF\u30BB\u30B9\u304C\u62D2\u5426\u3055\u308C\u307E\u3057\u305F\u3002\u518D\u30ED\u30B0\u30A4\u30F3\u3057\u3066\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",unavailable:"\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3002\u62BD\u9078\u5C65\u6B74\u3092\u78BA\u8A8D\u3057\u3066\u304B\u3089\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}[n.code]||(n.code?"\u51E6\u7406\u3092\u5B8C\u4E86\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u63A5\u7D9A\u3068\u30ED\u30B0\u30A4\u30F3\u72B6\u614B\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002":n.message)}var $y=["\u306F\u308B\u3068","\u3042\u304A\u3044","\u3086\u3046","\u308A\u3093","\u305D\u3046\u305F","\u3081\u3044"],de=$y.map((n,e)=>({name:n,base:[3e3,3e3,2e3,2e3,1e3,1e3][e]})),Pe=[{label:"\u5C0F\u5409",slots:3,bonus:0},{label:"\u4E2D\u5409",slots:2,bonus:1e3},{label:"\u5927\u5409",slots:1,bonus:2e3}],Ne=[],Br=new Set,pt=0,wt="spin",dp="people",qn="remove",Ve=!1,yi=0,Yy=0,pp=0,gp=0,mp=0,Hn=[],Cp=[],Xy=0,Zy="setup",ew="spin",fa=matchMedia("(prefers-reduced-motion: reduce)").matches,V=n=>document.getElementById(n),Gn=n=>n.toLocaleString("ja-JP")+"\u5186",Yt=!0,ut=null,da=!1,He=!1,$t=null,wi=null;function ev(){return{version:1,people:de,prizes:Pe,mode:qn,results:Ne,paid:[...Br],current:pt}}function Dt(n){V("sync-status").textContent=n}function ga(n){if(ut=n,!n)return;if(He||Ve){$t=n;return}if(n.phase!=="ready"){qe("migration"),V("initialize-cloud").disabled=!1,V("initialize-cloud").textContent="\u540C\u3058\u30C7\u30FC\u30BF\u304B\u3089\u79FB\u884C\u3092\u518D\u958B",V("migration-copy").textContent=`\u79FB\u884C\u304C\u672A\u5B8C\u4E86\u3067\u3059\uFF08${Object.keys(n.results).length} / ${n.importCount}\u4EF6\uFF09\u3002\u79FB\u884C\u3092\u59CB\u3081\u305F\u7AEF\u672B\u307E\u305F\u306F\u540C\u3058JSON\u304B\u3089\u518D\u958B\u3057\u3066\u304F\u3060\u3055\u3044\u3002`;return}if(wt==="setup"){wi!==null&&wi!==n.revision&&Dt("\u5225\u306E\u7AEF\u672B\u3067\u66F4\u65B0\u3055\u308C\u307E\u3057\u305F\u3002\u300C\u6700\u65B0\u3092\u8AAD\u307F\u76F4\u3059\u300D\u3067\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return}let e=ha(n,pt);de=e.people,Pe=e.prizes,qn=e.mode,Ne=e.results,Br=new Set(e.paid),["login","migration"].includes(wt)?qe("spin"):wt==="result"?Ne.find(r=>r.person===pt)?V("next-label").textContent=fr().length?"\u6B8B\u308A "+fr().length+"\u4EBA":"\u5168\u54E1\u306E\u62BD\u9078\u304C\u7D42\u308F\u308A\u307E\u3057\u305F":qe("spin"):wt!=="pin"&&qe(wt)}function Qt(){Yt=!ut||ut.phase!=="ready"||!da||!navigator.onLine,wt==="spin"&&(V("spin-button").disabled=Yt||He||Ve||!tw().length||typeof p5>"u"),V("admin-button").disabled=He||Ve||!ut,V("sign-out").disabled=He||Ve,V("reload-cloud").disabled=He||Ve,navigator.onLine||Dt("\u30AA\u30D5\u30E9\u30A4\u30F3 \xB7 \u62BD\u9078\u30FB\u8A2D\u5B9A\u30FB\u914D\u5E03\u306E\u66F4\u65B0\u306F\u63A5\u7D9A\u5F8C\u306B\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}async function Ep(n){if(He||Ve||Yt)throw Error("\u540C\u671F\u5B8C\u4E86\u3068\u30CD\u30C3\u30C8\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");He=!0,Qt();try{return await n()}finally{if(He=!1,$t&&!Ve){let e=$t;$t=null,ga(e)}Qt()}}function gn(n){Dt(Ba(n))}function tw(){return Pe.flatMap((n,e)=>Array(Math.max(0,n.slots-(qn==="remove"?Ne.filter(t=>t.prize===e).length:0))).fill(e))}var nw="spin",pa=n=>Ne.some(e=>e.person===n),fr=()=>de.map((n,e)=>e).filter(n=>!pa(n));function tv(){let n=V("player-select"),e=fr();e.includes(pt)||(pt=e[0]??0),n.replaceChildren();for(let[t,r]of de.entries()){let s=document.createElement("option");s.value=String(t),s.textContent=t+1+". "+(r.name||"\u672A\u5165\u529B")+(pa(t)?"\uFF08\u62BD\u9078\u6E08\u307F\uFF09":""),s.disabled=pa(t),n.append(s)}n.value=e.length?String(pt):"",n.disabled=Ve||!e.length,V("draw-count").textContent=Ne.length+" / "+de.length+"\u4EBA \u62BD\u9078\u6E08\u307F"}function nv(){let n=V("history-list");if(n.replaceChildren(),V("history-summary").textContent=Ne.length+" / "+de.length+"\u4EBA \u62BD\u9078\u6E08\u307F",!Ne.length){n.textContent="\u307E\u3060\u62BD\u9078\u5C65\u6B74\u306F\u3042\u308A\u307E\u305B\u3093\u3002";return}Ne.forEach((e,t)=>{let r=document.createElement("article");r.className="history-entry";let s=document.createElement("strong");s.textContent=t+1+"\u56DE\u76EE \xB7 "+de[e.person].name+"\u3055\u3093";let i=document.createElement("div");i.textContent=Pe[e.prize].label+" \uFF0F \u8FFD\u52A0 "+Gn(e.bonus)+" \uFF0F \u5408\u8A08 "+Gn(de[e.person].base+e.bonus);let o=document.createElement("small");o.textContent=new Date(e.time).toLocaleString("ja-JP"),r.append(s,i,o),n.append(r)})}function _p(){Ve||(nw=wt,qe("history"))}function qe(n){n==="spin"&&!fr().length&&(n="finish"),n==="setup"&&wt!=="setup"&&(wi=ut?.revision),wt=n,document.querySelectorAll(".screen").forEach(e=>e.hidden=e.id!==n),document.querySelectorAll("[data-view]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.view===n))),n==="spin"&&(tv(),Hn=tw(),V("player-name").textContent=(de[pt]?.name||"\u53C2\u52A0\u8005")+"\u3055\u3093\u306E\u756A",V("player-index").textContent=String(Ne.length+1).padStart(2,"0")+" / "+String(de.length).padStart(2,"0"),V("spin-button").disabled=Yt||He||Ve||!Hn.length||typeof p5>"u"),n==="history"&&nv(),n==="payout"&&ov(),n==="finish"&&(V("finish-copy").textContent=Ne.length+"\u4EBA\u306E\u62BD\u9078\u304C\u7D42\u308F\u308A\u307E\u3057\u305F"),n==="setup"&&iw(),window.scrollTo(0,0)}function rv(){if(Cp=[],Xy=performance.now(),!fa)for(let n=0;n<130;n++)Cp.push({x:Math.random()*430,y:-Math.random()*600,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,rot:Math.random()*6,size:3+Math.random()*5,color:["#f7d98e","#fff0c6","#ce4850"][n%3]})}function yp(n){V("winner-name").textContent=de[pt].name+"\u3055\u3093\u306E\u62BD\u9078\u7D50\u679C",V("result-label").textContent=Pe[n].label,V("result-copy").textContent=["\u5C0F\u3055\u306A\u5E78\u305B\u304C\u3001\u305F\u304F\u3055\u3093\u5C4A\u304F\u4E00\u5E74\u306B\u3002","\u3046\u308C\u3057\u3044\u3053\u3068\u304C\u3001\u91CD\u306A\u308B\u4E00\u5E74\u306B\u3002","\u5927\u304D\u306A\u798F\u3092\u3001\u304A\u3081\u3067\u3068\u3046\u3002"][n],V("next-label").textContent=fr().length?"\u6B8B\u308A "+fr().length+"\u4EBA":"\u5168\u54E1\u306E\u62BD\u9078\u304C\u7D42\u308F\u308A\u307E\u3057\u305F",V("next-button").textContent=fr().length?"\u6B21\u306E\u53C2\u52A0\u8005\u3092\u9078\u3076":"\u62BD\u9078\u3092\u7D42\u3048\u308B",qe("result"),rv()}async function sv(){if(Yt||He||Ve||pa(pt)||!Hn.length)return;let n=pt,e=ut.roundId;try{await Ep(async()=>{Dt("\u62BD\u9078\u7D50\u679C\u3092\u78BA\u5B9A\u3057\u3066\u3044\u307E\u3059\u2026");let t=await Jy(n,e),r=ha(t.state,n);if(de=r.people,Pe=r.prizes,qn=r.mode,Ne=r.results,Br=new Set(r.paid),pt=n,t.existing||Ne.push({...t.result,time:Date.now()}),t.existing){yp(t.result.prize),Dt("\u62BD\u9078\u6E08\u307F\u3067\u3059\u3002\u78BA\u5B9A\u6E08\u307F\u306E\u7D50\u679C\u3092\u8868\u793A\u3057\u307E\u3057\u305F\u3002");return}Hn=t.slots,mp=t.selected,pp=yi;let s=-Math.PI/2-(mp+.5)*Math.PI*2/Hn.length;gp=yi+Math.PI*2*7+((s-yi)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),Yy=performance.now(),Ve=!0,V("player-select").disabled=!0,V("open-history").disabled=!0,V("spin-button").disabled=!0,V("spin-button").textContent="\u798F\u3092\u547C\u3073\u8FBC\u3093\u3067\u3044\u307E\u3059\u2026",V("spin-status").textContent="\u3069\u3053\u306B\u6B62\u307E\u308B\u304B\u306A\uFF1F",Dt("\u62BD\u9078\u7D50\u679C\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002")})}catch(t){gn(t)}}function iv(){let n=Hn[mp];if(Ve=!1,V("open-history").disabled=!1,V("spin-button").textContent="\u904B\u3060\u3081\u3057\u3092\u3059\u308B",V("spin-status").textContent="\u3042\u306A\u305F\u306B\u3001\u798F\u304C\u8A2A\u308C\u307E\u3059\u3088\u3046\u306B\u3002",yp(n),$t){let e=$t;$t=null,ga(e)}Qt()}async function rw(n=!1){try{let e=n?ut.revision:wi,t=n?ha(ut):ev();await Ep(()=>Wy(t,e,n)),wt="spin",wi=null,ut&&ga(ut),qe("spin"),Dt(n?"\u62BD\u9078\u4F1A\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F\u3002":"\u8A2D\u5B9A\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002")}catch(e){V("setup-error").textContent=Ba(e),gn(e)}}function Wu(n){let e=String(n).normalize("NFKC").replace(/,/g,"").trim();return/^\d+$/.test(e)?Number(e):NaN}function Ju(n,e,t,r="text"){let s=document.createElement("label");s.textContent=n;let i=document.createElement("input");i.type="text",i.value=Number.isNaN(e)?"":e,r==="number"&&(i.inputMode="numeric");let o=()=>{let c=r==="number"?Wu(i.value):i.value;t(c),i.removeAttribute("aria-invalid"),V("setup-error").textContent=""};return i.addEventListener("input",o),i.addEventListener("change",o),s.append(i),s}function wp(){V("people-fields").querySelectorAll(".field-row").forEach((n,e)=>{let t=n.querySelectorAll("input");de[e].name=t[0].value.trim(),de[e].base=Wu(t[1].value)}),V("prize-fields").querySelectorAll(".prize-row").forEach((n,e)=>{let t=n.querySelectorAll("input");Pe[e].bonus=Wu(t[0].value),Pe[e].slots=Wu(t[1].value)}),qn=V("mode").value}var Qu=null;function $u(n){let e=Qu;Yu(n.startsWith("\u53C2\u52A0\u8005")?"people":"prizes"),V("setup-error").textContent=n,e&&(e.setAttribute("aria-invalid","true"),e.setAttribute("aria-describedby","setup-error"),e.focus({preventScroll:!0}),e.scrollIntoView({block:"center",behavior:fa?"auto":"smooth"}))}function sw(){wp(),Qu=null,document.querySelectorAll("#people-fields [aria-invalid]").forEach(e=>e.removeAttribute("aria-invalid"));let n=V("people-fields").querySelectorAll(".field-row");for(let[e,t]of de.entries()){if(!t.name.trim()||t.name.length>80)return Qu=n[e].querySelectorAll("input")[0],`\u53C2\u52A0\u8005${e+1}\u4EBA\u76EE\u306E\u540D\u524D\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002`;if(!Number.isSafeInteger(t.base)||t.base<0||t.base>1e6)return Qu=n[e].querySelectorAll("input")[1],`\u53C2\u52A0\u8005${e+1}\u4EBA\u76EE\u300C${t.name}\u300D\u306E\u57FA\u672C\u984D\u30920\u301C1,000,000\u5186\u306E\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002`}return""}function iw(){V("mode").value=qn,V("people-fields").replaceChildren(),de.forEach((e,t)=>{let r=document.createElement("div");r.className="field-row",r.append(Ju("\u540D\u524D",e.name,s=>de[t].name=s),Ju("\u57FA\u672C\u984D\uFF08\u5186\uFF09",e.base,s=>de[t].base=Number(s),"number")),V("people-fields").append(r)}),V("prize-fields").replaceChildren();let n=Pe.reduce((e,t)=>e+t.slots,0);Pe.forEach((e,t)=>{let r=document.createElement("div");r.className="prize-row";let s=document.createElement("div");s.className="prize-heading";let i=document.createElement("strong");i.textContent=e.label;let o=document.createElement("span");o.id="chance-"+t,o.textContent=(n?e.slots/n*100:0).toFixed(1)+"%",s.append(i,o);let c=document.createElement("div");c.className="field-row",c.append(Ju("\u8FFD\u52A0\u984D\uFF08\u5186\uFF09",e.bonus,u=>Pe[t].bonus=Number(u),"number"),Ju("\u30DE\u30B9\u6570",e.slots,u=>{Pe[t].slots=Number(u);let l=Pe.reduce((B,d)=>B+d.slots,0);Pe.forEach((B,d)=>V("chance-"+d).textContent=(l?B.slots/l*100:0).toFixed(1)+"%")},"number")),r.append(s,c),V("prize-fields").append(r)})}function Dp(){let n=sw();if(n)return n;for(let t of Pe){if(!Number.isSafeInteger(t.slots)||t.slots<0||t.slots>30)return`${t.label}\u306E\u30DE\u30B9\u6570\u30920\u301C30\u306E\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002`;if(!Number.isSafeInteger(t.bonus)||t.bonus<0||t.bonus>1e6)return`${t.label}\u306E\u8FFD\u52A0\u984D\u30920\u301C1,000,000\u5186\u306E\u6574\u6570\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002`}let e=Pe.reduce((t,r)=>t+r.slots,0);return e?qn==="remove"&&e<de.length?"\u53C2\u52A0\u4EBA\u6570\u4EE5\u4E0A\u306E\u30DE\u30B9\u3092\u7528\u610F\u3057\u3066\u304F\u3060\u3055\u3044\u3002":"":"\uFF11\u30DE\u30B9\u4EE5\u4E0A\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}function Yu(n){if(dp=n,document.querySelectorAll("[data-tab]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.tab===n))),["people","prizes","review"].forEach(e=>V(e+"-panel").hidden=e!==n),V("setup-next").textContent={people:"\u30EB\u30FC\u30EC\u30C3\u30C8\u3092\u8A2D\u5B9A\u3059\u308B",prizes:"\u6E96\u5099\u3092\u78BA\u8A8D\u3059\u308B",review:"\u3053\u306E\u8A2D\u5B9A\u3067\u59CB\u3081\u308B"}[n],n==="review"){let e=Dp();if(e){$u(e);return}V("setup-error").textContent="";let t=de.reduce((i,o)=>i+o.base,0),r=Pe.flatMap(i=>Array(i.slots).fill(i.bonus)).sort((i,o)=>o-i),s=qn==="remove"?r.slice(0,de.length).reduce((i,o)=>i+o,0):Math.max(...r)*de.length;V("review-count").textContent=de.length+"\u4EBA",V("base-total").textContent=Gn(t),V("bonus-total").textContent=Gn(s),V("grand-total").textContent=Gn(t+s),V("cash-note").textContent=Pe.every(i=>i.bonus%1e3===0)?"\u8FFD\u52A0\u7528\u306E\u5343\u5186\u672D\u306F\u6700\u5927 "+s/1e3+"\u679A":"\u8FFD\u52A0\u984D\u306B\u5408\u308F\u305B\u3066\u7D19\u5E63\u30FB\u786C\u8CA8\u3092\u7528\u610F"}}function ov(){V("tickets").replaceChildren(),V("unpaid").textContent="\u672A\u914D\u5E03 "+(Ne.length-Br.size)+"\u4EBA / \u62BD\u9078\u6E08\u307F "+Ne.length+"\u4EBA";let n=0;Ne.forEach(e=>{let t=e.person,r=document.createElement("article");r.className="ticket"+(Br.has(t)?" paid":"");let s=document.createElement("div");s.className="ticket-top";let i=document.createElement("strong");i.textContent=de[t].name;let o=document.createElement("span");o.textContent=Pe[e.prize].label,s.append(i,o);let c=document.createElement("p");c.className="breakdown",c.textContent="\u57FA\u672C "+Gn(de[t].base)+" \uFF0B \u8FFD\u52A0 "+Gn(e.bonus);let u=document.createElement("p");u.className="sum",u.textContent=Gn(de[t].base+e.bonus),n+=de[t].base+e.bonus;let l=document.createElement("button");l.textContent=Br.has(t)?"\u6E21\u3057\u6E08\u307F \xB7 \u53D6\u308A\u6D88\u3059":"\u6E21\u3057\u6E08\u307F\u306B\u3059\u308B",l.onclick=async()=>{try{let B=ut.roundId,d=!Br.has(t);await Ep(()=>Qy(t,d,B)),Dt("\u914D\u5E03\u72B6\u6CC1\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002")}catch(B){gn(B)}},r.append(s,c,u,l),V("tickets").append(r)}),V("payout-total").textContent=Gn(n)}document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>{if(Ve)return;let e=n.dataset.view;if(!(Yt&&e==="setup")){if(e==="result"){let t=Ne.at(-1);t&&(pt=t.person,yp(t.prize));return}if(!(e==="setup"&&Ne.length)){if(e==="spin"&&wt==="setup"){let t=Dp();if(t){$u(t);return}}qe(e)}}});document.querySelectorAll("[data-tab]").forEach(n=>n.onclick=()=>Yu(n.dataset.tab));V("spin-button").onclick=sv;V("next-button").onclick=()=>{qe(fr().length?"spin":"finish")};V("player-select").onchange=n=>{Ve||He||pa(Number(n.target.value))||(pt=Number(n.target.value),qe("spin"))};V("open-history").onclick=_p;V("finish-history").onclick=_p;V("payout-history").onclick=_p;V("payout-back").onclick=()=>qe("spin");V("history-back").onclick=()=>qe(nw);V("mode").onchange=n=>{qn=n.target.value,V("setup-error").textContent=""};V("add-person").onclick=()=>{de.length>=30||(wp(),de.push({name:"",base:1e3}),iw())};V("setup-next").onclick=()=>{if(Yt||Ne.length)return;if(wp(),dp==="people"){let e=sw();if(e){$u(e);return}Yu("prizes");return}let n=Dp();if(n){$u(n);return}if(V("setup-error").textContent="",dp==="prizes"){Yu("review");return}rw()};function ow(n){Ve||He||Yt||(ew=wt,Zy=n,V("pin-input").value="",V("pin-error").textContent="",qe("pin"))}V("admin-button").onclick=()=>ow(Ne.length?"payout":"setup");V("open-payout").onclick=()=>ow("payout");V("unlock").onclick=()=>{V("pin-error").textContent="",V("pin-input").value==="2027"?qe(Zy):V("pin-error").textContent="PIN\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093\u3002"};V("back").onclick=()=>qe(ew);V("reset-demo").onclick=()=>{He||Ve||Yt||confirm("\u540C\u671F\u4E2D\u306E\u3059\u3079\u3066\u306E\u7AEF\u672B\u306E\u62BD\u9078\u5C65\u6B74\u3068\u914D\u5E03\u72B6\u6CC1\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3059\u3002\u7D9A\u3051\u307E\u3059\u304B\uFF1F")&&rw(!0)};qe("login");typeof p5>"u"?(V("spin-button").textContent="p5.js\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F",V("spin-status").textContent="\u30CD\u30C3\u30C8\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002"):(new p5(n=>{let e=360;n.setup=()=>{e=V("wheel").clientWidth||360,n.createCanvas(e,e).parent("wheel"),n.pixelDensity(Math.min(devicePixelRatio,2)),n.frameRate(30),V("fallback").hidden=!0,V("spin-button").disabled=Yt||He||!Hn.length,V("spin-button").textContent="\u904B\u3060\u3081\u3057\u3092\u3059\u308B"},n.windowResized=()=>{e=V("wheel").clientWidth||e,n.resizeCanvas(e,e)},n.draw=()=>{if(wt!=="spin")return;n.clear();let t=performance.now();if(Ve){let c=Math.min(1,(t-Yy)/(fa?150:5300));yi=pp+(gp-pp)*(1-Math.pow(1-c,4)),c>=1&&(yi=gp,iv())}n.push(),n.translate(e/2,e/2);let r=e*.44;n.noStroke(),n.fill("#090508"),n.circle(0,7,r*2+20);let s=n.drawingContext,i=s.createLinearGradient(-r,-r,r,r);i.addColorStop(0,"#94602b"),i.addColorStop(.25,"#ffe9ab"),i.addColorStop(.55,"#cb9947"),i.addColorStop(.8,"#fff0bb"),i.addColorStop(1,"#94602b"),s.fillStyle=i,n.circle(0,0,r*2+16),n.fill("#51131d"),n.circle(0,0,r*2-3),n.push(),n.rotate(yi);let o=Hn.length;for(let c=0;c<o;c++){let u=Hn[c],l=c*n.TWO_PI/o,B=(c+1)*n.TWO_PI/o;n.fill(["#f0dfb0","#9c2230","#d8a44c"][u]),n.stroke("#eac87e"),n.strokeWeight(1),n.arc(0,0,r*2-14,r*2-14,l,B,n.PIE),n.push(),n.rotate((l+B)/2),n.translate(r*.66,0),n.rotate(n.HALF_PI),n.noStroke(),n.fill(u===1?"#ffedc0":"#642719"),n.textAlign(n.CENTER,n.CENTER),n.textFont("serif"),n.textSize(o>12?12:22),n.text(Pe[u].label,0,0),n.pop()}n.pop(),n.noStroke();for(let c=0;c<36;c++){let u=c*n.TWO_PI/36,l=fa||Math.sin(c*.7+t/250)>.1;n.fill(l?"#fff0b2":"#9e6b33"),n.circle(Math.cos(u)*(r+3),Math.sin(u)*(r+3),4)}n.fill("#e7bd70"),n.circle(0,0,65),n.fill("#6b1522"),n.circle(0,0,55),n.fill("#fbe5a4"),n.textFont("serif"),n.textAlign(n.CENTER,n.CENTER),n.textSize(28),n.text("\u798F",0,-1),n.fill("#fce8ab"),n.stroke("#8b552c"),n.strokeWeight(1),n.triangle(-11,-r-14,11,-r-14,0,-r+15),n.pop()}}),new p5(n=>{n.setup=()=>{n.createCanvas(V("phone").clientWidth,V("phone").clientHeight).parent("fx"),n.pixelDensity(1),n.frameRate(30)},n.windowResized=()=>n.resizeCanvas(V("phone").clientWidth,V("phone").clientHeight),n.draw=()=>{if(n.clear(),!(wt!=="result"||fa||performance.now()-Xy>6500))for(let e of Cp)e.x+=e.vx,e.y+=e.vy,e.rot+=.04,n.push(),n.translate(e.x*n.width/430,e.y),n.rotate(e.rot),n.noStroke(),n.fill(e.color),n.rect(0,0,e.size,e.size*1.8),n.pop()}}));var fp=0;Uy(n=>{let e=++fp;if(ut=null,da=!1,$t=null,wi=null,Yt=!0,V("account-tools").hidden=!n,V("admin-button").hidden=!n,V("pin-input").value="",V("login-password").value="",!n){de=[],Pe=[],Ne=[],Br=new Set,V("tickets").replaceChildren(),V("history-list").replaceChildren(),V("people-fields").replaceChildren(),qe("login"),Dt("\u540C\u3058\u30A2\u30AB\u30A6\u30F3\u30C8\u3067\u30ED\u30B0\u30A4\u30F3\u3059\u308B\u3068\u7AEF\u672B\u9593\u3067\u540C\u671F\u3057\u307E\u3059\u3002"),Qt();return}Dt("\u30AF\u30E9\u30A6\u30C9\u306E\u30C7\u30FC\u30BF\u3092\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059\u2026"),qe("migration"),V("initialize-cloud").disabled=!0,Gy((t,r)=>{if(e===fp){if(da=r,!r){Qt();return}if(t)ga(t),Dt("\u540C\u671F\u6E08\u307F \xB7 \u62BD\u9078\u3068\u914D\u5E03\u72B6\u6CC1\u3092\u7AEF\u672B\u9593\u3067\u5171\u6709\u3057\u307E\u3059\u3002");else{qe("migration"),V("initialize-cloud").disabled=!1;let s=null;try{s=localStorage.getItem(Ku)}catch{}V("migration-copy").textContent=s?"\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u30FC\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u3092\u30AF\u30E9\u30A6\u30C9\u3078\u79FB\u884C\u3057\u307E\u3059\u3002\u5143\u30C7\u30FC\u30BF\u306F\u7AEF\u672B\u306B\u6B8B\u308A\u307E\u3059\u3002":"\u307E\u3060\u62BD\u9078\u4F1A\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u521D\u671F\u8A2D\u5B9A\u3067\u4F5C\u6210\u3057\u3066\u304B\u3089\u53C2\u52A0\u8005\u3092\u7DE8\u96C6\u3067\u304D\u307E\u3059\u3002",V("initialize-cloud").textContent=s?"\u3053\u306E\u7AEF\u672B\u306E\u30C7\u30FC\u30BF\u3092\u79FB\u884C\u3059\u308B":"\u62BD\u9078\u4F1A\u3092\u4F5C\u6210\u3059\u308B",Dt("\u521D\u56DE\u8A2D\u5B9A\u304C\u5FC5\u8981\u3067\u3059\u3002")}Qt()}},t=>{e===fp&&(da=!1,Qt(),gn(t))})});V("login-form").onsubmit=async n=>{n.preventDefault();let e=n.submitter;V("login-error").textContent="",V("login-submit").disabled=!0,V("register-submit").disabled=!0;try{let t=V("login-email").value.trim(),r=V("login-password").value;await(e?.id==="register-submit"?qy:Hy)(t,r)}catch(t){V("login-error").textContent=Ba(t)}finally{V("login-submit").disabled=!1,V("register-submit").disabled=!1}};V("password-reset").onclick=async()=>{try{await Ky(V("login-email").value.trim()),V("login-error").textContent="\u30D1\u30B9\u30EF\u30FC\u30C9\u518D\u8A2D\u5B9A\u30E1\u30FC\u30EB\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}catch(n){V("login-error").textContent=Ba(n)}};V("sign-out").onclick=async()=>{if(!(He||Ve))try{await jy()}catch(n){gn(n)}};V("reload-cloud").onclick=()=>{!He&&!Ve&&location.reload()};function av(){return{version:1,people:$y.map((n,e)=>({name:n,base:[3e3,3e3,2e3,2e3,1e3,1e3][e]})),prizes:[{label:"\u5C0F\u5409",slots:3,bonus:0},{label:"\u4E2D\u5409",slots:2,bonus:1e3},{label:"\u5927\u5409",slots:1,bonus:2e3}],mode:"remove",results:[],paid:[],current:0}}async function aw(n){if(!(He||!navigator.onLine)){Number.isInteger(n.current)&&n.people[n.current]&&(pt=n.current),He=!0,Qt(),V("initialize-cloud").disabled=!0;try{let e=await zy(n);Dt(e?"\u30AF\u30E9\u30A6\u30C9\u3078\u306E\u4FDD\u5B58\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F\u3002":"\u30AF\u30E9\u30A6\u30C9\u306B\u65E2\u5B58\u306E\u62BD\u9078\u4F1A\u304C\u3042\u308B\u305F\u3081\u3001\u4E0A\u66F8\u304D\u3057\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}catch(e){gn(e)}finally{if(He=!1,V("initialize-cloud").disabled=!1,$t){let e=$t;$t=null,ga(e)}Qt()}}}V("initialize-cloud").onclick=async()=>{try{let n;try{n=localStorage.getItem(Ku)}catch{throw Error("\u7AEF\u672B\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u3092\u8AAD\u3081\u307E\u305B\u3093\u3002\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7JSON\u304B\u3089\u79FB\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}await aw(n?_i(JSON.parse(n)):av())}catch(n){gn(n)}};function cw(n,e){let t=URL.createObjectURL(new Blob([JSON.stringify(n,null,2)],{type:"application/json"})),r=document.createElement("a");r.href=t,r.download=e,r.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}V("export-cloud").onclick=()=>{try{if(ut)cw(ha(ut,pt),"otoshidama-cloud-backup.json");else throw Error("\u540C\u671F\u5F8C\u306B\u4FDD\u5B58\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}catch(n){gn(n)}};V("export-local").onclick=()=>{try{let n=localStorage.getItem(Ku);if(!n)throw Error("\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u30FC\u306B\u65E7\u30C7\u30FC\u30BF\u306F\u3042\u308A\u307E\u305B\u3093\u3002");cw(JSON.parse(n),"otoshidama-local-backup.json")}catch(n){gn(n)}};V("import-file").onchange=async n=>{let e=n.target.files[0];if(e)try{if(e.size>2e5)throw Error("\u30D5\u30A1\u30A4\u30EB\u304C\u5927\u304D\u3059\u304E\u307E\u3059\u3002");if(ut?.phase==="ready")throw Error("\u30AF\u30E9\u30A6\u30C9\u306B\u62BD\u9078\u4F1A\u304C\u3042\u308B\u305F\u3081\u4E0A\u66F8\u304D\u3067\u304D\u307E\u305B\u3093\u3002\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3078\u79FB\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002");await aw(_i(JSON.parse(await e.text())))}catch(t){gn(t)}finally{n.target.value=""}};addEventListener("offline",Qt);addEventListener("online",()=>{Qt(),da&&ut&&Dt("\u518D\u63A5\u7D9A\u3057\u307E\u3057\u305F\u3002\u66F4\u65B0\u306F\u30B5\u30FC\u30D0\u30FC\u3067\u78BA\u8A8D\u3057\u3066\u304B\u3089\u78BA\u5B9A\u3057\u307E\u3059\u3002")});
