import { OsSection } from "@/components/os/os-section";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Operating Systems",
  description:
    "A comprehensive guide to operating systems, covering foundational concepts, processes, memory management, file systems, and real-world applications."
};

export default function Page() {
  return (
    <Container className={cn("border-edge border-x pt-16")}>
      <OsSection />
    </Container>
  );
}
