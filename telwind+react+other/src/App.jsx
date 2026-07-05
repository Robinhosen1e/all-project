
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './component/daisy/daisyNav'
import Navber from './component/navber/navber'
import PricingOptions from './component/pricingOptions/PricingOptions'
import ResultChart from './component/result Chart/ResultChart'
import axios from 'axios'
import MarksChart from './component/MarksChart.jsx/MarksChart'


const pricingPromise = fetch('PricingData.json')
      .then(res => res.json());

      const marksPromise = axios.get('marksData.json')


function App() {


  return (
    <>
      <header>
        <Navber></Navber>
        {/* <DaisyNav></DaisyNav> */}
      </header>



      <main>
        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>
}>
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>
        
        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
        <MarksChart marksPromise={marksPromise}>

        </MarksChart>
        </Suspense>

        <ResultChart></ResultChart>
      </main>


      

    </>
  )
}

export default App
