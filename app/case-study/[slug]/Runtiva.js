import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {sitePath} from '../../path'
import './runtiva.css'

// The reviewed HTML fragment is bundled at build time. Only local asset URLs need the Pages prefix.
const markup=readFileSync(join(process.cwd(),'app/case-study/[slug]/runtiva.html'),'utf8')
  .replaceAll('src="/projects/', 'src="'+sitePath('/projects/'))

export default function Runtiva(){
  return <>
    <article className="runtivaCase" dangerouslySetInnerHTML={{__html:markup}}/>
  </>
}
