import React from 'react'
import { useState } from 'react'
const App = () => {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmivalue, setBmivalue] = useState(0);
  const [message, setMessage] = useState('');
  const bmiCalculator = () => {
    const bmi = (weight / (height * height)).toFixed(2);
    setBmivalue(bmi);
    if (bmi < 18.5) {
      setMessage('Underweight');
    }
    else if (bmi >= 18.5 && bmi <= 24.9) {
      setMessage('Normal weight');
    }
    else if (bmi >= 25 && bmi <= 29.9) {
      setMessage('Overweight');
    }
    else {
      setMessage('Obesity');
    }
    setHeight(0);
    setWeight(0)
  }
  return (
    <div className='h-screen w-screen flex justify-center items-center bg-gradient-to-br from-gray-900 to-black text-white'>
      <div className='md:w-2/8'>
        <h1 className='text-4xl font-bold text-center'>BMI CALCULATOR</h1>
        <div className='rounded-2xl bg-gradient-to-r from-zinc-300 to-slate-300 p-8 mt-8' >
          <div className='flex flex-col '>
            <label htmlFor="wieght" className='text-2xl my-4 text-blue-950 font-bold'>Weight (Kg)</label>
            <input type="number" className='bg-gray-800 rounded-md px-8 py-2' value={weight} onChange={(e) => setWeight(e.target.value)} />
          </div>
          <div className=' flex flex-col '>
            <label htmlFor="height" className='text-2xl my-4 text-blue-950 font-bold'>Height (Mtr)</label>
            <input type="number" className='bg-gray-800 rounded-md px-8 py-2' value={height} onChange={(e) => setHeight(e.target.value)} />
          </div>
          <div>
            <button className='bg-blue-600 mt-8 w-full text-2xl py-2 rounded-md' onClick={bmiCalculator}>Calculate</button>
          </div>
        </div>
        <div className='mt-8 text-2xl bg-gray-800 rounded-md px-8 py-8 '>
          <h2 className='text-center'>BMI Value : {bmivalue?bmivalue:"Value Pending..."}</h2>
          <h2 className='text-center'>{bmivalue ? message : "Calculation Pending..."}</h2>
        </div>
      </div>



    </div>
  )
}

export default App