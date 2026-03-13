import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  // Функция для обработки клика по ссылкам
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // Здесь можно добавить логику, например открытие модального окна
    console.log('Footer link clicked');
  };

  return (
    <footer className="footer mt-auto py-4 bg-dark text-white">
      <Container>
        <Row className="align-items-center">
          {/* Левая колонка - логотип */}
          <Col xs={12} md={4} className="text-center text-md-start mb-3 mb-md-0">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start">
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
              <span className="fw-bold">OS Hub</span>
            </div>
          </Col>
          
          {/* Центральная колонка - копирайт */}
          <Col xs={12} md={4} className="text-center mb-3 mb-md-0">
            <p className="mb-0">
              <span className="d-block d-sm-inline">
                © {currentYear} {t('footer_text')}
              </span>
            </p>
          </Col>
          
          {/* Правая колонка - ссылки */}
          <Col xs={12} md={4} className="text-center text-md-end">
            <a 
              href="#" 
              className="text-white me-3 text-decoration-none footer-link"
              onClick={handleLinkClick}
              aria-label="Privacy policy"
            >
              Privacy
            </a>
            <a 
              href="#" 
              className="text-white me-3 text-decoration-none footer-link"
              onClick={handleLinkClick}
              aria-label="Terms of service"
            >
              Terms
            </a>
            <a 
              href="#" 
              className="text-white text-decoration-none footer-link"
              onClick={handleLinkClick}
              aria-label="Contact us"
            >
              Contact
            </a>
          </Col>
        </Row>
        
        {/* Разделитель */}
        <hr className="my-3 bg-secondary opacity-25" />
        
        {/* Нижняя строка с дополнительной информацией */}
        <Row>
          <Col xs={12} className="text-center">
            <small className="text-muted d-block d-sm-inline">
              <span className="me-3">🌐 {t('title')}</span>
              <span className="mx-2 d-none d-sm-inline">|</span>
              <span className="d-block d-sm-inline mt-2 mt-sm-0">v1.0.0</span>
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;