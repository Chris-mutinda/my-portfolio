
function HighlightCard({ title, description, institution }) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">

      <h4 className="text-cyan-400 text-xl font-bold mb-3">
        {title}
      </h4>

      <p className="text-white font-semibold">
        {description}
      </p>

      <p className="text-gray-400 text-sm mt-2">
        {institution}
      </p>

    </div>
  )
}

export default HighlightCard
