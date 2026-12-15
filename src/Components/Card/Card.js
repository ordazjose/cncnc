import React from 'react';
import './Card.css';

function Card({ title, valor, description }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{valor}</p>
      <p>{description}</p>
    </div>
  );
}

export default Card;