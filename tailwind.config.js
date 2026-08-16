/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,ejs,mjs}"],
  theme: {
    extend: {
      spacing : {
        '120' : '480px',
        '144' : '576px',
        '1/7' : '14.28%',
        '1/8' : '12.5%'
      },
    },
    container : {
      screens : {
        xs : '468px',
      sm : '640px',
      md : '768px',
      lg : '1024px',
      xl : '1280px',
      '2xl' : '1536px'
      }
    },
    screens : {
      xs : '468px',
      sm : '640px',
      md : '768px',
      lg : '1024px',
      xl : '1280px',
      '2xl' : '1536px'
    }
  },
  plugins: [],
}

