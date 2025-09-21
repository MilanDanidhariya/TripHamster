@echo off
echo Installing dependencies...
npm install next@latest react@latest react-dom@latest
npm install typescript @types/react @types/node @types/react-dom
npm install tailwindcss postcss autoprefixer
npm install eslint eslint-config-next
npm install framer-motion react-hook-form @hookform/resolvers zod next-seo lucide-react
echo Installation complete!
pause
