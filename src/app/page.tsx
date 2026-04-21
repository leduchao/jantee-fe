"use client";

import { Col, Container, Row } from "react-bootstrap";
import { MessageSidebar } from "@/components/layout/message-sidebar";
import { ChatArea } from "@/components/layout/chat-area";
import { useState } from "react";
import { conversations } from "@/fake-datas/conversations";

export default function Home() {
  const [activeMessageId, setActiveMessageId] = useState<number | null>(null);

  return (
    <Container fluid className="p-2 h-100">
      <Row className="h-100 gx-2">
        {/* messages sidebar */}
        <Col xs={4} md={4} className="h-100">
          <MessageSidebar
            conversations={conversations}
            activeMessageId={activeMessageId}
            onConversationClick={setActiveMessageId}
          />
        </Col>

        {/* chat area */}
        <Col xs={8} md={8} className="h-100">
          <ChatArea conversationId={activeMessageId} />
        </Col>
      </Row>
    </Container>
  );
}
