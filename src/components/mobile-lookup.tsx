"use client";
import Link from "next/link";
import { useState } from "react";
import { KeyRound, Loader2, Smartphone } from "lucide-react";

type MobileShipment = { trackingNumber: string; origin: string; destination: string; currentStatus: string };

export function MobileLookup() {
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "code" | "done">("phone");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [shipments, setShipments] = useState<MobileShipment[]>([]);

  async function requestOtp() {
    setBusy(true); setError("");
    const response = await fetch("/api/track/request-otp", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ phone }) });
    const body = await response.json(); setBusy(false);
    if (!response.ok) { setError(body.error || "Unable to send a verification code."); return; }
    setStep("code");
  }
  async function verifyOtp() {
    setBusy(true); setError("");
    const response = await fetch("/api/track/verify-otp", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ phone, code }) });
    const body = await response.json(); setBusy(false);
    if (!response.ok) { setError(body.error || "Verification failed."); return; }
    setShipments(body.shipments); setStep("done");
  }
  return <section className="card tracking-shell" style={{ marginTop: 24 }}>
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}><span className="icon-box"><Smartphone size={20}/></span><div><h3 style={{ margin: 0 }}>Secure mobile lookup</h3><p className="muted" style={{ margin: "4px 0 0" }}>Shipment details are revealed only after a one-time code is verified.</p></div></div>
    {step === "phone" && <div className="search-row" style={{ marginTop: 18 }}><input className="input" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Registered mobile number"/><button className="btn btn-secondary" onClick={requestOtp} disabled={busy || phone.length < 7}>{busy && <Loader2 className="animate-spin" size={17}/>} Send OTP</button></div>}
    {step === "code" && <div className="search-row" style={{ marginTop: 18 }}><input className="input" inputMode="numeric" maxLength={6} value={code} onChange={e => setCode(e.target.value.replace(/\D/g, ""))} placeholder="6-digit verification code"/><button className="btn btn-primary" onClick={verifyOtp} disabled={busy || code.length !== 6}>{busy ? <Loader2 className="animate-spin" size={17}/> : <KeyRound size={17}/>} Verify</button></div>}
    {error && <p className="toast-note error">{error}</p>}
    {step === "done" && <div style={{ marginTop: 18 }}>{shipments.length ? shipments.map(x => <Link key={x.trackingNumber} href={`/track-shipment?tracking=${x.trackingNumber}`} className="detail-row"><strong>{x.trackingNumber}</strong><span>{x.origin} → {x.destination}</span></Link>) : <p className="muted">No active shipments were found for this verified number.</p>}</div>}
  </section>;
}
