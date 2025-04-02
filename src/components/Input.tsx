import React, { useContext, useState } from 'react'
import "../Styles/Input.css"
import sticker from "../assets/sticker.png"
import { ChatContext } from '../ChatContext'
import { AuthContext } from '../AuthContext'
import { arrayUnion, doc, serverTimestamp, Timestamp, updateDoc } from 'firebase/firestore'
import { db } from '../FirebaseConfig'
import {v4 as uuid} from "uuid"
import add from "../assets/Add.svg"
import send from "../assets/paper-airplane.png"

interface currentUserType{
  currentUser : {
    uid :string,
  }
}

interface User {
  uid: string;
  displayName: string;
  photoURL: string;
}

interface ChatContextType{
  data : {
    user: User | null;
    chatId: string;
  }
}

const Input : React.FC = () => {
  const [text,setText] = useState<string>("")
  const [image,setImage] = useState<File | null>(null)
  const {data} = useContext(ChatContext) as ChatContextType
  const {currentUser} = useContext(AuthContext) as currentUserType

  const enterkey = (e : React.KeyboardEvent<HTMLInputElement>) => {
    if (e.code === "Enter") {
      handleSend();
    }
  };

  const handleSend = async () => {
    try {
      let photoURL: string | null = null;
      if (image) {
        const uploadImageToCloudinary = async (file: File): Promise<string | null> => {
          const formData = new FormData();
          formData.append("file", file);
          formData.append("upload_preset", "chatapp");
          formData.append("cloud_name", "dceyw053f");

          const response = await fetch(
            "https://api.cloudinary.com/v1_1/dceyw053f/image/upload",
            {
              method: "POST",
              body: formData,
            }
          );
          const data = await response.json();
          return data.secure_url;
        };

        photoURL = await uploadImageToCloudinary(image);
      }

      await updateDoc(doc(db, "chats", data.chatId), {
        messages: arrayUnion({
          id: uuid(),
          text,
          senderId: currentUser.uid,
          date: Timestamp.now(),
          ...(photoURL && { photoURL }),
        }),
      });

      await updateDoc(doc(db, "userChats", currentUser.uid), {
        [`${data.chatId}.lastMessage`]: { text },
        [`${data.chatId}.date`]: serverTimestamp(),
      });

      setText("");
      setImage(null);
    } catch (err) {
      console.error("Message send failed:", err);
    }
  };
  
  return (
    <div className='input'>
      <div className="add">
      <label htmlFor="attach">
        <input style= {{display : "none"}} type="file" id='attach' onChange={(e) => setImage(e.target.files?.[0] || null)}/>
        <img src={add} alt="" />
      </label>
      </div>
      <div className="input-sticker-send">
      <input type="text" placeholder='Write a message...'  onKeyDown={enterkey} onChange={(e) => setText(e.target.value)} value={text}/>
      <div className="inputIcons">
        <img src={sticker} alt="attach" />
        <img src={send} alt="" onClick={handleSend}/>
      </div>
      </div>
    </div>
  )
}

export default Input
