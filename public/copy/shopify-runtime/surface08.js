var wt=Object.create;var Xa=Object.defineProperty;var bt=Object.getOwnPropertyDescriptor;var St=Object.getOwnPropertyNames;var yt=Object.getPrototypeOf,kt=Object.prototype.hasOwnProperty;var fa=(f=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(f,{get:(t,s)=>(typeof require<"u"?require:t)[s]}):f)(function(f){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+f+'" is not supported')});var Pt=(f,t)=>()=>{try{return t||f((t={exports:{}}).exports,t),t.exports}catch(s){throw t=0,s}};var Et=(f,t,s,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of St(t))!kt.call(f,o)&&o!==s&&Xa(f,o,{get:()=>t[o],enumerable:!(e=bt(t,o))||e.enumerable});return f};var Tt=(f,t,s)=>(s=f!=null?wt(yt(f)):{},Et(t||!f||!f.__esModule?Xa(s,"default",{value:f,enumerable:!0}):s,f));var mt=Pt((pt,Na)=>{(function(f){typeof pt=="object"&&typeof Na<"u"?Na.exports=f():typeof define=="function"&&define.amd?define([],f):(typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:this).JSZip=f()})(function(){return(function f(t,s,e){function o(d,h){if(!s[d]){if(!t[d]){var m=typeof fa=="function"&&fa;if(!h&&m)return m(d,!0);if(a)return a(d,!0);var L=new Error("Cannot find module '"+d+"'");throw L.code="MODULE_NOT_FOUND",L}var n=s[d]={exports:{}};t[d][0].call(n.exports,function(g){var u=t[d][1][g];return o(u||g)},n,n.exports,f,t,s,e)}return s[d].exports}for(var a=typeof fa=="function"&&fa,l=0;l<e.length;l++)o(e[l]);return o})({1:[function(f,t,s){"use strict";var e=f("./utils"),o=f("./support"),a="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";s.encode=function(l){for(var d,h,m,L,n,g,u,p=[],c=0,v=l.length,w=v,b=e.getTypeOf(l)!=="string";c<l.length;)w=v-c,m=b?(d=l[c++],h=c<v?l[c++]:0,c<v?l[c++]:0):(d=l.charCodeAt(c++),h=c<v?l.charCodeAt(c++):0,c<v?l.charCodeAt(c++):0),L=d>>2,n=(3&d)<<4|h>>4,g=1<w?(15&h)<<2|m>>6:64,u=2<w?63&m:64,p.push(a.charAt(L)+a.charAt(n)+a.charAt(g)+a.charAt(u));return p.join("")},s.decode=function(l){var d,h,m,L,n,g,u=0,p=0,c="data:";if(l.substr(0,c.length)===c)throw new Error("Invalid base64 input, it looks like a data url.");var v,w=3*(l=l.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(l.charAt(l.length-1)===a.charAt(64)&&w--,l.charAt(l.length-2)===a.charAt(64)&&w--,w%1!=0)throw new Error("Invalid base64 input, bad content length.");for(v=o.uint8array?new Uint8Array(0|w):new Array(0|w);u<l.length;)d=a.indexOf(l.charAt(u++))<<2|(L=a.indexOf(l.charAt(u++)))>>4,h=(15&L)<<4|(n=a.indexOf(l.charAt(u++)))>>2,m=(3&n)<<6|(g=a.indexOf(l.charAt(u++))),v[p++]=d,n!==64&&(v[p++]=h),g!==64&&(v[p++]=m);return v}},{"./support":30,"./utils":32}],2:[function(f,t,s){"use strict";var e=f("./external"),o=f("./stream/DataWorker"),a=f("./stream/Crc32Probe"),l=f("./stream/DataLengthProbe");function d(h,m,L,n,g){this.compressedSize=h,this.uncompressedSize=m,this.crc32=L,this.compression=n,this.compressedContent=g}d.prototype={getContentWorker:function(){var h=new o(e.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new l("data_length")),m=this;return h.on("end",function(){if(this.streamInfo.data_length!==m.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),h},getCompressedWorker:function(){return new o(e.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},d.createWorkerFrom=function(h,m,L){return h.pipe(new a).pipe(new l("uncompressedSize")).pipe(m.compressWorker(L)).pipe(new l("compressedSize")).withStreamInfo("compression",m)},t.exports=d},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(f,t,s){"use strict";var e=f("./stream/GenericWorker");s.STORE={magic:"\0\0",compressWorker:function(){return new e("STORE compression")},uncompressWorker:function(){return new e("STORE decompression")}},s.DEFLATE=f("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(f,t,s){"use strict";var e=f("./utils"),o=(function(){for(var a,l=[],d=0;d<256;d++){a=d;for(var h=0;h<8;h++)a=1&a?3988292384^a>>>1:a>>>1;l[d]=a}return l})();t.exports=function(a,l){return a!==void 0&&a.length?e.getTypeOf(a)!=="string"?(function(d,h,m,L){var n=o,g=L+m;d^=-1;for(var u=L;u<g;u++)d=d>>>8^n[255&(d^h[u])];return-1^d})(0|l,a,a.length,0):(function(d,h,m,L){var n=o,g=L+m;d^=-1;for(var u=L;u<g;u++)d=d>>>8^n[255&(d^h.charCodeAt(u))];return-1^d})(0|l,a,a.length,0):0}},{"./utils":32}],5:[function(f,t,s){"use strict";s.base64=!1,s.binary=!1,s.dir=!1,s.createFolders=!0,s.date=null,s.compression=null,s.compressionOptions=null,s.comment=null,s.unixPermissions=null,s.dosPermissions=null},{}],6:[function(f,t,s){"use strict";var e=null;e=typeof Promise<"u"?Promise:f("lie"),t.exports={Promise:e}},{lie:37}],7:[function(f,t,s){"use strict";var e=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",o=f("pako"),a=f("./utils"),l=f("./stream/GenericWorker"),d=e?"uint8array":"array";function h(m,L){l.call(this,"FlateWorker/"+m),this._pako=null,this._pakoAction=m,this._pakoOptions=L,this.meta={}}s.magic="\b\0",a.inherits(h,l),h.prototype.processChunk=function(m){this.meta=m.meta,this._pako===null&&this._createPako(),this._pako.push(a.transformTo(d,m.data),!1)},h.prototype.flush=function(){l.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},h.prototype.cleanUp=function(){l.prototype.cleanUp.call(this),this._pako=null},h.prototype._createPako=function(){this._pako=new o[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var m=this;this._pako.onData=function(L){m.push({data:L,meta:m.meta})}},s.compressWorker=function(m){return new h("Deflate",m)},s.uncompressWorker=function(){return new h("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(f,t,s){"use strict";function e(n,g){var u,p="";for(u=0;u<g;u++)p+=String.fromCharCode(255&n),n>>>=8;return p}function o(n,g,u,p,c,v){var w,b,y=n.file,M=n.compression,D=v!==d.utf8encode,_=a.transformTo("string",v(y.name)),A=a.transformTo("string",d.utf8encode(y.name)),z=y.comment,Y=a.transformTo("string",v(z)),C=a.transformTo("string",d.utf8encode(z)),F=A.length!==y.name.length,i=C.length!==z.length,B="",$="",U="",J=y.dir,q=y.date,K={crc32:0,compressedSize:0,uncompressedSize:0};g&&!u||(K.crc32=n.crc32,K.compressedSize=n.compressedSize,K.uncompressedSize=n.uncompressedSize);var R=0;g&&(R|=8),D||!F&&!i||(R|=2048);var P=0,Z=0;J&&(P|=16),c==="UNIX"?(Z=798,P|=(function(O,te){var re=O;return O||(re=te?16893:33204),(65535&re)<<16})(y.unixPermissions,J)):(Z=20,P|=(function(O){return 63&(O||0)})(y.dosPermissions)),w=q.getUTCHours(),w<<=6,w|=q.getUTCMinutes(),w<<=5,w|=q.getUTCSeconds()/2,b=q.getUTCFullYear()-1980,b<<=4,b|=q.getUTCMonth()+1,b<<=5,b|=q.getUTCDate(),F&&($=e(1,1)+e(h(_),4)+A,B+="up"+e($.length,2)+$),i&&(U=e(1,1)+e(h(Y),4)+C,B+="uc"+e(U.length,2)+U);var V="";return V+=`
\0`,V+=e(R,2),V+=M.magic,V+=e(w,2),V+=e(b,2),V+=e(K.crc32,4),V+=e(K.compressedSize,4),V+=e(K.uncompressedSize,4),V+=e(_.length,2),V+=e(B.length,2),{fileRecord:m.LOCAL_FILE_HEADER+V+_+B,dirRecord:m.CENTRAL_FILE_HEADER+e(Z,2)+V+e(Y.length,2)+"\0\0\0\0"+e(P,4)+e(p,4)+_+B+Y}}var a=f("../utils"),l=f("../stream/GenericWorker"),d=f("../utf8"),h=f("../crc32"),m=f("../signature");function L(n,g,u,p){l.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=g,this.zipPlatform=u,this.encodeFileName=p,this.streamFiles=n,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}a.inherits(L,l),L.prototype.push=function(n){var g=n.meta.percent||0,u=this.entriesCount,p=this._sources.length;this.accumulate?this.contentBuffer.push(n):(this.bytesWritten+=n.data.length,l.prototype.push.call(this,{data:n.data,meta:{currentFile:this.currentFile,percent:u?(g+100*(u-p-1))/u:100}}))},L.prototype.openedSource=function(n){this.currentSourceOffset=this.bytesWritten,this.currentFile=n.file.name;var g=this.streamFiles&&!n.file.dir;if(g){var u=o(n,g,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:u.fileRecord,meta:{percent:0}})}else this.accumulate=!0},L.prototype.closedSource=function(n){this.accumulate=!1;var g=this.streamFiles&&!n.file.dir,u=o(n,g,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(u.dirRecord),g)this.push({data:(function(p){return m.DATA_DESCRIPTOR+e(p.crc32,4)+e(p.compressedSize,4)+e(p.uncompressedSize,4)})(n),meta:{percent:100}});else for(this.push({data:u.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},L.prototype.flush=function(){for(var n=this.bytesWritten,g=0;g<this.dirRecords.length;g++)this.push({data:this.dirRecords[g],meta:{percent:100}});var u=this.bytesWritten-n,p=(function(c,v,w,b,y){var M=a.transformTo("string",y(b));return m.CENTRAL_DIRECTORY_END+"\0\0\0\0"+e(c,2)+e(c,2)+e(v,4)+e(w,4)+e(M.length,2)+M})(this.dirRecords.length,u,n,this.zipComment,this.encodeFileName);this.push({data:p,meta:{percent:100}})},L.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},L.prototype.registerPrevious=function(n){this._sources.push(n);var g=this;return n.on("data",function(u){g.processChunk(u)}),n.on("end",function(){g.closedSource(g.previous.streamInfo),g._sources.length?g.prepareNextSource():g.end()}),n.on("error",function(u){g.error(u)}),this},L.prototype.resume=function(){return!!l.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},L.prototype.error=function(n){var g=this._sources;if(!l.prototype.error.call(this,n))return!1;for(var u=0;u<g.length;u++)try{g[u].error(n)}catch{}return!0},L.prototype.lock=function(){l.prototype.lock.call(this);for(var n=this._sources,g=0;g<n.length;g++)n[g].lock()},t.exports=L},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(f,t,s){"use strict";var e=f("../compressions"),o=f("./ZipFileWorker");s.generateWorker=function(a,l,d){var h=new o(l.streamFiles,d,l.platform,l.encodeFileName),m=0;try{a.forEach(function(L,n){m++;var g=(function(v,w){var b=v||w,y=e[b];if(!y)throw new Error(b+" is not a valid compression method !");return y})(n.options.compression,l.compression),u=n.options.compressionOptions||l.compressionOptions||{},p=n.dir,c=n.date;n._compressWorker(g,u).withStreamInfo("file",{name:L,dir:p,date:c,comment:n.comment||"",unixPermissions:n.unixPermissions,dosPermissions:n.dosPermissions}).pipe(h)}),h.entriesCount=m}catch(L){h.error(L)}return h}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(f,t,s){"use strict";function e(){if(!(this instanceof e))return new e;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var o=new e;for(var a in this)typeof this[a]!="function"&&(o[a]=this[a]);return o}}(e.prototype=f("./object")).loadAsync=f("./load"),e.support=f("./support"),e.defaults=f("./defaults"),e.version="3.10.2",e.loadAsync=function(o,a){return new e().loadAsync(o,a)},e.external=f("./external"),t.exports=e},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(f,t,s){"use strict";var e=f("./utils"),o=f("./external"),a=f("./utf8"),l=f("./zipEntries"),d=f("./stream/Crc32Probe"),h=f("./nodejsUtils");function m(L){return new o.Promise(function(n,g){var u=L.decompressed.getContentWorker().pipe(new d);u.on("error",function(p){g(p)}).on("end",function(){u.streamInfo.crc32!==L.decompressed.crc32?g(new Error("Corrupted zip : CRC32 mismatch")):n()}).resume()})}t.exports=function(L,n){var g=this;return n=e.extend(n||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:a.utf8decode}),h.isNode&&h.isStream(L)?o.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):e.prepareContent("the loaded zip file",L,!0,n.optimizedBinaryString,n.base64).then(function(u){var p=new l(n);return p.load(u),p}).then(function(u){var p=[o.Promise.resolve(u)],c=u.files;if(n.checkCRC32)for(var v=0;v<c.length;v++)p.push(m(c[v]));return o.Promise.all(p)}).then(function(u){for(var p=u.shift(),c=p.files,v=0;v<c.length;v++){var w=c[v],b=w.fileNameStr,y=e.resolve(w.fileNameStr);g.file(y,w.decompressed,{binary:!0,optimizedBinaryString:!0,date:w.date,dir:w.dir,comment:w.fileCommentStr.length?w.fileCommentStr:null,unixPermissions:w.unixPermissions,dosPermissions:w.dosPermissions,createFolders:n.createFolders}),w.dir||(g.file(y).unsafeOriginalName=b)}return p.zipComment.length&&(g.comment=p.zipComment),g})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(f,t,s){"use strict";var e=f("../utils"),o=f("../stream/GenericWorker");function a(l,d){o.call(this,"Nodejs stream input adapter for "+l),this._upstreamEnded=!1,this._bindStream(d)}e.inherits(a,o),a.prototype._bindStream=function(l){var d=this;(this._stream=l).pause(),l.on("data",function(h){d.push({data:h,meta:{percent:0}})}).on("error",function(h){d.isPaused?this.generatedError=h:d.error(h)}).on("end",function(){d.isPaused?d._upstreamEnded=!0:d.end()})},a.prototype.pause=function(){return!!o.prototype.pause.call(this)&&(this._stream.pause(),!0)},a.prototype.resume=function(){return!!o.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=a},{"../stream/GenericWorker":28,"../utils":32}],13:[function(f,t,s){"use strict";var e=f("readable-stream").Readable;function o(a,l,d){e.call(this,l),this._helper=a;var h=this;a.on("data",function(m,L){h.push(m)||h._helper.pause(),d&&d(L)}).on("error",function(m){h.emit("error",m)}).on("end",function(){h.push(null)})}f("../utils").inherits(o,e),o.prototype._read=function(){this._helper.resume()},t.exports=o},{"../utils":32,"readable-stream":16}],14:[function(f,t,s){"use strict";t.exports={isNode:typeof Buffer<"u",newBufferFrom:function(e,o){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,o);if(typeof e=="number")throw new Error('The "data" argument must not be a number');return new Buffer(e,o)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var o=new Buffer(e);return o.fill(0),o},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&typeof e.on=="function"&&typeof e.pause=="function"&&typeof e.resume=="function"}}},{}],15:[function(f,t,s){"use strict";function e(y,M,D){var _,A=a.getTypeOf(M),z=a.extend(D||{},h);z.date=z.date||new Date,z.compression!==null&&(z.compression=z.compression.toUpperCase()),typeof z.unixPermissions=="string"&&(z.unixPermissions=parseInt(z.unixPermissions,8)),z.unixPermissions&&16384&z.unixPermissions&&(z.dir=!0),z.dosPermissions&&16&z.dosPermissions&&(z.dir=!0),z.dir&&(y=c(y)),z.createFolders&&(_=p(y))&&v.call(this,_,!0);var Y=A==="string"&&z.binary===!1&&z.base64===!1;D&&D.binary!==void 0||(z.binary=!Y),(M instanceof m&&M.uncompressedSize===0||z.dir||!M||M.length===0)&&(z.base64=!1,z.binary=!0,M="",z.compression="STORE",A="string");var C=null;C=M instanceof m||M instanceof l?M:g.isNode&&g.isStream(M)?new u(y,M):a.prepareContent(y,M,z.binary,z.optimizedBinaryString,z.base64);var F=new L(y,C,z);this.files[y]=F}var o=f("./utf8"),a=f("./utils"),l=f("./stream/GenericWorker"),d=f("./stream/StreamHelper"),h=f("./defaults"),m=f("./compressedObject"),L=f("./zipObject"),n=f("./generate"),g=f("./nodejsUtils"),u=f("./nodejs/NodejsStreamInputAdapter"),p=function(y){y.slice(-1)==="/"&&(y=y.substring(0,y.length-1));var M=y.lastIndexOf("/");return 0<M?y.substring(0,M):""},c=function(y){return y.slice(-1)!=="/"&&(y+="/"),y},v=function(y,M){return M=M!==void 0?M:h.createFolders,y=c(y),this.files[y]||e.call(this,y,null,{dir:!0,createFolders:M}),this.files[y]};function w(y){return Object.prototype.toString.call(y)==="[object RegExp]"}var b={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(y){var M,D,_;for(M in this.files)_=this.files[M],(D=M.slice(this.root.length,M.length))&&M.slice(0,this.root.length)===this.root&&y(D,_)},filter:function(y){var M=[];return this.forEach(function(D,_){y(D,_)&&M.push(_)}),M},file:function(y,M,D){if(arguments.length!==1)return y=this.root+y,e.call(this,y,M,D),this;if(w(y)){var _=y;return this.filter(function(z,Y){return!Y.dir&&_.test(z)})}var A=this.files[this.root+y];return A&&!A.dir?A:null},folder:function(y){if(!y)return this;if(w(y))return this.filter(function(A,z){return z.dir&&y.test(A)});var M=this.root+y,D=v.call(this,M),_=this.clone();return _.root=D.name,_},remove:function(y){y=this.root+y;var M=this.files[y];if(M||(y.slice(-1)!=="/"&&(y+="/"),M=this.files[y]),M&&!M.dir)delete this.files[y];else for(var D=this.filter(function(A,z){return z.name.slice(0,y.length)===y}),_=0;_<D.length;_++)delete this.files[D[_].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(y){var M,D={};try{if((D=a.extend(y||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:o.utf8encode})).type=D.type.toLowerCase(),D.compression=D.compression.toUpperCase(),D.type==="binarystring"&&(D.type="string"),!D.type)throw new Error("No output type specified.");a.checkSupport(D.type),D.platform!=="darwin"&&D.platform!=="freebsd"&&D.platform!=="linux"&&D.platform!=="sunos"||(D.platform="UNIX"),D.platform==="win32"&&(D.platform="DOS");var _=D.comment||this.comment||"";M=n.generateWorker(this,D,_)}catch(A){(M=new l("error")).error(A)}return new d(M,D.type||"string",D.mimeType)},generateAsync:function(y,M){return this.generateInternalStream(y).accumulate(M)},generateNodeStream:function(y,M){return(y=y||{}).type||(y.type="nodebuffer"),this.generateInternalStream(y).toNodejsStream(M)}};t.exports=b},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(f,t,s){"use strict";t.exports=f("stream")},{stream:void 0}],17:[function(f,t,s){"use strict";var e=f("./DataReader");function o(a){e.call(this,a);for(var l=0;l<this.data.length;l++)a[l]=255&a[l]}f("../utils").inherits(o,e),o.prototype.byteAt=function(a){return this.data[this.zero+a]},o.prototype.lastIndexOfSignature=function(a){for(var l=a.charCodeAt(0),d=a.charCodeAt(1),h=a.charCodeAt(2),m=a.charCodeAt(3),L=this.length-4;0<=L;--L)if(this.data[L]===l&&this.data[L+1]===d&&this.data[L+2]===h&&this.data[L+3]===m)return L-this.zero;return-1},o.prototype.readAndCheckSignature=function(a){var l=a.charCodeAt(0),d=a.charCodeAt(1),h=a.charCodeAt(2),m=a.charCodeAt(3),L=this.readData(4);return l===L[0]&&d===L[1]&&h===L[2]&&m===L[3]},o.prototype.readData=function(a){if(this.checkOffset(a),a===0)return[];var l=this.data.slice(this.zero+this.index,this.zero+this.index+a);return this.index+=a,l},t.exports=o},{"../utils":32,"./DataReader":18}],18:[function(f,t,s){"use strict";var e=f("../utils");function o(a){this.data=a,this.length=a.length,this.index=0,this.zero=0}o.prototype={checkOffset:function(a){this.checkIndex(this.index+a)},checkIndex:function(a){if(this.length<this.zero+a||a<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+a+"). Corrupted zip ?")},setIndex:function(a){this.checkIndex(a),this.index=a},skip:function(a){this.setIndex(this.index+a)},byteAt:function(){},readInt:function(a){var l,d=0;for(this.checkOffset(a),l=this.index+a-1;l>=this.index;l--)d=(d<<8)+this.byteAt(l);return this.index+=a,d},readString:function(a){return e.transformTo("string",this.readData(a))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var a=this.readInt(4);return new Date(Date.UTC(1980+(a>>25&127),(a>>21&15)-1,a>>16&31,a>>11&31,a>>5&63,(31&a)<<1))}},t.exports=o},{"../utils":32}],19:[function(f,t,s){"use strict";var e=f("./Uint8ArrayReader");function o(a){e.call(this,a)}f("../utils").inherits(o,e),o.prototype.readData=function(a){this.checkOffset(a);var l=this.data.slice(this.zero+this.index,this.zero+this.index+a);return this.index+=a,l},t.exports=o},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(f,t,s){"use strict";var e=f("./DataReader");function o(a){e.call(this,a)}f("../utils").inherits(o,e),o.prototype.byteAt=function(a){return this.data.charCodeAt(this.zero+a)},o.prototype.lastIndexOfSignature=function(a){return this.data.lastIndexOf(a)-this.zero},o.prototype.readAndCheckSignature=function(a){return a===this.readData(4)},o.prototype.readData=function(a){this.checkOffset(a);var l=this.data.slice(this.zero+this.index,this.zero+this.index+a);return this.index+=a,l},t.exports=o},{"../utils":32,"./DataReader":18}],21:[function(f,t,s){"use strict";var e=f("./ArrayReader");function o(a){e.call(this,a)}f("../utils").inherits(o,e),o.prototype.readData=function(a){if(this.checkOffset(a),a===0)return new Uint8Array(0);var l=this.data.subarray(this.zero+this.index,this.zero+this.index+a);return this.index+=a,l},t.exports=o},{"../utils":32,"./ArrayReader":17}],22:[function(f,t,s){"use strict";var e=f("../utils"),o=f("../support"),a=f("./ArrayReader"),l=f("./StringReader"),d=f("./NodeBufferReader"),h=f("./Uint8ArrayReader");t.exports=function(m){var L=e.getTypeOf(m);return e.checkSupport(L),L!=="string"||o.uint8array?L==="nodebuffer"?new d(m):o.uint8array?new h(e.transformTo("uint8array",m)):new a(e.transformTo("array",m)):new l(m)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(f,t,s){"use strict";s.LOCAL_FILE_HEADER="PK",s.CENTRAL_FILE_HEADER="PK",s.CENTRAL_DIRECTORY_END="PK",s.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",s.ZIP64_CENTRAL_DIRECTORY_END="PK",s.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(f,t,s){"use strict";var e=f("./GenericWorker"),o=f("../utils");function a(l){e.call(this,"ConvertWorker to "+l),this.destType=l}o.inherits(a,e),a.prototype.processChunk=function(l){this.push({data:o.transformTo(this.destType,l.data),meta:l.meta})},t.exports=a},{"../utils":32,"./GenericWorker":28}],25:[function(f,t,s){"use strict";var e=f("./GenericWorker"),o=f("../crc32");function a(){e.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}f("../utils").inherits(a,e),a.prototype.processChunk=function(l){this.streamInfo.crc32=o(l.data,this.streamInfo.crc32||0),this.push(l)},t.exports=a},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(f,t,s){"use strict";var e=f("../utils"),o=f("./GenericWorker");function a(l){o.call(this,"DataLengthProbe for "+l),this.propName=l,this.withStreamInfo(l,0)}e.inherits(a,o),a.prototype.processChunk=function(l){if(l){var d=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=d+l.data.length}o.prototype.processChunk.call(this,l)},t.exports=a},{"../utils":32,"./GenericWorker":28}],27:[function(f,t,s){"use strict";var e=f("../utils"),o=f("./GenericWorker");function a(l){o.call(this,"DataWorker");var d=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,l.then(function(h){d.dataIsReady=!0,d.data=h,d.max=h&&h.length||0,d.type=e.getTypeOf(h),d.isPaused||d._tickAndRepeat()},function(h){d.error(h)})}e.inherits(a,o),a.prototype.cleanUp=function(){o.prototype.cleanUp.call(this),this.data=null},a.prototype.resume=function(){return!!o.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,e.delay(this._tickAndRepeat,[],this)),!0)},a.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(e.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},a.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var l=null,d=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":l=this.data.substring(this.index,d);break;case"uint8array":l=this.data.subarray(this.index,d);break;case"array":case"nodebuffer":l=this.data.slice(this.index,d)}return this.index=d,this.push({data:l,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=a},{"../utils":32,"./GenericWorker":28}],28:[function(f,t,s){"use strict";function e(o){this.name=o||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}e.prototype={push:function(o){this.emit("data",o)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(o){this.emit("error",o)}return!0},error:function(o){return!this.isFinished&&(this.isPaused?this.generatedError=o:(this.isFinished=!0,this.emit("error",o),this.previous&&this.previous.error(o),this.cleanUp()),!0)},on:function(o,a){return this._listeners[o].push(a),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(o,a){if(this._listeners[o])for(var l=0;l<this._listeners[o].length;l++)this._listeners[o][l].call(this,a)},pipe:function(o){return o.registerPrevious(this)},registerPrevious:function(o){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=o.streamInfo,this.mergeStreamInfo(),this.previous=o;var a=this;return o.on("data",function(l){a.processChunk(l)}),o.on("end",function(){a.end()}),o.on("error",function(l){a.error(l)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var o=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),o=!0),this.previous&&this.previous.resume(),!o},flush:function(){},processChunk:function(o){this.push(o)},withStreamInfo:function(o,a){return this.extraStreamInfo[o]=a,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var o in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,o)&&(this.streamInfo[o]=this.extraStreamInfo[o])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var o="Worker "+this.name;return this.previous?this.previous+" -> "+o:o}},t.exports=e},{}],29:[function(f,t,s){"use strict";var e=f("../utils"),o=f("./ConvertWorker"),a=f("./GenericWorker"),l=f("../base64"),d=f("../support"),h=f("../external"),m=null;if(d.nodestream)try{m=f("../nodejs/NodejsStreamOutputAdapter")}catch{}function L(g,u){return new h.Promise(function(p,c){var v=[],w=g._internalType,b=g._outputType,y=g._mimeType;g.on("data",function(M,D){v.push(M),u&&u(D)}).on("error",function(M){v=[],c(M)}).on("end",function(){try{var M=(function(D,_,A){switch(D){case"blob":return e.newBlob(e.transformTo("arraybuffer",_),A);case"base64":return l.encode(_);default:return e.transformTo(D,_)}})(b,(function(D,_){var A,z=0,Y=null,C=0;for(A=0;A<_.length;A++)C+=_[A].length;switch(D){case"string":return _.join("");case"array":return Array.prototype.concat.apply([],_);case"uint8array":for(Y=new Uint8Array(C),A=0;A<_.length;A++)Y.set(_[A],z),z+=_[A].length;return Y;case"nodebuffer":return Buffer.concat(_);default:throw new Error("concat : unsupported type '"+D+"'")}})(w,v),y);p(M)}catch(D){c(D)}v=[]}).resume()})}function n(g,u,p){var c=u;switch(u){case"blob":case"arraybuffer":c="uint8array";break;case"base64":c="string"}try{this._internalType=c,this._outputType=u,this._mimeType=p,e.checkSupport(c),this._worker=g.pipe(new o(c)),g.lock()}catch(v){this._worker=new a("error"),this._worker.error(v)}}n.prototype={accumulate:function(g){return L(this,g)},on:function(g,u){var p=this;return g==="data"?this._worker.on(g,function(c){u.call(p,c.data,c.meta)}):this._worker.on(g,function(){e.delay(u,arguments,p)}),this},resume:function(){return e.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(g){if(e.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new m(this,{objectMode:this._outputType!=="nodebuffer"},g)}},t.exports=n},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(f,t,s){"use strict";if(s.base64=!0,s.array=!0,s.string=!0,s.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",s.nodebuffer=typeof Buffer<"u",s.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")s.blob=!1;else{var e=new ArrayBuffer(0);try{s.blob=new Blob([e],{type:"application/zip"}).size===0}catch{try{var o=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);o.append(e),s.blob=o.getBlob("application/zip").size===0}catch{s.blob=!1}}}try{s.nodestream=!!f("readable-stream").Readable}catch{s.nodestream=!1}},{"readable-stream":16}],31:[function(f,t,s){"use strict";for(var e=f("./utils"),o=f("./support"),a=f("./nodejsUtils"),l=f("./stream/GenericWorker"),d=new Array(256),h=0;h<256;h++)d[h]=252<=h?6:248<=h?5:240<=h?4:224<=h?3:192<=h?2:1;d[254]=d[254]=1;function m(){l.call(this,"utf-8 decode"),this.leftOver=null}function L(){l.call(this,"utf-8 encode")}s.utf8encode=function(n){return o.nodebuffer?a.newBufferFrom(n,"utf-8"):(function(g){var u,p,c,v,w,b=g.length,y=0;for(v=0;v<b;v++)(64512&(p=g.charCodeAt(v)))==55296&&v+1<b&&(64512&(c=g.charCodeAt(v+1)))==56320&&(p=65536+(p-55296<<10)+(c-56320),v++),y+=p<128?1:p<2048?2:p<65536?3:4;for(u=o.uint8array?new Uint8Array(y):new Array(y),v=w=0;w<y;v++)(64512&(p=g.charCodeAt(v)))==55296&&v+1<b&&(64512&(c=g.charCodeAt(v+1)))==56320&&(p=65536+(p-55296<<10)+(c-56320),v++),p<128?u[w++]=p:(p<2048?u[w++]=192|p>>>6:(p<65536?u[w++]=224|p>>>12:(u[w++]=240|p>>>18,u[w++]=128|p>>>12&63),u[w++]=128|p>>>6&63),u[w++]=128|63&p);return u})(n)},s.utf8decode=function(n){return o.nodebuffer?e.transformTo("nodebuffer",n).toString("utf-8"):(function(g){var u,p,c,v,w=g.length,b=new Array(2*w);for(u=p=0;u<w;)if((c=g[u++])<128)b[p++]=c;else if(4<(v=d[c]))b[p++]=65533,u+=v-1;else{for(c&=v===2?31:v===3?15:7;1<v&&u<w;)c=c<<6|63&g[u++],v--;1<v?b[p++]=65533:c<65536?b[p++]=c:(c-=65536,b[p++]=55296|c>>10&1023,b[p++]=56320|1023&c)}return b.length!==p&&(b.subarray?b=b.subarray(0,p):b.length=p),e.applyFromCharCode(b)})(n=e.transformTo(o.uint8array?"uint8array":"array",n))},e.inherits(m,l),m.prototype.processChunk=function(n){var g=e.transformTo(o.uint8array?"uint8array":"array",n.data);if(this.leftOver&&this.leftOver.length){if(o.uint8array){var u=g;(g=new Uint8Array(u.length+this.leftOver.length)).set(this.leftOver,0),g.set(u,this.leftOver.length)}else g=this.leftOver.concat(g);this.leftOver=null}var p=(function(v,w){var b;for((w=w||v.length)>v.length&&(w=v.length),b=w-1;0<=b&&(192&v[b])==128;)b--;return b<0||b===0?w:b+d[v[b]]>w?b:w})(g),c=g;p!==g.length&&(o.uint8array?(c=g.subarray(0,p),this.leftOver=g.subarray(p,g.length)):(c=g.slice(0,p),this.leftOver=g.slice(p,g.length))),this.push({data:s.utf8decode(c),meta:n.meta})},m.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:s.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},s.Utf8DecodeWorker=m,e.inherits(L,l),L.prototype.processChunk=function(n){this.push({data:s.utf8encode(n.data),meta:n.meta})},s.Utf8EncodeWorker=L},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(f,t,s){"use strict";var e=f("./support"),o=f("./base64"),a=f("./nodejsUtils"),l=f("./external");function d(u){return u}function h(u,p){for(var c=0;c<u.length;++c)p[c]=255&u.charCodeAt(c);return p}f("setimmediate"),s.newBlob=function(u,p){s.checkSupport("blob");try{return new Blob([u],{type:p})}catch{try{var c=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return c.append(u),c.getBlob(p)}catch{throw new Error("Bug : can't construct the Blob.")}}};var m={stringifyByChunk:function(u,p,c){var v=[],w=0,b=u.length;if(b<=c)return String.fromCharCode.apply(null,u);for(;w<b;)p==="array"||p==="nodebuffer"?v.push(String.fromCharCode.apply(null,u.slice(w,Math.min(w+c,b)))):v.push(String.fromCharCode.apply(null,u.subarray(w,Math.min(w+c,b)))),w+=c;return v.join("")},stringifyByChar:function(u){for(var p="",c=0;c<u.length;c++)p+=String.fromCharCode(u[c]);return p},applyCanBeUsed:{uint8array:(function(){try{return e.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return e.nodebuffer&&String.fromCharCode.apply(null,a.allocBuffer(1)).length===1}catch{return!1}})()}};function L(u){var p=65536,c=s.getTypeOf(u),v=!0;if(c==="uint8array"?v=m.applyCanBeUsed.uint8array:c==="nodebuffer"&&(v=m.applyCanBeUsed.nodebuffer),v)for(;1<p;)try{return m.stringifyByChunk(u,c,p)}catch{p=Math.floor(p/2)}return m.stringifyByChar(u)}function n(u,p){for(var c=0;c<u.length;c++)p[c]=u[c];return p}s.applyFromCharCode=L;var g={};g.string={string:d,array:function(u){return h(u,new Array(u.length))},arraybuffer:function(u){return g.string.uint8array(u).buffer},uint8array:function(u){return h(u,new Uint8Array(u.length))},nodebuffer:function(u){return h(u,a.allocBuffer(u.length))}},g.array={string:L,array:d,arraybuffer:function(u){return new Uint8Array(u).buffer},uint8array:function(u){return new Uint8Array(u)},nodebuffer:function(u){return a.newBufferFrom(u)}},g.arraybuffer={string:function(u){return L(new Uint8Array(u))},array:function(u){return n(new Uint8Array(u),new Array(u.byteLength))},arraybuffer:d,uint8array:function(u){return new Uint8Array(u)},nodebuffer:function(u){return a.newBufferFrom(new Uint8Array(u))}},g.uint8array={string:L,array:function(u){return n(u,new Array(u.length))},arraybuffer:function(u){return u.buffer},uint8array:d,nodebuffer:function(u){return a.newBufferFrom(u)}},g.nodebuffer={string:L,array:function(u){return n(u,new Array(u.length))},arraybuffer:function(u){return g.nodebuffer.uint8array(u).buffer},uint8array:function(u){return n(u,new Uint8Array(u.length))},nodebuffer:d},s.transformTo=function(u,p){if(p=p||"",!u)return p;s.checkSupport(u);var c=s.getTypeOf(p);return g[c][u](p)},s.resolve=function(u){for(var p=u.split("/"),c=[],v=0;v<p.length;v++){var w=p[v];w==="."||w===""&&v!==0&&v!==p.length-1||(w===".."?c.pop():c.push(w))}return c.join("/")},s.getTypeOf=function(u){if(typeof u=="string")return"string";var p=Object.prototype.toString.call(u);return p==="[object Array]"?"array":e.nodebuffer&&a.isBuffer(u)?"nodebuffer":e.uint8array&&p==="[object Uint8Array]"?"uint8array":e.arraybuffer&&p==="[object ArrayBuffer]"?"arraybuffer":void 0},s.checkSupport=function(u){if(!e[u.toLowerCase()])throw new Error(u+" is not supported by this platform")},s.MAX_VALUE_16BITS=65535,s.MAX_VALUE_32BITS=-1,s.pretty=function(u){var p,c,v="";for(c=0;c<(u||"").length;c++)v+="\\x"+((p=u.charCodeAt(c))<16?"0":"")+p.toString(16).toUpperCase();return v},s.delay=function(u,p,c){setImmediate(function(){u.apply(c||null,p||[])})},s.inherits=function(u,p){function c(){}c.prototype=p.prototype,u.prototype=new c},s.extend=function(){var u,p,c={};for(u=0;u<arguments.length;u++)for(p in arguments[u])Object.prototype.hasOwnProperty.call(arguments[u],p)&&c[p]===void 0&&(c[p]=arguments[u][p]);return c},s.prepareContent=function(u,p,c,v,w){return l.Promise.resolve(p).then(function(b){return e.blob&&(b instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(b))!==-1)?Blob.prototype.arrayBuffer!==void 0?b.arrayBuffer():typeof FileReader<"u"?new l.Promise(function(y,M){var D=new FileReader;D.onload=function(_){y(_.target.result)},D.onerror=function(_){M(_.target.error)},D.readAsArrayBuffer(b)}):l.Promise.reject(new Error(u+" is a Blob, but we have no way of reading it.")):b}).then(function(b){var y=s.getTypeOf(b);return y?(y==="arraybuffer"?b=s.transformTo("uint8array",b):y==="string"&&(w?b=o.decode(b):c&&v!==!0&&(b=(function(M){return h(M,e.uint8array?new Uint8Array(M.length):new Array(M.length))})(b))),b):l.Promise.reject(new Error("Can't read the data of '"+u+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(f,t,s){"use strict";var e=f("./reader/readerFor"),o=f("./utils"),a=f("./signature"),l=f("./zipEntry"),d=f("./support");function h(m){this.files=[],this.loadOptions=m}h.prototype={checkSignature:function(m){if(!this.reader.readAndCheckSignature(m)){this.reader.index-=4;var L=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+o.pretty(L)+", expected "+o.pretty(m)+")")}},isSignature:function(m,L){var n=this.reader.index;this.reader.setIndex(m);var g=this.reader.readString(4)===L;return this.reader.setIndex(n),g},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var m=this.reader.readData(this.zipCommentLength),L=d.uint8array?"uint8array":"array",n=o.transformTo(L,m);this.zipComment=this.loadOptions.decodeFileName(n)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var m,L,n,g=this.zip64EndOfCentralSize-44;0<g;)m=this.reader.readInt(2),L=this.reader.readInt(4),n=this.reader.readData(L),this.zip64ExtensibleData[m]={id:m,length:L,value:n}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var m,L;for(m=0;m<this.files.length;m++)L=this.files[m],this.reader.setIndex(L.localHeaderOffset),this.checkSignature(a.LOCAL_FILE_HEADER),L.readLocalPart(this.reader),L.handleUTF8(),L.processAttributes()},readCentralDir:function(){var m;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER);)(m=new l({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(m);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var m=this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END);if(m<0)throw this.isSignature(0,a.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(m);var L=m;if(this.checkSignature(a.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===o.MAX_VALUE_16BITS||this.diskWithCentralDirStart===o.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===o.MAX_VALUE_16BITS||this.centralDirRecords===o.MAX_VALUE_16BITS||this.centralDirSize===o.MAX_VALUE_32BITS||this.centralDirOffset===o.MAX_VALUE_32BITS){if(this.zip64=!0,(m=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(m),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,a.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var n=this.centralDirOffset+this.centralDirSize;this.zip64&&(n+=20,n+=12+this.zip64EndOfCentralSize);var g=L-n;if(0<g)this.isSignature(L,a.CENTRAL_FILE_HEADER)||(this.reader.zero=g);else if(g<0)throw new Error("Corrupted zip: missing "+Math.abs(g)+" bytes.")},prepareReader:function(m){this.reader=e(m)},load:function(m){this.prepareReader(m),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=h},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(f,t,s){"use strict";var e=f("./reader/readerFor"),o=f("./utils"),a=f("./compressedObject"),l=f("./crc32"),d=f("./utf8"),h=f("./compressions"),m=f("./support");function L(n,g){this.options=n,this.loadOptions=g}L.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(n){var g,u;if(n.skip(22),this.fileNameLength=n.readInt(2),u=n.readInt(2),this.fileName=n.readData(this.fileNameLength),n.skip(u),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((g=(function(p){for(var c in h)if(Object.prototype.hasOwnProperty.call(h,c)&&h[c].magic===p)return h[c];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+o.pretty(this.compressionMethod)+" unknown (inner file : "+o.transformTo("string",this.fileName)+")");this.decompressed=new a(this.compressedSize,this.uncompressedSize,this.crc32,g,n.readData(this.compressedSize))},readCentralPart:function(n){this.versionMadeBy=n.readInt(2),n.skip(2),this.bitFlag=n.readInt(2),this.compressionMethod=n.readString(2),this.date=n.readDate(),this.crc32=n.readInt(4),this.compressedSize=n.readInt(4),this.uncompressedSize=n.readInt(4);var g=n.readInt(2);if(this.extraFieldsLength=n.readInt(2),this.fileCommentLength=n.readInt(2),this.diskNumberStart=n.readInt(2),this.internalFileAttributes=n.readInt(2),this.externalFileAttributes=n.readInt(4),this.localHeaderOffset=n.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");n.skip(g),this.readExtraFields(n),this.parseZIP64ExtraField(n),this.fileComment=n.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var n=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),n==0&&(this.dosPermissions=63&this.externalFileAttributes),n==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var n=e(this.extraFields[1].value);this.uncompressedSize===o.MAX_VALUE_32BITS&&(this.uncompressedSize=n.readInt(8)),this.compressedSize===o.MAX_VALUE_32BITS&&(this.compressedSize=n.readInt(8)),this.localHeaderOffset===o.MAX_VALUE_32BITS&&(this.localHeaderOffset=n.readInt(8)),this.diskNumberStart===o.MAX_VALUE_32BITS&&(this.diskNumberStart=n.readInt(4))}},readExtraFields:function(n){var g,u,p,c=n.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});n.index+4<c;)g=n.readInt(2),u=n.readInt(2),p=n.readData(u),this.extraFields[g]={id:g,length:u,value:p};n.setIndex(c)},handleUTF8:function(){var n=m.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=d.utf8decode(this.fileName),this.fileCommentStr=d.utf8decode(this.fileComment);else{var g=this.findExtraFieldUnicodePath();if(g!==null)this.fileNameStr=g;else{var u=o.transformTo(n,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(u)}var p=this.findExtraFieldUnicodeComment();if(p!==null)this.fileCommentStr=p;else{var c=o.transformTo(n,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(c)}}},findExtraFieldUnicodePath:function(){var n=this.extraFields[28789];if(n){var g=e(n.value);return g.readInt(1)!==1||l(this.fileName)!==g.readInt(4)?null:d.utf8decode(g.readData(n.length-5))}return null},findExtraFieldUnicodeComment:function(){var n=this.extraFields[25461];if(n){var g=e(n.value);return g.readInt(1)!==1||l(this.fileComment)!==g.readInt(4)?null:d.utf8decode(g.readData(n.length-5))}return null}},t.exports=L},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(f,t,s){"use strict";function e(g,u,p){this.name=g,this.dir=p.dir,this.date=p.date,this.comment=p.comment,this.unixPermissions=p.unixPermissions,this.dosPermissions=p.dosPermissions,this._data=u,this._dataBinary=p.binary,this.options={compression:p.compression,compressionOptions:p.compressionOptions}}var o=f("./stream/StreamHelper"),a=f("./stream/DataWorker"),l=f("./utf8"),d=f("./compressedObject"),h=f("./stream/GenericWorker");e.prototype={internalStream:function(g){var u=null,p="string";try{if(!g)throw new Error("No output type specified.");var c=(p=g.toLowerCase())==="string"||p==="text";p!=="binarystring"&&p!=="text"||(p="string"),u=this._decompressWorker();var v=!this._dataBinary;v&&!c&&(u=u.pipe(new l.Utf8EncodeWorker)),!v&&c&&(u=u.pipe(new l.Utf8DecodeWorker))}catch(w){(u=new h("error")).error(w)}return new o(u,p,"")},async:function(g,u){return this.internalStream(g).accumulate(u)},nodeStream:function(g,u){return this.internalStream(g||"nodebuffer").toNodejsStream(u)},_compressWorker:function(g,u){if(this._data instanceof d&&this._data.compression.magic===g.magic)return this._data.getCompressedWorker();var p=this._decompressWorker();return this._dataBinary||(p=p.pipe(new l.Utf8EncodeWorker)),d.createWorkerFrom(p,g,u)},_decompressWorker:function(){return this._data instanceof d?this._data.getContentWorker():this._data instanceof h?this._data:new a(this._data)}};for(var m=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],L=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},n=0;n<m.length;n++)e.prototype[m[n]]=L;t.exports=e},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(f,t,s){(function(e){"use strict";var o,a,l=e.MutationObserver||e.WebKitMutationObserver;if(l){var d=0,h=new l(g),m=e.document.createTextNode("");h.observe(m,{characterData:!0}),o=function(){m.data=d=++d%2}}else if(e.setImmediate||e.MessageChannel===void 0)o="document"in e&&"onreadystatechange"in e.document.createElement("script")?function(){var u=e.document.createElement("script");u.onreadystatechange=function(){g(),u.onreadystatechange=null,u.parentNode.removeChild(u),u=null},e.document.documentElement.appendChild(u)}:function(){setTimeout(g,0)};else{var L=new e.MessageChannel;L.port1.onmessage=g,o=function(){L.port2.postMessage(0)}}var n=[];function g(){var u,p;a=!0;for(var c=n.length;c;){for(p=n,n=[],u=-1;++u<c;)p[u]();c=n.length}a=!1}t.exports=function(u){n.push(u)!==1||a||o()}}).call(this,typeof global<"u"?global:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(f,t,s){"use strict";var e=f("immediate");function o(){}var a={},l=["REJECTED"],d=["FULFILLED"],h=["PENDING"];function m(c){if(typeof c!="function")throw new TypeError("resolver must be a function");this.state=h,this.queue=[],this.outcome=void 0,c!==o&&u(this,c)}function L(c,v,w){this.promise=c,typeof v=="function"&&(this.onFulfilled=v,this.callFulfilled=this.otherCallFulfilled),typeof w=="function"&&(this.onRejected=w,this.callRejected=this.otherCallRejected)}function n(c,v,w){e(function(){var b;try{b=v(w)}catch(y){return a.reject(c,y)}b===c?a.reject(c,new TypeError("Cannot resolve promise with itself")):a.resolve(c,b)})}function g(c){var v=c&&c.then;if(c&&(typeof c=="object"||typeof c=="function")&&typeof v=="function")return function(){v.apply(c,arguments)}}function u(c,v){var w=!1;function b(D){w||(w=!0,a.reject(c,D))}function y(D){w||(w=!0,a.resolve(c,D))}var M=p(function(){v(y,b)});M.status==="error"&&b(M.value)}function p(c,v){var w={};try{w.value=c(v),w.status="success"}catch(b){w.status="error",w.value=b}return w}(t.exports=m).prototype.finally=function(c){if(typeof c!="function")return this;var v=this.constructor;return this.then(function(w){return v.resolve(c()).then(function(){return w})},function(w){return v.resolve(c()).then(function(){throw w})})},m.prototype.catch=function(c){return this.then(null,c)},m.prototype.then=function(c,v){if(typeof c!="function"&&this.state===d||typeof v!="function"&&this.state===l)return this;var w=new this.constructor(o);return this.state!==h?n(w,this.state===d?c:v,this.outcome):this.queue.push(new L(w,c,v)),w},L.prototype.callFulfilled=function(c){a.resolve(this.promise,c)},L.prototype.otherCallFulfilled=function(c){n(this.promise,this.onFulfilled,c)},L.prototype.callRejected=function(c){a.reject(this.promise,c)},L.prototype.otherCallRejected=function(c){n(this.promise,this.onRejected,c)},a.resolve=function(c,v){var w=p(g,v);if(w.status==="error")return a.reject(c,w.value);var b=w.value;if(b)u(c,b);else{c.state=d,c.outcome=v;for(var y=-1,M=c.queue.length;++y<M;)c.queue[y].callFulfilled(v)}return c},a.reject=function(c,v){c.state=l,c.outcome=v;for(var w=-1,b=c.queue.length;++w<b;)c.queue[w].callRejected(v);return c},m.resolve=function(c){return c instanceof this?c:a.resolve(new this(o),c)},m.reject=function(c){var v=new this(o);return a.reject(v,c)},m.all=function(c){var v=this;if(Object.prototype.toString.call(c)!=="[object Array]")return this.reject(new TypeError("must be an array"));var w=c.length,b=!1;if(!w)return this.resolve([]);for(var y=new Array(w),M=0,D=-1,_=new this(o);++D<w;)A(c[D],D);return _;function A(z,Y){v.resolve(z).then(function(C){y[Y]=C,++M!==w||b||(b=!0,a.resolve(_,y))},function(C){b||(b=!0,a.reject(_,C))})}},m.race=function(c){var v=this;if(Object.prototype.toString.call(c)!=="[object Array]")return this.reject(new TypeError("must be an array"));var w=c.length,b=!1;if(!w)return this.resolve([]);for(var y=-1,M=new this(o);++y<w;)D=c[y],v.resolve(D).then(function(_){b||(b=!0,a.resolve(M,_))},function(_){b||(b=!0,a.reject(M,_))});var D;return M}},{immediate:36}],38:[function(f,t,s){"use strict";var e={};(0,f("./lib/utils/common").assign)(e,f("./lib/deflate"),f("./lib/inflate"),f("./lib/zlib/constants")),t.exports=e},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(f,t,s){"use strict";var e=f("./zlib/deflate"),o=f("./utils/common"),a=f("./utils/strings"),l=f("./zlib/messages"),d=f("./zlib/zstream"),h=Object.prototype.toString,m=0,L=-1,n=0,g=8;function u(c){if(!(this instanceof u))return new u(c);this.options=o.assign({level:L,method:g,chunkSize:16384,windowBits:15,memLevel:8,strategy:n,to:""},c||{});var v=this.options;v.raw&&0<v.windowBits?v.windowBits=-v.windowBits:v.gzip&&0<v.windowBits&&v.windowBits<16&&(v.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new d,this.strm.avail_out=0;var w=e.deflateInit2(this.strm,v.level,v.method,v.windowBits,v.memLevel,v.strategy);if(w!==m)throw new Error(l[w]);if(v.header&&e.deflateSetHeader(this.strm,v.header),v.dictionary){var b;if(b=typeof v.dictionary=="string"?a.string2buf(v.dictionary):h.call(v.dictionary)==="[object ArrayBuffer]"?new Uint8Array(v.dictionary):v.dictionary,(w=e.deflateSetDictionary(this.strm,b))!==m)throw new Error(l[w]);this._dict_set=!0}}function p(c,v){var w=new u(v);if(w.push(c,!0),w.err)throw w.msg||l[w.err];return w.result}u.prototype.push=function(c,v){var w,b,y=this.strm,M=this.options.chunkSize;if(this.ended)return!1;b=v===~~v?v:v===!0?4:0,typeof c=="string"?y.input=a.string2buf(c):h.call(c)==="[object ArrayBuffer]"?y.input=new Uint8Array(c):y.input=c,y.next_in=0,y.avail_in=y.input.length;do{if(y.avail_out===0&&(y.output=new o.Buf8(M),y.next_out=0,y.avail_out=M),(w=e.deflate(y,b))!==1&&w!==m)return this.onEnd(w),!(this.ended=!0);y.avail_out!==0&&(y.avail_in!==0||b!==4&&b!==2)||(this.options.to==="string"?this.onData(a.buf2binstring(o.shrinkBuf(y.output,y.next_out))):this.onData(o.shrinkBuf(y.output,y.next_out)))}while((0<y.avail_in||y.avail_out===0)&&w!==1);return b===4?(w=e.deflateEnd(this.strm),this.onEnd(w),this.ended=!0,w===m):b!==2||(this.onEnd(m),!(y.avail_out=0))},u.prototype.onData=function(c){this.chunks.push(c)},u.prototype.onEnd=function(c){c===m&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=o.flattenChunks(this.chunks)),this.chunks=[],this.err=c,this.msg=this.strm.msg},s.Deflate=u,s.deflate=p,s.deflateRaw=function(c,v){return(v=v||{}).raw=!0,p(c,v)},s.gzip=function(c,v){return(v=v||{}).gzip=!0,p(c,v)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(f,t,s){"use strict";var e=f("./zlib/inflate"),o=f("./utils/common"),a=f("./utils/strings"),l=f("./zlib/constants"),d=f("./zlib/messages"),h=f("./zlib/zstream"),m=f("./zlib/gzheader"),L=Object.prototype.toString;function n(u){if(!(this instanceof n))return new n(u);this.options=o.assign({chunkSize:16384,windowBits:0,to:""},u||{});var p=this.options;p.raw&&0<=p.windowBits&&p.windowBits<16&&(p.windowBits=-p.windowBits,p.windowBits===0&&(p.windowBits=-15)),!(0<=p.windowBits&&p.windowBits<16)||u&&u.windowBits||(p.windowBits+=32),15<p.windowBits&&p.windowBits<48&&(15&p.windowBits)==0&&(p.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new h,this.strm.avail_out=0;var c=e.inflateInit2(this.strm,p.windowBits);if(c!==l.Z_OK)throw new Error(d[c]);this.header=new m,e.inflateGetHeader(this.strm,this.header)}function g(u,p){var c=new n(p);if(c.push(u,!0),c.err)throw c.msg||d[c.err];return c.result}n.prototype.push=function(u,p){var c,v,w,b,y,M,D=this.strm,_=this.options.chunkSize,A=this.options.dictionary,z=!1;if(this.ended)return!1;v=p===~~p?p:p===!0?l.Z_FINISH:l.Z_NO_FLUSH,typeof u=="string"?D.input=a.binstring2buf(u):L.call(u)==="[object ArrayBuffer]"?D.input=new Uint8Array(u):D.input=u,D.next_in=0,D.avail_in=D.input.length;do{if(D.avail_out===0&&(D.output=new o.Buf8(_),D.next_out=0,D.avail_out=_),(c=e.inflate(D,l.Z_NO_FLUSH))===l.Z_NEED_DICT&&A&&(M=typeof A=="string"?a.string2buf(A):L.call(A)==="[object ArrayBuffer]"?new Uint8Array(A):A,c=e.inflateSetDictionary(this.strm,M)),c===l.Z_BUF_ERROR&&z===!0&&(c=l.Z_OK,z=!1),c!==l.Z_STREAM_END&&c!==l.Z_OK)return this.onEnd(c),!(this.ended=!0);D.next_out&&(D.avail_out!==0&&c!==l.Z_STREAM_END&&(D.avail_in!==0||v!==l.Z_FINISH&&v!==l.Z_SYNC_FLUSH)||(this.options.to==="string"?(w=a.utf8border(D.output,D.next_out),b=D.next_out-w,y=a.buf2string(D.output,w),D.next_out=b,D.avail_out=_-b,b&&o.arraySet(D.output,D.output,w,b,0),this.onData(y)):this.onData(o.shrinkBuf(D.output,D.next_out)))),D.avail_in===0&&D.avail_out===0&&(z=!0)}while((0<D.avail_in||D.avail_out===0)&&c!==l.Z_STREAM_END);return c===l.Z_STREAM_END&&(v=l.Z_FINISH),v===l.Z_FINISH?(c=e.inflateEnd(this.strm),this.onEnd(c),this.ended=!0,c===l.Z_OK):v!==l.Z_SYNC_FLUSH||(this.onEnd(l.Z_OK),!(D.avail_out=0))},n.prototype.onData=function(u){this.chunks.push(u)},n.prototype.onEnd=function(u){u===l.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=o.flattenChunks(this.chunks)),this.chunks=[],this.err=u,this.msg=this.strm.msg},s.Inflate=n,s.inflate=g,s.inflateRaw=function(u,p){return(p=p||{}).raw=!0,g(u,p)},s.ungzip=g},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(f,t,s){"use strict";var e=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";s.assign=function(l){for(var d=Array.prototype.slice.call(arguments,1);d.length;){var h=d.shift();if(h){if(typeof h!="object")throw new TypeError(h+"must be non-object");for(var m in h)h.hasOwnProperty(m)&&(l[m]=h[m])}}return l},s.shrinkBuf=function(l,d){return l.length===d?l:l.subarray?l.subarray(0,d):(l.length=d,l)};var o={arraySet:function(l,d,h,m,L){if(d.subarray&&l.subarray)l.set(d.subarray(h,h+m),L);else for(var n=0;n<m;n++)l[L+n]=d[h+n]},flattenChunks:function(l){var d,h,m,L,n,g;for(d=m=0,h=l.length;d<h;d++)m+=l[d].length;for(g=new Uint8Array(m),d=L=0,h=l.length;d<h;d++)n=l[d],g.set(n,L),L+=n.length;return g}},a={arraySet:function(l,d,h,m,L){for(var n=0;n<m;n++)l[L+n]=d[h+n]},flattenChunks:function(l){return[].concat.apply([],l)}};s.setTyped=function(l){l?(s.Buf8=Uint8Array,s.Buf16=Uint16Array,s.Buf32=Int32Array,s.assign(s,o)):(s.Buf8=Array,s.Buf16=Array,s.Buf32=Array,s.assign(s,a))},s.setTyped(e)},{}],42:[function(f,t,s){"use strict";var e=f("./common"),o=!0,a=!0;try{String.fromCharCode.apply(null,[0])}catch{o=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{a=!1}for(var l=new e.Buf8(256),d=0;d<256;d++)l[d]=252<=d?6:248<=d?5:240<=d?4:224<=d?3:192<=d?2:1;function h(m,L){if(L<65537&&(m.subarray&&a||!m.subarray&&o))return String.fromCharCode.apply(null,e.shrinkBuf(m,L));for(var n="",g=0;g<L;g++)n+=String.fromCharCode(m[g]);return n}l[254]=l[254]=1,s.string2buf=function(m){var L,n,g,u,p,c=m.length,v=0;for(u=0;u<c;u++)(64512&(n=m.charCodeAt(u)))==55296&&u+1<c&&(64512&(g=m.charCodeAt(u+1)))==56320&&(n=65536+(n-55296<<10)+(g-56320),u++),v+=n<128?1:n<2048?2:n<65536?3:4;for(L=new e.Buf8(v),u=p=0;p<v;u++)(64512&(n=m.charCodeAt(u)))==55296&&u+1<c&&(64512&(g=m.charCodeAt(u+1)))==56320&&(n=65536+(n-55296<<10)+(g-56320),u++),n<128?L[p++]=n:(n<2048?L[p++]=192|n>>>6:(n<65536?L[p++]=224|n>>>12:(L[p++]=240|n>>>18,L[p++]=128|n>>>12&63),L[p++]=128|n>>>6&63),L[p++]=128|63&n);return L},s.buf2binstring=function(m){return h(m,m.length)},s.binstring2buf=function(m){for(var L=new e.Buf8(m.length),n=0,g=L.length;n<g;n++)L[n]=m.charCodeAt(n);return L},s.buf2string=function(m,L){var n,g,u,p,c=L||m.length,v=new Array(2*c);for(n=g=0;n<c;)if((u=m[n++])<128)v[g++]=u;else if(4<(p=l[u]))v[g++]=65533,n+=p-1;else{for(u&=p===2?31:p===3?15:7;1<p&&n<c;)u=u<<6|63&m[n++],p--;1<p?v[g++]=65533:u<65536?v[g++]=u:(u-=65536,v[g++]=55296|u>>10&1023,v[g++]=56320|1023&u)}return h(v,g)},s.utf8border=function(m,L){var n;for((L=L||m.length)>m.length&&(L=m.length),n=L-1;0<=n&&(192&m[n])==128;)n--;return n<0||n===0?L:n+l[m[n]]>L?n:L}},{"./common":41}],43:[function(f,t,s){"use strict";t.exports=function(e,o,a,l){for(var d=65535&e|0,h=e>>>16&65535|0,m=0;a!==0;){for(a-=m=2e3<a?2e3:a;h=h+(d=d+o[l++]|0)|0,--m;);d%=65521,h%=65521}return d|h<<16|0}},{}],44:[function(f,t,s){"use strict";t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(f,t,s){"use strict";var e=(function(){for(var o,a=[],l=0;l<256;l++){o=l;for(var d=0;d<8;d++)o=1&o?3988292384^o>>>1:o>>>1;a[l]=o}return a})();t.exports=function(o,a,l,d){var h=e,m=d+l;o^=-1;for(var L=d;L<m;L++)o=o>>>8^h[255&(o^a[L])];return-1^o}},{}],46:[function(f,t,s){"use strict";var e,o=f("../utils/common"),a=f("./trees"),l=f("./adler32"),d=f("./crc32"),h=f("./messages"),m=0,L=4,n=0,g=-2,u=-1,p=4,c=2,v=8,w=9,b=286,y=30,M=19,D=2*b+1,_=15,A=3,z=258,Y=z+A+1,C=42,F=113,i=1,B=2,$=3,U=4;function J(r,T){return r.msg=h[T],T}function q(r){return(r<<1)-(4<r?9:0)}function K(r){for(var T=r.length;0<=--T;)r[T]=0}function R(r){var T=r.state,E=T.pending;E>r.avail_out&&(E=r.avail_out),E!==0&&(o.arraySet(r.output,T.pending_buf,T.pending_out,E,r.next_out),r.next_out+=E,T.pending_out+=E,r.total_out+=E,r.avail_out-=E,T.pending-=E,T.pending===0&&(T.pending_out=0))}function P(r,T){a._tr_flush_block(r,0<=r.block_start?r.block_start:-1,r.strstart-r.block_start,T),r.block_start=r.strstart,R(r.strm)}function Z(r,T){r.pending_buf[r.pending++]=T}function V(r,T){r.pending_buf[r.pending++]=T>>>8&255,r.pending_buf[r.pending++]=255&T}function O(r,T){var E,I,x=r.max_chain_length,S=r.strstart,H=r.prev_length,N=r.nice_match,k=r.strstart>r.w_size-Y?r.strstart-(r.w_size-Y):0,W=r.window,X=r.w_mask,G=r.prev,j=r.strstart+z,fe=W[S+H-1],ae=W[S+H];r.prev_length>=r.good_match&&(x>>=2),N>r.lookahead&&(N=r.lookahead);do if(W[(E=T)+H]===ae&&W[E+H-1]===fe&&W[E]===W[S]&&W[++E]===W[S+1]){S+=2,E++;do;while(W[++S]===W[++E]&&W[++S]===W[++E]&&W[++S]===W[++E]&&W[++S]===W[++E]&&W[++S]===W[++E]&&W[++S]===W[++E]&&W[++S]===W[++E]&&W[++S]===W[++E]&&S<j);if(I=z-(j-S),S=j-z,H<I){if(r.match_start=T,N<=(H=I))break;fe=W[S+H-1],ae=W[S+H]}}while((T=G[T&X])>k&&--x!=0);return H<=r.lookahead?H:r.lookahead}function te(r){var T,E,I,x,S,H,N,k,W,X,G=r.w_size;do{if(x=r.window_size-r.lookahead-r.strstart,r.strstart>=G+(G-Y)){for(o.arraySet(r.window,r.window,G,G,0),r.match_start-=G,r.strstart-=G,r.block_start-=G,T=E=r.hash_size;I=r.head[--T],r.head[T]=G<=I?I-G:0,--E;);for(T=E=G;I=r.prev[--T],r.prev[T]=G<=I?I-G:0,--E;);x+=G}if(r.strm.avail_in===0)break;if(H=r.strm,N=r.window,k=r.strstart+r.lookahead,W=x,X=void 0,X=H.avail_in,W<X&&(X=W),E=X===0?0:(H.avail_in-=X,o.arraySet(N,H.input,H.next_in,X,k),H.state.wrap===1?H.adler=l(H.adler,N,X,k):H.state.wrap===2&&(H.adler=d(H.adler,N,X,k)),H.next_in+=X,H.total_in+=X,X),r.lookahead+=E,r.lookahead+r.insert>=A)for(S=r.strstart-r.insert,r.ins_h=r.window[S],r.ins_h=(r.ins_h<<r.hash_shift^r.window[S+1])&r.hash_mask;r.insert&&(r.ins_h=(r.ins_h<<r.hash_shift^r.window[S+A-1])&r.hash_mask,r.prev[S&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=S,S++,r.insert--,!(r.lookahead+r.insert<A)););}while(r.lookahead<Y&&r.strm.avail_in!==0)}function re(r,T){for(var E,I;;){if(r.lookahead<Y){if(te(r),r.lookahead<Y&&T===m)return i;if(r.lookahead===0)break}if(E=0,r.lookahead>=A&&(r.ins_h=(r.ins_h<<r.hash_shift^r.window[r.strstart+A-1])&r.hash_mask,E=r.prev[r.strstart&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=r.strstart),E!==0&&r.strstart-E<=r.w_size-Y&&(r.match_length=O(r,E)),r.match_length>=A)if(I=a._tr_tally(r,r.strstart-r.match_start,r.match_length-A),r.lookahead-=r.match_length,r.match_length<=r.max_lazy_match&&r.lookahead>=A){for(r.match_length--;r.strstart++,r.ins_h=(r.ins_h<<r.hash_shift^r.window[r.strstart+A-1])&r.hash_mask,E=r.prev[r.strstart&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=r.strstart,--r.match_length!=0;);r.strstart++}else r.strstart+=r.match_length,r.match_length=0,r.ins_h=r.window[r.strstart],r.ins_h=(r.ins_h<<r.hash_shift^r.window[r.strstart+1])&r.hash_mask;else I=a._tr_tally(r,0,r.window[r.strstart]),r.lookahead--,r.strstart++;if(I&&(P(r,!1),r.strm.avail_out===0))return i}return r.insert=r.strstart<A-1?r.strstart:A-1,T===L?(P(r,!0),r.strm.avail_out===0?$:U):r.last_lit&&(P(r,!1),r.strm.avail_out===0)?i:B}function Q(r,T){for(var E,I,x;;){if(r.lookahead<Y){if(te(r),r.lookahead<Y&&T===m)return i;if(r.lookahead===0)break}if(E=0,r.lookahead>=A&&(r.ins_h=(r.ins_h<<r.hash_shift^r.window[r.strstart+A-1])&r.hash_mask,E=r.prev[r.strstart&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=r.strstart),r.prev_length=r.match_length,r.prev_match=r.match_start,r.match_length=A-1,E!==0&&r.prev_length<r.max_lazy_match&&r.strstart-E<=r.w_size-Y&&(r.match_length=O(r,E),r.match_length<=5&&(r.strategy===1||r.match_length===A&&4096<r.strstart-r.match_start)&&(r.match_length=A-1)),r.prev_length>=A&&r.match_length<=r.prev_length){for(x=r.strstart+r.lookahead-A,I=a._tr_tally(r,r.strstart-1-r.prev_match,r.prev_length-A),r.lookahead-=r.prev_length-1,r.prev_length-=2;++r.strstart<=x&&(r.ins_h=(r.ins_h<<r.hash_shift^r.window[r.strstart+A-1])&r.hash_mask,E=r.prev[r.strstart&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=r.strstart),--r.prev_length!=0;);if(r.match_available=0,r.match_length=A-1,r.strstart++,I&&(P(r,!1),r.strm.avail_out===0))return i}else if(r.match_available){if((I=a._tr_tally(r,0,r.window[r.strstart-1]))&&P(r,!1),r.strstart++,r.lookahead--,r.strm.avail_out===0)return i}else r.match_available=1,r.strstart++,r.lookahead--}return r.match_available&&(I=a._tr_tally(r,0,r.window[r.strstart-1]),r.match_available=0),r.insert=r.strstart<A-1?r.strstart:A-1,T===L?(P(r,!0),r.strm.avail_out===0?$:U):r.last_lit&&(P(r,!1),r.strm.avail_out===0)?i:B}function ee(r,T,E,I,x){this.good_length=r,this.max_lazy=T,this.nice_length=E,this.max_chain=I,this.func=x}function de(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=v,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new o.Buf16(2*D),this.dyn_dtree=new o.Buf16(2*(2*y+1)),this.bl_tree=new o.Buf16(2*(2*M+1)),K(this.dyn_ltree),K(this.dyn_dtree),K(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new o.Buf16(_+1),this.heap=new o.Buf16(2*b+1),K(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new o.Buf16(2*b+1),K(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function ue(r){var T;return r&&r.state?(r.total_in=r.total_out=0,r.data_type=c,(T=r.state).pending=0,T.pending_out=0,T.wrap<0&&(T.wrap=-T.wrap),T.status=T.wrap?C:F,r.adler=T.wrap===2?0:1,T.last_flush=m,a._tr_init(T),n):J(r,g)}function ke(r){var T=ue(r);return T===n&&(function(E){E.window_size=2*E.w_size,K(E.head),E.max_lazy_match=e[E.level].max_lazy,E.good_match=e[E.level].good_length,E.nice_match=e[E.level].nice_length,E.max_chain_length=e[E.level].max_chain,E.strstart=0,E.block_start=0,E.lookahead=0,E.insert=0,E.match_length=E.prev_length=A-1,E.match_available=0,E.ins_h=0})(r.state),T}function Ae(r,T,E,I,x,S){if(!r)return g;var H=1;if(T===u&&(T=6),I<0?(H=0,I=-I):15<I&&(H=2,I-=16),x<1||w<x||E!==v||I<8||15<I||T<0||9<T||S<0||p<S)return J(r,g);I===8&&(I=9);var N=new de;return(r.state=N).strm=r,N.wrap=H,N.gzhead=null,N.w_bits=I,N.w_size=1<<N.w_bits,N.w_mask=N.w_size-1,N.hash_bits=x+7,N.hash_size=1<<N.hash_bits,N.hash_mask=N.hash_size-1,N.hash_shift=~~((N.hash_bits+A-1)/A),N.window=new o.Buf8(2*N.w_size),N.head=new o.Buf16(N.hash_size),N.prev=new o.Buf16(N.w_size),N.lit_bufsize=1<<x+6,N.pending_buf_size=4*N.lit_bufsize,N.pending_buf=new o.Buf8(N.pending_buf_size),N.d_buf=1*N.lit_bufsize,N.l_buf=3*N.lit_bufsize,N.level=T,N.strategy=S,N.method=E,ke(r)}e=[new ee(0,0,0,0,function(r,T){var E=65535;for(E>r.pending_buf_size-5&&(E=r.pending_buf_size-5);;){if(r.lookahead<=1){if(te(r),r.lookahead===0&&T===m)return i;if(r.lookahead===0)break}r.strstart+=r.lookahead,r.lookahead=0;var I=r.block_start+E;if((r.strstart===0||r.strstart>=I)&&(r.lookahead=r.strstart-I,r.strstart=I,P(r,!1),r.strm.avail_out===0)||r.strstart-r.block_start>=r.w_size-Y&&(P(r,!1),r.strm.avail_out===0))return i}return r.insert=0,T===L?(P(r,!0),r.strm.avail_out===0?$:U):(r.strstart>r.block_start&&(P(r,!1),r.strm.avail_out),i)}),new ee(4,4,8,4,re),new ee(4,5,16,8,re),new ee(4,6,32,32,re),new ee(4,4,16,16,Q),new ee(8,16,32,32,Q),new ee(8,16,128,128,Q),new ee(8,32,128,256,Q),new ee(32,128,258,1024,Q),new ee(32,258,258,4096,Q)],s.deflateInit=function(r,T){return Ae(r,T,v,15,8,0)},s.deflateInit2=Ae,s.deflateReset=ke,s.deflateResetKeep=ue,s.deflateSetHeader=function(r,T){return r&&r.state?r.state.wrap!==2?g:(r.state.gzhead=T,n):g},s.deflate=function(r,T){var E,I,x,S;if(!r||!r.state||5<T||T<0)return r?J(r,g):g;if(I=r.state,!r.output||!r.input&&r.avail_in!==0||I.status===666&&T!==L)return J(r,r.avail_out===0?-5:g);if(I.strm=r,E=I.last_flush,I.last_flush=T,I.status===C)if(I.wrap===2)r.adler=0,Z(I,31),Z(I,139),Z(I,8),I.gzhead?(Z(I,(I.gzhead.text?1:0)+(I.gzhead.hcrc?2:0)+(I.gzhead.extra?4:0)+(I.gzhead.name?8:0)+(I.gzhead.comment?16:0)),Z(I,255&I.gzhead.time),Z(I,I.gzhead.time>>8&255),Z(I,I.gzhead.time>>16&255),Z(I,I.gzhead.time>>24&255),Z(I,I.level===9?2:2<=I.strategy||I.level<2?4:0),Z(I,255&I.gzhead.os),I.gzhead.extra&&I.gzhead.extra.length&&(Z(I,255&I.gzhead.extra.length),Z(I,I.gzhead.extra.length>>8&255)),I.gzhead.hcrc&&(r.adler=d(r.adler,I.pending_buf,I.pending,0)),I.gzindex=0,I.status=69):(Z(I,0),Z(I,0),Z(I,0),Z(I,0),Z(I,0),Z(I,I.level===9?2:2<=I.strategy||I.level<2?4:0),Z(I,3),I.status=F);else{var H=v+(I.w_bits-8<<4)<<8;H|=(2<=I.strategy||I.level<2?0:I.level<6?1:I.level===6?2:3)<<6,I.strstart!==0&&(H|=32),H+=31-H%31,I.status=F,V(I,H),I.strstart!==0&&(V(I,r.adler>>>16),V(I,65535&r.adler)),r.adler=1}if(I.status===69)if(I.gzhead.extra){for(x=I.pending;I.gzindex<(65535&I.gzhead.extra.length)&&(I.pending!==I.pending_buf_size||(I.gzhead.hcrc&&I.pending>x&&(r.adler=d(r.adler,I.pending_buf,I.pending-x,x)),R(r),x=I.pending,I.pending!==I.pending_buf_size));)Z(I,255&I.gzhead.extra[I.gzindex]),I.gzindex++;I.gzhead.hcrc&&I.pending>x&&(r.adler=d(r.adler,I.pending_buf,I.pending-x,x)),I.gzindex===I.gzhead.extra.length&&(I.gzindex=0,I.status=73)}else I.status=73;if(I.status===73)if(I.gzhead.name){x=I.pending;do{if(I.pending===I.pending_buf_size&&(I.gzhead.hcrc&&I.pending>x&&(r.adler=d(r.adler,I.pending_buf,I.pending-x,x)),R(r),x=I.pending,I.pending===I.pending_buf_size)){S=1;break}S=I.gzindex<I.gzhead.name.length?255&I.gzhead.name.charCodeAt(I.gzindex++):0,Z(I,S)}while(S!==0);I.gzhead.hcrc&&I.pending>x&&(r.adler=d(r.adler,I.pending_buf,I.pending-x,x)),S===0&&(I.gzindex=0,I.status=91)}else I.status=91;if(I.status===91)if(I.gzhead.comment){x=I.pending;do{if(I.pending===I.pending_buf_size&&(I.gzhead.hcrc&&I.pending>x&&(r.adler=d(r.adler,I.pending_buf,I.pending-x,x)),R(r),x=I.pending,I.pending===I.pending_buf_size)){S=1;break}S=I.gzindex<I.gzhead.comment.length?255&I.gzhead.comment.charCodeAt(I.gzindex++):0,Z(I,S)}while(S!==0);I.gzhead.hcrc&&I.pending>x&&(r.adler=d(r.adler,I.pending_buf,I.pending-x,x)),S===0&&(I.status=103)}else I.status=103;if(I.status===103&&(I.gzhead.hcrc?(I.pending+2>I.pending_buf_size&&R(r),I.pending+2<=I.pending_buf_size&&(Z(I,255&r.adler),Z(I,r.adler>>8&255),r.adler=0,I.status=F)):I.status=F),I.pending!==0){if(R(r),r.avail_out===0)return I.last_flush=-1,n}else if(r.avail_in===0&&q(T)<=q(E)&&T!==L)return J(r,-5);if(I.status===666&&r.avail_in!==0)return J(r,-5);if(r.avail_in!==0||I.lookahead!==0||T!==m&&I.status!==666){var N=I.strategy===2?(function(k,W){for(var X;;){if(k.lookahead===0&&(te(k),k.lookahead===0)){if(W===m)return i;break}if(k.match_length=0,X=a._tr_tally(k,0,k.window[k.strstart]),k.lookahead--,k.strstart++,X&&(P(k,!1),k.strm.avail_out===0))return i}return k.insert=0,W===L?(P(k,!0),k.strm.avail_out===0?$:U):k.last_lit&&(P(k,!1),k.strm.avail_out===0)?i:B})(I,T):I.strategy===3?(function(k,W){for(var X,G,j,fe,ae=k.window;;){if(k.lookahead<=z){if(te(k),k.lookahead<=z&&W===m)return i;if(k.lookahead===0)break}if(k.match_length=0,k.lookahead>=A&&0<k.strstart&&(G=ae[j=k.strstart-1])===ae[++j]&&G===ae[++j]&&G===ae[++j]){fe=k.strstart+z;do;while(G===ae[++j]&&G===ae[++j]&&G===ae[++j]&&G===ae[++j]&&G===ae[++j]&&G===ae[++j]&&G===ae[++j]&&G===ae[++j]&&j<fe);k.match_length=z-(fe-j),k.match_length>k.lookahead&&(k.match_length=k.lookahead)}if(k.match_length>=A?(X=a._tr_tally(k,1,k.match_length-A),k.lookahead-=k.match_length,k.strstart+=k.match_length,k.match_length=0):(X=a._tr_tally(k,0,k.window[k.strstart]),k.lookahead--,k.strstart++),X&&(P(k,!1),k.strm.avail_out===0))return i}return k.insert=0,W===L?(P(k,!0),k.strm.avail_out===0?$:U):k.last_lit&&(P(k,!1),k.strm.avail_out===0)?i:B})(I,T):e[I.level].func(I,T);if(N!==$&&N!==U||(I.status=666),N===i||N===$)return r.avail_out===0&&(I.last_flush=-1),n;if(N===B&&(T===1?a._tr_align(I):T!==5&&(a._tr_stored_block(I,0,0,!1),T===3&&(K(I.head),I.lookahead===0&&(I.strstart=0,I.block_start=0,I.insert=0))),R(r),r.avail_out===0))return I.last_flush=-1,n}return T!==L?n:I.wrap<=0?1:(I.wrap===2?(Z(I,255&r.adler),Z(I,r.adler>>8&255),Z(I,r.adler>>16&255),Z(I,r.adler>>24&255),Z(I,255&r.total_in),Z(I,r.total_in>>8&255),Z(I,r.total_in>>16&255),Z(I,r.total_in>>24&255)):(V(I,r.adler>>>16),V(I,65535&r.adler)),R(r),0<I.wrap&&(I.wrap=-I.wrap),I.pending!==0?n:1)},s.deflateEnd=function(r){var T;return r&&r.state?(T=r.state.status)!==C&&T!==69&&T!==73&&T!==91&&T!==103&&T!==F&&T!==666?J(r,g):(r.state=null,T===F?J(r,-3):n):g},s.deflateSetDictionary=function(r,T){var E,I,x,S,H,N,k,W,X=T.length;if(!r||!r.state||(S=(E=r.state).wrap)===2||S===1&&E.status!==C||E.lookahead)return g;for(S===1&&(r.adler=l(r.adler,T,X,0)),E.wrap=0,X>=E.w_size&&(S===0&&(K(E.head),E.strstart=0,E.block_start=0,E.insert=0),W=new o.Buf8(E.w_size),o.arraySet(W,T,X-E.w_size,E.w_size,0),T=W,X=E.w_size),H=r.avail_in,N=r.next_in,k=r.input,r.avail_in=X,r.next_in=0,r.input=T,te(E);E.lookahead>=A;){for(I=E.strstart,x=E.lookahead-(A-1);E.ins_h=(E.ins_h<<E.hash_shift^E.window[I+A-1])&E.hash_mask,E.prev[I&E.w_mask]=E.head[E.ins_h],E.head[E.ins_h]=I,I++,--x;);E.strstart=I,E.lookahead=A-1,te(E)}return E.strstart+=E.lookahead,E.block_start=E.strstart,E.insert=E.lookahead,E.lookahead=0,E.match_length=E.prev_length=A-1,E.match_available=0,r.next_in=N,r.input=k,r.avail_in=H,E.wrap=S,n},s.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(f,t,s){"use strict";t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(f,t,s){"use strict";t.exports=function(e,o){var a,l,d,h,m,L,n,g,u,p,c,v,w,b,y,M,D,_,A,z,Y,C,F,i,B;a=e.state,l=e.next_in,i=e.input,d=l+(e.avail_in-5),h=e.next_out,B=e.output,m=h-(o-e.avail_out),L=h+(e.avail_out-257),n=a.dmax,g=a.wsize,u=a.whave,p=a.wnext,c=a.window,v=a.hold,w=a.bits,b=a.lencode,y=a.distcode,M=(1<<a.lenbits)-1,D=(1<<a.distbits)-1;e:do{w<15&&(v+=i[l++]<<w,w+=8,v+=i[l++]<<w,w+=8),_=b[v&M];a:for(;;){if(v>>>=A=_>>>24,w-=A,(A=_>>>16&255)===0)B[h++]=65535&_;else{if(!(16&A)){if((64&A)==0){_=b[(65535&_)+(v&(1<<A)-1)];continue a}if(32&A){a.mode=12;break e}e.msg="invalid literal/length code",a.mode=30;break e}z=65535&_,(A&=15)&&(w<A&&(v+=i[l++]<<w,w+=8),z+=v&(1<<A)-1,v>>>=A,w-=A),w<15&&(v+=i[l++]<<w,w+=8,v+=i[l++]<<w,w+=8),_=y[v&D];t:for(;;){if(v>>>=A=_>>>24,w-=A,!(16&(A=_>>>16&255))){if((64&A)==0){_=y[(65535&_)+(v&(1<<A)-1)];continue t}e.msg="invalid distance code",a.mode=30;break e}if(Y=65535&_,w<(A&=15)&&(v+=i[l++]<<w,(w+=8)<A&&(v+=i[l++]<<w,w+=8)),n<(Y+=v&(1<<A)-1)){e.msg="invalid distance too far back",a.mode=30;break e}if(v>>>=A,w-=A,(A=h-m)<Y){if(u<(A=Y-A)&&a.sane){e.msg="invalid distance too far back",a.mode=30;break e}if(F=c,(C=0)===p){if(C+=g-A,A<z){for(z-=A;B[h++]=c[C++],--A;);C=h-Y,F=B}}else if(p<A){if(C+=g+p-A,(A-=p)<z){for(z-=A;B[h++]=c[C++],--A;);if(C=0,p<z){for(z-=A=p;B[h++]=c[C++],--A;);C=h-Y,F=B}}}else if(C+=p-A,A<z){for(z-=A;B[h++]=c[C++],--A;);C=h-Y,F=B}for(;2<z;)B[h++]=F[C++],B[h++]=F[C++],B[h++]=F[C++],z-=3;z&&(B[h++]=F[C++],1<z&&(B[h++]=F[C++]))}else{for(C=h-Y;B[h++]=B[C++],B[h++]=B[C++],B[h++]=B[C++],2<(z-=3););z&&(B[h++]=B[C++],1<z&&(B[h++]=B[C++]))}break}}break}}while(l<d&&h<L);l-=z=w>>3,v&=(1<<(w-=z<<3))-1,e.next_in=l,e.next_out=h,e.avail_in=l<d?d-l+5:5-(l-d),e.avail_out=h<L?L-h+257:257-(h-L),a.hold=v,a.bits=w}},{}],49:[function(f,t,s){"use strict";var e=f("../utils/common"),o=f("./adler32"),a=f("./crc32"),l=f("./inffast"),d=f("./inftrees"),h=1,m=2,L=0,n=-2,g=1,u=852,p=592;function c(C){return(C>>>24&255)+(C>>>8&65280)+((65280&C)<<8)+((255&C)<<24)}function v(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new e.Buf16(320),this.work=new e.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function w(C){var F;return C&&C.state?(F=C.state,C.total_in=C.total_out=F.total=0,C.msg="",F.wrap&&(C.adler=1&F.wrap),F.mode=g,F.last=0,F.havedict=0,F.dmax=32768,F.head=null,F.hold=0,F.bits=0,F.lencode=F.lendyn=new e.Buf32(u),F.distcode=F.distdyn=new e.Buf32(p),F.sane=1,F.back=-1,L):n}function b(C){var F;return C&&C.state?((F=C.state).wsize=0,F.whave=0,F.wnext=0,w(C)):n}function y(C,F){var i,B;return C&&C.state?(B=C.state,F<0?(i=0,F=-F):(i=1+(F>>4),F<48&&(F&=15)),F&&(F<8||15<F)?n:(B.window!==null&&B.wbits!==F&&(B.window=null),B.wrap=i,B.wbits=F,b(C))):n}function M(C,F){var i,B;return C?(B=new v,(C.state=B).window=null,(i=y(C,F))!==L&&(C.state=null),i):n}var D,_,A=!0;function z(C){if(A){var F;for(D=new e.Buf32(512),_=new e.Buf32(32),F=0;F<144;)C.lens[F++]=8;for(;F<256;)C.lens[F++]=9;for(;F<280;)C.lens[F++]=7;for(;F<288;)C.lens[F++]=8;for(d(h,C.lens,0,288,D,0,C.work,{bits:9}),F=0;F<32;)C.lens[F++]=5;d(m,C.lens,0,32,_,0,C.work,{bits:5}),A=!1}C.lencode=D,C.lenbits=9,C.distcode=_,C.distbits=5}function Y(C,F,i,B){var $,U=C.state;return U.window===null&&(U.wsize=1<<U.wbits,U.wnext=0,U.whave=0,U.window=new e.Buf8(U.wsize)),B>=U.wsize?(e.arraySet(U.window,F,i-U.wsize,U.wsize,0),U.wnext=0,U.whave=U.wsize):(B<($=U.wsize-U.wnext)&&($=B),e.arraySet(U.window,F,i-B,$,U.wnext),(B-=$)?(e.arraySet(U.window,F,i-B,B,0),U.wnext=B,U.whave=U.wsize):(U.wnext+=$,U.wnext===U.wsize&&(U.wnext=0),U.whave<U.wsize&&(U.whave+=$))),0}s.inflateReset=b,s.inflateReset2=y,s.inflateResetKeep=w,s.inflateInit=function(C){return M(C,15)},s.inflateInit2=M,s.inflate=function(C,F){var i,B,$,U,J,q,K,R,P,Z,V,O,te,re,Q,ee,de,ue,ke,Ae,r,T,E,I,x=0,S=new e.Buf8(4),H=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!C||!C.state||!C.output||!C.input&&C.avail_in!==0)return n;(i=C.state).mode===12&&(i.mode=13),J=C.next_out,$=C.output,K=C.avail_out,U=C.next_in,B=C.input,q=C.avail_in,R=i.hold,P=i.bits,Z=q,V=K,T=L;e:for(;;)switch(i.mode){case g:if(i.wrap===0){i.mode=13;break}for(;P<16;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}if(2&i.wrap&&R===35615){S[i.check=0]=255&R,S[1]=R>>>8&255,i.check=a(i.check,S,2,0),P=R=0,i.mode=2;break}if(i.flags=0,i.head&&(i.head.done=!1),!(1&i.wrap)||(((255&R)<<8)+(R>>8))%31){C.msg="incorrect header check",i.mode=30;break}if((15&R)!=8){C.msg="unknown compression method",i.mode=30;break}if(P-=4,r=8+(15&(R>>>=4)),i.wbits===0)i.wbits=r;else if(r>i.wbits){C.msg="invalid window size",i.mode=30;break}i.dmax=1<<r,C.adler=i.check=1,i.mode=512&R?10:12,P=R=0;break;case 2:for(;P<16;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}if(i.flags=R,(255&i.flags)!=8){C.msg="unknown compression method",i.mode=30;break}if(57344&i.flags){C.msg="unknown header flags set",i.mode=30;break}i.head&&(i.head.text=R>>8&1),512&i.flags&&(S[0]=255&R,S[1]=R>>>8&255,i.check=a(i.check,S,2,0)),P=R=0,i.mode=3;case 3:for(;P<32;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}i.head&&(i.head.time=R),512&i.flags&&(S[0]=255&R,S[1]=R>>>8&255,S[2]=R>>>16&255,S[3]=R>>>24&255,i.check=a(i.check,S,4,0)),P=R=0,i.mode=4;case 4:for(;P<16;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}i.head&&(i.head.xflags=255&R,i.head.os=R>>8),512&i.flags&&(S[0]=255&R,S[1]=R>>>8&255,i.check=a(i.check,S,2,0)),P=R=0,i.mode=5;case 5:if(1024&i.flags){for(;P<16;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}i.length=R,i.head&&(i.head.extra_len=R),512&i.flags&&(S[0]=255&R,S[1]=R>>>8&255,i.check=a(i.check,S,2,0)),P=R=0}else i.head&&(i.head.extra=null);i.mode=6;case 6:if(1024&i.flags&&(q<(O=i.length)&&(O=q),O&&(i.head&&(r=i.head.extra_len-i.length,i.head.extra||(i.head.extra=new Array(i.head.extra_len)),e.arraySet(i.head.extra,B,U,O,r)),512&i.flags&&(i.check=a(i.check,B,O,U)),q-=O,U+=O,i.length-=O),i.length))break e;i.length=0,i.mode=7;case 7:if(2048&i.flags){if(q===0)break e;for(O=0;r=B[U+O++],i.head&&r&&i.length<65536&&(i.head.name+=String.fromCharCode(r)),r&&O<q;);if(512&i.flags&&(i.check=a(i.check,B,O,U)),q-=O,U+=O,r)break e}else i.head&&(i.head.name=null);i.length=0,i.mode=8;case 8:if(4096&i.flags){if(q===0)break e;for(O=0;r=B[U+O++],i.head&&r&&i.length<65536&&(i.head.comment+=String.fromCharCode(r)),r&&O<q;);if(512&i.flags&&(i.check=a(i.check,B,O,U)),q-=O,U+=O,r)break e}else i.head&&(i.head.comment=null);i.mode=9;case 9:if(512&i.flags){for(;P<16;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}if(R!==(65535&i.check)){C.msg="header crc mismatch",i.mode=30;break}P=R=0}i.head&&(i.head.hcrc=i.flags>>9&1,i.head.done=!0),C.adler=i.check=0,i.mode=12;break;case 10:for(;P<32;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}C.adler=i.check=c(R),P=R=0,i.mode=11;case 11:if(i.havedict===0)return C.next_out=J,C.avail_out=K,C.next_in=U,C.avail_in=q,i.hold=R,i.bits=P,2;C.adler=i.check=1,i.mode=12;case 12:if(F===5||F===6)break e;case 13:if(i.last){R>>>=7&P,P-=7&P,i.mode=27;break}for(;P<3;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}switch(i.last=1&R,P-=1,3&(R>>>=1)){case 0:i.mode=14;break;case 1:if(z(i),i.mode=20,F!==6)break;R>>>=2,P-=2;break e;case 2:i.mode=17;break;case 3:C.msg="invalid block type",i.mode=30}R>>>=2,P-=2;break;case 14:for(R>>>=7&P,P-=7&P;P<32;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}if((65535&R)!=(R>>>16^65535)){C.msg="invalid stored block lengths",i.mode=30;break}if(i.length=65535&R,P=R=0,i.mode=15,F===6)break e;case 15:i.mode=16;case 16:if(O=i.length){if(q<O&&(O=q),K<O&&(O=K),O===0)break e;e.arraySet($,B,U,O,J),q-=O,U+=O,K-=O,J+=O,i.length-=O;break}i.mode=12;break;case 17:for(;P<14;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}if(i.nlen=257+(31&R),R>>>=5,P-=5,i.ndist=1+(31&R),R>>>=5,P-=5,i.ncode=4+(15&R),R>>>=4,P-=4,286<i.nlen||30<i.ndist){C.msg="too many length or distance symbols",i.mode=30;break}i.have=0,i.mode=18;case 18:for(;i.have<i.ncode;){for(;P<3;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}i.lens[H[i.have++]]=7&R,R>>>=3,P-=3}for(;i.have<19;)i.lens[H[i.have++]]=0;if(i.lencode=i.lendyn,i.lenbits=7,E={bits:i.lenbits},T=d(0,i.lens,0,19,i.lencode,0,i.work,E),i.lenbits=E.bits,T){C.msg="invalid code lengths set",i.mode=30;break}i.have=0,i.mode=19;case 19:for(;i.have<i.nlen+i.ndist;){for(;ee=(x=i.lencode[R&(1<<i.lenbits)-1])>>>16&255,de=65535&x,!((Q=x>>>24)<=P);){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}if(de<16)R>>>=Q,P-=Q,i.lens[i.have++]=de;else{if(de===16){for(I=Q+2;P<I;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}if(R>>>=Q,P-=Q,i.have===0){C.msg="invalid bit length repeat",i.mode=30;break}r=i.lens[i.have-1],O=3+(3&R),R>>>=2,P-=2}else if(de===17){for(I=Q+3;P<I;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}P-=Q,r=0,O=3+(7&(R>>>=Q)),R>>>=3,P-=3}else{for(I=Q+7;P<I;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}P-=Q,r=0,O=11+(127&(R>>>=Q)),R>>>=7,P-=7}if(i.have+O>i.nlen+i.ndist){C.msg="invalid bit length repeat",i.mode=30;break}for(;O--;)i.lens[i.have++]=r}}if(i.mode===30)break;if(i.lens[256]===0){C.msg="invalid code -- missing end-of-block",i.mode=30;break}if(i.lenbits=9,E={bits:i.lenbits},T=d(h,i.lens,0,i.nlen,i.lencode,0,i.work,E),i.lenbits=E.bits,T){C.msg="invalid literal/lengths set",i.mode=30;break}if(i.distbits=6,i.distcode=i.distdyn,E={bits:i.distbits},T=d(m,i.lens,i.nlen,i.ndist,i.distcode,0,i.work,E),i.distbits=E.bits,T){C.msg="invalid distances set",i.mode=30;break}if(i.mode=20,F===6)break e;case 20:i.mode=21;case 21:if(6<=q&&258<=K){C.next_out=J,C.avail_out=K,C.next_in=U,C.avail_in=q,i.hold=R,i.bits=P,l(C,V),J=C.next_out,$=C.output,K=C.avail_out,U=C.next_in,B=C.input,q=C.avail_in,R=i.hold,P=i.bits,i.mode===12&&(i.back=-1);break}for(i.back=0;ee=(x=i.lencode[R&(1<<i.lenbits)-1])>>>16&255,de=65535&x,!((Q=x>>>24)<=P);){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}if(ee&&(240&ee)==0){for(ue=Q,ke=ee,Ae=de;ee=(x=i.lencode[Ae+((R&(1<<ue+ke)-1)>>ue)])>>>16&255,de=65535&x,!(ue+(Q=x>>>24)<=P);){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}R>>>=ue,P-=ue,i.back+=ue}if(R>>>=Q,P-=Q,i.back+=Q,i.length=de,ee===0){i.mode=26;break}if(32&ee){i.back=-1,i.mode=12;break}if(64&ee){C.msg="invalid literal/length code",i.mode=30;break}i.extra=15&ee,i.mode=22;case 22:if(i.extra){for(I=i.extra;P<I;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}i.length+=R&(1<<i.extra)-1,R>>>=i.extra,P-=i.extra,i.back+=i.extra}i.was=i.length,i.mode=23;case 23:for(;ee=(x=i.distcode[R&(1<<i.distbits)-1])>>>16&255,de=65535&x,!((Q=x>>>24)<=P);){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}if((240&ee)==0){for(ue=Q,ke=ee,Ae=de;ee=(x=i.distcode[Ae+((R&(1<<ue+ke)-1)>>ue)])>>>16&255,de=65535&x,!(ue+(Q=x>>>24)<=P);){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}R>>>=ue,P-=ue,i.back+=ue}if(R>>>=Q,P-=Q,i.back+=Q,64&ee){C.msg="invalid distance code",i.mode=30;break}i.offset=de,i.extra=15&ee,i.mode=24;case 24:if(i.extra){for(I=i.extra;P<I;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}i.offset+=R&(1<<i.extra)-1,R>>>=i.extra,P-=i.extra,i.back+=i.extra}if(i.offset>i.dmax){C.msg="invalid distance too far back",i.mode=30;break}i.mode=25;case 25:if(K===0)break e;if(O=V-K,i.offset>O){if((O=i.offset-O)>i.whave&&i.sane){C.msg="invalid distance too far back",i.mode=30;break}te=O>i.wnext?(O-=i.wnext,i.wsize-O):i.wnext-O,O>i.length&&(O=i.length),re=i.window}else re=$,te=J-i.offset,O=i.length;for(K<O&&(O=K),K-=O,i.length-=O;$[J++]=re[te++],--O;);i.length===0&&(i.mode=21);break;case 26:if(K===0)break e;$[J++]=i.length,K--,i.mode=21;break;case 27:if(i.wrap){for(;P<32;){if(q===0)break e;q--,R|=B[U++]<<P,P+=8}if(V-=K,C.total_out+=V,i.total+=V,V&&(C.adler=i.check=i.flags?a(i.check,$,V,J-V):o(i.check,$,V,J-V)),V=K,(i.flags?R:c(R))!==i.check){C.msg="incorrect data check",i.mode=30;break}P=R=0}i.mode=28;case 28:if(i.wrap&&i.flags){for(;P<32;){if(q===0)break e;q--,R+=B[U++]<<P,P+=8}if(R!==(4294967295&i.total)){C.msg="incorrect length check",i.mode=30;break}P=R=0}i.mode=29;case 29:T=1;break e;case 30:T=-3;break e;case 31:return-4;default:return n}return C.next_out=J,C.avail_out=K,C.next_in=U,C.avail_in=q,i.hold=R,i.bits=P,(i.wsize||V!==C.avail_out&&i.mode<30&&(i.mode<27||F!==4))&&Y(C,C.output,C.next_out,V-C.avail_out)?(i.mode=31,-4):(Z-=C.avail_in,V-=C.avail_out,C.total_in+=Z,C.total_out+=V,i.total+=V,i.wrap&&V&&(C.adler=i.check=i.flags?a(i.check,$,V,C.next_out-V):o(i.check,$,V,C.next_out-V)),C.data_type=i.bits+(i.last?64:0)+(i.mode===12?128:0)+(i.mode===20||i.mode===15?256:0),(Z==0&&V===0||F===4)&&T===L&&(T=-5),T)},s.inflateEnd=function(C){if(!C||!C.state)return n;var F=C.state;return F.window&&(F.window=null),C.state=null,L},s.inflateGetHeader=function(C,F){var i;return C&&C.state?(2&(i=C.state).wrap)==0?n:((i.head=F).done=!1,L):n},s.inflateSetDictionary=function(C,F){var i,B=F.length;return C&&C.state?(i=C.state).wrap!==0&&i.mode!==11?n:i.mode===11&&o(1,F,B,0)!==i.check?-3:Y(C,F,B,B)?(i.mode=31,-4):(i.havedict=1,L):n},s.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(f,t,s){"use strict";var e=f("../utils/common"),o=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],a=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],l=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],d=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(h,m,L,n,g,u,p,c){var v,w,b,y,M,D,_,A,z,Y=c.bits,C=0,F=0,i=0,B=0,$=0,U=0,J=0,q=0,K=0,R=0,P=null,Z=0,V=new e.Buf16(16),O=new e.Buf16(16),te=null,re=0;for(C=0;C<=15;C++)V[C]=0;for(F=0;F<n;F++)V[m[L+F]]++;for($=Y,B=15;1<=B&&V[B]===0;B--);if(B<$&&($=B),B===0)return g[u++]=20971520,g[u++]=20971520,c.bits=1,0;for(i=1;i<B&&V[i]===0;i++);for($<i&&($=i),C=q=1;C<=15;C++)if(q<<=1,(q-=V[C])<0)return-1;if(0<q&&(h===0||B!==1))return-1;for(O[1]=0,C=1;C<15;C++)O[C+1]=O[C]+V[C];for(F=0;F<n;F++)m[L+F]!==0&&(p[O[m[L+F]]++]=F);if(D=h===0?(P=te=p,19):h===1?(P=o,Z-=257,te=a,re-=257,256):(P=l,te=d,-1),C=i,M=u,J=F=R=0,b=-1,y=(K=1<<(U=$))-1,h===1&&852<K||h===2&&592<K)return 1;for(;;){for(_=C-J,z=p[F]<D?(A=0,p[F]):p[F]>D?(A=te[re+p[F]],P[Z+p[F]]):(A=96,0),v=1<<C-J,i=w=1<<U;g[M+(R>>J)+(w-=v)]=_<<24|A<<16|z|0,w!==0;);for(v=1<<C-1;R&v;)v>>=1;if(v!==0?(R&=v-1,R+=v):R=0,F++,--V[C]==0){if(C===B)break;C=m[L+p[F]]}if($<C&&(R&y)!==b){for(J===0&&(J=$),M+=i,q=1<<(U=C-J);U+J<B&&!((q-=V[U+J])<=0);)U++,q<<=1;if(K+=1<<U,h===1&&852<K||h===2&&592<K)return 1;g[b=R&y]=$<<24|U<<16|M-u|0}}return R!==0&&(g[M+R]=C-J<<24|64<<16|0),c.bits=$,0}},{"../utils/common":41}],51:[function(f,t,s){"use strict";t.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(f,t,s){"use strict";var e=f("../utils/common"),o=0,a=1;function l(x){for(var S=x.length;0<=--S;)x[S]=0}var d=0,h=29,m=256,L=m+1+h,n=30,g=19,u=2*L+1,p=15,c=16,v=7,w=256,b=16,y=17,M=18,D=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],_=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],A=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],z=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],Y=new Array(2*(L+2));l(Y);var C=new Array(2*n);l(C);var F=new Array(512);l(F);var i=new Array(256);l(i);var B=new Array(h);l(B);var $,U,J,q=new Array(n);function K(x,S,H,N,k){this.static_tree=x,this.extra_bits=S,this.extra_base=H,this.elems=N,this.max_length=k,this.has_stree=x&&x.length}function R(x,S){this.dyn_tree=x,this.max_code=0,this.stat_desc=S}function P(x){return x<256?F[x]:F[256+(x>>>7)]}function Z(x,S){x.pending_buf[x.pending++]=255&S,x.pending_buf[x.pending++]=S>>>8&255}function V(x,S,H){x.bi_valid>c-H?(x.bi_buf|=S<<x.bi_valid&65535,Z(x,x.bi_buf),x.bi_buf=S>>c-x.bi_valid,x.bi_valid+=H-c):(x.bi_buf|=S<<x.bi_valid&65535,x.bi_valid+=H)}function O(x,S,H){V(x,H[2*S],H[2*S+1])}function te(x,S){for(var H=0;H|=1&x,x>>>=1,H<<=1,0<--S;);return H>>>1}function re(x,S,H){var N,k,W=new Array(p+1),X=0;for(N=1;N<=p;N++)W[N]=X=X+H[N-1]<<1;for(k=0;k<=S;k++){var G=x[2*k+1];G!==0&&(x[2*k]=te(W[G]++,G))}}function Q(x){var S;for(S=0;S<L;S++)x.dyn_ltree[2*S]=0;for(S=0;S<n;S++)x.dyn_dtree[2*S]=0;for(S=0;S<g;S++)x.bl_tree[2*S]=0;x.dyn_ltree[2*w]=1,x.opt_len=x.static_len=0,x.last_lit=x.matches=0}function ee(x){8<x.bi_valid?Z(x,x.bi_buf):0<x.bi_valid&&(x.pending_buf[x.pending++]=x.bi_buf),x.bi_buf=0,x.bi_valid=0}function de(x,S,H,N){var k=2*S,W=2*H;return x[k]<x[W]||x[k]===x[W]&&N[S]<=N[H]}function ue(x,S,H){for(var N=x.heap[H],k=H<<1;k<=x.heap_len&&(k<x.heap_len&&de(S,x.heap[k+1],x.heap[k],x.depth)&&k++,!de(S,N,x.heap[k],x.depth));)x.heap[H]=x.heap[k],H=k,k<<=1;x.heap[H]=N}function ke(x,S,H){var N,k,W,X,G=0;if(x.last_lit!==0)for(;N=x.pending_buf[x.d_buf+2*G]<<8|x.pending_buf[x.d_buf+2*G+1],k=x.pending_buf[x.l_buf+G],G++,N===0?O(x,k,S):(O(x,(W=i[k])+m+1,S),(X=D[W])!==0&&V(x,k-=B[W],X),O(x,W=P(--N),H),(X=_[W])!==0&&V(x,N-=q[W],X)),G<x.last_lit;);O(x,w,S)}function Ae(x,S){var H,N,k,W=S.dyn_tree,X=S.stat_desc.static_tree,G=S.stat_desc.has_stree,j=S.stat_desc.elems,fe=-1;for(x.heap_len=0,x.heap_max=u,H=0;H<j;H++)W[2*H]!==0?(x.heap[++x.heap_len]=fe=H,x.depth[H]=0):W[2*H+1]=0;for(;x.heap_len<2;)W[2*(k=x.heap[++x.heap_len]=fe<2?++fe:0)]=1,x.depth[k]=0,x.opt_len--,G&&(x.static_len-=X[2*k+1]);for(S.max_code=fe,H=x.heap_len>>1;1<=H;H--)ue(x,W,H);for(k=j;H=x.heap[1],x.heap[1]=x.heap[x.heap_len--],ue(x,W,1),N=x.heap[1],x.heap[--x.heap_max]=H,x.heap[--x.heap_max]=N,W[2*k]=W[2*H]+W[2*N],x.depth[k]=(x.depth[H]>=x.depth[N]?x.depth[H]:x.depth[N])+1,W[2*H+1]=W[2*N+1]=k,x.heap[1]=k++,ue(x,W,1),2<=x.heap_len;);x.heap[--x.heap_max]=x.heap[1],(function(ae,Be){var ua,Me,na,ve,ya,_a,He=Be.dyn_tree,Ga=Be.max_code,Lt=Be.stat_desc.static_tree,It=Be.stat_desc.has_stree,Ct=Be.stat_desc.extra_bits,Va=Be.stat_desc.extra_base,da=Be.stat_desc.max_length,ka=0;for(ve=0;ve<=p;ve++)ae.bl_count[ve]=0;for(He[2*ae.heap[ae.heap_max]+1]=0,ua=ae.heap_max+1;ua<u;ua++)da<(ve=He[2*He[2*(Me=ae.heap[ua])+1]+1]+1)&&(ve=da,ka++),He[2*Me+1]=ve,Ga<Me||(ae.bl_count[ve]++,ya=0,Va<=Me&&(ya=Ct[Me-Va]),_a=He[2*Me],ae.opt_len+=_a*(ve+ya),It&&(ae.static_len+=_a*(Lt[2*Me+1]+ya)));if(ka!==0){do{for(ve=da-1;ae.bl_count[ve]===0;)ve--;ae.bl_count[ve]--,ae.bl_count[ve+1]+=2,ae.bl_count[da]--,ka-=2}while(0<ka);for(ve=da;ve!==0;ve--)for(Me=ae.bl_count[ve];Me!==0;)Ga<(na=ae.heap[--ua])||(He[2*na+1]!==ve&&(ae.opt_len+=(ve-He[2*na+1])*He[2*na],He[2*na+1]=ve),Me--)}})(x,S),re(W,fe,x.bl_count)}function r(x,S,H){var N,k,W=-1,X=S[1],G=0,j=7,fe=4;for(X===0&&(j=138,fe=3),S[2*(H+1)+1]=65535,N=0;N<=H;N++)k=X,X=S[2*(N+1)+1],++G<j&&k===X||(G<fe?x.bl_tree[2*k]+=G:k!==0?(k!==W&&x.bl_tree[2*k]++,x.bl_tree[2*b]++):G<=10?x.bl_tree[2*y]++:x.bl_tree[2*M]++,W=k,fe=(G=0)===X?(j=138,3):k===X?(j=6,3):(j=7,4))}function T(x,S,H){var N,k,W=-1,X=S[1],G=0,j=7,fe=4;for(X===0&&(j=138,fe=3),N=0;N<=H;N++)if(k=X,X=S[2*(N+1)+1],!(++G<j&&k===X)){if(G<fe)for(;O(x,k,x.bl_tree),--G!=0;);else k!==0?(k!==W&&(O(x,k,x.bl_tree),G--),O(x,b,x.bl_tree),V(x,G-3,2)):G<=10?(O(x,y,x.bl_tree),V(x,G-3,3)):(O(x,M,x.bl_tree),V(x,G-11,7));W=k,fe=(G=0)===X?(j=138,3):k===X?(j=6,3):(j=7,4)}}l(q);var E=!1;function I(x,S,H,N){V(x,(d<<1)+(N?1:0),3),(function(k,W,X,G){ee(k),G&&(Z(k,X),Z(k,~X)),e.arraySet(k.pending_buf,k.window,W,X,k.pending),k.pending+=X})(x,S,H,!0)}s._tr_init=function(x){E||((function(){var S,H,N,k,W,X=new Array(p+1);for(k=N=0;k<h-1;k++)for(B[k]=N,S=0;S<1<<D[k];S++)i[N++]=k;for(i[N-1]=k,k=W=0;k<16;k++)for(q[k]=W,S=0;S<1<<_[k];S++)F[W++]=k;for(W>>=7;k<n;k++)for(q[k]=W<<7,S=0;S<1<<_[k]-7;S++)F[256+W++]=k;for(H=0;H<=p;H++)X[H]=0;for(S=0;S<=143;)Y[2*S+1]=8,S++,X[8]++;for(;S<=255;)Y[2*S+1]=9,S++,X[9]++;for(;S<=279;)Y[2*S+1]=7,S++,X[7]++;for(;S<=287;)Y[2*S+1]=8,S++,X[8]++;for(re(Y,L+1,X),S=0;S<n;S++)C[2*S+1]=5,C[2*S]=te(S,5);$=new K(Y,D,m+1,L,p),U=new K(C,_,0,n,p),J=new K(new Array(0),A,0,g,v)})(),E=!0),x.l_desc=new R(x.dyn_ltree,$),x.d_desc=new R(x.dyn_dtree,U),x.bl_desc=new R(x.bl_tree,J),x.bi_buf=0,x.bi_valid=0,Q(x)},s._tr_stored_block=I,s._tr_flush_block=function(x,S,H,N){var k,W,X=0;0<x.level?(x.strm.data_type===2&&(x.strm.data_type=(function(G){var j,fe=4093624447;for(j=0;j<=31;j++,fe>>>=1)if(1&fe&&G.dyn_ltree[2*j]!==0)return o;if(G.dyn_ltree[18]!==0||G.dyn_ltree[20]!==0||G.dyn_ltree[26]!==0)return a;for(j=32;j<m;j++)if(G.dyn_ltree[2*j]!==0)return a;return o})(x)),Ae(x,x.l_desc),Ae(x,x.d_desc),X=(function(G){var j;for(r(G,G.dyn_ltree,G.l_desc.max_code),r(G,G.dyn_dtree,G.d_desc.max_code),Ae(G,G.bl_desc),j=g-1;3<=j&&G.bl_tree[2*z[j]+1]===0;j--);return G.opt_len+=3*(j+1)+5+5+4,j})(x),k=x.opt_len+3+7>>>3,(W=x.static_len+3+7>>>3)<=k&&(k=W)):k=W=H+5,H+4<=k&&S!==-1?I(x,S,H,N):x.strategy===4||W===k?(V(x,2+(N?1:0),3),ke(x,Y,C)):(V(x,4+(N?1:0),3),(function(G,j,fe,ae){var Be;for(V(G,j-257,5),V(G,fe-1,5),V(G,ae-4,4),Be=0;Be<ae;Be++)V(G,G.bl_tree[2*z[Be]+1],3);T(G,G.dyn_ltree,j-1),T(G,G.dyn_dtree,fe-1)})(x,x.l_desc.max_code+1,x.d_desc.max_code+1,X+1),ke(x,x.dyn_ltree,x.dyn_dtree)),Q(x),N&&ee(x)},s._tr_tally=function(x,S,H){return x.pending_buf[x.d_buf+2*x.last_lit]=S>>>8&255,x.pending_buf[x.d_buf+2*x.last_lit+1]=255&S,x.pending_buf[x.l_buf+x.last_lit]=255&H,x.last_lit++,S===0?x.dyn_ltree[2*H]++:(x.matches++,S--,x.dyn_ltree[2*(i[H]+m+1)]++,x.dyn_dtree[2*P(S)]++),x.last_lit===x.lit_bufsize-1},s._tr_align=function(x){V(x,2,3),O(x,w,Y),(function(S){S.bi_valid===16?(Z(S,S.bi_buf),S.bi_buf=0,S.bi_valid=0):8<=S.bi_valid&&(S.pending_buf[S.pending++]=255&S.bi_buf,S.bi_buf>>=8,S.bi_valid-=8)})(x)}},{"../utils/common":41}],53:[function(f,t,s){"use strict";t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(f,t,s){(function(e){(function(o,a){"use strict";if(!o.setImmediate){var l,d,h,m,L=1,n={},g=!1,u=o.document,p=Object.getPrototypeOf&&Object.getPrototypeOf(o);p=p&&p.setTimeout?p:o,l={}.toString.call(o.process)==="[object process]"?function(b){process.nextTick(function(){v(b)})}:(function(){if(o.postMessage&&!o.importScripts){var b=!0,y=o.onmessage;return o.onmessage=function(){b=!1},o.postMessage("","*"),o.onmessage=y,b}})()?(m="setImmediate$"+Math.random()+"$",o.addEventListener?o.addEventListener("message",w,!1):o.attachEvent("onmessage",w),function(b){o.postMessage(m+b,"*")}):o.MessageChannel?((h=new MessageChannel).port1.onmessage=function(b){v(b.data)},function(b){h.port2.postMessage(b)}):u&&"onreadystatechange"in u.createElement("script")?(d=u.documentElement,function(b){var y=u.createElement("script");y.onreadystatechange=function(){v(b),y.onreadystatechange=null,d.removeChild(y),y=null},d.appendChild(y)}):function(b){setTimeout(v,0,b)},p.setImmediate=function(b){typeof b!="function"&&(b=new Function(""+b));for(var y=new Array(arguments.length-1),M=0;M<y.length;M++)y[M]=arguments[M+1];var D={callback:b,args:y};return n[L]=D,l(L),L++},p.clearImmediate=c}function c(b){delete n[b]}function v(b){if(g)setTimeout(v,0,b);else{var y=n[b];if(y){g=!0;try{(function(M){var D=M.callback,_=M.args;switch(_.length){case 0:D();break;case 1:D(_[0]);break;case 2:D(_[0],_[1]);break;case 3:D(_[0],_[1],_[2]);break;default:D.apply(a,_)}})(y)}finally{c(b),g=!1}}}}function w(b){b.source===o&&typeof b.data=="string"&&b.data.indexOf(m)===0&&v(+b.data.slice(m.length))}})(typeof self>"u"?e===void 0?this:e:self)}).call(this,typeof global<"u"?global:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})});import*as Io from"./ol-vendor-react-19.js";import{createRoot as Co}from"./ol-vendor-react-19.js";import{useCallback as je,useEffect as vt,useMemo as Ma,useState as be}from"./ol-vendor-react-19.js";import*as qe from"./ol-vendor-three-186.js";import*as ca from"./ol-vendor-three-186.js";function Rt(f,t){let s=Math.max(0,Math.min(t,.1));return 1-Math.exp(-Math.max(0,f)*s)}function pe(f,t,s,e){return f+(t-f)*Rt(s,e)}function Se(f,t,s,e,o){let a=Math.max(0,Math.min(o,.05)),d=(t-f.value)*s-f.velocity*e,h=f.velocity+d*a;return{value:f.value+h*a,velocity:h}}function Ya(f,t,s){let e=Math.max(1,s.width),o=Math.max(1,s.height),a=(f-s.left)/e,l=1-(t-s.top)/o;return{u:Math.max(0,Math.min(1,a)),v:Math.max(0,Math.min(1,l))}}function Za(f,t,s,e,o,a=6){let l=Math.max(.004,Math.min(o,.1)),d=(s-f)/l,h=(e-t)/l,m=Math.hypot(d,h);if(m>a&&m>1e-6){let L=a/m;d*=L,h*=L}return{vx:d,vy:h}}function ja(f,t,s,e){if(e)return{effectiveTier:"low",dpr:1,simScale:.45};let o="high";f==="auto"?t<34?o="low":t<50?o="balanced":o="high":o=f;let a=Math.max(1,Math.min(s||1,3));return o==="high"?{effectiveTier:o,dpr:Math.min(a,1.75),simScale:1}:o==="balanced"?{effectiveTier:o,dpr:Math.min(a,1.35),simScale:.72}:{effectiveTier:"low",dpr:1,simScale:.5}}function Ka(f,t){return t==="fluted-light"||f==="fluted-light"||t==="chroma-fluid"?{id:0,name:"Viscous Fluted Wipe",durationSec:.82}:t==="silk-atmosphere"||t==="chromatic-ribbons"?{id:1,name:"Diagonal Silk Shear",durationSec:.85}:t==="glass-lens"||t==="aurora-field"||t==="bokeh-reactor"?{id:2,name:"Optical Caustic Aperture",durationSec:.88}:{id:3,name:"Faceted Voronoi Melt",durationSec:.85}}function oe(f,t,s,e){return{id:f,name:t,swatches:s,colors:[new ca.Color(s[0]),new ca.Color(s[1]),new ca.Color(s[2]),new ca.Color(s[3])],bgHex:e}}import*as pa from"./ol-vendor-three-186.js";import*as ze from"./ol-vendor-three-186.js";var Re=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Pe=class{constructor(t){this.scene=new ze.Scene,this.camera=new ze.OrthographicCamera(-1,1,1,-1,0,1),this.geometry=new ze.PlaneGeometry(2,2),this.material=t,this.mesh=new ze.Mesh(this.geometry,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}render(t,s=null){t.setRenderTarget(s),t.render(this.scene,this.camera)}dispose(){this.geometry.dispose(),this.material.dispose()}};var At=`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D tOutgoing;
  uniform sampler2D tIncoming;
  uniform float uProgress;
  uniform int uFamily;
  uniform vec2 uResolution;
  uniform vec2 uPointer;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    float t = clamp(uProgress, 0.0, 1.0);
    // Smooth S-curve
    float easeT = t * t * (3.0 - 2.0 * t);
    float boundaryGlow = 0.0;
    float mask = easeT;
    vec2 uvOut = uv;
    vec2 uvIn = uv;

    if (uFamily == 0) {
      // Family 0: Viscous Fluted Rib Wipe (Fluid <-> Glass)
      float ribs = sin(uv.x * 46.0 + sin(uv.y * 5.0) * 1.4) * 0.055;
      float wave = (uv.x * 0.85 + (1.0 - uv.y) * 0.15) + ribs;
      float edge = easeT * 1.35 - 0.175;
      mask = smoothstep(edge - 0.09, edge + 0.09, wave);
      mask = 1.0 - mask;
      boundaryGlow = exp(-pow((wave - edge) * 16.0, 2.0));
      float refractShift = boundaryGlow * 0.045 * sin(uv.x * 90.0);
      uvOut += vec2(refractShift, refractShift * 0.35);
      uvIn -= vec2(refractShift * 0.85, -refractShift * 0.25);
    } else if (uFamily == 1) {
      // Family 1: Diagonal Silk Shear (Glass <-> Silk / Ribbons)
      float diag = (uv.x * 0.72 + uv.y * 0.58) + sin(uv.y * 9.0 - uv.x * 6.0) * 0.07;
      float edge = easeT * 1.55 - 0.12;
      mask = 1.0 - smoothstep(edge - 0.12, edge + 0.12, diag);
      boundaryGlow = exp(-pow((diag - edge) * 12.0, 2.0));
      vec2 shearDir = normalize(vec2(1.0, -0.65));
      uvOut += shearDir * boundaryGlow * 0.06 * (1.0 - easeT);
      uvIn -= shearDir * boundaryGlow * 0.06 * easeT;
    } else if (uFamily == 2) {
      // Family 2: Optical Caustic Aperture (Lens / Aurora / Bokeh)
      vec2 center = mix(vec2(0.58, 0.52), uPointer, 0.35);
      vec2 d = (uv - center) * vec2(aspect, 1.0);
      float dist = length(d);
      float maxR = length(vec2(aspect, 1.0)) * 1.05;
      float radius = easeT * maxR;
      float angle = atan(d.y, d.x);
      float lobe = sin(angle * 4.0 + easeT * 4.0) * 0.035;
      mask = 1.0 - smoothstep(radius - 0.11, radius + 0.11, dist + lobe);
      boundaryGlow = exp(-pow((dist + lobe - radius) * 14.0, 2.0));
      vec2 radialDir = dist > 0.0001 ? normalize(uv - center) : vec2(0.0);
      uvOut -= radialDir * boundaryGlow * 0.065;
      uvIn += radialDir * boundaryGlow * 0.055;
    } else {
      // Family 3: Faceted Voronoi Melt (Refraction Field <-> Any)
      vec2 gridUv = uv * vec2(aspect * 7.0, 7.0);
      float cellNoise = noise2D(floor(gridUv) + vec2(3.7, 9.1));
      float field = uv.x * 0.55 + (1.0 - uv.y) * 0.45 + (cellNoise - 0.5) * 0.28;
      float edge = easeT * 1.45 - 0.22;
      mask = 1.0 - smoothstep(edge - 0.07, edge + 0.07, field);
      boundaryGlow = exp(-pow((field - edge) * 16.0, 2.0));
      vec2 facetShift = (vec2(cellNoise, fract(cellNoise * 17.3)) - 0.5) * 0.08 * boundaryGlow;
      uvOut += facetShift;
      uvIn -= facetShift;
    }

    // Subtle RGB spectral dispersion along the optical seam
    float chromaOffset = boundaryGlow * 0.009;
    vec3 colOut = vec3(
      texture2D(tOutgoing, clamp(uvOut + vec2(chromaOffset, 0.0), 0.0, 1.0)).r,
      texture2D(tOutgoing, clamp(uvOut, 0.0, 1.0)).g,
      texture2D(tOutgoing, clamp(uvOut - vec2(chromaOffset, 0.0), 0.0, 1.0)).b
    );

    vec3 colIn = vec3(
      texture2D(tIncoming, clamp(uvIn + vec2(chromaOffset, 0.0), 0.0, 1.0)).r,
      texture2D(tIncoming, clamp(uvIn, 0.0, 1.0)).g,
      texture2D(tIncoming, clamp(uvIn - vec2(chromaOffset, 0.0), 0.0, 1.0)).b
    );

    vec3 seamCaustic = vec3(1.0, 0.78, 0.64) * boundaryGlow * 0.26 * sin(easeT * 3.14159265);
    vec3 finalColor = mix(colOut, colIn, mask) + seamCaustic;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`,Pa=class{constructor(){this.uniforms={tOutgoing:{value:null},tIncoming:{value:null},uProgress:{value:0},uFamily:{value:0},uResolution:{value:new pa.Vector2(1440,900)},uPointer:{value:new pa.Vector2(.5,.5)}};let t=new pa.ShaderMaterial({vertexShader:Re,fragmentShader:At,uniforms:this.uniforms,depthTest:!1,depthWrite:!1});this.pass=new Pe(t)}resize(t,s){this.uniforms.uResolution.value.set(t,s)}render(t,s,e,o,a,l,d,h=null){this.uniforms.tOutgoing.value=s,this.uniforms.tIncoming.value=e,this.uniforms.uProgress.value=o,this.uniforms.uFamily.value=a,this.uniforms.uPointer.value.set(l,d),this.pass.render(t,h)}dispose(){this.pass.dispose()}};import*as ge from"./ol-vendor-three-186.js";import*as Te from"./ol-vendor-three-186.js";var ma=class{constructor(t,s,e=!0){this.width=Math.max(16,Math.floor(t)),this.height=Math.max(16,Math.floor(s));let o={minFilter:Te.LinearFilter,magFilter:Te.LinearFilter,format:Te.RGBAFormat,type:e?Te.HalfFloatType:Te.UnsignedByteType,depthBuffer:!1,stencilBuffer:!1};this.read=new Te.WebGLRenderTarget(this.width,this.height,o),this.write=new Te.WebGLRenderTarget(this.width,this.height,o)}swap(){let t=this.read;this.read=this.write,this.write=t}resize(t,s){let e=Math.max(16,Math.floor(t)),o=Math.max(16,Math.floor(s));e===this.width&&o===this.height||(this.width=e,this.height=o,this.read.setSize(e,o),this.write.setSize(e,o))}clear(t,s=new Te.Color(0,0,0),e=1){let o=new Te.Color;t.getClearColor(o);let a=t.getClearAlpha();t.setClearColor(s,e),t.setRenderTarget(this.read),t.clear(),t.setRenderTarget(this.write),t.clear(),t.setRenderTarget(null),t.setClearColor(o,a)}dispose(){this.read.dispose(),this.write.dispose()}};var Dt=`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D tVelocity;
  uniform vec2 uTexelSize;
  uniform float uDt;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uInteraction;
  uniform vec2 uPointer;
  uniform vec2 uPrevPointer;
  uniform vec2 uPointerVel;
  uniform float uClickPulse;
  uniform vec2 uClickPos;
  uniform float uAspect;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  // Distance from point p to segment a-b
  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(0.00001, dot(ba, ba)), 0.0, 1.0);
    return length((pa - ba * h) * vec2(uAspect, 1.0));
  }

  void main() {
    vec2 uv = vUv;
    vec2 prevVel = texture2D(tVelocity, uv).xy;

    // Semi-Lagrangian backtrace of velocity
    vec2 backUv = clamp(uv - prevVel * uDt * 0.65, 0.002, 0.998);
    vec2 v = texture2D(tVelocity, backUv).xy;

    // Neighbor curl / vorticity estimation
    vec2 vL = texture2D(tVelocity, clamp(backUv - vec2(uTexelSize.x, 0.0), 0.0, 1.0)).xy;
    vec2 vR = texture2D(tVelocity, clamp(backUv + vec2(uTexelSize.x, 0.0), 0.0, 1.0)).xy;
    vec2 vB = texture2D(tVelocity, clamp(backUv - vec2(0.0, uTexelSize.y), 0.0, 1.0)).xy;
    vec2 vT = texture2D(tVelocity, clamp(backUv + vec2(0.0, uTexelSize.y), 0.0, 1.0)).xy;

    float curl = ((vR.y - vL.y) - (vT.x - vB.x)) * 0.5;
    vec2 avgNeighbors = (vL + vR + vB + vT) * 0.25;
    // Pressure-like divergence relaxation
    float div = ((vR.x - vL.x) + (vT.y - vB.y)) * 0.25;
    v = mix(v, avgNeighbors, 0.16);
    v -= vec2(div) * 0.15;

    // Autonomous ambient curl field so idle fluid evolves gracefully
    float t = uTime * (0.28 + uSpeed * 0.45);
    vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
    vec2 ambientForce = vec2(
      sin(p.y * 3.4 + t * 1.1) + cos(p.x * 2.7 - t * 0.8),
      cos(p.x * 3.1 - t * 0.9) - sin(p.y * 2.5 + t * 1.2)
    ) * 0.065 * uSpeed;

    v += ambientForce * uDt;

    // Pointer stroke impulse along segment from uPrevPointer to uPointer
    float strokeDist = sdSegment(uv, uPrevPointer, uPointer);
    float strokeRadius = 0.095 + clamp(length(uPointerVel) * 0.02, 0.0, 0.08);
    float strokeInfluence = exp(-pow(strokeDist / strokeRadius, 2.0)) * uInteraction;
    v += uPointerVel * strokeInfluence * 0.48;

    // Add swirl perpendicular to pointer velocity near the tip
    vec2 perpVel = vec2(-uPointerVel.y, uPointerVel.x);
    vec2 tipDelta = (uv - uPointer) * vec2(uAspect, 1.0);
    float side = sign(dot(tipDelta, perpVel));
    v += perpVel * side * strokeInfluence * 0.18;

    // Click radial shockwave impulse
    if (uClickPulse > 0.01) {
      vec2 cd = (uv - uClickPos) * vec2(uAspect, 1.0);
      float cDist = length(cd);
      float ringRadius = (1.0 - uClickPulse) * 0.48 + 0.03;
      float ring = exp(-pow((cDist - ringRadius) / 0.065, 2.0)) * uClickPulse * uInteraction;
      vec2 radialDir = cDist > 0.0001 ? normalize(cd) : vec2(1.0, 0.0);
      vec2 swirlDir = vec2(-radialDir.y, radialDir.x);
      v += (radialDir * 1.15 + swirlDir * 0.65) * ring;
    }

    // Damping / viscosity
    float dissipation = mix(0.992, 0.968, uDt * 18.0);
    v *= dissipation;
    v = clamp(v, vec2(-2.5), vec2(2.5));

    gl_FragColor = vec4(v, curl, 1.0);
  }
`,Ft=`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D tDye;
  uniform sampler2D tVelocity;
  uniform float uDt;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uInteraction;
  uniform vec2 uPointer;
  uniform vec2 uPrevPointer;
  uniform vec2 uPointerVel;
  uniform float uClickPulse;
  uniform vec2 uClickPos;
  uniform float uAspect;
  uniform vec3 uColor0;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform vec3 uBgColor;

  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(0.00001, dot(ba, ba)), 0.0, 1.0);
    return length((pa - ba * h) * vec2(uAspect, 1.0));
  }

  vec3 sampleBaseReservoir(vec2 uv, float t) {
    vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
    float w1 = sin(p.x * 2.2 + t * 0.55 + sin(p.y * 2.6 - t * 0.4)) * 0.5 + 0.5;
    float w2 = cos(p.y * 2.4 - t * 0.48 + cos(p.x * 2.0 + t * 0.35)) * 0.5 + 0.5;
    float w3 = sin((p.x - p.y) * 2.1 + t * 0.65) * 0.5 + 0.5;

    // Emphasize right 65% of canvas while keeping left text zone rich and legible
    float rightBias = smoothstep(-0.55, 0.45, p.x);

    vec3 c = uBgColor;
    c = mix(c, uColor0, smoothstep(0.28, 0.85, w1) * (0.55 + 0.45 * rightBias));
    c = mix(c, uColor1, smoothstep(0.32, 0.88, w2) * 0.72);
    c = mix(c, uColor2, smoothstep(0.45, 0.92, w3 * w1) * (0.5 + 0.5 * rightBias));
    c = mix(c, uColor3, pow(smoothstep(0.55, 0.96, w2 * (1.0 - w1)), 1.5) * 0.65);
    return c;
  }

  void main() {
    vec2 uv = vUv;
    vec3 velData = texture2D(tVelocity, uv).xyz;
    vec2 vel = velData.xy;

    // Advect dye along velocity field
    vec2 backUv = clamp(uv - vel * uDt * 0.78, 0.002, 0.998);
    vec3 advectedDye = texture2D(tDye, backUv).rgb;

    float t = uTime * (0.35 + uSpeed * 0.65);
    vec3 reservoir = sampleBaseReservoir(uv, t);

    // Gently relax toward evolving reservoir so persistent trails linger for several seconds
    float relaxRate = clamp(uDt * (0.28 + uSpeed * 0.18), 0.002, 0.04);
    vec3 dye = mix(advectedDye, reservoir, relaxRate);

    // Inject chromatic pigment along pointer stroke
    float strokeDist = sdSegment(uv, uPrevPointer, uPointer);
    float velMag = length(uPointerVel);
    float splatRadius = 0.08 + clamp(velMag * 0.015, 0.0, 0.06);
    float splat = exp(-pow(strokeDist / splatRadius, 2.0)) * clamp(velMag * 0.55, 0.0, 1.2) * uInteraction;

    // Cycle injected pigment hue smoothly
    float huePhase = uTime * 1.1 + uv.x * 2.5 + uv.y * 1.8;
    vec3 splatColor = mix(
      mix(uColor0, uColor2, sin(huePhase) * 0.5 + 0.5),
      uColor3,
      cos(huePhase * 0.7) * 0.5 + 0.5
    );
    dye = mix(dye, splatColor * 1.22, clamp(splat, 0.0, 0.85));

    // Click pigment bloom
    if (uClickPulse > 0.01) {
      vec2 cd = (uv - uClickPos) * vec2(uAspect, 1.0);
      float cDist = length(cd);
      float ringRadius = (1.0 - uClickPulse) * 0.42 + 0.02;
      float ring = exp(-pow((cDist - ringRadius) / 0.055, 2.0)) * uClickPulse * uInteraction;
      vec3 burstColor = mix(uColor3, uColor0, sin(cDist * 18.0 - uTime * 4.0) * 0.5 + 0.5);
      dye = mix(dye, burstColor * 1.35, clamp(ring * 0.95, 0.0, 0.9));
    }

    gl_FragColor = vec4(dye, 1.0);
  }
`,Bt=`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D tDye;
  uniform sampler2D tVelocity;
  uniform vec2 uTexelSize;
  uniform float uTime;
  uniform float uIntro;
  uniform vec3 uBgColor;

  void main() {
    vec2 uv = vUv;
    vec3 dye = texture2D(tDye, uv).rgb;
    vec3 velData = texture2D(tVelocity, uv).xyz;

    // Compute luminance gradient to create sharp optical folds of light along pigment boundaries
    vec3 dyeR = texture2D(tDye, clamp(uv + vec2(uTexelSize.x * 2.0, 0.0), 0.0, 1.0)).rgb;
    vec3 dyeT = texture2D(tDye, clamp(uv + vec2(0.0, uTexelSize.y * 2.0), 0.0, 1.0)).rgb;

    float lumC = dot(dye, vec3(0.299, 0.587, 0.114));
    float lumR = dot(dyeR, vec3(0.299, 0.587, 0.114));
    float lumT = dot(dyeT, vec3(0.299, 0.587, 0.114));

    vec2 grad = vec2(lumR - lumC, lumT - lumC) * 14.0;
    vec3 normal = normalize(vec3(-grad.x, -grad.y, 1.0));
    vec3 lightDir = normalize(vec3(0.45, 0.62, 0.64));
    float spec = pow(max(0.0, dot(normal, lightDir)), 18.0);
    float foldHighlight = smoothstep(0.08, 0.45, length(grad)) * 0.22;

    vec3 col = dye + vec3(1.0, 0.94, 0.9) * (spec * 0.28 + foldHighlight);
    // Subtle vorticity sheen
    col += vec3(0.95, 0.55, 0.75) * clamp(abs(velData.z) * 0.08, 0.0, 0.18);

    // Subtle localized editorial contrast veil on far left for typography legibility
    float leftVeil = smoothstep(0.0, 0.52, uv.x);
    col = mix(mix(uBgColor * 0.75, col, 0.68), col, leftVeil);

    // Choreographed intro ignition sweep
    float introSweep = smoothstep(0.0, 1.0, (uIntro * 1.35) - (1.0 - uv.x) * 0.35);
    col = mix(uBgColor, col, introSweep);

    gl_FragColor = vec4(col, 1.0);
  }
`,$e=class{constructor(){this.id="chroma-fluid";this.indexNumber="01";this.label="CHROMA FLUID";this.headlineAccent="LIQUID COLOR";this.shortDescription="Multi-pass GPU Navier-Stokes feedback simulation with persistent advected pigment currents and vorticity folds.";this.helpText="SWIPE TO ADVECT PIGMENT \xB7 CLICK TO INJECT RADIAL PRESSURE PULSE";this.category="fluid";this.palettes=[oe("volt","VOLT",["#FF5238","#4F2BFF","#C6FF2E","#FF2A85"],"#12060A"),oe("spectral","SPECTRAL",["#00F0FF","#7B2CBF","#FF1E6C","#FFE600"],"#070814"),oe("ember","EMBER",["#FF6B35","#F7C548","#B81D33","#4A154B"],"#110709")];this.simWidth=512;this.simHeight=320;this.prevPointer=new ge.Vector2(.62,.52);this.rendererRef=null;this.isSeeded=!1}init(t){this.rendererRef=t.renderer;let s=t.isSoftwareGl?.35:.55;this.simWidth=Math.max(128,Math.floor(t.width*s)),this.simHeight=Math.max(128,Math.floor(t.height*s));let e=!t.isSoftwareGl;this.velocityTargets=new ma(this.simWidth,this.simHeight,e),this.dyeTargets=new ma(this.simWidth,this.simHeight,e);let o=this.palettes[0];this.velocityPass=new Pe(new ge.ShaderMaterial({vertexShader:Re,fragmentShader:Dt,uniforms:{tVelocity:{value:null},uTexelSize:{value:new ge.Vector2(1/this.simWidth,1/this.simHeight)},uDt:{value:.016},uTime:{value:0},uSpeed:{value:.45},uInteraction:{value:.7},uPointer:{value:new ge.Vector2(.62,.52)},uPrevPointer:{value:new ge.Vector2(.62,.52)},uPointerVel:{value:new ge.Vector2(0,0)},uClickPulse:{value:0},uClickPos:{value:new ge.Vector2(.62,.52)},uAspect:{value:t.width/Math.max(1,t.height)}},depthTest:!1,depthWrite:!1})),this.dyePass=new Pe(new ge.ShaderMaterial({vertexShader:Re,fragmentShader:Ft,uniforms:{tDye:{value:null},tVelocity:{value:null},uDt:{value:.016},uTime:{value:0},uSpeed:{value:.45},uInteraction:{value:.7},uPointer:{value:new ge.Vector2(.62,.52)},uPrevPointer:{value:new ge.Vector2(.62,.52)},uPointerVel:{value:new ge.Vector2(0,0)},uClickPulse:{value:0},uClickPos:{value:new ge.Vector2(.62,.52)},uAspect:{value:t.width/Math.max(1,t.height)},uColor0:{value:o.colors[0].clone()},uColor1:{value:o.colors[1].clone()},uColor2:{value:o.colors[2].clone()},uColor3:{value:o.colors[3].clone()},uBgColor:{value:new ge.Color(o.bgHex)}},depthTest:!1,depthWrite:!1})),this.displayPass=new Pe(new ge.ShaderMaterial({vertexShader:Re,fragmentShader:Bt,uniforms:{tDye:{value:null},tVelocity:{value:null},uTexelSize:{value:new ge.Vector2(1/this.simWidth,1/this.simHeight)},uTime:{value:0},uIntro:{value:1},uBgColor:{value:new ge.Color(o.bgHex)}},depthTest:!1,depthWrite:!1})),this.isSeeded=!1}resize(t,s,e){let o=Math.min(.65,.45*e);this.simWidth=Math.max(128,Math.floor(t*o)),this.simHeight=Math.max(128,Math.floor(s*o)),this.velocityTargets.resize(this.simWidth,this.simHeight),this.dyeTargets.resize(this.simWidth,this.simHeight);let a=t/Math.max(1,s);this.velocityPass.material.uniforms.uTexelSize.value.set(1/this.simWidth,1/this.simHeight),this.velocityPass.material.uniforms.uAspect.value=a,this.dyePass.material.uniforms.uAspect.value=a,this.displayPass.material.uniforms.uTexelSize.value.set(1/this.simWidth,1/this.simHeight)}update(t,s,e,o){let a=this.palettes[o.paletteIndex%this.palettes.length],l=this.dyePass.material.uniforms,d=this.velocityPass.material.uniforms,h=this.displayPass.material.uniforms,m=pe(0,1,8,t);l.uColor0.value.lerp(a.colors[0],m),l.uColor1.value.lerp(a.colors[1],m),l.uColor2.value.lerp(a.colors[2],m),l.uColor3.value.lerp(a.colors[3],m);let L=new ge.Color(a.bgHex);l.uBgColor.value.lerp(L,m),h.uBgColor.value.lerp(L,m);let n=o.paused?0:Math.min(t,.033),g=o.reducedMotion?.05:o.speed/100,u=o.interaction/100*1.25;d.uDt.value=n,d.uTime.value=s,d.uSpeed.value=g,d.uInteraction.value=u,d.uPrevPointer.value.copy(this.prevPointer),d.uPointer.value.set(e.x,e.y),d.uPointerVel.value.set(e.smoothVx,e.smoothVy),d.uClickPulse.value=e.clickPulse,d.uClickPos.value.set(e.clickX,e.clickY),l.uDt.value=n,l.uTime.value=s,l.uSpeed.value=g,l.uInteraction.value=u,l.uPrevPointer.value.copy(this.prevPointer),l.uPointer.value.set(e.x,e.y),l.uPointerVel.value.set(e.smoothVx,e.smoothVy),l.uClickPulse.value=e.clickPulse,l.uClickPos.value.set(e.clickX,e.clickY),h.uTime.value=s,h.uIntro.value=o.introProgress,this.prevPointer.set(e.x,e.y)}render(t,s=null){if(!this.isSeeded){this.isSeeded=!0;let e=this.dyePass.material.uniforms.uDt.value;this.dyePass.material.uniforms.uDt.value=35,this.dyePass.material.uniforms.tDye.value=this.dyeTargets.read.texture,this.dyePass.material.uniforms.tVelocity.value=this.velocityTargets.read.texture,this.dyePass.render(t,this.dyeTargets.write),this.dyeTargets.swap(),this.dyePass.material.uniforms.uDt.value=e}this.velocityPass.material.uniforms.tVelocity.value=this.velocityTargets.read.texture,this.velocityPass.render(t,this.velocityTargets.write),this.velocityTargets.swap(),this.dyePass.material.uniforms.tDye.value=this.dyeTargets.read.texture,this.dyePass.material.uniforms.tVelocity.value=this.velocityTargets.read.texture,this.dyePass.render(t,this.dyeTargets.write),this.dyeTargets.swap(),this.displayPass.material.uniforms.tDye.value=this.dyeTargets.read.texture,this.displayPass.material.uniforms.tVelocity.value=this.velocityTargets.read.texture,this.displayPass.render(t,s)}reset(){this.rendererRef&&(this.velocityTargets.clear(this.rendererRef,new ge.Color(0,0,0),1),this.dyeTargets.clear(this.rendererRef,new ge.Color(0,0,0),1)),this.isSeeded=!1}dispose(){this.velocityTargets.dispose(),this.dyeTargets.dispose(),this.velocityPass.dispose(),this.dyePass.dispose(),this.displayPass.dispose()}};import*as Le from"./ol-vendor-three-186.js";var Mt=`
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uInteraction;
  uniform vec2 uPointer;
  uniform float uClickPulse;
  uniform vec2 uClickPos;
  uniform float uAspect;
  uniform vec3 uColor0;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform vec3 uBgColor;

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
    float t = uTime * (0.32 + uSpeed * 0.68);

    // Rich diagonal light beams and atmospheric color masses behind the glass
    vec2 centerA = vec2(0.22 + sin(t * 0.7) * 0.24, 0.12 + cos(t * 0.55) * 0.22);
    vec2 centerB = vec2(-0.12 + cos(t * 0.48) * 0.28, -0.18 + sin(t * 0.62) * 0.25);
    vec2 centerC = vec2(0.38 + sin(t * 0.4 - 1.2) * 0.22, -0.08 + cos(t * 0.75) * 0.28);

    float dA = length((p - centerA) * vec2(0.85, 1.15));
    float dB = length((p - centerB) * vec2(1.2, 0.8));
    float dC = length((p - centerC) * vec2(0.95, 0.95));

    float bloomA = exp(-dA * dA * 2.8);
    float bloomB = exp(-dB * dB * 2.2);
    float bloomC = exp(-dC * dC * 3.4);

    // Diagonal luminous architectural horizon band
    float bandAngle = p.x * 0.75 + p.y * 0.65 + sin(p.x * 3.2 + t) * 0.14;
    float warmHorizon = exp(-pow((bandAngle - 0.12) * 2.6, 2.0));

    vec3 col = uBgColor;
    col = mix(col, uColor2, bloomB * 0.88);
    col = mix(col, uColor0, clamp(bloomA + warmHorizon * 0.65, 0.0, 1.0));
    col = mix(col, uColor1, pow(clamp(bloomA * 0.75 + warmHorizon * 0.5, 0.0, 1.0), 1.4) * 0.85);
    col = mix(col, uColor3, bloomC * 0.72);

    // Pointer acts as a moving warm architectural area light behind the glass
    vec2 ptrP = (uPointer - 0.5) * vec2(uAspect, 1.0);
    float ptrDist = length(p - ptrP);
    float areaLight = exp(-ptrDist * ptrDist * 5.5) * uInteraction;
    col += mix(uColor1, vec3(1.0, 0.92, 0.84), 0.5) * areaLight * 0.65;

    // Click emits a luminous wave across the light field
    if (uClickPulse > 0.01) {
      vec2 clkP = (uClickPos - 0.5) * vec2(uAspect, 1.0);
      float cDist = length(p - clkP);
      float waveR = (1.0 - uClickPulse) * 0.85;
      float ring = exp(-pow((cDist - waveR) / 0.09, 2.0)) * uClickPulse * uInteraction;
      col += mix(uColor0, uColor3, 0.5) * ring * 0.95;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`,_t=`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D tBackground;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uInteraction;
  uniform vec2 uPointer;
  uniform vec2 uPointerVel;
  uniform vec2 uDragOffset;
  uniform float uClickPulse;
  uniform vec2 uClickPos;
  uniform float uAspect;
  uniform float uIntro;
  uniform vec3 uColor1;
  uniform vec3 uColor3;
  uniform vec3 uBgColor;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * (0.3 + uSpeed * 0.6);

    // Pointer distance & local wave along ribs
    vec2 deltaPtr = (uv - uPointer) * vec2(uAspect, 1.0);
    float distPtr = length(deltaPtr);
    float nearField = exp(-distPtr * distPtr * 7.5) * uInteraction;

    // Dragging bends groove pitch and shears rib angle with spring recovery
    float dragAngle = uDragOffset.x * 0.18 * uInteraction;
    float dragPitchShift = 1.0 - uDragOffset.y * 0.22 * uInteraction;

    // Outward traveling rib wave from pointer motion and click
    float clickDist = length((uv - uClickPos) * vec2(uAspect, 1.0));
    float clickWave = sin(clickDist * 28.0 - (1.0 - uClickPulse) * 16.0) *
                      exp(-clickDist * 3.5) * uClickPulse * uInteraction;

    float baseRibCount = 34.0 * dragPitchShift;
    // Shear X coordinate slightly by Y when dragged or near pointer
    float shearedX = uv.x + (uv.y - 0.5) * dragAngle +
                     deltaPtr.x * nearField * 0.08 +
                     clickWave * 0.018;

    float ribCoord = shearedX * baseRibCount;
    float ribIndex = floor(ribCoord);
    float ribFract = fract(ribCoord); // 0..1 across a single vertical flute

    // Cylindrical flute profile: x in [-1, 1] across each groove
    float xFlute = ribFract * 2.0 - 1.0;

    // Height profile h(x) = sqrt(1 - x^2 * 0.88) and analytical derivative dh/dx
    float fluteCurve = sqrt(max(0.08, 1.0 - xFlute * xFlute * 0.88));
    float dHdx = (-xFlute * 0.88) / fluteCurve;

    // Subtle vertical undulation inside the glass casting
    float dHdy = sin(uv.y * 14.0 + ribIndex * 0.7 + t * 0.8) * 0.06 +
                 deltaPtr.y * nearField * 0.35;

    // Surface normal of the fluted glass rib
    vec3 normal = normalize(vec3(-dHdx * (0.72 + nearField * 0.35), -dHdy, 1.0));

    // View vector and Snell's Law refraction with RGB chromatic dispersion
    vec3 viewDir = vec3(0.0, 0.0, -1.0);
    float iorBase = 1.48;
    vec3 refractedR = refract(viewDir, normal, 1.0 / (iorBase - 0.025));
    vec3 refractedG = refract(viewDir, normal, 1.0 / iorBase);
    vec3 refractedB = refract(viewDir, normal, 1.0 / (iorBase + 0.025));

    // Scale UV offset so each flute genuinely magnifies/inverts a slice of the background light field
    float glassStrength = 0.068 + nearField * 0.032 + abs(uDragOffset.x) * 0.025;
    vec2 uvR = clamp(uv + refractedR.xy * glassStrength * vec2(1.0, 0.45), 0.002, 0.998);
    vec2 uvG = clamp(uv + refractedG.xy * glassStrength * vec2(1.0, 0.45), 0.002, 0.998);
    vec2 uvB = clamp(uv + refractedB.xy * glassStrength * vec2(1.0, 0.45), 0.002, 0.998);

    // Multi-tap vertical frosted diffusion inside the glass thickness
    vec2 blurStep = vec2(0.0, 0.0065);
    float r = (
      texture2D(tBackground, uvR - blurStep).r +
      texture2D(tBackground, uvR).r * 2.0 +
      texture2D(tBackground, uvR + blurStep).r
    ) * 0.25;
    float g = (
      texture2D(tBackground, uvG - blurStep).g +
      texture2D(tBackground, uvG).g * 2.0 +
      texture2D(tBackground, uvG + blurStep).g
    ) * 0.25;
    float b = (
      texture2D(tBackground, uvB - blurStep).b +
      texture2D(tBackground, uvB).b * 2.0 +
      texture2D(tBackground, uvB + blurStep).b
    ) * 0.25;

    vec3 refractedColor = vec3(r, g, b);

    // Architectural lighting on the glass ribs (moving pointer light + ambient key light)
    vec3 keyLightDir = normalize(vec3(0.55 + sin(t * 0.5) * 0.25, 0.35, 0.75));
    vec3 ptrLightDir = normalize(vec3(
      (uPointer.x - uv.x) * uAspect * 1.8,
      (uPointer.y - uv.y) * 1.8,
      0.55
    ));

    float specKey = pow(max(0.0, dot(normal, keyLightDir)), 28.0);
    float specPtr = pow(max(0.0, dot(normal, ptrLightDir)), 22.0) * nearField * 1.4;

    // Schlick Fresnel glancing highlight along flute ridges
    float cosTheta = clamp(dot(normal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
    float fresnel = pow(1.0 - cosTheta, 3.2);

    // Subtle groove seam occlusion at the valley between ribs
    float valleyShadow = smoothstep(0.0, 0.16, 1.0 - abs(xFlute));
    refractedColor *= mix(0.68, 1.04, valleyShadow);

    // Add glancing specular highlights
    vec3 glintColor = mix(uColor1, vec3(1.0, 0.96, 0.92), 0.65);
    vec3 rimTint = mix(uColor3, vec3(0.88, 0.94, 1.0), 0.5);
    vec3 col = refractedColor +
               glintColor * (specKey * 0.32 + specPtr * 0.45) +
               rimTint * fresnel * 0.22;

    // Fine optical micro-grain (extremely subtle architectural glass texture)
    float grain = (hash12(uv * 900.0 + fract(uTime)) - 0.5) * 0.018;
    col += grain;

    // Localized contrast scrim on left third so hero copy stays crisp
    float leftReadability = smoothstep(0.0, 0.54, uv.x);
    col = mix(mix(uBgColor * 0.72, col, 0.68), col, leftReadability);

    // Choreographed center-out refractive wipe during intro
    float centerDist = abs(uv.x - 0.52);
    float introMask = smoothstep(centerDist - 0.15, centerDist + 0.15, uIntro * 0.85);
    col = mix(uBgColor, col, introMask);

    gl_FragColor = vec4(col, 1.0);
  }
`,Je=class{constructor(){this.id="fluted-light";this.indexNumber="02";this.label="FLUTED LIGHT";this.headlineAccent="GLASS IN MOTION";this.shortDescription="Floor-to-ceiling architectural ribbed glass refracting an offscreen chromatic light-field with Snell dispersion and spring-damped groove shear.";this.helpText="MOVE TO BEND LIGHT \xB7 DRAG TO WARP RIBS \xB7 CLICK FOR REFRACTIVE WAVE";this.category="glass";this.palettes=[oe("afterglow","AFTERGLOW",["#FF6A3D","#FFB48A","#7A1C24","#164E63"],"#0B090E"),oe("glacier","GLACIER",["#38BDF8","#818CF8","#E0E7FF","#0F172A"],"#060913"),oe("violet-hour","VIOLET HOUR",["#C084FC","#FB7185","#4F46E5","#1E1B4B"],"#090712")];this.dragSpringX={value:0,velocity:0};this.dragSpringY={value:0,velocity:0}}init(t){let s=Math.max(128,Math.floor(t.width*.65)),e=Math.max(128,Math.floor(t.height*.65));this.bgTarget=new Le.WebGLRenderTarget(s,e,{minFilter:Le.LinearFilter,magFilter:Le.LinearFilter,format:Le.RGBAFormat,depthBuffer:!1,stencilBuffer:!1});let o=this.palettes[0],a=t.width/Math.max(1,t.height);this.bgPass=new Pe(new Le.ShaderMaterial({vertexShader:Re,fragmentShader:Mt,uniforms:{uTime:{value:0},uSpeed:{value:.45},uInteraction:{value:.7},uPointer:{value:new Le.Vector2(.62,.52)},uClickPulse:{value:0},uClickPos:{value:new Le.Vector2(.62,.52)},uAspect:{value:a},uColor0:{value:o.colors[0].clone()},uColor1:{value:o.colors[1].clone()},uColor2:{value:o.colors[2].clone()},uColor3:{value:o.colors[3].clone()},uBgColor:{value:new Le.Color(o.bgHex)}},depthTest:!1,depthWrite:!1})),this.glassPass=new Pe(new Le.ShaderMaterial({vertexShader:Re,fragmentShader:_t,uniforms:{tBackground:{value:this.bgTarget.texture},uTime:{value:0},uSpeed:{value:.45},uInteraction:{value:.7},uPointer:{value:new Le.Vector2(.62,.52)},uPointerVel:{value:new Le.Vector2(0,0)},uDragOffset:{value:new Le.Vector2(0,0)},uClickPulse:{value:0},uClickPos:{value:new Le.Vector2(.62,.52)},uAspect:{value:a},uIntro:{value:1},uColor1:{value:o.colors[1].clone()},uColor3:{value:o.colors[3].clone()},uBgColor:{value:new Le.Color(o.bgHex)}},depthTest:!1,depthWrite:!1}))}resize(t,s,e){let o=Math.min(.85,.55*e);this.bgTarget.setSize(Math.max(128,Math.floor(t*o)),Math.max(128,Math.floor(s*o)));let a=t/Math.max(1,s);this.bgPass.material.uniforms.uAspect.value=a,this.glassPass.material.uniforms.uAspect.value=a}update(t,s,e,o){let a=this.palettes[o.paletteIndex%this.palettes.length],l=this.bgPass.material.uniforms,d=this.glassPass.material.uniforms,h=pe(0,1,8,t);l.uColor0.value.lerp(a.colors[0],h),l.uColor1.value.lerp(a.colors[1],h),l.uColor2.value.lerp(a.colors[2],h),l.uColor3.value.lerp(a.colors[3],h);let m=new Le.Color(a.bgHex);l.uBgColor.value.lerp(m,h),d.uColor1.value.lerp(a.colors[1],h),d.uColor3.value.lerp(a.colors[3],h),d.uBgColor.value.lerp(m,h);let L=o.reducedMotion?.02:o.speed/100,n=o.interaction/100*1.25;this.dragSpringX=Se(this.dragSpringX,e.dragOffsetX,110,8.5,t),this.dragSpringY=Se(this.dragSpringY,e.dragOffsetY,110,8.5,t),l.uTime.value=s,l.uSpeed.value=L,l.uInteraction.value=n,l.uPointer.value.set(e.x,e.y),l.uClickPulse.value=e.clickPulse,l.uClickPos.value.set(e.clickX,e.clickY),d.uTime.value=s,d.uSpeed.value=L,d.uInteraction.value=n,d.uPointer.value.set(e.x,e.y),d.uPointerVel.value.set(e.smoothVx,e.smoothVy),d.uDragOffset.value.set(this.dragSpringX.value,this.dragSpringY.value),d.uClickPulse.value=e.clickPulse,d.uClickPos.value.set(e.clickX,e.clickY),d.uIntro.value=o.introProgress}render(t,s=null){this.bgPass.render(t,this.bgTarget),this.glassPass.material.uniforms.tBackground.value=this.bgTarget.texture,this.glassPass.render(t,s)}reset(){this.dragSpringX={value:0,velocity:0},this.dragSpringY={value:0,velocity:0}}dispose(){this.bgTarget.dispose(),this.bgPass.dispose(),this.glassPass.dispose()}};import*as Ie from"./ol-vendor-three-186.js";var Ot=`
  precision highp float;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vFoldHeight;
  varying float vPointerInfluence;

  uniform float uTime;
  uniform float uSpeed;
  uniform float uInteraction;
  uniform vec2 uPointer;
  uniform vec2 uDragOffset;
  uniform float uClickPulse;
  uniform vec2 uClickPos;

  float silkHeight(vec2 uv, float t) {
    // Broad architectural silk folds
    float diag1 = uv.x * 3.8 - uv.y * 2.6 + sin(uv.y * 3.2 + t * 0.55) * 0.85;
    float diag2 = uv.x * 2.1 + uv.y * 4.1 - cos(uv.x * 2.8 - t * 0.42) * 0.75;
    float foldA = sin(diag1) * 0.42 + sin(diag1 * 2.1 + 0.8) * 0.14;
    float foldB = cos(diag2) * 0.32 + sin(diag2 * 1.8 - t * 0.3) * 0.12;
    float h = foldA + foldB;

    // Pointer depression with surrounding rebound ridge
    vec2 dp = uv - uPointer;
    float dist = length(dp);
    float depression = -exp(-dist * dist * 16.0) * 0.55 * uInteraction;
    float reboundRidge = exp(-pow((dist - 0.18) / 0.09, 2.0)) * 0.26 * uInteraction;

    // Drag directional stretch ripple
    float dragWave = sin(dot(dp, uDragOffset) * 24.0) * exp(-dist * 4.5) * length(uDragOffset) * 0.35 * uInteraction;

    // Click traveling wave
    float cDist = length(uv - uClickPos);
    float cRadius = (1.0 - uClickPulse) * 0.75;
    float clickWave = sin((cDist - cRadius) * 28.0) *
                      exp(-pow((cDist - cRadius) / 0.14, 2.0)) *
                      uClickPulse * 0.45 * uInteraction;

    return h + depression + reboundRidge + dragWave + clickWave;
  }

  void main() {
    vUv = uv;
    float t = uTime * (0.35 + uSpeed * 0.75);

    float eps = 0.008;
    float hC = silkHeight(uv, t);
    float hR = silkHeight(uv + vec2(eps, 0.0), t);
    float hT = silkHeight(uv + vec2(0.0, eps), t);

    vec3 pos = position;
    pos.z += hC;
    // Subtle lateral fabric gather toward folds
    pos.x += (hR - hC) * 0.45 + uDragOffset.x * exp(-length(uv - uPointer) * 3.5) * 0.35;
    pos.y += (hT - hC) * 0.45 + uDragOffset.y * exp(-length(uv - uPointer) * 3.5) * 0.35;

    vec3 tangentX = normalize(vec3(eps * 14.0, 0.0, hR - hC));
    vec3 tangentY = normalize(vec3(0.0, eps * 9.0, hT - hC));
    vNormal = normalize(cross(tangentX, tangentY));

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    vFoldHeight = hC;
    vPointerInfluence = exp(-length(uv - uPointer) * 4.2) * uInteraction;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,Ht=`
  precision highp float;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vFoldHeight;
  varying float vPointerInfluence;

  uniform float uTime;
  uniform float uIntro;
  uniform vec3 uColor0; // Warm Parchment / Alabaster
  uniform vec3 uColor1; // Dusty Teal
  uniform vec3 uColor2; // Midnight Petroleum
  uniform vec3 uColor3; // Restrained Gold Highlight
  uniform vec3 uBgColor;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);

    // Oblique grazing warm directional beam + cool sky fill
    vec3 keyLight = normalize(vec3(0.72, 0.42, 0.55));
    vec3 rimLight = normalize(vec3(-0.65, -0.35, 0.68));

    float diffKey = max(0.0, dot(N, keyLight));
    float diffRim = max(0.0, dot(N, rimLight));

    // Anisotropic silk sheen along fold crests
    vec3 H = normalize(keyLight + V);
    float sheen = pow(max(0.0, dot(N, H)), 14.0);
    float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.8);

    // Subsurface scattering translucency on thin elevated folds
    float sss = smoothstep(-0.35, 0.65, vFoldHeight) * pow(max(0.0, dot(-keyLight, N) + 0.65), 2.0);

    vec3 baseFabric = mix(uColor2, uColor1, smoothstep(-0.45, 0.35, vFoldHeight + diffRim * 0.35));
    baseFabric = mix(baseFabric, uColor0, pow(diffKey, 1.25) * 0.78);

    // Gold grazing highlight on silk crests and around pointer depression
    vec3 highlight = mix(uColor3, uColor0, 0.45) * (sheen * 0.65 + fresnel * 0.42 + sss * 0.25);
    vec3 col = baseFabric + highlight + uColor3 * vPointerInfluence * fresnel * 0.45;

    // Preserve readability on left third
    float leftScrim = smoothstep(0.0, 0.5, vUv.x);
    col = mix(mix(uBgColor * 0.78, col, 0.66), col, leftScrim);

    // Choreographed intro reveal
    float introMask = smoothstep(0.0, 1.0, uIntro * 1.25 - (1.0 - vUv.y) * 0.25);
    col = mix(uBgColor, col, introMask);

    gl_FragColor = vec4(col, 1.0);
  }
`,Qe=class{constructor(){this.id="silk-atmosphere";this.indexNumber="03";this.label="SILK ATMOSPHERE";this.headlineAccent="TRANSLUCENT FOLDS";this.shortDescription="Deformable 3D tessellated silk heightfield with analytical fold derivatives, grazing oblique beam lighting, and subsurface sheen.";this.helpText="HOVER TO DEPRESS FABRIC \xB7 DRAG TO STRETCH FOLDS \xB7 CLICK FOR WAVE";this.category="fabric";this.palettes=[oe("parchment","PARCHMENT",["#EAE2D3","#2E6F73","#0D222B","#D9A05B"],"#071117"),oe("obsidian-silk","OBSIDIAN SILK",["#D8D4E8","#3B2D64","#120E24","#E57A54"],"#080612"),oe("vermilion","VERMILION",["#F2E6DC","#B83A2A","#261110","#E09F5A"],"#110707")]}init(t){this.scene=new Ie.Scene;let s=t.width/Math.max(1,t.height);this.camera=new Ie.PerspectiveCamera(36,s,.1,100),this.camera.position.set(0,-.65,9.2),this.camera.lookAt(0,0,0);let e=t.isSoftwareGl?64:136,o=t.isSoftwareGl?42:88;this.geometry=new Ie.PlaneGeometry(16.5,10.2,e,o);let a=this.palettes[0];this.material=new Ie.ShaderMaterial({vertexShader:Ot,fragmentShader:Ht,uniforms:{uTime:{value:0},uSpeed:{value:.45},uInteraction:{value:.7},uPointer:{value:new Ie.Vector2(.62,.52)},uDragOffset:{value:new Ie.Vector2(0,0)},uClickPulse:{value:0},uClickPos:{value:new Ie.Vector2(.62,.52)},uIntro:{value:1},uColor0:{value:a.colors[0].clone()},uColor1:{value:a.colors[1].clone()},uColor2:{value:a.colors[2].clone()},uColor3:{value:a.colors[3].clone()},uBgColor:{value:new Ie.Color(a.bgHex)}},side:Ie.DoubleSide}),this.mesh=new Ie.Mesh(this.geometry,this.material),this.scene.add(this.mesh)}resize(t,s){let e=t/Math.max(1,s);this.camera.aspect=e,this.camera.updateProjectionMatrix();let o=Math.max(1,e/1.55);this.mesh.scale.set(o,1,1)}update(t,s,e,o){let a=this.palettes[o.paletteIndex%this.palettes.length],l=this.material.uniforms,d=pe(0,1,8,t);l.uColor0.value.lerp(a.colors[0],d),l.uColor1.value.lerp(a.colors[1],d),l.uColor2.value.lerp(a.colors[2],d),l.uColor3.value.lerp(a.colors[3],d),l.uBgColor.value.lerp(new Ie.Color(a.bgHex),d),l.uTime.value=s,l.uSpeed.value=o.reducedMotion?.02:o.speed/100,l.uInteraction.value=o.interaction/100*1.25,l.uPointer.value.set(e.x,e.y),l.uDragOffset.value.set(e.dragOffsetX,e.dragOffsetY),l.uClickPulse.value=e.clickPulse,l.uClickPos.value.set(e.clickX,e.clickY),l.uIntro.value=o.introProgress}render(t,s=null){t.setRenderTarget(s),t.setClearColor(this.material.uniforms.uBgColor.value,1),t.clear(),t.render(this.scene,this.camera)}reset(){this.material.uniforms.uDragOffset.value.set(0,0)}dispose(){this.geometry.dispose(),this.material.dispose()}};import*as xe from"./ol-vendor-three-186.js";var Ut=`
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uAspect;
  uniform vec3 uColor0;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform vec3 uBgColor;

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
    float t = uTime * (0.32 + uSpeed * 0.65);

    // Layered chromatic topographic ribbons
    float wave1 = sin(p.x * 3.2 + p.y * 2.1 + t * 0.8 + sin(p.y * 4.2 - t * 0.5) * 0.65);
    float wave2 = cos(p.x * 2.4 - p.y * 3.5 - t * 0.65 + cos(p.x * 3.6 + t * 0.4) * 0.55);
    float orb = exp(-length(p - vec2(0.18 + sin(t * 0.5) * 0.16, 0.04 + cos(t * 0.4) * 0.14)) * 2.4);

    vec3 col = uBgColor;
    col = mix(col, uColor0, smoothstep(-0.35, 0.65, wave1) * 0.85);
    col = mix(col, uColor1, smoothstep(-0.2, 0.75, wave2) * 0.78);
    col = mix(col, uColor2, orb * 0.92);
    col = mix(col, uColor3, smoothstep(0.35, 0.92, wave1 * wave2 + orb * 0.5) * 0.85);

    // Crisp architectural meridian lines & topographic rings (demonstrates lens magnification clearly)
    float contourField = (p.x * 4.5 + p.y * 2.5 + sin(p.y * 5.0 + t * 0.6) * 0.55);
    float contourLine = smoothstep(0.032, 0.0, abs(fract(contourField) - 0.5));
    float orthoGrid = smoothstep(0.015, 0.0, abs(fract(p.x * 3.0) - 0.5)) +
                      smoothstep(0.015, 0.0, abs(fract(p.y * 3.0) - 0.5));

    col += mix(uColor3, vec3(1.0), 0.55) * contourLine * 0.24;
    col += vec3(1.0, 0.96, 0.9) * clamp(orthoGrid, 0.0, 1.0) * 0.09;

    gl_FragColor = vec4(col, 1.0);
  }
`,Nt=`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D tSource;
  uniform float uTime;
  uniform float uInteraction;
  uniform vec2 uLensCenter;
  uniform vec2 uLensStretch;
  uniform float uFocalPower;
  uniform float uClickPulse;
  uniform float uAspect;
  uniform float uIntro;
  uniform vec3 uColor0;
  uniform vec3 uColor3;
  uniform vec3 uBgColor;

  void main() {
    vec2 uv = vUv;
    vec3 baseSource = texture2D(tSource, uv).rgb;

    // Relative position to the thick glass lens in aspect-corrected coordinates
    vec2 rel = (uv - uLensCenter) * vec2(uAspect, 1.0);

    // Slight rotation + stretch from pointer drag with spring recovery
    float angle = uLensStretch.x * 0.28 + sin(uTime * 0.35) * 0.06;
    float ca = cos(angle);
    float sa = sin(angle);
    vec2 rotRel = mat2(ca, -sa, sa, ca) * rel;

    // Elliptical organic lens radii (substantial right-side presence)
    vec2 radii = vec2(0.39 + uLensStretch.x * 0.09, 0.33 + uLensStretch.y * 0.08) *
                 mix(0.4, 1.0, uIntro);
    vec2 q = rotRel / max(vec2(0.05), radii);

    // Super-ellipse / capsule-like refined curvature
    float rNorm = pow(pow(abs(q.x), 2.15) + pow(abs(q.y), 2.15), 1.0 / 2.15);

    // Smooth boundary mask of the thick optical element
    float insideMask = 1.0 - smoothstep(0.965, 1.005, rNorm);

    // Spherical/aspheric dome height z = sqrt(1 - r^2) inside the lens
    float clampedR = min(0.995, rNorm);
    float domeZ = sqrt(max(0.01, 1.0 - clampedR * clampedR));

    // Outward 3D surface normal of the curved thick lens
    vec2 domeGrad = (q / max(0.12, domeZ)) * 0.85;
    vec3 normal = normalize(vec3(domeGrad.x, domeGrad.y, 1.0));

    // Nonlinear optical magnification + bevel refraction
    // uFocalPower toggles between convex magnification (+0.36) and concave wide-field (-0.28)
    float radialCurve = mix(1.0, 1.85, clampedR * clampedR);
    vec2 lensOffset = (uv - uLensCenter) * (-uFocalPower * radialCurve);
    vec2 bevelRefract = -normal.xy * (0.045 + 0.055 * pow(clampedR, 2.2)) * uInteraction;
    vec2 totalDisp = lensOffset + bevelRefract;

    // Chromatic aberration (RGB wavelength separation strongest near the thick lens rim)
    float dispersion = (0.004 + 0.014 * pow(clampedR, 2.4)) * (0.7 + 0.3 * uInteraction);
    vec2 dir = length(rel) > 0.0001 ? normalize(rel) : vec2(1.0, 0.0);

    vec2 uvR = clamp(uv + totalDisp + dir * dispersion, 0.002, 0.998);
    vec2 uvG = clamp(uv + totalDisp, 0.002, 0.998);
    vec2 uvB = clamp(uv + totalDisp - dir * dispersion, 0.002, 0.998);

    vec3 lensSample = vec3(
      texture2D(tSource, uvR).r,
      texture2D(tSource, uvG).g,
      texture2D(tSource, uvB).b
    );

    // Optical glass transmittance tint, Fresnel edge reflection, and caustic focal ring
    float fresnel = pow(1.0 - domeZ, 3.0);
    float rimBand = exp(-pow((rNorm - 0.96) / 0.032, 2.0));
    float innerCaustic = exp(-pow((rNorm - 0.82) / 0.07, 2.0)) *
                         (0.5 + 0.5 * sin(atan(rotRel.y, rotRel.x) * 2.0 + uTime * 1.4));

    vec3 lightDir1 = normalize(vec3(-0.55, 0.65, 0.52));
    vec3 lightDir2 = normalize(vec3(0.65, -0.45, 0.61));
    float spec1 = pow(max(0.0, dot(normal, lightDir1)), 36.0);
    float spec2 = pow(max(0.0, dot(normal, lightDir2)), 24.0);

    vec3 glassInterior = lensSample * 1.06 +
                         mix(uColor3, vec3(1.0), 0.6) * fresnel * 0.28 +
                         mix(uColor0, vec3(1.0, 0.95, 0.88), 0.5) * innerCaustic * 0.25 +
                         vec3(1.0, 0.98, 0.95) * (spec1 * 0.55 + spec2 * 0.32);

    // Subtle exterior drop-shadow / caustic halo just outside the lens rim
    float outerShadow = exp(-pow((rNorm - 1.03) / 0.06, 2.0)) * step(1.0, rNorm);
    vec3 outsideColor = baseSource * (1.0 - outerShadow * 0.38);

    vec3 col = mix(outsideColor, glassInterior, insideMask);
    // Crisp specular glass rim edge
    col += mix(uColor3, vec3(1.0), 0.75) * rimBand * (0.48 + uClickPulse * 0.5);

    // Left readability veil
    float leftVeil = smoothstep(0.0, 0.5, uv.x);
    col = mix(mix(uBgColor * 0.74, col, 0.68), col, leftVeil);

    gl_FragColor = vec4(col, 1.0);
  }
`,ea=class{constructor(){this.id="glass-lens";this.indexNumber="04";this.label="GLASS LENS";this.headlineAccent="SHIFT PERSPECTIVE";this.shortDescription="Movable thick-glass optical element refracting a separate chromatic meridian pass with spring inertia, rim stretch, and dual focal lengths.";this.helpText="MOVE TO GUIDE LENS \xB7 DRAG TO STRETCH RIM \xB7 CLICK TO TOGGLE FOCAL POWER";this.category="lens";this.palettes=[oe("lagoon","LAGOON",["#06B6D4","#10B981","#FF6B4A","#6366F1"],"#050C14"),oe("rose-quartz","ROSE QUARTZ",["#F472B6","#FB923C","#8B5CF6","#FDE047"],"#100712"),oe("dusk","DUSK",["#3B82F6","#F97316","#A855F7","#2DD4BF"],"#070914")];this.centerSpringX={value:.65,velocity:0};this.centerSpringY={value:.52,velocity:0};this.stretchSpringX={value:0,velocity:0};this.stretchSpringY={value:0,velocity:0};this.focalSpring={value:.36,velocity:0}}init(t){let s=Math.max(128,Math.floor(t.width*.75)),e=Math.max(128,Math.floor(t.height*.75));this.sourceTarget=new xe.WebGLRenderTarget(s,e,{minFilter:xe.LinearFilter,magFilter:xe.LinearFilter,format:xe.RGBAFormat,depthBuffer:!1,stencilBuffer:!1});let o=this.palettes[0],a=t.width/Math.max(1,t.height);this.sourcePass=new Pe(new xe.ShaderMaterial({vertexShader:Re,fragmentShader:Ut,uniforms:{uTime:{value:0},uSpeed:{value:.45},uAspect:{value:a},uColor0:{value:o.colors[0].clone()},uColor1:{value:o.colors[1].clone()},uColor2:{value:o.colors[2].clone()},uColor3:{value:o.colors[3].clone()},uBgColor:{value:new xe.Color(o.bgHex)}},depthTest:!1,depthWrite:!1})),this.lensPass=new Pe(new xe.ShaderMaterial({vertexShader:Re,fragmentShader:Nt,uniforms:{tSource:{value:this.sourceTarget.texture},uTime:{value:0},uInteraction:{value:.7},uLensCenter:{value:new xe.Vector2(.65,.52)},uLensStretch:{value:new xe.Vector2(0,0)},uFocalPower:{value:.36},uClickPulse:{value:0},uAspect:{value:a},uIntro:{value:1},uColor0:{value:o.colors[0].clone()},uColor3:{value:o.colors[3].clone()},uBgColor:{value:new xe.Color(o.bgHex)}},depthTest:!1,depthWrite:!1}))}resize(t,s,e){let o=Math.min(.9,.65*e);this.sourceTarget.setSize(Math.max(128,Math.floor(t*o)),Math.max(128,Math.floor(s*o)));let a=t/Math.max(1,s);this.sourcePass.material.uniforms.uAspect.value=a,this.lensPass.material.uniforms.uAspect.value=a}update(t,s,e,o){let a=this.palettes[o.paletteIndex%this.palettes.length],l=this.sourcePass.material.uniforms,d=this.lensPass.material.uniforms,h=pe(0,1,8,t);l.uColor0.value.lerp(a.colors[0],h),l.uColor1.value.lerp(a.colors[1],h),l.uColor2.value.lerp(a.colors[2],h),l.uColor3.value.lerp(a.colors[3],h);let m=new xe.Color(a.bgHex);l.uBgColor.value.lerp(m,h),d.uColor0.value.lerp(a.colors[0],h),d.uColor3.value.lerp(a.colors[3],h),d.uBgColor.value.lerp(m,h);let L=o.interaction/100*1.25,n=o.reducedMotion?.02:o.speed/100,g=.65+Math.sin(s*.45)*.035*n,u=.52+Math.cos(s*.38)*.03*n,p=e.isPointerInside?xe.MathUtils.clamp(xe.MathUtils.lerp(.64,e.x,.68*Math.min(1,L)),.28,.84):g,c=e.isPointerInside?xe.MathUtils.clamp(xe.MathUtils.lerp(.52,e.y,.68*Math.min(1,L)),.22,.8):u;this.centerSpringX=Se(this.centerSpringX,p,65,9,t),this.centerSpringY=Se(this.centerSpringY,c,65,9,t);let v=e.dragOffsetX*1.25+e.smoothVx*.06,w=e.dragOffsetY*1.25+e.smoothVy*.06;this.stretchSpringX=Se(this.stretchSpringX,v,130,8,t),this.stretchSpringY=Se(this.stretchSpringY,w,130,8,t);let b=e.clickCount%2===0?.36:-.26;this.focalSpring=Se(this.focalSpring,b,110,10,t),l.uTime.value=s,l.uSpeed.value=n,d.uTime.value=s,d.uInteraction.value=L,d.uLensCenter.value.set(this.centerSpringX.value,this.centerSpringY.value),d.uLensStretch.value.set(this.stretchSpringX.value,this.stretchSpringY.value),d.uFocalPower.value=this.focalSpring.value,d.uClickPulse.value=e.clickPulse,d.uIntro.value=o.introProgress}render(t,s=null){this.sourcePass.render(t,this.sourceTarget),this.lensPass.material.uniforms.tSource.value=this.sourceTarget.texture,this.lensPass.render(t,s)}reset(){this.centerSpringX={value:.65,velocity:0},this.centerSpringY={value:.52,velocity:0},this.stretchSpringX={value:0,velocity:0},this.stretchSpringY={value:0,velocity:0},this.focalSpring={value:.36,velocity:0}}dispose(){this.sourceTarget.dispose(),this.sourcePass.dispose(),this.lensPass.dispose()}};import*as Ce from"./ol-vendor-three-186.js";var zt=`
  precision highp float;

  varying vec2 vUv;
  varying float vRibbonFold;
  varying float vTravelWave;

  uniform float uTime;
  uniform float uSpeed;
  uniform float uInteraction;
  uniform float uLayerIndex;
  uniform float uDepthFactor;
  uniform vec2 uLayerPointer;
  uniform float uClickPulse;
  uniform float uClickX;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float t = uTime * (0.32 + uSpeed * 0.65) + uLayerIndex * 1.45;

    // Smooth correlated spatial functions along the curtain span
    float xNorm = uv.x * 2.0 - 1.0;
    float waveA = sin(xNorm * 3.2 + t * 0.85) * 0.75;
    float waveB = cos(xNorm * 5.4 - t * 0.62 + uLayerIndex) * 0.38;
    float waveC = sin(xNorm * 1.8 - t * 0.4) * 0.55;

    // Magnetic attraction toward depth-lagged pointer
    float ptrX = uLayerPointer.x * 2.0 - 1.0;
    float ptrY = uLayerPointer.y * 2.0 - 1.0;
    float distToPtr = abs(xNorm - ptrX);
    float magPull = exp(-distToPtr * distToPtr * (3.5 + uDepthFactor * 2.5)) *
                    uInteraction * (0.45 + uDepthFactor * 0.95);

    // Traveling soliton wave along the curtain on click
    float clickCenter = (uClickX * 2.0 - 1.0);
    float waveFront = (1.0 - uClickPulse) * 2.2;
    float distWave = abs(abs(xNorm - clickCenter) - waveFront);
    float soliton = exp(-distWave * distWave * 18.0) * uClickPulse * uInteraction * (0.6 + uDepthFactor * 0.6);

    // Top of curtain sways more than base for authentic hanging drapery physics
    float swayProfile = mix(0.35, 1.15, uv.y);
    float displacementY = (waveA + waveB) * 0.45 * swayProfile +
                          (ptrY * 1.2 - pos.y * 0.15) * magPull +
                          sin(xNorm * 14.0 - uTime * 6.0) * soliton * 0.65;
    float displacementZ = (waveC + waveB * 0.6) * 0.85 * swayProfile +
                          magPull * 1.15 +
                          soliton * 0.8;

    pos.y += displacementY;
    pos.z += displacementZ;
    // Slight diagonal tilt across the sky
    pos.y += xNorm * (0.35 - uLayerIndex * 0.14);

    vRibbonFold = (waveA - waveB) * 0.5 + magPull * 0.8;
    vTravelWave = soliton;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,qt=`
  precision highp float;

  varying vec2 vUv;
  varying float vRibbonFold;
  varying float vTravelWave;

  uniform float uTime;
  uniform float uLayerIndex;
  uniform float uDepthFactor;
  uniform float uIntro;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorAccent;

  void main() {
    // Sharp lower curtain hem with tall luminous vertical drapery fade
    float bottomHem = smoothstep(0.03, 0.14, vUv.y);
    float lowerIntenseBand = exp(-pow((vUv.y - 0.16) / 0.11, 2.0));
    float topFade = pow(max(0.0, 1.0 - vUv.y), 1.45);
    float verticalProfile = bottomHem * topFade;

    // Horizontal fade near screen edges
    float horizFade = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);

    // Distinct vertical aurora curtain pleats and magnetic rays
    float rayFreq = 22.0 + uLayerIndex * 5.0;
    float pleat1 = sin(vUv.x * rayFreq + vRibbonFold * 3.2 + uTime * 0.55) * 0.5 + 0.5;
    float pleat2 = cos(vUv.x * (rayFreq * 1.85) - uTime * 0.38 + uLayerIndex * 2.3) * 0.5 + 0.5;
    float rayStriation = pow(pleat1 * 0.65 + pleat2 * 0.35, 1.8);
    float curtainDensity = mix(0.28, 1.0, rayStriation);

    // Rich ionized lower hem transitioning into upper atmospheric curtain
    vec3 col = mix(uColorPrimary, uColorSecondary, smoothstep(0.12, 0.78, vUv.y));
    col = mix(col, uColorAccent * 1.25, lowerIntenseBand * 0.82);

    // Brighten folds and traveling click soliton wave
    float foldGlow = smoothstep(0.08, 0.75, abs(vRibbonFold)) * 0.48;
    col += uColorAccent * (foldGlow + vTravelWave * 1.35);

    float alpha = verticalProfile * horizFade * (curtainDensity * 0.75 + lowerIntenseBand * 0.45) *
                  (0.42 + uDepthFactor * 0.45) * uIntro;
    float leftCalm = mix(0.65, 1.0, smoothstep(0.0, 0.48, vUv.x));

    gl_FragColor = vec4(col * leftCalm * (1.05 + vTravelWave * 0.65), clamp(alpha, 0.0, 0.95));
  }
`,aa=class{constructor(){this.id="aurora-field";this.indexNumber="05";this.label="AURORA FIELD";this.headlineAccent="MAGNETIC CURTAINS";this.shortDescription="Five differentiated-depth 3D luminous ribbon curtains with magnetic pointer attraction, group delay parallax, and traveling soliton waves.";this.helpText="SWEEP TO ATTRACT CURTAINS BY DEPTH \xB7 CLICK TO SEND TRAVELING WAVE";this.category="field";this.palettes=[oe("borealis","BOREALIS",["#00F5D4","#3B82F6","#9D4EDD","#10B981"],"#030611"),oe("solar-storm","SOLAR STORM",["#FF2A85","#7209B7","#FFB703","#4361EE"],"#070412"),oe("cryo","CRYO",["#38BDF8","#6EE7B7","#6366F1","#A5F3FC"],"#020810")];this.layers=[];this.bgColor=new Ce.Color("#030611")}init(t){this.scene=new Ce.Scene;let s=t.width/Math.max(1,t.height);this.camera=new Ce.PerspectiveCamera(42,s,.1,100),this.camera.position.set(0,0,9.5);let e=t.isSoftwareGl?64:130,o=t.isSoftwareGl?12:22;this.geometry=new Ce.PlaneGeometry(17.5,4.6,e,o);let a=this.palettes[0];this.bgColor.set(a.bgHex);let l=5;this.layers=[];for(let d=0;d<l;d++){let h=d/(l-1),m=-2.8+h*4.4,L=1.15-h*2.15,n=new Ce.ShaderMaterial({vertexShader:zt,fragmentShader:qt,uniforms:{uTime:{value:0},uSpeed:{value:.45},uInteraction:{value:.7},uLayerIndex:{value:d},uDepthFactor:{value:h},uLayerPointer:{value:new Ce.Vector2(.62,.52)},uClickPulse:{value:0},uClickX:{value:.62},uIntro:{value:1},uColorPrimary:{value:a.colors[d%4].clone()},uColorSecondary:{value:a.colors[(d+1)%4].clone()},uColorAccent:{value:a.colors[(d+2)%4].clone()}},transparent:!0,depthWrite:!1,blending:Ce.AdditiveBlending,side:Ce.DoubleSide}),g=new Ce.Mesh(this.geometry,n);g.position.set(.4,L,m),g.renderOrder=d,this.scene.add(g),this.layers.push({mesh:g,material:n,depthFactor:h,springX:{value:.62,velocity:0},springY:{value:.52,velocity:0}})}}resize(t,s){let e=t/Math.max(1,s);this.camera.aspect=e,this.camera.updateProjectionMatrix()}update(t,s,e,o){let a=this.palettes[o.paletteIndex%this.palettes.length],l=pe(0,1,8,t);this.bgColor.lerp(new Ce.Color(a.bgHex),l);let d=o.reducedMotion?.02:o.speed/100,h=o.interaction/100*1.25;for(let m=0;m<this.layers.length;m++){let L=this.layers[m],n=22+L.depthFactor*95,g=6.5+L.depthFactor*5;L.springX=Se(L.springX,e.x,n,g,t),L.springY=Se(L.springY,e.y,n,g,t);let u=L.material.uniforms;u.uColorPrimary.value.lerp(a.colors[m%4],l),u.uColorSecondary.value.lerp(a.colors[(m+1)%4],l),u.uColorAccent.value.lerp(a.colors[(m+2)%4],l),u.uTime.value=s,u.uSpeed.value=d,u.uInteraction.value=h,u.uLayerPointer.value.set(L.springX.value,L.springY.value),u.uClickPulse.value=e.clickPulse,u.uClickX.value=e.clickX,u.uIntro.value=o.introProgress}}render(t,s=null){t.setRenderTarget(s),t.setClearColor(this.bgColor,1),t.clear(),t.render(this.scene,this.camera)}reset(){for(let t of this.layers)t.springX={value:.62,velocity:0},t.springY={value:.52,velocity:0}}dispose(){this.geometry.dispose();for(let t of this.layers)t.material.dispose()}};import*as me from"./ol-vendor-three-186.js";var $a=`
  precision highp float;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDepth;

  uniform float uTime;
  uniform float uSpeed;
  uniform float uInteraction;
  uniform float uRibbonIndex;
  uniform float uWeaveFactor;
  uniform vec2 uPointer;
  uniform vec2 uDragOffset;
  uniform float uWheelOffset;
  uniform float uClickPulse;
  uniform float uIsShadowPass;

  void main() {
    vUv = uv;
    float s = uv.x * 2.0 - 1.0; // -1..1 along the ribbon length
    float w = uv.y * 2.0 - 1.0; // -1..1 across ribbon width

    float t = uTime * (0.3 + uSpeed * 0.65);
    float idx = uRibbonIndex;

    // Parallel diagonal band layout vs interlaced sculptural weave
    float laneSpacing = 0.92;
    float baseOffset = (idx - 3.0) * laneSpacing;

    // Diagonal sweep angle
    float angle = 0.42 + sin(idx * 1.3) * 0.05;
    float ca = cos(angle);
    float sa = sin(angle);

    // Spline centerline coordinates before rotation
    float pathX = s * 11.5;
    float parallelY = baseOffset + sin(s * 2.4 + t * 0.75 + idx * 0.85) * 0.52;
    float wovenY = baseOffset * 0.65 + sin(s * 3.6 - t * 0.9 + idx * 1.55) * 1.35;
    float pathY = mix(parallelY, wovenY, uWeaveFactor) + uWheelOffset * (0.35 + idx * 0.08);

    // Depth separation and over-under interlacing in Z
    float baseZ = (mod(idx, 3.0) - 1.0) * 0.72;
    float weaveZ = cos(s * 3.6 - t * 0.9 + idx * 1.55) * 0.85 * uWeaveFactor;
    float pathZ = baseZ + weaveZ;

    // Pointer depth-dependent parallax tilt & curvature tightening on click
    vec2 ptrWorld = (uPointer - 0.5) * vec2(12.0, 7.5);
    vec2 approxWorldXY = vec2(pathX * ca - pathY * sa, pathX * sa + pathY * ca);
    float ptrDist = length(approxWorldXY - ptrWorld);
    float nearInfluence = exp(-ptrDist * ptrDist * 0.14) * uInteraction;
    float parallaxScale = 0.55 + (pathZ + 1.5) * 0.45;

    pathY += (uDragOffset.y * 1.6 + (uPointer.y - 0.5) * 0.85) * nearInfluence * parallaxScale;
    pathZ += nearInfluence * 0.95 * parallaxScale + uClickPulse * sin(s * 6.0 + idx) * 0.55;

    // Ribbon width & twist angle along spine
    float ribbonHalfWidth = (0.58 + mod(idx, 2.0) * 0.18) * (1.0 - uClickPulse * 0.2);
    float twist = sin(s * 2.6 + t * 0.6 + idx * 1.1) * 0.48 +
                  nearInfluence * 0.65 * (uPointer.x - 0.5) +
                  uDragOffset.x * 0.55;

    float ct = cos(twist);
    float st = sin(twist);

    // Cross-section offset with subtle bevel thickness curvature
    vec3 widthOffset = vec3(0.0, w * ribbonHalfWidth * ct, w * ribbonHalfWidth * st);
    vec3 localNormal = normalize(vec3(
      -sin(s * 2.4 + t * 0.75 + idx * 0.85) * 0.22,
      -st + w * 0.28,
      ct
    ));

    vec3 spinePos = vec3(pathX, pathY, pathZ) + widthOffset;
    // Rotate diagonally across viewport
    vec3 finalPos = vec3(
      spinePos.x * ca - spinePos.y * sa + 1.15,
      spinePos.x * sa + spinePos.y * ca,
      spinePos.z
    );

    vec3 finalNormal = normalize(vec3(
      localNormal.x * ca - localNormal.y * sa,
      localNormal.x * sa + localNormal.y * ca,
      localNormal.z
    ));

    if (uIsShadowPass > 0.5) {
      // Soft contact shadow projected onto back wall plane at z = -2.35
      float shadowDrop = max(0.1, finalPos.z + 2.35);
      finalPos.x += shadowDrop * 0.32;
      finalPos.y -= shadowDrop * 0.38;
      finalPos.z = -2.35;
    }

    vNormal = finalNormal;
    vec4 worldPos = modelMatrix * vec4(finalPos, 1.0);
    vWorldPos = worldPos.xyz;
    vDepth = finalPos.z;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Ja=`
  precision highp float;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDepth;

  uniform float uRibbonIndex;
  uniform float uMaterialType; // 0 = satin metal, 1 = tinted architectural glass
  uniform float uIsShadowPass;
  uniform float uIntro;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorEdge;
  uniform vec3 uBgColor;

  void main() {
    if (uIsShadowPass > 0.5) {
      // Soft contact shadow with feathered edges
      float edgeSoft = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
      gl_FragColor = vec4(0.0, 0.0, 0.0, edgeSoft * 0.42 * uIntro);
      return;
    }

    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);

    vec3 keyLight = normalize(vec3(0.65, 0.55, 0.72));
    vec3 fillLight = normalize(vec3(-0.7, -0.35, 0.58));

    float diffKey = max(0.0, dot(N, keyLight));
    float diffFill = max(0.0, dot(N, fillLight));

    vec3 H = normalize(keyLight + V);
    float specPower = uMaterialType > 0.5 ? 42.0 : 16.0;
    float spec = pow(max(0.0, dot(N, H)), specPower);
    float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.6);

    // Beveled edge highlight along ribbon borders (uv.y near 0 or 1)
    float borderDist = min(vUv.y, 1.0 - vUv.y);
    float bevelRim = smoothstep(0.08, 0.0, borderDist);

    // Base color mixing along length and depth
    vec3 baseCol = mix(uColorPrimary, uColorSecondary, smoothstep(-1.0, 1.0, sin(vUv.x * 4.5 + uRibbonIndex)));
    vec3 litCol = baseCol * (0.32 + diffKey * 0.68 + diffFill * 0.25);

    // Add satin metal anisotropy or glass internal sheen
    litCol += mix(uColorEdge, vec3(1.0, 0.97, 0.94), 0.55) * (spec * 0.62 + fresnel * 0.38 + bevelRim * 0.52);

    // Depth atmospheric cue
    float depthShade = clamp((vDepth + 2.0) / 3.8, 0.55, 1.15);
    litCol *= depthShade;

    // Choreographed directional clip along ribbon length on intro
    float introClip = smoothstep(vUv.x - 0.15, vUv.x + 0.15, uIntro * 1.15);
    float alpha = (uMaterialType > 0.5 ? 0.86 : 0.96) * introClip;

    gl_FragColor = vec4(litCol, alpha);
  }
`,ta=class{constructor(){this.id="chromatic-ribbons";this.indexNumber="06";this.label="CHROMATIC RIBBONS";this.headlineAccent="SCULPTURAL WEAVE";this.shortDescription="Seven 2.5D procedural spline ribbons of alternating tinted glass and satin metal with twisted normals, projected contact shadows, and woven interlacing.";this.helpText="MOVE FOR DEPTH PARALLAX \xB7 CLICK TO INTERLACE BANDS \xB7 SCROLL TO SHIFT";this.category="ribbon";this.palettes=[oe("atelier","ATELIER",["#F472B6","#FDE68A","#60A5FA","#FB7185"],"#0B0A10"),oe("iridium","IRIDIUM",["#38BDF8","#94A3B8","#A3E635","#818CF8"],"#070A12"),oe("copper-studio","COPPER STUDIO",["#EA580C","#FBBF24","#14B8A6","#F87171"],"#110908")];this.ribbons=[];this.bgColor=new me.Color("#0B0A10");this.weaveSpring={value:.35,velocity:0}}init(t){this.scene=new me.Scene;let s=t.width/Math.max(1,t.height);this.camera=new me.PerspectiveCamera(38,s,.1,100),this.camera.position.set(0,0,10.5);let e=t.isSoftwareGl?64:128,o=t.isSoftwareGl?8:16;this.geometry=new me.PlaneGeometry(1,1,e,o);let a=this.palettes[0];this.bgColor.set(a.bgHex);let l=7;this.ribbons=[];for(let d=0;d<l;d++){let h={uTime:{value:0},uSpeed:{value:.45},uInteraction:{value:.7},uRibbonIndex:{value:d},uWeaveFactor:{value:.35},uPointer:{value:new me.Vector2(.62,.52)},uDragOffset:{value:new me.Vector2(0,0)},uWheelOffset:{value:0},uClickPulse:{value:0},uMaterialType:{value:d%2},uIsShadowPass:{value:0},uIntro:{value:1},uColorPrimary:{value:a.colors[d%4].clone()},uColorSecondary:{value:a.colors[(d+1)%4].clone()},uColorEdge:{value:a.colors[(d+2)%4].clone()},uBgColor:{value:new me.Color(a.bgHex)}},m=me.UniformsUtils.clone(h);m.uIsShadowPass.value=1;let L=new me.ShaderMaterial({vertexShader:$a,fragmentShader:Ja,uniforms:m,transparent:!0,depthWrite:!1,side:me.DoubleSide}),n=new me.ShaderMaterial({vertexShader:$a,fragmentShader:Ja,uniforms:h,transparent:!0,depthWrite:!0,side:me.DoubleSide}),g=new me.Mesh(this.geometry,L);g.frustumCulled=!1,g.renderOrder=d;let u=new me.Mesh(this.geometry,n);u.frustumCulled=!1,u.renderOrder=10+d,this.scene.add(g),this.scene.add(u),this.ribbons.push({mesh:u,shadowMesh:g,material:n,shadowMaterial:L})}}resize(t,s){let e=t/Math.max(1,s);this.camera.aspect=e,this.camera.updateProjectionMatrix()}update(t,s,e,o){let a=this.palettes[o.paletteIndex%this.palettes.length],l=pe(0,1,8,t);this.bgColor.lerp(new me.Color(a.bgHex),l);let d=o.reducedMotion?.02:o.speed/100,h=o.interaction/100*1.25,m=Math.sin(s*.28)*.5+.5,L=e.clickCount%2===1?1:.25+m*.45;this.weaveSpring=Se(this.weaveSpring,L,75,8.5,t);for(let n=0;n<this.ribbons.length;n++){let g=this.ribbons[n];for(let u of[g.material,g.shadowMaterial]){let p=u.uniforms;p.uColorPrimary.value.lerp(a.colors[n%4],l),p.uColorSecondary.value.lerp(a.colors[(n+1)%4],l),p.uColorEdge.value.lerp(a.colors[(n+2)%4],l),p.uBgColor.value.copy(this.bgColor),p.uTime.value=s,p.uSpeed.value=d,p.uInteraction.value=h,p.uWeaveFactor.value=this.weaveSpring.value,p.uPointer.value.set(e.x,e.y),p.uDragOffset.value.set(e.dragOffsetX,e.dragOffsetY),p.uWheelOffset.value=e.wheelDelta,p.uClickPulse.value=e.clickPulse,p.uIntro.value=o.introProgress}}}render(t,s=null){t.setRenderTarget(s),t.setClearColor(this.bgColor,1),t.clear(),t.render(this.scene,this.camera)}reset(){this.weaveSpring={value:.35,velocity:0}}dispose(){this.geometry.dispose();for(let t of this.ribbons)t.material.dispose(),t.shadowMaterial.dispose()}};import*as ce from"./ol-vendor-three-186.js";var Wt=`
  precision highp float;

  attribute vec3 aInstancePos;
  attribute vec2 aInstanceOffset;
  attribute vec3 aInstanceMeta; // x = scale, y = colorIdx, z = pulseEnergy

  varying vec2 vUv;
  varying float vDepth;
  varying float vColorIdx;
  varying float vPulse;

  uniform float uAspect;
  uniform float uIntro;

  void main() {
    vUv = uv;
    vDepth = aInstancePos.z;
    vColorIdx = aInstanceMeta.y;
    vPulse = aInstanceMeta.z;

    float radius = aInstanceMeta.x * (1.0 + vPulse * 0.28) * mix(0.2, 1.0, uIntro);
    vec2 quadOffset = (uv - 0.5) * 2.0 * radius;
    quadOffset.x /= max(0.5, uAspect);

    vec2 finalXY = (aInstancePos.xy + aInstanceOffset) * 2.0 - 1.0 + quadOffset;
    gl_Position = vec4(finalXY, 0.0, 1.0);
  }
`,Gt=`
  precision highp float;

  varying vec2 vUv;
  varying float vDepth;
  varying float vColorIdx;
  varying float vPulse;

  uniform vec3 uColor0;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;

  vec3 pickColor(float idx) {
    if (idx < 0.5) return uColor0;
    if (idx < 1.5) return uColor1;
    if (idx < 2.5) return uColor2;
    return uColor3;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Out-of-focus camera aperture profile: soft interior volume + spherical caustic rim
    float sharpness = mix(2.2, 7.5, vDepth);
    float softDisc = 1.0 - smoothstep(0.35, 1.0, r);
    float apertureRing = exp(-pow((r - 0.78) * sharpness, 2.0)) * (0.45 + vDepth * 0.55);

    vec3 baseCol = pickColor(vColorIdx);
    vec3 rimCol = pickColor(mod(vColorIdx + 1.0, 4.0));

    // Chromatic rim aberration inside the bokeh disc
    float angle = atan(p.y, p.x);
    float directionalCaustic = 0.65 + 0.35 * sin(angle * 2.0 + vDepth * 6.0);

    vec3 col = baseCol * softDisc * 0.68 +
               mix(baseCol, rimCol, 0.55) * apertureRing * directionalCaustic * 1.15 +
               vec3(1.0, 0.96, 0.9) * vPulse * (softDisc * 0.5 + apertureRing * 0.8);

    float alpha = (softDisc * 0.42 + apertureRing * 0.55) * mix(0.28, 0.72, vDepth);
    gl_FragColor = vec4(col, alpha);
  }
`,oa=class{constructor(){this.id="bokeh-reactor";this.indexNumber="07";this.label="BOKEH REACTOR";this.headlineAccent="OPTICAL APERTURE";this.shortDescription="Instanced translucent camera-aperture light lobes with depth-attenuated repulsion physics, shadowed pointer cavity, and radial shockwave pulses.";this.helpText="MOVE TO PART LIGHT VOLUMES \xB7 CLICK TO EMIT APERTURE PULSE";this.category="bokeh";this.palettes=[oe("chamber","CHAMBER",["#FF9E7D","#67E8F9","#3B82F6","#F43F5E"],"#050B16"),oe("nebula","NEBULA",["#FBBF24","#A855F7","#06B6D4","#EC4899"],"#080614"),oe("halide","HALIDE",["#34D399","#FB7185","#60A5FA","#FDE047"],"#040D12")];this.particles=[];this.bgColor=new ce.Color("#050B16")}init(t){this.scene=new ce.Scene,this.camera=new ce.OrthographicCamera(-1,1,1,-1,0,1);let s=40;this.particles=[];let e=new Float32Array(s*3);this.offsetArray=new Float32Array(s*2),this.metaArray=new Float32Array(s*3);for(let l=0;l<s;l++){let d=l/s,h=l*2.3999632,m=Math.sqrt(d)*.44,L=ce.MathUtils.clamp(.58+Math.cos(h)*m*1.15,.08,.95),n=ce.MathUtils.clamp(.5+Math.sin(h)*m*.95,.08,.92),g=l%7/6,u=ce.MathUtils.lerp(.34,.09,g*.85),p=l%4;this.particles.push({baseX:L,baseY:n,depth:g,radius:u,colorIdx:p,phase:l*1.17,offsetX:0,offsetY:0,vx:0,vy:0,pulse:0}),e[l*3+0]=L,e[l*3+1]=n,e[l*3+2]=g,this.metaArray[l*3+0]=u,this.metaArray[l*3+1]=p,this.metaArray[l*3+2]=0}let o=new ce.PlaneGeometry(1,1);this.geometry=new ce.InstancedBufferGeometry,this.geometry.index=o.index,this.geometry.attributes.position=o.attributes.position,this.geometry.attributes.uv=o.attributes.uv,this.geometry.instanceCount=s,this.geometry.setAttribute("aInstancePos",new ce.InstancedBufferAttribute(e,3)),this.offsetAttr=new ce.InstancedBufferAttribute(this.offsetArray,2),this.metaAttr=new ce.InstancedBufferAttribute(this.metaArray,3),this.geometry.setAttribute("aInstanceOffset",this.offsetAttr),this.geometry.setAttribute("aInstanceMeta",this.metaAttr);let a=this.palettes[0];this.bgColor.set(a.bgHex),this.material=new ce.ShaderMaterial({vertexShader:Wt,fragmentShader:Gt,uniforms:{uAspect:{value:t.width/Math.max(1,t.height)},uIntro:{value:1},uColor0:{value:a.colors[0].clone()},uColor1:{value:a.colors[1].clone()},uColor2:{value:a.colors[2].clone()},uColor3:{value:a.colors[3].clone()}},transparent:!0,depthWrite:!1,blending:ce.AdditiveBlending}),this.mesh=new ce.Mesh(this.geometry,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}resize(t,s){this.material.uniforms.uAspect.value=t/Math.max(1,s)}update(t,s,e,o){let a=this.palettes[o.paletteIndex%this.palettes.length],l=pe(0,1,8,t);this.bgColor.lerp(new ce.Color(a.bgHex),l);let d=this.material.uniforms;d.uColor0.value.lerp(a.colors[0],l),d.uColor1.value.lerp(a.colors[1],l),d.uColor2.value.lerp(a.colors[2],l),d.uColor3.value.lerp(a.colors[3],l),d.uIntro.value=o.introProgress;let h=o.paused?0:Math.min(t,.04),m=o.reducedMotion?.02:o.speed/100,L=o.interaction/100*1.25,n=d.uAspect.value;for(let g=0;g<this.particles.length;g++){let u=this.particles[g],p=.45+u.depth*.9,c=Math.sin(s*(.28+m*.5)+u.phase)*.045*p,v=Math.cos(s*(.24+m*.45)+u.phase*1.3)*.045*p,w=u.baseX+u.offsetX,b=u.baseY+u.offsetY,y=(w-e.x)*n,M=b-e.y,D=Math.hypot(y,M),_=.34,A=0,z=0;if(D<_&&D>.001){let B=Math.pow(1-D/_,2)*1.85*L*p;A=y/D/n*B,z=M/D*B}if(e.clickPulse>.01){let B=(w-e.clickX)*n,$=b-e.clickY,U=Math.hypot(B,$),J=(1-e.clickPulse)*.95,q=Math.exp(-Math.pow((U-J)/.14,2))*e.clickPulse*L;u.pulse=Math.max(u.pulse,q*1.3),U>.001&&(A+=B/U/n*q*.95,z+=$/U*q*.95)}let Y=28+u.depth*45,C=5.5+u.depth*3.5,F=(c-u.offsetX)*Y+A*26,i=(v-u.offsetY)*Y+z*26;u.vx+=(F-u.vx*C)*h,u.vy+=(i-u.vy*C)*h,u.offsetX+=u.vx*h,u.offsetY+=u.vy*h,u.pulse=pe(u.pulse,0,4.5,h),this.offsetArray[g*2+0]=u.offsetX,this.offsetArray[g*2+1]=u.offsetY,this.metaArray[g*3+2]=u.pulse}this.offsetAttr.needsUpdate=!0,this.metaAttr.needsUpdate=!0}render(t,s=null){t.setRenderTarget(s),t.setClearColor(this.bgColor,1),t.clear(),t.render(this.scene,this.camera)}reset(){for(let t=0;t<this.particles.length;t++){let s=this.particles[t];s.offsetX=0,s.offsetY=0,s.vx=0,s.vy=0,s.pulse=0,this.offsetArray[t*2+0]=0,this.offsetArray[t*2+1]=0,this.metaArray[t*3+2]=0}this.offsetAttr.needsUpdate=!0,this.metaAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};import*as _e from"./ol-vendor-three-186.js";var Vt=`
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uInteraction;
  uniform vec2 uPointer;
  uniform vec2 uPointerVel;
  uniform vec2 uDragOffset;
  uniform float uClickPulse;
  uniform vec2 uClickPos;
  uniform float uAspect;
  uniform float uIntro;
  uniform vec3 uColor0; // Copper / Coral
  uniform vec3 uColor1; // Warm Amber
  uniform vec3 uColor2; // Cool Slate
  uniform vec3 uColor3; // Deep Teal
  uniform vec3 uBgColor;

  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  // Underlying chromatic gradient field that facets refract
  vec3 sampleBackdrop(vec2 uv, float t) {
    vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
    float g1 = sin(p.x * 2.2 - p.y * 1.8 + t * 0.55) * 0.5 + 0.5;
    float g2 = cos(p.x * 1.7 + p.y * 2.4 - t * 0.45) * 0.5 + 0.5;
    float diag = clamp((uv.x * 0.68 + uv.y * 0.32), 0.0, 1.0);

    vec3 col = mix(uColor3, uColor2, g2);
    col = mix(col, uColor0, smoothstep(0.25, 0.85, diag * g1 + 0.15));
    col = mix(col, uColor1, pow(g1 * g2, 1.8) * 0.78);
    return col;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * (0.28 + uSpeed * 0.62);

    // Art-directed asymmetrical polygon tessellation scale (large sculptural glass plates)
    vec2 scaledUv = (uv - 0.5) * vec2(uAspect * 4.8, 4.2);
    // Slight architectural shear so facets are never a boring uniform square grid
    scaledUv.x += scaledUv.y * 0.24;

    vec2 cellId = floor(scaledUv);
    vec2 cellFract = fract(scaledUv);

    float minDist1 = 8.0;
    float minDist2 = 8.0;
    vec2 nearestSeed = vec2(0.0);
    vec2 nearestId = vec2(0.0);
    vec2 nearestRel = vec2(0.0);

    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 neighbor = vec2(float(x), float(y));
        vec2 id = cellId + neighbor;
        vec2 rand = hash22(id);
        // Gentle autonomous breath of facet vertices
        vec2 point = neighbor + 0.18 + 0.64 * (0.5 + 0.42 * sin(t * 0.55 + 6.2831 * rand));
        vec2 diff = point - cellFract;
        float dist = length(diff);

        if (dist < minDist1) {
          minDist2 = minDist1;
          minDist1 = dist;
          nearestSeed = rand;
          nearestId = id;
          nearestRel = diff;
        } else if (dist < minDist2) {
          minDist2 = dist;
        }
      }
    }

    // Distance to polygon seam boundary
    float edgeDist = minDist2 - minDist1;

    // World UV center of the winning facet
    vec2 facetCenterScaled = cellId + cellFract + nearestRel;
    facetCenterScaled.x -= facetCenterScaled.y * 0.24;
    vec2 facetCenterUv = facetCenterScaled / vec2(uAspect * 4.8, 4.2) + 0.5;

    // Radial pointer pressure hinges nearby facets outward
    vec2 ptrToFacet = (facetCenterUv - uPointer) * vec2(uAspect, 1.0);
    float ptrDist = length(ptrToFacet);
    float pressure = exp(-ptrDist * ptrDist * 7.5) * uInteraction;

    // Spatially traveling click wave across neighboring facets (not simultaneous)
    vec2 clkToFacet = (facetCenterUv - uClickPos) * vec2(uAspect, 1.0);
    float clkDist = length(clkToFacet);
    float waveFront = (1.0 - uClickPulse) * 0.95;
    float facetWave = sin((clkDist - waveFront) * 24.0) *
                      exp(-pow((clkDist - waveFront) / 0.15, 2.0)) *
                      uClickPulse * uInteraction;

    // Compute per-facet 3D normal from intrinsic crystal orientation + pointer hinge + click wave
    vec2 baseTilt = (nearestSeed - 0.5) * 0.45;
    vec2 hingeDir = ptrDist > 0.001 ? normalize(ptrToFacet) : vec2(1.0, 0.0);
    vec2 waveDir = clkDist > 0.001 ? normalize(clkToFacet) : vec2(0.0, 1.0);

    vec2 facetNormalXY = baseTilt +
                         hingeDir * pressure * 0.85 +
                         uDragOffset * pressure * 0.75 +
                         waveDir * facetWave * 0.8;

    // Bevel chamfer near polygon seams
    vec2 seamGrad = length(nearestRel) > 0.001 ? normalize(nearestRel) : vec2(0.0);
    float bevelFactor = smoothstep(0.11, 0.0, edgeDist);
    vec3 normal = normalize(vec3(facetNormalXY + seamGrad * bevelFactor * 0.55, 1.0));

    // Per-facet thickness & UV refraction with RGB chromatic separation
    float thickness = 0.048 + nearestSeed.x * 0.035 + pressure * 0.03;
    vec2 uvOffset = -normal.xy * thickness;
    vec2 chromaShift = normal.xy * 0.0075 * (1.0 + pressure);

    vec3 refracted = vec3(
      sampleBackdrop(uv + uvOffset + chromaShift, t).r,
      sampleBackdrop(uv + uvOffset, t).g,
      sampleBackdrop(uv + uvOffset - chromaShift, t).b
    );

    // Specular lighting & caustic seam glints
    vec3 light1 = normalize(vec3(0.58, 0.62, 0.52));
    vec3 light2 = normalize(vec3(-0.65, 0.35, 0.67));
    float spec1 = pow(max(0.0, dot(normal, light1)), 28.0);
    float spec2 = pow(max(0.0, dot(normal, light2)), 18.0);
    float fresnel = pow(1.0 - max(0.0, normal.z), 2.5);

    // Crisp luminous caustic seam line between glass polygons
    float seamLine = smoothstep(0.032, 0.004, edgeDist);
    float seamShadow = smoothstep(0.0, 0.07, edgeDist);

    vec3 facetTint = mix(uColor0, uColor2, nearestSeed.y);
    vec3 col = refracted * mix(0.76, 1.06, seamShadow);
    col = mix(col, facetTint, 0.14);
    col += mix(uColor1, vec3(1.0, 0.96, 0.9), 0.6) * (spec1 * 0.48 + spec2 * 0.26 + fresnel * 0.25);
    col += mix(uColor1, uColor0, 0.5) * seamLine * (0.42 + pressure * 0.45 + abs(facetWave) * 0.55);

    // Left text readability scrim
    float leftVeil = smoothstep(0.0, 0.52, uv.x);
    col = mix(mix(uBgColor * 0.74, col, 0.68), col, leftVeil);

    // Choreographed facet-by-facet ignition on initial load
    float facetThreshold = (1.0 - facetCenterUv.x) * 0.45 + nearestSeed.x * 0.35;
    float introMask = smoothstep(facetThreshold, facetThreshold + 0.25, uIntro);
    col = mix(uBgColor, col, introMask);

    gl_FragColor = vec4(col, 1.0);
  }
`,ra=class{constructor(){this.id="refraction-field";this.indexNumber="08";this.label="REFRACTION FIELD";this.headlineAccent="CRYSTALLINE FACETS";this.shortDescription="Asymmetrical translucent glass polygon tessellation with per-facet hinge normals, bevel caustics, and spatially traveling pressure waves.";this.helpText="HOVER TO HINGE FACETS \xB7 DRAG TO TILT PLATES \xB7 CLICK FOR SPATIAL WAVE";this.category="facet";this.palettes=[oe("copper-slate","COPPER SLATE",["#E06D53","#F4A261","#335C67","#1D3557"],"#080D14"),oe("prism-quartz","PRISM QUARTZ",["#F472B6","#38BDF8","#818CF8","#312E81"],"#090714"),oe("malachite","MALACHITE",["#10B981","#F59E0B","#0F766E","#1E293B"],"#050E10")]}init(t){let s=this.palettes[0],e=t.width/Math.max(1,t.height);this.pass=new Pe(new _e.ShaderMaterial({vertexShader:Re,fragmentShader:Vt,uniforms:{uTime:{value:0},uSpeed:{value:.45},uInteraction:{value:.7},uPointer:{value:new _e.Vector2(.62,.52)},uPointerVel:{value:new _e.Vector2(0,0)},uDragOffset:{value:new _e.Vector2(0,0)},uClickPulse:{value:0},uClickPos:{value:new _e.Vector2(.62,.52)},uAspect:{value:e},uIntro:{value:1},uColor0:{value:s.colors[0].clone()},uColor1:{value:s.colors[1].clone()},uColor2:{value:s.colors[2].clone()},uColor3:{value:s.colors[3].clone()},uBgColor:{value:new _e.Color(s.bgHex)}},depthTest:!1,depthWrite:!1}))}resize(t,s){this.pass.material.uniforms.uAspect.value=t/Math.max(1,s)}update(t,s,e,o){let a=this.palettes[o.paletteIndex%this.palettes.length],l=this.pass.material.uniforms,d=pe(0,1,8,t);l.uColor0.value.lerp(a.colors[0],d),l.uColor1.value.lerp(a.colors[1],d),l.uColor2.value.lerp(a.colors[2],d),l.uColor3.value.lerp(a.colors[3],d),l.uBgColor.value.lerp(new _e.Color(a.bgHex),d),l.uTime.value=s,l.uSpeed.value=o.reducedMotion?.02:o.speed/100,l.uInteraction.value=o.interaction/100*1.25,l.uPointer.value.set(e.x,e.y),l.uPointerVel.value.set(e.smoothVx,e.smoothVy),l.uDragOffset.value.set(e.dragOffsetX,e.dragOffsetY),l.uClickPulse.value=e.clickPulse,l.uClickPos.value.set(e.clickX,e.clickY),l.uIntro.value=o.introProgress}render(t,s=null){this.pass.render(t,s)}reset(){this.pass.material.uniforms.uDragOffset.value.set(0,0)}dispose(){this.pass.dispose()}};var sa=["chroma-fluid","fluted-light","silk-atmosphere","glass-lens","aurora-field","chromatic-ribbons","bokeh-reactor","refraction-field"],Ea=class{constructor(t="fluted-light"){this.effectsMap=new Map;this.initializedIds=new Set;this.activeId="fluted-light";this.outgoingId=null;this.transitionProgress=1;this.transitionDuration=.85;this.transitionFamilyId=0;this.transitionFamilyName="Viscous Fluted Wipe";this.activeId=t;let s=[new $e,new Je,new Qe,new ea,new aa,new ta,new oa,new ra];for(let e of s)this.effectsMap.set(e.id,e)}getAllEffects(){return sa.map(t=>this.effectsMap.get(t))}getEffect(t){return this.effectsMap.get(t)}getActiveEffect(){return this.effectsMap.get(this.activeId)}isInTransition(){return this.outgoingId!==null&&this.transitionProgress<1}init(t){this.context=t;let s=Math.max(64,Math.floor(t.width*t.pixelRatio)),e=Math.max(64,Math.floor(t.height*t.pixelRatio)),o={minFilter:qe.LinearFilter,magFilter:qe.LinearFilter,format:qe.RGBAFormat,depthBuffer:!0,stencilBuffer:!1};this.rtOutgoing=new qe.WebGLRenderTarget(s,e,o),this.rtIncoming=new qe.WebGLRenderTarget(s,e,o),this.transitionPass=new Pa,this.transitionPass.resize(t.width,t.height),this.ensureEffectInitialized(this.activeId)}ensureEffectInitialized(t){let s=this.effectsMap.get(t);return this.initializedIds.has(t)||(s.init(this.context),s.resize(this.context.width,this.context.height,this.context.pixelRatio),this.initializedIds.add(t)),s}switchTo(t,s=!1){if(t===this.activeId&&!this.isInTransition())return;if(t===this.activeId&&this.isInTransition()){this.outgoingId=null,this.transitionProgress=1;return}if(this.ensureEffectInitialized(t),s){this.activeId=t,this.outgoingId=null,this.transitionProgress=1;return}let e=Ka(this.activeId,t);this.outgoingId=this.activeId,this.activeId=t,this.transitionProgress=0,this.transitionDuration=e.durationSec,this.transitionFamilyId=e.id,this.transitionFamilyName=e.name}resize(t,s,e){this.context.width=t,this.context.height=s,this.context.pixelRatio=e;let o=Math.max(64,Math.floor(t*e)),a=Math.max(64,Math.floor(s*e));this.rtOutgoing.setSize(o,a),this.rtIncoming.setSize(o,a),this.transitionPass.resize(t,s);for(let l of this.initializedIds)this.effectsMap.get(l)?.resize(t,s,e)}updateAndRender(t,s,e,o,a,l=s){let d=this.ensureEffectInitialized(this.activeId);if(this.outgoingId&&this.transitionProgress<1){let h=this.context.isSoftwareGl?Math.min(.45,this.transitionDuration*.55):this.transitionDuration;this.transitionProgress=Math.min(1,this.transitionProgress+Math.max(s,l)/Math.max(.15,h));let m=this.ensureEffectInitialized(this.outgoingId),L={...a,paletteIndex:a.paletteIndex%m.palettes.length};m.update(s,e,o,L),d.update(s,e,o,a),m.render(t,this.rtOutgoing),d.render(t,this.rtIncoming),this.transitionPass.render(t,this.rtOutgoing.texture,this.rtIncoming.texture,this.transitionProgress,this.transitionFamilyId,o.x,o.y,null),this.transitionProgress>=1&&(this.outgoingId=null)}else d.update(s,e,o,a),d.render(t,null)}resetActive(){this.getActiveEffect().reset()}dispose(){for(let t of this.initializedIds)this.effectsMap.get(t)?.dispose();this.initializedIds.clear(),this.rtOutgoing?.dispose(),this.rtIncoming?.dispose(),this.transitionPass?.dispose()}};import{useEffect as Aa,useRef as Ge,useState as Yt}from"./ol-vendor-react-19.js";import*as la from"./ol-vendor-three-186.js";var Ta=class{constructor(t){this.state={x:.62,y:.52,rawX:0,rawY:0,vx:0,vy:0,smoothVx:0,smoothVy:0,speed:0,isPointerInside:!1,isDown:!1,isDragging:!1,dragStartX:.62,dragStartY:.52,dragOffsetX:0,dragOffsetY:0,clickPulse:0,clickX:.62,clickY:.52,clickCount:0,wheelDelta:0,splats:[],hasInteracted:!1};this.targetElement=null;this.hasInitialSample=!1;this.prevU=.62;this.prevV=.52;this.targetU=.62;this.targetV=.52;this.rawDragX=0;this.rawDragY=0;this.dragSpringX={value:0,velocity:0};this.dragSpringY={value:0,velocity:0};this.colorCycle=0;this.handlePointerMove=t=>{let{u:s,v:e}=this.sampleEventUv(t.clientX,t.clientY);if(this.state.rawX=t.clientX,this.state.rawY=t.clientY,this.state.isPointerInside=!0,!this.hasInitialSample){this.hasInitialSample=!0,this.prevU=s,this.prevV=e,this.targetU=s,this.targetV=e,this.state.x=s,this.state.y=e;return}let o=s-this.targetU,a=e-this.targetV,l=Math.hypot(o,a);l>.0015&&this.markInteracted(),this.targetU=s,this.targetV=e,this.state.isDown&&(this.state.isDragging=!0,this.rawDragX=Math.max(-.85,Math.min(.85,(s-this.state.dragStartX)*1.65)),this.rawDragY=Math.max(-.85,Math.min(.85,(e-this.state.dragStartY)*1.65))),l>.004&&this.injectSplat(s,e,Math.max(-4,Math.min(4,o*45)),Math.max(-4,Math.min(4,a*45)),Math.min(1,l*16+(this.state.isDown?.35:0)),this.state.isDown?.1:.07,!1)};this.handlePointerDown=t=>{if(this.isInteractiveUiTarget(t.target))return;let{u:s,v:e}=this.sampleEventUv(t.clientX,t.clientY);this.markInteracted(),this.hasInitialSample=!0,this.targetU=s,this.targetV=e,this.state.isDown=!0,this.state.isDragging=!1,this.state.dragStartX=s,this.state.dragStartY=e,this.state.clickX=s,this.state.clickY=e,this.state.clickPulse=1,this.state.clickCount+=1,this.injectSplat(s,e,0,0,1.35,.125,!0)};this.handlePointerUp=()=>{this.state.isDown=!1,this.state.isDragging=!1,this.rawDragX=0,this.rawDragY=0};this.handlePointerLeave=()=>{this.state.isPointerInside=!1,this.state.isDown=!1,this.state.isDragging=!1,this.rawDragX=0,this.rawDragY=0};this.handleWheel=t=>{if(this.isInteractiveUiTarget(t.target))return;let s=Math.max(-1,Math.min(1,t.deltaY*.0018));this.state.wheelDelta=Math.max(-1.5,Math.min(1.5,this.state.wheelDelta+s))};this.onFirstInteraction=t}attach(t){this.detach(),this.targetElement=t,window.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),window.addEventListener("pointerdown",this.handlePointerDown,{passive:!0}),window.addEventListener("pointerup",this.handlePointerUp,{passive:!0}),window.addEventListener("pointercancel",this.handlePointerUp,{passive:!0}),window.addEventListener("wheel",this.handleWheel,{passive:!0}),document.addEventListener("mouseleave",this.handlePointerLeave,{passive:!0})}detach(){window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerUp),window.removeEventListener("wheel",this.handleWheel),document.removeEventListener("mouseleave",this.handlePointerLeave),this.targetElement=null}reset(){this.state.x=.62,this.state.y=.52,this.targetU=.62,this.targetV=.52,this.prevU=.62,this.prevV=.52,this.state.vx=0,this.state.vy=0,this.state.smoothVx=0,this.state.smoothVy=0,this.state.speed=0,this.state.isDown=!1,this.state.isDragging=!1,this.rawDragX=0,this.rawDragY=0,this.dragSpringX={value:0,velocity:0},this.dragSpringY={value:0,velocity:0},this.state.dragOffsetX=0,this.state.dragOffsetY=0,this.state.clickPulse=0,this.state.wheelDelta=0,this.state.splats=[],this.hasInitialSample=!1}injectSplat(t,s,e,o,a=1,l=.085,d=!1){this.colorCycle=(this.colorCycle+1)%4;let h={x:t,y:s,vx:e,vy:o,strength:a,radius:l,colorIndex:this.colorCycle,isClick:d};this.state.splats.unshift(h),this.state.splats.length>8&&(this.state.splats.length=8)}markInteracted(){this.state.hasInteracted||(this.state.hasInteracted=!0,this.onFirstInteraction?.())}isInteractiveUiTarget(t){return t instanceof Element?!!t.closest('button, a, input, select, textarea, [role="dialog"], [data-ui-interactive="true"]'):!1}sampleEventUv(t,s){if(!this.targetElement)return{u:.5,v:.5};let e=this.targetElement.getBoundingClientRect();return Ya(t,s,e)}update(t,s){let e=Math.max(.001,Math.min(t,.05)),o=pe(this.state.x,this.targetU,s?24:16,e),a=pe(this.state.y,this.targetV,s?24:16,e),{vx:l,vy:d}=Za(this.prevU,this.prevV,o,a,e,5.5);if(this.prevU=o,this.prevV=a,this.state.x=o,this.state.y=a,this.state.vx=l,this.state.vy=d,this.state.smoothVx=pe(this.state.smoothVx,l,12,e),this.state.smoothVy=pe(this.state.smoothVy,d,12,e),this.state.speed=Math.hypot(this.state.smoothVx,this.state.smoothVy),s)this.state.dragOffsetX=this.rawDragX*.4,this.state.dragOffsetY=this.rawDragY*.4;else{let h=this.state.isDown?180:95,m=this.state.isDown?18:7.5;this.dragSpringX=Se(this.dragSpringX,this.rawDragX,h,m,e),this.dragSpringY=Se(this.dragSpringY,this.rawDragY,h,m,e),this.state.dragOffsetX=this.dragSpringX.value,this.state.dragOffsetY=this.dragSpringY.value}this.state.clickPulse=pe(this.state.clickPulse,0,4.2,e),this.state.clickPulse<.002&&(this.state.clickPulse=0),this.state.wheelDelta=pe(this.state.wheelDelta,0,3,e);for(let h=this.state.splats.length-1;h>=0;h--){let m=this.state.splats[h];m.x+=m.vx*e*.14,m.y+=m.vy*e*.14,m.vx*=Math.exp(-3.5*e),m.vy*=Math.exp(-3.5*e),m.strength*=Math.exp(-2.6*e),m.radius+=(m.isClick?.18:.04)*e,m.strength<.015&&this.state.splats.splice(h,1)}return this.state}};function Xt(){if(typeof document>"u")return!1;try{let f=document.createElement("canvas"),t=f.getContext("webgl2")||f.getContext("webgl");if(!t)return!0;let s=t.getExtension("WEBGL_debug_renderer_info"),e=s?s.UNMASKED_RENDERER_WEBGL:t.RENDERER,o=String(t.getParameter(e)||"");return t.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(o)}catch{return!1}}function Qa(){if(typeof document>"u")return!0;try{let t=document.createElement("canvas").getContext("webgl2");return t?(t.getExtension("WEBGL_lose_context")?.loseContext(),!0):!1}catch{return!1}}var Ra=class{constructor(){this.frameTimesMs=[];this.maxSamples=40;this.currentPreset="auto";this.isSoftwareGl=Xt()}recordFrame(t){let s=Math.max(1,Math.min(250,t*1e3));this.frameTimesMs.push(s),this.frameTimesMs.length>this.maxSamples&&this.frameTimesMs.shift()}getMeasuredStats(){if(this.frameTimesMs.length===0)return{fps:60,frameTimeMs:16.6};let t=0;for(let o=0;o<this.frameTimesMs.length;o++)t+=this.frameTimesMs[o];let s=t/this.frameTimesMs.length;return{fps:Math.max(1,Math.min(240,Math.round(1e3/s))),frameTimeMs:Math.round(s*10)/10}}setPreset(t){this.currentPreset=t}getEffectiveSettings(t){let{fps:s}=this.getMeasuredStats();return ja(this.currentPreset,s,t,this.isSoftwareGl)}};import{jsx as Oa,jsxs as Ha}from"./ol-vendor-react-19.js";function et({activeEffectId:f,controls:t,resetSignal:s,activePalette:e,onFirstInteraction:o,onTelemetryUpdate:a}){let l=Ge(null),[d,h]=Yt(!1),m=Ge(t),L=Ge(f),n=Ge(null),g=Ge(null),u=Ge(o),p=Ge(a);return Aa(()=>{m.current=t,u.current=o,p.current=a},[t,o,a]),Aa(()=>{L.current=f,n.current&&n.current.switchTo(f,m.current.reducedMotion)},[f]),Aa(()=>{s>0&&(n.current?.resetActive(),g.current?.reset())},[s]),Aa(()=>{let c=l.current;if(!c)return;if(!Qa()){let V=requestAnimationFrame(()=>h(!0));return()=>cancelAnimationFrame(V)}let v=new Ra,w=v.isSoftwareGl,b;try{b=new la.WebGLRenderer({antialias:!w,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0})}catch{let V=requestAnimationFrame(()=>h(!0));return()=>cancelAnimationFrame(V)}b.outputColorSpace=la.SRGBColorSpace,b.toneMapping=la.ACESFilmicToneMapping,b.toneMappingExposure=1.08;let y=Math.max(320,c.clientWidth||window.innerWidth),M=Math.max(320,c.clientHeight||window.innerHeight);v.setPreset(m.current.quality);let D=v.getEffectiveSettings(window.devicePixelRatio||1);b.setPixelRatio(D.dpr),b.setSize(y,M),b.domElement.className="block h-full w-full",b.domElement.setAttribute("data-testid","surface08-webgl-canvas"),c.appendChild(b.domElement);let _=new Ea(L.current);_.init({renderer:b,width:y,height:M,pixelRatio:D.dpr,isSoftwareGl:w}),n.current=_;let A=new Ta(()=>{u.current()});A.attach(c),g.current=A;let z=D.dpr,Y=()=>{if(!c)return;let V=Math.max(240,c.clientWidth||window.innerWidth),O=Math.max(240,c.clientHeight||window.innerHeight);z=v.getEffectiveSettings(window.devicePixelRatio||1).dpr,b.setPixelRatio(z),b.setSize(V,O),_.resize(V,O,z)},C=new ResizeObserver(Y);C.observe(c);let F=V=>{V.preventDefault(),h(!0)},i=()=>{h(!1),Y()};b.domElement.addEventListener("webglcontextlost",F),b.domElement.addEventListener("webglcontextrestored",i);let B=document.hidden,$=()=>{B=document.hidden};document.addEventListener("visibilitychange",$);let U=0,J=0,q=performance.now(),K=0,R=0,P=V=>{let O=b.getContext();if(!O||typeof O.fenceSync!="function"){J=window.setTimeout(V,80);return}let te=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);O.flush();let re=()=>{if(!te){J=window.setTimeout(V,80);return}O.getSyncParameter(te,O.SYNC_STATUS)===O.UNSIGNALED?J=window.setTimeout(re,5):(O.deleteSync(te),J=window.setTimeout(V,80))};J=window.setTimeout(re,5)},Z=()=>{let V=performance.now(),O=Math.max(.001,Math.min((V-q)/1e3,.35)),te=Math.max(.001,Math.min(O,.08));if(q=V,!B){let re=m.current;v.setPreset(re.quality),v.recordFrame(O);let Q=v.getEffectiveSettings(window.devicePixelRatio||1);if(Math.abs(Q.dpr-z)>.05){z=Q.dpr;let de=Math.max(240,c.clientWidth||window.innerWidth),ue=Math.max(240,c.clientHeight||window.innerHeight);b.setPixelRatio(z),b.setSize(de,ue),_.resize(de,ue,z)}let ee=A.update(te,re.reducedMotion);if(!re.paused&&!re.reducedMotion?K+=te:re.reducedMotion&&K===0&&(K=2.4),_.updateAndRender(b,te,K,ee,re,O),V-R>260){R=V;let{fps:de,frameTimeMs:ue}=v.getMeasuredStats(),ke=_.getActiveEffect();p.current({fps:de,frameTimeMs:ue,activeEffectId:ke.id,activeEffectLabel:ke.label,inTransition:_.isInTransition(),transitionFamily:_.transitionFamilyName,width:b.domElement.width,height:b.domElement.height,dpr:Math.round(z*100)/100,qualityTier:re.quality,effectiveQuality:Q.effectiveTier,isSoftwareGl:w,drawCalls:b.info.render.calls,triangles:b.info.render.triangles,textures:b.info.memory.textures,geometries:b.info.memory.geometries,pointerUv:[Math.round(ee.x*100)/100,Math.round(ee.y*100)/100],pointerSpeed:Math.round(ee.speed*100)/100})}}w?P(Z):U=requestAnimationFrame(Z)};return U=requestAnimationFrame(Z),()=>{cancelAnimationFrame(U),clearTimeout(J),C.disconnect(),document.removeEventListener("visibilitychange",$),b.domElement.removeEventListener("webglcontextlost",F),b.domElement.removeEventListener("webglcontextrestored",i),A.detach(),_.dispose(),b.dispose(),b.domElement.parentNode===c&&c.removeChild(b.domElement)}},[]),Ha("div",{className:"fixed inset-0 z-0 h-full w-full overflow-hidden",children:[Oa("div",{ref:l,className:"h-full w-full","aria-label":"Interactive Three.js WebGL material background"}),d&&Oa("div",{className:"absolute inset-0 flex flex-col justify-end p-8 transition-colors duration-700",style:{background:`radial-gradient(circle at 68% 45%, ${e.swatches[0]}55 0%, ${e.swatches[1]}44 35%, ${e.swatches[2]}33 65%, ${e.bgHex} 100%)`},"data-testid":"webgl-fallback",children:Ha("div",{className:"max-w-md rounded-lg border border-white/15 bg-[#0b0d14]/90 p-4 text-xs text-white/80",children:[Oa("p",{className:"font-semibold text-white",children:"WebGL2 Hardware Context Unavailable"}),Ha("p",{className:"mt-1 text-white/65",children:["Displaying calibrated static chromatic fallback for ",e.name,". Enable WebGL2 to interact with the live GPU shader field."]})]})})]})}import{jsx as Zt}from"./ol-vendor-react-19.js";function jt(f){return typeof f!="string"?f:f.startsWith("/")&&!f.startsWith("//")?(typeof window<"u"&&window.__olAssetBase&&window.__olAssetBase.surface08||"https://www.openlanding.page")+f:f}function Ua(f){let{src:t,fill:s,priority:e,preload:o,quality:a,loader:l,placeholder:d,blurDataURL:h,unoptimized:m,overrideSrc:L,onLoadingComplete:n,layout:g,lazyBoundary:u,lazyRoot:p,objectFit:c,objectPosition:v,...w}=f,b=typeof t=="object"&&t!==null?t.default||t:null,y={...s?{position:"absolute",width:"100%",height:"100%",top:0,left:0,right:0,bottom:0}:{},...c?{objectFit:c}:{},...v?{objectPosition:v}:{},...w.style};return Zt("img",{...w,src:jt(L||(b?b.src:t)),width:s?void 0:w.width??b?.width,height:s?void 0:w.height??b?.height,loading:e||o?"eager":w.loading??"lazy",decoding:w.decoding??"async",style:y})}import{jsx as Ve,jsxs as ha}from"./ol-vendor-react-19.js";function at({activeEffect:f,telemetry:t,inspectOpen:s,tuneOpen:e,onToggleInspect:o,onToggleTune:a,onOpenExport:l,introReady:d}){return ha("header",{className:`relative z-20 flex items-center justify-between gap-4 sm:gap-8 px-5 sm:px-8 py-4 border-b border-white/10 bg-[#08090d]/70 transition-transform duration-500 ${d?"translate-y-0":"-translate-y-2"}`,"data-ui-interactive":"true",children:[ha("a",{href:"#top",onClick:h=>{h.preventDefault()},className:"flex items-center gap-2.5 text-sm sm:text-base font-bold tracking-wider text-[#f4f1ea] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6b4a]",children:[Ve(Ua,{src:"https://www.openlanding.page/templates/surface08/surface08-mark.svg",alt:"SURFACE/08 Optical Prism Mark",width:20,height:20,className:"h-5 w-5 shrink-0",referrerPolicy:"no-referrer"}),Ve("span",{className:"font-display-face tracking-[0.14em]",children:"SURFACE/08"})]}),ha("nav",{"aria-label":"Laboratory Navigation",className:"hidden md:flex items-center gap-6 text-xs font-medium text-white/70",children:[ha("span",{className:"font-tech-mono text-white/55 whitespace-nowrap shrink-0",children:["INTERACTIVE FIELD NOTES \xB7 ",f.indexNumber," ",f.label]}),Ve("span",{"aria-hidden":"true",className:"text-white/25",children:"/"}),ha("span",{className:"font-tech-mono text-white/80 whitespace-nowrap shrink-0","data-testid":"live-fps-readout",children:[t.fps," FPS \xB7 ",t.effectiveQuality.toUpperCase()]}),Ve("button",{type:"button",onClick:o,"aria-pressed":s,className:`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 ${s?"text-[#ff8a65] underline":"text-white/75"}`,children:"Inspect Telemetry"}),Ve("button",{type:"button",onClick:a,"aria-pressed":e,className:`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 ${e?"text-[#ff8a65] underline":"text-white/75"}`,children:"Tune Parameters"})]}),Ve("div",{className:"flex items-center gap-3 shrink-0",children:Ve("button",{type:"button",onClick:l,className:"px-3.5 py-2 text-xs font-medium text-[#08090d] bg-[#f4f1ea] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",children:"Export Source"})})]})}import{forwardRef as $t,createElement as Jt}from"./ol-vendor-react-19.js";var tt=f=>f.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Da=(...f)=>f.filter((t,s,e)=>!!t&&t.trim()!==""&&e.indexOf(t)===s).join(" ").trim();import{forwardRef as Kt,createElement as rt}from"./ol-vendor-react-19.js";var ot={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var st=Kt(({color:f="currentColor",size:t=24,strokeWidth:s=2,absoluteStrokeWidth:e,className:o="",children:a,iconNode:l,...d},h)=>rt("svg",{ref:h,...ot,width:t,height:t,stroke:f,strokeWidth:e?Number(s)*24/Number(t):s,className:Da("lucide",o),...d},[...l.map(([m,L])=>rt(m,L)),...Array.isArray(a)?a:[a]]));var se=(f,t)=>{let s=$t(({className:e,...o},a)=>Jt(st,{ref:a,iconNode:t,className:Da(`lucide-${tt(f)}`,e),...o}));return s.displayName=`${f}`,s};var Qt=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],ga=se("Activity",Qt);var eo=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Xe=se("Check",eo);var ao=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],xa=se("ChevronDown",ao);var to=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],va=se("ChevronUp",to);var oo=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],We=se("CodeXml",oo);var ro=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],La=se("Compass",ro);var so=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Ue=se("Copy",so);var lo=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],Ye=se("Download",lo);var io=[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]],Ia=se("FileCode",io);var uo=[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],Ca=se("Maximize2",uo);var no=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],wa=se("Pause",no);var fo=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],ba=se("Play",fo);var co=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Ze=se("RotateCcw",co);var po=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],Sa=se("SlidersHorizontal",po);var mo=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ne=se("X",mo);import{Fragment as lt,jsx as ie,jsxs as Ee}from"./ol-vendor-react-19.js";function it({activeEffect:f,activePalette:t,controls:s,hasInteracted:e,copiedSnippet:o,tuneOpen:a,onExploreMaterials:l,onCopyBackground:d,onToggleTune:h,onSelectPalette:m,onResetSurface:L}){return Ee("div",{className:"relative z-10 flex-1 flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-5 sm:pt-8 pb-4 pointer-events-none",children:[Ee("div",{className:"max-w-xl lg:max-w-2xl",children:[Ee("div",{className:"flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-tech-mono tracking-[0.16em] text-white/75 animate-mask-right",style:{animationDelay:"0.1s"},children:[ie("span",{children:"AN INTERACTIVE MATERIAL STUDY"}),ie("span",{"aria-hidden":"true",children:"\xB7"}),Ee("span",{className:"text-[#ff9b7a]","data-testid":"active-surface-badge",children:[f.indexNumber," ",f.label]}),ie("span",{"aria-hidden":"true",children:"\xB7"}),Ee("span",{children:["PALETTE: ",t.name]})]}),ie("div",{className:"mt-3 mb-4 h-px w-full max-w-md bg-white/20 animate-frame-sweep"}),ie("div",{className:"overflow-hidden",children:ie("h1",{className:"font-display-face text-[clamp(2.35rem,5.2vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#f8f6f0] animate-mask-up",style:{textWrap:"balance",animationDelay:"0.2s"},children:"THE BACKGROUND IS ALIVE."})}),ie("div",{className:"mt-2 overflow-hidden",children:ie("p",{className:"font-editorial-serif italic text-2xl sm:text-3xl lg:text-4xl font-medium tracking-wide text-[#ffd2be] animate-mask-right","data-testid":"active-headline-accent",children:f.headlineAccent},f.id)}),Ee("p",{className:"mt-3.5 max-w-lg text-sm sm:text-base leading-relaxed text-white/85 animate-mask-up",style:{animationDelay:"0.35s"},children:["Eight experimental surfaces. Move through color, light, glass and motion."," ",ie("span",{className:"text-white/65",children:f.shortDescription})]}),ie("div",{className:"mt-3 text-[11px] sm:text-xs font-tech-mono tracking-[0.1em] text-white/70 animate-mask-right","data-testid":"active-interaction-hint",children:f.helpText},`hint-${f.id}`),Ee("div",{className:"mt-5 flex flex-wrap items-center gap-3 pointer-events-auto animate-mask-up",style:{animationDelay:"0.45s"},"data-ui-interactive":"true",children:[Ee("button",{type:"button",onClick:l,className:"inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide text-[#08090d] bg-[#f4f1ea] hover:bg-white rounded-md transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",children:[ie(La,{className:"h-4 w-4 shrink-0"}),ie("span",{children:"EXPLORE MATERIALS"})]}),ie("button",{type:"button",onClick:d,className:"inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#12151f]/90 hover:bg-[#1a1f2e] border border-white/20 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",children:o?Ee(lt,{children:[ie(Xe,{className:"h-4 w-4 text-emerald-400 shrink-0"}),Ee("span",{className:"text-emerald-300",children:["COPIED ",f.label," SNIPPET"]})]}):Ee(lt,{children:[ie(Ue,{className:"h-4 w-4 text-white/75 shrink-0"}),ie("span",{children:"COPY THIS BACKGROUND"})]})}),Ee("button",{type:"button",onClick:h,"aria-expanded":a,className:`inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${a?"bg-[#ff6b4a] text-[#08090d] border-[#ff6b4a] font-semibold":"bg-[#12151f]/85 text-white/85 border-white/15 hover:border-white/35 hover:text-white"}`,children:[ie(Sa,{className:"h-4 w-4 shrink-0"}),ie("span",{children:"TUNE"})]}),Ee("button",{type:"button",onClick:L,title:"Reset active material simulation and controls","aria-label":"Reset Surface",className:"inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-white/75 hover:text-white bg-[#12151f]/80 border border-white/15 hover:border-white/30 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0",children:[ie(Ze,{className:"h-3.5 w-3.5 shrink-0"}),ie("span",{className:"hidden sm:inline",children:"RESET"})]})]}),Ee("div",{className:"mt-4 flex flex-wrap items-center gap-2 pointer-events-auto","data-ui-interactive":"true",children:[ie("span",{className:"text-[11px] font-tech-mono text-white/55 mr-1",children:"PALETTE"}),f.palettes.map((n,g)=>{let u=s.paletteIndex%f.palettes.length===g;return Ee("button",{type:"button",onClick:()=>m(g),"aria-pressed":u,className:`inline-flex items-center gap-2 px-2.5 py-1.5 rounded text-xs font-tech-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${u?"bg-white/15 text-white border-white/45":"bg-[#0e1017]/80 text-white/65 border-white/10 hover:border-white/25 hover:text-white/90"}`,children:[ie("span",{className:"flex items-center -space-x-1","aria-hidden":"true",children:n.swatches.slice(0,3).map((p,c)=>ie("span",{className:"h-2.5 w-2.5 rounded-full border border-black/40",style:{backgroundColor:p}},c))}),ie("span",{children:n.name})]},n.id)})]})]}),ie("div",{className:"mt-4 flex items-center justify-between",children:ie("div",{className:`overflow-hidden transition-all duration-500 ease-out ${e?"max-w-0 opacity-0 -translate-x-4":"max-w-xs opacity-100 translate-x-0"}`,"aria-live":"polite",children:Ee("div",{className:"inline-flex items-center gap-2.5 text-[11px] font-tech-mono tracking-[0.14em] text-white/75 whitespace-nowrap",children:[ie("span",{className:"h-px w-6 bg-[#ff6b4a]"}),ie("span",{className:"hidden sm:inline",children:"TRY MOVING OR DRAGGING YOUR CURSOR"}),ie("span",{className:"sm:hidden",children:"DRAG THE SURFACE"})]})})})]})}import{Fragment as ut,jsx as ne,jsxs as Oe}from"./ol-vendor-react-19.js";function ho({id:f,active:t}){let s=t?"#08090d":"currentColor";switch(f){case"chroma-fluid":return Oe("svg",{className:"h-3.5 w-3.5 shrink-0",viewBox:"0 0 16 16",fill:"none",children:[ne("path",{d:"M2 10C4.5 6 7 12 9.5 7.5C11.5 4 13 8 14 5",stroke:s,strokeWidth:"1.5",strokeLinecap:"round"}),ne("circle",{cx:"5",cy:"5",r:"1.5",fill:s})]});case"fluted-light":return ne("svg",{className:"h-3.5 w-3.5 shrink-0",viewBox:"0 0 16 16",fill:"none",children:ne("path",{d:"M3 2.5V13.5M6.3 2.5V13.5M9.6 2.5V13.5M13 2.5V13.5",stroke:s,strokeWidth:"1.5",strokeLinecap:"round"})});case"silk-atmosphere":return ne("svg",{className:"h-3.5 w-3.5 shrink-0",viewBox:"0 0 16 16",fill:"none",children:ne("path",{d:"M2 6C5 3 11 9 14 6M2 10.5C5 7.5 11 13.5 14 10.5",stroke:s,strokeWidth:"1.4",strokeLinecap:"round"})});case"glass-lens":return Oe("svg",{className:"h-3.5 w-3.5 shrink-0",viewBox:"0 0 16 16",fill:"none",children:[ne("ellipse",{cx:"8",cy:"8",rx:"5.5",ry:"4.5",stroke:s,strokeWidth:"1.5"}),ne("path",{d:"M5.5 6.5C6.5 5.3 8.5 5.3 9.5 6.5",stroke:s,strokeWidth:"1.2",strokeLinecap:"round"})]});case"aurora-field":return ne("svg",{className:"h-3.5 w-3.5 shrink-0",viewBox:"0 0 16 16",fill:"none",children:ne("path",{d:"M2 12C5 9 7 11 14 7M3 8.5C6 5.5 9 7.5 13 4",stroke:s,strokeWidth:"1.4",strokeLinecap:"round"})});case"chromatic-ribbons":return ne("svg",{className:"h-3.5 w-3.5 shrink-0",viewBox:"0 0 16 16",fill:"none",children:ne("path",{d:"M2.5 13L13.5 3M2.5 9L9 2.5M7 13.5L13.5 7",stroke:s,strokeWidth:"1.4",strokeLinecap:"round"})});case"bokeh-reactor":return Oe("svg",{className:"h-3.5 w-3.5 shrink-0",viewBox:"0 0 16 16",fill:"none",children:[ne("circle",{cx:"6.5",cy:"8.5",r:"3.5",stroke:s,strokeWidth:"1.4"}),ne("circle",{cx:"10.5",cy:"6.5",r:"2.5",stroke:s,strokeWidth:"1.2"})]});case"refraction-field":return Oe("svg",{className:"h-3.5 w-3.5 shrink-0",viewBox:"0 0 16 16",fill:"none",children:[ne("polygon",{points:"8,2 14,6 11.5,13.5 4.5,13.5 2,6",stroke:s,strokeWidth:"1.3"}),ne("path",{d:"M8 2L8 13.5M2 6L14 6",stroke:s,strokeWidth:"1.1"})]})}}function nt({effects:f,activeEffectId:t,dockCollapsed:s,dockHighlightPulse:e,onSelectEffect:o,onToggleDockCollapse:a}){return Oe("section",{"aria-label":"Material Surface Selector Dock",className:"relative z-20 mx-auto w-full max-w-[1380px] px-4 sm:px-8 pb-4 sm:pb-6 pointer-events-auto","data-ui-interactive":"true",children:[Oe("div",{className:"flex items-center justify-between mb-1.5",children:[ne("div",{className:"text-[11px] font-tech-mono tracking-[0.12em] text-white/60",children:"MATERIAL GALLERY \xB7 KEYS 1\u20138 TO SWITCH"}),ne("button",{type:"button",onClick:a,className:"inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-tech-mono text-white/75 hover:text-white bg-[#0d1018]/90 border border-white/15 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0",children:s?Oe(ut,{children:[ne(va,{className:"h-3.5 w-3.5"}),ne("span",{children:"Show Dock"})]}):Oe(ut,{children:[ne(xa,{className:"h-3.5 w-3.5"}),ne("span",{children:"Hide Dock"})]})})]}),!s&&ne("div",{className:`rounded-xl border transition-all duration-300 bg-[#0a0c12]/92 p-2 sm:p-2.5 shadow-2xl ${e?"border-[#ff6b4a]":"border-white/15"}`,children:ne("div",{role:"tablist","aria-label":"Eight Interactive WebGL Surfaces",className:"flex md:grid md:grid-cols-4 gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar",children:f.map(l=>{let d=l.id===t;return Oe("button",{type:"button",role:"tab","aria-selected":d,onClick:()=>o(l.id),className:`group relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-left transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b4a] ${d?"bg-[#f4f1ea] text-[#08090d] font-semibold shadow-sm":"bg-[#121520]/85 text-white/80 hover:bg-[#191d2b] hover:text-white border border-white/10"}`,children:[ne(ho,{id:l.id,active:d}),ne("div",{className:"min-w-0 flex-1",children:Oe("div",{className:"flex items-center gap-2 text-xs font-tech-mono leading-tight",children:[ne("span",{className:d?"text-[#08090d]/70 font-bold":"text-[#ff9b7a]",children:l.indexNumber}),ne("span",{className:"tracking-wider",children:l.label})]})})]},l.id)})})})]})}import{Fragment as dt,jsx as le,jsxs as he}from"./ol-vendor-react-19.js";var go=[{id:"auto",label:"Auto"},{id:"high",label:"High"},{id:"balanced",label:"Balanced"},{id:"low",label:"Low"}];function ft({open:f,activeEffect:t,controls:s,inspectOpen:e,fullscreenSupported:o,onClose:a,onChangeInteraction:l,onChangeSpeed:d,onSelectPalette:h,onChangeQuality:m,onTogglePause:L,onReset:n,onToggleInspect:g,onToggleFullscreen:u,onCopySnippet:p,onDownloadBundle:c}){return f?he("aside",{"aria-label":"Surface Tuning Controls",className:"fixed bottom-24 left-4 sm:left-8 z-30 w-[calc(100vw-2rem)] max-w-md rounded-xl border border-white/15 bg-[#0b0d14]/96 p-5 shadow-2xl text-white","data-ui-interactive":"true",children:[he("div",{className:"flex items-center justify-between pb-3 border-b border-white/10",children:[he("div",{children:[he("h2",{className:"text-sm font-semibold tracking-wide text-white",children:["Tune Surface \xB7 ",t.indexNumber," ",t.label]}),le("p",{className:"text-[11px] font-tech-mono text-white/55 mt-0.5",children:"REAL-TIME GPU UNIFORMS & SIMULATION FORCES"})]}),le("button",{type:"button",onClick:a,"aria-label":"Close Tune Panel",className:"p-1.5 text-white/65 hover:text-white rounded-md hover:bg-white/10 transition-colors cursor-pointer",children:le(Ne,{className:"h-4 w-4"})})]}),he("div",{className:"mt-4 space-y-4",children:[he("div",{children:[he("div",{className:"flex items-center justify-between text-xs mb-1.5",children:[le("label",{htmlFor:"slider-interaction",className:"font-medium text-white/85",children:"Interaction Strength"}),he("span",{className:"font-tech-mono text-white/80","data-testid":"interaction-value",children:[s.interaction,"%"]})]}),le("input",{id:"slider-interaction",type:"range",min:0,max:100,step:1,value:s.interaction,onChange:v=>l(Number(v.target.value)),className:"w-full accent-[#ff6b4a] cursor-pointer"})]}),he("div",{children:[he("div",{className:"flex items-center justify-between text-xs mb-1.5",children:[le("label",{htmlFor:"slider-speed",className:"font-medium text-white/85",children:"Ambient Motion Speed"}),he("span",{className:"font-tech-mono text-white/80","data-testid":"speed-value",children:[s.speed,"%"]})]}),le("input",{id:"slider-speed",type:"range",min:0,max:100,step:1,value:s.speed,onChange:v=>d(Number(v.target.value)),className:"w-full accent-[#ff6b4a] cursor-pointer"})]}),he("div",{children:[le("span",{className:"block text-xs font-medium text-white/85 mb-2",children:"Material Palette Presets"}),le("div",{className:"grid grid-cols-3 gap-2",children:t.palettes.map((v,w)=>{let b=s.paletteIndex%t.palettes.length===w;return he("button",{type:"button",onClick:()=>h(w),"aria-pressed":b,className:`flex flex-col items-start gap-1.5 p-2 rounded-lg border text-left transition-colors cursor-pointer ${b?"bg-white/15 border-white/55 text-white":"bg-[#121622] border-white/10 text-white/70 hover:border-white/30 hover:text-white"}`,children:[le("div",{className:"flex items-center gap-1",children:v.swatches.map((y,M)=>le("span",{className:"h-3 w-3 rounded-full border border-black/30",style:{backgroundColor:y}},M))}),le("span",{className:"text-[11px] font-tech-mono truncate w-full",children:v.name})]},v.id)})})]}),he("div",{children:[le("span",{className:"block text-xs font-medium text-white/85 mb-2",children:"Render Quality & DPR Target"}),le("div",{className:"grid grid-cols-4 gap-1.5 p-1 rounded-lg bg-[#121622] border border-white/10",children:go.map(v=>{let w=s.quality===v.id;return le("button",{type:"button",onClick:()=>m(v.id),"aria-pressed":w,className:`py-1.5 px-2 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${w?"bg-[#f4f1ea] text-[#08090d] font-semibold":"text-white/70 hover:text-white"}`,children:v.label},v.id)})})]}),he("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1",children:[le("button",{type:"button",onClick:L,"aria-pressed":s.paused,className:"flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium bg-[#151926] hover:bg-[#1d2233] border border-white/15 transition-colors cursor-pointer whitespace-nowrap",children:s.paused?he(dt,{children:[le(ba,{className:"h-3.5 w-3.5 text-emerald-400"}),le("span",{children:"Resume"})]}):he(dt,{children:[le(wa,{className:"h-3.5 w-3.5 text-amber-300"}),le("span",{children:"Pause"})]})}),he("button",{type:"button",onClick:n,className:"flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium bg-[#151926] hover:bg-[#1d2233] border border-white/15 transition-colors cursor-pointer whitespace-nowrap",children:[le(Ze,{className:"h-3.5 w-3.5"}),le("span",{children:"Reset"})]}),he("button",{type:"button",onClick:g,"aria-pressed":e,className:`flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${e?"bg-[#ff6b4a]/20 border-[#ff6b4a] text-[#ff9b7a]":"bg-[#151926] hover:bg-[#1d2233] border-white/15 text-white"}`,children:[le(ga,{className:"h-3.5 w-3.5"}),le("span",{children:"Inspect"})]}),o&&he("button",{type:"button",onClick:u,className:"flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium bg-[#151926] hover:bg-[#1d2233] border border-white/15 transition-colors cursor-pointer whitespace-nowrap",children:[le(Ca,{className:"h-3.5 w-3.5"}),le("span",{children:"Fullscreen"})]})]}),he("div",{className:"pt-2 border-t border-white/10 grid grid-cols-2 gap-2",children:[he("button",{type:"button",onClick:p,className:"flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md text-xs font-medium bg-[#161b29] hover:bg-[#1e2538] border border-white/20 text-white transition-colors cursor-pointer whitespace-nowrap",children:[le(Ue,{className:"h-3.5 w-3.5"}),le("span",{children:"Copy Snippet"})]}),he("button",{type:"button",onClick:c,className:"flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md text-xs font-semibold bg-[#f4f1ea] hover:bg-white text-[#08090d] transition-colors cursor-pointer whitespace-nowrap",children:[le(Ye,{className:"h-3.5 w-3.5"}),le("span",{children:"Download .ZIP"})]})]})]})]}):null}import{jsx as De,jsxs as ye}from"./ol-vendor-react-19.js";function ct({open:f,telemetry:t,onClose:s}){return f?ye("div",{role:"region","aria-label":"WebGL Telemetry Inspector",className:"fixed top-16 right-4 sm:right-8 z-30 w-72 rounded-xl border border-white/15 bg-[#0a0c14]/95 p-4 text-xs font-tech-mono text-white/85 shadow-2xl","data-ui-interactive":"true","data-testid":"inspect-telemetry-overlay",children:[ye("div",{className:"flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10",children:[De("span",{className:"font-semibold tracking-wider text-white",children:"GPU TELEMETRY INSPECTOR"}),De("button",{type:"button",onClick:s,"aria-label":"Close Telemetry Inspector",className:"p-1 text-white/60 hover:text-white rounded cursor-pointer",children:De(Ne,{className:"h-3.5 w-3.5"})})]}),ye("dl",{className:"space-y-1.5 text-[11px]",children:[ye("div",{className:"flex justify-between",children:[De("dt",{className:"text-white/55",children:"ACTIVE SURFACE"}),De("dd",{className:"text-[#ff9b7a] font-semibold",children:t.activeEffectId})]}),ye("div",{className:"flex justify-between",children:[De("dt",{className:"text-white/55",children:"MEASURED FPS"}),ye("dd",{className:"text-white font-semibold",children:[t.fps," FPS (",t.frameTimeMs," ms)"]})]}),ye("div",{className:"flex justify-between",children:[De("dt",{className:"text-white/55",children:"RENDER BUFFER"}),ye("dd",{className:"text-white",children:[t.width," \xD7 ",t.height," px"]})]}),ye("div",{className:"flex justify-between",children:[De("dt",{className:"text-white/55",children:"DEVICE PIXEL RATIO"}),ye("dd",{className:"text-white",children:[t.dpr,"x (",t.effectiveQuality.toUpperCase(),")"]})]}),ye("div",{className:"flex justify-between",children:[De("dt",{className:"text-white/55",children:"DRAW CALLS / TRIS"}),ye("dd",{className:"text-white",children:[t.drawCalls," calls \xB7 ",t.triangles," tris"]})]}),ye("div",{className:"flex justify-between",children:[De("dt",{className:"text-white/55",children:"VRAM RESOURCES"}),ye("dd",{className:"text-white",children:[t.textures," tex \xB7 ",t.geometries," geo"]})]}),ye("div",{className:"flex justify-between",children:[De("dt",{className:"text-white/55",children:"POINTER UV / VEL"}),ye("dd",{className:"text-white",children:["(",t.pointerUv[0].toFixed(2),", ",t.pointerUv[1].toFixed(2),") \xB7"," ",t.pointerSpeed.toFixed(2)]})]}),ye("div",{className:"flex justify-between",children:[De("dt",{className:"text-white/55",children:"TRANSITION PASS"}),De("dd",{className:"text-white/80",children:t.inTransition?t.transitionFamily:"SETTLED"})]})]})]}):null}import{useState as za}from"./ol-vendor-react-19.js";var xo={"chroma-fluid":"ChromaFluidBackground","fluted-light":"FlutedLightBackground","silk-atmosphere":"SilkAtmosphereBackground","glass-lens":"GlassLensBackground","aurora-field":"AuroraFieldBackground","chromatic-ribbons":"ChromaticRibbonsBackground","bokeh-reactor":"BokehReactorBackground","refraction-field":"RefractionFieldBackground"};function ia(f,t=70,s=45,e=0){let o=xo[f.id],a=f.palettes[e%f.palettes.length]||f.palettes[0],l=Math.round(t)/100,d=Math.round(s)/100,h=`// Requires: npm install three @types/three
import { ${o} } from './components/${o}';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[${a.bgHex}] text-white">
      <${o}
        intensity={${l.toFixed(2)}}
        speed={${d.toFixed(2)}}
        palette="${a.id}"
        swatches={${JSON.stringify(a.swatches)}}
        bgHex="${a.bgHex}"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <h1 className="text-5xl font-bold tracking-tight">${f.headlineAccent}</h1>
        <p className="mt-4 max-w-xl text-white/80">
          ${f.shortDescription}
        </p>
      </div>
    </section>
  );
}`,m=`'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface ${o}Props {
  intensity?: number; // 0.0 to 1.0 (default ${l.toFixed(2)})
  speed?: number;     // 0.0 to 1.0 (default ${d.toFixed(2)})
  palette?: string;
  swatches?: [string, string, string, string];
  bgHex?: string;
  className?: string;
}

/**
 * SURFACE/08 Standalone Export \u2014 ${f.indexNumber} ${f.label}
 * ${f.shortDescription}
 * Dependencies: three (^0.170.0 or compatible)
 */
export function ${o}({
  intensity = ${l.toFixed(2)},
  speed = ${d.toFixed(2)},
  swatches = ${JSON.stringify(a.swatches)},
  bgHex = '${a.bgHex}',
  className = 'fixed inset-0 -z-10 h-full w-full pointer-events-none',
}: ${o}Props) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);

    const uniforms = {
      uTime: { value: 0 },
      uSpeed: { value: speed },
      uInteraction: { value: intensity * 1.25 },
      uPointer: { value: new THREE.Vector2(0.62, 0.52) },
      uPointerVel: { value: new THREE.Vector2(0, 0) },
      uClickPulse: { value: 0 },
      uClickPos: { value: new THREE.Vector2(0.62, 0.52) },
      uAspect: { value: (container.clientWidth || window.innerWidth) / Math.max(1, container.clientHeight || window.innerHeight) },
      uColor0: { value: new THREE.Color(swatches[0]) },
      uColor1: { value: new THREE.Color(swatches[1]) },
      uColor2: { value: new THREE.Color(swatches[2]) },
      uColor3: { value: new THREE.Color(swatches[3]) },
      uBgColor: { value: new THREE.Color(bgHex) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: \`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      \`,
      fragmentShader: \`
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;
        uniform float uSpeed;
        uniform float uInteraction;
        uniform vec2 uPointer;
        uniform vec2 uPointerVel;
        uniform float uClickPulse;
        uniform vec2 uClickPos;
        uniform float uAspect;
        uniform vec3 uColor0;
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        uniform vec3 uColor3;
        uniform vec3 uBgColor;

        void main() {
          vec2 uv = vUv;
          vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
          float t = uTime * (0.32 + uSpeed * 0.65);

          vec2 dp = (uv - uPointer) * vec2(uAspect, 1.0);
          float dist = length(dp);
          float nearField = exp(-dist * dist * 7.0) * uInteraction;

          // Ribbed / optical surface modulation for ${f.label}
          float ribFreq = ${f.id==="fluted-light"?"34.0":"12.0"};
          float xFlute = fract((uv.x + dp.x * nearField * 0.08) * ribFreq) * 2.0 - 1.0;
          float dHdx = -xFlute * 0.85;
          vec2 refractedUv = uv + vec2(dHdx * 0.045, sin(uv.y * 12.0 + t) * 0.015) * (0.7 + nearField * 0.5);

          vec2 rp = (refractedUv - 0.5) * vec2(uAspect, 1.0);
          float w1 = sin(rp.x * 2.4 + t * 0.7 + sin(rp.y * 2.8 - t * 0.5)) * 0.5 + 0.5;
          float w2 = cos(rp.y * 2.6 - t * 0.6 + cos(rp.x * 2.2 + t * 0.4)) * 0.5 + 0.5;

          vec3 col = uBgColor;
          col = mix(col, uColor0, smoothstep(0.2, 0.85, w1));
          col = mix(col, uColor1, smoothstep(0.25, 0.88, w2) * 0.78);
          col = mix(col, uColor2, smoothstep(0.4, 0.92, w1 * w2) * 0.7);
          col += uColor3 * nearField * 0.45;

          if (uClickPulse > 0.01) {
            float cDist = length((uv - uClickPos) * vec2(uAspect, 1.0));
            float wave = exp(-pow((cDist - (1.0 - uClickPulse) * 0.65) / 0.07, 2.0)) * uClickPulse;
            col += mix(uColor1, vec3(1.0), 0.5) * wave * 0.85;
          }

          gl_FragColor = vec4(col, 1.0);
        }
      \`,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let targetX = 0.62;
    let targetY = 0.52;
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      targetY = Math.max(0, Math.min(1, 1.0 - (e.clientY - rect.top) / Math.max(1, rect.height)));
    };
    const onPointerDown = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      uniforms.uClickPos.value.set(
        Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))),
        Math.max(0, Math.min(1, 1.0 - (e.clientY - rect.top) / Math.max(1, rect.height)))
      );
      uniforms.uClickPulse.value = 1.0;
    };
    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      uniforms.uAspect.value = w / Math.max(1, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('resize', onResize);

    let frameId = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      uniforms.uTime.value = clock.getElapsedTime();
      const prevX = uniforms.uPointer.value.x;
      const prevY = uniforms.uPointer.value.y;
      const nextX = prevX + (targetX - prevX) * (1 - Math.exp(-14 * dt));
      const nextY = prevY + (targetY - prevY) * (1 - Math.exp(-14 * dt));
      uniforms.uPointer.value.set(nextX, nextY);
      uniforms.uPointerVel.value.set((nextX - prevX) / Math.max(0.004, dt), (nextY - prevY) / Math.max(0.004, dt));
      uniforms.uClickPulse.value *= Math.exp(-4.0 * dt);

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [intensity, speed, bgHex, swatches]);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
`,L=`# SURFACE/08 \u2014 ${f.indexNumber} ${f.label} Bundle

${f.shortDescription}

## Quick Start

1. Install Three.js in your React + TypeScript project:

\`\`\`bash
npm install three
npm install -D @types/three
\`\`\`

2. Copy \`components/${o}.tsx\` into your project's \`src/components/\` folder.

3. Render \`<${o} />\` inside your hero container:

\`\`\`tsx
${h}
\`\`\`

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| \`intensity\` | \`number\` | \`${l.toFixed(2)}\` | Pointer force and refraction displacement multiplier (\`0.0\` to \`1.0\`) |
| \`speed\` | \`number\` | \`${d.toFixed(2)}\` | Autonomous ambient evolution speed (\`0.0\` to \`1.0\`) |
| \`swatches\` | \`[string, string, string, string]\` | \`${JSON.stringify(a.swatches)}\` | Four hex color stops for the active shader palette |
| \`bgHex\` | \`string\` | \`"${a.bgHex}"\` | Base atmospheric background color |
`,n=JSON.stringify({name:`surface-08-${f.id}`,version:"1.0.0",private:!0,peerDependencies:{react:">=18.0.0","react-dom":">=18.0.0",three:">=0.160.0"},devDependencies:{"@types/three":">=0.160.0",typescript:"^5.0.0"}},null,2);return{effectId:f.id,componentName:o,integrationSnippet:h,standaloneComponentCode:m,readmeMarkdown:L,packageJson:n}}var ht=Tt(mt());async function Fa(f){if(typeof navigator<"u"&&navigator.clipboard?.writeText)try{return await navigator.clipboard.writeText(f),!0}catch{}if(typeof document<"u")try{let t=document.createElement("textarea");return t.value=f,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select(),document.execCommand("copy"),document.body.removeChild(t),!0}catch{return!1}return!1}async function Ba(f,t,s,e){let o=ia(f,t,s,e),a=new ht.default,l=a.folder(`surface-08-${f.id}`);if(!l)throw new Error("Failed to initialize ZIP archive folder.");l.file("README.md",o.readmeMarkdown),l.file("package.json",o.packageJson),l.file("HeroExample.tsx",o.integrationSnippet),l.folder("components")?.file(`${o.componentName}.tsx`,o.standaloneComponentCode);let d=await a.generateAsync({type:"blob"}),h=`surface-08-${f.id}-bundle.zip`;if(typeof document<"u"){let m=URL.createObjectURL(d),L=document.createElement("a");L.href=m,L.download=h,document.body.appendChild(L),L.click(),document.body.removeChild(L),setTimeout(()=>URL.revokeObjectURL(m),4e3)}return h}import{Fragment as gt,jsx as we,jsxs as Fe}from"./ol-vendor-react-19.js";function xt({open:f,activeEffect:t,interaction:s,speed:e,paletteIndex:o,onClose:a}){let[l,d]=za("snippet"),[h,m]=za(!1),[L,n]=za(null);if(!f)return null;let g=ia(t,s,e,o),u=l==="snippet"?g.integrationSnippet:l==="source"?g.standaloneComponentCode:g.readmeMarkdown,p=async()=>{await Fa(u)&&(m(!0),setTimeout(()=>m(!1),2200))},c=async()=>{let v=await Ba(t,s,e,o);n(v),setTimeout(()=>n(null),3500)};return we("div",{role:"dialog","aria-modal":"true","aria-labelledby":"export-modal-title",className:"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75","data-ui-interactive":"true",children:Fe("div",{className:"relative flex flex-col w-full max-w-3xl max-h-[86vh] rounded-xl border border-white/20 bg-[#0b0d14] text-white shadow-2xl overflow-hidden",children:[Fe("div",{className:"flex items-center justify-between px-6 py-4 border-b border-white/10",children:[Fe("div",{children:[Fe("h2",{id:"export-modal-title",className:"text-base font-semibold text-white",children:["Export Reusable Surface \xB7 ",t.indexNumber," ",t.label]}),we("p",{className:"text-xs text-white/60 mt-0.5",children:"Self-contained React + TypeScript + Three.js module (`npm install three @types/three`)"})]}),we("button",{type:"button",onClick:a,"aria-label":"Close Export Dialog",className:"p-1.5 text-white/65 hover:text-white rounded-md hover:bg-white/10 transition-colors cursor-pointer",children:we(Ne,{className:"h-4 w-4"})})]}),Fe("div",{className:"flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-[#10131e] border-b border-white/10",children:[Fe("div",{className:"flex items-center gap-1.5",children:[Fe("button",{type:"button",onClick:()=>d("snippet"),className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${l==="snippet"?"bg-[#f4f1ea] text-[#08090d] font-semibold":"text-white/70 hover:text-white bg-white/5"}`,children:[we(We,{className:"h-3.5 w-3.5"}),we("span",{children:"Integration Snippet"})]}),Fe("button",{type:"button",onClick:()=>d("source"),className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${l==="source"?"bg-[#f4f1ea] text-[#08090d] font-semibold":"text-white/70 hover:text-white bg-white/5"}`,children:[we(Ia,{className:"h-3.5 w-3.5"}),Fe("span",{children:[g.componentName,".tsx"]})]}),we("button",{type:"button",onClick:()=>d("readme"),className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${l==="readme"?"bg-[#f4f1ea] text-[#08090d] font-semibold":"text-white/70 hover:text-white bg-white/5"}`,children:we("span",{children:"README.md"})})]}),Fe("div",{className:"flex items-center gap-2",children:[we("button",{type:"button",onClick:p,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#181d2c] hover:bg-[#22293d] border border-white/15 text-white transition-colors cursor-pointer whitespace-nowrap",children:h?Fe(gt,{children:[we(Xe,{className:"h-3.5 w-3.5 text-emerald-400"}),we("span",{className:"text-emerald-300",children:"Copied"})]}):Fe(gt,{children:[we(Ue,{className:"h-3.5 w-3.5"}),we("span",{children:"Copy Code"})]})}),Fe("button",{type:"button",onClick:c,className:"inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#ff6b4a] hover:bg-[#ff8164] text-[#08090d] transition-colors cursor-pointer whitespace-nowrap",children:[we(Ye,{className:"h-3.5 w-3.5"}),we("span",{children:L?`Saved ${L}`:"Download .ZIP Bundle"})]})]})]}),we("div",{className:"flex-1 overflow-auto p-6 bg-[#07090e]",children:we("pre",{className:"text-xs font-tech-mono leading-relaxed text-white/90 overflow-x-auto",children:we("code",{children:u})})})]})})}import{jsx as Ke,jsxs as vo}from"./ol-vendor-react-19.js";function qa(){let f=Ma(()=>[new $e,new Je,new Qe,new ea,new aa,new ta,new oa,new ra],[]),[t,s]=be("fluted-light"),[e,o]=be(70),[a,l]=be(45),[d,h]=be(0),[m,L]=be("auto"),[n,g]=be(!1),[u,p]=be(!1),[c,v]=be(.15),[w,b]=be(!1),[y,M]=be(!1),[D,_]=be(!1),[A,z]=be(!1),[Y,C]=be(!1),[F,i]=be(!1),[B,$]=be(!1),[U,J]=be(!1),[q,K]=be(0),[R,P]=be(!1),[Z,V]=be({fps:60,frameTimeMs:16.6,activeEffectId:"fluted-light",activeEffectLabel:"FLUTED LIGHT",inTransition:!1,transitionFamily:"Viscous Fluted Wipe",width:1440,height:900,dpr:1.5,qualityTier:"auto",effectiveQuality:"high",isSoftwareGl:!1,drawCalls:2,triangles:4,textures:3,geometries:2,pointerUv:[.62,.52],pointerSpeed:0});vt(()=>{let T=window.matchMedia("(prefers-reduced-motion: reduce)"),E=T.matches,x=new URLSearchParams(window.location.search).get("autostart")==="1",S=0,H=performance.now(),N=1900,k=X=>{if(p(E),P(!!document.documentElement.requestFullscreen),b(!0),E||x){v(1);return}let G=Math.min(1,(X-H)/N),j=1-Math.pow(1-G,3);v(.15+j*.85),G<1&&(S=requestAnimationFrame(k))};S=requestAnimationFrame(k);let W=X=>{p(X.matches),X.matches&&v(1)};return T.addEventListener("change",W),()=>{cancelAnimationFrame(S),T.removeEventListener("change",W)}},[]),vt(()=>{let T=E=>{if(!(E.target instanceof HTMLInputElement||E.target instanceof HTMLTextAreaElement||E.target instanceof HTMLSelectElement))if(E.key>="1"&&E.key<="8"){let I=Number(E.key)-1,x=sa[I];x&&(s(x),h(0))}else E.key==="Escape"&&(C(!1),_(!1))};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[]);let O=Ma(()=>f.find(T=>T.id===t)||f[1],[f,t]),te=Ma(()=>O.palettes[d%O.palettes.length]||O.palettes[0],[O,d]),re=Ma(()=>({interaction:e,speed:a,paletteIndex:d,quality:m,paused:n,reducedMotion:u,introProgress:c}),[e,a,d,m,n,u,c]),Q=je(T=>{s(T),h(0)},[]),ee=je(()=>{i(!1),$(!0),setTimeout(()=>$(!1),1200);let E=(sa.indexOf(t)+1)%sa.length;s(sa[E]),h(0)},[t]),de=je(async()=>{let T=ia(O,e,a,d);await Fa(T.integrationSnippet)&&(J(!0),setTimeout(()=>J(!1),2400))},[O,e,a,d]),ue=je(async()=>{await Ba(O,e,a,d)},[O,e,a,d]),ke=je(()=>{o(70),l(45),h(0),g(!1),K(T=>T+1)},[]),Ae=je(()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})},[]),r=je(()=>{M(!0)},[]);return vo("main",{id:"top","data-active-effect":t,className:"relative flex flex-col justify-between min-h-[100dvh] w-full overflow-x-hidden select-none",children:[Ke(et,{activeEffectId:t,controls:re,resetSignal:q,activePalette:te,onFirstInteraction:r,onTelemetryUpdate:V}),Ke(at,{activeEffect:O,telemetry:Z,inspectOpen:A,tuneOpen:D,onToggleInspect:()=>z(T=>!T),onToggleTune:()=>_(T=>!T),onOpenExport:()=>C(!0),introReady:w}),Ke(it,{activeEffect:O,activePalette:te,controls:re,hasInteracted:y,copiedSnippet:U,tuneOpen:D,onExploreMaterials:ee,onCopyBackground:de,onToggleTune:()=>_(T=>!T),onSelectPalette:h,onResetSurface:ke}),Ke(nt,{effects:f,activeEffectId:t,dockCollapsed:F,dockHighlightPulse:B,onSelectEffect:Q,onToggleDockCollapse:()=>i(T=>!T)}),Ke(ft,{open:D,activeEffect:O,controls:re,inspectOpen:A,fullscreenSupported:R,onClose:()=>_(!1),onChangeInteraction:o,onChangeSpeed:l,onSelectPalette:h,onChangeQuality:L,onTogglePause:()=>g(T=>!T),onReset:ke,onToggleInspect:()=>z(T=>!T),onToggleFullscreen:Ae,onCopySnippet:de,onDownloadBundle:ue}),Ke(ct,{open:A,telemetry:Z,onClose:()=>z(!1)}),Ke(xt,{open:Y,activeEffect:O,interaction:e,speed:a,paletteIndex:d,onClose:()=>C(!1)})]})}import{jsx as Lo}from"./ol-vendor-react-19.js";function Wa(){return Lo(qa,{})}import{mountShopifyReactExperience as wo}from"./ol-vendor-host-v1.js";wo(Wa,{slug:"surface08",React:Io,createRoot:Co});
/*! Bundled license information:

jszip/dist/jszip.min.js:
  (*!
  
  JSZip v3.10.2 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>
  
  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
  
  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  *)

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/activity.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/chevron-up.js:
lucide-react/dist/esm/icons/code-xml.js:
lucide-react/dist/esm/icons/compass.js:
lucide-react/dist/esm/icons/copy.js:
lucide-react/dist/esm/icons/download.js:
lucide-react/dist/esm/icons/file-code.js:
lucide-react/dist/esm/icons/maximize-2.js:
lucide-react/dist/esm/icons/pause.js:
lucide-react/dist/esm/icons/play.js:
lucide-react/dist/esm/icons/rotate-ccw.js:
lucide-react/dist/esm/icons/sliders-horizontal.js:
lucide-react/dist/esm/icons/x.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.475.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
