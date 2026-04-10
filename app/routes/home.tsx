import style from './home.module.css';
import { DashboardHeroSection } from '~/blocks/home/dashboard-hero-section';
import { KeyPerformanceIndicators } from '~/blocks/home/key-performance-indicators';
import { AnalyticsCharts } from '~/blocks/home/analytics-charts';
import { RecentActivityFeed } from '~/blocks/home/recent-activity-feed';
import { QuickActionButtons } from '~/blocks/home/quick-action-buttons';

export default function Home() {
  return (
    <div className={style.root}>
      <DashboardHeroSection />
      <KeyPerformanceIndicators />
      <AnalyticsCharts />
      <div className={style.bottomGrid}>
        <RecentActivityFeed />
        <QuickActionButtons />
      </div>
    </div>
  );
}
