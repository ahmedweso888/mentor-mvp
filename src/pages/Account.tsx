import { useState } from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elementName: string]: any;
    }
  }
}

import {
  User,
  Bell,
  ShieldCheck,
  Info,
  LogOut,
  ChevronRight,
  RotateCcw,
  Save
} from 'lucide-react';

import { Card, Button, Field } from '../components/UI';
import type { DemoUser } from '../data/demo';

type AccountProps = {
  user: DemoUser;
  lang: string;
  logout: () => void;
  setting: string;
  setSetting: (v: string) => void;
  reset: () => void;
  toast: (v: string) => void;
};

export function Account({
  user,
  lang,
  logout,
  setting,
  setSetting,
  reset,
  toast
}: AccountProps) {
  const [notifications, setNotifications] = useState([
    true,
    true,
    false
  ]);

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const ar = lang === 'ar';

  const text = {
    account: ar ? 'حسابي' : 'My Account',
    intro: ar
      ? 'إدارة ملفك الشخصي وتفضيلاتك.'
      : 'Manage your profile and preferences.',

    accountSettings: ar ? 'إعدادات الحساب' : 'Account Settings',
    notifications: ar ? 'الإشعارات' : 'Notifications',
    privacy: ar ? 'الخصوصية والأمان' : 'Privacy & Security',
    about: ar ? 'عن MENTOR' : 'About MENTOR',

    editProfile: ar
      ? 'تعديل معلومات ملفك الشخصي.'
      : 'Edit your profile information.',

    manageNotifications: ar
      ? 'إدارة الإشعارات والتحديثات.'
      : 'Manage your updates.',

    privacyDescription: ar
      ? 'إعدادات الخصوصية الخاصة بالنسخة التجريبية.'
      : 'Your demo privacy controls.',

    aboutDescription: ar
      ? 'اكتشف. ابنِ. اصنع تأثيرك.'
      : 'Version 1.0 · Discover. Build. Influence.',

    logout: ar ? 'تسجيل الخروج' : 'Log Out',
    close: ar ? 'إغلاق' : 'Close',

    fullName: ar ? 'الاسم بالكامل' : 'Full name',
    email: ar ? 'البريد الإلكتروني' : 'Email',

    save: ar ? 'حفظ التغييرات' : 'Save changes',

    productUpdates: ar ? 'تحديثات المنتج' : 'Product updates',
    growthReminders: ar ? 'تذكيرات النمو' : 'Growth reminders',
    weeklySummary: ar
      ? 'ملخص الأداء الأسبوعي'
      : 'Weekly performance summary',

    reset: ar ? 'إعادة ضبط البيانات' : 'Reset Demo Data',

    privacyText: ar
      ? 'هذه نسخة تجريبية محلية. يتم حفظ ملفك الشخصي وتفضيلاتك والمحتوى المحفوظ في هذا المتصفح فقط.'
      : 'This is a local demonstration. Your profile, preferences, and saved content are stored in this browser only. No data is sent to a server.',

    aboutText: ar
      ? 'تساعد MENTOR صناع المحتوى على اكتشاف مجالهم وبناء هويتهم الرقمية وتنمية تأثيرهم.'
      : 'MENTOR helps creators discover their niche, build a meaningful digital identity, and grow their influence with intention.'
  };

  const options = [
    {
      name: 'Account Settings',
      label: text.accountSettings,
      icon: <User />,
      desc: text.editProfile
    },
    {
      name: 'Notifications',
      label: text.notifications,
      icon: <Bell />,
      desc: text.manageNotifications
    },
    {
      name: 'Privacy & Security',
      label: text.privacy,
      icon: <ShieldCheck />,
      desc: text.privacyDescription
    },
    {
      name: 'About MENTOR',
      label: text.about,
      icon: <Info />,
      desc: text.aboutDescription
    }
  ];

  return (
    <>
      <div className="page-intro">
        <span className="eyebrow">
          {ar ? 'مساحتك الشخصية' : 'YOUR SPACE'}
        </span>

        <h1>{text.account}</h1>

        <p>{text.intro}</p>
      </div>

      <div className="account-layout">

        <Card className="account-profile">
          <div className="account-avatar">
            {user.name[0]}
          </div>

          <h2>{user.name}</h2>

          <p>{user.email}</p>

          <span className="account-badge">
            {user.kind}
          </span>

          <div className="account-id">
            PROFILE ID

            <b>
              MENTOR-{user.id.toUpperCase()}-10293
            </b>
          </div>
        </Card>

        <div className="settings-list">

          {options.map(option => (
            <button
              className={`setting-row ${
                setting === option.name ? 'selected' : ''
              }`}
              key={option.name}
              onClick={() =>
                setSetting(
                  setting === option.name ? '' : option.name
                )
              }
            >
              <span className="setting-icon">
                {option.icon}
              </span>

              <span>
                <b>{option.label}</b>
                <small>{option.desc}</small>
              </span>

              <ChevronRight size={17} />
            </button>
          ))}

          <button
            className="setting-row danger"
            onClick={logout}
          >
            <span className="setting-icon">
              <LogOut />
            </span>

            <span>
              <b>{text.logout}</b>

              <small>
                {ar
                  ? 'إنهاء الجلسة الحالية.'
                  : 'End this demo session.'}
              </small>
            </span>

            <ChevronRight size={17} />
          </button>

        </div>
      </div>

      {setting && (
        <Card className="setting-detail">

          <div className="setting-detail-head">
            <h3>
              {
                options.find(x => x.name === setting)?.label
                || setting
              }
            </h3>

            <button onClick={() => setSetting('')}>
              {text.close}
            </button>
          </div>

          {setting === 'Account Settings' && (
            <>
              <Field
                label={text.fullName}
                value={name}
                onChange={setName}
              />

              <Field
                label={text.email}
                value={email}
                onChange={setEmail}
              />

              <Button
                onClick={() =>
                  toast(
                    ar
                      ? 'تم حفظ التغييرات'
                      : 'Profile changes saved for this demo'
                  )
                }
              >
                <Save size={15} />
                {text.save}
              </Button>
            </>
          )}

          {setting === 'Notifications' && (
            <>
              {[
                text.productUpdates,
                text.growthReminders,
                text.weeklySummary
              ].map((label, i) => (
                <label
                  className="toggle-row"
                  key={i}
                >
                  {label}

                  <input
                    type="checkbox"
                    checked={notifications[i]}
                    onChange={() =>
                      setNotifications(current =>
                        current.map((value, index) =>
                          index === i ? !value : value
                        )
                      )
                    }
                  />
                </label>
              ))}
            </>
          )}

          {setting === 'Privacy & Security' && (
            <div className="privacy-copy">
              <ShieldCheck />

              <p>{text.privacyText}</p>

              <Button
                variant="secondary"
                onClick={reset}
              >
                <RotateCcw size={15} />
                {text.reset}
              </Button>
            </div>
          )}

          {setting === 'About MENTOR' && (
            <p className="about-copy">
              {text.aboutText}
            </p>
          )}

        </Card>
      )}
    </>
  );
}