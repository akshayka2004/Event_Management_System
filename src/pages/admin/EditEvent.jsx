import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { 
  ChevronLeft, 
  Save, 
  Image as ImageIcon, 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Loader2,
  Info,
  Trash2
} from 'lucide-react'
import { supabase } from '../../lib/supabase'
import toast from 'react-hot-toast'

const EditEvent = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_date: '',
    event_time: '',
    location: '',
    organizer: '',
    capacity: '',
    banner_url: ''
  })

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data, error } = await supabase
          .from('events')
          .select('*')
          .eq('id', id)
          .single()

        if (error) throw error

        setFormData({
          title: data.title,
          description: data.description || '',
          event_date: data.event_date,
          event_time: data.event_time || '',
          location: data.location,
          organizer: data.organizer || '',
          capacity: data.capacity || '',
          banner_url: data.banner_url || ''
        })
      } catch (error) {
        toast.error('Event not found')
        navigate('/admin/events')
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)

    try {
      const { error } = await supabase
        .from('events')
        .update({
          ...formData,
          capacity: formData.capacity ? parseInt(formData.capacity) : null
        })
        .eq('id', id)

      if (error) throw error

      toast.success('Event updated successfully!')
      navigate('/admin/events')
    } catch (error) {
      toast.error('Error updating event: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      return
    }

    try {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id)

      if (error) throw error

      toast.success('Event deleted successfully')
      navigate('/admin/events')
    } catch (error) {
      toast.error('Failed to delete event')
    }
  }

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary-600" />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/admin/events" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Edit Event</h1>
            <p className="text-gray-500 text-sm">Update details for "{formData.title}"</p>
          </div>
        </div>
        <button 
          onClick={handleDelete}
          className="p-2.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100 flex items-center gap-2 font-medium text-sm"
        >
          <Trash2 className="h-4 w-4" />
          <span className="hidden sm:inline">Delete Event</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card space-y-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Info className="h-4 w-4 text-primary-600" /> Basic Information
              </h3>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Event Title *</label>
                <input 
                  type="text" 
                  name="title"
                  required
                  className="input-field"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Description</label>
                <textarea 
                  name="description"
                  rows="6"
                  className="input-field h-auto py-2"
                  value={formData.description}
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>

            <div className="card space-y-4">
               <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-primary-600" /> Event Media
              </h3>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Banner Image URL</label>
                <input 
                  type="url" 
                  name="banner_url"
                  className="input-field"
                  value={formData.banner_url}
                  onChange={handleChange}
                />
              </div>
              {formData.banner_url && (
                <div className="mt-4 rounded-lg overflow-hidden border border-gray-100 h-40 bg-gray-50 relative">
                   <img src={formData.banner_url} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="card space-y-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary-600" /> Logisitcs
              </h3>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Date *</label>
                <input 
                  type="date" 
                  name="event_date"
                  required
                  className="input-field"
                  value={formData.event_date}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Time</label>
                <input 
                  type="text" 
                  name="event_time"
                  className="input-field"
                  value={formData.event_time}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-700">Location *</label>
                 <input 
                    type="text" 
                    name="location"
                    required
                    className="input-field"
                    value={formData.location}
                    onChange={handleChange}
                  />
              </div>
            </div>

            <div className="card space-y-4">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Users className="h-4 w-4 text-primary-600" /> Capacity & Host
              </h3>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Max Capacity</label>
                <input 
                  type="number" 
                  name="capacity"
                  className="input-field"
                  value={formData.capacity}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Organizer Name</label>
                <input 
                  type="text" 
                  name="organizer"
                  className="input-field"
                  value={formData.organizer}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <button 
                type="submit" 
                disabled={saving}
                className="btn-primary w-full h-11"
              >
                {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <span className="flex items-center gap-2"><Save className="h-4 w-4" /> Save Changes</span>}
              </button>
              <Link to="/admin/events" className="btn-secondary w-full h-11 text-center items-center justify-center">
                Cancel
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default EditEvent
