export default function Navigation() {
  return (
    <nav className="z-50 flex items-center justify-between max-w-7xl mx-auto py-4 px-6 md:px-16 lg:px-24 xl:px-32 backdrop-blur text-slate-800 text-sm sticky top-0">
      <a href="https://prebuiltui.com" className="font-bold text-xl">
          RandolphDy
      </a>

      <div className="hidden md:flex items-center gap-8 transition duration-500">
          <a href="/" className="hover:text-slate-500 transition">
              Home
          </a>
          <a href="/products" className="hover:text-slate-500 transition">
              Products
          </a>
          <a href="/stories" className="hover:text-slate-500 transition">
              Stories
          </a>
          <a href="/pricing" className="hover:text-slate-500 transition">
              Pricing
          </a>
      </div>

      <div className="hidden md:block space-x-3">
          <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 transition text-white rounded-md">
              Get started
          </button>
          <button className="hover:bg-slate-100 transition px-6 py-2 border border-indigo-600 rounded-md">
              Login
          </button>
      </div>
      <button id="open-menu" className="md:hidden active:scale-90 transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-menu-icon lucide-menu"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>
      </button>
    </nav>
  )
}