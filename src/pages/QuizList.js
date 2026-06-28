import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function QuizList() {
  const quizzes = [
    {
      id: 1,
      title: 'Food Trivia Challenge',
      description: 'Test your knowledge about world cuisine and cooking techniques.',
    },
    {
      id: 2,
      title: 'Cooking Basics Quiz',
      description: 'Basic questions about ingredients, spices, and cooking methods.',
    },
  ];

  return (
    <Container>
      <h1 className="mb-4">Quiz List</h1>
      <Row>
        {quizzes.map((quiz) => (
          <Col md={6} key={quiz.id} className="mb-4">
            <Card className="h-100 p-3">
              <Card.Body>
                <Card.Title>{quiz.title}</Card.Title>
                <Card.Text>{quiz.description}</Card.Text>
                <Button as={Link} to="/quiz" variant="primary">
                  Start Quiz
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default QuizList;
