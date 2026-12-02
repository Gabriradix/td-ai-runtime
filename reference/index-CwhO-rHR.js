(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function r(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=r(a);fetch(a.href,s)}})();/*!
 * ONNX Runtime Web v1.22.0
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var rn=Object.defineProperty,Ym=Object.getOwnPropertyDescriptor,Jm=Object.getOwnPropertyNames,eg=Object.prototype.hasOwnProperty,tg=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),P=(e,t)=>()=>(e&&(t=e(e=0)),t),Ht=(e,t)=>{for(var r in t)rn(e,r,{get:t[r],enumerable:!0})},rg=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Jm(t))!eg.call(e,a)&&a!==r&&rn(e,a,{get:()=>t[a],enumerable:!(i=Ym(t,a))||i.enumerable});return e},yr=e=>rg(rn({},"__esModule",{value:!0}),e),Jt,gt,qt,Fs,Nd,Md=P(()=>{Jt=new Map,gt=[],qt=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=Jt.get(e);if(i===void 0)Jt.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let a=gt.indexOf(e);a!==-1&&gt.splice(a,1);for(let s=0;s<gt.length;s++)if(Jt.get(gt[s]).priority<=r){gt.splice(s,0,e);return}gt.push(e)}return}throw new TypeError("not a valid backend")},Fs=async e=>{let t=Jt.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Nd=async e=>{let t=e.executionProviders||[],r=t.map(l=>typeof l=="string"?l:l.name),i=r.length===0?gt:r,a,s=[],n=new Set;for(let l of i){let d=await Fs(l);typeof d=="string"?s.push({name:l,err:d}):(a||(a=d),a===d&&n.add(l))}if(!a)throw new Error(`no available backend found. ERR: ${s.map(l=>`[${l.name}] ${l.err}`).join(", ")}`);for(let{name:l,err:d}of s)r.includes(l)&&console.warn(`removing requested execution provider "${l}" from session options because it is not available: ${d}`);let o=t.filter(l=>n.has(typeof l=="string"?l:l.name));return[a,new Proxy(e,{get:(l,d)=>d==="executionProviders"?o:Reflect.get(l,d)})]}}),ig=P(()=>{Md()}),Dd,ag=P(()=>{Dd="1.22.0"}),Ci,Ve,Pd=P(()=>{ag(),Ci="warning",Ve={wasm:{},webgl:{},webgpu:{},versions:{common:Dd},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Ci=e}},get logLevel(){return Ci}},Object.defineProperty(Ve,"logLevel",{enumerable:!0})}),he,ng=P(()=>{Pd(),he=Ve}),Ud,qd,sg=P(()=>{Ud=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let a,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],s=e.dims[3]):(a=e.dims[3],s=e.dims[2]);let n=t?.format!==void 0?t.format:"RGB",o=t?.norm,l,d;o===void 0||o.mean===void 0?l=[255,255,255,255]:typeof o.mean=="number"?l=[o.mean,o.mean,o.mean,o.mean]:(l=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(l[3]=o.mean[3])),o===void 0||o.bias===void 0?d=[0,0,0,0]:typeof o.bias=="number"?d=[o.bias,o.bias,o.bias,o.bias]:(d=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(d[3]=o.bias[3]));let c=s*a,f=0,h=c,y=c*2,g=-1;n==="RGBA"?(f=0,h=c,y=c*2,g=c*3):n==="RGB"?(f=0,h=c,y=c*2):n==="RBG"&&(f=0,y=c,h=c*2);for(let b=0;b<s;b++)for(let k=0;k<a;k++){let $=(e.data[f++]-d[0])*l[0],w=(e.data[h++]-d[1])*l[1],S=(e.data[y++]-d[2])*l[2],x=g===-1?255:(e.data[g++]-d[3])*l[3];i.fillStyle="rgba("+$+","+w+","+S+","+x+")",i.fillRect(k,b,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},qd=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let a,s,n;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],s=e.dims[1],n=e.dims[3]):(a=e.dims[3],s=e.dims[2],n=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",l=t?.norm,d,c;l===void 0||l.mean===void 0?d=[255,255,255,255]:typeof l.mean=="number"?d=[l.mean,l.mean,l.mean,l.mean]:(d=[l.mean[0],l.mean[1],l.mean[2],255],l.mean[3]!==void 0&&(d[3]=l.mean[3])),l===void 0||l.bias===void 0?c=[0,0,0,0]:typeof l.bias=="number"?c=[l.bias,l.bias,l.bias,l.bias]:(c=[l.bias[0],l.bias[1],l.bias[2],0],l.bias[3]!==void 0&&(c[3]=l.bias[3]));let f=s*a;if(t!==void 0&&(t.format!==void 0&&n===4&&t.format!=="RGBA"||n===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let h=4,y=0,g=1,b=2,k=3,$=0,w=f,S=f*2,x=-1;o==="RGBA"?($=0,w=f,S=f*2,x=f*3):o==="RGB"?($=0,w=f,S=f*2):o==="RBG"&&($=0,S=f,w=f*2),i=r.createImageData(a,s);for(let T=0;T<s*a;y+=h,g+=h,b+=h,k+=h,T++)i.data[y]=(e.data[$++]-c[0])*d[0],i.data[g]=(e.data[w++]-c[1])*d[1],i.data[b]=(e.data[S++]-c[2])*d[2],i.data[k]=x===-1?255:(e.data[x++]-c[3])*d[3]}else throw new Error("Can not access image data");return i}}),Or,Wd,Ld,Vd,Gd,Hd,og=P(()=>{an(),Or=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,a=t.norm??{mean:255,bias:0},s,n;typeof a.mean=="number"?s=[a.mean,a.mean,a.mean,a.mean]:s=[a.mean[0],a.mean[1],a.mean[2],a.mean[3]??255],typeof a.bias=="number"?n=[a.bias,a.bias,a.bias,a.bias]:n=[a.bias[0],a.bias[1],a.bias[2],a.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",l=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",d=r*i,c=l==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),f=4,h=0,y=1,g=2,b=3,k=0,$=d,w=d*2,S=-1;o==="RGB"&&(f=3,h=0,y=1,g=2,b=-1),l==="RGBA"?S=d*3:l==="RBG"?(k=0,w=d,$=d*2):l==="BGR"&&(w=0,$=d,k=d*2);for(let x=0;x<d;x++,h+=f,g+=f,y+=f,b+=f)c[k++]=(e[h]+n[0])/s[0],c[$++]=(e[y]+n[1])/s[1],c[w++]=(e[g]+n[2])/s[2],S!==-1&&b!==-1&&(c[S++]=(e[b]+n[3])/s[3]);return l==="RGBA"?new De("float32",c,[1,4,r,i]):new De("float32",c,[1,3,r,i])},Wd=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,a=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,s=typeof e=="string",n,o=t??{},l=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=c=>typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||c instanceof OffscreenCanvas?c.getContext("2d"):null;if(r){let c=l();c.width=e.width,c.height=e.height;let f=d(c);if(f!=null){let h=e.height,y=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(h=t.resizedHeight,y=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=h,o.width=y}else o.tensorFormat="RGBA",o.height=h,o.width=y;f.drawImage(e,0,0),n=f.getImageData(0,0,y,h).data}else throw new Error("Can not access image data")}else if(i){let c,f;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(c=t.resizedHeight,f=t.resizedWidth):(c=e.height,f=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=c,o.width=f,t!==void 0){let h=l();h.width=f,h.height=c;let y=d(h);if(y!=null)y.putImageData(e,0,0),n=y.getImageData(0,0,f,c).data;else throw new Error("Can not access image data")}else n=e.data}else if(a){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let c=l();c.width=e.width,c.height=e.height;let f=d(c);if(f!=null){let h=e.height,y=e.width;return f.drawImage(e,0,0,y,h),n=f.getImageData(0,0,y,h).data,o.height=h,o.width=y,Or(n,o)}else throw new Error("Can not access image data")}else{if(s)return new Promise((c,f)=>{let h=l(),y=d(h);if(!e||!y)return f();let g=new Image;g.crossOrigin="Anonymous",g.src=e,g.onload=()=>{h.width=g.width,h.height=g.height,y.drawImage(g,0,0,h.width,h.height);let b=y.getImageData(0,0,h.width,h.height);o.height=h.height,o.width=h.width,c(Or(b.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(n!==void 0)return Or(n,o);throw new Error("Input data provided is not supported - aborted tensor creation")},Ld=(e,t)=>{let{width:r,height:i,download:a,dispose:s}=t,n=[1,i,r,4];return new De({location:"texture",type:"float32",texture:e,dims:n,download:a,dispose:s})},Vd=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:s}=t;return new De({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:a,dispose:s})},Gd=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:s}=t;return new De({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:a,dispose:s})},Hd=(e,t,r)=>new De({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),Ct,dr,zi,Fd,ug=P(()=>{Ct=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),dr=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),zi=!1,Fd=()=>{if(!zi){zi=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,i=typeof r<"u"&&r.from;e&&(Ct.set("int64",BigInt64Array),dr.set(BigInt64Array,"int64")),t&&(Ct.set("uint64",BigUint64Array),dr.set(BigUint64Array,"uint64")),i?(Ct.set("float16",r),dr.set(r,"float16")):Ct.set("float16",Uint16Array)}}}),jd,Kd,lg=P(()=>{an(),jd=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},Kd=(e,t)=>{switch(e.location){case"cpu":return new De(e.type,e.data,t);case"cpu-pinned":return new De({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new De({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new De({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new De({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),De,an=P(()=>{sg(),og(),ug(),lg(),De=class{constructor(e,t,r){Fd();let i,a;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,a=e.dims,e.location){case"cpu-pinned":{let n=Ct.get(i);if(!n)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof n))throw new TypeError(`buffer should be of type ${n.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let n,o;if(typeof e=="string")if(i=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");n=t}else{let l=Ct.get(e);if(l===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&l===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${l.name} as data.`);e==="uint64"||e==="int64"?n=l.from(t,BigInt):n=l.from(t)}else if(t instanceof l)n=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")n=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&l!==Uint16Array)n=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${l}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let l=typeof e[0];if(l==="string")i="string",n=e;else if(l==="boolean")i="bool",n=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${l}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",n=Uint8Array.from(e);else{let l=dr.get(e.constructor);if(l===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=l,n=e}if(o===void 0)o=[n.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");a=o,this.cpuData=n,this.dataLocation="cpu"}let s=jd(a);if(this.cpuData&&s!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(s/2)===this.cpuData.length))throw new Error(`Tensor's size(${s}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=a,this.size=s}static async fromImage(e,t){return Wd(e,t)}static fromTexture(e,t){return Ld(e,t)}static fromGpuBuffer(e,t){return Vd(e,t)}static fromMLTensor(e,t){return Gd(e,t)}static fromPinnedBuffer(e,t,r){return Hd(e,t,r)}toDataURL(e){return Ud(this,e)}toImageData(e){return qd(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Kd(this,e)}}}),Be,Zd=P(()=>{an(),Be=De}),Zr,Oi,at,Ye,Qd=P(()=>{Pd(),Zr=(e,t)=>{(typeof Ve.trace>"u"?!Ve.wasm.trace:!Ve.trace)||console.timeStamp(`${e}::ORT::${t}`)},Oi=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let a=0;a<r.length;a++){if(i&&!r[a].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(s+=`::${t}`),Zr("CPU",s);return}r[a].includes("TRACE_FUNC")&&(i=!0)}},at=e=>{(typeof Ve.trace>"u"?!Ve.wasm.trace:!Ve.trace)||Oi("BEGIN",e)},Ye=e=>{(typeof Ve.trace>"u"?!Ve.wasm.trace:!Ve.trace)||Oi("END",e)}}),Xd,dg=P(()=>{Md(),Zd(),Qd(),Xd=class Yd{constructor(t){this.handler=t}async run(t,r,i){at();let a={},s={};if(typeof t!="object"||t===null||t instanceof Be||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let n=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof Be)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");n=!1;for(let d of r){if(typeof d!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(d)===-1)throw new RangeError(`'fetches' contains invalid output name: ${d}.`);a[d]=null}if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let d=!1,c=Object.getOwnPropertyNames(r);for(let f of this.outputNames)if(c.indexOf(f)!==-1){let h=r[f];(h===null||h instanceof Be)&&(d=!0,n=!1,a[f]=h)}if(d){if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else s=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let d of this.inputNames)if(typeof t[d]>"u")throw new Error(`input '${d}' is missing in 'feeds'.`);if(n)for(let d of this.outputNames)a[d]=null;let o=await this.handler.run(t,a,s),l={};for(let d in o)if(Object.hasOwnProperty.call(o,d)){let c=o[d];c instanceof Be?l[d]=c:l[d]=new Be(c.type,c.data,c.dims)}return Ye(),l}async release(){return this.handler.dispose()}static async create(t,r,i,a){at();let s,n={};if(typeof t=="string"){if(s=t,typeof r=="object"&&r!==null)n=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(s=t,typeof r=="object"&&r!==null)n=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let c=t,f=0,h=t.byteLength;if(typeof r=="object"&&r!==null)n=r;else if(typeof r=="number"){if(f=r,!Number.isSafeInteger(f))throw new RangeError("'byteOffset' must be an integer.");if(f<0||f>=c.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${c.byteLength}).`);if(h=t.byteLength-f,typeof i=="number"){if(h=i,!Number.isSafeInteger(h))throw new RangeError("'byteLength' must be an integer.");if(h<=0||f+h>c.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${c.byteLength-f}].`);if(typeof a=="object"&&a!==null)n=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");s=new Uint8Array(c,f,h)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,l]=await Nd(n),d=await o.createInferenceSessionHandler(s,l);return Ye(),new Yd(d)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),hr,pg=P(()=>{dg(),hr=Xd}),cg=P(()=>{}),fg=P(()=>{}),hg=P(()=>{}),mg=P(()=>{}),gg={};Ht(gg,{InferenceSession:()=>hr,TRACE:()=>Zr,TRACE_FUNC_BEGIN:()=>at,TRACE_FUNC_END:()=>Ye,Tensor:()=>Be,env:()=>he,registerBackend:()=>qt});var Je=P(()=>{ig(),ng(),pg(),Zd(),cg(),fg(),Qd(),hg(),mg()}),nn=P(()=>{}),Jd={};Ht(Jd,{default:()=>ep});var Ai,Bi,ep,yg=P(()=>{sh(),Nt(),sn(),Ai="ort-wasm-proxy-worker",Bi=globalThis.self?.name===Ai,Bi&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":on(r.wasm).then(()=>{kn(r).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})})},i=>{postMessage({type:t,err:i})});break;case"init-ep":{let{epName:i,env:a}=r;Sn(a,i).then(()=>{postMessage({type:t})},s=>{postMessage({type:t,err:s})});break}case"copy-from":{let{buffer:i}=r,a=ri(i);postMessage({type:t,out:a});break}case"create":{let{model:i,options:a}=r;Tn(i,a).then(s=>{postMessage({type:t,out:s})},s=>{postMessage({type:t,err:s})});break}case"release":In(r),postMessage({type:t});break;case"run":{let{sessionId:i,inputIndices:a,inputs:s,outputIndices:n,options:o}=r;En(i,a,s,n,new Array(n.length).fill(null),o).then(l=>{l.some(d=>d[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:l},zn([...s,...l]))},l=>{postMessage({type:t,err:l})});break}case"end-profiling":Cn(r),postMessage({type:t});break;default:}}catch(i){postMessage({type:t,err:i})}}),ep=Bi?null:e=>new Worker(e??Me,{type:"module",name:Ai})}),tp={};Ht(tp,{default:()=>rp});var Ri,Ni,rp,js,_g=P(()=>{Ni=(Ri=import.meta.url,async function(e={}){var t,r,i=e,a=new Promise((u,p)=>{t=u,r=p}),s=typeof window=="object",n=typeof WorkerGlobalScope<"u",o=n&&self.name?.startsWith("em-pthread");i.mountExternalData=(u,p)=>{u.startsWith("./")&&(u=u.substring(2)),(i.Fb||(i.Fb=new Map)).set(u,p)},i.unmountExternalData=()=>{delete i.Fb};var l=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,qc:!0}).buffer.constructor;let d=u=>async(...p)=>{try{if(i.Gb)throw Error("Session already started");let m=i.Gb={ec:p[0],errors:[]},_=await u(...p);if(i.Gb!==m)throw Error("Session mismatch");i.Kb?.flush();let v=m.errors;if(0<v.length){let I=await Promise.all(v);if(I=I.filter(B=>B),0<I.length)throw Error(I.join(`
`))}return _}finally{i.Gb=null}};i.jsepInit=(u,p)=>{if(u==="webgpu"){[i.Kb,i.Vb,i.Zb,i.Lb,i.Yb,i.kb,i.$b,i.bc,i.Wb,i.Xb,i.ac]=p;let m=i.Kb;i.jsepRegisterBuffer=(_,v,I,B)=>m.registerBuffer(_,v,I,B),i.jsepGetBuffer=_=>m.getBuffer(_),i.jsepCreateDownloader=(_,v,I)=>m.createDownloader(_,v,I),i.jsepOnCreateSession=_=>{m.onCreateSession(_)},i.jsepOnReleaseSession=_=>{m.onReleaseSession(_)},i.jsepOnRunStart=_=>m.onRunStart(_),i.cc=(_,v)=>{m.upload(_,v)}}else if(u==="webnn"){let m=p[0];[i.oc,i.Ob,i.webnnEnsureTensor,i.Pb,i.webnnDownloadTensor]=p.slice(1),i.webnnReleaseTensorId=i.Ob,i.webnnUploadTensor=i.Pb,i.webnnOnRunStart=_=>m.onRunStart(_),i.webnnOnRunEnd=m.onRunEnd.bind(m),i.webnnRegisterMLContext=(_,v)=>{m.registerMLContext(_,v)},i.webnnOnReleaseSession=_=>{m.onReleaseSession(_)},i.webnnCreateMLTensorDownloader=(_,v)=>m.createMLTensorDownloader(_,v),i.webnnRegisterMLTensor=(_,v,I,B)=>m.registerMLTensor(_,v,I,B),i.webnnCreateMLContext=_=>m.createMLContext(_),i.webnnRegisterMLConstant=(_,v,I,B,D,L)=>m.registerMLConstant(_,v,I,B,D,i.Fb,L),i.webnnRegisterGraphInput=m.registerGraphInput.bind(m),i.webnnIsGraphInput=m.isGraphInput.bind(m),i.webnnRegisterGraphOutput=m.registerGraphOutput.bind(m),i.webnnIsGraphOutput=m.isGraphOutput.bind(m),i.webnnCreateTemporaryTensor=m.createTemporaryTensor.bind(m),i.webnnIsGraphInputOutputTypeSupported=m.isGraphInputOutputTypeSupported.bind(m)}};let c=()=>{let u=(p,m,_)=>(...v)=>{let I=tt,B=m?.();v=p(...v);let D=m?.();return B!==D&&(p=D,_(B),m=_=null),tt!=I?new Promise((L,K)=>{$i={resolve:L,reject:K}}):v};(()=>{for(let p of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])i[p]=u(i[p],()=>i[p],m=>i[p]=m)})(),d!==void 0&&(i._OrtRun=d(i._OrtRun),i._OrtRunWithBinding=d(i._OrtRunWithBinding)),c=void 0};i.asyncInit=()=>{c?.()};var f,h,y=Object.assign({},i),g=(u,p)=>{throw p},b="";(s||n)&&(n?b=self.location.href:typeof document<"u"&&document.currentScript&&(b=document.currentScript.src),Ri&&(b=Ri),b=b.startsWith("blob:")?"":b.slice(0,b.replace(/[?#].*/,"").lastIndexOf("/")+1),n&&(h=u=>{var p=new XMLHttpRequest;return p.open("GET",u,!1),p.responseType="arraybuffer",p.send(null),new Uint8Array(p.response)}),f=async u=>{if(j(u))return new Promise((m,_)=>{var v=new XMLHttpRequest;v.open("GET",u,!0),v.responseType="arraybuffer",v.onload=()=>{v.status==200||v.status==0&&v.response?m(v.response):_(v.status)},v.onerror=_,v.send(null)});var p=await fetch(u,{credentials:"same-origin"});if(p.ok)return p.arrayBuffer();throw Error(p.status+" : "+p.url)});var k=console.log.bind(console),$=console.error.bind(console),w=k,S=$;Object.assign(i,y),y=null;var x,T,C,E,z,M,U,Q,F,ee,q,re,X,V=i.wasmBinary,oe=!1,j=u=>u.startsWith("file://");function ue(){return x.buffer!=E.buffer&&$e(),E}function N(){return x.buffer!=E.buffer&&$e(),z}function W(){return x.buffer!=E.buffer&&$e(),M}function te(){return x.buffer!=E.buffer&&$e(),U}function A(){return x.buffer!=E.buffer&&$e(),Q}function ie(){return x.buffer!=E.buffer&&$e(),F}function Ce(){return x.buffer!=E.buffer&&$e(),ee}function qe(){return x.buffer!=E.buffer&&$e(),X}if(o){let u=function(p){try{var m=p.data,_=m.Cb;if(_==="load"){let v=[];self.onmessage=I=>v.push(I),self.startWorker=()=>{postMessage({Cb:"loaded"});for(let I of v)u(I);self.onmessage=u};for(let I of m.Sb)i[I]&&!i[I].proxy||(i[I]=(...B)=>{postMessage({Cb:"callHandler",Rb:I,args:B})},I=="print"&&(w=i[I]),I=="printErr"&&(S=i[I]));x=m.lc,$e(),ve(m.mc)}else if(_==="run"){Rh(m.Bb),Si(m.Bb,0,0,1,0,0),qn(),bi(m.Bb),ye||(Rs(),ye=!0);try{Nh(m.hc,m.Ib)}catch(v){if(v!="unwind")throw v}}else m.target!=="setimmediate"&&(_==="checkMailbox"?ye&&wr():_&&(S(`worker: received unknown command ${_}`),S(m)))}catch(v){throw Ns(),v}};var ve,ye=!1;S=function(...p){p=p.join(" "),console.error(p)},self.alert=function(...p){postMessage({Cb:"alert",text:p.join(" "),jc:Er()})},self.onunhandledrejection=p=>{throw p.reason||p},self.onmessage=u}function $e(){var u=x.buffer;i.HEAP8=E=new Int8Array(u),i.HEAP16=M=new Int16Array(u),i.HEAPU8=z=new Uint8Array(u),i.HEAPU16=U=new Uint16Array(u),i.HEAP32=Q=new Int32Array(u),i.HEAPU32=F=new Uint32Array(u),i.HEAPF32=ee=new Float32Array(u),i.HEAPF64=X=new Float64Array(u),i.HEAP64=q=new BigInt64Array(u),i.HEAPU64=re=new BigUint64Array(u)}function br(){o?startWorker(i):Y.Da()}o||(x=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),$e());var jt,Kt=0,Zt=null;function Bn(){if(--Kt==0&&Zt){var u=Zt;Zt=null,u()}}function dt(u){throw S(u="Aborted("+u+")"),oe=!0,u=new WebAssembly.RuntimeError(u+". Build with -sASSERTIONS for more info."),r(u),u}function Rn(){return{a:{L:Bh,Aa:Ah,b:Dh,$:Gn,A:jn,pa:Kn,X:Qn,Z:Xn,qa:Yn,na:Jn,ga:es,ma:ts,J:rs,Y:is,V:as,oa:ns,W:ss,va:Ph,E:Uh,Q:qh,O:Lh,D:Gh,v:Hh,r:Fh,P:jh,z:em,R:tm,ja:rm,T:im,aa:am,M:nm,F:sm,ia:bi,sa:om,t:um,Ca:lm,w:cm,o:fm,m:mm,c:gi,Ba:gm,n:ym,j:wm,u:$m,p:vm,f:xm,s:km,l:Sm,e:Tm,k:Im,h:Em,g:Cm,d:zm,da:Om,ea:Am,fa:Bm,ba:ws,ca:$s,N:vs,xa:Nm,ua:Dm,i:Pm,C:Um,G:qm,ta:Mm,x:Wm,ra:Lm,U:Vm,q:Rm,y:Gm,K:Hm,S:Fm,za:jm,ya:Km,ka:Ts,la:Is,_:ci,B:Es,I:Cs,ha:zs,H:Os,a:x,wa:pi}}}var ui={840156:(u,p,m,_,v)=>{if(i===void 0||!i.Fb)return 1;if((u=xe(Number(u>>>0))).startsWith("./")&&(u=u.substring(2)),!(u=i.Fb.get(u)))return 2;if(p=Number(p>>>0),m=Number(m>>>0),_=Number(_>>>0),p+m>u.byteLength)return 3;try{let I=u.subarray(p,p+m);switch(v){case 0:N().set(I,_>>>0);break;case 1:i.nc?i.nc(_,I):i.cc(_,I);break;default:return 4}return 0}catch{return 4}},840980:(u,p,m)=>{i.Pb(u,N().subarray(p>>>0,p+m>>>0))},841044:()=>i.oc(),841086:u=>{i.Ob(u)},841123:()=>{i.Wb()},841154:()=>{i.Xb()},841183:()=>{i.ac()},841208:u=>i.Vb(u),841241:u=>i.Zb(u),841273:(u,p,m)=>{i.Lb(Number(u),Number(p),Number(m),!0)},841336:(u,p,m)=>{i.Lb(Number(u),Number(p),Number(m))},841393:()=>typeof wasmOffsetConverter<"u",841450:u=>{i.kb("Abs",u,void 0)},841501:u=>{i.kb("Neg",u,void 0)},841552:u=>{i.kb("Floor",u,void 0)},841605:u=>{i.kb("Ceil",u,void 0)},841657:u=>{i.kb("Reciprocal",u,void 0)},841715:u=>{i.kb("Sqrt",u,void 0)},841767:u=>{i.kb("Exp",u,void 0)},841818:u=>{i.kb("Erf",u,void 0)},841869:u=>{i.kb("Sigmoid",u,void 0)},841924:(u,p,m)=>{i.kb("HardSigmoid",u,{alpha:p,beta:m})},842003:u=>{i.kb("Log",u,void 0)},842054:u=>{i.kb("Sin",u,void 0)},842105:u=>{i.kb("Cos",u,void 0)},842156:u=>{i.kb("Tan",u,void 0)},842207:u=>{i.kb("Asin",u,void 0)},842259:u=>{i.kb("Acos",u,void 0)},842311:u=>{i.kb("Atan",u,void 0)},842363:u=>{i.kb("Sinh",u,void 0)},842415:u=>{i.kb("Cosh",u,void 0)},842467:u=>{i.kb("Asinh",u,void 0)},842520:u=>{i.kb("Acosh",u,void 0)},842573:u=>{i.kb("Atanh",u,void 0)},842626:u=>{i.kb("Tanh",u,void 0)},842678:u=>{i.kb("Not",u,void 0)},842729:(u,p,m)=>{i.kb("Clip",u,{min:p,max:m})},842798:u=>{i.kb("Clip",u,void 0)},842850:(u,p)=>{i.kb("Elu",u,{alpha:p})},842908:u=>{i.kb("Gelu",u,void 0)},842960:u=>{i.kb("Relu",u,void 0)},843012:(u,p)=>{i.kb("LeakyRelu",u,{alpha:p})},843076:(u,p)=>{i.kb("ThresholdedRelu",u,{alpha:p})},843146:(u,p)=>{i.kb("Cast",u,{to:p})},843204:u=>{i.kb("Add",u,void 0)},843255:u=>{i.kb("Sub",u,void 0)},843306:u=>{i.kb("Mul",u,void 0)},843357:u=>{i.kb("Div",u,void 0)},843408:u=>{i.kb("Pow",u,void 0)},843459:u=>{i.kb("Equal",u,void 0)},843512:u=>{i.kb("Greater",u,void 0)},843567:u=>{i.kb("GreaterOrEqual",u,void 0)},843629:u=>{i.kb("Less",u,void 0)},843681:u=>{i.kb("LessOrEqual",u,void 0)},843740:(u,p,m,_,v)=>{i.kb("ReduceMean",u,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},843915:(u,p,m,_,v)=>{i.kb("ReduceMax",u,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844089:(u,p,m,_,v)=>{i.kb("ReduceMin",u,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844263:(u,p,m,_,v)=>{i.kb("ReduceProd",u,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844438:(u,p,m,_,v)=>{i.kb("ReduceSum",u,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844612:(u,p,m,_,v)=>{i.kb("ReduceL1",u,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844785:(u,p,m,_,v)=>{i.kb("ReduceL2",u,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844958:(u,p,m,_,v)=>{i.kb("ReduceLogSum",u,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},845135:(u,p,m,_,v)=>{i.kb("ReduceSumSquare",u,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},845315:(u,p,m,_,v)=>{i.kb("ReduceLogSumExp",u,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},845495:u=>{i.kb("Where",u,void 0)},845548:(u,p,m)=>{i.kb("Transpose",u,{perm:p?Array.from(A().subarray(Number(p)>>>0,Number(m)>>>0)):[]})},845672:(u,p,m,_)=>{i.kb("DepthToSpace",u,{blocksize:p,mode:xe(m),format:_?"NHWC":"NCHW"})},845805:(u,p,m,_)=>{i.kb("DepthToSpace",u,{blocksize:p,mode:xe(m),format:_?"NHWC":"NCHW"})},845938:(u,p,m,_,v,I,B,D,L,K,se,de,me,Te,Pt)=>{i.kb("ConvTranspose",u,{format:L?"NHWC":"NCHW",autoPad:p,dilations:[m],group:_,kernelShape:[v],pads:[I,B],strides:[D],wIsConst:()=>!!ue()[K>>>0],outputPadding:se?Array.from(A().subarray(Number(se)>>>0,Number(de)>>>0)):[],outputShape:me?Array.from(A().subarray(Number(me)>>>0,Number(Te)>>>0)):[],activation:xe(Pt)})},846371:(u,p,m,_,v,I,B,D,L,K,se,de,me,Te)=>{i.kb("ConvTranspose",u,{format:D?"NHWC":"NCHW",autoPad:p,dilations:Array.from(A().subarray(Number(m)>>>0,2+(Number(m)>>>0)>>>0)),group:_,kernelShape:Array.from(A().subarray(Number(v)>>>0,2+(Number(v)>>>0)>>>0)),pads:Array.from(A().subarray(Number(I)>>>0,4+(Number(I)>>>0)>>>0)),strides:Array.from(A().subarray(Number(B)>>>0,2+(Number(B)>>>0)>>>0)),wIsConst:()=>!!ue()[L>>>0],outputPadding:K?Array.from(A().subarray(Number(K)>>>0,Number(se)>>>0)):[],outputShape:de?Array.from(A().subarray(Number(de)>>>0,Number(me)>>>0)):[],activation:xe(Te)})},847032:(u,p,m,_,v,I,B,D,L,K,se,de,me,Te,Pt)=>{i.kb("ConvTranspose",u,{format:L?"NHWC":"NCHW",autoPad:p,dilations:[m],group:_,kernelShape:[v],pads:[I,B],strides:[D],wIsConst:()=>!!ue()[K>>>0],outputPadding:se?Array.from(A().subarray(Number(se)>>>0,Number(de)>>>0)):[],outputShape:me?Array.from(A().subarray(Number(me)>>>0,Number(Te)>>>0)):[],activation:xe(Pt)})},847465:(u,p,m,_,v,I,B,D,L,K,se,de,me,Te)=>{i.kb("ConvTranspose",u,{format:D?"NHWC":"NCHW",autoPad:p,dilations:Array.from(A().subarray(Number(m)>>>0,2+(Number(m)>>>0)>>>0)),group:_,kernelShape:Array.from(A().subarray(Number(v)>>>0,2+(Number(v)>>>0)>>>0)),pads:Array.from(A().subarray(Number(I)>>>0,4+(Number(I)>>>0)>>>0)),strides:Array.from(A().subarray(Number(B)>>>0,2+(Number(B)>>>0)>>>0)),wIsConst:()=>!!ue()[L>>>0],outputPadding:K?Array.from(A().subarray(Number(K)>>>0,Number(se)>>>0)):[],outputShape:de?Array.from(A().subarray(Number(de)>>>0,Number(me)>>>0)):[],activation:xe(Te)})},848126:(u,p)=>{i.kb("GlobalAveragePool",u,{format:p?"NHWC":"NCHW"})},848217:(u,p,m,_,v,I,B,D,L,K,se,de,me,Te)=>{i.kb("AveragePool",u,{format:Te?"NHWC":"NCHW",auto_pad:p,ceil_mode:m,count_include_pad:_,storage_order:v,dilations:I?Array.from(A().subarray(Number(I)>>>0,Number(B)>>>0)):[],kernel_shape:D?Array.from(A().subarray(Number(D)>>>0,Number(L)>>>0)):[],pads:K?Array.from(A().subarray(Number(K)>>>0,Number(se)>>>0)):[],strides:de?Array.from(A().subarray(Number(de)>>>0,Number(me)>>>0)):[]})},848696:(u,p)=>{i.kb("GlobalAveragePool",u,{format:p?"NHWC":"NCHW"})},848787:(u,p,m,_,v,I,B,D,L,K,se,de,me,Te)=>{i.kb("AveragePool",u,{format:Te?"NHWC":"NCHW",auto_pad:p,ceil_mode:m,count_include_pad:_,storage_order:v,dilations:I?Array.from(A().subarray(Number(I)>>>0,Number(B)>>>0)):[],kernel_shape:D?Array.from(A().subarray(Number(D)>>>0,Number(L)>>>0)):[],pads:K?Array.from(A().subarray(Number(K)>>>0,Number(se)>>>0)):[],strides:de?Array.from(A().subarray(Number(de)>>>0,Number(me)>>>0)):[]})},849266:(u,p)=>{i.kb("GlobalMaxPool",u,{format:p?"NHWC":"NCHW"})},849353:(u,p,m,_,v,I,B,D,L,K,se,de,me,Te)=>{i.kb("MaxPool",u,{format:Te?"NHWC":"NCHW",auto_pad:p,ceil_mode:m,count_include_pad:_,storage_order:v,dilations:I?Array.from(A().subarray(Number(I)>>>0,Number(B)>>>0)):[],kernel_shape:D?Array.from(A().subarray(Number(D)>>>0,Number(L)>>>0)):[],pads:K?Array.from(A().subarray(Number(K)>>>0,Number(se)>>>0)):[],strides:de?Array.from(A().subarray(Number(de)>>>0,Number(me)>>>0)):[]})},849828:(u,p)=>{i.kb("GlobalMaxPool",u,{format:p?"NHWC":"NCHW"})},849915:(u,p,m,_,v,I,B,D,L,K,se,de,me,Te)=>{i.kb("MaxPool",u,{format:Te?"NHWC":"NCHW",auto_pad:p,ceil_mode:m,count_include_pad:_,storage_order:v,dilations:I?Array.from(A().subarray(Number(I)>>>0,Number(B)>>>0)):[],kernel_shape:D?Array.from(A().subarray(Number(D)>>>0,Number(L)>>>0)):[],pads:K?Array.from(A().subarray(Number(K)>>>0,Number(se)>>>0)):[],strides:de?Array.from(A().subarray(Number(de)>>>0,Number(me)>>>0)):[]})},850390:(u,p,m,_,v)=>{i.kb("Gemm",u,{alpha:p,beta:m,transA:_,transB:v})},850494:u=>{i.kb("MatMul",u,void 0)},850548:(u,p,m,_)=>{i.kb("ArgMax",u,{keepDims:!!p,selectLastIndex:!!m,axis:_})},850656:(u,p,m,_)=>{i.kb("ArgMin",u,{keepDims:!!p,selectLastIndex:!!m,axis:_})},850764:(u,p)=>{i.kb("Softmax",u,{axis:p})},850827:(u,p)=>{i.kb("Concat",u,{axis:p})},850887:(u,p,m,_,v)=>{i.kb("Split",u,{axis:p,numOutputs:m,splitSizes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},851043:u=>{i.kb("Expand",u,void 0)},851097:(u,p)=>{i.kb("Gather",u,{axis:Number(p)})},851168:(u,p)=>{i.kb("GatherElements",u,{axis:Number(p)})},851247:(u,p)=>{i.kb("GatherND",u,{batch_dims:Number(p)})},851326:(u,p,m,_,v,I,B,D,L,K,se)=>{i.kb("Resize",u,{antialias:p,axes:m?Array.from(A().subarray(Number(m)>>>0,Number(_)>>>0)):[],coordinateTransformMode:xe(v),cubicCoeffA:I,excludeOutside:B,extrapolationValue:D,keepAspectRatioPolicy:xe(L),mode:xe(K),nearestMode:xe(se)})},851688:(u,p,m,_,v,I,B)=>{i.kb("Slice",u,{starts:p?Array.from(A().subarray(Number(p)>>>0,Number(m)>>>0)):[],ends:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[],axes:I?Array.from(A().subarray(Number(I)>>>0,Number(B)>>>0)):[]})},851952:u=>{i.kb("Tile",u,void 0)},852004:(u,p,m)=>{i.kb("InstanceNormalization",u,{epsilon:p,format:m?"NHWC":"NCHW"})},852118:(u,p,m)=>{i.kb("InstanceNormalization",u,{epsilon:p,format:m?"NHWC":"NCHW"})},852232:u=>{i.kb("Range",u,void 0)},852285:(u,p)=>{i.kb("Einsum",u,{equation:xe(p)})},852366:(u,p,m,_,v)=>{i.kb("Pad",u,{mode:p,value:m,pads:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},852509:(u,p,m,_,v,I)=>{i.kb("BatchNormalization",u,{epsilon:p,momentum:m,spatial:!!v,trainingMode:!!_,format:I?"NHWC":"NCHW"})},852678:(u,p,m,_,v,I)=>{i.kb("BatchNormalization",u,{epsilon:p,momentum:m,spatial:!!v,trainingMode:!!_,format:I?"NHWC":"NCHW"})},852847:(u,p,m)=>{i.kb("CumSum",u,{exclusive:Number(p),reverse:Number(m)})},852944:(u,p,m)=>{i.kb("DequantizeLinear",u,{axis:p,blockSize:m})},853034:(u,p,m,_,v)=>{i.kb("GridSample",u,{align_corners:p,mode:xe(m),padding_mode:xe(_),format:v?"NHWC":"NCHW"})},853204:(u,p,m,_,v)=>{i.kb("GridSample",u,{align_corners:p,mode:xe(m),padding_mode:xe(_),format:v?"NHWC":"NCHW"})},853374:(u,p)=>{i.kb("ScatterND",u,{reduction:xe(p)})},853459:(u,p,m,_,v,I,B,D,L)=>{i.kb("Attention",u,{numHeads:p,isUnidirectional:m,maskFilterValue:_,scale:v,doRotary:I,qkvHiddenSizes:B?Array.from(A().subarray(Number(D)>>>0,Number(D)+B>>>0)):[],pastPresentShareBuffer:!!L})},853731:u=>{i.kb("BiasAdd",u,void 0)},853786:u=>{i.kb("BiasSplitGelu",u,void 0)},853847:u=>{i.kb("FastGelu",u,void 0)},853903:(u,p,m,_,v,I,B,D,L,K,se,de,me,Te,Pt,Xm)=>{i.kb("Conv",u,{format:de?"NHWC":"NCHW",auto_pad:p,dilations:m?Array.from(A().subarray(Number(m)>>>0,Number(_)>>>0)):[],group:v,kernel_shape:I?Array.from(A().subarray(Number(I)>>>0,Number(B)>>>0)):[],pads:D?Array.from(A().subarray(Number(D)>>>0,Number(L)>>>0)):[],strides:K?Array.from(A().subarray(Number(K)>>>0,Number(se)>>>0)):[],w_is_const:()=>!!ue()[Number(me)>>>0],activation:xe(Te),activation_params:Pt?Array.from(Ce().subarray(Number(Pt)>>>0,Number(Xm)>>>0)):[]})},854487:u=>{i.kb("Gelu",u,void 0)},854539:(u,p,m,_,v,I,B,D,L)=>{i.kb("GroupQueryAttention",u,{numHeads:p,kvNumHeads:m,scale:_,softcap:v,doRotary:I,rotaryInterleaved:B,smoothSoftmax:D,localWindowSize:L})},854756:(u,p,m,_)=>{i.kb("LayerNormalization",u,{axis:p,epsilon:m,simplified:!!_})},854867:(u,p,m,_)=>{i.kb("LayerNormalization",u,{axis:p,epsilon:m,simplified:!!_})},854978:(u,p,m,_,v,I)=>{i.kb("MatMulNBits",u,{k:p,n:m,accuracyLevel:_,bits:v,blockSize:I})},855105:(u,p,m,_,v,I)=>{i.kb("MultiHeadAttention",u,{numHeads:p,isUnidirectional:m,maskFilterValue:_,scale:v,doRotary:I})},855264:(u,p)=>{i.kb("QuickGelu",u,{alpha:p})},855328:(u,p,m,_,v)=>{i.kb("RotaryEmbedding",u,{interleaved:!!p,numHeads:m,rotaryEmbeddingDim:_,scale:v})},855467:(u,p,m)=>{i.kb("SkipLayerNormalization",u,{epsilon:p,simplified:!!m})},855569:(u,p,m)=>{i.kb("SkipLayerNormalization",u,{epsilon:p,simplified:!!m})},855671:(u,p,m,_)=>{i.kb("GatherBlockQuantized",u,{gatherAxis:p,quantizeAxis:m,blockSize:_})},855792:u=>{i.$b(u)},855826:(u,p)=>i.bc(Number(u),Number(p),i.Gb.ec,i.Gb.errors)};function Ah(u,p,m){return hs(async()=>{await i.Yb(Number(u),Number(p),Number(m))})}function Bh(){return typeof wasmOffsetConverter<"u"}class li{name="ExitStatus";constructor(p){this.message=`Program terminated with exit(${p})`,this.status=p}}var Nn=u=>{u.terminate(),u.onmessage=()=>{}},di=[],Mn=u=>{ct.length==0&&(Ln(),Wn(ct[0]));var p=ct.pop();if(!p)return 6;Qt.push(p),xt[u.Bb]=p,p.Bb=u.Bb;var m={Cb:"run",hc:u.fc,Ib:u.Ib,Bb:u.Bb};return p.postMessage(m,u.Nb),0},pt=0,_e=(u,p,...m)=>{for(var _=2*m.length,v=Ei(),I=Ii(8*_),B=I>>>3,D=0;D<m.length;D++){var L=m[D];typeof L=="bigint"?(q[B+2*D]=1n,q[B+2*D+1]=L):(q[B+2*D]=0n,qe()[B+2*D+1>>>0]=L)}return u=Ms(u,0,_,I,p),zr(v),u};function pi(u){if(o)return _e(0,1,u);if(C=u,!(0<pt)){for(var p of Qt)Nn(p);for(p of ct)Nn(p);ct=[],Qt=[],xt={},oe=!0}g(0,new li(u))}function Dn(u){if(o)return _e(1,0,u);ci(u)}var ci=u=>{if(C=u,o)throw Dn(u),"unwind";pi(u)},ct=[],Qt=[],Pn=[],xt={},Un=u=>{var p=u.Bb;delete xt[p],ct.push(u),Qt.splice(Qt.indexOf(u),1),u.Bb=0,Ds(p)};function qn(){Pn.forEach(u=>u())}var Wn=u=>new Promise(p=>{u.onmessage=v=>{var I=(v=v.data).Cb;if(v.Hb&&v.Hb!=Er()){var B=xt[v.Hb];B?B.postMessage(v,v.Nb):S(`Internal error! Worker sent a message "${I}" to target pthread ${v.Hb}, but that thread no longer exists!`)}else I==="checkMailbox"?wr():I==="spawnThread"?Mn(v):I==="cleanupThread"?Un(xt[v.ic]):I==="loaded"?(u.loaded=!0,p(u)):I==="alert"?alert(`Thread ${v.jc}: ${v.text}`):v.target==="setimmediate"?u.postMessage(v):I==="callHandler"?i[v.Rb](...v.args):I&&S(`worker sent an unknown command ${I}`)},u.onerror=v=>{throw S(`worker sent an error! ${v.filename}:${v.lineno}: ${v.message}`),v};var m,_=[];for(m of[])i.propertyIsEnumerable(m)&&_.push(m);u.postMessage({Cb:"load",Sb:_,lc:x,mc:T})});function Ln(){var u=new Worker((()=>{let p=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new p("ort.webgpu.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});ct.push(u)}var Rh=u=>{$e();var p=ie()[u+52>>>2>>>0];u=ie()[u+56>>>2>>>0],qs(p,p-u),zr(p)},Nh=(u,p)=>{pt=0,u=Ws(u,p),0<pt?C=u:Ti(u)};class Mh{constructor(p){this.Jb=p-24}}function Dh(u,p,m){var _=new Mh(u>>>=0);throw p>>>=0,m>>>=0,ie()[_.Jb+16>>>2>>>0]=0,ie()[_.Jb+4>>>2>>>0]=p,ie()[_.Jb+8>>>2>>>0]=m,u}function Vn(u,p,m,_){return o?_e(2,1,u,p,m,_):Gn(u,p,m,_)}function Gn(u,p,m,_){if(u>>>=0,m>>>=0,_>>>=0,l===void 0)return 6;var v=[];return o&&v.length===0?Vn(u,p>>>=0,m,_):(u={fc:m,Bb:u,Ib:_,Nb:v},o?(u.Cb="spawnThread",postMessage(u,v),0):Mn(u))}var Hn=typeof TextDecoder<"u"?new TextDecoder:void 0,Fn=(u,p=0,m=NaN)=>{var _=(p>>>=0)+m;for(m=p;u[m]&&!(m>=_);)++m;if(16<m-p&&u.buffer&&Hn)return Hn.decode(u.buffer instanceof ArrayBuffer?u.subarray(p,m):u.slice(p,m));for(_="";p<m;){var v=u[p++];if(128&v){var I=63&u[p++];if((224&v)==192)_+=String.fromCharCode((31&v)<<6|I);else{var B=63&u[p++];65536>(v=(240&v)==224?(15&v)<<12|I<<6|B:(7&v)<<18|I<<12|B<<6|63&u[p++])?_+=String.fromCharCode(v):(v-=65536,_+=String.fromCharCode(55296|v>>10,56320|1023&v))}}else _+=String.fromCharCode(v)}return _},xe=(u,p)=>(u>>>=0)?Fn(N(),u,p):"";function jn(u,p,m){return o?_e(3,1,u,p,m):0}function Kn(u,p){if(o)return _e(4,1,u,p)}var Zn=u=>{for(var p=0,m=0;m<u.length;++m){var _=u.charCodeAt(m);127>=_?p++:2047>=_?p+=2:55296<=_&&57343>=_?(p+=4,++m):p+=3}return p},Dt=(u,p,m)=>{var _=N();if(p>>>=0,0<m){var v=p;m=p+m-1;for(var I=0;I<u.length;++I){var B=u.charCodeAt(I);if(55296<=B&&57343>=B&&(B=65536+((1023&B)<<10)|1023&u.charCodeAt(++I)),127>=B){if(p>=m)break;_[p++>>>0]=B}else{if(2047>=B){if(p+1>=m)break;_[p++>>>0]=192|B>>6}else{if(65535>=B){if(p+2>=m)break;_[p++>>>0]=224|B>>12}else{if(p+3>=m)break;_[p++>>>0]=240|B>>18,_[p++>>>0]=128|B>>12&63}_[p++>>>0]=128|B>>6&63}_[p++>>>0]=128|63&B}}_[p>>>0]=0,u=p-v}else u=0;return u};function Qn(u,p){if(o)return _e(5,1,u,p)}function Xn(u,p,m){if(o)return _e(6,1,u,p,m)}function Yn(u,p,m){return o?_e(7,1,u,p,m):0}function Jn(u,p){if(o)return _e(8,1,u,p)}function es(u,p,m){if(o)return _e(9,1,u,p,m)}function ts(u,p,m,_){if(o)return _e(10,1,u,p,m,_)}function rs(u,p,m,_){if(o)return _e(11,1,u,p,m,_)}function is(u,p,m,_){if(o)return _e(12,1,u,p,m,_)}function as(u){if(o)return _e(13,1,u)}function ns(u,p){if(o)return _e(14,1,u,p)}function ss(u,p,m){if(o)return _e(15,1,u,p,m)}var os,ft,Ph=()=>dt(""),et=u=>{for(var p="";N()[u>>>0];)p+=os[N()[u++>>>0]];return p},fi={},hi={};function nt(u,p,m={}){return(function(_,v,I={}){var B=v.name;if(!_)throw new ft(`type "${B}" must have a positive integer typeid pointer`);if(hi.hasOwnProperty(_)){if(I.Tb)return;throw new ft(`Cannot register type '${B}' twice`)}hi[_]=v,fi.hasOwnProperty(_)&&(v=fi[_],delete fi[_],v.forEach(D=>D()))})(u,p,m)}var us=(u,p,m)=>{switch(p){case 1:return m?_=>ue()[_>>>0]:_=>N()[_>>>0];case 2:return m?_=>W()[_>>>1>>>0]:_=>te()[_>>>1>>>0];case 4:return m?_=>A()[_>>>2>>>0]:_=>ie()[_>>>2>>>0];case 8:return m?_=>q[_>>>3]:_=>re[_>>>3];default:throw new TypeError(`invalid integer width (${p}): ${u}`)}};function Uh(u,p,m){m>>>=0,nt(u>>>=0,{name:p=et(p>>>0),fromWireType:_=>_,toWireType:function(_,v){if(typeof v!="bigint"&&typeof v!="number")throw v=v===null?"null":(_=typeof v)=="object"||_==="array"||_==="function"?v.toString():""+v,new TypeError(`Cannot convert "${v}" to ${this.name}`);return typeof v=="number"&&(v=BigInt(v)),v},Db:ht,readValueFromPointer:us(p,m,p.indexOf("u")==-1),Eb:null})}var ht=8;function qh(u,p,m,_){nt(u>>>=0,{name:p=et(p>>>0),fromWireType:function(v){return!!v},toWireType:function(v,I){return I?m:_},Db:ht,readValueFromPointer:function(v){return this.fromWireType(N()[v>>>0])},Eb:null})}var mi=[],st=[];function gi(u){9<(u>>>=0)&&--st[u+1]==0&&(st[u]=void 0,mi.push(u))}var ze=u=>{if(!u)throw new ft("Cannot use deleted val. handle = "+u);return st[u]},We=u=>{switch(u){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let p=mi.pop()||st.length;return st[p]=u,st[p+1]=1,p}};function yi(u){return this.fromWireType(ie()[u>>>2>>>0])}var Wh={name:"emscripten::val",fromWireType:u=>{var p=ze(u);return gi(u),p},toWireType:(u,p)=>We(p),Db:ht,readValueFromPointer:yi,Eb:null};function Lh(u){return nt(u>>>0,Wh)}var Vh=(u,p)=>{switch(p){case 4:return function(m){return this.fromWireType(Ce()[m>>>2>>>0])};case 8:return function(m){return this.fromWireType(qe()[m>>>3>>>0])};default:throw new TypeError(`invalid float width (${p}): ${u}`)}};function Gh(u,p,m){m>>>=0,nt(u>>>=0,{name:p=et(p>>>0),fromWireType:_=>_,toWireType:(_,v)=>v,Db:ht,readValueFromPointer:Vh(p,m),Eb:null})}function Hh(u,p,m,_,v){if(u>>>=0,m>>>=0,p=et(p>>>0),v===-1&&(v=4294967295),v=D=>D,_===0){var I=32-8*m;v=D=>D<<I>>>I}var B=p.includes("unsigned")?function(D,L){return L>>>0}:function(D,L){return L};nt(u,{name:p,fromWireType:v,toWireType:B,Db:ht,readValueFromPointer:us(p,m,_!==0),Eb:null})}function Fh(u,p,m){function _(I){var B=ie()[I>>>2>>>0];return I=ie()[I+4>>>2>>>0],new v(ue().buffer,I,B)}var v=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][p];nt(u>>>=0,{name:m=et(m>>>0),fromWireType:_,Db:ht,readValueFromPointer:_},{Tb:!0})}function jh(u,p){nt(u>>>=0,{name:p=et(p>>>0),fromWireType:function(m){for(var _,v=ie()[m>>>2>>>0],I=m+4,B=I,D=0;D<=v;++D){var L=I+D;D!=v&&N()[L>>>0]!=0||(B=xe(B,L-B),_===void 0?_=B:(_+="\0",_+=B),B=L+1)}return rt(m),_},toWireType:function(m,_){_ instanceof ArrayBuffer&&(_=new Uint8Array(_));var v=typeof _=="string";if(!(v||_ instanceof Uint8Array||_ instanceof Uint8ClampedArray||_ instanceof Int8Array))throw new ft("Cannot pass non-string to std::string");var I=v?Zn(_):_.length,B=Cr(4+I+1),D=B+4;if(ie()[B>>>2>>>0]=I,v)Dt(_,D,I+1);else if(v)for(v=0;v<I;++v){var L=_.charCodeAt(v);if(255<L)throw rt(B),new ft("String has UTF-16 code units that do not fit in 8 bits");N()[D+v>>>0]=L}else for(v=0;v<I;++v)N()[D+v>>>0]=_[v];return m!==null&&m.push(rt,B),B},Db:ht,readValueFromPointer:yi,Eb(m){rt(m)}})}var ls=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Kh=(u,p)=>{for(var m=u>>1,_=m+p/2;!(m>=_)&&te()[m>>>0];)++m;if(32<(m<<=1)-u&&ls)return ls.decode(N().slice(u,m));for(m="",_=0;!(_>=p/2);++_){var v=W()[u+2*_>>>1>>>0];if(v==0)break;m+=String.fromCharCode(v)}return m},Zh=(u,p,m)=>{if(m??=2147483647,2>m)return 0;var _=p;m=(m-=2)<2*u.length?m/2:u.length;for(var v=0;v<m;++v){var I=u.charCodeAt(v);W()[p>>>1>>>0]=I,p+=2}return W()[p>>>1>>>0]=0,p-_},Qh=u=>2*u.length,Xh=(u,p)=>{for(var m=0,_="";!(m>=p/4);){var v=A()[u+4*m>>>2>>>0];if(v==0)break;++m,65536<=v?(v-=65536,_+=String.fromCharCode(55296|v>>10,56320|1023&v)):_+=String.fromCharCode(v)}return _},Yh=(u,p,m)=>{if(p>>>=0,m??=2147483647,4>m)return 0;var _=p;m=_+m-4;for(var v=0;v<u.length;++v){var I=u.charCodeAt(v);if(55296<=I&&57343>=I&&(I=65536+((1023&I)<<10)|1023&u.charCodeAt(++v)),A()[p>>>2>>>0]=I,(p+=4)+4>m)break}return A()[p>>>2>>>0]=0,p-_},Jh=u=>{for(var p=0,m=0;m<u.length;++m){var _=u.charCodeAt(m);55296<=_&&57343>=_&&++m,p+=4}return p};function em(u,p,m){if(u>>>=0,p>>>=0,m=et(m>>>=0),p===2)var _=Kh,v=Zh,I=Qh,B=D=>te()[D>>>1>>>0];else p===4&&(_=Xh,v=Yh,I=Jh,B=D=>ie()[D>>>2>>>0]);nt(u,{name:m,fromWireType:D=>{for(var L,K=ie()[D>>>2>>>0],se=D+4,de=0;de<=K;++de){var me=D+4+de*p;de!=K&&B(me)!=0||(se=_(se,me-se),L===void 0?L=se:(L+="\0",L+=se),se=me+p)}return rt(D),L},toWireType:(D,L)=>{if(typeof L!="string")throw new ft(`Cannot pass non-string to C++ string type ${m}`);var K=I(L),se=Cr(4+K+p);return ie()[se>>>2>>>0]=K/p,v(L,se+4,K+p),D!==null&&D.push(rt,se),se},Db:ht,readValueFromPointer:yi,Eb(D){rt(D)}})}function tm(u,p){nt(u>>>=0,{Ub:!0,name:p=et(p>>>0),Db:0,fromWireType:()=>{},toWireType:()=>{}})}function rm(u){Si(u>>>0,!n,1,!s,131072,!1),qn()}var _i=u=>{if(!oe)try{if(u(),!(0<pt))try{o?Ti(C):ci(C)}catch(p){p instanceof li||p=="unwind"||g(0,p)}}catch(p){p instanceof li||p=="unwind"||g(0,p)}};function bi(u){u>>>=0,typeof Atomics.kc=="function"&&(Atomics.kc(A(),u>>>2,u).value.then(wr),u+=128,Atomics.store(A(),u>>>2,1))}var wr=()=>{var u=Er();u&&(bi(u),_i(Us))};function im(u,p){(u>>>=0)==p>>>0?setTimeout(wr):o?postMessage({Hb:u,Cb:"checkMailbox"}):(u=xt[u])&&u.postMessage({Cb:"checkMailbox"})}var wi=[];function am(u,p,m,_,v){for(p>>>=0,_/=2,wi.length=_,m=v>>>0>>>3,v=0;v<_;v++)wi[v]=q[m+2*v]?q[m+2*v+1]:qe()[m+2*v+1>>>0];return(p?ui[p]:Qm[u])(...wi)}var nm=()=>{pt=0};function sm(u){u>>>=0,o?postMessage({Cb:"cleanupThread",ic:u}):Un(xt[u])}function om(u){}var $r=(u,p)=>{var m=hi[u];if(m===void 0)throw u=Bs(u),m=et(u),rt(u),new ft(`${p} has unknown type ${m}`);return m},ds=(u,p,m)=>{var _=[];return u=u.toWireType(_,m),_.length&&(ie()[p>>>2>>>0]=We(_)),u};function um(u,p,m){return p>>>=0,m>>>=0,u=ze(u>>>0),p=$r(p,"emval::as"),ds(p,m,u)}function lm(u,p){return p>>>=0,u=ze(u>>>0),(p=$r(p,"emval::as")).toWireType(null,u)}var vr=u=>{try{u()}catch(p){dt(p)}},mt=0,tt=null,ps=0,xr=[],cs={},fs={},dm=0,$i=null,pm=[];function hs(u){return(function(p){if(!oe){if(mt===0){var m=!1,_=!1;p((v=0)=>{if(!oe&&(ps=v,m=!0,_)){mt=2,vr(()=>Gs(tt)),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.resume(),v=!1;try{var I=(function(){var L=A()[tt+8>>>2>>>0];return L=Y[fs[L]],--pt,L()})()}catch(L){I=L,v=!0}var B=!1;if(!tt){var D=$i;D&&($i=null,(v?D.reject:D.resolve)(I),B=!0)}if(v&&!B)throw I}}),_=!0,m||(mt=1,tt=(function(){var v=Cr(65548),I=v+12;ie()[v>>>2>>>0]=I,ie()[v+4>>>2>>>0]=I+65536,I=xr[0];var B=cs[I];return B===void 0&&(B=dm++,cs[I]=B,fs[B]=I),I=B,A()[v+8>>>2>>>0]=I,v})(),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.pause(),vr(()=>Ls(tt)))}else mt===2?(mt=0,vr(Hs),rt(tt),tt=null,pm.forEach(_i)):dt(`invalid state: ${mt}`);return ps}})(p=>{u().then(p)})}function cm(u){return u>>>=0,hs(async()=>{var p=await ze(u);return We(p)})}var kr=[];function fm(u,p,m,_){return m>>>=0,_>>>=0,(u=kr[u>>>0])(null,p=ze(p>>>0),m,_)}var hm={},Sr=u=>{var p=hm[u];return p===void 0?et(u):p};function mm(u,p,m,_,v){return m>>>=0,_>>>=0,v>>>=0,(u=kr[u>>>0])(p=ze(p>>>0),p[m=Sr(m)],_,v)}function gm(u,p){return p>>>=0,(u=ze(u>>>0))==ze(p)}var ms=()=>typeof globalThis=="object"?globalThis:Function("return this")();function ym(u){return(u>>>=0)==0?We(ms()):(u=Sr(u),We(ms()[u]))}var _m=u=>{var p=kr.length;return kr.push(u),p},bm=(u,p)=>{for(var m=Array(u),_=0;_<u;++_)m[_]=$r(ie()[p+4*_>>>2>>>0],"parameter "+_);return m},gs=(u,p)=>Object.defineProperty(p,"name",{value:u});function wm(u,p,m){var _=(p=bm(u,p>>>0)).shift();u--;var v=`return function (obj, func, destructorsRef, args) {
`,I=0,B=[];m===0&&B.push("obj");for(var D=["retType"],L=[_],K=0;K<u;++K)B.push("arg"+K),D.push("argType"+K),L.push(p[K]),v+=`  var arg${K} = argType${K}.readValueFromPointer(args${I?"+"+I:""});
`,I+=p[K].Db;return v+=`  var rv = ${m===1?"new func":"func.call"}(${B.join(", ")});
`,_.Ub||(D.push("emval_returnValue"),L.push(ds),v+=`  return emval_returnValue(retType, destructorsRef, rv);
`),D.push(v+`};
`),u=(function(se){var de=Function;if(!(de instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof de} which is not a function`);var me=gs(de.name||"unknownFunctionName",function(){});return me.prototype=de.prototype,me=new me,(se=de.apply(me,se))instanceof Object?se:me})(D)(...L),m=`methodCaller<(${p.map(se=>se.name).join(", ")}) => ${_.name}>`,_m(gs(m,u))}function $m(u){return u=Sr(u>>>0),We(i[u])}function vm(u,p){return p>>>=0,u=ze(u>>>0),p=ze(p),We(u[p])}function xm(u){9<(u>>>=0)&&(st[u+1]+=1)}function km(){return We([])}function Sm(u){u=ze(u>>>0);for(var p=Array(u.length),m=0;m<u.length;m++)p[m]=u[m];return We(p)}function Tm(u){return We(Sr(u>>>0))}function Im(){return We({})}function Em(u){for(var p=ze(u>>>=0);p.length;){var m=p.pop();p.pop()(m)}gi(u)}function Cm(u,p,m){p>>>=0,m>>>=0,u=ze(u>>>0),p=ze(p),m=ze(m),u[p]=m}function zm(u,p){return p>>>=0,u=(u=$r(u>>>0,"_emval_take_value")).readValueFromPointer(p),We(u)}function Om(u,p){u=-9007199254740992>u||9007199254740992<u?NaN:Number(u),p>>>=0,u=new Date(1e3*u),A()[p>>>2>>>0]=u.getUTCSeconds(),A()[p+4>>>2>>>0]=u.getUTCMinutes(),A()[p+8>>>2>>>0]=u.getUTCHours(),A()[p+12>>>2>>>0]=u.getUTCDate(),A()[p+16>>>2>>>0]=u.getUTCMonth(),A()[p+20>>>2>>>0]=u.getUTCFullYear()-1900,A()[p+24>>>2>>>0]=u.getUTCDay(),u=(u.getTime()-Date.UTC(u.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,A()[p+28>>>2>>>0]=u}var ys=u=>u%4==0&&(u%100!=0||u%400==0),_s=[0,31,60,91,121,152,182,213,244,274,305,335],bs=[0,31,59,90,120,151,181,212,243,273,304,334];function Am(u,p){u=-9007199254740992>u||9007199254740992<u?NaN:Number(u),p>>>=0,u=new Date(1e3*u),A()[p>>>2>>>0]=u.getSeconds(),A()[p+4>>>2>>>0]=u.getMinutes(),A()[p+8>>>2>>>0]=u.getHours(),A()[p+12>>>2>>>0]=u.getDate(),A()[p+16>>>2>>>0]=u.getMonth(),A()[p+20>>>2>>>0]=u.getFullYear()-1900,A()[p+24>>>2>>>0]=u.getDay();var m=(ys(u.getFullYear())?_s:bs)[u.getMonth()]+u.getDate()-1|0;A()[p+28>>>2>>>0]=m,A()[p+36>>>2>>>0]=-60*u.getTimezoneOffset(),m=new Date(u.getFullYear(),6,1).getTimezoneOffset();var _=new Date(u.getFullYear(),0,1).getTimezoneOffset();u=0|(m!=_&&u.getTimezoneOffset()==Math.min(_,m)),A()[p+32>>>2>>>0]=u}function Bm(u){u>>>=0;var p=new Date(A()[u+20>>>2>>>0]+1900,A()[u+16>>>2>>>0],A()[u+12>>>2>>>0],A()[u+8>>>2>>>0],A()[u+4>>>2>>>0],A()[u>>>2>>>0],0),m=A()[u+32>>>2>>>0],_=p.getTimezoneOffset(),v=new Date(p.getFullYear(),6,1).getTimezoneOffset(),I=new Date(p.getFullYear(),0,1).getTimezoneOffset(),B=Math.min(I,v);return 0>m?A()[u+32>>>2>>>0]=+(v!=I&&B==_):0<m!=(B==_)&&(v=Math.max(I,v),p.setTime(p.getTime()+6e4*((0<m?B:v)-_))),A()[u+24>>>2>>>0]=p.getDay(),m=(ys(p.getFullYear())?_s:bs)[p.getMonth()]+p.getDate()-1|0,A()[u+28>>>2>>>0]=m,A()[u>>>2>>>0]=p.getSeconds(),A()[u+4>>>2>>>0]=p.getMinutes(),A()[u+8>>>2>>>0]=p.getHours(),A()[u+12>>>2>>>0]=p.getDate(),A()[u+16>>>2>>>0]=p.getMonth(),A()[u+20>>>2>>>0]=p.getYear(),u=p.getTime(),BigInt(isNaN(u)?-1:u/1e3)}function ws(u,p,m,_,v,I,B){return o?_e(16,1,u,p,m,_,v,I,B):-52}function $s(u,p,m,_,v,I){if(o)return _e(17,1,u,p,m,_,v,I)}var Xt={},Rm=()=>performance.timeOrigin+performance.now();function vs(u,p){if(o)return _e(18,1,u,p);if(Xt[u]&&(clearTimeout(Xt[u].id),delete Xt[u]),!p)return 0;var m=setTimeout(()=>{delete Xt[u],_i(()=>Ps(u,performance.timeOrigin+performance.now()))},p);return Xt[u]={id:m,rc:p},0}function Nm(u,p,m,_){u>>>=0,p>>>=0,m>>>=0,_>>>=0;var v=new Date().getFullYear(),I=new Date(v,0,1).getTimezoneOffset();v=new Date(v,6,1).getTimezoneOffset();var B=Math.max(I,v);ie()[u>>>2>>>0]=60*B,A()[p>>>2>>>0]=+(I!=v),u=(p=D=>{var L=Math.abs(D);return`UTC${0<=D?"-":"+"}${String(Math.floor(L/60)).padStart(2,"0")}${String(L%60).padStart(2,"0")}`})(I),p=p(v),v<I?(Dt(u,m,17),Dt(p,_,17)):(Dt(u,_,17),Dt(p,m,17))}var Mm=()=>Date.now();function Dm(u,p,m){return 0<=u&&3>=u?(u===0?u=Date.now():u=performance.timeOrigin+performance.now(),q[m>>>0>>>3]=BigInt(Math.round(1e6*u)),0):28}var vi=[],xs=(u,p)=>{vi.length=0;for(var m;m=N()[u++>>>0];){var _=m!=105;p+=(_&=m!=112)&&p%8?4:0,vi.push(m==112?ie()[p>>>2>>>0]:m==106?q[p>>>3]:m==105?A()[p>>>2>>>0]:qe()[p>>>3>>>0]),p+=_?8:4}return vi};function Pm(u,p,m){return u>>>=0,p=xs(p>>>0,m>>>0),ui[u](...p)}function Um(u,p,m){return u>>>=0,p=xs(p>>>0,m>>>0),ui[u](...p)}var qm=()=>{};function Wm(u,p){return S(xe(u>>>0,p>>>0))}var Lm=()=>{throw pt+=1,"unwind"};function Vm(){return 4294901760}var Gm=()=>navigator.hardwareConcurrency;function Hm(){return dt("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function Fm(u){u>>>=0;var p=N().length;if(u<=p||4294901760<u)return!1;for(var m=1;4>=m;m*=2){var _=p*(1+.2/m);_=Math.min(_,u+100663296);e:{_=(Math.min(4294901760,65536*Math.ceil(Math.max(u,_)/65536))-x.buffer.byteLength+65535)/65536|0;try{x.grow(_),$e();var v=1;break e}catch{}v=void 0}if(v)return!0}return!1}var Tr=()=>(dt("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),Yt={},ks=u=>{u.forEach(p=>{Tr()})};function jm(){var u=Error().stack.toString().split(`
`);return u[0]=="Error"&&u.shift(),ks(u),Yt.Mb=Tr(),Yt.dc=u,Yt.Mb}function Km(u,p,m){if(u>>>=0,p>>>=0,Yt.Mb==u)var _=Yt.dc;else(_=Error().stack.toString().split(`
`))[0]=="Error"&&_.shift(),ks(_);for(var v=3;_[v]&&Tr()!=u;)++v;for(u=0;u<m&&_[u+v];++u)A()[p+4*u>>>2>>>0]=Tr();return u}var xi,ki={},Ss=()=>{if(!xi){var u,p={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(u in ki)ki[u]===void 0?delete p[u]:p[u]=ki[u];var m=[];for(u in p)m.push(`${u}=${p[u]}`);xi=m}return xi};function Ts(u,p){if(o)return _e(19,1,u,p);u>>>=0,p>>>=0;var m=0;return Ss().forEach((_,v)=>{var I=p+m;for(v=ie()[u+4*v>>>2>>>0]=I,I=0;I<_.length;++I)ue()[v++>>>0]=_.charCodeAt(I);ue()[v>>>0]=0,m+=_.length+1}),0}function Is(u,p){if(o)return _e(20,1,u,p);u>>>=0,p>>>=0;var m=Ss();ie()[u>>>2>>>0]=m.length;var _=0;return m.forEach(v=>_+=v.length+1),ie()[p>>>2>>>0]=_,0}function Es(u){return o?_e(21,1,u):52}function Cs(u,p,m,_){return o?_e(22,1,u,p,m,_):52}function zs(u,p,m,_){return o?_e(23,1,u,p,m,_):70}var Zm=[null,[],[]];function Os(u,p,m,_){if(o)return _e(24,1,u,p,m,_);p>>>=0,m>>>=0,_>>>=0;for(var v=0,I=0;I<m;I++){var B=ie()[p>>>2>>>0],D=ie()[p+4>>>2>>>0];p+=8;for(var L=0;L<D;L++){var K=N()[B+L>>>0],se=Zm[u];K===0||K===10?((u===1?w:S)(Fn(se)),se.length=0):se.push(K)}v+=D}return ie()[_>>>2>>>0]=v,0}o||(function(){for(var u=i.numThreads-1;u--;)Ln();di.unshift(()=>{Kt++,(function(p){o?p():Promise.all(ct.map(Wn)).then(p)})(()=>Bn())})})();for(var As=Array(256),Ir=0;256>Ir;++Ir)As[Ir]=String.fromCharCode(Ir);os=As,ft=i.BindingError=class extends Error{constructor(u){super(u),this.name="BindingError"}},i.InternalError=class extends Error{constructor(u){super(u),this.name="InternalError"}},st.push(0,1,void 0,1,null,1,!0,1,!1,1),i.count_emval_handles=()=>st.length/2-5-mi.length;var Y,Qm=[pi,Dn,Vn,jn,Kn,Qn,Xn,Yn,Jn,es,ts,rs,is,as,ns,ss,ws,$s,vs,Ts,Is,Es,Cs,zs,Os];(async function(){function u(_,v){return Y=_.exports,Y=(function(){var I=Y,B={};for(let[D,L]of Object.entries(I))B[D]=typeof L=="function"?(...K)=>{xr.push(D);try{return L(...K)}finally{oe||(xr.pop(),tt&&mt===1&&xr.length===0&&(mt=0,pt+=1,vr(Vs),typeof Fibers<"u"&&Fibers.sc()))}}:L;return B})(),Y=(function(){var I=Y,B=L=>K=>L(K)>>>0,D=L=>()=>L()>>>0;return(I=Object.assign({},I)).Ea=B(I.Ea),I.gb=D(I.gb),I.ib=B(I.ib),I.ub=B(I.ub),I.vb=D(I.vb),I.__cxa_get_exception_ptr=B(I.__cxa_get_exception_ptr),I})(),Pn.push(Y.jb),T=v,Bn(),Y}Kt++;var p=Rn();if(i.instantiateWasm)return new Promise(_=>{i.instantiateWasm(p,(v,I)=>{u(v,I),_(v.exports)})});if(o)return new Promise(_=>{ve=v=>{var I=new WebAssembly.Instance(v,Rn());_(u(I,v))}});jt??=i.locateFile?i.locateFile?i.locateFile("ort-wasm-simd-threaded.jsep.wasm",b):b+"ort-wasm-simd-threaded.jsep.wasm":new URL(""+new URL("ort-wasm-simd-threaded.jsep-CLPRrI3A.wasm",import.meta.url).href,import.meta.url).href;try{var m=await(async function(_){var v=jt;if(!V&&typeof WebAssembly.instantiateStreaming=="function"&&!j(v))try{var I=fetch(v,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(I,_)}catch(B){S(`wasm streaming compile failed: ${B}`),S("falling back to ArrayBuffer instantiation")}return(async function(B,D){try{var L=await(async function(K){if(!V)try{var se=await f(K);return new Uint8Array(se)}catch{}if(K==jt&&V)K=new Uint8Array(V);else{if(!h)throw"both async and sync fetching of the wasm failed";K=h(K)}return K})(B);return await WebAssembly.instantiate(L,D)}catch(K){S(`failed to asynchronously prepare wasm: ${K}`),dt(K)}})(v,_)})(p);return u(m.instance,m.module)}catch(_){return r(_),Promise.reject(_)}})();var Bs=u=>(Bs=Y.Ea)(u),Rs=()=>(Rs=Y.Fa)();i._OrtInit=(u,p)=>(i._OrtInit=Y.Ga)(u,p),i._OrtGetLastError=(u,p)=>(i._OrtGetLastError=Y.Ha)(u,p),i._OrtCreateSessionOptions=(u,p,m,_,v,I,B,D,L,K)=>(i._OrtCreateSessionOptions=Y.Ia)(u,p,m,_,v,I,B,D,L,K),i._OrtAppendExecutionProvider=(u,p,m,_,v)=>(i._OrtAppendExecutionProvider=Y.Ja)(u,p,m,_,v),i._OrtAddFreeDimensionOverride=(u,p,m)=>(i._OrtAddFreeDimensionOverride=Y.Ka)(u,p,m),i._OrtAddSessionConfigEntry=(u,p,m)=>(i._OrtAddSessionConfigEntry=Y.La)(u,p,m),i._OrtReleaseSessionOptions=u=>(i._OrtReleaseSessionOptions=Y.Ma)(u),i._OrtCreateSession=(u,p,m)=>(i._OrtCreateSession=Y.Na)(u,p,m),i._OrtReleaseSession=u=>(i._OrtReleaseSession=Y.Oa)(u),i._OrtGetInputOutputCount=(u,p,m)=>(i._OrtGetInputOutputCount=Y.Pa)(u,p,m),i._OrtGetInputOutputMetadata=(u,p,m,_)=>(i._OrtGetInputOutputMetadata=Y.Qa)(u,p,m,_),i._OrtFree=u=>(i._OrtFree=Y.Ra)(u),i._OrtCreateTensor=(u,p,m,_,v,I)=>(i._OrtCreateTensor=Y.Sa)(u,p,m,_,v,I),i._OrtGetTensorData=(u,p,m,_,v)=>(i._OrtGetTensorData=Y.Ta)(u,p,m,_,v),i._OrtReleaseTensor=u=>(i._OrtReleaseTensor=Y.Ua)(u),i._OrtCreateRunOptions=(u,p,m,_)=>(i._OrtCreateRunOptions=Y.Va)(u,p,m,_),i._OrtAddRunConfigEntry=(u,p,m)=>(i._OrtAddRunConfigEntry=Y.Wa)(u,p,m),i._OrtReleaseRunOptions=u=>(i._OrtReleaseRunOptions=Y.Xa)(u),i._OrtCreateBinding=u=>(i._OrtCreateBinding=Y.Ya)(u),i._OrtBindInput=(u,p,m)=>(i._OrtBindInput=Y.Za)(u,p,m),i._OrtBindOutput=(u,p,m,_)=>(i._OrtBindOutput=Y._a)(u,p,m,_),i._OrtClearBoundOutputs=u=>(i._OrtClearBoundOutputs=Y.$a)(u),i._OrtReleaseBinding=u=>(i._OrtReleaseBinding=Y.ab)(u),i._OrtRunWithBinding=(u,p,m,_,v)=>(i._OrtRunWithBinding=Y.bb)(u,p,m,_,v),i._OrtRun=(u,p,m,_,v,I,B,D)=>(i._OrtRun=Y.cb)(u,p,m,_,v,I,B,D),i._OrtEndProfiling=u=>(i._OrtEndProfiling=Y.db)(u),i._JsepOutput=(u,p,m)=>(i._JsepOutput=Y.eb)(u,p,m),i._JsepGetNodeName=u=>(i._JsepGetNodeName=Y.fb)(u);var Er=()=>(Er=Y.gb)(),rt=i._free=u=>(rt=i._free=Y.hb)(u),Cr=i._malloc=u=>(Cr=i._malloc=Y.ib)(u),Si=(u,p,m,_,v,I)=>(Si=Y.lb)(u,p,m,_,v,I),Ns=()=>(Ns=Y.mb)(),Ms=(u,p,m,_,v)=>(Ms=Y.nb)(u,p,m,_,v),Ds=u=>(Ds=Y.ob)(u),Ti=u=>(Ti=Y.pb)(u),Ps=(u,p)=>(Ps=Y.qb)(u,p),Us=()=>(Us=Y.rb)(),qs=(u,p)=>(qs=Y.sb)(u,p),zr=u=>(zr=Y.tb)(u),Ii=u=>(Ii=Y.ub)(u),Ei=()=>(Ei=Y.vb)(),Ws=i.dynCall_ii=(u,p)=>(Ws=i.dynCall_ii=Y.wb)(u,p),Ls=u=>(Ls=Y.xb)(u),Vs=()=>(Vs=Y.yb)(),Gs=u=>(Gs=Y.zb)(u),Hs=()=>(Hs=Y.Ab)();return i.stackSave=()=>Ei(),i.stackRestore=u=>zr(u),i.stackAlloc=u=>Ii(u),i.setValue=function(u,p,m="i8"){switch(m.endsWith("*")&&(m="*"),m){case"i1":case"i8":ue()[u>>>0]=p;break;case"i16":W()[u>>>1>>>0]=p;break;case"i32":A()[u>>>2>>>0]=p;break;case"i64":q[u>>>3]=BigInt(p);break;case"float":Ce()[u>>>2>>>0]=p;break;case"double":qe()[u>>>3>>>0]=p;break;case"*":ie()[u>>>2>>>0]=p;break;default:dt(`invalid type for setValue: ${m}`)}},i.getValue=function(u,p="i8"){switch(p.endsWith("*")&&(p="*"),p){case"i1":case"i8":return ue()[u>>>0];case"i16":return W()[u>>>1>>>0];case"i32":return A()[u>>>2>>>0];case"i64":return q[u>>>3];case"float":return Ce()[u>>>2>>>0];case"double":return qe()[u>>>3>>>0];case"*":return ie()[u>>>2>>>0];default:dt(`invalid type for getValue: ${p}`)}},i.UTF8ToString=xe,i.stringToUTF8=Dt,i.lengthBytesUTF8=Zn,(function u(){if(0<Kt)Zt=u;else if(o)t(i),br();else{for(;0<di.length;)di.shift()(i);0<Kt?Zt=u:(i.calledRun=!0,oe||(br(),t(i)))}})(),i.PTR_SIZE=4,a}),rp=Ni,js=globalThis.self?.name?.startsWith("em-pthread"),js&&Ni()}),Mi,Ra,Ks,Me,ip,Ar,Zs,Qs,Di,Xs,Pi,ap,Ui,np,sn=P(()=>{nn(),Mi=typeof location>"u"?void 0:location.origin,Ra=import.meta.url>"file:"&&import.meta.url<"file;",Ks=()=>{{if(Ra){let e=URL;return new URL(new e("ort.webgpu.bundle.min.mjs",import.meta.url).href,Mi).href}return import.meta.url}},Me=Ks(),ip=()=>{if(Me&&!Me.startsWith("blob:"))return Me.substring(0,Me.lastIndexOf("/")+1)},Ar=(e,t)=>{try{let r=t??Me;return(r?new URL(e,r):new URL(e)).origin===Mi}catch{return!1}},Zs=(e,t)=>{let r=t??Me;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Qs=(e,t)=>`${t??"./"}${e}`,Di=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Xs=async e=>(await import(e)).default,Pi=(yg(),yr(Jd)).default,ap=async()=>{if(!Me)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Ar(Me))return[void 0,Pi()];let e=await Di(Me);return[e,Pi(e)]},Ui=(_g(),yr(tp)).default,np=async(e,t,r)=>{if(!e&&!t&&Ui&&Me&&Ar(Me))return[void 0,Ui];{let i="ort-wasm-simd-threaded.jsep.mjs",a=e??Zs(i,t),s=r&&a&&!Ar(a,t),n=s?await Di(a):a??Qs(i,t);return[s?n:void 0,await Xs(n)]}}}),qi,Br,er,Wi,Ys,Js,eo,on,ge,Nt=P(()=>{sn(),Br=!1,er=!1,Wi=!1,Ys=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Js=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},eo=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},on=async e=>{if(Br)return Promise.resolve();if(er)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Wi)throw new Error("previous call to 'initializeWebAssembly()' failed.");er=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!eo())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Js())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=Ys();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let a=e.wasmPaths,s=typeof a=="string"?a:void 0,n=a?.mjs,o=n?.href??n,l=a?.wasm,d=l?.href??l,c=e.wasmBinary,[f,h]=await np(o,s,r>1),y=!1,g=[];if(t>0&&g.push(new Promise(b=>{setTimeout(()=>{y=!0,b()},t)})),g.push(new Promise((b,k)=>{let $={numThreads:r};if(c)$.wasmBinary=c;else if(d||s)$.locateFile=w=>d??s+w;else if(o&&o.indexOf("blob:")!==0)$.locateFile=w=>new URL(w,o).href;else if(f){let w=ip();w&&($.locateFile=S=>w+S)}h($).then(w=>{er=!1,Br=!0,qi=w,b(),f&&URL.revokeObjectURL(f)},w=>{er=!1,Wi=!0,k(w)})})),await Promise.race(g),y)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ge=()=>{if(Br&&qi)return qi;throw new Error("WebAssembly is not initialized yet.")}}),Xe,Qr,fe,un=P(()=>{Nt(),Xe=(e,t)=>{let r=ge(),i=r.lengthBytesUTF8(e)+1,a=r._malloc(i);return r.stringToUTF8(e,a,i),t.push(a),a},Qr=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([a,s])=>{let n=t?t+a:a;if(typeof s=="object")Qr(s,n+".",r,i);else if(typeof s=="string"||typeof s=="number")i(n,s.toString());else if(typeof s=="boolean")i(n,s?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof s}`)})},fe=e=>{let t=ge(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetLastError(a,a+i);let s=Number(t.getValue(a,i===4?"i32":"i64")),n=t.getValue(a+i,"*"),o=n?t.UTF8ToString(n):"";throw new Error(`${e} ERROR_CODE: ${s}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),sp,bg=P(()=>{Nt(),un(),sp=e=>{let t=ge(),r=0,i=[],a=e||{};try{if(e?.logSeverityLevel===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log serverity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(a.terminate=!1);let s=0;return e?.tag!==void 0&&(s=Xe(e.tag,i)),r=t._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),r===0&&fe("Can't create run options."),e?.extra!==void 0&&Qr(e.extra,"",new WeakSet,(n,o)=>{let l=Xe(n,i),d=Xe(o,i);t._OrtAddRunConfigEntry(r,l,d)!==0&&fe(`Can't set a run config entry: ${n} - ${o}.`)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseRunOptions(r),i.forEach(n=>t._free(n)),s}}}),to,ro,io,tr,ao,op,wg=P(()=>{Nt(),un(),to=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},ro=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},io=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},tr=(e,t,r,i)=>{let a=Xe(t,i),s=Xe(r,i);ge()._OrtAddSessionConfigEntry(e,a,s)!==0&&fe(`Can't set a session config entry: ${t} - ${r}.`)},ao=async(e,t,r)=>{for(let i of t){let a=typeof i=="string"?i:i.name,s=[];switch(a){case"webnn":if(a="WEBNN",typeof i!="string"){let c=i?.deviceType;c&&tr(e,"deviceType",c,r)}break;case"webgpu":if(a="JS",typeof i!="string"){let c=i;if(c?.preferredLayout){if(c.preferredLayout!=="NCHW"&&c.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${c.preferredLayout}`);tr(e,"preferredLayout",c.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let n=Xe(a,r),o=s.length,l=0,d=0;if(o>0){l=ge()._malloc(o*ge().PTR_SIZE),r.push(l),d=ge()._malloc(o*ge().PTR_SIZE),r.push(d);for(let c=0;c<o;c++)ge().setValue(l+c*ge().PTR_SIZE,s[c][0],"*"),ge().setValue(d+c*ge().PTR_SIZE,s[c][1],"*")}await ge()._OrtAppendExecutionProvider(e,n,l,d,o)!==0&&fe(`Can't append execution provider: ${a}.`)}},op=async e=>{let t=ge(),r=0,i=[],a=e||{};io(a);try{let s=to(a.graphOptimizationLevel??"all"),n=ro(a.executionMode??"sequential"),o=typeof a.logId=="string"?Xe(a.logId,i):0,l=a.logSeverityLevel??2;if(!Number.isInteger(l)||l<0||l>4)throw new Error(`log serverity level is not valid: ${l}`);let d=a.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let c=typeof a.optimizedModelFilePath=="string"?Xe(a.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(s,!!a.enableCpuMemArena,!!a.enableMemPattern,n,!!a.enableProfiling,0,o,l,d,c),r===0&&fe("Can't create session options."),a.executionProviders&&await ao(r,a.executionProviders,i),a.enableGraphCapture!==void 0){if(typeof a.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${a.enableGraphCapture}`);tr(r,"enableGraphCapture",a.enableGraphCapture.toString(),i)}if(a.freeDimensionOverrides)for(let[f,h]of Object.entries(a.freeDimensionOverrides)){if(typeof f!="string")throw new Error(`free dimension override name must be a string: ${f}`);if(typeof h!="number"||!Number.isInteger(h)||h<0)throw new Error(`free dimension override value must be a non-negative integer: ${h}`);let y=Xe(f,i);t._OrtAddFreeDimensionOverride(r,y,h)!==0&&fe(`Can't set a free dimension override: ${f} - ${h}.`)}return a.extra!==void 0&&Qr(a.extra,"",new WeakSet,(f,h)=>{tr(r,f,h,i)}),[r,i]}catch(s){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&fe("Can't release session options."),i.forEach(n=>t._free(n)),s}}}),zt,ut,Ot,ai,Xr,ln,dn,Na,J=P(()=>{zt=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},ut=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Ot=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((a,s)=>a*s,1);return r>0?Math.ceil(i*r):void 0},ai=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Xr=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},ln=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",dn=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Na=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),pn,up=P(()=>{nn(),pn=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let a=t.body.getReader(),s;try{s=new ArrayBuffer(i)}catch(o){if(o instanceof RangeError){let l=Math.ceil(i/65536);s=new WebAssembly.Memory({initial:l,maximum:l}).buffer}else throw o}let n=0;for(;;){let{done:o,value:l}=await a.read();if(o)break;let d=l.byteLength;new Uint8Array(s,n,d).set(l),n+=d}return new Uint8Array(s,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),no,so,oo,uo,cn,lo,le,lt=P(()=>{J(),no=["V","I","W","E","F"],so=(e,t)=>{console.log(`[${no[e]},${new Date().toISOString()}]${t}`)},cn=(e,t)=>{oo=e,uo=t},lo=(e,t)=>{let r=Xr(e),i=Xr(oo);r>=i&&so(r,typeof t=="function"?t():t)},le=(...e)=>{uo&&lo(...e)}}),po,Vt,O,Yr,lp,dp,pp,ae=P(()=>{po=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Vt=class{static calcShape(e,t,r=!1){let i=e.length,a=t.length;if(i===0)return t;if(a===0)return e;let s=Math.max(e.length,t.length),n=new Array(s);if(r){if(i<2||a<2)return;let o=po.calcMatMulShape([e[i-2],e[i-1]],[t[a-2],t[a-1]]);if(o===void 0)return;[n[s-2],n[s-1]]=o}for(let o=r?3:1;o<=s;o++){let l=i-o<0?1:e[i-o],d=a-o<0?1:t[a-o];if(l!==d&&l>1&&d>1)return;let c=Math.max(l,d);if(l&&d)n[s-o]=Math.max(l,d);else{if(c>1)return;n[s-o]=0}}return n}static isValidBroadcast(e,t){let r=e.length,i=t.length;if(r>i)return!1;for(let a=1;a<=r;a++)if(e[r-a]!==1&&e[r-a]!==t[i-a])return!1;return!0}},O=class Hr{static size(t){return Hr.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let i=t.length;if(i===0)return[];let a=new Array(i),s=i-1;for(;s>=0;){if(t[s]%r===0){a[s]=t[s]/r;break}if(r%t[s]!==0)throw new Error("cannot convert shape");a[s]=1,r/=t[s],s--}for(s--;s>=0;s--)a[s]=t[s];return a}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Hr.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Hr.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,i){let a=1;for(let s=r;s<i;s++){if(t[s]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");a*=Number(t[s])}return a}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let i=new Array(r);i[r-1]=1,i[r-2]=t[r-1];for(let a=r-3;a>=0;--a)i[a]=i[a+1]*t[a+1];return i}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(i=>this.normalizeAxis(i,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(i=>t[i]):t.slice().reverse()}static padShape(t,r){let i=t.length;return t.map((a,s)=>a+r[s]+r[s+i])}static areEqual(t,r){return t.length!==r.length?!1:t.every((i,a)=>i===r[a])}},Yr=class pr{static adjustPoolAttributes(t,r,i,a,s,n){if(!t&&i.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=i.length?i.push(r[o+2]):i[o]=r[o+2];for(let o=0;o<i.length;o++)if(o<a.length){if(a[o]<0)throw new Error("strides should be greater than or equal to 1")}else a.push(1);for(let o=0;o<i.length;o++)if(o<s.length){if(s[o]<0)throw new Error("dilations should be greater than or equal to 1")}else s.push(1);for(let o=0;o<i.length*2;o++)if(o<n.length){if(n[o]<0)throw new Error("pad should be greater than or equal to 1")}else n.push(0);for(let o=0;o<i.length;o++){if(i[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(n[o]>=i[o]||n[o+i.length]>=i[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,i,a,s,n,o){if(o){if(s.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(a.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let l=0;l<t.length-2;l++)pr.adjustPadAndReturnShape(t[l+(n?1:2)],r[l],i[l],a[l],s,l,l+t.length-2,o)}}static computePoolOutputShape(t,r,i,a,s,n,o){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let l=[r[0],r[1]];return pr.computeShapeHelper(t,r,l,i,a,s,n,o),l}static computeConvOutputShape(t,r,i,a,s,n,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let l=[t[0],r[0]];return pr.computeShapeHelper(!1,t,l,i,a,s,n,o),l}static computeShapeHelper(t,r,i,a,s,n,o,l){if(t)for(let d=0;d<r.length-2;d++)i.push(1);else for(let d=0;d<r.length-2;d++)i.push(pr.adjustPadAndReturnShape(r[d+2],a[d],s[d],n[d],o,d,d+r.length-2,l))}static adjustPadAndReturnShape(t,r,i,a,s,n,o,l){let d=i*(a-1)+1;if(l&&l!=="NOTSET")switch(l){case"VALID":return s[n]=0,s[o]=0,Math.floor((t-d)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let c=((t+r-1)/r-1)*r+a-t;return s[n]=Math.floor(l==="SAME_LOWER"?(c+1)/2:c/2),s[o]=c-s[n],Math.floor((t+c-a)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+s[n]+s[o]-d)/r+1)}},lp=class{static getShapeOfGemmResult(e,t,r,i,a){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let s,n,o;t?(s=e[1],n=e[0]):(s=e[0],n=e[1]);let l=-1;if(i?(o=r[0],l=1):(o=r[1],l=0),r[l]!==n)throw new Error("dimension mismatch");if(s<=0||o<=0||n<=0)throw new Error("invalid shape specified");if(a&&!Vt.isValidBroadcast(a,[s,o]))throw new Error("gemm: invalid bias shape for broadcast");return[s,o,n]}},dp=-34028234663852886e22,pp=34028234663852886e22}),fn,cp=P(()=>{J(),fn=(e,t)=>new(ai(t))(e)}),Li,Ma,Vi,co,Gi,fo,Hi,Fi,ji,ho,fp,$g=P(()=>{J(),lt(),Li=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Ma=(e,t)=>{if(t==="int32")return e;let r=Li.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let i=r/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let a=e.byteLength/i,s=new(ai(t))(e.buffer,e.byteOffset,a);switch(t){case"int64":case"uint64":{let n=new Int32Array(a);for(let o=0;o<a;o++){let l=s[o];if(l>2147483647n||l<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");n[o]=Number(l)}return new Uint8Array(n.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&s.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let n=Int32Array.from(s,Number);return new Uint8Array(n.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Vi=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let a=BigInt64Array.from(i,BigInt);return new Uint8Array(a.buffer)}case"uint64":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let a=BigUint64Array.from(i,BigInt);return new Uint8Array(a.buffer)}case"int8":{if(i.some(s=>s<-128||s>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let a=Int8Array.from(i,Number);return new Uint8Array(a.buffer)}case"uint8":{if(i.some(a=>a<0||a>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let a=Uint32Array.from(i,Number);return new Uint8Array(a.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},co=1,Gi=()=>co++,fo=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Hi=(e,t)=>{let r=Li.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,a)=>i*a)*r/8):0},Fi=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:i,dataType:a,shape:s,fallbackDataType:n}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=i,this.dataType=a,this.tensorShape=s,this.fallbackDataType=n}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Hi(this.dataType,this.tensorShape)}destroy(){le("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Vi(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return r.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((i,a)=>i===r[a])}setIsDataConverted(e){this.isDataConverted=e}},ji=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,i){let a=this.tensorManager.getMLContext(e),s;if(!a.opSupportLimits().input.dataTypes.includes(t)){if(s=fo.get(t),!s||!a.opSupportLimits().input.dataTypes.includes(s))throw new Error(`WebNN backend does not support data type: ${t}`);le("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(a,t,r))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==Hi(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let n=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,n,!0,!0,s),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Ma(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else le("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Vi(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},ho=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=Gi();return this.tensorTrackersById.set(e,new ji(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,i,a){le("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${i}, copyOld: ${a}}`);let s=this.tensorTrackersById.get(t);if(!s)throw new Error("Tensor not found.");return s.ensureTensor(e,r,i,a)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){le("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,i){let a=this.getMLContext(e),s=Gi(),n=new Fi({sessionId:e,context:a,tensor:t,dataType:r,shape:i});return this.tensorTrackersById.set(s,new ji(this,n)),this.externalTensors.add(n),s}async getCachedTensor(e,t,r,i,a,s,n){let o=this.getMLContext(e);for(let[d,c]of this.freeTensors.entries())if(c.canReuseTensor(o,t,r)){le("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${n?`fallbackDataType: ${n},`:""} shape: ${r}`);let f=this.freeTensors.splice(d,1)[0];return f.sessionId=e,f}le("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${n?`fallbackDataType: ${n},`:""} shape: ${r}}`);let l=await o.createTensor({dataType:n??t,shape:r,dimensions:r,usage:i,writable:a,readable:s});return new Fi({sessionId:e,context:o,tensor:l,dataType:t,shape:r,fallbackDataType:n})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},fp=(...e)=>new ho(...e)}),rr,mo,hp,vg=P(()=>{J(),Nt(),cp(),$g(),lt(),rr=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),mo=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),i=Object.keys(t).sort();return r.length===i.length&&r.every((a,s)=>a===i[s]&&e[a]===t[a])},hp=class{constructor(e){this.tensorManager=fp(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,cn(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){le("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){le("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)le("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let r=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(r=>mo(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(a=>a.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){le("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,i,a){let s=rr.get(r);if(!s)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,s,i,a)}async createTemporaryTensor(e,t,r){le("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let i=rr.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let a=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,a,i,r,!1);let s=this.temporarySessionTensorIds.get(e);return s?s.push(a):this.temporarySessionTensorIds.set(e,[a]),a}uploadTensor(e,t){if(!ge().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");le("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return fn(r,t)}}registerMLTensor(e,t,r,i){let a=rr.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);let s=this.tensorManager.registerTensor(e,t,a,i);return le("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${a}, dimensions: ${i}} -> {tensorId: ${s}}`),s}registerMLConstant(e,t,r,i,a,s,n=!1){if(!s)throw new Error("External mounted files are not available.");let o=e;e.startsWith("./")&&(o=e.substring(2));let l=s.get(o);if(!l)throw new Error(`File with name ${o} not found in preloaded files.`);if(t+r>l.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let d=l.slice(t,t+r).buffer,c;switch(a.dataType){case"float32":c=new Float32Array(d);break;case"float16":c=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(d):new Uint16Array(d);break;case"int32":c=new Int32Array(d);break;case"uint32":c=new Uint32Array(d);break;case"int64":if(n){let f=Ma(new Uint8Array(d),"int64");c=new Int32Array(f.buffer),a.dataType="int32"}else c=new BigInt64Array(d);break;case"uint64":c=new BigUint64Array(d);break;case"int8":c=new Int8Array(d);break;case"int4":case"uint4":case"uint8":c=new Uint8Array(d);break;default:throw new Error(`Unsupported data type: ${a.dataType} in creating WebNN Constant from external data.`)}return le("verbose",()=>`[WebNN] registerMLConstant {dataType: ${a.dataType}, shape: ${a.shape}}} ${n?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),i.constant(a,c)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let i=this.mlContextBySessionId.get(e),a=rr.get(zt(t));return typeof a>"u"?!1:r?!!i?.opSupportLimits().input.dataTypes.includes(a):!!i?.opSupportLimits().output.dataTypes.includes(a)}flush(){}}}),hn=P(()=>{}),Ki,Rr,Nr,go,yo,Zi,Da,_o,mp,xg=P(()=>{lt(),hn(),Ki=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Rr=[],Nr=e=>Math.ceil(Number(e)/16)*16,go=e=>{for(let t=0;t<Rr.length;t++){let r=Rr[t];if(e<=r)return r}return Math.ceil(e/16)*16},yo=1,Zi=()=>yo++,Da=async(e,t,r,i)=>{let a=Nr(r),s=e.device.createBuffer({size:a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let n=e.getCommandEncoder();e.endComputePass(),n.copyBufferToBuffer(t,0,s,0,a),e.flush(),await s.mapAsync(GPUMapMode.READ);let o=s.getMappedRange();if(i){let l=i();return l.set(new Uint8Array(o,0,r)),l}else return new Uint8Array(o.slice(0,r))}finally{s.destroy()}},_o=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Ki)Rr.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,i=t.byteOffset,a=t.byteLength,s=Nr(a),n=this.storageCache.get(e);if(!n)throw new Error("gpu data for uploading does not exist");if(Number(n.originalSize)!==a)throw new Error(`inconsistent data size. gpu data size=${n.originalSize}, data size=${a}`);let o=this.backend.device.createBuffer({mappedAtCreation:!0,size:s,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),l=o.getMappedRange();new Uint8Array(l).set(new Uint8Array(r,i,a)),o.unmap();let d=this.backend.device.createCommandEncoder();d.copyBufferToBuffer(o,0,n.gpuData.buffer,0,s),this.backend.device.queue.submit([d.finish()]),o.destroy(),le("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let a=Nr(r.originalSize),s=this.backend.getCommandEncoder();this.backend.endComputePass(),s.copyBufferToBuffer(r.gpuData.buffer,0,i.gpuData.buffer,0,a)}registerExternalBuffer(e,t,r){let i;if(r){if(i=r[0],e===r[1])return le("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=Zi();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),le("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),le("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=go(e),i,a=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,s=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(a||s){let o=(a?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?i=o.pop():i=this.backend.device.createBuffer({size:r,usage:t}):i=this.backend.device.createBuffer({size:r,usage:t})}else i=this.backend.device.createBuffer({size:r,usage:t});let n={id:Zi(),type:0,buffer:i};return this.storageCache.set(n.id,{gpuData:n,originalSize:Number(e)}),le("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${n.id}`),n}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return le("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Da(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Ki.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(le("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},mp=(...e)=>new _o(...e)}),bo,ce,we=P(()=>{bo=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},ce=e=>new bo(e)}),Gt,Mr,ke,Ie,Z,be,Pa,Wt,$t,H,ir,R,G,gp,mn,wo,yp,ne=P(()=>{J(),ae(),Gt=64,Mr=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},ke=(e,t=1)=>{let r=Mr(e,t);return typeof r=="string"?r:r[0]},Ie=(e,t=1)=>{let r=Mr(e,t);return typeof r=="string"?r:r[1]},Z=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:O.computeStrides(r)})}),t},be=e=>e%4===0?4:e%2===0?2:1,Pa=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Wt=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,$t=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,H=(e,t,r,i)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,ir=(e,t,r,i,a)=>{let s=typeof r=="number",n=s?r:r.length,o=[...new Array(n).keys()],l=n<2?"u32":n<=4?`vec${n}<u32>`:`array<u32, ${n}>`,d=Mr(t,a),c=typeof d=="string"?d:d[1],f=typeof d=="string"?d:d[0],h={indices:l,value:c,storage:f,tensor:t},y=N=>typeof N=="string"?N:`${N}u`,g={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=s?"uniforms.":"",k=`${b}${e}_shape`,$=`${b}${e}_strides`,w="";for(let N=0;N<n-1;N++)w+=`
    let dim${N} = current / ${H($,N,n)};
    let rest${N} = current % ${H($,N,n)};
    indices[${N}] = dim${N};
    current = rest${N};
    `;w+=`indices[${n-1}] = current;`;let S=n<2?"":`
  fn o2i_${e}(offset: u32) -> ${h.indices} {
    var indices: ${h.indices};
    var current = offset;
    ${w}
    return indices;
  }`,x=N=>(g.offsetToIndices=!0,n<2?N:`o2i_${e}(${N})`),T=[];if(n>=2)for(let N=n-1;N>=0;N--)T.push(`${H($,N,n)} * (indices[${N}])`);let C=n<2?"":`
  fn i2o_${e}(indices: ${h.indices}) -> u32 {
    return ${T.join("+")};
  }`,E=N=>(g.indicesToOffset=!0,n<2?N:`i2o_${e}(${N})`),z=(...N)=>n===0?"0u":`${h.indices}(${N.map(y).join(",")})`,M=(N,W)=>n<2?`${N}`:`${H(N,W,n)}`,U=(N,W,te)=>n<2?`${N}=${te};`:`${H(N,W,n)}=${te};`,Q={},F=(N,W)=>{g.broadcastedIndicesToOffset=!0;let te=`${W.name}broadcastedIndicesTo${e}Offset`;if(te in Q)return`${te}(${N})`;let A=[];for(let ie=n-1;ie>=0;ie--){let Ce=W.indicesGet("outputIndices",ie+W.rank-n);A.push(`${M($,ie)} * (${Ce} % ${M(k,ie)})`)}return Q[te]=`fn ${te}(outputIndices: ${W.type.indices}) -> u32 {
             return ${A.length>0?A.join("+"):"0u"};
           }`,`${te}(${N})`},ee=(N,W)=>(()=>{if(h.storage===h.value)return`${e}[${N}]=${W};`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`${e}[${N}]=vec2<u32>(u32(${W}), select(0u, 0xFFFFFFFFu, ${W} < 0));`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`${e}[${N}]=vec2<u32>(u32(${W}), 0u);`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`${e}[${N}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${W}));`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),q=N=>(()=>{if(h.storage===h.value)return`${e}[${N}]`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`i32(${e}[${N}].x)`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`u32(${e}[${N}].x)`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${N}] & 0xFFu), bool(${e}[${N}] & 0xFF00u), bool(${e}[${N}] & 0xFF0000u), bool(${e}[${N}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),re=n<2?"":`
  fn get_${e}ByIndices(indices: ${h.indices}) -> ${c} {
    return ${q(`i2o_${e}(indices)`)};
  }`,X=n<2?"":(()=>{let N=o.map(te=>`d${te}: u32`).join(", "),W=o.map(te=>`d${te}`).join(", ");return`
  fn get_${e}(${N}) -> ${c} {
    return get_${e}ByIndices(${z(W)});
  }`})(),V=(...N)=>{if(N.length!==n)throw new Error(`indices length must be ${n}`);let W=N.map(y).join(",");return n===0?q("0u"):n===1?q(W[0]):(g.get=!0,g.getByIndices=!0,g.indicesToOffset=!0,`get_${e}(${W})`)},oe=N=>n<2?q(N):(g.getByIndices=!0,g.indicesToOffset=!0,`get_${e}ByIndices(${N})`),j=n<2?"":`
  fn set_${e}ByIndices(indices: ${h.indices}, value: ${c}) {
    ${ee(`i2o_${e}(indices)`,"value")}
  }`,ue=n<2?"":(()=>{let N=o.map(te=>`d${te}: u32`).join(", "),W=o.map(te=>`d${te}`).join(", ");return`
  fn set_${e}(${N}, value: ${c}) {
    set_${e}ByIndices(${z(W)}, value);
  }`})();return{impl:()=>{let N=[],W=!1;return g.offsetToIndices&&(N.push(S),W=!0),g.indicesToOffset&&(N.push(C),W=!0),g.broadcastedIndicesToOffset&&(Object.values(Q).forEach(te=>N.push(te)),W=!0),g.set&&(N.push(ue),W=!0),g.setByIndices&&(N.push(j),W=!0),g.get&&(N.push(X),W=!0),g.getByIndices&&(N.push(re),W=!0),!s&&W&&N.unshift(`const ${k} = ${h.indices}(${r.join(",")});`,`const ${$} = ${h.indices}(${O.computeStrides(r).join(",")});`),N.join(`
`)},type:h,offsetToIndices:x,indicesToOffset:E,broadcastedIndicesToOffset:F,indices:z,indicesGet:M,indicesSet:U,set:(...N)=>{if(N.length!==n+1)throw new Error(`indices length must be ${n}`);let W=N[n];if(typeof W!="string")throw new Error("value must be string");let te=N.slice(0,n).map(y).join(",");return n===0?ee("0u",W):n===1?ee(te[0],W):(g.set=!0,g.setByIndices=!0,g.indicesToOffset=!0,`set_${e}(${te}, ${W})`)},setByOffset:ee,setByIndices:(N,W)=>n<2?ee(N,W):(g.setByIndices=!0,g.indicesToOffset=!0,`set_${e}ByIndices(${N}, ${W});`),get:V,getByOffset:q,getByIndices:oe,usage:i,name:e,strides:$,shape:k,rank:n}},R=(e,t,r,i=1)=>ir(e,t,r,"input",i),G=(e,t,r,i=1)=>ir(e,t,r,"output",i),gp=(e,t,r)=>ir(e,t,r,"atomicOutput",1),mn=(e,t,r,i=1)=>ir(e,t,r,"internal",i),wo=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Gt){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let a=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,s=a?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,n=a?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${i})
  fn main(${s}) {
    ${n}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:i}of this.uniforms)if(i&&i>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i/4)}>`);else{let a=i==null||i===1?r:`vec${i}<${r}>`;e.push(`${t}:${a}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},yp=(e,t)=>new wo(e,t)}),$o,Qi,vo,xo,ko,So,Ue,_p,bp,vt=P(()=>{J(),ae(),we(),ne(),$o=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Qi=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),vo=(e,t)=>O.sortBasedOnPerm(e,Qi(e.length,t)),xo=(e,t,r,i)=>{let a=`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let s=0;s<t;++s)a+=`a[${e[s]}]=i[${s}];`;return a+="return a;}"},ko=(e,t)=>{let r=[],i=[];for(let a=0;a<e.length;++a)e[a]!==1&&r.push(e[a]),e[t[a]]!==1&&i.push(t[a]);return{newShape:r,newPerm:i}},So=(e,t)=>{let r=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<r)return!1;r=e[i]}return!0},Ue=(e,t)=>{let r=e.dataType,i=e.dims.length,a=Qi(i,t),s=vo(e.dims,a),n=e.dims,o=s,l=i<2||So(a,e.dims),d;if(l)return d=g=>{let b=R("input",r,n,4),k=G("output",r,o,4);return`
  ${g.registerUniform("output_size","u32").declareVariables(b,k)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let g=O.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64/4)},programUniforms:[{type:12,data:Math.ceil(g/4)}]}},getShaderSource:d};let{newShape:c,newPerm:f}=ko(e.dims,a),h=O.areEqual(f,[2,3,1]),y=O.areEqual(f,[3,1,2]);if(c.length===2||h||y){n=h?[c[0],c[1]*c[2]]:y?[c[0]*c[1],c[2]]:c,o=[n[1],n[0]];let g=16;return d=b=>{let k=R("a",r,n.length),$=G("output",r,o.length);return`
  ${b.registerUniform("output_size","u32").declareVariables(k,$)}
  var<workgroup> tile : array<array<${$.type.value}, ${g+1}>, ${g}>;
  ${b.mainStart([g,g,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${g} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${g}u + local_id.x;
    let input_row = workgroup_id_x * ${g}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${k.getByIndices(`${k.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${g}u + local_id.x;
    let output_row = workgroup_id_y * ${g}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${$.setByIndices(`${$.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=O.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/g),y:Math.ceil(o[0]/g)},programUniforms:[{type:12,data:b},...Z(n,o)]}},getShaderSource:d}}return d=g=>{let b=R("a",r,n.length),k=G("output",r,o.length);return`
  ${g.registerUniform("output_size","u32").declareVariables(b,k)}

  ${xo(a,i,b,k)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${k.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${k.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let g=O.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},...Z(n,o)]}},getShaderSource:d}},_p=(e,t)=>{$o(e.inputs,t.perm),e.compute(Ue(e.inputs[0],t.perm))},bp=e=>ce({perm:e.perm})}),To,Io,Eo,Co,zo,Oo,Ao,Bo,Ro,No,He,wp,$p,vp,xp,kp,Sp,Tp,Ip,Ep,Cp,kg=P(()=>{J(),ae(),ne(),gn(),vt(),To={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Io={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Eo={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Co={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},zo=(e,t)=>{let r=[];for(let i=t-e;i<t;++i)r.push(i);return r},Oo=(e,t)=>{let r=[],i=e.length;for(let s=0;s<i;s++)t.indexOf(s)===-1&&r.push(e[s]);let a=t.map(s=>e[s]);return[r,a]},Ao=(e,t)=>{let r=e.length+t.length,i=[],a=0;for(let s=0;s<r;s++)t.indexOf(s)===-1?i.push(e[a++]):i.push(1);return i},Bo=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Ro=(e,t)=>{let r=[];if(!Bo(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&r.push(i);e.forEach(i=>r.push(i))}return r},No=(e,t,r,i,a,s,n)=>{let o=r[0].dims,l=O.size(s),d=O.size(n),c=R("_A",r[0].dataType,o),f=G("output",a,s),h=64;l===1&&(h=256);let y=`
          var<workgroup> aBestValues : array<f32, ${h}>;
       `,g=b=>`
        ${b.registerUniform("reduceSize","u32").declareVariables(c,f)}
        ${y}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${b.mainStart(h)}

          let outputIndex = global_idx / ${h};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Eo[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${h}) {
           let candidate = f32(${c.getByOffset("offset + k")});
           bestValue = ${To[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${h}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Io[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${f.setByOffset("outputIndex",`${i==="mean"?`${f.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${f.type.storage}(${Co[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${h}`,inputDependencies:["type"]},getShaderSource:g,getRunData:()=>({outputs:[{dims:s,dataType:a}],dispatchGroup:{x:l},programUniforms:[{type:12,data:d}]})}},He=(e,t,r,i)=>{let a=e.inputs.length===1?r:Ua(e.inputs,r),s=a.axes;s.length===0&&!a.noopWithEmptyAxes&&(s=e.inputs[0].dims.map((y,g)=>g));let n=O.normalizeAxes(s,e.inputs[0].dims.length),o=n,l=e.inputs[0],d=Ro(o,e.inputs[0].dims.length);d.length>0&&(l=e.compute(Ue(e.inputs[0],d),{inputs:[0],outputs:[-1]})[0],o=zo(o.length,l.dims.length));let[c,f]=Oo(l.dims,o),h=c;a.keepDims&&(h=Ao(c,n)),e.compute(No(t,a.cacheKey,[l],i,e.inputs[0].dataType,h,f),{inputs:[l]})},wp=(e,t)=>{He(e,"ReduceMeanShared",t,"mean")},$p=(e,t)=>{He(e,"ReduceL1Shared",t,"l1")},vp=(e,t)=>{He(e,"ReduceL2Shared",t,"l2")},xp=(e,t)=>{He(e,"ReduceLogSumExpShared",t,"logSumExp")},kp=(e,t)=>{He(e,"ReduceMaxShared",t,"max")},Sp=(e,t)=>{He(e,"ReduceMinShared",t,"min")},Tp=(e,t)=>{He(e,"ReduceProdShared",t,"prod")},Ip=(e,t)=>{He(e,"ReduceSumShared",t,"sum")},Ep=(e,t)=>{He(e,"ReduceSumSquareShared",t,"sumSquare")},Cp=(e,t)=>{He(e,"ReduceLogSumShared",t,"logSum")}}),Fe,Mo,Jr,Ua,je,Do,Po,Uo,qo,Wo,Lo,Vo,Go,Ho,Fo,Ke,zp,Op,Ap,Bp,Rp,Np,Mp,Dp,Pp,Up,gn=P(()=>{J(),ae(),we(),ne(),kg(),Fe=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Mo=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Jr=(e,t,r,i,a,s,n=!1,o=!1)=>{let l=[],d=r[0].dims,c=d.length,f=O.normalizeAxes(a,c),h=!o&&f.length===0;d.forEach((b,k)=>{h||f.indexOf(k)>=0?n&&l.push(1):l.push(b)});let y=l.length,g=O.size(l);return{name:e,shaderCache:t,getShaderSource:b=>{let k=[],$=R("_A",r[0].dataType,c),w=G("output",s,y),S=i($,w,f),x=S[2];for(let T=0,C=0;T<c;T++)h||f.indexOf(T)>=0?(n&&C++,x=`for(var j${T}: u32 = 0; j${T} < ${d[T]}; j${T}++) {
                  ${S[2].includes("last_index")?`let last_index = j${T};`:""}
                  ${$.indicesSet("input_indices",T,`j${T}`)}
                  ${x}
                }`):(k.push(`${$.indicesSet("input_indices",T,w.indicesGet("output_indices",C))};`),C++);return`

        ${b.registerUniform("output_size","u32").declareVariables($,w)}

        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${$.type.indices};
          let output_indices = ${w.offsetToIndices("global_idx")};

          ${k.join(`
`)}
          ${S[0]}       // init ops for reduce max/min
          ${S[1]}
          ${x}
          ${S[3]}
          ${S.length===4?w.setByOffset("global_idx","value"):S.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:l,dataType:s}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},...Z(d,l)]})}},Ua=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),ce({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},je=(e,t,r,i)=>{let a=e.inputs,s=a.length===1?r:Ua(a,r);e.compute(Jr(t,{hint:s.cacheKey,inputDependencies:["rank"]},[a[0]],s.noopWithEmptyAxes&&s.axes.length===0?Mo:i,s.axes,a[0].dataType,s.keepDims,s.noopWithEmptyAxes),{inputs:[0]})},Do=(e,t)=>{Fe(e.inputs),je(e,"ReduceLogSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},Po=(e,t)=>{Fe(e.inputs),je(e,"ReduceL1",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},Uo=(e,t)=>{Fe(e.inputs),je(e,"ReduceL2",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},qo=(e,t)=>{Fe(e.inputs),je(e,"ReduceLogSumExp",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},Wo=(e,t)=>{Fe(e.inputs),je(e,"ReduceMax",t,(r,i,a)=>{let s=[];for(let n=0;n<r.rank;n++)(a.indexOf(n)>=0||a.length===0)&&s.push(r.indicesSet("input_indices",n,0));return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},Lo=(e,t)=>{Fe(e.inputs),je(e,"ReduceMean",t,(r,i,a)=>{let s=1;for(let n=0;n<r.rank;n++)(a.indexOf(n)>=0||a.length===0)&&(s*=e.inputs[0].dims[n]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${s});`]})},Vo=(e,t)=>{Fe(e.inputs),je(e,"ReduceMin",t,(r,i,a)=>{let s=[];for(let n=0;n<r.rank;n++)(a.indexOf(n)>=0||a.length===0)&&s.push(`input_indices[${n}] = 0;`);return[`${s.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},Go=(e,t)=>{Fe(e.inputs),je(e,"ReduceProd",t,(r,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},Ho=(e,t)=>{Fe(e.inputs),je(e,"ReduceSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},Fo=(e,t)=>{Fe(e.inputs),je(e,"ReduceSumSquare",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Ke=(e,t,r)=>{if(t.length===0)return r;let i=1,a=1;for(let s=0;s<t.length;s++)t.indexOf(s)===-1?i*=e[s]:a*=e[s];return a<32&&i>1024},zp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Lo(e,t):wp(e,t)},Op=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Po(e,t):$p(e,t)},Ap=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Uo(e,t):vp(e,t)},Bp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?qo(e,t):xp(e,t)},Rp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Wo(e,t):kp(e,t)},Np=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Vo(e,t):Sp(e,t)},Mp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Go(e,t):Tp(e,t)},Dp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ho(e,t):Ip(e,t)},Pp=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Fo(e,t):Ep(e,t)},Up=(e,t)=>{Ke(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Do(e,t):Cp(e,t)}}),Xi,qp,Wp,qa,Sg=P(()=>{J(),we(),gn(),Xi=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},qp=(e,t)=>{Xi(e.inputs);let r=(i,a,s)=>{let n=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&n.push(`input_indices[${o}] = 0;`);return[`${n.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(Jr("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Wp=(e,t)=>{Xi(e.inputs);let r=(i,a,s)=>{let n=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&n.push(`input_indices[${o}] = 0;`);return[`${n.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(Jr("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},qa=e=>ce(e)}),jo,Dr,Ko,Zo,Qo,_r,Xo,Lp,yn=P(()=>{J(),ae(),hn(),ne(),jo=(e,t)=>{let r=e[0],i=e[1],a=e[2],s=e[3],n=e[4],o=e[5];if(n&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let l=r.dims[0],d=r.dims[1],c=r.dims[2];if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==c)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(a.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let f=a.dims[0]/3,h=f,y=h;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let S of t.qkvHiddenSizes)if(S%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");f=t.qkvHiddenSizes[0],h=t.qkvHiddenSizes[1],y=t.qkvHiddenSizes[2]}let g=d;if(f!==h)throw new Error("qkv_hidden_sizes first element should be same as the second");if(a.dims[0]!==f+h+y)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(n){if(h!==y)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(n.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(n.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(n.dims[1]!==l)throw new Error('Input "past" second dimension must be batch_size');if(n.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(n.dims[4]!==h/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=n.dims[3])}let k=g+b,$=-1,w=0;if(s)throw new Error("Mask not supported");if(n)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==l||o.dims[1]!==t.numHeads||o.dims[2]!==d||o.dims[3]!==k)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:l,sequenceLength:d,pastSequenceLength:b,kvSequenceLength:g,totalSequenceLength:k,maxSequenceLength:$,inputHiddenSize:c,hiddenSize:f,vHiddenSize:y,headSize:Math.floor(f/t.numHeads),vHeadSize:Math.floor(y/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:w,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Dr=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,Ko=(e,t,r,i,a,s,n,o)=>{let l=be(n?1:s),d=64,c=s/l;c<d&&(d=32);let f=Math.ceil(s/l/d),h=[{type:12,data:t},{type:12,data:r},{type:12,data:i},{type:12,data:a},{type:12,data:c},{type:12,data:f}],y=ke(e.dataType,l),g=Ie(1,l),b=["type"];n&&b.push("type"),o&&b.push("type");let k=$=>{let w=G("x",e.dataType,e.dims,l),S=[w],x=n?R("seq_lens",n.dataType,n.dims):void 0;x&&S.push(x);let T=o?R("total_sequence_length_input",o.dataType,o.dims):void 0;T&&S.push(T);let C=Ie(e.dataType),E=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${d}>;
  var<workgroup> thread_sum: array<f32, ${d}>;
  ${$.registerUniforms(E).declareVariables(...S)}
  ${$.mainStart([d,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Dr(x,T,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${d}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${n?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${g}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${g}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(l){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${d}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${g}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${g}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(l){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${d}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${w.type.value}(${C}(1.0) / ${C}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${g}(x[offset + i]);
        x[offset + i] = ${w.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${n?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${w.type.value}(${C}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${d};${y};${l}`,inputDependencies:b},getShaderSource:k,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:a,z:t*r},programUniforms:h})}},Zo=(e,t,r,i,a,s,n,o,l)=>{let d=n+s.kvSequenceLength,c=[s.batchSize,s.numHeads,s.sequenceLength,d],f=e>1&&i,h=s.kvNumHeads?s.kvNumHeads:s.numHeads,y=f?[s.batchSize,h,d,s.headSize]:void 0,g=s.nReps?s.nReps:1,b=s.scale===0?1/Math.sqrt(s.headSize):s.scale,k=be(s.headSize),$=s.headSize/k,w=12,S={x:Math.ceil(d/w),y:Math.ceil(s.sequenceLength/w),z:s.batchSize*s.numHeads},x=[{type:12,data:s.sequenceLength},{type:12,data:$},{type:12,data:d},{type:12,data:s.numHeads},{type:12,data:s.headSize},{type:1,data:b},{type:12,data:n},{type:12,data:s.kvSequenceLength},{type:12,data:g}],T=f&&i&&O.size(i.dims)>0,C=["type","type"];T&&C.push("type"),a&&C.push("type"),o&&C.push("type"),l&&C.push("type");let E=[{dims:c,dataType:t.dataType,gpuDataType:0}];f&&E.push({dims:y,dataType:t.dataType,gpuDataType:0});let z=M=>{let U=R("q",t.dataType,t.dims,k),Q=R("key",r.dataType,r.dims,k),F=[U,Q];if(T){let j=R("past_key",i.dataType,i.dims,k);F.push(j)}a&&F.push(R("attention_bias",a.dataType,a.dims));let ee=o?R("seq_lens",o.dataType,o.dims):void 0;ee&&F.push(ee);let q=l?R("total_sequence_length_input",l.dataType,l.dims):void 0;q&&F.push(q);let re=G("output",t.dataType,c),X=[re];f&&X.push(G("present_key",t.dataType,y,k));let V=Ie(1,k),oe=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${w}u;

  var<workgroup> tileQ: array<${U.type.storage}, ${w*w}>;
  var<workgroup> tileK: array<${U.type.storage}, ${w*w}>;
  ${M.registerUniforms(oe).declareVariables(...F,...X)}
  ${M.mainStart([w,w,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${g===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${g===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Dr(ee,q,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${T&&f?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${f?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${V}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${T&&f?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${f?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${V}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(k){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${k}`)}})()};
        output[outputIdx] = ${re.type.value} (sum * uniforms.alpha) + ${a?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${k};${a!==void 0};${i!==void 0};${e}`,inputDependencies:C},getRunData:()=>({outputs:E,dispatchGroup:S,programUniforms:x}),getShaderSource:z}},Qo=(e,t,r,i,a,s,n=void 0,o=void 0)=>{let l=s+a.kvSequenceLength,d=a.nReps?a.nReps:1,c=a.vHiddenSize*d,f=e>1&&i,h=a.kvNumHeads?a.kvNumHeads:a.numHeads,y=f?[a.batchSize,h,l,a.headSize]:void 0,g=[a.batchSize,a.sequenceLength,c],b=12,k={x:Math.ceil(a.vHeadSize/b),y:Math.ceil(a.sequenceLength/b),z:a.batchSize*a.numHeads},$=[{type:12,data:a.sequenceLength},{type:12,data:l},{type:12,data:a.vHeadSize},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:12,data:c},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:d}],w=f&&i&&O.size(i.dims)>0,S=["type","type"];w&&S.push("type"),n&&S.push("type"),o&&S.push("type");let x=[{dims:g,dataType:t.dataType,gpuDataType:0}];f&&x.push({dims:y,dataType:t.dataType,gpuDataType:0});let T=C=>{let E=R("probs",t.dataType,t.dims),z=R("v",r.dataType,r.dims),M=[E,z];w&&M.push(R("past_value",i.dataType,i.dims));let U=n?R("seq_lens",n.dataType,n.dims):void 0;n&&M.push(U);let Q=o?R("total_sequence_length_input",o.dataType,o.dims):void 0;o&&M.push(Q);let F=[G("output",t.dataType,g)];f&&F.push(G("present_value",t.dataType,y));let ee=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${E.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${E.type.value}, ${b*b}>;
  ${C.registerUniforms(ee).declareVariables(...M,...F)}
  ${C.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${d===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${d===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Dr(U,Q,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${w&&f?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${f?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${E.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${w&&f?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${f?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:S},getRunData:()=>({outputs:x,dispatchGroup:k,programUniforms:$}),getShaderSource:T}},_r=(e,t,r,i,a,s,n,o,l,d,c=void 0,f=void 0)=>{let h=Math.min(e.outputCount,1+(n?1:0)+(o?1:0)),y=h>1?d.pastSequenceLength:0,g=y+d.kvSequenceLength,b=l&&O.size(l.dims)>0?l:void 0,k=[t,r];h>1&&n&&O.size(n.dims)>0&&k.push(n),b&&k.push(b),c&&k.push(c),f&&k.push(f);let $=e.compute(Zo(h,t,r,n,b,d,y,c,f),{inputs:k,outputs:h>1?[-1,1]:[-1]})[0];e.compute(Ko($,d.batchSize,d.numHeads,y,d.sequenceLength,g,c,f),{inputs:c&&f?[$,c,f]:[$],outputs:[]});let w=[$,i];h>1&&o&&O.size(o.dims)>0&&w.push(o),c&&w.push(c),f&&w.push(f),e.compute(Qo(h,$,i,o,d,y,c,f),{inputs:w,outputs:h>1?[0,2]:[0]})},Xo=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,a=t.inputHiddenSize,s=t.headSize,n=12,o={x:Math.ceil(t.headSize/n),y:Math.ceil(t.sequenceLength/n),z:t.batchSize*t.numHeads},l=[e.inputs[0],e.inputs[1],e.inputs[2]],d=[{type:12,data:i},{type:12,data:a},{type:12,data:s},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],c=f=>{let h=G("output_q",l[0].dataType,r),y=G("output_k",l[0].dataType,r),g=G("output_v",l[0].dataType,r),b=R("input",l[0].dataType,l[0].dims),k=R("weight",l[1].dataType,l[1].dims),$=R("bias",l[2].dataType,l[2].dims),w=b.type.storage,S=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${n}u;
  var<workgroup> tileInput: array<${w}, ${n*n}>;
  var<workgroup> tileWeightQ: array<${w}, ${n*n}>;
  var<workgroup> tileWeightK: array<${w}, ${n*n}>;
  var<workgroup> tileWeightV: array<${w}, ${n*n}>;
  ${f.registerUniforms(S).declareVariables(b,k,$,h,y,g)}
  ${f.mainStart([n,n,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${w}(0);
    var valueK = ${w}(0);
    var valueV = ${w}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:d}),getShaderSource:c},{inputs:l,outputs:[-1,-1,-1]})},Lp=(e,t)=>{let r=jo(e.inputs,t),[i,a,s]=Xo(e,r);return _r(e,i,a,s,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Yo,Jo,eu,Vp,Tg=P(()=>{Je(),J(),ae(),we(),ne(),Yo=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(i,a,s)=>{let n=a.length;if(n!==i.length)throw new Error(`${s}: num dimensions != ${n}`);a.forEach((o,l)=>{if(o!==i[l])throw new Error(`${s}: dim[${l}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,i,"Invalid input scale"),r(e[2].dims,i,"Invalid input B"),r(e[3].dims,i,"Invalid input mean"),r(e[4].dims,i,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},Jo=(e,t)=>{let{epsilon:r,spatial:i,format:a}=t,s=e[0].dims,n=i?be(s[s.length-1]):1,o=a==="NHWC"&&s.length>1?n:1,l=O.size(s)/n,d=i,c=d?s.length:s,f=R("x",e[0].dataType,e[0].dims,n),h=R("scale",e[1].dataType,e[1].dims,o),y=R("bias",e[2].dataType,e[2].dims,o),g=R("inputMean",e[3].dataType,e[3].dims,o),b=R("inputVar",e[4].dataType,e[4].dims,o),k=G("y",e[0].dataType,c,n),$=()=>{let S="";if(i)S=`let cOffset = ${s.length===1?"0u":a==="NHWC"?`outputIndices[${s.length-1}] / ${n}`:"outputIndices[1]"};`;else if(a==="NCHW")S=`
            ${k.indicesSet("outputIndices","0","0")}
            let cOffset = ${k.indicesToOffset("outputIndices")};`;else{S=`var cIndices = ${h.type.indices}(0);
                       cIndices[0] = outputIndices[${s.length-1}];`;for(let x=1;x<h.rank;x++)S+=`cIndices[${x}] = outputIndices[${x}];`;S+=`let cOffset = ${h.indicesToOffset("cIndices")};`}return S},w=S=>`
  const epsilon = ${r};
  ${S.registerUniform("outputSize","u32").declareVariables(f,h,y,g,b,k)}
  ${S.mainStart()}
  ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${k.offsetToIndices(`global_idx * ${n}`)};
    ${$()}
    let scale = ${h.getByOffset("cOffset")};
    let bias = ${y.getByOffset("cOffset")};
    let inputMean = ${g.getByOffset("cOffset")};
    let inputVar = ${b.getByOffset("cOffset")};
    let x = ${f.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${k.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${n}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:w,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d?[{type:12,data:l},...Z(s)]:[{type:12,data:l}]})}},eu=e=>ce(e),Vp=(e,t)=>{let{inputs:r,outputCount:i}=e,a=eu({...t,outputCount:i});if(he.webgpu.validateInputContent&&Yo(r,a),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Jo(r,a))}}),tu,ru,Gp,Ig=P(()=>{ae(),ne(),tu=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},ru=e=>{let t=e[0].dims,r=e[0].dims[2],i=O.size(t)/4,a=e[0].dataType,s=R("input",a,t,4),n=R("bias",a,[r],4),o=R("residual",a,t,4),l=G("output",a,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:d=>`
  const channels = ${r}u / 4;
  ${d.declareVariables(s,n,o,l)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${s.getByOffset("global_idx")}
      + ${n.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${l.setByOffset("global_idx","value")}
  }`}},Gp=e=>{tu(e.inputs),e.compute(ru(e.inputs))}}),iu,pe,Hp,Fp,jp,Kp,Zp,Qp,Xp,Yp,Jp,au,ec,tc,rc,ic,cr,ac,Fr,nc,sc,oc,uc,lc,dc,pc,cc,fc,hc,mc,gc,yc,_c,bc,wc,Yi,$c,Wa,La,vc,xc,kc,nu,su,Sc,_n=P(()=>{J(),ae(),we(),ne(),iu=(e,t,r,i,a,s,n)=>{let o=Math.ceil(t/4),l="";typeof a=="string"?l=`${a}(a)`:l=a("a");let d=R("inputData",r,[o],4),c=G("outputData",i,[o],4),f=[{name:"vec_size",type:"u32"}];return n&&f.push(...n),`
      ${e.registerUniforms(f).declareVariables(d,c)}

  ${s??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${d.getByOffset("global_idx")};
    ${c.setByOffset("global_idx",l)}
  }`},pe=(e,t,r,i,a,s=e.dataType,n,o)=>{let l=[{type:12,data:Math.ceil(O.size(e.dims)/4)}];return n&&l.push(...n),{name:t,shaderCache:{hint:a,inputDependencies:["type"]},getShaderSource:d=>iu(d,O.size(e.dims),e.dataType,s,r,i,o),getRunData:d=>({outputs:[{dims:e.dims,dataType:s}],dispatchGroup:{x:Math.ceil(O.size(d[0].dims)/64/4)},programUniforms:l})}},Hp=e=>{e.compute(pe(e.inputs[0],"Abs","abs"))},Fp=e=>{e.compute(pe(e.inputs[0],"Acos","acos"))},jp=e=>{e.compute(pe(e.inputs[0],"Acosh","acosh"))},Kp=e=>{e.compute(pe(e.inputs[0],"Asin","asin"))},Zp=e=>{e.compute(pe(e.inputs[0],"Asinh","asinh"))},Qp=e=>{e.compute(pe(e.inputs[0],"Atan","atan"))},Xp=e=>{e.compute(pe(e.inputs[0],"Atanh","atanh"))},Yp=e=>ce(e),Jp=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(pe(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},au=e=>{let t,r,i=e.length>=2&&e[1].data!==0,a=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,r=a?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,r=a?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return ce({min:t,max:r})},ec=(e,t)=>{let r=t||au(e.inputs),i=Ie(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"Clip",a=>`clamp(${a}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},tc=e=>{e.compute(pe(e.inputs[0],"Ceil","ceil"))},rc=e=>{e.compute(pe(e.inputs[0],"Cos","cos"))},ic=e=>{e.compute(pe(e.inputs[0],"Cosh","cosh"))},cr=e=>ce(e),ac=(e,t)=>{let r=Ie(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Fr=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,nc=e=>{let t=Ie(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,Fr(t)))},sc=e=>{e.compute(pe(e.inputs[0],"Exp","exp"))},oc=e=>{e.compute(pe(e.inputs[0],"Floor","floor"))},uc=e=>{let t=Ie(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,Fr(t)))},lc=(e,t)=>{let r=Ie(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},dc=e=>{e.compute(pe(e.inputs[0],"Not",t=>`!${t}`))},pc=e=>{e.compute(pe(e.inputs[0],"Neg",t=>`-${t}`))},cc=e=>{e.compute(pe(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},fc=e=>{let t=Ie(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},hc=e=>{e.compute(pe(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},mc=e=>ce(e),gc=(e,t)=>{let r=Ie(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"HardSigmoid",i=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},yc=e=>{e.compute(pe(e.inputs[0],"Sin","sin"))},_c=e=>{e.compute(pe(e.inputs[0],"Sinh","sinh"))},bc=e=>{e.compute(pe(e.inputs[0],"Sqrt","sqrt"))},wc=e=>{e.compute(pe(e.inputs[0],"Tan","tan"))},Yi=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,$c=e=>{e.compute(pe(e.inputs[0],"Tanh",Yi))},Wa=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Yi("v")};
}
`,La=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,vc=e=>{let t=Ie(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"FastGelu",La,Wa(t),void 0,e.inputs[0].dataType))},xc=(e,t)=>{let r=Ie(e.inputs[0].dataType);return e.compute(pe(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},kc=e=>{e.compute(pe(e.inputs[0],"Log","log"))},nu=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,su=e=>`quick_gelu_impl(${e})`,Sc=(e,t)=>{let r=Ie(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"QuickGelu",su,nu(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),ou,uu,Tc,Eg=P(()=>{ae(),ne(),_n(),ou=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},uu=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=R("input",e[0].dataType,e[0].dims,4),i=R("bias",e[0].dataType,[e[0].dims[2]],4),a=G("output",e[0].dataType,t,4),s=O.size(t)/4,n=ke(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,i,a)}

  ${Fr(n)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(s)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${a.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Tc=e=>{ou(e.inputs),e.compute(uu(e.inputs))}}),lu,du,Ze,Ic,Ec,Cc,zc,Oc,Ac,Bc,Rc,Nc,Mc,Cg=P(()=>{J(),ae(),ne(),lu=(e,t,r,i,a,s,n,o,l,d,c,f)=>{let h,y;typeof o=="string"?h=y=(w,S)=>`${o}((${w}),(${S}))`:typeof o=="function"?h=y=o:(h=o.scalar,y=o.vector);let g=G("outputData",c,i.length,4),b=R("aData",l,t.length,4),k=R("bData",d,r.length,4),$;if(a)if(s){let w=O.size(t)===1,S=O.size(r)===1,x=t.length>0&&t[t.length-1]%4===0,T=r.length>0&&r[r.length-1]%4===0;w||S?$=g.setByOffset("global_idx",y(w?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),S?`${k.type.value}(${k.getByOffset("0")}.x)`:k.getByOffset("global_idx"))):$=`
            let outputIndices = ${g.offsetToIndices("global_idx * 4u")};
            let offsetA = ${b.broadcastedIndicesToOffset("outputIndices",g)};
            let offsetB = ${k.broadcastedIndicesToOffset("outputIndices",g)};
            ${g.setByOffset("global_idx",y(n||x?b.getByOffset("offsetA / 4u"):`${b.type.value}(${b.getByOffset("offsetA / 4u")}[offsetA % 4u])`,n||T?k.getByOffset("offsetB / 4u"):`${k.type.value}(${k.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else $=g.setByOffset("global_idx",y(b.getByOffset("global_idx"),k.getByOffset("global_idx")));else{if(!s)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let w=(S,x,T="")=>{let C=`aData[indexA${x}][componentA${x}]`,E=`bData[indexB${x}][componentB${x}]`;return`
            let outputIndices${x} = ${g.offsetToIndices(`global_idx * 4u + ${x}u`)};
            let offsetA${x} = ${b.broadcastedIndicesToOffset(`outputIndices${x}`,g)};
            let offsetB${x} = ${k.broadcastedIndicesToOffset(`outputIndices${x}`,g)};
            let indexA${x} = offsetA${x} / 4u;
            let indexB${x} = offsetB${x} / 4u;
            let componentA${x} = offsetA${x} % 4u;
            let componentB${x} = offsetB${x} % 4u;
            ${S}[${x}] = ${T}(${h(C,E)});
          `};c===9?$=`
            var data = vec4<u32>(0);
            ${w("data",0,"u32")}
            ${w("data",1,"u32")}
            ${w("data",2,"u32")}
            ${w("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:$=`
            ${w("outputData[global_idx]",0)}
            ${w("outputData[global_idx]",1)}
            ${w("outputData[global_idx]",2)}
            ${w("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(b,k,g)}

        ${f??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${$}
      }`},du=(e,t,r,i,a,s,n=r.dataType)=>{let o=r.dims.map(b=>Number(b)??1),l=i.dims.map(b=>Number(b)??1),d=!O.areEqual(o,l),c=o,f=O.size(o),h=!1,y=!1,g=[d];if(d){let b=Vt.calcShape(o,l,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");c=b.slice(),f=O.size(c);let k=O.size(o)===1,$=O.size(l)===1,w=o.length>0&&o[o.length-1]%4===0,S=l.length>0&&l[l.length-1]%4===0;g.push(k),g.push($),g.push(w),g.push(S);let x=1;for(let T=1;T<c.length;T++){let C=o[o.length-T],E=l[l.length-T];if(C===E)x*=C;else break}x%4===0?(y=!0,h=!0):(k||$||w||S)&&(h=!0)}else h=!0;return g.push(h),{name:e,shaderCache:{hint:t+g.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>lu(b,o,l,c,h,d,y,a,r.dataType,i.dataType,n,s),getRunData:()=>({outputs:[{dims:c,dataType:n}],dispatchGroup:{x:Math.ceil(f/64/4)},programUniforms:[{type:12,data:Math.ceil(O.size(c)/4)},...Z(o,l,c)]})}},Ze=(e,t,r,i,a,s)=>{e.compute(du(t,a??"",e.inputs[0],e.inputs[1],r,i,s))},Ic=e=>{Ze(e,"Add",(t,r)=>`${t}+${r}`)},Ec=e=>{Ze(e,"Div",(t,r)=>`${t}/${r}`)},Cc=e=>{Ze(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},zc=e=>{Ze(e,"Mul",(t,r)=>`${t}*${r}`)},Oc=e=>{let t=R("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Ze(e,"Pow",{scalar:(r,i)=>`pow_custom(${r},${i})`,vector:(r,i)=>`pow_vector_custom(${r},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Ac=e=>{Ze(e,"Sub",(t,r)=>`${t}-${r}`)},Bc=e=>{Ze(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Rc=e=>{Ze(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Nc=e=>{Ze(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Mc=e=>{Ze(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),pu,cu,fu,hu,Dc,Pc,zg=P(()=>{J(),ae(),we(),ne(),pu=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,i=e[r],a=i.dataType,s=i.dims.length;e.forEach((n,o)=>{if(o!==r){if(n.dataType!==a)throw new Error("input tensors should be one type");if(n.dims.length!==s)throw new Error("input tensors should have the same shape");n.dims.forEach((l,d)=>{if(d!==t&&l!==i.dims[d])throw new Error("non concat dimensions must match")})}})},cu=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,fu=(e,t)=>{let r=e.length,i=[];for(let a=0;a<r;++a){let s=t.setByOffset("global_idx",e[a].getByIndices("indices"));r===1?i.push(s):a===0?i.push(`if (inputIndex == ${a}u) { ${s} }`):a===r-1?i.push(`else { ${s} }`):i.push(`else if (inputIndex == ${a}) { ${s} }`)}return i.join(`
`)},hu=(e,t,r,i)=>{let a=O.size(r),s=new Array(e.length),n=new Array(e.length),o=0,l=[],d=[],c=[{type:12,data:a}];for(let b=0;b<e.length;++b)o+=e[b].dims[t],s[b]=o,d.push(e[b].dims.length),n[b]=R(`input${b}`,i,d[b]),l.push("rank"),c.push({type:12,data:s[b]});for(let b=0;b<e.length;++b)c.push(...Z(e[b].dims));c.push(...Z(r));let f=G("output",i,r.length),h=f.indicesGet("indices",t),y=Array.from(Array(s.length).keys()).map(b=>`uniforms.sizeInConcatAxis${b}`).join(","),g=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let k=0;k<e.length;k++)b.registerUniform(`sizeInConcatAxis${k}`,"u32");return b.declareVariables(...n,f)})()}

  ${cu(s.length,y)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${f.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${h});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${s.length}u>(${y});
      ${h} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${fu(n,f)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:r,dataType:i}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:c}),getShaderSource:g}},Dc=(e,t)=>{let r=e.inputs,i=r[0].dims,a=O.normalizeAxis(t.axis,i.length);pu(r,a);let s=i.slice();s[a]=r.reduce((o,l)=>o+(l.dims.length>a?l.dims[a]:0),0);let n=r.filter(o=>O.size(o.dims)>0);e.compute(hu(n,a,s,r[0].dataType),{inputs:n})},Pc=e=>ce({axis:e.axis})}),At,Bt,Rt,bn,Mt=P(()=>{J(),ae(),At=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Bt=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Rt=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},bn=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,i]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:i}}else if(t==="Clip"){let[r,i]=e?.activation_params||[dp,pp];return{activation:t,clipMax:i,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Se,Uc,wn=P(()=>{Se=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Uc=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),qc,Og=P(()=>{qc=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),mr,$n,vn=P(()=>{J(),ae(),ne(),Mt(),mr=(e,t,r,i,a)=>{let s=i-r;return`
      ${Array.from({length:r}).map((n,o)=>`
      if (${H(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,H(a,o+s,i))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},$n=(e,t,r,i,a=!1,s)=>{let n=e[0].dims,o=e[1].dims,l=n[n.length-2],d=o[o.length-1],c=n[n.length-1],f=be(d),h=be(c),y=be(l),g=O.size(r)/f/y,b=e.length>2,k=i?i.slice(0,-2):r.slice(0,-2),$=[O.size(k),l,d],w=[{type:12,data:g},{type:12,data:l},{type:12,data:d},{type:12,data:c}];Bt(t,w),w.push(...Z(k,n,o)),b&&w.push(...Z(e[2].dims)),w.push(...Z($));let S=x=>{let T=mn("batch_dims",e[0].dataType,k.length),C=R("a",e[0].dataType,n.length,h),E=R("b",e[1].dataType,o.length,f),z=G("output",e[0].dataType,$.length,f),M=ke(z.type.tensor),U=At(t,z.type.value,M),Q=[C,E],F="";if(b){let re=a?f:1;Q.push(R("bias",e[2].dataType,e[2].dims.length,re)),F=`${a?`value += bias[col / ${re}];`:`value += ${z.type.value}(bias[row + i]);`}`}let ee=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Rt(t,ee);let q=()=>{let re=`var a_data: ${C.type.value};`;for(let X=0;X<h;X++)re+=`
              let b_data${X} = b[(b_offset + (k + ${X}) * uniforms.N + col) / ${f}];`;for(let X=0;X<y;X++){re+=`a_data = a[(a_offset + (row + ${X}) * uniforms.K + k) / ${h}];`;for(let V=0;V<h;V++)re+=`
            values[${X}] = fma(${E.type.value}(a_data${h===1?"":`[${V}]`}), b_data${V}, values[${X}]);
`}return re};return`
  ${x.registerUniforms(ee).registerInternalVariables(T).declareVariables(...Q,z)}
  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${f})) * ${f};
    var index1 = global_idx / (uniforms.N / ${f});
    let stride1 = uniforms.M / ${y};
    let row = (index1 % stride1) * ${y};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${T.offsetToIndices("batch")};`}

    var a_indices: ${C.type.indices};
    ${mr("a_indices",C,C.rank-2,T.rank,"batch_indices")}
    ${C.indicesSet("a_indices",C.rank-2,0)}
    ${C.indicesSet("a_indices",C.rank-1,0)}
    let a_offset = ${C.indicesToOffset("a_indices")};

    var b_indices: ${E.type.indices};
    ${mr("b_indices",E,E.rank-2,T.rank,"batch_indices")}
    ${E.indicesSet("b_indices",E.rank-2,0)}
    ${E.indicesSet("b_indices",E.rank-1,0)}
    let b_offset = ${E.indicesToOffset("b_indices")};
    var values: array<${z.type.value}, ${y}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${h}) {
      ${q()}
    }
    for (var i = 0u; i < ${y}u; i++) {
      var value = values[i];
      ${F}
      ${U}
      let cur_indices = ${z.type.indices}(batch, row + i, col);
      let offset = ${z.indicesToOffset("cur_indices")};
      ${z.setByOffset(`offset / ${f}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${f};${h};${y};${a}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:w}),getShaderSource:S}}}),mu,gu,Va,Ji,yu,Ga,_u,ei,xn=P(()=>{J(),ae(),ne(),Mt(),vn(),wn(),mu=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,gu=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Va=(e,t,r="f32",i,a=!1,s=32,n=!1,o=32)=>{let l=t[1]*e[1],d=t[0]*e[0],c=a?l:s,f=a?s:l,h=c/t[0],y=s/t[1];if(!((a&&h===4&&e[1]===4||!a&&(h===3||h===4))&&c%t[0]===0&&s%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${a} is true, innerElementSize ${h} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${h} must be 3 or 4.
  tileAWidth ${c} must be divisible by workgroupSize[0]${t[0]}. tileInner ${s} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${h}<${r}>, ${c/h}>, ${f}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${d/e[0]}>, ${s}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${h};
const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${n?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${l};

  let num_tiles = ${n?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${n?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${y};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${mu(a,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${y}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${h===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${gu(a,h)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Ji=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,yu=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Ga=(e,t,r="f32",i,a=!1,s=32,n=!1,o=32,l=!1)=>{let d=e[1]*t[1],c=e[0]*t[0],f=a?d:s,h=a?s:d;if(!(h%t[1]===0&&f%t[0]===0&&s%t[1]===0))throw new Error(`tileAHight ${h} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}, tileInner ${s} must be divisible by workgroupSize[1]${t[1]}`);let y=h/t[1],g=f/t[0],b=s/t[1],k=l?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${d};
    let globalColStart = i32(workgroupId.x) * ${c};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${h}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          ${Ji(a,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${s}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${c}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${a?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${d};

let tileRowA = i32(localId.y) * ${y};
let tileColA = i32(localId.x) * ${g};
let tileRowB = i32(localId.y) * ${b};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${y}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${g}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Ji(a,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${b}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${yu(a)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${f}>, ${h}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${c}>, ${s}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${n?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${n?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${n?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${k}
  }
`},_u=(e,t,r,i,a=!1)=>{let[s,n,o,l]=i,d=ke(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${Se(e,d)} {
      var value = ${Se(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${n.type.indices};
        ${mr("aIndices",n,n.rank-2,s.rank,"batchIndices")}
        ${n.indicesSet("aIndices",n.rank-2,"u32(row)")}
        ${n.indicesSet("aIndices",n.rank-1,"u32(colIn)")}
        value = ${n.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${Se(e,d)} {
      var value = ${Se(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${mr("bIndices",o,o.rank-2,s.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Se(e,d)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${a?"bias[colIn]":`${Se(e,d)}(bias[row])`};`:""}
        ${r}
        ${l.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},ei=(e,t,r,i,a=!1,s)=>{let n=e[0].dims,o=e[1].dims,l=n.slice(0,-2),d=o.slice(0,-2),c=i?i.slice(0,-2):r.slice(0,-2),f=O.size(c),h=n[n.length-2],y=n[n.length-1],g=o[o.length-1],b=y%4===0&&g%4===0,k=h<=8?[4,1,1]:[4,4,1],$=[8,8,1],w=[Math.ceil(g/$[0]/k[0]),Math.ceil(h/$[1]/k[1]),Math.ceil(f/$[2]/k[2])],S=b?4:1,x=[...l,h,y/S],T=x.length,C=[...d,y,g/S],E=C.length,z=[f,h,g/S],M=[{type:6,data:h},{type:6,data:g},{type:6,data:y}];Bt(t,M),M.push(...Z(c,x,C));let U=["rank","rank"],Q=e.length>2;Q&&(M.push(...Z(e[2].dims)),U.push("rank")),M.push(...Z(z));let F=ee=>{let q=c.length,re=mn("batchDims",e[0].dataType,q,1),X=ke(e[0].dataType),V=R("a",e[0].dataType,T,S),oe=R("b",e[1].dataType,E,S),j=G("result",e[0].dataType,z.length,S),ue=[V,oe];if(Q){let ie=a?S:1;ue.push(R("bias",e[2].dataType,e[2].dims.length,ie))}let N=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Rt(t,N);let W=ke(j.type.tensor),te=At(t,j.type.value,W),A=_u(S,Q,te,[re,V,oe,j],a);return`
  ${ee.registerUniforms(N).registerInternalVariables(re).declareVariables(...ue,j)}
  ${A}
  ${b?Va(k,$,X,re):Ga(k,$,X,re)}
                   `};return{name:"MatMul",shaderCache:{hint:`${k};${t.activation};${b};${a}`,inputDependencies:U},getRunData:()=>({outputs:[{dims:s?s(r):r,dataType:e[0].dataType}],dispatchGroup:{x:w[0],y:w[1],z:w[2]},programUniforms:M}),getShaderSource:F}}}),bu,Wc,Ag=P(()=>{J(),lt(),ne(),Mt(),wn(),Og(),xn(),bu=(e,t,r,i,a=!1,s,n=4,o=4,l=4,d="f32")=>{let c=M=>{switch(M){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${d}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${M} is not supported.`)}},f=M=>{switch(M){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${M} is not supported.`)}},h=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,y=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,g=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",b=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",k=e?"row":"col",$=e?"col":"row",w=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${k} / outWidth;
    let outCol = ${k} % outWidth;

    let WRow = ${$} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${$} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${$} % inChannels;
    var resData = ${Se(n,d)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${g} && xCol >= 0 && xCol < ${b}) {
      ${h}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${c(n)}
    }
    return resData;`,S=e?t&&i?`
    let col = colIn * ${n};
    ${w}`:`
    let col = colIn * ${n};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${w}
    }
    return ${Se(n,d)}(0.0);`:i&&r?`
    let col = colIn * ${n};
    ${w}`:`
    let col = colIn * ${n};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${w}
    }
    return ${Se(n,d)}(0.0);`,x=e?i&&r?f(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${f(o)}
    }
    return ${Se(o,d)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${f(o)}
    }
    return ${Se(o,d)}(0.0);`,T=Se(l,d),C=Se(e?n:o,d),E=Se(e?o:n,d),z=At(s,T,d);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${C} {
      ${e?S:x}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${E} {
      ${e?x:S}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${T}) {
      let col = colIn * ${l};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${y}
      ${Uc(a)}
      ${z}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Wc=(e,t,r,i,a,s,n,o,l)=>{let d=t.format==="NHWC",c=d?e[0].dims[3]:e[0].dims[1],f=r[0],h=d?r[2]:r[3],y=d?r[1]:r[2],g=d?r[3]:r[1],b=d&&(c%4===0||c%3===0)&&g%4===0,k=d?g:h*y,$=d?h*y:g,w=[8,8,1],S=i<=8?[4,1,1]:[4,4,1],x=[Math.ceil(k/w[0]/S[0]),Math.ceil($/w[1]/S[1]),Math.ceil(f/w[2]/S[2])];le("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${x}`);let T=b?d&&c%4!==0?3:4:1,C=w[1]*S[1],E=w[0]*S[0],z=Math.max(w[0]*T,w[1]),M=i%C===0,U=a%E===0,Q=s%z===0,F=b?[T,4,4]:[1,1,1],ee=[{type:6,data:i},{type:6,data:a},{type:6,data:s},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Bt(t,ee),ee.push(...Z(e[0].dims,e[1].dims));let q=["rank","rank"];n&&(ee.push(...Z(e[2].dims)),q.push("rank")),ee.push(...Z(r));let re=X=>{let V=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Rt(t,V);let oe=b?4:1,j=ke(e[0].dataType),ue=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${j}>`:j}) {
        result[flatIndex] = ${b?`vec4<${j}>`:j}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${j}>`:j}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,N=R("x",e[0].dataType,e[0].dims.length,T===3?1:T),W=R("w",e[1].dataType,e[1].dims.length,oe),te=[N,W],A=G("result",e[0].dataType,r.length,oe);if(n){let ie=R("bias",e[2].dataType,e[2].dims.length,oe);te.push(ie),ue+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${j}>`:j} {
          return bias[coords.${d?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${qc("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${X.registerUniforms(V).declareVariables(...te,A)}
        ${ue}
        ${bu(d,M,U,Q,n,t,F[0],F[1],F[2],j)}
        ${b?Va(S,w,j,void 0,!d,z):Ga(S,w,j,void 0,!d,z,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${T};${b};${M};${U};${Q};${C};${E};${z}`,inputDependencies:q},getRunData:()=>({outputs:[{dims:l?l(r):r,dataType:e[0].dataType}],dispatchGroup:{x:x[0],y:x[1],z:x[2]},programUniforms:ee}),getShaderSource:re}}}),wu,ea,ar,$u,ta,vu,Lc,Vc,Bg=P(()=>{J(),lt(),ae(),ne(),Mt(),wn(),wu=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},ea=e=>typeof e=="number"?[e,e,e]:e,ar=(e,t)=>t<=1?e:e+(e-1)*(t-1),$u=(e,t,r,i=1)=>{let a=ar(t,i);return Math.floor((e[0]*(r-1)-r+a)/2)},ta=(e,t,r,i,a)=>{a==null&&(a=$u(e,t[0],i[0]));let s=[0,0,0,r];for(let n=0;n<3;n++)e[n]+2*a>=t[n]&&(s[n]=Math.trunc((e[n]-t[n]+2*a)/i[n]+1));return s},vu=(e,t,r,i,a,s,n,o,l,d)=>{let c,f,h,y;if(e==="VALID"&&(e=0),typeof e=="number"){c={top:e,bottom:e,left:e,right:e,front:e,back:e};let g=ta([t,r,i,1],[o,l,d],1,[a,s,n],e);f=g[0],h=g[1],y=g[2]}else if(Array.isArray(e)){if(!e.every((b,k,$)=>b===$[0]))throw Error(`Unsupported padding parameter: ${e}`);c={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let g=ta([t,r,i,1],[o,l,d],1,[a,s,n],e[0]);f=g[0],h=g[1],y=g[2]}else if(e==="SAME_UPPER"){f=Math.ceil(t/a),h=Math.ceil(r/s),y=Math.ceil(i/n);let g=(f-1)*a+o-t,b=(h-1)*s+l-r,k=(y-1)*n+d-i,$=Math.floor(g/2),w=g-$,S=Math.floor(b/2),x=b-S,T=Math.floor(k/2),C=k-T;c={top:S,bottom:x,left:T,right:C,front:$,back:w}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:c,outDepth:f,outHeight:h,outWidth:y}},Lc=(e,t,r,i,a,s=!1,n="channelsLast")=>{let o,l,d,c,f;if(n==="channelsLast")[o,l,d,c,f]=e;else if(n==="channelsFirst")[o,f,l,d,c]=e;else throw new Error(`Unknown dataFormat ${n}`);let[h,,y,g,b]=t,[k,$,w]=ea(r),[S,x,T]=ea(i),C=ar(y,S),E=ar(g,x),z=ar(b,T),{padInfo:M,outDepth:U,outHeight:Q,outWidth:F}=vu(a,l,d,c,k,$,w,C,E,z),ee=s?h*f:h,q=[0,0,0,0,0];return n==="channelsFirst"?q=[o,ee,U,Q,F]:n==="channelsLast"&&(q=[o,U,Q,F,ee]),{batchSize:o,dataFormat:n,inDepth:l,inHeight:d,inWidth:c,inChannels:f,outDepth:U,outHeight:Q,outWidth:F,outChannels:ee,padInfo:M,strideDepth:k,strideHeight:$,strideWidth:w,filterDepth:y,filterHeight:g,filterWidth:b,effectiveFilterDepth:C,effectiveFilterHeight:E,effectiveFilterWidth:z,dilationDepth:S,dilationHeight:x,dilationWidth:T,inShape:e,outShape:q,filterShape:t}},Vc=(e,t,r,i,a,s)=>{let n=s==="channelsLast";n?e[0].dims[3]:e[0].dims[1];let o=[64,1,1],l={x:r.map((k,$)=>$)},d=[Math.ceil(wu(l.x.map(k=>r[k]))/o[0]),1,1];le("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${d}`);let c=1,f=O.size(r),h=[{type:12,data:f},{type:12,data:i},{type:12,data:a},{type:12,data:t.strides},{type:12,data:t.dilations}];Bt(t,h),h.push(...Z(e[0].dims,e[1].dims));let y=["rank","rank"],g=e.length===3;g&&(h.push(...Z(e[2].dims)),y.push("rank")),h.push(...Z(r));let b=k=>{let $=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:a.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Rt(t,$);let w=1,S=ke(e[0].dataType),x=R("x",e[0].dataType,e[0].dims.length,c),T=R("W",e[1].dataType,e[1].dims.length,w),C=[x,T],E=G("result",e[0].dataType,r.length,w),z="";if(g){let Q=R("bias",e[2].dataType,e[2].dims.length,w);C.push(Q),z+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${S} {
          return bias[${n?H("coords",4,5):H("coords",1,5)}];
        }`}let M=Se(c,S),U=At(t,M,S);return`
            ${z}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${x.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${T.getByIndices("aIndices")};
            }
          ${k.registerUniforms($).declareVariables(...C,E)}
          ${k.mainStart()}
          ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${E.offsetToIndices("global_idx")};
              let batch = ${H("coords",0,x.rank)};
              let d2 = ${n?H("coords",x.rank-1,x.rank):H("coords",1,x.rank)};
              let xFRCCorner = vec3<u32>(${n?H("coords",1,x.rank):H("coords",2,x.rank)},
              ${n?H("coords",2,x.rank):H("coords",3,x.rank)},
              ${n?H("coords",3,x.rank):H("coords",4,x.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${n?H("uniforms.x_shape",1,x.rank):H("uniforms.x_shape",2,x.rank)};
              let xShapeZ = ${n?H("uniforms.x_shape",2,x.rank):H("uniforms.x_shape",3,x.rank)};
              let xShapeW = ${n?H("uniforms.x_shape",3,x.rank):H("uniforms.x_shape",4,x.rank)};
              let xShapeU = ${n?H("uniforms.x_shape",4,x.rank):H("uniforms.x_shape",1,x.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${n?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${n?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${n?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${n?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${g?"value = value + getBiasByOutputCoords(coords)":""};
              ${U}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${n};${c};${g}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:d[0],y:d[1],z:d[2]},programUniforms:h}),getShaderSource:b}}}),Gc,Hc,Rg=P(()=>{J(),ae(),ne(),Mt(),Gc=(e,t,r,i)=>{let a=e.length>2,s=a?"value += b[output_channel];":"",n=e[0].dims,o=e[1].dims,l=t.format==="NHWC",d=l?r[3]:r[1],c=d/t.group,f=l&&c>=4?be(d):1,h=O.size(r)/f,y=[{type:12,data:h},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:c}];Bt(t,y),y.push(...Z(n,[o[0],o[1],o[2],o[3]/f]));let g=a?["rank","rank","rank"]:["rank","rank"];y.push(...Z([r[0],r[1],r[2],r[3]/f]));let b=k=>{let $=G("output",e[0].dataType,r.length,f),w=ke($.type.tensor),S=At(t,$.type.value,w),x=R("x",e[0].dataType,n.length),T=R("w",e[1].dataType,o.length,f),C=[x,T];a&&C.push(R("b",e[2].dataType,e[2].dims,f));let E=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Rt(t,E);let z=l?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${x.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${T.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${x.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${T.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${k.registerUniforms(E).declareVariables(...C,$)}

  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${$.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${l?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${l?1:2}], outputIndices[${l?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${f} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${l?2:1}];

    var value: ${$.type.value} = ${$.type.value}(0);
    ${z}
    ${s}
    ${S}
    ${$.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${f}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:y}),getShaderSource:b}},Hc=(e,t,r,i)=>{let a=e.length>2,s=be(r[3]),n=be(r[2]),o=O.size(r)/s/n,l=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/s],d=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/s],c=[r[0],r[1],r[2],r[3]/s],f=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Bt(t,f),f.push(...Z(l,d,c));let h=(n-1)*t.strides[1]+d[1],y=g=>{let b=G("output",e[0].dataType,c.length,s),k=ke(b.type.tensor),$=At(t,b.type.value,k),w=R("x",e[0].dataType,l.length,s),S=R("w",e[1].dataType,d.length,s),x=[w,S];a&&x.push(R("b",e[2].dataType,e[2].dims,s));let T=a?"value += b[output_channel];":"",C=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Rt(t,C),`
  ${g.registerUniforms(C).declareVariables(...x,b)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${n}u;
    let col = (index1 % width1) * ${n}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${w.type.value}, ${h}>;
    var values: array<${b.type.value}, ${n}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${d[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${h}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${w.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${w.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${d[1]}; w_width++) {
          let w_val = ${S.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${n}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${n}u; i++) {
      var value = values[i];
      ${T}
      ${$}
      ${b.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${s};${n};${h};${d[0]};${d[1]}`,inputDependencies:a?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:f}),getShaderSource:y}}}),xu,Pr,ku,Ur,Ha,ra,Su,Tu,Fa,Ng=P(()=>{ae(),Ag(),Bg(),xn(),Rg(),Mt(),vn(),vt(),xu=(e,t,r,i,a,s)=>{let n=e[0],o=e.slice(s?1:2,s?3:4),l=o.length,d=t[0],c=t.slice(2).map((h,y)=>h+(h-1)*(r[y]-1)),f=o.map((h,y)=>h+i[y]+i[y+l]).map((h,y)=>Math.floor((h-c[y]+a[y])/a[y]));return f.splice(0,0,n),f.splice(s?3:1,0,d),f},Pr=[2,3,1,0],ku=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Ur=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let s=2;s<t[1].dims.length;++s)r[s-2]===0&&(r[s-2]=t[1].dims[s]);let i=e.pads.slice();Yr.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,i,e.format==="NHWC",e.autoPad);let a=Object.assign({},e);return Object.assign(a,{kernelShape:r,pads:i}),a},Ha=e=>{let t=bn(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],a=e.dilations,s=e.group,n=e.kernel_shape,o=e.pads,l=e.strides,d=e.w_is_const();return{autoPad:i,format:r,dilations:a,group:s,kernelShape:n,pads:o,strides:l,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},ra=(e,t,r,i)=>{let a=r.format==="NHWC",s=xu(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,a);if(r.group!==1){let C=[t[0]];if(a){let E=e.kernelCustomData.wT??e.compute(Ue(t[1],Pr),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=E),C.push(E)}else C.push(t[1]);t.length===3&&C.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&a&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(Hc(C,r,s,i),{inputs:C}):e.compute(Gc(C,r,s,i),{inputs:C});return}let n=t.length===3,o=t[0].dims[a?1:2],l=t[0].dims[a?2:3],d=t[0].dims[a?3:1],c=t[1].dims[2],f=t[1].dims[3],h=s[a?1:2],y=s[a?2:3],g=s[a?3:1],b=a&&c===o&&f===l&&r.pads[0]===0&&r.pads[1]===0;if(b||c===1&&f===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let C=s[0],E,z,M,U=[];if(a){let ee=e.kernelCustomData.wT??e.compute(Ue(t[1],Pr),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=ee),b){let q=o*l*d;E=t[0].reshape([1,C,q]),z=ee.reshape([1,q,g]),M=[1,C,g]}else E=t[0].reshape([C,o*l,d]),z=ee.reshape([1,d,g]),M=[C,h*y,g];U.push(E),U.push(z)}else E=t[0].reshape([C,d,o*l]),z=t[1].reshape([1,g,d]),M=[C,g,h*y],U.push(z),U.push(E);n&&U.push(t[2]);let Q=M[2],F=U[0].dims[U[0].dims.length-1];Q<8&&F<8?e.compute($n(U,r,s,M,a,i),{inputs:U}):e.compute(ei(U,r,s,M,a,i),{inputs:U});return}let k=!0,$=e.kernelCustomData.wT??e.compute(Ue(t[1],Pr),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=$);let w=[t[0],$];n&&w.push(t[2]);let S=a?h*y:g,x=a?g:h*y,T=c*f*d;e.compute(Wc(w,r,s,S,x,T,n,k,i),{inputs:w})},Su=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=[0,t.pads[0],0,t.pads[1]],s=[1].concat(t.strides),n=[1].concat(t.dilations),o=[1].concat(t.kernelShape),l=Ur({...t,pads:a,strides:s,dilations:n,kernelShape:o},i);ra(e,i,l,d=>r?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},Tu=(e,t,r)=>{let i=r.format==="NHWC"?"channelsLast":"channelsFirst",a=Ur(r,t),s=r.autoPad==="NOTSET"?r.pads:r.autoPad,n=Lc(t[0].dims,t[1].dims,r.strides,r.dilations,s,!1,i);e.compute(Vc(t,a,n.outShape,[n.filterDepth,n.filterHeight,n.filterWidth],[n.padInfo.front,n.padInfo.top,n.padInfo.left],i))},Fa=(e,t)=>{if(ku(e.inputs,t),e.inputs[0].dims.length===3)Su(e,t);else if(e.inputs[0].dims.length===5)Tu(e,e.inputs,t);else{let r=Ur(t,e.inputs);ra(e,e.inputs,r)}}}),Fc,Mg=P(()=>{J(),lt(),ae(),ne(),Fc=(e,t,r)=>{let i=e.length>2,a=t.outputShape,s=t.format==="NHWC",n=t.group,o=e[1].dims,l=o[2]/n,d=o[3],c=s?be(l):1,f=s&&d===1&&l>=4,h=f?Math.floor(l/4)*4:Math.floor(l/c)*c,y=l-h,g=s?be(d):1,b=s?d===1?c:g:1,k=O.size(a)/g,$=[Math.ceil(k/64),1,1];le("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${$}`);let w=["rank","rank"],S=[t.strides[0],t.strides[1]],x=[t.kernelShape[s?1:2],t.kernelShape[s?2:3]],T=[t.dilations[0],t.dilations[1]],C=[x[0]+(t.dilations[0]<=1?0:(t.kernelShape[s?1:2]-1)*(t.dilations[0]-1)),x[1]+(t.dilations[1]<=1?0:(t.kernelShape[s?2:3]-1)*(t.dilations[1]-1))],E=[C[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),C[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],z=[{type:12,data:k},{type:12,data:S},{type:12,data:x},{type:12,data:T},{type:12,data:C},{type:6,data:E},{type:12,data:h},{type:12,data:l},{type:12,data:d},...Z(e[0].dims,e[1].dims)];i&&(z.push(...Z(e[2].dims)),w.push("rank")),z.push(...Z(a));let M=U=>{let Q=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:S.length},{name:"filter_dims",type:"u32",length:x.length},{name:"dilations",type:"u32",length:x.length},{name:"effective_filter_dims",type:"u32",length:C.length},{name:"pads",type:"i32",length:E.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],F=ke(e[0].dataType),ee=s?1:2,q=s?2:3,re=s?3:1,X=R("W",e[1].dataType,e[1].dims.length,b),V=R("Dy",e[0].dataType,e[0].dims.length,c),oe=[V,X];i&&oe.push(R("bias",e[2].dataType,[a[re]].length,g));let j=G("result",e[0].dataType,a.length,g),ue=()=>{let te="";if(f)c===4?te+=`
        let xValue = ${V.getByOffset("x_offset")};
        let wValue = ${X.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:c===2?te+=`
          dotProd = dotProd + dot(vec4<${F}>(${V.getByOffset("x_offset")}, ${V.getByOffset("x_offset + 1u")}), vec4<${F}>(${X.getByOffset("w_offset")}, ${X.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:c===1&&(te+=`
          dotProd = dotProd + dot(vec4<${F}>(${V.getByOffset("x_offset")}, ${V.getByOffset("x_offset + 1u")}, ${V.getByOffset("x_offset + 2u")}, ${V.getByOffset("x_offset + 3u")}), vec4<${F}>(${X.getByOffset("w_offset")}, ${X.getByOffset("w_offset + 1u")}, ${X.getByOffset("w_offset + 2u")}, ${X.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(te+=`
                  let xValue = ${s?V.getByOffset(`${V.indicesToOffset(`${V.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${c}`):V.get("batch","inputChannel","idyR","idyC")};
        `,c===1)te+=`
          let w_offset = ${X.indicesToOffset(`${X.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${X.getByOffset(`w_offset / ${b}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let A=0;A<c;A++)te+=`
            let wValue${A} = ${X.getByOffset(`${X.indicesToOffset(`${X.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${A}, wOutChannel)`)} / ${b}`)};
            dotProd = dotProd + xValue[${A}] * wValue${A};`;return te},N=()=>{if(y===0)return"";if(!f)throw new Error(`packInputAs4 ${f} is not true.`);let te="";if(c===1){te+="dotProd = dotProd";for(let A=0;A<y;A++)te+=`
            + ${V.getByOffset(`x_offset + ${A}`)} * ${X.getByOffset(`w_offset + ${A}`)}`;te+=";"}else if(c===2){if(y!==2)throw new Error(`Invalid inputChannelsRemainder ${y}.`);te+=`
          let xValue = ${V.getByOffset("x_offset")};
          let wValue = ${X.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return te},W=`
            let outputIndices = ${j.offsetToIndices(`global_idx * ${g}`)};
            let batch = ${j.indicesGet("outputIndices",0)};
            let d1 = ${j.indicesGet("outputIndices",re)};
            let r = ${j.indicesGet("outputIndices",ee)};
            let c = ${j.indicesGet("outputIndices",q)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${j.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${F}(dyRCorner) + ${F}(wR)) / ${F}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${F}(uniforms.Dy_shape[${ee}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${F}(dyCCorner) + ${F}(wC)) / ${F}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${F}(uniforms.Dy_shape[${q}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${f?`
                var x_offset = ${V.indicesToOffset(`${V.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${c};
                var w_offset = ${X.indicesToOffset(`${X.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${b};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${f?4:c}) {
                  ${ue()}
                  inputChannel = inputChannel + ${f?4:c};
                }
                ${N()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${g}]`:""};
            ${j.setByOffset("global_idx","value")};
          `;return`
    ${U.registerUniforms(Q).declareVariables(...oe,j)}
      ${U.mainStart()}
      ${U.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${W}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${c}${b}${g}${f}${y}`,inputDependencies:w},getRunData:()=>({dispatchGroup:{x:$[0],y:$[1],z:$[2]},outputs:[{dims:r?r(a):a,dataType:e[0].dataType}],programUniforms:z}),getShaderSource:M}}}),Iu,Eu,Cu,ia,jc,zu,aa,Ou,Kc,Dg=P(()=>{Mg(),Mt(),vt(),Iu=(e,t,r,i,a,s)=>(e-1)*t+r+(i-1)*a+1-s,Eu=(e,t,r,i,a)=>{let s=Math.floor(e/2);t==="SAME_UPPER"?(r[i]=s,r[a]=e-s):t==="SAME_LOWER"&&(r[i]=e-s,r[a]=s)},Cu=(e,t,r,i,a,s,n,o,l,d)=>{let c=e.length-2,f=d.length===0;l.length<c&&l.push(...Array(c-l.length).fill(0));let h=e[0],y=t[o?3:1]*a;for(let g=0,b=e.length-c-(o?1:0);g<c;++g,++b){let k=e[b],$=f?k*n[g]:d[g],w=Iu(k,n[g],s[g],t[b],r[g],$);Eu(w,i,s,g,g+c),f&&d.push(n[g]*(k-1)+l[g]+(t[b]-1)*r[g]+1-s[g]-s[g+c])}d.splice(0,0,h),d.splice(o?3:1,0,y)},ia=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((f,h)=>f*h,1)===0){r.length=0;for(let f=2;f<t[1].dims.length;++f)r.push(t[1].dims[f])}let i=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(i?3:1,0,t[1].dims[1]);let a=e.pads.slice(),s=e.outputShape.slice(),n=e.outputPadding.slice(),o=t[0].dims,l=e.dilations.slice();if(l.reduce((f,h)=>f+h,0)===0){let f=t[0].dims.length-2;l=new Array(f).fill(1)}let d=e.strides.slice();if(d.reduce((f,h)=>f+h,0)===0){let f=t[0].dims.length-2;d=new Array(f).fill(1)}Cu(o,r,l,e.autoPad,e.group,a,d,i,n,s);let c=Object.assign({},e);return Object.assign(c,{kernelShape:r,pads:a,outputPadding:n,outputShape:s,dilations:l,strides:d}),c},jc=e=>{let t=bn(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],a=e.dilations,s=e.group,n=e.kernelShape,o=e.pads,l=e.strides,d=e.wIsConst(),c=e.outputPadding,f=e.outputShape;return{autoPad:i,format:r,dilations:a,group:s,kernelShape:n,outputPadding:c,outputShape:f,pads:o,strides:l,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},zu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let a=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==a))throw new Error("invalid bias");let s=e[0].dims.length-2;if(t.dilations.reduce((n,o)=>n+o,0)>0&&t.dilations.length!==s)throw new Error(`dilations should be ${s}D`);if(t.strides.reduce((n,o)=>n+o,0)>0&&t.strides.length!==s)throw new Error(`strides should be ${s}D`);if(t.pads.reduce((n,o)=>n+o,0)>0&&t.pads.length!==s*2)throw new Error(`pads should be ${s*2}D`);if(t.outputPadding.length!==s&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${s}D`);if(t.kernelShape.reduce((n,o)=>n+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},aa=(e,t,r,i)=>{let a=e.kernelCustomData.wT??e.compute(Ue(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=a);let s=[t[0],a];t.length===3&&s.push(t[2]),e.compute(Fc(s,r,i),{inputs:s})},Ou=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=t.kernelShape;(a.length===0||a[0]===0)&&(a=[e.inputs[1].dims[2]]);let s=t.dilations;(s.length===0||s[0]===0)&&(s=[1]);let n=t.strides;(n.length===0||n[0]===0)&&(n=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],n=[1].concat(n),s=[1].concat(s),a=[1].concat(a);let l=t.outputPadding;l=[0].concat(l);let d=ia({...t,pads:o,strides:n,dilations:s,kernelShape:a,outputPadding:l},i);aa(e,i,d,c=>r?[c[0],c[2],c[3]]:[c[0],c[1],c[3]])},Kc=(e,t)=>{if(zu(e.inputs,t),e.inputs[0].dims.length===3)Ou(e,t);else{let r=ia(t,e.inputs);aa(e,e.inputs,r)}}}),Au,Zc,Qc,Pg=P(()=>{J(),ae(),we(),ne(),Au=(e,t,r,i)=>{let a=O.size(t),s=t.length,n=R("input",e,s),o=G("output",e,s),l=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),d=O.normalizeAxis(l,s),c=f=>{let h=` i32(${n.indicesGet("inputIndices","uniforms.axis")}) `,y=H("uniforms.input_shape","uniforms.axis",s),g=i.reverse?h+(i.exclusive?" + 1":""):"0",b=i.reverse?y:h+(i.exclusive?"":" + 1");return`
                ${f.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(n,o)}
                ${f.mainStart()}
                  ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${g};
                  let last : i32 = ${b};
                  for (var i : i32 = first; i < last; i++) {
                    ${n.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${n.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},{type:12,data:d},...Z(t,t)]}),getShaderSource:c}},Zc=(e,t)=>{let r=e.inputs[0].dims,i=e.inputs[0].dataType,a=e.inputs[1];e.compute(Au(i,r,a,t),{inputs:[0]})},Qc=e=>{let t=e.exclusive===1,r=e.reverse===1;return ce({exclusive:t,reverse:r})}}),Bu,Ru,Nu,Xc,Yc,Ug=P(()=>{J(),ae(),we(),ne(),Bu=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Ru=(e,t,r,i)=>{let a=[];a.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let s=0;s<t;++s)a.push(r.indicesSet("a",e[s],`i[${s}]`));return a.push("return a;}"),a.join(`
`)},Nu=(e,t)=>{let r,i,a,s,n,o,l=t.format==="NHWC",d=t.blocksize,c=t.mode==="DCR";l?([r,i,a,s]=e.dims,n=c?[r,i,a,d,d,s/d**2]:[r,i,a,s/d**2,d,d],o=c?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,i,a,s]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],n=c?[r,d,d,s/d**2,i,a]:[r,s/d**2,d,d,i,a],o=c?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let f=e.reshape(n),h=f.dims.length,y=e.dataType,g=R("a",y,h),b=G("output",y,h),k=$=>`
  ${$.registerUniform("output_size","u32").declareVariables(g,b)}

  ${Ru(o,h,g,b)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",g.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:$=>{let w=l?[r,i*d,a*d,s/d**2]:[r,s/d**2,i*d,a*d],S=O.size(w),x=f.dims,T=O.sortBasedOnPerm(x,o);return{outputs:[{dims:w,dataType:$[0].dataType}],dispatchGroup:{x:Math.ceil(S/64)},programUniforms:[{type:12,data:S},...Z(x,T)]}},getShaderSource:k}},Xc=(e,t)=>{Bu(e.inputs),e.compute(Nu(e.inputs[0],t))},Yc=e=>ce({blocksize:e.blocksize,mode:e.mode,format:e.format})}),qr,nr,na,Mu,Du,Pu,Uu,sa,qu,Jc,ef,qg=P(()=>{J(),ae(),we(),ne(),qr="[a-zA-Z]|\\.\\.\\.",nr="("+qr+")+",na="^"+nr+"$",Mu="("+nr+",)*"+nr,Du="^"+Mu+"$",Pu=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},Uu=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,i]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(Du)))throw new Error("Invalid LHS term");if(r.split(",").forEach((a,s)=>{let n=e[s].dims.slice();if(!a.match(RegExp(na)))throw new Error("Invalid LHS term");let o=this.processTerm(a,!0,n,s);this.lhs.push(o)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([a,s])=>s.count===1||a==="...").map(([a])=>a).join("");else if(!i.match(RegExp(nr)))throw new Error("Invalid RHS");i.match(RegExp(qr,"g"))?.forEach(a=>{if(a==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let s=this.symbolToInfo.get(a);if(s===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(s.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,r){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(r)}else i={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,i)}processTerm(e,t,r,i=-1){let a=r.length,s=!1,n=[],o=0;if(!e.match(RegExp(na))&&!t&&e!=="")throw new Error("Invalid LHS term");let l=e.match(RegExp(qr,"g")),d=new Pu(i);return l?.forEach((c,f)=>{if(c==="..."){if(s)throw new Error("Only one ellipsis is allowed per input term");s=!0;let h=a-l.length+1;if(h<0)throw new Error("Ellipsis out of bounds");if(n=r.slice(o,o+h),this.hasEllipsis){if(this.ellipsisDims.length!==n.length||this.ellipsisDims.toString()!==n.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=n;else throw new Error("Ellipsis must be specified in the LHS");for(let y=0;y<n.length;y++){let g=String.fromCharCode(48+y);d.addSymbol(g,f+y),this.addSymbol(g,r[o++],i)}}else d.addSymbol(c,f+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(c,r[o++],i)}),d}},sa=e=>e+"_max",qu=(e,t,r,i)=>{let a=e.map(d=>d.length).map((d,c)=>R(`input${c}`,t,d)),s=O.size(i),n=G("output",t,i.length),o=[...r.symbolToInfo.keys()].filter(d=>!r.rhs.symbolToIndices.has(d)),l=d=>{let c=[],f="var prod = 1.0;",h="var sum = 0.0;",y="sum += prod;",g=[],b=[],k=[],$=[],w=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((x,T)=>{if(r.rhs.symbolToIndices.has(T)){let C=r.rhs.symbolToIndices.get(T)?.[0];C!==void 0&&r.lhs.forEach((E,z)=>{if(x.inputIndices.includes(z)){let M=E.symbolToIndices.get(T);if(M===void 0)throw new Error("Invalid symbol error");M.forEach(U=>{c.push(`${a[z].indicesSet(`input${z}Indices`,U,n.indicesGet("outputIndices",C))}`)})}})}else r.lhs.forEach((C,E)=>{if(x.inputIndices.includes(E)){let z=C.symbolToIndices.get(T);if(z===void 0)throw new Error("Invalid symbol error");z.forEach(M=>{g.push(`${a[E].indicesSet(`input${E}Indices`,M,`${T}`)}`)}),$.push(`prod *= ${a[E].getByIndices(`input${E}Indices`)};`)}}),b.push(`for(var ${T}: u32 = 0; ${T} < uniforms.${sa(T)}; ${T}++) {`),k.push("}")});let S=w?[...c,`let sum = ${a.map((x,T)=>x.getByIndices(`input${T}Indices`)).join(" * ")};`]:[...c,h,...b,...g,f,...$,y,...k];return`
            ${d.registerUniforms(o.map(x=>({name:`${sa(x)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...a,n)}

            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${n.offsetToIndices("global_idx")};
            ${a.map((x,T)=>`var input${T}Indices: ${a[T].type.indices};`).join(`
`)}
            ${S.join(`
`)};
            ${n.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let d=o.filter(f=>r.symbolToInfo.has(f)).map(f=>({type:12,data:r.symbolToInfo.get(f)?.dimValue||0}));d.push({type:12,data:s});let c=e.map((f,h)=>[...Z(f)]).reduce((f,h)=>f.concat(h),d);return c.push(...Z(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:c}},getShaderSource:l}},Jc=(e,t)=>{let r=new Uu(e.inputs,t.equation),i=r.outputDims,a=e.inputs.map((s,n)=>s.dims);e.compute(qu(a,e.inputs[0].dataType,r,i))},ef=e=>{let t=e.equation.replace(/\s+/g,"");return ce({equation:t})}}),Wu,oa,Lu,Vu,tf,Wg=P(()=>{J(),ae(),ne(),Wu=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=r.length<t.length?0:r.length-t.length,a=t.length<r.length?0:t.length-r.length;for(;i<r.length&&a<t.length;++i,++a)if(r[i]!==t[a]&&r[i]!==1&&t[a]!==1)throw new Error("Expand requires shape to be broadcastable to input")},oa=(e,t)=>{let r=e.length-t.length,i=[];for(let a=0;a<r;++a)i.push(e[a]);for(let a=0;a<t.length;++a)i.push(t[a]===1?e[a+r]:t[a]);return i},Lu=(e,t)=>e.length>t.length?oa(e,t):oa(t,e),Vu=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=Lu(t,r),a=e[0].dataType,s=a===9||O.size(t)===1,n=a===9||t.length>0&&t[t.length-1]%4===0?4:1,o=s||i.length>0&&i[i.length-1]%4===0?4:1,l=Math.ceil(O.size(i)/o),d=f=>{let h=R("input",a,t.length,n),y=G("output",a,i.length,o),g;if(a===9){let b=(k,$,w="")=>`
          let outputIndices${$} = ${y.offsetToIndices(`outputOffset + ${$}u`)};
          let offset${$} = ${h.broadcastedIndicesToOffset(`outputIndices${$}`,y)};
          let index${$} = offset${$} / 4u;
          let component${$} = offset${$} % 4u;
          ${k}[${$}] = ${w}(${h.getByOffset(`index${$}`)}[component${$}]);
        `;g=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${b("data",0,"u32")}
        ${b("data",1,"u32")}
        ${b("data",2,"u32")}
        ${b("data",3,"u32")}
        ${y.setByOffset("global_idx","data")}
      }`}else g=`
        let outputIndices = ${y.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${h.broadcastedIndicesToOffset("outputIndices",y)};
        let data = ${y.type.value}(${h.getByOffset(`inputOffset / ${n}`)});
        ${y.setByOffset("global_idx","data")}
      }`;return`
    ${f.registerUniform("vec_size","u32").declareVariables(h,y)}
    ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${g}`},c=[{type:12,data:l},...Z(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${n}${o}`,inputDependencies:["rank"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:c})}},tf=e=>{Wu(e.inputs),e.compute(Vu(e.inputs),{inputs:[0]})}}),Gu,rf,Lg=P(()=>{J(),ae(),ne(),_n(),Gu=e=>{let t=e[0].dataType,r=O.size(e[0].dims),i=O.size(e[1].dims),a=i%4===0,s=n=>{let o=R("x",t,[1],4),l=R("bias",t,[1],4),d=G("y",t,[1],4),c=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],f=y=>`
      let bias${y}_offset: u32 = (global_idx * 4 + ${y}) % uniforms.bias_size;
      let bias${y} = ${l.getByOffset(`bias${y}_offset / 4`)}[bias${y}_offset % 4];`,h=a?`
      let bias = ${l.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${f(0)}${f(1)}${f(2)}${f(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${n.registerUniforms(c).declareVariables(o,l,d)}

    ${Wa(Ie(t))}

    ${n.mainStart(Gt)}
      ${n.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${h}
      let x_in = x + bias;
      ${d.setByOffset("global_idx",La("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${a}`,inputDependencies:["type","type"]},getShaderSource:s,getRunData:n=>({outputs:[{dims:n[0].dims,dataType:n[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(r/Gt/4)}})}},rf=e=>{e.inputs.length<2||O.size(e.inputs[1].dims)===0?vc(e):e.compute(Gu(e.inputs))}}),Hu,Fu,af,nf,Vg=P(()=>{J(),ae(),we(),ne(),Hu=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Fu=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,s=O.normalizeAxis(t.axis,a),n=r.slice(0);n.splice(s,1,...i);let o=r[s],l=e[0].dataType===9?4:1,d=Math.ceil(O.size(n)/l),c=[{type:12,data:d},{type:6,data:o},{type:12,data:s},...Z(e[0].dims,e[1].dims,n)],f=h=>{let y=R("data",e[0].dataType,e[0].dims.length,l),g=R("inputIndices",e[1].dataType,e[1].dims.length),b=G("output",e[0].dataType,n.length,l),k=w=>{let S=i.length,x=`var indicesIndices${w}  = ${g.type.indices}(0);`;for(let T=0;T<S;T++)x+=`${S>1?`indicesIndices${w}[${T}]`:`indicesIndices${w}`} = ${n.length>1?`outputIndices${w}[uniforms.axis + ${T}]`:`outputIndices${w}`};`;x+=`
          var idx${w} = ${g.getByIndices(`indicesIndices${w}`)};
          if (idx${w} < 0) {
            idx${w} = idx${w} + uniforms.axisDimLimit;
          }
          var dataIndices${w} : ${y.type.indices};
        `;for(let T=0,C=0;T<a;T++)T===s?(x+=`${a>1?`dataIndices${w}[${T}]`:`dataIndices${w}`} = u32(idx${w});`,C+=S):(x+=`${a>1?`dataIndices${w}[${T}]`:`dataIndices${w}`} = ${n.length>1?`outputIndices${w}[${C}]`:`outputIndices${w}`};`,C++);return x},$;if(e[0].dataType===9){let w=(S,x,T="")=>`
          let outputIndices${x} = ${b.offsetToIndices(`outputOffset + ${x}u`)};
          ${k(x)};
          let offset${x} = ${y.indicesToOffset(`dataIndices${x}`)};
          let index${x} = offset${x} / 4u;
          let component${x} = offset${x} % 4u;
          ${S}[${x}] = ${T}(${y.getByOffset(`index${x}`)}[component${x}]);
        `;$=`
        let outputOffset = global_idx * ${l};
        var value = vec4<u32>(0);
        ${w("value",0,"u32")}
        ${w("value",1,"u32")}
        ${w("value",2,"u32")}
        ${w("value",3,"u32")}
        ${b.setByOffset("global_idx","value")}
      `}else $=`
      let outputIndices = ${b.offsetToIndices("global_idx")};
      ${k("")};
      let value = ${y.getByIndices("dataIndices")};
      ${b.setByOffset("global_idx","value")};
      `;return`
      ${h.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(y,g,b)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${$}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c}),getShaderSource:f}},af=e=>ce({axis:e.axis}),nf=(e,t)=>{let r=e.inputs;Hu(r),e.compute(Fu(e.inputs,t))}}),ju,sf,of,Gg=P(()=>{J(),ae(),ne(),ju=(e,t,r,i,a,s,n,o,l)=>{let d=[{type:12,data:s},{type:12,data:i},{type:12,data:a},{type:12,data:r},{type:12,data:n},{type:12,data:o},{type:12,data:l}],c=[s];d.push(...Z(t.dims,c));let f=h=>{let y=R("indices_data",t.dataType,t.dims.length),g=G("input_slice_offsets_data",12,1,1),b=[y,g],k=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:a.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${h.registerUniforms(k).declareVariables(...b)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${a.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${a.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:c,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}),getShaderSource:f},{inputs:[t],outputs:[-1]})[0]},sf=(e,t)=>{let r=e.inputs,i=r[0].dims,a=r[0].dataType,s=r[1].dims,n=s[s.length-1],o=O.sizeToDimension(s,s.length-1),l=O.sizeFromDimension(i,t.batchDims+n),d=O.sizeToDimension(i,t.batchDims),c=O.sizeFromDimension(i,t.batchDims),f=o/d,h=new Array(n),y=l;for(let x=0;x<n;++x)h[n-1-x]=y,y*=i[t.batchDims+n-1-x];let g=ju(e,r[1],h,t.batchDims,i,o,f,c,n),b=t.batchDims+n;if(b>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let k=s.slice(0,-1).concat(i.slice(b)),$=O.size(k),w=[{type:12,data:$},{type:12,data:l},...Z(r[0].dims,g.dims,k)],S=x=>{let T=R("data",r[0].dataType,r[0].dims.length),C=R("slice_offsets",12,g.dims.length),E=G("output",r[0].dataType,k.length);return`
          ${x.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(T,C,E)}
            ${x.mainStart()}
            ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:k,dataType:a}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:w}),getShaderSource:S},{inputs:[r[0],g]})},of=e=>({batchDims:e.batch_dims,cacheKey:""})}),Ku,Zu,uf,lf,Hg=P(()=>{J(),ae(),we(),ne(),Ku=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=O.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,a=e[0],s=e[2],n=e.length===4?e[3]:void 0;if(s.dims.length!==a.dims.length||!a.dims.map((o,l)=>l===r?Math.ceil(o/i)===s.dims[l]:o===s.dims[l]).reduce((o,l)=>o&&l,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(n){if(n.dataType!==a.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(n.dims.length!==s.dims.length||!n.dims.map((o,l)=>o===s.dims[l]).reduce((o,l)=>o&&l,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Zu=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,s=O.normalizeAxis(t.gatherAxis,a),n=O.normalizeAxis(t.quantizeAxis,a),o=r.slice(0);o.splice(s,1,...i);let l=O.size(o),d=e[2].dataType,c=e[0].dataType===22,f=[{type:12,data:l},{type:12,data:n},{type:12,data:s},{type:12,data:t.blockSize},...Z(...e.map((y,g)=>y.dims),o)],h=y=>{let g=R("data",e[0].dataType,e[0].dims.length),b=R("inputIndices",e[1].dataType,e[1].dims.length),k=R("scales",e[2].dataType,e[2].dims.length),$=e.length>3?R("zeroPoint",e[3].dataType,e[3].dims.length):void 0,w=G("output",d,o.length),S=[g,b,k];$&&S.push($);let x=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${y.registerUniforms(x).declareVariables(...S,w)}
        ${y.mainStart()}
        let output_indices = ${w.offsetToIndices("global_idx")};
        var indices_indices = ${b.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${w.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${b.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${w.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${g.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${w.indicesGet("output_indices","i")};
          ${g.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${b.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[s]};
        }
        ${g.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${w.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${g.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${g.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${g.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${c?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${k.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${k.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${k.getByIndices("scale_indices")};
        ${$?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${$.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${$.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${c?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Ie(d)}(quantized_data - zero_point) * scale;
        ${w.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((y,g)=>g!==1).map(y=>y.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(y,g)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:d}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:f}),getShaderSource:h}},uf=(e,t)=>{let r=e.inputs;Ku(r,t),e.compute(Zu(e.inputs,t))},lf=e=>ce({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Qu,Xu,df,pf,Fg=P(()=>{J(),ae(),we(),ne(),Qu=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Xu=(e,t)=>{let r=e[0].dims,i=e[0].dataType,a=r.length,s=e[1].dims,n=e[1].dataType,o=O.normalizeAxis(t.axis,a),l=r[o],d=s.slice(0),c=O.size(d),f=R("input",i,a),h=R("indicesInput",n,s.length),y=G("output",i,d.length),g=[{type:12,data:c},{type:6,data:l},{type:12,data:o}];return g.push(...Z(r,s,d)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:g}),getShaderSource:b=>`
      ${b.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(f,h,y)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${y.offsetToIndices("global_idx")};

      var idx = ${h.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${f.type.indices}(outputIndices);
      ${f.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${f.getByIndices("inputIndices")};

      ${y.setByOffset("global_idx","value")};
  }`}},df=e=>ce({axis:e.axis}),pf=(e,t)=>{let r=e.inputs;Qu(r),e.compute(Xu(e.inputs,t))}}),Yu,Ju,cf,ff,jg=P(()=>{J(),ae(),ne(),Yu=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Ju=(e,t)=>{let r=e[0].dims.slice(),i=e[1].dims.slice(),[a,s,n]=lp.getShapeOfGemmResult(r,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),o=[a,s];if(!o)throw new Error("Can't use gemm on the given tensors");let l=16,d=Math.ceil(s/l),c=Math.ceil(a/l),f=!0,h=O.size(o),y=[{type:12,data:f?d:h},{type:12,data:a},{type:12,data:s},{type:12,data:n},{type:1,data:t.alpha},{type:1,data:t.beta}],g=["type","type"];e.length===3&&(y.push(...Z(e[2].dims)),g.push("rank")),y.push(...Z(o));let b=$=>{let w="";t.transA&&t.transB?w="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?w="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?w="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(w="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let S=t.alpha===1?"":"value *= uniforms.alpha;",x=R("a",e[0].dataType,e[0].dims),T=R("b",e[1].dataType,e[1].dims),C=x.type.value,E=null,z=[x,T];e.length===3&&(E=R("c",e[2].dataType,e[2].dims.length),z.push(E));let M=G("output",e[0].dataType,o.length);z.push(M);let U=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${$.registerUniforms(U).declareVariables(...z)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${C}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${w}
    }

    ${S}
    ${E!=null?`let cOffset = ${E.broadcastedIndicesToOffset("vec2(m, n)",M)}; value += ${C}(uniforms.beta) * ${E.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},k=$=>{let w=R("a",e[0].dataType,e[0].dims),S=R("b",e[1].dataType,e[1].dims),x=null,T=[w,S];e.length===3&&(x=R("c",e[2].dataType,e[2].dims.length),T.push(x));let C=G("output",e[0].dataType,o.length);T.push(C);let E=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],z="",M="";t.transA&&t.transB?(M=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,z="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(M=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,z="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(M=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,z="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(M=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,z="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let U=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${$.registerUniforms(E).declareVariables(...T)}
  var<workgroup> tile_a: array<array<${w.type.storage}, ${l}>, ${l}>;
  var<workgroup> tile_b: array<array<${S.type.storage}, ${l}>, ${l}>;
  ${$.mainStart([l,l,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${l};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${l};
    let num_tiles = (uniforms.K - 1) / ${l} + 1;
    var k_start = 0u;
    var value = ${C.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${M}
      k_start = k_start + ${l};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${l}; k++) {
        ${z}
      }
      workgroupBarrier();
    }

    ${U}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${x!=null?`let cOffset = ${x.broadcastedIndicesToOffset("vec2(m, n)",C)}; value += ${C.type.value}(uniforms.beta) * ${x.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return f?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:d*c},programUniforms:y}),getShaderSource:k}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:y}),getShaderSource:b}},cf=e=>{let t=e.transA,r=e.transB,i=e.alpha,a=e.beta;return{transA:t,transB:r,alpha:i,beta:a,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},ff=(e,t)=>{Yu(e.inputs),e.compute(Ju(e.inputs,t))}}),it,ot,kt,St,el,tl,rl,il,al,nl,sl,ol,hf,mf,Kg=P(()=>{J(),ae(),we(),ne(),[it,ot,kt,St]=[0,1,2,3],el=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},tl=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,rl=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,il=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,al=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,nl=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${it}] = batch;
     indices[${ot}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${kt}] = u32(r);
            indices[${St}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${kt}] = u32(clamp(r, 0, H - 1));
          indices[${St}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${kt}] = gs_reflect(r, border[1], border[3]);
          indices[${St}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,sl=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${it}], indices[${ot}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${it}], indices[${ot}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${it}], indices[${ot}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${it}], indices[${ot}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${it}], indices[${ot}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${it}], indices[${ot}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,ol=(e,t)=>{let r=R("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],a=R("grid",e[1].dataType,i.length,2),s=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(s=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[it,ot,kt,St]=[0,3,1,2]);let n=G("output",e[0].dataType,s.length),o=r.type.value,l=O.size(s),d=[{type:12,data:l},...Z(e[0].dims,i,s)],c=f=>`
  ${f.registerUniform("output_size","u32").declareVariables(r,a,n)}
  ${tl}
  ${rl(o)}
  ${il(t)}
  ${al(t)}
  ${nl(r,o,t)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${kt}]);
      let W_in = i32(uniforms.x_shape[${St}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${n.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${it}], indices[${kt}], indices[${St}]);
      let nxy = ${a.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${sl(n,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:f=>{let h=O.size(s);return{outputs:[{dims:s,dataType:f[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:d}},getShaderSource:c}},hf=(e,t)=>{el(e.inputs),e.compute(ol(e.inputs,t))},mf=e=>ce({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Oe,ul,gf,ua,ll,fr,yf,_f=P(()=>{J(),ae(),we(),hn(),yn(),ne(),vt(),Oe=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,ul=(e,t)=>{let r=e[0],i=Oe(e,1),a=Oe(e,2),s=Oe(e,3),n=Oe(e,4),o=Oe(e,5),l=Oe(e,6),d=Oe(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let c=r.dims[0],f=r.dims[1],h=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],y=f,g=0,b=0,k=Math.floor(h/t.numHeads);if(l&&d&&O.size(l.dims)&&O.size(d.dims)){if(l.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(l.dims[0]!==c||l.dims[1]!==t.numHeads||l.dims[3]!==k)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[0]!==c||d.dims[1]!==t.numHeads||d.dims[3]!==k)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(l.dims[2]!==d.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=l.dims[2],b=l.dims[2]}else if(l&&O.size(l.dims)||d&&O.size(d.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $;if(i&&O.size(i.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');$=2,y=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==k)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');$=5,y=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==k)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');$=0,y=i.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}if(s&&O.size(s.dims)>0){if(s.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let w=g+y,S=0;if(n&&O.size(n.dims)>0){S=8;let E=n.dims;throw E.length===1?E[0]===c?S=1:E[0]===3*c+2&&(S=3):E.length===2&&E[0]===c&&E[1]===w&&(S=5),S===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let x=!1,T=h;if(a&&O.size(a.dims)>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(y!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');T=a.dims[2]}else{if(y!==a.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');T=a.dims[1]*a.dims[3],x=!0}}let C=!1;if(n&&O.size(n.dims)>0)throw new Error("Key padding mask is not supported");if(o&&O.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==c||o.dims[1]!==t.numHeads||o.dims[2]!==f||o.dims[3]!==w)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:c,sequenceLength:f,pastSequenceLength:g,kvSequenceLength:y,totalSequenceLength:w,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:h,vHiddenSize:T,headSize:k,vHeadSize:Math.floor(T/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:S,scale:t.scale,broadcastResPosBias:C,passPastInKv:x,qkvFormat:$}},gf=e=>ce({...e}),ua=ce({perm:[0,2,1,3]}),ll=(e,t,r,i,a,s,n)=>{let o=[i,a,s],l=O.size(o),d=[{type:12,data:l},{type:12,data:n},{type:12,data:s}],c=f=>{let h=G("qkv_with_bias",t.dataType,o),y=R("qkv",t.dataType,o),g=R("bias",r.dataType,o),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${f.registerUniforms(b).declareVariables(y,g,h)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d}),getShaderSource:c},{inputs:[t,r],outputs:[-1]})[0]},fr=(e,t,r,i,a,s,n,o)=>{let l=s;if(n&&O.size(n.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return l=ll(e,s,n,t,i,r*a,o),l=l.reshape([t,i,r,a]),r===1||i===1?l:e.compute(Ue(l,ua.perm),{inputs:[l],outputs:[-1]})[0]}else return s.dims.length===3&&(l=s.reshape([t,i,r,a])),r===1||i===1?l:e.compute(Ue(l,ua.perm),{inputs:[l],outputs:[-1]})[0]},yf=(e,t)=>{let r=ul(e.inputs,t),i=e.inputs[0],a=Oe(e.inputs,1),s=Oe(e.inputs,2),n=Oe(e.inputs,3),o=Oe(e.inputs,4),l=Oe(e.inputs,5),d=Oe(e.inputs,6),c=Oe(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if(a?.dims.length===5)throw new Error("Packed KV is not implemented");let f=a&&s&&a.dims.length===4&&s.dims.length===4,h=fr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,i,n,0);if(f)return _r(e,h,a,s,o,void 0,d,c,l,r);if(!a||!s)throw new Error("key and value must be provided");let y=fr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,a,n,r.hiddenSize),g=fr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,s,n,2*r.hiddenSize);_r(e,h,y,g,o,void 0,d,c,l,r)}}),dl,pl,cl,fl,ja,bf,wf,$f=P(()=>{J(),ae(),we(),ne(),dl=e=>{if(!e||e.length<1)throw new Error("too few inputs")},pl=(e,t)=>{let r=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),i=r.length),ce({numOutputs:i,axis:t.axis,splitSizes:r})},cl=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${H("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,fl=e=>{let t=e.length,r=[];for(let i=0;i<t;++i){let a=e[i].setByIndices("indices","input[global_idx]");t===1?r.push(a):i===0?r.push(`if (output_number == ${i}u) { ${a} }`):i===t-1?r.push(`else { ${a} }`):r.push(`else if (output_number == ${i}) { ${a} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},ja=(e,t)=>{let r=e[0].dims,i=O.size(r),a=e[0].dataType,s=O.normalizeAxis(t.axis,r.length),n=new Array(t.numOutputs),o=R("input",a,r.length),l=new Array(t.numOutputs),d=[],c=[],f=0,h=[{type:12,data:i}];for(let g=0;g<t.numOutputs;g++){f+=t.splitSizes[g],l[g]=f;let b=r.slice();b[s]=t.splitSizes[g],c.push(b),n[g]=G(`output${g}`,a,b.length),d.push({dims:c[g],dataType:e[0].dataType})}h.push({type:12,data:l},...Z(r,...c));let y=g=>`
  ${g.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",l.length).declareVariables(o,...n)}
  ${cl(l.length)}
  ${fl(n)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",s)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${H("uniforms.size_in_split_axis","output_number - 1u",l.length)};
      ${o.indicesSet("indices",s,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:y,getRunData:()=>({outputs:d,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:h})}},bf=(e,t)=>{dl(e.inputs);let r=e.inputs.length===1?t:pl(e.inputs,t);e.compute(ja(e.inputs,r),{inputs:[0]})},wf=e=>{let t=e.axis,r=e.splitSizes,i=e.numOutputs<0?r.length:e.numOutputs;if(i!==r.length)throw new Error("numOutputs and splitSizes lengh must be equal");return ce({axis:t,numOutputs:i,splitSizes:r})}}),hl,ti,vf,xf=P(()=>{J(),ae(),we(),ne(),hl=(e,t)=>{let[r,i,a,s]=e,{numHeads:n,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!O.areEqual(i.dims,[])&&!O.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(s.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${s.dims.length}`);if(!O.areEqual(a.dims,s.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&n===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let l=r.dims[0],d=r.dims[r.dims.length-2],c=a.dims[0],f=O.sizeFromDimension(r.dims,1)/d,h=o===0?a.dims[1]*2:f/n;if(o>h)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(l!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(d!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(h/2!==a.dims[1]&&o/2!==a.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${a.dims[1]}`);if(d>c)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},ti=(e,t)=>{let{interleaved:r,numHeads:i,rotaryEmbeddingDim:a,scale:s}=t,n=e[0].dims[0],o=O.sizeFromDimension(e[0].dims,1),l=e[0].dims[e[0].dims.length-2],d=o/l,c=e[2].dims[1],f=a===0?c*2:d/i,h=new Array(n,l,d/f,f-c),y=O.computeStrides(h),g=[{type:1,data:s},{type:12,data:h},{type:12,data:y},...e[0].dims.length===3?new Array({type:12,data:[o,d,f,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,f,l*f,1]}):[],...Z(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=k=>{let $=R("input",e[0].dataType,e[0].dims.length),w=R("position_ids",e[1].dataType,e[1].dims.length),S=R("cos_cache",e[2].dataType,e[2].dims.length),x=R("sin_cache",e[3].dataType,e[3].dims.length),T=G("output",e[0].dataType,e[0].dims.length);return k.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:h.length},{name:"global_strides",type:"u32",length:y.length},{name:"input_output_strides",type:"u32",length:y.length}]),`
        ${k.declareVariables($,w,S,x,T)}

        ${k.mainStart(Gt)}
          let half_rotary_emb_dim = uniforms.${S.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${k.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${w.broadcastedIndicesToOffset("bsnh.xy",G("",w.type.tensor,2))};
            let position_id =
                u32(${w.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${$.getByOffset("i")} * ${S.get("position_id","bsnh[3]")} -
                ${$.getByOffset("j")} * ${x.get("position_id","bsnh[3]")};
            ${T.setByOffset("i","re")}
            let im = ${$.getByOffset("i")} * ${x.get("position_id","bsnh[3]")} +
                ${$.getByOffset("j")} * ${S.get("position_id","bsnh[3]")};
            ${T.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${T.setByOffset("k",$.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:ce({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(h)/Gt)},programUniforms:g})}},vf=(e,t)=>{hl(e.inputs,t),e.compute(ti(e.inputs,t))}}),ml,gl,la,yl,kf,Zg=P(()=>{we(),J(),yn(),_f(),$f(),vt(),xf(),ne(),ml=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],i=e[1],a=e[2],s=e[3],n=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,l=r.dims[0],d=r.dims[1],c=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],f=d,h=0,y=!i||i.dims.length===0,g=Math.floor(y?c/(t.numHeads+2*t.kvNumHeads):c/t.numHeads);y&&(c=g*t.numHeads);let b=s&&s.dims.length!==0,k=n&&n.dims.length!==0;if(b&&s.dims.length===4&&s.dims[0]===l&&s.dims[1]!==t.kvNumHeads&&s.dims[2]===t.kvNumHeads&&s.dims[3]===g)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&k){if(s.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(n.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=s.dims[2]}else if(b||k)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $=1;if(i&&i.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(r.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');f=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==g)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');f=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==g)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');f=i.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}let w=0,S=!1,x=t.kvNumHeads?g*t.kvNumHeads:c;if(a&&a.dims.length>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(f!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');x=a.dims[2]}else{if(f!==a.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');x=a.dims[1]*a.dims[3],S=!0}}let T=e.length>4?e[5]:void 0;if(T&&T.dims.length!==1&&T.dims[0]!==l)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:l,sequenceLength:d,pastSequenceLength:h,kvSequenceLength:f,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:c,vHiddenSize:x,headSize:g,vHeadSize:Math.floor(x/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:w,scale:t.scale,broadcastResPosBias:!1,passPastInKv:S,qkvFormat:$}},gl=ce({perm:[0,2,1,3]}),la=(e,t,r)=>{let i=t,a=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(i=t.reshape([r.batchSize,r.kvSequenceLength,a,r.headSize]),i=e.compute(Ue(i,gl.perm),{inputs:[i],outputs:[-1]})[0]),i},yl=(e,t,r,i)=>{let a=7,s=["type","type"],n=[e*t],o=e*t,l=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],d=c=>{let f=R("seq_lens",r.dataType,r.dims),h=R("total_seq_lens",i.dataType,i.dims),y=G("pos_ids",a,n),g=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${c.registerUniforms(g).declareVariables(f,h,y)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${h.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${f.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${y.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${y.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${y.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:n,dataType:a}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:l}),getShaderSource:d}},kf=(e,t)=>{let r=ml(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],a=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,s=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,n=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,l=e.inputs.length>4?e.inputs[5]:void 0,d=e.inputs.length>5?e.inputs[6]:void 0,c=r.kvNumHeads?r.kvNumHeads:r.numHeads,f=ce({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,c*r.headSize,c*r.headSize]}),[h,y,g]=!a&&!s?e.compute(ja([i],f),{inputs:[i],outputs:[-1,-1,-1]}):[i,a,s],b,k;if(t.doRotary){let x=e.compute(yl(r.batchSize,r.sequenceLength,l,d),{inputs:[l,d],outputs:[-1]})[0],T=e.inputs[7],C=e.inputs[8],E=ce({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),z=[h,x,T,C],M=[-1];b=e.compute(ti(z,E),{inputs:z,outputs:M})[0],z.splice(0,1,y);let U=ce({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});k=e.compute(ti(z,U),{inputs:z,outputs:M})[0]}let $=fr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?b:h,void 0,0),w=la(e,t.doRotary?k:y,r),S=la(e,g,r);_r(e,$,w,S,void 0,void 0,n,o,void 0,r,l,d)}}),da,_l,bl,Sf,Qg=P(()=>{J(),ae(),vt(),ne(),da=(e,t,r,i,a,s,n,o)=>{let l=be(s),d=l===1?"f32":`vec${l}f`,c=l===1?"vec2f":`mat2x${l}f`,f=a*n,h=64;f===1&&(h=256);let y=[a,n,s/l],g=[a,n,2],b=["rank","type","type"],k=[];k.push(...Z(y,g));let $=w=>{let S=R("x",t.dataType,3,l),x=R("scale",r.dataType,r.dims),T=R("bias",i.dataType,i.dims),C=G("output",1,3,2),E=[S,x,T,C];return`
  var<workgroup> workgroup_shared : array<${c}, ${h}>;
  const workgroup_size = ${h}u;
  ${w.declareVariables(...E)}
  ${w.mainStart(h)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${d}(0);
    var squared_sum = ${d}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${d}(${S.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${c}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${$t("workgroup_shared[0][0]",l)} / f32(hight * ${l});
      let squared_sum_final = ${$t("workgroup_shared[0][1]",l)} / f32(hight * ${l});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${l};${o};${h}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:g,dataType:1}],dispatchGroup:{x:f},programUniforms:k}),getShaderSource:$},{inputs:[t,r,i],outputs:[-1]})[0]},_l=(e,t,r)=>{let i=t[0].dims,a=i,s=2,n=i[0],o=i[1],l=O.sizeFromDimension(i,s),d=be(l),c=O.size(a)/d,f=da(e,t[0],t[1],t[2],n,l,o,r.epsilon),h=[n,o,l/d],y=[n,o],g=["type","none"],b=k=>{let $=R("x",t[0].dataType,h.length,d),w=R("scale_shift",1,y.length,2),S=G("output",t[0].dataType,h.length,d),x=[$,w,S];return`
  ${k.registerUniform("output_size","u32").declareVariables(...x)}
  ${k.mainStart()}
  ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${S.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${w.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${$.getByOffset("global_idx")} * ${S.type.value}(scale_shift.x) + ${S.type.value}(scale_shift.y);
      ${S.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${d}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},...Z(h,y,h)]}),getShaderSource:b},{inputs:[t[0],f]})},bl=(e,t,r)=>{let i=t[0].dims,a=i,s=i[0],n=i[i.length-1],o=O.sizeFromDimension(i,1)/n,l=be(n),d=O.size(a)/l,c=[{type:12,data:o},{type:12,data:Math.floor(n/l)}],f=["type","type"],h=!1,y=[0,i.length-1];for(let $=0;$<i.length-2;$++)h=h||i[$+1]!==1,y.push($+1);h=h&&i[i.length-1]!==1;let g=h?e.compute(Ue(e.inputs[0],y),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},($,w)=>i[y[w]])),b=da(e,g,t[1],t[2],s,o,n,r.epsilon),k=$=>{let w=ke(t[0].dataType),S=l===1?"vec2f":`mat${l}x2f`,x=E=>{let z=E===0?"x":"y",M=l===1?"f32":`vec${l}f`;switch(l){case 1:return`${w}(${M}(scale.${z}))`;case 2:return`vec2<${w}>(${M}(scale[0].${z}, scale[1].${z}))`;case 4:return`vec4<${w}>(${M}(scale[0].${z}, scale[1].${z}, scale[2].${z}, scale[3].${z}))`;default:throw new Error(`Not supported compoents ${l}`)}},T=R("input",t[0].dataType,t[0].dims,l),C=G("output",t[0].dataType,a,l);return`
  @group(0) @binding(0) var<storage, read> input : array<${T.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${S}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${C.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${$.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${x(0)}, ${x(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${l}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c}),getShaderSource:k},{inputs:[t[0],b]})},Sf=(e,t)=>{t.format==="NHWC"?bl(e,e.inputs,t):_l(e,e.inputs,t)}}),wl,$l,Tf,Xg=P(()=>{J(),ae(),ne(),wl=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},$l=(e,t,r)=>{let i=t.simplified,a=e[0].dims,s=e[1],n=!i&&e[2],o=a,l=O.normalizeAxis(t.axis,a.length),d=O.sizeToDimension(a,l),c=O.sizeFromDimension(a,l),f=O.size(s.dims),h=n?O.size(n.dims):0;if(f!==c||n&&h!==c)throw new Error(`Size of X.shape()[axis:] == ${c}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${f} and bias size of ${h}`);let y=[];for(let T=0;T<a.length;++T)T<l?y.push(a[T]):y.push(1);let g=be(c),b=["type","type"],k=[{type:12,data:d},{type:1,data:c},{type:12,data:Math.floor(c/g)},{type:1,data:t.epsilon}];n&&b.push("type");let $=r>1,w=r>2,S=T=>{let C=ke(e[0].dataType),E=[R("x",e[0].dataType,e[0].dims,g),R("scale",s.dataType,s.dims,g)];n&&E.push(R("bias",n.dataType,n.dims,g)),E.push(G("output",e[0].dataType,o,g)),$&&E.push(G("mean_data_output",1,y)),w&&E.push(G("inv_std_output",1,y));let z=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${T.registerUniforms(z).declareVariables(...E)}
  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Pa("f32",g)};
    var mean_square_vector = ${Pa("f32",g)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Wt(C,g,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${$t("mean_vector",g)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${$t("mean_square_vector",g)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Wt(C,g,"x[j + offset]")};
      let f32scale = ${Wt(C,g,"scale[j]")};
      output[j + offset] = ${E[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${n?`+ ${Wt(C,g,"bias[j]")}`:""}
      );
    }

    ${$?"mean_data_output[global_idx] = mean":""};
    ${w?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},x=[{dims:o,dataType:e[0].dataType}];return $&&x.push({dims:y,dataType:1}),w&&x.push({dims:y,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${g};${r};${i}`,inputDependencies:b},getRunData:()=>({outputs:x,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:k}),getShaderSource:S}},Tf=(e,t)=>{wl(e.inputs),e.compute($l(e.inputs,t,e.outputCount))}}),vl,If,Yg=P(()=>{ae(),vn(),xn(),vl=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},If=e=>{vl(e.inputs);let t=Vt.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&i<8)e.compute($n(e.inputs,{activation:""},t));else{let a=t[t.length-2],s=O.size(e.inputs[0].dims.slice(0,-2)),n=O.size(e.inputs[1].dims.slice(0,-2));if(s!==1&&a===1&&n===1){let o=e.inputs[0].reshape([1,s,i]),l=e.inputs[1].reshape([1,i,r]),d=[1,s,r],c=[o,l];e.compute(ei(c,{activation:""},t,d),{inputs:c})}else e.compute(ei(e.inputs,{activation:""},t))}}}),xl,kl,Sl,Ef,Cf,Jg=P(()=>{J(),ae(),we(),ne(),xl=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],i=r.dims.length;if(r.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let a=Math.floor((t.k+t.blockSize-1)/t.blockSize),s=t.blockSize/8*t.bits,n=e[1];if(!O.areEqual(n.dims,[t.n,a,s]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(O.size(o)!==t.n*a)throw new Error("scales input size error.");if(e.length===4){let l=e[3].dims,d=t.bits>4?t.n*a:t.n*Math.floor((a+1)/2);if(O.size(l)!==d)throw new Error("zeroPoints input size error.")}},kl=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],s=t.k,n=t.n,o=r.slice(0,i-2),l=O.size(o),d=e[1].dims[2]/4,c=e[0].dataType,f=be(t.k),h=be(d),y=be(n),g=o.concat([a,n]),b=a>1&&n/y%2===0?2:1,k=O.size(g)/y/b,$=64,w=[],S=[l,a,s/f],x=O.convertShape(e[1].dims).slice();x.splice(-1,1,d/h),w.push(...Z(S)),w.push(...Z(x)),w.push(...Z(e[2].dims)),e.length===4&&w.push(...Z(O.convertShape(e[3].dims)));let T=[l,a,n/y];w.push(...Z(T));let C=E=>{let z=S.length,M=R("a",e[0].dataType,z,f),U=R("b",12,x.length,h),Q=R("scales",e[2].dataType,e[2].dims.length),F=[M,U,Q],ee=e.length===4?R("zero_points",12,e[3].dims.length):void 0;ee&&F.push(ee);let q=T.length,re=G("output",e[0].dataType,q,y),X=ke(e[0].dataType),V=(()=>{switch(f){case 1:return`array<${X}, 8>`;case 2:return`mat4x2<${X}>`;case 4:return`mat2x4<${X}>`;default:throw new Error(`${f}-component is not supported.`)}})(),oe=()=>{let N=`
          // reuse a data
            var input_offset = ${M.indicesToOffset(`${M.type.indices}(batch, row, word_offset)`)};
            var a_data: ${V};
            for (var j: u32 = 0; j < ${8/f}; j++) {
              a_data[j] = ${M.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let W=0;W<y*b;W++)N+=`
            b_value = ${h===1?`b${W}_data`:`b${W}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${V}(${Array.from({length:4},(te,A)=>`${X}(b_value_lower[${A}]), ${X}(b_value_upper[${A}])`).join(", ")});
            b_dequantized_values = ${f===1?`${V}(${Array.from({length:8},(te,A)=>`(b_quantized_values[${A}] - ${ee?`zero_point${W}`:"zero_point"}) * scale${W}`).join(", ")});`:`(b_quantized_values - ${V}(${Array(8).fill(`${ee?`zero_point${W}`:"zero_point"}`).join(",")})) * scale${W};`};
            workgroup_shared[local_id.x * ${b} + ${Math.floor(W/y)}]${y>1?`[${W%y}]`:""} += ${Array.from({length:8/f},(te,A)=>`${f===1?`a_data[${A}] * b_dequantized_values[${A}]`:`dot(a_data[${A}], b_dequantized_values[${A}])`}`).join(" + ")};
          `;return N},j=()=>{let N=`
            var col_index = col * ${y};
            ${ee?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${X}(8);`}
            `;for(let W=0;W<y*b;W++)N+=`
            let scale${W} = ${Q.getByOffset("col_index * nBlocksPerCol + block")};
            ${ee?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${ee.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${W} = ${X}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return N},ue=()=>{let N=`col_index = col * ${y};`;for(let W=0;W<y*b;W++)N+=`
            let b${W}_data = ${U.getByIndices(`${U.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return N+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${V};
            var b_dequantized_values: ${V};`,N};return`
        var<workgroup> workgroup_shared: array<${re.type.value}, ${b*$}>;
        ${E.declareVariables(...F,re)}
        ${E.mainStart([$,1,1])}
          let output_indices = ${re.offsetToIndices(`(global_idx / ${$}) * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${$}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/f};
            ${j()}
            for (var word: u32 = 0; word < ${d}; word += ${h}) {
              ${ue()}
              for (var i: u32 = 0; i < ${h}; i++) {
                ${oe()}
                word_offset += ${8/f};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${b}) {
            var output_value: ${re.type.value} = ${re.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${$}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${b};
            }
            ${re.setByIndices(`${re.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${f};${h};${y};${b};${$}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:g,dataType:c}],dispatchGroup:{x:k},programUniforms:w}),getShaderSource:C}},Sl=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],s=t.k,n=t.n,o=r.slice(0,i-2),l=O.size(o),d=e[1].dims[2]/4,c=e[0].dataType,f=be(t.k),h=be(d),y=o.concat([a,n]),g=128,b=n%8===0?8:n%4===0?4:1,k=g/b,$=k*h*8,w=$/f,S=$/t.blockSize,x=O.size(y)/b,T=[],C=[l,a,s/f],E=O.convertShape(e[1].dims).slice();E.splice(-1,1,d/h),T.push(...Z(C)),T.push(...Z(E)),T.push(...Z(e[2].dims)),e.length===4&&T.push(...Z(O.convertShape(e[3].dims)));let z=[l,a,n];T.push(...Z(z));let M=U=>{let Q=C.length,F=R("a",e[0].dataType,Q,f),ee=R("b",12,E.length,h),q=R("scales",e[2].dataType,e[2].dims.length),re=[F,ee,q],X=e.length===4?R("zero_points",12,e[3].dims.length):void 0;X&&re.push(X);let V=z.length,oe=G("output",e[0].dataType,V),j=ke(e[0].dataType),ue=()=>{switch(f){case 1:return`
          let a_data0 = vec4<${j}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${j}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${j}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${j}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${f}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${F.type.value}, ${w}>;
        var<workgroup> inter_results: array<array<${oe.type.value}, ${k}>, ${b}>;
        ${U.declareVariables(...re,oe)}
        ${U.mainStart([k,b,1])}
          let output_indices = ${oe.offsetToIndices(`workgroup_index * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${S} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${w};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${w}; a_offset += ${g})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${F.getByIndices(`${F.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${F.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${S} + local_id.x;
            ${X?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${X.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${j}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${j}(8);`}
            let scale = ${q.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${ee.getByIndices(`${ee.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/f};
            for (var i: u32 = 0; i < ${h}; i++) {
              ${ue()}
              let b_value = ${h===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${j}>(${Array.from({length:4},(N,W)=>`${j}(b_value_lower[${W}]), ${j}(b_value_upper[${W}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${j}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(N,W)=>`${`dot(a_data${W}, b_dequantized_values[${W}])`}`).join(" + ")};
              word_offset += ${8/f};
            }
            workgroupBarrier();
          }

          if (local_idx < ${b}) {
            var output_value: ${oe.type.value} = ${oe.type.value}(0);
            for (var b = 0u; b < ${k}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${oe.setByIndices(`${oe.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${f};${h};${k};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:y,dataType:c}],dispatchGroup:{x},programUniforms:T}),getShaderSource:M}},Ef=(e,t)=>{xl(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Sl(e.inputs,t)):e.compute(kl(e.inputs,t))},Cf=e=>ce(e)}),Tl,Il,El,Cl,zl,Ol,Al,Bl,zf,ey=P(()=>{J(),ae(),ne(),Tl=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Il=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
            k = i32(${e.indicesGet("indices",a)}) - ${H("uniforms.pads",a,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${H("uniforms.x_shape",a,t)})) {
              break;
            }
            offset += k * i32(${H("uniforms.x_strides",a,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},El=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${H("uniforms.pads",a,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${H("uniforms.x_shape",a,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${H("uniforms.x_shape",a,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${H("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Cl=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${H("uniforms.pads",a,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${H("uniforms.x_shape",a,t)})) {
                  k = i32(${H("uniforms.x_shape",a,t)}) - 1;
                }
                offset += k * i32(${H("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},zl=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${H("uniforms.pads",a,r)};
                if (k < 0)  {
                  k += i32(${H("uniforms.x_shape",a,t)}]);
                }
                if (k >= i32(${H("uniforms.x_shape",a,t)})) {
                  k -= i32(${H("uniforms.x_shape",a,t)});
                }
                offset += k * i32(${H("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Ol=(e,t,r)=>{switch(r.mode){case 0:return Il(e,t,r.pads.length);case 1:return El(e,t,r.pads.length);case 2:return Cl(e,t,r.pads.length);case 3:return zl(e,t,r.pads.length);default:throw new Error("Invalid mode")}},Al=(e,t)=>{let r=O.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,a=O.size(r),s=[{type:12,data:a},{type:6,data:t.pads}],n=e.length>=3&&e[2].data;t.mode===0&&s.push({type:n?e[2].dataType:1,data:t.value}),s.push(...Z(e[0].dims,r));let o=["rank"],l=d=>{let c=G("output",e[0].dataType,r.length),f=R("x",e[0].dataType,i.length),h=f.type.value,y=Ol(c,i.length,t),g=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&g.push({name:"constant_value",type:n?h:"f32"}),`
            ${d.registerUniforms(g).declareVariables(f,c)}
            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${c.offsetToIndices("global_idx")};

            var value = ${h}(0);
            ${y}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${n}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(r)/64)},programUniforms:s}),getShaderSource:l}},Bl=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,a=e[0].dims.length,s=new Int32Array(2*a).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let l=0;l<o.length;l++)s[Number(o[l])]=Number(r[l]),s[Number(o[l])+a]=Number(r[l+o.length])}else r.forEach((o,l)=>s[Number(l)]=Number(o));let n=[];return s.forEach(o=>n.push(o)),{mode:t.mode,value:i,pads:n}}else return t},zf=(e,t)=>{Tl(e.inputs);let r=Bl(e.inputs,t);e.compute(Al(e.inputs,r),{inputs:[0]})}}),sr,pa,ca,fa,ha,Rl,Nl,ma,ga,Of,Af,ya,Bf,Rf,_a,Nf,Mf,Df,Pf,ty=P(()=>{Je(),J(),ae(),ne(),sr=e=>{if(he.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},pa=(e,t,r)=>{let i=t.format==="NHWC",a=e.dims.slice();i&&a.splice(1,0,a.pop());let s=Object.hasOwnProperty.call(t,"dilations"),n=t.kernelShape.slice(),o=t.strides.slice(),l=s?t.dilations.slice():[],d=t.pads.slice();Yr.adjustPoolAttributes(r,a,n,o,l,d);let c=Yr.computePoolOutputShape(r,a,o,l,n,d,t.autoPad),f=Object.assign({},t);s?Object.assign(f,{kernelShape:n,strides:o,pads:d,dilations:l,cacheKey:t.cacheKey}):Object.assign(f,{kernelShape:n,strides:o,pads:d,cacheKey:t.cacheKey});let h=c.slice();return h.push(h.splice(1,1)[0]),[f,i?h:c]},ca=(e,t)=>{let r=t.format==="NHWC",i=O.size(e),a=O.size(t.kernelShape),s=[{type:12,data:i},{type:12,data:a}],n=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],l=t.strides[t.strides.length-1],d=t.pads[t.pads.length/2-1],c=t.pads[t.pads.length-1],f=!!(d+c);s.push({type:12,data:o},{type:12,data:l},{type:12,data:d},{type:12,data:c}),n.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let h=!1;if(t.kernelShape.length===2){let y=t.kernelShape[t.kernelShape.length-2],g=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],k=t.pads[t.pads.length-2];h=!!(b+k),s.push({type:12,data:y},{type:12,data:g},{type:12,data:b},{type:12,data:k}),n.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[s,n,!0,f,h]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=O.computeStrides(t.kernelShape);s.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),n.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let l=t.pads.reduce((d,c)=>d+c);return[s,n,!!l,!1,!1]}},fa=(e,t,r,i,a,s,n,o,l,d,c,f)=>{let h=a.format==="NHWC",y=t.type.value,g=G("output",t.type.tensor,i);if(a.kernelShape.length<=2){let b="",k="",$="",w=r-(h?2:1);if(c?b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${w}] < 0 || xIndices[${w}]
                      >= uniforms.x_shape[${w}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`:b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`,a.kernelShape.length===2){let S=r-(h?3:2);f?k=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${S}] = indices[${S}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${S}] < 0 || xIndices[${S}] >= uniforms.x_shape[${S}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:k=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${S}] = indices[${S}] * uniforms.sh - uniforms.phStart + j;
                `,$=`
              }
            `}return`
            ${e.registerUniforms(l).declareVariables(t,g)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${g.offsetToIndices("global_idx")};
              var xIndices = ${g.offsetToIndices("global_idx")};

              var value = ${y}(${o});
              var pad = 0;
              ${k}
              ${b}
              ${$}
              ${n}

              output[global_idx] = value;
            }`}else{if(h)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let b=a.kernelShape.length,k=a.pads.length,$="";return d?$=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${s}
              }`:$=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${s}
            `,`
            ${e.registerUniforms(l).declareVariables(t,g)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${g.offsetToIndices("global_idx")};
              var xIndices = ${g.offsetToIndices("global_idx")};

              var offsets: array<u32, ${b}>;

              var value = ${y}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${b-1}u; j++) {
                  offsets[j] = offset / ${H("uniforms.kernelStrides","j",b)};
                  offset -= offsets[j] * ${H("uniforms.kernelStrides","j",b)};
                }
                offsets[${b-1}] = offset;

                isPad = false;
                for (var j = ${r-b}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${H("uniforms.strides",`j - ${r-b}u`,b)}
                    + offsets[j - ${r-b}u] - ${H("uniforms.pads","j - 2u",k)};
                  ${$}
              }
              ${n}

              output[global_idx] = value;
            }`}},ha=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Rl=e=>`${ha(e)};${e.countIncludePad}`,Nl=e=>`${ha(e)};${e.storageOrder};${e.dilations}`,ma=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),ga=(e,t,r,i)=>{let[a,s]=pa(t,i,r),n=R("x",t.dataType,t.dims.length),o=n.type.value,l="value += x_val;",d="";a.countIncludePad?d+=`value /= ${o}(uniforms.kernelSize);`:d+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[c,f,h,y,g]=ca(s,a);c.push(...Z(t.dims,s));let b=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${h};${y};${g}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(s)/64)},programUniforms:c}),getShaderSource:k=>fa(k,n,t.dims.length,s.length,a,l,d,0,f,h,y,g)}},Of=e=>{let t=e.count_include_pad!==0,r=ma(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let i={countIncludePad:t,...r,cacheKey:""};return{...i,cacheKey:Rl(i)}},Af=(e,t)=>{sr(e.inputs),e.compute(ga("AveragePool",e.inputs[0],!1,t))},ya={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Bf=e=>{let t=e.format;return{format:t,...ya,cacheKey:t}},Rf=(e,t)=>{sr(e.inputs),e.compute(ga("GlobalAveragePool",e.inputs[0],!0,t))},_a=(e,t,r,i)=>{let[a,s]=pa(t,i,r),n=`
      value = max(x_val, value);
    `,o="",l=R("x",t.dataType,t.dims.length),d=["rank"],[c,f,h,y,g]=ca(s,a);return c.push(...Z(t.dims,s)),{name:e,shaderCache:{hint:`${i.cacheKey};${h};${y};${g}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(s)/64)},programUniforms:c}),getShaderSource:b=>fa(b,l,t.dims.length,s.length,a,n,o,t.dataType===10?-65504:-1e5,f,h,y,g)}},Nf=(e,t)=>{sr(e.inputs),e.compute(_a("MaxPool",e.inputs[0],!1,t))},Mf=e=>{let t=e.storage_order,r=e.dilations,i=ma(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let a={storageOrder:t,dilations:r,...i,cacheKey:""};return{...a,cacheKey:Nl(a)}},Df=e=>{let t=e.format;return{format:t,...ya,cacheKey:t}},Pf=(e,t)=>{sr(e.inputs),e.compute(_a("GlobalMaxPool",e.inputs[0],!0,t))}}),Ml,Dl,Uf,qf,ry=P(()=>{J(),ae(),we(),ne(),Ml=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,i)=>r===e[2].dims[i]).reduce((r,i)=>r&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((a,s)=>s===t.axis||a===e[0].dims[s]).reduce((a,s)=>a&&s,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/i)||t.blockSize>Math.ceil(r/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Dl=(e,t)=>{let r=O.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,a=i===3,s=e[0].dims,n=e[1].dataType,o=O.size(s),l=i===3||i===2,d=l?[Math.ceil(O.size(e[0].dims)/4)]:e[0].dims,c=e[1].dims,f=e.length>2?e[2]:void 0,h=f?l?[Math.ceil(O.size(f.dims)/4)]:f.dims:void 0,y=c.length===0||c.length===1&&c[0]===1,g=y===!1&&c.length===1,b=be(o),k=y&&(!l||b===4),$=k?b:1,w=k&&!l?b:1,S=R("input",l?12:i,d.length,w),x=R("scale",n,c.length),T=f?R("zero_point",l?12:i,h.length):void 0,C=G("output",n,s.length,$),E=[S,x];T&&E.push(T);let z=[d,c];f&&z.push(h);let M=[{type:12,data:o/$},{type:12,data:r},{type:12,data:t.blockSize},...Z(...z,s)],U=Q=>{let F=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${Q.registerUniforms(F).declareVariables(...E,C)}
      ${Q.mainStart()}
          ${Q.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${C.offsetToIndices("global_idx")};

          // Set input x
          ${l?`
            let input = ${S.getByOffset("global_idx / 4")};
            let x_vec = ${a?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${$===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${S.getByOffset("global_idx")};`};

          // Set scale input
          ${y?`let scale_value= ${x.getByOffset("0")}`:g?`
            let scale_index = ${C.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${x.getByOffset("scale_index")};`:`
            var scale_indices: ${x.type.indices} = output_indices;
            let index = ${x.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${x.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${x.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${T?y?l?`
                let zero_point_input = ${T.getByOffset("0")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${T.getByOffset("0")}`:g?l?`
                let zero_point_index = ${C.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${T.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${C.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${T.getByOffset("zero_point_index")};`:l?`
                let zero_point_offset = ${x.indicesToOffset("scale_indices")};
                let zero_point_input = ${T.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${T.getByIndices("scale_indices")};`:`let zero_point_value = ${l?a?"i32":"u32":S.type.value}(0);`};
      // Compute and write output
      ${C.setByOffset("global_idx",`${C.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:T?["rank","rank","rank"]:["rank","rank"]},getShaderSource:U,getRunData:()=>({outputs:[{dims:s,dataType:n}],dispatchGroup:{x:Math.ceil(o/$/64),y:1,z:1},programUniforms:M})}},Uf=(e,t)=>{Ml(e.inputs,t),e.compute(Dl(e.inputs,t))},qf=e=>ce({axis:e.axis,blockSize:e.blockSize})}),Pl,Ul,Wf,iy=P(()=>{Je(),J(),ne(),Pl=(e,t,r)=>{let i=e===t,a=e<t&&r<0,s=e>t&&r>0;if(i||a||s)throw new Error("Range these inputs' contents are invalid.")},Ul=(e,t,r,i)=>{let a=Math.abs(Math.ceil((t-e)/r)),s=[a],n=a,o=[{type:12,data:n},{type:i,data:e},{type:i,data:r},...Z(s)],l=d=>{let c=G("output",i,s.length),f=c.type.value,h=[{name:"outputSize",type:"u32"},{name:"start",type:f},{name:"delta",type:f}];return`
        ${d.registerUniforms(h).declareVariables(c)}
        ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${f}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:l,getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:o})}},Wf=e=>{let t=0,r=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),he.webgpu.validateInputContent&&Pl(t,r,i),e.compute(Ul(t,r,i,e.inputs[0].dataType),{inputs:[]})}}),ql,ba,wa,Wl,Lf,Vf,ay=P(()=>{J(),ae(),we(),ne(),ql=(e,t,r,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let a=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,s=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${r}));`:`
              ${a}bitcast<${i}>(oldValue) + (${r})${s}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${r}));`:`
                ${a}max(bitcast<f32>(oldValue), (${r}))${s}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${r}));`:`${a}min(bitcast<${i}>(oldValue), (${r}))${s}`;case"mul":return`${a}(bitcast<${i}>(oldValue) * (${r}))${s}`;default:throw new Error(`Reduction ${e} is not supported.`)}},ba=(e,t)=>`${e===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[${t?"i - indices_start":"i"}];
    let dim_value = uniforms.output_shape[${t?"i - indices_start":"i"} + uniforms.last_index_dimension];`}
    
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));`,wa=(e,t,r)=>`for (var i = 0u; i < uniforms.num_updates_elements; i++) {
        let value = updates[uniforms.num_updates_elements * ${r?"global_idx":"idx"} + i];
        ${ql(e.reduction,"output[data_offset + i]","value",t)}
      }`,Wl=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r,s=1,n=Math.ceil(O.size(i)/s),o=i[i.length-1],l=O.sizeFromDimension(r,o),d=O.sizeFromDimension(i,0)/o,c=[{type:12,data:n},{type:12,data:o},{type:12,data:l},...Z(e[1].dims,e[2].dims,a)],f=h=>{let y=R("indices",e[1].dataType,e[1].dims.length),g=R("updates",e[2].dataType,e[2].dims.length,s),b=t.reduction!=="none"&&t.reduction!==""?gp("output",e[0].dataType,a.length):G("output",e[0].dataType,a.length,s);return`
      ${h.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(y,g,b)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var hasDuplicates = false;
  if (${t.reduction==="none"}) {
    for (var i = 0; i < ${d}; i = i + 1) {
      for (var j = i + 1; j < ${d}; j = j + 1) {
        var index_i = i32(indices[i].x);
        var index_j = i32(indices[j].x);
        if (index_i == index_j) {
          hasDuplicates = true;
          break;
        }
      }
      if (hasDuplicates) {
        break;
      }
    }
  }

  if (${t.reduction==="none"} && hasDuplicates) {
    if (global_idx != 0u) {
      return;
    }
    // Process each index-update pair individually when duplicates exist
    for (var idx = 0u; idx < ${d}u; idx++) {
      var data_offset = 0u;
      for (var i = 0u; i < uniforms.last_index_dimension; i++) {
        var index = i32(indices[idx * uniforms.last_index_dimension + i].x);
        ${ba(r.length,!1)}
      }
      ${wa(t,b.type.value,!1)}
    }
    return;
  }

  var data_offset = 0u;
  var indices_start = uniforms.last_index_dimension * global_idx;
  var indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${ba(r.length,!0)}
  }
  ${wa(t,b.type.value,!0)}
  }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:c}),getShaderSource:f}},Lf=e=>ce({reduction:e.reduction}),Vf=(e,t)=>{e.compute(Wl(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),Ll,Vl,Gl,$a,Hl,Fl,jl,Kl,Zl,Ql,Xl,Yl,va,Jl,ed,td,rd,id,Gf,Hf,ny=P(()=>{J(),ae(),we(),ne(),Ll=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Vl=(e,t,r)=>{t.every(a=>a>=0&&a<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(r).fill(1);return t.forEach((a,s)=>i[a]=e[s]),i},Gl=(e,t,r,i,a,s)=>{let[n,o,l]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],d=e[0].dims.length;if(n>0&&e.length>n&&e[n].dims.length>0)e[n].getFloat32Array().forEach(c=>s.push(c));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(c=>i.push(c)),i.length!==0&&i.length!==d&&r>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Ll(i,t),t.axes.length>0&&Vl(i,t.axes,d).forEach((c,f)=>i[f]=c)}if(l>0&&e.length>l&&e[l].dims.length===1&&e[l].dims[0]>0&&(e[l].getBigInt64Array().forEach(c=>a.push(Number(c))),a.length!==0&&a.length!==d&&r>=18&&a.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof a<"u"&&i.length>0&&a.length>d)throw new Error("Resize requires only of scales or sizes to be specified")},$a=(e,t,r,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${r}));
  let fract = ${i}(big % (${r})) / ${i}(${r});
  return whole + fract;
`,Hl=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${$a("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${$a("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Fl=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",jl=(e,t,r)=>{let i=new Array(r).fill(0).concat(new Array(r).fill(1)),a=e.length===0?i:e.slice();return t.length>0?(t.forEach((s,n)=>{i[s]=a[n],i[n+r]=a[t.length+n]}),i):a},Kl=(e,t,r,i)=>{let a=[];if(r.length>0)if(i.length>0){if(e.forEach(s=>a.push(s)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((s,n)=>a[s]=r[n])}else r.forEach(s=>a.push(s));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");a=e.map((s,n)=>Math.round(s*t[n]))}return a},Zl=(e,t,r)=>{let i=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(s=>t[s]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(s=>t[s]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let a=e.slice();return r.axes.length>0?(r.axes.forEach(s=>t[s]=i),r.axes.forEach(s=>a[s]=Math.round(e[s]*t[s]))):(t.fill(i,0,t.length),a.forEach((s,n)=>a[n]=Math.round(s*t[n]))),a},Ql=(e,t,r,i,a)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${H("uniforms.scales","i",i)};
        var roi_low = ${H("uniforms.roi","i",a)};
        var roi_hi = ${H("uniforms.roi",`i + ${t.length}`,a)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${H("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${H("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Xl=(e,t,r,i,a,s,n)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${H("uniforms.scales","i",a)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${H("uniforms.roi","i",s)};
          var roi_hi = ${H("uniforms.roi",`i + ${r.length}`,s)};
          var input_shape_i = ${H("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${H("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${n} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Yl=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${H("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,va=(e,t,r,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",Jl=(e,t,r,i,a)=>{let[s,n,o,l]=r.length===2?[-1,0,1,-1]:[0,2,3,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",n,`max(0, min(row, ${r[n]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${va(e,l,s,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${d} = originalIndices[${n}];
      var col:${d} = originalIndices[${o}];
      ${i?`if (row < 0 || row > (${r[n]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${a};
      }`:""};
      row = max(0, min(row, ${r[n]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${l}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${s}])`:"0"};
      var x11: ${d} = getInputValue(batch, channel, row1, col1);
      var x12: ${d} = getInputValue(batch, channel, row1, col2);
      var x21: ${d} = getInputValue(batch, channel, row2, col1);
      var x22: ${d} = getInputValue(batch, channel, row2, col2);
      var dx1: ${d} = abs(row - ${d}(row1));
      var dx2: ${d} = abs(${d}(row2) - row);
      var dy1: ${d} = abs(col - ${d}(col1));
      var dy2: ${d} = abs(${d}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},ed=(e,t,r,i,a,s,n,o,l,d)=>{let c=r.length===2,[f,h]=c?[0,1]:[2,3],y=e.type.value,g=b=>{let k=b===f?"row":"col";return`
      fn ${k}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${y} {
        var output_index = ${t.indicesGet("output_indices",b)};
        var originalIdx: ${y} = getOriginalCoordinateFromResizedCoordinate(output_index, ${a[b]},
        ${i[b]}, ${r[b]}, ${s[b]}, ${s[b]} + ${r.length});
        var fractOriginalIdx: ${y} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[b]} - 1))) {
          return ${l};
        }
        var data: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${k}: ${y} = originalIdx + ${y}(i);
          if (${k} < 0 || ${k} >= ${r[b]}) {
            ${d?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${l};`:`${k} = max(0, min(${k}, ${r[b]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",b,`u32(${k})`)};
          data[i + 1] = ${b===f?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${g(f)};
    ${g(h)};
  fn getCubicInterpolationCoefs(s: ${y}) -> array<${y}, 4> {
    var absS = abs(s);
    var coeffs: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${y} = 1.0 - absS;
    var twoMinusAbsS: ${y} = 2.0 - absS;
    var onePlusAbsS: ${y} = 1.0 + absS;
    coeffs[0] = ((${n} * onePlusAbsS - 5 * ${n}) * onePlusAbsS + 8 * ${n}) * onePlusAbsS - 4 * ${n};
    coeffs[1] = ((${n} + 2) * absS - (${n} + 3)) * absS * absS + 1;
    coeffs[2] = ((${n} + 2) * oneMinusAbsS - (${n} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${n} * twoMinusAbsS - 5 * ${n}) * twoMinusAbsS + 8 * ${n}) * twoMinusAbsS - 4 * ${n};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${y}, 4>, coefs: array<${y}, 4>) -> ${y} {
    var coefsSum: ${y} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${y} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},td=(e,t,r,i,a)=>{let[s,n,o,l,d]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],c=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${c} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",n,`max(0, min(depth, ${r[n]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(width, ${r[l]} - 1))`)};
      ${va(e,d,s,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${c} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${c} = originalIndices[${n}];
      var height:${c} = originalIndices[${o}];
      var width:${c} = originalIndices[${l}];
      ${i?`if (depth < 0 || depth > (${r[n]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[l]} - 1)) {
      return ${a};
        }`:""};

    depth = max(0, min(depth, ${r[n]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[l]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${s}])`:"0"};

      var x111: ${c} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${c} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${c} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${c} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${c} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${c} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${c} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${c} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${c} = abs(depth - ${c}(depth1));
      var dx2: ${c} = abs(${c}(depth2) - depth);
      var dy1: ${c} = abs(height - ${c}(height1));
      var dy2: ${c} = abs(${c}(height2) - height);
      var dz1: ${c} = abs(width - ${c}(width1));
      var dz2: ${c} = abs(${c}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},rd=(e,t,r,i,a,s)=>{let n=e.dims,o=jl(s,t.axes,n.length),l=Kl(n,i,a,t.axes),d=i.slice();i.length===0&&(d=n.map((w,S)=>w===0?1:l[S]/w),t.keepAspectRatioPolicy!=="stretch"&&(l=Zl(n,d,t)));let c=G("output",e.dataType,l.length),f=R("input",e.dataType,n.length),h=O.size(l),y=n.length===l.length&&n.every((w,S)=>w===l[S]),g=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,k=f.type.value,$=w=>`
      ${y?"":`
      ${Hl(t.coordinateTransformMode,k)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Yl(f,n)};
              ${Fl(t.nearestMode,r,k)};
              ${Xl(f,c,n,l,d.length,o.length,g)};
              `;case"linear":return`
              ${Ql(c,n,l,d.length,o.length)};
              ${(()=>{if(n.length===2||n.length===4)return`${Jl(f,c,n,g,b)}`;if(n.length===3||n.length===5)return`${td(f,c,n,g,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(n.length===2||n.length===4)return`${ed(f,c,n,l,d,o,t.cubicCoeffA,g,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${w.registerUniform("output_size","u32").registerUniform("scales","f32",d.length).registerUniform("roi","f32",o.length).declareVariables(f,c)}
      ${w.mainStart()}
        ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${y?"output[global_idx] = input[global_idx];":`
        let output_indices = ${c.offsetToIndices("global_idx")};
        var input_indices: ${f.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${f.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${n.length===2||n.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${d.length>0?t.mode==="cubic"?d:d.length:""}|${a.length>0?a:""}|${o.length>0?o:""}|${y}|${t.mode==="nearest"?n.length:n}`,inputDependencies:["rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},{type:1,data:d},{type:1,data:o},...Z(n,l)]})}},id=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},Gf=(e,t)=>{let r=[],i=[],a=[],s=id(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Gl(e.inputs,t,s,r,i,a),e.compute(rd(e.inputs[0],t,s,r,i,a),{inputs:[0]})},Hf=e=>{let t=e.antialias,r=e.axes,i=e.coordinateTransformMode,a=e.cubicCoeffA,s=e.excludeOutside!==0,n=e.extrapolationValue,o=e.keepAspectRatioPolicy,l=e.mode,d=e.nearestMode===""?"simple":e.nearestMode;return ce({antialias:t,axes:r,coordinateTransformMode:i,cubicCoeffA:a,excludeOutside:s,extrapolationValue:n,keepAspectRatioPolicy:o,mode:l,nearestMode:d})}}),ad,nd,Ff,sy=P(()=>{J(),ae(),ne(),ad=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],i=e[2];if(t.dataType!==r.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let a=t.dims[t.dims.length-1],s=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==a)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==s)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==a)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let n=e[3];if(n.dims.length!==1)throw new Error("Beta must be 1D");if(n.dims[n.dims.length-1]!==a)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let n=e[4];if(n.dims.length!==1)throw new Error("Bias must be 1D");if(n.dims[n.dims.length-1]!==a)throw new Error("Bias must have the same hidden size as input")}},nd=(e,t,r,i)=>{let a=t.simplified,s=e[0].dims,n=O.size(s),o=s,l=n,d=s.slice(-1)[0],c=i?s.slice(0,-1).concat(1):[],f=!a&&e.length>3,h=e.length>4,y=i&&r>1,g=i&&r>2,b=r>3,k=64,$=be(d),w=[{type:12,data:l},{type:12,data:$},{type:12,data:d},{type:1,data:t.epsilon}],S=T=>{let C=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],E=[R("x",e[0].dataType,e[0].dims,$),R("skip",e[1].dataType,e[1].dims,$),R("gamma",e[2].dataType,e[2].dims,$)];f&&E.push(R("beta",e[3].dataType,e[3].dims,$)),h&&E.push(R("bias",e[4].dataType,e[4].dims,$)),E.push(G("output",e[0].dataType,o,$)),y&&E.push(G("mean_output",1,c)),g&&E.push(G("inv_std_output",1,c)),b&&E.push(G("input_skip_bias_sum",e[0].dataType,o,$));let z=ke(e[0].dataType),M=ke(1,$);return`

      ${T.registerUniforms(C).declareVariables(...E)}
      var<workgroup> sum_shared : array<${M}, ${k}>;
      var<workgroup> sum_squared_shared : array<${M}, ${k}>;

      ${T.mainStart([k,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${k};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${k};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${k-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${h?"bias[offset1d + i]":z+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${b?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Wt(z,$,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${k};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${$t("sum",$)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${$t("square_sum",$)} / f32(uniforms.hidden_size) ${a?"":"- mean * mean"} + uniforms.epsilon);
        ${y?"mean_output[global_idx] = mean;":""}
        ${g?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${a?"":`- ${z}(mean)`}) *
            ${z}(inv_std_dev) * gamma[offset1d + i]
            ${f?"+ beta[offset1d + i]":""};
        }
      }`},x=[{dims:o,dataType:e[0].dataType}];return r>1&&x.push({dims:c,dataType:1}),r>2&&x.push({dims:c,dataType:1}),r>3&&x.push({dims:s,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${$};${y};${g};${b}`,inputDependencies:e.map((T,C)=>"type")},getShaderSource:S,getRunData:()=>({outputs:x,dispatchGroup:{x:Math.ceil(l/d)},programUniforms:w})}},Ff=(e,t)=>{ad(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(nd(e.inputs,t,e.outputCount,!1),{outputs:r})}}),sd,or,od,xa,ud,ld,jf,Kf,oy=P(()=>{J(),ae(),we(),ne(),sd=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},or=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>r.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>r.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},od=(e,t)=>{if(e.length>1){let r=or(e,1),i=or(e,2),a=or(e,3);return a.length===0&&(a=[...Array(e[0].dims.length).keys()]),ce({starts:r,ends:i,axes:a})}else return t},xa=(e,t,r,i,a)=>{let s=e;return e<0&&(s+=r[i[t]]),a[t]<0?Math.max(0,Math.min(s,r[i[t]]-1)):Math.max(0,Math.min(s,r[i[t]]))},ud=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length}; i >= 0; i--) {
            let input_shape_i = ${H("uniforms.input_shape","i",r.length)};
            let steps_i = ${H("uniforms.steps","i",r.length)};
            let signs_i = ${H("uniforms.signs","i",r.length)};
            let starts_i = ${H("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,ld=(e,t)=>{let r=e[0].dims,i=O.size(r),a=t.axes.length>0?O.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],s=or(e,4);s.forEach($=>$!==0||(()=>{throw new Error("step cannot be 0")})),s.length===0&&(s=Array(a.length).fill(1));let n=t.starts.map(($,w)=>xa($,w,r,a,s)),o=t.ends.map(($,w)=>xa($,w,r,a,s));if(a.length!==n.length||a.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(a.length!==r.length)for(let $=0;$<r.length;++$)a.includes($)||(n.splice($,0,0),o.splice($,0,r[$]),s.splice($,0,1));let l=s.map($=>Math.sign($));s.forEach(($,w,S)=>{if($<0){let x=(o[w]-n[w])/$,T=n[w],C=T+x*s[w];n[w]=C,o[w]=T,S[w]=-$}});let d=r.slice(0);a.forEach(($,w)=>{d[$]=Math.ceil((o[$]-n[$])/s[$])});let c={dims:d,dataType:e[0].dataType},f=G("output",e[0].dataType,d.length),h=R("input",e[0].dataType,e[0].dims.length),y=O.size(d),g=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:n.length},{name:"signs",type:"i32",length:l.length},{name:"steps",type:"u32",length:s.length}],b=[{type:12,data:y},{type:12,data:n},{type:6,data:l},{type:12,data:s},...Z(e[0].dims,d)],k=$=>`
      ${$.registerUniforms(g).declareVariables(h,f)}
        ${ud(h,f,r)}
        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${f.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${f.setByOffset("global_idx",h.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${l.length}_${n.length}_${s.length}`,inputDependencies:["rank"]},getShaderSource:k,getRunData:()=>({outputs:[c],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:b})}},jf=(e,t)=>{sd(e.inputs,t);let r=od(e.inputs,t);e.compute(ld(e.inputs,r),{inputs:[0]})},Kf=e=>{let t=e.starts,r=e.ends,i=e.axes;return ce({starts:t,ends:r,axes:i})}}),dd,pd,Zf,Qf,uy=P(()=>{J(),ae(),we(),vt(),ne(),dd=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},pd=(e,t)=>{let r=e.inputs[0],i=r.dims,a=O.size(i),s=i.length,n=O.normalizeAxis(t.axis,s),o=n<i.length-1,l,d=[];o?(d=Array.from({length:s},(E,z)=>z),d[n]=s-1,d[s-1]=n,l=e.compute(Ue(r,d),{inputs:[r],outputs:[-1]})[0]):l=r;let c=l.dims,f=c[s-1],h=a/f,y=be(f),g=f/y,b=64;h===1&&(b=256);let k=(E,z)=>z===4?`max(max(${E}.x, ${E}.y), max(${E}.z, ${E}.w))`:z===2?`max(${E}.x, ${E}.y)`:z===3?`max(max(${E}.x, ${E}.y), ${E}.z)`:E,$=R("x",l.dataType,l.dims,y),w=G("result",l.dataType,l.dims,y),S=$.type.value,x=ke(l.dataType)==="f32"?`var threadMax = ${S}(-3.402823e+38f);`:`var threadMax = ${S}(-65504.0h);`,T=E=>`
      var<workgroup> rowMaxShared : ${S};
      var<workgroup> rowSumShared : ${S};
      var<workgroup> threadShared : array<${S}, ${b}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${S} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${S}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${E.registerUniform("packedCols","i32").declareVariables($,w)}
      ${E.mainStart(b)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${b};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${x}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${S}(${k("threadShared[0]",y)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${S}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${S}(${$t("threadShared[0]",y)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          let value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          setValue(row, col, row_stride, value);
        }
      }`,C=e.compute({name:"Softmax",shaderCache:{hint:`${y};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:c,dataType:l.dataType}],dispatchGroup:{x:h},programUniforms:[{type:6,data:g}]}),getShaderSource:T},{inputs:[l],outputs:[o?-1:0]})[0];o&&e.compute(Ue(C,d),{inputs:[C]})},Zf=(e,t)=>{dd(e.inputs),pd(e,t)},Qf=e=>ce({axis:e.axis})}),ka,cd,fd,hd,Xf,ly=P(()=>{J(),ae(),ne(),ka=e=>Array.from(e.getBigInt64Array(),Number),cd=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(ka(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},fd=(e,t)=>{let r=[];for(let i=0;i<e.length;++i)r.push(e[i]*t[i]);return r},hd=(e,t)=>{let r=e[0].dims,i=t??ka(e[1]),a=fd(r,i),s=O.size(a),n=e[0].dataType,o=R("input",n,r.length),l=G("output",n,a.length),d=c=>`
      const inputShape = ${o.indices(...r)};
      ${c.registerUniform("output_size","u32").declareVariables(o,l)}
      ${c.mainStart()}
      ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${l.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${l.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${l.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:[{type:12,data:s},...Z(e[0].dims,a)]}),getShaderSource:d}},Xf=e=>{cd(e.inputs),e.compute(hd(e.inputs),{inputs:[0]})}}),md,gd,Yf,dy=P(()=>{J(),ae(),ne(),md=(e,t,r,i,a)=>{let s=G("output_data",a,r.length,4),n=R("a_data",t[1].dataType,t[1].dims.length,4),o=R("b_data",t[2].dataType,t[2].dims.length,4),l=R("c_data",t[0].dataType,t[0].dims.length,4),d,c=(f,h,y)=>`select(${h}, ${f}, ${y})`;if(!i)d=s.setByOffset("global_idx",c(n.getByOffset("global_idx"),o.getByOffset("global_idx"),l.getByOffset("global_idx")));else{let f=(h,y,g="")=>{let b=`a_data[index_a${y}][component_a${y}]`,k=`b_data[index_b${y}][component_b${y}]`,$=`bool(c_data[index_c${y}] & (0xffu << (component_c${y} * 8)))`;return`
            let output_indices${y} = ${s.offsetToIndices(`global_idx * 4u + ${y}u`)};
            let offset_a${y} = ${n.broadcastedIndicesToOffset(`output_indices${y}`,s)};
            let offset_b${y} = ${o.broadcastedIndicesToOffset(`output_indices${y}`,s)};
            let offset_c${y} = ${l.broadcastedIndicesToOffset(`output_indices${y}`,s)};
            let index_a${y} = offset_a${y} / 4u;
            let index_b${y} = offset_b${y} / 4u;
            let index_c${y} = offset_c${y} / 4u;
            let component_a${y} = offset_a${y} % 4u;
            let component_b${y} = offset_b${y} % 4u;
            let component_c${y} = offset_c${y} % 4u;
            ${h}[${y}] = ${g}(${c(b,k,$)});
          `};a===9?d=`
            var data = vec4<u32>(0);
            ${f("data",0,"u32")}
            ${f("data",1,"u32")}
            ${f("data",2,"u32")}
            ${f("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:d=`
            ${f("output_data[global_idx]",0)}
            ${f("output_data[global_idx]",1)}
            ${f("output_data[global_idx]",2)}
            ${f("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(l,n,o,s)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${d}
      }`},gd=e=>{let t=e[1].dims,r=e[2].dims,i=e[0].dims,a=e[1].dataType,s=!(O.areEqual(t,r)&&O.areEqual(r,i)),n=t,o=O.size(t);if(s){let d=Vt.calcShape(Vt.calcShape(t,r,!1),i,!1);if(!d)throw new Error("Can't perform where op on the given tensors");n=d,o=O.size(n)}let l=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:d=>md(d,e,n,s,a),getRunData:()=>({outputs:[{dims:n,dataType:a}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:l},...Z(i,t,r,n)]})}},Yf=e=>{e.compute(gd(e.inputs))}}),Jf,py=P(()=>{Sg(),yn(),Tg(),Ig(),Eg(),Cg(),zg(),Ng(),Dg(),Pg(),Ug(),qg(),Wg(),Lg(),Vg(),Gg(),Hg(),Fg(),jg(),Kg(),Zg(),Qg(),Xg(),Yg(),Jg(),_f(),ey(),ty(),ry(),iy(),ay(),gn(),ny(),xf(),sy(),oy(),uy(),$f(),ly(),vt(),_n(),dy(),Jf=new Map([["Abs",[Hp]],["Acos",[Fp]],["Acosh",[jp]],["Add",[Ic]],["ArgMax",[Wp,qa]],["ArgMin",[qp,qa]],["Asin",[Kp]],["Asinh",[Zp]],["Atan",[Qp]],["Atanh",[Xp]],["Attention",[Lp]],["AveragePool",[Af,Of]],["BatchNormalization",[Vp]],["BiasAdd",[Gp]],["BiasSplitGelu",[Tc]],["Cast",[Jp,Yp]],["Ceil",[tc]],["Clip",[ec]],["Concat",[Dc,Pc]],["Conv",[Fa,Ha]],["ConvTranspose",[Kc,jc]],["Cos",[rc]],["Cosh",[ic]],["CumSum",[Zc,Qc]],["DepthToSpace",[Xc,Yc]],["DequantizeLinear",[Uf,qf]],["Div",[Ec]],["Einsum",[Jc,ef]],["Elu",[ac,cr]],["Equal",[Cc]],["Erf",[nc]],["Exp",[sc]],["Expand",[tf]],["FastGelu",[rf]],["Floor",[oc]],["FusedConv",[Fa,Ha]],["Gather",[nf,af]],["GatherElements",[pf,df]],["GatherBlockQuantized",[uf,lf]],["GatherND",[sf,of]],["Gelu",[uc]],["Gemm",[ff,cf]],["GlobalAveragePool",[Rf,Bf]],["GlobalMaxPool",[Pf,Df]],["Greater",[Bc]],["GreaterOrEqual",[Nc]],["GridSample",[hf,mf]],["GroupQueryAttention",[kf]],["HardSigmoid",[gc,mc]],["InstanceNormalization",[Sf]],["LayerNormalization",[Tf]],["LeakyRelu",[lc,cr]],["Less",[Rc]],["LessOrEqual",[Mc]],["Log",[kc]],["MatMul",[If]],["MatMulNBits",[Ef,Cf]],["MaxPool",[Nf,Mf]],["Mul",[zc]],["MultiHeadAttention",[yf,gf]],["Neg",[pc]],["Not",[dc]],["Pad",[zf]],["Pow",[Oc]],["QuickGelu",[Sc,cr]],["Range",[Wf]],["Reciprocal",[cc]],["ReduceMin",[Np]],["ReduceMean",[zp]],["ReduceMax",[Rp]],["ReduceSum",[Dp]],["ReduceProd",[Mp]],["ReduceL1",[Op]],["ReduceL2",[Ap]],["ReduceLogSum",[Up]],["ReduceLogSumExp",[Bp]],["ReduceSumSquare",[Pp]],["Relu",[fc]],["Resize",[Gf,Hf]],["RotaryEmbedding",[vf]],["ScatterND",[Vf,Lf]],["Sigmoid",[hc]],["Sin",[yc]],["Sinh",[_c]],["Slice",[jf,Kf]],["SkipLayerNormalization",[Ff]],["Split",[bf,wf]],["Sqrt",[bc]],["Softmax",[Zf,Qf]],["Sub",[Ac]],["Tan",[wc]],["Tanh",[$c]],["ThresholdedRelu",[xc,cr]],["Tile",[Xf]],["Transpose",[_p,bp]],["Where",[Yf]]])}),eh,cy=P(()=>{Je(),lt(),ne(),eh=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,i,a){at(e.programInfo.name);let s=this.backend.device,n=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let d of t)o.push({binding:o.length,resource:{buffer:d.buffer}});for(let d of r)o.push({binding:o.length,resource:{buffer:d.buffer}});a&&o.push({binding:o.length,resource:a});let l=s.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let d={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:l,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(d)}n.setPipeline(e.computePipeline),n.setBindGroup(0,l),n.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Ye(e.programInfo.name)}dispose(){}build(e,t){at(e.name);let r=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(d=>{r.features.has(d.feature)&&i.push(`enable ${d.extension};`)});let a=yp(t,this.backend.device.limits),s=e.getShaderSource(a),n=`${i.join(`
`)}
${a.additionalImplementations}
${s}`,o=r.createShaderModule({code:n,label:e.name});le("verbose",()=>`[WebGPU] ${e.name} shader code: ${n}`);let l=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return Ye(e.name),{programInfo:e,computePipeline:l,uniformVariablesInfo:a.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,a=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=a&&r<=a&&i<=a)return[t,r,i];let s=t*r*i,n=Math.ceil(Math.sqrt(s));if(n>a){if(n=Math.ceil(Math.cbrt(s)),n>a)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[n,n,n]}else return[n,n,1]}}}),th={};Ht(th,{WebGpuBackend:()=>rh});var yd,_d,bd,rh,fy=P(()=>{Je(),J(),lt(),cp(),xg(),py(),cy(),yd=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let i=0;i<e.length;++i){let a=e[i].dataType;switch(t[i]){case"none":{r.push("");break}case"type":{r.push(`${a}`);break}case"rank":{let s=e[i].dims.length;r.push(`${a};${s}`);break}case"dims":{let s=e[i].dims.join(",");r.push(`${a};${s}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return r.join("|")},_d=(e,t,r)=>{let i=e.name;return e.shaderCache?.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+r+`:${yd(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,i},bd=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},rh=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},a=s=>t.features.has(s)&&r.push(s)&&!0;a("chromium-experimental-timestamp-query-inside-passes")||a("timestamp-query"),a("shader-f16"),a("subgroups"),this.device=await t.requestDevice(i),this.adapterInfo=new bd(t.info||await t.requestAdapterInfo()),this.gpuDataManager=mp(this),this.programManager=new eh(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,cn(e.logLevel,!!e.debug),this.device.onuncapturederror=s=>{s.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${s.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;at(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let a=r[i],s=a.kernelId,n=this.kernels.get(s),o=n.kernelType,l=n.kernelName,d=a.programName,c=a.inputTensorViews,f=a.outputTensorViews,h=t[i*2],y=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=h);let g=Number(h-this.queryTimeBase),b=Number(y-this.queryTimeBase);if(!Number.isSafeInteger(g)||!Number.isSafeInteger(b))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:c.map(k=>({dims:k.dims,dataType:ut(k.dataType)})),outputsMetadata:f.map(k=>({dims:k.dims,dataType:ut(k.dataType)})),kernelId:s,kernelType:o,kernelName:l,programName:d,startTime:g,endTime:b});else{let k="";c.forEach((w,S)=>{k+=`input[${S}]: [${w.dims}] | ${ut(w.dataType)}, `});let $="";f.forEach((w,S)=>{$+=`output[${S}]: [${w.dims}] | ${ut(w.dataType)}, `}),console.log(`[profiling] kernel "${s}|${o}|${l}|${d}" ${k}${$}execution time: ${b-g} ns`)}Zr("GPU",`${d}::${h}::${y}`)}e.unmap(),this.pendingQueries.delete(e)}),Ye()}run(e,t,r,i,a,s){at(e.name);let n=[];for(let w=0;w<t.length;++w){let S=t[w].data;if(S===0)continue;let x=this.gpuDataManager.get(S);if(!x)throw new Error(`no GPU data for input: ${S}`);n.push(x)}let{outputs:o,dispatchGroup:l,programUniforms:d}=e.getRunData(t),c=r.length===0?o.map((w,S)=>S):r;if(c.length!==o.length)throw new Error(`Output size ${c.length} must be equal to ${o.length}.`);let f=[],h=[];for(let w=0;w<o.length;++w){if(!Number.isInteger(c[w])||c[w]<-3||c[w]>=s)throw new Error(`Invalid output index: ${c[w]}`);if(c[w]===-3)continue;let S=c[w]===-1,x=c[w]===-2,T=S||x?a(o[w].dataType,o[w].dims):i(c[w],o[w].dataType,o[w].dims);if(f.push(T),T.data===0)continue;let C=this.gpuDataManager.get(T.data);if(!C)throw new Error(`no GPU data for output: ${T.data}`);if(S&&this.temporaryData.push(C),x){let E=this.kernelPersistentData.get(this.currentKernelId);E||(E=[],this.kernelPersistentData.set(this.currentKernelId,E)),E.push(C)}h.push(C)}if(n.length!==t.length||h.length!==f.length){if(h.length===0)return Ye(e.name),f;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let y;if(d){let w=0,S=[];d.forEach(E=>{let z=typeof E.data=="number"?[E.data]:E.data;if(z.length===0)return;let M=E.type===10?2:4,U,Q;E.type===10?(Q=z.length>4?16:z.length>2?8:z.length*M,U=z.length>4?16:M*z.length):(Q=z.length<=2?z.length*M:16,U=16),w=Math.ceil(w/Q)*Q,S.push(w);let F=E.type===10?8:4;w+=z.length>4?Math.ceil(z.length/F)*U:z.length*M});let x=16;w=Math.ceil(w/x)*x;let T=new ArrayBuffer(w);d.forEach((E,z)=>{let M=S[z],U=typeof E.data=="number"?[E.data]:E.data;if(E.type===6)new Int32Array(T,M,U.length).set(U);else if(E.type===12)new Uint32Array(T,M,U.length).set(U);else if(E.type===10)new Uint16Array(T,M,U.length).set(U);else if(E.type===1)new Float32Array(T,M,U.length).set(U);else throw new Error(`Unsupported uniform type: ${ut(E.type)}`)});let C=this.gpuDataManager.create(w,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(C.buffer,0,T,0,w),this.gpuDataManager.release(C.id),y={offset:0,size:w,buffer:C.buffer}}let g=this.programManager.normalizeDispatchGroupSize(l),b=g[1]===1&&g[2]===1,k=_d(e,t,b),$=this.programManager.getArtifact(k);if($||($=this.programManager.build(e,g),this.programManager.setArtifact(k,$),le("info",()=>`[artifact] key: ${k}, programName: ${e.name}`)),d&&$.uniformVariablesInfo){if(d.length!==$.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${$.uniformVariablesInfo.length}, got ${d.length} in program "${$.programInfo.name}".`);for(let w=0;w<d.length;w++){let S=d[w],x=S.type,T=typeof S.data=="number"?1:S.data.length,[C,E]=$.uniformVariablesInfo[w];if(x!==C||T!==E)throw new Error(`Uniform variable ${w} mismatch: expect type ${C} with size ${E}, got type ${x} with size ${T} in program "${$.programInfo.name}".`)}}if(le("info",()=>`[ProgramManager] run "${e.name}" (key=${k}) with ${g[0]}x${g[1]}x${g[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let w={kernelId:this.currentKernelId,programName:$.programInfo.name,inputTensorViews:t,outputTensorViews:f};this.pendingKernels.push(w),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(w)}return this.programManager.run($,n,h,g,y),Ye(e.name),f}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,i){let a=Jf.get(e);if(!a)throw new Error(`kernel not implemented: ${e}`);let s={kernelType:e,kernelName:i,kernelEntry:a[0],attributes:[a[1],r]};this.kernels.set(t,s)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let a=i.kernelType,s=i.kernelName,n=i.kernelEntry,o=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${a}] ${s}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),le("info",()=>`[WebGPU] Start to run kernel "[${a}] ${s}"...`);let l=this.env.debug;this.temporaryData=[];try{return l&&this.device.pushErrorScope("validation"),n(t,o[1]),0}catch(d){return r.push(Promise.resolve(`[WebGPU] Kernel "[${a}] ${s}" failed. ${d}`)),1}finally{l&&r.push(this.device.popErrorScope().then(d=>d?`GPU validation error for kernel "[${a}] ${s}": ${d.message}`:null));for(let d of this.temporaryData)this.gpuDataManager.release(d.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,i){let a=this.sessionExternalDataMapping.get(e);a||(a=new Map,this.sessionExternalDataMapping.set(e,a));let s=a.get(t),n=this.gpuDataManager.registerExternalBuffer(r,i,s);return a.set(t,[n,r]),n}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let i=await Da(this,e,t);return fn(i.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){le("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){le("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){le("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let i=0;i<r;i++){let a=this.getComputePassEncoder(),s=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),a.setPipeline(s.computePipeline),a.setBindGroup(0,s.bindGroup),a.dispatchWorkgroups(...s.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),ih={};Ht(ih,{init:()=>ah});var Wr,wd,ah,hy=P(()=>{J(),lt(),ae(),vg(),Wr=class nh{constructor(t,r,i,a){this.module=t,this.dataType=r,this.data=i,this.dims=a}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(O.size(t)!==O.size(this.dims))throw new Error("Invalid new shape");return new nh(this.module,this.dataType,this.data,t)}},wd=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let i=e.PTR_SIZE,a=r/e.PTR_SIZE,s=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*a++,s));let n=Number(e.getValue(i*a++,s));this.outputCount=Number(e.getValue(i*a++,s)),this.customDataOffset=Number(e.getValue(i*a++,"*")),this.customDataSize=Number(e.getValue(i*a++,s));let o=[];for(let l=0;l<n;l++){let d=Number(e.getValue(i*a++,s)),c=Number(e.getValue(i*a++,"*")),f=Number(e.getValue(i*a++,s)),h=[];for(let y=0;y<f;y++)h.push(Number(e.getValue(i*a++,s)));o.push(new Wr(e,d,c,h))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(n=>typeof n=="number"?this.inputs[n]:n)??this.inputs,i=t?.outputs??[],a=(n,o,l)=>new Wr(this.module,o,this.output(n,l),l),s=(n,o)=>{let l=Ot(n,o);if(!l)throw new Error(`Unsupported data type: ${n}`);let d=l>0?this.backend.gpuDataManager.create(l).id:0;return new Wr(this.module,n,d,o)};return this.backend.run(e,r,i,a,s,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let i=this.module.PTR_SIZE,a=i===4?"i32":"i64",s=this.module.stackAlloc((1+t.length)*i);this.module.setValue(s,t.length,a);for(let n=0;n<t.length;n++)this.module.setValue(s+i*(n+1),t[n],a);return this.module._JsepOutput(this.opKernelContext,e,s)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(r)}}},ah=async(e,t,r,i)=>{let a=t.jsepInit;if(!a)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let s=(fy(),yr(th)).WebGpuBackend,n=new s;await n.initialize(r,i),a("webgpu",[n,o=>n.alloc(Number(o)),o=>n.free(o),(o,l,d,c=!1)=>{if(c)le("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(l)}, size=${Number(d)}`),n.memcpy(Number(o),Number(l));else{le("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(l)}, size=${Number(d)}`);let f=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));n.upload(Number(l),f)}},async(o,l,d)=>{le("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${l}, size=${d}`),await n.download(Number(o),()=>t.HEAPU8.subarray(Number(l)>>>0,Number(l+d)>>>0))},(o,l,d)=>n.createKernel(o,Number(l),d,t.UTF8ToString(t._JsepGetNodeName(Number(l)))),o=>n.releaseKernel(o),(o,l,d,c)=>{le("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${l}`);let f=new wd(t,n,Number(l));return n.computeKernel(Number(o),f,c)},()=>n.captureBegin(),()=>n.captureEnd(),()=>n.replay()])}else{let s=new hp(r);a("webnn",[s,()=>s.reserveTensorId(),n=>s.releaseTensorId(n),async(n,o,l,d,c)=>s.ensureTensor(n,o,l,d,c),(n,o)=>{s.uploadTensor(n,o)},async(n,o)=>s.downloadTensor(n,o)])}}}),$d,kn,Sn,yt,vd,Sa,ri,Tn,In,Ta,En,Cn,zn,sh=P(()=>{bg(),wg(),J(),Nt(),un(),up(),$d=(e,t)=>{ge()._OrtInit(e,t)!==0&&fe("Can't initialize onnxruntime.")},kn=async e=>{$d(e.wasm.numThreads,Xr(e.logLevel))},Sn=async(e,t)=>{ge().asyncInit?.();{let r=(hy(),yr(ih)).init;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");let i=e.webgpu.adapter;if(i){if(typeof i.limits!="object"||typeof i.features!="object"||typeof i.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=e.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let s=e.webgpu.forceFallbackAdapter;if(s!==void 0&&typeof s!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${s}"`);if(i=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:s}),!i)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}await r("webgpu",ge(),e,i)}if(t==="webnn"){if(typeof navigator>"u"||!navigator.ml)throw new Error("WebNN is not supported in current environment");await r("webnn",ge(),e)}}},yt=new Map,vd=e=>{let t=ge(),r=t.stackSave();try{let i=t.PTR_SIZE,a=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,a,a+i)!==0&&fe("Can't get session input/output count.");let s=i===4?"i32":"i64";return[Number(t.getValue(a,s)),Number(t.getValue(a+i,s))]}finally{t.stackRestore(r)}},Sa=(e,t)=>{let r=ge(),i=r.stackSave(),a=0;try{let s=r.PTR_SIZE,n=r.stackAlloc(2*s);r._OrtGetInputOutputMetadata(e,t,n,n+s)!==0&&fe("Can't get session input/output metadata.");let o=Number(r.getValue(n,"*"));a=Number(r.getValue(n+s,"*"));let l=r.HEAP32[a/4];if(l===0)return[o,0];let d=r.HEAPU32[a/4+1],c=[];for(let f=0;f<d;f++){let h=Number(r.getValue(a+8+f*s,"*"));c.push(h!==0?r.UTF8ToString(h):Number(r.getValue(a+8+(f+d)*s,"*")))}return[o,l,c]}finally{r.stackRestore(i),a!==0&&r._OrtFree(a)}},ri=e=>{let t=ge(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Tn=async(e,t)=>{let r,i,a=ge();Array.isArray(e)?[r,i]=e:e.buffer===a.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=ri(e);let s=0,n=0,o=0,l=[],d=[],c=[];try{if([n,l]=await op(t),t?.externalData&&a.mountExternalData){let x=[];for(let T of t.externalData){let C=typeof T=="string"?T:T.path;x.push(pn(typeof T=="string"?T:T.data).then(E=>{a.mountExternalData(C,E)}))}await Promise.all(x)}for(let x of t?.executionProviders??[])if((typeof x=="string"?x:x.name)==="webnn"){if(a.shouldTransferToMLTensor=!1,typeof x!="string"){let T=x,C=T?.context,E=T?.gpuDevice,z=T?.deviceType,M=T?.powerPreference;C?a.currentContext=C:E?a.currentContext=await a.webnnCreateMLContext(E):a.currentContext=await a.webnnCreateMLContext({deviceType:z,powerPreference:M})}else a.currentContext=await a.webnnCreateMLContext();break}s=await a._OrtCreateSession(r,i,n),a.webgpuOnCreateSession?.(s),s===0&&fe("Can't create a session."),a.jsepOnCreateSession?.(),a.currentContext&&(a.webnnRegisterMLContext(s,a.currentContext),a.currentContext=void 0,a.shouldTransferToMLTensor=!0);let[f,h]=vd(s),y=!!t?.enableGraphCapture,g=[],b=[],k=[],$=[],w=[];for(let x=0;x<f;x++){let[T,C,E]=Sa(s,x);T===0&&fe("Can't get an input name."),d.push(T);let z=a.UTF8ToString(T);g.push(z),k.push(C===0?{name:z,isTensor:!1}:{name:z,isTensor:!0,type:ut(C),shape:E})}for(let x=0;x<h;x++){let[T,C,E]=Sa(s,x+f);T===0&&fe("Can't get an output name."),c.push(T);let z=a.UTF8ToString(T);b.push(z),$.push(C===0?{name:z,isTensor:!1}:{name:z,isTensor:!0,type:ut(C),shape:E});{if(y&&t?.preferredOutputLocation===void 0){w.push("gpu-buffer");continue}let M=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[z]??"cpu",U=a.webnnIsGraphOutput;if(M==="cpu"&&U&&U(s,z)){w.push("ml-tensor-cpu-output");continue}if(M!=="cpu"&&M!=="cpu-pinned"&&M!=="gpu-buffer"&&M!=="ml-tensor")throw new Error(`Not supported preferred output location: ${M}.`);if(y&&M!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${M}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);w.push(M)}}let S=null;return w.some(x=>x==="gpu-buffer"||x==="ml-tensor"||x==="ml-tensor-cpu-output")&&(o=a._OrtCreateBinding(s),o===0&&fe("Can't create IO binding."),S={handle:o,outputPreferredLocations:w,outputPreferredLocationsEncoded:w.map(x=>x==="ml-tensor-cpu-output"?"ml-tensor":x).map(x=>Na(x))}),yt.set(s,[s,d,c,S,y,!1]),[s,g,b,k,$]}catch(f){throw d.forEach(h=>a._OrtFree(h)),c.forEach(h=>a._OrtFree(h)),o!==0&&a._OrtReleaseBinding(o)!==0&&fe("Can't release IO binding."),s!==0&&a._OrtReleaseSession(s)!==0&&fe("Can't release session."),f}finally{a._free(r),n!==0&&a._OrtReleaseSessionOptions(n)!==0&&fe("Can't release session options."),l.forEach(f=>a._free(f)),a.unmountExternalData?.()}},In=e=>{let t=ge(),r=yt.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,a,s,n,o]=r;n&&(o&&t._OrtClearBoundOutputs(n.handle)!==0&&fe("Can't clear bound outputs."),t._OrtReleaseBinding(n.handle)!==0&&fe("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),a.forEach(l=>t._OrtFree(l)),s.forEach(l=>t._OrtFree(l)),t._OrtReleaseSession(i)!==0&&fe("Can't release session."),yt.delete(e)},Ta=async(e,t,r,i,a,s,n=!1)=>{if(!e){t.push(0);return}let o=ge(),l=o.PTR_SIZE,d=e[0],c=e[1],f=e[3],h=f,y,g;if(d==="string"&&(f==="gpu-buffer"||f==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(n&&f!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${s} when enableGraphCapture is true.`);if(f==="gpu-buffer"){let $=e[2].gpuBuffer;g=Ot(zt(d),c);{let w=o.jsepRegisterBuffer;if(!w)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');y=w(i,s,$,g)}}else if(f==="ml-tensor"){let $=e[2].mlTensor;g=Ot(zt(d),c);let w=o.webnnRegisterMLTensor;if(!w)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');y=w(i,$,zt(d),c)}else{let $=e[2];if(Array.isArray($)){g=l*$.length,y=o._malloc(g),r.push(y);for(let w=0;w<$.length;w++){if(typeof $[w]!="string")throw new TypeError(`tensor data at index ${w} is not a string`);o.setValue(y+w*l,Xe($[w],r),"*")}}else{let w=o.webnnIsGraphInput,S=o.webnnIsGraphOutput;if(d!=="string"&&w&&S){let x=o.UTF8ToString(a);if(w(i,x)||S(i,x)){let T=zt(d);g=Ot(T,c),h="ml-tensor";let C=o.webnnCreateTemporaryTensor,E=o.webnnUploadTensor;if(!C||!E)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let z=await C(i,T,c);E(z,new Uint8Array($.buffer,$.byteOffset,$.byteLength)),y=z}else g=$.byteLength,y=o._malloc(g),r.push(y),o.HEAPU8.set(new Uint8Array($.buffer,$.byteOffset,g),y)}else g=$.byteLength,y=o._malloc(g),r.push(y),o.HEAPU8.set(new Uint8Array($.buffer,$.byteOffset,g),y)}}let b=o.stackSave(),k=o.stackAlloc(4*c.length);try{c.forEach((w,S)=>o.setValue(k+S*l,w,l===4?"i32":"i64"));let $=o._OrtCreateTensor(zt(d),y,g,k,c.length,Na(h));$===0&&fe(`Can't create tensor for input/output. session=${i}, index=${s}.`),t.push($)}finally{o.stackRestore(b)}},En=async(e,t,r,i,a,s)=>{let n=ge(),o=n.PTR_SIZE,l=yt.get(e);if(!l)throw new Error(`cannot run inference. invalid session id: ${e}`);let d=l[0],c=l[1],f=l[2],h=l[3],y=l[4],g=l[5],b=t.length,k=i.length,$=0,w=[],S=[],x=[],T=[],C=n.stackSave(),E=n.stackAlloc(b*o),z=n.stackAlloc(b*o),M=n.stackAlloc(k*o),U=n.stackAlloc(k*o);try{[$,w]=sp(s);for(let q=0;q<b;q++)await Ta(r[q],S,T,e,c[t[q]],t[q],y);for(let q=0;q<k;q++)await Ta(a[q],x,T,e,f[i[q]],b+i[q],y);for(let q=0;q<b;q++)n.setValue(E+q*o,S[q],"*"),n.setValue(z+q*o,c[t[q]],"*");for(let q=0;q<k;q++)n.setValue(M+q*o,x[q],"*"),n.setValue(U+q*o,f[i[q]],"*");if(h&&!g){let{handle:q,outputPreferredLocations:re,outputPreferredLocationsEncoded:X}=h;if(c.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${c.length}).`);for(let V=0;V<b;V++){let oe=t[V];await n._OrtBindInput(q,c[oe],S[V])!==0&&fe(`Can't bind input[${V}] for session=${e}.`)}for(let V=0;V<k;V++){let oe=i[V];a[V]?.[3]?n._OrtBindOutput(q,f[oe],x[V],0)!==0&&fe(`Can't bind pre-allocated output[${V}] for session=${e}.`):n._OrtBindOutput(q,f[oe],0,X[oe])!==0&&fe(`Can't bind output[${V}] to ${re[V]} for session=${e}.`)}yt.set(e,[d,c,f,h,y,!0])}n.jsepOnRunStart?.(d),n.webnnOnRunStart?.(d);let Q;h?Q=await n._OrtRunWithBinding(d,h.handle,k,M,$):Q=await n._OrtRun(d,z,E,b,U,k,M,$),Q!==0&&fe("failed to call OrtRun().");let F=[],ee=[];for(let q=0;q<k;q++){let re=Number(n.getValue(M+q*o,"*"));if(re===x[q]){F.push(a[q]);continue}let X=n.stackSave(),V=n.stackAlloc(4*o),oe=!1,j,ue=0;try{n._OrtGetTensorData(re,V,V+o,V+2*o,V+3*o)!==0&&fe(`Can't access output tensor data on index ${q}.`);let N=o===4?"i32":"i64",W=Number(n.getValue(V,N));ue=n.getValue(V+o,"*");let te=n.getValue(V+o*2,"*"),A=Number(n.getValue(V+o*3,N)),ie=[];for(let ve=0;ve<A;ve++)ie.push(Number(n.getValue(te+ve*o,N)));n._OrtFree(te)!==0&&fe("Can't free memory for tensor dims.");let Ce=ie.reduce((ve,ye)=>ve*ye,1);j=ut(W);let qe=h?.outputPreferredLocations[i[q]];if(j==="string"){if(qe==="gpu-buffer"||qe==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let ve=[];for(let ye=0;ye<Ce;ye++){let $e=n.getValue(ue+ye*o,"*"),br=n.getValue(ue+(ye+1)*o,"*"),jt=ye===Ce-1?void 0:br-$e;ve.push(n.UTF8ToString($e,jt))}F.push([j,ie,ve,"cpu"])}else if(qe==="gpu-buffer"&&Ce>0){let ve=n.jsepGetBuffer;if(!ve)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let ye=ve(ue),$e=Ot(W,Ce);if($e===void 0||!ln(j))throw new Error(`Unsupported data type: ${j}`);oe=!0,F.push([j,ie,{gpuBuffer:ye,download:n.jsepCreateDownloader(ye,$e,j),dispose:()=>{n._OrtReleaseTensor(re)!==0&&fe("Can't release tensor.")}},"gpu-buffer"])}else if(qe==="ml-tensor"&&Ce>0){let ve=n.webnnEnsureTensor,ye=n.webnnIsGraphInputOutputTypeSupported;if(!ve||!ye)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Ot(W,Ce)===void 0||!dn(j))throw new Error(`Unsupported data type: ${j}`);if(!ye(e,j,!1))throw new Error(`preferredLocation "ml-tensor" for ${j} output is not supported by current WebNN Context.`);let $e=await ve(e,ue,W,ie,!1);oe=!0,F.push([j,ie,{mlTensor:$e,download:n.webnnCreateMLTensorDownloader(ue,j),dispose:()=>{n.webnnReleaseTensorId(ue),n._OrtReleaseTensor(re)}},"ml-tensor"])}else if(qe==="ml-tensor-cpu-output"&&Ce>0){let ve=n.webnnCreateMLTensorDownloader(ue,j)(),ye=F.length;oe=!0,ee.push((async()=>{let $e=[ye,await ve];return n.webnnReleaseTensorId(ue),n._OrtReleaseTensor(re),$e})()),F.push([j,ie,[],"cpu"])}else{let ve=ai(j),ye=new ve(Ce);new Uint8Array(ye.buffer,ye.byteOffset,ye.byteLength).set(n.HEAPU8.subarray(ue,ue+ye.byteLength)),F.push([j,ie,ye,"cpu"])}}finally{n.stackRestore(X),j==="string"&&ue&&n._free(ue),oe||n._OrtReleaseTensor(re)}}h&&!y&&(n._OrtClearBoundOutputs(h.handle)!==0&&fe("Can't clear bound outputs."),yt.set(e,[d,c,f,h,y,!1]));for(let[q,re]of await Promise.all(ee))F[q][2]=re;return F}finally{n.webnnOnRunEnd?.(d),n.stackRestore(C),S.forEach(Q=>n._OrtReleaseTensor(Q)),x.forEach(Q=>n._OrtReleaseTensor(Q)),T.forEach(Q=>n._free(Q)),$!==0&&n._OrtReleaseRunOptions($),w.forEach(Q=>n._free(Q))}},Cn=e=>{let t=ge(),r=yt.get(e);if(!r)throw new Error("invalid session id");let i=r[0],a=t._OrtEndProfiling(i);a===0&&fe("Can't get an profile file name."),t._OrtFree(a)},zn=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),_t,Le,Ut,ur,lr,Lr,Ia,Vr,Tt,It,xd,oh,uh,lh,dh,ph,ch,fh,hh=P(()=>{Je(),sh(),Nt(),sn(),_t=()=>!!he.wasm.proxy&&typeof document<"u",Ut=!1,ur=!1,lr=!1,Vr=new Map,Tt=(e,t)=>{let r=Vr.get(e);r?r.push(t):Vr.set(e,[t])},It=()=>{if(Ut||!ur||lr||!Le)throw new Error("worker not ready")},xd=e=>{switch(e.data.type){case"init-wasm":Ut=!1,e.data.err?(lr=!0,Ia[1](e.data.err)):(ur=!0,Ia[0]()),Lr&&(URL.revokeObjectURL(Lr),Lr=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Vr.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},oh=async()=>{if(!ur){if(Ut)throw new Error("multiple calls to 'initWasm()' detected.");if(lr)throw new Error("previous call to 'initWasm()' failed.");if(Ut=!0,_t())return new Promise((e,t)=>{Le?.terminate(),ap().then(([r,i])=>{try{Le=i,Le.onerror=s=>t(s),Le.onmessage=xd,Ia=[e,t];let a={type:"init-wasm",in:he};!a.in.wasm.wasmPaths&&(r||Ra)&&(a.in.wasm.wasmPaths={wasm:new URL(""+new URL("ort-wasm-simd-threaded.jsep-CLPRrI3A.wasm",import.meta.url).href,import.meta.url).href}),Le.postMessage(a),Lr=r}catch(a){t(a)}},t)});try{await on(he.wasm),await kn(he),ur=!0}catch(e){throw lr=!0,e}finally{Ut=!1}}},uh=async e=>{if(_t())return It(),new Promise((t,r)=>{Tt("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:he}};Le.postMessage(i)});await Sn(he,e)},lh=async e=>_t()?(It(),new Promise((t,r)=>{Tt("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};Le.postMessage(i,[e.buffer])})):ri(e),dh=async(e,t)=>{if(_t()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return It(),new Promise((r,i)=>{Tt("create",[r,i]);let a={type:"create",in:{model:e,options:{...t}}},s=[];e instanceof Uint8Array&&s.push(e.buffer),Le.postMessage(a,s)})}else return Tn(e,t)},ph=async e=>{if(_t())return It(),new Promise((t,r)=>{Tt("release",[t,r]);let i={type:"release",in:e};Le.postMessage(i)});In(e)},ch=async(e,t,r,i,a,s)=>{if(_t()){if(r.some(n=>n[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(a.some(n=>n))throw new Error("pre-allocated output tensor is not supported for proxy.");return It(),new Promise((n,o)=>{Tt("run",[n,o]);let l=r,d={type:"run",in:{sessionId:e,inputIndices:t,inputs:l,outputIndices:i,options:s}};Le.postMessage(d,zn(l))})}else return En(e,t,r,i,a,s)},fh=async e=>{if(_t())return It(),new Promise((t,r)=>{Tt("end-profiling",[t,r]);let i={type:"end-profiling",in:e};Le.postMessage(i)});Cn(e)}}),Ea,kd,mh,my=P(()=>{Je(),hh(),J(),nn(),up(),Ea=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},kd=e=>{switch(e[3]){case"cpu":return new Be(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!ln(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:a}=e[2];return Be.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:a})}case"ml-tensor":{let t=e[0];if(!dn(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:a}=e[2];return Be.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:a})}default:throw new Error(`invalid data location: ${e[3]}`)}},mh=class{async fetchModelAndCopyToWasmMemory(e){return lh(await pn(e))}async loadModel(e,t){at();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await dh(r,t),Ye()}async dispose(){return ph(this.sessionId)}async run(e,t,r){at();let i=[],a=[];Object.entries(e).forEach(f=>{let h=f[0],y=f[1],g=this.inputNames.indexOf(h);if(g===-1)throw new Error(`invalid input '${h}'`);i.push(y),a.push(g)});let s=[],n=[];Object.entries(t).forEach(f=>{let h=f[0],y=f[1],g=this.outputNames.indexOf(h);if(g===-1)throw new Error(`invalid output '${h}'`);s.push(y),n.push(g)});let o=i.map((f,h)=>Ea(f,()=>`input "${this.inputNames[a[h]]}"`)),l=s.map((f,h)=>f?Ea(f,()=>`output "${this.outputNames[n[h]]}"`):null),d=await ch(this.sessionId,a,o,n,l,r),c={};for(let f=0;f<d.length;f++)c[this.outputNames[n[f]]]=s[f]??kd(d[f]);return Ye(),c}startProfiling(){}endProfiling(){fh(this.sessionId)}}}),gh={};Ht(gh,{OnnxruntimeWebAssemblyBackend:()=>Za,initializeFlags:()=>Ka,wasmBackend:()=>yh});var Ka,Za,yh,gy=P(()=>{Je(),hh(),my(),Ka=()=>{(typeof he.wasm.initTimeout!="number"||he.wasm.initTimeout<0)&&(he.wasm.initTimeout=0);let e=he.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),he.wasm.simd=!1),typeof he.wasm.proxy!="boolean"&&(he.wasm.proxy=!1),typeof he.wasm.trace!="boolean"&&(he.wasm.trace=!1),typeof he.wasm.numThreads!="number"||!Number.isInteger(he.wasm.numThreads)||he.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)he.wasm.numThreads=1;else{let t=typeof navigator>"u"?tg("node:os").cpus().length:navigator.hardwareConcurrency;he.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Za=class{async init(e){Ka(),await oh(),await uh(e)}async createInferenceSessionHandler(e,t){let r=new mh;return await r.loadModel(e,t),r}},yh=new Za});Je();Je();Je();var yy="1.22.0";{let e=(gy(),yr(gh)).wasmBackend;qt("webgpu",e,5),qt("webnn",e,5),qt("cpu",e,10),qt("wasm",e,10)}Object.defineProperty(he.versions,"web",{value:yy,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */he.wasm.wasmPaths="./";he.allowLocalModels=!0;he.allowRemoteModels=!1;he.useBrowserCache=!1;const Ee=new URLSearchParams(location.search),ni=(e,t=!1)=>e==null?t:/^(1|true|on|yes)$/i.test(String(e)),_h=(...e)=>{for(const t of e)if(t&&Ee.has(t))return Ee.get(t);return null},On=(e,t)=>{const r=_h(...e);return r??t},si=(e,t)=>{const r=_h(...e);return r!=null?ni(r,t):t},Ft=(e,t,r)=>{for(const i of e)if(Ee.has(i)){const a=parseFloat(Ee.get(i));if(!Number.isNaN(a))return a}if(r&&Ee.has(r)){const i=parseFloat(Ee.get(r));if(!Number.isNaN(i))return i}return t},oi=(e,t,r)=>{for(const i of e)if(Ee.has(i)){const a=parseInt(Ee.get(i),10);if(!Number.isNaN(a))return a}if(r&&Ee.has(r)){const i=parseInt(Ee.get(r),10);if(!Number.isNaN(i))return i}return t},Ca=Ee.get("wsPort")||"62309",Qa=si(["binary"],!1);let Xa=si(["Objecttrackingenabled"],!0),Ya=si(["Posetrackingenabled","pose"],!0),bh=On(["Obecttrackingmodel"],"yolo11n"),wh=On(["Posemodel"],"yolo11n-pose");const Gr=Ee.get("model"),_y=["Poseenabled","pose","Objecttrackingenabled","detect"].some(e=>Ee.has(e));Gr&&!_y&&(/pose/i.test(Gr)?(Ya=!0,Xa=!1,wh=Gr):(Xa=!0,Ya=!1,bh=Gr));const Ja=Ft(["Detscoret"],.4,"Scoret"),en=Ft(["Detiout"],.45,"Iout"),Lt=oi(["Dettopk"],100,"Topk"),by=Ft(["Posescoret"],.35,"Scoret"),wy=Ft(["Poseiout"],.45,"Iout"),Sd=oi(["Posetopk"],50,"Topk"),$y=Ft(["Detrkiou"],.5,"Trkiou"),vy=oi(["Detrkttl"],2,"Trkttl"),xy=Ft(["Posetrkiou"],.5,"Trkiou"),ky=oi(["Posetrkttl"],2,"Trkttl"),Td=On(["webcamLabel"],null),$h=si(["flipHorizontal"],!0),Ne=640,Re=640;let ii=null,Ae=null,vh=0,Pe=null,Qe=null,Ge=null,Id=null,Ed=null,Cd=null,Et=null,jr=!1;const Sy=new Be("int32",new Int32Array([Lt])),Ty=new Be("float32",new Float32Array([en])),Iy=new Be("float32",new Float32Array([Ja])),xh=3*Re*Ne,bt=new Float32Array(xh),kh=new Be("float32",bt,[1,3,Re,Ne]),zd=document.getElementById("status")||(()=>{const e=document.createElement("div");return e.id="status",e.style.cssText="position:fixed;left:12px;bottom:12px;padding:6px 8px;background:#111;color:#eee;font:12px/1.3 monospace;z-index:999999;border:1px solid #333;border-radius:6px;",document.body.appendChild(e),e})();function wt(e){zd&&(zd.textContent=e||"")}function Ey(){let e=document.getElementById("video");return e||(e=document.createElement("video"),e.id="video",e.autoplay=!0,e.playsInline=!0,e.muted=!0,document.body.appendChild(e)),e.style.cssText=["position:fixed","inset:0","width:100vw","height:100vh","object-fit:cover","z-index:1","background:#000","pointer-events:none",`transform:${$h?"scaleX(-1)":"none"}`,"transform-origin:center center"].join(";"),e}const An=document.createElement("canvas");An.width=Ne;An.height=Re;const Cy=An.getContext("2d",{willReadFrequently:!0}),zy=ni(Ee.get("debug")),Oy=ni(Ee.get("flipY")),Ay=ni(Ee.get("swapRB")),tn=(()=>{if(!zy||typeof document>"u")return null;const e=document.createElement("canvas");return e.width=Ne,e.height=Re,e.style.cssText="position:fixed;right:12px;bottom:12px;border:1px solid #444;image-rendering:pixelated;z-index:99999;background:#000;",document.body.appendChild(e),e.getContext("2d")})();function By(e,t=Re,r=Ne){if(!tn)return;const i=r*t,a=new Uint8ClampedArray(4*i);for(let s=0;s<t;s++){const n=Oy?t-1-s:s;for(let o=0;o<r;o++){const l=n*r+o,d=(s*r+o)*4;let c=e[0*i+l],f=e[1*i+l],h=e[2*i+l];if(Ay){const y=c;c=h,h=y}a[d+0]=c,a[d+1]=f,a[d+2]=h,a[d+3]=255}}tn.putImageData(new ImageData(a,r,t),0,0)}class Sh{constructor(t=.5,r=1){this.iouMatch=t,this.ttl=r,this.nextId=1,this.tracks=new Map}update(t){const r=[...this.tracks.keys()];for(const n of r)this.tracks.get(n).miss++;const i=[];for(let n=0;n<t.length;n++)for(const o of r){const l=this._iou(this.tracks.get(o).box,t[n].box);i.push([l,o,n])}i.sort((n,o)=>o[0]-n[0]);const a=new Set,s=new Set;for(const[n,o,l]of i){if(n<this.iouMatch)break;if(a.has(o)||s.has(l))continue;const d=this.tracks.get(o),c=t[l];d.box=c.box,d.label=c.label,d.score=c.score,d.keypoints=c.keypoints,d.hits++,d.miss=0,a.add(o),s.add(l)}for(let n=0;n<t.length;n++){if(s.has(n))continue;const o=t[n],l=this.nextId++;this.tracks.set(l,{box:o.box,label:o.label,score:o.score,keypoints:o.keypoints,age:0,hits:1,miss:0})}for(const n of[...this.tracks.keys()]){const o=this.tracks.get(n);o.age++,o.miss>this.ttl&&this.tracks.delete(n)}return[...this.tracks.entries()].filter(([n,o])=>o.miss===0).map(([n,o])=>({id:n,box:o.box,label:o.label,score:o.score,keypoints:o.keypoints}))}_iou(t,r){const[i,a,s,n]=t,[o,l,d,c]=r,f=i+s,h=a+n,y=o+d,g=l+c,b=Math.max(i,o),k=Math.max(a,l),$=Math.min(f,y),w=Math.min(h,g),S=Math.max(0,$-b),x=Math.max(0,w-k),T=S*x,C=s*n+d*c-T+1e-9;return T/C}}const Th=new Sh($y,vy),Ih=new Sh(xy,ky);function Ry(e){if(e.byteLength<16)return null;const t=new DataView(e),r=t.getUint8(0),i=t.getUint8(1),a=t.getUint8(2),s=t.getUint16(4,!0),n=t.getUint16(6,!0),o=t.getUint32(8,!0),l=t.getUint32(12,!0);if(r!==10||i!==1||a!==1)return null;const d=new Uint8Array(e,16);return{H:s,W:n,seq:o,td:l,payload:d}}function Ny(e){const t=e.payload;for(let r=0;r<xh;r++)bt[r]=t[r]*(1/255);return tn&&By(t,Re,Ne),kh}function My(e,t=!1){const r=e.data,i=e.width,a=e.height,s=i*a;if(t)for(let n=0;n<a;n++)for(let o=0;o<i;o++){const l=i-1-o,d=n*i+o,c=(n*i+l)*4,f=r[c],h=r[c+1],y=r[c+2];bt[0*s+d]=f/255,bt[1*s+d]=h/255,bt[2*s+d]=y/255}else for(let n=0;n<a;n++)for(let o=0;o<i;o++){const l=n*i+o,d=l*4,c=r[d],f=r[d+1],h=r[d+2];bt[0*s+l]=c/255,bt[1*s+l]=f/255,bt[2*s+l]=h/255}return kh}function Od(e,t,r){const i=e.data,a=e.dims;let s,n,o=!1;if(a.length===3)a[1]===84?(s=a[2],n=a[1],o=!1):a[2]===84?(s=a[1],n=a[2],o=!0):(s=a[a.length-1],n=a[a.length-2],o=a[2]===n);else if(a.length===2)s=a[0],n=a[1]-1,o=!0;else return[];const l=Ne,d=Re,c=o?n:1,f=o?1:s,h=[];for(let y=0;y<s;y++){const g=i[0*f+y*c],b=i[1*f+y*c],k=i[2*f+y*c],$=i[3*f+y*c];let w=-1,S=-1;for(let z=4;z<n;z++){const M=i[z*f+y*c];M>S&&(S=M,w=z-4)}if(S<t)continue;let x,T,C,E;if(k>0&&$>0&&k<=l*2&&$<=d*2)C=k,E=$,x=g-k/2,T=b-$/2;else{const z=k,M=$;x=g,T=b,C=z-g,E=M-b}x=Math.max(0,Math.min(l-1,x)),T=Math.max(0,Math.min(d-1,T)),C=Math.max(1,Math.min(l-x,C)),E=Math.max(1,Math.min(d-T,E)),h.push({box:[x,T,C,E],label:w,score:S})}return h.sort((y,g)=>g.score-y.score),h.length>r&&(h.length=r),h}function Dy(e,t=.45,r,i=Ne,a=Re){const s=e.dims,n=e.data;if(s.length!==3)return[];let o=s[1],l=s[2],d="CN";const c=g=>g>5&&(g-5)%3===0;if(!c(o)){if(o=s[2],l=s[1],!c(o))return[];d="NC"}const f=(o-5)/3|0,h=(g,b)=>d==="CN"?n[g*l+b]:n[b*o+g],y=[];for(let g=0;g<l;g++){const b=h(4,g);if(b<=t)continue;const k=h(0,g),$=h(1,g),w=h(2,g),S=h(3,g),x=k-.5*w,T=$-.5*S,C=new Array(f);for(let E=0;E<f;E++){const z=5+E*3;C[E]={x:h(z+0,g),y:h(z+1,g),score:h(z+2,g)}}y.push({box:[x,T,w,S],label:0,score:b,keypoints:C})}return y.sort((g,b)=>b.score-g.score),y.length>r&&(y.length=r),y}function Ad(e,t,r){const i=new Map;for(const n of e)i.has(n.label)||i.set(n.label,[]),i.get(n.label).push(n);const a=[];for(const n of i.values()){n.sort((l,d)=>d.score-l.score);const o=[];for(const l of n){let d=!0;for(const c of o)if(s(l.box,c.box)>t){d=!1;break}if(d&&(o.push(l),o.length>=r))break}a.push(...o)}return a.sort((n,o)=>o.score-n.score),a.length>r&&(a.length=r),a;function s(n,o){const[l,d,c,f]=n,[h,y,g,b]=o,k=l+c,$=d+f,w=h+g,S=y+b,x=Math.max(l,h),T=Math.max(d,y),C=Math.min(k,w),E=Math.min($,S),z=Math.max(0,C-x),M=Math.max(0,E-T),U=z*M,Q=c*f+g*b-U+1e-9;return U/Q}}function Py(e,t,r){const i=new Map;for(const n of e)i.has(n.label)||i.set(n.label,[]),i.get(n.label).push(n);const a=[];for(const n of i.values()){n.sort((l,d)=>d.score-l.score);const o=[];for(const l of n){let d=!0;for(const c of o)if(s(l.box,c.box)>t){d=!1;break}if(d&&(o.push(l),o.length>=r))break}a.push(...o)}return a.sort((n,o)=>o.score-n.score),a.length>r&&(a.length=r),a;function s(n,o){const[l,d,c,f]=n,[h,y,g,b]=o,k=l+c,$=d+f,w=h+g,S=y+b,x=Math.max(l,h),T=Math.max(d,y),C=Math.min(k,w),E=Math.min($,S),z=Math.max(0,C-x),M=Math.max(0,E-T),U=z*M,Q=c*f+g*b-U+1e-9;return U/Q}}function za(e,t,r){const a=e*4,s=ii.createBuffer({size:Math.ceil(a/16)*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});return Be.fromGpuBuffer(s,{dataType:t,dims:r})}function Uy(e,t){try{if(!ii||!e)return;Id=za(t*4,"float32",[t,4]),Ed=za(t,"float32",[t]),Cd=za(t,"float32",[t]),Et={};let r=!1;const i=[];for(const a of e.outputNames){const n=e.outputMetadata[a]?.dimensions||[];n.length===2&&!r?(Et[a]=Id,r=!0):(n.length,i.push(a))}if(i.length>=2)Et[i[0]]=Ed,Et[i[1]]=Cd;else{Et=null,jr=!1;return}jr=!0}catch(r){console.warn("Failed to prebind GPU fetches; falling back to default:",r),Et=null,jr=!1}}function qy(e,t){return e&&e.map(r=>({x:r.x/t,y:(t-r.y)/t,score:r.score}))}function Bd([e,t,r,i],a){return[e/a,(a-(t+i))/a,r/a,i/a]}async function Eh(e){if(!Pe)return[];const r=(await Pe.run({[Pe.inputNames[0]]:e}))[Pe.outputNames[0]];let i=[];if(Qe){const a={[Qe.inputNames[0]]:r,[Qe.inputNames[1]]:Sy,[Qe.inputNames[2]]:Ty,[Qe.inputNames[3]]:Iy},s=jr?await Qe.run(a,Et):await Qe.run(a),n=Qe.outputNames.map(c=>s[c]);let o=null,l=null,d=null;for(const c of n){const f=c.dims;f.length===2&&f[1]===4&&!o?o=c:f.length===1&&c.type==="float32"&&!l&&(l=c)}for(const c of n)c===o||c===l||c.dims.length===1&&!d&&(d=c);if(o&&l&&d){const c=o.getData?await o.getData():o.data,f=l.getData?await l.getData():l.data,h=d.getData?await d.getData():d.data,y=f.length;for(let g=0;g<y;g++){const b=g*4,k=c[b+0],$=c[b+1],w=c[b+2],S=c[b+3],x=Math.max(1,w-k),T=Math.max(1,S-$),C=typeof h[g]=="bigint"?Number(h[g]):h[g]|0;i.push({box:[k,$,x,T],label:C,score:f[g]})}}else i=Ad(Od(r,Ja,Lt),en,Lt)}else i=Ad(Od(r,Ja,Lt),en,Lt);return i}async function Ch(e){if(!Ge)return[];const r=(await Ge.run({[Ge.inputNames[0]]:e}))[Ge.outputNames[0]],i=Dy(r,by,Sd,Ne,Re);return Py(i,wy,Sd)}function zh(e,t,r,i,a){const s=Re,n=r.map(l=>{const d=Bd(l.box,s);return{tx:d[0],ty:d[1],width:d[2],height:d[3],categoryName:[l.label],score:l.score,id:l.id}}),o=i.map(l=>{const d=Bd(l.box,s),c=qy(l.keypoints,s);return{tx:d[0],ty:d[1],width:d[2],height:d[3],categoryName:[l.label],score:l.score,id:l.id,keypoints:c}});!Ae||Ae.readyState!==WebSocket.OPEN||(Pe&&Ge?Ae.send(JSON.stringify({type:"yolo_combined",frame:e>>>0,seq:t>>>0,videoFrame:a,width:Ne,height:Re,yolo:n,yolo_pose:o})):Pe?Ae.send(JSON.stringify({type:"yolo",frame:e>>>0,seq:t>>>0,videoFrame:a,width:Ne,height:Re,predictions:n})):Ge&&Ae.send(JSON.stringify({type:"yolo_pose",frame:e>>>0,seq:t>>>0,videoFrame:a,width:Ne,height:Re,predictions:o})))}let Kr=null,Oa=!1;async function Oh(){if(!Oa){Oa=!0;try{const e=Kr;if(Kr=null,!e||!Pe&&!Ge)return;const t=Ny(e);let r=[],i=[];Pe&&(r=await Eh(t)),Ge&&(i=await Ch(t));const a=Pe?Th.update(r):[],s=Ge?Ih.update(i):[];zh(e.td,e.seq,a,s,0)}catch(e){console.error(e),wt(`Error (binary): ${e?.message||e}`)}finally{Oa=!1,Kr&&queueMicrotask(Oh)}}}function Wy(e,t,r,i="#000"){t.canvas.width=r,t.canvas.height=r;const a=e.videoWidth||640,s=e.videoHeight||480,n=Math.min(r/a,r/s),o=Math.round(a*n),l=Math.round(s*n),d=(r-o)/2|0,c=(r-l)/2|0;return t.save(),t.clearRect(0,0,r,r),t.fillStyle=i,t.fillRect(0,0,r,r),$h&&(t.translate(r,0),t.scale(-1,1)),t.drawImage(e,d,c,o,l),t.restore(),t.getImageData(0,0,r,r)}let Aa=!1,Ba=0;async function gr(e){if(!e||e.readyState<2){requestAnimationFrame(()=>gr(e));return}if(Aa){requestAnimationFrame(()=>gr(e));return}Aa=!0;try{const t=vh,r=Wy(e,Cy,Ne,"#000"),i=My(r,!1);let a=[],s=[];Pe&&(a=await Eh(i)),Ge&&(s=await Ch(i));const n=Pe?Th.update(a):[],o=Ge?Ih.update(s):[];zh(-1,0,n,o,t);const l=performance.now();if(Ba){const d=1e3/(l-Ba);wt(`FPS: ${d.toFixed(2)} ${Qa?"(binary)":"(webcam)"}`)}Ba=l}catch(t){console.error(t),wt(`Error (webcam): ${t?.message||t}`)}finally{Aa=!1,requestAnimationFrame(()=>gr(e))}}async function Rd(){try{return(await navigator.mediaDevices.enumerateDevices()).filter(t=>t.kind==="videoinput").map(t=>({label:t.label||"",deviceId:t.deviceId||""}))}catch(e){return console.warn("enumerateDevices failed:",e),[]}}function Ly(e,t){if(!t)return null;for(const i of e)if(i.label===t)return i.deviceId;const r=e.find(i=>i.label&&i.label.toLowerCase().includes(t.toLowerCase()));return r?r.deviceId:null}(async function(){wt("Loading…");const t=new URL(".",location.href);if(Xa){const n=`${t}models/${bh}.onnx`;Pe=await hr.create(n,{executionProviders:["webgpu"],graphOptimizationLevel:"all"})}if(Ya){const n=`${t}models/${wh}.onnx`;Ge=await hr.create(n,{executionProviders:["webgpu"],graphOptimizationLevel:"all"})}if(ii=he.webgpu?.device||navigator.gpu&&await navigator.gpu.requestAdapter()&&await(await navigator.gpu.requestAdapter()).requestDevice(),Pe){const n=`${t}yolo-decoder.onnx`;try{Qe=await hr.create(n,{executionProviders:["webgpu"],graphOptimizationLevel:"all"}),ii&&Uy(Qe,Lt)}catch(o){console.warn("Detect decoder not available; using JS NMS.",o),Qe=null}}if(Ae=new WebSocket(`ws://localhost:${Ca}`),Ae.binaryType="arraybuffer",Ae.onopen=async()=>{console.log("WebSocket connected"),Ae.send(JSON.stringify({loaded:!0}));const o=(await Rd()).map(l=>l.label);Ae.send(JSON.stringify({webcamDevices:o})),wt(Qa?"Ready (binary)":"Ready (webcam)")},Ae.onerror=()=>{wt(`Error: WebSocket connection to 'ws://localhost:${Ca}/' failed.`)},Ae.onclose=n=>{wt(`🔌 Connection closed (code ${n.code}) on port ${Ca}`)},Qa){Ae.onmessage=n=>{if(!(n.data instanceof ArrayBuffer))return;const o=Ry(n.data);o&&(o.H!==Re||o.W!==Ne||(Kr=o,Oh()))};return}const r=Ey(),i=await Rd(),a=Ly(i,Td);console.log("WEBCAM",Td,a,i);const s=a?{video:{deviceId:{exact:a},width:{ideal:window.innerWidth},height:{ideal:window.innerHeight}}}:{video:{width:{ideal:window.innerWidth},height:{ideal:window.innerHeight}}};try{const n=await navigator.mediaDevices.getUserMedia(s);r.srcObject=n;const o=(l,d)=>{d&&typeof d.mediaTime=="number"&&(Ae?.readyState===WebSocket.OPEN&&Ae.send(JSON.stringify({tick:d.mediaTime})),vh=d.mediaTime),r.requestVideoFrameCallback(o)};r.requestVideoFrameCallback(o),r.onloadedmetadata=()=>{requestAnimationFrame(()=>gr(r))},r.onloadedmetadata=()=>{requestAnimationFrame(()=>gr(r))}}catch(n){console.error("getUserMedia failed:",n),wt(`Camera error: ${n?.message||n}`)}})();
