const listings={
  myinternship:'com.erptohama.internship.jp&hl=en',
  myresource:'com.erptohama.myresource.ke',
  'young-brain':'com.erptohama.youngbrain.ke',
  runtiva:'com.runtivainc.runtiva'
}
export default function PlayLink({slug}){
  if(!listings[slug])return null
  return <a href={'https://play.google.com/store/apps/details?id='+listings[slug]} target="_blank" rel="noopener noreferrer">Google Play ↗</a>
}
