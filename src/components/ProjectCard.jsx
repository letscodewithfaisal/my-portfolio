import {motion} from 'framer-motion'
export default function ProjectCard({p}){
 return <motion.article initial={{y:25}} whileInView={{y:0}} viewport={{once:true}}><div className="preview"><img src={p.image} alt={p.title} loading="lazy"/></div><h3>{p.title}</h3><p>{p.description}</p><p className="tags">{p.tech.join(' · ')}</p>{p.demo!=='#'?<div className="actions"><a href={p.demo} target="_blank" rel="noreferrer">Live demo</a><a href={p.github} target="_blank" rel="noreferrer">GitHub</a></div>:<a href="#home">Back to this portfolio</a>}</motion.article>
}
