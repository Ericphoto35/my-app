import Image from 'next/image';

export const metadata = {
  title: 'À propos - DanseTonMariage',
  description: 'Découvrez notre histoire, notre équipe et notre passion pour la danse de mariage',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-bleu-ciel py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gris-perle mb-6">À propos de nous</h1>
          <p className="text-xl text-gris-perle max-w-3xl mx-auto">
            Découvrez l&apos;histoire de DanseTonMariage, notre passion pour la danse et notre engagement à créer des moments inoubliables pour votre mariage.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="w-full py-16 bg-blanc-casse">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/qrm facebook.png"
                  alt="Les fondateurs de DanseTonMariage"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gris-perle mb-4">Notre histoire</h2>
              <p className="text-gris-perle mb-4">
                DanseTonMariage est né d&apos;une passion partagée pour la danse et d&apos;une vision : aider les couples à vivre pleinement le moment magique de leur première danse de mariage.
              </p>
              <p className="text-gris-perle mb-4">
                Fondée en 2020 par Eric et Clémentine, deux danseurs professionnels ayant plus de 15 ans d&apos;expérience dans l&apos;enseignement de la danse, notre école s&apos;est rapidement imposée comme la référence pour les cours de danse spécialisés pour les mariages.
              </p>
              <p className="text-gris-perle mb-6">
                Notre approche unique combine technique, créativité et bienveillance pour vous permettre d&apos;apprendre à votre rythme et de créer une chorégraphie qui vous ressemble.
              </p>
              <a 
                href="https://www.quericomambo.fr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-peche text-gris-perle px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Découvrir Quericomambo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="w-full py-16 bg-rose-poudre">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-perle mb-12">Nos valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-16 w-16 bg-peche rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gris-perle" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Passion</h3>
              <p className="text-gris-perle">
                Nous mettons tout notre cœur dans chaque cours pour transmettre notre amour de la danse et vous aider à créer un moment magique.
              </p>
            </div>
            
            {/* Value 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-16 w-16 bg-peche rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gris-perle" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Personnalisation</h3>
              <p className="text-gris-perle">
                Chaque couple est unique, c&apos;est pourquoi nous adaptons nos cours à votre personnalité, vos préférences et votre niveau.
              </p>
            </div>
            
            {/* Value 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-16 w-16 bg-peche rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gris-perle" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-2">Excellence</h3>
              <p className="text-gris-perle">
                Nous visons l&apos;excellence dans tout ce que nous faisons, de la qualité de nos cours à l&apos;accompagnement personnalisé de chaque couple.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="w-full py-16 bg-blanc-casse">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-perle mb-12">Notre équipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-48 w-48 relative rounded-full overflow-hidden mx-auto mb-4">
                <Image
                  src="/images/gem7.jpg"
                  alt="Marie, fondatrice et professeure de danse"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-1">Marie Dupont</h3>
              <p className="text-peche mb-3">Fondatrice & Professeure de danse</p>
              <p className="text-gris-perle">
                Danseuse professionnelle depuis plus de 15 ans, Marie est spécialisée en danses de salon et en chorégraphies personnalisées pour les mariages.
              </p>
            </div>
            
            {/* Team Member 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="h-48 w-48 relative rounded-full overflow-hidden mx-auto mb-4">
                <Image
                  src="/images/gem6.jpg"
                  alt="Pierre, fondateur et professeur de danse"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gris-perle mb-1">Pierre Martin</h3>
              <p className="text-peche mb-3">Fondateur & Professeur de danse</p>
              <p className="text-gris-perle">
                Champion de danse latine, Pierre apporte son expertise technique et sa créativité pour vous aider à briller sur la piste de danse.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="w-full py-16 bg-vert-sauge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gris-perle mb-12">Pourquoi nous choisir ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-perle mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-peche mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Expertise reconnue
              </h3>
              <p className="text-gris-perle">
                Notre équipe est composée de danseurs professionnels ayant une solide expérience dans l&apos;enseignement et la chorégraphie pour les mariages.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-perle mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-peche mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Approche sur mesure
              </h3>
              <p className="text-gris-perle">
                Nous créons des chorégraphies personnalisées qui correspondent à votre style, votre musique et votre niveau de confort.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-perle mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-peche mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Ambiance bienveillante
              </h3>
              <p className="text-gris-perle">
                Nous créons un environnement détendu et encourageant où vous pouvez apprendre sans pression et prendre confiance en vous.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gris-perle mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-peche mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Résultats garantis
              </h3>
              <p className="text-gris-perle">
                Quel que soit votre niveau de départ, nous vous garantissons une progression visible et une chorégraphie dont vous serez fiers le jour J.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
