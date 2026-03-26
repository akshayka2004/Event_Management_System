import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, ShieldCheck, Zap, Users } from 'lucide-react'
import { supabase } from '../lib/supabase'
import EventCard from '../components/EventCard'

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data, error } = await supabase
          .from('events')
          .select('*, registrations(id)')
          .order('event_date', { ascending: true })
          .limit(3)

        if (error) throw error

        const eventsWithCount = data.map(event => ({
          ...event,
          registrations_count: event.registrations?.length || 0
        }))

        setFeaturedEvents(eventsWithCount)
      } catch (error) {
        console.error('Error fetching events:', error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary-600">
              <Zap className="h-4 w-4" />
              <span>Next Generation Event Management</span>
            </div>
            <h1 className="mt-8 max-w-4xl text-5xl font-extrabold tracking-tight text-gray-900 lg:text-7xl">
              Professional Events, <br />
              <span className="text-primary-600">Seamless Registration.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-gray-600">
              The complete platform for organizing and attending industry-leading events. Discover upcoming workshops, conferences, and seminars tailored for you.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/events" className="btn-primary h-12 px-8 text-base">
                Browse Events
              </Link>
              <Link to="/admin/login" className="btn-secondary h-12 px-8 text-base">
                Admin Dashboard
              </Link>
            </div>
          </div>
        </div>
        {/* Abstract Background Decoration */}
        <div className="absolute -top-24 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-primary-100/50 blur-3xl lg:h-96 lg:w-96"></div>
      </section>

      {/* Featured Events Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 leading-tight">Upcoming Events</h2>
              <p className="mt-2 text-gray-600">Join our most anticipated upcoming sessions.</p>
            </div>
            <Link to="/events" className="hidden items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 md:flex">
              View all events <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="h-[400px] animate-pulse rounded-xl bg-gray-200"></div>
              ))
            ) : featuredEvents.length > 0 ? (
              featuredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-20">
                <Calendar className="h-12 w-12 text-gray-300" />
                <p className="mt-4 text-gray-500 italic">No events found at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Secure Registration</h3>
              <p className="text-gray-600">Your data is safe with us. We use industry-standard encryption and security protocols.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-600">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Instant Confirmation</h3>
              <p className="text-gray-600">Get your registration confirmation immediately after signing up for any event.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Admin Controls</h3>
              <p className="text-gray-600">Powerful dashboard for organizers to manage attendees and event details effortlessly.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
