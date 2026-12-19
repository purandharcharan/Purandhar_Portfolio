'use client'
import PortfolioHeader, {PortfolioFooter, behance, linkedin} from './PortfolioHeader'
import PlayLink from './PlayLink'
import {sitePath} from './path'

import {useRef,useEffect} from 'react'
import {beats,duration} from './story'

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
    <PortfolioHeader/>
    <section id="top" ref={holder} style={{height:(1+duration)*100+'svh'}}>
      <div className="screen">
        <canvas id="stage" aria-label="Flux, a continuous blue enamel ribbon on travertine"/>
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
        <a href={sitePath('/case-study/runtiva/')}>
          <img className="runtivaCover" loading="lazy" src={sitePath('/projects/runtiva/cover.png')} alt="Runtiva — One app. Every format. One wallet. Lineup builder, home and Survivor Classic on mobile." width="1920" height="1080"/>
        </a>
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
    <section id="about" className="aboutSummary">
      <h2>About<em>.</em></h2>
      <div>
        <p>I’m Sai Krishna Purandhar Penugonda, a product designer based in Hyderabad. Since 2021, I’ve designed mobile apps, websites and web apps. I also mentor students in UI/UX design.</p>
        <p className="bio">I studied computer science at Sri Sarathi Institute of Engineering and Technology and got trained in UI/UX design at DesignBoat in Bengaluru.</p>
        <div className="actions"><a href={sitePath('/about/')}>More about me →</a><a href={behance}>Behance ↗</a><a href={linkedin}>LinkedIn ↗</a></div>
      </div>
    </section>
    <PortfolioFooter/>
  </main>
}

