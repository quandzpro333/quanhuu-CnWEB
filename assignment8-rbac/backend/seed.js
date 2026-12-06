require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Permission = require("./models/Permission");
const Role = require("./models/Role");
const User = require("./models/User");

const PERMISSIONS = [
  ["users:read", "Xem danh sách và chi tiết người dùng"],
  ["users:create", "Tạo người dùng"],
  ["users:update", "Sửa thông tin, khóa/mở khóa người dùng"],
  ["users:delete", "Xóa người dùng"],
  ["roles:read", "Xem vai trò và quyền của vai trò"],
  ["roles:create", "Tạo vai trò"],
  ["roles:update", "Sửa vai trò, thay bộ quyền của vai trò"],
  ["roles:delete", "Xóa vai trò"],
  ["roles:assign", "Gán / gỡ vai trò cho người dùng"],
  ["permissions:read", "Xem danh mục quyền"],
].map(([code, description]) => ({
  code,
  resource: code.split(":")[0],
  action: code.split(":")[1],
  description,
}));

const ROLES = [
  {
    code: "super-admin",
    name: "Quản trị viên tối cao",
    description: "Toàn quyền quản trị hệ thống",
    isSystem: true,
    permissions: PERMISSIONS.map((p) => p.code),
  },
  {
    code: "user-manager",
    name: "Quản lý người dùng",
    description: "Quản lý người dùng và gán vai trò trong phạm vi quyền được cấp",
    isSystem: true,
    permissions: [
      "users:read",
      "users:create",
      "users:update",
      "roles:read",
      "roles:assign",
      "permissions:read",
    ],
  },
  {
    code: "auditor",
    name: "Kiểm toán viên",
    description: "Chỉ xem danh sách người dùng, vai trò và danh mục quyền",
    isSystem: true,
    permissions: ["users:read", "roles:read", "permissions:read"],
  },
  {
    code: "member",
    name: "Thành viên",
    description: "Thành viên mặc định, chỉ xem hồ sơ cá nhân",
    isSystem: true,
    permissions: [],
  },
  {
    code: "tro-giang",
    name: "Trợ giảng",
    description: "Hỗ trợ xem danh sách người dùng và vai trò",
    isSystem: false,
    permissions: ["users:read", "roles:read"],
  },
];

const USERS = [
  {
    email: "quan.nh235198@sis.hust.edu.vn",
    fullName: "Nguyễn Hữu Quân",
    phone: "+84987654321",
    password: "Admin@2026",
    roles: ["super-admin"],
  },
  {
    email: "thong.th235101@sis.hust.edu.vn",
    fullName: "Tô Huy Thông",
    phone: "+84912340001",
    password: "User@2026",
    roles: ["user-manager"],
  },
  {
    email: "son.nn235102@sis.hust.edu.vn",
    fullName: "Nguyễn Ngọc Sơn",
    phone: "+84912340002",
    password: "User@2026",
    roles: ["auditor"],
  },
  {
    email: "manh.td235103@sis.hust.edu.vn",
    fullName: "Trần Đức Mạnh",
    phone: "+84912340003",
    password: "User@2026",
    roles: ["member", "tro-giang"],
  },
  {
    email: "quyen.nnv235104@sis.hust.edu.vn",
    fullName: "Nguyễn Ngọc Văn Quyến",
    phone: "+84912340004",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "an.nguyen@sis.hust.edu.vn",
    fullName: "Nguyễn Văn An",
    phone: "+84912345678",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "binh.le@sis.hust.edu.vn",
    fullName: "Lê Thị Bình",
    phone: "+84912345679",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "duc.pham@sis.hust.edu.vn",
    fullName: "Phạm Minh Đức",
    phone: null,
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "hoa.nguyen@sis.hust.edu.vn",
    fullName: "Nguyễn Thị Hoa",
    phone: "+84912345681",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "gv.admin@chacha.id.vn",
    fullName: "Giảng viên Admin",
    phone: null,
    password: "GvAdmin@2026",
    roles: ["super-admin"],
  },
  {
    email: "gv.manager@chacha.id.vn",
    fullName: "Giảng viên Manager",
    phone: null,
    password: "GvManager@2026",
    roles: ["user-manager"],
  },
  {
    email: "gv.auditor@chacha.id.vn",
    fullName: "Giảng viên Auditor",
    phone: null,
    password: "GvAuditor@2026",
    roles: ["auditor"],
  },
  {
    email: "gv.member@chacha.id.vn",
    fullName: "Giảng viên Member",
    phone: null,
    password: "GvMember@2026",
    roles: ["member"],
  },
];

async function seedDatabase() {
  await Promise.all([
    Permission.deleteMany({}),
    Role.deleteMany({}),
    User.deleteMany({}),
  ]);
  await Promise.all([Permission.init(), Role.init(), User.init()]);

  await Permission.insertMany(PERMISSIONS);
  const roles = await Role.insertMany(ROLES);
  const roleId = Object.fromEntries(roles.map((r) => [r.code, r._id]));

  const baseTime = Date.now();
  for (let i = 0; i < USERS.length; i++) {
    const u = USERS[i];
    const ts = new Date(baseTime - i * 60 * 1000);
    await User.create({
      email: u.email,
      fullName: u.fullName,
      phone: u.phone ?? null,
      passwordHash: await bcrypt.hash(u.password, 10),
      roles: u.roles.map((code) => roleId[code]),
      createdAt: ts,
      updatedAt: ts,
    });
  }

  return {
    permissionsCount: PERMISSIONS.length,
    rolesCount: roles.length,
    usersCount: USERS.length,
  };
}

async function main() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const result = await seedDatabase();
    console.log(
      `Đã tạo ${result.permissionsCount} quyền, ${result.rolesCount} role, ${result.usersCount} người dùng.`
    );
  } catch (err) {
    console.error("Seed error:", err);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

if (require.main === module) {
  main();
}

module.exports = { seedDatabase, PERMISSIONS, ROLES, USERS };
