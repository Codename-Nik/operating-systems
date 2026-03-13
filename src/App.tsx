import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Footer from './components/Footer';
import OperatingSystemCard from './components/OperatingSystemCard';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/main.scss';

function App() {
  const { t, i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language);

  useEffect(() => {
    setCurrentLanguage(i18n.language);
  }, [i18n.language]);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('preferred-language', lng);
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage && savedLanguage !== i18n.language) {
      i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  const operatingSystems = [
    {
      id: 'windows',
      title: t('windows'),
      description: t('windows_desc'),
      imagePath: '/images/windows-logo.png',
      features: ['Gaming', 'Office', 'Enterprise'],
      color: '#0078D4'
    },
    {
      id: 'macos',
      title: t('macos'),
      description: t('macos_desc'),
      imagePath: '/images/macos-logo.png',
      features: ['Design', 'Development', 'Creativity'],
      color: '#000000'
    },
    {
      id: 'linux',
      title: t('linux'),
      description: t('linux_desc'),
      imagePath: '/images/linux-logo.png',
      features: ['Open Source', 'Server', 'Customization'],
      color: '#FCC624'
    },
    {
      id: 'android',
      title: t('android'),
      description: t('android_desc'),
      imagePath: '/images/android-logo.png',
      features: ['Mobile', 'Customization', 'Google'],
      color: '#3DDC84'
    }
  ];

  return (
    <div className="app d-flex flex-column min-vh-100">
      {/* Header компонент с переключателем языков */}
      <Header 
        onLanguageChange={changeLanguage}
        currentLanguage={currentLanguage}
      />
      
      {/* Основной контент */}
      <main className="flex-grow-1">
        <Container className="py-4">
          {/* Заголовок страницы */}
          <div className="text-center mb-5 animate__animated animate__fadeIn">
            <h1 className="display-4 fw-bold text-white mb-3">
              {t('title')}
            </h1>
            <p className="lead text-white-50">
              {t('subtitle')}
            </p>
          </div>

          {/* Сетка с карточками ОС */}
          <Row className="g-4">
            {operatingSystems.map((os) => (
              <Col 
                key={os.id} 
                xs={12} 
                sm={6} 
                lg={3}
                className="d-flex animate__animated animate__fadeInUp"
                style={{ animationDelay: `${operatingSystems.indexOf(os) * 0.1}s` }}
              >
                <OperatingSystemCard
                  title={os.title}
                  description={os.description}
                  imagePath={os.imagePath}
                />
              </Col>
            ))}
          </Row>

          {/* Дополнительная секция с преимуществами */}
          <Row className="mt-5">
            <Col xs={12}>
              <div className="features-section bg-dark bg-opacity-25 p-4 rounded-3 text-white">
                <h3 className="h4 text-center mb-4">
                  ✨ {t('subtitle')}
                </h3>
                <Row className="g-3">
                  {operatingSystems.map((os) => (
                    <Col key={os.id} xs={6} md={3}>
                      <div className="feature-item text-center p-2">
                        <div 
                          className="feature-dot mx-auto mb-2"
                          style={{ 
                            width: '10px', 
                            height: '10px', 
                            backgroundColor: os.color,
                            borderRadius: '50%'
                          }}
                        />
                        <h4 className="h6 mb-2">{os.title}</h4>
                        <ul className="list-unstyled small opacity-75">
                          {os.features.map((feature, idx) => (
                            <li key={idx}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
            </Col>
          </Row>
        </Container>
      </main>

      {/* Footer компонент */}
      <Footer />
    </div>
  );
}

export default App;