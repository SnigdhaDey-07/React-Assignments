
import { ArrowUpRight } from "lucide-react";

export default function StatCard({ label, value, note, icon: Icon, tone = "purple" }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span>{label}</span>
        <div className={`stat-icon ${tone}`}>
          <Icon size={20} />
        </div>
      </div>

      <strong className="stat-value">{value}</strong>

      <div className="stat-foot">
        <span><ArrowUpRight size={14} /> {note}</span>
        <small>Overview</small>
      </div>
    </article>
  );
}
