import type { Icon as TablerIcon } from "@tabler/icons-react";

interface StatProps {
  icon?: TablerIcon;
  label: string;
  value: number;
}

export function Stat({ icon: Icon, label, value }: StatProps) {
  return (
    <p className="text-muted-foreground flex items-center gap-2 select-none">
      {Icon && <Icon size={16} stroke={1.75} />}
      {label}: <span className="text-foreground font-medium">{value}</span>
    </p>
  );
}
