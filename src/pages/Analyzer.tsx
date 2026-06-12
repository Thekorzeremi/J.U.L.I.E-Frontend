import { useState } from "react";
import { Link } from "react-router-dom";

interface PredictionResponse {
  text: string;
  categorie_predite: string;
  confidence: string;
}

export default function Analyzer() {
  const [ticketText, setTicketText] = useState<string>("");
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const handleAnalyse = async () => {
    if (!ticketText.trim()) {
      alert("Ajoute un texte avant de lancer l'analyse !");
      return;
    }

    //setLoading(true);
    //setError(false);
    //setResult("Calcul en cours...");

    try {
      const response = await fetch("https://thekorzeremi-j-u-l-i-e.hf.space/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: ticketText }),
      });

      if (!response.ok) {
        throw new Error("Erreur serveur");
      }

      const data: PredictionResponse = await response.json();
      setResult(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setResult(null);
      setError(true);
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 p-8 rounded-3xl shadow-2xl max-w-lg w-full border border-gray-800">
      <Link
        to="/"
        className="text-gray-500 text-xs hover:text-gray-300 mb-4 inline-flex items-center gap-1"
      >
        ← Go back to Home
      </Link>

      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white">Message analyzer</h2>
        <p className="text-sm text-gray-400 mt-2">
           Enter your text to test it
        </p>
      </div>

      <div className="space-y-5">
        <textarea
          value={ticketText}
          onChange={(e) => setTicketText(e.target.value)}
          rows={4}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-200 placeholder-gray-500 text-sm resize-none"
          placeholder="Example : I try to send a mail with my PC but it fails..."
        />
        <button
          onClick={handleAnalyse}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition shadow-lg shadow-blue-900/20 disabled:bg-gray-800"
        >
          {loading ? "Analysis..." : "Run the analysis"}
        </button>
      </div>

      {result && (
        <div className="mt-8 p-5 rounded-2xl bg-gray-800/50 border border-gray-700">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">
            Résultat
          </h3>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-gray-300">Categorie :</span>
            <span
              className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                error
                  ? "bg-red-950 text-red-300"
                  : "bg-emerald-950 text-emerald-300"
              }`}
            >
              {result.categorie_predite}
            </span>
             <span className="text-gray-300">Confidence :</span>
            <span
              className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                error
                  ? "bg-red-950 text-red-300"
                  : "bg-emerald-950 text-emerald-300"
              }`}
            >
              {result.confidence}
            </span>

          </div>
        </div>
      )}
    </div>
  );
}
