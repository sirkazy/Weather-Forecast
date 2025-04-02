import React from 'react'
import Sidebar from '../components/Sidebar'
import Chat from '../components/Chat'
import '../styles/Home.css'
import Menu from '../components/Menu'

const Home : React.FC = () => {
  return (
    <div className='home'>
      <div className="homecontainer">
        <Menu/>
       <Sidebar/>
       <Chat/>
      </div>  
    </div>
  )
}

export default Home
