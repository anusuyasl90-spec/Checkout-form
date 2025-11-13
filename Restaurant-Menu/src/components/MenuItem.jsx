import React from 'react';

const MenuItem = ({ name, price, description, isSpecial }) => {
  return (
    <tr>
      <td>
        {name} {isSpecial && <span role="img" aria-label="special">🔥</span>}
      </td>
      <td>{description}</td>
      <td>{price.toFixed(2)}</td>
    </tr>
  );
};

export default MenuItem;