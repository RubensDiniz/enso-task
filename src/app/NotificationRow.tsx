import { NotificationRowProps } from '@/app/types'
import { ICON_STYLE, ICONS, relativeTime } from './utils'

export const NotificationRow = ({
                                  notification: n,
                                  isSelected,
                                  onToggleSelect,
                                  onRead,
                                  onTrash,
                                  isTrash,
                                  onRestore
                                }: NotificationRowProps) => {
  const isUnread = !n.read

  return (
    <div
      onClick={() => onRead(n.id)}
      className={`group flex items-start gap-[12px] px-[22px] py-[14px] border-b border-[#E7E6E8] cursor-pointer relative transition-colors duration-[120ms] ${
        isSelected ? 'bg-[rgba(119,133,139,0.10)]' : isUnread ? 'bg-[#F9F5EE] hover:bg-[#F9F5EE]' : 'hover:bg-[#F9F5EE]'
      }`}>

      {isUnread && (
        <div className={`absolute left-0 top-[10px] bottom-[10px] w-[3px] rounded-[2px] ${
          n.action ? 'bg-[#FF7000]' : 'bg-[#77858B]'
        }`}/>
      )}

      {!isTrash && (
        <div
          onClick={(e) => {
            e.stopPropagation()
            onToggleSelect(n.id)
          }}
          className={`w-[19px] h-[19px] rounded-[5px] border-[1.5px] flex items-center justify-center flex-shrink-0 mt-[1px] transition-all duration-[120ms] cursor-pointer ${
            isSelected ? 'bg-[#77858B] border-[#77858B]' : 'bg-white border-[#DDD9D2]'
          }`}
        >
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
               className={`w-[12px] h-[12px] text-white transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0'}`}>
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
      )}

      <div
        className={`w-[40px] h-[40px] rounded-[10px] flex items-center justify-center flex-shrink-0 ${ICON_STYLE[n.temp]}`}>
        {ICONS[n.icon]}
      </div>

      <div className="flex-1 min-w-0">
        <div
          className="text-[14px] font-[700] text-[#1E1E1E] leading-[1.3]"
          dangerouslySetInnerHTML={{ __html: n.title }}
        />
        <div className="text-[12.5px] text-[#6B6560] mt-[2px]">
          {n.sub}
        </div>
        {(n.action || n.slack) && (
          <div className="flex items-center gap-[7px] mt-[7px] flex-wrap">
            {n.action && (
              <span
                className="inline-flex items-center gap-[4px] text-[9.5px] font-extrabold tracking-[0.04em] uppercase text-[#FF7000] bg-[#FFF3ED] px-[8px] py-[2px] rounded-[9px]">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                     className="w-[10px] h-[10px]">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                Action needed
              </span>
            )}
            {n.slack && (
              <span
                className="inline-flex items-center gap-[4px] text-[9.5px] font-extrabold text-[#4A154B] bg-[#F1E6F3] px-[7px] py-[2px] rounded-[5px]">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-[10px] h-[10px]">
                  <path
                    d="M6 15a2 2 0 11-2-2h2v2zm1 0a2 2 0 014 0v5a2 2 0 11-4 0v-5zM9 6a2 2 0 11-2-2v2H5a2 2 0 010-4 2 2 0 012 2zm0 1a2 2 0 010 4H4a2 2 0 010-4h5zm9 2a2 2 0 112-2v2h-2zm-1 0a2 2 0 01-4 0V4a2 2 0 114 0v5zm-2 9a2 2 0 112 2h-2v-2zm0-1a2 2 0 010-4h5a2 2 0 010 4h-5z"/>
                </svg>
                Slack
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col items-end gap-[10px] flex-shrink-0">
        <span className="text-[12px] text-[#9B9590] whitespace-nowrap">
          {relativeTime(n.timestamp)}
        </span>
        {isTrash ? (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onRestore?.(n.id)
            }}
            className="flex items-center justify-center text-[#4A5C63] p-[4px] rounded-[6px] cursor-pointer transition-all duration-[120ms] hover:bg-[rgba(119,133,139,0.10)]"
          >
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[15px] h-[15px]">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
            </svg>
          </button>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onTrash(n.id)
            }}
            className="opacity-0 group-hover:opacity-100 flex items-center justify-center text-[#9B9590] p-[4px] rounded-[6px] transition-all duration-[120ms] hover:text-[#D40000] hover:bg-[#FDECEC] cursor-pointer"
          >
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-[15px] h-[15px]">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}