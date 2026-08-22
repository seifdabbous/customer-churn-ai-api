import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import PredictionForm from "../components/PredictionForm";
import History from "../components/History";

export default function Dashboard() {
  const [tab, setTab] = useState("predict");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "Analyst";

  const loadHistory = useCallback(async () => {
    try { setItems(await api.history()); }
    catch (err) { if (/credentials|validate|authenticated|401/i.test(err.message)) logout(); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { loadHistory(); }, [loadHistory]);
  const logout = () => { localStorage.clear(); navigate("/login"); };
  const churnCount = items.filter((item) => item.prediction === "Yes").length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">C</span> ChurnScope</div>
        <nav><button className={tab === "predict" ? "active" : ""} onClick={() => setTab("predict")}><span>⌁</span>New prediction</button><button className={tab === "history" ? "active" : ""} onClick={() => setTab("history")}><span>◷</span>History</button></nav>
        <div className="sidebar-bottom"><div className="user-card"><span>{username.slice(0, 2).toUpperCase()}</span><div><strong>{username}</strong><small>ML workspace</small></div></div><button className="logout" onClick={logout}>Sign out <span>↗</span></button></div>
      </aside>
      <main className="dashboard-main">
        <header><button className="mobile-menu">C</button><div><div className="eyebrow">Customer intelligence</div><h1>{tab === "predict" ? "Predict customer churn" : "Prediction history"}</h1></div><div className="header-status"><i /> Model online</div></header>
        <section className="stats-row">
          <div className="stat"><span>Total analyses</span><strong>{items.length}</strong><small>All-time predictions</small></div>
          <div className="stat"><span>At-risk customers</span><strong>{churnCount}</strong><small>{items.length ? Math.round(churnCount / items.length * 100) : 0}% of analyzed customers</small></div>
          <div className="stat accent"><span>Retention signal</span><strong>{items.length - churnCount}</strong><small>Customers likely to stay</small></div>
        </section>
        <section className="content-area">{tab === "predict" ? <PredictionForm onCreated={loadHistory} /> : <History items={items} loading={loading} />}</section>
      </main>
    </div>
  );
}
