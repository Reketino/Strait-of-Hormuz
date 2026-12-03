import Link from "next/link";
import Background from "@/components/Background";
import { getStatusData } from "@/lib/getStatus";
import LiveData from "@/components/LiveData";

export default async function Page() {
  const data = await getStatusData();

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center text-white p-4">
      <Background />

      <h1 className="text-4xl font-bold mb-6 tracking-tight">
        Is Strait of Hormuz Open?
      </h1>
      <section className="relative z-10 w-full">
      <LiveData initialData={data} />
      </section>

      <section 
      aria-labelledby="story-heading"
      className="relative z-10 mt-20 w-full max-w-4xl border-t border-white/10 pt-12 text-center"
      >
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-red-400">
          Understand the bigger picture
        </p>

        <h2
        id="story-heading"
        className="text-3xl font-bold tracking-tight md:text-5xl"
        >
          What happens when
          <br />
          <span className="text-gray-400">the world's oil artery stops?</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-gray-400">
            Explore the geography, history, military significance and global
            consequences of the Strait of Hormuz — and understand why this
            narrow passage matters to the entire world.
        </p>
      </section>
      
    </main>
  );
}
