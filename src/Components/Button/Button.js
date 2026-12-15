import React from 'react';
import './Button.css';

function Button({ children = 'Button', onClick }) {
  return (
    <button className="btn" onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;