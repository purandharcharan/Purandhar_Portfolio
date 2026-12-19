import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {sitePath} from '../../path'
import './detailed-study.css'

// Only reviewed, local fragments are loaded during static generation.
export const detailedStudies = {
  runtiva: {
    file:'runtiva.html',
    headline:<>Took Runtiva from an India-first cricket app to a <em>US multi-sport</em> fantasy platform</>,
    tags:'Mobile · iOS + Android · US market · 0 → 1',
    description:'How I took Runtiva from an India-first cricket app to a US multi-sport fantasy platform.'
  },
  myinternship: {
    file:'myinternship.html',
    headline:<>Designed MyInternship, one app for <em>finding, landing and doing</em> an internship in Japan</>,
    tags:'Mobile + Web · iOS + Android · Japan · 0 → 1 · Career tech',
    description:'How I designed MyInternship, an internship app for students in Japan, from search to timesheet.'
  },
  myresource: {
    file:'myresource.html',
    headline:<>Designed MyResource, the app companies use to <em>hire students and run internships</em></>,
    tags:'Mobile + Web · iOS + Android · B2B · Recruitment · 0 → 1',
    description:'How I designed MyResource, the recruitment app companies use to hire students and run internships.'
  },
  'young-brain': {
    file:'young-brain.html',
    headline:<>Designed YoungBrain, taking Kenyan students <em>from campus seminars to a first job offer</em></>,
    tags:'Mobile + Web · iOS + Android · Kenya · 0 → 1 · Career tech',
    description:'How I designed YoungBrain, the app that takes Kenyan students from campus seminars to their first job offer.'
  }
}

export default function DetailedStudy({slug}){
  const markup=readFileSync(join(process.cwd(),'app/case-study/[slug]',detailedStudies[slug].file),'utf8')
    .replaceAll('src="/projects/', 'src="'+sitePath('/projects/'))
  return <article className="detailedCase" dangerouslySetInnerHTML={{__html:markup}}/>
}
