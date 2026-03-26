import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Edit2, Trash2, Calendar, MapPin, Users, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const ManageEvents = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*, registrations(id)')
        .order('created_at', { ascending: false })

      if (error) throw error

      const eventsWithCount = data.map(event => ({
        ...event,
        registrations_count: event.registrations?.length || 0
      }))

      setEvents(eventsWithCount)
    } catch (error) {
      console.error('Error fetching events:', error.message)
      toast.error('Failed to load events')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"? This will also delete all registrations associated with it.`)) {
      return
    }

    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id)

      if (error) throw error

      setEvents(events.filter(e => e.id !== id))
      toast.success('Event deleted successfully')
    } catch (error) {
      toast.error('Failed to delete event: ' + error.message)
    }
  }

  const filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Events</h1>
          <p className="text-gray-500 text-sm">Create, edit or delete your events.</p>
        </div>
        <Link to="/admin/events/new" className="btn-primary gap-2 h-10">
          <Plus className="h-4 w-4" />
          New Event
        </Link>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
           <div className="relative w-full max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search events..."
                className="input-field pl-10 h-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <div className="text-xs font-semibold text-gray-400 uppercase">
             {filteredEvents.length} Total
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Event Details</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Registration</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-20 text-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary-600 mx-auto" />
                  </td>
                </tr>
              ) : filteredEvents.length > 0 ? (
                filteredEvents.map((event) => {
                  const isFull = event.capacity && event.registrations_count >= event.capacity
                  const isPast = new Date(event.event_date) < new Date().setHours(0,0,0,0)
                  
                  return (
                    <tr key={event.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-lg overflow-hidden bg-gray-100 shrink-0 border border-gray-100">
                             {event.banner_url ? (
                               <img src={event.banner_url} alt="" className="h-full w-full object-cover" />
                             ) : (
                               <div className="h-full w-full flex items-center justify-center text-primary-200">
                                 <Calendar className="h-6 w-6" />
                               </div>
                             )}
                          </div>
                          <div>
                            <Link to={`/events/${event.id}`} className="font-bold text-gray-900 hover:text-primary-600 line-clamp-1">
                              {event.title}
                            </Link>
                            <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                              <MapPin className="h-3 w-3" /> {event.location}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-gray-900">{format(new Date(event.event_date), 'MMM d, yyyy')}</p>
                        <p className="text-xs text-gray-500">{event.event_time || 'N/A'}</p>
                      </td>
                      <td className="px-6 py-4">
                        {isPast ? (
                           <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-bold text-gray-600 uppercase">Past</span>
                        ) : isFull ? (
                           <span className="rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-600 uppercase">Full</span>
                        ) : (
                           <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-600 uppercase">Live</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center justify-between text-[10px] font-bold uppercase text-gray-400">
                            <span>{Math.round((event.registrations_count / (event.capacity || 100)) * 100)}%</span>
                            <span>{event.registrations_count} / {event.capacity || '∞'}</span>
                          </div>
                          <div className="h-1.5 w-32 rounded-full bg-gray-100 overflow-hidden">
                             <div 
                               className={`h-full transition-all duration-500 ${isFull ? 'bg-red-500' : 'bg-primary-500'}`} 
                               style={{ width: `${Math.min(100, (event.registrations_count / (event.capacity || 100)) * 100)}%` }}
                             ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                         <div className="flex items-center justify-end gap-2">
                           <Link to={`/admin/events/edit/${event.id}`} className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-400 hover:text-primary-600 transition-all border border-transparent hover:border-gray-100">
                             <Edit2 className="h-4 w-4" />
                           </Link>
                           <button 
                             onClick={() => handleDelete(event.id, event.title)}
                             className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-all border border-transparent"
                           >
                             <Trash2 className="h-4 w-4" />
                           </button>
                         </div>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-2 opacity-50">
                       <Calendar className="h-12 w-12 text-gray-300" />
                       <p className="text-gray-500">No events found matching your criteria.</p>
                       <button onClick={() => setSearchTerm('')} className="text-primary-600 font-bold text-sm hover:underline">Clear search</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ManageEvents
