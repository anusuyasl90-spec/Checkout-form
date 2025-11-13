import React from 'react';
import MenuSection from './components/MenuSection';
import './index.css';

const App = () => {
  const menuData = {
    Appetizers: [
      { name: 'Spring Rolls', price: 5.99, description: 'Crispy veggie rolls', isSpecial: false },
      { name: 'Spicy Wings', price: 7.99, description: 'Hot and tangy wings', isSpecial: true },
    ],
    'Main Courses': [
      { name: 'Grilled Salmon', price: 15.99, description: 'Served with lemon butter sauce', isSpecial: false },
      { name: 'Fiery Chicken Curry', price: 13.49, description: 'Bold Indian spices', isSpecial: true },
    ],
  };

  return (
    <div className="menu-board">
      <h1>🍴 Restaurant Menu</h1>
      {Object.entries(menuData).map(([category, items]) => (
        <MenuSection key={category} categoryTitle={category} items={items} />
      ))}
    </div>
  );
};


export default App;