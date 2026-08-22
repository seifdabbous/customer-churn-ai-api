export default function History({ items, loading }) {
  if (loading) return <div className="loading-state">Loading prediction history…</div>;
  return (
    <div className="history-card">
      <div className="table-head"><div><h3>Prediction history</h3><p>Your latest customer analyses.</p></div><span>{items.length} total</span></div>
      {items.length === 0 ? <div className="empty-history"><span>⌁</span><h3>No predictions yet</h3><p>Run your first customer analysis to see it here.</p></div> :
        <div className="table-wrap"><table><thead><tr><th>Customer</th><th>Outcome</th><th>Decision score</th><th>Record ID</th></tr></thead><tbody>
          {[...items].reverse().map((item) => <tr key={item.id}><td><span className="customer-avatar">{item.customer_id?.slice(0, 2).toUpperCase()}</span>{item.customer_id}</td><td><span className={`status-pill ${item.prediction === "Yes" ? "risk" : "safe"}`}><i />{item.prediction === "Yes" ? "Likely churn" : "Likely stay"}</span></td><td className="mono">{Number(item.probability).toFixed(4)}</td><td className="muted mono">#{item.id}</td></tr>)}
        </tbody></table></div>}
    </div>
  );
}
