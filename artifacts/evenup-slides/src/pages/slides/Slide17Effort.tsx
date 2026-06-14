export default function Slide17Effort() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background large accent */}
      <div
        style={{
          position: "absolute",
          width: "45vh",
          height: "45vh",
          borderRadius: "50%",
          backgroundColor: "rgba(79,70,229,0.05)",
          top: "50%",
          right: "-8vh",
          transform: "translateY(-50%)",
        }}
      />

      {/* Header */}
      <div style={{ position: "absolute", top: "9vh", left: "8vw", right: "8vw" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5vw",
            backgroundColor: "rgba(249,115,22,0.12)",
            borderRadius: "2vw",
            padding: "0.55vh 1.1vw",
            marginBottom: "2vh",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#F97316", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Assignment Rubric
          </span>
        </div>
        <h2
          style={{
            fontSize: "4.2vw",
            fontWeight: 800,
            color: "#111827",
            lineHeight: 1.1,
            letterSpacing: "-0.025em",
            margin: 0,
            marginBottom: "1.2vh",
          }}
        >
          Creativity &amp; Effort
        </h2>
        <p style={{ fontSize: "1.9vw", color: "#4B5563", margin: 0, marginBottom: "4vh" }}>
          What makes Evenup go beyond the basics.
        </p>
      </div>

      {/* Two-column: big number + feature groups */}
      <div
        style={{
          position: "absolute",
          top: "40vh",
          left: "8vw",
          right: "8vw",
          display: "grid",
          gridTemplateColumns: "0.6fr 1.4fr",
          gap: "6vw",
          alignItems: "center",
        }}
      >
        {/* Big number */}
        <div>
          <div
            style={{
              fontSize: "12vw",
              fontWeight: 800,
              color: "#4F46E5",
              lineHeight: 0.85,
              letterSpacing: "-0.05em",
            }}
          >
            18
          </div>
          <div style={{ fontSize: "1.7vw", fontWeight: 600, color: "#111827", marginTop: "1.5vh" }}>
            shipped features
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8vw", marginTop: "1.5vh" }}>
            <div style={{ width: "3vw", height: "0.4vh", backgroundColor: "#4F46E5" }} />
            <div style={{ width: "0.7vw", height: "0.4vh", backgroundColor: "#F97316" }} />
          </div>
        </div>

        {/* Feature groups */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.5vh" }}>
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1vw",
              padding: "2.2vh 2.5vw",
              boxShadow: "0 2px 12px rgba(17,24,39,0.07)",
            }}
          >
            <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#4F46E5", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.8vh" }}>
              Contract-first architecture
            </div>
            <div style={{ fontSize: "1.6vw", color: "#4B5563" }}>
              OpenAPI spec drives Zod validation and typed React Query hooks simultaneously
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1vw",
              padding: "2.2vh 2.5vw",
              boxShadow: "0 2px 12px rgba(17,24,39,0.07)",
            }}
          >
            <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#F97316", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.8vh" }}>
              Production deployment
            </div>
            <div style={{ fontSize: "1.6vw", color: "#4B5563" }}>
              Fully deployed on Replit with a live PostgreSQL database — not just a prototype
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1vw",
              padding: "2.2vh 2.5vw",
              boxShadow: "0 2px 12px rgba(17,24,39,0.07)",
            }}
          >
            <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#4F46E5", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.8vh" }}>
              Real security model
            </div>
            <div style={{ fontSize: "1.6vw", color: "#4B5563" }}>
              OIDC auth, session middleware, server-side authorization on every route
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: "3.5vh",
          left: "8vw",
          right: "5vw",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>Evenup · CS Project · 2026</span>
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>17 / 18</span>
      </div>
    </div>
  );
}
