import type { ReactNode } from 'react'
import type { RoleId } from '../../types/presentation'
import { ROLE_THEMES } from '../../types/presentation'

interface SlideFrameProps {
  role: RoleId
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  children: ReactNode
  maxWidth?: string
}

export function SlideFrame({
  role,
  eyebrow,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-[1340px]',
}: SlideFrameProps) {
  const theme = ROLE_THEMES[role]

  return (
    <div
      className={`w-full ${maxWidth} mx-auto px-5 sm:px-8 lg:px-10 xl:px-14 flex flex-col justify-center`}
    >
      <header className="mb-3 lg:mb-3.5 xl:mb-7">
        <div className="flex items-center gap-2.5 mb-1">
          <span
            className={`inline-block h-2 w-2 rounded-full ${theme.accentBg}`}
            aria-hidden="true"
          />
          <span
            className={`font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] ${theme.accentText}`}
          >
            {eyebrow}
          </span>
        </div>
        <h1 className="font-display font-extrabold text-[#0F172A] text-3xl sm:text-4xl lg:text-[34px] xl:text-[50px] leading-[1.1] tracking-[-0.025em]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 lg:mt-2 text-base lg:text-lg xl:text-2xl text-[#475569] font-normal leading-snug max-w-4xl">
            {subtitle}
          </p>
        )}
      </header>

      <div className="w-full">{children}</div>
    </div>
  )
}
