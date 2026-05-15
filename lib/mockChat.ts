export interface ChatUser {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  isOnline: boolean;
  lastSeen?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: ChatUser[];
  lastMessage: Message;
  unreadCount: number;
}

export const chatUsers: ChatUser[] = [
  {
    id: '2',
    name: 'अंजली गुप्ता',
    handle: '@anjalipoet',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    isOnline: true,
  },
  {
    id: '3',
    name: 'विजय पाटील',
    handle: '@vijayart',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    isOnline: false,
    lastSeen: '5 मिनिटांपूर्वी',
  },
  {
    id: '4',
    name: 'प्रिया देशमुख',
    handle: '@priyastories',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    isOnline: true,
  },
  {
    id: '5',
    name: 'आदित्य जोशी',
    handle: '@adityawrites',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    isOnline: false,
    lastSeen: '1 तासापूर्वी',
  },
  {
    id: '6',
    name: 'सीमा पवार',
    handle: '@seemapawar',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    isOnline: true,
  },
];

export const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    participants: [chatUsers[0]],
    lastMessage: {
      id: 'm3',
      conversationId: 'conv-1',
      senderId: '2',
      text: 'हो, मी तुझ्या कवितेचा नवा संग्रह वाचला. खूप सुंदर आहे! तुला खूप दिवसांपासून भेटायचं होतं.',
      timestamp: '2 मिनिटांपूर्वी',
      read: false,
    },
    unreadCount: 2,
  },
  {
    id: 'conv-2',
    participants: [chatUsers[1]],
    lastMessage: {
      id: 'm5',
      conversationId: 'conv-2',
      senderId: '3',
      text: 'नवीन पेंटिंगचं फोटो पाठवतो. तुला आवडेल!',
      timestamp: '15 मिनिटांपूर्वी',
      read: true,
    },
    unreadCount: 0,
  },
  {
    id: 'conv-3',
    participants: [chatUsers[2]],
    lastMessage: {
      id: 'm7',
      conversationId: 'conv-3',
      senderId: '4',
      text: 'धन्यवाद! तुझ्या प्रतिसादामुळे खूप प्रोत्साहन मिळाले. लवकरच नवी कथा लिहित आहे.',
      timestamp: '1 तासापूर्वी',
      read: false,
    },
    unreadCount: 1,
  },
  {
    id: 'conv-4',
    participants: [chatUsers[3]],
    lastMessage: {
      id: 'm9',
      conversationId: 'conv-4',
      senderId: '1',
      text: 'आदित्य, तुझी कविता खूप प्रेरणादायी आहे. पुढचा भाग कधी येणार?',
      timestamp: '3 तासांपूर्वी',
      read: true,
    },
    unreadCount: 0,
  },
  {
    id: 'conv-5',
    participants: [chatUsers[4]],
    lastMessage: {
      id: 'm11',
      conversationId: 'conv-5',
      senderId: '6',
      text: 'हो, नक्की! उद्या भेटूयात. मी काही नवीन कलाकृती घेऊन येते.',
      timestamp: 'काल',
      read: true,
    },
    unreadCount: 0,
  },
];

export const mockMessages: Record<string, Message[]> = {
  'conv-1': [
    {
      id: 'm1',
      conversationId: 'conv-1',
      senderId: '1',
      text: 'नमस्कार अंजली! तू कशी आहेस?',
      timestamp: '10 मिनिटांपूर्वी',
      read: true,
    },
    {
      id: 'm2',
      conversationId: 'conv-1',
      senderId: '2',
      text: 'नमस्कार! मी ठीक आहे. तू सांग?',
      timestamp: '8 मिनिटांपूर्वी',
      read: true,
    },
    {
      id: 'm3',
      conversationId: 'conv-1',
      senderId: '2',
      text: 'हो, मी तुझ्या कवितेचा नवा संग्रह वाचला. खूप सुंदर आहे! तुला खूप दिवसांपासून भेटायचं होतं.',
      timestamp: '2 मिनिटांपूर्वी',
      read: false,
    },
  ],
  'conv-2': [
    {
      id: 'm4',
      conversationId: 'conv-2',
      senderId: '1',
      text: 'विजय, तुझं नवीन पेंटिंग कसं चाललं आहे?',
      timestamp: '20 मिनिटांपूर्वी',
      read: true,
    },
    {
      id: 'm5',
      conversationId: 'conv-2',
      senderId: '3',
      text: 'नवीन पेंटिंगचं फोटो पाठवतो. तुला आवडेल!',
      timestamp: '15 मिनिटांपूर्वी',
      read: true,
    },
  ],
  'conv-3': [
    {
      id: 'm6',
      conversationId: 'conv-3',
      senderId: '1',
      text: 'प्रिया, तुझी कथा "काळोखीतील आशा" खूप सुंदर आहे!',
      timestamp: '2 तासांपूर्वी',
      read: true,
    },
    {
      id: 'm7',
      conversationId: 'conv-3',
      senderId: '4',
      text: 'धन्यवाद! तुझ्या प्रतिसादामुळे खूप प्रोत्साहन मिळाले. लवकरच नवी कथा लिहित आहे.',
      timestamp: '1 तासापूर्वी',
      read: false,
    },
  ],
  'conv-4': [
    {
      id: 'm8',
      conversationId: 'conv-4',
      senderId: '5',
      text: 'स्वतःला सुधारण्याचा प्रयत्न करत आहे. नवीन कविता लिहिली आहे.',
      timestamp: '4 तासांपूर्वी',
      read: true,
    },
    {
      id: 'm9',
      conversationId: 'conv-4',
      senderId: '1',
      text: 'आदित्य, तुझी कविता खूप प्रेरणादायी आहे. पुढचा भाग कधी येणार?',
      timestamp: '3 तासांपूर्वी',
      read: true,
    },
  ],
  'conv-5': [
    {
      id: 'm10',
      conversationId: 'conv-5',
      senderId: '1',
      text: 'सीमा, उद्या कार्यशाळेत भेटूयात का?',
      timestamp: 'काल',
      read: true,
    },
    {
      id: 'm11',
      conversationId: 'conv-5',
      senderId: '6',
      text: 'हो, नक्की! उद्या भेटूयात. मी काही नवीन कलाकृती घेऊन येते.',
      timestamp: 'काल',
      read: true,
    },
  ],
};
