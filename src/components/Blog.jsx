import {useEffect,useState} from "react"
import {SiHashnode} from 'react-icons/si'
import { PrismCarousel } from "@/components/prism-carousel"
const images=Object.values(import.meta.glob('../assets/cover*.webp',{eager:true,import:'default'}))
const publication='https://faisalsiddiqui.hashnode.dev'
const featured=[
 ['Inside Instagram drafts','Instagram · 10 min','how-instagram-stores-reels-photos-and-drafts-behind-the-scenes'],
 ['Four apps with Expo Router','React Native · 20 min','how-instagram-whatsapp-uber-netflix-would-be-built-today-using-expo-router'],
 ['How real-time systems work','WebSockets · 10 min','realtime-systems-polling-websockets-sse-and-pub-sub'],
 ['Designing for scale','Systems · 14 min','building-scalable-systems-caching-rate-limiting-and-observability'],
 ['Inside the virtual DOM','React · 9 min','how-react-works-internally-virtual-dom-reconciliation-and-rendering'],
 ['A guide to React Hooks','React · 13 min','react-hooks-masterclass-usestate-useeffect-and-custom-hooks'],
 ['JavaScript array methods','JavaScript · 4 min','ultimate-javascript-array-methods-guide-transform-arrays-like-a-pro']
].map(([label,caption,slug],i)=>({label,caption,image:images[i],href:publication+'/'+slug}))
export default function Blog(){
 const [cards,set]=useState(featured)
 const [isOwner,setOwner]=useState(false)
 useEffect(()=>{
  const controller=new AbortController()
  fetch("/api/viewer",{signal:controller.signal}).then(r=>r.json()).then(v=>setOwner(v.isOwner===true)).catch(()=>{})
  fetch('https://gql.hashnode.com/',{method:'POST',signal:controller.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({query:'{publication(host:"faisalsiddiqui.hashnode.dev"){posts(first:6){edges{node{title url readTimeInMinutes coverImage{url}}}}}}'})})
   .then(r=>r.json()).then(({data})=>{
    const newer=(data?.publication?.posts?.edges||[]).map(e=>e.node).filter(n=>n.coverImage?.url&&n.url.startsWith(publication+'/')&&!featured.some(c=>c.href===n.url))
    if(newer.length)set([...featured,...newer.map(n=>({label:n.title,caption:n.readTimeInMinutes+' min read',href:n.url,image:n.coverImage.url}))])
   }).catch(()=>{})
  return ()=>controller.abort()
 },[])
 return <section id="blog" className="journal">
 <div className="wrap"><small>CodeWithFaisal</small><h2>From my blog<span>.</span></h2></div>
 <PrismCarousel cards={cards}/>
 <a className="hashLink" href={publication} target="_blank" rel="noreferrer"><SiHashnode/>More on Hashnode</a>
 {isOwner&&<div><a className="hashLink" href="https://hashnode.com/dashboard" target="_blank" rel="noreferrer">Open Hashnode dashboard</a></div>}
 </section>
}
