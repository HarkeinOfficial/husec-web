import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroScene } from "@/components/hero-scene";
import { Cpu, Truck, Building2, Shirt, ArrowRight } from "lucide-react";

const divisions = [
  {
    name: "Technology Solutions",
    description:
      "Engineering the core protocol, apps, and infrastructure powering HuSec.",
    icon: Cpu,
  },
  {
    name: "Global Logistics",
    description:
      "Coordinating supply chains and fulfillment across our operating markets.",
    icon: Truck,
  },
  {
    name: "Real Estate Management",
    description:
      "Managing property assets and developments under the HARKEIN portfolio.",
    icon: Building2,
  },
  {
    name: "Premium Fashion",
    description:
      "Curating a lifestyle and apparel brand built on the HARKEIN identity.",
    icon: Shirt,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="px-6 pb-8 pt-16 md:pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 border-b border-border pb-10 md:flex-row md:items-end md:justify-between">
            <h1 className="max-w-2xl text-4xl font-bold uppercase leading-[0.98] tracking-tight text-foreground sm:text-6xl">
              Universal Identity
              <br />
              &amp; Payment Protocol.
            </h1>

            <div className="max-w-xs md:text-right">
              <p className="text-sm leading-relaxed text-muted-foreground">
                The cross-platform architecture bridging digital identity,
                seamless checkout, and unified operations.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 md:justify-end">
                <Link href="#">
                  <Button className="bg-[#A78BFA] text-[#0D0D14] hover:bg-[#A78BFA]/90">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/protocol">
                  <Button
                    variant="outline"
                    className="border-border bg-transparent text-foreground hover:bg-card"
                  >
                    Read Documentation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative h-[380px] w-full sm:h-[480px] lg:h-[560px]">
              <HeroScene />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-16 w-16 rounded-full border border-[#A78BFA]/30" />
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-border px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
                Helping forward-looking organizations unify identity and
                payments with one connected protocol.
              </p>
              <span className="text-xs text-muted-foreground">
                HuSec &middot; 2026
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-2 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-bold uppercase tracking-tight text-foreground">
              The HARKEIN Ecosystem
            </h2>
            <p className="text-sm text-muted-foreground">
              A network of specialized divisions powering HuSec.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {divisions.map((division) => (
              <div
                key={division.name}
                className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-[#A78BFA]/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#A78BFA]/10">
                  <division.icon className="h-5 w-5 text-[#A78BFA]" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-foreground">
                  {division.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {division.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}