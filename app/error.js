"use client";

export default function GlobalError({ error, reset }) {
  console.error("GLOBAL ERROR →", error);

  return (
    <html>
      <body
        style={{
          padding: "40px",
          textAlign: "center",
          fontFamily: "sans-serif",
          background: "#fff1f0",
        }}
      >
        <h1 style={{ color: "#cf1322" }}>⚠️ Something went wrong</h1>

        <p style={{ color: "#8c8c8c", marginBottom: "20px" }}>
          {error?.message || "Unexpected error occurred"}
        </p>

        <button
          onClick={() => reset()}
          style={{
            background: "#cf1322",
            color: "#fff",
            padding: "12px 25px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Try Again
        </button>
      </body>
    </html>
  );
}
