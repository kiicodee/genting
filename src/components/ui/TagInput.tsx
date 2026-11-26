import { useState } from 'react'
import { X } from 'lucide-react'

interface TagInputProps {
  label?: string
  tags: string[]
  onChange: (tags: string[]) => void
  placeholder?: string
  error?: string
}

export function TagInput({ label, tags, onChange, placeholder, error }: TagInputProps) {
  const [input, setInput] = useState('')

  const addTag = () => {
    const val = input.trim()
    if (val && !tags.includes(val)) {
      onChange([...tags, val])
    }
    setInput('')
  }

  const removeTag = (tag: string) => onChange(tags.filter(t => t !== tag))

  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-ink">{label}</label>}
      <div className="flex flex-wrap gap-2 p-2.5 rounded-lg bg-white border border-ink/20 focus-within:border-signal min-h-[48px] transition-colors">
        {tags.map(tag => (
          <span
            key={tag}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface text-ink text-xs font-medium"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="text-muted hover:text-ink"
              aria-label={`Hapus ${tag}`}
            >
              <X size={12} />
            </button>
          </span>
        ))}
        <input
          className="flex-1 min-w-[120px] bg-transparent outline-none text-ink placeholder-muted text-sm"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault()
              addTag()
            }
          }}
          onBlur={addTag}
          placeholder={placeholder}
        />
      </div>
      {error && <p className="text-xs text-signal">{error}</p>}
    </div>
  )
}
