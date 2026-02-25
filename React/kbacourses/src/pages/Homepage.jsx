import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Topocourses from '../components/Topocourses.jsx'
import CourseGrid from '../components/CourseGrid.jsx'
import AllCoursesButton from '../components/AllCoursesButton.jsx'
import coursesData from '../assets/data/courses.json'
const Homepage = () => {
  return (
    <>
      
      <Hero/>
      <Topocourses/>
      <CourseGrid courses={coursesData}/> {/* Pass the courses data as a prop to CourseGrid */ }
      <AllCoursesButton/>
    </>
  )
}

export default Homepage