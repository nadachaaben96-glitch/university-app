
import { useState } from "react";
import StudentContext from "./StudentContext";
import etudiantsInitiaux from "../data/student";

function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      id: Date.now(),
      nom: nouvelEtudiant.prenom + " " + nouvelEtudiant.nom,
      email: nouvelEtudiant.email,
      telephone: nouvelEtudiant.telephone,
      filiere: nouvelEtudiant.filiere,
      annee: nouvelEtudiant.anneeEtude,
      groupe: nouvelEtudiant.groupe,
      ville: nouvelEtudiant.ville,
      photo: nouvelEtudiant.image || "/images/moi.jpg",
    };

    setEtudiants([...etudiants, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants(
      etudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  function modifierEtudiant(id, nouvellesDonnees) {
    setEtudiants(
      etudiants.map((etudiant) =>
        etudiant.id === id
          ? { ...etudiant, ...nouvellesDonnees }
          : etudiant
      )
    );
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        ajouterEtudiant,
        supprimerEtudiant,
        modifierEtudiant,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;
