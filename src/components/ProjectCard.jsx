
function ProjectCard({ project }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-cyan-400 transition duration-300 group">

      {/* Project image */}
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-52 object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* Project details */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3">
          {project.title}
        </h3>

        <p className="text-gray-400 leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Technology tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((technology, index) => (
            <span
              key={index}
              className="bg-slate-800 text-cyan-400 text-sm px-3 py-1 rounded-full"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project links */}
        <div className="flex gap-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-cyan-400 font-medium transition"
            >
              GitHub →
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 font-medium transition"
            >
              Live Demo →
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
