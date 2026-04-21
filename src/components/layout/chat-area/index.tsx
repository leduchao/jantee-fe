"use client";

import { Button, Image, Stack } from "react-bootstrap";
import styles from "./index.module.css";
import { AppConstants } from "../../../../lib/app-constants";
import { fakeMessages } from "@/fake-datas/fake-messages";
import { formatMessageTime } from "../../../../lib/utils";

export interface Message {
  id: number;
  content: string;
  senderId: number;
  createdAt: string; // Use string for ISO format to avoid hydration mismatch
  status: "sent" | "seen";
}

export interface ChatAreaProps {
  conversationId: number | null;
}

const CURRENT_USER_ID = 1;

export function ChatArea({ conversationId }: ChatAreaProps) {
  // For preview, show messages even without a selected conversation
  const messages = conversationId ? fakeMessages : fakeMessages;

  return (
    <div className="bg-dark rounded h-100 d-flex flex-column">
      {/* Chat Header */}
      <Stack
        direction="horizontal"
        gap={3}
        className="border-bottom border-secondary p-3 mb-0"
      >
        <Image
          src={AppConstants.DEFAULT_AVATAR_URL}
          width={40}
          alt={"avatar"}
          roundedCircle
        />
        <Stack direction="vertical" gap={0}>
          <h6 className="fw-medium mb-0">Doan Phan</h6>
          <span className="text-muted" style={{ fontSize: "0.75rem" }}>
            last seen 5 min ago
          </span>
        </Stack>
        <Stack direction="horizontal" gap={3} className="ms-auto">
          <Button size="sm" variant="link" className="text-body p-0">
            <i className="bi bi-telephone" style={{ fontSize: "20px" }}></i>
          </Button>
          <Button size="sm" variant="link" className="text-body p-0">
            <i className="bi bi-camera-video" style={{ fontSize: "20px" }}></i>
          </Button>
          <Button size="sm" variant="link" className="text-body p-0">
            <i
              className="bi bi-three-dots-vertical"
              style={{ fontSize: "20px" }}
            ></i>
          </Button>
        </Stack>
      </Stack>

      {/* Messages Area */}
      <div className={styles["messages-container"]}>
        <Stack gap={2} className="p-3">
          {messages.map((message) => {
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
                      ? styles["message-bubble-me"]
                      : styles["message-bubble-other"]
                  }`}
                >
                  <p className="mb-1">{message.content}</p>
                  <span className={styles["message-meta"]}>
                    {formatMessageTime(message.createdAt)}
                    {isMe && (
                      <i
                        className={`bi ms-1 ${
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
      <div
        className={`${styles["input-area"]} border-top border-secondary p-3`}
      >
        <Stack direction="horizontal" gap={2}>
          <Button size="sm" variant="link" className="text-body p-0">
            <i className="bi bi-emoji-smile" style={{ fontSize: "24px" }}></i>
          </Button>
          <input
            type="text"
            className={`form-control bg-dark text-light ${styles["message-input"]}`}
            placeholder="Type a message..."
          />
          <Button size="sm" variant="link" className="text-body p-0">
            <i className="bi bi-paperclip" style={{ fontSize: "24px" }}></i>
          </Button>
          <Button variant="primary" className="px-3">
            <i className="bi bi-send"></i>
          </Button>
        </Stack>
      </div>
    </div>
  );
}
