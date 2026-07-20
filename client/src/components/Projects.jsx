import { useEffect, useState } from "react";
import axios from "axios";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/projects")
      .then((response) => {
        setProjects(response.data);
      })
      .catch((error) => {
        console.error("Error fetching projects:", error);
      });
  }, []);

  return (
    <section
      id="projects"
      className="min-h-screen bg-slate-800 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          My Projects
        </h2>

        {projects.length === 0 ? (
          <p className="text-center text-gray-400">
            No projects found.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project._id}
                className="bg-slate-900 rounded-xl shadow-lg p-6 hover:scale-105 transition duration-300"
              >
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-4">
                  {project.description}
                </p>

                <h4 className="font-semibold mb-2">
                  Technologies
                </h4>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-cyan-500 text-black px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-5 py-2 rounded-lg"
                >
                  View on GitHub
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;