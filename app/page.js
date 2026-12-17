'use client'
import ThemeToggle from './ThemeToggle'
import PlayLink from './PlayLink'
import {sitePath} from './path'

import {useRef,useEffect} from 'react'
import {beats,duration} from './story'

const career=[
  ['Oct 2024 – Present','BigTapp Analytics','UX Developer','I lead design for Runtiva across mobile, web and internal dashboards. I work with product and engineering teams to build reusable components for different sports and contest formats.'],
  ['Mar – Sep 2024','Nexa Design','UX Strategist','I designed customer management, learning and HR tools. I also mentored over 80 UI/UX students and reviewed more than 50 student projects.'],
  ['Nov 2022 – Mar 2024','ERP Tohama','UX Designer','As the sole designer on multiple projects for a team in Japan, I mapped enterprise workflows, prototyped screens and worked with developers through delivery.'],
  ['Jun 2021 – Oct 2022','Zero Loss','UI/UX Designer','I organized educational content about nature and sustainability so learners could navigate topics more easily.']
]
const behance='https://www.behance.net/saikrishnapurandhar'
const linkedin='https://www.linkedin.com/in/sai-krishna-purandhar/'
const projects=[
  ['MyInternship','Internship search and application tracking','internship','#d7eafa'],
  ['MyResource','Recruitment tools for employers in Kenya','resource','#f8dbc0'],
  ['MyUniversity','University career services and alumni engagement','university','#e5def5'],
  ['Young Brain','Campus life and career opportunities for students','youngbrain','#d7dfef'],
]
const links=[
  "https://myinternship.jp/en",
  "https://myresource.co.ke/",
  "https://myuniversity.co.ke/",
  "https://youngbrain.co.ke/",
  "https://midcareer.jp/",
  "https://runtiva.com/"
]
const gallerySlugs=['myinternship','myresource','myuniversity','young-brain']
function CaseLink({slug,name}){
  return <a className="caseLink" aria-label={'Case study for '+name} href={sitePath('/case-study/'+slug+'/')}>Case study &#8594;</a>
}
export default function Home(){
  const holder=useRef(null)
  useEffect(()=>{
    const controller=new AbortController()
    import('./film').then(m=>m.mount(holder.current,controller.signal)).catch(console.error)
    return ()=>controller.abort()
  },[])
  return <main>
    <section id="top" ref={holder} style={{height:(1+duration)*100+'svh'}}>
      <div className="screen">
        <canvas id="stage" aria-label="Flux, a continuous blue enamel ribbon on travertine"/>
        <header>
          <a className="brand" href="#top"><img className="mark" src={sitePath('/monogram.svg')} alt="Sai Krishna Purandhar" width="320" height="210"/><img className="mark inverse" src={sitePath('/monogram-dark.svg')} alt="Sai Krishna Purandhar" width="320" height="210"/></a>
          <nav><a href="#work">Work</a><a href={sitePath('/resume/')}>Resume</a><a href="#about">About</a><a href={behance}>Behance ↗</a><a href={linkedin}>LinkedIn ↗</a><a className="git" href="#contact">Get in touch ↓</a><ThemeToggle/></nav>
        </header>
        {beats.map(({lines,side,label},i)=><div className={'copy '+side} key={label}>
          <div className="meta"><b/> {label}</div>
          <h1>{lines[0]}<br/>{lines[1]}<em>.</em></h1>
          {i===0&&<p className="heroIntro">I evolve where design meets technology.<br/>I design products, explore technology, build ideas, and research how people interact with a Digital Product.</p>}
        </div>)}
        <div className="rail">
          <a href="#work"><span>↓</span> Explore work</a>
          <div className="meter"><strong id="count">01</strong><div><i/></div>04</div>
          <small>Hyderabad &nbsp; / &nbsp; India</small>
        </div>
      </div>
    </section>
    <section id="skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Skils</h2>
      <ul className="skillList">
        <li className="tiltLeft" style={{'--x':'0%','--w':'14%','--y':'2.3cqw'}}>Figma</li>
        <li className="solid" style={{'--x':'14%','--w':'21%'}}>User Research</li>
        <li style={{'--x':'35.6%','--w':'19%'}}>Wireframing</li>
        <li className="mono" style={{'--x':'55.2%','--w':'15.5%'}}>Prototyping</li>
        <li style={{'--x':'71.3%','--w':'13%','--size':'2cqw'}}>User Flows</li>
        <li className="tiltRight" style={{'--x':'83%','--w':'17%','--y':'-4.2cqw','--size':'2.1cqw'}}>Collaboration</li>
        <li style={{'--x':'9.5%','--w':'5.7%','--y':'6.3cqw','--size':'.9cqw'}}>A/B Tests</li>
        <li className="serif" style={{'--x':'15.8%','--w':'23%','--y':'6.3cqw'}}>Information Architecture</li>
        <li className="solid" style={{'--x':'39.4%','--w':'21%','--y':'6.3cqw'}}>Design Systems</li>
        <li style={{'--x':'61%','--w':'23%','--y':'6.3cqw'}}>Interaction Design</li>
        <li style={{'--x':'3%','--w':'16%','--y':'12.6cqw'}}>Vibe Coding</li>
        <li className="solid" style={{'--x':'19.6%','--w':'18%','--y':'12.6cqw'}}>Claude Code</li>
        <li className="mono" style={{'--x':'38.2%','--w':'19%','--y':'12.6cqw'}}>Claude Terminal</li>
        <li style={{'--x':'57.8%','--w':'27%','--y':'12.6cqw','--size':'2.15cqw'}}>Figma MCP Integration</li>
        <li className="serif" style={{'--x':'85.4%','--w':'11%','--y':'13.4cqw'}}>GitLab</li>
        <li className="amp" aria-hidden="true" style={{'--x':'85%','--w':'8.4%','--y':'4.4cqw'}}>&amp;</li>
      </ul>
    </section>
    <section id="work">
      <div className="meta"><b/> Mobile app &amp; web design</div>
      <h2>Selected work<em>.</em></h2>
      <article className="feature">
        <div className="shots">{['Contest selection','Private league chat','Inviting friends to a pool','Survivor pool standings'].map((alt,i)=><img key={alt} src={sitePath('/projects/')+'runtiva-'+i+'.jpg'} alt={alt} width="600" height="1300" loading="lazy"/>)}</div>
        <div className="featureCopy">
          <div><div className="meta"><b/> BigTapp Analytics · Fantasy sports</div><h3>Runtiva</h3>
          <div className="actions"><CaseLink slug="runtiva" name="Runtiva"/><a href={links[5]}>Live website ↗</a><PlayLink slug="runtiva"/></div></div>
          <div><p>I led UI/UX design for Runtiva’s US fantasy sports platform, from picking a contest and building a team to following live rankings.</p>
          <p>I also designed account verification, deposits and withdrawals, including the screens that explain when a transaction is pending or needs another step.</p></div>
        </div>
      </article>
      <div className="projects">{projects.map(([name,description,preview,color],i)=>
        <article key={name}>
          <a href={links[i]} target="_blank" rel="noopener noreferrer">
            <div className="preview" style={{background:color,'--tint':color}}>
              <img loading="lazy" width="1360" height="850" src={sitePath('/projects/')+''+preview+'.jpg'} alt={name+' website'}/>
            </div>
            <h3>{name}<span aria-hidden="true">↗</span></h3>
          </a>
          <p>{description}</p>
          <div className="actions"><CaseLink slug={gallerySlugs[i]} name={name}/><PlayLink slug={gallerySlugs[i]}/></div>

        </article>)}</div>
      <div className="archive" id="more-projects"><h3>More projects</h3>
        <a href={links[4]}>MidCareer <span>Mobile app &amp; web design &#8599;</span></a>
        <div>PepsiCo <span>Dashboard design</span></div>
        <div>Nagarjuna Steels <span>Customer relationship management</span></div>
        <div>Fanversa <span>Fantasy team selection</span></div>
        <div>Freelancer finance app <span>Internshala &middot; UI/UX coursework</span></div>
        <div>Student accommodation <span>Internshala &middot; Web coursework</span></div>
        <a href={linkedin}>LinkedIn <span>Project history ↗</span></a>
      </div>
    </section>
    <section id="about"><h2>About<em>.</em></h2><div>
      <p>I’m Sai Krishna Purandhar Penugonda, a product designer based in Hyderabad. Since 2021, I’ve designed mobile apps and websites for students, recruiters, sports fans and enterprise teams.</p>
      <p className="bio">I start by mapping the decisions people need to make. Then I test wireframes and prototypes, build reusable components in Figma and work with developers to bring the design to life.</p>
      <p className="bio">I studied computer science at Sri Sarathi Institute of Engineering and Technology and trained in UI/UX design at DesignBoat in Bengaluru.</p>
      <div className="actions"><a href={behance}>Behance ↗</a><a href={linkedin}>LinkedIn ↗</a></div>
    </div></section>
    <section id="experience"><h2>Experience<em>.</em></h2>
      {career.map(([date,company,role,summary])=><div className="position" key={company}>
        <time>{date}</time><div><h3>{company}</h3>{role}</div><p>{summary}</p>
      </div>)}
    </section>
    <section id="contact"><div className="meta"><b/> Contact</div><h2>Let’s talk<em>.</em></h2>
      <a href="mailto:saikrishnapurandhar@gmail.com">saikrishnapurandhar@gmail.com ↗</a></section>
    <footer>© 2026 Sai Krishna Purandhar<a href="#top">Back to top ↑</a></footer>
  </main>
}

