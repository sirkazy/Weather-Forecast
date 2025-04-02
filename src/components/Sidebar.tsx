import React from 'react'
import Search from "./Search"
import "../Styles/Sidebar.css"
import Chats from './Chats'

const Sidebar : React.FC = () => {
  return (
    <div className='sidebar'>
      <Search/>
      <Chats/>
    </div>
  )
}

export default Sidebar;
