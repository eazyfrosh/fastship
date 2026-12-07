"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clipboard, Eye, Loader2, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { statusLabels } from "@/lib/tracking";

type Item = {
  id: string;
  trackingNumber: string;
  receiverName: string;
  origin: string;
  destination: string;
  currentStatus: string;
  createdAt: string;
  estimatedDelivery?: string | null;
};

export function ShipmentTable() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");

  async function load(query = q, selectedStatus = status) {
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/shipments?q=${encodeURIComponent(query)}&status=${selectedStatus}`);
      const body = await response.json();
      setItems(body.items ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    async function loadInitial() {
      const response = await fetch("/api/admin/shipments?q=&status=");
      const body = await response.json();
      if (active) {
        setItems(body.items ?? []);
        setLoading(false);
      }
    }
    void loadInitial();
    return () => { active = false; };
  }, []);

  async function remove(id: string, tracking: string) {
    if (!confirm(`Delete ${tracking}? This cannot be undone.`)) return;
    const response = await fetch(`/api/admin/shipments/${id}`, { method: "DELETE" });
    if (response.ok) {
      toast.success("Shipment deleted");
      void load();
    } else {
      toast.error("Delete failed");
    }
  }

  return <>
    <div style={{ display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap", marginBottom: 18 }}>
      <div style={{ display: "flex", gap: 10, flex: 1, minWidth: 280 }}>
        <input className="input" placeholder="Search tracking, receiver, destination…" value={q} onChange={event => setQ(event.target.value)} onKeyDown={event => event.key === "Enter" && void load()} />
        <button className="btn btn-ghost" onClick={() => void load()} aria-label="Search shipments"><Search size={17} /></button>
        <select className="input" style={{ maxWidth: 190 }} value={status} onChange={event => { const next = event.target.value; setStatus(next); void load(q, next); }}>
          <option value="">All statuses</option>
          {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>
      <Link className="btn btn-primary" href="/admin/shipments/new"><Plus size={17} /> Create shipment</Link>
    </div>
    <div className="card table-wrap">
      {loading ? <p style={{ padding: 30 }}><Loader2 className="animate-spin" /> Loading shipments…</p> : <table>
        <thead><tr><th>Tracking no.</th><th>Receiver</th><th>Route</th><th>Status</th><th>Created</th><th>Estimated</th><th>Actions</th></tr></thead>
        <tbody>{items.map(item => <tr key={item.id}>
          <td style={{ fontWeight: 800 }}>{item.trackingNumber}</td><td>{item.receiverName}</td><td>{item.origin} → {item.destination}</td>
          <td><span className="status-pill">{statusLabels[item.currentStatus]}</span></td>
          <td>{new Date(item.createdAt).toLocaleDateString("en-US")}</td><td>{item.estimatedDelivery ? new Date(item.estimatedDelivery).toLocaleDateString("en-US") : "—"}</td>
          <td><span style={{ display: "flex", gap: 7 }}>
            <Link aria-label="View" className="btn btn-ghost" style={{ padding: 8 }} href={`/admin/shipments/${item.id}`}><Eye size={15} /></Link>
            <Link aria-label="Edit" className="btn btn-ghost" style={{ padding: 8 }} href={`/admin/shipments/${item.id}/edit`}><Pencil size={15} /></Link>
            <button aria-label="Copy tracking URL" className="btn btn-ghost" style={{ padding: 8 }} onClick={() => { void navigator.clipboard.writeText(`${location.origin}/track-shipment?tracking=${item.trackingNumber}`); toast.success("Tracking URL copied"); }}><Clipboard size={15} /></button>
            <button aria-label="Delete" className="btn btn-ghost" style={{ padding: 8, color: "#9f1239" }} onClick={() => void remove(item.id, item.trackingNumber)}><Trash2 size={15} /></button>
          </span></td>
        </tr>)}</tbody>
      </table>}
    </div>
  </>;
}
