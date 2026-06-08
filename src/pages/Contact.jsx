import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import { business, hours, walkInPolicy } from '../data'

export default function Contact() {
  return (
    <section className="section">
      <Container>
        <div className="text-center mb-4">
          <p className="eyebrow">Visit us</p>
          <h1 className="mb-2">Contact &amp; hours</h1>
          <div className="divider-accent mx-auto" />
        </div>

        <Row className="g-4 justify-content-center">
          {/* Contact details */}
          <Col md={6} lg={5}>
            <Card className="card-soft h-100 p-4">
              <h2 className="h4 mb-3">Get in touch</h2>

              <div className="d-flex align-items-start gap-3 mb-3">
                <span className="icon-badge"><FiMapPin /></span>
                <div>
                  <div className="fw-semibold">Address</div>
                  <div className="text-muted-2">{business.address}</div>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3 mb-3">
                <span className="icon-badge"><FiPhone /></span>
                <div>
                  <div className="fw-semibold">Phone</div>
                  <a href={`tel:${business.phone}`}>{business.phone}</a>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3">
                <span className="icon-badge"><FiMail /></span>
                <div>
                  <div className="fw-semibold">Email</div>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </div>
              </div>
            </Card>
          </Col>

          {/* Hours */}
          <Col md={6} lg={5}>
            <Card className="card-soft h-100 p-4">
              <h2 className="h4 mb-3">Opening hours</h2>
              <table className="hours-table w-100">
                <tbody>
                  {hours.map((h) => (
                    <tr key={h.day}>
                      <td className="fw-semibold">{h.day}</td>
                      <td className="text-end text-muted-2">{h.open}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </Col>
        </Row>

        {/* Walk-in policy */}
        <Row className="justify-content-center mt-4">
          <Col lg={10}>
            <Card className="p-4" style={{ background: 'var(--sage)', border: 'none' }}>
              <Row className="align-items-center g-3">
                <Col>
                  <h3 className="h5 mb-1">Walk-in policy</h3>
                  <p className="mb-0 text-muted-2">{walkInPolicy}</p>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>

        {/* Simple, no-key map embed of the area (optional context) */}
        <Row className="justify-content-center mt-4">
          <Col lg={10}>
            <div className="ratio ratio-21x9 rounded overflow-hidden border">
              <iframe
                title="Map  ByWard Market, Ottawa"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-75.696%2C45.426%2C-75.688%2C45.430&layer=mapnik&marker=45.428%2C-75.692"
                style={{ border: 0 }}
                loading="lazy"
              />
            </div>
            <p className="small text-muted-2 text-center mt-2 mb-0">
              In the ByWard Market  street parking and the Mackenzie King bus stops are a short walk away.
            </p>
          </Col>
        </Row>

        <p className="text-center text-muted-2 small mt-5 mb-0">
          Designed by <strong>{business.designer}</strong> · SEG3125 Assignment 2
        </p>
      </Container>
    </section>
  )
}
