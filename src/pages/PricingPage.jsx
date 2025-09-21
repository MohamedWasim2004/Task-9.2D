import React, { useState } from "react";

export default function PricingPage() {
  const [loading, setLoading] = useState(false);

  async function handleGoPremium() {
    try {
      setLoading(true);
      const res = await fetch("/.netlify/functions/create-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Quick demo: one-time $15 (no priceId needed)
        body: JSON.stringify({ mode: "payment", amount: 1500 })
      });

      const text = await res.text();
      if (!res.ok) { alert(text); setLoading(false); return; }

      const data = JSON.parse(text);
      if (data.url) window.location.assign(data.url);
      else { alert(data.error || "No checkout URL"); setLoading(false); }
    } catch (e) {
      alert("Function/network error. Is `npx netlify dev` running on :8888?");
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 16 }}>
      <h1>Plans</h1>
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" }}>
        <div style={{ border: "1px solid #333", borderRadius: 12, padding: 16 }}>
          <h2>Free</h2>
          <ul><li>Core features</li><li>Basic post</li></ul>
        </div>
        <div style={{ border: "1px solid #333", borderRadius: 12, padding: 16 }}>
          <h2>Premium</h2>
          <ul><li>Custom themes</li><li>Analytics</li><li>Priority support</li></ul>
          <button onClick={handleGoPremium} disabled={loading}>
            {loading ? "Redirecting…" : "Go Premium"}
          </button>
        </div>
      </div>
    </div>
  );
}
