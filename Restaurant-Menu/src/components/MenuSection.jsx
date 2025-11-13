import React from 'react';
import MenuItem from './MenuItem';

const MenuSection = ({ categoryTitle, items }) => {
  return (
    <div className="menu-section">
      <h2>{categoryTitle}</h2>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Description</th>
            <th>Price ($)</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <MenuItem
              key={index}
              name={item.name}
              price={item.price}
              description={item.description}
              isSpecial={item.isSpecial}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MenuSection;