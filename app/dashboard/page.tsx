import {
  Users,
  TrendingUp,
  ShoppingCart,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const stats = [
  {
    title: "총 사용자",
    value: "12,345",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    description: "지난 달 대비",
  },
  {
    title: "월간 매출",
    value: "₩8,250,000",
    change: "+8.2%",
    trend: "up",
    icon: DollarSign,
    description: "지난 달 대비",
  },
  {
    title: "신규 주문",
    value: "1,024",
    change: "-3.1%",
    trend: "down",
    icon: ShoppingCart,
    description: "지난 달 대비",
  },
  {
    title: "전환율",
    value: "3.24%",
    change: "+1.7%",
    trend: "up",
    icon: TrendingUp,
    description: "지난 달 대비",
  },
]

const recentActivity = [
  {
    user: "김민수",
    action: "새 주문을 생성했습니다",
    time: "방금 전",
    status: "완료",
    initials: "김",
  },
  {
    user: "이지영",
    action: "계정 정보를 업데이트했습니다",
    time: "5분 전",
    status: "처리중",
    initials: "이",
  },
  {
    user: "박준혁",
    action: "구독을 취소했습니다",
    time: "15분 전",
    status: "취소",
    initials: "박",
  },
  {
    user: "최수연",
    action: "프리미엄 플랜으로 업그레이드했습니다",
    time: "1시간 전",
    status: "완료",
    initials: "최",
  },
  {
    user: "정다운",
    action: "문의를 남겼습니다",
    time: "2시간 전",
    status: "대기중",
    initials: "정",
  },
]

const statusVariant: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  완료: "default",
  처리중: "secondary",
  취소: "destructive",
  대기중: "outline",
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">
          서비스 현황을 한눈에 확인하세요.
        </p>
      </div>

      {/* KPI 카드 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          const isUp = stat.trend === "up"
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center gap-1 mt-1">
                  {isUp ? (
                    <ArrowUpRight className="size-3 text-green-500" />
                  ) : (
                    <ArrowDownRight className="size-3 text-red-500" />
                  )}
                  <span
                    className={`text-xs font-medium ${isUp ? "text-green-500" : "text-red-500"}`}
                  >
                    {stat.change}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {stat.description}
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* 최근 활동 */}
      <Card>
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
          <CardDescription>최근 발생한 사용자 활동 목록입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="size-8">
                    <AvatarFallback className="text-xs">
                      {activity.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{activity.user}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.action}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Badge variant={statusVariant[activity.status] ?? "outline"}>
                    {activity.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {activity.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
