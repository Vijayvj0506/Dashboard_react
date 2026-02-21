import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { 
  LayoutDashboard, Users, UserCheck, Grid, ListOrdered, 
  FileText, HelpCircle, LogOut, Menu, X, Search, Bell, 
  ChevronDown, ShoppingBasket, Wine, Leaf, ChevronRight, Package 
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar 
} from 'recharts';

const CategoryList = () => {
  const categories = [
    { name: 'Plastic', icon: <ShoppingBasket size={18} className="text-primary" />, color: '#e7f1ff' },
    { name: 'Glass', icon: <Wine size={18} className="text-success" />, color: '#e8f5e9' },
    { name: 'Paper', icon: <Package size={18} className="text-info" />, color: '#e1f5fe' },
    { name: 'Organic', icon: <Leaf size={18} className="text-warning" />, color: '#fff8e1' },
  ];

  return (
    <div className="card card-custom shadow-sm border-0">
      <h6 className="fw-bold mb-3">Categories</h6>
      <div className="d-flex flex-column gap-2">
        {categories.map((cat, i) => (
          <div key={i} className="d-flex align-items-center justify-content-between p-2 border rounded-3 bg-white">
            <div className="d-flex align-items-center gap-3">
              <div className="rounded-3 d-flex align-items-center justify-content-center" style={{ width: '38px', height: '38px', backgroundColor: cat.color }}>
                {cat.icon}
              </div>
              <span className="small fw-medium text-dark">{cat.name}</span>
            </div>
            <ChevronRight size={14} className="text-muted" />
          </div>
        ))}
      </div>
    </div>
  );
};

const Sidebar = ({ isOpen, toggleSidebar, activeItem, setActiveItem }) => {
  const menuItems = [
    { icon: <LayoutDashboard size={20}/>, label: 'Dashboard' },
    { icon: <Users size={20}/>, label: 'Customers' },
    { icon: <UserCheck size={20}/>, label: 'Vendors' },
    { icon: <Grid size={20}/>, label: 'Categories' },
    { icon: <ListOrdered size={20}/>, label: 'Subscriptions' },
    { icon: <FileText size={20}/>, label: 'Orders' },
    { icon: <Grid size={20}/>, label: 'CMS' },
  ];

  return (
    <>
      {isOpen && <div className="overlay" onClick={toggleSidebar}></div>}
      <div className={`sidebar ${isOpen ? 'show' : ''}`}>
        <div className="mb-4 px-2 d-flex justify-content-between align-items-center">
          <div className="bg-warning rounded-pill py-2 px-4 text-white fw-bold">Logo</div>
          <button className="btn d-lg-none p-0" onClick={toggleSidebar}><X /></button>
        </div>
        <nav className="flex-grow-1">
          {menuItems.map((item, index) => (
            <a key={index} href="#" className={`nav-link ${activeItem === item.label ? 'active' : ''}`}
               onClick={(e) => { 
                 e.preventDefault(); 
                 setActiveItem(item.label); 
                 if(window.innerWidth < 992) toggleSidebar(); 
               }}>
              {item.icon} <span className="fw-medium">{item.label}</span>
            </a>
          ))}
        </nav>
        <div className="mt-auto border-top pt-3">
          <a href="#" className="nav-link"><HelpCircle size={18}/> <span>Help</span></a>
          <a href="#" className="nav-link"><LogOut size={18}/> <span>Logout</span></a>
        </div>
      </div>
    </>
  );
};

function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Dashboard');
  const [activeTab, setActiveTab] = useState('Total Users');

  const lineData = [
    { name: 'Jan', users: 15, vendors: 10 }, { name: 'Feb', users: 10, vendors: 22 },
    { name: 'Mar', users: 25, vendors: 18 }, { name: 'Apr', users: 12, vendors: 15 },
    { name: 'May', users: 18, vendors: 12 }, { name: 'Jun', users: 20, vendors: 20 },
    { name: 'Jul', users: 24, vendors: 19 },
  ];

  const barData = [
    { name: 'Jan', val: 20 }, { name: 'Feb', val: 25 }, { name: 'Mar', val: 22 },
    { name: 'Apr', val: 28 }, { name: 'May', val: 10 }, { name: 'Jun', val: 25 },
  ];

  return (
    <div className="dashboard-wrapper">
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} 
        activeItem={activeItem} 
        setActiveItem={setActiveItem} 
      />
      
      <main className="main-content">
          <header className="d-flex justify-content-between align-items-center mb-4">
            <div className="d-flex align-items-center gap-3">
              <button className="btn d-lg-none p-0" onClick={() => setSidebarOpen(true)}><Menu /></button>
              <h4 className="fw-bold mb-0">Dashboard</h4>
            </div>
            <div className="d-none d-md-flex align-items-center gap-3">
              <Search size={20} className="text-secondary" />
              <Bell size={20} className="text-secondary" />
              <div className="d-flex align-items-center gap-2 border-start ps-3">
                <img src="https://i.pravatar.cc/35?u=1" className="rounded-circle" alt="admin" />
                <span className="small fw-bold">Super Admin</span>
                <ChevronDown size={14} />
              </div>
            </div>
          </header>

          <div className="mb-4">
            <button className="btn btn-sm btn-white border bg-white rounded-3 dropdown-toggle px-3 shadow-sm fw-medium">Today</button>
          </div>

          {/* Stats Cards */}
          <div className="row g-3 mb-4">
            {[
              { t: 'Subscription Rate', v: '721K', p: '+11.01%', c: '#FFF9EF', up: true },
              { t: 'Total Earning', v: '367K', p: '-0.03%', c: '#F0F7FF', up: false },
              { t: 'New Users', v: '1,156', p: '+15.03%', c: '#FFF9EF', up: true },
              { t: 'New Vendor', v: '239K', p: '+0.08%', c: '#F5FAFF', up: true }
            ].map((s, i) => (
              <div key={i} className="col-12 col-sm-6 col-md-3">
                <div className="card border-0 p-3 rounded-4 shadow-sm" style={{ background: s.c }}>
                  <p className="text-secondary mb-1" style={{fontSize: '0.75rem'}}>{s.t}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0">{s.v}</h5>
                    <span className={`fw-bold ${s.up ? 'text-success' : 'text-danger'}`} style={{fontSize: '0.7rem'}}>{s.p}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="row g-3 mb-4">
            <div className="col-xl-9">
              <div className="card card-custom shadow-sm border-0">
                <div className="d-flex gap-4 mb-3 border-bottom pb-2">
                  {['Total Users', 'Total Vendors', 'Total Subscription'].map(tab => (
                    <span key={tab} 
                      className={`pb-2 small ${activeTab === tab ? 'fw-bold border-bottom border-primary border-2' : 'text-muted'}`} 
                      style={{cursor: 'pointer'}} 
                      onClick={() => setActiveTab(tab)}>{tab}</span>
                  ))}
                </div>
                <div className="chart-container" style={{ height: 320 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={lineData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#8e95a2', fontSize: 11}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#8e95a2', fontSize: 11}} />
                      <Tooltip />
                      <Line type="monotone" dataKey="users" stroke="#0d6efd" strokeWidth={3} dot={false} />
                      <Line type="monotone" dataKey="vendors" stroke="#f59e0b" strokeWidth={3} dot={{r: 4, fill: '#fff', strokeWidth: 2}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            <div className="col-xl-3">
              <CategoryList />
            </div>
          </div>

          {/* Bottom Chart */}
          <div className="row g-3">
            <div className="col-12">
              <div className="card card-custom shadow-sm border-0">
                <h6 className="fw-bold mb-3">Total Earnings</h6>
                <div className="chart-container" style={{ height: 260 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#8e95a2', fontSize: 11}} />
                      <YAxis axisLine={false} tickLine={false} unit="M" tick={{fill: '#8e95a2', fontSize: 11}} />
                      <Bar dataKey="val" fill="#0d6efd" radius={[8, 8, 0, 0]} barSize={45} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
      </main>
    </div>
  );
}

export default App;