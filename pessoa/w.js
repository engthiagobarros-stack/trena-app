// Reconhecimento de pessoa (MediaPipe 0.10.14, Google, licença Apache 2.0). Roda só no aparelho: nenhuma imagem sai daqui.
// A versão 0.10.14 é de propósito: as mais novas mandam estatísticas de uso ao Google.
self.exports={};importScripts('visao.js');
{const X=self.exports;let P=null,V={};
self.onmessage=async e=>{const d=e.data;try{
 if(d.ini){P=await X.PoseLandmarker.createFromOptions({wasmLoaderPath:'vision_wasm_internal.js',wasmBinaryPath:'vision_wasm_internal.wasm'},{baseOptions:{modelAssetPath:'pose_landmarker_lite.task',delegate:'CPU'},runningMode:'VIDEO',numPoses:1,outputSegmentationMasks:true,minPoseDetectionConfidence:.4,minPosePresenceConfidence:.4,minTrackingConfidence:.4});return postMessage({ok:1})}
 const r=P.detectForVideo(d.im,d.t),m=r.segmentationMasks&&r.segmentationMasks[0],o={ok:1,p:null,m:null},t=[];
 if(m&&r.landmarks[0]){const w=m.width,h=m.height,f=m.getAsFloat32Array(),W=d.w,H=d.h,u=new Uint8Array(W*H);
  // reduz por média, para o contorno ficar macio
  for(let y=0;y<H;y++){const a=Math.floor(y*h/H),b=Math.max(a+1,Math.floor((y+1)*h/H));for(let x=0;x<W;x++){const c=Math.floor(x*w/W),g=Math.max(c+1,Math.floor((x+1)*w/W));let s=0,n=0;for(let j=a;j<b;j++)for(let i=c;i<g;i++){s+=f[j*w+i];n++}u[y*W+x]=s/n*255+.5|0}}
  o.m=u;o.p=new Float32Array(99);r.landmarks[0].forEach((q,i)=>{o.p[i*3]=q.x;o.p[i*3+1]=q.y;o.p[i*3+2]=q.visibility});t.push(u.buffer,o.p.buffer)}
 if(r.close)r.close();postMessage(o,t)
}catch(x){postMessage({erro:String(x&&x.message||x)})}}}
