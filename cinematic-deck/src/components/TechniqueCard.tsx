import type { ReactNode } from 'react'

interface Props {
  name: string
  description: ReactNode
  icon: ReactNode
}

export function TechniqueCard({ name, description, icon }: Props) {
  return (
    <div
      data-s01-card
      style={{
        display:              'flex',
        alignItems:           'center',
        gap:                  '12px',
        padding:              '12px 14px',
        width:                'clamp(200px, 21.4vmin, 260px)',
        minHeight:            'clamp(74px, 8.8vmin, 102px)',
        background:           'rgba(18, 12, 0, 0.66)',
        border:               '1px solid rgba(247,183,46,0.45)',
        borderRadius:         '10px',
        backdropFilter:       'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow:
          '0 0 20px rgba(247,183,46,0.10), ' +
          'inset 0 0 14px rgba(247,183,46,0.05)',
        cursor: 'default',
      }}
    >
      {/* Icon box — warm subtle glow container */}
      <div
        style={{
          flexShrink:     0,
          width:          32,
          height:         32,
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          color:          'var(--gold-500)',
          background:     'rgba(247,183,46,0.10)',
          border:         '1px solid rgba(247,183,46,0.25)',
          borderRadius:   '7px',
        }}
      >
        {icon}
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Technique name — primary gold */}
        <div
          style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'clamp(9.75px, 1.05vmin, 12.25px)',
            fontWeight:    700,
            letterSpacing: '0.07em',
            color:         'var(--gold-500)',
            textTransform: 'uppercase',
            lineHeight:    1.3,
            marginBottom:  '4px',
            overflowWrap:  'anywhere',
          }}
        >
          {name}
        </div>
        {/* Description — dim white for readability on dark bg */}
        <div
          style={{
            fontFamily: 'var(--font-body)',
            fontSize:   'clamp(10.5px, 1.12vmin, 13px)',
            color:      'rgba(255,255,255,0.55)',
            lineHeight: 1.45,
            overflowWrap: 'anywhere',
          }}
        >
          {description}
        </div>
      </div>
    </div>
  )
}
