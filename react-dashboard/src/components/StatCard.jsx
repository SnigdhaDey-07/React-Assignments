
import TrendingUp from "@mui/icons-material/TrendingUp";
import TrendingDown from "@mui/icons-material/TrendingDown";

const StatCard = ({
  title,
  value,
  change,
  positive,
  icon,
  color,
  subtitle
}) => {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <div className="stat-card-title">{title}</div>
        <div className={`stat-card-icon ${color || "purple"}`}>
          {icon}
        </div>
      </div>

      <div className="stat-card-value">{value}</div>

      <div className="stat-card-bottom">
        <span className={`stat-card-change ${positive ? "positive" : "negative"}`}>
          {positive ? <TrendingUp /> : <TrendingDown />}
          {change}
        </span>
        <span className="stat-card-subtitle">{subtitle}</span>
      </div>
    </article>
  );
};

export default StatCard;
