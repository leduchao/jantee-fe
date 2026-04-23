"use client";

import { Button, Dropdown, Form, Image, Stack } from "react-bootstrap";
import styles from "./index.module.css";
import { AppConstants } from "../../../../lib/app-constants";
import { fakeMessages } from "@/fake-datas/fake-messages";
import { formatMessageTime } from "../../../../lib/utils";
import { conversations } from "@/fake-datas/conversations";

export interface Message {
  id: number;
  content: string;
  senderId: number;
  createdAt: string; // Use string for ISO format to avoid hydration mismatch
  status: "sent" | "seen";
}

export interface Chat {
  id: number;
  username: string;
  avatarUrl: string;
  lastSeen: string;
  conversationId: number;
  messages: Message[];
}

export interface ChatAreaProps {
  conversationId: number | null;
}

const CURRENT_USER_ID = 1;

export function ChatArea({ conversationId }: ChatAreaProps) {
  // For preview, show messages even without a selected conversation
  const conversation = conversationId
    ? conversations.find((c) => c.id === conversationId)
    : null;

  const chat: Chat = {
    id: 1,
    username: conversation ? conversation.username : "Doan Phan",
    avatarUrl: conversation
      ? conversation.avatarUrl
      : AppConstants.DEFAULT_AVATAR_URL,
    lastSeen: "5 minutes ago",
    conversationId: conversationId ?? 1,
    messages: fakeMessages,
  };

  // send message handler (for demo, just alert)
  const sendMessage = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(e.currentTarget.message.value);
  };

  return (
    <div className="bg-dark rounded h-100 d-flex flex-column">
      {/* Chat Header */}
      <Stack
        direction="horizontal"
        gap={3}
        className="border-bottom border-secondary p-3 mb-0"
      >
        <Image src={chat.avatarUrl} width={40} alt={"avatar"} roundedCircle />
        <Stack direction="vertical" gap={0}>
          <h6 className="fw-medium mb-0">{chat.username}</h6>
          <span className="text-muted" style={{ fontSize: "0.775rem" }}>
            last seen {chat.lastSeen}
          </span>
        </Stack>
        <Stack direction="horizontal" gap={3} className="ms-auto">
          <Button size="sm" variant="link" className="text-body p-0">
            <i className="bi bi-telephone" style={{ fontSize: "20px" }}></i>
          </Button>
          <Button size="sm" variant="link" className="text-body p-0">
            <i className="bi bi-camera-video" style={{ fontSize: "20px" }}></i>
          </Button>

          <Dropdown align="end">
            <Dropdown.Toggle
              as={Button}
              size="sm"
              variant="link"
              className={`text-body p-0 border-0 shadow-none ${styles["no-caret"]}`}
            >
              <i
                className="bi bi-three-dots-vertical"
                style={{ fontSize: "20px" }}
              ></i>
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item onClick={() => console.log("View profile")}>
                View profile
              </Dropdown.Item>
              <Dropdown.Item onClick={() => console.log("Mute chat")}>
                Mute chat
              </Dropdown.Item>
              <Dropdown.Item onClick={() => console.log("Delete chat")}>
                Delete chat
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Stack>
      </Stack>

      {/* Messages Area */}
      <div className={styles["messages-container"]}>
        <Stack gap={2} className="p-3">
          {chat.messages.map((message) => {
            const isMe = message.senderId === CURRENT_USER_ID;
            return (
              <Stack
                key={message.id}
                direction="horizontal"
                className={
                  isMe ? "justify-content-end" : "justify-content-start"
                }
              >
                <div
                  className={`${styles["message-bubble"]} ${
                    isMe
                      ? "bg-black " + styles["message-bubble-me"]
                      : "bg-light-subtle " + styles["message-bubble-other"]
                  }`}
                >
                  <p className="mb-1">{message.content}</p>
                  <span className={`${styles["message-meta"]}`}>
                    {formatMessageTime(message.createdAt)}
                    {isMe && (
                      <i
                        className={`ms-1 text-success-emphasis bi ${
                          message.status === "seen"
                            ? "bi-check-circle-fill"
                            : "bi-check-circle"
                        }`}
                      />
                    )}
                  </span>
                </div>
              </Stack>
            );
          })}
        </Stack>
      </div>

      {/* Input Area */}
      <div className={`border-top border-secondary p-3`}>
        <Stack direction="horizontal" gap={3}>
          <Button size="sm" variant="link" className="text-body p-0">
            <i className="bi bi-emoji-smile" style={{ fontSize: "24px" }}></i>
          </Button>
          <Form
            id="message-input"
            onSubmit={sendMessage}
            className="flex-grow-1"
          >
            <Form.Control
              required
              placeholder="Type a message..."
              name="message"
            />
          </Form>
          <Button size="sm" variant="link" className="text-body p-0">
            <i className="bi bi-paperclip" style={{ fontSize: "24px" }}></i>
          </Button>
          <Button
            variant="light"
            className="px-3"
            type="submit"
            form="message-input"
          >
            <i className="bi bi-send"></i>
          </Button>
        </Stack>
      </div>
    </div>
  );
}
