import React, { useMemo, useState } from 'react';
import {
    ArrowDownToLine, ArrowLeft, CloudUpload, FileText, Folder,
    FolderPlus, Search, ShieldCheck, Trash2, X
} from 'lucide-react';

export default function MedicalFolders({
    currentUser,
    folders,
    setFolders,
    records,
    setRecords,
    notify
}) {
    const [activeFolderId, setActiveFolderId] = useState(null);
    const [showNewFolder, setShowNewFolder] = useState(false);
    const [folderName, setFolderName] = useState('');
    const [doctorName, setDoctorName] = useState('');
    const [notes, setNotes] = useState('');
    const [query, setQuery] = useState('');
    const [cat, setCat] = useState('All record types');

    const myFolders = useMemo(
        () => folders.filter(f => f.patientId === currentUser.id),
        [folders, currentUser.id]
    );

    const activeFolder = myFolders.find(f => f.id === activeFolderId) || null;

    const folderRecords = useMemo(() => {
        const base = activeFolder
            ? records.filter(r => r.folderId === activeFolder.id)
            : records.filter(r => (r.patientId || 'u1') === currentUser.id);
        return base.filter(r =>
            (!query || `${r.title} ${r.doctor} ${r.category}`.toLowerCase().includes(query.toLowerCase())) &&
            (cat === 'All record types' || r.category === cat)
        );
    }, [records, activeFolder, currentUser.id, query, cat]);

    const createFolder = (e) => {
        e.preventDefault();
        if (!folderName.trim()) return;
        const newFolder = {
            id: `fld_${Date.now()}`,
            patientId: currentUser.id,
            name: folderName.trim(),
            doctorName: doctorName.trim() || 'General / Self',
            notes: notes.trim(),
            createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
        };
        setFolders(prev => [newFolder, ...prev]);
        setFolderName('');
        setDoctorName('');
        setNotes('');
        setShowNewFolder(false);
        setActiveFolderId(newFolder.id);
        notify(`Folder "${newFolder.name}" created.`);
    };

    const deleteFolder = (e, id, name) => {
        e.stopPropagation();
        setFolders(prev => prev.filter(f => f.id !== id));
        setRecords(prev => prev.filter(r => r.folderId !== id));
        if (activeFolderId === id) setActiveFolderId(null);
        notify(`Folder "${name}" and its reports removed.`);
    };

    const uploadToFolder = (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        const targetFolderId = activeFolder?.id || myFolders[0]?.id || 'fld_general';
        const targetDoctor = activeFolder?.doctorName || `Uploaded by ${currentUser.name}`;

        const newFiles = files.map((f, i) => ({
            id: Date.now() + i,
            patientId: currentUser.id,
            folderId: targetFolderId,
            title: f.name,
            category: f.type.includes('image') ? 'Imaging' : 'Doctor report',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            doctor: targetDoctor,
            type: (f.name.split('.').pop() || 'FILE').toUpperCase(),
            size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
            color: f.type.includes('image') ? 'purple' : 'blue',
            fileUrl: URL.createObjectURL(f)
        }));

        setRecords(prev => [...newFiles, ...prev]);
        notify(`${files.length} report(s) uploaded${activeFolder ? ` to "${activeFolder.name}"` : ''}.`);
        e.target.value = '';
    };

    return (
        <>
            <div className="page-heading">
                <div>
                    <div className="eyebrow">YOUR PERSONAL HEALTH LIBRARY</div>
                    <h1>{activeFolder ? activeFolder.name : 'Medical Folders & Records'}</h1>
                    <p>
                        {activeFolder
                            ? `Doctor: ${activeFolder.doctorName}${activeFolder.notes ? ` · ${activeFolder.notes}` : ''}`
                            : 'Organize previous doctor reports into folders. Any new doctor can view them using your CNIC.'}
                    </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {activeFolder ? (
                        <>
                            <button className="btn-outline" onClick={() => setActiveFolderId(null)}>
                                <ArrowLeft size={15} /> All Folders
                            </button>
                            <label className="btn-primary upload-btn">
                                <CloudUpload size={16} /> Upload Report Here
                                <input type="file" accept=".pdf,image/*" multiple onChange={uploadToFolder} hidden />
                            </label>
                        </>
                    ) : (
                        <button className="btn-primary" onClick={() => setShowNewFolder(true)}>
                            <FolderPlus size={16} /> Create New Folder
                        </button>
                    )}
                </div>
            </div>

            <div className="record-notice">
                <ShieldCheck size={18} />
                <div>
                    <b>CNIC-Linked Medical Folders</b>
                    <span>
                        Your CNIC (<b>{currentUser?.cnic || 'Not set'}</b>) links all folders below. When you visit a new doctor, share your CNIC so they can review your previous reports.
                    </span>
                </div>
            </div>

            {!activeFolder && (
                <section className="panel" style={{ marginBottom: 18 }}>
                    <div className="panel-heading">
                        <div>
                            <h3>My Folders <span className="count-pill">{myFolders.length}</span></h3>
                            <p>Click a folder to view or upload previous doctor reports</p>
                        </div>
                        <button className="btn-outline" onClick={() => setShowNewFolder(true)}>
                            <FolderPlus size={14} /> New Folder
                        </button>
                    </div>

                    {myFolders.length === 0 ? (
                        <div className="empty-state">
                            <Folder size={28} />
                            <h3>No folders yet</h3>
                            <p>Create your first folder (for example, &quot;Dr. Ayesha — Cardiology&quot;) to organize your reports.</p>
                        </div>
                    ) : (
                        <div className="folder-grid">
                            {myFolders.map(f => {
                                const count = records.filter(r => r.folderId === f.id).length;
                                return (
                                    <div className="folder-card" key={f.id} onClick={() => setActiveFolderId(f.id)}>
                                        <div className="folder-card-top">
                                            <div className="folder-icon"><Folder size={20} /></div>
                                            <button
                                                type="button"
                                                className="icon-button"
                                                title="Delete folder"
                                                onClick={(e) => deleteFolder(e, f.id, f.name)}
                                            >
                                                <Trash2 size={14} />
                                            </button>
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
                </section>
            )}

            <div className="record-filter-row">
                <div className="directory-search">
                    <Search size={16} />
                    <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search reports..." />
                </div>
                <select className="simple-select" value={cat} onChange={e => setCat(e.target.value)}>
                    <option>All record types</option>
                    <option>Doctor report</option>
                    <option>Lab result</option>
                    <option>Prescription</option>
                    <option>Imaging</option>
                </select>
            </div>

            <section className="panel table-panel">
                <div className="panel-heading">
                    <div>
                        <h3>
                            {activeFolder ? `Reports in "${activeFolder.name}"` : 'All Uploaded Reports'}{' '}
                            <span className="count-pill">{folderRecords.length}</span>
                        </h3>
                        <p>PDFs, prescriptions, lab results, and scans</p>
                    </div>
                    {activeFolder && (
                        <label className="btn-outline upload-btn">
                            <CloudUpload size={14} /> Add Report
                            <input type="file" accept=".pdf,image/*" multiple onChange={uploadToFolder} hidden />
                        </label>
                    )}
                </div>

                <div className="record-list">
                    {folderRecords.length === 0 ? (
                        <div className="empty-state">
                            <FileText size={26} />
                            <h3>No reports in this view</h3>
                            <p>Upload a PDF or image report to keep your medical history ready for doctors.</p>
                        </div>
                    ) : (
                        folderRecords.map(r => (
                            <div className="record-row" key={r.id}>
                                <div className={`file-icon ${r.color}`}><FileText size={20} /></div>
                                <div className="record-main">
                                    <b>{r.title}</b>
                                    <span>{r.category} · {r.date}</span>
                                </div>
                                <div className="record-doctor">{r.doctor}</div>
                                <div className="record-size">{r.type} · {r.size}</div>
                                <button className="icon-button" title="Download" onClick={() => notify(`Prepared ${r.title} for download.`)}>
                                    <ArrowDownToLine size={17} />
                                </button>
                                <button className="icon-button" title="Remove" onClick={() => { setRecords(v => v.filter(x => x.id !== r.id)); notify('Report removed.'); }}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))
                    )}
                </div>
                <div className="record-bottom">
                    <span>Showing {folderRecords.length} documents</span>
                    <span>Supported formats: PDF, JPG, PNG</span>
                </div>
            </section>

            {showNewFolder && (
                <div className="modal-backdrop" onClick={() => setShowNewFolder(false)}>
                    <div className="modal small-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-head">
                            <div>
                                <span className="eyebrow">NEW MEDICAL FOLDER</span>
                                <h2>Create a folder</h2>
                            </div>
                            <button className="icon-button" onClick={() => setShowNewFolder(false)}><X size={18} /></button>
                        </div>
                        <form className="booking-form" onSubmit={createFolder}>
                            <label>Folder name
                                <input
                                    value={folderName}
                                    onChange={e => setFolderName(e.target.value)}
                                    placeholder="e.g. Dr. Ayesha — Cardiology Checkup"
                                    required
                                />
                            </label>
                            <label>Previous doctor / clinic name
                                <input
                                    value={doctorName}
                                    onChange={e => setDoctorName(e.target.value)}
                                    placeholder="e.g. Dr. Ayesha Khan (Shifa Hospital)"
                                />
                            </label>
                            <label>Short notes (optional)
                                <textarea
                                    rows="2"
                                    value={notes}
                                    onChange={e => setNotes(e.target.value)}
                                    placeholder="e.g. Chest pain checkup & ECG reports"
                                />
                            </label>
                            <button className="btn-primary full" type="submit">
                                <FolderPlus size={15} /> Create Folder
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}