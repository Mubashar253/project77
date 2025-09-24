export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white font-mono relative overflow-hidden">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-black/80 border-b border-pink-500/50 sticky top-0 z-50">
        <h1 className="text-2xl font-bold cyberpunk">CyberVerse</h1>
        <div className="flex gap-8 text-lg">
          <a href="#home" className="hover:text-pink-400">Home</a>
          <a href="#services" className="hover:text-pink-400">Services</a>
          <a href="#projects" className="hover:text-pink-400">Projects</a>
          <a href="#contact" className="hover:text-pink-400">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section id="home" className="flex flex-col justify-center items-center h-screen text-center">
        <h2 className="text-5xl md:text-6xl font-extrabold hologram">
          Malik Mubashar Hassan Nissona
        </h2>
        <p className="mt-4 text-gray-400 max-w-xl">
          Cyberpunk-inspired AI & Web Development with futuristic designs 🚀
        </p>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12 text-pink-400">Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["AI Automation", "Web Development", "Futuristic UI/UX"].map((service, i) => (
            <div key={i} className="p-6 border border-pink-500 rounded-xl glitch hover:scale-105 transition">
              <h3 className="text-2xl font-semibold">{service}</h3>
              <p className="mt-3 text-gray-300">Cutting-edge {service.toLowerCase()} for your needs.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12 text-pink-400">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Neon Dashboard", "Cyber Hub", "AI City"].map((project, i) => (
            <div key={i} className="p-6 rounded-xl bg-gradient-to-tr from-black to-gray-900 border border-pink-600 hover:scale-105 hover:shadow-pink-500/50 transition">
              <h3 className="text-2xl font-semibold mb-2">{project}</h3>
              <p className="text-gray-300">A {project.toLowerCase()} built with futuristic vibes.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-8 bg-black/80 text-center">
        <h2 className="text-4xl font-bold mb-12 text-pink-400">Contact Me</h2>
        <div className="flex flex-col items-center gap-6">
          <a
            href="mailto:hassanmubashar101@gmail.com"
            className="px-8 py-3 cyber-btn"
          >
            📧 hassanmubashar101@gmail.com
          </a>
          <a
            href="https://wa.me/923472750600"
            target="_blank"
            className="px-8 py-3 cyber-btn"
          >
            💬 WhatsApp: 0347-2750600
          </a>
        </div>
      </section>
    </main>
  );
}
