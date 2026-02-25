import React from 'react'
import ToggleButton from './ToggleButton'
import IncrementButton from './IncrementButton'

const Card = () => {
  const [isdark, setIsDark] = React.useState(false);
  return (
    <>  
    <div className={`w-96 h-60 rounded-lg shadow-lg p-5 ${isdark ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}> 
    <ToggleButton isdark={isdark} setIsDark={setIsDark}/>
    
    <button
  onClick={() => setLikes(prev => prev + 1)}
  style={{
    width: 24,
    height: 24,
    backgroundColor: '#FA5252',
    WebkitMask: `url(https://img.icons8.com/ios-glyphs/30/FA5252/like--v1.png) no-repeat center`,
    mask: `url(https://img.icons8.com/ios-glyphs/30/FA5252/like--v1.png) no-repeat center`,
    border: 'none',
    cursor: 'pointer'
  }}
/>
    </div>
 
    
    </>
  )
}

export default Card