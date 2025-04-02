import React, { useContext, useEffect, useRef } from 'react'
import "../Styles/Message.css"
import { AuthContext } from '../AuthContext';
import { Timestamp } from 'firebase/firestore';

interface Message {
  id: string;
  date : Timestamp,
  senderId : string,
  text? : string,
  image? : string,
}

interface MessageProps{
  message : Message,
}

interface CurrentUserType{
  currentUser : {
    uid : string,
    photoURL : string,
    displayName : string
  }
}
const Message : React.FC<MessageProps>  = ({message}) => {
  const {currentUser} = useContext(AuthContext) as CurrentUserType;
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    ref.current?.scrollIntoView({behavior : "smooth"})
  },[message])

  const time = message.date?.toDate?.().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`message ${message.senderId === currentUser.uid && "owner"}`}>
      <div className="messageContent" ref={ref}>
        {message.text && 
        <div className="text-content">
        <span>{message.text}</span>
        <div>
        <p>{time}</p>
        </div>
        </div>}
        {message.image && <img src={message.image} alt="" />}
      </div>
    </div>
  )
}

export default Message
