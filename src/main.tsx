import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { AuthContextProvider } from "./AuthContext";
import { ChatContextProvider } from "./ChatContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <AuthContextProvider>
    <ChatContextProvider>
    <React.StrictMode>
        <App />
    </React.StrictMode>
    </ChatContextProvider>
    </AuthContextProvider>
);
