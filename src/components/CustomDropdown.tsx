import { useEffect, useMemo, useRef, useState } from 'react'
import './CustomDropdown.css'

export interface DropdownOption {
    value: string
    label: string
}

interface CustomDropdownProps {
    id: string
    value: string
    placeholder: string
    options: DropdownOption[]
    onChange: (value: string) => void
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({ id, value, placeholder, options, onChange }) => {
    const [isOpen, setIsOpen] = useState(false)
    const rootRef = useRef<HTMLDivElement>(null)
    const listId = `${id}-listbox`

    const selectedLabel = useMemo(() => {
        if (!value) {
            return placeholder
        }

        return options.find((option) => option.value === value)?.label ?? placeholder
    }, [options, placeholder, value])

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }

        window.addEventListener('mousedown', handleOutsideClick)
        return () => {
            window.removeEventListener('mousedown', handleOutsideClick)
        }
    }, [])

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            setIsOpen(true)
            return
        }

        if (event.key === 'Escape') {
            setIsOpen(false)
        }
    }

    const selectOption = (optionValue: string) => {
        onChange(optionValue)
        setIsOpen(false)
    }

    return (
        <div className="custom-dropdown" ref={rootRef}>
            <button
                type="button"
                id={id}
                className={`custom-dropdown__trigger ${value ? 'has-value' : ''}`}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls={listId}
                onClick={() => setIsOpen((prev) => !prev)}
                onKeyDown={handleKeyDown}
            >
                <span>{selectedLabel}</span>
                <span className={`custom-dropdown__caret ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
                    ▾
                </span>
            </button>

            {isOpen && (
                <ul className="custom-dropdown__menu" id={listId} role="listbox" aria-labelledby={id}>
                    <li role="option" aria-selected={value === ''}>
                        <button
                            type="button"
                            className={`custom-dropdown__item ${value === '' ? 'is-selected' : ''}`}
                            onClick={() => selectOption('')}
                        >
                            {placeholder}
                        </button>
                    </li>

                    {options.map((option) => (
                        <li key={option.value} role="option" aria-selected={value === option.value}>
                            <button
                                type="button"
                                className={`custom-dropdown__item ${value === option.value ? 'is-selected' : ''}`}
                                onClick={() => selectOption(option.value)}
                            >
                                {option.label}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default CustomDropdown
