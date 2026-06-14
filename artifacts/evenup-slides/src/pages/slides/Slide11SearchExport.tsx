export default function Slide11SearchExport() {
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
          backgroundColor: "rgba(249,115,22,0.06)",
          top: "-5vh",
          left: "40vw",
        }}
      />

      {/* Header */}
      <div style={{ position: "absolute", top: "9vh", left: "8vw", right: "8vw" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5vw",
            backgroundColor: "rgba(249,115,22,0.12)",
            borderRadius: "2vw",
            padding: "0.55vh 1.1vw",
            marginBottom: "2vh",
          }}
        >
          <div style={{ width: "0.45vw", height: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%" }} />
          <span style={{ fontSize: "0.9vw", fontWeight: 700, color: "#F97316", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Feature 7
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
          Search, Filters &amp; CSV Export
        </h2>
        <p style={{ fontSize: "1.9vw", color: "#4B5563", margin: 0, marginBottom: "5vh" }}>
          Find any expense fast, then download the full dataset as a spreadsheet.
        </p>
      </div>

      {/* Three columns */}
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
        {/* Keyword Search */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.4vw",
            padding: "3.8vh 2.8vw",
            boxShadow: "0 2px 14px rgba(17,24,39,0.07)",
          }}
        >
          <div
            style={{
              width: "5.5vh",
              height: "5.5vh",
              backgroundColor: "#EEF2FF",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "2.5vh",
            }}
          >
            <div style={{ width: "2.2vh", height: "2.2vh", border: "0.35vh solid #4F46E5", borderRadius: "50%" }} />
          </div>
          <h3 style={{ fontSize: "2vw", fontWeight: 700, color: "#111827", margin: 0, marginBottom: "1.2vh" }}>
            Keyword Search
          </h3>
          <p style={{ fontSize: "1.55vw", color: "#4B5563", margin: 0, lineHeight: 1.55 }}>
            Filter expenses by description text in real time — no submit needed.
          </p>
        </div>

        {/* Category Filters */}
        <div
          style={{
            backgroundColor: "#4F46E5",
            borderRadius: "1.4vw",
            padding: "3.8vh 2.8vw",
          }}
        >
          <div
            style={{
              width: "5.5vh",
              height: "5.5vh",
              backgroundColor: "rgba(255,255,255,0.2)",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "2.5vh",
            }}
          >
            <div style={{ width: "2.2vh", height: "0.4vh", backgroundColor: "#FFFFFF", borderRadius: "0.2vw" }} />
          </div>
          <h3 style={{ fontSize: "2vw", fontWeight: 700, color: "#FFFFFF", margin: 0, marginBottom: "1.2vh" }}>
            Category Filters
          </h3>
          <p style={{ fontSize: "1.55vw", color: "rgba(255,255,255,0.8)", margin: 0, lineHeight: 1.55 }}>
            Narrow by category or paid-by member — combinable with keyword search.
          </p>
        </div>

        {/* CSV Download */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "1.4vw",
            padding: "3.8vh 2.8vw",
            boxShadow: "0 2px 14px rgba(17,24,39,0.07)",
          }}
        >
          <div
            style={{
              width: "5.5vh",
              height: "5.5vh",
              backgroundColor: "#FFF7ED",
              borderRadius: "0.8vw",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "2.5vh",
            }}
          >
            <div
              style={{
                width: "2.2vh",
                height: "2.2vh",
                backgroundColor: "#F97316",
                borderRadius: "0.3vw",
                transform: "rotate(45deg)",
              }}
            />
          </div>
          <h3 style={{ fontSize: "2vw", fontWeight: 700, color: "#111827", margin: 0, marginBottom: "1.2vh" }}>
            CSV Download
          </h3>
          <p style={{ fontSize: "1.55vw", color: "#4B5563", margin: 0, lineHeight: 1.55 }}>
            One-click export of all group expenses as a spreadsheet-ready .csv file.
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>11 / 18</span>
      </div>
    </div>
  );
}
