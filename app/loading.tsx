"use client";
export default function Loading() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "rgba(255, 255, 255, 0.7)",
      }}
    >
      <div
        style={{
          width: "70px",
          height: "70px",
          border: "8px solid #ddd",
          borderTopColor: "#0070f3",
          borderRadius: "50%",
          animation: "spin 0.7s linear infinite",
        }}
      />

      <style jsx>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
