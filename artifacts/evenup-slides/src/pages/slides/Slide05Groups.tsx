export default function Slide05Groups() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background accent shape */}
      <div
        style={{
          position: "absolute",
          width: "20vh",
          height: "20vh",
          backgroundColor: "rgba(79,70,229,0.06)",
          borderRadius: "2vh",
          transform: "rotate(20deg)",
          top: "-5vh",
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
            backgroundColor: "rgba(79,70,229,0.1)",
            borderRadius: "2vw",
            padding: "0.55vh 1.1vw",
            marginBottom: "2vh",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#4F46E5", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Feature 1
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
          Expense Groups
        </h2>
        <p style={{ fontSize: "1.9vw", color: "#4B5563", margin: 0, marginBottom: "4.5vh" }}>
          Organize shared expenses by trip, household, or any shared context.
        </p>
      </div>

      {/* Feature grid — 2×2 */}
      <div
        style={{
          position: "absolute",
          top: "40vh",
          left: "8vw",
          right: "8vw",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gap: "2.2vh 3vw",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: "1.4vw" }}>
          <div style={{ width: "0.5vw", height: "0.5vw", minWidth: "0.5vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
          <div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#111827", marginBottom: "0.5vh" }}>Create any group</div>
            <div style={{ fontSize: "1.6vw", color: "#4B5563", lineHeight: 1.45 }}>Name it, add members, and start logging expenses immediately</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "1.4vw" }}>
          <div style={{ width: "0.5vw", height: "0.5vw", minWidth: "0.5vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
          <div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#111827", marginBottom: "0.5vh" }}>Manage membership</div>
            <div style={{ fontSize: "1.6vw", color: "#4B5563", lineHeight: 1.45 }}>Add or remove participants at any time via group settings</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "1.4vw" }}>
          <div style={{ width: "0.5vw", height: "0.5vw", minWidth: "0.5vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
          <div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#111827", marginBottom: "0.5vh" }}>Invite via link</div>
            <div style={{ fontSize: "1.6vw", color: "#4B5563", lineHeight: 1.45 }}>Share a unique group invite link — anyone with it can join instantly</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "1.4vw" }}>
          <div style={{ width: "0.5vw", height: "0.5vw", minWidth: "0.5vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
          <div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#111827", marginBottom: "0.5vh" }}>Archive when done</div>
            <div style={{ fontSize: "1.6vw", color: "#4B5563", lineHeight: 1.45 }}>Archive completed groups to keep your dashboard clean</div>
          </div>
        </div>
      </div>

      {/* Accent bar */}
      <div
        style={{
          position: "absolute",
          left: "8vw",
          bottom: "9vh",
          display: "flex",
          alignItems: "center",
          gap: "0.8vw",
        }}
      >
        <div style={{ width: "3.5vw", height: "0.4vh", backgroundColor: "#4F46E5" }} />
        <div style={{ width: "0.8vw", height: "0.4vh", backgroundColor: "#F97316" }} />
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>5 / 18</span>
      </div>
    </div>
  );
}
