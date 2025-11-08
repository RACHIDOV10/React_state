import Compteur from './Compteur';
import MessageBouton from './MessageBouton';
import FormulaireNom from './FormulaireNom';
import CompteurEffet from './CompteurEffet';
import TexteDynamique from './TexteDynamique';

function App() {
  return (
    <div>
      <Compteur />
      <MessageBouton />
      <FormulaireNom />
      <CompteurEffet />

      <h1>Exercice 1 : Affichage dynamique</h1>
      <TexteDynamique />

    </div>
  );
}

export default App;
