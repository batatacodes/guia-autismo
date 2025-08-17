import React from 'react'

export default function Diagnostico(){
  return (
    <div className="container">
      <h2>Diagnóstico do TEA</h2>
      <p className="lead">
        O diagnóstico é clínico e considera entrevistas, histórico de desenvolvimento e observação do comportamento.
        Idealmente, é realizado por equipe multiprofissional com experiência em neurodesenvolvimento.
      </p>
      <div className='card'><h3>Sinais de atenção por faixa etária</h3><div><ul><li><strong>Primeira infância:</strong> diferenças no contato visual, resposta ao nome, compartilhamento de interesses, linguagem ou brincadeiras simbólicas.</li><li><strong>Idade escolar:</strong> dificuldades de interação em grupo, rigidez a mudanças, interesses intensos, sensibilidades sensoriais.</li><li><strong>Adolescência e vida adulta:</strong> exaustão social, ansiedade em ambientes imprevisíveis, camuflagem social (masking) e desafios com funções executivas.</li></ul></div></div>
      <div className='card'><h3>Processo avaliativo</h3><div><ol><li>Entrevista clínica e coleta de histórico (pré-natal, marcos do desenvolvimento, funcionamento atual).</li><li>Observação direta em diferentes contextos quando possível.</li><li>Uso de instrumentos padronizados por profissionais treinados como parte do conjunto de evidências.</li><li>Integração dos achados e devolutiva clara, com orientações e plano inicial de apoios.</li></ol></div></div>
      <div className='card'><h3>Critérios diagnósticos gerais</h3><div><p>Os critérios atuais descrevem dois domínios principais: (1) comunicação/ interação social e (2) padrões restritos e repetitivos de comportamento, interesses ou atividades. A intensidade e a combinação variam entre indivíduos, por isso fala-se em espectro.</p></div></div>
      <div className='card'><h3>Diagnóstico diferencial e condições associadas</h3><div><p>É importante considerar outras condições que podem coexistir (como TDAH, ansiedade, transtornos de linguagem) e contextos culturais. O diagnóstico deve resultar em um plano de suportes e não se limitar a um rótulo.</p></div></div>
      <div className='card'><h3>Pós-diagnóstico</h3><div><p>O diagnóstico pode trazer alívio e direcionamento. Recomenda-se oferta de informações claras, acolhimento à família, respeito às preferências da pessoa e encaminhamentos para serviços e adaptações úteis.</p></div></div>
    </div>
  )
}
