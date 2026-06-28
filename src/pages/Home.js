import React from 'react';
import { Carousel, Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  const slides = [
    { id: 1, image: '/images/slide1.jpg', caption: 'Welcome to Quiz App' },
    { id: 2, image: '/images/slide2.jpg', caption: 'Test Your Knowledge' },
    { id: 3, image: '/images/slide3.jpg', caption: 'Challenge Yourself' },
  ];

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h1 className="mb-4">Welcome to Our Quiz Application</h1>
          <Carousel>
            {slides.map((slide) => (
              <Carousel.Item key={slide.id}>
                <img
                  className="d-block w-100"
                  src={slide.image}
                  alt={slide.caption}
                  style={{ height: '400px', objectFit: 'cover' }}
                />
                <Carousel.Caption>
                  <h3>{slide.caption}</h3>
                </Carousel.Caption>
              </Carousel.Item>
            ))}
          </Carousel>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col md={4} className="mb-4">
          <div className="p-4 bg-light rounded text-center">
            <h4>📰 Latest News</h4>
            <p>Stay updated with food and culinary news from around the world.</p>
            <Button as={Link} to="/news" variant="outline-primary">
              Read News
            </Button>
          </div>
        </Col>
        <Col md={4} className="mb-4">
          <div className="p-4 bg-light rounded text-center">
            <h4>🎯 Take Quiz</h4>
            <p>Test your knowledge about food and cooking with our interactive quiz.</p>
            <Button as={Link} to="/quizlist" variant="outline-primary">
              Start Quiz
            </Button>
          </div>
        </Col>
        <Col md={4} className="mb-4">
          <div className="p-4 bg-light rounded text-center">
            <h4>📧 Get in Touch</h4>
            <p>Have questions? Contact us using our contact form.</p>
            <Button as={Link} to="/contact" variant="outline-primary">
              Contact Us
            </Button>
          </div>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <h2>About This Application</h2>
          <p>
            This is a demonstration of React Router, a powerful routing library for React applications.
            Navigate through different pages using the menu above to explore the various features.
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
