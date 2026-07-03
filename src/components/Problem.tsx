import { Clock, Route, ActivitySquare } from 'lucide-react';

export default function Problem() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ne perdez plus de temps</h2>
          <p className="text-lg text-gray-600">
            À Lomé, lorsqu'un médicament est indisponible dans une pharmacie, les patients doivent souvent se déplacer physiquement d'une officine à l'autre.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-red-50/50 rounded-3xl p-8 border border-red-100 hover:shadow-lg transition-all">
            <div className="w-14 h-14 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center mb-6">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Temps précieux perdu</h3>
            <p className="text-gray-600">
              La recherche de médicaments dans l'urgence entraîne une perte de temps importante qui retarde la prise en charge.
            </p>
          </div>

          <div className="bg-orange-50/50 rounded-3xl p-8 border border-orange-100 hover:shadow-lg transition-all">
            <div className="w-14 h-14 bg-orange-100 text-orange-500 rounded-2xl flex items-center justify-center mb-6">
              <Route className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Déplacements inutiles</h3>
            <p className="text-gray-600">
              Des trajets fatigants et souvent vains à travers la ville pour trouver la pharmacie qui dispose de votre traitement.
            </p>
          </div>

          <div className="bg-blue-50/50 rounded-3xl p-8 border border-blue-100 hover:shadow-lg transition-all">
            <div className="w-14 h-14 bg-blue-100 text-blue-500 rounded-2xl flex items-center justify-center mb-6">
              <ActivitySquare className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Risques pour la santé</h3>
            <p className="text-gray-600">
              Certaines urgences médicales sont compromises à cause de l'indisponibilité rapide des informations sur les stocks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
