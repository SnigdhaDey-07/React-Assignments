
export default function Loader({ label = "Loading collection..." }) {
  return (
    <div className="loader-wrap">
      <span className="spinner"></span>
      <p>{label}</p>
    </div>
  );
}
