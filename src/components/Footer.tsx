import { MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-md">
            <div className="flex items-center gap-2 mb-6">
              <div className="relative flex items-center justify-center w-8 h-8 bg-quickmed-green rounded-full">
                <MapPin className="text-white w-4 h-4" />
              </div>
              <span className="text-2xl font-bold text-white">Quick<span className="text-quickmed-green">Med</span></span>
            </div>
            <p className="text-gray-400 mb-6">
              QuickMed a pour mission d'améliorer l'accès aux médicaments à Lomé en connectant les patients aux pharmacies grâce à une information fiable, rapide et à jour.
            </p>
            <p className="text-gray-500 italic">"Un bon médicament au bon moment, au bon endroit."</p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-quickmed-green" />
                <span>+228 98 91 96 35</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-quickmed-green" />
                <span>vanessaaki13@gmail.com</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-quickmed-green" />
                <span>Lomé, Togo</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} QuickMed. Projet scientifique.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-quickmed-green transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-quickmed-green transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
