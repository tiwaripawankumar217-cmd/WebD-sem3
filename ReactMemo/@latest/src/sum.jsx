import React from 'react';
const Sum = React.memo(function Sum() {
  console.log('Sum is rendering');
  let sum=0;
  for (let i=0;i<1000;i++){
    sum += i;
  }
  return <h1>Sum: {sum}</h1>;
});

export default Sum;