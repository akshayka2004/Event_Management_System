import React, { useEffect, useState } from 'react'
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  Clock, 
  ArrowUpRight, 
  CalendarCheck,
  Plus
} from 'lucide-react'
import { supabase } from '../../lib/supabase'
import StatCard from '../../components/StatCard'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalRegistrations: 0,
    upcomingEvents: 0,
    recentRegistrations: []
  })
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch All Events
        const { data: events, error: eventsError } = await supabase
          .from('events')
          .select('*')

        if (eventsError) throw eventsError

        // Fetch All Registrations
        const { data: registrations, error: registrationsError } = await supabase
          .from('registrations')
          .select('*, events(title)')
          .order('registered_at', { ascending: false })

        if (registrationsError) throw registrationsError

        const today = new Date()
        const upcoming = events.filter(e => new Date(e.event_date) >= today.setHours(0,0,0,0))

        setStats({
          totalEvents: events.length,
          totalRegistrations: registrations.length,
          upcomingEvents: upcoming.length,
          recentRegistrations: registrations.slice(0, 5)
        })

        // Prepare chart data (registrations per event)
        const eventRegCounts = events.map(event => {
          const count = registrations.filter(r => r.event_id === event.id).length
          return {
            name: event.title.substring(0, 15) + (event.title.length > 15 ? '...' : ''),
            registrations: count
          }
        }).sort((a, b) => b.registrations - a.registrations).slice(0, 6)

        setChartData(eventRegCounts)

      } catch (error) {
        console.error('Error loading dashboard:', error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-32 animate-pulse rounded-xl bg-gray-200"></div>
        ))}
      </div>
    )
  }

  const COLORS = ['#0ea5e9', '#0284c7', '#0369a1', '#075985', '#0c4a6e', '#1e40af']

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500">Track your event performance and registrations.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard 
          title="Total Events" 
          value={stats.totalEvents} 
          icon={Calendar} 
          trend={12}
          description="from last month"
        />
        <StatCard 
          title="Total Registrations" 
          value={stats.totalRegistrations} 
          icon={Users} 
          trend={24}
          description="from last month"
          className="lg:border-l-0"
        />
        <StatCard 
          title="Upcoming Events" 
          value={stats.upcomingEvents} 
          icon={Clock} 
          trend={5}
          description="sessions active"
        />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Registration Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-900">Registrations by Event</h3>
            <Link to="/admin/registrations" className="text-xs font-semibold text-primary-600 hover:underline">
              View all
            </Link>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#F3F4F6' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="registrations" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Registrations */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
             <h3 className="font-bold text-gray-900">Recent Registrations</h3>
             <button className="text-xs font-semibold text-gray-500 flex items-center gap-1">
               Latest Activity <TrendingUp className="h-3 w-3" />
             </button>
          </div>
          <div className="space-y-4">
            {stats.recentRegistrations.length > 0 ? (
              stats.recentRegistrations.map((reg) => (
                <div key={reg.id} className="flex items-center justify-between rounded-lg border border-gray-50 bg-gray-50/30 p-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-white text-sm font-bold text-gray-700 border border-gray-100">
                      {reg.full_name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{reg.full_name}</p>
                      <p className="text-xs text-gray-500 truncate max-w-[150px]">{reg.events?.title}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-gray-900">{format(new Date(reg.registered_at), 'MMM d')}</p>
                    <p className="text-[10px] text-gray-400">{format(new Date(reg.registered_at), 'h:mm a')}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-10 opacity-50">
                 <CalendarCheck className="h-10 w-10 text-gray-300 mb-2" />
                 <p className="text-sm italic">No recent registrations</p>
              </div>
            )}
            
            <Link 
              to="/admin/registrations" 
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-gray-200 p-3 text-sm font-medium text-gray-500 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-600 transition-all"
            >
              Manage all registrations <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Action */}
      <div className="rounded-2xl bg-primary-600 p-8 text-white shadow-lg shadow-primary-100 flex flex-col md:flex-row items-center justify-between gap-6">
         <div>
            <h2 className="text-2xl font-bold">Ready to host more?</h2>
            <p className="mt-1 text-primary-100">Create a new event and start accepting registrations today.</p>
         </div>
         <Link to="/admin/events/new" className="h-12 px-6 bg-white text-primary-600 rounded-lg font-bold flex items-center gap-2 shadow-sm hover:bg-primary-50 transition-colors shrink-0">
            <Plus className="h-5 w-5" />
            Create New Event
         </Link>
      </div>
    </div>
  )
}

export default Dashboard
