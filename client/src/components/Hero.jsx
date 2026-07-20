import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="min-h-screen bg-slate-900 text-white flex items-center justify-center px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <h3 className="text-cyan-400 text-xl mb-2">
            👋 Hello, I'm
          </h3>

          <h1 className="text-6xl font-bold mb-4">
            Satwik Prabhu
          </h1>

          <h2 className="text-3xl text-gray-300 mb-6">
            Full Stack MERN Developer
          </h2>

          <p className="text-gray-400 leading-8 mb-8">
            Passionate about building modern web applications,
            exploring Artificial Intelligence, and solving
            real-world problems using technology.
          </p>

          <div className="flex gap-4">
            <button className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-600 transition">
              View Projects
            </button>

            <button className="border border-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-500 transition">
              Download Resume
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Satwik Prabhu"
            className="w-80 h-80 rounded-full object-cover border-4 border-cyan-400 shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;