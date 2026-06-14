export default function Slide13ReceiptPhotos() {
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
          backgroundColor: "rgba(249,115,22,0.07)",
          borderRadius: "2vh",
          transform: "rotate(20deg)",
          bottom: "8vh",
          right: "5vw",
        }}
      />

      {/* Left column */}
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
            Feature 9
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
          Receipt Photo Upload
        </h2>
        <p style={{ fontSize: "1.8vw", color: "#4B5563", margin: 0, marginBottom: "3.5vh", lineHeight: 1.5 }}>
          Attach a photo of the receipt to any expense for a permanent paper trail.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "2.2vh" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Upload image files directly from the expense form</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#4F46E5", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Stored in Replit Object Storage — secure &amp; persistent</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Thumbnail preview on the expense card</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "0.45vw", height: "0.45vw", minWidth: "0.45vw", backgroundColor: "#F97316", borderRadius: "50%", marginTop: "1.1vh" }} />
            <span style={{ fontSize: "1.75vw", color: "#111827", lineHeight: 1.45 }}>Full-size image opens in a lightbox on click</span>
          </div>
        </div>
      </div>

      {/* Right column — upload mockup */}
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
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "2vh" }}>
          {/* Upload area */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1.4vw",
              border: "0.2vh dashed #C7D2FE",
              padding: "4vh 2.5vw",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.5vh",
            }}
          >
            <div
              style={{
                width: "7vh",
                height: "7vh",
                backgroundColor: "#EEF2FF",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "3vh",
                  height: "3vh",
                  backgroundColor: "#4F46E5",
                  borderRadius: "0.5vw",
                }}
              />
            </div>
            <div style={{ fontSize: "1.7vw", fontWeight: 600, color: "#111827" }}>Attach Receipt</div>
            <div style={{ fontSize: "1.4vw", color: "#6B7280" }}>JPG, PNG, or HEIC · max 10 MB</div>
          </div>

          {/* Preview card */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "1.2vw",
              padding: "2.2vh 2.5vw",
              boxShadow: "0 2px 14px rgba(17,24,39,0.08)",
              display: "flex",
              alignItems: "center",
              gap: "2vw",
            }}
          >
            <div
              style={{
                width: "8vh",
                height: "8vh",
                backgroundColor: "#F3F4F6",
                borderRadius: "0.8vw",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: "4vh", height: "5vh", backgroundColor: "#D1D5DB", borderRadius: "0.4vw" }} />
            </div>
            <div>
              <div style={{ fontSize: "1.6vw", fontWeight: 600, color: "#111827" }}>receipt_dinner.jpg</div>
              <div style={{ fontSize: "1.3vw", color: "#6B7280", marginTop: "0.4vh" }}>2.1 MB · Uploaded</div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: "0.8vh",
                  fontSize: "1.2vw",
                  fontWeight: 600,
                  color: "#16A34A",
                  backgroundColor: "#F0FDF4",
                  padding: "0.3vh 0.8vw",
                  borderRadius: "1vw",
                }}
              >
                Saved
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
        <span style={{ fontSize: "1.05vw", color: "#9CA3AF", fontWeight: 500 }}>13 / 18</span>
      </div>
    </div>
  );
}
