import { permanentRedirect } from 'next/navigation'

export default function CartPage() {
  permanentRedirect('/checkout')
}
