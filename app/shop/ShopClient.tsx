import { Suspense } from 'react'
import ShopClient from './ShopClient'

export const revalidate = 60

export default function ShopPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ShopClient />
    </Suspense>
  )
}