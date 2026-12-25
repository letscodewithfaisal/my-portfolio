import {useEffect,useState} from 'react'
async function api(path='',options={}){
 const r=await fetch('/api/resumes'+path,{...options,headers:{'X-Portfolio':'resume','Content-Type':'application/pdf'}})
 if(!r.headers.get('content-type')?.includes('application/json'))throw Error('Open the hosted manager and sign in as the owner.')
 const data=await r.json()
 if(!r.ok)throw Error(data.error||'Please try again.')
 return data
}
export default function Manage(){
 const [data,set]=useState(null),[msg,say]=useState(''),[mode,choose]=useState('job'),[busy,lock]=useState(false)
 useEffect(()=>{api().then(set).catch(e=>say(e.message))},[])
 async function run(task){
  lock(true);say('')
  try{await task();set(await api())}catch(e){say(e.message)}finally{lock(false)}
 }
 function upload(e){
  e.preventDefault()
  const form=e.currentTarget,file=form.pdf.files[0]
  if(file.size>5242880)return say('Choose a PDF up to 5 MB.')
  if(mode==='main'&&!confirm('Replace the résumé downloaded from your portfolio?'))return
  run(async()=>{await api('?key='+mode+'&name='+encodeURIComponent(file.name),{method:'PUT',body:file})
   say(mode==='main'?'Portfolio résumé updated.':'Link created. The portfolio résumé is unchanged.');form.reset()})
 }
 return <div className="wrap manager"><a href="/">Portfolio</a> · <a href="https://hashnode.com/dashboard" target="_blank" rel="noreferrer">Hashnode dashboard</a><h1 style={{marginTop:30}}>Manage résumés</h1>
 <p>Only you can upload. While the site is private, its links require site access. On a public site anyone with a job link can download that PDF.</p>
 <form onSubmit={upload}><fieldset disabled={!data||busy}>
 <label>Destination<select value={mode} onChange={e=>choose(e.target.value)}><option value="job">Create a separate job link</option><option value="main">Replace the portfolio résumé</option></select></label>
 <label>PDF · up to 5 MB<input name="pdf" required type="file" accept="application/pdf,.pdf"/></label>
 <button className="btn fill">{busy?'Saving…':mode==='main'?'Replace résumé':'Create job link'}</button></fieldset></form>
 <p role="status">{msg}</p>
 {[{key:'resume.pdf',name:'Portfolio résumé',date:data?.updated},...data?.items||[]].map(({key,name,date})=><div key={key} className="row"><div><a href={'/'+key}>{name}</a><p>{date?new Date(date).toLocaleString():'Original PDF'}</p></div>
 <button onClick={async()=>{const link=location.origin+'/'+key;try{await navigator.clipboard.writeText(link);say('Copied link for '+name)}catch{prompt('Copy this link',link)}}}>Copy link</button>
 {key!=='resume.pdf'&&<button disabled={busy} onClick={()=>confirm('Remove this link and its PDF?')&&run(async()=>{await api('?key='+key,{method:'DELETE'});say('Link removed.')})}>Remove</button>}</div>)}</div>
}
