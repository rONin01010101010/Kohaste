export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-100 font-sans">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-zinc-200">
        <span className="font-semibold text-sm text-zinc-900 tracking-tight">
          Kohaste Consultations
        </span>
        <button className="bg-zinc-900 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-zinc-700 transition-colors">
          Contact Us
        </button>
      </header>

      {/* Hero */}
      <main className="flex flex-1 flex-col items-center justify-center text-center px-6 py-24">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 bg-zinc-900 text-white text-xs font-medium px-4 py-1.5 rounded-full mb-8 tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
          COMING SOON
        </span>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 leading-tight mb-3">
          Kohaste Consultations:
        </h1>
        <h2 className="text-4xl sm:text-5xl font-bold text-blue-600 leading-tight mb-8">
          Engineering the Future of IT.
        </h2>

        {/* Body */}
        <p className="max-w-md text-base text-zinc-500 leading-relaxed">
          We are building a new standard in IT strategy and digital
          transformation. Join our waitlist to be the first to know when we
          launch our ecosystem of enterprise solutions.
        </p>
      </main>

      {/* Footer */}
      <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-8 py-6 bg-white border-t border-zinc-200 gap-4">
        <div>
          <p className="text-sm font-semibold text-zinc-900">
            Kohaste Consultations
          </p>
          <p className="text-xs text-zinc-400 mt-0.5">
            © 2024 Kohaste Consultations. Engineering the Future of IT.
          </p>
        </div>
        <nav className="flex items-center gap-5 text-xs text-zinc-500">
          <a href="#" className="hover:text-zinc-900 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-zinc-900 transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-zinc-900 transition-colors">
            LinkedIn
          </a>
          <a href="#" className="hover:text-zinc-900 transition-colors">
            Global Support
          </a>
        </nav>
      </footer>
    </div>
  );
}
