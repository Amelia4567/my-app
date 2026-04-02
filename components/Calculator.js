import { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');

  const handleDigit = (digit) => {
    setDisplay(prev => prev === '0' ? String(digit) : prev + digit);
  };

  const handleOperator = (op) => {
    setDisplay(prev => prev + op);
  };

  const handleEquals = () => {
    try {
      const result = eval(display);
      setDisplay(String(result));
    } catch {
      setDisplay('Error');
    }
  };

  const handleClear = () => {
    setDisplay('0');
  };

  const handleE = () => {
    setDisplay(prev => prev + 'E');
  };

  const btnStyle = {
    width: '60px', height: '60px', fontSize: '1.2rem',
    margin: '4px', cursor: 'pointer', borderRadius: '8px',
    border: '1px solid #ccc', background: '#f0f0f0',
  };
  const opStyle = { ...btnStyle, background: '#f9a825', color: '#fff', border: 'none' };
  const eqStyle = { ...btnStyle, background: '#1565c0', color: '#fff', border: 'none' };
  const clrStyle = { ...btnStyle, background: '#c62828', color: '#fff', border: 'none' };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '100vh', fontFamily: 'monospace'
    }}>
      <div style={{
        background: '#1a1a2e', borderRadius: '16px', padding: '24px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
      }}>
        <h2 style={{ color: '#fff', textAlign: 'center', marginBottom: '12px' }}>Calculator</h2>

        <input
          readOnly
          value={display}
          data-testid="display"
          style={{
            width: '100%', padding: '12px', fontSize: '1.5rem', textAlign: 'right',
            borderRadius: '8px', border: 'none', background: '#0f3460', color: '#e0e0e0',
            marginBottom: '12px', boxSizing: 'border-box'
          }}
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 60px)', gap: '4px' }}>
          <button style={clrStyle} onClick={handleClear}>C</button>
          <button style={opStyle} onClick={() => handleOperator('/')}>/</button>
          <button style={opStyle} onClick={() => handleOperator('*')}>*</button>
          <button style={opStyle} onClick={() => handleOperator('-')}>-</button>

          <button style={btnStyle} onClick={() => handleDigit(7)}>7</button>
          <button style={btnStyle} onClick={() => handleDigit(8)}>8</button>
          <button style={btnStyle} onClick={() => handleDigit(9)}>9</button>
          <button style={opStyle} onClick={() => handleOperator('+')}>+</button>

          <button style={btnStyle} onClick={() => handleDigit(4)}>4</button>
          <button style={btnStyle} onClick={() => handleDigit(5)}>5</button>
          <button style={btnStyle} onClick={() => handleDigit(6)}>6</button>
          <button style={{ ...btnStyle, background: '#7b1fa2', color: '#fff', border: 'none' }} onClick={handleE}>E</button>

          <button style={btnStyle} onClick={() => handleDigit(1)}>1</button>
          <button style={btnStyle} onClick={() => handleDigit(2)}>2</button>
          <button style={btnStyle} onClick={() => handleDigit(3)}>3</button>
          <button style={eqStyle} onClick={handleEquals}>=</button>

          <button style={{ ...btnStyle, gridColumn: 'span 3' }} onClick={() => handleDigit(0)}>0</button>
        </div>
      </div>
    </div>
  );
}