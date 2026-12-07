import type { Metadata } from "next";
import Link from "next/link";

const title = "MAITRI astronaut wellbeing assistant | Satyansh Dubey";
const description = "Satyansh Dubey explains his FastAPI and SQLite backend for MAITRI, an offline astronaut wellbeing assistant built for the Smart India Hackathon 2025 finals.";
const path = "/projects/maitri";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Satyansh Dubey", url: "/" }],
  alternates: { canonical: path },
  openGraph: { type: "article", title, description, url: path, images: ["/maitri.jpg"] },
};

export default function MaitriPage() {
  return (
    <main className="project-story">
      <Link href="/#projects">← All projects</Link>
      <article>
        <header>
          <p>Smart India Hackathon 2025 · Hardware finalist</p>
          <h1>MAITRI, an offline wellbeing assistant for astronauts</h1>
          <p>By <Link href="/#about">Satyansh Dubey</Link> · Backend development</p>
        </header>
        <h2>Why build an offline assistant?</h2>
        <p>Our team designed MAITRI for astronauts working in isolation. We wanted the assistant to respond to a check-in even when a cloud service was out of reach. That requirement shaped both how we processed a session and where we stored its history.</p>
        <h2>What I built</h2>
        <p>I built the Python backend with FastAPI. During a check-in, the system analyzes tone of voice and facial expressions. The backend brings those signals together and records the session in a local SQLite database, so earlier check-ins remain available offline.</p>
        <h2>Competition outcome</h2>
        <p>MAITRI reached the Smart India Hackathon 2025 hardware finals in Ahmedabad. My contribution was the backend integration that connected the team’s audio and vision work to a persistent session history.</p>
      </article>
    </main>
  );
}
