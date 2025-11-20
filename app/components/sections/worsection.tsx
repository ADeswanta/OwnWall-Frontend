"use client"

import React from "react";
import { Card, Button, Container, Row, Col } from "react-bootstrap";

export default function WorSection() {
  return <>
    <Container className="py-5">
      <Row className="mb-3">
        <Col md={12} className="text-center">
          <h2>What We Work</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </Col>
      </Row>
      <Row>
        <Col lg className="mb-3">
          <Card className="h-100">
            <Card.Img variant="top" src="images/image-1.jpg" height={320} className="object-fit-cover"/>
            <Card.Body>
              <Card.Title>
                Rice with wild boar lived and cutter cheese from texas
              </Card.Title>
              <Card.Text>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore obcaecati at neque cumque quasi tenetur. Eum commodi quaerat sequi dolorem tempore provident explicabo incidunt beatae animi, eos voluptates expedita dolor.
              </Card.Text>
              <Button variant="primary">Read More</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col lg className="mb-3">
          <Card className="h-100">
            <Card.Img variant="top" src="images/image-2.jpg" height={320} className="object-fit-cover"/>
            <Card.Body>
              <Card.Title>
                Super Documentary: AI will not replace you
              </Card.Title>
              <Card.Text>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore obcaecati at neque cumque quasi tenetur. Eum commodi quaerat sequi dolorem tempore provident explicabo incidunt beatae animi, eos voluptates expedita dolor.
              </Card.Text>
              <Button variant="primary">Read More</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col lg className="mb-3">
          <Card className="h-100">
            <Card.Img variant="top" src="images/image-3.jpg" height={320} className="object-fit-cover"/>
            <Card.Body>
              <Card.Title>
                Super Duper Animal Facts
              </Card.Title>
              <Card.Text>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore obcaecati at neque cumque quasi tenetur. Eum commodi quaerat sequi dolorem tempore provident explicabo incidunt beatae animi, eos voluptates expedita dolor.
              </Card.Text>
              <Button variant="primary">Read More</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  </>
}