import React from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

const StatCard = ({ title, value, icon: Icon, trend, description, className }) => {
  return (
    <div className={cn("card relative overflow-hidden", className)}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-1 text-3xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
          <Icon className="h-6 w-6" />
        </div>
      </div>
      {(trend || description) && (
        <div className="mt-4 flex items-center gap-2">
          {trend && (
            <span className={cn("text-xs font-bold", trend > 0 ? "text-green-600" : "text-red-600")}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
          )}
          <span className="text-xs text-gray-500">{description}</span>
        </div>
      )}
      <div className="absolute bottom-0 right-0 -mb-4 -mr-4 h-24 w-24 rounded-full bg-primary-50/50"></div>
    </div>
  )
}

export default StatCard
