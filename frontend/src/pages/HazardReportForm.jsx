
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

export default function HazardReportForm() {
  const [reportType, setReportType] = useState('condition');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 1,
          kategoriBahaya: category || 'General',
          deskripsiTemuan: description,
          koordinatGPS: "-6.2088, 106.8456"
        })
      });
      if (response.ok) {
        alert('Report submitted successfully! You have earned 100 points.');
        navigate('/employee');
      } else {
        alert('Failed to submit report');
      }
    } catch (error) {
      console.error(error);
      alert('Error submitting report');
    }
  };

  return (
    <Layout role="employee">
      
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="font-headline-xl text-on-surface mb-2">Hazard Reporting Form</h1>
              <p className="font-body-lg text-on-surface-variant">Document and submit field hazards for immediate review.</p>
            </div>

            {/* Form Container */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm p-6 md:p-8">
              <form className="space-y-10" onSubmit={handleSubmit}>
                {/* Section 1: Classification */}
                <section>
                  <h2 className="font-headline-md text-on-surface mb-4 border-b border-surface-variant pb-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">category</span>
                    Classification
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-label-lg text-on-surface-variant mb-2">Reporting Type</label>
                      <div className="flex bg-surface-container rounded-lg p-1">
                        <button 
                          className={`flex-1 py-2 text-center rounded-DEFAULT font-label-md transition-colors focus:outline-none focus:ring-2 focus:ring-secondary ${reportType === 'condition' ? 'bg-surface-container-lowest text-primary border border-outline-variant shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-highest'}`}
                          type="button"
                          onClick={() => setReportType('condition')}
                        >
                          Unsafe Condition
                        </button>
                        <button 
                          className={`flex-1 py-2 text-center rounded-DEFAULT font-label-md transition-colors focus:outline-none focus:ring-2 focus:ring-secondary ${reportType === 'action' ? 'bg-surface-container-lowest text-primary border border-outline-variant shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-highest'}`}
                          type="button"
                          onClick={() => setReportType('action')}
                        >
                          Unsafe Action
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block font-label-lg text-on-surface-variant mb-2" htmlFor="hazard-category">Hazard Category</label>
                      <select 
                        className="w-full bg-surface-container-lowest border border-outline-variant text-on-surface rounded-DEFAULT px-4 py-2 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md h-[44px]" 
                        id="hazard-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        <option disabled value="">Select category...</option>
                        <option value="physical">Physical Hazard</option>
                        <option value="chemical">Chemical Hazard</option>
                        <option value="ergonomic">Ergonomic Hazard</option>
                        <option value="biological">Biological Hazard</option>
                        <option value="electrical">Electrical Hazard</option>
                      </select>
                    </div>
                  </div>
                </section>

                {/* Section 2: Details */}
                <section>
                  <h2 className="font-headline-md text-on-surface mb-4 border-b border-surface-variant pb-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">description</span>
                    Details
                  </h2>
                  <div>
                    <label className="block font-label-lg text-on-surface-variant mb-2" htmlFor="hazard-description">Description (Temuan Bahaya)</label>
                    <textarea 
                      className="w-full bg-surface-container-lowest border border-outline-variant text-on-surface rounded-DEFAULT px-4 py-3 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md resize-y" 
                      id="hazard-description" 
                      placeholder="Describe the hazard in detail..." 
                      rows="4"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                    <p className="text-sm text-on-surface-variant mt-2 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">info</span>
                      Provide specific details about the location, involved equipment, and potential risks.
                    </p>
                  </div>
                </section>

                {/* Section 3: Evidence & Location */}
                <section>
                  <h2 className="font-headline-md text-on-surface mb-4 border-b border-surface-variant pb-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">add_a_photo</span>
                    Evidence & Location
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Photo Upload */}
                    <div>
                      <label className="block font-label-lg text-on-surface-variant mb-2">Photographic Evidence</label>
                      <div className="border-2 border-dashed border-outline-variant rounded-xl bg-surface-container p-6 flex flex-col items-center justify-center text-center hover:bg-surface-container-highest transition-colors cursor-pointer min-h-[200px]">
                        <span className="material-symbols-outlined text-4xl text-primary mb-2">upload_file</span>
                        <span className="font-label-lg text-on-surface mb-1">Tap to Upload Media</span>
                        <span className="font-body-md text-on-surface-variant text-sm">JPG, PNG, MP4 up to 50MB</span>
                      </div>
                    </div>
                    {/* Location */}
                    <div className="flex flex-col">
                      <label className="block font-label-lg text-on-surface-variant mb-2">Geolocation Info</label>
                      <div className="border border-outline-variant rounded-xl overflow-hidden flex-1 relative bg-surface-container">
                        <div className="absolute inset-0 bg-cover bg-center opacity-70" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCFKAafKUfW3U-KMFAIEJgVJ9Wo84YUJ_Fb85s6-fUyXv8ztKJnG3lPUhlROlq-fGgAMRd7zQssv_mEvk779UavsOhKXk_waLq-Rtm3ZzLnrn4Goxrdnt_TPu0KlyO1xQac4wpj8J_Xds5GpGZ0Eac2JTCAZd024cRYpYa9vwg7QGw1iROFg3MDOqvxnfbexpSTqLmKJPbgYHaHZJNTTIc4y5PT6cN6y2OIden7-Y6HmIUWXB2jBODYZT5AptQyVc2Ru-z53VAFolWh')"}}></div>
                        <div className="absolute bottom-0 left-0 right-0 bg-surface-container-lowest/90 backdrop-blur-sm p-3 border-t border-outline-variant flex items-start gap-2">
                          <span className="material-symbols-outlined text-error mt-0.5">location_on</span>
                          <div>
                            <div className="font-label-lg text-on-surface">Auto-detected Location</div>
                            <div className="font-body-md text-on-surface-variant text-sm">Lat: -6.2088, Long: 106.8456</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Actions */}
                <div className="pt-6 border-t border-surface-variant flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-on-surface-variant flex items-center gap-2 bg-surface-container px-4 py-2 rounded-DEFAULT border border-outline-variant">
                    <span className="material-symbols-outlined text-primary">stars</span>
                    <span>Points awarded upon verification.</span>
                  </div>
                  <div className="flex gap-4 w-full sm:w-auto">
                    <button onClick={() => navigate('/employee')} className="flex-1 sm:flex-none px-6 py-3 border border-secondary text-secondary rounded-DEFAULT font-label-lg hover:bg-secondary-fixed-dim transition-colors h-[44px]" type="button">Cancel</button>
                    <button className="flex-1 sm:flex-none px-6 py-3 bg-primary text-on-primary rounded-DEFAULT font-label-lg hover:bg-on-primary-container transition-colors shadow-sm h-[44px]" type="submit">Submit Report</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        
    </Layout>
  );
}
