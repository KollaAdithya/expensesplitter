export default function Slide04Replit() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          width: "22vh",
          height: "22vh",
          borderRadius: "50%",
          backgroundColor: "rgba(249,115,22,0.07)",
          bottom: "12vh",
          right: "-4vh",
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
            Built on Replit
          </span>
        </div>

        <h2
          style={{
            fontSize: "4vw",
            fontWeight: 800,
            color: "#111827",
            lineHeight: 1.1,
            letterSpacing: "-0.025em",
            margin: 0,
            marginBottom: "1.2vh",
          }}
        >
          Developed and deployed on Replit
        </h2>
        <p style={{ fontSize: "1.9vw", color: "#4B5563", margin: 0, marginBottom: "5vh" }}>
          Code, run, iterate, and publish — all in one environment.
        </p>
      </div>

      {/* Two-column content */}
      <div
        style={{
          position: "absolute",
          top: "40vh",
          left: "8vw",
          right: "8vw",
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: "4vw",
        }}
      >
        {/* Left — development points */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.2vh" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div
              style={{
                width: "2.2vh",
                height: "2.2vh",
                minWidth: "2.2vh",
                backgroundColor: "#4F46E5",
                borderRadius: "50%",
                marginTop: "0.5vh",
              }}
            />
            <div>
              <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.3vh" }}>One-click deploy</div>
              <div style={{ fontSize: "1.5vw", color: "#4B5563" }}>Published directly from the workspace — no CI/CD configuration needed</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div
              style={{
                width: "2.2vh",
                height: "2.2vh",
                minWidth: "2.2vh",
                backgroundColor: "#4F46E5",
                borderRadius: "50%",
                marginTop: "0.5vh",
              }}
            />
            <div>
              <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.3vh" }}>Integrated PostgreSQL</div>
              <div style={{ fontSize: "1.5vw", color: "#4B5563" }}>Replit's built-in database wired directly to the API via Drizzle ORM</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div
              style={{
                width: "2.2vh",
                height: "2.2vh",
                minWidth: "2.2vh",
                backgroundColor: "#F97316",
                borderRadius: "50%",
                marginTop: "0.5vh",
              }}
            />
            <div>
              <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.3vh" }}>Auth via Replit OIDC</div>
              <div style={{ fontSize: "1.5vw", color: "#4B5563" }}>Sign-in with Replit — no custom auth server required</div>
            </div>
          </div>
        </div>

        {/* Right — live link card */}
        <div
          style={{
            backgroundColor: "#4F46E5",
            borderRadius: "1.4vw",
            padding: "4vh 3vw",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: "1.2vw", fontWeight: 700, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1.5vh" }}>
            Live at
          </div>
          <div style={{ fontSize: "2.2vw", fontWeight: 800, color: "#FFFFFF", marginBottom: "1.2vh", letterSpacing: "-0.02em" }}>
            evenup.replit.app
          </div>
          <div
            style={{
              width: "5vw",
              height: "0.35vh",
              backgroundColor: "#F97316",
              marginBottom: "2vh",
            }}
          />
          <div style={{ fontSize: "1.45vw", color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>
            Fully deployed and publicly accessible — production database included.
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>Evenup · ISEM 564 - Assignment 1</span>
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>4 / 18</span>
      </div>
    </div>
  );
}
