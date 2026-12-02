import Image from "next/image";
import { ClientBoard } from "@/components/ClientBoard";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-12 md:px-8 md:pt-10">
      <header className="mb-8 flex items-center gap-4 border-b border-line pb-6">
        {/* Brand rule: on a dark ground the logo sits on a white plate instead of being recoloured. */}
        <span className="rounded-card bg-logo-plate p-1">
          <Image src="/logo.svg" alt="Gollnick Data" width={40} height={42} priority />
        </span>
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-ink">Kanban-Board</h1>
      </header>
      <ClientBoard />
    </main>
  );
}
