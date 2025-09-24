 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-800 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-blue-700 text-white p-3 rounded-full shadow-lg hover:opacity-80">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="#languages" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">💻</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="#contact" className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">📞</a>
      </div>

      {/* Hero Section with Background Image */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581090700227-4c4f50a7c4d6?auto=format&fit=crop&w=1350&q=80')",
        }}
      >
        <div className="bg-black bg-opacity-60 p-10 rounded-xl">
          <h1 className="text-5xl font-extrabold mb-4 text-white">
            Welcome to Programming World 🌐
          </h1>
          <p className="text-lg max-w-2xl mb-6 text-gray-200">
            Learn coding, explore languages, build projects, and become a tech creator.
          </p>
          <a
            href="#languages"
            className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-200 transition"
          >
            Start Learning
          </a>
        </div>
      </section>

      {/* Programming Languages Section */}
      <section id="languages" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Popular Languages</h2>
          <p className="text-gray-500 mb-12">Master coding with these powerful languages.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🌐 JavaScript</h3>
              <p>Powering the web with interactive features and apps.</p>
            </div>
            <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🐍 Python</h3>
              <p>Great for beginners, AI, data science, and automation.</p>
            </div>
            <div className="p-6 bg-yellow-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">☕ Java</h3>
              <p>Widely used for enterprise, Android apps, and backend systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tutorials Section */}
      <section id="tutorials" className="py-20 px-6 bg-gradient-to-r from-blue-100 to-green-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Tutorials & Guides</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Step-by-step tutorials to make coding simple and fun.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-lg shadow">📘 Web Development Basics</div>
            <div className="p-6 bg-white rounded-lg shadow">📙 Python for Beginners</div>
            <div className="p-6 bg-white rounded-lg shadow">📗 Build Your First App</div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Student Projects</h2>
          <p className="text-gray-500 mb-12">Hands-on projects that boost your learning.</p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-blue-50 rounded-lg shadow">🌍 Portfolio Website</div>
            <div className="p-6 bg-green-50 rounded-lg shadow">📊 Data Visualization</div>
            <div className="p-6 bg-yellow-50 rounded-lg shadow">🤖 AI Chatbot</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="mb-8 text-gray-600">We’d love to help you on your coding journey.</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">
              📧 Email:{" "}
              <a href="mailto:info@programminghub.com" className="text-blue-700">
                info@programminghub.com
              </a>
            </p>
            <p className="text-lg">
              📱 Phone:{" "}
              <a href="tel:+1234567890" className="text-blue-700">
                +1 234 567 890
              </a>
            </p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-400 p-3 rounded-lg w-full"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-400 p-3 rounded-lg w-full"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="border border-gray-400 p-3 rounded-lg w-full"
            ></textarea>
            <button
              type="submit"
              className="bg-blue-700 text-white py-3 px-6 rounded-full hover:bg-blue-800 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Programming Hub. All rights reserved.</p>
        <p>📧 info@programminghub.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
