import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, UserCheck, Grid, ListOrdered, 
  FileText, HelpCircle, LogOut, X 
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  // State to track which menu item is currently active
  const [activeItem, setActiveItem] = useState('');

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
        <div className="d-flex justify-content-between align-items-center mb-5 px-2">
          <div className="bg-warning rounded-pill py-2 px-4 text-white fw-bold shadow-sm">
            Logo
          </div>
          <button className="btn d-lg-none" onClick={toggleSidebar}><X /></button>
        </div>
        
        <nav className="flex-grow-1">
          {menuItems.map((item, index) => (
            <a 
              key={index} 
              href="#" 
              /* Apply active class if label matches state */
              className={`nav-link ${activeItem === item.label ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveItem(item.label);
                if(window.innerWidth < 992) toggleSidebar(); // Auto-close on mobile
              }}
            >
              {item.icon} 
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="mt-auto border-top pt-3">
          <a href="#" className="nav-link"><HelpCircle size={20}/> Help</a>
          <a href="#" className="nav-link"><LogOut size={20}/> Logout</a>
        </div>
      </div>
    </>
  );
};

export default Sidebar;