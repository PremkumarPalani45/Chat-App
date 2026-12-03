
import { useState } from "react";
import EmojiPicker from "emoji-picker-react";
import "./App.css";

const user_list = ["Alan", "Bob", "Carol", "Dean", "Elin"];

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [showEmoji, setShowEmoji] = useState(false);
  const [showMentions, setShowMentions] = useState(false);
  const [mentionSearch, setMentionSearch] = useState("");

  const onlineUsers = user_list;

  // Send message
  const sendMessage = () => {
    if (message.trim() === "") return;

    const randomUser =
      user_list[Math.floor(Math.random() * user_list.length)];

    const newMessage = {
      id: Date.now() + Math.random(),
      username: randomUser,
      text: message.trim(),
      likes: 0,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
    setShowMentions(false);
    setShowEmoji(false);
  };

  // Like message
  const likeMessage = (id) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id
          ? { ...msg, likes: msg.likes + 1 }
          : msg
      )
    );
  };

  // Handle input and detect @mentions
  const handleMessageChange = (e) => {
    const value = e.target.value;
    setMessage(value);

    const lastWord = value.split(/\s/).pop();

    if (lastWord.startsWith("@")) {
      setShowMentions(true);
      setMentionSearch(lastWord.slice(1).toLowerCase());
    } else {
      setShowMentions(false);
    }
  };

  // Select a username from suggestions
  const selectMention = (username) => {
    const words = message.split(/\s/);
    words[words.length - 1] = `@${username}`;

    setMessage(words.join(" ") + " ");
    setShowMentions(false);
  };

  // Add emoji to message
  const handleEmoji = (emojiData) => {
    setMessage((prev) => prev + emojiData.emoji);
  };

  return (
    <div className="chat-container">

      {/* Header */}
      <header className="chat-header">
        <div>
          <h2>Team Chat</h2>
          <p className="header-subtitle">Team conversation</p>
        </div>

        <div className="online-status">
          <span className="online-dot"></span>
          {onlineUsers.length} members online
        </div>
      </header>

      {/* Messages */}
      <div className="message-thread">
        {messages.length === 0 && (
          <div className="empty-state">
            <h3>Welcome to Team Chat 👋</h3>
            <p>Send your first message to start the conversation.</p>
          </div>
        )}

        {messages.map((msg) => (
          <div className="message" key={msg.id}>

            <div className="message-info">
              <strong>{msg.username}</strong>
              <small>{msg.time}</small>
            </div>

            <div className="message-content">
              <p>
                {msg.text.split(/(@[A-Za-z]+)/g).map((part, index) =>
                  part.startsWith("@") ? (
                    <span className="mention" key={index}>
                      {part}
                    </span>
                  ) : (
                    part
                  )
                )}
              </p>

              <button
                className="like-button"
                onClick={() => likeMessage(msg.id)}
                aria-label={`Like message from ${msg.username}`}
              >
                👍 {msg.likes}
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Input area */}
      <div className="message-input">

        {/* Mention suggestions */}
        {showMentions && (
          <div className="mention-suggestions">
            {user_list
              .filter((user) =>
                user.toLowerCase().includes(mentionSearch)
              )
              .map((user) => (
                <button
                  type="button"
                  key={user}
                  onClick={() => selectMention(user)}
                >
                  @{user}
                </button>
              ))}

            {user_list.filter((user) =>
              user.toLowerCase().includes(mentionSearch)
            ).length === 0 && (
              <p className="no-mentions">No users found</p>
            )}
          </div>
        )}

        {/* Emoji picker */}
        {showEmoji && (
          <div className="emoji-picker-container">
            <EmojiPicker onEmojiClick={handleEmoji} />
          </div>
        )}

        <button
          type="button"
          className="emoji-button"
          onClick={() => {
            setShowEmoji((prev) => !prev);
            setShowMentions(false);
          }}
          aria-label="Open emoji picker"
        >
          😊
        </button>

        <input
          type="text"
          placeholder="Type a message... Use @ to mention someone"
          value={message}
          onChange={handleMessageChange}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />

        <button
          type="button"
          className="send-button"
          onClick={sendMessage}
        >
          Send
        </button>

      </div>
    </div>
  );
}

export default App;
