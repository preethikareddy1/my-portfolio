import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <Image
        src="/me.jpg"
        alt="Karthik"
        width={180}
        height={180}
        className="rounded-full shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold sm:text-6xl">Hi, I’m Preethika👋</h1>
      <p className="mt-4 text-lg text-gray-600 max-w-xl">
        I’m a developer passionate about building modern web applications and
        exploring new technologies.
      </p>

      <div className="flex gap-4 mt-6">
        <a
          href="/about"
          className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          About Me
        </a>
        <a
          href="/projects"
          className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50"
        >
          Projects
        </a>
        <a
          href="/contact"
          className="px-4 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-50"
        >
          Contact
        </a>
      </div>
    </main>
  );
}
