import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database for MarathiVerse Demo Mode...')

  // Create demo user
  const demoUser = await prisma.user.upsert({
    where: { clerkId: 'demo-clerk-id' },
    update: {},
    create: {
      clerkId: 'demo-clerk-id',
      email: 'demo@marathiverse.local',
      name: 'राज शर्मा',
      handle: '@rajsharma',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      bio: 'मराठी साहित्य आणि कलेचे प्रेमी | लेखक | कलाकार',
      location: 'मुंबई, महाराष्ट्र',
      website: 'https://marathiverse.local',
    },
  })

  console.log('✅ Created demo user:', demoUser.name)

  // Create sample posts
  const posts = [
    {
      title: 'साकरे राज्य',
      content: `मिरवा आलो सिंहाचा,
नखी चमकली आकाशात,
आडवा पडला महाकाय सावला,
टोकाला लागला नीलकंठी काक.

मुखवटा खचला चेहर्यावर,
हात फेरला कोरीव कोत्या,
हिरवे पांथरे उडून गेले,
रंग मिसळला धरणीत.`,
      category: 'कविता',
      image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=600&h=400&fit=crop',
    },
    {
      title: 'विल्सन नदीचे रहस्य',
      content: `वरून मृगांनी पोहोचले ते अज्ञात भूमि. तिथे झाडे होती अपार, पण माणूस नव्हते कुणी. तीच घाटी, तीच पर्वत, पण कोणी नव्हते त्याचे बोलणारे. लिखाण होते दगडांवर पूर्वकाळातील, पण कोणी वाचतात नाही.

"हे कथा आहे वरदानाचे किंवा शापाचे?" असा प्रश्न उरून जातो.`,
      category: 'कथा',
    },
    {
      title: 'आधुनिक पेंटिंग: संस्कृति आणि संवेदनशीलता',
      content: `दिव्य रंगांचे मेळ, परंपरेचे संदर्भ आणि आधुनिकतेचा स्पर्श. या पेंटिंगमध्ये मी माझ्या संस्कृतीला नव्या रूपात सादर केले आहे. प्रत्येक रंग, प्रत्येक आकृती, प्रत्येक रेषा एक कथा सांगते.`,
      category: 'कला',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
    },
    {
      title: 'मायेचे शब्द',
      content: `माय, तू कधी दूर जाऊ नकोस,
तुझे हाथ माझ्या हातात,
तुझ्या मुस्कुराटीत संसार,
तुझ्या प्रेमात आकाश.

दिवाळीचा दिवा,
वर्षाचे ढग,
गरमीचे वाहिवाट,
सगळं तुझं मायलोव.`,
      category: 'कविता',
    },
    {
      title: 'काळोखीतील आशा',
      content: `रात्री जेव्हा सगळ काही काळोख होते, तेव्हा एक मेणबत्ती पेटायची. त्या प्रकाशात एका लहान मुलाचे स्वप्न दिसायचे. स्वप्नात तिला दिसायचे एक सुंदर राज्य, जिथे सगळे खुश होते.

सकाळ झाली की स्वप्न गायब झाले, पण मनात राहिल तो संदेश - 'अंधारातही आशा कधी मरत नाही'.`,
      category: 'कथा',
      image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=600&h=400&fit=crop',
    },
    {
      title: 'पारंपरिक कला: आजकाल',
      content: `आमच्या परंपरेचे कला आजही प्रासंगिक आहे. घरघरात, हाती, आयुष्यात तिचा रंग खेळत राहतो. आधुनिक तंत्र वापरून आम्ही या कलेला नव्या पिढीपर्यंत पोहोचवत आहोत.`,
      category: 'कला',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
    },
  ]

  for (const postData of posts) {
    await prisma.post.upsert({
      where: { 
        id: `demo-post-${postData.title.replace(/\s/g, '-').toLowerCase()}` 
      },
      update: {},
      create: {
        id: `demo-post-${postData.title.replace(/\s/g, '-').toLowerCase()}`,
        ...postData,
        authorId: demoUser.id,
      },
    })
    console.log(`✅ Created post: ${postData.title}`)
  }

  console.log('🎉 Database seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
