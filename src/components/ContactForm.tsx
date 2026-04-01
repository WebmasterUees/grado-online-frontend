import React, { useEffect, useMemo, useState } from 'react'
import CustomDropdown, { type DropdownOption } from './CustomDropdown'
import './ContactForm.css'

interface FormData {
    nombres: string
    apellidos: string
    cedula: string
    ciudad_residencia: string
    area_titulo: string
    email: string
    celular: string
    como_contactarnos: string
    aceptar_privacidad: boolean
    programa_interes: string
}

interface ApiResponse {
    success: boolean
    message: string
}

interface ContactFormProps {
    selectedProgram: string
    onChangeProgram: () => void
}

type FormField = Exclude<keyof FormData, 'aceptar_privacidad'>

type Step = {
    id: string
    title: string
    field: keyof FormData
    required?: boolean
    render: (props: {
        formData: FormData
        handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void
        handleSelectChange: (name: FormField, value: string) => void
    }) => React.ReactNode
}

const INITIAL_FORM: FormData = {
    nombres: '',
    apellidos: '',
    cedula: '',
    ciudad_residencia: '',
    area_titulo: '',
    email: '',
    celular: '',
    como_contactarnos: '',
    aceptar_privacidad: false,
    programa_interes: '',
}

const CONTACT_OPTIONS: DropdownOption[] = [
    { value: 'email', label: 'Por Email' },
    { value: 'whatsapp', label: 'Por WhatsApp' },
    { value: 'telefono', label: 'Por Teléfono' },
    { value: 'ambos', label: 'Por Email y WhatsApp' },
]

const ContactForm: React.FC<ContactFormProps> = ({ selectedProgram, onChangeProgram }) => {
    const [formData, setFormData] = useState<FormData>(INITIAL_FORM)
    const [stepIndex, setStepIndex] = useState(0)
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
    const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next')

    useEffect(() => {
        if (selectedProgram) {
            setFormData((prev) => ({ ...prev, programa_interes: selectedProgram }))
        }
    }, [selectedProgram])

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
        }))
    }

    const handleSelectChange = (name: FormField, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const steps: Step[] = useMemo(
        () => [
            {
                id: 'programa',
                title: 'Carrera de interés',
                field: 'programa_interes',
                required: true,
                render: ({ formData, handleInputChange }) => (
                    <>
                        <label htmlFor="programa_interes">
                            Programa de Interés <span className="required">*</span>
                        </label>
                        <input
                            type="text"
                            id="programa_interes"
                            name="programa_interes"
                            value={formData.programa_interes}
                            onChange={handleInputChange}
                            required
                            autoComplete="off"
                            placeholder="Ej: Administración de Empresas"
                        />
                        <button type="button" className="switch-program-btn" onClick={onChangeProgram}>
                            Cambiar carrera
                        </button>
                    </>
                ),
            },
            {
                id: 'nombres',
                title: '¿Cuáles son tus nombres?',
                field: 'nombres',
                required: true,
                render: ({ formData, handleInputChange }) => (
                    <>
                        <label htmlFor="nombres">
                            Nombres <span className="required">*</span>
                        </label>
                        <input
                            type="text"
                            id="nombres"
                            name="nombres"
                            value={formData.nombres}
                            onChange={handleInputChange}
                            required
                            autoComplete="given-name"
                            placeholder="Ingresa tus nombres"
                        />
                    </>
                ),
            },
            {
                id: 'apellidos',
                title: '¿Y tus apellidos?',
                field: 'apellidos',
                required: true,
                render: ({ formData, handleInputChange }) => (
                    <>
                        <label htmlFor="apellidos">
                            Apellidos <span className="required">*</span>
                        </label>
                        <input
                            type="text"
                            id="apellidos"
                            name="apellidos"
                            value={formData.apellidos}
                            onChange={handleInputChange}
                            required
                            autoComplete="family-name"
                            placeholder="Ingresa tus apellidos"
                        />
                    </>
                ),
            },
            {
                id: 'cedula',
                title: 'Cédula de identidad',
                field: 'cedula',
                required: true,
                render: ({ formData, handleInputChange }) => (
                    <>
                        <label htmlFor="cedula">
                            Cédula <span className="required">*</span>
                        </label>
                        <input
                            type="text"
                            id="cedula"
                            name="cedula"
                            value={formData.cedula}
                            onChange={handleInputChange}
                            required
                            autoComplete="off"
                            placeholder="Ej: 1234567890"
                        />
                    </>
                ),
            },
            {
                id: 'ciudad',
                title: 'Ciudad de residencia',
                field: 'ciudad_residencia',
                required: true,
                render: ({ formData, handleInputChange }) => (
                    <>
                        <label htmlFor="ciudad_residencia">
                            Ciudad <span className="required">*</span>
                        </label>
                        <input
                            type="text"
                            id="ciudad_residencia"
                            name="ciudad_residencia"
                            value={formData.ciudad_residencia}
                            onChange={handleInputChange}
                            required
                            autoComplete="address-level2"
                            placeholder="Ej: Guayaquil"
                        />
                    </>
                ),
            },
            {
                id: 'email',
                title: 'Tu correo electrónico',
                field: 'email',
                required: true,
                render: ({ formData, handleInputChange }) => (
                    <>
                        <label htmlFor="email">
                            Email <span className="required">*</span>
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            autoComplete="email"
                            placeholder="tu@email.com"
                        />
                    </>
                ),
            },
            {
                id: 'celular',
                title: '¿Cuál es tu celular?',
                field: 'celular',
                required: true,
                render: ({ formData, handleInputChange }) => (
                    <>
                        <label htmlFor="celular">
                            Celular <span className="required">*</span>
                        </label>
                        <input
                            type="tel"
                            id="celular"
                            name="celular"
                            value={formData.celular}
                            onChange={handleInputChange}
                            required
                            autoComplete="tel"
                            inputMode="tel"
                            placeholder="0999 123 456"
                        />
                    </>
                ),
            },
            {
                id: 'contacto',
                title: '¿Cómo prefieres que te contactemos?',
                field: 'como_contactarnos',
                required: true,
                render: ({ formData, handleSelectChange }) => (
                    <>
                        <label htmlFor="como_contactarnos">
                            Medio de contacto <span className="required">*</span>
                        </label>
                        <CustomDropdown
                            id="como_contactarnos"
                            value={formData.como_contactarnos}
                            placeholder="-Seleccionar-"
                            options={CONTACT_OPTIONS}
                            onChange={(nextValue) => handleSelectChange('como_contactarnos', nextValue)}
                        />
                    </>
                ),
            },
            {
                id: 'privacidad',
                title: 'Confirma y envía tu solicitud',
                field: 'aceptar_privacidad',
                required: true,
                render: ({ formData, handleInputChange }) => (
                    <div className="checkbox-step">
                        <label htmlFor="aceptar_privacidad" className="checkbox-label">
                            <input
                                type="checkbox"
                                id="aceptar_privacidad"
                                name="aceptar_privacidad"
                                checked={formData.aceptar_privacidad}
                                onChange={handleInputChange}
                                required
                            />
                            <span className="checkbox-label-text">
                                He leído y acepto la{' '}
                                <a href="/politica-privacidad" target="_blank" rel="noopener noreferrer">
                                    Política de Privacidad
                                </a>
                                <span className="required">*</span>
                            </span>
                        </label>
                    </div>
                ),
            },
        ],
        [onChangeProgram]
    )

    const currentStep = steps[stepIndex]
    const isLastStep = stepIndex === steps.length - 1

    const hasStepValue = () => {
        if (!currentStep.required) {
            return true
        }

        if (currentStep.field === 'aceptar_privacidad') {
            return formData.aceptar_privacidad
        }

        const value = formData[currentStep.field as FormField]
        return typeof value === 'string' ? value.trim() !== '' : Boolean(value)
    }

    const handleNext = () => {
        if (!hasStepValue()) {
            setMessage({ type: 'error', text: 'Completa este paso para continuar.' })
            return
        }

        setMessage(null)
        setFlipDirection('next')
        setStepIndex((prev) => Math.min(prev + 1, steps.length - 1))
    }

    const handlePrev = () => {
        setMessage(null)
        setFlipDirection('prev')
        setStepIndex((prev) => Math.max(prev - 1, 0))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!hasStepValue()) {
            setMessage({ type: 'error', text: 'Debes aceptar la política para enviar.' })
            return
        }

        setLoading(true)
        setMessage(null)

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/leads`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            const data: ApiResponse = await response.json()

            if (response.ok) {
                setMessage({
                    type: 'success',
                    text: '¡Gracias! Tu solicitud ha sido registrada. Nos contactaremos pronto.',
                })
                setFormData({
                    ...INITIAL_FORM,
                    programa_interes: selectedProgram,
                })
                setStepIndex(0)
            } else {
                setMessage({
                    type: 'error',
                    text: data.message || 'Error al enviar el formulario. Intenta de nuevo.',
                })
            }
        } catch (error) {
            console.error('Error:', error)
            setMessage({
                type: 'error',
                text: 'Error de conexión. Por favor, intenta más tarde.',
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <form className="contact-form" onSubmit={handleSubmit} aria-busy={loading}>
            <div className="step-header">
                <p>Paso {stepIndex + 1} de {steps.length}</p>
                <h2>{currentStep.title}</h2>
            </div>

            {message && (
                <div className={`form-message form-message--${message.type}`} aria-live="polite" role="status">
                    {message.text}
                </div>
            )}

            <div className="step-card-wrap">
                <div key={currentStep.id} className={`step-card step-card--${flipDirection}`}>
                    {currentStep.render({ formData, handleInputChange, handleSelectChange })}
                </div>
            </div>

            <div className="step-actions">
                <button type="button" className="nav-btn nav-btn--ghost" onClick={handlePrev} disabled={stepIndex === 0 || loading}>
                    Anterior
                </button>

                {!isLastStep ? (
                    <button type="button" className="nav-btn nav-btn--primary" onClick={handleNext} disabled={loading}>
                        Siguiente
                    </button>
                ) : (
                    <button type="submit" className="nav-btn nav-btn--primary" disabled={loading}>
                        {loading ? 'Enviando...' : 'Enviar'}
                    </button>
                )}
            </div>
        </form>
    )
}

export default ContactForm
