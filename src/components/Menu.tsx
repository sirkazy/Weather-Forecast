import React, { useContext } from 'react'
import "../Styles/Menu.css"
import menu from "../assets/menu.png"
import messages from "../assets/messages.png"
import phone from "../assets/phone.png"
import darkmode from "../assets/darkmode-toggle.png"
import settings from "../assets/settings.png"
import {AuthContext} from "../AuthContext"

interface CurrentUserType{
  currentUser : {
    uid : string,
    photoURL : string,
    displayName : string
  }
}

const Menu : React.FC = () => {
    const {currentUser} = useContext(AuthContext) as CurrentUserType
  return (
    <div className='menu'>
    <div className="menu-top">
      <img src={menu} className="menu-icon" alt="" />
      <img src={messages} className="messages-icon" alt="" />
      <img src={phone} className="phone" alt="" />
      </div>
      <div className="menu-bottom">
      <img src={darkmode} className="darkmode" alt="" />
      <img src={settings} className="settings" alt="" />
      <img src={currentUser.photoURL} className='user-image' alt="" />
      </div>
    </div>
  )
}

export default Menu
