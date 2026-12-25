import IntroSound from "./IntroSound"
import {useEffect,useState} from 'react'
import {FaReact,FaGithub,FaCode,FaCoffee} from 'react-icons/fa'
import {SiTypescript,SiJavascript,SiRedux,SiTailwindcss,SiSupabase} from 'react-icons/si'
import {assets,projects} from '../assets/assets'
import './opening.css'

const cuts=[305,610,930,1270,1560,1990,2310,2660,3050,3360,3640,4010,4520,4950,5350,5580,6040,6940]
const icons=[FaReact,SiTypescript,FaCode,FaGithub,SiTailwindcss,SiRedux,FaCoffee,SiJavascript,SiSupabase]
const labels={2:'React',3:'TypeScript',7:'Frontend Developer'}
const names=['HammerCV','ChaiTailwind','Faisal Siddiqui','The Meal Board','Quotes Catalog']
export default function Opening({close}){
 const [s,set]=useState(0)
 useEffect(()=>{
  const times=cuts.map((delay,i)=>setTimeout(()=>set(i+1),delay))
  return ()=>times.forEach(clearTimeout)
 },[])
 return <div className={'opening cut'+s}>
 <div className="stage" aria-hidden="true">
 {s===0&&<><b className="leftLabel">Faisal Siddiqui</b><div className="rightLabel">Frontend<br/>React<br/>TypeScript</div></>}
 {s===1&&<div className="keys"><kbd>f</kbd><kbd>s</kbd><kbd/></div>}
 {labels[s]&&<b key={s} className="rightLabel">{labels[s]}</b>}
 {s===4&&<div className="sunset"><div/><div/></div>}
 {s===5&&icons.map((Icon,i)=><i className="wheelIcon" key={i} style={{'--angle':i*40+'deg'}}><Icon/></i>)}
 {s===6&&<div className="picker">{names.map((name,i)=>{const Icon=icons[i];return <div key={name}><Icon/>{name}</div>})}</div>}
 {s===8&&<div className="phone"><b>FS.</b><p>Hello from Delhi</p><strong>Faisal Siddiqui.</strong><p>I build interfaces with React.</p></div>}
 {s===10&&<div className="desk"><b>Faisal Siddiqui.</b><p>Frontend Developer</p><FaCoffee/><FaCode/></div>}
 {s===11&&<div className="laptop"><strong>I build interfaces<br/><em>with React.</em></strong><div>{projects.slice(2,5).map(p=><img src={p.image} key={p.title}/>)}</div></div>}
 {s===12&&<><b className="rightLabel">Faisal Siddiqui</b><strong className="caption">I build web apps with React.</strong></>}
 {s===13&&<><div className="dotCode">&lt; / &gt;</div><strong className="caption">Hello from New Delhi.</strong></>}
 {(s===14||s===15)&&<div className="deck">{Array.from({length:39},(_,i)=>{const Icon=icons[(i*5)%9];return <div key={i}><span>Faisal Siddiqui</span><Icon/></div>})}</div>}
 {s===16&&<>{[0,1].map(k=><div className="film" key={k}>{projects.slice(k*3,k*3+4).map(p=><img key={p.title} src={p.image}/>)}</div>)}<b className="caption">I build web apps with React.</b></>}
 {s<17?<Face/>:<div className="signature"><Face/><b>Faisal Siddiqui</b><span>Frontend Developer</span></div>}
 </div>
 <IntroSound/>
 <button className="skip" onClick={close}>Skip intro</button>
 </div>
}
function Face(){return <div className="face"><img src={assets.profileImg} alt=""/></div>}
