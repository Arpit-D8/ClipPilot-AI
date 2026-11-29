"use client";

import { useRef, useState } from "react";
import { Activity, ArrowDownToLine, ArrowUpRight, Bell, Check, ChevronDown, CircleHelp, Clapperboard, Clock3, FileVideo, Film, FolderOpen, Gauge, LayoutDashboard, Link2, LoaderCircle, Plus, Scissors, Settings2, ShieldCheck, Sparkles, UploadCloud, Video, WandSparkles, X } from "lucide-react";

type Job = { id: string; name: string; size: number; status: "uploaded" | "queued"; createdAt: string };

const nav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Create clips", icon: Scissors },
  { label: "My clips", icon: Film },
  { label: "Channel monitor", icon: Activity },
];
const formatSize = (n: number) => n < 1024 * 1024 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`;

export default function Home() {
  const picker = useRef<HTMLInputElement>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState("");
  const [active, setActive] = useState("Overview");

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true); setNotice("");
    try {
      for (const file of Array.from(files)) {
        const data = new FormData(); data.append("video", file);
        const response = await fetch("/api/uploads", { method: "POST", body: data });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Upload failed");
        setJobs(old => [result.job, ...old]);
      }
      setNotice("Upload complete. Your source file is ready for the clipping pipeline.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Upload failed");
    } finally { setUploading(false); if (picker.current) picker.current.value = ""; }
  }

  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Scissors size={20}/></div><span>ClipPilot<span className="brand-ai"> AI</span></span></div>
      <div className="workspace"><div className="avatar">A</div><div><b>My workspace</b><small>Free plan · Local preview</small></div><ChevronDown size={15}/></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{nav.map(item => <button key={item.label} className={active === item.label ? "nav-item active" : "nav-item"} onClick={() => setActive(item.label)}><item.icon size={17}/>{item.label}{item.label === "Channel monitor" && <span className="soon">Soon</span>}</button>)}</nav>
      <div className="nav-label second">PREFERENCES</div>
      <button className="nav-item" onClick={() => setActive("Settings")}><Settings2 size={17}/>Settings</button>
      <div className="sidebar-bottom"><div className="plan-card"><div className="plan-icon"><Gauge size={17}/></div><b>Starter workspace</b><p>Local development mode. Connect services as they become available.</p><div className="plan-meter"><i/></div><small>0 / 10 monthly clips used</small></div><button className="help"><CircleHelp size={16}/> Help center <ArrowUpRight size={14}/></button><div className="profile"><div className="avatar">A</div><div><b>Arpit</b><small>Project owner</small></div><Settings2 size={16}/></div></div>
    </aside>
    <section className="content">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> {active}</div><div className="top-actions"><button className="icon-btn" aria-label="Notifications"><Bell size={17}/></button><div className="top-avatar">A</div></div></header>
      <div className="page-wrap">
        <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> YOUR CREATOR WORKSPACE</div><h1>Make every video <span>work harder.</span></h1><p className="subtitle">Turn your long-form content into scroll-stopping shorts.</p></div><div className="date-chip"><Clock3 size={15}/> Workspace preview</div></div>
        <div className="hero-grid">
          <div className="hero-card"><div className="hero-glow"/><div className="hero-content"><div className="pill"><Sparkles size={13}/> AI-POWERED CLIPPING</div><h2>One video in.<br/><em>More stories out.</em></h2><p>Upload a video you own or are authorized to use. ClipPilot's pipeline will help transform it into short-form content.</p><button className="primary-btn" onClick={() => picker.current?.click()} disabled={uploading}>{uploading ? <LoaderCircle className="spin" size={17}/> : <Plus size={17}/>} {uploading ? "Uploading…" : "Upload a video"} <ArrowUpRight size={16}/></button><div className="trust"><ShieldCheck size={14}/> Your content. Your rights. Your channel.</div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="video-tile"><Video size={30}/><span>16:9</span></div><div className="mini-tile"><Scissors size={17}/></div><div className="spark s1">✦</div><div className="spark s2">✧</div><div className="wave"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div></div>
          <div className="stats-column"><div className="stat-card"><div className="stat-icon purple"><FileVideo size={18}/></div><span>Sources uploaded</span><strong>{jobs.length.toString().padStart(2,"0")}</strong><small>In this session</small></div><div className="stat-card"><div className="stat-icon green"><Clapperboard size={18}/></div><span>Clips generated</span><strong>00</strong><small>Rendering pipeline coming next</small></div><div className="stat-card"><div className="stat-icon amber"><Activity size={18}/></div><span>Automation status</span><strong className="status-text">Not connected</strong><small>Channel monitoring is planned</small></div></div>
        </div>
        <div className="section-heading"><div><h3>Start creating</h3><p>Choose how you want to bring content into ClipPilot.</p></div><span className="section-tag">STEP 01 / 03</span></div>
        <div className="action-grid">
          <button className="action-card" onClick={() => picker.current?.click()}><div className="action-icon"><UploadCloud size={20}/></div><div><b>Upload a video</b><p>Use a local video file you own or have permission to edit.</p><span>MP4 · MOV · WEBM <ArrowUpRight size={13}/></span></div></button>
          <div className="action-card disabled"><div className="action-icon link"><Link2 size={20}/></div><div><b>Connect a channel</b><p>Monitor new uploads from channels you control.</p><span>YOUTUBE OAUTH <small>COMING SOON</small></span></div></div>
          <div className="action-card disabled"><div className="action-icon wand"><WandSparkles size={20}/></div><div><b>Generate clips</b><p>Find highlights, add captions, and format for Shorts.</p><span>AI PIPELINE <small>COMING SOON</small></span></div></div>
        </div>
        <div className="section-heading recent-heading"><div><h3>Recent sources</h3><p>Your uploaded source videos will appear here.</p></div><button className="text-btn" onClick={() => setActive("My clips")}>View library <ArrowUpRight size={14}/></button></div>
        {jobs.length === 0 ? <div className="empty-state"><div className="empty-icon"><FolderOpen size={23}/></div><b>No videos yet</b><p>Upload your first authorized video to get started.</p><button className="outline-btn" onClick={() => picker.current?.click()}><Plus size={15}/> Add first video</button></div> : <div className="jobs-list">{jobs.map(job => <div className="job-row" key={job.id}><div className="job-file"><FileVideo size={18}/></div><div className="job-info"><b>{job.name}</b><small>{formatSize(job.size)} · {new Date(job.createdAt).toLocaleString()}</small></div><span className="job-status"><Check size={13}/> Uploaded</span></div>)}</div>}
        <div className="footnote"><ShieldCheck size={14}/> ClipPilot only processes media you own, have licensed, or are otherwise authorized to use.</div>
      </div>
    </section>
    <input ref={picker} type="file" accept="video/mp4,video/quicktime,video/webm,video/x-matroska" multiple hidden onChange={e => upload(e.target.files)}/>
    {notice && <div className="toast" role="status"><span>{notice}</span><button onClick={() => setNotice("")}><X size={15}/></button></div>}
  </main>;
}
