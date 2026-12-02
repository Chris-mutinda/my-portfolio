
import { useState } from 'react'

function Contact() {
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    setStatus(
      'Your message details have been captured in this demo. Email delivery is not connected yet.'
    )

    event.target.reset()
  }

  return (
    <section id="contact" className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-bold text-white">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Have a project or opportunity? Let's talk.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact information */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              Let's Build Something Great.
            </h3>

            <p className="text-gray-400 leading-relaxed mb-10">
              I am open to software development projects,
              IT opportunities, collaborations and professional
              networking. Feel free to get in touch.
            </p>

            {/* Email */}
            <div className="flex items-start gap-4 mb-7">
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-cyan-400 text-xl">✉</span>
              </div>

              <div>
                <h4 className="text-white font-semibold">
                  Email
                </h4>
                <p className="text-gray-400">
                  chrismutinda292@gmail.com
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 mb-7">
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-cyan-400 text-xl">☎</span>
              </div>

              <div>
                <h4 className="text-white font-semibold">
                  Phone
                </h4>
                <p className="text-gray-400">
                  +254 784482131
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4 mb-10">
              <div className="bg-slate-800 p-3 rounded-lg">
                <span className="text-cyan-400 text-xl">⌖</span>
              </div>

              <div>
                <h4 className="text-white font-semibold">
                  Location
                </h4>
                <p className="text-gray-400">
                  Kenya
                </p>
              </div>
            </div>

            {/* Social links */}
            <h4 className="text-white font-semibold mb-4">
              Connect with me
            </h4>

            <div className="flex gap-4">
              <a
                href="https://github.com/Chris-mutinda"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 text-cyan-400 px-5 py-3 rounded-lg hover:bg-cyan-500 hover:text-slate-950 transition"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/christopher-mutinda-969623231/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 text-cyan-400 px-5 py-3 rounded-lg hover:bg-cyan-500 hover:text-slate-950 transition"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-gray-300 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  placeholder="Enter message subject"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-cyan-500 text-slate-950 font-bold py-3 rounded-lg hover:bg-cyan-400 transition"
              >
                Send Message
              </button>

              {status && (
                <p className="text-cyan-400 text-sm" role="status">
                  {status}
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
