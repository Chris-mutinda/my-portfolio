
import ProjectCard from './ProjectCard'

function Projects() {
  const projects = [
    {
      title: 'Personal Portfolio Website',
      description:
        'A responsive personal portfolio website showcasing my professional background, technical skills and software development projects.',
      image:
        'https://placehold.co/600x400/0f172a/22d3ee?text=Portfolio+Website',
      technologies: ['React', 'JavaScript', 'Tailwind CSS'],
      githubUrl: 'https://github.com/Chris-mutinda/Portfolio-website',
      liveUrl: '',
    },
    {
      title: 'Student Management System',
      description:
        'A web-based system designed to manage student records, academic information and other student-related activities.',
      image:
        'https://placehold.co/600x400/0f172a/22d3ee?text=Student+Management',
      technologies: ['Python', 'Django', 'PostgreSQL'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      title: 'Task Management Application',
      description:
        'A simple application for creating, organising and tracking daily tasks, with the ability to manage task progress.',
      image:
        'https://placehold.co/600x400/0f172a/22d3ee?text=Task+Management',
      technologies: ['Python', 'SQLite', 'Tkinter'],
      githubUrl: '',
      liveUrl: '',
    },
    {
        title: 'Library Management System',
        description:
            'A web-based system designed to manage library resources, including book inventory, member records and borrowing activities.',
        image:
            'https://placehold.co/600x400/0f172a/22d3ee?text=Library+Management',
        technologies: ['Python', 'Django', 'MySQL'],
        githubUrl: '',
        liveUrl: '',
    },
  ]

  return (
    <section id="projects" className="bg-slate-900 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold mb-3">
            MY RECENT WORK
          </p>

          <h2 className="text-4xl font-bold text-white">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Some of the projects I have worked on.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects
