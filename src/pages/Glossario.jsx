import React from 'react'

export default function Glossario(){
  return (
    <div className="container">
      <h2>Glossário e Perguntas Frequentes</h2>
      <div className="card">
        <h3>Termos</h3>
        <ul>
          <li><strong>TEA</strong>: Transtorno do Espectro Autista.</li>
          <li><strong>Neurodiversidade</strong>: reconhecimento das variações neurológicas humanas.</li>
          <li><strong>CAA/AAC</strong>: Comunicação Aumentativa e Alternativa.</li>
          <li><strong>Estereotipias</strong>: movimentos repetitivos que podem ter função regulatória.</li>
          <li><strong>Masking</strong>: camuflagem de traços autistas para se adaptar socialmente, muitas vezes exaustiva.</li>
          <li><strong>Funções executivas</strong>: planejamento, organização, flexibilidade, controle inibitório.</li>
          <li><strong>Meltdown/Shutdown</strong>: respostas intensas a sobrecarga; pedem suporte, não punição.</li>
          <li><strong>UDL</strong>: Universal Design for Learning — desenho universal para aprendizagem.</li>
        </ul>
      </div>
      <div className="card">
        <h3>FAQ</h3>
        <p><strong>O diagnóstico muda quem a pessoa é?</strong><br/>Não. Ele ajuda a compreender necessidades e a orientar apoios e direitos.</p>
        <p><strong>Qual abordagem é “a melhor”?</strong><br/>Aquela que respeita a pessoa, tem metas funcionais e evidências, e é periodicamente revisada.</p>
        <p><strong>Como apoiar na escola?</strong><br/>Com previsibilidade, comunicação clara, rotinas visuais, ajustes sensoriais e parceria com a família.</p>
      </div>
    </div>
  )
}
