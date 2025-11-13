import React from 'react';
import EmployeeCard from './EmployeeCard';

const Directory = ({ employees }) => {
  return (
    <div className="directory-grid">
      {employees.map((emp, index) => (
        <EmployeeCard
          key={index}
          name={emp.name}
          title={emp.title}
          email={emp.email}
          imageUrl={emp.profileImageUrl}
        />
      ))}
    </div>
  );
};

export default Directory;