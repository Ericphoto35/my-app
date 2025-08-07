import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Première Danse Mariage Rennes - Cours de Danse pour Mariés en Bretagne',
  description: 'Apprenez votre première danse de mariage à Rennes avec nos professeurs experts. Cours personnalisés pour couples en Bretagne. Réservez votre cours dès maintenant.',
  keywords: 'première danse mariage Rennes, cours danse mariage Bretagne, chorégraphie mariage Rennes, professeur danse mariage Ille-et-Vilaine',
};

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section - Full Screen */}
      <section 
        className="relative w-full h-screen flex items-center justify-center"
        style={{
          backgroundImage: 'url(/images/pexels-fotographiya-wedding-photography-823737813-30215312.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Overlay pour améliorer la lisibilité du texte */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        {/* Contenu centré */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Première Danse Mariage Rennes
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 drop-shadow-md">
            Cours de Danse en Bretagne
          </p>
          <p className="text-lg md:text-xl text-white mb-10 max-w-2xl mx-auto drop-shadow-md">
            Apprenez votre première danse de mariage à Rennes avec nos professeurs experts. Cours personnalisés pour couples en Bretagne, chorégraphies sur mesure pour votre jour J.
          </p>
          <Link 
            href="/cours" 
            className="inline-block bg-white hover:bg-gray-100 text-gris-ardoise font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
          >
            Découvrir nos cours
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full py-16 bg-blanc-ivoire">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-ardoise mb-12">Nos services de première danse mariage à Rennes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 relative mb-4 rounded-md overflow-hidden">
                <Image
                  src="/images/pexels-photography-maghradze-ph-1659410-33094364.jpg"
                  alt="Cours particuliers"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3 className="text-xl font-semibold text-gris-ardoise mb-2">Cours particuliers première danse</h3>
              <p className="text-gris-ardoise mb-4">
                Cours de première danse mariage personnalisés à Rennes. Apprenez en couple avec nos professeurs experts en Bretagne, adaptés à votre niveau et style.
              </p>
              <Link 
                href="/cours#particuliers" 
                className="text-gris-ardoise hover:text-blanc-perle font-medium transition-colors duration-300"
              >
                En savoir plus →
              </Link>
            </div>
            
            {/* Service 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 relative mb-4 rounded-md overflow-hidden">
                <Image
                  src="/images/pexels-breno-cardoso-149064345-14148081.jpg"
                  alt="Cours en groupe"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3 className="text-xl font-semibold text-gris-ardoise mb-2">Cours en groupe mariage Bretagne</h3>
              <p className="text-gris-ardoise mb-4">
                Rejoignez d&apos;autres couples à Rennes dans une ambiance conviviale pour apprendre votre première danse de mariage. Cours collectifs en Bretagne.
              </p>
              <Link 
                href="/cours#groupe" 
                className="text-gris-ardoise hover:text-blanc-perle font-medium transition-colors duration-300"
              >
                En savoir plus →
              </Link>
            </div>
            
            {/* Service 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 relative mb-4 rounded-md overflow-hidden">
                <Image
                  src="/images/pexels-becerragoveaphoto-6032061.jpg"
                  alt="Chorégraphie personnalisée"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3 className="text-xl font-semibold text-gris-ardoise mb-2">Chorégraphie mariage Rennes</h3>
              <p className="text-gris-ardoise mb-4">
                Créez une chorégraphie de première danse unique sur votre musique à Rennes. Professeurs de danse mariage en Bretagne pour un moment inoubliable.
              </p>
              <Link 
                href="/cours#choregraphie" 
                className="text-gris-ardoise hover:text-blanc-perle font-medium transition-colors duration-300"
              >
                En savoir plus →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="w-full py-16 bg-blanc-perle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-ardoise mb-12">Pourquoi choisir nos cours de première danse à Rennes ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-ardoise mb-3">Expertise locale en Bretagne</h3>
              <p className="text-gris-ardoise">
                Nos professeurs de danse mariage à Rennes possèdent une expertise reconnue en Bretagne. Spécialisés dans l&apos;enseignement de la première danse de mariage, ils accompagnent les couples depuis plus de 10 ans dans la région rennaise et en Ille-et-Vilaine.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-ardoise mb-3">Méthode personnalisée</h3>
              <p className="text-gris-ardoise">
                Chaque cours de première danse mariage à Rennes est adapté à votre niveau, votre style musical et vos préférences. Que vous soyez débutants ou danseurs confirmés, nous créons une chorégraphie unique qui vous ressemble pour votre mariage en Bretagne.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-ardoise mb-3">Proximité et flexibilité</h3>
              <p className="text-gris-ardoise">
                Situés au cœur de Rennes, nos cours de danse mariage sont facilement accessibles. Nous proposons des horaires flexibles et des formules adaptées aux couples qui préparent leur mariage en Bretagne, avec possibilité de cours le soir et le weekend.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-ardoise mb-3">Résultats garantis</h3>
              <p className="text-gris-ardoise">
                Nos élèves de première danse mariage à Rennes témoignent de leur satisfaction. Grâce à notre pédagogie bienveillante et progressive, vous serez prêts à briller lors de votre première danse de mariage en Bretagne, quel que soit votre niveau de départ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dance Styles Section */}
      <section className="w-full py-16 bg-blanc-ivoire">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-ardoise mb-12">Nos styles de danse pour mariage en Bretagne</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gris-ardoise mb-3">Salsa</h3>
              <p className="text-gris-ardoise">
                La salsa apporte passion et énergie à votre première danse mariage à Rennes. Sensuelle et rythmique, elle convient parfaitement aux couples qui souhaitent une chorégraphie dynamique et chaleureuse pour leur mariage en Bretagne.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gris-ardoise mb-3">Bachata</h3>
              <p className="text-gris-ardoise">
                La bachata séduit par sa douceur et son romantisme. Nos cours de bachata à Rennes permettent aux couples de créer une première danse intime et élégante, parfaite pour exprimer votre amour lors de votre mariage en Bretagne.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Coverage Area Section */}
      <section className="w-full py-16 bg-blanc-perle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-ardoise mb-8">Notre zone d&apos;intervention en Bretagne</h2>
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-lg text-gris-ardoise mb-6">
              Basés à Rennes, nous proposons nos cours de première danse mariage dans toute l&apos;Ille-et-Vilaine et la Bretagne. Que vous organisiez votre mariage à Rennes, Saint-Malo, Fougères, Vitré ou dans les communes environnantes, nos professeurs de danse se déplacent pour vous offrir des cours personnalisés.
            </p>
            <p className="text-gris-ardoise">
              <strong>Villes desservies :</strong> Rennes, Saint-Malo, Fougères, Vitré, Redon, Dinard, Cancale, Combourg, Dol-de-Bretagne, et toutes les communes d&apos;Ille-et-Vilaine pour vos cours de première danse mariage en Bretagne.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-16 bg-blanc-ivoire">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-ardoise mb-12">Questions fréquentes sur la première danse mariage à Rennes</h2>
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-ardoise mb-3">Combien de temps avant le mariage faut-il commencer les cours à Rennes ?</h3>
              <p className="text-gris-ardoise">
                Nous recommandons de commencer vos cours de première danse mariage à Rennes au moins 2-3 mois avant votre mariage en Bretagne. Cela vous laisse suffisamment de temps pour apprendre, répéter et vous sentir à l&apos;aise avec votre chorégraphie le jour J.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-ardoise mb-3">Combien coûtent les cours de première danse mariage à Rennes ?</h3>
              <p className="text-gris-ardoise">
                Nos tarifs pour les cours de première danse mariage à Rennes varient selon la formule choisie. Nous proposons des forfaits adaptés aux couples en Bretagne, avec des cours particuliers ou en groupe. Contactez-nous pour un devis personnalisé.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-ardoise mb-3">Faut-il avoir de l&apos;expérience en danse pour apprendre sa première danse mariage ?</h3>
              <p className="text-gris-ardoise">
                Absolument pas ! Nos cours de première danse mariage à Rennes sont spécialement conçus pour les débutants. Nos professeurs en Bretagne s&apos;adaptent à votre niveau et vous guident pas à pas pour créer une belle chorégraphie, même sans expérience préalable.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-ardoise mb-3">Peut-on choisir notre musique pour la première danse mariage à Rennes ?</h3>
              <p className="text-gris-ardoise">
                Bien sûr ! Nous créons votre chorégraphie de première danse mariage sur la musique de votre choix. Nos professeurs à Rennes analysent votre chanson et adaptent les mouvements au rythme et au style musical pour votre mariage en Bretagne.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 bg-gradient-to-br from-gray-100 to-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gris-ardoise mb-6">Prêt à faire le premier pas ?</h2>
          <p className="text-xl text-gris-ardoise mb-8 max-w-2xl mx-auto">
            Contactez-nous dès aujourd&apos;hui pour réserver votre premier cours ou pour obtenir plus d&apos;informations sur nos services.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/contact" 
              className="inline-block bg-blanc-neige hover:bg-blanc-perle text-gris-ardoise font-bold py-3 px-6 rounded-lg transition-colors duration-300"
            >
              Nous contacter
            </Link>
            <Link 
              href="/cours" 
              className="inline-block bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Voir nos cours
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
