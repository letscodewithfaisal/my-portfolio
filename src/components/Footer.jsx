import {useEffect,useState} from 'react'
import {FiChevronUp} from 'react-icons/fi'
import {FaGithub,FaLinkedinIn} from 'react-icons/fa'
import {SiX,SiHashnode} from 'react-icons/si'
export default function Footer(){
 const [visible,set]=useState(false)
 useEffect(()=>{
  const update=()=>set(window.scrollY>360)
  update();window.addEventListener('scroll',update,{passive:true})
  return ()=>window.removeEventListener('scroll',update)
 },[])
 return <footer className="wrap closingFoot">
 <div><a className="brand" href="#home"><img src="/logo.webp" alt=""/>Faisal<span>.</span></a>
 <div className="footNav"><a href="#projects">Projects</a><a href="#about">About</a><a href="#blog">Blog</a><a href="/resume.pdf" download>Résumé</a></div>
 <div className="social"><a href="https://github.com/letscodewithfaisal" aria-label="GitHub"><FaGithub/></a><a href="https://www.linkedin.com/in/faisal-siddiqui-b42980228" aria-label="LinkedIn"><FaLinkedinIn/></a><a href="https://x.com/faisal4Sidd" aria-label="X"><SiX/></a><a href="https://hashnode.com/@faisalsiddiqui" aria-label="Hashnode"><SiHashnode/></a></div></div>
 <div><span>© {new Date().getFullYear()} Faisal Siddiqui</span><span>New Delhi, India</span></div>
 {visible&&<a className="up" aria-label="Back to top" title="Back to top" href="#home"><FiChevronUp/></a>}</footer>
}
