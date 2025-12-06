import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>© {new Date().getFullYear()} TechLearn</div>
          <div className="muted">Feito com ♥</div>
        </div>
      </div>
    </footer>
  );
}