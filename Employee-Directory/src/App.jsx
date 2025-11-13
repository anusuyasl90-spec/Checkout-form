import React from 'react';
import Directory from './components/Directory';
import './index.css';

const App = () => {
  const employees = [
    {
      name: 'Alice Johnson',
      title: 'Software Engineer',
      email: 'alice.johnson@example.com',
      profileImageUrl:'icon1.png',
    },
    {
      name: 'Bob Smith',
      title: 'Product Manager',
      email: 'bob.smith@example.com',
      profileImageUrl: 'icon2.avif',
    },
    {
      name: 'Carol Lee',
      title: 'UX Designer',
      email: 'carol.lee@example.com',
      profileImageUrl: 'icon3.png',
    },
  ];

  return (
    <div className="app-container">
      <h1>👥 Employee Directory</h1>
      <Directory employees={employees} />
    </div>
  );
};

export default App;