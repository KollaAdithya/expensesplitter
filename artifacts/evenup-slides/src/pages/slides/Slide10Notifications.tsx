export default function Slide10Notifications() {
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
          backgroundColor: "rgba(79,70,229,0.06)",
          bottom: "5vh",
          right: "-6vh",
        }}
      />

      {/* Left panel */}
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
            backgroundColor: "rgba(79,70,229,0.1)",
            borderRadius: "2vw",
            padding: "0.55vh 1.1vw",
            marginBottom: "2.5vh",
            alignSelf: "flex-start",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#4F46E5", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Feature 6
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
          In-App Notifications
        </h2>
        <p style={{ fontSize: "1.8vw", color: "#4B5563", margin: 0, marginBottom: "3.5vh", lineHeight: 1.5 }}>
          A real-time bell icon in the header keeps users informed without leaving the app.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "2.2vh" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Triggered server-side on every group mutation</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Unread badge count on the bell icon</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Mark individual or all notifications as read</span>
          </div>
        </div>
      </div>

      {/* Right panel — notification panel mockup */}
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
            borderRadius: "1.4vw",
            boxShadow: "0 4px 24px rgba(17,24,39,0.1)",
            width: "100%",
            overflow: "hidden",
          }}
        >
          {/* Panel header */}
          <div
            style={{
              padding: "2.2vh 2.5vw",
              borderBottom: "1px solid #F3F4F6",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: "1.8vw", fontWeight: 700, color: "#111827" }}>Notifications</span>
            <div
              style={{
                backgroundColor: "#4F46E5",
                borderRadius: "2vw",
                padding: "0.3vh 0.8vw",
                fontSize: "1.2vw",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              3
            </div>
          </div>

          {/* Notification 1 — unread */}
          <div
            style={{
              padding: "2vh 2.5vw",
              borderBottom: "1px solid #F3F4F6",
              backgroundColor: "#F5F3FF",
              display: "flex",
              gap: "1.2vw",
              alignItems: "flex-start",
            }}
          >
            <div style={{ width: "0.6vw", height: "0.6vw", minWidth: "0.6vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "0.8vh" }} />
            <div>
              <div style={{ fontSize: "1.5vw", fontWeight: 600, color: "#111827" }}>Alex added "Shinkansen tickets"</div>
              <div style={{ fontSize: "1.3vw", color: "#6B7280", marginTop: "0.3vh" }}>Tokyo Trip · $210 · 10 min ago</div>
            </div>
          </div>

          {/* Notification 2 — unread */}
          <div
            style={{
              padding: "2vh 2.5vw",
              borderBottom: "1px solid #F3F4F6",
              backgroundColor: "#F5F3FF",
              display: "flex",
              gap: "1.2vw",
              alignItems: "flex-start",
            }}
          >
            <div style={{ width: "0.6vw", height: "0.6vw", minWidth: "0.6vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "0.8vh" }} />
            <div>
              <div style={{ fontSize: "1.5vw", fontWeight: 600, color: "#111827" }}>Sam settled up with you</div>
              <div style={{ fontSize: "1.3vw", color: "#6B7280", marginTop: "0.3vh" }}>$80.00 payment · 1 hour ago</div>
            </div>
          </div>

          {/* Notification 3 — read */}
          <div
            style={{
              padding: "2vh 2.5vw",
              display: "flex",
              gap: "1.2vw",
              alignItems: "flex-start",
            }}
          >
            <div style={{ width: "0.6vw", height: "0.6vw", minWidth: "0.6vw", backgroundColor: "#D1D5DB", borderRadius: "50%", marginTop: "0.8vh" }} />
            <div>
              <div style={{ fontSize: "1.5vw", fontWeight: 400, color: "#6B7280" }}>Taylor joined Tokyo Trip</div>
              <div style={{ fontSize: "1.3vw", color: "#9CA3AF", marginTop: "0.3vh" }}>2 days ago</div>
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>10 / 18</span>
      </div>
    </div>
  );
}
