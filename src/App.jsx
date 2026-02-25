import { useState } from 'react'
import reactLogo from '/react.svg'
import './App.css'
import Image from './components/Image'
import Leaf from '/src/assets/Leaf.jpg'
import Himalya from '/src/assets/Himalya.jpg'
import Flex from './components/Flex'
import Heading from './components/Heading'
import Container from './components/Container'
import { AiFillAndroid } from "react-icons/ai";
import { AiFillCar } from "react-icons/ai";
import { BsAirplaneEnginesFill } from "react-icons/bs";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Container>
        <Heading props={'Image with flex & icons'} />
        
        <Flex className='justify-between'>
          <Image imgSrc={Leaf} />
          <Image imgSrc={Himalya} />
        </Flex>

        <br />
        <br />
        <br />

        <Flex className={'justify-evenly'}>
          <AiFillCar className='text-gray-700 text-9xl'/>
          <AiFillAndroid className='text-green-500 text-9xl'/>
          <BsAirplaneEnginesFill className='text-gray-800 text-9xl'/>
        </Flex>
      </Container>
    </>

  )
}

export default App
