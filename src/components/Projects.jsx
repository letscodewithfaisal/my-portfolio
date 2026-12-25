import {projects} from '../assets/assets'
import ProjectCard from './ProjectCard'
import {useState} from 'react'
export default function Projects(){
 const [all,set]=useState(false)
 const list=[3,5,2,4,6,1]
 return <div className="wrap"><div className="cards">{list.slice(0,all?6:2).map(i=><ProjectCard key={i} p={projects[i]}/>)}</div>
 <button className="btn more" aria-expanded={all} onClick={()=>set(!all)}>{all?'Show fewer':'View all projects'}</button></div>
}
