import { useState, useEffect, createContext, useContext } from "react";

const ChatContext = createContext();

export const useChatContext = () => {
    return useContext(ChatContext);
};

export const ChatContextProvider = ({ children }) => {
    const [selectedChat, setSelectedChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [chats, setChats] = useState([]);

    return (
        <ChatContext.Provider
            value={{
                selectedChat,
                setSelectedChat,
                messages,
                setMessages,
                chats,
                setChats,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
};
