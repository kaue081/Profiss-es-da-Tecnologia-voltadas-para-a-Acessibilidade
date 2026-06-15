import React from 'react';
import Image from 'next/image';
import { Accessibility, Code, Eye, MessageSquare, ArrowRight } from 'lucide-react';

export default function Home() {
  // Dados fictícios para enriquecer a página
  const professions = [
    {
      title: "Engenheiro de Acessibilidade Web",
      icon: <Code className="w-8 h-8 text-blue-500" />,
      description: "Desenvolve e implementa códigos semânticos garantindo que sites e aplicativos sejam navegáveis por leitores de tela e tecnologias assistivas."
    },
    {
      title: "Designer de UX/UI Inclusivo",
      icon: <Eye className="w-8 h-8 text-purple-500" />,
      description: "Projeta interfaces considerando contrastes de cores, tamanhos de fonte adaptáveis e jornadas de usuário que acolhem todas as capacidades motoras e visuais."
    },
    {
      title: "Especialista em Tecnologia Assistiva",
      icon: <Accessibility className="w-8 h-8 text-pink-500" />,
      description: "Avalia, herda e customiza ferramentas tecnológicas (como hardwares e softwares específicos) para pessoas com deficiência no ambiente escolar ou corporativo."
    },
    {
      title: "Analista de QA de Acessibilidade",
      icon: <MessageSquare className="w-8 h-8 text-teal-500" />,
      description: "Realiza testes rigorosos baseados nas diretrizes da WCAG, identificando barreiras digitais antes do lançamento dos produtos de software."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-purple-500 selection:text-white">
      
      {/* Barra de Acessibilidade Rápida (Sugestão Interativa) */}
      

      {/* Header / Nav */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight text-gray-900">Escola Técnica Estadual José Humberto de Moura Cavalcanti.</span>
            <span className="text-xs text-purple-600 font-medium tracking-widest uppercase ">Tecnologia & Inclusão • Compromisso com a Inclusão</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
            <a href="#sobre" className="hover:text-blue-600 transition">Sobre</a>
            <a href="#profissoes" className="hover:text-blue-600 transition">Profissões</a>
            <a href="/equipe" className="hover:text-blue-600 transition">Projetos Alunos</a>
          </nav>
          
        </div>
      </header>

      {/* Hero Section com o gradiente solicitado */}
      <section className="relative text-white py-20 md:py-32 overflow-hidden bg-linear-to-r from-blue-500 to-purple-600">
        <div className="absolute inset-0 bg-grid-white/[0.1] bg-[size:20px_20px]" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 backdrop-blur-md">
            Projeto Interdisciplinar 2026
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 drop-shadow-xs">
            Construindo o Futuro Digital <br />
            <span className="text-yellow-300">Para Todo Mundo.</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-50 max-w-2xl mx-auto mb-10 leading-relaxed">
            Conheça as profissões da tecnologia focadas em quebrar barreiras digitais e promover a verdadeira acessibilidade e autonomia na web.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/assunto" className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl shadow-lg hover:bg-blue-50 transition flex items-center justify-center gap-2 group">
              Explorar Profissões 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="https://www.instagram.com/etelimoeirooficial/" className="bg-transparent border-2 border-white/40 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition">
              Conhecer a ETE
            </a>
          </div>
        </div>
      </section>

      {/* Seção Sobre a Escola */}
      <section id="sobre" className="py-16 max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xs border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Inovação Social na ETE José Humberto de Moura Cavalcanti</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Nossa instituição acredita que a tecnologia só cumpre seu papel quando é democrática. Este espaço foi criado por estudantes para conscientizar sobre a importância de projetar um ecossistema digital acessível, mapeando as carreiras que lideram essa transformação.
            </p>
            <div className="flex gap-4 text-center mt-6">
              <div className="bg-blue-50 p-4 rounded-xl flex-1">
                <span className="block text-2xl font-bold text-blue-600">100%</span>
                <span className="text-xs text-gray-500 font-medium">Foco em Web Semântica</span>
              </div>
              <div className="bg-purple-50 p-4 rounded-xl flex-1">
                <span className="block text-2xl font-bold text-purple-600">WCAG</span>
                <span className="text-xs text-gray-500 font-medium">Diretrizes Globais</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 w-full h-64 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300">
           <Image 
           width={700}
           height={500}
            src={"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2vvb3t98UlAqCRkBUd_mcKYHqko1l-OfHbOvT2W4X4uotS43u06mFZD5UYNkbEBm5SAq9gHZWtc1VXvC4N0ki_Jg_RZJKCZAtbNqfGS9QyN4iQRI9sy-Iws6rAnjIMHDl9FWKTEgoa7Y/s400/logoETE.png"}
            alt="imagem não renderizou"
           
           />
          </div>
        </div>
      </section>

      {/* Seção das Profissões (Grid Interativo) */}
      <section id="profissoes" className="py-16 bg-gray-100/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Carreiras em Alta</h2>
            <p className="text-gray-600 text-sm">
              O mercado busca profissionais que entendam que a acessibilidade não é um recurso extra, mas um pré-requisito fundamental.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {professions.map((prof, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 hover:shadow-md hover:-translate-y-1 transition duration-300 flex flex-col justify-between group">
                <div>
                  <div className="p-3 bg-gray-50 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                    {prof.icon}
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2 leading-tight">{prof.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{prof.description}</p>
                </div>
                <button className="text-sm font-semibold text-blue-600 mt-6 flex items-center gap-1 hover:text-blue-700">
                  Ver detalhes <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <p className="font-bold text-white text-base">ETE José Humberto de Moura Cavalcanti</p>
            <p className="text-xs mt-1 text-gray-500">Desenvolvido para fins educacionais • {new Date().getFullYear()}</p>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition">Privacidade</a>
            <a href="#" className="hover:text-white transition">Termos de Uso</a>
            <a href="#" className="hover:text-white transition">Declaração de Acessibilidade</a>
          </div>
        </div>
      </footer>

    </div>
  );
}