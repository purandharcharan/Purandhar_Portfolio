import '@fontsource-variable/manrope'
import './site.css'
export const metadata={title:'Sai Krishna Purandhar — Product Designer',description:'Mobile app and web design by Sai Krishna Purandhar Penugonda across education, recruitment and fantasy sports.'}
export default function Layout({children}){return <html lang="en" data-theme="dark" suppressHydrationWarning>
  <head><script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('portfolio-theme')==='light')document.documentElement.dataset.theme='light'}catch{}"}}/></head><body suppressHydrationWarning>{children}</body></html>}


