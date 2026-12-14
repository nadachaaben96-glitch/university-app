
import { useContext, useState } from "react";
import StudentContext from "../context/StudentContext";
import StudentForm from "../components/StudentForm";
import StudentCard from "../components/StudentCard";

function Etudiants() {
  const {
    etudiants,
    ajouterEtudiant,
    supprimerEtudiant,
    modifierEtudiant,
  } = useContext(StudentContext);

  const [filtre, setFiltre] = useState("Toutes");

  function modifierNom(id) {
    const etudiant = etudiants.find(
      (etudiant) => etudiant.id === id
    );

    const nouveauNom = window.prompt(
      "Saisir le nouveau nom :",
      etudiant.nom
    );

    if (nouveauNom !== null && nouveauNom.trim() !== "") {
      modifierEtudiant(id, { nom: nouveauNom });
    }
  }

  const etudiantsFiltres =
    filtre === "Toutes"
      ? etudiants
      : etudiants.filter(
          (etudiant) => etudiant.filiere === filtre
        );

  const filieres = [
    ...new Set(etudiants.map((etudiant) => etudiant.filiere)),
  ];

  return (
    <main className="main" id="etudiants">
      <h1 className="page-title">Gestion des étudiants</h1>

      <section className="form-section">
        <StudentForm onAjouterEtudiant={ajouterEtudiant} />
      </section>

      <section className="filter-section">
        <label htmlFor="filtre">Filtrer par filière :</label>

        <select
          id="filtre"
          value={filtre}
          onChange={(e) => setFiltre(e.target.value)}
        >
          <option value="Toutes">Toutes les filières</option>

          {filieres.map((filiere) => (
            <option key={filiere} value={filiere}>
              {filiere}
            </option>
          ))}
        </select>
      </section>

      <div className="students-container">
        {etudiantsFiltres.length > 0 ? (
          etudiantsFiltres.map((etudiant) => (
            <StudentCard
              key={etudiant.id}
              {...etudiant}
              onDelete={supprimerEtudiant}
              onEdit={modifierNom}
            />
          ))
        ) : (
          <p>Aucun étudiant trouvé.</p>
        )}
      </div>
    </main>
  );
}

export default Etudiants;
