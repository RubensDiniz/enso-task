'use client'
import { useEffect, useRef, useState } from 'react'
import { FilterType, NotificationType, TabType } from '@/app/types'
import { NOTIFICATIONS } from '@/app/utils'
import { NotificationRow } from '@/app/NotificationRow'

export default function Home() {
  const filterMenuRef = useRef<HTMLDivElement>(null)

  const [sidebarVisible, setSidebarVisible] = useState(false)

  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [activeTab, setActiveTab] = useState<TabType>('Unread')
  const [notifications, setNotifications] = useState<NotificationType[]>(NOTIFICATIONS)
  const [filterType, setFilterType] = useState<FilterType>('All')
  const [filterMenuOpen, setFilterMenuOpen] = useState(false)

  const unreadCount = notifications.filter(n => !n.read).length

  const tabs: { label: TabType; count: number }[] = [
    { label: 'Unread', count: unreadCount },
    { label: 'All', count: notifications.length },
    { label: 'Trash', count: notifications.filter(n => !!n.trashed).length }
  ]

  const visibleNotifications = notifications.filter(n => {
    if (activeTab === 'Trash') return !!n.trashed
    if (n.trashed) return false
    if (activeTab === 'Unread') return !n.read
    return true
  }).filter(n => {
    if (filterType === 'All') return true
    if (filterType === 'Action needed') return n.action
    if (filterType === '@Mentions') return n.mention
    return n.domain === filterType
  })

  const allSelected = visibleNotifications.length > 0 && visibleNotifications.every(n => selected.has(n.id))
  const toggleSelectAll = () => setSelected(allSelected ? new Set() : new Set(visibleNotifications.map(n => n.id)))

  const toggleSelected = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab)
    setSelected(new Set())
    setFilterType('All')
  }

  const markAllAsRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })))

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (filterMenuRef.current && !filterMenuRef.current.contains(e.target as Node)) setFilterMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className="flex flex-col flex-1 items-center justify-start p-6">
      <div className="flex justify-end w-full">
        <button
          onClick={() => setSidebarVisible(true)}
          className="relative flex items-center justify-center w-[38px] h-[38px] rounded-[9px] border border-[#DDD9D2] bg-white text-[#59585A] cursor-pointer transition-all duration-150 hover:border-[#77858B] hover:text-[#1E1E1E]">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[18px] h-[18px]">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
          {unreadCount > 0 && (
            <span
              className="absolute top-[6px] right-[7px] min-w-[16px] h-[16px] px-[4px] rounded-[8px] bg-[#FF7000] text-white text-[9px] font-extrabold flex items-center justify-center border-2 border-white">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      <div className={`fixed inset-0 bg-black/[0.16] z-[200] transition-opacity duration-200 ${
        sidebarVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`} onClick={() => setSidebarVisible(false)} aria-hidden="true"/>

      <aside
        aria-label="Notifications panel"
        className={`fixed top-0 right-0 bottom-0 w-[416px] bg-white z-[300] border-l border-[#DDD9D2] shadow-[-8px_0_30px_rgba(0,0,0,0.10)] flex flex-col transition-transform duration-[240ms] [transition-timing-function:cubic-bezier(.4,0,.2,1)] ${
          sidebarVisible ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="px-[22px] pt-[20px] pb-[14px] border-b border-[#DDD9D2]">
          <div className="flex items-center justify-between">
            <h2 className="text-[21px] font-bold tracking-[-0.02em]">Notifications</h2>
            <div className="flex items-center gap-[10px]">
              <button
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="bg-transparent border-none font-sans text-[13px] font-bold text-[#4A5C63] cursor-pointer p-0 hover:underline disabled:text-[#9B9590] disabled:cursor-not-allowed disabled:no-underline">
                Mark all as read
              </button>
              <button
                onClick={() => setSidebarVisible(false)}
                className="flex items-center justify-center w-[34px] h-[34px] rounded-[9px] border border-[#DDD9D2] bg-white text-[#59585A] cursor-pointer transition-all duration-150 hover:border-[#77858B] hover:text-[#1E1E1E]">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                     className="w-[16px] h-[16px]">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          </div>
          <div className="flex gap-[22px] mt-[16px]">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.label
              return (
                <button
                  key={tab.label}
                  onClick={() => handleTabChange(tab.label)}
                  className={`relative bg-transparent border-none font-sans text-[14px] font-[600] cursor-pointer pb-[12px] flex items-center gap-[7px] transition-colors duration-150 after:absolute after:left-0 after:right-0 after:bottom-[-1px] after:h-[3px] after:rounded-[2px] after:bg-[#77858B] ${
                    isActive ? 'text-[#1E1E1E] after:block' : 'text-[#6B6560] after:hidden'
                  }`}
                >
                  {tab.label}
                  <span className={`text-[11px] font-extrabold px-[7px] py-[1px] rounded-[10px] ${
                    isActive
                      ? tab.label === 'Unread'
                        ? 'bg-[#FF7000] text-white'
                        : 'bg-[#77858B] text-white'
                      : 'bg-[#EAE2D9] text-[#59585A]'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
        <div
          className={`px-[22px] py-[11px] border-b border-[#DDD9D2] flex items-center justify-between min-h-[47px] ${selected.size > 0 ? 'bg-[rgba(119,133,139,0.10)]' : ''}`}>
          {activeTab === 'Trash' ? (
            <>
              <span className="text-[14px] font-semibold text-[#9B9590]">Trashed notifications</span>
              <button
                onClick={() => setNotifications(prev => prev.filter(n => !n.trashed))}
                className="flex items-center gap-[5px] bg-transparent border-none font-sans text-[13px] font-bold text-[#D40000] cursor-pointer"
              >
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                     className="w-[14px] h-[14px]">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                </svg>
                Empty trash
              </button>
            </>
          ) : selected.size > 0 ? (
            <>
              <div className="flex items-center gap-[14px]">
                <span className="text-[13px] font-bold text-[#4A5C63]">{selected.size} selected</span>
                <button
                  onClick={() => {
                    setNotifications(prev => prev.map(n => selected.has(n.id) ? { ...n, read: true } : n))
                    setSelected(new Set())
                  }}
                  className="flex items-center gap-[5px] bg-transparent border-none font-sans text-[13px] font-bold text-[#4A5C63] cursor-pointer"
                >
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                       className="w-[14px] h-[14px]">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Mark read
                </button>
                <button
                  onClick={() => {
                    setNotifications(prev => prev.map(n => selected.has(n.id) ? { ...n, trashed: true } : n))
                    setSelected(new Set())
                  }}
                  className="flex items-center gap-[5px] bg-transparent border-none font-sans text-[13px] font-bold text-[#D40000] cursor-pointer"
                >
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                       className="w-[14px] h-[14px]">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                  </svg>
                  Trash
                </button>
              </div>
              <button
                onClick={() => setSelected(new Set())}
                className="bg-transparent border-none font-sans text-[13px] font-bold text-[#9B9590] cursor-pointer"
              >
                Clear
              </button>
            </>
          ) : (
            <>
              <div
                onClick={toggleSelectAll}
                className="flex items-center gap-[10px] cursor-pointer"
              >
                <div
                  className={`w-[19px] h-[19px] rounded-[5px] border-[1.5px] flex items-center justify-center transition-all duration-[120ms] ${
                    allSelected ? 'bg-[#77858B] border-[#77858B]' : 'bg-white border-[#DDD9D2]'
                  }`}>
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                       className={`w-[12px] h-[12px] text-white transition-opacity ${allSelected ? 'opacity-100' : 'opacity-0'}`}>
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <span className="text-[14px] font-[600] text-[#59585A]">Select all</span>
              </div>

              <div ref={filterMenuRef} className="relative">
                <button
                  onClick={() => setFilterMenuOpen(prev => !prev)}
                  className="flex items-center gap-[6px] bg-transparent border-none font-sans text-[14px] cursor-pointer text-[#59585A]"
                >
                  Type: <b className="text-[#4A5C63] font-bold">{filterType}</b>
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                       className="w-[14px] h-[14px] text-[#9B9590]">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>

                {filterMenuOpen && (
                  <div
                    className="absolute top-[28px] right-0 bg-white border border-[#DDD9D2] rounded-[10px] shadow-[0_8px_30px_rgba(0,0,0,0.12)] p-[6px] w-[180px] z-50">
                    {(['All', 'Action needed', '@Mentions', 'Leads', 'Clients', 'Projects', 'System'] as FilterType[]).map(opt => (
                      <div
                        key={opt}
                        onClick={() => {
                          setFilterType(opt)
                          setFilterMenuOpen(false)
                        }}
                        className={`flex items-center justify-between px-[10px] py-[8px] rounded-[7px] text-[13px] font-semibold cursor-pointer transition-colors duration-100 ${
                          filterType === opt ? 'bg-[rgba(119,133,139,0.10)] text-[#4A5C63]' : 'text-[#59585A] hover:bg-[rgba(119,133,139,0.10)] hover:text-[#1E1E1E]'
                        }`}
                      >
                        {opt}
                        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                             className={`w-[13px] h-[13px] text-[#4A5C63] transition-opacity ${filterType === opt ? 'opacity-100' : 'opacity-0'}`}>
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        <ul className="flex-1 overflow-y-auto list-none p-0 m-0">
          {(['today', 'week', 'older'] as const).map(group => {
            const rows = visibleNotifications.filter(n => n.group === group)
            if (!rows.length) return null
            return (
              <li key={group}>
                <p
                  className="text-[10px] font-extrabold tracking-[0.07em] uppercase text-[#9B9590] px-[22px] pt-[14px] pb-[6px]">
                  {{ today: 'Today', week: 'Earlier this week', older: 'Older' }[group]}
                </p>
                <ul className="list-none p-0 m-0">
                  {rows.map(n => (
                    <NotificationRow
                      key={n.id}
                      notification={n}
                      isSelected={selected.has(n.id)}
                      onToggleSelect={toggleSelected}
                      onRead={markAsRead}
                      isTrash={activeTab === 'Trash'}
                      onTrash={(id) => {
                        setNotifications(prev => prev.map(n => n.id === id ? { ...n, trashed: true } : n))
                        setSelected(prev => {
                          const next = new Set(prev)
                          next.delete(id)
                          return next
                        })
                      }}
                      onRestore={(id) => setNotifications(prev => prev.map(n => n.id === id ? {
                        ...n,
                        trashed: false
                      } : n))}
                    />
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
        <div className="px-[22px] py-[12px] border-t border-[#DDD9D2] flex items-center justify-between flex-shrink-0">
          <span className="text-[11px] text-[#9B9590]">Cleared automatically after 30 days</span>
          <button
            className="flex items-center gap-[6px] text-[12.5px] font-bold text-[#4A5C63] bg-transparent border-none cursor-pointer">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[14px] h-[14px]">
              <circle cx="12" cy="12" r="3"/>
              <path
                d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
            </svg>
            Settings
          </button>
        </div>
      </aside>
    </div>
  )
}
