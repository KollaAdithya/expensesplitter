export default function Slide08Balances() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          width: "20vh",
          height: "20vh",
          borderRadius: "50%",
          backgroundColor: "rgba(79,70,229,0.06)",
          top: "-5vh",
          right: "-4vh",
        }}
      />

      {/* Left column */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "50vw",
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
            Feature 4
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
          Balances & Settle Up
        </h2>
        <p style={{ fontSize: "1.8vw", color: "#4B5563", margin: 0, marginBottom: "3.5vh", lineHeight: 1.5 }}>
          See exactly who owes whom — then record payments to close out debts.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "2.2vh" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Net balances factor in both expenses and direct payments</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Debt simplification minimizes the total number of transactions</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Record a Settle Up payment between any two members</span>
          </div>
        </div>
      </div>

      {/* Right column — balance card mockup */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "46vw",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 5vw",
        }}
      >
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "1.8vh" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.8vh" }}>
            Group Balances
          </div>
          {/* Balance row — owes */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1vw",
              padding: "2.2vh 2.2vw",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 12px rgba(17,24,39,0.07)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "1.2vw" }}>
              <div style={{ width: "4.5vh", height: "4.5vh", backgroundColor: "#EEF2FF", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: "1.8vh", fontWeight: 700, color: "#4F46E5" }}>A</span>
              </div>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#111827" }}>Alex</span>
            </div>
            <span style={{ fontSize: "1.9vw", fontWeight: 800, color: "#16A34A" }}>+$37.50</span>
          </div>
          {/* Balance row — owed */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1vw",
              padding: "2.2vh 2.2vw",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 12px rgba(17,24,39,0.07)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "1.2vw" }}>
              <div style={{ width: "4.5vh", height: "4.5vh", backgroundColor: "#FFF7ED", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: "1.8vh", fontWeight: 700, color: "#F97316" }}>S</span>
              </div>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#111827" }}>Sam</span>
            </div>
            <span style={{ fontSize: "1.9vw", fontWeight: 800, color: "#DC2626" }}>-$22.00</span>
          </div>
          {/* Balance row */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1vw",
              padding: "2.2vh 2.2vw",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 12px rgba(17,24,39,0.07)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "1.2vw" }}>
              <div style={{ width: "4.5vh", height: "4.5vh", backgroundColor: "#EEF2FF", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: "1.8vh", fontWeight: 700, color: "#4F46E5" }}>J</span>
              </div>
              <span style={{ fontSize: "1.7vw", fontWeight: 600, color: "#111827" }}>Jordan</span>
            </div>
            <span style={{ fontSize: "1.9vw", fontWeight: 800, color: "#DC2626" }}>-$15.50</span>
          </div>
          {/* Settle up button style */}
          <div
            style={{
              backgroundColor: "#4F46E5",
              borderRadius: "1vw",
              padding: "2vh 2.2vw",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "0.5vh",
            }}
          >
            <span style={{ fontSize: "1.7vw", fontWeight: 700, color: "#FFFFFF" }}>Record Payment</span>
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>8 / 18</span>
      </div>
    </div>
  );
}
