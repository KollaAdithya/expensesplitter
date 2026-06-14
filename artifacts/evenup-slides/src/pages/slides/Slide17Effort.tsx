export default function Slide17Effort() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#111827", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background decorations */}
      <div
        style={{
          position: "absolute",
          width: "55vh",
          height: "55vh",
          borderRadius: "50%",
          backgroundColor: "rgba(79,70,229,0.12)",
          top: "-15vh",
          right: "-10vh",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "30vh",
          height: "30vh",
          borderRadius: "50%",
          backgroundColor: "rgba(249,115,22,0.08)",
          bottom: "-5vh",
          left: "-5vh",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "18vh",
          height: "18vh",
          borderRadius: "50%",
          border: "0.3vh solid rgba(79,70,229,0.25)",
          bottom: "22vh",
          right: "18vw",
        }}
      />

      {/* Left panel — headline */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "42vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 7vw",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.8vw", marginBottom: "3vh" }}>
          <div
            style={{
              width: "2.4vw",
              height: "2.4vw",
              backgroundColor: "#4F46E5",
              borderRadius: "0.4vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "1.2vw", height: "1.2vw", backgroundColor: "#FAFAFA", borderRadius: "50%" }} />
          </div>
          <span style={{ fontSize: "1.2vw", fontWeight: 800, color: "rgba(255,255,255,0.9)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            Evenup
          </span>
        </div>

        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5vw",
            backgroundColor: "rgba(249,115,22,0.15)",
            borderRadius: "2vw",
            padding: "0.6vh 1.2vw",
            marginBottom: "2.5vh",
            alignSelf: "flex-start",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#F97316", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            ISEM 564 · Assignment 1
          </span>
        </div>

        <h2
          style={{
            fontSize: "5.5vw",
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            margin: 0,
            marginBottom: "2.5vh",
          }}
        >
          Thank<br />
          <span style={{ color: "#818CF8" }}>You.</span>
        </h2>

        <p
          style={{
            fontSize: "1.4vw",
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.55,
            margin: 0,
            marginBottom: "3.5vh",
          }}
        >
          Evenup was built from scratch as a fully deployed, production-grade expense splitting app — not just a prototype.
        </p>

        {/* URL pill */}
        <a
          href="https://expense-splitter-adityakolla9.replit.app/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.8vw",
            backgroundColor: "rgba(79,70,229,0.2)",
            border: "0.15vh solid rgba(79,70,229,0.45)",
            borderRadius: "0.8vw",
            padding: "1.1vh 1.8vw",
            textDecoration: "none",
            alignSelf: "flex-start",
          }}
        >
          <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", backgroundColor: "#10B981" }} />
          <span style={{ fontSize: "1.05vw", fontWeight: 700, color: "#A5B4FC", letterSpacing: "-0.01em" }}>
            expense-splitter-adityakolla9.replit.app
          </span>
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginTop: "3.5vh" }}>
          <div style={{ width: "4vw", height: "0.35vh", backgroundColor: "rgba(255,255,255,0.15)" }} />
          <div style={{ width: "1vw", height: "0.35vh", backgroundColor: "#F97316" }} />
        </div>
      </div>

      {/* Right panel — achievement cards */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "58vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 5vw 0 3vw",
          gap: "2.2vh",
        }}
      >
        {[
          {
            color: "#4F46E5",
            bg: "rgba(79,70,229,0.12)",
            label: "18 Features Shipped",
            detail: "Edit expenses, split types, settle up, activity feed, comments, filters, CSV export, dashboard, account settings, monthly analytics, custom dates, debt simplification, invite links, archiving, recurring, receipts, notifications, multi-currency",
          },
          {
            color: "#F97316",
            bg: "rgba(249,115,22,0.1)",
            label: "Contract-First Architecture",
            detail: "OpenAPI spec drives both Zod server validation and typed React Query hooks — single source of truth, zero drift between client and server",
          },
          {
            color: "#10B981",
            bg: "rgba(16,185,129,0.1)",
            label: "Production Deployment",
            detail: "Live on Replit with PostgreSQL, Replit OIDC auth, server-side session middleware, group membership access control, and CSV formula-injection protection",
          },
          {
            color: "#818CF8",
            bg: "rgba(129,140,248,0.1)",
            label: "Demo-Ready Out of the Box",
            detail: "One-click guest login, pre-seeded groups with real expenses across USD & EUR, comments, payments, and notifications — no signup required",
          },
        ].map(({ color, bg, label, detail }) => (
          <div
            key={label}
            style={{
              backgroundColor: bg,
              border: `0.12vh solid ${color}30`,
              borderLeft: `0.4vw solid ${color}`,
              borderRadius: "0.9vw",
              padding: "1.8vh 2vw",
            }}
          >
            <div style={{ fontSize: "1.15vw", fontWeight: 800, color, marginBottom: "0.6vh", letterSpacing: "-0.01em" }}>
              {label}
            </div>
            <div style={{ fontSize: "1.1vw", color: "rgba(255,255,255,0.55)", lineHeight: 1.45 }}>
              {detail}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: "3.5vh",
          left: "7vw",
          right: "5vw",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: "1.05vw", color: "rgba(255,255,255,0.3)", fontWeight: 500 }}>Evenup · ISEM 564 - Assignment 1</span>
        <span style={{ fontSize: "1.05vw", color: "rgba(255,255,255,0.3)", fontWeight: 500 }}>18 / 18</span>
      </div>
    </div>
  );
}
