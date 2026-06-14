export default function Slide03MeetEvenup() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background accents */}
      <div
        style={{
          position: "absolute",
          width: "32vh",
          height: "32vh",
          borderRadius: "50%",
          backgroundColor: "rgba(79,70,229,0.07)",
          top: "-10vh",
          left: "-8vh",
        }}
      />

      {/* Left panel — big stat */}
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
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5vw",
            backgroundColor: "rgba(79,70,229,0.1)",
            borderRadius: "2vw",
            padding: "0.55vh 1.1vw",
            marginBottom: "3vh",
            alignSelf: "flex-start",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#4F46E5", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Meet Evenup
          </span>
        </div>

        <h2
          style={{
            fontSize: "4.2vw",
            fontWeight: 800,
            color: "#111827",
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            margin: 0,
            marginBottom: "2.5vh",
          }}
        >
          A full Splitwise clone, built from scratch
        </h2>
        <p style={{ fontSize: "1.9vw", color: "#4B5563", lineHeight: 1.5, margin: 0, marginBottom: "4vh" }}>
          Evenup covers the full lifecycle of shared expenses — create a group, log costs, split them fairly, and settle up.
        </p>

        {/* Big stat */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: "1.2vw" }}>
          <span style={{ fontSize: "9vw", fontWeight: 800, color: "#4F46E5", lineHeight: 1, letterSpacing: "-0.04em" }}>18</span>
          <div style={{ paddingBottom: "1.5vh" }}>
            <div style={{ fontSize: "1.8vw", fontWeight: 700, color: "#111827" }}>features</div>
            <div style={{ fontSize: "1.5vw", fontWeight: 400, color: "#4B5563" }}>built & shipped</div>
          </div>
        </div>
      </div>

      {/* Right panel — feature callouts */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "52vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 6vw 0 4vw",
          gap: "2.5vh",
        }}
      >
        {/* Feature row 1 */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "2.8vh 2.8vw",
            boxShadow: "0 2px 14px rgba(17,24,39,0.07)",
            display: "flex",
            alignItems: "center",
            gap: "2vw",
          }}
        >
          <div
            style={{
              width: "5.5vh",
              height: "5.5vh",
              minWidth: "5.5vh",
              backgroundColor: "#EEF2FF",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "2.5vh", height: "2.5vh", backgroundColor: "#4F46E5", borderRadius: "50%" }} />
          </div>
          <div>
            <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.4vh" }}>Groups & Members</div>
            <div style={{ fontSize: "1.5vw", color: "#4B5563" }}>Create groups, add participants, manage membership</div>
          </div>
        </div>

        {/* Feature row 2 */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "2.8vh 2.8vw",
            boxShadow: "0 2px 14px rgba(17,24,39,0.07)",
            display: "flex",
            alignItems: "center",
            gap: "2vw",
          }}
        >
          <div
            style={{
              width: "5.5vh",
              height: "5.5vh",
              minWidth: "5.5vh",
              backgroundColor: "#FFF7ED",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "2.5vh",
                height: "2.5vh",
                backgroundColor: "#F97316",
                borderRadius: "0.3vw",
                transform: "rotate(45deg)",
              }}
            />
          </div>
          <div>
            <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.4vh" }}>Expenses & Splits</div>
            <div style={{ fontSize: "1.5vw", color: "#4B5563" }}>Equal, exact, or percentage — three split modes</div>
          </div>
        </div>

        {/* Feature row 3 */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "2.8vh 2.8vw",
            boxShadow: "0 2px 14px rgba(17,24,39,0.07)",
            display: "flex",
            alignItems: "center",
            gap: "2vw",
          }}
        >
          <div
            style={{
              width: "5.5vh",
              height: "5.5vh",
              minWidth: "5.5vh",
              backgroundColor: "#EEF2FF",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "2.5vh", height: "0.4vh", backgroundColor: "#4F46E5", borderRadius: "0.2vw" }} />
          </div>
          <div>
            <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.4vh" }}>Balances & Settle Up</div>
            <div style={{ fontSize: "1.5vw", color: "#4B5563" }}>Net balances across payments and expenses</div>
          </div>
        </div>

        {/* Feature row 4 */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "2.8vh 2.8vw",
            boxShadow: "0 2px 14px rgba(17,24,39,0.07)",
            display: "flex",
            alignItems: "center",
            gap: "2vw",
          }}
        >
          <div
            style={{
              width: "5.5vh",
              height: "5.5vh",
              minWidth: "5.5vh",
              backgroundColor: "#FFF7ED",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "2.5vh", height: "2.5vh", backgroundColor: "#F97316", borderRadius: "50%" }} />
          </div>
          <div>
            <div style={{ fontSize: "1.85vw", fontWeight: 700, color: "#111827", marginBottom: "0.4vh" }}>Activity, Analytics & More</div>
            <div style={{ fontSize: "1.5vw", color: "#4B5563" }}>Feed, notifications, CSV export, multi-currency</div>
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>3 / 18</span>
      </div>
    </div>
  );
}
