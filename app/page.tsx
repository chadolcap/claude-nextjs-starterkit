import Link from "next/link"
import {
  Zap,
  Shield,
  Palette,
  MonitorSmartphone,
  ArrowRight,
  ExternalLink,
} from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

const features = [
  {
    icon: Zap,
    title: "빠른 개발",
    description:
      "Next.js 16 App Router와 Turbopack으로 즉각적인 HMR을 경험하세요. 개발 속도를 극대화합니다.",
  },
  {
    icon: Shield,
    title: "타입 안전성",
    description:
      "TypeScript strict 모드로 런타임 오류를 사전에 방지합니다. 안정적인 코드베이스를 유지하세요.",
  },
  {
    icon: Palette,
    title: "현대적인 UI",
    description:
      "shadcn/ui와 TailwindCSS v4로 아름답고 접근성 높은 인터페이스를 구현합니다.",
  },
  {
    icon: MonitorSmartphone,
    title: "반응형 디자인",
    description:
      "모바일부터 데스크탑까지 모든 화면 크기에 완벽하게 대응하는 레이아웃을 제공합니다.",
  },
]

const techStack = [
  "Next.js 16",
  "TypeScript",
  "TailwindCSS v4",
  "shadcn/ui",
  "lucide-react",
  "next-themes",
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero 섹션 */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {techStack.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
            빠르게 시작하는
            <br />
            <span className="text-primary">Next.js 스타터킷</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-10">
            Next.js 16, TypeScript, TailwindCSS v4, shadcn/ui로 구성된 현대적인
            웹 개발 스타터킷입니다. 설정 없이 바로 개발을 시작하세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
              대시보드 보기
              <ArrowRight className="ml-2 size-4" />
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <ExternalLink className="mr-2 size-4" />
              GitHub
            </a>
          </div>
        </section>

        {/* Features 섹션 */}
        <section className="border-t border-border bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                주요 기능
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                생산성을 높이는 필수 기능들이 모두 포함되어 있습니다.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <Card key={feature.title} className="border-border">
                    <CardHeader>
                      <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 mb-3">
                        <Icon className="size-5 text-primary" />
                      </div>
                      <CardTitle className="text-base">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* 시작하기 섹션 */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            지금 시작하세요
          </h2>
          <p className="text-muted-foreground mb-8">
            터미널에서 명령어 하나로 바로 시작할 수 있습니다.
          </p>
          <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted px-6 py-3 font-mono text-sm">
            <span className="text-muted-foreground">$</span>
            <span>npm run dev</span>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
