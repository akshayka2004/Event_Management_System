import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'

const EventCard = ({ event }) => {
  const isFull = event.capacity && event.registrations_count >= event.capacity

  return (
    <div className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md">
      <div className="relative h-48 w-full overflow-hidden bg-gray-200">
        {event.banner_url ? (
          <img 
            src={event.banner_url} 
            alt={event.title} 
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-primary-50 text-primary-200">
            <Calendar className="h-12 w-12" />
          </div>
        )}
        <div className="absolute left-4 top-4 rounded-md bg-white/90 px-2 py-1 text-xs font-bold text-primary-600 backdrop-blur-sm">
          {format(new Date(event.event_date), 'MMM d, yyyy')}
        </div>
      </div>
      <div className="p-5">
        <h3 className="line-clamp-1 text-lg font-bold text-gray-900 group-hover:text-primary-600">
          {event.title}
        </h3>
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Users className="h-4 w-4" />
            <span>
              {event.registrations_count || 0} / {event.capacity || '∞'} enrolled
            </span>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <Link 
            to={`/events/${event.id}`} 
            className="text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            View Details
          </Link>
          {isFull ? (
            <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600">
              Sold Out
            </span>
          ) : (
            <Link 
              to={`/register/${event.id}`} 
              className="btn-primary px-3 py-1.5 text-xs"
            >
              Register Now
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default EventCard
