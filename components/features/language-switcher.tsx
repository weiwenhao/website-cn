'use client';

import { usePathname } from 'next/navigation';

export function LanguageSwitcher() {
  const pathname = usePathname();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const englishSiteBaseUrl = 'https://naxlang.org';

  // When served under /cn on the main origin, a plain relative anchor jumps cleanly back into the English app
  // (including preview deployments). When deployed standalone (e.g. nature-lang.cn), link to the English domain.
  const targetHref = basePath
    ? pathname || '/'
    : new URL(pathname, englishSiteBaseUrl).toString();

  return (
    <a
      href={targetHref}
      title="Switch to English"
      className="inline-flex h-8 items-center justify-center border border-[#0E0E10]/15 px-2.5 font-mono text-[11.5px] font-medium tracking-[0.12em] text-[#525252] transition-colors hover:border-[#0E0E10] hover:text-[#0E0E10]"
    >
      EN
    </a>
  );
}
