import React from 'react';
import Sum from './sum.jsx';

function App() {
  const[count, setCount] = React.useState(1000);

  return (
    <div>
      <h1>Counter:{count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
       <Sum props ={count}></Sum> 
    </div>
  );
}

export default App;