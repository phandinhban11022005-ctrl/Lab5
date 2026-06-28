import React, { useState } from 'react';
import { Container, Row, Col, Button, Alert } from 'react-bootstrap';
import QuestionCard from '../components/QuestionCard';

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const quizQuestions = [
    {
      id: 1,
      question: 'What is the most popular food in Italy?',
      options: ['Pizza', 'Sushi', 'Tacos', 'Curry'],
      correct: 0,
    },
    {
      id: 2,
      question: 'Which country is famous for sushi?',
      options: ['Thailand', 'Japan', 'Vietnam', 'China'],
      correct: 1,
    },
    {
      id: 3,
      question: 'What is the main ingredient in guacamole?',
      options: ['Tomato', 'Avocado', 'Lime', 'Cilantro'],
      correct: 1,
    },
    {
      id: 4,
      question: 'Which spice is known as the "Queen of Spices"?',
      options: ['Turmeric', 'Cumin', 'Cardamom', 'Cinnamon'],
      correct: 2,
    },
    {
      id: 5,
      question: 'What is the traditional cheese used in Greek salad?',
      options: ['Mozzarella', 'Feta', 'Cheddar', 'Parmesan'],
      correct: 1,
    },
    {
      id: 6,
      question: 'Which country is the origin of pasta?',
      options: ['Spain', 'France', 'Italy', 'Greece'],
      correct: 2,
    },
    {
      id: 7,
      question: 'What is the main ingredient in hummus?',
      options: ['Chickpeas', 'Lentils', 'Beans', 'Peas'],
      correct: 0,
    },
    {
      id: 8,
      question: 'Which cooking method uses hot oil?',
      options: ['Boiling', 'Steaming', 'Frying', 'Grilling'],
      correct: 2,
    },
  ];

  const handleAnswerClick = (index) => {
    setSelectedAnswer(index);
  };

  const handleNext = () => {
    if (selectedAnswer === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizQuestions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedAnswer(null);
    } else {
      setShowScore(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
  };

  return (
    <Container>
      <h1 className="mb-4">Quiz</h1>

      {showScore ? (
        <Row className="justify-content-center">
          <Col md={6}>
            <Alert variant="success">
              <h3>Quiz Completed!</h3>
              <p className="mb-0">
                You scored <strong>{score}</strong> out of <strong>{quizQuestions.length}</strong>
              </p>
            </Alert>
            <div className="text-center">
              <Button variant="primary" onClick={handleRestart} className="mt-3">
                Restart Quiz
              </Button>
            </div>
          </Col>
        </Row>
      ) : (
        <Row className="justify-content-center">
          <Col md={8}>
            <div className="bg-light p-4 rounded">
              <h5 className="mb-3">
                Question {currentQuestion + 1}/{quizQuestions.length}
              </h5>
              <QuestionCard
                question={quizQuestions[currentQuestion].question}
                options={quizQuestions[currentQuestion].options}
                selectedAnswer={selectedAnswer}
                onSelect={handleAnswerClick}
              />

              <div className="mt-4">
                <Button
                  variant="primary"
                  onClick={handleNext}
                  disabled={selectedAnswer === null}
                  className="w-100"
                >
                  {currentQuestion === quizQuestions.length - 1 ? 'Finish' : 'Next Question'}
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default Quiz;
