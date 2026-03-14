import React, { useState } from 'react';
import { 
  Home, 
  LayoutDashboard, 
  BookOpen, 
  MessageSquare, 
  Settings,
  Send,
  Search,
  Sparkles,
  Zap,
  Globe,
  Activity as ActivityIcon
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './App.css';

// Components for different views
const HomeView = ({ setActiveTab }) => (
  <div className="page-container">
    <div className="page-header">
      <h1 className="page-title text-gradient">Welcome to Cortex AI</h1>
      <p className="page-subtitle">Your ambient intelligence hub. Explore the seamless integration of knowledge and chat in a uniquely generated environment.</p>
    </div>

    <div className="card-grid">
      <div className="card">
        <div className="card-icon"><Sparkles /></div>
        <h3 className="card-title">GenZ Design</h3>
        <p className="card-desc">Experience fluid animations with ambient neon lighting, tailored precisely for modern aesthetics and usability.</p>
      </div>
      <div className="card">
        <div className="card-icon"><ActivityIcon /></div>
        <h3 className="card-title">Real-time Performance</h3>
        <p className="card-desc">Lightning-fast responses wrapped in a sleek glassmorphic container that keeps your workflow smooth.</p>
      </div>
      <div className="card">
        <div className="card-icon"><Globe /></div>
        <h3 className="card-title">Global Connectivity</h3>
        <p className="card-desc">Sync across devices and stay connected to your data no matter where you are or what device you use.</p>
      </div>
    </div>

    <div style={{ marginTop: '40px', display: 'flex', gap: '16px' }}>
      <button className="btn btn-primary" onClick={() => setActiveTab('knowledge')}>
        <Zap size={18} /> Upload Knowledge
      </button>
      <button className="btn" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} onClick={() => setActiveTab('chat')}>
        <MessageSquare size={18} /> Start Chatting
      </button>
    </div>
  </div>
);

const dashboardData = [
  { name: 'Mon', queries: 20 },
  { name: 'Tue', queries: 45 },
  { name: 'Wed', queries: 30 },
  { name: 'Thu', queries: 80 },
  { name: 'Fri', queries: 55 },
  { name: 'Sat', queries: 120 },
  { name: 'Sun', queries: 160 },
];

const DashboardView = ({ recentFiles }) => (
  <div className="page-container">
    <div className="page-header">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Overview of your AI usage, interactions, and metrics.</p>
    </div>

    <div className="dashboard-stats">
      <div className="stat-card">
        <div className="stat-value">1,204</div>
        <div className="stat-label">Queries</div>
      </div>
      <div className="stat-card">
        <div className="stat-value text-gradient">84%</div>
        <div className="stat-label">Efficiency</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">3.2s</div>
        <div className="stat-label">Avg Response</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">12</div>
        <div className="stat-label">Active Models</div>
      </div>
    </div>

    <div className="card-grid">
      <div className="card glass-panel" style={{ gridColumn: 'span 2', height: '350px', display: 'flex', flexDirection: 'column' }}>
        <h3 className="card-title" style={{ marginBottom: '20px' }}>Activity Graph</h3>
        <div style={{ flex: 1, width: '100%', height: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dashboardData}>
              <defs>
                <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--brand-secondary)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--brand-secondary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(20, 20, 20, 0.8)', border: '1px solid var(--panel-border)', borderRadius: '12px', backdropFilter: 'blur(10px)' }} 
                itemStyle={{ color: 'var(--text-primary)' }}
              />
              <Area type="monotone" dataKey="queries" stroke="var(--brand-secondary)" strokeWidth={3} fillOpacity={1} fill="url(#colorQueries)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card glass-panel">
        <h3 className="card-title">Recent Files</h3>
        <ul style={{ listStyle: 'none', padding: 0, marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {recentFiles.length === 0 ? (
            <li style={{ padding: '12px', color: 'var(--text-secondary)' }}>No files uploaded yet.</li>
          ) : (
            recentFiles.map((filename, index) => (
              <li key={index} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                {filename}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  </div>
);

const KnowledgeView = ({ recentFiles, setRecentFiles }) => {
  const [uploadStatus, setUploadStatus] = useState('');

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setUploadStatus('Uploading and training...');
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const res = await fetch('http://localhost:8000/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.status === 'success') {
        setUploadStatus(`Success! Trained on ${data.chunks} chunks.`);
        const newFiles = [file.name, ...recentFiles].slice(0, 3);
        setRecentFiles(newFiles);
      } else {
        setUploadStatus('Failed to process document.');
      }
    } catch (err) {
      setUploadStatus('Error connecting to backend.');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title text-gradient">Knowledge Base</h1>
        <p className="page-subtitle">Search through your ingested documents and connected datasets.</p>
      </div>
      
      <div style={{ position: 'relative', maxWidth: '700px', marginBottom: '20px' }}>
        <input type="text" className="search-bar" placeholder="Search for concepts, documents, or data..." style={{ marginBottom: 0 }} />
        <Search style={{ position: 'absolute', right: '20px', top: '24px', color: 'var(--brand-primary)' }} />
      </div>

      <div className="card glass-panel" style={{ maxWidth: '700px', marginBottom: '40px', padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ flex: 1 }}>
          <h3 className="card-title" style={{ marginBottom: '8px' }}>Add Knowledge to Brain</h3>
          <p className="card-desc" style={{ fontSize: '0.9rem' }}>Upload a PDF to digest and make it searchable by the AI.</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
          <label className="btn btn-primary" style={{ cursor: 'pointer' }}>
            <Zap size={18} /> Upload PDF
            <input type="file" accept=".pdf" onChange={handleFileUpload} style={{ display: 'none' }} />
          </label>
          {uploadStatus && <span style={{ fontSize: '0.8rem', color: 'var(--brand-secondary)' }}>{uploadStatus}</span>}
        </div>
      </div>
      
      <div className="card-grid">
        <div className="card">
          <h3 className="card-title">Project Plan</h3>
          <p className="card-desc">Contains requirements, timelines, and milestones for the upcoming AI initiative.</p>
          <div style={{ marginTop: '16px', color: 'var(--brand-secondary)', fontSize: '0.85rem' }}>Updated 2 hours ago</div>
        </div>
      </div>
    </div>
  );
};

const ChatView = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I am Cortex AI. Upload a document in Knowledge, then ask me anything about it here!", sender: "ai" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { id: Date.now(), text: userMsg, sender: 'user' }]);
    setInput('');
    setIsTyping(true);
    
    try {
      const res = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: userMsg })
      });
      
      const data = await res.json();
      setMessages(prev => [...prev, { id: Date.now(), text: data.response || "Sorry, I couldn't process that.", sender: 'ai' }]);
    } catch (err) {
      setMessages(prev => [...prev, { id: Date.now(), text: "Network error connecting to the Cortex Backend.", sender: 'ai' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="page-container chat-container">
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <h1 className="page-title" style={{ fontSize: '2rem' }}>AI Assistant</h1>
      </div>
      
      <div className="chat-history glass-panel" style={{ padding: '24px', marginBottom: '20px' }}>
        {messages.map(msg => (
          <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        {isTyping && (
          <div className="chat-bubble ai" style={{ opacity: 0.7 }}>
            <span className="pulse">Synthesizing...</span>
          </div>
        )}
      </div>
      
      <div className="chat-input-area">
        <input 
          type="text" 
          className="chat-input" 
          placeholder="Ask Cortex AI anything..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button className="chat-send-btn" onClick={handleSend} disabled={isTyping} style={{ opacity: isTyping ? 0.5 : 1 }}>
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

const SettingsView = () => (
  <div className="page-container">
    <div className="page-header">
      <h1 className="page-title">Settings</h1>
      <p className="page-subtitle">Customize your Cortex AI experience to fit your workflow.</p>
    </div>

    <div className="card-grid" style={{ gridTemplateColumns: 'minmax(300px, 1fr)' }}>
      <div className="card glass-panel" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 className="card-title" style={{ marginBottom: '4px' }}>Ambient Theme</h3>
          <p className="card-desc">Toggle the glowing background animations</p>
        </div>
        <div style={{ width: '48px', height: '24px', background: 'var(--brand-primary)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
          <div style={{ position: 'absolute', right: '4px', top: '2px', width: '20px', height: '20px', background: 'white', borderRadius: '50%' }}></div>
        </div>
      </div>

      <div className="card glass-panel" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 className="card-title" style={{ marginBottom: '4px' }}>AI Model</h3>
          <p className="card-desc">Select the default reasoning engine</p>
        </div>
        <select style={{ background: 'rgba(0,0,0,0.5)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', padding: '8px 16px', borderRadius: '8px', outline: 'none' }}>
          <option>Cortex-Pro</option>
          <option>Cortex-Lite</option>
          <option>GPT-4o</option>
        </select>
      </div>

      <div className="card glass-panel" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h3 className="card-title" style={{ marginBottom: '4px' }}>Data Privacy</h3>
          <p className="card-desc">Manage how your data is used for training</p>
        </div>
        <button className="btn btn-primary" style={{ padding: '8px 16px' }}>Manage</button>
      </div>
    </div>
  </div>
);


const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [recentFiles, setRecentFiles] = useState(['Architecture.md', 'Notes.txt']);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeView setActiveTab={setActiveTab} />;
      case 'dashboard': return <DashboardView recentFiles={recentFiles} />;
      case 'knowledge': return <KnowledgeView recentFiles={recentFiles} setRecentFiles={setRecentFiles} />;
      case 'chat': return <ChatView />;
      case 'settings': return <SettingsView />;
      default: return <HomeView setActiveTab={setActiveTab} />;
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'knowledge', label: 'Knowledge', icon: BookOpen },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="app-container">
      {/* Ambient glowing background elements */}
      <div className="ambient-bg">
        <div className="ambient-orb orb-1"></div>
        <div className="ambient-orb orb-2"></div>
        <div className="ambient-orb orb-3"></div>
      </div>

      {/* Sidebar */}
      <div className="sidebar glass-panel">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div className="brand-name text-gradient">Cortex<span style={{ color: 'white' }}>AI</span></div>
        </div>

        <nav className="nav-links">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon className="nav-icon" size={22} />
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="user-profile">
          <div className="user-avatar"></div>
          <div className="user-info">
            <span className="user-name">Alex Researcher</span>
            <span className="user-role">Pro Member</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
