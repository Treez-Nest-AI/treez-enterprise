import Link from "next/link"
import Image from "next/image"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Treez Enterprise Home">
              <Image
          src="/logo.png"
          alt="Treez Enterprise Logo"
          width={120}
          height={60}
          className="h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 lg:h-20 lg:w-20"
          priority
        />
    </Link>
  )
}
