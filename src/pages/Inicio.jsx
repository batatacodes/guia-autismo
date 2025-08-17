import React from 'react'
import Hero3D from '../components/Hero3D'

function SearchBox(){
  const [term,setTerm]=React.useState('')
  const [hits,setHits]=React.useState([])
  React.useEffect(()=>{
    if(!term.trim()){ setHits([]); return }
    const pages=[...document.querySelectorAll('.page')]
    const index=pages.map(p=>({hash:'#'+p.id, text:(p.textContent||'').toLowerCase()}))
    const t=term.toLowerCase()
    const res=index.filter(i=>i.text.includes(t)).slice(0,8)
    setHits(res)
  },[term])
  return (
    <div className="search" role="search" style={{marginTop:12}}>
      <input value={term} onChange={e=>setTerm(e.target.value)} placeholder="Pesquisar no guia..." />
      <span className="chip">Ctrl/Cmd + K</span>
      <div aria-live="polite" style={{width:'100%'}}>
        {hits.map(h=>(<a key={h.hash} className="result" href={h.hash}>Ir para: {h.hash.replace('#','')}</a>))}
      </div>
    </div>
  )
}

export default function Inicio(){
  return (
    <div>
      <div className="hero">
        <Hero3D/>
        <div className="overlay container">
          <h1><span>Documentação Completa sobre o Autismo (TEA)</span></h1>
          <p className="lead">Informação aprofundada e acessível para famílias, pessoas autistas, educadores e profissionais. Este material é educativo e não substitui avaliação clínica.</p>
          <div className="tools">
            <span className="chip">React</span>
            <span className="chip">Three.js</span>
            <span className="chip">Acessível</span>
          </div>
          <SearchBox/>
        </div>
      </div>
      <div className="container">
        <div className="grid cols-3">
          <div className="card"><h3>Para quem é?</h3><p>Para quem busca compreensão respeitosa e estratégias práticas sobre o TEA.</p></div>
          <div className="card"><h3>Como usar</h3><p>Navegue pelas seções ou use a busca para encontrar tópicos específicos.</p></div>
          <div className="card"><h3>Princípios</h3><p>Respeito, neurodiversidade, linguagem clara e foco em qualidade de vida.</p></div>
        </div>
      </div>
    </div>
  )
}
