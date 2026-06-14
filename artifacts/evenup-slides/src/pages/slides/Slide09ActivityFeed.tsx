export default function Slide09ActivityFeed() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          width: "16vh",
          height: "16vh",
          backgroundColor: "rgba(249,115,22,0.07)",
          borderRadius: "2vh",
          transform: "rotate(30deg)",
          top: "5vh",
          right: "5vw",
        }}
      />

      {/* Left panel */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "46vw",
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
            Feature 5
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
          Activity Feed
        </h2>
        <p style={{ fontSize: "1.8vw", color: "#4B5563", margin: 0, marginBottom: "3.5vh", lineHeight: 1.5 }}>
          A chronological log of every action in a group — no surprises, full transparency.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "2vh" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Expense created, edited, and deleted events</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Payment recorded events with payer and payee</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Member joined or removed events</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Written server-side — cannot be spoofed or edited</span>
          </div>
        </div>
      </div>

      {/* Right panel — timeline feed mockup */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "50vw",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 5vw",
        }}
      >
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0" }}>
          <div style={{ fontSize: "1.1vw", fontWeight: 700, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2vh" }}>
            Activity · Tokyo Trip
          </div>

          {/* Timeline entry 1 */}
          <div style={{ display: "flex", gap: "1.5vw", paddingBottom: "2.5vh" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: "3vh", height: "3vh", backgroundColor: "#4F46E5", borderRadius: "50%", flexShrink: 0 }} />
              <div style={{ width: "0.2vh", flex: 1, backgroundColor: "#E5E7EB", marginTop: "0.5vh" }} />
            </div>
            <div style={{ paddingTop: "0.3vh" }}>
              <div style={{ fontSize: "1.6vw", fontWeight: 600, color: "#111827" }}>Alex added "Hotel Shibuya"</div>
              <div style={{ fontSize: "1.3vw", color: "#6B7280", marginTop: "0.3vh" }}>$320 · split equally · 2 hours ago</div>
            </div>
          </div>

          {/* Timeline entry 2 */}
          <div style={{ display: "flex", gap: "1.5vw", paddingBottom: "2.5vh" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: "3vh", height: "3vh", backgroundColor: "#F97316", borderRadius: "50%", flexShrink: 0 }} />
              <div style={{ width: "0.2vh", flex: 1, backgroundColor: "#E5E7EB", marginTop: "0.5vh" }} />
            </div>
            <div style={{ paddingTop: "0.3vh" }}>
              <div style={{ fontSize: "1.6vw", fontWeight: 600, color: "#111827" }}>Sam settled up with Alex</div>
              <div style={{ fontSize: "1.3vw", color: "#6B7280", marginTop: "0.3vh" }}>$80.00 payment recorded · 5 hours ago</div>
            </div>
          </div>

          {/* Timeline entry 3 */}
          <div style={{ display: "flex", gap: "1.5vw", paddingBottom: "2.5vh" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: "3vh", height: "3vh", backgroundColor: "#4F46E5", borderRadius: "50%", flexShrink: 0 }} />
              <div style={{ width: "0.2vh", flex: 1, backgroundColor: "#E5E7EB", marginTop: "0.5vh" }} />
            </div>
            <div style={{ paddingTop: "0.3vh" }}>
              <div style={{ fontSize: "1.6vw", fontWeight: 600, color: "#111827" }}>Jordan added "Ramen dinner"</div>
              <div style={{ fontSize: "1.3vw", color: "#6B7280", marginTop: "0.3vh" }}>$72 · percentage split · yesterday</div>
            </div>
          </div>

          {/* Timeline entry 4 */}
          <div style={{ display: "flex", gap: "1.5vw" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: "3vh", height: "3vh", backgroundColor: "#9CA3AF", borderRadius: "50%", flexShrink: 0 }} />
            </div>
            <div style={{ paddingTop: "0.3vh" }}>
              <div style={{ fontSize: "1.6vw", fontWeight: 600, color: "#111827" }}>Taylor joined Tokyo Trip</div>
              <div style={{ fontSize: "1.3vw", color: "#6B7280", marginTop: "0.3vh" }}>via invite link · 2 days ago</div>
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>9 / 18</span>
      </div>
    </div>
  );
}
