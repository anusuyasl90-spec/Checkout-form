import React from 'react';

const EmployeeCard = ({ name, title, email, imageUrl }) => {
  return (
    <div className="employee-card">
      <img src={imageUrl} alt={`${name}'s profile`} className="profile-img" />
      <h3>{name}</h3>
      <p>{title}</p>
      <a href={`mailto:${email}`}>{email}</a>
    </div>
  );
};

export default EmployeeCard;