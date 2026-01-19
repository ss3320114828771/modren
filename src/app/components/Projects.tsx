const projects = [
  {
    title: "Portfolio Website",
    description: "Next.js & Tailwind CSS portfolio",
  },
  {
    title: "Admin Dashboard",
    description: "React dashboard with modern UI",
  },
  {
    title: "Landing Page",
    description: "High-performance marketing site",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">
          Projects
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h4 className="text-xl font-semibold">{project.title}</h4>
              <p className="mt-2 text-gray-600">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}