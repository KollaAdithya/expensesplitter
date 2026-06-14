export default function Slide16TechStack() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          width: "26vh",
          height: "26vh",
          backgroundColor: "rgba(79,70,229,0.05)",
          borderRadius: "3vh",
          transform: "rotate(20deg)",
          bottom: "-4vh",
          right: "8vw",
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
            How It's Built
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
          Tech Stack
        </h2>
        <p style={{ fontSize: "1.9vw", color: "#4B5563", margin: 0, marginBottom: "4.5vh" }}>
          A contract-first, fullstack TypeScript monorepo — OpenAPI spec drives everything.
        </p>
      </div>

      {/* Two columns */}
      <div
        style={{
          position: "absolute",
          top: "42vh",
          left: "8vw",
          right: "8vw",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4vw",
        }}
      >
        {/* Frontend */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.4vw",
            padding: "3.5vh 3vw",
            boxShadow: "0 2px 16px rgba(17,24,39,0.07)",
          }}
        >
          <div style={{ fontSize: "0.9vw", fontWeight: 700, color: "#4F46E5", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "2.5vh" }}>
            Frontend
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.8vh" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#111827" }}>React + Vite</span>
              <span style={{ fontSize: "1.3vw", color: "#9CA3AF" }}>SPA, fast HMR</span>
            </div>
            <div style={{ height: "1px", backgroundColor: "#F3F4F6" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#111827" }}>TanStack Query</span>
              <span style={{ fontSize: "1.3vw", color: "#9CA3AF" }}>data fetching</span>
            </div>
            <div style={{ height: "1px", backgroundColor: "#F3F4F6" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#111827" }}>shadcn/ui + Tailwind</span>
              <span style={{ fontSize: "1.3vw", color: "#9CA3AF" }}>components</span>
            </div>
            <div style={{ height: "1px", backgroundColor: "#F3F4F6" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#111827" }}>Orval codegen</span>
              <span style={{ fontSize: "1.3vw", color: "#9CA3AF" }}>typed API hooks</span>
            </div>
          </div>
        </div>

        {/* Backend */}
        <div
          style={{
            backgroundColor: "#4F46E5",
            borderRadius: "1.4vw",
            padding: "3.5vh 3vw",
          }}
        >
          <div style={{ fontSize: "0.9vw", fontWeight: 700, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "2.5vh" }}>
            Backend
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.8vh" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#FFFFFF" }}>Express 5</span>
              <span style={{ fontSize: "1.3vw", color: "rgba(255,255,255,0.6)" }}>REST API</span>
            </div>
            <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.15)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#FFFFFF" }}>PostgreSQL + Drizzle</span>
              <span style={{ fontSize: "1.3vw", color: "rgba(255,255,255,0.6)" }}>ORM + schema</span>
            </div>
            <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.15)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#FFFFFF" }}>Zod</span>
              <span style={{ fontSize: "1.3vw", color: "rgba(255,255,255,0.6)" }}>validation</span>
            </div>
            <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.15)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#FFFFFF" }}>OpenAPI + pnpm workspaces</span>
              <span style={{ fontSize: "1.3vw", color: "rgba(255,255,255,0.6)" }}>monorepo</span>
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>Evenup · ISEM 564 - Assignment 1</span>
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>16 / 18</span>
      </div>
    </div>
  );
}
