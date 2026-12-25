import {useState} from 'react'
import {FiCopy,FiCheck,FiMail} from 'react-icons/fi'
import './closing.css'
const email='faisalkhan843331@gmail.com'
export default function Contact(){
 const [copied,set]=useState(false)
 async function copy(){
  try{await navigator.clipboard.writeText(email);set(true);setTimeout(()=>set(false),2200)}
  catch{prompt('Copy my email address',email)}
 }
 return <section id="contact"><div className="wrap closing">
 <div><div className="status"><i/>Available for work</div>
 <h2>Let’s work<br/><span>together.</span></h2>
 <p>Hiring a frontend developer or looking for someone to build a React interface? Tell me what you have in mind.</p>
 <div className="address"><a href={'mailto:'+email}>{email}</a><button onClick={copy} aria-label="Copy email address">{copied?<FiCheck/>:<FiCopy/>}</button><span role="status">{copied?'Copied':''}</span></div></div>
 <form onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget)
 window.location.href='mailto:'+email+'?subject='+encodeURIComponent('Portfolio inquiry from '+f.get('name'))+'&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('name')+'\n'+f.get('email'))}}>
 <label>Your name<input name="name" autoComplete="name" required placeholder="Alex Morgan"/></label>
 <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="alex@company.com"/></label>
 <label>Message<textarea required name="message" rows={3} placeholder="A little about the role or project…"/></label>
 <button className="btn fill"><FiMail/>Open email draft</button>
 </form></div></section>
}
