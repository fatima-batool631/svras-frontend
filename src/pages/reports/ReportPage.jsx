import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import Layout from '../../components/Layout';
import PageHero from '../../components/PageHero';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useScan } from '../../context/ScanContext';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage } from '../../utils/getErrorMessage';
import { riskScoreClass } from '../../utils/severityStyles';

const ReportPage = () => {
  const { scanId } = useParams();
  const { setScan } = useScan();
  const toast = useToast();
  const [preview, setPreview] = useState(null);
  const [pdfBlob, setPdfBlob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setScan(scanId);
  }, [scanId, setScan]);

  useEffect(() => {
    const generateReport = async () => {
      try {
        const [dashboardRes, reportRes] = await Promise.all([
          api.get(`/api/dashboard/${scanId}`),
          api.post(`/api/reports/${scanId}`, {}, { responseType: 'blob' }),
        ]);

        setPreview(dashboardRes.data);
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
    if (!pdfBlob) return;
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
      <Layout>
        <LoadingSpinner message="Generating PDF report..." />
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="alert alert-error">{error}</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHero
        badge="Reporting"
        title="Vulnerability report"
        subtitle="Review scan summary below and download a professional PDF for stakeholders."
      />

      {preview && (
        <div className="card report-preview" style={{ maxWidth: '36rem' }}>
          <h2>{preview.projectName}</h2>
          <p className="report-detail">
            <strong>Generated:</strong> {new Date().toLocaleString()}
          </p>
          <p className="report-detail">
            <strong>Risk score:</strong>{' '}
            <span className={riskScoreClass(preview.riskScore)} style={{ fontWeight: 700 }}>
              {preview.riskScore}
            </span>
          </p>
          <p className="report-detail">
            <strong>Total CVEs:</strong> {preview.totalCVEs}
          </p>
          <p className="report-detail">
            <strong>Breakdown:</strong> Critical ({preview.countBySeverity.critical}) · High (
            {preview.countBySeverity.high}) · Medium ({preview.countBySeverity.medium}) · Low (
            {preview.countBySeverity.low})
          </p>

          <button
            type="button"
            onClick={downloadPdf}
            disabled={!pdfBlob}
            className="btn btn-accent"
            style={{ marginTop: '1.5rem' }}
          >
            Download PDF
          </button>
        </div>
      )}
    </Layout>
  );
};

export default ReportPage;
