/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                epayco: {
                    blue: '#0059b3', // Approximate ePayco Blue or Corporate Blue
                    slate: '#4b5563', // Pizarra
                    light: '#f3f4f6',
                }
            }
        },
    },
    plugins: [],
}
