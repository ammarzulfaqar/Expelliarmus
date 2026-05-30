import React, { useState, useEffect, useRef } from "react";

// ─── STYLES ───────────────────────────────────────────────────────────────────

const inject = () => {
  if (document.getElementById("ci-s")) return;
  const el = document.createElement("style");
  el.id = "ci-s";
  el.textContent = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap');
:root{
  --cv:#F5F0E8; --sf:#FDFAF6; --sf2:#EDE8DF;
  --bd:#E5DDD1; --bd2:#C5B49C;
  --g:#1A3D2B; --gm:#2D6248; --gl:#4A8C68; --gp:#EAF4EE;
  --au:#B8893A; --al:#DFA84A; --ap:#FDF5E6;
  --t:#1A2820; --tm:#3D5448; --tl:#6B8A7A; --tf:#9DB5A8;
  --ok:#16A34A; --op:#DCFCE7;
  --er:#DC2626; --ep:#FEE2E2;
  --wn:#D97706; --wp:#FEF3C7;
  --sd:0 4px 20px rgba(26,61,43,.08),0 1px 4px rgba(26,61,43,.03);
  --sd2:0 12px 40px rgba(26,61,43,.14),0 3px 10px rgba(26,61,43,.05);
  --r1:8px; --r2:12px; --r3:16px; --r4:22px;
  --sp:cubic-bezier(.34,1.56,.64,1);
  --ez:cubic-bezier(.4,0,.2,1);
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--cv);font-family:'Plus Jakarta Sans',sans-serif;color:var(--t);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
input,select,textarea,button{font-family:inherit}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
@keyframes slideR{from{opacity:0;transform:translateX(-15px)}to{opacity:1;transform:translateX(0)}}
@keyframes pop{0%{transform:scale(.5);opacity:0}65%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}}
@keyframes fall{0%{transform:translateY(-80px) rotate(0);opacity:1}100%{transform:translateY(120vh) rotate(900deg);opacity:0}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes tIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes tOut{to{opacity:0;transform:translateY(10px)}}
.card{background:var(--sf);border:1.5px solid var(--bd);border-radius:var(--r3);box-shadow:var(--sd)}
.btn{cursor:pointer;border:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;letter-spacing:-.01em;transition:transform .18s var(--sp),opacity .15s;-webkit-tap-highlight-color:transparent}
.btn:hover:not(:disabled){transform:translateY(-2px)}
.btn:active:not(:disabled){transform:scale(.97)!important}
.btn:disabled{opacity:.5;cursor:not-allowed;transform:none!important}
.inp{outline:none;border:1.5px solid var(--bd);border-radius:var(--r2);padding:12px 15px;background:var(--sf);color:var(--t);width:100%;font-size:14.5px;transition:border-color .18s,box-shadow .18s;-webkit-appearance:none}
.inp:focus{border-color:var(--gm);box-shadow:0 0 0 3.5px rgba(45,98,72,.11)}
.inp::placeholder{color:var(--tf)}
.inp:hover:not(:focus){border-color:var(--bd2)}
.prow{display:flex;align-items:center;gap:12px;padding:12px 15px;border-radius:var(--r2);margin-bottom:7px;transition:background .15s,border-color .15s;border:1.5px solid transparent;-webkit-tap-highlight-color:transparent}
.prow.tap{cursor:pointer}
.prow.tap:hover{background:var(--sf2)!important}
.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px 4px;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:.03em;text-transform:uppercase}
.b-ok{background:var(--op);color:var(--ok)}
.b-no{background:var(--wp);color:var(--wn)}
.smask{position:fixed;inset:0;background:rgba(10,26,18,.52);z-index:200;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:fadeIn .22s ease}
.sht{position:fixed;bottom:0;left:0;right:0;background:var(--sf);border-radius:24px 24px 0 0;padding:0 22px 52px;z-index:201;animation:slideUp .4s var(--sp);max-height:90vh;overflow-y:auto;-webkit-overflow-scrolling:touch}
.hdl{width:40px;height:4px;background:var(--bd);border-radius:2px;margin:10px auto 22px}
.twrap{position:fixed;bottom:30px;left:50%;transform:translateX(-50%);z-index:999;display:flex;flex-direction:column-reverse;gap:8px;align-items:center;pointer-events:none;width:calc(100% - 40px);max-width:360px}
.toast{padding:12px 20px;border-radius:99px;font-size:13.5px;font-weight:600;display:flex;align-items:center;gap:8px;box-shadow:0 8px 32px rgba(0,0,0,.22);animation:tIn .3s var(--sp);white-space:nowrap}
.toast.bye{animation:tOut .25s ease forwards}
.t-ok{background:var(--g);color:#fff}
.t-er{background:var(--er);color:#fff}
.t-i{background:var(--t);color:#fff}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--bd2);border-radius:2px}
::selection{background:rgba(45,98,72,.18)}
  `;
  document.head.appendChild(el);
};

// ─── TOAST SYSTEM ─────────────────────────────────────────────────────────────

let _setT;
const toast = (msg, type = "ok") => {
  if (!_setT) return;
  const id = Date.now() + Math.random();
  _setT(ts => [...ts, { id, msg, type }]);
  setTimeout(() => {
    _setT(ts => ts.map(t => t.id === id ? { ...t, bye: true } : t));
    setTimeout(() => _setT(ts => ts.filter(t => t.id !== id)), 280);
  }, 2800);
};

const ToastLayer = () => {
  const [toasts, setToasts] = useState([]);
  _setT = setToasts;
  const icons = { ok: "✓", er: "✕", i: "ℹ" };
  return (
    <div className="twrap">
      {toasts.map(t => (
        <div key={t.id} className={`toast t-${t.type}${t.bye ? " bye" : ""}`}>
          {icons[t.type] || "✓"} {t.msg}
        </div>
      ))}
    </div>
  );
};

// ─── CONSTANTS + UTILS ────────────────────────────────────────────────────────

const CATS = [
  { k: "meal", l: "Makan", e: "🍜" }, { k: "event", l: "Event", e: "🎉" },
  { k: "trip", l: "Trip", e: "✈️" }, { k: "util", l: "Bills", e: "💡" },
  { k: "sport", l: "Sports", e: "⚽" }, { k: "other", l: "Other", e: "💰" },
];
const PAY = ["PayNow", "Bank Transfer", "Cash", "PayLah", "GrabPay", "Venmo", "Other"];
const CUR = ["SGD", "MYR", "USD", "GBP", "EUR", "AUD", "INR"];

const genId = (n = 8) => {
  const C = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: n }, () => C[Math.floor(Math.random() * C.length)]).join("");
};
const fmtCode = id => `${id.slice(0, 4)} · ${id.slice(4)}`;
const fmtAmt = (v, c = "SGD") => `${c} ${Number(v).toFixed(2)}`;
const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric" });
const relTime = ts => {
  const d = Date.now() - new Date(ts);
  if (d < 60000) return "just now";
  if (d < 3600000) return `${Math.floor(d / 60000)}m ago`;
  if (d < 86400000) return `${Math.floor(d / 3600000)}h ago`;
  return `${Math.floor(d / 86400000)}d ago`;
};

const save = async b => { try { await window.storage.set(`ci:${b.id}`, JSON.stringify(b)); return true; } catch { return false; } };
const load = async id => { try { const r = await window.storage.get(`ci:${id.trim().toUpperCase()}`); return r ? JSON.parse(r.value) : null; } catch { return null; } };
const getRecent = async () => { try { const r = await window.storage.get("ci:recent"); return r ? JSON.parse(r.value) : []; } catch { return []; } };
const addRecent = async id => { try { const r = await getRecent(); await window.storage.set("ci:recent", JSON.stringify([id, ...r.filter(x => x !== id)].slice(0, 3))); } catch {} };

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────

const Avatar = ({ name = "?", paid = false, size = 38 }) => {
  const ini = name.trim().split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase() || "?";
  const pal = [["#D4E8DA","#1A3D2B"],["#FAE8C8","#7A4E1A"],["#E8D4F5","#5E1A8B"],["#D4E8F5","#1A4D8B"],["#F5D4D4","#8B1A1A"],["#D4F5EC","#1A6B56"]];
  const [bg, fg] = pal[(name.charCodeAt(0) || 0) % pal.length];
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", flexShrink: 0, background: paid ? "var(--op)" : bg, border: `2px solid ${paid ? "var(--ok)" : "transparent"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * .34, fontWeight: 700, color: paid ? "var(--ok)" : fg, transition: "all .3s var(--sp)" }}>
      {ini}
    </div>
  );
};

const Ring = ({ pct, size = 120, stroke = 11 }) => {
  const r = (size - stroke) / 2, circ = 2 * Math.PI * r, off = circ - Math.min(pct / 100, 1) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--bd)" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={pct >= 100 ? "var(--ok)" : "var(--g)"} strokeWidth={stroke}
        strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={off}
        style={{ transition: "stroke-dashoffset 1s var(--ez), stroke .4s" }} />
    </svg>
  );
};

const CopyBtn = ({ text, label = "Copy", onCopy, style: s }) => {
  const [ok, setOk] = useState(false);
  const copy = () => { try { navigator.clipboard.writeText(text); } catch {} setOk(true); onCopy?.(); setTimeout(() => setOk(false), 2200); };
  return (
    <button onClick={copy} className="btn" style={{ background: ok ? "var(--gp)" : "var(--ap)", color: ok ? "var(--g)" : "var(--au)", border: `1.5px solid ${ok ? "var(--gl)" : "var(--al)"}`, borderRadius: "var(--r1)", padding: "6px 14px", fontSize: 12.5, ...s }}>
      {ok ? "✓ Copied" : label}
    </button>
  );
};

const Confetti = () => {
  const bits = Array.from({ length: 32 }, (_, i) => ({ id: i, x: Math.random() * 100, delay: Math.random() * 1.6, dur: 2.2 + Math.random() * 2.2, col: ["#B8893A","#2D6248","#4A8C68","#F5C842","#E87A5D","#7EC8E3","#16A34A"][i % 7], sz: 6 + Math.random() * 9, shape: i % 3 }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999, overflow: "hidden" }}>
      {bits.map(b => <div key={b.id} style={{ position: "absolute", left: `${b.x}%`, top: "-20px", width: b.sz, height: b.sz, background: b.col, borderRadius: b.shape === 0 ? "50%" : b.shape === 1 ? "3px" : "0", animation: `fall ${b.dur}s ${b.delay}s ease-in forwards` }} />)}
    </div>
  );
};

const Spin = () => <div style={{ width: 18, height: 18, border: "2.5px solid rgba(255,255,255,.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin .7s linear infinite" }} />;
const Lbl = ({ children }) => <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--tl)", letterSpacing: ".05em", textTransform: "uppercase", marginBottom: 7 }}>{children}</div>;
const Err = ({ msg }) => msg ? <div style={{ fontSize: 12.5, color: "var(--er)", marginTop: 5, display: "flex", alignItems: "center", gap: 5 }}>⚠ {msg}</div> : null;
const Rule = ({ label }) => <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "18px 0" }}><div style={{ flex: 1, height: 1, background: "var(--bd)" }} /><span style={{ fontSize: 11.5, color: "var(--tf)", fontWeight: 600, whiteSpace: "nowrap" }}>{label}</span><div style={{ flex: 1, height: 1, background: "var(--bd)" }} /></div>;

// ─── HOME VIEW ────────────────────────────────────────────────────────────────

const HomeView = ({ onCreate, onFound }) => {
  const [code, setCode] = useState("");
  const [orgKey, setOrgKey] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [orgMode, setOrgMode] = useState(false);
  const [recentBills, setRecentBills] = useState([]);

  useEffect(() => {
    getRecent().then(async ids => {
      const bills = await Promise.all(ids.map(id => load(id)));
      setRecentBills(bills.filter(Boolean));
    });
  }, []);

  const handleFind = async () => {
    if (!code.trim()) { setErr("Please enter a bill code"); return; }
    setLoading(true); setErr("");
    const bill = await load(code);
    setLoading(false);
    if (!bill) { setErr("Bill not found. Double-check the code."); return; }
    if (orgMode) {
      if (orgKey.trim().toUpperCase() !== bill.orgKey.toUpperCase()) { setErr("Incorrect organiser key."); return; }
      addRecent(bill.id); onFound(bill, "dashboard");
    } else {
      addRecent(bill.id); onFound(bill, "bill");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--cv)", display: "flex", flexDirection: "column", alignItems: "center", padding: "0 20px" }}>
      <div style={{ paddingTop: 58, textAlign: "center", animation: "fadeUp .5s ease both" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 24, background: "var(--sf)", border: "1.5px solid var(--bd)", borderRadius: "var(--r3)", padding: "10px 20px", boxShadow: "0 2px 14px rgba(26,61,43,.07)" }}>
          <span style={{ fontSize: 22 }}>🤝</span>
          <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 23, fontWeight: 400, color: "var(--t)", letterSpacing: "-.01em" }}>ChipIn</span>
        </div>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(34px,7vw,48px)", fontWeight: 400, color: "var(--t)", lineHeight: 1.08, letterSpacing: "-.03em", marginBottom: 16 }}>
          Split bills.<br />Track payments.<br /><em style={{ color: "var(--g)", fontStyle: "italic" }}>Stay friends.</em>
        </h1>
        <p style={{ fontSize: 15, color: "var(--tm)", maxWidth: 290, margin: "0 auto 40px", lineHeight: 1.7 }}>
          No awkward chasing. Create once, share a link, watch payments roll in.
        </p>
      </div>

      <div className="card" style={{ width: "100%", maxWidth: 400, padding: "28px 24px", animation: "fadeUp .45s .08s ease both" }}>
        <button onClick={onCreate} className="btn" style={{ width: "100%", padding: "16px", borderRadius: "var(--r2)", fontSize: 15.5, background: "linear-gradient(135deg,var(--g),var(--gm))", color: "#fff", boxShadow: "0 6px 24px rgba(26,61,43,.32)", marginBottom: 6 }}>
          ✦ Create a New Bill
        </button>
        <Rule label="or access a bill" />
        <div style={{ display: "flex", gap: 6, background: "var(--cv)", borderRadius: "var(--r2)", padding: 4, marginBottom: 14 }}>
          {[{ k: false, l: "👤 Pay a Bill" }, { k: true, l: "🔑 My Dashboard" }].map(({ k, l }) => (
            <button key={String(k)} onClick={() => { setOrgMode(k); setErr(""); }} style={{ flex: 1, padding: "9px 12px", borderRadius: "var(--r1)", border: "none", fontWeight: 600, fontSize: 13.5, cursor: "pointer", transition: "all .2s", background: orgMode === k ? "var(--sf)" : "transparent", color: orgMode === k ? "var(--t)" : "var(--tl)", boxShadow: orgMode === k ? "0 1px 6px rgba(26,61,43,.1)" : "none" }}>{l}</button>
          ))}
        </div>
        <div style={{ position: "relative", marginBottom: orgMode ? 10 : 0 }}>
          <input className="inp" placeholder="Bill code  (e.g. KF8X · 2M4P)" value={code} onChange={e => setCode(e.target.value.replace(/\s|·/g, "").toUpperCase())} onKeyDown={e => e.key === "Enter" && handleFind()} style={{ fontFamily: "'JetBrains Mono',monospace", letterSpacing: ".06em", paddingRight: 90 }} />
          <button onClick={handleFind} disabled={loading} className="btn" style={{ position: "absolute", right: 7, top: "50%", transform: "translateY(-50%)", background: "var(--g)", color: "#fff", borderRadius: "var(--r1)", padding: "8px 14px", fontSize: 13 }}>
            {loading ? <Spin /> : "Go →"}
          </button>
        </div>
        {orgMode && (
          <div style={{ animation: "fadeIn .2s ease" }}>
            <input className="inp" placeholder="Organiser key" value={orgKey} onChange={e => setOrgKey(e.target.value.toUpperCase())} onKeyDown={e => e.key === "Enter" && handleFind()} style={{ fontFamily: "'JetBrains Mono',monospace", letterSpacing: ".06em" }} />
          </div>
        )}
        <Err msg={err} />
      </div>

      {recentBills.length > 0 && (
        <div style={{ width: "100%", maxWidth: 400, marginTop: 20, animation: "fadeUp .4s .2s ease both" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--tf)", letterSpacing: ".07em", textTransform: "uppercase", marginBottom: 10, paddingLeft: 2 }}>Recent Bills</div>
          {recentBills.map(b => {
            const paid = b.participants.filter(p => p.paid).reduce((s, p) => s + p.amt, 0);
            const pct = Math.round(paid / b.amount * 100);
            return (
              <div key={b.id} className="card" style={{ padding: "13px 16px", marginBottom: 8, cursor: "pointer" }} onClick={() => { addRecent(b.id); onFound(b, "bill"); }}>
                <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                  <span style={{ fontSize: 20 }}>{CATS.find(c => c.k === b.cat)?.e || "💰"}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--t)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.title}</div>
                    <div style={{ fontSize: 12, color: "var(--tl)", marginTop: 2 }}>{fmtAmt(b.amount, b.currency)} · {b.participants.length} people</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: pct >= 100 ? "var(--ok)" : "var(--g)" }}>{pct}%</div>
                    <div style={{ fontSize: 11, color: "var(--tf)" }}>paid</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div style={{ display: "flex", gap: 18, marginTop: 32, flexWrap: "wrap", justifyContent: "center", animation: "fadeUp .4s .18s ease both" }}>
        {CATS.map(c => <div key={c.k} style={{ textAlign: "center", opacity: .7 }}><div style={{ fontSize: 22, marginBottom: 3 }}>{c.e}</div><div style={{ fontSize: 11, color: "var(--tf)", fontWeight: 600 }}>{c.l}</div></div>)}
      </div>
      <p style={{ marginTop: "auto", paddingTop: 28, paddingBottom: 20, fontSize: 11.5, color: "var(--tf)", fontWeight: 500 }}>ChipIn · Free · No login required</p>
    </div>
  );
};

// ─── CREATE VIEW ──────────────────────────────────────────────────────────────

const CreateView = ({ onBack, onCreated }) => {
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ title: "", desc: "", cat: "meal", amount: "", currency: "SGD", dueDate: "", orgName: "", splitType: "equal", payMethod: "PayNow", payDetails: "", participants: [{ id: 1, name: "", amt: "" }, { id: 2, name: "", amt: "" }] });
  const [errs, setErrs] = useState({});

  const sf = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const addP = () => setForm(f => ({ ...f, participants: [...f.participants, { id: Date.now(), name: "", amt: "" }] }));
  const remP = id => setForm(f => ({ ...f, participants: f.participants.filter(p => p.id !== id) }));
  const upP = (id, k, v) => setForm(f => ({ ...f, participants: f.participants.map(p => p.id === id ? { ...p, [k]: v } : p) }));
  const validPs = form.participants.filter(p => p.name.trim());
  const total = parseFloat(form.amount) || 0;
  const eqShare = validPs.length > 0 ? (total / validPs.length).toFixed(2) : "0.00";

  const validate = () => {
    const e = {};
    if (step === 1) { if (!form.title.trim()) e.title = "Required"; if (!form.amount || total <= 0) e.amount = "Enter a valid amount"; if (!form.dueDate) e.dueDate = "Required"; if (!form.orgName.trim()) e.orgName = "Required"; }
    if (step === 2) { if (validPs.length < 2) e.participants = "Add at least 2 people"; if (form.splitType === "custom") { const sum = form.participants.reduce((s, p) => s + (parseFloat(p.amt) || 0), 0); if (Math.abs(sum - total) > 0.02) e.customSum = `Sum is ${fmtAmt(sum, form.currency)}, need ${fmtAmt(total, form.currency)}`; } }
    if (step === 3 && !form.payDetails.trim()) e.payDetails = "Required";
    setErrs(e); return Object.keys(e).length === 0;
  };

  const next = () => { if (!validate()) return; if (step < 3) { setStep(s => s + 1); return; } handleCreate(); };

  const handleCreate = async () => {
    setBusy(true);
    const id = genId(8), orgKey = genId(6);
    const bill = { id, orgKey, title: form.title.trim(), desc: form.desc.trim(), cat: form.cat, amount: total, currency: form.currency, dueDate: form.dueDate, orgName: form.orgName.trim(), payMethod: form.payMethod, payDetails: form.payDetails.trim(), splitType: form.splitType, createdAt: new Date().toISOString(), participants: validPs.map(p => ({ id: String(p.id), name: p.name.trim(), amt: form.splitType === "equal" ? parseFloat(eqShare) : parseFloat(p.amt) || parseFloat(eqShare), paid: false, paidAt: null, note: "" })) };
    const ok = await save(bill);
    setBusy(false);
    if (!ok) { toast("Failed to save — try again", "er"); return; }
    addRecent(bill.id);
    onCreated(bill);
  };

  const STEPS = ["Bill Details", "Participants", "Payment Info"];

  return (
    <div style={{ minHeight: "100vh", background: "var(--cv)", padding: "0 20px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 24, paddingBottom: 22, maxWidth: 520, margin: "0 auto" }}>
        <button onClick={onBack} className="btn" style={{ background: "var(--sf)", border: "1.5px solid var(--bd)", color: "var(--t)", borderRadius: "var(--r2)", padding: "9px 15px", fontSize: 14 }}>← Back</button>
        <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 21, fontWeight: 400, color: "var(--t)" }}>Create Bill</span>
      </div>

      <div style={{ display: "flex", gap: 8, maxWidth: 520, margin: "0 auto 28px" }}>
        {STEPS.map((s, i) => (
          <div key={i} style={{ flex: 1 }}>
            <div style={{ height: 3, borderRadius: 2, background: i + 1 <= step ? "var(--g)" : "var(--bd)", transition: "background .3s", marginBottom: 7 }} />
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 18, height: 18, borderRadius: "50%", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: i + 1 < step ? "var(--g)" : i + 1 === step ? "var(--gp)" : "var(--bd)", color: i + 1 < step ? "#fff" : i + 1 === step ? "var(--g)" : "var(--tf)" }}>
                {i + 1 < step ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: 11.5, fontWeight: i + 1 === step ? 700 : 500, color: i + 1 === step ? "var(--g)" : "var(--tl)" }}>{s}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ maxWidth: 520, margin: "0 auto", padding: "26px 22px", animation: "fadeUp .3s ease" }}>
        {step === 1 && <>
          <h2 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 23, fontWeight: 400, color: "var(--t)", marginBottom: 22 }}>What's the bill for?</h2>
          <div style={{ marginBottom: 16 }}>
            <Lbl>Category</Lbl>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
              {CATS.map(c => <button key={c.k} onClick={() => sf("cat", c.k)} className="btn" style={{ padding: "7px 13px", borderRadius: 99, fontSize: 13, background: form.cat === c.k ? "var(--g)" : "var(--sf)", color: form.cat === c.k ? "#fff" : "var(--tm)", border: `1.5px solid ${form.cat === c.k ? "var(--g)" : "var(--bd)"}` }}>{c.e} {c.l}</button>)}
            </div>
          </div>
          <div style={{ marginBottom: 14 }}><Lbl>Bill Title *</Lbl><input className="inp" placeholder="e.g. Team Dinner at Lau Pa Sat" value={form.title} onChange={e => sf("title", e.target.value)} /><Err msg={errs.title} /></div>
          <div style={{ marginBottom: 14 }}><Lbl>Description (optional)</Lbl><textarea className="inp" placeholder="Notes for participants…" rows={2} value={form.desc} onChange={e => sf("desc", e.target.value)} style={{ resize: "vertical" }} /></div>
          <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
            <div style={{ flex: 1 }}>
              <Lbl>Total Amount *</Lbl>
              <div style={{ position: "relative" }}><span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--tl)", fontSize: 14 }}>$</span><input className="inp" type="number" min="0" step=".01" placeholder="0.00" value={form.amount} onChange={e => sf("amount", e.target.value)} style={{ paddingLeft: 28 }} /></div>
              <Err msg={errs.amount} />
            </div>
            <div style={{ width: 90 }}><Lbl>Currency</Lbl><select className="inp" value={form.currency} onChange={e => sf("currency", e.target.value)} style={{ cursor: "pointer" }}>{CUR.map(c => <option key={c}>{c}</option>)}</select></div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1 }}><Lbl>Due Date *</Lbl><input className="inp" type="date" value={form.dueDate} onChange={e => sf("dueDate", e.target.value)} min={new Date().toISOString().split("T")[0]} /><Err msg={errs.dueDate} /></div>
            <div style={{ flex: 1 }}><Lbl>Your Name *</Lbl><input className="inp" placeholder="Organiser" value={form.orgName} onChange={e => sf("orgName", e.target.value)} /><Err msg={errs.orgName} /></div>
          </div>
        </>}

        {step === 2 && <>
          <h2 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 23, fontWeight: 400, color: "var(--t)", marginBottom: 5 }}>Who's splitting?</h2>
          <p style={{ fontSize: 14, color: "var(--tm)", marginBottom: 18, lineHeight: 1.55 }}>Total: <strong style={{ color: "var(--g)" }}>{fmtAmt(total, form.currency)}</strong> among <strong>{validPs.length}</strong> {validPs.length === 1 ? "person" : "people"}</p>
          <div style={{ display: "flex", gap: 6, background: "var(--cv)", borderRadius: "var(--r2)", padding: 4, marginBottom: 14 }}>
            {[["equal", "⚖️ Equal Split"], ["custom", "✏️ Custom"]].map(([k, l]) => (
              <button key={k} onClick={() => sf("splitType", k)} style={{ flex: 1, padding: "9px 12px", borderRadius: "var(--r1)", border: "none", fontWeight: 600, fontSize: 13.5, cursor: "pointer", transition: "all .2s", background: form.splitType === k ? "var(--sf)" : "transparent", color: form.splitType === k ? "var(--t)" : "var(--tl)", boxShadow: form.splitType === k ? "0 1px 6px rgba(26,61,43,.1)" : "none" }}>{l}</button>
            ))}
          </div>
          {form.splitType === "equal" && validPs.length > 0 && <div style={{ background: "var(--gp)", border: "1px solid rgba(74,140,104,.3)", borderRadius: "var(--r2)", padding: "10px 14px", marginBottom: 14, fontSize: 13.5, color: "var(--gm)" }}>💡 Each person pays <strong>{form.currency} {eqShare}</strong></div>}
          {form.participants.map((p, i) => (
            <div key={p.id} className="prow" style={{ background: "var(--cv)", animation: `slideR .14s ${i * .04}s ease both` }}>
              <Avatar name={p.name || "?"} size={32} />
              <input className="inp" placeholder={`Person ${i + 1}`} value={p.name} onChange={e => upP(p.id, "name", e.target.value)} style={{ flex: 1, border: "none", background: "transparent", padding: "3px 0", fontSize: 14, fontWeight: 500 }} />
              {form.splitType === "custom" && <div style={{ position: "relative", width: 90 }}><span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--tl)", fontSize: 13 }}>$</span><input className="inp" type="number" placeholder="0.00" value={p.amt} onChange={e => upP(p.id, "amt", e.target.value)} style={{ paddingLeft: 22, textAlign: "right", fontSize: 13 }} /></div>}
              {form.participants.length > 2 && <button onClick={() => remP(p.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--tf)", fontSize: 20, lineHeight: 1, padding: "0 3px" }}>×</button>}
            </div>
          ))}
          <button onClick={addP} className="btn" style={{ width: "100%", padding: "11px", borderRadius: "var(--r2)", fontSize: 14, marginTop: 4, background: "transparent", border: "1.5px dashed var(--bd)", color: "var(--gm)" }}>+ Add Person</button>
          <Err msg={errs.participants} /><Err msg={errs.customSum} />
        </>}

        {step === 3 && <>
          <h2 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 23, fontWeight: 400, color: "var(--t)", marginBottom: 5 }}>How should they pay you?</h2>
          <p style={{ fontSize: 14, color: "var(--tm)", marginBottom: 20 }}>These details are shown to all participants.</p>
          <div style={{ marginBottom: 16 }}>
            <Lbl>Payment Method</Lbl>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>{PAY.map(m => <button key={m} onClick={() => sf("payMethod", m)} className="btn" style={{ padding: "7px 13px", borderRadius: 99, fontSize: 13, background: form.payMethod === m ? "var(--g)" : "var(--sf)", color: form.payMethod === m ? "#fff" : "var(--tm)", border: `1.5px solid ${form.payMethod === m ? "var(--g)" : "var(--bd)"}` }}>{m}</button>)}</div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <Lbl>Payment Details *</Lbl>
            <input className="inp" placeholder={form.payMethod === "PayNow" ? "+65 9123 4567 (Phone/NRIC)" : form.payMethod === "Bank Transfer" ? "DBS 012-34567-8 (Acct no.)" : "Payment instructions..."} value={form.payDetails} onChange={e => sf("payDetails", e.target.value)} />
            <Err msg={errs.payDetails} />
          </div>
          <div style={{ background: "var(--gp)", border: "1px solid rgba(74,140,104,.25)", borderRadius: "var(--r2)", padding: "16px 18px" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--gm)", letterSpacing: ".05em", textTransform: "uppercase", marginBottom: 12 }}>📋 Summary</div>
            {[["Title", form.title || "—"], ["Total", fmtAmt(total, form.currency)], ["People", `${validPs.length}`], ["Due", form.dueDate ? fmtDate(form.dueDate) : "—"], ["Pay via", `${form.payMethod}${form.payDetails ? " · " + form.payDetails : ""}`]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", fontSize: 13.5, padding: "6px 0", borderBottom: "1px solid rgba(74,140,104,.15)" }}>
                <span style={{ color: "var(--tl)", fontWeight: 500 }}>{k}</span>
                <strong style={{ color: "var(--t)", textAlign: "right", maxWidth: "60%", wordBreak: "break-word" }}>{v}</strong>
              </div>
            ))}
          </div>
        </>}

        <div style={{ display: "flex", gap: 10, marginTop: 26 }}>
          {step > 1 && <button onClick={() => setStep(s => s - 1)} className="btn" style={{ flex: 1, padding: "14px", borderRadius: "var(--r2)", fontSize: 15, background: "var(--sf)", border: "1.5px solid var(--bd)", color: "var(--t)" }}>← Back</button>}
          <button onClick={next} disabled={busy} className="btn" style={{ flex: 2, padding: "15px", borderRadius: "var(--r2)", fontSize: 15, background: "linear-gradient(135deg,var(--g),var(--gm))", color: "#fff", boxShadow: "0 6px 24px rgba(26,61,43,.30)" }}>
            {busy ? <Spin /> : step < 3 ? "Continue →" : "🎉 Create Bill"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── CREATED VIEW ─────────────────────────────────────────────────────────────

const CreatedView = ({ bill, onDashboard, onHome }) => {
  const [showC, setSC] = useState(true);
  useEffect(() => { const t = setTimeout(() => setSC(false), 4500); return () => clearTimeout(t); }, []);
  const shareLink = `chipIn.io/pay/${bill.id}`;
  const waMsg = `💸 *${bill.title}*\nOrganised by ${bill.orgName} · ${fmtAmt(bill.amount, bill.currency)}\nDue: ${fmtDate(bill.dueDate)}\n\nTo confirm your payment, visit:\n${shareLink}\n\n(or enter code *${bill.id}* at chipIn.io)`;

  return (
    <div style={{ minHeight: "100vh", background: "var(--cv)", display: "flex", flexDirection: "column", alignItems: "center", padding: "38px 20px 60px" }}>
      {showC && <Confetti />}
      <div style={{ textAlign: "center", marginBottom: 32, animation: "fadeUp .4s ease" }}>
        <div style={{ fontSize: 60, marginBottom: 14, animation: "pop .5s .1s ease both" }}>🎉</div>
        <h1 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 30, fontWeight: 400, color: "var(--t)", marginBottom: 7 }}>Bill Created!</h1>
        <p style={{ fontSize: 15, color: "var(--tm)" }}>Share the code below to start collecting.</p>
      </div>

      <div className="card" style={{ width: "100%", maxWidth: 440, padding: "22px 24px", marginBottom: 12, animation: "fadeUp .35s .1s ease both" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--tf)", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 9 }}>Bill Code</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--gp)", border: "1.5px solid rgba(74,140,104,.3)", borderRadius: "var(--r2)", padding: "16px 18px", marginBottom: 16 }}>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 30, fontWeight: 700, color: "var(--g)", letterSpacing: ".12em" }}>{fmtCode(bill.id)}</span>
          <CopyBtn text={bill.id} label="Copy" onCopy={() => toast("Bill code copied!")} />
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--tf)", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 9 }}>Shareable Link</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--cv)", border: "1px solid var(--bd)", borderRadius: "var(--r2)", padding: "11px 14px", marginBottom: 14 }}>
          <span style={{ flex: 1, fontSize: 13, color: "var(--tm)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{shareLink}</span>
          <CopyBtn text={shareLink} label="Copy" onCopy={() => toast("Link copied!")} />
        </div>
        <CopyBtn text={waMsg} label="📤 Copy WhatsApp Message" onCopy={() => toast("Message copied — paste into WhatsApp!", "i")} style={{ width: "100%", borderRadius: "var(--r2)", padding: "10px 16px", fontSize: 13.5, justifyContent: "center" }} />
      </div>

      <div className="card" style={{ width: "100%", maxWidth: 440, padding: "18px 22px", marginBottom: 14, borderLeft: "4px solid var(--au)", animation: "fadeUp .35s .18s ease both" }}>
        <div style={{ display: "flex", gap: 12 }}>
          <span style={{ fontSize: 22, marginTop: 2 }}>🔑</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--au)", marginBottom: 5 }}>Save Your Organiser Key</div>
            <div style={{ fontSize: 13, color: "var(--tm)", lineHeight: 1.6, marginBottom: 13 }}>You'll need this to access your dashboard. Store it somewhere safe!</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 17, fontWeight: 700, color: "var(--t)", background: "var(--ap)", border: "1px solid rgba(184,137,58,.3)", padding: "6px 14px", borderRadius: "var(--r1)" }}>{bill.orgKey}</span>
              <CopyBtn text={bill.orgKey} label="Copy" onCopy={() => toast("Key copied!")} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ width: "100%", maxWidth: 440, display: "flex", flexDirection: "column", gap: 10, animation: "fadeUp .35s .26s ease both" }}>
        <button onClick={onDashboard} className="btn" style={{ width: "100%", padding: "16px", borderRadius: "var(--r2)", fontSize: 15.5, background: "linear-gradient(135deg,var(--g),var(--gm))", color: "#fff", boxShadow: "0 6px 24px rgba(26,61,43,.30)" }}>📊 Open Organiser Dashboard</button>
        <button onClick={onHome} className="btn" style={{ width: "100%", padding: "13px", borderRadius: "var(--r2)", fontSize: 15, background: "var(--sf)", border: "1.5px solid var(--bd)", color: "var(--t)" }}>← Back to Home</button>
      </div>
    </div>
  );
};

// ─── MEMBER VIEW ──────────────────────────────────────────────────────────────

const MemberView = ({ initialBill, onBack }) => {
  const [bill, setBill] = useState(initialBill);
  const [sel, setSel] = useState(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const cat = CATS.find(c => c.k === bill.cat) || CATS[5];
  const paidAmt = bill.participants.filter(p => p.paid).reduce((s, p) => s + p.amt, 0);
  const paidCnt = bill.participants.filter(p => p.paid).length;
  const pct = Math.round(paidAmt / bill.amount * 100);
  const overdue = new Date(bill.dueDate) < new Date();
  const myP = sel ? bill.participants.find(p => p.id === sel) : null;

  const confirmPay = async () => {
    if (!sel || myP?.paid) return;
    setBusy(true);
    const updated = { ...bill, participants: bill.participants.map(p => p.id === sel ? { ...p, paid: true, paidAt: new Date().toISOString(), note } : p) };
    await save(updated);
    setBill(updated); setBusy(false); setDone(true); setSel(null);
    toast("Payment confirmed! ✓");
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--cv)", paddingBottom: 60 }}>
      <div style={{ background: "linear-gradient(135deg,var(--g),var(--gm))", padding: "28px 20px 24px", color: "#fff" }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,.15)", border: "none", color: "#fff", borderRadius: "var(--r1)", padding: "7px 14px", fontSize: 13, cursor: "pointer", marginBottom: 16, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 600 }}>← Home</button>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 13 }}>
          <div style={{ fontSize: 30, marginTop: 4 }}>{cat.e}</div>
          <div>
            <h1 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 24, fontWeight: 400, lineHeight: 1.15, marginBottom: 5 }}>{bill.title}</h1>
            <p style={{ fontSize: 13.5, opacity: .8 }}>Organised by <strong>{bill.orgName}</strong> · {overdue ? <span style={{ color: "#FFD27A" }}>⚠ Overdue</span> : `Due ${fmtDate(bill.dueDate)}`}</p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 500, margin: "0 auto", padding: "0 18px" }}>
        <div className="card" style={{ padding: "18px", marginTop: 16, marginBottom: 13 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ position: "relative", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Ring pct={pct} size={84} stroke={8} />
              <div style={{ position: "absolute", textAlign: "center" }}>
                <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 18, color: "var(--t)" }}>{pct}%</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: "var(--tl)", marginBottom: 3, fontWeight: 600 }}>Collected so far</div>
              <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 22, color: "var(--t)", lineHeight: 1 }}>
                {fmtAmt(paidAmt, bill.currency)}<span style={{ fontSize: 14, color: "var(--tl)", fontFamily: "'Plus Jakarta Sans',sans-serif" }}> / {fmtAmt(bill.amount, bill.currency)}</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--tm)", marginTop: 5 }}>{paidCnt} of {bill.participants.length} paid</div>
            </div>
          </div>
          <div style={{ marginTop: 14, background: "var(--bd)", borderRadius: 4, height: 6, overflow: "hidden" }}>
            <div style={{ height: "100%", background: pct >= 100 ? "var(--ok)" : "linear-gradient(90deg,var(--g),var(--gl))", width: `${Math.min(pct, 100)}%`, borderRadius: 4, transition: "width 1s var(--ez)" }} />
          </div>
        </div>

        {bill.desc && <div className="card" style={{ padding: "13px 17px", marginBottom: 13, fontSize: 14, color: "var(--tm)", lineHeight: 1.7 }}>{bill.desc}</div>}

        <div className="card" style={{ padding: "18px", marginBottom: 13 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--tm)", marginBottom: 13 }}>Tap your name to confirm payment</div>
          {bill.participants.map((p, i) => (
            <div key={p.id} onClick={() => !p.paid && setSel(p.id === sel ? null : p.id)}
              className={`prow${!p.paid ? " tap" : ""}`}
              style={{ cursor: p.paid ? "default" : "pointer", background: p.paid ? "var(--gp)" : sel === p.id ? "var(--ap)" : "var(--cv)", border: `1.5px solid ${p.paid ? "rgba(74,140,104,.4)" : sel === p.id ? "var(--al)" : "var(--bd)"}`, animation: `slideR .14s ${i * .04}s ease both` }}>
              <Avatar name={p.name} paid={p.paid} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--t)" }}>{p.name}</div>
                {p.paid && p.paidAt ? <div style={{ fontSize: 11.5, color: "var(--tl)", marginTop: 1 }}>Paid {relTime(p.paidAt)}{p.note ? ` · "${p.note}"` : ""}</div> : <div style={{ fontSize: 11.5, color: "var(--tf)", marginTop: 1 }}>Awaiting payment</div>}
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13.5, fontWeight: 700, color: "var(--t)", marginBottom: 3 }}>{fmtAmt(p.amt, bill.currency)}</div>
                {p.paid ? <span className="badge b-ok">✓ Paid</span> : <span className="badge b-no">⏳ Pending</span>}
              </div>
            </div>
          ))}
        </div>

        {done && (
          <div className="card" style={{ padding: "30px", textAlign: "center", borderTop: "3px solid var(--ok)", animation: "fadeUp .3s ease" }}>
            <div style={{ fontSize: 54, marginBottom: 14, animation: "pop .4s ease" }}>✅</div>
            <h3 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 22, fontWeight: 400, color: "var(--t)", marginBottom: 8 }}>Payment Confirmed!</h3>
            <p style={{ fontSize: 14, color: "var(--tm)", lineHeight: 1.65 }}>Thanks! {bill.orgName} will see your confirmation shortly.</p>
          </div>
        )}
      </div>

      {sel && myP && !myP.paid && !done && (
        <>
          <div className="smask" onClick={() => setSel(null)} />
          <div className="sht">
            <div className="hdl" />
            <h3 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 23, fontWeight: 400, color: "var(--t)", marginBottom: 6 }}>Confirm Your Payment</h3>
            <p style={{ fontSize: 14, color: "var(--tm)", marginBottom: 20, lineHeight: 1.65 }}>
              <strong>{myP.name}</strong>, send <strong style={{ color: "var(--g)" }}>{fmtAmt(myP.amt, bill.currency)}</strong> to <strong>{bill.orgName}</strong> via <strong>{bill.payMethod}</strong>.
            </p>
            <div style={{ background: "var(--cv)", border: "1px solid var(--bd)", borderRadius: "var(--r2)", padding: "15px 18px", marginBottom: 18 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--tf)", letterSpacing: ".07em", textTransform: "uppercase", marginBottom: 7 }}>Send to</div>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 17, fontWeight: 700, color: "var(--t)", wordBreak: "break-all" }}>{bill.payDetails}</div>
              <div style={{ fontSize: 12, color: "var(--tl)", marginTop: 5, fontWeight: 500 }}>via {bill.payMethod}</div>
            </div>
            <div style={{ marginBottom: 18 }}><Lbl>Reference Note (optional)</Lbl><input className="inp" placeholder="e.g. Sent! Ref: 12345" value={note} onChange={e => setNote(e.target.value)} /></div>
            <button onClick={confirmPay} disabled={busy} className="btn" style={{ width: "100%", padding: "16px", borderRadius: "var(--r2)", fontSize: 15.5, background: "linear-gradient(135deg,var(--g),var(--gm))", color: "#fff", boxShadow: "0 6px 24px rgba(26,61,43,.28)", marginBottom: 10 }}>
              {busy ? <Spin /> : "✓ I've Sent the Payment"}
            </button>
            <button onClick={() => setSel(null)} className="btn" style={{ width: "100%", padding: "12px", borderRadius: "var(--r2)", fontSize: 14, background: "transparent", border: "none", color: "var(--tl)" }}>Cancel</button>
          </div>
        </>
      )}
    </div>
  );
};

// ─── DASHBOARD VIEW ───────────────────────────────────────────────────────────

const DashboardView = ({ initialBill, onBack }) => {
  const [bill, setBill] = useState(initialBill);
  const [toggling, setTog] = useState(null);
  const [showC, setShowC] = useState(false);
  const prevPct = useRef(0);

  const cat = CATS.find(c => c.k === bill.cat) || CATS[5];
  const paidPs = bill.participants.filter(p => p.paid);
  const unpaidPs = bill.participants.filter(p => !p.paid);
  const paidAmt = paidPs.reduce((s, p) => s + p.amt, 0);
  const remaining = bill.amount - paidAmt;
  const pct = Math.round(paidAmt / bill.amount * 100);
  const overdue = new Date(bill.dueDate) < new Date();
  const shareLink = `chipIn.io/pay/${bill.id}`;
  const nudgeMsg = `Hey! 👋 Friendly reminder to settle your share for *${bill.title}*.\n\n` + unpaidPs.map(p => `• ${p.name}: ${fmtAmt(p.amt, bill.currency)}`).join("\n") + `\n\nSend to ${bill.orgName} via ${bill.payMethod}:\n*${bill.payDetails}*\n\nBill code: *${bill.id}* at ${shareLink}`;

  useEffect(() => {
    if (pct >= 100 && prevPct.current < 100) { setShowC(true); setTimeout(() => setShowC(false), 4500); }
    prevPct.current = pct;
  }, [pct]);

  const togglePaid = async id => {
    setTog(id);
    const updated = { ...bill, participants: bill.participants.map(p => p.id === id ? { ...p, paid: !p.paid, paidAt: !p.paid ? new Date().toISOString() : null, note: !p.paid ? p.note : "" } : p) };
    await save(updated); setBill(updated); setTog(null);
    const p = updated.participants.find(x => x.id === id);
    toast(p?.paid ? `Marked ${p.name} as paid` : `Unmarked ${p?.name || ""}`);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--cv)", paddingBottom: 68 }}>
      {showC && <Confetti />}
      <div style={{ background: "linear-gradient(135deg,var(--g),var(--gm))", padding: "28px 20px 24px", color: "#fff" }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,.15)", border: "none", color: "#fff", borderRadius: "var(--r1)", padding: "7px 14px", fontSize: 13, cursor: "pointer", marginBottom: 16, fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 600 }}>← Home</button>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 13 }}>
          <div style={{ fontSize: 28, marginTop: 4 }}>{cat.e}</div>
          <div>
            <div style={{ fontSize: 11, opacity: .6, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>Organiser Dashboard</div>
            <h1 style={{ fontFamily: "'Instrument Serif',serif", fontSize: 22, fontWeight: 400, lineHeight: 1.15, marginBottom: 5 }}>{bill.title}</h1>
            <p style={{ fontSize: 13, opacity: .8 }}>{bill.orgName} · {overdue ? <span style={{ color: "#FFD27A" }}>⚠ Overdue</span> : `Due ${fmtDate(bill.dueDate)}`}</p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 540, margin: "0 auto", padding: "0 18px" }}>
        <div style={{ display: "flex", gap: 10, marginTop: 16, marginBottom: 13 }}>
          {[{ l: "Collected", v: `${bill.currency} ${paidAmt.toFixed(2)}`, c: "var(--g)" }, { l: "Remaining", v: `${bill.currency} ${remaining.toFixed(2)}`, c: remaining > 0 ? "var(--au)" : "var(--ok)" }].map(({ l, v, c }) => (
            <div key={l} className="card" style={{ flex: 1, padding: "16px" }}>
              <div style={{ fontSize: 11, color: "var(--tl)", marginBottom: 4, fontWeight: 700, letterSpacing: ".05em", textTransform: "uppercase" }}>{l}</div>
              <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 22, fontWeight: 400, color: c }}>{v}</div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: "20px", marginBottom: 13 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ position: "relative", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Ring pct={pct} size={108} stroke={10} />
              <div style={{ position: "absolute", textAlign: "center" }}>
                <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 24, color: "var(--t)" }}>{pct}%</div>
                <div style={{ fontSize: 11, color: "var(--tl)", fontWeight: 600 }}>paid</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center", marginBottom: 14 }}>
                {[{ n: paidPs.length, l: "Paid", c: "var(--ok)" }, { n: unpaidPs.length, l: "Pending", c: "var(--au)" }, { n: bill.participants.length, l: "Total", c: "var(--t)" }].map(({ n, l, c }) => (
                  <div key={l}><div style={{ fontFamily: "'Instrument Serif',serif", fontSize: 26, color: c }}>{n}</div><div style={{ fontSize: 12, color: "var(--tl)", fontWeight: 600, marginTop: 1 }}>{l}</div></div>
                ))}
              </div>
              <div style={{ background: "var(--bd)", borderRadius: 4, height: 8, overflow: "hidden" }}>
                <div style={{ height: "100%", background: pct >= 100 ? "var(--ok)" : "linear-gradient(90deg,var(--g),var(--gl))", width: `${Math.min(pct, 100)}%`, borderRadius: 4, transition: "width 1s var(--ez)" }} />
              </div>
            </div>
          </div>
          {pct >= 100 && <div style={{ marginTop: 14, background: "var(--gp)", borderRadius: "var(--r2)", padding: "11px 16px", fontSize: 14, fontWeight: 600, color: "var(--g)", textAlign: "center", animation: "fadeIn .4s ease" }}>🎉 All payments collected!</div>}
        </div>

        <div className="card" style={{ padding: "16px 18px", marginBottom: 13 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--tm)", marginBottom: 12 }}>📤 Share with Participants</div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", background: "var(--cv)", border: "1px solid var(--bd)", borderRadius: "var(--r2)", padding: "10px 14px", marginBottom: 11 }}>
            <span style={{ flex: 1, fontSize: 13, color: "var(--tm)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{shareLink}</span>
            <CopyBtn text={shareLink} label="Copy Link" onCopy={() => toast("Link copied!")} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 12, color: "var(--tl)", fontWeight: 600 }}>Code:</span>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 14, fontWeight: 700, color: "var(--g)", background: "var(--gp)", padding: "3px 10px", borderRadius: "var(--r1)" }}>{fmtCode(bill.id)}</span>
            </div>
            <CopyBtn text={bill.id} label="Copy" onCopy={() => toast("Code copied!")} />
            {unpaidPs.length > 0 && <CopyBtn text={nudgeMsg} label="📣 Nudge" onCopy={() => toast("Nudge message copied — send via WhatsApp!", "i")} />}
          </div>
        </div>

        <div className="card" style={{ padding: "18px", marginBottom: 13 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--tm)" }}>Participants</div>
            <div style={{ fontSize: 11.5, color: "var(--tf)" }}>Tap to toggle paid</div>
          </div>
          {[...unpaidPs, ...paidPs].map((p, i) => (
            <div key={p.id} onClick={() => !toggling && togglePaid(p.id)}
              className="prow tap"
              style={{ opacity: toggling === p.id ? .45 : 1, background: p.paid ? "var(--gp)" : "var(--cv)", border: `1.5px solid ${p.paid ? "rgba(74,140,104,.4)" : "var(--bd)"}`, animation: `slideR .13s ${i * .03}s ease both`, transition: "opacity .15s,background .15s" }}>
              <Avatar name={p.name} paid={p.paid} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--t)" }}>{p.name}</div>
                {p.paid && p.paidAt ? <div style={{ fontSize: 11.5, color: "var(--tl)", marginTop: 1 }}>Paid {relTime(p.paidAt)}{p.note ? ` · "${p.note}"` : ""}</div> : <div style={{ fontSize: 11.5, color: "var(--tf)", marginTop: 1 }}>Awaiting payment</div>}
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13.5, fontWeight: 700, color: "var(--t)", marginBottom: 3 }}>{fmtAmt(p.amt, bill.currency)}</div>
                {p.paid ? <span className="badge b-ok">✓ Paid</span> : <span className="badge b-no">⏳ Pending</span>}
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: "16px 18px" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--tm)", marginBottom: 11 }}>💳 Payment Details</div>
          {[["Method", bill.payMethod], ["Details", bill.payDetails], ["Total", fmtAmt(bill.amount, bill.currency)], ["Due date", fmtDate(bill.dueDate)]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", fontSize: 13.5, padding: "7px 0", borderBottom: "1px solid var(--bd)" }}>
              <span style={{ color: "var(--tl)", fontWeight: 500 }}>{k}</span>
              <strong style={{ color: "var(--t)", fontFamily: k === "Details" ? "'JetBrains Mono',monospace" : undefined, maxWidth: "60%", textAlign: "right", wordBreak: "break-word" }}>{v}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState("home");
  const [bill, setBill] = useState(null);
  useEffect(() => inject(), []);
  const handleFound = (b, dest) => { setBill(b); setView(dest); };
  const handleCreated = b => { setBill(b); setView("created"); };
  return (
    <>
      <ToastLayer />
      {view === "home"      && <HomeView onCreate={() => setView("create")} onFound={handleFound} />}
      {view === "create"    && <CreateView onBack={() => setView("home")} onCreated={handleCreated} />}
      {view === "created"   && <CreatedView bill={bill} onDashboard={() => setView("dashboard")} onHome={() => setView("home")} />}
      {view === "bill"      && <MemberView initialBill={bill} onBack={() => setView("home")} />}
      {view === "dashboard" && <DashboardView initialBill={bill} onBack={() => setView("home")} />}
    </>
  );
}
