import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import Layout from '../components/Layout';
import PageHero from '../components/PageHero';
import LoadingSpinner from '../components/LoadingSpinner';
import { useScan } from '../context/ScanContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../utils/getErrorMessage';
import { riskScoreClass } from '../utils/severityStyles';

const ReportPage = () => {
  const [searchParams] = useSearchParams();
  const scanIdFromQuery = searchParams.get('scanId');
  const { lastScanId, setScan } = useScan();
  const scanId = scanIdFromQuery || lastScanId;
  const toast = useToast();
  const [preview, setPreview] = useState(null);
  const [scanMeta, setScanMeta] = useState(null);
  const [pdfBlob, setPdfBlob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (scanId) {
      setScan(scanId);
    }
  }, [scanId, setScan]);

  useEffect(() => {
    const generateReport = async () => {
      if (!scanId) {
        setLoading(false);
        return;
      }

      try {
        const [dashboardRes, reportRes] = await Promise.all([
          api.get(`/api/dashboard/${scanId}`),
          api.post(`/api/reports/${scanId}`, {}, { responseType: 'blob' }),
        ]);
        const { data: scanRes } = await api.get(`/api/scan/${scanId}`);

        setPreview(dashboardRes.data);
        setScanMeta(scanRes.scan);
        setPdfBlob(reportRes.data);
      } catch (err) {
        const msg = getErrorMessage(err, 'Failed to generate report');
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    generateReport();
  }, [scanId, toast]);

  const downloadPdf = () => {
    if (!pdfBlob || !scanId) return;
    const url = window.URL.createObjectURL(new Blob([pdfBlob], { type: 'application/pdf' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `svras-report-${scanId}.pdf`;
    link.click();
    window.URL.revokeObjectURL(url);
    toast.success('Report downloaded successfully');
  };

  if (loading) {
    return (
      <Layout title="Vulnerability report" breadcrumb="Projects / Dashboard / Reports">
        <LoadingSpinner message="Generating PDF report..." />
      </Layout>
    );
  }

  if (!scanId) {
    return (
      <Layout title="Vulnerability report" breadcrumb="Projects / Dashboard / Reports">
        <div className="empty-state">
          <p>No scan selected. Run a scan first to generate a report.</p>
          <Link to="/projects" className="btn btn--primary">
            View Projects
          </Link>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Vulnerability report" breadcrumb="Projects / Dashboard / Reports">
        <div className="alert alert-error">{error}</div>
      </Layout>
    );
  }

  return (
    <Layout title="Vulnerability report" breadcrumb="Projects / Dashboard / Reports">
      <PageHero
        badge="Reporting"
        title="Vulnerability report"
        subtitle="Review scan summary below and download a professional PDF for stakeholders."
      >
        {scanMeta ? (
          <Link to={`/dashboard?projectId=${scanMeta.projectId}`} className="btn btn--secondary">
            Back to Dashboard
          </Link>
        ) : null}
      </PageHero>

      {preview && (
        <div className="card report-preview report-preview--narrow">
          <h2>{preview.projectName}</h2>
          <p className="report-detail">
            <strong>Generated:</strong> {new Date().toLocaleString()}
          </p>
          <p className="report-detail">
            <strong>Risk score:</strong>{' '}
            <span className={`${riskScoreClass(preview.riskScore)} report-preview__score`}>
              {preview.riskScore}
            </span>
          </p>
          <p className="report-detail">
            <strong>Total CVEs:</strong> {preview.totalCVEs}
          </p>
          <p className="report-detail">
            <strong>Breakdown:</strong> Critical ({preview.countBySeverity.critical}) · High ({preview.countBySeverity.high}) · Medium ({preview.countBySeverity.medium}) · Low ({preview.countBySeverity.low})
          </p>

          <button
            type="button"
            onClick={downloadPdf}
            disabled={!pdfBlob}
            className="btn btn--accent report-preview__action"
          >
            Download PDF
          </button>
        </div>
      )}
    </Layout>
  );
};

export default ReportPage;
