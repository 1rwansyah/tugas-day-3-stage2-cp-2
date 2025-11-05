import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  try {
    // Hapus data lama
    await prisma.comment.deleteMany();
    await prisma.post.deleteMany();
    await prisma.user.deleteMany();

    // Buat user
    const alice = await prisma.user.create({
      data: { name: "Alice", email: "alice@example.com" },
    });

    const bob = await prisma.user.create({
      data: { name: "Bob", email: "bob@example.com" },
    });

    // Buat post
    const post1 = await prisma.post.create({
      data: { title: "Tech Post", content: "Content A", authorId: alice.id, category: "Tech" },
    });

    const post2 = await prisma.post.create({
      data: { title: "Life Post", content: "Content B", authorId: bob.id, category: "Lifestyle" },
    });

    const post3 = await prisma.post.create({
      data: { title: "Tech Post 2", content: "Content C", authorId: alice.id, category: "Tech" },
    });

    // Buat comments
    await prisma.comment.createMany({
      data: [
        { content: "Great post!", postId: post1.id },
        { content: "Nice read", postId: post1.id },
        { content: "Informative", postId: post1.id },
        { content: "Love it", postId: post2.id },
        { content: "Good advice", postId: post3.id },
        { content: "Helpful", postId: post3.id },
        { content: "Awesome", postId: post3.id },
        { content: "Interesting", postId: post3.id },
      ],
    });

    console.log("Seeding selesai cihuyyy");
  } catch (e) {
    console.error("Error saat seeding:", e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
