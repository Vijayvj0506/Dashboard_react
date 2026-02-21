import React from 'react';
import { ShoppingContainer, Wine, FileText, Leaf, ChevronRight } from 'lucide-react';

const CategoryList = () => {
  const categories = [
    { name: 'Plastic', icon: <ShoppingContainer className="text-primary" />, color: '#e7f1ff' },
    { name: 'Glass', icon: <Wine className="text-success" />, color: '#e8f5e9' },
    { name: 'Paper', icon: <FileText className="text-info" />, color: '#e1f5fe' },
    { name: 'Organic', icon: <Leaf className="text-warning" />, color: '#fff8e1' },
  ];

  return (
    <div className="card card-custom h-100">
      <h6 className="fw-bold mb-4">Categories</h6>
      <div className="d-flex flex-column gap-2">
        {categories.map((cat, i) => (
          <div 
            key={i} 
            className="d-flex align-items-center justify-content-between p-3 border rounded-3 category-hover-item"
            style={{ cursor: 'pointer', transition: '0.2s' }}
          >
            <div className="d-flex align-items-center gap-3">
              <div 
                className="rounded-3 d-flex align-items-center justify-content-center" 
                style={{ width: '40px', height: '40px', backgroundColor: cat.color }}
              >
                {cat.icon}
              </div>
              <span className="fw-semibold text-dark">{cat.name}</span>
            </div>
            <ChevronRight size={18} className="text-muted" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;