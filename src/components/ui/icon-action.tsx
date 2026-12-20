import type { LucideIcon } from "lucide-react";
import { Button, type ButtonProps } from "./button";

export function IconAction({ icon: Icon, label, ...props }: Omit<ButtonProps, "children"> & { icon: LucideIcon; label: string }) {
  return <Button variant="ghost" size="icon" {...props} aria-label={label} title={label}><Icon size={18} /></Button>;
}
