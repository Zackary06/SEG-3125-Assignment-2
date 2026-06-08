import { useState } from 'react'
import { Container, Row, Col, Button, Badge } from 'react-bootstrap'
import { FiClock } from 'react-icons/fi'
import { services, categories, formatDuration } from '../data'

export default function Services({ navigate }) {
  const [filter, setFilter] = useState('All')
  const filters = ['All', ...categories]
  const shown = filter === 'All' ? services : services.filter((s) => s.category === filter)

  return (
    <section className="section">
      <Container>
        <div className="text-center mb-4">
          <p className="eyebrow">Services &amp; pricing</p>
          <h1 className="mb-2">Our menu</h1>
          <div className="divider-accent mx-auto" />
          <p className="text-muted-2 mt-3 mb-0">
            Transparent prices and durations. Tap “Book” on any service to reserve a time.
          </p>
        </div>

        {/* Category filter */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
          {filters.map((f) => (
            <Button
              key={f}
              size="sm"
              className={f === filter ? 'btn-brand px-3' : 'btn-outline-brand px-3'}
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
        </div>

        {/* Service list */}
        <Row className="g-3 justify-content-center">
          {shown.map((s) => (
            <Col lg={8} key={s.id}>
              <div className="card card-soft p-3 p-md-4">
                <Row className="align-items-center g-3">
                  <Col xs={12} md>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <h3 className="h5 mb-0">{s.name}</h3>
                      <Badge bg="light" text="dark" className="border">{s.category}</Badge>
                    </div>
                    <p className="text-muted-2 mb-2">{s.desc}</p>
                    <span className="small text-muted-2">
                      <FiClock className="me-1" />{formatDuration(s.duration)}
                    </span>
                  </Col>
                  <Col xs={12} md="auto" className="text-md-end">
                    <div className="price-tag h4 mb-2">${s.price}</div>
                    <Button className="btn-accent px-3" onClick={() => navigate('booking', s.id)}>
                      Book
                    </Button>
                  </Col>
                </Row>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}
