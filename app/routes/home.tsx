import type { Route } from "./+types/home";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "Hirable" },
    { name: "description", content: "Smarter Resumes, Better Jobs" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <section className="main-section">
      <div className="page-heading">
        <h1> Analyze your Resume! </h1>
        <h2>Check your submissions ans check AI-powered feedback. </h2>

      </div>

    </section>
     
  </main>
}
