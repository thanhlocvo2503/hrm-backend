import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const department = await prisma.department.create({
    data: {
      name: 'Dev Department',
      description: 'Temp department for testing Team',
    },
  });

  const team = await prisma.team.create({
    data: {
      name: 'Backend Team',
      description: 'Team for backend dev',
      department: {
        connect: { id: department.id },
      },
    },
  });

  console.log({ department, team });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
