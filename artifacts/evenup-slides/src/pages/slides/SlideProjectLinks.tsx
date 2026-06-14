const base = import.meta.env.BASE_URL;

export default function SlideProjectLinks() {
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
          width: "45vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 6vw",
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
            Live & Open Source
          </span>
        </div>

        {/* Heading */}
        <h2
          style={{
            fontSize: "4.2vw",
            fontWeight: 800,
            color: "#111827",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            margin: 0,
            marginBottom: "1.5vh",
          }}
        >
          Try it.
          <br />
          <span style={{ color: "#4F46E5" }}>Explore it.</span>
        </h2>

        <p style={{ fontSize: "1.3vw", color: "#6B7280", fontWeight: 400, margin: 0, marginBottom: "4vh", lineHeight: 1.5 }}>
          Evenup is deployed to production and fully open-sourced on GitHub.
        </p>

        {/* Live App Card — clickable link */}
        <a
          href="https://expense-splitter-adityakolla9.replit.app/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: "none",
            backgroundColor: "#fff",
            border: "0.15vh solid #E5E7EB",
            borderRadius: "1.2vw",
            padding: "2vh 2vw",
            marginBottom: "1.8vh",
            display: "flex",
            alignItems: "center",
            gap: "1.4vw",
            boxShadow: "0 0.4vh 1.6vh rgba(79,70,229,0.08)",
            cursor: "pointer",
          }}
        >
          {/* Replit icon */}
          <div
            style={{
              width: "3.2vw",
              height: "3.2vw",
              borderRadius: "0.7vw",
              backgroundColor: "#EEF2FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="8" height="8" rx="1.5" fill="#4F46E5" />
              <rect x="13" y="3" width="8" height="8" rx="1.5" fill="#4F46E5" opacity="0.5" />
              <rect x="3" y="13" width="8" height="8" rx="1.5" fill="#4F46E5" opacity="0.5" />
              <rect x="13" y="13" width="8" height="8" rx="1.5" fill="#4F46E5" opacity="0.3" />
            </svg>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.4vh" }}>
              Live App
            </div>
            <div style={{ fontSize: "1.05vw", fontWeight: 700, color: "#111827", wordBreak: "break-all" }}>
              expense-splitter-adityakolla9.replit.app
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#4F46E5",
              color: "#fff",
              fontSize: "0.85vw",
              fontWeight: 700,
              padding: "0.7vh 1.2vw",
              borderRadius: "0.6vw",
              flexShrink: 0,
            }}
          >
            Visit ↗
          </div>
        </a>

        {/* GitHub Card — clickable link */}
        <a
          href="https://github.com/KollaAdithya/expensesplitter"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: "none",
            backgroundColor: "#fff",
            border: "0.15vh solid #E5E7EB",
            borderRadius: "1.2vw",
            padding: "2vh 2vw",
            display: "flex",
            alignItems: "center",
            gap: "1.4vw",
            boxShadow: "0 0.4vh 1.6vh rgba(0,0,0,0.05)",
            cursor: "pointer",
          }}
        >
          {/* GitHub icon */}
          <div
            style={{
              width: "3.2vw",
              height: "3.2vw",
              borderRadius: "0.7vw",
              backgroundColor: "#F3F4F6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="60%" height="60%" viewBox="0 0 24 24" fill="#111827">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "0.85vw", fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.4vh" }}>
              Source Code
            </div>
            <div style={{ fontSize: "1.05vw", fontWeight: 700, color: "#111827" }}>
              github.com/KollaAdithya/expensesplitter
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#111827",
              color: "#fff",
              fontSize: "0.85vw",
              fontWeight: 700,
              padding: "0.7vh 1.2vw",
              borderRadius: "0.6vw",
              flexShrink: 0,
            }}
          >
            View ↗
          </div>
        </a>

        {/* Accent line */}
        <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginTop: "3vh" }}>
          <div style={{ width: "4vw", height: "0.35vh", backgroundColor: "#4F46E5" }} />
          <div style={{ width: "1vw", height: "0.35vh", backgroundColor: "#F97316" }} />
        </div>
      </div>

      {/* Right panel — screenshot */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "55vw",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F3F4F6",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "50vh",
            height: "50vh",
            borderRadius: "50%",
            backgroundColor: "rgba(79,70,229,0.06)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "3vh",
            height: "3vh",
            borderRadius: "50%",
            backgroundColor: "#F97316",
            top: "18%",
            right: "14%",
            opacity: 0.7,
          }}
        />

        {/* Screenshot card */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "82%",
            borderRadius: "1.5vw",
            overflow: "hidden",
            boxShadow: "0 2vh 6vh rgba(0,0,0,0.18)",
            border: "0.15vh solid rgba(0,0,0,0.08)",
          }}
        >
          {/* Fake browser chrome */}
          <div
            style={{
              backgroundColor: "#1F2937",
              padding: "1.2vh 1.8vw",
              display: "flex",
              alignItems: "center",
              gap: "0.6vw",
            }}
          >
            <div style={{ width: "0.9vw", height: "0.9vw", borderRadius: "50%", backgroundColor: "#EF4444" }} />
            <div style={{ width: "0.9vw", height: "0.9vw", borderRadius: "50%", backgroundColor: "#F59E0B" }} />
            <div style={{ width: "0.9vw", height: "0.9vw", borderRadius: "50%", backgroundColor: "#10B981" }} />
            <div
              style={{
                flex: 1,
                backgroundColor: "#374151",
                borderRadius: "0.4vw",
                padding: "0.4vh 1vw",
                marginLeft: "1vw",
                fontSize: "0.75vw",
                color: "#9CA3AF",
                fontFamily: "monospace",
              }}
            >
              expense-splitter-adityakolla9.replit.app
            </div>
          </div>
          <img
            src={`${base}deployment-screenshot.png`}
            alt="Evenup deployed on Replit"
            style={{ width: "100%", display: "block", objectFit: "cover" }}
          />
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: "3.5vh",
          left: "6vw",
          right: "5vw",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>Evenup · ISEM 564 - Assignment 1</span>
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>2 / 18</span>
      </div>
    </div>
  );
}
