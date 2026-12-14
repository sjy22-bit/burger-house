'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="tabs">
      <Link href="/" className={pathname === '/' ? 'tab active' : 'tab'}>🍔 메뉴판</Link>
      <Link href="/side" className={pathname === '/side' ? 'tab active' : 'tab'}>🍟 세트 팁</Link>
      <Link href="/info" className={pathname === '/info' ? 'tab active' : 'tab'}>🏪 매장 안내</Link>
    </nav>
  );
}
