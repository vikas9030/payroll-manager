import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { Menu, Bell, Settings, LogOut, User, ChevronDown, Zap, Building2, LayoutDashboard, Users, Briefcase, Clock, CalendarDays, Layers, Calculator, FileText, Banknote, CreditCard, Receipt, DollarSign, Contact, BarChart3, Shield, UserCog, Package } from 'lucide-react';
import classnames from 'classnames';
import style from './main-navigation-header.module.css';
import { NAV_ITEMS, SUPER_ADMIN_NAV, EMPLOYEE_NAV, HR_MANAGER_NAV, ACCOUNTANT_NAV } from '~/data/mock-data';
import { useCurrentUser, useAuth } from '~/hooks/use-auth';
import type { UserRole } from '~/data/mock-data';

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard, Users, Building2, Briefcase, Clock, CalendarDays, Layers, Calculator, FileText, Banknote,
  CreditCard, Receipt, DollarSign, Contact, BarChart3, Bell, Shield, UserCog, Settings, Package,
};

export interface MainNavigationHeaderProps {
  className?: string;
}

function getNavForRole(role: UserRole) {
  if (role === 'super_admin') return SUPER_ADMIN_NAV;
  if (role === 'employee') return EMPLOYEE_NAV;
  if (role === 'hr_manager') return HR_MANAGER_NAV;
  if (role === 'accountant') return ACCOUNTANT_NAV;
  return NAV_ITEMS;
}

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function formatRole(role: string) {
  return role.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

function getSettingsPath(role: UserRole): string {
  if (role === 'super_admin') return '/super-admin/dashboard';
  if (role === 'employee') return '/employee/settings';
  if (role === 'hr_manager') return '/hr/dashboard';
  if (role === 'accountant') return '/accountant/dashboard';
  return '/company/settings';
}

function getNotificationsPath(role: UserRole): string {
  if (role === 'employee') return '/employee/notices';
  return '/company/notifications';
}

export function MainNavigationHeader({ className }: MainNavigationHeaderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const user = useCurrentUser();
  const { logout } = useAuth();
  const navItems = getNavForRole(user.role);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.classList.add('sidebar-open');
      document.body.classList.remove('sidebar-closed');
    } else {
      document.body.classList.add('sidebar-closed');
      document.body.classList.remove('sidebar-open');
    }
  }, [sidebarOpen]);

  useEffect(() => {
    if (isMobile) setSidebarOpen(false);
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const isLoginPage = ['/login', '/signup', '/forgot-password'].some(p => location.pathname.startsWith(p));

  const handleSignOut = () => {
    setDropdownOpen(false);
    logout();
    navigate('/login');
  };

  const settingsPath = getSettingsPath(user.role);
  const notificationsPath = getNotificationsPath(user.role);

  return (
    <>
      <nav className={classnames(style.root, className)}>
        {!isLoginPage && (
          <button className={style.menuToggle} onClick={() => setSidebarOpen(p => !p)} aria-label="Toggle sidebar">
            <Menu size={20} />
          </button>
        )}
        <Link to="/" className={style.logo}>
          <div className={style.logoIcon}><Zap size={18} color="white" /></div>
          <span className={style.logoText}>Pay<span>Master</span></span>
        </Link>
        {!isLoginPage && (
          <div className={style.companyBadge}>
            <Building2 size={12} />
            <span className={style.companyName}>{user.company}</span>
          </div>
        )}
        <div className={style.spacer} />
        {!isLoginPage && (
          <div className={style.headerActions}>
            <Link to={notificationsPath} className={style.iconBtn} aria-label="Notifications">
              <Bell size={18} />
              <span className={style.notificationBadge} />
            </Link>
            <Link to={settingsPath} className={style.iconBtn} aria-label="Settings">
              <Settings size={18} />
            </Link>
            <div className={style.dropdownWrapper} ref={dropdownRef}>
              <button className={style.avatarBtn} onClick={() => setDropdownOpen(p => !p)}>
                <div className={style.avatar}>{getInitials(user.name)}</div>
                <div className={style.avatarInfo}>
                  <div className={style.avatarName}>{user.name}</div>
                  <div className={style.avatarRole}>{formatRole(user.role)}</div>
                </div>
                <ChevronDown size={14} color="var(--color-text-muted)" />
              </button>
              {dropdownOpen && (
                <div className={style.dropdown}>
                  <div className={style.dropdownHeader}>
                    <div className={style.dropdownHeaderName}>{user.name}</div>
                    <div className={style.dropdownHeaderEmail}>{user.email}</div>
                  </div>
                  <Link to="/profile" className={style.dropdownItem} onClick={() => setDropdownOpen(false)}>
                    <User size={15} /> My Profile
                  </Link>
                  <Link to={settingsPath} className={style.dropdownItem} onClick={() => setDropdownOpen(false)}>
                    <Settings size={15} /> Settings
                  </Link>
                  <hr className={style.dropdownDivider} />
                  <button className={classnames(style.dropdownItem, style.dropdownItemDanger)} onClick={handleSignOut}>
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
      {!isLoginPage && (
        <>
          {isMobile && sidebarOpen && (
            <div className={style.sidebarOverlay} onClick={() => setSidebarOpen(false)} />
          )}
          <aside className={classnames(style.sidebar, !sidebarOpen && style.sidebarClosed)}>
            <nav className={style.sidebarNav}>
              {navItems.map(section => (
                <div key={section.section} className={style.sidebarSection}>
                  <div className={style.sidebarSectionTitle}>{section.section}</div>
                  {section.items.map(item => {
                    const Icon = ICON_MAP[item.icon] || LayoutDashboard;
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                          classnames(style.sidebarItem, isActive && style.sidebarItemActive)
                        }
                      >
                        <Icon size={16} />
                        {item.label}
                      </NavLink>
                    );
                  })}
                </div>
              ))}
            </nav>
          </aside>
        </>
      )}
    </>
  );
}
