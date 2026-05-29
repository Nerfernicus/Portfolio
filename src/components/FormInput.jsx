import React from 'react'
import styles from './FormInput.module.css'

/**
 * Reusable form field — supports input and textarea variants.
 */
export default function FormInput({
  id, name, label, type = 'text', value, onChange,
  placeholder, required = false, rows,
}) {
  const isTextarea = type === 'textarea'

  return (
    <div className={styles.group}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      {isTextarea ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={rows || 5}
          className={styles.field}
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
          className={styles.field}
        />
      )}
    </div>
  )
}
