import React from "react";
import { Card } from "react-bootstrap";

const Player = ({
  name,
  team,
  nationality,
  jerseyNumber,
  position,
  age,
  image,
}) => {
  const cardStyle = {
    width: "18rem",
    margin: "20px",
    boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
    borderRadius: "15px",
  };

  return (
    <Card style={cardStyle}>
      <Card.Img
        variant="top"
        src={image}
        style={{ borderTopLeftRadius: "15px", borderTopRightRadius: "15px" }}
      />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Position:</strong> {position} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;
