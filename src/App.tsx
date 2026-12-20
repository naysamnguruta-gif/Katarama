import { useMemo, useState } from "react";
import {
  LayoutDashboard, Route, Users, Ticket, Package, Volume2, Clock3, MapPinned,
  MessageSquare, AlertTriangle, ChartNoAxesCombined, Settings, Bell, Wifi,
  Search, Plus, ArrowRight, MapPin, Armchair, CircleDollarSign, Coffee,
  Droplets, BusFront, ChevronDown, X, Check, Phone, UserRound, CalendarDays,
  CreditCard, Navigation, Play, ShieldAlert, Menu, ClipboardList, Luggage,
  Headphones, Smartphone, BadgeCheck
} from "lucide-react";

type Page = "Dashboard" | "Safari Yangu" | "Abiria" | "Tiketi Mpya" | "Mizigo" | "Matangazo (Sauti)" | "Ratiba ya Huduma" | "GPS Tracking" | "Mawasiliano" | "Matukio / Dharura" | "Ripoti" | "Mipangilio";
const nav: {label: Page; icon: any}[] = [
  {label:"Dashboard",icon:LayoutDashboard},{label:"Safari Yangu",icon:Route},{label:"Abiria",icon:Users},
  {label:"Tiketi Mpya",icon:Ticket},{label:"Mizigo",icon:Package},{label:"Matangazo (Sauti)",icon:Volume2},
  {label:"Ratiba ya Huduma",icon:Clock3},{label:"GPS Tracking",icon:MapPinned},{label:"Mawasiliano",icon:MessageSquare},
  {label:"Matukio / Dharura",icon:AlertTriangle},{label:"Ripoti",icon:ChartNoAxesCombined},{label:"Mipangilio",icon:Settings}
];
const initialPassengers = [
  {seat:1,name:"Bakari Juma",phone:"0722980666",from:"Dar es Salaam",to:"Bukoba",status:"Amepanda"},
  {seat:2,name:"Rehema Said",phone:"0745123456",from:"Morogoro",to:"Bukoba",status:"Amepanda"},
  {seat:3,name:"Juma Omari",phone:"0756543210",from:"Dodoma",to:"Mwanza",status:"Anasubiri"},
  {seat:4,name:"Asha Mohamed",phone:"0788122334",from:"Shinyanga",to:"Bukoba",status:"Amepanda"}
];
const stops = ["Dar es Salaam","Morogoro","Dodoma","Shinyanga","Mwanza","Bukoba"];
const money = (n:number) => "TZS " + n.toLocaleString("en-US");

function App() {
  const [page,setPage] = useState<Page>("Dashboard");
  const [mobileNav,setMobileNav] = useState(false);
  const [passengers,setPassengers] = useState(initialPassengers);
  const [seat,setSeat] = useState(14);
  const [from,setFrom] = useState("Morogoro");
  const [to,setTo] = useState("Bukoba");
  const [price,setPrice] = useState("45000");
  const [discount,setDiscount] = useState("0");
  const [name,setName] = useState("");
  const [surname,setSurname] = useState("");
  const [phone,setPhone] = useState("");
  const [notice,setNotice] = useState("");
  const [soundOn,setSoundOn] = useState(true);
  const [showBooking,setShowBooking] = useState(true);
  const total = Math.max(0, Number(price||0)-Number(discount||0));
  const soldSeats = useMemo(()=>new Set(passengers.map(p=>p.seat)),[passengers]);
  const flash = (s:string) => {setNotice(s); window.setTimeout(()=>setNotice(""),3000);};

  function addTicket() {
    if (!name.trim() || !surname.trim() || !phone.trim() || !price || Number(price)<0) {
      flash("Jaza jina, simu na bei sahihi kabla ya kuendelea."); return;
    }
    if (soldSeats.has(seat)) {flash("Siti hii tayari imechukuliwa.");return;}
    setPassengers([...passengers,{seat,name:`${name} ${surname}`,phone,from,to,status:"Tiketi mpya"}]);
    flash(`Tiketi ya ${name} imeongezwa. Jumla ${money(total)}.`);
    setName("");setSurname("");setPhone("");setPrice("0");setDiscount("0");
    setPage("Abiria");
  }

  const Sidebar = () => <aside className={`sidebar ${mobileNav?"show":""}`}>
    <div className="brand"><div className="brand-mark"><BusFront size={25}/></div><div><b>KATARAMA <span>LUXURY</span></b><small>BUS MANAGEMENT</small></div><button className="close-nav" onClick={()=>setMobileNav(false)}><X/></button></div>
    <div className="profile"><div className="avatar">IL</div><div><b>Imani Piniel Laizer</b><small>Kondakta · <i className="online-dot"/> Online</small></div></div>
    <div className="nav-caption">MENYU KUU</div>
    <nav>{nav.map(item=>{const Icon=item.icon;return <button key={item.label} className={`nav-item ${page===item.label?"active":""}`} onClick={()=>{setPage(item.label);setMobileNav(false);}}><Icon size={18}/><span>{item.label}</span>{item.label==="Tiketi Mpya"&&<span className="nav-plus">+</span>}</button>})}</nav>
    <div className="sidebar-bottom"><div className="sms-tag"><Smartphone size={16}/><div><small>SMS SENDER ID</small><b>KATARAMA</b></div></div><div className="bus-tag"><span className="online-dot"/> T587EHC · SEMI LUXURY (AC)</div></div>
  </aside>;

  const Header = () => <header className="topbar"><button className="menu-btn" onClick={()=>setMobileNav(!mobileNav)}><Menu/></button><div className="crumb"><b>{page}</b><span>/ Katarama Luxury</span></div><div className="top-actions"><span className="connection"><Wifi size={16}/> Online</span><button className="sound-toggle" onClick={()=>setSoundOn(!soundOn)}><Volume2 size={17}/> Sauti: <b>{soundOn?"ON":"OFF"}</b></button><button className="bell" onClick={()=>flash("Hakuna taarifa mpya za dharura.")}><Bell size={19}/><em>3</em></button><div className="user-chip"><div className="avatar small">IL</div><span><b>Imani P. Laizer</b><small>Kondakta</small></span><ChevronDown size={15}/></div></div></header>;

  const TicketForm = () => <div className="panel ticket-panel">
    <div className="panel-head"><div><h3><Ticket size={18}/> Tiketi Mpya</h3><p>Jaza safari na taarifa za abiria</p></div><span className="step-pill">Hatua 1 / 3</span></div>
    <div className="form-grid">
      <label>Kituo cha kupanda<select value={from} onChange={e=>setFrom(e.target.value)}>{stops.map(s=><option key={s}>{s}</option>)}</select></label>
      <label>Kituo cha kushuka<select value={to} onChange={e=>setTo(e.target.value)}>{stops.filter(s=>s!==from).map(s=><option key={s}>{s}</option>)}</select></label>
    </div>
    <div className="seat-title"><b><Armchair size={17}/> Chagua siti</b><small>Basi: T587EHC</small></div>
    <div className="seat-grid">{Array.from({length:24},(_,i)=>i+1).map(n=><button key={n} disabled={soldSeats.has(n)} onClick={()=>setSeat(n)} className={`seat ${soldSeats.has(n)?"taken":seat===n?"selected":"free"}`}>{n}</button>)}</div>
    <div className="legend"><span><i className="free-dot"/> Inapatikana</span><span><i className="taken-dot"/> Imechukuliwa</span><span><i className="selected-dot"/> Umechagua</span></div>
    <div className="divider"/>
    <h4 className="subheading">Taarifa za abiria</h4>
    <div className="form-grid">
      <label>Jina la kwanza<input value={name} onChange={e=>setName(e.target.value)} placeholder="Jina la kwanza"/></label>
      <label>Jina la mwisho<input value={surname} onChange={e=>setSurname(e.target.value)} placeholder="Jina la mwisho"/></label>
      <label className="full">Namba ya simu<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+255 7XX XXX XXX"/></label>
    </div>
    <div className="divider"/>
    <div className="form-grid">
      <label>Nauli ya tiketi (TZS)<input type="number" min="0" value={price} onChange={e=>setPrice(e.target.value)} placeholder="Ingiza bei"/></label>
      <label>Punguzo (TZS)<input type="number" min="0" value={discount} onChange={e=>setDiscount(e.target.value)} placeholder="0"/></label>
    </div>
    <div className="price-total"><span>Jumla ya kulipa</span><b>{money(total)}</b></div>
    <div className="form-actions"><button className="btn-outline" onClick={()=>{setName("");setSurname("");setPhone("");}}>Futa</button><button className="btn-primary" onClick={addTicket}>Hifadhi tiketi <ArrowRight size={17}/></button></div>
    <p className="micro-note"><ShieldAlert size={14}/> Bei inaingizwa na kondakta kulingana na utaratibu wa kampuni. Hakuna nauli ya kudumu iliyowekwa hapa.</p>
  </div>;

  const Dashboard = () => <><section className="trip-banner"><div><small>SAFARI INAYOENDELEA</small><h2>Dar es Salaam <ArrowRight size={22}/> Bukoba</h2><p><MapPin size={14}/> Kupitia Morogoro, Dodoma, Shinyanga na Mwanza</p></div><div className="trip-meta"><span><small>TAREHE</small><b>23-12-2026</b></span><span><small>MUDA</small><b>11:00</b></span><span><small>BASI NA.</small><b>T587EHC</b></span></div></section>
    <section className="stats-grid">{[{label:"Abiria wote",value:`${passengers.length+42} / 53`,sub:"Walio / uwezo",icon:Users},{label:"Viti vilivyobaki",value:"7",sub:"Viti huru",icon:Armchair},{label:"Wanaoshuka ifuatayo",value:"8",sub:"Kituo: Morogoro",icon:MapPin},{label:"Muda uliobaki",value:"02:45",sub:"Saa: Dakika",icon:Clock3},{label:"Umbali uliobaki",value:"245 km",sub:"Hadi Bukoba",icon:Navigation}].map((s,i)=>{const Icon=s.icon;return <div className="stat-card" key={i}><div className="stat-icon"><Icon size={22}/></div><div><small>{s.label}</small><b>{s.value}</b><span>{s.sub}</span></div></div>})}</section>
    <section className="quick-grid">{[{label:"Tiketi mpya",icon:Ticket,page:"Tiketi Mpya" as Page},{label:"Abiria wote",icon:Users,page:"Abiria" as Page},{label:"Wanaoshuka",icon:Bell,page:"Abiria" as Page},{label:"Matangazo (Sauti)",icon:Volume2,page:"Matangazo (Sauti)" as Page},{label:"Ratiba ya huduma",icon:Coffee,page:"Ratiba ya Huduma" as Page},{label:"Mizigo",icon:Luggage,page:"Mizigo" as Page},{label:"Dharura",icon:ShieldAlert,page:"Matukio / Dharura" as Page}].map((q,i)=>{const Icon=q.icon;return <button key={i} className={`quick-card ${i===6?"danger-quick":""}`} onClick={()=>setPage(q.page)}><Icon size={21}/><b>{q.label}</b></button>})}</section>
    <section className="content-grid">
      <div className="panel"><div className="panel-head"><div><h3><Route size={18}/> Vituo vya safari</h3><p>Njia iliyosajiliwa kabla ya safari</p></div><button className="text-btn" onClick={()=>setPage("Safari Yangu")}>Angalia vyote</button></div><div className="stop-list">{stops.map((s,i)=><div className={`stop ${i===1?"current":""}`} key={s}><div className="stop-number">{i+1}</div><div><b>{s}</b><small>{["Magufuli Stand","Milimani City","Mtumba Stand","Kambarage Stand","Nyakato Stand","Bukoba Stand"][i]}</small></div><time>{["11:00","14:30","17:45","21:15","02:30","07:00+1"][i]}</time>{i===0?<Check className="stop-check" size={17}/>:null}</div>)}</div></div>
      <div className="panel"><div className="panel-head"><div><h3><Bell size={18}/> Taarifa za haraka</h3><p>Matukio yanayohitaji uangalizi</p></div><span className="live-pill">LIVE</span></div><div className="alert-list"><div className="alert-row green"><MapPin/><div><b>Inakaribia: Morogoro</b><small>Abiria 8 wanashuka · km 2.3</small></div><time>00:52</time></div><div className="alert-row blue"><Users/><div><b>Abiria 3 wanatarajia kupanda</b><small>Kituo: Morogoro</small></div><time>00:52</time></div><div className="alert-row orange"><Coffee/><div><b>Mapumziko: Mikumi View</b><small>Baada ya saa 01:30</small></div><time>00:50</time></div><div className="alert-row purple"><Droplets/><div><b>Ratiba ya maji na soda</b><small>Baada ya dakika 45</small></div><time>00:50</time></div></div></div>
      <div className="panel map-panel"><div className="panel-head"><div><h3><MapPinned size={18}/> Ufuatiliaji wa safari</h3><p>Muonekano wa mfano wa njia</p></div><span className="live-pill">LIVE</span></div><div className="map-visual"><div className="map-road road-a"/><div className="map-road road-b"/><div className="map-point p1">Dar</div><div className="map-point p2">Morogoro</div><div className="map-point p3">Dodoma</div><div className="map-point p4">Bukoba</div><div className="bus-pin"><BusFront size={18}/></div></div><div className="map-footer"><b>Sasa: Morogoro</b><span>2.3 km hadi kituo</span></div></div>
    </section>
    <section className="bottom-grid"><div className="panel"><div className="panel-head"><div><h3><Users size={18}/> Abiria waliopo</h3><p>Muhtasari wa abiria wa safari hii</p></div><button className="text-btn" onClick={()=>setPage("Abiria")}>Tazama wote</button></div><PassengerTable rows={passengers.slice(0,4)}/></div><div className="panel"><div className="panel-head"><div><h3><Coffee size={18}/> Ratiba ya huduma</h3><p>Huduma zinazofuata</p></div><button className="text-btn" onClick={()=>setPage("Ratiba ya Huduma")}>Hariri ratiba</button></div><div className="service-list"><div><Droplets/><span><b>Kugawa maji</b><small>11:45 · Inapangwa</small></span></div><div><Coffee/><span><b>Kugawa soda</b><small>13:30 · Inapangwa</small></span></div><div><MapPin/><span><b>Mapumziko Mikumi View</b><small>14:30 · Inajaa</small></span></div></div></div></section></>;

  function PassengerTable({rows}:{rows:typeof initialPassengers}) { return <div className="table-wrap"><table><thead><tr><th>Siti</th><th>Abiria</th><th>Simu</th><th>Kushuka</th><th>Hali</th></tr></thead><tbody>{rows.map(p=><tr key={p.seat}><td>#{p.seat}</td><td><b>{p.name}</b></td><td>{p.phone}</td><td>{p.to}</td><td><span className={`status ${p.status==="Amepanda"?"ok":"wait"}`}>{p.status}</span></td></tr>)}</tbody></table></div>}

  const GenericPage = () => {
    const descriptions:Record<Page,string> = {
      "Safari Yangu":"Vituo, ratiba na taarifa za safari inayoendelea.","Abiria":"Orodha ya abiria, vituo vyao vya kushuka na hali ya kupanda.",
      "Tiketi Mpya":"Kata tiketi mpya kwa kuchagua vituo, siti na kuweka bei mwenyewe.","Mizigo":"Sajili mizigo, mpokeaji na kituo cha kushukia.",
      "Matangazo (Sauti)":"Chagua matangazo yaliyorekodiwa na kuyacheza bila kutengeneza sauti mpya.",
      "Ratiba ya Huduma":"Panga muda wa maji, soda, chakula na mapumziko.","GPS Tracking":"Fuatilia basi na vituo vya safari. Ramani halisi itaunganishwa baadaye.",
      "Mawasiliano":"Taarifa za SMS na ujumbe kwa abiria na kampuni.","Matukio / Dharura":"Ripoti dharura na matukio ya safari.",
      "Ripoti":"Muhtasari wa tiketi, mapato na safari.","Mipangilio":"Mipangilio ya basi, akaunti na integrations."
    };
    return <div className="page-content"><div className="page-title"><div><h2>{page}</h2><p>{descriptions[page]}</p></div>{page==="Tiketi Mpya"&&<button className="btn-primary" onClick={()=>setShowBooking(!showBooking)}><Plus size={17}/> Tiketi mpya</button>}</div>
      {page==="Tiketi Mpya" ? (showBooking?<TicketForm/>:<div className="empty-panel">Fungua fomu ya tiketi mpya.</div>) :
      page==="Abiria" ? <div className="panel"><div className="panel-head"><div><h3>Abiria wa safari hii</h3><p>{passengers.length} wameorodheshwa kwenye prototype</p></div><button className="btn-primary" onClick={()=>setPage("Tiketi Mpya")}><Plus size={16}/> Sajili abiria</button></div><PassengerTable rows={passengers}/></div> :
      page==="Matangazo (Sauti)" ? <div className="panel"><div className="panel-head"><div><h3>Maktaba ya sauti zilizorekodiwa</h3><p>Sauti zitahifadhiwa kwenye kifaa cha basi ili zipatikane hata bila internet.</p></div><span className="live-pill">OFFLINE READY · DEMO</span></div>{["Karibuni kwenye safari yetu","Tunakaribia kituo","Abiria wanaoshuka wajitayarishe","Muda wa mapumziko","Kugawa maji na soda","Asanteni kwa kusafiri nasi"].map((s,i)=><div className="audio-row" key={s}><button className="play-btn" onClick={()=>flash(`Demo: ${s}`)}><Play size={15} fill="currentColor"/></button><div><b>{s}</b><small>AUD00{i+1} · Sauti iliyorekodiwa</small></div><span className="audio-duration">00:{["12","08","10","15","07","09"][i]}</span></div>)}</div> :
      page==="Ratiba ya Huduma" ? <div className="panel"><div className="panel-head"><div><h3>Ratiba ya huduma</h3><p>Ratiba ya mfano kwa safari hii</p></div><button className="btn-primary" onClick={()=>flash("Fomu ya kuongeza ratiba itaongezwa kwenye hatua inayofuata.")}><Plus size={16}/> Ongeza huduma</button></div>{[{t:"11:45",n:"Kugawa maji",d:"Abiria wote"},{t:"13:30",n:"Kugawa soda",d:"Abiria wote"},{t:"14:30",n:"Mapumziko Mikumi View",d:"Dakika 20"}].map(x=><div className="audio-row" key={x.t}><Clock3/><div><b>{x.n}</b><small>{x.d}</small></div><strong>{x.t}</strong></div>)}</div> :
      page==="Mizigo" ? <div className="panel"><div className="panel-head"><div><h3>Usimamizi wa mizigo</h3><p>Sajili mzigo na mpokeaji wake.</p></div><button className="btn-primary" onClick={()=>flash("Fomu ya kusajili mzigo itaongezwa kwenye hatua inayofuata.")}><Plus size={16}/> Sajili mzigo</button></div><div className="empty-panel"><Luggage size={30}/> Mizigo 5 imesajiliwa kwenye safari hii (demo).</div></div> :
      page==="Matukio / Dharura" ? <div className="panel emergency-panel"><ShieldAlert size={34}/><h3>Kitufe cha dharura</h3><p>Hiki ni kiolesura cha demo. Kwenye mfumo halisi, kitapeleka tukio kwa wahusika waliowekwa na kampuni.</p><button className="btn-danger" onClick={()=>flash("Demo tu: hakuna taarifa ya dharura iliyotumwa.")}>TUMA TAARIFA YA DHARURA</button></div> :
      <div className="panel placeholder-panel"><div className="placeholder-icon"><ClipboardList size={30}/></div><h3>{page}</h3><p>Muundo wa ukurasa umeandaliwa. Vipengele vya kina na data halisi vitaunganishwa hatua inayofuata.</p><div className="integration-chips"><span><BadgeCheck size={14}/> Frontend prototype</span><span><Smartphone size={14}/> Responsive</span><span><Wifi size={14}/> Offline-ready design</span></div></div>}
    </div>;
  };

  return <div className="app-shell"><Sidebar/><main className="main-area"><Header/><div className="main-content">{page==="Dashboard"?<Dashboard/>:<GenericPage/>}<footer>© 2026 KATARAMA LUXURY BUS · Bus Management System <span>Frontend prototype · Supabase & eHUB SMS: pending integration</span></footer></div></main>{mobileNav&&<div className="nav-backdrop" onClick={()=>setMobileNav(false)} />}{notice&&<div className="toast"><Check size={17}/>{notice}</div>}</div>;
}
export default App;