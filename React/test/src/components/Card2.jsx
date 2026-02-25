import React, { useState } from 'react'

const Card2 = ({ title, text, customClasses }) => {
  const [likes, setLikes] = useState(0)
  const [darkMode, setDarkMode] = useState(false)

  const darkModeStyle = darkMode
    ? { backgroundColor: '#1f2937', color: '#fff' }
    : { backgroundColor: '#ffffff', color: '#000' }

  const titleColor = darkMode ? 'text-white': 'text-black'

  return (
    <div
      className={`w-96 h-60 rounded-lg shadow-lg p-5 m-5 transition-colors duration-300 ${customClasses}`}
      style={darkModeStyle}
    >
      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(prev => !prev)}
        aria-label="Toggle Dark Mode"
        style={{
          width: 24,
          height: 24,
          backgroundColor: darkMode ? '#fff' : '#000',
          WebkitMask: `url(${
            darkMode
              ? 'https://img.icons8.com/material-outlined/24/FFFFFF/sun--v1.png'
              : 'https://img.icons8.com/material-rounded/24/do-not-disturb-2.png'
          }) no-repeat center / contain`,
          mask: `url(${
            darkMode
              ? 'https://img.icons8.com/material-outlined/24/FFFFFF/sun--v1.png'
              : 'https://img.icons8.com/material-rounded/24/do-not-disturb-2.png'
          }) no-repeat center / contain`,
          border: 'none',
          cursor: 'pointer'
        }}
      />

      {/* Title */}
      <h2 className={`${titleColor} font-bold text-xl`}>
        {title}
      </h2>

      <p className={`${titleColor} mt-2`}>
        {text}
      </p>

      {/* Like Button */}
     <div className="flex items-center mt-22"> <button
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
      /> &nbsp;&nbsp;
      {likes}
      </div>
    </div>
  )
}

export default Card2
