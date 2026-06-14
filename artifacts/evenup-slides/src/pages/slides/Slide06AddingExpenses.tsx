export default function Slide06AddingExpenses() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          width: "24vh",
          height: "24vh",
          borderRadius: "50%",
          backgroundColor: "rgba(249,115,22,0.06)",
          bottom: "-6vh",
          right: "30vw",
        }}
      />

      {/* Left column — text */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "48vw",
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
            backgroundColor: "rgba(249,115,22,0.12)",
            borderRadius: "2vw",
            padding: "0.55vh 1.1vw",
            marginBottom: "2.5vh",
            alignSelf: "flex-start",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#F97316", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Feature 2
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
          Adding Expenses
        </h2>
        <p style={{ fontSize: "1.8vw", color: "#4B5563", margin: 0, marginBottom: "3.5vh", lineHeight: 1.5 }}>
          Log any shared cost with a description, amount, category, payer, and date.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "2vh" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Custom categories — Groceries, Dining, Travel, Utilities, and more</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Who paid — assign payer from any group member</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Custom expense date — log past expenses accurately</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Edit or delete any expense at any time</span>
          </div>
        </div>
      </div>

      {/* Right column — expense card mockup */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "48vw",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 5vw",
        }}
      >
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.6vw",
            padding: "3.5vh 3vw",
            boxShadow: "0 4px 24px rgba(17,24,39,0.1)",
            width: "100%",
          }}
        >
          <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2.5vh" }}>
            New Expense
          </div>

          <div style={{ marginBottom: "2vh" }}>
            <div style={{ fontSize: "1.2vw", fontWeight: 600, color: "#6B7280", marginBottom: "0.7vh" }}>Description</div>
            <div style={{ backgroundColor: "#F9FAFB", borderRadius: "0.6vw", padding: "1.2vh 1.4vw", fontSize: "1.7vw", fontWeight: 500, color: "#111827", border: "1px solid #E5E7EB" }}>
              Tokyo dinner for 4
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5vw", marginBottom: "2vh" }}>
            <div>
              <div style={{ fontSize: "1.2vw", fontWeight: 600, color: "#6B7280", marginBottom: "0.7vh" }}>Amount</div>
              <div style={{ backgroundColor: "#EEF2FF", borderRadius: "0.6vw", padding: "1.2vh 1.4vw", fontSize: "1.7vw", fontWeight: 700, color: "#4F46E5", border: "1px solid #E0E7FF" }}>
                $148.00
              </div>
            </div>
            <div>
              <div style={{ fontSize: "1.2vw", fontWeight: 600, color: "#6B7280", marginBottom: "0.7vh" }}>Paid by</div>
              <div style={{ backgroundColor: "#F9FAFB", borderRadius: "0.6vw", padding: "1.2vh 1.4vw", fontSize: "1.7vw", fontWeight: 500, color: "#111827", border: "1px solid #E5E7EB" }}>
                Alex
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5vw" }}>
            <div>
              <div style={{ fontSize: "1.2vw", fontWeight: 600, color: "#6B7280", marginBottom: "0.7vh" }}>Category</div>
              <div style={{ backgroundColor: "#FFF7ED", borderRadius: "0.6vw", padding: "1.2vh 1.4vw", fontSize: "1.7vw", fontWeight: 500, color: "#F97316", border: "1px solid #FED7AA" }}>
                Dining
              </div>
            </div>
            <div>
              <div style={{ fontSize: "1.2vw", fontWeight: 600, color: "#6B7280", marginBottom: "0.7vh" }}>Date</div>
              <div style={{ backgroundColor: "#F9FAFB", borderRadius: "0.6vw", padding: "1.2vh 1.4vw", fontSize: "1.7vw", fontWeight: 500, color: "#111827", border: "1px solid #E5E7EB" }}>
                Jun 10, 2026
              </div>
            </div>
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>6 / 18</span>
      </div>
    </div>
  );
}
