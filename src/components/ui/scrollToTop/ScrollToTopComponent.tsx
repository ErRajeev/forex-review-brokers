"use client";

import ScrollToTop from "react-scroll-to-top";

export default function ScrollToTopComponent() {
  return (
    <>
      <ScrollToTop
        smooth
        color="white"
        style={{
          backgroundColor: "var(--color-primary)",
          borderRadius: "50%",
          width: "35px",
          height: "35px",
          boxShadow: "0 0 10px rgba(0, 0, 0, 0.8)",
          alignItems: "center",
          justifyContent: "center",
          display: "flex",
          right: "1.5rem",
          bottom: "1.5rem",
          padding: "0.5rem",
        }}
      />
    </>
  );
}
