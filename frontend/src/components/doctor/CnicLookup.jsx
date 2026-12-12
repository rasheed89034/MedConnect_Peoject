import React, { useState } from 'react';
import {
    AlertCircle, ArrowLeft, Eye, FileText, Folder,
    IdCard, LockKeyhole, MapPin, Phone, Search, ShieldCheck, User, X
} from 'lucide-react';
import { cnicDigits, formatCnic, isValidCnic } from '../../utils';
import { API_BASE } from '../../api';

export default function CnicLookup({ accounts, folders, records, notify }) {
    const [cnicInput, setCnicInput] = useState('');
    const [error, setError] = useState('');
    const [patient, setPatient] = useState(null);
    const [openFolderId, setOpenFolderId] = useState(null);
    const [viewingReport, setViewingReport] = useState(null);

    const handleLookup = (e) => {
        e.preventDefault();
        setError('');
        setOpenFolderId(null);

        if (!isValidCnic(cnicInput)) {
            setPatient(null);
            setError('Please enter a valid 13-digit CNIC (e.g. 37301-0000001-1).');
            return;
        }

        const digits = cnicDigits(cnicInput);
        const found = accounts.find(a => a.role === 'Patient' && cnicDigits(a.cnic) === digits);

        if (!found) {
            setPatient(null);
            setError('No patient account found with this CNIC number.');
            return;
        }

        setPatient(found);
        notify(`Access granted to ${found.name}'s medical records.`);
    };

    const lockFile = () => {
        setPatient(null);
        setOpenFolderId(null);
        setViewingReport(null);
        setCnicInput('');
        setError('');
        notify('Patient file locked and cleared from screen.');
    };

    const resolveFileUrl = (report) => {
        if (!report?.fileUrl) return '';
        if (report.fileUrl.startsWith('/uploads/')) return `${API_BASE}${report.fileUrl}`;
        return report.fileUrl;
    };

    const isImageReport = (report) =>
        ['JPG', 'JPEG', 'PNG', 'WEBP'].includes((report?.type || report?.fileType || '').toUpperCase());

    const patientFolders = patient ? folders.filter(f => f.patientId === patient.id) : [];
    const patientRecords = patient ? records.filter(r => (r.patientId || 'u1') === patient.id) : [];
    const activeFolder = patientFolders.find(f => f.id === openFolderId) || null;
    const activeReports = activeFolder
        ? patientRecords.filter(r => r.folderId === activeFolder.id)
        : [];
    const unfolderedReports = patient
        ? patientRecords.filter(r => !patientFolders.some(f => f.id === r.folderId))
        : [];

    return (
        <section className="panel cnic-lookup-box" style={{ marginBottom: 18 }}>
            <div className="panel-heading">
                <div>
                    <h3>
                        <LockKeyhole size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                        Verify Patient CNIC to View Records
                    </h3>
                    <p>No patient records are shown until you enter a valid 13-digit CNIC number.</p>
                </div>
                {patient && (
                    <button type="button" className="btn-danger" onClick={lockFile}>
                        <X size={14} /> Close &amp; Lock File
                    </button>
                )}
            </div>

            <form className="location-form" onSubmit={handleLookup}>
                <div className="location-input">
                    <IdCard size={17} />
                    <input
                        value={cnicInput}
                        onChange={e => setCnicInput(formatCnic(e.target.value))}
                        placeholder="Enter patient 13-digit CNIC (e.g. 37301-0000001-1)"
                        inputMode="numeric"
                        maxLength={15}
                    />
                </div>
                <button className="btn-primary" type="submit">
                    <Search size={15} /> Access Records
                </button>
            </form>

            {error && <div className="inline-error"><AlertCircle size={14} /> {error}</div>}

            {!patient && !error && (
                <div className="empty-state" style={{ padding: '32px 12px' }}>
                    <ShieldCheck size={28} />
                    <h3>Patient records are protected</h3>
                    <p>Enter a patient&apos;s CNIC above to unlock their medical folders and previous doctor reports.</p>
                </div>
            )}

            {patient && (
                <div className="cnic-result">
                    <div className="cnic-patient-bar">
                        <div className="cnic-patient-info">
                            <b><User size={14} /> {patient.name}</b>
                            <span><IdCard size={13} /> {formatCnic(patient.cnic)}</span>
                            <span><Phone size={13} /> {patient.phone || 'N/A'}</span>
                            <span><MapPin size={13} /> {patient.city || 'N/A'}</span>
                        </div>
                        <span className="badge green"><ShieldCheck size={11} /> Verified Access</span>
                    </div>

                    {!activeFolder ? (
                        <>
                            <div className="cnic-subhead">
                                <b>Patient Medical Folders ({patientFolders.length})</b>
                                <small>Click any folder to inspect previous doctor reports</small>
                            </div>

                            {patientFolders.length === 0 ? (
                                <p className="pf-empty" style={{ padding: '10px 0' }}>This patient has not created any folders yet.</p>
                            ) : (
                                <div className="folder-grid">
                                    {patientFolders.map(f => {
                                        const count = patientRecords.filter(r => r.folderId === f.id).length;
                                        return (
                                            <div className="folder-card" key={f.id} onClick={() => setOpenFolderId(f.id)}>
                                                <div className="folder-card-top">
                                                    <div className="folder-icon"><Folder size={20} /></div>
                                                </div>
                                                <b>{f.name}</b>
                                                <span>{f.doctorName}</span>
                                                <div className="folder-meta">
                                                    <small>{count} {count === 1 ? 'report' : 'reports'}</small>
                                                    <small>{f.createdAt}</small>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {unfolderedReports.length > 0 && (
                                <div style={{ marginTop: 18 }}>
                                    <div className="cnic-subhead">
                                        <b>Other Uploaded Reports ({unfolderedReports.length})</b>
                                    </div>
                                    <div className="record-list" style={{ padding: 0 }}>
                                        {unfolderedReports.map(r => (
                                            <div className="record-row" key={r.id}>
                                                <div className={`file-icon ${r.color}`}><FileText size={18} /></div>
                                                <div className="record-main">
                                                    <b>{r.title}</b>
                                                    <span>{r.category} · {r.date}</span>
                                                </div>
                                                <div className="record-size">{r.type} · {r.size}</div>
                                                <button type="button" className="btn-outline btn-xs" onClick={() => setViewingReport(r)}>
                                                    <Eye size={12} /> View
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div>
                            <div className="cnic-subhead" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <b>{activeFolder.name}</b>
                                    <small style={{ display: 'block' }}>Previous Doctor: {activeFolder.doctorName}</small>
                                </div>
                                <button className="btn-outline btn-xs" onClick={() => setOpenFolderId(null)}>
                                    <ArrowLeft size={12} /> Back to Folders
                                </button>
                            </div>

                            {activeReports.length === 0 ? (
                                <p className="pf-empty" style={{ padding: '12px 0' }}>No reports uploaded in this folder.</p>
                            ) : (
                                <div className="record-list" style={{ padding: 0 }}>
                                    {activeReports.map(r => (
                                        <div className="record-row" key={r.id}>
                                            <div className={`file-icon ${r.color}`}><FileText size={18} /></div>
                                            <div className="record-main">
                                                <b>{r.title}</b>
                                                <span>{r.category} · {r.date}</span>
                                            </div>
                                            <div className="record-size">{r.type} · {r.size}</div>
                                            <button type="button" className="btn-outline btn-xs" onClick={() => setViewingReport(r)}>
                                                <Eye size={12} /> View
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

            {viewingReport && (
                <div className="modal-backdrop" onClick={() => setViewingReport(null)}>
                    <div className="modal wide" onClick={e => e.stopPropagation()}>
                        <div className="modal-head">
                            <div>
                                <span className="eyebrow">READ-ONLY REPORT VIEWER</span>
                                <h2>{viewingReport.title}</h2>
                            </div>
                            <button className="icon-button" onClick={() => setViewingReport(null)} aria-label="Close">
                                <X size={19} />
                            </button>
                        </div>

                        <div className="modal-note" style={{ marginBottom: 14 }}>
                            <ShieldCheck size={16} />
                            <span>
                                {viewingReport.category} · {viewingReport.date} · {viewingReport.doctor || 'Patient upload'} (View-only mode)
                            </span>
                        </div>

                        {resolveFileUrl(viewingReport) ? (
                            isImageReport(viewingReport) ? (
                                <div style={{ textAlign: 'center', maxHeight: '65vh', overflow: 'auto' }}>
                                    <img
                                        src={resolveFileUrl(viewingReport)}
                                        alt={viewingReport.title}
                                        style={{ maxWidth: '100%', borderRadius: 8, border: '1px solid var(--line)' }}
                                    />
                                </div>
                            ) : (
                                <iframe
                                    src={`${resolveFileUrl(viewingReport)}#toolbar=0&navpanes=0`}
                                    title={viewingReport.title}
                                    style={{ width: '100%', height: '65vh', border: '1px solid var(--line)', borderRadius: 8 }}
                                />
                            )
                        ) : (
                            <div className="empty-state" style={{ padding: '36px 12px' }}>
                                <FileText size={28} />
                                <h3>Preview not available for this old file</h3>
                                <p>Re-upload this report as the patient to preview its PDF/image directly here.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}