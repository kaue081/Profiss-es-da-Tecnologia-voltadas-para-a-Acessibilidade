import Link from 'next/link';
import Image from 'next/image';
import { Mail, ArrowRight } from 'lucide-react';

// Dados dos integrantes com apenas um link geral
const teamMembers = [
  {
    id: 1,
    name: "Charles Kauê B. da Silva",
    role: "Lead Developer",
    bio: "Especialista em Next.js e UI/UX. Apaixonada por criar experiências digitais fluidas e focar em performance.",
    image: "/charlesimg1.jpg",
    profileUrl: "https://github.com/kaue081", 
    email: "lucas123@exemplo.com",
    intagramParticipante:"https://www.instagram.com/kaue_081.br/"
  },
  {
    id: 2,
    name: "Emanuel Correia",
    role: "UI/UX Designer",
    bio: "Transforma ideias complexas em interfaces simples e hipnotizantes. Obcecado por tipografia e microinterações.",
    image: "/emanuelimg1.jpg",
    profileUrl: "https://github.com/emanueldasilvacorreia1413-debug", 
    email: "lucas@exemplo.com",
    intagramParticipante:"https://www.instagram.com/emanueldasilva97/"
  }
];

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-linear-to-r from-blue-500 to-purple-600 flex flex-col items-center justify-center p-6 sm:p-12 text-white">
      
      {/* Cabeçalho da Página */}
      <header className="text-center mb-16 animate-fade-in">
        <span className="bg-white/20 text-white text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full backdrop-blur-md">
          Quem Somos
        </span>
        <h1 className="text-4xl sm:text-6xl font-black mt-4 tracking-tight drop-shadow-sm">
          Conheça Nossa Equipe
        </h1>
        <p className="text-lg sm:text-xl text-white/80 mt-4 max-w-md mx-auto font-medium">
          Mentes criativas unidas para tirar grandes ideias do papel.
        </p>
      </header>

      {/* Grid de Integrantes */}
      <main className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        {teamMembers.map((member) => (
          <div 
            key={member.id} 
            className="group relative bg-white text-slate-800 rounded-3xl p-8 shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex flex-col items-center text-center overflow-hidden"
          >
            {/* Detalhe decorativo de fundo no Card */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-bl from-purple-500/10 to-transparent rounded-bl-full pointer-events-none" />

            {/* Foto do Integrante sendo um Link */}
            <a 
              href={member.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-32 h-32 mb-6 rounded-2xl overflow-hidden shadow-md ring-4 ring-purple-100 group-hover:ring-purple-500 transition-all duration-300 block"
            >
              <Image 
                src={member.image} 
                alt={member.name} 
                width={400}
                height={400}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                unoptimized 
              />
            </a>

            {/* Cargo / Tag */}
            <span className="text-xs text-justify font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
              {member.role}
            </span>

            {/* Nome sendo um Link */}
            <a 
              href={member.intagramParticipante}
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl font-bold hover:text-blue-600 transition-colors duration-200 flex items-center justify-center gap-1 group/link max-w-xs"
            >
              {member.name}
              <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300 text-blue-600 shrink-0" />
            </a>

            {/* Biografia curta */}
            <p className="text-slate-500 text-sm mt-4 leading-relaxed max-w-xs flex-grow">
              {member.bio}
            </p>

            {/* Separador */}
            <hr className="w-full border-slate-100 my-6" />

            {/* Ações / Links no rodapé */}
            <div className="flex items-center justify-center gap-4 w-full">
              {/* Novo Link adicionado do lado esquerdo */}
              <a 
                href={member.profileUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm font-semibold text-blue-600 hover:text-purple-600 hover:underline transition-all duration-200"
              >
                Ver Perfil do Github
              </a>

              {/* Botão de Email do lado direito */}
              <a 
                href={`mailto:${member.email}`} 
                className="p-2.5 bg-slate-50 hover:bg-purple-600 hover:text-white rounded-xl text-slate-400 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}