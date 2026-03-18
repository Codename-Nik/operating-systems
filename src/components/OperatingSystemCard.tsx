import React, { useState, MouseEvent } from 'react';
import { Card, Button, Modal, Row, Col, Badge } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

interface OSProps {
  id?: string;
  title: string;
  description: string;
  imagePath: string;
  features?: string[];
  longDescription?: string;
  history?: string;
  version?: string;
  color?: string;
}

const OperatingSystemCard: React.FC<OSProps> = ({ 
  title, 
  description, 
  imagePath,
  id = title.toLowerCase().replace(/\s+/g, '-'),
  features = ['Feature 1', 'Feature 2', 'Feature 3'],
  longDescription = '',
  history = '',
  version = 'Latest',
  color = '#007bff'
}) => {
  const { t } = useTranslation();
  const [showModal, setShowModal] = useState<boolean>(false);

  const handleClose = (): void => setShowModal(false);
  const handleShow = (): void => setShowModal(true);

  const handleButtonClick = (e: MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation(); 
    handleShow();
  };

  const handleModalClick = (e: MouseEvent<HTMLDivElement>): void => {
    e.stopPropagation();
  };

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>): void => {
    e.stopPropagation();
    console.log(`Searching for ${title}`);
  };

  const getContrastColor = (bgColor: string): string => {
    const r = parseInt(bgColor.slice(1, 3), 16);
    const g = parseInt(bgColor.slice(3, 5), 16);
    const b = parseInt(bgColor.slice(5, 7), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? '#000000' : '#ffffff';
  };

  const textColor = getContrastColor(color);

  return (
    <>
      <Card 
        className="os-card h-100" 
        style={{ 
          borderColor: color,
          cursor: 'pointer'
        }}
        onClick={handleShow}
      >
        <div 
          className="card-img-wrapper" 
          style={{ 
            backgroundColor: `${color}20`,
            height: '200px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <Card.Img 
            variant="top" 
            src={imagePath} 
            alt={title} 
            style={{ 
              maxHeight: '150px', 
              width: 'auto',
              objectFit: 'contain'
            }} 
          />
        </div>
        <Card.Body>
          <Card.Title style={{ color: color }}>{title}</Card.Title>
          <Card.Text>{description}</Card.Text>
          <Button 
            variant="primary" 
            onClick={handleButtonClick}
            style={{ 
              backgroundColor: color, 
              borderColor: color,
              color: textColor
            }}
            className="w-100"
          >
            {t('learn_more')}
          </Button>
        </Card.Body>
      </Card>

      <Modal 
        show={showModal} 
        onHide={handleClose} 
        size="lg" 
        centered
        className="os-modal"
        onClick={handleModalClick}
      >
        <Modal.Header 
          closeButton 
          style={{ 
            backgroundColor: color, 
            color: textColor,
            borderBottom: 'none'
          }}
        >
          <Modal.Title className="d-flex align-items-center">
            <img 
              src={imagePath} 
              alt={title} 
              style={{ 
                width: '40px', 
                height: '40px', 
                marginRight: '15px',
                backgroundColor: 'white',
                padding: '5px',
                borderRadius: '8px'
              }} 
            />
            <span>{title} - {t('learn_more')}</span>
          </Modal.Title>
        </Modal.Header>
        
        <Modal.Body>
          <div className="text-center mb-4">
            <img 
              src={imagePath} 
              alt={title} 
              style={{ 
                maxWidth: '200px', 
                maxHeight: '200px',
                backgroundColor: `${color}10`,
                padding: '20px',
                borderRadius: '20px'
              }}
              className="img-fluid"
            />
          </div>
          
          <div className="mb-4">
            <h5 className="section-title">{t('description') || 'Description'}</h5>
            <p className="lead">{description}</p>
            {longDescription && <p>{longDescription}</p>}
          </div>
          
          {features && features.length > 0 && (
            <div className="mb-4">
              <h5 className="section-title">{t('key_features') || 'Key Features'}</h5>
              <div className="features-grid">
                {features.map((feature, index) => (
                  <Badge 
                    key={index} 
                    bg="light" 
                    text="dark"
                    className="feature-badge me-2 mb-2 p-2"
                    style={{ borderLeft: `4px solid ${color}` }}
                  >
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          
          {history && (
            <div className="mb-4">
              <h5 className="section-title">{t('history') || 'History'}</h5>
              <p>{history}</p>
            </div>
          )}
          
          <div className="additional-info mt-4 p-3 bg-light rounded">
            <Row>
              <Col xs={6}>
                <small className="text-muted d-block">{t('version') || 'Version'}</small>
                <strong>{version}</strong>
              </Col>
              <Col xs={6}>
                <small className="text-muted d-block">{t('category') || 'Category'}</small>
                <strong>{id === 'android' ? (t('mobile') || 'Mobile') : (t('desktop') || 'Desktop')}</strong>
              </Col>
            </Row>
          </div>
        </Modal.Body>
        
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            {t('close') || 'Close'}
          </Button>
          
          <a
            href={`https://www.ya.ru/search?q=${title}+operating+system`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{ 
              backgroundColor: color, 
              borderColor: color,
              color: textColor,
              display: 'inline-block',
              padding: '0.375rem 0.75rem',
              borderRadius: '0.375rem',
              textDecoration: 'none',
              marginLeft: '0.5rem'
            }}
            onClick={handleLinkClick}
          >
            🔍 {t('search_online') || 'Search Online'}
          </a>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default OperatingSystemCard;