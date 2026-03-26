import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Calendar, MapPin, Clock, Users, ChevronLeft, Share2, Info } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const EventDetails = () => {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data, error } = await supabase
          .from('events')
          .select('*, registrations(id)')
          .eq('id', id)
          .single()

        if (error) throw error
        
        setEvent({
          ...data,
          registrations_count: data.registrations?.length || 0
        })
      } catch (error) {
        console.error('Error fetching event:', error.message)
        toast.error('Event not found')
        navigate('/events')
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id, navigate])

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-t-2 border-primary-600"></div>
      </div>
    )
  }

  if (!event) return null

  const isFull = event.capacity && event.registrations_count >= event.capacity
  const eventDate = new Date(event.event_date)
  const isPast = eventDate < new Date().setHours(0, 0, 0, 0)

  return (
    <div className="container mx-auto px-4 py-8 lg:py-12">
      <Link to="/events" className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary-600">
        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Back to Events
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            {event.banner_url ? (
              <img src={event.banner_url} alt={event.title} className="max-h-[500px] w-full object-cover" />
            ) : (
              <div className="flex h-64 w-full items-center justify-center bg-primary-50 text-primary-200">
                <Calendar className="h-20 w-20" />
              </div>
            )}
            
            <div className="p-8">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-600">
                  {format(eventDate, 'EEEE, MMM do')}
                </span>
                {isPast && (
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-600">
                    Past Event
                  </span>
                )}
                {isFull && !isPast && (
                  <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                    Sold Out
                  </span>
                )}
              </div>
              
              <h1 className="mt-4 text-3xl font-extrabold text-gray-900 lg:text-4xl">{event.title}</h1>
              
              <div className="mt-8 grid grid-cols-1 gap-6 border-y border-gray-100 py-8 text-gray-700 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-400">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Date</h3>
                    <p className="text-sm text-gray-600">{format(eventDate, 'MMMM d, yyyy')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-400">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Time</h3>
                    <p className="text-sm text-gray-600">{event.event_time || 'Check Description'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Location</h3>
                    <p className="text-sm text-gray-600">{event.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-400">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Capacity</h3>
                    <p className="text-sm text-gray-600">
                      {event.registrations_count} / {event.capacity || 'Unlimited'} spots filled
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-bold text-gray-900">About this event</h2>
                <div className="mt-4 prose prose-indigo max-w-none text-gray-600 whitespace-pre-line">
                  {event.description || 'No description provided.'}
                </div>
              </div>

              <div className="mt-12 flex flex-col gap-4 border-t border-gray-100 pt-8 sm:flex-row sm:items-center">
                 <div className="flex items-center gap-3">
                   <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">
                      {event.organizer?.charAt(0) || 'O'}
                   </div>
                   <div>
                      <h4 className="text-sm font-bold text-gray-900">Organized by</h4>
                      <p className="text-sm text-gray-500">{event.organizer || 'EventHub Team'}</p>
                   </div>
                 </div>
                 <div className="flex-grow sm:text-right">
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href)
                        toast.success('Link copied to clipboard')
                      }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary-600"
                    >
                      <Share2 className="h-4 w-4" /> Share Event
                    </button>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Card */}
        <div className="lg:relative">
          <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900">Registration Details</h3>
            
            <div className="mt-6 flex flex-col gap-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Event Pass</span>
                <span className="font-bold text-green-600 uppercase">Free</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Remaining Slots</span>
                <span className={`font-bold ${isFull ? 'text-red-600' : 'text-primary-600'}`}>
                  {event.capacity ? Math.max(0, event.capacity - event.registrations_count) : 'Unlimited'}
                </span>
              </div>
            </div>

            <div className="mt-8">
              {isPast ? (
                <div className="rounded-lg bg-gray-50 p-4 text-center">
                  <p className="text-sm font-medium text-gray-500">This event has already passed.</p>
                </div>
              ) : isFull ? (
                <div className="rounded-lg bg-red-50 p-4 text-center">
                  <p className="text-sm font-medium text-red-600">Sorry! This event is at full capacity.</p>
                </div>
              ) : (
                <Link to={`/register/${event.id}`} className="btn-primary w-full h-12 text-base">
                  Register for Free
                </Link>
              )}
            </div>

            <div className="mt-6 flex items-start gap-2 rounded-lg bg-amber-50 p-4">
              <Info className="h-5 w-5 shrink-0 text-amber-600" />
              <p className="text-xs text-amber-700 leading-relaxed">
                Registration is required to attend. You will receive a confirmation message after successful registration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventDetails
