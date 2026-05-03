
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

export default function ResearcherDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState({ totalReports: 0, complianceScore: 94.2, resolvedReports: 0 });

  useEffect(() => {
    fetch('http://localhost:3000/api/analytics')
      .then(res => res.json())
      .then(result => {
        if (result.totalReports !== undefined) {
          setData(result);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <Layout role="researcher">
      
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="font-headline-xl text-on-surface mb-2">Research Analytics</h1>
            <p className="font-body-md text-on-surface-variant">Correlation analysis and overall OSH metrics.</p>
          </div>

          {/* Top-level Metrics (Bento Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="font-label-lg text-on-surface-variant uppercase tracking-wider">Overall Compliance</span>
                <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>fact_check</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-headline-xl text-on-surface">94.2%</span>
                <span className="font-label-md text-error flex items-center"><span className="material-symbols-outlined text-[14px]">arrow_downward</span> 1.2%</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="font-label-lg text-on-surface-variant uppercase tracking-wider">Total Reports</span>
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>report</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-headline-xl text-on-surface">{data.totalReports}</span>
                <span className="font-label-md text-secondary-container flex items-center"><span className="material-symbols-outlined text-[14px]">arrow_upward</span> 8.4%</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="font-label-lg text-on-surface-variant uppercase tracking-wider">Correlation Trend (R)</span>
                <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>timeline</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-headline-xl text-on-surface">0.82</span>
                <span className="font-label-md text-on-surface-variant ml-2">Strong Positive</span>
              </div>
            </div>
          </div>

          {/* Main Data Visualizations */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
            {/* Compliance Trend Line Chart Placeholder */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm flex flex-col h-[400px]">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-headline-md text-on-surface">Compliance Score Trend</h2>
                <span className="font-label-sm text-on-surface-variant bg-surface-container py-1 px-3 rounded-full">Last 30 Days</span>
              </div>
              <div className="flex-1 bg-surface-container-low rounded border border-outline-variant relative overflow-hidden flex items-end">
                <div className="w-full h-full flex items-end justify-between px-4 pb-4 gap-2 relative z-10 opacity-70">
                  <div className="w-full h-[60%] bg-gradient-to-t from-primary-container to-transparent rounded-t"></div>
                  <div className="w-full h-[65%] bg-gradient-to-t from-primary-container to-transparent rounded-t"></div>
                  <div className="w-full h-[50%] bg-gradient-to-t from-primary-container to-transparent rounded-t"></div>
                  <div className="w-full h-[70%] bg-gradient-to-t from-primary-container to-transparent rounded-t"></div>
                  <div className="w-full h-[85%] bg-gradient-to-t from-primary-container to-transparent rounded-t"></div>
                  <div className="w-full h-[80%] bg-gradient-to-t from-primary-container to-transparent rounded-t"></div>
                  <div className="w-full h-[95%] bg-gradient-to-t from-primary-container to-transparent rounded-t"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="font-label-lg text-on-surface-variant bg-surface/80 px-4 py-2 rounded">Interactive Chart Data Rendered Here</span>
                </div>
              </div>
            </div>

            {/* Scatter Plot Placeholder */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm flex flex-col h-[400px]">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-headline-md text-on-surface">Reporting vs. Compliance</h2>
                <span className="font-label-sm text-on-surface-variant bg-surface-container py-1 px-3 rounded-full">Correlation</span>
              </div>
              <div className="flex-1 bg-surface-container-low rounded border border-outline-variant relative overflow-hidden">
                <div className="absolute inset-4 border-l-2 border-b-2 border-outline-variant">
                  <div className="absolute w-3 h-3 bg-secondary rounded-full bottom-[20%] left-[10%] opacity-80"></div>
                  <div className="absolute w-3 h-3 bg-secondary rounded-full bottom-[25%] left-[15%] opacity-80"></div>
                  <div className="absolute w-4 h-4 bg-secondary rounded-full bottom-[40%] left-[30%] opacity-80"></div>
                  <div className="absolute w-3 h-3 bg-secondary rounded-full bottom-[35%] left-[40%] opacity-80"></div>
                  <div className="absolute w-5 h-5 bg-secondary rounded-full bottom-[60%] left-[55%] opacity-80"></div>
                  <div className="absolute w-3 h-3 bg-secondary rounded-full bottom-[70%] left-[65%] opacity-80"></div>
                  <div className="absolute w-6 h-6 bg-secondary rounded-full bottom-[85%] left-[80%] opacity-80"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="font-label-lg text-on-surface-variant bg-surface/80 px-4 py-2 rounded">Scatter Plot Rendered Here</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Heatmap & Export */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-24 lg:mb-8">
            <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm">
              <h2 className="font-headline-md text-on-surface mb-6">Facility Hazard Heatmap</h2>
              <div className="w-full h-[300px] bg-surface-variant rounded border border-outline-variant overflow-hidden relative group">
                <img alt="Floor plan" className="w-full h-full object-cover opacity-50 grayscale mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbiMp7ztl_q6HQIjFk_2AUhT9XpEA1A3Bmt_tRpbUUD2rjgNvgRLVH7pdzxf4eYEuQuW21zjtQGkUdraJayvfv5jze43dqr_RETseRtM6r6p5I1-Uw4LpKQQrKuXyBMT-UVxCyGQzN3s1jcwkh9rJpllelcQGmTZ00jQG7FQ1Myk1m2X12I-yB6UfzwmJ27P3KKSX10qVyAXBXLsI1J8gXGpQzcxdo6WuMrKrsak-yY-P1eJvV2iOTXN-F5jlYxxbZ6IBJn69In_9f"/>
                <div className="absolute top-[30%] left-[40%] w-16 h-16 bg-error rounded-full blur-xl opacity-60"></div>
                <div className="absolute top-[60%] left-[70%] w-24 h-24 bg-primary-container rounded-full blur-xl opacity-50"></div>
                <div className="absolute top-[20%] left-[20%] w-12 h-12 bg-secondary rounded-full blur-xl opacity-40"></div>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm flex flex-col">
              <h2 className="font-headline-md text-on-surface mb-6">Data Export Center</h2>
              <p className="font-body-md text-on-surface-variant mb-6">Download raw data for external SPSS analysis or generate compliance reports.</p>
              <div className="flex flex-col gap-3 mt-auto">
                <button className="w-full bg-surface hover:bg-surface-container-high border border-outline-variant text-on-surface font-label-lg rounded py-3 px-4 flex items-center justify-between transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined">csv</span>
                    Export Dataset (CSV)
                  </div>
                  <span className="material-symbols-outlined text-sm">download</span>
                </button>
                <button className="w-full bg-surface hover:bg-surface-container-high border border-outline-variant text-on-surface font-label-lg rounded py-3 px-4 flex items-center justify-between transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined">picture_as_pdf</span>
                    Download Monthly PDF
                  </div>
                  <span className="material-symbols-outlined text-sm">download</span>
                </button>
                <button className="w-full bg-primary-container hover:bg-orange-600 text-on-primary-container hover:text-white font-label-lg rounded py-3 px-4 flex items-center justify-between transition-colors mt-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
                    Excel Export for SPSS
                  </div>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        
    </Layout>
  );
}
