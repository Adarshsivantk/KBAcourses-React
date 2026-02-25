import React from 'react'
import Demo from '../components/Demo.jsx'
import Card from '../components/Card.jsx'
import IncrementButton from '../components/IncrementButton.jsx'
import ToggleButton from '../components/ToggleButton.jsx'
import Card2 from '../components/Card2.jsx'
const HomePage = () => {
  const cardsData = [
    { id: 1, 
      title: 'Card 1', 
      text: 'This is the content of Card 1.',
      customClasses: 'bg-blue-100 text-blue-800' 
    },

    { id: 2, 
      title: 'Card 2', 
      text: 'This is the content of Card 2.',
      customClasses: 'bg-green-100 text-green-800' 
    },

    { id: 3, 
      title: 'Card 3', 
      text: 'This is the content of Card 3.',
      customClasses: 'bg-yellow-100 text-yellow-800' 
    },

    {
      id: 4,
      title: 'Card 4',
      text: 'This is the content of Card 4.',
      customClasses: 'bg-red-100 text-red-800'
    }
    
  ];

  return (
    
    <>
    <h1 className="text-5xl font-bold text-center mt-10">Welcome to the Homepage</h1>
    <div className='container mx-auto grid grid-cols-2 justify-center '>
         
            {/* <Card /> */}
            {/* <IncrementButton /> */}
            {
              cardsData.map(card => (
                <Card2 
                      key={card.id} 
                      title={card.title} 
                      text={card.text} 
                      customClasses={card.customClasses} 
                />
              ))
            }
   
    </div>
    </>
  )
}

export default HomePage