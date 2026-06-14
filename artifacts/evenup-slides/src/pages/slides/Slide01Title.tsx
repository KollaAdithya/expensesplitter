const base = import.meta.env.BASE_URL;

export default function Slide01Title() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Left panel */}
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
        {/* Logo mark */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.8vw", marginBottom: "3vh" }}>
          <div
            style={{
              width: "2.4vw",
              height: "2.4vw",
              backgroundColor: "#4F46E5",
              borderRadius: "0.4vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: "1.2vw", height: "1.2vw", backgroundColor: "#FAFAFA", borderRadius: "50%" }} />
          </div>
          <span style={{ fontSize: "1.2vw", fontWeight: 800, color: "#4F46E5", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            Evenup
          </span>
        </div>

        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5vw",
            backgroundColor: "rgba(249,115,22,0.12)",
            borderRadius: "2vw",
            padding: "0.6vh 1.2vw",
            marginBottom: "2.5vh",
            alignSelf: "flex-start",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#F97316", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            ISEM 564 - Assignment 1
          </span>
        </div>

        {/* Hero headline */}
        <h1
          style={{
            fontSize: "7.5vw",
            fontWeight: 800,
            color: "#111827",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            margin: 0,
            marginBottom: "2.5vh",
          }}
        >
          Even
          <span style={{ color: "#4F46E5" }}>up.</span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "2vw",
            fontWeight: 400,
            color: "#4B5563",
            lineHeight: 1.45,
            margin: 0,
            marginBottom: "4vh",
            maxWidth: "36vw",
          }}
        >
          Fair, fast expense splitting for groups — track shared costs, settle debts, and stay in sync.
        </p>

        {/* Accent line */}
        <div style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
          <div style={{ width: "4vw", height: "0.35vh", backgroundColor: "#4F46E5" }} />
          <div style={{ width: "1vw", height: "0.35vh", backgroundColor: "#F97316" }} />
        </div>
      </div>

      {/* Right panel — illustration */}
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
          overflow: "hidden",
        }}
      >
        {/* Large indigo circle background */}
        <div
          style={{
            position: "absolute",
            width: "55vh",
            height: "55vh",
            borderRadius: "50%",
            backgroundColor: "#EEF2FF",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
        {/* Accent ring */}
        <div
          style={{
            position: "absolute",
            width: "62vh",
            height: "62vh",
            borderRadius: "50%",
            border: "0.3vh solid rgba(79,70,229,0.15)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
        {/* Floating orange accent dot */}
        <div
          style={{
            position: "absolute",
            width: "3.5vh",
            height: "3.5vh",
            borderRadius: "50%",
            backgroundColor: "#F97316",
            top: "20%",
            right: "18%",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "2vh",
            height: "2vh",
            borderRadius: "50%",
            backgroundColor: "#4F46E5",
            bottom: "24%",
            left: "16%",
          }}
        />
        {/* Hero illustration */}
        <img
          src={`${base}hero-illustration.png`}
          crossOrigin="anonymous"
          alt="Group of friends splitting expenses"
          style={{
            position: "relative",
            zIndex: 1,
            width: "42vh",
            height: "42vh",
            objectFit: "contain",
          }}
        />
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>1 / 18</span>
      </div>
    </div>
  );
}
