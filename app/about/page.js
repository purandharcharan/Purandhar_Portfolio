import PortfolioHeader, {PortfolioFooter, behance, linkedin} from '../PortfolioHeader'
import {sitePath} from '../path'

export const metadata={title:'About — Sai Krishna Purandhar'}

const career=[
  ['Oct 2024 – Present','BigTapp Analytics','UX Developer','I lead design for Runtiva across mobile, web and internal dashboards. I work with product and engineering teams to build reusable components for different sports and contest formats.'],
  ['Mar – Sep 2024','Nexa Design','UX Strategist','I designed customer management, learning and HR tools. I also mentored over 80 UI/UX students and reviewed more than 50 student projects.'],
  ['Nov 2022 – Mar 2024','ERP Tohama','UX Designer','As the sole designer on multiple projects for a team in Japan, I mapped enterprise workflows, prototyped screens and worked with developers through delivery.'],
  ['Jun 2021 – Oct 2022','Zero Loss','UI/UX Designer','I organized educational content about nature and sustainability so learners could navigate topics more easily.']
]

export default function About(){
  return <main className="aboutPage" id="top">
    <PortfolioHeader about/>
    <section id="about" aria-label="About me">
      <div className="profileIntro">
        <img src={sitePath('/purandhar.png')} alt="Sai Krishna Purandhar Penugonda" width="1024" height="1536"/>
        <div>
          <div className="meta"><b/> About me · Hyderabad, India</div>
          <h1>Product designer,<br/>UX developer<br/>and <em>mentor.</em></h1>
          <p>I’m <strong>Sai Krishna Purandhar Penugonda.</strong> I’ve designed mobile apps, websites and web apps, and I’ve mentored students in UI/UX design.</p>
          <p>At <strong>BigTapp Analytics</strong>, I lead design for Runtiva. I work on everything from how fans pick their first team to how they follow live rankings.</p>
        </div>
      </div>
      <div className="profileDetails">
        <div>
          <h3>Skills &amp; interests</h3>
          <p>I start with research to understand where people get stuck. I talk to users, map their journeys, and look for the moments where they hesitate or give up, because those moments usually point to the real problem. From there, I turn what I've learned into clear flows and quick wireframes, then test them early with real people. A rough prototype that teaches me something is worth more than a polished one that doesn't.</p>
          <p>Once the direction is clear, I move into UI, using typography, color and spacing to guide attention and building reusable components in Figma so the design stays consistent as the product grows. Over 5.6 years, I've learned that the work doesn't end at handoff, so I work closely with developers and teammates to make sure what ships matches the intent, and I welcome feedback at every stage. I also enjoy mentoring other designers, helping them explain their decisions and refine their work.</p>
        </div>
        <div id="experience">
          <h3>Experience</h3>
          {career.map(([date,company,role,summary])=><details key={company}>
            <summary><strong>{company}</strong>{role}<span>{date}</span></summary>
            <p>{summary}</p>
          </details>)}
        </div>
        <div>
          <h3>Education</h3>
          <p><strong>DesignBoat</strong>UI/UX Design · Bengaluru</p>
          <p><strong>Sri Sarathi Institute of Engineering and Technology</strong>Computer Science</p>
          <a className="profileResume" href={sitePath('/resume/')}>View résumé ↗</a>
          <h3>Connect</h3>
          <div className="actions"><a href={behance}>Behance ↗</a><a href={linkedin}>LinkedIn ↗</a></div>
        </div>
      </div>
    </section>
    <PortfolioFooter/>
  </main>
}
