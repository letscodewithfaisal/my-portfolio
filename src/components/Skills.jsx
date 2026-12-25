import {skills} from '../assets/assets'
export default function Skills(){
 return <section className="wrap block split" id="skills"><h2>My toolkit<span>.</span></h2><div>{[...skills,{title:'Data & AI',skills:['Supabase','PostgreSQL','Gemini API']}].map(s=><article key={s.title}><h3>{s.title}</h3><p>{s.skills.join(' · ')}</p></article>)}</div></section>
}
