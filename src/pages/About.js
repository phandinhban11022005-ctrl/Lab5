import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function About() {
  return (
    <Container>
      <Row className="mb-5">
        <Col>
          <h1 className="mb-4">About This Application</h1>
          <p className="lead">
            Welcome to our Lab 5 React Router demonstration application. This project showcases
            the powerful routing capabilities of React Router v6.
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={6} className="mb-4">
          <h3>🎯 Purpose</h3>
          <p>
            This application is built as part of a lab assignment to demonstrate:
          </p>
          <ul>
            <li>React Router for client-side routing</li>
            <li>Navigation between multiple pages</li>
            <li>React Bootstrap for responsive UI design</li>
            <li>Component-based architecture</li>
            <li>State management in React components</li>
          </ul>
        </Col>
        <Col md={6} className="mb-4">
          <h3>📚 Features</h3>
          <ul>
            <li><strong>Home Page:</strong> Introduction with image carousel</li>
            <li><strong>News Page:</strong> Display of latest food and culinary news</li>
            <li><strong>Quiz Page:</strong> Interactive quiz with multiple choice questions</li>
            <li><strong>Contact Page:</strong> Contact form for user inquiries</li>
            <li><strong>About Page:</strong> Information about the application</li>
          </ul>
        </Col>
      </Row>

      <Row>
        <Col>
          <h3>🛠️ Technology Stack</h3>
          <ul>
            <li><strong>React 18:</strong> UI library</li>
            <li><strong>React Router v6:</strong> Routing solution</li>
            <li><strong>React Bootstrap 5:</strong> UI components</li>
            <li><strong>Bootstrap 5:</strong> CSS framework</li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default About;
