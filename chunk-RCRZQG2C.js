import{I as zn,X as N,d as Mn}from"./chunk-IORSYUX7.js";var S=Uint8Array,P=Uint16Array,vn=Int32Array,gn=new S([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yn=new S([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Sn=new S([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Dn=function(n,t){for(var r=new P(31),e=0;e<31;++e)r[e]=t+=1<<n[e-1];for(var i=new vn(r[30]),e=1;e<30;++e)for(var o=r[e];o<r[e+1];++o)i[o]=o-r[e]<<5|e;return{b:r,r:i}},In=Dn(gn,2),Wn=In.b,ln=In.r;Wn[28]=258,ln[258]=28;var Pn=Dn(yn,0),wt=Pn.b,Tn=Pn.r,hn=new P(32768);for(y=0;y<32768;++y)H=(y&43690)>>1|(y&21845)<<1,H=(H&52428)>>2|(H&13107)<<2,H=(H&61680)>>4|(H&3855)<<4,hn[y]=((H&65280)>>8|(H&255)<<8)>>1;var H,y,_=(function(n,t,r){for(var e=n.length,i=0,o=new P(t);i<e;++i)n[i]&&++o[n[i]-1];var a=new P(t);for(i=1;i<t;++i)a[i]=a[i-1]+o[i-1]<<1;var u;if(r){u=new P(1<<t);var h=15-t;for(i=0;i<e;++i)if(n[i])for(var f=i<<4|n[i],s=t-n[i],l=a[n[i]-1]++<<s,p=l|(1<<s)-1;l<=p;++l)u[hn[l]>>h]=f}else for(u=new P(e),i=0;i<e;++i)n[i]&&(u[i]=hn[a[n[i]-1]++]>>15-n[i]);return u}),V=new S(288);for(y=0;y<144;++y)V[y]=8;var y;for(y=144;y<256;++y)V[y]=9;var y;for(y=256;y<280;++y)V[y]=7;var y;for(y=280;y<288;++y)V[y]=8;var y,tn=new S(32);for(y=0;y<32;++y)tn[y]=5;var y,Xn=_(V,9,0);var jn=_(tn,5,0);var Fn=function(n){return(n+7)/8|0},On=function(n,t,r){return(t==null||t<0)&&(t=0),(r==null||r>n.length)&&(r=n.length),new S(n.subarray(t,r))};var Yn=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],en=function(n,t,r){var e=new Error(t||Yn[n]);if(e.code=n,Error.captureStackTrace&&Error.captureStackTrace(e,en),!r)throw e;return e};var L=function(n,t,r){r<<=t&7;var e=t/8|0;n[e]|=r,n[e+1]|=r>>8},K=function(n,t,r){r<<=t&7;var e=t/8|0;n[e]|=r,n[e+1]|=r>>8,n[e+2]|=r>>16},fn=function(n,t){for(var r=[],e=0;e<n.length;++e)n[e]&&r.push({s:e,f:n[e]});var i=r.length,o=r.slice();if(!i)return{t:bn,l:0};if(i==1){var a=new S(r[0].s+1);return a[r[0].s]=1,{t:a,l:1}}r.sort(function(U,E){return U.f-E.f}),r.push({s:-1,f:25001});var u=r[0],h=r[1],f=0,s=1,l=2;for(r[0]={s:-1,f:u.f+h.f,l:u,r:h};s!=i-1;)u=r[r[f].f<r[l].f?f++:l++],h=r[f!=s&&r[f].f<r[l].f?f++:l++],r[s++]={s:-1,f:u.f+h.f,l:u,r:h};for(var p=o[0].s,e=1;e<i;++e)o[e].s>p&&(p=o[e].s);var c=new P(p+1),g=cn(r[s-1],c,0);if(g>t){var e=0,x=0,w=g-t,C=1<<w;for(o.sort(function(E,m){return c[m.s]-c[E.s]||E.f-m.f});e<i;++e){var F=o[e].s;if(c[F]>t)x+=C-(1<<g-c[F]),c[F]=t;else break}for(x>>=w;x>0;){var Z=o[e].s;c[Z]<t?x-=1<<t-c[Z]++-1:++e}for(;e>=0&&x;--e){var $=o[e].s;c[$]==t&&(--c[$],++x)}g=t}return{t:new S(c),l:g}},cn=function(n,t,r){return n.s==-1?Math.max(cn(n.l,t,r+1),cn(n.r,t,r+1)):t[n.s]=r},An=function(n){for(var t=n.length;t&&!n[--t];);for(var r=new P(++t),e=0,i=n[0],o=1,a=function(h){r[e++]=h},u=1;u<=t;++u)if(n[u]==i&&u!=t)++o;else{if(!i&&o>2){for(;o>138;o-=138)a(32754);o>2&&(a(o>10?o-11<<5|28690:o-3<<5|12305),o=0)}else if(o>3){for(a(i),--o;o>6;o-=6)a(8304);o>2&&(a(o-3<<5|8208),o=0)}for(;o--;)a(i);o=1,i=n[u]}return{c:r.subarray(0,e),n:t}},Q=function(n,t){for(var r=0,e=0;e<t.length;++e)r+=n[e]*t[e];return r},Rn=function(n,t,r){var e=r.length,i=Fn(t+2);n[i]=e&255,n[i+1]=e>>8,n[i+2]=n[i]^255,n[i+3]=n[i+1]^255;for(var o=0;o<e;++o)n[i+o+4]=r[o];return(i+4+e)*8},Un=function(n,t,r,e,i,o,a,u,h,f,s){L(t,s++,r),++i[256];for(var l=fn(i,15),p=l.t,c=l.l,g=fn(o,15),x=g.t,w=g.l,C=An(p),F=C.c,Z=C.n,$=An(x),U=$.c,E=$.n,m=new P(19),d=0;d<F.length;++d)++m[F[d]&31];for(var d=0;d<U.length;++d)++m[U[d]&31];for(var v=fn(m,7),D=v.t,W=v.l,I=19;I>4&&!D[Sn[I-1]];--I);var X=f+5<<3,O=Q(i,V)+Q(o,tn)+a,R=Q(i,p)+Q(o,x)+a+14+3*I+Q(m,D)+2*m[16]+3*m[17]+7*m[18];if(h>=0&&X<=O&&X<=R)return Rn(t,s,n.subarray(h,h+f));var k,M,b,q;if(L(t,s,1+(R<O)),s+=2,R<O){k=_(p,c,0),M=p,b=_(x,w,0),q=x;var on=_(D,W,0);L(t,s,Z-257),L(t,s+5,E-1),L(t,s+10,I-4),s+=14;for(var d=0;d<I;++d)L(t,s+3*d,D[Sn[d]]);s+=3*I;for(var B=[F,U],J=0;J<2;++J)for(var j=B[J],d=0;d<j.length;++d){var G=j[d]&31;L(t,s,on[G]),s+=D[G],G>15&&(L(t,s,j[d]>>5&127),s+=j[d]>>12)}}else k=Xn,M=V,b=jn,q=tn;for(var d=0;d<u;++d){var T=e[d];if(T>255){var G=T>>18&31;K(t,s,k[G+257]),s+=M[G+257],G>7&&(L(t,s,T>>23&31),s+=gn[G]);var Y=T&31;K(t,s,b[Y]),s+=q[Y],Y>3&&(K(t,s,T>>5&8191),s+=yn[Y])}else K(t,s,k[T]),s+=M[T]}return K(t,s,k[256]),s+M[256]},Jn=new vn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),bn=new S(0),Kn=function(n,t,r,e,i,o){var a=o.z||n.length,u=new S(e+a+5*(1+Math.ceil(a/7e3))+i),h=u.subarray(e,u.length-i),f=o.l,s=(o.r||0)&7;if(t){s&&(h[0]=o.r>>3);for(var l=Jn[t-1],p=l>>13,c=l&8191,g=(1<<r)-1,x=o.p||new P(32768),w=o.h||new P(g+1),C=Math.ceil(r/3),F=2*C,Z=function(un){return(n[un]^n[un+1]<<C^n[un+2]<<F)&g},$=new vn(25e3),U=new P(288),E=new P(32),m=0,d=0,v=o.i||0,D=0,W=o.w||0,I=0;v+2<a;++v){var X=Z(v),O=v&32767,R=w[X];if(x[O]=R,w[X]=O,W<=v){var k=a-v;if((m>7e3||D>24576)&&(k>423||!f)){s=Un(n,h,0,$,U,E,d,D,I,v-I,s),D=m=d=0,I=v;for(var M=0;M<286;++M)U[M]=0;for(var M=0;M<30;++M)E[M]=0}var b=2,q=0,on=c,B=O-R&32767;if(k>2&&X==Z(v-B))for(var J=Math.min(p,k)-1,j=Math.min(32767,v),G=Math.min(258,k);B<=j&&--on&&O!=R;){if(n[v+b]==n[v+b-B]){for(var T=0;T<G&&n[v+T]==n[v+T-B];++T);if(T>b){if(b=T,q=B,T>J)break;for(var Y=Math.min(B,T-2),xn=0,M=0;M<Y;++M){var sn=v-B+M&32767,Vn=x[sn],mn=sn-Vn&32767;mn>xn&&(xn=mn,R=sn)}}}O=R,R=x[O],B+=O-R&32767}if(q){$[D++]=268435456|ln[b]<<18|Tn[q];var wn=ln[b]&31,$n=Tn[q]&31;d+=gn[wn]+yn[$n],++U[257+wn],++E[$n],W=v+b,++m}else $[D++]=n[v],++U[n[v]]}}for(v=Math.max(v,W);v<a;++v)$[D++]=n[v],++U[n[v]];s=Un(n,h,f,$,U,E,d,D,I,v-I,s),f||(o.r=s&7|h[s/8|0]<<3,s-=7,o.h=w,o.p=x,o.i=v,o.w=W)}else{for(var v=o.w||0;v<a+f;v+=65535){var an=v+65535;an>=a&&(h[s/8|0]=f,an=a),s=Rn(h,s+1,n.subarray(v,an))}o.i=a}return On(u,0,e+Fn(s)+i)},Qn=(function(){for(var n=new Int32Array(256),t=0;t<256;++t){for(var r=t,e=9;--e;)r=(r&1&&-306674912)^r>>>1;n[t]=r}return n})(),_n=function(){var n=-1;return{p:function(t){for(var r=n,e=0;e<t.length;++e)r=Qn[r&255^t[e]]^r>>>8;n=r},d:function(){return~n}}};var nt=function(n,t,r,e,i){if(!i&&(i={l:1},t.dictionary)){var o=t.dictionary.subarray(-32768),a=new S(o.length+n.length);a.set(o),a.set(n,o.length),n=a,i.w=o.length}return Kn(n,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+t.mem,r,e,i)},Zn=function(n,t){var r={};for(var e in n)r[e]=n[e];for(var e in t)r[e]=t[e];return r};var z=function(n,t,r){for(;r;++t)n[t]=r,r>>>=8};function tt(n,t){return nt(n,t||{},0,0)}var kn=function(n,t,r,e){for(var i in n){var o=n[i],a=t+i,u=e;Array.isArray(o)&&(u=Zn(e,o[1]),o=o[0]),o instanceof S?r[a]=[o,u]:(r[a+="/"]=[new S(0),u],kn(o,a,r,e))}},Cn=typeof TextEncoder<"u"&&new TextEncoder,et=typeof TextDecoder<"u"&&new TextDecoder,rt=0;try{et.decode(bn,{stream:!0}),rt=1}catch{}function nn(n,t){if(t){for(var r=new S(n.length),e=0;e<n.length;++e)r[e]=n.charCodeAt(e);return r}if(Cn)return Cn.encode(n);for(var i=n.length,o=new S(n.length+(n.length>>1)),a=0,u=function(s){o[a++]=s},e=0;e<i;++e){if(a+5>o.length){var h=new S(a+8+(i-e<<1));h.set(o),o=h}var f=n.charCodeAt(e);f<128||t?u(f):f<2048?(u(192|f>>6),u(128|f&63)):f>55295&&f<57344?(f=65536+(f&1047552)|n.charCodeAt(++e)&1023,u(240|f>>18),u(128|f>>12&63),u(128|f>>6&63),u(128|f&63)):(u(224|f>>12),u(128|f>>6&63),u(128|f&63))}return On(o,0,a)}var pn=function(n){var t=0;if(n)for(var r in n){var e=n[r].length;e>65535&&en(9),t+=e+4}return t},En=function(n,t,r,e,i,o,a,u){var h=e.length,f=r.extra,s=u&&u.length,l=pn(f);z(n,t,a!=null?33639248:67324752),t+=4,a!=null&&(n[t++]=20,n[t++]=r.os),n[t]=20,t+=2,n[t++]=r.flag<<1|(o<0&&8),n[t++]=i&&8,n[t++]=r.compression&255,n[t++]=r.compression>>8;var p=new Date(r.mtime==null?Date.now():r.mtime),c=p.getFullYear()-1980;if((c<0||c>119)&&en(10),z(n,t,c<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),t+=4,o!=-1&&(z(n,t,r.crc),z(n,t+4,o<0?-o-2:o),z(n,t+8,r.size)),z(n,t+12,h),z(n,t+14,l),t+=16,a!=null&&(z(n,t,s),z(n,t+6,r.attrs),z(n,t+10,a),t+=14),n.set(e,t),t+=h,l)for(var g in f){var x=f[g],w=x.length;z(n,t,+g),z(n,t+2,w),n.set(x,t+4),t+=4+w}return s&&(n.set(u,t),t+=s),t},it=function(n,t,r,e,i){z(n,t,101010256),z(n,t+8,r),z(n,t+10,r),z(n,t+12,e),z(n,t+16,i)};function Bn(n,t){t||(t={});var r={},e=[];kn(n,"",r,t);var i=0,o=0;for(var a in r){var u=r[a],h=u[0],f=u[1],s=f.level==0?0:8,l=nn(a),p=l.length,c=f.comment,g=c&&nn(c),x=g&&g.length,w=pn(f.extra);p>65535&&en(11);var C=s?tt(h,f):h,F=C.length,Z=_n();Z.p(h),e.push(Zn(f,{size:h.length,crc:Z.d(),c:C,f:l,m:g,u:p!=a.length||g&&c.length!=x,o:i,compression:s})),i+=30+p+w+F,o+=76+2*(p+w)+(x||0)+F}for(var $=new S(o+22),U=i,E=o-i,m=0;m<e.length;++m){var l=e[m];En($,l.o,l,l.f,l.u,l.c.length);var d=30+l.f.length+pn(l.extra);$.set(l.c,l.o+d),En($,i,l,l.f,l.u,l.c.length,l.o,l.m),i+=16+d+(l.m?l.m.length:0)}return it($,i,e.length,E,U),$}var Gn=class{constructor(){this.textureUtils=null}setTextureUtils(t){this.textureUtils=t}parse(t,r,e,i){this.parseAsync(t,i).then(r).catch(e)}async parseAsync(t,r={}){r=Object.assign({ar:{anchoring:{type:"plane"},planeAnchoring:{alignment:"horizontal"}},includeAnchoringProperties:!0,quickLookCompatible:!1,maxTextureSize:1024},r);let e={},i="model.usda";e[i]=null;let o=qn();o+=st(r);let a={},u={};t.traverseVisible(f=>{if(f.isMesh){let s=f.geometry,l=f.material;if(l.isMeshStandardMaterial){let p="geometries/Geometry_"+s.id+".usda";if(!(p in e)){let c=lt(s);e[p]=ut(c)}l.uuid in a||(a[l.uuid]=l),o+=ft(f,s,l)}else console.warn("THREE.USDZExporter: Unsupported material type (USDZ only supports MeshStandardMaterial)",f)}else f.isCamera&&(o+=mt(f))}),o+=at(),o+=yt(a,u,r.quickLookCompatible),e[i]=nn(o),o=null;for(let f in u){let s=u[f];if(s.isCompressedTexture===!0){if(this.textureUtils===null)throw new Error("THREE.USDZExporter: setTextureUtils() must be called to process compressed textures.");s=await this.textureUtils.decompress(s)}let l=ot(s.image,s.flipY,r.maxTextureSize),p=await new Promise(c=>l.toBlob(c,"image/png",1));e[`textures/Texture_${f}.png`]=new Uint8Array(await p.arrayBuffer())}let h=0;for(let f in e){let s=e[f],l=34+f.length;h+=l;let p=h&63;if(p!==4){let c=64-p,g=new Uint8Array(c);e[f]=[s,{extra:{12345:g}}]}h=s.length}return Bn(e,{level:0})}};function ot(n,t,r){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){let e=r/Math.max(n.width,n.height),i=document.createElement("canvas");i.width=n.width*Math.min(1,e),i.height=n.height*Math.min(1,e);let o=i.getContext("2d");return t===!0&&(o.translate(0,i.height),o.scale(1,-1)),o.drawImage(n,0,0,i.width,i.height),i}else throw new Error("THREE.USDZExporter: No valid image data found. Unable to process texture.")}var A=7;function qn(){return`#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"
)

`}function st(n){return`def Xform "Root"
{
	def Scope "Scenes" (
		kind = "sceneLibrary"
	)
	{
		def Xform "Scene" (
			customData = {
				bool preliminary_collidesWithEnvironment = 0
				string sceneName = "Scene"
			}
			sceneName = "Scene"
		)
		{${n.includeAnchoringProperties===!0?`
		token preliminary:anchoring:type = "${n.ar.anchoring.type}"
		token preliminary:planeAnchoring:alignment = "${n.ar.planeAnchoring.alignment}"
	`:""}
`}function at(){return`
		}
	}
}

`}function ut(n){let t=qn();return t+=n,nn(t)}function ft(n,t,r){let e="Object_"+n.id,i=Nn(n.matrixWorld);return n.matrixWorld.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n),`def Xform "${e}" (
	prepend references = @./geometries/Geometry_${t.id}.usda@</Geometry>
	prepend apiSchemas = ["MaterialBindingAPI"]
)
{
	matrix4d xformOp:transform = ${i}
	uniform token[] xformOpOrder = ["xformOp:transform"]

	rel material:binding = </Materials/Material_${r.id}>
}

`}function Nn(n){let t=n.elements;return`( ${rn(t,0)}, ${rn(t,4)}, ${rn(t,8)}, ${rn(t,12)} )`}function rn(n,t){return`(${n[t+0]}, ${n[t+1]}, ${n[t+2]}, ${n[t+3]})`}function lt(n){return`
def "Geometry"
{
${ht(n)}
}
`}function ht(n){let t="Geometry",r=n.attributes,e=r.position.count;return`
	def Mesh "${t}"
	{
		int[] faceVertexCounts = [${ct(n)}]
		int[] faceVertexIndices = [${pt(n)}]
		normal3f[] normals = [${dn(r.normal,e)}] (
			interpolation = "vertex"
		)
		point3f[] points = [${dn(r.position,e)}]
${gt(r)}
		uniform token subdivisionScheme = "none"
	}
`}function ct(n){let t=n.index!==null?n.index.count:n.attributes.position.count;return Array(t/3).fill(3).join(", ")}function pt(n){let t=n.index,r=[];if(t!==null)for(let e=0;e<t.count;e++)r.push(t.getX(e));else{let e=n.attributes.position.count;for(let i=0;i<e;i++)r.push(i)}return r.join(", ")}function dn(n,t){if(n===void 0)return console.warn("USDZExporter: Normals missing."),Array(t).fill("(0, 0, 0)").join(", ");let r=[];for(let e=0;e<n.count;e++){let i=n.getX(e),o=n.getY(e),a=n.getZ(e);r.push(`(${i.toPrecision(A)}, ${o.toPrecision(A)}, ${a.toPrecision(A)})`)}return r.join(", ")}function vt(n){let t=[];for(let r=0;r<n.count;r++){let e=n.getX(r),i=n.getY(r);t.push(`(${e.toPrecision(A)}, ${1-i.toPrecision(A)})`)}return t.join(", ")}function gt(n){let t="";for(let e=0;e<4;e++){let i=e>0?e:"",o=n["uv"+i];o!==void 0&&(t+=`
		texCoord2f[] primvars:st${i} = [${vt(o)}] (
			interpolation = "vertex"
		)`)}let r=n.color;if(r!==void 0){let e=r.count;t+=`
	color3f[] primvars:displayColor = [${dn(r,e)}] (
		interpolation = "vertex"
		)`}return t}function yt(n,t,r=!1){let e=[];for(let i in n){let o=n[i];e.push(dt(o,t,r))}return`def "Materials"
{
${e.join("")}
}

`}function dt(n,t,r=!1){let i=[],o=[];function a(u,h,f){let s=u.source.id+"_"+u.flipY;t[s]=u;let l=u.channel>0?"st"+u.channel:"st",p={1e3:"repeat",1001:"clamp",1002:"mirror"},c=u.repeat.clone(),g=u.offset.clone(),x=u.rotation,w=Math.sin(x),C=Math.cos(x);return g.y=1-g.y-c.y,r?(g.x=g.x/c.x,g.y=g.y/c.y,g.x+=w/c.x,g.y+=C-1):(g.x+=w*c.x,g.y+=(1-C)*c.y),`
		def Shader "PrimvarReader_${h}"
		{
			uniform token info:id = "UsdPrimvarReader_float2"
			float2 inputs:fallback = (0.0, 0.0)
			token inputs:varname = "${l}"
			float2 outputs:result
		}

		def Shader "Transform2d_${h}"
		{
			uniform token info:id = "UsdTransform2d"
			token inputs:in.connect = </Materials/Material_${n.id}/PrimvarReader_${h}.outputs:result>
			float inputs:rotation = ${(x*(180/Math.PI)).toFixed(A)}
			float2 inputs:scale = ${Ln(c)}
			float2 inputs:translation = ${Ln(g)}
			float2 outputs:result
		}

		def Shader "Texture_${u.id}_${h}"
		{
			uniform token info:id = "UsdUVTexture"
			asset inputs:file = @textures/Texture_${s}.png@
			float2 inputs:st.connect = </Materials/Material_${n.id}/Transform2d_${h}.outputs:result>
			${f!==void 0?"float4 inputs:scale = "+xt(f):""}
			token inputs:sourceColorSpace = "${u.colorSpace===zn?"raw":"sRGB"}"
			token inputs:wrapS = "${p[u.wrapS]}"
			token inputs:wrapT = "${p[u.wrapT]}"
			float outputs:r
			float outputs:g
			float outputs:b
			float3 outputs:rgb
			${n.transparent||n.alphaTest>0?"float outputs:a":""}
		}`}return n.side===Mn&&console.warn("THREE.USDZExporter: USDZ does not support double sided materials",n),n.map!==null?(i.push(`			color3f inputs:diffuseColor.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:rgb>`),n.transparent?i.push(`			float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`):n.alphaTest>0&&(i.push(`			float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`),i.push(`			float inputs:opacityThreshold = ${n.alphaTest}`)),o.push(a(n.map,"diffuse",n.color))):i.push(`			color3f inputs:diffuseColor = ${Hn(n.color)}`),n.emissiveMap!==null?(i.push(`			color3f inputs:emissiveColor.connect = </Materials/Material_${n.id}/Texture_${n.emissiveMap.id}_emissive.outputs:rgb>`),o.push(a(n.emissiveMap,"emissive",new N(n.emissive.r*n.emissiveIntensity,n.emissive.g*n.emissiveIntensity,n.emissive.b*n.emissiveIntensity)))):n.emissive.getHex()>0&&i.push(`			color3f inputs:emissiveColor = ${Hn(n.emissive)}`),n.normalMap!==null&&(i.push(`			normal3f inputs:normal.connect = </Materials/Material_${n.id}/Texture_${n.normalMap.id}_normal.outputs:rgb>`),o.push(a(n.normalMap,"normal"))),n.aoMap!==null&&(i.push(`			float inputs:occlusion.connect = </Materials/Material_${n.id}/Texture_${n.aoMap.id}_occlusion.outputs:r>`),o.push(a(n.aoMap,"occlusion",new N(n.aoMapIntensity,n.aoMapIntensity,n.aoMapIntensity)))),n.roughnessMap!==null?(i.push(`			float inputs:roughness.connect = </Materials/Material_${n.id}/Texture_${n.roughnessMap.id}_roughness.outputs:g>`),o.push(a(n.roughnessMap,"roughness",new N(n.roughness,n.roughness,n.roughness)))):i.push(`			float inputs:roughness = ${n.roughness}`),n.metalnessMap!==null?(i.push(`			float inputs:metallic.connect = </Materials/Material_${n.id}/Texture_${n.metalnessMap.id}_metallic.outputs:b>`),o.push(a(n.metalnessMap,"metallic",new N(n.metalness,n.metalness,n.metalness)))):i.push(`			float inputs:metallic = ${n.metalness}`),n.alphaMap!==null?(i.push(`			float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.alphaMap.id}_opacity.outputs:r>`),i.push("			float inputs:opacityThreshold = 0.0001"),o.push(a(n.alphaMap,"opacity"))):i.push(`			float inputs:opacity = ${n.opacity}`),n.isMeshPhysicalMaterial&&(n.clearcoatMap!==null?(i.push(`			float inputs:clearcoat.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatMap.id}_clearcoat.outputs:r>`),o.push(a(n.clearcoatMap,"clearcoat",new N(n.clearcoat,n.clearcoat,n.clearcoat)))):i.push(`			float inputs:clearcoat = ${n.clearcoat}`),n.clearcoatRoughnessMap!==null?(i.push(`			float inputs:clearcoatRoughness.connect = </Materials/Material_${n.id}/Texture_${n.clearcoatRoughnessMap.id}_clearcoatRoughness.outputs:g>`),o.push(a(n.clearcoatRoughnessMap,"clearcoatRoughness",new N(n.clearcoatRoughness,n.clearcoatRoughness,n.clearcoatRoughness)))):i.push(`			float inputs:clearcoatRoughness = ${n.clearcoatRoughness}`),i.push(`			float inputs:ior = ${n.ior}`)),`
	def Material "Material_${n.id}"
	{
		def Shader "PreviewSurface"
		{
			uniform token info:id = "UsdPreviewSurface"
${i.join(`
`)}
			int inputs:useSpecularWorkflow = 0
			token outputs:surface
		}

		token outputs:surface.connect = </Materials/Material_${n.id}/PreviewSurface.outputs:surface>

${o.join(`
`)}

	}
`}function Hn(n){return`(${n.r}, ${n.g}, ${n.b})`}function xt(n){return`(${n.r}, ${n.g}, ${n.b}, 1.0)`}function Ln(n){return`(${n.x}, ${n.y})`}function mt(n){let t=n.name?n.name:"Camera_"+n.id,r=Nn(n.matrixWorld);return n.matrixWorld.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n),n.isOrthographicCamera?`def Camera "${t}"
		{
			matrix4d xformOp:transform = ${r}
			uniform token[] xformOpOrder = ["xformOp:transform"]

			float2 clippingRange = (${n.near.toPrecision(A)}, ${n.far.toPrecision(A)})
			float horizontalAperture = ${((Math.abs(n.left)+Math.abs(n.right))*10).toPrecision(A)}
			float verticalAperture = ${((Math.abs(n.top)+Math.abs(n.bottom))*10).toPrecision(A)}
			token projection = "orthographic"
		}
	
	`:`def Camera "${t}"
		{
			matrix4d xformOp:transform = ${r}
			uniform token[] xformOpOrder = ["xformOp:transform"]

			float2 clippingRange = (${n.near.toPrecision(A)}, ${n.far.toPrecision(A)})
			float focalLength = ${n.getFocalLength().toPrecision(A)}
			float focusDistance = ${n.focus.toPrecision(A)}
			float horizontalAperture = ${n.getFilmWidth().toPrecision(A)}
			token projection = "perspective"
			float verticalAperture = ${n.getFilmHeight().toPrecision(A)}
		}
	
	`}export{Gn as USDZExporter};
/*! Bundled license information:

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
