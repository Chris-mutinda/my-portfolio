
function SkillCard({ name, level }) {
  return (
    <div>

      {/* Skill Name and Percentage */}
      <div className="flex justify-between mb-2">

        <span className="text-gray-300 font-medium">
          {name}
        </span>

        <span className="text-cyan-400 text-sm">
          {level}%
        </span>

      </div>

      {/* Progress Bar Background */}
      <div className="w-full bg-slate-700 rounded-full h-2">

        {/* Progress Bar Fill */}
        <div
          className="bg-cyan-400 h-2 rounded-full transition-all duration-500"
          style={{ width: `${level}%` }}
          role="progressbar"
          aria-valuenow={level}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label={`${name} proficiency`}
        >
        </div>

      </div>

    </div>
  )
}

export default SkillCard
