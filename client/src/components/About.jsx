function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-800 text-white flex items-center justify-center px-6"
    >
      <div className="max-w-4xl">
        <h2 className="text-4xl font-bold text-cyan-400 mb-8 text-center">
          About Me
        </h2>

        <p className="text-lg leading-8 text-gray-300 text-center">
          I'm <strong>Satwik Prabhu</strong>, a B.Tech Information Science &
          Engineering student at NMAM Institute of Technology.
        </p>

        <p className="text-lg leading-8 text-gray-300 mt-6 text-center">
          I enjoy building full-stack web applications using the MERN stack,
          exploring AI, and creating modern user experiences.
        </p>
      </div>
    </section>
  );
}

export default About;