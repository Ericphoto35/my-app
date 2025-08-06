export default function Footer() {
  return (
    <footer className="bg-vert-sauge text-gris-perle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between">
          <div className="mb-6 md:mb-0">
            <h2 className="text-xl font-bold">DanseTonMariage</h2>
            <p className="mt-2">Apprenez à danser pour votre mariage</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Contact</h3>
            <p>Email: contact@enemariage.fr</p>
            <p>Téléphone: 07 61 46 18 92</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gris-perle pt-4 text-center">
          <p>&copy; {new Date().getFullYear()} DanseTonMariage. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
