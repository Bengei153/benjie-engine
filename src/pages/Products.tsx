import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Link } from "react-router";
import { products } from "../data";

export default function Products() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All work");
  const statuses = ["All work", ...new Set(products.map(p => p.status))];
  const visible = products.filter(p => (status === "All work" || p.status === status) &&
    (p.name + " " + p.text).toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="page-shell">
    <div className="page-intro"><div className="eyebrow"><span className="status-dot"/> Portfolio</div>
      <h1>Products & work.</h1><p>Explore the platforms, tools and experiments we’ve built.</p></div>
    <div className="filter-bar"><label className="search-box"><Search size={18}/><span className="sr-only">Search projects</span>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search projects"/></label>
      <label className="status-select"><span className="sr-only">Filter by status</span><select value={status} onChange={e => setStatus(e.target.value)}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
    </div>
    <p className="results-count" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
    <div className="work-grid">{visible.map(p => <a className="work-card" key={p.name} href={p.url} target="_blank" rel="noreferrer">
      <div className="work-card-top"><span className="pill">{p.status}</span><ArrowUpRight size={21}/></div>
      <h2>{p.name}</h2><p>{p.text}</p><span className="work-card-foot">View repository <ArrowUpRight size={16}/></span>
    </a>)}</div>
    {!visible.length && <div className="empty-state"><h2>No matching projects.</h2><p>Try a different search or clear your filters.</p>
      <button className="button secondary" onClick={() => {setQuery(""); setStatus("All work");}}>Clear filters</button></div>}
    <div className="page-end"><Link className="text-link" to="/contact">Discuss a project <ArrowUpRight size={18}/></Link></div>
  </div>;
}

