'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: '',
  });
  
  const [formStatus, setFormStatus] = useState({
    isSubmitting: false,
    isSubmitted: false,
    isError: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ isSubmitting: true, isSubmitted: false, isError: false });
    
    // Simuler l'envoi du formulaire (à remplacer par votre logique d'envoi réelle)
    try {
      // Attendre 1 seconde pour simuler l'envoi
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Réinitialiser le formulaire après l'envoi
      setFormData({
        nom: '',
        email: '',
        telephone: '',
        sujet: '',
        message: '',
      });
      
      setFormStatus({ isSubmitting: false, isSubmitted: true, isError: false });
    } catch (error) {
      setFormStatus({ isSubmitting: false, isSubmitted: false, isError: true });
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-peche py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gris-perle mb-6">Contactez-nous</h1>
          <p className="text-xl text-gris-perle max-w-3xl mx-auto">
            Vous avez des questions ou souhaitez réserver un cours ? N&apos;hésitez pas à nous contacter, nous serons ravis de vous aider.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="w-full py-16 bg-blanc-casse">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gris-perle mb-6">Envoyez-nous un message</h2>
              
              {formStatus.isSubmitted ? (
                <div className="bg-vert-sauge p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-gris-perle mb-2">Message envoyé !</h3>
                  <p className="text-gris-perle mb-4">
                    Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.
                  </p>
                  <button 
                    onClick={() => setFormStatus({ isSubmitting: false, isSubmitted: false, isError: false })}
                    className="bg-peche hover:bg-rose-poudre text-gris-perle font-bold py-2 px-4 rounded-lg transition-colors duration-300"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="nom" className="block text-gris-perle font-medium mb-1">Nom complet</label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-peche"
                      placeholder="Votre nom"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-gris-perle font-medium mb-1">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-peche"
                      placeholder="votre.email@exemple.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="telephone" className="block text-gris-perle font-medium mb-1">Téléphone</label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-peche"
                      placeholder="01 23 45 67 89"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="sujet" className="block text-gris-perle font-medium mb-1">Sujet</label>
                    <select
                      id="sujet"
                      name="sujet"
                      value={formData.sujet}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-peche"
                    >
                      <option value="">Sélectionnez un sujet</option>
                      <option value="cours-particuliers">Cours particuliers</option>
                      <option value="cours-groupe">Cours en groupe</option>
                      <option value="choregraphie">Chorégraphie personnalisée</option>
                      <option value="tarifs">Demande de tarifs</option>
                      <option value="autre">Autre demande</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-gris-perle font-medium mb-1">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-peche"
                      placeholder="Votre message..."
                    ></textarea>
                  </div>
                  
                  <div>
                    <button
                      type="submit"
                      disabled={formStatus.isSubmitting}
                      className={`w-full bg-peche hover:bg-rose-poudre text-gris-perle font-bold py-3 px-6 rounded-lg transition-colors duration-300 ${formStatus.isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      {formStatus.isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                    </button>
                  </div>
                  
                  {formStatus.isError && (
                    <div className="p-4 bg-red-100 text-red-700 rounded-lg">
                      Une erreur est survenue lors de l&apos;envoi du message. Veuillez réessayer.
                    </div>
                  )}
                </form>
              )}
            </div>
            
            <div className="md:w-1/2">
              <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h3 className="text-xl font-semibold text-gris-perle mb-4">Nos coordonnées</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-peche mr-3 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="font-medium text-gris-perle">Adresse</p>
                      <p className="text-gris-perle">1 Allée des Violettes <br />35590 Clayes, France</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-peche mr-3 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p className="font-medium text-gris-perle">Téléphone</p>
                      <p className="text-gris-perle">07 61 46 18 92</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-peche mr-3 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="font-medium text-gris-perle">Email</p>
                      <p className="text-gris-perle">contact@enemariage.fr</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-peche mr-3 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-medium text-gris-perle">Horaires</p>
                      <p className="text-gris-perle">Lundi - Vendredi: 10h - 19h<br />Samedi: 10h - 17h<br />Dimanche: Fermé</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-16 bg-bleu-ciel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-perle mb-12">Questions fréquentes</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Combien de temps avant le mariage faut-il commencer les cours ?</h3>
              <p className="text-gris-perle">
                Nous recommandons de commencer les cours au moins 3 mois avant votre mariage pour avoir suffisamment de temps pour apprendre et vous sentir à l&apos;aise avec votre chorégraphie.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Je n&apos;ai jamais dansé, est-ce un problème ?</h3>
              <p className="text-gris-perle">
                Pas du tout ! Nos cours sont adaptés à tous les niveaux, y compris les débutants complets. Nous vous guiderons pas à pas pour vous permettre de progresser à votre rythme.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Combien de cours sont nécessaires pour préparer une chorégraphie ?</h3>
              <p className="text-gris-perle">
                Cela dépend de votre niveau de départ et de la complexité de la chorégraphie souhaitée. En moyenne, 5 à 8 cours sont nécessaires pour préparer une belle première danse.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Proposez-vous des forfaits pour les mariés ?</h3>
              <p className="text-gris-perle">
                Oui, nous proposons plusieurs forfaits adaptés aux besoins des futurs mariés. N&apos;hésitez pas à nous contacter pour obtenir plus d&apos;informations sur nos tarifs et nos offres.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
