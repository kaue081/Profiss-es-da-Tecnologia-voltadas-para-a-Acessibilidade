import React from 'react';

export default function HeroSectionFixed() {
  return (
    <div className="w-full bg-slate-50/30 min-h-screen">
      
      {/* 1. SEÇÃO HERO (Abertura com imagem fixa) */}
      <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        
        {/* Imagem de Fundo com Efeito Fixo (Parallax) */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('https://cdn.bb.com.br/blog/wp-content/uploads/2025/10/mulher-pcd.jpg')` }}
        />

        {/* Camada de Overlay escuro para dar contraste aos textos do Hero */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Conteúdo Centralizado do Hero */}
        <div className="relative z-10 text-center text-white px-4 max-w-3xl flex flex-col items-center">
          <span className="  font-bold uppercase tracking-widest text-white   pink-500/10 px-3 py-1 rounded-full mb-4 inline-block backdrop-blur-sm 5xl">
            Destaque
          </span>
          <h1 className="text-5xl  font-extrabold tracking-tight mb-6 bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">
            Inclusão e Acessibilidade
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl mx-auto leading-relaxed ">
            Construindo um futuro mais justo, diverso e com oportunidades iguais para todas as pessoas.
          </p>
          
        </div>
      </div>

      {/* 2. SEÇÃO DE CONTEÚDO (Abaixo do Hero, visível ao rolar a página) */}
      <div className="max-w-4xl mx-auto px-6 py-16 text-slate-800 antialiased font-sans relative z-20">
        
        {/* Introdução */}
        <section className="space-y-4 mb-12 text-lg leading-relaxed text-slate-600">
          <p className="text-justify">
            De modo geral, a tecnologia nos ajuda a automatizar processos e facilitar ações do dia a dia. E claro, hoje nem conseguimos mais imaginar nossas vidas sem a presença da tecnologia, principalmente relacionada ao espaço digital.
          </p>
          <p className="font-medium text-slate-700 border-l-4 border-indigo-500 pl-4 my-6 bg-indigo-50/50 py-2 pr-2 rounded-r-lg text-justify">
            Com isso em mente, não fica muito difícil compreender a relação entre tecnologia e acessibilidade, não é mesmo? Ao combinar essas duas áreas, encontramos ferramentas para tornar a sociedade, e seus espaços físicos e virtuais, mais acessíveis.
          </p>
          <p className="text-justify">
            As pessoas com deficiência têm ocupado cada vez mais espaços, que precisam estar acessíveis para que elas tenham suas experiências e vivências plenas. A tecnologia tem sido uma grande aliada nesse processo. 
            <span className="font-semibold bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Ainda vale lembrar que a acessibilidade beneficia a todos!
            </span>
          </p>
        </section>

        <hr className="border-slate-200 my-12" />

        {/* Seção de Cargos */}
        <section className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 tracking-tight">
            Profissões e Papéis em Acessibilidade Digital
          </h2>
          
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
            
            {/* Lead Accessibility */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
              <h3 className="font-semibold text-2xl bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">Lead Accessibility</h3>
              <p className="text-slate-600 leading-relaxed text-sm text-justify">
                Você deve ser responsável por estabelecer e conduzir padrões técnicos e de design em todas as plataformas da empresa, internas e externas. Ainda, precisa definir e disseminar boas práticas acessíveis entre toda a equipe da organização. Normalmente precisa ter experiências prévias em soluções de tecnologia e design, com foco em acessibilidade digital, políticas e legislação.
              </p>
            </div>

            {/* Accessibility Director */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
              <h3 className="font-semibold text-2xl bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">Accessibility Director</h3>
              <p className="text-slate-600 leading-relaxed text-sm text-justify">
                Para ser Accessibility Director, como é um cargo mais sênior, você precisa ter uma visão ampla de todos os produtos e serviços da empresa, para garantir que todos estejam sendo usados da melhor maneira possível por seus usuários e funcionários com deficiência. É preciso também ter um ótimo domínio de acessibilidade, e idealmente ter vínculos com comunidades de pessoas com deficiência. Isso tudo é importante para que você ajude a moldar as melhores práticas de acessibilidade na organização e no mercado como um todo.
              </p>
            </div>

            {/* Manager Accessibility Experience */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
              <h3 className="font-semibold text-2xl bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">Manager Accessibility Experience</h3>
              <p className="text-slate-600 leading-relaxed text-sm text-justify">
                Para este cargo espera-se que você seja capaz de realizar diversos testes manuais com softwares e hardwares de tecnologias assistivas, além de aconselhar os times de produto sobre UX/UI Design acessíveis. Seu objetivo final é identificar problemas de acessibilidade e apresentar soluções para eles, criando experiências agradáveis, eficientes e produtivas para todos os usuários com deficiência.
              </p>
            </div>

            {/* Chief Accessibility */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
              <h3 className="font-semibold text-2xl bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">Chief Accessibility</h3>
              <p className="text-slate-600 leading-relaxed text-sm text-justify">
                Para ser Chief Accessibility, saiba que será responsável pela visão, estratégia e execução de produtos inclusivos e acessíveis. Este também é um cargo mais sênior, então também espera-se um protagonismo no mercado em relação ao tema de acessibilidade, pautando as melhores práticas e métricas de sucesso. É ideal ter experiência com design, gerenciamento de produtos e atendimento ao cliente, voltado para acessibilidade.
              </p>
            </div>

            {/* Product Manager Accessibility */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
              <h3 className="font-semibold text-2xl bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">Product Manager Accessibility</h3>
              <p className="text-slate-600 leading-relaxed text-sm text-justify">
                Aqui você será responsável pela cultura de acessibilidade da empresa, abandoning que todas as equipes envolvidas sigam o planejamento estratégico na hora de implementar os elements de acessibilidade. É importante ter experiência com processos de acessibilidade e gerenciamento de produtos.
              </p>
            </div>

            {/* Accessibility Programs Director */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
              <h3 className="font-semibold text-2xl bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">Accessibility Programs Director</h3>
              <p className="text-slate-600 leading-relaxed text-sm ">
                Para esta posição, é importante que você tenha um bom conhecimento sobre programas de acessibilidade a nível global. Ainda, pode demandar experiência com o desenvolvimento e implementação de programas acessíveis previamente.
              </p>
            </div>

          </div>
        </section>

        {/* Conclusão */}
        <section className="mt-16 bg-indigo-50 border border-indigo-100 rounded-2xl p-6 md:p-8 shadow-sm text-justify">
          <h2 className="font-semibold text-2xl bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">Conclusão</h2>
          <p className="text-indigo-950 leading-relaxed">
            Independente da sua função dentro de uma empresa, é importante saber que a <span className="font-semibold bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent">acessibilidade é responsabilidade de toda a equipe!</span> Mas, como profissional de tecnologia e acessibilidade, promover uma cultura acessível nas organizações por onde passar será sempre uma das suas principais responsabilidades.
          </p>
        </section>

      </div>
    </div>
  );
}