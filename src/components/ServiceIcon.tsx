import { Boxes, CodeXml, Compass, Gauge, Globe, RefreshCw, Rocket, Wrench } from "lucide-react";
import type { IconName } from "@/data/services";

const map = {
  globe: Globe,
  refresh: RefreshCw,
  code: CodeXml,
  rocket: Rocket,
  wrench: Wrench,
  compass: Compass,
  gauge: Gauge,
  boxes: Boxes,
} as const;

export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} aria-hidden />;
}
