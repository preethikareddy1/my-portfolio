export default function ContactPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Contact Me</h1>
      <p className="mb-4">
        I’d love to hear from you! Whether you have a question, project idea, or just want to connect, feel free to reach out.
      </p>

      <div className="space-y-4">
        <p>
          📧 <span className="font-semibold">Email:</span>{" "}
          <a href="mailto:preethikareddy729@gmail.com" className="text-blue-600 hover:underline">
            preethikareddy729@gmail.com
          </a>
        </p>
        <p>
          💼 <span className="font-semibold">LinkedIn:</span>{" "}
          <a href="https://www.linkedin.com/in/preethikareddy" target="_blank" className="text-blue-600 hover:underline">
            linkedin.com/in/preethikareddy
          </a>
        </p>
        <p>
          💻 <span className="font-semibold">GitHub:</span>{" "}
          <a href="https://github.com/preethikareddy" target="_blank" className="text-blue-600 hover:underline">
            github.com/preethikareddy
          </a>
        </p>
      </div>
    </main>
  );
}
