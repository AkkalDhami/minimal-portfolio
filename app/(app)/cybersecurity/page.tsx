import { CybersecuritySection } from "@/components/cybersecurity/cybersecurity-section";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cybersecurity",
  description:
    "A comprehensive cybersecurity learning roadmap covering security fundamentals, networking, Linux, ethical hacking, web and API security, secure coding, DevSecOps, cloud security, and practical security projects."
};

export default function Page() {
  return (
    <Container className={cn("border-edge border-x pt-16")}>
      <CybersecuritySection />
    </Container>
  );
}
