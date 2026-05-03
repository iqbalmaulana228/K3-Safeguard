
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

export default function EmployeeDashboard() {
  const navigate = useNavigate();

  return (
    <Layout role="employee">
      
          {/* Welcome Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-xl gap-md">
            <div>
              <h2 className="font-headline-xl text-headline-xl text-on-surface mb-xs">Welcome back, Alex.</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">Here is your compliance overview for today.</p>
            </div>
            <div className="bg-surface-container-low border border-surface-variant rounded-lg p-md flex items-center gap-md mt-4 md:mt-0">
              <div className="bg-primary-container text-on-primary-container p-3 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total Safety Points</p>
                <p className="font-headline-md text-headline-md text-primary">1,240</p>
              </div>
            </div>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-md">
            {/* Daily PPE Checklist */}
            <div className="col-span-1 md:col-span-2 lg:col-span-8 bg-surface-container-lowest border border-surface-variant rounded-xl p-lg flex flex-col">
              <div className="flex items-center gap-sm mb-md border-b border-surface-variant pb-sm">
                <span className="material-symbols-outlined text-secondary">checklist</span>
                <h3 className="font-headline-md text-headline-md text-on-surface">Daily PPE Checklist</h3>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-lg">Please confirm your personal protective equipment before beginning work.</p>

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-md mb-lg">
                {/* Checkbox Items */}
                <label className="flex items-center gap-sm p-4 bg-surface-container-low border border-surface-variant rounded-lg cursor-pointer hover:bg-surface-container transition-colors">
                  <input type="checkbox" className="w-6 h-6 text-primary border-outline rounded-DEFAULT focus:ring-primary focus:ring-offset-surface-container-lowest bg-surface-container-lowest"/>
                  <span className="font-label-lg text-label-lg text-on-surface">Safety Helmet</span>
                </label>
                <label className="flex items-center gap-sm p-4 bg-surface-container-low border border-surface-variant rounded-lg cursor-pointer hover:bg-surface-container transition-colors">
                  <input type="checkbox" className="w-6 h-6 text-primary border-outline rounded-DEFAULT focus:ring-primary focus:ring-offset-surface-container-lowest bg-surface-container-lowest"/>
                  <span className="font-label-lg text-label-lg text-on-surface">Steel-toe Boots</span>
                </label>
                <label className="flex items-center gap-sm p-4 bg-surface-container-low border border-surface-variant rounded-lg cursor-pointer hover:bg-surface-container transition-colors">
                  <input type="checkbox" className="w-6 h-6 text-primary border-outline rounded-DEFAULT focus:ring-primary focus:ring-offset-surface-container-lowest bg-surface-container-lowest"/>
                  <span className="font-label-lg text-label-lg text-on-surface">High-Vis Vest</span>
                </label>
                <label className="flex items-center gap-sm p-4 bg-surface-container-low border border-surface-variant rounded-lg cursor-pointer hover:bg-surface-container transition-colors">
                  <input type="checkbox" className="w-6 h-6 text-primary border-outline rounded-DEFAULT focus:ring-primary focus:ring-offset-surface-container-lowest bg-surface-container-lowest"/>
                  <span className="font-label-lg text-label-lg text-on-surface">Protective Gloves</span>
                </label>
              </div>
              <div className="mt-auto flex justify-end">
                <button className="bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-DEFAULT hover:bg-surface-tint transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined">check_circle</span>
                  Submit Checklist
                </button>
              </div>
            </div>

            {/* Safety Quiz */}
            <div className="col-span-1 md:col-span-1 lg:col-span-4 bg-surface-container border border-surface-variant rounded-xl p-lg flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-symbols-outlined text-[100px]">school</span>
              </div>
              <div className="flex items-center gap-sm mb-md relative z-10">
                <span className="material-symbols-outlined text-primary">quiz</span>
                <h3 className="font-headline-md text-headline-md text-on-surface">Daily Safety Quiz</h3>
              </div>
              <div className="relative z-10 flex-1">
                <p className="font-body-md text-body-md text-on-surface-variant mb-md">Test your knowledge on hazard identification. Earn up to 50 points.</p>
                <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md mb-md">
                  <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wide mb-xs">Today's Topic</p>
                  <p className="font-label-lg text-label-lg text-on-surface">Chemical Spill Response Protocols</p>
                  <p className="font-label-sm text-label-sm text-tertiary mt-2">3 Questions • 2 Mins</p>
                </div>
              </div>
              <button className="w-full bg-secondary text-on-secondary font-label-lg text-label-lg px-6 py-3 rounded-DEFAULT hover:bg-secondary-container hover:text-on-secondary-container transition-colors relative z-10 flex items-center justify-center gap-2">
                Start Quiz
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>

            {/* Quick Actions & Leaderboard Stack */}
            <div className="col-span-1 md:col-span-3 lg:col-span-4 flex flex-col gap-md mt-md">
              {/* Quick Action */}
              <div className="bg-error-container border border-error/20 rounded-xl p-lg flex flex-col items-center justify-center text-center">
                <span className="material-symbols-outlined text-on-error-container text-[48px] mb-sm" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                <h3 className="font-headline-md text-headline-md text-on-error-container mb-sm">Observe a Hazard?</h3>
                <p className="font-body-md text-body-md text-on-error-container/80 mb-md">Report immediately to alert the site manager.</p>
                <button onClick={() => navigate('/report')} className="w-full bg-error text-on-error font-label-lg text-label-lg px-6 py-4 rounded-DEFAULT hover:bg-error/90 transition-colors uppercase tracking-wider font-bold shadow-sm">
                  Report New Hazard
                </button>
              </div>

              {/* Leaderboard Snippet */}
              <div className="flex-1 bg-surface-container-lowest border border-surface-variant rounded-xl p-md flex flex-col">
                <div className="flex items-center justify-between mb-sm border-b border-surface-variant pb-sm">
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-secondary">leaderboard</span>
                    <h3 className="font-label-lg text-label-lg text-on-surface uppercase tracking-wide">Compliance Rank</h3>
                  </div>
                  <span className="font-label-sm text-label-sm text-tertiary">Site Alpha</span>
                </div>
                <ul className="flex flex-col gap-xs mt-sm">
                  <li className="flex items-center justify-between p-2 rounded bg-surface-container-low border border-surface-variant">
                    <div className="flex items-center gap-3">
                      <span className="font-label-md text-label-md text-on-surface-variant w-4 text-center">3</span>
                      <span className="font-label-md text-label-md text-on-surface">S. Jenkins</span>
                    </div>
                    <span className="font-label-md text-label-md text-on-surface-variant">1,310 pts</span>
                  </li>
                  <li className="flex items-center justify-between p-2 rounded bg-primary-fixed border border-primary-container shadow-[0_0_0_1px_#f57c00]">
                    <div className="flex items-center gap-3">
                      <span className="font-label-md text-label-md text-on-primary-fixed w-4 text-center">4</span>
                      <span className="font-label-md text-label-md text-on-primary-fixed font-bold">You</span>
                    </div>
                    <span className="font-label-md text-label-md text-primary font-bold">1,240 pts</span>
                  </li>
                  <li className="flex items-center justify-between p-2 rounded hover:bg-surface-container-low border border-transparent">
                    <div className="flex items-center gap-3">
                      <span className="font-label-md text-label-md text-on-surface-variant w-4 text-center">5</span>
                      <span className="font-label-md text-label-md text-on-surface">M. Patel</span>
                    </div>
                    <span className="font-label-md text-label-md text-on-surface-variant">1,180 pts</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Recent Activity Timeline */}
            <div className="col-span-1 md:col-span-3 lg:col-span-8 bg-surface-container-lowest border border-surface-variant rounded-xl p-lg flex flex-col mt-md">
              <div className="flex items-center gap-sm mb-lg border-b border-surface-variant pb-sm">
                <span className="material-symbols-outlined text-secondary">history</span>
                <h3 className="font-headline-md text-headline-md text-on-surface">Recent Activity</h3>
              </div>
              <div className="relative pl-6 flex-1">
                {/* Timeline Line */}
                <div className="absolute top-0 bottom-0 left-[11px] w-px bg-surface-variant"></div>

                {/* Activity Items */}
                <div className="relative mb-8 pl-8">
                  <div className="absolute left-[-5px] top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-surface-container-lowest"></div>
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-label-lg text-label-lg text-on-surface">Passed Daily Quiz</p>
                    <span className="inline-flex items-center gap-1 bg-surface-container-low text-primary font-label-sm text-label-sm px-2 py-1 rounded border border-outline-variant">
                      +50 pts
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">Topic: Confined Space Entry</p>
                  <p className="font-label-sm text-label-sm text-tertiary mt-1">Today, 08:15 AM</p>
                </div>

                <div className="relative mb-8 pl-8">
                  <div className="absolute left-[-5px] top-1 w-3 h-3 rounded-full bg-surface-variant ring-4 ring-surface-container-lowest"></div>
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-label-lg text-label-lg text-on-surface">Submitted PPE Checklist</p>
                    <span className="inline-flex items-center gap-1 bg-surface-container-low text-primary font-label-sm text-label-sm px-2 py-1 rounded border border-outline-variant">
                      +10 pts
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">All required gear confirmed.</p>
                  <p className="font-label-sm text-label-sm text-tertiary mt-1">Today, 07:45 AM</p>
                </div>

                <div className="relative pl-8">
                  <div className="absolute left-[-5px] top-1 w-3 h-3 rounded-full bg-secondary ring-4 ring-surface-container-lowest"></div>
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-label-lg text-label-lg text-on-surface">Reported Near Miss</p>
                    <span className="inline-flex items-center gap-1 bg-surface-container-low text-primary font-label-sm text-label-sm px-2 py-1 rounded border border-outline-variant">
                      +100 pts
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">Unsecured scaffolding on Level 3.</p>
                  <p className="font-label-sm text-label-sm text-tertiary mt-1">Yesterday, 14:30 PM</p>
                </div>
              </div>
            </div>
          </div>
        
    </Layout>
  );
}
