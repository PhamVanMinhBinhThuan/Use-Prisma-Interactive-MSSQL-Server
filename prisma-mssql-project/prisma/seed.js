import { prisma } from '../prismaClient.js';

async function main() {
    console.log(`Start seeding ...`)

    const adminRole = await prisma.role.upsert({
        where: { name: 'ADMIN' },
        update: {},
        create: { name: 'ADMIN', description: 'Quản trị viên hệ thống' },
    })

    const userRole = await prisma.role.upsert({
        where: { name: 'USER' },
        update: {},
        create: { name: 'USER', description: 'Người dùng thông thường' },
    })

    const tagTech = await prisma.tag.upsert({
        where: { name: 'CongNghe' },
        update: {},
        create: { name: 'CongNghe' },
    })

    const tagLife = await prisma.tag.upsert({
        where: { name: 'DoiSong' },
        update: {},
        create: { name: 'DoiSong' },
    })

    const user1 = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            name: 'Admin User',
            phone: '0901234567',
            roleId: adminRole.id,
            posts: {
                create: [
                    {
                        title: 'Giới thiệu về Prisma',
                        content: 'Prisma với JS rất gọn',
                        published: true,
                        tags: {
                            create: [{ tagId: tagTech.id }]
                        },
                    },
                ],
            },
        }
    })

    console.log(`Seeding finished. Create user: ${user1.name}`)
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })