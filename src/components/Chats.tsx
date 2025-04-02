import React, { useContext, useEffect, useState } from 'react'  
import "../Styles/Chats.css"
import { AuthContext } from '../AuthContext'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../FirebaseConfig'
import { ChatContext } from '../ChatContext'

interface User {
  uid: string;
  displayName: string;
  photoURL: string;
}

interface ChatData {
  UserInfo: User;
  lastMessage?: { text: string };
  date?: { toDate: () => Date };
}

interface currentUserType{
  currentUser : {
    uid : string
  }
}

type ChatsState = Record<string, ChatData>;

const Chats : React.FC = () => {
  const [chats,setChats] = useState<ChatsState>({})
  const {currentUser} = useContext(AuthContext) as currentUserType
  const {dispatch} = useContext(ChatContext)

  useEffect(() => {
    const getChat = () => {
      const unsub = onSnapshot(doc(db, "userChats", currentUser.uid), (doc) => {
        setChats(doc.data() as ChatsState || {});
      });
  
      return () => {unsub()}
    }
    currentUser.uid && getChat();
  }, [currentUser.uid])

  const handleSelect = (u : User) => {
    dispatch({type: "CHANGE_USER", payload : u})
  }

  return (
    <div className='chats'>
      {Object.entries(chats)?.
      sort((a,b) => (b[1].date?.toDate().getTime() || 0) - (a[1].date?.toDate().getTime() || 0)).
      map((chat) => {
        const time = chat[1].date?.toDate().toLocaleTimeString([],{
          hour : '2-digit',
          minute : '2-digit'
        })
        return(
        <div className="userInfo" key={chat[0]} onClick={() => handleSelect(chat[1].UserInfo)}>
          <div className='userimage-chatinfo'>
        <img src={chat[1].UserInfo.photoURL} alt="" />
        <div className="userChatInfo">
        <span>{chat[1].UserInfo.displayName}</span>
        <p>{chat[1].lastMessage?.text}</p>
        </div>
        </div>
        <div className='date-number'>
          <p>{time}</p>
          <span>1</span>
        </div>
        </div>
        )
      })}
      
    </div>
  )
}

export default Chats;
