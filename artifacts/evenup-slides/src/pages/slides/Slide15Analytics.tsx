const base = import.meta.env.BASE_URL;

export default function Slide15Analytics() {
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
          borderRadius: "50%",
          backgroundColor: "rgba(249,115,22,0.07)",
          bottom: "10vh",
          left: "-4vh",
        }}
      />

      {/* Left panel */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "44vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 7vw",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5vw",
            backgroundColor: "rgba(79,70,229,0.1)",
            borderRadius: "2vw",
            padding: "0.55vh 1.1vw",
            marginBottom: "2.5vh",
            alignSelf: "flex-start",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#4F46E5", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Feature 14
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
            marginBottom: "1.5vh",
          }}
        >
          Spending Analytics
        </h2>
        <p style={{ fontSize: "1.8vw", color: "#4B5563", margin: 0, marginBottom: "3.5vh", lineHeight: 1.5 }}>
          A monthly breakdown of where the group's money actually went.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "2vh" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Monthly bar chart of total group spend</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Category breakdown — Dining, Travel, Groceries, etc.</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Built with Recharts — responsive SVG charts</span>
          </div>
        </div>
      </div>

      {/* Right panel — bar chart mockup */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "52vw",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 5vw",
        }}
      >
        <div style={{ width: "100%" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2.5vh" }}>
            Monthly Spend — Tokyo Trip
          </div>

          {/* Chart bars */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: "2vw", height: "28vh", marginBottom: "1.5vh" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8vh", flex: 1 }}>
              <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#4F46E5" }}>$420</div>
              <div style={{ width: "100%", height: "18vh", backgroundColor: "#4F46E5", borderRadius: "0.6vw 0.6vw 0 0" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8vh", flex: 1 }}>
              <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#4F46E5" }}>$610</div>
              <div style={{ width: "100%", height: "26vh", backgroundColor: "#4F46E5", borderRadius: "0.6vw 0.6vw 0 0" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8vh", flex: 1 }}>
              <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#C7D2FE" }}>$280</div>
              <div style={{ width: "100%", height: "12vh", backgroundColor: "#C7D2FE", borderRadius: "0.6vw 0.6vw 0 0" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8vh", flex: 1 }}>
              <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#4F46E5" }}>$545</div>
              <div style={{ width: "100%", height: "23vh", backgroundColor: "#4F46E5", borderRadius: "0.6vw 0.6vw 0 0" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.8vh", flex: 1 }}>
              <div style={{ fontSize: "1.3vw", fontWeight: 700, color: "#F97316" }}>$780</div>
              <div style={{ width: "100%", height: "100%", backgroundColor: "#F97316", borderRadius: "0.6vw 0.6vw 0 0" }} />
            </div>
          </div>

          {/* X-axis labels */}
          <div style={{ display: "flex", gap: "2vw" }}>
            <div style={{ flex: 1, textAlign: "center", fontSize: "1.3vw", color: "#6B7280", fontWeight: 500 }}>Feb</div>
            <div style={{ flex: 1, textAlign: "center", fontSize: "1.3vw", color: "#6B7280", fontWeight: 500 }}>Mar</div>
            <div style={{ flex: 1, textAlign: "center", fontSize: "1.3vw", color: "#6B7280", fontWeight: 500 }}>Apr</div>
            <div style={{ flex: 1, textAlign: "center", fontSize: "1.3vw", color: "#6B7280", fontWeight: 500 }}>May</div>
            <div style={{ flex: 1, textAlign: "center", fontSize: "1.3vw", color: "#6B7280", fontWeight: 500 }}>Jun</div>
          </div>
        </div>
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>Evenup · ISEM 564 - Assignment 1</span>
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>15 / 18</span>
      </div>
    </div>
  );
}
