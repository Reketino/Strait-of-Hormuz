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

      
    </main>
  );
}
