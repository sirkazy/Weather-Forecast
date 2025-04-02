import React, { useContext } from 'react'
import "../Styles/Chat.css"
import Messages from "./Messages"
import Search from "../assets/search.png"
import Phone from "../assets/Phone.png"
import Input from './Input'
import { ChatContext } from '../ChatContext'
import { Link } from 'react-router-dom'

const Chat : React.FC = () => {
  const {data} = useContext(ChatContext)
  console.log(data)
  return (
    <div className='chat'>
      <div className="chatInfo">
        <div className="userimagename">
        <img src={data.user?.photoURL} alt="" />
        <span>{data.user?.displayName}</span>
        </div>
        <div className="chatIcons">
          <img className="search" src={Search} alt="" />
          <Link to="/call"><img className="phone" src={Phone} alt="" /></Link>
        </div>
      </div>
      <Messages/>
      <Input/>
    </div>
  )
}

export default Chat
