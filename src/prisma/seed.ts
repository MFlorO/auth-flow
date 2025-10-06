import { prisma } from "../config/prisma";
const bcrypt = require("bcryptjs");
const { seed } = require("../config/env");

(async () => {
  if (!seed.ADMIN_EMAIL || !seed.ADMIN_PASSWORD) {
    console.log("Seed: faltan ADMIN_EMAIL/ADMIN_PASSWORD");
    process.exit(0);
  }
  const existing = await prisma.user.findUnique({ where: { email: seed.ADMIN_EMAIL } });
  if (!existing) {
    const hash = await bcrypt.hash(seed.ADMIN_PASSWORD, 10);
    await prisma.user.create({
      data: { email: seed.ADMIN_EMAIL , password: hash, role: "ADMIN" }
    });
    console.log("Admin creado:", seed.ADMIN_EMAIL);
  } else {
    console.log("Admin ya existe:", seed.ADMIN_EMAIL);
  }
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
