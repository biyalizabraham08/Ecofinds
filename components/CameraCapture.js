import { useRef, useState } from 'react';
export default function CameraCapture({ onImage }){
  const videoRef = useRef(); const canvasRef = useRef(); const [streaming, setStreaming] = useState(false);
  async function startCamera(){ try{ const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); videoRef.current.srcObject = stream; videoRef.current.play(); setStreaming(true); } catch(err){ console.error(err); } }
  function capture(){ const video = videoRef.current; const canvas = canvasRef.current; canvas.width = video.videoWidth; canvas.height = video.videoHeight; const ctx = canvas.getContext('2d'); ctx.drawImage(video, 0, 0); canvas.toBlob(blob => { onImage(blob); }); }
  return (<div><video ref={videoRef} style={{maxWidth:'100%'}}/><canvas ref={canvasRef} style={{display:'none'}}/><br/>{!streaming ? <button onClick={startCamera}>Open Camera</button> : <button onClick={capture}>Capture Photo</button>}<p>Or upload: <input type="file" accept="image/*" capture="environment" onChange={e=> onImage(e.target.files[0])} /></p></div>)
}
