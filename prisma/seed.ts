import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const sampleUsers = [
  {
    clerkId: 'demo-user-1',
    email: 'demo1@marathiverse.com',
    name: 'अर्जुन पाटील',
    handle: '@arjun',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arjun',
    bio: 'मराठी कवी आणि लेखक. निसर्गप्रेमी.',
    location: 'पुणे, महाराष्ट्र',
  },
  {
    clerkId: 'demo-user-2',
    email: 'demo2@marathiverse.com',
    name: 'प्रिया देशमुख',
    handle: '@priya',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya',
    bio: 'कथाकार आणि कलाकार',
    location: 'मुंबई, महाराष्ट्र',
  },
  {
    clerkId: 'demo-user-3',
    email: 'demo3@marathiverse.com',
    name: 'राहुल जाधव',
    handle: '@rahul',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rahul',
    bio: 'डिजिटल आर्टिस्ट',
    location: 'नाशिक, महाराष्ट्र',
  },
]

const samplePosts = [
  {
    title: 'पावसाची रिपरिप',
    content: `पावसाच्या रिपरिपीत भिजताना,
मनातली काही स्वप्ने साकारताना,
हिरवळ सगळीकडे पसरलेली,
निसर्गाची ही लीला न्यारीच वेगळी...

पाऊस पडतो आणि मनाला हरवून जाते,
जुन्या आठवणींना उजाळा देते,
एकाकीपणातही सुख शोधतो,
पावसाच्या थेंबांत मिसळून जातो...`,
    category: 'कविता',
    authorId: 'demo-user-1',
  },
  {
    title: 'आईचा हात',
    content: `आईचा हात म्हणजे देवाचा आशीर्वाद,
तिच्या स्पर्शाने दुःख होते नामशेष,
तिचे प्रेम अमूल्य, तिची माया अनंत,
आईसारखे दुसरे कोणी नाही जगात...

तिचे कष्ट, तिची मेहनत,
आमच्यासाठी तिचे सर्वस्व अर्पण,
आईच्या प्रेमाची तुलनाच नाही,
तिच्याशिवाय जीवन अधुरेच राहते...`,
    category: 'कविता',
    authorId: 'demo-user-2',
  },
  {
    title: 'मराठी भाषेचा गौरव',
    content: `मराठी ही फक्त भाषा नाही, ती एक संस्कृती आहे,
शिवाजी महाराजांच्या पराक्रमांची साक्षीदार आहे,
लोकमान्य टिळक, सावित्रीबाई फुले यांची भूमी आहे,
मराठी भाषा समृद्ध आणि गौरवशाली आहे...

आपण सर्वांनी मराठी भाषेचा अभिमान बाळगला पाहिजे,
तिचा प्रसार आणि संवर्धन केले पाहिजे,
भाषा जिवंत ठेवणे ही आपली जबाबदारी आहे,
मराठी अस्मितेसाठी आपण सर्वांनी एकत्र आले पाहिजे...`,
    category: 'कथा',
    authorId: 'demo-user-1',
  },
  {
    title: 'डिजिटल आर्ट - सूर्यास्त',
    content: `हा एक डिजिटल आर्ट पीस आहे जो सूर्यास्ताचे सौंदर्य दर्शवतो.
निसर्गातील रंगांचा खेळ आणि प्रकाशाची लहरी यांचे सुंदर मिश्रण.

मी हा चित्र तयार करण्यासाठी विविध डिजिटल टूल्सचा वापर केला आहे.
रंगांचे संयोजन आणि प्रकाशाचा खेळ यामुळे हे चित्र जीवंत वाटते.

कलेच्या माध्यमातून निसर्गाचे सौंदर्य व्यक्त करणे हे माझे आवडते काम आहे.`,
    category: 'कला',
    authorId: 'demo-user-3',
    image: 'https://picsum.photos/seed/sunset/800/600',
  },
  {
    title: 'ग्रामीण जीवनाचे सौंदर्य',
    content: `गावाकडचे जीवन म्हणजे निसर्गाच्या जवळ असणारे जीवन,
शहराच्या गर्दीपेक्षा गावाकडचे शांत जीवन अधिक सुंदर,
शेतकरी आणि त्यांचे कष्ट,
गावाकडचे सण आणि उत्सव,
सर्वांचे एकमेकांशी असलेले नाते...

गावाकडे जाऊन आलो की मनाला शांती मिळते,
निसर्गाच्या सान्निध्यात राहिल्याने तणाव दूर होतो,
ग्रामीण जीवनाचे सौंदर्य शब्दांत मांडणे कठीण आहे...`,
    category: 'कथा',
    authorId: 'demo-user-2',
  },
  {
    title: 'महाराष्ट्राचे लोककला',
    content: `महाराष्ट्रात अनेक प्रकारच्या लोककला आहेत,
लावणी, पोवाडा, भारूड, गोंधळ या सर्वांचा समृद्ध वारसा आहे,
या लोककला आपल्या संस्कृतीचा एक भाग आहेत,
आपण सर्वांनी या लोककलांचे जतन आणि संवर्धन केले पाहिजे...

आजकालच्या आधुनिक युगात या लोककला विसरल्या जात आहेत,
पण आपण सर्वांनी प्रयत्न केल्यास या पुन्हा जिवंत करता येतील,
लोककला हे आपल्या महाराष्ट्राचे वैभव आहे...`,
    category: 'कला',
    authorId: 'demo-user-1',
  },
]

async function main() {
  console.log('🌱 Seeding database...')

  // Create users and get their IDs
  const users = []
  for (const userData of sampleUsers) {
    const user = await prisma.user.upsert({
      where: { clerkId: userData.clerkId },
      update: userData,
      create: userData,
    })
    users.push(user)
    console.log(`✅ Created user: ${user.name}`)
  }

  // Map authors to actual user IDs
  const authorMap: Record<string, string> = {
    'demo-user-1': users.find(u => u.clerkId === 'demo-user-1')!.id,
    'demo-user-2': users.find(u => u.clerkId === 'demo-user-2')!.id,
    'demo-user-3': users.find(u => u.clerkId === 'demo-user-3')!.id,
  }

  // Create posts
  for (const postData of samplePosts) {
    await prisma.post.create({
      data: {
        ...postData,
        authorId: authorMap[postData.authorId],
      },
    })
    console.log(`✅ Created post: ${postData.title}`)
  }

  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
