import { onAuthStateChanged } from "firebase/auth";
import React, { createContext, ReactNode, useEffect, useState } from "react";
import { auth } from "./FirebaseConfig";

interface User{
    uid :string,
    displayName : string,
    photoURL : string
}
interface AuthContextType{
    currentUser : User | null
}
export const AuthContext  = createContext<AuthContextType | undefined>(undefined);


interface AuthContextProviderProps{
    children : ReactNode
}
export const AuthContextProvider : React.FC<AuthContextProviderProps> = ({children}) => {
    const [currentUser,setCurrentUser] = useState<User | null>(null)

useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
        console.log(user)
        setCurrentUser(user as User | null);
    })

    return () => {
        unsubscribe()
    }
},[])
    return (
        <AuthContext.Provider value={{currentUser}}>
            {children}
        </AuthContext.Provider>
    )
}