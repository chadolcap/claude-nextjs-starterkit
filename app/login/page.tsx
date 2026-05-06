"use client"

import { FormEvent, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import Link from "next/link"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    // 여기에 실제 로그인 로직 추가
    console.log("로그인 시도:", { email, password })

    // 시뮬레이션을 위한 지연
    await new Promise((resolve) => setTimeout(resolve, 500))

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl font-bold text-center">로그인</CardTitle>
          <CardDescription className="text-center">
            계정에 로그인하여 시작하세요
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 이메일 입력 필드 */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                이메일
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="transition-colors"
              />
            </div>

            {/* 비밀번호 입력 필드 */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                비밀번호
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                className="transition-colors"
              />
            </div>

            {/* 로그인하기 버튼 */}
            <Button
              type="submit"
              className="w-full font-semibold"
              disabled={isLoading}
              size="lg"
            >
              {isLoading ? "로그인 중..." : "로그인하기"}
            </Button>
          </form>

          {/* 구분선 */}
          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 border-t border-muted-foreground/20" />
            <span className="text-xs text-muted-foreground">또는</span>
            <div className="flex-1 border-t border-muted-foreground/20" />
          </div>

          {/* 회원가입 버튼 */}
          <Link href="/signup">
            <Button
              type="button"
              variant="outline"
              className="w-full font-semibold"
              disabled={isLoading}
              size="lg"
            >
              회원가입
            </Button>
          </Link>

          {/* 추가 링크 */}
          <div className="mt-6 text-center">
            <Link
              href="/forgot-password"
              className="text-sm text-primary hover:underline transition-colors"
            >
              비밀번호를 잊으셨나요?
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
