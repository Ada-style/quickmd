import { useState } from 'react';

const WHATSAPP_NUMBER = '22898919635';

export default function Surveys() {
  const [activeForm, setActiveForm] = useState<'patient' | 'pharmacist' | null>(null);

  return (
    <section id="sondage" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Aidez-nous à construire QuickMed</h2>
          <p className="text-lg text-gray-600">Votre avis est essentiel pour proposer une solution vraiment utile.</p>
        </div>

        {!activeForm && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl text-center shadow-sm hover:shadow-xl transition-all border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Patients : Donnez votre avis</h3>
              <p className="text-gray-600 mb-8">Dites-nous comment vous cherchez vos médicaments aujourd'hui et ce qui vous aiderait.</p>
              <button 
                onClick={() => setActiveForm('patient')}
                className="bg-quickmed-green text-white px-8 py-4 rounded-full font-bold shadow-lg hover:-translate-y-1 transition-all"
              >
                Je réponds au sondage
              </button>
            </div>
            
            <div className="bg-white p-8 rounded-3xl text-center shadow-sm hover:shadow-xl transition-all border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Pharmaciens : Aidez-nous</h3>
              <p className="text-gray-600 mb-8">Aidez-nous à comprendre vos défis quotidiens et comment nous pourrions collaborer.</p>
              <button 
                onClick={() => setActiveForm('pharmacist')}
                className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:-translate-y-1 transition-all"
              >
                Je réponds au sondage
              </button>
            </div>
          </div>
        )}

        {activeForm === 'patient' && <PatientForm onBack={() => setActiveForm(null)} />}
        {activeForm === 'pharmacist' && <PharmacistForm onBack={() => setActiveForm(null)} />}
      </div>
    </section>
  );
}

function PatientForm({ onBack }: { onBack: () => void }) {
  const [formData, setFormData] = useState({
    nom: '',
    deplacement: '',
    utilisation: '',
    utile: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*SONDAGE PATIENT*
Nom : ${formData.nom || 'Non renseigné'}
A déjà dû se déplacer dans plusieurs pharmacies : ${formData.deplacement}
Utiliserait l'appli : ${formData.utilisation}
Ce qui serait le plus utile : ${formData.utile}`;
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button onClick={onBack} className="text-gray-500 hover:text-quickmed-green mb-8 font-medium">← Retour</button>
      <h3 className="text-2xl font-bold mb-8">Sondage Patient</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Nom (optionnel)</label>
          <input 
            type="text" 
            className="w-full border-gray-300 rounded-xl bg-gray-50 px-4 py-3 focus:ring-quickmed-green focus:border-quickmed-green outline-none transition-all"
            onChange={e => setFormData({...formData, nom: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Vous est-il déjà arrivé de vous déplacer dans plusieurs pharmacies pour trouver un médicament ?</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2"><input type="radio" name="dep" value="Oui" onChange={e => setFormData({...formData, deplacement: e.target.value})} /> Oui</label>
            <label className="flex items-center gap-2"><input type="radio" name="dep" value="Non" onChange={e => setFormData({...formData, deplacement: e.target.value})} /> Non</label>
          </div>
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Utiliseriez-vous une application qui vous montre en temps réel où trouver un médicament près de vous ?</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2"><input type="radio" name="uti" value="Oui" onChange={e => setFormData({...formData, utilisation: e.target.value})} /> Oui</label>
            <label className="flex items-center gap-2"><input type="radio" name="uti" value="Non" onChange={e => setFormData({...formData, utilisation: e.target.value})} /> Non</label>
          </div>
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Qu'est-ce qui serait le plus utile pour vous dans une telle appli ?</label>
          <textarea 
            rows={3}
            required
            className="w-full border-gray-300 rounded-xl bg-gray-50 px-4 py-3 focus:ring-quickmed-green focus:border-quickmed-green outline-none transition-all"
            onChange={e => setFormData({...formData, utile: e.target.value})}
          ></textarea>
        </div>
        <button type="submit" className="w-full bg-quickmed-green text-white py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-quickmed-green/30 transition-all">
          Envoyer mes réponses via WhatsApp
        </button>
      </form>
    </div>
  );
}

function PharmacistForm({ onBack }: { onBack: () => void }) {
  const [formData, setFormData] = useState({
    nom: '',
    gestion: '',
    logiciel: '',
    frustration: '',
    appels: '',
    repart_sans: '',
    pret_indiquer: '',
    dire_non: '',
    donner_envie: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*SONDAGE PHARMACIEN*
Pharmacie : ${formData.nom}
Gestion stock : ${formData.gestion}
Logiciel : ${formData.logiciel || '-'}
Frustration : ${formData.frustration}
Appels clients : ${formData.appels}
Reparts sans médoc : ${formData.repart_sans}
Prêt à indiquer ruptures : ${formData.pret_indiquer}
Freins : ${formData.dire_non}
Motivations : ${formData.donner_envie}`;
    
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button onClick={onBack} className="text-gray-500 hover:text-gray-900 mb-8 font-medium">← Retour</button>
      <h3 className="text-2xl font-bold mb-8">Sondage Pharmacien</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Nom de la pharmacie</label>
          <input required type="text" className="w-full border-gray-300 rounded-xl bg-gray-50 px-4 py-3 focus:ring-gray-900 focus:border-gray-900 outline-none transition-all" onChange={e => setFormData({...formData, nom: e.target.value})} />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Comment gérez-vous votre stock aujourd'hui ?</label>
          <select required className="w-full border-gray-300 rounded-xl bg-gray-50 px-4 py-3 focus:ring-gray-900 outline-none" onChange={e => setFormData({...formData, gestion: e.target.value})}>
            <option value="">Sélectionner...</option>
            <option value="Cahier">Cahier</option>
            <option value="Excel">Excel</option>
            <option value="Logiciel">Logiciel métier</option>
          </select>
        </div>
        {formData.gestion === 'Logiciel' && (
          <div>
            <label className="block text-gray-700 font-medium mb-2">Lequel ?</label>
            <input type="text" className="w-full border-gray-300 rounded-xl bg-gray-50 px-4 py-3 focus:ring-gray-900 outline-none" onChange={e => setFormData({...formData, logiciel: e.target.value})} />
          </div>
        )}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Qu'est-ce qui vous frustre le plus dans votre gestion actuelle ?</label>
          <textarea required rows={2} className="w-full border-gray-300 rounded-xl bg-gray-50 px-4 py-3 focus:ring-gray-900 outline-none" onChange={e => setFormData({...formData, frustration: e.target.value})}></textarea>
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Des clients vous appellent-ils souvent pour vérifier la disponibilité avant de se déplacer ?</label>
          <input required type="text" className="w-full border-gray-300 rounded-xl bg-gray-50 px-4 py-3 focus:ring-gray-900 outline-none" onChange={e => setFormData({...formData, appels: e.target.value})} />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Combien de fois par semaine environ un client repart sans le médicament recherché ?</label>
          <input required type="text" className="w-full border-gray-300 rounded-xl bg-gray-50 px-4 py-3 focus:ring-gray-900 outline-none" onChange={e => setFormData({...formData, repart_sans: e.target.value})} />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Seriez-vous prêt à indiquer chaque jour, en 2-3 clics, vos médicaments disponibles/en rupture ?</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2"><input type="radio" name="pret" value="Oui" onChange={e => setFormData({...formData, pret_indiquer: e.target.value})} /> Oui</label>
            <label className="flex items-center gap-2"><input type="radio" name="pret" value="Non" onChange={e => setFormData({...formData, pret_indiquer: e.target.value})} /> Non</label>
          </div>
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Qu'est-ce qui vous ferait dire non à ce genre d'outil ?</label>
          <textarea required rows={2} className="w-full border-gray-300 rounded-xl bg-gray-50 px-4 py-3 focus:ring-gray-900 outline-none" onChange={e => setFormData({...formData, dire_non: e.target.value})}></textarea>
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">Qu'est-ce qui vous donnerait vraiment envie de l'utiliser ?</label>
          <textarea required rows={2} className="w-full border-gray-300 rounded-xl bg-gray-50 px-4 py-3 focus:ring-gray-900 outline-none" onChange={e => setFormData({...formData, donner_envie: e.target.value})}></textarea>
        </div>
        
        <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-full font-bold text-lg hover:shadow-lg transition-all">
          Envoyer mes réponses via WhatsApp
        </button>
      </form>
    </div>
  );
}
