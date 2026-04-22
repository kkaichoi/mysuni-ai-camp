'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface Props {
  right?: React.ReactNode
}

export default function NavHeader({ right }: Props) {
  const pathname = usePathname()

  const tabs = [
    { href: '/dashboard', label: '대시보드' },
    { href: '/upload', label: '데이터 업로드' },
  ]

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between h-14">
          <span className="text-base font-bold text-gray-900">mySUNI 교육 결과 대시보드</span>
          {right}
        </div>
        <div className="flex gap-1">
          {tabs.map(tab => {
            const active = pathname.startsWith(tab.href)
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  active
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </Link>
            )
          })}
        </div>
      </div>
    </header>
  )
}
