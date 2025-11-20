"use client"
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="footer" className="pt-md-5 pd-md-5 bg-light py-3">
      <Container>
        <Row>
          {/* Quick Links */}
          <Col md>
            <h3>Quick links</h3>
            <ul className="list-unstyled">
              <li className="mb-2"><Link href="#">Home</Link></li>
              <li className="mb-2"><Link href="#">About Us</Link></li>
              <li className="mb-2"><Link href="#">Service</Link></li>
              <li className="mb-2"><Link href="#">Work</Link></li>
              <li className="mb-2"><Link href="#">Products</Link></li>
            </ul>
          </Col>
          {/* Products */}
          <Col md>
            <h3>Our Products</h3>
            <ul className="list-unstyled">
              <li className="mb-2"><Link href="#">Account</Link></li>
              <li className="mb-2"><Link href="#">Blog</Link></li>
              <li className="mb-2"><Link href="#">Contact</Link></li>
            </ul>
          </Col>
          {/* Terms */}
          <Col md>
            <h3>Terms</h3>
            <ul className="list-unstyled">
              <li className="mb-2"><Link href="#">Refund Policy</Link></li>
              <li className="mb-2"><Link href="#">Privacy Policy</Link></li>
              <li className="mb-2"><Link href="#">License</Link></li>
            </ul>
          </Col>
        </Row>
        {/* Search + Social Media */}
        <Row>
          <Col md={4}>
            <h3>Follow Us</h3>
            <ul className="list-unstyled d-flex gap-3">
              <li><Link href="#"><i className="bi bi-facebook fs-4"></i></Link></li>
              <li><Link href="#"><i className="bi bi-twitter fs-4"></i></Link></li>
              <li><Link href="#"><i className="bi bi-instagram fs-4"></i></Link></li>
              <li><Link href="#"><i className="bi bi-youtube fs-4"></i></Link></li>
              <li><Link href="#"><i className="bi bi-pinterest fs-4"></i></Link></li>
            </ul>
          </Col>
          <Col>
            <h3>Search Here</h3>
            <Form className="mb-3">
              <InputGroup>
                <Form.Control type="text" placeholder="Search Here"></Form.Control>
              </InputGroup>
            </Form>
          </Col>
        </Row>
        {/* Copyright */}
        <Row className="mt-3">
          <Col md={12} className="text-center">
            <hr />
            <p className="mb-0">All rights reserved by Advendra Deswanta</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}