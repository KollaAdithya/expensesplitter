export default function Slide18TryEvenup() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#111827", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background circles */}
      <div
        style={{
          position: "absolute",
          width: "55vh",
          height: "55vh",
          borderRadius: "50%",
          backgroundColor: "rgba(79,70,229,0.15)",
          top: "-15vh",
          right: "-12vh",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "35vh",
          height: "35vh",
          borderRadius: "50%",
          backgroundColor: "rgba(249,115,22,0.1)",
          bottom: "-8vh",
          left: "-8vh",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "20vh",
          height: "20vh",
          borderRadius: "50%",
          border: "0.4vh solid rgba(79,70,229,0.3)",
          bottom: "20vh",
          right: "15vw",
        }}
      />

      {/* Center content */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 12vw",
        }}
      >
        {/* Logo mark */}
        <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "4vh" }}>
          <div
            style={{
              width: "3.5vw",
              height: "3.5vw",
              backgroundColor: "#4F46E5",
              borderRadius: "0.6vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "1.6vw", height: "1.6vw", backgroundColor: "#FAFAFA", borderRadius: "50%" }} />
          </div>
          <span style={{ fontSize: "1.8vw", fontWeight: 800, color: "rgba(255,255,255,0.9)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            Evenup
          </span>
        </div>

        {/* Hero headline */}
        <h2
          style={{
            fontSize: "6.5vw",
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            textAlign: "center",
            margin: 0,
            marginBottom: "3vh",
          }}
        >
          Try it yourself
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "2vw",
            color: "rgba(255,255,255,0.65)",
            textAlign: "center",
            margin: 0,
            marginBottom: "5vh",
            lineHeight: 1.5,
            maxWidth: "52vw",
          }}
        >
          Live, deployed, and ready to use. Create a group, add an expense, and see your balances in seconds.
        </p>

        {/* URL pill */}
        <div
          style={{
            backgroundColor: "rgba(79,70,229,0.25)",
            border: "0.2vh solid rgba(79,70,229,0.5)",
            borderRadius: "3vw",
            padding: "1.5vh 3.5vw",
            marginBottom: "3vh",
          }}
        >
          <span style={{ fontSize: "2.2vw", fontWeight: 700, color: "#A5B4FC", letterSpacing: "-0.01em" }}>
            evenup.replit.app
          </span>
        </div>

        {/* Accent line */}
        <div style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
          <div style={{ width: "4vw", height: "0.35vh", backgroundColor: "rgba(255,255,255,0.2)" }} />
          <div style={{ width: "1vw", height: "0.35vh", backgroundColor: "#F97316" }} />
          <div style={{ width: "4vw", height: "0.35vh", backgroundColor: "rgba(255,255,255,0.2)" }} />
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
        <span style={{ fontSize: "1.05vw", color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>Evenup · ISEM 564 - Assignment 1</span>
        <span style={{ fontSize: "1.05vw", color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>18 / 18</span>
      </div>
    </div>
  );
}
