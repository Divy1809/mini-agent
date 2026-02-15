import { useContext } from "react";
import { v4 as uuidv4 } from "uuid";
import { ChatProvider, ChatContext } from "./context/ChatContext";
import { mockAgentResponse } from "./services/mockAgent";
import ChatWindow from "./components/ChatWindow";
import InputBar from "./components/InputBar";
import LoadingIndicator from "./components/LoadingIndicator";

function ChatApp() {
  const context = useContext(ChatContext);
  if (!context) return null;

  const { state, dispatch } = context;

  const handleSend = async (text: string) => {
    dispatch({
      type: "ADD_MESSAGE",
      payload: { id: uuidv4(), role: "user", content: text },
    });

    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const result = await mockAgentResponse(text);

      if ("error" in result) {
  dispatch({
    type: "ADD_MESSAGE",
    payload: {
      id: uuidv4(),
      role: "error",
      content: result.error ?? "Unknown error",
    },
  });
} else {
  let formattedResponse = "";

  if (result.chosen_tool === "calculator") {
    formattedResponse = `The result is ${result.response.result}.`;
  }

  if (result.chosen_tool === "memory_save") {
    formattedResponse = `Got it! I’ll remember that your cat's name is ${result.response.value}.`;
  }

  if (result.chosen_tool === "memory_read") {
    if (result.response.value) {
      formattedResponse = `Your cat's name is ${result.response.value}.`;
    } else {
      formattedResponse = `I don’t know your cat's name yet.`;
    }
  }

  dispatch({
    type: "ADD_MESSAGE",
    payload: {
      id: uuidv4(),
      role: "agent",
      content: formattedResponse,
    },
  });
}

    } catch {
      dispatch({
        type: "ADD_MESSAGE",
        payload: {
          id: uuidv4(),
          role: "error",
          content: "Something went wrong.",
        },
      });
    }

    dispatch({ type: "SET_LOADING", payload: false });
  };

  return (
    <div className="h-screen flex flex-col max-w-2xl mx-auto border rounded-xl shadow-lg">
      <ChatWindow messages={state.messages} />
      {state.loading && <LoadingIndicator />}
      <InputBar onSend={handleSend} />
    </div>
  );
}

export default function App() {
  return (
    <ChatProvider>
      <ChatApp />
    </ChatProvider>
  );
}
