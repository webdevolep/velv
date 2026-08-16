import React from 'react';

const categories = [
  'Для дома',
  'Косметика',
  'Для авто',
  'Оборудование',
  'Бытовая химия',
  'Наборы'
];

const CategoryList = () => {
  return (
    <div className="container">
      <div className="categories-grid">
        {categories.map((cat, idx) => (
          <div key={idx} className="category-card">
            {cat}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;