import React,{useState} from 'react'
import rp from '../assets/images/rp.png'

const CourseCard = ({course}) => { 

    const [showFullDescription, setShowFullDescription] = useState(false);

    const description = showFullDescription ? course.description : course.description.substring(0,70) + '...';


  return (
    <div className=' bg-purple-100  rounded-md shadow-2xl flex flex-col items-center justify-center mx-5 my-5 py-10 transition-transform duration-300 ease-in-out transform hover:scale-105 group'>
            <h2 className=' font-bold text-lg text-purple-900 '>{course.title}</h2>

            <img src={rp} alt="course thumbnail" className='w-80 h-40 ' />
            
                <div className='text-black transition-colors duration-300 ease-in-out group-hover:my-2 mx-5'>{description}</div>
           
            
            <button className='flex flex-col w-full px-3 text-purple-400 hover:text-purple-700 transition-colors duration-300'
            onClick={() => setShowFullDescription(!showFullDescription)} >
                {showFullDescription ? 'Show Less' : 'Show More'}
            </button>

            <a href="#" className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 self-start mx-5">Learn More</a>
        </div>
  )
}

export default CourseCard