import React from 'react'
import { Logos } from '../components/Logos'
import IncrementButton from '../components/IncrementButton'


const HomePage = () => {
  return (
    <>

    <Logos/>
    <IncrementButton startNumber={1} incrementNumber={100}/> &nbsp; &nbsp;
    <IncrementButton startNumber={10} incrementNumber={1}/> &nbsp; &nbsp;
    <IncrementButton startNumber={100} incrementNumber={10}/> &nbsp; &nbsp;


    </>
  )
}

export default HomePage