import React from 'react';
import { Navbar, Nav, Container, Card, Row, Col } from 'react-bootstrap';

export default function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" data-bs-theme="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">WELCOME TO GMC</Navbar.Brand>
            <Navbar.Toggle aria-controls="nav" />
            <Navbar.Collapse id="nav">
              <Nav className="me-auto">
                <Nav.Link href="#">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-4 text-center">
          <h1>Hello from GOMYCODE</h1>
          <p>Fast dev server, instant HMR, and Bootstrap styling.</p>
        </Container>

        {/* Cards */}
        <Container className="mt-5">
          <Row className="g-4">
            {[1, 2, 3].map((n) => (
              <Col md={4} key={n}>
                <Card>
                  <Card.Body>
                    <Card.Title></Card.Title>
                    <Card.Text>
                      This is card {n} with some example text.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
}

