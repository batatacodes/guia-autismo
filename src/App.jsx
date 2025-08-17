import React, { Fragment } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Section from './components/Section'
import Hero from './pages/Inicio'
import Conceitos from './pages/Conceitos'
import Diagnostico from './pages/Diagnostico'
import Intervencoes from './pages/Intervencoes'
import Educacao from './pages/Educacao'
import VidaAdulta from './pages/VidaAdulta'
import Direitos from './pages/Direitos'
import Mitos from './pages/Mitos'
import Recursos from './pages/Recursos'
import Glossario from './pages/Glossario'

export default function App(){
  const [hash, setHash] = React.useState(window.location.hash || '#inicio')
  React.useEffect(()=>{
    const onHash=()=>setHash(window.location.hash || '#inicio')
    window.addEventListener('hashchange', onHash)
    if(!window.location.hash) window.location.hash = '#inicio'
    return ()=> window.removeEventListener('hashchange', onHash)
  },[])

  return (
    <Fragment>
      <Navbar go={(h)=>window.location.hash=h}/>
      <Section id="inicio" active={hash==='#inicio'}><Hero/></Section>
      <Section id="conceitos" active={hash==='#conceitos'}><Conceitos/></Section>
      <Section id="diagnostico" active={hash==='#diagnostico'}><Diagnostico/></Section>
      <Section id="intervencoes" active={hash==='#intervencoes'}><Intervencoes/></Section>
      <Section id="educacao" active={hash==='#educacao'}><Educacao/></Section>
      <Section id="vida-adulta" active={hash==='#vida-adulta'}><VidaAdulta/></Section>
      <Section id="direitos" active={hash==='#direitos'}><Direitos/></Section>
      <Section id="mitos" active={hash==='#mitos'}><Mitos/></Section>
      <Section id="recursos" active={hash==='#recursos'}><Recursos/></Section>
      <Section id="glossario" active={hash==='#glossario'}><Glossario/></Section>
      <Footer/>
    </Fragment>
  )
}
