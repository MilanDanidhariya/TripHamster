@echo off
echo Installing TripHamster dependencies...
echo.

echo Installing core Next.js dependencies...
npm install next@latest react@latest react-dom@latest

echo Installing TypeScript dependencies...
npm install typescript @types/react @types/node @types/react-dom

echo Installing styling dependencies...
npm install tailwindcss postcss autoprefixer

echo Installing development dependencies...
npm install eslint eslint-config-next

echo Installing additional dependencies...
npm install framer-motion react-hook-form @hookform/resolvers zod next-seo lucide-react

echo.
echo Installation complete!
echo.
echo To start the development server, run:
echo npm run dev
echo.
pause
