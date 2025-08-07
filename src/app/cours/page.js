import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Nos Cours - DanseTonMariage',
  description: 'Découvrez nos cours de danse pour votre mariage : cours particuliers, cours en groupe et chorégraphies personnalisées',
};

export default function CoursPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-vert-sauge py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gris-perle mb-6">Nos Cours de Danse</h1>
          <p className="text-xl text-gris-perle max-w-3xl mx-auto">
            Préparez la danse de votre mariages avec nos cours adaptés à tous les niveaux et à tous les styles. Que vous soyez débutants ou danseurs confirmés, nous vous accompagnons pour créer un moment magique.
          </p>
        </div>
      </section>

      {/* Types of Courses Section */}
      <section className="w-full py-16 bg-blanc-ivoire" id="types-cours">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-perle mb-12">Nos formules</h2>
          
          {/* Cours particuliers */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-16" id="particuliers">
            <div className="md:w-1/2">
              <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/gem1wedding.jpg"
                  alt="Cours particuliers de danse pour mariage"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <h3 className="text-2xl font-bold text-gris-perle mb-4">Cours particuliers</h3>
              <p className="text-gris-perle mb-4">
                Nos cours particuliers sont parfaits pour les couples qui souhaitent une attention personnalisée et un apprentissage adapté à leur rythme. Vous bénéficiez de l&apos;expertise de nos professeurs qui vous guideront pas à pas dans l&apos;apprentissage de votre danse.
              </p>
              <ul className="list-disc list-inside text-gris-perle mb-6 space-y-2">
                <li>Cours sur mesure adaptés à votre niveau</li>
                <li>Choix de la musique et du style de danse</li>
                <li>Horaires flexibles selon vos disponibilités</li>
                <li>Suivi personnalisé jusqu&apos;au jour J</li>
              </ul>
              <div className="bg-peche p-4 rounded-lg mb-6">
                <p className="font-semibold text-gris-perle">Tarifs :</p>
                <p className="text-gris-perle">1 séance (1h) : 80€</p>
                <p className="text-gris-perle">Forfait 5 séances : 350€</p>
                <p className="text-gris-perle">Forfait 10 séances : 650€</p>
              </div>
              <Link 
                href="/contact" 
                className="inline-block bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Réserver un cours
              </Link>
            </div>
          </div>
          
          {/* Cours en groupe */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-12 mb-16" id="groupe">
            <div className="md:w-1/2">
              <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/gem2.jpg"
                  alt="Cours en groupe de danse pour mariage"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <h3 className="text-2xl font-bold text-gris-perle mb-4">Cours en groupe</h3>
              <p className="text-gris-perle mb-4">
                Rejoignez nos cours en groupe pour apprendre à danser dans une ambiance conviviale et détendue. Idéal pour les couples qui souhaitent partager cette expérience avec d&apos;autres futurs mariés et bénéficier d&apos;une émulation collective.
              </p>
              <ul className="list-disc list-inside text-gris-perle mb-6 space-y-2">
                <li>Groupes de 4 à 6 couples maximum</li>
                <li>Apprentissage des bases de plusieurs danses</li>
                <li>Ambiance conviviale et décontractée</li>
                <li>Échange d&apos;expériences avec d&apos;autres futurs mariés</li>
              </ul>
              <div className="bg-peche p-4 rounded-lg mb-6">
                <p className="font-semibold text-gris-perle">Tarifs :</p>
                <p className="text-gris-perle">1 séance (1h30) : 40€ par couple</p>
                <p className="text-gris-perle">Forfait 5 séances : 175€ par couple</p>
                <p className="text-gris-perle">Forfait 10 séances : 320€ par couple</p>
              </div>
              <Link 
                href="/contact" 
                className="inline-block bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Réserver un cours
              </Link>
            </div>
          </div>
          
          {/* Chorégraphie personnalisée */}
          <div className="flex flex-col md:flex-row items-center gap-12" id="choregraphie">
            <div className="md:w-1/2">
              <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/gem3.jpg"
                  alt="Chorégraphie personnalisée pour mariage"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <h3 className="text-2xl font-bold text-gris-perle mb-4">Chorégraphie personnalisée</h3>
              <p className="text-gris-perle mb-4">
                Créez une chorégraphie unique qui vous ressemble pour votre première danse. Nos professeurs vous accompagnent dans la création d&apos;une danse sur mesure, adaptée à votre musique préférée et à votre niveau.
              </p>
              <ul className="list-disc list-inside text-gris-perle mb-6 space-y-2">
                <li>Création d&apos;une chorégraphie sur la musique de votre choix</li>
                <li>Adaptation aux capacités et au style du couple</li>
                <li>Enregistrement vidéo de la chorégraphie finale</li>
                <li>Répétitions jusqu&apos;à la maîtrise parfaite</li>
              </ul>
              <div className="bg-peche p-4 rounded-lg mb-6">
                <p className="font-semibold text-gris-perle">Tarifs :</p>
                <p className="text-gris-perle">Forfait création (8 séances) : 550€</p>
                <p className="text-gris-perle">Séance supplémentaire : 70€</p>
                <p className="text-gris-perle">Option vidéo HD : 50€</p>
              </div>
              <Link 
                href="/contact" 
                className="inline-block bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Demander un devis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dance Styles Section */}
      <section className="w-full py-16 bg-blanc-perle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-perle mb-12">Styles de danse</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Style 1 - Salsa */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-48 relative mb-4 rounded-md overflow-hidden">
                <Image
                  src="/images/gem4.jpg"
                  alt="Salsa"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Salsa</h3>
              <p className="text-gris-perle">
                Rythmée et passionnée, la salsa apporte une touche latine et festive à votre première danse, idéale pour les couples qui aiment bouger.
              </p>
            </div>
            
            {/* Style 2 - Bachata */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="h-48 relative mb-4 rounded-md overflow-hidden">
                <Image
                  src="/images/gem5.jpg"
                  alt="Bachata"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Bachata</h3>
              <p className="text-gris-perle">
                Sensuelle et accessible, la bachata est une danse latine qui permet de créer une ambiance intime et romantique pour votre première danse.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="w-full py-16 bg-blanc-ivoire">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-perle mb-12">Notre méthode</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-16 w-16 bg-rose-poudre rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gris-perle">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Consultation</h3>
              <p className="text-gris-perle">
                Nous commençons par une consultation pour comprendre vos attentes, votre niveau et vos préférences musicales.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-16 w-16 bg-rose-poudre rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gris-perle">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Planification</h3>
              <p className="text-gris-perle">
                Nous élaborons un plan de cours adapté à vos besoins et au temps disponible avant votre mariage.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-16 w-16 bg-rose-poudre rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gris-perle">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Apprentissage</h3>
              <p className="text-gris-perle">
                Vous apprenez progressivement les pas et figures de danse, avec des exercices adaptés à votre niveau.
              </p>
            </div>
            
            {/* Step 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-16 w-16 bg-rose-poudre rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gris-perle">4</span>
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Perfection</h3>
              <p className="text-gris-perle">
                Nous peaufinons votre chorégraphie et travaillons sur les détails pour que vous soyez parfaitement prêts le jour J.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 bg-gradient-to-br from-gray-100 to-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gris-perle mb-6">Prêt à faire le premier pas ?</h2>
          <p className="text-xl text-gris-perle mb-8 max-w-2xl mx-auto">
            Contactez-nous dès aujourd&apos;hui pour réserver votre premier cours ou pour obtenir plus d&apos;informations sur nos services.
          </p>
          <Link 
            href="/contact" 
            className="inline-block bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </div>
  );
}
