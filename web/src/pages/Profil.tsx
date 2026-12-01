import { NON_AFFILIATION } from "../components/Footer";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../lib/auth";

export default function Profil() {
  const { token, me, login, logout } = useAuth();
  const [error, setError] = useState("");

  const btn = "block w-full rounded-lg px-4 py-3 text-center";

  return (
    <main className="mx-auto max-w-xl px-4 pt-6">
      <h1 className="font-titre text-2xl">Profil</h1>

      {!token && (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-vert-500">Connectez-vous avec votre compte Pi, c'est la seule connexion.</p>
          <button
            onClick={() => login().catch((e: unknown) => setError(e instanceof Error && e.message ? e.message : "Connexion Pi impossible. Ouvrez l'application dans Pi Browser."))}
            className={`${btn} bg-vert-700 text-ivoire`}
          >
            Se connecter avec Pi
          </button>
          <p className="text-center text-xs text-vert-500">{NON_AFFILIATION}</p>
        </div>
      )}

      {token && (
        <div className="mt-4 space-y-3">
          <p className="rounded-xl bg-pierre-100 p-4 text-sm">
            Connecté : <strong>{me?.username ?? "…"}</strong>
            {me?.isAdmin && <span className="ml-2 rounded-full bg-vert-700 px-2 py-0.5 text-xs text-ivoire">Administrateur</span>}
          </p>
          {me?.isAdmin && (
            <Link to="/admin" className={`${btn} bg-piVert text-white`}>
              Administration
            </Link>
          )}
          <Link to="/mes-devis" className={`${btn} border border-pierre-300 bg-white`}>
            Mes devis
          </Link>
          <Link to="/mes-commandes" className={`${btn} border border-pierre-300 bg-white`}>
            Mes commandes
          </Link>
          <button onClick={logout} className={`${btn} border border-pierre-300`}>
            Se déconnecter
          </button>
        </div>
      )}

      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
    </main>
  );
}
