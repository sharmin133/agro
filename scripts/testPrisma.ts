import prisma from "@/app/lib/prisma";


async function main() {
  // Fetch all users
  const users = await prisma.user.findMany();
  console.log("All users:", users);

  // Example: create a test user
  const newUser = await prisma.user.create({
    data: {
      name: "Test User",
      email: "testuser@example.com",
      hashedPassword: "test123", 
    },
  });
  console.log("Created user:", newUser);
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
