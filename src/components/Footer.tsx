import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer mt-auto py-4 bg-dark text-white">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={4} className="text-center text-md-start mb-3 mb-md-0">
            <img
              src="/icons/info-icon.svg"
              alt="info"
              width="24"
              height="24"
              className="me-2"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span>OS Hub</span>
          </Col>
          
          <Col xs={12} md={4} className="text-center mb-3 mb-md-0">
            <p className="mb-0">
              {t('footer_text')} {currentYear}
            </p>
          </Col>
          
          <Col xs={12} md={4} className="text-center text-md-end">
            <a 
              href="#" 
              className="text-white me-3 text-decoration-none"
              onClick={(e) => e.preventDefault()}
            >
              Privacy
            </a>
            <a 
              href="#" 
              className="text-white me-3 text-decoration-none"
              onClick={(e) => e.preventDefault()}
            >
              Terms
            </a>
            <a 
              href="#" 
              className="text-white text-decoration-none"
              onClick={(e) => e.preventDefault()}
            >
              Contact
            </a>
          </Col>
        </Row>
        
        <hr className="my-3 bg-secondary" />
        
        <Row>
          <Col xs={12} className="text-center">
            <small className="text-muted">
              <span className="me-3">🌐 {t('title')}</span>
              <span className="me-3">|</span>
              <span>v1.0.0</span>
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;