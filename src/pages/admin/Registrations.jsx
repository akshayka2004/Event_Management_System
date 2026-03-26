import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Users, 
  Search, 
  Download, 
  Calendar, 
  Filter, 
  Trash2, 
  ChevronDown, 
  Loader2,
  Mail,
  Phone,
  School,
  History
} from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import Papa from 'papaparse'

const Registrations = () => {
  const [registrations, setRegistrations] = useState([])
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedEventId, setSelectedEventId] = useState('all')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      // Fetch registrations with event titles
      const { data: regData, error: regError } = await supabase
        .from('registrations')
        .select(`
          *,
          events (
            title
          )
        `)
        .order('registered_at', { ascending: false })

      if (regError) throw regError

      // Fetch unique events for filtering
      const { data: eventData, error: eventError } = await supabase
        .from('events')
        .select('id, title')
        .order('title')

      if (eventError) throw eventError

      setRegistrations(regData)
      setEvents(eventData)
    } catch (error) {
      console.error('Error fetching data:', error.message)
      toast.error('Failed to load registrations')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete registration for ${name}?`)) {
      return
    }

    try {
      const { error } = await supabase
        .from('registrations')
        .delete()
        .eq('id', id)

      if (error) throw error

      setRegistrations(registrations.filter(r => r.id !== id))
      toast.success('Registration removed')
    } catch (error) {
      toast.error('Failed to delete registration')
    }
  }

  const exportCSV = () => {
    if (filteredRegistrations.length === 0) {
      toast.error('No data to export')
      return
    }

    const exportData = filteredRegistrations.map(r => ({
      'Full Name': r.full_name,
      'Email': r.email,
      'Phone': r.phone || 'N/A',
      'College': r.college || 'N/A',
      'Department': r.department || 'N/A',
      'Year of Study': r.year_of_study || 'N/A',
      'Event': r.events?.title || 'Unknown',
      'Registered At': format(new Date(r.registered_at), 'yyyy-MM-dd HH:mm:ss')
    }))

    const csv = Papa.unparse(exportData)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    
    link.setAttribute('href', url)
    link.setAttribute('download', `registrations_${format(new Date(), 'yyyy-MM-dd')}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    toast.success('CSV Exported Successfully')
  }

  const filteredRegistrations = registrations.filter(r => {
    const matchesSearch = 
      r.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesEvent = selectedEventId === 'all' || r.event_id === selectedEventId
    
    return matchesSearch && matchesEvent
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Registration Management</h1>
          <p className="text-gray-500 text-sm">View and manage all participant sign-ups.</p>
        </div>
        <button 
          onClick={exportCSV}
          className="btn-secondary gap-2 h-10 border-primary-100 text-primary-600 hover:bg-primary-50"
        >
          <Download className="h-4 w-4" />
          Export to CSV
        </button>
      </div>

      <div className="card p-0 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row gap-4 items-center bg-white">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by name or email..."
              className="input-field pl-10 h-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative w-full sm:w-64">
             <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
             <select 
               className="input-field pl-10 h-10 bg-white"
               value={selectedEventId}
               onChange={(e) => setSelectedEventId(e.target.value)}
             >
                <option value="all">All Events</option>
                {events.map(event => (
                  <option key={event.id} value={event.id}>{event.title}</option>
                ))}
             </select>
          </div>
          <div className="text-xs font-bold text-gray-400 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
             {filteredRegistrations.length} REGS FOUND
          </div>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-[10px] font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Participant Info</th>
                <th className="px-6 py-4">Institution Detail</th>
                <th className="px-6 py-4">Event Applied</th>
                <th className="px-6 py-4">Reg Date</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                   <td colSpan="5" className="px-6 py-20 text-center">
                      <Loader2 className="h-10 w-10 animate-spin text-primary-600 mx-auto" />
                      <p className="mt-2 text-sm text-gray-500 font-medium">Loading participants...</p>
                   </td>
                </tr>
              ) : filteredRegistrations.length > 0 ? (
                filteredRegistrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                       <div className="flex flex-col">
                          <span className="font-bold text-gray-900">{reg.full_name}</span>
                          <div className="flex items-center gap-1.5 mt-1">
                             <Mail className="h-3 w-3 text-gray-400" />
                             <span className="text-xs text-gray-500">{reg.email}</span>
                          </div>
                          {reg.phone && (
                            <div className="flex items-center gap-1.5 mt-0.5">
                               <Phone className="h-3 w-3 text-gray-400" />
                               <span className="text-xs text-gray-500">{reg.phone}</span>
                            </div>
                          )}
                       </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                       <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                             <School className="h-3 w-3 text-primary-400" />
                             <span className="font-medium text-gray-700">{reg.college || 'N/A'}</span>
                          </div>
                          <p className="text-[11px] pl-4.5">{reg.department} {reg.year_of_study && `(${reg.year_of_study})`}</p>
                       </div>
                    </td>
                    <td className="px-6 py-4 border-l border-gray-50">
                       <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary-400"></div>
                          <Link to={`/events/${reg.event_id}`} className="text-sm font-bold text-gray-900 hover:text-primary-600 transition-colors">
                            {reg.events?.title}
                          </Link>
                       </div>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex items-center gap-2 text-xs text-gray-500">
                          <History className="h-3.5 w-3.5" />
                          <span>{format(new Date(reg.registered_at), 'MMM d, h:mm a')}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button 
                         onClick={() => handleDelete(reg.id, reg.full_name)}
                         className="p-2 rounded-lg hover:bg-red-50 text-gray-300 hover:text-red-500 transition-all"
                       >
                         <Trash2 className="h-4 w-4" />
                       </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                   <td colSpan="5" className="px-6 py-20 text-center">
                     <div className="flex flex-col items-center opacity-40">
                        <Users className="h-12 w-12 text-gray-300 mb-2" />
                        <h3 className="font-bold text-gray-900">No participants found</h3>
                        <p className="text-xs">Adjust your search or filter to see results.</p>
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

export default Registrations
