'use client';

import { useState } from 'react';

interface Soupe {
  id: number;
  nom: string;
  description: string;
  prix: number;
  ingredients: string[];
  image: string;
  disponible: boolean;
}

const soupes: Soupe[] = [
  {
    id: 1,
    nom: 'Soupe Carotte-Gingembre',
    description: 'Une soupe onctueuse aux carottes bio et au gingembrefrais, parfaite pour les jours froids.',
    prix: 6.50,
    ingredients: ['Carottes', 'Oignons', 'Gingembre', 'Crème'],
    image: '/images/Soupe Carotte-Gingembre.png',
    disponible: true,
  },
  {
    id: 2,
    nom: 'Soupe Potiron-Noisette',
    description: 'Velouté de potiron avec une touche de noisettes grillées pour un goût riche et automnal.',
    prix: 7.00,
    ingredients: ['Potiron', 'Noisettes', 'Crème', 'Muscade'],
    image: '/images/Soupe Potiron-Noisette.webp',
    disponible: true,
  },
  {
    id: 3,
    nom: 'Soupe de pois cassés à la patate douce',
    description: 'Soupe traditionnelle avec des pois cassés et des patates douces.',
    prix: 6.00,
    ingredients: ['Pois cassés', 'Patate douce', 'Carottes', 'Céleri'],
    image: '/images/Soupe de pois cassés à la patate douce.jpg',
    disponible: true,
  },
  {
    id: 4,
    nom: 'Soupe Légumes de Saison',
    description: 'Soupe du moment avec les légumes frais de saison, toujours différente et incontournablement bonne.',
    prix: 6.50,
    ingredients: ['Légumes de saison', 'Herbes fraîches', 'Bouillon maison'],
    image: '/images/Soupe Légumes de Saison.jpeg',
    disponible: true,
  },
];

const WHATSAPP_NUMBER = '32456597932';

export default function Home() {
  const [commande, setCommande] = useState<{ id: number; qty: number }[]>([]);

  const addToCommande = (id: number) => {
    setCommande(prev => {
      const exists = prev.find(item => item.id === id);
      if (exists) {
        return prev.map(item => item.id === id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { id, qty: 1 }];
    });
  };

  const generateWhatsAppMessage = () => {
    if (commande.length === 0) return '';
    let msg = 'Bonjour ! Je voudrais commander :\n\n';
    commande.forEach(item => {
      const soupe = soupes.find(s => s.id === item.id);
      if (soupe) {
        msg += `- ${soupe.nom} x${item.qty}\n`;
      }
    });
    const total = commande.reduce((sum, item) => {
      const soupe = soupes.find(s => s.id === item.id);
      return sum + (soupe?.prix || 0) * item.qty;
    }, 0);
    msg += `\nTotal : ${total.toFixed(2)}€\n\nMerci !`;
    return encodeURIComponent(msg);
  };

  const totalArticles = commande.reduce((sum, item) => sum + item.qty, 0);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-orange-600">🍲 Soupe Locale</h1>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#soupes" className="hover:text-orange-600 transition">Nos Soupes</a>
            <a href="#commander" className="hover:text-orange-600 transition">Commander</a>
            <a href="#livraison" className="hover:text-orange-600 transition">Livraison</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-24 pb-16 px-4 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-6">🍲</div>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">
            Des soupes faite avec ❤️
            <span className="text-orange-600"> dans votre quartier</span>
          </h2>
          <p className="text-lg text-stone-600 mb-8 max-w-2xl mx-auto">
            Des soupes préparées chaque jour avec des légumes frais et locaux. 
            Commandez simplement et faites-vous livrer dans votre quartier à Bruxelles.
          </p>
          <a
            href="#soupes"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full transition shadow-lg hover:shadow-xl"
          >
            Découvrir nos soupes
          </a>
        </div>
      </section>

      {/* Nos Soupes */}
      <section id="soupes" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-4 text-stone-800">
            Nos Soupes du Moment
          </h3>
          <p className="text-center text-stone-600 mb-12 max-w-xl mx-auto">
            Préparées chaque matin avec des ingrédients frais et de saison
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {soupes.map(soupe => (
              <div
                key={soupe.id}
                className="bg-stone-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition border border-stone-100"
              >
                <div className="relative h-48 w-full mb-4 overflow-hidden rounded-xl">
                  <img 
                    src={soupe.image} 
                    alt={soupe.nom}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-lg font-semibold text-stone-800 mb-2">{soupe.nom}</h4>
                <p className="text-sm text-stone-600 mb-3">{soupe.description}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {soupe.ingredients.map(ing => (
                    <span key={ing} className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                      {ing}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xl font-bold text-orange-600">{soupe.prix.toFixed(2)}€</span>
                  <button
                    onClick={() => addToCommande(soupe.id)}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                  >
                    Ajouter
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comment Commander */}
      <section id="commander" className="py-16 px-4 bg-stone-100">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-stone-800">
            Comment Commander ?
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="text-4xl mb-4">1️⃣</div>
              <h4 className="font-semibold text-stone-800 mb-2">Choisissez</h4>
              <p className="text-stone-600 text-sm">Sélectionnez vos soupes préférées ci-dessus</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="text-4xl mb-4">2️⃣</div>
              <h4 className="font-semibold text-stone-800 mb-2">Commandez</h4>
              <p className="text-stone-600 text-sm">Envoyez votre commande par WhatsApp</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="text-4xl mb-4">3️⃣</div>
              <h4 className="font-semibold text-stone-800 mb-2">Recevez</h4>
              <p className="text-stone-600 text-sm">Venez chercher ou faites-vous livrer</p>
            </div>
          </div>

          {/* Panier */}
          {commande.length > 0 && (
            <div className="mt-12 bg-white rounded-2xl p-6 shadow-lg max-w-md mx-auto">
              <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                🛒 Votre commande ({totalArticles})
              </h4>
              <div className="space-y-2 mb-4">
                {commande.map(item => {
                  const soupe = soupes.find(s => s.id === item.id);
                  if (!soupe) return null;
                  return (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{soupe.nom} x{item.qty}</span>
                      <span className="font-medium">{(soupe.prix * item.qty).toFixed(2)}€</span>
                    </div>
                  );
                })}
              </div>
              <div className="border-t pt-3 flex justify-between font-bold">
                <span>Total</span>
                <span className="text-orange-600">
                  {commande.reduce((sum, item) => {
                    const soupe = soupes.find(s => s.id === item.id);
                    return sum + (soupe?.prix || 0) * item.qty;
                  }, 0).toFixed(2)}€
                </span>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${generateWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block w-full bg-green-500 hover:bg-green-600 text-white text-center font-semibold py-3 rounded-lg transition"
              >
                Commander via WhatsApp
              </a>
              <button
                onClick={() => setCommande([])}
                className="mt-2 w-full text-stone-500 text-sm hover:text-stone-700"
              >
                Vider le panier
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Livraison */}
      <section id="livraison" className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-8 text-stone-800">🚚 Livraison Locale</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-orange-50 p-6 rounded-2xl">
              <div className="text-4xl mb-4">📍</div>
              <h4 className="font-semibold text-stone-800 mb-2">Zone de livraison</h4>
              <p className="text-stone-600">
                Livraison dans le quartier (Ixelles, Etterbeek, Schaerbeek, Saint-Josse, Centre)
              </p>
            </div>
            <div className="bg-orange-50 p-6 rounded-2xl">
              <div className="text-4xl mb-4">⏰</div>
              <h4 className="font-semibold text-stone-800 mb-2">Horaires</h4>
              <p className="text-stone-600">
                Commandez avant 11h pour une livraison le soir même.<br/>
                Livraison entre 17h et 20h.
              </p>
            </div>
          </div>
          <p className="mt-6 text-stone-500 text-sm">
            Gratuit à partir de 15€ de commande
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-300 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-3xl mb-4">🍲 Soupe Locale</div>
          <p className="mb-6">Des soupes faites maison avec amour à Bruxelles</p>
          <div className="flex justify-center gap-6 mb-6">
            <a href="https://wa.me/${WHATSAPP_NUMBER}" className="hover:text-white transition">WhatsApp</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Facebook</a>
          </div>
          <p className="text-sm text-stone-500">
            © 2026 Soupe Locale Bruxelles. Tous droits réservés.
          </p>
        </div>
      </footer>

      {/* Floating cart button */}
      {commande.length > 0 && (
        <a
          href="#commander"
          className="fixed bottom-6 right-6 bg-orange-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-orange-600 transition flex items-center gap-2 z-40"
        >
          <span>🛒</span>
          <span className="font-semibold">{totalArticles} article{totalArticles > 1 ? 's' : ''}</span>
        </a>
      )}
    </main>
  );
}