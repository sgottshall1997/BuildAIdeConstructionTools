import React, { useEffect, useRef, useState } from "react";
import bulb from "../../../../assets/svg/bulb.svg";
import newbot from "../../../../assets/svg/newbot.svg";
import { buildAI, copy, downlo, email2, layout } from "../../../../assets/svg";
import mic from "../../../../assets/svg/mic.svg";
import pin from "../../../../assets/svg/pin.svg";
import chat from "../../../../assets/svg/chat.svg";
import botbrown from "../../../../assets/svg/botbrown.svg";
import { apiRequest } from "../../../../lib/queryClient";

const ConstructionTools = () => {
  const [chatMessage, setChatMessage] = useState("");
  const [isChatFocused, setIsChatFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const chatMessagesRef = useRef<HTMLDivElement>(null);
  const [chatHistory, setChatHistory] = useState([
    {
      id: 1,
      sender: "assistant",
      message:
        "Hi! I'm your Virtual Construction Assistant. I can help you with construction estimates, permits, materials, scheduling, and project management. How can I assist you today?",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [previousChats, setPreviousChats] = useState<
    Array<{
      id: string;
      title: string;
      preview: string;
      timestamp: string;
      messages: Array<{
        id: number;
        sender: string;
        message: string;
        timestamp: string;
      }>;
    }>
  >([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [showPreviousChats, setShowPreviousChats] = useState(true);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, [chatHistory]);

  // Load previous chats from localStorage on component mount
  useEffect(() => {
    const savedChats = localStorage.getItem("construction-previous-chats");
    if (savedChats) {
      setPreviousChats(JSON.parse(savedChats));
    }
  }, []);

  // Save previous chats to localStorage whenever it changes
  useEffect(() => {
    if (previousChats.length > 0) {
      localStorage.setItem(
        "construction-previous-chats",
        JSON.stringify(previousChats)
      );
    }
  }, [previousChats]);

  // Function to save current chat as a previous chat
  const saveCurrentChat = () => {
    if (chatHistory.length > 1) {
      // Only save if there are actual conversations (more than just the initial greeting)
      const userMessages = chatHistory.filter((chat) => chat.sender === "user");
      if (userMessages.length > 0) {
        const firstUserMessage = userMessages[0].message;
        const lastAssistantMessage = chatHistory
          .filter((chat) => chat.sender === "assistant")
          .pop();

        const newChat = {
          id: Date.now().toString(),
          title:
            firstUserMessage.length > 30
              ? firstUserMessage.substring(0, 30) + "..."
              : firstUserMessage,
          preview:
            lastAssistantMessage?.message.substring(0, 100) + "..." ||
            "No response yet",
          timestamp: new Date().toLocaleTimeString(),
          messages: [...chatHistory],
        };

        setPreviousChats((prev) => [newChat, ...prev.slice(0, 9)]); // Keep only last 10 chats
      }
    }
  };

  // Function to load a previous chat
  const loadPreviousChat = (chatId: string) => {
    const chat = previousChats.find((c) => c.id === chatId);
    if (chat) {
      setChatHistory(chat.messages);
      setIsChatFocused(true);
      setActiveChatId(chatId);

      // Move the selected chat to the top
      setPreviousChats((prev) => {
        const selectedChat = prev.find((c) => c.id === chatId);
        const otherChats = prev.filter((c) => c.id !== chatId);
        return selectedChat ? [selectedChat, ...otherChats] : prev;
      });
    }
  };

  // Function to start a new chat
  const startNewChat = () => {
    saveCurrentChat(); // Save current chat before starting new one
    setChatHistory([
      {
        id: 1,
        sender: "assistant",
        message:
          "Hi! I'm your Virtual Construction Assistant. I can help you with construction estimates, permits, materials, scheduling, and project management. How can I assist you today?",
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
    setIsChatFocused(false);
    setActiveChatId(null); // Clear active chat when starting new one
  };

  const quickQuestions = [
    "How do I handle permit delays?",
    "How should I schedule subcontractors?",
    "What are the ways to cut material costs?",
    "What's a fair markup for my work?",
    "What are common construction red flags?",
    "How to follow up with clients?",
  ];

  const handleQuickQuestion = async (question: string) => {
    const newUserMessage = {
      id: chatHistory.length + 1,
      sender: "user",
      message: question,
      timestamp: new Date().toLocaleTimeString(),
    };

    // Add user message immediately
    setChatHistory((prev) => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      const response = await apiRequest("POST", "/api/ai-assistant", {
        message: question.trim(),
        context: "construction_assistant",
      });

      if (response.ok) {
        const data = await response.json();
        console.log("API Response:", data); // Debug log

        // Handle different response formats
        const message =
          data.response ||
          data.message ||
          data.answer ||
          "No response received";

        const aiResponse = {
          id: chatHistory.length + 2,
          sender: "assistant",
          message: message,
          timestamp: new Date().toLocaleTimeString(),
        };
        setChatHistory((prev) => [...prev, aiResponse]);
      } else {
        console.error("API Error:", response.status, response.statusText);
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      const errorMessage = {
        id: chatHistory.length + 2,
        sender: "assistant",
        message:
          "I'm sorry, I'm having trouble connecting right now. Please try again later or contact support if the issue persists.",
        timestamp: new Date().toLocaleTimeString(),
      };
      setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (chatMessage.trim() && !isLoading) {
      const newUserMessage = {
        id: chatHistory.length + 1,
        sender: "user",
        message: chatMessage,
        timestamp: new Date().toLocaleTimeString(),
      };

      // Add user message immediately
      setChatHistory((prev) => [...prev, newUserMessage]);
      const currentMessage = chatMessage;
      setChatMessage("");
      setIsLoading(true);

      try {
        const response = await apiRequest("POST", "/api/ai-assistant", {
          message: currentMessage.trim(),
          context: "construction_assistant",
        });

        if (response.ok) {
          const data = await response.json();
          console.log("API Response:", data); // Debug log

          // Handle different response formats
          const message =
            data.response ||
            data.message ||
            data.answer ||
            "No response received";

          const aiResponse = {
            id: chatHistory.length + 2,
            sender: "assistant",
            message: message,
            timestamp: new Date().toLocaleTimeString(),
          };
          setChatHistory((prev) => [...prev, aiResponse]);
        } else {
          console.error("API Error:", response.status, response.statusText);
          throw new Error(
            `API Error: ${response.status} ${response.statusText}`
          );
        }
      } catch (error) {
        const errorMessage = {
          id: chatHistory.length + 2,
          sender: "assistant",
          message:
            "I'm sorry, I'm having trouble connecting right now. Please try again later or contact support if the issue persists.",
          timestamp: new Date().toLocaleTimeString(),
        };
        setChatHistory((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden bg-white px-2 sm:px-4 py-4 sm:py-6">
      {/* Main Card Container */}
      <h2 className="font-poppins font-semibold text-lg sm:text-[20px] leading-[24px] sm:leading-[28px] text-[#2A2A2A]">
        <span className="sm:hidden">AI Assistant</span>
        <span className="hidden sm:inline">Construction AI Assistant</span>
      </h2>
      <p className="font-poppins font-normal text-sm sm:text-[16px] leading-[18px] sm:leading-[20px] text-[#696969]">
        Get instant expert advice on pricing, permits, materials, and project
        guidance from your AI construction specialist.
      </p>

      <div className="w-full mt-8 sm:mt-12 bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6">
        {/* Quick Questions Section */}
        <div>
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <img src={bulb} alt="Lightbulb" className="w-5 h-5 sm:w-[20px] sm:h-[20px]" />
            <h3 className="font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
              Quick Questions
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleQuickQuestion(question)}
                className="bg-[#FBFBFB] border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] p-3 sm:p-4 text-left hover:shadow-sm transition-all duration-200 hover:border-[#1D3679] hover:bg-[#F6F8FF]"
              >
                <p className="font-poppins font-medium text-sm sm:text-[16px] leading-[20px] sm:leading-[24px] text-[#2A2A2A]">
                  {question}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Card */}
      <div className="w-full bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6 mt-4 sm:mt-6">
        {/* Chat Section Header */}
        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <img src={newbot} alt="AI Bot" className="w-5 h-5 sm:w-[20px] sm:h-[20px]" />
          <h3 className="font-poppins font-semibold text-lg sm:text-[20px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
            <span className="sm:hidden">Chat Assistant</span>
            <span className="hidden sm:inline">Chat with Virtual Assistant</span>
          </h3>
        </div>

        {/* Logo and description - Only visible when NOT focused */}
        {!isChatFocused && (
          <>
            <div className="relative mb-3 flex items-center justify-center">
              <img
                src={buildAI}
                alt="BuildAIde Logo"
                className="w-[70px] h-[83px] sm:w-[92px] sm:h-[109px] opacity-100"
              />
            </div>
            <div className="text-center mb-4 sm:mb-6">
              <p className="font-poppins text-xs sm:text-[14px] leading-[18px] sm:leading-[20px] text-[#696969]">
                Ask me anything about construction, estimates, permits, or
                project management!
              </p>
            </div>
          </>
        )}

        {/* Chat Interface */}
        <div className="bg-[#F6F8FF] border border-[#DEE8FD80] rounded-[8px] sm:rounded-[10px] p-4 sm:p-6">
          {/* Chat Section Header - Only visible when NOT focused */}
          {!isChatFocused && (
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <img src={chat} alt="Chat" className="w-4 h-4 sm:w-5 sm:h-5 opacity-100" />
              <h3 className="font-poppins font-semibold text-base sm:text-[18px] leading-[20px] sm:leading-[24px] text-[#2A2A2A]">
                <span className="sm:hidden">Chat Assistant</span>
                <span className="hidden sm:inline">Chat with Virtual Assistant</span>
              </h3>
            </div>
          )}
          {!isChatFocused ? (
            <div className="mb-4 sm:mb-6"></div>
          ) : (
            <div className="mb-4 sm:mb-6">
              {/* Chat Header with New Query Button */}
              <div className="flex items-center justify-end mb-4 sm:mb-6">
                {isChatFocused && (
                  <button
                    onClick={startNewChat}
                    className="bg-[#1D3679] text-white px-3 sm:px-4 py-2 rounded-[6px] sm:rounded-[8px] font-poppins font-medium hover:bg-[1D3679]/90 transition-colors text-sm sm:text-base"
                  >
                    <span className="sm:hidden">+ New</span>
                    <span className="hidden sm:inline">+ New Query</span>
                  </button>
                )}
              </div>

              {/* Main Chat Area with Sidebar */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 h-[400px] sm:h-[500px]">
                {/* Chat Messages Area */}
                <div className="flex-1 flex flex-col">
                  <div
                    ref={chatMessagesRef}
                    className="flex-1 space-y-3 sm:space-y-4 overflow-y-auto pr-1 sm:pr-2 min-h-0 scrollbar-royal"
                  >
                    {chatHistory.map((chat) => (
                      <div
                        key={chat.id}
                        className={`flex ${
                          chat.sender === "user"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        {chat.sender === "user" ? (
                          <div className="max-w-[85%] sm:max-w-[80%] relative">
                            <div className="bg-[#1D3679] text-white rounded-[16px] sm:rounded-[20px] p-3 sm:p-4 min-h-[50px] sm:min-h-[60px] shadow-sm w-[300px] sm:w-[400px] max-w-full">
                              <p className="font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-white mb-1 sm:mb-2 break-words whitespace-pre-wrap">
                                {chat.message}
                              </p>
                              <p className="text-[10px] sm:text-xs opacity-70 text-white">
                                {chat.timestamp}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="max-w-[85%] sm:max-w-[80%] relative">
                            <div className="bg-[#6B72800F] border border-[#E2E8F0] rounded-[16px] sm:rounded-[20px] p-3 sm:p-4 min-h-[50px] sm:min-h-[60px] shadow-sm w-[300px] sm:w-[400px] max-w-full">
                              <p className="font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-[#2A2A2A] mb-1 sm:mb-2 break-words whitespace-pre-wrap">
                                {chat.message}
                              </p>
                              <p className="text-[10px] sm:text-xs opacity-70 text-[#2A2A2A]">
                                {chat.timestamp}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Loading indicator */}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="max-w-[85%] sm:max-w-[80%] relative">
                          <div className="bg-[#6B72800F] border border-[#E2E8F0] rounded-[16px] sm:rounded-[20px] p-3 sm:p-4 min-h-[50px] sm:min-h-[60px] shadow-sm w-[300px] sm:w-[400px] max-w-full">
                            <div className="flex items-center space-x-2">
                              <div className="flex space-x-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                <div
                                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                                  style={{ animationDelay: "0.1s" }}
                                ></div>
                                <div
                                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                                  style={{ animationDelay: "0.2s" }}
                                ></div>
                              </div>
                              <span className="font-poppins text-xs sm:text-[14px] text-[#2A2A2A]">
                                AI is thinking...
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Previous Chats Sidebar */}
                <div
                  className={`bg-white rounded-[8px] sm:rounded-[10px] border border-[#E2E8F0] flex flex-col transition-all duration-500 ease-in-out overflow-hidden ${
                    showPreviousChats ? "w-full sm:w-80 p-3 sm:p-4" : "w-10 sm:w-12 p-2"
                  }`}
                >
                  {showPreviousChats ? (
                    <>
                      <div className="flex items-center justify-between mb-3 sm:mb-4">
                        <h4 className="font-poppins font-semibold text-sm sm:text-[16px] leading-[20px] sm:leading-[24px] text-[#2A2A2A]">
                          Previous Chats
                        </h4>
                        <div className="flex items-center gap-1 sm:gap-2">
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <svg
                              className="w-3 h-3 sm:w-4 sm:h-4 text-[#696969]"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                              />
                            </svg>
                          </button>
                          <button
                            className="p-1 hover:bg-gray-100 rounded"
                            onClick={() =>
                              setShowPreviousChats(!showPreviousChats)
                            }
                            title="Hide Previous Chats"
                          >
                            <img src={layout} alt="layout" className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 space-y-3 overflow-y-auto scrollbar-royal">
                        {previousChats.length === 0 ? (
                          <div className="text-center py-8">
                            <p className="font-poppins text-[12px] text-[#696969]">
                              No previous chats yet. Start a conversation to see
                              your chat history here.
                            </p>
                          </div>
                        ) : (
                          previousChats.map((chat, index) => (
                            <div
                              key={chat.id}
                              className={`rounded-[8px] border border-[#E2E8F0] p-3 shadow-sm cursor-pointer hover:bg-gray-50 transition-colors ${
                                activeChatId === chat.id
                                  ? "bg-[#F4F4F4]"
                                  : "bg-white"
                              }`}
                              onClick={() => loadPreviousChat(chat.id)}
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h5 className="font-poppins font-medium text-[14px] leading-[20px] text-[#2A2A2A] mb-1">
                                    {chat.title}
                                  </h5>
                                  <p className="font-poppins text-[12px] leading-[16px] text-[#696969] mb-1">
                                    {chat.preview}
                                  </p>
                                  <p className="font-poppins text-[10px] text-[#9CA3AF]">
                                    {chat.timestamp}
                                  </p>
                                </div>
                                <div className="flex items-center gap-1 ml-2">
                                  <button
                                    className="p-1 hover:bg-gray-100 rounded"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      navigator.clipboard.writeText(
                                        chat.messages
                                          .map(
                                            (m) => `${m.sender}: ${m.message}`
                                          )
                                          .join("\n")
                                      );
                                    }}
                                  >
                                    <img
                                      src={copy}
                                      alt="Copy"
                                      className="w-4 h-4"
                                    />
                                  </button>
                                  <button
                                    className="p-1 hover:bg-gray-100 rounded"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      const subject = `Construction AI Chat: ${chat.title}`;
                                      const body = chat.messages
                                        .map((m) => `${m.sender}: ${m.message}`)
                                        .join("\n");
                                      window.open(
                                        `mailto:?subject=${encodeURIComponent(
                                          subject
                                        )}&body=${encodeURIComponent(body)}`
                                      );
                                    }}
                                  >
                                    <img
                                      src={email2}
                                      alt="Email"
                                      className="w-4 h-4"
                                    />
                                  </button>
                                  <button
                                    className="p-1 hover:bg-gray-100 rounded"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      // TODO: Implement PDF export
                                      alert(
                                        "PDF export functionality will be implemented here"
                                      );
                                    }}
                                  >
                                    <img
                                      src={downlo}
                                      alt="Download"
                                      className="w-4 h-4"
                                    />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <button
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-center"
                        onClick={() => setShowPreviousChats(!showPreviousChats)}
                        title="Show Previous Chats"
                      >
                        <img
                          src={layout}
                          alt="layout"
                          className="w-6 h-6 flex-shrink-0"
                          style={{
                            filter:
                              "brightness(0) saturate(100%) invert(15%) sepia(95%) saturate(2000%) hue-rotate(220deg) brightness(0.8) contrast(1.2)",
                          }}
                        />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Chat Input - Always visible at the bottom */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                onFocus={() => setIsChatFocused(true)}
                placeholder="Ask about a project, client email, permit, cost, timeline or any construction question..."
                className="w-full p-2 sm:p-3 pl-10 sm:pl-12 pr-24 sm:pr-32 border border-[#E2E8F0] rounded-[8px] sm:rounded-[10px] font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] focus:outline-none focus:border-[#1D3679] bg-white"
              />
              <div className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2">
                <button className="p-1 hover:bg-gray-100 rounded">
                  <img src={pin} alt="Pin" className="w-4 h-4 sm:w-[20px] sm:h-[20px]" />
                </button>
              </div>
              <div className="absolute right-[70px] sm:right-[90px] top-1/2 transform -translate-y-1/2">
                <button className="p-1 hover:bg-gray-100 rounded">
                  <img
                    src={mic}
                    alt="Microphone"
                    className="w-4 h-4 sm:w-[20px] sm:h-[20px]"
                  />
                </button>
              </div>
              <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                <button
                  onClick={handleSendMessage}
                  disabled={isLoading || !chatMessage.trim()}
                  className="bg-[#1D3679] text-white px-3 sm:px-4 py-2 rounded-[6px] sm:rounded-[8px] font-poppins font-medium hover:bg-[#1D3679]/90 transition-colors h-[36px] sm:h-[39.5px] w-[60px] sm:w-[70.5px] flex items-center justify-center text-xs sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "..." : "Ask"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="mt-4 sm:mt-6 w-full">
        <div className="bg-[#FFEEC38C] border border-[#FFD06180] rounded-[12px] sm:rounded-[15px] p-3 sm:p-4 flex items-center gap-2 sm:gap-3">
          <img src={botbrown} alt="" className="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0" />
          <p className="font-poppins text-[#AD6800] text-sm sm:text-[16px] leading-[18px] sm:leading-[20px]">
            <span className="font-semibold">Ready to Help!</span> Click a quick
            question above or type your own construction question to get
            started.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConstructionTools;
