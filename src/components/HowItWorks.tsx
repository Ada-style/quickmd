export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Recherchez",
      description: "Saisissez le nom du médicament dont vous avez besoin dans la barre de recherche."
    },
    {
      number: "2",
      title: "Vérifiez",
      description: "L'application interroge instantanément la base de données des pharmacies partenaires."
    },
    {
      number: "3",
      title: "Localisez",
      description: "Visualisez les pharmacies disponibles avec leur distance et obtenez l'itinéraire GPS."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Comment ça marche ?</h2>
          <p className="text-lg text-gray-600">Un fonctionnement simple pour vous faire gagner du temps.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-start gap-8 max-w-5xl mx-auto relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gray-100 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="flex-1 text-center relative z-10">
              <div className="w-24 h-24 mx-auto bg-white border-4 border-quickmed-green rounded-full flex items-center justify-center text-3xl font-bold text-quickmed-green mb-6 shadow-xl shadow-quickmed-green/10">
                {step.number}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
