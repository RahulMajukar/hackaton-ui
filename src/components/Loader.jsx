import { LucideCircleDotDashed } from "lucide-react";

export default function Loader() {
  return (
    <div className="flex justify-center py-3">
      <div className="relative">
        <LucideCircleDotDashed className="w-6 h-6 text-indigo-600 animate-spin" />
      </div>
    </div>
  );
}