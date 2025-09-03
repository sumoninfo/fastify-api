import { PrismaClient } from '@prisma/client';
import { hashPassword, comparePassword } from '../utils/hash.js';

const prisma = new PrismaClient();

export async function registerUser(email, password) {
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) throw new Error('User already exists');

    const hashed = await hashPassword(password);
    return prisma.user.create({
        data: { email, password: hashed },
        select: { id: true, email: true }
    });
}

export async function loginUser(email, password) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error('User not found');

    const match = await comparePassword(password, user.password);
    if (!match) throw new Error('Invalid password');

    return { id: user.id, email: user.email };
}
