import { ModuleSection, IModule } from "@/types/app.types";
import { OS_DATA } from "@/data/os";
import { NETWORKING_DATA } from "@/data/networking";
import { SYSTEM_DESIGN_DATA } from "@/data/system-design";
import { CYBERSECURITY_DATA } from "@/data/cybersecurity";

export const DOCS_DATA: Partial<Record<ModuleSection, IModule[]>> = {
  os: OS_DATA,
  networking: NETWORKING_DATA,
  "system-design": SYSTEM_DESIGN_DATA,
  cybersecurity: CYBERSECURITY_DATA
};

export function getModule(type: ModuleSection, path?: string) {
  const modules = DOCS_DATA[type] ?? [];
  if (!path) return undefined;

  // accepts "module-02", "/docs/os/module-02", or "os/module-02"
  const slug = path.split("/").filter(Boolean).pop();
  return modules.find(m => m.slug === slug);
}
