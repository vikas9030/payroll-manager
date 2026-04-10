import style from './reports-analytics.module.css';
import { ReportTypeTabs } from '~/blocks/reports-analytics/report-type-tabs';
import { ReportFilters } from '~/blocks/reports-analytics/report-filters';
import { ReportDataTable } from '~/blocks/reports-analytics/report-data-table';
import { ReportCharts } from '~/blocks/reports-analytics/report-charts';
import { ExportButton } from '~/blocks/reports-analytics/export-button';

export default function ReportsAnalytics() {
  return (
    <div className={style.root}>
      <div className={style.pageHeader}>
        <div><h1 className={style.title}>Reports &amp; Analytics</h1></div>
        <ExportButton />
      </div>
      <ReportTypeTabs />
      <ReportFilters />
      <div className={style.grid2}>
        <ReportDataTable />
        <ReportCharts />
      </div>
    </div>
  );
}
