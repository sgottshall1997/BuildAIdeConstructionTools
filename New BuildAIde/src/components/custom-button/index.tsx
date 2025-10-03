import React from 'react'
import { cn } from '@/lib/utils'

interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'filled' | 'outlined'
    bgColor?: string
    borderColor?: string
    textColor?: string
    hoverBgColor?: string
    hoverTextColor?: string
    children: React.ReactNode
}

export function CustomButton({
    variant = 'filled',
    bgColor = '#1D3679',
    borderColor = '#1D3679',
    textColor,
    hoverBgColor,
    hoverTextColor,
    children,
    className,
    ...props
}: CustomButtonProps) {
    const baseStyles = "rounded-full font-medium transition-all duration-500 border-2 transform"

    // Initial styles
    const getVariantStyles = () => {
        if (variant === 'outlined') {
            return {
                backgroundColor: 'transparent',
                borderColor: borderColor,
                color: textColor || borderColor,
            }
        }
        return {
            backgroundColor: bgColor,
            borderColor: borderColor,
            color: textColor || 'white',
        }
    }

    // Hover styles
    const getHoverStyles = () => {
        if (variant === 'outlined') {
            return {
                '--hover-bg': hoverBgColor || borderColor,
                '--hover-text': hoverTextColor || 'white',
            } as React.CSSProperties
        }
        return {
            '--hover-bg': hoverBgColor || 'transparent',
            '--hover-text': hoverTextColor || borderColor,
        } as React.CSSProperties
    }

    return (
        <button
            className={cn(
                baseStyles,
                "hover:scale-105",
                "hover:bg-[var(--hover-bg)] hover:text-[var(--hover-text)]",
                className
            )}
            style={{
                ...getVariantStyles(),
                ...getHoverStyles(),
            }}
            onMouseEnter={(e) => {
                const btn = e.currentTarget
                if (variant === 'filled') {
                    btn.style.backgroundColor = hoverBgColor || 'transparent'
                    btn.style.color = hoverTextColor || borderColor
                    btn.style.borderColor = borderColor
                } else {
                    btn.style.backgroundColor = hoverBgColor || borderColor
                    btn.style.color = hoverTextColor || 'white'
                    btn.style.borderColor = borderColor
                }
            }}
            onMouseLeave={(e) => {
                const btn = e.currentTarget
                const original = getVariantStyles()
                btn.style.backgroundColor = original.backgroundColor
                btn.style.color = original.color
                btn.style.borderColor = original.borderColor
            }}
            {...props}
        >
            {children}
        </button>
    )
}
