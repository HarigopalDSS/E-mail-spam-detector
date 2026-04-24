import { useState, useEffect, useRef } from "react";

const SAMPLE_EMAILS = [
  {
    label: "🎰 Lottery Scam",
    subject: "CONGRATULATIONS! You've WON $5,000,000!!",
    sender: "noreply@lucky-winner-prize.xyz",
    body: `Dear Lucky Winner,

CONGRATULATIONS!!! You have been selected as the GRAND PRIZE WINNER of $5,000,000 USD in our annual international lottery draw!

To CLAIM your prize immediately, you must:
1. Send us $299 processing fee via Western Union
2. Provide your bank account details
3. Keep this email CONFIDENTIAL

Click HERE NOW to claim your prize before it expires in 24 HOURS!!!

Act FAST - This offer expires SOON!!!

Best Regards,
Dr. James Morrison
International Lottery Commission`
  },
  {
    label: "✅ Work Email",
    subject: "Q3 Budget Review Meeting — Thursday 3PM",
    sender: "sarah.johnson@techcorp.com",
    body: `Hi team,

Just a reminder that our Q3 budget review is scheduled for this Thursday at 3:00 PM in Conference Room B.

Please come prepared with your department's expense reports and projections for Q4. I've attached the agenda from last quarter for reference.

If you can't make it, please let me know so we can arrange a separate briefing.

Looking forward to seeing everyone there.

Best,
Sarah Johnson
Finance Director, TechCorp`
  },
  {
    label: "💊 Pharma Spam",
    subject: "V!AGRA & C1AL!S 90% OFF — No Prescription Needed!!!",
    sender: "deals@cheap-meds-online.biz",
    body: `GET THE BEST DEALS ON PRESCRIPTION DRUGS!!!

No doctor needed! Ship worldwide! 100% discreet packaging!

V!AGRA — $0.99/pill
C1AL!S — $1.25/pill  
Amb!en — $0.50/pill

ORDER NOW and get FREE shipping on orders over $50!!!

Visit: www.cheap-meds-no-rx.biz/order

UNSUBSCRIBE: click here (this will confirm your email is active)`
  },
  {
    label: "📧 Newsletter",
    subject: "Your weekly digest from TechCrunch",
    sender: "newsletter@techcrunch.com",
    body: `Hello Rahul,

Here's your weekly roundup of the biggest tech stories:

• OpenAI announces GPT-5 with multimodal reasoning improvements
• Apple's next iPhone rumored to feature under-display Face ID
• EU passes new AI regulation framework affecting major tech companies
• Startup raises $200M Series B for quantum computing research

Read more at techcrunch.com. You're receiving this because you subscribed to our weekly digest.

Manage preferences | Unsubscribe | Privacy Policy`
  }
];

const RADAR_FEATURES = [
  "Phishing Links", "Urgency Tactics", "Financial Requests",
  "Suspicious Sender", "Grammar Issues", "Spoofed Domain",
  "Excessive Caps", "Hidden Unsubscribe"
];

function RadarChart({ scores }) {
  const cx = 120, cy = 120, r = 90;
  const n = RADAR_FEATURES.length;
  const points = RADAR_FEATURES.map((_, i) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const score = scores[i] || 0;
    return {
      x: cx + r * score * Math.cos(angle),
      y: cy + r * score * Math.sin(angle),
      lx: cx + (r + 22) * Math.cos(angle),
      ly: cy + (r + 22) * Math.sin(angle),
    };
  });

  const gridLevels = [0.25, 0.5, 0.75, 1.0];
  const polyStr = points.map(p => `${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox="0 0 240 240" style={{ width: "100%", maxWidth: 260 }}>
      {gridLevels.map(level => {
        const gpts = RADAR_FEATURES.map((_, i) => {
          const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
          return `${cx + r * level * Math.cos(angle)},${cy + r * level * Math.sin(angle)}`;
        }).join(" ");
        return <polygon key={level} points={gpts} fill="none" stroke="#1e3a4a" strokeWidth="1" />;
      })}
      {RADAR_FEATURES.map((_, i) => {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        return (
          <line key={i}
            x1={cx} y1={cy}
            x2={cx + r * Math.cos(angle)}
            y2={cy + r * Math.sin(angle)}
            stroke="#1e3a4a" strokeWidth="1"
          />
        );
      })}
      <polygon points={polyStr} fill="rgba(0,229,255,0.15)" stroke="#00e5ff" strokeWidth="2" />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill="#00e5ff" />
      ))}
      {points.map((p, i) => (
        <text key={i} x={p.lx} y={p.ly}
          textAnchor="middle" dominantBaseline="middle"
          fill="#64b5d6" fontSize="7" fontFamily="'DM Sans', sans-serif">
          {RADAR_FEATURES[i].split(" ").map((w, wi) => (
            <tspan key={wi} x={p.lx} dy={wi === 0 ? 0 : 9}>{w}</tspan>
          ))}
        </text>
      ))}
    </svg>
  );
}

function SpamMeter({ score }) {
  const pct = Math.round(score * 100);
  const color = pct > 75 ? "#ff3d5a" : pct > 40 ? "#ffb800" : "#00e096";
  const label = pct > 75 ? "SPAM" : pct > 40 ? "SUSPICIOUS" : "SAFE";
  const circumference = 2 * Math.PI * 54;
  const offset = circumference * (1 - score);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ position: "relative", width: 140, height: 140 }}>
        <svg viewBox="0 0 120 120" style={{ width: 140, height: 140, transform: "rotate(-90deg)" }}>
          <circle cx="60" cy="60" r="54" fill="none" stroke="#0d2233" strokeWidth="10" />
          <circle cx="60" cy="60" r="54" fill="none" stroke={color}
            strokeWidth="10" strokeDasharray={circumference}
            strokeDashoffset={offset} strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1s ease, stroke 0.5s" }} />
        </svg>
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          flexDirection: "column", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{ fontSize: 30, fontWeight: 800, color, fontFamily: "'Space Mono', monospace", lineHeight: 1 }}>
            {pct}%
          </div>
          <div style={{ fontSize: 9, color: "#64b5d6", letterSpacing: 2, marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>
            SPAM SCORE
          </div>
        </div>
      </div>
      <div style={{
        padding: "4px 18px", borderRadius: 99, fontSize: 12, fontWeight: 700,
        letterSpacing: 2, backgroundColor: color + "22", color, border: `1px solid ${color}`,
        fontFamily: "'Space Mono', monospace"
      }}>
        {label}
      </div>
    </div>
  );
}

function TokenHighlighter({ text, tokens }) {
  if (!tokens || tokens.length === 0) return (
    <pre style={{ whiteSpace: "pre-wrap", color: "#94a3b8", fontFamily: "'DM Sans', sans-serif", fontSize: 13, lineHeight: 1.7, margin: 0 }}>
      {text}
    </pre>
  );

  let result = text;
  const parts = [];
  let remaining = text;

  const sorted = [...tokens].sort((a, b) => {
    const ai = text.toLowerCase().indexOf(a.word.toLowerCase());
    const bi = text.toLowerCase().indexOf(b.word.toLowerCase());
    return ai - bi;
  });

  let cursor = 0;
  const usedRanges = [];
  const highlights = [];

  for (const token of sorted) {
    const idx = text.toLowerCase().indexOf(token.word.toLowerCase(), cursor);
    if (idx === -1) continue;
    const overlap = usedRanges.some(([s, e]) => idx < e && idx + token.word.length > s);
    if (overlap) continue;
    usedRanges.push([idx, idx + token.word.length]);
    highlights.push({ ...token, start: idx, end: idx + token.word.length });
  }

  highlights.sort((a, b) => a.start - b.start);

  let pos = 0;
  const segments = [];
  for (const h of highlights) {
    if (h.start > pos) segments.push({ text: text.slice(pos, h.start), highlight: null });
    segments.push({ text: text.slice(h.start, h.end), highlight: h });
    pos = h.end;
  }
  if (pos < text.length) segments.push({ text: text.slice(pos), highlight: null });

  return (
    <pre style={{ whiteSpace: "pre-wrap", fontFamily: "'DM Sans', sans-serif", fontSize: 13, lineHeight: 1.7, margin: 0 }}>
      {segments.map((seg, i) =>
        seg.highlight ? (
          <mark key={i} title={seg.highlight.reason} style={{
            backgroundColor: seg.highlight.severity === "high" ? "#ff3d5a33" : seg.highlight.severity === "medium" ? "#ffb80033" : "#00e09633",
            color: seg.highlight.severity === "high" ? "#ff3d5a" : seg.highlight.severity === "medium" ? "#ffb800" : "#00e096",
            borderRadius: 3, padding: "0 2px", cursor: "help",
            borderBottom: `2px solid ${seg.highlight.severity === "high" ? "#ff3d5a" : seg.highlight.severity === "medium" ? "#ffb800" : "#00e096"}`,
          }}>
            {seg.text}
          </mark>
        ) : (
          <span key={i} style={{ color: "#94a3b8" }}>{seg.text}</span>
        )
      )}
    </pre>
  );
}

export default function SpamDetector() {
  const [emailInput, setEmailInput] = useState({ subject: "", sender: "", body: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("compose");
  const [history, setHistory] = useState([]);
  const [hoveredSample, setHoveredSample] = useState(null);
  const [particles, setParticles] = useState([]);
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const dots = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.5 + 0.1
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 180, 220, ${d.opacity})`;
        ctx.fill();
      });
      dots.forEach((d, i) => {
        dots.slice(i + 1).forEach(d2 => {
          const dist = Math.hypot(d.x - d2.x, d.y - d2.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d2.x, d2.y);
            ctx.strokeStyle = `rgba(0, 180, 220, ${0.08 * (1 - dist / 100)})`;
            ctx.stroke();
          }
        });
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const analyze = async () => {
    if (!emailInput.subject && !emailInput.body) return;
    setLoading(true);
    setActiveTab("result");

    const prompt = `You are an advanced email spam detection AI. Analyze this email and return ONLY valid JSON (no markdown, no explanation).

Email to analyze:
Subject: ${emailInput.subject}
From: ${emailInput.sender}
Body:
${emailInput.body}

Return this exact JSON structure:
{
  "spamScore": 0.0-1.0,
  "verdict": "SPAM" | "SUSPICIOUS" | "SAFE",
  "confidence": 0.0-1.0,
  "category": "Phishing" | "Lottery Scam" | "Pharmaceutical Spam" | "Nigerian Prince" | "Newsletter" | "Legitimate Business" | "Personal" | "Marketing" | "Other",
  "radarScores": [0.0-1.0 for each: PhishingLinks, UrgencyTactics, FinancialRequests, SuspiciousSender, GrammarIssues, SpoofedDomain, ExcessiveCaps, HiddenUnsubscribe],
  "redFlags": ["flag1", "flag2", ...],
  "safeSignals": ["signal1", ...],
  "summary": "2-sentence expert analysis",
  "recommendation": "short action advice",
  "highlightedTokens": [
    {"word": "exact word or phrase from email", "severity": "high"|"medium"|"low", "reason": "why suspicious"}
  ],
  "technicalDetails": {
    "senderReputation": "Poor"|"Unknown"|"Good",
    "domainAge": "suspicious estimate",
    "spfStatus": "Pass"|"Fail"|"Unknown",
    "contentEntropy": "High"|"Medium"|"Low"
  }
}`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await res.json();
      const text = data.content.map(c => c.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult({ ...parsed, email: { ...emailInput } });
      setHistory(h => [{ ...parsed, email: { ...emailInput }, time: new Date().toLocaleTimeString() }, ...h.slice(0, 9)]);
    } catch (e) {
      setResult({ error: true });
    }
    setLoading(false);
  };

  const loadSample = (s) => {
    setEmailInput({ subject: s.subject, sender: s.sender, body: s.body });
    setActiveTab("compose");
  };

  const inputStyle = {
    width: "100%", background: "#071828", border: "1px solid #1e3a4a",
    borderRadius: 10, color: "#e2e8f0", fontFamily: "'DM Sans', sans-serif",
    fontSize: 14, padding: "12px 14px", outline: "none", boxSizing: "border-box",
    transition: "border 0.2s",
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#030d16",
      fontFamily: "'DM Sans', sans-serif", position: "relative", overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #071828; }
        ::-webkit-scrollbar-thumb { background: #1e3a4a; border-radius: 99px; }
        textarea:focus, input:focus { border-color: #00b4dc !important; box-shadow: 0 0 0 3px rgba(0,180,220,0.1) !important; }
        .tab-btn { transition: all 0.2s; cursor: pointer; }
        .tab-btn:hover { opacity: 0.85; }
        .sample-card { transition: all 0.25s; cursor: pointer; }
        .sample-card:hover { transform: translateY(-3px); border-color: #00b4dc !important; }
        .analyze-btn { transition: all 0.2s; cursor: pointer; }
        .analyze-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 8px 30px rgba(0,180,220,0.4) !important; }
        .analyze-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .history-item { transition: all 0.2s; cursor: pointer; }
        .history-item:hover { background: #0d2233 !important; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes slideIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin { to{transform:rotate(360deg)} }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
      `}</style>

      {/* Animated BG */}
      <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 0 }} />
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        background: "radial-gradient(ellipse at 20% 20%, rgba(0,60,90,0.4) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(0,30,60,0.3) 0%, transparent 60%)"
      }} />

      {/* Scanline effect */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, height: 2, zIndex: 1,
        background: "linear-gradient(transparent, rgba(0,180,220,0.08), transparent)",
        animation: "scanline 4s linear infinite", pointerEvents: "none"
      }} />

      <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "24px 20px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginBottom: 12 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: "linear-gradient(135deg, #00b4dc, #0070a0)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 24, boxShadow: "0 0 30px rgba(0,180,220,0.4)"
            }}>🛡️</div>
            <div>
              <div style={{
                fontSize: 28, fontWeight: 800, letterSpacing: -0.5,
                fontFamily: "'Space Mono', monospace", color: "#e2e8f0"
              }}>
                SPAM<span style={{ color: "#00b4dc" }}>SHIELD</span>
              </div>
              <div style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 3, marginTop: -2 }}>
                AI-POWERED EMAIL INTELLIGENCE
              </div>
            </div>
          </div>
          <p style={{ color: "#4a7a96", fontSize: 14, maxWidth: 500, margin: "0 auto" }}>
            Advanced machine learning detection with real-time threat analysis, token highlighting & behavioral profiling
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, alignItems: "start" }}>

          {/* Main Panel */}
          <div>
            {/* Tabs */}
            <div style={{ display: "flex", gap: 4, marginBottom: 16, background: "#071828", padding: 4, borderRadius: 12, border: "1px solid #1e3a4a" }}>
              {[
                { id: "compose", label: "✉️ Compose & Analyze" },
                { id: "result", label: "📊 Analysis Result" },
                { id: "history", label: `🕐 History (${history.length})` }
              ].map(tab => (
                <button key={tab.id} className="tab-btn"
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    flex: 1, padding: "10px 16px", borderRadius: 9, border: "none",
                    background: activeTab === tab.id ? "linear-gradient(135deg, #00b4dc22, #0070a022)" : "transparent",
                    color: activeTab === tab.id ? "#00b4dc" : "#4a7a96",
                    fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600,
                    cursor: "pointer",
                    borderBottom: activeTab === tab.id ? "2px solid #00b4dc" : "2px solid transparent"
                  }}>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Compose Tab */}
            {activeTab === "compose" && (
              <div style={{ animation: "slideIn 0.3s ease", background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a", padding: 24 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                  <div>
                    <label style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, display: "block", marginBottom: 8 }}>
                      SENDER ADDRESS
                    </label>
                    <input style={inputStyle} placeholder="sender@example.com"
                      value={emailInput.sender}
                      onChange={e => setEmailInput(p => ({ ...p, sender: e.target.value }))} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, display: "block", marginBottom: 8 }}>
                      SUBJECT LINE
                    </label>
                    <input style={inputStyle} placeholder="Email subject..."
                      value={emailInput.subject}
                      onChange={e => setEmailInput(p => ({ ...p, subject: e.target.value }))} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, display: "block", marginBottom: 8 }}>
                    EMAIL BODY
                  </label>
                  <textarea style={{ ...inputStyle, minHeight: 220, resize: "vertical" }}
                    placeholder="Paste or type the email body here..."
                    value={emailInput.body}
                    onChange={e => setEmailInput(p => ({ ...p, body: e.target.value }))} />
                </div>

                <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
                  <button className="analyze-btn"
                    disabled={loading || (!emailInput.subject && !emailInput.body)}
                    onClick={analyze}
                    style={{
                      flex: 1, padding: "14px 24px", borderRadius: 11, border: "none",
                      background: "linear-gradient(135deg, #00b4dc, #0070a0)",
                      color: "#fff", fontFamily: "'Space Mono', monospace", fontSize: 13, fontWeight: 700,
                      letterSpacing: 1, cursor: "pointer", boxShadow: "0 4px 20px rgba(0,180,220,0.25)"
                    }}>
                    {loading ? (
                      <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                        <span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />
                        ANALYZING...
                      </span>
                    ) : "🔍 ANALYZE EMAIL"}
                  </button>
                  <button onClick={() => setEmailInput({ subject: "", sender: "", body: "" })}
                    style={{
                      padding: "14px 20px", borderRadius: 11, border: "1px solid #1e3a4a",
                      background: "transparent", color: "#4a7a96", cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif", fontSize: 13
                    }}>
                    Clear
                  </button>
                </div>
              </div>
            )}

            {/* Result Tab */}
            {activeTab === "result" && (
              <div style={{ animation: "slideIn 0.3s ease" }}>
                {loading && (
                  <div style={{
                    background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a",
                    padding: 60, textAlign: "center"
                  }}>
                    <div style={{ width: 48, height: 48, border: "3px solid #1e3a4a", borderTopColor: "#00b4dc", borderRadius: "50%", margin: "0 auto 20px", animation: "spin 0.8s linear infinite" }} />
                    <div style={{ color: "#64b5d6", fontFamily: "'Space Mono', monospace", fontSize: 13, letterSpacing: 2 }}>
                      SCANNING EMAIL PATTERNS...
                    </div>
                    {["Analyzing sender reputation...", "Checking content entropy...", "Scanning for phishing indicators...", "Running behavioral models..."].map((msg, i) => (
                      <div key={i} style={{ color: "#1e3a4a", fontSize: 12, marginTop: 8, animation: `pulse ${1 + i * 0.3}s ease infinite` }}>
                        {msg}
                      </div>
                    ))}
                  </div>
                )}

                {!loading && !result && (
                  <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a", padding: 60, textAlign: "center" }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>📭</div>
                    <div style={{ color: "#4a7a96" }}>No analysis yet. Go to Compose tab to analyze an email.</div>
                  </div>
                )}

                {!loading && result && !result.error && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {/* Verdict Banner */}
                    <div style={{
                      background: "#071828", borderRadius: 16, border: `1px solid ${result.spamScore > 0.75 ? "#ff3d5a" : result.spamScore > 0.4 ? "#ffb800" : "#00e096"}`,
                      padding: 24, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20
                    }}>
                      <div>
                        <div style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, marginBottom: 8 }}>DETECTION RESULT</div>
                        <div style={{
                          fontSize: 24, fontWeight: 800, fontFamily: "'Space Mono', monospace",
                          color: result.spamScore > 0.75 ? "#ff3d5a" : result.spamScore > 0.4 ? "#ffb800" : "#00e096"
                        }}>
                          {result.verdict}
                        </div>
                        <div style={{ color: "#64b5d6", fontSize: 13, marginTop: 6 }}>
                          Category: <span style={{ color: "#e2e8f0" }}>{result.category}</span>
                          {" · "}Confidence: <span style={{ color: "#00b4dc" }}>{Math.round(result.confidence * 100)}%</span>
                        </div>
                      </div>
                      <SpamMeter score={result.spamScore} />
                    </div>

                    {/* Summary */}
                    <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a", padding: 20 }}>
                      <div style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, marginBottom: 10 }}>AI ANALYSIS SUMMARY</div>
                      <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{result.summary}</p>
                      <div style={{
                        marginTop: 14, padding: 12, borderRadius: 10,
                        background: result.spamScore > 0.75 ? "#ff3d5a11" : "#00b4dc11",
                        border: `1px solid ${result.spamScore > 0.75 ? "#ff3d5a33" : "#00b4dc33"}`,
                        color: result.spamScore > 0.75 ? "#ff3d5a" : "#00b4dc",
                        fontSize: 13, fontWeight: 600
                      }}>
                        💡 {result.recommendation}
                      </div>
                    </div>

                    {/* Red flags & Safe signals */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                      <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #ff3d5a33", padding: 20 }}>
                        <div style={{ fontSize: 11, color: "#ff3d5a", letterSpacing: 2, marginBottom: 12 }}>🚩 RED FLAGS</div>
                        {(result.redFlags || []).length === 0
                          ? <div style={{ color: "#4a7a96", fontSize: 13 }}>None detected</div>
                          : (result.redFlags || []).map((f, i) => (
                            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                              <span style={{ color: "#ff3d5a", marginTop: 2 }}>▸</span>
                              <span style={{ color: "#e2e8f0", fontSize: 13 }}>{f}</span>
                            </div>
                          ))}
                      </div>
                      <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #00e09633", padding: 20 }}>
                        <div style={{ fontSize: 11, color: "#00e096", letterSpacing: 2, marginBottom: 12 }}>✅ SAFE SIGNALS</div>
                        {(result.safeSignals || []).length === 0
                          ? <div style={{ color: "#4a7a96", fontSize: 13 }}>None detected</div>
                          : (result.safeSignals || []).map((s, i) => (
                            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                              <span style={{ color: "#00e096", marginTop: 2 }}>▸</span>
                              <span style={{ color: "#e2e8f0", fontSize: 13 }}>{s}</span>
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Token Highlighter */}
                    <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a", padding: 20 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                        <div style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2 }}>📝 EMAIL BODY — THREAT HIGHLIGHTING</div>
                        <div style={{ display: "flex", gap: 12, fontSize: 11 }}>
                          {[["high", "#ff3d5a", "High Risk"], ["medium", "#ffb800", "Medium"], ["low", "#00e096", "Low"]].map(([sev, col, lbl]) => (
                            <span key={sev} style={{ display: "flex", alignItems: "center", gap: 4, color: "#64b5d6" }}>
                              <span style={{ width: 8, height: 8, borderRadius: 2, background: col }} />
                              {lbl}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div style={{ maxHeight: 280, overflowY: "auto", padding: 14, background: "#040e19", borderRadius: 10, border: "1px solid #0d2233" }}>
                        <TokenHighlighter
                          text={result.email?.body || ""}
                          tokens={result.highlightedTokens || []}
                        />
                      </div>
                    </div>

                    {/* Tech Details */}
                    {result.technicalDetails && (
                      <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a", padding: 20 }}>
                        <div style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, marginBottom: 14 }}>🔧 TECHNICAL DETAILS</div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                          {Object.entries(result.technicalDetails).map(([key, val]) => (
                            <div key={key} style={{ background: "#040e19", borderRadius: 10, padding: 14, border: "1px solid #0d2233", textAlign: "center" }}>
                              <div style={{ fontSize: 11, color: "#4a7a96", marginBottom: 6 }}>
                                {key.replace(/([A-Z])/g, " $1").toUpperCase()}
                              </div>
                              <div style={{
                                fontSize: 13, fontWeight: 700, fontFamily: "'Space Mono', monospace",
                                color: val === "Poor" || val === "Fail" || val === "High" ? "#ff3d5a" : val === "Good" || val === "Pass" || val === "Low" ? "#00e096" : "#ffb800"
                              }}>
                                {val}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {!loading && result?.error && (
                  <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #ff3d5a33", padding: 40, textAlign: "center" }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
                    <div style={{ color: "#ff3d5a", fontFamily: "'Space Mono', monospace" }}>Analysis failed. Please try again.</div>
                  </div>
                )}
              </div>
            )}

            {/* History Tab */}
            {activeTab === "history" && (
              <div style={{ animation: "slideIn 0.3s ease", background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a", padding: 20 }}>
                <div style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, marginBottom: 16 }}>SCAN HISTORY</div>
                {history.length === 0 ? (
                  <div style={{ textAlign: "center", padding: 40, color: "#4a7a96" }}>No scans yet</div>
                ) : history.map((h, i) => (
                  <div key={i} className="history-item"
                    onClick={() => { setResult(h); setActiveTab("result"); }}
                    style={{
                      padding: 14, borderRadius: 10, marginBottom: 8, border: "1px solid #0d2233",
                      background: "#040e19", display: "flex", alignItems: "center", justifyContent: "space-between"
                    }}>
                    <div>
                      <div style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>
                        {h.email?.subject || "(no subject)"}
                      </div>
                      <div style={{ color: "#4a7a96", fontSize: 12, marginTop: 4 }}>
                        {h.email?.sender} · {h.time}
                      </div>
                    </div>
                    <div style={{
                      padding: "4px 12px", borderRadius: 99, fontSize: 11, fontWeight: 700,
                      fontFamily: "'Space Mono', monospace",
                      background: h.spamScore > 0.75 ? "#ff3d5a22" : h.spamScore > 0.4 ? "#ffb80022" : "#00e09622",
                      color: h.spamScore > 0.75 ? "#ff3d5a" : h.spamScore > 0.4 ? "#ffb800" : "#00e096",
                    }}>
                      {h.verdict}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Radar Chart */}
            {result && !result.error && !loading && (
              <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a", padding: 20, animation: "slideIn 0.4s ease" }}>
                <div style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, marginBottom: 16 }}>THREAT RADAR</div>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <RadarChart scores={result.radarScores || new Array(8).fill(0)} />
                </div>
              </div>
            )}

            {/* Quick Samples */}
            <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a", padding: 20 }}>
              <div style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, marginBottom: 14 }}>QUICK TEST SAMPLES</div>
              {SAMPLE_EMAILS.map((s, i) => (
                <div key={i} className="sample-card"
                  onClick={() => loadSample(s)}
                  style={{
                    padding: 12, borderRadius: 10, marginBottom: 8, cursor: "pointer",
                    border: "1px solid #0d2233", background: "#040e19"
                  }}>
                  <div style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>{s.label}</div>
                  <div style={{ color: "#4a7a96", fontSize: 11, marginTop: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {s.subject}
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a", padding: 20 }}>
              <div style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, marginBottom: 14 }}>SESSION STATS</div>
              {[
                ["Emails Scanned", history.length],
                ["Spam Detected", history.filter(h => h.verdict === "SPAM").length],
                ["Suspicious", history.filter(h => h.verdict === "SUSPICIOUS").length],
                ["Safe", history.filter(h => h.verdict === "SAFE").length],
              ].map(([label, val]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={{ color: "#64b5d6", fontSize: 13 }}>{label}</span>
                  <span style={{ color: "#e2e8f0", fontFamily: "'Space Mono', monospace", fontSize: 14, fontWeight: 700 }}>
                    {val}
                  </span>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div style={{ background: "#071828", borderRadius: 16, border: "1px solid #1e3a4a", padding: 20 }}>
              <div style={{ fontSize: 11, color: "#64b5d6", letterSpacing: 2, marginBottom: 14 }}>SCORE LEGEND</div>
              {[
                ["#00e096", "0–40%", "Safe — Low risk"],
                ["#ffb800", "41–75%", "Suspicious — Caution"],
                ["#ff3d5a", "76–100%", "Spam — Do not open"],
              ].map(([color, range, desc]) => (
                <div key={range} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: color, flexShrink: 0 }} />
                  <div>
                    <div style={{ color: "#e2e8f0", fontSize: 12, fontFamily: "'Space Mono', monospace" }}>{range}</div>
                    <div style={{ color: "#4a7a96", fontSize: 11 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
