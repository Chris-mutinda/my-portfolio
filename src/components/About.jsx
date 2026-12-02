
import HighlightCard from './HighlightCard'

function About() {

  // Information displayed in our cards
  const highlights = [
    {
      title: 'Education',
      description: 'Bachelor of Business Information Technology',
      institution: 'Technical University of Mombasa',
    },
    {
      title: 'Development',
      description: 'Software & Web Development',
      institution: 'Building modern digital applications',
    },
    {
      title: 'IT Support',
      description: 'Technical Support',
      institution: 'Hardware, software and networking',
    },
    {
      title: 'Data & AI',
      description: 'Data Analysis & AI Training',
      institution: 'Data annotation and AI evaluation',
    },
  ]

  return (
    <section id="about" className="bg-slate-900 py-24 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold mb-3">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-bold text-white">
            About <span className="text-cyan-400">Me</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Column */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">
              Software Developer & IT Professional
            </h3>

            <p className="text-gray-400 leading-relaxed mb-5">
              I am an IT professional with a background in
              Business Information Technology and a passion
              for developing practical digital solutions.
            </p>

            <p className="text-gray-400 leading-relaxed mb-5">
              My experience includes software development,
              web technologies, Python programming, IT
              technical support and data analysis.
            </p>

            <p className="text-gray-400 leading-relaxed mb-8">
              I also enjoy sharing knowledge and helping
              others develop their technical skills through
              practical learning and problem-solving.
            </p>

            <a
              href="#contact"
              className="inline-block bg-cyan-500 text-slate-950 font-semibold px-6 py-3 rounded-lg hover:bg-cyan-600 transition"
            >
              Let's Connect
            </a>
          </div>

          {/* Right Column */}
          <div className="grid sm:grid-cols-2 gap-6">

            {highlights.map((item, index) => (
              <HighlightCard
                key={index}
                title={item.title}
                description={item.description}
                institution={item.institution}
              />
            ))}

          </div>

        </div>
      </div>
    </section>
  )
}

export default About
