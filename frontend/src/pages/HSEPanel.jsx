
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

export default function HSEPanel() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/api/reports')
      .then(res => res.json())
      .then(data => {
        setReports(data);
        if (data.length > 0) {
          setSelectedReport(data[0]);
        }
      })
      .catch(console.error);
  }, []);

  const openReportsCount = reports.filter(r => r.status === 'Open').length;
  const inProgressCount = reports.filter(r => r.status === 'In-Progress').length;
  const resolvedCount = reports.filter(r => r.status === 'Resolved').length;

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:3000/api/reports/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        const updatedReport = await res.json();
        setReports(reports.map(r => r.id === id ? { ...r, status: updatedReport.status } : r));
        if (selectedReport && selectedReport.id === id) {
          setSelectedReport({ ...selectedReport, status: updatedReport.status });
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Layout role="hse">
      
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="font-headline-lg text-on-surface">Overview</h2>
                <p className="font-body-md text-on-surface-variant mt-1">Real-time hazard monitoring and remediation status.</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 border border-outline text-on-surface font-label-md rounded-DEFAULT hover:bg-surface-container-high transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">download</span> Export
                </button>
                <button className="px-4 py-2 bg-primary text-on-primary font-label-md rounded-DEFAULT hover:bg-primary-container transition-colors shadow-sm">
                  Generate Report
                </button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-label-md text-on-surface-variant uppercase tracking-wider">Open Reports</span>
                  <span className="material-symbols-outlined text-error">assignment_late</span>
                </div>
                <div>
                  <span className="font-headline-xl text-on-surface">{openReportsCount}</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-label-md text-on-surface-variant uppercase tracking-wider">In-Progress</span>
                  <span className="material-symbols-outlined text-primary">engineering</span>
                </div>
                <div>
                  <span className="font-headline-xl text-on-surface">{inProgressCount}</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-label-md text-on-surface-variant uppercase tracking-wider">Resolved</span>
                  <span className="material-symbols-outlined text-tertiary">task_alt</span>
                </div>
                <div>
                  <span className="font-headline-xl text-on-surface">{resolvedCount}</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-label-md text-on-surface-variant uppercase tracking-wider">Avg Response Time</span>
                  <span className="material-symbols-outlined text-secondary">timer</span>
                </div>
                <div>
                  <span className="font-headline-xl text-on-surface">1.2<span className="text-lg text-on-surface-variant font-normal">h</span></span>
                </div>
              </div>
            </div>

            {/* Main Content Layout */}
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Report Management Table */}
              <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
                <div className="p-4 border-b border-outline-variant flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-surface-container-low">
                  <h3 className="font-headline-md text-on-surface">Recent Hazards</h3>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <select className="bg-surface-container-lowest border border-outline-variant text-on-surface text-sm rounded-DEFAULT px-3 py-1.5 focus:border-primary focus:ring-1 focus:ring-primary w-full sm:w-auto">
                      <option>All Priorities</option>
                      <option>Critical</option>
                      <option>High</option>
                    </select>
                    <button className="p-1.5 border border-outline-variant rounded-DEFAULT text-on-surface-variant hover:bg-surface-container-high transition-colors">
                      <span className="material-symbols-outlined text-sm">filter_list</span>
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto h-[400px]">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-surface-container font-label-md text-on-surface-variant uppercase tracking-wider sticky top-0 z-10">
                      <tr>
                        <th className="px-4 py-3 border-b border-outline-variant w-1"></th>
                        <th className="px-4 py-3 border-b border-outline-variant">ID / Date</th>
                        <th className="px-4 py-3 border-b border-outline-variant">Reporter</th>
                        <th className="px-4 py-3 border-b border-outline-variant">Category</th>
                        <th className="px-4 py-3 border-b border-outline-variant">Status</th>
                      </tr>
                    </thead>
                    <tbody className="font-body-md text-on-surface divide-y divide-outline-variant">
                      {reports.map((report) => (
                        <tr 
                          key={report.id} 
                          onClick={() => setSelectedReport(report)}
                          className={`transition-colors cursor-pointer ${selectedReport && selectedReport.id === report.id ? 'bg-surface-container' : 'hover:bg-surface-container-low'}`}
                        >
                          <td className={`p-0 w-1 ${report.status === 'Open' ? 'bg-error' : report.status === 'In-Progress' ? 'bg-primary' : 'bg-outline-variant'}`}></td>
                          <td className="px-4 py-3">
                            <div className="font-label-md">RPT-{report.id}</div>
                            <div className="text-xs text-on-surface-variant">{new Date(report.createdAt).toLocaleDateString()}</div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center text-xs font-bold">{(report.user?.nama || 'U').charAt(0)}</div>
                              <span>{report.user?.nama || 'User'}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">{report.kategoriBahaya}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-sm text-xs font-bold uppercase tracking-wide
                              ${report.status === 'Open' ? 'bg-error-container text-on-error-container' : report.status === 'In-Progress' ? 'bg-primary-fixed text-on-primary-fixed' : 'bg-surface-container-high text-on-surface-variant'}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${report.status === 'Open' ? 'bg-error' : report.status === 'In-Progress' ? 'bg-primary' : 'bg-tertiary'}`}></span> 
                              {report.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {reports.length === 0 && (
                        <tr>
                          <td colSpan="5" className="px-4 py-8 text-center text-on-surface-variant">No reports found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Detail View Panel */}
              <div className="w-full lg:w-[400px] flex-shrink-0 bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col overflow-hidden">
                {selectedReport ? (
                  <>
                    <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
                      <div>
                        <h4 className="font-headline-md text-on-surface">RPT-{selectedReport.id}</h4>
                        <p className="text-xs text-on-surface-variant">Reported by {selectedReport.user?.nama || 'User'} • {new Date(selectedReport.createdAt).toLocaleString()}</p>
                      </div>
                      <span className="material-symbols-outlined text-error">warning</span>
                    </div>
                    <div className="p-4 overflow-y-auto flex-1 space-y-5 h-[300px]">
                      <div>
                        <p className="font-label-md text-on-surface-variant mb-1 uppercase tracking-wider">Description</p>
                        <p className="font-body-md text-on-surface bg-surface-container p-3 rounded-DEFAULT border border-outline-variant">{selectedReport.deskripsiTemuan}</p>
                      </div>
                      <div className="flex gap-2 items-start p-3 bg-surface-container-low rounded-DEFAULT border border-outline-variant">
                        <span className="material-symbols-outlined text-on-surface-variant mt-0.5">location_on</span>
                        <div>
                          <p className="font-label-md text-on-surface">Location / Coordinates</p>
                          <p className="text-xs text-on-surface-variant font-mono mt-1">GPS: {selectedReport.koordinatGPS}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border-t border-outline-variant bg-surface-container-low flex flex-col gap-2">
                      <button onClick={() => updateStatus(selectedReport.id, 'In-Progress')} className="w-full py-2.5 bg-primary text-on-primary font-label-lg rounded-DEFAULT hover:bg-primary-container transition-colors shadow-sm flex justify-center items-center gap-2">
                        <span className="material-symbols-outlined text-sm">build</span> Set In-Progress
                      </button>
                      <div className="flex gap-2">
                        <button onClick={() => updateStatus(selectedReport.id, 'Resolved')} className="flex-1 py-2 border border-tertiary text-tertiary font-label-md rounded-DEFAULT hover:bg-surface-container transition-colors">Mark Resolved</button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="p-8 text-center text-on-surface-variant m-auto flex flex-col items-center">
                    <span className="material-symbols-outlined text-4xl mb-2 opacity-50">visibility_off</span>
                    <p>Select a report to view details</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        
    </Layout>
  );
}
