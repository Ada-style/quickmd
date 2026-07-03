import { Search, MapPin, CheckCircle2 } from 'lucide-react';
import Logo from './Logo';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-green-50/50 to-white">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100/50 text-quickmed-green font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-quickmed-green animate-pulse"></span>
            En cours de développement à Lomé
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Accès rapide aux médicaments, <span className="text-quickmed-green">où que vous soyez.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
            Trouvez. Vérifiez. Soyez soigné. Une application mobile pour localiser les médicaments disponibles dans les pharmacies autour de vous, en temps réel.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button 
              onClick={() => document.getElementById('sondage')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto bg-quickmed-green text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-quickmed-green/30 hover:shadow-quickmed-green/50 hover:-translate-y-1 transition-all duration-300"
            >
              Découvrir le projet
            </button>
          </div>
        </div>

        <div className="flex-1 relative w-full max-w-md mx-auto lg:max-w-none flex justify-center">
          {/* Decorative background blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-quickmed-green/20 to-emerald-200/20 rounded-full blur-3xl -z-10"></div>
          
          {/* Phone Mockup */}
          <div className="relative border-gray-800 bg-gray-800 border-[8px] rounded-[2.5rem] h-[600px] w-[300px] shadow-2xl overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-6 bg-gray-800 rounded-b-3xl w-40 mx-auto z-20"></div>
            
            {/* Screen Content */}
            <div className="bg-gray-50 w-full h-full relative overflow-hidden flex flex-col">
              <div className="bg-white px-4 pt-12 pb-4 shadow-sm relative z-10 rounded-b-3xl">
                <div className="flex justify-center mb-6">
                  <Logo size="sm" dark={true} />
                </div>
                
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input 
                    type="text" 
                    value="Paracétamol 500mg" 
                    readOnly
                    className="w-full bg-gray-100 rounded-2xl py-3 pl-10 pr-4 text-gray-700 font-medium outline-none"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-quickmed-green text-white p-1.5 rounded-xl">
                    <Search className="w-4 h-4" />
                  </div>
                </div>
              </div>
              
              {/* Map background placeholder */}
              <div className="absolute inset-0 bg-[#e5e3df] z-0 opacity-50" style={{ backgroundImage: 'radial-gradient(#d1d5db 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              
              <div className="relative z-10 flex-1 p-4 flex flex-col gap-3 mt-[100px]">
                {/* Pins */}
                <div className="absolute top-10 left-10 text-quickmed-green"><MapPin className="w-8 h-8 fill-current drop-shadow-md" /></div>
                <div className="absolute top-40 right-10 text-quickmed-green"><MapPin className="w-8 h-8 fill-current drop-shadow-md" /></div>
                
                {/* Result Card */}
                <div className="glass-card p-4 mt-auto mb-6 transform hover:-translate-y-1 transition-transform">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900">Pharmacie de la Paix</h3>
                      <p className="text-sm text-gray-500">Tokoin - Ramco</p>
                    </div>
                    <span className="bg-green-100 text-quickmed-green text-xs font-bold px-2 py-1 rounded-lg">0.6 km</span>
                  </div>
                  <div className="flex items-center gap-2 text-quickmed-green text-sm font-medium mb-4">
                    <CheckCircle2 className="w-4 h-4" /> Disponible en stock
                  </div>
                  <button className="w-full bg-quickmed-green text-white py-2 rounded-xl font-medium">
                    Voir détails
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
