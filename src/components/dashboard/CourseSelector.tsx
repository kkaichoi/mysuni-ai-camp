'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import type { Course } from '@/types/dashboard'

interface Props {
  courses: Course[]
  selectedCourseId: string
}

export default function CourseSelector({ courses, selectedCourseId }: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('course', e.target.value)
    params.delete('session')
    router.push(`/dashboard?${params.toString()}`)
  }

  return (
    <select
      value={selectedCourseId}
      onChange={handleChange}
      className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {courses.map(course => (
        <option key={course.id} value={course.id}>
          {course.name}
        </option>
      ))}
    </select>
  )
}
