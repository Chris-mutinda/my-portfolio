
import SkillCard from './SkillCard'

function Skills() {

  // Skills data organized into categories
  const skillCategories = [
    {
      title: 'Programming & Web Development',
      skills: [
        { name: 'HTML & CSS', level: 90 },
        { name: 'JavaScript', level: 75 },
        { name: 'React', level: 70 },
        { name: 'Python', level: 85 },
        { name: 'Git & Github', level: 90 },
        { name: 'Django', level: 80 },
      ],
    },

    {
      title: 'Database Management',
      skills: [
        { name: 'MySQL', level: 80 },
        { name: 'PostgreSQL', level: 70 },
        { name: 'SQLite', level: 85 },
      ],
    },

    {
      title: 'IT Support & Networking',
      skills: [
        { name: 'Computer Hardware', level: 90 },
        { name: 'Networking', level: 80 },
        { name: 'Technical Support', level: 90 },
      ],
    },

    {
      title: 'Data Analysis & AI',
      skills: [
        { name: 'Data Analysis', level: 80 },
        { name: 'Data Annotation', level: 90 },
        { name: 'AI Model Evaluation', level: 80 },
      ],
    },

    {
        title: 'Software Development & Tools',
        skills: [
            {name: 'VS code', level: 95 },
            {name: 'Postman', level: 90 },
            
        ]
    }
  ]

  return (
    <section
      id="skills"
      className="bg-slate-950 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold mb-3">
            MY EXPERTISE
          </p>

          <h2 className="text-4xl font-bold text-white">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Technologies and tools I work with.
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-2 gap-8">

          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-xl p-8"
            >

              <h3 className="text-xl font-bold text-cyan-400 mb-6">
                {category.title}
              </h3>

              <div className="space-y-6">

                {category.skills.map((skill, skillIndex) => (
                  <SkillCard
                    key={skillIndex}
                    name={skill.name}
                    level={skill.level}
                  />
                ))}

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Skills
