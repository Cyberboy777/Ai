"use client";

import Link from "next/link";
import { useState } from "react";

export default function AdminPage() {
  const [notice, setNotice] = useState(false);
  return (
    <main className="admin-page">
      <header className="topbar"><Link className="brand" href="/"><span className="brand-mark">R</span> remotion<span className="brand-ai">.ai</span></Link><Link className="text-button" href="/">← Back to site</Link></header>
      <section className="admin-card">
        <div className="eyebrow">CONTROL ROOM</div><h1>Admin <span className="gradient-text">workspace.</span></h1>
        <p>This is the starting point for managing your template library. Secure admin authentication will be connected before any real management actions are enabled.</p>
        <div className="admin-feature"><span>01</span><div><strong>Template library</strong><small>Upload videos, covers, prices and people counts.</small></div><b>Coming soon</b></div>
        <div className="admin-feature"><span>02</span><div><strong>Payment review</strong><small>Review customer receipts and approve orders.</small></div><b>Coming soon</b></div>
        <div className="admin-feature"><span>03</span><div><strong>Generation queue</strong><small>Track video jobs and delivery status.</small></div><b>Coming soon</b></div>
        <button className="primary-button full-button" onClick={() => setNotice(true)}>Admin setup status <span>↗</span></button>
        {notice && <small className="notice">Admin login is not active yet. We will add secure authentication before launch.</small>}
      </section>
    </main>
  );
}