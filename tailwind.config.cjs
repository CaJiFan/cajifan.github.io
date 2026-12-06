/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				// Navy → light blue scale used for headings, links and accents.
				navy: {
					50: '#eef4fc',
					100: '#d8e6f8',
					200: '#b5cff2',
					300: '#86b1e9',
					400: '#5a91de',
					500: '#3a73cc',
					600: '#2a5bb0',
					700: '#22488d',
					800: '#1b3a6f',
					900: '#152c55',
					950: '#0b1629',
				},
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
			},
		},
	},
	plugins: [require('@tailwindcss/typography')],
};
