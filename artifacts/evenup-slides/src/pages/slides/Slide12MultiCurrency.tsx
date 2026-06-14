export default function Slide12MultiCurrency() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Large background circle */}
      <div
        style={{
          position: "absolute",
          width: "60vh",
          height: "60vh",
          borderRadius: "50%",
          backgroundColor: "rgba(79,70,229,0.05)",
          top: "50%",
          right: "-10vh",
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
            backgroundColor: "rgba(79,70,229,0.1)",
            borderRadius: "2vw",
            padding: "0.55vh 1.1vw",
            marginBottom: "2vh",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#4F46E5", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Feature 8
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
          Multi-Currency Support
        </h2>
        <p style={{ fontSize: "1.9vw", color: "#4B5563", margin: 0, marginBottom: "4.5vh" }}>
          Each group has its own currency — amounts display correctly wherever you are in the world.
        </p>
      </div>

      {/* Two-column: big stat left, detail cards right */}
      <div
        style={{
          position: "absolute",
          top: "40vh",
          left: "8vw",
          right: "8vw",
          display: "grid",
          gridTemplateColumns: "0.8fr 1.2fr",
          gap: "5vw",
          alignItems: "center",
        }}
      >
        {/* Big stat */}
        <div>
          <div
            style={{
              fontSize: "10vw",
              fontWeight: 800,
              color: "#4F46E5",
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
            }}
          >
            150
            <span style={{ color: "#F97316" }}>+</span>
          </div>
          <div style={{ fontSize: "2vw", fontWeight: 600, color: "#111827", marginTop: "1.5vh" }}>currencies</div>
          <div style={{ fontSize: "1.55vw", color: "#4B5563", marginTop: "0.5vh" }}>supported via ISO 4217</div>
        </div>

        {/* Detail cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2vh" }}>
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1vw",
              padding: "2.2vh 2.2vw",
              boxShadow: "0 2px 12px rgba(17,24,39,0.07)",
              display: "flex",
              alignItems: "center",
              gap: "1.8vw",
            }}
          >
            <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#4F46E5", minWidth: "3.5vw" }}>$</div>
            <div>
              <div style={{ fontSize: "1.6vw", fontWeight: 600, color: "#111827" }}>Set per group</div>
              <div style={{ fontSize: "1.3vw", color: "#6B7280" }}>Currency chosen at group creation or in settings</div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1vw",
              padding: "2.2vh 2.2vw",
              boxShadow: "0 2px 12px rgba(17,24,39,0.07)",
              display: "flex",
              alignItems: "center",
              gap: "1.8vw",
            }}
          >
            <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#F97316", minWidth: "3.5vw" }}>€</div>
            <div>
              <div style={{ fontSize: "1.6vw", fontWeight: 600, color: "#111827" }}>Correct symbol &amp; formatting</div>
              <div style={{ fontSize: "1.3vw", color: "#6B7280" }}>Amounts show the right symbol everywhere in the UI</div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1vw",
              padding: "2.2vh 2.2vw",
              boxShadow: "0 2px 12px rgba(17,24,39,0.07)",
              display: "flex",
              alignItems: "center",
              gap: "1.8vw",
            }}
          >
            <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#4F46E5", minWidth: "3.5vw" }}>¥</div>
            <div>
              <div style={{ fontSize: "1.6vw", fontWeight: 600, color: "#111827" }}>Persisted on the group</div>
              <div style={{ fontSize: "1.3vw", color: "#6B7280" }}>Stored in the database, applied to all expenses</div>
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>12 / 18</span>
      </div>
    </div>
  );
}
