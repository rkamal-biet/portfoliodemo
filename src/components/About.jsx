export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
          About Me
        </h2>
        <div className="w-20 h-1 bg-indigo-600 mx-auto mb-12 rounded-full"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-full aspect-square max-w-md mx-auto rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
              <span className="text-8xl font-bold text-indigo-300">JD</span>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              A dedicated developer building digital experiences
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              I'm a full-stack developer with 5+ years of experience building web applications
              that solve real-world problems. I specialize in React, Node.js, and modern
              JavaScript ecosystems.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to
              open-source projects, or writing technical blog posts to share knowledge with the
              developer community.
            </p>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-indigo-50 rounded-xl p-4">
                <div className="text-3xl font-bold text-indigo-600">5+</div>
                <div className="text-sm text-gray-600 mt-1">Years Exp</div>
              </div>
              <div className="bg-purple-50 rounded-xl p-4">
                <div className="text-3xl font-bold text-purple-600">50+</div>
                <div className="text-sm text-gray-600 mt-1">Projects</div>
              </div>
              <div className="bg-pink-50 rounded-xl p-4">
                <div className="text-3xl font-bold text-pink-600">30+</div>
                <div className="text-sm text-gray-600 mt-1">Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
