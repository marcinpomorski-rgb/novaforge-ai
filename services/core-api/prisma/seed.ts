import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create test user
  const user = await prisma.users.create({
    data: {
      discord_id: '123456789',
      username: 'testuser',
      email: 'test@example.com',
      avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4',
      is_verified: true,
      verified_at: new Date(),
    },
  });

  console.log('✅ Test user created:', user.id);

  // Create subscription
  const subscription = await prisma.subscriptions.create({
    data: {
      user_id: user.id,
      plan_type: 'pro',
      status: 'active',
      current_period_start: new Date(),
      current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    },
  });

  console.log('✅ Subscription created:', subscription.id);

  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((error) => {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
