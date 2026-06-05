import React from 'react'

export default function FormInput({
  id, name, label, type = 'text', value, onChange,
  placeholder, required = false, rows,
}) {
  const isTextarea = type === 'textarea'
  const fieldClass = [
    'w-full px-4 py-[13px] bg-[#0b1829] border border-[rgba(59,130,246,0.12)] rounded-[8px]',
    'text-[#eef2ff] text-[0.925rem] outline-none resize-y',
    'placeholder:text-[#4b5e7e]',
    'transition-all duration-300',
    'focus:border-[#2563eb] focus:bg-[rgba(37,99,235,0.05)] focus:shadow-[0_0_0_3px_rgba(37,99,235,0.15)]',
  ].join(' ')

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[0.8rem] font-semibold tracking-[0.06em] uppercase text-[#4b5e7e]"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {label}
      </label>
      {isTextarea ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={rows || 5}
          className={fieldClass}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={type === 'email' ? 'email' : name}
          className={fieldClass}
        />
      )}
    </div>
  )
}
