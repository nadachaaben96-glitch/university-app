
import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import StudentContext from "../context/StudentContext";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find(
    (etudiant) => etudiant.id === Number(id)
  );

  if (!etudiant) {
    return (
      <main className="main">
        <h1>Étudiant introuvable</h1>
        <Link to="/etudiants">Retour aux étudiants</Link>
      </main>
    );
  }

  return (
    <main className="main">
      <h1 className="page-title">Détails de l'étudiant</h1>

      <section className="form-section">
        <h2>{etudiant.nom}</h2>

        <p><strong>Email :</strong> {etudiant.email}</p>
        <p><strong>Téléphone :</strong> {etudiant.telephone}</p>
        <p><strong>Filière :</strong> {etudiant.filiere}</p>
        <p><strong>Année :</strong> {etudiant.annee}</p>
        <p><strong>Groupe :</strong> {etudiant.groupe}</p>
        <p><strong>Ville :</strong> {etudiant.ville}</p>

        <Link to="/etudiants">Retour à la liste</Link>
      </section>
    </main>
  );
}

export default DetailEtudiant;
