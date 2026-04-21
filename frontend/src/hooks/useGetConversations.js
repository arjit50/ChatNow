import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useChatContext } from "../../context/ChatContext";
import axios from "axios";

const useGetConversations = () => {
    const [loading, setLoading] = useState(false);
    const { chats, setChats } = useChatContext();
    // Assuming we have a way to fetch users/conversations
    // For now, let's fetch users as potential conversations for simplicity
    useEffect(() => {
        const getConversations = async () => {
            setLoading(true);
            try {
                const res = await axios.get("/api/chat");
                const data = res.data;
                if (data.error) {
                    throw new Error(data.error);
                }
                setChats(data);
            } catch (error) {
                toast.error(error.message);
            } finally {
                setLoading(false);
            }
        };

        getConversations();
    }, [setChats]);

    return { loading, conversations: chats };
};
export default useGetConversations;
