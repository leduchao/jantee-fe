import { Conversation } from "@/components/layout/message-sidebar";
import { AppConstants } from "../../lib/app-constants";

const BASE_TIME = "2026-04-21T10:20:00.000Z";
const baseMs = new Date(BASE_TIME).getTime();

const minutesAgo = (minutes: number) =>
  new Date(baseMs - minutes * 60 * 1000).toISOString();

const hoursAgo = (hours: number) =>
  new Date(baseMs - hours * 60 * 60 * 1000).toISOString();

const daysAgo = (days: number) =>
  new Date(baseMs - days * 24 * 60 * 60 * 1000).toISOString();

export const conversations: Conversation[] = [
  {
    id: 1,
    username: "Doan Phan",
    lastMessage:
      "Hey, how are you? a long message in this conversation fkjdshfkjdshfiu sdkjfh sdjhjsd hfkjdsh fkjsdhf kjdshfkjdshf kjdsh",
    avatarUrl: AppConstants.DEFAULT_AVATAR_URL,
    createdAt: minutesAgo(0),
    lastMessageFromMe: false,
    lastMessageStatus: "sent",
    unreadCount: 2,
  },
  {
    id: 2,
    username: "Hoai Lam",
    lastMessage: "Hey, how are you?",
    avatarUrl:
      "https://s120-25-ava-talk.zadn.vn/204/0260d3c916f682c529fecf34db581195.jpg?key=FNSVpSF4qNXX-75O2pptow&time=1782099237",
    createdAt: minutesAgo(5),
    lastMessageFromMe: true,
    lastMessageStatus: "sent",
    unreadCount: 0,
  },
  {
    id: 3,
    username: "Duy Thanh Lieu",
    lastMessage: "Hey, how are you?",
    avatarUrl: AppConstants.DEFAULT_AVATAR_URL,
    createdAt: daysAgo(1),
    lastMessageFromMe: false,
    lastMessageStatus: "sent",
    unreadCount: 0,
  },
  {
    id: 4,
    username: "Viet Nguyen",
    lastMessage: "Hey, how are you?",
    avatarUrl:
      "https://s120-25-ava-talk.zadn.vn/155/dc8f89440c36717b206ee3241967bea2.jpg?key=tmPJpaPMZ7hJvI5YWttymA&time=1782099237",
    createdAt: daysAgo(2),
    lastMessageFromMe: false,
    lastMessageStatus: "sent",
    unreadCount: 1,
  },
  {
    id: 5,
    username: "Trang Tran",
    lastMessage: "Hey, how are you?",
    avatarUrl:
      "https://s120-ava-talk.zadn.vn/1/9/7/d/5/120/3fa280062bbc3a9e6a37b92a032007a3.jpg",
    createdAt: hoursAgo(7),
    lastMessageFromMe: true,
    lastMessageStatus: "seen",
    unreadCount: 0,
  },
  {
    id: 11,
    username: "Doan Phan",
    lastMessage:
      "Hey, how are you? a long message in this conversation fkjdshfkjdshfiu sdkjfh sdjhjsd hfkjdsh fkjsdhf kjdshfkjdshf kjdsh",
    avatarUrl: AppConstants.DEFAULT_AVATAR_URL,
    createdAt: minutesAgo(12),
    lastMessageFromMe: false,
    lastMessageStatus: "sent",
    unreadCount: 2,
  },
  {
    id: 21,
    username: "Hoai Lam",
    lastMessage: "Hey, how are you?",
    avatarUrl: AppConstants.DEFAULT_AVATAR_URL,
    createdAt: minutesAgo(18),
    lastMessageFromMe: true,
    lastMessageStatus: "sent",
    unreadCount: 0,
  },
  {
    id: 31,
    username: "Duy Thanh Lieu",
    lastMessage: "Hey, how are you?",
    avatarUrl: AppConstants.DEFAULT_AVATAR_URL,
    createdAt: daysAgo(1),
    lastMessageFromMe: false,
    lastMessageStatus: "sent",
    unreadCount: 0,
  },
  {
    id: 41,
    username: "Viet Nguyen",
    lastMessage: "Hey, how are you?",
    avatarUrl: AppConstants.DEFAULT_AVATAR_URL,
    createdAt: daysAgo(2),
    lastMessageFromMe: false,
    lastMessageStatus: "sent",
    unreadCount: 1,
  },
  {
    id: 51,
    username: "Trang Tran",
    lastMessage: "Hey, how are you?",
    avatarUrl: AppConstants.DEFAULT_AVATAR_URL,
    createdAt: hoursAgo(9),
    lastMessageFromMe: true,
    lastMessageStatus: "seen",
    unreadCount: 0,
  },
  {
    id: 12,
    username: "Doan Phan",
    lastMessage:
      "Hey, how are you? a long message in this conversation fkjdshfkjdshfiu sdkjfh sdjhjsd hfkjdsh fkjsdhf kjdshfkjdshf kjdsh",
    avatarUrl:
      "https://s120-25-ava-talk.zadn.vn/2/c528131e7b329653489a73a2a4e1ffb7.jpg?key=C7HOmFIsOXLXxpJ2BFUciw&time=1781797875",
    createdAt: minutesAgo(25),
    lastMessageFromMe: false,
    lastMessageStatus: "sent",
    unreadCount: 2,
  },
  {
    id: 22,
    username: "Hoai Lam",
    lastMessage: "Hey, how are you?",
    avatarUrl: AppConstants.DEFAULT_AVATAR_URL,
    createdAt: minutesAgo(30),
    lastMessageFromMe: true,
    lastMessageStatus: "sent",
    unreadCount: 0,
  },
  {
    id: 32,
    username: "Duy Thanh Lieu",
    lastMessage: "Hey, how are you?",
    avatarUrl:
      "https://s120-25-ava-talk.zadn.vn/110/6532bc34ff4a85eb0df7a27532f0a51f.jpg?key=ANM-KMeT3zsifWybuWQv2Q&time=1781586990",
    createdAt: daysAgo(1),
    lastMessageFromMe: false,
    lastMessageStatus: "sent",
    unreadCount: 0,
  },
  {
    id: 42,
    username: "Viet Nguyen",
    lastMessage: "Hey, how are you?",
    avatarUrl: AppConstants.DEFAULT_AVATAR_URL,
    createdAt: daysAgo(3),
    lastMessageFromMe: false,
    lastMessageStatus: "sent",
    unreadCount: 1,
  },
  {
    id: 52,
    username: "Trang Tran",
    lastMessage: "Hey, how are you?",
    avatarUrl: AppConstants.DEFAULT_AVATAR_URL,
    createdAt: hoursAgo(12),
    lastMessageFromMe: true,
    lastMessageStatus: "seen",
    unreadCount: 0,
  },
];
