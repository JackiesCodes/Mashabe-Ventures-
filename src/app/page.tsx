import Image from "next/image";
import {
  focusAreas,
  principles,
  projects,
  revenueStreams,
  site,
  stack,
  steps,
  type Project,
} from "@/content/site";
import { Header } from "@/components/Header";
import { DotField } from "@/components/DotField";
import { ContactForm } from "@/components/ContactForm";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Brand } from "@/components/BrandMark";
import { Icon } from "@/components/Icon";

const container = "mx-auto w-full max-w-[1120px] px-4 sm:px-6";
const section = "border-b border-line py-20 md:py-28";
const h2 = "mb-4 text-[clamp(1.75rem,3.4vw,2.6rem)]";
const body = "text-ink-soft";

function SectionHead({ eyebrow, muted, rest, children }: { eyebrow: string; muted: string; rest: string; children?: React.ReactNode }) {
  return (
    <div className="mb-12 max-w-[640px]">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={h2}>
        <span className="text-muted">{muted}</span> {rest}
      </h2>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Products />
        <Work />
        <Process />
        <Engineering />
        <Contact />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line pt-20 md:pt-30">
      <DotField />
      <div className={`${container} relative text-center`}>
        <div className="mx-auto max-w-[820px]">
          <p className="eyebrow">Software &amp; digital products</p>
          <h1 className="mb-6 text-[clamp(2.3rem,5.6vw,4.2rem)]">
            <span className="text-muted">Building digital products</span>
            <br />
            that work, and keep working.
          </h1>
          <p className={`${body} mx-auto max-w-[520px] text-[1.08rem]`}>
            We design, launch and run web applications, mobile apps and SaaS products for users around the world.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#work" className="btn btn-primary btn-glow">See our work</a>
            <a href="#contact" className="btn btn-outline">Get in touch</a>
          </div>
        </div>
      </div>
      <div className={container}>
        <ul
          aria-label="Focus areas"
          className="relative mt-18 flex flex-wrap justify-start gap-x-7 gap-y-3.5 border-t border-line py-6 md:mt-28 md:justify-between"
        >
          {focusAreas.map((f) => (
            <li key={f} className="flex items-center gap-2 font-mono text-[0.8rem] text-ink-soft">
              <span className="size-1.5 rounded-[2px] bg-ink" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className={section}>
      <div className={`${container} grid items-center gap-11 lg:grid-cols-2 lg:gap-18`}>
        <div>
          <p className="eyebrow">Overview</p>
          <h2 className={h2}>
            <span className="text-muted">A home for software products,</span> from first launch to scale.
          </h2>
          <p className={`${body} mb-4`}>
            {site.legalName} is a software and digital technology company. We build and operate public web
            applications, mobile apps and software-as-a-service (SaaS) products.
          </p>
          <p className={body}>
            The company is the parent holding and operating entity for our software, intellectual property, domains
            and digital products. Each product launches under its own trading name, giving it a clear identity backed
            by one accountable company.
          </p>
        </div>

        <figure data-reveal className="dot-grid m-0 rounded-2xl border border-line bg-surface p-5 sm:p-7" aria-label="Company structure">
          <div className="rounded-xl bg-ink p-5 text-center text-white">
            <span className="font-mono text-[0.68rem] tracking-[0.08em] text-[#9a9a9a] uppercase">
              Parent holding &amp; operating company
            </span>
            <strong className="mt-1.5 mb-3.5 block text-lg font-semibold tracking-tight">Mashabe Ventures</strong>
            <ul className="flex flex-wrap justify-center gap-1.5">
              {["Software IP", "Domains", "Digital products"].map((a) => (
                <li key={a} className="rounded-full border border-[#333] px-2.5 py-0.5 font-mono text-[0.72rem] text-[#cfcfcf]">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div aria-hidden="true" className="relative grid h-7.5 grid-cols-3">
            <div className="absolute inset-x-[16.66%] top-1/2 border-t border-dashed border-line-strong" />
            {[0, 1, 2].map((i) => <span key={i} className="justify-self-center border-l border-dashed border-line-strong" />)}
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {["Product one", "Product two", "Next launch"].map((p, i) => (
              <div
                key={p}
                className={`rounded-[10px] border border-line-strong bg-surface px-1.5 py-3 text-center text-[0.86rem] font-medium ${
                  i === 2 ? "border-dashed text-muted" : ""
                }`}
              >
                <span className="block font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">t/a</span>
                {p}
              </div>
            ))}
          </div>
          <figcaption className="mt-4 text-center text-[0.8rem] text-muted">
            Each product trades under its own name.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className={`${section} bg-surface`}>
      <div className={container}>
        <SectionHead eyebrow="Products & revenue streams" muted="What we build" rest="and how it sustains itself." />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {revenueStreams.map((r) => (
            <article key={r.title} data-reveal className="bg-surface px-6 pt-7 pb-8 transition-colors hover:bg-[#f7f7f7] sm:px-7.5 sm:pt-8.5 sm:pb-9.5">
              <div className="mb-6 grid size-10 place-items-center rounded-[10px] border border-line-strong bg-bg md:mb-10">
                <Icon name={r.icon} />
              </div>
              <h3 className="mb-2 text-[1.05rem] font-semibold tracking-tight">{r.title}</h3>
              <p className={`${body} text-[0.93rem]`}>{r.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const statusLabel: Record<Project["status"], string> = {
  live: "Live",
  "in-development": "In development",
  client: "Client project",
};

function Work() {
  return (
    <section id="work" className={section}>
      <div className={container}>
        <SectionHead eyebrow="Our work" muted="Products we run," rest="and work we build for clients.">
          <p className={body}>
            Our own products are built in-house, held by Mashabe Ventures and launched under their own trading names.
            We also build websites for growing businesses.
          </p>
        </SectionHead>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.name} data-reveal className="flex flex-col bg-surface p-6 transition-colors hover:bg-[#f7f7f7] sm:p-7">
              <div className="mb-7 flex items-center justify-between">
                <Image
                  src={p.icon}
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 rounded-[10px] border border-line bg-bg object-contain"
                />
                <span className="font-mono text-[0.7rem] tracking-[0.06em] text-muted uppercase">{p.category}</span>
              </div>
              <h3 className="mb-1.5 text-[1.05rem] font-semibold tracking-tight">{p.name}</h3>
              <p className={`${body} mb-4.5 text-[0.92rem]`}>{p.description}</p>
              <ul className="mb-5.5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[0.7rem] text-ink-soft">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-auto border-t border-dashed border-line-strong pt-4 text-sm">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener" className="font-medium text-ink no-underline hover:underline">
                    {new URL(p.href).hostname} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="font-mono text-xs text-muted">{statusLabel[p.status]}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="model" className={`${section} bg-surface`}>
      <div className={container}>
        <SectionHead eyebrow="How we operate" muted="One company. Many products." rest="A cycle of reinvestment." />
        <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal className="border-t border-line pt-7 pb-8 first:border-ink">
              <span className="mb-6 block font-mono text-[0.78rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mb-2 text-[1.05rem] font-semibold tracking-tight">{s.title}</h3>
              <p className={`${body} text-[0.93rem]`}>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Engineering() {
  return (
    <section id="engineering" className={section}>
      <div className={container}>
        <SectionHead eyebrow="How we build" muted="Engineering you can rely on." rest="Every product, every release.">
          <p className={body}>
            The same standards run through everything we ship, from our own products to the work we do for clients.
          </p>
        </SectionHead>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.title} data-reveal className="bg-surface p-6 sm:p-7">
              <span className="mb-5 block font-mono text-[0.72rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mb-2 text-[1.05rem] font-semibold tracking-tight">{p.title}</h3>
              <p className={`${body} text-[0.93rem]`}>{p.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="eyebrow mb-0 shrink-0">Our stack</span>
          <ul className="flex flex-wrap gap-2">
            {stack.map((s) => (
              <li key={s} className="rounded-full border border-line-strong bg-surface px-3 py-1 font-mono text-[0.75rem] text-ink">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className={`${section} bg-surface`}>
      <div className={`${container} grid items-center gap-11 lg:grid-cols-2 lg:gap-18`}>
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className={h2}>
            <span className="text-muted">Have a question?</span> Let&apos;s talk.
          </h2>
          <p className={body}>
            Partnerships, product enquiries, customer support or anything else. Get in touch and we&apos;ll get back to
            you.
          </p>
          {(site.email || site.phone) && (
            <ul className="mt-7 grid gap-3 text-[0.95rem]">
              {site.email && (
                <li className="flex items-center gap-3">
                  <Icon name="mail" />
                  <a href={`mailto:${site.email}`} className="text-ink no-underline hover:underline">{site.email}</a>
                </li>
              )}
              {site.phone && (
                <li className="flex items-center gap-3">
                  <Icon name="phoneCall" />
                  <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="text-ink no-underline hover:underline">
                    {site.phone}
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-11">
      <div className={`${container} flex flex-wrap items-end justify-between gap-7`}>
        <div>
          <Brand />
          <p className="mt-2.5 text-sm text-muted">Software built to last.</p>
        </div>
        <p className="text-[0.8rem] text-muted md:text-right">
          &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
