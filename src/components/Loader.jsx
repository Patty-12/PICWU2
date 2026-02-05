export default function Loader({ text = "Cargando..." }) {
  return (
    <div className="card">
      <div className="loaderRow">
        <div className="spinner" />
        <p className="muted">{text}</p>
      </div>
    </div>
  );
}
