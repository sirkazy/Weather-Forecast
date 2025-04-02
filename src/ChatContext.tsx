import React, { createContext, ReactNode, useContext, useReducer } from "react";
import { AuthContext } from "./AuthContext";

interface User {
    uid: string;
    displayName: string;
    photoURL: string;
}

interface ChatState {
    user: User | null;
    chatId: string;
}
  
type ChatAction = { type: "CHANGE_USER"; payload: User };
  
interface ChatContextType {
    data: ChatState;
    dispatch: React.Dispatch<ChatAction>;
  }
  
  export const ChatContext = createContext<ChatContextType>({ 
    data: { user: null, chatId: "null" },
    dispatch: () => {} // Provide a dummy function to satisfy TypeScript
  });
  

interface ChatContextProviderProps{
    children : ReactNode;
}
export const ChatContextProvider : React.FC<ChatContextProviderProps>= ({children}) => {
    const {currentUser} = useContext(AuthContext) as {currentUser : User}
    const INITIAL_STATE : ChatState = {
        user: null,
        chatId : "null"
    }

    const chatReducer = (state : ChatState, action : ChatAction) => {
        switch (action.type) {
            case "CHANGE_USER":
                return{
                user : action.payload,
                chatId : 
                currentUser.uid > action.payload.uid ? 
                currentUser.uid + action.payload.uid : 
                action.payload.uid + currentUser.uid
                }
            default:
                return state;
        }
    }

    const [state, dispatch] = useReducer(chatReducer, INITIAL_STATE)
    return (
        <ChatContext.Provider value={{data: state, dispatch}}>
            {children}
        </ChatContext.Provider>
    )
}