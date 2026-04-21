import { useEffect } from "react";

import { useSocketContext } from "../context/SocketContext";
import { useChatContext } from "../context/ChatContext";

const useListenMessages = () => {
    const { socket } = useSocketContext();
    const { messages, setMessages } = useChatContext();

    useEffect(() => {
        socket?.on("message_received", (newMessage) => {
            newMessage.shouldShake = true;
            // const sound = new Audio(notificationSound);
            // sound.play();
            setMessages([...messages, newMessage]);
        });

        return () => socket?.off("message_received");
    }, [socket, setMessages, messages]);
};
export default useListenMessages;
