import { CowDoodle } from "@/components/ui/CowDoodle";

export default function Loading() {
  return (
    <div className="loading-shell" role="status" aria-live="polite">
      <div className="loading-inner">
        <CowDoodle className="loading-cow" />
        <p>Bringing the herd into view…</p>
      </div>
    </div>
  );
}