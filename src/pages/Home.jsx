import { Container, Row, Col, Button, Card } from 'react-bootstrap'
import { FiScissors, FiClock, FiMapPin, FiCalendar } from 'react-icons/fi'
import { LuPalette, LuSparkles } from 'react-icons/lu'
import { business } from '../data'

const highlights = [
  { icon: <FiScissors />, title: 'Precision cuts', text: 'Cuts and styles for everyone, from quick trims to full restyles.' },
  { icon: <LuPalette />, title: 'Dimensional colour', text: 'Balayage, highlights and full colour by our colour specialists.' },
  { icon: <LuSparkles />, title: 'Treatments', text: 'Smoothing, deep conditioning and scalp care to keep hair healthy.' },
]

export default function Home({ navigate }) {
  return (
    <>
      {/* Hero */}
      <section className="hero section">
        <Container>
          <Row className="align-items-center gy-4">
            <Col lg={7}>
              <p className="eyebrow mb-2">Ottawa · By appointment</p>
              <h1 className="mb-3">{business.name}</h1>
              <p className="lead text-muted-2 mb-4" style={{ maxWidth: '34rem' }}>
                {business.tagline}
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Button size="lg" className="btn-accent px-4" onClick={() => navigate('booking')}>
                  <FiCalendar className="me-2" /> Book an appointment
                </Button>
                <Button size="lg" className="btn-outline-brand px-4" onClick={() => navigate('services')}>
                  View services &amp; prices
                </Button>
              </div>
              <p className="small text-muted-2 mt-3 mb-0">
                {business.type}
              </p>
            </Col>
            <Col lg={5}>
              <Card className="card-soft p-4">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <span className="icon-badge"><FiClock /></span>
                  <div>
                    <div className="fw-semibold">Open Tue–Sun</div>
                    <div className="small text-muted-2">Evenings Tue–Fri until 7 PM</div>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <span className="icon-badge"><FiMapPin /></span>
                  <div>
                    <div className="fw-semibold">{business.address.split(',')[0]}</div>
                    <div className="small text-muted-2">ByWard Market, Ottawa</div>
                  </div>
                </div>
                <hr className="my-3" />
                <p className="small text-muted-2 mb-0">
                  Walk-ins welcome when a stylist is free  booking online guarantees your spot.
                </p>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* What we do */}
      <section className="section-tight bg-soft">
        <Container>
          <div className="text-center mb-4">
            <p className="eyebrow">What we do</p>
            <h2 className="mb-2">Looked after, head to toe</h2>
            <div className="divider-accent mx-auto" />
          </div>
          <Row className="g-4">
            {highlights.map((h) => (
              <Col md={4} key={h.title}>
                <Card className="card-soft h-100 p-4 text-center">
                  <div className="icon-badge mx-auto mb-3">{h.icon}</div>
                  <h4 className="h5">{h.title}</h4>
                  <p className="text-muted-2 mb-0">{h.text}</p>
                </Card>
              </Col>
            ))}
          </Row>
          <div className="text-center mt-4">
            <Button className="btn-brand px-4" onClick={() => navigate('services')}>
              See the full menu
            </Button>
          </div>
        </Container>
      </section>

      {/* Booking CTA strip */}
      <section className="section">
        <Container>
          <Card className="card-soft p-4 p-md-5 text-center">
            <p className="eyebrow">Ready when you are</p>
            <h2 className="mb-3">Book in under a minute</h2>
            <p className="text-muted-2 mb-4 mx-auto" style={{ maxWidth: '36rem' }}>
              Choose your service, pick a date and time that suits you, and you’re set.
              No account, no phone call.
            </p>
            <div>
              <Button size="lg" className="btn-accent px-4" onClick={() => navigate('booking')}>
                <FiCalendar className="me-2" /> Start booking
              </Button>
            </div>
          </Card>
        </Container>
      </section>
    </>
  )
}
