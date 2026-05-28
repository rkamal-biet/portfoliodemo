const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online shopping platform with real-time inventory management, payment processing, and admin dashboard.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    color: 'from-indigo-500 to-blue-600',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative project management tool with Kanban boards, real-time updates, and team analytics.',
    tags: ['Next.js', 'Socket.io', 'MongoDB', 'Tailwind CSS'],
    color: 'from-purple-500 to-pink-600',
  },
  {
    title: 'AI Content Generator',
    description: 'An AI-powered platform that generates marketing copy, blog posts, and social media content using GPT models.',
    tags: ['Python', 'OpenAI', 'FastAPI', 'React'],
    color: 'from-teal-500 to-emerald-600',
  },
  {
    title: 'Real-Time Chat App',
    description: 'Messaging application with end-to-end encryption, file sharing, video calls, and group chat features.',
    tags: ['React', 'WebRTC', 'Firebase', 'Redis'],
    color: 'from-orange-500 to-red-600',
  },
  {
    title: 'Weather Dashboard',
    description: 'Interactive weather visualization dashboard with 7-day forecasts, historical data, and location-based alerts.',
    tags: ['React', 'D3.js', 'GraphQL', 'Mapbox'],
    color: 'from-cyan-500 to-blue-600',
  },
  {
    title: 'Fitness Tracker',
    description: 'Health and fitness tracking app with workout logging, progress charts, meal planning, and social features.',
    tags: ['React Native', 'Node.js', 'MongoDB', 'AWS'],
    color: 'from-rose-500 to-purple-600',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
          Featured Projects
        </h2>
        <div className="w-20 h-1 bg-indigo-600 mx-auto mb-4 rounded-full"></div>
        <p className="text-gray-600 text-center mb-12 max-w-xl mx-auto">
          A collection of projects that showcase my skills and experience
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-base group"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                <span className="text-white text-5xl font-bold opacity-30 group-hover:opacity-50 transition-base">
                  {project.title.charAt(0)}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
