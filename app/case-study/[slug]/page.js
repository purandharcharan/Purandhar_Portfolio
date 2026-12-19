import Runtiva from './Runtiva'
import ThemeToggle from '../../ThemeToggle'
import PlayLink from '../../PlayLink'
import {notFound} from 'next/navigation'
import {studies as drafts,references} from '../../studies'
import {sitePath} from '../../path'
import './study.css'

const studies=drafts.filter(project=>project.image)
export const dynamicParams=false
export function generateStaticParams(){return studies.map(({slug})=>({slug}))}
export async function generateMetadata({params}){
  const {slug}=await params
  if(slug==='runtiva')return {
    title:'Runtiva — Case study',
    description:'How I took Runtiva from an India-first cricket app to a US multi-sport fantasy platform.'
  }
  const project=studies.find(p=>p.slug===slug)
  return {title:project?.name+' — Case study | Sai Krishna Purandhar', description:project?.intro}
}
const headings=["Stories worth telling about","My design approach","Challenges","Design process","User research results and findings","Insights","Design goal","Process","Competitor analysis","Bucketing user journey","Definition of features","User flow","Usability study","Low fidelity","Rejected design","Selected design","Final version of fidelity design","Impact created"]
function Visual({p,final=false}){
  if(p.image)return <figure className="productShot"><img src={sitePath('/projects/'+p.image+'.jpg')} alt={p.name+' public website'}/></figure>
  if(final)return <p>The flow above is illustrative. Original high-fidelity screens are not included.</p>
  return <figure className="concept"><figcaption>Illustrative layout · {p.feature}</figcaption>
    <div className="mock"><strong>{p.name}</strong><div><span>{p.flow[0]}</span><span>{p.flow[1]}</span></div>
    {p.slug==='pepsico'?<div className="bars" aria-label="Illustrative chart without company data">{[30,47,42,69,60,88,73,95].map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div>:<div className="mockBody"><strong>{p.feature}</strong><p>{p.priority}</p></div>}
    <span>{p.flow.at(-1)} →</span></div></figure>
}
export default async function Study({params}){
 const {slug}=await params
 const index=studies.findIndex(s=>s.slug===slug)
 if(index<0)notFound()
 const p=studies[index],next=studies[(index+1)%studies.length]
 const [benchmark,source,comparison]=references[p.ref]
 const home=sitePath('/'),num=n=>String(n).padStart(2,'0')
 const content=slug==='runtiva'?null:[
 p.context,
 p.insight+' The key decision is where to introduce '+p.feature.toLowerCase()+'.',
 p.challenge,p.process,
 <><strong>{p.image?'Public product review':'Research question'}</strong><p>{p.evidence}</p><small>Interview and test results are not reported.</small></>,
 <><strong>Working hypothesis</strong><p>{p.priority}</p></>,
 <>A person should be able to {p.flow.at(-1).toLowerCase()} without losing context. The proposed measure is {p.measure}.</>,
 <><strong>Design decision to test</strong><p>{p.direction}</p><p>{p.recovery}</p></>,
 <table><tbody><tr><th><a href={source}>{benchmark} ↗</a></th><td>{comparison}</td></tr><tr><th>{p.name} proposal</th><td>{p.priority}</td></tr></tbody></table>,
 <ol className="journey">{p.flow.map((step,i)=><li key={step}><small>{num(i+1)}</small>{step}</li>)}</ol>,
 <><strong>Proposed priority · {p.feature}</strong><p>{p.priority}</p></>,
 <><p>Proposed path</p><b>{p.flow.join(' → ')}</b><p>{p.recovery}</p></>,
 <><strong>Proposed usability task</strong><blockquote>{p.test}</blockquote><p>Observe where the participant hesitates and whether they can explain their final choice without prompting.</p></>,
 <div className="wire"><small>Proposed wireframe</small><h4>{p.feature}</h4><div>{p.flow[0]}</div><div>{p.flow[1]}</div><strong>{p.flow.at(-1)} →</strong></div>,
 <><strong>Alternative for comparison</strong><p>{p.alternative}. This is a hypothetical comparison, not a documented rejection.</p></>,
 <><strong>Proposed direction</strong><p>{p.direction}</p></>,
 p.image?<><p>{p.evidence}</p><Visual p={p} final/></>:<Visual p={p} final/>,
 <><p>{p.image?'The public website is available to explore.':p.role.includes('coursework')?'This was an Internshala course project.':'The documented scope covers '+p.role.toLowerCase()+'.'}</p><p>Next measure: {p.measure}. No measured change is claimed.</p></>
 ]
 return <main className="study" style={{'--accent':p.color}}>
  <nav className="studyNav"><a href={home+'#work'}>← Work</a><a href={sitePath('/resume/')}>Resume</a><a href={home+'#contact'}>Contact ↗</a><ThemeToggle/></nav>
  {slug==='runtiva'?<div className="studyIntro" id="top">
    <div className="meta"><b/> Case study 01 · ✦ 6 min read</div>
    <h1>Took Runtiva from an India-first cricket app to a <em>US multi-sport</em> fantasy platform</h1>
    <p>Mobile · iOS + Android · US market · 0 → 1</p>
    <PlayLink slug={slug}/>
  </div>:<div className="studyIntro"><div className="meta"><b/> Case study {num(index+1)}</div><h1>{p.title}</h1><p>{p.intro}</p><PlayLink slug={p.slug}/></div>}
  <div className="ticker" aria-hidden="true">
   {[0,1].map(copy=><div className="tickerGroup" key={copy}>
    {[0,1,2].map(i=><span key={i}>{p.name} <em>✳</em></span>)}
   </div>)}
  </div>
  {slug==='runtiva'?<Runtiva/>:<>
  <Visual p={p}/>
  <nav className="chapters">{p.url&&<a href={p.url}>Website ↗</a>}<a href="#s1">Intro</a><a href="#s5">Research</a><a href="#s9">Define</a><a href="#s14">Design</a><a href="#s18">Impact</a></nav>
  <div className="studyBody">
   <div className="facts"><div><small>Scope</small>{p.role}</div><div><small>Project context</small>{p.date}</div><div><small>Team</small>{p.role.includes('coursework')?'Internshala coursework':'Team details not listed'}</div></div>
   {headings.map((heading,i)=><section id={'s'+(i+1)} key={heading}>
    <h2><small>{num(i+1)}</small>{heading}</h2><div>{typeof content[i]==='string'?<p>{content[i]}</p>:content[i]}</div>
   </section>)}
   <details><summary>Resume bullets</summary><ul><li>{p.slug==='pepsico'?'Worked on dashboard design for PepsiCo.':p.role.startsWith('Mobile')?'Worked on mobile app and website design for '+p.name+'.':p.role.includes('coursework')?'Completed the '+p.name.toLowerCase()+' project as part of Internshala coursework.':p.name+' — '+p.role+'.'}</li></ul>
    <p>Further evidence: {p.image?'task observations and before-and-after metrics':'approved project screens and validation notes'}.</p>
   </details>
  </div>
  </>}
  <div className="studyBody">
   <footer><a href={home+'#work'}>All projects</a><a href={sitePath('/case-study/'+next.slug+'/')}>Next · {next.name} →</a></footer>
  </div>
 </main>
}
