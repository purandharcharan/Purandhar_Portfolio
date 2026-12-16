'use client'
import {useEffect,useState} from 'react'

export default function ThemeToggle(){
  const [light,setLight]=useState(false)
  useEffect(()=>{
    const sync=()=>setLight(document.documentElement.dataset.theme==='light')
    sync()
    window.addEventListener('pageshow',sync)
    return ()=>window.removeEventListener('pageshow',sync)
  },[])
  function toggle(){
    const theme=document.documentElement.dataset.theme==='light'?'dark':'light'
    document.documentElement.dataset.theme=theme
    setLight(theme==='light')
    try{localStorage.setItem('portfolio-theme',theme)}catch{}
    window.dispatchEvent(new Event('portfolio-theme'))
  }
  const label='Switch to '+(light?'dark':'light')+' mode'
  return <button type="button" className="themeToggle" onClick={toggle} aria-label={label} title={label}>
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <g className="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
      <path className="moon" d="M20.8 14.2A9 9 0 0 1 9.8 3.2a9 9 0 1 0 11 11Z"/>
    </svg>
  </button>
}
