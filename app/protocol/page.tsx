import { Fingerprint, CreditCard, Layers, ShieldCheck } from "lucide-react";

const pillars = [
  {
    title: "Unified Digital Identity",
    description:
      "A single verified identity layer that travels with the user across every connected surface — mobile, web, and in-store.",
    icon: Fingerprint,
  },
  {
    title: "Seamless Checkout",
    description:
      "One-tap payment powered by aggregated cart data, live currency conversion, and integrated processors like Paystack.",
    icon: CreditCard,
  },
  {
    title: "Cross-Platform Architecture",
    description:
      "A shared protocol layer connecting the HuSec mobile app, web dashboard, and partner integrations through a common bridge server.",
    icon: Layers,
  },
  {
    title: "Security by Design",
    description:
      "PIN and biometric authentication, session timeouts, and failed-attempt lockouts protect every identity and transaction.",
    icon: ShieldCheck,
  },
];

const flowSteps = [
  {
    step: "01",
    title: "Identity Verification",
    description:
      "Users authenticate once via email OTP, PIN, or biometrics — establishing a portable, verified identity.",
  },
  {
    step: "02",
    title: "Aggregation",
    description:
      "Cart and activity data from connected surfaces (browser extension, partner apps) is captured and unified in real time.",
  },
  {
    step: "03",
    title: "Unified Checkout",
    description:
      "A single seamless payment flow settles transactions across currencies and partners through one protocol.",
  },
  {
    step: "04",
    title: "Partner Distribution",
    description:
      "White-labeled partner integrations extend the protocol to third-party platforms under their own branding.",
  },
];

export default function ProtocolPage() {
  return (
    <>
      <section className="relative overflow-hidden px-6 py-28 md:py-32">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(167,139,250,0.12), transparent 60%)",
          }}
        />
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-[#A78BFA]">
            Protocol Documentation
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            The Architecture Behind HuSec
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            HuSec unifies digital identity and payments into a single
            protocol layer — designed to work across mobile, web, and
            partner ecosystems.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-border bg-card p-8 transition-colors hover:border-[#A78BFA]/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#A78BFA]/10">
                  <pillar.icon className="h-5 w-5 text-[#A78BFA]" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/30 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-foreground">
              How It Works
            </h2>
            <p className="mt-3 text-muted-foreground">
              A single flow from identity to transaction.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-6 top-2 hidden h-[calc(100%-2rem)] w-px bg-border md:block" />
            <div className="space-y-10">
              {flowSteps.map((step) => (
                <div key={step.step} className="relative flex gap-6 md:pl-0">
                  <div className="z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-border bg-background text-sm font-semibold text-[#A78BFA]">
                    {step.step}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}