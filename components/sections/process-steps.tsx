import { Icon } from "@/components/shared/icon";
import { BackgroundVideo } from "@/components/shared/background-video";
import { SectionHeading } from "@/components/shared/section-heading";
import { processSteps } from "@/data/process-steps";

export function ProcessSteps() {
  return (
    <section className="relative isolate overflow-hidden bg-pool-950 py-20 text-white sm:py-24">
      <BackgroundVideo
        src="/videos/processo.mp4"
        image="/images/processo.jpg"
        overlayClassName="bg-pool-950/85"
      />
      <div className="container-site relative">
        <SectionHeading
          eyebrow="Como Funciona"
          title="Do primeiro contato à entrega da sua piscina"
          tone="dark"
          align="center"
          className="mx-auto"
        />
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {processSteps.map((step, index) => (
            <div key={step.step} className="relative flex flex-col items-center text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-white/10 text-amber-400">
                <Icon name={step.icon} className="size-6" aria-hidden="true" />
              </span>
              <span className="mt-4 text-xs font-semibold tracking-widest text-amber-400">
                0{step.step}
              </span>
              <h3 className="font-heading mt-1 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {step.description}
              </p>
              {index < processSteps.length - 1 ? (
                <Icon
                  name="ChevronRight"
                  aria-hidden="true"
                  className="absolute top-6 -right-3 hidden size-5 text-white/20 lg:block"
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
