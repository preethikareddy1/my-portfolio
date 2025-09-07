export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white text-center py-4 mt-10">
      <p>© {new Date().getFullYear()} preethikareddy. All rights reserved.</p>
      <div className="mt-2 space-x-4">
        <a href="https://github.com/preethikareddy" target="_blank" className="hover:text-yellow-400">
          GitHub
        </a>
        <a href="https://linkedin.com/in/preethikareddy" target="_blank" className="hover:text-yellow-400">
          LinkedIn
        </a>
        <a href="mailto:preethikareddy729@.gemail.com" className="hover:text-yellow-400">
          Email
        </a>
      </div>
    </footer>
  );
}
