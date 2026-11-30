import {
  Baby,
  Blocks,
  Camera,
  ChartNoAxesColumn,
  Check,
  Clapperboard,
  Cloud,
  Flower2,
  Gift,
  Handshake,
  Heart,
  Lightbulb,
  Mail,
  Milk,
  Moon,
  Package,
  PartyPopper,
  Puzzle,
  Rainbow,
  Shirt,
  Smile,
  Sparkles,
  Sprout,
  Star,
  Sun,
  Trophy,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";

export const iconNames = {
  baby: Baby,
  blocks: Blocks,
  camera: Camera,
  chart: ChartNoAxesColumn,
  check: Check,
  clapperboard: Clapperboard,
  cloud: Cloud,
  flower: Flower2,
  gift: Gift,
  handshake: Handshake,
  heart: Heart,
  lightbulb: Lightbulb,
  mail: Mail,
  milk: Milk,
  moon: Moon,
  package: Package,
  party: PartyPopper,
  puzzle: Puzzle,
  rainbow: Rainbow,
  shirt: Shirt,
  smile: Smile,
  sparkle: Sparkles,
  sprout: Sprout,
  star: Star,
  sun: Sun,
  trophy: Trophy,
  users: Users,
  utensils: Utensils,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconNames;

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Component = iconNames[name] ?? Sparkles;
  return <Component className={className} aria-hidden />;
}
