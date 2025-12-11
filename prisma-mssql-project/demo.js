import { prisma } from "./prismaClient.js";

async function main() {
  console.log(`--- BẮT ĐẦU ---`);
  // Create
  // const createPost = await prisma.post.create({
  //     data: {
  //         title: 'Học Prisma Nâng Cao',
  //         content: 'Demo chức năng phân trang và sắp xếp',
  //         published: true,
  //         author: {
  //             connect: { email: 'admin@example.com' },
  //         },
  //         tags: {
  //             create: [
  //                 {
  //                     tag: {
  //                         connect: { name: 'CongNghe' },
  //                     },
  //                 },
  //             ],
  //         },
  //     },
  // })
  // console.log(`1. Created Post:`, createPost);

  //Read
  // // 1. Lấy danh sách tất cả User
  // const allUsers = await prisma.post.findMany();
  // console.log(`Danh sách User:`, allUsers);

  // // 2. Lấy chi tiết 1 User theo Email (Unique field)
  // const userDetail = await prisma.user.findUnique({
  //     where: {
  //         email: 'admin@example.com'
  //     },
  // });
  // console.log(`Chi tiết User:`, userDetail);

  // Update
  // const updatePost = await prisma.post.update({
  //     where: { id: 1 },
  //     data: { title: 'Học Prisma Nâng Cao - Updated' },
  // });
  // console.log(`3. Updated Post:`, updatePost);

  // Delete
  // Bước 1: Xóa dữ liệu trong bảng liên quan PostTag trước
  // await prisma.postTag.deleteMany({
  //     where: {
  //         postId: 2
  //     },
  // });

  // Bước 2: Sau đó mới xóa được Post
  // const deletePost = await prisma.post.delete({
  //     where: {
  //         id: 2
  //     },
  // });
  // console.log(`Đã xóa thành công Post ID`);

  // Query nâng cao
  // const advancedQuery = await prisma.post.findMany({
  //     where: {
  //         // published: true,
  //         title: { contains: 'Prisma' },
  //     },
  //     orderBy: {
  //         id: 'desc'
  //     },
  //     take: 2,
  //     skip: 0,
  // });
  // console.log(`3. Advanced Query Result:`, advancedQuery);

  // Demo Eager Loading
  // const eagerLoading = await prisma.user.findUnique({
  //     where: { email: 'admin@example.com' },
  //     include: {
  //         role: true,
  //         posts: true,
  //     },
  // });
  // console.log(`4. Eager Loading (User + Role + Posts):`, eagerLoading);

  // 5. Quan hệ One-to-Many
  // const eagerLoading = await prisma.user.findUnique({
  //   where: { email: "admin@example.com" },
  //   include: {
  //     posts: true, // Lấy luôn danh sách bài viết của User này
  //   },
  // });
  // console.log(`5. One-to-many:`, eagerLoading);

  //6. Quan hệ Many-to-Many
  //   const postsWithPrisma = await prisma.post.findMany({
  //     where: {
  //       tags: {
  //         some: {
  //           tag: {
  //             name: "CongNghe",
  //           },
  //         },
  //       },
  //     },
  //   });
  //   console.log(`6. Many-to-Many:`, postsWithPrisma);

  // 7. Inner Join
  //   const innerJoin = await prisma.user.findMany({
  //     where: {
  //       posts: {
  //         some: {},
  //       },
  //     },
  //     include: {
  //       posts: true,
  //     },
  //   });

  //   console.log(`7. Inner Join:`, JSON.stringify(innerJoin, null, 2));

  // 8. Left Join
  //   const newUser = await prisma.user.create({
  //     data: {
  //       email: "nhanvienB@example.com",
  //       name: "Nguyễn Văn b",
  //       phone: "0912345678",
  //       roleId: 2,
  //     },
  //   });

  //   console.log("Đã tạo thành công User:", newUser);

  //   const leftJoin = await prisma.user.findMany({
  //     include: {
  //       posts: true,
  //     },
  //   });
  //   console.log(`8. Left Join:`, JSON.stringify(leftJoin, null, 2));
  // }

  // 9. Count
  // const totalUsers = await prisma.user.count();
  // console.log(`9. Tổng số User: ${totalUsers}`);

  // 10. Group by
  // const usersByRole = await prisma.user.groupBy({
  //     by: ['roleId'], // Gom nhóm theo Role ID
  //     _count: {
  //         _all: true, // Đếm tổng số user trong mỗi nhóm role
  //     },
  //     orderBy: {
  //         roleId: 'asc' // Sắp xếp theo ID role tăng dần
  //     }
  // });

  // // Hiển thị kết quả
  // console.log(`10. Thống kê số lượng User theo Role`,usersByRole);

  // 11. Raw SQL
//   const allUsers = await prisma.$queryRaw`SELECT * FROM [User]`;
//   console.log(`11. Lấy tất cả User`, allUsers);

  // 12. Transaction
  console.log(`12. Transaction:`);

  try {
    // TRANSACTION: Nhét tất cả lệnh muốn chạy cùng nhau vào một mảng []
    // Nguyên tắc: Cùng sống hoặc cùng chết.

    const result = await prisma.$transaction([
      // Lệnh 1: Đổi tên User có ID = 1
      prisma.user.update({
        where: { id: 1 },
        data: { name: "New User 1" },
      }),

      // Lệnh 2: Đổi tên User có ID = 9999 (ID này không tồn tại -> Gây Lỗi)
      prisma.user.update({
        where: { id: 2 },
        data: { name: "New User 2" },
      }),
    ]);

    console.log("Thực hiện thành công!", result);
  } catch (error) {
    console.log(
      "Thực hiện thất bại! Tất cả thay đổi (kể cả Lệnh 1) đã bị hủy bỏ."
    );
  }
}

main()
  .catch((e) => console.error(e))

  .finally(async () => await prisma.$disconnect());
