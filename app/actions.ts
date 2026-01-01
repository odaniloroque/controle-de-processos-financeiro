"use server"

import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createUser(name: string, email: string, password: string, role: "USER" | "ADMIN") {
    if (!email || !password) {
        throw new Error("Campos obrigatórios não preenchidos")
    }

    const existingUser = await prisma.user.findUnique({
        where: { email }
    })

    if (existingUser) {
        throw new Error("Este email já está em uso")
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role,
        },
    })

    revalidatePath("/admin/users")
    redirect("/admin/users")
}

export async function deleteUser(userId: string) {
    if (!userId) return

    await prisma.user.delete({
        where: { id: userId },
    })

    revalidatePath("/admin/users")
}
