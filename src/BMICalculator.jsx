import React, { useState } from 'react';

const BmiCalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmivalue, setBmivalue] = useState(null);
  const [message, setMessage] = useState('');
  const [color, setColor] = useState('');

  const calculateBmi = () => {
    if (!weight || !height || height <= 0) {
      setMessage("Please enter valid weight and height.");
      setBmivalue(null);
      setColor('text-red-500');
      return;
    }

    const bmi = (weight / (height * height)).toFixed(2);
    setBmivalue(bmi);

    if (bmi < 18.5) {
      setMessage('Underweight');
      setColor('text-yellow-400');
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      setMessage('Normal weight');
      setColor('text-green-400');
    } else if (bmi >= 25 && bmi <= 29.9) {
      setMessage('Overweight');
      setColor('text-orange-400');
    } else {
      setMessage('Obesity');
      setColor('text-red-500');
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-900 via-gray-900 to-black text-white px-4">
      <div className="w-full mb-3 mt-3 max-w-md bg-gray-900/70 backdrop-blur-lg rounded-3xl shadow-2xl p-5 border border-gray-700">
        <h1 className="text-3xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 drop-shadow-lg">
          BMI Calculator
        </h1>

        <div className="mt-8 space-y-4">
          <div>
            <label className="text-lg font-semibold text-gray-300">
              Weight (Kg)
            </label>
            <input
              type="number"
              className="mt-2 w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Enter your weight"
            />
          </div>

          <div>
            <label className="text-lg font-semibold text-gray-300">
              Height (Meters)
            </label>
            <input
              type="number"
              className="mt-2 w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="Enter your height"
            />
          </div>

          <button
            className="w-full py-3 text-lg font-bold bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg hover:scale-105 transform transition-all duration-300"
            onClick={calculateBmi}
          >
            Calculate
          </button>
        </div>

<div className="mt-10 bg-gray-900/60 rounded-2xl p-6 shadow-lg text-center transition-all duration-500 border border-gray-700">
  {bmivalue ? (
    <div className="animate-fadeIn">
      <h2 className={`text-2xl font-bold ${color} mb-2`}>
        {message === 'Underweight' && '⚠️'}
        {message === 'Normal weight' && '✅'}
        {message === 'Overweight' && '⚡'}
        {message === 'Obesity' && '🚨'} {message}
      </h2>

      <span className="inline-block px-4 py-2 rounded-full text-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md">
        BMI: {bmivalue}
      </span>

      <p className="mt-4 text-gray-300 text-sm leading-relaxed">
        {message === 'Underweight' &&
          'Your BMI indicates that you are below the healthy weight range. Consider a balanced diet and consult a healthcare provider.'}
        {message === 'Normal weight' &&
          'Great! Your BMI is within the healthy range. Maintain your balanced diet and active lifestyle.'}
        {message === 'Overweight' &&
          'Your BMI is slightly above the healthy range. Regular exercise and mindful eating may help.'}
        {message === 'Obesity' &&
          'Your BMI is in the obesity range. It is advisable to seek medical guidance for a healthy lifestyle.'}
      </p>
    </div>
  ) : (
    <div className="text-gray-400 animate-pulse">
      <h2 className="text-2xl font-bold">Value Pending...</h2>
      <p className="mt-2 text-lg">Calculation Pending...</p>
    </div>
  )}
</div>

      </div>
    </div>
  );
};

export default BmiCalculator;
