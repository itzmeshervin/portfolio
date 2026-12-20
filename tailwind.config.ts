import type { Config } from "tailwindcss";
import plugin from 'tailwindcss/plugin';

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				// Site palette (CSS variables, switch with data-theme)
				bg: 'rgb(var(--bg) / <alpha-value>)',
				surface: 'rgb(var(--surface) / <alpha-value>)',
				fg: 'rgb(var(--fg) / <alpha-value>)',
				subtle: 'rgb(var(--muted) / <alpha-value>)',
				line: 'rgb(var(--line) / <alpha-value>)',
				brand: 'rgb(var(--brand) / <alpha-value>)',
				'brand-2': 'rgb(var(--brand-2) / <alpha-value>)',
				'brand-fg': 'rgb(var(--brand-fg) / <alpha-value>)',
				// Terminal palette mapped onto the site palette
				neon: 'rgb(var(--brand) / <alpha-value>)',
				'neon-dim': 'rgb(var(--brand) / <alpha-value>)',
				cyber: 'rgb(var(--brand-2) / <alpha-value>)',
				'cyber-dim': 'rgb(var(--brand-2) / <alpha-value>)',
				amber: '#ffb300',
				'red-alert': '#ff1744',
				darkbg: '#05050c',
				darkcard: '#0a0a14',
				darkgreen: '#005418',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			fontFamily: {
				sans: ['Geist', 'system-ui', 'sans-serif'],
				serif: ['Instrument Serif', 'Georgia', 'serif'],
				mono: ['Geist Mono', 'ui-monospace', 'monospace'],
				orbitron: ['Orbitron', 'sans-serif'],
				terminal: ['Geist Mono', 'ui-monospace', 'monospace'],
				grotesk: ['Space Grotesk', 'sans-serif'],
				// Legacy aliases
				spacemono: ['JetBrains Mono', 'monospace'],
				sharetech: ['Share Tech Mono', 'monospace'],
				fira: ['JetBrains Mono', 'monospace'],
			},
			backgroundImage: {
				'hex-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L60 15 L60 45 L30 60 L0 45 L0 15 Z' fill='none' stroke='rgba(0,255,65,0.04)' stroke-width='0.5'/%3E%3C/svg%3E\")",
				'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0 L40 0 L40 40 L0 40 Z' fill='none' stroke='rgba(0,255,65,0.035)' stroke-width='0.5'/%3E%3C/svg%3E\")",
			},
			keyframes: {
				marquee: {
					from: { transform: 'translateX(0)' },
					to: { transform: 'translateX(-50%)' }
				},
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'text-blink': {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0' }
				},
				'neon-pulse': {
					'0%, 100%': {
						textShadow: '0 0 5px #00ff41, 0 0 10px #00ff41'
					},
					'50%': {
						textShadow: '0 0 10px #00ff41, 0 0 25px #00ff41, 0 0 40px #00ff41'
					}
				},
				'cyber-pulse': {
					'0%, 100%': {
						textShadow: '0 0 5px #00e5ff, 0 0 10px #00e5ff'
					},
					'50%': {
						textShadow: '0 0 10px #00e5ff, 0 0 25px #00e5ff, 0 0 40px #00e5ff'
					}
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(16px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-in-fast': {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' }
				},
				'slide-up': {
					'0%': { transform: 'translateY(30px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' }
				},
				'slide-in-right': {
					'0%': { transform: 'translateX(30px)', opacity: '0' },
					'100%': { transform: 'translateX(0)', opacity: '1' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-8px)' }
				},
				'radar-ping': {
					'0%': { transform: 'scale(1)', opacity: '0.8' },
					'100%': { transform: 'scale(2.5)', opacity: '0' }
				},
				'border-flow': {
					'0%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' },
					'100%': { backgroundPosition: '0% 50%' }
				},
				'count-up': {
					'0%': { opacity: '0', transform: 'scale(0.8)' },
					'100%': { opacity: '1', transform: 'scale(1)' }
				},
				'spin-slow': {
					'from': { transform: 'rotate(0deg)' },
					'to': { transform: 'rotate(360deg)' }
				},
				'bar-fill': {
					'0%': { width: '0%' },
					'100%': { width: 'var(--bar-width)' }
				}
			},
			animation: {
				marquee: 'marquee 40s linear infinite',
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'text-blink': 'text-blink 1s step-end infinite',
				'neon-pulse': 'neon-pulse 2.5s ease-in-out infinite',
				'cyber-pulse': 'cyber-pulse 2.5s ease-in-out infinite',
				'fade-in': 'fade-in 0.6s ease-out both',
				'fade-in-fast': 'fade-in-fast 0.3s ease-out both',
				'slide-up': 'slide-up 0.6s cubic-bezier(0.4,0,0.2,1) both',
				'slide-in-right': 'slide-in-right 0.6s cubic-bezier(0.4,0,0.2,1) both',
				'float': 'float 4s ease-in-out infinite',
				'radar-ping': 'radar-ping 2s ease-out infinite',
				'spin-slow': 'spin-slow 12s linear infinite',
				'count-up': 'count-up 0.5s ease-out both',
			}
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		plugin(function({ addVariant }) {
			addVariant('light', '.light-mode &');
		})
	],
} satisfies Config;
