export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} WOW News</p>
        <p className="text-sm text-gray-500">Frontend-first news UI demo</p>
      </div>
    </footer>
  );
}