//import { useState } from 'react'
import { Suspense } from 'react';
import './App.css'
import Countries from './Components/Countries/Countries'
import Country from './Components/Country/Country'

const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json());


function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      <Suspense fallback={<h3>Data is loading..... Wait for a sec.... !!!</h3>}>
        <Countries countriesPromise={countriesPromise}></Countries>
     </Suspense>
    </>
  )
}

export default App
