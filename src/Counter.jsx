import { useState, useEffect } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count > 0 && count % 3 === 0) {
      alert(`The current number ${count} is divisible by 3`);
    }
  }, [count]);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Counter Application</h2>
      <p>Current Count: <strong>{count}</strong></p>
      <button onClick={handleIncrement}>Increase Count</button>
    </div>
  );
}
