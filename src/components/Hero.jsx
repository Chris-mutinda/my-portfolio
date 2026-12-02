
function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-slate-950 px-6 pt-24"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-cyan-400 font-semibold mb-4">
            Hello, I'm
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Christopher Mutinda
          </h1>

          <h2 className="text-xl md:text-3xl text-cyan-400 font-semibold mb-6">
            Software Developer & IT Professional
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            I build modern web applications and digital solutions.
            I have experience in software development, technical
            support, Python programming and data analysis.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">

            <a
              href="#projects"
              className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-semibold px-6 py-3 rounded-lg transition"
            >
              View My Projects
            </a>

            <a
              href="#contact"
              className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 px-6 py-3 rounded-lg transition"
            >
              Contact Me
            </a>

          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="flex justify-center">

          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-cyan-400 overflow-hidden shadow-lg shadow-cyan-500/20">

            <img
              src="/images/profile.jpg"
              alt="Christopher Mutinda"
              className="w-full h-full object-cover"
            />

          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
