import { useState } from 'react'
import { Container, Row, Col, Button, Card, Form } from 'react-bootstrap'
import { FiCheck, FiClock, FiChevronLeft, FiChevronRight, FiCalendar } from 'react-icons/fi'
import { services, timeSlots, formatDuration, business } from '../data'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December']

const today = new Date()
today.setHours(0, 0, 0, 0)

function isSameDay(a, b) {
  return a && b && a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

export default function Booking({ preselectedService, navigate }) {
  const [step, setStep] = useState(1)
  const [serviceId, setServiceId] = useState(preselectedService || null)
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' })
  const [errors, setErrors] = useState({})
  const [confirmed, setConfirmed] = useState(false)
  const [code] = useState('LM-' + Math.floor(1000 + Math.random() * 9000))

  const service = services.find((s) => s.id === serviceId) || null

  // ---- Calendar helpers ------------------------------------------------
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < firstWeekday; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(viewYear, viewMonth, d))

  const atMonthStart = viewYear === today.getFullYear() && viewMonth === today.getMonth()
  const changeMonth = (delta) => {
    let m = viewMonth + delta
    let y = viewYear
    if (m < 0) { m = 11; y-- }
    if (m > 11) { m = 0; y++ }
    setViewYear(y); setViewMonth(m)
  }

  const dayDisabled = (d) => d < today || d.getDay() === 1 // past or Monday (closed)

  // ---- Step navigation -------------------------------------------------
  const canNext1 = !!serviceId
  const canNext2 = !!selectedDate && !!selectedTime

  const validateForm = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!form.email.trim()) e.email = 'Please enter your email.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email.'
    if (!form.phone.trim()) e.phone = 'Please enter a phone number.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = () => { if (validateForm()) setConfirmed(true) }

  const reset = () => {
    setStep(1); setServiceId(null); setSelectedDate(null); setSelectedTime(null)
    setForm({ name: '', email: '', phone: '', notes: '' }); setErrors({}); setConfirmed(false)
  }

  const dateLabel = selectedDate
    ? selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
    : null

  // ---- Confirmation screen --------------------------------------------
  if (confirmed) {
    return (
      <section className="section">
        <Container>
          <Row className="justify-content-center">
            <Col lg={7}>
              <Card className="card-soft p-4 p-md-5 text-center">
                <div className="confirm-check mx-auto mb-3"><FiCheck /></div>
                <p className="eyebrow">You're booked</p>
                <h1 className="h2 mb-2">See you soon, {form.name.split(' ')[0]}!</h1>
                <p className="text-muted-2 mb-4">
                  A confirmation has been sent to <strong>{form.email}</strong>.
                  Your booking code is <strong className="price-tag">{code}</strong>.
                </p>

                <Card className="text-start mx-auto mb-4" style={{ maxWidth: '24rem', background: '#FBF7F2' }}>
                  <Card.Body>
                    <SummaryRow label="Service" value={`${service.name} · $${service.price}`} />
                    <SummaryRow label="When" value={`${dateLabel} at ${selectedTime}`} />
                    <SummaryRow label="Duration" value={formatDuration(service.duration)} />
                    <SummaryRow label="Where" value={business.address} last />
                  </Card.Body>
                </Card>

                <div className="d-flex flex-wrap gap-2 justify-content-center">
                  <Button className="btn-brand px-4" onClick={() => navigate('home')}>Back to home</Button>
                  <Button className="btn-outline-brand px-4" onClick={reset}>Book another</Button>
                </div>
                <p className="small text-muted-2 mt-3 mb-0">
                  This is a prototype  no real appointment was created.
                </p>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    )
  }

  // ---- Wizard ----------------------------------------------------------
  return (
    <section className="section">
      <Container>
        <div className="text-center mb-4">
          <p className="eyebrow">Book an appointment</p>
          <h1 className="mb-3">Reserve your spot</h1>
          <Stepper step={step} />
        </div>

        <Row className="g-4 justify-content-center">
          {/* Main panel */}
          <Col lg={7}>
            <Card className="card-soft p-4">
              {/* STEP 1  choose service */}
              {step === 1 && (
                <>
                  <h2 className="h4 mb-3">1 · Choose a service</h2>
                  <div className="d-grid gap-2">
                    {services.map((s) => (
                      <div
                        key={s.id}
                        role="button"
                        tabIndex={0}
                        className={'card svc-pick p-3 ' + (serviceId === s.id ? 'active' : '')}
                        onClick={() => setServiceId(s.id)}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setServiceId(s.id) } }}
                        aria-pressed={serviceId === s.id}
                      >
                        <div className="d-flex justify-content-between align-items-center gap-3">
                          <div>
                            <div className="fw-semibold">{s.name}</div>
                            <div className="small text-muted-2">
                              {s.category} · <FiClock className="mb-1" /> {formatDuration(s.duration)}
                            </div>
                          </div>
                          <div className="d-flex align-items-center gap-3">
                            <span className="price-tag">${s.price}</span>
                            {serviceId === s.id && <FiCheck color="var(--amber-dark)" />}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* STEP 2  date & time */}
              {step === 2 && (
                <>
                  <h2 className="h4 mb-3">2 · Pick a date &amp; time</h2>
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <Button
                      size="sm" variant="light" className="border"
                      onClick={() => changeMonth(-1)} disabled={atMonthStart}
                      aria-label="Previous month"
                    >
                      <FiChevronLeft />
                    </Button>
                    <strong>{MONTHS[viewMonth]} {viewYear}</strong>
                    <Button
                      size="sm" variant="light" className="border"
                      onClick={() => changeMonth(1)} aria-label="Next month"
                    >
                      <FiChevronRight />
                    </Button>
                  </div>

                  <div className="cal-grid mb-1">
                    {WEEKDAYS.map((w) => <div key={w} className="cal-head">{w}</div>)}
                  </div>
                  <div className="cal-grid">
                    {cells.map((d, i) => {
                      if (!d) return <div key={i} className="cal-day empty" />
                      const disabled = dayDisabled(d)
                      const selected = isSameDay(d, selectedDate)
                      return (
                        <div
                          key={i}
                          className={'cal-day' + (disabled ? ' disabled' : '') + (selected ? ' selected' : '')}
                          onClick={() => { if (!disabled) { setSelectedDate(d); setSelectedTime(null) } }}
                          role="button"
                          aria-disabled={disabled}
                          aria-pressed={selected}
                        >
                          {d.getDate()}
                        </div>
                      )
                    })}
                  </div>
                  <p className="small text-muted-2 mt-2 mb-0">Closed Mondays. Past dates are unavailable.</p>

                  {selectedDate && (
                    <>
                      <hr className="my-3" />
                      <div className="fw-semibold mb-2">
                        Available times  {dateLabel}
                      </div>
                      <Row className="g-2">
                        {timeSlots.map((t) => (
                          <Col xs={6} sm={4} key={t.time}>
                            <button
                              type="button"
                              className={'slot' + (selectedTime === t.time ? ' selected' : '')}
                              disabled={!t.available}
                              onClick={() => setSelectedTime(t.time)}
                            >
                              {t.time}
                            </button>
                          </Col>
                        ))}
                      </Row>
                    </>
                  )}
                </>
              )}

              {/* STEP 3 
               details */}
              {step === 3 && (
                <>
                  <h2 className="h4 mb-3">3 · Your details</h2>
                  <Form noValidate>
                    <Form.Group className="mb-3" controlId="bk-name">
                      <Form.Label>Full name</Form.Label>
                      <Form.Control
                        value={form.name}
                        isInvalid={!!errors.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Émilie Tremblay"
                      />
                      <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                    </Form.Group>

                    <Row className="g-3">
                      <Col sm={6}>
                        <Form.Group controlId="bk-email">
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            type="email"
                            value={form.email}
                            isInvalid={!!errors.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@email.com"
                          />
                          <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col sm={6}>
                        <Form.Group controlId="bk-phone">
                          <Form.Label>Phone</Form.Label>
                          <Form.Control
                            type="tel"
                            value={form.phone}
                            isInvalid={!!errors.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="(613) 555-0123"
                          />
                          <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mt-3" controlId="bk-notes">
                      <Form.Label>Notes <span className="text-muted-2">(optional)</span></Form.Label>
                      <Form.Control
                        as="textarea" rows={2}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Anything your stylist should know?"
                      />
                    </Form.Group>
                  </Form>
                </>
              )}

              {/* Wizard controls */}
              <div className="d-flex justify-content-between mt-4">
                <Button
                  variant="link" className="text-muted-2 text-decoration-none px-0"
                  onClick={() => (step === 1 ? navigate('home') : setStep(step - 1))}
                >
                  <FiChevronLeft /> {step === 1 ? 'Cancel' : 'Back'}
                </Button>

                {step < 3 && (
                  <Button
                    className="btn-brand px-4"
                    disabled={(step === 1 && !canNext1) || (step === 2 && !canNext2)}
                    onClick={() => setStep(step + 1)}
                  >
                    Continue <FiChevronRight />
                  </Button>
                )}
                {step === 3 && (
                  <Button className="btn-accent px-4" onClick={submit}>
                    <FiCheck className="me-1" /> Confirm booking
                  </Button>
                )}
              </div>
            </Card>
          </Col>

          {/* Summary panel */}
          <Col lg={4}>
            <Card className="card-soft p-4" style={{ position: 'sticky', top: '90px' }}>
              <p className="eyebrow mb-2">Your appointment</p>
              <h3 className="h5 mb-3">Summary</h3>

              <SummaryRow label="Service" value={service ? service.name : '—'} />
              <SummaryRow label="Price" value={service ? `$${service.price}` : '—'} />
              <SummaryRow label="Duration" value={service ? formatDuration(service.duration) : '—'} />
              <SummaryRow label="Date" value={dateLabel || '—'} />
              <SummaryRow label="Time" value={selectedTime || '—'} last />

              <div className="d-flex align-items-center gap-2 mt-3 text-muted-2 small">
                <FiCalendar /> {business.name}
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

/* Small helpers ------------------------------------------------------- */
function Stepper({ step }) {
  const labels = ['Service', 'Date & time', 'Your details']
  return (
    <div className="stepper">
      {labels.map((label, i) => {
        const n = i + 1
        const state = step === n ? 'active' : step > n ? 'done' : ''
        return (
          <div key={label} className="d-flex align-items-center">
            <div className="text-center">
              <div className={'step-dot mx-auto ' + state}>{step > n ? <FiCheck /> : n}</div>
              <div className="small mt-1 d-none d-sm-block text-muted-2">{label}</div>
            </div>
            {n < labels.length && <div className="step-line mx-2" />}
          </div>
        )
      })}
    </div>
  )
}

function SummaryRow({ label, value, last }) {
  return (
    <div className={'d-flex justify-content-between gap-3 py-2 ' + (last ? '' : 'border-bottom')}>
      <span className="text-muted-2">{label}</span>
      <span className="fw-semibold text-end">{value}</span>
    </div>
  )
}
