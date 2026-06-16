import { NotificationType } from './types'
import { ReactNode } from 'react'

export function relativeTime(date: Date): string {
  const diff = Math.floor((Date.now() - date.getTime()) / 1000) // seconds
  if (diff < 60) return `${diff}s`
  if (diff < 3600) return `${Math.floor(diff / 60)}m`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`
  if (diff < 604800) return `${Math.floor(diff / 86400)}d`
  return `${Math.floor(diff / 604800)}w`
}

const now = Date.now()
const minsAgo = (m: number) => new Date(now - m * 60 * 1000)
const hoursAgo = (h: number) => new Date(now - h * 60 * 60 * 1000)
const daysAgo = (d: number) => new Date(now - d * 24 * 60 * 60 * 1000)
const weeksAgo = (w: number) => new Date(now - w * 7 * 24 * 60 * 60 * 1000)

export const NOTIFICATIONS: NotificationType[] = [
  {
    id: 'a1', icon: 'mention', temp: 'action', group: 'today', action: true, mention: true, domain: 'Clients', read: false,
    timestamp: minsAgo(22),
    title: '<b>Alix</b> mentioned you on <b>Sarah Chen\'s</b> message',
    sub: '"@Josh can you cover the reschedule? Out Thurs"'
  },
  {
    id: 'fb1', icon: 'comment', temp: 'info', group: 'today', action: false, mention: false, domain: 'Clients', read: false,
    timestamp: minsAgo(40),
    title: '<b>Alex Johnson</b> left 3 comments on Round 2',
    sub: 'Budget feedback · review before the Mar 19 call'
  },
  {
    id: 'a2', icon: 'lead', temp: 'action', group: 'today', action: true, mention: false, domain: 'Leads', slack: true, read: false,
    timestamp: hoursAgo(1),
    title: '<b>Marcus Bell</b> is a new lead',
    sub: 'via website calculator · primary bath + kitchen'
  },
  {
    id: 'a3', icon: 'assign', temp: 'action', group: 'today', action: true, mention: false, domain: 'Clients', read: false,
    timestamp: hoursAgo(3),
    title: '<b>Lauren</b> assigned you the <b>Emily Park</b> conversation',
    sub: 'Cabinet finish samples — needs a reply'
  },
  {
    id: 'a4', icon: 'task', temp: 'action', group: 'today', action: true, mention: true, domain: 'Clients', read: false,
    timestamp: hoursAgo(5),
    title: '<b>Colin</b> commented on task <b>Order cabinet samples — Torres</b>',
    sub: '"@Josh confirm the walnut finish before I order"'
  },
  {
    id: 'a5', icon: 'cal', temp: 'action', group: 'today', action: true, mention: false, domain: 'Leads', read: false,
    timestamp: hoursAgo(5),
    title: '<b>David Nguyen</b> booked an intro call',
    sub: 'via Cal.com · Thu 3:00–3:30p — needs prep'
  },
  {
    id: 'a6', icon: 'permit', temp: 'action', group: 'week', action: true, mention: false, domain: 'Projects', read: false,
    timestamp: daysAgo(1),
    title: '<b>Permit approved</b> — Brooks, 1500 Bouldin Ave',
    sub: 'Schedule the construction start date'
  },
  {
    id: 'f1', icon: 'cal', temp: 'done', group: 'week', action: false, mention: false, domain: 'Clients', read: true,
    timestamp: daysAgo(1),
    title: '<b>Rachel Torres</b> booked a design call',
    sub: 'via Cal.com · Tue 1:00–2:00p'
  },
  {
    id: 'f2', icon: 'payment', temp: 'done', group: 'week', action: false, mention: false, domain: 'Clients', read: true,
    timestamp: daysAgo(2),
    title: '<b>$12,500</b> design deposit received',
    sub: 'Stripe · Olivia Brooks'
  },
  {
    id: 'f3', icon: 'doc', temp: 'info', group: 'week', action: false, mention: false, domain: 'Clients', read: true,
    timestamp: daysAgo(2),
    title: '<b>Design Agreement</b> signed by Sarah Chen',
    sub: 'DocuSign · completed'
  },
  {
    id: 'f4', icon: 'inspect', temp: 'done', group: 'older', action: false, mention: false, domain: 'Projects', read: true,
    timestamp: daysAgo(3),
    title: '<b>Framing inspection passed</b> — Torres',
    sub: 'City of Austin · 88 Crestview Ln'
  },
  {
    id: 'f5', icon: 'done', temp: 'done', group: 'older', action: false, mention: false, domain: 'Projects', read: true,
    timestamp: weeksAgo(1),
    title: '<b>Project nearing completion</b> — Brooks',
    sub: '95% · closeout walkthrough upcoming'
  },
  {
    id: 'tr1', icon: 'lead', temp: 'action', group: 'older', action: false, mention: false, domain: 'Leads', read: true,
    timestamp: daysAgo(26),
    title: '<b>James Patel</b> was a new lead',
    sub: 'via form fill · Zilker',
    trashed: true,
  },
  {
    id: 'tr2', icon: 'done', temp: 'done', group: 'older', action: false, mention: false, domain: 'Projects', read: true,
    timestamp: weeksAgo(8),
    title: '<b>Project completed</b> — Hartford Rd',
    sub: 'Closeout signed off',
    trashed: true,
  },
]

export const ICONS: Record<NotificationType['icon'], ReactNode> = {
  mention: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <circle cx="12" cy="12" r="4"/>
    <path d="M16 8v5a3 3 0 006 0v-1a10 10 0 10-3.92 7.94"/>
  </svg>,
  comment: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <path
      d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
  </svg>,
  lead: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <line x1="19" y1="8" x2="19" y2="14"/>
    <line x1="22" y1="11" x2="16" y2="11"/>
  </svg>,
  assign: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>,
  task: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <path d="M9 11l3 3L22 4"/>
    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
  </svg>,
  cal: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>,
  permit: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <path d="M9 11l3 3L22 4"/>
    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
  </svg>,
  payment: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <rect x="2" y="5" width="20" height="14" rx="2"/>
    <line x1="2" y1="10" x2="22" y2="10"/>
  </svg>,
  doc: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>,
  inspect: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>,
  done: <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[19px] h-[19px]">
    <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
}

export const ICON_STYLE: Record<NotificationType['temp'], string> = {
  action: 'bg-[#FFF3ED] text-[#FF7000]',
  done:   'bg-[#E8F5EE] text-[#2D7A4F]',
  info:   'bg-[rgba(119,133,139,0.16)] text-[#4A5C63]',
}