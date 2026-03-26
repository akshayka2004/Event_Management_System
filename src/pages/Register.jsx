import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { CheckCircle2, ChevronLeft, Calendar, Info, Loader2 } from 'lucide-react'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

const Register = () => {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    college: '',
    department: '',
    year_of_study: '1st Year'
  })

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data, error } = await supabase
          .from('events')
          .select('*, registrations(id)')
          .eq('id', eventId)
          .single()

        if (error) throw error

        const registrationsCount = data.registrations?.length || 0
        if (data.capacity && registrationsCount >= data.capacity) {
          toast.error('This event is full')
          navigate(`/events/${eventId}`)
          return
        }

        setEvent(data)
      } catch (error) {
        console.error('Error fetching event:', error.message)
        navigate('/events')
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [eventId, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      // 1. Re-check capacity server-side (simple way)
      const { count, error: countError } = await supabase
        .from('registrations')
        .select('*', { count: 'exact', head: true })
        .eq('event_id', eventId)

      if (countError) throw countError
      
      if (event.capacity && count >= event.capacity) {
        toast.error('Sorry, this event just filled up!')
        navigate(`/events/${eventId}`)
        return
      }

      // 2. Insert registration
      const { error } = await supabase
        .from('registrations')
        .insert([{
          event_id: eventId,
          ...formData
        }])

      if (error) {
        if (error.code === '23505') {
          throw new Error('You have already registered for this event with this email.')
        }
        throw error
      }

      toast.success('Registration successful!')
      navigate('/success', { state: { eventTitle: event.title } })
    } catch (error) {
      toast.error(error.message || 'Failed to register. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary-600" />
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <Link 
        to={`/events/${eventId}`} 
        className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary-600"
      >
        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Back to Event Details
      </Link>

      <div className="card shadow-md">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Event Registration</h1>
            <p className="text-sm text-gray-500 line-clamp-1">{event.title}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Full Name *</label>
              <input 
                type="text" 
                name="full_name"
                required
                className="input-field" 
                placeholder="John Doe"
                value={formData.full_name}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Email Address *</label>
              <input 
                type="email" 
                name="email"
                required
                className="input-field" 
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Phone Number</label>
              <input 
                type="tel" 
                name="phone"
                className="input-field" 
                placeholder="+1 234 567 890"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-bold text-gray-700">Year of Study</label>
               <select 
                 name="year_of_study"
                 className="input-field"
                 value={formData.year_of_study}
                 onChange={handleChange}
               >
                 <option>1st Year</option>
                 <option>2nd Year</option>
                 <option>3rd Year</option>
                 <option>4th Year</option>
                 <option>Postgraduate</option>
                 <option>Other</option>
               </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">College / Institution</label>
              <input 
                type="text" 
                name="college"
                className="input-field" 
                placeholder="University of Technology"
                value={formData.college}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Department</label>
              <input 
                type="text" 
                name="department"
                className="input-field" 
                placeholder="Computer Science"
                value={formData.department}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="rounded-lg bg-blue-50 p-4 flex gap-3">
             <Info className="h-5 w-5 text-blue-600 shrink-0" />
             <p className="text-xs text-blue-700">
               By clicking register, you agree to receive communications regarding this event. We will never share your personal data with third parties.
             </p>
          </div>

          <button 
            type="submit" 
            disabled={submitting}
            className="btn-primary w-full h-11 text-base relative overflow-hidden group"
          >
            {submitting ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                Register for Event
                <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform group-hover:translate-x-full duration-500 skew-x-12"></div>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Register
