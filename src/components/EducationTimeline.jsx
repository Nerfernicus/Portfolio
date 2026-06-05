import React, { useState } from 'react'
import { EDUCATION } from '../data/portfolio'

function TimelineItem({ item }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div style={{ marginBottom: '4px' }}>
      <button
        style={{
          width: '100%',
          textAlign: 'left',
          padding: '14px 18px',
          marginBottom: '14px',
          borderRadius: '14px',
          border: isOpen
            ? '1px solid rgba(194, 98, 10, 0.4)'
            : isHovered
              ? '1px solid rgba(194, 98, 10, 0.3)'
              : '1px solid rgba(59, 130, 246, 0.12)',
          backgroundColor: isOpen
            ? 'rgba(194, 98, 10, 0.04)'
            : isHovered
              ? '#0b1829'
              : '#0f1e33',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          outline: 'none',
          fontFamily: 'inherit',
        }}
        onClick={() => setIsOpen(v => !v)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-expanded={isOpen}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.925rem', fontWeight: 600, color: '#eef2ff', margin: '0 0 3px 0' }}>{item.school}</p>
            <p style={{ fontSize: '0.76rem', color: '#f59e0b', fontWeight: 600, margin: 0 }}>{item.period}</p>
          </div>
          <span
            style={{
              fontSize: '1.3rem',
              color: isOpen ? '#d97706' : '#4b5e7e',
              lineHeight: 1,
              flexShrink: 0,
              transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
              transition: 'all 0.3s ease',
              display: 'inline-block',
            }}
          >
            ›
          </span>
        </div>

        {/* Expandable detail */}
        <div
          style={{
            overflow: 'hidden',
            maxHeight: isOpen ? '120px' : '0',
            transition: 'max-height 350ms ease-in-out',
          }}
          aria-hidden={!isOpen}
        >
          <p style={{
            fontSize: '0.875rem',
            color: '#94a3b8',
            lineHeight: 1.7,
            paddingTop: '12px',
            borderTop: '1px solid rgba(59, 130, 246, 0.12)',
            marginTop: '10px',
            marginBottom: 0,
          }}>
            {item.detail}
          </p>
        </div>
      </button>
    </div>
  )
}

export default function EducationTimeline() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0, width: '100%' }}>
      {EDUCATION.map((item) => (
        <TimelineItem
          key={item.id}
          item={item}
        />
      ))}
    </div>
  )
}
