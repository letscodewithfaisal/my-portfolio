import {useState} from 'react'
import {FiMenu,FiX,FiMail} from 'react-icons/fi'
export default function Navbar(){
 const [open,set]=useState(false)
 return <header><div className="wrap bar">
 <a href="#home" className="brand" onClick={()=>set(false)}><img src="/logo.webp" alt=""/>Faisal<span>.</span></a>
 <nav className={open?'active':''}>{['Home','Projects','About','Skills','Blog'].map(t=><a key={t} href={'#'+t.toLowerCase()} onClick={()=>set(false)}>{t}</a>)}</nav>
 <a className="btn talk" href="#contact" onClick={()=>set(false)}><FiMail/>Let’s talk</a>
 <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>set(!open)}>{open?<FiX/>:<FiMenu/>}</button>
 </div></header>
}
