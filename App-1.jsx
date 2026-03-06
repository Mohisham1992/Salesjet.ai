import { useState, useEffect } from 'react'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine, Legend
} from 'recharts'

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────
const revenueData = [
  { d: 'Jan 1',  rev: 1820, target: 2100, rpv: 4.2 },
  { d: 'Jan 2',  rev: 2340, target: 2100, rpv: 5.4 },
  { d: 'Jan 3',  rev: 1680, target: 2100, rpv: 3.9 },
  { d: 'Jan 4',  rev: 2600, target: 2100, rpv: 6.0 },
  { d: 'Jan 5',  rev: 2200, target: 2100, rpv: 5.1 },
  { d: 'Jan 6',  rev: 2950, target: 2100, rpv: 6.8 },
  { d: 'Jan 7',  rev: 3120, target: 2100, rpv: 7.2 },
  { d: 'Jan 8',  rev: 1940, target: 2100, rpv: 4.5 },
  { d: 'Jan 9',  rev: 2400, target: 2100, rpv: 5.6 },
  { d: 'Jan 10', rev: 2700, target: 2100, rpv: 6.3 },
  { d: 'Jan 11', rev: 2180, target: 2100, rpv: 5.0 },
  { d: 'Jan 12', rev: 3010, target: 2100, rpv: 7.0 },
  { d: 'Jan 13', rev: 3280, target: 2100, rpv: 7.6 },
  { d: 'Jan 14', rev: 2840, target: 2100, rpv: 6.6 },
]

const kpiWeekly = [
  { w: 'Wk 1', cr: 62, atv: 41, upt: 3.1, rpv: 28 },
  { w: 'Wk 2', cr: 65, atv: 44, upt: 3.4, rpv: 31 },
  { w: 'Wk 3', cr: 61, atv: 42, upt: 3.2, rpv: 29 },
  { w: 'Wk 4', cr: 68, atv: 47, upt: 3.7, rpv: 34 },
  { w: 'Wk 5', cr: 71, atv: 51, upt: 4.0, rpv: 38 },
  { w: 'Wk 6', cr: 69, atv: 49, upt: 3.9, rpv: 36 },
  { w: 'Wk 7', cr: 74, atv: 54, upt: 4.2, rpv: 41 },
  { w: 'Wk 8', cr: 73, atv: 52, upt: 4.1, rpv: 39 },
]

const trafficHours = [
  { h: '8am', v: 42 }, { h: '9am', v: 118 }, { h: '10am', v: 204 },
  { h: '11am', v: 276 }, { h: '12pm', v: 318 }, { h: '1pm', v: 294 },
  { h: '2pm', v: 178 }, { h: '3pm', v: 148 }, { h: '4pm', v: 196 },
  { h: '5pm', v: 334 }, { h: '6pm', v: 382 }, { h: '7pm', v: 264 },
  { h: '8pm', v: 128 },
]

const customers = [
  { name: 'Ahmed Al-Rashid',   avatar: 'AA', segment: 'VIP',     spend: 3420, visits: 28, atv: 122, rpv: 8.4, last: '2 days ago',   phone: '+971 50 123 4567' },
  { name: 'Sara Mohammed',     avatar: 'SM', segment: 'VIP',     spend: 2890, visits: 22, atv: 131, rpv: 9.1, last: 'Yesterday',     phone: '+971 55 234 5678' },
  { name: 'James Okafor',      avatar: 'JO', segment: 'Regular', spend: 1240, visits: 14, atv: 89,  rpv: 5.2, last: '4 days ago',    phone: '+971 58 345 6789' },
  { name: 'Fatima Hassan',     avatar: 'FH', segment: 'At Risk', spend: 890,  visits: 8,  atv: 111, rpv: 3.1, last: '18 days ago',   phone: '+971 52 456 7890' },
  { name: 'Li Wei',            avatar: 'LW', segment: 'Regular', spend: 1560, visits: 18, atv: 87,  rpv: 4.8, last: '1 day ago',     phone: '+971 56 567 8901' },
  { name: 'Maria Santos',      avatar: 'MS', segment: 'New',     spend: 340,  visits: 3,  atv: 113, rpv: 6.2, last: 'Today',         phone: '+971 50 678 9012' },
  { name: 'Khalid Al-Mansoori',avatar: 'KM', segment: 'Dormant', spend: 2100, visits: 12, atv: 175, rpv: 2.8, last: '32 days ago',   phone: '+971 55 789 0123' },
  { name: 'Priya Sharma',      avatar: 'PS', segment: 'VIP',     spend: 4100, visits: 35, atv: 117, rpv: 9.8, last: 'Today',         phone: '+971 58 890 1234' },
]

const campaigns = [
  { type: 'Flash Deal',  platform: 'WhatsApp',          product: 'Fresh Mango Bundle',      status: 'live',      reach: 342, clicks: 89, conv: 34, rev: 1240, time: 'Active now' },
  { type: 'Bundle',      platform: 'Instagram',         product: 'Dinner Kit — Pasta Night', status: 'scheduled', reach: 0,   clicks: 0,  conv: 0,  rev: 0,    time: 'Today 7pm'  },
  { type: 'Winback',     platform: 'WhatsApp',          product: 'VIP Loyalty Offer',        status: 'sent',      reach: 28,  clicks: 12, conv: 5,  rev: 620,  time: 'Yesterday'  },
  { type: 'Seasonal',    platform: 'TikTok + Instagram', product: 'Ramadan Special Pack',    status: 'draft',     reach: 0,   clicks: 0,  conv: 0,  rev: 0,    time: 'Draft'      },
]

const chats = [
  {
    id: 1, name: 'Ahmed Al-Rashid', avatar: 'AA', status: 'ai', time: '2m', unread: 1,
    phone: '+971 50 123 4567', last: 'Is the mango bundle still available?',
    messages: [
      { from: 'customer', text: 'Hi, is the mango bundle still available?', time: '2:34 PM' },
      { from: 'ai', text: "Hi Ahmed! Yes, our Fresh Mango Bundle is available until 8pm tonight — only 12 packs left! 🥭 It's 2kg premium mangoes + guava juice + free tote bag for AED 45. Want me to reserve one for you?", time: '2:34 PM' },
      { from: 'customer', text: 'Yes please! Can I pick up at 6pm?', time: '2:35 PM' },
      { from: 'ai', text: "Perfect! Reserved under your name for 6pm pickup. We'll hold it until 6:30pm. See you then! ✈️", time: '2:35 PM' },
    ],
  },
  {
    id: 2, name: 'Fatima Hassan', avatar: 'FH', status: 'escalated', time: '15m', unread: 1,
    phone: '+971 52 456 7890', last: 'I want to complain about my order',
    messages: [
      { from: 'customer', text: 'I bought bread yesterday and it was completely stale!', time: '2:20 PM' },
      { from: 'ai', text: "Hi Fatima, I'm truly sorry to hear that! I've flagged this for the owner to handle personally — they'll message you within 10 minutes with a resolution. 🙏", time: '2:20 PM' },
    ],
  },
  {
    id: 3, name: 'Li Wei', avatar: 'LW', status: 'human', time: '1h', unread: 0,
    phone: '+971 56 567 8901', last: 'Thanks for the offer!',
    messages: [
      { from: 'customer', text: 'Do you have organic eggs?', time: '1:15 PM' },
      { from: 'ai', text: 'Yes! We have free-range organic eggs — 12-pack for AED 28. We also have a great weekend breakfast bundle with eggs + bread + juice for AED 52. Would you like either? 🥚', time: '1:15 PM' },
      { from: 'customer', text: 'Thanks for the offer!', time: '1:16 PM' },
    ],
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS (hex values for recharts which can't use tailwind)
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  bg0: '#060D1A', bg1: '#0A1628', bg2: '#0F1F3D', bg3: '#162848',
  border: '#1E3A5F', blue: '#2563EB', blueL: '#60A5FA',
  cyan: '#06B6D4', teal: '#14B8A6', green: '#10B981',
  orange: '#F97316', red: '#EF4444', yellow: '#EAB308',
  purple: '#8B5CF6', white: '#F1F5F9', gray: '#475569', grayL: '#94A3B8',
}

const chartTooltipStyle = {
  contentStyle: { background: C.bg3, border: `1px solid ${C.border}`, borderRadius: 10, color: C.white, fontSize: 12, fontFamily: 'IBM Plex Sans' },
  itemStyle: { color: C.grayL },
  labelStyle: { color: C.white, fontWeight: 600 },
}

// ─────────────────────────────────────────────────────────────────────────────
// MICRO COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
const segmentStyles = {
  VIP:     'bg-purple-500/10 text-purple-400 border border-purple-500/20',
  Regular: 'bg-teal-500/10 text-teal-400 border border-teal-500/20',
  'At Risk':'bg-red-500/10 text-red-400 border border-red-500/20',
  New:     'bg-green-500/10 text-green-400 border border-green-500/20',
  Dormant: 'bg-slate-500/10 text-slate-400 border border-slate-500/20',
  live:    'bg-green-500/10 text-green-400 border border-green-500/20',
  scheduled:'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20',
  sent:    'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  draft:   'bg-slate-500/10 text-slate-400 border border-slate-500/20',
}

const Chip = ({ label }) => (
  <span className={`tag text-[10px] font-semibold px-2 py-0.5 rounded-full ${segmentStyles[label] || segmentStyles.Regular}`}>
    {label}
  </span>
)

const Avatar = ({ initials, size = 'md', gradient = 'from-blue-600 to-violet-600' }) => {
  const sz = size === 'sm' ? 'w-8 h-8 text-xs' : size === 'lg' ? 'w-11 h-11 text-sm' : 'w-9 h-9 text-xs'
  return (
    <div className={`${sz} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center font-bold text-white shrink-0`}>
      {initials}
    </div>
  )
}

const Dot = ({ color = 'green' }) => {
  const colors = { green: 'bg-green-500 shadow-[0_0_8px_#10B981]', red: 'bg-red-500', blue: 'bg-blue-500', orange: 'bg-orange-500' }
  return <span className={`inline-block w-2 h-2 rounded-full ${colors[color]} pulse-dot`} />
}

const StatPill = ({ up, value }) => (
  <span className={`tag text-[11px] font-bold px-2 py-0.5 rounded-full ${up ? 'bg-green-500/15 text-green-400' : 'bg-red-500/15 text-red-400'}`}>
    {up ? '↑' : '↓'} {value}%
  </span>
)

// ─────────────────────────────────────────────────────────────────────────────
// KPI CARD
// ─────────────────────────────────────────────────────────────────────────────
const sparkColors = {
  '🚶': C.blue, '🎯': C.teal, '💰': C.orange,
  '📊': C.purple, '🛍️': C.yellow, '🏆': C.green,
}

const KPICard = ({ emoji, label, value, sub, subGreen, trend, sparkData, delay = 0 }) => {
  const [show, setShow] = useState(false)
  useEffect(() => { const t = setTimeout(() => setShow(true), delay); return () => clearTimeout(t) }, [delay])
  const color = sparkColors[emoji] || C.blue

  return (
    <div
      className={`kpi-card relative rounded-2xl p-5 overflow-hidden cursor-pointer border group
        transition-all duration-300 hover:border-[${color}]/60 hover:shadow-[0_0_24px_${color}22]`}
      style={{
        background: `linear-gradient(135deg, ${C.bg2} 0%, ${C.bg1} 100%)`,
        borderColor: C.border,
        opacity: show ? 1 : 0,
        transform: show ? 'translateY(0)' : 'translateY(12px)',
        transition: `opacity 0.4s ease ${delay}ms, transform 0.4s ease ${delay}ms, border-color 0.2s, box-shadow 0.2s`,
      }}
    >
      {/* Glow corner */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle at top right, ${color}18, transparent 70%)` }} />

      <div className="flex justify-between items-start mb-3">
        <span className="text-2xl">{emoji}</span>
        <StatPill up={trend > 0} value={Math.abs(trend)} />
      </div>

      <div className="heading text-3xl font-extrabold text-slate-100 tracking-tight mb-1">{value}</div>
      <div className="tag text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{label}</div>
      <div className={`text-xs mb-3 ${subGreen ? 'text-green-400' : 'text-slate-500'}`}>{sub}</div>

      {sparkData && (
        <ResponsiveContainer width="100%" height={36}>
          <AreaChart data={sparkData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`sg-${emoji}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2}
              fill={`url(#sg-${emoji})`} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SIDEBAR
// ─────────────────────────────────────────────────────────────────────────────
const navItems = [
  { id: 'dashboard',  icon: '⬡',  label: 'Dashboard'      },
  { id: 'analytics',  icon: '📊', label: 'KPI Analytics'  },
  { id: 'promotions', icon: '🚀', label: 'AI Promotions'  },
  { id: 'social',     icon: '📱', label: 'Social Media'   },
  { id: 'whatsapp',   icon: '💬', label: 'WhatsApp AI',  badge: 2 },
  { id: 'customers',  icon: '👥', label: 'Customers'      },
  { id: 'settings',   icon: '⚙️', label: 'Settings'       },
]

const Sidebar = ({ active, setActive }) => (
  <aside className="fixed left-0 top-0 h-screen w-[220px] flex flex-col z-50"
    style={{ background: C.bg1, borderRight: `1px solid ${C.border}` }}>

    {/* Logo */}
    <div className="px-5 py-6" style={{ borderBottom: `1px solid ${C.border}` }}>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl"
          style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.teal})` }}>✈️</div>
        <div>
          <div className="heading font-extrabold text-slate-100 text-base tracking-tight leading-none">SalesJet</div>
          <div className="tag text-[10px] font-bold tracking-[0.18em]" style={{ color: C.blue }}>.AI</div>
        </div>
      </div>
    </div>

    {/* Shop pill */}
    <div className="px-4 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
      <div className="rounded-xl px-3 py-2.5" style={{ background: C.bg3 }}>
        <div className="tag text-[10px] text-slate-500 mb-0.5 uppercase tracking-wider">Active Shop</div>
        <div className="text-slate-100 text-sm font-semibold">Al-Rashid Grocery</div>
        <div className="flex items-center gap-2 mt-1.5">
          <Dot color="green" />
          <span className="tag text-[10px] font-semibold text-green-400">AI Agent Active</span>
        </div>
      </div>
    </div>

    {/* Nav */}
    <nav className="flex-1 px-3 py-3 flex flex-col gap-0.5 overflow-y-auto">
      {navItems.map(item => {
        const isActive = active === item.id
        return (
          <button key={item.id} onClick={() => setActive(item.id)}
            className="nav-btn flex items-center gap-2.5 px-3 py-2.5 rounded-xl w-full text-left relative"
            style={{
              background: isActive ? `linear-gradient(90deg, ${C.blue}20, ${C.blue}0a)` : 'transparent',
              borderLeft: isActive ? `3px solid ${C.blue}` : '3px solid transparent',
            }}
          >
            <span className="text-base w-5 text-center">{item.icon}</span>
            <span className={`text-[13px] font-${isActive ? '700' : '500'} ${isActive ? 'text-slate-100' : 'text-slate-400'}`}>
              {item.label}
            </span>
            {item.badge && (
              <span className="ml-auto tag text-[10px] font-bold bg-red-500 text-white px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        )
      })}
    </nav>

    {/* Profile */}
    <div className="px-4 py-4" style={{ borderTop: `1px solid ${C.border}` }}>
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
          style={{ background: `linear-gradient(135deg, ${C.purple}, ${C.blue})` }}>AR</div>
        <div>
          <div className="text-slate-100 text-xs font-semibold">Ahmed Rashid</div>
          <div className="tag text-[10px] text-slate-500">Pro Plan</div>
        </div>
      </div>
    </div>
  </aside>
)

// ─────────────────────────────────────────────────────────────────────────────
// PAGE: DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const kpis = [
    { emoji:'🚶', label:'Foot Traffic Today',     value:'847',    sub:'↑ 92 vs yesterday avg 755', subGreen:true,  trend:12.2,
      sparkData:[{v:380},{v:290},{v:210},{v:420},{v:390},{v:560},{v:620},{v:735},{v:847}], delay:0   },
    { emoji:'🎯', label:'Conversion Rate',         value:'68.4%',  sub:'Target 65% · Above ✓',    subGreen:true,  trend:4.8,
      sparkData:[{v:62},{v:65},{v:61},{v:68},{v:71},{v:69},{v:74},{v:73},{v:68}],           delay:60  },
    { emoji:'💰', label:'Avg Transaction Value',   value:'$52.30', sub:'↑ $4.20 vs 7-day avg',     subGreen:true,  trend:8.7,
      sparkData:[{v:41},{v:44},{v:42},{v:47},{v:51},{v:49},{v:54},{v:52},{v:52}],           delay:120 },
    { emoji:'📊', label:'Sales per Visitor',       value:'$35.77', sub:'Peak: 11am–1pm $51.20',    subGreen:false, trend:5.2,
      sparkData:[{v:28},{v:31},{v:27},{v:33},{v:36},{v:34},{v:38},{v:36},{v:36}],           delay:180 },
    { emoji:'🛍️', label:'Units per Transaction',  value:'4.2',    sub:'Bundle campaigns lifting', subGreen:true,  trend:14.3,
      sparkData:[{v:3.1},{v:3.4},{v:3.2},{v:3.7},{v:4.0},{v:3.9},{v:4.2},{v:4.1},{v:4.2}], delay:240 },
    { emoji:'🏆', label:'Revenue per Visitor',     value:'$35.77', sub:'Monthly target $32 · 112%',subGreen:true,  trend:11.8,
      sparkData:[{v:4.2},{v:5.1},{v:3.8},{v:5.8},{v:5.3},{v:6.7},{v:7.2},{v:6.5},{v:7.6}], delay:300 },
  ]

  const alerts = [
    { color: C.green,  icon: '✅', text: 'Conversion rate 68.4% — above target. No action required.',           time: '2m ago'  },
    { color: C.orange, icon: '⚡', text: 'Flash deal launched: Mango Bundle –20%. 34 purchases so far.',        time: '1h ago'  },
    { color: C.blue,   icon: '📱', text: 'TikTok post went live. 2.4K views in first hour — above average.',   time: '3h ago'  },
    { color: C.yellow, icon: '🔮', text: 'Tomorrow looks slow. Morning boost campaign pre-scheduled for 7:30am.', time: '6h ago' },
    { color: C.teal,   icon: '💬', text: 'AI handled 14 WhatsApp chats today. 1 escalated to you.',             time: '8h ago'  },
  ]

  return (
    <div className="fade-up">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="heading text-3xl font-extrabold text-slate-100 tracking-tight">
            Good morning, Ahmed ✈️
          </h1>
          <p className="text-slate-400 text-sm mt-1.5">
            Thursday, Jan 14 · Your AI agent is running. Here's your real-time snapshot.
          </p>
        </div>
        <div className="flex gap-2.5">
          <div className="rounded-xl px-4 py-2 text-sm text-slate-400 flex items-center gap-2"
            style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
            📅 <span className="text-slate-100 font-semibold">January 2025</span>
          </div>
          <button className="btn-primary rounded-xl px-5 py-2 text-sm font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.teal})`, border: 'none' }}>
            + Generate Campaign
          </button>
        </div>
      </div>

      {/* Revenue Progress Hero */}
      <div className="rounded-2xl p-6 mb-6 fade-up-1"
        style={{ background: `linear-gradient(135deg, ${C.bg2}, ${C.bg1})`, border: `1px solid ${C.border}` }}>
        <div className="flex justify-between items-start mb-5">
          <div>
            <div className="tag text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
              January Revenue vs Target
            </div>
            <div className="flex items-baseline gap-4">
              <span className="heading text-4xl font-extrabold text-slate-100 tracking-tight">$30,280</span>
              <span className="text-slate-400 text-lg">/ $28,000 target</span>
              <span className="tag text-[13px] font-bold px-3 py-1 rounded-full bg-green-500/15 text-green-400">
                108.1% ✓
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="tag text-[11px] text-slate-500 uppercase tracking-wider mb-1">Days left</div>
            <div className="heading text-3xl font-extrabold text-slate-100">17</div>
          </div>
        </div>
        {/* Progress bar */}
        <div className="rounded-full h-2 mb-2 overflow-hidden" style={{ background: C.border }}>
          <div className="h-full rounded-full transition-all duration-1000"
            style={{ width: '72%', background: `linear-gradient(90deg, ${C.blue}, ${C.teal})`,
              boxShadow: `0 0 14px ${C.blue}60` }} />
        </div>
        <div className="flex justify-between">
          <span className="tag text-[11px] text-slate-500">72% of month complete</span>
          <span className="tag text-[11px] text-green-400 font-semibold">$2,280 ahead of pace</span>
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {kpis.map((k, i) => <KPICard key={i} {...k} />)}
      </div>

      {/* Charts Row */}
      <div className="grid gap-5 mb-5" style={{ gridTemplateColumns: '1fr 360px' }}>
        {/* Revenue Chart */}
        <div className="rounded-2xl p-6 fade-up-2"
          style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
          <div className="mb-5">
            <div className="heading text-base font-bold text-slate-100 mb-1">Revenue vs Daily Target — 14 Days</div>
            <div className="text-xs text-slate-500">Blue area = actual revenue · Orange dashed = $2,100 daily target</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.blue} stopOpacity={0.35} />
                  <stop offset="95%" stopColor={C.blue} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="d" tick={{ fill: C.grayL, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.grayL, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...chartTooltipStyle} />
              <Area type="monotone" dataKey="rev" stroke={C.blue} strokeWidth={2.5}
                fill="url(#revGrad)" name="Revenue $" />
              <Line type="monotone" dataKey="target" stroke={C.orange} strokeWidth={1.5}
                strokeDasharray="5 5" dot={false} name="Target $" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* AI Log */}
        <div className="rounded-2xl p-5 fade-up-2" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
          <div className="heading text-base font-bold text-slate-100 mb-4">🤖 AI Action Log</div>
          <div className="flex flex-col gap-2.5">
            {alerts.map((a, i) => (
              <div key={i} className="rounded-xl px-3.5 py-3"
                style={{ background: C.bg3, borderLeft: `3px solid ${a.color}` }}>
                <div className="flex gap-2 mb-1">
                  <span className="text-sm">{a.icon}</span>
                  <span className="text-slate-200 text-xs leading-snug">{a.text}</span>
                </div>
                <span className="tag text-[10px] text-slate-500">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Foot Traffic Hourly */}
      <div className="rounded-2xl p-6 fade-up-3" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
        <div className="heading text-base font-bold text-slate-100 mb-5">🚶 Foot Traffic by Hour — Today</div>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={trafficHours}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
            <XAxis dataKey="h" tick={{ fill: C.grayL, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.grayL, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip {...chartTooltipStyle} />
            <ReferenceLine y={200} stroke={C.orange} strokeDasharray="4 4"
              label={{ value: 'Avg 200', fill: C.orange, fontSize: 10 }} />
            <Bar dataKey="v" fill={C.blue} radius={[4, 4, 0, 0]} name="Visitors"
              style={{ filter: `drop-shadow(0 0 4px ${C.blue}50)` }} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE: KPI ANALYTICS
// ─────────────────────────────────────────────────────────────────────────────
const Analytics = () => {
  const [range, setRange] = useState('This Month')

  const tableRows = [
    { icon:'🚶', metric:'Foot Traffic',         curr:'23,840', prev:'21,200', change:'+12.5%', target:'22K',  ok:true },
    { icon:'🎯', metric:'Conversion Rate',       curr:'68.4%',  prev:'64.1%',  change:'+6.7%',  target:'65%',  ok:true },
    { icon:'💰', metric:'Avg Transaction Value', curr:'$52.30', prev:'$47.80', change:'+9.4%',  target:'$50',  ok:true },
    { icon:'📊', metric:'Sales per Visitor',     curr:'$35.77', prev:'$30.65', change:'+16.7%', target:'$32',  ok:true },
    { icon:'🛍️', metric:'Units per Transaction', curr:'4.2',    prev:'3.7',    change:'+13.5%', target:'4.0',  ok:true },
    { icon:'🏆', metric:'Revenue per Visitor',   curr:'$35.77', prev:'$30.65', change:'+16.7%', target:'$32',  ok:true },
  ]

  return (
    <div className="fade-up">
      <div className="mb-7">
        <h1 className="heading text-3xl font-extrabold text-slate-100 tracking-tight">KPI Analytics</h1>
        <p className="text-slate-400 text-sm mt-1.5">Deep dive into all 6 retail performance metrics</p>
      </div>

      {/* Range Tabs */}
      <div className="flex gap-2 mb-6">
        {['Today','This Week','This Month','Last 3 Months'].map(r => (
          <button key={r} onClick={() => setRange(r)}
            className="tag px-4 py-1.5 rounded-full text-[12px] font-semibold transition-all duration-150"
            style={{
              background: range === r ? C.blue : 'transparent',
              border: `1px solid ${range === r ? C.blue : C.border}`,
              color: range === r ? '#fff' : C.grayL,
            }}>
            {r}
          </button>
        ))}
      </div>

      {/* KPI Table */}
      <div className="rounded-2xl overflow-hidden mb-5 fade-up-1"
        style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
        <div className="px-6 py-4" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="heading font-bold text-slate-100">Performance vs Previous Period</div>
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.border}` }}>
              {['Metric','This Month','Last Month','Change','vs Target','Status'].map(h => (
                <th key={h} className="tag text-left px-6 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableRows.map((row, i) => (
              <tr key={i} className="row-hover" style={{ borderBottom: `1px solid ${C.border}30` }}>
                <td className="px-6 py-3.5">
                  <span className="text-slate-100 font-semibold text-sm">{row.icon} {row.metric}</span>
                </td>
                <td className="px-6 py-3.5 mono text-slate-100 text-sm font-semibold">{row.curr}</td>
                <td className="px-6 py-3.5 mono text-slate-400 text-sm">{row.prev}</td>
                <td className="px-6 py-3.5"><span className="tag text-xs font-bold text-green-400">{row.change}</span></td>
                <td className="px-6 py-3.5 tag text-slate-400 text-xs">Target: {row.target}</td>
                <td className="px-6 py-3.5">
                  <span className="tag text-[11px] font-bold px-2 py-0.5 rounded-full bg-green-500/10 text-green-400">
                    ✅ Above
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-5 fade-up-2">
        <div className="rounded-2xl p-5" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
          <div className="heading font-bold text-slate-100 mb-4 text-sm">Conversion Rate Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={kpiWeekly}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="w" tick={{ fill: C.grayL, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.grayL, fontSize: 10 }} axisLine={false} tickLine={false} domain={[55, 80]} />
              <Tooltip {...chartTooltipStyle} />
              <ReferenceLine y={65} stroke={C.orange} strokeDasharray="4 4"
                label={{ value: 'Target 65%', fill: C.orange, fontSize: 10 }} />
              <Line type="monotone" dataKey="cr" stroke={C.teal} strokeWidth={2.5}
                dot={{ fill: C.teal, r: 4, strokeWidth: 0 }} name="Conv Rate %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl p-5" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
          <div className="heading font-bold text-slate-100 mb-4 text-sm">ATV & UPT — Bundle Impact</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={kpiWeekly}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="w" tick={{ fill: C.grayL, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.grayL, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.grayL }} />
              <Bar dataKey="atv" fill={C.orange} radius={[3, 3, 0, 0]} name="ATV ($)" />
              <Bar dataKey="upt" fill={C.purple} radius={[3, 3, 0, 0]} name="UPT (units)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl p-5 col-span-2" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
          <div className="heading font-bold text-slate-100 mb-4 text-sm">Revenue per Visitor (RPV) — Hero Metric Trend</div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={kpiWeekly}>
              <defs>
                <linearGradient id="rpvGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.green} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={C.green} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="w" tick={{ fill: C.grayL, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.grayL, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip {...chartTooltipStyle} />
              <ReferenceLine y={32} stroke={C.orange} strokeDasharray="4 4"
                label={{ value: 'Target $32', fill: C.orange, fontSize: 10 }} />
              <Area type="monotone" dataKey="rpv" stroke={C.green} strokeWidth={2.5}
                fill="url(#rpvGrad)" name="RPV ($)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE: AI PROMOTIONS
// ─────────────────────────────────────────────────────────────────────────────
const Promotions = () => {
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState(false)
  const [approved, setApproved] = useState(false)

  const handleGenerate = () => {
    setGenerating(true)
    setGenerated(false)
    setTimeout(() => { setGenerating(false); setGenerated(true) }, 2400)
  }

  return (
    <div className="fade-up">
      <div className="mb-7">
        <h1 className="heading text-3xl font-extrabold text-slate-100 tracking-tight">AI Promotions</h1>
        <p className="text-slate-400 text-sm mt-1.5">AI generates, schedules, and posts campaigns automatically. You approve.</p>
      </div>

      <div className="grid gap-5 mb-6" style={{ gridTemplateColumns: '360px 1fr' }}>
        {/* Generator Form */}
        <div className="rounded-2xl p-5 fade-up-1" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
          <div className="heading font-bold text-slate-100 text-base mb-5">✨ Generate Campaign</div>

          {[
            ['Promotion Type', ['Flash Deal (2–4 hrs)', 'Bundle Offer', 'Winback Campaign', 'Seasonal Push', 'New Arrival']],
            ['Platform', ['All Platforms', 'WhatsApp Only', 'Instagram + TikTok', 'Facebook', 'Google Business']],
          ].map(([label, opts]) => (
            <div key={label} className="mb-4">
              <label className="tag text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">{label}</label>
              <select className="w-full rounded-xl px-3.5 py-2.5 text-sm text-slate-100 outline-none"
                style={{ background: C.bg3, border: `1px solid ${C.border}` }}>
                {opts.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}

          <div className="mb-4">
            <label className="tag text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Product / Category</label>
            <input defaultValue="Fresh Mango Bundle"
              className="w-full rounded-xl px-3.5 py-2.5 text-sm text-slate-100 outline-none"
              style={{ background: C.bg3, border: `1px solid ${C.border}` }} />
          </div>

          <div className="mb-5">
            <label className="tag text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Discount / Offer</label>
            <input defaultValue="20% off today only"
              className="w-full rounded-xl px-3.5 py-2.5 text-sm text-slate-100 outline-none"
              style={{ background: C.bg3, border: `1px solid ${C.border}` }} />
          </div>

          <button onClick={handleGenerate} disabled={generating}
            className="btn-primary w-full rounded-xl py-3 font-bold text-white text-sm flex items-center justify-center gap-2"
            style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.teal})`, border: 'none', opacity: generating ? 0.85 : 1 }}>
            {generating
              ? <><span className="spin inline-block">⟳</span> AI is writing...</>
              : '✈️ Generate with AI'}
          </button>
        </div>

        {/* Preview */}
        <div className="rounded-2xl p-5 fade-up-1" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
          {!generated && !generating && (
            <div className="h-full flex flex-col items-center justify-center gap-4 py-16">
              <div className="text-6xl">✈️</div>
              <div className="text-center">
                <div className="text-slate-300 text-base font-semibold mb-1">Ready to generate</div>
                <div className="text-slate-500 text-sm">Fill in the form and click Generate.<br />Claude will write captions for every platform in seconds.</div>
              </div>
            </div>
          )}
          {generating && (
            <div className="h-full flex flex-col items-center justify-center gap-5 py-16">
              <div className="w-12 h-12 rounded-full border-2 border-t-transparent spin"
                style={{ borderColor: C.blue, borderTopColor: 'transparent' }} />
              <div className="text-slate-300 text-sm font-medium">Claude is crafting your campaign...</div>
              <div className="flex gap-2">
                {['Analyzing KPIs','Writing captions','Selecting hashtags'].map((s, i) => (
                  <span key={s} className="tag text-[11px] px-3 py-1 rounded-full text-slate-400"
                    style={{ background: C.bg3, border: `1px solid ${C.border}` }}>{s}</span>
                ))}
              </div>
            </div>
          )}
          {generated && !generating && (
            <div>
              <div className="heading font-bold text-slate-100 text-base mb-4">
                {approved ? '✅ Approved & Scheduled!' : '📋 Review Generated Campaign'}
              </div>

              <div className="rounded-xl p-4 mb-3" style={{ background: C.bg3, borderLeft: `3px solid ${C.green}` }}>
                <div className="tag text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">WhatsApp Caption</div>
                <p className="text-slate-200 text-sm leading-relaxed">
                  🥭 <strong>FLASH DEAL — Today Only!</strong><br />
                  Fresh Premium Mango Bundle — 2kg organic mangoes + guava juice + free tote bag<br />
                  <span style={{ color: C.orange }}><strong>Was AED 55 → NOW AED 44 (20% OFF)</strong></span><br />
                  Only 24 bundles left! Message us or visit before 8pm 🕗<br />
                  <span className="text-slate-400">#AlRashidGrocery #FreshMangoes #Dubai #FlashSale</span>
                </p>
              </div>

              <div className="rounded-xl p-4 mb-4" style={{ background: C.bg3, borderLeft: `3px solid ${C.blue}` }}>
                <div className="tag text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Instagram / TikTok Caption</div>
                <p className="text-slate-200 text-sm leading-relaxed">
                  Sweet, golden, irresistible 🥭✨ Our premium mango bundles are flying out today — grab yours before 8pm!
                  2kg fresh mangoes + juice + free tote bag for just AED 44. Tag a friend who needs this 👇
                  <span className="text-slate-400"> #FreshMangoes #DubaiFood #AlRashid #FlashDeal #GroceryDubai</span>
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 mb-4">
                {[
                  { label: 'WhatsApp', time: 'Sends now', color: C.green },
                  { label: 'Instagram', time: 'Posts in 15m', color: C.blue },
                  { label: 'TikTok', time: 'Posts in 15m', color: '#FF0050' },
                ].map(p => (
                  <div key={p.label} className="rounded-xl px-3 py-2.5 text-center"
                    style={{ background: C.bg3, border: `1px solid ${p.color}30` }}>
                    <div className="text-slate-100 text-xs font-semibold">{p.label}</div>
                    <div className="tag text-[10px] mt-0.5" style={{ color: p.color }}>{p.time}</div>
                  </div>
                ))}
              </div>

              {!approved ? (
                <div className="flex gap-2.5">
                  <button onClick={() => setApproved(true)}
                    className="flex-1 rounded-xl py-2.5 text-sm font-bold transition-all"
                    style={{ background: `${C.green}20`, border: `1px solid ${C.green}40`, color: C.green }}>
                    ✓ Approve & Schedule
                  </button>
                  <button onClick={() => { setGenerated(false); setApproved(false) }}
                    className="flex-1 rounded-xl py-2.5 text-sm font-bold transition-all"
                    style={{ background: `${C.blue}20`, border: `1px solid ${C.blue}40`, color: C.blueL }}>
                    ✎ Regenerate
                  </button>
                </div>
              ) : (
                <div className="rounded-xl py-3 text-center text-green-400 font-bold text-sm"
                  style={{ background: `${C.green}15`, border: `1px solid ${C.green}30` }}>
                  🚀 Campaign live across all platforms!
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Active Campaigns Table */}
      <div className="rounded-2xl overflow-hidden fade-up-2"
        style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
        <div className="px-6 py-4 flex justify-between items-center"
          style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="heading font-bold text-slate-100">Active Campaigns</div>
          <span className="tag text-[11px] text-slate-400">{campaigns.length} total</span>
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.border}` }}>
              {['Campaign','Platform','Status','Reach','Clicks','Conversions','Revenue','Scheduled'].map(h => (
                <th key={h} className="tag text-left px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c, i) => (
              <tr key={i} className="row-hover" style={{ borderBottom: `1px solid ${C.border}20` }}>
                <td className="px-5 py-3.5">
                  <div className="text-slate-100 font-semibold text-sm">{c.type}</div>
                  <div className="text-slate-500 text-xs">{c.product}</div>
                </td>
                <td className="px-5 py-3.5 text-slate-400 text-sm">{c.platform}</td>
                <td className="px-5 py-3.5"><Chip label={c.status} /></td>
                <td className="px-5 py-3.5 mono text-slate-200 text-sm">{c.reach.toLocaleString()}</td>
                <td className="px-5 py-3.5 mono text-slate-200 text-sm">{c.clicks}</td>
                <td className="px-5 py-3.5 mono text-green-400 font-semibold text-sm">{c.conv}</td>
                <td className="px-5 py-3.5 mono font-bold text-sm"
                  style={{ color: c.rev > 0 ? C.green : C.gray }}>{c.rev > 0 ? `$${c.rev.toLocaleString()}` : '—'}</td>
                <td className="px-5 py-3.5 text-slate-500 text-xs">{c.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE: WHATSAPP AI
// ─────────────────────────────────────────────────────────────────────────────
const WhatsApp = () => {
  const [activeChat, setActiveChat] = useState(chats[0])
  const [msg, setMsg] = useState('')
  const [autoReply, setAutoReply] = useState(true)

  const statusColor = { ai: C.green, escalated: C.red, human: C.blue }
  const statusLabel = { ai: 'AI Handling', escalated: 'Needs Human', human: 'Human Active' }

  return (
    <div className="fade-up">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="heading text-3xl font-extrabold text-slate-100 tracking-tight">WhatsApp AI Chat</h1>
          <p className="text-slate-400 text-sm mt-1.5">AI handles 85% of customer messages automatically</p>
        </div>
        <button className="btn-primary rounded-xl px-5 py-2 text-sm font-bold text-white"
          style={{ background: `linear-gradient(135deg, ${C.teal}, ${C.green})`, border: 'none' }}>
          📢 Broadcast Message
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-3 mb-5 fade-up-1">
        {[
          { label: 'Total Chats Today', value: '23', color: C.blue },
          { label: 'AI Handled', value: '19', color: C.green },
          { label: 'Escalated', value: '1', color: C.red },
          { label: 'Avg Response Time', value: '< 2s', color: C.teal },
        ].map((s, i) => (
          <div key={i} className="rounded-xl px-4 py-3" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
            <div className="mono font-bold text-xl mb-0.5" style={{ color: s.color }}>{s.value}</div>
            <div className="text-slate-400 text-xs">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Chat UI */}
      <div className="rounded-2xl overflow-hidden fade-up-2 flex"
        style={{ background: C.bg2, border: `1px solid ${C.border}`, height: 560 }}>

        {/* Sidebar */}
        <div className="w-72 flex flex-col shrink-0" style={{ borderRight: `1px solid ${C.border}` }}>
          <div className="p-3" style={{ borderBottom: `1px solid ${C.border}` }}>
            <input placeholder="Search chats..."
              className="w-full rounded-xl px-3 py-2 text-xs text-slate-100 outline-none"
              style={{ background: C.bg3, border: `1px solid ${C.border}` }} />
          </div>
          <div className="flex-1 overflow-y-auto">
            {chats.map(chat => (
              <div key={chat.id} onClick={() => setActiveChat(chat)}
                className="flex items-start gap-3 p-3.5 cursor-pointer transition-all"
                style={{
                  background: activeChat.id === chat.id ? `${C.blue}12` : 'transparent',
                  borderLeft: activeChat.id === chat.id ? `3px solid ${C.blue}` : '3px solid transparent',
                  borderBottom: `1px solid ${C.border}20`,
                }}>
                <Avatar initials={chat.avatar} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-slate-100 font-semibold text-sm truncate">{chat.name}</span>
                    <span className="tag text-[10px] text-slate-500 ml-2 shrink-0">{chat.time}</span>
                  </div>
                  <div className="text-slate-500 text-xs truncate mb-1.5">{chat.last}</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: statusColor[chat.status] }} />
                    <span className="tag text-[10px] font-semibold" style={{ color: statusColor[chat.status] }}>
                      {statusLabel[chat.status]}
                    </span>
                    {chat.unread > 0 && (
                      <span className="ml-auto tag text-[10px] font-bold bg-red-500 text-white px-1.5 py-0.5 rounded-full">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat window */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3.5"
            style={{ borderBottom: `1px solid ${C.border}` }}>
            <div className="flex items-center gap-3">
              <Avatar initials={activeChat.avatar} size="md" />
              <div>
                <div className="text-slate-100 font-bold text-sm">{activeChat.name}</div>
                <div className="tag text-[10px] text-slate-500">{activeChat.phone}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-slate-400 text-xs">Auto-Reply</span>
              <button onClick={() => setAutoReply(!autoReply)}
                className="relative w-10 h-5 rounded-full transition-all duration-200"
                style={{ background: autoReply ? C.green : C.border }}>
                <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-200"
                  style={{ left: autoReply ? '22px' : '2px' }} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {activeChat.messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'customer' ? 'justify-end' : 'justify-start'}`}>
                <div className="max-w-[72%] rounded-2xl px-4 py-2.5"
                  style={{
                    background: m.from === 'customer'
                      ? `linear-gradient(135deg, ${C.blue}, ${C.teal})`
                      : C.bg3,
                    borderRadius: m.from === 'customer' ? '18px 4px 18px 18px' : '4px 18px 18px 18px',
                    border: m.from !== 'customer' ? `1px solid ${C.border}` : 'none',
                  }}>
                  {m.from !== 'customer' && (
                    <div className="tag text-[10px] font-bold mb-1.5"
                      style={{ color: m.from === 'ai' ? C.teal : C.blueL }}>
                      {m.from === 'ai' ? '🤖 AI Agent' : '👤 You'}
                    </div>
                  )}
                  <div className="text-slate-100 text-sm leading-relaxed">{m.text}</div>
                  <div className="tag text-[10px] mt-1.5 text-right"
                    style={{ color: m.from === 'customer' ? 'rgba(255,255,255,0.55)' : C.gray }}>
                    {m.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex gap-2.5 p-3.5" style={{ borderTop: `1px solid ${C.border}` }}>
            <input value={msg} onChange={e => setMsg(e.target.value)}
              placeholder="Type a manual reply, or let AI handle it automatically..."
              className="flex-1 rounded-xl px-4 py-2.5 text-sm text-slate-100 outline-none"
              style={{ background: C.bg3, border: `1px solid ${C.border}` }} />
            <button className="btn-primary rounded-xl px-5 py-2 text-sm font-bold text-white"
              style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.teal})`, border: 'none' }}>
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE: CUSTOMERS
// ─────────────────────────────────────────────────────────────────────────────
const Customers = () => {
  const [filter, setFilter] = useState('All')
  const segments = ['All','VIP','Regular','At Risk','New','Dormant']
  const segColors = { All: C.blue, VIP: C.purple, Regular: C.teal, 'At Risk': C.red, New: C.green, Dormant: C.gray }
  const filtered = filter === 'All' ? customers : customers.filter(c => c.segment === filter)

  const rpvColor = (v) => v >= 7 ? C.green : v >= 4 ? C.yellow : C.red

  return (
    <div className="fade-up">
      <div className="flex justify-between items-start mb-7">
        <div>
          <h1 className="heading text-3xl font-extrabold text-slate-100 tracking-tight">Customer Intelligence</h1>
          <p className="text-slate-400 text-sm mt-1.5">AI-segmented · {customers.length} sample customers shown</p>
        </div>
        <button className="btn-primary rounded-xl px-5 py-2 text-sm font-bold text-white"
          style={{ background: `linear-gradient(135deg, ${C.purple}, ${C.blue})`, border: 'none' }}>
          + Import Customers
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-3 mb-5 fade-up-1">
        {[
          { l: 'Total Customers', v: '847',    c: C.blue   },
          { l: 'VIP Customers',   v: '34',     c: C.purple },
          { l: 'At Risk',         v: '128',    c: C.red    },
          { l: 'New This Month',  v: '67',     c: C.green  },
          { l: 'Avg Lifetime LTV',v: '$1,840', c: C.orange },
        ].map((s, i) => (
          <div key={i} className="rounded-xl px-4 py-3.5"
            style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
            <div className="mono font-bold text-2xl mb-1" style={{ color: s.c }}>{s.v}</div>
            <div className="text-slate-400 text-xs">{s.l}</div>
          </div>
        ))}
      </div>

      {/* Segment filter */}
      <div className="flex gap-2 mb-4 fade-up-2">
        {segments.map(seg => (
          <button key={seg} onClick={() => setFilter(seg)}
            className="tag px-4 py-1.5 rounded-full text-[12px] font-semibold transition-all duration-150"
            style={{
              background: filter === seg ? `${segColors[seg]}22` : 'transparent',
              border: `1px solid ${filter === seg ? segColors[seg] : C.border}`,
              color: filter === seg ? segColors[seg] : C.grayL,
            }}>
            {seg}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden fade-up-3"
        style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ background: C.bg3, borderBottom: `1px solid ${C.border}` }}>
              {['Customer','Segment','Total Spend','Visits','Avg Trans.','Rev/Visitor','Last Visit','Action'].map(h => (
                <th key={h} className="tag text-left px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={i} className="row-hover cursor-pointer" style={{ borderBottom: `1px solid ${C.border}20` }}>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar initials={c.avatar} size="sm"
                      gradient={c.segment === 'VIP' ? 'from-violet-600 to-purple-600' : 'from-blue-600 to-cyan-600'} />
                    <div>
                      <div className="text-slate-100 font-semibold text-sm">{c.name}</div>
                      <div className="tag text-[10px] text-slate-500">{c.phone}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5"><Chip label={c.segment} /></td>
                <td className="px-5 py-3.5 mono font-semibold text-slate-100 text-sm">${c.spend.toLocaleString()}</td>
                <td className="px-5 py-3.5 mono text-slate-400 text-sm">{c.visits}</td>
                <td className="px-5 py-3.5 mono text-slate-200 text-sm">${c.atv}</td>
                <td className="px-5 py-3.5">
                  <span className="mono font-bold text-sm" style={{ color: rpvColor(c.rpv) }}>${c.rpv}</span>
                </td>
                <td className="px-5 py-3.5 text-slate-400 text-xs">{c.last}</td>
                <td className="px-5 py-3.5">
                  <button className="tag text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-all"
                    style={{ background: `${C.teal}18`, border: `1px solid ${C.teal}35`, color: C.teal }}>
                    💬 Message
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE: SOCIAL MEDIA
// ─────────────────────────────────────────────────────────────────────────────
const Social = () => {
  const platforms = [
    { name: 'TikTok',     icon: '🎵', followers: '8.2K', posts: 14, eng: '4.8%', color: '#FF0050' },
    { name: 'Instagram',  icon: '📸', followers: '4.1K', posts: 21, eng: '3.2%', color: '#E1306C' },
    { name: 'WhatsApp',   icon: '💬', followers: '342',  posts: 18, eng: '62%',  color: C.green   },
    { name: 'Facebook',   icon: '👍', followers: '1.2K', posts: 9,  eng: '1.9%', color: '#1877F2' },
    { name: 'Google Biz', icon: '🔍', followers: '—',    posts: 6,  eng: '—',    color: C.yellow  },
  ]

  const calendar = [
    { time:'Today 7:30am',   plat:'TikTok + Instagram',  type:'Morning Boost', content:'Fresh arrivals walk-through reel',        status:'live',       color:C.green  },
    { time:'Today 1:00pm',   plat:'Instagram Stories',   type:'Flash Deal',    content:'Mango bundle countdown story',            status:'live',       color:C.green  },
    { time:'Today 7:00pm',   plat:'WhatsApp',            type:'Broadcast',     content:"Last 8 bundles remaining — broadcast",   status:'scheduled',  color:C.orange },
    { time:'Tomorrow 8am',   plat:'TikTok',              type:'Trending Audio','content':'AI-selected trending sound + product tour',status:'ai-planned',color:C.blue   },
    { time:'Tomorrow 12pm',  plat:'Facebook + Google',   type:'Seasonal',      content:'Weekend family basket — AI generating',   status:'generating', color:C.purple },
    { time:'Sat 9:00am',     plat:'All Platforms',       type:'Weekly Special','content':'AI will generate by Friday night',      status:'pending',    color:C.gray   },
  ]

  return (
    <div className="fade-up">
      <div className="mb-7">
        <h1 className="heading text-3xl font-extrabold text-slate-100 tracking-tight">Social Media Autopilot</h1>
        <p className="text-slate-400 text-sm mt-1.5">AI posts to all platforms automatically based on your revenue target</p>
      </div>

      {/* Platform cards */}
      <div className="grid grid-cols-5 gap-3 mb-5 fade-up-1">
        {platforms.map((p, i) => (
          <div key={i} className="rounded-xl p-4" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
            <div className="flex justify-between items-start mb-3">
              <span className="text-2xl">{p.icon}</span>
              <span className="tag text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/10 text-green-400">● Live</span>
            </div>
            <div className="text-slate-100 font-bold text-sm">{p.name}</div>
            <div className="text-slate-400 text-xs mt-0.5">{p.followers} {p.name !== 'Google Biz' ? 'followers' : ''}</div>
            <div className="flex justify-between mt-3">
              <div>
                <div className="mono font-bold text-base" style={{ color: p.color }}>{p.posts}</div>
                <div className="tag text-[10px] text-slate-500">posts</div>
              </div>
              <div className="text-right">
                <div className="mono font-bold text-base text-slate-200">{p.eng}</div>
                <div className="tag text-[10px] text-slate-500">eng rate</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <div className="rounded-2xl overflow-hidden fade-up-2"
        style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
        <div className="px-6 py-4 flex justify-between items-center"
          style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="heading font-bold text-slate-100">📅 AI Content Calendar — This Week</div>
          <button className="tag text-xs font-semibold px-4 py-1.5 rounded-xl transition-all"
            style={{ background: `${C.blue}20`, border: `1px solid ${C.blue}40`, color: C.blueL }}>
            + Add Manual Post
          </button>
        </div>
        <div className="divide-y" style={{ borderColor: `${C.border}25` }}>
          {calendar.map((p, i) => (
            <div key={i} className="flex items-center gap-5 px-6 py-4 row-hover"
              style={{ borderLeft: `4px solid ${p.color}` }}>
              <div className="w-28 shrink-0">
                <div className="tag text-[11px] text-slate-300 font-semibold">{p.time}</div>
              </div>
              <div className="w-40 shrink-0">
                <div className="text-slate-200 text-xs font-semibold">{p.plat}</div>
                <div className="tag text-[10px] font-bold mt-0.5" style={{ color: p.color }}>{p.type}</div>
              </div>
              <div className="flex-1 text-slate-400 text-sm">{p.content}</div>
              <div className="shrink-0">
                <span className="tag text-[11px] font-bold px-3 py-1 rounded-full"
                  style={{ background: `${p.color}15`, color: p.color, border: `1px solid ${p.color}30` }}>
                  {p.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE: SETTINGS
// ─────────────────────────────────────────────────────────────────────────────
const Settings = () => {
  const [aiTargets, setAiTargets] = useState(true)
  const [posConnected, setPosConnected] = useState({ square: true, shopify: false })

  return (
    <div className="fade-up">
      <div className="mb-7">
        <h1 className="heading text-3xl font-extrabold text-slate-100 tracking-tight">Settings</h1>
        <p className="text-slate-400 text-sm mt-1.5">Configure your POS, AI targets, alerts and plan</p>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* POS Integration */}
        <div className="rounded-2xl p-5 fade-up-1" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
          <div className="heading font-bold text-slate-100 text-base mb-4">🔌 POS Integration</div>
          {[
            { name: 'Square POS', icon: '□', key: 'square', color: C.green },
            { name: 'Shopify',    icon: '🛍', key: 'shopify', color: C.blue },
            { name: 'CSV Upload', icon: '📄', key: 'csv',    color: C.yellow },
          ].map(p => {
            const connected = posConnected[p.key]
            return (
              <div key={p.key} className="flex items-center justify-between rounded-xl px-4 py-3 mb-2.5"
                style={{ background: C.bg3, border: `1px solid ${connected ? p.color + '30' : C.border}` }}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p.icon}</span>
                  <div>
                    <div className="text-slate-100 text-sm font-semibold">{p.name}</div>
                    <div className="tag text-[10px] font-semibold mt-0.5"
                      style={{ color: connected ? C.green : C.grayL }}>
                      {connected ? '● Connected' : 'Not connected'}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setPosConnected(prev => ({ ...prev, [p.key]: !prev[p.key] }))}
                  className="tag text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all"
                  style={{
                    background: connected ? `${C.red}15` : `${C.blue}15`,
                    border: `1px solid ${connected ? C.red + '30' : C.blue + '30'}`,
                    color: connected ? C.red : C.blueL,
                  }}>
                  {connected ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            )
          })}
        </div>

        {/* AI Targets */}
        <div className="rounded-2xl p-5 fade-up-1" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
          <div className="flex justify-between items-center mb-4">
            <div className="heading font-bold text-slate-100 text-base">🎯 AI Sales Targets</div>
            <div className="flex items-center gap-2">
              <span className="text-slate-400 text-xs">AI Targets</span>
              <button onClick={() => setAiTargets(!aiTargets)}
                className="relative w-10 h-5 rounded-full transition-all duration-200"
                style={{ background: aiTargets ? C.blue : C.border }}>
                <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-200"
                  style={{ left: aiTargets ? '22px' : '2px' }} />
              </button>
            </div>
          </div>
          {[
            ['Monthly Revenue Target',  '$62,000'],
            ['Target RPV',              '$32.00'],
            ['Target Conversion Rate',  '65%'],
            ['Target ATV',              '$50.00'],
            ['Target UPT',              '4.0 items'],
          ].map(([label, val]) => (
            <div key={label} className="mb-3">
              <label className="tag text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">{label}</label>
              <input defaultValue={val}
                className="w-full rounded-xl px-3.5 py-2.5 text-sm text-slate-100 outline-none"
                style={{ background: C.bg3, border: `1px solid ${C.border}` }} />
            </div>
          ))}
        </div>

        {/* Notifications */}
        <div className="rounded-2xl p-5 fade-up-2" style={{ background: C.bg2, border: `1px solid ${C.border}` }}>
          <div className="heading font-bold text-slate-100 text-base mb-4">🔔 AI Alert Thresholds</div>
          {[
            ['Alert when RPV drops by',              '10%',         C.red    ],
            ['Alert when Conversion Rate drops by',  '15%',         C.orange ],
            ['Alert when Foot Traffic below',        '400 visitors',C.yellow ],
            ['Auto-launch flash deal when gap >',    '15%',         C.blue   ],
          ].map(([label, val, color]) => (
            <div key={label} className="flex items-center justify-between py-3"
              style={{ borderBottom: `1px solid ${C.border}20` }}>
              <span className="text-slate-400 text-sm flex-1">{label}</span>
              <input defaultValue={val}
                className="rounded-lg px-3 py-1.5 text-xs font-bold text-right outline-none ml-4 w-28"
                style={{ background: C.bg3, border: `1px solid ${color}35`, color }} />
            </div>
          ))}
        </div>

        {/* Plan */}
        <div className="rounded-2xl p-5 fade-up-2 relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${C.bg2}, ${C.bg1})`, border: `1px solid ${C.blue}40` }}>
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
            style={{ background: `radial-gradient(circle at top right, ${C.blue}12, transparent 70%)` }} />
          <div className="tag text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Current Plan</div>
          <div className="heading text-3xl font-extrabold mb-1" style={{ color: C.blueL }}>Pro Plan</div>
          <div className="text-slate-400 text-sm mb-5">$349/month · All features + revenue share</div>
          <div className="space-y-2">
            {['AI Sales Target Engine','Social Media Autopilot (all platforms)',
              'WhatsApp AI Chat (unlimited)','All 6 KPI Metrics + Alerts',
              'Competitor Monitoring','Weekly AI Performance Reports',
              'Supplier Marketplace Access','Priority Support'].map(f => (
              <div key={f} className="flex items-center gap-2.5">
                <span className="text-green-400 text-sm">✓</span>
                <span className="text-slate-400 text-xs">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────────────────────────
const PAGES = {
  dashboard: Dashboard, analytics: Analytics, promotions: Promotions,
  social: Social, whatsapp: WhatsApp, customers: Customers, settings: Settings,
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  const Page = PAGES[page] || Dashboard

  return (
    <div className="flex min-h-screen" style={{ background: C.bg0, fontFamily: "'IBM Plex Sans', sans-serif" }}>
      <Sidebar active={page} setActive={setPage} />
      <main className="ml-[220px] flex-1 p-8 min-h-screen relative"
        style={{
          background: `
            radial-gradient(ellipse at 25% 0%, ${C.blue}07 0%, transparent 55%),
            radial-gradient(ellipse at 75% 100%, ${C.teal}05 0%, transparent 55%),
            ${C.bg0}
          `
        }}>
        <Page key={page} />
      </main>
    </div>
  )
}
