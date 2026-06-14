export default function Slide14AdvancedFeatures() {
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
          backgroundColor: "rgba(79,70,229,0.05)",
          top: "-6vh",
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
            backgroundColor: "rgba(79,70,229,0.1)",
            borderRadius: "2vw",
            padding: "0.55vh 1.1vw",
            marginBottom: "2vh",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#4F46E5", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Features 10 – 13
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
          Advanced Capabilities
        </h2>
        <p style={{ fontSize: "1.9vw", color: "#4B5563", margin: 0, marginBottom: "4.5vh" }}>
          Four more features that make Evenup practical for real-life use.
        </p>
      </div>

      {/* 2×2 grid */}
      <div
        style={{
          position: "absolute",
          top: "42vh",
          left: "8vw",
          right: "8vw",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gap: "2.5vh 3vw",
        }}
      >
        {/* Card 1 — Debt Simplification */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "2.8vh 2.5vw",
            boxShadow: "0 2px 14px rgba(17,24,39,0.07)",
            display: "flex",
            alignItems: "flex-start",
            gap: "1.5vw",
          }}
        >
          <div
            style={{
              width: "5vh",
              height: "5vh",
              minWidth: "5vh",
              backgroundColor: "#EEF2FF",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "2.2vh", height: "2.2vh", backgroundColor: "#4F46E5", borderRadius: "50%" }} />
          </div>
          <div>
            <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.5vh" }}>Debt Simplification</div>
            <div style={{ fontSize: "1.45vw", color: "#4B5563", lineHeight: 1.45 }}>Minimize transaction count — toggle in group settings</div>
          </div>
        </div>

        {/* Card 2 — Group Invites */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "2.8vh 2.5vw",
            boxShadow: "0 2px 14px rgba(17,24,39,0.07)",
            display: "flex",
            alignItems: "flex-start",
            gap: "1.5vw",
          }}
        >
          <div
            style={{
              width: "5vh",
              height: "5vh",
              minWidth: "5vh",
              backgroundColor: "#FFF7ED",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "2.2vh",
                height: "2.2vh",
                backgroundColor: "#F97316",
                borderRadius: "0.3vw",
                transform: "rotate(45deg)",
              }}
            />
          </div>
          <div>
            <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.5vh" }}>Group Invite Links</div>
            <div style={{ fontSize: "1.45vw", color: "#4B5563", lineHeight: 1.45 }}>Share a unique token link — anyone with it joins the group</div>
          </div>
        </div>

        {/* Card 3 — Archiving */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "2.8vh 2.5vw",
            boxShadow: "0 2px 14px rgba(17,24,39,0.07)",
            display: "flex",
            alignItems: "flex-start",
            gap: "1.5vw",
          }}
        >
          <div
            style={{
              width: "5vh",
              height: "5vh",
              minWidth: "5vh",
              backgroundColor: "#FFF7ED",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "2.2vh", height: "0.4vh", backgroundColor: "#F97316", borderRadius: "0.2vw" }} />
          </div>
          <div>
            <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.5vh" }}>Group Archiving</div>
            <div style={{ fontSize: "1.45vw", color: "#4B5563", lineHeight: 1.45 }}>Archive settled groups — hidden from the dashboard by default</div>
          </div>
        </div>

        {/* Card 4 — Recurring Expenses */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "2.8vh 2.5vw",
            boxShadow: "0 2px 14px rgba(17,24,39,0.07)",
            display: "flex",
            alignItems: "flex-start",
            gap: "1.5vw",
          }}
        >
          <div
            style={{
              width: "5vh",
              height: "5vh",
              minWidth: "5vh",
              backgroundColor: "#EEF2FF",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "2.2vh", height: "2.2vh", border: "0.35vh solid #4F46E5", borderRadius: "50%" }} />
          </div>
          <div>
            <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.5vh" }}>Recurring Expenses</div>
            <div style={{ fontSize: "1.45vw", color: "#4B5563", lineHeight: 1.45 }}>Flag recurring costs as weekly or monthly for easy tracking</div>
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>14 / 18</span>
      </div>
    </div>
  );
}
