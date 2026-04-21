import { Message } from "@/components/layout/chat-area";

export const BASE_TIME = "2026-04-21T10:20:00.000Z";
const baseMs = new Date(BASE_TIME).getTime();

const minutesAgo = (minutes: number) =>
  new Date(baseMs - minutes * 60 * 1000).toISOString();

export const fakeMessages: Message[] = [
  {
    id: 1,
    content: "Hey, how are you?",
    senderId: 2,
    createdAt: minutesAgo(10),
    status: "seen",
  },
  {
    id: 2,
    content: "I'm doing great! Thanks for asking. How about you?",
    senderId: 1,
    createdAt: minutesAgo(9),
    status: "seen",
  },
  {
    id: 3,
    content: "Pretty good! Been busy with work lately.",
    senderId: 2,
    createdAt: minutesAgo(8),
    status: "seen",
  },
  {
    id: 4,
    content: "Same here. The project deadline is coming up next week.",
    senderId: 1,
    createdAt: minutesAgo(7),
    status: "seen",
  },
  {
    id: 5,
    content: "Let me know if you need any help!",
    senderId: 2,
    createdAt: minutesAgo(6),
    status: "seen",
  },
  {
    id: 6,
    content: "Will do! Thanks 😊",
    senderId: 1,
    createdAt: minutesAgo(5),
    status: "seen",
  },
  {
    id: 7,
    content: "By the way, are you free this weekend?",
    senderId: 2,
    createdAt: minutesAgo(4),
    status: "sent",
  },
  {
    id: 8,
    content: "Yeah I think so, why?",
    senderId: 1,
    createdAt: minutesAgo(3),
    status: "seen",
  },
  {
    id: 9,
    content: "Want to grab coffee? There's a new cafe opened near the office.",
    senderId: 2,
    createdAt: minutesAgo(2),
    status: "sent",
  },
  {
    id: 10,
    content: "Sure! Saturday afternoon works for me.",
    senderId: 1,
    createdAt: minutesAgo(1),
    status: "sent",
  },
];
