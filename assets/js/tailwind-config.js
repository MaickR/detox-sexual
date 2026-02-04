/* Tailwind Configuration */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                nude: {
                    50: '#fdfaf8',
                    100: '#f9f3ef',
                    200: '#f5ebe5',
                    300: '#e8d5c8',
                    400: '#d4b5a0',
                },
                wine: {
                    600: '#722F37',
                    700: '#5c252c',
                    800: '#4A1C23',
                    900: '#3d171c',
                    950: '#2d1015',
                },
                gold: {
                    400: '#d4a574',
                    500: '#c9956c',
                    600: '#b8860b',
                }
            },
            fontFamily: {
                serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
            },
        }
    }
}
