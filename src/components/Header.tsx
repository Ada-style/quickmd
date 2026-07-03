import Logo from './Logo';

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Logo size="md" dark={true} />
        
        <nav className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <a href="#patients" className="hover:text-quickmed-green transition-colors">Patients</a>
          <a href="#pharmacies" className="hover:text-quickmed-green transition-colors">Pharmacies</a>
        </nav>
        
        <button 
          onClick={() => document.getElementById('sondage')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-quickmed-green text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-quickmed-green/30 hover:shadow-quickmed-green/50 hover:-translate-y-0.5 transition-all duration-300"
        >
          Rejoindre la liste d'attente
        </button>
      </div>
    </header>
  );
}
