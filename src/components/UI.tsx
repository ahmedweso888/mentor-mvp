import React from 'react';
import circleAsset from '../assets/mentor-circle.png';
import arrowAsset from '../assets/mentor-arrow.png';

import {
  Bell,
  Menu,
  ChevronDown,
  ArrowRight,
  Home,
  Clapperboard,
  ChartNoAxesCombined,
  UserRound,
  Sun,
  Moon,
  Languages
} from 'lucide-react';

import type { DemoUser } from '../data/demo';

export function Logo({ large = false }: { large?: boolean }) {
  return (
    <span className={`mentor-logo ${large ? 'large' : ''}`}>
      <img className="logo-circle" src={circleAsset} alt="" />
      <img className="logo-arrow" src={arrowAsset} alt="" />
    </span>
  );
}

export function Button({
  children,
  onClick,
  full = false,
  variant = 'primary'
}: {
  children: React.ReactNode;
  onClick: () => void;
  full?: boolean;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <button
      className={`btn ${variant} ${full ? 'full' : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function Card({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
}

export function Field({
  label,
  hint,
  value,
  onChange,
  placeholder,
  multiline = false
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  return (
    <div className="field">
      <label>{label}</label>

      {hint && <small>{hint}</small>}

      {multiline ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}

export function Toast({ text }: { text: string }) {
  return (
    <div className={`toast ${text ? 'visible' : ''}`}>
      {text}
    </div>
  );
}

type TopbarProps = {
  title: string;
  user: DemoUser;
  lang: 'ar' | 'en';
  dark: boolean;
  onMenu: () => void;
  onNotify: () => void;
  onProfile: () => void;
  onToggleLanguage: () => void;
  onToggleTheme: (button: HTMLButtonElement) => void;
};

export function Topbar({
  title,
  user,
  lang,
  dark,
  onMenu,
  onNotify,
  onProfile,
  onToggleLanguage,
  onToggleTheme
}: TopbarProps) {
  const isArabic = lang === 'ar';

  return (
    <header className="topbar">

      <button
        className="menu-trigger"
        onClick={onMenu}
        aria-label="Open menu"
      >
        <Menu />
      </button>

      <div className="top-title">
        {title}
      </div>

      <div className="top-actions">

        <button
          className="top-control language-control"
          onClick={onToggleLanguage}
          title={isArabic ? 'Switch to English' : 'التبديل إلى العربية'}
          aria-label={isArabic ? 'Switch to English' : 'التبديل إلى العربية'}
        >
          <Languages size={18} />
          <span className="control-label">
            {isArabic ? 'EN' : 'عربي'}
          </span>
        </button>

        <button
          className="top-control theme-trigger"
          onClick={e => onToggleTheme(e.currentTarget)}
          title={
            isArabic
              ? dark ? 'الوضع الفاتح' : 'الوضع الليلي'
              : dark ? 'Light mode' : 'Dark mode'
          }
          aria-label={
            isArabic
              ? dark ? 'الوضع الفاتح' : 'الوضع الليلي'
              : dark ? 'Light mode' : 'Dark mode'
          }
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          className="icon-button notification"
          onClick={onNotify}
          aria-label="Notifications"
        >
          <Bell size={18} />
          <i />
        </button>

        <button
          className="user-trigger"
          onClick={onProfile}
        >
          <span className="avatar">
            {user.name[0]}
          </span>

          <span>
            <b>{user.name}</b>
            <small>{user.kind}</small>
          </span>

          <ChevronDown size={15} />
        </button>

      </div>
    </header>
  );
}

export function BottomNav({
  page,
  setPage,
  t
}: {
  page: string;
  setPage: (p: any) => void;
  t: any;
}) {
  return (
    <nav className="bottom-nav">
      {[
        { id: 'home', icon: <Home />, label: t.home },
        { id: 'studio', icon: <Clapperboard />, label: t.studio },
        {
          id: 'performance',
          icon: <ChartNoAxesCombined />,
          label: t.analytics
        },
        { id: 'account', icon: <UserRound />, label: t.profile }
      ].map(x => (
        <button
          key={x.id}
          className={page === x.id ? 'active' : ''}
          onClick={() => setPage(x.id)}
        >
          {x.icon}
          <span>{x.label}</span>
        </button>
      ))}
    </nav>
  );
}