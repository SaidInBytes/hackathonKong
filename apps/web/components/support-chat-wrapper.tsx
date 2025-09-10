"use client"

import { PopoverChat } from "@repo/chat-provider"
import { useAuth } from "@/lib/context/auth-context"
import { useEffect } from "react"

export default function SupportChatWrapper() {
  const { user, login } = useAuth()

  useEffect(() => {
    if (!user) {
      login()
    }
  }, [user])

  if (!user) {
    return null
  }

  return <PopoverChat user={user} />
}
