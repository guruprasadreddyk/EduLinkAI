import { prisma } from './db/prisma'

export async function seedDatabase() {
  try {
    console.log('🌱 Seeding database...')

    // Create sample students
    const student1 = await prisma.user.upsert({
      where: { email: 'student@demo.com' },
      update: {},
      create: {
        id: '1',
        email: 'student@demo.com',
        name: 'Demo Student',
        role: 'STUDENT',
        isVerified: true,
        profile: {
          create: {
            bio: 'Computer Science student passionate about AI and machine learning',
            university: 'IIT Delhi',
            degree: 'B.Tech Computer Science',
            graduationYear: 2025,
            skills: JSON.stringify(['JavaScript', 'Python', 'React', 'Node.js']),
            interests: JSON.stringify(['AI/ML', 'Web Development', 'Data Science']),
            isAvailableForMentorship: false,
            mentorshipCapacity: 0
          }
        }
      }
    })

    const student2 = await prisma.user.upsert({
      where: { email: 'priya.student@demo.com' },
      update: {},
      create: {
        id: '3',
        email: 'priya.student@demo.com',
        name: 'Priya Sharma',
        role: 'STUDENT',
        isVerified: true,
        profile: {
          create: {
            bio: 'Final year student interested in product management and tech leadership',
            university: 'IIT Bombay',
            degree: 'B.Tech Electronics',
            graduationYear: 2024,
            skills: JSON.stringify(['Product Management', 'UI/UX', 'Analytics', 'Leadership']),
            interests: JSON.stringify(['Product Strategy', 'User Experience', 'Tech Leadership']),
            isAvailableForMentorship: false,
            mentorshipCapacity: 0
          }
        }
      }
    })

    // Create sample alumni
    const alumni1 = await prisma.user.upsert({
      where: { email: 'alumni@demo.com' },
      update: {},
      create: {
        id: '2',
        email: 'alumni@demo.com',
        name: 'Rajesh Kumar',
        role: 'ALUMNI',
        isVerified: true,
        profile: {
          create: {
            bio: 'Senior Software Engineer at Google with 8+ years of experience in distributed systems',
            company: 'Google',
            position: 'Senior Software Engineer',
            location: 'Bangalore, India',
            university: 'IIT Delhi',
            degree: 'B.Tech Computer Science',
            graduationYear: 2016,
            skills: JSON.stringify(['Java', 'Python', 'Distributed Systems', 'System Design', 'Leadership']),
            interests: JSON.stringify(['System Architecture', 'Mentoring', 'Open Source']),
            isAvailableForMentorship: true,
            mentorshipCapacity: 5,
            linkedin: 'https://linkedin.com/in/rajesh-kumar',
            github: 'https://github.com/rajesh-kumar'
          }
        }
      }
    })

    const alumni2 = await prisma.user.upsert({
      where: { email: 'sarah.alumni@demo.com' },
      update: {},
      create: {
        id: '4',
        email: 'sarah.alumni@demo.com',
        name: 'Sarah Chen',
        role: 'ALUMNI',
        isVerified: true,
        profile: {
          create: {
            bio: 'Product Manager at Microsoft, passionate about building products that impact millions',
            company: 'Microsoft',
            position: 'Senior Product Manager',
            location: 'Seattle, USA',
            university: 'IIT Bombay',
            degree: 'B.Tech Computer Science',
            graduationYear: 2018,
            skills: JSON.stringify(['Product Management', 'Strategy', 'Data Analysis', 'User Research']),
            interests: JSON.stringify(['Product Strategy', 'User Experience', 'Mentoring']),
            isAvailableForMentorship: true,
            mentorshipCapacity: 3,
            linkedin: 'https://linkedin.com/in/sarah-chen'
          }
        }
      }
    })

    // Create user points for gamification
    await prisma.userPoints.upsert({
      where: { userId: student1.id },
      update: {},
      create: {
        userId: student1.id,
        totalPoints: 150,
        currentLevel: 2,
        mentorshipPoints: 50,
        referralPoints: 0,
        engagementPoints: 100
      }
    })

    await prisma.userPoints.upsert({
      where: { userId: alumni1.id },
      update: {},
      create: {
        userId: alumni1.id,
        totalPoints: 500,
        currentLevel: 5,
        mentorshipPoints: 300,
        referralPoints: 150,
        engagementPoints: 50
      }
    })

    console.log('✅ Database seeded successfully!')
    console.log(`Created users:`)
    console.log(`- Student: ${student1.name} (${student1.email})`)
    console.log(`- Student: ${student2.name} (${student2.email})`)
    console.log(`- Alumni: ${alumni1.name} (${alumni1.email})`)
    console.log(`- Alumni: ${alumni2.name} (${alumni2.email})`)

  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('🎉 Seeding completed!')
      process.exit(0)
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error)
      process.exit(1)
    })
}
