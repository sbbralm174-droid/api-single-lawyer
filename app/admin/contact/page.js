'use client'

//import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import ContactInfoDashboard from '@/components/admin/ContactInfoDashboard'
import Map from '@/components/create-update-map'

export default function AdminContactPage() {
  //const { data: session, status } = useSession()
  const router = useRouter()

//   useEffect(() => {
//     if (status === 'unauthenticated' || session?.user?.role !== 'admin') {
//       router.push('/login')
//     }
//   }, [session, status, router])

//   if (status === 'loading') {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
//       </div>
//     )
//   }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
     
      <ContactInfoDashboard />
    </div>
  )
}