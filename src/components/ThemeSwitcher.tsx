import React from 'react';
import { ButtonGroup, Button, Dropdown } from 'react-bootstrap';
import { useTheme } from '../context/ThemeContext';
import { useTranslation } from 'react-i18next';
import type { ThemeMode } from '../context/ThemeContext';

const ThemeSwitcher: React.FC = () => {
  const { themeMode, setThemeMode } = useTheme();
  const { t } = useTranslation();

  const getThemeIcon = () => {
    switch (themeMode) {
      case 'light':
        return '☀️';
      case 'dark':
        return '🌙';
      default:
        return '💻';
    }
  };

  const getThemeLabel = () => {
    switch (themeMode) {
      case 'light':
        return t('light_theme') || 'Light';
      case 'dark':
        return t('dark_theme') || 'Dark';
      default:
        return t('system_theme') || 'System';
    }
  };

  return (
    <Dropdown as={ButtonGroup} className="theme-switcher">
      <Button 
        variant="outline-light" 
        className="d-flex align-items-center gap-2"
        onClick={() => {
          const modes: ThemeMode[] = ['light', 'dark', 'system'];
          const currentIndex = modes.indexOf(themeMode);
          const nextMode = modes[(currentIndex + 1) % modes.length];
          setThemeMode(nextMode);
        }}
      >
        <span>{getThemeIcon()}</span>
        <span className="d-none d-md-inline">{getThemeLabel()}</span>
      </Button>
      
      <Dropdown.Toggle split variant="outline-light" />
      
      <Dropdown.Menu align="end">
        <Dropdown.Item 
          active={themeMode === 'light'}
          onClick={() => setThemeMode('light')}
        >
          <span className="me-2">☀️</span> {t('light_theme') || 'Light'}
        </Dropdown.Item>
        <Dropdown.Item 
          active={themeMode === 'dark'}
          onClick={() => setThemeMode('dark')}
        >
          <span className="me-2">🌙</span> {t('dark_theme') || 'Dark'}
        </Dropdown.Item>
        <Dropdown.Item 
          active={themeMode === 'system'}
          onClick={() => setThemeMode('system')}
        >
          <span className="me-2">💻</span> {t('system_theme') || 'System'}
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default ThemeSwitcher;