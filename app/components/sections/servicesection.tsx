"use client"

import { Container, Row, Col, Image } from "react-bootstrap";

function ServiceSection() {
  return <>
    <Container className="my-5">
      <Row>
        <Col md className="mb-3 text-center py=3">
          <Image src="images/about-icon1.png" alt="Service 1" fluid width={200}></Image>
          <h3>Free without subscription</h3>
          <p>Description of this service</p>
        </Col>
        <Col md className="mb-3 text-center py=3">
          <Image src="images/about-icon2.png" alt="Service 2" fluid width={200}></Image>
          <h3>High quiality wallpapers</h3>
          <p>Description of this service</p>
        </Col>
        <Col md className="mb-3 text-center py=3">
          <Image src="images/about-icon3.png" alt="Service 3" fluid width={200}></Image>
          <h3>No limitations</h3>
          <p>Description of this service</p>
        </Col>
      </Row>
    </Container>
  </>
}

export default ServiceSection;