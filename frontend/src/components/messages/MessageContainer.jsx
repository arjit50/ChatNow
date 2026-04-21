import { useEffect, useState } from "react";
import { useChatContext } from "../../context/ChatContext";
import MessageInput from "./MessageInput";
import Messages from "./Messages";
import { MoveRight } from "lucide-react";
import { useAuthContext } from "../../context/AuthContext";
import { useSocketContext } from "../../context/SocketContext";

const MessageContainer = () => {
    const { selectedChat, setSelectedChat } = useChatContext();
    const { socket } = useSocketContext();
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        socket?.on("typing", () => setIsTyping(true));
        socket?.on("stop_typing", () => setIsTyping(false));

        return () => {
            socket?.off("typing");
            socket?.off("stop_typing");
        };
    }, [socket]);

    useEffect(() => {
        // cleanup function (unmounts)
        return () => setSelectedChat(null);
    }, [setSelectedChat]);

    return (
        <div className='md:min-w-[450px] flex flex-col h-full'>
            {!selectedChat ? (
                <NoChatSelected />
            ) : (
                <>
                    {/* Header */}
                    <div className='bg-slate-500 px-4 py-2 mb-2 flex justify-between items-center'>
                        <div className="flex items-center gap-1">
                            <span className='label-text text-gray-900'>To:</span>{" "}
                            <span className='text-gray-900 font-bold'>{selectedChat.chatName || selectedChat.name}</span>
                        </div>
                        {isTyping && <div className='text-xs text-white italic animate-pulse'>typing...</div>}
                    </div>
                    <Messages />
                    <MessageInput />
                </>
            )}
        </div>
    );
};
export default MessageContainer;

const NoChatSelected = () => {
    const { authUser } = useAuthContext();
    return (
        <div className='flex items-center justify-center w-full h-full'>
            <div className='px-4 text-center sm:text-lg md:text-xl text-gray-200 font-semibold flex flex-col items-center gap-2'>
                <p>Welcome 👋 {authUser.name} ❄</p>
                <p>Select a chat to start messaging</p>
                <MoveRight className='text-3xl md:text-6xl text-center' />
            </div>
        </div>
    );
};
