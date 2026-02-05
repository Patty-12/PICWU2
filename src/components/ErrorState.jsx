export default function ErrorState({ message }) {
  return (
    <div className="card errorCard">
      <h3 style={{ marginTop: 0 }}>Ocurrió un error</h3>
      <p className="muted" style={{ marginBottom: 0 }}>
        {message}
      </p>
      <p className="muted" style={{ marginBottom: 0 }}>
        Revisa tu API Key, el archivo <code>.env</code> y el proxy en Vercel.
      </p>
    </div>
  );
}
