import ThemeToggle from './ThemeToggle'
import {sitePath} from './path'

export const behance='https://www.behance.net/saikrishnapurandhar'
export const linkedin='https://www.linkedin.com/in/sai-krishna-purandhar/'

export default function PortfolioHeader({about=false}){
  const home=about ? sitePath('/') : ''
  return (
    <header className="homeBar">
      <a className="brand" href={home+"#top"}><img className="mark" src={sitePath('/monogram.svg')} alt="Sai Krishna Purandhar" width="320" height="210"/><img className="mark inverse" src={sitePath('/monogram-dark.svg')} alt="Sai Krishna Purandhar" width="320" height="210"/></a>
      <nav>
        <a href={home+"#work"}>Work</a>
        <a href={sitePath('/resume/')}>Resume</a>
        <a href={sitePath("/about/")} aria-current={about ? "page" : undefined}>About</a>
        <a href={behance}>Behance ↗</a>
        <a href={linkedin}>LinkedIn ↗</a>
        <a className="git" href="#contact">Get in touch ↓</a>
        <ThemeToggle/>
      </nav>
    </header>
  )
}

export function PortfolioFooter(){
  return <>
    <section id="contact"><div className="meta"><b/> Contact</div><h2>Let’s talk<em>.</em></h2>
      <a href="mailto:saikrishnapurandhar@gmail.com">saikrishnapurandhar@gmail.com ↗</a></section>
    <footer>© 2026 Sai Krishna Purandhar<a href="#top">Back to top ↑</a></footer>
  </>
}
