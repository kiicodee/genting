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
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm text-bone-300 font-medium">{label}</label>}
      <div className="flex flex-wrap gap-2 p-2 rounded-card bg-shadow border border-mist min-h-[44px]">
        {tags.map(tag => (
          <span key={tag} className="flex items-center gap-1 px-2 py-0.5 rounded-pill bg-mist text-bone-200 text-xs">
            {tag}
            <button type="button" onClick={() => removeTag(tag)} className="text-bone-400 hover:text-bone-100">
              <X size={12} />
            </button>
          </span>
        ))}
        <input
          className="flex-1 min-w-[120px] bg-transparent outline-none text-bone-100 placeholder-bone-600 text-sm"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag() } }}
          onBlur={addTag}
          placeholder={placeholder}
        />
      </div>
      {error && <p className="text-xs text-genting-400">{error}</p>}
    </div>
  )
}
