import {useEffect,useRef,useState} from 'react'
import {FiVolume2,FiVolumeX} from 'react-icons/fi'

export default function IntroSound(){
 const audio=useRef(null),start=useRef(0)
 const [on,setOn]=useState(false)
 useEffect(()=>{
  const el=audio.current
  start.current=performance.now()
  let muted=false
  try{muted=localStorage.getItem('intro-muted')==='yes'}catch{}
  if(!muted)el.play().catch(()=>setOn(false))
  const hide=()=>{if(document.hidden)el.pause()}
  document.addEventListener('visibilitychange',hide)
  return ()=>{document.removeEventListener('visibilitychange',hide);el.pause()}
 },[])
 function toggle(){
  const el=audio.current
  if(on)el.pause()
  else{
   el.currentTime=Math.min(7.05,(performance.now()-start.current)/1000)
   el.play().catch(()=>setOn(false))
  }
  try{localStorage.setItem('intro-muted',on?'yes':'no')}catch{}
 }
 return <>
 <audio ref={audio} src="/intro.mp3?v=podcast" preload="auto" onPlaying={()=>setOn(true)} onPause={()=>setOn(false)} onEnded={()=>setOn(false)}/>
 <button className="skip sound" onClick={toggle} aria-label={on?'Mute intro':'Enable intro sound'}>{on?<FiVolume2/>:<FiVolumeX/>}{on?'Mute':'Sound on'}</button>
 </>
}
