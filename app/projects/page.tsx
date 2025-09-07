export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mt-8">My Projects</h1>

      {/* Project 1: Smart Parking System */}
      <h2 className="text-2xl font-bold mt-8">Smart Parking System</h2>
      <p>A project to manage and optimize parking using smart technology.</p>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <img src="/project/project1-pic11.jpg" alt="Smart Parking - Pic 1"  className="rounded shadow" />
        <img src="/project/project1-pic22.jpg" alt="Smart Parking - Pic 2" className="rounded shadow" />
        <img src="/project/project1-pic33.jpg" alt="Smart Parking - Pic 3" className="rounded shadow" />
        <img src="/project/project1-pic44.jpg" alt="Smart Parking - Pic 4" className="rounded shadow" />
      </div>

      {/* Project 2: Portfolio Website */}
      <h2 className="text-2xl font-bold mt-8">Portfolio Website</h2>
      <p>My personal portfolio built with Next.js and Tailwind CSS.</p>
      <img src="/project/project2.png" alt="Portfolio Project" className="rounded shadow mt-4" />

      {/* Project 3: Brain Tumor Detector */}
      <h2 className="text-2xl font-bold mt-8">Brain Tumor Detector</h2>
      <p>A machine learning project to detect brain tumors using MRI images.</p>
      <img src="/project/project3.jpg" alt="Brain Tumor Project" className="rounded shadow mt-4" />
    </main>
  );
}
