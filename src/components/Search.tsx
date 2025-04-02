import React, { useContext, useState } from 'react'
import "../Styles/Search.css"
import { collection, query, where, getDocs, doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import {db} from "../FirebaseConfig"
import { AuthContext } from '../AuthContext'
import search from "../assets/search.png"

interface User{
  uid : string,
  displayName : string,
  photoURL : string
}

interface currentUserType{
  currentUser : User
}
const Search : React.FC = () => {
  const [username,setUserName] = useState<string>("")
  const [user,setUser] = useState<User | null>(null)
  const [error,setError] = useState<boolean>(false)
  const {currentUser} = useContext(AuthContext) as currentUserType;

  const handleSearch = async() => {
    const q = query(collection(db, "users"), where("displayName", "==", username));
    try{
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
    setUser(doc.data() as User)
});
}catch(error){
  setError(error)
} 
  }

  const handleKey = (e : React.KeyboardEvent<HTMLInputElement>) => {
    e.code === "Enter" && handleSearch();
  }

  const handleSelect = async() => {
    if(!user) return;
    const combinedId = currentUser.uid > user.uid ? currentUser.uid + user.uid : user.uid + currentUser.uid;

    try {
      const res = await getDoc(doc(db, "chats", combinedId))
      console.log(res)
      if(!res.exists()){
        await setDoc(doc(db, "chats", combinedId), {messages: []})

        await updateDoc(doc(db,"userChats", currentUser.uid), {
          [combinedId+".UserInfo"] : {
            uid : user.uid,
            displayName : user.displayName,
            photoURL : user.photoURL
          },
           [combinedId+".date"] : serverTimestamp()
             });
          
          await updateDoc(doc(db,"userChats", user.uid), {
            [combinedId+".UserInfo"] : {
              uid : currentUser.uid,
              displayName : currentUser.displayName,
              photoURL : currentUser.photoURL
            },
            [combinedId+".date"] : serverTimestamp()
        })
      }
    } catch (error) { 
      console.log(error)
      setError(error)
    }
    setUser(null)
    setUserName("")
  }

  return (
    <div className='search'>
      <div className="searchForm">
        <img src={search} alt="" />
        <input type="text" placeholder='Search user' 
        onKeyDown={handleKey} 
        onChange={(e) => setUserName(e.target.value)} value={username}/>
        </div>
        {error && <p></p>}
        {user && <div className="userInfo" onClick={handleSelect}>
        <img src={user.photoURL} alt="" />
        <div className="userChatInfo">
        <span>{user.displayName}</span>
        <p>Click to add user to chat</p>
        </div>
        </div>  
}
    </div>
  )
}

export default Search
