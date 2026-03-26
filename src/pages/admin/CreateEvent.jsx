import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { 
  ChevronLeft, 
  Save, 
  Image as ImageIcon, 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Loader2,
  Info
} from 'lucide-react'
import { supabase } from '../../lib/supabase'
import toast from 'react-hot-toast'

const CreateEvent = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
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

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      const { error } = await supabase
        .from('events')
        .insert([{
          ...formData,
          capacity: formData.capacity ? parseInt(formData.capacity) : null,
          created_by: user?.id
        }])

      if (error) throw error

      toast.success('Event created successfully!')
      navigate('/admin/events')
    } catch (error) {
      toast.error('Error creating event: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/events" className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Event</h1>
          <p className="text-gray-500 text-sm">Fill in the details to host a new session.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Details */}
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
                  placeholder="e.g. React Workshop 2024"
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
                  placeholder="Describe your event..."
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
                  placeholder="https://images.unsplash.com/..."
                  className="input-field"
                  value={formData.banner_url}
                  onChange={handleChange}
                />
                <p className="text-[10px] text-gray-400">Provide a direct link to an image (Unsplash, Cloudinary, etc.)</p>
              </div>
              {formData.banner_url && (
                <div className="mt-4 rounded-lg overflow-hidden border border-gray-100 h-40 bg-gray-50 relative">
                   <img src={formData.banner_url} alt="Preview" className="w-full h-full object-cover" />
                   <div className="absolute inset-x-0 bottom-0 bg-black/50 p-2 text-white text-[10px] text-center backdrop-blur-sm italic">Image Preview</div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Settings */}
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
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 font-bold" />
                  <input 
                    type="text" 
                    name="event_time"
                    placeholder="10:00 AM - 02:00 PM"
                    className="input-field pl-10"
                    value={formData.event_time}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="space-y-2 pt-2 border-t border-gray-50">
                 <label className="text-sm font-semibold text-gray-700">Location *</label>
                 <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      name="location"
                      required
                      placeholder="Grand Hall, Tech City"
                      className="input-field pl-10"
                      value={formData.location}
                      onChange={handleChange}
                    />
                 </div>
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
                  placeholder="e.g. 100 (Leave blank for unlimited)"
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
                  placeholder="Your Department / Org"
                  className="input-field"
                  value={formData.organizer}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-4">
               <button 
                type="submit" 
                disabled={loading}
                className="btn-primary w-full h-11 text-base font-bold shadow-lg shadow-primary-200"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <span className="flex items-center gap-2"><Save className="h-4 w-4" /> Publish Event</span>}
              </button>
              <Link to="/admin/events" className="btn-secondary w-full h-11">
                Discard Changes
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CreateEvent
