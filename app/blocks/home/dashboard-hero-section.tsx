import { Link } from 'react-router';
import { Play, FileText, CalendarCheck } from 'lucide-react';
import classnames from 'classnames';
import style from './dashboard-hero-section.module.css';

export interface DashboardHeroSectionProps {
  className?: string;
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

export function DashboardHeroSection({ className }: DashboardHeroSectionProps) {
  return (
    <section className={classnames(style.root, className)}>
      <div>
        <p className={style.greeting}>{getGreeting()}, Arjun 👋</p>
        <h1 className={style.title}>Welcome to PayMaster</h1>
        <p className={style.subtitle}>{today} &bull; TechCorp Solutions Pvt Ltd</p>
        <div className={style.actions}>
          <Link to="/company/payroll" className={classnames(style.btn, style.btnWhite)}>
            <Play size={14} /> Run Payroll
          </Link>
          <Link to="/company/payslips" className={classnames(style.btn, style.btnOutline)}>
            <FileText size={14} /> Generate Payslips
          </Link>
          <Link to="/company/attendance" className={classnames(style.btn, style.btnOutline)}>
            <CalendarCheck size={14} /> Mark Attendance
          </Link>
        </div>
      </div>
      <div className={style.statsRight}>
        <div className={style.statItem}>
          <div className={style.statValue}>142</div>
          <div className={style.statLabel}>Total Employees</div>
        </div>
        <div className={style.statItem}>
          <div className={style.statValue}>96%</div>
          <div className={style.statLabel}>Attendance Today</div>
        </div>
        <div className={style.statItem}>
          <div className={style.statValue}>₹24.6L</div>
          <div className={style.statLabel}>Monthly Payroll</div>
        </div>
      </div>
    </section>
  );
}
