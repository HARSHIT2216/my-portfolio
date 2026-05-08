export default function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Website",
      tech: "React.js, HTML, CSS, Bootstrap",
      description:
        "Responsive e-commerce frontend with reusable components and clean UI.",
    },
    {
      title: "Notes App",
      tech: "React.js, Local Storage",
      description:
        "Note-taking app with add, edit, and delete functionality using local storage.",
    },
    {
      title: "Weather App",
      tech: "React.js, REST API",
      description:
        "Weather application fetching real-time data from APIs with responsive design.",
    },
  ];

  const skills = [
    "React.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "Python",
    "Java",
    "MySQL",
    "Git & GitHub",
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <section className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl font-bold mb-4">Harshit Sonia</h1>
          <p className="text-xl text-gray-600 mb-6">
            MCA Graduate | React Developer | Frontend Enthusiast
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              className="px-6 py-3 bg-black text-white rounded-2xl shadow-md hover:scale-105 transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              className="px-6 py-3 bg-white border rounded-2xl shadow-md hover:scale-105 transition"
            >
              LinkedIn
            </a>

            <a
              href="#contact"
              className="px-6 py-3 bg-white border rounded-2xl shadow-md hover:scale-105 transition"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl shadow-md p-8">
            <h2 className="text-3xl font-semibold mb-4">About Me</h2>
            <p className="text-gray-700 leading-7">
              MCA graduate with internship experience in React.js development.
              Passionate about building responsive web applications and learning
              modern frontend technologies.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-8">
            <h2 className="text-3xl font-semibold mb-4">Skills</h2>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full bg-gray-200 text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-14">
        <h2 className="text-4xl font-bold mb-8 text-center">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h3 className="text-2xl font-semibold mb-2">
                {project.title}
              </h3>

              <p className="text-sm text-gray-500 mb-3">{project.tech}</p>

              <p className="text-gray-700 mb-5">{project.description}</p>

              <button className="px-4 py-2 rounded-xl border hover:bg-gray-100 transition">
                View Project
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-14">
        <div className="bg-white rounded-3xl shadow-md p-8">
          <h2 className="text-3xl font-semibold mb-4">Internship Experience</h2>

          <div>
            <h3 className="text-xl font-medium">
              Software Development Intern
            </h3>
            <p className="text-gray-500 mb-4">
              IndVibe Infotec Pvt. Ltd. | Jan 2023 - May 2023
            </p>

            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Developed responsive UI using React.js.</li>
              <li>Integrated REST APIs for dynamic data handling.</li>
              <li>Worked with GitHub and Agile workflow.</li>
              <li>Built reusable components using React Hooks.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-black text-white">
        <div className="max-w-5xl mx-auto px-6 py-14 text-center">
          <h2 className="text-4xl font-bold mb-4">Contact</h2>

          <p className="text-lg mb-2">📧 harshitsonia.2216@gmail.com</p>
          <p className="text-lg mb-2">📱 +91 9575204506</p>
          <p className="text-lg">📍 Khargone, Madhya Pradesh</p>
        </div>
      </section>
    </div>
  );
}
