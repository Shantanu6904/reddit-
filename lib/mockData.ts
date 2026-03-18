export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  posts: number;
}

export interface Post {
  id: string;
  author: User;
  category: 'कविता' | 'कथा' | 'कला';
  title: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  liked?: boolean;
}

export const currentUser: User = {
  id: '1',
  name: 'राज शर्मा',
  handle: '@rajsharma',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  bio: 'मराठी साहित्य आणि कलेचा प्रेमी | लेखक | कलाकार',
  followers: 2341,
  following: 845,
  posts: 156,
};

export const mockUsers: User[] = [
  {
    id: '2',
    name: 'अंजली गुप्ता',
    handle: '@anjalipoet',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bio: 'कवयित्री | मराठी भाषेचे रक्षक | सृजनशील विचार',
    followers: 3245,
    following: 567,
    posts: 234,
  },
  {
    id: '3',
    name: 'विजय पाटील',
    handle: '@vijayart',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bio: 'डिजिटल कलाकार | परंपरेवादी कला | आधुनिक दृष्टिकोण',
    followers: 1876,
    following: 432,
    posts: 189,
  },
  {
    id: '4',
    name: 'प्रिया देशमुख',
    handle: '@priyastories',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bio: 'कथा लेखक | बाल साहित्य | शिक्षण',
    followers: 2654,
    following: 321,
    posts: 198,
  },
];

export const mockPosts: Post[] = [
  {
    id: '1',
    author: mockUsers[0],
    category: 'कविता',
    title: 'साकरे राज्य',
    content: `मिरवा आलो सिंहाचा,
    नखी चमकली आकाशात,
    आडवा पडला महाकाय सावला,
    टोकाला लागला नीलकंठी काक।
    
    मुखवटा खचला चेहर्यावर,
    हात फेरला कोरीव कोत्या,
    हिरवे पांथरे उडून गेले,
    रंग मिसळला धरणीत।`,
    image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=600&h=400&fit=crop',
    likes: 342,
    comments: 45,
    shares: 23,
    timestamp: '2 तास आधी',
    liked: true,
  },
  {
    id: '2',
    author: mockUsers[1],
    category: 'कथा',
    title: 'विल्सन नदीचे रहस्य',
    content: `वरून मृगांनी पोहोचले ते अज्ञात भूमि. तिथे झाडे होती अपार, पण माणूस नव्हते कुणी. तीच घाटी, तीच पर्वत, पण कोणी नव्हते त्याचे बोलणारे. लिखाण होते दगडांवर पूर्वकाळातील, पण कोणी वाचतात नाही.
    
    "हे कथा आहे वरदानाचे किंवा शापाचे?" असा प्रश्न उरून जातो.`,
    likes: 287,
    comments: 32,
    shares: 18,
    timestamp: '4 तास आधी',
  },
  {
    id: '3',
    author: mockUsers[2],
    category: 'कला',
    title: 'आधुनिक पेंटिंग: संस्कृति आणि संवेदनशीलता',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
    content: `दिव्य रंगांचे मेळ, परंपरेचे संदर्भ आणि आधुनिकतेचा स्पर्श. या पेंटिंगमध्ये मी माझ्या संस्कृतीला नव्या रूपात सादर केले आहे. प्रत्येक रंग, प्रत्येक आकृती, प्रत्येक रेषा एक कथा सांगते.`,
    likes: 512,
    comments: 67,
    shares: 34,
    timestamp: '6 तास आधी',
  },
  {
    id: '4',
    author: mockUsers[3],
    category: 'कविता',
    title: 'मायेचे शब्द',
    content: `माय, तू कधी दूर जाऊ नकोस,
    तुझे हाथ माझ्या हाथात,
    तुझ्या मुस्कुराटीत संसार,
    तुझ्या प्रेमात आकाश.
    
    दिवाळीचा दिवा,
    वर्षाचे ढग,
    गरमीचे वाहिवाट,
    सगळं तुझं मायलोव.`,
    likes: 894,
    comments: 123,
    shares: 87,
    timestamp: '8 तास आधी',
    liked: true,
  },
  {
    id: '5',
    author: mockUsers[0],
    category: 'कथा',
    title: 'काळोखीतील आशा',
    content: `रात्री जेव्हा सगळ काही काळोख होते, तेव्हा एक मेणबत्ती पेटायची. त्या प्रकाशात एका लहान मुलाचे स्वप्न दिसायचे. स्वप्नात तिला दिसायचे एक सुंदर राज्य, जिथे सगळे खुश होते.
    
    सकाळ झाली की स्वप्न गायब झाले, पण मनात राहिल तो संदेश - 'अंधारातही आशा कधी मरत नाही'.`,
    image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=600&h=400&fit=crop',
    likes: 456,
    comments: 54,
    shares: 28,
    timestamp: '10 तास आधी',
  },
  {
    id: '6',
    author: mockUsers[1],
    category: 'कला',
    title: 'पारंपरिक कला: आजकाल',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
    content: `आमच्या परंपरेचे कला आजही प्रासंगिक आहे. घरघरात, हाती, आयुष्यात तिचा रंग खेळत राहतो. आधुनिक तंत्र वापरून आम्ही या कलेला नव्या पिढीपर्यंत पोहोचवत आहोत.`,
    likes: 623,
    comments: 78,
    shares: 42,
    timestamp: 'काल',
  },
];

export const categories = [
  { id: 'all', name: 'सर्व', icon: '📚' },
  { id: 'kavita', name: 'कविता', icon: '✍️' },
  { id: 'katha', name: 'कथा', icon: '📖' },
  { id: 'kala', name: 'कला', icon: '🎨' },
];
