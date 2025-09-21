'use client'

import React from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import { Sun, Moon, Palette } from 'lucide-react'

type Theme = 'light' | 'dark' | 'summer'

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme()

  const themes = [
    { id: 'light', name: 'Light', icon: Sun },
    { id: 'dark', name: 'Dark', icon: Moon },
    { id: 'summer', name: 'Summer', icon: Palette },
  ]

  return (
    <div className="relative group">
      <button
        className="flex items-center gap-2 px-3 py-2 rounded-theme bg-surface border border-theme hover-surface transition-all duration-200"
        aria-label="Theme switcher"
      >
        {(() => {
          const currentTheme = themes.find(t => t.id === theme)
          const IconComponent = currentTheme?.icon
          return IconComponent ? <IconComponent className="w-4 h-4 text-primary" /> : null
        })()}
        <span className="text-sm font-medium text-muted">
          {themes.find(t => t.id === theme)?.name}
        </span>
        <svg
          className="w-4 h-4 text-muted transition-transform duration-200 group-hover:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div className="absolute right-0 top-full mt-2 w-48 bg-surface border border-theme rounded-theme shadow-theme-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className="py-2">
          {themes.map((themeOption) => {
            const IconComponent = themeOption.icon
            return (
              <button
                key={themeOption.id}
                onClick={() => setTheme(themeOption.id as Theme)}
                className={`w-full flex items-center gap-3 px-4 py-2 text-left hover-surface transition-colors duration-200 ${
                  theme === themeOption.id ? 'bg-[var(--hover)] text-primary' : 'text-muted'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span className="text-sm font-medium">{themeOption.name}</span>
                {theme === themeOption.id && (
                  <div className="ml-auto w-2 h-2 bg-primary rounded-full" />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ThemeSwitcher