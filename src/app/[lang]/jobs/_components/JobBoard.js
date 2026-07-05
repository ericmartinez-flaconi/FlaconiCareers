'use client';

import { useEffect, useState } from 'react';

export default function JobBoard({ lang }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [location, setLocation] = useState('all');
  const [department, setDepartment] = useState('all');
  const [worktype, setWorktype] = useState('all');

  useEffect(() => {
    fetch('/api/jobs')
      .then((r) => r.json())
      .then((data) => {
        if (data.error) { setError(true); setLoading(false); return; }
        setJobs(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  const locations = ['all', ...Array.from(new Set(jobs.map((j) => j.Location).filter(Boolean)))];
  const departments = ['all', ...Array.from(new Set(jobs.map((j) => j.Department).filter(Boolean)))];
  const worktypes = ['all', ...Array.from(new Set(jobs.map((j) => j.Worktype).filter(Boolean)))];

  const filtered = jobs.filter((j) => {
    if (location !== 'all' && j.Location !== location) return false;
    if (department !== 'all' && j.Department !== department) return false;
    if (worktype !== 'all' && j.Worktype !== worktype) return false;
    return true;
  });

  const isDE = lang === 'de';
  const labels = {
    openRoles: isDE ? 'Offene Stellen' : 'Open Roles',
    location: isDE ? 'Standort' : 'Location',
    department: isDE ? 'Abteilung' : 'Department',
    worktype: isDE ? 'Arbeitsmodell' : 'Worktype',
    all: isDE ? 'Alle' : 'all',
    moreDetails: isDE ? 'Mehr erfahren' : 'more details',
    loading: isDE ? 'Lädt…' : 'Loading…',
    noJobs: isDE ? 'Keine Stellen gefunden.' : 'No roles found.',
    errorMsg: isDE
      ? 'Stellen konnten nicht geladen werden. Bitte versuche es später erneut.'
      : 'Could not load jobs. Please try again later.',
  };

  return (
    <div className="jobs-wrap">
      <h1 className="jobs-title">{labels.openRoles}</h1>

      <div className="jobs-filters">
        <div className="jobs-filter-group">
          <label htmlFor="filter-location">{labels.location}</label>
          <select id="filter-location" value={location} onChange={(e) => setLocation(e.target.value)}>
            {locations.map((l) => (
              <option key={l} value={l}>{l === 'all' ? labels.all : l}</option>
            ))}
          </select>
        </div>
        <div className="jobs-filter-group">
          <label htmlFor="filter-department">{labels.department}</label>
          <select id="filter-department" value={department} onChange={(e) => setDepartment(e.target.value)}>
            {departments.map((d) => (
              <option key={d} value={d}>{d === 'all' ? labels.all : d}</option>
            ))}
          </select>
        </div>
        <div className="jobs-filter-group">
          <label htmlFor="filter-worktype">{labels.worktype}</label>
          <select id="filter-worktype" value={worktype} onChange={(e) => setWorktype(e.target.value)}>
            {worktypes.map((w) => (
              <option key={w} value={w}>{w === 'all' ? labels.all : w}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p className="jobs-state">{labels.loading}</p>
      ) : error ? (
        <p className="jobs-state jobs-error">{labels.errorMsg}</p>
      ) : filtered.length === 0 ? (
        <p className="jobs-state">{labels.noJobs}</p>
      ) : (
        <div className="jobs-list">
          {filtered.map((job) => (
            <div key={`${job.Title}-${job.Location}`} className="job-row">
              <div className="job-info">
                <h2 className="job-title">
                  <a href={job.URL} target="_blank" rel="noopener noreferrer">{job.Title}</a>
                </h2>
                <span className="job-location">
                  <svg width="22" height="24" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" style={{flexShrink:0}}>
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                    <circle cx="12" cy="9" r="2.5"/>
                  </svg>
                  <span style={{whiteSpace:'nowrap'}}>{job.Location}</span>
                </span>
              </div>
              <a href={job.URL} target="_blank" rel="noopener noreferrer" className="job-link">
                {labels.moreDetails} ›
              </a>
            </div>
          ))}
        </div>
      )}

      <style>{`
        .jobs-wrap { max-width: 1000px; margin: 0 auto; padding: 48px 24px 80px; }
        .jobs-title { font-size: 2.25rem; font-weight: 800; margin: 0 0 40px; color: #1a1a1a; }
        .jobs-filters { display: flex; gap: 24px; margin-bottom: 32px; flex-wrap: wrap; }
        .jobs-filter-group { display: flex; flex-direction: column; gap: 6px; min-width: 220px; }
        .jobs-filter-group label { font-size: 0.88rem; color: #1a1a1a; font-weight: 400; }
        .jobs-filter-group select {
          padding: 10px 12px; border: 1px solid #ccc; border-radius: 6px;
          font-size: 0.95rem; background: #fff; cursor: pointer; color: #1a1a1a;
          appearance: auto;
        }
        .jobs-list { display: flex; flex-direction: column; }
        .job-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 0; border-bottom: 1px solid #e8e8e8;
          gap: 16px;
        }
        .job-row:first-child { border-top: 1px solid #e8e8e8; }
        .job-info { display: flex; flex-direction: column; gap: 5px; }
        .job-title { font-size: 1.5rem; font-weight: 700; color: #1a1a1a; margin: 0; }
        .job-title a { color: #1a1a1a; text-decoration: none; }
        .job-title a:hover { color: #e91e8c; }
        .job-location { display: flex; align-items: center; gap: 5px; font-size: 0.875rem; color: #666; }
        .job-link {
          white-space: nowrap; font-size: 0.875rem; font-weight: 500; color: #1a1a1a;
          text-decoration: underline; text-underline-offset: 3px;
          flex-shrink: 0; display: flex; align-items: center; gap: 4px;
        }
        .job-link:hover { color: #e91e8c; }
        .jobs-state { color: #888; font-size: 0.95rem; padding: 24px 0; }
        .jobs-error { color: #c0392b; }
      `}</style>
    </div>
  );
}
