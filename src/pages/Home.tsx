import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="max-w-4xl w-full text-center px-4">
      <div className="flex flex-col m-auto mb-6 inline-block p-3 bg-blue-600/10 rounded-2xl border border-blue-500/20 text-4xl font-extrabold w-fit">
        <span>🤖</span>
        <span className="">J.U.L.I.E</span>
      </div>
      <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
        AI for your{" "}
        <span className="text-blue-500">messages and tickets.</span>
      </h1>
      <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
        Analyze, sort, and prioritize your customer tickets or HR messages in an
        instant with our high-performance deep learning engine.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-12 text-left">
        <div className="p-6 bg-gray-900 rounded-2xl border border-gray-800">
          <h3 className="text-blue-400 font-bold mb-2">⚡ Classification</h3>
          <p className="text-gray-500 text-sm">
            Automatic sorting by topic and intent in real time.
          </p>
        </div>
        <div className="p-6 bg-gray-900 rounded-2xl border border-gray-800">
          <h3 className="text-purple-400 font-bold mb-2">🎭 Emotions</h3>
          <p className="text-gray-500 text-sm">
            Detecting users' emotional distress.
          </p>
        </div>
        <div className="p-6 bg-gray-900 rounded-2xl border border-gray-800">
          <h3 className="text-emerald-400 font-bold mb-2">🚀 API Ready</h3>
          <p className="text-gray-500 text-sm">
            FastAPI server ready for industrial integration.
          </p>
        </div>
      </div>

      <Link
        to="/analyzer"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-blue-900/40"
      >
        Try J.U.L.I.E now
      </Link> 
    </div>
  );
}
