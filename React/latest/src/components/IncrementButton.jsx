import React, {useState, useEffect, use} from 'react'


const IncrementButton = ({startNumber,incrementNumber=1}) => {

 const [count, setCount] = useState(startNumber)
 const [heading, setHeading] = useState("Hello World")


 useEffect(() => {
    console.log("USeEffect is called",'count is: ',count)
 },[count]) // because backend is not connected, we are using useEffect to see the change in count value in console. Whenever count value changes, useEffect will be called and we can see the updated count value in console.              


 return (

    <button onClick={() => 
        {setCount((count) => count + incrementNumber)

            setHeading("New Heading")
            
            }
            }>
            count is {count} <br />
            heading is {heading}
        </button>


  )
}

export default IncrementButton