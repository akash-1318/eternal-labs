import { PulseView } from "@/components/pulse/PulseView";
import { PulseHeader } from "@/components/PulseHeader";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-[70vh]">
      <main className="flex-1 flex flex-col overflow-hidden">
        <PulseHeader />

        <div className="flex-1 overflow-hidden pb-16 md:pb-0">
          <PulseView className="h-full" />
        </div>
      </main>
    </div>
  );
}
