import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  onLanguageChange: (lang: string) => void;
  currentLanguage: string;
}

const Header: React.FC<HeaderProps> = ({ onLanguageChange, currentLanguage }) => {
  const { t } = useTranslation();

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' }
  ];

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand href="/">
          <img
            src="/icons/home-icon.svg"
            width="30"
            height="30"
            className="d-inline-block align-top me-2"
            alt="Home"
            onError={(e) => {
              // Fallback если иконка не загрузилась
              e.currentTarget.style.display = 'none';
            }}
          />
          <span className="ms-2">{t('title')}</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#windows">Windows</Nav.Link>
            <Nav.Link href="#macos">macOS</Nav.Link>
            <Nav.Link href="#linux">Linux</Nav.Link>
            <Nav.Link href="#android">Android</Nav.Link>
          </Nav>
          
          <div className="language-selector-header d-flex">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => onLanguageChange(lang.code)}
                className={`language-btn btn btn-sm ${
                  currentLanguage === lang.code 
                    ? 'btn-primary' 
                    : 'btn-outline-light'
                } me-1`}
                title={lang.name}
              >
                <span className="d-none d-md-inline">{lang.flag}</span>
                <span className="d-md-none">{lang.name}</span>
              </button>
            ))}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;