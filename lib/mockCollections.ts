export interface Collection {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  postCount: number;
  createdAt: string;
  isPublic: boolean;
  posts: { id: string; title: string; category: string }[];
}

export const mockCollections: Collection[] = [
  {
    id: 'col-1',
    name: 'प्रेम कविता संग्रह',
    description: 'प्रेमावर लिहिलेल्या माझ्या आवडत्या कविता',
    coverImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&h=300&fit=crop',
    postCount: 5,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    isPublic: true,
    posts: [
      { id: '1', title: 'साकरे राज्य', category: 'कविता' },
      { id: '4', title: 'मायेचे शब्द', category: 'कविता' },
    ],
  },
  {
    id: 'col-2',
    name: 'निसर्ग कथा',
    description: 'निसर्गावर आधारित कथा आणि कविता',
    coverImage: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&h=300&fit=crop',
    postCount: 3,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    isPublic: true,
    posts: [
      { id: '5', title: 'काळोखीतील आशा', category: 'कथा' },
      { id: '7', title: 'पावसाचे स्वर', category: 'कविता' },
    ],
  },
  {
    id: 'col-3',
    name: 'कला प्रदर्शन',
    description: 'आधुनिक आणि पारंपरिक कलेचा संग्रह',
    coverImage: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=300&fit=crop',
    postCount: 4,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    isPublic: false,
    posts: [
      { id: '3', title: 'आधुनिक पेंटिंग', category: 'कला' },
      { id: '6', title: 'पारंपरिक कला', category: 'कला' },
    ],
  },
];
