"use client"

import React from "react";
import { Container, Row, Col, Button, Image } from "react-bootstrap";

export default function AboutSection() {
  return (
    <Container className="my-5">
      <Row className="my-4">
        <Col md={6} className="align-self-center mb-3">
          <h1>About Us</h1>
          <h4>What We Do?</h4>
          <p>
            There any other source that provides the best wallpapers for you. Some of them
            are paid or have subscription fees to get highest quality wallpapers.
            We are different from them. Our mission is providing you the best and highest quality
            wallpapers without any subscriptions or fees.
          </p>
          <Button variant="info">Learn More about license</Button>
        </Col>
        <Col md={6}>
          <p>
            <Image
              src="/images/about.png"
              className="object-fit-cover"
              alt="About Us"
              height={500}
              width="100%"
              style={{
                borderRadius: 10,
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)"
              }}
            />
          </p>
        </Col>
      </Row>
    </Container>
  )
}