import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Topocourses from './components/Topocourses'
import CourseGrid from './components/CourseGrid'
import coursesData from './assets/data/courses.json'
import AllCoursesButton from './components/AllCoursesButton'
import Homepage from './pages/Homepage.jsx'
import Courses from './pages/Courses.jsx'
import ContactCard from './components/ContactCard.jsx'
import AddCourseForm from './components/AddCourseForm.jsx'
import EditCourse from './pages/EditCourse.jsx'
import NotFound from './components/NotFound.jsx'

function App() {

  return (
    <>
      <Navbar />
      <Homepage/>
      <Courses/>
      <ContactCard/>
      <AddCourseForm/>
      <EditCourse/>
      <NotFound/>
      
    </>
  )
}

export default App
