import { steps } from "@/content/home";

// The four hiring stages drawn as planner columns (homepage and how-it-works).
export default function PlanStrip() {
  return (
    <ol className="plan">
      {steps.map((s) => (
        <li key={s.title}>
          <span className="plan-col">{s.when}</span>
          <div className="blk va plan-blk"><h3>{s.title}</h3><p>{s.text}</p></div>
        </li>
      ))}
    </ol>
  );
}
