
function SelectOrType({ id, options, value, onChange, className, placeholder }) {
  /* true when the current value is one of the dropdown options */
  const isPreset = options.includes(value)

  return (
    <>
      <select
        id={id}
        className={className}
        value={isPreset ? value : 'Other'}
        onChange={e => onChange(e.target.value === 'Other' ? '' : e.target.value)}
      >
        {options.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
        <option value="Other">Other (type your own)</option>
      </select>

      {/* Text box only appears when "Other" is selected */}
      {!isPreset && (
        <input
          type="text"
          className={`${className || ''} extra-input`}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          required
        />
      )}
    </>
  )
}

export default SelectOrType
