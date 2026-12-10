import { useMemo, useState } from 'react'

function App() {
  const [count,setCount]=useState(0)
  const [num,setNum]=useState(1000)
  const primeCount=useMemo(() => {
        let countOfPrimes = 0
    for (let i=2;i<=num;i++) {
      let isPrime=true
      for (let j=2;j<=Math.sqrt(i);j++) {
        if (i%j===0){
          isPrime=false
          break
        }
      }
      if(isPrime){
        countOfPrimes++
      }
    }
    return countOfPrimes
  },[num])
  return(
    <>
    <h1>Count {count}</h1>
    <button onClick={()=>setCount(count+1)}>increase</button>
    <h1>Primes: {primeCount}</h1>
    <button onClick={()=>setNum(num+1000)}>increase num</button>
    </>
  )
}

     export default App