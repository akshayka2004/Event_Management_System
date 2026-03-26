import React from 'react'
import { Link } from 'react-router-dom'
import { FileQuestion, MoveLeft } from 'lucide-react'

const NotFound = () => {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center px-4 py-32 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 text-gray-400">
        <FileQuestion className="h-12 w-12" />
      </div>
      <h1 className="mt-8 text-6xl font-black text-gray-900">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-gray-600">Page Not Found</h2>
      <p className="mt-2 text-gray-500">The page you are looking for might have been moved or doesn't exist.</p>
      
      <Link to="/" className="btn-primary mt-10 gap-2">
        <MoveLeft className="h-4 w-4" />
        Back to Safety
      </Link>
    </div>
  )
}

export default NotFound
