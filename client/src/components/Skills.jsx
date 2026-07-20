function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Python",
    "Java",
    "Git",
    "GitHub",
    "Docker"
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-slate-900 text-white px-6 py-20"
    >
      <h2 className="text-4xl font-bold text-center text-cyan-400 mb-12">
        Skills
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-slate-800 rounded-xl p-6 text-center shadow-lg hover:bg-cyan-500 hover:text-black transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;