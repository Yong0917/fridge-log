import Link from 'next/link'
import { Home, List, Plus } from 'lucide-react'
import { LogoutButton } from '@/components/logout-button'
import { FoodItemsProvider } from '@/lib/mock/food-store'

/**
 * 보호 라우트 공통 레이아웃
 * 헤더(로고 + 로그아웃 버튼) + 메인 콘텐츠 + 하단 탭 내비게이션
 * 모바일 퍼스트 (375px 기준)
 */
export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* 헤더: 로고 + 로그아웃 버튼 */}
      <header className="fixed top-0 left-0 right-0 z-50 h-14 border-b bg-background flex items-center justify-between px-4">
        <Link href="/protected" className="font-bold text-lg">
          냉장고 로그
        </Link>
        <LogoutButton />
      </header>

      {/* 메인 콘텐츠: 헤더(56px) + 하단 탭(64px) 공간 확보 */}
      <main className="flex-1 pt-14 pb-16">
        <FoodItemsProvider>
          {children}
        </FoodItemsProvider>
      </main>

      {/* 하단 탭 내비게이션: 홈 / 목록 / 추가 */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 h-16 border-t bg-background flex items-center justify-around">
        <Link
          href="/protected"
          className="flex flex-col items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <Home size={20} />
          <span>홈</span>
        </Link>
        <Link
          href="/protected/items"
          className="flex flex-col items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <List size={20} />
          <span>목록</span>
        </Link>
        <Link
          href="/protected/items/new"
          className="flex flex-col items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <Plus size={20} />
          <span>추가</span>
        </Link>
      </nav>
    </div>
  )
}
