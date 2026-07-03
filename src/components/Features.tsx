import { Search, Clock, MapPin, Bell, Heart } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Recherche rapide",
      description: "Trouvez n'importe quel médicament en quelques secondes."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Disponibilité en temps réel",
      description: "Informations mises à jour régulièrement par les pharmacies partenaires."
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Géolocalisation",
      description: "Trouvez les pharmacies les plus proches de votre position actuelle."
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: "Notifications",
      description: "Soyez alerté lorsque votre médicament devient disponible près de chez vous."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Favoris",
      description: "Enregistrez vos pharmacies et médicaments favoris pour un accès rapide."
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Fonctionnalités principales</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tout ce dont vous avez besoin pour trouver vos médicaments sereinement.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] border border-gray-100 group"
            >
              <div className="w-12 h-12 rounded-full bg-green-50 text-quickmed-green flex items-center justify-center mb-6 group-hover:bg-quickmed-green group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
