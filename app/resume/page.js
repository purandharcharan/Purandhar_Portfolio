import ThemeToggle from '../ThemeToggle'
import {sitePath} from '../path'
export const metadata={title:'Résumé — Sai Krishna Purandhar'}
export default function Resume(){
  return <main className="resume">
    <nav aria-label="Résumé controls">
      <a href={sitePath('/')}>← Portfolio</a>
      <a href={sitePath('/resume.pdf')} target="_blank" rel="noopener noreferrer">Open PDF ↗</a>
      <a className="download" href={sitePath('/resume.pdf')} download="Sai-Krishna-Purandhar-Product-Designer-Resume.pdf">Download PDF ↓</a>
      <ThemeToggle/>
    </nav>
    <a href={sitePath('/resume.pdf')} target="_blank" rel="noopener noreferrer">
      <img src={sitePath('/resume.webp')} alt="Sai Krishna Purandhar Penugonda’s product design résumé. Open the original PDF to read or select text." width="2160" height="2987"/>
    </a>
  </main>
}
