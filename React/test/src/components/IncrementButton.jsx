import React, {useState,useEffect} from 'react'

const IncrementButton = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(count);
  }, [count]);

  return (
    <div>
        
      <p className="font-bold flex justify-center" > {count}</p> 
      <button onClick={() => setCount(count + 1)} className='bg-blue-500 p-3 rounded-lg hover:bg-blue-600 hover:scale-105 transition-transform'>Increment</button>
    </div>

  )

}

export default IncrementButton