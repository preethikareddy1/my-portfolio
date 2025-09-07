export default function AboutPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">About Me</h1>
      <p className="mb-4">
        Hi, I’m <span className="font-semibold">Preethika Reddy</span>, a passionate software developer 
        interested in web development, AI, and problem solving. 
      </p>

      <p className="mb-4">
        I enjoy building applications with <span className="font-semibold">Next.js, React, 
        and Tailwind CSS</span>. I also explore AI/ML projects such as 
        medical image analysis and smart systems.
      </p>

      <p className="mb-4">
        My goal is to apply my skills in real-world projects and contribute to 
        innovative solutions that make an impact.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Skills</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Java, Python, JavaScript/TypeScript</li>
        <li>Next.js, React, Tailwind CSS</li>
        <li>Machine Learning & Deep Learning</li>
        <li>Database Management (MySQL, MongoDB)</li>
      </ul>
    </main>
  );
}
