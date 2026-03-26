import React from 'react'
import { Link, useLocation, Navigate } from 'react-router-dom'
import { CheckCircle2, Home, Calendar, ArrowRight } from 'lucide-react'

const Success = () => {
  const location = useLocation()
  const eventTitle = location.state?.eventTitle

  if (!eventTitle) {
    return <Navigate to="/" />
  }

  return (
    <div className="container mx-auto flex flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 animate-bounce">
        <CheckCircle2 className="h-10 w-10" />
      </div>
      
      <h1 className="mt-8 text-4xl font-extrabold text-gray-900">Registration Confirmed!</h1>
      <p className="mt-4 text-xl text-gray-600 max-w-md">
        Great news! You've successfully registered for <span className="font-bold text-primary-600">{eventTitle}</span>.
      </p>
      
      <div className="mt-12 flex flex-col gap-4 sm:flex-row">
        <Link to="/events" className="btn-primary gap-2 h-11 px-6">
          <Calendar className="h-4 w-4" />
          Browse More Events
        </Link>
        <Link to="/" className="btn-secondary gap-2 h-11 px-6">
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
      
      <div className="mt-16 rounded-xl bg-gray-50 p-8 max-w-lg w-full text-left border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900">What's next?</h3>
        <ul className="mt-4 space-y-4">
          <li className="flex gap-3">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-600">1</div>
            <p className="text-sm text-gray-600">Check your email for a confirmation message with further details.</p>
          </li>
          <li className="flex gap-3">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-600">2</div>
            <p className="text-sm text-gray-600">Save the event date and time to your personal calendar.</p>
          </li>
          <li className="flex gap-3">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-600">3</div>
            <p className="text-sm text-gray-600">Bring your digital confirmation if required for entry.</p>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Success
