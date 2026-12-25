import {projects} from '../assets/assets'
import {motion} from 'framer-motion'
export default function HammerCVSection(){
 const p=projects[0]
 return <section className="wrap block" id="projects"><h2>Selected work<span>.</span></h2>
 <motion.article className="feature" initial={{opacity:.5,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
 <div><small>Featured project</small><h3>HammerCV</h3><p>I built a career workspace that checks a résumé against a job description, suggests edits and drafts a cover letter.</p><p className="tags">{p.tech.join(' · ')}</p><a className="btn fill" href={p.demo} target="_blank" rel="noreferrer">Visit HammerCV</a></div>
 <a href={p.demo} target="_blank" rel="noreferrer" className="shot"><img src={p.image} alt="HammerCV career workspace"/></a></motion.article></section>
}
