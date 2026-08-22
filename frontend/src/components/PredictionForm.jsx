import { useState } from "react";
import { api } from "../api";

const yesNo = ["Yes", "No"];
const internetOptions = ["Yes", "No", "No internet service"];
const initial = {
  customerID: "", gender: "Female", SeniorCitizen: 0, Partner: "No", Dependents: "No",
  tenure: 12, PhoneService: "Yes", MultipleLines: "No", InternetService: "Fiber optic",
  OnlineSecurity: "No", OnlineBackup: "No", DeviceProtection: "No", TechSupport: "No",
  StreamingTV: "No", StreamingMovies: "No", Contract: "Month-to-month", PaperlessBilling: "Yes",
  PaymentMethod: "Electronic check", MonthlyCharges: 70, TotalCharges: 840,
};

function Field({ label, name, value, onChange, options, type = "text", min }) {
  return (
    <label className="field"><span>{label}</span>
      {options ? <select name={name} value={value} onChange={onChange}>{options.map((option) => {
        const item = typeof option === "object" ? option : { label: option, value: option };
        return <option key={item.value} value={item.value}>{item.label}</option>;
      })}</select>
        : <input required name={name} value={value} onChange={onChange} type={type} min={min} />}
    </label>
  );
}

export default function PredictionForm({ onCreated }) {
  const [form, setForm] = useState(initial);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const change = (e) => {
    const numericFields = ["SeniorCitizen", "tenure", "MonthlyCharges", "TotalCharges"];
    setForm({
      ...form,
      [e.target.name]: numericFields.includes(e.target.name)
        ? (e.target.value === "" ? "" : Number(e.target.value))
        : e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault(); setLoading(true); setError(""); setResult(null);
    try {
      const payload = {
        ...form,
        SeniorCitizen: Number(form.SeniorCitizen),
        tenure: Number(form.tenure),
        MonthlyCharges: Number(form.MonthlyCharges),
        TotalCharges: Number(form.TotalCharges),
      };
      const data = await api.predict(payload); setResult(data); onCreated();
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div className="prediction-layout">
      <form className="prediction-form" onSubmit={submit}>
        <div className="section-heading"><span>01</span><div><h3>Customer profile</h3><p>Basic demographic and account information.</p></div></div>
        <div className="form-grid">
          <Field label="Customer ID" name="customerID" value={form.customerID} onChange={change} />
          <Field label="Gender" name="gender" value={form.gender} onChange={change} options={["Female", "Male"]} />
          <Field label="Senior citizen" name="SeniorCitizen" value={form.SeniorCitizen} onChange={change} options={[{ label: "No", value: 0 }, { label: "Yes", value: 1 }]} />
          <Field label="Partner" name="Partner" value={form.Partner} onChange={change} options={yesNo} />
          <Field label="Dependents" name="Dependents" value={form.Dependents} onChange={change} options={yesNo} />
          <Field label="Tenure (months)" name="tenure" value={form.tenure} onChange={change} type="number" min="0" />
        </div>
        <div className="section-heading"><span>02</span><div><h3>Services & plan</h3><p>Products, support, and contract details.</p></div></div>
        <div className="form-grid">
          <Field label="Phone service" name="PhoneService" value={form.PhoneService} onChange={change} options={yesNo} />
          <Field label="Multiple lines" name="MultipleLines" value={form.MultipleLines} onChange={change} options={[...yesNo, "No phone service"]} />
          <Field label="Internet service" name="InternetService" value={form.InternetService} onChange={change} options={["DSL", "Fiber optic", "No"]} />
          {[["Online security", "OnlineSecurity"], ["Online backup", "OnlineBackup"], ["Device protection", "DeviceProtection"], ["Tech support", "TechSupport"], ["Streaming TV", "StreamingTV"], ["Streaming movies", "StreamingMovies"]].map(([label, name]) => <Field key={name} label={label} name={name} value={form[name]} onChange={change} options={internetOptions} />)}
          <Field label="Contract" name="Contract" value={form.Contract} onChange={change} options={["Month-to-month", "One year", "Two year"]} />
        </div>
        <div className="section-heading"><span>03</span><div><h3>Billing</h3><p>Payment behavior and account value.</p></div></div>
        <div className="form-grid">
          <Field label="Paperless billing" name="PaperlessBilling" value={form.PaperlessBilling} onChange={change} options={yesNo} />
          <Field label="Payment method" name="PaymentMethod" value={form.PaymentMethod} onChange={change} options={["Electronic check", "Mailed check", "Bank transfer (automatic)", "Credit card (automatic)"]} />
          <Field label="Monthly charges ($)" name="MonthlyCharges" value={form.MonthlyCharges} onChange={change} type="number" min="0" />
          <Field label="Total charges ($)" name="TotalCharges" value={form.TotalCharges} onChange={change} type="number" min="0" />
        </div>
        {error && <div className="error-message">{error}</div>}
        <button className="primary-btn predict-btn" disabled={loading}>{loading ? "Analyzing customer…" : "Run churn prediction"}<span>↗</span></button>
      </form>
      <aside className="result-panel">
        <div className="result-sticky">
          <div className="eyebrow">Model output</div>
          {!result ? <div className="empty-result"><div className="radar"><span /></div><h3>Ready to analyze</h3><p>Complete the customer profile and run the model to see the prediction.</p></div>
            : <div className={`result-card ${result.prediction === "Yes" ? "risk" : "safe"}`}><div className="result-icon">{result.prediction === "Yes" ? "!" : "✓"}</div><p>Predicted outcome</p><h3>{result.prediction === "Yes" ? "Likely to churn" : "Likely to stay"}</h3><div className="score-row"><span>Decision score</span><strong>{result.decision_score}</strong></div><p className="result-note">Prediction saved to this customer's history.</p></div>}
          <div className="model-note"><span>✦</span><div><strong>About this model</strong><p>Trained on Telco customer behavior to identify churn risk signals.</p></div></div>
        </div>
      </aside>
    </div>
  );
}
