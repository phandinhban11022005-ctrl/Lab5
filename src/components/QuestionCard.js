import React from 'react';
import { Card } from 'react-bootstrap';

function QuestionCard({ question, options, selectedAnswer, onSelect }) {
  return (
    <Card className="p-3 mb-3">
      <Card.Body>
        <Card.Title>{question}</Card.Title>
        <div>
          {options.map((option, index) => (
            <div
              key={index}
              className={`quiz-option ${selectedAnswer === index ? 'selected' : ''}`}
              onClick={() => onSelect(index)}
            >
              {option}
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
}

export default QuestionCard;
