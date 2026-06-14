export default function Slide07SplitTypes() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          width: "18vh",
          height: "18vh",
          backgroundColor: "rgba(79,70,229,0.06)",
          borderRadius: "2vh",
          transform: "rotate(15deg)",
          bottom: "8vh",
          left: "-4vh",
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
            Feature 3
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
          Flexible Split Types
        </h2>
        <p style={{ fontSize: "1.9vw", color: "#4B5563", margin: 0, marginBottom: "5vh" }}>
          Three modes to handle any real-world split scenario — no manual math required.
        </p>
      </div>

      {/* Three cards */}
      <div
        style={{
          position: "absolute",
          top: "42vh",
          left: "8vw",
          right: "8vw",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "2.5vw",
        }}
      >
        {/* Equal */}
        <div
          style={{
            backgroundColor: "#4F46E5",
            borderRadius: "1.4vw",
            padding: "4vh 3vw",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              width: "5vh",
              height: "5vh",
              backgroundColor: "rgba(255,255,255,0.2)",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "2.5vh",
            }}
          >
            <div style={{ fontSize: "2.5vh", fontWeight: 800, color: "#FFFFFF" }}>=</div>
          </div>
          <h3 style={{ fontSize: "2.2vw", fontWeight: 800, color: "#FFFFFF", margin: 0, marginBottom: "1.2vh" }}>Equal</h3>
          <p style={{ fontSize: "1.55vw", color: "rgba(255,255,255,0.8)", margin: 0, lineHeight: 1.5 }}>
            Split the total evenly across all members — default and most common.
          </p>
          <div style={{ marginTop: "2.5vh", fontSize: "1.4vw", color: "rgba(255,255,255,0.6)" }}>
            e.g. $120 ÷ 4 = $30 each
          </div>
        </div>

        {/* Exact */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.4vw",
            padding: "4vh 3vw",
            boxShadow: "0 2px 16px rgba(17,24,39,0.08)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              width: "5vh",
              height: "5vh",
              backgroundColor: "#FFF7ED",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "2.5vh",
            }}
          >
            <div style={{ fontSize: "2.5vh", fontWeight: 800, color: "#F97316" }}>$</div>
          </div>
          <h3 style={{ fontSize: "2.2vw", fontWeight: 800, color: "#111827", margin: 0, marginBottom: "1.2vh" }}>Exact</h3>
          <p style={{ fontSize: "1.55vw", color: "#4B5563", margin: 0, lineHeight: 1.5 }}>
            Assign a specific dollar amount to each person in the group.
          </p>
          <div style={{ marginTop: "2.5vh", fontSize: "1.4vw", color: "#9CA3AF" }}>
            e.g. Alex $40, Sam $35, Jo $45
          </div>
        </div>

        {/* Percentage */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.4vw",
            padding: "4vh 3vw",
            boxShadow: "0 2px 16px rgba(17,24,39,0.08)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              width: "5vh",
              height: "5vh",
              backgroundColor: "#EEF2FF",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "2.5vh",
            }}
          >
            <div style={{ fontSize: "2.5vh", fontWeight: 800, color: "#4F46E5" }}>%</div>
          </div>
          <h3 style={{ fontSize: "2.2vw", fontWeight: 800, color: "#111827", margin: 0, marginBottom: "1.2vh" }}>Percentage</h3>
          <p style={{ fontSize: "1.55vw", color: "#4B5563", margin: 0, lineHeight: 1.5 }}>
            Split by share — enter custom percentages that must sum to 100%.
          </p>
          <div style={{ marginTop: "2.5vh", fontSize: "1.4vw", color: "#9CA3AF" }}>
            e.g. 50% · 30% · 20%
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>7 / 18</span>
      </div>
    </div>
  );
}
