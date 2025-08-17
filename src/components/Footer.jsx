import React from 'react'
export default function Footer(){
  const [dark,setDark]=React.useState(true)
  function toggle(){
    const n=!dark; setDark(n)
    document.documentElement.style.setProperty('--bg', n?'#0b1220':'#f6fbff')
    document.documentElement.style.setProperty('--panel', n?'#0f1830':'#ffffff')
    document.documentElement.style.setProperty('--text', n?'#e9f1ff':'#0b1730')
    document.documentElement.style.setProperty('--muted', n?'#a8b7d5':'#4b5a75')
  }
  return (
    <footer>
      <div className="foot container">
        <small className="muted">Material educativo. Não substitui avaliação, diagnóstico ou tratamento profissional.</small>
        <div className="toggle" onClick={toggle}>🌓 Modo</div>
      </div>
    </footer>
  )
}
