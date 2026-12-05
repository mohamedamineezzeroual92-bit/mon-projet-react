function App() {
  return (
    <div style={{
      textAlign: "center",
      padding: "100px 20px",
      fontFamily: "Arial",
      backgroundColor: "#f1f5f9",
      minHeight: "100vh"
    }}>
      <h1 style={{ color: "#1e3a8a" }}>
        Bienvenue dans mon projet React
      </h1>

      <p>
        Mon application est développée avec React
        et déployée avec Vercel !
      </p>

      <button style={{
        backgroundColor: "#1e3a8a",
        color: "white",
        padding: "12px 25px",
        border: "none",
        borderRadius: "8px"
      }}>
        Découvrir mon application
      </button>
    </div>
  );
}

export default App;