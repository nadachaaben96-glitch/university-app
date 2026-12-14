
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="main">
      <h1 className="page-title">Page introuvable</h1>

      <p>La page demandée n'existe pas.</p>

      <Link to="/">Retour à l'accueil</Link>
    </main>
  );
}

export default NotFound;
