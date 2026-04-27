import React from 'react';
import { Navbar, Nav, Container, Card, Row, Col, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <React.Fragment>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="primary" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#home">React Bootstrap Demo</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container>
          {/* Heading */}
          <h1 className="text-center mb-5">Welcome to My First React App with Bootstrap</h1>

          {/* 3 Cards */}
          <Row className="g-4">
            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Img 
                  variant="top" 
                  src="https://picsum.photos/id/1015/300/200" 
                  alt="Card 1" 
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>Card One</Card.Title>
                  <Card.Text className="flex-grow-1">
                    This is the first card showcasing React and react-bootstrap integration.
                  </Card.Text>
                  <Button variant="primary" className="mt-auto">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Img 
                  variant="top" 
                  src="https://picsum.photos/id/102/300/200" 
                  alt="Card 2" 
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text className="flex-grow-1">
                    The second card demonstrates layout with React fragments and Bootstrap.
                  </Card.Text>
                  <Button variant="success" className="mt-auto">Explore</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Img 
                  variant="top" 
                  src="https://picsum.photos/id/106/300/200" 
                  alt="Card 3" 
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text className="flex-grow-1">
                    Our third card highlights the power of React + Bootstrap.
                  </Card.Text>
                  <Button variant="info" className="mt-auto">Get Started</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <div className="text-center mt-5">
            <p className="text-muted">Built with React, react-bootstrap, and ❤️</p>
          </div>
        </Container>
      </div>
    </React.Fragment>
  );
}

export default App;