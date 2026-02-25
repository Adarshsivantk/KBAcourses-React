import React, { useEffect } from 'react'

const ToggleButton = ({isdark, setIsDark}) => { // thi
    useEffect(() => {
        console.log(isdark);
        
        setIsDark(isdark);  
    }, [isdark])
  return (
    <>
      <button onClick={() => setIsDark(!isdark)} className="btn btn-secondary mt-5 bg-green-400 p-3 rounded-lg hover:bg-green-500 transition-colors">Change Mode</button>  
    </>
  )
}

export default ToggleButton