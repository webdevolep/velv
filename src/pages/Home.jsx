import React from 'react';
import BannerSlider from '../components/BannerSlider';
import CategoryList from '../components/CategoryList';
import ProductCard from '../components/ProductCard';

const demoProducts = [
  { id: 1, title: 'Гель-концентрат VELV Color 5L', price: '120 000', oldPrice: '150 000', discount: 20 },
  { id: 2, title: 'Чистящее средство VELV Gloss 600ml', price: '35 000', oldPrice: '45 000', discount: 22 },
  { id: 3, title: 'Средство VELV Антижир 600ml', price: '40 000', oldPrice: '50 000', discount: 20 },
  { id: 4, title: 'Кондиционер для белья VELV 5L', price: '90 000', oldPrice: '110 000', discount: 18 }
];

const Home = () => {
  return (
    <div>
      <BannerSlider />
      <CategoryList />
      <div className="container">
        <h2>Популярные товары</h2>
        <div className="products-grid">
          {demoProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;