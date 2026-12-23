import React,{useEffect,useMemo,useState} from "react";
import {Routes,Route,Navigate,NavLink,useNavigate,useSearchParams} from "react-router-dom";
import {LayoutDashboard,Users,ArrowLeftRight,BrainCircuit,ChartNoAxesCombined,Upload,UserRound,LogOut,Search,Bell,Plus,Download,ShieldCheck,LockKeyhole,Eye,EyeOff,Menu,X,Send,Activity,Wallet,TrendingUp,AlertTriangle,CheckCircle2,RefreshCw,Pencil} from "lucide-react";
import {AreaChart,Area,CartesianGrid,XAxis,YAxis,Tooltip,ResponsiveContainer,BarChart,Bar,PieChart,Pie,Cell} from "recharts";

const money=n=>"₹"+Number(n||0).toLocaleString("en-IN",{maximumFractionDigits:0});
// Vercel injects VITE_API_URL at build time. Keep the production API as a
// safe fallback so a missing Vercel environment variable never sends /api
// requests to the static frontend host (which returns a misleading 404).
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "https://ledgerly-api-7k4w.onrender.com"
).trim().replace(/\/$/, "");

async function api(path, opts = {}) {
  const token = localStorage.getItem("ledgerly_token");

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(opts.headers || {})
    }
  });

  if (!res.ok) {
    const d = await res.json().catch(() => ({}));
    throw new Error(d.error || `Request failed (${res.status})`);
  }

  const type = res.headers.get("content-type") || "";
  return type.includes("application/json") ? res.json() : res.text();
}function Button({children,onClick,kind="primary",type="button"}){return <button type={type} className={`btn ${kind}`} onClick={onClick}>{children}</button>}
function Field({label,...props}){return <label className="field"><span>{label}</span><input {...props}/></label>}
function AuthShell({children}){return <div className="auth-screen"><div className="auth-art"><div className="brand"><div className="brand-mark">L</div>ledgerly</div><div><div className="eyebrow">BANKING CUSTOMER ANALYTICS</div><h1>Make every<br/>transaction<br/><em>tell a story.</em></h1><p>Understand customers, uncover patterns, and make sharper decisions with one analytics workspace.</p></div><div className="auth-foot">ANALYTICS • INTELLIGENCE • CONTROL</div></div><div className="auth-panel">{children}</div></div>}
function Auth({onLogin}){const [mode,setMode]=useState("login"),[name,setName]=useState(""),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[code,setCode]=useState(""),[mfa,setMfa]=useState(false),[show,setShow]=useState(false),[error,setError]=useState(""),[busy,setBusy]=useState(false);const nav=useNavigate();const [params]=useSearchParams();
useEffect(()=>{if(params.get("token"))setMode("reset");},[]);
async function submit(e){e.preventDefault();setError("");setBusy(true);try{if(mode==="forgot"){const d=await api("/api/auth/forgot-password",{method:"POST",body:JSON.stringify({email})});alert(d.message);setMode("login");}
else if(mode==="reset"){await api("/api/auth/reset-password",{method:"POST",body:JSON.stringify({token:params.get("token"),password})});alert("Password reset successful.");setMode("login");}
else if(mode==="signup"){const d=await api("/api/auth/register",{method:"POST",body:JSON.stringify({name,email,password})});onLogin(d);nav("/");}
else{const d=await api("/api/auth/login",{method:"POST",body:JSON.stringify({email,password,...(code?{code}:{})})});if(d.mfaRequired){setMfa(true);setError("Enter the code from your authenticator app.");}else{onLogin(d);nav("/");}}}catch(err){setError(err.message);}finally{setBusy(false);}}
return <AuthShell><div className="auth-card"><div className="mobile-brand brand"><div className="brand-mark">L</div>ledgerly</div><div className="eyebrow">{mode==="signup"?"CREATE YOUR WORKSPACE":mode==="forgot"?"ACCOUNT RECOVERY":mode==="reset"?"RESET PASSWORD":"WELCOME BACK"}</div><h2>{mode==="signup"?"Create your account":mode==="forgot"?"Forgot password?":mode==="reset"?"Choose a new password":"Sign in to Ledgerly"}</h2><p className="muted">{mode==="signup"?"Start exploring your banking analytics workspace.":mode==="forgot"?"We'll send reset instructions if the account exists.":mode==="reset"?"Use a strong password you have not used before.":"Your customer intelligence workspace is ready."}</p><form onSubmit={submit}>{mode==="signup"&&<Field label="Full name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required/>}{mode!=="reset"&&<Field label="Email address" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" required/>}{mode!=="forgot"&&<label className="field"><span>Password</span><div className="password-wrap"><input type={show?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters" minLength={8} required/><button type="button" className="eye" onClick={()=>setShow(!show)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>}{mfa&&<Field label="Authenticator code" value={code} onChange={e=>setCode(e.target.value)} inputMode="numeric" placeholder="6-digit code" required/>}{error&&<div className="error">{error}</div>}<Button type="submit">{busy?"Please wait…":mode==="signup"?"Create account":mode==="forgot"?"Send reset instructions":mode==="reset"?"Reset password":"Sign in"}</Button></form><div className="auth-links">{mode==="login"&&<button onClick={()=>setMode("forgot")}>Forgot password?</button>}{mode==="login"?<span>New to Ledgerly? <button onClick={()=>setMode("signup")}>Create account</button></span>:<span><button onClick={()=>{setMode("login");setError("");}}>Back to sign in</button></span>}</div>{mode==="login"&&<div className="demo-note"><strong>Demo account</strong><br/><br/></div>}</div></AuthShell>}
function App(){const [session,setSession]=useState(()=>localStorage.getItem("ledgerly_token")?{token:localStorage.getItem("ledgerly_token")}:null),[user,setUser]=useState(null),[ready,setReady]=useState(false);
function login(d){localStorage.setItem("ledgerly_token",d.token);setSession({token:d.token});setUser(d.user);}
function logout(){localStorage.removeItem("ledgerly_token");setSession(null);setUser(null);}
useEffect(()=>{if(!session){setReady(true);return;}api("/api/auth/me").then(d=>setUser(d.user)).catch(logout).finally(()=>setReady(true));},[session?.token]);
if(!ready)return <div className="loading">Loading Ledgerly…</div>;
return <Routes><Route path="/login" element={session?<Navigate to="/"/>:<Auth onLogin={login}/>}/><Route path="/signup" element={session?<Navigate to="/"/>:<Auth onLogin={login}/>}/><Route path="/reset-password" element={<Auth onLogin={login}/>}/><Route path="/*" element={session&&user?<Shell user={user} onLogout={logout} onUserUpdate={setUser}/>:<Navigate to="/login"/>}/></Routes>;}
function Shell({user,onLogout,onUserUpdate}){const [mobile,setMobile]=useState(false);const items=[["/","Overview",LayoutDashboard],["/customers","Customers",Users],["/transactions","Transactions",ArrowLeftRight],["/segments","Customer segments",ChartNoAxesCombined],["/insights","ML insights",BrainCircuit],["/imports","Data imports",Upload],["/assistant","AI assistant",Activity],["/profile","My profile",UserRound]];
return <div className="app"><aside className={mobile?"sidebar open":"sidebar"}><div className="brand"><div className="brand-mark">L</div>ledgerly</div><div className="side-label">WORKSPACE</div><nav>{items.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==="/"} onClick={()=>setMobile(false)}><Icon size={18}/>{label}</NavLink>)}</nav><div className="side-bottom"><div className="secure"><ShieldCheck size={17}/><div><b>Private workspace</b><small>Your data is isolated</small></div></div><button className="user-mini" onClick={()=>location.href="/profile"}>{user.avatarData?<img className="avatar avatar-photo" src={user.avatarData} alt="Profile"/>:<div className="avatar">{user.name?.[0]?.toUpperCase()}</div>}<div><b>{user.name}</b><small>{user.email}</small></div></button><button className="logout" onClick={onLogout}><LogOut size={16}/> Sign out</button></div></aside><main className="main"><header className="topbar"><button className="mobile-toggle" onClick={()=>setMobile(!mobile)}><Menu/></button><div className="crumb">Workspace <span>/</span> <b>Banking analytics</b></div><div className="top-right"><span className="live-dot"/> <span className="muted">Workspace active</span>{user.avatarData?<img className="avatar small avatar-photo" src={user.avatarData} alt="Profile"/>:<div className="avatar small">{user.name?.[0]?.toUpperCase()}</div>}</div></header><div className="content"><Routes><Route path="/" element={<Dashboard/>}/><Route path="/customers" element={<Customers/>}/><Route path="/transactions" element={<Transactions/>}/><Route path="/segments" element={<Segments/>}/><Route path="/insights" element={<Insights/>}/><Route path="/imports" element={<Imports/>}/><Route path="/assistant" element={<Assistant/>}/><Route path="/profile" element={<Profile user={user} onUserUpdate={onUserUpdate}/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes></div></main></div>}
function PageHead({eyebrow,title,sub,action}){return <div className="page-head"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p className="muted">{sub}</p></div>{action}</div>}
function useLoad(path){const [data,setData]=useState(null),[error,setError]=useState("");const [tick,setTick]=useState(0);useEffect(()=>{let live=true;api(path).then(d=>live&&setData(d)).catch(e=>live&&setError(e.message));return()=>{live=false}},[path,tick]);return {data,error,reload:()=>setTick(x=>x+1)}}
function Dashboard(){
  const {data,error}=useLoad("/api/dashboard");
  const [period,setPeriod]=useState("monthly");
  const [startDate,setStartDate]=useState(()=>{const d=new Date();d.setDate(d.getDate()-30);return d.toISOString().slice(0,10)});
  const [endDate,setEndDate]=useState(()=>new Date().toISOString().slice(0,10));
  const [cashflow,setCashflow]=useState(null),[cashError,setCashError]=useState(""),[cashLoading,setCashLoading]=useState(false);
  useEffect(()=>{let live=true;const params=new URLSearchParams({period});if(period==="custom"){params.set("start",startDate);params.set("end",endDate);}setCashLoading(true);setCashError("");api("/api/dashboard/cashflow?"+params.toString()).then(d=>{if(live)setCashflow(d)}).catch(e=>{if(live)setCashError(e.message)}).finally(()=>{if(live)setCashLoading(false)});return()=>{live=false}},[period,startDate,endDate]);
  if(error)return <Error msg={error}/>;if(!data)return <div className="loading">Loading analytics…</div>;
  const k=data.kpis,chartData=cashflow?.series||[];
  return <><PageHead eyebrow="OVERVIEW / 01" title="Good evening, analyst." sub="Here's what's happening across your customer and transaction portfolio." action={<span className="date-pill">● LIVE DATA</span>}/>
  <div className="kpi-grid">{[[Users,"Total customers",k.customers,"Across your workspace"],[ArrowLeftRight,"Transactions",k.transactions,"All recorded activity"],[TrendingUp,"Total credits",money(k.credits),"Completed transactions"],[Wallet,"Total debits",money(k.debits),"Completed transactions"]].map(([I,l,v,s])=><div className="kpi card" key={l}><div className="kpi-top"><span>{l}</span><I size={18}/></div><strong>{v}</strong><small>{s}</small></div>)}</div>
  <div className="grid-two"><section className="card chart-card cashflow-card">
  <div className="section-head"><div><h3>Cash flow overview</h3><p className="muted">Credits and debits across your selected period</p></div><span className="tag">{period==="custom"?"CUSTOM RANGE":period.toUpperCase()}</span></div>
  <div className="cashflow-controls"><div className="period-tabs" role="group" aria-label="Cash flow period">{["weekly","monthly","yearly","custom"].map(p=><button key={p} className={period===p?"selected":""} onClick={()=>setPeriod(p)}>{p==="custom"?"Custom":p[0].toUpperCase()+p.slice(1)}</button>)}</div>
  {period==="custom"&&<div className="range-fields"><label className="range-field"><span>From</span><input type="date" value={startDate} max={endDate} onChange={e=>setStartDate(e.target.value)}/></label><label className="range-field"><span>To</span><input type="date" value={endDate} min={startDate} max={new Date().toISOString().slice(0,10)} onChange={e=>setEndDate(e.target.value)}/></label></div>}</div>
  {cashflow&&<div className="cashflow-summary"><span>Credits <b className="credit-value">{money(cashflow.totals.credits)}</b></span><span>Debits <b className="debit-value">{money(cashflow.totals.debits)}</b></span><span>Net flow <b>{money(cashflow.totals.credits-cashflow.totals.debits)}</b></span></div>}
  <div className="chart cashflow-chart">{cashLoading?<div className="chart-message">Updating cash flow…</div>:cashError?<div className="chart-message error">{cashError}</div>:chartData.length===0?<div className="chart-message">No completed transactions found for this period.</div>:<ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="creditFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#39d6a3" stopOpacity=".3"/><stop offset="100%" stopColor="#39d6a3" stopOpacity="0"/></linearGradient></defs><CartesianGrid stroke="#263349" vertical={false}/><XAxis dataKey="label" stroke="#8491a5" tick={{fontSize:11}} minTickGap={18}/><YAxis stroke="#8491a5" tick={{fontSize:11}} tickFormatter={v=>v>=1000?Math.round(v/1000)+"k":v}/><Tooltip contentStyle={{background:"#111d30",border:"1px solid #2a3a52",borderRadius:10}} labelStyle={{color:"#e8edf7"}} formatter={(value,name)=>[money(value),name==="credits"?"Credits":"Debits"]}/><Area type="monotone" dataKey="credits" name="credits" stroke="#39d6a3" fill="url(#creditFill)"/><Area type="monotone" dataKey="debits" name="debits" stroke="#8d8df5" fill="none"/></AreaChart></ResponsiveContainer>}</div>
  {period==="custom"&&cashflow&&<p className="range-caption">Showing {new Date(cashflow.start).toLocaleDateString()} – {new Date(cashflow.end).toLocaleDateString()}. Chart grouping adjusts to the selected range.</p>}
  </section><section className="card chart-card"><div className="section-head"><div><h3>Spending categories</h3><p className="muted">Debit transaction distribution</p></div></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.categorySpend.slice(0,6)} layout="vertical"><CartesianGrid stroke="#263349" horizontal={false}/><XAxis type="number" hide/><YAxis dataKey="name" type="category" width={90} stroke="#8491a5" tick={{fontSize:11}}/><Tooltip contentStyle={{background:"#111d30",border:"1px solid #2a3a52",borderRadius:10}}/><Bar dataKey="value" fill="#8d8df5" radius={[0,5,5,0]}/></BarChart></ResponsiveContainer></div></section></div>
  <section className="card table-card"><div className="section-head"><div><h3>Recent transactions</h3><p className="muted">Latest activity in your workspace</p></div><NavLink className="text-link" to="/transactions">View all →</NavLink></div><TransactionTable rows={data.recent}/></section></>;
}
function Error({msg}){return <div className="error-panel"><AlertTriangle/>{msg}</div>}
function TransactionTable({rows}){return <div className="table-wrap"><table><thead><tr><th>REFERENCE</th><th>TYPE</th><th>CATEGORY</th><th>AMOUNT</th><th>STATUS</th><th>DATE</th></tr></thead><tbody>{rows.map(t=><tr key={t.id}><td className="mono">{t.transactionRef}</td><td><span className={`type ${t.type.toLowerCase()}`}>{t.type}</span></td><td>{t.category}</td><td className="amount">{money(t.amount)}</td><td><span className={`status ${t.status.toLowerCase()}`}>{t.status}</span></td><td>{new Date(t.transactionAt).toLocaleDateString()}</td></tr>)}</tbody></table>{!rows.length&&<div className="empty">No transactions found.</div>}</div>}
function Customers(){const {data,error,reload}=useLoad("/api/customers");const [q,setQ]=useState(""),[form,setForm]=useState(false),[f,setF]=useState({customerCode:"",name:"",email:"",city:"",accountType:"Savings",age:25}),[msg,setMsg]=useState("");const rows=(data?.customers||[]).filter(c=>`${c.name} ${c.customerCode} ${c.city} ${c.email}`.toLowerCase().includes(q.toLowerCase()));async function add(e){e.preventDefault();try{await api("/api/customers",{method:"POST",body:JSON.stringify(f)});setForm(false);setF({customerCode:"",name:"",email:"",city:"",accountType:"Savings",age:25});reload();}catch(e){setMsg(e.message);}}return <><PageHead eyebrow="CUSTOMER INTELLIGENCE / 02" title="Customers" sub="Explore, manage and understand your customer portfolio." action={<Button onClick={()=>setForm(!form)}><Plus size={16}/> Add customer</Button>}/>{form&&<form className="card inline-form" onSubmit={add}><Field label="Customer code" value={f.customerCode} onChange={e=>setF({...f,customerCode:e.target.value})} required/><Field label="Full name" value={f.name} onChange={e=>setF({...f,name:e.target.value})} required/><Field label="Email" type="email" value={f.email} onChange={e=>setF({...f,email:e.target.value})}/><Field label="City" value={f.city} onChange={e=>setF({...f,city:e.target.value})}/><label className="field"><span>Account type</span><select value={f.accountType} onChange={e=>setF({...f,accountType:e.target.value})}><option>Savings</option><option>Current</option><option>Salary</option><option>Premium</option></select></label><Button type="submit">Save customer</Button>{msg&&<span className="error">{msg}</span>}</form>}<section className="card table-card"><div className="toolbar"><div className="search"><Search size={17}/><input placeholder="Search customers, code or city…" value={q} onChange={e=>setQ(e.target.value)}/></div><span className="muted">{rows.length} customers</span></div>{error?<Error msg={error}/>:<div className="table-wrap"><table><thead><tr><th>CUSTOMER</th><th>CUSTOMER ID</th><th>CITY</th><th>ACCOUNT</th><th>STATUS</th><th>TRANSACTIONS</th></tr></thead><tbody>{rows.map(c=><tr key={c.id}><td><b>{c.name}</b><small className="subcell">{c.email}</small></td><td className="mono">{c.customerCode}</td><td>{c.city||"—"}</td><td>{c.accountType||"—"}</td><td><span className={`status ${c.accountStatus.toLowerCase()}`}>{c.accountStatus}</span></td><td>{c._count.transactions}</td></tr>)}</tbody></table></div>}</section></>}
function Transactions(){const {data,error,reload}=useLoad("/api/transactions");const [q,setQ]=useState(""),[show,setShow]=useState(false),[f,setF]=useState({transactionRef:"",amount:"",type:"DEBIT",category:"Groceries",channel:"UPI",status:"COMPLETED",transactionAt:new Date().toISOString().slice(0,10)});const rows=(data?.transactions||[]).filter(t=>`${t.transactionRef} ${t.category} ${t.type}`.toLowerCase().includes(q.toLowerCase()));async function add(e){e.preventDefault();try{await api("/api/transactions",{method:"POST",body:JSON.stringify(f)});setShow(false);reload();}catch(e){alert(e.message)}}return <><PageHead eyebrow="PORTFOLIO ACTIVITY / 03" title="Transactions" sub="Review the movement of money across your customer base." action={<Button onClick={()=>setShow(!show)}><Plus size={16}/> Add transaction</Button>}/>{show&&<form className="card inline-form" onSubmit={add}><Field label="Reference" value={f.transactionRef} onChange={e=>setF({...f,transactionRef:e.target.value})} required/><Field label="Amount (₹)" type="number" min="1" value={f.amount} onChange={e=>setF({...f,amount:e.target.value})} required/><label className="field"><span>Type</span><select value={f.type} onChange={e=>setF({...f,type:e.target.value})}><option>DEBIT</option><option>CREDIT</option></select></label><Field label="Category" value={f.category} onChange={e=>setF({...f,category:e.target.value})}/><Field label="Date" type="date" value={f.transactionAt} onChange={e=>setF({...f,transactionAt:e.target.value})}/><Button type="submit">Save transaction</Button></form>}<section className="card table-card"><div className="toolbar"><div className="search"><Search size={17}/><input placeholder="Search transactions…" value={q} onChange={e=>setQ(e.target.value)}/></div><Button kind="secondary" onClick={async()=>{try{const token=localStorage.getItem("ledgerly_token");const res=await fetch(`${API_BASE_URL}/api/exports/transactions.csv`,{headers:token?{Authorization:`Bearer ${token}`}:{}});if(!res.ok)throw new Error(`Export failed (${res.status})`);const blob=await res.blob();const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="ledgerly-transactions.csv";document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);}catch(e){alert(e.message);}}}><Download size={15}/> Export CSV</Button></div>{error?<Error msg={error}/>:<TransactionTable rows={rows}/>}</section></>}
function Segments(){const {data,error}=useLoad("/api/analytics/segments");if(error)return <Error msg={error}/>;if(!data)return <div className="loading">Calculating customer segments…</div>;return <><PageHead eyebrow="BEHAVIORAL INTELLIGENCE / 04" title="Customer segments" sub="RFM scoring and recency-based risk indicators derived from transaction history."/><div className="segment-grid">{data.summary.map(s=><div className="card segment" key={s.name}><div className="segment-dot"/><strong>{s.value}</strong><span>{s.name}</span></div>)}</div><section className="card table-card"><div className="section-head"><div><h3>RFM customer analysis</h3><p className="muted">Recency, frequency and monetary value per customer</p></div><span className="tag">HEURISTIC MODEL</span></div><div className="table-wrap"><table><thead><tr><th>CUSTOMER</th><th>RECENCY</th><th>FREQUENCY</th><th>MONETARY</th><th>RFM SCORE</th><th>SEGMENT</th><th>CHURN RISK</th></tr></thead><tbody>{data.segments.map(c=><tr key={c.id}><td><b>{c.name}</b><small className="subcell">{c.customerCode}</small></td><td>{c.recency} days</td><td>{c.frequency}</td><td>{money(c.monetary)}</td><td><b>{c.rfmScore}/15</b></td><td>{c.segment}</td><td><span className={`status ${c.churnRisk.toLowerCase()}`}>{c.churnRisk}</span></td></tr>)}</tbody></table></div></section></>}
function Insights(){const {data,error}=useLoad("/api/analytics/insights");if(error)return <Error msg={error}/>;if(!data)return <div className="loading">Generating insights…</div>;return <><PageHead eyebrow="MODEL OUTPUT / 05" title="ML insights" sub="Interpretable signals from transaction behavior. Review flagged records before acting."/><div className="insight-grid">{data.insights.map((i,n)=><div className="card insight" key={i.title}><span className="tag">SIGNAL 0{n+1}</span><h3>{i.title}</h3><strong>{typeof i.value==="number"&&i.title!=="Anomaly candidates"?money(i.value):i.value}</strong><p>{i.detail}</p></div>)}</div><section className="card table-card"><div className="section-head"><div><h3>Anomaly review queue</h3><p className="muted">IQR-based high-value debit candidates. Not confirmed fraud.</p></div><span className="status warning">{data.anomalies.length} flagged</span></div><TransactionTable rows={data.anomalies}/></section></>}
function Imports(){const {data,error,reload}=useLoad("/api/imports");const [busy,setBusy]=useState(false);async function upload(e){const file=e.target.files?.[0];if(!file)return;setBusy(true);try{const csv=await file.text();const result=await api("/api/imports/csv",{method:"POST",body:JSON.stringify({filename:file.name,csv})});alert(`Imported ${result.batch.importedRows} rows. Rejected: ${result.batch.rejectedRows}`);reload();}catch(e){alert(e.message)}finally{setBusy(false);e.target.value="";}}return <><PageHead eyebrow="DATA PIPELINE / 06" title="Data imports" sub="Upload transaction CSV files, validate rows and track ETL outcomes." action={<label className="btn primary"><Upload size={16}/>{busy?"Importing…":"Upload CSV"}<input type="file" accept=".csv,text/csv" hidden onChange={upload} disabled={busy}/></label>}/><div className="card callout"><Upload/><div><b>CSV format</b><p className="muted">Required columns: transaction_ref, amount, type (CREDIT/DEBIT), date or transaction_at. Optional: customer_code, customer_name, category, channel, status, city, description.</p></div></div><section className="card table-card"><div className="section-head"><h3>Import history</h3><Button kind="secondary" onClick={reload}><RefreshCw size={15}/> Refresh</Button></div>{error?<Error msg={error}/>:<div className="table-wrap"><table><thead><tr><th>FILE</th><th>TOTAL ROWS</th><th>IMPORTED</th><th>REJECTED</th><th>STATUS</th><th>DATE</th></tr></thead><tbody>{(data?.imports||[]).map(i=><tr key={i.id}><td>{i.filename}</td><td>{i.totalRows}</td><td>{i.importedRows}</td><td>{i.rejectedRows}</td><td><span className={`status ${i.status.toLowerCase()}`}>{i.status}</span></td><td>{new Date(i.createdAt).toLocaleString()}</td></tr>)}</tbody></table>{!data?.imports?.length&&<div className="empty">No imports yet. Upload a CSV to begin.</div>}</div>}</section></>}
function Assistant(){
  const [q,setQ]=useState("");
  const [history,setHistory]=useState([]);
  const [busy,setBusy]=useState(false);
  const [model,setModel]=useState("");
  const [lastQuestion,setLastQuestion]=useState("");
  const bottomRef=React.useRef(null);
  const prompts=[
    {label:"Spending overview",detail:"Find my highest spending categories",icon:"↗",question:"Which categories have the highest debit spending? Include totals and useful observations."},
    {label:"Customer intelligence",detail:"Identify valuable customers",icon:"◎",question:"Who are my top 5 customers by completed debit amount? Summarize their activity."},
    {label:"Cash flow health",detail:"Review credits versus debits",icon:"⌁",question:"Summarize my workspace cash flow using completed transactions. Explain the net flow."},
    {label:"Risk signals",detail:"Explain unusual transactions",icon:"△",question:"Review the available anomaly indicators and explain what deserves human review. Do not label anything as fraud."}
  ];
  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth",block:"end"});},[history,busy]);
  async function ask(question=q){
    const prompt=String(question||"").trim();
    if(!prompt||busy)return;
    const priorHistory=history.filter(m=>!m.error).slice(-10).map(({role,text})=>({role,text}));
    setLastQuestion(prompt);
    setHistory(h=>[...h,{role:"user",text:prompt,id:Date.now()}]);
    setQ("");
    setBusy(true);
    try{
      const d=await api("/api/assistant",{method:"POST",body:JSON.stringify({message:prompt,history:priorHistory})});
      setModel(d.model||"");
      setHistory(h=>[...h,{role:"assistant",text:d.answer||"I couldn't generate a response. Please try again.",id:Date.now()+1,generatedAt:d.generatedAt}]);
    }catch(error){
      setHistory(h=>[...h,{role:"assistant",text:error.message||"The assistant could not complete that request.",id:Date.now()+1,error:true}]);
    }finally{setBusy(false);}
  }
  function submit(e){e.preventDefault();ask();}
  function reset(){if(busy)return;setHistory([]);setQ("");setLastQuestion("");}
  return <>
    <PageHead eyebrow="LEDGERLY INTELLIGENCE / 07" title="Your AI analyst." sub="Ask questions, explore customer behaviour and turn banking data into clear next steps." action={<button className="btn secondary ai-new-chat" onClick={reset} disabled={!history.length||busy}><Plus size={15}/> New chat</button>}/>
    <div className="ai-workspace">
      <section className="ai-conversation card">
        <div className="ai-conversation-head">
          <div className="ai-assistant-identity">
            <div className="ai-avatar"><BrainCircuit size={20}/><span/></div>
            <div><b>Ledgerly Intelligence</b><small><span className="ai-status-dot"/> Gemini-powered · Workspace-aware AI analyst</small></div>
          </div>
          <div className="ai-model-tag"><span/> {model||"AI ANALYST"}</div>
        </div>
        <div className="ai-thread" aria-live="polite">
          {!history.length&&<div className="ai-welcome">
            <div className="ai-welcome-icon"><BrainCircuit size={27}/></div>
            <div className="eyebrow">YOUR DATA. CLEARER DECISIONS.</div>
            <h2>What would you like to understand?</h2>
            <p>Ask about your customer portfolio, transaction activity or spending patterns. Ledgerly AI can query your workspace data before it answers.</p>
            <div className="ai-prompt-grid">{prompts.map(p=><button className="ai-prompt" key={p.label} onClick={()=>ask(p.question)} disabled={busy}><span className="ai-prompt-icon">{p.icon}</span><span><b>{p.label}</b><small>{p.detail}</small></span><span className="ai-prompt-arrow">↗</span></button>)}</div>
            <div className="ai-trust-note"><ShieldCheck size={15}/> Analytics tools are scoped to your signed-in workspace.</div>
          </div>}
          {history.map((m,i)=><article className={`ai-message ${m.role} ${m.error?"is-error":""}`} key={m.id||i}>
            <div className="ai-message-avatar">{m.role==="assistant"?<BrainCircuit size={15}/>:<UserRound size={15}/>}</div>
            <div className="ai-message-content"><div className="ai-message-meta"><b>{m.role==="assistant"?"Ledgerly AI":"You"}</b><span>{m.error?"Request failed":m.role==="assistant"?"ANALYSIS":"MESSAGE"}</span></div><div className="ai-message-text">{m.text}</div>{m.error&&i===history.length-1&&<button className="ai-retry" onClick={()=>ask(lastQuestion)} disabled={busy}><RefreshCw size={13}/> Try again</button>}</div>
          </article>)}
          {busy&&<article className="ai-message assistant"><div className="ai-message-avatar"><BrainCircuit size={15}/></div><div className="ai-message-content"><div className="ai-message-meta"><b>Ledgerly AI</b><span>WORKING</span></div><div className="ai-thinking"><i/><i/><i/><span>Checking workspace analytics…</span></div></div></article>}
          <div ref={bottomRef}/>
        </div>
        <form className="ai-composer" onSubmit={submit}>
          <textarea value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();ask();}}} placeholder="Ask Ledgerly about customers, transactions or trends…" rows={2} maxLength={1000} disabled={busy} aria-label="Message Ledgerly AI"/>
          <div className="ai-composer-footer"><span>Workspace data stays scoped to your account · Enter to send · Shift + Enter for a new line</span><div><small>{q.length}/1000</small><button className="ai-send" type="submit" disabled={busy||!q.trim()} aria-label="Send message"><Send size={17}/></button></div></div>
        </form>
      </section>
      <aside className="ai-side-panel">
        <section className="card ai-capabilities"><div className="eyebrow">BUILT FOR ANALYSIS</div><h3>More than a chatbot.</h3><p>Ledgerly AI can use live workspace analytics to ground answers in your records.</p><ul><li><ChartNoAxesCombined size={16}/> Spending and cash-flow analysis</li><li><Users size={16}/> Customer lookup and segmentation</li><li><Activity size={16}/> Transaction pattern review</li><li><ShieldCheck size={16}/> Privacy-scoped analytics tools</li></ul></section>
        <section className="card ai-guardrail"><ShieldCheck size={18}/><div><b>Human-reviewed insights</b><p>AI observations are decision support, not financial, credit or fraud determinations. Verify important findings before acting.</p></div></section>
      </aside>
    </div>
  </>;
}
function Profile({user,onUserUpdate}) {
  const [name,setName]=useState(user.name||"");
  const [phone,setPhone]=useState(user.phone||"");
  const [jobTitle,setJobTitle]=useState(user.jobTitle||"");
  const [company,setCompany]=useState(user.company||"");
  const [location,setLocation]=useState(user.location||"");
  const [bio,setBio]=useState(user.bio||"");
  const [avatarData,setAvatarData]=useState(user.avatarData||"");
  const [current,setCurrent]=useState(""),[next,setNext]=useState("");
  const [msg,setMsg]=useState(""),[mfa,setMfa]=useState(null),[code,setCode]=useState("");
  const [saving,setSaving]=useState(false);
  function choosePhoto(e) {
    const file=e.target.files?.[0]; if(!file)return;
    if(!["image/jpeg","image/png","image/webp"].includes(file.type)){setMsg("Choose a JPG, PNG or WebP image.");e.target.value="";return;}
    if(file.size>1024*1024){setMsg("Profile photo must be 1 MB or smaller.");e.target.value="";return;}
    const reader=new FileReader();
    reader.onload=()=>setAvatarData(String(reader.result||""));
    reader.onerror=()=>setMsg("Could not read this image. Try another file.");
    reader.readAsDataURL(file);
  }
  async function save(e) {
    e.preventDefault();setSaving(true);setMsg("");
    try {
      const d=await api("/api/auth/profile",{method:"PATCH",body:JSON.stringify({name,phone,jobTitle,company,location,bio,avatarData:avatarData||null})});
      onUserUpdate?.(d.user);setMsg("Profile updated successfully.");
    } catch(e){setMsg(e.message);} finally{setSaving(false);}
  }
  async function change(e){e.preventDefault();try{await api("/api/auth/change-password",{method:"POST",body:JSON.stringify({currentPassword:current,newPassword:next})});setCurrent("");setNext("");setMsg("Password updated.");}catch(e){setMsg(e.message)}}
  async function setup(){try{setMfa(await api("/api/auth/mfa/setup",{method:"POST"}));}catch(e){setMsg(e.message)}}
  async function enable(){try{await api("/api/auth/mfa/enable",{method:"POST",body:JSON.stringify({code})});setMfa(null);setMsg("MFA enabled. Sign out and sign in with your authenticator code.");}catch(e){setMsg(e.message)}}
  async function disable(){try{await api("/api/auth/mfa/disable",{method:"POST",body:JSON.stringify({code})});setCode("");setMsg("MFA disabled.");}catch(e){setMsg(e.message)}}
  return <><PageHead eyebrow="ACCOUNT / 08" title="My profile" sub="Manage your personal details, profile photo and account security."/>
    <div className="profile-grid">
      <section className="card profile-card">
        <div className="profile-hero">
          <div className="profile-avatar-wrap">
            {avatarData?<img className="avatar big avatar-photo" src={avatarData} alt="Profile"/>:<div className="avatar big">{name?.[0]?.toUpperCase()}</div>}
            <input id="profile-photo-upload" className="profile-photo-input" type="file" accept="image/png,image/jpeg,image/webp" onChange={choosePhoto}/>
            <label className="profile-photo-edit" htmlFor="profile-photo-upload" title="Change profile photo" aria-label="Change profile photo"><Pencil size={14}/></label>
          </div>
          <div><h3>{name||user.name}</h3><p className="muted">{user.email}</p><span className="status active">{user.role}</span></div>
        </div>
        <form onSubmit={save} className="profile-form">
          <Field label="Full name" value={name} onChange={e=>setName(e.target.value)} required/>
          <Field label="Email address" value={user.email} disabled/>
          <Field label="Phone" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91…"/>
          <Field label="Job title" value={jobTitle} onChange={e=>setJobTitle(e.target.value)} placeholder="e.g. Data Analyst"/>
          <Field label="Company / organisation" value={company} onChange={e=>setCompany(e.target.value)} placeholder="Company name"/>
          <Field label="Location" value={location} onChange={e=>setLocation(e.target.value)} placeholder="City, Country"/>
          <label className="field"><span>About</span><textarea rows="4" maxLength="500" value={bio} onChange={e=>setBio(e.target.value)} placeholder="A short introduction about yourself…"/></label>
          <Button type="submit" disabled={saving}>{saving?"Saving…":"Save profile"}</Button>
        </form>
      </section>
      <div className="profile-stack">
        <section className="card profile-card"><div className="section-head"><div><h3>Password & security</h3><p className="muted">Update your account credentials.</p></div><LockKeyhole/></div><form onSubmit={change} className="profile-form"><Field label="Current password" type="password" value={current} onChange={e=>setCurrent(e.target.value)} required/><Field label="New password" type="password" value={next} onChange={e=>setNext(e.target.value)} minLength={8} required/><Button type="submit" kind="secondary">Change password</Button></form></section>
        <section className="card profile-card"><div className="section-head"><div><h3>Multi-factor authentication</h3><p className="muted">Add an authenticator app for another layer of security.</p></div><ShieldCheck/></div>{user.mfaEnabled?<><span className="status active">MFA ENABLED</span><Field label="Authenticator code to disable" value={code} onChange={e=>setCode(e.target.value)}/><Button kind="secondary" onClick={disable}>Disable MFA</Button></>:mfa?<><img className="qr" src={mfa.qrDataUrl}/><p className="muted">Scan this QR with an authenticator app. Manual key: <code>{mfa.secret}</code></p><Field label="6-digit verification code" value={code} onChange={e=>setCode(e.target.value)}/><Button onClick={enable}>Verify and enable MFA</Button></>:<Button onClick={setup}>Set up MFA</Button>}</section>
      </div>
    </div>{msg&&<div className="toast">{msg}</div>}
  </>;
}
export default App;
