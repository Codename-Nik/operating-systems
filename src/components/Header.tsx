import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import ThemeSwitcher from './ThemeSwitcher';
import { languages } from '../i18n/i18n';

interface HeaderProps {
  onLanguageChange: (lang: string) => void;
  currentLanguage: string;
}

const Header: React.FC<HeaderProps> = ({ onLanguageChange, currentLanguage }) => {
  const { t } = useTranslation();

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
          
          <div className="d-flex gap-2 align-items-center">
            {/* Переключатель темы */}
            <ThemeSwitcher />
            
            {/* Переключатель языков */}
            <div className="language-selector-header d-flex">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => onLanguageChange(lang.code)}
                  className={`language-btn btn btn-sm ${
                    currentLanguage === lang.code 
                      ? 'btn-primary' 
                      : 'btn-outline-light'
                  }`}
                  title={lang.name}
                >
                  <span className="d-none d-md-inline">{lang.flag}</span>
                  <span className="d-md-none">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;