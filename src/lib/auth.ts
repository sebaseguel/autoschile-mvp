import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { prisma } from "./prisma"
import bcrypt from "bcryptjs"

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Contraseña", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Credenciales inválidas")
        }

        const usuario = await prisma.usuario.findUnique({
          where: { email: credentials.email }
        })

        if (!usuario) {
          throw new Error("Usuario no encontrado")
        }

        const passwordMatch = await bcrypt.compare(credentials.password, usuario.password)

        if (!passwordMatch) {
          throw new Error("Contraseña incorrecta")
        }

        return {
          id: usuario.id,
          email: usuario.email,
          name: usuario.nombre,
        }
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
      }
      return session
    }
  }
}

