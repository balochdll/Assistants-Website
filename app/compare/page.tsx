import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import FinalCta from "@/components/FinalCta";
import ServiceList from "@/components/ServiceList";
import type { Service } from "@/content/services";
import { competitors } from "@/content/competitors";

export const metadata: Metadata = {
  title: "Compare Your Options for Hiring a Virtual Assistant",
  description: "Honest comparisons to help you choose how to hire a virtual assistant: agency vs freelancer vs direct hire, human VA vs AI tools, and VA costs.",
  alternates: { canonical: "/compare/" },
};

const pages: Service[] = [
  { name: "Agency vs freelancer vs direct hire", href: "/compare/agency-vs-freelancer-vs-direct-hire/", line: "Who vets, trains and replaces the VA in each case, and how to choose." },
  { name: "Human VA vs AI tools", href: "/compare/human-va-vs-ai-tools/", line: "Where AI saves time, where a person still matters, and how to use both." },
  { name: "How much does a VA cost?", href: "/virtual-assistant-cost/", line: "Typical rates by hiring route and what to check before you compare." },
];
const alternatives: Service[] = competitors.map((c) => ({ name: `${c.name} alternative`, href: `/compare/${c.slug}/`, line: `Prices, fees, trial and terms compared, from ${c.site} (${c.checked}).` }));

export default function CompareHub() {
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Compare", href: "/compare/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>Compare your options</h1>
          <p className="lede">Plain comparisons to help you decide how to hire, what it should cost and what to ask.</p>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap"><ServiceList title="Ways to hire" items={pages} /><ServiceList title="Company comparisons" items={alternatives} /></div>
      </section>
      <FinalCta />
    </>
  );
}
