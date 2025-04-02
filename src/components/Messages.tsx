import React, { useContext, useEffect, useState } from 'react'
import Message from './Message'
import "../Styles/Messages.css"
import { doc, onSnapshot, Timestamp } from 'firebase/firestore'
import { db } from '../FirebaseConfig'
import { ChatContext } from '../ChatContext'

interface MessageType {
    id: string;
    date : Timestamp,
    senderId : string,
    text? : string,
    image? : string,
}

const Messages : React.FC = () => {
  const [messages,setMessages] = useState<MessageType[]>([])
  const {data} = useContext(ChatContext)

  useEffect(()=> {
    if(!data.chatId) return;

    const unsub = onSnapshot(doc(db, "chats", data.chatId), (doc) => {
      doc.exists() && setMessages(doc.data().messages as MessageType[])
    })
    return () => {
      unsub()
    }
    },[data.chatId])
    console.log(messages)
  return (
    <div className='messages'>
      {messages.map((m : MessageType) => {
        return <Message message={m} key={m.id}/>
      })}
    </div>
  )
}

export default Messages
