import { Navbar, Nav, Container, Button } from 'react-bootstrap'
import { PiScissors } from 'react-icons/pi'
import { business } from '../data'

const links = [
  { key: 'home', label: 'Home' },
  { key: 'services', label: 'Services' },
  { key: 'contact', label: 'Contact' },
]

export default function NavBar({ page, navigate }) {
  return (
    <Navbar expand="lg" sticky="top" className="py-3">
      <Container>
        <Navbar.Brand
          href="#"
          className="brand-mark"
          onClick={(e) => { e.preventDefault(); navigate('home') }}
        >
          <PiScissors className="brand-ico" aria-hidden="true" />
          {business.name}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            {links.map((l) => (
              <Nav.Link
                key={l.key}
                href="#"
                className={page === l.key ? 'active' : ''}
                aria-current={page === l.key ? 'page' : undefined}
                onClick={(e) => { e.preventDefault(); navigate(l.key) }}
              >
                {l.label}
              </Nav.Link>
            ))}
            <Button className="btn-accent ms-lg-2 mt-2 mt-lg-0" onClick={() => navigate('booking')}>
              Book now
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
