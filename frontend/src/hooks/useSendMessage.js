import { useState } from "react";
import { useChatContext } from "../context/ChatContext";
import toast from "react-hot-toast";
import axios from "axios";

const useSendMessage = () => {
    const [loading, setLoading] = useState(false);
    const { messages, setMessages, selectedChat } = useChatContext();

    const sendMessage = async (message) => {
        setLoading(true);
        try {
            const res = await axios.post("/api/message", {
                content: message,
                chatId: selectedChat._id,
            });
            const data = res.data;
            if (data.error) throw new Error(data.error);

            setMessages([...messages, data]);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return { sendMessage, loading };
};
export default useSendMessage;
