import {useEffect,useRef,useState} from 'react'
import {animate,motion,useAnimationFrame,useMotionValue,useMotionValueEvent,useReducedMotion,useTransform} from 'motion/react'
import {FiPause,FiPlay} from 'react-icons/fi'
import './prism.css'

const spacing=w=>Math.min(384,Math.max(240,Math.floor(w*.82)))+20
const mod=(n,d)=>((n%d)+d)%d
const smooth=n=>{const x=Math.min(1,Math.max(0,n));return x*x*(3-2*x)}

function Metric({card,reduced}){
 const n=useMotionValue(reduced?card.value:0)
 const display=useTransform(n,x=>Math.round(x).toLocaleString()+ (card.suffix||''))
 useEffect(()=>{if(reduced){n.set(card.value);return}
 const a=animate(n,card.value,{duration:1.1});return ()=>a.stop()},[n,card.value,reduced])
 return <><i style={{background:card.color||'#a48aff'}}/><motion.strong>{display}</motion.strong></>
}
function Panel({card,reduced}){
 return <div className="panel">{card.image?<img src={card.image} alt="" draggable={false}/>:<Metric card={card} reduced={reduced}/>}
 <div className="frost"><span>{card.caption}</span><b>{card.label}</b></div></div>
}
function Slot({card,pos,j,w,flip,reduced,select,active}){
 const step=spacing(w)
 const x=useTransform(pos,p=>j*step-p-(step-20)/2)
 const depth=useTransform(pos,p=>smooth(1-(w/2-Math.abs(j*step-p))/Math.min(230,w*.18)))
 const side=()=>Math.sign(j*step-pos.get())
 const turn=useMotionValue(0),lift=useMotionValue(0)
 const prev=useRef(j*step-pos.get())
 useMotionValueEvent(pos,'change',p=>{
  const z=j*step-p,old=prev.current;prev.current=z
  if(!flip||reduced)return
  const edge=Math.max(50,w/2-150)
  if([edge,-edge].some(e=>(old<e)!==(z<e))){
   animate(turn,Math.round(turn.get()/180)*180+Math.sign(z-old)*180,{duration:.55,ease:'easeInOut'})
   animate(lift,[0,-12,0],{duration:.55})
  }
 })
 const rotateY=useTransform(depth,d=>-side()*38*d)
 const transformOrigin=useTransform(pos,p=>j*step-p>0?'left center':'right center')
 const scaleY=useTransform(depth,d=>1+.065*d)
 const shift=useTransform(depth,d=>side()*d*9)
 const filter=useTransform(depth,d=>'saturate('+(1+d*.45)+') brightness('+(1+.12*d)+') blur('+(d*.8)+'px)')
 return <motion.div className="slot" style={{x}}>
 <motion.button type="button" aria-label={(active?'Read ':'Center ')+card.label} tabIndex={active?0:-1} onClick={select}
 style={{rotateY,transformOrigin,scaleY,x:shift,filter}}>
 <motion.div className="turn" style={{rotateY:turn,y:lift}}>
 <Panel card={card} reduced={reduced}/>{flip&&<div className="reverse"><Panel card={card} reduced={reduced}/></div>}
 </motion.div></motion.button></motion.div>
}
function Lens({pos,w,right,blur,saturation}){
 const step=spacing(w)
 const field=useTransform(pos,p=>smooth(1-Math.abs(mod(p+(right?1:-1)*(w/2-96)+step/2,step)-step/2)/(step/2)))
 const width=useTransform(field,n=>Math.min(w*.12,130+n*38))
 const height=useTransform(field,n=>(112+20*n)+'%')
 return <motion.div className={'lens '+(right?'east':'')} style={{width,height}}>
 <div/><div style={{backdropFilter:'blur('+blur+'px) saturate('+saturation+')'}}/></motion.div>
}
export function PrismCarousel({cards,speed=32,flip=false,blur=8,saturation=1.5}){
 const reduced=useReducedMotion(),pos=useMotionValue(0),stage=useRef()
 const [w,resize]=useState(0),[center,setCenter]=useState(0),[paused,pause]=useState(false)
 const state=useRef({factor:1,until:0}),a=state.current
 const count=cards.length
 const step=spacing(w)
 useEffect(()=>{
  const ro=new ResizeObserver(([entry])=>resize(entry.contentRect.width));ro.observe(stage.current)
  const node=stage.current
  function wheel(e){
   if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return
   e.preventDefault();quiet()
   const dx=e.deltaX*(e.deltaMode===1?16:1)
   if(!reduced)pos.set(pos.get()+dx)
   else if(!a.wheel||performance.now()-a.wheel>240){go(Math.round(pos.get()/step)+Math.sign(dx));a.wheel=performance.now()}
   clearTimeout(a.timer);a.timer=setTimeout(()=>go(Math.round(pos.get()/step)),140)
  }
  node.addEventListener('wheel',wheel,{passive:false})
  return ()=>{ro.disconnect();node.removeEventListener('wheel',wheel);clearTimeout(a.timer);pos.stop()}
 },[reduced,step])
 useMotionValueEvent(pos,'change',p=>{const next=Math.round(p/step);if(next!==a.index){a.index=next;setCenter(next)}})
 function quiet(){a.until=performance.now()+2500;a.factor=0;pos.stop();clearTimeout(a.timer)}
 function go(i){quiet();if(reduced)pos.set(i*step);else animate(pos,i*step,{type:'spring',damping:32,stiffness:290})}
 useAnimationFrame((_,dt)=>{
  if(!w||paused||reduced||a.touch||a.drag||a.focus||performance.now()<a.until||pos.isAnimating())return
  a.factor+=((a.hover ? .13 : 1)-a.factor)*(1-Math.exp(-dt/200))
  pos.set(pos.get()+speed*Math.min(dt,50)*a.factor/1000)
 })
 function down(e){
  if(e.button!==0)return
  quiet();a.moved=false;a.drag={id:e.pointerId,x:e.clientX,last:e.clientX,time:performance.now(),p:pos.get(),v:0}
 }
 function move(e){
  const d=a.drag;if(!d||d.id!==e.pointerId)return
  if(!a.moved&&Math.abs(d.x-e.clientX)<5)return
  if(!a.moved)e.currentTarget.setPointerCapture(e.pointerId)
  a.moved=true
  const now=performance.now()
  d.v=.65*d.v+.35*(d.last-e.clientX)/Math.max(5,now-d.time)
  d.time=now;d.last=e.clientX
  if(!reduced)pos.set(d.p+d.x-e.clientX)
 }
 function up(e){
  const d=a.drag;if(!d||e.pointerId!==d.id)return
  a.drag=null;quiet()
  if(a.moved){
   const throwPx=performance.now()-d.time<95?Math.max(-900,Math.min(900,d.v*215)):0
   go(Math.round((d.p+d.x-d.last+throwPx)/step))
  }
 }
 const range=Math.ceil(w/step/2)+1
 return <div className="prism" style={{"--cw":(step-20)+"px"}} ref={stage} role="region" aria-label="Article carousel" tabIndex={0}
 onFocus={e=>{a.focus=e.target.matches(':focus-visible')}} onBlur={()=>a.focus=false}
 onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(center+(e.key==='ArrowLeft'?-1:1))}}}
 onPointerEnter={e=>a.hover=e.pointerType==='mouse'} onPointerLeave={()=>a.hover=false} onTouchStart={()=>{a.touch=true;quiet()}} onTouchCancel={()=>{a.touch=false;quiet()}} onTouchEnd={()=>{a.touch=false;a.until=performance.now()+2500}}>
 <div className="rail" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
 {w>0&&count>0&&Array.from({length:2*range+1},(_,i)=>{
  const j=center+i-range,card=cards[mod(j,count)]
  return <Slot key={j} {...{card,pos,j,w,flip,reduced}} active={j===center} select={e=>{
   if(a.moved&&e.detail)return
   if(j!==center)return go(j)
   if(card.href)window.open(card.href,'_blank','noopener,noreferrer')
   else card.onClick?.()
  }}/>
 })}
 </div>
 {[false,true].map(right=><Lens key={String(right)} {...{pos,w,right,blur,saturation}}/>)}
 <div className="glassDots">{cards.map((c,i)=><button key={i} aria-label={'Show '+c.label} aria-current={mod(center,count)===i} onClick={()=>{
 const delta=mod(i-center+count/2,count)-count/2;go(center+delta)
 }}/>)}
 {!reduced&&<button aria-label={paused?'Play carousel':'Pause carousel'} onClick={()=>pause(!paused)}>{paused?<FiPlay/>:<FiPause/>}</button>}</div></div>
}
