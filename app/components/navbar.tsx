'use client';

import { use } from "react";
import {
  Button,
  Container,
  Form,
  Nav,
  Navbar,
  Row, Col,
  NavDropdown
} from 'react-bootstrap';

function navBar() {
  return (
    <Navbar expand="md" className="bg-primary sticky-top justify-content-center" data-bs-theme="dark">
      <Container className="py-2">
        <Navbar.Brand href="#">OwnWall</Navbar.Brand>
        <Navbar.Toggle/>
        <Navbar.Collapse className="justify-content-end">
          <Nav>
            <Nav.Item>
              <Nav.Link href="#home">Home</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href="#about">About Us</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href="#works">Works</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href="#services">Services</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link href="#contacts">Contact</Nav.Link>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default navBar;