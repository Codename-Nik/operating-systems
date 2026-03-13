import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

interface OSProps {
  title: string;
  description: string;
  imagePath: string;
}

const OperatingSystemCard: React.FC<OSProps> = ({ title, description, imagePath }) => {
  const { t } = useTranslation();

  return (
    <Card className="os-card h-100">
      <Card.Img variant="top" src={imagePath} alt={title} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Button variant="primary">{t('learn_more')}</Button>
      </Card.Body>
    </Card>
  );
};

export default OperatingSystemCard;