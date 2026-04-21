"use client";

import { Button, Image, Stack } from "react-bootstrap";
import styles from "./index.module.css";
import { AppConstants } from "../../../../lib/app-constants";
import { formatMessageTime } from "../../../../lib/utils";

export interface Conversation {
  id: number;
  username: string;
  lastMessage: string;
  avatarUrl: string;
  createdAt: string; // Use string for ISO format to avoid hydration mismatch
  lastMessageFromMe: boolean;
  lastMessageStatus: "sent" | "seen";
  unreadCount: number;
}

export interface MessageSidebarProps {
  conversations: Conversation[];
  activeMessageId: number | null;
  onConversationClick: (id: number) => void;
}

export function MessageSidebar({
  conversations,
  activeMessageId,
  onConversationClick,
}: MessageSidebarProps) {
  return (
    <div className="bg-dark rounded h-100 d-flex flex-column">
      <Stack
        direction="horizontal"
        gap={3}
        className="border-bottom border-secondary p-3 mb-3"
      >
        <h4 className="fw-bold">messages</h4>
        <Stack direction="horizontal" gap={3} className="ms-auto">
          <Button size="sm" variant="link" className="text-body p-0">
            <i
              className="bi bi-pencil-square "
              style={{ fontSize: "24px" }}
            ></i>
          </Button>
          <Button size="sm" variant="link" className="text-body p-0">
            <Image
              src={AppConstants.DEFAULT_AVATAR_URL}
              width={28}
              alt={"avatar"}
              roundedCircle
            />
          </Button>
        </Stack>
      </Stack>

      <div className={`${styles["message-list"]} `}>
        <Stack className="p-2">
          {conversations.map((message) => {
            const isUnread =
              !message.lastMessageFromMe && (message.unreadCount ?? 0) > 0;

            return (
              <Stack
                key={message.id}
                direction="horizontal"
                gap={2}
                className={`mb-1 p-2 rounded ${styles["message-item"]} ${message.id === activeMessageId ? styles["message-item-active"] : ""}`}
                onClick={() => onConversationClick(message.id)}
              >
                <Image
                  src={message.avatarUrl}
                  width={32}
                  alt={"avatar"}
                  roundedCircle
                />

                <Stack
                  direction="vertical"
                  gap={1}
                  className={styles["message-content"]}
                >
                  <Stack direction="horizontal" className="align-items-center">
                    <h6
                      className={`fw-medium mb-0 ${styles["message-username"]}`}
                    >
                      {message.username}
                    </h6>

                    <span
                      className={`ms-auto text-muted ${styles["message-time"]}`}
                      style={{ fontSize: "0.775rem" }}
                    >
                      {formatMessageTime(message.createdAt)}
                    </span>
                  </Stack>

                  <Stack
                    direction="horizontal"
                    className="align-items-center gap-2"
                  >
                    {message.lastMessageFromMe ? (
                      <span className={styles["message-status-icon"]}>
                        {message.lastMessageStatus === "seen" ? (
                          <i className="bi bi-check-circle-fill" />
                        ) : (
                          <i className="bi bi-check-circle" />
                        )}
                      </span>
                    ) : null}

                    <p
                      className={`mb-0 overflow-hidden text-truncate ${
                        isUnread ? styles["message-text-unread"] : "text-muted"
                      }`}
                      style={{ fontSize: "0.875rem" }}
                    >
                      {message.lastMessage}
                    </p>

                    {isUnread ? (
                      <span className={styles["unread-badge"]}>
                        {message.unreadCount > 99 ? "99+" : message.unreadCount}
                      </span>
                    ) : null}
                  </Stack>
                </Stack>
              </Stack>
            );
          })}
        </Stack>
      </div>
    </div>
  );
}
