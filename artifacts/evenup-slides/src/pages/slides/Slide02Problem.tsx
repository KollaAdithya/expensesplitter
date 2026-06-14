export default function Slide02Problem() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{ backgroundColor: "#FAFAFA", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          width: "28vh",
          height: "28vh",
          borderRadius: "50%",
          backgroundColor: "rgba(249,115,22,0.06)",
          top: "-8vh",
          right: "-6vh",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "16vh",
          height: "16vh",
          borderRadius: "50%",
          backgroundColor: "rgba(79,70,229,0.06)",
          bottom: "10vh",
          left: "-5vh",
        }}
      />

      {/* Header section */}
      <div style={{ position: "absolute", top: "9vh", left: "8vw", right: "8vw" }}>
        {/* Badge */}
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
            The Problem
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
          Splitting costs is harder than it should be
        </h2>
        <p style={{ fontSize: "1.9vw", color: "#4B5563", margin: 0, marginBottom: "5vh", fontWeight: 400 }}>
          Manual tracking leads to confusion, awkwardness, and missed payments.
        </p>
      </div>

      {/* Three cards */}
      <div
        style={{
          position: "absolute",
          top: "42vh",
          left: "8vw",
          right: "8vw",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "2.5vw",
        }}
      >
        {/* Card 1 */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "3.5vh 2.5vw",
            boxShadow: "0 2px 16px rgba(17,24,39,0.07)",
            borderTop: "0.4vh solid #4F46E5",
          }}
        >
          <div
            style={{
              width: "5vh",
              height: "5vh",
              backgroundColor: "#EEF2FF",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "2vh",
            }}
          >
            <div style={{ width: "2.2vh", height: "2.2vh", backgroundColor: "#4F46E5", borderRadius: "0.3vw", transform: "rotate(45deg)" }} />
          </div>
          <h3 style={{ fontSize: "2vw", fontWeight: 700, color: "#111827", margin: 0, marginBottom: "1.2vh" }}>
            Forgotten costs
          </h3>
          <p style={{ fontSize: "1.65vw", color: "#4B5563", margin: 0, lineHeight: 1.5 }}>
            IOUs get lost in chat threads with no record and no follow-up.
          </p>
        </div>

        {/* Card 2 */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "3.5vh 2.5vw",
            boxShadow: "0 2px 16px rgba(17,24,39,0.07)",
            borderTop: "0.4vh solid #F97316",
          }}
        >
          <div
            style={{
              width: "5vh",
              height: "5vh",
              backgroundColor: "#FFF7ED",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "2vh",
            }}
          >
            <div style={{ width: "2.2vh", height: "0.4vh", backgroundColor: "#F97316", borderRadius: "0.2vw" }} />
          </div>
          <h3 style={{ fontSize: "2vw", fontWeight: 700, color: "#111827", margin: 0, marginBottom: "1.2vh" }}>
            Uneven splits
          </h3>
          <p style={{ fontSize: "1.65vw", color: "#4B5563", margin: 0, lineHeight: 1.5 }}>
            Nobody wants to pull out a calculator mid-dinner to figure out who owes what.
          </p>
        </div>

        {/* Card 3 */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.2vw",
            padding: "3.5vh 2.5vw",
            boxShadow: "0 2px 16px rgba(17,24,39,0.07)",
            borderTop: "0.4vh solid #4F46E5",
          }}
        >
          <div
            style={{
              width: "5vh",
              height: "5vh",
              backgroundColor: "#EEF2FF",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "2vh",
            }}
          >
            <div style={{ width: "2.2vh", height: "2.2vh", backgroundColor: "#4F46E5", borderRadius: "50%" }} />
          </div>
          <h3 style={{ fontSize: "2vw", fontWeight: 700, color: "#111827", margin: 0, marginBottom: "1.2vh" }}>
            Awkward reminders
          </h3>
          <p style={{ fontSize: "1.65vw", color: "#4B5563", margin: 0, lineHeight: 1.5 }}>
            Asking friends to pay back feels uncomfortable. Letting it slide builds resentment.
          </p>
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>2 / 18</span>
      </div>
    </div>
  );
}
