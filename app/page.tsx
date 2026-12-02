import { ClientBoard } from "@/components/ClientBoard";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl p-4 md:p-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-800">Kanban-Board</h1>
      <ClientBoard />
    </main>
  );
}
