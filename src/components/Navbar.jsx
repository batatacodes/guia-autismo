import React from 'react'

export default function Navbar({go}){
  const items=[
    ['#inicio','Início'],
    ['#conceitos','O que é'],
    ['#diagnostico','Diagnóstico'],
    ['#intervencoes','Intervenções'],
    ['#educacao','Educação'],
    ['#vida-adulta','Vida Adulta'],
    ['#direitos','Direitos'],
    ['#mitos','Mitos'],
    ['#recursos','Recursos'],
    ['#glossario','Glossário']
  ]
  return (
    <nav>
      <div className="nav-inner container">
        <div className="brand" role="link" tabIndex={0} onClick={()=>go('#inicio')} onKeyDown={e=>e.key==='Enter'&&go('#inicio')}>
          <span className="dot" aria-hidden="true"></span>
          <span>Guia do Autismo</span>
        </div>
        <ul>
          {items.map(([h,l])=> <li key={h}><a className="btn" href={h}>{l}</a></li>)}
        </ul>
      </div>
    </nav>
  )
}
